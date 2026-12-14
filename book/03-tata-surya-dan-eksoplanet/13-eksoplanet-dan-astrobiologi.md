---
title: "Bab 12 · Eksoplanet & Astrobiologi"
part: "Bagian III · Tata Surya & Eksoplanet"
chapter: "Bab 12"
level: "Dasar → Lanjut"
readingTime: "26 menit"
prerequisites: "Bab 4, Bab 8 & Bab 10"
---

# Bab 12 · Eksoplanet & Astrobiologi

Apakah Tata Surya kita adalah sebuah keajaiban langka, ataukah hampir setiap bintang di langit malam memiliki keluarga planetnya sendiri? Sebelum tahun 1995, belum ada satu pun planet di sekitar bintang mirip Matahari yang terbukti nyata. Hari ini—berkat teleskop pemburu planet seperti *Kepler*, *TESS*, dan spektrograf ultra-presisi—lebih dari **5.700 eksoplanet** telah terkonfirmasi, dan statistik menunjukkan bahwa rata-rata **terdapat lebih dari satu planet per bintang** di Bima Sakti!

Menakjubkannya lagi, sistem planet di luar sana jauh lebih liar daripada dugaan buku teks lama: mulai dari *Hot Jupiter* yang memanggang orbitnya dalam hitungan hari, hingga *Super-Earth* dan *Mini-Neptune*—jenis planet paling melimpah di galaksi yang ironisnya sama sekali tidak ada di Tata Surya kita! Bab ini membedah fisika metode deteksi eksoplanet (yang langsung bisa kamu simulasikan di **Lab Eksoplanet** di akhir bab!) serta dasar ilmiah pencarian kehidupan (**astrobiologi**).

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menjelaskan tantangan kontras cahaya dalam memotret eksoplanet secara langsung (*direct imaging*).
2. Menghitung radius planet dari **kedalaman transit** $\Delta F = (R_p / R_\star)^2$ dan menjelaskan keterbatasan syarat inklinasi geometris.
3. Menghitung batas bawah massa planet ($M_p \sin i$) dari **metode kecepatan radial (*Radial Velocity / Doppler Wobble*)**.
4. Mendefinisikan **Zona Laik Huni (*Habitable Zone*)**, **biosignature** spektroskopi atmosfer, serta komponen **Persamaan Drake**.

---

## 1. Mengapa Eksoplanet Sulit Dilihat Langsung?

Mengambil foto langsung sebuah eksoplanet bagaikan memotret seekor kunang-kunang yang terbang hanya beberapa sentimeter di samping lampu sorot stadion dari jarak ribuan kilometer!
- Pada cahaya tampak, bintang mirip Matahari **10 miliar ($10^{10}$) kali lebih terang** daripada planet mirip Bumi di dekatnya.
- Pada panjang gelombang inframerah termal, kontrasnya membaik menjadi sekitar $10^6\text{–}10^7$, tetapi masih butuh **koronagraf** (penutup cahaya bintang pusat) dan **optika adaptif ekstrem**—sehingga pencitraan langsung baru efektif mendeteksi planet muda raksasa yang masih panas berpijar dan mengorbit jauh dari bintangnya.

Oleh karena itu, astronomi modern menemukan mayoritas eksoplanet secara **tidak langsung** dengan mengamati efek planet pada cahaya bintang induknya!

---

## 2. Dua Metode Deteksi Paling Produktif

### A. Metode Transit (Mengukur Ukuran Planet $R_p$)
Jika bidang orbit sebuah eksoplanet kebetulan terorientasi nyaris sejajar garis pandang kita ($i \approx 90^\circ$), planet akan melintas tepat di depan piringan bintang setiap satu periode orbit $P$. Ketika melintas, planet menutupi sebagian cahaya bintang sebesar perbandingan luas penampangnya:

$$\frac{\Delta F}{F} = \left(\frac{R_p}{R_\star}\right)^2$$

