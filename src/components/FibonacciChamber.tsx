import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {GitBranch, Shell, Sparkles, X} from 'lucide-react';
import {PortfolioTheme, useTheme} from '../context/ThemeContext';

export type FibonacciPatternId = 'spiral' | 'phyllotaxis' | 'tree';

interface FibonacciChamberProps {
  isOpen: boolean;
  attemptId: number;
  onClose: () => void;
}

interface ChamberPalette {
  backdrop: string;
  panelBg: string;
  panelBorder: string;
  panelShadow: string;
  kicker: string;
  title: string;
  subtitle: string;
  muted: string;
  canvasBg: string;
  canvasBorder: string;
  strokePrimary: string;
  strokeSecondary: string;
  fillSoft: string;
  fillAccent: string;
  dotColor: string;
  controlBg: string;
  controlBorder: string;
  controlText: string;
  controlActiveBg: string;
  controlActiveBorder: string;
  controlActiveText: string;
  discoveryBg: string;
  discoveryBorder: string;
  discoveryText: string;
}

const FIB_PALETTES: Record<PortfolioTheme, ChamberPalette> = {
  lavender: {
    backdrop: 'rgba(48, 36, 61, 0.5)',
    panelBg: 'linear-gradient(155deg, #F9F5FC 0%, #EFE5F7 58%, #E6D8F3 100%)',
    panelBorder: '#C6B1DC',
    panelShadow:
      '0 28px 64px -16px rgba(48, 36, 61, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    kicker: '#76518F',
    title: '#30243D',
    subtitle: '#594B68',
    muted: '#6E5D80',
    canvasBg: '#FAF7FE',
    canvasBorder: 'rgba(118, 81, 143, 0.24)',
    strokePrimary: '#5E478C',
    strokeSecondary: '#8F6BB5',
    fillSoft: 'rgba(185, 154, 217, 0.2)',
    fillAccent: 'rgba(118, 81, 143, 0.24)',
    dotColor: '#76518F',
    controlBg: 'rgba(255, 255, 255, 0.78)',
    controlBorder: '#C9B6DC',
    controlText: '#30243D',
    controlActiveBg: '#76518F',
    controlActiveBorder: '#5D3D74',
    controlActiveText: '#F8F3FC',
    discoveryBg: 'linear-gradient(135deg, #F5EEFB 0%, #E9DAF6 100%)',
    discoveryBorder: '#9D7EC2',
    discoveryText: '#30243D',
  },
  'midnight-ocean': {
    backdrop: 'rgba(4, 7, 24, 0.76)',
    panelBg: 'linear-gradient(155deg, #10184C 0%, #152164 58%, #1A2B7D 100%)',
    panelBorder: '#354FB5',
    panelShadow:
      '0 30px 70px -14px rgba(2, 4, 16, 0.85), inset 0 1px 0 rgba(132, 164, 255, 0.22)',
    kicker: '#78DFFF',
    title: '#F0F4FF',
    subtitle: '#C2CEF2',
    muted: '#9BAEE5',
    canvasBg: '#091036',
    canvasBorder: 'rgba(120, 223, 255, 0.25)',
    strokePrimary: '#78DFFF',
    strokeSecondary: '#84A4FF',
    fillSoft: 'rgba(65, 105, 225, 0.22)',
    fillAccent: 'rgba(120, 223, 255, 0.24)',
    dotColor: '#8DF0C8',
    controlBg: 'rgba(16, 22, 68, 0.8)',
    controlBorder: '#344EB2',
    controlText: '#F0F4FF',
    controlActiveBg: '#4169E1',
    controlActiveBorder: '#78DFFF',
    controlActiveText: '#FFFFFF',
    discoveryBg: 'linear-gradient(135deg, #142269 0%, #1D318C 100%)',
    discoveryBorder: '#78DFFF',
    discoveryText: '#F4F8FF',
  },
  'minty-pop': {
    backdrop: 'rgba(38, 61, 54, 0.42)',
    panelBg: 'linear-gradient(155deg, #F5FFFA 0%, #E6FAF2 58%, #EEF7FE 100%)',
    panelBorder: '#B1E2CE',
    panelShadow:
      '0 28px 60px -16px rgba(38, 61, 54, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.94)',
    kicker: '#387C68',
    title: '#263D36',
    subtitle: '#4D665C',
    muted: '#4D665C',
    canvasBg: '#F9FFFC',
    canvasBorder: 'rgba(56, 124, 104, 0.22)',
    strokePrimary: '#2E725E',
    strokeSecondary: '#6A9A8B',
    fillSoft: 'rgba(169, 232, 203, 0.28)',
    fillAccent: 'rgba(56, 124, 104, 0.2)',
    dotColor: '#387C68',
    controlBg: 'rgba(255, 255, 255, 0.84)',
    controlBorder: '#A9DCC8',
    controlText: '#263D36',
    controlActiveBg: '#387C68',
    controlActiveBorder: '#2A6150',
    controlActiveText: '#F4FFFA',
    discoveryBg:
      'linear-gradient(135deg, #F4FFFA 0%, #E0F7EE 55%, #FBEBF2 100%)',
    discoveryBorder: '#55A68C',
    discoveryText: '#223C34',
  },
};

