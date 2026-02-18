/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'terminal-amber': '#ff9900',
        'terminal-green': '#00ff00',
        'terminal-black': '#000000',
        'terminal-dark': '#0a0a0a',
      },
      fontFamily: {
        'mono': ['Roboto Mono', 'Courier New', 'monospace'],
      },
      borderRadius: {
        'none': '0px',
      },
    },
  },
  plugins: [],
};
