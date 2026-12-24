import type { Config } from "tailwindcss";

export default {
  // Hover nur mit Maus. Auf dem Handy bliebe die Farbe nach dem Tippen sonst hängen.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        ivory: "#F7EBD9",
        card: "#FFF8EC",
        ink: "#2B1C10",
        muted: "#665240",
        butter: "#FBE08A",
        honey: "#F6B93B",
        terra: "#E3A06C",
        sage: "#BCC48C",
        line: "#2B1C1055",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Courier New", "monospace"],
        display: ["var(--font-display)", "serif"],
        logo: ["var(--font-logo)", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
