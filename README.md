# cirdna.github.io

Andric Ang's portfolio site, built with [Nuxt](https://nuxt.com) (Vue 3) and generated as static pages for GitHub Pages.

## Editing content

Most content lives in plain data files, so you rarely need to touch the page templates:

- `app/data/experience.ts`: roles, education, certifications, skills and activities
- `app/data/projects.ts`: in-progress and completed projects (set `featured: true` to show one on the home page)
- `app/data/site.ts`: email, GitHub, LinkedIn and resume links

Pages are in `app/pages/`, shared pieces in `app/components/`, and styles in `app/assets/css/site.css`. Images go in `public/images/`.

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in .output/public
```

## Deploying

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages. In the repo's Settings > Pages, the source must be set to **GitHub Actions**.
