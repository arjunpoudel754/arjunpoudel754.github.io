import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { RESUME_PDF_URL } from '../data/portfolioData';
import PortfolioImage from './PortfolioImage';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const [showHighlights, setShowHighlights] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      setShowHighlights(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-labelledby="project-modal-title"
      className="w-[calc(100%-32px)] max-w-2xl rounded-2xl bg-surface-card/95 backdrop-blur-xl border border-outline text-on-surface p-6 md:p-8 shadow-2xl m-auto"
    >
      {project && (
        <div>
          <header className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h2 id="project-modal-title" className="font-headline text-2xl font-semibold text-on-surface">
                {project.title}
              </h2>
              <p className="font-mono text-[13px] font-medium text-neon-cyan mt-1">
                {project.stack}
              </p>
            </div>
            <button
              type="button"
              aria-label="Close project details"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface-secondary text-on-surface hover:border-neon-cyan hover:text-neon-cyan cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          {/* Interactive Preview / Architecture Highlights Area */}
          <div className="rounded-2xl bg-surface-secondary border border-outline overflow-hidden mb-6">
            {showHighlights ? (
              <div className="p-6 min-h-[224px] sm:min-h-[256px] flex flex-col justify-between gap-4 bg-gradient-to-br from-surface-secondary via-surface-card to-primary-container/30">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-neon-cyan uppercase tracking-wider">
                    Interactive Architecture Overview
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowHighlights(false)}
                    className="text-xs font-semibold text-on-surface-muted hover:text-neon-cyan cursor-pointer"
                  >
                    Back to Preview
                  </button>
                </div>
                <ul className="space-y-3">
                  {project.highlights?.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-on-surface">
                      <span className="material-symbols-outlined text-neon-cyan text-base mt-0.5 shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-xs text-on-surface-muted font-mono">
                  Repository: github.com/arjunpoudel754
                </div>
              </div>
            ) : (
              <div className="relative h-48 sm:h-64 flex items-center justify-center">
                <PortfolioImage
                  src={project.image}
                  alt={project.title}
                  fallbackTitle={project.title}
                  fallbackIcon="apps"
                  className="w-full h-full object-cover opacity-80"
                />
                <button
                  type="button"
                  onClick={() => setShowHighlights(true)}
                  className="absolute inset-0 bg-surface/55 flex flex-col items-center justify-center gap-2 transition-colors hover:bg-surface/40 cursor-pointer"
                >
                  <span className="w-14 h-14 rounded-full bg-surface-card/90 border border-neon-cyan flex items-center justify-center text-neon-cyan shadow-lg transition-transform hover:scale-105">
                    <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                      play_arrow
                    </span>
                  </span>
                  <span className="text-xs font-medium text-on-surface bg-surface-card/80 px-3 py-1 rounded-full border border-outline">
                    View Project Walkthrough
                  </span>
                </button>
              </div>
            )}
          </div>

          <p className="text-[15px] leading-6 text-on-surface-muted mb-4">{project.fullDesc}</p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.badges.map((badge) => (
              <span
                key={badge}
                className="px-3 py-1 rounded-full bg-surface-secondary border border-outline font-mono text-[13px] text-on-surface"
              >
                {badge}
              </span>
            ))}
          </div>

          <footer className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-outline">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded border border-outline text-on-surface text-sm font-semibold hover:border-neon-cyan hover:text-neon-cyan"
            >
              <span>GitHub</span>
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                arrow_outward
              </span>
            </a>
            <button
              type="button"
              onClick={() => {
                if (project.demo === '#home') {
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setShowHighlights((prev) => !prev);
                }
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-electric-violet-deep text-on-electric-violet-deep text-sm font-semibold hover:bg-electric-violet transition-colors cursor-pointer"
            >
              <span>{showHighlights ? 'Show Visual' : 'Live Demo'}</span>
            </button>
          </footer>
        </div>
      )}
    </dialog>
  );
}

function PdfPageCanvas({ pdfDoc, pageNumber, containerWidth, zoom }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas || !pdfDoc) return;

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = Math.max(260, containerWidth || 720);
        const fitScale = targetWidth / baseViewport.width;
        const cssScale = fitScale * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        const viewport = page.getViewport({ scale: cssScale * dpr });

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(baseViewport.width * cssScale)}px`;
        canvas.style.height = `${Math.floor(baseViewport.height * cssScale)}px`;

        renderTask = page.render({ canvasContext: ctx, viewport });
        await renderTask.promise;
      } catch (err) {
        if (err?.name !== 'RenderingCancelledException') {
          console.error('Failed to render resume page:', err);
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask && typeof renderTask.cancel === 'function') {
        renderTask.cancel();
      }
    };
  }, [pdfDoc, pageNumber, containerWidth, zoom]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Resume page ${pageNumber}`}
      className="block rounded-lg shadow-xl bg-white max-w-full"
    />
  );
}

