---
title: "Bab 8 · Spektroskopi & Efek Doppler"
part: "Bagian II · Cahaya, Spektrum & Teleskop"
chapter: "Bab 8"
level: "Dasar → Lanjut"
readingTime: "26 menit"
prerequisites: "Bab 6 · Atom & energi foton"
---

# Bab 8 · Spektroskopi & Efek Doppler

Pada tahun 1835, filsuf Auguste Comte menyatakan bahwa manusia *selamanya tidak akan pernah tahu* komposisi kimia bintang karena kita tak mungkin menyentuhnya. Ironisnya, kurang dari tiga puluh tahun kemudian, **Gustav Kirchhoff dan Robert Bunsen** mematahkan ramalan itu dengan menemukan bahwa setiap unsur kimia meninggalkan "kode batang" unik dalam pelangi cahaya bintang—dan unsur **Helium** bahkan pertama kali ditemukan di spektrum Matahari (1868) sebelum ditemukan di Bumi!

Jika fotometri adalah foto hitam-putih atau berwarna kasar, maka **spektroskopi** adalah tes darah lengkap alam semesta. Dari garis-garis tipis spektrum sebuah bintang atau galaksi, kita bisa membaca komposisi kimia, suhu, kerapatan atmosfer, medan magnet, rotasi, hingga kecepatan geraknya sepanjang garis pandang!

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menjelaskan kondisi terbentuknya spektrum **kontinu, garis emisi, dan garis serapan** melalui **Tiga Hukum Kirchhoff**.
2. Menghubungkan garis spektrum atom (terutama deret Balmer hidrogen) dengan lompatan tingkat energi elektron.
3. Menghitung **kecepatan radial ($v_r$)** objek langit menggunakan **Efek Doppler** (non-relativistik maupun relativistik).
4. Memahami mengapa kekuatan garis spektrum bintang bergantung tajam pada **suhu (Persamaan Boltzmann–Saha)**, bukan semata kelimpahan unsur (`[Jalur Lanjut]`).

---

## 1. Tiga Hukum Kirchhoff & Sidik Jari Atom

![Tiga Hukum Spektroskopi Kirchhoff](../assets/diagrams/hukum-kirchhoff-spektrum.svg)

Pada pertengahan abad ke-19, Kirchhoff merumuskan aturan empiris kapan ketiga jenis spektrum muncul:

1. **Spektrum Kontinu**: Benda padat panas atau gas berkerapatan tinggi yang panas (misal fotosfer bagian dalam bintang) memancarkan seluruh warna pelangi tanpa celah, mengikuti kurva benda hitam Planck.
2. **Spektrum Garis Emisi**: Gas panas berkerapatan rendah (misal nebula emisi seperti Nebula Orion atau kromosfer Matahari saat gerhana) memancarkan cahaya hanya pada panjang gelombang diskret tertentu—tampak sebagai garis-garis terang di atas latar gelap.
3. **Spektrum Garis Serapan (*Absorption Lines*)**: Ketika cahaya kontinu dari sumber panas menembus lapisan gas yang lebih dingin dan tipis di depannya (misal atmosfer luar bintang), atom-atom gas menyerap foton tepat pada panjang gelombang khasnya—meninggalkan garis-garis gelap (*Garis Fraunhofer*) memotong pelangi kontinu.

### Mengapa Garisnya Terpisah Tajam? (Model Kuantum Atom)
Dalam atom, elektron tidak boleh berada pada sembarang jarak dari inti; energinya terkuantisasi pada tingkat-tingkat diskret $E_1, E_2, E_3, \dots$. Untuk atom hidrogen (model Bohr), energi tingkat ke-$n$ adalah:

$$E_n = -\frac{13{,}6\text{ eV}}{n^2}, \qquad n = 1, 2, 3, \dots$$

- **Absorpsi (Serapan)**: Elektron meloncat dari tingkat rendah ($n_{\text{bawah}}$) ke tingkat tinggi ($n_{\text{atas}}$) hanya jika ia menyerap foton yang energinya **persis sama** dengan selisih energi $\Delta E = E_{\text{atas}} - E_{\text{bawah}} = hc / \lambda$.
- **Emisi**: Saat elektron jatuh kembali dari tingkat tinggi ke rendah, ia memancarkan foton dengan energi $\Delta E$ yang sama persis.

