import typography from '@tailwindcss/typography'
import colors from 'tailwindcss/colors'

// Brand colours come from CSS variables (see src/index.css) so the header switcher can swap
// the primary/secondary palette at runtime.
//   navy      = primary dark base (headings, buttons, footer, dark surfaces)
//   blueprint = secondary accent (links, rules, highlights)
const v = (name) => `rgb(var(${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        slate: colors.zinc, // neutral greys instead of blue-tinted slate
        navy: { 950: v('--navy-950'), 900: v('--navy-900'), 800: v('--navy-800'), 700: v('--navy-700') },
        blueprint: { DEFAULT: v('--bp'), dark: v('--bp-dark'), light: v('--bp-light') },
      },
      maxWidth: { page: '72rem' },
      fontFamily: { sans: ['Lato', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'] },
    },
  },
  plugins: [typography],
}
