import {useState} from 'react';
import {Flower2, Leaf, Moon} from 'lucide-react';
import {
  PORTFOLIO_THEMES,
  PortfolioTheme,
  useTheme,
} from '../context/ThemeContext';

interface ThemeToggleProps {
  variant: 'desktop' | 'mobile';
}

function ThemeIcon({
  id,
  className = 'w-3.5 h-3.5',
}: {
  id: PortfolioTheme;
  className?: string;
}) {
  switch (id) {
    case 'lavender':
      return <Flower2 className={className} aria-hidden="true" />;
    case 'midnight-ocean':
      return <Moon className={className} aria-hidden="true" />;
    case 'minty-pop':
      return <Leaf className={className} aria-hidden="true" />;
  }
}

export function ThemeToggle({variant}: ThemeToggleProps) {
  const {theme, setTheme} = useTheme();
  const [hoveredId, setHoveredId] = useState<PortfolioTheme | null>(null);

  if (variant === 'desktop') {
    return (
      <div
        role="group"
        aria-label="Theme selector"
        className="mt-2 pt-2 border-t border-[#514064]/20 flex flex-col items-center gap-1 w-full"
      >
        <div className="flex flex-col items-center gap-1 p-1 rounded-[7px] bg-[#FAF7F2]/75 border border-[#514064]/25 theme-toggle-track">
          {PORTFOLIO_THEMES.map((item) => {
            const isActive = theme === item.id;
            const isHovered = hoveredId === item.id;

            return (
              <div key={item.id} className="relative">
                <button
                  type="button"
                  onClick={() => setTheme(item.id)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={`Switch to ${item.label} theme`}
                  aria-pressed={isActive}
                  title={item.label}
                  className={`w-7 h-7 rounded-[5px] flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#352744] theme-toggle-btn ${
                    isActive
                      ? 'bg-[#514064] text-white shadow-sm ring-1 ring-[#352744]/25 theme-toggle-btn-active'
                      : 'text-[#514064] hover:bg-[#E9DFF5] hover:text-[#352744]'
                  }`}
                >
                  <ThemeIcon id={item.id} className="w-3.5 h-3.5" />
                </button>

                {/* Matching frosted hover label */}
                <div
                  role="tooltip"
                  className={`pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3.5 px-3 py-1.5 glass-ivory rounded-[6px] text-[#352744] whitespace-nowrap transition-all duration-200 flex items-center gap-2 ${
                    isHovered
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-1.5'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{backgroundColor: item.swatch}}
                  />
                  <span className="font-serif text-[15px] font-semibold">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="text-[10.5px] uppercase tracking-[0.12em] font-semibold text-[#5E478C]">
                      · Active
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Theme selector"
      className="inline-flex items-center gap-0.5 p-0.5 rounded-[6px] bg-[#FAF7F2]/80 border border-[#514064]/25 shrink-0 theme-toggle-track"
    >
      {PORTFOLIO_THEMES.map((item) => {
        const isActive = theme === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setTheme(item.id)}
            aria-label={`Switch to ${item.label} theme`}
            aria-pressed={isActive}
            title={item.label}
            className={`h-6 px-2 rounded-[4px] inline-flex items-center gap-1 text-[11px] font-semibold tracking-normal normal-case transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#352744] theme-toggle-btn ${
              isActive
                ? 'bg-[#514064] text-white shadow-xs theme-toggle-btn-active'
                : 'text-[#514064] hover:bg-[#E9DFF5] hover:text-[#352744]'
            }`}
          >
            <ThemeIcon id={item.id} className="w-3 h-3 shrink-0" />
            {isActive && (
              <span className="max-[370px]:hidden whitespace-nowrap">
                {item.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
