import {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileWarning,
  Loader2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfUrl: string | null;
  isGenerating?: boolean;
  downloadFilename: string;
  title: string;
}

function PageThumbnail({
  pdfDoc,
  pageNumber,
  isActive,
  onSelect,
}: {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  isActive: boolean;
  onSelect: (page: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    async function renderThumb() {
      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({scale: 1});
        const targetHeight = 76;
        const scale = targetHeight / baseViewport.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({scale: scale * dpr});

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.round(baseViewport.width * scale)}px`;
        canvas.style.height = `${targetHeight}px`;

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport,
        });
        await renderTask.promise;
      } catch {
        // Ignore cancelled render tasks when unmounting
      }
    }

    renderThumb();

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNumber]);

  return (
    <button
      type="button"
      onClick={() => onSelect(pageNumber)}
      aria-label={`Go to page ${pageNumber}`}
      aria-current={isActive ? 'page' : undefined}
      className={`group shrink-0 flex flex-col items-center gap-1 p-1.5 rounded-[6px] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#352744] ${
        isActive
          ? 'bg-[#E9DFF5] ring-2 ring-[#5E478C] shadow-sm'
          : 'bg-[#FAF7F2]/80 border border-[#514064]/20 hover:border-[#5E478C]/60'
      }`}
    >
      <canvas
        ref={canvasRef}
        className="block rounded-[2px] bg-white shadow-[0_1px_4px_rgba(53,39,68,0.12)]"
      />
      <span
        className={`text-[11px] font-semibold tabular-nums ${
          isActive ? 'text-[#352744]' : 'text-[#72627F]'
        }`}
      >
        {pageNumber}
      </span>
    </button>
  );
}

export function PdfViewerModal({
  isOpen,
  onClose,
  pdfUrl,
  isGenerating = false,
  downloadFilename,
  title,
}: PdfViewerModalProps) {
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(() =>
    typeof window !== 'undefined'
      ? Math.min(Math.max(260, window.innerWidth - 48), 860)
      : 820,
  );
  const [isLoadingDoc, setIsLoadingDoc] = useState(true);
  const [isRenderingPage, setIsRenderingPage] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Measure available stage width responsively
  useEffect(() => {
    if (!isOpen) return;
    const stage = stageRef.current;
    if (!stage) return;

    let rafId = 0;
    const measure = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const padding = window.innerWidth < 640 ? 24 : 48;
        const available = Math.max(260, stage.clientWidth - padding);
        const nextWidth = Math.min(available, 860);
        setContainerWidth((prev) => (prev === nextWidth ? prev : nextWidth));
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [isOpen]);

  // Lock body scroll and wire keyboard shortcuts while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        setCurrentPage((p) => Math.max(1, p - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentPage((p) => (numPages > 0 ? Math.min(numPages, p + 1) : p));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, numPages, onClose]);

  // Load PDF document
  useEffect(() => {
    if (!isOpen) return;

    if (!pdfUrl) {
      setIsLoadingDoc(true);
      setErrorMessage(null);
      setPdfDoc(null);
      setNumPages(0);
      return;
    }

    let cancelled = false;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    setIsLoadingDoc(true);
    setErrorMessage(null);
    setPdfDoc(null);
    setNumPages(0);
    setCurrentPage(1);
    setZoom(1);

    const loadingTask = pdfjsLib.getDocument({
      url: pdfUrl,
      withCredentials: false,
    });

    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.cleanup().catch(() => {});
          return;
        }
        loadedDoc = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setCurrentPage(1);
        setIsLoadingDoc(false);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error('Failed to load PDF:', err);
        setErrorMessage(
          'Unable to load the PDF preview right now. You can still download or open the file directly below.',
        );
        setIsLoadingDoc(false);
      });

    return () => {
      cancelled = true;
      loadingTask.destroy().catch(() => {});
      loadedDoc?.cleanup().catch(() => {});
    };
  }, [isOpen, pdfUrl]);

  // Render active page cleanly onto high-DPI canvas
  useEffect(() => {
    if (!isOpen || !pdfDoc || currentPage < 1 || currentPage > pdfDoc.numPages) {
      return;
    }

    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;
    setIsRenderingPage(true);

    pdfDoc
      .getPage(currentPage)
      .then((page) => {
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({scale: 1});
        const fitScale = containerWidth / baseViewport.width;
        const effectiveScale = fitScale * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const renderViewport = page.getViewport({scale: effectiveScale * dpr});

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const cssWidth = Math.round(baseViewport.width * effectiveScale);
        const cssHeight = Math.round(baseViewport.height * effectiveScale);

        canvas.width = Math.floor(renderViewport.width);
        canvas.height = Math.floor(renderViewport.height);
        canvas.style.width = `${cssWidth}px`;
        canvas.style.height = `${cssHeight}px`;

        renderTask = page.render({
          canvas,
          canvasContext: ctx,
          viewport: renderViewport,
        });
        return renderTask.promise;
      })
      .then(() => {
        if (!cancelled) {
          setIsRenderingPage(false);
          if (stageRef.current) {
            stageRef.current.scrollTop = 0;
          }
        }
      })
      .catch((err) => {
        if (!cancelled && err?.name !== 'RenderingCancelledException') {
          console.error('Failed to render PDF page:', err);
          setErrorMessage('Could not render this PDF page.');
          setIsRenderingPage(false);
        }
      });

    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [isOpen, pdfDoc, currentPage, containerWidth, zoom]);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))));
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))));
  }, []);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-viewer-title"
      className="fixed inset-0 z-[100] bg-[#352744]/55 backdrop-blur-[5px] flex items-center justify-center p-2.5 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-[min(100%,1000px)] md:min-w-[680px] h-[min(92vh,920px)] min-h-0 flex flex-col rounded-[10px] overflow-hidden bg-[#F5F0E9] border border-[#A99ACF]/55 shadow-[0_24px_60px_rgba(53,39,68,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Compact Lavender Toolbar */}
        <header className="bg-[#EDE3F7] border-b border-[#C9B6DC] px-3 sm:px-5 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <h2
              id="pdf-viewer-title"
              className="font-serif text-[1.15rem] sm:text-[1.35rem] font-semibold text-[#352744] truncate"
            >
              {title}
            </h2>
          </div>

          {/* Page Navigation + Zoom + Actions */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Page Navigation */}
            <div className="inline-flex items-center rounded-[6px] bg-[#FAF7F2]/85 border border-[#514064]/25 p-0.5">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={isLoadingDoc || currentPage <= 1}
                aria-label="Previous page"
                className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-[4px] text-[#352744] hover:bg-[#E9DFF5] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span
                aria-live="polite"
                className="px-2.5 text-[13px] font-semibold text-[#352744] tabular-nums whitespace-nowrap"
              >
                {numPages > 0 ? `${currentPage} / ${numPages}` : '— / —'}
              </span>

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((p) => Math.min(numPages, p + 1))
                }
                disabled={isLoadingDoc || numPages === 0 || currentPage >= numPages}
                aria-label="Next page"
                className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-[4px] text-[#352744] hover:bg-[#E9DFF5] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="inline-flex items-center rounded-[6px] bg-[#FAF7F2]/85 border border-[#514064]/25 p-0.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 0.75}
                aria-label="Zoom out"
                className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-[4px] text-[#352744] hover:bg-[#E9DFF5] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-2 text-[12.5px] font-semibold text-[#514064] tabular-nums min-w-[46px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 1.75}
                aria-label="Zoom in"
                className="min-w-[34px] min-h-[34px] inline-flex items-center justify-center rounded-[4px] text-[#352744] hover:bg-[#E9DFF5] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* Download Real PDF */}
            {pdfUrl ? (
              <a
                href={pdfUrl}
                download={downloadFilename}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#514064] text-white text-[13px] font-medium hover:bg-[#352744] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            ) : (
              <span className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#514064]/50 text-white text-[13px] font-medium whitespace-nowrap">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Preparing...</span>
              </span>
            )}

            {/* Open in New Tab */}
            {pdfUrl && (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open PDF in a new tab"
                title="Open PDF in a new tab"
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[#514064]/35 bg-[#FAF7F2]/90 text-[13px] font-medium text-[#352744] hover:bg-[#E9DFF5] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Open Tab</span>
              </a>
            )}

            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF viewer"
              className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-[6px] border border-[#514064]/35 bg-[#FAF7F2]/90 text-[#352744] hover:bg-[#F6EAF0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Centered Document Stage (Soft Ivory / Muted Lavender Surface) */}
        <div
          ref={stageRef}
          className="flex-1 min-h-0 min-w-0 w-full overflow-y-auto overflow-x-auto bg-gradient-to-b from-[#EFE9F5] via-[#F5F0E9] to-[#EDE5F4] p-3 sm:p-6 flex flex-col"
        >
          {(isLoadingDoc || isGenerating) && (
            <div className="my-auto mx-auto flex flex-col items-center gap-3 text-[#514064] py-12">
              <Loader2 className="w-7 h-7 animate-spin text-[#5E478C]" />
              <p className="font-serif italic text-xl">
                {isGenerating
                  ? 'Preparing latest Lavender portfolio PDF...'
                  : 'Opening document pages...'}
              </p>
            </div>
          )}

          {errorMessage && !isLoadingDoc && !isGenerating && (
            <div className="my-auto mx-auto max-w-md stationery-card card-ivory elevation-2 p-6 text-center space-y-4">
              <FileWarning className="w-8 h-8 text-[#8F4A3C] mx-auto" />
              <p className="text-[15px] leading-relaxed text-[#352744]">
                {errorMessage}
              </p>
              {pdfUrl && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={pdfUrl}
                    download={downloadFilename}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#514064] text-white text-[14px] font-medium hover:bg-[#352744]"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-[#514064] text-[#352744] text-[14px] font-medium hover:bg-[#E9DFF5]"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open in New Tab</span>
                  </a>
                </div>
              )}
            </div>
          )}

          {!isLoadingDoc && !errorMessage && pdfDoc && (
            <div className="relative my-auto mx-auto shrink-0 flex flex-col items-center">
              <div className="relative rounded-[4px] bg-white border border-[#514064]/18 shadow-[0_14px_36px_-8px_rgba(53,39,68,0.22),0_4px_12px_rgba(53,39,68,0.08)] overflow-hidden">
                <canvas ref={canvasRef} className="block max-w-none" />
                {isRenderingPage && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#FAF7F2]/45 backdrop-blur-[1px] flex items-center justify-center"
                  >
                    <Loader2 className="w-5 h-5 animate-spin text-[#5E478C]" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Real Rendered Page Thumbnails Strip (only when multi-page) */}
        {!isLoadingDoc && !errorMessage && pdfDoc && numPages > 1 && (
          <footer className="border-t border-[#514064]/18 bg-[#E9DFF5]/65 px-3 sm:px-5 py-2.5 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto shrink-0">
            {Array.from({length: numPages}, (_, i) => i + 1).map((pageNum) => (
              <PageThumbnail
                key={pageNum}
                pdfDoc={pdfDoc}
                pageNumber={pageNum}
                isActive={currentPage === pageNum}
                onSelect={setCurrentPage}
              />
            ))}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
