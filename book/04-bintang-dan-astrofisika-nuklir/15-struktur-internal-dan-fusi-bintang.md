---
title: "Bab 14 · Struktur Internal & Fusi Bintang"
part: "Bagian IV · Bintang & Astrofisika Nuklir"
chapter: "Bab 14"
level: "Menengah → Lanjut"
readingTime: "28 menit"
prerequisites: "Bab 4, Bab 6 & Bab 13"
---

# Bab 14 · Struktur Internal & Fusi Bintang

Mengapa Matahari tidak meledak seperti bom hidrogen raksasa, dan mengapa ia juga tidak runtuh mengempis ke dalam oleh gravitasinya sendiri yang amat dahsyat? Matahari sudah menyala stabil selama $4{,}6\text{ miliar tahun}$ dengan variasi energi kurang dari sepersepuluh persen!

Rahasianya adalah **termostat alami** yang memadukan mekanika fluida, termodinamika, dan fisika kuantum inti atom. Bab ini membawa kita menyelam menembus fotosfer Matahari sampai ke pusat intinya ($T \approx 1{,}57 \times 10^7\text{ K}$) untuk memahami keempat persamaan struktur bintang, mengapa api kimia biasa hanya bertahan ribuan tahun, serta bagaimana efek **penerowongan kuantum** membuat fusi hidrogen berjalan sabar selama miliaran tahun.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menurunkan persamaan **Kesetimbangan Hidrostatik** dan mengestimasi tekanan serta suhu pusat bintang.
2. Menerapkan **Teorema Virial** untuk menjelaskan paradoks panas bintang (*kapasitas panas negatif*: memancarkan energi justru membuat inti makin panas!).
3. Membandingkan mekanisme transport energi **radiatif** dan **konvektif** di dalam bintang bermassa rendah vs masif.
4. Menjelaskan mekanisme **Rantai Proton–Proton (p-p)**, **Siklus CNO**, dan rumus kesetaraan energi $E = \Delta m c^2$.

---

## 1. Kesetimbangan Hidrostatik: Tarik-Menarik Gravitasi vs. Tekanan

![Kesetimbangan Hidrostatik dan Struktur Bintang](../assets/diagrams/struktur-bintang.svg)

Sebuah bintang adalah bola gas plasma raksasa dalam keadaan **kesetimbangan hidrostatik**: di setiap lapisan kedalaman $r$ dari pusat, gaya gravitasi yang menarik lapisan ke dalam tepat seimbang oleh selisih tekanan gas (dan radiasi) yang mendorong keluar!

### Penurunan Persamaan Kesetimbangan Hidrostatik
Bayangkan cangkang silinder tipis di jari-jari $r$, dengan luas penampang $A$, ketebalan $dr$, dan kerapatan $\rho(r)$. Massa cangkang kecil ini adalah $dm = \rho A\,dr$. Gaya gravitasi ke dalam dari seluruh massa di bawahnya ($M(r)$) adalah:
$$dF_g = -\frac{G M(r) dm}{r^2} = -\frac{G M(r)\rho A\,dr}{r^2}$$
Agar cangkang tidak jatuh ke dalam, tekanan di dasar cangkang ($P(r)$) harus lebih tinggi daripada tekanan di atapnya ($P(r+dr)$), menghasilkan gaya dorong netto ke atas sebesar $A\,[P(r) - P(r+dr)] = -A\,dP$. Menyamakan gaya keluar dan gaya ke dalam menghasilkan persamaan pertama struktur bintang:

$$\frac{dP}{dr} = -\frac{G M(r) \rho(r)}{r^2}$$

Persamaan kedua adalah **kekekalan massa** di tiap kulit bola:

$$\frac{dM}{dr} = 4\pi r^2 \rho(r)$$

Dari taksiran kasar $\frac{dP}{dr} \sim -\frac{P_c}{R} \sim -\frac{GM\rho}{R^2}$ dengan $\rho \sim \frac{3M}{4\pi R^3}$, tekanan di pusat Matahari ($P_c$) ditaksir berorde $\sim 10^{14}\text{–}10^{16}\text{ Pa}$ (lebih dari **200 miliar atmosfer**; nilai model presisi Matahari $\approx 2{,}5 \times 10^{16}\text{ Pa}$!). Dengan hukum gas ideal $P = \frac{\rho k_B T}{\mu m_H}$ (berat molekul rata-rata plasma terionisasi matahari $\mu \approx 0{,}62$), suhu pusat harus mencapai **$\sim 1{,}5 \times 10^7\text{ K}$**!

