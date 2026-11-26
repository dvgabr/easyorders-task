/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Clash Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Clash Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        label: ['Raleway', 'Clash Grotesk', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          black: '#141414',
          gray: '#6b7280',
        },
        ink: {
          DEFAULT: '#141414',
          strong: '#292929',
          muted: '#666666',
          faint: '#8f8f8f',
          subtle: '#7a7a7a',
        },
        canvas: '#f2f2f2',
        line: '#e6e6e6',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
};
