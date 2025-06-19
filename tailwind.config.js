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
        accent: '#1ee8a1', // Changed from orange to teal
        cta: '#1ee8a1',    // Changed from orange to teal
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
         