/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:       'rgb(var(--color-bg) / <alpha-value>)',
        accent:   'rgb(var(--color-accent) / <alpha-value>)',
        accent2:  'rgb(var(--color-accent-2) / <alpha-value>)',
        surface:  'var(--color-surface)',
        border:   'var(--color-border)',
        muted:    'var(--color-muted)',
        primary:  'var(--color-primary)',
        danger:   'var(--color-danger)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}