---
name: website-3d
description: Gunakan saat membuat website 3D di project ini (landing page produk atau makanan dengan Three.js, model dibuat lewat kode, animasi saat di-scroll), atau saat diminta meniru video referensi website 3D.
---

# Membuat website 3D

Contoh jadi di repo ini:
- `soda-3d/index.html` (CESS!): satu produk berputar, ganti varian warna, popup pesan.
- `kebab-3d/index.html` (BARA Kebab): lapisan terurai lalu tergulung saat di-scroll.

Satu folder, satu `index.html`, tanpa build. Baca contoh yang paling mirip sebelum menulis yang baru.

## 1. Pelajari referensi
- Ambil beberapa cuplikan video lewat `<canvas>` (seek lalu `drawImage`), susun jadi satu gambar. Jaga tiap panggilan JavaScript di bawah 45 detik.
- Catat: warna, tipografi, susunan, dan apa yang bergerak saat scroll.
- Tiru gerak dan susunannya, pakai merek sendiri. Merek, menu, dan harga contoh harus disebut fiktif.

## 2. Bangun
- Three.js dari jsDelivr lewat `await import()` di dalam `try`. Sediakan tampilan cadangan bila WebGL atau CDN gagal.
- Kilap butuh environment (`PMREMGenerator` + `RoomEnvironment`) dan `ACESFilmicToneMapping`.
- Tekstur digambar di canvas, dipakai juga sebagai `bumpMap`.
- Bentuk tanpa file model: `LatheGeometry` (tutup, roti), `CylinderGeometry` (badan kaleng), `InstancedMesh` (embun, wijen, gelembung, bara), `TubeGeometry` (saus), bidang yang titiknya dipindah (selada, tortilla tergulung).
- Gambar kartu menu dirender dari model yang sama (`preserveDrawingBuffer:true` lalu `toDataURL`).
- Scroll: bagian tinggi berisi panel `position:sticky`, progres 0..1, tiap babak dengan `smoothstep`.
- Hormati `prefers-reduced-motion`. Hentikan render saat panel tidak terlihat.

## 3. Jebakan yang sudah ditemui
- Model menimpa judul: periksa layar pertama di 1440, 1280, dan 390px.
- Panel warna samping di desktop menutupi teks di HP: sembunyikan atau ubah posisinya.
- Navigasi berteks terang tidak terbaca di bagian terang: beri latar setelah lewat hero.
- `margin:auto` di dalam flex kolom membuat blok melayang di tengah.
- Elemen miring atau diperbesar membuat halaman bergeser: `html{overflow-x:clip}`.
- Teks label yang terlalu lebar terpotong di lengkungan kaleng.

## 4. Uji
- Server lokal: `python -m http.server <port> --bind 127.0.0.1`. Pastikan portnya kosong. Matikan hanya server yang kamu nyalakan.
- Chrome headless perlu `--use-angle=swiftshader --enable-unsafe-swiftshader`. Render lambat, jadi aktifkan `prefers-reduced-motion` dan bagi tangkapan layar jadi beberapa kelompok kecil.
- Lihat sendiri screenshot tiap babak di desktop dan HP. Cek tombol, popup, total harga, link WhatsApp, dan lebar dokumen.

## 5. Publikasi (hanya bila diminta)
1. Gambar kartu 960x600 ke `assets/shots/<folder>.jpg`.
2. Di `index.html`: tambah `<article class="work">` paling depan, entri di `PROJECTS`, dan naikkan angka "NN prototype" (dua tempat).
3. Commit, push ke `main`, lalu cek halaman GitHub Pages.

## Batas yang perlu disampaikan
Model buatan kode terlihat seperti ilustrasi, bukan foto. Untuk tampilan realistis perlu file model 3D atau rangkaian foto produk. Kelancaran di HP sungguhan tidak bisa dipastikan dari uji headless.
