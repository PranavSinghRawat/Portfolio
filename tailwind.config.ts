import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0c0d0d",
        graphite: "#171918",
        paper: "#f6f2eb",
        mist: "#e6e0d6",
        mineral: "#97a8a3",
        copper: "#b7784a",
        signal: "#c5f06f",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
      boxShadow: {
        quiet: "0 22px 80px rgba(12, 13, 13, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
