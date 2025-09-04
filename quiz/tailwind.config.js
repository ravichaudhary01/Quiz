/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",              // Scan index.html for classes
    "./src/**/*.{js,jsx,ts,tsx}" // Scan all JS/TS/JSX/TSX files inside src folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
