import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    borderRadius: {
      DEFAULT: "0px",
      sm: "0px",
      md: "0px",
      lg: "0px",
      xl: "0px",
      "2xl": "0px",
      "3xl": "0px",
      full: "0px",
    },
    extend: {
      colors: {
        background: "#151310",
        surface: {
          DEFAULT: "#151310",
          dim: "#151310",
          "container-lowest": "#100e0b",
          "container-low": "#1e1b18",
          container: "#221f1c",
          "container-high": "#2c2a26",
          "container-highest": "#373431",
          bright: "#3c3935",
        },
        primary: {
          DEFAULT: "#ffb963",
          container: "#d4913a",
          "fixed-dim": "#ffb963",
        },
        "on-primary": {
          DEFAULT: "#472a00",
          container: "#4f2f00",
        },
        "on-surface": {
          DEFAULT: "#e8e1dc",
          variant: "#d6c3b1",
        },
        "on-background": "#e8e1dc",
        outline: {
          DEFAULT: "#9e8e7e",
          variant: "#514437",
        },
        secondary: {
          DEFAULT: "#cbc5c0",
          container: "#4a4642",
        },
        "on-secondary": "#33302c",
      },
      fontFamily: {
        headline: ["var(--font-newsreader)", "serif"],
        body: ["var(--font-work-sans)", "sans-serif"],
        label: ["var(--font-space-grotesk)", "sans-serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
      },
      boxShadow: {
        "amber-glow": "0 0 30px rgba(212,145,58,0.25)",
        "amber-ambient": "0 20px 50px rgba(212,145,58,0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
