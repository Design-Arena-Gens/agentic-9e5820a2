import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6E3FFA",
        secondary: "#09C6F9",
        midnight: "#0B0E1B",
        accent: "#F9C80E"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(circle at top, rgba(109,63,250,0.35), transparent 60%)",
        "gradient-ring": "radial-gradient(circle, rgba(9,198,249,0.3), transparent 65%)"
      },
      boxShadow: {
        glow: "0 0 80px rgba(110,63,250,0.45)",
        panel: "0 20px 50px rgba(8, 12, 36, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
