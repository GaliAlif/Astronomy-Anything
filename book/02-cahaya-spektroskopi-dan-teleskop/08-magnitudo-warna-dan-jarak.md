---
title: "Bab 7 · Magnitudo, Warna & Paralaks"
part: "Bagian II · Cahaya, Spektrum & Teleskop"
chapter: "Bab 7"
level: "Dasar → Menengah"
readingTime: "24 menit"
prerequisites: "Bab 1 & Bab 6 · Logaritma basis 10"
---

# Bab 7 · Magnitudo, Warna & Paralaks

Lebih dari dua ribu tahun lalu, astronom Yunani **Hipparchus** menyusun katalog bintang pertama dengan membagi kecerlangan bintang menjadi enam kelas: bintang paling terang disebut **magnitudo 1** dan bintang paling redup yang masih nyaris tak terlihat mata telanjang disebut **magnitudo 6**. Dua milenium kemudian, para astronom menyadari mata manusia merespons terang cahaya secara **logaritmik** (Hukum Weber–Fechner), bukan linier!

Warisan kuno itu dibakukan menjadi skala modern yang sangat unik—dan sering membuat pemula bingung karena **angka yang lebih kecil (bahkan negatif!) berarti bintang lebih terang**. Bab ini membongkar tuntas matematika skala magnitudo Pogson, indeks warna untuk mengukur suhu bintang lewat filter fotometri, hingga metode emas pengukuran jarak kosmos: **paralaks trigonometri**.

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menghitung rasio kecerlangan (fluks) dan **magnitudo tampak ($m$)** menggunakan **Persamaan Pogson**.
2. Membedakan **magnitudo tampak ($m$)** dari **magnitudo mutlak ($M$)** lewat **Modulus Jarak** (termasuk koreksi ekstinsi debu $A_V$).
3. Menjelaskan cara kerja filter fotometri ($U, B, V$) dan **indeks warna ($B - V$)** untuk mengukur suhu bintang.
4. Menurunkan hubungan jarak dan sudut paralaks $d = 1/p$ beserta batasan pengukuran satelit modern seperti **Gaia**.

---

## 1. Skala Magnitudo Pogson (Mengapa Terbalik & Logaritmik?)

Pada tahun 1856, **Norman Pogson** mendapati bahwa bintang bermagnitudo $1$ ternyata sekitar **$100\text{ kali}$ lebih terang** fluksnya daripada bintang bermagnitudo $6$. Artinya, selisih $\Delta m = 5\text{ magnitudo}$ tepat didefinisikan sebagai rasio fluks $100 : 1$!

Berapakah rasio fluks untuk selisih **1 magnitudo**?
$$r^5 = 100 \implies r = 100^{1/5} = 10^{2/5} \approx 2{,}511886$$

Jadi, untuk dua sumber cahaya dengan fluks $F_1$ dan $F_2$ serta magnitudo tampak $m_1$ dan $m_2$:

$$\frac{F_1}{F_2} = 100^{(m_2 - m_1)/5} = 10^{0{,}4\,(m_2 - m_1)}$$

Mengambil $\log_{10}$ di kedua ruas menghasilkan **Persamaan Pogson**:

$$m_1 - m_2 = -2{,}5 \log_{10}\left(\frac{F_1}{F_2}\right)$$

> [!TIP] Patokan Cepat Skala Magnitudo di Kepala
> - $\Delta m = 1\text{ mag} \longrightarrow$ perbedaan kecerlangan $\approx 2{,}51\times$
> - $\Delta m = 2{,}5\text{ mag} \longrightarrow$ perbedaan kecerlangan $= 10\times$
> - $\Delta m = 5\text{ mag} \longrightarrow$ perbedaan kecerlangan $= 100\times$ (tepat!)
> - $\Delta m = 10\text{ mag} \longrightarrow$ perbedaan kecerlangan $= 10.000\times$
>
> Contoh nyata: Matahari ($m_\odot = -26{,}74$), Bulan purnama ($m \approx -12{,}7$), Venus terang ($m \approx -4{,}5$), Sirius ($m = -1{,}46$), batas mata telanjang di langit gelap ($m \approx +6{,}5$), dan batas deteksi JWST ($m \approx +34$). Selisih Matahari dan Sirius sekitar $25{,}3\text{ mag}$, artinya Matahari tampak lebih dari $10^{10}$ (sepuluh miliar) kali lebih terang dari Sirius!

