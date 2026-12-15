/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#effaf8",
          100: "#d3f3ee",
          500: "#14a090",
          600: "#0f8577",
          700: "#0d6a60",
        },
      },
    },
  },
  plugins: [],
};
