import {motion} from 'motion/react';
import {ExternalLink} from 'lucide-react';
import {WorkExperienceEntry} from '../data/experience';

interface TimelineProps {
  entries: WorkExperienceEntry[];
}

export function Timeline({entries}: TimelineProps) {
  return (
    <div className="relative pl-7 sm:pl-10 border-l border-[#514064]/35">
      <div className="space-y-8">
        {entries.map((entry, idx) => (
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
            className="relative stationery-card card-ivory elevation-2 stationery-card-lift p-6 sm:p-8"
          >
            {/* Left timeline diamond marker */}
            <span
              aria-hidden="true"
              className="absolute -left-[33.5px] sm:-left-[45.5px] top-8 w-2.5 h-2.5 rotate-45 bg-[#D6C8E8] border border-[#514064]"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-xs uppercase tracking-[0.16em] text-[#735BA3] font-semibold tabular-nums">
                {entry.duration}
              </span>
              <span className="text-sm text-[#4A4752]">{entry.location}</span>
            </div>

            <h3 className="mt-2 font-serif text-3xl font-medium text-[#514064]">
              {entry.role}
            </h3>
            <p className="mt-1 text-base font-medium text-[#1E1D24]">
              {entry.organisation}
            </p>

            {entry.projectTitle && (
              <p className="mt-2.5 font-serif italic text-xl text-[#B86B5B]">
                Project: {entry.projectTitle}
              </p>
            )}

            <p className="mt-3 text-base leading-[1.8] text-[#4A4752] max-w-2xl">
              {entry.description}
            </p>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#514064] font-semibold mb-2">
                Responsibilities
              </p>
              <ul className="space-y-2 text-[15px] leading-relaxed text-[#4A4752]">
                {entry.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-2 h-[1px] bg-[#514064] shrink-0"
                    />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {entry.outcomes.length > 0 && (
              <div className="mt-5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#514064] font-semibold mb-1.5">
                  Outcome
                </p>
                {entry.outcomes.map((out) => (
                  <p key={out} className="text-[15px] leading-relaxed text-[#1E1D24]">
                    {out}
                  </p>
                ))}
              </div>
            )}

            <p className="mt-5 pt-3.5 border-t border-[#514064]/15 text-sm font-medium tracking-wide text-[#514064]">
              {entry.technologies.join(' · ')}
            </p>

            {entry.relatedMediaUrl ? (
              <a
                href={entry.relatedMediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm text-[#735BA3] hover:text-[#1E1D24] underline underline-offset-4"
              >
                <span>{entry.relatedMediaLabel || 'Related Document'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : entry.relatedMediaLabel ? (
              <p className="mt-2 text-xs italic text-[#6E6A75]">
                {entry.relatedMediaLabel}
              </p>
            ) : null}
          </motion.article>
        ))}
      </div>
    </div>
  );
}
