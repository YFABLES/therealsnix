# THE REAL SNIX — Link Hub

Public link-in-bio page for **THE REAL SNIX** (`@TheRealSnix`).

Live site: [https://yfables.github.io/therealsnix/](https://yfables.github.io/therealsnix/)

## Edit profile, links, and schedule

All copy and URLs live in [`src/config/profile.ts`](src/config/profile.ts). Typical one-line updates:

- `avatarUrl` — set to `"/avatar.png"` after dropping a photo at `public/avatar.png`. The page resolves that path with `import.meta.env.BASE_URL`, so it works under `/therealsnix/`.
- `discordInviteUrl` — Discord invite. Empty shows the “Invite Link Dropping Soon” badge
- `tagline`, social `href`s, tip URL, and `schedule`

## Local development

```bash
npm install
npm run dev
```

The dev server serves the app at `http://localhost:5173/therealsnix/`.

## Production build

```bash
npm run build
npm run preview
```

Preview is served at `http://localhost:4173/therealsnix/`.

## GitHub Pages

Pushes to `main` build `dist/` and deploy it with [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml). In the GitHub repo, set Pages source to **GitHub Actions**.
