---
title: "Bab 5 · Pasang Surut & Dinamika Lanjut"
part: "Bagian I · Langit, Waktu & Mekanika Orbit"
chapter: "Bab 5"
level: "Menengah → Lanjut"
readingTime: "24 menit"
prerequisites: "Bab 4 · Kalkulus dasar"
---

# Bab 5 · Pasang Surut & Dinamika Lanjut

Pada tahun 1994, astronom menyaksikan pemandangan luar biasa: Komet Shoemaker–Levy 9 tidak menabrak Jupiter sebagai satu batu utuh, melainkan tercabik-cabik menjadi 21 fragmen berkilau seperti untaian mutiara sebelum menghantam atmosfer Jupiter. Apa yang merobek komet itu? Bukan tabrakan, melainkan **gravitasi diferensial**—gaya yang sama yang menaikkan pasang air laut di Bumi dua kali sehari dan membentuk cincin Saturnus yang memesona.

Bab ini mengangkat mekanika orbit ke level berikutnya: bagaimana gaya gravitasi bekerja pada benda yang punya ukuran nyata (bukan titik massa), mengapa satelit bisa hancur di dekat planet (**Batas Roche**), bagaimana wahana antarplanet berpindah orbit secara hemat bahan bakar (**Transfer Hohmann**), dan mengapa teleskop James Webb memilih parkir di titik sunyi **L2** (*Lagrange Point*).

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menurunkan hukum **gaya pasang surut ($\propto 1/d^3$)** dari perbedaan gaya gravitasi antara sisi dekat dan pusat benda.
2. Menjelaskan fenomena **penguncian pasang surut (*tidal locking*)**, perlambatan rotasi Bumi, serta **Batas Roche**.
3. Memahami **Masalah Dua Benda (*Reduced Mass*)** dan menghitung kecepatan serta waktu **Orbit Transfer Hohmann**.
4. Menjelaskan secara fisis lokasi dan kestabilan lima **Titik Lagrange ($L_1$–$L_5$)**.

---

## 1. Gaya Pasang Surut (*Tidal Force*): Gravitasi Diferensial

Sampai Bab 4, kita memperlakukan planet dan bulan seolah-olah seluruh massanya terkumpul di satu titik pusat. Kenyataannya, Bumi punya jari-jari $R_\oplus \approx 6.371\text{ km}$. Sisi Bumi yang menghadap Bulan lebih dekat sejauh $d - R_\oplus$, sedangkan sisi sebaliknya lebih jauh sejauh $d + R_\oplus$.

Karena gaya gravitasi melemah mengikuti $1/r^2$, tarikan Bulan pada sisi dekat **lebih kuat** daripada tarikan di pusat Bumi, sementara tarikan di sisi jauh **lebih lemah**. Dalam kerangka acuan pusat Bumi yang jatuh bebas mengelilingi pusat massa Bumi–Bulan, selisih percepatan inilah yang meregangkan Bumi sepanjang garis hubung Bumi–Bulan sehingga muncul **dua tonjolan pasang** sekaligus (satu menghadap Bulan, satu membelakangi Bulan!).

### Penurunan Matematis Gaya Pasang Surut ($1/d^3$)
Misalkan benda bermassa $M$ berada pada jarak $d$ dari pusat benda bermassa $m$ yang berjari-jari $R \ll d$. Percepatan gravitasi di pusat adalah $g_0 = \frac{GM}{d^2}$, sedangkan pada sisi terdekat jaraknya $d - R$:

$$a_{\text{tidal}} = \frac{GM}{(d - R)^2} - \frac{GM}{d^2} = \frac{GM}{d^2}\left[\left(1 - \frac{R}{d}\right)^{-2} - 1\right]$$

Memakai ekspansi binomial $(1 - x)^{-2} \approx 1 + 2x$ untuk $x = R/d \ll 1$:

$$a_{\text{tidal}} \approx \frac{2 G M R}{d^3}$$

Perhatikan pangkat tiga pada jarak ($1/d^3$)! Itulah alasan mengapa **Bulan menghasilkan pasang surut laut di Bumi lebih dari dua kali lebih besar dibandingkan Matahari**, padahal gaya tarik total Matahari pada Bumi $\sim 178\times$ lebih kuat daripada gaya tarik Bulan! Karena Matahari $389\times$ lebih jauh, faktor $d^3$ membuat gradien gravitasinya jauh lebih landai.

