/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        premium: {
          bg: '#0D0F16',
          card: '#13151F',
          blue: '#4C8BF5',
          violet: '#8A63F6',
          glow: '#1A7FFF',
        },
        text: {
          white: '#F5F7FA',
          muted: '#9BA4B5',
        },
        border: {
          default: 'rgba(255,255,255,0.05)',
          hover: 'rgba(255,255,255,0.06)',
        },
        // Legacy support
        neon: {
          blue: '#4C8BF5',
          purple: '#8A63F6',
          green: '#00FF8A',
          red: '#FF4242',
        },
        dark: {
          bg: '#0D0F16',
          surface: '#13151F',
          elevated: '#1B1D28',
        },
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
      },
      fontWeight: {
        extrabold: '800',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1B1D28 0%, #11131C 100%)',
        'gradient-subtle': 'linear-gradient(135deg, #13151F 0%, #0D0F16 100%)',
        'gradient-bg': 'linear-gradient(180deg, #0D0F16 0%, #13151F 50%, #0D0F16 100%)',
      },
      boxShadow: {
        'premium': '0px 4px 18px rgba(0,0,0,0.45)',
        'premium-hover': '0 4px 16px rgba(76,139,245,0.15)',
        'card': '0px 4px 18px rgba(0,0,0,0.45)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-neon': 'pulseNeon 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseNeon: {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 30px rgba(0, 217, 255, 0.8)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' },
          '100%': { boxShadow: '0 0 30px rgba(176, 38, 255, 0.8)' },
        },
      },
    },
  },
  plugins: [],
}

