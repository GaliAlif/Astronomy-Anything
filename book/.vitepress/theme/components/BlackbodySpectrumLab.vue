<script setup lang="ts">
import { computed, ref } from 'vue';

const temperature = ref(5778); // Kelvin
const radiusSolar = ref(1.0); // R_sun

const WIEN_B_NM_K = 2.89777e6; // nm * K
const HC_OVER_K = 1.438777e7; // nm * K

function planckRelative(lambdaNm: number, T: number): number {
  const x = HC_OVER_K / (lambdaNm * T);
  if (x > 700) return 0;
  return 1 / (Math.pow(lambdaNm / 500, 5) * (Math.exp(x) - 1));
}

const stellarMetrics = computed(() => {
  const T = temperature.value;
  const R = radiusSolar.value;
  const lambdaPeak = WIEN_B_NM_K / T;
  const lumSolar = R * R * Math.pow(T / 5778, 4);

  let spectralClass = 'M (Merah Dingin)';
  let colorHex = '#ff7b54';
  if (T >= 30000) {
    spectralClass = 'O (Biru Sangat Panas)';
    colorHex = '#7daeff';
  } else if (T >= 10000) {
    spectralClass = 'B (Biru-Putih)';
    colorHex = '#9fc4ff';
  } else if (T >= 7500) {
    spectralClass = 'A (Putih)';
    colorHex = '#e6eeff';
  } else if (T >= 6000) {
    spectralClass = 'F (Putih-Kuning)';
    colorHex = '#fff6dc';
  } else if (T >= 5200) {
    spectralClass = 'G (Kuning seperti Matahari)';
    colorHex = '#ffe599';
  } else if (T >= 3700) {
    spectralClass = 'K (Jingga)';
    colorHex = '#ffb26b';
  }

  let peakBand = 'Inframerah';
  if (lambdaPeak < 380) peakBand = 'Ultraviolet';
  else if (lambdaPeak <= 750) peakBand = 'Cahaya Tampak';

  return { lambdaPeak, lumSolar, spectralClass, colorHex, peakBand };
});

