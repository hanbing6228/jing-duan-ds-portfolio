import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F5F0',
        beige: '#E8E4DC',
        'beige-dark': '#D4CFC4',
        charcoal: '#2C2C2C',
        'charcoal-light': '#4A4A4A',
        'dusty-pink': '#C9A9A6',
        'dusty-pink-light': '#E5D4D2',
        'fidelity-blue': '#005293',
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
