/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        xs: ['0.875rem', { lineHeight: '1.25rem' }],
        sm: ['1rem', { lineHeight: '1.5rem' }],
        base: ['1.125rem', { lineHeight: '1.75rem' }],
      },
      colors: {
        // Exact Brand Colour Palette
        ivory: {
          light: '#FAF8F5',
          DEFAULT: '#F5F1E9', // Warm Ivory (Dominant canvas)
          card: '#FFFFFF',
          dark: '#E8DFD1',    // Soft Beige
        },
        espresso: {
          light: '#3D342E',
          DEFAULT: '#29231F', // Deep Espresso (Headings, primary typography & dark accents)
          dark: '#1C1815',
        },
        brown: {
          light: '#8B6A4E',
          DEFAULT: '#72563F', // Medium Brown (Buttons, secondary elements, borders)
          dark: '#543F2E',
        },
        bronze: {
          light: '#BAA27E',
          DEFAULT: '#A68B62', // Muted Bronze (Accents, trim, badges)
          dark: '#876F4B',
        },
        beige: {
          light: '#F5F1E9',
          DEFAULT: '#E8DFD1', // Soft Beige (Muted borders, subtle dividers)
          dark: '#D8CCA6',
        },
        // Backward compatibility mappings
        walnut: {
          light: '#3D342E',
          DEFAULT: '#29231F',
          dark: '#1C1815',
        },
        charcoal: {
          light: '#3D342E',
          DEFAULT: '#29231F',
          dark: '#1C1815',
        },
        terracotta: {
          light: '#8B6A4E',
          DEFAULT: '#72563F',
          dark: '#543F2E',
        },
        travertine: {
          light: '#F5F1E9',
          DEFAULT: '#E8DFD1',
          dark: '#A68B62',
        },
        olive: {
          light: '#8B6A4E',
          DEFAULT: '#72563F',
          dark: '#543F2E',
        },
        taupe: {
          light: '#F5F1E9',
          DEFAULT: '#E8DFD1',
          dark: '#A68B62',
        },
        clay: {
          light: '#8B6A4E',
          DEFAULT: '#72563F',
          dark: '#543F2E',
        },
        cream: '#F5F1E9',
        brass: {
          light: '#BAA27E',
          DEFAULT: '#A68B62',
          dark: '#876F4B',
        },
      },
      fontFamily: {
        serif: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', '-apple-system', 'sans-serif'],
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
