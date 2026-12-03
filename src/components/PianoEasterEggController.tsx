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
import {PianoChamber} from './PianoChamber';

interface PianoEasterEggContextValue {
  isPianoOpen: boolean;
}

const PianoEasterEggContext = createContext<PianoEasterEggContextValue>({
  isPianoOpen: false,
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
  const [attemptId, setAttemptId] = useState(0);
  // Starts Off (no autoplay); remembered during current browser session if toggled
  const [soundEnabled, setSoundEnabled] = useState(false);

  const stepRef = useRef(0);
  const seqStartTimeRef = useRef(0);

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
    setAttemptId((n) => n + 1);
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
    if (disabled && isOpen) {
      setIsOpen(false);
    }
  }, [disabled, isOpen]);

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
    () => ({isPianoOpen: isOpen}),
    [isOpen],
  );

  return (
    <PianoEasterEggContext.Provider value={contextValue}>
      {children}
      <PianoChamber
        isOpen={isOpen}
        attemptId={attemptId}
        soundEnabled={soundEnabled}
        onToggleSound={setSoundEnabled}
        onClose={closePiano}
      />
    </PianoEasterEggContext.Provider>
  );
}
