---
title: "Bab 3 · Waktu, Kalender & Gerhana"
part: "Bagian I · Langit, Waktu & Mekanika Orbit"
chapter: "Bab 3"
level: "Dasar → Menengah"
readingTime: "22 menit"
prerequisites: "Bab 2 · Bola langit & tata koordinat"
---

# Bab 3 · Waktu, Kalender & Gerhana

Jika sebuah bintang berada tepat di atas kepalamu pukul 21.00 malam ini, apakah ia akan kembali ke titik yang sama pukul 21.00 besok malam? Ternyata **tidak!** Besok malam, bintang itu sudah lewat sekitar **4 menit lebih awal**, tepatnya pukul 20.56. Dalam sebulan, keterlambatan jam kerja kita relatif terhadap bintang bergeser 2 jam penuh—itulah alasan mengapa langit malam musim hujan berbeda dengan langit malam musim kemarau.

Seluruh sistem waktu manusia, dari detik di jam tanganmu hingga tahun kabisat dalam kalender, berakar pada astronomi gerak Bumi, Matahari, dan Bulan. Bab ini membongkar rahasia di balik perbedaan hari sideris dan hari matahari, anomali bayangan jam matahari (*analemma*), cara kerja periode sinodis Bulan, serta geometri indah di balik gerhana Matahari dan Bulan.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menjelaskan mengapa **Hari Matahari (24 jam)** lebih panjang sekitar 3 menit 56 detik daripada **Hari Sideris** (rotasi sejati Bumi $360^\circ$).
2. Menghubungkan **Waktu Sideris Lokal (LST)** dengan Asensio Rekta ($\alpha$) dan Sudut Jam ($H$).
3. Memahami penyebab variasi panjang hari matahari sejati (*Equation of Time*) dan struktur kalender Gregorian serta *Julian Date*.
4. Menghitung **periode sinodis** dari **periode sideris** serta menjelaskan syarat geometris terjadinya gerhana (simpul orbit dan siklus Saros).

---

## 1. Hari Sideris vs. Hari Matahari

Mengapa Bumi harus berputar *lebih* dari $360^\circ$ untuk membawa Matahari kembali ke meridian yang sama?

- **Hari Sideris (*Sidereal Day*)**: Waktu bagi Bumi untuk berputar tepat $360^\circ$ terhadap bintang-bintang jauh (kerangka inersia):
  $$P_{\text{sid}} = 23^\text{h}\,56^\text{m}\,4{,}09^\text{s} \approx 86.164{,}09\text{ s}$$
- **Hari Matahari (*Solar Day*)**: Waktu antar-kulminasi Matahari berturut-turut ($24^\text{h} = 86.400\text{ s}$).

Karena Bumi berevolusi mengelilingi Matahari searah dengan arah rotasinya (berlawanan jarum jam jika dilihat dari atas Kutub Utara), dalam satu hari Bumi bergerak maju di orbitnya sekitar $360^\circ / 365{,}2422\text{ hari} \approx 0{,}9856^\circ$. Akibatnya, setelah berotasi $360^\circ$, pengamat di Bumi masih harus menanti Bumi berputar **tambahan $\approx 0{,}9856^\circ$** lagi sebelum Matahari kembali tepat di meridian!

Untuk berputar ekstra sebesar $0{,}9856^\circ$, Bumi butuh waktu:
$$\Delta t = \frac{0{,}9856^\circ}{360^\circ} \times 86.164\text{ s} \approx 236\text{ s} \approx 3\text{ menit } 56\text{ detik}$$

Dengan kata lain, dalam 1 tahun tropis ($365{,}2422$ hari matahari), Bumi berotasi terhadap bintang sebanyak **$366{,}2422$ kali** (tepat satu putaran lebih banyak!).

### Waktu Sideris Lokal (LST)
Para astronom memakai **Waktu Sideris Lokal (LST)** karena ia langsung terhubung ke peta langit:

$$\text{LST} = H_{\Upsilon}$$

