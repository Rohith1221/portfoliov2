# Margani Rohith · Portfolio

Personal portfolio built with Vite, React, TypeScript, Tailwind CSS and Framer Motion.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173/portfoliov2/
npm run build     # type-check and build to dist/
npm run preview
```

Site content (bio, experience, projects, skills, achievements) lives in `src/data.ts`.

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`.
The site is served at `https://rohith1221.github.io/portfoliov2/`; if the repository is renamed, update `base` in
`vite.config.ts` to match. In the repository settings, Pages → Source must be set to **GitHub Actions**.
