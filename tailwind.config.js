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
        // New color palette
        primary: {
          DEFAULT: '#0B0B0B',  // Jet Black
          50: '#f2f2f2',
          100: '#e6e6e6',
          200: '#cccccc',
          300: '#b3b3b3',
          400: '#999999',
          500: '#808080',
          600: '#666666',
          700: '#4d4d4d',
          800: '#333333',
          900: '#0B0B0B',
        },
        accent: {
          DEFAULT: '#B02E0C',  // Burnt Crimson
          50: '#fef2f0',
          100: '#fde6e2',
          200: '#fac0b7',
          300: '#f7998c',
          400: '#f47361',
          500: '#f14d36',
          600: '#d93520',
          700: '#B02E0C',
          800: '#8c2409',
          900: '#6d1c07',
        },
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
        cta: {
          DEFAULT: '#FF5722',  // Solar Orange
          50: '#fff5f2',
          100: '#ffece6',
          200: '#ffd0c2',
          300: '#ffb499',
          400: '#ff9870',
          500: '#ff7b47',
          600: '#FF5722',
          700: '#cc451b',
          800: '#993415',
          900: '#662310',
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
        // Keep compatibility with existing classes
        secondary: {
          DEFAULT: '#A3A3A3',
          600: '#A3A3A3',
          700: '#8a8a8a',
          800: '#666666',
          900: '#0B0B0B',
        }
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