Artinya, **LST adalah Asensio Rekta ($\alpha$) bintang yang saat ini tepat berada di meridian lokalmu**! (Karena $H = \text{LST} - \alpha$, saat $H = 0$ maka $\alpha = \text{LST}$).
- Pada saat Ekuinoks Maret ($\alpha_\odot = 0^\text{h}$) tepat tengah hari matahari ($\text{LMT} = 12^\text{h}$), maka $\text{LST} \approx 0^\text{h}$.
- Enam bulan kemudian (Ekuinoks September, $\alpha_\odot = 12^\text{h}$), pada tengah hari $\text{LST} \approx 12^\text{h}$, sehingga pada tengah malam $\text{LST} \approx 0^\text{h}$!

---

## 2. Mengapa Jam Matahari Berbeda dengan Jam Tangan? (*Equation of Time*)

Jika kamu memotret posisi Matahari pada jam 12.00 siang waktu lokal setiap hari sepanjang tahun dari tempat yang sama, Matahari tidak diam di satu titik—ia membentuk pola angka delapan di langit yang disebut **Analemma**!

Penyebabnya adalah dua faktor utama yang membuat **Hari Matahari Sejati (*Apparent Solar Time*)** berbeda dari **Hari Matahari Rata-rata (*Mean Solar Time*)**:
1. **Eksentrisitas Orbit Bumi ($e \approx 0{,}0167$)**: Menurut Hukum II Kepler, Bumi bergerak lebih cepat saat perihelion (Januari), sehingga pergeseran sudut Matahari harian lebih besar dan hari matahari sejati sedikit lebih panjang dari 24 jam.
2. **Kemiringan Ekliptika ($\varepsilon \approx 23{,}44^\circ$)**: Matahari bergerak di sepanjang ekliptika yang miring terhadap ekuator langit. Hanya komponen geraknya di sepanjang ekuator langit yang memengaruhi laju perubahan Asensio Rekta ($\alpha_\odot$). Saat solstis, seluruh gerak Matahari sejajar dengan ekuator langit ($\cos 23{,}44^\circ$), sedangkan saat ekuinoks geraknya miring sehingga perubahan $\alpha_\odot$ harian lebih lambat.

Selisih antara waktu matahari sejati dan waktu matahari rata-rata disebut **Persamaan Waktu (*Equation of Time*, EoT)**:
$$\text{EoT} = t_{\text{matahari sejati}} - t_{\text{matahari rata-rata}}$$
Nilainya bervariasi antara sekitar $-14{,}2\text{ menit}$ (Februari) hingga $+16{,}4\text{ menit}$ (awal November).

### Kalender dan Julian Date (JD)
- **Tahun Tropis** (antar-ekuinoks musim semi): $365{,}24219\text{ hari}$. Kalender **Gregorian** mengaproksimasi pecahan $0{,}24219$ dengan aturan kabisat: tahun habis dibagi 4 adalah kabisat, *kecuali* tahun abad yang tidak habis dibagi 400 (contoh: 1900 bukan kabisat, 2000 kabisat), menghasilkan rata-rata $365{,}2425\text{ hari/tahun}$.
- **Julian Date (JD)**: Untuk menghindari kerumitan nama bulan dan tahun kabisat saat menghitung selang waktu bintang variabel atau eksoplanet, astronom menghitung hari secara kontinu sejak tengah hari UT tanggal 1 Januari 4713 SM (*Julian Period*). Contoh: epok standar `J2000.0` (1 Jan 2000 pukul 12:00 TT) adalah tepat $\text{JD } 2.451.545{,}0$.

---

## 3. Periode Sideris vs. Sinodis (Rumus Konjungsi)

Fenomena yang sama seperti hari matahari–sideris berlaku pula untuk **Bulan** dan **planet**:
- **Bulan Sideris ($P_{\text{sid}} \approx 27{,}3217\text{ hari}$)**: Waktu Bulan mengitari Bumi $360^\circ$ relatif terhadap bintang.
- **Bulan Sinodis ($P_{\text{syn}} \approx 29{,}5306\text{ hari}$)**: Waktu antar fase Bulan yang sama (misalnya Purnama ke Purnama).

Mengapa bulan sinodis $\sim 2{,}2\text{ hari}$ lebih lama? Karena selama 27,3 hari Bulan mengitari Bumi, Bumi–Bulan sudah berpindah sekitar $27^\circ$ mengelilingi Matahari. Bulan harus menempuh sudut ekstra $\sim 27^\circ$ ($\sim 2{,}2\text{ hari}$) untuk kembali sejajar dengan garis Bumi–Matahari!

