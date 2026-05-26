/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#080a0f",
        panel: "rgba(13, 18, 29, 0.72)",
        ink: "#eef7fb",
        muted: "#8fa3ad",
        pulse: "#00e5c3",
        coral: "#ff5c7a",
        signal: "#ffc857",
        clinical: "#41b6ff",
        violet: "#a48bff",
      },
      boxShadow: {
        glow: "0 0 38px rgba(0, 229, 195, 0.18)",
        danger: "0 0 42px rgba(255, 92, 122, 0.24)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};