> [!WARNING] Miskonsepsi Umum: "Pasang Surut Diakibatkan Oleh Gaya Sentrifugal di Sisi Jauh Saja"
> Penjelasan klasik sering menyebut sisi jauh menggelembung akibat "gaya sentrifugal", seolah pusat dan sisi jauh berbeda jauh kecepatannya. Penjelasan yang paling bersih secara fisika adalah **gravitasi diferensial**: semua bagian Bumi dalam kerangka bebas jatuh mengalami percepatan translasi yang sama oleh Bulan ($GM/d^2$), namun gravitasi riil di sisi jauh hanya $GM/(d+R)^2 < GM/d^2$, sehingga tercipta percepatan netto menjauhi pusat Bumi sebesar $\approx 2GMR/d^3$ di **kedua sisi**!

### Evolusi Sistem Bumi–Bulan: Penguncian Pasang Surut
Karena Bumi berotasi lebih cepat ($24\text{ jam}$) daripada revolusi Bulan ($27{,}3\text{ hari}$), gesekan di dasar samudra menyeret tonjolan pasang air laut sedikit **mendahului** garis hubung Bumi–Bulan. Tonjolan yang bergeser ke depan ini memberi torsi gravitasi kecil pada Bulan—mempercepat gerak Bulan dan mendorongnya menjauh ($\approx +3{,}8\text{ cm/tahun}$), sekaligus mengerem rotasi Bumi ($\sim 1{,}7\text{ milidetik}$ per abad) demi menjaga kekekalan momentum sudut total!

Sementara itu, pasang surut Bumi pada Bulan yang $81\times$ lebih masif jauh lebih dahsyat, sehingga rotasi Bulan sudah lama terkunci penuh (**tidal locking**): periode rotasi Bulan tepat sama dengan periode revolusinya, membuat sisi yang sama selalu menghadap Bumi.

---

## 2. Batas Roche (*Roche Limit*)

Apa yang terjadi jika sebuah satelit berdiameter $2R_s$ dan massa $m_s$ mendekati planet bermassa $M_p$ hingga tarikan pasang surut planet mengalahkan gravitasi pengikat diri satelit itu sendiri? Satelit akan hancur berkeping-keping menjadi sistem cincin!

Mari turunkan batas jarak kritis ini secara orde besaran:
- Gaya ikat gravitasi diri partikel di permukaan satelit: $g_{\text{self}} = \frac{G m_s}{R_s^2}$.
- Gaya robek pasang surut dari planet pada jarak $d$: $a_{\text{tidal}} \approx \frac{2 G M_p R_s}{d^3}$.

Ambang batas hancur tercapai saat $a_{\text{tidal}} \approx g_{\text{self}}$:

$$\frac{2 G M_p R_s}{d^3} \approx \frac{G m_s}{R_s^2} \implies d^3 \approx 2 R_s^3 \left(\frac{M_p}{m_s}\right)$$

Karena massa berbanding lurus dengan kerapatan dikali volume ($M \propto \rho R^3$), rasio $\frac{M_p}{m_s} = \frac{\rho_p R_p^3}{\rho_s R_s^3}$. Faktor $R_s^3$ langsung saling meniadakan! Untuk benda **tegar** (seperti bongkahan batu kokoh) kita memperoleh $d_{\text{Roche}} \approx 1{,}26 R_p (\rho_p / \rho_s)^{1/3}$; sedangkan untuk satelit **fluida/longgar** yang terdeformasi lonjong sebelum pecah (hitungan penuh oleh Édouard Roche, 1848):

$$d_{\text{Roche}} \approx 2{,}44\, R_p \left(\frac{\rho_p}{\rho_s}\right)^{1/3}$$

Menakjubkannya, hampir seluruh sistem cincin utama Saturnus terletak di **dalam** Batas Roche Saturnus ($\sim 2{,}44\,R_{\text{Saturnus}}$ untuk es)!

---

## 3. Masalah Dua Benda & Transfer Orbit Hohmann

