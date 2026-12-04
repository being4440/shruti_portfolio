import {PortfolioTheme, useTheme} from '../context/ThemeContext';

interface PaperUniverseEntrySectionProps {
  onCrumble: () => void;
  onPrefetch?: () => void;
  disabled?: boolean;
}

const ENTRY_PALETTE: Record<
  PortfolioTheme,
  {
    sectionBg: string;
    cardBg: string;
    border: string;
    eyebrow: string;
    heading: string;
    body: string;
    buttonBg: string;
    buttonText: string;
    buttonHoverShadow: string;
    caption: string;
    hairline: string;
  }
> = {
  lavender: {
    sectionBg: '#DDD0EF',
    cardBg: '#F4ECFA',
    border: '#C9B6DC',
    eyebrow: '#76518F',
    heading: '#30243D',
    body: '#594B68',
    buttonBg: '#76518F',
    buttonText: '#F4ECFA',
    buttonHoverShadow: '0 16px 34px -8px rgba(118, 81, 143, 0.36)',
    caption: '#594B68',
    hairline: 'rgba(118, 81, 143, 0.24)',
  },
  'midnight-ocean': {
    sectionBg: '#080D2B',
    cardBg: '#151F5C',
    border: '#2B3E94',
    eyebrow: '#84A4FF',
    heading: '#F0F4FF',
    body: '#C2CEF2',
    buttonBg: '#4169E1',
    buttonText: '#F0F4FF',
    buttonHoverShadow: '0 18px 38px -8px rgba(65, 105, 225, 0.45)',
    caption: '#A8C0FF',
    hairline: 'rgba(132, 164, 255, 0.25)',
  },
  'minty-pop': {
    sectionBg: '#D5F5E8',
    cardBg: '#F4FFFA',
    border: '#B9E5D3',
    eyebrow: '#387C68',
    heading: '#263D36',
    body: '#4D665C',
    buttonBg: '#387C68',
    buttonText: '#F4FFFA',
    buttonHoverShadow: '0 16px 34px -8px rgba(56, 124, 104, 0.32)',
    caption: '#4D665C',
    hairline: 'rgba(56, 124, 104, 0.24)',
  },
};

export function PaperUniverseEntrySection({
  onCrumble,
  onPrefetch,
  disabled = false,
}: PaperUniverseEntrySectionProps) {
  const {theme} = useTheme();
  const c = ENTRY_PALETTE[theme] ?? ENTRY_PALETTE.lavender;

  return (
    <section
      id="paper-universe-entry"
      data-paper-universe-ignore="true"
      aria-labelledby="paper-universe-entry-heading"
      style={{
        backgroundColor: c.sectionBg,
        borderTop: `1px solid ${c.hairline}`,
      }}
      className="px-5 sm:px-8 lg:px-14 py-28 sm:py-36 md:py-44 transition-colors duration-300"
    >
      <div className="mx-auto w-full max-w-[820px] text-center">
        {/* Small Eyebrow */}
        <p
          style={{color: c.eyebrow}}
          className="text-[12.5px] sm:text-[13px] font-semibold uppercase tracking-[0.24em] mb-7"
        >
          A FINAL EXPERIMENT · 09
        </p>

        {/* Main Statement */}
        <h2
          id="paper-universe-entry-heading"
          style={{
            color: c.heading,
            fontFamily: 'var(--font-serif)',
          }}
          className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.12] font-semibold tracking-[-0.015em]"
        >
          What if we folded it all away?
        </h2>

        {/* Supporting Text */}
        <p
          style={{color: c.body}}
          className="mt-6 mx-auto max-w-[46ch] text-[clamp(1.05rem,1.25vw,1.2rem)] leading-[1.78]"
        >
          Every project, every experiment, every unfinished curiosity. What
          happens when everything becomes one?
        </p>

        {/* Hairline */}
        <div
          aria-hidden="true"
          style={{backgroundColor: c.hairline}}
          className="mx-auto mt-10 mb-10 h-[1px] w-24"
        />

        {/* Primary Interactive Button */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            disabled={disabled}
            onClick={onCrumble}
            onMouseEnter={onPrefetch}
            onFocus={onPrefetch}
            onTouchStart={onPrefetch}
            style={{
              backgroundColor: c.buttonBg,
              color: c.buttonText,
              border: `1px solid ${c.border}`,
              boxShadow: '0 8px 20px -6px rgba(0, 0, 0, 0.14)',
            }}
            className="group relative inline-flex items-center gap-3.5 px-7 sm:px-9 py-4 sm:py-[18px] rounded-[6px] text-[13.5px] sm:text-[14.5px] font-semibold uppercase tracking-[0.16em] cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_36px_-10px_rgba(48,36,61,0.34)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {/* Subtle geometric paper-folding SVG icon */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
            >
              <path
                d="M4 7.5L12 3L20 7.5L12 12L4 7.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M4 7.5V16.5L12 21V12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M20 7.5V16.5L12 21"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span>CRUMBLE THIS PORTFOLIO ↗</span>
          </button>

          {/* Subtle Understated Caption */}
          <p
            style={{color: c.caption}}
            className="mt-5 text-[12.5px] tracking-[0.06em] opacity-80"
          >
            An experiment in geometry, motion &amp; curiosity.
          </p>

          {/* Easter Egg Feedback Link */}
          <p
            style={{color: c.body}}
            className="mt-10 text-[13.5px] sm:text-[14px] leading-relaxed"
          >
            Found a hidden surprise? Comment your favourite Easter egg here:{' '}
            <a
              href="https://www.linkedin.com/feed/update/urn:li:activity:7534249886263861248/"
              target="_blank"
              rel="noopener noreferrer"
              style={{color: c.eyebrow}}
              className="font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 rounded-[2px]"
            >
              LinkedIn Post
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
