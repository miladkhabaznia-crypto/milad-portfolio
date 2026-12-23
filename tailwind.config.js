/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0e1f36",
        limestone: "#f8f7f4",
        lapisnight: "#08111e",
        steel: {
          50: "#f0f5fa",
          100: "#dce7f3",
          200: "#bdd3ea",
          300: "#8fb4dc",
          400: "#5d92c9",
          500: "#2e6da8",
          600: "#16325b",
          700: "#11284a",
          800: "#0d203c",
          900: "#09172d",
          950: "#061020"
        },
        bronze: {
          50: "#fbf7ef",
          100: "#f4ebd7",
          200: "#e7d3aa",
          300: "#d6b575",
          400: "#c79b4b",
          500: "#b88628",
          600: "#9c6e1e",
          700: "#7d5518",
          800: "#634315",
          900: "#4f3613"
        },
        turquoise: {
          50: "#eef8fb",
          100: "#d6eef6",
          200: "#b0dfee",
          300: "#79c8e1",
          400: "#38a8cc",
          500: "#1282a8",
          600: "#0f6a8b",
          700: "#105570",
          800: "#11475d",
          900: "#123c4e"
        }
      },
      fontFamily: {
        fa: ["VazirmatnLocal", "Vazirmatn", "IRANSans", "Segoe UI", "Tahoma", "sans-serif"],
        sans: ["InterLocal", "Inter", "Segoe UI", "system-ui", "-apple-system", "sans-serif"]
      }
    }
  },
  plugins: []
};
