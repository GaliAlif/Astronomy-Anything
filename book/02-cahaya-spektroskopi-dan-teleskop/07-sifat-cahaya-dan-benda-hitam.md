---
title: "Bab 6 · Cahaya & Radiasi Benda Hitam"
part: "Bagian II · Cahaya, Spektrum & Teleskop"
chapter: "Bab 6"
level: "Dasar → Lanjut"
readingTime: "26 menit"
prerequisites: "Bab 1 · Suhu mutlak (Kelvin)"
---

# Bab 6 · Cahaya & Radiasi Benda Hitam

Hampir segala sesuatu yang kita ketahui tentang alam semesta di luar Tata Surya datang dari satu kurir tunggal: **gelombang elektromagnetik** yang menempuh ruang hampa selama jutaan hingga miliaran tahun sebelum menyentuh detektor teleskop kita. Bagaimana mungkin manusia bisa mengetahui bahwa suhu permukaan Matahari adalah $5.778\text{ K}$ atau radius sebuah bintang jauh $10\times$ lebih besar daripada Matahari, padahal tidak ada termometer atau meteran yang pernah dikirim ke sana?

Jawabannya terletak pada **fisika radiasi benda hitam (*blackbody radiation*)**. Hampir setiap bintang padat memancarkan cahaya yang sangat dekat dengan kurva benda hitam ideal. Dari warna puncak cahaya dan energi totalnya saja, bintang "membocorkan" suhu, radius, dan energinya ke seluruh jagat raya.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menghubungkan **panjang gelombang ($\lambda$), frekuensi ($\nu$), dan energi foton ($E$)** di seluruh spektrum elektromagnetik.
2. Menerapkan **Hukum Pergeseran Wien** untuk menentukan suhu bintang dari panjang gelombang puncaknya.
3. Menerapkan **Hukum Stefan–Boltzmann** ($L = 4\pi R^2 \sigma T^4$) untuk menghitung luminositas, suhu, atau radius bintang.
4. Membedakan **Luminositas ($L$)** dari **Fluks ($F$)** melalui **Hukum Kuadrat Terbalik**, serta memahami kurva Planck (Jalur Lanjut).

---

## 1. Spektrum Elektromagnetik & Dualitas Cahaya

Cahaya adalah osilasi medan listrik dan magnet yang merambat di ruang hampa dengan kecepatan konstan $c = 2{,}99792 \times 10^8\text{ m/s}$. Dua sifat gelombang utamanya—panjang gelombang ($\lambda$) dan frekuensi ($\nu$)—dihubungkan oleh:

$$c = \lambda \nu$$

Di sisi kuantum, cahaya juga datang dalam paket energi diskret bernama **foton**. Energi satu foton ditentukan oleh **Persamaan Planck–Einstein**:

$$E = h\nu = \frac{hc}{\lambda}$$

dengan konstanta Planck $h = 6{,}626 \times 10^{-34}\text{ J}\cdot\text{s}$. Artinya: **makin pendek panjang gelombang (sinar-X, gamma, UV), makin tinggi energi per fotonnya**; sebaliknya, gelombang radio dan inframerah memiliki foton berenergi rendah.

### Jendela Atmosfer Bumi
Cahaya tampak hanyalah irisan amat tipis dari spektrum elektromagnetik ($\lambda \approx 380$–$750\text{ nm}$). Beruntung bagi kehidupan—meski merepotkan bagi astronom di darat—atmosfer Bumi menyerap sebagian besar sinar gamma, sinar-X, ultraviolet (oleh lapisan ozon $\text{O}_3$), serta banyak pita inframerah (oleh uap air $\text{H}_2\text{O}$ dan $\text{CO}_2$). Hanya **jendela optik** dan **jendela radio** yang menembus bebas ke permukaan tanah; itulah sebabnya teleskop sinar-X (*Chandra*), UV (*Hubble*), dan inframerah (*JWST*) wajib diluncurkan ke luar angkasa!

---

## 2. Apa Itu Benda Hitam (*Blackbody*)?