Untuk atom hidrogen, panjang gelombang transisinya mengikuti **Rumus Rydberg**:

$$\frac{1}{\lambda} = R_H \left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right), \qquad R_H \approx 1{,}09678 \times 10^7\text{ m}^{-1}$$

Tiga deret transisi hidrogen yang paling terkenal di astronomi:
- **Deret Lyman** ($n_1 = 1 \leftrightarrow n_2 \ge 2$): terletak di **Ultraviolet** (misalnya Lyman-$\alpha$ pada $121{,}6\text{ nm}$).
- **Deret Balmer** ($n_1 = 2 \leftrightarrow n_2 \ge 3$): terletak di **Cahaya Tampak**! Garis **$\text{H}\alpha$** ($n = 3 \leftrightarrow 2$, merah terang pada **$656{,}28\text{ nm}$**) memberi warna merah muda khas pada nebula pembentuk bintang, diikuti $\text{H}\beta$ ($486{,}1\text{ nm}$) dan $\text{H}\gamma$ ($434{,}0\text{ nm}$).
- **Deret Paschen** ($n_1 = 3 \leftrightarrow n_2 \ge 4$): terletak di **Inframerah dekat**.

> [!TIP] Mengapa Gas Penyerap Tetap Menyebabkan Garis Gelap Meski Ia Memancarkan Kembali Foton?
> Pertanyaan cerdas: bukankah atom di atmosfer bintang yang menyerap foton $\text{H}\alpha$ akan memancarkannya kembali beberapa nanodetik kemudian? Benar! Namun cahaya dari fotosfer datang **terarah langsung ke teleskopmu**, sedangkan atom di atmosfer memancarkan ulang foton ke **segala arah acak ($4\pi$ steradian)**! Akibatnya, jumlah foton $\text{H}\alpha$ yang menuju arah kita berkurang drastis sehingga garis itu tampak gelap dibanding kontinum di kanan-kirinya.

---

## 2. Efek Doppler: Mengukur Kecepatan Tanpa Menyentuh Bintang

Seperti bunyi sirene ambulans yang melengking tinggi saat mendekat dan merendah saat menjauh, panjang gelombang cahaya pun bergeser ketika sumber dan pengamat bergerak relatif satu sama lain sepanjang garis pandang (**kecepatan radial**, $v_r$).

- Jika sumber **menjauh** ($v_r > 0$), panjang gelombang meregang ke arah lebih panjang: **pergeseran merah (*redshift*)**.
- Jika sumber **mendekat** ($v_r < 0$), panjang gelombang tertekan lebih pendek: **pergeseran biru (*blueshift*)**.

Pada kecepatan biasa ($|v_r| \ll c$), pergeseran panjang gelombang $\Delta\lambda = \lambda_{\text{teramati}} - \lambda_0$ memenuhi rumus **Doppler Klasik**:

$$z \equiv \frac{\lambda_{\text{teramati}} - \lambda_0}{\lambda_0} = \frac{\Delta\lambda}{\lambda_0} \approx \frac{v_r}{c}$$

*(Perhatikan! Efek Doppler hanya peka terhadap gerak **mendekat/menjauh / radial**, BUKAN gerak menyamping tegak lurus garis pandang / gerak tangensial, kecuali pada efek relativistik orde kedua.)*

### Efek Doppler Relativistik (Kecepatan Tinggi)
Untuk semburan kuasar atau galaksi yang bergerak mendekati kecepatan cahaya, dilatasi waktu relativitas khusus ikut bekerja sehingga faktor pergeseran merah ($z$) dirumuskan secara eksak sebagai:

$$1 + z = \frac{\lambda_{\text{teramati}}}{\lambda_0} = \sqrt{\frac{1 + \beta}{1 - \beta}}, \qquad \beta = \frac{v_r}{c}$$

