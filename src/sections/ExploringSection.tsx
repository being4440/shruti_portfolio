import {motion} from 'motion/react';
import {ArrowUpRight} from 'lucide-react';
import {EXPLORING_ENTRIES} from '../data/exploring';
import {SectionHeading} from '../components/SectionHeading';

export function ExploringSection() {
  return (
    <section
      id="exploring"
      aria-labelledby="exploring-heading"
      className="spread-sage border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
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
                  <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.16em] text-[#3D5A4C] font-semibold">
                    <span className="tabular-nums">Entry 0{idx + 1}</span>
                    <span className="text-[#6E6A75]">{entry.date}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl sm:text-[1.75rem] font-medium text-[#514064]">
                    {entry.topic}
                  </h3>

                  <p className="mt-3 text-base leading-[1.8] text-[#4A4752]">
                    {entry.note}
                  </p>
                </div>

                {entry.linkUrl && (
                  <div className="mt-5 pt-4 border-t border-[#514064]/15">
                    <a
                      href={entry.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#735BA3] hover:text-[#514064] transition-colors"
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
