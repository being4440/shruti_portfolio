import {useState, type CSSProperties} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  Check,
  ChevronDown,
  CircleDashed,
  Layers,
  Music,
  Origami,
  Shell,
  Sparkles,
} from 'lucide-react';
import {PortfolioTheme, useTheme} from '../context/ThemeContext';
import {
  FieldGuideEntryId,
  useFieldGuideDiscovery,
} from '../context/FieldGuideDiscoveryContext';

interface FieldGuideEntry {
  id: FieldGuideEntryId;
  name: string;
  instruction: string;
  iconKey:
    | 'paper-universe'
    | 'chaos-mode'
    | 'chessboard-alive'
    | 'butterfly-effect'
    | 'piano'
    | 'fibonacci';
}

const FIELD_GUIDE_ENTRIES: FieldGuideEntry[] = [
  {
    id: 'paper-universe',
    name: 'Paper Universe',
    instruction:
      'Open Paper Universe in the Playground and watch the portfolio crumble into a paper ball.',
    iconKey: 'paper-universe',
  },
  {
    id: 'chaos-mode',
    name: 'Chaos Mode',
    instruction:
      'Click the main portfolio logo 5 times within 3 seconds, or press Shift + C.',
    iconKey: 'chaos-mode',
  },
  {
    id: 'chessboard-alive',
    name: 'Chessboard Is Alive',
    instruction:
      'Find the tiny chess knight near the footer and click it 3 times, or type knight.',
    iconKey: 'chessboard-alive',
  },
  {
    id: 'butterfly-effect',
    name: 'Butterfly Effect',
    instruction:
      'Click the existing 3D butterfly 5 times within 3 seconds, or press Shift + B.',
    iconKey: 'butterfly-effect',
  },
  {
    id: 'piano',
    name: 'Piano',
    instruction:
      'Psst... find the tiny music note icon near the footer and tap it 3 times to reveal the hidden piano. Then play its musical sequence to unlock the message.',
    iconKey: 'piano',
  },
  {
    id: 'fibonacci',
    name: 'Fibonacci',
    instruction:
      'Find the Fibonacci spiral icon in the IOQM Qualification card and click it 5 times, then raise recursion depth to 8 or more and explore at least two visual patterns.',
    iconKey: 'fibonacci',
  },
];

function ChessKnightIcon({className}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 20h10" />
      <path d="M8 20c0-3.5 1.8-5.2 2.4-7.2-1.8.4-3.1.2-4-.7-.5-.5-.6-1.4-.1-2.2L9.4 5.5 10.5 3l3.1 1.7c2.9.8 4.9 3.6 4.9 7.3 0 3.2-1.5 5.4-1.5 8" />
      <circle cx="10.5" cy="7.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function EntryIcon({
  iconKey,
  className,
}: {
  iconKey: FieldGuideEntry['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'paper-universe':
      return <Layers className={className} aria-hidden="true" />;
    case 'chaos-mode':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'chessboard-alive':
      return <ChessKnightIcon className={className} />;
    case 'butterfly-effect':
      return <Origami className={className} aria-hidden="true" />;
    case 'piano':
      return <Music className={className} aria-hidden="true" />;
    case 'fibonacci':
      return <Shell className={className} aria-hidden="true" />;
  }
}

interface GuideThemePalette {
  surfaceBg: string;
  surfaceHoverBg: string;
  border: string;
  divider: string;
  heading: string;
  body: string;
  muted: string;
  accent: string;
  iconBg: string;
  doneInk: string;
  doneBg: string;
  completionBg: string;
  completionBorder: string;
}

const GUIDE_PALETTES: Record<PortfolioTheme, GuideThemePalette> = {
  lavender: {
    surfaceBg: '#F4ECFA',
    surfaceHoverBg: '#EFE5F8',
    border: '#C9B6DC',
    divider: 'rgba(118, 81, 143, 0.18)',
    heading: '#30243D',
    body: '#4A3C5B',
    muted: '#594B68',
    accent: '#76518F',
    iconBg: '#E8D9F5',
    doneInk: '#2F5B48',
    doneBg: 'rgba(51, 78, 65, 0.1)',
    completionBg: 'rgba(232, 217, 245, 0.65)',
    completionBorder: 'rgba(118, 81, 143, 0.34)',
  },
  'midnight-ocean': {
    surfaceBg: '#151F5C',
    surfaceHoverBg: '#19266E',
    border: '#2B3E94',
    divider: 'rgba(132, 164, 255, 0.2)',
    heading: '#F0F4FF',
    body: '#C2CEF2',
    muted: '#9BAEE5',
    accent: '#84A4FF',
    iconBg: '#1C2C70',
    doneInk: '#8DF0C8',
    doneBg: 'rgba(141, 240, 200, 0.14)',
    completionBg: 'rgba(28, 44, 112, 0.72)',
    completionBorder: 'rgba(132, 164, 255, 0.36)',
  },
  'minty-pop': {
    surfaceBg: '#F4FFFA',
    surfaceHoverBg: '#E7FAF2',
    border: '#B9E5D3',
    divider: 'rgba(56, 124, 104, 0.18)',
    heading: '#263D36',
    body: '#3C564D',
    muted: '#4D665C',
    accent: '#387C68',
    iconBg: '#DDF7EE',
    doneInk: '#26614F',
    doneBg: 'rgba(56, 124, 104, 0.12)',
    completionBg: 'rgba(221, 247, 238, 0.72)',
    completionBorder: 'rgba(56, 124, 104, 0.32)',
  },
};

