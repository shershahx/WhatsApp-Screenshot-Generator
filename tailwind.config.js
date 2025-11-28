/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'ios': ['-apple-system', 'BlinkMacSystemFont', 'San Francisco', 'system-ui', 'sans-serif'],
        'android': ['Roboto', 'sans-serif'],
      },
      colors: {
        ios: {
          blue: '#007AFF',
          green: '#E9FED0',
          gray: '#E5E5EA',
        },
        android: {
          teal: '#00A884',
          white: '#FFFFFF',
        },
      },
    },
  },
  plugins: [],
}