> [!WARNING] Miskonsepsi Umum: "Garis Balmer Kuat = Bintang Pasti Kaya Hidrogen, Garis Lemah = Sedikit Hidrogen"
> Bintang tipe G seperti Matahari punya garis serapan hidrogen Balmer yang jauh lebih lemah daripada bintang tipe A seperti Sirius, padahal **keduanya tersusun atas ~71% hidrogen**! Mengapa? Garis Balmer hanya menyerap jika elektron hidrogen sudah terangkat ke tingkat $n=2$. Di bintang dingin (M/K), hampir semua elektron tertidur di $n=1$ sehingga tak bisa menyerap Balmer; di bintang super panas (O), hampir semua hidrogen sudah terionisasi sempurna (elektronnya lepas!) sehingga juga tak ada elektron di $n=2$!

---

## 3. `[Jalur Lanjut]` Persamaan Boltzmann, Saha & Profil Garis Spektrum

Untuk menerjemahkan intensitas garis spektrum secara kuantitatif menjadi suhu dan kelimpahan unsur di atmosfer bintang, astrofisikawan memakai dua hukum fisika statistik sekaligus:

1. **Persamaan Boltzmann** (distribusi populasi antar-tingkat eksitasi dalam satu tingkat ionisasi):
   $$\frac{N_b}{N_a} = \frac{g_b}{g_a} e^{-(E_b - E_a) / (k_B T)}$$
   di mana $g_a, g_b$ adalah bobot statistik (*degeneracy*) tingkat energi $E_a, E_b$. Untuk menggerakkan elektron hidrogen dari $n=1$ ke $n=2$ ($\Delta E = 10{,}2\text{ eV}$), suhu harus mendekati $\sim 10.000\text{ K}$ agar faktor eksponensialnya cukup signifikan.

2. **Persamaan Saha** (distribusi rasio antar-tingkat ionisasi, misalnya $\text{H}\,\text{II} / \text{H}\,\text{I}$):
   $$\frac{N_{i+1}}{N_i} = \frac{2 k_B T Z_{i+1}}{P_e Z_i} \left(\frac{2\pi m_e k_B T}{h^2}\right)^{3/2} e^{-\chi_i / (k_B T)}$$
   di mana $P_e$ adalah tekanan elektron, $Z$ fungsi partisi, dan $\chi_i$ energi ionisasi. Menggabungkan Boltzmann dan Saha menunjukkan dengan tepat mengapa **puncak kekuatan garis Balmer muncul pada $T \approx 9.500\text{ K}$ (Bintang Tipe A)**!

3. **Pelebaran Garis Spektrum (*Line Broadening*)**: Garis spektrum tidak pernah setipis jarum; lebarnya mengungkap kondisi fisis bintang:
   - *Pelebaran Termal (Doppler termal)*: gerak acak atom akibat suhu $T$.
   - *Pelebaran Tekanan (Stark/collisional)*: makin rapat atmosfer (bintang deret utama vs raksasa), makin lebar garisnya—memungkinkan kita membedakan bintang raksasa dari katai hanya lewat ketajaman garis!
   - *Pelebaran Rotasi*: satu tepi bintang berotasi mendekat (*blueshift*) dan tepi lain menjauh (*redshift*), melebarkan seluruh garis.
   - *Efek Zeeman*: pemisahan garis akibat medan magnet kuat (misal di bintik Matahari).

---

## Contoh Terbimbing

### Contoh 1 · Menghitung Energi Foton & Panjang Gelombang $\text{H}\alpha$
Hitung energi foton dan panjang gelombang transisi Balmer $\text{H}\alpha$ (dari $n_2 = 3$ ke $n_1 = 2$) pada atom hidrogen!

**Perhitungan:**
1. Selisih energi tingkat:
   $$E_3 = -\frac{13{,}6\text{ eV}}{3^2} = -1{,}511\text{ eV}, \qquad E_2 = -\frac{13{,}6\text{ eV}}{2^2} = -3{,}400\text{ eV}$$
   $$\Delta E = E_3 - E_2 = 3{,}400 - 1{,}511 = \mathbf{1{,}889\text{ eV}}$$
