/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Google Sans Flex"', 'sans-serif'],
        // We can leave serif as default or empty since we aren't using it
      },
    },
  },
  plugins: [],
}
