import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { ChemicalVitePlugin } from "chemicaljs";

// chemicaljs@3.3.0 forgot to publish InternalUrlsPlugin.js (it's not in the
// package's "files" list). Turtle doesn't use internal chemical:// pages, so we
// stub it out. Remove this once upstream ships the file.
const INTERNAL_URLS_STUB = "\0turtle-internal-urls-stub";
const patchMissingInternalUrls = () => ({
  name: "turtle-patch-internal-urls",
  enforce: "pre",
  resolveId(id, importer) {
    if (id === "./InternalUrlsPlugin.js" && importer?.includes("chemicaljs")) {
      return INTERNAL_URLS_STUB;
    }
  },
  load(id) {
    if (id === INTERNAL_URLS_STUB) {
      return "export class InternalUrlsPlugin {}";
    }
  },
});

export default defineConfig({
  plugins: [patchMissingInternalUrls(), svelte(), ChemicalVitePlugin()],
});
