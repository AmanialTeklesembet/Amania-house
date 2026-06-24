/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        midnight: '#050816',
        panel: 'rgba(15, 23, 42, 0.62)',
        line: 'rgba(148, 163, 184, 0.18)',
      },
      boxShadow: {
        glow: '0 0 48px rgba(59, 130, 246, 0.28)',
      },
      backgroundImage: {
        aurora:
          'radial-gradient(circle at 18% 18%, rgba(37, 99, 235, 0.36), transparent 32%), radial-gradient(circle at 78% 8%, rgba(147, 51, 234, 0.32), transparent 30%), linear-gradient(135deg, #050816 0%, #111827 54%, #120b2f 100%)',
      },
    },
  },
  plugins: [],
};
