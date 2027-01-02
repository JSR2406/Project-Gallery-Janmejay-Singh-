# Janmejay Singh Rathore · Interactive engineering portfolio

[**Explore the live portfolio**](https://jsr-s-achievement-gallery.vercel.app/) · [GitHub profile](https://github.com/JSR2406)

An interactive, recruiter-oriented portfolio combining a real-time 3D projection of engineering domains with project case studies, implementation evidence, career experience and a searchable project catalog.

## Built with

React · TypeScript · Vite · Canvas 2D with perspective projection · CSS

- The interactive engineering lab projects a 3D scene onto a canvas in real time. Drag or use arrow keys to orbit; select a domain to explore a relevant project.
- Case studies identify the problem, implementation and demonstrated evidence, without claiming production readiness.
- Featured projects open by default; the full catalog, search, demo previews, experience, skills, services and contact remain accessible.
- Mobile layout and reduced-motion controls; no third-party 3D scene, API token or external asset needed for the interactive lab.

## Run and validate

```sh
npm ci
npm run lint
npm run build
npm run dev
```

| Path | Responsibility |
| --- | --- |
| [src/EngineeringScene.tsx](src/EngineeringScene.tsx) | Interactive 3D geometry, perspective projection and controls |
| [src/App.tsx](src/App.tsx) | Portfolio and case-study navigation |
| [src/data/projects.ts](src/data/projects.ts) | Project catalog |
| [src/index.css](src/index.css) | Responsive design and visual system |

Private prototypes are explicitly labeled; source links are included only where public. Demo functionality may require provider configuration.

### Catalog integrity

The catalog distinguishes public source, local validation, private prototype, and industry/product work. Configured demo links are not evidence of current uptime or a working backend; sign-in links are distinct from other previews. The GDG entry is Eco-Sync; its former unrelated demo link has been removed. Empty source repositories are not advertised as completed projects. Source links in this snapshot were checked against the public repository inventory on 2027-01-01.

Run `npm test`, `npm run lint`, and `npm run build` offline after dependency installation. The test allowlist in `tests/public-sources.json` is an intentionally separate, public-only inventory snapshot; recheck visibility and ownership before adding or changing a URL. Tests validate structural integrity, not live deployment, customer numbers, model efficacy or actual privacy compliance.

The Canvas pauses animation when off-screen, when the tab is hidden, and when the Pause control or reduced-motion preference is active. Keyboard controls and text fallback are retained. Browser/device performance and accessibility still require manual verification.

### Engineering case study

- [VentureOS: source-grounded founder opportunity planning](docs/case-studies/VENTUREOS.md) — dated hosted reviewer evidence and limitations; no private source or credentials.
