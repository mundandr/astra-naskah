// ISOLATED PLUGIN: Icon & Art Studio (Cute Animated 2D Vector Icons + Tight Analytic Diagrams + Google Flow Card Back)
// Imports ZERO other plugins. Strictly zero religious symbols across all icons and artwork.

export const PLUGIN_META = Object.freeze({
  id: 'icon-art-studio',
  title: 'Icon & Art Studio (2D Animasi + Diagram + Google Flow)',
  subtitle: '6 Ikon 2D Vektor Imut Bergerak + 8 Diagram Ramping SVG + Galeri Karya Google Flow',
});

export const GOOGLE_FLOW_ART_STOCK = Object.freeze({
  'topic-2d-profil': { id: 'topic-2d-profil', label: 'Ilustrasi 2D Profil & Watak', category: 'Topik 2D', file: './assets/art/topic-2d-profil.jpg', fallback: './assets/art/art-topic-profil.jpg', ratio: '1:1' },
  'topic-2d-jodoh': { id: 'topic-2d-jodoh', label: 'Ilustrasi 2D Cek Jodoh', category: 'Topik 2D', file: './assets/art/topic-2d-jodoh.jpg', fallback: './assets/art/art-topic-jodoh.jpg', ratio: '1:1' },
  'topic-2d-rezeki': { id: 'topic-2d-rezeki', label: 'Ilustrasi 2D Rezeki & Karier', category: 'Topik 2D', file: './assets/art/topic-2d-rezeki.jpg', fallback: './assets/art/art-topic-rezeki.jpg', ratio: '1:1' },
  'topic-2d-hari-baik': { id: 'topic-2d-hari-baik', label: 'Ilustrasi 2D Hari Baik', category: 'Topik 2D', file: './assets/art/topic-2d-hari-baik.jpg', fallback: './assets/art/art-topic-haribaik.jpg', ratio: '1:1' },
  'topic-2d-tanya-cepat': { id: 'topic-2d-tanya-cepat', label: 'Ilustrasi 2D Tanya Cepat', category: 'Topik 2D', file: './assets/art/topic-2d-tanya-cepat.jpg', fallback: './assets/art/art-topic-tanyacepat.jpg', ratio: '1:1' },
  'topic-2d-langit-nyata': { id: 'topic-2d-langit-nyata', label: 'Ilustrasi 2D Langit Nyata', category: 'Topik 2D', file: './assets/art/topic-2d-langit-nyata.jpg', fallback: './assets/art/art-topic-langitnyata.jpg', ratio: '1:1' },
  'topic-2d-nama-anak': { id: 'topic-2d-nama-anak', label: 'Ilustrasi 2D Nama Anak', category: 'Topik 2D', file: './assets/art/topic-2d-nama-anak.jpg', fallback: './assets/art/art-topic-profil.jpg', ratio: '1:1' },
  'topic-2d-main-kuis': { id: 'topic-2d-main-kuis', label: 'Ilustrasi 2D Kuis Khasanah', category: 'Topik 2D', file: './assets/art/topic-2d-main-kuis.jpg', fallback: './assets/art/art-topic-tanyacepat.jpg', ratio: '1:1' },
  'topic-2d-manazil-bulan': { id: 'topic-2d-manazil-bulan', label: 'Ilustrasi 2D Manazil Bulan 28', category: 'Topik 2D', file: './assets/art/topic-2d-langit-nyata.jpg', fallback: './assets/art/art-topic-langitnyata.jpg', ratio: '1:1' },
  'card-back-ornate': {
    id: 'card-back-ornate',
    label: 'Latar Sisi Belakang Kartu (Guilloché)',
    category: 'Kartu',
    file: './assets/art/art-card-back-ornate.jpg',
    ratio: '16:9',
  },
  'kitab-bintang12': {
    id: 'kitab-bintang12',
    label: 'Arsip Emblem Bintang Dua Belas',
    category: 'Arsip',
    file: './assets/art/art-kitab-bintang12.jpg',
    ratio: '1:1',
  },
  'kitab-tajulmuluk': {
    id: 'kitab-tajulmuluk',
    label: 'Arsip Emblem Tajul Muluk',
    category: 'Arsip',
    file: './assets/art/art-kitab-tajulmuluk.jpg',
    ratio: '1:1',
  },
  'kitab-betaljemur': {
    id: 'kitab-betaljemur',
    label: 'Arsip Emblem Betaljemur',
    category: 'Arsip',
    file: './assets/art/art-kitab-betaljemur.jpg',
    ratio: '1:1',
  },
});

/**
 * Animated 2D Corner Illustration Showcase for the Top-Right of Step 2 Form Header!
 * - Mode Gelap: rich midnight cosmic 2D Google Flow artwork.
 * - Mode Putih: seamlessly adapts into a bright, airy pastel daylight 2D vector illustration
 *   so there is NEVER a harsh pitch-black square contrasting against a white card!
 */
const LIGHT_CORNER_2D_ART = Object.freeze({
  profil: `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-profil" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-profil)"/>
    <circle cx="42" cy="42" r="28" fill="none" stroke="#93c5fd" stroke-width="1.3" stroke-dasharray="3 3"/>
    <g class="anim-float">
      <polygon points="42,16 53,42 42,68 31,42" fill="#ffffff" stroke="#2563eb" stroke-width="1.8" stroke-linejoin="round"/>
      <polygon points="42,23 49,42 42,61 35,42" fill="#bae6fd" opacity="0.85"/>
      <circle cx="42" cy="42" r="5" fill="#38bdf8" stroke="#1d4ed8" stroke-width="1.6"/>
    </g>
    <path class="anim-twinkle" d="M64 17l1.6 3.8 3.8 1.6-3.8 1.6-1.6 3.8-1.6-3.8-3.8-1.6 3.8-1.6Z" fill="#0284c7"/>
    <circle class="anim-twinkle-delay" cx="20" cy="64" r="2.4" fill="#60a5fa"/>
  </svg>`,
  jodoh: `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-jodoh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe4e6"/><stop offset="100%" stop-color="#fce7f3"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-jodoh)"/>
    <circle cx="42" cy="42" r="28" fill="none" stroke="#fda4af" stroke-width="1.3" stroke-dasharray="3 3"/>
    <g class="anim-heartbeat" style="transform-origin:42px 42px">
      <path d="M36 58c-11-7.4-17.5-13.8-17.5-21.5 0-5.4 4.1-9.5 9.3-9.5 3.4 0 6.3 1.8 8.2 4.4 1.8-2.6 4.8-4.4 8.2-4.4 5.2 0 9.3 4.1 9.3 9.5 0 7.7-6.5 14.1-17.5 21.5Z" fill="#fda4af" stroke="#e11d48" stroke-width="2" stroke-linejoin="round"/>
      <path d="M53 53c-6.4-4.5-10.2-8.4-10.2-13.2 0-3.3 2.5-5.8 5.7-5.8 2 0 3.8 1.1 4.5 2.7.9-1.6 2.6-2.7 4.7-2.7 3.1 0 5.7 2.5 5.7 5.8 0 4.8-3.8 8.7-10.4 13.2Z" fill="#fef08a" stroke="#d97706" stroke-width="1.8" stroke-linejoin="round"/>
    </g>
    <path class="anim-twinkle" d="M64 16l1.4 3.4 3.4 1.4-3.4 1.4-1.4 3.4-1.4-3.4-3.4-1.4 3.4-1.4Z" fill="#f43f5e"/>
  </svg>`,
  rezeki: `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-rezeki" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#dcfce7"/><stop offset="100%" stop-color="#d1fae5"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-rezeki)"/>
    <circle cx="42" cy="42" r="28" fill="none" stroke="#6ee7b7" stroke-width="1.3" stroke-dasharray="3 3"/>
    <g class="anim-sway" style="transform-origin:42px 54px">
      <path d="M42 54V29" stroke="#059669" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M42 38c-1.5-10-10-14.5-18-13 0 8.5 5.5 16 18 13Z" fill="#6ee7b7" stroke="#047857" stroke-width="1.9" stroke-linejoin="round"/>
      <path d="M42 35c1.8-9.5 9.8-14 17.5-12.5 0 8.2-5 15.2-17.5 12.5Z" fill="#34d399" stroke="#047857" stroke-width="1.9" stroke-linejoin="round"/>
    </g>
    <path d="M29 54h26l-3.6 12a3 3 0 0 1-2.8 2.2H35.4a3 3 0 0 1-2.8-2.2L29 54Z" fill="#fde68a" stroke="#b45309" stroke-width="1.9" stroke-linejoin="round"/>
    <circle class="anim-twinkle" cx="42" cy="18" r="3" fill="#f59e0b"/>
  </svg>`,
  'hari-baik': `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-hb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef3c7"/><stop offset="100%" stop-color="#e0f2fe"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-hb)"/>
    <g class="anim-sun-spin" style="transform-origin:42px 37px">
      <path d="M42 13v5M42 56v5M18 37h5M61 37h5M25 20l3.6 3.6M55.4 50.4l3.6 3.6M59 20l-3.6 3.6M28.6 50.4L25 54" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <circle cx="42" cy="37" r="12.5" fill="#fde68a" stroke="#d97706" stroke-width="2.1"/>
    <path d="M16 57q6.5-4 13 0t13 0 13 0 13 0" fill="none" stroke="#0284c7" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M21 65q5.5-3.2 10.5 0t10.5 0 10.5 0 10.5 0" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  'tanya-cepat': `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-tc" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3e8ff"/><stop offset="100%" stop-color="#ede9fe"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-tc)"/>
    <rect x="17" y="22" width="27" height="38" rx="6" transform="rotate(-11 30 41)" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>
    <g class="anim-wiggle" style="transform-origin:48px 40px">
      <rect x="35" y="20" width="30" height="40" rx="6.5" transform="rotate(8 50 40)" fill="#ffffff" stroke="#9333ea" stroke-width="2.1"/>
      <path d="M50 32l2.4 5.6 5.6 2.4-5.6 2.4-2.4 5.6-2.4-5.6-5.6-2.4 5.6-2.4Z" fill="#a855f7"/>
    </g>
    <circle class="anim-twinkle" cx="20" cy="18" r="2.6" fill="#9333ea"/>
  </svg>`,
  'langit-nyata': `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-ln" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffedd5"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-ln)"/>
    <circle cx="42" cy="42" r="15.5" fill="#fdba74" stroke="#ea580c" stroke-width="2.1"/>
    <ellipse cx="42" cy="42" rx="30" ry="10" transform="rotate(-22 42 42)" fill="none" stroke="#0891b2" stroke-width="2.4"/>
    <g class="anim-orbit" style="transform-origin:42px 42px">
      <circle cx="65" cy="24" r="4.8" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
    </g>
    <circle class="anim-twinkle" cx="19" cy="21" r="2.3" fill="#ea580c"/>
    <circle class="anim-twinkle-delay" cx="64" cy="64" r="2" fill="#0d9488"/>
  </svg>`,
  'nama-anak': `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-na" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ecfccb"/><stop offset="100%" stop-color="#dcfce7"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-na)"/>
    <g class="anim-float">
      <path d="M21 47c4 13.5 18.5 20.5 33 15.5 5.4-1.9 9.8-5.4 12.2-9.8-6.4 2.5-14.2 2.2-21.2-1.4-7.6-3.9-12.8-10.5-14.6-18-5.8 2.9-10.4 8-9.4 13.7Z" fill="#bef264" stroke="#4d7c0f" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M51 19l2.6 6.4 6.4 2.6-6.4 2.6-2.6 6.4-2.6-6.4-6.4-2.6 6.4-2.6Z" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5" stroke-linejoin="round"/>
    </g>
    <circle class="anim-twinkle" cx="22" cy="22" r="2.4" fill="#65a30d"/>
  </svg>`,
  'main-kuis': `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fce7f3"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-mk)"/>
    <g class="anim-wiggle" style="transform-origin:42px 42px">
      <path d="M28 21h28v15a14 14 0 0 1-28 0V21Z" fill="#fde68a" stroke="#d97706" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M28 25h-7a5 5 0 0 0 5 10h2.5M56 25h7a5 5 0 0 1-5 10h-2.5" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M42 50v9M31 61h22" stroke="#b45309" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M42 26l2.1 4.4 4.8.7-3.5 3.4.8 4.8-4.2-2.3-4.2 2.3.8-4.8-3.5-3.4 4.8-.7Z" fill="#ec4899"/>
    </g>
    <circle class="anim-twinkle" cx="19" cy="18" r="2.2" fill="#ec4899"/>
    <circle class="anim-twinkle-delay" cx="66" cy="18" r="2.2" fill="#0ea5e9"/>
  </svg>`,
  'manazil-bulan': `<svg viewBox="0 0 84 84" class="topic-corner-light-svg" aria-hidden="true">
    <defs><linearGradient id="lbg-mz" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cffafe"/><stop offset="100%" stop-color="#fef3c7"/></linearGradient></defs>
    <rect width="84" height="84" rx="15" fill="url(#lbg-mz)"/>
    <circle cx="42" cy="42" r="28" fill="none" stroke="#0891b2" stroke-width="1.4" stroke-dasharray="3 3"/>
    <circle cx="42" cy="42" r="19" fill="none" stroke="#d97706" stroke-width="1.3" opacity="0.72"/>
    <g class="anim-float">
      <circle cx="38" cy="42" r="13.5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
      <circle cx="45" cy="39" r="11" fill="#cffafe"/>
    </g>
    <path class="anim-twinkle" d="M59 20l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8Z" fill="#0e7490"/>
    <circle class="anim-twinkle-delay" cx="62" cy="54" r="2.4" fill="#d97706"/>
    <circle class="anim-twinkle" cx="22" cy="24" r="2.1" fill="#06b6d4"/>
  </svg>`,
});

export function renderTopicCorner2DShowcase(topicId = 'profil') {
  const key = `topic-2d-${topicId}`;
  const item = GOOGLE_FLOW_ART_STOCK[key] || GOOGLE_FLOW_ART_STOCK['topic-2d-profil'];
  const lightSvg = LIGHT_CORNER_2D_ART[topicId] || LIGHT_CORNER_2D_ART.profil;
  return `<div class="topic-corner-showcase" aria-hidden="true">
    <div class="topic-corner-ring"></div>
    <img src="${item.file}" onerror="this.onerror=null;this.src='${item.fallback || './assets/art/art-topic-profil.jpg'}'" alt="" class="topic-corner-img topic-corner-dark" loading="lazy" />
    <div class="topic-corner-light">${lightSvg}</div>
    <svg class="topic-corner-sparks" viewBox="0 0 88 88">
      <path class="anim-twinkle spark-star" d="M74 10l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8Z" />
      <circle class="anim-twinkle-delay spark-dot-a" cx="12" cy="72" r="2.2" />
      <circle class="anim-twinkle spark-dot-b" cx="76" cy="74" r="1.7" />
    </svg>
  </div>`;
}

export function listGoogleFlowArtStock() {
  return Object.values(GOOGLE_FLOW_ART_STOCK);
}

// =========================================================================
// 1,200+ SEAMLESS 2D HERO CORNER ARTWORK STOCK (12 SCENES × 10 SKY × 10 FLORA)
// Zero text, zero religious symbols, seamlessly blended into BOTH Light & Dark cards!
// =========================================================================
export const HERO_SCENIC_ART_TOTAL = 12 * 10 * 10; // 1,200 unique 2D vignettes

export function renderHeroSeamless2DArt(seedNum = 0) {
  const n = Math.abs(Number(seedNum) || 0) % HERO_SCENIC_ART_TOTAL;
  const sceneIdx = n % 12;
  const skyIdx = Math.floor(n / 12) % 10;
  const floraIdx = Math.floor(n / 120) % 10;

  const palettes = [
    { a: '#38bdf8', b: '#818cf8', c: '#fde68a', hill1: '#93c5fd', hill2: '#6366f1' },
    { a: '#34d399', b: '#0ea5e9', c: '#fcd34d', hill1: '#6ee7b7', hill2: '#0284c7' },
    { a: '#f472b6', b: '#a78bfa', c: '#fde68a', hill1: '#fbcfe8', hill2: '#8b5cf6' },
    { a: '#fbbf24', b: '#38bdf8', c: '#fda4af', hill1: '#fde68a', hill2: '#0ea5e9' },
    { a: '#2dd4bf', b: '#6366f1', c: '#fef08a', hill1: '#99f6e4', hill2: '#4f46e5' },
    { a: '#c084fc', b: '#38bdf8', c: '#fde68a', hill1: '#ddd6fe', hill2: '#2563eb' },
    { a: '#fb923c', b: '#f472b6', c: '#fef08a', hill1: '#fed7aa', hill2: '#db2777' },
    { a: '#60a5fa', b: '#34d399', c: '#fde68a', hill1: '#bfdbfe', hill2: '#059669' },
    { a: '#818cf8', b: '#2dd4bf', c: '#fcd34d', hill1: '#c7d2fe', hill2: '#0d9488' },
    { a: '#38bdf8', b: '#f472b6', c: '#fef08a', hill1: '#bae6fd', hill2: '#ec4899' },
    { a: '#a78bfa', b: '#fbbf24', c: '#7dd3fc', hill1: '#e9d5ff', hill2: '#d97706' },
    { a: '#10b981', b: '#6366f1', c: '#fde68a', hill1: '#a7f3d0', hill2: '#4338ca' },
  ];
  const p = palettes[sceneIdx];

  // 12 Distinct 2D Horizon/Landscape Compositions (zero text, zero religious motifs)
  const landscapes = [
    `<path d="M90 132 Q165 66 245 104 T415 84 L415 148 L90 148 Z" fill="${p.hill1}" opacity="0.32"/><path d="M135 140 Q235 84 325 112 T420 96 L420 148 L135 148 Z" fill="${p.hill2}" opacity="0.22"/>`,
    `<path d="M85 118 Q170 96 250 116 T415 108 L415 148 L85 148 Z" fill="${p.hill1}" opacity="0.30"/><path d="M120 130 Q210 114 300 128 T420 120" fill="none" stroke="${p.a}" stroke-width="2" opacity="0.48"/><path d="M150 138 Q245 126 335 138 T420 133" fill="none" stroke="${p.b}" stroke-width="1.6" opacity="0.38"/>`,
    `<path d="M110 142 L185 84 L245 122 L315 68 L390 118 L420 98 L420 148 L110 148 Z" fill="${p.hill2}" opacity="0.22"/><path d="M155 144 L235 94 L305 130 L368 82 L420 116 L420 148 Z" fill="${p.hill1}" opacity="0.34"/>`,
    `<ellipse cx="320" cy="134" rx="115" ry="30" fill="${p.hill1}" opacity="0.30"/><ellipse cx="220" cy="140" rx="95" ry="22" fill="${p.hill2}" opacity="0.20"/><path d="M140 122 Q245 104 395 116" fill="none" stroke="${p.c}" stroke-width="1.6" stroke-dasharray="4 4" opacity="0.5"/>`,
    `<path d="M120 136 C175 95 230 95 275 118 C320 140 365 86 420 100 L420 148 L120 148 Z" fill="${p.hill1}" opacity="0.32"/><circle cx="310" cy="108" r="24" fill="${p.b}" opacity="0.14"/>`,
    `<path d="M95 134 Q185 86 270 118 Q345 144 420 88 L420 148 L95 148 Z" fill="${p.hill1}" opacity="0.28"/><path d="M175 145 Q265 105 355 126 T420 114" fill="none" stroke="${p.a}" stroke-width="2.2" opacity="0.44"/>`,
    `<path d="M130 142 Q200 102 278 124 T420 96 L420 148 Z" fill="${p.hill2}" opacity="0.20"/><path d="M180 120 Q235 88 292 108 T402 92" fill="none" stroke="${p.hill1}" stroke-width="6" stroke-linecap="round" opacity="0.32"/>`,
    `<path d="M105 126 Q190 112 275 126 T420 120 L420 148 L105 148 Z" fill="${p.hill1}" opacity="0.30"/><path d="M250 116 L285 78 L322 116 Z" fill="${p.hill2}" opacity="0.22"/><path d="M312 118 L355 68 L402 118 Z" fill="${p.hill2}" opacity="0.26"/>`,
    `<path d="M115 138 Q195 78 285 112 Q348 134 420 82 L420 148 Z" fill="${p.hill1}" opacity="0.30"/><path d="M210 144 Q295 94 420 118 L420 148 Z" fill="${p.hill2}" opacity="0.20"/>`,
    `<circle cx="348" cy="128" r="56" fill="${p.hill1}" opacity="0.26"/><circle cx="268" cy="138" r="42" fill="${p.hill2}" opacity="0.18"/><path d="M135 130 Q260 112 415 126" fill="none" stroke="${p.a}" stroke-width="1.8" opacity="0.4"/>`,
    `<path d="M110 140 C190 108 245 78 330 98 C375 108 400 92 420 86 L420 148 Z" fill="${p.hill1}" opacity="0.32"/><path d="M165 146 C240 124 315 110 420 122 L420 148 Z" fill="${p.hill2}" opacity="0.22"/>`,
    `<path d="M125 134 Q210 92 300 116 T420 92 L420 148 Z" fill="${p.hill1}" opacity="0.28"/><path d="M160 112 Q265 68 388 86" fill="none" stroke="${p.b}" stroke-width="1.4" stroke-dasharray="3 4" opacity="0.46"/>`,
  ];

  // 10 Celestial Sky Motifs (rings, stars, soft rising sun/orb, comet, constellations)
  const skies = [
    `<circle cx="342" cy="46" r="24" fill="${p.c}" opacity="0.42"/><circle cx="342" cy="46" r="36" fill="none" stroke="${p.a}" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.52"/><circle cx="342" cy="46" r="49" fill="none" stroke="${p.b}" stroke-width="1" opacity="0.28"/>`,
    `<g class="anim-float"><circle cx="338" cy="48" r="17" fill="${p.b}" opacity="0.34" stroke="${p.a}" stroke-width="1.6"/><ellipse cx="338" cy="48" rx="34" ry="10" transform="rotate(-18 338 48)" fill="none" stroke="${p.c}" stroke-width="2" opacity="0.72"/></g>`,
    `<polyline points="232,36 276,56 322,30 364,54 396,26" fill="none" stroke="${p.a}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.55"/><circle cx="232" cy="36" r="3" fill="${p.c}"/><circle cx="276" cy="56" r="3.6" fill="${p.a}"/><circle cx="322" cy="30" r="4.2" fill="${p.c}"/><circle cx="364" cy="54" r="3.2" fill="${p.b}"/><circle cx="396" cy="26" r="3.8" fill="${p.c}"/>`,
    `<path d="M210 22 Q305 42 396 18" fill="none" stroke="${p.c}" stroke-width="1.8" opacity="0.55"/><path d="M242 46 Q320 62 404 40" fill="none" stroke="${p.a}" stroke-width="1.4" opacity="0.45"/><circle cx="356" cy="36" r="14" fill="${p.c}" opacity="0.45"/>`,
    `<circle cx="348" cy="46" r="20" fill="${p.c}" opacity="0.40"/><g class="anim-sun-spin" style="transform-origin:348px 46px"><path d="M348 16v7M348 69v7M318 46h7M371 46h7M326 24l5 5M365 63l5 5M370 24l-5 5M331 63l-5 5" stroke="${p.c}" stroke-width="1.8" stroke-linecap="round" opacity="0.72"/></g>`,
    `<circle cx="314" cy="48" r="28" fill="none" stroke="${p.a}" stroke-width="1.3" opacity="0.45"/><circle cx="356" cy="42" r="22" fill="none" stroke="${p.b}" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.52"/><circle cx="336" cy="44" r="8" fill="${p.c}" opacity="0.65"/>`,
    `<path d="M246 72 L372 24" stroke="${p.c}" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/><path d="M276 82 L386 42" stroke="${p.a}" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/><circle cx="372" cy="24" r="4.5" fill="${p.c}"/><circle cx="386" cy="42" r="3" fill="${p.a}"/>`,
    `<circle cx="352" cy="44" r="30" fill="${p.a}" opacity="0.16"/><circle cx="338" cy="46" r="16" fill="${p.c}" opacity="0.44"/><circle cx="294" cy="34" r="3.4" fill="${p.b}" opacity="0.72"/><circle cx="384" cy="26" r="2.8" fill="${p.c}" opacity="0.8"/>`,
    `<path d="M225 58 C275 18 335 18 398 54" fill="none" stroke="${p.a}" stroke-width="2" opacity="0.48"/><path d="M245 72 C290 36 342 36 402 68" fill="none" stroke="${p.b}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.44"/><circle cx="318" cy="28" r="5" fill="${p.c}" opacity="0.85"/>`,
    `<g class="anim-float"><polygon points="348,22 355,40 374,46 355,52 348,70 341,52 322,46 341,40" fill="${p.c}" opacity="0.52"/><circle cx="348" cy="46" r="26" fill="none" stroke="${p.a}" stroke-width="1.2" stroke-dasharray="2 4" opacity="0.52"/></g>`,
  ];

  // 10 Botanical / Sparkling Foreground Flourishes
  const floras = [
    `<path class="anim-twinkle" d="M286 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="${p.c}"/><path class="anim-twinkle-delay" d="M388 70l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6Z" fill="${p.a}"/>`,
    `<path d="M366 138 Q356 106 378 82" fill="none" stroke="${p.b}" stroke-width="2" opacity="0.45"/><path d="M372 104 Q352 98 346 86 Q362 88 372 104Z" fill="${p.a}" opacity="0.44"/><path d="M375 94 Q394 90 402 78 Q384 80 375 94Z" fill="${p.a}" opacity="0.44"/>`,
    `<path d="M236 136 Q268 112 312 126 T398 114" fill="none" stroke="${p.c}" stroke-width="1.8" opacity="0.55"/><circle cx="292" cy="118" r="2.6" fill="${p.c}"/><circle cx="352" cy="120" r="3" fill="${p.a}"/>`,
    `<circle class="anim-twinkle" cx="256" cy="44" r="2.5" fill="${p.a}"/><circle class="anim-twinkle-delay" cx="312" cy="74" r="2.2" fill="${p.c}"/><circle class="anim-twinkle" cx="394" cy="54" r="2.8" fill="${p.b}"/><circle cx="222" cy="78" r="1.9" fill="${p.a}" opacity="0.65"/>`,
    `<path d="M340 144 C346 118 364 102 390 92" fill="none" stroke="${p.a}" stroke-width="1.9" opacity="0.48"/><ellipse cx="362" cy="114" rx="10" ry="4" transform="rotate(-35 362 114)" fill="${p.hill1}" opacity="0.55"/><ellipse cx="380" cy="100" rx="11" ry="4.2" transform="rotate(-22 380 100)" fill="${p.a}" opacity="0.45"/>`,
    `<path d="M274 96 Q314 78 354 94 T412 84" fill="none" stroke="${p.hill1}" stroke-width="4.5" stroke-linecap="round" opacity="0.42"/><path d="M294 110 Q334 94 374 108" fill="none" stroke="${p.c}" stroke-width="2.5" stroke-linecap="round" opacity="0.40"/>`,
    `<g opacity="0.55"><circle cx="382" cy="96" r="12" fill="none" stroke="${p.a}" stroke-width="1.4"/><circle cx="382" cy="96" r="5" fill="${p.c}"/><circle cx="302" cy="86" r="7" fill="none" stroke="${p.b}" stroke-width="1.2"/></g>`,
    `<path d="M322 142 Q334 110 356 88 M336 142 Q352 116 376 100 M352 144 Q370 122 396 112" fill="none" stroke="${p.a}" stroke-width="1.6" stroke-linecap="round" opacity="0.44"/>`,
    `<polygon points="296,68 302,74 296,80 290,74" fill="${p.c}" opacity="0.65"/><polygon points="376,82 381,87 376,92 371,87" fill="${p.a}" opacity="0.65"/><polygon points="256,92 260,96 256,100 252,96" fill="${p.b}" opacity="0.55"/>`,
    `<path d="M242 128 C275 104 320 132 362 104 C382 90 400 94 416 102" fill="none" stroke="${p.b}" stroke-width="2" opacity="0.42"/><path class="anim-twinkle" d="M316 54l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8Z" fill="${p.c}"/>`,
  ];

  return `<div class="hero-seamless-art" aria-hidden="true" title="Karya 2D Latar #${n + 1}/${HERO_SCENIC_ART_TOTAL}">
    <svg viewBox="0 0 420 148" preserveAspectRatio="xMaxYMid slice" class="hero-seamless-svg">
      <defs>
        <radialGradient id="hsGlow${n}" cx="78%" cy="34%" r="58%">
          <stop offset="0%" stop-color="${p.a}" stop-opacity="0.26"/>
          <stop offset="55%" stop-color="${p.b}" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="${p.b}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="148" fill="url(#hsGlow${n})"/>
      ${skies[skyIdx]}
      ${landscapes[sceneIdx]}
      ${floras[floraIdx]}
    </svg>
  </div>`;
}

