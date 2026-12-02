/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // EazNav Exact Design Tokens
        brand: {
          blue: '#1D4ED8',      // Royal blue wordmark & nav button
          blueHover: '#1E40AF',
          amber: '#F7B500',     // Amber primary action button
          amberHover: '#E5A700',
          cyan: '#22D3EE',      // Cyan disclaimer & technical accent
          navy: '#0A1F2B',      // Dark teal-navy hero background
          navyDark: '#07161F',  // Deepest hero tone
          teal: '#0C5566',      // Map card header teal
          tealMuted: '#0F766E', // Status text teal
          orange: '#C2410C',    // Heat reminder orange
        },
        surface: {
          light: '#F6F8FB',     // Second & alternate light sections
          white: '#FFFFFF',
          card: '#FFFFFF',
          border: '#E2E8F0',
        },
        text: {
          dark: '#0B1F2A',      // Dark navy headings
          muted: '#5B6B7A',     // Slate muted body text
          light: '#F8FAFC',     // Light text on dark sections
        },
        status: {
          green: '#16A34A',
          amber: '#F59E0B',
          red: '#DC2626',
          dangerRed: '#E5484D',
        },
      },
      fontFamily: {
        hindi: ['"Noto Sans Devanagari"', 'sans-serif'],
        'hindi-heading': ['"Noto Sans Devanagari"', '"Tiro Devanagari Hindi"', 'sans-serif'],
        'hindi-body': ['"Noto Sans Devanagari"', 'sans-serif'],
        'en-heading': ['"Plus Jakarta Sans"', '"Playfair Display"', 'sans-serif'],
        'en-body': ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        'map-card': '0 25px 60px -15px rgba(0, 0, 0, 0.45), 0 10px 25px -5px rgba(12, 85, 102, 0.25)',
        'soft': '0 4px 20px -2px rgba(11, 31, 42, 0.05), 0 2px 6px -2px rgba(11, 31, 42, 0.03)',
        'elevated': '0 20px 40px -8px rgba(11, 31, 42, 0.08), 0 8px 16px -4px rgba(11, 31, 42, 0.04)',
        'amber-glow': '0 10px 30px -5px rgba(247, 181, 0, 0.35)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
    },
  },
  plugins: [],
};
