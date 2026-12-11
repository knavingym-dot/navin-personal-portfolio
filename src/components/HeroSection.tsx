import { useEffect, useState } from 'react';
import { ArrowRight, Download, MapPin, User } from 'lucide-react';
import NeuralCanvas from './NeuralCanvas';
import {
  PORTFOLIO_PROFILE,
  TYPING_ROLES,
  VERIFIED_METRICS,
} from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export default function HeroSection({ onOpenResumeModal }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(TYPING_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [portraitFailed, setPortraitFailed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayedText(TYPING_ROLES[0]);
      return;
    }

    const currentRole = TYPING_ROLES[roleIndex];
    let timeoutId: number;

    if (!isDeleting && displayedText === currentRole) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
    } else {
      const nextLength = displayedText.length + (isDeleting ? -1 : 1);
      const speed = isDeleting ? 34 : 62;
      timeoutId = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, nextLength));
      }, speed);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex]);

  const handleDownloadResume = () => {
    if (PORTFOLIO_PROFILE.resumeUrl) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_PROFILE.resumeUrl;
      link.download = PORTFOLIO_PROFILE.resumeFilename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    onOpenResumeModal();
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-white"
    >
      {/* Subtle atmospheric glow & AI neural node network */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/4 h-[440px] w-[540px] -translate-x-1/2 rounded-full bg-blue-500/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-1/4 h-[360px] w-[440px] rounded-full bg-cyan-500/8 blur-[120px]"
      />
      <NeuralCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-14 pt-10 sm:px-8 sm:pt-14 lg:pb-20 lg:pt-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-600">
              <span className="font-semibold text-slate-900">{PORTFOLIO_PROFILE.name}</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-blue-700">II Year AI &amp; ML</span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-slate-600">
                <MapPin className="h-3.5 w-3.5 text-blue-600" />
                {PORTFOLIO_PROFILE.location}
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
              Aspiring{' '}
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-violet-600 bg-clip-text text-transparent">
                AI &amp; Machine Learning
              </span>{' '}
              Engineer
            </h1>

            {/* Typing Role Line */}
            <div
              className="mt-5 flex min-h-[2rem] items-center font-mono text-base font-medium text-blue-700 sm:text-lg"
              aria-live="polite"
            >
              <span>{displayedText}</span>
              <span
                aria-hidden="true"
                className="ml-1 inline-block h-5 w-0.5 bg-blue-600"
              />
            </div>

            <p className="mt-4 font-display text-lg font-semibold text-slate-800 sm:text-xl">
              {PORTFOLIO_PROFILE.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {PORTFOLIO_PROFILE.shortIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-blue-700 hover:to-cyan-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <Download className="h-4 w-4 text-blue-600" />
                Download Resume
              </button>
            </div>
          </div>

          {/* Right Profile Visual Column */}
          <div className="lg:col-span-5">
            <div className="glass-surface relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-slate-200 p-2 shadow-sm sm:min-h-[420px]">
              <div className="relative h-full w-full overflow-hidden rounded-xl bg-slate-100">
                {!portraitFailed ? (
                  <img
                    src={PORTFOLIO_PROFILE.portraitPath}
                    alt="Portrait of K. Navin, Aspiring AI & Machine Learning Engineer"
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-50 via-white to-blue-50 p-8 text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-slate-200 bg-white text-blue-600">
                      <User className="h-9 w-9" />
                    </div>
                    <p className="font-display text-lg font-semibold text-slate-900">
                      {PORTFOLIO_PROFILE.name}
                    </p>
                    <p className="text-sm text-slate-600">
                      {PORTFOLIO_PROFILE.title}
                    </p>
                  </div>
                )}

                {/* Measured scrim for crisp legibility over photo bottom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-base font-semibold text-white">
                    K. Navin
                  </p>
                  <p className="mt-0.5 text-xs text-slate-200">
                    Dhanalakshmi College of Engineering · AI &amp; ML
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Verified Facts Strip beneath Hero Split */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFIED_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-slate-50/75 px-5 py-4 transition-colors duration-150 hover:border-blue-300"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-blue-700">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-slate-600">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
