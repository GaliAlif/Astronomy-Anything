---
title: "Bab 9 · Teleskop & Astronomi Multi-Messenger"
part: "Bagian II · Cahaya, Spektrum & Teleskop"
chapter: "Bab 9"
level: "Dasar → Lanjut"
readingTime: "24 menit"
prerequisites: "Bab 6 & Bab 8 · Sifat gelombang"
---

# Bab 9 · Teleskop & Astronomi Multi-Messenger

Banyak orang mengira tugas utama teleskop adalah **memperbesar** (*zoom in*) gambar bintang. Padahal bahkan melalui teleskop terbesar di dunia sekalipun, hampir semua bintang tetap tampak sebagai titik cahaya semata! Fungsi terpenting sebuah teleskop sebenarnya ada dua: **mengumpulkan sebanyak mungkin foton** (bagaikan ember raksasa di tengah hujan gerimis cahaya bintang) dan **memisahkan dua titik cahaya yang berdekatan** (**resolusi sudut**).

Selama ribuan tahun, astronomi hanya menggunakan mata dan cahaya tampak. Kini, umat manusia mendengarkan semesta lewat seluruh spektrum elektromagnetik—dari gelombang radio raksasa hingga sinar gamma—ditambah kurir non-cahaya seperti **gelombang gravitasi** dan **neutrino** dalam era baru bernama **Astronomi Multi-Messenger**.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Membandingkan cara kerja teleskop **Refraktor (lensa)** dan **Reflektor (cermin)** serta alasan teleskop riset modern selalu menggunakan cermin.
2. Menghitung **daya kumpul cahaya** ($\propto D^2$), **perbesaran ($f_{\text{obj}}/f_{\text{ok}}$)**, dan **batas resolusi difraksi** ($\theta = 1{,}22\,\lambda/D$).
3. Menjelaskan dampak atmosfer (*seeing*) dan cara kerja **Optika Adaptif**, **CCD**, serta **Interferometri**.
4. Mengenal keunggulan observasi multi-panjang gelombang dan astronomi *multi-messenger* (LIGO, IceCube).

---

## 1. Refraktor vs. Reflektor: Lensa Melawan Cermin

![Desain Teleskop Optik Refraktor vs Reflektor](../assets/diagrams/teleskop-optik.svg)

Setiap teleskop optik mengumpulkan cahaya sejajar dari objek jauh menggunakan komponen primer berdiameter (apertur) $D$ dan memfokuskannya pada **panjang fokus ($f_{\text{obj}}$)**:

1. **Teleskop Refraktor (Lensa)**: Membelokkan (membias) cahaya melalui lensa objektif kaca.
   - *Kelemahan untuk ukuran raksasa:* Lensa mengalami **aberasi kromatik** (warna merah dan biru dibiaskan pada sudut berbeda sehingga muncul pinggiran warna pelangi). Selain itu, cahaya harus *menembus* kaca sehingga kaca harus bebas cacat di seluruh volumenya dan hanya bisa ditopang di bagian pinggir—lensa berdiameter $> 1\text{ m}$ akan melendut oleh beratnya sendiri! (Refraktor terbesar yang masih aktif adalah Yerkes berdiameter $1{,}02\text{ m}$).
2. **Teleskop Reflektor (Cermin)**: Memantulkan cahaya dari permukaan cermin cekung berlapis aluminium/perak/emas (seperti desain Newtonian atau Cassegrain).
   - *Mengapa semua teleskop raksasa modern memakai cermin?*
     - Pemantulan memantulkan semua warna dengan sudut sama (**bebas aberasi kromatik**!).
     - Cahaya hanya menyentuh permukaan depan cermin sehingga bagian belakang cermin bisa ditopang penuh oleh puluhan aktuator mekanik.
     - Cermin dapat disusun secara **tersegmentasi** (seperti 18 cermin heksagonal berlapiskan emas pada **JWST** berdiameter $6{,}5\text{ m}$, atau cermin $39\text{ m}$ pada *Extremely Large Telescope*).

