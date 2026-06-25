/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1E3A2F',
          dark: '#14271F',
          light: '#2C5142',
        },
        sage: {
          DEFAULT: '#A3B18A',
          dark: '#7F9167',
          light: '#BCC6AE',
        },
        beige: {
          DEFAULT: '#E8DFC8',
          dark: '#D4C9A8',
          light: '#F4EFE2',
        },
        walnut: {
          DEFAULT: '#5C4033',
          dark: '#3E2A20',
          light: '#7B5949',
        },
        gold: {
          DEFAULT: '#D4B483',
          dark: '#B89662',
          light: '#E6D0AC',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
