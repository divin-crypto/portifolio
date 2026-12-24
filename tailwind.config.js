/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6B00',
          deep: '#E85D00',
          ink: '#1F1510', // espresso — premium warm dark (pairs with orange)
          charcoal: '#1F1510',
          cream: '#F4EDE3', // warm paper base
          paper: '#F4EDE3',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        // Closest free matches for two26's type system:
        // PP Neue Montreal → Inter, MD Nichrome (display) → Space Grotesk.
        // Bundled via @fontsource — family names are the Variable builds.
        display: ['"Space Grotesk Variable"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        body: ['"Inter Variable"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        sans: ['"Inter Variable"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        editorial: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      screens: {
        xs: '440px',
      },
    },
  },
  plugins: [],
};
