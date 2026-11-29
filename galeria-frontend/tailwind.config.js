/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
  "./src/**/*.{html,ts}"
  ],
  theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#E8799B',
        light: '#FCE7EF',
      },

      secondary: {
        DEFAULT: '#5CC8C1',
        light: '#E4F7F5',
      },

      background: '#FAFAFA',

      surface: '#FFFFFF',

      text: {
        DEFAULT: '#374151',
        muted: '#6B7280',
      },

      border: '#E5E7EB',

      success: '#22C55E',
      warning: '#F59E0B',
      error: '#EF4444',
    },
    
    fontFamily: {
      sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
    },

    borderRadius: {
      card: '0.75rem',
      button: '0.5rem',
      input: '0.5rem',
    },

    boxShadow: {
      card: '0 1px 3px rgba(0, 0, 0, 0.08)',
      dropdown: '0 4px 12px rgba(0, 0, 0, 0.10)',
    },
  },
},
  plugins: [],
}

