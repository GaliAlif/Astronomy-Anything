---
title: "Bab 2 · Bola Langit & Tata Koordinat"
part: "Bagian I · Langit, Waktu & Mekanika Orbit"
chapter: "Bab 2"
level: "Dasar → Menengah"
readingTime: "25 menit"
prerequisites: "Bab 1 · Trigonometri dasar"
---

# Bab 2 · Bola Langit & Tata Koordinat

Berdirilah di lapangan terbuka pada malam cerah tanpa polusi cahaya. Saat menengadah, bintang-bintang tampak seperti titik cahaya yang menempel pada sebuah kubah raksasa yang berputar perlahan mengelilingi Bumi. Tentu saja kita tahu jarak bintang-bintang itu berbeda-beda; namun karena jaraknya amat jauh, mata kita tidak menangkap kedalaman 3D-nya—hanya **arah** di langit.

Model khayalan berupa bola raksasa berjari-jari tak terhingga yang berpusat di pengamat inilah yang disebut **bola langit (*celestial sphere*)**. Menguasai geometri bola langit memungkinkanmu memprediksi kapan rasi Orion terbit, ke arah mana teleskop harus diarahkan, dan mengapa pengamat di Jakarta melihat langit yang berbeda dari pengamat di Tokyo.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menjelaskan komponen utama bola langit lokal (*zenith*, *nadir*, *horizon*, *meridian*, kutub langit, dan ekuator langit).
2. Membedakan dua sistem koordinat utama: **Sistem Horizon** (azimut & ketinggian) dan **Sistem Ekuator** (asensio rekta & deklinasi), serta mengenal sistem **Ekliptika** dan **Galaktik**.
3. Menentukan bintang **sirkumpolar**, bintang yang tidak pernah terbit, dan ketinggian kulminasi atas/bawah di lintang $\phi$ tertentu.
4. Menggunakan segitiga bola astronomi untuk mengonversi koordinat ekuator menjadi horizon (Jalur Menengah–Lanjut).

---

## 1. Geometri Bola Langit dan Pengamat

![Bola Langit dan Ekuator Langit](../assets/diagrams/bola-langit.svg)

Bayangkan kamu berdiri di permukaan Bumi pada lintang geografis $\phi$ (positif untuk Lintang Utara, negatif untuk Lintang Selatan). Titik-titik acuan berikut melekat pada **lokasi pengamat**:

- **Zenith ($Z$)**: Titik tepat di atas kepalamu (perpanjangan garis vertikal ke atas).
- **Nadir ($Na$)**: Titik tepat di bawah kakimu, berlawanan $180^\circ$ dengan zenith.
- **Horizon Sejati**: Lingkaran besar pada bola langit yang tegak lurus terhadap garis Zenith–Nadir.
- **Meridian Pengamat**: Lingkaran besar yang melewati titik Utara ($U$), Zenith ($Z$), Selatan ($S$), dan Nadir ($Na$). Ketika sebuah benda langit melintasi meridian bagian atas, ia mencapai posisi tertingginya di langit (**kulminasi atas** / transit).

Sementara itu, kerangka acuan berikut melekat pada **rotasi Bumi**, bukan pada horizon lokalmu:

- **Kutub Langit Utara (KLU / *NCP*) & Selatan (KLS / *SCP*)**: Perpanjangan sumbu rotasi Bumi ke bola langit. Di dekat KLU saat ini terdapat bintang Polaris ($\alpha$ Ursae Minoris).
- **Ekuator Langit (*Celestial Equator*)**: Lingkaran besar proyeksi ekuator Bumi ke bola langit, tegak lurus sumbu KLU–KLS.

### Identitas Emas Pengamat
Perhatikan gambar bola langit di atas. Dari kesebangunan segitiga sudut di Bumi yang berbentuk bulat, sudut antara Kutub Langit Utara (atau Selatan, jika di belahan Bumi selatan) dengan horizon tepat sama dengan **lintang pengamat** $|\phi|$:

