import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Lock,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import {ProjectEntry} from '../data/projects';

function ProjectVisualPlate({project}: {project: ProjectEntry}) {
  const isExpressive = Boolean(project.expressive);

  return (
    <div
      className={`w-full h-full flex flex-col justify-between p-6 text-[#1E1D24] relative overflow-hidden ${
        isExpressive
          ? 'bg-gradient-to-br from-[#F7E8D8] via-[#F2E4F4] to-[#E6D8F2]'
          : 'bg-gradient-to-br from-[#F5F0E9] via-[#F0E9F8] to-[#F6EAF0]'
      }`}
    >
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#6E6A75]">
        <span className="font-semibold text-[#514064]">{project.index}</span>
        <span>{isExpressive ? '3D Creative Study' : 'Technical Schematic'}</span>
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

        {project.diagramType === 'drought' && (
          <svg viewBox="0 0 320 140" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            <line x1="24" y1="116" x2="296" y2="116" stroke="#514064" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="24" y1="88" x2="296" y2="88" stroke="#B86B5B" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="24" y1="64" x2="296" y2="64" stroke="#9B7A45" strokeWidth="1" strokeDasharray="4 3" />
            <line x1="24" y1="40" x2="296" y2="40" stroke="#3D5A4C" strokeWidth="1" strokeDasharray="4 3" />
            {[54, 48, 42, 50, 62, 92, 102, 86, 70, 58, 46, 36].map((h, i) => (
              <rect
                key={i}
                x={34 + i * 21}
                y={116 - h * 0.78}
                width="12"
                height={h * 0.78}
                rx="1.5"
                fill={i >= 5 && i <= 8 ? '#735BA3' : '#C8B6E2'}
                fillOpacity={i >= 5 && i <= 8 ? 0.85 : 0.7}
              />
            ))}
            <text x="294" y="84" textAnchor="end" fill="#B86B5B" fontSize="9" fontFamily="DM Sans, sans-serif">
              P20 Extreme
            </text>
            <text x="294" y="36" textAnchor="end" fill="#3D5A4C" fontSize="9" fontFamily="DM Sans, sans-serif">
              P60 Mild
            </text>
          </svg>
        )}

        {project.diagramType === 'travway' && (
          <svg viewBox="0 0 320 140" className="w-full max-w-[300px] h-auto" aria-hidden="true">
            {/* 360 spherical panorama grid */}
            <circle cx="160" cy="70" r="54" fill="#FAF7F2" fillOpacity="0.65" stroke="#514064" strokeWidth="1.2" />
            <ellipse cx="160" cy="70" rx="54" ry="18" fill="none" stroke="#735BA3" strokeWidth="1.1" />
            <ellipse cx="160" cy="70" rx="22" ry="54" fill="none" stroke="#3D5A4C" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M114 82 Q142 54 166 72 T206 60" fill="none" stroke="#3D5A4C" strokeWidth="1.5" />
            {/* Hotspot beacons */}
            <circle cx="136" cy="58" r="7" fill="#D8D0E8" fillOpacity="0.6" />
            <circle cx="136" cy="58" r="3.2" fill="#514064" />
            <circle cx="188" cy="64" r="7" fill="#F6EAF0" fillOpacity="0.8" />
            <circle cx="188" cy="64" r="3.2" fill="#B86B5B" />
            <text x="160" y="135" textAnchor="middle" fill="#514064" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              360° Sphere · Hotspots · 2D Fallback
            </text>
          </svg>
        )}

        {project.diagramType === 'kaleidoscope' && (
          <svg viewBox="0 0 280 136" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <circle cx="140" cy="68" r="56" fill="#FAF7F2" fillOpacity="0.5" stroke="#9B7A45" strokeOpacity="0.45" strokeWidth="1" />
            {Array.from({length: 12}).map((_, i) => {
              const angle = i * 30;
              const fills = ['#D68A45', '#C8B6E2', '#E7C5D3', '#9B7A45'];
              const fill = fills[i % fills.length];
              return (
                <polygon
                  key={i}
                  points="140,68 128,22 152,22"
                  fill={fill}
                  fillOpacity="0.58"
                  stroke="#514064"
                  strokeOpacity="0.45"
                  strokeWidth="0.7"
                  transform={`rotate(${angle} 140 68)`}
                />
              );
            })}
            <circle cx="140" cy="68" r="10" fill="#FFFDF9" stroke="#514064" strokeWidth="1.1" />
          </svg>
        )}

        {project.diagramType === 'prism' && (
          <svg viewBox="0 0 280 130" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            {/* Hexagonal prism facets */}
            <polygon
              points="140,18 182,42 182,88 140,112 98,88 98,42"
              fill="#F0E9F8"
              fillOpacity="0.75"
              stroke="#9B7A45"
              strokeWidth="1.5"
            />
            <polygon points="140,18 182,42 140,65" fill="#F6EAF0" fillOpacity="0.85" stroke="#9B7A45" strokeWidth="0.9" />
            <polygon points="140,18 98,42 140,65" fill="#FFFDF9" fillOpacity="0.8" stroke="#9B7A45" strokeWidth="0.9" />
            <line x1="140" y1="65" x2="140" y2="112" stroke="#9B7A45" strokeWidth="0.9" />
            {/* Shatter particle dispersion */}
            <polygon points="204,34 214,30 210,40" fill="#E7C5D3" stroke="#514064" strokeWidth="0.6" />
            <polygon points="218,74 226,78 216,83" fill="#C8B6E2" stroke="#514064" strokeWidth="0.6" />
            <circle cx="72" cy="48" r="2.5" fill="#9B7A45" />
            <circle cx="64" cy="84" r="3" fill="#B86B5B" fillOpacity="0.75" />
            <circle cx="222" cy="54" r="2.2" fill="#735BA3" />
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
        <span className="inline-flex items-center gap-1 text-[#514064] font-medium">
          <Maximize2 className="w-3 h-3" />
          <span>Expand sheet</span>
        </span>
      </div>
    </div>
  );
}

function ProjectActionLinks({project}: {project: ProjectEntry}) {
  if (
    project.privateStatusLabel &&
    !project.githubUrl &&
    !project.demoUrl &&
    !project.videoUrl
  ) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#514064]/20 bg-[#FAF7F2]/75 text-xs font-medium text-[#6E6A75]">
        <Lock className="w-3.5 h-3.5 text-[#735BA3] shrink-0" />
        <span>{project.privateStatusLabel}</span>
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] border border-[#514064]/35 bg-[#FAF7F2]/80 text-xs font-medium uppercase tracking-[0.1em] text-[#514064] hover:bg-[#514064] hover:text-white transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          <span>
            {project.githubLabel === 'GitHub Profile'
              ? 'GitHub Profile'
              : 'GitHub Repository'}
          </span>
        </a>
      )}

      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#735BA3] text-white text-xs font-medium uppercase tracking-[0.1em] hover:bg-[#514064] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Live Demo</span>
        </a>
      )}

      {project.videoUrl && (
        <a
          href={project.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] border border-[#3D5A4C]/40 bg-[#EDF1EC]/90 text-xs font-medium uppercase tracking-[0.1em] text-[#3D5A4C] hover:bg-[#3D5A4C] hover:text-white transition-colors"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Watch Demo</span>
        </a>
      )}
    </div>
  );
}

