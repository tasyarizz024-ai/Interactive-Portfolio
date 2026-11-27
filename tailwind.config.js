/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFDF9',
          100: '#FAF6EE',
          200: '#F5EEDB',
          300: '#EDE2C7',
        },
        charcoal: {
          DEFAULT: '#1E293B',
          soft: '#334155',
          muted: '#64748B',
          light: '#94A3B8',
        },
        pastel: {
          pink: '#F9A8D4',
          'pink-soft': '#FDF2F8',
          lavender: '#C4B5FD',
          'lavender-soft': '#F5F3FF',
          mint: '#6EE7B7',
          'mint-soft': '#ECFDF5',
          sky: '#93C5FD',
          'sky-soft': '#EFF6FF',
          butter: '#FEF08A',
          'butter-soft': '#FEFCE8',
          peach: '#FDBA74',
          'peach-soft': '#FFF7ED',
        }
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', '"Outfit"', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -1px rgba(30, 41, 59, 0.04), 0 1px 3px -1px rgba(30, 41, 59, 0.02)',
        'soft': '0 10px 30px -5px rgba(30, 41, 59, 0.05), 0 4px 10px -2px rgba(30, 41, 59, 0.02)',
        'soft-lg': '0 20px 40px -10px rgba(30, 41, 59, 0.08), 0 8px 16px -4px rgba(30, 41, 59, 0.03)',
        'soft-colored': '0 10px 25px -5px rgba(249, 168, 212, 0.3)',
        'soft-colored-purple': '0 10px 25px -5px rgba(196, 181, 253, 0.35)',
        'soft-colored-mint': '0 10px 25px -5px rgba(110, 231, 183, 0.35)',
        'card-hover': '0 20px 35px -10px rgba(30, 41, 59, 0.12), 0 1px 3px rgba(30, 41, 59, 0.05)',
      },
      borderRadius: {
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'marquee': 'marquee 25s linear infinite',
      }
    },
  },
  plugins: [],
}

