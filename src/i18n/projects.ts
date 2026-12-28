export const projects = {
  "web": {
    "price": 6500000,
    "id": {
      "name": "MVP aplikasi web atau dasbor internal",
      "scope": "1 alur bisnis utama, hingga 4 modul untuk membuat, membaca, memperbarui, dan menghapus data, serta login. 14 hari kerja."
    },
    "en": {
      "name": "Web app MVP or internal dashboard",
      "scope": "1 core business workflow, up to 4 modules for creating, reading, updating and deleting records, plus sign-in. 14 working days."
    }
  },
  "mobile": {
    "price": 8000000,
    "id": {
      "name": "Aplikasi seluler",
      "scope": "1 alur aplikasi pada 1 platform, 15 hari kerja. Backend terpisah."
    },
    "en": {
      "name": "Mobile app",
      "scope": "1 app workflow on 1 platform, 15 working days. Backend excluded."
    }
  },
  "cms": {
    "price": 8500000,
    "id": {
      "name": "Sistem pengelolaan konten atau toko daring",
      "scope": "1 situs pada 1 platform, hingga 30 produk dalam 14 hari kerja. Di luar migrasi data besar."
    },
    "en": {
      "name": "CMS or online shop",
      "scope": "1 site on 1 platform, up to 30 products in 14 working days. Excludes large data migrations."
    }
  },
  "payment": {
    "price": 7500000,
    "id": {
      "name": "Integrasi pembayaran",
      "scope": "1 penyedia dan 1 alur pembayaran utama, 10 hari kerja. Penyedia tambahan dan tagihan berulang terpisah."
    },
    "en": {
      "name": "Payment gateway integration",
      "scope": "1 provider and 1 main payment flow, 10 working days. Excludes additional providers and recurring billing."
    }
  },
  "feature": {
    "price": 4500000,
    "id": {
      "name": "Fitur baru di aplikasi yang sudah berjalan",
      "scope": "1 fitur dalam 1 aplikasi, 7 hari kerja. Di luar perubahan lintas modul."
    },
    "en": {
      "name": "New feature in an existing app",
      "scope": "1 feature in 1 app, 7 working days. Excludes changes across modules."
    }
  },
  "pos": {
    "price": 9500000,
    "id": {
      "name": "Kasir seluler dengan printer termal",
      "scope": "1 alur transaksi di 1 platform seluler, 15 hari kerja. Di luar backend sinkronisasi."
    },
    "en": {
      "name": "Mobile point of sale with thermal printer",
      "scope": "1 transaction flow on 1 mobile platform, 15 working days. Excludes the sync backend."
    }
  },
  "maintenance": {
    "price": 250000,
    "id": {
      "name": "Pemeliharaan situs",
      "scope": "Per bulan untuk 1 situs. Perubahan fitur besar terpisah."
    },
    "en": {
      "name": "Website maintenance",
      "scope": "Per month for 1 website. Excludes major feature changes."
    }
  },
  "profile": {
    "price": 2500000,
    "id": {
      "name": "Situs profil perusahaan",
      "scope": "Bizzagi menangani hingga 5 halaman utama dalam 7 hari kerja. Domain terpisah."
    },
    "en": {
      "name": "Company profile website",
      "scope": "Bizzagi builds up to 5 core pages in 7 working days. Domain excluded."
    }
  }
};

export type Project = keyof typeof projects;

export const solutions: Record<string, Project[]> = {
  "aplikasi-web": [
    "web",
    "feature",
    "cms",
    "maintenance"
  ],
  "sistem-informasi-dashboard": [
    "web",
    "feature"
  ],
  "aplikasi-mobile-android": [
    "mobile",
    "pos"
  ],
  "aplikasi-travel-dan-booking": [
    "payment",
    "mobile"
  ],
  "integrasi-api-dan-sistem": [
    "payment",
    "feature"
  ],
  "aplikasi-agritech": [
    "mobile"
  ],
  "aplikasi-pemerintah-daerah": [
    "web"
  ],
  "aplikasi-sertifikasi-dan-layanan-publik": [
    "web"
  ],
  "website-properti": [
    "cms",
    "maintenance",
    "profile"
  ],
  "landing-page": [
    "profile"
  ]
};
