# wamiq-site

Personal website of Wamiq Mushtaq. Static site built with [Astro](https://astro.build).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # static build into dist/
npm run preview  # serve the build
```

## Layout

- `src/styles/tokens.css`: warm paper colors, fonts and layout tokens
- `src/layouts/Base.astro`: page shell with shared nav and footer
- `src/site.ts`: name, role, contact links and nav (synced with the GitHub profile)
- `src/pages/`: one file per route

## Content rules

- Name on the site is Wamiq Mushtaq.
- No "open to roles" lines and no dates.
- The Syngenta Data and AI intern role sits at the top.
- Everything else follows the GitHub profile README.

## Hosting

Planned: Cloudflare Pages, free plan only. Build command `npm run build`, output folder `dist`, Node 22 (see `.nvmrc`).
