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
        // Substitua pelos hexadecimais exatos da sua prancha do Figma:
        brand: {
          primary: "#SUA_COR_PRIMARIA",
          secondary: "#SUA_COR_SECUNDARIA",
        },
        surface: {
          background: "#COR_DE_FUNDO",
          card: "#COR_DOS_CARDS",
          border: "#COR_DAS_BORDAS",
        },
      },
      fontFamily: {
        // Substitua pelo nome da fonte do seu Design System
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;