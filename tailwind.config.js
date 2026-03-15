/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neo: {
          pink: '#FF90E8',
          yellow: '#FFC900',
          blue: '#23A094',
          lime: '#90FF94',
          orange: '#FF5C00',
          black: '#000000',
          white: '#FFFFFF',
          bg: '#F0F0F0'
        }
      },
      fontFamily: {
        heading: ['"Fredoka"', 'sans-serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        'neo': '4px 4px 0px 0px rgba(0,0,0,1)',
        'neo-hover': '8px 8px 0px 0px rgba(0,0,0,1)',
        'neo-active': '0px 0px 0px 0px rgba(0,0,0,1)',
      }
    },
  },
  plugins: [],
}
