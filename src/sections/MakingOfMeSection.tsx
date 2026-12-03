import {motion} from 'motion/react';
import {
  GrowthMilestone,
  MAKING_OF_ME_CHAPTERS,
  MAKING_OF_ME_META,
} from '../data/timeline';
import {SectionHeading} from '../components/SectionHeading';

function MilestoneMotif({motif}: {motif: GrowthMilestone['motif']}) {
  return (
    <div className="milestone-motif w-full h-24 rounded-[4px] border border-[#514064]/15 bg-gradient-to-br from-[#FAF7F2] via-[#F0E9F8]/70 to-[#F6EAF0]/80 flex items-center justify-center p-2.5">
      {motif === 'art' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[140px] h-auto" aria-hidden="true">
          <polygon points="90,12 136,68 44,68" fill="#F6EAF0" stroke="#514064" strokeWidth="1.2" />
          <polygon points="90,12 114,68 90,48" fill="#E9DFF5" stroke="#514064" strokeWidth="0.9" />
          <circle cx="90" cy="48" r="14" fill="none" stroke="#8F4A3C" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
      )}

      {motif === 'math' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[140px] h-auto" aria-hidden="true">
          <path d="M22 64 Q90 8 158 64" fill="none" stroke="#5E478C" strokeWidth="1.5" />
          <line x1="22" y1="64" x2="158" y2="64" stroke="#352744" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="58" cy="40" r="4.5" fill="#FAF7F2" stroke="#352744" strokeWidth="1.2" />
          <circle cx="90" cy="36" r="5" fill="#C8B6E2" stroke="#352744" strokeWidth="1.2" />
          <circle cx="122" cy="40" r="4.5" fill="#F6EAF0" stroke="#352744" strokeWidth="1.2" />
        </svg>
      )}

      {motif === 'foundations' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[140px] h-auto" aria-hidden="true">
          <rect x="34" y="14" width="112" height="16" rx="2.5" fill="#FAF7F2" stroke="#514064" strokeWidth="1.1" />
          <rect x="46" y="35" width="88" height="16" rx="2.5" fill="#E9DFF5" stroke="#514064" strokeWidth="1.1" />
          <rect x="58" y="56" width="64" height="16" rx="2.5" fill="#DDE5DC" stroke="#334E41" strokeWidth="1.1" />
        </svg>
      )}

      {motif === 'space' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[140px] h-auto" aria-hidden="true">
          <ellipse cx="90" cy="40" rx="64" ry="20" transform="rotate(-14 90 40)" fill="none" stroke="#5E478C" strokeWidth="1.2" />
          <ellipse cx="90" cy="40" rx="48" ry="15" transform="rotate(18 90 40)" fill="none" stroke="#8F4A3C" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="90" cy="40" r="11" fill="#D8D0E8" stroke="#352744" strokeWidth="1.2" />
          <circle cx="40" cy="52" r="3" fill="#334E41" />
        </svg>
      )}

      {motif === 'synthesis' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[140px] h-auto" aria-hidden="true">
          <polygon points="90,10 124,26 124,54 90,70 56,54 56,26" fill="#F0E9F8" stroke="#514064" strokeWidth="1.2" />
          <polygon points="90,10 124,26 90,40" fill="#F6EAF0" stroke="#514064" strokeWidth="0.8" />
          <polygon points="90,10 56,26 90,40" fill="#FAF7F2" stroke="#514064" strokeWidth="0.8" />
          <circle cx="90" cy="40" r="3.5" fill="#352744" />
        </svg>
      )}
    </div>
  );
}

export function MakingOfMeSection() {
  return (
    <section
      id="making-of-me"
      aria-labelledby="making-of-me-heading"
      className="spread-cream border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker={MAKING_OF_ME_META.kicker}
          title={MAKING_OF_ME_META.title}
          headingId="making-of-me-heading"
          annotation={MAKING_OF_ME_META.annotation}
          subtitle={MAKING_OF_ME_META.lead}
        />

        {/* Compact 5-Milestone Visual Ribbon */}
        <div className="mt-12 relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-10 right-10 top-[14px] h-[1px] bg-[#514064]/30"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative z-10">
            {MAKING_OF_ME_CHAPTERS.map((milestone, idx) => (
              <motion.article
                key={milestone.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-stretch"
              >
                {/* Timeline node + year */}
                <div className="hidden lg:flex flex-col items-center mb-3">
                  <span className="w-3 h-3 rotate-45 bg-[#5E478C] border-2 border-[#FAF7F2] shadow-sm" />
                </div>

                <div
                  className={`flex-1 stationery-card ${milestone.surface} elevation-1 stationery-card-lift p-4 sm:p-5 flex flex-col justify-between gap-3`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13px] uppercase tracking-[0.16em] text-[#5E478C] font-semibold tabular-nums">
                        {milestone.year}
                      </span>
                      <span className="text-[12px] text-[#72627F] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <MilestoneMotif motif={milestone.motif} />

                    <h3 className="font-serif text-[1.3rem] leading-snug font-semibold text-[#352744]">
                      {milestone.title}
                    </h3>
                  </div>

                  <p className="text-[14.5px] leading-[1.6] text-[#514064]">
                    {milestone.summary}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
