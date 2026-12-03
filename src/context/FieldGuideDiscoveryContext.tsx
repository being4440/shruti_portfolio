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
import {useChaosTrigger} from '../components/ChaosModeController';
import {useChessEasterEgg} from '../components/ChessEasterEggController';
import {useButterflyEffect} from '../components/ButterflyEffectController';
import {usePianoEasterEgg} from '../components/PianoEasterEggController';
import type {ChaosPhase} from '../data/chaosThemes';

export type FieldGuideEntryId =
  | 'paper-universe'
  | 'chaos-mode'
  | 'chessboard-alive'
  | 'butterfly-effect'
  | 'piano'
  | 'fibonacci';

interface DiscoveryState {
  'paper-universe': boolean;
  'chaos-mode': boolean;
  'chessboard-alive': boolean;
  'butterfly-effect': boolean;
  piano: boolean;
  fibonacci: boolean;
}

interface FieldGuideDiscoveryContextValue {
  discovered: DiscoveryState;
  discoveredCount: number;
  totalCount: number;
}

const STORAGE_KEY = 'shruti-portfolio-curiosity-discoveries-v1';

const DEFAULT_STATE: DiscoveryState = {
  'paper-universe': false,
  'chaos-mode': false,
  'chessboard-alive': false,
  'butterfly-effect': false,
  piano: false,
  fibonacci: false,
};

function readStoredDiscoveries(): DiscoveryState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<Record<FieldGuideEntryId, unknown>>;
    return {
      'paper-universe': parsed['paper-universe'] === true,
      'chaos-mode': parsed['chaos-mode'] === true,
      'chessboard-alive': parsed['chessboard-alive'] === true,
      'butterfly-effect': parsed['butterfly-effect'] === true,
      piano: parsed.piano === true,
      fibonacci: parsed.fibonacci === true,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const FieldGuideDiscoveryContext =
  createContext<FieldGuideDiscoveryContextValue>({
    discovered: DEFAULT_STATE,
    discoveredCount: 0,
    totalCount: 6,
  });

export function useFieldGuideDiscovery(): FieldGuideDiscoveryContextValue {
  return useContext(FieldGuideDiscoveryContext);
}

interface FieldGuideDiscoveryProviderProps {
  children: ReactNode;
  paperUniverseLaunched: boolean;
  portfolioActive: boolean;
}

export function FieldGuideDiscoveryProvider({
  children,
  paperUniverseLaunched,
  portfolioActive,
}: FieldGuideDiscoveryProviderProps) {
  const {chaosPhase} = useChaosTrigger();
  const {isChessOpen} = useChessEasterEgg();
  const {effectState} = useButterflyEffect();
  const {isPianoOpen} = usePianoEasterEgg();

  const [discovered, setDiscovered] = useState<DiscoveryState>(() =>
    readStoredDiscoveries(),
  );

  const prevChaosPhaseRef = useRef<ChaosPhase>('idle');

  const markDiscovered = useCallback((id: FieldGuideEntryId) => {
    setDiscovered((prev) => {
      if (prev[id]) return prev;
      const next: DiscoveryState = {...prev, [id]: true};
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota/private mode errors
      }
      return next;
    });
  }, []);

  // 1. Paper Universe: genuine completion when collapse finishes & universe view launches
  useEffect(() => {
    if (paperUniverseLaunched) {
      markDiscovered('paper-universe');
    }
  }, [markDiscovered, paperUniverseLaunched]);

  // 2. Chaos Mode: genuine completion when reconstruction finishes cleanly into idle
  useEffect(() => {
    const prev = prevChaosPhaseRef.current;
    prevChaosPhaseRef.current = chaosPhase;
    if (portfolioActive && prev === 'reconstruction' && chaosPhase === 'idle') {
      markDiscovered('chaos-mode');
    }
  }, [chaosPhase, markDiscovered, portfolioActive]);

  // 3. Chessboard Is Alive: genuine completion when visitor unlocks the hidden message
  useEffect(() => {
    if (!isChessOpen) return;

    const checkUnlocked = () => {
      const dialog = document.querySelector('[role="dialog"][aria-modal="true"]');
      if (
        dialog &&
        dialog.textContent?.includes('You found another way to think.')
      ) {
        markDiscovered('chessboard-alive');
        return true;
      }
      return false;
    };

    if (checkUnlocked()) return;

    const observer = new MutationObserver(() => {
      if (checkUnlocked()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [isChessOpen, markDiscovered]);

  // 4. Butterfly Effect: genuine completion when journey finishes
  useEffect(() => {
    if (effectState === 'completed') {
      markDiscovered('butterfly-effect');
    }
  }, [effectState, markDiscovered]);

  // 5. Piano: genuine completion when original musical sequence unlocks hidden message
  useEffect(() => {
    if (!isPianoOpen) return;

    const checkUnlocked = () => {
      const dialog = document.querySelector('[data-piano-dialog="true"]');
      if (
        dialog &&
        dialog.textContent?.includes('Not everything needs an algorithm.')
      ) {
        markDiscovered('piano');
        return true;
      }
      return false;
    };

    if (checkUnlocked()) return;

    const observer = new MutationObserver(() => {
      if (checkUnlocked()) {
        observer.disconnect();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => observer.disconnect();
  }, [isPianoOpen, markDiscovered]);

  // 6. Fibonacci: genuine completion only when depth >= 8 and >= 2 visual modes explored
  useEffect(() => {
    const onFibonacciExplore = (event: Event) => {
      const detail = (
        event as CustomEvent<{depth?: number; patternCount?: number}>
      ).detail;
      if (
        detail &&
        typeof detail.depth === 'number' &&
        detail.depth >= 8 &&
        typeof detail.patternCount === 'number' &&
        detail.patternCount >= 2
      ) {
        markDiscovered('fibonacci');
      }
    };
    window.addEventListener('curiosity:fibonacci-explored', onFibonacciExplore);
    return () =>
      window.removeEventListener(
        'curiosity:fibonacci-explored',
        onFibonacciExplore,
      );
  }, [markDiscovered]);

  const value = useMemo<FieldGuideDiscoveryContextValue>(() => {
    const discoveredCount = Math.min(
      6,
      Object.values(discovered).filter(Boolean).length,
    );
    return {
      discovered,
      discoveredCount,
      totalCount: 6,
    };
  }, [discovered]);

  return (
    <FieldGuideDiscoveryContext.Provider value={value}>
      {children}
    </FieldGuideDiscoveryContext.Provider>
  );
}
