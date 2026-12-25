import { defineText } from "./text";

const link = "text-blue-800 underline underline-offset-4 hover:text-black";

export default defineText({
  id: {
    title: "Tentang Tim Pengembang Aplikasi",
    description:
      "Kenali tim Megalogic, software house untuk aplikasi web dan mobile berbasis database, dan lihat anggota tim di balik proyek kami.",
    heading: "Tentang Megalogic",
    intro: "Software house untuk aplikasi web dan mobile berbasis database.",
    what: "Apa yang kami buat",
    whatText: `Megalogic membuat aplikasi web dan mobile untuk mengelola data dengan CRUD dan database. Di <a href="/#portfolio" class="${link}">portofolio kami</a> ada kanal usulan warga untuk Kota Sukabumi, katalog tanah untuk agen properti, dan aplikasi Android untuk mencari produk halal. Megalogic adalah bagian dari Algo Network Indonesia.`,
    how: "Cara kami bekerja",
    howItems: [
      "Kami mulai dari pekerjaan pengguna. Aplikasi disesuaikan dengan langkah yang mereka jalani, data yang sudah dipakai tim, dan siapa yang boleh mengubahnya.",
      `Evaluasi awal proyek gratis lewat chat. Untuk analisis terperinci dan dokumen kebutuhan produk, tersedia <a href="/pricing" class="${link}">konsultasi video</a>.`,
      "Untuk proyek khusus, ruang lingkup dan harga pengerjaan disepakati bersama tim.",
      "Selama pengembangan, Anda dapat memantau kemajuan bersama manajer proyek.",
    ],
    team: "Tim Megalogic",
  },
  en: {
    title: "About Our App Development Team",
    description:
      "Meet the Megalogic team, a software house for database-driven web and mobile apps, and see the people behind our projects.",
    heading: "About Megalogic",
    intro: "A software house for database-driven web and mobile apps.",
    what: "What we build",
    whatText: `Megalogic builds web and mobile apps for managing data, with CRUD on top of a database. <a href="/en#portfolio" class="${link}">Our portfolio</a> includes a channel for citizen proposals for the city of Sukabumi, a land catalog for a property agent, and an Android app for finding halal products. Megalogic is part of Algo Network Indonesia.`,
    how: "How we work",
    howItems: [
      "We start from your users' work. The app is shaped around the steps they take, the data your team already uses, and who is allowed to change it.",
      `The first project review over chat is free. For a detailed analysis and a product requirements document, we offer a <a href="/en/pricing" class="${link}">video consultation</a>.`,
      "For custom projects, the scope and price of the work are agreed with our team.",
      "During development, you can follow progress with a project manager.",
    ],
    team: "The Megalogic team",
  },
});
