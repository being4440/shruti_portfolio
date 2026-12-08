import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  ChevronDown,
  ExternalLink,
  Github,
  Lock,
  Maximize2,
  X,
} from 'lucide-react';
import {ProjectEntry} from '../data/projects';

function ProjectVisualPlate({
  project,
  interactive = true,
}: {
  project: ProjectEntry;
  interactive?: boolean;
}) {
  const isExpressive = Boolean(project.expressive);

  return (
    <div
      className={`project-visual-plate w-full h-full flex flex-col justify-between p-5 sm:p-6 text-[#352744] relative overflow-hidden ${
        isExpressive
          ? 'bg-gradient-to-br from-[#F7E8D8] via-[#F2E4F4] to-[#E6D8F2]'
          : 'bg-gradient-to-br from-[#F5F0E9] via-[#F0E9F8] to-[#F6EAF0]'
      }`}
    >
      <div className="flex items-center justify-between text-[12px] uppercase tracking-[0.14em] text-[#514064]">
        <span className="font-semibold tabular-nums">Plate {project.index}</span>
        <span>{project.badge || project.subtitle}</span>
      </div>

      <div className="my-auto py-2 flex items-center justify-center">
        {project.diagramType === 'bottleneck' && (
          <svg
            viewBox="0 0 320 140"
            className="w-full max-w-[300px] h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            aria-hidden="true"
          >
            <line x1="20" y1="115" x2="300" y2="115" stroke="#6E5225" strokeWidth="1" />
            <path
              d="M25 98 Q85 92 135 58 T235 38 T295 26"
              fill="none"
              stroke="#334E41"
              strokeWidth="2.4"
            />
            <path
              d="M25 108 Q95 102 150 86 T245 72 T295 66"
              fill="none"
              stroke="#8F4A3C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="135" cy="58" r="6" fill="#F6EAF0" stroke="#352744" strokeWidth="1.4" />
            <circle cx="235" cy="38" r="6" fill="#C8B6E2" stroke="#352744" strokeWidth="1.4" />
            <rect
              x="32"
              y="22"
              width="110"
              height="26"
              rx="3"
              fill="#FFFFFF"
              stroke="#514064"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <text
              x="87"
              y="39"
              textAnchor="middle"
              fill="#352744"
              fontSize="10.5"
              fontFamily="DM Sans, sans-serif"
            >
              XGBoost · SHAP
            </text>
          </svg>
        )}

        {project.diagramType === 'exchange' && (
          <svg
            viewBox="0 0 280 120"
            className="w-full max-w-[260px] h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            aria-hidden="true"
          >
            <path
              d="M78 52 L118 40 M162 44 L202 64 M80 65 L200 72"
              stroke="#334E41"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <circle cx="56" cy="60" r="24" fill="#DDE5DC" stroke="#352744" strokeWidth="1.2" />
            <circle cx="140" cy="36" r="24" fill="#F6EAF0" stroke="#352744" strokeWidth="1.2" />
            <circle cx="224" cy="72" r="24" fill="#D8D0E8" stroke="#352744" strokeWidth="1.2" />
            <text x="56" y="63" textAnchor="middle" fill="#334E41" fontSize="8.5" fontFamily="DM Sans, sans-serif">
              Labs
            </text>
            <text x="140" y="39" textAnchor="middle" fill="#8F4A3C" fontSize="8.5" fontFamily="DM Sans, sans-serif">
              Exchange
            </text>
            <text x="224" y="75" textAnchor="middle" fill="#352744" fontSize="8.5" fontFamily="DM Sans, sans-serif">
              Reuse
            </text>
          </svg>
        )}

        {project.diagramType === 'aura' && (
          <svg
            viewBox="0 0 300 130"
            className="w-full max-w-[280px] h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            aria-hidden="true"
          >
            <rect x="20" y="26" width="84" height="58" rx="4" fill="#FAF7F2" stroke="#514064" strokeWidth="1.2" />
            <text x="62" y="47" textAnchor="middle" fill="#352744" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Storefront
            </text>
            <text x="62" y="62" textAnchor="middle" fill="#514064" fontSize="8" fontFamily="DM Sans, sans-serif">
              Cart · Wishlist
            </text>
            <text x="62" y="74" textAnchor="middle" fill="#5E478C" fontSize="8" fontFamily="DM Sans, sans-serif">
              Stripe · COD
            </text>

            <rect x="120" y="26" width="60" height="58" rx="4" fill="#EDF1EC" stroke="#334E41" strokeWidth="1.2" />
            <text x="150" y="48" textAnchor="middle" fill="#334E41" fontSize="9" fontWeight="600" fontFamily="DM Sans, sans-serif">
              REST API
            </text>
            <text x="150" y="62" textAnchor="middle" fill="#352744" fontSize="8" fontFamily="DM Sans, sans-serif">
              Express
            </text>
            <text x="150" y="74" textAnchor="middle" fill="#514064" fontSize="8" fontFamily="DM Sans, sans-serif">
              MongoDB
            </text>

            <rect x="196" y="26" width="84" height="58" rx="4" fill="#F0E9F8" stroke="#514064" strokeWidth="1.2" />
            <text x="238" y="47" textAnchor="middle" fill="#352744" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Admin Portal
            </text>
            <text x="238" y="62" textAnchor="middle" fill="#514064" fontSize="8" fontFamily="DM Sans, sans-serif">
              Inventory
            </text>
            <text x="238" y="74" textAnchor="middle" fill="#8F4A3C" fontSize="8" fontFamily="DM Sans, sans-serif">
              Orders
            </text>

            <line x1="104" y1="55" x2="120" y2="55" stroke="#5E478C" strokeWidth="1.4" />
            <line x1="180" y1="55" x2="196" y2="55" stroke="#334E41" strokeWidth="1.4" />
          </svg>
        )}

        {project.diagramType === 'travway' && (
          <svg
            viewBox="0 0 320 140"
            className="w-full max-w-[290px] h-auto transition-transform duration-500 group-hover:scale-[1.03]"
            aria-hidden="true"
          >
            <circle cx="160" cy="70" r="54" fill="#FAF7F2" fillOpacity="0.68" stroke="#514064" strokeWidth="1.2" />
            <ellipse cx="160" cy="70" rx="54" ry="18" fill="none" stroke="#5E478C" strokeWidth="1.2" />
            <ellipse cx="160" cy="70" rx="22" ry="54" fill="none" stroke="#334E41" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M114 82 Q142 54 166 72 T206 60" fill="none" stroke="#334E41" strokeWidth="1.6" />
            <circle cx="136" cy="58" r="7" fill="#D8D0E8" fillOpacity="0.65" />
            <circle cx="136" cy="58" r="3.2" fill="#514064" />
            <circle cx="188" cy="64" r="7" fill="#F6EAF0" fillOpacity="0.85" />
            <circle cx="188" cy="64" r="3.2" fill="#8F4A3C" />
            <text x="160" y="135" textAnchor="middle" fill="#514064" fontSize="9.5" fontFamily="DM Sans, sans-serif">
              360° Sphere · Spatial Hotspots
            </text>
          </svg>
        )}

        {project.diagramType === 'drought' && (
          <svg viewBox="0 0 320 140" className="w-full max-w-[280px] h-auto" aria-hidden="true">
            <line x1="24" y1="116" x2="296" y2="116" stroke="#514064" strokeOpacity="0.4" strokeWidth="1" />
            {[54, 48, 42, 50, 62, 92, 102, 86, 70, 58, 46, 36].map((h, i) => (
              <rect
                key={i}
                x={34 + i * 21}
                y={116 - h * 0.78}
                width="12"
                height={h * 0.78}
                rx="1.5"
                fill={i >= 5 && i <= 8 ? '#5E478C' : '#C8B6E2'}
              />
            ))}
          </svg>
        )}

        {project.diagramType === 'kaleidoscope' && (
          <svg viewBox="0 0 280 136" className="w-full max-w-[240px] h-auto" aria-hidden="true">
            <circle cx="140" cy="68" r="54" fill="#FAF7F2" fillOpacity="0.5" stroke="#6E5225" strokeOpacity="0.45" strokeWidth="1" />
            {Array.from({length: 12}).map((_, i) => (
              <polygon
                key={i}
                points="140,68 128,22 152,22"
                fill={['#D68A45', '#C8B6E2', '#E7C5D3', '#9B7A45'][i % 4]}
                fillOpacity="0.58"
                stroke="#514064"
                strokeOpacity="0.45"
                strokeWidth="0.7"
                transform={`rotate(${i * 30} 140 68)`}
              />
            ))}
            <circle cx="140" cy="68" r="10" fill="#FFFDF9" stroke="#514064" strokeWidth="1.1" />
          </svg>
        )}

        {project.diagramType === 'prism' && (
          <svg viewBox="0 0 280 130" className="w-full max-w-[240px] h-auto" aria-hidden="true">
            <polygon points="140,18 182,42 182,88 140,112 98,88 98,42" fill="#F0E9F8" stroke="#6E5225" strokeWidth="1.5" />
            <polygon points="140,18 182,42 140,65" fill="#F6EAF0" stroke="#6E5225" strokeWidth="0.9" />
            <polygon points="140,18 98,42 140,65" fill="#FFFDF9" stroke="#6E5225" strokeWidth="0.9" />
          </svg>
        )}

        {project.diagramType === 'hanoi' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[240px] h-auto" aria-hidden="true">
            <line x1="30" y1="98" x2="250" y2="98" stroke="#352744" strokeWidth="1.4" />
            <line x1="75" y1="30" x2="75" y2="98" stroke="#72627F" strokeWidth="1.4" />
            <line x1="140" y1="30" x2="140" y2="98" stroke="#72627F" strokeWidth="1.4" />
            <line x1="205" y1="30" x2="205" y2="98" stroke="#72627F" strokeWidth="1.4" />
            <rect x="46" y="84" width="58" height="12" fill="#334E41" />
            <rect x="53" y="70" width="44" height="12" fill="#6E5225" />
            <rect x="124" y="84" width="32" height="12" fill="#C8B6E2" stroke="#352744" strokeWidth="0.9" />
          </svg>
        )}

        {project.diagramType === 'iot' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[240px] h-auto" aria-hidden="true">
            <rect x="112" y="42" width="56" height="58" fill="#DDE5DC" stroke="#352744" strokeWidth="1.2" />
            <line x1="106" y1="42" x2="174" y2="42" stroke="#352744" strokeWidth="1.8" />
            <path d="M122 28 Q140 16 158 28" fill="none" stroke="#334E41" strokeWidth="1.4" />
            <path d="M112 20 Q140 4 168 20" fill="none" stroke="#8F4A3C" strokeWidth="1.2" strokeDasharray="3 3" />
          </svg>
        )}

        {project.diagramType === 'cubesat' && (
          <svg viewBox="0 0 320 140" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <ellipse cx="160" cy="70" rx="120" ry="38" transform="rotate(-12 160 70)" fill="none" stroke="#334E41" strokeWidth="1.2" />
            <circle cx="160" cy="70" r="20" fill="#DDE5DC" stroke="#352744" strokeWidth="1.2" />
            <rect x="252" y="42" width="14" height="14" transform="rotate(18 259 49)" fill="#C8B6E2" stroke="#352744" strokeWidth="1.2" />
          </svg>
        )}

        {project.diagramType === 'repair' && (
          <svg viewBox="0 0 300 130" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="24" y="34" width="76" height="44" rx="3" fill="#FAF7F2" stroke="#514064" strokeWidth="1.1" />
            <rect x="116" y="22" width="72" height="68" rx="3" fill="#F0E9F8" stroke="#352744" strokeWidth="1.2" />
            <rect x="204" y="34" width="76" height="44" rx="3" fill="#F6EAF0" stroke="#514064" strokeWidth="1.1" />
            <line x1="100" y1="56" x2="116" y2="56" stroke="#334E41" strokeWidth="1.2" />
            <line x1="188" y1="56" x2="204" y2="56" stroke="#8F4A3C" strokeWidth="1.2" />
          </svg>
        )}

        {project.diagramType === 'patternpress' && (
          <svg viewBox="0 0 300 130" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="66" y="16" width="168" height="98" rx="4" fill="#FAF7F2" stroke="#514064" strokeWidth="1.1" />
            {[0, 1, 2].map((col) =>
              [0, 1].map((row) => (
                <g key={`${col}-${row}`} transform={`translate(${86 + col * 48}, ${32 + row * 38})`}>
                  <rect width="32" height="28" rx="2.5" fill={row % 2 === col % 2 ? '#E9DFF5' : '#F6EAF0'} stroke="#5E478C" strokeWidth="0.9" />
                  <circle cx="16" cy="14" r="5" fill="#FAF7F2" stroke="#334E41" strokeWidth="0.9" />
                </g>
              )),
            )}
          </svg>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 text-[13px] text-[#514064]">
        <span className="font-serif italic text-[15.5px] text-[#352744]">
          {project.subtitle}
        </span>
        {interactive && (
          <span className="inline-flex items-center gap-1 text-[#5E478C] font-semibold shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        )}
      </div>
    </div>
  );
}

function ProjectActionLinks({project}: {project: ProjectEntry}) {
  if (project.privateStatusLabel && !project.githubUrl && !project.demoUrl) {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border border-[#514064]/25 bg-[#FAF7F2] text-[13px] font-medium text-[#514064]">
        <Lock className="w-3.5 h-3.5 text-[#5E478C]" />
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
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] border border-[#514064] bg-[#FAF7F2] text-[14px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-[#352744]"
        >
          <Github className="w-4 h-4" />
          <span>{project.githubLabel || 'GitHub'}</span>
        </a>
      )}

      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#5E478C] text-white text-[14px] font-medium hover:bg-[#514064] transition-colors focus-visible:outline-2 focus-visible:outline-[#352744]"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Live Demo</span>
        </a>
      )}
    </div>
  );
}

