/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        primary: {
          50: "#edf2ff",
          100: "#dee7ff",
          200: "#c4d2ff",
          300: "#a0b5ff",
          400: "#7a8dff",
          DEFAULT: "#5B65F9",
          600: "#403dee",
          700: "#3530d2",
          800: "#2c2aa9",
          900: "#292986",
          950: "#1a184e",
        },
        secondary: {
          50: "#fef9ec",
          100: "#fcecc9",
          200: "#fad68d",
          300: "#f7bb52",
          400: "#f5a22a",
          DEFAULT: "#e57b10",
          600: "#d35e0c",
          700: "#af400e",
          800: "#8e3112",
          900: "#752a12",
          950: "#431305",
        },
        success: "#76B536",
        gray: {
          scale200: "#09114214",
          scale400: "#09114252",
          scale500A: "#0911427A",
          scale500: "#8589A2",
          scale700: "#626786",
          scale1000: "#171E4D",
          scale1100: "#091142",
          overlay: "#0911420A",
          dashColor: "#09114229",
        },
        secondaryOverlay: "#E57B1014",
        secondaryOverlay1: "#E57B100A",
        secondaryLight: "#FFF5EB",
        surfaceLayer1:"#F7F7F9",
        text: {
          primary: "#091142",
          secondary: "#757995",
        },
        background: {
          DEFAULT: "#f1f1f4",
        },
        foreground: {
          DEFAULT: "#1a184e",
        },
        blue: {
          activeLight: "#5B65F914",
          activeTab: "#5B65F90A",
        },
        red: {
          red600: "#E2503D",
          red700: "#C93E2C",
        },
      },
      boxShadow: {
        "menu-header": "0px 0px 16px 0px var(--PageLayoutMenuHeaderShadow)",
        "sidebar-header-stroke":
          "var(--page-layout-menu-header-stroke, #09114252)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      fontFamily: {
        "sf-pro-display": [
          "SFProDisplay-Regular",
          "SFProDisplay-Medium",
          "SFProDisplay-Bold",
        ],
      },
    },
  },
  plugins: [import("tailwindcss-animate")],
};
