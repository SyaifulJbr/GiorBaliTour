import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neon/Cyber Colors
        neon: {
          cyan: "#00FFFF",
          pink: "#FF006E",
          purple: "#B200FF",
          green: "#00FF41",
          blue: "#0080FF",
          yellow: "#FFFF00",
          orange: "#FF6B00",
          red: "#FF0000",
        },
        cyber: {
          dark: "#0A0E27",
          darker: "#050812",
          darkest: "#000000",
          gray: "#1a1f3a",
          lightgray: "#2d3561",
        },
      },
      backgroundColor: {
        cyber: "#0A0E27",
        "cyber-dark": "#050812",
        "cyber-darker": "#000000",
        "cyber-gray": "#1a1f3a",
      },
      borderColor: {
        neon: {
          cyan: "#00FFFF",
          pink: "#FF006E",
          purple: "#B200FF",
          green: "#00FF41",
          blue: "#0080FF",
        },
      },
      boxShadow: {
        "neon-cyan": "0 0 10px #00FFFF, 0 0 20px #00FFFF",
        "neon-pink": "0 0 10px #FF006E, 0 0 20px #FF006E",
        "neon-purple": "0 0 10px #B200FF, 0 0 20px #B200FF",
        "neon-green": "0 0 10px #00FF41, 0 0 20px #00FF41",
        "neon-blue": "0 0 10px #0080FF, 0 0 20px #0080FF",
        "glow-cyan": "0 0 20px rgba(0, 255, 255, 0.5), 0 0 40px rgba(0, 255, 255, 0.2)",
        "glow-pink": "0 0 20px rgba(255, 0, 110, 0.5), 0 0 40px rgba(255, 0, 110, 0.2)",
      },
      textColor: {
        neon: {
          cyan: "#00FFFF",
          pink: "#FF006E",
          purple: "#B200FF",
          green: "#00FF41",
          blue: "#0080FF",
        },
      },
      animation: {
        "neon-glow": "neon-glow 2s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        "scan-line": "scan-line 8s linear infinite",
      },
      keyframes: {
        "neon-glow": {
          "0%, 100%": { textShadow: "0 0 10px #00FFFF, 0 0 20px #00FFFF" },
          "50%": { textShadow: "0 0 20px #00FFFF, 0 0 40px #00FFFF" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
