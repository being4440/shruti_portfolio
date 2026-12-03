import {useEffect, useRef, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import {useViewportAndMotion} from '../hooks/useViewportAndMotion';

interface OrigamiButterflyProps {
  onSettled?: () => void;
  staticOpen?: boolean;
}

type UnfoldStage =
  | 'packet'
  | 'body'
  | 'upper-left'
  | 'upper-right'
  | 'lower-left'
  | 'lower-right'
  | 'complete';

const UNFOLD_SEQUENCE: {stage: UnfoldStage; delayAfterPrevMs: number}[] = [
  {stage: 'body', delayAfterPrevMs: 550},
  {stage: 'upper-left', delayAfterPrevMs: 570},
  {stage: 'upper-right', delayAfterPrevMs: 430},
  {stage: 'lower-left', delayAfterPrevMs: 550},
  {stage: 'lower-right', delayAfterPrevMs: 400},
  {stage: 'complete', delayAfterPrevMs: 650},
];

/**
 * The Grand Origami Butterfly
 * Handcrafted 3D layered paper sculpture in Royal Lavender (#A995CF),
 * Soft Lilac (#DCCEF0), Pale Lavender (#E9DFF5), Dusty Periwinkle (#A99ACF),
 * Dusty Rose (#D8B8CC), Muted Mauve (#B79BBE), Ivory (#F5F0E9), and
 * Deep Plum (#352744 / #514064) for subtle crease shadows.
 *
 * Uses IntersectionObserver to pause wing motion offscreen and resume when visible,
 * while respecting prefers-reduced-motion with a serene static open pose.
 */
export function OrigamiButterfly({
  onSettled,
  staticOpen = false,
}: OrigamiButterflyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const {isVisible, prefersReducedMotion} = useViewportAndMotion(containerRef, {
    threshold: 0.15,
    rootMargin: '40px 0px',
  });

  const isStaticMode = staticOpen || prefersReducedMotion;

  const [stage, setStage] = useState<UnfoldStage>(() =>
    isStaticMode ? 'complete' : 'packet',
  );
  const [runId, setRunId] = useState(0);
  const [isFluttering, setIsFluttering] = useState(false);

  // Track which step of the unfolding sequence we are currently on so pausing offscreen resumes cleanly
  const [sequenceIndex, setSequenceIndex] = useState<number>(() =>
    isStaticMode ? UNFOLD_SEQUENCE.length : 0,
  );

  // Reset on manual replay or reduced-motion transition
  useEffect(() => {
    if (isStaticMode) {
      setStage('complete');
      setSequenceIndex(UNFOLD_SEQUENCE.length);
      setIsFluttering(false);
      onSettled?.();
      return;
    }

    setStage('packet');
    setSequenceIndex(0);
    setIsFluttering(false);
  }, [runId, isStaticMode, onSettled]);

  // Step-by-step unfolding advances only while butterfly is visible in viewport
  useEffect(() => {
    if (isStaticMode || !isVisible) return;
    if (sequenceIndex >= UNFOLD_SEQUENCE.length) return;

    const currentStep = UNFOLD_SEQUENCE[sequenceIndex];
    const timer = window.setTimeout(() => {
      setStage(currentStep.stage);
      const nextIndex = sequenceIndex + 1;
      setSequenceIndex(nextIndex);
      if (currentStep.stage === 'complete') {
        onSettled?.();
      }
    }, currentStep.delayAfterPrevMs);

    return () => window.clearTimeout(timer);
  }, [isStaticMode, isVisible, sequenceIndex, onSettled]);

  // Once settled in 'complete', wait for the unfolding CSS transition to settle at 15/-15/11/-11 deg
  // before activating the GPU-composited keyframe flutter (which begins at the exact same angles)
  useEffect(() => {
    if (isStaticMode || stage !== 'complete') {
      setIsFluttering(false);
      return;
    }
    if (!isVisible) return;

    const settleTimer = window.setTimeout(() => {
      setIsFluttering(true);
    }, 820);

    return () => window.clearTimeout(settleTimer);
  }, [isStaticMode, stage, isVisible]);

  const idxMap: Record<UnfoldStage, number> = {
    packet: 0,
    body: 1,
    'upper-left': 2,
    'upper-right': 3,
    'lower-left': 4,
    'lower-right': 5,
    complete: 6,
  };
  const step = idxMap[stage];

  const isBodyReady = step >= 1;
  const isLeftUpperOpen = step >= 2;
  const isRightUpperOpen = step >= 3;
  const isLeftLowerOpen = step >= 4;
  const isRightLowerOpen = step >= 5;
  const isComplete = step >= 6;

  const upperLeftAngle = isLeftUpperOpen ? 15 : 88;
  const upperRightAngle = isRightUpperOpen ? -15 : -88;
  const lowerLeftAngle = isLeftLowerOpen ? 11 : 86;
  const lowerRightAngle = isRightLowerOpen ? -11 : -86;

  const wingPlayState =
    isVisible && !isStaticMode && isFluttering ? 'running' : 'paused';

  return (
    <div
      ref={containerRef}
      className="origami-butterfly-stage flex flex-col items-center select-none w-full"
    >
      {/* Exhibition Stage */}
      <div
        className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[540px] h-[270px] sm:h-[360px] lg:h-[430px] flex items-center justify-center"
        style={{perspective: '1300px'}}
        aria-label="Grand three-dimensional lavender origami butterfly sculpture"
        role="img"
      >
        {/* Soft natural directional ambient shadow on the paper background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#514064]/15 blur-2xl"
          style={{
            width: isLeftUpperOpen
              ? isRightUpperOpen
                ? '76%'
                : '52%'
              : '24%',
            height: isLeftLowerOpen ? '58%' : '22%',
            opacity: isBodyReady ? 0.85 : 0.6,
            transition: isStaticMode
              ? 'none'
              : 'all 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* STAGE 1: Tightly Folded Lavender Paper Packet */}
        {!isStaticMode && (
          <div
            aria-hidden="true"
            style={{
              opacity: isBodyReady ? 0 : 1,
              transform: isBodyReady
                ? 'scale(1.25) rotateX(15deg)'
                : 'scale(1) rotateX(24deg) rotateZ(-8deg)',
              transition: 'all 520ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-20"
          >
            <svg
              viewBox="0 0 120 120"
              className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_12px_18px_rgba(81,64,100,0.22)]"
            >
              <polygon
                points="60,12 96,56 60,104 24,56"
                fill="#E9DFF5"
                stroke="#514064"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
              <polygon
                points="60,12 96,56 60,64"
                fill="#DCCEF0"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polygon
                points="60,64 24,56 60,104"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polygon
                points="60,12 60,104 42,58"
                fill="#F5F0E9"
                fillOpacity="0.65"
                stroke="#514064"
                strokeWidth="0.8"
              />
            </svg>
          </div>
        )}

        {/* STAGE 2–5: GRAND 3D BUTTERFLY SCULPTURE (body remains stable while wings animate) */}
        <div
          className="relative w-[300px] h-[250px] sm:w-[400px] sm:h-[330px] lg:w-[480px] lg:h-[390px] flex items-center justify-center elevation-3"
          style={{
            transformStyle: 'preserve-3d',
            transform: isBodyReady
              ? 'rotateX(19deg) rotateZ(-7deg) scale(1)'
              : 'rotateX(34deg) rotateZ(-14deg) scale(0.42)',
            opacity: isBodyReady ? 1 : 0,
            transition: isStaticMode
              ? 'none'
              : 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
          }}
        >
          {/* LOWER WINGS */}
          {/* LEFT LOWER WING */}
          <div
            style={{
              width: '50%',
              height: '100%',
              left: 0,
              top: 0,
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
              transform: `translateZ(-4px) rotateY(${lowerLeftAngle}deg) rotateX(${isLeftLowerOpen ? 0 : 28}deg)`,
              opacity: isLeftLowerOpen ? 1 : 0,
              transition: isStaticMode
                ? 'none'
                : 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease',
              animationPlayState: wingPlayState,
            }}
            className={`absolute ${
              isFluttering && !isStaticMode ? 'butterfly-flutter-lower-left' : ''
            }`}
          >
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(81,64,100,0.18)]"
            >
              <polygon
                points="240,196 112,188 76,220 240,226"
                fill="#514064"
                fillOpacity="0.14"
              />
              <polygon
                points="240,196 98,196 48,256 96,338 176,348 240,264"
                fill="#A99ACF"
                stroke="#514064"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <polygon
                points="240,196 146,238 176,348 240,264"
                fill="#DCCEF0"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="48,256 146,238 96,338"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="96,338 146,238 176,348"
                fill="#B79BBE"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polyline
                points="48,256 96,338 176,348"
                fill="none"
                stroke="#F5F0E9"
                strokeWidth="1.6"
                strokeOpacity="0.7"
              />
              <line
                x1="240"
                y1="196"
                x2="48"
                y2="256"
                stroke="#514064"
                strokeWidth="0.85"
                strokeDasharray="3 3"
              />
              <line
                x1="240"
                y1="264"
                x2="96"
                y2="338"
                stroke="#F5F0E9"
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
            </svg>
          </div>

          {/* RIGHT LOWER WING */}
          <div
            style={{
              width: '50%',
              height: '100%',
              right: 0,
              top: 0,
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              transform: `translateZ(-4px) rotateY(${lowerRightAngle}deg) rotateX(${isRightLowerOpen ? 0 : 28}deg)`,
              opacity: isRightLowerOpen ? 1 : 0,
              transition: isStaticMode
                ? 'none'
                : 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease',
              animationPlayState: wingPlayState,
            }}
            className={`absolute ${
              isFluttering && !isStaticMode ? 'butterfly-flutter-lower-right' : ''
            }`}
          >
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(81,64,100,0.18)]"
            >
              <polygon
                points="0,196 128,188 164,220 0,226"
                fill="#514064"
                fillOpacity="0.16"
              />
              <polygon
                points="0,196 142,196 192,256 144,338 64,348 0,264"
                fill="#A995CF"
                stroke="#514064"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              <polygon
                points="0,196 94,238 64,348 0,264"
                fill="#D4C3EA"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="192,256 94,238 144,338"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="144,338 94,238 64,348"
                fill="#B79BBE"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <polyline
                points="192,256 144,338 64,348"
                fill="none"
                stroke="#F5F0E9"
                strokeWidth="1.5"
                strokeOpacity="0.65"
              />
              <line
                x1="0"
                y1="196"
                x2="192"
                y2="256"
                stroke="#514064"
                strokeWidth="0.85"
                strokeDasharray="3 3"
              />
            </svg>
          </div>

          {/* UPPER WINGS */}
          {/* LEFT UPPER WING */}
          <div
            style={{
              width: '50%',
              height: '100%',
              left: 0,
              top: 0,
              transformOrigin: 'right center',
              transformStyle: 'preserve-3d',
              transform: `translateZ(2px) rotateY(${upperLeftAngle}deg)`,
              opacity: isLeftUpperOpen ? 1 : 0,
              transition: isStaticMode
                ? 'none'
                : 'transform 780ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
              animationPlayState: wingPlayState,
            }}
            className={`absolute ${
              isFluttering && !isStaticMode ? 'butterfly-flutter-upper-left' : ''
            }`}
          >
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_16px_22px_rgba(81,64,100,0.2)]"
            >
              <defs>
                <linearGradient id="leftUpperGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop className="ob-stop-light" offset="0%" stopColor="#E9DFF5" />
                  <stop className="ob-stop-mid" offset="52%" stopColor="#DCCEF0" />
                  <stop className="ob-stop-deep" offset="100%" stopColor="#A995CF" />
                </linearGradient>
              </defs>

              <polygon
                points="240,148 92,48 56,126 112,188 240,202"
                fill="url(#leftUpperGrad)"
                stroke="#514064"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              <polygon
                points="240,148 136,124 112,188 240,202"
                fill="#F5F0E9"
                fillOpacity="0.88"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="240,148 92,48 136,124"
                fill="#E9DFF5"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="92,48 56,126 136,124"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="56,126 112,188 136,124"
                fill="#B79BBE"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <line
                x1="240"
                y1="148"
                x2="56"
                y2="126"
                stroke="#514064"
                strokeWidth="0.85"
                strokeDasharray="3 3"
              />
              <polyline
                points="92,48 56,126 112,188"
                fill="none"
                stroke="#F5F0E9"
                strokeWidth="1.6"
                strokeOpacity="0.7"
              />
            </svg>

            {/* Outer Upper Wing Tip Panel */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transformOrigin: '38% 12%',
                transform: isLeftUpperOpen
                  ? 'rotate3d(0.4, 1, -0.15, 6deg)'
                  : 'rotate3d(0.4, 1, -0.15, 132deg)',
                transition: isStaticMode
                  ? 'none'
                  : 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1) 220ms',
              }}
            >
              <svg viewBox="0 0 240 390" className="w-full h-full overflow-visible">
                <polygon
                  points="92,48 20,56 14,104 56,126"
                  fill="#DCCEF0"
                  stroke="#514064"
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <polygon
                  points="20,56 14,104 52,88"
                  fill="#E9DFF5"
                  stroke="#514064"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                />
                <polygon
                  points="92,48 20,56 52,88"
                  fill="#D8B8CC"
                  fillOpacity="0.82"
                  stroke="#514064"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                />
                <polyline
                  points="92,48 20,56 14,104"
                  fill="none"
                  stroke="#F5F0E9"
                  strokeWidth="1.5"
                  strokeOpacity="0.75"
                />
              </svg>
            </div>
          </div>

          {/* RIGHT UPPER WING */}
          <div
            style={{
              width: '50%',
              height: '100%',
              right: 0,
              top: 0,
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              transform: `translateZ(2px) rotateY(${upperRightAngle}deg)`,
              opacity: isRightUpperOpen ? 1 : 0,
              transition: isStaticMode
                ? 'none'
                : 'transform 780ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
              animationPlayState: wingPlayState,
            }}
            className={`absolute ${
              isFluttering && !isStaticMode ? 'butterfly-flutter-upper-right' : ''
            }`}
          >
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_16px_22px_rgba(81,64,100,0.2)]"
            >
              <defs>
                <linearGradient id="rightUpperGrad" x1="1" y1="0" x2="0" y2="1">
                  <stop className="ob-stop-mid" offset="0%" stopColor="#DCCEF0" />
                  <stop className="ob-stop-rose" offset="55%" stopColor="#B79BBE" />
                  <stop className="ob-stop-deep" offset="100%" stopColor="#A995CF" />
                </linearGradient>
              </defs>

              <polygon
                points="0,148 148,48 184,126 128,188 0,202"
                fill="url(#rightUpperGrad)"
                stroke="#514064"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              <polygon
                points="0,148 104,124 128,188 0,202"
                fill="#E9DFF5"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="0,148 148,48 104,124"
                fill="#DCCEF0"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="148,48 184,126 104,124"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              <polygon
                points="184,126 128,188 104,124"
                fill="#A99ACF"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              <line
                x1="0"
                y1="148"
                x2="184"
                y2="126"
                stroke="#514064"
                strokeWidth="0.85"
                strokeDasharray="3 3"
              />
              <polyline
                points="148,48 184,126 128,188"
                fill="none"
                stroke="#F5F0E9"
                strokeWidth="1.5"
                strokeOpacity="0.65"
              />
            </svg>

            {/* Right Outer Upper Wing Tip Panel */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transformOrigin: '62% 12%',
                transform: isRightUpperOpen
                  ? 'rotate3d(0.4, -1, 0.15, 6deg)'
                  : 'rotate3d(0.4, -1, 0.15, 132deg)',
                transition: isStaticMode
                  ? 'none'
                  : 'transform 760ms cubic-bezier(0.22, 1, 0.36, 1) 220ms',
              }}
            >
              <svg viewBox="0 0 240 390" className="w-full h-full overflow-visible">
                <polygon
                  points="148,48 220,56 226,104 184,126"
                  fill="#C8B6E2"
                  stroke="#514064"
                  strokeWidth="1.05"
                  strokeLinejoin="round"
                />
                <polygon
                  points="220,56 226,104 188,88"
                  fill="#DCCEF0"
                  stroke="#514064"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                />
                <polygon
                  points="148,48 220,56 188,88"
                  fill="#D8B8CC"
                  fillOpacity="0.85"
                  stroke="#514064"
                  strokeWidth="0.85"
                  strokeLinejoin="round"
                />
                <polyline
                  points="148,48 220,56 226,104"
                  fill="none"
                  stroke="#F5F0E9"
                  strokeWidth="1.4"
                  strokeOpacity="0.65"
                />
              </svg>
            </div>
          </div>

          {/* CENTRAL FOLDED BODY & ANTENNAE (Remains completely stable while wings animate) */}
          <div
            style={{
              transform: 'translateZ(8px)',
            }}
            className="pointer-events-none relative z-20 w-[64px] h-[250px] sm:h-[310px] flex items-center justify-center"
          >
            <svg viewBox="0 0 64 260" className="w-full h-full overflow-visible">
              <g
                style={{
                  opacity: isComplete ? 1 : 0,
                  transform: isComplete
                    ? 'translateY(0px) scaleY(1)'
                    : 'translateY(14px) scaleY(0.2)',
                  transformOrigin: '32px 72px',
                  transition: isStaticMode
                    ? 'none'
                    : 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <path
                  d="M30 74 C24 44, 16 26, 8 18"
                  fill="none"
                  stroke="#514064"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M34 74 C40 44, 48 26, 56 18"
                  fill="none"
                  stroke="#514064"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <circle cx="8" cy="18" r="1.8" fill="#514064" />
                <circle cx="56" cy="18" r="1.8" fill="#514064" />
              </g>

              <polygon
                points="32,68 41,96 37,168 32,208 27,168 23,96"
                fill="#514064"
                stroke="#352744"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <polygon
                points="32,68 23,96 27,168 32,208"
                fill="#8B76AA"
                stroke="#514064"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              <line
                x1="32"
                y1="70"
                x2="32"
                y2="205"
                stroke="#F5F0E9"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              <polygon
                points="32,68 38,84 32,96 26,84"
                fill="#DCCEF0"
                stroke="#514064"
                strokeWidth="0.9"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Exhibition Caption + Quiet Replay Unfolding Control */}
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
              onClick={() => setRunId((n) => n + 1)}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#352744] hover:text-[#5E478C] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064] px-2 py-1 rounded-[4px]"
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
