<script setup lang="ts">
import { computed, ref } from 'vue';
import { CheckCircle2, RotateCcw, Eye, ArrowRight } from 'lucide-vue-next';

interface Flashcard {
  id: string;
  part: string;
  prompt: string;
  answer: string;
  whyItMatters: string;
}

const cards: Flashcard[] = [
  {
    id: 'ar-1',
    part: 'Bagian I · Langit & Orbit',
    prompt: 'Mengapa lintang pengamat di Bumi selalu sama dengan ketinggian (altitude) Kutub Langit Utara/Selatan?',
    answer: 'Karena sumbu rotasi Bumi menunjuk ke kutub langit, sedangkan garis horizon pengamat menyinggung permukaan bola Bumi di titik lintang φ. Secara geometri sudut antara ekuator Bumi dan normal lokal sama dengan sudut antara kutub langit dan horizon.',
    whyItMatters: 'Memungkinkan navigasi astronomis tanpa GPS dan menentukan bintang sirkumpolar di suatu lokasi.'
  },
  {
    id: 'ar-2',
    part: 'Bagian I · Langit & Orbit',
    prompt: 'Apa miskonsepsi paling umum tentang penyebab terjadinya empat musim di Bumi, dan apa penyebab sebenarnya?',
    answer: 'Miskonsepsi: Bumi lebih dekat ke Matahari saat musim panas. Kenyataannya perihelion terjadi awal Januari. Penyebab sebenarnya adalah kemiringan sumbu rotasi Bumi 23.4° yang mengubah sudut datang sinar Matahari (fluks per satuan luas) dan lama siang hari.',
    whyItMatters: 'Menjelaskan mengapa belahan utara dan selatan mengalami musim berlawanan secara bersamaan.'
  },
  {
    id: 'ar-3',
    part: 'Bagian I · Langit & Orbit',
    prompt: 'Dalam Hukum III Kepler versi Newton, besaran apa yang sebenarnya dapat diukur dari orbit satelit atau planet?',
    answer: 'Jumlah massa kedua benda (M₁ + M₂) melalui P² = 4π² a³ / [G(M₁ + M₂)]. Untuk planet mengelilingi bintang jauh lebih masif, kita bisa menimbang massa bintang induknya.',
    whyItMatters: 'Hampir semua penentuan massa bintang biner, planet, dan lubang hitam supermasif Sgr A* berasal dari hukum ini.'
  },
  {
    id: 'ar-4',
    part: 'Bagian II · Cahaya & Teleskop',
    prompt: 'Mengapa bintang tipe O berwarna biru sementara tipe M berwarna merah, padahal keduanya memancarkan seluruh panjang gelombang?',
    answer: 'Berdasarkan Hukum Pergeseran Wien (λ_max = b / T), suhu tinggi menggeser puncak kurva Planck ke panjang gelombang pendek (biru/UV), sedangkan suhu rendah menggesernya ke merah/IR. Mata menangkap perbandingan rasio fluks biru vs merah.',
    whyItMatters: 'Suhu permukaan bintang bisa diukur langsung lewat warna (indeks B–V) tanpa harus mengunjungi bintang.'
  },
  {
    id: 'ar-5',
    part: 'Bagian II · Cahaya & Teleskop',
    prompt: 'Jika jarak sebuah bintang digandakan menjadi 2 kali lebih jauh tanpa debu antarbintang, bagaimana fluks dan magnitudo tampaknya berubah?',
    answer: 'Fluks berkurang menjadi 1/4 kali semula (hukum kuadrat terbalik), dan magnitudo tampak bertambah +1.51 mag (ingat: magnitudo lebih besar berarti lebih redup).',
    whyItMatters: 'Dasar penentuan jarak standar melalui modulus jarak m − M = 5 log₁₀(d/10 pc).'
  },
  {
    id: 'ar-6',
    part: 'Bagian IV · Bintang',
    prompt: 'Mengapa bintang bermassa 10 kali Matahari justru hidup jauh lebih singkat dibanding Matahari, bukan 10 kali lebih lama?',
    answer: 'Meski bahan bakar hidrogennya 10× lebih banyak, luminositas bintang deret utama meningkat tajam sebanding ~M^3.5. Laju pembakaran ribuan kali lebih cepat, sehingga waktu hidup τ ∝ M/L ∝ M^-2.5 jauh lebih singkat.',
    whyItMatters: 'Menjelaskan mengapa gugus bintang muda masih punya bintang biru tipe O/B, sementara gugus tua hanya menyisakan bintang bermassa rendah.'
  },
  {
    id: 'ar-7',
    part: 'Bagian IV · Bintang',
    prompt: 'Gaya apa yang menahan katai putih agar tidak runtuh oleh gravitasinya sendiri, dan kapan batas ini jebol?',
    answer: 'Tekanan degenerasi elektron (efek mekanika kuantum prinsip larangan Pauli, bukan tekanan panas!). Batas ini runtuh ketika massa melebihi Batas Chandrasekhar (~1.44 M☉), memicu supernova Tipe Ia atau keruntuhan menjadi bintang neutron.',
    whyItMatters: 'Supernova Tipe Ia punya kecerlangan puncak seragam sehingga menjadi lilin standar pengukur jarak kosmik.'
  },
  {
    id: 'ar-8',
    part: 'Bagian V · Galaksi & Kosmologi',
    prompt: 'Bagaimana kurva rotasi galaksi spiral membuktikan keberadaan materi gelap?',
    answer: 'Di luar cakram bercahaya galaksi, hukum Kepler memprediksi kecepatan orbit v ∝ r^(-1/2) menurun. Pengamatan radio HI 21 cm menunjukkan v tetap datar jauh di luar cakram optik, menandakan massa total terus bertambah M(r) ∝ r dari halo materi tak kasatmata.',
    whyItMatters: 'Sekitar ~85% materi di alam semesta adalah materi gelap non-baryonik.'
  },
  {
    id: 'ar-9',
    part: 'Bagian V · Galaksi & Kosmologi',
    prompt: 'Apa perbedaan paling fundamental antara pergeseran merah Doppler dan pergeseran merah kosmologis?',
    answer: 'Pergeseran Doppler berasal dari gerak objek melewati ruang lokal, sedangkan pergeseran merah kosmologis (1 + z = a₀/a) terjadi karena metrik ruang itu sendiri mengembang selama foton dalam perjalanan dari galaksi jauh ke Bumi.',
    whyItMatters: 'Mencegah paradoks saat membahas galaksi ber-redshift z > 1 yang kecepatan resesinya tampak melebihi c.'
  }
];

