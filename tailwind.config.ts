import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f9f4',
          100: '#dcf1e5',
          200: '#bbe3cd',
          300: '#8dceb0',
          400: '#57b28e',
          500: '#349672',
          600: '#25785b',
          700: '#1e5f49',
          800: '#1b4c3b',
          900: '#183f31',
          950: '#0c231c',
        },
      },
    },
  },
  plugins: [],
}
export default config