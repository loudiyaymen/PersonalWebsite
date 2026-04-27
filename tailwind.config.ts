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
        "15": ["15px", { lineHeight: "1.6" }],
        "22": ["22px", { lineHeight: "1.4" }],
        hero: [
          "clamp(56px,11vw,152px)",
          { lineHeight: "0.92", letterSpacing: "-0.04em" },
        ],
      },
      letterSpacing: {
        hero: "-0.04em",
        heading: "-0.02em",
        subheading: "-0.01em",
        "mono-sm": "0.08em",
        mono: "0.12em",
        "mono-lg": "0.14em",
        "mono-xl": "0.16em",
      },
      transitionDuration: {
        t: "140ms",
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
