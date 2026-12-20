/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6B00',
          deep: '#E85D00',
          ink: '#0D0D0D',
          charcoal: '#161616',
          paper: '#F7F5F2',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        body: ['Archivo', 'Helvetica Neue', 'Arial', 'sans-serif'],
        editorial: ['Instrument Serif', 'Georgia', 'serif'],
      },
      screens: {
        xs: '440px',
      },
    },
  },
  plugins: [],
};
