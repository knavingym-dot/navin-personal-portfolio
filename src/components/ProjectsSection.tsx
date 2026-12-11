import { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, Sparkles, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onRequestProjectInquiry: (projectTitle: string) => void;
}

export default function ProjectsSection({
  onRequestProjectInquiry,
}: ProjectsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  const featuredProject = PROJECTS[0];
  const upcomingProjects = PROJECTS.slice(1);

  useEffect(() => {
    if (!previewProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewProject]);

  const handleGitHubClick = (project: ProjectItem) => {
    if (project.githubUrl.trim()) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onRequestProjectInquiry(project.title);
  };

  const handleLivePreviewClick = (project: ProjectItem) => {
    if (project.liveDemoUrl.trim()) {
      window.open(project.liveDemoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setPreviewProject(project);
  };

  return (
    <section id="projects" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-blue-600">Selected Work</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Projects &amp; Upcoming Builds
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Verified internship engineering alongside upcoming AI &amp; Machine Learning explorations.
          </p>
        </div>

        {/* Featured Verified Internship Project */}
        <article className="glass-surface mt-12 overflow-hidden rounded-2xl border border-slate-200 shadow-xs transition-all duration-200 hover:border-blue-400 hover:shadow-md">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Project Visual Preview */}
            <div className="relative min-h-[260px] overflow-hidden bg-slate-100 lg:col-span-6 lg:min-h-[360px]">
              {featuredProject.previewImage && !failedImages[featuredProject.id] ? (
                <img
                  src={featuredProject.previewImage}
                  alt="Custom Poster Generator internship project preview"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({
                      ...prev,
                      [featuredProject.id]: true,
                    }))
                  }
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-8 text-center">
                  <Sparkles className="h-8 w-8 text-blue-600" />
                  <p className="mt-3 font-display text-xl font-semibold text-slate-900">
                    {featuredProject.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {featuredProject.organization}
                  </p>
                </div>
              )}
            </div>

            {/* Project Details */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-blue-700">
                  <span>{featuredProject.organization}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-600">
                    {featuredProject.timeline}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">{featuredProject.status}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  {featuredProject.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  {featuredProject.description}
                </p>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <div className="text-xs font-medium text-slate-500">
                    Technologies Used
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-800">
                    {featuredProject.technologies.map((tech, idx) => (
                      <span key={tech} className="inline-flex items-center gap-3">
                        <span>{tech}</span>
                        {idx < featuredProject.technologies.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleGitHubClick(featuredProject)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:border-blue-500 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <FolderGit2 className="h-4 w-4 text-blue-600" />
                  {featuredProject.githubUrl ? 'GitHub Repository' : 'Request Source Info'}
                </button>

                <button
                  type="button"
                  onClick={() => handleLivePreviewClick(featuredProject)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <ExternalLink className="h-4 w-4" />
                  {featuredProject.liveDemoUrl ? 'Live Demo' : 'View Project Preview'}
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Upcoming AI & ML Roadmap Tracks */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {upcomingProjects.map((project) => (
            <article
              key={project.id}
              className="glass-surface flex flex-col justify-between rounded-2xl border border-slate-200 p-6 shadow-xs transition-all duration-200 hover:border-violet-300 hover:shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-violet-700">
                    {project.organization}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span>{project.timeline}</span>
                </div>

                <h3 className="mt-3 font-display text-xl font-semibold text-slate-900">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-200 pt-4 text-xs font-medium text-slate-600">
                {project.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-2.5">
                    <span>{tech}</span>
                    {idx < project.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Project Preview Modal */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-preview-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-blue-700">
                  <span>{previewProject.organization}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {previewProject.timeline}
                  </span>
                </div>
                <h3
                  id="project-preview-title"
                  className="mt-1 font-display text-xl font-bold text-slate-900"
                >
                  {previewProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-slate-50 p-6">
              {previewProject.previewImage && !failedImages[previewProject.id] && (
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <img
                    src={previewProject.previewImage}
                    alt={`${previewProject.title} preview`}
                    referrerPolicy="no-referrer"
                    className="max-h-[52vh] w-full object-cover"
                  />
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-slate-600">
                {previewProject.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-700">
                <span className="text-slate-500">Focus Stack:</span>
                {previewProject.technologies.map((tech, idx) => (
                  <span key={tech} className="inline-flex items-center gap-3">
                    <span>{tech}</span>
                    {idx < previewProject.technologies.length - 1 && (
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    const title = previewProject.title;
                    setPreviewProject(null);
                    onRequestProjectInquiry(title);
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Inquire About Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
