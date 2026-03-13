import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        honey: "#F5A623",
        "honey-dark": "#E08A00",
        "honey-light": "#FFF3D6",
        "honey-pale": "#FFFBF0",
        amber: "#D4760A",
        "black-bee": "#2C1810",
        cream: "#FFF8E7",
        "bee-green": "#58CC02",
        "bee-green-dark": "#46A302",
      },
      fontFamily: {
        fredoka: ["Fredoka One", "cursive"],
        nunito: ["Nunito", "sans-serif"],
      },
      borderRadius: {
        bee: "16px",
      },
    },
  },
  plugins: [],
}

export default config