import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, Trophy, Zap } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getImageAsset } from '../utils/media';
import { ActionLink } from './ActionLink';

const ICON_MAP = {
  Trophy,
  Award,
  Zap,
};

export function Achievements() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="achievements"
      className="bg-white py-20 dark:bg-[#0E1320] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E11D2E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
            Recognition &amp; Credentials
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] dark:text-white sm:text-4xl">
            Achievements &amp; <span className="text-[#E11D2E]">Certifications</span>
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            Consistent competitive programming milestones, national hackathons, and cloud/AI credentials.
          </p>
        </div>

        {/* Achievements Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Trophy;
            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-[#FAFAFA] p-6 shadow-card transition hover:-translate-y-1 hover:border-[#E11D2E]/40 dark:border-white/10 dark:bg-[#13192B] dark:shadow-card-dark"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E11D2E] text-white shadow-red">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-[#E11D2E]/10 px-3 py-1 text-xs font-bold text-[#E11D2E]">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#0B0F1A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 pt-3">
                  <ActionLink
                    href={item.url}
                    ariaLabel={item.title}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E11D2E] transition hover:underline"
                  >
                    <span>{item.ctaLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </ActionLink>
                  {item.secondaryUrl && (
                    <ActionLink
                      href={item.secondaryUrl}
                      ariaLabel={`${item.title} — ${item.secondaryLabel}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:text-[#E11D2E] hover:underline dark:text-slate-200"
                    >
                      <span>{item.secondaryLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </ActionLink>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 6 Certifications Grid */}
        <div className="mt-16">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-[#0B0F1A] dark:text-white sm:text-2xl">
              Verified Certifications <span className="text-[#E11D2E]">({CERTIFICATIONS.length})</span>
            </h3>
            <span className="hidden text-xs font-mono text-slate-400 sm:inline">
              Add certificate images in portfolio/images/certificates/
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => {
              const certThumb = getImageAsset(cert.imageKey);
              return (
                <motion.div
                  key={cert.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-[#FAFAFA] p-5 transition hover:border-[#E11D2E]/40 dark:border-white/10 dark:bg-[#13192B]"
                >
                  <div className="flex items-start gap-3">
                    {certThumb ? (
                      <img
                        src={certThumb}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="mt-0.5 h-10 w-12 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-white/15"
                      />
                    ) : (
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E11D2E]/10 text-[#E11D2E]">
                        <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                      </div>
                    )}
                    <div>
                      <p className="font-display text-sm font-bold text-[#0B0F1A] dark:text-white">
                        {cert.title}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Issued by {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <ActionLink
                    href={cert.url}
                    ariaLabel={`Verify ${cert.title} credential`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B0F1A] transition hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-white dark:border-white/15 dark:bg-[#0B0F1A] dark:text-slate-200 dark:hover:border-[#E11D2E] dark:hover:bg-[#E11D2E]"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </ActionLink>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
