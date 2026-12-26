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
          amber: '#FF8A00',
          orangeHover: '#D94400',
          obsidian: '#070707',
          surface: '#141414',
          surfaceElevated: '#1C1C1C',
          paper: '#F5F4F0',
          ink: '#070707',
        },
      },
    },
  },
  plugins: [],
};
