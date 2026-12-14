<script setup lang="ts">
import { computed, ref } from 'vue';

interface StarSample {
  name: string;
  tempK: number;
  lumSolar: number;
  type: string;
  massSolar: number;
  note: string;
}

const catalog: StarSample[] = [
  { name: 'Matahari', tempK: 5778, lumSolar: 1.0, type: 'Deret Utama (G2V)', massSolar: 1.0, note: 'Standar referensi energi & massa bintang.' },
  { name: 'Proxima Centauri', tempK: 3042, lumSolar: 0.0017, type: 'Katai Merah (M5.5Ve)', massSolar: 0.12, note: 'Bintang terdekat; umur deret utama triliunan tahun.' },
  { name: 'Sirius A', tempK: 9940, lumSolar: 25.4, type: 'Deret Utama (A1V)', massSolar: 2.06, note: 'Bintang paling terang di langit malam.' },
  { name: 'Sirius B', tempK: 25200, lumSolar: 0.056, type: 'Katai Putih (DA2)', massSolar: 1.02, note: 'Massa setara Matahari, namun seukuran Bumi!' },
  { name: 'Aldebaran', tempK: 3910, lumSolar: 439, type: 'Raksasa Merah (K5III)', massSolar: 1.16, note: 'Telah meninggalkan deret utama, selubung mengembang.' },
  { name: 'Betelgeuse', tempK: 3500, lumSolar: 126000, type: 'Super-raksasa Merah (M1-2)', massSolar: 16.5, note: 'Kandidat kuat supernova di galaksi kita.' },
  { name: 'Rigel', tempK: 12100, lumSolar: 120000, type: 'Super-raksasa Biru (B8Ia)', massSolar: 21.0, note: 'Sangat masif dan bercahaya luar biasa, umur sangat singkat.' }
];

const selectedStar = ref<StarSample>(catalog[0]);

const radiusSolar = computed(() => {
  const tRatio = 5778 / selectedStar.value.tempK;
  return Math.sqrt(selectedStar.value.lumSolar) * tRatio * tRatio;
});

const estimatedLifetimeGyr = computed(() => {
  const m = selectedStar.value.massSolar;
  const l = selectedStar.value.lumSolar;
  // Rough main-sequence fuel scaling when applicable
  return 10 * (m / Math.max(l, 0.0001));
});

const plotSpec = {
  width: 560,
  height: 330,
  padL: 52,
  padR: 22,
  padT: 24,
  padB: 40,
  minLogT: 3.4, // ~2500 K (right)
  maxLogT: 4.55, // ~35000 K (left, reversed axis!)
  minLogL: -4,
  maxLogL: 6
};

function toX(tempK: number): number {
  const logT = Math.log10(tempK);
  const w = plotSpec.width - plotSpec.padL - plotSpec.padR;
  // Astronomer convention: hot left, cool right
  const frac = (plotSpec.maxLogT - logT) / (plotSpec.maxLogT - plotSpec.minLogT);
  return plotSpec.padL + frac * w;
}

function toY(lum: number): number {
  const logL = Math.log10(lum);
  const h = plotSpec.height - plotSpec.padT - plotSpec.padB;
  const frac = (logL - plotSpec.minLogL) / (plotSpec.maxLogL - plotSpec.minLogL);
  return plotSpec.padT + h - frac * h;
}

function starColor(T: number): string {
  if (T >= 15000) return '#7daeff';
  if (T >= 8000) return '#dbeafe';
  if (T >= 5200) return '#fde68a';
  if (T >= 3800) return '#fdba74';
  return '#fb7185';
}

