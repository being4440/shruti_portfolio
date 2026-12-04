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
import {usePianoEasterEgg} from './PianoEasterEggController';
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from '../utils/lazySafe';

const loadFibonacciChamber = () =>
  import('./FibonacciChamber').then((m) => ({default: m.FibonacciChamber}));

interface FibonacciEasterEggContextValue {
  isFibonacciOpen: boolean;
  fibonacciPulseTick: number;
  registerFibonacciClick: (
    e?: React.MouseEvent | React.KeyboardEvent,
  ) => void;
}

const FibonacciEasterEggContext =
  createContext<FibonacciEasterEggContextValue>({
    isFibonacciOpen: false,
    fibonacciPulseTick: 0,
    registerFibonacciClick: () => {},
  });

export function useFibonacciEasterEgg(): FibonacciEasterEggContextValue {
  return useContext(FibonacciEasterEggContext);
}

interface FibonacciEasterEggProviderProps {
  children: ReactNode;
  disabled?: boolean;
}

const CLICK_WINDOW_MS = 3500;
const REQUIRED_CLICKS = 5;

export function FibonacciEasterEggProvider({
  children,
  disabled = false,
}: FibonacciEasterEggProviderProps) {
  const {isChaosActive} = useChaosTrigger();
  const {isChessOpen} = useChessEasterEgg();
  const {isButterflyEffectActive} = useButterflyEffect();
  const {isPianoOpen} = usePianoEasterEgg();

  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [attemptId, setAttemptId] = useState(0);
  const [fibonacciPulseTick, setFibonacciPulseTick] = useState(0);
  const clickTimestampsRef = useRef<number[]>([]);
  const {
    LazyComponent: LazyFibonacciChamber,
    retryNonce,
    resetRetry,
  } = useRetryableLazy(loadFibonacciChamber);

  const openFibonacci = useCallback(() => {
    if (
      disabled ||
      isChaosActive ||
      isChessOpen ||
      isButterflyEffectActive ||
      isPianoOpen
    ) {
      return;
    }
    if (isOpen) return;
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    if (document.documentElement.hasAttribute('data-chaos-active')) return;
    if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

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
    isPianoOpen,
  ]);

  const closeFibonacci = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (disabled && isOpen) {
      setIsOpen(false);
    }
  }, [disabled, isOpen]);

  const registerFibonacciClick = useCallback(
    (e?: React.MouseEvent | React.KeyboardEvent) => {
      if (
        disabled ||
        isChaosActive ||
        isChessOpen ||
        isButterflyEffectActive ||
        isPianoOpen ||
        isOpen
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (document.documentElement.hasAttribute('data-chaos-active')) return;
      if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

      const now = Date.now();
      const recent = clickTimestampsRef.current.filter(
        (ts) => now - ts <= CLICK_WINDOW_MS,
      );
      recent.push(now);
      clickTimestampsRef.current = recent;

      setFibonacciPulseTick((n) => n + 1);

      if (recent.length === 1) {
        prefetchChunk(loadFibonacciChamber);
      }

      if (recent.length >= REQUIRED_CLICKS) {
        clickTimestampsRef.current = [];
        e?.preventDefault?.();
        e?.stopPropagation?.();
        openFibonacci();
      }
    },
    [
      disabled,
      isButterflyEffectActive,
      isChaosActive,
      isChessOpen,
      isOpen,
      isPianoOpen,
      openFibonacci,
    ],
  );

  const value = useMemo<FibonacciEasterEggContextValue>(
    () => ({
      isFibonacciOpen: isOpen,
      fibonacciPulseTick,
      registerFibonacciClick,
    }),
    [fibonacciPulseTick, isOpen, registerFibonacciClick],
  );

  const handleChunkError = useCallback(() => {
    setIsOpen(false);
    setHasOpened(false);
    resetRetry();
  }, [resetRetry]);

  return (
    <FibonacciEasterEggContext.Provider value={value}>
      {children}
      {(hasOpened || isOpen) && (
        <SafeLazyOverlay resetKey={retryNonce} onError={handleChunkError}>
          <LazyFibonacciChamber
            isOpen={isOpen}
            attemptId={attemptId}
            onClose={closeFibonacci}
          />
        </SafeLazyOverlay>
      )}
    </FibonacciEasterEggContext.Provider>
  );
}
