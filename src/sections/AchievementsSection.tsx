import {useEffect, useState} from 'react';
import {motion} from 'motion/react';
import {
  Award,
  BookOpen,
  ExternalLink,
  FolderArchive,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  CERTIFICATE_ARCHIVE,
  CERTIFICATE_IMAGES,
  CERTIFICATIONS_AND_LEARNING,
  CertificateImageItem,
  HACKATHONS_AND_RECOGNITION,
  LearningEntry,
} from '../data/achievements';
import {SectionHeading} from '../components/SectionHeading';

const LEARNING_GROUPS: LearningEntry['group'][] = [
  'Machine Learning and AI',
  'Embedded Systems and Hardware',
  'Programming and Software',
  'Artificial Intelligence and Responsible Technology',
  'Design and Creative Tools',
  'Buildathon',
];

export function AchievementsSection() {
  const [previewCert, setPreviewCert] = useState<CertificateImageItem | null>(
    null,
  );
  const [learningFilter, setLearningFilter] = useState<
    'all' | 'workshops' | 'certifications'
  >('all');

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

  const filteredLearning = CERTIFICATIONS_AND_LEARNING.filter((entry) => {
    if (learningFilter === 'workshops') {
      return (
        entry.kindLabel === 'Completed Workshop' ||
        entry.kindLabel === 'Workshop Participation'
      );
    }
    if (learningFilter === 'certifications') {
      return (
        entry.kindLabel === 'Formal Certification' ||
        entry.kindLabel === 'Completed Course' ||
        entry.kindLabel === 'NPTEL Course' ||
        entry.kindLabel === 'Buildathon Achievement'
      );
    }
    return true;
  });

  const featuredWinner = HACKATHONS_AND_RECOGNITION.find(
    (item) => item.kind === 'winner',
  );
  const recognitionEntries = HACKATHONS_AND_RECOGNITION.filter(
    (item) => item.kind !== 'winner' && item.kind !== 'participation',
  );
  const participationEntries = HACKATHONS_AND_RECOGNITION.filter(
    (item) => item.kind === 'participation',
  );

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="spread-rose border-t border-[#352744]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            kicker="05 · Achievements & Learning"
            title="Milestones, Recognition & Courses."
            headingId="achievements-heading"
            annotation="competitions, creative work & verified learning"
            subtitle="Competition wins, creative recognition, olympiad milestones, technical workshops, and formal coursework—kept clearly distinguished."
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

        {/* SUBSECTION 1: HACKATHONS & RECOGNITION */}
        <div className="mt-12 pt-8 border-t border-[#514064]/20">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <div>
              <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#5E478C] font-semibold">
                Competition Wins &amp; Honours
              </p>
              <h3 className="mt-1 font-serif text-[clamp(1.75rem,2.4vw,2.25rem)] font-semibold text-[#352744]">
                Hackathons &amp; Recognition
              </h3>
            </div>
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-2xl text-[#5E478C]"
            >
              wins kept distinct from participation
            </span>
          </div>

          {/* Featured Competition Win — SYRUS Hackathon 2026 */}
          {featuredWinner && (
            <motion.article
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{duration: 0.5, ease: [0.22, 1, 0.36, 1]}}
              className="stationery-card card-plum stationery-card-lift p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] sm:text-[14px] uppercase tracking-[0.14em]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#F5F0FA]">
                  <Trophy className="w-4 h-4" />
                  <span>{featuredWinner.badge}</span>
                </span>
                <span className="tabular-nums text-[#F5F0FA]">
                  {featuredWinner.date}
                </span>
              </div>

              <h4 className="mt-3 font-serif text-[clamp(1.65rem,2.25vw,2.15rem)] font-semibold text-[#FAF7F2]">
                {featuredWinner.title}
              </h4>

              {featuredWinner.subtitle && (
                <p className="mt-1.5 text-[clamp(1rem,1.15vw,1.125rem)] font-medium text-[#E9DFF5]">
                  {featuredWinner.subtitle}
                </p>
              )}

              <p className="mt-2.5 text-[15px] text-[#F5F0FA]/90">
                Organised by: {featuredWinner.organisation}
              </p>

              {featuredWinner.trackOrProject && (
                <p className="mt-2.5 text-[13.5px] uppercase tracking-[0.12em] text-[#E9DFF5] font-semibold">
                  {featuredWinner.trackOrProject}
                </p>
              )}

              <p className="mt-3.5 text-[clamp(1.0625rem,1.15vw,1.1875rem)] leading-[1.78] text-[#FAF7F2] max-w-3xl">
                {featuredWinner.description}
              </p>
            </motion.article>
          )}

          {/* Creative Achievement + Olympiads + Academic Record */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {recognitionEntries.map((item, idx) => {
              const isCreative = item.kind === 'creative';
              const surfaceClass = isCreative
                ? 'card-blush border-[#6E5225]/30'
                : idx % 2 === 0
                  ? 'card-ivory'
                  : 'card-lavender';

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
                  className={`stationery-card ${surfaceClass} elevation-1 stationery-card-lift p-6 sm:p-7 flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-[13px] sm:text-[14px] uppercase tracking-[0.12em]">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          isCreative ? 'text-[#6E5225]' : 'text-[#8F4A3C]'
                        }`}
                      >
                        {isCreative ? (
                          <Sparkles className="w-4 h-4" />
                        ) : (
                          <Award className="w-4 h-4" />
                        )}
                        <span>{item.badge}</span>
                      </span>
                      <span className="tabular-nums text-[#514064] font-medium">
                        {item.date}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-serif text-[clamp(1.5rem,1.85vw,1.875rem)] font-semibold text-[#352744]">
                      {item.title}
                    </h4>

                    {item.subtitle && (
                      <p className="mt-1 font-serif italic text-[clamp(1.125rem,1.25vw,1.25rem)] text-[#6E5225]">
                        {item.subtitle}
                      </p>
                    )}

                    <p className="mt-1.5 text-[15px] font-medium text-[#334E41]">
                      {item.organisation}
                    </p>

                    <p className="mt-3 text-[clamp(1.0625rem,1.12vw,1.125rem)] leading-[1.75] text-[#352744]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Distinct Hackathon Participation Subsection */}
          {participationEntries.length > 0 && (
            <div className="mt-8">
              <p className="text-[13.5px] sm:text-[14px] uppercase tracking-[0.16em] text-[#514064] font-semibold mb-3">
                Hackathon Participation
              </p>
              <div className="grid grid-cols-1 gap-4">
                {participationEntries.map((item) => (
                  <div
                    key={item.id}
                    className="stationery-card card-ivory elevation-1 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-[13px] sm:text-[14px] uppercase tracking-[0.12em]">
                        <span className="font-semibold text-[#5E478C]">
                          {item.badge}
                        </span>
                        <span aria-hidden="true" className="text-[#72627F]">
                          ·
                        </span>
                        <span className="text-[#514064] tabular-nums font-medium">
                          {item.date}
                        </span>
                      </div>
                      <h4 className="mt-2 font-serif text-[clamp(1.5rem,1.85vw,1.875rem)] font-semibold text-[#352744]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-[15px] font-medium text-[#334E41]">
                        {item.organisation}
                      </p>
                      <p className="mt-2 text-[clamp(1rem,1.1vw,1.125rem)] text-[#352744]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* SUBSECTION 2: CERTIFICATIONS & LEARNING */}
        <div className="mt-16 pt-12 border-t border-[#514064]/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.16em] text-[#334E41] font-semibold">
                Courses, Workshops &amp; Buildathon
              </p>
              <h3 className="mt-1 font-serif text-[clamp(1.75rem,2.4vw,2.25rem)] font-semibold text-[#352744]">
                Certifications &amp; Learning
              </h3>
            </div>

            {/* Filter separating Workshops vs Formal Certifications */}
            <div
              role="tablist"
              aria-label="Filter certifications and workshops"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE3D5] border border-[#514064]/25 rounded-[4px]"
            >
              {[
                {id: 'all', label: 'All Entries'},
                {id: 'certifications', label: 'Certifications & Courses'},
                {id: 'workshops', label: 'Workshops'},
              ].map((tab) => {
                const active = learningFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() =>
                      setLearningFilter(
                        tab.id as 'all' | 'workshops' | 'certifications',
                      )
                    }
                    className={`px-3.5 py-2 rounded-[3px] text-[14px] sm:text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#352744] ${
                      active
                        ? 'bg-[#514064] text-white'
                        : 'text-[#352744] hover:bg-[#FAF7F2]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-8">
            {LEARNING_GROUPS.map((groupName) => {
              const items = filteredLearning.filter(
                (entry) => entry.group === groupName,
              );
              if (items.length === 0) return null;

              return (
                <div key={groupName}>
                  <div className="flex items-center gap-2.5 mb-4">
                    <BookOpen className="w-4 h-4 text-[#5E478C]" />
                    <h4 className="font-serif text-[clamp(1.5rem,1.9vw,1.875rem)] font-semibold text-[#352744]">
                      {groupName}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {items.map((item, idx) => {
                      const isWorkshop =
                        item.kindLabel === 'Completed Workshop' ||
                        item.kindLabel === 'Workshop Participation';
                      const surface = isWorkshop
                        ? 'card-ivory'
                        : idx % 2 === 0
                          ? 'card-lavender'
                          : 'card-blush';

                      return (
                        <article
                          key={item.id}
                          className={`stationery-card ${surface} elevation-1 stationery-card-lift p-6 sm:p-7 flex flex-col justify-between`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-[14px] uppercase tracking-[0.1em]">
                              <span
                                className={`font-semibold ${
                                  isWorkshop ? 'text-[#334E41]' : 'text-[#5E478C]'
                                }`}
                              >
                                {item.kindLabel}
                              </span>
                              <span className="tabular-nums text-[#514064] font-medium">
                                {item.dateOrSession}
                              </span>
                            </div>

                            <h5 className="mt-2.5 font-serif text-[clamp(1.45rem,1.75vw,1.75rem)] font-semibold text-[#352744]">
                              {item.title}
                            </h5>

                            <p className="mt-1 text-[15px] font-medium text-[#334E41]">
                              {item.provider}
                            </p>

                            <ul className="mt-3 space-y-1.5 text-[15.5px] sm:text-[16px] text-[#352744]">
                              {item.details.map((d) => (
                                <li key={d} className="flex items-start gap-2.5">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2.5 w-2 h-[1px] bg-[#5E478C] shrink-0"
                                  />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {(item.recognition || item.credentialId) && (
                            <div className="mt-4 pt-3 border-t border-[#514064]/20 flex flex-wrap items-center justify-between gap-2 text-[14px]">
                              {item.recognition && (
                                <span className="font-semibold text-[#514064]">
                                  {item.recognition}
                                </span>
                              )}
                              {item.credentialId && (
                                <span className="font-mono text-[#5E478C] font-semibold">
                                  Credential ID: {item.credentialId}
                                </span>
                              )}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {CERTIFICATE_IMAGES.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[#514064]/20">
              <h4 className="font-serif text-[clamp(1.5rem,1.9vw,1.875rem)] font-semibold text-[#352744] mb-4">
                Certificate Previews
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {CERTIFICATE_IMAGES.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="stationery-card card-ivory elevation-1 stationery-card-lift p-3 text-left cursor-pointer"
                  >
                    <img
                      src={cert.src}
                      alt={cert.alt}
                      className="w-full h-auto rounded-[4px] border border-[#514064]/20"
                    />
                    <p className="mt-2.5 font-serif text-xl font-semibold text-[#352744]">
                      {cert.title}
                    </p>
                    <p className="text-[14px] text-[#514064]">{cert.issuer}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Certificate Archive Banner */}
          <div className="mt-10 stationery-card card-ivory elevation-1 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.14em] text-[#5E478C] font-semibold">
                Certificate Archive &amp; Supporting Proof
              </p>
              <p className="mt-1.5 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.72] text-[#352744]">
                {CERTIFICATE_ARCHIVE.note}
              </p>
            </div>
            <a
              href={CERTIFICATE_ARCHIVE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[4px] border border-[#514064] text-[#352744] text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium hover:bg-[#514064] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#352744]"
            >
              <FolderArchive className="w-4 h-4" />
              <span>{CERTIFICATE_ARCHIVE.label}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
          className="fixed inset-0 z-50 bg-[#352744]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto stationery-card card-ivory elevation-2 p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#514064]/20">
              <div>
                <h4
                  id="cert-preview-title"
                  className="font-serif text-2xl font-semibold text-[#352744]"
                >
                  {previewCert.title}
                </h4>
                <p className="text-[14px] uppercase tracking-[0.12em] text-[#514064]">
                  {previewCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-10 h-10 flex items-center justify-center rounded-[4px] border border-[#514064]/30 text-[#352744] hover:bg-[#F0E9F8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-5 flex justify-center">
              <img
                src={previewCert.src}
                alt={previewCert.alt}
                className="max-w-full max-h-[72vh] w-auto h-auto rounded-[4px] border border-[#514064]/20"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
