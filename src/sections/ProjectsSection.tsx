import {Github, ExternalLink} from 'lucide-react';
import {PROFILE} from '../data/profile';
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            kicker="04 · Projects"
            title="Things I've Built."
            headingId="projects-heading"
            annotation="from machine learning to 3D web"
            subtitle="Applied machine learning, environmental analytics, interactive 3D web experiences, WebAssembly, and sustainability prototypes—documented like journal plates."
          />

          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#514064] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#3F3150] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064]"
          >
            <Github className="w-4 h-4" />
            <span>Explore my GitHub</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        <ProjectGallery projects={PROJECTS} />
      </div>
    </section>
  );
}
