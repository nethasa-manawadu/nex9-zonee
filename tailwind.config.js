module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        royal: ["Cormorant", "serif"],
        mini: ['"Montserrat"', 'sans-serif'],
      },
      colors: {
        'royal-dark': '#0a0a0a',
        'royal-darker': '#000000ff',
        'royal-gold': '#ddd1b3ff',
        'royal-gold-light': '#f4e5c2',
        'royal-gold-dark': '#b0a07bff',
        'royal-light': '#f8f8f8',
        'royal-red': '#8b0000',
      },
      backgroundImage: {
        'royal-pattern': "url('/src/assets/royal-pattern.jpg')",
      },
      boxShadow: {
        'royal': '0 0 15px rgba(212, 175, 55, 0.3)',
      }
    },
  },
  plugins: [],
}