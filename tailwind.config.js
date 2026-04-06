/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nvidia: {
          green: '#76b900',
          dark: '#0d0d0d',
        },
        canvas: {
          bg: '#0a0a0a',
          grid: 'rgba(255,255,255,0.05)',
        },
        node: {
          gpu: '#76b900',
          k8s: '#0099ff',
          network: '#6060ff',
          storage: '#ffcc00',
          monitoring: '#ff4488',
          nim: '#aa00ff',
          security: '#ff6600',
          inference: '#00ccaa',
          default: '#555566',
        },
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 150ms ease',
        'slide-in-right': 'slideInRight 200ms ease',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideInRight: { from: { transform: 'translateX(16px)', opacity: 0 }, to: { transform: 'translateX(0)', opacity: 1 } },
      },
    },
  },
  plugins: [],
}
