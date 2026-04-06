/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          light: "#f8fafc", // slate-50
          dark: "#0f172a", // slate-900 
        },
        card: {
          light: "#ffffff",
          dark: "#1e293b", // slate-800
        },
        primary: "#3b82f6", // blue-500
        income: "#10b981", // emerald-500
        expense: "#ef4444", // red-500
      }
    },
  },
  plugins: [],
}
