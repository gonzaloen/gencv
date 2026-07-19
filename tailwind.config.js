/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF7',
        paper2: '#FFFFFF',
        ink: '#0A0A0A',
        ink2: '#1A1A1A',
        gray1: '#6E6E66',
        gray2: '#A8A89E',
        gray3: '#D4D4CB',
        gray4: '#ECECE6',
        accent: '#1E3BFF'
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif']
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-rev': 'marquee-rev 28s linear infinite'
      },
      keyframes: {
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'marquee-rev': { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } }
      }
    }
  },
  plugins: []
}