/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sageRed: '#A80D0D',
        sageNavy: '#132247',
      },
    },
  },
  plugins: [],
}