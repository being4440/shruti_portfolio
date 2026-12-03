import {useCallback, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Github, Linkedin, Mail} from 'lucide-react';
import {PROFILE, SectionId} from '../data/profile';
import {CrumpledPaperHeroBackdrop} from '../components/CrumpledPaperHeroBackdrop';
import {OrigamiButterfly} from '../components/OrigamiButterfly';
import {Portrait} from '../components/Portrait';
import {ResumeButton} from '../components/ResumeButton';
import {ThemeToggle} from '../components/ThemeToggle';
import {useChaosTrigger} from '../components/ChaosModeController';

interface HomeSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HomeSection({onNavigate}: HomeSectionProps) {
  const [settled, setSettled] = useState(false);
  const {registerLogoClick, logoPulseTick} = useChaosTrigger();

  const handleButterflySettled = useCallback(() => {
    setSettled(true);
  }, []);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden px-5 sm:px-8 lg:px-14 pt-8 sm:pt-10 pb-16 sm:pb-24"
    >
      {/* Luxury Crumpled Pale-Lavender Stationery Surface */}
      <CrumpledPaperHeroBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1220px]">
        {/* Quiet Luxury Top Editorial Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#514064]/25">
          <div
            data-chaos-logo="true"
            onMouseDown={(e) => {
              if (e.detail >= 2) e.preventDefault();
            }}
            onClick={(e) => registerLogoClick(e)}
            className="relative flex items-center gap-3 select-none cursor-pointer rounded-[6px] px-1.5 py-0.5 -mx-1.5"
          >
            {logoPulseTick > 0 && (
              <span
                key={logoPulseTick}
                aria-hidden="true"
                className="chaos-logo-pulse pointer-events-none absolute inset-0 rounded-[6px]"
              />
            )}
            <span className="text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-[#514064] font-semibold">
              {PROFILE.themeTitle}
            </span>
            <span aria-hidden="true" className="text-[#5E478C]">
              ·
            </span>
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-xl sm:text-2xl text-[#5E478C]"
            >
              a personal art journal
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[clamp(0.875rem,1vw,1rem)] font-medium text-[#514064]">
            <div className="flex items-center gap-4 sm:gap-5">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#352744] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#352744]"
              >
                <Github className="w-4 h-4 text-[#5E478C]" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[#514064]/35">
                ·
              </span>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#352744] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#352744]"
              >
                <Linkedin className="w-4 h-4 text-[#5E478C]" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-[#514064]/35">
                ·
              </span>
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#352744] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#352744]"
              >
                <Mail className="w-4 h-4 text-[#5E478C]" />
                <span>Email</span>
              </a>
            </div>

            <ThemeToggle variant="topbar" />
          </div>
        </div>

        {/* HERO SPLIT: Layered Ivory & Blush Paper Intro on LEFT, Grand Origami Butterfly on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center pt-10 lg:pt-14">
          {/* RIGHT ON DESKTOP: Grand 3D Butterfly with Delicate Orbital Glass Accents */}
          <div className="lg:col-span-5 lg:order-2 relative flex justify-center lg:justify-end">
            {/* Subtle orbital glass ring behind the butterfly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-full border border-[#A99ACF]/35 bg-[#E9DFF5]/20 backdrop-blur-[4px] shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]" />
              <svg
                viewBox="0 0 380 380"
                className="hero-orbital-svg absolute w-[330px] h-[330px] sm:w-[390px] sm:h-[390px] opacity-65"
              >
                <ellipse
                  cx="190"
                  cy="190"
                  rx="176"
                  ry="88"
                  transform="rotate(-22 190 190)"
                  fill="none"
                  stroke="#A99ACF"
                  strokeWidth="0.9"
                  strokeDasharray="4 6"
                />
                <circle cx="52" cy="144" r="3.5" fill="#C9B5E8" />
                <circle cx="328" cy="236" r="2.5" fill="#5E478C" />
              </svg>
            </div>

            {/* Small floating frosted-glass accents */}
            <div
              aria-hidden="true"
              className="hidden sm:flex items-center gap-2 absolute top-3 right-4 lg:right-2 z-20 px-3 py-1.5 rounded-full glass-pill text-[11.5px] tracking-[0.14em] uppercase text-[#514064] font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#5E478C]" />
              <span>origami · 3D fold</span>
            </div>

            <div
              aria-hidden="true"
              className="hidden sm:block absolute bottom-4 left-2 lg:left-4 z-20 px-3 py-1 rounded-full glass-blush text-[11.5px] tracking-[0.12em] text-[#514064]"
            >
              <span style={{fontFamily: 'var(--font-note)'}} className="text-base text-[#5E478C]">
                strategy &amp; curiosity
              </span>
            </div>

            <div className="relative z-10">
              <OrigamiButterfly onSettled={handleButterflySettled} />
            </div>
          </div>

          {/* LEFT ON DESKTOP: Layered Fine Stationery Sheet holding the Introduction */}
          <motion.div
            initial={{opacity: 0.94, y: 6}}
            animate={settled ? {opacity: 1, y: 0} : {opacity: 0.94, y: 6}}
            transition={{duration: 0.75, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-7 lg:order-1 relative"
          >
            {/* Small Blush-Pink Paper Slip Accent */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -right-3 w-48 h-32 stationery-card card-blush elevation-1 rotate-[2.2deg]"
            />

            {/* Secondary Warm Ivory Stationery Layer */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 -top-2 -left-3 stationery-card card-ivory elevation-2 rotate-[-1.1deg]"
            />

            {/* Foreground Crisp Stationery Panel */}
            <div className="relative stationery-card card-ivory elevation-2 p-7 sm:p-10 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="flex items-center gap-3 w-full justify-center lg:justify-start">
                <span className="text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-[#514064] font-semibold">
                  Engineer · Strategist · Explorer
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:block flex-1 max-w-[90px] h-[1px] bg-[#514064]/35"
                />
              </div>

              <h1
                id="hero-heading"
                className="mt-4 font-serif text-[clamp(2.85rem,4.9vw,4.75rem)] leading-[1.02] tracking-[0.01em] font-semibold text-[#352744] text-balance"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-3.5 font-serif italic text-[clamp(1.5rem,2.1vw,2rem)] text-[#5E478C] text-balance">
                &ldquo;{PROFILE.tagline}&rdquo;
              </p>

              <p className="mt-5 text-[clamp(1.0625rem,1.18vw,1.1875rem)] leading-[1.8] text-[#352744] max-w-2xl">
                {PROFILE.supportingIntro}
              </p>

              {/* Primary Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-transparent border border-[#514064] text-[#352744] text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] hover:bg-[#F0E9F8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <ResumeButton showViewLink />
              </div>
            </div>
          </motion.div>
        </div>

        {/* HERO MONOGRAPH STRIP BELOW SPLIT */}
        <div className="mt-16 pt-12 border-t border-[#514064]/25 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <Portrait />
          </div>

          <div className="lg:col-span-8">
            <div className="stationery-card card-lavender elevation-2 stationery-card-lift p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#514064] font-semibold mb-2">
                  Academic Foundation
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-serif text-[clamp(1.65rem,2.1vw,2rem)] font-semibold text-[#352744]">
                    {PROFILE.academic.degree}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-[#5E478C]"
                  >
                    ·
                  </span>
                  <span className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] text-[#514064]">
                    {PROFILE.academic.college}
                  </span>
                </div>
                <p className="mt-2.5 text-[clamp(1.0625rem,1.15vw,1.1875rem)] text-[#352744]">
                  <span className="font-semibold text-[#514064]">
                    CGPA {PROFILE.academic.cgpa}
                  </span>{' '}
                  <span className="text-[#514064]">
                    ({PROFILE.academic.cgpaNote})
                  </span>
                </p>
                <ul className="mt-3 space-y-1.5 text-[clamp(0.95rem,1.05vw,1.0625rem)] text-[#514064]">
                  {PROFILE.academic.schooling.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 w-2 h-[1px] bg-[#5E478C] shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#514064]/20">
                <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#8F4A3C] font-semibold mb-2.5">
                  Disciplines &amp; Curiosities
                </p>
                <p className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.78] text-[#352744]">
                  {PROFILE.interests.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
