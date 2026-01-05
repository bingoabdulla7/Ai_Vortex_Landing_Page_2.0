/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      backgroundImage: {
        'ai-gradient': 'linear-gradient(135deg, #1e3a8a, #6d28d9, #0ea5e9)',
      },
      colors: {
        'neo-primary': '#60a5fa',
        'neo-secondary': '#a855f7',
        'neo-accent': '#22d3ee',
        'aurora-primary': '#4c1d95',
        'aurora-secondary': '#ec4899',
      },
      boxShadow: {
        'neo-glow': '0 0 25px rgba(34, 211, 238, 0.45)',
        'card-glow': '0 20px 40px rgba(37, 99, 235, 0.25)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
};
