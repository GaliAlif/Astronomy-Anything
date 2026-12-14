---
title: "Bab 4 · Hukum Kepler & Gravitasi Newton"
part: "Bagian I · Langit, Waktu & Mekanika Orbit"
chapter: "Bab 4"
level: "Dasar → Lanjut"
readingTime: "28 menit"
prerequisites: "Bab 1 · Mekanika dasar & aljabar"
---

# Bab 4 · Hukum Kepler & Gravitasi Newton

Selama lebih dari seribu tahun, para pemikir menganggap gerak planet harus berupa lingkaran sempurna yang disusun bertingkat (*epicycles*). Lalu pada awal abad ke-17, **Johannes Kepler** mewarisi data pengamatan Mars yang amat teliti dari **Tycho Brahe** dan mendapati selisih tipis $8\text{ menit busur}$ ($0{,}13^\circ$) yang menolak seluruh model lingkaran lama. Alih-alih mengabaikan selisih kecil itu, Kepler mempercayai datanya—dan menemukan **tiga hukum gerak planet**.

Tujuh dekade kemudian, **Isaac Newton** menjawab pertanyaan lebih dalam: *mengapa* planet menaati tiga hukum Kepler? Jawabannya menyatukan jatuhnya buah apel di Bumi dengan melayangnya Bulan dan planet di ruang angkasa dalam satu hukum gravitasi universal. Bab ini mengajakmu menurunkan mekanika orbit dari prinsip dasar—dan langsung mengujinya lewat **Simulator Orbit Kepler** di bagian akhir bab!

## Tujuan Belajar

Setelah mempelajari bab ini, kamu mampu:
1. Menjelaskan makna fisis **Tiga Hukum Kepler** beserta anatomi orbit elips ($a, b, e, r_p, r_a$).
2. Menurunkan **Hukum III Kepler versi Newton** dan memakainya untuk **menimbang massa benda langit**.
3. Menggunakan **Persamaan Vis-Viva** untuk menghitung kecepatan orbit di titik mana pun, kecepatan orbit melingkar, serta kecepatan lepas (*escape velocity*).
4. Mengaitkan hukum kekekalan energi mekanik dan momentum sudut dengan bentuk lintasan orbit (elips, parabola, hiperbola).

---

## 1. Anatomi Elips & Tiga Hukum Kepler

![Anatomi Orbit Elips Kepler](../assets/diagrams/orbit-elips-kepler.svg)

Sebuah elips memiliki dua titik fokus ($F_1$ dan $F_2$). Sumbu terpanjangnya disebut sumbu mayor ($2a$, dengan **$a$ = sumbu semi-mayor / *semi-major axis***) dan sumbu terpendeknya $2b$. Kelonjongan elips diukur oleh **eksentrisitas ($e$)** dari $0$ (lingkaran sempurna) hingga mendekati $1$ (sangat lonjong):

$$b = a\sqrt{1 - e^2}, \qquad c = a \cdot e$$

Di mana $c$ adalah jarak pusat elips ke masing-masing fokus. Dalam koordinat kutub dengan matahari di fokus $F_1$, jarak planet $r(\theta)$ sebagai fungsi anomali sejati ($\theta$, sudut dari perihelion) adalah:

$$r(\theta) = \frac{a(1 - e^2)}{1 + e\cos\theta}$$

Dari persamaan ini, langsung tampak dua titik ekstrem orbit:
- **Perihelion / Periastron ($\theta = 0^\circ$)**: jarak terdekat, $r_p = a(1 - e)$.
- **Aphelion / Apastron ($\theta = 180^\circ$)**: jarak terjauh, $r_a = a(1 + e)$.
  Perhatikan bahwa rata-rata aritmetika keduanya adalah $\frac{r_p + r_a}{2} = a$!

### Bunyi & Makna Fisis Tiga Hukum Kepler

1. **Hukum I (Hukum Orbit)**: Setiap planet bergerak pada lintasan berbentuk **elips** dengan Matahari berada di salah satu titik fokusnya.
2. **Hukum II (Hukum Luas)**: Garis hubung Matahari–planet menyapu **luas yang sama dalam selang waktu yang sama** ($\frac{dA}{dt} = \text{konstan}$).
   - *Makna fisis*: Planet bergerak **paling cepat saat di perihelion** dan **paling lambat saat di aphelion**. Hukum ini sesungguhnya adalah wujud dari **kekekalan momentum sudut** ($L = m r^2 \dot{\theta} = \text{konstan}$) karena gaya gravitasi selalu mengarah ke pusat (gaya sentral, torsinya nol!).
