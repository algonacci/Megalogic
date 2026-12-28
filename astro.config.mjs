import { readFile, writeFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Page or structured data changes, independent of the build date.
const lastModified = {
  "/": "2026-12-28",
  "/software-house-malang": "2026-12-28",
  "/about": "2026-12-25",
  "/blog": "2026-12-17",
  "/blog/filter-pencarian-website-properti": "2026-12-17",
  "/blog/alur-booking-paket-wisata": "2026-12-17",
  "/blog/formulir-landing-page": "2026-12-20",
  "/blog/integrasi-website-crm": "2026-12-17",
  "/blog/keuntungan-punya-website-bagi-umkm": "2026-12-20",
  "/blog/ui-ux-design-kunci-sukses-aplikasi-mobile": "2026-12-15",
  // serialize() only adds dates to routes that exist in this build.
  "/blog/biaya-pembuatan-website-company-profile": "2026-12-20",
  "/blog/tahapan-pembuatan-aplikasi-mobile": "2026-12-15",
  "/blog/website-untuk-umkm-atau-marketplace": "2026-12-20",
  "/solusi/aplikasi-pemerintah-daerah": "2026-12-15",
  "/solusi/aplikasi-agritech": "2026-12-15",
  "/solusi/aplikasi-sertifikasi-dan-layanan-publik": "2026-12-15",
  "/solusi/website-properti": "2026-12-17",
  "/solusi/aplikasi-travel-dan-booking": "2026-12-17",
  "/solusi/landing-page": "2026-12-20",
  "/solusi/integrasi-api-dan-sistem": "2026-12-20",
  "/solusi/aplikasi-web": "2026-12-28",
  "/solusi/aplikasi-mobile-android": "2026-12-28",
  "/solusi/sistem-informasi-dashboard": "2026-12-20",
  "/blog/menyiapkan-aplikasi-usulan-warga": "2026-12-15",
  "/blog/fitur-aplikasi-pertanian-untuk-kebun": "2026-12-15",
  "/blog/merancang-pencarian-aplikasi-lembaga": "2026-12-15",
  "/contact": "2026-12-25",
  "/pricing": "2026-12-25",
  "/privasi": "2026-12-25",
  "/en": "2026-12-25",
  "/en/about": "2026-12-25",
  "/en/pricing": "2026-12-25",
  "/en/contact": "2026-12-25",
  "/en/privacy": "2026-12-25",
  "/en/solutions/web-app-development": "2026-12-28",
  "/en/solutions/android-app-development": "2026-12-25",
  "/en/solutions/information-systems-and-dashboards": "2026-12-25",
  "/en/solutions/api-and-system-integration": "2026-12-25",
  "/en/solutions/landing-page": "2026-12-25",
  "/en/solutions/property-website": "2026-12-25",
  "/en/solutions/local-government-app": "2026-12-25",
  "/en/solutions/agritech-app": "2026-12-25",
  "/en/solutions/certification-and-public-service-app": "2026-12-25",
  "/en/solutions/travel-and-booking-app": "2026-12-25",
};

export default defineConfig({
  markdown: { shikiConfig: { theme: "github-dark-default" } },
  site: "https://megalogic.id",
  // Live URLs have no trailing slash; keep sitemap entries consistent with them.
  trailingSlash: "never",
  compressHTML: false,
  build: { inlineStylesheets: "never" },
  // Lightning CSS (Vite minify and Tailwind optimize) rounds prose margins, shifting lines on long articles.
  vite: { plugins: [tailwindcss({ optimize: false })], build: { cssMinify: false } },
  image: {
    remotePatterns: [
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/algonacci/Free-CDN/main/**" },
    ],
  },
  integrations: [
    icon({ svgoOptions: { plugins: [] } }),
    mdx(),
    sitemap({
      serialize(item) {
        return { ...item, lastmod: lastModified[new URL(item.url).pathname] };
      },
    }),
    {
      name: "megalogic-sitemap-index",
      hooks: {
        // Sitemap 3.7.3+ adds a date to the index. Keep dates on page entries only.
        async "astro:build:done"({ dir }) {
          const index = new URL("sitemap-index.xml", dir);
          const xml = await readFile(index, "utf8");
          await writeFile(index, xml.replace(/<lastmod>[^<]*<\/lastmod>/g, ""));
        },
      },
    },
  ],
});
