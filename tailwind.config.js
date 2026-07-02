/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vamBackground: '#09090B',
        vamSecondaryBg: '#111827',
        vamCard: '#18181B',
        vamPrimary: '#E50914',
        vamSecondary: '#00C2FF',
        vamHighlight: '#FFD54A',
        vamTextSecondary: '#B0B3C1',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Manrope', 'sans-serif'],
        cinematic: ['Poppins', 'Manrope', 'sans-serif'],
      },
      boxShadow: {
        'glow-primary': '0 0 15px rgba(229, 9, 20, 0.45)',
        'glow-secondary': '0 0 15px rgba(0, 194, 255, 0.45)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
}