// =========================================================================
// MUSEUM-GRADE 2D EDITORIAL WATERMARK BACKDROP FOR ACEH PRAJA CARD
// Supports SINGLE Praja OR harmonious DUO composition (e.g. Keubeu + Kleueng blended artistically in full backdrop!)
// Strictly web-only visual polish (zero text, zero religious symbols!)
// =========================================================================
function buildPrajaAnimalArtwork(prajaId = 'keubeu', slot = 'solo') {
  // Coordinates crafted inside a clean 360x220 art canvas per creature!
  const motifs = {
    // Kerbau Aceh (Keubeu): Sculptural majestic Sumatran water buffalo with sweeping crescent horns, arched hump & poised stride!
    keubeu: `
      <g class="praja-motif-keubeu">
        <!-- Soft mountain meadow contour beneath hooves -->
        <path d="M18 198 Q115 178 215 190 T350 186 L350 218 L18 218 Z" fill="currentColor" opacity="0.11"/>
        <!-- Dramatic curved wide buffalo horns (distinctive Acehnese Keubeu!) -->
        <path d="M254 78 C242 48 212 30 188 42 C204 42 224 54 238 74 Z" fill="currentColor" opacity="0.42"/>
        <path d="M278 78 C294 46 326 30 348 44 C330 44 310 58 292 78 Z" fill="currentColor" opacity="0.42"/>
        <path d="M254 78 C240 48 212 32 190 42 M278 78 C294 48 324 32 346 44" fill="none" stroke="currentColor" stroke-width="4.2" stroke-linecap="round" opacity="0.72"/>
        <!-- Sculpted majestic body, muscular withers hump, noble head & tail -->
        <path d="M62 128 C78 96 122 80 166 76 C198 72 228 66 254 78 C268 74 282 78 294 94 C304 106 310 116 302 126 C294 134 278 134 266 126 C258 136 254 148 250 158 L256 196 L242 196 L232 154 C216 154 206 152 198 152 L202 196 L188 196 L180 154 C154 156 132 156 112 152 L116 196 L102 196 L94 152 L84 196 L70 196 L74 148 C62 142 56 136 62 128 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Inner anatomical muscle highlight & ear + flowing tufted tail -->
        <path d="M98 110 C132 92 178 90 222 96 M246 88 C258 84 272 88 282 100" fill="none" stroke="currentColor" stroke-width="1.8" opacity="0.48" stroke-linecap="round"/>
        <path d="M62 126 C42 138 36 158 46 178" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.65"/>
        <ellipse cx="46" cy="182" rx="4.5" ry="7" transform="rotate(-14 46 182)" fill="currentColor" opacity="0.5"/>
        <circle cx="282" cy="100" r="2.6" fill="currentColor" opacity="0.72"/>
      </g>`,

    // Elang Aceh (Kleueng): Majestic wide-winged mountain hawk/eagle soaring gracefully with layered feathers!
    kleueng: `
      <g class="praja-motif-kleueng">
        <!-- Graceful wind current arcs behind wings -->
        <path d="M22 146 Q110 116 210 128 T344 96" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 6" opacity="0.34"/>
        <path d="M44 166 Q135 140 232 146" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.26"/>
        <!-- Wide sweeping eagle wings + sculpted feathered tips + fanned tail -->
        <path d="M24 74 C68 38 128 42 174 78 C184 64 198 58 212 64 C206 72 204 78 210 82 C248 44 302 36 346 68 C318 90 284 108 244 114 C230 116 216 116 206 114 L228 164 C208 172 184 172 164 164 L182 118 C136 118 76 104 24 74 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- Layered primary wing feather strokes -->
        <path d="M48 74 C88 60 132 66 172 90 M68 86 C106 78 142 84 174 98 M324 70 C288 62 248 70 212 92 M302 84 C272 80 240 88 210 100" fill="none" stroke="currentColor" stroke-width="1.7" opacity="0.55" stroke-linecap="round"/>
        <!-- Sharp curved beak & eye -->
        <path d="M210 64 C220 62 226 67 222 73 L210 72 Z" fill="currentColor" opacity="0.58"/>
        <circle cx="204" cy="67" r="2.2" fill="currentColor" opacity="0.78"/>
        <!-- Fanned tail feather ribs -->
        <path d="M194 122 L176 162 M198 122 L196 166 M202 122 L216 162" stroke="currentColor" stroke-width="1.4" opacity="0.45"/>
      </g>`,

    // Burung (Cicém): Graceful soaring Acehnese songbird with delicate scalloped wings
    cicem: `
      <g>
        <path d="M52 142 C108 74 198 46 294 38 C264 76 226 108 174 124 C214 124 256 118 302 104 C264 138 206 158 142 154 C116 168 88 176 58 172 C78 158 76 148 52 142 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M92 120 Q168 80 250 68 M122 136 Q192 114 264 108" fill="none" stroke="currentColor" stroke-width="1.7" opacity="0.52"/>
        <circle cx="256" cy="58" r="3" fill="currentColor" opacity="0.75"/>
      </g>`,

    // Merak: Regal spreading peacock plume fan
    merak: `
      <g>
        <path d="M180 190 L180 56 M180 190 L124 64 M180 190 L236 64 M180 190 L80 98 M180 190 L280 98 M180 190 L52 146 M180 190 L308 146" stroke="currentColor" stroke-width="2" opacity="0.48"/>
        <circle cx="180" cy="48" r="14" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2"/>
        <circle cx="120" cy="58" r="12" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="240" cy="58" r="12" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="76" cy="94" r="11" fill="currentColor" opacity="0.20" stroke="currentColor" stroke-width="1.8"/>
        <circle cx="284" cy="94" r="11" fill="currentColor" opacity="0.20" stroke="currentColor" stroke-width="1.8"/>
        <path d="M180 190 C170 154 174 120 192 104 C202 98 212 102 214 112 C198 118 196 154 200 190 Z" fill="currentColor" opacity="0.38"/>
      </g>`,

    // Ular (Uleu): Flowing sinusoidal ribbon
    uleu: `
      <g>
        <path d="M44 172 C88 106 154 106 186 148 C218 190 278 178 300 114 C316 68 284 36 250 48 C226 58 226 86 250 88" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round" opacity="0.22"/>
        <path d="M44 172 C88 106 154 106 186 148 C218 190 278 178 300 114 C316 68 284 36 250 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="248" cy="50" r="4.5" fill="currentColor" opacity="0.78"/>
      </g>`,

    // Kambing (Kamèng): Agile highland goat with swept horns
    kameng: `
      <g>
        <path d="M242 64 C256 32 284 28 294 48 M232 66 C238 38 262 34 274 52" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M98 136 C120 98 184 92 232 92 L256 62 L286 78 L262 104 L252 152 L116 152 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M124 152 L114 198 M160 152 L156 198 M224 152 L226 198 M248 152 L258 198" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      </g>`,

    // Sungai (Krueng): Flowing Acehnese river meanders
    krueng: `
      <g>
        <path d="M24 186 C104 146 158 168 224 126 C284 86 306 54 352 34" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round" opacity="0.18"/>
        <path d="M24 186 C104 146 158 168 224 126 C284 86 306 54 352 34" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M62 198 C134 162 184 176 246 138 C294 106 318 82 354 66" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="7 6" opacity="0.58"/>
      </g>`,

    // Harimau (Rimung): Prowling Sumatran tiger with bold stripes
    rimung: `
      <g>
        <path d="M68 144 C104 94 182 88 242 98 C268 82 292 90 298 114 C284 142 254 158 220 158 L108 160 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M136 104 L144 142 M168 100 L176 142 M200 102 L208 142 M230 106 L236 140" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" opacity="0.65"/>
        <path d="M116 158 L106 198 M234 158 L244 198 M68 140 C42 150 38 176 58 186" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
      </g>`,

    // Kuda (Guda): Noble prancing Acehnese horse
    guda: `
      <g>
        <path d="M74 146 C104 108 168 98 214 96 L248 52 C264 46 284 58 286 76 L262 96 L246 150 L102 154 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M214 94 C224 72 238 56 248 50 M112 154 L100 198 M142 154 L138 198 M218 150 L226 198 M242 150 L260 194 M74 142 C48 154 44 182 54 196" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
      </g>`,

    buaya: `<path d="M36 142 C104 118 192 114 282 124 L328 140 L280 156 C196 164 110 164 36 142 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.4"/><path d="M96 124 L112 108 L130 122 L148 106 L166 120 L184 106 L202 120" fill="none" stroke="currentColor" stroke-width="2.4"/>`,
    tikoh: `<circle cx="248" cy="86" r="20" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.2"/><path d="M96 154 C114 108 196 96 254 114 L294 136 L252 162 L114 166 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.3"/><path d="M98 154 C54 160 36 132 56 110" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`,
    manok: `<path d="M114 156 C128 104 188 92 232 104 L256 76 C270 72 282 86 276 98 L254 116 C248 144 218 164 176 164 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.3"/><path d="M116 142 C82 114 68 82 96 66 C94 94 108 118 128 134" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`,
    kapai: `<path d="M62 154 L304 154 L274 188 L92 188 Z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="2.4"/><path d="M184 154 L184 42 L276 136 L184 136 Z M172 154 L172 64 L96 136 L172 136 Z" fill="currentColor" opacity="0.18" stroke="currentColor" stroke-width="2.2"/>`,
  };
  return motifs[prajaId] || motifs.keubeu;
}

export function renderAcehPrajaBgSvg(prajaId = 'keubeu', partnerPrajaId = '') {
  const p1 = prajaId || 'keubeu';
  const p2 = partnerPrajaId && partnerPrajaId !== p1 ? partnerPrajaId : '';
  const aerialSet = new Set(['kleueng', 'cicem', 'merak']);

  // DUO PANORAMIC BACKDROP (e.g. Keubeu + Kleueng harmonizing together across full card background!)
  if (p2) {
    const p1Aerial = aerialSet.has(p1);
    const p2Aerial = aerialSet.has(p2);
    const leftId = p1Aerial && !p2Aerial ? p2 : p1;
    const rightId = p1Aerial && !p2Aerial ? p1 : p2;
    const artLeft = buildPrajaAnimalArtwork(leftId, 'left');
    const artRight = buildPrajaAnimalArtwork(rightId, 'right');
    const rightTransform = aerialSet.has(rightId)
      ? 'translate(540, 8) scale(1.02)'
      : 'translate(555, 62) scale(0.98)';
    const leftTransform = aerialSet.has(leftId)
      ? 'translate(24, 16) scale(0.98)'
      : 'translate(26, 76) scale(1.04)';

    return `<div class="aceh-praja-bg-art is-duo" aria-hidden="true">
      <svg viewBox="0 0 940 310" preserveAspectRatio="xMidYMid slice" class="aceh-praja-bg-svg">
        <defs>
          <radialGradient id="prajaDuoAuraL_${p1}_${p2}" cx="24%" cy="68%" r="44%">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="prajaDuoAuraR_${p1}_${p2}" cx="78%" cy="38%" r="44%">
            <stop offset="0%" stop-color="currentColor" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="230" cy="210" rx="220" ry="110" fill="url(#prajaDuoAuraL_${p1}_${p2})"/>
        <ellipse cx="730" cy="118" rx="220" ry="110" fill="url(#prajaDuoAuraR_${p1}_${p2})"/>
        <!-- Delicate golden celestial arc linking BOTH Praja animals -->
        <path d="M210 170 Q475 44 710 116" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 6" opacity="0.34"/>
        <polygon points="475,88 479,97 488,101 479,105 475,114 471,105 462,101 471,97" fill="currentColor" opacity="0.45"/>
        <g transform="${leftTransform}">${artLeft}</g>
        <g transform="${rightTransform}">${artRight}</g>
      </svg>
    </div>`;
  }

  // SOLO FULL-BLEED WATERMARK BACKDROP
  const art = buildPrajaAnimalArtwork(p1, 'solo');
  return `<div class="aceh-praja-bg-art" aria-hidden="true">
    <svg viewBox="0 0 720 250" preserveAspectRatio="xMaxYMid slice" class="aceh-praja-bg-svg">
      <defs>
        <radialGradient id="prajaAura_${p1}" cx="76%" cy="54%" r="46%">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="currentColor" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="536" cy="134" rx="210" ry="112" fill="url(#prajaAura_${p1})"/>
      <g transform="translate(338, 22) scale(1.02)">${art}</g>
      <circle cx="660" cy="44" r="22" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.46"/>
      <polygon points="660,31 664,40 673,44 664,48 660,57 656,48 647,44 656,40" fill="currentColor" opacity="0.44"/>
    </svg>
  </div>`;
}

/**
 * Cute, Distinct, Animated 2D Vector SVG Icons (Logo-style, lively & charming — zero forced astrology wheels!)
 */
export function renderCuteTopicIcon(topicId, sizeClass = 'cute-md') {
  const map = {
    // 1. Profil & Watak Diri: Cute floating smiling/minimal crystal badge + twinkling sparkles
    profil: {
      bg: 'cute-bg-sky',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <g class="anim-float">
          <circle cx="24" cy="18" r="7.5" fill="#bae6fd" stroke="#0284c7" stroke-width="2" />
          <path d="M12.5 37c1.6-6.2 6.2-9.5 11.5-9.5s9.9 3.3 11.5 9.5" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-linecap="round" />
          <circle cx="21.5" cy="17.5" r="1.2" fill="#0369a1" />
          <circle cx="26.5" cy="17.5" r="1.2" fill="#0369a1" />
          <path d="M21.8 20.5q2.2 1.8 4.4 0" fill="none" stroke="#0369a1" stroke-width="1.4" stroke-linecap="round" />
        </g>
        <path class="anim-twinkle" d="M37 8l1.2 3.1L41.3 12.3l-3.1 1.2L37 16.6l-1.2-3.1-3.1-1.2 3.1-1.2Z" fill="#38bdf8" />
        <circle class="anim-twinkle-delay" cx="11" cy="13" r="1.8" fill="#fbbf24" />
      </svg>`,
    },
    // 2. Cek Jodoh & Pasangan: Adorable pulsing twin hearts with warm charm!
    jodoh: {
      bg: 'cute-bg-rose',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <g class="anim-heartbeat">
          <path d="M20.5 34.5c-6.8-4.7-11-8.8-11-13.6 0-3.4 2.6-6 5.9-6 2.1 0 4 1.1 5.1 2.8 1.1-1.7 3-2.8 5.1-2.8 3.3 0 5.9 2.6 5.9 6 0 4.8-4.2 8.9-11 13.6Z" fill="#fda4af" stroke="#e11d48" stroke-width="2" stroke-linejoin="round" />
          <path d="M31 31.5c-4.2-3-6.8-5.7-6.8-8.7 0-2.2 1.7-3.9 3.8-3.9 1.3 0 2.5.7 3 1.8.6-1.1 1.8-1.8 3.1-1.8 2.1 0 3.8 1.7 3.8 3.9 0 3-2.6 5.7-6.9 8.7Z" fill="#fde68a" stroke="#d97706" stroke-width="1.8" stroke-linejoin="round" />
        </g>
        <path class="anim-twinkle" d="M36 9l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z" fill="#fb7185" />
      </svg>`,
    },
    // 3. Rezeki, Karier & Nasib: Cute swaying emerald sprout growing from a warm gold pot/gem!
    rezeki: {
      bg: 'cute-bg-emerald',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <g class="anim-sway">
          <path d="M24 31V18" stroke="#059669" stroke-width="2.4" stroke-linecap="round" />
          <path d="M24 22c-1-6.5-6.5-9.5-11.5-8.5 0 5.5 3.5 10.5 11.5 8.5Z" fill="#6ee7b7" stroke="#059669" stroke-width="1.9" stroke-linejoin="round" />
          <path d="M24 20c1.2-6 6.2-9 11-8 0 5.2-3.2 9.8-11 8Z" fill="#34d399" stroke="#047857" stroke-width="1.9" stroke-linejoin="round" />
        </g>
        <path d="M16 31h16l-2.2 7.5a2 2 0 0 1-1.9 1.5h-7.8a2 2 0 0 1-1.9-1.5L16 31Z" fill="#fde68a" stroke="#b45309" stroke-width="1.9" stroke-linejoin="round" />
        <circle class="anim-twinkle" cx="24" cy="9.5" r="2.1" fill="#fbbf24" />
      </svg>`,
    },
    // 4. Hari Baik & Arah Hajat: Cute cheerful peeking sun with gently rotating rays over calm waves
    'hari-baik': {
      bg: 'cute-bg-amber',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <g class="anim-sun-spin">
          <path d="M24 7v3.2M24 33.8V37M9 22h3.2M35.8 22H39M13.4 11.4l2.3 2.3M32.3 30.3l2.3 2.3M34.6 11.4l-2.3 2.3M15.7 30.3l-2.3 2.3" stroke="#f59e0b" stroke-width="2.1" stroke-linecap="round" />
        </g>
        <circle cx="24" cy="22" r="7.5" fill="#fde68a" stroke="#d97706" stroke-width="2" />
        <path d="M9 32.5q4-2.5 7.5 0t7.5 0 7.5 0 7.5 0" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" />
        <path d="M12 37.5q4-2.2 6 0t6 0 6 0 6 0" fill="none" stroke="#7dd3fc" stroke-width="1.8" stroke-linecap="round" />
      </svg>`,
    },
    // 5. Tanya Cepat: Cute wiggling rounded cards & lucky mini die
    'tanya-cepat': {
      bg: 'cute-bg-violet',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <rect x="9" y="13" width="16" height="22" rx="3.5" transform="rotate(-10 17 24)" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.9" />
        <g class="anim-wiggle">
          <rect x="20" y="12" width="18" height="23" rx="4" transform="rotate(7 29 23)" fill="#f5d0fe" stroke="#9333ea" stroke-width="2" />
          <path d="M29 18.5l1.3 3.2 3.2 1.3-3.2 1.3-1.3 3.2-1.3-3.2-3.2-1.3 3.2-1.3Z" fill="#7e22ce" />
        </g>
        <circle class="anim-twinkle" cx="12" cy="10" r="1.8" fill="#c084fc" />
      </svg>`,
    },
    // 6. Bintang Langit Nyata (Sains): Solar Coral-Orange ringed planet with turquoise orbit (Zero purple clone!)
    'langit-nyata': {
      bg: 'cute-bg-coral',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <circle cx="24" cy="24" r="9.5" fill="#fdba74" stroke="#ea580c" stroke-width="2" />
        <ellipse cx="24" cy="24" rx="18" ry="6" transform="rotate(-22 24 24)" fill="none" stroke="#0891b2" stroke-width="2.2" />
        <g class="anim-orbit">
          <circle cx="38" cy="14" r="3" fill="#fde047" stroke="#ca8a04" stroke-width="1.4" />
        </g>
        <circle class="anim-twinkle" cx="11" cy="12" r="1.6" fill="#f97316" />
        <circle class="anim-twinkle-delay" cx="37" cy="36" r="1.4" fill="#06b6d4" />
      </svg>`,
    },
    // 7. Saran & Cek Nama Anak (4 Kitab): Fresh Lime-Mint glowing crescent cradle with golden star!
    'nama-anak': {
      bg: 'cute-bg-lime',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <g class="anim-float">
          <path d="M12 27c2.5 8 11 12 19.5 9.2 3.2-1.1 5.7-3.2 7.2-5.8-3.8 1.5-8.4 1.3-12.5-.8-4.5-2.3-7.6-6.2-8.7-10.7C14 20.6 11.4 23.7 12 27Z" fill="#bef264" stroke="#4d7c0f" stroke-width="2" stroke-linejoin="round" />
          <path d="M29 11l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8Z" fill="#fde68a" stroke="#ca8a04" stroke-width="1.3" stroke-linejoin="round" />
        </g>
        <circle class="anim-twinkle" cx="13" cy="14" r="1.7" fill="#84cc16" />
        <circle class="anim-twinkle-delay" cx="38" cy="18" r="1.5" fill="#facc15" />
      </svg>`,
    },
    // 8. Kuis & Arena Khasanah: Cute animated sparkling trophy & puzzle star!
    'main-kuis': {
      bg: 'cute-bg-pink',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <g class="anim-wiggle">
          <path d="M16 12h16v9a8 8 0 0 1-16 0v-9Z" fill="#fde68a" stroke="#d97706" stroke-width="2" stroke-linejoin="round" />
          <path d="M16 14h-4a3 3 0 0 0 3 6h1.5M32 14h4a3 3 0 0 1-3 6h-1.5" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" />
          <path d="M24 29v5M18 35h12" stroke="#d97706" stroke-width="2.2" stroke-linecap="round" />
          <path d="M24 15.2l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.8-.4Z" fill="#f43f5e" />
        </g>
        <circle class="anim-twinkle" cx="11" cy="10" r="1.6" fill="#fda4af" />
        <circle class="anim-twinkle-delay" cx="38" cy="11" r="1.5" fill="#38bdf8" />
      </svg>`,
    },
    // 9. Manazil Bulan 28 (Al-Biruni): Ocean Turquoise Cyan orbit cradling warm champagne-gold Moon (Zero purple clone!)
    'manazil-bulan': {
      bg: 'cute-bg-manazil',
      svg: `<svg viewBox="0 0 48 48" class="cute-svg" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="none" stroke="#0891b2" stroke-width="1.6" stroke-dasharray="3 3" />
        <g class="anim-float">
          <circle cx="21" cy="25" r="9.5" fill="#fde68a" stroke="#b45309" stroke-width="2" />
          <circle cx="25.5" cy="22.5" r="7.5" fill="#cffafe" />
        </g>
        <path class="anim-twinkle" d="M35 10l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2Z" fill="#0e7490" />
        <circle class="anim-twinkle-delay" cx="35" cy="31" r="1.8" fill="#d97706" />
        <circle class="anim-twinkle" cx="13" cy="14" r="1.6" fill="#06b6d4" />
        <circle class="anim-twinkle-delay" cx="31" cy="21" r="1.3" fill="#14b8a6" />
      </svg>`,
    },
  };

  const item = map[topicId] || map.profil;
  return `<span class="cute-icon-box ${item.bg} ${sizeClass}">${item.svg}</span>`;
}

