/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg:      '#070D12',
        surface: '#0E1A22',
        border:  '#182430',
        accent:  '#00D4C8',
        accent2: '#0D7A6B',
        muted:   '#6B8899',
        primary: '#E8F0F5',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
