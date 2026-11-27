import {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {Camera, ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {
  BeyondCategory,
  CHESS_PROFILE,
  GALLERY_PLATES,
  GalleryPlate,
  MUSIC_AND_INTERESTS,
} from '../data/gallery';
import {WhiteChessQueen} from './ChessNavigation';

const CATEGORIES: {id: BeyondCategory; label: string}[] = [
  {id: 'all', label: 'All Studio'},
  {id: 'chess', label: 'Chess'},
  {id: 'origami', label: 'Origami'},
  {id: 'art', label: 'Art'},
  {id: 'music', label: 'Music & Other'},
];

function StudioPlateArtwork({
  plate,
  overrideUrl,
}: {
  plate: GalleryPlate;
  overrideUrl?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = overrideUrl || plate.imageUrl;

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={plate.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#FAF7F2] via-[#F2ECE1] to-[#EDF1EC]">
      {plate.plateTheme === 'chess' && (
        <div className="flex flex-col items-center">
          <div className="grid grid-cols-4 border border-[#1E1D24] bg-[#1E1D24] p-[1px]">
            {Array.from({length: 16}).map((_, i) => {
              const r = Math.floor(i / 4);
              const c = i % 4;
              const dark = (r + c) % 2 === 0;
              return (
                <span
                  key={i}
                  className={`w-6 h-6 flex items-center justify-center ${
                    dark ? 'bg-[#735BA3]' : 'bg-[#FAF7F2]'
                  }`}
                >
                  {i === 5 && <WhiteChessQueen className="w-5 h-5" />}
                </span>
              );
            })}
          </div>
          <span className="mt-3 text-xs uppercase tracking-[0.15em] text-[#1E1D24] font-medium">
            Chess Photo Placeholder
          </span>
        </div>
      )}

      {plate.plateTheme === 'origami' && (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 120 96" className="w-28 h-24" aria-hidden="true">
            <polygon
              points="60,8 106,48 60,88 14,48"
              fill="#FAF7F2"
              stroke="#1E1D24"
              strokeWidth="1.2"
            />
            <polygon
              points="60,8 106,48 60,48"
              fill="#C8B6E2"
              stroke="#1E1D24"
              strokeWidth="0.9"
            />
            <polygon
              points="60,48 14,48 60,88"
              fill="#E7C5D3"
              stroke="#1E1D24"
              strokeWidth="0.9"
            />
            <line
              x1="37"
              y1="28"
              x2="83"
              y2="68"
              stroke="#3D5A4C"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
          </svg>
          <span className="mt-2 text-xs uppercase tracking-[0.15em] text-[#1E1D24] font-medium">
            Origami Photo Placeholder
          </span>
        </div>
      )}

      {plate.plateTheme === 'art' && (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 120 96" className="w-28 h-24" aria-hidden="true">
            <rect
              x="16"
              y="12"
              width="88"
              height="72"
              fill="#FFFFFF"
              stroke="#9B7A45"
              strokeWidth="1.2"
            />
            <path
              d="M28 66 Q50 32 70 54 T96 34"
              fill="none"
              stroke="#3D5A4C"
              strokeWidth="1.5"
            />
            <circle cx="82" cy="28" r="5.5" fill="#EBD8D2" stroke="#B86B5B" strokeWidth="1" />
          </svg>
          <span className="mt-2 text-xs uppercase tracking-[0.15em] text-[#1E1D24] font-medium">
            Artwork / Sketch Placeholder
          </span>
        </div>
      )}

      {plate.plateTheme === 'music' && (
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 120 80" className="w-28 h-20" aria-hidden="true">
            <rect x="14" y="16" width="92" height="48" fill="#FFFFFF" stroke="#1E1D24" strokeWidth="1.2" />
            {[27, 40, 53, 66, 79, 92].map((x) => (
              <line key={x} x1={x} y1="16" x2={x} y2="64" stroke="#6E6A75" strokeWidth="0.9" />
            ))}
            {[23, 36, 62, 75, 88].map((x) => (
              <rect key={x} x={x} y="16" width="7" height="28" fill="#1E1D24" />
            ))}
          </svg>
          <span className="mt-2 text-xs uppercase tracking-[0.15em] text-[#1E1D24] font-medium">
            Piano &amp; Music Placeholder
          </span>
        </div>
      )}

      <p className="mt-1.5 text-xs text-[#4A4752] max-w-[230px]">
        {plate.subtitle}
      </p>
    </div>
  );
}

export function PersonalGallery() {
  const [filter, setFilter] = useState<BeyondCategory>('all');
  const [lightboxPlate, setLightboxPlate] = useState<GalleryPlate | null>(null);
  const [localPreviews, setLocalPreviews] = useState<Record<string, string>>(
    {},
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadTargetId, setUploadTargetId] = useState<string | null>(null);

  const visiblePlates =
    filter === 'all'
      ? GALLERY_PLATES
      : GALLERY_PLATES.filter((p) => p.category === filter);

  const showChessFeature = filter === 'all' || filter === 'chess';
  const showMusicNotes = filter === 'all' || filter === 'music';

  const lightboxIndex = lightboxPlate
    ? GALLERY_PLATES.findIndex((p) => p.id === lightboxPlate.id)
    : -1;

  useEffect(() => {
    if (!lightboxPlate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPlate(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxPlate(
          GALLERY_PLATES[(lightboxIndex + 1) % GALLERY_PLATES.length],
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxPlate(
          GALLERY_PLATES[
            (lightboxIndex - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length
          ],
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPlate, lightboxIndex]);

  const triggerPreviewUpload = (plateId: string) => {
    setUploadTargetId(plateId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTargetId) return;
    const url = URL.createObjectURL(file);
    setLocalPreviews((prev) => ({...prev, [uploadTargetId]: url}));
    e.target.value = '';
  };

  return (
    <div className="mt-8">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Preview personal gallery photograph"
      />

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter creative studio gallery"
        className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE3D5] border border-[#1E1D24]/20"
      >
        {CATEGORIES.map((cat) => {
          const active = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 text-sm tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1E1D24] ${
                active
                  ? 'bg-[#735BA3] text-white font-medium'
                  : 'text-[#4A4752] hover:text-[#1E1D24]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* A. CHESS FEATURE BAND */}
      {showChessFeature && (
        <motion.div
          initial={{opacity: 0, y: 12}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
          className="mt-10 stationery-card card-blush elevation-2 stationery-card-lift p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <div className="inline-grid grid-cols-4 border-2 border-[#1E1D24] bg-[#1E1D24] p-[1px]">
              {Array.from({length: 16}).map((_, i) => {
                const row = Math.floor(i / 4);
                const col = i % 4;
                const dark = (row + col) % 2 === 0;
                return (
                  <span
                    key={i}
                    className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center ${
                      dark ? 'bg-[#735BA3]' : 'bg-[#FAF7F2]'
                    }`}
                  >
                    {i === 6 && (
                      <motion.span
                        animate={{y: [0, -3, 0]}}
                        transition={{
                          duration: 3.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      >
                        <WhiteChessQueen className="w-9 h-9" />
                      </motion.span>
                    )}
                    {i === 9 && (
                      <span
                        className="w-4 h-4 rounded-full border border-[#1E1D24] bg-[#F2ECE1]"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                );
              })}
            </div>
            <p
              style={{fontFamily: 'var(--font-note)'}}
              className="mt-2.5 text-xl text-[#735BA3]"
            >
              strategy in 64 squares
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#3D5A4C] font-semibold">
              A · Chess
            </p>
            <h3 className="font-serif text-3xl font-medium text-[#514064]">
              {CHESS_PROFILE.heading}
            </h3>
            <p className="text-base leading-[1.8] text-[#4A4752]">
              {CHESS_PROFILE.story}
            </p>
            <div className="pt-1 text-sm text-[#1E1D24]">
              <span className="uppercase tracking-[0.12em] text-[#6E6A75]">
                {CHESS_PROFILE.ratingLabel}:{' '}
              </span>
              <span className="font-medium">{CHESS_PROFILE.ratingValue}</span>
            </div>
            <ul className="pt-1 space-y-1.5 text-sm text-[#4A4752]">
              {CHESS_PROFILE.memories.map((m) => (
                <li key={m} className="flex items-start gap-2.5">
                  <span className="mt-2 w-2 h-[1px] bg-[#735BA3] shrink-0" />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}

      {/* B & C. ORIGAMI & ART GALLERY PLATES WITH FULLSCREEN LIGHTBOX */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visiblePlates.map((plate, idx) => (
          <motion.figure
            key={plate.id}
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-50px'}}
            transition={{
              duration: 0.5,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col"
          >
            <div className="relative stationery-card card-ivory elevation-2 stationery-card-lift p-2.5">
              <button
                type="button"
                onClick={() => setLightboxPlate(plate)}
                aria-label={`Open ${plate.title} in full-screen lightbox`}
                className="relative block w-full aspect-[4/3] overflow-hidden rounded-[4px] border border-[#514064]/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#735BA3]"
              >
                <StudioPlateArtwork
                  plate={plate}
                  overrideUrl={localPreviews[plate.id]}
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2.5 right-2.5 w-8 h-8 flex items-center justify-center bg-[#FFFFFF]/95 border border-[#1E1D24]/25 text-[#1E1D24] opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-3.5 h-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => triggerPreviewUpload(plate.id)}
                className="mt-2 w-full py-2 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#4A4752] hover:text-[#1E1D24] hover:bg-[#FAF7F2] border border-dashed border-[#1E1D24]/25 transition-colors cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-[#735BA3]" />
                <span>
                  {localPreviews[plate.id]
                    ? 'Replace preview photo'
                    : 'Preview your photo'}
                </span>
              </button>
            </div>

            <figcaption className="mt-4 px-1">
              <div className="text-xs uppercase tracking-[0.16em] text-[#735BA3] font-semibold">
                {plate.categoryLabel}
              </div>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#514064]">
                {plate.title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#4A4752]">
                {plate.note}
              </p>
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* D. MUSIC & OTHER INTERESTS */}
      {showMusicNotes && (
        <div className="mt-14 pt-10 border-t border-[#1E1D24]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs uppercase tracking-[0.2em] text-[#3D5A4C] font-semibold">
                D · Music &amp; Other Interests
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium text-[#1E1D24]">
                Piano, Reading &amp; Quiet Making.
              </h3>
              <p className="mt-3 text-sm text-[#4A4752] leading-relaxed">
                Replace any placeholder path in{' '}
                <code className="text-[#735BA3]">src/data/gallery.ts</code> with
                your real photographs of origami folds, sketches, or chess
                tournaments.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {MUSIC_AND_INTERESTS.map((item, idx) => (
                <div
                  key={item.title}
                  className={`stationery-card elevation-1 stationery-card-lift p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline ${
                    idx % 2 === 0 ? 'card-ivory' : 'card-lavender'
                  }`}
                >
                  <h4 className="sm:col-span-4 font-serif text-2xl font-medium text-[#514064]">
                    {item.title}
                  </h4>
                  <p className="sm:col-span-8 text-base leading-relaxed text-[#4A4752]">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Gallery Lightbox */}
      {lightboxPlate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="studio-lightbox-title"
          className="fixed inset-0 z-50 bg-[#1E1D24]/80 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxPlate(null)}
        >
          <div
            className="relative w-full max-w-4xl stationery-card card-ivory elevation-2 p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#514064]/15">
              <div className="text-xs uppercase tracking-[0.18em] text-[#735BA3] font-semibold">
                {lightboxPlate.categoryLabel} · {lightboxPlate.subtitle}
              </div>
              <button
                type="button"
                onClick={() => setLightboxPlate(null)}
                aria-label="Close lightbox"
                className="w-9 h-9 flex items-center justify-center rounded-[4px] border border-[#514064]/25 text-[#1E1D24] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 aspect-[4/3] rounded-[4px] border border-[#514064]/15 overflow-hidden bg-[#FAF7F2]">
                <StudioPlateArtwork
                  plate={lightboxPlate}
                  overrideUrl={localPreviews[lightboxPlate.id]}
                />
              </div>

              <div className="lg:col-span-4 space-y-4">
                <h3
                  id="studio-lightbox-title"
                  className="font-serif text-3xl font-medium text-[#514064]"
                >
                  {lightboxPlate.title}
                </h3>
                <p className="text-base leading-[1.75] text-[#4A4752]">
                  {lightboxPlate.note}
                </p>

                <div className="pt-4 border-t border-[#1E1D24]/15 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        (lightboxIndex - 1 + GALLERY_PLATES.length) %
                        GALLERY_PLATES.length;
                      setLightboxPlate(GALLERY_PLATES[prev]);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#1E1D24]/40 text-xs font-medium text-[#1E1D24] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>
                  <span className="text-xs tabular-nums text-[#6E6A75]">
                    {lightboxIndex + 1} / {GALLERY_PLATES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = (lightboxIndex + 1) % GALLERY_PLATES.length;
                      setLightboxPlate(GALLERY_PLATES[next]);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#1E1D24]/40 text-xs font-medium text-[#1E1D24] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
