import { defineText } from "./text";

export default defineText({
  id: {
    title: "Biaya Konsultasi Website dan Aplikasi",
    description:
      "Konsultasi dan evaluasi proyek lewat chat gratis. Konsultasi video Rp150.000 mencakup analisis dan dokumen kebutuhan. Harga proyek dibahas terpisah.",
    imageAlt: "Biaya konsultasi website dan aplikasi di Megalogic",
    heading: "Biaya konsultasi",
    intro: "Mulai dari chat gratis. Harga pengerjaan proyek dibahas setelah ruang lingkupnya jelas.",
    plans: [
      {
        name: "Konsultasi via Chat",
        price: "Gratis",
        features: [
          "Tanpa biaya",
          "Cukup kirim pesan lewat WhatsApp",
          "Dijawab konsultan IT berpengalaman",
          "Evaluasi awal kebutuhan proyek Anda",
        ],
        button: "Mulai konsultasi",
      },
      {
        name: "Konsultasi via Video Call",
        price: "Rp150.000",
        features: [
          "Semua isi konsultasi via chat",
          "Analisis proyek terperinci",
          "Dokumen kebutuhan produk (PRD) sebagai acuan pengerjaan",
          "Rencana langkah pengerjaan untuk proyek Anda",
          "Pertanyaan Anda didahulukan",
        ],
        button: "Mulai konsultasi",
      },
      {
        name: "Proyek Khusus",
        price: "Sesuai ruang lingkup",
        features: [
          "Semua isi konsultasi via video call",
          "Ruang lingkup dan harga disepakati bersama",
          "Satu manajer proyek untuk proyek Anda",
          "Kemajuan pengerjaan dapat Anda pantau",
          "SLA uptime 99,99%",
          "Dukungan telepon 24/7",
        ],
        button: "Hubungi kami",
      },
    ],
  },
  en: {
    title: "Website and App Consultation Fees",
    description:
      "Free project consultation and review over chat. A Rp150,000 video consultation adds an analysis and a requirements document. Project prices come later.",
    imageAlt: "Website and app consultation fees at Megalogic",
    heading: "Consultation fees",
    intro: "Start with a free chat. The price of building your project is discussed once its scope is clear.",
    plans: [
      {
        name: "Chat consultation",
        price: "Free",
        features: [
          "No charge",
          "Just send a message on WhatsApp",
          "Answered by an experienced IT consultant",
          "An initial review of your project needs",
        ],
        button: "Start a consultation",
      },
      {
        name: "Video call consultation",
        price: "Rp150,000",
        features: [
          "Everything in the chat consultation",
          "A detailed project analysis",
          "A product requirements document (PRD) to guide the build",
          "A step-by-step plan for building your project",
          "Your questions get priority",
        ],
        button: "Start a consultation",
      },
      {
        name: "Custom project",
        price: "Based on scope",
        features: [
          "Everything in the video call consultation",
          "Scope and price agreed together",
          "One project manager for your project",
          "Progress you can follow as the work goes on",
          "99.99% uptime SLA",
          "24/7 phone support",
        ],
        button: "Contact us",
      },
    ],
  },
});
