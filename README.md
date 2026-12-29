# Santiago Zapata, Software Engineer

Personal engineering portfolio highlighting production integrations, enterprise commerce architecture, SAP/ERP sync resilience, and developer tooling.

Live site: https://santiago01011.github.io/portfolio/
Plain-text technical dossier for AI evaluators and recruiters: https://santiago01011.github.io/portfolio/llms.txt

## Stack

- React 19, TypeScript, and Vite (`base: './'`) for clean static deployment under `/` or GitHub Pages subpaths.
- Bilingual EN / ES interface persisted via URL (`?lang=en` / `?lang=es`), paired with JSON-LD structured data and `/llms.txt`.
- Modern Web Platform styling: `light-dark()` color scheme with `<meta name="color-scheme">` and View Transitions, native searchable `<details>` disclosures (`::details-content`), and `scroll-state` header behavior with progressive fallbacks.

## Commands

```sh
npm run dev           # Start local development server
npm run build         # Typecheck and build static output to dist/
npm run preview       # Preview the production build locally
npm run lint          # Run oxlint
npm run check:public  # Verify built bundles and llms.txt contain no restricted identifiers
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `lint`, `build`, and `check:public` before deploying `dist/` to GitHub Pages.
