# Ricky Saha — Portfolio

Source for [rickysaha.vercel.app](https://rickysaha.vercel.app), built with React, Vite, Tailwind CSS v4, and React Router.

## Commands

```sh
npm install
npm run dev      # local dev server
npm run lint
npm run build    # production build in dist/
```

## Where things live

- `src/data/` — all copy: projects, case studies, resume, links
- `src/index.css` — colour, type, and theme tokens (light and dark)
- `src/sections/` — home page sections
- `src/pages/` — home, case study, resume, and 404 routes
- `src/components/diagrams/` — architecture diagrams, keyed by case study slug

To add a case study, add an entry to `src/data/caseStudies.js` and `src/data/work.js`, then register its diagram in `src/components/diagrams/index.js`.

Pushing to `main` deploys to production on Vercel.
