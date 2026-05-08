import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#F5F1EA",
          50: "#FAF7F2",
          100: "#F5F1EA",
          200: "#EDE6DA",
        },
        espresso: {
          DEFAULT: "#1F1A15",
          900: "#100D0A",
          800: "#1F1A15",
          700: "#2E2620",
          600: "#3D332B",
        },
        terracotta: {
          DEFAULT: "#A85C44",
          light: "#C77A60",
        },
        olive: {
          DEFAULT: "#6B6A4C",
          light: "#8A8967",
        },
        taupe: {
          DEFAULT: "#9A8A78",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
