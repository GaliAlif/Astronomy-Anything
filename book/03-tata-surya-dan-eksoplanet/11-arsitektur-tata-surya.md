---
title: "Bab 10 · Arsitektur & Planet Tata Surya"
part: "Bagian III · Tata Surya & Eksoplanet"
chapter: "Bab 10"
level: "Dasar → Menengah"
readingTime: "24 menit"
prerequisites: "Bab 4 & Bab 6 · Teori kinetik gas dasar"
---

# Bab 10 · Arsitektur & Planet Tata Surya

Mengapa empat planet bagian dalam Tata Surya (Merkurius, Venus, Bumi, Mars) berukuran kecil, berbatu padat, dan nyaris tak punya selubung gas tebal—sedangkan empat planet bagian luar (Jupiter, Saturnus, Uranus, Neptunus) raksasa, bercincin, dan didominasi hidrogen, helium, serta es? Apakah arsitektur rapi ini suatu kebetulan?

Tidak sama sekali! Tata Surya adalah laboratorium fisika keplanetan terdekat kita. Dengan memadukan hukum gravitasi, radiasi benda hitam, dan teori kinetik gas, kita bisa menjelaskan perbedaan iklim ekstrem di Venus vs Mars, alasan Bulan tak punya atmosfer, hingga mengapa planet raksasa gas dapat menahan atmosfer purba sejak 4,5 miliar tahun lalu.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Membandingkan sifat fisis **planet kebumian**, **raksasa gas**, dan **raksasa es** (kerapatan rata-rata, komposisi, medan magnet, dan rotasi).
2. Menjelaskan faktor pengendali **iklim dan atmosfer planet** (suhu kesetimbangan radiatif, albedo, dan efek rumah kaca).
3. Menghitung apakah suatu gas mampu bertahan di atmosfer planet menggunakan mekanisme **Jeans Escape** (kecepatan termal vs kecepatan lepas).
4. Mengenal dunia satelit-satelit utama di Tata Surya luar (Io, Europa, Titan, Enceladus) yang berpotensi menyimpan lautan bawah permukaan.

---

## 1. Tiga Keluarga Planet di Tata Surya

Delapan planet di Tata Surya mengorbit pada bidang yang hampir sebidang (ekliptika) dan berputar ke arah yang sama (*prograde*), terbagi tegas menjadi dua kelompok besar dan tiga subtipe komposisi:

| Kelompok | Planet | Kerapatan Rata-rata | Struktur & Komposisi Dominan | Satelit & Cincin |
| :--- | :--- | :--- | :--- | :--- |
| **Planet Kebumian** (*Terrestrial*) | Merkurius, Venus, Bumi, Mars | $3{,}9\text{–}5{,}5\text{ g/cm}^3$ | Inti besi-nikel + mantel & kerak batuan silikat | Sedikit atau nol bulan; tanpa cincin |
| **Raksasa Gas** (*Gas Giants*) | Jupiter, Saturnus | $0{,}69\text{–}1{,}33\text{ g/cm}^3$ | Dominasi $\text{H}_2$ & $\text{He}$ (dengan hidrogen metalik di inti dalam) | Puluhan bulan + sistem cincin |
| **Raksasa Es** (*Ice Giants*) | Uranus, Neptunus | $1{,}27\text{–}1{,}64\text{ g/cm}^3$ | Mantel tebal volatil "es" bertekanan tinggi ($\text{H}_2\text{O}, \text{CH}_4, \text{NH}_3$) di atas inti batu | Banyak bulan + cincin tipis |

Perhatikan petunjuk emas dari **kerapatan rata-rata ($\rho = M / (\frac{4}{3}\pi R^3)$)**: Saturnus memiliki kerapatan $0{,}687\text{ g/cm}^3$—lebih ringan dari air ($1{,}0\text{ g/cm}^3$)! Sebaliknya, Bumi ($5{,}51\text{ g/cm}^3$) dan Merkurius ($5{,}43\text{ g/cm}^3$) jauh lebih padat dari batu permukaan biasa ($\sim 2{,}7\text{ g/cm}^3$), membuktikan keduanya menyimpan inti logam besi-nikel yang besar di dalamnya (**diferensiasi planet**).

---

## 2. Mengapa Venus Membara ($464^\circ\text{C}$) Sementara Mars Membeku?

Dari Bab 6, suhu kesetimbangan radiatif sebuah planet tanpa atmosfer yang mengorbit pada jarak $d_{\text{AU}}$ dari bintang ber-luminositas $L_\star$ (dengan albedo ikatan $A$, fraksi cahaya bintang yang langsung dipantulkan) adalah:

$$T_{\text{eq}} = \left(\frac{L_\star (1 - A)}{16\pi \sigma d^2}\right)^{1/4} \approx 278\text{ K}\,\left(\frac{L_\star}{L_\odot}\right)^{1/4} \frac{(1 - A)^{1/4}}{\sqrt{d_{\text{AU}}}}$$

*(Catatan: untuk planet yang berotasi sangat lambat atau terkunci pasang surut, penyebut 16 bisa bergeser menuju 8 jika hanya satu sisi yang memancarkan panas kembali.)*

Mari bandingkan prediksi benda hitam polos dengan suhu permukaan nyata:
- **Venus ($d = 0{,}723\text{ AU}$, awan cerah $A \approx 0{,}77$)**: Karena awannya memantulkan 77% sinar Matahari, suhu kesetimbangan Venus seharusnya hanya **$T_{\text{eq}} \approx 227\text{ K}$ ($-46^\circ\text{C}$)**—lebih dingin dari Bumi! Kenyataannya suhu permukaannya mencapai **$737\text{ K}$ ($+464^\circ\text{C}$)**, cukup panas untuk melelehkan timah!
  - *Penyebab:* **Efek Rumah Kaca Tak Terkendali (*Runaway Greenhouse Effect*)** oleh atmosfer $\text{CO}_2$ bertekanan 92 bar. Cahaya tampak menembus atau sebagian terserap lalu memanaskan permukaan; radiasi inframerah yang dipancarkan balik oleh permukaan terperangkap oleh molekul $\text{CO}_2$ dan $\text{H}_2\text{O}$ sehingga suhu meroket sampai kesetimbangan termal baru tercapai.
- **Mars ($d = 1{,}524\text{ AU}$, $A \approx 0{,}25$)**: $T_{\text{eq}} \approx 210\text{ K}$, dan suhu nyatanya hanya $\sim 215\text{ K}$ ($-58^\circ\text{C}$). Atmosfer Mars terlalu tipis ($\sim 0{,}006\text{ bar}$) karena Mars berukuran kecil (gravitasi lemah) dan kehilangan medan magnet globalnya lebih awal sehingga angin surya mengikis atmosfernya (*atmospheric stripping*).

> [!WARNING] Miskonsepsi Umum: "Efek Rumah Kaca Itu Selalu Buruk Bagi Planet"
> Tanpa efek rumah kaca alami di Bumi ($\Delta T \approx +33\text{ K}$), suhu rata-rata Bumi adalah $-18{,}5^\circ\text{C}$—seluruh samudra akan membeku! Yang berbahaya bagi Bumi adalah **penguatan berlebih** konsentrasi gas rumah kaca secara cepat akibat pembakaran bahan bakar fosil, sedangkan Venus adalah contoh ekstrem efek rumah kaca yang lepas kendali.

---

## 3. Fisika Bertahannya Atmosfer: *Jeans Escape*

Mengapa Jupiter masih menggenggam hidrogen ringan ($\text{H}_2$), Bumi kehilangan hampir semua hidrogen bebas tetapi menahan $\text{N}_2$ dan $\text{O}_2$, sedangkan Bulan nyaris hampa udara?

Molekul gas di lapisan atas atmosfer (*eksosfer*) pada suhu $T$ bergerak acak dengan kelajuan akar kuadrat rata-rata (*root-mean-square speed*, $v_{\text{rms}}$) yang bergantung pada suhu dan massa satu molekul gas ($m$):

$$v_{\text{rms}} = \sqrt{\frac{3 k_B T}{m}}$$

Perhatikan bahwa pada suhu yang sama, **molekul ringan ($\text{H}_2, \text{He}$) bergerak jauh lebih cepat** daripada molekul berat ($\text{N}_2, \text{CO}_2$)! Di sisi lain, distribusi kecepatan Maxwell–Boltzmann selalu memiliki "ekor" partikel berkecepatan jauh di atas $v_{\text{rms}}$. Sebagai aturan praktis selama miliaran tahun umur Tata Surya, suatu gas dapat bertahan di atmosfer jika kecepatan lepas planet cukup besar dibanding kecepatan termalnya:

$$v_{\text{esc}} \gtrsim 6\,v_{\text{rms}}$$

- **Bumi**: $v_{\text{esc}} = 11{,}2\text{ km/s}$. Pada eksosfer panas ($\sim 1.000\text{ K}$), $v_{\text{rms}}$ hidrogen $\approx 3{,}5\text{ km/s}$ ($6\,v_{\text{rms}} > 11{,}2\text{ km/s}$, lolos!), sedangkan oksigen $\text{O}_2$ ($16\times$ lebih berat) punya $v_{\text{rms}} \approx 0{,}88\text{ km/s}$ ($6\,v_{\text{rms}} \approx 5{,}3\text{ km/s} < 11{,}2\text{ km/s}$, bertahan!).
- **Jupiter**: $v_{\text{esc}} \approx 59{,}5\text{ km/s}$ dan suhu luar amat dingin ($\sim 165\text{ K}$), sehingga bahkan gas hidrogen paling ringan pun terperangkap permanen!

