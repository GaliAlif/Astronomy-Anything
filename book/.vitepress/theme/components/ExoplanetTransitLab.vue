<script setup lang="ts">
import { computed, ref } from 'vue';

const planetRadiusEarth = ref(4.0); // R_earth
const planetMassEarth = ref(18.0); // M_earth
const semiMajorAU = ref(0.08); // AU
const inclinationDeg = ref(89.2); // degrees

const R_SUN_KM = 696340;
const R_EARTH_KM = 6371;
const AU_KM = 1.4959787e8;

const transitMetrics = computed(() => {
  const rpOverRs = (planetRadiusEarth.value * R_EARTH_KM) / R_SUN_KM;
  const aKm = semiMajorAU.value * AU_KM;
  const incRad = (inclinationDeg.value * Math.PI) / 180;
  // Impact parameter b = (a * cos i) / R_star
  const b = (aKm * Math.cos(incRad)) / R_SUN_KM;

  const doesTransit = b < 1 + rpOverRs;
  const isGrazing = b > 1 - rpOverRs && b < 1 + rpOverRs;
  const depthFraction = rpOverRs * rpOverRs;
  const depthPercent = depthFraction * 100;

  // Orbital period around 1 M_sun in days
  const periodDays = Math.pow(semiMajorAU.value, 1.5) * 365.25;
  // Transit duration T = (P / pi) * arcsin( sqrt((R_s + R_p)^2 - (b*R_s)^2) / a )
  const chordTerm = Math.max(0, Math.pow(1 + rpOverRs, 2) - b * b);
  const sinArg = Math.min(1, (R_SUN_KM * Math.sqrt(chordTerm)) / aKm);
  const durationHours = doesTransit ? (periodDays * 24 / Math.PI) * Math.asin(sinArg) : 0;

  // Radial velocity semi-amplitude K (m/s) for 1 M_sun star:
  // K ≈ 28.43 * (M_p / M_jup) * (P_yr)^(-1/3) * sin(i)
  const mJup = planetMassEarth.value / 317.83;
  const pYr = Math.pow(semiMajorAU.value, 1.5);
  const rvAmplitudeMS = 28.43 * mJup * Math.pow(pYr, -1 / 3) * Math.sin(incRad);

  return {
    rpOverRs,
    b,
    doesTransit,
    isGrazing,
    depthPercent,
    periodDays,
    durationHours,
    rvAmplitudeMS
  };
});