---

## 2. Teorema Virial & Termostat Alamiah Bintang

Jika bintang terus memancarkan energi cahaya keluar ke ruang angkasa tanpa henti, apa yang terjadi apabila tidak ada sumber energi nuklir di intinya? Mengukur energi mekanik bintang yang terikat gravitasi memberikan hasil mengejutkan bernama **Teorema Virial**:

$$2 K + U = 0 \quad \Longleftrightarrow \quad E_{\text{tot}} = K + U = \frac{1}{2}U = -K$$

Di mana $K$ adalah total energi kinetik (panas termal) seluruh partikel gas di dalam bintang dan $U \approx -\frac{3}{5}\frac{GM^2}{R}$ adalah energi potensial gravitasinya.

Baca maknanya perlahan: jika bintang kehilangan energi ke angkasa ($\Delta E_{\text{tot}} < 0$), ia menyusut ($\Delta U < 0$). Setengah dari energi gravitasi yang dilepaskan **dipancarkan keluar sebagai cahaya**, dan setengah lainnya **tetap tinggal di dalam bintang sebagai energi termal ($\Delta K = -\frac{1}{2}\Delta U > 0$)**! Artinya, **ketika bintang kehilangan energi dan menyusut, intinya justru bertambah PANAS!** Bintang bertindak sebagai sistem dengan *kapasitas panas negatif*.

Inilah termostat luar biasa di inti bintang deret utama:
- Jika laju fusi inti sedikit *menurun* $\to$ tekanan turun $\to$ inti sedikit menyusut $\to$ Teorema Virial menaikkan suhu inti $\to$ laju fusi kembali meningkat!
- Jika laju fusi sedikit *melonjak* $\to$ inti memuai $\to$ suhu inti turun $\to$ laju fusi kembali melambat!

---

## 3. Sumber Energi Bintang: Mengapa Fusi Nuklir?

Pada abad ke-19, fisikawan mengira Matahari menyala dari pembakaran batu bara (~5.000 tahun!) atau kontraksi gravitasi Kelvin–Helmholtz:
$$t_{\text{KH}} \approx \frac{|U|}{L_\odot} \approx \frac{3}{5}\frac{GM_\odot^2}{R_\odot L_\odot} \approx 2 \times 10^7\text{ tahun}$$
Angka 20 juta tahun langsung runtuh ketika geologi membuktikan usia Bumi dan fosil mencapai miliaran tahun!

Baru pada tahun 1920-an dan 1930-an (Eddington, Gamow, Bethe), rahasia sejati Matahari terungkap: **fusi termonuklir mengubah 4 inti hidrogen (proton) menjadi 1 inti helium-4 ($^4\text{He}$)**:

$$4\,^1\text{H} \longrightarrow \,^4\text{He} + 2e^+ + 2\nu_e + \gamma$$

Bandingkan massanya:
- Massa 4 proton bebas: $4 \times 1{,}007825\text{ u} = 4{,}03130\text{ u}$
- Massa 1 inti helium-4: $4{,}00260\text{ u}$ (untuk massa atomik netral)
- **Defek massa ($\Delta m$)**: $0{,}0287\text{ u} \approx \mathbf{0{,}71\%}$ dari massa hidrogen awal lenyap dan berubah menjadi energi murni menurut **Einstein ($E = \Delta m c^2$)**—setara **$26{,}73\text{ MeV}$** per satu inti Helium yang lahir!

### Bagaimana Proton Bisa Berfusi di Suhu $1{,}57 \times 10^7\text{ K}$? (*Quantum Tunneling*)
Secara fisika klasik, energi kinetik rata-rata proton di pusat Matahari hanya $k_B T \approx 1{,}35\text{ keV}$, sedangkan untuk menembus tolakan listrik Coulomb dua proton dibutuhkan energi $\sim 1.000\text{ keV}$ ($1\text{ MeV}$)! Secara klasik, Matahari **mustahil bisa menyala**!

