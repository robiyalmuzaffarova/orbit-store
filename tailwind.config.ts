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
        obsidian: "var(--orvia-obsidian)",
        midnight: {
          DEFAULT: "var(--orvia-midnight)",
          deep: "var(--orvia-midnight-deep)",
          surface: "var(--orvia-surface)",
          elevated: "var(--orvia-elevated)",
        },
        lavender: {
          DEFAULT: "var(--orvia-lavender)",
          soft: "var(--orvia-lavender-soft)",
          mist: "var(--orvia-lavender-mist)",
        },
        violet: {
          glow: "var(--orvia-violet-glow)",
          deep: "var(--orvia-violet-deep)",
        },
        silver: {
          DEFAULT: "var(--orvia-silver)",
          foil: "var(--orvia-silver-foil)",
        },
        slate: {
          cosmic: "var(--orvia-muted)",
        },
        starlight: "var(--orvia-starlight)",
        copper: "var(--orvia-copper)",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "cosmic-radial":
          "radial-gradient(ellipse 80% 55% at 50% -10%, rgba(126, 100, 224, 0.24), transparent 70%)",
        "midnight-card":
          "linear-gradient(145deg, rgba(35, 24, 69, 0.52) 0%, rgba(12, 8, 24, 0.85) 100%)",
      },
      boxShadow: {
        orbit: "0 0 90px -24px rgba(196, 181, 253, 0.3)",
        card: "0 24px 64px -24px rgba(3, 2, 10, 0.9)",
      },
    },
  },
  plugins: [],
};

export default config;
