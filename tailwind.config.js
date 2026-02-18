/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0f3d2e",
        accent: "#ffb703",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