2. Konversi ke panjang gelombang menggunakan angka hafalan emas $hc \approx 1.240\text{ eV}\cdot\text{nm}$:
   $$\lambda = \frac{hc}{\Delta E} \approx \frac{1.239{,}8\text{ eV}\cdot\text{nm}}{1{,}889\text{ eV}} \approx \mathbf{656{,}3\text{ nm}}$$
**Cek Kewajaran:** $656{,}3\text{ nm}$ berada di pita cahaya **merah**, tepat seperti warna merah khas Nebula Orion dan kromosfer Matahari!

### Contoh 2 · Mengukur Kecepatan Bintang dengan Efek Doppler
Dalam laboratorium, garis $\text{H}\alpha$ berada tepat pada $\lambda_0 = 656{,}28\text{ nm}$. Pada spektrum bintang Vega, garis yang sama terukur pada $\lambda = 656{,}25\text{ nm}$; sedangkan pada bintang jauh Barnard, terukur pada $\lambda = 656{,}04\text{ nm}$. Hitung kecepatan radial Bintang Barnard!

**Perhitungan:**
$$\Delta\lambda = \lambda - \lambda_0 = 656{,}04 - 656{,}28 = -0{,}24\text{ nm}$$
$$v_r = c \frac{\Delta\lambda}{\lambda_0} = (2{,}9979 \times 10^5\text{ km/s}) \times \left(\frac{-0{,}24}{656{,}28}\right) \approx \mathbf{-109{,}6\text{ km/s}}$$
Tanda negatif berarti **pergeseran biru (*blueshift*)**: Bintang Barnard sedang meluncur **mendekati** Tata Surya pada kecepatan $\approx 110\text{ km/s}$!

---

## Cek Pemahaman (Active Recall)

1. Mengapa spektrum Matahari berupa spektrum serapan (garis-garis gelap di atas pelangi kontinu), bukan spektrum emisi penuh?
<details>
<summary>Lihat Pembahasan</summary>

Bagian fotosfer dalam yang panas dan rapat memancarkan **spektrum kontinu**. Sebelum mencapai ruang angkasa, cahaya tersebut melewati lapisan atmosfer Matahari bagian atas yang lebih tipis dan sedikit lebih dingin (~4.500 K dibanding ~5.800 K), sehingga atom-atom di atmosfer atas menyerap panjang gelombang khasnya dan menciptakan **garis serapan Fraunhofer** (Hukum III Kirchhoff).

</details>

2. Sebuah bintang bergerak tepat **menyamping** (tegak lurus terhadap garis pandang kita dari Bumi) dengan kecepatan $150\text{ km/s}$. Berapa pergeseran Doppler klasik $\Delta\lambda$ garis $\text{H}\alpha$ yang akan terukur?
<details>
<summary>Lihat Pembahasan</summary>

Pada rumus Doppler non-relativistik, $\Delta\lambda/\lambda_0 = v_r / c$. Karena gerak bintang tegak lurus garis pandang, komponen kecepatan radialnya $v_r = 0$, sehingga **$\Delta\lambda \approx 0$** (hanya ada efek Doppler transversal relativistik yang teramat kecil orde $(v/c)^2 \sim 2{,}5 \times 10^{-7}$). Gerak menyamping diukur lewat pergeseran posisi di langit (**gerak diri / *proper motion***), bukan lewat Doppler!

</details>

---

## Latihan Mandiri

**1. (Level A · Garis Spektrum)** Hitung panjang gelombang transisi Lyman-$\alpha$ hidrogen ($n = 2 \to n = 1$) menggunakan tingkat energi Bohr $E_n = -13{,}6/n^2\text{ eV}$, dan tentukan pita spektrumnya!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\Delta E = 13{,}6\left(\frac{1}{1^2} - \frac{1}{2^2}\right) = 13{,}6 \times 0{,}75 = 10{,}2\text{ eV}$$
$$\lambda = \frac{1.239{,}8\text{ eV}\cdot\text{nm}}{10{,}2\text{ eV}} \approx \mathbf{121{,}5\text{ nm}}$$
Ini terletak di pita **Ultraviolet jauh** (terserap atmosfer Bumi sehingga hanya bisa diamati dari luar angkasa).

