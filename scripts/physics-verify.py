"""Verifikasi numerik seluruh perhitungan contoh terbimbing dan latihan inti di Atlas Kosmos."""

import math
import sys

# Konstanta standar IAU / CODATA
C = 2.99792458e8          # m/s
G = 6.67430e-11           # m^3 kg^-1 s^-2
H_PLANCK = 6.62607015e-34 # J s
K_B = 1.380649e-23        # J/K
SIGMA = 5.670374419e-8    # W m^-2 K^-4
WIEN_B = 2.897771955e-3   # m K
AU = 1.495978707e11       # m
PC = 3.085677581e16       # m
LY = 9.460730472e15       # m
YR_JULIAN = 3.15576e7     # s
M_SUN = 1.98841e30        # kg
R_SUN = 6.9634e8          # m
L_SUN = 3.828e26          # W
T_SUN = 5778.0            # K
R_EARTH = 6.371e6         # m
M_H = 1.6735575e-27       # kg


def assert_close(label: str, actual: float, expected: float, rel_tol: float = 0.02) -> None:
    rel_err = abs(actual - expected) / abs(expected)
    if rel_err > rel_tol:
        raise AssertionError(
            f"[GAGAL] {label}: actual={actual:.6g}, expected={expected:.6g}, rel_err={rel_err:.4%}"
        )


