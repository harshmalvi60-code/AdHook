import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#F85026",
          50: "#FEF1ED",
          100: "#FDDDD2",
          200: "#FBBBA6",
          300: "#F99879",
          400: "#F8744D",
          500: "#F85026",
          600: "#D63A12",
          700: "#A22C0E",
          800: "#6E1E09",
          900: "#3A1005",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          50: "#F7F7F7",
          100: "#EFEFEF",
          200: "#D9D9D9",
          300: "#B3B3B3",
          400: "#8C8C8C",
          500: "#666666",
          600: "#404040",
          700: "#262626",
          800: "#171717",
          900: "#0A0A0A",
        },
      },
      fontFamily: {
        display: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "marquee": "marquee 35s linear infinite",
        "shimmer": "shimmer 2.4s ease-in-out infinite",
        "float-slow": "float 6s ease-in-out infinite",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      boxShadow: {
        "brand": "0 8px 32px -8px rgba(248, 80, 38, 0.35)",
        "brand-lg": "0 20px 60px -16px rgba(248, 80, 38, 0.4)",
        "soft": "0 2px 12px -2px rgba(10, 10, 10, 0.06)",
        "soft-lg": "0 12px 40px -8px rgba(10, 10, 10, 0.08)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(10,10,10,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,10,10,0.04) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse at top, rgba(248,80,38,0.08), transparent 60%)",
      },
    },
  },
  plugins: [],
};

export default config;
