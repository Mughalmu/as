import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#08080A",
          50: "#F5F5F6",
          100: "#E3E3E5",
          200: "#B8B8BE",
          300: "#8C8C95",
          400: "#5C5C66",
          500: "#3A3A42",
          600: "#26262C",
          700: "#18181C",
          800: "#111114",
          900: "#08080A",
          950: "#040405",
        },
        gold: {
          DEFAULT: "#C9A227",
          50: "#FBF4DF",
          100: "#F7EAC0",
          200: "#EFD887",
          300: "#E8C468",
          400: "#D9B23F",
          500: "#C9A227",
          600: "#A8841E",
          700: "#8C6D1F",
          800: "#6B531A",
          900: "#4A3A12",
        },
        ivory: "#F6F2E9",
        smoke: "#9C9891",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "gold-foil":
          "linear-gradient(115deg, #8C6D1F 0%, #E8C468 22%, #FBF4DF 32%, #C9A227 45%, #8C6D1F 60%, #E8C468 78%, #C9A227 100%)",
        "radial-fade":
          "radial-gradient(circle at 50% 0%, rgba(201,162,39,0.14), transparent 60%)",
        noise: "url('/images/noise.png')",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201,162,39,0.25), 0 8px 30px -10px rgba(201,162,39,0.35)",
        "gold-lg": "0 20px 60px -15px rgba(201,162,39,0.35)",
        glass: "0 8px 32px 0 rgba(0,0,0,0.45)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        draw: {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
