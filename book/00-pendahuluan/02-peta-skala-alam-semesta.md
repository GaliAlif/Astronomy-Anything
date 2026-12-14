---
title: "Bab 1 · Peta & Skala Alam Semesta"
part: "Pendahuluan"
chapter: "Bab 1"
level: "Dasar → Menengah"
readingTime: "20 menit"
prerequisites: "Bab 0 · Matematika pangkat & notasi ilmiah"
---

# Bab 1 · Peta & Skala Alam Semesta

Jika Matahari diperkecil hingga seukuran bola basket (diameter sekitar 24 cm), di manakah Bumi berada dan seberapa besar ukurannya? Banyak orang menebak Bumi seukuran kelereng yang berjarak satu atau dua meter. Kenyataannya, pada skala itu Bumi hanyalah **butiran debu berdiameter 2,2 milimeter** yang mengorbit **26 meter** jauhnya dari bola basket—dan bintang terdekat berikutnya (Proxima Centauri) masih berada sekitar **6.900 kilometer jauhnya**!

Otak manusia berevolusi untuk memahami jarak meter hingga ratusan kilometer. Begitu memasuki astronomi, jarak melonjak berpuluh-puluh orde besaran. Bab ini membantumu membangun "peta ukuran kosmos" sekaligus menguasai bahasa satuan dan estimasi orde besaran (*order-of-magnitude estimation*) yang menjadi senjata harian para astrofisikawan.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Mengurutkan hierarki struktur alam semesta dari planet hingga jaring kosmik (*cosmic web*).
2. Mengonversi dan memilih satuan jarak astronomi yang tepat: **Satuan Astronomi (AU)**, **Tahun Cahaya (ly)**, dan **Parsec (pc)**.
3. Menghitung waktu tempuh cahaya untuk membedakan jarak ruang dengan "melihat ke masa lalu" (*lookback time*).
4. Melakukan estimasi orde besaran (*back-of-the-envelope calculation*) untuk menguji kelogisan angka astronomis.

---

## 1. Alamat Kosmik Kita: Dari Bumi ke Jaring Kosmik

![Tangga Skala Logaritmik Alam Semesta](../assets/diagrams/skala-kosmik.svg)

Mari menelusuri "alamat kosmik" kita langkah demi langkah, setiap kalinya memperbesar sudut pandang sekitar ribuan hingga ratusan ribu kali:

1. **Sistem Bumi–Bulan**: Bumi berdiameter $12.742\text{ km}$. Bulan berjarak rata-rata $384.400\text{ km}$—cukup jauh sehingga ke-7 planet Tata Surya lainnya sebenarnya bisa dijejerkan berdampingan di antara Bumi dan Bulan!
2. **Tata Surya (*Solar System*)**: Berpusat di Matahari (diameter $\approx 1{,}39 \times 10^6\text{ km}$, sekitar 109 kali diameter Bumi). Delapan planet membentang hingga Neptunus pada jarak sekitar 30 kali jarak Bumi–Matahari, diikuti Sabuk Kuiper ($\sim 30$–$50\text{ AU}$) dan Awan Oort hingga puluhan ribu AU.
3. **Lingkungan Bintang Terdekat**: Bintang terdekat setelah Matahari, Proxima Centauri, berjarak $\approx 4{,}01 \times 10^{13}\text{ km}$. Jika seluruh Tata Surya hingga orbit Neptunus muat di atas sekeping koin berdiameter 2 cm, Proxima Centauri masih berjarak lebih dari 280 meter jauhnya. Ruang antarbintang amat sangat lengang.
4. **Galaksi Bima Sakti (*Milky Way*)**: Kumpulan $100$–$400$ miliar bintang, gas, debu, dan halo materi gelap dalam cakram berdiameter sekitar $100.000$ tahun cahaya ($\sim 30\text{ kpc}$). Matahari terletak di salah satu lengan spiral minor pada jarak sekitar $8{,}2\text{ kpc}$ dari pusat galaksi, membutuhkan sekitar $225$–$250$ juta tahun untuk menyelesaikan satu putaran penuh.
5. **Grup Lokal & Supergugus (*Local Group & Laniakea*)**: Bima Sakti dan Galaksi Andromeda (M31, berjarak sekitar $2{,}5\text{ juta ly}$) mendominasi Grup Lokal yang berisi puluhan galaksi. Grup-grup ini berkumpul membentuk Gugus Virgo hingga struktur supergugus yang saling terhubung dalam filamen raksasa bernama **jaring kosmik (*cosmic web*)**.
6. **Alam Semesta Teramati (*Observable Universe*)**: Bola horizon pengamatan yang berpusat di kita dengan radius sekitar $46{,}5\text{ miliar tahun cahaya}$ (diameter $\approx 93\text{ miliar ly}$). Mengapa radiusnya lebih besar dari usia alam semesta ($13{,}8\text{ miliar tahun}$)? Karena ruang itu sendiri mengembang selama cahaya menempuh perjalanan menuju Bumi (akan kita bedah lengkap di Bagian V!).

