import { defineText } from "./text";

const whatsapp = (text: string) => `https://api.whatsapp.com/send?phone=6282125609413&text=${text}`;

export default defineText({
  id: {
    description:
      "Megalogic adalah software house untuk jasa pembuatan aplikasi web dan mobile berbasis database. Kami membangun sistem CRUD sesuai alur kerja tim Anda.",
    organization: {
      description: "Software house Indonesia yang membuat aplikasi web dan mobile berbasis database untuk bisnis dan instansi.",
      knowsAbout: ["Aplikasi web", "Aplikasi mobile", "Database", "CRUD", "Sistem informasi", "Dashboard", "Integrasi CRM dan CMS"],
    },
    nav: {
      label: "Utama",
      menu: "Menu",
      solutions: "Solusi",
      about: "Tentang",
      pricing: "Harga",
      blog: "Blog",
      contact: "Kontak",
      switch: "English",
    },
    footer: {
      solutions: "Solusi Megalogic",
      network: "Bagian dari Algo Network Indonesia",
      privacy: "Kebijakan privasi",
      terms: "Ketentuan kerja",
      blog: "Blog",
    },
    whatsapp: {
      consult: whatsapp("Halo, dengan Admin Megalogic.id? Saya ingin konsultasi perihal proyek web/aplikasi saya."),
      video: whatsapp("Halo, dengan Admin Megalogic.id? Saya ingin konsultasi perihal proyek web/aplikasi saya via video call."),
      project: whatsapp("Halo, dengan Admin Megalogic.id? Saya ingin dibantu membuat website / aplikasi untuk proyek saya"),
      direct: "https://wa.me/6282125609413?text=Halo%20Megalogic%2C%20saya%20ingin%20konsultasi%20perihal%20proyek%20web%2Faplikasi%20saya.",
    },
    cta: {
      title: "Ceritakan satu pekerjaan yang ingin Anda permudah",
      text: "Jelaskan siapa yang mengerjakannya dan bagian yang sering tersendat. Tim Megalogic dapat mengevaluasi kebutuhan awal proyek Anda lewat chat gratis.",
      button: "Konsultasi via WhatsApp",
    },
    form: {
      name: "Nama",
      namePlaceholder: "Nama Anda",
      nameEmpty: "Isi nama Anda.",
      email: "Email",
      emailPlaceholder: "nama@perusahaan.com",
      emailEmpty: "Isi alamat email agar kami bisa membalas.",
      emailInvalid: "Periksa alamat email Anda, contohnya nama@perusahaan.com.",
      message: "Pesan",
      messagePlaceholder: "Pekerjaan apa yang ingin dipermudah dan siapa yang mengerjakannya?",
      messageEmpty: "Tulis pesan Anda.",
      submit: "Kirim pesan",
      note: 'Isi formulir dikirim ke email Megalogic. Baca <a href="/privasi" class="underline underline-offset-4 hover:text-black">kebijakan privasi</a>.',
      sending: "Mengirim pesan...",
      sent: "Pesan terkirim. Kami akan membalas lewat email.",
      failed: "Pesan belum terkirim. Coba kirim lagi, tulisan Anda masih ada di formulir.",
    },
  },
  en: {
    description:
      "Megalogic is a software house that builds database-driven web and mobile apps. We build CRUD systems around the way your team already works.",
    organization: {
      description: "Indonesian software house that builds database-driven web and mobile apps for businesses and public institutions.",
      knowsAbout: ["Web apps", "Mobile apps", "Database", "CRUD", "Information systems", "Dashboards", "CRM and CMS integration"],
    },
    nav: {
      label: "Main",
      menu: "Menu",
      solutions: "Solutions",
      about: "About",
      pricing: "Pricing",
      blog: "Blog",
      contact: "Contact",
      switch: "Indonesia",
    },
    footer: {
      solutions: "Megalogic solutions",
      network: "Part of Algo Network Indonesia",
      privacy: "Privacy policy",
      terms: "Terms of work",
      blog: "Blog (articles in Indonesian)",
    },
    whatsapp: {
      consult: whatsapp("Hello Megalogic, I would like a consultation about my web/app project."),
      video: whatsapp("Hello Megalogic, I would like a video call consultation about my web/app project."),
      project: whatsapp("Hello Megalogic, I would like help building a website / app for my project."),
      direct: "https://wa.me/6282125609413?text=Hello%20Megalogic%2C%20I%20would%20like%20a%20consultation%20about%20my%20web%2Fapp%20project.",
    },
    cta: {
      title: "Tell us about one task you want to make easier",
      text: "Explain who does it and where it usually gets stuck. The Megalogic team can review the early needs of your project in a free chat.",
      button: "Chat with us on WhatsApp",
    },
    form: {
      name: "Name",
      namePlaceholder: "Your name",
      nameEmpty: "Enter your name.",
      email: "Email",
      emailPlaceholder: "name@company.com",
      emailEmpty: "Enter your email address so we can reply.",
      emailInvalid: "Check your email address, for example name@company.com.",
      message: "Message",
      messagePlaceholder: "Which task do you want to make easier, and who does it?",
      messageEmpty: "Write your message.",
      submit: "Send message",
      note: 'The form is sent to the Megalogic email inbox. Read our <a href="/en/privacy" class="underline underline-offset-4 hover:text-black">privacy policy</a>.',
      sending: "Sending your message...",
      sent: "Message sent. We will reply by email.",
      failed: "Your message was not sent. Please try again, your text is still in the form.",
    },
  },
});
