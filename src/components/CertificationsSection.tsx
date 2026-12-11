import { useEffect, useMemo, useState } from 'react';
import { Award, Eye } from 'lucide-react';
import {
  CERTIFICATIONS,
  CertificateCategory,
  CertificateItem,
} from '../data/portfolioData';
import CertificateModal from './CertificateModal';

const CATEGORIES: CertificateCategory[] = [
  'All',
  'AI & Copilot',
  'Programming',
  'Internship',
  'Communication',
];

const STORAGE_KEY = 'k_navin_custom_certificate_images_v1';

export default function CertificationsSection() {
  const [activeCategory, setActiveCategory] = useState<CertificateCategory>('All');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [failedDefaults, setFailedDefaults] = useState<Record<string, boolean>>({});
  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customImages));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [customImages]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CertificateCategory, number> = {
      All: CERTIFICATIONS.length,
      'AI & Copilot': 0,
      Programming: 0,
      Internship: 0,
      Communication: 0,
    };
    for (const cert of CERTIFICATIONS) {
      counts[cert.category] += 1;
    }
    return counts;
  }, []);

  const filteredCerts = useMemo(() => {
    if (activeCategory === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.category === activeCategory);
  }, [activeCategory]);

  const getActiveImageSrc = (cert: CertificateItem): string | null => {
    if (customImages[cert.id]) return customImages[cert.id];
    if (cert.defaultImagePath && !failedDefaults[cert.id]) {
      return cert.defaultImagePath;
    }
    return null;
  };

  const selectedIndex = useMemo(() => {
    if (!selectedCert) return 0;
    const idx = filteredCerts.findIndex((c) => c.id === selectedCert.id);
    return idx >= 0 ? idx : 0;
  }, [selectedCert, filteredCerts]);

  const handlePrev = () => {
    if (!selectedCert || filteredCerts.length === 0) return;
    const prevIndex = (selectedIndex - 1 + filteredCerts.length) % filteredCerts.length;
    setSelectedCert(filteredCerts[prevIndex]);
  };

  const handleNext = () => {
    if (!selectedCert || filteredCerts.length === 0) return;
    const nextIndex = (selectedIndex + 1) % filteredCerts.length;
    setSelectedCert(filteredCerts[nextIndex]);
  };

  const handleAttachImage = (certId: string, dataUrl: string) => {
    setCustomImages((prev) => ({ ...prev, [certId]: dataUrl }));
  };

  const handleClearCustomImage = (certId: string) => {
    setCustomImages((prev) => {
      const next = { ...prev };
      delete next[certId];
      return next;
    });
  };

  return (
    <section id="certifications" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">
              Verified Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Certifications &amp; Achievements
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Seven completed certifications spanning Python, C++, Microsoft Copilot Agents, Reliable AI with IBM India Research, communication, and internship training.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter certifications by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {category}{' '}
                  <span className="ml-1 font-mono tabular-nums text-slate-400">
                    ({categoryCounts[category]})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Certificate Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCerts.map((cert) => {
            const imageSrc = getActiveImageSrc(cert);
            return (
              <article
                key={cert.id}
                className="glass-surface group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
              >
                <div>
                  {/* Certificate Image or Archival Credential Plate */}
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    aria-label={`View certificate: ${cert.title}`}
                    className="relative block aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-slate-50 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
                  >
                    {imageSrc ? (
                      <img
                        src={imageSrc}
                        alt={`${cert.title} — ${cert.organization}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedDefaults((prev) => ({
                            ...prev,
                            [cert.id]: true,
                          }))
                        }
                        className="h-full w-full object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-slate-50 via-white to-blue-50/70 p-6">
                        <div className="flex items-start justify-between gap-3">
                          <span className="text-xs font-semibold tracking-wide text-blue-700">
                            {cert.organization}
                          </span>
                          <Award className="h-5 w-5 text-blue-600 shrink-0" />
                        </div>

                        <div>
                          <div className="font-display text-base font-semibold leading-snug text-slate-900">
                            {cert.title}
                          </div>
                          {cert.conductedBy && (
                            <div className="mt-1.5 text-xs text-slate-600">
                              {cert.conductedBy}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between border-t border-slate-200 pt-3 font-mono text-[11px] tabular-nums text-slate-500">
                          <span>K. Navin</span>
                          <span>{cert.date}</span>
                        </div>
                      </div>
                    )}
                  </button>

                  {/* Card Text Body */}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-blue-700">
                        {cert.organization}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{cert.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.category}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-slate-900">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Eye className="h-4 w-4 text-blue-600" />
                    View Certificate
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <CertificateModal
        certificate={selectedCert}
        currentIndex={selectedIndex}
        totalCount={filteredCerts.length}
        activeImageSrc={selectedCert ? getActiveImageSrc(selectedCert) : null}
        hasCustomImage={Boolean(selectedCert && customImages[selectedCert.id])}
        onClose={() => setSelectedCert(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onAttachImage={handleAttachImage}
        onClearCustomImage={handleClearCustomImage}
      />
    </section>
  );
}
