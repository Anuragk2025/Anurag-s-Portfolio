export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#007AFF',
          secondary: '#5856D6',
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        serif: ["Outfit", "serif"],
      },
      borderRadius: {
        'apple': '18px',
        'apple-sm': '12px',
      }
    },
  },
  plugins: [],
}

