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
        charcoal: {
          950: "#0F1318",
          900: "#141920",
          800: "#1E252F",
          700: "#2C3542",
          600: "#424D5C",
        },
        steel: {
          50: "#F2F6FA",
          100: "#E1EBF3",
          200: "#C5D7E7",
          500: "#2B6294",
          600: "#1E4E79",
          700: "#173C5E",
          800: "#112C46",
        },
        surface: {
          base: "#FFFFFF",
          subtle: "#F6F7F8",
          muted: "#ECEFF2",
          border: "#DDE2E7",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 19, 24, 0.04), 0 8px 24px -12px rgba(15, 19, 24, 0.08)",
        "card-hover": "0 4px 12px rgba(15, 19, 24, 0.06), 0 20px 36px -16px rgba(15, 19, 24, 0.14)",
      },
    },
  },
  plugins: [],
};

export default config;
