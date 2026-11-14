# SPACE LEGACY

**Every Machine Has a Story. Every Mission Leaves a Legacy.**

SPACE LEGACY is an interactive scientific museum about NASA equipment left on the Moon and Mars. The React and Vite application presents artifacts, missions, source-linked claims, a timeline, and educational learning guides. It is an independent educational project and is not an official NASA website.

## Requirements

- Node.js 22 or later
- npm

## Local development

```sh
npm ci
npm run dev
```

## Production checks

```sh
npm run build
npm run lint
npm run validate
```

The production build is written to `dist/`. Preview it locally with:

```sh
npm run preview
```

## Deploy to Netlify

The repository includes `netlify.toml` with the production build command, `dist` publish directory, Node.js 22 build runtime, explicit rewrites for supported client-side routes and artifact records, and a final 404 response for unknown URLs. Vite builds `404.html` as an app entry so the NotFound screen renders while the HTTP response remains 404. Add any new public client route or artifact record to the explicit rewrite list.

To check the redirects locally after building, run `netlify dev --offline --dir dist`. Valid routes should return 200 and unknown routes should return 404.

### Netlify UI

1. Import this repository into Netlify.
2. Keep the build command as `npm run build` and the publish directory as `dist` (these values are also in `netlify.toml`).
3. Deploy the site. No environment variables are required.

### Netlify CLI

After authenticating and linking this directory to the intended Netlify site, run:

```sh
npm ci
npm run build
netlify deploy --prod --dir=dist
```

The configured site domain is <https://space-legacy-museum.netlify.app/>. Do not link this project to an unrelated existing site. The canonical and social-sharing URLs use this domain.

## Data and research notes

Scientific records are stored in `src/data/`. `npm run validate` (an alias for `npm run validate:data`) checks record relationships, historical catalog reference status, and that source and image links use valid HTTP(S) URL syntax. A syntactically valid URL does not establish that the source is reachable or that it supports a claim. See `docs/sources.md` and `docs/methodology.md` for source access and verification limitations.
