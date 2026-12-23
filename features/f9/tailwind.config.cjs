/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#fafafa',
        surface: '#ffffff',
        primary: '#3b82f6',
        muted: '#6b7280',
        error: '#ef4444'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      spacing: {
        '1': '0.25rem',
        '2': '0.5rem',
        '4': '1rem'
      }
    }
  },
  plugins: []
};
