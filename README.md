# sol.company

Marketing site for Sol Company (Soltech LLC DBA Sol Company) — Astro 7, Keystatic, Markdoc, Netlify.
Structure is modeled on chriswray.dev.

## Develop

```bash
npm install
npm run dev
```

- Site: http://localhost:4321
- Keystatic admin: http://localhost:4321/keystatic

## Build

```bash
npm run build
npm run preview
```

## Content

Keystatic collections and singletons live under `content/`:

- `content/apps/*` — app pages (Tierra Ag, Northstead, ClubKey)
- `content/settings/{site,header,footer}.yaml`
- `content/home.yaml`, `content/about.mdoc`, `content/contact.yaml`

## Deploy

Netlify build settings are in `netlify.toml`. Do not point DNS until cutover is approved.
