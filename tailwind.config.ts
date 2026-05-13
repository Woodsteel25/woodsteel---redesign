import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: "#b8945a",
        "wood-light": "#d4b483",
        "wood-dark": "#6b5a3e",
        cream: "#f7f4f0",
        "warm-white": "#fafaf8",
        charcoal: "#1a1a1a",
        "deep-black": "#0a0a0a",
        stone: "#8a8478",
        muted: "#6b6b6b",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.5rem,8vw,7rem)", { lineHeight: "1.05" }],
        "display-xl": ["clamp(2.5rem,5vw,5rem)", { lineHeight: "1.1" }],
        "display-lg": ["clamp(2rem,4vw,3.5rem)", { lineHeight: "1.15" }],
        "display-md": ["clamp(1.5rem,3vw,2.5rem)", { lineHeight: "1.2" }],
      },
      letterSpacing: {
        widest: "0.25em",
        wider: "0.15em",
        label: "0.2em",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        lineGrow: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-in": "fadeIn 1s ease forwards",
        "line-grow": "lineGrow 1.2s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