> [!WARNING] Miskonsepsi Umum: "Galaksi Penuh dengan Bintang yang Saling Berdesakan"
> Foto galaksi tampak seperti awan padat, padahal jarak antar bintang rata-rata jutaan kali lebih besar daripada diameter bintang itu sendiri. Ketika Galaksi Bima Sakti dan Andromeda bertabrakan sekitar 4,5 miliar tahun lagi, kemungkinan dua bintang saling bertumbukan secara langsung nyaris nol! Yang berinteraksi adalah gaya gravitasi kolektif dan awan gas antarbintang.

---

## 2. Tiga Satuan Jarak Utama dalam Astronomi

Memakai kilometer atau meter untuk mengukur jarak galaksi bagaikan mengukur jarak Jakarta–Surabaya dengan satuan mikrometer. Astronom memakai tiga satuan sesuai skalanya:

### A. Satuan Astronomi (Astronomical Unit, AU)
Digunakan untuk **skala Tata Surya dan sistem planet**. Secara historis didefinisikan sebagai jarak rata-rata Bumi–Matahari, dan sejak 2012 ditetapkan oleh IAU secara eksak sebesar:

$$1\text{ AU} = 1{,}495978707 \times 10^{11}\text{ m} \approx 1{,}50 \times 10^8\text{ km}$$

### B. Tahun Cahaya (Light-Year, ly)
**Tahun cahaya adalah satuan JARAK, bukan satuan waktu!** Satu tahun cahaya adalah jarak yang ditempuh cahaya di ruang hampa ($c = 2{,}99792458 \times 10^8\text{ m/s}$) selama satu tahun Julian ($365{,}25\text{ hari} = 3{,}15576 \times 10^7\text{ s}$):

$$1\text{ ly} = c \cdot (1\text{ tahun Julian}) \approx 9{,}4607 \times 10^{15}\text{ m} \approx 63.241\text{ AU}$$

Karena kecepatan cahaya terbatas, semakin jauh objek yang kita amati, semakin jauh pula kita **menengok ke masa lalu**. Cahaya Matahari memerlukan waktu sekitar $8\text{ menit } 19\text{ detik}$ untuk tiba di Bumi, sehingga kita selalu melihat Matahari sebagaimana keadaannya 8 menit yang lalu.

### C. Parsec (pc) — Satuan Favorit Astrofisikawan
Nama *parsec* berasal dari *parallax of one arcsecond* (akan diturunkan geometrinya secara penuh di [Bab 7](../02-cahaya-spektroskopi-dan-teleskop/08-magnitudo-warna-dan-jarak.md)). Satu parsec adalah jarak sebuah bintang yang memiliki sudut paralaks tahunan tepat $1\text{ detik busur}$ ($1'' = 1/3600\text{ derajat}$):

