/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'rgb(36 43 53 / <alpha-value>)',
        secondary: 'rgb(65 75 88 / <alpha-value>)',
        accent: 'rgb(242 140 56 / <alpha-value>)',
        cream: 'rgb(252 239 227 / <alpha-value>)',
        surface: 'rgb(247 247 248 / <alpha-value>)',
        ink: 'rgb(36 43 53 / <alpha-value>)',
        mist: 'rgb(247 247 248 / <alpha-value>)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 16px rgba(36, 43, 53, 0.06)',
        soft: '0 2px 8px rgba(36, 43, 53, 0.04)',
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem',
      },
    },
  },
  plugins: [],
};