---

## 2. Magnitudo Mutlak ($M$) & Modulus Jarak

Magnitudo tampak ($m$) mencampurkan dua hal sekaligus: **kecerlangan asli** bintang dan **jaraknya** dari Bumi. Bintang raksasa yang sangat terang di jauh sana bisa tampak redup ($m$ besar), sementara bintang katai redup yang dekat bisa tampak terang.

Untuk membandingkan kecerlangan sejati bintang secara adil, astronom mendefinisikan **Magnitudo Mutlak ($M$)**: *magnitudo tampak yang akan dimiliki sebuah bintang andaikan ia diletakkan tepat pada jarak standar **$d = 10\text{ parsec}$** ($\approx 32{,}6\text{ ly}$) tanpa penghalangan debu*.

Mari kita turunkan hubungannya dari hukum kuadrat terbalik $F \propto L / d^2$:
$$\frac{F(d)}{F(10\text{ pc})} = \left(\frac{10\text{ pc}}{d_{\text{pc}}}\right)^2$$
Masukkan ke Persamaan Pogson:
$$m - M = -2{,}5 \log_{10}\left(\frac{10\text{ pc}}{d_{\text{pc}}}\right)^2 = 5 \log_{10}\left(\frac{d_{\text{pc}}}{10}\right)$$

Sehingga lahirlah **Persamaan Modulus Jarak**:

$$m - M = 5 \log_{10}(d_{\text{pc}}) - 5$$

- Jika $d = 10\text{ pc}$, maka $m - M = 0 \implies m = M$.
- Jika $d > 10\text{ pc}$, bintang tampak lebih redup daripada di jarak standar sehingga $m > M$ (modulus jarak positif).
- Jika $d < 10\text{ pc}$ (seperti Matahari yang berjarak $1\text{ AU} \approx 4{,}848 \times 10^{-6}\text{ pc}$!), $m \ll M$. Magnitudo mutlak visual Matahari hanyalah $M_V = +4{,}83$—andai Matahari berada di jarak $10\text{ pc}$, ia hanyalah bintang redup yang nyaris tak tampak di langit kota!

### Koreksi Ekstinsi Debu Antarbintang ($A$)
Di dalam cakram Bima Sakti, butiran debu halus menyerap dan menghamburkan sebagian cahaya bintang sehingga bintang tampak lebih redup sebesar $A_\lambda$ magnitudo (ekstinsi). Persamaan modulus jarak yang realistis adalah:

$$m - M = 5 \log_{10}(d_{\text{pc}}) - 5 + A$$

Mengabaikan debu $A$ akan membuat kita menaksir jarak bintang **terlalu jauh** daripada jarak sebenarnya!

---

## 3. Fotometri & Indeks Warna ($B - V$)

Alih-alih mengamati seluruh panjang gelombang sekaligus (**magnitudo bolometrik**, $m_{\text{bol}}$), astronom mengukur kecerlangan melalui filter standar yang hanya meloloskan pita panjang gelombang tertentu—paling terkenal adalah sistem **Johnson–Cousins ($U, B, V, R, I$)** dengan tiga filter klasik:
- **$U$ (Ultraviolet)**: $\lambda_{\text{eff}} \approx 365\text{ nm}$
- **$B$ (Blue / Biru)**: $\lambda_{\text{eff}} \approx 445\text{ nm}$
- **$V$ (Visual / Kuning-Hijau)**: $\lambda_{\text{eff}} \approx 551\text{ nm}$

Selisih antara magnitudo di filter biru dan visual disebut **indeks warna ($B - V$)**:

$$B - V = m_B - m_V = M_B - M_V$$

