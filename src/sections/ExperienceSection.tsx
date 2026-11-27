import {WORK_EXPERIENCE} from '../data/experience';
import {SectionHeading} from '../components/SectionHeading';
import {Timeline} from '../components/Timeline';

export function ExperienceSection() {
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
          annotation="internships & engineering traineeships"
          subtitle="Industrial engineering traineeship and ongoing web development internship—kept separate from coursework and personal projects."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h3 className="font-serif text-[clamp(1.65rem,2vw,2rem)] font-semibold text-[#352744]">
              Internships &amp; Traineeships
            </h3>
            <p className="mt-3 text-[clamp(1.0625rem,1.15vw,1.15rem)] text-[#514064] leading-[1.75]">
              Web development internship at MyTravWay and project traineeship in
              HPCL&rsquo;s Information Systems Department, kept strictly
              separate and distinct from personal learning builds.
            </p>
          </div>
          <div className="lg:col-span-8">
            <Timeline entries={WORK_EXPERIENCE} />
          </div>
        </div>
      </div>
    </section>
  );
}
