/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B8FF4A',
        'primary-light': '#CBFF7A',
        'primary-dark': '#8FCC20',
        lime: '#B8FF4A',
        'lime-bright': '#CBFF7A',
        'lime-dim': '#8FCC20',
        accent: '#B8FF4A',
        'accent-light': '#CBFF7A',
        dark: '#0A0F0A',
        'surface': '#111811',
        'surface-2': '#162016',
        'surface-3': '#1E2A1E',
        'muted': '#3A4A3A',
        'text-secondary': '#8A9E8A',
        'cream': '#111811',
        'cream-dark': '#1E2A1E',
        leaf: '#B8FF4A',
      },
      fontFamily: {
        display: ['Syne', 'Georgia', 'sans-serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover': '0 16px 48px rgba(0,0,0,0.6), 0 0 24px rgba(184,255,74,0.08)',
        nav: '0 1px 0 rgba(255,255,255,0.05)',
        glow: '0 0 24px rgba(184,255,74,0.35)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 60% 50%, rgba(184,255,74,0.06) 0%, transparent 70%), linear-gradient(180deg, #0A0F0A 0%, #0F150F 100%)',
        'section-gradient': 'linear-gradient(180deg, #0A0F0A 0%, #111811 100%)',
      },
    },
  },
  plugins: [],
};

