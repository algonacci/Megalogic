---
draft: false
title: "Contoh PRD Aplikasi yang Bisa Disalin"
description: "Salin contoh PRD aplikasi peminjaman alat, lalu ganti isinya. Ada cara menulis kriteria selesai, batas versi pertama, dan uji sebelum dikirim."
date: "2026-12-24"
keyword: "contoh prd aplikasi"
cover_query: "team planning sticky notes whiteboard"
author: "Tim Megalogic"
category: "Perencanaan proyek"
tags: ["PRD", "dokumen kebutuhan", "SRS"]
solution: "aplikasi-web"
cover: https://images.unsplash.com/photo-1586936893354-362ad6ae47ba?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHw1fHx0ZWFtJTIwcGxhbm5pbmclMjBzdGlja3klMjBub3RlcyUyMHdoaXRlYm9hcmR8ZW58MXwwfHx8MTc5ODA1MTU2OHww&ixlib=rb-4.1.0
cover_alt: "Tim menempelkan catatan warna di lembar rancangan aplikasi"
cover_author: "UX Indonesia"
cover_author_url: https://unsplash.com/@uxindo?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

PRD (product requirements document) adalah dokumen yang menjelaskan masalah yang ingin diselesaikan, siapa penggunanya, apa yang harus bisa dilakukan aplikasi, dan apa yang sengaja belum dibuat. Contoh PRD aplikasi di bawah sudah terisi untuk peminjaman alat di koperasi tani. Salin, ganti isinya dengan pekerjaan Anda, lalu kirim ke calon pengembang sebagai dasar perkiraan harga.

Panjangnya sekitar dua halaman. Untuk aplikasi pertama, itu cukup asalkan setiap fitur punya kriteria selesai yang bisa diuji.

## Contoh PRD aplikasi peminjaman alat

Nama koperasi, angka, dan aturan di contoh ini rekaan. Formatnya Markdown, jadi dapat ditempel ke Google Docs, Notion, atau berkas `prd.md`.

```markdown
# PRD: Aplikasi Peminjaman Alat Koperasi

Versi: 1.0 | Tanggal: 24 Desember 2026
Pemutus akhir: Ketua unit alat

## 1. Masalah
Anggota memesan traktor dan pompa lewat telepon. Petugas mencatat di buku.
Bulan lalu ada 6 jadwal bentrok dari 90 peminjaman.

## 2. Tujuan versi pertama
- Jadwal bentrok turun dari 6 menjadi 0 per bulan.
- Petugas bisa menjawab "alat ini kosong kapan?" tanpa membuka buku.

## 3. Pengguna
| Peran   | Jumlah | Perangkat      | Tugas utama                  |
|---------|--------|----------------|------------------------------|
| Anggota | 200    | Ponsel Android | Melihat jadwal, memesan alat |
| Petugas | 3      | Laptop kantor  | Menyetujui, mencatat kembali |
| Ketua   | 1      | Ponsel         | Membaca rekap bulanan        |

## 4. Fitur dan kriteria selesai
F1. Anggota memesan alat
- Hanya tanggal kosong yang bisa dipilih.
- Dua anggota memilih tanggal yang sama: yang mengirim lebih dulu
  mendapat jadwal, yang lain melihat pesan dan tanggal kosong terdekat.

F2. Petugas menyetujui pesanan
- Pesanan baru muncul di daftar tanpa memuat ulang halaman.
- Penolakan wajib disertai alasan yang terbaca oleh anggota.

F3. Petugas mencatat pengembalian
- Kondisi alat dipilih: baik, perlu servis, rusak.
- Alat berstatus "rusak" tidak bisa dipesan sampai statusnya diubah.

F4. Ketua membaca rekap
- Rekap menampilkan jumlah pinjam per alat untuk bulan yang dipilih.
- Angkanya sama dengan jumlah baris di daftar peminjaman.

## 5. Tidak dibuat di versi pertama
Pembayaran, denda otomatis, pelacakan GPS, aplikasi iPhone.

## 6. Data
Nama, nomor telepon, dan nomor anggota. Data awal dari berkas Excel
milik petugas (200 baris). Tidak menyimpan foto KTP.

## 7. Batasan
Sinyal di gudang lemah. Petugas harus tetap bisa mencatat pengembalian
dan mengirimnya saat tersambung lagi.

## 8. Pertanyaan yang belum dijawab
| Pertanyaan                         | Pemutus | Batas waktu |
|------------------------------------|---------|-------------|
| Berapa hari paling lama meminjam?  | Ketua   | 8 Januari   |
| Boleh memesan untuk anggota lain?  | Petugas | 8 Januari   |
```

## Cara mengisi bagian yang paling menentukan

### Masalah dan tujuan

Tulis kejadian yang bisa dihitung. “Pencatatan masih manual” tidak memberi tahu pengembang apa yang harus membaik. “Enam jadwal bentrok dari 90 peminjaman” memberi titik awal, dan sebulan setelah aplikasi dipakai Anda bisa menghitungnya lagi. Kalau angkanya belum ada, catat kejadian selama dua minggu sebelum menulis PRD.

### Fitur

Awali dengan peran dan tindakannya, misalnya “petugas mencatat pengembalian”. Cara ini memaksa Anda memikirkan siapa yang memakai fitur itu. Fitur yang tidak punya pelaku, seperti “dashboard modern”, biasanya belum siap ditulis.

### Yang tidak dibuat