---

## 4. `[Jalur Lanjut]` Medan Magnet, Dinamika Interior & Dunia Lautan (*Ocean Worlds*)

Planet dapat membangkitkan medan magnet global (*efek dinamo*) jika memiliki lapisan fluida konduktif di interiornya yang mengalami konveksi dan rotasi cukup cepat:
- **Bumi** memiliki inti luar besi cair konduktif yang melindungi atmosfer dari angin surya (sabuk radiasi Van Allen & aurora).
- **Jupiter & Saturnus** memiliki tekanan jutaan atmosfer yang memeras hidrogen menjadi **hidrogen metalik cair** (*liquid metallic hydrogen*) penghantar listrik luar biasa, menciptakan magnetosfer terbesar di Tata Surya.
- **Satelit-Satelit Luar yang Aktif Secara Geologis**: Pemanasan pasang surut (*tidal heating*, Bab 5) akibat resonansi orbit Laplace (Io–Europa–Ganymede, $1:2:4$) membuat **Io** menjadi objek paling vulkanik di Tata Surya, sementara **Europa** (bulan Jupiter) dan **Enceladus** (bulan Saturnus) menyimpan **lautan air asin cair di bawah kerak esnya**—menjadikannya kandidat utama pencarian kehidupan di luar Bumi! Sementara **Titan** (bulan Saturnus) memiliki atmosfer nitrogen padat $1{,}5\text{ bar}$ serta sungai dan danau metana/etana cair.

---

## Contoh Terbimbing

### Contoh 1 · Uji Ketahanan Gas di Bulan vs. Jupiter
Bulan memiliki $v_{\text{esc}} \approx 2{,}38\text{ km/s}$, dan pada siang hari permukaannya mencapai $T \approx 390\text{ K}$. Dapatkah Bulan menahan atmosfer gas nitrogen ($\text{N}_2$, massa molar $M = 28\text{ g/mol} \implies m = 4{,}65 \times 10^{-26}\text{ kg}$)?

**Perhitungan:**
$$v_{\text{rms}} = \sqrt{\frac{3 (1{,}38065 \times 10^{-23})(390)}{4{,}65 \times 10^{-26}}} = \sqrt{3{,}47 \times 10^5} \approx \mathbf{589\text{ m/s} = 0{,}589\text{ km/s}}$$
Syarat bertahan miliaran tahun: $6\,v_{\text{rms}} \approx 3{,}53\text{ km/s}$. Karena $v_{\text{esc}} = 2{,}38\text{ km/s} < 3{,}53\text{ km/s}$, nitrogen di Bulan akan perlahan menguap ke ruang angkasa! (Ditambah lagi suhu eksosfer terionisasi angin surya jauh lebih panas).

### Contoh 2 · Suhu Kesetimbangan Neptunus vs. Sumber Panas Internal
Neptunus mengorbit pada $d = 30{,}07\text{ AU}$ dengan albedo $A \approx 0{,}29$. Hitung suhu kesetimbangan radiatifnya ($T_{\text{eq}}$) dari cahaya Matahari saja!

**Perhitungan:**
$$T_{\text{eq}} \approx 278\text{ K} \times \frac{(1 - 0{,}29)^{1/4}}{\sqrt{30{,}07}} = 278 \times \frac{0{,}9179}{5{,}484} \approx \mathbf{46{,}5\text{ K}}$$
Menariknya, suhu efektif terukur Neptunus di puncak awannya sekitar $59\text{ K}$—sehingga Neptunus memancarkan energi $\sim (59/46{,}5)^4 \approx 2{,}6\times$ lebih banyak daripada yang diterimanya dari Matahari! Kelebihan energi ini berasal dari **panas internal sisa pembentukan planet** dan kontraksi gravitasi (*mekanisme Kelvin–Helmholtz*).

---

## Cek Pemahaman (Active Recall)

1. Merkurius berjarak paling dekat dengan Matahari ($0{,}39\text{ AU}$), tetapi suhu permukaannya ($430^\circ\text{C}$ siang, $-180^\circ\text{C}$ malam) rata-rata masih kalah panas dibanding Venus ($+464^\circ\text{C}$ siang dan malam). Mengapa?
<details>
<summary>Lihat Pembahasan</summary>

Merkurius nyaris tak punya atmosfer untuk menjebak panas sehingga radiasi langsung lepas ke angkasa dan sisi malam membeku ekstrem. Sebaliknya, atmosfer $\text{CO}_2$ Venus yang amat tebal ($92\text{ bar}$) memerangkap radiasi inframerah lewat **efek rumah kaca ekstrem** dan mendistribusikan panas merata ke sisi malam.

