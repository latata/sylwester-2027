import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Play,
  Flame,
  Check,
  X,
  RefreshCw,
  Forward,
  RotateCcw,
  Trophy,
  Sparkles,
} from 'lucide-react';
import type { Player } from '../data/players';
import {
  FIVE_SEC_CARDS,
  FIVE_SEC_CATEGORIES,
  type FiveSecCard,
  type FiveSecCategoryId,
} from '../data/fiveSecondsCards';
import { Avatar } from '../components/Avatar';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { sound } from '../utils/sound';
import { shuffleArray, loadUsedIds, saveUsedIds, clearUsedIds } from '../utils/deck';

interface FiveSecondsGameProps {
  players: Player[];
  onBack: () => void;
}

type Phase = 'setup' | 'turn_ready' | 'reading' | 'counting' | 'verdict' | 'victory';

const STORAGE_KEY = 'sylwester2027_5sec_used';

export const FiveSecondsGame: React.FC<FiveSecondsGameProps> = ({ players, onBack }) => {
  const activePlayers = useMemo(() => players.filter((p) => p.active), [players]);

  const [phase, setPhase] = useState<Phase>('setup');
  const [selectedCategories, setSelectedCategories] = useState<FiveSecCategoryId[]>(
    FIVE_SEC_CATEGORIES.map((c) => c.id)
  );
  const [targetScore, setTargetScore] = useState<number>(6);
  const [usedIds, setUsedIds] = useState<Set<string>>(() => loadUsedIds(STORAGE_KEY));

  // Match state
  const [scores, setScores] = useState<Record<string, number>>({});
  const [swapsLeft, setSwapsLeft] = useState<Record<string, number>>({});
  const [passesLeft, setPassesLeft] = useState<Record<string, number>>({});
  const [turnIndex, setTurnIndex] = useState<number>(0);
  const [passedFromName, setPassedFromName] = useState<string | null>(null);

  const [deck, setDeck] = useState<FiveSecCard[]>([]);
  const [deckPos, setDeckPos] = useState<number>(0);

  // 5-second timer (in tenths of a second: 50 -> 0)
  const [tenthsLeft, setTenthsLeft] = useState<number>(50);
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

  const availablePool = useMemo(
    () => FIVE_SEC_CARDS.filter((c) => selectedCategories.includes(c.category)),
    [selectedCategories]
  );

  const unusedCount = useMemo(
    () => availablePool.filter((c) => !usedIds.has(c.id)).length,
    [availablePool, usedIds]
  );

  const currentPlayer = activePlayers[turnIndex % Math.max(1, activePlayers.length)];
  const readerPlayer = activePlayers[(turnIndex + 1) % Math.max(1, activePlayers.length)];
  const currentCard = deck[deckPos % Math.max(1, deck.length)];

  const toggleCategory = (catId: FiveSecCategoryId) => {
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

  const drawNextCard = (advance = true) => {
    if (advance) {
      if (deckPos + 1 >= deck.length) {
        setDeck(shuffleArray(availablePool));
        setDeckPos(0);
      } else {
        setDeckPos((p) => p + 1);
      }
    }
  };

  const startGame = () => {
    sound.fanfare();
    let fresh = availablePool.filter((c) => !usedIds.has(c.id));
    if (fresh.length < 15) fresh = [...availablePool];
    setDeck(shuffleArray(fresh));
    setDeckPos(0);

    const initScores: Record<string, number> = {};
    const initSwaps: Record<string, number> = {};
    const initPasses: Record<string, number> = {};
    activePlayers.forEach((p) => {
      initScores[p.id] = 0;
      initSwaps[p.id] = 1;
      initPasses[p.id] = 1;
    });
    setScores(initScores);
    setSwapsLeft(initSwaps);
    setPassesLeft(initPasses);
    setTurnIndex(0);
    setPassedFromName(null);
    setPhase('turn_ready');
  };

  const markCardUsed = (card: FiveSecCard) => {
    setUsedIds((prev) => {
      const next = new Set(prev);
      next.add(card.id);
      saveUsedIds(STORAGE_KEY, next);
      return next;
    });
  };

  const showPrompt = () => {
    if (actionLocked) return;
    sound.reveal();
    lockActions(650);
    if (currentCard) markCardUsed(currentCard);
    setTenthsLeft(50);
    setPhase('reading');
  };

  const startCountdown = () => {
    if (actionLocked) return;
    sound.tick();
    lockActions(750);
    setTenthsLeft(50);
    setPhase('counting');
  };

  useEffect(() => {
    if (phase !== 'counting') return;

    timerRef.current = window.setInterval(() => {
      setTenthsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          if (timerRef.current) clearInterval(timerRef.current);
          sound.timeUp();
          setPhase('verdict');
          return 0;
        }
        if (next === 40 || next === 30) sound.tick();
        if (next === 20 || next === 10 || next === 5) sound.urgentTick();
        return next;
      });
    }, 100);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase]);

  const stopEarlySuccess = () => {
    if (actionLocked) return;
    if (timerRef.current) clearInterval(timerRef.current);
    handleVerdict(true);
  };

  const useSwap = () => {
    if (actionLocked || !currentPlayer || (swapsLeft[currentPlayer.id] ?? 0) <= 0) return;
    sound.skip();
    lockActions(500);
    setSwapsLeft((prev) => ({
      ...prev,
      [currentPlayer.id]: (prev[currentPlayer.id] ?? 1) - 1,
    }));
    drawNextCard(true);
    setPassedFromName(null);
    setTenthsLeft(50);
    setPhase('reading');
  };

  const usePass = () => {
    if (actionLocked || !currentPlayer || (passesLeft[currentPlayer.id] ?? 0) <= 0) return;
    sound.reveal();
    lockActions(600);
    setPassesLeft((prev) => ({
      ...prev,
      [currentPlayer.id]: (prev[currentPlayer.id] ?? 1) - 1,
    }));
    setPassedFromName(currentPlayer.shortName);
    setTurnIndex((i) => i + 1);
    setTenthsLeft(50);
    setPhase('reading');
  };

  const handleVerdict = (success: boolean) => {
    if (actionLocked) return;
    if (timerRef.current) clearInterval(timerRef.current);
    if (!currentPlayer) return;
    lockActions(650);

    if (success) {
      sound.success();
      const newScore = (scores[currentPlayer.id] ?? 0) + 1;
      setScores((prev) => ({ ...prev, [currentPlayer.id]: newScore }));
      if (newScore >= targetScore) {
        sound.fanfare();
        setPhase('victory');
        return;
      }
    } else {
      sound.buzzer();
    }

    drawNextCard(true);
    setPassedFromName(null);
    setTurnIndex((i) => i + 1);
    setPhase('turn_ready');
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

  const sortedLeaderboard = useMemo(() => {
    return [...activePlayers].sort((a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0));
  }, [activePlayers, scores]);

  const winner = sortedLeaderboard[0];

  return (
    <div className="min-h-dvh flex flex-col max-w-md mx-auto px-4 pt-3 pb-6 safe-top safe-bottom relative z-10">
      <ConfettiBurst active={phase === 'victory'} />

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
          <h1 className="font-pixel text-xl tracking-wide text-emerald-400 leading-none">
            5 SEKUND
          </h1>
          <span className="text-[11px] text-slate-400 font-medium">
            {phase === 'setup' ? 'Wymień 3 rzeczy!' : `Cel: ${targetScore} pkt`}
          </span>
        </div>

        <div className="w-[82px]" />
      </header>

      {/* === SETUP === */}
      {phase === 'setup' && (
        <div className="flex-1 flex flex-col gap-4 animate-pop">
          <section className="pixel-card rounded-2xl p-4">
            <h2 className="font-bold text-sm text-white mb-1">Jak gramy?</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              Jedna osoba czyta pytanie z telefonu, klika <strong className="text-amber-300">START</strong>, a gracz ma tylko <strong className="text-emerald-300">5 sekund</strong>, żeby wymienić 3 rzeczy! Każdy ma w grze po 1 żetonie <strong className="text-sky-300">🔄 Zmiana</strong> i <strong className="text-pink-300">➡️ Przekaż</strong>.
            </p>
          </section>

          <section className="pixel-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-2.5">
              <div>
                <h2 className="font-bold text-sm text-white">Kategorie pytań</h2>
                <p className="text-xs text-slate-400">
                  Nowe pytania: <span className="text-emerald-300 font-bold">{unusedCount}</span> / {availablePool.length}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setSelectedCategories(FIVE_SEC_CATEGORIES.map((c) => c.id));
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
                    title="Resetuj użyte pytania"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {FIVE_SEC_CATEGORIES.map((cat) => {
                const selected = selectedCategories.includes(cat.id);
                const count = FIVE_SEC_CARDS.filter((c) => c.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border transition active:scale-[0.98] ${
                      selected
                        ? 'bg-emerald-500/18 border-emerald-400/60 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-bold">
                      <span className="text-base">{cat.emoji}</span>
                      {cat.name}
                    </span>
                    <span className="text-[11px] opacity-75">{count} pytań</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="pixel-card rounded-2xl p-4">
            <label className="text-xs font-bold text-slate-300 block mb-2">
              🏆 Do ilu punktów gramy?
            </label>
            <div className="flex gap-2">
              {[5, 6, 8, 10].map((pts) => (
                <button
                  key={pts}
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setTargetScore(pts);
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-extrabold border transition ${
                    targetScore === pts
                      ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                      : 'bg-white/5 text-slate-300 border-white/10'
                  }`}
                >
                  {pts} pkt
                </button>
              ))}
            </div>
          </section>

          <button
            type="button"
            onClick={startGame}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold text-lg tracking-wide flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" />
            START 5 SEKUND!
          </button>
        </div>
      )}

      {/* === TURN READY === */}
      {phase === 'turn_ready' && currentPlayer && readerPlayer && (
        <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
          <div className="pixel-card-gold rounded-3xl p-6 text-center flex flex-col items-center gap-4 my-auto">
            <span className="px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
              Odpowiada teraz
            </span>

            <div className="animate-float">
              <Avatar player={currentPlayer} size="xl" highlight />
            </div>

            <div>
              <h2 className="font-pixel text-3xl text-white">{currentPlayer.name}</h2>
              {currentPlayer.isBirthday && (
                <div className="inline-flex items-center gap-1 mt-1 px-2.5 py-0.5 rounded-full bg-pink-500/25 border border-pink-400/50 text-pink-200 text-xs font-bold">
                  🎂 Urodzinowa moc Kotulci! 🐱🐾
                </div>
              )}
              <p className="text-xs text-slate-400 mt-1">
                Punkty: <strong className="text-amber-300">{scores[currentPlayer.id] ?? 0}</strong> / {targetScore}
              </p>
            </div>

            <div className="w-full rounded-2xl bg-black/30 border border-white/10 p-3 flex items-center justify-center gap-2.5">
              <Avatar player={readerPlayer} size="xs" />
              <span className="text-xs text-slate-300">
                Telefon trzyma i czyta: <strong className="text-white">{readerPlayer.shortName}</strong>
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={actionLocked}
            onClick={showPrompt}
            className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-extrabold text-lg disabled:opacity-50"
          >
            Pokaż pytanie 👀
          </button>

          {/* Mini leaderboard */}
          <div className="pixel-card rounded-2xl p-3">
            <div className="grid grid-cols-6 gap-1 justify-items-center">
              {activePlayers.map((p) => (
                <div key={p.id} className="flex flex-col items-center gap-1">
                  <Avatar
                    player={p}
                    size="xs"
                    highlight={p.id === currentPlayer.id}
                  />
                  <span className="font-pixel text-xs text-amber-300">
                    {scores[p.id] ?? 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === READING / COUNTING / VERDICT === */}
      {(phase === 'reading' || phase === 'counting' || phase === 'verdict') &&
        currentCard &&
        currentPlayer && (
          <div className="flex-1 flex flex-col justify-between gap-4 animate-pop">
            {/* Active player bar */}
            <div className="flex items-center justify-between pixel-card rounded-2xl px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <Avatar player={currentPlayer} size="xs" highlight />
                <div>
                  <div className="text-xs font-extrabold text-white">
                    {currentPlayer.name}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    {passedFromName
                      ? `⚡ Przekazane od: ${passedFromName}!`
                      : `Czyta: ${readerPlayer.shortName}`}
                  </div>
                </div>
              </div>
              <div className="font-pixel text-xl text-amber-300">
                {scores[currentPlayer.id] ?? 0}/{targetScore}
              </div>
            </div>

            {/* Prompt + Bomb Countdown */}
            <div
              className={`rounded-3xl p-6 text-center border-2 flex flex-col items-center justify-center gap-5 my-auto transition-colors ${
                phase === 'counting' && tenthsLeft <= 20
                  ? 'bg-rose-950/70 border-rose-500 shadow-[0_0_30px_rgba(244,63,94,0.35)]'
                  : phase === 'verdict'
                  ? 'bg-amber-950/60 border-amber-400'
                  : 'pixel-card-gold'
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
                {FIVE_SEC_CATEGORIES.find((c) => c.id === currentCard.category)?.emoji}{' '}
                {FIVE_SEC_CATEGORIES.find((c) => c.id === currentCard.category)?.name}
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">
                {currentCard.prompt}
              </h2>

              {/* Timer display */}
              <div className="w-full space-y-2 pt-2">
                <div className="flex items-center justify-center gap-2">
                  <Flame
                    className={`w-7 h-7 ${
                      phase === 'counting'
                        ? 'text-orange-400 animate-bounce'
                        : phase === 'verdict'
                        ? 'text-rose-500'
                        : 'text-slate-500'
                    }`}
                  />
                  <span
                    className={`font-pixel text-5xl tabular-nums ${
                      phase === 'counting' && tenthsLeft <= 20
                        ? 'text-rose-400'
                        : phase === 'verdict'
                        ? 'text-rose-400'
                        : 'text-amber-300'
                    }`}
                  >
                    {(tenthsLeft / 10).toFixed(1)}s
                  </span>
                </div>

                <div className="w-full h-3.5 rounded-full bg-black/40 overflow-hidden border border-white/10">
                  <div
                    className={`h-full transition-all duration-100 ease-linear ${
                      tenthsLeft <= 20
                        ? 'bg-gradient-to-r from-rose-500 to-red-400'
                        : 'bg-gradient-to-r from-emerald-400 via-amber-400 to-orange-500'
                    }`}
                    style={{ width: `${(tenthsLeft / 50) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom controls per sub-phase */}
            {phase === 'reading' && (
              <div className="space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={(swapsLeft[currentPlayer.id] ?? 0) <= 0}
                    onClick={useSwap}
                    className="py-2.5 px-3 rounded-xl bg-sky-500/15 border border-sky-400/40 text-sky-300 text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-30 active:scale-95 transition"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Zmień ({swapsLeft[currentPlayer.id] ?? 0})
                  </button>
                  <button
                    type="button"
                    disabled={(passesLeft[currentPlayer.id] ?? 0) <= 0}
                    onClick={usePass}
                    className="py-2.5 px-3 rounded-xl bg-pink-500/15 border border-pink-400/40 text-pink-300 text-xs font-extrabold flex items-center justify-center gap-1.5 disabled:opacity-30 active:scale-95 transition"
                  >
                    <Forward className="w-3.5 h-3.5" />
                    Przekaż ({passesLeft[currentPlayer.id] ?? 0})
                  </button>
                </div>

                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={startCountdown}
                  className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-extrabold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Play className="w-5 h-5 fill-current" />
                  START 5 SEKUND!
                </button>
              </div>
            )}

            {phase === 'counting' && (
              <button
                type="button"
                disabled={actionLocked}
                onClick={stopEarlySuccess}
                className="pixel-btn w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-extrabold text-lg flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Check className="w-6 h-6 stroke-[3]" />
                ZALICZONE! (+1 pkt)
              </button>
            )}

            {phase === 'verdict' && (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={() => handleVerdict(false)}
                  className="pixel-btn py-4 rounded-2xl bg-gradient-to-b from-rose-500 to-red-600 text-white font-extrabold text-base flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <X className="w-6 h-6 stroke-[3]" />
                  NIE UDAŁO SIĘ
                </button>
                <button
                  type="button"
                  disabled={actionLocked}
                  onClick={() => handleVerdict(true)}
                  className="pixel-btn py-4 rounded-2xl bg-gradient-to-b from-emerald-400 to-green-600 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Check className="w-6 h-6 stroke-[3]" />
                  UDAŁO SIĘ! (+1)
                </button>
              </div>
            )}
          </div>
        )}

      {/* === VICTORY === */}
      {phase === 'victory' && winner && (
        <div className="flex-1 flex flex-col justify-center items-center gap-5 text-center animate-pop">
          <div className="w-20 h-20 rounded-3xl bg-emerald-400/20 border-2 border-emerald-400 flex items-center justify-center shadow-[0_0_30px_rgba(52,211,153,0.4)]">
            <Trophy className="w-10 h-10 text-emerald-300" />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 text-amber-300 text-xs font-extrabold uppercase tracking-widest mb-1">
              <Sparkles className="w-4 h-4" /> Mistrz 5 Sekund! <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="font-pixel text-3xl text-white">{winner.name}</h2>
          </div>

          <Avatar player={winner} size="xl" highlight />

          <div className="pixel-card rounded-2xl p-4 w-full space-y-2">
            {sortedLeaderboard.map((p, idx) => (
              <div
                key={p.id}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-pixel text-sm text-amber-300 w-5">#{idx + 1}</span>
                  <Avatar player={p} size="xs" />
                  <span className="text-sm font-bold text-white">{p.name}</span>
                </div>
                <span className="font-pixel text-lg text-emerald-300">
                  {scores[p.id] ?? 0} pkt
                </span>
              </div>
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
              className="pixel-btn py-3.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 font-extrabold"
            >
              Zagraj jeszcze raz!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
