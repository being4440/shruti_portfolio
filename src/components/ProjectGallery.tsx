import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, ExternalLink, FileText, Github, X} from 'lucide-react';
import {ProjectEntry} from '../data/projects';

function ProjectVisualPlate({project}: {project: ProjectEntry}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotUrl && !imgFailed) {
    return (
      <img
        src={project.screenshotUrl}
        alt={`${project.title} screenshot`}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col justify-between p-6 bg-gradient-to-br from-[#F5F0E9] via-[#F0E9F8] to-[#F6EAF0] text-[#1E1D24] relative overflow-hidden">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#6E6A75]">
        <span className="font-semibold text-[#514064]">{project.index}</span>
        <span>Architectural Diagram</span>
      </div>

      <div className="my-auto py-3 flex items-center justify-center">
        {project.diagramType === 'bottleneck' && (
          <svg viewBox="0 0 320 140" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <line x1="20" y1="115" x2="300" y2="115" stroke="#9B7A45" strokeWidth="1" />
            <path d="M25 98 Q85 92 135 58 T235 38 T295 26" fill="none" stroke="#3D5A4C" strokeWidth="2.2" />
            <path d="M25 108 Q95 102 150 86 T245 72 T295 66" fill="none" stroke="#B86B5B" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="135" cy="58" r="5" fill="#F6EAF0" stroke="#1E1D24" strokeWidth="1.4" />
            <circle cx="235" cy="38" r="5" fill="#C8B6E2" stroke="#1E1D24" strokeWidth="1.4" />
            <rect x="34" y="22" width="96" height="28" fill="#FFFFFF" stroke="#514064" strokeOpacity="0.25" strokeWidth="1" />
            <text x="82" y="40" textAnchor="middle" fill="#1E1D24" fontSize="11" fontFamily="DM Sans, sans-serif">
              ROC-AUC 0.9636
            </text>
          </svg>
        )}

        {project.diagramType === 'cubesat' && (
          <svg viewBox="0 0 320 140" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <ellipse cx="160" cy="70" rx="126" ry="42" transform="rotate(-12 160 70)" fill="none" stroke="#3D5A4C" strokeWidth="1.2" />
            <ellipse cx="160" cy="70" rx="98" ry="30" transform="rotate(16 160 70)" fill="none" stroke="#9B7A45" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="160" cy="70" r="20" fill="#DDE5DC" stroke="#1E1D24" strokeWidth="1.2" />
            <rect x="256" y="40" width="14" height="14" transform="rotate(18 263 47)" fill="#C8B6E2" stroke="#1E1D24" strokeWidth="1.2" />
            <line x1="242" y1="45" x2="256" y2="47" stroke="#1E1D24" strokeWidth="1.2" />
            <line x1="270" y1="49" x2="284" y2="51" stroke="#1E1D24" strokeWidth="1.2" />
            <circle cx="62" cy="88" r="4" fill="#B86B5B" />
          </svg>
        )}

        {project.diagramType === 'exchange' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <circle cx="56" cy="60" r="24" fill="#DDE5DC" stroke="#1E1D24" strokeWidth="1.1" />
            <circle cx="140" cy="36" r="24" fill="#F6EAF0" stroke="#1E1D24" strokeWidth="1.1" />
            <circle cx="224" cy="72" r="24" fill="#D8D0E8" stroke="#1E1D24" strokeWidth="1.1" />
            <path d="M78 52 L118 40 M162 44 L202 64 M80 65 L200 72" stroke="#3D5A4C" strokeWidth="1.2" strokeDasharray="3 3" />
          </svg>
        )}

        {project.diagramType === 'repair' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="34" y="20" width="212" height="80" fill="#FFFFFF" stroke="#514064" strokeOpacity="0.25" strokeWidth="1.1" />
            <line x1="34" y1="46" x2="246" y2="46" stroke="#EAE3D5" strokeWidth="1" />
            <line x1="34" y1="72" x2="246" y2="72" stroke="#EAE3D5" strokeWidth="1" />
            <circle cx="54" cy="33" r="4.5" fill="#3D5A4C" />
            <circle cx="54" cy="59" r="4.5" fill="#B86B5B" stroke="#1E1D24" strokeWidth="1" />
            <circle cx="54" cy="85" r="4.5" fill="none" stroke="#1E1D24" strokeWidth="1.2" />
            <line x1="72" y1="33" x2="220" y2="33" stroke="#1E1D24" strokeWidth="1.2" />
            <line x1="72" y1="59" x2="195" y2="59" stroke="#4A4752" strokeWidth="1.1" />
            <line x1="72" y1="85" x2="170" y2="85" stroke="#9B7A45" strokeWidth="1.1" />
          </svg>
        )}

        {project.diagramType === 'hanoi' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <line x1="30" y1="98" x2="250" y2="98" stroke="#1E1D24" strokeWidth="1.4" />
            <line x1="75" y1="30" x2="75" y2="98" stroke="#6E6A75" strokeWidth="1.4" />
            <line x1="140" y1="30" x2="140" y2="98" stroke="#6E6A75" strokeWidth="1.4" />
            <line x1="205" y1="30" x2="205" y2="98" stroke="#6E6A75" strokeWidth="1.4" />
            <rect x="46" y="84" width="58" height="12" fill="#3D5A4C" />
            <rect x="53" y="70" width="44" height="12" fill="#9B7A45" />
            <rect x="124" y="84" width="32" height="12" fill="#C8B6E2" stroke="#1E1D24" strokeWidth="0.9" />
            <rect x="195" y="84" width="20" height="12" fill="#F6EAF0" stroke="#1E1D24" strokeWidth="0.9" />
          </svg>
        )}

        {project.diagramType === 'iot' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="112" y="42" width="56" height="58" fill="#DDE5DC" stroke="#1E1D24" strokeWidth="1.2" />
            <line x1="106" y1="42" x2="174" y2="42" stroke="#1E1D24" strokeWidth="1.8" />
            <path d="M122 28 Q140 16 158 28" fill="none" stroke="#3D5A4C" strokeWidth="1.4" />
            <path d="M112 20 Q140 4 168 20" fill="none" stroke="#B86B5B" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="120" y1="74" x2="160" y2="74" stroke="#735BA3" strokeWidth="1.2" strokeDasharray="3 2" />
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-[#6E6A75]">
        <span className="font-serif italic text-sm text-[#1E1D24]">
          {project.subtitle}
        </span>
        <span>Add screenshot in projects.ts</span>
      </div>
    </div>
  );
}

