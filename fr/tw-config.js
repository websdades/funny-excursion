// Thème Tailwind (CDN) pour Funny Excursions — couleurs échantillonnées à partir du logo :
// rouge #E8141C, jaune soleil #F8B810, noir #1A1A1A
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: '#1A1A1A',
        brand: { DEFAULT: '#E8141C', 50: '#FDEDED', 100: '#FAD2D4', 600: '#C60F16' },
        sun: { DEFAULT: '#F8B810', 50: '#FEF5DC', 600: '#E0A200' },
        mist: '#F5F5F5',
        line: '#E6E6E6',
        slate2: '#5C5C5C',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
};