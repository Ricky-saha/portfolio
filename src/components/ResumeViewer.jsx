import { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, ZoomIn, ZoomOut } from 'lucide-react';
import Button from './Button';

const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2.5;
const clampZoom = (zoom) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(zoom.toFixed(2))));

// pdf.js is large, so it is only downloaded when the resume page is opened.
async function openPdf(src) {
  const [pdfjs, worker] = await Promise.all([
    import('pdfjs-dist'),
    import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  return pdfjs.getDocument({
    url: src,
    cMapUrl: '/pdfjs/cmaps/',
    cMapPacked: true,
    standardFontDataUrl: '/pdfjs/standard_fonts/',
  }).promise;
}

function PdfPage({ pdf, pageNumber, zoom, width }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let task;

    const render = async () => {
      const page = await pdf.getPage(pageNumber);
      const canvas = canvasRef.current;
      if (cancelled || !canvas) return;
      const dpr = window.devicePixelRatio || 1;
      const scale = (width / page.getViewport({ scale: 1 }).width) * zoom;
      const viewport = page.getViewport({ scale: scale * dpr });
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = `${viewport.width / dpr}px`;
      task = page.render({ canvas, viewport });
      await task.promise;
    };

    // Cancelling an in-flight render rejects its promise, which is expected.
    render().catch((error) => {
      if (!cancelled) console.error('Could not render resume page', error);
    });

    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [pdf, pageNumber, zoom, width]);

  return <canvas ref={canvasRef} className="mx-auto block border border-line" />;
}

export default function ResumeViewer({ src, fileName }) {
  const containerRef = useRef(null);
  const [pdf, setPdf] = useState(null);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    let cancelled = false;
    openPdf(src).then(
      (doc) => !cancelled && setPdf(doc),
      () => !cancelled && setFailed(true),
    );
    return () => {
      cancelled = true;
    };
  }, [src]);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const iconButton =
    'inline-flex size-11 items-center justify-center rounded-sm text-ink transition-colors duration-150 hover:bg-raised disabled:opacity-40 sm:size-9';

  return (
    <div className="overflow-hidden rounded-sm border border-line">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-low px-4 py-2">
        <div className="flex items-center">
          <button type="button" aria-label="Zoom out" disabled={zoom <= MIN_ZOOM} onClick={() => setZoom(clampZoom(zoom - 0.2))} className={iconButton}>
            <ZoomOut size={16} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Reset zoom"
            onClick={() => setZoom(1)}
            className="min-h-11 w-14 font-mono text-label-sm text-muted tabular-nums hover:text-ink sm:min-h-9"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button type="button" aria-label="Zoom in" disabled={zoom >= MAX_ZOOM} onClick={() => setZoom(clampZoom(zoom + 0.2))} className={iconButton}>
            <ZoomIn size={16} strokeWidth={1.5} />
          </button>
        </div>
        <div className="flex gap-2">
          <a href={src} target="_blank" rel="noreferrer" aria-label="Open PDF in a new tab" className={iconButton}>
            <ExternalLink size={16} strokeWidth={1.5} />
          </a>
          <a href={src} download={fileName} aria-label="Download PDF" className={iconButton}>
            <Download size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <div className="max-h-[85vh] overflow-auto bg-low p-3 sm:p-8">
        <div ref={containerRef} className="min-h-64">
          {failed ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center">
              <p className="text-body-md text-muted">The preview couldn’t load. You can still open the PDF directly.</p>
              <Button to={src} target="_blank" rel="noreferrer" variant="secondary">
                Open PDF
              </Button>
            </div>
          ) : pdf && width > 0 ? (
            <div className="flex flex-col gap-4">
              {Array.from({ length: pdf.numPages }, (_, i) => (
                <PdfPage key={i} pdf={pdf} pageNumber={i + 1} zoom={zoom} width={width} />
              ))}
            </div>
          ) : (
            <p className="flex min-h-64 items-center justify-center text-body-md text-muted">Loading resume…</p>
          )}
        </div>
      </div>
    </div>
  );
}
