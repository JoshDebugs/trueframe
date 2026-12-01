import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx,mdx}",
    "./src/components/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Trueframe brand: warm, trustworthy, inclusive. Ink + a confident teal-green ("true") + warm sand.
        ink: {
          DEFAULT: "#0E1116",
          soft: "#1A1F29",
          muted: "#5B6472",
        },
        true: {
          50: "#ecfdf6",
          100: "#d1faec",
          200: "#a7f3da",
          300: "#6ee7bf",
          400: "#34d39e",
          500: "#10b981", // primary
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        sand: {
          50: "#faf7f2",
          100: "#f3ece1",
          200: "#e7d9c5",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,0.04), 0 8px 24px rgba(16,24,40,0.08)",
        lift: "0 12px 40px rgba(16,24,40,0.14)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
