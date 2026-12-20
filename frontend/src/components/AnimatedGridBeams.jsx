import { useId } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const GRID_SIZE = 64;

const HORIZONTAL_STREAKS = [
  { row: 2, duration: '4.8s', delay: '0s', reverse: false, length: 170, tone: 'red' },
  { row: 4, duration: '6.2s', delay: '1.6s', reverse: true, length: 210, tone: 'accent' },
  { row: 6, duration: '5.3s', delay: '0.7s', reverse: false, length: 150, tone: 'red' },
  { row: 8, duration: '6.8s', delay: '2.9s', reverse: true, length: 190, tone: 'red' },
  { row: 10, duration: '5.6s', delay: '4.1s', reverse: false, length: 165, tone: 'accent' },
  { row: 12, duration: '7.1s', delay: '2.2s', reverse: true, length: 185, tone: 'red' },
];

const VERTICAL_STREAKS = [
  { col: 3, duration: '5.4s', delay: '0.4s', reverse: false, length: 165, tone: 'red' },
  { col: 7, duration: '6.6s', delay: '2.1s', reverse: true, length: 195, tone: 'accent' },
  { col: 11, duration: '4.9s', delay: '1.1s', reverse: false, length: 155, tone: 'red' },
  { col: 15, duration: '6.1s', delay: '3.4s', reverse: true, length: 180, tone: 'red' },
  { col: 19, duration: '5.8s', delay: '0.9s', reverse: false, length: 170, tone: 'accent' },
  { col: 23, duration: '6.9s', delay: '2.7s', reverse: true, length: 160, tone: 'red' },
];

/**
 * Architectural background grid with shooting-star light streaks gliding
 * strictly along horizontal and vertical grid lines.
 */
export function AnimatedGridBeams({ variant = 'light', dense = true }) {
  const patternId = useId();
  const reducedMotion = useReducedMotion();
  const isDarkSurface = variant === 'dark';

  const horizontalList = dense ? HORIZONTAL_STREAKS : HORIZONTAL_STREAKS.slice(0, 4);
  const verticalList = dense ? VERTICAL_STREAKS : VERTICAL_STREAKS.slice(0, 4);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage: 'radial-gradient(ellipse 90% 85% at 50% 48%, black 58%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 85% at 50% 48%, black 58%, transparent 100%)',
      }}
    >
      {/* Pixel-aligned Architectural Grid */}
      <svg
        className={`h-full w-full ${
          isDarkSurface
            ? 'text-white/[0.065]'
            : 'text-slate-900/[0.055] dark:text-white/[0.06]'
        }`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            width={GRID_SIZE}
            height={GRID_SIZE}
            patternUnits="userSpaceOnUse"
          >
            <path
              d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="0" cy="0" r="1.35" fill="currentColor" opacity="0.65" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Shooting-Star Streaks Moving Along Grid Lines */}
      {!reducedMotion && (
        <div className="absolute inset-0">
          {horizontalList.map((beam, idx) => {
            const isRed = beam.tone === 'red';
            const gradient = beam.reverse
              ? isRed
                ? 'linear-gradient(90deg, rgba(255,255,255,0.95) 0%, #FF4D5A 18%, rgba(225,29,46,0.55) 48%, transparent 100%)'
                : isDarkSurface
                  ? 'linear-gradient(90deg, rgba(255,255,255,0.9) 0%, rgba(148,163,184,0.55) 35%, transparent 100%)'
                  : 'linear-gradient(90deg, #E11D2E 0%, rgba(11,15,26,0.45) 35%, transparent 100%)'
              : isRed
                ? 'linear-gradient(90deg, transparent 0%, rgba(225,29,46,0.55) 52%, #FF4D5A 82%, rgba(255,255,255,0.95) 100%)'
                : isDarkSurface
                  ? 'linear-gradient(90deg, transparent 0%, rgba(148,163,184,0.55) 65%, rgba(255,255,255,0.9) 100%)'
                  : 'linear-gradient(90deg, transparent 0%, rgba(11,15,26,0.45) 65%, #E11D2E 100%)';

            return (
              <span
                key={`h-${idx}`}
                className={beam.reverse ? 'grid-beam-x-reverse' : 'grid-beam-x'}
                style={{
                  position: 'absolute',
                  top: `${beam.row * GRID_SIZE - 1}px`,
                  left: 0,
                  width: `${beam.length}px`,
                  height: '2px',
                  borderRadius: '9999px',
                  background: gradient,
                  boxShadow: isRed
                    ? '0 0 12px rgba(225, 29, 46, 0.55)'
                    : '0 0 10px rgba(225, 29, 46, 0.3)',
                  animationDuration: beam.duration,
                  animationDelay: beam.delay,
                  '--beam-len': `${beam.length}px`,
                }}
              />
            );
          })}

          {verticalList.map((beam, idx) => {
            const isRed = beam.tone === 'red';
            const gradient = beam.reverse
              ? isRed
                ? 'linear-gradient(180deg, rgba(255,255,255,0.95) 0%, #FF4D5A 18%, rgba(225,29,46,0.55) 48%, transparent 100%)'
                : isDarkSurface
                  ? 'linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(148,163,184,0.55) 35%, transparent 100%)'
                  : 'linear-gradient(180deg, #E11D2E 0%, rgba(11,15,26,0.45) 35%, transparent 100%)'
              : isRed
                ? 'linear-gradient(180deg, transparent 0%, rgba(225,29,46,0.55) 52%, #FF4D5A 82%, rgba(255,255,255,0.95) 100%)'
                : isDarkSurface
                  ? 'linear-gradient(180deg, transparent 0%, rgba(148,163,184,0.55) 65%, rgba(255,255,255,0.9) 100%)'
                  : 'linear-gradient(180deg, transparent 0%, rgba(11,15,26,0.45) 65%, #E11D2E 100%)';

            return (
              <span
                key={`v-${idx}`}
                className={beam.reverse ? 'grid-beam-y-reverse' : 'grid-beam-y'}
                style={{
                  position: 'absolute',
                  left: `${beam.col * GRID_SIZE - 1}px`,
                  top: 0,
                  width: '2px',
                  height: `${beam.length}px`,
                  borderRadius: '9999px',
                  background: gradient,
                  boxShadow: isRed
                    ? '0 0 12px rgba(225, 29, 46, 0.55)'
                    : '0 0 10px rgba(225, 29, 46, 0.3)',
                  animationDuration: beam.duration,
                  animationDelay: beam.delay,
                  '--beam-len': `${beam.length}px`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
