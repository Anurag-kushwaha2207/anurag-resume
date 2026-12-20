import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useId, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { trackEvent } from '../utils/analytics';

const BASE_ROPE_HEIGHT = 64;
const SNAP_THRESHOLD = 20;
const MAX_PULL = 48;

/**
 * Interactive thick braided pull-cord rope hanging from the navbar.
 * Users can either grab & pull downward or click/tap (or press Enter/Space)
 * to switch between Light and Dark themes with spring-return physics.
 */
export function ThemePullRope({ isDark, toggleTheme }) {
  const reducedMotion = useReducedMotion();
  const patternId = useId();
  const shadowId = useId();

  const [isDragging, setIsDragging] = useState(false);
  const [snapFlash, setSnapFlash] = useState(false);

  const pullY = useMotionValue(0);
  const swayX = useMotionValue(0);

  const springY = useSpring(pullY, {
    stiffness: 420,
    damping: 14,
    mass: 0.85,
  });
  const springSway = useSpring(swayX, {
    stiffness: 260,
    damping: 16,
  });

  const ropeHeight = useTransform(springY, (y) => BASE_ROPE_HEIGHT + Math.max(0, y));
  const rotateDeg = useTransform(springSway, (x) => Math.max(-14, Math.min(14, x * 0.25)));

  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    maxDeltaY: 0,
    toggledDuringDrag: false,
  });
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!dragStateRef.current.active) return;
      const dy = e.clientY - dragStateRef.current.startY;
      const dx = e.clientX - dragStateRef.current.startX;

      if (dy > dragStateRef.current.maxDeltaY) {
        dragStateRef.current.maxDeltaY = dy;
      }

      const dampedY = dy > 0 ? Math.min(MAX_PULL, dy * 0.72) : Math.max(-4, dy * 0.2);
      pullY.set(dampedY);
      swayX.set(dx);

      if (dampedY >= SNAP_THRESHOLD && !dragStateRef.current.toggledDuringDrag) {
        dragStateRef.current.toggledDuringDrag = true;
        setSnapFlash(true);
        trackEvent('theme_toggle', {
          method: 'rope_drag',
          next_theme: isDarkRef.current ? 'light' : 'dark',
        });
        toggleTheme();
        window.setTimeout(() => setSnapFlash(false), 320);
      }
    };

    const handlePointerUp = () => {
      if (!dragStateRef.current.active) return;
      const wasQuickTap =
        dragStateRef.current.maxDeltaY < 8 && !dragStateRef.current.toggledDuringDrag;

      dragStateRef.current.active = false;
      setIsDragging(false);

      if (wasQuickTap) {
        // Animate a tactile pull-and-bounce on click/tap
        pullY.set(28);
        setSnapFlash(true);
        trackEvent('theme_toggle', {
          method: 'rope_tap',
          next_theme: isDarkRef.current ? 'light' : 'dark',
        });
        toggleTheme();
        window.setTimeout(() => {
          pullY.set(0);
          swayX.set(0);
        }, 110);
        window.setTimeout(() => setSnapFlash(false), 340);
      } else {
        pullY.set(0);
        swayX.set(0);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [pullY, swayX, toggleTheme]);

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      maxDeltaY: 0,
      toggledDuringDrag: false,
    };
    setIsDragging(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pullY.set(28);
      setSnapFlash(true);
      trackEvent('theme_toggle', {
        method: 'keyboard',
        next_theme: isDarkRef.current ? 'light' : 'dark',
      });
      toggleTheme();
      window.setTimeout(() => {
        pullY.set(0);
      }, 120);
      window.setTimeout(() => setSnapFlash(false), 340);
    }
  };

  return (
    <div className="group relative flex h-9 w-9 origin-top scale-90 items-center justify-center sm:h-10 sm:w-11 sm:scale-100">
      {/* Top Fixture Bracket inside Navbar */}
      <div
        aria-hidden="true"
        className="relative z-20 flex h-3.5 w-7 items-center justify-center rounded-full border border-slate-300 bg-gradient-to-b from-slate-100 to-slate-300 shadow-sm dark:border-white/20 dark:from-slate-700 dark:to-slate-900"
      >
        <span className="h-1.5 w-3 rounded-full bg-[#0B0F1A]/75 dark:bg-white/70" />
      </div>

      {/* Hanging Braided Rope + Weighted Pull Handle */}
      <motion.button
        type="button"
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
        aria-label={isDark ? 'Pull rope to switch to light mode' : 'Pull rope to switch to dark mode'}
        style={{
          rotate: reducedMotion ? 0 : rotateDeg,
          transformOrigin: 'top center',
          touchAction: 'none',
        }}
        animate={
          !isDragging && !reducedMotion
            ? { rotate: [-1.2, 1.2, -1.2] }
            : undefined
        }
        transition={
          !isDragging && !reducedMotion
            ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className={`absolute top-2.5 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center focus:outline-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Metallic Eyelet Ring */}
        <span
          aria-hidden="true"
          className="h-2.5 w-3.5 rounded-full border-2 border-amber-700/80 bg-amber-200/80 shadow-sm dark:border-amber-400/80 dark:bg-amber-950"
        />

        {/* Thick Braided Twisted Rope SVG (stretches on pull) */}
        <motion.svg
          aria-hidden="true"
          width="18"
          style={{ height: ropeHeight }}
          className="-mt-0.5 overflow-visible drop-shadow-[2px_4px_4px_rgba(0,0,0,0.28)]"
        >
          <defs>
            <pattern
              id={patternId}
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
            >
              {/* Core warm hemp rope base */}
              <rect width="14" height="14" fill="#B88753" />
              {/* Diagonal braided strands with highlight & crevice */}
              <path
                d="M-2 5 L6 -3 L16 7 L8 15 Z"
                fill="#D8AE7E"
                stroke="#7A5228"
                strokeWidth="1.2"
              />
              <path
                d="M-2 12 L6 4 L16 14 L8 22 Z"
                fill="#CFA16E"
                stroke="#6F4922"
                strokeWidth="1.2"
              />
              {/* Subtle highlight fiber */}
              <path
                d="M2 2 L11 11"
                stroke="#F3D9B5"
                strokeWidth="1.1"
                strokeOpacity="0.65"
              />
            </pattern>
            <filter id={shadowId} x="-30%" y="-10%" width="160%" height="120%">
              <feDropShadow dx="1" dy="2" stdDeviation="1.2" floodOpacity="0.25" />
            </filter>
          </defs>

          <rect
            x="3"
            y="0"
            width="12"
            height="100%"
            rx="5"
            fill={`url(#${patternId})`}
            stroke="#6B4420"
            strokeWidth="1.1"
            filter={`url(#${shadowId})`}
          />
        </motion.svg>

        {/* Red Thread Binding Collar */}
        <span
          aria-hidden="true"
          className="-mt-0.5 h-2.5 w-3.5 rounded-sm border border-[#991B1B] bg-[#E11D2E] shadow-sm"
        />

        {/* Weighted Pull Knob / Tassel Handle */}
        <span
          aria-hidden="true"
          className={`relative flex h-8 w-6 flex-col items-center justify-center rounded-b-2xl rounded-t-md border transition-all duration-200 ${
            isDark
              ? 'border-amber-400/70 bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_16px_rgba(251,191,36,0.65)]'
              : 'border-[#7A5228] bg-gradient-to-b from-[#8C5A32] via-[#5E3A1E] to-[#3B2311] shadow-md'
          } ${snapFlash ? 'scale-110 ring-4 ring-[#E11D2E]/45' : ''}`}
        >
          {/* Groove ring on knob */}
          <span className="h-0.5 w-4 rounded-full bg-black/25" />
          {/* Glowing indicator bead */}
          <span
            className={`mt-1 h-2 w-2 rounded-full transition-colors ${
              isDark ? 'bg-white shadow-[0_0_8px_#fff]' : 'bg-[#E11D2E] shadow-[0_0_6px_#E11D2E]'
            }`}
          />
        </span>

        {/* Rope Tassel Tip */}
        <span
          aria-hidden="true"
          className="h-2.5 w-2 rounded-b-full bg-gradient-to-b from-[#C79A66] to-[#8C6134] shadow-sm"
        />
      </motion.button>
    </div>
  );
}