export function ResumeModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const viewerContainerRef = useRef(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(720);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const el = viewerContainerRef.current;
    if (!el) return undefined;

    const updateWidth = () => {
      const innerWidth = el.clientWidth - 40;
      if (innerWidth > 0) {
        setContainerWidth(Math.min(innerWidth, 800));
      }
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setPdfDoc(null);
      setNumPages(0);
      return undefined;
    }

    let cancelled = false;
    let loadingTask = null;
    let loadedDocument = null;

    async function loadResumePdf() {
      setLoading(true);
      setError('');
      setZoom(1);

      try {
        const response = await fetch(RESUME_PDF_URL, { cache: 'no-store' });
        if (!response.ok) {
          throw new Error(`Unable to load resume (${response.status})`);
        }
        const buffer = await response.arrayBuffer();
        if (cancelled) return;

        loadingTask = pdfjsLib.getDocument({ data: buffer });
        const doc = await loadingTask.promise;
        if (cancelled) {
          if (typeof doc?.cleanup === 'function') {
            doc.cleanup();
          }
          if (loadingTask && typeof loadingTask.destroy === 'function') {
            Promise.resolve(loadingTask.destroy()).catch(() => {});
          }
          return;
        }

        loadedDocument = doc;
        setPdfDoc(doc);
        setNumPages(doc.numPages);
      } catch (err) {
        if (!cancelled) {
          console.error('Error loading resume PDF:', err);
          setError('Could not render resume preview. You can still download the PDF below.');
          setPdfDoc(null);
          setNumPages(0);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadResumePdf();

    return () => {
      cancelled = true;
      if (loadedDocument && typeof loadedDocument.cleanup === 'function') {
        loadedDocument.cleanup();
      }
      if (loadingTask && typeof loadingTask.destroy === 'function') {
        Promise.resolve(loadingTask.destroy()).catch(() => {});
      }
    };
  }, [isOpen]);

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      aria-labelledby="resume-modal-title"
      className="w-[calc(100%-32px)] max-w-4xl rounded-2xl bg-surface-card/95 backdrop-blur-xl border border-outline text-on-surface p-6 md:p-8 shadow-2xl m-auto"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <h2 id="resume-modal-title" className="font-headline text-xl sm:text-2xl font-semibold text-on-surface">
            Soe Myint — Resume
          </h2>
          {numPages > 0 && (
            <span className="font-mono text-xs text-on-surface-muted px-2.5 py-1 rounded-full bg-surface-secondary border border-outline">
              {numPages} {numPages === 1 ? 'page' : 'pages'}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {pdfDoc && (
            <div className="hidden sm:flex items-center rounded border border-outline bg-surface-secondary">
              <button
                type="button"
                aria-label="Zoom out resume"
                onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
                className="px-2.5 py-1.5 text-sm text-on-surface hover:text-neon-cyan cursor-pointer"
              >
                -
              </button>
              <span className="font-mono text-xs text-on-surface-muted px-1.5 min-w-[46px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in resume"
                onClick={() => setZoom((z) => Math.min(2, +(z + 0.15).toFixed(2)))}
                className="px-2.5 py-1.5 text-sm text-on-surface hover:text-neon-cyan cursor-pointer"
              >
                +
              </button>
            </div>
          )}

          <a
            href={RESUME_PDF_URL}
            download="SoeMyint_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-gradient-to-r from-electric-violet-deep to-electric-violet text-on-electric-violet-deep text-sm font-semibold cursor-pointer hover:opacity-95"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              download
            </span>
            <span>Download</span>
          </a>
          <button
            type="button"
            aria-label="Close resume preview"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline bg-surface-secondary text-on-surface hover:border-neon-cyan hover:text-neon-cyan cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>
      </header>

      {isOpen && (
        <div
          ref={viewerContainerRef}
          className="rounded-2xl overflow-auto border border-outline bg-surface-secondary h-[70vh] p-4 sm:p-5 flex flex-col items-center gap-5"
        >
          {loading && (
            <div className="m-auto flex flex-col items-center gap-2 text-on-surface-muted">
              <span className="font-mono text-sm text-neon-cyan">Loading resume...</span>
            </div>
          )}

          {!loading && error && (
            <div className="m-auto text-center space-y-4 max-w-md px-4">
              <p className="text-sm text-on-surface-muted">{error}</p>
              <a
                href={RESUME_PDF_URL}
                download="SoeMyint_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-gradient-to-r from-electric-violet-deep to-electric-violet text-on-electric-violet-deep text-sm font-semibold"
              >
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  download
                </span>
                <span>Download SoeMyint_Resume.pdf</span>
              </a>
            </div>
          )}

          {!loading &&
            !error &&
            pdfDoc &&
            Array.from({ length: numPages }, (_, index) => index + 1).map((pageNumber) => (
              <PdfPageCanvas
                key={pageNumber}
                pdfDoc={pdfDoc}
                pageNumber={pageNumber}
                containerWidth={containerWidth}
                zoom={zoom}
              />
            ))}
        </div>
      )}
    </dialog>
  );
}