const PATTERN_OPTIONS: Array<{
  id: FibonacciPatternId;
  label: string;
  caption: string;
}> = [
  {
    id: 'spiral',
    label: 'Golden Spiral',
    caption: 'Tiled squares & quarter-circle spiral arcs',
  },
  {
    id: 'phyllotaxis',
    label: 'Phyllotaxis',
    caption: '137.5° golden-angle botanical seed lattice',
  },
  {
    id: 'tree',
    label: 'Recursion Tree',
    caption: 'Branching call structure for F(n) = F(n−1) + F(n−2)',
  },
];

export function computeFibonacciTerms(depth: number): number[] {
  const count = Math.max(2, Math.min(12, Math.floor(depth)));
  const terms = [1, 1];
  for (let i = 2; i < count; i++) {
    terms.push(terms[i - 1] + terms[i - 2]);
  }
  return terms;
}

interface SpiralSquare {
  x: number;
  y: number;
  size: number;
  value: number;
  arcD: string;
}

function buildGoldenSpiralGeometry(depth: number): {
  squares: SpiralSquare[];
  viewBox: string;
} {
  const fibs = computeFibonacciTerms(depth);
  // Start with F(1)=1 square at (0,0)-(1,1)
  let minX = 0;
  let minY = 0;
  let maxX = fibs[0];
  let maxY = fibs[0];

  const squares: SpiralSquare[] = [
    {
      x: 0,
      y: 0,
      size: fibs[0],
      value: fibs[0],
      // First arc from bottom-left (0,1) sweeping to top-right (1,0) around (1,1)
      arcD: `M 0 ${fibs[0]} A ${fibs[0]} ${fibs[0]} 0 0 1 ${fibs[0]} 0`,
    },
  ];

  // Directions counter-clockwise / spiral outward: 0=right, 1=down, 2=left, 3=up
  for (let i = 1; i < fibs.length; i++) {
    const s = fibs[i];
    const dir = i % 4;
    let x = 0;
    let y = 0;
    let arcD = '';

    if (dir === 1) {
      // Place to the right
      x = maxX;
      y = minY;
      maxX += s;
      // Sweep from top-left (x, y) to bottom-right (x+s, y+s), center (x, y+s)
      arcD = `M ${x} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y + s}`;
    } else if (dir === 2) {
      // Place below
      x = minX;
      y = maxY;
      maxY += s;
      // Sweep from top-right (x+s, y) to bottom-left (x, y+s), center (x, y)
      arcD = `M ${x + s} ${y} A ${s} ${s} 0 0 1 ${x} ${y + s}`;
    } else if (dir === 3) {
      // Place to the left
      x = minX - s;
      y = minY;
      minX = x;
      // Sweep from bottom-right (x+s, y+s) to top-left (x, y), center (x+s, y)
      arcD = `M ${x + s} ${y + s} A ${s} ${s} 0 0 1 ${x} ${y}`;
    } else {
      // Place above
      x = minX;
      y = minY - s;
      minY = y;
      // Sweep from bottom-left (x, y+s) to top-right (x+s, y), center (x+s, y+s)
      arcD = `M ${x} ${y + s} A ${s} ${s} 0 0 1 ${x + s} ${y}`;
    }

    squares.push({x, y, size: s, value: s, arcD});
  }

  const width = maxX - minX;
  const height = maxY - minY;
  const pad = Math.max(width, height) * 0.08;
  return {
    squares,
    viewBox: `${minX - pad} ${minY - pad} ${width + pad * 2} ${height + pad * 2}`,
  };
}

