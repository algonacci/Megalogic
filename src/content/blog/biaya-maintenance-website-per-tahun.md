---
draft: false
title: "Biaya Maintenance Website per Tahun dan Isinya"
description: "Hitung biaya maintenance website per tahun dari domain, server, dan hari kerja. Ada dua contoh hitungan serta daftar tenggat teknis untuk 2027."
date: "2026-12-24"
keyword: "biaya maintenance website per tahun"
cover_query: "developer laptop server maintenance"
author: "Tim Megalogic"
category: "Website"
tags: ["maintenance", "biaya website", "aplikasi web"]
solution: "aplikasi-web"
cover: https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHwxfHxkZXZlbG9wZXIlMjBsYXB0b3AlMjBzZXJ2ZXIlMjBtYWludGVuYW5jZXxlbnwxfDB8fHwxNzk4MDUxNTY1fDA&ixlib=rb-4.1.0
cover_alt: "Laptop berisi baris kode di meja kerja"
cover_author: "Christopher Gower"
cover_author_url: https://unsplash.com/@cgower?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

Biaya maintenance website per tahun adalah jumlah langganan (domain, hosting atau server, email) ditambah hari kerja untuk pembaruan, cadangan data, dan perbaikan. Dalam contoh hitungan di bawah, website profil memerlukan sekitar Rp2,4 juta setahun, sedangkan aplikasi web dengan database sekitar Rp17,1 juta. Bedanya terletak pada hari kerja, karena aplikasi yang menyimpan data lebih sering perlu diperiksa.

