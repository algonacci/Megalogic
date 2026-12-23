---
draft: false
title: "Perbedaan Website, Web App, dan PWA"
description: "Website untuk dibaca, web app untuk mengolah data, PWA bisa dipasang di ponsel. Bandingkan batasnya di Android dan iPhone sebelum memilih."
date: "2026-12-24"
keyword: "perbedaan website dan web app"
cover_query: "laptop and phone on desk"
author: "Tim Megalogic"
category: "Website"
tags: ["website", "web app", "PWA"]
solution: "aplikasi-web"
cover: https://images.unsplash.com/photo-1552572748-cb23c32145e6?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHwzfHxsYXB0b3AlMjBhbmQlMjBwaG9uZSUyMG9uJTIwZGVza3xlbnwxfDB8fHwxNzk4MDUxNTcyfDA&ixlib=rb-4.1.0
cover_alt: "Laptop dan ponsel dengan ikon aplikasi berdampingan di meja"
cover_author: "Tech Style Club"
cover_author_url: https://unsplash.com/@tech_style_club?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

Perbedaan website dan web app ada pada pekerjaan yang dilakukan pengunjung. Website dibuka untuk membaca informasi, sedangkan web app dipakai untuk memasukkan dan mengolah data. PWA (progressive web app) adalah web app yang bisa dipasang di layar utama ponsel dan dapat dirancang agar tetap terbuka saat koneksi terputus. Ketiganya berjalan di browser, jadi pilihannya bergantung pada siapa yang memakai dan di mana ia bekerja.

Ambil contoh usaha katering harian. Halaman berisi menu, area pengiriman, dan nomor telepon adalah website. Ketika pelanggan bisa masuk, memilih menu minggu depan, dan melihat tagihannya, halaman itu sudah menjadi web app. Ketika kurir memasangnya di ponsel dan tetap bisa membuka daftar alamat di parkiran bawah tanah, usaha itu memakai kemampuan PWA.

## Tabel perbandingan

| | Website | Web app | PWA |
| --- | --- | --- | --- |
| Kegunaan utama | Memberi informasi | Mengolah data | Mengolah data, sering dibuka dari ponsel |
| Perlu login | Jarang | Umumnya ya | Umumnya ya |
| Ikon di layar utama | Bisa ditambahkan | Bisa ditambahkan | Dirancang untuk dipasang |
| Dipakai tanpa koneksi | Tidak | Umumnya tidak | Bisa, bila dibuat untuk itu |
| Contoh | Profil perusahaan | Katalog dengan penyaring, sistem pesanan | Daftar tugas kurir, catatan kunjungan |

Batasnya tidak kaku. Satu alamat dapat berisi halaman publik untuk calon pelanggan dan bagian web app untuk yang sudah terdaftar. Yang perlu ditentukan adalah bagian mana yang harus dikerjakan sekarang.

## Apa yang membuat web app menjadi PWA?

Menurut [MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/What_is_a_progressive_web_app), PWA dibangun dengan teknologi web biasa tetapi memberi pengalaman seperti aplikasi yang dibuat untuk satu sistem operasi. Ada dua bagian yang perlu Anda kenal ketika berbicara dengan pengembang.

Bagian pertama adalah manifest, yaitu berkas berisi nama, ikon, dan cara aplikasi dibuka. Browser berbasis Chromium seperti Chrome dan Samsung Internet [mensyaratkan beberapa isian](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) di dalamnya, termasuk ikon 192 dan 512 piksel. Situsnya juga harus memakai HTTPS.

Bagian kedua adalah service worker, program kecil yang bekerja di belakang halaman. Bagian ini yang menyimpan halaman untuk dibuka tanpa koneksi. MDN menyebutnya tidak wajib untuk pemasangan. Karena itu, aplikasi yang sudah bisa dipasang belum tentu bisa dipakai tanpa sinyal, dan kemampuan luring harus diminta secara khusus.

## Batas PWA di Android dan iPhone

Perilaku PWA berbeda di tiap ponsel. Bahas perbedaan ini sebelum menjanjikan fitur kepada pengguna.

