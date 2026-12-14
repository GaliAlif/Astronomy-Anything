<script setup lang="ts">
import { computed, ref } from 'vue';

const h0 = ref(67.4); // km/s/Mpc
const omegaM = ref(0.315);
const omegaL = ref(0.685);

const OMEGA_R = 9.2e-5;

function hubbleRatioSquared(a: number, om: number, ol: number): number {
  const ok = 1 - om - ol - OMEGA_R;
  return OMEGA_R / Math.pow(a, 4) + om / Math.pow(a, 3) + ok / (a * a) + ol;
}

const cosmoState = computed(() => {
  const om = omegaM.value;
  const ol = omegaL.value;
  const ok = 1 - om - ol - OMEGA_R;
  const tH = 977.8 / h0.value; // Gyr

  // Integrate dt = tH * da / (a * sqrt(E^2(a))) from a=0.002 to a=1.0
  const stepsPast = 400;
  const aMin = 0.002;
  const daPast = (1 - aMin) / stepsPast;
  let ageIntegral = 0;
  for (let i = 0; i < stepsPast; i++) {
    const aMid = aMin + (i + 0.5) * daPast;
    const e2 = hubbleRatioSquared(aMid, om, ol);
    if (e2 > 0) {
      ageIntegral += daPast / (aMid * Math.sqrt(e2));
    }
  }
  const ageGyr = tH * ageIntegral;

  // Trace evolution curve a(t) from past to future (+15 Gyr)
  const points: { tRel: number; a: number }[] = [];
  let tCurrent = 0;
  let a = 1.0;
  // Backward trace from a=1 down to a=0.02
  const pastPts: { tRel: number; a: number }[] = [{ tRel: 0, a: 1.0 }];
  const dtStep = 0.25; // Gyr
  for (let i = 0; i < 65 && a > 0.02; i++) {
    const e2 = hubbleRatioSquared(a, om, ol);
    if (e2 <= 0) break;
    const da = (a * Math.sqrt(e2) / tH) * dtStep;
    a = Math.max(0.01, a - da);
    tCurrent -= dtStep;
    pastPts.push({ tRel: tCurrent, a });
  }
  pastPts.reverse();
  points.push(...pastPts);

  // Forward trace from a=1 for 15 Gyr
  a = 1.0;
  tCurrent = 0;
  let dir = 1;
  for (let i = 0; i < 60; i++) {
    const e2 = hubbleRatioSquared(a, om, ol);
    if (e2 <= 0.0001) {
      dir = -1;
      continue;
    }
    const da = (a * Math.sqrt(e2) / tH) * dtStep * dir;
    a = Math.max(0.02, a + da);
    tCurrent += dtStep;
    points.push({ tRel: tCurrent, a });
  }

  let geometry = 'Datar (Euclidean)';
  if (ok > 0.02) geometry = 'Terbuka (Hiperbolik)';
  else if (ok < -0.02) geometry = 'Tertutup (Sferis)';

  const q0 = 0.5 * om - ol; // Deceleration parameter today
  const stateLabel = q0 < 0 ? 'Dipercepat (Accelerating)' : 'Diperlambat (Decelerating)';

  return { ageGyr, ok, geometry, q0, stateLabel, points, tH };
});

