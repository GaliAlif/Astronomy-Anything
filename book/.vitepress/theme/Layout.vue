<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';
import DefaultTheme from 'vitepress/theme';
import { useData } from 'vitepress';
import { BookOpen, Clock, Compass, Layers } from 'lucide-vue-next';

import KeplerOrbitLab from './components/KeplerOrbitLab.vue';
import BlackbodySpectrumLab from './components/BlackbodySpectrumLab.vue';
import ExoplanetTransitLab from './components/ExoplanetTransitLab.vue';
import HRDiagramLab from './components/HRDiagramLab.vue';
import RotationCurveLab from './components/RotationCurveLab.vue';
import CosmologyExpansionLab from './components/CosmologyExpansionLab.vue';
import ActiveRecallDeck from './components/ActiveRecallDeck.vue';

const { Layout } = DefaultTheme;
const { frontmatter, page } = useData();

const scrollProgress = ref(0);

function updateScroll() {
  const docEl = document.documentElement;
  const max = docEl.scrollHeight - docEl.clientHeight;
  if (max <= 0) {
    scrollProgress.value = 0;
    return;
  }
  scrollProgress.value = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
}

onMounted(() => {
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateScroll);
});

const relativePath = computed(() => page.value.relativePath || '');
const isAllLabsPage = computed(() => relativePath.value === 'labs/index.md');
const isFlashcardPage = computed(() =>
  relativePath.value.endsWith('22-bank-flashcard-active-recall.md')
);
</script>

<template>
  <Layout>
    <template #layout-top>
      <div class="atlas-progress-track" aria-hidden="true">
        <div class="atlas-progress-bar" :style="{ width: `${scrollProgress}%` }" />
      </div>
    </template>

    <template #doc-before>
      <div v-if="frontmatter.chapter" class="atlas-chapter-meta">
        <span class="atlas-badge">
          <BookOpen :size="13" />
          <span>{{ frontmatter.part || 'Atlas Kosmos' }} · {{ frontmatter.chapter }}</span>
        </span>
        <span v-if="frontmatter.level" class="atlas-badge atlas-badge-gold">
          <Layers :size="13" />
          <span>Tingkat: {{ frontmatter.level }}</span>
        </span>
        <span v-if="frontmatter.readingTime" style="display: inline-flex; align-items: center; gap: 0.3rem;">
          <Clock :size="13" />
          <span>{{ frontmatter.readingTime }}</span>
        </span>
        <span v-if="frontmatter.prerequisites" style="display: inline-flex; align-items: center; gap: 0.3rem;">
          <Compass :size="13" />
          <span>Prasyarat: {{ frontmatter.prerequisites }}</span>
        </span>
      </div>
    </template>

    <template #doc-after>
      <KeplerOrbitLab
        v-if="relativePath.endsWith('05-mekanika-orbit-kepler-newton.md') || isAllLabsPage"
      />
      <BlackbodySpectrumLab
        v-if="relativePath.endsWith('07-sifat-cahaya-dan-benda-hitam.md') || isAllLabsPage"
      />
      <ExoplanetTransitLab
        v-if="relativePath.endsWith('13-eksoplanet-dan-astrobiologi.md') || isAllLabsPage"
      />
      <HRDiagramLab
        v-if="relativePath.endsWith('14-klasifikasi-bintang-dan-diagram-hr.md') || isAllLabsPage"
      />
      <RotationCurveLab
        v-if="relativePath.endsWith('18-medium-antarbintang-dan-bima-sakti.md') || isAllLabsPage"
      />
      <CosmologyExpansionLab
        v-if="relativePath.endsWith('20-kosmologi-relativistik-dan-big-bang.md') || isAllLabsPage"
      />
      <ActiveRecallDeck v-if="isFlashcardPage" />
    </template>
  </Layout>
</template>