- Di Android, Chrome pada ponsel dengan layanan Google dan Samsung Internet pada ponsel Samsung [memasang PWA sebagai aplikasi](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable) yang muncul di daftar aplikasi. Browser lain umumnya hanya membuat pintasan.
- Di iPhone, notifikasi baru bisa dikirim setelah pengguna [menambahkan web app ke layar utama](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/) dan memberi izin. Kemampuan ini ada sejak iOS 16.4.
- Mulai iOS 26, [setiap situs yang ditambahkan ke layar utama](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/) terbuka sebagai web app secara bawaan. Pengguna tetap harus menambahkannya sendiri lewat menu.
- Data yang disimpan di ponsel [bisa dihapus sistem](https://webkit.org/blog/14403/updates-to-storage-policy/), antara lain ketika penyimpanan menipis atau situs lama tidak dibuka. Catatan penting harus segera dikirim ke server.

PWA juga bisa masuk ke Google Play lewat [Trusted Web Activity](https://developer.android.com/develop/ui/views/layout/webapps/trusted-web-activities), yaitu aplikasi Android yang membuka situs Anda satu layar penuh. Untuk App Store, Apple [meminta aplikasi melampaui situs yang dikemas ulang](https://developer.apple.com/app-store/review/guidelines/). Jika kehadiran di kedua toko menjadi syarat, periksa dulu [biaya dan aturan upload aplikasi](/blog/biaya-upload-aplikasi-ke-play-store-dan-app-store).

## Pilih dengan empat pertanyaan

Jawab berurutan dan berhenti di jawaban pertama yang cocok.

1. Apakah pengunjung hanya membaca lalu menghubungi Anda? Website sudah cukup.
2. Apakah aplikasi harus terus bekerja di latar belakang, memakai perangkat keras tertentu, atau wajib ditemukan di App Store? Bahas aplikasi mobile.
3. Apakah pekerjaan dilakukan di lapangan, berulang setiap hari, dan sesekali kehilangan sinyal? Bahas PWA beserta kebutuhan luringnya.
4. Apakah pekerjaan dilakukan di meja dengan koneksi stabil? Pilih web app yang tampilannya mengikuti lebar layar, supaya sesekali bisa dibuka dari ponsel.

Pada contoh katering, pemilik mungkin berhenti di nomor satu untuk halaman menu, nomor tiga untuk kurir, dan nomor empat untuk staf dapur. Ia tidak perlu membuat semuanya sekaligus. Web app untuk staf dapat dibuat lebih dulu, lalu kemampuan luring ditambahkan pada layar kurir setelah alurnya terbukti dipakai.

Jawaban nomor dua perlu diuji dengan tugas nyata. [Kamera](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) dan [lokasi](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API), misalnya, juga dapat diakses dari browser dengan izin pengguna. Minta pengembang memperagakan tugas Anda di ponsel yang dipakai tim sebelum memutuskan bahwa web tidak sanggup.

## Uji sepuluh menit di ponsel

Bila seseorang menawarkan PWA, minta tautan contoh dan coba langkah berikut di satu ponsel Android dan satu iPhone.

1. Buka tautannya, lalu pilih menu pasang atau tambahkan ke layar utama.
2. Tutup browser dan buka aplikasinya dari ikon. Catat apakah bilah alamat masih terlihat.
3. Buka satu daftar dan satu rincian data.
4. Aktifkan mode pesawat, tutup aplikasi, lalu buka lagi. Catat layar mana yang masih bisa dibaca.
5. Isi satu formulir selagi luring dan tekan simpan. Perhatikan apakah aplikasi memberi tahu bahwa data belum terkirim.
6. Matikan mode pesawat. Periksa dari perangkat lain apakah data masuk tepat satu kali.

Langkah kelima dan keenam membedakan PWA yang hanya punya ikon dari yang siap dipakai bekerja. Tulis hasil yang Anda harapkan untuk keduanya di [dokumen PRD](/blog/contoh-prd-aplikasi) agar masuk ke perkiraan biaya.

## Pengaruhnya ke biaya

Pekerjaan bertambah di setiap tingkat. Website memerlukan isi dan rancangan halaman. Web app menambah database, hak akses, dan pengujian. PWA dengan mode luring menambah penyimpanan di ponsel, pengiriman ulang, dan aturan ketika dua orang mengubah data yang sama.

Minta penawaran yang memisahkan ketiganya. Dengan begitu, Anda bisa membeli web app sekarang dan menunda mode luring sampai kebutuhannya jelas. [Contoh rincian biaya aplikasi](/blog/contoh-rincian-biaya-pembuatan-aplikasi-android) menunjukkan cara menghitung dampak satu fitur yang ditunda.

Megalogic mengerjakan [aplikasi web berbasis database](/solusi/aplikasi-web) dan [aplikasi mobile](/solusi/aplikasi-mobile-android). Untuk website company profile, Megalogic mengarahkan kebutuhan Anda ke [Bizzagi](https://bizzagi.com/). Bila masih ragu di antara dua pilihan, siapkan jawaban empat pertanyaan di atas lalu [hubungi tim Megalogic](/contact).
