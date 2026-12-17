---
draft: false
title: "Satu Formulir, Dua Kontak di CRM. Kenapa?"
description: "Telusuri kiriman ganda dari formulir website ke CRM. Bedakan pengiriman ulang, koreksi isian, dan permintaan baru dari pelanggan lama."
date: "2026-12-17"
keyword: "integrasi website dengan CRM"
cover_query: "colleagues laptop documents"
author: "Tim Megalogic"
category: "Integrasi"
tags: ["CRM", "integrasi", "data"]
solution: "integrasi-api-dan-sistem"
cover: https://images.unsplash.com/photo-1758876203026-99a024dc43b9?crop=entropy
cover_alt: "Dua rekan kerja memeriksa dokumen di depan laptop"
cover_author: "Vitaly Gariev"
cover_author_url: https://unsplash.com/@silverkblack?utm_source=megalogic&utm_medium=referral
cover_source_url: https://unsplash.com/photos/two-colleagues-collaborating-on-a-laptop-in-an-office-1zHJk06hAqw?utm_source=megalogic&utm_medium=referral
---

Jika satu isian formulir menghasilkan dua kontak di CRM, bandingkan riwayat pengiriman dari website dengan catatan yang dibuat di CRM. Cari tahu apakah website mengirim permintaan yang sama dua kali atau apakah dua jalur berbeda sama-sama membuat kontak. Sebelum menggabungkan catatan, periksa apakah pelanggan memang mengajukan dua kebutuhan terpisah.

Dalam integrasi website dengan CRM, ada tiga hal yang sering tercampur. Seseorang bisa menjadi satu kontak, memiliki beberapa permintaan penawaran, dan menerima beberapa balasan dari tim penjualan. Kalau setiap balasan atau pengiriman ulang dianggap pelanggan baru, dua staf bisa menghubungi orang yang sama untuk membahas hal yang sama.

Mari coba melacak satu kejadian dengan contoh usaha penyewaan ruang rapat. Semua kode dan kejadian berikut bersifat rekaan. Anda bisa memakai contoh ini untuk menguji rancangan bersama tim penjualan tanpa membuka data pelanggan.

## Mulai dari dua catatan di meja penjualan

Pagi hari, dua staf masing-masing menerima tugas untuk menghubungi pelanggan yang ingin menyewa ruang pelatihan. Keduanya melihat nama perusahaan, tanggal acara, dan kebutuhan proyektor yang sama. Tugas pertama dibuat beberapa saat sebelum tugas kedua.

Minta kedua staf membuka catatan asal tugas masing-masing. Periksa apakah keduanya melihat kode kontak yang sama. Anda mungkin menemukan salah satu dari tiga keadaan berikut.

- **Dua tugas mengarah ke satu permintaan.** Periksa bagaimana pekerjaan dibagikan kepada staf. Dua aturan pembagian tugas mungkin berjalan untuk permintaan yang sama.
- **Dua permintaan mengarah ke satu kontak.** Cari tahu apakah pelanggan mengisi formulir lagi, mengoreksi rincian acara, atau sedang menanyakan ruang untuk acara kedua.
- **Dua kontak memuat rincian yang serupa.** Periksa apakah ada lebih dari satu proses yang bisa membuat kontak, termasuk pekerjaan manual petugas.

Perbedaan ini menentukan siapa yang perlu diajak menelusuri masalah. Mengubah cara formulir dikirim mungkin tidak membantu jika catatan pelanggan sebenarnya sudah benar dan tugas ganda baru muncul saat pembagian pekerjaan.

## Gambar perjalanan satu formulir di atas kertas

Buat empat kolom dengan judul waktu, tindakan, kode permintaan, dan hasil yang terlihat. Mulai dari saat pengunjung menekan tombol sampai staf membuka tugas. Berikut contoh urutan yang bisa Anda peragakan.

1. Pengunjung memilih paket pelatihan dan mengirim formulir. Website menyimpan permintaan dengan kode R-17.
2. Website meneruskan R-17 ke CRM. CRM menyimpan permintaan itu dan membuat catatan kontak K-08.
3. Website belum menerima kabar bahwa penyimpanan berhasil. Di daftar pengiriman, R-17 masih terlihat menunggu jawaban.
4. Petugas mencoba mengirim ulang R-17. Kali ini CRM membuat kontak K-09 dan penjualan menerima tugas kedua.

Dalam contoh ini, langkah ketiga adalah titik penting. Website belum mengetahui hasilnya, sedangkan CRM sudah menyimpan catatan pertama. Tanyakan kepada tim pengembang apa yang bisa diperiksa sebelum petugas mencoba lagi. Bisakah petugas mencari R-17 di aplikasi tujuan? Apakah hasil pencarian menampilkan kode kontak yang sudah terbentuk?

