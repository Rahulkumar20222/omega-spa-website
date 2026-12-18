/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F8F5EF',
          light: '#FAF8F3',
          dark: '#EFEBE1',
        },
        champagne: {
          DEFAULT: '#EEE5D8',
          light: '#F4ECE1',
          dark: '#E4D8C5',
        },
        forest: {
          DEFAULT: '#233D32',
          deep: '#15241E',
          dark: '#1C3128',
          light: '#2D4E40',
          soft: '#3B6050',
        },
        gold: {
          DEFAULT: '#B99A68',
          light: '#CEB284',
          dark: '#9E804F',
          subtle: '#EBDDC7',
          border: 'rgba(185, 154, 104, 0.25)',
        },
        charcoal: {
          DEFAULT: '#252923',
          dark: '#1A1D18',
          light: '#3C4239',
        },
        warmgrey: {
          DEFAULT: '#77766E',
          dark: '#585750',
          light: '#A3A29A',
          subtle: '#E8E5DD',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', '"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(35, 61, 50, 0.08), 0 0 1px 1px rgba(185, 154, 104, 0.15)',
        'luxury-hover': '0 30px 60px -12px rgba(35, 61, 50, 0.16), 0 0 1px 1px rgba(185, 154, 104, 0.3)',
        'gold-glow': '0 0 25px rgba(185, 154, 104, 0.25)',
        'soft-lift': '0 10px 30px -5px rgba(37, 41, 35, 0.06)',
      },
      letterSpacing: {
        'widest-luxury': '0.25em',
        'super-wide': '0.35em',
      }
    },
  },
  plugins: [],
}
