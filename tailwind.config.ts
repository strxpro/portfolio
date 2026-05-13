import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Light mode primary
        paper: '#F7F5EF',           // soft off-white background
        graphite: '#0E0E10',         // near-black ink
        ash: '#5C5E66',              // mute gray text
        haze: '#E8E9ED',             // line / divider
        chalk: '#FFFFFF',            // pure white surfaces
        // Accent — electric blue
        ocean: {
          DEFAULT: '#3D5BFF',
          50: '#EEF1FF',
          100: '#DCE2FF',
          200: '#B8C4FF',
          300: '#8898FF',
          400: '#3D5BFF',
          500: '#2841E0',
          600: '#1E32B0',
          700: '#152480',
        },
        // Legacy aliases (kept for backwards compat in stale classnames)
        ink: '#0E0E10',
        bone: '#F7F5EF',
        terracotta: '#3D5BFF',
        mist: '#5C5E66',
        dim: '#E8E9ED',
        char: '#1A1A1F',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(4rem, 14vw, 14rem)', { lineHeight: '0.9', letterSpacing: '-0.04em' }],
        'display-lg': ['clamp(3rem, 9vw, 8rem)', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(2.25rem, 6vw, 5rem)', { lineHeight: '1.0', letterSpacing: '-0.02em' }],
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in-out': 'cubic-bezier(0.87, 0, 0.13, 1)',
        'quint-out': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
