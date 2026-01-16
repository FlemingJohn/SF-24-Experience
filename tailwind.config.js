export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        f1: ['Formula1', 'sans-serif'],
      },
      colors: {
        f1: {
          red: '#e10600',
          black: '#15151e',
          white: '#ffffff',
          gray: '#38383f',
        }
      }
    },
  },
  plugins: [],
}