3. **Hukum III (Hukum Harmonik)**: Kuadrat periode orbit ($P$) sebanding dengan pangkat tiga sumbu semi-mayor ($a$):
   $$P^2 = a^3 \quad \text{(khusus jika } P \text{ dalam tahun dan } a \text{ dalam AU untuk mengorbit Matahari)}$$

---

## 2. Gravitasi Newton: Menimbang Bintang & Planet

Newton merumuskan bahwa dua benda bermassa $M$ dan $m$ yang terpisah sejauh $r$ saling tarik-menarik dengan gaya:

$$F_g = \frac{G M m}{r^2}$$

dengan konstanta gravitasi universal $G = 6{,}67430 \times 10^{-11}\text{ m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$.

### Menurunkan Hukum III Kepler dari Prinsip Dasar
Untuk kasus sederhana orbit melingkar ($e = 0$, $r = a$) sebuah planet bermassa $m \ll M$ mengelilingi bintang bermassa $M$, gaya gravitasi bertindak sebagai gaya sentripetal:

$$\frac{G M m}{a^2} = \frac{m v^2}{a} \implies v^2 = \frac{GM}{a}$$

Karena kecepatan orbit melingkar menempuh keliling $2\pi a$ dalam waktu $P$, maka $v = \frac{2\pi a}{P}$. Substitusikan:

$$\left(\frac{2\pi a}{P}\right)^2 = \frac{GM}{a} \implies P^2 = \frac{4\pi^2}{GM} a^3$$

Jika kedua massa sebanding (misalnya sistem **bintang biner** atau Bumi–Bulan), keduanya mengorbit **pusat massa (*barycenter*)** bersama, sehingga massa totalnya muncul:

$$P^2 = \frac{4\pi^2}{G(M_1 + M_2)} a^3$$

> [!TIP] Mengapa Hukum III Kepler Versi Newton Adalah "Timbangan Kosmos"?
> Kita tidak mungkin mengirim timbangan ke lubang hitam atau bintang jauh. Namun cukup dengan mengukur periode orbit ($P$) dan ukuran orbit ($a$) sebuah bintang pendamping atau planet yang mengitarinya, kita bisa langsung menghitung massa total $(M_1 + M_2)$! Cara inilah yang membuktikan keberadaan lubang hitam supermasif Sagittarius A* ($4{,}3 \times 10^6\,M_\odot$) di pusat Bima Sakti dari orbit bintang S2.

---

## 3. Persamaan Vis-Viva, Kecepatan Orbit & Kecepatan Lepas

Bagaimana menghitung kecepatan planet pada orbit elips di titik *mana saja* (bukan hanya lingkaran)? Jawabannya adalah **Persamaan Vis-Viva** (bahasa Latin untuk "daya hidup", merujuk pada kekekalan energi mekanik):

$$v^2 = G(M + m)\left(\frac{2}{r} - \frac{1}{a}\right) \approx GM\left(\frac{2}{r} - \frac{1}{a}\right) \quad \text{(jika } m \ll M\text{)}$$

Dari satu persamaan ajaib ini, tiga kasus spesial penting langsung lahir:

1. **Orbit Melingkar ($r = a$ sepanjang orbit)**:
   $$v_c = \sqrt{\frac{GM}{r}}$$
   *Cek:* Makin jauh orbit dari bintang, makin pelan kecepatannya ($v_c \propto r^{-1/2}$). Di orbit Bumi ($r = 1\text{ AU}$), $v_c \approx 29{,}78\text{ km/s}$.
2. **Kecepatan Lepas / Orbit Parabola ($a \to \infty$, energi total $E = 0$)**:
   $$v_{\text{esc}} = \sqrt{\frac{2GM}{r}} = \sqrt{2}\,v_c$$
   Di mana pun posisimu pada jarak $r$ dari pusat massa $M$, kecepatan lepas selalu tepat $\sqrt{2} \approx 1{,}414\times$ kecepatan orbit melingkar di tempat tersebut! Untuk permukaan Bumi ($R_\oplus \approx 6.371\text{ km}$, $M_\oplus \approx 5{,}972 \times 10^{24}\text{ kg}$), $v_{\text{esc}} \approx 11{,}19\text{ km/s}$.
3. **Rasio Kecepatan di Perihelion vs Aphelion**:
   Substitusikan $r_p = a(1-e)$ dan $r_a = a(1+e)$ ke Persamaan Vis-Viva (atau langsung pakai kekekalan momentum sudut $r_p v_p = r_a v_a$):
   $$\frac{v_p}{v_a} = \frac{1 + e}{1 - e}$$

> [!WARNING] Miskonsepsi Umum: "Astronot di ISS Melayang Karena Tidak Ada Gravitasi"
> Pada ketinggian Stasiun Luar Angkasa Internasional (ISS, $\sim 400\text{ km}$), jarak ke pusat Bumi adalah $6.771\text{ km}$ vs radius Bumi $6.371\text{ km}$. Dengan hukum kuadrat terbalik, gravitasi Bumi di ISS masih **$89\%$ kekuatan gravitasi di permukaan**! Astronot melayang bukan karena nol gravitasi, melainkan karena mereka—bersama seluruh stasiun ISS—sedang **jatuh bebas terus-menerus** mengelilingi Bumi pada kecepatan horizontal $\sim 7{,}67\text{ km/s}$ sehingga lengkungan jatuhnya selalu sejajar dengan kelengkungan Bumi.

---

## 4. `[Jalur Lanjut]` Derivasi Energi Total & Klasifikasi Irisan Kerucut

Total energi mekanik sebuah partikel uji bermassa $m \ll M$ dalam medan gravitasi pusat adalah jumlah energi kinetik dan energi potensial gravitasi (dengan acuan $U(\infty) = 0$):

$$E = K + U = \frac{1}{2}m v^2 - \frac{GMm}{r}$$

Pada orbit elips dengan sumbu semi-mayor $a$, mari buktikan bahwa $E$ hanya bergantung pada $a$ (tidak bergantung pada $e$!). Di titik perihelion dan aphelion, vektor kecepatan tegak lurus terhadap vektor posisi, sehingga $L = m r_p v_p = m r_a v_a$. Memakai kekekalan energi di kedua titik ekstrem:

$$\frac{1}{2} v_p^2 - \frac{GM}{r_p} = \frac{1}{2} v_a^2 - \frac{GM}{r_a}$$

Dengan $v_a = v_p (r_p / r_a)$ dan $r_p + r_a = 2a$, penyederhanaan aljabar memberikan $v_p^2 = \frac{GM}{a}\frac{1+e}{1-e}$. Masukkan kembali ke $E/m$:

$$\frac{E}{m} = \frac{1}{2}\frac{GM}{a}\frac{1+e}{1-e} - \frac{GM}{a(1-e)} = \frac{GM}{2a(1-e)}\left[(1+e) - 2\right] = -\frac{GM}{2a}$$

Maka total energi mekanik orbit terikat selalu bernilai:

$$E = -\frac{G M m}{2a}$$

Dengan menyamakan $\frac{1}{2}mv^2 - \frac{GMm}{r} = -\frac{GMm}{2a}$, **Persamaan Vis-Viva terbukti seketika!** Tanda dari energi total $E$ menentukan jenis irisan kerucut lintasannya:
- **$E < 0$ ($0 \le e < 1$)**: **Orbit Terikat (Lingkaran atau Elips)** — planet, satelit, asteroid.
- **$E = 0$ ($e = 1$)**: **Orbit Kritis Tak Terikat (Parabola)** — tepat mencapai kelajuan lepas di tak hingga ($v \to 0$ saat $r \to \infty$).
- **$E > 0$ ($e > 1$)**: **Orbit Hiperbola** — tetap melaju dengan kecepatan berlebih $v_\infty = \sqrt{2E/m} > 0$ saat menjauh tak terhingga (seperti objek antarbintang *1I/'Oumuamua* dan *2I/Borisov*!).

---

## Contoh Terbimbing

### Contoh 1 · Menimbang Planet Jupiter Lewat Bulan Galileonya
Bulan Io mengorbit Jupiter dengan sumbu semi-mayor $a = 4{,}217 \times 10^8\text{ m}$ dan periode orbit $P = 1{,}7691\text{ hari} = 1{,}5285 \times 10^5\text{ s}$. Hitung massa Jupiter ($M_J$) dengan asumsi $M_{\text{Io}} \ll M_J$!

**Strategi Fisis & Perhitungan:**
Gunakan Hukum III Kepler Newton:
$$M_J \approx \frac{4\pi^2 a^3}{G P^2}$$
$$M_J = \frac{4\pi^2 (4{,}217 \times 10^8)^3}{(6{,}6743 \times 10^{-11})(1{,}5285 \times 10^5)^2} = \frac{4\pi^2 (7{,}499 \times 10^{25})}{6{,}6743 \times 10^{-11} \times 2{,}336 \times 10^{10}}$$
$$M_J \approx \frac{2{,}960 \times 10^{27}}{1{,}559} \approx 1{,}899 \times 10^{27}\text{ kg}$$

**Cek Kewajaran:** Massa Bumi $M_\oplus \approx 5{,}972 \times 10^{24}\text{ kg}$, sehingga hasil ini setara dengan $1{,}899 \times 10^{27} / 5{,}972 \times 10^{24} \approx 318\,M_\oplus$—persis sama dengan nilai resmi massa Jupiter!

### Contoh 2 · Kecepatan Komet Halley di Perihelion dan Aphelion
Komet Halley mengorbit Matahari dengan $a = 17{,}83\text{ AU}$ dan eksentrisitas $e = 0{,}967$.
(a) Hitung jarak perihelion ($r_p$), jarak aphelion ($r_a$), dan periode orbitnya ($P$).
(b) Hitung kecepatan Komet Halley saat melintas di perihelion dan saat berada di aphelion! (Gunakan nilai standar $GM_\odot = 1{,}3271 \times 10^{20}\text{ m}^3/\text{s}^2$, atau ingat bahwa pada $a = 1\text{ AU}$, $v_{\oplus} \approx 29{,}78\text{ km/s}$).

**Perhitungan:**
1. Perihelion dan aphelion:
   $$r_p = a(1 - e) = 17{,}83(1 - 0{,}967) \approx 0{,}588\text{ AU} \quad (\text{di dalam orbit Venus!})$$
   $$r_a = a(1 + e) = 17{,}83(1 + 0{,}967) \approx 35{,}07\text{ AU} \quad (\text{melampaui Neptunus!})$$
2. Periode orbit:
   $$P = a^{3/2} = (17{,}83)^{1{,}5} \approx 75{,}3\text{ tahun}$$
3. Kecepatan menggunakan Vis-Viva dalam satuan terkalibrasi ($v_{\oplus}^2 = GM_\odot / 1\text{ AU}$, sehingga $v = 29{,}78\text{ km/s} \sqrt{\frac{2}{r_{\text{AU}}} - \frac{1}{a_{\text{AU}}}}$):
   - Di perihelion ($r_p = 0{,}588\text{ AU}$):
     $$v_p = 29{,}78 \sqrt{\frac{2}{0{,}588} - \frac{1}{17{,}83}} = 29{,}78 \sqrt{3{,}401 - 0{,}056} \approx 54{,}5\text{ km/s}$$
   - Di aphelion ($r_a = 35{,}07\text{ AU}$):
     $$v_a = 29{,}78 \sqrt{\frac{2}{35{,}07} - \frac{1}{17{,}83}} = 29{,}78 \sqrt{0{,}0570 - 0{,}0561} \approx 0{,}91\text{ km/s}$$

**Cek Kewajaran:** Uji rasio momentum sudut: $v_p / v_a \approx 54{,}5 / 0{,}91 \approx 60$, sementara $(1+e)/(1-e) = 1{,}967 / 0{,}033 \approx 59{,}6$! Komet Halley melaju 60 kali lebih cepat saat melintasi Tata Surya bagian dalam dibanding saat merayap di luar orbit Neptunus!

---

## Cek Pemahaman (Active Recall)

1. Jika sebuah planet baru ditemukan mengorbit Matahari pada jarak rata-rata $4\text{ AU}$, berapa tahun periode orbitnya? Bagaimana jika planet itu juga mengorbit bintang bermassa $4\,M_\odot$ pada jarak $4\text{ AU}$?
<details>
<summary>Lihat Pembahasan</summary>

- Mengorbit Matahari ($M = 1\,M_\odot$): $P = \sqrt{a^3} = \sqrt{4^3} = \sqrt{64} = \mathbf{8\text{ tahun}}$.
- Mengorbit bintang bermassa $4\,M_\odot$: karena $P^2 \propto a^3 / M$, maka $P = \sqrt{4^3 / 4} = \sqrt{16} = \mathbf{4\text{ tahun}}$ (gravitasi bintang lebih kuat sehingga planet harus berputar lebih cepat agar tidak jatuh!).

</details>

2. Bayangkan matahari tiba-tiba menyusut menjadi lubang hitam bermassa tetap $1\,M_\odot$ dengan radius $3\text{ km}$. Apakah Bumi akan tersedot masuk ke dalamnya?
<details>
<summary>Lihat Pembahasan</summary>

**Tidak sama sekali!** Berdasarkan teorema kulit Newton (*shell theorem*), medan gravitasi di luar suatu distribusi massa simetris bola hanya bergantung pada massa total $M$ dan jarak $r$ dari pusatnya. Karena baik $M_\odot$ maupun jarak $1\text{ AU}$ tidak berubah, orbit Bumi tetap persis sama (meski Bumi akan langsung membeku tanpa cahaya Matahari!).

</details>

---

## Latihan Mandiri

**1. (Level A · Skala Kepler)** Sebuah eksoplanet mengorbit bintang bermassa $1\,M_\odot$ dengan periode hanya $8\text{ hari}$ (sekitar $0{,}0219\text{ tahun}$). Hitung sumbu semi-mayor orbitnya dalam AU!
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

$$a = P^{2/3} = (0{,}0219)^{2/3} \approx 0{,}078\text{ AU}$$
Eksoplanet ini ("Hot Jupiter" atau planet ultra-dekat) mengorbit sekitar $5\times$ lebih dekat daripada jarak Merkurius ke Matahari!

</details>

**2. (Level B · Kecepatan Lepas &amp; Vis-Viva)** Sebuah satelit berada pada orbit melingkar di ketinggian $h = R_\oplus$ di atas permukaan Bumi (jadi jarak dari pusat Bumi $r = 2 R_\oplus$). Berapa persentase tambahan kecepatan ($\Delta v / v_c$) yang harus diberikan mesin roketnya secara tangensial agar satelit tepat dapat lepas dari gravitasi Bumi?
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

Pada orbit melingkar di $r = 2R_\oplus$, kecepatannya $v_c = \sqrt{GM_\oplus / r}$.
Agar tepat lepas dari gravitasi Bumi dari jarak yang sama, kecepatannya harus mencapai $v_{\text{esc}} = \sqrt{2GM_\oplus / r} = \sqrt{2}\,v_c \approx 1{,}414\,v_c$.
Jadi tambahan kecepatan minimumnya adalah:
$$\frac{\Delta v}{v_c} = \sqrt{2} - 1 \approx 0{,}414 = \mathbf{41{,}4\%}$$
*(Menarik: tambahan ~41,4% berlaku di ketinggian orbit melingkar mana pun!)*

</details>

**3. (Level C · Bintang Biner &amp; Pergeseran Energi)** Dua bintang identik masing-masing bermassa $M = 2{,}0\,M_\odot$ mengorbit pusat massa bersama dalam orbit melingkar dengan jarak pisah total $d = 2{,}0\text{ AU}$.
(a) Hitung periode orbit sistem biner ini dalam tahun.
(b) Hitung kecepatan masing-masing bintang dalam $\text{km/s}$.
<details>
<summary>Lihat Kunci &amp; Pembahasan</summary>

(a) Dalam Hukum III Kepler Newton, $a$ adalah jarak pisah relatif antar kedua benda ($a = d = 2{,}0\text{ AU}$), dan massa total $M_1 + M_2 = 4{,}0\,M_\odot$:
$$P = \sqrt{\frac{a^3}{M_1 + M_2}} = \sqrt{\frac{2{,}0^3}{4{,}0}} = \sqrt{2} \approx \mathbf{1{,}414\text{ tahun}}$$

(b) Karena kedua bintang bermassa sama, tiap bintang mengitari pusat massa pada jari-jari $r = d/2 = 1{,}0\text{ AU}$!
Keliling lintasan tiap bintang adalah $2\pi (1{,}0\text{ AU})$, ditempuh dalam $1{,}414\text{ tahun}$.
Menggunakan $1\text{ AU/tahun} \approx 4{,}7405\text{ km/s}$:
$$v = \frac{2\pi (1{,}0)}{1{,}414}\text{ AU/tahun} \approx 4{,}443\text{ AU/tahun} \approx \mathbf{21{,}1\text{ km/s}}$$

</details>

---

## Rangkuman

- Tiga hukum Kepler mendeskripsikan geometri elips, kekekalan momentum sudut ($dA/dt = \text{konstan}$), dan hubungan periode–jarak.
- Hukum gravitasi Newton menurunkan bentuk umum $P^2 = \frac{4\pi^2 a^3}{G(M_1 + M_2)}$, menjadi alat utama menimbang benda langit.
- Persamaan Vis-Viva $v^2 = GM(2/r - 1/a)$ menyatukan orbit melingkar ($v_c$), orbit elips, hingga syarat lepas ($v_{\text{esc}} = \sqrt{2}\,v_c$).

**Langkah berikutnya:** Sebelum masuk ke cahaya dan teleskop, coba eksperimen langsung dengan **Simulator Orbit Kepler** di bawah ini (geser nilai $e$ menjadi $0{,}75$ dan amati sektor luas berwarna kuning di perihelion vs aphelion!), lalu lanjutkan ke [Bab 5 · Pasang Surut & Dinamika Lanjut](./06-pasang-surut-dan-dinamika-lanjut.md).
