import { useEffect, useRef, useState } from 'react';
import { Download, FileText, Printer, Upload, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PORTFOLIO_PROFILE,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [customResumeUrl, setCustomResumeUrl] = useState<string | null>(null);
  const [customResumeName, setCustomResumeName] = useState<string>('K_Navin_Resume.pdf');

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSelectResume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomResumeUrl(url);
    setCustomResumeName(file.name);
    e.target.value = '';
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm print:hidden"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="font-display text-xl font-bold text-slate-900"
              >
                Resume — {PORTFOLIO_PROFILE.name}
              </h3>
              <p className="text-xs text-slate-500">
                {PORTFOLIO_PROFILE.title}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Verified Profile Summary */}
        <div className="mt-6 space-y-5 text-sm text-slate-600">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-semibold text-blue-600">Education</div>
            <div className="mt-1 font-display text-base font-semibold text-slate-900">
              {EDUCATION[0].institution}
            </div>
            <div className="mt-0.5 text-slate-600">
              Department of {EDUCATION[0].department} · {EDUCATION[0].academicYear}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-semibold text-blue-600">Internship Experience</div>
            <div className="mt-1 font-display text-base font-semibold text-slate-900">
              {EXPERIENCE[0].organization} — {EXPERIENCE[0].role}
            </div>
            <div className="mt-0.5 font-mono text-xs text-slate-500">
              {EXPERIENCE[0].duration} · Project: {EXPERIENCE[0].project}
            </div>
            <p className="mt-2 text-slate-600">{EXPERIENCE[0].description}</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="text-xs font-semibold text-blue-600">
              Verified Certifications ({CERTIFICATIONS.length})
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.id} className="flex items-baseline justify-between gap-3">
                  <span>
                    <strong className="font-semibold text-slate-900">{cert.organization}</strong> — {cert.title}
                  </span>
                  <span className="font-mono text-slate-500 shrink-0">{cert.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Resume Export / Attachment Controls */}
        <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-slate-500">
            Save a clean 1-page PDF summary or attach a custom resume PDF file.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleSelectResume}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-500 hover:bg-slate-50 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Upload className="h-3.5 w-3.5 text-blue-600" />
              Attach PDF
            </button>

            {customResumeUrl ? (
              <a
                href={customResumeUrl}
                download={customResumeName}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Download className="h-3.5 w-3.5" />
                Download Attached PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Printer className="h-3.5 w-3.5" />
                Save / Print PDF
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
