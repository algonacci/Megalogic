import { defineText } from "./text";

const link = "text-blue-800 underline underline-offset-4 hover:text-black";

export default defineText({
  id: {
    title: "Software House & Jasa Pembuatan Aplikasi Bisnis",
    description:
      "Megalogic adalah software house untuk jasa pembuatan aplikasi web dan mobile berbasis database. Kami membangun sistem CRUD sesuai alur kerja tim Anda.",
    hero: {
      title: "Software house untuk aplikasi web dan mobile berbasis database",
      text: "Megalogic membuat aplikasi web dan mobile untuk mengelola data dengan CRUD dan database. Contoh pekerjaannya adalah kanal usulan warga untuk pemerintah daerah dan katalog tanah untuk agen properti.",
      contact: "Bahas kebutuhan proyek",
      solutions: "Pilih solusi untuk tim Anda",
    },
    solutions: { anchor: "solusi", title: "Solusi berdasarkan kebutuhan" },
    features: {
      title: "Apa yang perlu dibahas sebelum membuat aplikasi?",
      items: [
        {
          title: "Pekerjaan pengguna",
          text: "Tunjukkan satu pekerjaan yang ingin Anda permudah. Megalogic menyesuaikan aplikasi web atau mobile dengan langkah yang dijalani pengguna, misalnya saat warga mengirim usulan dan petugas memeriksa lokasinya.",
        },
        {
          title: "Integrasi CRM dan CMS",
          text: `Megalogic mendukung integrasi aplikasi dengan sistem pengelolaan pelanggan (CRM) dan konten (CMS). Bawa contoh data yang saat ini harus disalin staf dari satu sistem ke sistem lain. Untuk CRM siap pakai, lihat <a href="https://omniflow.id/id/modules/xrm" class="${link}">Omniflow-CRM</a>.`,
        },
        {
          title: "Ruang lingkup proyek",
          text: `Mulai dengan evaluasi proyek lewat chat. Untuk membahas analisis terperinci dan dokumen kebutuhan produk, periksa <a href="/pricing" class="${link}">pilihan konsultasi video</a>. Biaya pengerjaan proyek dibahas terpisah, dan <a href="/solusi/aplikasi-web#faktor-penentu-biaya-pembuatan-aplikasi" class="${link}">faktor penentunya</a> bisa Anda baca dulu.`,
        },
      ],
    },
    portfolio: {
      title: "Portofolio Megalogic",
      text: "Contoh tampilan web dan aplikasi dari portofolio Megalogic.",
      solution: "Solusi {label}",
    },
    logos: "Teknologi yang didukung Megalogic",
    posts: "Artikel terbaru",
  },
  en: {
    title: "Software House for Web and Mobile Business Apps",
    description:
      "Megalogic is a software house that builds database-driven web and mobile apps. We build CRUD systems around the way your team already works.",
    hero: {
      title: "A software house for database-driven web and mobile apps",
      text: "Megalogic builds web and mobile apps for managing data, with CRUD on top of a database. Examples of our work include a channel for citizen proposals for a local government and a land catalog for a property agent.",
      contact: "Discuss your project",
      solutions: "Find a solution for your team",
    },
    solutions: { anchor: "solutions", title: "Solutions by need" },
    features: {
      title: "What should we discuss before building your app?",
      items: [
        {
          title: "Your users' work",
          text: "Show us one task you want to make easier. Megalogic shapes the web or mobile app around the steps your users go through, for example when residents send a proposal and staff check its location.",
        },
        {
          title: "CRM and CMS integration",
          text: `Megalogic can connect your app to customer management (CRM) and content management (CMS) systems. Bring an example of the data your staff now copy by hand from one system to another. For a ready-made CRM, see <a href="https://omniflow.id/en/modules/xrm" class="${link}">Omniflow-CRM</a>.`,
        },
        {
          title: "Project scope",
          text: `Start with a project review over chat. To go through a detailed analysis and a product requirements document, check the <a href="/en/pricing" class="${link}">video consultation option</a>. The cost of building the project is discussed separately.`,
        },
      ],
    },
    portfolio: {
      title: "Megalogic portfolio",
      text: "Screens from websites and apps in the Megalogic portfolio.",
      solution: "How we build {label}",
    },
    logos: "Technologies Megalogic works with",
    posts: "Latest articles",
  },
});
