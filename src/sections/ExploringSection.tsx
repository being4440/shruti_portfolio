import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {EXPLORING_ENTRIES, ExploringEntry} from '../data/exploring';
import {SectionHeading} from '../components/SectionHeading';

function ExploringMotif({motif}: {motif: ExploringEntry['motif']}) {
  return (
    <div className="exploring-motif w-full h-24 rounded-[4px] border border-[#514064]/15 bg-[#FAF7F2]/75 flex items-center justify-center p-2.5">
      {motif === 'pytorch' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[145px] h-auto" aria-hidden="true">
          <line x1="36" y1="24" x2="90" y2="18" stroke="#5E478C" strokeWidth="1" strokeOpacity="0.5" />
          <line x1="36" y1="24" x2="90" y2="40" stroke="#5E478C" strokeWidth="1" strokeOpacity="0.5" />
          <line x1="36" y1="56" x2="90" y2="40" stroke="#5E478C" strokeWidth="1" strokeOpacity="0.5" />
          <line x1="36" y1="56" x2="90" y2="62" stroke="#5E478C" strokeWidth="1" strokeOpacity="0.5" />
          <line x1="90" y1="18" x2="144" y2="40" stroke="#334E41" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="90" y1="40" x2="144" y2="40" stroke="#334E41" strokeWidth="1.2" strokeOpacity="0.65" />
          <line x1="90" y1="62" x2="144" y2="40" stroke="#334E41" strokeWidth="1.2" strokeOpacity="0.65" />
          <circle cx="36" cy="24" r="5" fill="#E9DFF5" stroke="#352744" strokeWidth="1.1" />
          <circle cx="36" cy="56" r="5" fill="#E9DFF5" stroke="#352744" strokeWidth="1.1" />
          <circle cx="90" cy="18" r="5" fill="#F6EAF0" stroke="#352744" strokeWidth="1.1" />
          <circle cx="90" cy="40" r="5" fill="#F6EAF0" stroke="#352744" strokeWidth="1.1" />
          <circle cx="90" cy="62" r="5" fill="#F6EAF0" stroke="#352744" strokeWidth="1.1" />
          <circle cx="144" cy="40" r="6" fill="#DDE5DC" stroke="#334E41" strokeWidth="1.2" />
        </svg>
      )}

      {motif === 'geospatial' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[145px] h-auto" aria-hidden="true">
          <rect x="28" y="14" width="124" height="52" rx="3" fill="#EDF1EC" stroke="#334E41" strokeWidth="1" />
          <line x1="28" y1="31" x2="152" y2="31" stroke="#334E41" strokeOpacity="0.28" strokeWidth="0.9" />
          <line x1="28" y1="49" x2="152" y2="49" stroke="#334E41" strokeOpacity="0.28" strokeWidth="0.9" />
          <line x1="69" y1="14" x2="69" y2="66" stroke="#334E41" strokeOpacity="0.28" strokeWidth="0.9" />
          <line x1="111" y1="14" x2="111" y2="66" stroke="#334E41" strokeOpacity="0.28" strokeWidth="0.9" />
          <polygon points="56,48 86,24 128,42 98,58" fill="#C8B6E2" fillOpacity="0.65" stroke="#5E478C" strokeWidth="1.2" />
          <circle cx="86" cy="24" r="3" fill="#8F4A3C" />
        </svg>
      )}

      {motif === 'neural' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[145px] h-auto" aria-hidden="true">
          <line x1="28" y1="24" x2="62" y2="40" stroke="#5E478C" strokeWidth="1" strokeOpacity="0.55" />
          <line x1="28" y1="56" x2="62" y2="40" stroke="#5E478C" strokeWidth="1" strokeOpacity="0.55" />
          <line x1="62" y1="40" x2="92" y2="40" stroke="#334E41" strokeWidth="1.1" strokeOpacity="0.65" />
          <path
            d="M94 40 L104 40 L110 24 L117 54 L124 28 L131 48 L138 40 L152 40"
            fill="none"
            stroke="#5E478C"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="24" r="4.5" fill="#E9DFF5" stroke="#352744" strokeWidth="1.1" />
          <circle cx="28" cy="56" r="4.5" fill="#E9DFF5" stroke="#352744" strokeWidth="1.1" />
          <circle cx="62" cy="40" r="5" fill="#F6EAF0" stroke="#352744" strokeWidth="1.1" />
          <circle cx="94" cy="40" r="3.5" fill="#DDE5DC" stroke="#334E41" strokeWidth="1.1" />
        </svg>
      )}

      {motif === 'origami' && (
        <svg viewBox="0 0 180 80" className="w-full max-w-[145px] h-auto" aria-hidden="true">
          <polygon points="90,12 138,40 90,68 42,40" fill="#F0E9F8" stroke="#514064" strokeWidth="1.1" />
          <line x1="90" y1="12" x2="90" y2="68" stroke="#5E478C" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="42" y1="40" x2="138" y2="40" stroke="#8F4A3C" strokeWidth="1" strokeDasharray="3 2" />
          <polygon points="90,12 114,40 90,40" fill="#F6EAF0" stroke="#514064" strokeWidth="0.9" />
        </svg>
      )}
    </div>
  );
}

export function ExploringSection() {
  const cardSurfaces = [
    'glass-ivory',
    'glass-lavender',
    'glass-blush',
    'glass-lavender',
  ];

  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="spread-sage border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker="07 · Currently Exploring"
          title="Active Curiosities."
          headingId="exploring-heading"
          annotation="four open notebooks"
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {EXPLORING_ENTRIES.map((entry, idx) => {
            const surfaceClass = cardSurfaces[idx % cardSurfaces.length];

            return (
              <motion.article
                key={entry.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`${surfaceClass} glass-hover-lift p-5 flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11.5px] uppercase tracking-[0.12em] font-semibold">
                    <span className="text-[#334E41] tabular-nums">0{idx + 1}</span>
                    <span className="glass-pill px-2.5 py-0.5 rounded-full text-[#514064]">
                      {entry.tag}
                    </span>
                  </div>

                  <ExploringMotif motif={entry.motif} />

                  {entry.subEntries ? (
                    <div className="divide-y divide-[#514064]/15">
                      {entry.subEntries.map((sub, subIdx) => (
                        <div
                          key={sub.title}
                          className={subIdx === 0 ? 'pb-2.5' : 'pt-2.5'}
                        >
                          <h3 className="font-serif text-[1.06rem] leading-snug font-semibold text-[#352744]">
                            {sub.title}
                          </h3>
                          <p className="mt-0.5 text-[13px] leading-[1.48] text-[#514064]">
                            {sub.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <h3 className="font-serif text-[1.35rem] leading-snug font-semibold text-[#352744]">
                        {entry.topic}
                      </h3>

                      <p className="text-[14.5px] leading-[1.6] text-[#514064]">
                        {entry.note}
                      </p>
                    </>
                  )}
                </div>

                {entry.linkUrl && (
                  <div className="pt-2.5 border-t border-[#514064]/18">
                    <a
                      href={entry.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#5E478C] hover:text-[#352744] transition-colors"
                    >
                      <span>{entry.linkLabel || 'Explore'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