/**
 * Refined celestial diamond separator replacing clunky black bullet dots.
 */
export function sepOrnament() {
  return `<span class="sep-ornament" aria-hidden="true"><svg viewBox="0 0 12 12" width="9" height="9"><path d="M6 0.8L7.4 4.6L11.2 6L7.4 7.4L6 11.2L4.6 7.4L0.8 6L4.6 4.6Z" fill="currentColor"/></svg></span>`;
}

const SVG_PATHS = Object.freeze({
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/>',
  moon: '<path d="M20.2 14.3A8.2 8.2 0 0 1 9.7 3.8a8.5 8.5 0 1 0 10.5 10.5Z"/><path d="M16.5 4.2l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" fill="currentColor" stroke="none"/>',
  spark: '<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6-5.6-1.9 5.6-1.9L12 3Z"/>',
  printer: '<path d="M6 9V4h12v5"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="6" rx="1"/>',
  flip: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
  up: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
  arrowRight: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
  calendar: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.4 2"/>',
  male: '<circle cx="10" cy="14" r="5"/><path d="M14 10l6-6M15.5 4H20v4.5"/>',
  female: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
  shield: '<path d="M12 3l7.5 3v5.4c0 4.6-3.1 8.4-7.5 9.6-4.4-1.2-7.5-5-7.5-9.6V6L12 3Z"/><path d="M9.2 12.1l2 2 3.8-4.2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 10.5v5.5"/><circle cx="12" cy="7.5" r="0.9" fill="currentColor" stroke="none"/>',
  dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none"/>',
  lock: '<rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  layers: '<polygon points="12,3 21,8 12,13 3,8"/><path d="M3 12.5l9 5 9-5"/><path d="M3 16.5l9 5 9-5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.6,8.4 13.4,13.4 8.4,15.6 10.6,10.6"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.3l2.4 2.4 4.8-5.1"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.5" cy="10" r="1.1" fill="currentColor" stroke="none"/><path d="M13 15.5a2 2 0 1 0 3.2-1.6"/>',
  sliders: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor"/><circle cx="15" cy="17" r="2.2" fill="currentColor"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4.5" cy="6" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.1" fill="currentColor" stroke="none"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22V5.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
  alert: '<path d="M12 4L3.2 19h17.6L12 4Z"/><path d="M12 10v4"/><circle cx="12" cy="16.8" r="0.8" fill="currentColor" stroke="none"/>',
  pencil: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z"/><path d="M14.5 5.5l4 4"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
});

export function uiIcon(name, size = 16, extraClass = '') {
  const inner = SVG_PATHS[name] || SVG_PATHS.spark;
  return `<svg class="ui-icon ${extraClass}" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
}

/**
 * Distinct 2D Framed Crest Badge for Each Isolated Kitab (Zero Cross-Contamination Visual Identity!)
 * Supports full mode (breakdown card header) and compact mode (inside collectible card blocks).
 */
export function renderKitabBadgeFrame(kitabKey, { compact = false, metaText = '' } = {}) {
  const badges = {
    bintang12: {
      cls: 'kf-bintang12',
      label: 'Kitab Bintang Dua Belas',
      short: 'Bintang Dua Belas',
      sub: 'Penang 1957',
      svg: `<svg viewBox="0 0 28 28" width="${compact ? 15 : 22}" height="${compact ? 15 : 22}" aria-hidden="true">
        <circle cx="14" cy="14" r="11" fill="rgba(56,189,248,0.18)" stroke="#60a5fa" stroke-width="1.5" />
        <polygon points="14,4 16.4,11.6 24,14 16.4,16.4 14,24 11.6,16.4 4,14 11.6,11.6" fill="#7dd3fc" opacity="0.92" />
        <circle cx="14" cy="14" r="2.2" fill="#0f172a" />
      </svg>`,
    },
    tajulmuluk: {
      cls: 'kf-tajul',
      label: 'Kitab Tajul Muluk',
      short: 'Tajul Muluk',
      sub: 'Almuarif Penang',
      svg: `<svg viewBox="0 0 28 28" width="${compact ? 15 : 22}" height="${compact ? 15 : 22}" aria-hidden="true">
        <rect x="5" y="5" width="18" height="18" rx="3" fill="rgba(52,211,153,0.18)" stroke="#34d399" stroke-width="1.4" />
        <rect x="6.5" y="6.5" width="15" height="15" rx="2" transform="rotate(45 14 14)" fill="rgba(16,185,129,0.28)" stroke="#6ee7b7" stroke-width="1.3" />
        <circle cx="14" cy="14" r="2.6" fill="#a7f3d0" />
      </svg>`,
    },
    betaljemur: {
      cls: 'kf-betaljemur',
      label: 'Kitab Betaljemur Adammakna',
      short: 'Betaljemur Adammakna',
      sub: 'KPH Cakraningrat',
      svg: `<svg viewBox="0 0 28 28" width="${compact ? 15 : 22}" height="${compact ? 15 : 22}" aria-hidden="true">
        <path d="M14 3.5c3 3.2 3 7.3 0 10.5-3-3.2-3-7.3 0-10.5Z" fill="#fcd34d" opacity="0.9" />
        <path d="M14 24.5c3-3.2 3-7.3 0-10.5-3 3.2-3 7.3 0 10.5Z" fill="#f59e0b" opacity="0.9" />
        <path d="M3.5 14c3.2-3 7.3-3 10.5 0-3.2 3-7.3 3-10.5 0Z" fill="#fbbf24" opacity="0.85" />
        <path d="M24.5 14c-3.2-3-7.3-3-10.5 0 3.2 3 7.3 3 10.5 0Z" fill="#fbbf24" opacity="0.85" />
        <circle cx="14" cy="14" r="2.4" fill="#fffbeb" stroke="#b45309" stroke-width="1.1" />
      </svg>`,
    },
    astronomy: {
      cls: 'kf-astro',
      label: 'Lensa Sains Langit',
      short: 'Sains Langit IAU',
      sub: 'IAU 13 Rasi',
      svg: `<svg viewBox="0 0 28 28" width="${compact ? 15 : 22}" height="${compact ? 15 : 22}" aria-hidden="true">
        <circle cx="14" cy="14" r="6" fill="rgba(192,132,252,0.34)" stroke="#c084fc" stroke-width="1.5" />
        <ellipse cx="14" cy="14" rx="11.5" ry="4.2" transform="rotate(-24 14 14)" fill="none" stroke="#7dd3fc" stroke-width="1.4" />
        <circle cx="22" cy="9.5" r="2" fill="#fde68a" />
      </svg>`,
    },
    manazil: {
      cls: 'kf-manazil',
      label: 'Kitab Manāzil al-Qamar — Al-Bīrūnī',
      short: 'Manāzil 28 (Al-Bīrūnī)',
      sub: 'Al-Āthār (1000 M) & Al-Tafhīm (1029 M)',
      svg: `<svg viewBox="0 0 28 28" width="${compact ? 15 : 22}" height="${compact ? 15 : 22}" aria-hidden="true">
        <circle cx="14" cy="14" r="11" fill="rgba(99,102,241,0.22)" stroke="#818cf8" stroke-width="1.4" stroke-dasharray="2.5 2"/>
        <circle cx="13" cy="14" r="6.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/>
        <circle cx="16.2" cy="12.5" r="5" fill="#1e1b4b"/>
        <circle cx="20.5" cy="9" r="1.6" fill="#7dd3fc"/>
      </svg>`,
    },
  };
  const b = badges[kitabKey] || badges.bintang12;
  if (compact) {
    return `<span class="kitab-mini-frame ${b.cls}">
      <span class="kfb-emblem">${b.svg}</span>
      <span class="kfb-mini-text">${b.short}${metaText ? ` · ${metaText}` : ''}</span>
    </span>`;
  }
  return `<span class="kitab-framed-badge ${b.cls}">
    <span class="kfb-emblem">${b.svg}</span>
    <span class="kfb-copy"><strong>${b.label}</strong><small>${metaText || b.sub}</small></span>
  </span>`;
}

/**
 * 12 Bespoke 2D Illustrated Buruj Medallion Artworks (Unique per Buruj 1..12 — ZERO religious symbols!)
 * Massively expands personal 2D collectible card diversity so every card feels like a custom collector's print!
 */
export function renderBuruj2DArtSvg(burjNum = 1, element = 'Api') {
  const n = Math.min(12, Math.max(1, Number(burjNum) || 1));
  const art = {
    // 1. Al-Hamal (Aries — Api): Stylized golden solar ram-horn spiral & rising spark
    1: `<g class="anim-float">
      <path d="M52 64V44c0-10-14-14-18-5-3 6 2 12 8 10" fill="none" stroke="#fdba74" stroke-width="2.6" stroke-linecap="round" />
      <path d="M52 44c0-10 14-14 18-5 3 6-2 12-8 10" fill="none" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round" />
      <path d="M52 26l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fb923c" />
    </g>`,
    // 2. Ath-Thaur (Taurus — Tanah): Crescent horn crown & emerald geometric mountain gem
    2: `<g class="anim-sway" style="transform-origin:52px 66px">
      <path d="M35 34c4 10 11 14 17 14s13-4 17-14" fill="none" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round" />
      <circle cx="52" cy="56" r="11.5" fill="rgba(52,211,153,0.34)" stroke="#6ee7b7" stroke-width="2" />
      <polygon points="52,48 58,56 52,64 46,56" fill="#a7f3d0" opacity="0.88" />
    </g>`,
    // 3. Al-Jauza' (Gemini — Angin): Twin interlocking luminous stars & airy wind ribbons
    3: `<g class="anim-float">
      <path d="M35 35h34M35 69h34" stroke="#7dd3fc" stroke-width="2.2" stroke-linecap="round" />
      <path d="M44 35v34M60 35v34" stroke="#bae6fd" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="44" cy="45" r="3.4" fill="#fde68a" />
      <circle cx="60" cy="59" r="3.4" fill="#7dd3fc" />
    </g>`,
    // 4. As-Saratan (Cancer — Air): Glowing lunar tide medallion & twin wave spirals
    4: `<g class="anim-float">
      <path d="M34 48c5-11 22-14 31-5" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round" />
      <path d="M70 56c-5 11-22 14-31 5" fill="none" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round" />
      <circle cx="40" cy="54" r="5" fill="rgba(56,189,248,0.45)" stroke="#e0f2fe" stroke-width="1.6" />
      <circle cx="64" cy="50" r="5" fill="rgba(186,230,253,0.45)" stroke="#ffffff" stroke-width="1.6" />
    </g>`,
    // 5. Al-Asad (Leo — Api): Radiant solar crown mane & warm amber crest
    5: `<g class="anim-sun-spin" style="transform-origin:52px 52px">
      <path d="M52 27v6M52 71v6M27 52h6M71 52h6M34 34l4.5 4.5M65.5 65.5L70 70M70 34l-4.5 4.5M38.5 65.5L34 70" stroke="#fbbf24" stroke-width="2.1" stroke-linecap="round" />
    </g>
    <circle cx="52" cy="52" r="13" fill="rgba(251,146,60,0.42)" stroke="#fde68a" stroke-width="2" />
    <circle cx="52" cy="52" r="6.5" fill="#fef08a" />`,
    // 6. As-Sunbulah (Virgo — Tanah): Golden wheat sheaf & emerald botanical leaf emblem
    6: `<g class="anim-sway" style="transform-origin:52px 72px">
      <path d="M52 71V31" stroke="#6ee7b7" stroke-width="2.2" stroke-linecap="round" />
      <path d="M52 40c-9-2-13-7-11-11 5 0 10 4 11 11ZM52 40c9-2 13-7 11-11-5 0-10 4-11 11Z" fill="#fde68a" stroke="#d97706" stroke-width="1.2" />
      <path d="M52 51c-10-1-15-6-13-11 6 0 11 4 13 11ZM52 51c10-1 15-6 13-11-6 0-11 4-13 11Z" fill="#6ee7b7" stroke="#059669" stroke-width="1.2" />
      <path d="M52 62c-9-1-14-6-12-10 5 0 10 4 12 10ZM52 62c9-1 14-6 12-10-5 0-10 4-12 10Z" fill="#a7f3d0" stroke="#047857" stroke-width="1.2" />
    </g>`,
    // 7. Al-Mizan (Libra — Angin): Balanced celestial scales with star-beam horizon
    7: `<g class="anim-float">
      <path d="M52 33v34M33 44h38M41 67h22" stroke="#bae6fd" stroke-width="2.1" stroke-linecap="round" />
      <path d="M36 44l-5 11h10l-5-11ZM68 44l-5 11h10l-5-11Z" fill="rgba(56,189,248,0.34)" stroke="#7dd3fc" stroke-width="1.5" stroke-linejoin="round" />
      <circle cx="52" cy="33" r="3.4" fill="#fde68a" />
    </g>`,
    // 8. Al-'Aqrab (Scorpius — Air): Deep sapphire tide crest & sparkling tail arrow
    8: `<g class="anim-wiggle" style="transform-origin:52px 52px">
      <path d="M35 38v21c0 6 8 6 8 0V42c0-5 8-5 8 0v17c0 6 8 6 8 0v-9l8 12" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
      <polygon points="71,65 68,57 62,62" fill="#fde68a" />
      <circle cx="35" cy="35" r="2.5" fill="#bae6fd" />
    </g>`,
    // 9. Al-Qaus (Sagittarius — Api): Golden celestial bow & diagonal star-arrow
    9: `<g class="anim-float">
      <path d="M36 68L68 36" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round" />
      <polyline points="56,36 68,36 68,48" fill="none" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M40 44c12 2 18 8 20 20" fill="none" stroke="#fb923c" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="68" cy="36" r="2.8" fill="#ffffff" />
    </g>`,
    // 10. Al-Jady (Capricornus — Tanah): Layered emerald mountain peaks & flowing spring wave
    10: `<g class="anim-sway" style="transform-origin:52px 66px">
      <polygon points="52,31 70,63 34,63" fill="rgba(52,211,153,0.34)" stroke="#6ee7b7" stroke-width="1.9" stroke-linejoin="round" />
      <polygon points="52,42 62,63 42,63" fill="rgba(251,191,36,0.34)" stroke="#fde68a" stroke-width="1.4" stroke-linejoin="round" />
      <path d="M34 68q6-3 12 0t12 0 12 0" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" />
    </g>`,
    // 11. Ad-Dalw (Aquarius — Angin): Triple ethereal sky-stream waves & star droplets
    11: `<g class="anim-float">
      <path d="M30 43q5-5 11 0t11 0 11 0 11 0" fill="none" stroke="#7dd3fc" stroke-width="2.4" stroke-linecap="round" />
      <path d="M30 54q5-5 11 0t11 0 11 0 11 0" fill="none" stroke="#bae6fd" stroke-width="2.4" stroke-linecap="round" />
      <path d="M30 65q5-5 11 0t11 0 11 0 11 0" fill="none" stroke="#c4b5fd" stroke-width="2.1" stroke-linecap="round" />
      <circle cx="52" cy="33" r="2.8" fill="#fde68a" />
    </g>`,
    // 12. Al-Hut (Pisces — Air): Twin graceful yin-yang fish arcs linked by starlight cord
    12: `<g class="anim-float">
      <path d="M37 33c7 11 7 27 0 38" fill="none" stroke="#7dd3fc" stroke-width="2.6" stroke-linecap="round" />
      <path d="M67 33c-7 11-7 27 0 38" fill="none" stroke="#bae6fd" stroke-width="2.6" stroke-linecap="round" />
      <path d="M33 52h38" stroke="#fde68a" stroke-width="1.9" stroke-dasharray="3 2" />
      <circle cx="38" cy="40" r="2.6" fill="#e0f2fe" />
      <circle cx="66" cy="64" r="2.6" fill="#fde68a" />
    </g>`,
  };
  return art[n] || art[1];
}

export function renderMicroVectorSepSvg(size = 8) {
  return `<svg class="vec-sep" viewBox="0 0 10 10" width="${size}" height="${size}" aria-hidden="true"><path d="M5 0.6L6.35 3.65L9.4 5L6.35 6.35L5 9.4L3.65 6.35L0.6 5L3.65 3.65Z" fill="currentColor"/></svg>`;
}

/**
 * 5 Pasaran Nusantara Mini 2D Ornamental Seals (Legi, Paing, Pon, Wage, Kliwon)
 * Uses custom micro star-diamond vector separator instead of plain round dots!
 */
export function renderPasaranSealSvg(pasaran = 'Legi', accent = '#38bdf8') {
  const key = String(pasaran || 'Legi').toLowerCase();
  const motifs = {
    legi: { left: 'LEGI', right: 'TIMUR', svg: '<circle cx="14" cy="14" r="5" fill="#e2e8f0"/><path d="M14 3v4M14 21v4M3 14h4M21 14h4" stroke="#f8fafc" stroke-width="1.8" stroke-linecap="round"/>' },
    paing: { left: 'PAING', right: 'SELATAN', svg: '<path d="M14 4c4 5 7 9 7 14a7 7 0 0 1-14 0c0-5 3-9 7-14Z" fill="#fda4af" stroke="#fb7185" stroke-width="1.3"/>' },
    pon: { left: 'PON', right: 'BARAT', svg: '<polygon points="14,4 23,14 14,24 5,14" fill="#fde68a" stroke="#f59e0b" stroke-width="1.4"/><circle cx="14" cy="14" r="2.5" fill="#92400e"/>' },
    wage: { left: 'WAGE', right: 'UTARA', svg: '<path d="M6 17q4-4 8 0t8 0M6 11q4-4 8 0t8 0" fill="none" stroke="#7dd3fc" stroke-width="2.1" stroke-linecap="round"/>' },
    kliwon: { left: 'KLIWON', right: 'PUSAT', svg: '<circle cx="14" cy="14" r="8" fill="none" stroke="#c4b5fd" stroke-width="1.5" stroke-dasharray="3 2"/><polygon points="14,7 16,12 21,14 16,16 14,21 12,16 7,14 12,12" fill="#fde68a"/>' },
  };
  const m = motifs[key] || motifs.legi;
  return `<span class="pasaran-2d-seal" title="Segel 2D Pasaran ${m.left} — ${m.right}">
    <svg viewBox="0 0 28 28" width="18" height="18" aria-hidden="true">${m.svg}</svg>
    <span>${m.left}${renderMicroVectorSepSvg(7)}${m.right}</span>
  </span>`;
}

/**
 * Exclusive Top-Right Personalized 2D Collectible Crest (12 Bespoke Buruj + 7 Topic Emblems + Unique 5-Star Constellation!)
 * Ensures every visitor receives genuinely rich, bespoke 2D illustrated card artwork!
 */
export function renderPersonalCardCrest({ intent = 'profil', element = 'Api', burjNum = 1, burjName = '', pasaran = '', serial = 'AN-0001', accent = '#38bdf8' }) {
  // Deterministic unique 5-star mini constellation pattern seeded by burjNum + serial
  const seed = (burjNum * 37 + serial.split('').reduce((a, c) => a + c.charCodeAt(0), 0)) % 97;
  const starPts = Array.from({ length: 5 }, (_, i) => {
    const ang = ((seed * 13 + i * 68) % 360) * (Math.PI / 180);
    const rad = 26 + ((seed + i * 11) % 13);
    return [52 + rad * Math.cos(ang), 52 + rad * Math.sin(ang)];
  });
  const starPath = starPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  let centerArt = '';
  let crestSubtitle = '';

  if (intent === 'jodoh') {
    crestSubtitle = 'SEGEL SERASI';
    centerArt = `
      <g class="anim-heartbeat">
        <path d="M46 62c-8.5-5.8-13.5-10.8-13.5-16.2 0-4 3.1-7.2 7-7.2 2.5 0 4.7 1.3 6.5 3.3 1.8-2 4-3.3 6.5-3.3 3.9 0 7 3.2 7 7.2 0 5.4-5 10.4-13.5 16.2Z" fill="#fda4af" opacity="0.9" stroke="#fff1f2" stroke-width="1.3" />
        <path d="M61 59c-5.4-3.7-8.6-7-8.6-10.6 0-2.6 2-4.7 4.6-4.7 1.6 0 3.1.8 4 2.1.9-1.3 2.4-2.1 4-2.1 2.6 0 4.6 2.1 4.6 4.7 0 3.6-3.2 6.9-8.6 10.6Z" fill="#fde68a" opacity="0.94" stroke="#ffffff" stroke-width="1.1" />
      </g>
      <circle cx="52" cy="31" r="2.4" fill="#fde68a" />`;
  } else if (intent === 'hari-baik') {
    crestSubtitle = 'CAKRAWALA HAJAT';
    centerArt = `
      <g class="anim-sun-spin" style="transform-origin:52px 47px">
        <path d="M52 27v6M52 61v6M32 47h6M66 47h6M38 33l4.2 4.2M61.8 56.8l4.2 4.2M66 33l-4.2 4.2M42.2 56.8L38 61" stroke="#fcd34d" stroke-width="2" stroke-linecap="round" />
      </g>
      <circle cx="52" cy="47" r="10.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1.6" />
      <path d="M30 63q6-4 11 0t11 0 11 0 11 0" fill="none" stroke="#7dd3fc" stroke-width="2" stroke-linecap="round" />`;
  } else if (intent === 'tanya-cepat') {
    crestSubtitle = 'SEGEL NUJUM';
    centerArt = `
      <g class="anim-wiggle" style="transform-origin:52px 52px">
        <rect x="33" y="34" width="22" height="32" rx="4" transform="rotate(-11 44 50)" fill="rgba(192,132,252,0.34)" stroke="#e9d5ff" stroke-width="1.5" />
        <rect x="46" y="33" width="24" height="34" rx="4.5" transform="rotate(8 58 50)" fill="rgba(56,189,248,0.32)" stroke="#bae6fd" stroke-width="1.6" />
        <path d="M58 43l1.8 4.4 4.4 1.8-4.4 1.8-1.8 4.4-1.8-4.4-4.4-1.8 4.4-1.8Z" fill="#fde68a" />
      </g>`;
  } else if (intent === 'nama-anak') {
    crestSubtitle = 'NAMA ANAK ✦ 3 KITAB';
    centerArt = `
      <g class="anim-float">
        <path d="M35 55c3 11 15 17 26 12 4.5-1.6 7.6-4.5 9.6-8-5 2-11.2 1.7-16.6-1-6-3-10.2-8.2-11.6-14.2-4.7 2.2-8.2 6.3-7.4 11.2Z" fill="rgba(94,234,212,0.38)" stroke="#99f6e4" stroke-width="1.8" />
        <path d="M59 32l2.3 5.5 5.5 2.3-5.5 2.3-2.3 5.5-2.3-5.5-5.5-2.3 5.5-2.3Z" fill="#fde68a" />
      </g>`;
  } else if (intent === 'langit-nyata') {
    crestSubtitle = '13 RASI IAU';
    centerArt = `
      <circle cx="52" cy="52" r="13" fill="rgba(167,139,250,0.45)" stroke="#ddd6fe" stroke-width="1.6" />
      <ellipse cx="52" cy="52" rx="26" ry="8.5" transform="rotate(-24 52 52)" fill="none" stroke="#7dd3fc" stroke-width="2" />
      <g class="anim-orbit" style="transform-origin:52px 52px">
        <circle cx="72" cy="39" r="3.8" fill="#fde68a" stroke="#ffffff" stroke-width="1" />
      </g>`;
  } else if (intent === 'manazil-bulan') {
    crestSubtitle = '28 MANĀZIL AL-QAMAR';
    centerArt = `
      <circle cx="52" cy="52" r="23" fill="none" stroke="#818cf8" stroke-width="1.5" stroke-dasharray="3 3" />
      <g class="anim-float">
        <circle cx="49" cy="52" r="13.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1.8" />
        <circle cx="56" cy="48" r="10.8" fill="#0d1832" />
      </g>
      <circle cx="67" cy="37" r="2.6" fill="#7dd3fc" />
      <circle cx="35" cy="35" r="2" fill="#fde68a" />
      <circle cx="68" cy="65" r="1.9" fill="#c4b5fd" />`;
  } else if (intent === 'rezeki') {
    crestSubtitle = `REZEKI ✦ ${String(element || 'API').toUpperCase()}`;
    centerArt = `
      <g class="anim-sway" style="transform-origin:52px 68px">
        <path d="M52 63V40" stroke="#34d399" stroke-width="2.5" stroke-linecap="round" />
        <path d="M52 46c-2-10-11-15-18-13 0 9 6 16 18 13Z" fill="#6ee7b7" stroke="#059669" stroke-width="1.5" />
        <path d="M52 43c2-9 10-14 17-12 0 8-5 15-17 12Z" fill="#34d399" stroke="#047857" stroke-width="1.5" />
      </g>
      <path d="M39 62h26l-3 10h-20l-3-10Z" fill="#fde68a" stroke="#d97706" stroke-width="1.5" />
      <circle cx="52" cy="27" r="2.8" fill="#fde047" />`;
  } else {
    // Profil: Dedicated Bespoke 12-Buruj 2D Illustrated Medallion (NEVER cut mid-parenthesis like "AD-DALI (AD-")!
    const cleanBurjShort = String(burjName || '').split('(')[0].trim().toUpperCase();
    crestSubtitle = `${String(element || 'API').toUpperCase()} ✦ ${cleanBurjShort}`;
    centerArt = renderBuruj2DArtSvg(burjNum, element);
  }

  return `<div class="personal-crest-wrap" title="Segel Koleksi 2D Pribadi ${serial}">
    <svg viewBox="0 0 104 104" class="personal-crest-svg" aria-hidden="true">
      <circle cx="52" cy="52" r="48" fill="rgba(6,12,26,0.70)" stroke="${accent}" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.88" />
      <circle cx="52" cy="52" r="41" fill="rgba(10,18,36,0.62)" stroke="rgba(255,255,255,0.24)" stroke-width="1" />
      <polyline points="${starPath}" fill="none" stroke="${accent}" stroke-width="0.9" opacity="0.48" />
      ${starPts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.5" fill="#ffffff" opacity="0.78" />`).join('')}
      ${centerArt}
    </svg>
    <div class="personal-crest-meta">
      <span class="crest-tag">${crestSubtitle}</span>
      <span class="crest-serial font-mono">${serial}</span>
      ${pasaran ? renderPasaranSealSvg(pasaran, accent) : ''}
    </div>
  </div>`;
}

// =========================================================================
// COMPACT, SNUG, ZERO-BLOAT DATA DIAGRAMS FOR TWO-SIDED COLLECTIBLE CARDS
// =========================================================================

export function renderSpectrumBarSvg(level = 4, label = 'Baik') {
  const tiers = [
    { lv: 1, name: 'Waspada Ekstra', color: '#ef4444' },
    { lv: 2, name: 'Hati-hati', color: '#f97316' },
    { lv: 3, name: 'Seimbang', color: '#eab308' },
    { lv: 4, name: 'Baik', color: '#10b981' },
    { lv: 5, name: 'Sangat Baik', color: '#2563eb' },
  ];
  const clamped = Math.min(5, Math.max(1, Number(level) || 3));

  return `<svg viewBox="0 0 100 12" width="100" height="12" class="spectrum-micro-svg" role="img" aria-label="Spektrum Kualitas ${label}">
    ${tiers
      .map((t, i) => {
        const x = 1 + i * 20;
        const active = t.lv === clamped;
        return `<rect x="${x}" y="${active ? 1.5 : 3.5}" width="16" height="${active ? 9 : 5}" rx="2.5" fill="${t.color}" opacity="${active ? 1 : 0.28}" stroke="${active ? '#ffffff' : 'none'}" stroke-width="${active ? 1 : 0}"><title>${t.name}</title></rect>`;
      })
      .join('')}
  </svg>`;
}

export function renderHarmonicRadarSvg(axes = [], accentColor = '#38bdf8') {
  const cx = 128, cy = 98, maxR = 54;
  const n = Math.max(4, axes.length);
  const pt = (idx, frac) => {
    const angle = ((idx * 360) / n - 90) * (Math.PI / 180);
    return [cx + maxR * frac * Math.cos(angle), cy + maxR * frac * Math.sin(angle)];
  };

  const rings = [0.38, 0.7, 1].map((f) => {
    const poly = Array.from({ length: n }, (_, i) => pt(i, f).map((v) => v.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${poly}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1" stroke-dasharray="${f < 1 ? '3 3' : 'none'}" />`;
  });

  const spokes = axes.map((a, i) => {
    const [x2, y2] = pt(i, 1);
    const [lx, ly] = pt(i, 1.32);
    const anchor = lx < cx - 10 ? 'end' : lx > cx + 10 ? 'start' : 'middle';
    const nudgedX = anchor === 'end' ? lx + 6 : anchor === 'start' ? lx - 6 : lx;
    return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(148,163,184,0.25)" />
            <text x="${nudgedX.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="${anchor}" fill="#cbd5e1" font-size="9.5" font-weight="600">${a.label}</text>`;
  });

  const dataPts = axes.map((a, i) => pt(i, Math.max(0.24, Math.min(1, (a.score || 60) / 100))));
  const dataPoly = dataPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  return `<svg viewBox="0 0 256 196" class="diagram-svg radar-svg" role="img" aria-label="Diagram Harmoni 4 Pilar">
    <defs>
      <radialGradient id="radarFill" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.5" />
        <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.14" />
      </radialGradient>
    </defs>
    ${rings.join('')}
    ${spokes.join('')}
    <polygon points="${dataPoly}" fill="url(#radarFill)" stroke="${accentColor}" stroke-width="2" />
    ${dataPts
      .map(
        (p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="${accentColor}" stroke="#080d1a" stroke-width="1.2" />
                   <text x="${p[0].toFixed(1)}" y="${(p[1] - 7).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="700">${Math.round(axes[i].score)}%</text>`
      )
      .join('')}
  </svg>`;
}

export function renderPalSrigatiSvg(rows, accentColor = '#38bdf8', { lang = 'id' } = {}) {
  const isEn = lang === 'en';
  const W = 680, H = 166, padL = 82, padR = 16, padT = 26, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const pts = rows.map((r, i) => {
    const x = padL + (i / (rows.length - 1)) * plotW;
    const y = padT + plotH - ((r.numericScore - 1) / 8) * plotH;
    return { x, y, ...r };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${padL},${padT + plotH} ${poly} ${pts[pts.length - 1].x.toFixed(1)},${padT + plotH}`;

  return `<svg viewBox="0 0 ${W} ${H}" class="diagram-svg srigati-chart" role="img" aria-label="${isEn ? '108-Year Pal Srigati Cycle Chart — Higher Means More Abundant' : 'Grafik Pal Srigati 108 Tahun — Makin Tinggi Makin Baik'}">
    <defs>
      <linearGradient id="srigatiGradArt" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${accentColor}" stop-opacity="0.42" />
        <stop offset="100%" stop-color="${accentColor}" stop-opacity="0.03" />
      </linearGradient>
    </defs>

    <!-- Crisp Top Legend (Color Meaning & Upward Good Direction!) -->
    <text x="${padL}" y="13" fill="#7dd3fc" font-size="8.6" font-weight="700">${isEn ? '↑ SCALE 1–9: HIGHER = MORE ABUNDANT / FAVORABLE' : '↑ SKALA 1–9: MAKIN TINGGI MAKIN LAPANG / BAIK'}</text>
    <circle cx="430" cy="10" r="3" fill="#38bdf8" /><text x="437" y="13" fill="#cbd5e1" font-size="8.2">${isEn ? '6–9 Peak' : '6–9 Puncak'}</text>
    <circle cx="496" cy="10" r="3" fill="#34d399" /><text x="503" y="13" fill="#cbd5e1" font-size="8.2">${isEn ? '4–5 Good' : '4–5 Baik'}</text>
    <circle cx="552" cy="10" r="3" fill="#fbbf24" /><text x="559" y="13" fill="#cbd5e1" font-size="8.2">${isEn ? '2–3 Steady' : '2–3 Sedang'}</text>
    <circle cx="614" cy="10" r="3" fill="#f87171" /><text x="621" y="13" fill="#cbd5e1" font-size="8.2">${isEn ? '1 Mindful' : '1 Hemat'}</text>

    <!-- Left Vertical Axis Line + Small Vertical Tick Guides + Readable Scale Labels -->
    <line x1="${padL}" y1="${padT - 2}" x2="${padL}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.52)" stroke-width="1.2" />
    <polygon points="${padL},${padT - 7} ${padL - 3.2},${padT - 1} ${padL + 3.2},${padT - 1}" fill="#7dd3fc" />
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.34)" stroke-width="1" />

    ${[
      { v: 9, tag: isEn ? '9 · Peak' : '9 · Puncak', col: '#7dd3fc' },
      { v: 7, tag: '7', col: '#94a3b8' },
      { v: 5, tag: isEn ? '5 · Steady' : '5 · Sedang', col: '#6ee7b7' },
      { v: 3, tag: '3', col: '#94a3b8' },
      { v: 1, tag: isEn ? '1 · Save' : '1 · Hemat', col: '#fca5a5' },
    ]
      .map(({ v, tag, col }) => {
        const y = padT + plotH - ((v - 1) / 8) * plotH;
        const isMajor = v === 1 || v === 5 || v === 9;
        return `${isMajor ? `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(148,163,184,0.2)" stroke-dasharray="3 3" />` : ''}
                <line x1="${padL - 5}" y1="${y}" x2="${padL}" y2="${y}" stroke="rgba(148,163,184,0.65)" stroke-width="1.1" />
                <text x="${padL - 8}" y="${y + 3}" text-anchor="end" fill="${col}" font-size="${isMajor ? '8.5' : '7.5'}" font-weight="${isMajor ? '700' : '500'}">${tag}</text>`;
      })
      .join('')}

    <!-- Subtle Vertical Drop-Lines on Every 6-Year Milestone -->
    ${pts
      .map((p) => `<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${p.x.toFixed(1)}" y2="${padT + plotH}" stroke="rgba(148,163,184,0.14)" stroke-width="0.9" />`)
      .join('')}

    <polygon points="${area}" fill="url(#srigatiGradArt)" />
    <polyline points="${poly}" fill="none" stroke="${accentColor}" stroke-width="2.4" stroke-linejoin="round" />
    ${pts
      .map((p) => {
        const dotColor = p.numericScore >= 6 ? '#38bdf8' : p.numericScore >= 4 ? '#34d399' : p.numericScore >= 2 ? '#fbbf24' : '#f87171';
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="${dotColor}" stroke="#070b16" stroke-width="1.2">
          <title>${isEn ? `Age ${p.ageStart}–${p.ageEnd} yrs: Score ${p.score} (higher = more abundant)` : `Usia ${p.ageStart}–${p.ageEnd} thn: Skor ${p.score} (makin tinggi makin lapang)`}</title>
        </circle>
        <text x="${p.x.toFixed(1)}" y="${(p.y - 6).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="8.8" font-weight="700">${p.score}</text>
        <text x="${p.x.toFixed(1)}" y="${padT + plotH + 13}" text-anchor="middle" fill="#94a3b8" font-size="8.2">${p.ageEnd}</text>`;
      })
      .join('')}
    <text x="${(padL + W - padR) / 2}" y="${H - 4}" text-anchor="middle" fill="#94a3b8" font-size="8.3" font-weight="600">${isEn ? 'Age in Years (6-year intervals — leverage peak windows to grow &amp; lower dips to save wisely)' : 'Usia dalam Tahun (siklus tiap 6 tahun — manfaatkan titik tinggi untuk melangkah &amp; titik rendah untuk menabung/waspada)'}</text>
  </svg>`;
}

export function renderCompatibilityDonutSvg({ good = 0, neutral = 0, caution = 0, total = 11, lang = 'id' }) {
  const isEn = lang === 'en';
  const safeTotal = Math.max(1, total);
  const r = 46, cx = 86, cy = 62;
  const C = 2 * Math.PI * r;
  const goodLen = (good / safeTotal) * C;
  const neutralLen = (neutral / safeTotal) * C;
  const cautionLen = (caution / safeTotal) * C;
  const pct = Math.round(((good + neutral * 0.5) / safeTotal) * 100);

  return `<svg viewBox="0 0 172 172" class="diagram-svg donut-svg" role="img" aria-label="${isEn ? `Proportion of ${safeTotal} Indicators` : `Proporsi ${safeTotal} Rumus`}">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="12" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#38bdf8" stroke-width="12"
      stroke-dasharray="${goodLen.toFixed(1)} ${(C - goodLen).toFixed(1)}"
      transform="rotate(-90 ${cx} ${cy})" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#fbbf24" stroke-width="12"
      stroke-dasharray="${neutralLen.toFixed(1)} ${(C - neutralLen).toFixed(1)}"
      stroke-dashoffset="${(-goodLen).toFixed(1)}"
      transform="rotate(-90 ${cx} ${cy})" />
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f87171" stroke-width="12"
      stroke-dasharray="${cautionLen.toFixed(1)} ${(C - cautionLen).toFixed(1)}"
      stroke-dashoffset="${(-(goodLen + neutralLen)).toFixed(1)}"
      transform="rotate(-90 ${cx} ${cy})" />
    <text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="#ffffff" font-size="18" font-weight="800">${pct}%</text>
    <text x="${cx}" y="${cy + 13}" text-anchor="middle" fill="#94a3b8" font-size="8" font-weight="600">${safeTotal} ${isEn ? 'INDICATORS' : 'INDIKATOR'}</text>
    <g transform="translate(12, 130)">
      <circle cx="6" cy="4" r="4" fill="#38bdf8" /><text x="15" y="7.5" fill="#e2e8f0" font-size="9">${isEn ? 'Good' : 'Baik'}: ${good}</text>
      <circle cx="62" cy="4" r="4" fill="#fbbf24" /><text x="71" y="7.5" fill="#e2e8f0" font-size="9">${isEn ? 'Steady' : 'Sedang'}: ${neutral}</text>
      <circle cx="6" cy="24" r="4" fill="#f87171" /><text x="15" y="27.5" fill="#e2e8f0" font-size="9">${isEn ? 'Mindful Caution' : 'Perlu Waspada'}: ${caution}</text>
    </g>
  </svg>`;
}

export function renderCompassRoseSvg({ goodDirs = [], avoidDirs = [], centerLabel = 'ARAH' }) {
  const dirs = [
    { name: 'Utara', short: 'U', deg: 0 },
    { name: 'Timur Laut', short: 'TL', deg: 45 },
    { name: 'Timur', short: 'T', deg: 90 },
    { name: 'Tenggara', short: 'TG', deg: 135 },
    { name: 'Selatan', short: 'S', deg: 180 },
    { name: 'Barat Daya', short: 'BD', deg: 225 },
    { name: 'Barat', short: 'B', deg: 270 },
    { name: 'Barat Laut', short: 'BL', deg: 315 },
  ];
  const norm = (s) => String(s || '').toLowerCase();
  const isMatch = (list, dirName) => list.some((x) => norm(x).includes(norm(dirName)) && (dirName.includes(' ') || !norm(x).includes(' ')));
  const cx = 104, cy = 96;
  const pt = (deg, r) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };

  return `<svg viewBox="0 0 208 212" class="diagram-svg compass-svg" role="img" aria-label="Kompas 8 Penjuru Arah">
    <circle cx="${cx}" cy="${cy}" r="72" fill="rgba(8,14,28,0.6)" stroke="rgba(148,163,184,0.28)" stroke-width="1.2" />
    <circle cx="${cx}" cy="${cy}" r="46" fill="none" stroke="rgba(148,163,184,0.18)" stroke-dasharray="3 3" />
    ${dirs
      .map((d) => {
        const good = isMatch(goodDirs, d.name);
        const avoid = isMatch(avoidDirs, d.name);
        const [x1, y1] = pt(d.deg, 22);
        const [x2, y2] = pt(d.deg, 61);
        const [lx, ly] = pt(d.deg, 84);
        const col = good ? '#38bdf8' : avoid ? '#f87171' : 'rgba(148,163,184,0.34)';
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${good || avoid ? 2.2 : 1}" />
                <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${good || avoid ? 6.2 : 3}" fill="${good ? '#2563eb' : avoid ? '#dc2626' : '#334155'}" stroke="${col}" stroke-width="1.2" />
                <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="${good ? '#7dd3fc' : avoid ? '#fca5a5' : '#94a3b8'}" font-size="9" font-weight="${good || avoid ? 700 : 500}">${d.short}</text>`;
      })
      .join('')}
    <circle cx="${cx}" cy="${cy}" r="22" fill="rgba(10,18,36,0.94)" stroke="rgba(148,163,184,0.4)" stroke-width="1.2" />
    <text x="${cx}" y="${cy + 3}" text-anchor="middle" fill="#f1f5f9" font-size="8" font-weight="700">${centerLabel}</text>
    <g transform="translate(18, 200)">
      <circle cx="5" cy="-3" r="4" fill="#2563eb" /><text x="14" y="0" fill="#7dd3fc" font-size="8.5">Arah Baik</text>
      <circle cx="96" cy="-3" r="4" fill="#dc2626" /><text x="105" y="0" fill="#fca5a5" font-size="8.5">Hindari</text>
    </g>
  </svg>`;
}

export function renderSolarArcSvg(dayHours = [], daySlots = [], sunrise = '05:30', sunset = '17:50') {
  const cx = 160, cy = 122, r = 92;
  const segs = dayHours.slice(0, 12).map((h, i) => {
    const a1 = Math.PI + (i / 12) * Math.PI;
    const a2 = Math.PI + ((i + 1) / 12) * Math.PI;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const mid = (a1 + a2) / 2;
    const lx = cx + (r + 15) * Math.cos(mid);
    const ly = cy + (r + 15) * Math.sin(mid);
    const q = String(h.quality || '');
    const col = q.includes('Sangat') ? '#2563eb' : q.includes('Baik') ? '#10b981' : q.includes('Nahas') ? '#ef4444' : '#eab308';
    const range = daySlots[i] ? `${daySlots[i].start}–${daySlots[i].end}` : `Jam ${i + 1}`;
    return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-width="13">
      <title>Sa'ah ${i + 1} (${range}): ${h.planet} — ${q}</title>
    </path>
    <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" fill="#cbd5e1" font-size="8" font-weight="700">${i + 1}</text>`;
  });

  return `<svg viewBox="0 0 320 162" class="diagram-svg solar-arc-svg" role="img" aria-label="Busur 12 Jam Matahari Sa'ah">
    ${segs.join('')}
    <line x1="40" y1="${cy}" x2="280" y2="${cy}" stroke="rgba(148,163,184,0.28)" stroke-dasharray="4 3" />
    <text x="64" y="${cy + 16}" text-anchor="middle" fill="#7dd3fc" font-size="8.8" font-weight="700">Terbit ${sunrise}</text>
    <text x="160" y="${cy - 18}" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">12 SA'AH SIANG</text>
    <text x="256" y="${cy + 16}" text-anchor="middle" fill="#fbbf24" font-size="8.8" font-weight="700">Terbenam ${sunset}</text>
    <text x="160" y="${cy + 32}" text-anchor="middle" fill="#94a3b8" font-size="8">Biru/Hijau = Baik  |  Kuning = Netral  |  Merah = Waspada</text>
  </svg>`;
}

