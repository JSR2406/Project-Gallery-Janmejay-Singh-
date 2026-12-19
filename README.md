# JSR · Project & Certification Gallery

A responsive portfolio catalog with project categories, featured work and a service-information interface. The project data and UI run in the browser.

`TypeScript` · `React` · `Vite`

## Engineering map

| Path | Responsibility |
| --- | --- |
| [`src/App.tsx`](src/App.tsx) | Project gallery, filtering and UI state |
| [`src/data/`](src/data) | Project catalog data |
| [`package.json`](package.json) | Build and development commands |

## Local development

Install Node.js and npm, then from the repository root:

```bash
npm ci
npm run dev
```

Open the local address printed by the development server. Verify the production bundle with `npm run build`.

[Hosted gallery](https://jsr-s-achievement-gallery.vercel.app). Portfolio entries describe project work; service-tier text is illustrative, not an independent performance certification.

## Contributing

Review the implementation before proposing changes. Keep changes scoped to the UI, state management, or build configuration, include a reproducible example or validation step, and submit a pull request against the default branch. Never commit credentials or real user data.
