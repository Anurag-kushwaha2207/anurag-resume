import { motion } from 'framer-motion';
import { ArrowRight, Globe2, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE, STATS } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { handleSectionLink } from '../utils/scroll';
import { AnimatedGridBeams } from './AnimatedGridBeams';
import { MagneticButton } from './MagneticButton';
import { SmartImage } from './SmartImage';

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FAFAFA] py-20 dark:bg-[#0B0F1A] sm:py-24"
    >
      <AnimatedGridBeams variant="light" dense={false} />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Photo in Blob Shape + Floating Experience Badge */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="relative flex justify-center lg:col-span-5"
        >
          <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96">
            <div
              aria-hidden="true"
              className="animate-blob-morph absolute -inset-3 bg-gradient-to-tr from-[#0B0F1A] via-[#1F2937] to-[#E11D2E] opacity-90 dark:from-[#E11D2E] dark:to-[#13192B]"
            />
            <div className="animate-blob-morph relative h-full w-full overflow-hidden bg-white shadow-2xl dark:bg-[#13192B]">
              <SmartImage
                imageKey="profile/about.jpg"
                alt="Anurag Singh (Anurag Kushwaha) developer photo"
                recommendedSize="800 × 960 px"
                imgClassName="h-full w-full object-cover object-[42%_center]"
              />
            </div>

            {/* Floating Experience Badge */}
            <div className="animate-float-slow absolute -bottom-3 right-0 rounded-2xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-card dark:border-white/15 dark:bg-[#13192B] sm:-right-2 sm:px-4 sm:py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E11D2E] text-white">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#0B0F1A] dark:text-white">
                    2 Internships
                  </p>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    JAVICS &amp; OIB-SIP
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Narrative + Stats Row + CTA */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <span className="inline-block rounded-full bg-[#E11D2E]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
            About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B0F1A] dark:text-white sm:text-4xl">
            Engineering Scalable Apps &amp;{' '}
            <span className="text-[#E11D2E]">Privacy-First AI</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.aboutSummary}
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 dark:border-white/10 dark:bg-[#13192B] dark:text-slate-200">
              <MapPin className="h-4 w-4 text-[#E11D2E]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-slate-700 dark:border-white/10 dark:bg-[#13192B] dark:text-slate-200">
              <Globe2 className="h-4 w-4 text-[#E11D2E]" aria-hidden="true" />
              <span>
                Spoken: {PROFILE.languagesSpoken.map((l) => `${l.language} (${l.proficiency})`).join(', ')}
              </span>
            </div>
          </div>

          {/* 6-Stat Row */}
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-[#E11D2E]/40 dark:border-white/10 dark:bg-[#13192B]"
              >
                <p className="font-display text-2xl font-extrabold text-[#E11D2E] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => handleSectionLink(e, '#contact')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#E11D2E] px-6 py-3.5 text-sm font-semibold text-white shadow-red transition hover:bg-[#BE1222]"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
