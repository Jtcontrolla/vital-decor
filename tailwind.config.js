/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./lib/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ivory: "#F6F1EA",
        champagne: "#E8DDCC",
        sand: "#D3C2AA",
        taupe: "#A6968A",
        warmgrey: "#837B73",
        charcoal: "#2A2521",
        espresso: "#1A1410",
        bronze: { DEFAULT: "#A6774B", light: "#C79A6D", dark: "#7E5634" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Manrope", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: { label: "0.22em" },
      transitionTimingFunction: { lux: "cubic-bezier(0.22, 1, 0.36, 1)" },
      maxWidth: { site: "1440px" },
    },
  },
  plugins: [],
};
