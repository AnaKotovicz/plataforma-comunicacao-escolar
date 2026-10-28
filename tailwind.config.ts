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
        brand: {
          DEFAULT: "#00B74A", // Primary
          hover: "#00C853",   // Hover
          dark: "#008236",    // Active / Pressed
          soft: "#DCFCE7",    // Soft
          disabled: "#D1D5DC",
        },
        surface: {
          background: "#F3F4F6", // App Background
          card: "#FFFFFF",       // Card / Modal
          subtle: "#F8F9FA",     // Input / Subtle
          border: "#E5E7EB",     // Divider / Border
        },
        content: {
          primary: "#101828",   // Text Primary
          secondary: "#797F8A", // Text Secondary
          disabled: "#99A1AF",  // Text Disabled
        },
        status: {
          success: "#008236",
          warning: "#A65F00",
          error: "#D60700",
          info: "#1447E6",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
      },
      boxShadow: {
        card: "0 2px 6px rgba(0, 0, 0, 0.06)",
        floating: "0 6px 24px rgba(0, 0, 0, 0.12)",
        modal: "0 24px 72px rgba(0, 0, 0, 0.24)",
      },
    },
  },
  plugins: [],
};

export default config;