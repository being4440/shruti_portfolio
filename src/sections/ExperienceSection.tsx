import {motion} from 'motion/react';
import {
  LEADERSHIP_ACTIVITIES,
  PROGRAMS_DEVELOPMENT,
  WORK_EXPERIENCE,
} from '../data/experience';
import {SectionHeading} from '../components/SectionHeading';
import {Timeline} from '../components/Timeline';

export function ExperienceSection() {
  const programCards = ['card-lavender', 'card-ivory', 'card-blush'];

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
          subtitle="Industrial engineering experience kept distinct from structured learning programs and community leadership."
        />

        {/* 1. Primary Work Experience Timeline */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-3xl font-medium text-[#514064]">
              Industrial Traineeship
            </h3>
            <p className="mt-2.5 text-base text-[#4A4752] leading-relaxed">
              Practical software engineering inside an enterprise information
              systems department.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline entries={WORK_EXPERIENCE} />
          </div>
        </div>

        {/* 2. Programs & Professional Development */}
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

        {/* 3. Leadership & Activities */}
        <div className="mt-16 pt-12 border-t border-[#1E1D24]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B86B5B] font-semibold">
              Collaboration &amp; Ownership
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#514064]">
              Leadership &amp; Activities
            </h3>
            <p className="mt-2.5 text-base text-[#4A4752] leading-relaxed">
              Civic community projects, hackathon leadership, council roles, and
              event participation.
            </p>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {LEADERSHIP_ACTIVITIES.map((act, idx) => (
              <div
                key={act.id}
                className={`stationery-card ${
                  idx % 2 === 0 ? 'card-ivory' : 'card-lavender'
                } elevation-1 stationery-card-lift p-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline`}
              >
                <div className="sm:col-span-4">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#735BA3] font-semibold tabular-nums">
                    {act.duration}
                  </span>
                  <p className="mt-1 text-sm text-[#4A4752]">{act.context}</p>
                </div>
                <div className="sm:col-span-8">
                  <h4 className="font-serif text-2xl font-medium text-[#514064]">
                    {act.role}
                  </h4>
                  <p
                    className={`mt-2 text-[15.5px] leading-relaxed ${
                      act.isPlaceholder
                        ? 'italic text-[#6E6A75]'
                        : 'text-[#4A4752]'
                    }`}
                  >
                    {act.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
