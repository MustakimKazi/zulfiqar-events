/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#1B2A4A',
          dark: '#0F1A30',
          light: '#EEF1F6',
          50: '#EEF1F6',
          100: '#D6DCE8',
          200: '#B0BBCF',
          300: '#8A9AB6',
          400: '#5C7099',
          500: '#3A5280',
          600: '#1B2A4A',
          700: '#0F1A30',
          800: '#0A1220',
          900: '#060B15',
        },
        gold: {
          DEFAULT: '#C5A55A',
          light: '#f5eddc',
          dark: '#a68a3a',
        },
        neutral: {
          50: '#fafaf9',
          100: '#f5f4f2',
          150: '#efedea',
          200: '#e7e5e1',
          300: '#d5d3cd',
          400: '#a8a59e',
          500: '#78756d',
          600: '#57544d',
          700: '#3d3b36',
          800: '#27251f',
          900: '#1a1815',
          950: '#0d0c0a',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-sm': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'heading': ['2.5rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
        'subheading': ['1.75rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'scroll-hint': 'scroll-hint 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-radial-gold': 'radial-gradient(circle, rgba(197,165,90,0.15), transparent 70%)',
        'gradient-radial-brand': 'radial-gradient(circle, rgba(27,42,74,0.1), transparent 70%)',
      },
    },
  },
  plugins: [],
}
