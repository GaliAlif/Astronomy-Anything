<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { Pause, Play, RotateCcw } from 'lucide-vue-next';

const semiMajorAxis = ref(1.52); // AU
const eccentricity = ref(0.45);
const starMass = ref(1.0); // Solar masses
const playing = ref(true);
const meanAnomaly = ref(0.4); // radians [0, 2*pi]

const G_AU_YR = 4 * Math.PI * Math.PI; // AU^3 / (yr^2 * M_sun)
const AU_PER_YR_TO_KM_S = 4.74047;

function solveKepler(M: number, e: number): number {
  let E = M;
  for (let i = 0; i < 8; i++) {
    const f = E - e * Math.sin(E) - M;
    const fp = 1 - e * Math.cos(E);
    E -= f / fp;
  }
  return E;
}

const orbitalState = computed(() => {
  const a = semiMajorAxis.value;
  const e = eccentricity.value;
  const Mstar = starMass.value;
  const E = solveKepler(meanAnomaly.value, e);

  const cosE = Math.cos(E);
  const sinE = Math.sin(E);
  const b = a * Math.sqrt(1 - e * e);
  const xAU = a * (cosE - e);
  const yAU = b * sinE;
  const rAU = a * (1 - e * cosE);

  const mu = G_AU_YR * Mstar;
  const vAuYr = Math.sqrt(Math.max(0, mu * (2 / rAU - 1 / a)));
  const vKmS = vAuYr * AU_PER_YR_TO_KM_S;

  const periodYr = Math.sqrt((a * a * a) / Mstar);
  const rp = a * (1 - e);
  const ra = a * (1 + e);
  const vpKmS = Math.sqrt(mu * (2 / rp - 1 / a)) * AU_PER_YR_TO_KM_S;
  const vaKmS = Math.sqrt(mu * (2 / ra - 1 / a)) * AU_PER_YR_TO_KM_S;

  return { xAU, yAU, rAU, vKmS, periodYr, rp, ra, vpKmS, vaKmS, b };
});

// SVG coordinates centered around the ellipse center, scaled dynamically so ellipse always fits
const svgGeometry = computed(() => {
  const a = semiMajorAxis.value;
  const e = eccentricity.value;
  const b = a * Math.sqrt(1 - e * e);
  const width = 560;
  const height = 320;
  const pad = 42;
  const scale = Math.min((width - 2 * pad) / (2 * a), (height - 2 * pad) / (2 * Math.max(b, 0.25 * a)));

  const cx = width / 2;
  const cy = height / 2;
  const rx = a * scale;
  const ry = b * scale;
  const cPx = a * e * scale;

  // Star at right focus (+cPx) or left focus (-cPx); put star at right focus for classic perihelion-right view, or left focus (-cPx)
  // Using x = a(cos E - e), star is at (0,0), center is at (-a*e, 0). Let's center the ellipse at (cx, cy), so star is at (cx + cPx, cy) with inverted x or (cx - cPx, cy) with normal x:
  // If planet is at (cx + xAU*scale + cPx, cy - yAU*scale), when xAU = a(1-e) (perihelion), x_px = cx + a*scale!
  const starX = cx + cPx;
  const starY = cy;
  const emptyFocusX = cx - cPx;
  const planetX = starX + orbitalState.value.xAU * scale;
  const planetY = starY - orbitalState.value.yAU * scale;

  // Equal-area wedge over deltaM = 0.35 rad behind current planet
  const wedgePts: string[] = [`${starX.toFixed(1)},${starY.toFixed(1)}`];
  const steps = 16;
  const span = 0.42;
  for (let i = 0; i <= steps; i++) {
    const mSample = (meanAnomaly.value - span + (span * i) / steps + 2 * Math.PI) % (2 * Math.PI);
    const eSample = solveKepler(mSample, e);
    const sx = starX + a * (Math.cos(eSample) - e) * scale;
    const sy = starY - b * Math.sin(eSample) * scale;
    wedgePts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
  }

  return {
    width,
    height,
    cx,
    cy,
    rx,
    ry,
    starX,
    starY,
    emptyFocusX,
    planetX,
    planetY,
    wedgePoints: wedgePts.join(' ')
  };
});

function applyPreset(a: number, e: number, m = 1.0) {
  semiMajorAxis.value = a;
  eccentricity.value = e;
  starMass.value = m;
}

let rafId = 0;
let lastTime = 0;

function tick(ts: number) {
  if (!lastTime) lastTime = ts;
  const dt = Math.min(0.05, (ts - lastTime) / 1000);
  lastTime = ts;

  if (playing.value) {
    // Visual angular rate inversely proportional to period^(0.65) for comfortable viewing
    const rate = 1.4 / Math.pow(orbitalState.value.periodYr, 0.65);
    meanAnomaly.value = (meanAnomaly.value + dt * rate) % (2 * Math.PI);
  }
  rafId = requestAnimationFrame(tick);
}

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) playing.value = false;
  rafId = requestAnimationFrame(tick);
});

