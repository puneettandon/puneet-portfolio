/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['ui-sans-serif','system-ui','Inter','Segoe UI','Roboto','Helvetica','Arial','Apple Color Emoji','Segoe UI Emoji']
      },
      colors: {
        brand: {
          50: '#f6f6ff',
          100: '#eaeaFF',
          200: '#d5d6ff',
          300: '#b4b5ff',
          400: '#8a8cff',
          500: '#6466ff',
          600: '#4a4de6',
          700: '#3a3dba',
          800: '#2f3294',
          900: '#24286f'
        }
      }
    },
  },
  plugins: [],
}
