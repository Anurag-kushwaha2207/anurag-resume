/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E11D2E',
          redDark: '#BE1222',
          redGlow: '#FF3B4E',
          navy: '#0B0F1A',
          navyLight: '#13192B',
          surface: '#FAFAFA',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        script: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        card: '0 14px 40px -15px rgba(11, 15, 26, 0.1)',
        'card-dark': '0 20px 45px -15px rgba(0, 0, 0, 0.5)',
        red: '0 14px 32px -10px rgba(225, 29, 46, 0.45)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        blobMorph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '35% 65% 65% 35% / 45% 55% 45% 55%' },
        },
        gradientMesh: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(24px, -18px) scale(1.06)' },
          '66%': { transform: 'translate(-18px, 16px) scale(0.96)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 5s ease-in-out infinite',
        'blob-morph': 'blobMorph 9s ease-in-out infinite',
        'gradient-mesh': 'gradientMesh 14s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
