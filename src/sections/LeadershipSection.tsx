import {motion} from 'motion/react';
import {LEADERSHIP_BLOCKS, LEADERSHIP_INTRO} from '../data/leadership';
import {SectionHeading} from '../components/SectionHeading';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-labelledby="leadership-heading"
      className="spread-linen border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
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
            <div className="pt-2 border-t border-[#9B7A45]/45">
              <p className="text-xs uppercase tracking-[0.2em] text-[#514064] font-semibold">
                Curated Record
              </p>
              <p className="mt-2 font-serif italic text-2xl text-[#735BA3]">
                Initiative, coordination &amp; shared craft.
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-[17.5px] leading-[1.85] text-[#4A4752] max-w-2xl">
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
                    <span className="font-serif text-3xl text-[#9B7A45] tabular-nums font-medium">
                      {block.numeral}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1px] flex-1 max-w-[64px] bg-[#9B7A45]/45"
                    />
                  </div>
                  <h3 className="mt-3 font-serif text-2xl sm:text-[1.85rem] leading-snug font-medium text-[#514064]">
                    {block.heading}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4A4752]">
                    {block.summary}
                  </p>
                </div>

                {/* Right Ruled Folio Entries */}
                <div className="lg:col-span-8 divide-y divide-[#514064]/15 border-t border-b border-[#514064]/15">
                  {block.items.map((item) => (
                    <div key={item.title} className="py-5 first:pt-4 last:pb-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-xl sm:text-2xl font-medium text-[#1E1D24]">
                          {item.title}
                        </h4>
                        {item.meta && (
                          <span className="text-xs uppercase tracking-[0.14em] text-[#735BA3] font-semibold">
                            {item.meta}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-[#3D5A4C]">
                        {item.organisation}
                      </p>
                      <p className="mt-2 text-[15px] leading-[1.75] text-[#4A4752]">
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
