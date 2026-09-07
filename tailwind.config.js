/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        bg: "hsl(var(--bg) / <alpha-value>)",
        surface: "hsl(var(--surface) / <alpha-value>)",
        surface2: "hsl(var(--surface-2) / <alpha-value>)",
        edge: "hsl(var(--edge) / <alpha-value>)",
        ink: {
          DEFAULT: "hsl(var(--ink) / <alpha-value>)",
          muted: "hsl(var(--ink-muted) / <alpha-value>)",
          faint: "hsl(var(--ink-faint) / <alpha-value>)",
        },
        brand: {
          DEFAULT: "hsl(var(--brand) / <alpha-value>)",
          soft: "hsl(var(--brand-soft) / <alpha-value>)",
          ink: "hsl(var(--brand-ink) / <alpha-value>)",
        },
        copper: {
          DEFAULT: "hsl(var(--copper) / <alpha-value>)",
          soft: "hsl(var(--copper-soft) / <alpha-value>)",
        },
        ok: "hsl(var(--ok) / <alpha-value>)",
      },
      fontFamily: {
        display: ["'Archivo'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      backgroundImage: {
        "trace-grid":
          "linear-gradient(hsl(var(--edge) / 0.7) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--edge) / 0.7) 1px, transparent 1px)",
      },
      backgroundSize: {
        trace: "44px 44px",
      },
      boxShadow: {
        card: "0 1px 2px hsl(var(--ink) / 0.04), 0 12px 28px -12px hsl(var(--ink) / 0.14)",
        "card-lg": "0 2px 4px hsl(var(--ink) / 0.04), 0 24px 48px -16px hsl(var(--ink) / 0.18)",
        ring: "0 0 0 1px hsl(var(--brand) / 0.35)",
      },
      keyframes: {
        drawLine: {
          "0%": { strokeDashoffset: 900 },
          "100%": { strokeDashoffset: 0 },
        },
        pulseDot: {
          "0%, 100%": { opacity: 1, transform: "scale(1)" },
          "50%": { opacity: 0.45, transform: "scale(0.82)" },
        },
        riseIn: {
          "0%": { opacity: 0, transform: "translateY(10px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        drawLine: "drawLine 2.2s cubic-bezier(0.16,1,0.3,1) forwards",
        pulseDot: "pulseDot 2.4s ease-in-out infinite",
        riseIn: "riseIn 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
      },
      borderRadius: {
        xl2: "1rem",
      },
    },
  },
  plugins: [],
};