### `[Jalur Lanjut]` Massa Tereduksi (*Reduced Mass*)
Pada sistem dua benda bermassa $m_1$ dan $m_2$ yang sama-sama bergerak (misal bintang ganda atau planet masif), kedua benda mengorbit pusat massa bersama dengan jarak masing-masing $r_1 = \frac{m_2}{m_1+m_2} r$ dan $r_2 = \frac{m_1}{m_1+m_2} r$. Secara matematis, persamaan gerak relatif $\mathbf{r} = \mathbf{r}_2 - \mathbf{r}_1$ dapat direduksi menjadi satu benda fiktif bermassa **massa tereduksi ($\mu_r$)**:

$$\mu_r = \frac{m_1 m_2}{m_1 + m_2}$$

yang mengorbit massa diam total $M_{\text{tot}} = m_1 + m_2$. Total energi mekaniknya adalah $E = -\frac{G m_1 m_2}{2a}$ dan momentum sudutnya $L = \mu_r r^2 \dot{\theta}$. Inilah sebabnya dalam Hukum III Kepler Newton muncul jumlah massa $(m_1 + m_2)$!

### Orbit Transfer Hohmann (Jalan Hemat Bahan Bakar Antarplanet)
Untuk mengirim wahana ruang angkasa dari orbit lingkaran berjari-jari $r_1$ (misal orbit Bumi, $1\text{ AU}$) ke orbit lingkaran luar berjari-jari $r_2$ (misal orbit Mars, $1{,}524\text{ AU}$), roket tidak terbang lurus menembak Mars—itu terlalu boros bahan bakar! Sebaliknya, wahana memakai **Orbit Transfer Hohmann**: sebuah setengah elips yang tepat menyinggung orbit asal di perihelion ($r_p = r_1$) dan menyinggung orbit tujuan di aphelion ($r_a = r_2$).

Sumbu semi-mayor elips transfernya adalah:
$$a_{\text{trans}} = \frac{r_1 + r_2}{2}$$
Dan waktu tempuh satu arahnya tepat setengah periode elips transfer tersebut:
$$t_{\text{transfer}} = \frac{1}{2} P_{\text{trans}} = \frac{1}{2} \left(a_{\text{trans}}\right)^{3/2}\text{ tahun (di Tata Surya)}$$

---

## 4. Masalah Tiga Benda Terbatas & Lima Titik Lagrange

Ketika sebuah partikel sangat kecil (seperti teleskop atau asteroid) berada di bawah pengaruh gravitasi dua benda besar yang mengorbit melingkar (misal Matahari $M_1$ dan Bumi $M_2$), terdapat **lima titik kesetimbangan** dalam kerangka berputar bersama di mana gaya gravitasi gabungan tepat mengimbangi gaya sentripetal untuk mengorbit dengan periode yang sama persis:

1. **$L_1$** (di antara Matahari dan Bumi, $\sim 1{,}5\text{ juta km}$ dari Bumi): Pandangan Matahari tak terhalang 24/7! Dipakai oleh observatorium surya seperti **SOHO** dan **DSCOVR**.
2. **$L_2$** (di balik Bumi menjauhi Matahari, $\sim 1{,}5\text{ juta km}$): Matahari, Bumi, dan Bulan selalu berada di satu sisi yang sama, sehingga perisai panas bisa melindungi instrumen inframerah ultra-dingin. Lokasi **JWST**, **Gaia**, dan **Euclid**!
3. **$L_3$** (di sisi seberang orbit Bumi di balik Matahari): Tidak stabil dan selalu terhalang Matahari.
4. **$L_4$ dan $L_5$** (masing-masing $60^\circ$ mendahului dan $60^\circ$ mengekor planet di sepanjang orbitnya, membentuk segitiga sama sisi bersama Matahari dan planet): **Stabil secara dinamis** asalkan rasio massa $M_1 / M_2 > 24{,}96$! Di sistem Matahari–Jupiter, ribuan **Asteroid Trojan** terperangkap nyaman di $L_4$ dan $L_5$ selama miliaran tahun.

