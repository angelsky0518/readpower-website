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
          50: "#f0f5ff",
          100: "#e0eaff",
          200: "#c7d7fe",
          300: "#a4bcfd",
          400: "#8098f9",
          500: "#5b74f0",
          600: "#4a5de0", // Logo blue approx
          700: "#3d4bc0",
          800: "#34409b",
          900: "#2f387c",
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
