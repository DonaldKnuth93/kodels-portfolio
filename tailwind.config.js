/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        woodsmoke: '#0A0B0D',
        ribbon: '#F16D34',
        malibu: '#FF986A',
        onahau: '#BBE0EF',
        salem: '#098551',
        gold: '#FF986A',
        'gold-light': '#FFF0E8',
        emerald: '#4A7FB8',
        'emerald-light': '#D9EFF7',
        terra: '#E85A20',
        'terra-light': '#FEE0D0',
        sage: '#4A7FB8',
        'sage-light': '#D9EBF5',
        indigo: '#1E2864',
        'indigo-light': '#E4E6F0',
        coral: '#FF986A',
        'coral-light': '#FFF0E8',
        warm: {
          50: '#FFFFFF',
          100: '#F5F7FA',
          200: '#E2E6EC',
          300: '#B8BFC8',
          400: '#828C99',
          500: '#5E6878',
          600: '#434E60',
          700: '#2E3750',
          800: '#212B48',
          900: '#161E54',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-30px) rotate(3deg)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'slide-up-fade': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'marquee': {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'morph': {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '25%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
          '50%': { borderRadius: '50% 60% 30% 60% / 30% 60% 70% 40%' },
          '75%': { borderRadius: '60% 40% 60% 40% / 40% 50% 60% 50%' },
        },
        'morph-reverse': {
          '0%, 100%': { borderRadius: '40% 60% 70% 30% / 40% 70% 30% 60%' },
          '25%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '40% 60% 60% 40% / 60% 40% 50% 50%' },
          '75%': { borderRadius: '30% 60% 40% 70% / 50% 60% 40% 60%' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'dash': {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-20' },
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'morph': 'morph 8s ease-in-out infinite',
        'morph-reverse': 'morph-reverse 10s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'dash': 'dash 2s linear infinite',
      },
    },
  },
  plugins: [],
}
