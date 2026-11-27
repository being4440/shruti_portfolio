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
        className="inline-flex items-center gap-2 px-5 py-3 bg-[#735BA3] text-white text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-[#5E478C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1D24]"
        style={{
          boxShadow: '0 6px 16px -4px rgba(115, 91, 163, 0.32)',
        }}
      >
        <Download className="w-4 h-4" />
        <span>Download My Resume</span>
      </a>

      {showViewLink && (
        <a
          href={PROFILE.resume.path}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-3 bg-transparent border border-[#1E1D24] text-[#1E1D24] text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-[#EAE3D5]/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E1D24]"
        >
          <span>View Resume</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      )}
    </div>
  );
}
