import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {PortfolioTheme, useTheme} from '../context/ThemeContext';
import {CHAOS_THEME_SPECS, ChaosPhase} from '../data/chaosThemes';
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from '../utils/lazySafe';

const loadChaosWebGLStage = () =>
  import('./ChaosWebGLStage').then((m) => ({default: m.ChaosWebGLStage}));

interface ChaosContextValue {
  registerLogoClick: (e?: React.MouseEvent | React.KeyboardEvent) => void;
  logoPulseTick: number;
  chaosPhase: ChaosPhase;
  isChaosActive: boolean;
  chaosTheme: PortfolioTheme;
}

const ChaosContext = createContext<ChaosContextValue | null>(null);

export function useChaosTrigger(): ChaosContextValue {
  const ctx = useContext(ChaosContext);
  if (!ctx) {
    return {
      registerLogoClick: () => {},
      logoPulseTick: 0,
      chaosPhase: 'idle',
      isChaosActive: false,
      chaosTheme: 'lavender',
    };
  }
  return ctx;
}

interface ChaosModeProviderProps {
  children: ReactNode;
  disabled?: boolean;
}

type ElementRole =
  | 'heading'
  | 'copy'
  | 'card'
  | 'image'
  | 'button'
  | 'nav'
  | 'decor';

interface AnimatedTarget {
  el: HTMLElement;
  role: ElementRole;
  seed: number;
  activeAnim: Animation | null;
  peakTransform: string;
}

const CLICK_WINDOW_MS = 3000;
const REQUIRED_CLICKS = 5;

const PHASE_TIMINGS_MS = {
  instabilityToControlled: 1500,
  controlledToPeak: 3500,
  peakToReconstruction: 5300,
  reconstructionDone: 7500,
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

function signedSeed(seed: number, offset: number): number {
  return seededRandom(seed + offset) * 2 - 1;
}

function collectPortfolioTargets(): AnimatedTarget[] {
  const seen = new Set<HTMLElement>();
  const targets: AnimatedTarget[] = [];

  const addMatches = (selector: string, role: ElementRole) => {
    const nodes = document.querySelectorAll<HTMLElement>(selector);
    nodes.forEach((el) => {
      if (seen.has(el)) return;
      // Never animate the chaos overlay itself or hidden/zero-size nodes
      if (el.closest('[data-chaos-overlay="true"]')) return;
      // Avoid animating our 3D butterfly inner canvas mount directly (handled cleanly in Three.js)
      if (el.closest('.origami-butterfly-stage')) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 && rect.height < 2) return;

      seen.add(el);
      targets.push({
        el,
        role,
        seed: targets.length * 17.3 + 1.7,
        activeAnim: null,
        peakTransform: 'none',
      });
    });
  };

  addMatches('main section h1, main section h2, main section h3, main section h4', 'heading');
  addMatches('main section p, main section blockquote, main section li', 'copy');
  addMatches(
    '.stationery-card, .glass-lavender, .glass-blush, .glass-ivory, #projects article, #experience article, #making-of-me article',
    'card',
  );
  addMatches(
    '.profile-portrait, .project-visual-plate, .milestone-motif, .exploring-motif',
    'image',
  );
  addMatches(
    'main section button, .glass-pill, .theme-toggle-track',
    'button',
  );
  addMatches(
    'aside[aria-label="Section navigation chessboard"] button, nav[aria-label="Mobile section navigation chessboard"] button',
    'nav',
  );
  addMatches(
    '.hero-orbital-svg, .mini-butterfly-svg, .timeline-envelope-flap, main section .border-b, #experience .h-\\[1\\.5px\\], #making-of-me .h-\\[1px\\], #contact .h-\\[1px\\]',
    'decor',
  );

  return targets;
}

