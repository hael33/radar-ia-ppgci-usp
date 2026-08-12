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
        usp: {
          blue: "#002D62",
          blueDark: "#001A3B",
          blueLight: "#004085",
          gold: "#F2A900",
          goldHover: "#D99700",
          grayBg: "#F8F9FA",
          charcoal: "#212529",
          slate: "#495057",
        },
      },
      fontFamily: {
        serif: ["Merriweather", "Playfair Display", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -5px rgba(0, 45, 98, 0.08)",
        cardHover: "0 20px 40px -10px rgba(0, 45, 98, 0.16)",
      },
    },
  },
  plugins: [],
};
export default config;
