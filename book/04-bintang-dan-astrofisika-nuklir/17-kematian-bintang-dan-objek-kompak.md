---
title: "Bab 16 · Kematian Bintang & Objek Kompak"
part: "Bagian IV · Bintang & Astrofisika Nuklir"
chapter: "Bab 16"
level: "Menengah → Lanjut"
readingTime: "28 menit"
prerequisites: "Bab 14 & Bab 15 · Mekanika kuantum dasar"
---

# Bab 16 · Kematian Bintang & Objek Kompak

Ketika bahan bakar nuklir padam dan bintang tidak lagi mampu memproduksi panas untuk melawan gravitasinya sendiri, apa yang tersisa? Jawabannya tergantung hampir sepenuhnya pada satu parameter tunggal: **massa**. Di ujung kehidupan bintang, alam semesta menghadirkan tiga "bangkai bintang" paling ekstrem yang dikenal fisika—**Katai Putih**, **Bintang Neutron**, dan **Lubang Hitam**—di mana satu sendok teh materinya berbobot jutaan hingga miliaran ton, atau bahkan gravitasi merobek struktur ruang-waktu itu sendiri.

Bab ini membedah pertarungan terakhir antara **gravitasi** melawan **tekanan degenerasi kuantum**, menjelaskan dua jenis supernova yang sama sekali berbeda, cara kerja pulsar yang berdetak lebih presisi dari jam atom, hingga fisika lubang hitam Schwarzschild dan radiasi Hawking.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menjelaskan asal **tekanan degenerasi elektron** dari Prinsip Larangan Pauli dan sifat aneh Katai Putih ($R \propto M^{-1/3}$).
2. Memahami **Batas Chandrasekhar ($1{,}44\,M_\odot$)** dan perbedaan mekanisme **Supernova Tipe Ia** vs **Supernova Keruntuhan Inti (Tipe II/Ib/Ic)**.
3. Menjelaskan pembentukan **Bintang Neutron & Pulsar** (kekekalan momentum sudut, medan magnet, *lighthouse model*) serta **kilonova**.
4. Menghitung **Radius Schwarzschild** lubang hitam ($R_s = 2GM/c^2$), memahami dilatasi waktu gravitasi, dan konsep dasar **Radiasi Hawking** (`[Jalur Lanjut]`).

---

## 1. Katai Putih & Batas Chandrasekhar ($1{,}44\,M_\odot$)

Setelah bintang bermassa $< 8\,M_\odot$ meniup selubungnya menjadi nebula planet, tersisa inti karbon-oksigen seberat $\sim 0{,}5\text{–}1{,}2\,M_\odot$ yang dimampatkan hingga seukuran Bumi ($R \sim 6.000\text{ km}$, kerapatan $\rho \sim 10^9\text{ kg/m}^3$—satu sendok tehnya seberat beberapa ton!).

Karena tidak ada fusi dan suhu perlahan mendingin, gaya apa yang menahan katai putih agar tidak terus runtuh? Jawabannya bukan panas, melainkan **Tekanan Degenerasi Elektron**—efek murni mekanika kuantum! Menurut **Prinsip Larangan Pauli**, tidak ada dua elektron (fermion) identik yang boleh menempati keadaan kuantum (posisi dan momentum) yang sama persis. Ketika elektron dipaksa berhimpitan, ketidakpastian posisi ($\Delta x$) mengecil drastis sehingga menurut Prinsip Ketidakpastian Heisenberg ($\Delta x\,\Delta p \ge \hbar/2$), elektron terpaksa bergerak dengan momentum tinggi, menciptakan tekanan luar raksasa yang **sama sekali tidak bergantung pada suhu**!

### Sifat Aneh Katai Putih & Batas Akhirnya
Dari persamaan keadaan gas degenerasi non-relativistik ($P \propto \rho^{5/3}$) dalam kesetimbangan hidrostatik ($P \propto GM^2 / R^4$), substitusi $\rho \propto M / R^3$ memberikan hubungan mengejutkan:

$$\frac{M^2}{R^4} \propto \left(\frac{M}{R^3}\right)^{5/3} = \frac{M^{5/3}}{R^5} \implies R \propto M^{-1/3}$$

**Semakin masif sebuah katai putih, semakin KECIL ukurannya!** Menambah massa justru memeras elektron semakin rapat hingga kecepatannya mendekati kecepatan cahaya ($c$). Pada tahun 1930 (saat baru berusia 19 tahun di atas kapal menuju Inggris!), **Subrahmanyan Chandrasekhar** menghitung bahwa ketika elektron menjadi ultra-relativistik ($P \propto \rho^{4/3}$), tekanan kuantum tak lagi sanggup mengalahkan gravitasi yang tumbuh lebih cepat! Batas massa maksimum katai putih ini adalah **Batas Chandrasekhar**:

