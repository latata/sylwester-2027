import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  RotateCcw,
  Play,
  ShieldAlert,
  Sparkles,
  Users,
  Timer,
  CheckCircle2,
} from 'lucide-react';
import type { Player } from '../data/players';
import {
  SPY_WORDS,
  SPY_CATEGORIES,
  type SpyWordEntry,
  type SpyCategoryId,
} from '../data/spyWords';
import { Avatar } from '../components/Avatar';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { sound } from '../utils/sound';
import { shuffleArray, loadUsedIds, saveUsedIds, clearUsedIds } from '../utils/deck';

interface SpyGameProps {
  players: Player[];
  onBack: () => void;
}

type Phase = 'setup' | 'pass' | 'discuss' | 'vote' | 'reveal';

const STORAGE_KEY = 'sylwester2027_spy_used';

export const SpyGame: React.FC<SpyGameProps> = ({ players, onBack }) => {
  const [phase, setPhase] = useState<Phase>('setup');

  // Setup state
  const [selectedPlayerIds, setSelectedPlayerIds] = useState<string[]>(() =>
    players.filter((p) => p.active).map((p) => p.id)
  );
  const [spyCount, setSpyCount] = useState<1 | 2>(1);
  const [giveSpyHint, setGiveSpyHint] = useState<boolean>(true);
  const [spiesKnowEachOther, setSpiesKnowEachOther] = useState<boolean>(true);
  const [selectedCategories, setSelectedCategories] = useState<SpyCategoryId[]>(
    SPY_CATEGORIES.map((c) => c.id)
  );
  const [usedIds, setUsedIds] = useState<Set<string>>(() => loadUsedIds(STORAGE_KEY));

  // Round state
  const [roundPlayers, setRoundPlayers] = useState<Player[]>([]);
  const [spyIds, setSpyIds] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState<SpyWordEntry | null>(null);
  const [passIndex, setPassIndex] = useState<number>(0);
  const [roleVisible, setRoleVisible] = useState<boolean>(false);
  const [starterPlayer, setStarterPlayer] = useState<Player | null>(null);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [accusedIds, setAccusedIds] = useState<string[]>([]);

  // Session scoreboard
  const [sessionScore, setSessionScore] = useState<{ players: number; spies: number }>({
    players: 0,
    spies: 0,
  });
  const [roundWinner, setRoundWinner] = useState<'none' | 'players' | 'spies'>('none');
  const [actionLocked, setActionLocked] = useState<boolean>(false);
  const [confirmExit, setConfirmExit] = useState<boolean>(false);

  const lockTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const lockActions = (ms: number) => {
    setActionLocked(true);
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setActionLocked(false), ms);
  };

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const availablePool = useMemo(
    () => SPY_WORDS.filter((w) => selectedCategories.includes(w.category)),
    [selectedCategories]
  );

  const unusedCount = useMemo(
    () => availablePool.filter((w) => !usedIds.has(w.id)).length,
    [availablePool, usedIds]
  );

  const maxSpies = selectedPlayerIds.length >= 5 ? 2 : 1;

  useEffect(() => {
    if (spyCount > maxSpies) setSpyCount(1);
  }, [maxSpies, spyCount]);

  // Stopwatch during discussion
  useEffect(() => {
    if (phase !== 'discuss') return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [phase]);

  const togglePlayer = (id: string) => {
    sound.tap();
    setSelectedPlayerIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 3) return prev;
        return prev.filter((x) => x !== id);
      }
      return [...prev, id];
    });
  };

  const toggleCategory = (catId: SpyCategoryId) => {
    sound.tap();
    setSelectedCategories((prev) => {
      if (prev.includes(catId)) {
        if (prev.length === 1) return prev;
        return prev.filter((c) => c !== catId);
      }
      return [...prev, catId];
    });
  };

  const handleResetUsed = () => {
    sound.skip();
    clearUsedIds(STORAGE_KEY);
    setUsedIds(new Set());
  };

  const startRound = () => {
    if (actionLocked) return;
    const active = players.filter((p) => selectedPlayerIds.includes(p.id));
    if (active.length < 3) return;

    sound.reveal();
    lockActions(700);

    // Pick fresh word
    let candidates = availablePool.filter((w) => !usedIds.has(w.id));
    if (candidates.length === 0) {
      candidates = [...availablePool];
    }
    const picked = candidates[Math.floor(Math.random() * candidates.length)];

    setUsedIds((prev) => {
      const next = new Set(prev);
      next.add(picked.id);
      saveUsedIds(STORAGE_KEY, next);
      return next;
    });

    // Pick spies randomly
    const shuffled = shuffleArray(active);
    const chosenSpies = shuffled.slice(0, spyCount).map((p) => p.id);

    // Random starter for discussion
    const starter = active[Math.floor(Math.random() * active.length)];

    setRoundPlayers(active);
    setSpyIds(chosenSpies);
    setCurrentWord(picked);
    setStarterPlayer(starter);
    setPassIndex(0);
    setRoleVisible(false);
    setElapsedSec(0);
    setAccusedIds([]);
    setRoundWinner('none');
    setPhase('pass');
  };

  const currentPassPlayer = roundPlayers[passIndex];
  const isCurrentSpy = currentPassPlayer ? spyIds.includes(currentPassPlayer.id) : false;
  const otherSpies = roundPlayers.filter(
    (p) => spyIds.includes(p.id) && p.id !== currentPassPlayer?.id
  );

  const handleRevealRole = () => {
    if (actionLocked) return;
    sound.reveal();
    lockActions(850);
    setRoleVisible(true);
  };

  const handleNextPass = () => {
    if (actionLocked) return;
    sound.tap();
    lockActions(850);
    setRoleVisible(false);
    if (passIndex + 1 >= roundPlayers.length) {
      sound.fanfare();
      setPhase('discuss');
    } else {
      setPassIndex((i) => i + 1);
    }
  };

  const handleBackClick = () => {
    sound.tap();
    if (phase === 'setup') {
      onBack();
      return;
    }
    if (phase === 'reveal' || confirmExit) {
      setConfirmExit(false);
      setPhase('setup');
      return;
    }
    setConfirmExit(true);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(() => setConfirmExit(false), 3000);
  };

  const toggleAccused = (id: string) => {
    sound.tap();
    setAccusedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= spyCount) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const revealTruth = () => {
    if (actionLocked) return;
    sound.fanfare();
    lockActions(700);
    setPhase('reveal');
  };

  const recordWinner = (who: 'players' | 'spies') => {
    if (roundWinner !== 'none') return;
    sound.success();
    setRoundWinner(who);
    setSessionScore((prev) => ({
      ...prev,
      [who]: prev[who] + 1,
    }));
  };

  const categoryMeta = currentWord
    ? SPY_CATEGORIES.find((c) => c.id === currentWord.category)
    : null;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const caughtCount = accusedIds.filter((id) => spyIds.includes(id)).length;
  const allSpiesCaught = caughtCount === spyIds.length && accusedIds.length === spyIds.length;

  return (
    <div className="min-h-dvh flex flex-col max-w-md mx-auto px-4 pt-3 pb-6 safe-top safe-bottom relative z-10">
      <ConfettiBurst active={phase === 'reveal' && roundWinner !== 'none'} />

      {/* Header */}
      <header className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={handleBackClick}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-semibold active:scale-95 transition ${
            confirmExit
              ? 'bg-rose-500/25 border-rose-400 text-rose-200'
              : 'bg-white/8 hover:bg-white/15 border-white/10 text-slate-200'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          {phase === 'setup' ? 'Menu' : confirmExit ? 'Na pewno?' : 'Ustawienia'}
        </button>

        <div className="text-center">
          <h1 className="font-pixel text-xl tracking-wide text-rose-400 leading-none">
            SZPIEG
          </h1>
          <span className="text-[11px] text-slate-400 font-medium">
            Impostor Rodzinny
          </span>
        </div>

        <div className="w-[82px] flex justify-end">
          {(sessionScore.players > 0 || sessionScore.spies > 0) && (
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-white/8 border border-white/10 text-[11px] font-bold">
              <span className="text-emerald-300">👥{sessionScore.players}</span>
              <span className="text-slate-500">:</span>
              <span className="text-rose-400">🕵️{sessionScore.spies}</span>
            </div>
          )}
        </div>
      </header>

      {/* === PHASE: SETUP === */}
      {phase === 'setup' && (
        <div className="flex-1 flex flex-col gap-4 animate-pop">
          {/* Players */}
          <section className="pixel-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-bold text-sm text-white">Kto gra? ({selectedPlayerIds.length})</h2>
                <p className="text-xs text-slate-400">Kliknij, aby włączyć lub wyłączyć gracza</p>
              </div>
              <Users className="w-4 h-4 text-slate-400" />
            </div>
            <div className="grid grid-cols-3 gap-3 justify-items-center">
              {players.map((p) => {
                const active = selectedPlayerIds.includes(p.id);
                return (
                  <Avatar
                    key={p.id}
                    player={p}
                    size="sm"
                    showName
                    highlight={active}
                    dimmed={!active}
                    onClick={() => togglePlayer(p.id)}
                  />
                );
              })}
            </div>
          </section>

          {/* Spy Settings */}
          <section className="pixel-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">Liczba szpiegów</div>
                <div className="text-xs text-slate-400">
                  {selectedPlayerIds.length >= 5 ? 'Przy 6 osobach super działa 1 lub 2!' : 'Minimum 5 osób dla 2 szpiegów'}
                </div>
              </div>
              <div className="flex gap-1.5">
                {([1, 2] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={n > maxSpies}
                    onClick={() => {
                      sound.tap();
                      setSpyCount(n);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition disabled:opacity-30 ${
                      spyCount === n
                        ? 'bg-rose-500 text-white border-rose-400'
                        : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    🕵️ {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-white/10" />

            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <div className="text-sm font-bold text-white">Podpowiedź dla Szpiega</div>
                <div className="text-xs text-slate-400">Szpieg dostaje subtelną wskazówkę zamiast hasła</div>
              </div>
              <input
                type="checkbox"
                checked={giveSpyHint}
                onChange={(e) => {
                  sound.tap();
                  setGiveSpyHint(e.target.checked);
                }}
                className="w-5 h-5 accent-rose-500 rounded"
              />
            </label>

            {spyCount === 2 && (
              <label className="flex items-center justify-between cursor-pointer pt-1">
                <div>
                  <div className="text-sm font-bold text-white">Szpiedzy się znają</div>
                  <div className="text-xs text-slate-400">Każdy szpieg widzi, kto jest jego wspólnikiem</div>
                </div>
                <input
                  type="checkbox"
                  checked={spiesKnowEachOther}
                  onChange={(e) => {
                    sound.tap();
                    setSpiesKnowEachOther(e.target.checked);
                  }}
                  className="w-5 h-5 accent-rose-500 rounded"
                />
              </label>
            )}
          </section>

          {/* Categories */}
          <section className="pixel-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2.5">
              <div>
                <h2 className="font-bold text-sm text-white">Kategorie haseł</h2>
                <p className="text-xs text-slate-400">
                  Nowe hasła: <span className="text-rose-300 font-bold">{unusedCount}</span> / {availablePool.length}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setSelectedCategories(SPY_CATEGORIES.map((c) => c.id));
                  }}
                  className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-bold text-slate-200"
                >
                  Wszystkie
                </button>
                {usedIds.size > 0 && (
                  <button
                    type="button"
                    onClick={handleResetUsed}
                    className="p-1.5 rounded-lg bg-white/10 text-slate-300"
                    title="Resetuj użyte hasła"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {SPY_CATEGORIES.map((cat) => {
                const selected = selectedCategories.includes(cat.id);
                const count = SPY_WORDS.filter((w) => w.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition active:scale-95 ${
                      selected
                        ? 'bg-rose-500/18 border-rose-400/60 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <span className="text-base leading-none">{cat.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">{cat.name}</div>
                      <div className="text-[10px] opacity-70">{count} haseł</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <button
            type="button"
            onClick={startRound}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 text-white font-extrabold text-lg tracking-wide flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" />
            ROZDAJ TAJNE ROLE!
          </button>
        </div>
      )}

      {/* === PHASE: PASS PHONE === */}
      {phase === 'pass' && currentPassPlayer && currentWord && (
        <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
          {/* Progress dots */}
          <div className="flex items-center justify-center gap-2">
            {roundPlayers.map((p, idx) => (
              <div
                key={p.id}
                className={`h-2 rounded-full transition-all ${
                  idx < passIndex
                    ? 'w-5 bg-emerald-400'
                    : idx === passIndex
                    ? 'w-8 bg-amber-400'
                    : 'w-2.5 bg-white/15'
                }`}
              />
            ))}
          </div>

          {!roleVisible ? (
            <div className="pixel-card rounded-3xl p-6 text-center flex flex-col items-center gap-5 my-auto">
              <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-slate-300">
                Gracz {passIndex + 1} z {roundPlayers.length}
              </span>

              <div className="animate-float">
                <Avatar player={currentPassPlayer} size="xl" highlight />
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">
                  Podaj telefon (nikt inny nie patrzy!):
                </p>
                <h2 className="font-pixel text-3xl text-white mt-1">
                  {currentPassPlayer.name}
                </h2>
              </div>

              <button
                type="button"
                disabled={actionLocked}
                onClick={handleRevealRole}
                className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Eye className="w-5 h-5" />
                {actionLocked ? 'Chwileczkę...' : 'ODKRYJ MOJĄ ROLĘ'}
              </button>
            </div>
          ) : (
            <div
              className={`rounded-3xl p-6 text-center flex flex-col items-center gap-4 my-auto border-2 animate-pop ${
                isCurrentSpy
                  ? 'bg-gradient-to-b from-rose-950/90 to-[#1a1026] border-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.3)]'
                  : 'bg-gradient-to-b from-emerald-950/80 to-[#12192e] border-emerald-400/70 shadow-[0_0_30px_rgba(52,211,153,0.2)]'
              }`}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/35 border border-white/15 text-xs font-bold text-slate-200">
                <span>{categoryMeta?.emoji}</span>
                <span>Kategoria: {categoryMeta?.name}</span>
              </div>

              {isCurrentSpy ? (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-rose-500/20 border border-rose-400/60 flex items-center justify-center text-3xl">
                    🕵️
                  </div>
                  <div>
                    <h2 className="font-pixel text-3xl text-rose-400 tracking-wide">
                      JESTEŚ SZPIEGIEM!
                    </h2>
                    <p className="text-xs text-rose-200/80 mt-1">
                      Nie znasz tajnego hasła. Słuchaj innych i wtop się w tłum!
                    </p>
                  </div>

                  {giveSpyHint && (
                    <div className="w-full rounded-2xl bg-black/40 border border-rose-400/40 p-4">
                      <div className="text-[11px] uppercase tracking-widest text-amber-300 font-extrabold mb-1">
                        💡 Twoja podpowiedź
                      </div>
                      <div className="text-lg font-extrabold text-white">
                        „{currentWord.hint}”
                      </div>
                    </div>
                  )}

                  {spiesKnowEachOther && otherSpies.length > 0 && (
                    <div className="w-full rounded-2xl bg-black/30 border border-white/10 p-3 flex items-center justify-center gap-3">
                      <span className="text-xs text-slate-300 font-semibold">Twój wspólnik:</span>
                      {otherSpies.map((s) => (
                        <div key={s.id} className="flex items-center gap-1.5">
                          <Avatar player={s} size="xs" />
                          <span className="text-xs font-bold text-rose-300">{s.shortName}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-3xl">
                    ✨
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-emerald-300 font-extrabold">
                      Jesteś graczem! Tajne hasło to:
                    </p>
                    <h2 className="text-3xl font-black text-amber-300 mt-2 tracking-tight">
                      {currentWord.word}
                    </h2>
                  </div>
                  <p className="text-xs text-slate-300 bg-black/30 rounded-xl p-3 border border-white/10 leading-relaxed">
                    Podaj po kolei swoje skojarzenie z tym hasłem — na tyle konkretne, żeby inni wiedzieli że znasz słowo, ale nie za łatwe dla Szpiega!
                  </p>
                </>
              )}

              <button
                type="button"
                disabled={actionLocked}
                onClick={handleNextPass}
                className="pixel-btn w-full py-4 rounded-2xl bg-white text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 mt-1 disabled:opacity-45"
              >
                <EyeOff className="w-5 h-5" />
                {actionLocked
                  ? 'Zapamiętaj hasło...'
                  : passIndex + 1 >= roundPlayers.length
                  ? 'UKRYJ I ZACZYNAMY GRĘ!'
                  : 'UKRYJ I PRZEKAŻ DALEJ'}
              </button>
            </div>
          )}

          <div className="text-center text-xs text-slate-500">
            Nikomu nie pokazuj ekranu przed kliknięciem „Ukryj”.
          </div>
        </div>
      )}

      {/* === PHASE: DISCUSS === */}
      {phase === 'discuss' && currentWord && starterPlayer && (
        <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
          <div className="pixel-card-gold rounded-3xl p-5 text-center space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="px-2.5 py-1 rounded-full bg-white/10 font-bold text-slate-200">
                {categoryMeta?.emoji} {categoryMeta?.name}
              </span>
              <span className="inline-flex items-center gap-1 font-pixel text-base text-amber-300">
                <Timer className="w-4 h-4" />
                {formatTime(elapsedSec)}
              </span>
            </div>

            <div className="pt-1 flex flex-col items-center gap-2">
              <span className="text-[11px] uppercase tracking-widest text-amber-300 font-extrabold">
                Skojarzenia zaczyna:
              </span>
              <Avatar player={starterPlayer} size="lg" highlight />
              <h2 className="font-pixel text-2xl text-white">{starterPlayer.name}</h2>
            </div>

            <p className="text-xs text-slate-300 bg-black/30 rounded-xl p-3 border border-white/10 leading-relaxed">
              Każdy po kolei mówi <strong>jedno skojarzenie</strong> z hasłem. Zróbcie 1 lub 2 pełne kolejki, podyskutujcie kto brzmi podejrzanie, a potem przejdźcie do głosowania!
            </p>
          </div>

          <div className="pixel-card rounded-2xl p-4">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 text-center">
              Wśród nas {spyCount === 1 ? 'jest 1 Szpieg 🕵️' : 'jest 2 Szpiegów 🕵️🕵️'}
            </div>
            <div className="grid grid-cols-3 gap-3 justify-items-center">
              {roundPlayers.map((p) => (
                <Avatar
                  key={p.id}
                  player={p}
                  size="sm"
                  showName
                  badgeText={p.id === starterPlayer.id ? 'START' : undefined}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.tap();
              setPhase('vote');
            }}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-extrabold text-base flex items-center justify-center gap-2"
          >
            <ShieldAlert className="w-5 h-5" />
            GŁOSOWANIE — WSKAŻCIE SZPIEGA!
          </button>
        </div>
      )}

      {/* === PHASE: VOTE === */}
      {phase === 'vote' && (
        <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
          <div className="pixel-card rounded-3xl p-5 text-center">
            <h2 className="font-pixel text-2xl text-white">Kto jest Szpiegiem?</h2>
            <p className="text-xs text-slate-300 mt-1">
              Wybierzcie wspólnie {spyCount === 1 ? '1 podejrzaną osobę' : '2 podejrzane osoby'} ({accusedIds.length}/{spyCount})
            </p>

            <div className="grid grid-cols-3 gap-4 justify-items-center mt-5">
              {roundPlayers.map((p) => {
                const picked = accusedIds.includes(p.id);
                return (
                  <Avatar
                    key={p.id}
                    player={p}
                    size="md"
                    showName
                    highlight={picked}
                    badgeText={picked ? 'PODEJRZANY' : undefined}
                    onClick={() => toggleAccused(p.id)}
                  />
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                sound.tap();
                setPhase('discuss');
              }}
              className="pixel-btn py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white font-bold text-sm"
            >
              ← Jeszcze dyskusja
            </button>
            <button
              type="button"
              disabled={accusedIds.length === 0}
              onClick={revealTruth}
              className="pixel-btn py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold text-sm disabled:opacity-40"
            >
              Odkryj prawdę! 🕵️
            </button>
          </div>
        </div>
      )}

      {/* === PHASE: REVEAL === */}
      {phase === 'reveal' && currentWord && (
        <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
          <div className="pixel-card-gold rounded-3xl p-5 text-center space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 border border-rose-400/50 text-rose-300 text-xs font-extrabold uppercase tracking-wider">
              {allSpiesCaught ? '🎯 ZŁAPANY!' : '😈 SZPIEG SIĘ WYMKNAŁ!'}
            </div>

            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">
                {spyIds.length === 1 ? 'Szpiegiem był(a):' : 'Szpiegami byli:'}
              </p>
              <div className="flex justify-center gap-4 mt-3">
                {roundPlayers
                  .filter((p) => spyIds.includes(p.id))
                  .map((spy) => (
                    <Avatar
                      key={spy.id}
                      player={spy}
                      size="lg"
                      showName
                      highlight
                      badgeText="SZPIEG"
                    />
                  ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2">
              <div className="rounded-2xl bg-black/35 border border-amber-400/35 p-3">
                <div className="text-[10px] uppercase tracking-widest text-amber-300 font-bold">
                  Tajne hasło
                </div>
                <div className="text-2xl font-black text-white mt-0.5">
                  {currentWord.word}
                </div>
              </div>
              {giveSpyHint && (
                <div className="rounded-xl bg-black/25 border border-white/10 px-3 py-2 text-xs text-slate-300">
                  Podpowiedź szpiega: <strong className="text-rose-300">„{currentWord.hint}”</strong>
                </div>
              )}
            </div>

            {/* Last chance / Winner scoring */}
            <div className="pt-1">
              <p className="text-xs text-slate-300 mb-2">
                {allSpiesCaught
                  ? 'Ostatnia szansa! Jeśli Szpieg teraz odgadnie hasło — wygrywa. Kto zgarnia punkt?'
                  : 'Kto wygrał tę rundę?'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => recordWinner('players')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition flex items-center justify-center gap-1.5 ${
                    roundWinner === 'players'
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                      : 'bg-emerald-500/15 text-emerald-300 border-emerald-400/40 hover:bg-emerald-500/25'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Gracze (+1)
                </button>
                <button
                  type="button"
                  onClick={() => recordWinner('spies')}
                  className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition flex items-center justify-center gap-1.5 ${
                    roundWinner === 'spies'
                      ? 'bg-rose-500 text-white border-rose-400'
                      : 'bg-rose-500/15 text-rose-300 border-rose-400/40 hover:bg-rose-500/25'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Szpieg (+1)
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={startRound}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500 text-white font-extrabold text-base tracking-wide"
          >
            Następna runda z nowym hasłem! 🕵️
          </button>
        </div>
      )}
    </div>
  );
};
