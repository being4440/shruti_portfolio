import {useCallback, useState} from 'react';
import {motion} from 'motion/react';
import {ArrowRight, Github, Linkedin, Mail} from 'lucide-react';
import {PROFILE, SectionId} from '../data/profile';
import {CrumpledPaperHeroBackdrop} from '../components/CrumpledPaperHeroBackdrop';
import {OrigamiButterfly} from '../components/OrigamiButterfly';
import {Portrait} from '../components/Portrait';
import {ResumeButton} from '../components/ResumeButton';

interface HomeSectionProps {
  onNavigate: (id: SectionId) => void;
}

export function HomeSection({onNavigate}: HomeSectionProps) {
  const [settled, setSettled] = useState(false);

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

      <div className="relative z-10 mx-auto w-full max-w-[1200px]">
        {/* Quiet Luxury Top Editorial Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#514064]/20">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#514064] font-semibold">
              {PROFILE.themeTitle}
            </span>
            <span aria-hidden="true" className="text-[#735BA3]">
              ·
            </span>
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-xl text-[#735BA3]"
            >
              a personal art journal
            </span>
          </div>

          <div className="flex items-center gap-5 text-sm text-[#4A4752]">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1E1D24] transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4 text-[#735BA3]" />
              <span>GitHub</span>
            </a>
            <span aria-hidden="true" className="text-[#514064]/30">
              ·
            </span>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1E1D24] transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4 text-[#735BA3]" />
              <span>LinkedIn</span>
            </a>
            <span aria-hidden="true" className="text-[#514064]/30">
              ·
            </span>
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1E1D24] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#735BA3]" />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* HERO SPLIT: Layered Ivory & Blush Paper Intro on LEFT, Grand Origami Butterfly on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center pt-10 lg:pt-14">
          {/* RIGHT ON DESKTOP: Grand 3D Butterfly positioned above the crumpled lavender surface */}
          <div className="lg:col-span-6 lg:order-2 flex justify-center lg:justify-end">
            <OrigamiButterfly onSettled={handleButterflySettled} />
          </div>

          {/* LEFT ON DESKTOP: Layered Fine Stationery Sheet holding the Introduction */}
          <motion.div
            initial={{opacity: 0.94, y: 6}}
            animate={settled ? {opacity: 1, y: 0} : {opacity: 0.94, y: 6}}
            transition={{duration: 0.75, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-6 lg:order-1 relative"
          >
            {/* Small Blush-Pink Paper Slip Accent (tucked delicately behind bottom-right corner) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-4 -right-3 w-48 h-32 stationery-card card-blush elevation-1 rotate-[2.2deg]"
            />

            {/* Secondary Warm Ivory Stationery Layer (subtly offset behind hero intro) */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 -top-2 -left-3 stationery-card card-ivory elevation-2 rotate-[-1.1deg]"
            />

            {/* Foreground Crisp Stationery Panel */}
            <div className="relative stationery-card card-ivory elevation-2 p-7 sm:p-10 flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Thin Plum Decorative Rule */}
              <div className="flex items-center gap-3 w-full justify-center lg:justify-start">
                <span className="text-xs uppercase tracking-[0.22em] text-[#514064] font-semibold">
                  Engineer · Strategist · Explorer
                </span>
                <span
                  aria-hidden="true"
                  className="hidden sm:block flex-1 max-w-[90px] h-[1px] bg-[#514064]/35"
                />
              </div>

              <h1
                id="hero-heading"
                className="mt-4 font-serif text-[clamp(2.85rem,5.2vw,4.65rem)] leading-[1.01] tracking-[0.015em] font-semibold text-[#1E1D24] text-balance"
              >
                {PROFILE.name}
              </h1>

              <p className="mt-3.5 font-serif italic text-2xl sm:text-[1.85rem] text-[#735BA3] text-balance">
                &ldquo;{PROFILE.tagline}&rdquo;
              </p>

              <p className="mt-5 text-base sm:text-[17.5px] leading-[1.82] text-[#4A4752] max-w-xl">
                {PROFILE.supportingIntro}
              </p>

              {/* Primary Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-transparent border border-[#514064] text-[#1E1D24] text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-[#F0E9F8] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <ResumeButton showViewLink />
              </div>
            </div>
          </motion.div>
        </div>

        {/* HERO MONOGRAPH STRIP BELOW SPLIT: Portrait Slideshow + Elevated Academic Stationery Panel */}
        <div className="mt-16 pt-12 border-t border-[#514064]/20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <Portrait />
          </div>

          <div className="lg:col-span-8">
            <div className="stationery-card card-lavender elevation-2 stationery-card-lift p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#514064] font-semibold mb-2">
                  Academic Foundation
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-baseline gap-x-3 gap-y-1">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#1E1D24]">
                    {PROFILE.academic.degree}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-[#735BA3]"
                  >
                    ·
                  </span>
                  <span className="text-base sm:text-[17px] text-[#4A4752]">
                    {PROFILE.academic.college}
                  </span>
                </div>
                <p className="mt-2.5 text-base text-[#1E1D24]">
                  <span className="font-semibold text-[#514064]">
                    CGPA {PROFILE.academic.cgpa}
                  </span>{' '}
                  <span className="text-[#4A4752]">
                    ({PROFILE.academic.cgpaNote})
                  </span>
                </p>
              </div>

              <div className="pt-5 border-t border-[#514064]/15">
                <p className="text-xs uppercase tracking-[0.2em] text-[#B86B5B] font-semibold mb-2.5">
                  Disciplines &amp; Curiosities
                </p>
                <p className="text-base sm:text-[17px] leading-[1.8] text-[#4A4752]">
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
