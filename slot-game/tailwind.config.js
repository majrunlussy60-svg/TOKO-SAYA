module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 0.5s linear',
        'bounce-slow': 'bounce 1s ease-in-out',
      }
    }
  },
  plugins: []
}