---

## 2. Tiga Angka Kinerja Teleskop

### A. Daya Kumpul Cahaya (*Light-Gathering Power*)
Semakin luas bukaan apertur lingkaran berdiameter $D$, semakin banyak foton yang masuk per detik:
$$\text{Daya Kumpul} \propto \text{Luas} = \pi \left(\frac{D}{2}\right)^2 \propto D^2$$
Pupil mata manusia di malam gelap hanya berdiameter $\sim 7\text{ mm}$. Sebuah teleskop amatir berdiameter $20\text{ cm}$ ($200\text{ mm}$) mengumpulkan cahaya $(200/7)^2 \approx \mathbf{816\text{ kali lebih banyak}}$ dari mata telanjang!

### B. Batas Resolusi Difraksi (*Angular Resolution*)
Sifat gelombang cahaya menyebabkan cahaya yang masuk melewati bukaan bundar berdiameter $D$ mengalami **difraksi**, membentuk pola cincin (*Airy disk*) alih-alih titik tajam mutlak. Menurut **Kriteria Rayleigh**, sudut minimum $\theta_{\min}$ agar dua bintang berdekatan masih bisa dipisahkan sebagai dua titik berbeda adalah:

$$\theta_{\min}\text{ (radian)} = 1{,}22\,\frac{\lambda}{D}$$

Dalam detik busur ($1\text{ rad} \approx 206.265''$):

$$\theta_{\min}'' \approx 251.643''\,\frac{\lambda}{D}$$

Lihat dua implikasi dahsyatnya:
1. Untuk panjang gelombang yang sama, teleskop lebih besar ($D$ besar) menghasilkan gambar jauh lebih tajam ($\theta_{\min}$ kecil).
2. Teleskop radio mengamati panjang gelombang ribuan hingga jutaan kali lebih panjang daripada optik ($\lambda \sim \text{cm}$ vs $500\text{ nm}$), sehingga satu piringan radio tunggal punya resolusi sangat buram kecuali jika dibuat **super-lebar lewat interferometri**!

### C. Perbesaran (*Magnification*) & Skala Pelat
Untuk pengamatan visual memakai lensa okuler berfokus $f_{\text{ok}}$:
$$M = \frac{f_{\text{obj}}}{f_{\text{ok}}}$$
Perbesaran bukanlah hal paling berharga: memperbesar gambar buram hanya menghasilkan gambar buram yang lebih besar!

---

## 3. Tantangan Atmosfer, CCD & Interferometri

### Seeing Atmosfer & Optika Adaptif (*Adaptive Optics*)
Mengapa bintang di langit malam tampak "berkelap-kelip" (*twinkling*)? Itu bukan sifat bintangnya, melainkan turbulensi kantong udara panas-dingin di atmosfer Bumi yang membiaskan berkas cahaya bintang ratusan kali per detik! Di puncak gunung terbaik sekalipun (seperti Mauna Kea atau Gurun Atacama), turbulensi atmosfer membatasi ketajaman teleskop darat (*seeing*) sekitar $0{,}5''$–$1{,}0''$—bahkan untuk teleskop berdiameter $10\text{ m}$ yang secara teori punya batas difraksi $0{,}014''$!

Solusinya:
1. **Pergi ke luar angkasa** (Hubble, JWST, Chandra).
2. **Optika Adaptif (AO)** di darat: menembakkan laser natrium ke atmosfer atas untuk membuat "bintang pemandu buatan", mengukur distorsi atmosfer ribuan kali per detik, lalu menggerakkan aktuator di belakang cermin sekunder fleksibel untuk meluruskan kembali muka gelombang cahaya secara *real-time*!

### Detektor CCD & Rasio Sinyal-terhadap-Derau (SNR)
Kamera modern di teleskop tidak lagi memakai film kimia (yang hanya menangkap ~2% foton jatuh), melainkan **CCD (*Charge-Coupled Device*)** atau CMOS ilmiah yang memiliki **efisiensi kuantum ($QE$)** $> 80\text{–}95\%$!

