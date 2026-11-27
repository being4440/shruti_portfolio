import {motion} from 'motion/react';
import {ABOUT_CONTENT, PROFILE} from '../data/profile';
import {SectionHeading} from '../components/SectionHeading';

export function AboutSection() {
  const cardSurfaceClasses = ['card-lavender', 'card-blush', 'card-ivory'];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="spread-parchment border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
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
            className="lg:col-span-7 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-0 translate-x-2.5 translate-y-2.5 stationery-card card-mauve elevation-1"
            />
            <div className="relative stationery-card card-ivory elevation-2 p-7 sm:p-10 space-y-5">
              <p className="font-serif italic text-[clamp(1.5rem,2vw,1.95rem)] leading-snug text-[#514064]">
                {ABOUT_CONTENT.openingQuote}
              </p>

              <div className="h-[1px] w-full bg-[#514064]/20" />

              <div className="space-y-4 max-w-[66ch]">
                {ABOUT_CONTENT.paragraphs.map((para) => (
                  <p
                    key={para}
                    className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.82] text-[#352744]"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="pt-3 border-t border-[#514064]/20">
                <p className="font-serif italic text-[clamp(1.25rem,1.6vw,1.55rem)] leading-relaxed text-[#5E478C]">
                  {ABOUT_CONTENT.closingQuote}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Layered Stationery Note Cards for Three Guiding Headings */}
          <div className="lg:col-span-5 space-y-5">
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
                } elevation-1 stationery-card-lift p-6 sm:p-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-baseline`}
              >
                <span className="sm:col-span-2 font-serif text-3xl text-[#514064] tabular-nums font-semibold">
                  {p.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-serif text-[clamp(1.5rem,1.85vw,1.875rem)] leading-snug font-semibold text-[#352744]">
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
