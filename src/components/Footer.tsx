import {PROFILE} from '../data/profile';
import {MiniOrigamiButterfly} from './MiniOrigamiButterfly';

export function Footer() {
  return (
    <footer className="mt-16 pt-8 border-t border-[#352744]/20 flex flex-col sm:flex-row items-center justify-between gap-5 text-[14px] text-[#514064]">
      <div className="flex items-center gap-3">
        <MiniOrigamiButterfly variant="footer" />
        <p className="font-serif italic text-xl sm:text-[1.375rem] text-[#352744]">
          &ldquo;Made with curiosity, creativity and a little bit of
          strategy.&rdquo;
        </p>
      </div>

      <span className="tracking-[0.12em] uppercase text-[13px] sm:text-[14px] font-medium text-[#514064] whitespace-nowrap">
        {PROFILE.name} · 2026
      </span>
    </footer>
  );
}
