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
    <motion.figure
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      transition={{duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1]}}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col items-center lg:items-start w-full max-w-[272px]"
    >
      {/* Single Editorial Oval Frame */}
      <div className="profile-portrait">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentPhoto.src}
            src={currentPhoto.src}
            alt={currentPhoto.alt}
            referrerPolicy="no-referrer"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.55, ease: [0.22, 1, 0.36, 1]}}
          />
        </AnimatePresence>
      </div>

      {/* Slideshow Controls & Editorial Caption */}
      <figcaption className="mt-5 w-full px-1 space-y-2.5">
        <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.15em] text-[#4A4752]">
          <span className="truncate font-medium text-[#1E1D24]">
            {currentPhoto.caption}
          </span>
          <span
            style={{fontFamily: 'var(--font-note)'}}
            className="normal-case tracking-normal text-lg text-[#735BA3] shrink-0 tabular-nums"
          >
            0{index + 1} / 0{photos.length}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          {/* Slide Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Portrait slideshow frames">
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
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#735BA3] ${
                    active
                      ? 'w-5 bg-[#735BA3]'
                      : 'w-2 bg-[#1E1D24]/25 hover:bg-[#1E1D24]/50'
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
              className="w-7 h-7 flex items-center justify-center border border-[#1E1D24]/25 bg-[#FFFFFF]/80 text-[#1E1D24] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              title={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              className="w-7 h-7 flex items-center justify-center border border-[#1E1D24]/25 bg-[#FFFFFF]/80 text-[#1E1D24] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-3 h-3" />
              ) : (
                <Pause className="w-3 h-3" />
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next portrait"
              className="w-7 h-7 flex items-center justify-center border border-[#1E1D24]/25 bg-[#FFFFFF]/80 text-[#1E1D24] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </figcaption>
    </motion.figure>
  );
}