const mainSequenceBand = computed(() => {
  const pts: [number, number][] = [
    [32000, 180000],
    [15000, 1200],
    [9500, 35],
    [6500, 3.2],
    [5778, 1.0],
    [4500, 0.18],
    [3100, 0.0025]
  ];
  return pts.map(([t, l], i) => `${i === 0 ? 'M' : 'L'} ${toX(t).toFixed(1)} ${toY(l).toFixed(1)}`).join(' ');
});
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Eksplorer Diagram Hertzsprung-Russell">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Laboratorium Interaktif · Bab 13</div>
        <h3 class="atlas-lab-title">Eksplorer Diagram Hertzsprung–Russell (H–R)</h3>
      </div>
      <div style="display: flex; gap: 0.4rem; flex-wrap: wrap;">
        <button
          v-for="star in catalog"
          :key="star.name"
          type="button"
          class="atlas-btn"
          :class="{ 'atlas-btn-primary': selectedStar.name === star.name }"
          @click="selectedStar = star"
        >
          {{ star.name }}
        </button>
      </div>
    </div>

    <svg
      :viewBox="`0 0 ${plotSpec.width} ${plotSpec.height}`"
      role="img"
      aria-label="Diagram H-R interaktif suhu efektif terhadap luminositas"
      style="width: 100%; height: auto; border-radius: 10px; background: #070d1d; border: 1px solid var(--atlas-border);"
    >
      <!-- Main sequence diagonal band -->
      <path :d="mainSequenceBand" fill="none" stroke="rgba(96, 165, 250, 0.25)" stroke-width="18" stroke-linecap="round" />

      <!-- White dwarf & giant region hints -->
      <ellipse :cx="toX(19000)" :cy="toY(0.03)" rx="54" ry="24" fill="rgba(148, 163, 184, 0.14)" stroke="rgba(148,163,184,0.3)" stroke-dasharray="3 3" />
      <text :x="toX(19000)" :y="toY(0.003)" text-anchor="middle" fill="#94a3b8" font-size="10">Katai Putih</text>

      <ellipse :cx="toX(4000)" :cy="toY(350)" rx="48" ry="30" fill="rgba(251, 146, 60, 0.15)" stroke="rgba(251,146,60,0.35)" stroke-dasharray="3 3" />
      <text :x="toX(4000)" :y="toY(1400)" text-anchor="middle" fill="#fdba74" font-size="10">Raksasa Merah</text>

      <ellipse :cx="toX(6000)" :cy="toY(110000)" rx="135" ry="24" fill="rgba(248, 113, 113, 0.12)" stroke="rgba(248,113,113,0.3)" stroke-dasharray="3 3" />
      <text :x="toX(6000)" :y="toY(350000)" text-anchor="middle" fill="#fca5a5" font-size="10">Super-raksasa</text>

      <!-- Axes -->
      <line :x1="plotSpec.padL" :y1="plotSpec.height - plotSpec.padB" :x2="plotSpec.width - plotSpec.padR" :y2="plotSpec.height - plotSpec.padB" stroke="#64748b" />
      <line :x1="plotSpec.padL" :y1="plotSpec.padT" :x2="plotSpec.padL" :y2="plotSpec.height - plotSpec.padB" stroke="#64748b" />

      <!-- Temperature ticks (reversed!) -->
      <template v-for="t in [30000, 15000, 10000, 6000, 3500]" :key="t">
        <text :x="toX(t)" :y="plotSpec.height - plotSpec.padB + 16" text-anchor="middle" fill="#94a3b8" font-size="10">
          {{ t }} K
        </text>
      </template>
      <text :x="plotSpec.width / 2" :y="plotSpec.height - 6" text-anchor="middle" fill="#cbd5e1" font-size="11">
        ← Lebih Panas · Suhu Efektif (T_eff) · Lebih Dingin →
      </text>

      <!-- Luminosity ticks -->
      <template v-for="exp in [-3, 0, 3, 5]" :key="exp">
        <text :x="plotSpec.padL - 8" :y="toY(Math.pow(10, exp)) + 3" text-anchor="end" fill="#94a3b8" font-size="10">
          10^{{ exp }}
        </text>
      </template>

      <!-- Stars -->
      <g v-for="star in catalog" :key="star.name" style="cursor: pointer;" @click="selectedStar = star">
        <circle
          v-if="selectedStar.name === star.name"
          :cx="toX(star.tempK)"
          :cy="toY(star.lumSolar)"
          r="12"
          fill="none"
          stroke="#fbbf24"
          stroke-width="1.8"
        />
        <circle
          :cx="toX(star.tempK)"
          :cy="toY(star.lumSolar)"
          :r="selectedStar.name === star.name ? 6.5 : 4.5"
          :fill="starColor(star.tempK)"
          stroke="#0f172a"
          stroke-width="1"
        />
        <text
          :x="star.tempK < 4500 ? toX(star.tempK) - 9 : toX(star.tempK) + 9"
          :y="toY(star.lumSolar) + 4"
          :text-anchor="star.tempK < 4500 ? 'end' : 'start'"
          :fill="selectedStar.name === star.name ? '#fde68a' : '#cbd5e1'"
          :font-weight="selectedStar.name === star.name ? '700' : '400'"
          font-size="10.5"
        >
          {{ star.name }}
        </text>
      </g>
    </svg>

    <p style="margin: 0.75rem 0 0; font-size: 0.92rem; color: var(--vp-c-text-2);">
      <strong>{{ selectedStar.name }}</strong> ({{ selectedStar.type }}): {{ selectedStar.note }}
    </p>

    <div class="atlas-metrics">
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Suhu Permukaan</div>
        <div class="atlas-metric-value">{{ selectedStar.tempK }} K</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Luminositas</div>
        <div class="atlas-metric-value">{{ selectedStar.lumSolar }} L☉</div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Radius (Stefan–Boltzmann)</div>
        <div class="atlas-metric-value">
          {{ radiusSolar >= 10 ? radiusSolar.toFixed(0) : radiusSolar.toFixed(3) }} R☉
        </div>
      </div>
      <div class="atlas-metric-card">
        <div class="atlas-metric-label">Massa / Skala Umur</div>
        <div class="atlas-metric-value">
          {{ selectedStar.massSolar }} M☉ · {{ estimatedLifetimeGyr >= 100 ? Math.round(estimatedLifetimeGyr) : estimatedLifetimeGyr.toFixed(3) }} Gyr
        </div>
      </div>
    </div>
  </section>
</template>
