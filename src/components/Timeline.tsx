import {useState} from 'react';
import {motion} from 'motion/react';
import {ChevronDown, ChevronUp, ExternalLink, Github} from 'lucide-react';
import {WorkExperienceEntry} from '../data/experience';

interface TimelineProps {
  entries: WorkExperienceEntry[];
}

export function Timeline({entries}: TimelineProps) {
  const [expandedProjectIds, setExpandedProjectIds] = useState<
    Record<string, boolean>
  >({});

  const toggleProject = (id: string) => {
    setExpandedProjectIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <div className="relative pl-7 sm:pl-10 border-l border-[#514064]/35">
      <div className="space-y-8">
        {entries.map((entry, idx) => {
          const isProjectExpanded = Boolean(expandedProjectIds[entry.id]);
          const rp = entry.relatedProject;

          return (
            <motion.article
              key={entry.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-70px'}}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative stationery-card card-ivory elevation-2 p-6 sm:p-8"
            >
              {/* Left timeline diamond marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[33.5px] sm:-left-[45.5px] top-8 w-2.5 h-2.5 rotate-45 border border-[#514064] ${
                  entry.statusBadge === 'Ongoing'
                    ? 'bg-[#334E41]'
                    : 'bg-[#D6C8E8]'
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#5E478C] font-semibold tabular-nums">
                    {entry.duration}
                  </span>
                  {entry.statusBadge && (
                    <span
                      className={`px-2.5 py-0.5 rounded-[3px] text-[13px] uppercase tracking-[0.1em] font-semibold border ${
                        entry.statusBadge === 'Ongoing'
                          ? 'bg-[#EDF1EC] text-[#334E41] border-[#334E41]/35'
                          : 'bg-[#F0E9F8] text-[#514064] border-[#514064]/25'
                      }`}
                    >
                      {entry.statusBadge}
                    </span>
                  )}
                </div>
                <span className="text-[14px] font-medium text-[#514064]">
                  {entry.location}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-[clamp(1.65rem,2vw,1.95rem)] font-semibold text-[#352744]">
                {entry.role}
              </h3>
              <p className="mt-1 text-[clamp(1rem,1.15vw,1.125rem)] font-medium text-[#514064]">
                {entry.organisation}
                {entry.department ? ` · ${entry.department}` : ''}
              </p>

              <p className="mt-3.5 text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.78] text-[#352744] max-w-2xl">
                {entry.description}
              </p>

              <div className="mt-5">
                <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-[#514064] font-semibold mb-2.5">
                  {entry.responsibilitiesHeading}
                </p>
                <ul className="space-y-2 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.7] text-[#352744]">
                  {entry.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-3 w-2 h-[1px] bg-[#514064] shrink-0"
                      />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Linked Related Technical Project (TravWay 360 for MyTravWay, Aura for HPCL) */}
              {rp && (
                <div className="mt-7 stationery-card card-lavender elevation-1 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-[14px] uppercase tracking-[0.12em]">
                    <span className="text-[#514064] font-semibold">
                      {entry.relatedProjectHeading || rp.category}
                    </span>
                  </div>

                  <h4 className="mt-2 font-serif text-[clamp(1.5rem,1.85vw,1.875rem)] font-semibold text-[#352744]">
                    {rp.title}
                  </h4>

                  <p className="mt-2.5 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.75] text-[#352744]">
                    {rp.summary}
                  </p>

                  {rp.accuracyNote && (
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#72627F] italic">
                      {rp.accuracyNote}
                    </p>
                  )}

                  <p className="mt-3 text-[14px] font-medium text-[#334E41]">
                    {rp.technologies.join(' · ')}
                  </p>

                  {isProjectExpanded && (
                    <div className="mt-4 pt-4 border-t border-[#514064]/20 space-y-3 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.72] text-[#352744]">
                      <p>{rp.fullDescription}</p>
                      <div>
                        <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#514064] font-semibold mb-2">
                          Documented Features
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5">
                          {rp.functionality.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-3 w-2 h-[1px] bg-[#5E478C] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-[#514064]/20 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={rp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] border border-[#514064] bg-[#FAF7F2] text-[15px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#352744]"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repository</span>
                      </a>

                      {rp.demoUrl && (
                        <a
                          href={rp.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#5E478C] text-white text-[15px] font-medium hover:bg-[#514064] transition-colors focus-visible:outline-2 focus-visible:outline-[#352744]"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isProjectExpanded}
                      onClick={() => toggleProject(entry.id)}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#5E478C] hover:text-[#352744] transition-colors cursor-pointer px-2 py-1 focus-visible:outline-2 focus-visible:outline-[#514064]"
                    >
                      <span>
                        {isProjectExpanded ? 'Hide Project' : 'View Project'}
                      </span>
                      {isProjectExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              <p className="mt-5 pt-3.5 border-t border-[#514064]/20 text-[14px] font-medium tracking-wide text-[#514064]">
                {entry.technologies.join(' · ')}
              </p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
