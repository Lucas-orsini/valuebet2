import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#39FF14',
          dim: '#39FF14',
          glow: 'rgba(57, 255, 20, 0.4)',
        },
        background: {
          DEFAULT: '#0a0a0a',
          surface: '#111111',
          elevated: '#1a1a1a',
        },
        surface: {
          DEFAULT: '#18181b',
          raised: '#27272a',
        },
        border: {
          DEFAULT: '#3f3f46',
          subtle: 'rgba(255,255,255,0.07)',
          medium: 'rgba(255,255,255,0.10)',
          strong: 'rgba(255,255,255,0.14)',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(57, 255, 20, 0.25)',
        glow: '0 0 30px rgba(57, 255, 20, 0.4)',
        'glow-lg': '0 0 50px rgba(57, 255, 20, 0.5)',
        'glow-inset': 'inset 0 0 30px rgba(57, 255, 20, 0.05)',
      },
      borderRadius: {
        DEFAULT: '12px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(57, 255, 20, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(57, 255, 20, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
