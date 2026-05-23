/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B9D",
        secondary: "#4A90E2",
        success: "#51CF66",
        warning: "#FFA500",
        danger: "#E63946",
        background: {
          light: "#FFFFFF",
          dark: "#1A1A1A",
        },
        text: {
          light: "#333333",
          dark: "#FFFFFF",
        },
        border: {
          light: "#EEEEEE",
          dark: "#2A2A2A",
        }
      }
    },
  },
  plugins: [],
}
