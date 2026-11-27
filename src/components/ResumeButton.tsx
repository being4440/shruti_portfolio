import {Download, ExternalLink} from 'lucide-react';
import {PROFILE} from '../data/profile';

interface ResumeButtonProps {
  showViewLink?: boolean;
}

export function ResumeButton({showViewLink = true}: ResumeButtonProps) {
  return (
    <div className="flex flex-wrap items-center gap-3.5">
      <a
        href={PROFILE.resume.path}
        download={PROFILE.resume.downloadFilename}
        className="inline-flex items-center gap-2 px-5 py-3 bg-[#5E478C] text-white text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] hover:bg-[#514064] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
        style={{
          boxShadow: '0 6px 16px -4px rgba(94, 71, 140, 0.32)',
        }}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Download My Resume</span>
      </a>

      {showViewLink && (
        <a
          href={PROFILE.resume.path}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-3 bg-transparent border border-[#352744] text-[#352744] text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] hover:bg-[#EAE3D5]/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
        >
          <span>View Resume</span>
          <ExternalLink className="w-4 h-4 shrink-0" />
        </a>
      )}
    </div>
  );
}
