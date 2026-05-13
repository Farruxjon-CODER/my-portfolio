/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Syne'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: "#080a0f",
        "obsidian-2": "#0d1117",
        "obsidian-3": "#111827",
        cyan: { neon: "#00f5ff", glow: "#00c8d4" },
        violet: { neon: "#bf5fff", glow: "#9333ea" },
        glass: "rgba(255,255,255,0.04)",
      },
      backgroundImage: {
        "neon-gradient":
          "linear-gradient(135deg, #00f5ff 0%, #bf5fff 50%, #00f5ff 100%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(0,245,255,0.06) 0%, rgba(191,95,255,0.06) 100%)",
      },
      animation: {
        "spin-slow": "spin 20s linear infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
