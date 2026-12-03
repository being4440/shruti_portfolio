import {useRef} from 'react';
import {useViewportAndMotion} from '../hooks/useViewportAndMotion';

interface MiniOrigamiButterflyProps {
  variant: 'contact' | 'footer';
}

/**
 * Viewport-aware mini origami butterfly accents used in Contact & Footer.
 * Wings animate gently around the central body spine while visible and pause offscreen.
 */
export function MiniOrigamiButterfly({variant}: MiniOrigamiButterflyProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const {isVisible, prefersReducedMotion} = useViewportAndMotion(svgRef, {
    threshold: 0.2,
  });

  const isRunning = isVisible && !prefersReducedMotion;
  const playState = isRunning ? 'running' : 'paused';

  if (variant === 'contact') {
    return (
      <svg
        ref={svgRef}
        viewBox="0 0 80 28"
        className="mini-butterfly-svg w-20 h-7 shrink-0"
        aria-hidden="true"
      >
        <g
          style={{
            transformOrigin: '14px 14px',
            animationPlayState: playState,
          }}
          className={!prefersReducedMotion ? 'mini-wing-left-animate' : ''}
        >
          <polygon
            points="14,14 4,6 3,14 10,22"
            fill="#C8B6E2"
            stroke="#352744"
            strokeWidth="1"
          />
        </g>
        <g
          style={{
            transformOrigin: '14px 14px',
            animationPlayState: playState,
          }}
          className={!prefersReducedMotion ? 'mini-wing-right-animate' : ''}
        >
          <polygon
            points="14,14 24,6 25,14 18,22"
            fill="#E7C5D3"
            stroke="#352744"
            strokeWidth="1"
          />
        </g>
        <line
          x1="14"
          y1="8"
          x2="14"
          y2="21"
          stroke="#352744"
          strokeWidth="1.2"
        />
        <line
          x1="32"
          y1="14"
          x2="74"
          y2="14"
          stroke="#334E41"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 36 28"
      className="mini-butterfly-svg w-8 h-6 shrink-0"
      aria-hidden="true"
    >
      <g
        style={{
          transformOrigin: '18px 14px',
          animationPlayState: playState,
        }}
        className={!prefersReducedMotion ? 'mini-wing-left-animate' : ''}
      >
        <polygon
          points="18,14 5,5 4,14 13,22"
          fill="#C8B6E2"
          stroke="#352744"
          strokeWidth="1"
        />
      </g>
      <g
        style={{
          transformOrigin: '18px 14px',
          animationPlayState: playState,
        }}
        className={!prefersReducedMotion ? 'mini-wing-right-animate' : ''}
      >
        <polygon
          points="18,14 31,5 32,14 23,22"
          fill="#E7C5D3"
          stroke="#352744"
          strokeWidth="1"
        />
      </g>
      <line
        x1="18"
        y1="8"
        x2="18"
        y2="23"
        stroke="#352744"
        strokeWidth="1.4"
      />
    </svg>
  );
}
