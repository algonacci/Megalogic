export interface Project {
  name: string;
  image: string;
  alt: string;
  description: string;
  solution?: string;
}

export const portfolio = {
  scoppi: {
    name: "SCOPPI",
    image: "/portfolio/scoppi.png",
    alt: "Halaman SCOPPI dengan pilihan Usulan dan Inovasi untuk Kota Sukabumi",
    description: "Kanal tempat warga Kota Sukabumi mengirim usulan dan inovasi untuk kotanya.",
    solution: "aplikasi-pemerintah-daerah",
  },
  terrafarms: {
    name: "Terrafarms",
    image: "/portfolio/terrafarms.webp",
    alt: "Identitas Terrafarms di atas foto sawah bertingkat",
    description: "Aplikasi Android pertanian untuk analisis tanah, rekomendasi tanaman, dan pemantauan pertumbuhan.",
    solution: "aplikasi-agritech",
  },
  travens: {
    name: "Travens",
    image: "/portfolio/travens-web.png",
    alt: "Ilustrasi perjalanan di tampilan web Travens",
    description: "Situs web Travens yang bergerak di bidang perjalanan wisata.",
    solution: "aplikasi-travel-dan-booking",
  },
  emas: {
    name: "Emas Estate",
    image: "/portfolio/emas-estate.png",
    alt: "Filter luas tanah, wilayah, dan harga di katalog Emas Estate pada komputer dan ponsel",
    description: "Katalog tanah di Bali yang bisa dipilah menurut wilayah, luas, harga, dan tipe properti.",
    solution: "website-properti",
  },
  blueSarin: {
    name: "Blue Sarin",
    image: "/portfolio/blue-sarin.png",
    alt: "Halaman pengenalan proyek vila Blue Sarin pada komputer dan ponsel",
    description: "Halaman promosi proyek vila berisi foto lokasi, penjelasan proyek, dan jalan menuju kontak.",
    solution: "landing-page",
  },
  vast: {
    name: "VAST",
    image: "/portfolio/vast.png",
    alt: "Halaman layanan konstruksi VAST di Bali",
    description: "Situs web yang memperkenalkan layanan konstruksi VAST di Bali.",
  },
  converter: {
    name: "File Converter",
    image: "/portfolio/mayar.png",
    alt: "Area unggah berkas untuk mengubah PDF ke Word",
    description: "Alat untuk mengubah PDF menjadi dokumen Word cukup dengan mengunggah berkasnya.",
  },
  lppom: {
    name: "LPPOM MUI",
    image: "/portfolio/lppom-mui.png",
    alt: "Layar pencarian produk halal, daftar layanan, dan berita di aplikasi LPPOM MUI",
    description:
      "Aplikasi untuk mencari produk halal lewat nama produk, produsen, atau nomor sertifikat, dilengkapi layanan dan berita.",
    solution: "aplikasi-sertifikasi-dan-layanan-publik",
  },
  travensMobile: {
    name: "Travens Mobile",
    image: "/portfolio/travens-mobile.png",
    alt: "Layar rekomendasi perjalanan, pilihan masuk, dan pembayaran di Travens Mobile",
    description: "Aplikasi mobile perjalanan dengan rekomendasi tujuan, rencana perjalanan, dan layar untuk membayar.",
    solution: "aplikasi-travel-dan-booking",
  },
} as const satisfies Record<string, Project>;
