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
          annotation="click an envelope to read the letter"
          subtitle="Industrial traineeship and web development internship."
        />

        <div className="mt-10">
          <Timeline entries={WORK_EXPERIENCE} />
        </div>
      </div>
    </section>
  );
}
