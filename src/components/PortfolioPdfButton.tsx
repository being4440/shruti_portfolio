import {useEffect, useState} from 'react';
import {FileText} from 'lucide-react';
import {PdfViewerModal} from './PdfViewerModal';
import {getOrCreatePortfolioPdfBlobUrl} from '../pdf/exportPortfolioPdf';

interface PortfolioPdfButtonProps {
  variant?: 'primary' | 'secondary' | 'nav-desktop' | 'nav-mobile';
  className?: string;
}

const FALLBACK_PDF_URL = '/Shruti_Awasthi_Portfolio_2026.pdf';
const PORTFOLIO_PDF_FILENAME = 'Shruti_Awasthi_Portfolio_2026.pdf';

export function PortfolioPdfButton({
  variant = 'primary',
  className = '',
}: PortfolioPdfButtonProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!isViewerOpen || pdfUrl) return;
    let active = true;
    setIsGenerating(true);

    getOrCreatePortfolioPdfBlobUrl()
      .then((blobUrl) => {
        if (!active) return;
        setPdfUrl(blobUrl);
        setIsGenerating(false);
      })
      .catch((err) => {
        console.error('Dynamic Lavender PDF generation failed, falling back:', err);
        if (!active) return;
        setPdfUrl(FALLBACK_PDF_URL);
        setIsGenerating(false);
      });

    return () => {
      active = false;
    };
  }, [isViewerOpen, pdfUrl]);

  const modal = (
    <PdfViewerModal
      isOpen={isViewerOpen}
      onClose={() => setIsViewerOpen(false)}
      pdfUrl={pdfUrl}
      isGenerating={isGenerating}
      downloadFilename={PORTFOLIO_PDF_FILENAME}
      title="Shruti Awasthi — Portfolio Edition 2026 (Lavender)"
    />
  );

  if (variant === 'nav-desktop') {
    return (
      <>
        <button
          type="button"
          onClick={() => setIsViewerOpen(true)}
          aria-label="Preview and Download Latest Lavender Portfolio PDF"
          title="Preview Latest Lavender Portfolio PDF"
          className={`mt-2 px-2 py-2 flex flex-col items-center justify-center gap-1 rounded-[4px] bg-[#FAF7F2]/85 border border-[#352744]/30 text-[#352744] hover:bg-[#514064] hover:text-white hover:border-[#514064] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744] ${className}`}
        >
          <FileText className="w-4 h-4" />
          <span className="text-[10px] font-semibold tracking-wider uppercase leading-none">
            PDF
          </span>
        </button>
        {modal}
      </>
    );
  }

  if (variant === 'nav-mobile') {
    return (
      <>
        <button
          type="button"
          onClick={() => setIsViewerOpen(true)}
          aria-label="Preview and Download Latest Lavender Portfolio PDF"
          title="Preview Latest Lavender Portfolio PDF"
          className={`h-8 px-2.5 shrink-0 rounded-[4px] inline-flex items-center justify-center gap-1 bg-[#514064] text-white text-[13px] font-medium hover:bg-[#352744] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744] ${className}`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>PDF</span>
        </button>
        {modal}
      </>
    );
  }

  const baseStyles =
    variant === 'primary'
      ? 'bg-[#514064] text-white border border-[#514064] hover:bg-[#352744]'
      : 'bg-transparent text-[#352744] border border-[#514064] hover:bg-[#F0E9F8]';

  return (
    <>
      <button
        type="button"
        onClick={() => setIsViewerOpen(true)}
        className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-[4px] text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744] ${baseStyles} ${className}`}
        style={
          variant === 'primary'
            ? {boxShadow: '0 6px 16px -4px rgba(81, 64, 100, 0.28)'}
            : undefined
        }
      >
        <FileText className="w-4 h-4 shrink-0" />
        <span>Preview &amp; Download Portfolio PDF</span>
      </button>
      {modal}
    </>
  );
}
