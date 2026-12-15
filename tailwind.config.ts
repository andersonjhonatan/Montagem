import type { Config } from 'tailwindcss';

// Cores e fontes do Manual de Marca Seu Montador (v1)
const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        grafite: { DEFAULT: '#1C1B19', 900: '#141311', 800: '#24231F', 700: '#2E2C28', 600: '#3A3834' },
        ambar: '#F2A93B',
        prata: '#D8D8D5',
        linho: { DEFAULT: '#F4EEE4', 200: '#E9E0D2', 300: '#D9CEBD' },
        carvalho: '#B8834F',
        nogueira: '#8A5A2B',
      },
      fontFamily: {
        display: ['var(--font-montserrat)', 'Arial', 'sans-serif'],
        sans: ['var(--font-inter)', 'Arial', 'sans-serif'],
        mono: ['var(--font-roboto-mono)', 'monospace'],
      },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
};

export default config;
