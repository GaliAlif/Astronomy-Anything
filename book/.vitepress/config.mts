import { defineConfig } from 'vitepress';
import { katex } from '@mdit/plugin-katex';

export default defineConfig({
  lang: 'id-ID',
  title: 'Atlas Kosmos',
  description: 'Buku teks interaktif astronomi dan astrofisika dari dasar hingga lanjut, disusun dengan pendekatan first-principles dan sains pembelajaran.',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['meta', { name: 'theme-color', content: '#0f4c81' }],
    ['meta', { name: 'author', content: 'Atlas Kosmos' }]
  ],

  markdown: {
    config: (md) => {
      md.use(katex, {
        delimiters: 'dollars',
        mathFence: true
      });
    }
  },

  themeConfig: {
    siteTitle: 'Atlas Kosmos',
    outline: {
      level: [2, 3],
      label: 'Di Bab Ini'
    },
    docFooter: {
      prev: 'Bab Sebelumnya',
      next: 'Bab Berikutnya'
    },
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Mode Kertas Terang',
    darkModeSwitchTitle: 'Mode Observatorium Gelap',
    sidebarMenuLabel: 'Daftar Bab',
    returnToTopLabel: 'Kembali ke Atas',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Cari materi',
            buttonAriaLabel: 'Cari materi astronomi'
          },
          modal: {
            noResultsText: 'Tidak ada hasil untuk',
            resetButtonTitle: 'Reset pencarian',
            footer: {
              selectText: 'pilih',
              navigateText: 'navigasi',
              closeText: 'tutup'
            }
          }
        }
      }
    },

    nav: [
      { text: 'Sampul', link: '/' },
      { text: 'Daftar Isi', link: '/daftar-isi' },
      { text: 'Mulai Bab 0', link: '/00-pendahuluan/01-cara-belajar-astronomi' },
      { text: 'Lab Simulasi', link: '/labs/' },
      { text: 'Bank Flashcard', link: '/06-lampiran-dan-referensi/22-bank-flashcard-active-recall' },
      { text: 'Konstanta & Rumus', link: '/06-lampiran-dan-referensi/23-konstanta-rumus-dan-glosarium' }
    ],

    sidebar: [
      {
        text: 'Navigasi Buku',
        items: [
          { text: 'Sampul & Peta Jalan', link: '/' },
          { text: 'Daftar Isi Lengkap', link: '/daftar-isi' },
          { text: 'Laboratorium Interaktif', link: '/labs/' }
        ]
      },
      {
        text: 'Pendahuluan',
        collapsed: false,
        items: [
          { text: 'Bab 0 · Cara Belajar Astronomi yang Efektif', link: '/00-pendahuluan/01-cara-belajar-astronomi' },
          { text: 'Bab 1 · Peta & Skala Alam Semesta', link: '/00-pendahuluan/02-peta-skala-alam-semesta' }
        ]
      },
      {
        text: 'Bagian I · Langit, Waktu & Mekanika Orbit',
        collapsed: false,
        items: [
          { text: 'Bab 2 · Bola Langit & Tata Koordinat', link: '/01-fondasi-langit-dan-orbit/03-bola-langit-dan-koordinat' },
          { text: 'Bab 3 · Waktu, Kalender & Gerhana', link: '/01-fondasi-langit-dan-orbit/04-waktu-kalender-dan-gerhana' },
          { text: 'Bab 4 · Hukum Kepler & Gravitasi Newton', link: '/01-fondasi-langit-dan-orbit/05-mekanika-orbit-kepler-newton' },
          { text: 'Bab 5 · Pasang Surut & Dinamika Lanjut', link: '/01-fondasi-langit-dan-orbit/06-pasang-surut-dan-dinamika-lanjut' }
        ]
      },
      {
        text: 'Bagian II · Cahaya, Spektrum & Teleskop',
        collapsed: false,
        items: [
          { text: 'Bab 6 · Cahaya & Radiasi Benda Hitam', link: '/02-cahaya-spektroskopi-dan-teleskop/07-sifat-cahaya-dan-benda-hitam' },
          { text: 'Bab 7 · Magnitudo, Warna & Paralaks', link: '/02-cahaya-spektroskopi-dan-teleskop/08-magnitudo-warna-dan-jarak' },
          { text: 'Bab 8 · Spektroskopi & Efek Doppler', link: '/02-cahaya-spektroskopi-dan-teleskop/09-spektroskopi-dan-efek-doppler' },
          { text: 'Bab 9 · Teleskop & Astronomi Multi-Messenger', link: '/02-cahaya-spektroskopi-dan-teleskop/10-optika-teleskop-dan-multi-messenger' }
        ]
      },
      {
        text: 'Bagian III · Tata Surya & Eksoplanet',
        collapsed: false,
        items: [
          { text: 'Bab 10 · Arsitektur & Planet Tata Surya', link: '/03-tata-surya-dan-eksoplanet/11-arsitektur-tata-surya' },
          { text: 'Bab 11 · Benda Kecil & Asal-Usul Tata Surya', link: '/03-tata-surya-dan-eksoplanet/12-benda-kecil-dan-asal-tata-surya' },
          { text: 'Bab 12 · Eksoplanet & Astrobiologi', link: '/03-tata-surya-dan-eksoplanet/13-eksoplanet-dan-astrobiologi' }
        ]
      },
      {
        text: 'Bagian IV · Bintang & Astrofisika Nuklir',
        collapsed: false,
        items: [
          { text: 'Bab 13 · Klasifikasi Bintang & Diagram H-R', link: '/04-bintang-dan-astrofisika-nuklir/14-klasifikasi-bintang-dan-diagram-hr' },
          { text: 'Bab 14 · Struktur Internal & Fusi Bintang', link: '/04-bintang-dan-astrofisika-nuklir/15-struktur-internal-dan-fusi-bintang' },
          { text: 'Bab 15 · Kelahiran & Evolusi Bintang', link: '/04-bintang-dan-astrofisika-nuklir/16-kelahiran-dan-evolusi-bintang' },
          { text: 'Bab 16 · Kematian Bintang & Objek Kompak', link: '/04-bintang-dan-astrofisika-nuklir/17-kematian-bintang-dan-objek-kompak' }
        ]
      },
      {
        text: 'Bagian V · Galaksi & Kosmologi',
        collapsed: false,
        items: [
          { text: 'Bab 17 · Medium Antarbintang & Bima Sakti', link: '/05-galaksi-dan-kosmologi/18-medium-antarbintang-dan-bima-sakti' },
          { text: 'Bab 18 · Galaksi, AGN & Tangga Jarak Kosmik', link: '/05-galaksi-dan-kosmologi/19-galaksi-dan-inti-galaksi-aktif' },
          { text: 'Bab 19 · Kosmologi Relativistik & Big Bang', link: '/05-galaksi-dan-kosmologi/20-kosmologi-relativistik-dan-big-bang' },
          { text: 'Bab 20 · Energi Gelap, Inflasi & Frontier', link: '/05-galaksi-dan-kosmologi/21-energi-gelap-inflasi-dan-frontier' }
        ]
      },
      {
        text: 'Lampiran & Referensi',
        collapsed: false,
        items: [
          { text: 'Lampiran A · Bank Active Recall & Flashcard', link: '/06-lampiran-dan-referensi/22-bank-flashcard-active-recall' },
          { text: 'Lampiran B · Konstanta, Rumus & Glosarium', link: '/06-lampiran-dan-referensi/23-konstanta-rumus-dan-glosarium' },
          { text: 'Lampiran C · Panduan Observasi & Proyek', link: '/06-lampiran-dan-referensi/24-panduan-observasi-langit-dan-proyek' }
        ]
      }
    ],

    footer: {
      message: 'Atlas Kosmos — Buku Teks Terbuka Astronomi & Astrofisika',
      copyright: 'Disusun dari dasar hingga lanjut dengan pendekatan first-principles & sains pembelajaran.'
    }
  }
});
