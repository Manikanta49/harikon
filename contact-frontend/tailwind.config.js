/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#1f4ed8' } // example blue used in button
      },
      borderRadius: {
        'xl2': '1rem'
      },

      // 🔥 Glow Animation Added
      animation: {
        glow: "glow 2s ease-in-out infinite",
      },
      keyframes: {
        glow: {
          "0%, 100%": {
            opacity: 1,
            filter: "brightness(1)",
          },
          "50%": {
            opacity: 1,
            filter: "brightness(1.8)",
          },
        },
      },
    },
  },
  plugins: [],
}
