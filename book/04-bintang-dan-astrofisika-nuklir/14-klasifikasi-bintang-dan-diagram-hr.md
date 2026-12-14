---
title: "Bab 13 · Klasifikasi Bintang & Diagram H-R"
part: "Bagian IV · Bintang & Astrofisika Nuklir"
chapter: "Bab 13"
level: "Dasar → Lanjut"
readingTime: "24 menit"
prerequisites: "Bab 6, Bab 7 & Bab 8"
---

# Bab 13 · Klasifikasi Bintang & Diagram H-R

Pada akhir abad ke-19, **Annie Jump Cannon**, **Cecilia Payne-Gaposchkin**, dan para astronom wanita di Observatorium Harvard (*Harvard Computers*) menelaah ratusan ribu pelat spektrum bintang. Mereka menyusun urutan kelas spektral yang ikonik—**O, B, A, F, G, K, M**—dan Payne membuktikan suatu fakta revolusioner: bintang-bintang bukan terbuat dari campuran logam berat seperti Bumi, melainkan hampir seragam terdiri atas **hidrogen (~71% massa) dan helium (~27%)**, dan perbedaan garis spektrum antar bintang terutama disebabkan oleh **suhu**, bukan komposisi kimia!

Tak lama kemudian, **Ejnar Hertzsprung** dan **Henry Norris Russell** memetakan luminositas bintang terhadap suhu permukaannya, melahirkan grafik paling terkenal dan paling ampuh di seluruh astrofisika: **Diagram Hertzsprung–Russell (H–R)**. Bab ini mengajakmu membaca peta bintang tersebut dan menggunakan **Eksplorer Diagram H–R Interaktif** di akhir bab.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Mengurutkan kelas spektral Harvard (**O–B–A–F–G–K–M**, ditambah katai coklat L, T, Y) berdasarkan suhu permukaan dan ciri garis spektralnya.
2. Membaca wilayah utama **Diagram H–R**: Deret Utama (*Main Sequence*), Raksasa Merah, Super-raksasa, dan Katai Putih, serta membaca garis radius konstan.
3. Memahami **Kelas Luminositas Yerkes (I–V)** dan metode **Paralaks Spektroskopis** untuk mengukur jarak bintang jauh.
4. Menggunakan **Hubungan Massa–Luminositas ($L \propto M^{3{,}5}$)** untuk memperkirakan masa hidup bintang di Deret Utama.

---

## 1. Klasifikasi Spektral OBAFGKM (Suhu, Bukan Komposisi)

Awalnya bintang diklasifikasikan A, B, C, ... berdasarkan kuat garis hidrogen. Setelah disadari bahwa kekuatan garis spektrum diatur oleh suhu permukaan (Persamaan Boltzmann–Saha, Bab 8), urutannya disusun ulang dari **terpanas ke terdingin**:

> **O — B — A — F — G — K — M** *(dan L — T — Y untuk katai coklat ultra-dingin)*

| Kelas | Suhu Efektif ($T_{\text{eff}}$) | Warna Tampak | Ciri Garis Spektrum Dominan | Contoh Terkenal |
| :--- | :--- | :--- | :--- | :--- |
| **O** | $> 30.000\text{ K}$ | Biru-ungu | Helium terionisasi ($\text{He}\,\text{II}$), UV amat kuat | Mintaka, Naos |
| **B** | $10.000\text{–}30.000\text{ K}$ | Biru-putih | Helium netral ($\text{He}\,\text{I}$), H mulai muncul | Rigel, Spica |
| **A** | $7.500\text{–}10.000\text{ K}$ | Putih | **Garis Balmer Hidrogen terkuat** | Sirius A, Vega |
| **F** | $6.000\text{–}7.500\text{ K}$ | Putih-kuning | Hidrogen melemah; logam terionisasi ($\text{Ca}\,\text{II}$) | Procyon, Canopus |
| **G** | $5.200\text{–}6.000\text{ K}$ | Kuning-putih | $\text{Ca}\,\text{II}$ kuat, banyak garis logam netral ($\text{Fe}\,\text{I}$) | **Matahari (G2V)**, Alpha Cen A |
| **K** | $3.700\text{–}5.200\text{ K}$ | Jingga | Garis logam netral amat kuat, pita CH mulai ada | Arcturus, Aldebaran |
| **M** | $2.400\text{–}3.700\text{ K}$ | Merah | Pita molekul **Titanium Oksida ($\text{TiO}$)** | Proxima Centauri, Betelgeuse |

Setiap huruf dibagi lagi menjadi 10 subkelas dari `0` (terpanas) ke `9` (terdingin). Jadi Matahari bertipe **G2** (lebih panas sedikit dari G5, lebih dingin dari G0).

