import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ccimm: {
          white: "#FFFFFF",
          green: "#1B4332",
          red: "#C1121F",
          text: "#1B4332",
          "text-muted": "rgba(27, 67, 50, 0.72)",
          "text-soft": "rgba(27, 67, 50, 0.55)",
          border: "rgba(27, 67, 50, 0.14)",
          "border-strong": "rgba(27, 67, 50, 0.24)",
          "red-soft": "rgba(193, 18, 31, 0.1)",
          "red-soft-strong": "rgba(193, 18, 31, 0.24)",
          "green-soft": "rgba(27, 67, 50, 0.1)",
          "white-soft": "rgba(255, 255, 255, 0.82)",
          "white-muted": "rgba(255, 255, 255, 0.64)",
          "white-faint": "rgba(255, 255, 255, 0.45)",
        },
      },
      boxShadow: {
        ccimm: "0 20px 60px rgba(27, 67, 50, 0.12)",
      },
      fontFamily: {
        body: "var(--font-body), Inter, sans-serif",
        display: "var(--font-display), Roboto Slab, serif",
      },
      lineHeight: {
        tight: "1.1",
        snug: "1.2",
        normal: "1.5",
        relaxed: "1.6",
        loose: "1.7",
      },
    },
  },
  plugins: [],
};

export default config;