export function ProjectGallery({projects}: {projects: ProjectEntry[]}) {
  const [selected, setSelected] = useState<ProjectEntry | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);
  const secondarySurface = ['card-ivory', 'card-lavender', 'card-blush', 'card-mauve'];

  return (
    <>
      {/* Large Floating Feature Spreads */}
      <div className="mt-12 space-y-16">
        {featured.map((project, idx) => {
          const reversed = idx % 2 === 1;
          const isExpanded = Boolean(expandedIds[project.id]);
          const featureCardSurface =
            idx % 3 === 0
              ? 'card-lavender'
              : idx % 3 === 1
                ? 'card-blush'
                : 'card-ivory';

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
                  className={`stationery-card ${featureCardSurface} elevation-1 p-7 sm:p-8`}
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
                  {project.developed && (
                    <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-[#735BA3] font-medium">
                      Developed: {project.developed}
                    </p>
                  )}

                  <p className="mt-4 text-base leading-[1.8] text-[#1E1D24]/90">
                    {project.description}
                  </p>

                  {project.evidenceNote && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#3D5A4C] font-medium">
                      {project.evidenceNote}
                    </p>
                  )}

                  {project.accuracyNote && (
                    <p className="mt-2.5 text-xs leading-relaxed text-[#6E6A75] italic">
                      {project.accuracyNote}
                    </p>
                  )}

                  <p className="mt-4 text-sm font-medium tracking-wide text-[#3D5A4C]">
                    {project.stack.join(' · ')}
                  </p>

                  {/* Expandable Inline Full View */}
                  {isExpanded && (
                    <div className="mt-5 pt-4 border-t border-[#514064]/15 space-y-3 text-[15px] leading-relaxed text-[#4A4752]">
                      <p>{project.fullDescription}</p>
                      <p>
                        <strong className="font-semibold text-[#514064]">
                          Contribution:{' '}
                        </strong>
                        {project.contribution}
                      </p>
                      {project.documentedFeatures &&
                        project.documentedFeatures.length > 0 && (
                          <ul className="space-y-1.5 pt-1">
                            {project.documentedFeatures.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2.5 w-2 h-[1px] bg-[#735BA3] shrink-0"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                    </div>
                  )}

                  <div className="mt-6 pt-4 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-4">
                    <ProjectActionLinks project={project} />

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(project.id)}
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
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Floating Stationery Grid of Secondary & Creative Works */}
      <div className="mt-16 pt-12 border-t border-[#1E1D24]/15">
        <p className="text-xs uppercase tracking-[0.2em] text-[#514064] font-semibold mb-8">
          Creative 3D Web, Systems &amp; Sustainability Works
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {secondary.map((project, idx) => {
            const isExpanded = Boolean(expandedIds[project.id]);
            const isExpressive = Boolean(project.expressive);
            const surfaceClass = isExpressive
              ? 'card-blush border-[#9B7A45]/35'
              : secondarySurface[idx % secondarySurface.length];

            return (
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
                className={`stationery-card ${surfaceClass} elevation-2 stationery-card-lift p-5 sm:p-6 flex flex-col justify-between ${
                  isExpressive ? 'ring-1 ring-[#D68A45]/25' : ''
                }`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Open details for ${project.title}`}
                    className={`block w-full text-left aspect-[16/9] overflow-hidden rounded-[4px] border cursor-pointer focus-visible:outline-2 focus-visible:outline-[#735BA3] ${
                      isExpressive
                        ? 'border-[#9B7A45]/35'
                        : 'border-[#514064]/15'
                    }`}
                  >
                    <ProjectVisualPlate project={project} />
                  </button>

                  <div className="mt-5 flex items-center justify-between gap-2 text-xs uppercase tracking-[0.15em] text-[#4A4752]">
                    <span className="text-[#735BA3] font-semibold tabular-nums shrink-0">
                      {project.index}
                    </span>
                    <span className="text-right">{project.category}</span>
                  </div>

                  <h3 className="mt-2 font-serif text-2xl sm:text-[1.75rem] font-medium text-[#514064]">
                    {project.title}
                  </h3>
                  <p
                    className={`mt-0.5 font-serif italic text-lg ${
                      isExpressive ? 'text-[#9B7A45]' : 'text-[#4A4752]'
                    }`}
                  >
                    {project.subtitle}
                  </p>
                  {project.developed && (
                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#735BA3] font-medium">
                      {project.developed}
                    </p>
                  )}

                  <p className="mt-3 text-[15px] leading-relaxed text-[#4A4752]">
                    {project.description}
                  </p>

                  {project.evidenceNote && (
                    <p className="mt-2 text-xs leading-relaxed text-[#3D5A4C] font-medium">
                      {project.evidenceNote}
                    </p>
                  )}

                  {project.accuracyNote && (
                    <p className="mt-2 text-xs leading-relaxed text-[#6E6A75] italic">
                      {project.accuracyNote}
                    </p>
                  )}

                  {isExpanded && (
                    <div className="mt-4 pt-3.5 border-t border-[#514064]/15 space-y-2.5 text-sm leading-relaxed text-[#4A4752]">
                      <p>{project.fullDescription}</p>
                      <p>
                        <strong className="font-semibold text-[#514064]">
                          Implementation:{' '}
                        </strong>
                        {project.contribution}
                      </p>
                      {project.documentedFeatures &&
                        project.documentedFeatures.length > 0 && (
                          <ul className="space-y-1 pt-0.5">
                            {project.documentedFeatures.map((feat) => (
                              <li key={feat} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 w-2 h-[1px] bg-[#735BA3] shrink-0"
                                />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  <p className="text-sm font-medium text-[#3D5A4C] mb-4">
                    {project.stack.join(' · ')}
                  </p>
                  <div className="pt-4 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-3">
                    <ProjectActionLinks project={project} />

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(project.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.1em] text-[#735BA3] hover:text-[#514064] transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Project' : 'View Project'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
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
            {selected.developed && (
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#735BA3] font-medium">
                Developed: {selected.developed}
              </p>
            )}

            <div className="mt-6 aspect-[16/9] border border-[#514064]/20 overflow-hidden rounded-[4px]">
              <ProjectVisualPlate project={selected} />
            </div>

            <div className="mt-6 space-y-5 text-base leading-[1.8] text-[#1E1D24]">
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1">
                  Overview
                </h4>
                <p>{selected.fullDescription}</p>
              </div>
              {selected.evidenceNote && (
                <div className="p-3.5 rounded-[4px] bg-[#EDF1EC] border border-[#3D5A4C]/25 text-sm text-[#3D5A4C] font-medium">
                  {selected.evidenceNote}
                </div>
              )}
              {selected.accuracyNote && (
                <div className="p-3.5 rounded-[4px] bg-[#F0E9F8]/70 border border-[#514064]/15 text-sm text-[#4A4752] italic">
                  {selected.accuracyNote}
                </div>
              )}
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1">
                  Focus &amp; Problem Addressed
                </h4>
                <p className="text-[#4A4752]">{selected.problemAddressed}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1">
                  Implementation
                </h4>
                <p className="text-[#4A4752]">{selected.contribution}</p>
              </div>
              {selected.documentedFeatures &&
                selected.documentedFeatures.length > 0 && (
                  <div>
                    <h4 className="text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold mb-1.5">
                      Documented Features &amp; Capabilities
                    </h4>
                    <ul className="space-y-1.5 text-[15px] text-[#4A4752]">
                      {selected.documentedFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 w-2 h-[1px] bg-[#735BA3] shrink-0"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>

            <div className="mt-6 pt-5 border-t border-[#514064]/15">
              <div className="text-xs uppercase tracking-[0.16em] text-[#6E6A75] mb-1.5">
                Technology Stack
              </div>
              <p className="text-base font-medium text-[#3D5A4C]">
                {selected.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              {selected.privateStatusLabel &&
              !selected.githubUrl &&
              !selected.demoUrl &&
              !selected.videoUrl ? (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] border border-[#514064]/20 bg-[#FAF7F2] text-xs font-medium text-[#6E6A75]">
                  <Lock className="w-3.5 h-3.5 text-[#735BA3]" />
                  <span>{selected.privateStatusLabel}</span>
                </span>
              ) : (
                <>
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#514064] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#3F3150] transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>
                        {selected.githubLabel === 'GitHub Profile'
                          ? 'GitHub Profile'
                          : 'GitHub Repository'}
                      </span>
                    </a>
                  )}
                  {selected.demoUrl && (
                    <a
                      href={selected.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#735BA3] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#5E478C] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {selected.videoUrl && (
                    <a
                      href={selected.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] border border-[#3D5A4C] text-[#3D5A4C] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#3D5A4C] hover:text-white transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      <span>Watch Demo</span>
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
