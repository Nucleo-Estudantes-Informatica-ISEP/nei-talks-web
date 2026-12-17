// @ts-check
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  // Static output only: no server adapter.
  output: "static",
  vite: {
    build: {
      // Never inline scripts: the nginx Content-Security-Policy allows scripts
      // from the same origin only.
      assetsInlineLimit: 0,
    },
  },
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en"],
    routing: {
      // PT at the root, EN under /en/.
      prefixDefaultLocale: false,
    },
  },
});
