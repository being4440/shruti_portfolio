import {useState} from 'react';
import {Download} from 'lucide-react';
import {NAV_SECTIONS, PROFILE, SectionId} from '../data/profile';
import {PortfolioPdfButton} from './PortfolioPdfButton';
import {ThemeToggle} from './ThemeToggle';

interface ChessNavigationProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
}

const SQUARE_SIZE = 38;

export function WhiteChessQueen({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="24" cy="41.5" rx="11.5" ry="2.2" fill="#352744" fillOpacity="0.25" />

      <path
        d="M12.5 39.5C12.5 38.1 13.7 37 15.2 37H32.8C34.3 37 35.5 38.1 35.5 39.5C35.5 40.3 34.8 41 34 41H14C13.2 41 12.5 40.3 12.5 39.5Z"
        fill="#FFFFFF"
        stroke="#352744"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 37L16.2 33.2H31.8L33.5 37H14.5Z"
        fill="#FAF7F2"
        stroke="#352744"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 33.2C17.6 28.4 17.8 23.6 15.8 18.8L32.2 18.8C30.2 23.6 30.4 28.4 31.5 33.2H16.5Z"
        fill="#FFFFFF"
        stroke="#352744"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M21 20.5C21.2 24.5 21 28.5 20.2 32.2M27 20.5C26.8 24.5 27 28.5 27.8 32.2"
        stroke="#5E478C"
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M15 18.8C15 17.6 18.8 16.8 24 16.8C29.2 16.8 33 17.6 33 18.8"
        fill="#FAF7F2"
        stroke="#352744"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.2 18.2L10.5 11.8L17.4 15.1L17.9 8.8L22.2 14.3L24 7.8L25.8 14.3L30.1 8.8L30.6 15.1L37.5 11.8L32.8 18.2H15.2Z"
        fill="#FFFFFF"
        stroke="#352744"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="11.2" r="1.5" fill="#FAF7F2" stroke="#352744" strokeWidth="1.3" />
      <circle cx="17.8" cy="8.2" r="1.5" fill="#FAF7F2" stroke="#352744" strokeWidth="1.3" />
      <circle cx="24" cy="7.2" r="1.8" fill="#C8B6E2" stroke="#352744" strokeWidth="1.3" />
      <circle cx="30.2" cy="8.2" r="1.5" fill="#FAF7F2" stroke="#352744" strokeWidth="1.3" />
      <circle cx="37.8" cy="11.2" r="1.5" fill="#FAF7F2" stroke="#352744" strokeWidth="1.3" />
    </svg>
  );
}

