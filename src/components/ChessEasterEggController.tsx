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
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from '../utils/lazySafe';

const loadChessboardAliveGame = () =>
  import('./ChessboardAliveGame').then((m) => ({
    default: m.ChessboardAliveGame,
  }));

interface ChessEasterEggContextValue {
  registerKnightClick: (e?: React.MouseEvent | React.KeyboardEvent) => void;
  knightPulseTick: number;
  isChessOpen: boolean;
}

const ChessEasterEggContext = createContext<ChessEasterEggContextValue | null>(
  null,
);

export function useChessEasterEgg(): ChessEasterEggContextValue {
  const ctx = useContext(ChessEasterEggContext);
  if (!ctx) {
    return {
      registerKnightClick: () => {},
      knightPulseTick: 0,
      isChessOpen: false,
    };
  }
  return ctx;
}

interface ChessEasterEggProviderProps {
  children: ReactNode;
  disabled?: boolean;
}

const KNIGHT_CLICK_WINDOW_MS = 3000;
const KNIGHT_REQUIRED_CLICKS = 3;
const SECRET_KEYWORD = 'knight';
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

export function ChessEasterEggProvider({
  children,
  disabled = false,
}: ChessEasterEggProviderProps) {
  const {isChaosActive} = useChaosTrigger();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [knightPulseTick, setKnightPulseTick] = useState(0);

  const clickTimestampsRef = useRef<number[]>([]);
  const keyBufferRef = useRef<string>('');
  const {
    LazyComponent: LazyChessboardAliveGame,
    retryNonce,
    resetRetry,
  } = useRetryableLazy(loadChessboardAliveGame);

  const openChessExperience = useCallback(() => {
    if (disabled || isChaosActive || isOpen) return;
    if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
    if (document.documentElement.hasAttribute('data-butterfly-flight')) return;
    clickTimestampsRef.current = [];
    keyBufferRef.current = '';
    setHasOpened(true);
    setIsOpen(true);
  }, [disabled, isChaosActive, isOpen]);

  const closeChessExperience = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Close safely if Paper Universe or Chaos activates unexpectedly
  useEffect(() => {
    if (disabled && isOpen) {
      setIsOpen(false);
    }
  }, [disabled, isOpen]);

  // Trigger 1: Clicking hidden footer knight symbol 3 times within ~3 seconds
  const registerKnightClick = useCallback(
    (e?: React.MouseEvent | React.KeyboardEvent) => {
      if (disabled || isChaosActive || isOpen) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (document.documentElement.hasAttribute('data-butterfly-flight')) return;

      const now = Date.now();
      const recent = clickTimestampsRef.current.filter(
        (ts) => now - ts <= KNIGHT_CLICK_WINDOW_MS,
      );
      recent.push(now);
      clickTimestampsRef.current = recent;

      setKnightPulseTick((n) => n + 1);

      if (recent.length === 1) {
        prefetchChunk(loadChessboardAliveGame);
      }

      if (recent.length >= KNIGHT_REQUIRED_CLICKS) {
        clickTimestampsRef.current = [];
        e?.preventDefault?.();
        e?.stopPropagation?.();
        openChessExperience();
      }
    },
    [disabled, isChaosActive, isOpen, openChessExperience],
  );

  // Trigger 2: Typing the secret word "knight" anywhere outside editable fields
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (disabled || isChaosActive || isOpen) return;
      if (document.documentElement.hasAttribute('data-butterfly-flight')) {
        keyBufferRef.current = '';
        return;
      }
      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) {
        keyBufferRef.current = '';
        return;
      }
      if (IGNORED_MODIFIER_KEYS.has(e.key)) return;
      if (
        isEditableElement(e.target) ||
        isEditableElement(document.activeElement)
      ) {
        keyBufferRef.current = '';
        return;
      }
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
        keyBufferRef.current = '';
        return;
      }

      if (e.key.length !== 1) {
        keyBufferRef.current = '';
        return;
      }

      const ch = e.key.toLowerCase();
      const next = keyBufferRef.current + ch;

      if (SECRET_KEYWORD.startsWith(next)) {
        keyBufferRef.current = next;
        if (next.length === 1) {
          prefetchChunk(loadChessboardAliveGame);
        }
        if (next === SECRET_KEYWORD) {
          keyBufferRef.current = '';
          e.preventDefault();
          openChessExperience();
        }
      } else if (SECRET_KEYWORD.startsWith(ch)) {
        keyBufferRef.current = ch;
        prefetchChunk(loadChessboardAliveGame);
      } else {
        keyBufferRef.current = '';
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      keyBufferRef.current = '';
    };
  }, [disabled, isChaosActive, isOpen, openChessExperience]);

  const contextValue = useMemo<ChessEasterEggContextValue>(
    () => ({
      registerKnightClick,
      knightPulseTick,
      isChessOpen: isOpen,
    }),
    [isOpen, knightPulseTick, registerKnightClick],
  );

  const handleChunkError = useCallback(() => {
    setIsOpen(false);
    setHasOpened(false);
    resetRetry();
  }, [resetRetry]);

  return (
    <ChessEasterEggContext.Provider value={contextValue}>
      {children}
      {(hasOpened || isOpen) && (
        <SafeLazyOverlay resetKey={retryNonce} onError={handleChunkError}>
          <LazyChessboardAliveGame
            isOpen={isOpen}
            onClose={closeChessExperience}
          />
        </SafeLazyOverlay>
      )}
    </ChessEasterEggContext.Provider>
  );
}
