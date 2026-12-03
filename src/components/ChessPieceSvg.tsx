import {Color, PieceSymbol} from 'chess.js';
import {ChessThemePalette} from '../chess/chessThemes';

interface ChessPieceSvgProps {
  type: PieceSymbol;
  color: Color;
  palette: ChessThemePalette;
  className?: string;
}

/**
 * Custom editorial vector SVG chess pieces harmonized with the portfolio's
 * sculpted paper-and-ink aesthetic and adaptive contrast across all 3 themes.
 */
export function ChessPieceSvg({
  type,
  color,
  palette,
  className = 'w-full h-full',
}: ChessPieceSvgProps) {
  const isWhite = color === 'w';
  const fill = isWhite ? palette.whitePieceFill : palette.blackPieceFill;
  const stroke = isWhite ? palette.whitePieceStroke : palette.blackPieceStroke;
  const detail = isWhite ? palette.whitePieceAccent : palette.blackPieceDetail;

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle grounded pedestal shadow */}
      <ellipse
        cx="24"
        cy="42"
        rx="11"
        ry="2"
        fill={isWhite ? '#000000' : '#000000'}
        fillOpacity={isWhite ? 0.14 : 0.22}
      />

      {type === 'p' && (
        <g>
          <path
            d="M14.5 39.5C14.5 38.1 15.8 37 17.5 37H30.5C32.2 37 33.5 38.1 33.5 39.5C33.5 40.3 32.8 41 32 41H16C15.2 41 14.5 40.3 14.5 39.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 37C19 32.4 20.4 27.6 19.6 22.8H28.4C27.6 27.6 29 32.4 30.5 37H17.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M18 22.8C18 21.6 20.5 20.8 24 20.8C27.5 20.8 30 21.6 30 22.8"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <circle
            cx="24"
            cy="15.2"
            r="5.6"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
          />
          <path
            d="M21 35H27"
            stroke={detail}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'r' && (
        <g>
          <path
            d="M13 39.5C13 38.1 14.2 37 15.8 37H32.2C33.8 37 35 38.1 35 39.5C35 40.3 34.3 41 33.5 41H14.5C13.7 41 13 40.3 13 39.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 37L17.4 33H30.6L32.5 37H15.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 33V19.5H30.5V33H17.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M15 19.5L15 10.5H19V14H22V10.5H26V14H29V10.5H33V19.5H15Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <line
            x1="20.5"
            y1="23"
            x2="20.5"
            y2="30"
            stroke={detail}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <line
            x1="27.5"
            y1="23"
            x2="27.5"
            y2="30"
            stroke={detail}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'n' && (
        <g>
          <path
            d="M13 39.5C13 38.1 14.2 37 15.8 37H32.2C33.8 37 35 38.1 35 39.5C35 40.3 34.3 41 33.5 41H14.5C13.7 41 13 40.3 13 39.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M16 37C16.8 30.8 19.4 27.6 22.8 25.1C20.2 25.4 17.6 25.5 15.8 24.4C14.1 23.4 13.7 21.4 14.6 19.8L18.4 13.8L18.2 9.4L22.5 11.4C26.5 10.7 31.1 12.6 33.2 17.3C35.2 21.8 34.6 29.5 32.5 37H16Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle cx="20.5" cy="16.5" r="1.25" fill={stroke} />
          <path
            d="M27.8 15.5C30.2 19.4 30.4 25.8 29 33"
            stroke={detail}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'b' && (
        <g>
          <path
            d="M13 39.5C13 38.1 14.2 37 15.8 37H32.2C33.8 37 35 38.1 35 39.5C35 40.3 34.3 41 33.5 41H14.5C13.7 41 13 40.3 13 39.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 37C18 32 18.6 28.5 18 25.5H30C29.4 28.5 30 32 31.5 37H16.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M18.2 25.5C16.8 20.6 19.3 14.5 24 11.2C28.7 14.5 31.2 20.6 29.8 25.5H18.2Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="8.6"
            r="2.1"
            fill={detail}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M21 17.5L26.5 22"
            stroke={detail}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M24 28.5V33"
            stroke={detail}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'q' && (
        <g>
          <path
            d="M12.5 39.5C12.5 38.1 13.7 37 15.2 37H32.8C34.3 37 35.5 38.1 35.5 39.5C35.5 40.3 34.8 41 34 41H14C13.2 41 12.5 40.3 12.5 39.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M14.8 37L16.4 33.2H31.6L33.2 37H14.8Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16.6 33.2C17.6 28.4 17.8 23.6 15.8 18.8H32.2C30.2 23.6 30.4 28.4 31.4 33.2H16.6Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 18.4L10.8 12.2L17.4 15.2L18 9L22.2 14.3L24 8L25.8 14.3L30 9L30.6 15.2L37.2 12.2L32.6 18.4H15.4Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="11.5" r="1.45" fill={detail} stroke={stroke} strokeWidth="1.25" />
          <circle cx="17.9" cy="8.4" r="1.45" fill={detail} stroke={stroke} strokeWidth="1.25" />
          <circle cx="24" cy="7.4" r="1.7" fill={detail} stroke={stroke} strokeWidth="1.25" />
          <circle cx="30.1" cy="8.4" r="1.45" fill={detail} stroke={stroke} strokeWidth="1.25" />
          <circle cx="37.5" cy="11.5" r="1.45" fill={detail} stroke={stroke} strokeWidth="1.25" />
          <path
            d="M21 21.5C21.2 25 21 28.5 20.4 31.5M27 21.5C26.8 25 27 28.5 27.6 31.5"
            stroke={detail}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </g>
      )}

      {type === 'k' && (
        <g>
          <path
            d="M12.5 39.5C12.5 38.1 13.7 37 15.2 37H32.8C34.3 37 35.5 38.1 35.5 39.5C35.5 40.3 34.8 41 34 41H14C13.2 41 12.5 40.3 12.5 39.5Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M15 37L16.8 33H31.2L33 37H15Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M16.8 33C15.6 28.5 14 23.8 14.5 20C15 16.5 19.2 15.6 24 19.4C28.8 15.6 33 16.5 33.5 20C34 23.8 32.4 28.5 31.2 33H16.8Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.65"
            strokeLinejoin="round"
          />
          <path
            d="M24 7.5V16.5M20 11.2H28"
            stroke={stroke}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M24 22.2V30.5M20.5 26H27.5"
            stroke={detail}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      )}
    </svg>
  );
}
