/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta personalizada solicitada (armónica)
        'brand-blue': {
          50: '#eaf6fb',
          100: '#d5eef7',
          200: '#abe0ef',
          300: '#7fcfe6',
          400: '#4fbadf',
          500: '#2596be', // primary blue (usuario)
          600: '#1f7ea0',
          700: '#195f7f',
          800: '#13455f',
          900: '#0c2a3c',
        },
        'brand-green': {
          50: '#e7fbef',
          100: '#cff7df',
          200: '#9ff0bf',
          300: '#66e79a',
          400: '#33d77a',
          500: '#009046', // success green (usuario)
          600: '#00783b',
          700: '#005e2e',
          800: '#00421f',
          900: '#002812',
        },
        neutral: {
          50: '#fbfcfb',
          100: '#f7f8f7',
          200: '#eef2ef',
          300: '#e3e8e6',
          400: '#d3d8d6',
          500: '#dee4e0', // neutral (usuario)
          600: '#bfc7c3',
          700: '#98a3a0',
          800: '#6f7b78',
          900: '#465250',
        },
        // Mantener algunas referencias anteriores por compatibilidad
        'gold-925': {
          50: '#fefbf3',
          100: '#fdf7e7',
          200: '#fbecc4',
          300: '#f7daa0',
          400: '#f0c05a',
          500: '#e8a014',
          600: '#cc8510',
          700: '#a86c0e',
          800: '#88560f',
          900: '#704510',
        },
        'silver-950': {
          50: '#f9f9f9',
          100: '#f3f3f3',
          200: '#e8e8e8',
          300: '#d3d3d3',
          400: '#a8a8a8',
          500: '#7a7a7a',
          600: '#666666',
          700: '#4d4d4d',
          800: '#333333',
          900: '#1a1a1a',
        },
      },
      fontFamily: {
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
