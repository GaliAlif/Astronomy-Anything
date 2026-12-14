---
title: "Lampiran B · Konstanta, Rumus Inti & Glosarium"
part: "Lampiran"
chapter: "Lampiran B"
level: "Referensi"
readingTime: "Referensi Cepat"
prerequisites: "Semua Bab"
---

# Lampiran B · Konstanta, Ringkasan Rumus & Glosarium

Gunakan halaman ini sebagai lembar acuan cepat saat mengerjakan latihan soal atau melakukan estimasi orde besaran (*back-of-the-envelope calculations*).

---

## 1. Tabel Konstanta Fisika & Astronomi

| Besaran | Simbol | Nilai Standar (SI / Astronomi) |
| :--- | :--- | :--- |
| Laju cahaya di vakum | $c$ | $2{,}99792458 \times 10^8\text{ m/s}$ |
| Konstanta gravitasi Newton | $G$ | $6{,}67430 \times 10^{-11}\text{ m}^3\,\text{kg}^{-1}\,\text{s}^{-2}$ |
| Konstanta Planck | $h$ | $6{,}62607 \times 10^{-34}\text{ J}\cdot\text{s}$ |
| Konstanta Boltzmann | $k_B$ | $1{,}38065 \times 10^{-23}\text{ J/K}$ |
| Konstanta Stefan–Boltzmann | $\sigma$ | $5{,}67037 \times 10^{-8}\text{ W}\,\text{m}^{-2}\,\text{K}^{-4}$ |
| Konstanta Pergeseran Wien | $b$ | $2{,}89777 \times 10^{-3}\text{ m}\cdot\text{K}$ |
| Massa proton / atom hidrogen | $m_p \approx m_H$ | $1{,}6726 \times 10^{-27}\text{ kg}$ / $1{,}6735 \times 10^{-27}\text{ kg}$ |
| Satuan Astronomi | $1\text{ AU}$ | $1{,}4959787 \times 10^{11}\text{ m}$ |
| Tahun Cahaya (Julian) | $1\text{ ly}$ | $9{,}46073 \times 10^{15}\text{ m} \approx 63.241\text{ AU}$ |
| Parsec | $1\text{ pc}$ | $3{,}08568 \times 10^{16}\text{ m} \approx 3{,}26156\text{ ly} \approx 206.265\text{ AU}$ |
| Tahun Julian | $1\text{ yr}$ | $3{,}15576 \times 10^7\text{ s}$ ($365{,}25\text{ hari}$) |
| Massa Matahari | $M_\odot$ | $1{,}9884 \times 10^{30}\text{ kg}$ |
| Radius Matahari | $R_\odot$ | $6{,}9634 \times 10^8\text{ m}$ ($696.340\text{ km}$) |
| Luminositas Matahari | $L_\odot$ | $3{,}828 \times 10^{26}\text{ W}$ |
| Suhu efektif Matahari | $T_{\text{eff},\,\odot}$ | $5.778\text{ K}$ (nominal IAU $5.772\text{ K}$) |
| Magnitudo bolometrik mutlak Matahari | $M_{\text{bol},\,\odot}$ | $+4{,}74$ ($M_{V,\,\odot} = +4{,}83$) |
| Massa Bumi | $M_\oplus$ | $5{,}9722 \times 10^{24}\text{ kg}$ |
| Radius rata-rata Bumi | $R_\oplus$ | $6{,}371 \times 10^6\text{ m}$ ($6.371\text{ km}$) |
| Massa & Radius Jupiter | $M_J, R_J$ | $1{,}898 \times 10^{27}\text{ kg}$ ($\approx 317{,}8\,M_\oplus$), $7{,}149 \times 10^7\text{ m}$ |
| Suhu CMB saat ini | $T_{\text{CMB},0}$ | $2{,}7255\text{ K}$ |

---

## 2. Ringkasan Rumus Inti per Bagian

