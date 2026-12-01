import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F3F0',
          deep: '#E8E7E1',
          card: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#0E1216',
          soft: '#293036',
          // 5.65:1 na paper, 5.06:1 na paper.deep (původní #69717A měl 4.46:1)
          muted: '#5A6169',
        },
        // Chladná větev: klimatizace, rekuperace, vzduch.
        steel: {
          DEFAULT: '#215C7B',
          deep: '#16435C',
          light: '#4A8AAB',
        },
        // Teplá větev a jediná výrazná barva na stránce.
        signal: {
          DEFAULT: '#C4421F',
          deep: '#9C3216',
        },
        line: 'rgba(14, 18, 22, 0.12)',
        'line-strong': 'rgba(14, 18, 22, 0.22)',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        rail: '0.18em',
      },
      maxWidth: {
        shell: '78rem',
      },
      // Jediný easing webu, stejný jako EASE ve framer-motion.
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
