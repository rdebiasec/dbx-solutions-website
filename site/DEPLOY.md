## Deployment Architecture (Cloudflare Pages + GitHub CI)

This site is a static Vite app in `site/` built and hosted on **Cloudflare Pages**, while **GitHub** remains the code repository, branch/PR hub, and automated CI quality gate.

| Environment | Git Branch | Live URL | Search Indexing |
| --- | --- | --- | --- |
| **Production** | `main` | `https://dbx-solutions.com` (+ `www`) | Indexable |
| **Dev / Staging** | `dev` | `https://dev.dbx-solutions.com` | Blocked (`X-Robots-Tag: noindex, nofollow`) |
| **PR / Feature Previews** | Any other branch | `https://<branch>.<project>.pages.dev` | Blocked (`X-Robots-Tag: noindex, nofollow`) |

### Cloudflare Pages Build Settings

- **Repository:** `rdebiasec/dbx-solutions-website`
- **Production branch:** `main`
- **Root directory:** `site`
- **Build command:** `npm run audit:release`
- **Build output directory:** `dist`
- **Node version:** `20` (pinned automatically by `site/.nvmrc`, and optionally `NODE_VERSION=20`)

`npm run audit:release` runs the release gates, the CTA audit, the i18n catalog audit, and then the build. Cloudflare Pages deploys on push without waiting for GitHub CI, so these checks live in the build command: if one fails, that deploy fails and the previous version stays live. `npm audit` runs in GitHub CI only.

### Not-Found Page

`site/404.html` is built to `dist/404.html`. Cloudflare Pages serves it with HTTP 404 for unknown URLs. Without a top-level `404.html`, Pages treats the project as a single-page app and answers every unknown URL with the homepage and HTTP 200. The page is `noindex` and is intentionally not listed in `sitemap.xml`.

### Security & Noindex Headers

HTTP headers are managed in `site/public/_headers` (copied into `site/dist/_headers` during `vite build`):

- Global security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) apply to all hosts.
- `X-Robots-Tag: noindex, nofollow` is applied only to `dev.dbx-solutions.com` and `*.pages.dev` preview URLs so production `dbx-solutions.com` remains indexable.
- Content-Security-Policy remains single-sourced in `site/vite.config.js` (`buildCsp`).

### Day-to-Day Release Workflow

1. Work on `dev` (or a feature branch off `dev`) and push to GitHub.
2. GitHub Actions (`.github/workflows/ci.yml`) runs `npm audit` and `npm run audit:release` (release gates, CTA audit, i18n catalog audit, build).
3. Cloudflare Pages automatically deploys `dev` to `https://dev.dbx-solutions.com`.
4. Verify desktop and mobile Safari on `https://dev.dbx-solutions.com`.
5. Open a Pull Request from `dev` → `main` on GitHub and merge once CI is green.
6. Cloudflare Pages automatically deploys `main` to `https://dbx-solutions.com` (with 1-click rollback in the Cloudflare Dashboard if needed).

## Localization Workflow

- **Live copy source:** [`src/site-app.js`](src/site-app.js) (English strings). Spanish and Portuguese use exact-string replacement via [`src/i18n-runtime.js`](src/i18n-runtime.js) and [`src/i18n/pt-entries.js`](src/i18n/pt-entries.js).
- **Legacy (archived):** `src/i18n/content.en.json` and `content.es.json` under `src/i18n/archive/` are **not** used at runtime. Do not edit them for production copy.
- During `npm run build`, `scripts/i18n-build.mjs` verifies `site-app.js` and runtime catalogs exist.
- Visitors switch languages via header flag buttons; preference persists in `localStorage` (`dbx-locale`).
- Audit missing translations: `npm run audit:i18n`. Audit CTAs: `npm run audit:ctas`. Both run as part of `npm run audit:release`.

## Responsive Testing

- The layout uses breakpoints at `1024px`, `900px`, `768px`, and `520px`. Navigation becomes a drawer below 900px; cards, timelines, and CTA forms stack in a single column under 768px.
- To test locally, run `npm run dev -- --host localhost --port 4174` and open Chrome/Edge DevTools → Responsive mode. Verify at least these presets: 1280px (desktop), 820px (tablet), 414px (iPhone), 360px (Android).
- Closing the mobile nav is supported via the toggle button, tapping any link, or tapping outside the drawer. Ensure `body.nav-open` drops on navigation to prevent scroll lock persisting.
