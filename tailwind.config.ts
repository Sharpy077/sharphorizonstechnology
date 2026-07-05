import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}", "./content/**/*.mdx"],
  theme: {
    extend: {
      colors: {
        horizon: {
          50: "#eef7ff",
          100: "#d9edff",
          200: "#bce0ff",
          300: "#8ecdff",
          400: "#59b0ff",
          500: "#338fff",
          600: "#1b6ef5",
          700: "#1457e1",
          800: "#1747b6",
          900: "#193f8f",
          950: "#142857",
        },
        ink: {
          50: "#f6f7f9",
          100: "#ebedf1",
          200: "#d3d8e0",
          300: "#acb6c5",
          400: "#7f8da4",
          500: "#5f6f8a",
          600: "#4b5872",
          700: "#3e485d",
          800: "#363e4f",
          900: "#303644",
          950: "#20242e",
        },
      },
      maxWidth: {
        "8xl": "88rem",
      },
    },
  },
  plugins: [],
};

export default config;
