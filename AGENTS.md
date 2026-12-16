<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- GitHub Pages build is switched on by the `GITHUB_PAGES_BASE` env var (set in `.github/workflows/deploy.yml`): it sets Vite `base`, disables nitro and prerenders every page to its own HTML file in `dist/client`; `scripts/build-404.mjs` then renders the not-found page to `404.html`. Do not use SPA mode (`_shell.html`). Why: Pages serves static files from a sub-path, and hydrating an empty shell caused React error #418.
- Never hard-code paths starting with `/`: use `<Link>` for pages and `import.meta.env.BASE_URL` for files in `public/`. Why: the site must work under the Pages sub-path.
- Keep `basepath: import.meta.env.BASE_URL` in `src/router.tsx`. Why: routes must resolve under the Pages sub-path.
