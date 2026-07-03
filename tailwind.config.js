/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './sections/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#fafafa',
        card: '#141414',
        gold: '#C9A86A',
        'gold-light': '#D4B87A',
        'gold-dark': '#B0925A',
        muted: '#6b7280',
      },
      fontFamily: {
        serif: ['var(--font-playfair)'],
        sans: ['var(--font-inter)'],
      },
      boxShadow: {
        gold: '0 0 20px rgba(201, 168, 106, 0.2)',
      },
    },
  },
  plugins: [],
};