Karena kedatangan foton mengikuti statistik Poisson, jika sinyal rata-rata berjumlah $N$ foton (tanpa derau lain), ketidakpastian statistik acaknya (*shot noise*) sebesar $\sqrt{N}$, sehingga **Signal-to-Noise Ratio**:
$$\text{SNR} = \frac{N}{\sqrt{N}} = \sqrt{N} \propto \sqrt{t_{\text{eksposur}}}$$
Artinya: untuk **menggandakan ketajaman statistik (SNR $2\times$)**, waktu pemotretan harus dinaikkan **$4\times$ lebih lama**!

### Interferometri: Menyulap Bumi Menjadi Satu Teleskop Raksasa
Dengan menggabungkan sinyal dari beberapa teleskop radio terpisah sejauh jarak maksimum (*baseline*) $B$ menggunakan jam atom super-presisi, resolusi sudut efektifnya ditentukan oleh $B$, bukan oleh diameter masing-masing piringan:
$$\theta_{\min} \approx 1{,}22\,\frac{\lambda}{B}$$
Pada tahun 2019, proyek **Event Horizon Telescope (EHT)** menggabungkan observatorium radio di seluruh belahan Bumi ($B \approx 10.700\text{ km}$) pada panjang gelombang $\lambda = 1{,}3\text{ mm}$, mencapai resolusi sekitar **20 mikrodetik busur**—cukup tajam untuk memotret "bayangan" lubang hitam supermasif di galaksi M87 dan pusat Bima Sakti Sgr A*!

> [!WARNING] Miskonsepsi Umum: "Interferometer Mengumpulkan Cahaya Seluas Baseline-nya"
> Interferometer memiliki **resolusi** setara teleskop raksasa berdiameter $B$, tetapi **daya kumpul cahayanya** tetap hanya sebesar *jumlah luas fisik* cermin/piringan yang benar-benar ada! Celah kosong di antara teleskop tidak ikut menangkap foton.

---

## 4. `[Jalur Lanjut]` Era Astronomi Multi-Messenger

Pada 17 Agustus 2017 (peristiwa **GW170817**), sejarah baru sains terbuka: detektor gelombang gravitasi **LIGO dan Virgo** menangkap riak ruang-waktu dari tabrakan dua bintang neutron di galaksi NGC 4993 ($d \approx 40\text{ Mpc}$), diikuti 1,7 detik kemudian oleh kilatan sinar gamma (*Fermi/INTEGRAL*) dan pengamatan optik/IR **kilonova** oleh puluhan teleskop dunia!

Empat "kurir kosmik" utama **Astronomi Multi-Messenger** masa kini:
1. **Foton Elektromagnetik**: Dari radio (ALMA, VLA, SKA), inframerah (JWST), optik (VLT, Rubin/LSST), hingga sinar-X (Chandra, eROSITA) dan gamma (Fermi).
2. **Gelombang Gravitasi**: Riak kelengkungan ruang-waktu yang merambat dengan laju $c$ saat dua massa kompak (lubang hitam atau bintang neutron) saling mengitari dan bergabung (LIGO, Virgo, KAGRA, dan misi masa depan LISA). Menembus debu dan materi apa pun tanpa terhalang!
3. **Neutrino Astrofisika**: Partikel nyaris tak bermassa yang berinteraksi sangat lemah sehingga lolos langsung dari inti fusi Matahari, inti ledakan supernova (SN 1987A), dan jet blazar (dideteksi di bawah es Antartika oleh **IceCube**).
4. **Sinar Kosmik (*Cosmic Rays*)**: Proton dan inti atom berenergi ultra-tinggi yang dipercepat oleh gelombang kejut supernova dan inti galaksi aktif (observatorium Pierre Auger).

---

## Contoh Terbimbing

