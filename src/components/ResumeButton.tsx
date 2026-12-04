import {useCallback, useState} from 'react';
import {Download, Eye} from 'lucide-react';
import {PROFILE} from '../data/profile';
import {
  prefetchChunk,
  SafeLazyOverlay,
  useRetryableLazy,
} from '../utils/lazySafe';

interface ResumeButtonProps {
  showViewLink?: boolean;
}

const loadPdfViewerModal = () =>
  import('./PdfViewerModal').then((m) => ({default: m.PdfViewerModal}));

export function ResumeButton({showViewLink = true}: ResumeButtonProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const {
    LazyComponent: LazyPdfViewerModal,
    retryNonce,
    resetRetry,
  } = useRetryableLazy(loadPdfViewerModal);

  const handlePrefetch = useCallback(() => {
    prefetchChunk(loadPdfViewerModal);
  }, []);

  const handleOpen = useCallback(() => {
    setHasOpened(true);
    setIsViewerOpen(true);
  }, []);

  const handleChunkError = useCallback(() => {
    setIsViewerOpen(false);
    setHasOpened(false);
    resetRetry();
  }, [resetRetry]);

  return (
    <>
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
          <button
            type="button"
            onClick={handleOpen}
            onMouseEnter={handlePrefetch}
            onFocus={handlePrefetch}
            onTouchStart={handlePrefetch}
            className="inline-flex items-center gap-1.5 px-4 py-3 bg-transparent border border-[#352744] text-[#352744] text-[clamp(0.9375rem,1vw,1.0625rem)] font-medium tracking-[0.04em] hover:bg-[#EAE3D5]/70 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#352744]"
          >
            <Eye className="w-4 h-4 shrink-0" />
            <span>View Resume</span>
          </button>
        )}
      </div>

      {(hasOpened || isViewerOpen) && (
        <SafeLazyOverlay resetKey={retryNonce} onError={handleChunkError}>
          <LazyPdfViewerModal
            isOpen={isViewerOpen}
            onClose={() => setIsViewerOpen(false)}
            pdfUrl={PROFILE.resume.path}
            downloadFilename={PROFILE.resume.downloadFilename}
            title="Shruti Awasthi — Resume"
          />
        </SafeLazyOverlay>
      )}
    </>
  );
}
