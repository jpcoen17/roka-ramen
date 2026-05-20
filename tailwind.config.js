/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1F2D6B',
        'off-white': '#F6F4EF',
        ink: '#111111',
        cream: '#EDE8DF',
        gray: '#7E8794',
        red: '#A73333',
      },
      fontFamily: {
        serif: ['"Noto Serif JP"', 'serif'],
        display: ['"DM Serif Display"', 'serif'],
        body: ['Manrope', 'sans-serif'],
      },
      animation: {
        steam1: 'steam1 3s ease-in-out infinite',
        steam2: 'steam2 3.5s ease-in-out infinite 0.5s',
        steam3: 'steam3 4s ease-in-out infinite 1s',
        'fade-up': 'fadeUp 0.7s ease forwards',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        steam1: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '20%': { opacity: '0.6' },
          '80%': { opacity: '0.2' },
          '50%': { transform: 'translateY(-60px) scaleX(1.4) translateX(8px)', opacity: '0.4' },
        },
        steam2: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '20%': { opacity: '0.5' },
          '80%': { opacity: '0.15' },
          '50%': { transform: 'translateY(-70px) scaleX(1.3) translateX(-6px)', opacity: '0.3' },
        },
        steam3: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '20%': { opacity: '0.5' },
          '80%': { opacity: '0.1' },
          '50%': { transform: 'translateY(-50px) scaleX(1.5) translateX(4px)', opacity: '0.25' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      perspective: {
        1000: '1000px',
        2000: '2000px',
      },
      transitionDuration: {
        700: '700ms',
        800: '800ms',
      },
    },
  },
  plugins: [],
};
