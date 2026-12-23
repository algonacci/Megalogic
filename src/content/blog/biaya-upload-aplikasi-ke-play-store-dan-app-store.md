---
draft: false
title: "Biaya Upload Aplikasi ke Play Store dan App Store"
description: "Play Store US$25 sekali bayar, App Store US$99 per tahun. Periksa syarat akun, nomor D-U-N-S, uji 12 orang, dan contoh jadwal rilisnya."
date: "2026-12-24"
keyword: "biaya upload aplikasi ke play store"
cover_query: "hand holding smartphone apps"
author: "Tim Megalogic"
category: "Mobile"
tags: ["Play Store", "App Store", "rilis aplikasi"]
solution: "aplikasi-mobile-android"
cover: https://images.unsplash.com/photo-1677155699495-bca80823ba03?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHwzfHxoYW5kJTIwaG9sZGluZyUyMHNtYXJ0cGhvbmUlMjBhcHBzfGVufDF8MHx8fDE3OTgwNTE1NjZ8MA&ixlib=rb-4.1.0
cover_alt: "Dua tangan memegang ponsel dengan deretan ikon aplikasi"
cover_author: "Jotform"
cover_author_url: https://unsplash.com/@jotform?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

Biaya upload aplikasi ke Play Store adalah US$25, dibayar sekali saat membuat akun developer. Untuk App Store, Apple menagih US$99 per tahun. Keduanya adalah biaya akun, jadi satu akun dapat dipakai untuk menerbitkan lebih dari satu aplikasi. Tanggal rilis ikut ditentukan oleh syarat akunnya, yaitu nomor D-U-N-S untuk badan usaha atau pengujian 14 hari untuk akun pribadi baru di Google Play.

Ketentuan akun di bawah dibaca di halaman resmi Google dan Apple pada 24 Desember 2026.

## Perbandingan biaya dan syarat akun

