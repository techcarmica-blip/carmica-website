/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0A0A0A',
        'bg-surface': '#141414',
        'bg-elevated': '#1E1E1E',
        'accent-gold': '#C9A84C',
        'accent-copper': '#8B5E3C',
        'text-primary': '#F5F0E8',
        'text-secondary': '#D5CFC6',
        'text-muted': '#787878',
        'success': '#2A6B4A',
        'alert': '#D4820A',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"Overpass Mono"', 'monospace'],
      },
      fontSize: {
        'hero': ['clamp(48px, 7vw, 88px)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'h1': ['clamp(36px, 5vw, 64px)', { lineHeight: '1.1' }],
        'h2': ['clamp(24px, 3vw, 40px)', { lineHeight: '1.2' }],
        'h3': ['clamp(18px, 2vw, 24px)', { lineHeight: '1.3' }],
      },
      boxShadow: {
        'gold': '0 0 20px rgba(201, 168, 76, 0.3)',
        'gold-lg': '0 0 40px rgba(201, 168, 76, 0.2)',
      },
      borderColor: {
        'gold-subtle': 'rgba(201, 168, 76, 0.15)',
        'gold-hover': 'rgba(201, 168, 76, 0.4)',
      },
      spacing: {
        'section': '120px',
        'section-sm': '80px',
        'section-xs': '60px',
      },
      borderRadius: {
        'card': '4px',
      },
    },
  },
  plugins: [],
}
