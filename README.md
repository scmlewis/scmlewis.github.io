# @scmlewis Portfolio

Personal portfolio website for [@scmlewis](https://github.com/scmlewis), statically exported with Next.js and deployed to GitHub Pages at [scmlewis.github.io](https://scmlewis.github.io/).

## Tech Stack

- **Framework:** Next.js (App Router, static export via `output: "export"`)
- **UI:** React 19, Tailwind CSS v4, Lucide Icons
- **Data:** Typed local project catalog in [`data/projects.ts`](./data/projects.ts)
- **Deployment:** GitHub Actions → GitHub Pages

## Development

```bash
npm install
npm run dev
```

## Static Build

```bash
npm run build
```

The static site is generated into `./out` and automatically deployed on every push to `main` via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).
