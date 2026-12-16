import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

// Page or structured data changes, independent of the build date.
const lastModified = {
  "/": "2026-12-16T00:00:00+07:00",
  "/about": "2026-12-15",
  "/blog": "2026-12-15",
  "/blog/keuntungan-punya-website-bagi-umkm": "2026-12-15",
  "/blog/ui-ux-design-kunci-sukses-aplikasi-mobile": "2026-12-15",
  // serialize() only adds dates to routes that exist in this build.
  "/blog/biaya-pembuatan-website-company-profile": "2026-12-15",
  "/blog/tahapan-pembuatan-aplikasi-mobile": "2026-12-15",
  "/blog/website-untuk-umkm-atau-marketplace": "2026-12-15",
  "/solusi/aplikasi-pemerintah-daerah": "2026-12-15",
  "/solusi/aplikasi-agritech": "2026-12-15",
  "/solusi/aplikasi-sertifikasi-dan-layanan-publik": "2026-12-15",
  "/solusi/website-properti": "2026-12-15",
  "/solusi/aplikasi-travel-dan-booking": "2026-12-16T00:00:00+07:00",
  "/solusi/landing-page": "2026-12-15",
  "/solusi/integrasi-api-dan-sistem": "2026-12-16T00:00:00+07:00",
  "/blog/menyiapkan-aplikasi-usulan-warga": "2026-12-15",
  "/blog/fitur-aplikasi-pertanian-untuk-kebun": "2026-12-15",
  "/blog/merancang-pencarian-aplikasi-lembaga": "2026-12-15",
  "/contact": "2026-12-15",
  "/pricing": "2026-12-15",
};

export default defineConfig({
  site: "https://megalogic.id",
  // Live URLs have no trailing slash; keep sitemap entries consistent with them.
  trailingSlash: "never",
  compressHTML: false,
  image: {
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/algonacci/Free-CDN/main/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-1527689368864-3a821dbccc34" },
    ],
  },
  integrations: [
    tailwind(),
    icon({ svgoOptions: { plugins: [] } }),
    mdx(),
    sitemap({
      serialize(item) {
        const url = new URL(item.url);
        return { ...item, url: url.href, lastmod: lastModified[url.pathname] };
      },
    }),
  ],
});
