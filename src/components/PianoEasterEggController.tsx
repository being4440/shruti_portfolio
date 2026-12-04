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
import {useChaosTrigger} from './ChaosModeController';
import {useChessEasterEgg} from './ChessEasterEggController';
import {useButterflyEffect} from './ButterflyEffectController';
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from '../utils/lazySafe';

const loadPianoChamber = () =>
  import('./PianoChamber').then((m) => ({default: m.PianoChamber}));

interface PianoEasterEggContextValue {
  isPianoOpen: boolean;
  registerPianoIconClick: (e?: React.MouseEvent | React.KeyboardEvent) => void;
  pianoPulseTick: number;
}

const PianoEasterEggContext = createContext<PianoEasterEggContextValue>({
  isPianoOpen: false,
  registerPianoIconClick: () => {},
  pianoPulseTick: 0,
});

export function usePianoEasterEgg(): PianoEasterEggContextValue {
  return useContext(PianoEasterEggContext);
}

interface PianoEasterEggProviderProps {
  children: ReactNode;
  disabled?: boolean;
}

const ACTIVATION_SEQUENCE = ['c', 'e', 'g', 'c'] as const;
const SEQUENCE_WINDOW_MS = 5000;
const PIANO_CLICK_WINDOW_MS = 3000;
const PIANO_REQUIRED_CLICKS = 3;
const IGNORED_MODIFIER_KEYS = new Set([
  'Shift',
  'Control',
  'Alt',
  'Meta',
  'CapsLock',
  'NumLock',
  'ScrollLock',
]);

function isEditableElement(target: EventTarget | null): boolean {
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

export function PianoEasterEggProvider({
  children,
  disabled = false,
}: PianoEasterEggProviderProps) {
  const {isChaosActive} = useChaosTrigger();
  const {isChessOpen} = useChessEasterEgg();
  const {isButterflyEffectActive} = useButterflyEffect();

  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [attemptId, setAttemptId] = useState(0);
  const [pianoPulseTick, setPianoPulseTick] = useState(0);
  // Starts Off (no autoplay); remembered during current browser session if toggled
  const [soundEnabled, setSoundEnabled] = useState(false);

  const stepRef = useRef(0);
  const seqStartTimeRef = useRef(0);
  const clickTimestampsRef = useRef<number[]>([]);
  const {
    LazyComponent: LazyPianoChamber,
    retryNonce,
    resetRetry,
  } = useRetryableLazy(loadPianoChamber);

  const openPiano = useCallback(() => {
    if (disabled || isChaosActive || isChessOpen || isButterflyEffectActive) {
      return;
    }
    if (isOpen) return;
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    if (document.documentElement.hasAttribute('data-chaos-active')) return;
    if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

    stepRef.current = 0;
    seqStartTimeRef.current = 0;
    clickTimestampsRef.current = [];
    setAttemptId((n) => n + 1);
    setHasOpened(true);
    setIsOpen(true);
  }, [
    disabled,
    isButterflyEffectActive,
    isChaosActive,
    isChessOpen,
    isOpen,
  ]);

  const closePiano = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Close safely if Paper Universe or another mode becomes active
  useEffect(() => {
    if (disabled) {
      clickTimestampsRef.current = [];
      if (isOpen) {
        setIsOpen(false);
      }
    }
  }, [disabled, isOpen]);

  // Mobile & mouse discovery trigger: clicking/tapping footer music note 3 times within 3 seconds
  const registerPianoIconClick = useCallback(
    (e?: React.MouseEvent | React.KeyboardEvent) => {
      if (
        disabled ||
        isChaosActive ||
        isChessOpen ||
        isButterflyEffectActive ||
        isOpen
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (document.documentElement.hasAttribute('data-chaos-active')) return;
      if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

      const now = Date.now();
      const recent = clickTimestampsRef.current.filter(
        (ts) => now - ts <= PIANO_CLICK_WINDOW_MS,
      );
      recent.push(now);
      clickTimestampsRef.current = recent;

      setPianoPulseTick((n) => n + 1);

      if (recent.length === 1) {
        prefetchChunk(loadPianoChamber);
      }

      if (recent.length >= PIANO_REQUIRED_CLICKS) {
        clickTimestampsRef.current = [];
        e?.preventDefault?.();
        e?.stopPropagation?.();
        openPiano();
      }
    },
    [
      disabled,
      isButterflyEffectActive,
      isChaosActive,
      isChessOpen,
      isOpen,
      openPiano,
    ],
  );

  // Secret activation sequence: C -> E -> G -> C (~5s window)
  useEffect(() => {
    const resetSeq = () => {
      stepRef.current = 0;
      seqStartTimeRef.current = 0;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (
        disabled ||
        isOpen ||
        isChaosActive ||
        isChessOpen ||
        isButterflyEffectActive
      ) {
        resetSeq();
        return;
      }

      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) {
        resetSeq();
        return;
      }
      if (IGNORED_MODIFIER_KEYS.has(e.key)) return;
      if (
        isEditableElement(e.target) ||
        isEditableElement(document.activeElement)
      ) {
        resetSeq();
        return;
      }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        resetSeq();
        return;
      }
      if (document.documentElement.hasAttribute('data-butterfly-flight')) {
        resetSeq();
        return;
      }

      if (e.key.length !== 1) {
        resetSeq();
        return;
      }

      const ch = e.key.toLowerCase();
      // Shift+C is Chaos Mode's dedicated shortcut; do not interfere or double-trigger
      if (e.shiftKey && ch === 'c') {
        resetSeq();
        return;
      }

      const now = Date.now();
      if (
        stepRef.current > 0 &&
        now - seqStartTimeRef.current > SEQUENCE_WINDOW_MS
      ) {
        resetSeq();
      }

      const expected = ACTIVATION_SEQUENCE[stepRef.current];
      if (ch === expected) {
        if (stepRef.current === 0) {
          seqStartTimeRef.current = now;
          prefetchChunk(loadPianoChamber);
        }
        const nextStep = stepRef.current + 1;
        if (nextStep >= ACTIVATION_SEQUENCE.length) {
          resetSeq();
          e.preventDefault();
          openPiano();
        } else {
          stepRef.current = nextStep;
        }
      } else if (ch === ACTIVATION_SEQUENCE[0]) {
        // Unrelated interruption starts cleanly if the interrupting key is 'c'
        stepRef.current = 1;
        seqStartTimeRef.current = now;
        prefetchChunk(loadPianoChamber);
      } else {
        resetSeq();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      resetSeq();
    };
  }, [
    disabled,
    isButterflyEffectActive,
    isChaosActive,
    isChessOpen,
    isOpen,
    openPiano,
  ]);

  const contextValue = useMemo<PianoEasterEggContextValue>(
    () => ({
      isPianoOpen: isOpen,
      registerPianoIconClick,
      pianoPulseTick,
    }),
    [isOpen, pianoPulseTick, registerPianoIconClick],
  );

  const handleChunkError = useCallback(() => {
    setIsOpen(false);
    setHasOpened(false);
    resetRetry();
  }, [resetRetry]);

  return (
    <PianoEasterEggContext.Provider value={contextValue}>
      {children}
      {(hasOpened || isOpen) && (
        <SafeLazyOverlay resetKey={retryNonce} onError={handleChunkError}>
          <LazyPianoChamber
            isOpen={isOpen}
            attemptId={attemptId}
            soundEnabled={soundEnabled}
            onToggleSound={setSoundEnabled}
            onClose={closePiano}
          />
        </SafeLazyOverlay>
      )}
    </PianoEasterEggContext.Provider>
  );
}
