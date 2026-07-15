import type { Config } from "tailwindcss";

/**
 * Crystal + rose-gold design tokens for Echoes of Tomorrow.
 * These tokens are the single source of truth for the visual theme applied
 * across the UI component library and all scenes (Requirements 27.1, 28.2).
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep, near-black romantic background base.
        night: {
          DEFAULT: "#16000a",
          soft: "#220912",
          mist: "#2e1420",
        },
        // Rose-gold accent system.
        rosegold: {
          50: "#fdf3f0",
          100: "#f9e0d8",
          200: "#f2c1b2",
          300: "#e8a08b",
          400: "#dd8368",
          500: "#c96f4f", // primary rose-gold accent
          600: "#b08a6e", // metallic mid
          700: "#8a6a54",
          800: "#5f4a3b",
          900: "#3a2c23",
        },
        // Crystal glass tints (used with transparency + blur).
        crystal: {
          light: "#fbeef2",
          DEFAULT: "#f6d8e0",
          mid: "#e9b9c6",
          deep: "#c98ea0",
          shadow: "#7a4a5a",
        },
        // Warm text color from the reference styling.
        blush: "#ffdada",
      },
      fontFamily: {
        display: ['"Lilita One"', "system-ui", "sans-serif"],
        letter: ['"Cormorant Garamond"', "Georgia", "serif"],
        ui: ['"Inter"', "system-ui", "sans-serif"],
      },
      backdropBlur: {
        crystal: "14px",
      },
      borderRadius: {
        crystal: "1.25rem",
      },
      boxShadow: {
        crystal: "0 8px 40px -12px rgba(201, 111, 79, 0.45)",
        glow: "0 0 24px rgba(233, 185, 198, 0.55)",
      },
      transitionTimingFunction: {
        // Shared motion easing (Requirement 27.1).
        cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
        breathe: "cubic-bezier(0.37, 0, 0.63, 1)",
      },
      keyframes: {
        "gentle-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "soft-glow": {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        "glass-sheen": {
          "0%": { transform: "translateX(-120%) rotate(8deg)", opacity: "0" },
          "35%": { opacity: "0.5" },
          "70%": { opacity: "0" },
          "100%": { transform: "translateX(220%) rotate(8deg)", opacity: "0" },
        },
      },
      animation: {
        "gentle-float": "gentle-float 6s ease-in-out infinite",
        "soft-glow": "soft-glow 4s ease-in-out infinite",
        "glass-sheen": "glass-sheen 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
