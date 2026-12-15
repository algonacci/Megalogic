---
draft: false
title: "Merancang Fitur Pencarian di Aplikasi Lembaga"
description: "Siapkan contoh nama serupa, nomor sertifikat, dan pencarian tanpa hasil untuk menguji aplikasi layanan informasi lembaga bersama petugas."
date: "2026-12-15"
keyword: "fitur pencarian aplikasi lembaga"
cover_query: "supermarket shopper reading product label"
author: "Tim Megalogic"
category: "Desain aplikasi"
tags: ["direktori", "layanan publik"]
solution: "aplikasi-sertifikasi-dan-layanan-publik"
cover: https://images.unsplash.com/photo-1553531889-56cc480ac5cb?ixid=M3wyNzE0OTV8MHwxfHNlYXJjaHwxfHxzdXBlcm1hcmtldCUyMHNob3BwZXIlMjByZWFkaW5nJTIwcHJvZHVjdCUyMGxhYmVsfGVufDF8MHx8fDE3OTczNTI0NjB8MA&ixlib=rb-4.1.0
cover_alt: "Pengunjung toko memeriksa kemasan produk di rak sambil membawa keranjang belanja"
cover_author: "Boxed Water Is Better"
cover_author_url: https://unsplash.com/@boxedwater?utm_source=omniflow_content_hub&utm_medium=referral
cover_source_url: https://unsplash.com?utm_source=omniflow_content_hub&utm_medium=referral
---

Untuk merancang fitur pencarian aplikasi lembaga, siapkan contoh kata yang diketik masyarakat, catatan resmi yang seharusnya ditemukan, dan penjelasan yang perlu muncul ketika pencarian belum berhasil. Pasangkan setiap contoh dengan jawaban petugas layanan. Anda bisa memakai pasangan itu untuk menilai rancangan sejak masih berupa sketsa hingga aplikasi bisa dicoba di ponsel.

