# 🐢 Turtle

Slow and steady browses the web. A web proxy built on [Chemical](https://chemicaljs.github.io) v3 (Scramjet + Wisp), with a Svelte 5 frontend.

## Run it

```bash
pnpm install
pnpm build      # bundle the frontend into dist/
pnpm start      # serve on http://localhost:8000 (set PORT to change)
```

For development with hot reload: `pnpm dev` (Vite on http://localhost:5173, proxy included via `ChemicalVitePlugin`).

## Features

- Tabs: new tab (+ / Alt+T), close (× / Alt+W / middle-click), duplicate (⧉ / Alt+D), drag to reorder, links that open new windows open as tabs, tabs saved across reloads
- Search or type a URL (auto-adds https, searches otherwise)
- Back / forward / reload / home / fullscreen, live page title + favicon per tab
- Quick links
- Monthly themes (auto by month, or pick one in settings), with seasonal effects on the home page:
  Jan New Year 🎉 · Feb Valentine's 💖 · Mar St. Patrick's 🍀 · Apr–May Spring Bloom 🌸 · Jun & Aug Summer 🕶️ ·
  Jul 4th of July 🎆 · Sep Classic Turtle 🐢 · Oct Halloween 🎃 · Nov Autumn 🍂 · Dec Snow Day ❄️
- ⚙ Settings panel (toolbar or home page): search engine, theme, about:blank cloak (with disguise presets), connection. Everything is remembered in localStorage
- about:blank cloak (in settings): opens Turtle inside an about:blank tab with a custom title/icon and sends the original tab to a decoy site. Optional auto-cloak on first click. Presets: Google Classroom, Google Docs, Google Drive, Canvas, Blank.

## Files

- `src/themes.js`: theme colors, effects, and which month uses which theme. Edit `monthThemes` to remap months.
- `src/Effects.svelte`: the falling/rising/popping particles
- `pnpm-workspace.yaml`: lets esbuild run its install script (pnpm 10 blocks them by default)

- `server.js`: production server (`Chemical` class, serves `dist/` + proxy routes + wisp)
- `vite.config.js`: Svelte + `ChemicalVitePlugin`, plus a stub for `InternalUrlsPlugin.js`,
  which chemicaljs@3.3.0 forgot to publish. Delete the stub once upstream fixes it.
- `src/App.svelte`: the UI (`<Chemical>` + Chemical's `<Tabs>` components)

License: AGPL-3.0 (inherited from Chemical).

## Why libcurl is the default connection

Epoxy's HTTP/2 client rejects any response whose headers add up to more than 16 KB
(`Http2 ... PROTOCOL_ERROR, Library` in the console). YouTube sends more than that, so
with Epoxy it shows a white page. libcurl (curl + nghttp2) allows far bigger headers.
Epoxy is still in settings if a site works better with it.
