/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Kantumruy Pro", "Noto Sans Khmer", "system-ui", "sans-serif"],
        khmer: ["Kantumruy Pro", "Noto Sans Khmer", "system-ui"],
      },
    },
  },
  plugins: [], 
};
