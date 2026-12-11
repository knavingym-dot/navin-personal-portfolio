import { Code2, Cpu, Layers } from 'lucide-react';
import { PORTFOLIO_PROFILE, SKILL_GROUPS } from '../data/portfolioData';

const SKILL_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  ai: Cpu,
  development: Layers,
};

export default function AboutAndSkillsSection() {
  return (
    <>
      {/* Editorial Marquee Divider */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-b border-slate-200 bg-slate-50 py-3"
      >
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wider text-slate-600">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-8">
              <span>Artificial Intelligence</span>
              <span className="text-slate-300">·</span>
              <span>Machine Learning</span>
              <span className="text-slate-300">·</span>
              <span>Generative AI</span>
              <span className="text-slate-300">·</span>
              <span>Reliable AI</span>
              <span className="text-slate-300">·</span>
              <span>Python &amp; C++</span>
              <span className="text-slate-300">·</span>
              <span>Microsoft Copilot Agents</span>
              <span className="text-slate-300">·</span>
              <span>Full-Stack Development</span>
              <span className="text-slate-300">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* About Me Section */}
      <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="text-sm font-semibold text-blue-600">About Me</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Focused on Practical, Intelligent Engineering
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-8">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-3xl text-base leading-relaxed text-slate-600"
                >
                  {paragraph}
                </p>
              ))}

              <div className="grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3">
                <div>
                  <div className="text-xs text-slate-500">Academic Track</div>
                  <div className="mt-1 font-display text-base font-semibold text-slate-900">
                    II Year AI &amp; ML
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Institution</div>
                  <div className="mt-1 font-display text-base font-semibold text-slate-900">
                    Dhanalakshmi College of Engineering
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Primary Interests</div>
                  <div className="mt-1 font-display text-base font-semibold text-slate-900">
                    AI, GenAI &amp; Full-Stack
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider mx-auto max-w-6xl" />

      {/* Technical Skills Section */}
      <section id="skills" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-600">Technical Focus</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Technologies &amp; Areas of Interest
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Core programming languages, artificial intelligence concepts, and web development tools I study and apply across coursework, certifications, and internship training.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => {
              const Icon = SKILL_ICONS[group.id] ?? Cpu;
              return (
                <div
                  key={group.id}
                  className="glass-surface flex flex-col justify-between rounded-2xl border border-slate-200 p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-slate-900">
                        {group.category}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {group.summary}
                    </p>

                    <ul className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                      {group.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="flex items-baseline justify-between gap-4 py-3"
                        >
                          <span className="text-sm font-medium text-slate-900">
                            {skill.name}
                          </span>
                          <span className="text-right text-xs text-slate-500">
                            {skill.context}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
