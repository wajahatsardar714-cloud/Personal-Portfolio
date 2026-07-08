/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        secondary: '#FFFFFF',
        bg: '#F8FAFC',
        card: '#FFFFFF',
        border: '#E5E7EB',
        text: '#111827',
        gray: '#6B7280',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444'
      },
      boxShadow: {
        soft: '0 20px 45px -25px rgba(37, 99, 235, 0.25)'
      }
    }
  },
  plugins: []
};
