import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2.5rem",
      },
      screens: {
        "2xl": "1240px",
      },
    },
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--ink-soft) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        "line-strong": "rgb(var(--line-strong) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--accent) / <alpha-value>)",
          deep: "rgb(var(--accent-deep) / <alpha-value>)",
          soft: "rgb(var(--accent-soft) / <alpha-value>)",
        },
        success: "rgb(var(--success) / <alpha-value>)",
        night: "rgb(var(--night) / <alpha-value>)",
        "night-soft": "rgb(var(--night-soft) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: [
          "Inter Tight Variable",
          "Inter Tight",
          "Inter Variable",
          "system-ui",
          "sans-serif",
        ],
        mono: ["JetBrains Mono Variable", "JetBrains Mono", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.75rem, 6.4vw, 5.25rem)",
          { lineHeight: "0.99", letterSpacing: "-0.04em" },
        ],
        "display-lg": [
          "clamp(2.25rem, 4.6vw, 3.75rem)",
          { lineHeight: "1.04", letterSpacing: "-0.035em" },
        ],
        "display-md": [
          "clamp(1.75rem, 3vw, 2.5rem)",
          { lineHeight: "1.1", letterSpacing: "-0.03em" },
        ],
        "display-sm": [
          "clamp(1.375rem, 2.2vw, 1.75rem)",
          { lineHeight: "1.2", letterSpacing: "-0.02em" },
        ],
        eyebrow: [
          "0.6875rem",
          { lineHeight: "1", letterSpacing: "0.16em", fontWeight: "500" },
        ],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgb(20 22 26 / 0.04), 0 1px 3px rgb(20 22 26 / 0.03)",
        lift: "0 2px 4px rgb(20 22 26 / 0.04), 0 18px 40px -12px rgb(20 22 26 / 0.14)",
        window:
          "0 2px 4px rgb(20 22 26 / 0.05), 0 12px 24px -8px rgb(20 22 26 / 0.10), 0 48px 96px -32px rgb(20 22 26 / 0.24)",
        chip: "0 1px 2px rgb(20 22 26 / 0.05), 0 8px 20px -6px rgb(20 22 26 / 0.14)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "rise-in": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "sheet-in": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "rise-in": "rise-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        "fade-in": "fade-in 0.5s ease-out both",
        float: "float 7s ease-in-out infinite",
        "sheet-in": "sheet-in 0.25s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
