/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        gym: ['Oswald', 'sans-serif'],
        condensed: ['"Barlow Condensed"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          orange: '#ff6600',
          orangeHover: '#e65c00',
          orangeLight: '#fff3eb',
          orangeDark: '#cc2f00',
          black: '#000000',
          darkGray: '#333333',
          white: '#ffffff',
        },
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        orangePulse: {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.85', filter: 'brightness(1.4)' },
        },
        textGlow: {
          '0%, 100%': { textShadow: '0 0 10px rgba(255,102,0,0.4)' },
          '50%': { textShadow: '0 0 30px rgba(255,102,0,1), 0 0 60px rgba(255,59,0,0.6)' },
        },
        scanLine: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        glitchX: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-4px)' },
          '75%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        'gradient-shift': 'gradientShift 5s ease infinite',
        'orange-pulse': 'orangePulse 2s ease-in-out infinite',
        'text-glow': 'textGlow 2s ease-in-out infinite',
        'float-y': 'floatY 4s ease-in-out infinite',
        'glitch': 'glitchX 0.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