---

## 2. Membaca Diagram Hertzsprung–Russell (H–R)

![Diagram H-R dan Wilayah Bintang](../assets/diagrams/diagram-hr-struktur.svg)

Hati-hati pada **aturan konvensi sumbu horizontal** Diagram H–R:
- **Sumbu X**: Suhu efektif $T_{\text{eff}}$ (atau kelas spektral OBAFGKM / indeks warna $B - V$) diplot **TERBALIK**: **panas di KIRI, dingin di KANAN**!
- **Sumbu Y**: Luminositas ($L / L_\odot$) dalam skala logaritmik (atau Magnitudo Mutlak $M_V$): **terang di ATAS, redup di BAWAH**.

Saat ribuan bintang diplot, bintang-bintang *tidak tersebar acak*, melainkan mengelompok ke empat zona jelas:

1. **Deret Utama (*Main Sequence* — Kelas Luminositas V)**: Pita diagonal membentang dari kiri-atas (panas & amat terang) ke kanan-bawah (dingin & amat redup). Sekitar **90% seluruh bintang** di alam semesta berada di sini, sedang membakar hidrogen menjadi helium di intinya! Matahari adalah bintang **G2V**.
2. **Raksasa Merah (*Red Giants* — Kelas III)**: Di kanan-atas (dingin $\sim 3.500\text{–}5.000\text{ K}$, tetapi terang $10^2\text{–}10^3\,L_\odot$). Mengingat hukum Stefan–Boltzmann $L = 4\pi R^2 \sigma T^4$, agar bintang dingin bisa begitu terang, **radiusnya harus puluhan kali Matahari!**
3. **Super-raksasa (*Supergiants* — Kelas Ia/Ib)**: Paling atas diagram ($10^4\text{–}10^6\,L_\odot$). Betelgeuse (M1–2 Ia) dan Rigel (B8 Ia) memiliki ukuran ratusan hingga seribu kali Matahari!
4. **Katai Putih (*White Dwarfs* — D)**: Di kiri-bawah (panas $\sim 10.000\text{–}40.000\text{ K}$, namun amat redup $10^{-2}\text{–}10^{-4}\,L_\odot$). Artinya permukaannya amat kecil—**seukuran planet Bumi** ($R \sim 0{,}01\,R_\odot$)!

### Garis Radius Konstan & Paralaks Spektroskopis
Karena $\log L = 2 \log R + 4 \log T + \text{konstan}$, pada Diagram H–R log-log, bintang berjari-jari sama terletak di garis miring dari kiri-atas ke kanan-bawah: makin ke **kanan-atas**, makin **raksasa** radius bintangnya; makin ke **kiri-bawah**, makin **mungil** radiusnya.

**Paralaks Spektroskopis** memanfaatkan kelas spektral (menentukan $T$) dan lebar garis spektrum (pelebaran tekanan membedakan katai Kelas V yang rapat dari raksasa Kelas III yang renggang!) untuk menebak posisi bintang di Diagram H–R, membaca luminositas ($M_V$), lalu menghitung jaraknya dari $m_V - M_V$ meski bintang terlalu jauh untuk diukur paralaks trigonometrinya!

---

## 3. Hubungan Massa–Luminositas & Umur Deret Utama

Ketika menimbang bintang-bintang biner di Deret Utama, ditemukan hukum empiris paling penting dalam evolusi bintang: **luminositas bintang deret utama sangat sensitif terhadap massanya!** Untuk rentang massa menengah ($0{,}43\,M_\odot \lesssim M \lesssim 20\,M_\odot$):

$$\frac{L}{L_\odot} \approx \left(\frac{M}{M_\odot}\right)^{3{,}5}$$

*(Pada bintang bermassa sangat rendah $<0{,}4\,M_\odot$, eksponennya $\sim 2{,}3$; pada bintang amat masif $>20\,M_\odot$ yang didominasi tekanan radiasi, eksponen melandai mendekati $\sim 1{,}0\text{–}1{,}5$ melalui batas Eddington.)*

> [!WARNING] Miskonsepsi Umum: "Bintang Lebih Masif Hidup Lebih Lama Karena Bahan Bakarnya Lebih Banyak"
> Ini adalah kebalikan dari kenyataan! Umur deret utama ($\tau_{\text{MS}}$) sebanding dengan **cadangan energi bahan bakar ($\propto M$)** dibagi **laju pembakaran energinya ($\propto L$)**:
> $$\tau_{\text{MS}} \propto \frac{M}{L} \propto \frac{M}{M^{3{,}5}} = M^{-2{,}5} \implies \tau_{\text{MS}} \approx 10^{10}\text{ tahun} \left(\frac{M}{M_\odot}\right)^{-2{,}5}$$
> Bintang bermassa $10\,M_\odot$ membakar bahan bakarnya $>3.000\times$ lebih rakus daripada Matahari sehingga habis hanya dalam $\sim 30\text{ juta tahun}$—ibarat mobil sport boros bensin! Sebaliknya, katai merah $0{,}1\,M_\odot$ bisa menyala stabil selama **triliunan tahun** (jauh lebih tua dari umur alam semesta saat ini)!

