/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      transitionDuration: {
        350: '350ms',
        400: '400ms',
        450: '450ms',
        900: '900ms',
      },
    },
  },
  plugins: [],
};