def run_checks() -> None:
    # Bab 1: Proxima Centauri (1.302 pc) & Voyager (17 km/s)
    d_pc = 1.302
    assert_close("Bab 1 Proxima ly", d_pc * PC / LY, 4.247, 0.005)
    t_voyager_yr = (d_pc * PC / 17000.0) / YR_JULIAN
    assert_close("Bab 1 Voyager travel yr", t_voyager_yr, 74900.0, 0.01)

    # Bab 1: Sudut tampak Matahari & Bulan
    theta_sun = 206265.0 * (2 * R_SUN / AU)
    theta_moon = 206265.0 * (3474.0e3 / 384400.0e3)
    assert_close("Bab 1 Sudut Matahari (arcsec)", theta_sun, 1919.0, 0.01)
    assert_close("Bab 1 Sudut Bulan (arcsec)", theta_moon, 1864.0, 0.01)

    # Bab 2: Panjang siang hari di lintang +60 deg saat solstis (+23.44 deg)
    cos_h0 = -math.tan(math.radians(60.0)) * math.tan(math.radians(23.44))
    h0_deg = math.degrees(math.acos(cos_h0))
    day_hours = 2.0 * h0_deg / 15.0
    assert_close("Bab 2 Lama siang +60N solstis (jam)", day_hours, 18.49, 0.01)

    # Bab 3: Periode sinodis Mars
    p_syn_mars = 1.0 / (1.0 / 365.256 - 1.0 / 686.98)
    assert_close("Bab 3 Sinodis Mars (hari)", p_syn_mars, 779.9, 0.005)

    # Bab 4: Massa Jupiter dari Io & Kecepatan Komet Halley
    a_io = 4.217e8
    p_io = 1.7691 * 86400.0
    m_jup = 4 * math.pi**2 * a_io**3 / (G * p_io**2)
    assert_close("Bab 4 Massa Jupiter (kg)", m_jup, 1.899e27, 0.01)

    a_halley = 17.83
    e_halley = 0.967
    rp_h = a_halley * (1 - e_halley)
    ra_h = a_halley * (1 + e_halley)
    v_earth = 29.78
    vp_h = v_earth * math.sqrt(2.0 / rp_h - 1.0 / a_halley)
    va_h = v_earth * math.sqrt(2.0 / ra_h - 1.0 / a_halley)
    assert_close("Bab 4 Halley vp (km/s)", vp_h, 54.5, 0.01)
    assert_close("Bab 4 Halley va (km/s)", va_h, 0.91, 0.02)

    # Bab 5: Hohmann ke Mars & Roche Saturnus
    a_trans = (1.0 + 1.524) / 2.0
    t_hohmann_days = 0.5 * (a_trans**1.5) * 365.25
    assert_close("Bab 5 Waktu Hohmann ke Mars (hari)", t_hohmann_days, 259.0, 0.01)
    d_roche = 2.44 * 58232.0 * (0.687 / 0.92) ** (1.0 / 3.0)
    assert_close("Bab 5 Batas Roche Saturnus (km)", d_roche, 128900.0, 0.01)

    # Bab 6: Wien, Betelgeuse, Sirius B, dan Suhu Kesetimbangan Bumi
    assert_close("Bab 6 Wien Matahari (nm)", (WIEN_B / T_SUN) * 1e9, 501.5, 0.01)
    r_betel = math.sqrt(1.26e5 / (3500.0 / T_SUN) ** 4)
    assert_close("Bab 6 Radius Betelgeuse (R_sun)", r_betel, 967.0, 0.02)
    r_sirius_b = math.sqrt(0.056 / (25200.0 / T_SUN) ** 4)
    assert_close("Bab 6 Radius Sirius B (R_sun)", r_sirius_b, 0.0124, 0.02)
    s_earth = L_SUN / (4 * math.pi * AU**2)
    t_eq_earth = (s_earth * (1 - 0.30) / (4 * SIGMA)) ** 0.25
    assert_close("Bab 6 Konstanta Surya (W/m^2)", s_earth, 1361.0, 0.005)
    assert_close("Bab 6 T_eq Bumi (K)", t_eq_earth, 254.6, 0.01)

    # Bab 7: Modulus Jarak Sirius A
    d_sirius = 1.0 / 0.379
    mv_sirius = -1.46 - 5 * math.log10(d_sirius) + 5
    assert_close("Bab 7 M_V Sirius A", mv_sirius, 1.43, 0.02)

    # Bab 8: H-alpha & Doppler Bintang Barnard
    lam_ha = (H_PLANCK * C) / (13.6 * (1 / 4 - 1 / 9) * 1.602176634e-19) * 1e9
    assert_close("Bab 8 Panjang gelombang H-alpha (nm)", lam_ha, 656.3, 0.005)
    vr_barnard = (C / 1000.0) * (-0.24 / 656.28)
    assert_close("Bab 8 Kecepatan Barnard (km/s)", vr_barnard, -109.6, 0.01)

    # Bab 9: Difraksi Hubble & EHT
    theta_hst = 251643.0 * (500e-9 / 2.4)
    assert_close("Bab 9 Difraksi Hubble (arcsec)", theta_hst, 0.0524, 0.01)

    # Bab 12: TRAPPIST-1e radius & Proxima HZ
    r_trap = math.sqrt(0.0052) * 0.119 * (R_SUN / R_EARTH)
    assert_close("Bab 12 Radius TRAPPIST-1e (R_earth)", r_trap, 0.94, 0.02)
    d_hz_prox = math.sqrt(0.0017)
    p_prox_days = math.sqrt(d_hz_prox**3 / 0.12) * 365.25
    assert_close("Bab 12 Periode HZ Proxima (hari)", p_prox_days, 8.8, 0.02)

    # Bab 14: Konsumsi Hidrogen Matahari
    dm_energy = L_SUN / (C**2)
    dm_h = dm_energy / 0.0071
    assert_close("Bab 14 Konsumsi massa energi Matahari (kg/s)", dm_energy, 4.26e9, 0.01)
    assert_close("Bab 14 Konsumsi H Matahari (kg/s)", dm_h, 6.00e11, 0.01)

    # Bab 16: Radius Schwarzschild M87*
    rs_m87_km = (2 * G * (6.5e9 * M_SUN) / C**2) / 1000.0
    assert_close("Bab 16 R_s M87* (km)", rs_m87_km, 1.92e10, 0.01)

    # Bab 17: Massa Bima Sakti di dalam orbit Matahari (8.2 kpc, 220 km/s)
    r0_m = 8.2 * 1000.0 * PC
    m_mw_solar = (r0_m * (220000.0**2) / G) / M_SUN
    assert_close("Bab 17 Massa Bima Sakti <8.2 kpc (M_sun)", m_mw_solar, 9.23e10, 0.015)

    # Bab 18: Laju konsumsi Kuasar & Cepheid Mpc
    mdot_quasar_yr = (1e40 / (0.10 * C**2)) * YR_JULIAN / M_SUN
    assert_close("Bab 18 Akresi Kuasar (M_sun/yr)", mdot_quasar_yr, 17.6, 0.02)
    mv_ceph = -2.81 * math.log10(30.0) - 1.43
    d_ceph_mpc = 10 ** ((23.00 - mv_ceph + 5.0) / 5.0) / 1e6
    assert_close("Bab 18 Jarak Cepheid (Mpc)", d_ceph_mpc, 5.20, 0.01)

    # Bab 19 & 20: Kerapatan Kritis & Transisi Percepatan
    h0_si = (67.4 * 1000.0) / (1e6 * PC)
    rho_c = (3 * h0_si**2) / (8 * math.pi * G)
    assert_close("Bab 20 Kerapatan Kritis (kg/m^3)", rho_c, 8.53e-27, 0.01)
    a_trans = (0.315 / (2 * 0.685)) ** (1.0 / 3.0)
    z_trans = 1.0 / a_trans - 1.0
    assert_close("Bab 20 z_trans", z_trans, 0.63, 0.02)

    print("Semua 26 verifikasi perhitungan fisika & astronomi lolos sempurna!")


if __name__ == "__main__":
    try:
        run_checks()
    except AssertionError as exc:
        print(exc, file=sys.stderr)
        sys.exit(1)