$$1\text{ pc} = \frac{1\text{ AU}}{\tan(1'')} \approx 206.265\text{ AU} \approx 3{,}0857 \times 10^{16}\text{ m} \approx 3{,}26156\text{ ly}$$

Untuk skala galaksi dan kosmologi, digunakan kelipatannya:
- **Kiloparsec ($\text{kpc}$)** $= 10^3\text{ pc}$ (skala galaksi; pusat Bima Sakti berjarak $\approx 8{,}2\text{ kpc}$).
- **Megaparsec ($\text{Mpc}$)** $= 10^6\text{ pc}$ (skala antar-galaksi; Andromeda $\approx 0{,}78\text{ Mpc}$, Gugus Virgo $\approx 16{,}5\text{ Mpc}$).
- **Gigaparsec ($\text{Gpc}$)** $= 10^9\text{ pc}$ (skala kosmologi dalam).

---

## 3. Sudut Kecil dan Seni Estimasi Orde Besaran

Langit tampak sebagai permukaan dua dimensi tempat kita mengukur posisi dalam **sudut**, bukan meter. Ingat konversi sudut astronomis:
- $1^\circ = 60'\text{ (menit busur / arcminute)}$
- $1' = 60''\text{ (detik busur / arcsecond)}$, sehingga $1^\circ = 3600''$.
- $1\text{ radian} = \frac{180^\circ}{\pi} \approx 57{,}2958^\circ \approx 206.264{,}8''$.

Untuk objek berdiameter linier $D$ pada jarak $d \gg D$, sudut tampak $\theta$ dalam radian memenuhi **aproksimasi sudut kecil** (*small-angle approximation*):

$$\theta_{\text{rad}} \approx \frac{D}{d} \quad \Longleftrightarrow \quad D \approx d \cdot \theta_{\text{rad}} = d \cdot \left(\frac{\theta''}{206.265}\right)$$

> [!TIP] Intuisi First-Principles: Mengapa Angka 206.265 Muncul di Mana-Mana?
> Baik pada definisi $1\text{ pc} = 206.265\text{ AU}$ maupun rumus ukuran sudut $\theta'' = 206.265 \,(D/d)$, angka $206.265$ bukanlah angka ajaib—itu semata-mata jumlah detik busur dalam 1 radian: $\frac{180}{\pi} \times 3600 \approx 206.264{,}8$.

### `[Jalur Lanjut]` Orde Besaran dan Analisis Skala
Dalam riset astrofisika, sebelum menjalankan simulasi komputer berjam-jam, ilmuwan selalu melakukan **estimasi orde besaran** (*order-of-magnitude / Fermi estimate*) dengan ketepatan pangkat sepuluh ($\sim 10^n$). Misalnya:
- Kerapatan energi rata-rata bintang atau massa galaksi dapat diperkirakan langsung lewat komposisi atom hidrogen ($m_H \approx 1{,}67 \times 10^{-27}\text{ kg}$).
- Dengan mengetahui massa Matahari ($M_\odot \approx 1{,}99 \times 10^{30}\text{ kg}$), jumlah proton di dalam Matahari kira-kira $N \approx M_\odot / m_H \approx 1{,}2 \times 10^{57}$ partikel!

---

## Contoh Terbimbing

### Contoh 1 · Mengonversi Jarak Bintang dan Waktu Tempuh Cahaya
Proxima Centauri berjarak $1{,}302\text{ pc}$ dari Matahari. Hitung jaraknya dalam: (a) tahun cahaya, (b) satuan astronomi, dan (c) berapa tahun waktu yang dibutuhkan pesawat ruang angkasa berkecepatan $17\text{ km/s}$ (kira-kira kecepatan wahana *Voyager 1*) untuk mencapainya.

**Strategi Fisis:**
Gunakan konversi eksak $1\text{ pc} = 3{,}26156\text{ ly} = 206.265\text{ AU} = 3{,}0857 \times 10^{16}\text{ m}$, lalu hitung waktu tempuh $t = d / v$.

