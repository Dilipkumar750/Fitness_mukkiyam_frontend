/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          orange: '#FF5A00',
          orangeHover: '#E04F00',
          obsidian: '#0A0A0A',
          surface: '#141414',
          surfaceElevated: '#1C1C1C',
          paper: '#F6F6F4',
          ink: '#111111',
        },
      },
    },
  },
  plugins: [],
};