Dalam fisika, **benda hitam** bukanlah benda yang tampak berwarna hitam—melainkan penyerap sempurna yang menyerap 100% radiasi jatuh pada segala panjang gelombang dan memancarkannya kembali dalam kesetimbangan termal. Bara api merah, filamen lampu pijar kuning, maupun fotosfer Matahari putih-kuning berperilaku sangat mirip benda hitam ideal.

**Poin revolusionernya:** Spektrum radiasi benda hitam **HANYA bergantung pada SUHU ($T$)** bendanya, tidak peduli apakah ia terbuat dari besi, hidrogen, atau batu!

### Tiga Hukum Kunci Benda Hitam

1. **Hukum Pergeseran Wien** (Menghubungkan Suhu dengan Warna Puncak):
   Panjang gelombang di mana intensitas radiasi mencapai puncaknya ($\lambda_{\max}$) berbanding terbalik dengan suhu mutlak Kelvin:
   $$\lambda_{\max} = \frac{b}{T}, \qquad b = 2{,}8978 \times 10^{-3}\text{ m}\cdot\text{K} \approx 2{,}898 \times 10^6\text{ nm}\cdot\text{K}$$
   *Intuisi:* Bintang yang **lebih panas** memancarkan puncak cahaya pada panjang gelombang **lebih pendek** (biru/UV). Bintang yang **lebih dingin** memuncaki panjang gelombang **lebih panjang** (merah/IR).

2. **Hukum Stefan–Boltzmann** (Menghubungkan Suhu & Ukuran dengan Daya Total):
   Total energi yang dipancarkan per satuan luas permukaan benda hitam per detik ($F_{\text{surf}}$) naik sangat tajam dengan **pangkat empat suhu**:
   $$F_{\text{surf}} = \sigma T^4, \qquad \sigma = 5{,}6704 \times 10^{-8}\text{ W}\,\text{m}^{-2}\,\text{K}^{-4}$$
   Jika bintang berbentuk bola berjari-jari $R$, luas permukaannya $4\pi R^2$. Kalikan fluks permukaan dengan luas total untuk memperoleh **Luminositas ($L$)**—total energi yang dipancarkan bintang ke segala arah tiap detik (dalam Watt):
   $$L = 4\pi R^2 \sigma T^4$$

   > [!TIP] Bentuk Rasio Matahari yang Sangat Cepat Dipakai!
   > Alih-alih selalu memasukkan angka $4\pi\sigma$ yang panjang, bagilah persamaan bintang dengan persamaan Matahari ($L_\odot, R_\odot, T_\odot = 5778\text{ K}$):
   > $$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{T}{T_\odot}\right)^4$$
   > Dengan satu baris aljabar ini, jika suhu bintang $2\times T_\odot$ dan radiusnya sama dengan Matahari, luminositasnya langsung $2^4 = 16\,L_\odot$!

> [!WARNING] Miskonsepsi Umum: "Bintang Merah Selalu Lebih Redup daripada Bintang Biru"
> Bintang merah memang lebih dingin daripada bintang biru, sehingga cahaya per meter persegi permukaannya lebih lemah ($\sigma T^4$ lebih kecil). Namun total kecerlangan (**luminositas**) juga bergantung pada luas permukaan ($R^2$)! Bintang super-raksasa merah seperti **Betelgeuse** ($T \approx 3.500\text{ K}$) berjari-jari ratusan kali Matahari, sehingga luminositas totalnya lebih dari **$100.000\times$ Matahari**!

---

## 3. Luminositas vs. Fluks & Hukum Kuadrat Terbalik

**Luminositas ($L$)** adalah sifat *intrinsik* bintang (ibarat daya lampu 100 Watt—mau dibawa ke bulan pun tetap 100 Watt). Namun yang diukur oleh teleskop kita di Bumi adalah **Fluks ($F$)**—energi per detik per meter persegi yang tiba di jarak $d$.