$$h_{\text{Kutub}} = |\phi|$$

Artinya:
- Di **Ekuator ($\phi = 0^\circ$)**: KLU tepat di horizon Utara dan KLS di horizon Selatan. Semua bintang terbit tegak lurus horizon dan berada di atas horizon selama tepat 12 jam!
- Di **Kutub Utara ($\phi = +90^\circ$)**: KLU berada di Zenith. Tidak ada bintang yang terbit atau terbenam; seluruh bintang belahan langit utara berputar sejajar horizon sepanjang malam.
- Di **Bandung/Jakarta ($\phi \approx -6{,}9^\circ$ LS)**: KLS berada $6{,}9^\circ$ di atas horizon Selatan, sementara KLU tenggelam $6{,}9^\circ$ di bawah horizon Utara.

---

## 2. Sistem Koordinat Langit

Untuk memberi "alamat" sebuah bintang, kita memakai dua pasang sudut—mirip bujur dan lintang di peta Bumi:

### A. Sistem Koordinat Horizon (Lokal & Berubah Setiap Detik)
Berbasis horizon pengamat:
- **Azimut ($A$)**: Sudut sepanjang horizon diukur searah jarum jam dari Utara ($U = 0^\circ$, Timur $= 90^\circ$, Selatan $= 180^\circ$, Barat $= 270^\circ$). *(Catatan: beberapa buku klasik mengukur azimut dari Selatan; selalu periksa konvensinya!)*
- **Ketinggian / Altitude ($h$ atau $a$)**: Sudut dari horizon menuju zenith ($0^\circ$ di horizon, $+90^\circ$ di zenith, negatif jika di bawah horizon). Komplemennya adalah **jarak zenith** $z = 90^\circ - h$.

**Kelebihan:** Langsung memberi tahu ke arah kompas mana menoleh dan seberapa tinggi mendongak.  
**Kekurangan:** Nilai $(A, h)$ untuk bintang yang sama terus berubah seiring rotasi Bumi dan berbeda bagi pengamat di kota lain!

### B. Sistem Koordinat Ekuator (Global & Tetap untuk Peta Bintang)
Berbasis ekuator langit:
- **Deklinasi ($\delta$, *Declination*)**: Padanan garis lintang di langit—sudut dari ekuator langit ke utara ($0^\circ$ hingga $+90^\circ$ di KLU) atau selatan (hingga $-90^\circ$ di KLS).
- **Asensio Rekta ($\alpha$ atau RA, *Right Ascension*)**: Padanan garis bujur—diukur ke arah timur sepanjang ekuator langit dari **Titik Aries / Titik Musim Semi ($\Upsilon$ / *Vernal Equinox*)**, tempat Matahari melintasi ekuator dari selatan ke utara sekitar 20–21 Maret.
  - Satuan RA biasanya memakai **jam, menit, detik** ($0^\text{h}$ sampai $24^\text{h}$), di mana $1^\text{h} = 360^\circ / 24 = 15^\circ$.

**Mengapa bintang tetap punya koordinat $(\alpha, \delta)$ nyaris konstan?** Karena seluruh bola langit berputar bersama. Namun perhatikan: Bumi mengalami **presesi ekuinoks** (goyangan gasing sumbu Bumi berperiode $\approx 25.772\text{ tahun}$), sehingga katalog bintang modern selalu mencantumkan **epok** acuan, umumnya **J2000.0**.

