/**
 * Luxury Crumpled Lavender Stationery Surface
 * Renders an organic, non-repeating crumpled paper topography with:
 * - Pale lavender base (#E9DFF5)
 * - Raised upper-left lit ridges (#F5F0FA)
 * - Mid-tone folds (#D6C8E8)
 * - Deeper recessed creases (#B8A6D0)
 * - Subtle mauve ambient shadows (#A995B8)
 * - Ultra-fine paper fibres (zero harsh strokes, zero dirty stains)
 */
export function CrumpledPaperHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="hero-backdrop-root pointer-events-none absolute inset-0 overflow-hidden bg-[#E9DFF5]"
    >
      {/* Broad studio-lit paper undulations */}
      <div
        className="hero-backdrop-glow absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 68% 54% at 18% 16%, rgba(245, 240, 250, 0.92) 0%, transparent 62%),
            radial-gradient(ellipse 60% 48% at 78% 24%, rgba(245, 240, 250, 0.65) 0%, transparent 58%),
            radial-gradient(ellipse 55% 45% at 54% 58%, rgba(214, 200, 232, 0.58) 0%, transparent 65%),
            radial-gradient(ellipse 72% 52% at 82% 82%, rgba(184, 166, 208, 0.38) 0%, transparent 64%),
            radial-gradient(ellipse 58% 46% at 14% 84%, rgba(214, 200, 232, 0.45) 0%, transparent 60%)
          `,
        }}
      />

      {/* Organic non-repeating crumpled facets, raised ridges, and recessed creases */}
      <svg
        viewBox="0 0 1440 960"
        preserveAspectRatio="xMidYMid slice"
        className="hero-backdrop-svg absolute inset-0 w-full h-full"
      >
        <defs>
          <filter id="softCreaseBlur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="fineCreaseBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          <filter id="paperFibreOverlay" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="4"
              seed="11"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.42  0 0 0 0 0.34  0 0 0 0 0.54  0 0 0 0.085 0"
            />
          </filter>

          {/* Directional lighting gradients for broad organic paper planes */}
          <linearGradient id="planeLit1" x1="0" y1="0" x2="1" y2="1">
            <stop className="hb-stop-1" offset="0%" stopColor="#F5F0FA" stopOpacity="0.85" />
            <stop className="hb-stop-2" offset="55%" stopColor="#E9DFF5" stopOpacity="0.35" />
            <stop className="hb-stop-3" offset="100%" stopColor="#D6C8E8" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="planeFold2" x1="0" y1="0" x2="0.8" y2="1">
            <stop className="hb-stop-4" offset="0%" stopColor="#D6C8E8" stopOpacity="0.55" />
            <stop className="hb-stop-5" offset="60%" stopColor="#E9DFF5" stopOpacity="0.25" />
            <stop className="hb-stop-6" offset="100%" stopColor="#B8A6D0" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="planeLit3" x1="0.2" y1="0" x2="0.9" y2="0.9">
            <stop className="hb-stop-7" offset="0%" stopColor="#F5F0FA" stopOpacity="0.78" />
            <stop className="hb-stop-8" offset="100%" stopColor="#D6C8E8" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        {/* Broad irregular organic paper planes (softly feathered so zero harsh edges) */}
        <g filter="url(#softCreaseBlur)">
          <polygon
            points="-40,-20 520,40 410,360 120,420 -40,260"
            fill="url(#planeLit1)"
          />
          <polygon
            points="520,40 1080,-20 960,310 620,460 410,360"
            fill="url(#planeFold2)"
          />
          <polygon
            points="1080,-20 1480,30 1480,440 1120,510 960,310"
            fill="url(#planeLit3)"
          />
          <polygon
            points="120,420 410,360 660,640 310,820 -40,680"
            fill="url(#planeFold2)"
          />
          <polygon
            points="620,460 960,310 1120,510 1020,860 660,640"
            fill="url(#planeLit1)"
          />
          <polygon
            points="1120,510 1480,440 1480,980 1020,860"
            fill="url(#planeFold2)"
          />
        </g>

        {/* Subtle recessed crease valleys (soft mauve & recessed lavender, never black) */}
        <g filter="url(#fineCreaseBlur)" fill="none" strokeLinecap="round">
          <path
            d="M-20 265 C190 315, 315 395, 425 355 C540 312, 610 165, 795 108"
            stroke="#B8A6D0"
            strokeWidth="7"
            strokeOpacity="0.45"
          />
          <path
            d="M425 355 C505 495, 585 570, 675 635 C795 720, 910 810, 1045 875"
            stroke="#A995B8"
            strokeWidth="5.5"
            strokeOpacity="0.34"
          />
          <path
            d="M965 305 C1025 405, 1080 465, 1135 508 C1225 580, 1340 615, 1460 645"
            stroke="#B8A6D0"
            strokeWidth="6"
            strokeOpacity="0.38"
          />
          <path
            d="M115 425 C240 535, 295 695, 325 835"
            stroke="#B8A6D0"
            strokeWidth="4.5"
            strokeOpacity="0.32"
          />
          <path
            d="M965 305 C1030 190, 1065 95, 1095 -10"
            stroke="#B8A6D0"
            strokeWidth="5"
            strokeOpacity="0.35"
          />
          <path
            d="M665 640 C775 565, 860 515, 965 505"
            stroke="#A995B8"
            strokeWidth="3.5"
            strokeOpacity="0.26"
          />
        </g>

        {/* Soft upper-left highlights catching raised fold ridges */}
        <g filter="url(#fineCreaseBlur)" fill="none" strokeLinecap="round">
          <path
            d="M-20 258 C190 308, 315 388, 425 348 C540 305, 610 158, 795 101"
            stroke="#F5F0FA"
            strokeWidth="4.5"
            strokeOpacity="0.82"
          />
          <path
            d="M432 350 C512 490, 592 565, 682 630 C802 715, 917 805, 1052 870"
            stroke="#F5F0FA"
            strokeWidth="4"
            strokeOpacity="0.72"
          />
          <path
            d="M972 300 C1032 400, 1087 460, 1142 503 C1232 575, 1347 610, 1467 640"
            stroke="#F5F0FA"
            strokeWidth="4"
            strokeOpacity="0.7"
          />
          <path
            d="M108 422 C233 532, 288 692, 318 832"
            stroke="#F5F0FA"
            strokeWidth="3.5"
            strokeOpacity="0.65"
          />
        </g>

        {/* Extremely subtle handmade paper fibres */}
        <rect
          width="1440"
          height="960"
          filter="url(#paperFibreOverlay)"
          opacity="0.85"
        />
      </svg>

      {/* Smooth feather into the rest of the journal below */}
      <div
        className="hero-backdrop-feather absolute inset-x-0 bottom-0 h-20"
        style={{
          background:
            'linear-gradient(to bottom, transparent, rgba(242, 236, 225, 0.35))',
        }}
      />
    </div>
  );
}
