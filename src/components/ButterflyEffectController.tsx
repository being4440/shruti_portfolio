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
import {useTheme} from '../context/ThemeContext';
import {
  BUTTERFLY_EFFECT_THEMES,
  ButterflyEffectState,
} from '../data/butterflyEffectThemes';
import {useChaosTrigger} from './ChaosModeController';
import {useChessEasterEgg} from './ChessEasterEggController';

interface ButterflyEffectContextValue {
  effectState: ButterflyEffectState;
  isButterflyEffectActive: boolean;
  registerButterflyClick: (e?: React.MouseEvent | React.KeyboardEvent) => void;
  butterflyPulseTick: number;
  notifyEffectState: (next: ButterflyEffectState) => void;
  showEndingMessage: boolean;
  setShowEndingMessage: (visible: boolean) => void;
}

const ButterflyEffectContext =
  createContext<ButterflyEffectContextValue | null>(null);

export function useButterflyEffect(): ButterflyEffectContextValue {
  const ctx = useContext(ButterflyEffectContext);
  if (!ctx) {
    return {
      effectState: 'idle',
      isButterflyEffectActive: false,
      registerButterflyClick: () => {},
      butterflyPulseTick: 0,
      notifyEffectState: () => {},
      showEndingMessage: false,
      setShowEndingMessage: () => {},
    };
  }
  return ctx;
}

interface ButterflyEffectProviderProps {
  children: ReactNode;
  disabled?: boolean;
}

const CLICK_WINDOW_MS = 3000;
const REQUIRED_CLICKS = 5;

function isEditableTarget(target: EventTarget | null): boolean {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'OPTION'
  ) {
    return true;
  }
  if (target.isContentEditable) return true;
  return Boolean(target.closest('[contenteditable="true"]'));
}

