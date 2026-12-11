import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export default function ExperienceEducationSection() {
  return (
    <section id="experience" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-blue-600">Experience</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Internship Timeline
                </h2>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {EXPERIENCE.map((item) => (
                <article
                  key={item.id}
                  className="glass-surface rounded-2xl border border-slate-200 p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-blue-700">
                      {item.organization}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-slate-500">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                    {item.role}
                  </h3>

                  <div className="mt-2 text-sm text-slate-600">
                    Project:{' '}
                    <span className="font-semibold text-slate-900">{item.project}</span>
                  </div>

                  <p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div id="education" className="scroll-mt-20">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-violet-700">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-violet-700">Education</p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Academic Background
                </h2>
              </div>
            </div>

            <div className="mt-8 space-y-6">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.id}
                  className="glass-surface rounded-2xl border border-slate-200 p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-violet-700">
                      {edu.academicYear}
                    </span>
                    <span className="text-xs text-slate-500">{edu.location}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                    {edu.institution}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-700">
                    Department of {edu.department}
                  </p>

                  <div className="mt-4 border-t border-slate-200 pt-4">
                    <div className="text-xs font-medium text-slate-500">
                      Core Areas of Study &amp; Interest
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-700">
                      {edu.focusAreas.map((area, idx) => (
                        <span key={area} className="inline-flex items-center gap-2.5">
                          <span>{area}</span>
                          {idx < edu.focusAreas.length - 1 && (
                            <span aria-hidden="true" className="text-slate-300">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
