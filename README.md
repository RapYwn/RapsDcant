# RapsDcant — Butik Parfum Mewah Edisi Manga

Situs web etalase e-commerce parfum mewah **RapsDcant** dengan estetika **Manga & Komik Editorial**, sistem animasi dan transisi halus bertema anime, serta antarmuka 100% berbahasa Indonesia.

## Tentang Proyek
Proyek portofolio ini dirancang sebagai butik parfum digital yang memadukan ketegasan visual komik monokrom dengan pengalaman belanja interaktif modern tanpa *framework* eksternal. Seluruh ilustrasi, tipografi, efek suara komik, hingga transisi perpindahan halaman disusun agar konsisten dalam satu tema manga-anime.

## Fitur Utama
- **Estetika Manga & Komik Editorial**: Panel bergaris tinta tegas (`#0A0A0A`) di atas kertas `#FFFFFF` / `#FAFAFA`, aksen merah marun (`#B91C1C`), pola *halftone screentone*, garis kecepatan radial (*shuchu-sen*), balon ledakan dialog bergerigi, pembatas bab trapesium, dan ilustrasi botol parfum monokrom.
- **Animasi & Transisi Tema Anime**:
  - **Tirai Pembuka & Penutup Diagonal (`RAPDCANT`)**: Dua bilah diagonal dengan garis tepi merah-putih yang menyatu dan bergerak serempak saat masuk ke situs maupun berpindah halaman.
  - **Koreografi Hero & Scroll Reveal**: Kemunculan bertahap ilustrasi botol, efek suara komik (`WUSSSH!`, `SSSHHH!`, `KILAU!`, `DUGGG...`), kotak narasi *ink-wipe*, tebasan filter diagonal, kilatan *hover* kartu, dialog *cut-in*, dan lencana dampak `+1!` (mendukung `prefers-reduced-motion`).
- **Katalog Parfum Interaktif**: Pencarian langsung, filter kategori (`SEMUA`, `TERLARIS`, `UNISEKS`, `FEMININ`, `PARFUM`, `FAVORIT`), pratinjau cepat detail aroma (*Atas / Tengah / Dasar*), daftar favorit dan keranjang belanja persisten di `localStorage`, harga Rupiah, serta data cadangan bawaan (`FALLBACK_PRODUCTS`).
- **Halaman Kontak & Konsultasi**: Halaman `contact.html` dengan direktori butik dan formulir konsultasi aroma pribadi yang terhubung dengan animasi transisi yang sama.

## Teknologi yang Digunakan
- **HTML5** semantik & aksesibel (`aria-modal`, `role="dialog"`, navigasi keyboard)
- **CSS3** (*Custom Properties*, *Clip-Path*, *Grid*, *Keyframes*, *GPU `translate3d`*)
- **JavaScript Murni (Vanilla JS)** tanpa dependensi atau proses *build*
- **JSON** (`products.json` & `brand.json`) dan **SVG** kustom

## Struktur Direktori
```text
RapsDcant/
├── index.html                 # Halaman utama etalase & katalog parfum
├── contact.html               # Halaman kontak butik & konsultasi pribadi
├── README.md                  # Dokumentasi proyek
├── .gitignore                 # Daftar file yang diabaikan Git
├── css/
│   ├── style.css              # Sistem desain manga & transisi anime utama
│   └── reveal-animations.css  # Animasi reveal panel, pembatas, dan kartu
├── js/
│   ├── main.js                # Logika katalog, pencarian, keranjang, favorit & transisi
│   └── reveal-animations.js   # Observer kemunculan elemen saat scroll
├── data/
│   ├── products.json          # Data 6 parfum (deskripsi, aroma, harga IDR)
│   └── brand.json             # Identitas merek, kontak, dan info pengiriman
└── images/                    # Ilustrasi botol parfum monokrom bergaya manga
```

## Cara Menjalankan di Localhost
Karena katalog memuat data produk dari `data/products.json` melalui `fetch()`, jalankan proyek melalui server HTTP lokal:

```bash
git clone https://github.com/RapYwn/RapsDcant.git
cd RapsDcant
npx serve .
```

Lalu buka **`http://localhost:3000`** di peramban Anda (atau gunakan ekstensi **Live Server** di VS Code).
