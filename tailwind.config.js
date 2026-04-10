/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#0f0f0f",
          card: "#1a1a1a",
          border: "#2a2a2a",
          accent: "#f5c518",
          "accent-dim": "#c9a012",
          muted: "#555555",
          text: "#f0f0f0",
          sub: "#999999",
        },
      },
      fontFamily: {
        mono: ["SpaceMono", "monospace"],
      },
    },
  },
  plugins: [],
};
