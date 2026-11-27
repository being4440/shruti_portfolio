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
      className="spread-rose border-t border-[#1E1D24]/15 px-5 sm:px-8 lg:px-14 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1180px]">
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
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#514064] text-white text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#3F3150] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#514064]"
          >
            <FolderArchive className="w-4 h-4" />
            <span>{CERTIFICATE_ARCHIVE.label}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* =====================================================
            SUBSECTION 1: HACKATHONS & RECOGNITION
           ===================================================== */}
        <div className="mt-12 pt-8 border-t border-[#514064]/15">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#735BA3] font-semibold">
                Competition Wins &amp; Honours
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#514064]">
                Hackathons &amp; Recognition
              </h3>
            </div>
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-xl text-[#735BA3]"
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
              className="stationery-card card-plum stationery-card-lift p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#DCCEF0]">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>{featuredWinner.badge}</span>
                </span>
                <span className="tabular-nums text-[#E9DFF5]/85">
                  {featuredWinner.date}
                </span>
              </div>

              <h4 className="mt-3 font-serif text-2xl sm:text-[2rem] font-medium text-[#FAF7F2]">
                {featuredWinner.title}
              </h4>

              {featuredWinner.subtitle && (
                <p className="mt-1.5 text-sm sm:text-base font-medium text-[#DCCEF0]">
                  {featuredWinner.subtitle}
                </p>
              )}

              <p className="mt-2 text-sm text-[#D8D0E8]">
                Organised by: {featuredWinner.organisation}
              </p>

              {featuredWinner.trackOrProject && (
                <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#E9DFF5]/85 font-medium">
                  {featuredWinner.trackOrProject}
                </p>
              )}

              <p className="mt-3 text-base leading-[1.78] text-[#FAF7F2]/90 max-w-3xl">
                {featuredWinner.description}
              </p>
            </motion.article>
          )}

          {/* Creative Achievement + Olympiads + Academic Record */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {recognitionEntries.map((item, idx) => {
              const isCreative = item.kind === 'creative';
              const surfaceClass = isCreative
                ? 'card-blush border-[#9B7A45]/30'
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
                    <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.16em]">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          isCreative ? 'text-[#9B7A45]' : 'text-[#B86B5B]'
                        }`}
                      >
                        {isCreative ? (
                          <Sparkles className="w-3.5 h-3.5" />
                        ) : (
                          <Award className="w-3.5 h-3.5" />
                        )}
                        <span>{item.badge}</span>
                      </span>
                      <span className="tabular-nums text-[#6E6A75]">
                        {item.date}
                      </span>
                    </div>

                    <h4 className="mt-2.5 font-serif text-2xl sm:text-[1.75rem] font-medium text-[#514064]">
                      {item.title}
                    </h4>

                    {item.subtitle && (
                      <p className="mt-1 font-serif italic text-lg text-[#9B7A45]">
                        {item.subtitle}
                      </p>
                    )}

                    <p className="mt-1 text-sm font-medium text-[#3D5A4C]">
                      {item.organisation}
                    </p>

                    <p className="mt-3 text-base leading-[1.78] text-[#4A4752]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Distinct Hackathon Participation Subsection */}
          {participationEntries.length > 0 && (
            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.18em] text-[#6E6A75] font-semibold mb-3">
                Hackathon Participation
              </p>
              <div className="grid grid-cols-1 gap-4">
                {participationEntries.map((item) => (
                  <div
                    key={item.id}
                    className="stationery-card card-ivory elevation-1 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-l-2 border-[#C8B6E2]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.15em]">
                        <span className="px-2 py-0.5 rounded-[3px] bg-[#F0E9F8] text-[#514064] font-semibold">
                          {item.badge}
                        </span>
                        <span className="text-[#6E6A75] tabular-nums">
                          {item.date}
                        </span>
                      </div>
                      <h4 className="mt-2 font-serif text-2xl font-medium text-[#514064]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-[#3D5A4C]">
                        {item.organisation}
                      </p>
                      <p className="mt-1.5 text-[15px] text-[#4A4752]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* =====================================================
            SUBSECTION 2: CERTIFICATIONS & LEARNING
           ===================================================== */}
        <div className="mt-16 pt-12 border-t border-[#514064]/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#3D5A4C] font-semibold">
                Courses, Workshops &amp; Buildathon
              </p>
              <h3 className="mt-1 font-serif text-3xl font-medium text-[#514064]">
                Certifications &amp; Learning
              </h3>
            </div>

            {/* Filter separating Workshops vs Formal Certifications */}
            <div
              role="tablist"
              aria-label="Filter certifications and workshops"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE3D5] border border-[#514064]/20 rounded-[4px]"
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
                    className={`px-3.5 py-1.5 rounded-[3px] text-xs uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#514064] text-white font-medium'
                        : 'text-[#4A4752] hover:text-[#1E1D24]'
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
                  <div className="flex items-center gap-2.5 mb-3.5">
                    <BookOpen className="w-4 h-4 text-[#735BA3]" />
                    <h4 className="font-serif text-2xl font-medium text-[#514064]">
                      {groupName}
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                          className={`stationery-card ${surface} elevation-1 stationery-card-lift p-5 sm:p-6 flex flex-col justify-between`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs uppercase tracking-[0.14em]">
                              <span
                                className={`px-2 py-0.5 rounded-[3px] font-semibold ${
                                  isWorkshop
                                    ? 'bg-[#EDF1EC] text-[#3D5A4C]'
                                    : 'bg-[#FAF7F2] text-[#514064]'
                                }`}
                              >
                                {item.kindLabel}
                              </span>
                              <span className="tabular-nums text-[#6E6A75]">
                                {item.dateOrSession}
                              </span>
                            </div>

                            <h5 className="mt-2.5 font-serif text-2xl font-medium text-[#514064]">
                              {item.title}
                            </h5>

                            <p className="mt-1 text-sm font-medium text-[#3D5A4C]">
                              {item.provider}
                            </p>

                            <ul className="mt-3 space-y-1 text-sm text-[#4A4752]">
                              {item.details.map((d) => (
                                <li key={d} className="flex items-start gap-2">
                                  <span
                                    aria-hidden="true"
                                    className="mt-2 w-1.5 h-[1px] bg-[#735BA3] shrink-0"
                                  />
                                  <span>{d}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {(item.recognition || item.credentialId) && (
                            <div className="mt-4 pt-3 border-t border-[#514064]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                              {item.recognition && (
                                <span className="font-semibold text-[#514064]">
                                  {item.recognition}
                                </span>
                              )}
                              {item.credentialId && (
                                <span className="font-mono text-[#735BA3] bg-[#FAF7F2] px-2 py-0.5 rounded-[3px] border border-[#514064]/15">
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

          {/* Expandable Gallery for Uploaded Certificate Images (renders only when real images are added) */}
          {CERTIFICATE_IMAGES.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[#514064]/15">
              <h4 className="font-serif text-2xl font-medium text-[#514064] mb-4">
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
                      className="w-full h-auto rounded-[4px] border border-[#514064]/15"
                    />
                    <p className="mt-2.5 font-serif text-lg font-medium text-[#514064]">
                      {cert.title}
                    </p>
                    <p className="text-xs text-[#6E6A75]">{cert.issuer}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tasteful Certificate Archive Banner */}
          <div className="mt-10 stationery-card card-ivory elevation-1 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.16em] text-[#735BA3] font-semibold">
                Certificate Archive &amp; Supporting Proof
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A4752]">
                {CERTIFICATE_ARCHIVE.note}
              </p>
            </div>
            <a
              href={CERTIFICATE_ARCHIVE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] border border-[#514064] text-[#514064] text-xs font-medium uppercase tracking-[0.12em] hover:bg-[#514064] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <FolderArchive className="w-4 h-4" />
              <span>{CERTIFICATE_ARCHIVE.label}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Natural-aspect-ratio Certificate Lightbox */}
      {previewCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-preview-title"
          className="fixed inset-0 z-50 bg-[#1E1D24]/75 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto stationery-card card-ivory elevation-2 p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#514064]/15">
              <div>
                <h4
                  id="cert-preview-title"
                  className="font-serif text-2xl font-medium text-[#514064]"
                >
                  {previewCert.title}
                </h4>
                <p className="text-xs uppercase tracking-[0.14em] text-[#6E6A75]">
                  {previewCert.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-9 h-9 flex items-center justify-center rounded-[4px] border border-[#514064]/25 text-[#1E1D24] hover:bg-[#F0E9F8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-5 flex justify-center">
              <img
                src={previewCert.src}
                alt={previewCert.alt}
                className="max-w-full max-h-[72vh] w-auto h-auto rounded-[4px] border border-[#514064]/15"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
