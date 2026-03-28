/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        crimson: {
          900: '#4a0010',
          800: '#6b0016',
          700: '#8c001e',
        },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at top, #1c1410 0%, #09090b 60%)',
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#e4e4e7',
            a: { color: '#f59e0b' },
            h1: { color: '#fafafa', fontFamily: '"Playfair Display", Georgia, serif' },
            h2: { color: '#fafafa', fontFamily: '"Playfair Display", Georgia, serif' },
            h3: { color: '#fafafa', fontFamily: '"Playfair Display", Georgia, serif' },
            strong: { color: '#fafafa' },
            blockquote: { borderLeftColor: '#f59e0b', color: '#a1a1aa' },
            code: { color: '#f59e0b' },
          },
        },
      },
    },
  },
  plugins: [],
}