export function CuriosityFieldGuide() {
  const [isExpanded, setIsExpanded] = useState(false);
  const {theme} = useTheme();
  const {discovered, discoveredCount, totalCount} = useFieldGuideDiscovery();
  const c = GUIDE_PALETTES[theme] ?? GUIDE_PALETTES.lavender;
  const allDiscovered = discoveredCount === totalCount;

  return (
    <div
      aria-label="Curiosity Field Guide"
      style={{
        backgroundColor: c.surfaceBg,
        borderColor: c.border,
      }}
      className="mt-10 rounded-[8px] border transition-colors duration-300"
    >
      {/* Compact Collapsible Trigger Bar (Collapsed by default; 1 click expand/collapse) */}
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls="curiosity-field-guide-sheet"
        onClick={() => setIsExpanded((prev) => !prev)}
        style={{
          color: c.heading,
          backgroundColor: isExpanded ? c.surfaceHoverBg : 'transparent',
        }}
        className="w-full px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 text-left cursor-pointer rounded-[8px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <div className="min-w-0 space-y-1">
          <h3 className="font-serif italic text-[1.28rem] sm:text-[1.45rem] leading-snug font-semibold text-balance">
            Psst... A field guide for the curious.
          </h3>
          <p
            style={{color: c.muted}}
            className="text-[13.5px] sm:text-[14.5px] leading-relaxed"
          >
            Six little experiments are hiding around this portfolio. Here&apos;s
            how to find them.
          </p>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
          <span
            style={{color: c.accent}}
            className="text-[12.5px] sm:text-[13px] font-semibold tracking-[0.02em] tabular-nums whitespace-nowrap"
          >
            Your curiosity log: {discoveredCount} / {totalCount} discovered.
          </span>
          <ChevronDown
            style={{color: c.accent}}
            className={`w-4 h-4 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </div>
      </button>

      {/* Compact Editorial Instruction Sheet */}
      {isExpanded && (
        <div
          id="curiosity-field-guide-sheet"
          style={
            {
              borderTop: `1px solid ${c.divider}`,
              '--fg-div': c.divider,
            } as CSSProperties
          }
          className="px-5 pb-5 pt-2 sm:px-7 sm:pb-6"
        >
          <ul
            role="list"
            className="grid grid-cols-1 md:grid-cols-2 md:gap-x-8"
          >
            {FIELD_GUIDE_ENTRIES.map((entry, idx) => {
              const isDone = discovered[entry.id];
              const dividerClass =
                idx === 0
                  ? 'border-t-0'
                  : idx === 1
                    ? 'border-t md:border-t-0'
                    : 'border-t';

              return (
                <li
                  key={entry.id}
                  className={`${dividerClass} border-[color:var(--fg-div)] py-3.5 sm:py-4 flex items-start gap-3.5`}
                >
                  <div
                    style={{
                      backgroundColor: isDone ? c.doneBg : c.iconBg,
                      color: isDone ? c.doneInk : c.accent,
                    }}
                    className="mt-0.5 w-8 h-8 rounded-[6px] flex items-center justify-center shrink-0"
                  >
                    <EntryIcon iconKey={entry.iconKey} className="w-4 h-4" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <span
                        style={{color: c.heading}}
                        className="font-serif text-[1.12rem] sm:text-[1.18rem] font-semibold leading-snug"
                      >
                        {entry.name}
                      </span>

                      {isDone ? (
                        <span
                          style={{color: c.doneInk}}
                          className="inline-flex items-center gap-1 text-[11.5px] font-semibold tracking-[0.04em] whitespace-nowrap"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Discovered</span>
                        </span>
                      ) : (
                        <span
                          style={{color: c.muted}}
                          className="inline-flex items-center gap-1 text-[11.5px] font-medium tracking-[0.03em] whitespace-nowrap opacity-80"
                        >
                          <CircleDashed
                            className="w-3 h-3"
                            aria-hidden="true"
                          />
                          <span>Hidden</span>
                        </span>
                      )}
                    </div>

                    <p
                      style={{color: c.body}}
                      className="text-[13.5px] sm:text-[14px] leading-[1.55]"
                    >
                      {entry.instruction}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Subtle Completion Banner (only when all 6 experiments are genuinely discovered) */}
          <AnimatePresence>
            {allDiscovered && (
              <motion.div
                key="field-guide-complete"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0}}
                transition={{duration: 0.45, ease: [0.22, 1, 0.36, 1]}}
                style={{
                  backgroundColor: c.completionBg,
                  borderColor: c.completionBorder,
                }}
                className="mt-4 rounded-[8px] border px-4 py-3.5 sm:px-5 sm:py-4 text-center space-y-1"
                aria-live="polite"
              >
                <p
                  style={{color: c.heading}}
                  className="font-serif italic text-[1.12rem] sm:text-[1.24rem] font-semibold leading-snug"
                >
                  Well, you certainly don&apos;t just scroll through things.
                </p>
                <p
                  style={{color: c.muted}}
                  className="text-[13px] sm:text-[13.5px] leading-relaxed"
                >
                  Six little experiments. One very curious visitor. Thanks for
                  exploring.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
