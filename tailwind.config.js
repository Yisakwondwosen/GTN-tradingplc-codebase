/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'], // Keep just in case or remove if unused.
        sans: ['Roboto', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'],
        body: ['Lato', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      colors: {
        'gtn-teal': '#004d40',
        'gtn-cream': '#DDE8E7', // Keeping cream as a nice secondary neutral or potentially update to #f5f5f5 if strictly neutral
        'gtn-accent': '#DBFB1E', // Lime Green/Yellow
        'gtn-gold': '#daa520',
        'gtn-neutral-light': '#f5f5f5',
        'gtn-neutral-dark': '#333333',
      },
      animation: {
        'bounce': 'bounce 1s infinite',
        'scroll': 'scroll 30s linear infinite',
      },
      keyframes: {
        bounce: {
          '0%, 100%': {
            transform: 'translateY(-25%)',
            animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)',
          },
          '50%': {
            transform: 'translateY(0)',
            animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)',
          },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'spin-reverse': {
          to: { transform: 'rotate(-360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      },
      animation: {
        'bounce': 'bounce 1s infinite',
        'scroll': 'scroll 30s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
        'spin-slow': 'spin 8s linear infinite',
        'spin-reverse-slow': 'spin-reverse 12s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
