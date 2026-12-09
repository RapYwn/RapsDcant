# RapsDcant — Butik Parfum Edisi Manga

Situs web etalase parfum mewah **RapsDcant** dengan gaya visual **Manga & Komik Editorial**, transisi interaktif bertema anime, serta antarmuka berbahasa Indonesia.

## Fitur Utama
- **Estetika Manga & Komik Editorial**: Panel bergaris tegas (`#0A0A0A`), aksen merah marun (`#B91C1C`), pola *halftone screentone*, garis kecepatan radial (*shuchu-sen*), balon dialog bergerigi, dan ilustrasi botol parfum monokrom.
- **Animasi & Transisi Tema Anime**: Tirai pembuka diagonal *eyecatch*, koreografi hero bertahap, tebasan filter koleksi, *ink-wipe scroll reveal*, kilatan hover kartu, serta dialog *cut-in* (mendukung `prefers-reduced-motion`).
- **Katalog Interaktif**: Pencarian langsung, filter kategori (`SEMUA`, `TERLARIS`, `UNISEKS`, `FEMININ`, `PARFUM`, `FAVORIT`), pratinjau cepat produk, serta keranjang belanja dan daftar favorit tersimpan di `localStorage`.
- **100% Bahasa Indonesia**: Seluruh navigasi, deskripsi aroma, harga Rupiah, formulir konsultasi, dan umpan balik interaksi menggunakan Bahasa Indonesia.

## Struktur Direktori
- `index.html` : Halaman utama etalase parfum dan katalog koleksi.
- `contact.html` : Halaman kontak butik dan formulir konsultasi pribadi.
- `css/` : Stylesheet desain utama (`style.css`) dan animasi panel (`reveal-animations.css`).
- `js/` : Logika keranjang, pencarian, filter (`main.js`), serta *observer* animasi (`reveal-animations.js`).
- `data/` : Data produk (`products.json`) dan identitas butik (`brand.json`).
- `images/` : Aset ilustrasi botol parfum monokrom bergaya manga.

## Cara Menjalankan di Localhost
Karena katalog memuat file JSON melalui `fetch("data/products.json")`, jalankan proyek melalui server HTTP lokal:

```bash
npx serve .
```

Lalu buka `http://localhost:3000` di peramban Anda.
