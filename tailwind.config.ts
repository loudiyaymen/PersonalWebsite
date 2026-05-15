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
        display: ["var(--display)"],
        sans: ["var(--mono)"],
        mono: ["var(--mono)"],
      },
      fontSize: {
        "11": ["11px", { lineHeight: "1.5" }],
        "13": ["13px", { lineHeight: "1.7" }],
        "15": ["15px", { lineHeight: "1.8" }],
        "22": ["22px", { lineHeight: "1.5" }],
        hero: [
          "clamp(52px, 10vw, 108px)",
          { lineHeight: "1.0", letterSpacing: "-0.03em" },
        ],
      },
      letterSpacing: {
        hero: "-0.03em",
        heading: "-0.02em",
        subheading: "-0.01em",
        "mono-sm": "0.06em",
        mono: "0.08em",
        "mono-lg": "0.10em",
        "mono-xl": "0.12em",
      },
      transitionDuration: {
        t: "180ms",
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
