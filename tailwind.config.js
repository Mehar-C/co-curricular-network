/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Neutrals (theme-aware, driven by CSS variables)
        cream: 'rgb(var(--cream) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        ink: 'rgb(var(--ink) / <alpha-value>)',
        body: 'rgb(var(--body) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        badge: 'rgb(var(--badge-bg) / <alpha-value>)',
        badgeText: 'rgb(var(--badge-text) / <alpha-value>)',

        // Signature Button Accent (Coral)
        coral: {
          DEFAULT: '#F25F73',
          light: '#F67D8E',
          dark: '#D9465B',
        },

        // Brand Pastel Navy & Highlight Teal
        navy: {
          DEFAULT: '#0B2545',
          light: '#10304F',
        },
        teal: {
          DEFAULT: 'rgb(var(--teal) / <alpha-value>)',
          light: '#24C8B8',
          dark: '#12A99A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 2px 12px -2px rgba(20, 22, 24, 0.05)',
        card: '0 8px 30px -4px rgba(20, 22, 24, 0.08)',
      },
    },
  },
  plugins: [],
}
