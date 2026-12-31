/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f5f3ff",
          100: "#ede9fe",
          200: "#ddd6fe",
          300: "#c4b5fd",
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed", // Main purple
          700: "#6d28d9",
          800: "#5b21b6",
          900: "#4c1d95",
        },
        cream: {
          50: "#fefdfb",
          100: "#fdf9f3",
          200: "#faf3e6",
          300: "#f5e8d3",
          400: "#edd9b8",
          500: "#e2c49a",
        },
        softpink: {
          50: "#fef7f7",
          100: "#fdeeee",
          200: "#fcd9d9",
          300: "#f9b8b8",
          400: "#f48a8a",
        },
      },
      fontFamily: {
        sans: ["Noto Sans TC", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
