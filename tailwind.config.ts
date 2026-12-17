import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1a1214",
        soft: "#4d4143",
        muted: "#706366",
        line: "#ddd5d1",
        paper: "#f8f5f1",
        claret: "#330913",
        wine: "#6e1526",
        silk: "#f5ebe6",
      },
      fontFamily: {
        serif: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