Secara umum, jika dua benda mengorbit ke arah yang sama dengan periode sideris masing-masing $P_1$ (lebih cepat, $P_1 < P_2$) dan $P_2$, kecepatan sudut relatifnya adalah selisih kecepatan sudut keduanya:

$$\frac{1}{P_{\text{syn}}} = \frac{1}{P_1} - \frac{1}{P_2}$$

Untuk **Bulan** ($P_1 = P_{\text{sid},\,\text{Bulan}}$, $P_2 = P_\oplus = 365{,}256\text{ hari}$):
$$\frac{1}{P_{\text{syn}}} = \frac{1}{27{,}3217} - \frac{1}{365{,}256} \implies P_{\text{syn}} \approx 29{,}5306\text{ hari}$$

Untuk **Planet Dalam** (Merkurius, Venus; $P_{\text{planet}} < P_\oplus$): $\frac{1}{P_{\text{syn}}} = \frac{1}{P_{\text{planet}}} - \frac{1}{P_\oplus}$.  
Untuk **Planet Luar** (Mars, Jupiter, dst.; $P_{\text{planet}} > P_\oplus$): $\frac{1}{P_{\text{syn}}} = \frac{1}{P_\oplus} - \frac{1}{P_{\text{planet}}}$.

> [!WARNING] Miskonsepsi Umum: "Fase Bulan Disebabkan oleh Bayangan Bumi"
> Kesalahan paling klasik di buku sekolah dasar! **Fase Bulan (sabit, kuartir, purnama) BUKAN disebabkan oleh bayangan Bumi**, melainkan oleh sudut pencahayaan Matahari pada separuh permukaan Bulan yang menghadap Bumi. Bayangan Bumi hanya jatuh ke Bulan saat **Gerhana Bulan** (hanya terjadi saat fase purnama di dekat simpul orbit!).

---

## 4. Geometri Gerhana & Siklus Saros

![Geometri Gerhana Matahari dan Gerhana Bulan](../assets/diagrams/fase-dan-gerhana.svg)

Jika Bulan mengalami fase Baru dan Purnama setiap ~29,5 hari, mengapa tidak terjadi gerhana Matahari dan gerhana Bulan setiap bulan?

Jawabannya terletak pada **kemiringan bidang orbit Bulan sebesar $5{,}14^\circ$ terhadap bidang ekliptika**. Hampir setiap bulan, pada saat Bulan Baru bayangan Bulan melintas sedikit di utara atau di selatan Bumi, dan pada saat Purnama Bulan melintas di atas atau di bawah kerucut bayangan Bumi.

Gerhana **hanya** bisa terjadi ketika fase Baru atau Purnama kebetulan berlangsung dekat dua titik perpotongan bidang orbit Bulan dengan ekliptika yang disebut **simpul (*nodes*)**—simpul naik (*ascending node*) dan simpul turun (*descending node*). Musim gerhana terjadi dua kali setahun (sekitar setiap 173,3 hari, lebih pendek dari setengah tahun karena simpul orbit Bulan mengalami presesi mundur dengan periode $18{,}6\text{ tahun}$).

### Tiga Periode yang Mengatur Siklus Saros
Orang Babilonia menemukan bahwa pola gerhana berulang nyaris identik setiap **18 tahun 11 hari 8 jam** ($6.585{,}32\text{ hari}$), yang disebut **Siklus Saros**. Mengapa? Karena angka $6.585{,}32\text{ hari}$ merupakan kelipatan persekutuan yang luar biasa pas dari tiga siklus Bulan sekaligus:
- $223 \text{ bulan sinodis} = 6.585{,}32\text{ hari}$ (fase sama: Baru/Purnama)
- $242 \text{ bulan drakonik (antar-simpul)} = 6.585{,}36\text{ hari}$ (posisi terhadap simpul sama)
- $239 \text{ bulan anomalistik (perigee ke perigee)} = 6.585{,}54\text{ hari}$ (jarak Bumi–Bulan & ukuran sudutnya sama!)

Karena ada kelebihan sekitar **8 jam** ($1/3\text{ hari}$), gerhana Saros berikutnya jatuh pada bujur Bumi yang bergeser sekitar $120^\circ$ ke arah barat!

