/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {

      /* Custom Colors */
      colors: {
        primary: "#1e40af",
        secondary: "#0f172a",
      },

      /* Custom Animations */
      animation: {
        fadeIn: "fadeIn 1.2s ease-in-out",
        marquee: "marquee 25s linear infinite",
      },

      /* Keyframes */
      keyframes: {

        fadeIn: {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        marquee: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },

      },

    },
  },

  plugins: [],
};