/** @type {import('tailwindcss').Config} */
module.exports = {
  // Scan files in the `app` and `components` directories at the project root.
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // CamelCase colour tokens used in some components
        primaryStart: "#4825DC",
        primaryEnd: "#FF46C8",
        secondaryStart: "#FF6A00",
        secondaryEnd: "#2A90FF",
        background: "#050614",
        surface: "rgba(255, 255, 255, 0.05)",
        border: "rgba(255, 255, 255, 0.12)",
        // Hyphenated colour tokens to support classes like `from-secondary-start`
        "primary-start": "#4825DC",
        "primary-end": "#FF46C8",
        "secondary-start": "#FF6A00",
        "secondary-end": "#2A90FF",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-20px) rotate(-2deg)" },
        },
      },
    },
  },
  plugins: [],
};