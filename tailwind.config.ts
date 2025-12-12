import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Poppins", "system-ui", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9ebff",
          200: "#a8ceff",
          300: "#76b0ff",
          400: "#4593ff",
          500: "#1475ff",
          600: "#0f5bcc",
          700: "#0a4199",
          800: "#062766",
          900: "#031433"
        }
      },
      boxShadow: {
        glow: "0 20px 60px -25px rgba(20, 117, 255, 0.65)"
      },
      borderRadius: {
        "4xl": "2.5rem"
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(120% 120% at 80% 0%, rgba(20,117,255,0.35) 0%, rgba(20,117,255,0) 60%), radial-gradient(120% 120% at 20% 100%, rgba(14,227,203,0.25) 0%, rgba(14,227,203,0) 60%)"
      }
    }
  },
  plugins: []
};

export default config;
