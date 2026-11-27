import {SectionHeading} from '../components/SectionHeading';
import {PersonalGallery} from '../components/PersonalGallery';

export function BeyondCodeSection() {
  return (
    <section
      id="beyond"
      aria-labelledby="beyond-heading"
      className="spread-linen border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          kicker="06 · Beyond Code"
          title="Not Everything Is Code."
          headingId="beyond-heading"
          annotation="the things that make me, me"
          subtitle="The things that make me, me — sixty-four squares, folded sheets of paper, sketchbooks, and quiet evenings at the piano."
        />

        <PersonalGallery />
      </div>
    </section>
  );
}