Salah satu rujukannya adalah [tampilan aplikasi LPPOM MUI di portofolio Megalogic](/portfolio/lppom-mui.png). Pada layar pencarian produk halal, pengguna bisa memakai nama produk, nama produsen, atau nomor sertifikat. LPPOM juga pernah menjelaskan penggunaan aplikasi Android untuk mencari informasi produk dalam [artikel untuk konsumen](https://halalmui.org/cek-titik-kritis-halal-camilan-lebaran-2/).

Bagaimana jika orang hanya ingat sebagian nama? Untuk menyiapkan kebutuhan direktori Anda sendiri, gunakan latihan berikut dengan data rekaan. Seluruh pilihan perilaku pencarian dalam latihan ini perlu diuji bersama petugas yang mengelola informasi.

## Tulis pertanyaan persis seperti yang diterima petugas

Seorang pembeli menunjukkan foto kemasan kepada petugas. “Saya mencari biskuit pandan yang bungkusnya hijau. Yang muncul di ponsel kok rasa kelapa?” Petugas meminta pembeli melihat tulisan kecil di sisi kemasan dan membacakan nama produsennya.

Catat kata yang dipakai pembeli sebelum petugas membantunya. Di kolom sebelahnya, tulis kata yang dipakai petugas untuk menemukan entri yang sesuai. Terakhir, salin bagian hasil pencarian yang membuat petugas yakin bahwa ia sedang melihat varian yang benar.

Ada perbedaan penting antara kata yang membantu orang memulai pencarian dan informasi yang membuatnya yakin akan hasilnya. Warna kemasan membantu pembeli menceritakan pengalamannya. Namun, jika direktori tidak mencatat warna, tim perlu memilih petunjuk lain yang bisa ditemukan pengguna pada produk di tangannya.

Coba jadikan saran petugas sebagai teks bantuan di dekat kotak pencarian. Misalnya, “Masukkan nama produsen yang tertulis di bagian belakang kemasan.” Berikan sketsa itu kepada orang yang belum mengikuti diskusi. Perhatikan bagian kemasan yang ia baca terlebih dahulu.

## Buat pasangan hasil yang mudah tertukar

Siapkan dua contoh entri dengan nama produsen yang sama. Gunakan nama utama produk yang cukup panjang dan letakkan keterangan varian di bagian akhir. Cetak halaman hasil pencarian selebar layar ponsel.

Jika kedua judul terpotong setelah nama merek, pengguna harus membuka setiap hasil hanya untuk menemukan rasa yang ia cari. Coba tempatkan varian di baris terpisah atau izinkan nama lengkap turun ke baris berikutnya. Periksa apakah nama produsen masih mudah ditemukan setelah susunannya berubah.

Sekarang balik keadaannya. Buat entri dengan nama produk hampir sama dan produsen yang berbeda. Minta peserta menunjuk catatan yang sesuai dengan kemasan. Dengarkan bagian hasil yang ia baca keras-keras sebelum memilih. Keterangan yang ia cari berulang kali layak dipertahankan pada daftar awal.

Saat mengevaluasi pilihan tampilan, gunakan juga panduan [UI dan UX untuk aplikasi mobile](/blog/ui-ux-design-kunci-sukses-aplikasi-mobile). Cobalah dengan ukuran huruf yang diperbesar. Setelah pengguna membuka detail lalu kembali ke daftar, periksa apakah ia bisa melanjutkan dari posisi terakhir tanpa mengetik ulang pencarian.

## Uji satu nomor dalam beberapa bentuk

Ambil contoh nomor sertifikat rekaan yang memuat angka nol di awal dan tanda pemisah di tengah. Tulis nomor itu pada kertas, salin ke pesan singkat, lalu tempelkan dari pesan ke kolom pencarian. Periksa karakter apa yang berubah dalam perjalanan tersebut.

Ajak pengelola direktori menetapkan aturan pencocokan. Bolehkah spasi tambahan diabaikan? Apakah tanda pemisah merupakan bagian resmi nomor? Apa arti angka nol di awal? Tunjukkan setiap bentuk kepada petugas yang biasa memeriksa nomor secara manual sebelum meminta pengembang mengubah cara pencarian bekerja.

Tambahkan satu nomor lain yang hanya berbeda pada karakter terakhir. Jika aplikasi menawarkan hasil yang mendekati, minta pengguna menjelaskan apakah ia menganggap nomor itu cocok sepenuhnya. Untuk beberapa direktori, pengelola mungkin memilih agar pencarian berdasarkan nomor hanya menampilkan kecocokan persis.

Tuliskan keputusan untuk kolom nomor secara terpisah dari aturan pencarian nama. Kesalahan satu huruf dalam nama produk mungkin masih bisa dibantu dengan saran ejaan. Pada nomor yang merujuk ke entri berbeda, saran serupa bisa mengarahkan orang ke catatan yang keliru.

## Rancang pesan ketika entri belum terlihat

Ada beberapa alasan seseorang belum bisa membaca informasi yang ia butuhkan. Siapkan contoh pesan untuk setiap keadaan dan minta petugas mencoba langkah yang ditawarkan.

- Pencarian selesai tanpa kecocokan. Tampilkan kata yang dipakai dan berikan pilihan memeriksa ejaan atau mencoba nama produsen.
- Koneksi terputus sebelum jawaban diterima. Pertahankan isian dan sediakan cara mencoba lagi.
- Pengguna hanya mengisi sebagian nomor yang perlu ditulis lengkap. Tunjukkan contoh format yang diharapkan di dekat kolom tersebut.

Hasil kosong bisa mudah disalahartikan. Dalam sebuah uji, tanyakan kepada peserta apa yang ia simpulkan tentang produk setelah membaca pesan itu. Jika ia menyimpulkan sesuatu tentang status sertifikat padahal aplikasi baru saja kehilangan koneksi, revisi pesannya dan ulangi percobaan.

Pertimbangkan juga bantuan setelah pencarian. Pengguna yang menghubungi petugas bisa diminta menyebutkan kata yang ia ketik dan bagian yang belum jelas. Tentukan informasi apa yang benar-benar diperlukan agar petugas dapat mengulangi pencarian dengan aman.

Setelah menulis pesan, cobalah membacakannya tanpa memperlihatkan layar. Minta pendengar menjelaskan tindakan apa yang tersedia. Jika petunjuknya berbunyi “tekan tombol hijau”, seseorang yang mendengar petunjuk itu masih harus menebak fungsi tombol. Gunakan nama tindakan yang juga tertulis pada tombol, misalnya “Coba lagi” atau “Ubah kata pencarian”.

Lakukan percobaan serupa dengan petugas yang menjawab pertanyaan lewat telepon. Berikan hanya keterangan yang dapat dibacakan pengguna. Perhatikan apakah petugas bisa membedakan pencarian yang perlu diulang dari nomor yang perlu dikoreksi.

## Ikuti satu perubahan dari meja pengelola ke ponsel

Pilih satu entri rekaan lalu minta pengelola mengoreksi penulisan nama produk. Catat kapan koreksi disetujui dan kapan pengguna seharusnya dapat menemukannya. Periksa apakah nama lama masih muncul pada daftar, meskipun halaman detail sudah menampilkan ejaan baru.

Cobalah juga membuka kembali hasil yang sempat dilihat sebelum petugas melakukan koreksi. Jika aplikasi menyimpan salinan pada perangkat, tentukan bagaimana pengguna mengetahui kapan informasi itu diperbarui. Sepakati pihak yang perlu dihubungi saat perbedaan antara direktori utama dan aplikasi belum terselesaikan.

## Bahan yang dibawa saat konsultasi

Untuk membahas [jasa pembuatan aplikasi mobile untuk lembaga](/solusi/aplikasi-sertifikasi-dan-layanan-publik) dengan Megalogic, bawa beberapa pasangan pertanyaan dan jawaban, contoh tampilan daftar, serta catatan tentang asal data dan proses pembaruannya. Pakai entri yang boleh dibagikan atau susun contoh rekaan bersama pengelola.

Di halaman [pilihan konsultasi Megalogic](/pricing), Anda bisa melihat cakupan evaluasi proyek dan analisis kebutuhan. Gunakan waktu pertemuan untuk memperagakan satu pencarian yang mudah keliru. Minta seseorang menemukan varian pandan dari contoh kemasan tadi dan menjelaskan alasan pilihannya. Jika ia bisa menunjuk pembeda yang sama dengan petugas, tim punya dasar untuk mempertahankan susunan informasi itu pada rancangan berikutnya.
