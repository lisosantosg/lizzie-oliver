/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vinho: '#4B1E2F',
        preto: '#000000',
        dourado: '#C9A227',
        cinza: '#E5E5E5',
        bege: '#F5E6DA',
      },
      fontFamily: {
        heading: ['Merriweather', 'serif'],
        body: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
