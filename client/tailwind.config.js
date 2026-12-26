/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#101C2C',
        gold: '#C8A96A',
        warmwhite: '#FAF8F3',
        charcoal: '#252525',
        softgrey: '#F1F1EF'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 40px -20px rgba(16,28,44,0.25)'
      }
    }
  },
  plugins: []
};