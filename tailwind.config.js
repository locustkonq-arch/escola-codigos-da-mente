/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'Roboto',
          '-apple-system',
          'BlinkMacSystemFont',
          '"San Francisco"',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
      colors: {
        cdm: {
          dark: '#0A1931',
          navy: '#1A3D63',
          accent: '#4A7FA7',
          ice: '#B3CFE5',
          light: '#F6FAFD',
        },
      },
    },
  },
  plugins: [],
};
