/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#16a34a", // tailwind emerald-600 approx
          dark: "#0a0a0a"
        }
      }
    },
  },
  plugins: [],
};