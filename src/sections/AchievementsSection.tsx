import {useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  Award,
  ChevronDown,
  Crown,
  ExternalLink,
  FolderArchive,
  GraduationCap,
  Shell,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  CERTIFICATE_ARCHIVE,
  EXPANDED_ACHIEVEMENTS_AND_CERTIFICATES,
  MAJOR_RECOGNITIONS,
  SELECTED_CERTIFICATIONS,
} from '../data/achievements';
import {SectionHeading} from '../components/SectionHeading';
import {useFibonacciEasterEgg} from '../components/FibonacciEasterEggController';

export function AchievementsSection() {
  const [showArchiveList, setShowArchiveList] = useState(false);
  const {fibonacciPulseTick, registerFibonacciClick} = useFibonacciEasterEgg();

  const winners = MAJOR_RECOGNITIONS.filter((item) => item.kind === 'winner');
  const otherMajor = MAJOR_RECOGNITIONS.filter((item) => item.kind !== 'winner');

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="spread-rose border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            kicker="05 · Achievements & Certifications"
            title="Milestones & Credentials."
            headingId="achievements-heading"
            annotation="selected honours & verified learning"
            subtitle="Key competition wins, mathematics & science honours, and core certifications."
          />

          <a
            href={CERTIFICATE_ARCHIVE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-[4px] bg-[#514064] text-white text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] hover:bg-[#352744] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
          >
            <FolderArchive className="w-4 h-4" />
            <span>{CERTIFICATE_ARCHIVE.label}</span>
            <ExternalLink className="w-4 h-4 opacity-85" />
          </a>
        </div>

        {/* MAJOR RECOGNITIONS */}
        <div className="mt-12 space-y-6">
          {winners.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {winners.map((winItem, idx) => {
                const isChess = winItem.id.includes('chess');
                return (
                  <motion.article
                    key={winItem.id}
                    initial={{opacity: 0, y: 12}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, margin: '-50px'}}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="stationery-card card-plum stationery-card-lift p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[12.5px] uppercase tracking-[0.14em] text-[#E9DFF5] font-semibold">
                        {isChess ? (
                          <Crown className="w-4 h-4 shrink-0" />
                        ) : (
                          <Trophy className="w-4 h-4 shrink-0" />
                        )}
                        <span>{winItem.badge}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-[clamp(1.45rem,1.9vw,1.85rem)] leading-snug font-semibold text-[#FAF7F2]">
                        {winItem.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] text-[#E9DFF5]">
                        {winItem.organisation} · {winItem.detail}
                      </p>
                    </div>
                    <span className="self-start sm:self-center text-[13px] uppercase tracking-[0.14em] text-[#F5F0FA] font-semibold tabular-nums shrink-0">
                      {winItem.date}
                    </span>
                  </motion.article>
                );
              })}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherMajor.map((item, idx) => {
              const isCreative = item.kind === 'creative';
              const surface = isCreative
                ? 'glass-blush'
                : idx % 2 === 0
                  ? 'glass-ivory'
                  : 'glass-lavender';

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
                  className={`${surface} glass-hover-lift p-5 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11.5px] uppercase tracking-[0.11em]">
                      <span
                        className={`glass-pill px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5 font-semibold ${
                          isCreative ? 'text-[#6E5225]' : 'text-[#5E478C]'
                        }`}
                      >
                        {isCreative ? (
                          <Sparkles className="w-3 h-3" />
                        ) : (
                          <GraduationCap className="w-3 h-3" />
                        )}
                        <span>{item.badge}</span>
                      </span>
                      <span className="tabular-nums text-[#514064] font-medium">
                        {item.date}
                      </span>
                    </div>

                    <h4 className="mt-3 font-serif text-[1.32rem] leading-snug font-semibold text-[#352744]">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-[13.5px] font-medium text-[#334E41]">
                      {item.organisation}
                    </p>
                  </div>

                  {item.id === 'ioqm-2022-23' ? (
                    <div className="mt-3 pt-2.5 border-t border-[#514064]/15 flex items-center justify-between gap-2 text-[13.5px] text-[#514064]">
                      <span>{item.detail}</span>
                      <motion.button
                        type="button"
                        onClick={(e) => registerFibonacciClick(e)}
                        aria-label="IOQM mathematical Fibonacci spiral motif"
                        animate={
                          fibonacciPulseTick > 0
                            ? {rotate: [0, -18, 10, 0], scale: [1, 1.18, 1]}
                            : undefined
                        }
                        transition={{duration: 0.35}}
                        className="shrink-0 w-7 h-7 rounded-full inline-flex items-center justify-center text-[#5E478C] opacity-65 hover:opacity-100 hover:bg-[#514064]/15 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E478C]"
                      >
                        <Shell className="w-4 h-4" aria-hidden="true" />
                      </motion.button>
                    </div>
                  ) : (
                    <p className="mt-3 pt-2.5 border-t border-[#514064]/15 text-[13.5px] text-[#514064]">
                      {item.detail}
                    </p>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* SELECTED CERTIFICATIONS (COMPACT) */}
        <div className="mt-12 pt-8 border-t border-[#514064]/20">
          <div className="flex items-baseline justify-between gap-3 mb-5">
            <h3 className="font-serif text-[clamp(1.5rem,2vw,1.875rem)] font-semibold text-[#352744]">
              Selected Certifications
            </h3>
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-xl text-[#5E478C]"
            >
              core programmes &amp; coursework
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SELECTED_CERTIFICATIONS.map((cert, idx) => (
              <div
                key={cert.id}
                className={`stationery-card ${
                  idx % 2 === 0 ? 'card-ivory' : 'card-lavender'
                } elevation-1 p-5 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11.5px] uppercase tracking-[0.11em] text-[#5E478C] font-semibold">
                    <span className="glass-pill px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      <span>{cert.provider}</span>
                    </span>
                    <span className="tabular-nums text-[#514064]">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-serif text-[1.25rem] leading-snug font-semibold text-[#352744]">
                    {cert.title}
                  </h4>
                </div>
                {cert.note && (
                  <p className="mt-2.5 text-[13.5px] text-[#514064]">
                    {cert.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* COLLAPSIBLE FULL CREDENTIALS & ARCHIVE */}
        <div className="mt-10 pt-8 border-t border-[#514064]/20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] text-[#514064]">
              Workshops, hackathon participation, school-level awards &amp; additional credentials ({EXPANDED_ACHIEVEMENTS_AND_CERTIFICATES.length})
            </p>
            <button
              type="button"
              aria-expanded={showArchiveList}
              onClick={() => setShowArchiveList((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] border border-[#514064]/40 bg-[#FAF7F2] text-[14px] font-medium text-[#352744] hover:bg-[#F0E9F8] transition-colors cursor-pointer"
            >
              <span>
                {showArchiveList
                  ? 'Hide Achievements & Certificates'
                  : 'View All Achievements & Certificates'}
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  showArchiveList ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          <AnimatePresence initial={false}>
            {showArchiveList && (
              <motion.div
                initial={{height: 0, opacity: 0}}
                animate={{height: 'auto', opacity: 1}}
                exit={{height: 0, opacity: 0}}
                transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
                className="overflow-hidden"
              >
                <div className="mt-6 stationery-card card-ivory elevation-1 divide-y divide-[#514064]/15 px-5 sm:px-7">
                  {EXPANDED_ACHIEVEMENTS_AND_CERTIFICATES.map((item) => (
                    <div
                      key={item.id}
                      className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11.5px] uppercase tracking-[0.12em] font-semibold text-[#5E478C]">
                            {item.category}
                          </span>
                          <span aria-hidden="true" className="text-[#514064]/40">
                            ·
                          </span>
                          <span className="font-serif text-[1.15rem] font-semibold text-[#352744]">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#514064]">
                          {item.issuer}
                          {item.note ? ` · ${item.note}` : ''}
                        </p>
                      </div>
                      <span className="text-[13px] font-medium text-[#72627F] tabular-nums shrink-0">
                        {item.date}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
