# Examples

Two runnable integrations of `svelte-page-builder`. Both depend on the package via `file:../..`, so build the package first from the repo root:

```sh
npm run prepack   # produces dist/
```

## ssr — SvelteKit (SSR / SSG)

Server-rendered landing page. The document's bound data queries are resolved in `+page.server.ts`, so the HTML ships with real data. Add `export const prerender = true` to make it static (SSG).

```sh
cd examples/ssr
npm install
npm run build && node build/index.js   # http://localhost:3000
```

Key files:
- `src/routes/+page.server.ts` — `collectQueryKeys` + `resolveQueries` on the server.
- `src/routes/+page.svelte` — renders `PageRenderer` from `svelte-page-builder/runtime`.
- `src/lib/landing.ts` — shared config + seed document.

## csr — Vite SPA (client-only)

A fully client-side editor. Mounts `PageBuilder` for editing and `PageRenderer` for live preview, and persists saves to `localStorage` as a stand-in backend (the package stays stateless).

```sh
cd examples/csr
npm install
npm run dev     # http://localhost:5173
```

Key files:
- `src/App.svelte` — `PageBuilder` + `PageRenderer`, query resolution in `$effect`, `onsave` → `localStorage`.
- `src/main.ts` — mounts the app and imports `svelte-page-builder/styles.css`.
