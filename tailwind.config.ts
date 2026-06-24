import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0A0A0F',
        surface: '#111118',
        'surface-elevated': '#1A1A24',
        border: '#2A2A38',
        accent: '#6366F1',
        'accent-hover': '#818CF8',
        'text-primary': '#F0F0FF',
        'text-secondary': '#8B8BA7',
        'text-muted': '#4A4A5A',
        success: '#10B981',
        warning: '#F59E0B',
      },
      fontFamily: {
        sans: ['var(--font-geist)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
