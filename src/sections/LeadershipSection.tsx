import {motion} from 'motion/react';
import {LEADERSHIP_BLOCKS, LEADERSHIP_INTRO} from '../data/leadership';
import {SectionHeading} from '../components/SectionHeading';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="spread-linen border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <SectionHeading
          kicker={LEADERSHIP_INTRO.kicker}
          title={LEADERSHIP_INTRO.title}
          headingId="leadership-heading"
          annotation={LEADERSHIP_INTRO.annotation}
          subtitle={LEADERSHIP_INTRO.subtitle}
        />

        {/* Editorial Introductory Folio Statement */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <div className="pt-2 border-t border-[#6E5225]/45">
              <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#514064] font-semibold">
                Curated Record
              </p>
              <p className="mt-2 font-serif italic text-[clamp(1.375rem,1.8vw,1.75rem)] text-[#5E478C]">
                Initiative, coordination &amp; shared craft.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.82] text-[#352744] max-w-[68ch]">
              {LEADERSHIP_INTRO.openingStatement}
            </p>
          </div>
        </div>

        {/* Three Curated Editorial Experience Blocks */}
        <div className="mt-12 space-y-8">
          {LEADERSHIP_BLOCKS.map((block, idx) => (
            <motion.article
              key={block.id}
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`stationery-card ${block.surface} elevation-1 stationery-card-lift p-6 sm:p-8 lg:p-10`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left Editorial Block Header */}
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-3xl text-[#6E5225] tabular-nums font-semibold">
                      {block.numeral}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1px] flex-1 max-w-[64px] bg-[#6E5225]/45"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-[clamp(1.5rem,1.9vw,1.875rem)] leading-snug font-semibold text-[#352744]">
                    {block.heading}
                  </h3>
                  <p className="mt-2.5 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.72] text-[#514064]">
                    {block.summary}
                  </p>
                </div>

                {/* Right Ruled Folio Entries */}
                <div className="lg:col-span-8 divide-y divide-[#514064]/20 border-t border-b border-[#514064]/20">
                  {block.items.map((item) => (
                    <div key={item.title} className="py-5 first:pt-4 last:pb-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-[clamp(1.375rem,1.65vw,1.625rem)] font-semibold text-[#352744]">
                          {item.title}
                        </h4>
                        {item.meta && (
                          <span className="text-[13px] sm:text-[14px] uppercase tracking-[0.1em] text-[#5E478C] font-semibold">
                            {item.meta}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[15px] font-medium text-[#334E41]">
                        {item.organisation}
                      </p>
                      <p className="mt-2 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.75] text-[#352744]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
