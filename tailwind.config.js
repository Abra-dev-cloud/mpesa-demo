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
        sans: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        mpesa: {
          green: '#00A651',
          'green-dark': '#007A3D',
          'green-light': '#E8F7EF',
          'green-mid': '#00C460',
          red: '#E53935',
          'red-light': '#FFEBEE',
          amber: '#F59E0B',
          'amber-light': '#FFFBEB',
          dark: '#0A1628',
          'dark-mid': '#1A2B45',
          slate: '#64748B',
          'slate-light': '#F1F5F9',
          border: '#E2E8F0',
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-ring': 'pulseRing 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'bounce-dot': 'bounceDot 1.4s ease-in-out infinite',
        'check-draw': 'checkDraw 0.5s ease forwards',
        'progress': 'progress 30s linear forwards',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(0, 166, 81, 0.4)' },
          '70%': { transform: 'scale(1)', boxShadow: '0 0 0 12px rgba(0, 166, 81, 0)' },
          '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(0, 166, 81, 0)' },
        },
        bounceDot: {
          '0%, 80%, 100%': { transform: 'scale(0)', opacity: '0.5' },
          '40%': { transform: 'scale(1)', opacity: '1' },
        },
        checkDraw: {
          from: { strokeDashoffset: '100' },
          to: { strokeDashoffset: '0' },
        },
        progress: {
          from: { width: '0%' },
          to: { width: '100%' },
        },
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
        'card-hover': '0 4px 6px rgba(0,0,0,0.07), 0 12px 32px rgba(0,0,0,0.1)',
        'green': '0 8px 24px rgba(0, 166, 81, 0.25)',
        'inner-green': 'inset 0 0 0 2px rgba(0, 166, 81, 0.3)',
      },
    },
  },
  plugins: [],
}