Penyelamatnya adalah sifat gelombang mekanika kuantum: **Penerowongan Kuantum (*Quantum Tunneling*)** (ditemukan George Gamow). Proton memiliki probabilitas kecil untuk "menembus tembok" penghalang Coulomb tanpa harus memanjatnya! Peluang tembus ini kecil sekali—rata-rata satu proton di inti Matahari harus bertabrakan jutaan kali per detik selama **sekitar 9 miliar tahun** sebelum sekali berhasil berfusi menjadi deuterium! Justru karena reaksi awal ini amat lambat, Matahari tidak meledak seketika seperti bom, melainkan terbakar sabar dan stabil selama 10 miliar tahun!

### Dua Jalur Pembakaran Hidrogen
1. **Rantai Proton–Proton (p-p Chain)**: Dominan pada bintang bermassa kecil hingga Matahari ($M \lesssim 1{,}3\,M_\odot$, suhu inti $T_c \lesssim 1{,}8 \times 10^7\text{ K}$). Sensitivitas laju energinya terhadap suhu relatif moderat ($\epsilon_{pp} \propto T^4$).
2. **Siklus CNO (Karbon–Nitrogen–Oksigen)**: Menggunakan C, N, dan O sebagai **katalis** nuklir untuk mengubah 4 proton menjadi Helium. Karena tolakan Coulomb dengan inti karbon ($Z=6$) jauh lebih besar, Siklus CNO amat sensitif terhadap suhu ($\epsilon_{\text{CNO}} \propto T^{17}$!) dan mendominasi bintang masif ($M \gtrsim 1{,}3\,M_\odot$, $T_c \gtrsim 1{,}8 \times 10^7\text{ K}$).

---

## 4. `[Jalur Lanjut]` Transport Energi: Radiasi vs. Konveksi

Energi yang lahir di inti harus keluar menembus $\sim 700.000\text{ km}$ plasma sebelum terpancar di fotosfer. Ada dua mekanisme transport utama di dalam bintang normal:

1. **Transfer Radiatif (Difusi Foton)**: Foton gamma berenergi tinggi dari inti berulang kali diserap dan dipancarkan ulang (*random walk*) dengan lintasan bebas rata-rata hanya $\sim 1\text{ mm}$–$1\text{ cm}$! Akibatnya foton yang lahir di inti Matahari butuh waktu sekitar **$10^5$ tahun** untuk merayap keluar ke permukaan (meski **neutrino** dari fusi yang sama langsung menembus Matahari tanpa hambatan dan tiba di Bumi dalam $8{,}3\text{ menit}$!).
   Gradien suhunya mengikuti persamaan transfer radiatif:
   $$\frac{dT}{dr} = -\frac{3 \kappa \rho L(r)}{64 \pi r^2 \sigma T^3}$$
2. **Konveksi (Arus Mendidih Plasma)**: Jika gradien suhu radiatif yang dibutuhkan menjadi **terlalu curam** (lebih curam dari gradien adiabatik akibat opasitas $\kappa$ tinggi atau pembangkitan energi sangat terpusat di inti), plasma menjadi tidak stabil (**Kriteria Schwarzschild**). Gumpalan plasma panas naik seperti air mendidih, melepaskan panas di atas, lalu turun kembali!
   - **Bintang bermassa rendah ($M < 0{,}35\,M_\odot$, Katai Merah)**: Konvektif penuh dari inti sampai permukaan—terus mengaduk bahan bakar hidrogen sehingga seluruh bintang terpakai!
   - **Matahari ($\sim 1\,M_\odot$)**: Inti dan zona radiatif di dalam ($\sim 70\%$ radius), lalu zona konveksi di 30% lapisan terluar (menciptakan granulasi di fotosfer).
   - **Bintang masif ($> 1{,}5\,M_\odot$)**: Siklus CNO ($\propto T^{17}$) menghasilkan energi sangat terkonsentrasi di pusat sehingga **intinya konvektif**, sedangkan selubung luarnya yang sangat panas dan terionisasi sempurna memiliki opasitas rendah sehingga **bersifat radiatif**!

---

## Contoh Terbimbing

### Contoh 1 · Berapa Ton Hidrogen yang Dibakar Matahari Setiap Detik?
Luminositas Matahari adalah $L_\odot = 3{,}828 \times 10^{26}\text{ W}$ (Joule/detik). Dengan efisiensi konversi massa fusi hidrogen $\eta = 0{,}0071$, hitung:
(a) Total massa yang hilang menjadi energi radiasi setiap detik.
(b) Total massa hidrogen yang diubah menjadi helium setiap detik!