$$M_{\text{Ch}} \approx 1{,}44\,M_\odot$$

---

## 2. Dua Jalan Menuju Ledakan Supernova

Meskipun sama-sama menerangi seluruh galaksi induknya selama berminggu-minggu, terdapat dua mekanisme supernova yang sepenuhnya berbeda:

1. **Supernova Termonuklir (Tipe Ia)**: Terjadi pada **sistem biner** yang berisi satu katai putih $\text{C–O}$. Katai putih menyedot materi dari bintang pasangannya (atau bergabung dengan katai putih lain) hingga massanya mendekati **$1{,}44\,M_\odot$**. Tekanan dan suhu di pusat memicu fusi karbon eksplosif tak terkendali yang meledakkan **seluruh katai putih tanpa sisa**! Karena meledak pada massa seragam ($\sim 1{,}44\,M_\odot$), kecerlangan puncak Supernova Tipe Ia hampir selalu sama—menjadikannya **"lilin standar"** terhebat untuk mengukur jarak antar-galaksi hingga ke ujung kosmos!
2. **Supernova Keruntuhan Inti (Tipe II, Ib, Ic)**: Akhir hidup **bintang tunggal masif ($M_{\text{awal}} > 8\,M_\odot$)**. Ketika inti besi ($^{56}\text{Fe}$) melebihi Batas Chandrasekhar, dalam sepersekian detik elektron terdorong menembus proton melalui peluruhan beta terbalik ($p + e^- \to n + \nu_e$) dan inti besi runtuh bebas dengan kecepatan seperempat kecepatan cahaya! Ketika kerapatan menyentuh kerapatan inti atom ($\sim 4 \times 10^{17}\text{ kg/m}^3$), inti neutron memantul keras (*core bounce*) dan **badai neutrino raksasa** (membawa 99% energi ledakan!) menghempaskan lapisan luar bintang ke luar angkasa—meninggalkan **Bintang Neutron** atau **Lubang Hitam**.

---

## 3. Bintang Neutron, Pulsar & Kilonova

Jika massa inti runtuh berada di antara $1{,}4\,M_\odot$ hingga sekitar $\sim 2{,}1\text{–}2{,}3\,M_\odot$ (**Batas Tolman–Oppenheimer–Volkoff / TOV**), tekanan degenerasi neutron dan gaya nuklir kuat berhasil menghentikan keruntuhan. Lahirlah **Bintang Neutron**: massa $1{,}5\,M_\odot$ dimampatkan ke dalam bola berdiameter hanya **~20–24 km** (seukuran satu kota!).

Dua hukum kekekalan membuat bintang neutron menjadi objek paling ekstrem di alam semesta:
1. **Kekekalan Momentum Sudut ($I \omega = \text{konstan}$)**: Jika inti bintang berjari-jari $7 \times 10^5\text{ km}$ menyusut menjadi $10\text{ km}$ (mengecil $70.000\times$), laju putarannya melonjak drastis menjadi **puluhan hingga ratusan putaran per detik** (seperti penari es yang menarik kedua tangannya ke dada!).
2. **Kekekalan Fluks Magnetik ($B R^2 = \text{konstan}$)**: Medan magnet bintang terkompresi menjadi $\sim 10^8\text{–}10^{11}\text{ Tesla}$ (bahkan $10^{11}\text{ T}$ pada **Magnetar**)!

Jika sumbu medan magnet miring terhadap sumbu rotasi, partikel bermuatan di kutub magnet memancarkan dua berkas gelombang radio/sinar-X yang menyapu ruang angkasa bagaikan **mercusuar (*lighthouse model*)**. Dari Bumi, objek ini terdeteksi sebagai denyutan periodik sangat presisi bernama **Pulsar** (ditemukan Jocelyn Bell Burnell tahun 1967).

### Kilonova & Tambang Emas Kosmik
Ketika dua bintang neutron dalam sistem biner saling mengitari, keduanya memancarkan **gelombang gravitasi**, kehilangan energi orbit, lalu bertabrakan dahsyat (**Kilonova**, teramati langsung pada **GW170817**). Lingkungan kaya neutron ini memicu penangkapan neutron cepat (**proses-$r$**), menempa sebagian besar unsur paling berat di tabel periodik—termasuk **emas, platinum, dan uranium**—yang kelak menghiasi cincin emas di Bumi!

