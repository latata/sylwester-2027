import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Check,
  X,
  SkipForward,
  Shuffle,
  Play,
  Pause,
  RotateCcw,
  Trophy,
  Clock,
  Sparkles,
} from 'lucide-react';
import type { Player } from '../data/players';
import {
  TABOO_CARDS,
  TABOO_CATEGORIES,
  type TabooCard,
  type TabooCategoryId,
} from '../data/tabooCards';
import { Avatar } from '../components/Avatar';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { sound } from '../utils/sound';
import { shuffleArray, loadUsedIds, saveUsedIds, clearUsedIds } from '../utils/deck';

interface TabooGameProps {
  players: Player[];
  onBack: () => void;
}

type Phase = 'setup' | 'ready' | 'playing' | 'summary' | 'victory';
type CardOutcome = 'correct' | 'taboo' | 'skip';

interface TurnCardResult {
  card: TabooCard;
  outcome: CardOutcome;
}

const STORAGE_KEY = 'sylwester2027_taboo_used';

export const TabooGame: React.FC<TabooGameProps> = ({ players, onBack }) => {
  const activePlayers = useMemo(() => players.filter((p) => p.active), [players]);

  const [phase, setPhase] = useState<Phase>('setup');

  // Teams: 0 = Złoci, 1 = Błękitni
  const [teamMap, setTeamMap] = useState<Record<string, 0 | 1>>(() => {
    const map: Record<string, 0 | 1> = {};
    // Balanced default for our 6 family members: Karol, Michał, Babcia vs Ania, Kuba, Dziadek
    const team0Defaults = new Set(['karol', 'michal', 'jola']);
    players.forEach((p, idx) => {
      map[p.id] = team0Defaults.has(p.id) ? 0 : idx % 2 === 0 && !['ania', 'kuba', 'maciej'].includes(p.id) ? 0 : 1;
    });
    return map;
  });

  const [selectedCategories, setSelectedCategories] = useState<TabooCategoryId[]>(
    TABOO_CATEGORIES.map((c) => c.id)
  );
  const [roundDuration, setRoundDuration] = useState<number>(60);
  const [targetScore, setTargetScore] = useState<number>(15);
  const [usedIds, setUsedIds] = useState<Set<string>>(() => loadUsedIds(STORAGE_KEY));

  // Match state
  const [scores, setScores] = useState<[number, number]>([0, 0]);
  const [currentTeam, setCurrentTeam] = useState<0 | 1>(0);
  const [speakerIdx, setSpeakerIdx] = useState<[number, number]>([0, 0]);
  const [deck, setDeck] = useState<TabooCard[]>([]);
  const [deckPos, setDeckPos] = useState<number>(0);

  // Active turn state
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [paused, setPaused] = useState<boolean>(false);
  const [turnResults, setTurnResults] = useState<TurnCardResult[]>([]);
  const [cardFlash, setCardFlash] = useState<'none' | 'correct' | 'taboo' | 'skip'>('none');
  const [actionLocked, setActionLocked] = useState<boolean>(false);
  const [confirmExit, setConfirmExit] = useState<boolean>(false);

  const timerRef = useRef<number | null>(null);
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

  const team0Players = useMemo(
    () => activePlayers.filter((p) => (teamMap[p.id] ?? 0) === 0),
    [activePlayers, teamMap]
  );
  const team1Players = useMemo(
    () => activePlayers.filter((p) => (teamMap[p.id] ?? 0) === 1),
    [activePlayers, teamMap]
  );

  const currentTeamPlayers = currentTeam === 0 ? team0Players : team1Players;
  const currentSpeaker =
    currentTeamPlayers[speakerIdx[currentTeam] % Math.max(1, currentTeamPlayers.length)] ||
    activePlayers[0];

  const availablePool = useMemo(
    () => TABOO_CARDS.filter((c) => selectedCategories.includes(c.category)),
    [selectedCategories]
  );

  const unusedCount = useMemo(
    () => availablePool.filter((c) => !usedIds.has(c.id)).length,
    [availablePool, usedIds]
  );

  const togglePlayerTeam = (id: string) => {
    sound.tap();
    setTeamMap((prev) => ({ ...prev, [id]: prev[id] === 0 ? 1 : 0 }));
  };

  const randomizeTeams = () => {
    sound.reveal();
    const shuffled = shuffleArray(activePlayers);
    const half = Math.ceil(shuffled.length / 2);
    const next: Record<string, 0 | 1> = { ...teamMap };
    shuffled.forEach((p, idx) => {
      next[p.id] = idx < half ? 0 : 1;
    });
    setTeamMap(next);
  };

  const toggleCategory = (catId: TabooCategoryId) => {
    sound.tap();
    setSelectedCategories((prev) => {
      if (prev.includes(catId)) {
        if (prev.length === 1) return prev; // keep at least 1
        return prev.filter((c) => c !== catId);
      }
      return [...prev, catId];
    });
  };

  const selectAllCategories = () => {
    sound.tap();
    setSelectedCategories(TABOO_CATEGORIES.map((c) => c.id));
  };

  const handleResetUsed = () => {
    sound.skip();
    clearUsedIds(STORAGE_KEY);
    setUsedIds(new Set());
  };

  const buildDeck = (): TabooCard[] => {
    let fresh = availablePool.filter((c) => !usedIds.has(c.id));
    if (fresh.length < 15) {
      // Auto-recycle if pool is nearly empty
      fresh = [...availablePool];
    }
    return shuffleArray(fresh);
  };

  const startGame = () => {
    if (team0Players.length === 0 || team1Players.length === 0) return;
    sound.fanfare();
    const newDeck = buildDeck();
    setDeck(newDeck);
    setDeckPos(0);
    setScores([0, 0]);
    setCurrentTeam(0);
    setSpeakerIdx([0, 0]);
    setPhase('ready');
  };

  const startTurn = () => {
    if (actionLocked) return;
    sound.reveal();
    setTurnResults([]);
    setTimeLeft(roundDuration);
    setPaused(false);
    lockActions(600);
    setPhase('playing');
  };

  // Timer effect
  useEffect(() => {
    if (phase !== 'playing' || paused) return;

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          sound.timeUp();
          setPhase('summary');
          return 0;
        }
        if (prev <= 6) {
          sound.urgentTick();
        } else if (prev <= 11) {
          sound.tick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, paused]);

  const currentCard = deck[deckPos % Math.max(1, deck.length)];

  const markCard = (outcome: CardOutcome) => {
    if (!currentCard || actionLocked) return;
    lockActions(450);

    if (outcome === 'correct') sound.success();
    else if (outcome === 'taboo') sound.buzzer();
    else sound.skip();

    setCardFlash(outcome);
    setTimeout(() => setCardFlash('none'), 220);

    setTurnResults((prev) => [...prev, { card: currentCard, outcome }]);

    // Persist used card
    setUsedIds((prev) => {
      const next = new Set(prev);
      next.add(currentCard.id);
      saveUsedIds(STORAGE_KEY, next);
      return next;
    });

    // Advance deck (reshuffle if reached end)
    if (deckPos + 1 >= deck.length) {
      const reshuffled = shuffleArray(availablePool);
      setDeck(reshuffled);
      setDeckPos(0);
    } else {
      setDeckPos((p) => p + 1);
    }
  };

  const undoLastCard = () => {
    if (turnResults.length === 0 || actionLocked) return;
    sound.skip();
    lockActions(350);
    setTurnResults((prev) => prev.slice(0, -1));
    setDeckPos((p) => Math.max(0, p - 1));
  };

  const cycleResultOutcome = (index: number) => {
    sound.tap();
    const order: CardOutcome[] = ['correct', 'skip', 'taboo'];
    setTurnResults((prev) =>
      prev.map((item, i) => {
        if (i !== index) return item;
        const nextOutcome = order[(order.indexOf(item.outcome) + 1) % order.length];
        return { ...item, outcome: nextOutcome };
      })
    );
  };

  const turnDelta = useMemo(() => {
    return turnResults.reduce((acc, r) => {
      if (r.outcome === 'correct') return acc + 1;
      if (r.outcome === 'taboo') return acc - 1;
      return acc;
    }, 0);
  }, [turnResults]);

  const finishTurn = () => {
    if (actionLocked) return;
    sound.tap();
    lockActions(600);
    const updatedScores: [number, number] = [...scores] as [number, number];
    updatedScores[currentTeam] = Math.max(0, updatedScores[currentTeam] + turnDelta);
    setScores(updatedScores);

    if (updatedScores[currentTeam] >= targetScore) {
      sound.fanfare();
      setPhase('victory');
      return;
    }

    // Advance speaker for current team and switch teams
    setSpeakerIdx((prev) => {
      const next: [number, number] = [...prev] as [number, number];
      next[currentTeam] = next[currentTeam] + 1;
      return next;
    });
    setCurrentTeam((t) => (t === 0 ? 1 : 0));
    setPhase('ready');
  };

  const handleBackClick = () => {
    sound.tap();
    if (phase === 'setup') {
      onBack();
      return;
    }
    if (phase === 'victory' || confirmExit) {
      setConfirmExit(false);
      setPhase('setup');
      return;
    }
    setConfirmExit(true);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    exitTimerRef.current = window.setTimeout(() => setConfirmExit(false), 3000);
  };

  const getCategoryMeta = (catId: TabooCategoryId) =>
    TABOO_CATEGORIES.find((c) => c.id === catId);

  return (
    <div className="min-h-dvh flex flex-col max-w-md mx-auto px-4 pt-3 pb-6 safe-top safe-bottom relative z-10">
      <ConfettiBurst active={phase === 'victory'} />

      {/* Top Navigation */}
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
          <h1 className="font-pixel text-xl tracking-wide text-amber-300 leading-none">
            TABU
          </h1>
          <span className="text-[11px] text-slate-400 font-medium">
            {phase === 'setup'
              ? `${availablePool.length} haseł wybranych`
              : `Cel: ${targetScore} pkt`}
          </span>
        </div>

        <div className="w-[82px] flex justify-end">
          {phase !== 'setup' && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/8 border border-white/10 text-xs font-bold">
              <span className="text-amber-300">{scores[0]}</span>
              <span className="text-slate-500">:</span>
              <span className="text-sky-300">{scores[1]}</span>
            </div>
          )}
        </div>
      </header>

      {/* === PHASE: SETUP === */}
      {phase === 'setup' && (
        <div className="flex-1 flex flex-col gap-4 animate-pop">
          {/* Teams */}
          <section className="pixel-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-bold text-sm text-white">Podział na drużyny</h2>
                <p className="text-xs text-slate-400">Kliknij awatar, aby przenieść gracza</p>
              </div>
              <button
                type="button"
                onClick={randomizeTeams}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-amber-300 text-xs font-bold active:scale-95 transition"
              >
                <Shuffle className="w-3.5 h-3.5" />
                Losuj
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Team 0 */}
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 p-2.5">
                <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider mb-2 text-center">
                  ✨ Złoci ({team0Players.length})
                </div>
                <div className="flex flex-wrap justify-center gap-2 min-h-[64px]">
                  {team0Players.map((p) => (
                    <Avatar
                      key={p.id}
                      player={p}
                      size="sm"
                      showName
                      onClick={() => togglePlayerTeam(p.id)}
                    />
                  ))}
                  {team0Players.length === 0 && (
                    <span className="text-[11px] text-slate-400 self-center">Dodaj graczy</span>
                  )}
                </div>
              </div>

              {/* Team 1 */}
              <div className="rounded-xl bg-sky-500/10 border border-sky-400/35 p-2.5">
                <div className="text-xs font-extrabold text-sky-300 uppercase tracking-wider mb-2 text-center">
                  ❄️ Błękitni ({team1Players.length})
                </div>
                <div className="flex flex-wrap justify-center gap-2 min-h-[64px]">
                  {team1Players.map((p) => (
                    <Avatar
                      key={p.id}
                      player={p}
                      size="sm"
                      showName
                      onClick={() => togglePlayerTeam(p.id)}
                    />
                  ))}
                  {team1Players.length === 0 && (
                    <span className="text-[11px] text-slate-400 self-center">Dodaj graczy</span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="pixel-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2.5">
              <div>
                <h2 className="font-bold text-sm text-white">Kategorie haseł</h2>
                <p className="text-xs text-slate-400">
                  Nowe hasła w puli: <span className="text-amber-300 font-bold">{unusedCount}</span> / {availablePool.length}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={selectAllCategories}
                  className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-bold text-slate-200 hover:bg-white/15"
                >
                  Wszystkie
                </button>
                {usedIds.size > 0 && (
                  <button
                    type="button"
                    onClick={handleResetUsed}
                    title="Resetuj historię użytych haseł"
                    className="p-1.5 rounded-lg bg-white/10 text-slate-300 hover:bg-white/15"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {TABOO_CATEGORIES.map((cat) => {
                const selected = selectedCategories.includes(cat.id);
                const count = TABOO_CARDS.filter((c) => c.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition active:scale-95 ${
                      selected
                        ? 'bg-amber-400/18 border-amber-400/60 text-white'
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

          {/* Timer & Target Score */}
          <section className="pixel-card rounded-2xl p-4 grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">
                ⏱️ Czas tury
              </label>
              <div className="flex gap-1.5">
                {[45, 60, 90].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      sound.tap();
                      setRoundDuration(sec);
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold border transition ${
                      roundDuration === sec
                        ? 'bg-amber-400 text-slate-950 border-amber-300'
                        : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-2">
                🏆 Do ilu pkt?
              </label>
              <div className="flex gap-1.5">
                {[10, 15, 25].map((pts) => (
                  <button
                    key={pts}
                    type="button"
                    onClick={() => {
                      sound.tap();
                      setTargetScore(pts);
                    }}
                    className={`flex-1 py-2 rounded-xl text-xs font-extrabold border transition ${
                      targetScore === pts
                        ? 'bg-sky-400 text-slate-950 border-sky-300'
                        : 'bg-white/5 text-slate-300 border-white/10'
                    }`}
                  >
                    {pts}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <button
            type="button"
            disabled={team0Players.length === 0 || team1Players.length === 0}
            onClick={startGame}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 text-slate-950 font-extrabold text-lg tracking-wide flex items-center justify-center gap-2 disabled:opacity-40"
          >
            <Play className="w-5 h-5 fill-current" />
            ROZPOCZNIJ TABU!
          </button>
        </div>
      )}

      {/* === PHASE: READY === */}
      {phase === 'ready' && currentSpeaker && (
        <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
          {/* Scoreboard bar */}
          <div className="grid grid-cols-2 gap-3">
            <div
              className={`rounded-2xl p-3 border text-center transition ${
                currentTeam === 0
                  ? 'bg-amber-400/20 border-amber-400 shadow-[0_0_20px_rgba(245,197,66,0.25)]'
                  : 'bg-white/5 border-white/10 opacity-75'
              }`}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                ✨ Złoci
              </div>
              <div className="font-pixel text-3xl text-white">{scores[0]}</div>
            </div>
            <div
              className={`rounded-2xl p-3 border text-center transition ${
                currentTeam === 1
                  ? 'bg-sky-400/20 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.25)]'
                  : 'bg-white/5 border-white/10 opacity-75'
              }`}
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                ❄️ Błękitni
              </div>
              <div className="font-pixel text-3xl text-white">{scores[1]}</div>
            </div>
          </div>

          {/* Pass phone card */}
          <div className="pixel-card-gold rounded-3xl p-6 text-center flex flex-col items-center gap-4 my-auto">
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                currentTeam === 0
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                  : 'bg-sky-400/20 text-sky-300 border border-sky-400/40'
              }`}
            >
              Tura drużyny: {currentTeam === 0 ? '✨ Złoci' : '❄️ Błękitni'}
            </span>

            <div className="animate-float">
              <Avatar player={currentSpeaker} size="xl" highlight />
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">
                Przekaż telefon do:
              </p>
              <h2 className="font-pixel text-3xl text-white mt-0.5">
                {currentSpeaker.name}
              </h2>
              {currentSpeaker.isBirthday && (
                <div className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 rounded-full bg-pink-500/25 border border-pink-400/50 text-pink-200 text-xs font-bold">
                  🎂 Solenizant Kotulcia w grze! Miau! 🐱
                </div>
              )}
            </div>

            <div className="bg-black/30 rounded-xl p-3 text-xs text-slate-300 leading-relaxed border border-white/10">
              Opisz jak najwięcej haseł w <strong className="text-amber-300">{roundDuration} s</strong>, nie używając żadnego z 5 zakazanych słów! Jedna osoba z drużyny przeciwnej patrzy w ekran i pilnuje <strong className="text-rose-400">TABU</strong>.
            </div>
          </div>

          <button
            type="button"
            disabled={actionLocked}
            onClick={startTurn}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-extrabold text-lg tracking-wide flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Play className="w-5 h-5 fill-current" />
            START! ({roundDuration}s)
          </button>
        </div>
      )}

      {/* === PHASE: PLAYING === */}
      {phase === 'playing' && currentCard && (
        <div className="flex-1 flex flex-col justify-between gap-3">
          {/* Timer + Speaker strip */}
          <div className="flex items-center gap-3">
            <Avatar player={currentSpeaker} size="xs" />
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">
                  {currentSpeaker.shortName} • Wynik tury:{' '}
                  <span className={turnDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                    {turnDelta >= 0 ? `+${turnDelta}` : turnDelta}
                  </span>
                </span>
                <span
                  className={`font-pixel text-lg flex items-center gap-1 ${
                    timeLeft <= 10 ? 'text-rose-400 animate-pulse' : 'text-amber-300'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  {timeLeft}s
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className={`h-full transition-all duration-1000 ease-linear ${
                    timeLeft <= 10
                      ? 'bg-gradient-to-r from-rose-500 to-red-400'
                      : 'bg-gradient-to-r from-amber-400 to-emerald-400'
                  }`}
                  style={{ width: `${(timeLeft / roundDuration) * 100}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                sound.tap();
                setPaused((p) => !p);
              }}
              className="p-2.5 rounded-xl bg-white/10 border border-white/15 text-white active:scale-95"
              aria-label={paused ? 'Wznów' : 'Pauza'}
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>

          {/* Card */}
          <div
            className={`flex-1 flex flex-col justify-center my-1 transition-transform ${
              cardFlash === 'taboo' ? 'animate-shake' : ''
            }`}
          >
            {paused ? (
              <div className="pixel-card rounded-3xl p-8 text-center flex flex-col items-center gap-4">
                <Pause className="w-12 h-12 text-amber-300" />
                <h3 className="font-pixel text-2xl text-white">PAUZA</h3>
                <p className="text-sm text-slate-400">Hasło ukryte, czas zatrzymany.</p>
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setPaused(false);
                  }}
                  className="pixel-btn px-6 py-3 rounded-xl bg-amber-400 text-slate-950 font-extrabold"
                >
                  Wznów grę
                </button>
              </div>
            ) : (
              <div
                key={currentCard.id}
                className={`rounded-3xl overflow-hidden border-2 shadow-[0_8px_0_rgba(0,0,0,0.65)] animate-pop transition-colors ${
                  cardFlash === 'correct'
                    ? 'border-emerald-400 bg-emerald-950/50'
                    : cardFlash === 'taboo'
                    ? 'border-rose-500 bg-rose-950/50'
                    : 'border-amber-400/50 bg-[#171433]'
                }`}
              >
                {/* Header with Target Word */}
                <div className="bg-gradient-to-br from-amber-400 via-amber-500 to-orange-500 px-5 py-6 text-center">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/25 text-white text-[11px] font-bold mb-2">
                    <span>{getCategoryMeta(currentCard.category)?.emoji}</span>
                    <span>{getCategoryMeta(currentCard.category)?.name}</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight leading-tight break-words">
                    {currentCard.word}
                  </h2>
                </div>

                {/* Forbidden Words */}
                <div className="p-5">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-rose-400 text-center mb-3">
                    🚫 Zakazane słowa
                  </p>
                  <ul className="space-y-2">
                    {currentCard.forbidden.map((word) => (
                      <li
                        key={word}
                        className="py-2.5 px-4 rounded-xl bg-white/6 border border-white/10 text-center text-lg font-bold text-slate-100 tracking-wide"
                      >
                        {word}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {!paused && (
            <div className="space-y-2 pt-1">
              {turnResults.length > 0 && (
                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={undoLastCard}
                  className="w-full py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-bold text-slate-300 flex items-center justify-center gap-1.5 disabled:opacity-40"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Cofnij ostatnią kartę ({turnResults[turnResults.length - 1].card.word})
                </button>
              )}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={() => markCard('taboo')}
                  className="pixel-btn flex flex-col items-center justify-center gap-1 py-4 rounded-2xl bg-gradient-to-b from-rose-500 to-red-600 text-white font-extrabold disabled:opacity-55"
                >
                  <X className="w-7 h-7 stroke-[3]" />
                  <span className="text-xs tracking-wide">TABU (-1)</span>
                </button>

                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={() => markCard('skip')}
                  className="pixel-btn flex flex-col items-center justify-center gap-1 py-4 rounded-2xl bg-gradient-to-b from-slate-600 to-slate-700 text-slate-100 font-extrabold disabled:opacity-55"
                >
                  <SkipForward className="w-7 h-7" />
                  <span className="text-xs tracking-wide">PAS (0)</span>
                </button>

                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={() => markCard('correct')}
                  className="pixel-btn flex flex-col items-center justify-center gap-1 py-4 rounded-2xl bg-gradient-to-b from-emerald-400 to-green-600 text-slate-950 font-extrabold disabled:opacity-55"
                >
                  <Check className="w-7 h-7 stroke-[3]" />
                  <span className="text-xs tracking-wide">DOBRZE (+1)</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* === PHASE: TURN SUMMARY === */}
      {phase === 'summary' && (
        <div className="flex-1 flex flex-col gap-4 animate-pop">
          <div className="pixel-card-gold rounded-3xl p-5 text-center">
            <p className="text-xs uppercase tracking-widest text-amber-300 font-bold">
              Koniec czasu!
            </p>
            <h2 className="font-pixel text-4xl text-white mt-1">
              {turnDelta >= 0 ? `+${turnDelta}` : turnDelta} pkt
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Kliknij kartę poniżej, jeśli trzeba poprawić wynik
            </p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 max-h-[45dvh] pr-1">
            {turnResults.length === 0 ? (
              <div className="pixel-card rounded-2xl p-6 text-center text-sm text-slate-400">
                Brak ocenionych kart w tej turze.
              </div>
            ) : (
              turnResults.map((item, idx) => (
                <button
                  key={`${item.card.id}-${idx}`}
                  type="button"
                  onClick={() => cycleResultOutcome(idx)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/6 hover:bg-white/10 border border-white/10 text-left transition"
                >
                  <span className="font-bold text-sm text-white">{item.card.word}</span>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                      item.outcome === 'correct'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                        : item.outcome === 'taboo'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                        : 'bg-slate-500/20 text-slate-300 border border-slate-400/30'
                    }`}
                  >
                    {item.outcome === 'correct'
                      ? '✅ +1'
                      : item.outcome === 'taboo'
                      ? '❌ TABU (-1)'
                      : '⏭️ PAS'}
                  </span>
                </button>
              ))
            )}
          </div>

          <button
            type="button"
            onClick={finishTurn}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold text-base tracking-wide"
          >
            Zapisz punkty i następna tura →
          </button>
        </div>
      )}

      {/* === PHASE: VICTORY === */}
      {phase === 'victory' && (
        <div className="flex-1 flex flex-col justify-center items-center gap-5 text-center animate-pop">
          <div className="w-20 h-20 rounded-3xl bg-amber-400/20 border-2 border-amber-400 flex items-center justify-center shadow-[0_0_30px_rgba(245,197,66,0.4)]">
            <Trophy className="w-10 h-10 text-amber-300" />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-extrabold uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" /> Zwycięstwo! <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="font-pixel text-3xl text-white">
              {scores[0] >= scores[1] ? '✨ Drużyna Złota!' : '❄️ Drużyna Błękitna!'}
            </h2>
            <p className="text-slate-300 text-sm mt-1">
              Wynik końcowy: <strong className="text-amber-300">{scores[0]}</strong> :{' '}
              <strong className="text-sky-300">{scores[1]}</strong>
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pixel-card-gold rounded-3xl p-5 w-full">
            {(scores[0] >= scores[1] ? team0Players : team1Players).map((p) => (
              <Avatar key={p.id} player={p} size="md" showName highlight />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              type="button"
              onClick={onBack}
              className="pixel-btn py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white font-bold"
            >
              Menu główne
            </button>
            <button
              type="button"
              onClick={startGame}
              className="pixel-btn py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold"
            >
              Rewanż!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