### Contoh 1 · Resolusi Teleskop Hubble vs. Teleskop Radio Tunggal vs. EHT
Hitung batas difraksi ($\theta_{\min}''$) pada:
(a) **Teleskop Antariksa Hubble** ($D = 2{,}4\text{ m}$) pada cahaya tampak $\lambda = 500\text{ nm} = 5{,}0 \times 10^{-7}\text{ m}$.
(b) **Teleskop Radio Arecibo/FAST** ($D = 300\text{ m}$) pada garis hidrogen $\lambda = 21\text{ cm} = 0{,}21\text{ m}$.
(c) **Event Horizon Telescope (EHT)** ($B = 10.700\text{ km}$) pada $\lambda = 1{,}3\text{ mm} = 1{,}3 \times 10^{-3}\text{ m}$.

**Perhitungan:**
Gunakan $\theta_{\min}'' = 251.643'' \cdot (\lambda / D)$:
- **Hubble:**
  $$\theta_{\text{HST}} = 251.643'' \times \frac{5{,}0 \times 10^{-7}}{2{,}4} \approx \mathbf{0{,}052''}$$
- **Radio Tunggal $300\text{ m}$:**
  $$\theta_{\text{Radio}} = 251.643'' \times \frac{0{,}21}{300} \approx \mathbf{176'' \approx 2{,}9'}$$
  (Meskipun piringannya 300 meter, ketajamannya masih $5\times$ lebih buram dari mata manusia!)
- **EHT ($10.700\text{ km} = 1{,}07 \times 10^7\text{ m}$):**
  $$\theta_{\text{EHT}} = 251.643'' \times \frac{1{,}3 \times 10^{-3}}{1{,}07 \times 10^7} \approx 3{,}06 \times 10^{-5}\text{''} \approx \mathbf{30{,}6\text{ mikrodetik busur}}$$
  *(Catatan: angka praktis EHT $\sim 20\,\mu\text{as}$ memakai faktor $\lambda/B \approx 1{,}2 \times 10^{-10}\text{ rad}$ untuk resolusi komponen Fourier terpanjang!)*

---

## Cek Pemahaman (Active Recall)

1. Teleskop Keck (diameter cermin $10\text{ m}$) dibandingkan dengan teleskop amatir berdiameter $1\text{ m}$. Berapa kali lebih banyak foton yang dikumpulkan Keck per detik, dan berapa kali lebih tajam batas difraksi teoritisnya?
<details>
<summary>Lihat Pembahasan</summary>

- Daya kumpul sebanding dengan $D^2$: $(10 / 1)^2 = \mathbf{100\text{ kali lebih banyak cahaya}}$!
- Batas difraksi berbanding terbalik dengan $D$: $\theta_{\min} \propto 1/D$, sehingga Keck secara teoritis **$10\times$ lebih tajam** (tetapi di permukaan Bumi harus dibantu Optika Adaptif agar tidak kalah oleh *seeing* atmosfer!).

</details>

2. Mengapa cermin utama JWST berwarna kuning keemasan (berlapis emas) sedangkan cermin teleskop optik biasa berwarna perak/aluminium?
<details>
<summary>Lihat Pembahasan</summary>

JWST mengamati terutama di pita **inframerah** ($\lambda = 0{,}6\text{–}28\,\mu\text{m}$). Aluminium hanya memantulkan ~85–90% cahaya di inframerah, sedangkan **emas memantulkan $> 98\%$ cahaya inframerah**, meskipun ia menyerap cahaya biru sehingga tampak keemasan di mata kita!

</details>

---

## Latihan Mandiri

**1. (Level A · Perbesaran & Okuler)** Sebuah teleskop refraktor memiliki panjang fokus objektif $f_{\text{obj}} = 1.000\text{ mm}$. Jika kamu memasang lensa okuler berfokus $f_{\text{ok}} = 25\text{ mm}$ lalu menggantinya dengan $f_{\text{ok}} = 10\text{ mm}$, berapa perbesaran masing-masing konfigurasi?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

- Dengan okuler $25\text{ mm}$: $M = 1.000 / 25 = \mathbf{40\times}$.
- Dengan okuler $10\text{ mm}$: $M = 1.000 / 10 = \mathbf{100\times}$.

</details>

**2. (Level B · Waktu Pengamatan &amp; SNR)** Sebuah teleskop kecil berdiameter $0{,}5\text{ m}$ membutuhkan waktu pemotretan $4\text{ jam}$ untuk mendeteksi sebuah galaksi redup pada tingkat kejernihan (SNR) tertentu. Andaikan memakai teleskop raksasa berdiameter $10\text{ m}$ (dengan efisiensi CCD yang sama, abaikan derau latar langit), kira-kira berapa menit waktu yang diperlukan untuk mengumpulkan jumlah foton yang sama?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Laju foton sebanding dengan luas apertur ($\propto D^2$). Rasio luasnya:
$$\frac{A_{10\text{m}}}{A_{0{,}5\text{m}}} = \left(\frac{10}{0{,}5}\right)^2 = 20^2 = 400$$
Karena mengumpulkan foton $400\times$ lebih cepat, waktu yang dibutuhkan hanya:
$$t = \frac{4\text{ jam}}{400} = 0{,}01\text{ jam} = 0{,}6\text{ menit} = \mathbf{36\text{ detik}}$$

</details>

**3. (Level C · Resolusi Eksoplanet Langsung)** Dapatkah Teleskop Hubble ($D = 2{,}4\text{ m}$, $\lambda = 500\text{ nm}$) memisahkan titik cahaya sebuah planet mirip Bumi yang berjarak $1\text{ AU}$ dari bintang induknya jika sistem bintang itu terletak sejauh $10\text{ pc}$ dari Bumi? (Bandingkan sudut pisah planet–bintang dengan batas difraksi Hubble!)
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Sudut pisah fisik $1\text{ AU}$ pada jarak $d = 10\text{ pc}$ (ingat definisi parsec: $1\text{ AU}$ pada $1\text{ pc}$ tepat $1''$!):
$$\theta_{\text{planet}} = \frac{1\text{ AU}}{10\text{ pc}} = \mathbf{0{,}10''}$$
Sementara batas difraksi Hubble di $\lambda = 500\text{ nm}$ adalah $\theta_{\min} \approx 0{,}052'' < 0{,}10''$!
**Secara geometri resolusi sudut**, Hubble sebenarnya *cukup tajam* untuk memisahkan posisi sudutnya. Masalah nyatanya bukan resolusi—melainkan **rasio kontras kecerlangan**: bintang induk $10^{10}$ kali lebih terang daripada planetnya sehingga cincin difraksi bintang membanjiri cahaya planet, itulah mengapa diperlukan instrumen **koronagraf**!

</details>

---

## Rangkuman

- Teleskop reflektor bercermin mendominasi astronomi modern karena bebas aberasi kromatik dan dapat dibangun sangat besar secara tersegmentasi.
- Tiga tolok ukur teleskop: daya kumpul ($\propto D^2$), perbesaran ($f_{\text{obj}}/f_{\text{ok}}$), dan batas difraksi ($\theta_{\min} = 1{,}22\,\lambda/D$).
- Optika adaptif mengoreksi *seeing* atmosfer, interferometri menggabungkan banyak teleskop untuk resolusi tajam, dan astronomi multi-messenger memadukan foton, gelombang gravitasi, neutrino, serta sinar kosmik.

**Langkah berikutnya:** Kini kita memiliki mata dan instrumen yang lengkap! Mari terapkan seluruh alat fisika orbit dan radiasi kita ke rumah terdekat kita dahulu dalam **Bagian III** di [Bab 10 · Arsitektur & Planet Tata Surya](../03-tata-surya-dan-eksoplanet/11-arsitektur-tata-surya.md).