---

## 4. `[Jalur Lanjut]` Lubang Hitam, Horizon Peristiwa & Radiasi Hawking

Jika inti bintang runtuh melebihi Batas TOV ($\gtrsim 2{,}3\,M_\odot$), tidak ada satu pun gaya kuantum yang dikenal mampu menghentikan gravitasi. Materi terus runtuh melewati **Horizon Peristiwa (*Event Horizon*)**, batas satu arah di mana kecepatan lepas mencapai kecepatan cahaya $c$.

Menyamakan kecepatan lepas Newton dengan $c$ secara kebetulan memberikan rumus eksak **Radius Schwarzschild ($R_s$)** untuk lubang hitam statis tak bermuatan menurut **Relativitas Umum Einstein**:

$$R_s = \frac{2 G M}{c^2} \approx 2{,}95\text{ km} \left(\frac{M}{M_\odot}\right)$$

- Untuk Bumi ($M_\oplus$), $R_s$ hanyalah **$\approx 9\text{ milimeter}$** (seukuran kelereng kecil!).
- Untuk lubang hitam massa bintang $10\,M_\odot$, $R_s \approx 30\text{ km}$.
- Untuk lubang hitam supermasif **Sgr A*** ($4{,}3 \times 10^6\,M_\odot$) di pusat Bima Sakti, $R_s \approx 1{,}27 \times 10^7\text{ km}$ ($\sim 18\,R_\odot$).

> [!WARNING] Miskonsepsi Umum: "Lubang Hitam Menyedot Segalanya Seperti Vacuum Cleaner Kosmik"
> Pada jarak jauh ($r \gg R_s$), medan gravitasi lubang hitam bermassa $10\,M_\odot$ **sama persis** dengan bintang biasa bermassa $10\,M_\odot$! Planet atau gas bisa mengorbit lubang hitam secara stabil selamanya—kecuali jika tumbukan dalam cakram akresi membuang momentum sudutnya atau ia melintas terlalu dekat (**efek spaghetifikasi** pasang surut!).

### Efek Relativitas Umum & Kuantum di Dekat Lubang Hitam
1. **Dilatasi Waktu Gravitasi**: Bagi pengamat jauh, jam yang jatuh mendekati horizon peristiwa berdetak semakin lambat mengikuti $\Delta t_{\infty} = \Delta \tau / \sqrt{1 - R_s / r}$ dan cahayanya mengalami pergeseran merah gravitasi tak hingga saat menyentuh $r = R_s$.
2. **Orbit Foton (*Photon Sphere*)**: Cahaya sendiri dapat mengorbit melingkar tak stabil pada $r = 1{,}5\,R_s$, membentuk cincin cahaya terang di sekitar "bayangan lubang hitam" yang dipotret oleh EHT (diameter bayangan tampak $\approx 2{,}6\,R_s$ akibat pembelokan cahaya!).
3. **Lubang Hitam Berputar (Metrik Kerr)**: Lubang hitam di alam nyata hampir selalu berotasi, menyeret ruang-waktu di sekitarnya (*frame-dragging*) dalam wilayah **ergosfer** di luar horizon peristiwa.
4. **Radiasi Hawking**: Stephen Hawking membuktikan bahwa efek medan kuantum di dekat horizon peristiwa membuat lubang hitam tidak hitam sempurna—ia memancarkan radiasi termal dengan suhu berbanding terbalik terhadap massanya:
   $$T_H = \frac{\hbar c^3}{8\pi G M k_B} \propto \frac{1}{M}$$
   Lubang hitam bermassa Matahari punya $T_H \approx 60\text{ nano-Kelvin}$ sehingga jauh lebih dingin daripada CMB ($2{,}7\text{ K}$) dan butuh $> 10^{67}\text{ tahun}$ untuk menguap!

---

## Contoh Terbimbing

### Contoh 1 · Menghitung Radius Schwarzschild & Kerapatan Lubang Hitam Supermasif
Galaksi M87 memiliki lubang hitam supermasif **M87\*** bermassa sekitar $M = 6{,}5 \times 10^9\,M_\odot$.
(a) Hitung Radius Schwarzschild-nya dalam kilometer dan AU!
(b) Hitung "kerapatan efektif" rata-rata di dalam volume bola horizon peristiwa ($\rho = M / (\frac{4}{3}\pi R_s^3)$)!

