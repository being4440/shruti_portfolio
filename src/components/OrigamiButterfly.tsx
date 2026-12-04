import {useCallback, useEffect, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import {useButterflyEffect} from './ButterflyEffectController';
import {
  ChunkErrorBoundary,
  prefetchChunk,
  scheduleAfterFirstPaint,
  useRetryableLazy,
} from '../utils/lazySafe';
import type {OrigamiButterflyProps} from './OrigamiButterflyScene';
import {Suspense} from 'react';

const loadOrigamiButterflyScene = () => import('./OrigamiButterflyScene');

function OrigamiButterflyPlaceholder({
  onEarlyInteract,
  isStaticMode,
  prefersReducedMotion,
}: {
  onEarlyInteract: () => void;
  isStaticMode: boolean;
  prefersReducedMotion: boolean;
}) {
  const {effectState, registerButterflyClick, butterflyPulseTick} =
    useButterflyEffect();

  const isFlyingAway =
    !isStaticMode && effectState !== 'idle' && effectState !== 'completed';

  return (
    <div className="origami-butterfly-stage flex flex-col items-center select-none w-full">
      <div
        onPointerEnter={onEarlyInteract}
        onTouchStart={onEarlyInteract}
        onMouseDown={(e) => {
          if (e.detail >= 2) e.preventDefault();
        }}
        onClick={(e) => {
          onEarlyInteract();
          registerButterflyClick(e);
        }}
        className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[540px] h-[270px] sm:h-[360px] lg:h-[430px] flex items-center justify-center cursor-pointer"
        aria-label="Interactive three-dimensional lavender origami butterfly sculpture"
        role="img"
      >
        {butterflyPulseTick > 0 && effectState === 'idle' && (
          <span
            key={butterflyPulseTick}
            aria-hidden="true"
            className="chaos-logo-pulse pointer-events-none absolute w-24 h-24 rounded-full"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#514064]/15 blur-2xl"
          style={{
            width: '74%',
            height: '54%',
            opacity: isFlyingAway ? 0 : 0.72,
          }}
        />

        <svg
          viewBox="0 0 240 200"
          className={`w-60 h-52 relative z-10 ${
            prefersReducedMotion ? '' : 'transition-transform duration-700'
          } ${isFlyingAway ? '-translate-y-6 scale-105' : ''}`}
          aria-hidden="true"
        >
          <polygon
            points="120,96 42,26 24,84 68,120"
            fill="#DCCEF0"
            stroke="#514064"
            strokeWidth="1.1"
          />
          <polygon
            points="120,96 198,26 216,84 172,120"
            fill="#C8B6E2"
            stroke="#514064"
            strokeWidth="1.1"
          />
          <polygon
            points="120,104 52,110 74,168 120,144"
            fill="#A99ACF"
            stroke="#514064"
            strokeWidth="1.1"
          />
          <polygon
            points="120,104 188,110 166,168 120,144"
            fill="#B79BBE"
            stroke="#514064"
            strokeWidth="1.1"
          />
          <polygon
            points="120,64 126,102 120,156 114,102"
            fill="#514064"
          />
        </svg>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-[13px] sm:text-[14px] tracking-wide text-[#514064]">
        <span
          style={{fontFamily: 'var(--font-note)'}}
          className="text-xl text-[#514064] font-medium"
        >
          lavender paper · folded sculpture
        </span>
        {!isStaticMode && (
          <>
            <span aria-hidden="true" className="text-[#72627F]">
              ·
            </span>
            <button
              type="button"
              disabled={isFlyingAway}
              onClick={onEarlyInteract}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#352744] hover:text-[#5E478C] transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064] px-2 py-1 rounded-[4px]"
              title="Replay origami unfolding sequence"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay unfolding</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * Lightweight hero shell for the 3D Origami Butterfly.
 * Defers downloading and compiling Three.js until strictly after first paint
 * (or immediately on pointer/click/Shift+B interaction), reserving exact stage
 * dimensions with a theme-adapted SVG origami placeholder.
 */
export function OrigamiButterfly({
  onSettled,
  staticOpen = false,
}: OrigamiButterflyProps) {
  const {effectState, notifyEffectState} = useButterflyEffect();
  const [shouldMountScene, setShouldMountScene] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const {
    LazyComponent: LazyButterflyScene,
    retryNonce,
    resetRetry,
  } = useRetryableLazy(loadOrigamiButterflyScene);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const isStaticMode = staticOpen || prefersReducedMotion;

  useEffect(() => {
    if (isStaticMode) {
      onSettled?.();
    }
  }, [isStaticMode, onSettled]);

  const activateScene = useCallback(() => {
    prefetchChunk(loadOrigamiButterflyScene);
    setShouldMountScene(true);
  }, []);

  // Load 3D Three.js scene automatically after first paint
  useEffect(() => {
    return scheduleAfterFirstPaint(() => {
      activateScene();
    }, 1200);
  }, [activateScene]);

  // If Butterfly Effect triggers before idle mount completes, start immediately
  useEffect(() => {
    if (effectState !== 'idle') {
      activateScene();
    }
  }, [effectState, activateScene]);

  const handleSceneChunkError = useCallback(() => {
    setShouldMountScene(false);
    resetRetry();
    if (effectState !== 'idle') {
      notifyEffectState('idle');
    }
  }, [effectState, notifyEffectState, resetRetry]);

  const placeholder = (
    <OrigamiButterflyPlaceholder
      onEarlyInteract={activateScene}
      isStaticMode={isStaticMode}
      prefersReducedMotion={prefersReducedMotion}
    />
  );

  if (!shouldMountScene) {
    return placeholder;
  }

  return (
    <ChunkErrorBoundary
      resetKey={retryNonce}
      onError={handleSceneChunkError}
      fallback={placeholder}
    >
      <Suspense fallback={placeholder}>
        <LazyButterflyScene onSettled={onSettled} staticOpen={staticOpen} />
      </Suspense>
    </ChunkErrorBoundary>
  );
}
