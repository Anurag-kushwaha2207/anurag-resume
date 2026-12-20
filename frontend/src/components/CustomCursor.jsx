import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const TRAIL_ORBS = [
  {
    speed: 0.22,
    orbitRadius: 12,
    orbitSpeed: 0.0024,
    phase: 0,
    sizeClass: '-ml-4 -mt-4 h-8 w-8',
    styleClass: 'border border-[#E11D2E]/35 bg-[#E11D2E]/[0.07]',
  },
  {
    speed: 0.14,
    orbitRadius: 20,
    orbitSpeed: -0.0019,
    phase: 2.1,
    sizeClass: '-ml-2.5 -mt-2.5 h-5 w-5',
    styleClass: 'border border-[#FF4D5A]/30 bg-[#FF4D5A]/[0.08]',
  },
  {
    speed: 0.1,
    orbitRadius: 26,
    orbitSpeed: 0.0015,
    phase: 4.2,
    sizeClass: '-ml-1.5 -mt-1.5 h-3 w-3',
    styleClass: 'bg-[#E11D2E]/25 blur-[0.5px]',
  },
  {
    speed: 0.07,
    orbitRadius: 18,
    orbitSpeed: -0.0028,
    phase: 1.05,
    sizeClass: '-ml-1 -mt-1 h-2 w-2',
    styleClass: 'bg-[#FF4D5A]/35',
  },
];

/**
 * Keeps the native (red-themed) pointer cursor visible while floating
 * subtle translucent round shapes gently around and behind the cursor.
 */
export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const orbRefs = useRef([]);

  useEffect(() => {
    document.body.classList.remove('custom-cursor-active');

    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return undefined;
    }

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) {
      setEnabled(false);
      return undefined;
    }

    setEnabled(true);

    let mouseX = -150;
    let mouseY = -150;
    let shown = false;
    let rafId = 0;

    const states = TRAIL_ORBS.map(() => ({ x: -150, y: -150 }));

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!shown) {
        shown = true;
        setIsVisible(true);
      }
    };

    const onLeave = () => {
      shown = false;
      setIsVisible(false);
    };

    const animate = (now) => {
      TRAIL_ORBS.forEach((orb, idx) => {
        const angle = now * orb.orbitSpeed + orb.phase;
        const targetX = mouseX + Math.cos(angle) * orb.orbitRadius;
        const targetY = mouseY + Math.sin(angle) * orb.orbitRadius;

        states[idx].x += (targetX - states[idx].x) * orb.speed;
        states[idx].y += (targetY - states[idx].y) * orb.speed;

        const el = orbRefs.current[idx];
        if (el) {
          el.style.transform = `translate3d(${states[idx].x.toFixed(1)}px, ${states[idx].y.toFixed(1)}px, 0)`;
        }
      });

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reducedMotion]);

  if (!enabled || !isVisible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      {TRAIL_ORBS.map((orb, idx) => (
        <div
          key={idx}
          ref={(el) => {
            orbRefs.current[idx] = el;
          }}
          className={`fixed left-0 top-0 rounded-full ${orb.sizeClass} ${orb.styleClass}`}
        />
      ))}
    </div>
  );
}