function buildRoleTransforms(
  target: AnimatedTarget,
  theme: PortfolioTheme,
): {
  instability: string;
  controlled: string;
  peak: string;
} {
  const s = target.seed;
  const rx = signedSeed(s, 1);
  const ry = signedSeed(s, 2);
  const rr = signedSeed(s, 3);
  const isMint = theme === 'minty-pop';
  const isOcean = theme === 'midnight-ocean';
  const amp = isMint ? 1.18 : isOcean ? 1.05 : 1.0;

  switch (target.role) {
    case 'heading': {
      return {
        instability: `translate3d(${(rx * 3).toFixed(1)}px, ${(ry * 2).toFixed(1)}px, 0) rotate(${(rr * 0.9).toFixed(2)}deg)`,
        controlled: `translate3d(${(rx * 16 * amp).toFixed(1)}px, ${(ry * 9 * amp).toFixed(1)}px, 0) rotate(${(rr * 3.8 * amp).toFixed(2)}deg)`,
        peak: `translate3d(${(rx * 28 * amp).toFixed(1)}px, ${(ry * 15 * amp).toFixed(1)}px, 0) rotate(${(rr * 6.2 * amp).toFixed(2)}deg) scale(${isMint ? 1.035 : 1.02})`,
      };
    }
    case 'copy': {
      return {
        instability: `translate3d(${(rx * 2).toFixed(1)}px, ${(ry * 1.5).toFixed(1)}px, 0) rotate(${(rr * 0.4).toFixed(2)}deg)`,
        controlled: `translate3d(${(rx * 9 * amp).toFixed(1)}px, ${(ry * 6 * amp).toFixed(1)}px, 0) rotate(${(rr * 1.6 * amp).toFixed(2)}deg)`,
        peak: `translate3d(${(rx * 16 * amp).toFixed(1)}px, ${(ry * 10 * amp).toFixed(1)}px, 0) rotate(${(rr * 2.5 * amp).toFixed(2)}deg)`,
      };
    }
    case 'card': {
      const zLift = Math.abs(rx) > 0.4 ? 18 : -10;
      return {
        instability: `translate3d(${(rx * 4).toFixed(1)}px, ${(ry * 3).toFixed(1)}px, 0) rotate(${(rr * 1.2).toFixed(2)}deg)`,
        controlled: `perspective(1000px) translate3d(${(rx * 22 * amp).toFixed(1)}px, ${(ry * 18 * amp).toFixed(1)}px, ${zLift}px) rotate(${(rr * 4.8 * amp).toFixed(2)}deg)`,
        peak: `perspective(1000px) translate3d(${(rx * 36 * amp).toFixed(1)}px, ${(ry * 28 * amp).toFixed(1)}px, ${zLift * 1.5}px) rotate(${(rr * 8.2 * amp).toFixed(2)}deg) rotateY(${(rx * 7).toFixed(1)}deg)`,
      };
    }
    case 'image': {
      return {
        instability: `perspective(800px) translate3d(${(rx * 3).toFixed(1)}px, ${(ry * 3).toFixed(1)}px, 0) rotate(${(rr * 1.5).toFixed(2)}deg)`,
        controlled: `perspective(800px) translate3d(${(rx * 16 * amp).toFixed(1)}px, ${(ry * 14 * amp).toFixed(1)}px, 14px) rotateX(${(ry * 7).toFixed(1)}deg) rotateY(${(rx * 9).toFixed(1)}deg) rotate(${(rr * 5.2).toFixed(2)}deg)`,
        peak: `perspective(800px) translate3d(${(rx * 26 * amp).toFixed(1)}px, ${(ry * 22 * amp).toFixed(1)}px, 24px) rotateX(${(ry * 11).toFixed(1)}deg) rotateY(${(rx * 14).toFixed(1)}deg) rotate(${(rr * 8.5).toFixed(2)}deg) scale(1.03)`,
      };
    }
    case 'button': {
      return {
        instability: `translate3d(${(rx * 3).toFixed(1)}px, ${(ry * 3).toFixed(1)}px, 0) rotate(${(rr * 1.4).toFixed(2)}deg)`,
        controlled: `translate3d(${(rx * 12 * amp).toFixed(1)}px, ${(ry * 10 * amp).toFixed(1)}px, 0) rotate(${(rr * 4.5 * amp).toFixed(2)}deg)`,
        peak: `translate3d(${(rx * 20 * amp).toFixed(1)}px, ${(ry * 15 * amp).toFixed(1)}px, 0) rotate(${(rr * 7.8 * amp).toFixed(2)}deg) scale(${isMint ? 1.07 : 1.03})`,
      };
    }
    case 'nav': {
      // Nav buttons float near their anchor so they stay clickable
      return {
        instability: `translate3d(${(rx * 2).toFixed(1)}px, ${(ry * 2).toFixed(1)}px, 0) rotate(${(rr * 2).toFixed(2)}deg)`,
        controlled: `translate3d(${(rx * 6).toFixed(1)}px, ${(ry * 6).toFixed(1)}px, 0) rotate(${(rr * 6).toFixed(2)}deg)`,
        peak: `translate3d(${(rx * 9).toFixed(1)}px, ${(ry * 9).toFixed(1)}px, 0) rotate(${(rr * 10).toFixed(2)}deg)`,
      };
    }
    case 'decor': {
      return {
        instability: `translate3d(${(rx * 5).toFixed(1)}px, ${(ry * 4).toFixed(1)}px, 0) rotate(${(rr * 2).toFixed(2)}deg)`,
        controlled: `translate3d(${(rx * 26 * amp).toFixed(1)}px, ${(ry * 16 * amp).toFixed(1)}px, 0) rotate(${(rr * 8 * amp).toFixed(2)}deg)`,
        peak: `translate3d(${(rx * 44 * amp).toFixed(1)}px, ${(ry * 26 * amp).toFixed(1)}px, 0) rotate(${(rr * 14 * amp).toFixed(2)}deg) scale(1.05)`,
      };
    }
  }
}

