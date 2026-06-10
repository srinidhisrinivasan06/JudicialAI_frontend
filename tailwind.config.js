/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        justice: {
          dark: '#0b0f19',     // Rich deep dark space
          surface: '#111827',  // Card surface dark
          border: '#1f2937',   // Borders
          navy: '#1e293b',     // Deep slate
          gold: '#d4af37',     // Elegant judicial gold
          accent: '#991b1b',   // Advisory crimson
          muted: '#9ca3af',    // Muted text
          lightBg: '#f9fafb',  // Light mode background
          lightSurface: '#ffffff'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