### C. Dua Sistem Lain yang Sering Dipakai Astronom
1. **Sistem Ekliptika $(\lambda, \beta)$**: Menggunakan bidang orbit Bumi mengelilingi Matahari (**ekliptika**) sebagai bidang dasar. Ekliptika miring sebesar $\varepsilon \approx 23{,}44^\circ$ (*obliquity of the ecliptic*) terhadap ekuator langit. Sangat praktis untuk dinamika Tata Surya!
2. **Sistem Galaktik $(l, b)$**: Menggunakan bidang cakram Galaksi Bima Sakti sebagai ekuator ($b = 0^\circ$), dengan bujur galaktik $l = 0^\circ$ mengarah ke pusat Bima Sakti di rasi Sagitarius. Sangat praktis untuk riset struktur galaksi dan kosmologi (supaya terhindar dari "Zona Penghindaran" debu cakram di $|b| < 10^\circ$).

> [!WARNING] Miskonsepsi Umum: "Musim Terjadi Karena Bumi Mendekat ke Matahari"
> Banyak orang mengira musim panas terjadi ketika Bumi berada di perihelion. Faktanya, eksentrisitas orbit Bumi sangat kecil ($e \approx 0{,}0167$, perbedaan jarak hanya ~3,3%), dan **perihelion Bumi justru terjadi awal Januari** (musim dingin di belahan Utara!). Musim murni disebabkan oleh **kemiringan sumbu Bumi $23{,}44^\circ$**: saat Matahari berdeklinasi $+23{,}44^\circ$ (Juni), sinar Matahari jatuh lebih tegak di belahan Utara dan siang berlangsung lebih lama.

---

## 3. Kondisi Bintang Sirkumpolar & Kulminasi

Ketika bola langit berputar, sebuah bintang berdeklinasi $\delta$ menempuh lingkaran sejajar ekuator langit. Dari geometri meridian (silakan gambar irisan lingkaran meridian utara–zenith–selatan di kertasmu!):

- **Tinggi kulminasi atas** (ketika bintang di sisi terdekat zenith pada meridian):
  $$h_{\text{atas}} = 90^\circ - |\phi - \delta|$$
- **Tinggi kulminasi bawah** (ketika bintang berada di seberang kutub langit, $12^\text{h}$ kemudian):
  $$h_{\text{bawah}} = |\phi + \delta| - 90^\circ \quad \text{(bermakna jika kutub yang sejenis terlihat)}$$

Mari cek batas **bintang sirkumpolar** (bintang yang berputar mengitari kutub langit tanpa pernah menyentuh horizon—selalu di atas horizon sepanjang tahun!):
Untuk belahan Bumi utara ($\phi > 0$), bintang utara ($\delta > 0$) tidak pernah terbenam jika jarak sudutnya ke KLU ($90^\circ - \delta$) lebih kecil daripada ketinggian KLU di atas horizon ($\phi$):

$$90^\circ - \delta < \phi \quad \Longleftrightarrow \quad \delta > 90^\circ - \phi$$

Secara umum untuk kedua belahan Bumi, bintang **sirkumpolar selalu terlihat** di lintang $\phi$ jika $\delta$ bertanda sama dengan $\phi$ dan:

$$|\delta| > 90^\circ - |\phi|$$

Sebaliknya, bintang yang bertanda **berlawanan** dengan $\phi$ tidak akan **pernah terbit** (*never rises*) jika $|\delta| > 90^\circ - |\phi|$.

---

## 4. `[Jalur Lanjut]` Segitiga Bola & Transformasi Koordinat

Untuk mengarahkan teleskop *alt-azimuth* secara otomatis ke bintang berkoordinat $(\alpha, \delta)$ pada waktu tertentu, kita mendefinisikan **Sudut Jam (*Hour Angle*, $H$ / HA)**: sudut yang telah ditempuh bintang sejak melewati kulminasi atas di meridian pengamat, diukur ke barat ($-12^\text{h}$ s.d. $+12^\text{h}$). Hubungannya dengan **Waktu Sideris Lokal (LST)** adalah:

$$H = \text{LST} - \alpha$$

Jika $H < 0$, bintang masih di langit timur (menuju meridian); jika $H = 0$, bintang tepat di meridian; jika $H > 0$, bintang di langit barat.

