import {motion} from 'motion/react';
import {PROGRAMS_DEVELOPMENT, WORK_EXPERIENCE} from '../data/experience';
import {SectionHeading} from '../components/SectionHeading';
import {Timeline} from '../components/Timeline';

export function ExperienceSection() {
  const programCards = ['card-lavender', 'card-ivory', 'card-blush'];

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="spread-sage border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker="03 · Work Experience"
          title="Where I've Worked."
          headingId="experience-heading"
          annotation="internships, programs & initiative"
          subtitle="Industrial engineering internships kept distinct from structured learning programs."
        />

        {/* 1. Primary Work Experience Timeline */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-[clamp(1.65rem,2vw,2rem)] font-semibold text-[#352744]">
              Internships &amp; Traineeships
            </h3>
            <p className="mt-3 text-[clamp(1.0625rem,1.15vw,1.15rem)] text-[#514064] leading-[1.75]">
              Ongoing web development internship at MyTravWay (with TravWay 360)
              and completed industrial project traineeship in HPCL&rsquo;s
              Information Systems Department (with Aura).
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline entries={WORK_EXPERIENCE} />
          </div>
        </div>

        {/* 2. Programs & Professional Development */}
        <div className="mt-16 pt-12 border-t border-[#352744]/20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#334E41] font-semibold">
              Structured Learning
            </p>
            <h3 className="mt-2 font-serif text-[clamp(1.65rem,2vw,2rem)] font-semibold text-[#352744]">
              Programs &amp; Professional Development
            </h3>
            <p className="mt-3 text-[clamp(1.0625rem,1.15vw,1.15rem)] text-[#514064] leading-[1.75]">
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
                } elevation-1 stationery-card-lift p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#5E478C] font-semibold">
                    <span>{prog.organisation}</span>
                    <span className="tabular-nums text-[#514064]">
                      {prog.duration}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-serif text-[clamp(1.5rem,1.75vw,1.75rem)] font-semibold text-[#352744]">
                    {prog.title}
                  </h4>
                  <p className="mt-2.5 text-[clamp(1rem,1.08vw,1.125rem)] leading-[1.75] text-[#352744]">
                    {prog.description}
                  </p>
                </div>
                <p className="mt-4 pt-3.5 border-t border-[#514064]/20 text-[14px] font-medium text-[#334E41]">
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
