import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette
        primary: {
          DEFAULT: "#1B4D4D",
          50: "#E8F2F2",
          100: "#D1E5E5",
          200: "#A3CBCB",
          300: "#75B1B1",
          400: "#479797",
          500: "#1B4D4D",
          600: "#163E3E",
          700: "#112F2F",
          800: "#0C2020",
          900: "#071010",
        },
        // Accent - Warm Copper
        accent: {
          DEFAULT: "#B87333",
          50: "#FBF5EE",
          100: "#F7EBDD",
          200: "#EFD7BB",
          300: "#E7C399",
          400: "#DFAF77",
          500: "#B87333",
          600: "#935C29",
          700: "#6E4520",
          800: "#4A2E15",
          900: "#25170B",
        },
        // Background - Warm Cream
        cream: {
          DEFAULT: "#FAF8F5",
          50: "#FDFCFB",
          100: "#FAF8F5",
          200: "#F5F0EB",
          300: "#F0E8E1",
        },
        // Text - Deep Charcoal
        charcoal: {
          DEFAULT: "#2C2C2C",
          50: "#E8E8E8",
          100: "#D1D1D1",
          200: "#A3A3A3",
          300: "#757575",
          400: "#474747",
          500: "#2C2C2C",
          600: "#232323",
          700: "#1A1A1A",
          800: "#121212",
          900: "#090909",
        },
        // Secondary - Sage Green
        sage: {
          DEFAULT: "#7A8B6E",
          50: "#F2F4F0",
          100: "#E5E9E1",
          200: "#CBD3C3",
          300: "#B1BDA5",
          400: "#97A787",
          500: "#7A8B6E",
          600: "#627058",
          700: "#4A5442",
          800: "#31382C",
          900: "#191C16",
        },
      },
      fontFamily: {
        heading: ["Playfair Display", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1rem",
          sm: "1.5rem",
          lg: "2rem",
          xl: "3rem",
        },
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
          "2xl": "1400px",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-in-out forwards",
        "slide-up": "slideUp 0.6s ease-in-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
