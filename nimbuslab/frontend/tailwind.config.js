/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Space Grotesk',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        canvas: '#080C14',
        sidebar: '#0B111D',
        card: '#101827',
        elevated: '#182235',
        line: '#243248',
        ink: '#E6EDF7',
        muted: '#8DA0BC',
        accent: {
          DEFAULT: '#3B82F6',
          hover: '#2563EB',
          soft: '#60A5FA',
        },
      },
    },
  },
  plugins: [],
};