Perhatikan keajaiban indeks warna:
1. **Tidak bergantung pada jarak!** (Selama tidak ada pemerahan debu; faktor $5\log d - 5$ langsung saling meniadakan antara $m_B$ dan $m_V$!)
2. **Langsung mengukur suhu bintang!** Ingat bahwa magnitudo lebih *kecil* berarti *lebih terang*.
   - Bintang **panas** memancarkan lebih banyak cahaya biru daripada visual ($F_B > F_V \implies m_B < m_V$), sehingga **$B - V$ bernilai kecil atau negatif** (misal bintang O/B: $B - V \approx -0{,}3$).
   - Bintang **dingin** lebih terang di pita merah/visual daripada biru ($F_B < F_V \implies m_B > m_V$), sehingga **$B - V$ bernilai besar dan positif** (misal bintang M: $B - V \approx +1{,}5$; Matahari: $B - V \approx +0{,}65$).

> [!WARNING] Miskonsepsi Umum: "Bintang dengan Indeks (B − V) Besar Berarti Lebih Biru"
> Hati-hati terbalik karena sifat skala magnitudo! Karena magnitudo kecil = terang, nilai **$B - V$ kecil/negatif** justru berarti bintang itu **biru (panas)**, sedangkan **$B - V$ positif besar** berarti bintang itu **merah (dingin)**!

---

## 4. Paralaks Trigonometri: Penggaris Geometri Alam Semesta

![Geometri Paralaks Trigonometri](../assets/diagrams/paralaks-bintang.svg)

Rentangkan satu jari di depan hidungmu, lalu tutup mata kiri dan kanan bergantian: jari tampak melompat melawan latar belakang dinding yang jauh. Semakin jauh jarimu, semakin kecil lompatan sudutnya.

Bumi melakukan hal yang sama saat mengelilingi Matahari dengan radius baseline $1\text{ AU}$. Setiap enam bulan, posisi Bumi bergeser sejauh $2\text{ AU}$, membuat bintang dekat tampak bergeser membentuk elips kecil di langit relatif terhadap galaksi/quasar latar yang amat jauh. **Sudut paralaks ($p$)** didefinisikan sebagai **setengah** pergeseran sudut total selama enam bulan (bersesuaian dengan baseline $1\text{ AU}$):

$$\tan p = \frac{1\text{ AU}}{d}$$

Karena $p$ amat sangat kecil ($< 1''$ bahkan untuk bintang terdekat Proxima Centauri di mana $p = 0{,}768''$!), kita memakai aproksimasi sudut kecil $\tan p \approx p_{\text{rad}} = p'' / 206.265$:

$$d_{\text{AU}} = \frac{206.265}{p''}$$

Karena $1\text{ pc} = 206.265\text{ AU}$, definisi parsec menyederhanakan rumus jarak menjadi bentuk paling elegan di seluruh astronomi:

$$d_{\text{pc}} = \frac{1}{p''}$$

Misi antariksa Eropa **Gaia** saat ini mengukur paralaks dengan ketelitian puluhan *mikrodetik busur* ($\sim 20\,\mu\text{as}$), memungkinkan pengukuran jarak geometris langsung hingga ribuan parsec ke dalam Galaksi Bima Sakti!

### `[Jalur Lanjut]` Koreksi Bolometrik & Ketidakpastian Lutz–Kelker
Bintang sangat panas memancarkan sebagian besar energinya di ultraviolet, sementara bintang sangat dingin di inframerah. Filter visual $V$ hanya menangkap sebagian kecil energinya. Selisih antara magnitudo bolometrik total dan magnitudo visual disebut **Koreksi Bolometrik ($\text{BC}$)**:
$$\text{BC} = m_{\text{bol}} - m_V = M_{\text{bol}} - M_V$$
*(Dalam konvensi standar IAU, $M_{\text{bol},\,\odot} = +4{,}74$, sehingga $\text{BC}_\odot \approx -0{,}09$, dan hubungan eksak ke luminositas total bintang adalah $M_{\text{bol}} - M_{\text{bol},\,\odot} = -2{,}5\log_{10}(L / L_\odot)$.)*

