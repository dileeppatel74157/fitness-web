import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050505", // deep black
          900: "#080808",
          800: "#111111", // dark charcoal
          700: "#1a1a1a",
          600: "#1e1e1e", // luxury gray
          500: "#262626",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CE72",
          dark: "#A07E1E",
        },
        silver: "#C7C7C7",
        bone: "#F4F1EA",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        jakarta: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.35em",
        tightish: "-0.02em",
      },
      maxWidth: {
        shell: "1440px",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        floatBlob: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(40px,-30px,0) scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        scrollDot: {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "30%": { opacity: "1" },
          "100%": { transform: "translateY(18px)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        floatBlob: "floatBlob 14s ease-in-out infinite",
        shimmer: "shimmer 6s linear infinite",
        scrollDot: "scrollDot 1.8s ease-in-out infinite",
        marquee: "marquee 38s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