### `[Jalur Lanjut]` Batas Danjon & Warna Merah Gerhana Bulan Total
Saat gerhana Bulan total, Bulan tidak hilang gelap total melainkan memerah seperti tembaga. Atmosfer Bumi menghamburkan cahaya biru (hamburan Rayleigh—penyebab langit biru dan senja jingga) dan membiaskan cahaya merah ke dalam kerucut umbra Bumi. Intensitas warna ini sangat sensitif terhadap debu vulkanik atau aerosol di stratosfer Bumi.

---

## Contoh Terbimbing

### Contoh 1 · Menghitung Periode Sinodis Mars
Mars mengorbit Matahari dengan periode sideris $P_{\text{Mars}} = 686{,}98\text{ hari}$, sedangkan periode sideris Bumi $P_\oplus = 365{,}256\text{ hari}$. Setiap berapa hari terjadi **oposisi Mars** (posisi terdekat & terbaik untuk pengamatan Mars sepanjang malam)?

**Perhitungan:**
Karena Mars adalah planet luar ($P_{\text{Mars}} > P_\oplus$):
$$\frac{1}{P_{\text{syn}}} = \frac{1}{365{,}256} - \frac{1}{686{,}98} = 0{,}0027378 - 0{,}0014556 = 0{,}0012822\text{ hari}^{-1}$$
$$P_{\text{syn}} = \frac{1}{0{,}0012822} \approx 779{,}9\text{ hari} \approx 2{,}14\text{ tahun}$$

**Cek Kewajaran:** Bumi mengejar Mars dari belakang. Dalam 1 tahun, Bumi menyapu 1 putaran sedangkan Mars baru setengah putaran lebih sedikit; jadi Bumi perlu waktu sedikit lebih dari 2 tahun untuk menyusul Mars lagi ($\sim 26$ bulan). Sesuai fakta pengamatan bahwa oposisi Mars terjadi tiap ~26 bulan!

### Contoh 2 · Menentukan Waktu Terbit Bintang dengan LST
Pada suatu malam, waktu sideris lokal adalah $\text{LST} = 06^\text{h}\,30^\text{m}$. Bintang Sirius memiliki $\alpha = 06^\text{h}\,45^\text{m}$. (a) Berapa sudut jam Sirius saat itu? (b) Kira-kira berapa menit lagi Sirius mencapai kulminasi atas di meridian?

**Perhitungan:**
1. $H = \text{LST} - \alpha = 06^\text{h}\,30^\text{m} - 06^\text{h}\,45^\text{m} = -0^\text{h}\,15^\text{m}$.
2. Karena $H < 0$, Sirius berada $15\text{ menit sideris}$ di sebelah timur meridian. Dalam waktu matahari biasa ($1\text{ menit sideris} \approx 0{,}99727\text{ menit matahari}$), Sirius akan melintasi meridian sekitar **$14\text{ menit } 58\text{ detik}$** lagi.

---

## Cek Pemahaman (Active Recall)

1. Andaikan arah rotasi Bumi tiba-tiba berbalik (searah jarum jam dilihat dari Kutub Utara) sementara arah revolusi mengelilingi Matahari tetap berlawanan jarum jam. Manakah yang lebih panjang: Hari Matahari atau Hari Sideris?
<details>
<summary>Lihat Pembahasan</summary>

Jika rotasi berlawanan dengan arah revolusi (*retrograde rotation*), pengamat akan bertemu kembali dengan Matahari **sebelum** Bumi menyelesaikan putaran $360^\circ$ penuh terhadap bintang! Akibatnya **Hari Matahari akan menjadi lebih PENDEK (~3 menit 56 detik lebih singkat)** daripada Hari Sideris. (Kasus mirip terjadi di Venus yang berotasi *retrograde*!)

</details>

2. Mengapa gerhana Bulan jauh lebih sering disaksikan oleh seseorang yang tidak pernah bepergian dibandingkan gerhana Matahari total?
<details>
<summary>Lihat Pembahasan</summary>

Umbra Bulan saat jatuh ke permukaan Bumi sangat sempit (diameter maksimum hanya $\sim 270\text{ km}$), sehingga gerhana Matahari total hanya tampak di pita sempit permukaan Bumi. Sebaliknya, pada gerhana Bulan, seluruh belahan Bumi yang sedang mengalami malam hari dapat menyaksikan Bulan memasuki bayangan raksasa Bumi secara bersamaan!

