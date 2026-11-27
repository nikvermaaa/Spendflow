import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Inter Display"',
          '"Inter"',
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        display: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Inter Display"',
          '"Inter"',
          '"SF Pro Display"',
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      letterSpacing: {
        tighter: "-0.05em",
        tight: "-0.04em",
        snug: "-0.02em",
      },
      colors: {
        woday: {
          bg: "#000000",
          card: "#0d0d0d",
          cardHover: "#141414",
          surface: "#f5f5f5",
          muted: "#757575",
          border: "rgba(255, 255, 255, 0.1)",
          borderHover: "rgba(255, 255, 255, 0.22)",
        },
      },
      borderRadius: {
        pill: "120px",
        island: "48px",
        card: "28px",
        squircle: "12px",
      },
    },
  },
  plugins: [],
};
export default config;