const selectedPart = ref<string>('Semua');
const currentIdx = ref(0);
const revealed = ref(false);
const masteredIds = ref<string[]>([]);

const parts = computed(() => ['Semua', ...new Set(cards.map((c) => c.part))]);

const activeDeck = computed(() => {
  if (selectedPart.value === 'Semua') return cards;
  return cards.filter((c) => c.part === selectedPart.value);
});

const currentCard = computed(() => activeDeck.value[currentIdx.value % activeDeck.value.length]);

function selectPart(p: string) {
  selectedPart.value = p;
  currentIdx.value = 0;
  revealed.value = false;
}

function nextCard(markMastered: boolean) {
  const id = currentCard.value.id;
  if (markMastered && !masteredIds.value.includes(id)) {
    masteredIds.value = [...masteredIds.value, id];
  } else if (!markMastered) {
    masteredIds.value = masteredIds.value.filter((item) => item !== id);
  }
  revealed.value = false;
  currentIdx.value = (currentIdx.value + 1) % activeDeck.value.length;
}

function resetProgress() {
  masteredIds.value = [];
  currentIdx.value = 0;
  revealed.value = false;
}
</script>

<template>
  <section class="atlas-lab-shell" aria-label="Dek Latihan Active Recall Interaktif">
    <div class="atlas-lab-header">
      <div>
        <div class="atlas-lab-kicker">Lampiran A · Latihan Active Recall</div>
        <h3 class="atlas-lab-title">Dek Uji Ingatan &amp; Teknik Feynman ({{ masteredIds.length }}/{{ cards.length }} Dikuasai)</h3>
      </div>
      <button type="button" class="atlas-btn" @click="resetProgress">
        <RotateCcw :size="15" />
        <span>Ulang Semua</span>
      </button>
    </div>

    <div style="display: flex; gap: 0.45rem; flex-wrap: wrap; margin-bottom: 1rem;">
      <button
        v-for="p in parts"
        :key="p"
        type="button"
        class="atlas-btn"
        :class="{ 'atlas-btn-primary': selectedPart === p }"
        @click="selectPart(p)"
      >
        {{ p }}
      </button>
    </div>

    <div
      style="padding: 1.25rem; border-radius: 12px; border: 1px solid var(--atlas-border); background: var(--vp-c-bg);"
    >
      <div style="display: flex; justify-content: space-between; font-size: 0.8rem; color: var(--vp-c-text-3); margin-bottom: 0.5rem;">
        <span>{{ currentCard.part }}</span>
        <span>Kartu {{ (currentIdx % activeDeck.length) + 1 }} / {{ activeDeck.length }}</span>
      </div>

      <p style="font-size: 1.1rem; font-weight: 600; color: var(--vp-c-text-1); margin: 0.4rem 0 1rem;">
        {{ currentCard.prompt }}
      </p>

      <div v-if="!revealed">
        <p style="font-size: 0.88rem; color: var(--vp-c-text-2); margin-bottom: 0.85rem;">
          Cobalah menjawab lantang atau menuliskan inti jawabannya terlebih dahulu sebelum membuka kartu.
        </p>
        <button type="button" class="atlas-btn atlas-btn-primary" @click="revealed = true">
          <Eye :size="15" />
          <span>Buka Jawaban &amp; Penjelasan</span>
        </button>
      </div>

      <div v-else style="border-top: 1px dashed var(--atlas-border); padding-top: 0.9rem;">
        <p style="margin: 0 0 0.6rem; color: var(--vp-c-text-1);">
          <strong>Inti Jawaban:</strong> {{ currentCard.answer }}
        </p>
        <p style="margin: 0 0 1rem; font-size: 0.9rem; color: var(--vp-c-text-2);">
          <strong>Mengapa Penting:</strong> {{ currentCard.whyItMatters }}
        </p>
        <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
          <button type="button" class="atlas-btn atlas-btn-primary" @click="nextCard(true)">
            <CheckCircle2 :size="15" />
            <span>Sudah Paham · Kartu Berikutnya</span>
          </button>
          <button type="button" class="atlas-btn" @click="nextCard(false)">
            <ArrowRight :size="15" />
            <span>Tandai Perlu Ulang</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
