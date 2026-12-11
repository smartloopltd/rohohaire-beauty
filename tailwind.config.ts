import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        obsidian: "#0D0C0B",
        charcoal: "#171513",
        champagne: "#C8A97E",
        champagneLight: "#E2CCA8",
        ivory: "#F7F4EF",
        taupe: "#9C948A",
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
    },
  },
};

export default config;
