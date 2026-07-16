/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B5CF6", // purple
        secondary: "#10B981", // emerald green
        accent: "#EC4899", // pink
      }
    },
  },
  plugins: [],
}