export function ProjectGallery({projects}: {projects: ProjectEntry[]}) {
  const [selected, setSelected] = useState<ProjectEntry | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);
  const secondarySurface = ['card-ivory', 'card-lavender', 'card-blush', 'card-mauve'];

  return (
    <>
      {/* Large Floating Feature Spreads */}
      <div className="mt-12 space-y-16">
        {featured.map((project, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <motion.article
              key={project.id}
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-80px'}}
              transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-7 ${
                  reversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Inspect project details for ${project.title}`}
                  className="group block w-full text-left stationery-card card-ivory elevation-2 stationery-card-lift p-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#735BA3]"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-[4px] border border-[#514064]/15">
                    <ProjectVisualPlate project={project} />
                  </div>
                </button>
              </div>

              <div
                className={`lg:col-span-5 ${
                  reversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div
                  className={`stationery-card ${
                    idx % 2 === 0 ? 'card-lavender' : 'card-blush'
                  } elevation-1 p-7 sm:p-8`}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#4A4752]">
                    <span className="text-[#735BA3] font-semibold tabular-nums">
                      {project.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#514064]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-serif italic text-xl text-[#4A4752]">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-base leading-[1.8] text-[#1E1D24]/90">
                    {project.description}
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed text-[#4A4752]">
                    <strong className="font-semibold text-[#514064]">
                      Contribution:
                    </strong>{' '}
                    {project.contribution}
                  </p>

                  <p className="mt-4 text-sm font-medium tracking-wide text-[#3D5A4C]">
                    {project.stack.join(' · ')}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#514064]/15 flex flex-wrap items-center gap-6 text-sm">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1 font-semibold text-[#735BA3] hover:text-[#1E1D24] transition-colors cursor-pointer"
                    >
                      <span>Open project sheet</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#4A4752] hover:text-[#1E1D24] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#4A4752] hover:text-[#1E1D24] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Floating Stationery Grid of Secondary Works */}
      <div className="mt-16 pt-12 border-t border-[#1E1D24]/15">
        <p className="text-xs uppercase tracking-[0.2em] text-[#514064] font-semibold mb-8">
          Further Engineering Works &amp; Systems Studies
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondary.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`stationery-card ${
                secondarySurface[idx % secondarySurface.length]
              } elevation-2 stationery-card-lift p-5 sm:p-6 flex flex-col justify-between`}
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  aria-label={`Open details for ${project.title}`}
                  className="block w-full text-left aspect-[16/9] overflow-hidden rounded-[4px] border border-[#514064]/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#735BA3]"
                >
                  <ProjectVisualPlate project={project} />
                </button>

                <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.15em] text-[#4A4752]">
                  <span className="text-[#735BA3] font-semibold tabular-nums">
                    {project.index}
                  </span>
                  <span>{project.category}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl sm:text-[1.75rem] font-medium text-[#514064]">
                  {project.title}
                </h3>
                <p className="mt-0.5 font-serif italic text-lg text-[#4A4752]">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-[15px] leading-relaxed text-[#4A4752]">
                  {project.description}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-[#3D5A4C] mb-4">
                  {project.stack.join(' · ')}
                </p>
                <div className="pt-4 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-4 text-sm">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1 font-semibold text-[#735BA3] hover:text-[#1E1D24] transition-colors cursor-pointer"
                  >
                    <span>Project sheet</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-4">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#4A4752] hover:text-[#1E1D24] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Repository</span>
                    </a>
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#4A4752] hover:text-[#1E1D24] transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Sheet Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#1E1D24]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto stationery-card card-ivory elevation-2 p-6 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project sheet"
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center border border-[#514064]/30 text-[#1E1D24] hover:bg-[#F0E9F8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-xs uppercase tracking-[0.18em] text-[#735BA3] font-semibold">
              {selected.index} · {selected.category}
            </div>

            <h3
              id="project-modal-title"
              className="mt-2.5 font-serif text-3xl sm:text-4xl font-medium text-[#514064]"
            >
              {selected.title}
            </h3>
            <p className="mt-1 font-serif italic text-xl text-[#4A4752]">
              {selected.subtitle}
            </p>

            <div className="mt-6 aspect-[16/9] border border-[#514064]/20 overflow-hidden rounded-[4px]">
              <ProjectVisualPlate project={selected} />
            </div>

            <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#1E1D24]">
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1">
                  Overview
                </h4>
                <p>{selected.description}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1">
                  Problem Addressed
                </h4>
                <p className="text-[#4A4752]">{selected.problemAddressed}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1">
                  My Contribution
                </h4>
                <p className="text-[#4A4752]">{selected.contribution}</p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#514064]/15">
              <div className="text-xs uppercase tracking-[0.16em] text-[#6E6A75] mb-1.5">
                Technology Stack
              </div>
              <p className="text-base font-medium text-[#3D5A4C]">
                {selected.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={selected.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#735BA3] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#5E478C] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
              {selected.demoUrl && (
                <a
                  href={selected.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#514064] text-[#1E1D24] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#F0E9F8] transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              {selected.docsUrl && (
                <a
                  href={selected.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#514064]/35 text-[#4A4752] text-xs uppercase tracking-[0.12em] hover:bg-[#FAF7F2] transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Documentation</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