---

## Contoh Terbimbing

### Contoh 1 · Magnitudo Gabungan Bintang Ganda
Dua bintang kembar dalam sistem biner tak terpisahkan oleh mata telanjang masing-masing memiliki magnitudo tampak $m_1 = m_2 = 3{,}00$. Berapa magnitudo tampak total keduanya jika cahaya keduanya bergabung menjadi satu titik cahaya?

**Strategi Fisis & Perhitungan:**
Ingat: magnitudo **tidak boleh langsung dijumlahkan**! Yang dijumlahkan adalah **fluksnya** ($F_{\text{tot}} = F_1 + F_2 = 2 F_1$).
$$m_{\text{tot}} - m_1 = -2{,}5 \log_{10}\left(\frac{F_{\text{tot}}}{F_1}\right) = -2{,}5 \log_{10}(2) \approx -2{,}5 \times 0{,}3010 = -0{,}753$$
$$m_{\text{tot}} = 3{,}00 - 0{,}753 \approx \mathbf{2{,}25}$$
**Cek Kewajaran:** Dua sumber cahaya identik membuat cahaya $2\times$ lebih terang, sehingga magnitudonya harus lebih kecil sekitar $0{,}75\text{ mag}$ ($2{,}25 < 3{,}00$). Benar!

### Contoh 2 · Menghitung Jarak, Paralaks, dan Magnitudo Mutlak Sirius A
Sirius A memiliki magnitudo tampak $m_V = -1{,}46$ dan sudut paralaks $p = 0{,}379''$. Hitung: (a) jaraknya dalam parsec dan tahun cahaya, serta (b) magnitudo mutlak visualnya ($M_V$).

**Perhitungan:**
1. Jarak dari paralaks:
   $$d = \frac{1}{0{,}379''} \approx \mathbf{2{,}639\text{ pc}} \approx 8{,}61\text{ ly}$$
2. Magnitudo mutlak dari Modulus Jarak:
   $$M_V = m_V - 5\log_{10}(d_{\text{pc}}) + 5 = -1{,}46 - 5\log_{10}(2{,}639) + 5$$
   $$M_V = -1{,}46 - 5(0{,}4214) + 5 = -1{,}46 - 2{,}107 + 5 \approx \mathbf{+1{,}43}$$

**Makna Fisis:** Jika Sirius A ($M_V = +1{,}43$) dan Matahari ($M_V = +4{,}83$) dijejerkan pada jarak standar $10\text{ pc}$, selisihnya $\Delta M = 3{,}40\text{ mag}$, artinya Sirius A secara intrinsik sekitar $10^{0{,}4 \times 3{,}40} \approx 23\times$ lebih terang di pita visual daripada Matahari!

---

## Cek Pemahaman (Active Recall)

1. Andaikan seorang pengamat berdiri di Mars (jarak orbit $a = 1{,}524\text{ AU}$ dari Matahari). Apakah nilai sudut paralaks $p$ untuk bintang yang sama menjadi lebih besar atau lebih kecil jika diukur dari Mars dibanding dari Bumi?
<details>
<summary>Lihat Pembahasan</summary>

Baseline orbit Mars adalah $1{,}524\text{ AU}$ (sekitar $1{,}5\times$ lebih lebar daripada baseline Bumi). Dengan jarak bintang $d$ yang sama, sudut paralaks $p_{\text{Mars}} = 1{,}524 / d_{\text{pc}}$ menjadi **$1{,}524\times$ lebih besar** dan lebih mudah diukur!

</details>

2. Mengapa debu antarbintang tidak hanya meredupkan cahaya bintang ($m$ bertambah), tetapi juga membuat bintang tampak lebih merah ($B - V$ membesar), persis seperti Matahari terbenam?
<details>
<summary>Lihat Pembahasan</summary>

Butiran debu antarbintang berukuran sub-mikrometer menghamburkan panjang gelombang pendek (**biru**) jauh lebih efektif daripada panjang gelombang panjang (**merah**). Akibatnya $A_B > A_V$, sehingga foton merah lebih banyak lolos ke teleskop dan indeks warna terukur $(B - V)$ bergeser positif (**pemerahan antarbintang / *interstellar reddening***).

