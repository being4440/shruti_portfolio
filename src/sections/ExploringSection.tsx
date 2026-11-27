import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {EXPLORING_ENTRIES} from '../data/exploring';
import {SectionHeading} from '../components/SectionHeading';

export function ExploringSection() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="spread-sage border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker="07 · Currently Exploring"
          title="What's Keeping Me Curious."
          headingId="exploring-heading"
          annotation="open notebooks & active questions"
          subtitle="A living shelf of topics, libraries, and creative questions I am actively studying and experimenting with."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {EXPLORING_ENTRIES.map((entry, idx) => {
            const cardSurfaces = [
              'card-ivory',
              'card-lavender',
              'card-blush',
              'card-mauve',
            ];
            const surfaceClass = cardSurfaces[idx % cardSurfaces.length];
            const isMauve = surfaceClass === 'card-mauve';

            return (
              <motion.article
                key={entry.id}
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-50px'}}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`stationery-card ${surfaceClass} elevation-1 stationery-card-lift p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-[#334E41] font-semibold">
                    <span className="tabular-nums">Entry 0{idx + 1}</span>
                    <span className={isMauve ? 'text-[#514064]' : 'text-[#72627F]'}>
                      {entry.date}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-[clamp(1.5rem,1.85vw,1.875rem)] font-semibold text-[#352744]">
                    {entry.topic}
                  </h3>

                  <p className="mt-3 text-[clamp(1.0625rem,1.12vw,1.15rem)] leading-[1.78] text-[#352744]">
                    {entry.note}
                  </p>
                </div>

                {entry.linkUrl && (
                  <div className="mt-5 pt-4 border-t border-[#514064]/20">
                    <a
                      href={entry.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#5E478C] hover:text-[#352744] transition-colors"
                    >
                      <span>{entry.linkLabel || 'Explore notes'}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