Bayangkan seluruh energi $L$ tersebar merata ke permukaan bola imajiner berjari-jari $d$ (luas $4\pi d^2$). Maka fluks radiasi yang kita terima adalah:

$$F = \frac{L}{4\pi d^2}$$

Inilah **Hukum Kuadrat Terbalik**: jika bintang yang identik diletakkan $3\times$ lebih jauh, kecerlangan yang kita ukur turun menjadi $1/9$ kali semula. Menggabungkannya dengan Stefan–Boltzmann memberi kita alat ampuh untuk mengukur **diameter sudut bintang** tanpa pernah melihat piringannya secara langsung:

$$F = \sigma T^4 \left(\frac{R}{d}\right)^2$$

---

## 4. `[Jalur Lanjut]` Hukum Radiasi Planck & Bencana Ultraviolet

Pada akhir abad ke-19, fisika klasik (Hukum Rayleigh–Jeans) memprediksi intensitas benda hitam terus meroket menuju tak hingga di panjang gelombang pendek (*ultraviolet catastrophe*)—jelas mustahil secara fisis! Pada tahun 1900, **Max Planck** memecahkan misteri ini dengan mengusulkan bahwa energi osilator cahaya terkuantisasi dalam kelipatan $h\nu$, melahirkan **Fungsi Planck** (dalam satuan intensitas spektral per panjang gelombang $B_\lambda(T)$ dalam $\text{W}\,\text{m}^{-2}\,\text{sr}^{-1}\,\text{m}^{-1}$):

$$B_\lambda(T) = \frac{2 h c^2}{\lambda^5} \frac{1}{e^{hc / (\lambda k_B T)} - 1}$$

Di mana $k_B = 1{,}38065 \times 10^{-23}\text{ J/K}$ adalah konstanta Boltzmann.
- Pada batas panjang gelombang panjang ($hc \ll \lambda k_B T$), $e^x - 1 \approx x$, mengembalikan aproksimasi **Rayleigh–Jeans** ($B_\lambda \propto T / \lambda^4$) yang sangat sering dipakai dalam **radio astronomi**!
- Pada batas panjang gelombang pendek ($hc \gg \lambda k_B T$), suku eksponensial di penyebut meledak sehingga intensitas jatuh mulus menuju nol, mencegah bencana ultraviolet.
- Mengintegrasikan $\pi \int_0^\infty B_\lambda(T)\,d\lambda$ tepat menghasilkan Hukum Stefan–Boltzmann $\sigma T^4$, sementara mencari $\frac{dB_\lambda}{d\lambda} = 0$ tepat menghasilkan Hukum Pergeseran Wien $\lambda_{\max} T = b$!

---

## Contoh Terbimbing

### Contoh 1 · Suhu Manusia vs. Matahari & Teleskop Inframerah
(a) Hitung panjang gelombang puncak radiasi Matahari ($T_\odot = 5.778\text{ K}$) dan tubuh manusia ($T \approx 310\text{ K}$).
(b) Mengapa bintang dingin atau cakram pembentuk planet ($T \sim 100\text{ K}$) lebih baik diamati dengan JWST di panjang gelombang inframerah jauh?

**Perhitungan:**
- **Matahari:**
  $$\lambda_{\max,\odot} = \frac{2{,}898 \times 10^6\text{ nm}\cdot\text{K}}{5.778\text{ K}} \approx \mathbf{502\text{ nm}}$$
  Angka $502\text{ nm}$ berada persis di tengah spektrum cahaya tampak (hijau-kuning)—tak heran mata manusia berevolusi paling peka tepat di pita sekitar puncak cahaya Matahari!
- **Tubuh manusia ($310\text{ K}$):**
  $$\lambda_{\max,\text{manusia}} = \frac{2{,}898 \times 10^6\text{ nm}\cdot\text{K}}{310\text{ K}} \approx 9.348\text{ nm} \approx \mathbf{9{,}35\text{ }\mu\text{m}}$$
  Ini berada di inframerah termal! Itulah sebabnya kamera termal malam hari menangkap sinar inframerah tubuh kita—dan cermin teleskop inframerah JWST harus didinginkan hingga $< 50\text{ K}$ agar panas teleskop itu sendiri tidak menyilaukan detektor!

