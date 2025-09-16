/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 8%)',
        accent: 'hsl(160, 70%, 45%)',
        border: 'hsl(210, 20%, 20%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(210, 20%, 12%)',
        'text-primary': 'hsl(210, 20%, 95%)',
        'text-secondary': 'hsl(210, 15%, 70%)',
        card: 'hsl(210, 20%, 14%)',
        purple: 'hsl(280, 70%, 60%)',
        orange: 'hsl(25, 90%, 55%)',
        yellow: 'hsl(45, 90%, 60%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 5px 15px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}