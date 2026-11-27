import {motion} from 'motion/react';
import {LEADERSHIP_ENTRIES, LEADERSHIP_INTRO} from '../data/leadership';
import {SectionHeading} from '../components/SectionHeading';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="spread-linen border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker={LEADERSHIP_INTRO.kicker}
          title={LEADERSHIP_INTRO.title}
          headingId="leadership-heading"
          annotation={LEADERSHIP_INTRO.annotation}
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {LEADERSHIP_ENTRIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{opacity: 0, y: 10}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{
                duration: 0.45,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`stationery-card ${item.surface} elevation-1 stationery-card-lift p-6 sm:p-7 flex flex-col justify-between gap-3`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12.5px] uppercase tracking-[0.14em] text-[#5E478C] font-semibold">
                    {item.context}
                  </span>
                  <span className="font-serif text-xl font-semibold text-[#6E5225] tabular-nums">
                    {item.numeral}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-[clamp(1.375rem,1.7vw,1.65rem)] leading-snug font-semibold text-[#352744]">
                  {item.title}
                </h3>
              </div>

              <p className="text-[15.5px] leading-[1.68] text-[#514064]">
                {item.detail}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