</details>

2. Mengapa planet-planet raksasa es (Uranus dan Neptunus) tampak berwarna biru atau biru-kehijauan jika difoto?
<details>
<summary>Lihat Pembahasan</summary>

Atmosfer bagian atas Uranus dan Neptunus mengandung sekitar $2\text{–}3\%$ gas **metana ($\text{CH}_4$)**. Metana sangat kuat menyerap panjang gelombang cahaya merah dan inframerah dekat dari sinar Matahari, sehingga cahaya yang dipantulkan kembali ke pengamat didominasi warna biru dan sian.

</details>

---

## Latihan Mandiri

**1. (Level A · Kerapatan Planet)** Sebuah eksoplanet ditemukan bermassa $M = 5\,M_\oplus$ dan berjari-jari $R = 1{,}6\,R_\oplus$. Berapa kali lipatkah kerapatan rata-ratanya dibanding kerapatan rata-rata Bumi ($\rho_\oplus = 5{,}51\text{ g/cm}^3$)? Kemungkinan besar apakah eksoplanet ini berbatu (*Super-Earth*) atau selubung gas tebal?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{\rho}{\rho_\oplus} = \frac{M/M_\oplus}{(R/R_\oplus)^3} = \frac{5}{(1{,}6)^3} = \frac{5}{4{,}096} \approx 1{,}22$$
$$\rho \approx 1{,}22 \times 5{,}51 \approx \mathbf{6{,}72\text{ g/cm}^3}$$
Kerapatan setinggi ini menunjukkan planet **berbatu padat dengan inti besi** (*Super-Earth*), bukan bola gas!

</details>

**2. (Level B · Skala Suhu Planet)** Sebuah planet mengorbit bintang secerlang Matahari pada jarak $d = 0{,}25\text{ AU}$ dengan albedo $A = 0{,}30$ (mirip Bumi). Hitung perkiraan suhu kesetimbangan radiatifnya ($T_{\text{eq}}$)!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Ingat untuk Bumi ($d = 1\text{ AU}, A = 0{,}30$), $T_{\text{eq},\,\oplus} \approx 255\text{ K}$. Karena $T_{\text{eq}} \propto 1/\sqrt{d}$:
$$T_{\text{eq}} = 255\text{ K} \times \frac{1}{\sqrt{0{,}25}} = 255 \times 2 = \mathbf{510\text{ K} \ (\approx 237^\circ\text{C})}$$

</details>

**3. (Level C · Rasio Kecepatan Jeans Escape)** Pada suhu eksosfer yang sama, berapa kalikah kecepatan termal $v_{\text{rms}}$ molekul hidrogen ($\text{H}_2$, massa molar $2\text{ g/mol}$) lebih cepat dibandingkan gas karbon dioksida ($\text{CO}_2$, massa molar $44\text{ g/mol}$)? Jelaskan konsekuensi fisisnya bagi atmosfer awal planet kebumian.
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{v_{\text{rms}}(\text{H}_2)}{v_{\text{rms}}(\text{CO}_2)} = \sqrt{\frac{m_{\text{CO}_2}}{m_{\text{H}_2}}} = \sqrt{\frac{44}{2}} = \sqrt{22} \approx \mathbf{4{,}69\text{ kali lebih cepat}}$$
Akibatnya, planet bergravitasi sedang seperti Bumi, Venus, dan Mars muda cepat kehilangan gas ringan purba ($\text{H}_2$ dan $\text{He}$) melalui *Jeans escape*, tetapi tetap mampu menahan gas lebih berat seperti $\text{CO}_2$, $\text{N}_2$, dan $\text{H}_2\text{O}$ dari aktivitas vulkanik (*outgassing*).

</details>

---

## Rangkuman

- Planet Tata Surya terbagi menjadi planet kebumian (padat, kecil, dekat Matahari) serta raksasa gas dan es (masif, kaya volatil, di luar).
- Suhu planet diatur oleh fluks bintang, albedo, serta efek rumah kaca ($T_{\text{eq}} \propto d^{-1/2}$).
- Gas atmosfer bertahan jika gravitasi cukup kuat mengalahkan ekor kecepatan termal Maxwell–Boltzmann ($v_{\text{esc}} \gtrsim 6\,v_{\text{rms}}$).

**Langkah berikutnya:** Planet hanyalah sebagian kecil dari isi Tata Surya. Dari manakah planet-planet ini berasal, dan cerita apa yang dibawa oleh asteroid serta komet? Mari simak di [Bab 11 · Benda Kecil & Asal-Usul Tata Surya](./12-benda-kecil-dan-asal-tata-surya.md).
