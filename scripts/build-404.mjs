// Writes dist/client/404.html for the GitHub Pages build: the app's real "Page not found"
// page, rendered by the built server. GitHub Pages serves this file for every unknown
// address, and because it is the same HTML the app renders there, React takes it over
// without a hydration mismatch. Run after `bun run build` with the same GITHUB_PAGES_BASE.
import { writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const base = process.env.GITHUB_PAGES_BASE ?? "/";
const serverFile = fileURLToPath(new URL("../dist/server/server.js", import.meta.url));
const outFile = fileURLToPath(new URL("../dist/client/404.html", import.meta.url));

const server = (await import(pathToFileURL(serverFile).href)).default;
// Any address without a page gives the same not-found HTML.
const response = await server.fetch(new Request(`http://localhost${base}404`));
const html = await response.text();

if (response.status !== 404 || !html.includes("Page not found")) {
  throw new Error(`Expected the not-found page, got status ${response.status}`);
}

await writeFile(outFile, html);
console.log(`Wrote dist/client/404.html (${html.length} bytes)`);
