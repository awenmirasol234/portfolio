/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: {
          light: '#F8F8F7',
          card: '#FFFFFF',
          border: '#E6E6E4',
          subtle: '#F0F0EE',
        },
        carbon: {
          dark: '#0C0C0D',
          card: '#141416',
          border: '#232326',
          subtle: '#1A1A1D',
        },
        featured: {
          light: '#F1E8D7',
          dark: '#332A1B',
          'border-light': '#D6BE91',
          'border-dark': '#6F5A34',
          'text-light': '#6B4B1F',
          'text-dark': '#E4CC9C',
        },
      }
    },
  },
  plugins: [],
}
