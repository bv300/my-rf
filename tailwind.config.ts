import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F2F5',
          100: '#DDE2E8',
          200: '#BCC6D3',
          300: '#99AABD',
          400: '#758EA6',
          500: '#53728F',
          600: '#3E566C',
          700: '#2A3641', // Requested primary
          800: '#1B232A',
          900: '#0C1014',
          DEFAULT: '#2A3641',
        },
        accent: {
          DEFAULT: '#60A5FA', // Light blue accent as requested
          dark: '#3B82F6',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        syne: ['var(--font-syne)', 'sans-serif'],
      },
    }
  },
  plugins: []
};

export default config;