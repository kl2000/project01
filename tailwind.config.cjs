/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,js,svelte,ts}'],
  theme: {
    extend: {
      theme: {
        extend: {
          maxWidth: {
            'design': '1920px',
          },
          screens: {
            '3xl': '1920px', 
          }
        }
      },
      fontFamily: {
        sans: ['GT America Trial', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['GT America Trial', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['GT America Mono Trial', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        brand: {
          yellow: '#FFCE00',
          black: '#000000',
          gray: '#1F1F1F'
        }
      }
    }
  },
  plugins: []
};
