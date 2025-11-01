/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          100: '#e7f6ee',
          300: '#7bd3a7',
          500: '#22a06b',
          600: '#1b8a5c',
          700: '#166b4d',
          900: '#0b3d2e',
        },
      },
      fontFamily: {
        devanagari: ['"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          lg: '1100px',
        },
      },
    },
  },
  plugins: [],
}


