/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Step 2 & 3 & 4 Centralized Tokens using CSS variables
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          active: 'var(--color-primary-active)',
          text: 'var(--color-primary-text)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
        },
        bg: 'var(--color-bg)',
        surface: {
          DEFAULT: 'var(--color-surface)',
          alt: 'var(--color-surface-alt)',
        },
        border: 'var(--color-border)',
        text: {
          DEFAULT: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
        },
        success: 'var(--color-success)',
        warning: 'var(--color-warning)',
        danger: 'var(--color-danger)',
        info: 'var(--color-info)',

        // Step 5 Status Badges
        badge: {
          applied: 'var(--badge-applied)',
          shortlisted: 'var(--badge-shortlisted)',
          interview: 'var(--badge-interview)',
          offered: 'var(--badge-offered)',
          deadline: 'var(--badge-deadline)',
          rejected: 'var(--badge-rejected)',
        },

        // Legacy brand mappings connected directly to theme variables
        brand: {
          navy: 'var(--color-primary)',
          dark: 'var(--color-surface)',
          deepNavy: 'var(--color-bg)',
          midnight: 'var(--color-bg)',
          mutedBlue: 'var(--color-text-muted)',
          blue: 'var(--color-primary)',
          accent: 'var(--color-accent)',
          gold: 'var(--color-warning)',
          emerald: 'var(--color-accent)',
          mint: 'var(--color-surface-alt)',
          ivory: 'var(--color-bg)',
          surface: 'var(--color-surface)',
          text: 'var(--color-text)',
          muted: 'var(--color-text-muted)',
          border: 'var(--color-border)',
          warning: 'var(--color-warning)',
          danger: 'var(--color-danger)',
          success: 'var(--color-success)',
          info: 'var(--color-info)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Manrope', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        subtle: 'var(--shadow-card)',
        card: 'var(--shadow-card)',
        elevated: 'var(--shadow-elevated)',
        glow: '0 0 25px rgba(79, 70, 229, 0.25)',
      },
      borderRadius: {
        'card': '16px',
      }
    },
  },
  plugins: [],
}
