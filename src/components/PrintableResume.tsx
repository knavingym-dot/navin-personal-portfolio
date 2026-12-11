import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';

export default function PrintableResume() {
  const featuredProject = PROJECTS[0];

  return (
    <aside
      aria-label="Printable Resume"
      className="hidden bg-white text-slate-900 print:block"
    >
      <header className="border-b border-slate-300 pb-4">
        <h1 className="font-display text-3xl font-bold text-slate-900">
          {PORTFOLIO_PROFILE.name}
        </h1>
        <p className="mt-1 text-base font-semibold text-blue-700">
          {PORTFOLIO_PROFILE.title}
        </p>
        <p className="mt-1 text-xs text-slate-600">
          {EDUCATION[0].academicYear} · Department of {EDUCATION[0].department} ·{' '}
          {EDUCATION[0].institution} · {PORTFOLIO_PROFILE.location}
        </p>
      </header>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-slate-500">
          Summary
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
          {PORTFOLIO_PROFILE.shortIntro}
        </p>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-slate-500">
          Education
        </h2>
        <div className="mt-1.5 flex items-baseline justify-between">
          <div>
            <div className="text-sm font-bold text-slate-900">
              {EDUCATION[0].institution}
            </div>
            <div className="text-xs text-slate-700">
              Department of {EDUCATION[0].department} ({EDUCATION[0].academicYear})
            </div>
          </div>
          <div className="text-xs text-slate-600">{EDUCATION[0].location}</div>
        </div>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-slate-500">
          Internship Experience
        </h2>
        <div className="mt-1.5">
          <div className="flex items-baseline justify-between">
            <div className="text-sm font-bold text-slate-900">
              {EXPERIENCE[0].organization} — {EXPERIENCE[0].role}
            </div>
            <div className="font-mono text-xs text-slate-600">
              {EXPERIENCE[0].duration}
            </div>
          </div>
          <div className="text-xs font-medium text-slate-700">
            Project: {EXPERIENCE[0].project}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {EXPERIENCE[0].description}
          </p>
        </div>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-slate-500">
          Projects
        </h2>
        <div className="mt-1.5">
          <div className="flex items-baseline justify-between">
            <div className="text-sm font-bold text-slate-900">
              {featuredProject.title} ({featuredProject.organization})
            </div>
            <div className="font-mono text-xs text-slate-600">
              {featuredProject.timeline}
            </div>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {featuredProject.description}
          </p>
        </div>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-slate-500">
          Technical Focus
        </h2>
        <div className="mt-1.5 space-y-1 text-xs text-slate-700">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id}>
              <strong className="text-slate-900">{group.category}:</strong>{' '}
              {group.items.map((i) => i.name).join(' · ')}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="text-xs font-bold tracking-wider uppercase text-slate-500">
          Verified Certifications ({CERTIFICATIONS.length})
        </h2>
        <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.id} className="flex items-baseline justify-between gap-4">
              <span>
                <strong className="text-slate-900">{cert.organization}</strong> — {cert.title}
              </span>
              <span className="font-mono text-slate-600 shrink-0">{cert.date}</span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
