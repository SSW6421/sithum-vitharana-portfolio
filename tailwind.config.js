/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './js/**/*.js'
  ],
  theme: {
    extend: {
      colors: {
        tealAccent: {
          DEFAULT: '#2dd4bf',
          hover: '#14b8a6',
          subtle: 'rgba(45, 212, 191, 0.12)',
        },
        charcoal: {
          950: '#131516',
          900: '#181b1c',
          850: '#202426',
          800: '#272c2e',
          700: '#343a3d',
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      }
    }
  },
  plugins: [],
};
