/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f5f3ed",
        white: "#fffefa",
        ink: "#292a25",
        olive: "#6f765c",
      },
      fontFamily: {
        sans: ["DM Sans", "Arial", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