**Perhitungan:**
1. Dalam tahun cahaya:
   $$d = 1{,}302\text{ pc} \times 3{,}26156\frac{\text{ly}}{\text{pc}} \approx 4{,}247\text{ ly}$$
2. Dalam AU:
   $$d = 1{,}302\text{ pc} \times 206.265\frac{\text{AU}}{\text{pc}} \approx 2{,}686 \times 10^5\text{ AU}$$
3. Waktu tempuh pada $v = 17\text{ km/s} = 1{,}7 \times 10^4\text{ m/s}$:
   $$d_{\text{meter}} = 1{,}302 \times 3{,}0857 \times 10^{16}\text{ m} \approx 4{,}018 \times 10^{16}\text{ m}$$
   $$t = \frac{4{,}018 \times 10^{16}\text{ m}}{1{,}7 \times 10^4\text{ m/s}} \approx 2{,}363 \times 10^{12}\text{ s}$$
   Karena $1\text{ tahun} \approx 3{,}156 \times 10^7\text{ s}$:
   $$t_{\text{tahun}} \approx \frac{2{,}363 \times 10^{12}}{3{,}156 \times 10^7} \approx 74.900\text{ tahun}$$

**Cek Kewajaran:** Jarak 4,25 tahun cahaya artinya cahaya butuh 4,25 tahun pada $300.000\text{ km/s}$. Wahana $17\text{ km/s}$ sekitar $17.600\times$ lebih lambat daripada cahaya, maka waktunya sekitar $4{,}25 \times 17.600 \approx 75.000\text{ tahun}$. Masuk akal!

### Contoh 2 · Mengapa Gerhana Matahari Total Bisa Terjadi? (Sudut Tampak)
Diameter Matahari $D_\odot \approx 1{,}392 \times 10^6\text{ km}$ pada jarak $1\text{ AU} \approx 1{,}496 \times 10^8\text{ km}$, sedangkan diameter Bulan $D_{\text{Bulan}} \approx 3.474\text{ km}$ pada jarak rata-rata $3{,}844 \times 10^5\text{ km}$. Bandingkan diameter sudut keduanya!

**Perhitungan:**
- Matahari:
  $$\theta_\odot = 206.265'' \times \frac{1{,}392 \times 10^6}{1{,}496 \times 10^8} \approx 1919'' \approx 32{,}0' \approx 0{,}53^\circ$$
- Bulan:
  $$\theta_{\text{Bulan}} = 206.265'' \times \frac{3.474}{3{,}844 \times 10^5} \approx 1864'' \approx 31{,}1' \approx 0{,}52^\circ$$

**Makna Fisis:** Kebetulan kosmik yang luar biasa! Matahari $400\times$ lebih besar dari Bulan, tetapi juga sekitar $389\times$ lebih jauh—sehingga ukuran sudut keduanya di langit nyaris sama ($\sim 0{,}5^\circ$). Karena orbit Bulan elips, saat Bulan dekat (*perigee*) ia sedikit lebih besar dari piringan Matahari (gerhana total), sedangkan saat jauh (*apogee*) terbentuk cincin cahaya (gerhana cincin).

---

## Cek Pemahaman (Active Recall)

1. Mengapa pernyataan *"Galaksi itu berjarak 10 juta tahun cahaya yang lalu"* kurang tepat secara fisika?
<details>
<summary>Lihat Pembahasan</summary>

Tahun cahaya mengukur **jarak** (ruang), bukan waktu. Yang benar: jarak galaksi itu adalah 10 juta tahun cahaya, sehingga cahaya yang kita terima sekarang dipancarkan oleh galaksi tersebut **10 juta tahun yang lalu**.

</details>

2. Gunakan ibu jari atau kelingkingmu yang direntangkan lurus ke depan (lebar sudut kelingking sekitar $1^\circ$). Kira-kira berapa kali diameter Bulan purnama bisa masuk ke lebar sudut kelingkingmu?
<details>
<summary>Lihat Pembahasan</summary>