Jika tampilan petugas hanya memuat keterangan “Gagal”, mintalah contoh keadaan yang menghasilkan label tersebut. Ada perbedaan tindakan antara isian yang ditolak karena kode paket salah dan kiriman yang belum mendapat jawaban. Tulis petunjuk yang sesuai untuk masing-masing keadaan.

## Tentukan kapan permintaan lama boleh dipakai kembali

Gunakan kode R-17 untuk setiap usaha mengirim ulang isian yang sama. Saat merancang [integrasi website dengan CRM](/solusi/integrasi-api-dan-sistem), periksa bersama penyedia apakah sistem tujuan dapat mengenali kode dari website dan mengembalikan catatan sebelumnya saat menerima kode yang sama. Kemampuan ini perlu dicocokkan dengan dokumentasi dan akses yang tersedia pada sistem Anda.

Sekarang ubah ceritanya. Pelanggan yang sama kembali ke situs untuk memesan ruang wawancara pada minggu berikutnya. Ia memakai alamat email yang sama. Tim tetap perlu menerima permintaan kedua karena tujuan dan tanggalnya berbeda.

Dalam rancangan ini, beri permintaan baru kode R-18. Petugas dapat mengaitkannya dengan kontak yang sudah ada setelah memeriksa kecocokannya. Pada layar kontak, tampilkan kedua kebutuhan beserta jadwal masing-masing agar staf tidak menimpa penawaran pelatihan dengan rincian wawancara.

Coba pula kasus ketika beberapa orang menggunakan satu alamat email bagian pengadaan. Apakah perusahaan ingin menyimpan satu catatan organisasi dengan beberapa penanggung jawab? Tanyakan bagaimana staf membedakan mereka sebelum menetapkan alamat email sebagai satu-satunya acuan penggabungan.

## Bagaimana menangani koreksi dari pelanggan?

Bayangkan pengunjung mengirim pesan bahwa peserta pelatihan bertambah dan ia membutuhkan ruangan lebih besar. Ia menyebut kode R-17. Staf harus bisa mengetahui penawaran mana yang perlu diperbarui tanpa mengubah permintaan wawancara R-18.

Tentukan bagian yang boleh diubah oleh staf penjualan, bagian yang harus diperiksa pengelola ruangan, dan siapa yang akan memberi kabar kepada pelanggan. Jika perubahan kapasitas membutuhkan penawaran ulang, simpan keterangan bahwa versi sebelumnya sudah diganti. Coba buka catatan itu dari akun uji staf lain untuk melihat apakah ia masih mungkin mengirim versi lama.

Saat menguji pencarian, ketik sebagian nama perusahaan lalu coba kode permintaan lengkap. Panduan [merancang fitur pencarian di aplikasi lembaga](/blog/merancang-pencarian-aplikasi-lembaga) memberi contoh latihan dengan nama yang mirip dan nomor rujukan yang berbeda. Gunakan pendekatan serupa untuk melihat apakah staf dapat menemukan acara yang dimaksud dalam satu percakapan telepon.

## Periksa hasil akhir dari sisi petugas

Siapkan lingkungan uji dengan kontak rekaan dan matikan pengiriman pesan ke pelanggan sungguhan. Jalankan tiga percobaan tadi secara berurutan. Setelah setiap langkah, minta petugas membaca kembali apa yang perlu ia kerjakan.

- Setelah R-17 dikirim ulang, hanya ada satu permintaan pelatihan yang perlu ditangani.
- Setelah R-18 masuk, kedua acara bisa dibuka secara terpisah dari catatan pelanggan yang sesuai.
- Setelah jumlah peserta pelatihan berubah, rincian wawancara tetap sama. Staf tahu siapa yang perlu memeriksa kapasitas ruang dan membalas koreksi tersebut.

Periksa juga antrean tugas ketika petugas berganti giliran. Kalau staf sore melihat dua pekerjaan untuk R-17, tanyakan apakah keduanya memang diperlukan. Memeriksa ketersediaan ruangan dan mengirim penawaran bisa menjadi dua pekerjaan yang sah, asalkan tanggung jawabnya jelas.

Untuk [konsultasi proyek Megalogic](/pricing), bawa diagram empat kolom, hasil yang diharapkan pada setiap percobaan, serta dokumentasi antarmuka sistem yang boleh dibagikan. Cukup gunakan contoh rekaan tanpa kata sandi atau kunci akses. Tim bisa mulai dari langkah pertama ketika jumlah catatan menyimpang, lalu menyepakati cara menguji perbaikannya bersama petugas yang menerima pekerjaan.
