import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1B4FD8',
          50: '#EBF2FF',
          100: '#D6E4FF',
          200: '#AECBFF',
          300: '#7EAEFF',
          400: '#5090FF',
          500: '#1B4FD8',
          600: '#1640B0',
          700: '#0F2456',
          800: '#0A1A3D',
          900: '#060E22',
        },
        navy: '#0F2456',
        sky: '#EBF2FF',
        ice: '#F8FAFF',
        accent: '#3B82F6',
        success: {
          DEFAULT: '#10B981',
          light: '#D1FAE5',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FEF3C7',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#FEE2E2',
        },
        text: {
          primary: '#0F172A',
          secondary: '#64748B',
        },
        border: '#E2E8F0',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '12px',
        button: '8px',
        modal: '16px',
        input: '8px',
      },
      boxShadow: {
        'elevation-1': '0 1px 3px rgba(0,0,0,0.08)',
        'elevation-2': '0 8px 24px rgba(0,0,0,0.12)',
        'elevation-3': '0 4px 12px rgba(0,0,0,0.10)',
      },
      minHeight: {
        'button': '44px',
        'input': '48px',
      },
    },
  },
  plugins: [],
} satisfies Config
