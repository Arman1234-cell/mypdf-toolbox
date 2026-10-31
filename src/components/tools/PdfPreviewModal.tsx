import { useState, useEffect } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Download,
  ExternalLink,
  SlidersHorizontal,
  FileText,
  Eye,
  Maximize2,
} from "lucide-react";
import type { PdfPagePreview } from "@/lib/pdf/operations";

type Props = {
  pages: PdfPagePreview[];
  pdfUrl: string;
  fileName: string;
  initialPage?: number;
  onClose: () => void;
  onRearrange?: () => void;
  onDownload?: () => void;
};

export function PdfPreviewModal({
  pages,
  pdfUrl,
  fileName,
  initialPage = 1,
  onClose,
  onRearrange,
  onDownload,
}: Props) {
  const [currentPage, setCurrentPage] = useState(
    Math.max(1, Math.min(initialPage, pages.length || 1)),
  );
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<"reader" | "document">("reader");

  const totalPages = pages.length;
  const activePage = pages.find((p) => p.pageNumber === currentPage) || pages[0];

  useEffect(() => {
    setZoom(1);
  }, [currentPage]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else if (e.key === "ArrowRight" && currentPage < totalPages) {
        setCurrentPage((prev) => prev + 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentPage, totalPages, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`PDF Preview of ${fileName}`}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-black/90 p-2 sm:p-4 md:p-6 backdrop-blur-md animate-in fade-in-50 duration-200 select-none"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="w-full max-w-6xl flex flex-wrap items-center justify-between gap-3 bg-[#111c14]/90 border border-white/10 rounded-2xl px-4 py-3 shadow-2xl backdrop-blur-md text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left: Document info & Page Counter */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary ring-1 ring-primary/30">
            <FileText className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-white max-w-[200px] sm:max-w-xs md:max-w-md" title={fileName}>
              {fileName}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              {totalPages > 0 && (
                <span className="inline-flex items-center gap-1 rounded-md bg-primary/20 px-2 py-0.5 text-xs font-extrabold text-primary border border-primary/30">
                  Page {currentPage} of {totalPages}
                </span>
              )}
              <span className="text-xs text-white/50">PDF Document</span>
            </div>
          </div>
        </div>

        {/* Center: View mode toggle */}
        <div className="hidden md:flex items-center rounded-xl bg-white/5 border border-white/10 p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("reader")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              viewMode === "reader"
                ? "bg-primary text-white shadow-sm"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Page Reader
          </button>
          <button
            type="button"
            onClick={() => setViewMode("document")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
              viewMode === "document"
                ? "bg-primary text-white shadow-sm"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Maximize2 className="h-3.5 w-3.5" />
            Full Document
          </button>
        </div>

        {/* Right: Actions (Rearrange, Download, Open Tab, Close) */}
        <div className="flex items-center gap-2">
          {onRearrange && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onRearrange();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-primary hover:border-primary shadow-sm active:scale-95 cursor-pointer"
              title="Return to workspace to change page order"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-primary-light" />
              <span>Rearrange</span>
            </button>
          )}

          {onDownload ? (
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-primary-dark active:scale-95 cursor-pointer"
              title="Download this PDF file"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
          ) : (
            <a
              href={pdfUrl}
              download={fileName}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-white shadow-sm transition-all hover:bg-primary-dark active:scale-95 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </a>
          )}

          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-white/15 hover:text-white transition-colors"
            title="Open in new browser tab"
          >
            <ExternalLink className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-destructive hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Preview Stage */}
      <div
        className="relative my-auto w-full max-w-5xl flex-1 flex items-center justify-center overflow-hidden py-3"
        onClick={(e) => e.stopPropagation()}
      >
        {viewMode === "document" ? (
          <div className="w-full h-[70vh] rounded-2xl overflow-hidden border border-white/10 bg-white shadow-2xl">
            <iframe
              src={pdfUrl}
              title={fileName}
              className="w-full h-full border-0"
            />
          </div>
        ) : (
          <div className="relative flex flex-col items-center justify-center w-full h-full max-h-[72vh]">
            {/* Left Chevron Button */}
            {totalPages > 1 && (
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                aria-label="Previous page"
                className="absolute left-2 sm:left-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#111c14]/80 text-white border border-white/20 shadow-2xl transition-all hover:bg-primary hover:border-primary hover:scale-105 disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            {/* Rendered Page Image (Photo / Page View) */}
            <div className="relative flex items-center justify-center max-w-full max-h-full overflow-auto rounded-2xl p-2">
              {activePage ? (
                <div
                  className="relative transition-transform duration-200"
                  style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                >
                  <img
                    src={activePage.url}
                    alt={`Page ${currentPage}`}
                    draggable={false}
                    className="max-h-[64vh] max-w-full rounded-xl object-contain shadow-2xl ring-1 ring-white/15 bg-white select-none"
                  />
                  <span className="absolute bottom-3 right-3 rounded-lg bg-black/75 px-2.5 py-1 text-xs font-bold text-white shadow-md backdrop-blur-xs">
                    Page {currentPage} of {totalPages}
                  </span>
                </div>
              ) : (
                <div className="w-full h-[60vh] rounded-2xl overflow-hidden border border-white/10 bg-white shadow-2xl">
                  <iframe src={pdfUrl} title={fileName} className="w-full h-full border-0" />
                </div>
              )}
            </div>

            {/* Right Chevron Button */}
            {totalPages > 1 && (
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                aria-label="Next page"
                className="absolute right-2 sm:right-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#111c14]/80 text-white border border-white/20 shadow-2xl transition-all hover:bg-primary hover:border-primary hover:scale-105 disabled:opacity-20 disabled:pointer-events-none cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}

            {/* Zoom Controls floating at bottom of stage */}
            {activePage && (
              <div className="absolute bottom-2 flex items-center gap-1.5 rounded-full bg-[#111c14]/85 border border-white/15 px-3 py-1.5 shadow-2xl backdrop-blur-md text-white text-xs z-20">
                <button
                  type="button"
                  disabled={zoom <= 0.6}
                  onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
                  className="rounded-full p-1 hover:bg-white/15 transition-colors disabled:opacity-30 cursor-pointer"
                  title="Zoom out"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  className="font-bold px-1 hover:text-primary transition-colors text-[11px] cursor-pointer"
                  title="Reset zoom"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  type="button"
                  disabled={zoom >= 2.5}
                  onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
                  className="rounded-full p-1 hover:bg-white/15 transition-colors disabled:opacity-30 cursor-pointer"
                  title="Zoom in"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      {totalPages > 1 && (
        <div
          className="w-full max-w-5xl rounded-2xl bg-[#111c14]/80 border border-white/10 p-2.5 backdrop-blur-md shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-thin">
            {pages.map((p) => {
              const isSelected = p.pageNumber === currentPage;
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(p.pageNumber)}
                  className={`group relative shrink-0 flex flex-col items-center gap-1 rounded-xl p-1.5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary/20 ring-2 ring-primary scale-[1.03]"
                      : "bg-white/5 hover:bg-white/10 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={p.url}
                    alt={`Thumbnail page ${p.pageNumber}`}
                    className="h-14 sm:h-16 w-auto rounded-lg object-contain bg-white shadow-sm"
                  />
                  <span
                    className={`text-[10px] font-extrabold ${
                      isSelected ? "text-primary font-black" : "text-white/60"
                    }`}
                  >
                    Page {p.pageNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