Lihat betapa ampuhnya persamaan ini: jika kita tahu radius bintang ($R_\star$) dari spektrumnya, kedalaman penurunan kurva cahaya ($\Delta F/F$) langsung memberikan **radius planet ($R_p$)**!
- **Planet seukuran Jupiter** ($R_J \approx 0{,}10\,R_\odot$) di depan bintang mirip Matahari menyebabkan redupan **$\sim 1\%$** ($\Delta F/F = 0{,}01$)—mudah dideteksi bahkan dari teleskop darat!
- **Planet seukuran Bumi** ($R_\oplus \approx 0{,}00915\,R_\odot$) hanya menyebabkan redupan **$0{,}0084\%$** ($84\text{ ppm}$)—memerlukan fotometri ultra-stabil di ruang angkasa seperti *Kepler* atau *TESS*!

*Syarat geometris & keterbatasan:* Peluang probabilitas orbit berorientasi acak mengalami transit hanyalah sekitar $P_{\text{transit}} \approx R_\star / a$ (untuk Bumi di $1\text{ AU}$ dari Matahari, peluangnya cuma $0{,}46\%$!). Artinya, untuk setiap 1 planet mirip Bumi yang terdeteksi transitnya, ada ~200 sistem serupa lainnya yang tidak transit dari sudut pandang Bumi!

### B. Metode Kecepatan Radial / *Doppler Wobble* (Mengukur Massa $M_p \sin i$)
Planet tidak hanya mengitari bintang diam—keduanya mengitari **pusat massa (*barycenter*)** bersama (Bab 4 & 5). Tarikan planet membuat bintang bergoyang bolak-balik, menghasilkan pergeseran Doppler periodik pada garis spektrum bintang!

Untuk orbit melingkar ($e=0$) dengan inklinasi $i$ terhadap langit (di mana $i = 90^\circ$ berarti orbit dilihat tepat dari samping / *edge-on*), semi-amplitudo kecepatan radial bintang ($K$) untuk $M_p \ll M_\star$ adalah:

$$K = \left(\frac{2\pi G}{P}\right)^{1/3} \frac{M_p \sin i}{M_\star^{2/3}} \approx 28{,}4\text{ m/s}\,\left(\frac{P}{1\text{ tahun}}\right)^{-1/3} \left(\frac{M_p \sin i}{M_J}\right) \left(\frac{M_\star}{M_\odot}\right)^{-2/3}$$

Perhatikan faktor $\sin i$: karena inklinasi $i$ tidak diketahui hanya dari Doppler, metode kecepatan radial saja hanya menghasilkan **batas bawah massa** ($M_p \sin i$). **Keajaiban terjadi jika planet yang sama mengalami TRANSIT!** Dari transit kita tahu $i \approx 90^\circ$ ($\sin i \approx 1$) sekaligus mendapat radius $R_p$; dari kecepatan radial kita mendapat massa sejati $M_p$. Menggabungkan keduanya memberi **kerapatan rata-rata ($\rho = M_p / \frac{4}{3}\pi R_p^3$)**—sehingga kita tahu apakah planet asing itu terbuat dari batu besi, samudra air, atau bola gas!

### Metode Pelengkap Lainnya
- **Mikrolensa Gravitasi (*Gravitational Microlensing*)**: Pembelokan cahaya bintang latar oleh medan gravitasi sistem bintang–planet di depan (Relativitas Umum!), mampu mendeteksi planet dingin jauh bahkan *rogue planets* pengembara tanpa bintang.
- **Astrometri**: Mengukur goyangan posisi bintang di langit 2D secara langsung (seperti oleh misi *Gaia*).

---

## 3. `[Jalur Lanjut]` Spektroskopi Transmisi & Atmosfer Eksoplanet

Bagaimana JWST bisa "mengendus" kandungan $\text{H}_2\text{O}$, $\text{CO}_2$, $\text{CH}_4$, atau $\text{SO}_2$ di atmosfer eksoplanet yang jauhnya ratusan tahun cahaya?

Saat planet mengalami transit, sebagian kecil cahaya bintang **menembus cincin atmosfer tipis di tepi planet** sebelum sampai ke teleskop kita. Karena molekul di atmosfer planet menyerap panjang gelombang tertentu secara selektif, radius tampak planet $R_p(\lambda)$ terlihat sedikit lebih besar pada panjang gelombang di mana atmosfernya buram (menyerap kuat)! Teknik bernama **Spektroskopi Transmisi (*Transmission Spectroscopy*)** inilah yang telah berhasil mendeteksi uap air, karbon dioksida, hingga awan pasir silikat di atmosfer ratusan eksoplanet.

