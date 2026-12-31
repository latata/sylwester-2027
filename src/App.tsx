import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Sparkles, ChevronRight, Flame, ShieldAlert, MessageSquareOff } from 'lucide-react';
import { INITIAL_PLAYERS, type Player } from './data/players';
import { TABOO_CARDS } from './data/tabooCards';
import { SPY_WORDS } from './data/spyWords';
import { FIVE_SEC_CARDS } from './data/fiveSecondsCards';
import { Avatar } from './components/Avatar';
import { FireworksBg } from './components/FireworksBg';
import { ConfettiBurst } from './components/ConfettiBurst';
import { TabooGame } from './games/TabooGame';
import { SpyGame } from './games/SpyGame';
import { FiveSecondsGame } from './games/FiveSecondsGame';
import { sound } from './utils/sound';

type Screen = 'home' | 'taboo' | 'spy' | 'five_seconds';

function getCountdownTo2027() {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const diff = target - Date.now();
  if (diff <= 0) return null;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const [players, setPlayers] = useState<Player[]>(INITIAL_PLAYERS);
  const [muted, setMuted] = useState<boolean>(() => sound.isMuted());
  const [countdown, setCountdown] = useState(() => getCountdownTo2027());
  const [selectedBioId, setSelectedBioId] = useState<string | null>(null);

  // Birthday + Cat Easter Eggs for Kuba (Kotulcia)
  const [confettiKey, setConfettiKey] = useState<number>(0);
  const [catRain, setCatRain] = useState<Array<{ id: number; left: number; emoji: string; dur: number; delay: number }>>([]);
  const [kubaTapCount, setKubaTapCount] = useState<number>(0);
  const [catModeUnlocked, setCatModeUnlocked] = useState<boolean>(false);
  const [showSecretModal, setShowSecretModal] = useState<boolean>(false);
  const [purrCount, setPurrCount] = useState<number>(0);
  const [partyCooldown, setPartyCooldown] = useState<boolean>(false);

  const triggerBirthdayParty = () => {
    if (partyCooldown) return;
    setPartyCooldown(true);
    window.setTimeout(() => setPartyCooldown(false), 1800);
    sound.birthdayStoLat();
    setConfettiKey((k) => k + 1);
    setPurrCount((c) => c + 1);
    const emojis = ['🐱', '🐾', '🎂', '😻', '🎈', '🐟', '🎉', '🧁'];
    const batch = Array.from({ length: 24 }, (_, i) => ({
      id: Date.now() + i,
      left: 4 + Math.random() * 92,
      emoji: emojis[i % emojis.length],
      dur: 2.2 + Math.random() * 1.8,
      delay: Math.random() * 0.8,
    }));
    setCatRain(batch);
    window.setTimeout(() => setCatRain([]), 4500);
  };

  const unlockSecretCatMode = () => {
    setCatModeUnlocked(true);
    setShowSecretModal(true);
    triggerBirthdayParty();
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdownTo2027());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const handleToggleMute = () => {
    const next = sound.toggleMute();
    setMuted(next);
  };

  const togglePlayerActive = (id: string) => {
    if (id === 'kuba') {
      const nextCount = kubaTapCount + 1;
      setKubaTapCount(nextCount);
      if (nextCount >= 3) {
        setKubaTapCount(0);
        unlockSecretCatMode();
        // Keep Kuba active when triggering Easter egg!
        setPlayers((prev) => prev.map((p) => (p.id === 'kuba' ? { ...p, active: true } : p)));
        return;
      }
    } else {
      setKubaTapCount(0);
    }

    sound.tap();
    setSelectedBioId(id);
    setPlayers((prev) => {
      const activeCount = prev.filter((p) => p.active).length;
      return prev.map((p) => {
        if (p.id !== id) return p;
        if (p.active && activeCount <= 2) return p; // keep at least 2 players
        return { ...p, active: !p.active };
      });
    });
  };

  const activeCount = players.filter((p) => p.active).length;

  return (
    <div className="min-h-dvh bg-[#0b0a1a] text-slate-100 relative overflow-x-hidden">
      {/* Subtle radial glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(circle at 50% -10%, rgba(245, 197, 66, 0.16), transparent 52%), radial-gradient(circle at 85% 90%, rgba(56, 189, 248, 0.12), transparent 45%)',
        }}
      />
      <FireworksBg />
      {confettiKey > 0 && <ConfettiBurst key={confettiKey} active />}

      {/* Falling birthday cats Easter egg */}
      {catRain.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden" aria-hidden="true">
          {catRain.map((c) => (
            <span
              key={c.id}
              className="absolute top-0 text-3xl animate-cat-fall select-none"
              style={{
                left: `${c.left}%`,
                animationDuration: `${c.dur}s`,
                animationDelay: `${c.delay}s`,
              }}
            >
              {c.emoji}
            </span>
          ))}
        </div>
      )}

      {/* Secret walking cat at bottom when Cat Mode unlocked */}
      {catModeUnlocked && (
        <div
          className="fixed bottom-1 left-0 z-40 pointer-events-none text-2xl animate-cat-walk select-none"
          aria-hidden="true"
        >
          🐈✨
        </div>
      )}

      {/* Secret Kotulcia Mode Modal */}
      {showSecretModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={() => setShowSecretModal(false)}
        >
          <div
            className="pixel-card-gold rounded-3xl p-6 max-w-sm w-full text-center space-y-4 animate-pop border-pink-400/70"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-4xl">🐱🎂👑</div>
            <h2 className="font-pixel text-2xl text-pink-300 leading-tight">
              TAJNY TRYB KOTULCI ODBLOKOWANY!
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Miau! Wszystkiego najlepszego, <strong className="text-amber-300">Kuba</strong>! 🎉
              Odblokowałeś ukryty tryb kociego solenizanta: dostajesz{' '}
              <strong className="text-pink-300">+1000 kocich punktów respektu</strong>,
              wędrującego kotka na ekranie i podwójny kawałek tortu! 🍰🐾
            </p>
            <button
              type="button"
              onClick={() => {
                sound.success();
                setShowSecretModal(false);
              }}
              className="pixel-btn w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-400 to-amber-400 text-slate-950 font-extrabold"
            >
              MIAU! GRAMY DALEJ! 🐾
            </button>
          </div>
        </div>
      )}

      {screen === 'taboo' && (
        <TabooGame players={players} onBack={() => setScreen('home')} />
      )}
      {screen === 'spy' && (
        <SpyGame players={players} onBack={() => setScreen('home')} />
      )}
      {screen === 'five_seconds' && (
        <FiveSecondsGame players={players} onBack={() => setScreen('home')} />
      )}

      {screen === 'home' && (
        <div className="min-h-dvh flex flex-col max-w-md mx-auto px-4 pt-4 pb-8 safe-top safe-bottom relative z-10 gap-5">
          {/* Top Bar */}
          <header className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Sylwester 2026 / 2027
              </div>
              <h1 className="font-pixel text-3xl sm:text-4xl text-white tracking-tight leading-none">
                STREFA <span className="text-amber-300">GIER</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={handleToggleMute}
              className="p-2.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-slate-200 active:scale-95 transition"
              aria-label={muted ? 'Włącz dźwięk' : 'Wycisz dźwięk'}
              title={muted ? 'Włącz dźwięk' : 'Wycisz dźwięk'}
            >
              {muted ? <VolumeX className="w-5 h-5 text-slate-400" /> : <Volume2 className="w-5 h-5 text-amber-300" />}
            </button>
          </header>

          {/* New Year Countdown Banner */}
          <section className="pixel-card-gold rounded-2xl px-4 py-3 flex items-center justify-between">
            {countdown ? (
              <>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-amber-300/90 font-extrabold">
                    Do Nowego Roku 2027
                  </div>
                  <div className="text-xs text-slate-300">
                    Gramy na jednym telefonie! 📱
                  </div>
                </div>
                <div className="font-pixel text-2xl text-amber-300 tracking-wider tabular-nums">
                  {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                </div>
              </>
            ) : (
              <div className="w-full text-center font-pixel text-xl text-amber-300 py-1">
                🎆 SZCZĘŚLIWEGO NOWEGO ROKU 2027! 🎆
              </div>
            )}
          </section>

          {/* Kuba (Kotulcia) Birthday Surprise Card */}
          <button
            type="button"
            onClick={triggerBirthdayParty}
            className="pixel-btn w-full text-left rounded-2xl px-4 py-3 bg-gradient-to-r from-pink-500/25 via-purple-500/20 to-amber-400/20 border-2 border-pink-400/60 hover:border-pink-300 flex items-center justify-between gap-3 transition"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-3xl leading-none shrink-0 animate-bounce">🎂</span>
              <div className="min-w-0">
                <div className="font-pixel text-base sm:text-lg text-pink-200 leading-tight">
                  STO LAT KUBA „KOTULCIA”! 🐱
                </div>
                <div className="text-[11px] text-amber-200/90 font-semibold truncate">
                  {purrCount === 0
                    ? 'Kliknij po urodzinowe Sto Lat i deszcz kotków! 🐾'
                    : `Miau! Wysłano już ${purrCount}x kocie życzenia! 😻🐾`}
                </div>
              </div>
            </div>
            <span className="px-2.5 py-1.5 rounded-xl bg-pink-500/30 border border-pink-300/50 text-xs font-extrabold text-white shrink-0">
              🐾 MIAU!
            </span>
          </button>

          {/* Family Squad Avatars */}
          <section className="pixel-card rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-bold text-sm text-white">
                  Nasza Rodzinna Ekipa ({activeCount}/6)
                </h2>
                <p className="text-[11px] text-slate-400">
                  Kliknij postać, jeśli ktoś robi przerwę na przekąski
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-y-4 gap-x-2 justify-items-center">
              {players.map((p) => (
                <Avatar
                  key={p.id}
                  player={p}
                  size="md"
                  showName
                  highlight={p.active && selectedBioId === p.id}
                  dimmed={!p.active}
                  badgeText={p.active ? p.badge : 'PAUZA'}
                  onClick={() => togglePlayerActive(p.id)}
                />
              ))}
            </div>
          </section>

          {/* 3 Games Menu */}
          <section className="space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-slate-400 px-1">
              Wybierz grę na teraz
            </h2>

            {/* Game 1: TABU */}
            <button
              type="button"
              onClick={() => {
                sound.reveal();
                setScreen('taboo');
              }}
              className="pixel-btn w-full text-left rounded-2xl p-4 bg-gradient-to-br from-amber-500/20 via-[#1d193a] to-[#15122b] border-2 border-amber-400/50 hover:border-amber-300 transition group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-slate-950 shrink-0 shadow-[0_4px_0_rgba(0,0,0,0.4)]">
                  <MessageSquareOff className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-pixel text-2xl text-amber-300 leading-none">
                      TABU
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-200 text-[10px] font-extrabold">
                      2 DRUŻYNY
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    Opisz hasło swojej drużynie bez użycia 5 zakazanych słów!
                  </p>
                  <div className="text-[11px] text-amber-300/80 font-bold mt-1.5">
                    {TABOO_CARDS.length} haseł • 8 kategorii
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-amber-300/70 group-hover:translate-x-0.5 transition shrink-0" />
              </div>
            </button>

            {/* Game 2: SZPIEG */}
            <button
              type="button"
              onClick={() => {
                sound.reveal();
                setScreen('spy');
              }}
              className="pixel-btn w-full text-left rounded-2xl p-4 bg-gradient-to-br from-rose-500/20 via-[#1d193a] to-[#15122b] border-2 border-rose-400/50 hover:border-rose-300 transition group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white shrink-0 shadow-[0_4px_0_rgba(0,0,0,0.4)]">
                  <ShieldAlert className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-pixel text-2xl text-rose-400 leading-none">
                      SZPIEG
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-200 text-[10px] font-extrabold">
                      1 LUB 2 SZPIEGÓW
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    Mówcie skojarzenia i zdemaskujcie Impostora, który ma tylko podpowiedź!
                  </p>
                  <div className="text-[11px] text-rose-300/80 font-bold mt-1.5">
                    {SPY_WORDS.length} haseł z podpowiedziami • 8 kategorii
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-rose-300/70 group-hover:translate-x-0.5 transition shrink-0" />
              </div>
            </button>

            {/* Game 3: 5 SEKUND */}
            <button
              type="button"
              onClick={() => {
                sound.reveal();
                setScreen('five_seconds');
              }}
              className="pixel-btn w-full text-left rounded-2xl p-4 bg-gradient-to-br from-emerald-500/20 via-[#1d193a] to-[#15122b] border-2 border-emerald-400/50 hover:border-emerald-300 transition group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-slate-950 shrink-0 shadow-[0_4px_0_rgba(0,0,0,0.4)]">
                  <Flame className="w-7 h-7 stroke-[2.5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-pixel text-2xl text-emerald-400 leading-none">
                      5 SEKUND
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-400/20 text-emerald-200 text-[10px] font-extrabold">
                      KAŻDY NA KAŻDEGO
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    Wymień 3 rzeczy zanim skończy się czas! Szybkie, śmieszne i dla każdego.
                  </p>
                  <div className="text-[11px] text-emerald-300/80 font-bold mt-1.5">
                    {FIVE_SEC_CARDS.length} pytań • 5 kategorii • Żetony Zmień & Przekaż
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-emerald-300/70 group-hover:translate-x-0.5 transition shrink-0" />
              </div>
            </button>
          </section>

          <footer className="text-center text-[11px] text-slate-500 pt-1 flex items-center justify-center gap-1.5">
            <span>
              Łącznie {TABOO_CARDS.length + SPY_WORDS.length + FIVE_SEC_CARDS.length} haseł • Bez powtórek!
            </span>
            <button
              type="button"
              onClick={unlockSecretCatMode}
              className="opacity-45 hover:opacity-100 active:scale-125 transition px-1"
              title="Tajna kocia łapka..."
              aria-label="Tajna kocia niespodzianka"
            >
              🐾
            </button>
          </footer>
        </div>
      )}
    </div>
  );
};

export default App;