### Contoh 2 · Menghitung Radius Bintang dari Suhu dan Luminositas
Bintang **Betelgeuse** memiliki suhu permukaan sekitar $T = 3.500\text{ K}$ dan luminositas sekitar $L = 1{,}26 \times 10^5\,L_\odot$. Perkirakan radius Betelgeuse dalam satuan radius Matahari ($R_\odot$) dan AU!

**Perhitungan:**
Gunakan bentuk rasio Matahari ($T_\odot = 5.778\text{ K}$):
$$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{T}{T_\odot}\right)^4$$
$$1{,}26 \times 10^5 = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{3.500}{5.778}\right)^4 = \left(\frac{R}{R_\odot}\right)^2 (0{,}6057)^4 = \left(\frac{R}{R_\odot}\right)^2 (0{,}1346)$$
$$\left(\frac{R}{R_\odot}\right)^2 = \frac{1{,}26 \times 10^5}{0{,}1346} \approx 9{,}36 \times 10^5 \implies \frac{R}{R_\odot} \approx \mathbf{967\,R_\odot}$$
Karena $1\text{ AU} \approx 215\,R_\odot$, radius Betelgeuse sekitar $967 / 215 \approx \mathbf{4{,}5\text{ AU}}$—jika diletakkan di pusat Tata Surya kita, permukaannya hampir menelan orbit Jupiter!

---

## Cek Pemahaman (Active Recall)

1. Sebuah bintang mempunyai suhu efektif $T = 11.556\text{ K}$ ($2\times$ suhu Matahari) dan radius $R = 0{,}5\,R_\odot$ (setengah radius Matahari). Berapa luminositasnya dibanding Matahari?
<details>
<summary>Lihat Pembahasan</summary>

$$L / L_\odot = (0{,}5)^2 \times (2)^4 = 0{,}25 \times 16 = \mathbf{4\,L_\odot}$$
Walaupun ukurannya lebih kecil, faktor suhu pangkat empat mendominasi sehingga ia tetap $4\times$ lebih terang dari Matahari!

</details>

2. Di antara kurva Planck bintang $10.000\text{ K}$ dan bintang $5.000\text{ K}$ dengan ukuran sama, apakah kurva $10.000\text{ K}$ pernah berpotongan di bawah kurva $5.000\text{ K}$ pada panjang gelombang inframerah yang sangat panjang?
<details>
<summary>Lihat Pembahasan</summary>

**Tidak pernah!** Pada setiap panjang gelombang $\lambda$, benda hitam yang lebih panas selalu memancarkan intensitas spesifik $B_\lambda(T)$ **lebih tinggi** daripada benda hitam yang lebih dingin (kurva Planck dari suhu lebih tinggi selalu membungkus penuh kurva suhu lebih rendah di atasnya). Yang bergeser ke kiri hanyalah *letak puncak* relatifnya!

</details>

---

## Latihan Mandiri

**1. (Level A · Pergeseran Wien)** Radiasi Latar Belakang Gelombang Mikro Kosmik (CMB) merupakan spektrum benda hitam paling sempurna di alam semesta dengan suhu $T_{\text{CMB}} = 2{,}725\text{ K}$. Hitung panjang gelombang puncaknya dalam milimeter!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\lambda_{\max} = \frac{2{,}8978 \times 10^{-3}\text{ m}\cdot\text{K}}{2{,}725\text{ K}} \approx 1{,}063 \times 10^{-3}\text{ m} \approx \mathbf{1{,}06\text{ mm}}$$
Ini terletak tepat di pita gelombang mikro!

</details>