export function ProjectGallery({projects}: {projects: ProjectEntry[]}) {
  const [selected, setSelected] = useState<ProjectEntry | null>(null);
  const [showMore, setShowMore] = useState(false);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const featured = projects.filter((p) => p.featured);
  const remaining = projects.filter((p) => !p.featured);
  const featuredSurfaces = ['glass-ivory', 'glass-lavender', 'glass-blush', 'glass-ivory'];

  return (
    <>
      {/* 4 Featured Visual Translucent Project Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {featured.map((project, idx) => (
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
            className={`${featuredSurfaces[idx % featuredSurfaces.length]} glass-hover-lift p-5 sm:p-6 flex flex-col justify-between`}
          >
            <div>
              {/* Visual Plate Preview */}
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`Inspect visual preview for ${project.title}`}
                className="group block w-full text-left aspect-[16/10] overflow-hidden rounded-[6px] border border-white/75 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514064]"
              >
                <ProjectVisualPlate project={project} />
              </button>

              {/* Title + One-Line Description */}
              <div className="mt-5">
                {project.badge && (
                  <span className="inline-block glass-pill px-2.5 py-0.5 rounded-full text-[11.5px] uppercase tracking-[0.14em] text-[#5E478C] font-semibold">
                    {project.badge}
                  </span>
                )}
                <h3 className="mt-2 font-serif text-[clamp(1.5rem,1.9vw,1.875rem)] leading-[1.16] font-semibold text-[#352744]">
                  {project.title}
                </h3>
                <p className="mt-2 text-[clamp(1rem,1.08vw,1.08rem)] leading-[1.68] text-[#352744]">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Compact Stack & Action Links */}
            <div className="mt-5 pt-4 border-t border-[#514064]/18 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="glass-pill px-2.5 py-0.5 rounded-full text-[12px] font-medium text-[#334E41]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ProjectActionLinks project={project} />
            </div>
          </motion.article>
        ))}
      </div>

      {/* Unobtrusive Expandable More Projects Section */}
      {remaining.length > 0 && (
        <div className="mt-12 pt-8 border-t border-[#352744]/15">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[13.5px] uppercase tracking-[0.15em] text-[#514064] font-semibold">
              Archive · Additional Experiments &amp; Coursework ({remaining.length})
            </p>
            <button
              type="button"
              aria-expanded={showMore}
              onClick={() => setShowMore((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-[#514064]/35 bg-[#FAF7F2] text-[14px] font-medium text-[#352744] hover:bg-[#F0E9F8] transition-colors cursor-pointer"
            >
              <span>{showMore ? 'Hide More Projects' : 'More Projects'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showMore ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showMore && (
              <motion.div
                initial={{height: 0, opacity: 0}}
                animate={{height: 'auto', opacity: 1}}
                exit={{height: 0, opacity: 0}}
                transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
                className="overflow-hidden"
              >
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {remaining.map((project) => (
                    <article
                      key={project.id}
                      className="stationery-card card-ivory elevation-1 p-5 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-3">
                          <h4 className="font-serif text-[1.3rem] font-semibold text-[#352744]">
                            {project.title}
                          </h4>
                          <span className="text-[12px] uppercase tracking-[0.12em] text-[#72627F] tabular-nums shrink-0">
                            {project.index}
                          </span>
                        </div>
                        <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#514064]">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-[12.5px] font-medium text-[#334E41]">
                          {project.stack.join(' · ')}
                        </span>

                        <div className="flex items-center gap-2">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] border border-[#514064]/40 text-[12.5px] font-medium text-[#352744] hover:bg-[#514064] hover:text-white transition-colors"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] bg-[#5E478C] text-white text-[12.5px] font-medium hover:bg-[#514064] transition-colors"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </a>
                          )}
                          {project.privateStatusLabel && !project.githubUrl && (
                            <span className="inline-flex items-center gap-1 text-[12.5px] text-[#72627F]">
                              <Lock className="w-3 h-3" />
                              <span>Private</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Lightweight Visual Preview Modal (No Lengthy Text Breakdowns) */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 bg-[#352744]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-xl stationery-card card-ivory elevation-2 p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project preview"
              className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center border border-[#514064]/35 text-[#352744] hover:bg-[#F0E9F8] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {selected.badge && (
              <p className="text-[12.5px] uppercase tracking-[0.14em] text-[#5E478C] font-semibold">
                {selected.badge}
              </p>
            )}
            <h3
              id="project-modal-title"
              className="mt-1 font-serif text-[clamp(1.65rem,2.2vw,2rem)] font-semibold text-[#352744] pr-10"
            >
              {selected.title}
            </h3>

            <div className="mt-5 aspect-[16/10] border border-[#514064]/20 overflow-hidden rounded-[4px]">
              <ProjectVisualPlate project={selected} interactive={false} />
            </div>

            <p className="mt-4 text-[15.5px] leading-[1.68] text-[#352744]">
              {selected.description}
            </p>

            <div className="mt-5 pt-4 border-t border-[#514064]/18 flex flex-wrap items-center justify-between gap-4">
              <ProjectActionLinks project={selected} />
              <span className="text-[13px] font-medium text-[#334E41]">
                {selected.stack.slice(0, 4).join(' · ')}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
