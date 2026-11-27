import {PROJECTS} from '../data/projects';
import {SectionHeading} from '../components/SectionHeading';
import {ProjectGallery} from '../components/ProjectGallery';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="spread-cream border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          kicker="04 · Projects"
          title="Things I've Built."
          headingId="projects-heading"
          annotation="from machine learning to WebAssembly"
          subtitle="Applied machine learning, backend engineering, CubeSat learning concepts, and civic prototypes—documented like journal plates."
        />

        <ProjectGallery projects={PROJECTS} />
      </div>
    </section>
  );
}