> [!TIP] Intuisi Mengapa L₁, L₂, dan L₃ Tidak Stabil
> Titik $L_1, L_2, L_3$ ibarat puncak pelana kuda: sedikit gangguan membuat wahana meluncur menjauh. Oleh sebab itu JWST di $L_2$ tidak diam persis di satu titik, melainkan mengorbit dalam "orbit halo" mengelilingi $L_2$ dan menyalakan pendorong kecil secara berkala (*station-keeping*). Sebaliknya, gaya Coriolis pada kerangka berputar menstabilkan benda yang bergeser di dekat $L_4$ dan $L_5$!

---

## Contoh Terbimbing

### Contoh 1 · Perjalanan ke Mars dengan Transfer Hohmann
Hitung waktu tempuh wahana antariksa dari Bumi ($r_1 = 1{,}00\text{ AU}$) menuju Mars ($r_2 = 1{,}524\text{ AU}$) melalui orbit transfer Hohmann, serta tambahan kecepatan ($\Delta v_1$) yang harus diberikan saat meninggalkan orbit Matahari Bumi (abaikan sumur gravitasi lokal Bumi dan Mars untuk estimasi heliosentrik).

**Perhitungan:**
1. Sumbu semi-mayor orbit transfer:
   $$a_{\text{trans}} = \frac{1{,}00 + 1{,}524}{2} = 1{,}262\text{ AU}$$
2. Periode penuh elips transfer:
   $$P_{\text{trans}} = (1{,}262)^{3/2} \approx 1{,}418\text{ tahun}$$
   Waktu tempuh satu arah (setengah orbit):
   $$t_{\text{transfer}} = \frac{1{,}418}{2} \approx 0{,}709\text{ tahun} \approx \mathbf{259\text{ hari}} \ (\sim 8{,}5\text{ bulan!})$$
3. Kecepatan di perihelion elips transfer ($r = 1{,}00\text{ AU}$):
   $$v_{\text{trans},1} = 29{,}78 \sqrt{\frac{2}{1{,}00} - \frac{1}{1{,}262}} = 29{,}78 \sqrt{1{,}2076} \approx 32{,}73\text{ km/s}$$
   Karena Bumi sudah bergerak $v_\oplus \approx 29{,}78\text{ km/s}$, dorongan tambahan heliosentrik hanya $\Delta v_1 \approx 32{,}73 - 29{,}78 \approx \mathbf{2{,}95\text{ km/s}}$!

### Contoh 2 · Mengapa Cincin Utama Saturnus Tidak Pernah Menyatu Menjadi Bulan?
Saturnus memiliki radius $R_S \approx 58.232\text{ km}$ dan kerapatan rata-rata $\rho_S \approx 0{,}687\text{ g/cm}^3$ (lebih ringan dari air!). Jika partikel cincin terbuat dari es air murni ($\rho_{\text{es}} \approx 0{,}92\text{ g/cm}^3$), hitung Batas Roche fluida Saturnus!

**Perhitungan:**
$$d_{\text{Roche}} \approx 2{,}44 \times 58.232\text{ km} \times \left(\frac{0{,}687}{0{,}92}\right)^{1/3} = 142.086 \times (0{,}7467)^{1/3} \approx 142.086 \times 0{,}907 \approx \mathbf{128.900\text{ km}}$$
Atau sekitar $2{,}21\,R_S$. Cincin A dan B Saturnus membentang dari $92.000\text{ km}$ hingga $136.775\text{ km}$—berada persis di ambang dan di dalam Batas Roche!

---

## Cek Pemahaman (Active Recall)

