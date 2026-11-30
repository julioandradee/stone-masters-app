/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          darkest: '#050C1E',     // Fundo base mais profundo
          dark: '#0A1738',        // Fundo padrão de painel escuro
          surface: '#0F214D',     // Superfície de cards e painéis
          elevated: '#152C66',    // Cards elevados e hover
          border: '#1E3B78',      // Bordas estruturais do logo
          borderLight: '#2D55A6', // Bordas de destaque
          royal: '#1038C0',       // Azul cobalto vibrante do logo (marca/ativo)
          cobalt: '#1A4FD0',      // Azul cobalto hover
          sky: '#20B0E0',         // Destaque ciano/celeste do logo
          orange: '#F87800',      // Laranja primário de ação do logo
          orangeHover: '#FF881A', // Laranja hover
          orangeDark: '#E85808',  // Laranja gradiente escuro
        },
        game: {
          bg: '#050C1E',
          card: '#0F214D',
          surface: '#0A1738',
          border: '#1E3B78',
          accent: '#20B0E0',
          highlight: '#38BDF8',
        },
        paper: {
          50: '#FDFBF7',
          100: '#F7F2E7',
          200: '#EFE5D3',
          300: '#E2D3B8',
          400: '#D1BC95',
          500: '#BFA273',
          600: '#9E7E52',
          700: '#755A38',
          800: '#523E26',
          900: '#332616',
          ink: '#1D160E',
          inkMuted: '#574632'
        },
        element: {
          planta: '#48BB78',
          fogo: '#F97316',
          agua: '#38BDF8',
          eletrico: '#FACC15',
          terra: '#D97706',
          pedra: '#A8A29E',
          voador: '#818CF8',
          inseto: '#84CC16',
          fada: '#F472B6',
          noturno: '#64748B',
          normal: '#94A3B8',
          outro: '#A855F7'
        }
      },
      backgroundImage: {
        'parchment-texture': "url('/bg-papel.jpg')",
        'grid-pattern': "url('/Grid.png')",
      },
      fontFamily: {
        game: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        title: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