**Perhitungan:**
1. Massa yang langsung terkonversi menjadi energi foton + neutrino per detik ($E = \Delta m c^2$):
   $$\frac{dm_{\text{energi}}}{dt} = \frac{L_\odot}{c^2} = \frac{3{,}828 \times 10^{26}\text{ J/s}}{(2{,}9979 \times 10^8\text{ m/s})^2} \approx \mathbf{4{,}26 \times 10^9\text{ kg/s}} \ (\approx 4{,}26\text{ juta ton/detik!})$$
2. Karena hanya $0{,}71\%$ dari massa hidrogen yang berubah menjadi energi, massa hidrogen yang dikonsumsi menjadi helium per detik adalah:
   $$\frac{dm_{\text{H}}}{dt} = \frac{4{,}26 \times 10^9}{0{,}0071} \approx \mathbf{6{,}00 \times 10^{11}\text{ kg/s}} \ (\approx 600\text{ juta ton hidrogen/detik!})$$

**Cek Kewajaran:** Jika hanya 10% massa Matahari ($0{,}10 \times 1{,}989 \times 10^{30}\text{ kg} \approx 2 \times 10^{29}\text{ kg}$) berada cukup panas di inti untuk fusi, umur deret utama Matahari adalah:
$$\tau_\odot \approx \frac{2 \times 10^{29}\text{ kg}}{6{,}00 \times 10^{11}\text{ kg/s}} \approx 3{,}3 \times 10^{17}\text{ s} \approx \mathbf{1{,}05 \times 10^{10}\text{ tahun} \ (10{,}5\text{ miliar tahun!})}$$
Angka yang luar biasa konsisten dengan prediksi Bab 13!

---

## Cek Pemahaman (Active Recall)

1. Mengapa detektor neutrino di Bumi (seperti Super-Kamiokande & Borexino) bisa menguji suhu inti Matahari detik ini juga, sementara cahaya Matahari yang kita lihat berasal dari energi yang diproduksi puluhan ribu tahun lalu di inti?
<details>
<summary>Lihat Pembahasan</summary>

Foton di dalam Matahari mengalami hamburan dan penyerapan ulang tak terhitung kali (*random walk*) akibat plasma yang sangat buram sehingga baru mencapai permukaan setelah $\sim 10^5$ tahun. Sebaliknya, **neutrino** hampir tidak berinteraksi dengan materi sehingga langsung menembus keluar dari inti Matahari dengan kecepatan mendekati $c$ dan tiba di Bumi dalam $\sim 8{,}3$ menit—menjadi "jendela waktu nyata" menuju reaksi fusi inti!

</details>

2. Jelaskan dengan Teorema Virial: apa yang terjadi jika reaksi fusi di inti Matahari tiba-tiba berhenti? Apakah inti Matahari langsung mendingin seperti kompor yang dimatikan?
<details>
<summary>Lihat Pembahasan</summary>

Tidak langsung mendingin! Saat fusi berhenti, tekanan termal gagal menahan gravitasi sehingga inti **menyusut**. Menurut Teorema Virial, penyusutan gravitasi melepaskan energi potensial di mana setengahnya dipancarkan keluar dan setengahnya menaikkan energi kinetik—sehingga **inti bintang justru memanas** ketika menyusut (mekanisme inilah yang nanti menyalakan pembakaran cangkang hidrogen dan inti helium di Bab 15!).

</details>

---

## Latihan Mandiri

**1. (Level A · Konversi Massa–Energi)** Sebuah pembangkit fusi di Bumi ingin menghasilkan daya konstan sebesar $1\text{ Gigawatt}$ ($10^9\text{ W}$) menggunakan reaksi yang mengubah $0{,}71\%$ massa bahan bakar hidrogen menjadi energi. Kira-kira berapa gram hidrogen yang dikonsumsi per hari ($86.400\text{ s}$)?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Energi per hari: $E = 10^9 \times 86.400 = 8{,}64 \times 10^{13}\text{ J}$.
Massa yang diubah menjadi energi: $\Delta m = E / c^2 = 8{,}64 \times 10^{13} / (8{,}987 \times 10^{16}) \approx 9{,}61 \times 10^{-4}\text{ kg} \approx 0{,}961\text{ g}$.
Massa hidrogen yang dibutuhkan: $m_{\text{H}} = 0{,}961 / 0{,}0071 \approx \mathbf{135\text{ gram/hari}}$! (Bandingkan dengan ribuan ton batu bara per hari pada PLTU biasa!)

