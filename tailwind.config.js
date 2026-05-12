/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: '#F5EDE3',
        roseGold: '#C4956A',
        darkBrown: '#2C1810',
        cardBg: '#FDF6EE',
        lightBlush: '#E8D5C0',
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
