import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROJECTS, hydrateProjectsWithLinks } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useTilt } from '../hooks/useTilt';
import { trackEvent } from '../utils/analytics';
import { ActionLink } from './ActionLink';
import { ProjectModal } from './ProjectModal';
import { SmartImage } from './SmartImage';

function ProjectCard({ project, index, onSelect, reducedMotion }) {
  const { cardRef, tiltStyle, handlers } = useTilt({
    maxTilt: 8,
    scale: 1.015,
    disabled: reducedMotion,
  });

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <div
        ref={cardRef}
        {...handlers}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        role="button"
        tabIndex={0}
        data-cursor="pointer"
        style={{
          transform: tiltStyle.transform,
          transition: 'transform 200ms ease-out',
        }}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-emerald-500/25 p-[2.5px] shadow-[0_14px_38px_-12px_rgba(16,185,129,0.3)] transition-shadow duration-300 hover:shadow-[0_20px_50px_-10px_rgba(34,197,94,0.55)] dark:bg-emerald-400/20"
      >
        {/* Revolving Shining Green Border Beam */}
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className="project-green-beam pointer-events-none"
            style={{ animationDelay: `${index * -1.05}s` }}
          />
        )}

        {/* Inner Card Surface */}
        <div className="relative z-10 flex h-full w-full flex-col overflow-hidden rounded-[calc(1.5rem-2.5px)] bg-white dark:bg-[#13192B]">
          {/* Dynamic Glare Overlay */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
              style={{
                opacity: tiltStyle.glareOpacity,
                background: `radial-gradient(circle at ${tiltStyle.glareX}% ${tiltStyle.glareY}%, rgba(255,255,255,0.45), transparent 60%)`,
              }}
            />
          )}

          {/* Image Preview */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-[#0B0F1A]">
            <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
              <SmartImage
                imageKey={project.imageKey}
                alt={`${project.title} screenshot`}
                recommendedSize="1280 × 800 px"
              />
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
            <div>
              <span className="mb-2.5 inline-block rounded-full bg-[#0B0F1A]/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white dark:bg-white/10">
                {project.category}
              </span>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0B0F1A] transition-colors group-hover:text-[#E11D2E] dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
                    {project.subtitle}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-[#FAFAFA] text-[#0B0F1A] transition-all group-hover:border-[#E11D2E] group-hover:bg-[#E11D2E] group-hover:text-white dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white"
                >
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.summary}
              </p>
            </div>

            {/* Tech Stack Tags */}
            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 dark:border-white/10">
              {project.techStack?.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-[#0B0F1A] dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
              {project.techStack?.length > 5 && (
                <span className="rounded-md bg-[#E11D2E]/10 px-2.5 py-1 font-mono text-xs font-semibold text-[#E11D2E]">
                  +{project.techStack.length - 5}
                </span>
              )}
            </div>

            {/* Direct Card Links */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2"
            >
              <div className="flex flex-wrap items-center gap-2">
                <ActionLink
                  href={project.links?.github}
                  ariaLabel={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#FAFAFA] px-3 py-1.5 text-xs font-semibold text-[#0B0F1A] transition hover:border-[#0B0F1A] hover:bg-[#0B0F1A] hover:text-white dark:border-white/15 dark:bg-[#0B0F1A] dark:text-white dark:hover:bg-white dark:hover:text-[#0B0F1A]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </ActionLink>

                <ActionLink
                  href={project.links?.liveDemo || project.links?.secondaryUrl}
                  ariaLabel={`${project.title} live demo or model`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#E11D2E] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#BE1222]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.links?.secondaryLabel || 'Live Demo'}</span>
                </ActionLink>
              </div>

              <button
                type="button"
                onClick={() => onSelect(project)}
                className="text-xs font-semibold text-slate-500 transition hover:text-[#E11D2E] dark:text-slate-400"
              >
                Details &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const reducedMotion = useReducedMotion();
  const projects = useMemo(() => hydrateProjectsWithLinks(PROJECTS), []);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleSelectProject = (project) => {
    trackEvent('project_open', {
      project_slug: project.slug,
      project_title: project.title,
    });
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="overflow-hidden bg-white py-20 dark:bg-[#0E1320] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#E11D2E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
              Selected Works
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] dark:text-white sm:text-4xl">
              Featured <span className="text-[#E11D2E]">Projects</span>
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-300">
              Click any project card to inspect full architecture, features, and links.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-[#FAFAFA] px-3.5 py-1.5 text-xs font-medium text-slate-500 dark:border-white/10 dark:bg-[#13192B] dark:text-slate-400">
            <Layers className="h-3.5 w-3.5 text-[#E11D2E]" aria-hidden="true" />
            <span>{projects.length} Featured Builds</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug || project.title}
              project={project}
              index={index}
              onSelect={handleSelectProject}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