const chartPaths = computed(() => {
  const width = 560;
  const height = 240;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const minT = -14;
  const maxT = 15;
  const maxA = 3.2;

  const toX = (t: number) => padL + ((t - minT) / (maxT - minT)) * plotW;
  const toY = (a: number) => padT + plotH - (Math.min(maxA, a) / maxA) * plotH;

  const d = cosmoState.value.points
    .filter((p) => p.tRel >= minT && p.tRel <= maxT)
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.tRel).toFixed(1)} ${toY(p.a).toFixed(1)}`)
    .join(' ');

  return { width, height, padL, padT, plotW, plotH, d, toX, toY };
});

function setPreset(h: number, om: number, ol: number) {
  h0.value = h;
  omegaM.value = om;
  omegaL.value = ol;
}
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Simulator Ekspansi Friedmann dan Sejarah Alam Semesta">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Laboratorium Interaktif · Bab 19</div>
        <h3 class="atlas-lab-title">Model Kosmologi Friedmann: Evolusi Faktor Skala a(t)</h3>
      </div>
      <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
        <button type="button" class="atlas-btn atlas-btn-primary" @click="setPreset(67.4, 0.315, 0.685)">ΛCDM (Planck)</button>
        <button type="button" class="atlas-btn" @click="setPreset(67.4, 1.0, 0.0)">Einstein–de Sitter</button>
        <button type="button" class="atlas-btn" @click="setPreset(67.4, 1.8, 0.0)">Tertutup (Big Crunch)</button>
      </div>
    </div>

    <svg
      :viewBox="`0 0 ${chartPaths.width} ${chartPaths.height}`"
      role="img"
      aria-label="Grafik faktor skala alam semesta terhadap waktu relatif dari masa kini"
      style="width: 100%; height: auto; border-radius: 10px; background: #070d1d; border: 1px solid var(--atlas-border);"
    >
      <line :x1="chartPaths.padL" :y1="chartPaths.padT + chartPaths.plotH" :x2="chartPaths.padL + chartPaths.plotW" :y2="chartPaths.padT + chartPaths.plotH" stroke="#64748b" />
      <line :x1="chartPaths.toX(0)" :y1="chartPaths.padT" :x2="chartPaths.toX(0)" :y2="chartPaths.padT + chartPaths.plotH" stroke="rgba(251,191,36,0.45)" stroke-dasharray="4 4" />
      <line :x1="chartPaths.padL" :y1="chartPaths.toY(1)" :x2="chartPaths.padL + chartPaths.plotW" :y2="chartPaths.toY(1)" stroke="rgba(148,163,184,0.25)" stroke-dasharray="3 3" />

      <text :x="chartPaths.toX(0)" :y="chartPaths.padT + 12" text-anchor="middle" fill="#fde68a" font-size="10">Masa Kini (t = 0)</text>
      <text :x="chartPaths.padL - 8" :y="chartPaths.toY(1) + 3" text-anchor="end" fill="#94a3b8" font-size="10">a=1</text>
      <text :x="chartPaths.padL - 8" :y="chartPaths.toY(2) + 3" text-anchor="end" fill="#94a3b8" font-size="10">a=2</text>

      <template v-for="t in [-10, -5, 0, 5, 10, 15]" :key="t">
        <text :x="chartPaths.toX(t)" :y="chartPaths.padT + chartPaths.plotH + 17" text-anchor="middle" fill="#94a3b8" font-size="10">
          {{ t >= 0 ? `+${t}` : t }} Gyr
        </text>
      </template>

      <path :d="chartPaths.d" fill="none" stroke="#60a5fa" stroke-width="2.6" />
      <circle :cx="chartPaths.toX(0)" :cy="chartPaths.toY(1)" r="5" fill="#fbbf24" />
    </svg>

    <div class="atlas-controls">
      <div class="atlas-control-item">
        <label for="cosmo-h0"><span>Konstanta Hubble (H₀)</span><span>{{ h0.toFixed(1) }} km/s/Mpc</span></label>
        <input id="cosmo-h0" v-model.number="h0" type="range" min="55" max="80" step="0.5" />
      </div>
      <div class="atlas-control-item">
        <label for="cosmo-om"><span>Kerapatan Materi (Ω_m)</span><span>{{ omegaM.toFixed(2) }}</span></label>
        <input id="cosmo-om" v-model.number="omegaM" type="range" min="0.05" max="2.0" step="0.02" />
      </div>
      <div class="atlas-control-item">
        <label for="cosmo-ol"><span>Energi Gelap (Ω_Λ)</span><span>{{ omegaL.toFixed(2) }}</span></label>
        <input id="cosmo-ol" v-model.number="omegaL" type="range" min="0" max="1.2" step="0.02" />
      </div>
    </div>

    <div class="atlas-metrics">
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Perkiraan Usia Alam Semesta</div>
        <div class="atlas-metric-value">{{ cosmoState.ageGyr.toFixed(2) }} Gyr</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Geometri Ruang (Ω_k = {{ cosmoState.ok.toFixed(2) }})</div>
        <div class="atlas-metric-value">{{ cosmoState.geometry }}</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Dinamika Ekspansi Kini (q₀ = {{ cosmoState.q0.toFixed(2) }})</div>
        <div class="atlas-metric-value">{{ cosmoState.stateLabel }}</div>
      </div>
    </div>
  </section>
</template>
