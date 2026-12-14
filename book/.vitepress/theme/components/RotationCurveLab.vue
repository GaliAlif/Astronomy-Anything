<script setup lang="ts">
import { computed, ref } from 'vue';

const luminousDiskMass = ref(5.5); // x10^10 M_sun
const diskScaleLength = ref(3.2); // kpc
const darkHaloVmax = ref(215); // km/s
const haloCoreRadius = ref(5.0); // kpc

function baryonicVelocity(rKpc: number): number {
  // Freeman exponential disk approximation + bulge component
  const G_KPC_KMS = 4.30091e-6; // (kpc * (km/s)^2) / M_sun
  const mDisk = luminousDiskMass.value * 1e10;
  const rd = diskScaleLength.value;
  // Enclosed-mass proxy for exponential disk + compact bulge (1e10 M_sun)
  const mBulge = 1.1e10 * Math.pow(rKpc / (rKpc + 0.7), 2);
  const x = rKpc / rd;
  const mDiskEnc = mDisk * (1 - Math.exp(-x) * (1 + x));
  const v2 = (G_KPC_KMS * (mBulge + mDiskEnc)) / Math.max(0.2, rKpc);
  return Math.sqrt(Math.max(0, v2));
}

function darkHaloVelocity(rKpc: number): number {
  // Pseudo-isothermal dark matter halo: v^2 = v_inf^2 * (1 - (r_c/r) * arctan(r/r_c))
  const rc = haloCoreRadius.value;
  const vInf = darkHaloVmax.value;
  const ratio = rKpc / rc;
  const v2 = vInf * vInf * (1 - Math.atan(ratio) / Math.max(0.01, ratio));
  return Math.sqrt(Math.max(0, v2));
}

