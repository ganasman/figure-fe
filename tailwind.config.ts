import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0a",
        brand: { DEFAULT: "#5b4fe0", dark: "#3f33b8", soft: "#c9c3f7", card: "#d9d4fa" },
        blush: "#f7a8ee",
        mint: "#8ef5d5",
        lime: "#b6f26b",
      },
      fontFamily: {
        display: ["Unbounded", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: { soft: "4px 6px 0 rgba(63,51,184,0.25)" },
    },
  },
  plugins: [],
};
export default config;
