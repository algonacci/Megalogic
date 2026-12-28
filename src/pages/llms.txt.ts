import type { APIRoute } from "astro";
import { getPublishedPosts } from "@utils/posts";
import { getSolutions } from "../i18n";
import about from "../i18n/about";
import home from "../i18n/home";
import pricing from "../i18n/pricing";

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const solutions = (await getSolutions("id")).map(({ id, data }) => `- [${data.label}](${url(`/solusi/${id}`)})`);
  const english = [
    { title: home.en.hero.title, path: "/en" },
    { title: about.en.heading, path: "/en/about" },
    { title: pricing.en.heading, path: "/en/pricing" },
    ...(await getSolutions("en")).map(({ data, path }) => ({ title: data.label, path })),
  ].map(({ title, path }) => `- [${title}](${url(path)})`);
  const posts = (await getPublishedPosts()).map(({ id, data }) => `- [${data.title}](${url(`/blog/${id}`)})`);
  const body = `# Megalogic

> Software house Indonesia untuk aplikasi web dan mobile berbasis database dengan CRUD.

## Layanan dan halaman penting

- [Beranda](https://megalogic.id/): Ringkasan layanan dan portofolio.
- [Tentang Megalogic](https://megalogic.id/about)
- [Harga](https://megalogic.id/pricing): Informasi konsultasi dan evaluasi proyek.
- [Software house untuk bisnis di Malang](https://megalogic.id/software-house-malang): Risiko proyek, faktor biaya, dan cara kerja jarak jauh.
- [Kontak](https://megalogic.id/contact)
- [Kebijakan privasi](https://megalogic.id/privasi): Data yang diproses saat berkunjung dan mengirim formulir.
- [Blog](https://megalogic.id/blog)

## Solusi

${solutions.join("\n")}

## English pages

${english.join("\n")}

## Catatan lintas unit

- Website company profile dan landing page statis: [Bizzagi](https://bizzagi.com/)
- CRM siap pakai: [Omniflow-CRM](https://omniflow.id/id/modules/xrm)

## Artikel blog

${posts.join("\n")}

## Profil resmi

- [Instagram](https://www.instagram.com/megalogic.id)
- [LinkedIn](https://www.linkedin.com/company/megalogic-id)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