### Bagian I · Bola Langit, Waktu & Orbit
- Sudut kecil: $\theta_{\text{rad}} \approx D/d$, $\theta'' = 206.265\,(D/d)$.
- Ketinggian kulminasi atas: $h_{\text{atas}} = 90^\circ - |\phi - \delta|$; syarat sirkumpolar: $|\delta| > 90^\circ - |\phi|$ (tanda sama dengan $\phi$).
- Sudut jam: $H = \text{LST} - \alpha$.
- Periode sinodis: $\frac{1}{P_{\text{syn}}} = \left|\frac{1}{P_1} - \frac{1}{P_2}\right|$.
- Orbit elips: $r_p = a(1-e)$, $r_a = a(1+e)$, $b = a\sqrt{1-e^2}$.
- Hukum III Kepler Newton: $P^2 = \frac{4\pi^2}{G(M_1 + M_2)} a^3$.
- Persamaan Vis-Viva: $v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right)$; $v_c = \sqrt{GM/r}$; $v_{\text{esc}} = \sqrt{2GM/r}$.
- Gaya pasang surut diferensial: $a_{\text{tidal}} \approx \frac{2 G M R}{d^3}$; Batas Roche fluida: $d_{\text{Roche}} \approx 2{,}44 R_p (\rho_p/\rho_s)^{1/3}$.

### Bagian II · Cahaya, Spektrum & Teleskop
- Pergeseran Wien: $\lambda_{\max} T = 2{,}898 \times 10^{-3}\text{ m}\cdot\text{K}$.
- Stefan–Boltzmann: $L = 4\pi R^2 \sigma T^4$; Fluks: $F = \frac{L}{4\pi d^2}$.
- Pogson & Modulus Jarak: $m_1 - m_2 = -2{,}5\log_{10}(F_1/F_2)$; $m - M = 5\log_{10}(d_{\text{pc}}) - 5 + A$.
- Paralaks trigonometri: $d_{\text{pc}} = 1 / p''$.
- Efek Doppler: $z = \frac{\Delta\lambda}{\lambda_0} \approx \frac{v_r}{c}$ (klasik); $1 + z = \sqrt{\frac{1+\beta}{1-\beta}}$ (relativistik).
- Batas difraksi Rayleigh: $\theta_{\min} = 1{,}22\,\frac{\lambda}{D}$ radian $\approx 251.643''\,\frac{\lambda}{D}$.

### Bagian III–IV · Planet & Astrofisika Bintang
- Suhu kesetimbangan planet: $T_{\text{eq}} = \left(\frac{L_\star(1-A)}{16\pi\sigma d^2}\right)^{1/4}$; *Jeans escape*: bertahan jika $v_{\text{esc}} \gtrsim 6\sqrt{3k_B T / m}$.
- Transit & Kecepatan Radial: $\frac{\Delta F}{F} = \left(\frac{R_p}{R_\star}\right)^2$; $K \propto M_p \sin i \, P^{-1/3} M_\star^{-2/3}$.
- Massa–Luminositas & Umur: $\frac{L}{L_\odot} \approx \left(\frac{M}{M_\odot}\right)^{3{,}5}$; $\tau_{\text{MS}} \approx 10^{10}\text{ thn}\,(M/M_\odot)^{-2{,}5}$.
- Struktur bintang: $\frac{dP}{dr} = -\frac{GM(r)\rho(r)}{r^2}$; Teorema Virial: $2K + U = 0$.
- Batas Chandrasekhar: $M_{\text{Ch}} \approx 1{,}44\,M_\odot$; Radius Schwarzschild: $R_s = \frac{2GM}{c^2} \approx 2{,}95\text{ km}\,(M/M_\odot)$.

