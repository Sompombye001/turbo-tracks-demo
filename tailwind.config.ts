import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FFFFFF",
        card: "#FFFFFF",
        red: {
          DEFAULT: "#E10600",
          dark: "#B00500",
        },
        ink: {
          DEFAULT: "#111111",
          soft: "#666666",
        },
        line: "#EEEEEE",
        yellow: "#FFD400",
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        btn: ["var(--font-sora)", "sans-serif"],
      },
      borderRadius: {
        xl2: "24px",
      },
      maxWidth: {
        container: "1440px",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
