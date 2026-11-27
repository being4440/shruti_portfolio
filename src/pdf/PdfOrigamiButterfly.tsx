import {
  Circle,
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  Polygon,
  Stop,
  Svg,
} from '@react-pdf/renderer';

interface PdfOrigamiButterflyProps {
  width?: number;
  height?: number;
}

/**
 * Complete, fully unfolded, static vector rendering of the Grand Origami Butterfly
 * for the PDF cover page. Every facet, crease highlight, lower wing, upper wing,
 * wing tip, central thorax/abdomen ridge, collar pleat, and antennae is rendered
 * cleanly within the SVG viewBox with zero animation or clipping.
 */
export function PdfOrigamiButterfly({
  width = 340,
  height = 272,
}: PdfOrigamiButterflyProps) {
  // Coordinate system: 500 x 380 canvas, spine centered at x = 250.
  // Left wing origin offset = +10 -> wing x:[0..240] maps to [10..250].
  // Right wing origin offset = +250 -> wing x:[0..240] maps to [250..490].
  return (
    <Svg viewBox="0 0 500 380" style={{width, height}}>
      <Defs>
        <LinearGradient id="pdfLeftUpperGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#E9DFF5" />
          <Stop offset="52%" stopColor="#DCCEF0" />
          <Stop offset="100%" stopColor="#A995CF" />
        </LinearGradient>
        <LinearGradient id="pdfRightUpperGrad" x1="1" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#DCCEF0" />
          <Stop offset="55%" stopColor="#B79BBE" />
          <Stop offset="100%" stopColor="#A995CF" />
        </LinearGradient>
      </Defs>

      {/* Soft ambient lavender studio shadow beneath the butterfly */}
      <Ellipse cx="254" cy="212" rx="188" ry="118" fill="#514064" fillOpacity="0.06" />
      <Ellipse cx="252" cy="206" rx="152" ry="92" fill="#514064" fillOpacity="0.08" />

      {/* ==================== LOWER WINGS ==================== */}
      {/* Left Lower Wing (shifted x + 10) */}
      <G>
        {/* Subtle shadow from upper wing onto lower wing */}
        <Polygon
          points="250,196 122,188 86,220 250,226"
          fill="#514064"
          fillOpacity="0.14"
        />
        <Polygon
          points="250,196 108,196 58,256 106,338 186,348 250,264"
          fill="#A99ACF"
          stroke="#514064"
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,196 156,238 186,348 250,264"
          fill="#DCCEF0"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="58,256 156,238 106,338"
          fill="#D8B8CC"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="106,338 156,238 186,348"
          fill="#B79BBE"
          stroke="#514064"
          strokeWidth={0.9}
          strokeLinejoin="round"
        />
        <Path
          d="M 58 256 L 106 338 L 186 348"
          fill="none"
          stroke="#F5F0E9"
          strokeWidth={1.5}
          strokeOpacity={0.75}
        />
        <Line
          x1="250"
          y1="196"
          x2="58"
          y2="256"
          stroke="#514064"
          strokeWidth={0.85}
          strokeDasharray="3 3"
        />
        <Line
          x1="250"
          y1="264"
          x2="106"
          y2="338"
          stroke="#F5F0E9"
          strokeWidth={0.9}
          strokeOpacity={0.55}
        />
      </G>

      {/* Right Lower Wing (shifted x + 250) */}
      <G>
        <Polygon
          points="250,196 378,188 414,220 250,226"
          fill="#514064"
          fillOpacity="0.16"
        />
        <Polygon
          points="250,196 392,196 442,256 394,338 314,348 250,264"
          fill="#A995CF"
          stroke="#514064"
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,196 344,238 314,348 250,264"
          fill="#D4C3EA"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="442,256 344,238 394,338"
          fill="#D8B8CC"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="394,338 344,238 314,348"
          fill="#B79BBE"
          stroke="#514064"
          strokeWidth={0.9}
          strokeLinejoin="round"
        />
        <Path
          d="M 442 256 L 394 338 L 314 348"
          fill="none"
          stroke="#F5F0E9"
          strokeWidth={1.4}
          strokeOpacity={0.7}
        />
        <Line
          x1="250"
          y1="196"
          x2="442"
          y2="256"
          stroke="#514064"
          strokeWidth={0.85}
          strokeDasharray="3 3"
        />
      </G>

      {/* ==================== UPPER WINGS ==================== */}
      {/* Left Upper Wing + Fully Unfolded Wing Tip (shifted x + 10) */}
      <G>
        <Polygon
          points="250,148 102,48 66,126 122,188 250,202"
          fill="url(#pdfLeftUpperGrad)"
          stroke="#514064"
          strokeWidth={1.15}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,148 146,124 122,188 250,202"
          fill="#F5F0E9"
          fillOpacity={0.88}
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,148 102,48 146,124"
          fill="#E9DFF5"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="102,48 66,126 146,124"
          fill="#D8B8CC"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="66,126 122,188 146,124"
          fill="#B79BBE"
          stroke="#514064"
          strokeWidth={0.9}
          strokeLinejoin="round"
        />
        <Line
          x1="250"
          y1="148"
          x2="66"
          y2="126"
          stroke="#514064"
          strokeWidth={0.85}
          strokeDasharray="3 3"
        />
        <Path
          d="M 102 48 L 66 126 L 122 188"
          fill="none"
          stroke="#F5F0E9"
          strokeWidth={1.5}
          strokeOpacity={0.75}
        />

        {/* Left Outer Wing Tip Panel */}
        <Polygon
          points="102,48 30,56 24,104 66,126"
          fill="#DCCEF0"
          stroke="#514064"
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
        <Polygon
          points="30,56 24,104 62,88"
          fill="#E9DFF5"
          stroke="#514064"
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <Polygon
          points="102,48 30,56 62,88"
          fill="#D8B8CC"
          fillOpacity={0.82}
          stroke="#514064"
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <Path
          d="M 102 48 L 30 56 L 24 104"
          fill="none"
          stroke="#F5F0E9"
          strokeWidth={1.4}
          strokeOpacity={0.75}
        />
      </G>

      {/* Right Upper Wing + Fully Unfolded Wing Tip (shifted x + 250) */}
      <G>
        <Polygon
          points="250,148 398,48 434,126 378,188 250,202"
          fill="url(#pdfRightUpperGrad)"
          stroke="#514064"
          strokeWidth={1.15}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,148 354,124 378,188 250,202"
          fill="#E9DFF5"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,148 398,48 354,124"
          fill="#DCCEF0"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="398,48 434,126 354,124"
          fill="#D8B8CC"
          stroke="#514064"
          strokeWidth={0.95}
          strokeLinejoin="round"
        />
        <Polygon
          points="434,126 378,188 354,124"
          fill="#A99ACF"
          stroke="#514064"
          strokeWidth={0.9}
          strokeLinejoin="round"
        />
        <Line
          x1="250"
          y1="148"
          x2="434"
          y2="126"
          stroke="#514064"
          strokeWidth={0.85}
          strokeDasharray="3 3"
        />
        <Path
          d="M 398 48 L 434 126 L 378 188"
          fill="none"
          stroke="#F5F0E9"
          strokeWidth={1.4}
          strokeOpacity={0.7}
        />

        {/* Right Outer Wing Tip Panel */}
        <Polygon
          points="398,48 470,56 476,104 434,126"
          fill="#C8B6E2"
          stroke="#514064"
          strokeWidth={1.05}
          strokeLinejoin="round"
        />
        <Polygon
          points="470,56 476,104 438,88"
          fill="#DCCEF0"
          stroke="#514064"
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <Polygon
          points="398,48 470,56 438,88"
          fill="#D8B8CC"
          fillOpacity={0.85}
          stroke="#514064"
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <Path
          d="M 398 48 L 470 56 L 476 104"
          fill="none"
          stroke="#F5F0E9"
          strokeWidth={1.4}
          strokeOpacity={0.7}
        />
      </G>

      {/* ==================== CENTRAL BODY & ANTENNAE ==================== */}
      {/* Coordinates scaled cleanly around x=250, y offset=42 (scale ~1.18) */}
      <G>
        <Path
          d="M 247 128 C 240 94, 231 73, 221 63"
          fill="none"
          stroke="#514064"
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <Path
          d="M 253 128 C 260 94, 269 73, 279 63"
          fill="none"
          stroke="#514064"
          strokeWidth={1.4}
          strokeLinecap="round"
        />
        <Circle cx="221" cy="63" r="2.2" fill="#514064" />
        <Circle cx="279" cy="63" r="2.2" fill="#514064" />

        {/* Central folded thorax & abdomen ridge */}
        <Polygon
          points="250,120 261,154 256,239 250,287 244,239 239,154"
          fill="#514064"
          stroke="#352744"
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        <Polygon
          points="250,120 239,154 244,239 250,287"
          fill="#8B76AA"
          stroke="#514064"
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        <Line
          x1="250"
          y1="122"
          x2="250"
          y2="283"
          stroke="#F5F0E9"
          strokeWidth={1.1}
          strokeOpacity={0.7}
        />
        <Polygon
          points="250,120 257,139 250,153 243,139"
          fill="#DCCEF0"
          stroke="#514064"
          strokeWidth={0.95}
        />
      </G>
    </Svg>
  );
}