---

## 4. `[Jalur Lanjut]` Batas Eddington & Titik Mati Gugus Bintang

Mengapa tidak ada bintang bermassa $1.000\,M_\odot$? Jika massa terlalu besar, luminositas radiasi keluar menjadi begitu dahsyat hingga **tekanan radiasi foton** yang mendorong lapisan gas luar melampaui tarikan gravitasi ke dalam! Ambang batas keseimbangan ini disebut **Luminositas Eddington ($L_{\text{Edd}}$)**:

$$L_{\text{Edd}} = \frac{4\pi G M c}{\kappa_{\text{es}}} \approx 3{,}2 \times 10^4\,L_\odot \left(\frac{M}{M_\odot}\right)$$

dengan $\kappa_{\text{es}} \approx 0{,}04\text{ m}^2/\text{kg}$ adalah opasitas hamburan elektron (Thomson) pada hidrogen terionisasi penuh. Karena $L_{\text{Edd}} \propto M$, di sekitar $M \gtrsim 150\text{–}300\,M_\odot$ bintang langsung meniup lepas selubung luarnya oleh angin radiasi!

Sementara itu, dalam **Gugus Bintang (*Star Clusters*)**, seluruh bintang lahir hampir bersamaan dengan jarak yang sama dari Bumi. Ketika semua bintang gugus diplot ke Diagram H–R, bintang bermassa paling besar sudah lebih dulu kehabisan hidrogen dan membelok ke kanan menjadi raksasa merah! Titik belok tepat di Deret Utama tersebut (**Main-Sequence Turnoff Point**) langsung berfungsi sebagai **jam penentu usia gugus bintang** paling akurat.

---

## Contoh Terbimbing

### Contoh 1 · Menentukan Usia Deret Utama Berbagai Bintang
Matahari memiliki masa hidup deret utama $\tau_\odot \approx 10^{10}\text{ tahun}$ ($10\text{ Gyr}$). Hitung perkiraan masa hidup deret utama untuk:
(a) **Sirius A** ($M = 2{,}06\,M_\odot$, $L = 25{,}4\,L_\odot$ — pakai data teramati langsung $M/L$ dan bandingkan dengan pangkat $-2{,}5$!).
(b) **Bintang O masif** bermassa $25\,M_\odot$ ($L \approx 80.000\,L_\odot$).

**Perhitungan:**
- **Sirius A:**
  - Dari rumus perkiraan $M^{-2{,}5}$: $\tau \approx 10\text{ Gyr} \times (2{,}06)^{-2{,}5} \approx \mathbf{1{,}64\text{ Gyr}}$.
  - Dari data aktual $M/L$: $\tau \approx 10\text{ Gyr} \times (2{,}06 / 25{,}4) \approx \mathbf{0{,}81\text{ Gyr}}$ (lebih akurat karena eksponen efektif di rentang ini sedikit berbeda dan Sirius A mulai berevolusi!).
- **Bintang $25\,M_\odot$:**
  $$\tau \approx 10^{10}\text{ tahun} \times \frac{25}{80.000} \approx \mathbf{3{,}1 \times 10^6\text{ tahun} \ (3{,}1\text{ juta tahun!})}$$
  Bintang masif lahir, bersinar benderang, dan meledak sebelum dinosaurus sempat berkembang biak selama satu periode geologi!

---

## Cek Pemahaman (Active Recall)

1. Dua bintang sama-sama memiliki kelas spektral G2 ($T \approx 5.800\text{ K}$), tetapi satu bertipe **G2V** dan satu lagi bertipe **G2Ia**. Manakah yang lebih terang, manakah yang lebih besar ukurannya, dan bagaimana membedakan spektrum keduanya?
<details>
<summary>Lihat Pembahasan</summary>

Keduanya bersuhu permukaan sama ($\sim 5.800\text{ K}$), sehingga keduanya memancarkan fluks yang sama per meter persegi. Namun **G2Ia** adalah **Super-raksasa**, jauh lebih terang dan berukuran ratusan kali lebih besar dibanding bintang deret utama **G2V** seperti Matahari! Di spektrum, atmosfer bintang G2Ia amat renggang sehingga garis serapannya **sangat sempit dan tajam**, sedangkan di G2V bertekanan tinggi garis serapannya mengalami **pelebaran tekanan**.