Pada bola langit, tiga titik—**Kutub Langit Utara ($P$)**, **Zenith ($Z$)**, dan **Bintang ($X$)**—membentuk **Segitiga Astronomi** dengan panjang sisi berupa busur sudut:
- $PZ = 90^\circ - \phi$
- $PX = 90^\circ - \delta$
- $ZX = 90^\circ - h$
- Sudut di $P$ adalah sudut jam $H$, dan sudut di $Z$ adalah $360^\circ - A$ (atau $A$ diukur dari utara).

Dengan menerapkan **Hukum Kosinus Segitiga Bola** ($\cos a = \cos b \cos c + \sin b \sin c \cos A$):

$$\sin h = \sin \phi \sin \delta + \cos \phi \cos \delta \cos H$$

$$\cos A = \frac{\sin \delta - \sin \phi \sin h}{\cos \phi \cos h}$$

*(Untuk memecahkan kuadran azimut tanpa ambigu: jika $\sin H > 0$, bintang di sisi barat sehingga $A > 180^\circ$; jika $\sin H < 0$, bintang di sisi timur sehingga $A < 180^\circ$.)*

> [!TIP] Cek Kasus Batas Rumus Transformasi
> Uji rumus $\sin h$ saat bintang tepat melintas di meridian ($H = 0 \implies \cos H = 1$):
> $$\sin h = \sin \phi \sin \delta + \cos \phi \cos \delta = \cos(\phi - \delta) = \sin(90^\circ - |\phi - \delta|)$$
> Langsung kembali ke rumus kulminasi atas $h = 90^\circ - |\phi - \delta|$! Pengecekan ini menjamin tidak ada tanda plus-minus yang tertukar.

---

## Contoh Terbimbing

### Contoh 1 · Mengamati Bintang Sirkumpolar di Boscha Lembang ($\phi = -6{,}8^\circ$)
Diketahui dua bintang terkenal:
- **Polaris** ($\delta = +89{,}3^\circ$)
- **Canopus** ($\delta = -52{,}7^\circ$)
- **Acrux / Salib Selatan** ($\delta = -63{,}1^\circ$)

Dari Observatorium Bosscha ($\phi = -6{,}8^\circ$ LS), manakah di antara ketiga bintang tersebut yang dapat terbit, dan berapa ketinggian kulminasi atas Canopus?

**Strategi Fisis & Perhitungan:**
1. Batas langit utara yang masih bisa terbit dari lintang selatan $\phi = -6{,}8^\circ$: bintang tidak akan pernah terbit jika $\delta > 90^\circ - |\phi| = 90^\circ - 6{,}8^\circ = +83{,}2^\circ$. Karena Polaris berdeklinasi $+89{,}3^\circ > +83{,}2^\circ$, **Polaris tidak pernah terlihat dari Bosscha** (ia selalu sekitar $6{,}1^\circ$ di bawah horizon utara!).
2. Batas sirkumpolar selatan di Bosscha adalah $\delta < -(90^\circ - 6{,}8^\circ) = -83{,}2^\circ$. Baik Canopus ($-52{,}7^\circ$) maupun Acrux ($-63{,}1^\circ$) masih terbit dan terbenam (tidak sirkumpolar dari Lembang, walaupun berada di atas horizon lebih dari 12 jam per hari!).
3. Kulminasi atas Canopus:
   $$h_{\text{atas}} = 90^\circ - |\phi - \delta| = 90^\circ - |-6{,}8^\circ - (-52{,}7^\circ)| = 90^\circ - 45{,}9^\circ = 44{,}1^\circ$$
   Karena $\delta$ lebih selatan daripada $\phi$, Canopus berkulminasi pada ketinggian **$44{,}1^\circ$ di atas horizon Selatan**.

