/**
 * Tailwind CSS configuration for Root Galaxy dark cosmic theme
 */

module.exports = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          background: '#0a0a1e',
          foreground: '#e8e8f0',
          card: '#1a1a30',
          border: '#2a2a45',
          primary: '#00d4aa',
          secondary: '#6366f1',
          muted: '#71719a',
          accent: '#ff6b6b',
        },
        galaxy: {
          dark: '#050513',
          deeper: '#02020c',
          star: '#f5f5f5',
          nebula: '#1e2a47',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(ellipse, var(--gradient-color, #1a1a30) 0%, #0a0a1e 100%)',
        'gradient-conic': 'conic-gradient(from 180deg, #0a0a1e, #1a1a30, #0a0a1e)',
      },
    },
  },
  plugins: [],
}