Sebagai pembanding, [Hostinger Indonesia](https://www.hostinger.com/id/tutorial/biaya-maintenance-website/) dalam halaman yang diperbarui 14 Januari 2026 menyebut kisaran Rp700 ribu sampai Rp6 juta per bulan untuk website bisnis UMKM. Rentangnya hampir sembilan kali lipat, jadi angka itu baru berguna setelah Anda tahu pekerjaan apa yang dibeli.

## Contoh hitungan untuk dua jenis website

Harga langganan diambil dari halaman penyedia pada 24 Desember 2026. Tarif Rp900.000 per hari kerja adalah angka contoh. Ganti dengan tarif di penawaran yang Anda terima.

| Pos per tahun | Website profil | Aplikasi web dengan database |
| --- | ---: | ---: |
| [Domain .id](https://www.rumahweb.com/domain-murah/) | Rp219.000 | Rp219.000 |
| [Hosting bersama](https://www.hostinger.com/id/tutorial/biaya-maintenance-website/), Rp35.900 per bulan | Rp430.800 | |
| [Server 2 vCPU, RAM 4 GB](https://www.biznetgio.com/product/neo-lite/), Rp209.000 per bulan | | Rp2.508.000 |
| Pemeriksaan rutin | 2 hari, Rp1.800.000 | 12 hari, Rp10.800.000 |
| Cadangan perbaikan | | 4 hari, Rp3.600.000 |
| Jumlah | Rp2.449.800 | Rp17.127.000 |

Rumusnya adalah langganan setahun + (hari rutin + hari cadangan) x tarif per hari. Untuk aplikasi web pada contoh ini, hasilnya sekitar Rp1.427.000 per bulan.

Perhatikan harga perpanjangan, bukan harga promo tahun pertama. Perhatikan juga akibat terlambat membayar. Pada daftar harga Rumahweb, perpanjangan .com Rp225.000, sedangkan biaya *restore* untuk memulihkan domain yang sudah lewat masa tenggang Rp2.000.000. Untuk .id, angkanya Rp219.000 dan Rp1.000.000.

## Pekerjaan yang seharusnya ada di dalamnya

### Pembaruan perangkat lunak

Setiap website berjalan di atas perangkat lunak yang punya masa dukungan. Setelah masa itu habis, celah keamanan baru tidak lagi ditambal. Untuk WordPress, [hanya rilis utama terakhir](https://wordpress.org/documentation/article/supported-versions/) yang resmi didukung. Pembaruan sebaiknya dicoba di salinan situs dulu, karena plugin atau modul lama bisa berhenti bekerja.

### Cadangan dan uji pemulihan

Cadangan baru terbukti berguna setelah pernah dipulihkan. Minta pengelola memulihkan cadangan ke tempat terpisah setidaknya dua kali setahun, lalu cocokkan jumlah datanya. Untuk aplikasi pesanan, misalnya, bandingkan jumlah pesanan tanggal kemarin di sistem asli dan di hasil pemulihan.

### Pemantauan dan perbaikan

Sepakati siapa yang tahu lebih dulu ketika website mati. Kalau jawabannya pelanggan, pemantauan belum berjalan. Perbaikan yang dimaksud di sini adalah mengembalikan fungsi yang sebelumnya bekerja.

### Yang biasanya dihitung terpisah

Fitur baru, desain ulang, penulisan artikel, dan iklan termasuk pekerjaan lain. Permintaan kecil seperti mengganti nomor telepon perlu diatur jatahnya, misalnya dua jam per bulan. Tanpa batas tertulis, kedua pihak akan berbeda pendapat tentang arti “perubahan kecil”.

## Tenggat teknis yang perlu masuk kalender 2027

Beberapa tanggal sudah diumumkan. Tanyakan kepada pengelola mana yang berlaku untuk website Anda.

| Tanggal | Yang terjadi | Pertanyaan untuk pengelola |
| --- | --- | --- |
| 31 Desember 2026 | [Dukungan keamanan PHP 8.2 berakhir](https://www.php.net/supported-versions.php) | Kita memakai PHP versi berapa? |
| 10 Februari 2027 | [Let's Encrypt](https://letsencrypt.org/2025/12/02/from-90-to-45) memendekkan sertifikat bawaannya dari 90 menjadi 64 hari | Apakah perpanjangan sertifikat otomatis? |
| 30 April 2027 | [Node.js 22 mencapai akhir dukungan](https://github.com/nodejs/Release#release-schedule) | Apakah aplikasi kita memakai Node.js 22? |
| 31 Desember 2027 | Dukungan keamanan PHP 8.3 berakhir | Kapan pindah ke versi berikutnya? |

Sertifikat perlu perhatian khusus. Let's Encrypt akan memendekkannya lagi menjadi 45 hari pada 16 Februari 2028, dan menulis bahwa jadwal perpanjangan tetap setiap 60 hari tidak akan cukup. Pengelola yang masih memasang sertifikat dengan tangan akan mengulang pekerjaan itu makin sering.

Anda bisa memeriksa tanggal kedaluwarsa sertifikat sendiri dari Terminal di Mac atau Linux.

```bash
DOMAIN=megalogic.id
echo | openssl s_client -servername "$DOMAIN" -connect "$DOMAIN:443" 2>/dev/null \
  | openssl x509 -noout -enddate
```

Saat dijalankan pada 24 Desember 2026, hasilnya `notAfter=Feb 21 03:17:19 2027 GMT`. Ganti isi `DOMAIN` dengan alamat Anda. Kalau tanggalnya kurang dari dua minggu lagi, tanyakan apakah perpanjangannya sudah dijadwalkan.

## Isi kontrak maintenance yang bisa diperiksa

Kalimat “maintenance bulanan” tidak cukup untuk menilai apakah tagihan sesuai. Tulis waktu tanggap menurut akibatnya bagi pekerjaan. Angka berikut contoh untuk dibahas.

| Kejadian | Mulai ditangani | Contoh |
| --- | --- | --- |
| Layanan berhenti | 1 jam, termasuk akhir pekan | Pelanggan tidak bisa masuk atau memesan |
| Sebagian fungsi rusak | 4 jam kerja | Laporan gagal diunduh, pesanan tetap masuk |
| Gangguan ringan | 2 hari kerja | Teks salah atau tampilan bergeser |

Bedakan waktu mulai ditangani dari waktu selesai. Vendor dapat menjanjikan yang pertama. Untuk yang kedua, minta kabar berkala sampai masalahnya beres.

Cantumkan pula siapa pemegang akun domain, server, dan tempat penyimpanan cadangan. Akun atas nama usaha Anda memudahkan perpindahan bila kerja samanya berakhir. Contoh pasalnya tersedia di [surat perjanjian pembuatan aplikasi](/blog/contoh-surat-perjanjian-pembuatan-aplikasi).

## Laporan bulanan yang layak diminta

Laporan satu halaman sudah cukup bila menjawab lima pertanyaan berikut.

1. Apa saja yang diperbarui, dari versi berapa ke versi berapa?
2. Kapan cadangan terakhir dibuat, dan kapan terakhir diuji?
3. Berapa lama website tidak bisa diakses bulan ini, dan apa sebabnya?
4. Kapan domain dan sertifikat berakhir?
5. Berapa jam kerja yang terpakai dari jatah?

Coba lihat laporan tiga bulan berturut-turut. Bila isinya selalu “semua aman” tanpa versi dan tanggal, minta bukti untuk nomor satu dan dua. Permintaan itu wajar dan bisa dijawab dalam beberapa menit oleh pengelola yang memang mengerjakannya.

## Kapan biaya maintenance perlu ditinjau ulang?

Tinjau ulang saat biaya setahun mendekati harga membuat ulang bagian yang bermasalah, atau saat perangkat lunaknya tidak bisa lagi diperbarui. Catat jam perbaikan per fitur selama enam bulan. Kalau sebagian besar jam habis di satu fitur, memperbaiki rancangan fitur itu bisa lebih murah daripada menambalnya setiap bulan.

Untuk website profil yang isinya jarang berubah, baca [komponen biaya website company profile](/blog/biaya-pembuatan-website-company-profile). Jika website Anda sudah menjadi tempat staf mengolah data, lihat [jasa pembuatan aplikasi web](/solusi/aplikasi-web), lalu bawa laporan perawatan terakhir ke [konsultasi dengan Megalogic](/pricing).
