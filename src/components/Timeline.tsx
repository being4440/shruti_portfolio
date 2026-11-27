import {motion} from 'motion/react';
import {ExternalLink, Github} from 'lucide-react';
import {WorkExperienceEntry} from '../data/experience';

interface TimelineProps {
  entries: WorkExperienceEntry[];
}

export function Timeline({entries}: TimelineProps) {
  return (
    <div className="relative pl-7 sm:pl-10 border-l border-[#514064]/35">
      <div className="space-y-8">
        {entries.map((entry, idx) => {
          const refLinks = entry.projectReferenceLinks;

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

              {(entry.projectReferenceNote || refLinks) && (
                <div className="mt-6 pt-4 border-t border-[#514064]/20 flex flex-wrap items-center justify-between gap-3">
                  {entry.projectReferenceNote && (
                    <p className="text-[14.5px] italic text-[#514064]">
                      {entry.projectReferenceNote}
                    </p>
                  )}
                  {refLinks && (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={refLinks.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] border border-[#514064] bg-[#FAF7F2] text-[14px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>{refLinks.label} GitHub</span>
                      </a>
                      {refLinks.demoUrl && (
                        <a
                          href={refLinks.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#5E478C] text-white text-[14px] font-medium hover:bg-[#514064] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}

              <p className="mt-4 pt-3.5 border-t border-[#514064]/20 text-[14px] font-medium tracking-wide text-[#514064]">
                {entry.technologies.join(' · ')}
              </p>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