</details>

**2. (Level B · Skala Suhu Inti Bintang)** Dari kesetimbangan hidrostatik kasar ($P_c \sim G M^2 / R^4$) dan hukum gas ideal ($P_c \sim \rho_c k_B T_c / (\mu m_H)$), buktikan bahwa suhu pusat bintang berbanding lurus dengan rasio massa terhadap radiusnya ($T_c \propto M / R$), lalu perkirakan suhu pusat sebuah bintang bermassa $2\,M_\odot$ dan radius $1{,}6\,R_\odot$ jika $T_{c,\,\odot} = 1{,}57 \times 10^7\text{ K}$ (asumsikan $\mu$ sama)!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Substitusi $\rho_c \sim M / R^3$:
$$\frac{G M^2}{R^4} \sim \frac{M}{R^3} \frac{k_B T_c}{\mu m_H} \implies T_c \propto \frac{\mu m_H G}{k_B} \frac{M}{R}$$
Maka untuk bintang $M = 2\,M_\odot$ dan $R = 1{,}6\,R_\odot$:
$$T_c \approx 1{,}57 \times 10^7 \times \frac{2{,}0}{1{,}6} = 1{,}57 \times 10^7 \times 1{,}25 \approx \mathbf{1{,}96 \times 10^7\text{ K}}$$
Karena $T_c > 1{,}8 \times 10^7\text{ K}$, bintang ini dominan memakai **Siklus CNO** yang sangat peka terhadap suhu!

</details>

**3. (Level C · Waktu Fusi Saat Cangkang &amp; Inti)** Untuk setiap kilogram hidrogen yang berubah menjadi helium, energi yang dilepas adalah $0{,}0071\,c^2 \approx 6{,}4 \times 10^{14}\text{ J/kg}$. Pada tahap evolusi lanjut, 3 inti helium-4 ($^4\text{He}$, massa $3 \times 4{,}00260\text{ u} = 12{,}00780\text{ u}$) berfusi melalui proses Triple-Alpha menjadi 1 inti karbon-12 ($^{12}\text{C}$, massa tepat $12{,}00000\text{ u}$). Hitung efisiensi fraksi massa ($\Delta m / m_{\text{awal}}$) proses Triple-Alpha dan jelaskan mengapa fase pembakaran helium berlangsung jauh lebih singkat daripada fase Deret Utama!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{\Delta m}{m_{\text{awal}}} = \frac{12{,}00780 - 12{,}00000}{12{,}00780} = \frac{0{,}00780}{12{,}00780} \approx \mathbf{6{,}5 \times 10^{-4} \ (0{,}065\%)}$$
Efisiensi konversi energi fusi Helium menjadi Karbon hanya **$\sim 1/11$ (kurang dari 10%)** dibandingkan fusi Hidrogen menjadi Helium ($0{,}71\%$), padahal saat fase raksasa bintang memancarkan luminositas $L$ puluhan hingga ratusan kali lebih besar! Energi cadangan $10\times$ lebih sedikit dibakar pada laju $>10\times$ lebih cepat—akibatnya fase pembakaran helium hanya bertahan sekitar $\sim 100\text{ juta tahun}$ (sekitar 1% dari umur deret utama Matahari!).

</details>

---

## Rangkuman

- Kesetimbangan hidrostatik ($dP/dr = -G M \rho / r^2$) dan Teorema Virial ($2K + U = 0$) bertindak sebagai termostat yang menjaga bintang deret utama stabil miliaran tahun.
- Fusi nuklir ($4\,\text{H} \to \text{He}$, $\Delta m / m \approx 0{,}71\%$) dapat berlangsung pada $1{,}57 \times 10^7\text{ K}$ berkat efek penerowongan kuantum.
- Bintang bermassa rendah-menengah memakai Rantai p-p; bintang bermassa $\gtrsim 1{,}3\,M_\odot$ memakai Siklus CNO dan memiliki inti konvektif.

**Langkah berikutnya:** Apa yang terjadi ketika hidrogen di inti akhirnya habis? Mari saksikan drama perubahan wujud bintang dari deret utama menjadi raksasa merah di [Bab 15 · Kelahiran & Evolusi Bintang](./16-kelahiran-dan-evolusi-bintang.md).
