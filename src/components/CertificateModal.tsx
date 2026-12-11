import { useEffect, useRef, useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Upload,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CertificateItem } from '../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  currentIndex: number;
  totalCount: number;
  activeImageSrc: string | null;
  hasCustomImage: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onAttachImage: (certId: string, dataUrl: string) => void;
  onClearCustomImage: (certId: string) => void;
}

export default function CertificateModal({
  certificate,
  currentIndex,
  totalCount,
  activeImageSrc,
  hasCustomImage,
  onClose,
  onPrev,
  onNext,
  onAttachImage,
  onClearCustomImage,
}: CertificateModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose, onPrev, onNext]);

  if (!certificate) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAttachImage(certificate.id, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-blue-700">
              <span>{certificate.organization}</span>
              {certificate.conductedBy && (
                <>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-600">{certificate.conductedBy}</span>
                </>
              )}
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-mono tabular-nums text-slate-600">
                {certificate.date}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-mono tabular-nums text-slate-500">
                {currentIndex + 1} / {totalCount}
              </span>
            </div>
            <h3
              id="certificate-modal-title"
              className="mt-1 font-display text-lg font-bold text-slate-900 sm:text-xl"
            >
              {certificate.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeImageSrc && (
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Fit image to screen' : 'Zoom into certificate image'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {zoomed ? <ZoomOut className="h-4 w-4" /> : <ZoomIn className="h-4 w-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous certificate"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next certificate"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Certificate Media / Archival Credential View */}
        <div className="flex-1 overflow-y-auto bg-slate-50 p-5 sm:p-8">
          {activeImageSrc ? (
            <div className="flex items-center justify-center overflow-auto rounded-xl border border-slate-200 bg-white p-3">
              <img
                src={activeImageSrc}
                alt={`${certificate.title} issued by ${certificate.organization}`}
                referrerPolicy="no-referrer"
                className={`rounded-lg object-contain transition-transform duration-200 ${
                  zoomed ? 'max-h-none w-full scale-125 origin-top' : 'max-h-[58vh] w-auto'
                }`}
              />
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-blue-50/70 p-8 text-center shadow-xs sm:p-12">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-600">
                <Award className="h-7 w-7" />
              </div>

              <div className="mt-5 text-xs font-semibold tracking-wider text-blue-700">
                {certificate.organization}
                {certificate.conductedBy ? ` · ${certificate.conductedBy}` : ''}
              </div>

              <h4 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                {certificate.title}
              </h4>

              <div className="mt-4 text-sm text-slate-600">
                Awarded to <span className="font-semibold text-slate-900">K. Navin</span>
              </div>

              <div className="mt-2 font-mono text-xs tabular-nums text-slate-500">
                {certificate.date} · {certificate.category}
              </div>

              <p className="mx-auto mt-6 max-w-xl border-t border-slate-200 pt-5 text-sm leading-relaxed text-slate-600">
                {certificate.credentialSummary}
              </p>
            </div>
          )}

          {/* Description & Original Image Attachment Control */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm text-slate-600">
              {certificate.credentialSummary}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Upload className="h-3.5 w-3.5 text-blue-600" />
                {activeImageSrc ? 'Replace Image' : 'Attach Original Image'}
              </button>

              {hasCustomImage && (
                <button
                  type="button"
                  onClick={() => onClearCustomImage(certificate.id)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
