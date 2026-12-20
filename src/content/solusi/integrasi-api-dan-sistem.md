---
order: 7
title: Jasa Integrasi Sistem untuk CRM dan CMS
label: Integrasi sistem
description: Bahas integrasi website dengan CRM atau CMS Anda. Siapkan contoh alur data dan dokumentasi API agar Megalogic bisa memeriksa pilihan sambungannya.
intro: Megalogic bisa membantu tim penjualan dan pengelola konten mengintegrasikan aplikasi web dengan CRM atau CMS yang sudah mereka gunakan.
project: travensMobile
evidence: Dalam proyek Travens Mobile di portofolio Megalogic, layar masuk menampilkan pilihan akun Google dan Facebook. Gambar ini memberi contoh titik pertemuan dua layanan di sisi pengguna. Untuk kebutuhan CRM dan CMS, lihat cakupan integrasi Megalogic.
source:
  label: Lihat cakupan integrasi di beranda Megalogic
  url: https://megalogic.id/#features
preparation: Siapkan nama dan versi sistem, dokumentasi antarmuka yang tersedia, serta contoh data rekaan sebelum dan sesudah dipindahkan. Hilangkan kredensial dan data pelanggan dari materi konsultasi.
faq:
  - question: Apakah setiap CRM atau CMS bisa dihubungkan melalui API?
    answer: Kemungkinannya bergantung pada fungsi yang dibuka penyedia dan izin yang dimiliki perusahaan. Minta penyedia menjelaskan apakah data yang diperlukan dapat dibaca atau diperbarui lewat API pada paket yang Anda gunakan.
  - question: Bagaimana jika staf memperbarui data yang sama di dua aplikasi?
    answer: Tentukan aplikasi acuan untuk setiap kolom. Misalnya, tim pemasaran dapat mengelola judul penawaran di CMS, sedangkan staf penjualan mengelola status calon pelanggan di CRM.
  - question: Apakah perlu menyertakan akses ke sistem saat konsultasi awal?
    answer: Mulailah dengan dokumentasi publik dan data contoh. Tunjukkan langkah yang dilakukan staf serta hasil yang diharapkan. Kebutuhan akses untuk pengujian dapat dibahas setelah ruang lingkupnya jelas.
  - question: Bagaimana cara menguji pengiriman yang gagal?
    answer: Siapkan skenario ketika aplikasi tujuan belum menjawab. Sepakati tanda yang dilihat petugas, cara memeriksa apakah data sudah masuk, dan langkah mengirim ulang tanpa membuat catatan ganda.
---

Jika Anda mencari CRM siap pakai, bukan proyek integrasi, lihat [Omniflow-CRM](https://omniflow.id/id/modules/xrm).

## Saat permintaan dari situs masih disalin ke CRM

Seorang calon pembeli mengisi formulir setelah membaca halaman penawaran. Petugas lalu membuka email, mencari judul penawaran yang dimaksud, dan menyalin isian ke catatan penjualan. Jika judul di situs berubah, petugas bisa kesulitan menemukan penawaran yang dilihat calon pembeli kemarin.

Mulailah pembahasan integrasi sistem dari satu permintaan seperti itu. Tandai kolom yang dimasukkan pengunjung, keterangan yang berasal dari sistem pengelolaan konten (CMS), dan keputusan yang hanya boleh diisi staf di sistem pengelolaan hubungan pelanggan (CRM).

## Pilihan yang perlu diperiksa sebelum menyambungkan sistem

- **Pemetaan kolom.** Cocokkan kode penawaran di website dengan data yang dikenali aplikasi tujuan. Periksa apa yang terjadi jika pengunjung melewatkan isian opsional.
- **Arah perubahan.** Putuskan apakah website cukup mengirim permintaan atau perlu membaca kembali status penanganannya.
- **Cara bertukar data.** Jika tersedia antarmuka pemrograman aplikasi (API), periksa dokumentasi, batas pemakaian, dan izin yang diperlukan bersama penyedia sistem.
- **Penanganan pengecualian.** Tentukan di mana staf dapat melihat kiriman yang tertunda dan kapan mereka perlu menghubungi pengelola aplikasi.

Bandingkan hasil uji dengan catatan yang biasa dibuat petugas secara manual. Gunakan juga contoh calon pembeli lama yang menanyakan produk baru agar tim bisa menentukan kapan perlu menambahkan permintaan ke kontak yang sudah ada.