function getThemeEasing(theme: PortfolioTheme): string {
  switch (theme) {
    case 'minty-pop':
      return 'cubic-bezier(0.34, 1.56, 0.64, 1)';
    case 'midnight-ocean':
      return 'cubic-bezier(0.22, 1, 0.36, 1)';
    default:
      return 'cubic-bezier(0.37, 0, 0.63, 1)';
  }
}

export function ChaosModeProvider({
  children,
  disabled = false,
}: ChaosModeProviderProps) {
  const {theme} = useTheme();
  const [chaosPhase, setChaosPhase] = useState<ChaosPhase>('idle');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [logoPulseTick, setLogoPulseTick] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [webglChunkFailed, setWebglChunkFailed] = useState(false);

  const clickTimestampsRef = useRef<number[]>([]);
  const timersRef = useRef<number[]>([]);
  const targetsRef = useRef<AnimatedTarget[]>([]);
  const activeRunThemeRef = useRef<PortfolioTheme>(theme);
  const activeFlagRef = useRef(false);

  const isChaosActive = chaosPhase !== 'idle';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const clearDocumentAttributesAndAnimations = useCallback(() => {
    document.documentElement.removeAttribute('data-chaos-active');
    document.documentElement.removeAttribute('data-chaos-phase');
    document.documentElement.removeAttribute('data-chaos-theme');

    for (const t of targetsRef.current) {
      try {
        t.activeAnim?.cancel();
      } catch {
        // Ignore already-finished animation cleanup
      }
      t.el.style.removeProperty('will-change');
    }
    targetsRef.current = [];
  }, []);

  // Hover reactivity: slow down chaotic jitter slightly when cursor inspects a chaotic element
  useEffect(() => {
    if (!isChaosActive || prefersReducedMotion) return;

    const onPointerOver = (e: PointerEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;
      for (const item of targetsRef.current) {
        if (item.el === targetEl || item.el.contains(targetEl)) {
          if (item.activeAnim && item.activeAnim.playState === 'running') {
            item.activeAnim.playbackRate = 0.28;
          }
        }
      }
    };

    const onPointerOut = (e: PointerEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;
      for (const item of targetsRef.current) {
        if (item.el === targetEl || item.el.contains(targetEl)) {
          if (item.activeAnim && item.activeAnim.playState === 'running') {
            item.activeAnim.playbackRate = 1;
          }
        }
      }
    };

    document.addEventListener('pointerover', onPointerOver, {passive: true});
    document.addEventListener('pointerout', onPointerOut, {passive: true});
    return () => {
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
    };
  }, [isChaosActive, prefersReducedMotion]);

  // Prevent clicking chaotic project cards or Paper Universe entry from navigating mid-chaos
  useEffect(() => {
    if (!isChaosActive) return;

    const onCaptureClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      if (!targetEl) return;
      if (
        targetEl.closest('#projects a, #projects button') ||
        targetEl.closest('#paper-universe-entry button')
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener('click', onCaptureClick, true);
    return () => {
      document.removeEventListener('click', onCaptureClick, true);
    };
  }, [isChaosActive]);

  const startChaosMode = useCallback(() => {
    if (disabled || activeFlagRef.current) return;
    // Do not interrupt an open full-screen modal or active Butterfly Effect flight
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

    activeFlagRef.current = true;
    setWebglChunkFailed(false);
    clearScheduledTimers();

    const runTheme = theme;
    activeRunThemeRef.current = runTheme;

    document.documentElement.setAttribute('data-chaos-active', 'true');
    document.documentElement.setAttribute('data-chaos-phase', 'instability');
    document.documentElement.setAttribute('data-chaos-theme', runTheme);

    setChaosPhase('instability');
    setStatusMessage('Oh. You found the chaos.');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = reduced ? [] : collectPortfolioTargets();
    targetsRef.current = targets;

    const easing = getThemeEasing(runTheme);

    // Phase 1: Structural Instability (0ms - 1500ms)
    if (!reduced) {
      targets.forEach((item) => {
        const poses = buildRoleTransforms(item, runTheme);
        item.peakTransform = poses.peak;
        item.el.style.willChange = 'transform';
        const delay = Math.round(seededRandom(item.seed + 9) * 320);
        try {
          item.activeAnim = item.el.animate(
            [
              {transform: 'translate3d(0, 0, 0) rotate(0deg)'},
              {transform: poses.instability},
            ],
            {
              duration: 1150,
              delay,
              fill: 'forwards',
              easing: 'ease-out',
            },
          );
        } catch {
          // Graceful skip on unsupported targets
        }
      });
    }

    // Phase 2: Controlled Chaos (1500ms - 3500ms)
    const t2 = window.setTimeout(() => {
      document.documentElement.setAttribute('data-chaos-phase', 'controlled');
      setChaosPhase('controlled');
      setStatusMessage(null);

      if (!reduced) {
        targetsRef.current.forEach((item) => {
          const poses = buildRoleTransforms(item, runTheme);
          const stagger = Math.round(seededRandom(item.seed + 19) * 260);
          try {
            item.activeAnim?.cancel();
            item.activeAnim = item.el.animate(
              [
                {transform: poses.instability},
                {transform: poses.controlled},
              ],
              {
                duration: 1650,
                delay: stagger,
                fill: 'forwards',
                easing,
              },
            );
          } catch {
            // Skip safely
          }
        });
      }
    }, PHASE_TIMINGS_MS.instabilityToControlled);

    // Phase 3: Peak Chaos (3500ms - 5300ms)
    const t3 = window.setTimeout(() => {
      document.documentElement.setAttribute('data-chaos-phase', 'peak');
      setChaosPhase('peak');
      setStatusMessage('A little chaos never hurt a good algorithm.');

      if (!reduced) {
        targetsRef.current.forEach((item) => {
          const poses = buildRoleTransforms(item, runTheme);
          const altPeak =
            item.role === 'card' || item.role === 'image'
              ? `${poses.peak} translateY(${(signedSeed(item.seed, 31) * 7).toFixed(1)}px)`
              : poses.peak;
          try {
            item.activeAnim?.cancel();
            item.activeAnim = item.el.animate(
              [
                {transform: poses.controlled},
                {transform: poses.peak, offset: 0.45},
                {transform: altPeak, offset: 0.78},
                {transform: poses.peak, offset: 1},
              ],
              {
                duration: 1720,
                delay: Math.round(seededRandom(item.seed + 29) * 140),
                fill: 'forwards',
                easing,
              },
            );
          } catch {
            // Skip safely
          }
        });
      }
    }, PHASE_TIMINGS_MS.controlledToPeak);

    // Phase 4: Reconstruction (5300ms - 7500ms)
    const t4 = window.setTimeout(() => {
      document.documentElement.setAttribute(
        'data-chaos-phase',
        'reconstruction',
      );
      setChaosPhase('reconstruction');
      setStatusMessage('Order restored. For now.');

      if (!reduced) {
        targetsRef.current.forEach((item) => {
          const poses = buildRoleTransforms(item, runTheme);
          const stagger = Math.round(seededRandom(item.seed + 41) * 220);
          try {
            item.activeAnim?.cancel();
            item.activeAnim = item.el.animate(
              [
                {transform: poses.peak},
                {transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)'},
              ],
              {
                duration: 1850,
                delay: stagger,
                fill: 'forwards',
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              },
            );
          } catch {
            // Skip safely
          }
        });
      }
    }, PHASE_TIMINGS_MS.peakToReconstruction);

    // Final restoration & complete DOM cleanup
    const tDone = window.setTimeout(() => {
      clearDocumentAttributesAndAnimations();
      setChaosPhase('idle');
      setWebglChunkFailed(false);
      activeFlagRef.current = false;

      // Let "Order restored. For now." remain calmly readable then fade naturally
      const tToastFade = window.setTimeout(() => {
        setStatusMessage(null);
      }, 1500);
      timersRef.current.push(tToastFade);
    }, PHASE_TIMINGS_MS.reconstructionDone);

    timersRef.current.push(t2, t3, t4, tDone);
  }, [
    clearDocumentAttributesAndAnimations,
    clearScheduledTimers,
    disabled,
    theme,
  ]);

  // If Paper Universe becomes active unexpectedly, abort Chaos cleanly
  useEffect(() => {
    if (disabled && activeFlagRef.current) {
      clearScheduledTimers();
      clearDocumentAttributesAndAnimations();
      setChaosPhase('idle');
      setWebglChunkFailed(false);
      setStatusMessage(null);
      activeFlagRef.current = false;
    }
  }, [clearDocumentAttributesAndAnimations, clearScheduledTimers, disabled]);

  // Unmount cleanup
  useEffect(() => {
    return () => {
      clearScheduledTimers();
      clearDocumentAttributesAndAnimations();
      activeFlagRef.current = false;
    };
  }, [clearDocumentAttributesAndAnimations, clearScheduledTimers]);

  // 5-click within 3 seconds tracker
  const registerLogoClick = useCallback(
    (e?: React.MouseEvent | React.KeyboardEvent) => {
      if (disabled || activeFlagRef.current) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

      const now = Date.now();
      const recent = clickTimestampsRef.current.filter(
        (ts) => now - ts <= CLICK_WINDOW_MS,
      );
      recent.push(now);
      clickTimestampsRef.current = recent;

      setLogoPulseTick((n) => n + 1);

      if (recent.length === 1) {
        prefetchChunk(loadChaosWebGLStage);
      }

      if (recent.length >= REQUIRED_CLICKS) {
        clickTimestampsRef.current = [];
        e?.preventDefault?.();
        e?.stopPropagation?.();
        startChaosMode();
      }
    },
    [disabled, startChaosMode],
  );

  // Alternative keyboard shortcut: Shift + C
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (disabled || activeFlagRef.current) return;
      if (document.documentElement.hasAttribute('data-butterfly-flight')) return;
      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (!e.shiftKey || e.key.toLowerCase() !== 'c') return;

      const target = e.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      e.preventDefault();
      startChaosMode();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [disabled, startChaosMode]);

  const contextValue = useMemo<ChaosContextValue>(
    () => ({
      registerLogoClick,
      logoPulseTick,
      chaosPhase,
      isChaosActive,
      chaosTheme: activeRunThemeRef.current,
    }),
    [chaosPhase, isChaosActive, logoPulseTick, registerLogoClick],
  );

  const {
    LazyComponent: LazyChaosWebGLStage,
    retryNonce,
    resetRetry,
  } = useRetryableLazy(loadChaosWebGLStage);

  const spec = CHAOS_THEME_SPECS[isChaosActive ? activeRunThemeRef.current : theme];
  const isCenterPeakMessage =
    chaosPhase === 'peak' &&
    statusMessage === 'A little chaos never hurt a good algorithm.';

  return (
    <ChaosContext.Provider value={contextValue}>
      {children}

      {/* Interactive Theme-Specific Three.js Particle & Fragment Overlay */}
      {isChaosActive && !webglChunkFailed && (
        <SafeLazyOverlay
          resetKey={retryNonce}
          onError={() => {
            setWebglChunkFailed(true);
            resetRetry();
          }}
        >
          <LazyChaosWebGLStage
            phase={chaosPhase}
            theme={activeRunThemeRef.current}
            reducedMotion={prefersReducedMotion}
          />
        </SafeLazyOverlay>
      )}

      {/* Expressive Non-Blocking Typography Messages */}
      <div
        data-chaos-overlay="true"
        aria-live="polite"
        className="pointer-events-none fixed inset-0 z-[70]"
      >
        <AnimatePresence mode="wait">
          {statusMessage && isCenterPeakMessage && (
            <motion.div
              key="chaos-peak-banner"
              initial={{opacity: 0, scale: 0.92, y: 12}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: -8}}
              transition={{duration: 0.42, ease: [0.22, 1, 0.36, 1]}}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 flex justify-center"
            >
              <div
                style={{
                  background: spec.centerBackdropBg,
                  borderColor: spec.toastBorder,
                  boxShadow: spec.toastShadow,
                }}
                className="max-w-xl px-7 py-5 sm:px-10 sm:py-6 rounded-[12px] border backdrop-blur-md text-center"
              >
                <p
                  style={{color: spec.centerAccentText}}
                  className="text-[11px] sm:text-[12px] uppercase tracking-[0.24em] font-semibold mb-2"
                >
                  {spec.codename}
                </p>
                <p
                  style={{color: spec.centerHeadingText}}
                  className="font-serif italic text-[clamp(1.45rem,2.6vw,2.1rem)] leading-snug font-semibold"
                >
                  &ldquo;{statusMessage}&rdquo;
                </p>
              </div>
            </motion.div>
          )}

          {statusMessage && !isCenterPeakMessage && (
            <motion.div
              key={`chaos-toast-${statusMessage}`}
              initial={{opacity: 0, y: -12, scale: 0.96}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: -10, scale: 0.97}}
              transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
              className="fixed top-6 left-1/2 -translate-x-1/2 px-4 max-w-[92vw]"
            >
              <div
                style={{
                  background: spec.toastBg,
                  borderColor: spec.toastBorder,
                  color: spec.toastText,
                  boxShadow: spec.toastShadow,
                }}
                className="px-5 py-2.5 rounded-full border backdrop-blur-md flex items-center gap-2.5"
              >
                <span
                  style={{backgroundColor: spec.toastAccent}}
                  className="w-2 h-2 rounded-full shrink-0"
                />
                <span className="font-serif italic text-[1.05rem] sm:text-[1.15rem] font-medium whitespace-nowrap">
                  {statusMessage}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ChaosContext.Provider>
  );
}
