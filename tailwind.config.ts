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
        ivoryCanvas: "#F8F7F4",
        ivorySoft: "#F1EFEA",
        navy: {
          abyss: "#060E1F",
          royal: "#0C1B3A",
          slate: "#152952",
        },
        gold: {
          DEFAULT: "#C89B3C",
          antique: "#A97E24",
          champagne: "#E8C872",
          tint: "#FBF6E9",
          tintBorder: "#E9D7AD",
          bronze: "#7D5B14",
        },
        ink: {
          DEFAULT: "#0A162E",
          body: "#3D4B63",
          muted: "#64748B",
        },
        borderSoft: "#E3E0D8",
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
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        "dark-card": "var(--shadow-dark-card)",
      },
    },
  },
  plugins: [],
};

export default config;