---

## 4. Astrobiologi: Zona Laik Huni & Pencarian Kehidupan

**Zona Laik Huni (*Habitable Zone / Goldilocks Zone*)** didefinisikan secara konservatif sebagai rentang jarak dari bintang induk di mana sebuah planet berbatu bertekanan atmosfer memadai dapat mempertahankan **air cair di permukaannya**—syarat universal pelarut kimia bagi kehidupan yang kita kenal.

Karena luminositas bintang amat menentukan fluks energi yang diterima ($F \propto L_\star / d^2$), pusat Zona Laik Huni berskala sebagai:

$$d_{\text{HZ}} \approx 1{,}0\text{ AU} \times \sqrt{\frac{L_\star}{L_\odot}}$$

- Untuk **katai merah Tipe M** yang amat redup ($L \approx 0{,}001\,L_\odot$), zona laik huninya menyempit amat dekat di sekitar $0{,}03\text{ AU}$ (periode orbit hanya beberapa hari!). Akibatnya planet di zona ini hampir pasti mengalami **penguncian pasang surut** (satu sisi siang abadi, satu sisi malam abadi) dan rentan diterjang suar sinar-X bintang muda!
- **Biosignature**: Untuk memastikan apakah planet di zona laik huni berpenghuni, astronom mencari **ketidakseimbangan termodinamika** di atmosfer—misalnya keberadaan serentak gas pengoksidasi ($\text{O}_2$ / $\text{O}_3$) dan gas pereduksi ($\text{CH}_4$) dalam jumlah besar, yang tanpa suplai biologis terus-menerus akan langsung bereaksi dan musnah.

### Persamaan Drake & Paradoks Fermi
Pada tahun 1961, Frank Drake merumuskan kerangka berpikir untuk memperkirakan jumlah peradaban cerdas yang mampu berkomunikasi di Galaksi Bima Sakti ($N$):

$$N = R_\star \cdot f_p \cdot n_e \cdot f_l \cdot f_i \cdot f_c \cdot L$$

Di mana tiga suku pertama kini sudah terukur cukup baik oleh astronomi modern ($R_\star \approx 1{,}5\text{–}3$ bintang/tahun, $f_p \approx 1$, $n_e \sim 0{,}2\text{–}0{,}5$), sementara faktor evolusi kehidupan ($f_l$), kecerdasan ($f_i$), teknologi komunikasi ($f_c$), dan umur peradaban ($L$) masih menjadi pertanyaan terbuka—melahirkan **Paradoks Fermi**: *"Jika galaksi setua ini dan penuh planet laik huni, di mana semua orang?"*

---

## Contoh Terbimbing

### Contoh 1 · Menentukan Ukuran Eksoplanet dari Kurva Cahaya Transit
Sebuah bintang mirip Matahari ($R_\star = 1{,}0\,R_\odot$) diamati terus-menerus oleh teleskop antariksa dan mengalami penurunan kecerlangan berkala sedalam $\Delta F / F = 0{,}040\%$ ($4 \times 10^{-4}$) setiap 20 hari.
(a) Hitung radius planet $R_p$ dalam satuan radius Matahari ($R_\odot$) dan radius Bumi ($R_\oplus$, diketahui $1\,R_\odot \approx 109{,}2\,R_\oplus$).
(b) Termasuk kelas planet apakah kandidat ini?

**Perhitungan:**
1. $$\frac{R_p}{R_\star} = \sqrt{\frac{\Delta F}{F}} = \sqrt{4 \times 10^{-4}} = 2 \times 10^{-2} = 0{,}020\,R_\odot$$
2. Konversi ke radius Bumi:
   $$R_p = 0{,}020 \times 109{,}2\,R_\oplus \approx \mathbf{2{,}18\,R_\oplus}$$
