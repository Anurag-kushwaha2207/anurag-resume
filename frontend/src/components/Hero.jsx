import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Code2, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { LINKS } from '../data/links';
import { PROFILE } from '../data/resume';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getHeroVideoAsset } from '../utils/media';
import { handleSectionLink } from '../utils/scroll';
import { ActionLink } from './ActionLink';
import { AnimatedGridBeams } from './AnimatedGridBeams';
import { MagneticButton } from './MagneticButton';
import { SmartImage } from './SmartImage';

const Hero3D = lazy(() => import('./Hero3D'));

export function Hero() {
  const reducedMotion = useReducedMotion();
  const heroVideoSrc = getHeroVideoAsset();
  const [mount3D, setMount3D] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setMount3D(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  const socialItems = [
    { label: 'GitHub', href: LINKS.social.github, icon: Github },
    { label: 'LinkedIn', href: LINKS.social.linkedin, icon: Linkedin },
    { label: 'LeetCode', href: LINKS.social.leetcode, icon: Code2 },
    { label: 'Email', href: LINKS.social.email, icon: Mail },
  ];

  const fadeUp = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#FAFAFA] pb-12 pt-24 dark:bg-[#0B0F1A] sm:pb-20 sm:pt-28"
    >
      {/* Background Layer: optional /images/hero-bg.mp4 or animated gradient mesh */}
      {heroVideoSrc ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover opacity-20 dark:opacity-25"
            src={heroVideoSrc}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAFA]/75 via-[#FAFAFA]/80 to-[#FAFAFA] dark:from-[#0B0F1A]/75 dark:via-[#0B0F1A]/85 dark:to-[#0B0F1A]" />
        </div>
      ) : (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="animate-gradient-mesh absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#E11D2E]/10 blur-3xl dark:bg-[#E11D2E]/15" />
          <div className="animate-gradient-mesh absolute -bottom-24 right-0 h-[28rem] w-[28rem] rounded-full bg-rose-200/40 blur-3xl dark:bg-[#E11D2E]/10" />
          <AnimatedGridBeams variant="light" dense />
        </div>
      )}

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content Column */}
        <div className="lg:col-span-6">
          <motion.div {...fadeUp(0.05)} className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E11D2E]/25 bg-white/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E11D2E] shadow-sm dark:bg-[#13192B]/90">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>HELLO, I&apos;M</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.12)}
            className="font-display text-4xl font-extrabold tracking-tight text-[#0B0F1A] dark:text-white sm:text-5xl lg:text-6xl"
          >
            {PROFILE.firstName}{' '}
            <span className="text-[#E11D2E]">{PROFILE.lastName}</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mt-3 font-display text-lg font-semibold text-slate-700 dark:text-slate-200 sm:text-xl"
          >
            {PROFILE.title}
          </motion.p>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300"
          >
            {PROFILE.heroIntro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp(0.36)} className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href="#projects"
                onClick={(e) => handleSectionLink(e, '#projects')}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#E11D2E] px-6 py-3.5 text-sm font-semibold text-white shadow-red transition hover:bg-[#BE1222]"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => handleSectionLink(e, '#contact')}
                className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0B0F1A] bg-transparent px-6 py-3 text-sm font-semibold text-[#0B0F1A] transition hover:bg-[#0B0F1A] hover:text-white dark:border-white/40 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-[#0B0F1A]"
              >
                <span>Hire Me</span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Social Links */}
          <motion.div {...fadeUp(0.44)} className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Connect:
            </span>
            {socialItems.map(({ label, href, icon: Icon }) => (
              <ActionLink
                key={label}
                href={href}
                ariaLabel={label}
                title={label}
                className="group flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B0F1A] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-white dark:border-white/15 dark:bg-[#13192B] dark:text-slate-200 dark:hover:border-[#E11D2E] dark:hover:bg-[#E11D2E]"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </ActionLink>
            ))}
          </motion.div>
        </div>

        {/* Right Visual Column: 3D Stage + Photo in Red Organic Blob + Handwritten Tagline */}
        <motion.div
          {...(reducedMotion
            ? {}
            : {
                initial: { opacity: 0, scale: 0.94 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.7, delay: 0.15 },
              })}
          className="relative flex min-h-[340px] items-center justify-center sm:min-h-[430px] lg:col-span-6 lg:min-h-[540px]"
        >
          {/* Live React Three Fiber 3D Scene (deferred slightly for instant First Paint) */}
          {mount3D && (
            <Suspense fallback={null}>
              <Hero3D />
            </Suspense>
          )}

          {/* Center Red Organic Blob with Photo */}
          <div className="relative z-20 flex flex-col items-center">
            <div className="relative h-60 w-60 sm:h-80 sm:w-80">
              {/* Outer animated red blob backdrop */}
              <div
                aria-hidden="true"
                className="animate-blob-morph absolute -inset-3 bg-gradient-to-br from-[#E11D2E] via-[#FF3B4E] to-[#991B1B] opacity-90 shadow-red"
              />
              {/* Dark ring contrast accent */}
              <div
                aria-hidden="true"
                className="animate-blob-morph absolute -inset-1 border-2 border-white/40 dark:border-[#0B0F1A]/60"
                style={{ animationDelay: '-3s' }}
              />
              {/* Clipped Profile Photo / Clean Placeholder */}
              <div className="animate-blob-morph relative h-full w-full overflow-hidden bg-white shadow-2xl dark:bg-[#13192B]">
                <SmartImage
                  imageKey="profile/profile.jpg"
                  alt="Anurag Singh (Anurag Kushwaha) portrait"
                  recommendedSize="800 × 960 px"
                  imgClassName="h-full w-full object-cover object-top"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>

              {/* Floating Internship / Research Pill */}
              <div className="animate-float-slow absolute -bottom-3 left-0 z-30 rounded-2xl border border-slate-200/80 bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-md dark:border-white/15 dark:bg-[#0B0F1A]/95 sm:-left-4 sm:px-4 sm:py-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Target Role
                </p>
                <p className="text-xs font-bold text-[#0B0F1A] dark:text-white sm:text-sm">
                  Summer &apos;27 SWE Intern
                </p>
              </div>
            </div>

            {/* Handwritten-style Tagline */}
            <div className="relative mt-7 flex flex-col items-center">
              <p className="font-script -rotate-2 text-center text-2xl font-bold text-[#0B0F1A] dark:text-white sm:text-3xl">
                &ldquo;{PROFILE.tagline}&rdquo;
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 14"
                className="mt-0.5 h-3 w-40 text-[#E11D2E] sm:w-48"
                fill="none"
              >
                <path
                  d="M3 10C65 2 145 2 217 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <div className="relative z-20 mt-8 flex justify-center lg:absolute lg:bottom-6 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
        <a
          href="#skills"
          onClick={(e) => handleSectionLink(e, '#skills')}
          className="group flex flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 transition hover:text-[#E11D2E] dark:text-slate-400"
        >
          <span>Scroll Down</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border-2 border-slate-400/60 p-1 group-hover:border-[#E11D2E]">
            <ArrowDown className="h-3 w-3 animate-bounce text-[#E11D2E]" aria-hidden="true" />
          </span>
        </a>
      </div>
    </section>
  );
}
