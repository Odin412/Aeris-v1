/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#000000',
        },
        accent: {
          DEFAULT: '#FFD700',
          50: '#fffef7',
          100: '#fffbeb',
          200: '#fff6cc',
          300: '#ffeb99',
          400: '#ffd966',
          500: '#ffc933',
          600: '#FFD700',
          700: '#e6c200',
          800: '#b39700',
          900: '#806d00',
          950: '#4d4200',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
