/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#DB4444',
        secondary: '#00FF66',
        accent: '#FFAD33',
        neutral: {
          100: '#FAFAFA',
          200: '#F5F5F5',
          300: '#D9D9D9',
          900: '#000000',
        },
        'button-secondary': '#00FF66',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'category-hover': '0px 1px 13px 0px rgba(0, 0, 0, 0.05)',
      },
    },
  },
  plugins: [],
}
