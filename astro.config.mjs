import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import image from "@astrojs/image";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Page or structured data changes, independent of the build date.
const lastModified = {
  "/": "2026-12-15",
  "/about": "2026-12-09",
  "/blog": "2026-12-09",
  "/blog/keuntungan-punya-website-bagi-umkm": "2026-12-15",
  "/blog/ui-ux-design-kunci-sukses-aplikasi-mobile": "2026-12-15",
  "/contact": "2026-12-09",
  "/pricing": "2026-12-09",
};

export default defineConfig({
  site: "https://megalogic.id",
  // Live URLs have no trailing slash; keep sitemap entries consistent with them.
  trailingSlash: "never",
  integrations: [
    tailwind(),
    image({
      serviceEntryPoint: "@astrojs/image/sharp",
    }),
    mdx(),
    sitemap({
      serialize(item) {
        return { ...item, lastmod: lastModified[new URL(item.url).pathname] };
      },
    }),
  ],
});
