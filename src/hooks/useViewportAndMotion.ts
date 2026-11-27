import {RefObject, useEffect, useState} from 'react';

interface ViewportMotionState {
  isVisible: boolean;
  prefersReducedMotion: boolean;
}

/**
 * Tracks whether a target element is within the visible viewport using
 * IntersectionObserver, alongside live `prefers-reduced-motion` preferences.
 */
export function useViewportAndMotion(
  ref: RefObject<Element | null>,
  options: {threshold?: number; rootMargin?: string} = {},
): ViewportMotionState {
  const {threshold = 0.12, rootMargin = '40px 0px'} = options;

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    // Initial synchronous viewport check so above-the-fold animations start immediately
    const rect = el.getBoundingClientRect();
    const initialInView =
      rect.bottom > 0 &&
      rect.top < (window.innerHeight || document.documentElement.clientHeight);
    if (initialInView) {
      setIsVisible(true);
    }

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsVisible(entry.isIntersecting);
        }
      },
      {threshold, rootMargin},
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin]);

  return {isVisible, prefersReducedMotion};
}
