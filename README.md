# luisbobadilladias.github.io

My personal site: full-time work, consulting and side projects. Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages by GitHub Actions.

- Spanish (default): `/`
- English: `/en/`

## Run it locally

Requires Node 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # type-check + build into dist/
npm run preview   # serve the built dist/ folder
```

`npm run build` fails if a content file is missing a field or one language has a key the other doesn't, so run it before pushing.

## Where the text lives

All copy is in `src/content/`. You never need to touch components to change text.

```
src/content/
  contact.json          email, WhatsApp number, LinkedIn, GitHub, Instagram (shared)
  es/  en/              one folder per language, same file names in both
    site.json           nav labels, footer, small UI strings, default SEO description
    home.json           home tagline and the cards
    now.md              the "Ahora / Now" block on the home page
    career.json         Plub narrative, timeline, education, certifications, skills
    consulting.json     services, process, CTA copy
    projects.json       projects page headings and the Substack blurb
    cases/*.md          consulting case studies (one file each)
    projects/*.md       project cards (one file each)
```

If you change something in `es/`, change it in `en/` too.

### Update the "Now" block

Edit `src/content/es/now.md` and `src/content/en/now.md`. Change `updated:` to today's date.

### Add a case study or project

Copy an existing file in `src/content/es/cases/` (or `projects/`), rename it, edit the frontmatter, and do the same in `en/`.

- Cases are sorted by `order`. Set `placeholder: true` to show a "details coming soon" card.
- Projects use `status`: `in-progress`, `available` or `archived`. Optional `url` and `repo`.

### Writing

Posts live on Substack (`substack` in `src/content/contact.json`). The site only links to it from the Projects page and the footer.

### Photo, CV and badges

- Photo: `src/assets/luis.jpg` (square). Home banner: `src/assets/space.jpg`.
- CV: `public/cv.pdf`.
- Certification badges: `src/assets/badges/<name>.png`, referenced as `"badge": "<name>"` in `career.json`.
- Social share images: `npm run og` regenerates `public/og/` from the photo. Re-run it if you change the photo or your title.

## Deploy

Every push to `master` builds and deploys through `.github/workflows/deploy.yml`. In the repo settings, **Pages → Source** must be set to **GitHub Actions**.

The site is served at **https://luisbobadilladias.com** (registered and DNS on Cloudflare, records set to DNS only, custom domain set in **Pages → Custom domain**). The old `luisbobadilladias.github.io` address redirects there. If the domain ever changes, update `site` in `astro.config.mjs` and `SITE` in `src/lib/seo.ts`.

## Notes

- No analytics or tracking scripts.
- Never put bank details or ID numbers in any content file.
- Colors follow the original site: white and near-black sections with a magenta accent (`#CC005F`, or `#FF4D94` on dark backgrounds for contrast). The tokens are at the top of `src/styles/global.css`.
