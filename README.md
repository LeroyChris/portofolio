# Portfolio — Leroy Christopher Gerson

React + Vite + Tailwind CSS. Content lives in `src/content/`, editable through
Decap CMS at `/admin/`.

## Setup

```sh
npm install
npm run dev        # site at http://localhost:5173
npm run cms        # local CMS backend for /admin (second terminal)
```

In dev, open the CMS at `http://localhost:5173/admin/index.html`
(then click "Login"; local_backend needs `npm run cms` running). In production,
`/admin/` works directly.

## Configure before deploy

1. **Formspree** — create a form at https://formspree.io, copy the ID, and set
   `formspreeId` in `src/content/profile.json` (or via `/admin`).
2. **Photo** — replace `public/profile.jpg`.
3. **CV** — add `public/Curriculum Vitae.pdf`.
4. **CMS repo** — update `backend.repo` in `public/admin/config.yml`.

## Decap CMS auth

`git-gateway` is deprecated. This config uses the `github` backend, which needs
a GitHub OAuth proxy in production (e.g. Vercel/Netlify OAuth provider, or
Decap Turbo). Locally, `npm run cms` + `local_backend: true` works without it.

## Deploy

Static output: `npm run build` → `dist/`. Works on Vercel/Netlify free tier.