### Bagian V · Galaksi & Kosmologi
- Massa dinamik galaksi: $M(<r) \approx \frac{r v(r)^2}{G}$.
- Hukum Hubble–Lemaître: $v = H_0 d$; $1 + z = \frac{a_0}{a(t_{\text{em}})} = \frac{T(z)}{T_0}$.
- Persamaan Friedmann: $\left(\frac{H(a)}{H_0}\right)^2 = \Omega_r a^{-4} + \Omega_m a^{-3} + \Omega_k a^{-2} + \Omega_\Lambda$; $\rho_{c,0} = \frac{3H_0^2}{8\pi G}$.

---

## 3. Glosarium Istilah Dwibahasa

- **Asensio Rekta (*Right Ascension*, RA / $\alpha$)**: Koordinat bujur langit diukur ke timur dari Titik Aries sepanjang ekuator langit (satuan jam $0^\text{h}\text{–}24^\text{h}$).
- **Batas Chandrasekhar (*Chandrasekhar Limit*)**: Massa maksimum katai putih ($\sim 1{,}44\,M_\odot$) yang masih sanggup ditopang oleh tekanan degenerasi elektron.
- **Batas Roche (*Roche Limit*)**: Jarak terdekat di mana satelit yang hanya diikat oleh gravitasinya sendiri akan hancur akibat gaya pasang surut planet induk.
- **Benda Hitam (*Blackbody*)**: Penyerap dan pemancar radiasi termal sempurna yang spektrumnya hanya bergantung pada suhu.
- **Deret Utama (*Main Sequence*)**: Fase hidup paling panjang dan stabil bagi bintang ketika membakar hidrogen menjadi helium di intinya.
- **Ekliptika (*Ecliptic*)**: Bidang orbit Bumi mengelilingi Matahari (atau lintasan semu tahunan Matahari di bola langit), miring $23{,}44^\circ$ terhadap ekuator langit.
- **Ekstinsi Antarbintang (*Interstellar Extinction*)**: Penyerapan dan penghamburan cahaya bintang oleh debu di ruang antarbintang, membuat bintang tampak lebih redup dan lebih merah.
- **Energi Gelap (*Dark Energy*)**: Komponen energi dominan ($\sim 68{,}5\%$) bertekanan negatif yang mendorong percepatan ekspansi alam semesta.
- **Garis Salju (*Frost / Snow Line*)**: Jarak dari bintang muda di cakram protoplanet di mana suhu cukup dingin agar air dapat membeku menjadi es padat.
- **Horizon Peristiwa (*Event Horizon*)**: Batas satu arah di sekitar lubang hitam di mana kelajuan lepas sama dengan laju cahaya $c$.
- **Kuasar (*Quasar*)**: Inti galaksi aktif sangat terang dari alam semesta jauh yang ditenagai oleh akresi gas ke lubang hitam supermasif.
- **Luminositas ($L$)**: Total energi cahaya yang dipancarkan benda langit ke segala arah setiap detik (satuan Watt atau $L_\odot$).
- **Materi Gelap (*Dark Matter*)**: Materi tak kasatmata ($\sim 26{,}6\%$ energi kosmos) yang berinteraksi secara gravitasi namun tidak berinteraksi dengan cahaya, terbukti dari kurva rotasi datar galaksi dan pelensaan gravitasi.
- **Modulus Jarak (*Distance Modulus*)**: Selisih antara magnitudo tampak dan mutlak ($m - M$), berhubungan logaritmik dengan jarak objek.
- **Paralaks (*Parallax*)**: Pergeseran sudut tampak bintang dekat terhadap latar bintang jauh akibat gerak Bumi mengelilingi Matahari.
- **Pergeseran Merah (*Redshift*, $z$)**: Peregangan panjang gelombang cahaya ke arah merah akibat gerak menjauh (Doppler) atau ekspansi ruang (kosmologis).
- **Sirkumpolar (*Circumpolar*)**: Bintang di sekitar kutub langit yang selalu berada di atas horizon sepanjang hari bagi pengamat pada lintang tertentu.
- **Teorema Virial (*Virial Theorem*)**: Hubungan antara energi kinetik rata-rata dan energi potensial gravitasi sistem terikat ($2K + U = 0$).
