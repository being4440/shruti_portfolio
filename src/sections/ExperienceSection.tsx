import {useState} from 'react';
import {motion} from 'motion/react';
import {ChevronDown, ChevronUp, ExternalLink, Github} from 'lucide-react';
import {
  ASSOCIATED_WORK_PORTFOLIO,
  PROGRAMS_DEVELOPMENT,
  WORK_EXPERIENCE,
} from '../data/experience';
import {SectionHeading} from '../components/SectionHeading';
import {Timeline} from '../components/Timeline';

export function ExperienceSection() {
  const programCards = ['card-lavender', 'card-ivory', 'card-blush'];
  const [expandedAssoc, setExpandedAssoc] = useState<Record<string, boolean>>(
    {},
  );

  const toggleAssoc = (id: string) => {
    setExpandedAssoc((prev) => ({...prev, [id]: !prev[id]}));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="spread-sage border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          kicker="03 · Work Experience"
          title="Where I've Worked."
          headingId="experience-heading"
          annotation="internships, programs & initiative"
          subtitle="Industrial engineering experience kept distinct from associated portfolio works and structured learning programs."
        />

        {/* 1. Primary Work Experience Timeline (MyTravWay Ongoing + HPCL Completed) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-3xl font-medium text-[#514064]">
              Internships &amp; Traineeships
            </h3>
            <p className="mt-2.5 text-base text-[#4A4752] leading-relaxed">
              Ongoing web development internship at MyTravWay (with TravWay 360)
              and completed industrial project traineeship in HPCL&rsquo;s
              Information Systems Department (with Aura).
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline entries={WORK_EXPERIENCE} />
          </div>
        </div>

        {/* 2. MyTravWay-Associated Work Portfolio Area (Independent Software Project) */}
        <div className="mt-16 pt-12 border-t border-[#1E1D24]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#735BA3] font-semibold">
              Associated Portfolio Area
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#514064]">
              MyTravWay Work Portfolio Context
            </h3>
            <p className="mt-2.5 text-base text-[#4A4752] leading-relaxed">
              Independent database and software systems work grouped alongside
              the MyTravWay work portfolio area, with original project scope
              explicitly preserved.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {ASSOCIATED_WORK_PORTFOLIO.map((proj) => {
              const isExpanded = Boolean(expandedAssoc[proj.id]);
              return (
                <motion.article
                  key={proj.id}
                  initial={{opacity: 0, y: 10}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, margin: '-50px'}}
                  transition={{duration: 0.45, ease: [0.22, 1, 0.36, 1]}}
                  className="stationery-card card-blush elevation-2 stationery-card-lift p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.16em]">
                    <span className="text-[#514064] font-semibold">
                      {proj.category}
                    </span>
                    <span className="text-[#735BA3] font-medium">
                      Independent Project
                    </span>
                  </div>

                  <h4 className="mt-2.5 font-serif text-3xl font-medium text-[#514064]">
                    {proj.title}
                  </h4>

                  <p className="mt-2 text-xs leading-relaxed text-[#6E6A75] italic">
                    {proj.clarificationNote}
                  </p>

                  <p className="mt-3.5 text-base leading-[1.8] text-[#1E1D24]/90">
                    {proj.summary}
                  </p>

                  <p className="mt-4 text-sm font-medium text-[#3D5A4C]">
                    {proj.technologies.join(' · ')}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-[#514064]/15 space-y-3 text-[15px] leading-relaxed text-[#4A4752]">
                      <p>{proj.fullDescription}</p>
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-[#514064] font-semibold mb-1.5">
                          Documented Functionality
                        </p>
                        <ul className="space-y-1.5">
                          {proj.functionality.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2.5 w-2 h-[1px] bg-[#735BA3] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 pt-4 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-[#514064]/35 bg-[#FAF7F2]/80 text-xs font-medium uppercase tracking-[0.1em] text-[#514064] hover:bg-[#514064] hover:text-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub Repository</span>
                      </a>

                      {proj.demoUrl && (
                        <a
                          href={proj.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#735BA3] text-white text-xs font-medium uppercase tracking-[0.1em] hover:bg-[#514064] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleAssoc(proj.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#735BA3] hover:text-[#514064] transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Project' : 'View Project'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* 3. Programs & Professional Development */}
        <div className="mt-16 pt-12 border-t border-[#1E1D24]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#3D5A4C] font-semibold">
              Structured Learning
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#514064]">
              Programs &amp; Professional Development
            </h3>
            <p className="mt-2.5 text-base text-[#4A4752] leading-relaxed">
              Space technology cohorts, computer science foundations, and
              language coursework.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROGRAMS_DEVELOPMENT.map((prog, idx) => (
              <motion.article
                key={prog.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`stationery-card ${
                  programCards[idx % programCards.length]
                } elevation-1 stationery-card-lift p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.15em] text-[#735BA3] font-semibold">
                    <span>{prog.organisation}</span>
                    <span className="tabular-nums text-[#6E6A75]">
                      {prog.duration}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-serif text-2xl font-medium text-[#514064]">
                    {prog.title}
                  </h4>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4A4752]">
                    {prog.description}
                  </p>
                </div>
                <p className="mt-4 pt-3.5 border-t border-[#514064]/15 text-sm font-medium text-[#3D5A4C]">
                  {prog.focusAreas.join(' · ')}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