interface TreeNode {
  x: number;
  y: number;
  n: number;
  children: TreeNode[];
}

function buildRecursionTree(depth: number): {
  nodes: Array<{id: string; x: number; y: number; n: number; depthLevel: number}>;
  edges: Array<{id: string; x1: number; y1: number; x2: number; y2: number}>;
} {
  // Cap displayed tree root at 5 levels deep visually (labeled proportionally to selected N)
  const displayRoot = Math.min(6, Math.max(2, Math.round(depth / 2)));
  let nextLeafX = 0;

  const build = (n: number, level: number): TreeNode => {
    if (n <= 1 || level >= 4) {
      const node: TreeNode = {x: nextLeafX, y: level, n, children: []};
      nextLeafX += 1;
      return node;
    }
    const left = build(n - 1, level + 1);
    const right = build(n - 2, level + 1);
    return {
      x: (left.x + right.x) / 2,
      y: level,
      n,
      children: [left, right],
    };
  };

  const root = build(displayRoot, 0);
  const maxX = Math.max(1, nextLeafX - 1);
  const nodes: Array<{
    id: string;
    x: number;
    y: number;
    n: number;
    depthLevel: number;
  }> = [];
  const edges: Array<{
    id: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  }> = [];

  let counter = 0;
  const flatten = (node: TreeNode, parentCoords?: {x: number; y: number}) => {
    const id = `n-${counter++}`;
    const svgX = 32 + (node.x / maxX) * 336;
    const svgY = 30 + node.y * 50;
    nodes.push({id, x: svgX, y: svgY, n: node.n, depthLevel: node.y});
    if (parentCoords) {
      edges.push({
        id: `e-${id}`,
        x1: parentCoords.x,
        y1: parentCoords.y,
        x2: svgX,
        y2: svgY,
      });
    }
    for (const child of node.children) {
      flatten(child, {x: svgX, y: svgY});
    }
  };

  flatten(root);
  return {nodes, edges};
}

