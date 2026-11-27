import {useState} from 'react';
import {FileDown, Loader2} from 'lucide-react';

interface PortfolioPdfButtonProps {
  variant?: 'primary' | 'secondary' | 'nav-desktop' | 'nav-mobile';
  className?: string;
}

export function PortfolioPdfButton({
  variant = 'primary',
  className = '',
}: PortfolioPdfButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleDownload = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const {exportCompletePortfolioPdf} = await import(
        '../pdf/exportPortfolioPdf'
      );
      await exportCompletePortfolioPdf();
    } catch {
      setErrorMsg('Could not prepare the portfolio PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  if (variant === 'nav-desktop') {
    return (
      <button
        type="button"
        onClick={handleDownload}
        disabled={isGenerating}
        aria-label="Download Portfolio PDF"
        title="Download Portfolio PDF"
        className={`mt-2 px-2 py-2 flex flex-col items-center justify-center gap-1 bg-[#FFFFFF] border border-[#352744]/35 text-[#352744] hover:bg-[#514064] hover:text-white hover:border-[#514064] transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744] ${className}`}
      >
        {isGenerating ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <FileDown className="w-4 h-4" />
        )}
        <span className="text-[10px] font-semibold tracking-wider uppercase leading-none">
          PDF
        </span>
      </button>
    );
  }

  if (variant === 'nav-mobile') {
    return (
      <button
        type="button"
        onClick={handleDownload}
        disabled={isGenerating}
        aria-label="Download Portfolio PDF"
        title="Download Portfolio PDF"
        className={`h-8 px-2.5 shrink-0 inline-flex items-center justify-center gap-1 bg-[#514064] text-white text-[13px] font-medium hover:bg-[#352744] transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-[#352744] ${className}`}
      >
        {isGenerating ? (
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
        ) : (
          <FileDown className="w-3.5 h-3.5" />
        )}
        <span>PDF</span>
      </button>
    );
  }

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#514064] text-white border border-[#514064] hover:bg-[#352744]'
      : 'bg-transparent text-[#352744] border border-[#514064] hover:bg-[#F0E9F8]';

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={handleDownload}
        disabled={isGenerating}
        className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-[4px] text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744] ${baseStyles} ${className}`}
        style={
          variant === 'primary'
            ? {boxShadow: '0 6px 16px -4px rgba(81, 64, 100, 0.28)'}
            : undefined
        }
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
            <span>Preparing Portfolio PDF...</span>
          </>
        ) : (
          <>
            <FileDown className="w-4 h-4 shrink-0" />
            <span>Download Portfolio PDF</span>
          </>
        )}
      </button>
      {errorMsg && (
        <p role="status" className="text-[13px] text-[#8F4A3C] font-medium">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
