/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Natural & Earthy Architectural Palette
        ivory: {
          light: '#FAF8F5',
          DEFAULT: '#F4EFE6', // Warm Tactile Limestone Plaster (Primary canvas)
          card: '#FFFFFF',
          dark: '#EAE3D6',
        },
        walnut: {
          light: '#4A3F37',
          DEFAULT: '#26201C', // Deep Architectural Walnut (Headings & accents)
          dark: '#1A1513',
        },
        charcoal: {
          light: '#2D2723',
          DEFAULT: '#1F1B18', // Smoked Walnut / Monograph Dark (Reference 2 style)
          dark: '#151210',
        },
        terracotta: {
          light: '#C97D5F',
          DEFAULT: '#B46B4E', // Warm Tuscan Clay / Terracotta (Reference 1 accent)
          dark: '#94533A',
        },
        travertine: {
          light: '#EFECE5',
          DEFAULT: '#DCD3C5', // Natural Roman Travertine borders & dividers
          dark: '#BDB09E',
        },
        olive: {
          light: '#828A6E',
          DEFAULT: '#686F58', // Muted Architectural Sage / Olive
          dark: '#4D533F',
        },
        bronze: {
          light: '#BAA27E',
          DEFAULT: '#A58D67', // Brushed Warm Bronze
          dark: '#856F4C',
        },
        // Backward-compatibility aliases mapped to the refined palette
        taupe: {
          light: '#EAE3D6',
          DEFAULT: '#DCD3C5',
          dark: '#BDB09E',
        },
        clay: {
          light: '#C97D5F',
          DEFAULT: '#B46B4E',
          dark: '#94533A',
        },
        espresso: {
          light: '#4A3F37',
          DEFAULT: '#26201C',
          dark: '#1F1B18',
        },
        cream: '#F4EFE6',
        brass: {
          light: '#BAA27E',
          DEFAULT: '#A58D67',
          dark: '#856F4C',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        widest: '.2em',
        ultra: '.28em',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'door': 'cubic-bezier(0.25, 1, 0.5, 1)',
      },
      perspective: {
        '1000': '1000px',
        '1400': '1400px',
        '2000': '2000px',
      },
    },
  },
  plugins: [],
}
