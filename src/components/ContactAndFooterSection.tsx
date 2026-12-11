import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG, PORTFOLIO_PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface ContactAndFooterSectionProps {
  prefilledSubject?: string;
  inquiryTriggerCount?: number;
}

export default function ContactAndFooterSection({
  prefilledSubject = '',
  inquiryTriggerCount = 0,
}: ContactAndFooterSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (inquiryTriggerCount === 0) return;
    setSubmittedData(null);
    if (prefilledSubject) {
      setForm((prev) => ({ ...prev, subject: prefilledSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
    return () => window.clearTimeout(timer);
  }, [prefilledSubject, inquiryTriggerCount]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({ ...form });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const focusContactForm = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  return (
    <>
      <section id="contact" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Contact Info */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-blue-600">Get in Touch</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Connect &amp; Collaborate
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Open to AI and Machine Learning learning opportunities, academic collaborations, and software development discussions. Use the form to send a message directly.
              </p>

              <div className="mt-8 space-y-4">
                {CONTACT_CONFIG.email ? (
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="glass-surface flex items-center gap-4 rounded-xl border border-slate-200 p-4 shadow-xs transition-colors hover:border-blue-400"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">Email</div>
                      <div className="truncate text-sm font-medium text-slate-900">
                        {CONTACT_CONFIG.email}
                      </div>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={focusContactForm}
                    className="glass-surface flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left shadow-xs transition-colors hover:border-blue-400"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 shrink-0">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">Direct Email</div>
                      <div className="truncate text-sm font-medium text-slate-900">
                        Send a message via inquiry form
                      </div>
                    </div>
                  </button>
                )}

                {CONTACT_CONFIG.linkedinUrl ? (
                  <a
                    href={CONTACT_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface flex items-center gap-4 rounded-xl border border-slate-200 p-4 shadow-xs transition-colors hover:border-blue-400"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 shrink-0">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">LinkedIn</div>
                      <div className="truncate text-sm font-medium text-slate-900">
                        Connect on LinkedIn
                      </div>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={focusContactForm}
                    className="glass-surface flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left shadow-xs transition-colors hover:border-blue-400"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-blue-600 shrink-0">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">LinkedIn</div>
                      <div className="truncate text-sm font-medium text-slate-900">
                        Request profile link via message
                      </div>
                    </div>
                  </button>
                )}

                {CONTACT_CONFIG.githubUrl ? (
                  <a
                    href={CONTACT_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface flex items-center gap-4 rounded-xl border border-slate-200 p-4 shadow-xs transition-colors hover:border-blue-400"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-violet-700 shrink-0">
                      <Github className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">GitHub</div>
                      <div className="truncate text-sm font-medium text-slate-900">
                        View Repositories
                      </div>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={focusContactForm}
                    className="glass-surface flex w-full items-center gap-4 rounded-xl border border-slate-200 p-4 text-left shadow-xs transition-colors hover:border-blue-400"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-violet-700 shrink-0">
                      <Github className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">GitHub</div>
                      <div className="truncate text-sm font-medium text-slate-900">
                        Request repository access via message
                      </div>
                    </div>
                  </button>
                )}

                <div className="flex items-center gap-2 pt-2 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" />
                  <span>{CONTACT_CONFIG.location} · Dhanalakshmi College of Engineering</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="glass-surface rounded-2xl border border-slate-200 p-6 shadow-xs sm:p-8">
                {submittedData ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                      Message Ready
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                      Thank you, <span className="font-semibold text-slate-900">{submittedData.name}</span>. Your message regarding{' '}
                      <span className="font-medium text-blue-700">&ldquo;{submittedData.subject}&rdquo;</span>{' '}
                      has been validated.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      {CONTACT_CONFIG.email && (
                        <a
                          href={`mailto:${CONTACT_CONFIG.email}?subject=${encodeURIComponent(
                            submittedData.subject
                          )}&body=${encodeURIComponent(
                            `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
                          )}`}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                          <Mail className="h-4 w-4" />
                          Open in Email App
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="inline-flex min-h-[42px] items-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Name
                        </label>
                        <input
                          ref={nameInputRef}
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => handleFieldChange('name', e.target.value)}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                          className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          placeholder="you@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        placeholder="Project inquiry, internship, or collaboration"
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        className="mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                      {errors.subject && (
                        <p
                          id="contact-subject-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        placeholder="Write your message here..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                        className="mt-2 block w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                      {errors.message && (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:from-blue-700 hover:to-cyan-700 sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <div className="font-display text-lg font-bold text-slate-900">
              {PORTFOLIO_PROFILE.name}
            </div>
            <div className="mt-1 text-sm text-slate-600">
              Aspiring AI &amp; ML Engineer · Dhanalakshmi College of Engineering
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600"
          >
            <a href="#about" className="transition-colors hover:text-slate-900">
              About
            </a>
            <a href="#skills" className="transition-colors hover:text-slate-900">
              Skills
            </a>
            <a href="#projects" className="transition-colors hover:text-slate-900">
              Projects
            </a>
            <a href="#certifications" className="transition-colors hover:text-slate-900">
              Certifications
            </a>
            <a href="#contact" className="transition-colors hover:text-slate-900">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {CONTACT_CONFIG.githubUrl ? (
              <a
                href={CONTACT_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={focusContactForm}
                aria-label="Inquire about GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Github className="h-4 w-4" />
              </button>
            )}

            {CONTACT_CONFIG.linkedinUrl ? (
              <a
                href={CONTACT_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={focusContactForm}
                aria-label="Inquire about LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Linkedin className="h-4 w-4" />
              </button>
            )}

            {CONTACT_CONFIG.email ? (
              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                aria-label="Email contact"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Mail className="h-4 w-4" />
              </a>
            ) : (
              <button
                type="button"
                onClick={focusContactForm}
                aria-label="Send an email inquiry"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <Mail className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-slate-200 px-5 pt-6 text-xs text-slate-500 sm:px-8">
          &copy; {currentYear} {PORTFOLIO_PROFILE.name}. All rights reserved.
        </div>
      </footer>
    </>
  );
}