1. Andaikan jarak Bulan dari Bumi berkurang menjadi setengah jarak sekarang ($d' = 0{,}5 d$). Menjadi berapa kali lipatkah gaya pasang surut yang dialami lautan Bumi?
<details>
<summary>Lihat Pembahasan</summary>

Karena percepatan pasang surut berbanding terbalik dengan **pangkat tiga jarak** ($a_{\text{tidal}} \propto 1/d^3$), memotong jarak menjadi setengahnya membuat pasang surut melonjak menjadi $(1/0{,}5)^3 = 2^3 = \mathbf{8\text{ kali lebih kuat}}$!

</details>

2. Mengapa wahana ke Mars hanya bisa diluncurkan secara efisien setiap ~26 bulan sekali (*launch window*)?
<details>
<summary>Lihat Pembahasan</summary>

Pada Transfer Hohmann, wahana harus tiba di titik aphelion ($1{,}524\text{ AU}$) tepat saat Mars juga sampai di sana (259 hari setelah peluncuran). Karena posisi sudut relatif Bumi dan Mars berulang setiap periode sinodis Mars ($P_{\text{syn}} \approx 780\text{ hari} \approx 26\text{ bulan}$, dari Bab 3!), jendela peluncuran optimal terbuka setiap ~26 bulan sekali.

</details>

---

## Latihan Mandiri

**1. (Level A · Konsep)** Jika seorang astronot berupaya membangun pesawat raksasa berkerangka rapuh yang mengorbit tepat di luar Batas Roche Bumi, mengapa tubuh manusia sang astronot di dalamnya tidak ikut terkoyak oleh gaya pasang surut Bumi?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Gaya pasang surut bekerja sebanding dengan ukuran benda $R$, sedangkan benda-benda kecil (seperti manusia, satelit buatan, atau batu kecil) diikat oleh **ikatan kimia/elektromagnetik molekuler**, bukan oleh gravitasi diri! Batas Roche hanya berlaku bagi benda berukuran besar (ratusan meter hingga ratusan kilometer) yang keutuhannya terutama ditahan oleh gravitasi dirinya sendiri.

</details>

**2. (Level B · Gaya Pasang Surut)** Gunakan perbandingan massa dan jarak untuk membuktikan secara numerik bahwa rasio gaya pasang surut Bulan terhadap Matahari di Bumi sekitar $2{,}2 : 1$. (Diketahui $M_\odot / M_{\text{Bulan}} \approx 2{,}71 \times 10^7$ dan $d_\odot / d_{\text{Bulan}} \approx 389$).
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{a_{\text{tidal},\,\text{Bulan}}}{a_{\text{tidal},\,\odot}} = \left(\frac{M_{\text{Bulan}}}{M_\odot}\right) \left(\frac{d_\odot}{d_{\text{Bulan}}}\right)^3 = \frac{(389)^3}{2{,}71 \times 10^7} = \frac{5{,}886 \times 10^7}{2{,}71 \times 10^7} \approx \mathbf{2{,}17}$$

</details>

**3. (Level C · Barycenter Matahari–Jupiter)** Matahari bermassa $1\,M_\odot$ dan Jupiter bermassa $M_J \approx M_\odot / 1047$ dengan jarak pisah $5{,}20\text{ AU}$. Berapa jauh pusat massa (*barycenter*) sistem Matahari–Jupiter dari pusat Matahari? Bandingkan dengan radius Matahari ($R_\odot \approx 0{,}00465\text{ AU}$)!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Jarak pusat massa dari benda bermassa $M_\odot$ adalah:
$$r_{\text{cm}} = \frac{M_J}{M_\odot + M_J} \cdot d \approx \frac{5{,}20\text{ AU}}{1048} \approx 0{,}00496\text{ AU} \approx 1{,}07\,R_\odot$$
Menarik! Pusat massa Matahari–Jupiter terletak **sedikit di luar permukaan Matahari**! Goyangan Matahari mengitari titik pusat massa inilah yang menginspirasi teknik *Radial Velocity* untuk berburu eksoplanet di Bab 12 nanti.

</details>

---

## Rangkuman

- Gaya pasang surut timbul dari gradien gravitasi ($a_{\text{tidal}} \propto M R / d^3$), menciptakan dua tonjolan pasang sekaligus serta memicu *tidal locking*.
- Jika satelit bergravitasi diri masuk ke dalam Batas Roche ($d_{\text{Roche}} \approx 2{,}44 R_p (\rho_p/\rho_s)^{1/3}$), ia hancur dan dapat membentuk cincin.
- Orbit Transfer Hohmann memanfaatkan elips singgung untuk pindah orbit dengan energi minimum; titik Lagrange ($L_1$–$L_5$) menjadi lokasi strategis observatorium ruang angkasa.

**Langkah berikutnya:** Kita telah menguasai *gerak* benda langit. Kini masuk ke **Bagian II** untuk mempelajari satu-satunya pembawa pesan dari bintang-bintang jauh—cahaya dan radiasi—di [Bab 6 · Cahaya & Radiasi Benda Hitam](../02-cahaya-spektroskopi-dan-teleskop/07-sifat-cahaya-dan-benda-hitam.md).
