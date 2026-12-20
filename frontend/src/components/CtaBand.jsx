import { motion } from 'framer-motion';
import { ArrowRight, Github } from 'lucide-react';
import { LINKS } from '../data/links';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { handleSectionLink } from '../utils/scroll';
import { ActionLink } from './ActionLink';
import { AnimatedGridBeams } from './AnimatedGridBeams';
import { MagneticButton } from './MagneticButton';

export function CtaBand() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Project Collaboration Call to Action"
      className="relative overflow-hidden bg-[#0B0F1A] py-20 text-white sm:py-24"
    >
      <AnimatedGridBeams variant="dark" dense={false} />
      {/* Signature Bold Red Geometric Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#E11D2E] opacity-25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-[38%] bg-[#E11D2E]/90 opacity-20 rotate-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-16 hidden h-28 w-28 rounded-full border-[10px] border-[#E11D2E]/35 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-14 top-8 hidden h-16 w-16 rotate-45 rounded-2xl border-4 border-[#E11D2E]/40 lg:block"
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.55 }}
        className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
      >
        <span className="inline-block rounded-full border border-[#E11D2E]/40 bg-[#E11D2E]/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#FF5E6C]">
          Open for Collaboration &amp; Summer 2027 SWE Internships
        </span>
        <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Got a Project in <span className="text-[#E11D2E]">Mind?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Whether it&apos;s a full-stack web platform, real-time geospatial system, or privacy-preserving AI research—let&apos;s engineer something impactful together.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton>
            <a
              href="#contact"
              onClick={(e) => handleSectionLink(e, '#contact')}
              className="inline-flex items-center gap-2.5 rounded-xl bg-[#E11D2E] px-7 py-3.5 text-sm font-semibold text-white shadow-red transition hover:bg-[#BE1222]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <ActionLink
              href={LINKS.social.github}
              ariaLabel="Explore GitHub repositories"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white hover:bg-white hover:text-[#0B0F1A]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>Explore GitHub</span>
            </ActionLink>
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
