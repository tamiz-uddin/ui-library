/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1677ff',
          hover: '#4096ff',
          active: '#0958d9',
        }
      }
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  }
}
