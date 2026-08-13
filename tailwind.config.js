/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#F5F3EF",
        ink: "#171715",
        taupe: "#8B8478",
        brass: "#B39A72",
        cream: "#FFFFFF",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.35em",
      },
      transitionTimingFunction: {
        elegant: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
}
