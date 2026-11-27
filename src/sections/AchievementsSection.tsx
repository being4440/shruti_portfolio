import {motion} from 'motion/react';
import {ExternalLink} from 'lucide-react';
import {ACHIEVEMENTS} from '../data/achievements';
import {SectionHeading} from '../components/SectionHeading';

export function AchievementsSection() {
  const lightSurfaces = ['card-ivory', 'card-lavender', 'card-blush'];

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="spread-rose border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <SectionHeading
          kicker="05 · Achievements"
          title="Little Milestones, Big Memories."
          headingId="achievements-heading"
          annotation="olympiads, hackathons & academic notes"
          subtitle="Meaningful moments from mathematical olympiads, competitive sprints, academics, and chess—kept as a personal archival ledger."
        />

        {/* Layered Archival Cards (featuring one restrained Deep Plum card for visual hierarchy) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const isPlumFeature = idx === 0; // Use Deep Plum #514064 sparingly for the lead milestone
            const cardClass = isPlumFeature
              ? 'card-plum md:col-span-2'
              : `${lightSurfaces[idx % lightSurfaces.length]} elevation-1`;

            return (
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
                className={`stationery-card ${cardClass} stationery-card-lift p-6 sm:p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.16em]">
                    <span
                      className={`font-semibold ${
                        isPlumFeature ? 'text-[#DCCEF0]' : 'text-[#B86B5B]'
                      }`}
                    >
                      {item.category}
                    </span>
                    <span
                      className={`tabular-nums ${
                        isPlumFeature ? 'text-[#E9DFF5]/80' : 'text-[#6E6A75]'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>

                  <h3
                    className={`mt-2.5 font-serif text-2xl sm:text-[1.85rem] font-medium ${
                      isPlumFeature ? 'text-[#FAF7F2]' : 'text-[#514064]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isPlumFeature ? 'text-[#D8D0E8]' : 'text-[#3D5A4C]'
                    }`}
                  >
                    {item.organisation}
                  </p>

                  <p
                    className={`mt-3 text-base leading-[1.78] ${
                      isPlumFeature
                        ? 'text-[#FAF7F2]/90 max-w-3xl'
                        : item.isPlaceholder
                          ? 'italic text-[#6E6A75]'
                          : 'text-[#4A4752]'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {item.attachmentUrl ? (
                  <a
                    href={item.attachmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-4 inline-flex items-center gap-1.5 text-sm underline underline-offset-4 ${
                      isPlumFeature
                        ? 'text-[#DCCEF0] hover:text-white'
                        : 'text-[#735BA3] hover:text-[#1E1D24]'
                    }`}
                  >
                    <span>
                      {item.attachmentLabel || 'View certificate / memory'}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : item.attachmentLabel ? (
                  <p
                    className={`mt-4 pt-3 border-t text-xs italic ${
                      isPlumFeature
                        ? 'border-white/15 text-[#D8D0E8]/75'
                        : 'border-[#514064]/15 text-[#6E6A75]'
                    }`}
                  >
                    {item.attachmentLabel}
                  </p>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
