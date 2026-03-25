import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          950: "#061521",
          900: "#0B1F33",
          800: "#15324A",
          700: "#21465F",
        },
        success: {
          500: "#2F8F6B",
          400: "#49B88A",
          300: "#6BD2A6",
        },
        steel: {
          500: "#6B7C93",
          400: "#8EA1B8",
          300: "#B7C4D3",
        },
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 60px rgba(4, 12, 19, 0.32)",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
