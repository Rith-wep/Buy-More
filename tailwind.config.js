/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        khmer: ["Noto Sans Khmer", "system-ui"],
      },
    },
  },
  plugins: [], 
};
