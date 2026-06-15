/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F7F1E4',
        ink: '#1E2A30',
        navy: '#1F3D5C',
        brick: '#C1502E',
        gold: '#E0A951',
        sage: '#7E9181',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['"Work Sans"', 'sans-serif'],
      },
      borderRadius: {
        card: '10px',
      },
    },
  },
  plugins: [],
};