**Perhitungan:**
1. Radius Schwarzschild:
   $$R_s \approx 2{,}95\text{ km} \times 6{,}5 \times 10^9 \approx \mathbf{1{,}92 \times 10^{10}\text{ km}} \approx \mathbf{128\text{ AU}}$$
   Radius horizon peristiwanya lebih dari $4\times$ jarak Matahari ke Neptunus!
2. Kerapatan efektif di dalam bola berjari-jari $R_s$:
   $$M = 6{,}5 \times 10^9 \times 1{,}989 \times 10^{30}\text{ kg} \approx 1{,}29 \times 10^{40}\text{ kg}$$
   $$V = \frac{4}{3}\pi (1{,}92 \times 10^{13}\text{ m})^3 \approx 2{,}96 \times 10^{40}\text{ m}^3$$
   $$\rho \approx \frac{1{,}29 \times 10^{40}}{2{,}96 \times 10^{40}} \approx \mathbf{0{,}44\text{ kg/m}^3}$$
**Fakta Menakjubkan:** Karena $R_s \propto M$, maka $\rho_{\text{BH}} \propto M / R_s^3 \propto 1/M^2$! Lubang hitam supermasif $6{,}5\text{ miliar }M_\odot$ memiliki kerapatan rata-rata di dalam horizon **lebih ringan dari udara di ruang kelas ($1{,}2\text{ kg/m}^3$)**, dan gaya pasang surut tepat di horizon peristiwanya sangat lemah sehingga seseorang bisa melintasi horizonnya tanpa langsung hancur (sampai mendekati pusat singularitas!).

---

## Cek Pemahaman (Active Recall)

1. Kamu menerima kiriman dua katai putih: Katai Putih A bermassa $0{,}6\,M_\odot$ dan Katai Putih B bermassa $1{,}2\,M_\odot$. Manakah yang berdiameter lebih besar, dan mana yang berkerapatan jauh lebih tinggi?
<details>
<summary>Lihat Pembahasan</summary>

Untuk katai putih, $R \propto M^{-1/3}$! Jadi **Katai Putih A ($0{,}6\,M_\odot$) berdiameter lebih besar** (sekitar $2^{1/3} \approx 1{,}26\times$ lebih besar), sedangkan **Katai Putih B ($1{,}2\,M_\odot$) ukurannya lebih mungil namun jauh lebih padat** (kerapatannya $\rho \propto M / R^3 \propto M^2 \implies 4\times$ lebih rapat)!

</details>

2. Mengapa Supernova Tipe Ia menjadi pengukur jarak paling dipercaya hingga miliaran tahun cahaya, sementara Supernova Tipe II jauh kurang seragam kecerlangannya?
<details>
<summary>Lihat Pembahasan</summary>

Supernova Tipe Ia selalu meledak ketika massa katai putih menyentuh batas fisika fundamental yang nyaris seragam (**Batas Chandrasekhar $\sim 1{,}44\,M_\odot$**), menghasilkan energi dan kecerlangan puncak yang sangat konsisten. Sebaliknya, bintang masif yang meledak sebagai Supernova Tipe II punya massa awal (dari $8\,M_\odot$ hingga $>50\,M_\odot$) dan ukuran selubung hidrogen yang sangat beragam sehingga kecerlangan puncaknya bervariasi lebar.

</details>

---

## Latihan Mandiri

**1. (Level A · Perbandingan Gaya Penahan)** Sebutkan gaya fisis utama yang menahan keruntuhan gravitasi pada masing-masing tiga benda berikut: (a) Matahari saat ini, (b) Katai Putih Sirius B, dan (c) Bintang Neutron.
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) **Matahari:** Gradien **tekanan gas termal** (didukung energi fusi nuklir inti).
(b) **Katai Putih:** **Tekanan degenerasi elektron** (Prinsip Larangan Pauli).
(c) **Bintang Neutron:** **Tekanan degenerasi neutron** dan gaya tolak nuklir kuat jarak pendek.

</details>