export function renderAstrolabeSkySvg(astro) {
  const sunLon = astro.data.sun.tropicalLon;
  const moonLon = astro.data.moon.tropicalLon;
  const ayan = astro.data.ayanamsaDeg;
  const pt = (deg, r) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [140 + r * Math.cos(rad), 140 + r * Math.sin(rad)];
  };
  const [sx, sy] = pt(sunLon, 90);
  const [slx, sly] = pt(sunLon + 20, 88);
  const [mx, my] = pt(moonLon, 72);
  const [ox, oy] = pt(257, 56);

  return `<svg viewBox="0 0 280 280" class="diagram-svg astrolabe-sky" role="img" aria-label="Peta Langit Presesi Tropis vs IAU 13">
    <circle cx="140" cy="140" r="128" fill="rgba(6,10,22,0.7)" stroke="rgba(148,163,184,0.4)" stroke-width="1.3" />
    <circle cx="140" cy="140" r="102" fill="none" stroke="rgba(56,189,248,0.34)" stroke-width="1" stroke-dasharray="4 3" />
    <circle cx="140" cy="140" r="56" fill="none" stroke="rgba(168,85,247,0.45)" stroke-width="1" stroke-dasharray="2 3" />
    ${Array.from({ length: 12 }, (_, i) => {
      const a = i * 30;
      const [x1, y1] = pt(a, 102);
      const [x2, y2] = pt(a, 128);
      const [lx, ly] = pt(a + 15, 115);
      const syms = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(148,163,184,0.24)" />
              <text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle" fill="#cbd5e1" font-size="10">${syms[i]}</text>`;
    }).join('')}
    <line x1="140" y1="140" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#fbbf24" stroke-width="1.4" stroke-dasharray="3 2" />
    <circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="9.5" fill="rgba(168,85,247,0.36)" stroke="#c084fc" stroke-width="1.1" />
    <text x="${ox.toFixed(1)}" y="${(oy + 3.5).toFixed(1)}" text-anchor="middle" fill="#f3e8ff" font-size="9.5">⛎</text>
    <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.8" fill="#38bdf8" stroke="#060913" stroke-width="1.2" />
    <circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="6.8" fill="#fbbf24" stroke="#060913" stroke-width="1.3" />
    <rect x="${(slx - 20).toFixed(1)}" y="${(sly - 7).toFixed(1)}" width="40" height="14" rx="4" fill="rgba(6,9,19,0.9)" stroke="rgba(251,191,36,0.55)" stroke-width="0.8" />
    <text x="${slx.toFixed(1)}" y="${(sly + 3).toFixed(1)}" text-anchor="middle" fill="#fde68a" font-size="8.5" font-weight="700">☉ ${sunLon.toFixed(0)}°</text>
    <circle cx="140" cy="140" r="38" fill="rgba(6,10,22,0.96)" stroke="rgba(148,163,184,0.5)" stroke-width="1.2" />
    <text x="140" y="136" text-anchor="middle" fill="#cbd5e1" font-size="7.8" font-weight="700">PRESESI</text>
    <text x="140" y="150" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Δ ${ayan.toFixed(2)}°</text>
  </svg>`;
}

export function renderOracleMatrixSvg({ q = 1, l = 2, bagian = 2, falBits = ['ه', 'ه', 'ه', 'ه'], accent = '#38bdf8' }) {
  const cell = 6.2, padX = 18, padY = 18;
  const cells = [];
  for (let row = 0; row < 21; row++) {
    for (let col = 0; col < 21; col++) {
      const isTarget = row + 1 === q && col + 1 === l;
      const isCross = row + 1 === q || col + 1 === l;
      cells.push(
        `<rect x="${(padX + col * cell).toFixed(1)}" y="${(padY + row * cell).toFixed(1)}" width="5" height="5" rx="1" fill="${
          isTarget ? accent : isCross ? 'rgba(56,189,248,0.34)' : 'rgba(148,163,184,0.14)'
        }" />`
      );
    }
  }
  const stones = falBits.map((b, i) => {
    const x = 166 + i * 26;
    const isH = b === 'ه';
    return `<rect x="${x}" y="58" width="21" height="28" rx="5" fill="${isH ? 'rgba(37,99,235,0.32)' : 'rgba(234,179,8,0.26)'}" stroke="${isH ? '#38bdf8' : '#fbbf24'}" stroke-width="1.2" />
            <text x="${x + 10.5}" y="77" text-anchor="middle" fill="#ffffff" font-size="12" font-family="Amiri, serif">${b}</text>`;
  });

  return `<svg viewBox="0 0 280 156" class="diagram-svg oracle-svg" role="img" aria-label="Peta Matriks 21x21 dan 4 Lemparan Fal">
    ${cells.join('')}
    <text x="82" y="12" text-anchor="middle" fill="#94a3b8" font-size="7.8" font-weight="700">MATRIKS 21×21 (${q} × ${String.fromCharCode(64 + l)})</text>
    <text x="218" y="42" text-anchor="middle" fill="#f1f5f9" font-size="8.5" font-weight="700">4 LEMPARAN FAL</text>
    ${stones.join('')}
    <text x="218" y="108" text-anchor="middle" fill="${accent}" font-size="10" font-weight="700">BAGIAN ${bagian}</text>
  </svg>`;
}

/**
 * Compact 2D Visual Widget #1 for Profile Card Left Column:
 * Side-by-side 4-Unsur Elemental Balance Wheel (Api / Tanah / Angin / Air) + Mini Lucky Direction Compass!
 */
