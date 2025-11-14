/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        primary: '#1E293B',
        secondary: '#2563EB',
        accent: '#38BDF8',
        highlight: '#0EA5E9',
      },
      backdropBlur: {
        '80px': '80px',
        '120px': '120px',
      },
    },
  },
  plugins: [],
}