### Contoh 2 · Mengonversi Posisi Objek ke Koordinat Horizon
Sebuah bintang dengan deklinasi $\delta = +20^\circ$ diamati dari kota berlintang $\phi = +40^\circ$ LU pada saat sudut jam $H = +2^\text{h}$ ($+30^\circ$ di barat meridian). Hitung ketinggian $h$ dan azimut $A$ bintang tersebut!

**Perhitungan:**
1. Ketinggian $h$:
   $$\sin h = \sin(40^\circ)\sin(20^\circ) + \cos(40^\circ)\cos(20^\circ)\cos(30^\circ)$$
   $$\sin h = (0{,}6428)(0{,}3420) + (0{,}7660)(0{,}9397)(0{,}8660)$$
   $$\sin h \approx 0{,}2198 + 0{,}6234 = 0{,}8432 \implies h \approx 57{,}5^\circ$$
2. Azimut $A$:
   $$\cos A = \frac{\sin(20^\circ) - \sin(40^\circ)\sin(57{,}5^\circ)}{\cos(40^\circ)\cos(57{,}5^\circ)} = \frac{0{,}3420 - (0{,}6428)(0{,}8434)}{(0{,}7660)(0{,}5373)} \approx \frac{-0{,}2001}{0{,}4116} \approx -0{,}4862$$
   Dari $\arccos(-0{,}4862) \approx 119{,}1^\circ$, karena $H = +2^\text{h} > 0$ (bintang di belahan langit **barat**), maka $A = 360^\circ - 119{,}1^\circ = 240{,}9^\circ$ (arah Barat Daya).

---

## Cek Pemahaman (Active Recall)

1. Jika kamu diterbangkan ke tempat asing tanpa GPS pada malam hari dan melihat Kutub Langit Utara berada tepat $35^\circ$ di atas titik Utara horizon, di manakah posisimu dan ke arah mana ekuator langit memotong meridian?
<details>
<summary>Lihat Pembahasan</summary>

Ketinggian KLU = $35^\circ$ berarti kamu berada pada **lintang $+35^\circ$ Lintang Utara**. Karena ekuator langit tegak lurus terhadap sumbu kutub dan berada $90^\circ$ dari KLU, ekuator langit melintasi meridian pada ketinggian $90^\circ - 35^\circ = 55^\circ$ di atas horizon **Selatan**.

</details>

2. Mengapa Matahari tidak terbit tepat di Timur dan terbenam tepat di Barat sepanjang tahun? Kapan saja Matahari benar-benar terbit tepat di Timur?
<details>
<summary>Lihat Pembahasan</summary>

Hanya titik-titik di **ekuator langit** ($\delta = 0^\circ$) yang selalu terbit tepat di Timur ($A = 90^\circ$) dan terbenam tepat di Barat ($A = 270^\circ$). Matahari bergerak di sepanjang ekliptika yang miring $23{,}44^\circ$, sehingga deklinasinya berubah dari $-23{,}44^\circ$ hingga $+23{,}44^\circ$. Matahari hanya punya $\delta = 0^\circ$ (dan terbit tepat di Timur) dua kali setahun saat **Ekuinoks Maret** ($\sim 20$–$21$ Maret) dan **Ekuinoks September** ($\sim 22$–$23$ September).

</details>

---

## Latihan Mandiri

**1. (Level A · Geometri)** Sebuah bintang memiliki deklinasi $\delta = -10^\circ$. Di rentang lintang $\phi$ manakah di Bumi bintang tersebut dapat melintas tepat di Zenith ($\text{ketinggian } 90^\circ$) pada kulminasi atasnya?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Kulminasi atas di zenith ($h = 90^\circ$) terjadi apabila $90^\circ - |\phi - \delta| = 90^\circ$, yakni tepat ketika **$\phi = \delta = -10^\circ$ (10° Lintang Selatan)**.

</details>