</details>

---

## Latihan Mandiri

**1. (Level A · Konsep)** Jika sebuah bintang terbit pukul 20.00 malam ini, pukul berapa kira-kira bintang yang sama akan terbit satu bulan (30 hari) kemudian?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Setiap hari bintang terbit sekitar $3\text{ menit } 56\text{ detik}$ ($\approx 4\text{ menit}$) lebih awal. Dalam 30 hari:
$$30 \times 3{,}93\text{ menit} \approx 118\text{ menit} \approx 2\text{ jam lebih awal}$$
Jadi bintang tersebut akan terbit sekitar pukul **18.00** (menjelang senja).

</details>

**2. (Level B · Sinodis Eksoplanet / Satelit)** Dua satelit buatan mengorbit planet di bidang ekuator ke arah yang sama pada orbit melingkar dengan periode masing-masing $P_1 = 4{,}0\text{ jam}$ dan $P_2 = 12{,}0\text{ jam}$. Setiap berapa jam kedua satelit itu kembali berada pada garis lurus (konjungsi) terhadap pusat planet?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{1}{P_{\text{syn}}} = \frac{1}{4{,}0} - \frac{1}{12{,}0} = \frac{2}{12{,}0} = \frac{1}{6{,}0}\text{ jam}^{-1} \implies P_{\text{syn}} = 6{,}0\text{ jam}$$

</details>

**3. (Level C · Estimasi Gerhana)** Jarak Bumi–Bulan perlahan bertambah sekitar $3{,}8\text{ cm/tahun}$ akibat interaksi pasang surut. Jika diameter sudut rata-rata Bulan saat ini $1864''$ pada jarak $384.400\text{ km}$, berapa jauh jarak kritis agar ukuran sudut Bulan mengecil di bawah diameter sudut minimum Matahari ($1887''$ saat aphelion) sehingga **gerhana Matahari total tidak akan pernah terjadi lagi di Bumi**? (Saat ini hanya saat *perigee* Bulan cukup besar untuk gerhana total; hitung jarak di mana diameter sudut Bulan turun ke $1887''$ jika saat ini pada *perigee* $363.300\text{ km}$ sudutnya $1973''$).
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Diameter sudut berbanding terbalik dengan jarak ($\theta \propto 1/d$). Agar sudut maksimum Bulan di *perigee* turun dari $1973''$ menjadi $1887''$, jarak *perigee* harus meningkat menjadi:
$$d_{\text{kritis}} = 363.300\text{ km} \times \frac{1973}{1887} \approx 379.860\text{ km}$$
Pertambahan jarak yang dibutuhkan adalah $\Delta d \approx 379.860 - 363.300 = 16.560\text{ km} = 1{,}656 \times 10^9\text{ cm}$.
Dengan laju $3{,}8\text{ cm/tahun}$ (meski laju melambat di masa depan), skala waktunya adalah:
$$t \approx \frac{1{,}656 \times 10^9}{3{,}8} \approx 4{,}36 \times 10^8\text{ tahun} \approx 440\text{ juta tahun}$$
(Analisis modern memasukkan perlambatan laju pasang surut memperkirakan sekitar $\sim 600$ juta tahun lagi!).

</details>

---

## Rangkuman

- Hari Matahari ($24^\text{h}$) lebih panjang $\sim 3\text{m}\,56\text{s}$ dibanding Hari Sideris ($23^\text{h}\,56^\text{m}\,4\text{s}$) karena revolusi Bumi.
- Waktu Sideris Lokal ($\text{LST}$) menunjukkan nilai $\alpha$ yang sedang melintasi meridian pengamat.
- Hubungan periode sideris dan sinodis mengikuti selisih kecepatan sudut: $1/P_{\text{syn}} = |1/P_1 - 1/P_2|$.
- Gerhana hanya terjadi saat fase Baru/Purnama berlangsung di dekat simpul orbit Bulan yang miring $5{,}14^\circ$.

**Langkah berikutnya:** Kita telah memetakan langit dan jam kosmos; kini saatnya mencari tahu *mengapa* planet-planet bergerak seperti itu dengan menyelami hukum Newton dan Kepler di [Bab 4 · Hukum Kepler & Gravitasi Newton](./05-mekanika-orbit-kepler-newton.md).
