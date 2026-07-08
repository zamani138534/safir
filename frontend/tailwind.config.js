/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#142C46',
          50: '#EFF3F7',
          100: '#DCE5EE',
          200: '#B3C5D9',
          300: '#8AA5C3',
          400: '#5A7EA0',
          500: '#2F5D82',
          600: '#234968',
          700: '#1B394F',
          800: '#142C46',
          900: '#0C1B2C',
        },
        gold: {
          DEFAULT: '#B8862E',
          50: '#FBF3E4',
          100: '#F3E1BE',
          400: '#CBA054',
          500: '#B8862E',
          600: '#976D22',
        },
        paper: '#F5F6F8',
        'paper-dark': '#EAEDF1',
      },
      fontFamily: {
        vazir: ['Vazirmatn', 'Tahoma', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'ticket-dots': 'radial-gradient(circle, rgba(20,44,70,0.15) 1.5px, transparent 1.5px)',
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,44,70,0.06), 0 8px 24px -8px rgba(20,44,70,0.12)',
        'card-hover': '0 4px 10px rgba(20,44,70,0.08), 0 16px 32px -12px rgba(20,44,70,0.18)',
      },
    },
  },
  plugins: [],
}
