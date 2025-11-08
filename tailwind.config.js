// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
        teal: {
          50: "#f0fdfa",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488", // bg-teal-600
          700: "#0f766e", // text-teal-700
          800: "#0e7490", // Custom: close to teal-800 or cyan-800 in tailwind v2/v3, used for h1
        },
        red: {
          50: "#fef2f2",
          400: "#f87171",
          800: "#991b1b",
        },
        yellow: {
          50: "#fefce8",
          400: "#facc15",
          800: "#a16207",
        },
        blue: {
          50: "#eff6ff",
          400: "#60a5fa",
          800: "#1e40af",
        },
      },
    },
  },
  plugins: [],
};
