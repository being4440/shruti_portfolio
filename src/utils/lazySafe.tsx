import {
  Component,
  ComponentType,
  lazy,
  LazyExoticComponent,
  ReactNode,
  Suspense,
  useCallback,
  useMemo,
  useState,
} from 'react';

export function prefetchChunk(loader: () => Promise<unknown>): void {
  try {
    void loader().catch(() => {
      // Ignore speculative prefetch errors (e.g. offline)
    });
  } catch {
    // Ignore synchronous loader issues
  }
}

/**
 * Schedules a non-urgent task strictly after first paint (double rAF + requestIdleCallback
 * with setTimeout fallback). Returns a cleanup cancel function.
 */
export function scheduleAfterFirstPaint(
  fn: () => void,
  timeoutMs = 1800,
): () => void {
  if (typeof window === 'undefined') return () => {};
  let cancelled = false;
  let raf1 = 0;
  let raf2 = 0;
  let idleId = 0;
  let timerId = 0;

  const run = () => {
    if (cancelled) return;
    fn();
  };

  raf1 = window.requestAnimationFrame(() => {
    raf2 = window.requestAnimationFrame(() => {
      if (cancelled) return;
      const win = window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: {timeout: number},
        ) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (typeof win.requestIdleCallback === 'function') {
        idleId = win.requestIdleCallback(run, {timeout: timeoutMs});
      } else {
        timerId = window.setTimeout(run, 1);
      }
    });
  });

  return () => {
    cancelled = true;
    if (raf1) window.cancelAnimationFrame(raf1);
    if (raf2) window.cancelAnimationFrame(raf2);
    const win = window as Window & {
      cancelIdleCallback?: (id: number) => void;
    };
    if (idleId && typeof win.cancelIdleCallback === 'function') {
      win.cancelIdleCallback(idleId);
    }
    if (timerId) window.clearTimeout(timerId);
  };
}

interface ChunkErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  resetKey?: string | number;
  onError?: (error: Error) => void;
}

interface ChunkErrorBoundaryState {
  hasError: boolean;
}

export class ChunkErrorBoundary extends Component<
  ChunkErrorBoundaryProps,
  ChunkErrorBoundaryState
> {
  state: ChunkErrorBoundaryState = {hasError: false};

  static getDerivedStateFromError(): ChunkErrorBoundaryState {
    return {hasError: true};
  }

  componentDidCatch(error: Error): void {
    this.props.onError?.(error);
  }

  componentDidUpdate(prevProps: ChunkErrorBoundaryProps): void {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({hasError: false});
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

/**
 * Returns a React.lazy component and a resetRetry() callback so that if a
 * dynamic chunk fails while offline, the next trigger can retry cleanly.
 */
export function useRetryableLazy<TProps extends object>(
  loader: () => Promise<{default: ComponentType<TProps>}>,
): {
  LazyComponent: LazyExoticComponent<ComponentType<TProps>>;
  retryNonce: number;
  resetRetry: () => void;
} {
  const [retryNonce, setRetryNonce] = useState(0);

  const LazyComponent = useMemo(
    () =>
      lazy(() =>
        loader().catch((err) => {
          throw err;
        }),
      ),
    // Recreate React.lazy only when retryNonce increments after a load failure
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [retryNonce],
  );

  const resetRetry = useCallback(() => {
    setRetryNonce((n) => n + 1);
  }, []);

  return {LazyComponent, retryNonce, resetRetry};
}

export function SafeLazyOverlay({
  children,
  fallback = null,
  resetKey,
  onError,
}: {
  children: ReactNode;
  fallback?: ReactNode;
  resetKey?: string | number;
  onError?: (error: Error) => void;
}) {
  return (
    <ChunkErrorBoundary resetKey={resetKey} onError={onError} fallback={null}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ChunkErrorBoundary>
  );
}
