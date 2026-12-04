import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Pause, Play} from 'lucide-react';
import {PROFILE} from '../data/profile';

/**
 * Editorial Portrait Slideshow
 * Displays Shruti's uploaded photographs inside a single symmetrical oval frame
 * with an ivory-white border, soft plum-tinted shadows, and smooth crossfade controls.
 */
export function Portrait() {
  const photos = PROFILE.portraitPhotos;
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (
      !PROFILE.showPortraitSlot ||
      isPaused ||
      isHovered ||
      photos.length <= 1
    ) {
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovered, photos.length]);

  if (!PROFILE.showPortraitSlot || photos.length === 0) {
    return null;
  }

  const currentPhoto = photos[index % photos.length];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % photos.length);
  };

  return (
    <figure
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col items-center lg:items-start w-full max-w-[272px]"
    >
      {/* Single Editorial Oval Frame */}
      <div className="profile-portrait">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={currentPhoto.src}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.45, ease: [0.22, 1, 0.36, 1]}}
            className="w-full h-full"
          >
            <picture className="block w-full h-full">
              {currentPhoto.webpSrcSet && (
                <source
                  type="image/webp"
                  srcSet={currentPhoto.webpSrcSet}
                  sizes="(max-width: 639px) 326px, 346px"
                />
              )}
              <img
                src={currentPhoto.src}
                alt={currentPhoto.alt}
                width={489}
                height={504}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
              />
            </picture>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Caption & Optional Slideshow Controls */}
      <figcaption className="mt-5 w-full px-1 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-[13px] sm:text-[14px] uppercase tracking-[0.12em] text-[#514064]">
          <span className="truncate font-semibold text-[#352744]">
            {currentPhoto.caption}
          </span>
          {photos.length > 1 ? (
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="normal-case tracking-normal text-xl text-[#5E478C] shrink-0 tabular-nums"
            >
              0{index + 1} / 0{photos.length}
            </span>
          ) : (
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="normal-case tracking-normal text-xl text-[#5E478C] shrink-0"
            >
              {PROFILE.portraitCaption}
            </span>
          )}
        </div>

        {photos.length > 1 && (
          <div className="flex items-center justify-between gap-3">
            {/* Slide Dots */}
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Portrait slideshow frames"
            >
              {photos.map((photo, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                    onClick={() => setIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514064] ${
                      active
                        ? 'w-5 bg-[#5E478C]'
                        : 'w-2.5 bg-[#352744]/30 hover:bg-[#352744]/55'
                    }`}
                  />
                );
              })}
            </div>

            {/* Prev / Play-Pause / Next */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous portrait"
                className="w-8 h-8 flex items-center justify-center border border-[#352744]/30 bg-[#FFFFFF]/90 text-[#352744] hover:bg-[#F2ECE1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514064]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="w-8 h-8 flex items-center justify-center border border-[#352744]/30 bg-[#FFFFFF]/90 text-[#352744] hover:bg-[#F2ECE1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514064]"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" />
                ) : (
                  <Pause className="w-3.5 h-3.5" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next portrait"
                className="w-8 h-8 flex items-center justify-center border border-[#352744]/30 bg-[#FFFFFF]/90 text-[#352744] hover:bg-[#F2ECE1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#514064]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
