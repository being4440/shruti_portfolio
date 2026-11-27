import {useEffect, useState} from 'react';
import {RotateCcw} from 'lucide-react';

interface OrigamiButterflyProps {
  onSettled?: () => void;
}

type UnfoldStage =
  | 'packet' // Stage 1: Small folded lavender paper packet
  | 'body' // Stage 2: Central folded body & ridge take shape
  | 'upper-left' // Stage 3a: Left upper wing + triangular tip unfold
  | 'upper-right' // Stage 3b: Right upper wing + triangular tip unfold
  | 'lower-left' // Stage 4a: Left lower wing emerges from beneath & unfolds
  | 'lower-right' // Stage 4b: Right lower wing emerges & unfolds symmetrically
  | 'complete'; // Stage 5: Antennae extend, wings settle softly

/**
 * The Grand Origami Butterfly
 * Handcrafted 3D layered paper sculpture in Royal Lavender (#A995CF),
 * Soft Lilac (#DCCEF0), Pale Lavender (#E9DFF5), Dusty Periwinkle (#A99ACF),
 * Dusty Rose (#D8B8CC), Muted Mauve (#B79BBE), Ivory (#F5F0E9), and
 * Deep Plum (#514064) for subtle crease shadows.
 */
export function OrigamiButterfly({onSettled}: OrigamiButterflyProps) {
  const [stage, setStage] = useState<UnfoldStage>('packet');
  const [runId, setRunId] = useState(0);
  const [breath, setBreath] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setStage('complete');
      onSettled?.();
      return;
    }

    setStage('packet');
    setBreath(false);

    const t1 = window.setTimeout(() => setStage('body'), 550);
    const t2 = window.setTimeout(() => setStage('upper-left'), 1120);
    const t3 = window.setTimeout(() => setStage('upper-right'), 1550);
    const t4 = window.setTimeout(() => setStage('lower-left'), 2100);
    const t5 = window.setTimeout(() => setStage('lower-right'), 2500);
    const t6 = window.setTimeout(() => {
      setStage('complete');
      onSettled?.();
    }, 3150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
      window.clearTimeout(t5);
      window.clearTimeout(t6);
    };
  }, [runId, onSettled]);

  // Occasional subtle resting paper breath once unfolded
  useEffect(() => {
    if (stage !== 'complete') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setBreath(true);
      window.setTimeout(() => setBreath(false), 1400);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [stage]);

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

  // 3D dihedral wing angles (subtle breathing once settled)
  const upperLeftAngle = isLeftUpperOpen ? (breath ? 24 : 15) : 88;
  const upperRightAngle = isRightUpperOpen ? (breath ? -24 : -15) : -88;
  const lowerLeftAngle = isLeftLowerOpen ? (breath ? 18 : 11) : 86;
  const lowerRightAngle = isRightLowerOpen ? (breath ? -18 : -11) : -86;

  return (
    <div className="flex flex-col items-center select-none w-full">
      {/* Exhibition Stage (occupies prominent ~45% hero visual area on desktop) */}
      <div
        className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[540px] h-[270px] sm:h-[360px] lg:h-[430px] flex items-center justify-center"
        style={{perspective: '1300px'}}
        aria-label="Grand three-dimensional lavender origami butterfly unfolding sculpture"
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
            transition: 'all 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />

        {/* STAGE 1: Small Tightly Folded Lavender Paper Packet (visible initially, folds open as body forms) */}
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
          <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_12px_18px_rgba(81,64,100,0.22)]">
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

        {/* STAGE 2–5: GRAND 3D BUTTERFLY SCULPTURE */}
        <div
          className="relative w-[300px] h-[250px] sm:w-[400px] sm:h-[330px] lg:w-[480px] lg:h-[390px] flex items-center justify-center elevation-3"
          style={{
            transformStyle: 'preserve-3d',
            transform: isBodyReady
              ? 'rotateX(19deg) rotateZ(-7deg) scale(1)'
              : 'rotateX(34deg) rotateZ(-14deg) scale(0.42)',
            opacity: isBodyReady ? 1 : 0,
            transition: 'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
          }}
        >
          {/* SVG Filters & Paper Textures shared across layered wings */}
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <defs>
              <filter id="butterflyPaperFiber" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.78"
                  numOctaves="3"
                  result="grain"
                />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0.32  0 0 0 0 0.25  0 0 0 0 0.39  0 0 0 0.08 0"
                  in="grain"
                  result="tintedGrain"
                />
                <feComposite in="tintedGrain" in2="SourceGraphic" operator="atop" />
              </filter>
            </defs>
          </svg>

          {/* ==================== STAGE 4: LOWER WINGS (sit beneath upper wings) ==================== */}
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
              transition:
                'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease',
            }}
            className="absolute"
          >
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_14px_18px_rgba(81,64,100,0.18)]"
            >
              {/* Overlapping shadow cast by upper wing onto lower wing */}
              <polygon
                points="240,196 112,188 76,220 240,226"
                fill="#514064"
                fillOpacity="0.14"
              />
              {/* Main lower wing Royal Lavender -> Dusty Periwinkle plane */}
              <polygon
                points="240,196 98,196 48,256 96,338 176,348 240,264"
                fill="#A99ACF"
                stroke="#514064"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              {/* Soft Lilac upper-inner fold facet */}
              <polygon
                points="240,196 146,238 176,348 240,264"
                fill="#DCCEF0"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              {/* Dusty Rose lower outer origami pleat */}
              <polygon
                points="48,256 146,238 96,338"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              {/* Muted Mauve lower-tail fold */}
              <polygon
                points="96,338 146,238 176,348"
                fill="#B79BBE"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              {/* Ivory paper thickness rim & crease highlights */}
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
              transition:
                'transform 720ms cubic-bezier(0.22, 1, 0.36, 1), opacity 360ms ease',
            }}
            className="absolute"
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

          {/* ==================== STAGE 3: UPPER WINGS (multi-panel sequential fold) ==================== */}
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
              transition:
                stage === 'complete'
                  ? 'transform 950ms cubic-bezier(0.45, 0.05, 0.55, 0.95), opacity 350ms ease'
                  : 'transform 780ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
            }}
            className="absolute"
          >
            {/* Inner Upper Wing Folded Body */}
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_16px_22px_rgba(81,64,100,0.2)]"
            >
              <defs>
                <linearGradient id="leftUpperGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#E9DFF5" />
                  <stop offset="52%" stopColor="#DCCEF0" />
                  <stop offset="100%" stopColor="#A995CF" />
                </linearGradient>
              </defs>

              {/* Base Pale Lavender -> Royal Lavender inner plane */}
              <polygon
                points="240,148 92,48 56,126 112,188 240,202"
                fill="url(#leftUpperGrad)"
                stroke="#514064"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              {/* Bright Ivory-Lilac ridge facet catching top-left light */}
              <polygon
                points="240,148 136,124 112,188 240,202"
                fill="#F5F0E9"
                fillOpacity="0.88"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              {/* Soft Lilac mid-triangle */}
              <polygon
                points="240,148 92,48 136,124"
                fill="#E9DFF5"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              {/* Dusty Rose diagonal fold pleat */}
              <polygon
                points="92,48 56,126 136,124"
                fill="#D8B8CC"
                stroke="#514064"
                strokeWidth="0.95"
                strokeLinejoin="round"
              />
              {/* Muted Mauve under-fold triangle */}
              <polygon
                points="56,126 112,188 136,124"
                fill="#B79BBE"
                stroke="#514064"
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
              {/* Subtle crease & edge thickness lines */}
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

            {/* Outer Upper Wing Tip Panel (rotates open along its diagonal crease!) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transformOrigin: '38% 12%',
                transform: isLeftUpperOpen
                  ? 'rotate3d(0.4, 1, -0.15, 6deg)'
                  : 'rotate3d(0.4, 1, -0.15, 132deg)',
                transition:
                  'transform 760ms cubic-bezier(0.22, 1, 0.36, 1) 220ms',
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
              transition:
                stage === 'complete'
                  ? 'transform 950ms cubic-bezier(0.45, 0.05, 0.55, 0.95), opacity 350ms ease'
                  : 'transform 780ms cubic-bezier(0.22, 1, 0.36, 1), opacity 350ms ease',
            }}
            className="absolute"
          >
            <svg
              viewBox="0 0 240 390"
              className="w-full h-full overflow-visible drop-shadow-[0_16px_22px_rgba(81,64,100,0.2)]"
            >
              <defs>
                <linearGradient id="rightUpperGrad" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#DCCEF0" />
                  <stop offset="55%" stopColor="#B79BBE" />
                  <stop offset="100%" stopColor="#A995CF" />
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
                transition:
                  'transform 760ms cubic-bezier(0.22, 1, 0.36, 1) 220ms',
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

          {/* ==================== STAGE 2 & 5: CENTRAL FOLDED BODY & ANTENNAE ==================== */}
          <div
            style={{
              transform: 'translateZ(8px)',
            }}
            className="pointer-events-none relative z-20 w-[64px] h-[250px] sm:h-[310px] flex items-center justify-center"
          >
            <svg viewBox="0 0 64 260" className="w-full h-full overflow-visible">
              {/* Stage 5: Delicate paper antennae extending gently */}
              <g
                style={{
                  opacity: isComplete ? 1 : 0,
                  transform: isComplete
                    ? 'translateY(0px) scaleY(1)'
                    : 'translateY(14px) scaleY(0.2)',
                  transformOrigin: '32px 72px',
                  transition: 'all 620ms cubic-bezier(0.22, 1, 0.36, 1)',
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

              {/* Folded Paper Central Thorax & Abdomen Ridge */}
              <polygon
                points="32,68 41,96 37,168 32,208 27,168 23,96"
                fill="#514064"
                stroke="#352744"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              {/* Lit Left Spine Facet */}
              <polygon
                points="32,68 23,96 27,168 32,208"
                fill="#8B76AA"
                stroke="#514064"
                strokeWidth="0.8"
                strokeLinejoin="round"
              />
              {/* Ivory Central Fold Highlight */}
              <line
                x1="32"
                y1="70"
                x2="32"
                y2="205"
                stroke="#F5F0E9"
                strokeWidth="1"
                strokeOpacity="0.65"
              />
              {/* Collar origami pleat */}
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
      <div className="mt-2 flex items-center gap-3 text-xs tracking-wide text-[#6E6A75]">
        <span
          style={{fontFamily: 'var(--font-note)'}}
          className="text-lg text-[#735BA3]"
        >
          lavender paper · folded sculpture
        </span>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => setRunId((n) => n + 1)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4752] hover:text-[#1E1D24] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#735BA3] px-1.5 py-0.5"
          title="Replay origami unfolding sequence"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay unfolding</span>
        </button>
      </div>
    </div>
  );
}
