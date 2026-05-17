import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brutal: {
          black: "#0a0a0a",
          white: "#f4f0e8",
          acid: "#c8ff00",
          blood: "#ff2a00",
          concrete: "#8a8a8a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        brutal: "4px 4px 0 0 #0a0a0a",
        "brutal-lg": "8px 8px 0 0 #0a0a0a",
        acid: "4px 4px 0 0 #c8ff00",
      },
    },
  },
  plugins: [],
};

export default config;
