import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          dark: "#0A0E17",
          light: "#F8FAFC",
        },
        surface: {
          dark: "#121826",
          darker: "#0B0F19",
          borderDark: "#1E293B",
          light: "#FFFFFF",
          borderLight: "#E2E8F0",
        },
        civic: {
          blue: "#2563EB",
          blueHover: "#1D4ED8",
          teal: "#0D9488",
          emerald: "#10B981",
          amber: "#F59E0B",
          rose: "#E11D48",
          violet: "#7C3AED",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Noto Sans Devanagari", "system-ui", "sans-serif"],
        devanagari: ["Noto Sans Devanagari", "sans-serif"],
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.4", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
