/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        // Change the colors to use teal instead of orange
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        background: {
          DEFAULT: '#F8F5F2',  // Bone White
          50: '#ffffff',
          100: '#F8F5F2',
          200: '#eae3db',
          300: '#dcd1c4',
          400: '#cebfad',
          500: '#c0ad96',
          600: '#b29b7f',
          700: '#a48967',
          800: '#8c7657',
          900: '#746248',
        },
        card: {
          DEFAULT: '#2B2B2B',  // Dark Graphite
          50: '#e6e6e6',
          100: '#cccccc',
          200: '#b3b3b3',
          300: '#999999',
          400: '#808080',
          500: '#666666',
          600: '#4d4d4d',
          700: '#333333',
          800: '#2B2B2B',
          900: '#0d0d0d',
        },
        subtext: {
          DEFAULT: '#A3A3A3',  // Smokey Silver
        },
        accent: '#34C88B', // Turquoise
        cta: '#34C88B',    // Turquoise
        // Keep compatibility with existing classes
        secondary: {
          DEFAULT: '#A3A3A3',
          600: '#A3A3A3',
          700: '#8a8a8a',
          800: '#666666',
          900: '#0B0B0B',
        }
      },      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'spin-reverse': 'spin-reverse 12s linear infinite',
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-subtle': 'bounce-subtle 3s infinite',
        'morph': 'morph 8s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2.5s infinite linear',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide': 'slide 25s linear infinite',
        'orbit': 'orbit 20s linear infinite',
        'orbit-reverse': 'orbit 20s linear infinite reverse'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'bounce-subtle': {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-6px) scale(1.01)' },
        },
        'spin-reverse': {
          'to': { transform: 'rotate(-360deg)' }
        },
        'morph': {
          '0%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40%/50% 60% 30% 60%' },
          '100%': { borderRadius: '60% 40% 30% 70%/60% 30% 70% 40%' }
        },
        'shimmer': {
          '100%': { transform: 'translateX(100%)' }
        },
        'glow': {
          '0%': { boxShadow: '0 0 5px rgba(30, 232, 161, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(30, 232, 161, 0.8)' }
        },
        'slide': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' }
        },
        'orbit': {
          '0%': { transform: 'rotate(0deg) translateX(50px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(50px) rotate(-360deg)' }
        }
      }
    },
  },
  plugins: [],
}
         