/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#fff5f7",
        secondary: "#8a5a6b",
        tertiary: "#ffe9f0",
        "black-100": "#fff7f9",
        "black-200": "#ffeef3",
        "white-100": "#5b3040",
        accent: "#ec5f92",
        peach: "#ffb59e",
        blush: "#ffd6e3",
        plum: "#4a2438",
      },
      boxShadow: {
        card: "0px 35px 120px -15px rgba(236, 95, 146, 0.35)",
        glow: "0 0 20px rgba(236, 95, 146, 0.35)",
        "glow-lg": "0 0 40px rgba(255, 181, 158, 0.5)",
      },
      screens: {
        xs: "450px",
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(ellipse 60% 50% at 15% 10%, rgba(255, 182, 213, 0.55), transparent 60%), radial-gradient(ellipse 55% 45% at 85% 15%, rgba(255, 197, 170, 0.6), transparent 60%), radial-gradient(ellipse 50% 40% at 50% 90%, rgba(255, 214, 227, 0.5), transparent 65%), linear-gradient(180deg, #fff5f7 0%, #ffeef3 55%, #fff5f7 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
