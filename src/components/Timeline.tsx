import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronDown, ExternalLink, Github, Mail, MailOpen} from 'lucide-react';
import {WorkExperienceEntry} from '../data/experience';

interface TimelineProps {
  entries: WorkExperienceEntry[];
}

export function Timeline({entries}: TimelineProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (entries[0]) initial[entries[0].id] = true;
    return initial;
  });

  const toggleEnvelope = (id: string) => {
    setOpenIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="relative pt-8">
      {/* Horizontal archival twine line from which envelopes hang */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-3 left-6 right-6 h-[1.5px] bg-gradient-to-r from-[#514064]/20 via-[#514064]/55 to-[#514064]/20"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        {entries.map((entry, idx) => {
          const isOpen = Boolean(openIds[entry.id]);
          const refLinks = entry.projectReferenceLinks;
          const isOngoing = entry.statusBadge === 'Ongoing';
          const tiltClass =
            idx % 2 === 0
              ? 'md:-rotate-[0.6deg] hover:rotate-0'
              : 'md:rotate-[0.6deg] hover:rotate-0';

          return (
            <motion.article
              key={entry.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`relative transition-transform duration-300 ${
                isOpen ? 'rotate-0' : tiltClass
              }`}
            >
              {/* Hanging thread & brass/plum pin mount */}
              <div
                aria-hidden="true"
                className="hidden md:flex flex-col items-center -mt-6 mb-1"
              >
                <span className="w-3 h-3 rounded-full bg-[#514064] border-2 border-[#FAF7F2] shadow-sm z-10" />
                <span className="w-[1.5px] h-5 bg-[#514064]/45" />
              </div>

              {/* Hanging Envelope Container */}
              <div
                className="relative stationery-card card-lavender elevation-2 overflow-visible"
                style={{perspective: '1100px'}}
              >
                {/* Triangular Paper Flap (hinges open in 3D when envelope is opened) */}
                <div
                  aria-hidden="true"
                  className="relative h-14 overflow-hidden rounded-t-[6px] pointer-events-none"
                >
                  <motion.div
                    initial={false}
                    animate={{
                      rotateX: isOpen ? -165 : 0,
                      opacity: isOpen ? 0.55 : 1,
                    }}
                    transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
                    style={{
                      transformOrigin: 'top center',
                      transformStyle: 'preserve-3d',
                    }}
                    className="w-full h-full"
                  >
                    <svg
                      viewBox="0 0 400 56"
                      preserveAspectRatio="none"
                      className="w-full h-full block"
                    >
                      <polygon
                        className="timeline-envelope-flap"
                        points="0,0 400,0 200,52"
                        fill={isOngoing ? '#E9DFF5' : '#F6EAF0'}
                        stroke="#514064"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* Envelope Front Header & Interactive Seal */}
                <button
                  type="button"
                  onClick={() => toggleEnvelope(entry.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-6 sm:px-7 pb-5 -mt-4 relative z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#352744]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-[3px] text-[12px] uppercase tracking-[0.12em] font-semibold border ${
                          isOngoing
                            ? 'bg-[#EDF1EC] text-[#334E41] border-[#334E41]/35'
                            : 'bg-[#FAF7F2] text-[#514064] border-[#514064]/25'
                        }`}
                      >
                        {entry.statusBadge}
                      </span>
                      <span className="text-[12.5px] uppercase tracking-[0.12em] text-[#5E478C] font-semibold tabular-nums">
                        {entry.duration}
                      </span>
                    </div>

                    {/* Wax / Paper Seal Stamp */}
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11.5px] uppercase tracking-[0.12em] font-semibold border transition-colors ${
                        isOpen
                          ? 'bg-[#514064] text-[#FAF7F2] border-[#514064]'
                          : 'bg-[#F5F0E9] text-[#514064] border-[#514064]/35 hover:bg-[#5E478C] hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <MailOpen className="w-3.5 h-3.5" />
                      ) : (
                        <Mail className="w-3.5 h-3.5" />
                      )}
                      <span>{entry.sealCode}</span>
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-[clamp(1.5rem,1.9vw,1.85rem)] leading-tight font-semibold text-[#352744]">
                        {entry.role}
                      </h3>
                      <p className="mt-1 text-[clamp(0.95rem,1.08vw,1.0625rem)] font-medium text-[#514064]">
                        {entry.organisation}
                        {entry.department ? ` · ${entry.department}` : ''}
                      </p>
                      <p className="mt-0.5 text-[13.5px] text-[#72627F]">
                        {entry.location}
                      </p>
                    </div>

                    <span className="mt-1 inline-flex items-center gap-1 text-[13px] font-semibold text-[#5E478C] shrink-0">
                      <span>{isOpen ? 'Seal' : 'Open'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {/* Sliding Stationery Letter Inside the Envelope */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{height: 0, opacity: 0}}
                      animate={{height: 'auto', opacity: 1}}
                      exit={{height: 0, opacity: 0}}
                      transition={{duration: 0.36, ease: [0.22, 1, 0.36, 1]}}
                      className="overflow-hidden px-3 sm:px-4 pb-4"
                    >
                      <div className="stationery-card card-ivory elevation-1 p-5 sm:p-6 space-y-4 border border-[#514064]/18">
                        <ul className="space-y-2 text-[clamp(0.95rem,1.05vw,1.03rem)] leading-[1.65] text-[#352744]">
                          {entry.responsibilities.map((resp) => (
                            <li key={resp} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 w-2 h-[1px] bg-[#5E478C] shrink-0"
                              />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="pt-3 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-1.5">
                            {entry.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2.5 py-1 rounded-[3px] bg-[#F0E9F8]/80 border border-[#514064]/20 text-[12.5px] font-medium text-[#352744]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {refLinks && (
                            <div className="flex flex-wrap items-center gap-2">
                              <a
                                href={refLinks.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#514064]/45 bg-[#FAF7F2] text-[13px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>{refLinks.label}</span>
                              </a>
                              {refLinks.demoUrl && (
                                <a
                                  href={refLinks.demoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#5E478C] text-white text-[13px] font-medium hover:bg-[#514064] transition-colors"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>Live</span>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