</details>

---

## Latihan Mandiri

**1. (Level A · Pogson)** Bintang A memiliki magnitudo tampak $+1{,}0$ sedangkan Bintang B memiliki magnitudo tampak $+6{,}0$. Berapa kali lebih besarkah fluks cahaya Bintang A yang diterima Bumi dibandingkan Bintang B?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$\frac{F_A}{F_B} = 100^{(6{,}0 - 1{,}0)/5} = 100^1 = \mathbf{100\text{ kali lebih terang}}$$

</details>

**2. (Level B · Modulus Jarak &amp; Ekstinsi)** Sebuah bintang raksasa diketahui memiliki magnitudo mutlak $M_V = -2{,}0$ dan diamati dari Bumi pada magnitudo tampak $m_V = +10{,}0$.
(a) Jika diasumsikan ruang kosong tanpa debu ($A_V = 0$), berapa perkiraan jaraknya?
(b) Jika sebenarnya terdapat ekstinsi debu sebesar $A_V = 2{,}0\text{ mag}$ di sepanjang garis pandang, berapakah jarak sejatinya?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) Tanpa debu:
$$5\log_{10}(d) = m_V - M_V + 5 = 10{,}0 - (-2{,}0) + 5 = 17{,}0 \implies \log_{10}(d) = 3{,}4 \implies d = 10^{3{,}4} \approx \mathbf{2.512\text{ pc}}$$

(b) Dengan ekstinsi $A_V = 2{,}0$:
$$5\log_{10}(d_{\text{sejati}}) = 10{,}0 - (-2{,}0) + 5 - 2{,}0 = 15{,}0 \implies \log_{10}(d_{\text{sejati}}) = 3{,}0 \implies d_{\text{sejati}} = \mathbf{1.000\text{ pc}}$$
Lihat betapa besar dampaknya: mengabaikan debu $2\text{ mag}$ membuat taksiran jarak meleset $2{,}5\times$ terlalu jauh!

</details>

**3. (Level C · Bintang Variabel Cepheid di Andromeda)** Variabel Cepheid di Galaksi Andromeda (M31) memiliki magnitudo mutlak rata-rata $M_V = -4{,}0$ dan teramati di teleskop pada $m_V = +20{,}46$ (abaikan ekstinsi). Perkirakan jarak Galaksi Andromeda dalam Mpc!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$5\log_{10}(d_{\text{pc}}) = 20{,}46 - (-4{,}0) + 5 = 29{,}46 \implies \log_{10}(d_{\text{pc}}) = 5{,}892$$
$$d_{\text{pc}} = 10^{5{,}892} \approx 7{,}80 \times 10^5\text{ pc} = \mathbf{0{,}78\text{ Mpc}} \ (\approx 2{,}54\text{ juta ly})$$

</details>

---

## Rangkuman

- Magnitudo Pogson bersifat logaritmik dan terbalik: $\Delta m = 5$ setara rasio fluks $100\times$ ($m_1 - m_2 = -2{,}5\log_{10}(F_1/F_2)$).
- Modulus jarak menghubungkan magnitudo tampak, mutlak, jarak, dan ekstinsi debu: $m - M = 5\log_{10}(d_{\text{pc}}) - 5 + A$.
- Indeks warna $B - V$ mengukur suhu bintang secara independen dari jarak; nilai kecil/negatif berarti biru/panas.
- Paralaks trigonometri memberikan jarak geometris langsung $d_{\text{pc}} = 1/p''$.

**Langkah berikutnya:** Warna dan kurva benda hitam mengungkap suhu, tapi bagaimana kita tahu sebuah bintang tersusun atas hidrogen, helium, atau besi—dan seberapa cepat ia bergerak menjauh atau mendekat? Jawabannya ada di [Bab 8 · Spektroskopi & Efek Doppler](./09-spektroskopi-dan-efek-doppler.md).
