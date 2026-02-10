import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0f1115",
        sand: "#f4f0e6",
        clay: "#c8a991",
        dusk: "#2b2f3a",
        moss: "#2f5d50",
        ember: "#cc6f3c"
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-space)", "sans-serif"]
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)",
        "hero-gradient": "linear-gradient(120deg, #f4f0e6 0%, #e8ddd1 40%, #f1e9df 100%)"
      }
    }
  },
  plugins: []
};

export default config;
