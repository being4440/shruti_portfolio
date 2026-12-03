import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Pause, Play, RotateCcw, Sparkles, X} from 'lucide-react';
import {PortfolioTheme, useTheme} from '../context/ThemeContext';
import {
  MAGIC_BLACK_KEYS,
  MAGIC_PERFORMANCES,
  MAGIC_WHITE_KEYS,
  MagicPerformancePiece,
} from '../music/magicalComposition';
import {
  MagicalPianoEngine,
  TimelineSnapshot,
} from '../music/magicalPianoEngine';

interface BellaCiaoMagicPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  life: number;
  maxLife: number;
  glyph?: '♪' | '♫';
}

const SURROUND_GLOW: Record<PortfolioTheme, string> = {
  lavender: 'rgba(18, 10, 32, 0.72)',
  'midnight-ocean': 'rgba(6, 12, 34, 0.78)',
  'minty-pop': 'rgba(22, 36, 33, 0.68)',
};

function formatMMSS(seconds: number): string {
  const clamped = Math.max(0, Math.round(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins.toString().padStart(2, '0')}:${secs
    .toString()
    .padStart(2, '0')}`;
}

export function BellaCiaoMagicPanel({
  isOpen,
  onClose,
}: BellaCiaoMagicPanelProps) {
  const {theme} = useTheme();
  const backdropTint = SURROUND_GLOW[theme] ?? SURROUND_GLOW.lavender;

  // Collection starts with Bella Ciao only; "✨ Add More Sprinkle" reveals A Little Wizardry
  const [sprinkleExpanded, setSprinkleExpanded] = useState(false);
  const [activePieceId, setActivePieceId] =
    useState<MagicPerformancePiece['id']>('bella-ciao');

  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [displaySecond, setDisplaySecond] = useState(0);
  const [litNotes, setLitNotes] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const engineRef = useRef<MagicalPianoEngine | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const ornamentRef = useRef<HTMLDivElement | null>(null);

  const reducedMotionRef = useRef(false);
  const lastSecRef = useRef(0);
  const lastSigRef = useRef('');
  const lastNoteTimeRef = useRef(-1);
  const particlesRef = useRef<SparkleParticle[]>([]);
  const canvasDimsRef = useRef({w: 560, h: 420, dpr: 1});

  const visiblePerformances = useMemo(
    () =>
      sprinkleExpanded ? MAGIC_PERFORMANCES : MAGIC_PERFORMANCES.slice(0, 1),
    [sprinkleExpanded],
  );

  const activePiece = useMemo(
    () =>
      MAGIC_PERFORMANCES.find((p) => p.id === activePieceId) ??
      MAGIC_PERFORMANCES[0],
    [activePieceId],
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setPrefersReducedMotion(mq.matches);
      reducedMotionRef.current = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const drawSparkles = useCallback(
    (snap: TimelineSnapshot | null, dt: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const {w, h, dpr} = canvasDimsRef.current;
      if (w <= 0 || h <= 0) return;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (!snap || (!snap.isPlaying && snap.currentTime === 0)) {
        particlesRef.current = [];
        ctx.restore();
        return;
      }

      if (
        snap.isPlaying &&
        !reducedMotionRef.current &&
        snap.lastNoteTime > lastNoteTimeRef.current &&
        particlesRef.current.length < 36
      ) {
        lastNoteTimeRef.current = snap.lastNoteTime;
        const burst = 1 + (snap.energy > 0.45 ? 1 : 0);
        for (let i = 0; i < burst; i++) {
          particlesRef.current.push({
            x: 0.12 + Math.random() * 0.76,
            y: 0.62 + Math.random() * 0.14,
            vx: (Math.random() - 0.5) * 0.036,
            vy: -0.068 - Math.random() * 0.055,
            r: 1.3 + Math.random() * 1.9,
            alpha: 0.54 + Math.random() * 0.36,
            life: 0,
            maxLife: 1.8 + Math.random() * 1.1,
            glyph:
              i === 0 && Math.random() > 0.45
                ? Math.random() > 0.5
                  ? '♪'
                  : '♫'
                : undefined,
          });
        }
      }

      if (snap.currentTime < lastNoteTimeRef.current) {
        lastNoteTimeRef.current = snap.lastNoteTime;
      }

      if (!reducedMotionRef.current) {
        const alive: SparkleParticle[] = [];
        const step = snap.isPlaying ? dt : 0;

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (const p of particlesRef.current) {
          p.life += step;
          if (p.life >= p.maxLife) continue;
          if (step > 0) {
            p.x += p.vx * step;
            p.y += p.vy * step;
          }

          const progress = p.life / p.maxLife;
          const fadeIn = Math.min(1, progress * 4.5);
          const fadeOut = Math.max(0, 1 - Math.pow(progress, 1.75));
          ctx.globalAlpha = p.alpha * fadeIn * fadeOut;

          if (p.glyph) {
            ctx.fillStyle = '#E5D3FF';
            ctx.font = '14px Georgia, serif';
            ctx.fillText(p.glyph, p.x * w, p.y * h);
          } else {
            ctx.fillStyle = '#F5DA95';
            ctx.beginPath();
            ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
            ctx.fill();
          }

          alive.push(p);
        }
        particlesRef.current = alive;
      } else {
        particlesRef.current = [];
      }

      ctx.restore();
    },
    [],
  );

  // Manage single AudioContext engine cleanly across open/close lifecycle
  useEffect(() => {
    if (!isOpen) {
      setSprinkleExpanded(false);
      setActivePieceId('bella-ciao');
      lastSecRef.current = 0;
      lastSigRef.current = '';
      lastNoteTimeRef.current = -1;
      particlesRef.current = [];
      setIsPlaying(false);
      setIsCompleted(false);
      setDisplaySecond(0);
      setLitNotes({});
      return;
    }

    const engine = new MagicalPianoEngine();
    engine.setPiece(MAGIC_PERFORMANCES[0]);
    engineRef.current = engine;
    let lastDrawMs = performance.now();

    const syncDiscrete = (snap: TimelineSnapshot) => {
      setIsPlaying(snap.isPlaying);
      setIsCompleted(snap.isCompleted);

      const sec = Math.floor(snap.currentTime + 0.0001);
      if (sec !== lastSecRef.current) {
        lastSecRef.current = sec;
        setDisplaySecond(sec);
      }

      const nextLit: Record<string, boolean> = {};
      snap.activeNotes.forEach((_v, noteName) => {
        nextLit[noteName] = true;
      });
      const sig = Object.keys(nextLit).sort().join(',');
      if (sig !== lastSigRef.current) {
        lastSigRef.current = sig;
        setLitNotes(nextLit);
      }

      if (progressFillRef.current) {
        const pct = Math.max(0, Math.min(1, snap.currentTime / snap.duration));
        progressFillRef.current.style.transform = `scaleX(${pct})`;
      }

      if (ornamentRef.current) {
        const pulseScale =
          snap.isPlaying && !reducedMotionRef.current
            ? 1 + snap.energy * 0.16
            : 1;
        ornamentRef.current.style.transform = `scale(${pulseScale})`;
        ornamentRef.current.style.opacity = snap.isPlaying
          ? `${0.8 + snap.energy * 0.2}`
          : '0.68';
      }
    };

    engine.subscribe(
      (snap) => {
        const nowMs = performance.now();
        const dt = Math.min(0.06, Math.max(0, (nowMs - lastDrawMs) / 1000));
        lastDrawMs = nowMs;
        syncDiscrete(snap);
        drawSparkles(snap, dt);
      },
      (snap) => {
        syncDiscrete(snap);
        drawSparkles(snap, 0);
      },
    );

    return () => {
      engine.stopAndReset();
      engine.dispose();
      engineRef.current = null;
      particlesRef.current = [];
    };
  }, [drawSparkles, isOpen]);

  // Size sparkle canvas to overlay container
  useEffect(() => {
    if (!isOpen) return;
    const panel = panelRef.current;
    const canvas = canvasRef.current;
    if (!panel || !canvas) return;

    const resize = () => {
      const rect = panel.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvasDimsRef.current = {w, h, dpr};
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(panel);
    return () => ro.disconnect();
  }, [isOpen, sprinkleExpanded, activePieceId]);

  const handleClose = useCallback(() => {
    engineRef.current?.stopAndReset();
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [handleClose, isOpen]);

  const handleSwitchPerformance = (piece: MagicPerformancePiece) => {
    if (piece.id === activePieceId) return;
    // Immediately stop previous performance before switching (no autoplay)
    lastNoteTimeRef.current = -1;
    particlesRef.current = [];
    lastSecRef.current = 0;
    lastSigRef.current = '';
    setDisplaySecond(0);
    setLitNotes({});
    engineRef.current?.setPiece(piece);
    setActivePieceId(piece.id);
  };

  const handleAddMoreSprinkle = () => {
    setSprinkleExpanded(true);
  };

  const handlePlayOrResume = () => {
    void engineRef.current?.play();
  };

  const handlePause = () => {
    engineRef.current?.pause();
  };

  const handleReplay = () => {
    lastNoteTimeRef.current = -1;
    particlesRef.current = [];
    void engineRef.current?.replay();
  };

  const totalDuration = activePiece.duration;
  const totalLabel = formatMMSS(totalDuration);
  const whiteCount = MAGIC_WHITE_KEYS.length;
  const isPausedMidway = !isPlaying && displaySecond > 0 && !isCompleted;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="sprinkle-magic-overlay"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: prefersReducedMotion ? 0.1 : 0.24}}
          style={{backgroundColor: backdropTint}}
          className="absolute inset-0 z-30 flex items-center justify-center p-3 sm:p-5 backdrop-blur-[5px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="region"
            aria-label="Sprinkle Some Magic musical collection"
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.94, y: 10}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.96, y: 6}
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              background:
                'linear-gradient(158deg, #251938 0%, #34234E 52%, #201531 100%)',
              borderColor: 'rgba(218, 198, 245, 0.3)',
              boxShadow:
                '0 24px 56px -14px rgba(18, 10, 32, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            }}
            className="relative w-full max-w-[560px] rounded-[12px] border p-4 sm:p-6 overflow-hidden space-y-4"
          >
            {/* Floating Lavender & Starlight Sparkle Particles */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 w-full h-full"
            />

            {/* Header Row */}
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  ref={ornamentRef}
                  aria-hidden="true"
                  style={{
                    backgroundColor: 'rgba(220, 198, 252, 0.14)',
                    borderColor: 'rgba(245, 218, 149, 0.38)',
                    color: '#F5DA95',
                    transition: 'transform 140ms ease, opacity 180ms ease',
                  }}
                  className="w-9 h-9 rounded-full border flex items-center justify-center shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#D8C2F8] font-semibold">
                    Sprinkle Some Magic
                  </p>
                  <h4 className="font-serif italic text-[1.18rem] sm:text-[1.28rem] text-[#FAF6FE] leading-snug flex items-center gap-2">
                    <span aria-hidden="true">{activePiece.icon}</span>
                    <span>{activePiece.title}</span>
                  </h4>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                aria-label="Close magic panel"
                className="inline-flex items-center justify-center w-9 h-9 rounded-[7px] border border-[#D8C2F8]/30 bg-white/8 text-[#F3EAFF] hover:bg-white/15 cursor-pointer transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Expandable Performance Switcher & "✨ Add More Sprinkle" */}
            <div className="relative z-10 flex flex-wrap items-center gap-2">
              {visiblePerformances.map((piece) => {
                const selected = piece.id === activePieceId;
                return (
                  <button
                    key={piece.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleSwitchPerformance(piece)}
                    style={{
                      backgroundColor: selected
                        ? 'rgba(226, 204, 255, 0.22)'
                        : 'rgba(255, 255, 255, 0.06)',
                      borderColor: selected
                        ? 'rgba(245, 218, 149, 0.72)'
                        : 'rgba(216, 194, 248, 0.24)',
                      color: selected ? '#FAF6FE' : '#D9C7F5',
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-[8px] border text-[12.5px] font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span aria-hidden="true">{piece.icon}</span>
                    <span>{piece.title}</span>
                  </button>
                );
              })}

              {!sprinkleExpanded && (
                <button
                  type="button"
                  onClick={handleAddMoreSprinkle}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-[8px] border border-[#F5DA95]/40 bg-[#F5DA95]/10 hover:bg-[#F5DA95]/18 text-[#F5DA95] text-[12.5px] font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>✨ Add More Sprinkle</span>
                </button>
              )}
            </div>

            {/* Selected Performance Description & Miniature Keybed Visual */}
            <div
              aria-hidden="true"
              className="relative z-10 rounded-[8px] p-2 border border-[#D8C2F8]/20 bg-black/28"
            >
              <div className="relative w-full h-[64px] sm:h-[78px] overflow-hidden rounded-[4px]">
                <div
                  className="grid h-full w-full gap-[1.5px]"
                  style={{
                    gridTemplateColumns: `repeat(${whiteCount}, minmax(0, 1fr))`,
                  }}
                >
                  {MAGIC_WHITE_KEYS.map((key) => {
                    const active = Boolean(litNotes[key.note]);
                    return (
                      <div
                        key={key.note}
                        style={{
                          background: active
                            ? 'linear-gradient(180deg, #FFF5DC 0%, #DFC3FF 100%)'
                            : 'linear-gradient(180deg, #FBF8FF 0%, #ECE3F8 100%)',
                          boxShadow: active
                            ? '0 0 12px rgba(245, 218, 149, 0.8)'
                            : 'none',
                          transform:
                            active && !prefersReducedMotion
                              ? 'translateY(1.5px)'
                              : 'translateY(0)',
                        }}
                        className="h-full rounded-b-[3px] transition-[transform,box-shadow] duration-75"
                      />
                    );
                  })}
                </div>

                {MAGIC_BLACK_KEYS.map((key) => {
                  const active = Boolean(litNotes[key.note]);
                  const leftPct = (key.pos / whiteCount) * 100;
                  const widthPct = (0.64 / whiteCount) * 100;
                  return (
                    <div
                      key={key.note}
                      style={{
                        left: `${leftPct}%`,
                        width: `${widthPct}%`,
                        background: active
                          ? 'linear-gradient(180deg, #8663B8 0%, #D4AEFA 100%)'
                          : 'linear-gradient(180deg, #271C3B 0%, #150E22 100%)',
                        boxShadow: active
                          ? '0 0 10px rgba(212, 174, 250, 0.85)'
                          : '0 2px 4px rgba(0, 0, 0, 0.45)',
                        transform:
                          active && !prefersReducedMotion
                            ? 'translate(-50%, 1px)'
                            : 'translate(-50%, 0)',
                      }}
                      className="absolute top-0 h-[58%] rounded-b-[2.5px] border border-white/10 transition-[transform,box-shadow] duration-75 z-10"
                    />
                  );
                })}
              </div>
            </div>

            {/* Progress Bar & 00:00 / 00:30 Time Display */}
            <div
              key={`player-progress-${activePiece.id}`}
              className="relative z-10 space-y-2"
            >
              <div
                role="progressbar"
                aria-label={`${activePiece.title} performance progress`}
                aria-valuemin={0}
                aria-valuemax={totalDuration}
                aria-valuenow={displaySecond}
                className="relative h-1.5 w-full rounded-full bg-[#E5D3FF]/18 overflow-hidden"
              >
                <div
                  ref={progressFillRef}
                  style={{
                    background:
                      'linear-gradient(90deg, #C7A6F5 0%, #F5DA95 100%)',
                    transform: 'scaleX(0)',
                    transformOrigin: 'left center',
                  }}
                  className="absolute inset-0 rounded-full"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-[12px] text-[#DECFF6]">
                <span className="italic opacity-85 truncate">
                  {isPlaying
                    ? 'Playing gently…'
                    : isPausedMidway
                      ? 'Paused at current measure'
                      : isCompleted
                        ? 'Fin — press Replay to hear it again'
                        : activePiece.description}
                </span>
                <span className="font-mono tabular-nums text-[#FAF6FE] shrink-0">
                  {formatMMSS(displaySecond)} / {totalLabel}
                </span>
              </div>
            </div>

            {/* Per-Performance Controls: Play / Pause / Resume / Replay / Close */}
            <div
              key={`player-controls-${activePiece.id}`}
              className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 pt-0.5"
            >
              {isPlaying ? (
                <button
                  type="button"
                  onClick={handlePause}
                  aria-label={`Pause ${activePiece.title}`}
                  style={{
                    background:
                      'linear-gradient(135deg, #E8D5FF 0%, #F5DFAA 100%)',
                    color: '#241836',
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] min-w-[116px] px-4 rounded-[8px] text-[13.5px] font-semibold cursor-pointer transition-transform active:scale-95 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Pause
                    className="w-3.5 h-3.5 fill-current"
                    aria-hidden="true"
                  />
                  <span>Pause</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePlayOrResume}
                  aria-label={`${isPausedMidway ? 'Resume' : 'Play'} ${activePiece.title}`}
                  style={{
                    background:
                      'linear-gradient(135deg, #E8D5FF 0%, #F5DFAA 100%)',
                    color: '#241836',
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[40px] min-w-[116px] px-4 rounded-[8px] text-[13.5px] font-semibold cursor-pointer transition-transform active:scale-95 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Play
                    className="w-3.5 h-3.5 fill-current"
                    aria-hidden="true"
                  />
                  <span>{isPausedMidway ? 'Resume' : 'Play'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleReplay}
                aria-label={`Replay ${activePiece.title}`}
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 rounded-[8px] border border-[#D8C2F8]/28 bg-white/8 text-[#F4ECFF] text-[13px] font-medium cursor-pointer transition-colors hover:bg-white/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Replay</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                aria-label={`Close ${activePiece.title}`}
                className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3.5 rounded-[8px] border border-[#D8C2F8]/24 bg-white/5 text-[#DECFF6] text-[13px] font-medium cursor-pointer transition-colors hover:bg-white/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Close</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
