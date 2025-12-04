/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "hunt-green": "#22c55e",
        "hunt-cyan": "#0ea5e9"
      },
      boxShadow: {
        "hunt-glow": "0 0 60px rgba(34,197,94,0.45)"
      }
    }
  },
  plugins: []
};
