import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { AnimatedGridBeams } from './AnimatedGridBeams';

export function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#0B0F1A] py-20 text-white sm:py-24"
    >
      <AnimatedGridBeams variant="dark" dense />
      {/* Subtle Red Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-[#E11D2E]/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#E11D2E]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#FF4D5A]">
            Career &amp; Academics
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience &amp; <span className="text-[#E11D2E]">Education</span>
          </h2>
          <p className="mt-2 text-base text-slate-300">
            Hands-on industry internships in IoT/Edge AI and full-stack web engineering alongside Computer Science studies.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Experience Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[#E11D2E]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold">Work Experience</h3>
            </div>

            <div className="relative space-y-6 border-l-2 border-white/15 pl-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative rounded-2xl border border-white/10 bg-[#13192B]/90 p-6 shadow-card-dark transition hover:border-[#E11D2E]/50"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0B0F1A] bg-[#E11D2E] ring-4 ring-[#E11D2E]/25"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-[#E11D2E]" aria-hidden="true" />
                      {exp.period}
                    </span>
                    <span className="rounded-full bg-[#E11D2E]/20 px-3 py-0.5 text-xs font-bold text-[#FF5E6C]">
                      {exp.badge}
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-lg font-bold text-white">{exp.role}</h4>
                  <p className="mt-0.5 text-sm font-semibold text-slate-200">{exp.company}</p>
                  <p className="text-xs text-slate-400">{exp.context}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                    {exp.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D2E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-xs text-slate-300 ring-1 ring-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Cards */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#E11D2E]" aria-hidden="true" />
              <h3 className="font-display text-xl font-bold">Education</h3>
            </div>

            <div className="space-y-5">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={reducedMotion ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-[#13192B]/90 p-6 transition hover:border-[#E11D2E]/50"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5E6C]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {edu.period}
                  </span>
                  <h4 className="mt-2 font-display text-lg font-bold text-white">{edu.degree}</h4>
                  <p className="mt-1 text-sm font-medium text-slate-200">{edu.institution}</p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">{edu.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
