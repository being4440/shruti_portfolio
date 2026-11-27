import {motion} from 'motion/react';
import {ABOUT_CONTENT, PROFILE} from '../data/profile';
import {SectionHeading} from '../components/SectionHeading';

export function AboutSection() {
  const cardSurfaceClasses = ['card-lavender', 'card-blush', 'card-ivory'];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="spread-parchment border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          kicker={ABOUT_CONTENT.kicker}
          title={ABOUT_CONTENT.title}
          headingId="about-heading"
          annotation={ABOUT_CONTENT.annotation}
          subtitle={PROFILE.secondaryNote}
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Larger Ivory Paper Panel for Main Readable Biography */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-70px'}}
            transition={{duration: 0.6, ease: [0.22, 1, 0.36, 1]}}
            className="lg:col-span-6 relative"
          >
            {/* Subtle offset mauve paper sheet beneath */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 stationery-card card-mauve elevation-1"
            />
            <div className="relative stationery-card card-ivory elevation-2 p-7 sm:p-10 space-y-6">
              <p className="editorial-dropcap text-base sm:text-[17.5px] leading-[1.85] text-[#1E1D24]">
                {ABOUT_CONTENT.lead}
              </p>
              <div className="h-[1px] w-full bg-[#514064]/15" />
              <p className="text-base sm:text-[17.5px] leading-[1.85] text-[#4A4752]">
                {ABOUT_CONTENT.narrative}
              </p>

              {/* Subtle fold & star line annotation */}
              <div className="pt-2 flex items-center gap-4">
                <svg
                  viewBox="0 0 160 36"
                  className="w-36 h-9 text-[#514064]"
                  aria-hidden="true"
                >
                  <path
                    d="M4 24 Q52 6 100 20 T154 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                  />
                  <polygon
                    points="120,10 134,18 120,26 106,18"
                    fill="#F0E9F8"
                    stroke="#514064"
                    strokeWidth="1"
                  />
                </svg>
                <span
                  style={{fontFamily: 'var(--font-note)'}}
                  className="text-xl text-[#735BA3]"
                >
                  curiosity leads the method
                </span>
              </div>
            </div>
          </motion.div>

          {/* Smaller Layered Stationery Note Cards for Three Guiding Headings */}
          <div className="lg:col-span-6 space-y-5">
            {ABOUT_CONTENT.principles.map((p, idx) => (
              <motion.div
                key={p.number}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`stationery-card ${
                  cardSurfaceClasses[idx % cardSurfaceClasses.length]
                } elevation-1 stationery-card-lift p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-baseline`}
              >
                <span className="sm:col-span-2 font-serif text-3xl text-[#514064] tabular-nums font-medium">
                  {p.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-2xl sm:text-[1.9rem] leading-snug font-medium text-[#1E1D24]">
                    {p.statement}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