3. Dengan ukuran $2{,}18\,R_\oplus$ (di atas batas $\sim 1{,}6\,R_\oplus$ yang memisahkan planet berbatu dan selubung gas), planet ini kemungkinan besar adalah **Mini-Neptune / Sub-Neptune**!

### Contoh 2 · Goyangan Doppler Bumi vs. Hot Jupiter pada Matahari
Bandingkan semi-amplitudo kecepatan radial $K$ yang ditimbulkan pada Matahari ($1\,M_\odot$) oleh:
(a) Bumi ($M_\oplus \approx M_J / 317{,}8$, $P = 1\text{ tahun}$, anggap $\sin i = 1$).
(b) Sebuah *Hot Jupiter* ($M_p = 1\,M_J$, periode hanya $P = 3{,}65\text{ hari} = 0{,}01\text{ tahun}$, $\sin i = 1$).

**Perhitungan:**
- **Bumi:**
  $$K_\oplus \approx 28{,}4\text{ m/s} \times (1)^{-1/3} \times \frac{1}{317{,}8} \approx \mathbf{0{,}089\text{ m/s} \approx 9\text{ cm/s}}$$
  Kecepatan goyang Matahari akibat Bumi lebih lambat daripada kura-kura berjalan! (Spektrograf terhebat saat ini baru mencapai presisi $\sim 0{,}3\text{ m/s}$!).
- **Hot Jupiter:**
  $$K_{\text{HJ}} \approx 28{,}4\text{ m/s} \times (0{,}01)^{-1/3} \times 1 = 28{,}4 \times 4{,}64 \approx \mathbf{132\text{ m/s}}$$
  Tak heran eksoplanet pertama di sekitar bintang deret utama (**51 Pegasi b**, 1995) adalah sebuah Hot Jupiter—sinyalnya ratusan kali lebih mudah dideteksi!

---

## Cek Pemahaman (Active Recall)

1. Mengapa planet-planet pertama yang ditemukan pada era 1990-an hampir semuanya berupa raksasa gas yang mengorbit amat dekat dengan bintangnya (*Hot Jupiter*), padahal sebenarnya mereka jauh lebih langka di alam semesta dibanding planet kecil?
<details>
<summary>Lihat Pembahasan</summary>

Ini adalah contoh klasik **bias seleksi observasional (*observational selection bias*)**: baik metode Kecepatan Radial ($K \propto M_p P^{-1/3}$) maupun metode Transit ($\Delta F \propto R_p^2$ dan peluang transit $\propto 1/a$) jauh lebih mudah mendeteksi planet yang **besar, masif, dan berperiode pendek**. Planet kecil seperti Bumi sinyalnya ribuan kali lebih lemah dan baru tertangkap setelah teknologi ruang angkasa (Kepler/TESS) matang.

</details>

2. Kamu menemukan sistem eksoplanet hanya lewat metode Kecepatan Radial dengan $M_p \sin i = 0{,}8\,M_J$. Mungkinkah massa sejati planet tersebut sebenarnya sebesar bintang katai coklat atau bintang kecil ($20\,M_J$)? Kapan itu terjadi?
<details>
<summary>Lihat Pembahasan</summary>

**Ya, secara matematis sangat mungkin!** Jika bidang orbitnya hampir tegak lurus garis pandang (*face-on*, misal $i \approx 2{,}3^\circ$ sehingga $\sin i \approx 0{,}04$), maka $M_p = 0{,}8 / 0{,}04 = 20\,M_J$! Itulah sebabnya sebelum adanya konfirmasi transit atau astrometri Gaia, massa dari RV selalu disebut **massa minimum ($M_p \sin i$)**.

</details>

---

## Latihan Mandiri

**1. (Level A · Probabilitas Transit)** Hitung perkiraan peluang geometris transit ($P_{\text{transit}} \approx R_\star / a$) untuk sebuah planet yang mengorbit pada $a = 0{,}05\text{ AU}$ mengelilingi bintang berukuran $1\,R_\odot$ ($R_\odot \approx 0{,}00465\text{ AU}$), lalu bandingkan dengan peluang transit Bumi di $1\text{ AU}$!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

