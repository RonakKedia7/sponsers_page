import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#f6e8c9",
          subtle: "#edd9a8",
          dot: "#d4b87a",
        },
        surface: {
          DEFAULT: "#fff9ee",
          raised: "#fffdf7",
          hover: "#fff3d6",
        },
        ink: {
          DEFAULT: "#1c1410",
          muted: "#5c4a38",
          faint: "#8a7560",
        },
        accent: {
          DEFAULT: "#d62839",
          bright: "#f04a59",
          muted: "#a81e2c",
        },
        classic: {
          navy: "#1d3557",
          forest: "#2a6f4e",
          mustard: "#e9a319",
        },
        glow: {
          DEFAULT: "#e9a31944",
          strong: "#d6283944",
        },
        tier: {
          platinum: "#6b9bd1",
          gold: "#d4a017",
          silver: "#8a9aaa",
          "in-kind": "#3d9970",
        },
        border: {
          DEFAULT: "#1c1410",
          subtle: "#3d2e22",
          soft: "#c9b08a",
        },
        success: "#2a9d5c",
        danger: "#c1121f",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Georgia", "serif"],
        display: ["var(--font-display)", "cursive"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "3.5rem",
          { lineHeight: "1", letterSpacing: "0.01em", fontWeight: "700" },
        ],
        "display-lg": [
          "2.5rem",
          { lineHeight: "1.05", letterSpacing: "0.01em", fontWeight: "700" },
        ],
        "display-sm": [
          "1.5rem",
          { lineHeight: "1.2", letterSpacing: "0.01em", fontWeight: "600" },
        ],
        label: [
          "0.75rem",
          { lineHeight: "1", letterSpacing: "0.12em", fontWeight: "700" },
        ],
      },
      borderRadius: {
        card: "1.25rem",
        pill: "9999px",
        chunky: "1.5rem",
      },
      borderWidth: {
        cartoon: "3px",
        chunky: "4px",
      },
      boxShadow: {
        cartoon: "4px 4px 0px var(--tw-shadow-color)",
        "cartoon-lg": "6px 6px 0px var(--tw-shadow-color)",
        "cartoon-hover": "2px 2px 0px var(--tw-shadow-color)",
        card: "4px 4px 0px #1c1410",
        glow: "0 0 32px var(--tw-shadow-color)",
        inset: "inset 0 2px 0 var(--tw-shadow-color)",
      },
      animation: {
        shimmer: "shimmer 1.5s ease-in-out infinite",
        bob: "bob 2.5s ease-in-out infinite",
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        drift: "drift 30s linear infinite",
        "drift-reverse": "drift-reverse 30s linear infinite",
        "fade-up": "fade-up 0.45s ease-out both",
        "card-in": "card-in 0.35s ease-out both",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.65" },
        },
        drift: {
          "0%": { transform: "translateX(105vw) rotate(0deg)", opacity: "0" },
          "8%": { opacity: "0.55" },
          "92%": { opacity: "0.55" },
          "100%": {
            transform: "translateX(-8vw) rotate(180deg)",
            opacity: "0",
          },
        },
        "drift-reverse": {
          "0%": { transform: "translateX(-8vw) rotate(0deg)", opacity: "0" },
          "8%": { opacity: "0.45" },
          "92%": { opacity: "0.45" },
          "100%": {
            transform: "translateX(105vw) rotate(-180deg)",
            opacity: "0",
          },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "card-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
};

export default config;
