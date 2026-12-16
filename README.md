# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Deploying to GitHub Pages

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site as static files (each page prerendered to its own HTML file) and publishes it to GitHub Pages. Two setup steps:

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Confirm the base path matches the repository name. The workflow sets `GITHUB_PAGES_BASE` to `/<repository-name>/` automatically; change that value in the workflow if the site is served from a different path (for example `/` for a `username.github.io` repository or a custom domain).

To try the same build locally: `GITHUB_PAGES_BASE=/REPO-NAME/ bun run build`, then `GITHUB_PAGES_BASE=/REPO-NAME/ bun scripts/build-404.mjs`. The site is written to `dist/client`: `index.html`, `about/index.html` and `contact/index.html`, plus `404.html` (the "Page not found" page) for unknown addresses.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
