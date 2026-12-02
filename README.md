# Manjeet Drafting Solutions

React + Vite + Tailwind + Radix UI. Static site for Hostinger. Mobile-first. Dark by default; the header button switches dark/light and remembers the choice (colour tokens are CSS variables at the top of `src/index.css`).

## Commands
- `npm run dev` – local dev server
- `npm run build` – production build to `dist/`
- `npm run deploy:build -- --push` – publish `dist/` to the `build` branch (Hostinger Git deploys it)

## Add a product / project
1. Add `src/content/products/<slug>.md` (or `projects/`) with the description.
2. Add an entry to that folder's `index.json` (`slug`, `title`, `category`, `excerpt`, `date`, `art`, `specs`).
   Set `"showOnHome": true` to list it on the home page, or `false`/omit to hide it there (it still appears on its own page).
   Product filter tabs are built from the `category` values automatically.
   Product `art`: drive, transformer, softstarter, panel or option. Project `art`: sld (single-line), schematic or ga (general arrangement).
3. Add the URL to `public/sitemap.xml`, then rebuild and deploy.

## Contact form
Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_KEY` (free key from web3forms.com).
Placeholder phone/email live in `src/site.js`.