**2. (Level B · Kekekalan Momentum Sudut Pulsar)** Sebuah inti bintang masif sebelum runtuh memiliki radius $R_0 = 5{,}0 \times 10^3\text{ km}$ dan berotasi dengan periode lambat $P_0 = 10\text{ hari} = 864.000\text{ s}$. Ketika inti ini runtuh menjadi bintang neutron berjari-jari $R_f = 10\text{ km}$ (anggap bola padat seragam $I = \frac{2}{5} M R^2$ tanpa massa atau momentum sudut hilang), hitung periode rotasi pulsar yang lahir ($P_f$) dalam milidetik!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Dari kekekalan momentum sudut $I_0 \omega_0 = I_f \omega_f$ dengan $\omega = 2\pi / P$:
$$\frac{R_0^2}{P_0} = \frac{R_f^2}{P_f} \implies P_f = P_0 \left(\frac{R_f}{R_0}\right)^2$$
$$P_f = 864.000\text{ s} \times \left(\frac{10}{5{,}0 \times 10^3}\right)^2 = 864.000 \times (2 \times 10^{-3})^2 = 864.000 \times 4 \times 10^{-6} \approx 3{,}456\text{ s}$$
*(Catatan: Jika periode awal inti lebih cepat atau runtuhnya bintang lebih besar seperti $R_0 = 2 \times 10^4\text{ km}$, periode pulsar muda seperti Pulsar Kepiting langsung mencapai $33\text{ milidetik}$! Dalam soal di atas hasilnya $3{,}46\text{ detik}$, dan jika diputar ulang dengan $P_0 = 1\text{ hari}$, menjadi $0{,}346\text{ s}$!)*

</details>

**3. (Level C · Kekekalan Fluks Magnetik &amp; Spaghetifikasi)** Berapa gaya pasang surut ($\Delta a_{\text{tidal}} \approx 2 G M \Delta r / r^3$) yang dialami tubuh seorang astronot setinggi $\Delta r = 1{,}8\text{ m}$ saat berada tepat di Horizon Peristiwa ($r = R_s = 2GM/c^2$) untuk:
(a) Lubang hitam bermassa bintang $M = 5\,M_\odot$ ($R_s \approx 14{,}75\text{ km}$)?
(b) Lubang hitam supermasif $M = 10^8\,M_\odot$ ($R_s \approx 2{,}95 \times 10^8\text{ km}$)?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Substitusi $r = R_s = \frac{2GM}{c^2}$ ke rumus percepatan pasang surut menghasilkan identitas menarik:
$$a_{\text{tidal}}(R_s) = \frac{2GM \Delta r}{(2GM/c^2)^3} = \frac{c^6 \Delta r}{4 G^2 M^2}$$
Perhatikan bahwa gaya pasang surut di horizon peristiwa berbanding terbalik dengan **$M^2$**!
(a) Untuk $M = 5\,M_\odot \approx 9{,}945 \times 10^{30}\text{ kg}$:
$$a_{\text{tidal}} \approx \frac{2 (6{,}674 \times 10^{-11})(9{,}945 \times 10^{30})(1{,}8)}{(14.750)^3} \approx \mathbf{7{,}4 \times 10^8\text{ m/s}^2} \ (\sim 75\text{ juta } g!)$$
Astronot langsung tercabik (**spaghetifikasi**) jauh sebelum mencapai horizon peristiwa!

(b) Untuk $M = 10^8\,M_\odot$: karena massanya $2 \times 10^7\times$ lebih besar, percepatan pasang surut turun $(2 \times 10^7)^2 = 4 \times 10^{14}\times$ lebih kecil:
$$a_{\text{tidal}} \approx \frac{7{,}4 \times 10^8}{4 \times 10^{14}} \approx \mathbf{1{,}9 \times 10^{-6}\text{ m/s}^2}$$
Hampir nol! Astronot akan melintasi horizon peristiwa lubang hitam supermasif tanpa merasakan tarikan ekstrem sedikit pun pada momen penyeberangan.

</details>

---

## Rangkuman

- Katai putih ditopang tekanan degenerasi elektron ($R \propto M^{-1/3}$) hingga **Batas Chandrasekhar** $1{,}44\,M_\odot$.
- **Supernova Tipe Ia** (ledakan termonuklir katai putih) bertindak sebagai lilin standar kosmik; **Supernova Tipe II** (keruntuhan inti besi) melahirkan bintang neutron atau lubang hitam.
- Lubang hitam memiliki Horizon Peristiwa $R_s = 2GM/c^2$ dan menguap amat lambat lewat Radiasi Hawking.

**Langkah berikutnya:** Kini kita mundur jauh menjauhi bintang-bintang tunggal untuk melihat kota besar tempat ratusan miliar bintang berkumpul bersama gas, debu, dan materi misterius tak terlihat dalam **Bagian V: Galaksi & Kosmologi** di [Bab 17 · Medium Antarbintang & Bima Sakti](../05-galaksi-dan-kosmologi/18-medium-antarbintang-dan-bima-sakti.md).
