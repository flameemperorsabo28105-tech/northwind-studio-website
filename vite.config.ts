// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages serves the site from "/REPO-NAME/". The deploy workflow passes that path in
// GITHUB_PAGES_BASE; without it (Lovable preview, local dev) the site is served from "/".
const pagesBase = process.env["GITHUB_PAGES_BASE"];

export default defineConfig({
  vite: {
    base: pagesBase ?? "/",
  },
  // GitHub Pages only serves static files, so skip the server bundle for that build.
  ...(pagesBase ? { nitro: false as const } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // For GitHub Pages, save every page as its own complete HTML file at build time, so the
    // browser takes over exactly the HTML it was sent (an empty SPA shell caused React
    // hydration error #418). scripts/build-404.mjs adds the 404.html for unknown addresses.
    ...(pagesBase ? { prerender: { enabled: true, crawlLinks: true } } : {}),
  },
});