export function ChessNavigation({
  activeSection,
  onSelectSection,
}: ChessNavigationProps) {
  const [hoveredId, setHoveredId] = useState<SectionId | null>(null);
  const activeIndex = Math.max(
    0,
    NAV_SECTIONS.findIndex((s) => s.id === activeSection),
  );
  const activeItem = NAV_SECTIONS[activeIndex];

  return (
    <>
      {/* Desktop Thin Fixed Vertical Chessboard Rail inside Frosted Lavender Glass */}
      <aside
        aria-label="Section navigation chessboard"
        className="hidden md:flex fixed left-3 lg:left-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center select-none glass-lavender p-2 rounded-[10px]"
      >
        <div className="relative border border-[#352744]/85 bg-[#352744] p-[1.5px] rounded-[3px]">
          <nav className="relative flex flex-col">
            {NAV_SECTIONS.map((section, idx) => {
              const isDarkSquare = idx % 2 === 0;
              const isActive = section.id === activeSection;
              const isHovered = hoveredId === section.id;

              return (
                <div key={section.id} className="relative">
                  <button
                    type="button"
                    onClick={() => onSelectSection(section.id)}
                    onMouseEnter={() => setHoveredId(section.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(section.id)}
                    onBlur={() => setHoveredId(null)}
                    aria-label={`Navigate to ${section.label}`}
                    aria-current={isActive ? 'page' : undefined}
                    style={{width: SQUARE_SIZE, height: SQUARE_SIZE}}
                    className={`relative flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#352744] cursor-pointer ${
                      isDarkSquare
                        ? 'bg-[#634D8F]/90 hover:bg-[#514064]'
                        : 'bg-[#FAF7F2]/92 hover:bg-[#EFE9DF]'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold tabular-nums transition-opacity duration-200 ${
                        isDarkSquare ? 'text-[#FAF7F2]/85' : 'text-[#514064]'
                      } ${isActive ? 'opacity-0' : 'opacity-100'}`}
                    >
                      {8 - idx}
                    </span>

                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-[2px] border border-[#C9B5E8] bg-[#C9B5E8]/25 shadow-[inset_0_0_8px_rgba(255,255,255,0.55)] pointer-events-none"
                      />
                    )}
                  </button>

                  {/* Frosted Glass Hover Section Label */}
                  <div
                    role="tooltip"
                    className={`pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-3.5 px-3.5 py-2 glass-ivory rounded-[6px] text-[#352744] whitespace-nowrap transition-all duration-200 ${
                      isHovered
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-1.5'
                    }`}
                  >
                    <span className="text-[13.5px] tracking-wider uppercase text-[#5E478C] mr-2 tabular-nums font-semibold">
                      {section.numeral}
                    </span>
                    <span className="font-serif text-[16px] font-semibold text-[#352744]">
                      {section.label}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Moving White Chess Queen */}
            <div
              aria-hidden="true"
              style={{
                width: SQUARE_SIZE,
                height: SQUARE_SIZE,
                transform: `translate3d(0, ${activeIndex * SQUARE_SIZE}px, 0)`,
                transition: 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute top-0 left-0 z-10 flex items-center justify-center will-change-transform"
            >
              <WhiteChessQueen className="w-6 h-6 drop-shadow-[0_2px_3px_rgba(53,39,68,0.28)]" />
            </div>
          </nav>
        </div>

        {/* Download Portfolio PDF Button in Desktop Navigation */}
        <PortfolioPdfButton variant="nav-desktop" />

        {/* Compact Resume Download Icon */}
        <a
          href={PROFILE.resume.path}
          download={PROFILE.resume.downloadFilename}
          aria-label="Download Shruti Awasthi Resume PDF"
          title="Download Resume"
          className="mt-2 w-9 h-9 flex items-center justify-center rounded-[4px] bg-[#FAF7F2]/80 border border-[#514064]/30 text-[#352744] hover:bg-[#5E478C] hover:text-white hover:border-[#5E478C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
        >
          <Download className="w-4 h-4" />
        </a>

        {/* Compact Theme Toggle */}
        <ThemeToggle variant="desktop" />
      </aside>

      {/* Mobile Slim Horizontal Floating Frosted Lavender Chessboard Strip */}
      <nav
        aria-label="Mobile section navigation chessboard"
        className="md:hidden fixed bottom-2.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-20px)] max-w-[430px] select-none"
      >
        <div className="glass-lavender px-2.5 pt-2 pb-1.5 rounded-[10px]">
          <div className="flex items-center gap-2">
            <div className="relative flex-1 grid grid-cols-8 border border-[#352744] bg-[#352744] p-[1px] rounded-[3px]">
              {NAV_SECTIONS.map((section, idx) => {
                const isDarkSquare = idx % 2 === 0;
                const isActive = section.id === activeSection;
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => onSelectSection(section.id)}
                    aria-label={`Navigate to ${section.label}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative h-8 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#352744] ${
                      isDarkSquare ? 'bg-[#634D8F]/90' : 'bg-[#FAF7F2]/92'
                    }`}
                  >
                    <span
                      className={`text-[11px] font-medium tabular-nums ${
                        isDarkSquare ? 'text-[#FAF7F2]/85' : 'text-[#514064]'
                      } ${isActive ? 'opacity-0' : 'opacity-100'}`}
                    >
                      {idx + 1}
                    </span>
                  </button>
                );
              })}

              <div
                aria-hidden="true"
                style={{
                  width: 'calc((100% - 2px) / 8)',
                  transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
                  transition: 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="pointer-events-none absolute top-[1px] left-[1px] h-8 z-10 flex items-center justify-center will-change-transform"
              >
                <WhiteChessQueen className="w-5 h-5" />
              </div>
            </div>

            <PortfolioPdfButton variant="nav-mobile" />

            <a
              href={PROFILE.resume.path}
              download={PROFILE.resume.downloadFilename}
              aria-label="Download Resume PDF"
              title="Download Resume"
              className="w-8 h-8 shrink-0 rounded-[4px] flex items-center justify-center bg-[#5E478C] text-white hover:bg-[#352744] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5 text-[13px] sm:text-[14px] tracking-wide uppercase text-[#514064]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="tabular-nums text-[#5E478C] font-semibold shrink-0">
                {activeItem?.numeral} / 08
              </span>
              <span aria-hidden="true" className="text-[#514064]/45">
                ·
              </span>
              <span className="font-semibold text-[#352744] truncate">
                {activeItem?.label}
              </span>
            </div>
            <ThemeToggle variant="mobile" />
          </div>
        </div>
      </nav>
    </>
  );
}
