/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#07182d",
          900: "#0b2240",
          800: "#12345b",
        },
        aqua: {
          300: "#67e8f9",
          500: "#14b8d4",
          600: "#0891b2",
          700: "#0e7490",
        },
        ambercta: {
          400: "#fbbf24",
          500: "#f59e0b",
        },
      },
      fontFamily: {
        sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(7, 24, 45, 0.12)",
        premium: "0 24px 70px rgba(7, 24, 45, 0.16)",
        glass: "0 20px 55px rgba(7, 24, 45, 0.18)",
      },
    },
  },
  plugins: [],
};
