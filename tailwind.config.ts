import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        "bg-card": "var(--bg-card)",
        primary: "var(--text-primary)",
        muted: "var(--text-muted)",
        accent: "var(--accent)",
        border: "var(--border)",
      },
      fontFamily: {
        sans: ["var(--sans)"],
        mono: ["var(--mono)"],
      },
      fontSize: {
        "11": ["11px", { lineHeight: "1.4" }],
        "13": ["13px", { lineHeight: "1.5" }],
        "15": ["15px", { lineHeight: "1.65" }],
        "22": ["22px", { lineHeight: "1.4" }],
        hero: [
          "clamp(48px, 9vw, 96px)",
          { lineHeight: "1.05", letterSpacing: "-0.02em" },
        ],
      },
      letterSpacing: {
        hero: "-0.02em",
        heading: "-0.01em",
        subheading: "0em",
        "mono-sm": "0.06em",
        mono: "0.08em",
        "mono-lg": "0.10em",
        "mono-xl": "0.12em",
      },
      transitionDuration: {
        t: "200ms",
      },
      maxWidth: {
        content: "900px",
        section: "1100px",
      },
    },
  },
  plugins: [],
};
export default config;
