import {useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {ChevronLeft, ChevronRight} from 'lucide-react';
import {
  GrowthChapter,
  MAKING_OF_ME_CHAPTERS,
  MAKING_OF_ME_META,
  TIMELINE_DISCIPLINES,
  TimelineDiscipline,
} from '../data/timeline';
import {SectionHeading} from '../components/SectionHeading';

function ChapterMotifPlate({motif}: {motif: GrowthChapter['motif']}) {
  return (
    <div className="w-full aspect-[16/10] rounded-[4px] border border-[#514064]/20 bg-gradient-to-br from-[#FAF7F2] via-[#F0E9F8] to-[#F6EAF0] p-5 flex items-center justify-center">
      {motif === 'art' && (
        <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto" aria-hidden="true">
          <polygon points="140,22 210,118 70,118" fill="#F6EAF0" stroke="#514064" strokeWidth="1.2" />
          <polygon points="140,22 176,118 140,86" fill="#E9DFF5" stroke="#514064" strokeWidth="0.9" />
          <circle cx="140" cy="86" r="24" fill="none" stroke="#8F4A3C" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="48" y1="118" x2="232" y2="118" stroke="#352744" strokeWidth="1" />
        </svg>
      )}

      {motif === 'math' && (
        <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto" aria-hidden="true">
          <path d="M36 116 Q140 16 244 116" fill="none" stroke="#5E478C" strokeWidth="1.5" />
          <line x1="36" y1="116" x2="244" y2="116" stroke="#352744" strokeOpacity="0.4" strokeWidth="1" />
          <circle cx="88" cy="74" r="5" fill="#FAF7F2" stroke="#352744" strokeWidth="1.2" />
          <circle cx="140" cy="66" r="6" fill="#C8B6E2" stroke="#352744" strokeWidth="1.2" />
          <circle cx="192" cy="74" r="5" fill="#F6EAF0" stroke="#352744" strokeWidth="1.2" />
          <line x1="88" y1="74" x2="140" y2="66" stroke="#334E41" strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="140" y1="66" x2="192" y2="74" stroke="#334E41" strokeWidth="1.1" strokeDasharray="3 3" />
        </svg>
      )}

      {motif === 'foundations' && (
        <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto" aria-hidden="true">
          <rect x="44" y="28" width="192" height="28" rx="3" fill="#FAF7F2" stroke="#514064" strokeWidth="1.1" />
          <rect x="64" y="64" width="152" height="28" rx="3" fill="#E9DFF5" stroke="#514064" strokeWidth="1.1" />
          <rect x="86" y="100" width="108" height="28" rx="3" fill="#DDE5DC" stroke="#334E41" strokeWidth="1.1" />
          <line x1="140" y1="56" x2="140" y2="64" stroke="#5E478C" strokeWidth="1.2" />
          <line x1="140" y1="92" x2="140" y2="100" stroke="#334E41" strokeWidth="1.2" />
        </svg>
      )}

      {motif === 'space' && (
        <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto" aria-hidden="true">
          <ellipse cx="140" cy="75" rx="108" ry="34" transform="rotate(-14 140 75)" fill="none" stroke="#5E478C" strokeWidth="1.2" />
          <ellipse cx="140" cy="75" rx="84" ry="26" transform="rotate(18 140 75)" fill="none" stroke="#8F4A3C" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="140" cy="75" r="18" fill="#D8D0E8" stroke="#352744" strokeWidth="1.2" />
          <polygon points="222,42 232,50 220,56" fill="#F6EAF0" stroke="#352744" strokeWidth="1" />
          <circle cx="58" cy="96" r="4" fill="#334E41" />
        </svg>
      )}

      {motif === 'ai-civic' && (
        <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto" aria-hidden="true">
          <circle cx="72" cy="75" r="24" fill="#DDE5DC" stroke="#334E41" strokeWidth="1.1" />
          <circle cx="140" cy="44" r="22" fill="#E9DFF5" stroke="#514064" strokeWidth="1.1" />
          <circle cx="208" cy="84" r="24" fill="#F6EAF0" stroke="#8F4A3C" strokeWidth="1.1" />
          <path d="M92 62 L120 50 M160 52 L188 72 M96 82 L184 86" stroke="#514064" strokeWidth="1.2" strokeDasharray="3 3" />
        </svg>
      )}

      {motif === 'synthesis' && (
        <svg viewBox="0 0 280 150" className="w-full max-w-[260px] h-auto" aria-hidden="true">
          <polygon points="140,20 198,52 198,98 140,130 82,98 82,52" fill="#F0E9F8" stroke="#514064" strokeWidth="1.3" />
          <polygon points="140,20 198,52 140,75" fill="#F6EAF0" stroke="#514064" strokeWidth="0.9" />
          <polygon points="140,20 82,52 140,75" fill="#FAF7F2" stroke="#514064" strokeWidth="0.9" />
          <polygon points="140,75 198,98 140,130" fill="#DDE5DC" stroke="#334E41" strokeWidth="0.9" />
          <circle cx="140" cy="75" r="5" fill="#352744" />
        </svg>
      )}
    </div>
  );
}

export function MakingOfMeSection() {
  const [selectedDiscipline, setSelectedDiscipline] =
    useState<TimelineDiscipline>('All');
  const [activeId, setActiveId] = useState<string>(
    MAKING_OF_ME_CHAPTERS[0].id,
  );

  const matchingChapters = useMemo(() => {
    if (selectedDiscipline === 'All') return MAKING_OF_ME_CHAPTERS;
    return MAKING_OF_ME_CHAPTERS.filter((c) =>
      c.disciplines.includes(selectedDiscipline),
    );
  }, [selectedDiscipline]);

  const activeChapter =
    MAKING_OF_ME_CHAPTERS.find((c) => c.id === activeId) ||
    MAKING_OF_ME_CHAPTERS[0];

  const activeMatchingIdx = matchingChapters.findIndex(
    (c) => c.id === activeChapter.id,
  );

  const handleSelectDiscipline = (discipline: TimelineDiscipline) => {
    setSelectedDiscipline(discipline);
    if (discipline !== 'All') {
      const firstMatch = MAKING_OF_ME_CHAPTERS.find((c) =>
        c.disciplines.includes(discipline),
      );
      if (firstMatch) setActiveId(firstMatch.id);
    }
  };

  const handleStep = (direction: -1 | 1) => {
    const list =
      matchingChapters.length > 0 ? matchingChapters : MAKING_OF_ME_CHAPTERS;
    const currentIdx = list.findIndex((c) => c.id === activeChapter.id);
    const baseIdx = currentIdx === -1 ? 0 : currentIdx;
    const nextIdx = (baseIdx + direction + list.length) % list.length;
    setActiveId(list[nextIdx].id);
  };

  return (
    <section
      id="making-of-me"
      aria-labelledby="making-of-me-heading"
      className="spread-cream border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            kicker={MAKING_OF_ME_META.kicker}
            title={MAKING_OF_ME_META.title}
            headingId="making-of-me-heading"
            annotation={MAKING_OF_ME_META.annotation}
            subtitle={MAKING_OF_ME_META.lead}
          />

          {/* Interactive Discipline Thread Selector */}
          <div
            role="tablist"
            aria-label="Filter timeline by discipline thread"
            className="self-start lg:self-auto inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE3D5] border border-[#514064]/25 rounded-[4px]"
          >
            {TIMELINE_DISCIPLINES.map((discipline) => {
              const active = selectedDiscipline === discipline;
              return (
                <button
                  key={discipline}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectDiscipline(discipline)}
                  className={`px-3 py-1.5 rounded-[3px] text-[13.5px] sm:text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#352744] ${
                    active
                      ? 'bg-[#514064] text-white'
                      : 'text-[#352744] hover:bg-[#FAF7F2]/70'
                  }`}
                >
                  {discipline === 'All' ? 'All Threads' : discipline}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chronological Spine Ribbon */}
        <div className="mt-12 relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-6 right-6 top-5 h-[1px] bg-[#514064]/30"
          />

          <div
            role="tablist"
            aria-label="Chronological chapters"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 relative z-10"
          >
            {MAKING_OF_ME_CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapter.id;
              const isMatch =
                selectedDiscipline === 'All' ||
                chapter.disciplines.includes(selectedDiscipline);

              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(chapter.id)}
                  className={`group flex flex-col items-start md:items-center text-left md:text-center px-3 py-2.5 rounded-[4px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#352744] ${
                    isActive
                      ? 'bg-[#F0E9F8] border border-[#5E478C]/50 elevation-1'
                      : isMatch
                        ? 'bg-[#FAF7F2]/80 border border-[#514064]/20 hover:bg-[#F5F0E9]'
                        : 'bg-[#FAF7F2]/40 border border-[#514064]/10 opacity-45 hover:opacity-80'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`hidden md:block w-3 h-3 rotate-45 mb-2 border transition-colors ${
                      isActive
                        ? 'bg-[#5E478C] border-[#352744]'
                        : isMatch
                          ? 'bg-[#FAF7F2] border-[#514064] group-hover:bg-[#E9DFF5]'
                          : 'bg-[#FAF7F2] border-[#514064]/40'
                    }`}
                  />
                  <span className="text-[12.5px] uppercase tracking-[0.14em] text-[#5E478C] font-semibold tabular-nums">
                    {chapter.era}
                  </span>
                  <span className="mt-0.5 font-serif text-[1.0625rem] leading-tight font-semibold text-[#352744]">
                    {chapter.phaseTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Curated Chapter Folio Spread */}
        <motion.article
          key={activeChapter.id}
          initial={{opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
          className={`mt-8 stationery-card ${activeChapter.surface} elevation-2 p-7 sm:p-10`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5 text-[13px] sm:text-[14px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#5E478C] tabular-nums">
                    Chapter {activeChapter.chapterNumber}
                  </span>
                  <span aria-hidden="true" className="text-[#514064]/45">
                    ·
                  </span>
                  <span className="font-semibold text-[#514064]">
                    {activeChapter.era}
                  </span>
                </div>

                <span className="text-[13px] uppercase tracking-[0.12em] font-semibold text-[#334E41]">
                  {activeChapter.disciplines.join(' · ')}
                </span>
              </div>

              <div>
                <h3 className="font-serif text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[1.14] font-semibold text-[#352744]">
                  {activeChapter.phaseTitle}
                </h3>
                <p className="mt-1.5 font-serif italic text-[clamp(1.2rem,1.45vw,1.45rem)] text-[#514064]">
                  {activeChapter.headline}
                </p>
              </div>

              <p className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.82] text-[#352744] max-w-[64ch]">
                {activeChapter.reflection}
              </p>

              <blockquote className="pl-4 border-l-2 border-[#5E478C] font-serif italic text-[clamp(1.1875rem,1.35vw,1.375rem)] leading-relaxed text-[#514064]">
                &ldquo;{activeChapter.turningPoint}&rdquo;
              </blockquote>

              <div className="pt-3 border-t border-[#514064]/20 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] font-medium text-[#334E41]">
                  {activeChapter.anchors.join('  ·  ')}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous timeline chapter"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] border border-[#514064]/35 bg-[#FAF7F2] text-[14px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next timeline chapter"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-[#5E478C] text-white text-[14px] font-medium hover:bg-[#514064] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ChapterMotifPlate motif={activeChapter.motif} />
              <p className="mt-3 text-center font-serif italic text-[15px] text-[#514064]">
                {activeMatchingIdx >= 0
                  ? `${activeMatchingIdx + 1} of ${matchingChapters.length} chapters in view`
                  : `Chapter ${activeChapter.chapterNumber} of ${MAKING_OF_ME_CHAPTERS.length}`}
              </p>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
