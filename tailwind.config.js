/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        'doctor-red': '#dc2626',
        'doctor-dark': '#0a0a0a',
        'doctor-gold': '#fbbf24',
      },
    },
  },
  plugins: [],
}
