# Atlas Kosmos — Buku Teks Terbuka Astronomi & Astrofisika (Dasar hingga Lanjut)

> **Sebuah repositori yang dirancang untuk dibaca layaknya buku teks modern**: tersusun atas 21 bab progresif dalam format Markdown murni (nyaman dibaca langsung di GitHub maupun Obsidian) sekaligus dapat dibuka sebagai **Web Book Interaktif** dengan rendering matematika LaTeX (KaTeX), diagram vektor, dek *Active Recall*, dan 6 simulator fisika astronomi *real-time*.

---

## Mengapa Buku Ini Berbeda?

Sebagian besar catatan astronomi hanya memberi daftar fakta atau lembaran rumus. **Atlas Kosmos** disusun dengan dua fondasi sekaligus:
1. **Kedalaman Ilmu Astronomi Utuh**: Dari geometri bola langit dan hukum Kepler hingga struktur internal bintang, lubang hitam, materi gelap, dan kosmologi relativistik ΛCDM.
2. **Sains Cara Belajar Efektif (*Learning Science*)**: Setiap bab menerapkan prinsip *first-principles thinking*, peringatan *Miskonsepsi Umum*, *Contoh Terbimbing* dengan cek kewajaran angka, pertanyaan *Active Recall* & *Teknik Feynman* tersembunyi (`<details>`), latihan bertingkat (Level A, B, C), dan *Spaced Repetition*.

---

## Membuka Buku Ini

### 1. Membaca Langsung di GitHub / Obsidian
Seluruh naskah buku tersimpan rapi sebagai berkas Markdown standar di dalam folder [`book/`](./book/daftar-isi.md):
- Mulai membaca dari [**Bab 0 · Cara Belajar Astronomi yang Efektif**](./book/00-pendahuluan/01-cara-belajar-astronomi.md)
- Lihat [**Daftar Isi Lengkap (Bab 0–20 & Lampiran A–C)**](./book/daftar-isi.md)
- Referensi cepat [**Konstanta, Rumus Inti & Glosarium**](./book/06-lampiran-dan-referensi/23-konstanta-rumus-dan-glosarium.md)

### 2. Menjalankan Mode Web Book Interaktif (Dengan Simulasi & Pencarian)
Pastikan [Node.js](https://nodejs.org/) (v20+) terpasang di komputer Anda, lalu jalankan di terminal dari direktori akar repositori:

```bash
npm install
npm run dev
```

Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`) untuk menikmati tampilan buku lengkap dengan:
- Mode kertas terang (*Warm Observatory Paper*) & mode malam (*Deep Observatory Midnight*)
- Navigasi bab berurutan, bilah kemajuan membaca, serta pencarian isi buku lokal
- **6 Laboratorium Interaktif** (Orbit Kepler & Vis-Viva, Kurva Planck, Eksplorer Diagram H–R, Kurva Cahaya Transit Eksoplanet, Kurva Rotasi Materi Gelap, dan Simulator Ekspansi Friedmann) serta **Dek Flashcard Active Recall**

Untuk membangun versi situs statis siap deploy:

```bash
npm run build
npm run preview
```

Untuk memverifikasi integritas seluruh naskah, tautan, gambar SVG, LaTeX, dan perhitungan fisika:

```bash
npm run verify
```

---

## Struktur Repositori

```text
Astronomy Anything/
├── README.md                              # Halaman depan repositori
├── package.json                           # Engine Web Book (VitePress + KaTeX) & skrip verifikasi
├── scripts/
│   ├── verify-book.mjs                    # Pemeriksa struktur bab, tautan, SVG, & LaTeX
│   └── physics-verify.py                  # Verifikasi numerik perhitungan fisika seluruh contoh soal
└── book/                                  # Konten buku lengkap (Markdown standar + aset)
    ├── index.md                           # Sampul Web Book
    ├── daftar-isi.md                      # Daftar Isi Lengkap
    ├── 00-pendahuluan/                    # Bab 0 – Bab 1 (Cara Belajar & Skala Kosmos)
    ├── 01-fondasi-langit-dan-orbit/       # Bab 2 – Bab 5 (Bola Langit, Waktu, Orbit, Pasang Surut)
    ├── 02-cahaya-spektroskopi-dan-teleskop/ # Bab 6 – Bab 9 (Radiasi, Magnitudo, Spektroskopi, Teleskop)
    ├── 03-tata-surya-dan-eksoplanet/      # Bab 10 – Bab 12 (Planet, Benda Kecil, Eksoplanet)
    ├── 04-bintang-dan-astrofisika-nuklir/ # Bab 13 – Bab 16 (Diagram H-R, Fusi, Evolusi, Objek Kompak)
    ├── 05-galaksi-dan-kosmologi/          # Bab 17 – Bab 20 (ISM, Bima Sakti, AGN, Big Bang, ΛCDM)
    ├── 06-lampiran-dan-referensi/         # Lampiran A–C (Flashcard, Konstanta/Glosarium, Observasi)
    ├── labs/                              # Pusat Laboratorium Simulasi Interaktif
    ├── assets/diagrams/                   # 11 Diagram vektor SVG beresolusi tajam
    └── .vitepress/                        # Konfigurasi & komponen tema Web Book
```
