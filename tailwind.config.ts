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
        bg:       "var(--bg)",
        primary:  "var(--text-primary)",
        muted:    "var(--text-muted)",
        accent:   "var(--accent)",
        "accent-2": "var(--accent-2)",
        border:   "var(--border)",
      },
      fontFamily: {
        display: ["var(--display)"],
        body:    ["var(--body)"],
        sans:    ["var(--body)"],
      },
      fontSize: {
        hero: ["clamp(52px,9vw,96px)", { lineHeight: "1.0", letterSpacing: "-0.025em" }],
      },
      borderRadius: {
        glass: "16px",
      },
      maxWidth: {
        content: "900px",
        section: "1100px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
