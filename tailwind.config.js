/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#546B41',
        sage: '#99AD7A',
        sand: '#DCCCAC',
        cream: '#FFF8EC',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
      },
      borderRadius: {
        card: '12px',
      },
    },
  },
  plugins: [],
}