- Pada $a = 0{,}05\text{ AU}$: $P_{\text{transit}} \approx 0{,}00465 / 0{,}05 = 0{,}093 = \mathbf{9{,}3\%}$.
- Pada $a = 1{,}0\text{ AU}$: $P_{\text{transit}} \approx 0{,}00465 / 1{,}0 = \mathbf{0{,}465\%}$.
Planet dekat $20\times$ lebih berpeluang mengalami transit!

</details>

**2. (Level B · Menentukan Jenis Eksoplanet di Katai Merah)** Planet **TRAPPIST-1e** mengorbit bintang katai ultra-dingin berjari-jari $R_\star = 0{,}119\,R_\odot$ dan menghasilkan kedalaman transit $\Delta F / F = 0{,}52\%$ ($5{,}2 \times 10^{-3}$). Hitung radius TRAPPIST-1e dalam satuan $R_\oplus$! (Ingat $1\,R_\odot = 109{,}2\,R_\oplus$).
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{R_p}{R_\star} = \sqrt{0{,}0052} \approx 0{,}0721$$
$$R_p = 0{,}0721 \times 0{,}119\,R_\odot \times 109{,}2\,\frac{R_\oplus}{R_\odot} \approx \mathbf{0{,}94\,R_\oplus}$$
Planet ini hampir tepat seukuran Bumi! Mengorbit katai merah yang kecil membuat sinyal transit planet seukuran Bumi jauh lebih dalam ($0{,}52\%$ dibanding hanya $0{,}0084\%$ di depan Matahari!).

</details>

**3. (Level C · Zona Laik Huni Bintang Tipe A vs. M)** Bintang **Vega** (Tipe A) memiliki luminositas $L = 40\,L_\odot$, sedangkan **Proxima Centauri** (Tipe M) memiliki $L = 0{,}0017\,L_\odot$. Hitung perkiraan jarak pusat Zona Laik Huni ($d_{\text{HZ}} \approx \sqrt{L/L_\odot}\text{ AU}$) dan perkiraan periode orbit planet di Zona Laik Huni Proxima Centauri (massa $M = 0{,}12\,M_\odot$)!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

- **Vega:** $d_{\text{HZ}} \approx \sqrt{40} \approx \mathbf{6{,}32\text{ AU}}$ (lebih jauh dari orbit Jupiter di Tata Surya!).
- **Proxima Centauri:** $d_{\text{HZ}} \approx \sqrt{0{,}0017} \approx \mathbf{0{,}041\text{ AU}}$.
Menggunakan Hukum III Kepler Newton ($P_{\text{tahun}} = \sqrt{a^3 / M}$):
$$P = \sqrt{\frac{(0{,}041)^3}{0{,}12}} = \sqrt{\frac{6{,}89 \times 10^{-5}}{0{,}12}} \approx 0{,}0240\text{ tahun} \approx \mathbf{8{,}8\text{ hari}}$$
(Faktanya, eksoplanet *Proxima Centauri b* ditemukan tepat berada pada $a \approx 0{,}0486\text{ AU}$ dengan periode $11{,}2\text{ hari}$!).

</details>

---

## Rangkuman

- Metode **Transit** mengukur ukuran ($R_p$) dan komposisi atmosfer lewat transmisi; metode **Kecepatan Radial** mengukur batas bawah massa ($M_p \sin i$). Keduanya saling melengkapi untuk menentukan kerapatan planet.
- Zona Laik Huni ($d_{\text{HZ}} \propto \sqrt{L_\star}$) menentukan wilayah di mana air cair dapat bertahan di permukaan planet berbatu.
- Pencarian *biosignature* mengandalkan deteksi ketidakseimbangan kimia atmosfer oleh teleskop ruang angkasa generasi modern.

**Langkah berikutnya:** Uji simulasi transit dan goyangan Doppler secara langsung pada **Laboratorium Eksoplanet** di bawah ini (coba bandingkan kedalaman transit Hot Jupiter vs Analog Bumi!), lalu kita beranjak ke jantung astrofisika modern di **Bagian IV**: [Bab 13 · Klasifikasi Bintang & Diagram H-R](../04-bintang-dan-astrofisika-nuklir/14-klasifikasi-bintang-dan-diagram-hr.md).