**2. (Level B · Katai Putih Sirius B)** Sirius B adalah bintang katai putih dengan suhu permukaan $T = 25.200\text{ K}$ dan luminositas sangat redup $L = 0{,}056\,L_\odot$. Hitung radius Sirius B dalam satuan radius Matahari ($R_\odot$) dan bandingkan dengan radius Bumi ($R_\oplus \approx 6.371\text{ km}$, $R_\odot \approx 696.340\text{ km}$)!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$0{,}056 = \left(\frac{R}{R_\odot}\right)^2 \left(\frac{25.200}{5.778}\right)^4 = \left(\frac{R}{R_\odot}\right)^2 (4{,}361)^4 \approx \left(\frac{R}{R_\odot}\right)^2 (361{,}8)$$
$$\frac{R}{R_\odot} = \sqrt{\frac{0{,}056}{361{,}8}} \approx \sqrt{1{,}548 \times 10^{-4}} \approx \mathbf{0{,}0124\,R_\odot}$$
Dalam kilometer: $R \approx 0{,}0124 \times 696.340 \approx 8.630\text{ km}$ atau hanya sekitar **$1{,}35\,R_\oplus$**! Bintang bermassa setara Matahari yang dimampatkan seukuran planet Bumi.

</details>

**3. (Level C · Konstanta Surya &amp; Suhu Kesetimbangan Planet)** Menggunakan luminositas Matahari $L_\odot = 3{,}828 \times 10^{26}\text{ W}$ dan jarak Bumi $d = 1{,}496 \times 10^{11}\text{ m}$:
(a) Hitung fluks radiasi Matahari di puncak atmosfer Bumi (Konstanta Surya $S_\oplus$).
(b) Andaikan Bumi menyerap fraksi $(1 - A)$ dari radiasi yang mencegat penampang $\pi R_\oplus^2$ (dengan albedo $A = 0{,}30$) dan memancarkannya kembali sebagai benda hitam sempurna di seluruh permukaan bola $4\pi R_\oplus^2$, hitung **suhu kesetimbangan radiatif** Bumi ($T_{\text{eq}}$)!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) Konstanta Surya:
$$S_\oplus = \frac{L_\odot}{4\pi d^2} = \frac{3{,}828 \times 10^{26}}{4\pi (1{,}496 \times 10^{11})^2} \approx \mathbf{1361\text{ W/m}^2}$$

(b) Kesetimbangan energi masuk = energi keluar:
$$\pi R_\oplus^2 S_\oplus (1 - A) = 4\pi R_\oplus^2 \sigma T_{\text{eq}}^4 \implies T_{\text{eq}} = \left(\frac{S_\oplus (1 - A)}{4\sigma}\right)^{1/4}$$
$$T_{\text{eq}} = \left(\frac{1361 \times 0{,}70}{4 \times 5{,}6704 \times 10^{-8}}\right)^{1/4} = (4{,}200 \times 10^9)^{1/4} \approx \mathbf{254{,}6\text{ K} \approx -18{,}5^\circ\text{C}}$$
*(Catatan penting! Tanpa efek rumah kaca alami oleh uap air dan $\text{CO}_2$, rata-rata suhu permukaan Bumi akan membeku di $-18{,}5^\circ\text{C}$, bukan nyaman di $+15^\circ\text{C}$ seperti sekarang!)*

</details>

---

## Rangkuman

- Cahaya membawa energi $E = hc/\lambda$; atmosfer hanya meloloskan jendela optik dan radio.
- Kurva benda hitam hanya bergantung pada suhu $T$: puncak warna diatur oleh **Hukum Wien** ($\lambda_{\max} = b/T$), dan daya total oleh **Hukum Stefan–Boltzmann** ($L = 4\pi R^2 \sigma T^4$).
- Fluks terukur melemah mengikuti hukum kuadrat terbalik $F = L / (4\pi d^2)$.

**Langkah berikutnya:** Uji intuisi kurva Planck pada simulator di bawah ini (coba geser suhu ke 3.500 K lalu ke 28.000 K dan perhatikan garis kuning $\lambda_{\max}$ berpindah dari inframerah ke ultraviolet!), lalu lanjutkan ke [Bab 7 · Magnitudo, Warna & Paralaks](./08-magnitudo-warna-dan-jarak.md).