| | Google Play | App Store |
| --- | --- | --- |
| Biaya akun | [US$25 sekali](https://support.google.com/googleplay/android-developer/answer/6112435?hl=id) | [US$99 per tahun](https://developer.apple.com/programs/enroll/) |
| Akun badan usaha | Nomor D-U-N-S | Nomor D-U-N-S dan status badan hukum |
| Akun perorangan | Uji tertutup 12 orang selama 14 hari | Nama resmi pemilik tampil sebagai penjual |
| Bila tidak diperpanjang | Tidak ada biaya tahunan akun | [Aplikasi tidak bisa diunduh lagi](https://developer.apple.com/help/account/membership/renewal/) |
| Syarat versi saat ini | [Menargetkan Android 16](https://support.google.com/googleplay/android-developer/answer/11926878?hl=id) | [Dibuat dengan Xcode 26 dan SDK iOS 26](https://developer.apple.com/support/upcoming-requirements/) |

Google meminta kartu kredit atau debit dan tidak menerima kartu prabayar. Biaya pendaftaran tidak dikembalikan bila identitas yang Anda kirim dinyatakan tidak valid. Harga dari Apple dapat berbeda menurut wilayah dan ditampilkan dalam mata uang setempat saat mendaftar.

Lembaga nirlaba, institusi pendidikan terakreditasi, dan instansi pemerintah dapat meminta [pembebasan biaya dari Apple](https://developer.apple.com/help/account/membership/fee-waivers/). Salah satu syaratnya, aplikasi tidak menjual barang atau jasa digital.

## Daftarkan akun atas nama usaha Anda

Buat akun dengan nama usaha, lalu undang pengembang sebagai anggota tim. Apple menulis alur ini dengan jelas untuk [pengembang yang disewa organisasi](https://developer.apple.com/help/account/membership/program-enrollment/): organisasi yang mendaftar, pengembang ditambahkan ke tim, dan nama organisasi yang tampil sebagai penjual. Dengan susunan itu, Anda tetap memegang aplikasi ketika berganti vendor.

Google menyarankan akun organisasi untuk kegiatan komersial, profesional, dan pemerintahan. Untuk beberapa jenis aplikasi, [akun organisasi diwajibkan](https://support.google.com/googleplay/android-developer/answer/13634885?hl=id), antara lain layanan keuangan, kesehatan, dan aplikasi pemerintah. Aplikasi yang dikembangkan vendor atas nama instansi pemerintah termasuk di dalamnya.

Akun organisasi memerlukan nomor D-U-N-S, yaitu nomor sembilan digit dari Dun & Bradstreet untuk mengenali badan usaha. Permohonannya gratis, dan Google mengingatkan agar waspada terhadap pihak yang memungut biaya besar untuk mengurusnya. Menurut [panduan akun Google Play](https://support.google.com/googleplay/android-developer/answer/13628312?hl=id), prosesnya bisa sampai 30 hari. Instansi pemerintah yang tidak memiliki nomor itu dapat meminta bantuan verifikasi lewat dukungan Google.

## Aturan 12 penguji untuk akun pribadi

Akun pribadi Google Play yang dibuat setelah 13 November 2023 harus menjalankan [pengujian tertutup](https://support.google.com/googleplay/android-developer/answer/14151465?hl=id) dengan minimal 12 penguji. Mereka harus tetap ikut serta selama 14 hari berturut-turut sebelum Anda mengajukan akses produksi.

Undang lebih dari 12 orang supaya hitungannya tidak jatuh di bawah batas ketika ada yang keluar. Pilih orang yang mirip dengan calon pengguna, lalu beri satu tugas yang jelas, misalnya membuat pesanan dan membatalkannya. Google akan menanyakan proses pengujian itu saat Anda mengajukan akses, jadi simpan catatan masukan dan perbaikannya.

## Berkas yang perlu siap sebelum hari rilis

Menurut [panduan aset Google Play](https://support.google.com/googleplay/android-developer/answer/9866151?hl=id), listingan memerlukan ikon 512 x 512 piksel, gambar fitur 1024 x 500 piksel, dan minimal dua screenshot. Di luar gambar, ada beberapa hal yang melibatkan orang di luar tim teknis.

- Kebijakan privasi di alamat web yang bisa dibuka siapa pun. Google [tidak menerima PDF](https://support.google.com/googleplay/android-developer/answer/9859455?hl=id), dan tautannya juga harus ada di dalam aplikasi.
- Cara menghapus akun, bila pengguna dapat membuat akun. Google meminta [jalur di dalam aplikasi dan tautan web](https://support.google.com/googleplay/android-developer/answer/13327111?hl=id), sedangkan Apple meminta penghapusan dari dalam aplikasi.
- Akun demo yang aktif untuk peninjau Apple bila aplikasi memakai login. Server harus menyala selama peninjauan.
- Penjelasan data yang dikumpulkan dan pihak yang menerimanya. Bagian ini perlu diisi oleh orang yang tahu alur datanya.

Apple juga dapat menolak aplikasi yang isinya hanya situs web yang dibungkus ulang. [Pedoman peninjauan nomor 4.2](https://developer.apple.com/app-store/review/guidelines/) meminta fitur dan tampilan yang melampaui itu.

Di Indonesia, periksa pula kewajiban pendaftaran penyelenggara sistem elektronik (PSE). [Permenkominfo Nomor 5 Tahun 2020](https://peraturan.bpk.go.id/Details/203049/permenkominfo-no-5-tahun-2020), yang telah diubah pada 2021, mewajibkan PSE lingkup privat mendaftar sebelum sistemnya dipakai pengguna. Cakupannya termasuk aplikasi untuk menawarkan barang atau jasa. Pengajuannya dilakukan lewat OSS.

Bila Anda berniat membagikan berkas APK tanpa toko aplikasi, ikuti juga [verifikasi developer Android](https://developer.android.com/developer-verification). Perlindungannya mulai berlaku di Indonesia pada 30 September 2026 untuk pemasangan dari toko yang ikut serta, dan akan diperluas ke seluruh dunia pada 2027.

## Contoh jadwal mundur dari tanggal rilis

Misalkan aplikasi ingin terbit pada Senin, 1 Maret 2027. Jadwal ini memakai batas waktu dari Google dan dua jeda perkiraan sendiri, yaitu tujuh hari untuk peninjauan dan tujuh hari untuk menyiapkan listingan.

| Mulai paling lambat | Pekerjaan | Berlaku untuk |
| --- | --- | --- |
| 2 Januari 2027 | Ajukan nomor D-U-N-S | Akun organisasi |
| 1 Februari 2027 | Siapkan listingan dan kebijakan privasi | Semua akun |
| 8 Februari 2027 | Mulai uji tertutup 14 hari | Akun pribadi baru |
| 22 Februari 2027 | Ajukan akses produksi atau kirim untuk ditinjau | Semua akun |
| 1 Maret 2027 | Terbit | Semua akun |

Ganti tanggal terakhir dengan target Anda, lalu hitung mundur. Untuk Apple, sediakan ruang tambahan: [nomor D-U-N-S](https://developer.apple.com/help/account/membership/D-U-N-S/) dapat memerlukan lima hari kerja, ditambah dua hari kerja sampai datanya diterima Apple. Bila aplikasi terkait dengan acara atau musim tertentu, ajukan versi pertama lebih awal dan tahan pengumumannya.

## Potongan penjualan bila Anda menjual produk digital

Biaya akun berbeda dari potongan transaksi. Google mengenakan [biaya layanan](https://support.google.com/googleplay/android-developer/answer/112622?hl=id) atas aplikasi berbayar dan produk dalam aplikasi yang dijual lewat sistem penagihannya. Di luar negara yang sudah memakai skema baru, tarifnya 15% untuk pendapatan US$1 juta pertama per tahun bagi developer yang terdaftar di tingkat itu, lalu 30% untuk kelebihannya. Apple punya [program usaha kecil](https://developer.apple.com/app-store/small-business-program/) dengan komisi 15% untuk developer dengan pendapatan sampai US$1 juta.

Masukkan potongan ini ke harga jual sejak awal. Langganan Rp50.000 dengan potongan 15% menyisakan Rp42.500 sebelum pajak dan biaya server.

## Langkah pertama minggu ini

Cek dulu apakah usaha Anda sudah memiliki nomor D-U-N-S, lalu tentukan satu orang di dalam perusahaan sebagai pemegang akun. Kedua hal itu bisa dikerjakan sebelum aplikasinya selesai.

Untuk menghitung biaya pembuatannya, lihat [contoh rincian biaya aplikasi Android](/blog/contoh-rincian-biaya-pembuatan-aplikasi-android). Jika aplikasinya masih berupa rencana, baca [solusi aplikasi mobile dan Android](/solusi/aplikasi-mobile-android) atau [hubungi tim Megalogic](/contact) untuk membahas platform yang perlu didahulukan.
