/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#08090d',
        panel: '#10131a',
        panelHi: '#161a24',
        border: '#1f2430',
        fg: '#e5e7eb',
        muted: '#7c8597',
        accent: '#fbbf24',
        accent2: '#7dd3fc',
        good: '#4ade80',
        bad: '#f87171',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SF Mono', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