export function FibonacciChamber({
  isOpen,
  attemptId,
  onClose,
}: FibonacciChamberProps) {
  const {theme} = useTheme();
  const palette = FIB_PALETTES[theme] ?? FIB_PALETTES.lavender;

  const [depth, setDepth] = useState(5);
  const [pattern, setPattern] = useState<FibonacciPatternId>('spiral');
  const [exploredPatterns, setExploredPatterns] = useState<
    Set<FibonacciPatternId>
  >(() => new Set(['spiral']));
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Reset initial state cleanly on each fresh opening
  useEffect(() => {
    if (!isOpen) return;
    setDepth(5);
    setPattern('spiral');
    setExploredPatterns(new Set(['spiral']));
  }, [attemptId, isOpen]);

  // Escape key closes modal safely
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const unlocked = depth >= 8 && exploredPatterns.size >= 2;

  // Dispatch genuine completion event only when depth >= 8 and >= 2 visual patterns explored
  useEffect(() => {
    if (!isOpen || !unlocked) return;
    window.dispatchEvent(
      new CustomEvent('curiosity:fibonacci-explored', {
        detail: {depth, patternCount: exploredPatterns.size},
      }),
    );
  }, [depth, exploredPatterns.size, isOpen, unlocked]);

  const handleSelectPattern = (next: FibonacciPatternId) => {
    setPattern(next);
    setExploredPatterns((prev) => {
      if (prev.has(next)) return prev;
      const updated = new Set(prev);
      updated.add(next);
      return updated;
    });
  };

  const terms = useMemo(() => computeFibonacciTerms(depth), [depth]);
  const lastTerm = terms[terms.length - 1];
  const prevTerm = terms[terms.length - 2] ?? 1;
  const ratio = (lastTerm / prevTerm).toFixed(5);

  const spiralGeo = useMemo(() => buildGoldenSpiralGeometry(depth), [depth]);
  const phyllotaxisSeeds = useMemo(() => {
    const count = Math.min(233, terms[terms.length - 1] * 2 + depth * 6);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const list: Array<{x: number; y: number; r: number; op: number}> = [];
    for (let i = 0; i < count; i++) {
      const dist = 7.4 * Math.sqrt(i + 0.5);
      const angle = i * goldenAngle;
      list.push({
        x: 200 + dist * Math.cos(angle),
        y: 120 + dist * Math.sin(angle),
        r: Math.max(1.5, 3.2 - (i / count) * 1.4),
        op: Math.max(0.35, 1 - (i / count) * 0.45),
      });
    }
    return list;
  }, [depth, terms]);

  const treeGeo = useMemo(() => buildRecursionTree(depth), [depth]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="fibonacci-backdrop"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: prefersReducedMotion ? 0.1 : 0.25}}
          style={{backgroundColor: palette.backdrop}}
          className="fixed inset-0 z-[72] flex items-center justify-center p-3 sm:p-6 backdrop-blur-[6px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            key={`fibonacci-panel-${attemptId}`}
            data-fibonacci-dialog="true"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fibonacci-chamber-title"
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.94, y: 12}
            }
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, scale: 0.96, y: 8}
            }
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              background: palette.panelBg,
              borderColor: palette.panelBorder,
              boxShadow: palette.panelShadow,
            }}
            className="relative w-full max-w-[700px] max-h-[92vh] overflow-y-auto rounded-[12px] border p-4 sm:p-7 space-y-5"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p
                  style={{color: palette.kicker}}
                  className="text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-semibold"
                >
                  IOQM MATHEMATICAL LAB · FIBONACCI
                </p>
                <h3
                  id="fibonacci-chamber-title"
                  style={{color: palette.title}}
                  className="font-serif italic text-[1.25rem] sm:text-[1.45rem] leading-snug font-semibold"
                >
                  Where numbers fold into geometry.
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Fibonacci lab"
                style={{
                  backgroundColor: palette.controlBg,
                  borderColor: palette.controlBorder,
                  color: palette.controlText,
                }}
                className="inline-flex items-center justify-center w-10 h-10 rounded-[7px] border cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Pattern Mode Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              {PATTERN_OPTIONS.map((opt) => {
                const active = pattern === opt.id;
                const visited = exploredPatterns.has(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectPattern(opt.id)}
                    style={{
                      backgroundColor: active
                        ? palette.controlActiveBg
                        : palette.controlBg,
                      borderColor: active
                        ? palette.controlActiveBorder
                        : palette.controlBorder,
                      color: active
                        ? palette.controlActiveText
                        : palette.controlText,
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-[7px] border text-[12.5px] font-semibold cursor-pointer transition-colors"
                  >
                    {opt.id === 'spiral' && (
                      <Shell className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {opt.id === 'phyllotaxis' && (
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {opt.id === 'tree' && (
                      <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{opt.label}</span>
                    {visited && !active && (
                      <span
                        aria-hidden="true"
                        style={{backgroundColor: palette.dotColor}}
                        className="w-1.5 h-1.5 rounded-full opacity-75"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* SVG Pattern Viewport */}
            <div
              style={{
                backgroundColor: palette.canvasBg,
                borderColor: palette.canvasBorder,
              }}
              className="rounded-[10px] border p-3 sm:p-4"
            >
              <div className="flex items-center justify-between gap-2 text-[12px] mb-2">
                <span style={{color: palette.subtitle}} className="font-medium">
                  {PATTERN_OPTIONS.find((p) => p.id === pattern)?.caption}
                </span>
                <span
                  style={{color: palette.kicker}}
                  className="font-mono tabular-nums font-semibold shrink-0"
                >
                  F({depth}) = {lastTerm} · φ ≈ {ratio}
                </span>
              </div>

              <div className="w-full h-[220px] sm:h-[250px] flex items-center justify-center overflow-hidden">
                {pattern === 'spiral' && (
                  <svg
                    viewBox={spiralGeo.viewBox}
                    className="w-full h-full"
                    role="img"
                    aria-label={`Fibonacci golden spiral with depth ${depth}`}
                  >
                    {spiralGeo.squares.map((sq, idx) => (
                      <g key={idx}>
                        <rect
                          x={sq.x}
                          y={sq.y}
                          width={sq.size}
                          height={sq.size}
                          fill={idx % 2 === 0 ? palette.fillSoft : palette.fillAccent}
                          stroke={palette.strokeSecondary}
                          strokeWidth="0.45%"
                          vectorEffect="non-scaling-stroke"
                        />
                        <path
                          d={sq.arcD}
                          fill="none"
                          stroke={palette.strokePrimary}
                          strokeWidth={1.8}
                          vectorEffect="non-scaling-stroke"
                        />
                      </g>
                    ))}
                  </svg>
                )}

                {pattern === 'phyllotaxis' && (
                  <svg
                    viewBox="0 0 400 240"
                    className="w-full h-full"
                    role="img"
                    aria-label={`Phyllotaxis sunflower pattern with ${phyllotaxisSeeds.length} seeds`}
                  >
                    {phyllotaxisSeeds.map((seed, i) => (
                      <circle
                        key={i}
                        cx={seed.x}
                        cy={seed.y}
                        r={seed.r}
                        fill={i % 3 === 0 ? palette.strokePrimary : palette.strokeSecondary}
                        opacity={seed.op}
                      />
                    ))}
                  </svg>
                )}

                {pattern === 'tree' && (
                  <svg
                    viewBox="0 0 400 235"
                    className="w-full h-full"
                    role="img"
                    aria-label={`Fibonacci recursion tree for depth ${depth}`}
                  >
                    {treeGeo.edges.map((e) => (
                      <line
                        key={e.id}
                        x1={e.x1}
                        y1={e.y1}
                        x2={e.x2}
                        y2={e.y2}
                        stroke={palette.strokeSecondary}
                        strokeWidth="1.4"
                        strokeOpacity="0.65"
                      />
                    ))}
                    {treeGeo.nodes.map((node) => (
                      <g key={node.id}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.depthLevel === 0 ? 14 : 11}
                          fill={
                            node.n <= 1 ? palette.fillSoft : palette.fillAccent
                          }
                          stroke={palette.strokePrimary}
                          strokeWidth="1.4"
                        />
                        <text
                          x={node.x}
                          y={node.y + 3.5}
                          textAnchor="middle"
                          fontSize="9.5"
                          fontFamily="monospace"
                          fontWeight="600"
                          fill={palette.title}
                        >
                          F{node.n}
                        </text>
                      </g>
                    ))}
                  </svg>
                )}
              </div>

              {/* Sequence Tape */}
              <div
                style={{
                  borderTop: `1px solid ${palette.canvasBorder}`,
                  color: palette.muted,
                }}
                className="mt-2 pt-2 text-[11.5px] font-mono tabular-nums overflow-x-auto whitespace-nowrap"
              >
                {terms.join(' · ')}
              </div>
            </div>

            {/* Depth Slider Control */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="fibonacci-depth-slider"
                  style={{color: palette.title}}
                  className="font-semibold"
                >
                  Recursion depth (N = {depth})
                </label>
                <span style={{color: palette.muted}} className="tabular-nums">
                  Patterns explored: {exploredPatterns.size} / 3
                </span>
              </div>

              <input
                id="fibonacci-depth-slider"
                type="range"
                min={2}
                max={12}
                step={1}
                value={depth}
                onChange={(e) => setDepth(Number(e.target.value))}
                style={{accentColor: palette.kicker}}
                className="w-full cursor-pointer"
              />
            </div>

            {/* Genuine Exploration Reward */}
            <AnimatePresence>
              {unlocked && (
                <motion.div
                  key="fibonacci-unlocked"
                  initial={
                    prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 8}
                  }
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: prefersReducedMotion ? 0.12 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    background: palette.discoveryBg,
                    borderColor: palette.discoveryBorder,
                  }}
                  className="rounded-[8px] border px-4 py-3 sm:px-5 sm:py-3.5 flex items-center gap-3"
                  aria-live="polite"
                >
                  <Shell
                    style={{color: palette.kicker}}
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <p
                    style={{color: palette.discoveryText}}
                    className="font-serif italic text-[1.1rem] sm:text-[1.22rem] leading-snug font-semibold"
                  >
                    &ldquo;Patterns hide in plain sight when you keep looking.&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