export function ButterflyEffectProvider({
  children,
  disabled = false,
}: ButterflyEffectProviderProps) {
  const {theme} = useTheme();
  const {isChaosActive} = useChaosTrigger();
  const {isChessOpen} = useChessEasterEgg();

  const [effectState, setEffectState] =
    useState<ButterflyEffectState>('idle');
  const [butterflyPulseTick, setButterflyPulseTick] = useState(0);
  const [showWanderNote, setShowWanderNote] = useState(false);
  const [showEndingMessage, setShowEndingMessage] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const clickTimestampsRef = useRef<number[]>([]);
  const timersRef = useRef<number[]>([]);
  const stateRef = useRef<ButterflyEffectState>('idle');
  stateRef.current = effectState;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const resetToIdle = useCallback(() => {
    clearTimers();
    setShowWanderNote(false);
    setShowEndingMessage(false);
    setEffectState('idle');
  }, [clearTimers]);

  const notifyEffectState = useCallback(
    (next: ButterflyEffectState) => {
      setEffectState(next);
      if (next === 'completed') {
        const settleTimer = window.setTimeout(() => {
          setShowEndingMessage(false);
          setShowWanderNote(false);
          setEffectState('idle');
        }, 2100);
        timersRef.current.push(settleTimer);
      } else if (next === 'idle') {
        setShowWanderNote(false);
        setShowEndingMessage(false);
      }
    },
    [],
  );

  const startButterflyEffect = useCallback(() => {
    if (disabled || isChaosActive || isChessOpen) return;
    if (stateRef.current !== 'idle') return;
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

    clearTimers();
    clickTimestampsRef.current = [];
    setEffectState('takeoff');
    setShowWanderNote(true);
    setShowEndingMessage(false);

    // Hide the brief takeoff whisper naturally
    const hideWanderTimer = window.setTimeout(() => {
      setShowWanderNote(false);
    }, 2350);
    timersRef.current.push(hideWanderTimer);

    // Gentle reduced-motion timeline when full 3D spline flight is bypassed
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const tExplore = window.setTimeout(() => {
        setEffectState('exploring');
      }, 900);
      const tEnding = window.setTimeout(() => {
        setShowEndingMessage(true);
        setEffectState('returning');
      }, 2400);
      const tComplete = window.setTimeout(() => {
        notifyEffectState('completed');
      }, 3600);
      timersRef.current.push(tExplore, tEnding, tComplete);
    }
  }, [clearTimers, disabled, isChaosActive, isChessOpen, notifyEffectState]);

  // Expose active flight flag so Chaos Mode / Chessboard never overlap mid-flight
  useEffect(() => {
    if (effectState !== 'idle') {
      document.documentElement.setAttribute('data-butterfly-flight', 'true');
    } else {
      document.documentElement.removeAttribute('data-butterfly-flight');
    }
    return () => {
      document.documentElement.removeAttribute('data-butterfly-flight');
    };
  }, [effectState]);

  // Abort cleanly if disabled (e.g. Paper Universe or Chaos activates)
  useEffect(() => {
    if ((disabled || isChaosActive || isChessOpen) && effectState !== 'idle') {
      resetToIdle();
    }
  }, [disabled, effectState, isChaosActive, isChessOpen, resetToIdle]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Trigger 1: Five clicks on the butterfly within 3 seconds
  const registerButterflyClick = useCallback(
    (e?: React.MouseEvent | React.KeyboardEvent) => {
      if (disabled || isChaosActive || isChessOpen) return;
      if (stateRef.current !== 'idle') return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

      const now = Date.now();
      const recent = clickTimestampsRef.current.filter(
        (ts) => now - ts <= CLICK_WINDOW_MS,
      );
      recent.push(now);
      clickTimestampsRef.current = recent;

      setButterflyPulseTick((n) => n + 1);

      if (recent.length >= REQUIRED_CLICKS) {
        clickTimestampsRef.current = [];
        e?.preventDefault?.();
        e?.stopPropagation?.();
        startButterflyEffect();
      }
    },
    [disabled, isChaosActive, isChessOpen, startButterflyEffect],
  );

  // Trigger 2: Shift + B keyboard shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (disabled || isChaosActive || isChessOpen) return;
      if (stateRef.current !== 'idle') return;
      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (!e.shiftKey || e.key.toLowerCase() !== 'b') return;
      if (
        isEditableTarget(e.target) ||
        isEditableTarget(document.activeElement)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;

      e.preventDefault();
      startButterflyEffect();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [disabled, isChaosActive, isChessOpen, startButterflyEffect]);

  const contextValue = useMemo<ButterflyEffectContextValue>(
    () => ({
      effectState,
      isButterflyEffectActive: effectState !== 'idle',
      registerButterflyClick,
      butterflyPulseTick,
      notifyEffectState,
      showEndingMessage,
      setShowEndingMessage,
    }),
    [
      butterflyPulseTick,
      effectState,
      notifyEffectState,
      registerButterflyClick,
      showEndingMessage,
    ],
  );

  const spec = BUTTERFLY_EFFECT_THEMES[theme] ?? BUTTERFLY_EFFECT_THEMES.lavender;

  return (
    <ButterflyEffectContext.Provider value={contextValue}>
      {children}

      {/* Non-blocking quiet whispers during takeoff & final footer arrival */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-0 z-[65]"
      >
        <AnimatePresence>
          {showWanderNote && (
            <motion.div
              key="butterfly-wander-note"
              initial={
                prefersReducedMotion
                  ? {opacity: 0}
                  : {opacity: 0, y: 8}
              }
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: prefersReducedMotion ? 0.12 : 0.45}}
              className="fixed top-6 right-5 sm:right-10 max-w-[85vw]"
            >
              <div
                style={{
                  backgroundColor: spec.messageBg,
                  borderColor: spec.messageBorder,
                  color: spec.messageText,
                  boxShadow: spec.messageShadow,
                }}
                className="px-4 py-2 rounded-full border backdrop-blur-md"
              >
                <span className="font-serif italic text-[1.02rem] sm:text-[1.1rem]">
                  Some things are meant to wander.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showEndingMessage && (
            <motion.div
              key="butterfly-ending-note"
              initial={
                prefersReducedMotion
                  ? {opacity: 0}
                  : {opacity: 0, y: 14}
              }
              animate={{opacity: 1, y: 0}}
              exit={
                prefersReducedMotion
                  ? {opacity: 0}
                  : {opacity: 0, y: -8}
              }
              transition={{
                duration: prefersReducedMotion ? 0.15 : 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed bottom-24 md:bottom-9 left-1/2 -translate-x-1/2 px-4 max-w-[92vw]"
            >
              <div
                style={{
                  backgroundColor: spec.messageBg,
                  borderColor: spec.messageBorder,
                  boxShadow: spec.messageShadow,
                }}
                className="px-6 py-3.5 sm:px-8 sm:py-4 rounded-[10px] border backdrop-blur-md text-center space-y-1"
              >
                <p
                  style={{color: spec.messageText}}
                  className="font-serif italic text-[1.25rem] sm:text-[1.6rem] leading-snug font-semibold text-balance"
                >
                  A small thing can change everything.
                </p>
                <p
                  style={{color: spec.messageSecondary}}
                  className="text-[12.5px] sm:text-[13px] tracking-[0.06em]"
                >
                  Thanks for following it.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ButterflyEffectContext.Provider>
  );
}
