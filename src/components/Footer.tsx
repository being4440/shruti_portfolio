import {PROFILE} from '../data/profile';
import {MiniOrigamiButterfly} from './MiniOrigamiButterfly';
import {useChessEasterEgg} from './ChessEasterEggController';
import {usePianoEasterEgg} from './PianoEasterEggController';

export function Footer() {
  const {registerKnightClick, knightPulseTick} = useChessEasterEgg();
  const {registerPianoIconClick, pianoPulseTick} = usePianoEasterEgg();

  return (
    <footer className="mt-16 pt-8 border-t border-[#352744]/20 flex flex-col sm:flex-row items-center justify-between gap-5 text-[14px] text-[#514064]">
      <div className="flex items-center gap-3">
        <MiniOrigamiButterfly variant="footer" />
        <p className="font-serif italic text-xl sm:text-[1.375rem] text-[#352744]">
          &ldquo;Made with curiosity, creativity and a little bit of
          strategy.&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-3 whitespace-nowrap">
        <span className="tracking-[0.12em] uppercase text-[13px] sm:text-[14px] font-medium text-[#514064]">
          {PROFILE.name} · 2026
        </span>

        <button
          type="button"
          data-chess-knight="true"
          aria-label="Chess knight ornament"
          onMouseDown={(e) => {
            if (e.detail >= 2) e.preventDefault();
          }}
          onClick={(e) => registerKnightClick(e)}
          className="relative inline-flex items-center justify-center p-2 -m-1 text-[21px] sm:text-[23px] leading-none bg-transparent border-0 text-[#5E478C] opacity-75 hover:opacity-100 hover:scale-110 transition-all duration-200 cursor-default select-none touch-manipulation focus-visible:outline-1 focus-visible:outline-[#5E478C] rounded-[4px]"
        >
          {knightPulseTick > 0 && (
            <span
              key={knightPulseTick}
              aria-hidden="true"
              className="chess-knight-tap pointer-events-none absolute inset-0.5 rounded-full"
            />
          )}
          <span aria-hidden="true">♞</span>
        </button>

        <button
          type="button"
          data-piano-trigger="true"
          aria-label="Discover hidden piano"
          onMouseDown={(e) => {
            if (e.detail >= 2) e.preventDefault();
          }}
          onClick={(e) => registerPianoIconClick(e)}
          className="relative inline-flex items-center justify-center min-w-[42px] min-h-[42px] -my-2 text-[20px] sm:text-[22px] leading-none bg-transparent border-0 text-[#5E478C] opacity-75 hover:opacity-100 hover:scale-110 transition-all duration-200 cursor-default select-none touch-manipulation focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-2 rounded-[4px]"
        >
          {pianoPulseTick > 0 && (
            <span
              key={pianoPulseTick}
              aria-hidden="true"
              className="chess-knight-tap pointer-events-none absolute inset-1.5 rounded-full"
            />
          )}
          <span aria-hidden="true">♬</span>
        </button>
      </div>
    </footer>
  );
}
