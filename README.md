# Portofolio Pribadi — Khoirun Adiazzafirah (X RPL)

Website portofolio multi-halaman untuk Project Sumatif Akhir Semester (SAS) Ganjil mata pelajaran **Pemrograman Perangkat Lunak dan Gim (PPLG)**, **SMK Krian 1 Sidoarjo**. Website ini menampilkan profil siswa, keahlian, galeri proyek terfilter, halaman sertifikat online, dan formulir kontak tervalidasi tanpa backend.

## Tautan Penting

- **Website Publik:** https://khoirunadiazzafirah-portofolio.vercel.app
- **Repositori GitHub:** https://github.com/rfrfrfrdafa-oss/Khoirunadiazzafirah-
- **Profil GitHub Pemilik:** https://github.com/zafirahadiaz-source
- **Profil LinkedIn:** https://www.linkedin.com/in/khoirun-adiazzafirah *(ganti dengan custom URL profil LinkedIn asli Anda)*

## Daftar Halaman (5 Halaman)

1. **`index.html` (Beranda)** — Bagian hero perkenalan dengan animasi ketik interaktif, tautan media sosial aman, tombol CTA, dan ringkasan navigasi ke seluruh halaman.
2. **`about.html` (Tentang Saya)** — Profil diri, informasi pendidikan (`SMK Krian 1 Sidoarjo — X RPL`), serta daftar keahlian teknis dan soft skill.
3. **`projects.html` (Proyek)** — Galeri 4 proyek (*Ketahanan Pangan*, *Operator Python*, *JavaScript Project*, dan *Website Portofolio Lanjutan*) dilengkapi filter kategori (`Semua`, `Web`, `Python`, `Soft Skill`) dan modal detail proyek.
4. **`certificates.html` (Sertifikat & Pencapaian)** — Daftar 3 slot sertifikat online terverifikasi (nama, penyelenggara, tanggal, ID kredensial, dan tautan verifikasi) serta rangkuman pencapaian kegiatan sekolah.
5. **`contact.html` (Kontak)** — Tautan kontak profesional yang aman serta formulir kontak dengan validasi sisi klien dan penghitung karakter.

## Fitur Utama

- **HTML Semantik & Aksesibilitas:** Menggunakan `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, skip-link untuk keyboard, urutan heading berjenjang (`h1` -> `h2` -> `h3`), serta teks alternatif (`alt`) pada semua gambar.
- **Mode Terang & Gelap (`localStorage`):** Pengalih tema pada header di semua halaman dengan skrip pra-render di `<head>` agar tidak berkedip saat berpindah halaman.
- **Tata Letak Responsif (`360px`–`1440px`):** Dibangun menggunakan CSS Variables, Flexbox, dan CSS Grid tanpa gulir samping, dilengkapi menu hamburger responsif.
- **Filter Proyek & Modal Interaktif:** Menyaring proyek secara dinamis dan menampilkan detail proyek di jendela dialog yang mendukung tombol `Escape`.
- **Validasi Formulir Sisi Klien:** Validasi per kolom untuk nama, format email, subjek, dan panjang pesan dengan pesan kesalahan jelas serta tanpa popup `alert()`.
- **SEO Dasar & Keamanan Privasi:** Dilengkapi `favicon.svg`, `<meta name="description">`, tag Open Graph (`og:*`), `rel="noopener noreferrer"` pada tautan eksternal, dan bebas dari paparan nomor telepon atau data pribadi sensitif.

## Struktur Berkas

```text
.
├── index.html                          # Halaman Beranda
├── about.html                          # Halaman Tentang Saya & Keahlian
├── projects.html                       # Halaman Galeri & Filter Proyek
├── certificates.html                   # Halaman Sertifikat & Pencapaian
├── contact.html                        # Halaman Kontak & Validasi Formulir
├── style.css                           # Stylesheet utama (variabel tema, layout, animasi)
├── script.js                           # Logika tema, filter proyek, modal, validasi form
├── favicon.svg                         # Ikon favicon SVG
├── project-portfolio.svg               # Ilustrasi proyek Website Portofolio Lanjutan
├── h1.jpg                              # Foto profil
├── p1.jpg                              # Foto proyek Ketahanan Pangan
├── p2.jpg                              # Gambar proyek Operator Python
├── java-coding-best-practices-1024x683.jpg # Gambar ilustrasi proyek JavaScript
└── README.md                           # Dokumentasi proyek
```

## Catatan Keputusan Desain

1. **Palet Warna & Kontras (`>= 4.5 : 1`):**
   - **Mode Gelap (Default):** Latar `#080808` / `#121212` dengan aksen pink lembut `#FFC0CB` dan teks `#FFFFFF` sehingga mudah dibaca dengan kontras tinggi.
   - **Mode Terang:** Latar `#FFFAFB` / `#FCEFF3` menggunakan aksen rose tua `#A81C54` dengan teks `#18181B` agar tetap mempertahankan identitas warna pink sambil memenuhi standar kontras WCAG AA (`>= 4.5:1`).
2. **Tipografi:** Menggunakan font **Poppins** untuk keterbacaan antarmuka modern di layar desktop maupun ponsel.
3. **Pengalaman Tanpa Gangguan (`prefers-reduced-motion`):** Animasi scroll-reveal, efek ketik, dan gambar melayang otomatis dimatikan bagi pengguna yang mengaktifkan pengurangan gerak pada sistem operasi.
4. **Kepatuhan Privasi:** Tautan nomor WhatsApp dan kolom nomor telepon dihapus dari website dan formulir kontak agar tidak mengekspos data pribadi sensitif.

## Lisensi & Sumber Aset

- **Font:** [Poppins](https://fonts.google.com/specimen/Poppins) melalui Google Fonts — berlisensi SIL Open Font License (OFL).
- **Ikon:** [Boxicons v2.1.4](https://boxicons.com/) — berlisensi MIT License.
- **Aset SVG (`favicon.svg`, `project-portfolio.svg`):** Dibuat lokal untuk proyek ini (bebas digunakan).
- **Foto & Gambar Proyek (`h1.jpg`, `p1.jpg`, `p2.jpg`, `java-coding-best-practices-1024x683.jpg`):** Dokumentasi tugas siswa dan aset proyek yang disertakan dalam repositori *(pastikan mencantumkan sumber gambar ilustrasi apabila diambil dari pihak ketiga)*.