**2. (Level B · Sirkumpolar &amp; Observasi)** Kota Yogyakarta terletak di $\phi = -7{,}8^\circ$ LS. Bintang Sirius memiliki deklinasi $\delta = -16{,}7^\circ$, sedangkan bintang Vega memiliki $\delta = +38{,}8^\circ$.
(a) Berapa ketinggian kulminasi atas Sirius dan Vega dari Yogyakarta?
(b) Apakah keduanya bisa terlihat dari Yogyakarta, dan di arah mana (Utara atau Selatan dari Zenith) masing-masing melintasi meridian?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a)
- **Sirius**: $h_{\text{atas}} = 90^\circ - |-7{,}8^\circ - (-16{,}7^\circ)| = 90^\circ - 8{,}9^\circ = 81{,}1^\circ$ di atas horizon **Selatan** (karena $\delta < \phi$).
- **Vega**: $h_{\text{atas}} = 90^\circ - |-7{,}8^\circ - 38{,}8^\circ| = 90^\circ - 46{,}6^\circ = 43{,}4^\circ$ di atas horizon **Utara** (karena $\delta > \phi$).

(b) Keduanya berkulminasi dengan $h_{\text{atas}} > 0^\circ$, sehingga keduanya terbit dan dapat diamati jelas dari Yogyakarta.

</details>

**3. (Level C · Segitiga Bola)** Pada saat Matahari terbit atau terbenam tepat di horizon sejati ($h = 0^\circ$), buktikan dari rumus segitiga bola bahwa sudut jam terbit/terbenam $H_0$ memenuhi $\cos H_0 = -\tan\phi \tan\delta$, lalu hitung berapa lama siang hari (dari pusat piringan Matahari terbit hingga terbenam, abaikan refraksi) di lintang $\phi = +60^\circ$ saat solstis musim panas ($\delta = +23{,}44^\circ$).
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Substitusi $h = 0^\circ \implies \sin h = 0$ ke rumus transformasi:
$$0 = \sin\phi\sin\delta + \cos\phi\cos\delta\cos H_0 \implies \cos H_0 = -\frac{\sin\phi\sin\delta}{\cos\phi\cos\delta} = -\tan\phi\tan\delta$$

Untuk $\phi = +60^\circ$ dan $\delta = +23{,}44^\circ$:
$$\cos H_0 = -\tan(60^\circ)\tan(23{,}44^\circ) \approx -(1{,}7321)(0{,}4336) \approx -0{,}7510$$
$$H_0 \approx \arccos(-0{,}7510) \approx 138{,}68^\circ$$
Karena kecepatan rotasi Bumi relatif terhadap Matahari sekitar $15^\circ/\text{jam}$, lama setengah siang adalah $138{,}68^\circ / 15 \approx 9{,}25\text{ jam}$, sehingga total lama siang hari adalah **$2 \times 9{,}25 \approx 18{,}5\text{ jam}$**!

</details>

---

## Rangkuman

- Bola langit adalah proyeksi arah bintang dari pusat pengamat; tinggi kutub langit selalu sama dengan lintang pengamat ($h_{\text{Kutub}} = |\phi|$).
- Sistem **Horizon $(A, h)$** bersifat lokal dan berubah setiap saat; sistem **Ekuator $(\alpha, \delta)$** bersifat global dan digunakan dalam katalog bintang.
- Bintang sirkumpolar memenuhi $|\delta| > 90^\circ - |\phi|$ dengan tanda sama dengan $\phi$; yang bertanda berlawanan tidak pernah terbit.
- Transformasi segitiga bola menghubungkan keduanya melalui sudut jam $H = \text{LST} - \alpha$.

**Langkah berikutnya:** Setelah kita tahu *di mana* letak benda langit di bola langit, mari pelajari *kapan* mereka melintas dan bagaimana jam, kalender, serta gerhana lahir dari tarian rotasi dan revolusi di [Bab 3 · Waktu, Kalender & Gerhana](./04-waktu-kalender-dan-gerhana.md).