export function renderElementalCompassMiniSvg({
  element = 'Air',
  luckyDir = 'Selatan',
  nagaEkor = 'Timur',
  nagaKepala = 'Barat',
  accent = '#38bdf8',
} = {}) {
  const normEl = String(element || '').toLowerCase();
  const elems = [
    { key: 'api', label: 'API', cx: 46, cy: 20, col: '#fb923c', sym: '▲' },
    { key: 'tanah', label: 'TANAH', cx: 74, cy: 46, col: '#facc15', sym: '◆' },
    { key: 'air', label: 'AIR', cx: 46, cy: 72, col: '#38bdf8', sym: '●' },
    { key: 'angin', label: 'ANGIN', cx: 18, cy: 46, col: '#34d399', sym: '✦' },
  ];
  const elemNodes = elems
    .map((e) => {
      const act = normEl.includes(e.key);
      return `
        ${act ? `<circle cx="${e.cx}" cy="${e.cy}" r="14.5" fill="${e.col}" opacity="0.22"/>` : ''}
        <circle cx="${e.cx}" cy="${e.cy}" r="${act ? 10.5 : 8}" fill="${act ? e.col : 'rgba(15,23,42,0.85)'}" stroke="${e.col}" stroke-width="${act ? 1.8 : 1}" opacity="${act ? 1 : 0.45}"/>
        <text x="${e.cx}" y="${e.cy + 3}" text-anchor="middle" fill="${act ? '#081020' : e.col}" font-size="${act ? 8.5 : 7.5}" font-weight="800">${e.sym}</text>
      `;
    })
    .join('');

  const dirDeg = (txt) => {
    const s = String(txt || '').toLowerCase();
    if (s.includes('timur laut')) return -45;
    if (s.includes('tenggara')) return 45;
    if (s.includes('barat daya')) return 135;
    if (s.includes('barat laut')) return -135;
    if (s.includes('utara')) return -90;
    if (s.includes('timur') || s.includes('masyriq')) return 0;
    if (s.includes('selatan')) return 90;
    if (s.includes('barat') || s.includes('maghrib')) return 180;
    return 90;
  };
  const cx2 = 166, cy2 = 46, r2 = 28;
  const goodRad = (dirDeg(luckyDir) * Math.PI) / 180;
  const ekorRad = (dirDeg(nagaEkor) * Math.PI) / 180;
  const badRad = (dirDeg(nagaKepala) * Math.PI) / 180;
  const gx = cx2 + (r2 - 4) * Math.cos(goodRad), gy = cy2 + (r2 - 4) * Math.sin(goodRad);
  const ex = cx2 + (r2 - 8) * Math.cos(ekorRad), ey = cy2 + (r2 - 8) * Math.sin(ekorRad);
  const bx = cx2 + (r2 - 5) * Math.cos(badRad), by = cy2 + (r2 - 5) * Math.sin(badRad);

  return `<svg viewBox="0 0 218 92" role="img" aria-label="Peta 4 Unsur dan Kompas Arah Mujur">
    <!-- Left: 4-Elemental Wheel -->
    <circle cx="46" cy="46" r="27" fill="rgba(15,23,42,0.55)" stroke="rgba(148,163,184,0.28)" stroke-width="1" stroke-dasharray="2.5 2.5"/>
    <line x1="26" y1="46" x2="66" y2="46" stroke="rgba(148,163,184,0.2)" stroke-width="0.9"/>
    <line x1="46" y1="26" x2="46" y2="66" stroke="rgba(148,163,184,0.2)" stroke-width="0.9"/>
    ${elemNodes}
    <text x="46" y="48.5" text-anchor="middle" fill="#f8fafc" font-size="6.8" font-weight="800">${String(element || 'AIR').toUpperCase()}</text>

    <!-- Center Divider -->
    <line x1="106" y1="14" x2="106" y2="78" stroke="rgba(148,163,184,0.2)" stroke-dasharray="2 3"/>

    <!-- Right: Mini 8-Direction Lucky Compass -->
    <circle cx="${cx2}" cy="${cy2}" r="${r2 + 5}" fill="rgba(15,23,42,0.55)" stroke="rgba(52,211,153,0.34)" stroke-width="1"/>
    <circle cx="${cx2}" cy="${cy2}" r="${r2 - 6}" fill="none" stroke="rgba(148,163,184,0.22)" stroke-dasharray="2 2"/>
    <text x="${cx2}" y="${cy2 - r2 + 1}" text-anchor="middle" fill="#94a3b8" font-size="6.8" font-weight="700">U</text>
    <text x="${cx2}" y="${cy2 + r2 + 4}" text-anchor="middle" fill="#94a3b8" font-size="6.8" font-weight="700">S</text>
    <text x="${cx2 + r2 + 4}" y="${cy2 + 2.5}" text-anchor="middle" fill="#94a3b8" font-size="6.8" font-weight="700">T</text>
    <text x="${cx2 - r2 - 4}" y="${cy2 + 2.5}" text-anchor="middle" fill="#94a3b8" font-size="6.8" font-weight="700">B</text>
    <line x1="${cx2}" y1="${cy2}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#f87171" stroke-width="1.3" stroke-dasharray="2 2" opacity="0.72"/>
    <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="2.8" fill="#f87171"/>
    <line x1="${cx2}" y1="${cy2}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#38bdf8" stroke-width="1.7" stroke-linecap="round"/>
    <circle cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="2.8" fill="#38bdf8"/>
    <line x1="${cx2}" y1="${cy2}" x2="${gx.toFixed(1)}" y2="${gy.toFixed(1)}" stroke="#34d399" stroke-width="2.3" stroke-linecap="round"/>
    <circle cx="${gx.toFixed(1)}" cy="${gy.toFixed(1)}" r="3.6" fill="#34d399"/>
    <circle cx="${cx2}" cy="${cy2}" r="3.2" fill="${accent}"/>
  </svg>`;
}

/**
 * Compact 2D Visual Widget #2 for Profile Card Left Column:
 * Side-by-side Real Lunar Phase & 28-Manazil Orbit Dot + Mini Pal Srigati Rezeki Sparkline!
 */
export function renderMoonAndWaveMiniSvg({
  moonIllumPct = 50,
  manazilNum = 1,
  palRows = [],
  peakAgeStart = 6,
  accent = '#fbbf24',
} = {}) {
  const pct = Math.max(0, Math.min(100, Number(moonIllumPct) || 0));
  const mNum = Math.max(1, Math.min(28, Number(manazilNum) || 1));
  const cx = 42, cy = 40, r = 24;
  // 28 subtle Manazil ticks + glowing active dot
  const ticks = Array.from({ length: 28 }, (_, i) => {
    const rad = (((i / 28) * 360 - 90) * Math.PI) / 180;
    const isAct = i + 1 === mNum;
    const x1 = cx + (r + 2) * Math.cos(rad), y1 = cy + (r + 2) * Math.sin(rad);
    const x2 = cx + (r + (isAct ? 7 : 4.5)) * Math.cos(rad), y2 = cy + (r + (isAct ? 7 : 4.5)) * Math.sin(rad);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isAct ? '#fde047' : 'rgba(148,163,184,0.34)'}" stroke-width="${isAct ? 2.4 : 1}"/>`;
  }).join('');
  const actRad = ((((mNum - 1) / 28) * 360 - 90) * Math.PI) / 180;
  const ax = cx + (r + 6) * Math.cos(actRad), ay = cy + (r + 6) * Math.sin(actRad);

  // Clean physically faithful Moon phase disc (0% = dark new moon, 4% = thin crescent, 50% = half, 100% = full)
  const mr = 14;
  const shadowShiftX = (pct / 100) * mr * 2.08;

  // Mini Pal Srigati Rezeki Sparkline (right side: x=92..212, y=16..66)
  const rows = Array.isArray(palRows) && palRows.length ? palRows : [{ ageStart: 0, numericScore: 4 }, { ageStart: 6, numericScore: 6 }, { ageStart: 12, numericScore: 3 }];
  const sx0 = 94, sx1 = 210, syTop = 18, syBot = 62;
  const maxS = Math.max(6, ...rows.map((r0) => Number(r0.numericScore) || 1));
  const pts = rows.map((r0, idx) => {
    const x = sx0 + (rows.length > 1 ? (idx / (rows.length - 1)) * (sx1 - sx0) : 0);
    const y = syBot - ((Number(r0.numericScore) || 1) / maxS) * (syBot - syTop);
    return { x, y, ageStart: r0.ageStart, score: r0.numericScore };
  });
  const polyLine = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `M ${pts[0].x.toFixed(1)},${syBot} L ${pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' L ')} L ${pts[pts.length - 1].x.toFixed(1)},${syBot} Z`;
  const peakPt = pts.find((p) => p.ageStart === peakAgeStart) || pts.reduce((a, b) => (b.score > a.score ? b : a), pts[0]);

  return `<svg viewBox="0 0 218 82" role="img" aria-label="Fase Bulan Riil dan Gelombang Siklus Rezeki">
    <defs>
      <clipPath id="miniMoonClip_${mNum}_${pct}"><circle cx="${cx}" cy="${cy}" r="${mr}"/></clipPath>
      <linearGradient id="miniWaveGrad_${mNum}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0.02"/>
      </linearGradient>
    </defs>

    <!-- Left: 28-Manazil Ring + Real Illuminated Moon -->
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(15,23,42,0.72)" stroke="rgba(56,189,248,0.3)" stroke-width="1"/>
    ${ticks}
    <circle cx="${cx}" cy="${cy}" r="${mr}" fill="#0f172a" stroke="rgba(253,224,71,0.45)" stroke-width="1"/>
    <g clip-path="url(#miniMoonClip_${mNum}_${pct})">
      <circle cx="${cx}" cy="${cy}" r="${mr}" fill="#fde68a"/>
      <circle cx="${(cx - shadowShiftX).toFixed(1)}" cy="${cy}" r="${(mr * 1.01).toFixed(1)}" fill="#0b1326"/>
    </g>
    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.2" fill="#fde047"/>
    <text x="${cx}" y="77" text-anchor="middle" fill="#cbd5e1" font-size="6.8" font-weight="700">BULAN ${pct}% ✦ #${mNum}</text>

    <!-- Center Divider -->
    <line x1="84" y1="12" x2="84" y2="72" stroke="rgba(148,163,184,0.2)" stroke-dasharray="2 3"/>

    <!-- Right: Mini Pal Srigati Rezeki Wave Sparkline -->
    <text x="152" y="11" text-anchor="middle" fill="#cbd5e1" font-size="6.8" font-weight="700">GELOMBANG REZEKI 108 THN</text>
    <line x1="${sx0}" y1="${syBot}" x2="${sx1}" y2="${syBot}" stroke="rgba(148,163,184,0.25)" stroke-width="0.9"/>
    <path d="${areaPath}" fill="url(#miniWaveGrad_${mNum})"/>
    <polyline points="${polyLine}" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="4.2" fill="#fde047" stroke="#081020" stroke-width="1.2"/>
    <text x="${sx0}" y="75" text-anchor="start" fill="#94a3b8" font-size="6.3">0 th</text>
    <text x="152" y="75" text-anchor="middle" fill="#fde68a" font-size="6.5" font-weight="700">★ Puncak ${peakPt.ageStart}–${peakPt.ageStart + 6} th</text>
    <text x="${sx1}" y="75" text-anchor="end" fill="#94a3b8" font-size="6.3">108</text>
  </svg>`;
}

/**
 * 2D Vector Mini-Visualization: 28 Manāzil Lunar Station Ring + Real Birth Moon Phase + Opposite Raqīb Marker
 * (Distinct from Pal Srigati back chart — fills front card left column with real astronomical/kitab insight!)
 */
export function renderMiniManazilPhaseSvg({
  moonIllumPct = 50,
  manazilNum = 12,
  raqibNum = 26,
  rating = 'mumtazij',
  accent = '#818cf8',
} = {}) {
  const cx = 44, cy = 40, ringR = 27, moonR = 12.5;
  const pct = Math.max(0, Math.min(100, Number(moonIllumPct) || 50));
  const mNum = Math.max(1, Math.min(28, Number(manazilNum) || 1));
  const rNum = Math.max(1, Math.min(28, Number(raqibNum) || (((mNum - 1 + 14) % 28) + 1)));
  const activeAng = ((mNum - 1) / 28) * Math.PI * 2 - Math.PI / 2;
  const raqibAng = ((rNum - 1) / 28) * Math.PI * 2 - Math.PI / 2;
  const ax = cx + ringR * Math.cos(activeAng);
  const ay = cy + ringR * Math.sin(activeAng);
  const rx = cx + ringR * Math.cos(raqibAng);
  const ry = cy + ringR * Math.sin(raqibAng);
  const shadowShift = ((pct - 50) / 50) * moonR * 1.45;
  const statusCol = rating === 'saad' ? '#34d399' : rating === 'nahs' ? '#fb7185' : '#fbbf24';
  const statusLbl = rating === 'saad' ? 'SA‘D (BAIK)' : rating === 'nahs' ? 'NAḤS (WASPADA)' : 'MUMTAZIJ (SEDANG)';

  const ticks = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
    const isHit = i + 1 === mNum;
    const isOpp = i + 1 === rNum;
    const r0 = isHit ? ringR - 4.5 : ringR - 2.5;
    const r1 = isHit ? ringR + 3.5 : ringR + 2;
    const col = isHit ? '#fde047' : isOpp ? '#38bdf8' : 'rgba(148,163,184,0.34)';
    return `<line x1="${(cx + r0 * Math.cos(a)).toFixed(1)}" y1="${(cy + r0 * Math.sin(a)).toFixed(1)}" x2="${(cx + r1 * Math.cos(a)).toFixed(1)}" y2="${(cy + r1 * Math.sin(a)).toFixed(1)}" stroke="${col}" stroke-width="${isHit ? 2 : 0.9}" />`;
  }).join('');

  return `<svg viewBox="0 0 218 82" class="mini-visual-svg" role="img" aria-label="Cakram 28 Manazil dan Fase Bulan Lahir">
    <circle cx="${cx}" cy="${cy}" r="${ringR}" fill="rgba(15,23,42,0.72)" stroke="rgba(129,140,248,0.35)" stroke-width="1"/>
    ${ticks}
    <line x1="${ax.toFixed(1)}" y1="${ay.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="rgba(148,163,184,0.28)" stroke-width="0.9" stroke-dasharray="2 2"/>
    <defs><clipPath id="mzMiniClip_${mNum}"><circle cx="${cx}" cy="${cy}" r="${moonR}"/></clipPath></defs>
    <g clip-path="url(#mzMiniClip_${mNum})">
      <circle cx="${cx}" cy="${cy}" r="${moonR}" fill="#fde68a"/>
      <circle cx="${(cx - shadowShift).toFixed(1)}" cy="${cy}" r="${(moonR * 1.02).toFixed(1)}" fill="#0b1326"/>
    </g>
    <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="3.4" fill="#fde047" stroke="#081020" stroke-width="1"/>
    <circle cx="${rx.toFixed(1)}" cy="${ry.toFixed(1)}" r="2.6" fill="#38bdf8"/>

    <!-- Right telemetry column -->
    <text x="86" y="18" fill="#c4b5fd" font-size="7.2" font-weight="800" letter-spacing="0.06em">MANĀZIL BULAN #${mNum}/28</text>
    <rect x="86" y="24" width="124" height="15" rx="7.5" fill="rgba(15,23,42,0.72)" stroke="${statusCol}" stroke-width="0.9"/>
    <circle cx="95" cy="31.5" r="3" fill="${statusCol}"/>
    <text x="103" y="34" fill="#f8fafc" font-size="7.2" font-weight="700">${statusLbl}</text>
    <text x="86" y="52" fill="#e2e8f0" font-size="7.4" font-weight="600">✦ Cahaya Bulan: <tspan fill="#fde68a" font-weight="800">${pct}%</tspan></text>
    <text x="86" y="65" fill="#94a3b8" font-size="7.1">✦ Raqīb (Lawan): <tspan fill="#7dd3fc" font-weight="700">#${rNum}</tspan></text>
    <line x1="86" y1="73" x2="210" y2="73" stroke="${accent}" stroke-opacity="0.32" stroke-width="1"/>
  </svg>`;
}

/**
 * 2D Vector Mini-Visualization: 7-Day Nusantara Rhythm Strip (Lucky vs Caution Day) + 3 Kitab Cycle Gauges
 * (Zero duplication with Radar or Pal Srigati — gives an immediate visual dashboard of daily rhythm & Wuku/Lauh!)
 */
export function renderWeeklyRhythmAndMetersSvg({
  luckyDay = 'Senin',
  badDay = 'Selasa',
  wukuNum = 30,
  wukuName = 'Watugunung',
  isHayat = true,
  namaScore = 80,
  rakamScore = 70,
  accent = '#fbbf24',
} = {}) {
  const days = [
    { key: 'ahad', alt: 'minggu', lbl: 'Ah' },
    { key: 'senin', alt: 'isnin', lbl: 'Sn' },
    { key: 'selasa', alt: 'tsulatsa', lbl: 'Sl' },
    { key: 'rabu', alt: 'arba', lbl: 'Rb' },
    { key: 'kamis', alt: 'khamis', lbl: 'Km' },
    { key: 'jum', alt: 'jumaat', lbl: 'Jm' },
    { key: 'sabtu', alt: 'sabt', lbl: 'Sb' },
  ];
  const lStr = String(luckyDay || '').toLowerCase();
  const bStr = String(badDay || '').toLowerCase();
  const hitDay = (s, d) => s.includes(d.key) || s.includes(d.alt);

  const dayCells = days.map((d, i) => {
    const x = 4 + i * 30.2;
    const isGood = hitDay(lStr, d);
    const isBad = !isGood && hitDay(bStr, d);
    const fill = isGood ? 'rgba(16,185,129,0.28)' : isBad ? 'rgba(244,63,94,0.26)' : 'rgba(148,163,184,0.10)';
    const stroke = isGood ? '#34d399' : isBad ? '#fb7185' : 'rgba(148,163,184,0.25)';
    const textCol = isGood ? '#6ee7b7' : isBad ? '#fda4af' : '#cbd5e1';
    return `<rect x="${x.toFixed(1)}" y="14" width="26.5" height="20" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="${isGood || isBad ? 1.2 : 0.7}"/>
      <text x="${(x + 13.25).toFixed(1)}" y="27" text-anchor="middle" fill="${textCol}" font-size="8" font-weight="${isGood || isBad ? 800 : 600}">${d.lbl}</text>`;
  }).join('');

  const wPct = Math.max(8, Math.min(100, Math.round((Number(wukuNum) / 30) * 100)));
  const rPct = Math.max(12, Math.min(100, Number(rakamScore) || 65));
  const nPct = Math.max(12, Math.min(100, Number(namaScore) || 70));
  const bars = [
    { lbl: `Wuku ${String(wukuName).slice(0, 11)} (${wukuNum}/30)`, pct: wPct, col: '#fbbf24', y: 49 },
    { lbl: `Selaras Nama (${nPct}%)`, pct: nPct, col: '#38bdf8', y: 63 },
    isHayat === null
      ? { lbl: `Pancasuda (${rPct}%)`, pct: rPct, col: '#a78bfa', y: 77 }
      : { lbl: isHayat ? 'Lauh al-Hayat (Aktif)' : 'Lauh al-Mamat (Waspada)', pct: isHayat ? Math.max(76, rPct) : Math.min(48, rPct), col: isHayat ? '#34d399' : '#fb7185', y: 77 },
  ];

  const barHtml = bars.map((b) => {
    const bw = Math.round((b.pct / 100) * 98);
    return `<text x="4" y="${b.y}" fill="#cbd5e1" font-size="6.9" font-weight="600">${b.lbl}</text>
      <rect x="114" y="${b.y - 6.5}" width="98" height="6.5" rx="3.2" fill="rgba(148,163,184,0.16)"/>
      <rect x="114" y="${b.y - 6.5}" width="${bw}" height="6.5" rx="3.2" fill="${b.col}"/>`;
  }).join('');

  return `<svg viewBox="0 0 218 86" class="mini-visual-svg" role="img" aria-label="Ritme 7 Hari dan Meteran Siklus Kitab">
    <text x="4" y="9" fill="#94a3b8" font-size="6.8" font-weight="700" letter-spacing="0.05em">RITME 7 HARI: <tspan fill="#6ee7b7">● BAIK</tspan>  <tspan fill="#fda4af">● WASPADA</tspan></text>
    ${dayCells}
    ${barHtml}
  </svg>`;
}

/**
 * Special Compact Vector Emblem for the 4-Tier Figure Accuracy Badge (Distinct geometric jewel icon — NOT figure avatar!)
 */
