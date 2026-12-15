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
        ivoryCanvas: "#F9F8F5",
        ivorySoft: "#F1EFEA",
        navy: {
          abyss: "#0A1628",
          royal: "#0F2040",
          slate: "#182F59",
          border: "#23334F",
        },
        gold: {
          DEFAULT: "#B88928",
          antique: "#9E731D",
          champagne: "#E5C36E",
          tint: "#F9F8F5",
          tintBorder: "#DDDAD2",
          bronze: "#8A6518",
        },
        ink: {
          DEFAULT: "#0D172A",
          body: "#334155",
          muted: "#64748B",
        },
        borderSoft: "#DDDAD2",
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        heading: [
          "var(--font-outfit)",
          "var(--font-plus-jakarta)",
          "system-ui",
          "sans-serif",
        ],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
