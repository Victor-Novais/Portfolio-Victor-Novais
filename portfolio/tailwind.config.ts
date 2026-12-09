import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const hsl = (v: string) => `hsl(var(--${v}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2.5rem" },
      screens: { "2xl": "1360px" },
    },
    extend: {
      colors: {
        paper: { DEFAULT: hsl("paper"), 2: hsl("paper-2") },
        ink: { DEFAULT: hsl("ink"), muted: hsl("ink-muted"), faint: hsl("ink-faint") },
        night: { DEFAULT: hsl("night"), 2: hsl("night-2") },
        "on-night": { DEFAULT: hsl("on-night"), muted: hsl("on-night-muted") },
        go: { DEFAULT: hsl("go"), ink: hsl("go-ink"), light: hsl("go-light") },
        line: { DEFAULT: hsl("line"), night: hsl("line-night") },

        border: hsl("border"),
        input: hsl("input"),
        ring: hsl("ring"),
        background: hsl("background"),
        foreground: hsl("foreground"),
        primary: { DEFAULT: hsl("primary"), foreground: hsl("primary-foreground") },
        secondary: { DEFAULT: hsl("secondary"), foreground: hsl("secondary-foreground") },
        destructive: { DEFAULT: hsl("destructive"), foreground: hsl("destructive-foreground") },
        muted: { DEFAULT: hsl("muted"), foreground: hsl("muted-foreground") },
        accent: { DEFAULT: hsl("accent"), foreground: hsl("accent-foreground") },
        popover: { DEFAULT: hsl("popover"), foreground: hsl("popover-foreground") },
        card: { DEFAULT: hsl("card"), foreground: hsl("card-foreground") },
      },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        mega: ["clamp(3.25rem, 0.8rem + 10vw, 10.5rem)", { lineHeight: "0.88" }],
        "display-xl": ["clamp(2.75rem, 1.4rem + 5.4vw, 6rem)", { lineHeight: "0.92" }],
        "display-l": ["clamp(2.25rem, 1.4rem + 3.2vw, 4.25rem)", { lineHeight: "0.95" }],
        "display-m": ["clamp(1.625rem, 1.25rem + 1.6vw, 2.5rem)", { lineHeight: "1.05" }],
        lede: ["clamp(1.125rem, 1rem + 0.45vw, 1.375rem)", { lineHeight: "1.5" }],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 4px)",
        sm: "calc(var(--radius) - 8px)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        "in-out": "var(--ease-in-out)",
      },
      maxWidth: { prose: "64ch" },
    },
  },
  plugins: [animate],
} satisfies Config;
