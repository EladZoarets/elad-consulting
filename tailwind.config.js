/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        "surface-2": "rgb(var(--surface-2) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        "line-strong": "rgb(var(--line-strong) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        human: "rgb(var(--human) / <alpha-value>)",
        "human-fill": "rgb(var(--human-fill) / <alpha-value>)",
        "on-human": "rgb(var(--on-human) / <alpha-value>)",
        agent: "rgb(var(--agent) / <alpha-value>)",
        "agent-fill": "rgb(var(--agent-fill) / <alpha-value>)",
        "on-agent": "rgb(var(--on-agent) / <alpha-value>)",
        danger: "rgb(var(--danger) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "6px",
        sm: "4px",
        md: "6px",
        lg: "8px",
      },
      fontSize: {
        display: ["clamp(2.25rem, 1.2rem + 4.5vw, 4.5rem)", { lineHeight: "1.12" }],
        h2: ["clamp(1.75rem, 1.2rem + 2.2vw, 3rem)", { lineHeight: "1.2" }],
        h3: ["clamp(1.25rem, 1.05rem + 0.9vw, 1.75rem)", { lineHeight: "1.3" }],
        "body-lg": ["clamp(1.125rem, 1.05rem + 0.4vw, 1.25rem)", { lineHeight: "1.7" }],
        label: ["0.8125rem", { lineHeight: "1.4" }],
      },
    },
  },
  plugins: [],
};
