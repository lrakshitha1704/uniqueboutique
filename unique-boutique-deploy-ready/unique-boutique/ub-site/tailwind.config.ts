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
        "forest-deep": "#07271d",
        forest: "#0b3d2e",
        "forest-soft": "#134a37",
        gold: "#e8c547",
        "gold-soft": "#f3de8a",
        "gold-dim": "#b89a3a",
        ivory: "#faf7ee",
        "ivory-dim": "#f1ead9",
        charcoal: "#211f1a",
      },
      fontFamily: {
        display: [
          "Georgia",
          "Cambria",
          "\"Times New Roman\"",
          "Times",
          "serif",
        ],
        body: [
          "-apple-system",
          "BlinkMacSystemFont",
          "\"Segoe UI\"",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      letterSpacing: {
        "wide-xl": "0.22em",
      },
    },
  },
  plugins: [],
};
export default config;
