import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../data/links';
import { PROFILE } from '../data/resume';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { handleSectionLink } from '../utils/scroll';
import { ActionLink } from './ActionLink';
import { MagneticButton } from './MagneticButton';
import { ThemePullRope } from './ThemePullRope';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ isDark, toggleTheme }) {
  const { y, progress } = useScrollProgress();
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleOutsideOrEsc = (e) => {
      if (e.type === 'keydown' && e.key === 'Escape') {
        setMobileOpen(false);
      } else if (e.type === 'pointerdown' && headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleOutsideOrEsc);
    window.addEventListener('keydown', handleOutsideOrEsc);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideOrEsc);
      window.removeEventListener('keydown', handleOutsideOrEsc);
    };
  }, [mobileOpen]);

  const handleSectionLinkClick = (e, href) => {
    const wasDrawerOpen = mobileOpen;
    setMobileOpen(false);
    if (!handleSectionLink(e, href, wasDrawerOpen ? { delay: 160 } : undefined)) {
      return;
    }
    setActiveId(href.slice(1));
  };

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.href.slice(1))).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isScrolled = y > 24;

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-lg dark:border-white/10 dark:bg-[#0B0F1A]/85'
          : 'bg-transparent'
      }`}
    >
      {/* Top scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2.5px] bg-[#E11D2E] transition-[width] duration-75"
        style={{ width: `${Math.round(progress * 100)}%` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Logo + Name/Title */}
        <a
          href="#home"
          onClick={(e) => handleSectionLinkClick(e, '#home')}
          className="group flex items-center gap-2.5 focus:outline-none sm:gap-3"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B0F1A] font-display text-sm font-bold tracking-tight text-white shadow-md transition-transform duration-300 group-hover:scale-105 dark:bg-white dark:text-[#0B0F1A] sm:h-10 sm:w-10 sm:text-base">
            <span>A</span>
            <span className="text-[#E11D2E]">S</span>
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#E11D2E] ring-2 ring-white dark:ring-[#0B0F1A]" />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold text-[#0B0F1A] dark:text-white sm:text-base">
              {PROFILE.fullName}
            </span>
            <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
              Full Stack Developer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleSectionLinkClick(e, item.href)}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#E11D2E]'
                      : 'text-slate-700 hover:text-[#E11D2E] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#E11D2E]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemePullRope isDark={isDark} toggleTheme={toggleTheme} />

          <div className="hidden sm:block">
            <MagneticButton>
              <ActionLink
                href={LINKS.resume.cv}
                ariaLabel="Download CV"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E11D2E] px-4 py-2.5 text-sm font-semibold text-white shadow-red transition hover:bg-[#BE1222]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </ActionLink>
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#0B0F1A] dark:border-white/15 dark:bg-[#13192B] dark:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
            className="relative z-[60] max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-200 bg-white/95 px-4 pb-5 pt-3 shadow-xl backdrop-blur-lg dark:border-white/10 dark:bg-[#0B0F1A]/95 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleSectionLinkClick(e, item.href)}
                      className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${
                        isActive
                          ? 'bg-[#E11D2E]/10 text-[#E11D2E]'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10">
              <ActionLink
                href={LINKS.resume.cv}
                ariaLabel="Download CV"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E11D2E] px-4 py-2.5 text-sm font-semibold text-white shadow-red"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </ActionLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
