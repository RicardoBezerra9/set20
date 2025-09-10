import type { Config } from 'tailwindcss'
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brandBlue: '#2F66B1',
        brandOrange: '#F49B12',
        brandText: '#232B3A',
        brandBg: '#F3F7FB'
      },
      borderRadius: { pill: '12px' }
    }
  },
  plugins: []
} satisfies Config
