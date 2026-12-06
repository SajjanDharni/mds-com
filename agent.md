# Project guide

Website for Manjeet Drafting Solutions: React, Vite, Tailwind and Radix UI, prerendered to static HTML and hosted on Hostinger.

## Commands
- `npm run dev`: local dev server
- `npm run build`: builds and prerenders every page, including `sitemap.xml`
- `npm run deploy:build -- --push`: builds, then force-pushes the output to the `build` branch. Hostinger's GitHub sync is not enabled, so this does not update the live site.

## Deploying
Uses the Hostinger CLI (sign in once with `hostinger auth login`). Check `.env` has the Web3Forms key, then:

```sh
npm run build
hostinger up ./dist --domain manjeetdraftingsolutions.com
```

This replaces all files on the live site. Add `--dry-run` to preview without changing anything.

## Editing content
- Put visible text and contact details in the JSON files, not in components: `site.json` for business details and the menu, `pages.json` for page text and search-result descriptions. Form labels, buttons, error messages and the 404 page are still in code.
- `emails` and `phones` accept several entries. The first email is the main one. A phone `label` is optional.

## Adding a product or project
1. Add `<slug>.md` with the description to the products or projects content folder.
2. Add an entry to that folder's `index.json`:
   - Products: `slug`, `title`, `category`, `excerpt`, `date`, `image`, `specs`
   - Projects: copy the fields of an existing entry
3. Set `"showOnHome": true` to list it on the home page.

Product filter tabs come from the `category` values.

## Images
- All photos and drawings are files in the images folder under `public`. Content refers to them by file name, never by drawing them in components.
- Products suit a 5:4 shape and projects 4:3; other shapes are cropped to fit.
- Save photos as WebP, about 1200px wide and ideally under 100 KB. Keep drawings as SVG.
- Use only photos you have permission to use.

## Contact form
- Sends through Web3Forms using `VITE_WEB3FORMS_KEY` in `.env` (template: `.env.example`). The key is read at build time, so rebuild after changing it.
- Messages go to the email registered with the key, not the one in `site.json`.
- Without a key, the form opens the visitor's email app instead.

## Coding style
- 2-space indent, single quotes, no semicolons.
- Function components with hooks. Component files use `PascalCase`; helpers use `camelCase`.
- Import from `src` with the `@/` alias.
- Each component has a single responsibility. If it does more than one job, split it.
- Keep components small and reuse existing ones before writing new ones.
- Comment why something is done, not what the code does.

## Styling
- Use Tailwind utilities. When the same set of classes appears more than once, make it a reusable class with `@apply` in the components layer of the global stylesheet.
- Reuse the existing classes first: `container-page`, `section`, `section-title`, `section-alt`, `eyebrow`, `hero-bg`, `text-heading`, `text-muted`, `text-link`, `card-label`, `feature`, `btn` with a `btn-*` variant, `field`.
- Define primary and secondary colours as CSS variables, with values for both light and dark themes:

| Role | CSS variables | Tailwind name | Used for |
|---|---|---|---|
| Primary | `--navy-*` | `navy-*` | Headings, buttons, footer, dark surfaces |
| Secondary | `--bp`, `--bp-dark`, `--bp-light` | `blueprint` | Links, rules, highlights |

- Never hard-code brand colours in components or classes; use the Tailwind names or `rgb(var(--...))`. The SVG image files are the exception.

## SEO
- One `h1` per page, then `h2`, then `h3`, with no skipped levels.
- Titles stay under about 60 characters; descriptions are about 110–160 characters and unique per page.
- Give every new product or project a `seoDescription`, using only facts from its page.
- Use the `section` class for vertical spacing between page sections.

## Conventions
- Mobile-first.
- Light theme by default; the header button switches to dark and remembers the choice. Style both themes.
- Pages are prerendered, so server and first client render must match.
- Never commit `.env` or passwords.
