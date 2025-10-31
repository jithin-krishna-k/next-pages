import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './app/(admin)/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Roboto', 'system-ui', 'sans-serif'],
      },
      colors: {
        'bp-black': '#121212',
        'bp-white': '#FFFFFF',
        'bp-grey': {
          100: '#F7F7F8',
          200: '#E9E9EA',
          500: '#6E6E6E',
        },
        'bp-yellow': {
          DEFAULT: '#FFB000',
          700: '#E69400',
        },
        'bp-green': '#22C55E',
        'bp-red': '#FF6B61',
        'bp-blue': '#2563EB',
      },
      fontSize: {
        'bp-h1': ['28px', { lineHeight: '1.4' }],
        'bp-h2': ['22px', { lineHeight: '1.4' }],
        'bp-h3': ['18px', { lineHeight: '1.5' }],
        'bp-body': ['16px', { lineHeight: '1.6' }],
        'bp-small': ['13px', { lineHeight: '1.5' }],
      },
      boxShadow: {
        'bp-card': '0 4px 12px rgba(18, 18, 18, 0.06)',
        'bp-card-hover': '0 8px 24px rgba(18, 18, 18, 0.12)',
      },
      borderRadius: {
        'bp': '12px',
      },
      spacing: {
        'bp': '8px',
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-in': 'slideIn 200ms ease-in-out',
        'highlight': 'highlight 1000ms ease-in-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideIn: {
          '0%': { transform: 'translateX(-10px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        highlight: {
          '0%': { backgroundColor: 'rgba(255, 176, 0, 0.3)' },
          '100%': { backgroundColor: 'transparent' },
        },
      },
    },
  },
  plugins: [],
}

export default config