</details>

2. Kamu memfoto Diagram H–R dua gugus bintang: Gugus A masih memiliki banyak bintang biru Tipe O dan B di Deret Utama, sedangkan Gugus B hanya memiliki bintang Deret Utama dari Tipe F, G, K, M dengan banyak Raksasa Merah. Gugus manakah yang jauh lebih tua?
<details>
<summary>Lihat Pembahasan</summary>

**Gugus B jauh lebih tua!** Semua bintang Tipe O, B, dan A bermassa besar di Gugus B sudah kehabisan bahan bakar hidrogen dan keluar dari Deret Utama (menjadi raksasa merah atau objek kompak), sementara Gugus A usianya masih muda (kurang dari beberapa puluh juta tahun).

</details>

---

## Latihan Mandiri

**1. (Level A · Kelas Spektral)** Urutkan empat bintang berikut dari suhu permukaan **tertinggi ke terendah**: Rigel (B8), Matahari (G2), Vega (A0), Proxima Centauri (M5).
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Ikuti urutan O–B–A–F–G–K–M:
**Rigel (B8, ~12.100 K) → Vega (A0, ~9.600 K) → Matahari (G2, ~5.778 K) → Proxima Centauri (M5, ~3.040 K)**.

</details>

**2. (Level B · Skala Massa–Luminositas)** Bintang deret utama X memiliki massa $3{,}0\,M_\odot$ dan berada pada jarak $20\text{ pc}$. Dengan asumsi $L/L_\odot = (M/M_\odot)^{3{,}5}$ dan $M_{\text{bol},\,\odot} = +4{,}74$:
(a) Berapa luminositas bintang X dalam satuan $L_\odot$?
(b) Berapa perkiraan magnitudo mutlak bolometrik ($M_{\text{bol}}$) dan magnitudo tampak bolometriknya ($m_{\text{bol}}$)?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) $L / L_\odot = 3{,}0^{3{,}5} \approx \mathbf{46{,}8\,L_\odot}$.

(b) $M_{\text{bol}} = 4{,}74 - 2{,}5 \log_{10}(46{,}8) \approx 4{,}74 - 2{,}5(1{,}670) \approx \mathbf{+0{,}56}$.
Dari Modulus Jarak pada $d = 20\text{ pc}$:
$$m_{\text{bol}} = M_{\text{bol}} + 5\log_{10}(20) - 5 = 0{,}56 + 6{,}51 - 5 \approx \mathbf{+2{,}07}$$

</details>

**3. (Level C · Umur Gugus &amp; Titik Belok)** Pada suatu gugus bola (*globular cluster*), titik belok Deret Utama (*turnoff point*) terlihat pada bintang ber-luminositas sekitar $L = 1{,}5\,L_\odot$ dan massa $M \approx 0{,}85\,M_\odot$. Perkirakan usia gugus bintang tersebut!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Titik belok adalah tempat di mana bintang bermassa $M$ baru saja menghabiskan seluruh masa hidup Deret Utamanya:
$$\tau_{\text{gugus}} \approx 10\text{ Gyr} \times (0{,}85)^{-2{,}5} \approx 10 \times 1{,}50 \approx \mathbf{15\text{ Gyr}}$$
(Dengan model evolusi bintang detail termasuk fraksi inti konvektif & metalisitas rendah Populasi II, usia gugus bola tertua terukur presisi sekitar $12\text{–}13\text{ Gyr}$, sangat konsisten dengan usia alam semesta $13{,}8\text{ Gyr}$!).

</details>

---

## Rangkuman

- Urutan spektral Harvard O–B–A–F–G–K–M mengurutkan suhu bintang dari $>30.000\text{ K}$ hingga $\sim 2.400\text{ K}$.
- Diagram H–R mengelompokkan bintang ke Deret Utama (90%), Raksasa, Super-raksasa, dan Katai Putih; garis miringnya menunjukkan radius bintang.
- Bintang bermassa tinggi jauh lebih terang ($L \propto M^{3{,}5}$) sehingga menghabiskan bahan bakarnya jauh lebih cepat ($\tau \propto M^{-2{,}5}$).

**Langkah berikutnya:** Klik dan eksplorasi bintang-bintang nyata pada **Eksplorer Diagram H–R** di bawah ini (bandingkan radius katai putih Sirius B dengan super-raksasa Betelgeuse!), lalu selami apa yang sebenarnya menyala di dalam perut bintang pada [Bab 14 · Struktur Internal & Fusi Bintang](./15-struktur-internal-dan-fusi-bintang.md).
