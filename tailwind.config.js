/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        baap: {
          bg: "#060A14",
          bg2: "#0A1020",
          surface: "#0F1628",
          surface2: "#141D33",
          blue: "#5B86FF",
          violet: "#A07BFF",
          cyan: "#2BD4E6",
          ink: "#EEF2FF",
          muted: "#9AA6C2",
          dim: "#7D879F",
        }
      }
    },
  },
  plugins: [],
}
