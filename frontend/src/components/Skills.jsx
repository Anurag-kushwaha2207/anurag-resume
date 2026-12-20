import { motion } from 'framer-motion';
import { Code2, Cpu, Layers, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ICON_MAP = {
  Code2,
  Layers,
  Cpu,
  Wrench,
};

export function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-white py-20 dark:bg-[#0E1320] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#E11D2E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
            Technical Expertise
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] dark:text-white sm:text-4xl">
            Core Engineering <span className="text-[#E11D2E]">Skills</span>
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Full-stack production engineering combined with competitive DSA and privacy-preserving AI fundamentals.
          </p>
        </div>

        {/* 4 Rounded Cards with Icon + Label + Progress Bar */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.iconName] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#FAFAFA] p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E11D2E]/40 dark:border-white/10 dark:bg-[#13192B] dark:shadow-card-dark"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E11D2E]/10 text-[#E11D2E] transition-colors duration-300 group-hover:bg-[#E11D2E] group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-base font-bold text-[#E11D2E]">
                      {group.proficiency}%
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#0B0F1A] dark:text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                    {group.subtitle}
                  </p>

                  {/* Progress Bar */}
                  <div
                    aria-label={`${group.title} proficiency ${group.proficiency}%`}
                    className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
                  >
                    <motion.div
                      initial={reducedMotion ? { width: `${group.proficiency}%` } : { width: 0 }}
                      whileInView={{ width: `${group.proficiency}%` }}
                      viewport={{ once: true, amount: 0.05 }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-[#E11D2E] to-[#FF4D5A]"
                    />
                  </div>
                </div>

                {/* Grouped Skill Pills */}
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200/80 dark:bg-[#0B0F1A] dark:text-slate-200 dark:ring-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
