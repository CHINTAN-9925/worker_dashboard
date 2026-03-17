import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
      },
      colors: {
        saffron: {
          50: "#fff8ed",
          100: "#ffefd4",
          200: "#ffd9a8",
          300: "#ffbb70",
          400: "#ff9236",
          500: "#ff6f0e",
          600: "#f05209",
          700: "#c73c09",
          800: "#9e3110",
          900: "#7f2b10",
        },
        teal: {
          50: "#effcf9",
          100: "#d7f5ef",
          200: "#b3ebdf",
          300: "#7ed9c9",
          400: "#47bfad",
          500: "#2da394",
          600: "#228278",
          700: "#1e6862",
          800: "#1c5350",
          900: "#1b4543",
        },
        warm: {
          50: "#faf9f7",
          100: "#f2efea",
          200: "#e5ded5",
          300: "#d4c9ba",
          400: "#bfae99",
          500: "#a99380",
          600: "#937b68",
          700: "#7a6456",
          800: "#655349",
          900: "#54453e",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 3s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "warm-gradient": "linear-gradient(135deg, #fff8ed 0%, #ffefd4 50%, #effcf9 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
