import { defineText } from "../i18n/text";

export interface Project {
  name: string;
  /** Set when the name is Indonesian and must be read as such on English pages. */
  nameLang?: "id";
  image: string;
  solution?: string;
}

export const portfolio = {
  scoppi: { name: "SCOPPI", image: "/portfolio/scoppi.png", solution: "aplikasi-pemerintah-daerah" },
  terrafarms: { name: "Terrafarms", image: "/portfolio/terrafarms.webp", solution: "aplikasi-agritech" },
  travens: { name: "Travens", image: "/portfolio/travens-web.png", solution: "aplikasi-travel-dan-booking" },
  emas: { name: "Emas Estate", image: "/portfolio/emas-estate.png", solution: "website-properti" },
  blueSarin: { name: "Blue Sarin", image: "/portfolio/blue-sarin.png", solution: "landing-page" },
  vast: { name: "VAST", image: "/portfolio/vast.png" },
  converter: { name: "File Converter", image: "/portfolio/mayar.png" },
  lppom: { name: "LPPOM MUI", nameLang: "id", image: "/portfolio/lppom-mui.png", solution: "aplikasi-sertifikasi-dan-layanan-publik" },
  travensMobile: { name: "Travens Mobile", image: "/portfolio/travens-mobile.png", solution: "aplikasi-travel-dan-booking" },
} as const satisfies Record<string, Project>;

type Text = Record<keyof typeof portfolio, { alt: string; description: string }>;

export const portfolioText = defineText<Text>({
  id: {
    scoppi: {
      alt: "Halaman SCOPPI dengan pilihan Usulan dan Inovasi untuk Kota Sukabumi",
      description: "Kanal tempat warga Kota Sukabumi mengirim usulan dan inovasi untuk kotanya.",
    },
    terrafarms: {
      alt: "Identitas Terrafarms di atas foto sawah bertingkat",
      description: "Aplikasi Android pertanian untuk analisis tanah, rekomendasi tanaman, dan pemantauan pertumbuhan.",
    },
    travens: {
      alt: "Ilustrasi perjalanan di tampilan web Travens",
      description: "Situs web Travens yang bergerak di bidang perjalanan wisata.",
    },
    emas: {
      alt: "Filter luas tanah, wilayah, dan harga di katalog Emas Estate pada komputer dan ponsel",
      description: "Katalog tanah di Bali yang bisa dipilah menurut wilayah, luas, harga, dan tipe properti.",
    },
    blueSarin: {
      alt: "Halaman pengenalan proyek vila Blue Sarin pada komputer dan ponsel",
      description: "Halaman promosi proyek vila berisi foto lokasi, penjelasan proyek, dan jalan menuju kontak.",
    },
    vast: {
      alt: "Halaman layanan konstruksi VAST di Bali",
      description: "Situs web yang memperkenalkan layanan konstruksi VAST di Bali.",
    },
    converter: {
      alt: "Area unggah berkas untuk mengubah PDF ke Word",
      description: "Alat untuk mengubah PDF menjadi dokumen Word cukup dengan mengunggah berkasnya.",
    },
    lppom: {
      alt: "Layar pencarian produk halal, daftar layanan, dan berita di aplikasi LPPOM MUI",
      description:
        "Aplikasi untuk mencari produk halal lewat nama produk, produsen, atau nomor sertifikat, dilengkapi layanan dan berita.",
    },
    travensMobile: {
      alt: "Layar rekomendasi perjalanan, pilihan masuk, dan pembayaran di Travens Mobile",
      description: "Aplikasi mobile perjalanan dengan rekomendasi tujuan, rencana perjalanan, dan layar untuk membayar.",
    },
  },
  en: {
    scoppi: {
      alt: "SCOPPI page with Proposal and Innovation options for the city of Sukabumi",
      description: "A channel where residents of the city of Sukabumi send proposals and innovations for their city.",
    },
    terrafarms: {
      alt: "Terrafarms branding over a photo of terraced rice fields",
      description: "An Android farming app for soil analysis, crop recommendations, and growth monitoring.",
    },
    travens: {
      alt: "Travel illustration on the Travens website",
      description: "A website for Travens, a business that works in leisure travel.",
    },
    emas: {
      alt: "Land size, area, and price filters in the Emas Estate catalog on a computer and a phone",
      description: "A catalog of land in Bali that visitors can filter by area, size, price, and property type.",
    },
    blueSarin: {
      alt: "Introduction page for the Blue Sarin villa project on a computer and a phone",
      description: "A promotional page for a villa project with site photos, a project overview, and a clear path to contact.",
    },
    vast: {
      alt: "VAST construction services page in Bali",
      description: "A website that introduces the construction services VAST offers in Bali.",
    },
    converter: {
      alt: "File upload area for converting PDF to Word",
      description: "A tool that turns a PDF into a Word document as soon as you upload the file.",
    },
    lppom: {
      alt: "Halal product search, service list, and news screens in the LPPOM MUI app",
      description: "An app for finding halal products by product name, producer, or certificate number, plus services and news.",
    },
    travensMobile: {
      alt: "Trip recommendation, sign-in options, and payment screens in Travens Mobile",
      description: "A mobile travel app with destination recommendations, trip plans, and a screen for making payments.",
    },
  },
});
