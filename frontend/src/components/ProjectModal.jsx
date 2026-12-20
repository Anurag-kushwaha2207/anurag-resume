import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';
import { ActionLink } from './ActionLink';
import { SmartImage } from './SmartImage';

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B0F1A]/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-white/15 dark:bg-[#111827]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B0F1A]/75 text-white backdrop-blur-md transition hover:bg-[#E11D2E]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Preview Banner */}
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-[#0B0F1A]">
              <SmartImage
                imageKey={project.imageKey}
                alt={`${project.title} preview`}
                recommendedSize="1280 × 800 px"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#E11D2E]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E11D2E]">
                  {project.category}
                </span>
                {project.highlights?.map((highlight) => (
                  <span
                    key={highlight}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-white/10 dark:text-slate-200"
                  >
                    <Sparkles className="h-3 w-3 text-[#E11D2E]" aria-hidden="true" />
                    {highlight}
                  </span>
                ))}
              </div>

              <h3
                id="project-modal-title"
                className="mt-4 font-display text-2xl font-bold text-[#0B0F1A] dark:text-white sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#E11D2E]">{project.subtitle}</p>

              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              {/* Key Features */}
              {project.features?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B0F1A] dark:text-white">
                    Key Engineering Features
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#E11D2E]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              {project.techStack?.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#0B0F1A] dark:text-white">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-[#FAFAFA] px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-[#0B0F1A] dark:text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
                <ActionLink
                  href={project.links?.github}
                  ariaLabel={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0F1A] transition hover:border-[#0B0F1A] hover:bg-[#0B0F1A] hover:text-white dark:border-white/20 dark:bg-[#0B0F1A] dark:text-white dark:hover:bg-white dark:hover:text-[#0B0F1A]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub Repo</span>
                </ActionLink>

                <ActionLink
                  href={project.links?.liveDemo || project.links?.secondaryUrl}
                  ariaLabel={`${project.title} live demo or model`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-5 py-2.5 text-sm font-semibold text-white shadow-red transition hover:bg-[#BE1222]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{project.links?.secondaryLabel || 'Live Demo'}</span>
                </ActionLink>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
