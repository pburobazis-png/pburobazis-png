/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f4f6f8',
          100: '#e6eaf0',
          200: '#cbd5e1',
          300: '#94a3b8',
          400: '#64748b',
          500: '#3f4f63',
          600: '#2c3a4d',
          700: '#1f2c3d',
          800: '#16212e',
          900: '#0f1a26',
        },
        accent: {
          50: '#fdf6ec',
          100: '#f9e9cf',
          200: '#f2cf9c',
          300: '#eab165',
          400: '#e39a3f',
          500: '#d97f1f',
          600: '#c26616',
          700: '#a14e14',
          800: '#813d17',
          900: '#6a3316',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
