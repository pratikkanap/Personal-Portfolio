import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        soft: "var(--text-muted)",
        primary: "var(--accent)",
        accent: "var(--accent2)",
      },
      fontFamily: {
        sans: ["Space Grotesk", "system-ui", "sans-serif"],
        display: ["Syne", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        glow: "0 0 35px rgba(0, 212, 255, 0.25)",
        card: "0 20px 50px rgba(0, 0, 0, 0.4)"
      },
      backgroundImage: {
        "grid-fade": "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "hero-radial": "radial-gradient(circle at 20% 20%, rgba(0,212,255,0.15), transparent 40%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.12), transparent 45%)"
      },
    }
  },
  plugins: []
};

export default config;
