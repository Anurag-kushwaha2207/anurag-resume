import { motion } from 'framer-motion';
import { BookOpen, ExternalLink, GraduationCap, Shield } from 'lucide-react';
import { LINKS } from '../data/links';
import { PUBLICATIONS } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ActionLink } from './ActionLink';

export function Publications() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="publications"
      className="overflow-hidden bg-[#FAFAFA] py-20 dark:bg-[#0B0F1A] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#E11D2E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
              Academic Research
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] dark:text-white sm:text-4xl">
              Research <span className="text-[#E11D2E]">Publications</span>
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Peer-reviewed work on Differential Privacy for healthcare data and wearable IoT telemetry.
            </p>
          </div>

          <ActionLink
            href={LINKS.social.scholar}
            ariaLabel="View Google Scholar profile"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B0F1A] shadow-sm transition hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-white dark:border-white/15 dark:bg-[#13192B] dark:text-white dark:hover:border-[#E11D2E] dark:hover:bg-[#E11D2E]"
          >
            <GraduationCap className="h-4 w-4 text-[#E11D2E] group-hover:text-white" aria-hidden="true" />
            <span>Google Scholar</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </ActionLink>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PUBLICATIONS.map((pub, index) => (
            <motion.article
              key={pub.id}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:border-[#E11D2E]/40 dark:border-white/10 dark:bg-[#13192B] dark:shadow-card-dark sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D2E]/10 px-3 py-1 text-xs font-bold text-[#E11D2E]">
                    <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                    {pub.type}
                  </span>
                  <BookOpen className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </div>

                <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#0B0F1A] dark:text-white">
                  {pub.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#E11D2E]">{pub.venue}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pub.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                <span className="min-w-0 break-all font-mono text-xs text-slate-500 dark:text-slate-400">
                  {pub.doiLabel}
                </span>

                <ActionLink
                  href={pub.url}
                  ariaLabel={`Read paper: ${pub.title}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B0F1A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#E11D2E] dark:bg-white dark:text-[#0B0F1A] dark:hover:bg-[#E11D2E] dark:hover:text-white"
                >
                  <span>View Publication</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </ActionLink>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