export function renderAccuracyEmblemSvg(code = 'complete') {
  if (code === 'complete') {
    return `<svg class="acc-ico" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M8 1.5 13.5 3.6v4.2c0 3.2-2.2 5.7-5.5 6.8C4.7 13.5 2.5 11 2.5 7.8V3.6Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M5.6 8.1 7.2 9.7 10.6 6.2" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (code === 'mother') {
    return `<svg class="acc-ico" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><path d="M8 13.7S2.3 10.1 2.3 6A3.2 3.2 0 0 1 8 4a3.2 3.2 0 0 1 5.7 2c0 4.1-5.7 7.7-5.7 7.7Z" fill="currentColor" fill-opacity="0.24" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>`;
  }
  if (code === 'father') {
    return `<svg class="acc-ico" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><circle cx="6.2" cy="8" r="3.2" fill="currentColor" fill-opacity="0.20" stroke="currentColor" stroke-width="1.4"/><path d="M9.4 8h4.6M12.2 8v2.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  }
  return `<svg class="acc-ico" viewBox="0 0 16 16" width="11" height="11" aria-hidden="true"><circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2.4 2"/><circle cx="8" cy="8" r="2" fill="currentColor"/></svg>`;
}

/**
 * 2D EDITORIAL VECTOR PORTRAIT STUDIO (3,000+ Unique Vector Faces + Bespoke Hand-Crafted Iconic Portraits!)
 * - Respectful Adab Rule: Prophets & Maryam (Bunda Maria) strictly render a radiant 8-point celestial star lantern (ZERO face depiction).
 * - Flagship figures (Yudhoyono, Lincoln, Kartini, Anies Baswedan, Soekarno, Habibie, Jokowi, Prabowo, Gus Dur, Cut Nyak Dien,
 *   Ada Lovelace, Einstein, Ronaldo, Messi, Ariel, Bergek, Rafly, Arijit, Shreya, Lisa, Jobs, Musk, etc.) render recognizable 2D editorial portraits!
 * - All 25,475+ figures get deterministic, unique 2D illustrated face portraits (skin, hair/hijab/peci, glasses, beard, wardrobe & luminous dual-theme aura).
 */
export const FIGURE_PORTRAIT_COMBINATIONS = 3840;
export const EDITORIAL_FILLER_ART_TOTAL = 2400;

function pickSafe(arr, unsignedInt) {
  return arr[((unsignedInt >>> 0) % arr.length + arr.length) % arr.length];
}

// Compact audited portrait palettes (indexed 1-to-1 with web-app/assets/data/verified-figures.json `vp` field!)
const VP_SKINS = [
  '#f7dac6', // 0: very fair (Nordic/Korean/Western)
  '#f4ceb6', // 1: fair warm (East Asian / Chinese-Indo / Euro)
  '#ecc09f', // 2: light warm (Med / Eurasian / Indo)
  '#e2b18a', // 3: warm Nusantara / Arab / Latino
  '#d79f76', // 4: medium tan (Indo / South Asian / MENA)
  '#c58a60', // 5: rich tan (South Asian / North African)
  '#9e6847', // 6: warm brown (African-American / Mixed)
  '#7c4d33', // 7: deep rich brown (Sub-Saharan African)
];

const VP_HAIRS = [
  '#1b1918', // 0: jet black
  '#2c2019', // 1: espresso dark brown
  '#463022', // 2: rich chestnut brown
  '#6e472b', // 3: warm light brown / auburn
  '#9a6b3b', // 4: honey brunette / caramel
  '#d8ae5e', // 5: golden blonde
  '#ecd286', // 6: platinum blonde
  '#c9773b', // 7: ginger / strawberry blonde
  '#64748b', // 8: salt-and-pepper silver-dark
  '#cbd5e1', // 9: dignified silver-white
];

const VP_HIJABS = [
  '#0f766e', // 0: emerald teal
  '#1d4ed8', // 1: royal sapphire
  '#be185d', // 2: rose crimson
  '#6d28d9', // 3: royal plum
  '#b45309', // 4: warm gold-amber
  '#047857', // 5: deep forest green
  '#334155', // 6: classic slate
  '#9f1239', // 7: burgundy maroon
];

export function decodePortraitVp(vpStr) {
  const s = String(vpStr || '').trim();
  if (!s) return null;
  if (s.startsWith('S:')) {
    return { kind: 'sacred-star', sacredKey: s.slice(2).toLowerCase() };
  }
  const parts = s.split(',');
  if (parts.length < 7) return null;
  const [sk, hr, st, at, bd, gl, bg, hj] = parts;
  return {
    skin: VP_SKINS[Number(sk)] || VP_SKINS[2],
    hair: VP_HAIRS[Number(hr)] || VP_HAIRS[1],
    style: st || 'sidepart',
    attire: at || 'suit-blue',
    beard: !bd || bd === '0' ? 'none' : bd,
    glasses: !gl || gl === '0' ? 'none' : gl,
    bgIdx: Number.isFinite(Number(bg)) ? Number(bg) : 0,
    hijabCol: hj !== undefined && hj !== '' ? (VP_HIJABS[Number(hj)] || VP_HIJABS[0]) : undefined,
  };
}

// 23 Distinct Radiant Celestial Emblems for Prophets, Bunda Maria, Khulafaur Rasyidin & Ahlul Bait (ZERO face depiction — glowing divine light!)
function renderRadiantProphetEmblem(nameLower, softL, deepL, glowD, brightD, accent) {
  let glyph = '';
  let haloCol = '#fbbf24';
  if (/muhammad|ahmad/.test(nameLower)) {
    // 12-Ray Radiant Nur Sunburst Lantern (Nabi Muhammad SAW)
    haloCol = '#fde047';
    glyph = `<g class="prophet-rays">
        <path d="M21 3.5v4.2M21 34.3v4.2M3.5 21h4.2M34.3 21h4.2M8.6 8.6l3 3M30.4 30.4l3 3M33.4 8.6l-3 3M11.6 30.4l-3 3" stroke="#fde047" stroke-width="1.5" stroke-linecap="round"/>
      </g>
      <polygon points="21,7.5 24.2,15.5 32.8,15.8 26,21 28.4,29.5 21,24.6 13.6,29.5 16,21 9.2,15.8 17.8,15.5" fill="rgba(254,240,138,0.28)" stroke="#fde047" stroke-width="1.45" stroke-linejoin="round"/>
      <circle cx="21" cy="20.2" r="4.2" fill="#fef08a" stroke="#10b981" stroke-width="1.3"/>`;
  } else if (/ibrahim|abram|khalil/.test(nameLower)) {
    // Glowing Sanctuary Beacon Cube & Star (Nabi Ibrahim AS)
    haloCol = '#f59e0b';
    glyph = `<rect x="13.5" y="15.5" width="15" height="14.5" rx="2" fill="rgba(251,191,36,0.24)" stroke="#fde68a" stroke-width="1.5"/>
      <path d="M13.5 19.5h15" stroke="#fbbf24" stroke-width="1.6"/>
      <polygon points="21,6.5 22.8,11 27.5,11.4 23.8,14 25,18.2 21,15.8 17,18.2 18.2,14 14.5,11.4 19.2,11" fill="#fef08a"/>`;
  } else if (/musa/.test(nameLower)) {
    // Radiant Pillar of Light & Parted Twin Waves (Nabi Musa AS)
    haloCol = '#38bdf8';
    glyph = `<path d="M7.5 26q4.5-4 8.5 0M26 26q4-4 8.5 0M8.5 30.5q4-3 7.5 0M26 30.5q3.5-3 7.5 0" fill="none" stroke="#7dd3fc" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M21 7v25" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="21" cy="11" r="4" fill="#fde047" opacity="0.88"/>`;
  } else if (/harun/.test(nameLower)) {
    // Radiant Twin-Flame Peace Ring (Nabi Harun AS)
    haloCol = '#fbbf24';
    glyph = `<circle cx="21" cy="21" r="11.5" fill="none" stroke="#fde68a" stroke-width="1.35"/>
      <path d="M21 9c3.2 4.6 3.2 9.4 0 14-3.2-4.6-3.2-9.4 0-14Z" fill="#fef08a" stroke="#f59e0b" stroke-width="1.1"/>
      <path d="M13 28.5q8-3.8 16 0" fill="none" stroke="#fde68a" stroke-width="1.5" stroke-linecap="round"/>`;
  } else if (/yahya/.test(nameLower)) {
    // Pure Dewdrop Sapphire Halo & Star (Nabi Yahya AS)
    haloCol = '#38bdf8';
    glyph = `<circle cx="21" cy="21" r="12" fill="none" stroke="#bae6fd" stroke-width="1.25" stroke-dasharray="2.5 2.5"/>
      <path d="M21 10.5c4.2 5.4 6 8.8 6 12.2a6 6 0 1 1-12 0c0-3.4 1.8-6.8 6-12.2Z" fill="#7dd3fc" fill-opacity="0.45" stroke="#fde68a" stroke-width="1.35"/>
      <circle cx="21" cy="22" r="2.6" fill="#fef08a"/>`;
  } else if (/isa\b|yesus|jesus/.test(nameLower)) {
    // Glowing Celestial Halo & Olive Peace Star (Nabi Isa AS)
    haloCol = '#34d399';
    glyph = `<circle cx="21" cy="19" r="10.5" fill="none" stroke="#fde68a" stroke-width="1.4" stroke-dasharray="3 2.5"/>
      <path d="M13 27c3.5-5 8-7.5 16-8.5-2.5 5-6.5 9-16 8.5Z" fill="#6ee7b7" fill-opacity="0.45" stroke="#a7f3d0" stroke-width="1.35"/>
      <circle cx="21" cy="15.5" r="3.4" fill="#fef08a"/>`;
  } else if (/nuh/.test(nameLower)) {
    // Glowing Ark Crescent Over Starlit Waves (Nabi Nuh AS)
    haloCol = '#60a5fa';
    glyph = `<path d="M10 22c3.5 5.2 18.5 5.2 22 0H10Z" fill="#fde68a" fill-opacity="0.35" stroke="#fde68a" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M21 10v12M21 11l6.5 4.5-6.5 2.5" fill="none" stroke="#fef08a" stroke-width="1.45" stroke-linecap="round"/>
      <path d="M8 29.5q6.5-3 13 0t13 0" fill="none" stroke="#7dd3fc" stroke-width="1.7" stroke-linecap="round"/>`;
  } else if (/yusuf/.test(nameLower)) {
    // Luminous Full Moon Crown & 11 Orbiting Stars (QS. Yusuf: 4!)
    haloCol = '#c084fc';
    glyph = `<circle cx="21" cy="21" r="6.2" fill="#fef08a" stroke="#fbbf24" stroke-width="1.3"/>
      <circle cx="21" cy="21" r="12.5" fill="none" stroke="#e9d5ff" stroke-width="1" stroke-dasharray="2 3.2"/>
      ${Array.from({ length: 11 }, (_, i) => {
        const a = (i * 360 / 11 - 90) * Math.PI / 180;
        return `<circle cx="${(21 + 12.5 * Math.cos(a)).toFixed(1)}" cy="${(21 + 12.5 * Math.sin(a)).toFixed(1)}" r="1.25" fill="#fef9c3"/>`;
      }).join('')}`;
  } else if (/daud/.test(nameLower)) {
    // Radiant 6-Point Star of Wisdom & Acoustic Halo (Nabi Daud AS)
    haloCol = '#fbbf24';
    glyph = `<polygon points="21,8 31,26 11,26" fill="none" stroke="#fde68a" stroke-width="1.45" stroke-linejoin="round"/>
      <polygon points="21,34 31,16 11,16" fill="none" stroke="#fcd34d" stroke-width="1.45" stroke-linejoin="round"/>
      <circle cx="21" cy="21" r="3.2" fill="#fef08a"/>`;
  } else if (/sulaiman/.test(nameLower)) {
    // Glowing Interlaced Octagram Royal Seal (Nabi Sulaiman AS)
    haloCol = '#f59e0b';
    glyph = `<rect x="12.5" y="12.5" width="17" height="17" rx="2" fill="rgba(251,191,36,0.22)" stroke="#fde68a" stroke-width="1.4"/>
      <rect x="12.5" y="12.5" width="17" height="17" rx="2" transform="rotate(45 21 21)" fill="rgba(245,158,11,0.22)" stroke="#fef08a" stroke-width="1.4"/>
      <circle cx="21" cy="21" r="3.5" fill="#fef08a"/>`;
  } else if (/adam/.test(nameLower)) {
    // Radiant Dawn Horizon & Light Crown (Nabi Adam AS)
    haloCol = '#34d399';
    glyph = `<circle cx="21" cy="22" r="7.2" fill="#fde68a" opacity="0.88"/>
      <path d="M7 29.5h28" stroke="#6ee7b7" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M21 7v5M11.5 11.5l3.2 3.2M30.5 11.5l-3.2 3.2" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/>`;
  } else if (/yunus/.test(nameLower)) {
    // Luminous Deep-Sea Pearl Crescent (Nabi Yunus AS)
    haloCol = '#22d3ee';
    glyph = `<path d="M24 10a10 10 0 1 0 7 17.2A8 8 0 1 1 24 10Z" fill="#fde68a"/>
      <path d="M8 29q6.5-3.2 13 0t13 0" fill="none" stroke="#67e8f9" stroke-width="1.7" stroke-linecap="round"/>
      <circle cx="24.5" cy="18.5" r="2.2" fill="#ffffff"/>`;
  } else if (/maria|maryam/.test(nameLower)) {
    // Pure Luminous Lotus & Sapphire-Gold Halo (Siti Maryam / Bunda Maria)
    haloCol = '#93c5fd';
    glyph = `<circle cx="21" cy="21" r="12.5" fill="none" stroke="#fde68a" stroke-width="1.2" stroke-dasharray="2.5 2.5"/>
      <path d="M21 10c3.6 4.5 3.6 10.5 0 15-3.6-4.5-3.6-10.5 0-15Z" fill="#bfdbfe" stroke="#fde68a" stroke-width="1.3"/>
      <path d="M12.5 25c3.5-2.8 7-2.8 8.5 0 1.5-2.8 5-2.8 8.5 0-3 3.5-6 4.5-8.5 4.5s-5.5-1-8.5-4.5Z" fill="#fde68a" fill-opacity="0.65"/>`;
  } else if (/abubakar|abu bakar/.test(nameLower)) {
    // Ash-Shiddiq Emerald-Gold Star of Truth (Sayyidina Abu Bakar RA)
    haloCol = '#10b981';
    glyph = `<polygon points="21,8 24.5,16.5 33.5,17 26.5,22.8 28.8,31.5 21,26.8 13.2,31.5 15.5,22.8 8.5,17 17.5,16.5" fill="rgba(16,185,129,0.28)" stroke="#fde68a" stroke-width="1.4" stroke-linejoin="round"/>
      <circle cx="21" cy="21" r="4.2" fill="#fef08a"/>`;
  } else if (/umar/.test(nameLower)) {
    // Al-Faruq Radiant Balance & Golden Crescent (Sayyidina Umar bin Khattab RA)
    haloCol = '#f59e0b';
    glyph = `<path d="M21 8.5v22M12 14.5h18M12 14.5l-2.5 5.5h5ZM30 14.5l-2.5 5.5h5ZM16 30.5h10" fill="none" stroke="#fde68a" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="21" cy="11.5" r="2.6" fill="#fef08a"/>`;
  } else if (/utsman|uthman/.test(nameLower)) {
    // Dzun-Nurain Twin Luminous Lanterns (Sayyidina Utsman bin Affan RA)
    haloCol = '#38bdf8';
    glyph = `<circle cx="15.5" cy="21" r="5.4" fill="rgba(254,240,138,0.28)" stroke="#fde68a" stroke-width="1.35"/>
      <circle cx="26.5" cy="21" r="5.4" fill="rgba(125,211,252,0.28)" stroke="#7dd3fc" stroke-width="1.35"/>
      <circle cx="15.5" cy="21" r="2" fill="#fef08a"/><circle cx="26.5" cy="21" r="2" fill="#ffffff"/>`;
  } else if (/\bali\b/.test(nameLower)) {
    // Bab al-Ilm Radiant Gate & Twin Star Rays (Sayyidina Ali bin Abi Thalib RA)
    haloCol = '#60a5fa';
    glyph = `<path d="M12.5 31V18a8.5 8.5 0 0 1 17 0v13" fill="rgba(96,165,250,0.22)" stroke="#fde68a" stroke-width="1.5" stroke-linecap="round"/>
      <polygon points="21,13 22.8,18.2 28,20 22.8,21.8 21,27 19.2,21.8 14,20 19.2,18.2" fill="#fef08a"/>`;
  } else if (/fatimah|fatima/.test(nameLower)) {
    // Az-Zahra Luminous Pearl Blossom & Rose-Gold Halo (Sayyidah Fatimah RA)
    haloCol = '#f472b6';
    glyph = `<circle cx="21" cy="21" r="12" fill="none" stroke="#fbcfe8" stroke-width="1.2" stroke-dasharray="2.5 2.5"/>
      <path d="M21 10.5c3 4 3 8.5 0 10.5-3-2-3-6.5 0-10.5ZM21 31.5c3-4 3-8.5 0-10.5-3 2-3 6.5 0 10.5ZM10.5 21c4-3 8.5-3 10.5 0-2 3-6.5 3-10.5 0ZM31.5 21c-4-3-8.5-3-10.5 0 2 3 6.5 3 10.5 0Z" fill="#fbcfe8" fill-opacity="0.55" stroke="#fde68a" stroke-width="1.15"/>
      <circle cx="21" cy="21" r="2.8" fill="#fef08a"/>`;
  } else if (/aisyah|aisha/.test(nameLower)) {
    // Al-Humaira Luminous Crescent & Wisdom Star (Ummul Mukminin Aisyah RA)
    haloCol = '#fb7185';
    glyph = `<path d="M23.5 10.5a9.8 9.8 0 1 0 6.5 17A7.8 7.8 0 1 1 23.5 10.5Z" fill="#fde68a"/>
      <polygon points="26.5,14 27.6,17 30.8,17.2 28.2,19 29.2,22 26.5,20.2 23.8,22 24.8,19 22.2,17.2 25.4,17" fill="#fecdd3"/>`;
  } else if (/husain|hasan/.test(nameLower)) {
    // Ahlul Bait Ruby-Emerald Crescent & 8-Ray Star (Sayyidina Husain / Hasan RA)
    haloCol = '#34d399';
    glyph = `<circle cx="21" cy="21" r="11.5" fill="rgba(52,211,153,0.18)" stroke="#fde68a" stroke-width="1.3"/>
      <path d="M22.5 12.5a7.8 7.8 0 1 0 5.5 13.5 6.4 6.4 0 1 1-5.5-13.5Z" fill="#fef08a"/>
      <circle cx="24.5" cy="18.5" r="2.3" fill="#6ee7b7"/>`;
  } else {
    // Distinct Radiant Prophetic Beacon Star (Ismail, Ishaq, Yaqub, Ayub, Idris, etc.)
    haloCol = '#fcd34d';
    glyph = `<circle cx="21" cy="21" r="11" fill="rgba(253,224,71,0.16)" stroke="#fde68a" stroke-width="1.3"/>
      <polygon points="21,7.5 24,17.5 34.5,21 24,24.5 21,34.5 18,24.5 7.5,21 18,17.5" fill="#fef08a" stroke="#f59e0b" stroke-width="1.1" stroke-linejoin="round"/>
      <circle cx="21" cy="21" r="2.8" fill="#ffffff"/>`;
  }

  let gh = 2166136261;
  for (let i = 0; i < nameLower.length; i++) {
    gh ^= nameLower.charCodeAt(i);
    gh = Math.imul(gh, 16777619);
  }
  const gradId = `prG_${nameLower.replace(/[^a-z]/g, '').slice(0, 6)}_${(gh >>> 0).toString(36)}`;

  return `<span class="tokoh-avatar-2d prophet-radiant-emblem" style="--prophet-glow:${haloCol};--av-bg-l:radial-gradient(circle at 50% 45%,#fef9c3 0%,#fde68a55 58%,#1e293b 100%);--av-bg-d:radial-gradient(circle at 50% 45%,${haloCol}44 0%,rgba(12,22,48,0.96) 75%);--av-ring-l:${haloCol}aa;--av-ring-d:${haloCol}bb" aria-hidden="true">
    <svg viewBox="0 0 42 42" width="36" height="36">
      <defs><radialGradient id="${gradId}" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${haloCol}" stop-opacity="0.45"/><stop offset="100%" stop-color="${haloCol}" stop-opacity="0"/></radialGradient></defs>
      <circle cx="21" cy="21" r="19" fill="url(#${gradId})"/>
      ${glyph}
    </svg>
  </span>`;
}

// Comprehensive Hand-Audited 2D Editorial Portrait Presets (All 72 Curated Flagship Figures + Top Stars!)
function matchPortraitPreset(nameLower, catLower) {
  if (/\bnabi\s+[a-z]|rasulullah|muhammad saw|bunda maria|siti maryam|maryam binti/.test(nameLower) || /para nabi/.test(catLower)) {
    return { kind: 'sacred-star' };
  }
  // ── Indonesian Founders, Presidents & National Heroes ──
  if (/habibie/.test(nameLower)) return { skin: '#e1af88', hair: '#64748b', style: 'peci', beard: 'none', glasses: 'square', attire: 'suit-blue', bgIdx: 0 };
  if (/soekarno|sukarno/.test(nameLower)) return { skin: '#dba47c', hair: '#1a1a1d', style: 'peci', beard: 'none', glasses: 'round', attire: 'safari', bgIdx: 6 };
  if (/\bhatta\b/.test(nameLower)) return { skin: '#dca880', hair: '#27272a', style: 'peci', beard: 'none', glasses: 'round', attire: 'suit-blue', bgIdx: 0 };
  if (/kartini|dewi sartika/.test(nameLower)) return { skin: '#e3b38c', hair: '#1c1816', style: 'konde', beard: 'none', glasses: 'none', attire: 'kebaya', bgIdx: 3 };
  if (/ki hajar|dewantara/.test(nameLower)) return { skin: '#d9a47c', hair: '#27272a', style: 'blangkon', beard: 'mustache', glasses: 'none', attire: 'batik', bgIdx: 6 };
  if (/sudirman/.test(nameLower)) return { skin: '#d6a078', hair: '#1f2023', style: 'peci', beard: 'none', glasses: 'none', attire: 'safari', bgIdx: 6 };
  if (/hamka/.test(nameLower)) return { skin: '#dfa980', hair: '#64748b', style: 'peci', beard: 'none', glasses: 'rect', attire: 'shirt-white', bgIdx: 2 };
  if (/tan malaka/.test(nameLower)) return { skin: '#d8a37b', hair: '#1f2124', style: 'sidepart', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 7 };
  if (/gus dur|abdurrahman wahid/.test(nameLower)) return { skin: '#d8a179', hair: '#374151', style: 'peci', beard: 'none', glasses: 'thick', attire: 'batik', bgIdx: 2 };
  if (/chairil anwar/.test(nameLower)) return { skin: '#d9a57d', hair: '#1c1a19', style: 'indie', beard: 'none', glasses: 'none', attire: 'shirt-white', bgIdx: 5 };
  if (/megawati/.test(nameLower)) return { skin: '#e0ae87', hair: '#33241c', style: 'bob-vol', beard: 'none', glasses: 'none', attire: 'kebaya', bgIdx: 9 };
  if (/yudhoyono|\bsby\b/.test(nameLower)) return { skin: '#dba77f', hair: '#3b3f46', style: 'sidepart-silver', beard: 'none', glasses: 'none', attire: 'suit-redtie', bgIdx: 0 };
  if (/jokowi|joko widodo/.test(nameLower)) return { skin: '#d8a27a', hair: '#1e1f22', style: 'peci', beard: 'none', glasses: 'none', attire: 'shirt-white', bgIdx: 2 };
  if (/prabowo/.test(nameLower)) return { skin: '#e2b28b', hair: '#2a2d34', style: 'peci', beard: 'none', glasses: 'none', attire: 'safari', bgIdx: 6 };
  if (/diponegoro/.test(nameLower)) return { skin: '#d9a47c', hair: '#1e1c1a', style: 'turban', beard: 'trim', glasses: 'none', attire: 'shirt-white', bgIdx: 3 };
  if (/cut nyak|cut meutia|malahayati/.test(nameLower)) return { skin: '#deb089', hair: '#1e1b18', style: 'selendang', beard: 'none', glasses: 'none', attire: 'aceh-gold', bgIdx: 3 };
  if (/ahmad dahlan/.test(nameLower)) return { skin: '#dba67e', hair: '#272422', style: 'turban', beard: 'trim', glasses: 'none', attire: 'shirt-white', bgIdx: 2 };
  if (/hasyim asy/.test(nameLower)) return { skin: '#d8a27a', hair: '#3f3f46', style: 'turban', beard: 'full', glasses: 'none', attire: 'shirt-white', bgIdx: 2 };
  if (/sjahrir/.test(nameLower)) return { skin: '#e1af87', hair: '#1f2124', style: 'sidepart', beard: 'none', glasses: 'round', attire: 'suit-blue', bgIdx: 0 };
  if (/pramoedya/.test(nameLower)) return { skin: '#d8a27a', hair: '#94a3b8', style: 'sidepart-silver', beard: 'none', glasses: 'round', attire: 'jacket-dark', bgIdx: 7 };
  if (/quraish shihab/.test(nameLower)) return { skin: '#e4b792', hair: '#cbd5e1', style: 'peci', beard: 'trim', glasses: 'rect', attire: 'shirt-white', bgIdx: 2 };
  if (/ma.?ruf amin/.test(nameLower)) return { skin: '#dba67e', hair: '#e2e8f0', style: 'peci', beard: 'full', glasses: 'rect', attire: 'shirt-white', bgIdx: 2 };
  if (/anies/.test(nameLower)) return { skin: '#dfa980', hair: '#1e2024', style: 'sidepart', beard: 'none', glasses: 'rect', attire: 'suit-blue', bgIdx: 4 };
  if (/sri mulyani/.test(nameLower)) return { skin: '#dfa981', hair: '#27211d', style: 'bob-vol', beard: 'none', glasses: 'rect', attire: 'suit-blue', bgIdx: 0 };
  // ── Indonesian Artists, Aceh Stars, Athletes & Creators ──
  if (/agnez mo|agnes monica/.test(nameLower)) return { skin: '#f5d2ba', hair: '#d8ae5e', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 3 };
  if (/iwan fals/.test(nameLower)) return { skin: '#d49d75', hair: '#23201e', style: 'indie', beard: 'stubble', glasses: 'none', attire: 'jacket-dark', bgIdx: 6 };
  if (/najwa shihab/.test(nameLower)) return { skin: '#e6ba96', hair: '#291d17', style: 'bob-vol', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 4 };
  if (/\braisa\b/.test(nameLower)) return { skin: '#ecc09f', hair: '#382419', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/maudy ayunda/.test(nameLower)) return { skin: '#e8bc99', hair: '#2c1e16', style: 'long-layered', beard: 'none', glasses: 'none', attire: 'suit-blue', bgIdx: 0 };
  if (/susi susanti/.test(nameLower)) return { skin: '#f4cfb6', hair: '#1f1c1a', style: 'long-layered', beard: 'none', glasses: 'none', attire: 'jersey-red', bgIdx: 9 };
  if (/chrisye/.test(nameLower)) return { skin: '#e5b995', hair: '#1e1c1b', style: 'indie', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 4 };
  if (/\btulus\b/.test(nameLower)) return { skin: '#d8a37b', hair: '#1d1c1b', style: 'fade', beard: 'trim', glasses: 'none', attire: 'jacket-dark', bgIdx: 5 };
  if (/iqbaal/.test(nameLower)) return { skin: '#e5b893', hair: '#1f1d1c', style: 'indie', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 0 };
  if (/lyodra/.test(nameLower)) return { skin: '#e4b690', hair: '#2e1f17', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/teuku ryan/.test(nameLower)) return { skin: '#e2b28b', hair: '#1c1a19', style: 'sweep', beard: 'trim', glasses: 'none', attire: 'aceh-gold', bgIdx: 10 };
  if (/teuku wisnu/.test(nameLower)) return { skin: '#dfa980', hair: '#1d1b1a', style: 'sweep', beard: 'full', glasses: 'none', attire: 'aceh-gold', bgIdx: 2 };
  if (/cut meyriska|cut zuhra|puja syarma|nabila taqiyyah|lesti kejora|oki setiana|khofifah/.test(nameLower)) return { skin: '#ecc1a0', hair: '#1d1a18', style: 'hijab', hijabCol: '#0f766e', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 10 };
  if (/ria ricis/.test(nameLower)) return { skin: '#efc5a5', hair: '#1e1b19', style: 'hijab', hijabCol: '#db2777', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/cut tari/.test(nameLower)) return { skin: '#e7ba96', hair: '#4a3222', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/beby tsabina/.test(nameLower)) return { skin: '#f2ccb0', hair: '#463022', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/tompi/.test(nameLower)) return { skin: '#d8a27a', hair: '#1c1a19', style: 'fedora', beard: 'trim', glasses: 'rect', attire: 'jacket-dark', bgIdx: 7 };
  if (/raffi ahmad/.test(nameLower)) return { skin: '#e5b791', hair: '#1f1d1b', style: 'sweep', beard: 'none', glasses: 'none', attire: 'suit-blue', bgIdx: 0 };
  if (/atta halilintar/.test(nameLower)) return { skin: '#dfa981', hair: '#1e1c1b', style: 'headband', beard: 'none', glasses: 'thick', attire: 'jacket-dark', bgIdx: 7 };
  if (/\bfuji\b|fujianti/.test(nameLower)) return { skin: '#f1cab0', hair: '#3b281e', style: 'bangs-bob', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/fadil jaidi/.test(nameLower)) return { skin: '#e4b58f', hair: '#1c1a19', style: 'curly', beard: 'trim', glasses: 'none', attire: 'sweater', bgIdx: 5 };
  if (/jerome polin/.test(nameLower)) return { skin: '#f1cab0', hair: '#1f1d1c', style: 'sidepart', beard: 'none', glasses: 'rect', attire: 'sweater', bgIdx: 0 };
  if (/cinta laura/.test(nameLower)) return { skin: '#f5d4bd', hair: '#9a6b3b', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 3 };
  if (/ariel|nazril/.test(nameLower)) return { skin: '#e2b28b', hair: '#1d1b1a', style: 'indie', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 5 };
  if (/bergek|rafly/.test(nameLower)) return { skin: '#dba67d', hair: '#1c1a19', style: 'sweep', beard: 'trim', glasses: 'none', attire: 'aceh-gold', bgIdx: 10 };
  // ── Global Scientists, World Leaders, Muslim 500 & Icons ──
  if (/tesla/.test(nameLower)) return { skin: '#f2ccb4', hair: '#1c1a19', style: 'sidepart', beard: 'mustache', glasses: 'none', attire: 'bowtie', bgIdx: 7 };
  if (/einstein/.test(nameLower)) return { skin: '#f1cab2', hair: '#cbd5e1', style: 'wild-silver', beard: 'mustache', glasses: 'none', attire: 'sweater', bgIdx: 7 };
  if (/marie curie/.test(nameLower)) return { skin: '#f4d2bc', hair: '#6b5b4e', style: 'victorian', beard: 'none', glasses: 'none', attire: 'sweater', bgIdx: 4 };
  if (/newton/.test(nameLower)) return { skin: '#f4d2bc', hair: '#8d7b68', style: 'long-male-curls', beard: 'none', glasses: 'none', attire: 'bowtie', bgIdx: 7 };
  if (/lovelace/.test(nameLower)) return { skin: '#f6d5c0', hair: '#3b2419', style: 'victorian', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/steve jobs/.test(nameLower)) return { skin: '#efc6aa', hair: '#475569', style: 'sidepart', beard: 'stubble', glasses: 'round', attire: 'turtleneck', bgIdx: 7 };
  if (/elon musk/.test(nameLower)) return { skin: '#f2cbb2', hair: '#3b2e26', style: 'sweep', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 7 };
  if (/taylor swift/.test(nameLower)) return { skin: '#f8dac6', hair: '#e2bd64', style: 'long-bangs-wavy', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/ibnu sina|avicenna|al-biruni|ibnu khaldun/.test(nameLower)) return { skin: '#dba780', hair: '#272320', style: 'turban', beard: 'full', glasses: 'none', attire: 'aceh-gold', bgIdx: 2 };
  if (/muhammad ali|cassius/.test(nameLower)) return { skin: '#946142', hair: '#191716', style: 'buzz', beard: 'none', glasses: 'none', attire: 'jacket-dark', bgIdx: 6 };
  if (/messi/.test(nameLower)) return { skin: '#efc5a8', hair: '#3b2a1e', style: 'sweep', beard: 'trim', glasses: 'none', attire: 'jersey-sky', bgIdx: 0 };
  if (/ronaldo/.test(nameLower)) return { skin: '#dfa77f', hair: '#221c18', style: 'fade', beard: 'none', glasses: 'none', attire: 'jersey-red', bgIdx: 9 };
  if (/sadio man|mbapp|demb[eé]l|vin[ií]cius/.test(nameLower)) return { skin: '#7f5036', hair: '#171515', style: 'buzz', beard: 'short', glasses: 'none', attire: 'jersey-green', bgIdx: 2 };
  if (/mandela/.test(nameLower)) return { skin: '#7a4d35', hair: '#cbd5e1', style: 'buzz', beard: 'none', glasses: 'none', attire: 'batik', bgIdx: 3 };
  if (/erdogan/.test(nameLower)) return { skin: '#ebc0a2', hair: '#64748b', style: 'sidepart-silver', beard: 'mustache', glasses: 'none', attire: 'suit-blue', bgIdx: 0 };
  if (/anwar ibrahim/.test(nameLower)) return { skin: '#dba67e', hair: '#64748b', style: 'sidepart-silver', beard: 'none', glasses: 'rect', attire: 'suit-blue', bgIdx: 0 };
  if (/mahathir/.test(nameLower)) return { skin: '#dfb08b', hair: '#cbd5e1', style: 'sidepart-silver', beard: 'none', glasses: 'rect', attire: 'suit-blue', bgIdx: 7 };
  if (/malala/.test(nameLower)) return { skin: '#dca882', hair: '#1d1917', style: 'selendang', hijabCol: '#be185d', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/zidane/.test(nameLower)) return { skin: '#e8bc9c', hair: '#475569', style: 'bald', beard: 'stubble', glasses: 'none', attire: 'suit-blue', bgIdx: 0 };
  if (/obama/.test(nameLower)) return { skin: '#a36e4c', hair: '#374151', style: 'buzz', beard: 'none', glasses: 'none', attire: 'suit-blue', bgIdx: 0 };
  if (/bill gates/.test(nameLower)) return { skin: '#f3cdb4', hair: '#94a3b8', style: 'sidepart', beard: 'none', glasses: 'rect', attire: 'sweater', bgIdx: 0 };
  if (/zuckerberg/.test(nameLower)) return { skin: '#f4d2bc', hair: '#7c5a40', style: 'curly', beard: 'none', glasses: 'none', attire: 'sweater', bgIdx: 0 };
  if (/sundar pichai/.test(nameLower)) return { skin: '#c58a62', hair: '#1f1d1c', style: 'sidepart', beard: 'stubble', glasses: 'rect', attire: 'jacket-dark', bgIdx: 5 };
  if (/gandhi/.test(nameLower)) return { skin: '#c78c64', hair: '#cbd5e1', style: 'bald', beard: 'mustache', glasses: 'round', attire: 'shirt-white', bgIdx: 3 };
  if (/lincoln/.test(nameLower)) return { skin: '#f3cfb6', hair: '#27201c', style: 'tophat', beard: 'chin', glasses: 'none', attire: 'bowtie', bgIdx: 2 };
  if (/da vinci/.test(nameLower)) return { skin: '#f0c8ae', hair: '#cbd5e1', style: 'long-male-curls', beard: 'full', glasses: 'none', attire: 'kebaya', bgIdx: 6 };
  if (/mozart/.test(nameLower)) return { skin: '#f7d8c4', hair: '#e2e8f0', style: 'long-male-curls', beard: 'none', glasses: 'none', attire: 'jersey-red', bgIdx: 9 };
  if (/arijit/.test(nameLower)) return { skin: '#c88c64', hair: '#1b1817', style: 'curly', beard: 'full', glasses: 'none', attire: 'jacket-dark', bgIdx: 4 };
  if (/shreya/.test(nameLower)) return { skin: '#d59a72', hair: '#191615', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'sari-gold', bgIdx: 1 };
  if (/ros[eé]\b.*blackpink|park chae-young/.test(nameLower)) return { skin: '#f7d9c4', hair: '#ecd286', style: 'long-wavy', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/lisa|lalisa|jennie|jisoo|\biu\b/.test(nameLower)) return { skin: '#f5d4bd', hair: '#3b281c', style: 'bangs-bob', beard: 'none', glasses: 'none', attire: 'pearl', bgIdx: 1 };
  if (/degrasse tyson|tyson/.test(nameLower)) return { skin: '#946142', hair: '#374151', style: 'curly', beard: 'mustache', glasses: 'none', attire: 'suit-blue', bgIdx: 7 };
  return null;
}

export function renderFigure2DVectorAvatar({ category = '', gender = 'L', name = '', accent = '#38bdf8', vp = '' } = {}) {
  const nameL = String(name || '').toLowerCase();
  const cat = `${String(category || '')} ${nameL}`.toLowerCase();
  const isF = gender === 'P';
  let h = 2166136261;
  const seedKey = `${nameL}|${gender}|${category}|${vp}`;
  for (let i = 0; i < seedKey.length; i++) {
    h ^= seedKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const seed = h >>> 0;

  // [lightSoft, lightDeep, darkGlow, darkBright]
  const palettes = [
    ['#e0f2fe', '#0284c7', 'rgba(14,165,233,0.24)', '#38bdf8'],
    ['#fce7f3', '#db2777', 'rgba(236,72,153,0.24)', '#f472b6'],
    ['#dcfce7', '#059669', 'rgba(16,185,129,0.24)', '#34d399'],
    ['#fef3c7', '#d97706', 'rgba(245,158,11,0.24)', '#fbbf24'],
    ['#f3e8ff', '#7c3aed', 'rgba(139,92,246,0.26)', '#c084fc'],
    ['#cffafe', '#0891b2', 'rgba(6,182,212,0.24)', '#22d3ee'],
    ['#ffedd5', '#ea580c', 'rgba(249,115,22,0.24)', '#fb923c'],
    ['#e0e7ff', '#4f46e5', 'rgba(99,102,241,0.26)', '#818cf8'],
    ['#ecfccb', '#4d7c0f', 'rgba(132,204,22,0.22)', '#a3e635'],
    ['#ffe4e6', '#e11d48', 'rgba(244,63,94,0.24)', '#fb7185'],
    ['#f0fdfa', '#0d9488', 'rgba(20,184,166,0.24)', '#2dd4bf'],
    ['#fef9c3', '#a16207', 'rgba(234,179,8,0.22)', '#fde047'],
  ];

  // Priority 1: Audited `vp` profile (all 25,401 JSON figures); Priority 2: Hand-audited flagship preset (72 curated figures)
  const vpPreset = decodePortraitVp(vp);
  const preset = vpPreset || matchPortraitPreset(nameL, cat);
  const palIdx = preset && Number.isFinite(preset.bgIdx) ? preset.bgIdx : seed % palettes.length;
  const [softL, deepL, glowD, brightD] = palettes[((palIdx % palettes.length) + palettes.length) % palettes.length];

  // 1. Radiant Glowing Distinct Emblems for Prophets, Bunda Maria, Khulafaur Rasyidin & Ahlul Bait (ZERO face depiction!)
  if (preset?.kind === 'sacred-star') {
    return renderRadiantProphetEmblem(preset.sacredKey || nameL, softL, deepL, glowD, brightD, accent);
  }

  // 2. Parametric 2D Editorial Vector Face Portrait — UNSIGNED shifts (`>>>`) so skin/hair NEVER undefined or #000000!
  const isIndoAsia = /indonesia|aceh|jawa|melayu|nusantara|presiden ri|pahlawan|ulama|kyai|teuku|cut |sultan/.test(cat);
  // Muslim hijabi female detection (strictly for clearly Muslimah/Aceh/Islamic names; non-Muslim & Western women ALWAYS get long hair!)
  const isHijabLikely = isF && /\b(ustadzah|nyai|hajjah|hj\.|cut |siti |aisyah|fatimah|khadijah|hafshah|zainab|syarifah|muslimah|pendakwah|hijab|nurul |umi |ummu )\b|muslim 500|ulama|saleh/.test(cat);
  const isPeciLikely = !isF && /indonesia|aceh|ulama|kyai|presiden ri|ustad|syekh|teuku/.test(cat) && (seed % 3 === 0);

  const skinPool = isIndoAsia
    ? ['#e8bc96', '#dfa980', '#d59d74', '#eec4a2']
    : ['#f5d2b8', '#ecc09f', '#dfa980', '#c88f66', '#a46c49', '#825238'];
  const maleHairPool = ['#1f1c1a', '#30231b', '#443022', '#523f30', '#333740', '#634c38'];
  const femHairPool = ['#2b1e16', '#4a3121', '#6b4423', '#8c5a2b', '#c6984d', '#3a271c'];
  const maleHairStyles = ['sidepart', 'sweep', 'fade', 'curly', 'buzz', 'indie', 'sidepart-silver'];
  const femNonHijabStyles = ['long-wavy', 'long-layered', 'long-bangs-wavy', 'bangs-bob', 'bob-vol'];
  const hijabColors = ['#0f766e', '#1d4ed8', '#be185d', '#6d28d9', '#b45309', '#047857'];
  const attirePool = /bola|atlet|sepak|olahraga/.test(cat)
    ? ['jersey-sky', 'jersey-red', 'jersey-green']
    : /presiden|menteri|politikus|negarawan|hakim|hukum/.test(cat)
      ? ['suit-blue', 'suit-redtie', 'safari']
      : /sains|pendidik|profesor|filsuf|akademisi|guru/.test(cat)
        ? ['sweater', 'suit-blue', 'turtleneck']
        : isF
          ? ['pearl', 'sweater', 'sari-gold', 'jacket-dark']
          : ['jacket-dark', 'shirt-white', 'sweater', 'suit-blue'];

  const skin = preset?.skin || pickSafe(skinPool, seed >>> 2);
  const hairCol = preset?.hair || pickSafe(isF ? femHairPool : maleHairPool, seed >>> 5);
  const hijabCol = preset?.hijabCol || pickSafe(hijabColors, seed >>> 14);
  const style = preset?.style || (
    isF
      ? (isHijabLikely ? (seed % 3 === 0 ? 'selendang' : 'hijab') : pickSafe(femNonHijabStyles, seed >>> 8))
      : (isPeciLikely ? 'peci' : pickSafe(maleHairStyles, seed >>> 8))
  );
  const glasses = preset?.glasses || ((/ilmuwan|profesor|akademisi|penulis|filsuf|teknologi/.test(cat) && (seed % 3 === 0)) ? 'rect' : (seed % 9 === 0 ? 'round' : 'none'));
  const beard = preset?.beard || (!isF && (/ulama|syekh|filsuf|bollywood|arab/.test(cat) || seed % 6 === 0) ? pickSafe(['trim', 'short', 'mustache'], seed >>> 13) : 'none');
  const attire = preset?.attire || pickSafe(attirePool, seed >>> 11);
  const eyeCol = '#1e293b';
  const cheekCol = 'rgba(244, 114, 182, 0.22)';

  // Back hair layer (behind head & neck — lush long/styled hair for women!)
  let backHair = '';
  if (style === 'long-wavy' || style === 'long-bangs-wavy') {
    backHair = `<path d="M9.8 18.5c-1.4 8.5-.4 16 2.2 19.5h18c2.6-3.5 3.6-11 2.2-19.5-1.1-7.4-5-11.2-11.2-11.2S10.9 11.1 9.8 18.5Z" fill="${hairCol}"/>`;
  } else if (style === 'long-layered') {
    backHair = `<path d="M10.8 17.5c-.8 8.2-.2 15.5 1.8 19.5h16.8c2-4 2.6-11.3 1.8-19.5-.9-7-4.5-10.2-10.2-10.2s-9.3 3.2-10.2 10.2Z" fill="${hairCol}"/>`;
  } else if (style === 'bangs-bob' || style === 'bob-vol') {
    backHair = `<path d="M11 17c-.8 6.4.6 11.4 2.5 13.5h15c1.9-2.1 3.3-7.1 2.5-13.5-.9-6.2-4.4-9.6-10-9.6s-9.1 3.4-10 9.6Z" fill="${hairCol}"/>`;
  } else if (style === 'konde') {
    backHair = `<circle cx="29.5" cy="18.5" r="4.8" fill="${hairCol}"/><circle cx="29.8" cy="16.4" r="1" fill="#fde68a"/><circle cx="31.2" cy="18.5" r="0.9" fill="#fde68a"/>`;
  } else if (style === 'victorian') {
    backHair = `<circle cx="21" cy="8.8" r="4.2" fill="${hairCol}"/><circle cx="13.2" cy="20" r="3.1" fill="${hairCol}"/><circle cx="28.8" cy="20" r="3.1" fill="${hairCol}"/>`;
  } else if (style === 'long-male-curls') {
    backHair = `<path d="M11 18c-1 6.5 0 11.5 2 14h16c2-2.5 3-7.5 2-14-1-6.5-4.5-10-10-10s-9 3.5-10 10Z" fill="${hairCol}"/>`;
  } else if (style === 'hijab') {
    backHair = `<path d="M10.2 19c0-7.6 4.5-11.6 10.8-11.6S31.8 11.4 31.8 19c0 8.5-2.6 15.8-5.8 19H16C12.8 34.8 10.2 27.5 10.2 19Z" fill="${hijabCol}" stroke="rgba(255,255,255,0.30)" stroke-width="0.9"/>`;
  } else if (style === 'selendang') {
    backHair = `<path d="M10.2 18c0-7.2 4.7-10.8 10.8-10.8S31.8 10.8 31.8 18c0 7-1.6 14.2-4.2 19.8H14.4C11.8 32.2 10.2 25 10.2 18Z" fill="${preset?.hijabCol || '#0f766e'}" stroke="#fbbf24" stroke-width="0.9"/>`;
  } else if (style === 'wild-silver') {
    backHair = `<path d="M10 19c-2-3-1-8 2.5-9.5C14 6.5 18 6 21 7c3-1 7-.5 8.5 2.5 3.5 1.5 4.5 6.5 2.5 9.5 1.2 2.5-.5 5-2.5 5.2H12.5c-2-.2-3.7-2.7-2.5-5.2Z" fill="#cbd5e1" stroke="#94a3b8" stroke-width="0.7"/>`;
  }

  // Shoulders & Wardrobe
  let clothing = '';
  const bodyPath = 'M8.5 39.5c1.2-6.8 5.4-10.2 12.5-10.2s11.3 3.4 12.5 10.2Z';
  if (attire === 'suit-redtie') {
    clothing = `<path d="${bodyPath}" fill="#1e293b"/><polygon points="17.5,29.3 21,36 24.5,29.3" fill="#f8fafc"/><polygon points="20,30.5 22,30.5 21.5,38 20.5,38" fill="#dc2626"/>`;
  } else if (attire === 'suit-blue') {
    clothing = `<path d="${bodyPath}" fill="#1d4ed8"/><polygon points="17.5,29.3 21,35.5 24.5,29.3" fill="#f8fafc"/><polygon points="20.2,30.8 21.8,30.8 21.4,37.8 20.6,37.8" fill="#38bdf8"/>`;
  } else if (attire === 'bowtie') {
    clothing = `<path d="${bodyPath}" fill="#18181b"/><polygon points="17.5,29.3 21,35.5 24.5,29.3" fill="#f8fafc"/><polygon points="18.2,30.8 21,32.2 18.2,33.6" fill="#0f172a"/><polygon points="23.8,30.8 21,32.2 23.8,33.6" fill="#0f172a"/>`;
  } else if (attire === 'safari') {
    clothing = `<path d="${bodyPath}" fill="#d6c29f" stroke="#a89068" stroke-width="0.8"/><path d="M17.5 29.4L21 34l3.5-4.6" fill="none" stroke="#856f49" stroke-width="1.1"/><circle cx="21" cy="36" r="0.9" fill="#856f49"/>`;
  } else if (attire === 'shirt-white') {
    clothing = `<path d="${bodyPath}" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.9"/><path d="M18 29.4L21 33.5l3-4.1" fill="none" stroke="#94a3b8" stroke-width="1"/>`;
  } else if (attire === 'kebaya') {
    clothing = `<path d="${bodyPath}" fill="#b45309"/><path d="M17.2 29.5L21 36l3.8-6.5" fill="none" stroke="#fde68a" stroke-width="1.2"/><circle cx="21" cy="33.5" r="1.5" fill="#fde68a"/>`;
  } else if (attire === 'aceh-gold') {
    clothing = `<path d="${bodyPath}" fill="#111827"/><path d="M16.5 29.8Q21 34.5 25.5 29.8" fill="none" stroke="#fbbf24" stroke-width="1.5"/><circle cx="21" cy="34.5" r="1.3" fill="#fbbf24"/>`;
  } else if (attire === 'jersey-red') {
    clothing = `<path d="${bodyPath}" fill="#dc2626"/><path d="M17.2 29.4L21 33.8l3.8-4.4" fill="none" stroke="#fde68a" stroke-width="1.3"/>`;
  } else if (attire === 'jersey-sky') {
    clothing = `<path d="${bodyPath}" fill="#38bdf8"/><rect x="17.5" y="29.6" width="2.2" height="9.5" fill="#ffffff" opacity="0.88"/><rect x="22.3" y="29.6" width="2.2" height="9.5" fill="#ffffff" opacity="0.88"/>`;
  } else if (attire === 'jersey-green') {
    clothing = `<path d="${bodyPath}" fill="#059669"/><path d="M17.2 29.4L21 33.8l3.8-4.4" fill="none" stroke="#fde047" stroke-width="1.3"/>`;
  } else if (attire === 'pearl') {
    clothing = `<path d="${bodyPath}" fill="${deepL}"/><circle cx="18.2" cy="31.5" r="1" fill="#ffffff"/><circle cx="21" cy="32.4" r="1.1" fill="#ffffff"/><circle cx="23.8" cy="31.5" r="1" fill="#ffffff"/>`;
  } else if (attire === 'sari-gold') {
    clothing = `<path d="${bodyPath}" fill="#be185d"/><path d="M13 38L26 29.5" stroke="#fde68a" stroke-width="2.1" opacity="0.88"/>`;
  } else if (attire === 'turtleneck') {
    clothing = `<path d="${bodyPath}" fill="#18181b"/><rect x="18" y="27.2" width="6" height="4.2" rx="1.4" fill="#18181b"/>`;
  } else if (attire === 'batik') {
    clothing = `<path d="${bodyPath}" fill="#78350f"/><path d="M14 34l3-2 4 3 4-3 3 2" fill="none" stroke="#fbbf24" stroke-width="1.1" opacity="0.85"/>`;
  } else if (attire === 'sweater') {
    clothing = `<path d="${bodyPath}" fill="#334155"/><path d="M17.5 29.5Q21 33 24.5 29.5" fill="none" stroke="#cbd5e1" stroke-width="1.3"/>`;
  } else {
    clothing = `<path d="${bodyPath}" fill="#1f2937"/><path d="M17.5 29.4L21 34.5l3.5-5.1" fill="none" stroke="${brightD}" stroke-width="1.2"/>`;
  }

  // Front hair / headgear layer
  let frontHair = '';
  if (style === 'bald') {
    frontHair = `<path d="M17.5 12.6q3.5-1.2 7 0" fill="none" stroke="#ffffff" stroke-width="1.1" stroke-linecap="round" opacity="0.38"/>`;
  } else if (style === 'tophat') {
    frontHair = `<path d="M13 15.5c.6-3.2 3.2-5 8-5s7.4 1.8 8 5c-1.8-1.4-4.5-2.1-8-2.1s-6.2.7-8 2.1Z" fill="${hairCol}"/>
      <rect x="11.5" y="10.2" width="19" height="2" rx="1" fill="#18181b"/>
      <rect x="14.5" y="3.2" width="13" height="7.4" rx="1.3" fill="#18181b"/>
      <rect x="14.5" y="8.6" width="13" height="1.5" fill="#78716c"/>`;
  } else if (style === 'fedora') {
    frontHair = `<path d="M11 14.2q10-2.4 20 0" stroke="#1f2937" stroke-width="2.2" stroke-linecap="round" fill="none"/>
      <path d="M14.2 13.6l1.4-5.5q5.4-1.5 10.8 0l1.4 5.5Z" fill="#27272a" stroke="#52525b" stroke-width="0.7"/>
      <path d="M14.8 11.8h12.4" stroke="#f59e0b" stroke-width="1.1"/>`;
  } else if (style === 'headband') {
    frontHair = `<path d="M13.5 15.5c.5-4.5 3.3-7.2 7.5-7.2s7 2.7 7.5 7.2Z" fill="${hairCol}"/>
      <rect x="13.4" y="13.2" width="15.2" height="2.4" rx="1" fill="#18181b" stroke="#fbbf24" stroke-width="0.6"/>`;
  } else if (style === 'peci') {
    frontHair = `<path d="M13.6 14.5h14.8l-.8-5.4c-.3-1.2-1.4-1.8-2.8-1.8h-7.6c-1.4 0-2.5.6-2.8 1.8Z" fill="#111827" stroke="#374151" stroke-width="0.7"/>
      <path d="M14.2 13.6h13.6" stroke="#fbbf24" stroke-width="0.7" opacity="0.65"/>`;
  } else if (style === 'blangkon') {
    frontHair = `<path d="M13.2 15.2c.6-5 3.6-7.6 7.8-7.6s7.2 2.6 7.8 7.6c-2.6-1.4-5.2-2-7.8-2s-5.2.6-7.8 2Z" fill="#78350f" stroke="#d97706" stroke-width="0.8"/>
      <path d="M15 11.6l3-1.6 3 1.6 3-1.6 3 1.6" fill="none" stroke="#fde68a" stroke-width="0.85" opacity="0.85"/>`;
  } else if (style === 'turban') {
    frontHair = `<path d="M12.4 15.8c-.4-5.6 3.4-9.2 8.6-9.2s9 3.6 8.6 9.2c-2.6-1.8-5.5-2.6-8.6-2.6s-6 .8-8.6 2.6Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="0.8"/>
      <path d="M14 12.6q7-3 14 0M15.2 10.3q5.8-2.2 11.6 0" fill="none" stroke="#94a3b8" stroke-width="0.75"/>`;
  } else if (style === 'hijab' || style === 'selendang') {
    frontHair = `<path d="M13.2 17.5c.4-5.4 3.7-8.2 7.8-8.2s7.4 2.8 7.8 8.2c-1.7-3.5-4.4-5.2-7.8-5.2s-6.1 1.7-7.8 5.2Z" fill="${style === 'selendang' ? (preset?.hijabCol || '#0f766e') : hijabCol}"/>`;
  } else if (style === 'bangs-bob' || style === 'long-bangs-wavy') {
    frontHair = `<path d="M13.2 16.6c.7-4.9 3.7-7.6 7.8-7.6s7.1 2.7 7.8 7.6c-2.5-.6-5.1-.9-7.8-.9s-5.3.3-7.8.9Z" fill="${hairCol}"/>`;
  } else if (style === 'long-wavy' || style === 'long-layered' || style === 'bob-vol') {
    frontHair = `<path d="M13 17.6c.2-5.6 3.5-9 8-9s7.8 3.4 8 9c-2.1-3.2-4.6-4.7-7.4-4.7-1.2 0-2.6.6-4.2 1.8-1.6 1.2-3 2.2-4.4 2.9Z" fill="${hairCol}"/>`;
  } else if (style === 'sidepart' || style === 'sidepart-silver') {
    frontHair = `<path d="M13.2 17.2c-.3-5.4 3.2-8.7 8.1-8.7 4.4 0 7.7 2.8 7.5 8.5-1.5-2.6-4-3.7-7.8-3.8-3.2-.1-5.8 1.2-7.8 4Z" fill="${hairCol}"/>
      ${style === 'sidepart-silver' ? `<path d="M13.4 16.8c.2-1.6.9-2.7 1.8-3.4M28.6 16.8c-.2-1.6-.9-2.7-1.8-3.4" stroke="#cbd5e1" stroke-width="1.3" stroke-linecap="round"/>` : ''}`;
  } else if (style === 'fade') {
    frontHair = `<path d="M14 15.8c.4-4.6 3.1-7.6 7-7.6 4.1 0 6.8 2.8 7 7.6-1.5-2.2-3.9-3-7-3s-5.5.8-7 3Z" fill="${hairCol}"/>`;
  } else if (style === 'curly') {
    frontHair = `<path d="M13 17c-1-3.5.8-7.4 4.2-8.2 1.8-1.4 5.8-1.4 7.6 0 3.4.8 5.2 4.7 4.2 8.2-1.6-2.4-4.2-3.4-8-3.4s-6.4 1-8 3.4Z" fill="${hairCol}"/>`;
  } else if (style === 'buzz') {
    frontHair = `<path d="M14.2 15.5c.6-4.2 3.2-6.5 6.8-6.5s6.2 2.3 6.8 6.5c-1.8-1.4-4.1-2-6.8-2s-5 .6-6.8 2Z" fill="${hairCol}"/>`;
  } else if (style === 'wild-silver') {
    frontHair = `<path d="M13.5 15.8c1-3.6 3.8-5.4 7.5-5.4s6.5 1.8 7.5 5.4c-2-1.6-4.5-2.3-7.5-2.3s-5.5.7-7.5 2.3Z" fill="#e2e8f0"/>`;
  } else {
    frontHair = `<path d="M13.2 17.5c.2-5.4 3.4-8.8 7.8-8.8 4.6 0 7.8 3.4 7.8 8.8-1.9-2.8-4.4-4-7.8-4s-5.9 1.2-7.8 4Z" fill="${hairCol}"/>`;
  }

  // Facial hair (for male portraits)
  let beardSvg = '';
  if (beard === 'chin') {
    beardSvg = `<path d="M14.2 21.5c.6 4.4 3.4 6.8 6.8 6.8s6.2-2.4 6.8-6.8c-1.2 2.6-3.6 4.3-6.8 4.3s-5.6-1.7-6.8-4.3Z" fill="${hairCol}"/>`;
  } else if (beard === 'full') {
    beardSvg = `<path d="M14 20.6c.4 5.2 3.3 7.8 7 7.8s6.6-2.6 7-7.8c-1.4 2.4-3.7 3.6-7 3.6s-5.6-1.2-7-3.6Z" fill="${hairCol}" opacity="0.92"/>`;
  } else if (beard === 'trim' || beard === 'short') {
    beardSvg = `<path d="M14.8 22.4c.8 3.4 3 5.2 6.2 5.2s5.4-1.8 6.2-5.2c-1.5 1.9-3.6 2.9-6.2 2.9s-4.7-1-6.2-2.9Z" fill="${hairCol}" opacity="0.72"/>`;
  } else if (beard === 'mustache') {
    beardSvg = `<path d="M17.2 22.5q3.8-1.7 7.6 0c-.8 1.4-2.5 1.8-3.8 1.2-1.3.6-3 .2-3.8-1.2Z" fill="${hairCol}"/>`;
  } else if (beard === 'stubble') {
    beardSvg = `<path d="M15.2 23.2c.9 2.6 2.9 4.1 5.8 4.1s4.9-1.5 5.8-4.1" fill="none" stroke="${hairCol}" stroke-width="1.3" opacity="0.35"/>`;
  }

  // Eyewear
  let glassesSvg = '';
  if (glasses === 'round') {
    glassesSvg = `<circle cx="17.8" cy="19.3" r="2.3" fill="rgba(255,255,255,0.18)" stroke="#334155" stroke-width="0.9"/><circle cx="24.2" cy="19.3" r="2.3" fill="rgba(255,255,255,0.18)" stroke="#334155" stroke-width="0.9"/><path d="M20.1 19.3h1.8" stroke="#334155" stroke-width="0.9"/>`;
  } else if (glasses === 'rect' || glasses === 'square' || glasses === 'thick') {
    const sw = glasses === 'thick' ? '1.35' : '0.95';
    glassesSvg = `<rect x="15.2" y="17.5" width="4.9" height="3.4" rx="0.9" fill="rgba(255,255,255,0.16)" stroke="#1e293b" stroke-width="${sw}"/><rect x="21.9" y="17.5" width="4.9" height="3.4" rx="0.9" fill="rgba(255,255,255,0.16)" stroke="#1e293b" stroke-width="${sw}"/><path d="M20.1 19h1.8" stroke="#1e293b" stroke-width="${sw}"/>`;
  }

  const clipId = `avClip_${seed.toString(36)}`;
  const bindi = attire === 'sari-gold' ? `<circle cx="21" cy="16.8" r="0.8" fill="#e11d48"/>` : '';

  const portraitSvg = `<defs><clipPath id="${clipId}"><rect x="1" y="1" width="40" height="40" rx="10"/></clipPath></defs>
    <g clip-path="url(#${clipId})">
      <circle cx="33" cy="9" r="9" fill="${brightD}" opacity="0.16"/>
      ${backHair}
      <rect x="18.6" y="25.2" width="4.8" height="5.5" rx="1.8" fill="${skin}"/>
      ${clothing}
      <ellipse cx="13.5" cy="19.8" rx="1.4" ry="2.1" fill="${skin}"/>
      <ellipse cx="28.5" cy="19.8" rx="1.4" ry="2.1" fill="${skin}"/>
      <ellipse cx="21" cy="19.4" rx="7.2" ry="8.4" fill="${skin}"/>
      <circle cx="16.5" cy="21.2" r="1.4" fill="${cheekCol}"/>
      <circle cx="25.5" cy="21.2" r="1.4" fill="${cheekCol}"/>
      <path d="M16.2 17.2q1.6-.8 3.1-.2M22.7 17q1.5-.6 3.1.2" fill="none" stroke="${hairCol}" stroke-width="0.9" stroke-linecap="round"/>
      <circle cx="17.8" cy="19.3" r="1.05" fill="${eyeCol}"/>
      <circle cx="24.2" cy="19.3" r="1.05" fill="${eyeCol}"/>
      <circle cx="18.1" cy="18.9" r="0.32" fill="#ffffff"/>
      <circle cx="24.5" cy="18.9" r="0.32" fill="#ffffff"/>
      ${bindi}
      <path d="M21 19.6l-.5 2h1" fill="none" stroke="rgba(120,60,30,0.35)" stroke-width="0.7" stroke-linecap="round" stroke-linejoin="round"/>
      ${beardSvg}
      <path d="M18.6 23.6q2.4 1.6 4.8 0" fill="none" stroke="#9a3412" stroke-width="0.95" stroke-linecap="round" opacity="0.82"/>
      ${frontHair}
      ${glassesSvg}
    </g>`;

  return `<span class="tokoh-avatar-2d tokoh-portrait-2d" style="--av-bg-l:linear-gradient(135deg,${softL},${accent}22);--av-bg-d:linear-gradient(145deg,${glowD},rgba(10,18,36,0.92));--av-ring-l:${deepL}38;--av-ring-d:${brightD}55;--av-ink-l:${deepL};--av-ink-d:${brightD}" aria-hidden="true">
    <svg viewBox="0 0 42 42" width="36" height="36">${portraitSvg}</svg>
  </span>`;
}

/**
 * 2,400+ Unique 2D Flat-Editorial Gouache Art Filler Stock (10 Palettes × 6 Horizons × 5 Celestial/Botanical Motifs × 8 Frame Accents)!
 * Renders seamlessly OUTSIDE the inner insight boxes at the bottom of `.result-card` (right below "Lihat Rumus...")
 * so it melts into the card surface and dynamically fills ALL empty vertical space with ZERO boxy borders!
 */
export function renderEditorialArtFillerSvg(seedStr = 'ASTRA', { kitabId = 'tajulmuluk', subtitle = '', panoramic = true } = {}) {
  let h = 2166136261;
  const key = `${kitabId}|${seedStr}`;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const idx = (h >>> 0) % EDITORIAL_FILLER_ART_TOTAL;
  const palIdx = idx % 10;
  const landIdx = Math.floor(idx / 10) % 6;
  const motifIdx = Math.floor(idx / 60) % 5;
  const frameIdx = Math.floor(idx / 300) % 8;

  const palettes = [
    ['#0c2340', '#1d4ed8', '#38bdf8', '#fde68a', '#bae6fd'], // Sapphire Dusk
    ['#06312a', '#047857', '#34d399', '#fef08a', '#a7f3d0'], // Emerald Monsoon
    ['#3b1c08', '#b45309', '#f59e0b', '#fef3c7', '#fde68a'], // Amber Parchment
    ['#1e1b4b', '#4338ca', '#818cf8', '#fde68a', '#c7d2fe'], // Indigo Manazil
    ['#2e1042', '#7e22ce', '#c084fc', '#fbcfe8', '#e9d5ff'], // Plum Horizon
    ['#0c2f36', '#0f766e', '#2dd4bf', '#fef08a', '#99f6e4'], // Lagoon Jade
    ['#3f1522', '#be123c', '#fb7185', '#fde68a', '#fecdd3'], // Rose Twilight
    ['#1c2536', '#334155', '#60a5fa', '#fcd34d', '#cbd5e1'], // Slate Observatory
    ['#282208', '#854d0e', '#eab308', '#fef9c3', '#fde047'], // Saffron Mist
    ['#0f2942', '#0369a1', '#22d3ee', '#fde68a', '#a5f3fc'], // Archipelago Dawn
  ];
  const kitabPalShift = { bintang12: 0, tajulmuluk: 1, betaljemur: 2, manazil: 3, astronomy: 4 };
  const [c0, c1, c2, gold, soft] = palettes[(palIdx + (kitabPalShift[kitabId] || 0)) % palettes.length];
  const gid = `efg_${idx.toString(36)}_${(h >>> 12).toString(36).slice(0, 3)}`;

  const landscapes = [
    `<path d="M0 132Q140 88 290 120T640 108V195H0Z" fill="${c1}" opacity="0.54"/><path d="M0 156Q185 124 370 148T640 136V195H0Z" fill="${c0}" opacity="0.86"/>`,
    `<path d="M0 144L115 98L235 132L385 88L515 126L640 106V195H0Z" fill="${c1}" opacity="0.50"/><path d="M0 158Q160 136 330 154T640 144V195H0Z" fill="${c0}" opacity="0.84"/>`,
    `<path d="M0 138Q110 116 220 134T440 126T640 136V195H0Z" fill="${c2}" opacity="0.32"/><path d="M0 156Q135 138 270 156T540 148T640 154V195H0Z" fill="${c0}" opacity="0.84"/>`,
    `<circle cx="320" cy="176" r="118" fill="${c1}" opacity="0.30"/><path d="M0 148Q320 104 640 148V195H0Z" fill="${c0}" opacity="0.86"/>`,
    `<path d="M0 130C140 108 245 144 385 120C485 102 565 128 640 118V195H0Z" fill="${c1}" opacity="0.48"/><path d="M0 156C175 138 360 164 640 138V195H0Z" fill="${c0}" opacity="0.86"/>`,
    `<ellipse cx="165" cy="170" rx="205" ry="44" fill="${c1}" opacity="0.50"/><ellipse cx="485" cy="168" rx="215" ry="48" fill="${c0}" opacity="0.86"/>`,
  ];

  const motifs = [
    `<circle cx="515" cy="64" r="30" fill="${gold}" opacity="0.18"/><circle cx="515" cy="64" r="18" fill="${gold}" opacity="0.88"/><ellipse cx="515" cy="64" rx="44" ry="12" transform="rotate(-16 515 64)" fill="none" stroke="${soft}" stroke-width="1.3" opacity="0.65"/><circle cx="115" cy="72" r="36" fill="none" stroke="${soft}" stroke-width="0.9" stroke-dasharray="3 4" opacity="0.34"/>`,
    `<circle cx="508" cy="64" r="28" fill="none" stroke="${gold}" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.72"/><circle cx="508" cy="64" r="15" fill="none" stroke="${soft}" stroke-width="1.1" opacity="0.65"/><polygon points="508,42 511.5,60.5 530,64 511.5,67.5 508,86 504.5,67.5 486,64 504.5,60.5" fill="${gold}" opacity="0.9"/><path d="M72 84Q210 38 355 76" fill="none" stroke="${soft}" stroke-width="1" stroke-dasharray="3 4" opacity="0.38"/>`,
    `<g opacity="0.84"><path d="M476 132C482 90 512 64 554 56C538 92 514 118 476 132Z" fill="${c2}" opacity="0.45"/><path d="M510 140C522 106 548 84 584 78C570 108 544 128 510 140Z" fill="${gold}" opacity="0.36"/><circle cx="536" cy="52" r="14" fill="${gold}" opacity="0.86"/></g>`,
    `<polyline points="62,64 148,44 238,74 334,46 430,78 532,50" fill="none" stroke="${soft}" stroke-width="1.1" stroke-dasharray="3 3.5" opacity="0.60"/>${[[62,64],[148,44],[238,74],[334,46],[430,78],[532,50]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2===0?3.1:2.2}" fill="${i===3?gold:'#fff'}" opacity="0.92"/>`).join('')}`,
    `<circle cx="516" cy="64" r="22" fill="${gold}" opacity="0.88"/><circle cx="527" cy="58" r="18" fill="${c0}" opacity="0.92"/><circle cx="468" cy="48" r="2.5" fill="${soft}"/><circle cx="560" cy="80" r="2" fill="${gold}"/><ellipse cx="220" cy="66" rx="92" ry="20" transform="rotate(-8 220 66)" fill="none" stroke="${soft}" stroke-width="0.9" stroke-dasharray="2.5 4" opacity="0.32"/>`,
  ];

  const starDots = Array.from({ length: 18 }, (_, i) => {
    const sx = ((idx * 41 + i * 73) % 596) + 22;
    const sy = ((idx * 29 + i * 47) % 102) + 14;
    const sr = (i + frameIdx) % 3 === 0 ? 1.85 : 1.1;
    return `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="${i % 4 === 0 ? gold : '#ffffff'}" opacity="${(0.32 + (i % 5) * 0.12).toFixed(2)}"/>`;
  }).join('');

  const serialTag = `#${String(idx + 1).padStart(4, '0')}/${EDITORIAL_FILLER_ART_TOTAL.toLocaleString('id-ID')}`;
  const kitabNames = {
    bintang12: 'Khazanah Bintang Dua Belas',
    tajulmuluk: 'Khazanah Tajul Muluk',
    betaljemur: 'Khazanah Betaljemur',
    manazil: 'Khazanah Manāzil 28',
    astronomy: 'Sains Langit IAU',
  };

  return `<div class="insight-art-filler ${panoramic ? 'is-panoramic' : ''}" aria-hidden="true">
    <svg viewBox="0 0 640 190" preserveAspectRatio="xMidYMid slice" class="iaf-svg">
      <defs>
        <radialGradient id="${gid}" cx="74%" cy="46%" r="74%">
          <stop offset="0%" stop-color="${c1}" stop-opacity="0.72"/>
          <stop offset="56%" stop-color="${c0}" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="${c0}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="190" fill="url(#${gid})"/>
      ${starDots}
      ${motifs[motifIdx]}
      <g opacity="0.68">${landscapes[landIdx]}</g>
    </svg>
    <div class="iaf-caption">
      <span class="iaf-k"><span class="iaf-star">✦</span><span class="iaf-name">${kitabNames[kitabId] || 'Khazanah Nusantara'}</span></span>
      <span class="iaf-code font-mono">${subtitle || serialTag}</span>
    </div>
  </div>`;
}

/**
 * Crisp Gilded 2D Vector Emblems for ALL 13 Acehnese Praja (ZERO plain system emojis!).
 * variant: 'self' (Royal Sapphire-Gold) | 'match' (Royal Emerald-Gold)
 */
export function renderPrajaMiniEmblemSvg(prajaId = 'keubeu', { variant = 'match', size = 38 } = {}) {
  const isSelf = variant === 'self';
  // High-contrast heraldic medallion (deep royal sapphire/emerald disc + burnished gold rim) — razor sharp in BOTH Light & Dark mode!
  const ringBg = isSelf ? '#112545' : '#0d3630';
  const ringInner = isSelf ? '#1a3866' : '#144d43';
  const ringStroke = isSelf ? '#eab308' : '#d97706';
  const fillSoft = isSelf ? '#38bdf8' : '#34d399';
  const strokeMain = isSelf ? '#e0f2fe' : '#d1fae5';

  const motifs = {
    uroe: `<circle cx="18" cy="18" r="6" fill="#fde047" stroke="#f59e0b" stroke-width="1.3"/><path d="M18 6v3.5M18 26.5V30M6 18h3.5M26.5 18H30M9.6 9.6l2.5 2.5M23.9 23.9l2.5 2.5M26.4 9.6l-2.5 2.5M12.1 23.9l-2.5 2.5" stroke="#fde68a" stroke-width="1.7" stroke-linecap="round"/>`,
    keubeu: `<path d="M9 17c-2.5-3.2-2-6.8 1.5-8.2-.4 2.4.8 4 3.2 4.6h8.6c2.4-.6 3.6-2.2 3.2-4.6 3.5 1.4 4 5 1.5 8.2" fill="none" stroke="#fde68a" stroke-width="2.1" stroke-linecap="round"/><path d="M12 16.5h12l-1.5 9.5c-.4 2.2-2.2 3.5-4.5 3.5s-4.1-1.3-4.5-3.5Z" fill="#fbbf24" fill-opacity="0.34" stroke="#fde68a" stroke-width="1.7" stroke-linejoin="round"/><circle cx="15.4" cy="20.5" r="1.2" fill="#ffffff"/><circle cx="20.6" cy="20.5" r="1.2" fill="#ffffff"/>`,
    cicem: `<path d="M7.5 22.5c4.2-7.4 10.6-10.5 18-9.2-2.1 3.1-2.1 6.1 1.2 8.2-6.2 3.2-12.6 3.2-19.2 1Z" fill="${fillSoft}" fill-opacity="0.42" stroke="${strokeMain}" stroke-width="1.7" stroke-linejoin="round"/><path d="M14.5 16.5c2.4-4.2 6.5-6.2 10.8-6" fill="none" stroke="#fde68a" stroke-width="1.7" stroke-linecap="round"/><circle cx="23" cy="15.6" r="1.2" fill="#ffffff"/>`,
    cangguk: `<ellipse cx="18" cy="21" rx="8.5" ry="6" fill="${fillSoft}" fill-opacity="0.38" stroke="${strokeMain}" stroke-width="1.6"/><circle cx="13.8" cy="14.5" r="2.7" fill="#0f172a" stroke="#fde68a" stroke-width="1.35"/><circle cx="22.2" cy="14.5" r="2.7" fill="#0f172a" stroke="#fde68a" stroke-width="1.35"/><circle cx="13.8" cy="14.5" r="1.1" fill="#fef08a"/><circle cx="22.2" cy="14.5" r="1.1" fill="#fef08a"/><path d="M14.5 22.2q3.5 2.4 7 0" fill="none" stroke="#fde68a" stroke-width="1.4" stroke-linecap="round"/>`,
    kameng: `<path d="M13 13c-1.5-3.5.5-5.5 3-4.5M23 13c1.5-3.5-.5-5.5-3-4.5" fill="none" stroke="#fde68a" stroke-width="1.9" stroke-linecap="round"/><path d="M12.5 14h11l-2 11.5L18 29l-3.5-3.5Z" fill="${fillSoft}" fill-opacity="0.34" stroke="${strokeMain}" stroke-width="1.65" stroke-linejoin="round"/><circle cx="15.6" cy="19.2" r="1.1" fill="#ffffff"/><circle cx="20.4" cy="19.2" r="1.1" fill="#ffffff"/>`,
    uleu: `<path d="M10 26c0-4 6-4 6-8s-5-4-5-8c0-3 3.5-4 7-3.5 3.5.5 6.5 2.5 6.5 5.5 0 3.5-6 3.5-6 7.5 0 3.5 5.5 3.5 5.5 7" fill="none" stroke="#fde68a" stroke-width="2.1" stroke-linecap="round"/><circle cx="21" cy="10.2" r="1.35" fill="${strokeMain}"/>`,
    merak: `<path d="M18 27V14M18 14c-6-5-10-2-9 3M18 14c6-5 10-2 9 3M18 14c-3-7 3-7 0 0" fill="none" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round"/><circle cx="11.5" cy="13.5" r="1.8" fill="${fillSoft}"/><circle cx="24.5" cy="13.5" r="1.8" fill="${fillSoft}"/><circle cx="18" cy="9.5" r="2.0" fill="#fde047"/>`,
    kleueng: `<path d="M7 15c4.5-3.5 8-3 11 1 3-4 6.5-4.5 11-1-3 3.5-5.5 5-8 5.5l-3 7.5-3-7.5c-2.5-.5-5-2-8-5.5Z" fill="${fillSoft}" fill-opacity="0.36" stroke="#fde68a" stroke-width="1.6" stroke-linejoin="round"/><circle cx="18" cy="15.5" r="1.35" fill="#ffffff"/>`,
    krueng: `<path d="M7 14.5q5.5-4 11 0t11 0M7 20.5q5.5-4 11 0t11 0M9 26.2q4.5-3 9 0t9 0" fill="none" stroke="#7dd3fc" stroke-width="2.1" stroke-linecap="round"/>`,
    guda: `<path d="M12 27c1-5 2-9 5-13 2.5-3 6-4.5 9-3.5-1 3.5-3 5-5 5.5 1.5 2 1 6-1 11Z" fill="${fillSoft}" fill-opacity="0.36" stroke="#fde68a" stroke-width="1.65" stroke-linejoin="round"/><circle cx="21.5" cy="13.5" r="1.2" fill="#ffffff"/>`,
    rimung: `<path d="M11 13l-2-4 5 2h8l5-2-2 4c2 3 1.5 8-1.5 11.5L18 28l-5.5-3.5C9.5 21 9 16 11 13Z" fill="#f59e0b" fill-opacity="0.36" stroke="#fde68a" stroke-width="1.6" stroke-linejoin="round"/><circle cx="15" cy="18.5" r="1.2" fill="#ffffff"/><circle cx="21" cy="18.5" r="1.2" fill="#ffffff"/>`,
    manok: `<path d="M12 24c0-5 3-9 8-9 2 0 4 1 5 3-2 1-3 2-3 4 0 2-2 4-5 4h-5Z" fill="${fillSoft}" fill-opacity="0.36" stroke="#fde68a" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 15c0-2.5 2-3.5 3.5-2.5" fill="none" stroke="#fb7185" stroke-width="1.8" stroke-linecap="round"/>`,
    kapai: `<path d="M9 22h18l-2.8 5H11.8Z" fill="#fbbf24" fill-opacity="0.38" stroke="#fde68a" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 9v13M18 10l7 7.5H18" fill="none" stroke="${strokeMain}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
  return `<svg class="praja-emblem-2d" viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
    <circle cx="18" cy="18" r="16.5" fill="${ringBg}" stroke="${ringStroke}" stroke-width="1.65"/>
    <circle cx="18" cy="18" r="14.0" fill="${ringInner}" fill-opacity="0.65" stroke="rgba(253,230,138,0.42)" stroke-width="0.75" stroke-dasharray="2 2.2"/>
    ${motifs[prajaId] || motifs.keubeu}
  </svg>`;
}

/**
 * Distinct Acehnese Heritage Crest (Pinto Aceh / Bunga Seulanga Octagonal Medallion)
 * Used on the outer Praja section header so it NEVER duplicates the inner personal animal Praja medallion!
 */
export function renderAcehHeritageCrestSvg(size = 28) {
  return `<svg class="aceh-heritage-crest-svg" viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true">
    <polygon points="18,1.5 29.5,6.5 34.5,18 29.5,29.5 18,34.5 6.5,29.5 1.5,18 6.5,6.5" fill="#4a1428" stroke="#e5b85c" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="18,5 27,9 31,18 27,27 18,31 9,27 5,18 9,9" fill="#6b1d3a" fill-opacity="0.72" stroke="#fde68a" stroke-width="0.75" stroke-opacity="0.7"/>
    <path d="M18 8.5 L20.4 15.6 L27.5 18 L20.4 20.4 L18 27.5 L15.6 20.4 L8.5 18 L15.6 15.6 Z" fill="#f5c969" stroke="#fef3c7" stroke-width="0.75" stroke-linejoin="round"/>
    <path d="M18 12.2 L23.8 18 L18 23.8 L12.2 18 Z" fill="#0f4c5c" stroke="#fde68a" stroke-width="0.8"/>
    <circle cx="18" cy="18" r="2.2" fill="#fef3c7"/>
  </svg>`;
}
