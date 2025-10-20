/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0072BC',
          light: '#4A9FE7',
          dark: '#005A8F',
        },
        accent: {
          DEFAULT: '#FFD100',
          light: '#FFE066',
          dark: '#E6BC00',
        },
        background: {
          navy: '#001B33',
          graphite: '#121212',
          overlay: 'linear-gradient(135deg, #001B33, #004C8A)',
        },
        text: {
          white: '#FFFFFF',
          light: '#E6E6E6',
          muted: '#B3B3B3',
        }
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #001B33, #004C8A)',
        'gradient-accent': 'linear-gradient(135deg, #0072BC, #4A9FE7)',
        'gradient-gold': 'linear-gradient(135deg, #FFD100, #FFE066)',
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(0, 114, 188, 0.3)',
        'glow-accent': '0 0 20px rgba(255, 209, 0, 0.3)',
        'glow-soft': '0 0 30px rgba(255, 255, 255, 0.1)',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'count-up': 'countUp 2s cubic-bezier(0.4, 0, 0.2, 1)',
        'gentle-bounce': 'gentleBounce 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(60px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 114, 188, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(0, 114, 188, 0.6)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        gentleBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
