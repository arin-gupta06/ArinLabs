/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: '#D8FF63',
          bright: '#CBFF00',
          hover: '#C2F244',
          dark: '#B0DD1B',
        },
        purple: {
          brand: '#8355F7',
          deep: '#4112B6',
          dark: '#5A22E0',
          light: '#EBE4FE',
        },
        surface: {
          light: '#F3F3F3',
          'light-card': '#FFFFFF',
          'light-shade': '#E8E8E8',
          dark: '#141414',
          'dark-card': '#1E1D1D',
          'dark-shade': '#282727',
          black: '#0D0D0D',
        },
        border: {
          light: '#E2E2E2',
          dark: 'rgba(255, 255, 255, 0.1)',
        }
      },
      fontFamily: {
        headline: ['"Oswald"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      borderRadius: {
        'flst-s': '0.6rem',
        'flst-m': '1.0rem',
        'flst-l': '1.4rem',
        'flst-xl': '1.8rem',
        'flst-2xl': '2.4rem',
      },
      animation: {
        'marquee-left': 'marqueeLeft 28s linear infinite',
        'marquee-right': 'marqueeRight 28s linear infinite',
        'sticker-float': 'stickerFloat 5s ease-in-out infinite',
        'sticker-tilt': 'stickerTilt 6s ease-in-out infinite alternate',
      },
      keyframes: {
        marqueeLeft: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeRight: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        stickerFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        stickerTilt: {
          '0%': { transform: 'rotate(-4deg)' },
          '100%': { transform: 'rotate(5deg)' },
        }
      }
    },
  },
  plugins: [],
}
