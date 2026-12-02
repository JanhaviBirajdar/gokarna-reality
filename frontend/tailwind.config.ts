import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0C2118',
          900: '#143326',
          800: '#1B4332',
          700: '#245741',
          600: '#2E6F52',
          100: '#E5EFEA',
        },
        gold: {
          600: '#A17C38',
          500: '#C5A059',
          400: '#D4B578',
          200: '#ECE0C6',
          100: '#F7F1E3',
        },
        ivory: {
          50: '#FDFCF9',
          100: '#FBF9F5',
          200: '#F3EFE6',
          300: '#E6DFD1',
        },
        charcoal: {
          900: '#181A1C',
          800: '#232629',
          700: '#353A3F',
          500: '#5C636A',
          300: '#B5BAC0',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        luxury: '0 20px 50px -15px rgba(20, 51, 38, 0.12)',
        card: '0 8px 30px -10px rgba(24, 26, 28, 0.08)',
      },
    },
  },
  plugins: [],
};

export default config;
