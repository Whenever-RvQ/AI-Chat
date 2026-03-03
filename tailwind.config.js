/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html", 
    "./src/**/*.{js,ts,jsx,tsx,vue}",
  ],
  darkMode: 'class', // 或者 'media'，这里使用'class'以便通过类名控制
  theme: {
    extend: {},
  },
  plugins: [],
}