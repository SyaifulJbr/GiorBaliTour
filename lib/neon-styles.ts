// Utility classes untuk styling neon/cyber yang dapat digunakan di seluruh aplikasi

export const neonClasses = {
  // Text colors
  text: {
    cyan: "text-neon-cyan",
    pink: "text-neon-pink",
    purple: "text-neon-purple",
    green: "text-neon-green",
    blue: "text-neon-blue",
  },

  // Glowing text effects
  glowText: {
    cyan: "neon-text",
    pink: "neon-text-pink",
  },

  // Box styles
  box: {
    cyan: "neon-box",
    pink: "neon-box-pink",
    purple: "neon-box-purple",
  },

  // Buttons
  button: {
    cyan: "btn-neon",
    pink: "btn-neon-pink",
  },

  // Border styles
  border: {
    cyan: "border-2 border-neon-cyan",
    pink: "border-2 border-neon-pink",
    purple: "border-2 border-neon-purple",
  },

  // Background
  background: {
    cyber: "bg-cyber-darker",
    cybercyan: "bg-cyan-900 bg-opacity-10",
    cyberpink: "bg-pink-900 bg-opacity-10",
  },

  // Shadow/Glow
  shadow: {
    cyan: "shadow-neon-cyan",
    pink: "shadow-neon-pink",
    purple: "shadow-neon-purple",
    glowCyan: "shadow-glow-cyan",
    glowPink: "shadow-glow-pink",
  },

  // Animation
  animation: {
    glow: "animate-neon-glow",
    pulse: "animate-pulse-glow",
    scan: "animate-scan-line",
  },
};

// Helper function untuk menggabungkan classes
export function cn(...classes: (string | undefined | false)[]) {
  return classes.filter(Boolean).join(" ");
}

// Preset styling combinations
export const neonPresets = {
  // Button presets
  buttonPrimary: cn("btn-neon", "hover:shadow-neon-cyan"),
  buttonSecondary: cn("btn-neon-pink", "hover:shadow-neon-pink"),

  // Box presets
  cardCyan: cn("neon-box", "p-6", "hover:shadow-glow-cyan", "transition-all"),
  cardPink: cn("neon-box-pink", "p-6", "hover:shadow-glow-pink", "transition-all"),
  cardPurple: cn("neon-box-purple", "p-6", "hover:shadow-neon-purple", "transition-all"),

  // Input presets
  inputField: cn("bg-cyber-gray", "border-2", "border-neon-cyan", "text-white", "px-4", "py-2", "rounded", "focus:outline-none", "focus:border-neon-pink"),

  // Heading presets
  heading1: cn("text-4xl", "font-bold", "neon-text"),
  heading2: cn("text-3xl", "font-bold", "text-white"),
  heading3: cn("text-2xl", "font-bold", "text-white"),
};
