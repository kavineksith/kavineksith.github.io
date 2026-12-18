/** @type {import('tailwindcss').Config} */
/*
 * Tailwind CSS configuration for the Kavin Eksith portfolio.
 * Static build via the Tailwind CLI (no CDN):
 *   npx tailwindcss -c tailwind.config.js -i assets/css/tailwind.src.css
 *                   -o assets/css/tailwind.css --minify
 *
 * Breakpoints are declared in EM units (not px) so media queries respect the
 * user's browser font-size preference — an accessibility requirement
 * (WCAG 1.4.4 resize text). 1em = 16px at default settings:
 *   sm 40em=640px, md 48em=768px, lg 64em=1024px, xl 80em=1280px, 2xl 96em=1536px
 */
module.exports = {
  content: [
    './index.html',
    './pages/*.html',
    './partials/*.html',
    './assets/js/*.js',
  ],
  // Status / language / toast colour classes are assembled at runtime from
  // data objects; safelist keeps them in the static build no matter what the
  // content scanner sees.
  safelist: [
    { pattern: /^(bg|text|ring)-(blue|amber|emerald|slate|green|red)-(50|100|200|300|400|500|600|700|950)$/ },
    'ring-1',
    'ring-inset',
  ],
  theme: {
    screens: {
      sm: '40em',
      md: '48em',
      lg: '64em',
      xl: '80em',
      '2xl': '96em',
    },
    extend: {
      colors: {
        brand: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E3A8A',
        },
      },
      fontFamily: {
        // Families are self-hosted from vendor/fonts/ (see vendor/fonts/fonts.css)
        sans: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'ui-serif', 'Georgia', 'serif'],
        logo: ['Raleway', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '90rem',
      },
    },
  },
  corePlugins: {
    // The SCSS layer (assets/scss/) owns preflight-adjacent base styles;
    // keep Tailwind's preflight as the foundation.
    preflight: true,
  },
  plugins: [],
};
