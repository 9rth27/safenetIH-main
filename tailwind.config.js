/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: '#050508',
        panel: '#0a0c14',
        primary: '#ffffff',
        secondary: '#64748b',
        danger: '#ef4444',
        termRed: '#f43f5e',
        termYellow: '#eab308',
        termGreen: '#22c55e',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', '"Courier New"', 'monospace'],
        sans: ['"Inter"', 'sans-serif'],
        pixel: ['"Silkscreen"', 'cursive'],
      },
    },
  },
  plugins: [],
};
