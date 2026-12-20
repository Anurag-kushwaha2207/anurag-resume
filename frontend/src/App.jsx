import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { CtaBand } from './components/CtaBand';
import { CustomCursor } from './components/CustomCursor';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Publications } from './components/Publications';
import { Skills } from './components/Skills';
import { useTheme } from './hooks/useTheme';
import { initAnalytics } from './utils/analytics';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    initAnalytics();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAFAFA] text-[#0B0F1A] transition-colors duration-300 dark:bg-[#0B0F1A] dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-xl focus:bg-[#E11D2E] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <Skills />
          <About />
          <Projects />
          <Experience />
          <Publications />
          <Achievements />
          <CtaBand />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