Diameter sudut Bulan purnama hanya sekitar $0{,}5^\circ$ (setengah derajat). Jadi **dua buah Bulan purnama** berdampingan masih pas di balik lebar kelingking yang direntangkan penuh! Bulan tampak jauh lebih besar saat di dekat horizon semata-mata karena *Moon Illusion* (ilusi persepsi otak manusia), bukan karena ukuran sudutnya membesar.

</details>

---

## Latihan Mandiri

**1. (Level A · Konseptual)** Urutkan dari yang terkecil ke yang terbesar: `100.000 AU`, `1 pc`, `2 ly`, `1 Mpc`, `1.000.000 km`.
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

1. `1.000.000 km` ($\approx 0{,}0067\text{ AU}$)
2. `100.000 AU` ($\approx 1{,}58\text{ ly}$ karena $1\text{ ly} \approx 63.241\text{ AU}$)
3. `2 ly` ($\approx 126.482\text{ AU}$)
4. `1 pc` ($\approx 3{,}26\text{ ly}$)
5. `1 Mpc` ($= 10^6\text{ pc} \approx 3{,}26 \times 10^6\text{ ly}$)

</details>

**2. (Level B · Hitungan)** Pengamatan di teleskop menunjukkan sebuah kawah di Bulan berdiameter sudut $4{,}0''$ ketika jarak Bumi–Bulan tepat $384.400\text{ km}$. Berapa diameter fisik kawah tersebut dalam kilometer?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Gunakan rumus sudut kecil:
$$D = d \cdot \frac{\theta''}{206.265} = 384.400\text{ km} \times \frac{4{,}0}{206.265} \approx 7{,}45\text{ km}$$

</details>

**3. (Level C · Estimasi Fermi)** Perkirakan orde besaran jumlah atom hidrogen yang dikandung seluruh Galaksi Bima Sakti jika massa total materi biasa (baryonik) bintang dan gas di dalamnya kira-kira $10^{11}\,M_\odot$.
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Massa Matahari $M_\odot \approx 2 \times 10^{30}\text{ kg}$, sehingga massa baryonik Bima Sakti sekitar:
$$M_{\text{baryon}} \approx 10^{11} \times 2 \times 10^{30}\text{ kg} = 2 \times 10^{41}\text{ kg}$$
Dengan massa satu atom hidrogen $m_H \approx 1{,}67 \times 10^{-27}\text{ kg}$:
$$N_{\text{atom}} \approx \frac{2 \times 10^{41}}{1{,}67 \times 10^{-27}} \approx 1{,}2 \times 10^{68}\text{ atom}$$
Orde besarannya adalah sekitar **$10^{68}$ atom**.

</details>

---

## Rangkuman

- Alam semesta tersusun hierarkis dari sistem planet ($\text{AU}$), lingkungan bintang ($\text{ly}$ atau $\text{pc}$), galaksi ($\text{kpc}$), gugus galaksi ($\text{Mpc}$), hingga alam semesta teramati ($\text{Gpc}$).
- Satuan kunci: $1\text{ AU} \approx 1{,}50 \times 10^{11}\text{ m}$; $1\text{ ly} \approx 9{,}46 \times 10^{15}\text{ m}$; $1\text{ pc} \approx 3{,}26\text{ ly} \approx 206.265\text{ AU}$.
- Aproksimasi sudut kecil $\theta_{\text{rad}} \approx D/d$ menghubungkan ukuran fisik suatu objek dengan penampakannya di langit.

**Langkah berikutnya:** Sekarang kita siap berdiri di bawah langit malam yang nyata dan memetakan posisi bintang di atas kepala kita di [Bab 2 · Bola Langit & Tata Koordinat](../01-fondasi-langit-dan-orbit/03-bola-langit-dan-koordinat.md).
