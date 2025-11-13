import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx,js,jsx,mdx}",
    "./components/**/*.{ts,tsx,js,jsx,mdx}",
    "./lib/**/*.{ts,tsx,js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        muted: "var(--muted)",
        glitch: "var(--glitch)",
        glitch2: "var(--glitch-2)",
        glitch3: "var(--glitch-3)",
        card: "var(--card)",
        border: "var(--border)",
      },
      boxShadow: {
        neon: "0 0 10px var(--glitch), 0 0 30px var(--glitch-2)",
      },
    },
  },
  plugins: [animate],
};
export default config;