const curves = computed(() => {
  const width = 560;
  const height = 260;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 36;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxR = 30;
  const maxV = 300;

  const toX = (r: number) => padL + (r / maxR) * plotW;
  const toY = (v: number) => padT + plotH - (Math.min(maxV, v) / maxV) * plotH;

  const baryPts: string[] = [];
  const haloPts: string[] = [];
  const totalPts: string[] = [];

  for (let r = 0.5; r <= maxR; r += 0.5) {
    const vb = baryonicVelocity(r);
    const vh = darkHaloVelocity(r);
    const vTot = Math.sqrt(vb * vb + vh * vh);
    const prefix = r === 0.5 ? 'M' : 'L';
    baryPts.push(`${prefix} ${toX(r).toFixed(1)} ${toY(vb).toFixed(1)}`);
    haloPts.push(`${prefix} ${toX(r).toFixed(1)} ${toY(vh).toFixed(1)}`);
    totalPts.push(`${prefix} ${toX(r).toFixed(1)} ${toY(vTot).toFixed(1)}`);
  }

  const sunR = 8.2;
  const sunVb = baryonicVelocity(sunR);
  const sunVh = darkHaloVelocity(sunR);
  const sunVtot = Math.sqrt(sunVb * sunVb + sunVh * sunVh);

  return {
    width,
    height,
    padL,
    padT,
    plotW,
    plotH,
    baryPath: baryPts.join(' '),
    haloPath: haloPts.join(' '),
    totalPath: totalPts.join(' '),
    toX,
    toY,
    sunX: toX(sunR),
    sunY: toY(sunVtot),
    sunVb,
    sunVtot,
    dmFractionAt25Kpc: (() => {
      const vb25 = baryonicVelocity(25);
      const vh25 = darkHaloVelocity(25);
      return (vh25 * vh25) / (vb25 * vb25 + vh25 * vh25);
    })()
  };
});
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Simulator Kurva Rotasi Galaksi dan Halo Materi Gelap">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Laboratorium Interaktif · Bab 17</div>
        <h3 class="atlas-lab-title">Kurva Rotasi Galaksi: Prediksi Keplerian vs Materi Gelap</h3>
      </div>
      <div style="display: flex; gap: 0.75rem; font-size: 0.8rem; color: var(--vp-c-text-2);">
        <span><strong style="color: #38bdf8;">—</strong> Total Teramati</span>
        <span><strong style="color: #fbbf24;">--</strong> Bintang &amp; Gas Saja</span>
        <span><strong style="color: #c084fc;">--</strong> Halo Materi Gelap</span>
      </div>
    </div>

    <svg
      :viewBox="`0 0 ${curves.width} ${curves.height}`"
      role="img"
      aria-label="Kurva kecepatan rotasi galaksi terhadap jarak dari pusat"
      style="width: 100%; height: auto; border-radius: 10px; background: #070d1d; border: 1px solid var(--atlas-border);"
    >
      <line :x1="curves.padL" :y1="curves.padT + curves.plotH" :x2="curves.padL + curves.plotW" :y2="curves.padT + curves.plotH" stroke="#64748b" />
      <line :x1="curves.padL" :y1="curves.padT" :x2="curves.padL" :y2="curves.padT + curves.plotH" stroke="#64748b" />

      <template v-for="r in [5, 10, 15, 20, 25, 30]" :key="r">
        <text :x="curves.toX(r)" :y="curves.padT + curves.plotH + 17" text-anchor="middle" fill="#94a3b8" font-size="10">
          {{ r }} kpc
        </text>
      </template>
      <template v-for="v in [100, 200, 300]" :key="v">
        <text :x="curves.padL - 8" :y="curves.toY(v) + 3" text-anchor="end" fill="#94a3b8" font-size="10">
          {{ v }}
        </text>
      </template>

      <path :d="curves.baryPath" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 4" />
      <path :d="curves.haloPath" fill="none" stroke="#c084fc" stroke-width="2" stroke-dasharray="5 4" />
      <path :d="curves.totalPath" fill="none" stroke="#38bdf8" stroke-width="2.8" />

      <!-- Solar radius marker -->
      <circle :cx="curves.sunX" :cy="curves.sunY" r="5" fill="#fde68a" stroke="#0f172a" stroke-width="1.2" />
      <text :x="curves.sunX" :y="curves.sunY - 10" text-anchor="middle" fill="#fde68a" font-size="10">
        Matahari (8.2 kpc)
      </text>
    </svg>

    <div class="atlas-controls">
      <div class="atlas-control-item">
        <label for="rc-disk"><span>Massa Cakram Bercahaya</span><span>{{ luminousDiskMass.toFixed(1) }}×10¹⁰ M☉</span></label>
        <input id="rc-disk" v-model.number="luminousDiskMass" type="range" min="1.0" max="12.0" step="0.5" />
      </div>
      <div class="atlas-control-item">
        <label for="rc-vmax"><span>Kecepatan Halo Materi Gelap</span><span>{{ darkHaloVmax }} km/s</span></label>
        <input id="rc-vmax" v-model.number="darkHaloVmax" type="range" min="0" max="280" step="5" />
      </div>
      <div class="atlas-control-item">
        <label for="rc-rcore"><span>Radius Inti Halo (r_c)</span><span>{{ haloCoreRadius.toFixed(1) }} kpc</span></label>
        <input id="rc-rcore" v-model.number="haloCoreRadius" type="range" min="1.5" max="12.0" step="0.5" />
      </div>
    </div>

    <div class="atlas-metrics">
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Kecepatan di Posisi Matahari</div>
        <div class="atlas-metric-value">{{ curves.sunVtot.toFixed(0) }} km/s</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Tanpa Materi Gelap (8.2 kpc)</div>
        <div class="atlas-metric-value">{{ curves.sunVb.toFixed(0) }} km/s</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Fraksi Dinamik Gelap (25 kpc)</div>
        <div class="atlas-metric-value">{{ (curves.dmFractionAt25Kpc * 100).toFixed(0) }} %</div>
      </div>
    </div>
  </section>
</template>