const curveGeometry = computed(() => {
  const width = 560;
  const height = 270;
  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const minLam = 100;
  const maxLam = 2200;
  const T = temperature.value;

  const samples: { lam: number; val: number }[] = [];
  let maxVal = 1e-12;
  for (let lam = minLam; lam <= maxLam; lam += 15) {
    const val = planckRelative(lam, T);
    if (val > maxVal) maxVal = val;
    samples.push({ lam, val });
  }

  const toX = (lam: number) => padL + ((lam - minLam) / (maxLam - minLam)) * plotW;
  const toY = (val: number) => padT + plotH - (val / maxVal) * plotH;

  const pathD = samples
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.lam).toFixed(1)} ${toY(pt.val).toFixed(1)}`)
    .join(' ');

  const visLeft = toX(380);
  const visRight = toX(750);
  const peakClamped = Math.min(maxLam, Math.max(minLam, stellarMetrics.value.lambdaPeak));
  const peakX = toX(peakClamped);

  return {
    width,
    height,
    padL,
    padT,
    plotW,
    plotH,
    pathD,
    visLeft,
    visWidth: visRight - visLeft,
    peakX,
    toX
  };
});

function setPreset(t: number, r: number) {
  temperature.value = t;
  radiusSolar.value = r;
}
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Simulator Kurva Radiasi Benda Hitam">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Laboratorium Interaktif · Bab 6</div>
        <h3 class="atlas-lab-title">Spektrum Benda Hitam (Planck, Wien &amp; Stefan–Boltzmann)</h3>
      </div>
      <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
        <button type="button" class="atlas-btn" @click="setPreset(3500, 760)">Betelgeuse (3500 K)</button>
        <button type="button" class="atlas-btn atlas-btn-primary" @click="setPreset(5778, 1)">Matahari (5778 K)</button>
        <button type="button" class="atlas-btn" @click="setPreset(9940, 1.71)">Sirius A (9940 K)</button>
        <button type="button" class="atlas-btn" @click="setPreset(28000, 7.5)">Bintang O (28000 K)</button>
      </div>
    </div>

    <svg
      :viewBox="`0 0 ${curveGeometry.width} ${curveGeometry.height}`"
      role="img"
      aria-label="Grafik intensitas spektrum Planck terhadap panjang gelombang"
      style="width: 100%; height: auto; border-radius: 10px; background: #070d1d; border: 1px solid var(--atlas-border);"
    >
      <defs>
        <linearGradient id="atlas-visible-band" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.28" />
          <stop offset="25%" stop-color="#3b82f6" stop-opacity="0.28" />
          <stop offset="50%" stop-color="#22c55e" stop-opacity="0.28" />
          <stop offset="75%" stop-color="#eab308" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#ef4444" stop-opacity="0.28" />
        </linearGradient>
      </defs>

      <!-- Visible spectrum highlight (380-750 nm) -->
      <rect
        :x="curveGeometry.visLeft"
        :y="curveGeometry.padT"
        :width="curveGeometry.visWidth"
        :height="curveGeometry.plotH"
        fill="url(#atlas-visible-band)"
      />
      <text
        :x="curveGeometry.visLeft + curveGeometry.visWidth / 2"
        :y="curveGeometry.padT + 14"
        text-anchor="middle"
        fill="#cbd5e1"
        font-size="10"
      >
        Tampak
      </text>

      <!-- Axes -->
      <line
        :x1="curveGeometry.padL"
        :y1="curveGeometry.padT + curveGeometry.plotH"
        :x2="curveGeometry.padL + curveGeometry.plotW"
        :y2="curveGeometry.padT + curveGeometry.plotH"
        stroke="#64748b"
      />
      <line
        :x1="curveGeometry.padL"
        :y1="curveGeometry.padT"
        :x2="curveGeometry.padL"
        :y2="curveGeometry.padT + curveGeometry.plotH"
        stroke="#64748b"
      />

      <!-- Wien peak vertical line -->
      <line
        :x1="curveGeometry.peakX"
        :y1="curveGeometry.padT"
        :x2="curveGeometry.peakX"
        :y2="curveGeometry.padT + curveGeometry.plotH"
        stroke="#fbbf24"
        stroke-dasharray="4 4"
        stroke-width="1.5"
      />

      <!-- Planck Curve -->
      <path :d="curveGeometry.pathD" fill="none" :stroke="stellarMetrics.colorHex" stroke-width="2.6" />

      <!-- X-axis ticks -->
      <template v-for="tick in [200, 500, 1000, 1500, 2000]" :key="tick">
        <text
          :x="curveGeometry.toX(tick)"
          :y="curveGeometry.padT + curveGeometry.plotH + 18"
          text-anchor="middle"
          fill="#94a3b8"
          font-size="11"
        >
          {{ tick }} nm
        </text>
      </template>

      <!-- Star color preview badge inside SVG -->
      <circle
        :cx="curveGeometry.padL + curveGeometry.plotW - 28"
        :cy="curveGeometry.padT + 26"
        r="14"
        :fill="stellarMetrics.colorHex"
        stroke="#ffffff"
        stroke-width="1.5"
      />
    </svg>

    <div class="atlas-controls">
      <div class="atlas-control-item">
        <label for="bb-temp">
          <span>Suhu Efektif (T)</span>
          <span>{{ temperature }} K</span>
        </label>
        <input id="bb-temp" v-model.number="temperature" type="range" min="2500" max="32000" step="100" />
      </div>
      <div class="atlas-control-item">
        <label for="bb-rad">
          <span>Radius Bintang (R)</span>
          <span>{{ radiusSolar.toFixed(2) }} R☉</span>
        </label>
        <input id="bb-rad" v-model.number="radiusSolar" type="range" min="0.1" max="20" step="0.1" />
      </div>
    </div>

    <div class="atlas-metrics">
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Puncak Wien (λ_max)</div>
        <div class="atlas-metric-value">{{ Math.round(stellarMetrics.lambdaPeak) }} nm</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Pita Puncak</div>
        <div class="atlas-metric-value">{{ stellarMetrics.peakBand }}</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Kelas Spektrum</div>
        <div class="atlas-metric-value">{{ stellarMetrics.spectralClass }}</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Luminositas (L / L☉)</div>
        <div class="atlas-metric-value">
          {{ stellarMetrics.lumSolar >= 1000 ? stellarMetrics.lumSolar.toExponential(2) : stellarMetrics.lumSolar.toFixed(2) }}
        </div>
      </div>
    </div>
  </section>
</template>