Bagian ini melindungi anggaran. Pengembang yang membaca “peminjaman alat” dapat menganggap denda dan pembayaran ikut dihitung. Panduan PRD dari [Atlassian](https://www.atlassian.com/agile/product-management/requirements) juga memasukkan daftar hal yang tidak dikerjakan, bersama asumsi dan pertanyaan terbuka.

### Data

Sebutkan data pribadi yang disimpan dan alasannya. [Undang-Undang Pelindungan Data Pribadi](https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022) membedakan data umum, seperti nama lengkap, dari data spesifik, seperti data kesehatan, biometrik, data anak, dan data keuangan pribadi. Bila fitur Anda berjalan tanpa data spesifik, jangan memintanya.

## Menulis kriteria selesai yang bisa diuji

Kriteria selesai adalah kalimat yang bisa dijawab “lulus” atau “gagal” oleh orang yang tidak ikut rapat. Hindari kata sifat yang ukurannya berbeda bagi tiap orang.

| Kalimat awal | Kalimat yang bisa diuji |
| --- | --- |
| Pencarian harus cepat | Hasil pencarian dari 5.000 data tampil dalam 2 detik di ponsel petugas |
| Laporan lengkap | Rekap memuat nama alat, jumlah pinjam, dan jumlah hari pakai per bulan |
| Mudah digunakan | Anggota baru menyelesaikan satu pesanan tanpa dibantu dalam 3 menit |
| Data aman | Anggota tidak bisa membuka pesanan anggota lain, termasuk lewat alamat halaman |

Tambahkan minimal satu keadaan gagal untuk setiap fitur. Di F1, keadaan gagalnya adalah dua orang memilih tanggal yang sama. Di F3, sinyal gudang yang lemah. Pertanyaan “apa yang terjadi kalau...” seperti ini memengaruhi jumlah hari kerja, sehingga lebih murah dibahas sebelum harga disepakati.

## Contoh isian untuk bidang lain

Susunan dokumennya sama untuk bidang lain. Yang berubah adalah masalah, fitur utama, dan keadaan gagalnya. Isi tabel ini juga rekaan.

| Bidang | Masalah yang dihitung | Fitur utama | Keadaan gagal |
| --- | --- | --- | --- |
| [Properti](/solusi/website-properti) | 15 calon pembeli sebulan bertanya soal unit yang sudah terjual | Status unit diubah agen dari ponsel | Dua agen mengubah unit yang sama |
| [Travel](/solusi/aplikasi-travel-dan-booking) | 4 rombongan kelebihan peserta dalam satu musim | Sisa kursi dihitung dari pesanan | Peserta batal setelah daftar dikirim |
| [Pemerintah daerah](/solusi/aplikasi-pemerintah-daerah) | Rekap usulan warga memerlukan tiga hari tiap bulan | Rekap per kecamatan | Usulan masuk tanpa alamat lengkap |

Ajak orang yang mengerjakan tugasnya setiap hari untuk mengisi kolom terakhir. Di koperasi pada contoh tadi, petugas gudang tahu bahwa alat sering kembali sore hari ketika kantor sudah tutup. Ketua unit mungkin tidak pernah melihat kejadian itu, padahal aturan pengembaliannya bergantung pada jawabannya.

## PRD, BRD, dan SRS: mana yang diperlukan?

Istilahnya sering dipakai bergantian. Pembedaan sederhana ini cukup untuk berbicara dengan pengembang.

| Dokumen | Pertanyaan yang dijawab | Umumnya ditulis oleh |
| --- | --- | --- |
| BRD | Mengapa usaha membutuhkan proyek ini? | Pemilik usaha atau manajemen |
| PRD | Apa yang harus bisa dilakukan pengguna? | Pemilik produk bersama tim |
| SRS | Bagaimana sistem harus berperilaku secara rinci? | Analis atau pengembang |

[Asana menjelaskan SRS](https://asana.com/id/resources/software-requirement-document-template), atau SKPL dalam istilah Indonesia, sebagai dokumen yang juga memuat performa, keamanan, dan antarmuka dengan sistem lain. Untuk meminta penawaran, mulai dari PRD. SRS dapat disusun bersama pengembang setelah lingkupnya disetujui, terutama bila aplikasi tersambung ke banyak sistem.

## Uji PRD sebelum dikirim

Berikan dokumennya kepada rekan yang belum pernah mendengar rencana ini. Beri waktu sepuluh menit untuk membaca, lalu tutup dokumennya dan tanyakan lima hal.

1. Siapa saja yang memakai aplikasi ini?
2. Pekerjaan apa yang pertama kali membaik?
3. Apa yang terjadi kalau dua orang memilih hal yang sama?
4. Fitur apa yang tidak dibuat di versi pertama?
5. Siapa yang memutuskan bila ada pertanyaan baru?

Jawaban yang salah menunjukkan bagian yang perlu ditulis ulang. Setelah lolos, beri nomor versi dan tanggal. Versi itulah yang dilampirkan ke [surat perjanjian pembuatan aplikasi](/blog/contoh-surat-perjanjian-pembuatan-aplikasi), dan perubahan berikutnya dicatat sebagai versi baru.

Jika PRD akan dipakai sebagai masukan untuk alat AI, periksa dulu isinya. Ganti nama pelanggan, nomor telepon, dan data internal dengan contoh rekaan.

## Bila Anda ingin dibantu menyusunnya

Isi dulu bagian masalah, pengguna, dan pertanyaan yang belum dijawab. Tiga bagian itu hanya bisa datang dari Anda. Megalogic memasukkan PRD ke dalam [konsultasi lewat panggilan video seharga Rp150.000](/pricing), bersama analisis proyek dan rencana kerja.

Untuk melihat jenis fitur yang bisa dibahas, buka [jasa pembuatan aplikasi web berbasis database](/solusi/aplikasi-web). Setelah PRD disepakati, hitung anggarannya dengan [contoh rincian biaya pembuatan aplikasi](/blog/contoh-rincian-biaya-pembuatan-aplikasi-android).