const lightCurvePath = computed(() => {
  const width = 560;
  const height = 220;
  const padL = 50;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const depth = transitMetrics.value.doesTransit
    ? transitMetrics.value.depthPercent * (transitMetrics.value.isGrazing ? 0.55 : 1.0)
    : 0;
  // Visual scaling so small transits remain legible while showing relative magnitude
  const maxVisualDrop = Math.max(0.2, transitMetrics.value.depthPercent * 1.4);

  const pts: string[] = [];
  const halfWidthPhase = Math.min(0.28, 0.08 + transitMetrics.value.durationHours / 200);
  for (let i = 0; i <= 120; i++) {
    const phase = -0.5 + i / 120; // -0.5 to +0.5
    const x = padL + ((phase + 0.5) / 1.0) * plotW;
    let fluxDrop = 0;
    if (transitMetrics.value.doesTransit && Math.abs(phase) < halfWidthPhase) {
      const edge = halfWidthPhase * 0.82;
      if (Math.abs(phase) <= edge) {
        fluxDrop = depth;
      } else {
        const t = (halfWidthPhase - Math.abs(phase)) / (halfWidthPhase - edge);
        fluxDrop = depth * Math.max(0, Math.min(1, t));
      }
    }
    const y = padT + 20 + (fluxDrop / maxVisualDrop) * (plotH - 35);
    pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return { width, height, padL, padR, padT, padB, plotW, plotH, d: pts.join(' ') };
});

function setPreset(r: number, m: number, a: number, inc: number) {
  planetRadiusEarth.value = r;
  planetMassEarth.value = m;
  semiMajorAU.value = a;
  inclinationDeg.value = inc;
}
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Simulator Kurva Cahaya Transit Eksoplanet">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Laboratorium Interaktif · Bab 12</div>
        <h3 class="atlas-lab-title">Deteksi Eksoplanet: Kurva Cahaya Transit &amp; Efek Doppler</h3>
      </div>
      <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
        <button type="button" class="atlas-btn" @click="setPreset(1.0, 1.0, 1.0, 89.9)">Analog Bumi (1 R⊕)</button>
        <button type="button" class="atlas-btn atlas-btn-primary" @click="setPreset(11.2, 317.8, 0.05, 88.5)">Hot Jupiter</button>
        <button type="button" class="atlas-btn" @click="setPreset(2.4, 8.0, 0.12, 89.0)">Sub-Neptunus</button>
      </div>
    </div>

    <svg
      :viewBox="`0 0 ${lightCurvePath.width} ${lightCurvePath.height}`"
      role="img"
      aria-label="Grafik penurunan kecerlangan bintang saat transit planet"
      style="width: 100%; height: auto; border-radius: 10px; background: #070d1d; border: 1px solid var(--atlas-border);"
    >
      <line :x1="lightCurvePath.padL" :y1="lightCurvePath.padT + 20" :x2="lightCurvePath.width - lightCurvePath.padR" :y2="lightCurvePath.padT + 20" stroke="rgba(148,163,184,0.28)" stroke-dasharray="4 4" />
      <text :x="lightCurvePath.padL - 8" :y="lightCurvePath.padT + 24" text-anchor="end" fill="#94a3b8" font-size="10">1.000</text>
      <text :x="lightCurvePath.width / 2" :y="lightCurvePath.height - 8" text-anchor="middle" fill="#cbd5e1" font-size="11">
        Waktu Relatif Terhadap Tengah Transit
      </text>
      <path :d="lightCurvePath.d" fill="none" stroke="#38bdf8" stroke-width="2.5" />
    </svg>

    <div class="atlas-controls">
      <div class="atlas-control-item">
        <label for="exo-r"><span>Radius Planet (R_p)</span><span>{{ planetRadiusEarth.toFixed(1) }} R⊕</span></label>
        <input id="exo-r" v-model.number="planetRadiusEarth" type="range" min="0.5" max="15" step="0.1" />
      </div>
      <div class="atlas-control-item">
        <label for="exo-m"><span>Massa Planet (M_p)</span><span>{{ planetMassEarth.toFixed(0) }} M⊕</span></label>
        <input id="exo-m" v-model.number="planetMassEarth" type="range" min="1" max="500" step="1" />
      </div>
      <div class="atlas-control-item">
        <label for="exo-a"><span>Jarak Orbit (a)</span><span>{{ semiMajorAU.toFixed(2) }} AU</span></label>
        <input id="exo-a" v-model.number="semiMajorAU" type="range" min="0.02" max="1.2" step="0.01" />
      </div>
      <div class="atlas-control-item">
        <label for="exo-i"><span>Inklinasi (i)</span><span>{{ inclinationDeg.toFixed(1) }}°</span></label>
        <input id="exo-i" v-model.number="inclinationDeg" type="range" min="80" max="90" step="0.1" />
      </div>
    </div>

    <div class="atlas-metrics">
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Status Transit</div>
        <div class="atlas-metric-value">
          {{ !transitMetrics.doesTransit ? 'Tidak Transit' : transitMetrics.isGrazing ? 'Transit Menyerempet' : 'Transit Penuh' }}
        </div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Kedalaman Transit (ΔF)</div>
        <div class="atlas-metric-value">{{ transitMetrics.depthPercent.toFixed(4) }} %</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Durasi / Periode</div>
        <div class="atlas-metric-value">{{ transitMetrics.durationHours.toFixed(1) }} jam / {{ transitMetrics.periodDays.toFixed(1) }} hr</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Goyangan Doppler (K)</div>
        <div class="atlas-metric-value">{{ transitMetrics.rvAmplitudeMS.toFixed(2) }} m/s</div>
      </div>
    </div>
  </section>
</template>