onUnmounted(() => {
  cancelAnimationFrame(rafId);
});
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Simulasi Interaktif Hukum Kepler dan Persamaan Vis-Viva">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Laboratorium Interaktif · Bab 4</div>
        <h3 class="atlas-lab-title">Simulator Orbit Kepler &amp; Persamaan Vis-Viva</h3>
      </div>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <button type="button" class="atlas-btn atlas-btn-primary" @click="playing = !playing">
          <Pause v-if="playing" :size="15" />
          <Play v-else :size="15" />
          <span>{{ playing ? 'Jeda' : 'Putar' }}</span>
        </button>
        <button type="button" class="atlas-btn" @click="applyPreset(1.0, 0.017, 1.0)">Bumi</button>
        <button type="button" class="atlas-btn" @click="applyPreset(0.387, 0.206, 1.0)">Merkurius</button>
        <button type="button" class="atlas-btn" @click="applyPreset(3.2, 0.72, 1.0)">Komet Eksentrik</button>
        <button type="button" class="atlas-btn" aria-label="Reset anomali" @click="meanAnomaly = 0.4">
          <RotateCcw :size="15" />
        </button>
      </div>
    </div>

    <svg
      :viewBox="`0 0 ${svgGeometry.width} ${svgGeometry.height}`"
      role="img"
      aria-label="Diagram orbit elips interaktif"
      style="width: 100%; height: auto; border-radius: 10px; background: #070d1d; border: 1px solid var(--atlas-border);"
    >
      <!-- Equal area sweep sector (Kepler II) -->
      <polygon
        :points="svgGeometry.wedgePoints"
        fill="rgba(251, 191, 36, 0.22)"
        stroke="rgba(251, 191, 36, 0.55)"
        stroke-width="1"
      />
      <!-- Major & minor axes guides -->
      <line
        :x1="svgGeometry.cx - svgGeometry.rx"
        :y1="svgGeometry.cy"
        :x2="svgGeometry.cx + svgGeometry.rx"
        :y2="svgGeometry.cy"
        stroke="rgba(148, 163, 184, 0.28)"
        stroke-dasharray="4 4"
      />
      <!-- Ellipse trajectory -->
      <ellipse
        :cx="svgGeometry.cx"
        :cy="svgGeometry.cy"
        :rx="svgGeometry.rx"
        :ry="svgGeometry.ry"
        fill="none"
        stroke="#60a5fa"
        stroke-width="2"
      />
      <!-- Radius vector r -->
      <line
        :x1="svgGeometry.starX"
        :y1="svgGeometry.starY"
        :x2="svgGeometry.planetX"
        :y2="svgGeometry.planetY"
        stroke="#93c5fd"
        stroke-width="1.6"
      />
      <!-- Empty focus -->
      <circle :cx="svgGeometry.emptyFocusX" :cy="svgGeometry.cy" r="3" fill="#64748b" />
      <text
        :x="svgGeometry.emptyFocusX"
        :y="svgGeometry.cy + 16"
        text-anchor="middle"
        fill="#94a3b8"
        font-size="11"
      >
        F₂
      </text>
      <!-- Star at primary focus -->
      <circle :cx="svgGeometry.starX" :cy="svgGeometry.starY" r="11" fill="rgba(251, 191, 36, 0.25)" />
      <circle :cx="svgGeometry.starX" :cy="svgGeometry.starY" r="6.5" fill="#fbbf24" />
      <text
        :x="svgGeometry.starX"
        :y="svgGeometry.starY + 21"
        text-anchor="middle"
        fill="#fde68a"
        font-size="11"
      >
        Bintang (F₁)
      </text>
      <!-- Planet -->
      <circle :cx="svgGeometry.planetX" :cy="svgGeometry.planetY" r="5.5" fill="#38bdf8" stroke="#ffffff" stroke-width="1.5" />
    </svg>

    <div class="atlas-controls">
      <div class="atlas-control-item">
        <label for="kepler-a">
          <span>Sumbu Semi-Mayor (a)</span>
          <span>{{ semiMajorAxis.toFixed(2) }} AU</span>
        </label>
        <input id="kepler-a" v-model.number="semiMajorAxis" type="range" min="0.35" max="6.0" step="0.05" />
      </div>
      <div class="atlas-control-item">
        <label for="kepler-e">
          <span>Eksentrisitas (e)</span>
          <span>{{ eccentricity.toFixed(2) }}</span>
        </label>
        <input id="kepler-e" v-model.number="eccentricity" type="range" min="0" max="0.85" step="0.01" />
      </div>
      <div class="atlas-control-item">
        <label for="kepler-m">
          <span>Massa Bintang (M)</span>
          <span>{{ starMass.toFixed(2) }} M☉</span>
        </label>
        <input id="kepler-m" v-model.number="starMass" type="range" min="0.3" max="3.0" step="0.05" />
      </div>
    </div>

    <div class="atlas-metrics">
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Jarak Sesaat (r)</div>
        <div class="atlas-metric-value">{{ orbitalState.rAU.toFixed(3) }} AU</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Kecepatan Orbit (v)</div>
        <div class="atlas-metric-value">{{ orbitalState.vKmS.toFixed(2) }} km/s</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Periode Orbit (P)</div>
        <div class="atlas-metric-value">{{ orbitalState.periodYr.toFixed(2) }} thn</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Perihelion / Aphelion</div>
        <div class="atlas-metric-value">{{ orbitalState.rp.toFixed(2) }} / {{ orbitalState.ra.toFixed(2) }} AU</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">v_max / v_min</div>
        <div class="atlas-metric-value">{{ orbitalState.vpKmS.toFixed(1) }} / {{ orbitalState.vaKmS.toFixed(1) }} km/s</div>
      </div>
    </div>
  </section>
</template>
