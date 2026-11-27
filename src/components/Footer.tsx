import {PROFILE} from '../data/profile';

export function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t border-[#1E1D24]/15 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-[#4A4752]">
      <div className="flex items-center gap-3">
        {/* Small decorative lavender & cream origami butterfly wing emblem */}
        <svg
          viewBox="0 0 36 28"
          className="w-8 h-6 shrink-0"
          aria-hidden="true"
        >
          <polygon
            points="18,14 5,5 4,14 13,22"
            fill="#C8B6E2"
            stroke="#1E1D24"
            strokeWidth="1"
          />
          <polygon
            points="18,14 31,5 32,14 23,22"
            fill="#E7C5D3"
            stroke="#1E1D24"
            strokeWidth="1"
          />
          <line x1="18" y1="8" x2="18" y2="23" stroke="#1E1D24" strokeWidth="1.4" />
        </svg>
        <p className="font-serif italic text-lg sm:text-xl text-[#1E1D24]">
          &ldquo;Made with curiosity, creativity and a little bit of
          strategy.&rdquo;
        </p>
      </div>

      <span className="tracking-[0.14em] uppercase text-xs text-[#4A4752] whitespace-nowrap">
        {PROFILE.name} · 2026
      </span>
    </footer>
  );
}