</details>

**2. (Level B · Bintang Biner Spektroskopis)** Dalam sistem bintang biner spektroskopis, garis spektrum terukur berosilasi berkala antara $\lambda_{\min} = 500{,}05\text{ nm}$ dan $\lambda_{\max} = 500{,}35\text{ nm}$ (panjang gelombang diam di lab $\lambda_0 = 500{,}00\text{ nm}$).
(a) Berapa kecepatan radial pusat massa sistem bintang biner tersebut relatif terhadap Matahari?
(b) Berapa kecepatan orbit komponen bintang sepanjang garis pandang relatif terhadap pusat massa biner?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) Panjang gelombang rata-rata pusat massa sistem adalah:
$$\lambda_{\text{sys}} = \frac{500{,}05 + 500{,}35}{2} = 500{,}20\text{ nm}$$
Pergeseran sistem terhadap lab $\Delta\lambda_{\text{sys}} = +0{,}20\text{ nm}$, sehingga kecepatan menjauh pusat massa sistem:
$$v_{\text{sys}} = c \frac{0{,}20}{500{,}00} = 2{,}9979 \times 10^5 \times 4 \times 10^{-4} \approx \mathbf{+119{,}9\text{ km/s}}$$

(b) Amplitudo osilasi di sekitar $\lambda_{\text{sys}}$ adalah $\Delta\lambda_{\text{orb}} = 500{,}35 - 500{,}20 = 0{,}15\text{ nm}$, sehingga amplitudo kecepatan orbit sepanjang garis pandang ($v\sin i$) adalah:
$$K = c \frac{0{,}15}{500{,}00} \approx \mathbf{89{,}9\text{ km/s}}$$

</details>

**3. (Level C · Doppler Relativistik Kuasar)** Sebuah kuasar jauh memiliki garis Lyman-$\alpha$ ($\lambda_0 = 121{,}6\text{ nm}$) yang teramati pada panjang gelombang $\lambda = 364{,}8\text{ nm}$ (pergeseran merah $z = 2{,}0$).
(a) Jika seseorang keliru memakai rumus non-relativistik $v/c = z$, kecepatan tak masuk akal apa yang muncul?
(b) Hitung kecepatan resesi kuasar jika diartikan dengan rumus **Doppler relativistik**! *(Catatan: di Bab 19 kita akan melihat bahwa untuk skala kosmologis, $z$ sebenarnya berasal dari pengembangan ruang, bukan sekadar Doppler khusus!)*
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) Dengan rumus klasik keliru, $v = 2{,}0\,c$ (dua kali kecepatan cahaya—mustahil dalam relativitas khusus!).

(b) Dengan rumus Doppler relativistik:
$$1 + z = 3{,}0 = \sqrt{\frac{1 + \beta}{1 - \beta}} \implies 9 = \frac{1 + \beta}{1 - \beta}$$
$$9(1 - \beta) = 1 + \beta \implies 8 = 10\beta \implies \beta = \mathbf{0{,}80} \ (v = 0{,}80\,c \approx 240.000\text{ km/s})$$

</details>

---

## Rangkuman

- Tiga hukum Kirchhoff menjelaskan spektrum kontinu, emisi (gas panas tipis), dan serapan (gas dingin di depan sumber kontinu).
- Panjang gelombang garis atom ditentukan oleh lompatan energi terkuantisasi ($\Delta E = hc/\lambda$); kekuatan garis sangat sensitif pada suhu melalui persamaan Boltzmann dan Saha.
- Efek Doppler ($\Delta\lambda/\lambda_0 \approx v_r / c$) memungkinkan astronom mengukur kecepatan radial bintang, mendeteksi bintang biner, hingga menemukan eksoplanet.

**Langkah berikutnya:** Untuk menangkap spektrum yang sangat redup dari bintang jauh, kita butuh "ember pengumpul cahaya" yang mumpuni. Mari pelajari fisika teleskop dan era baru pengamatan di [Bab 9 · Teleskop & Astronomi Multi-Messenger](./10-optika-teleskop-dan-multi-messenger.md).
