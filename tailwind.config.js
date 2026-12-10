/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          50: '#f4faf7',
          100: '#e9f6f2',
          200: '#c6e5db',
          300: '#9fd3c3',
          400: '#68b99f',
          500: '#2d9278',
          600: '#147762',
          700: '#075e54',
          800: '#064a43',
          900: '#063d38',
          950: '#032c29',
        },
        gold: {
          50: '#fcfaf4',
          100: '#f6f0e4',
          200: '#e7d7b3',
          300: '#d9c489',
          400: '#cfb36d',
          500: '#c8a45d',
          600: '#a9843f',
          700: '#87672f',
          800: '#674c24',
          900: '#4a361a',
        },
      },
    },
  },
  plugins: [],
};
