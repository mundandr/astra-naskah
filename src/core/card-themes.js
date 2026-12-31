// 5-Tier Fortune Spectrum Engine (Biru -> Hijau -> Kuning -> Jingga -> Merah)
// + 12 Monthly Google Flow Art Editions (No clunky "Edisi Tegas" pill!)
// + 12 Rotating Polite Anti-Syirik Reminders

export const FORTUNE_SPECTRUM = Object.freeze({
  5: {
    level: 5,
    tierName: 'Sangat Baik',
    colorName: 'Spektrum Biru',
    accent: '#38bdf8',
    primary: '#2563eb',
    accentSoft: 'rgba(37, 99, 235, 0.22)',
    border: '#60a5fa',
    glow: 'rgba(56, 189, 248, 0.34)',
    surface: 'linear-gradient(150deg, #07142b 0%, #0d254f 52%, #081326 100%)',
    printBg: '#eff6ff',
    printAccent: '#1d4ed8',
    printBorder: '#2563eb',
  },
  4: {
    level: 4,
    tierName: 'Baik & Harmonis',
    colorName: 'Spektrum Hijau',
    accent: '#34d399',
    primary: '#059669',
    accentSoft: 'rgba(16, 185, 129, 0.2)',
    border: '#6ee7b7',
    glow: 'rgba(52, 211, 153, 0.3)',
    surface: 'linear-gradient(150deg, #071d1b 0%, #0d362e 52%, #071617 100%)',
    printBg: '#ecfdf5',
    printAccent: '#047857',
    printBorder: '#10b981',
  },
  3: {
    level: 3,
    tierName: 'Seimbang',
    colorName: 'Spektrum Kuning',
    accent: '#fbbf24',
    primary: '#d97706',
    accentSoft: 'rgba(245, 158, 11, 0.2)',
    border: '#fcd34d',
    glow: 'rgba(251, 191, 36, 0.28)',
    surface: 'linear-gradient(150deg, #1b160a 0%, #302510 52%, #15120b 100%)',
    printBg: '#fffbeb',
    printAccent: '#b45309',
    printBorder: '#d97706',
  },
  2: {
    level: 2,
    tierName: 'Perlu Waspada',
    colorName: 'Spektrum Jingga',
    accent: '#fb923c',
    primary: '#ea580c',
    accentSoft: 'rgba(234, 88, 12, 0.22)',
    border: '#fdba74',
    glow: 'rgba(251, 146, 60, 0.3)',
    surface: 'linear-gradient(150deg, #21120c 0%, #3a1f13 52%, #190e0a 100%)',
    printBg: '#fff7ed',
    printAccent: '#c2410c',
    printBorder: '#ea580c',
  },
  1: {
    level: 1,
    tierName: 'Perlu Kehati-hatian',
    colorName: 'Spektrum Merah',
    accent: '#f87171',
    primary: '#dc2626',
    accentSoft: 'rgba(220, 38, 38, 0.24)',
    border: '#fca5a5',
    glow: 'rgba(248, 113, 113, 0.32)',
    surface: 'linear-gradient(150deg, #230c12 0%, #3f141e 52%, #1a0a0f 100%)',
    printBg: '#fef2f2',
    printAccent: '#b91c1c',
    printBorder: '#dc2626',
  },
});

export const MONTHLY_ART_EDITIONS = Object.freeze({
  1: { month: 1, monthName: 'Januari', edition: 'Embun Nilam', bgFile: './assets/themes/month-01-januari.jpg' },
  2: { month: 2, monthName: 'Februari', edition: 'Kabut Lembayung', bgFile: './assets/themes/month-02-februari.jpg' },
  3: { month: 3, monthName: 'Maret', edition: 'Ekuinoks Seimbang', bgFile: './assets/themes/month-03-maret.jpg' },
  4: { month: 4, monthName: 'April', edition: 'Senja Koral', bgFile: './assets/themes/month-04-april.jpg' },
  5: { month: 5, monthName: 'Mei', edition: 'Angin Timur', bgFile: './assets/themes/month-05-mei.jpg' },
  6: { month: 6, monthName: 'Juni', edition: 'Bima Sakti Utara', bgFile: './assets/themes/month-06-juni.jpg' },
  7: { month: 7, monthName: 'Juli', edition: 'Konstelasi Kristal', bgFile: './assets/themes/month-07-juli.jpg' },
  8: { month: 8, monthName: 'Agustus', edition: 'Cakrawala Saga', bgFile: './assets/themes/month-08-agustus.jpg' },
  9: { month: 9, monthName: 'September', edition: 'Kabut Samudra', bgFile: './assets/themes/month-09-september.jpg' },
  10: { month: 10, monthName: 'Oktober', edition: 'Kilau Meteor', bgFile: './assets/themes/month-10-oktober.jpg' },
  11: { month: 11, monthName: 'November', edition: 'Cahaya Ophiuchus', bgFile: './assets/themes/month-11-november.jpg' },
  12: { month: 12, monthName: 'Desember', edition: 'Muson Zamrud', bgFile: './assets/themes/month-12-desember.jpg' },
});

function classifySentiment(text) {
  const s = String(text || '').toLowerCase();
  if (/sangat baik|makmur|bahagia|selamat|kekal|kaya|mulia|anugerah|wasesa|tunggak semi|wibawa|sinaba|yuwana|berekat|pengantin|begja|sri|lungguh|dana|gedhong|mukti|kebak|tercapai|beruntung|dicintai|damai|tenteram|rida/.test(s)) {
    return 'good';
  }
  if (/sangat buruk|sangat jelek|celaka|mati|pati|cerai|sengsara|miskin|melarat|nahas|musuh|jahat|buruk|tidak baik|jelek|lara|wirang|punggel|benci|boros|sukar|kalah|rugi|halangan|kurang/.test(s)) {
    return 'caution';
  }
  return 'neutral';
}

/**
 * Evaluate overall 5-tier Fortune Spectrum (5=Biru Sangat Baik .. 1=Merah Perlu Kehati-hatian)
 * plus structured diagram stats for each topic!
 */
export function evaluateBundleSpectrum(b) {
  let score = 68;
  let breakdownStats = { good: 0, neutral: 0, caution: 0, total: 0 };

  if (b.intent === 'jodoh' && b.kitabC.marriageSuite) {
    const m = b.kitabC.marriageSuite.data;
    const items = [
      b.kitabA.partnership?.data?.verdict,
      b.kitabB.jodohCelaka?.data?.pair?.status,
      m.no15?.meaning, m.no16?.meaning, m.no17?.meaning,
      m.no18?.meaning, m.no19?.meaning, m.no20?.meaning,
      m.no21?.verdict, m.no22?.name, m.no23?.meaning,
      m.no24?.result, m.no25?.result,
    ].filter(Boolean);

    items.forEach((txt) => {
      const cls = classifySentiment(txt);
      breakdownStats[cls] += 1;
      breakdownStats.total += 1;
    });
    score = Math.round(((breakdownStats.good + breakdownStats.neutral * 0.5) / Math.max(1, breakdownStats.total)) * 100);
  } else if (b.intent === 'profil' || b.intent === 'rezeki') {
    const bp = b.kitabC.birthProfile.data;
    const avgSrigati = bp.palSrigati96.reduce((acc, r) => acc + r.numericScore, 0) / bp.palSrigati96.length;
    // Calibrated realistically across all 5 spectrum tiers (Merah <44, Jingga 44..55, Kuning 56..67, Hijau 68..79, Biru >=80)
    const srigatiPct = Math.min(98, Math.max(24, Math.round(((avgSrigati - 1.8) / 2.6) * 74 + 24)));
    const rakamMap = { 1: 95, 2: 88, 3: 84, 4: 76, 5: 56, 6: 34, 7: 26 };
    const rakamScore = rakamMap[bp.pancasuda104.r] || 60;
    const namaScore = bp.nama65.isCocok ? 94 : bp.nama65.rem <= 2 ? 62 : 42;
    const mod9Map = { 1: 92, 2: 34, 3: 80, 4: 44, 5: 88, 6: 32, 7: 86, 8: 28, 9: 95 };
    const mod9Score = mod9Map[bp.mod9_106.r] || 60;
    const mod8Map = { 1: 88, 2: 34, 3: 46, 4: 38, 5: 86, 6: 30, 7: 82, 8: 94 };
    const mod8Score = mod8Map[bp.mod8_107.r] || 60;
    const watakCombined = Math.round((mod9Score + mod8Score) / 2);
    score = Math.round((srigatiPct * 0.25) + (rakamScore * 0.30) + (namaScore * 0.15) + (watakCombined * 0.30));
    breakdownStats = { srigatiPct, rakamScore, namaScore, mod9Score: watakCombined };
  } else if (b.intent === 'hari-baik') {
    const dC = b.kitabC.directionsArch.data;
    const dB = b.kitabB.dailyOmens.data;
    const goodSlots = dB.ketikaSlots.filter((k) => k.status === 'Baik').length;
    const items = [dC.pindah151.text, dC.rumah176.text, dB.jafarDay];
    let pts = goodSlots * 15;
    items.forEach((t) => {
      const c = classifySentiment(t);
      pts += c === 'good' ? 22 : c === 'neutral' ? 12 : 4;
    });
    score = Math.min(96, Math.max(20, Math.round((pts / 110) * 100)));
  } else if (b.intent === 'tanya-cepat') {
    const falCls = classifySentiment(`${b.fal.entry.status} ${b.fal.entry.omen}`);
    const nujCls = classifySentiment(b.nujum.data.answerText);
    const map = { good: 90, neutral: 58, caution: 24 };
    score = Math.round((map[falCls] + map[nujCls]) / 2);
  } else if (b.intent === 'manazil-bulan' && b.manazil?.data) {
    const rt = b.manazil.data.sidereal.rating;
    score = rt === 'saad' ? 88 : rt === 'mumtazij' ? 74 : 58;
  } else {
    // langit-nyata (scientific astronomy — always celestial sapphire/teal!)
    score = b.astroBirth.data.isOphiuchusSun ? 94 : 84;
  }

  let level = 3;
  if (score >= 80) level = 5;
  else if (score >= 68) level = 4;
  else if (score >= 56) level = 3;
  else if (score >= 44) level = 2;
  else level = 1;

  return {
    score,
    level,
    spectrum: FORTUNE_SPECTRUM[level],
    stats: breakdownStats,
  };
}

// Pure 2D Flat-Editorial / Gouache Art Gallery for Front & Back Cards (ZERO 3D/Futuristic Renders, ZERO Text, ZERO Religious Symbols!)
const CARD_BACKDROP_GALLERY = Object.freeze([
  './assets/art/card-2d-samudra-senja.jpg',
  './assets/art/card-2d-rimba-zamrud.jpg',
  './assets/art/card-2d-lembayung-purnama.jpg',
  './assets/art/card-2d-embun-pinus.jpg',
  './assets/art/card-2d-padang-saffron.jpg',
  './assets/art/card-2d-bunga-malam.jpg',
  './assets/themes/month-01-januari.jpg',
  './assets/themes/month-02-februari.jpg',
  './assets/themes/month-03-maret.jpg',
  './assets/themes/month-04-april.jpg',
  './assets/themes/month-05-mei.jpg',
  './assets/themes/month-06-juni.jpg',
  './assets/themes/month-07-juli.jpg',
  './assets/themes/month-08-agustus.jpg',
  './assets/themes/month-09-september.jpg',
  './assets/themes/month-10-oktober.jpg',
  './assets/themes/month-11-november.jpg',
  './assets/themes/month-12-desember.jpg',
  './assets/themes/default-cosmic-astrolabe.jpg',
  './assets/themes/event-ophiuchus.jpg',
  './assets/themes/event-new-year-horizon.jpg',
  './assets/covers/hijri-cover-1447.jpg',
  './assets/covers/hijri-cover-1448.jpg',
  './assets/covers/hijri-cover-1449.jpg',
  './assets/covers/hijri-cover-1450.jpg',
]);

const CARD_SURFACE_PATTERNS = Object.freeze(['diamond', 'dots', 'meridian', 'chevron', 'waves', 'hex']);

function quickSeedInt(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Lucky Color / Element Jewel Palettes (Kitab A Unsur Api/Tanah/Angin/Air + Topic Fallbacks)
// Drives the visual card frame & toolbar aura so users with "Seimbang" scores get rich, personal color variety
// while the compact 5-tier Spectrum Box keeps its authentic score color (Red..Blue)!
export const LUCKY_COLOR_THEMES = Object.freeze({
  Air: {
    key: 'Air',
    colorName: 'Biru Safir (Unsur Air)',
    colorNameEn: 'Ocean Sapphire (Water Element)',
    accent: '#38bdf8',
    primary: '#0284c7',
    accentSoft: 'rgba(14, 165, 233, 0.22)',
    border: '#7dd3fc',
    glow: 'rgba(56, 189, 248, 0.34)',
    surface: 'linear-gradient(150deg, #07172d 0%, #0d2b54 52%, #071428 100%)',
    mastheadGrad: 'linear-gradient(128deg, #081833 0%, #103263 54%, #174982 100%)',
    printBg: '#f0f9ff',
    printAccent: '#0369a1',
    printBorder: '#0284c7',
    railHarmony: { accent: '#d4a652', accentLight: '#b47c2a', border: 'rgba(212, 166, 82, 0.46)', borderLight: 'rgba(180, 124, 42, 0.36)', soft: 'rgba(212, 166, 82, 0.16)', softLight: 'rgba(180, 124, 42, 0.10)' },
  },
  Api: {
    key: 'Api',
    colorName: 'Merah Delima (Unsur Api)',
    colorNameEn: 'Ruby Garnet (Fire Element)',
    accent: '#fb7185',
    primary: '#e11d48',
    accentSoft: 'rgba(225, 29, 72, 0.22)',
    border: '#fda4af',
    glow: 'rgba(251, 113, 133, 0.32)',
    surface: 'linear-gradient(150deg, #240c16 0%, #431426 52%, #1a0a12 100%)',
    mastheadGrad: 'linear-gradient(128deg, #2c0d1b 0%, #521730 54%, #6e1f3e 100%)',
    printBg: '#fff1f2',
    printAccent: '#be123c',
    printBorder: '#e11d48',
    railHarmony: { accent: '#38bdf8', accentLight: '#2563eb', border: 'rgba(56, 189, 248, 0.44)', borderLight: 'rgba(37, 99, 235, 0.34)', soft: 'rgba(56, 189, 248, 0.14)', softLight: 'rgba(37, 99, 235, 0.09)' },
  },
  Tanah: {
    key: 'Tanah',
    colorName: 'Hijau Zamrud (Unsur Tanah)',
    colorNameEn: 'Royal Emerald (Earth Element)',
    accent: '#34d399',
    primary: '#059669',
    accentSoft: 'rgba(16, 185, 129, 0.22)',
    border: '#6ee7b7',
    glow: 'rgba(52, 211, 153, 0.32)',
    surface: 'linear-gradient(150deg, #071e1b 0%, #0d3a31 52%, #071717 100%)',
    mastheadGrad: 'linear-gradient(128deg, #082a24 0%, #0f4a3f 54%, #186454 100%)',
    printBg: '#ecfdf5',
    printAccent: '#047857',
    printBorder: '#10b981',
    railHarmony: { accent: '#d4a652', accentLight: '#b47c2a', border: 'rgba(212, 166, 82, 0.46)', borderLight: 'rgba(180, 124, 42, 0.36)', soft: 'rgba(212, 166, 82, 0.16)', softLight: 'rgba(180, 124, 42, 0.10)' },
  },
  Angin: {
    key: 'Angin',
    colorName: 'Ungu Kecubung (Unsur Angin)',
    colorNameEn: 'Imperial Amethyst (Air Element)',
    accent: '#a78bfa',
    primary: '#7c3aed',
    accentSoft: 'rgba(124, 58, 237, 0.22)',
    border: '#c4b5fd',
    glow: 'rgba(167, 139, 250, 0.34)',
    surface: 'linear-gradient(150deg, #16102d 0%, #2a1c56 52%, #120d26 100%)',
    mastheadGrad: 'linear-gradient(128deg, #1b123b 0%, #311f69 54%, #452c8c 100%)',
    printBg: '#f5f3ff',
    printAccent: '#6d28d9',
    printBorder: '#7c3aed',
    railHarmony: { accent: '#2dd4bf', accentLight: '#0f766e', border: 'rgba(45, 212, 191, 0.44)', borderLight: 'rgba(15, 118, 110, 0.34)', soft: 'rgba(45, 212, 191, 0.14)', softLight: 'rgba(15, 118, 110, 0.09)' },
  },
  Jodoh: {
    key: 'Jodoh',
    colorName: 'Mawar Permata (Harmoni Pasangan)',
    colorNameEn: 'Rose Jewel (Couple Harmony)',
    accent: '#f472b6',
    primary: '#db2777',
    accentSoft: 'rgba(219, 39, 119, 0.22)',
    border: '#f9a8d4',
    glow: 'rgba(244, 114, 182, 0.32)',
    surface: 'linear-gradient(150deg, #240e20 0%, #441838 52%, #1c0b1a 100%)',
    mastheadGrad: 'linear-gradient(128deg, #361029 0%, #5c1b44 54%, #7a2459 100%)',
    printBg: '#fdf2f8',
    printAccent: '#be185d',
    printBorder: '#db2777',
    railHarmony: { accent: '#38bdf8', accentLight: '#2563eb', border: 'rgba(56, 189, 248, 0.44)', borderLight: 'rgba(37, 99, 235, 0.34)', soft: 'rgba(56, 189, 248, 0.14)', softLight: 'rgba(37, 99, 235, 0.09)' },
  },
  Pirus: {
    key: 'Pirus',
    colorName: 'Pirus Samudra (Langkah Baik)',
    colorNameEn: 'Turquoise Sea (Auspicious Step)',
    accent: '#2dd4bf',
    primary: '#0d9488',
    accentSoft: 'rgba(13, 148, 136, 0.22)',
    border: '#5eead4',
    glow: 'rgba(45, 212, 191, 0.32)',
    surface: 'linear-gradient(150deg, #071e24 0%, #0d3a44 52%, #07181d 100%)',
    mastheadGrad: 'linear-gradient(128deg, #0a2a33 0%, #124857 54%, #196476 100%)',
    printBg: '#f0fdfa',
    printAccent: '#0f766e',
    printBorder: '#14b8a6',
    railHarmony: { accent: '#d4a652', accentLight: '#b47c2a', border: 'rgba(212, 166, 82, 0.46)', borderLight: 'rgba(180, 124, 42, 0.36)', soft: 'rgba(212, 166, 82, 0.16)', softLight: 'rgba(180, 124, 42, 0.10)' },
  },
});

export function resolveLuckyColorTheme(element = '', intent = 'profil', hasMother = true) {
  const el = String(element || '').trim().toLowerCase();
  if (intent === 'jodoh') return LUCKY_COLOR_THEMES.Jodoh;
  if (intent === 'hari-baik' || intent === 'nama-anak') return LUCKY_COLOR_THEMES.Pirus;
  if (intent === 'tanya-cepat' || intent === 'manazil-bulan') return LUCKY_COLOR_THEMES.Angin;
  if (intent === 'langit-nyata') return LUCKY_COLOR_THEMES.Air;
  if (hasMother) {
    if (el === 'api' || el === 'fire') return LUCKY_COLOR_THEMES.Api;
    if (el === 'tanah' || el === 'earth') return LUCKY_COLOR_THEMES.Tanah;
    if (el === 'angin' || el === 'udara' || el === 'air_wind') return LUCKY_COLOR_THEMES.Angin;
    if (el === 'air' || el === 'water') return LUCKY_COLOR_THEMES.Air;
  }
  if (intent === 'rezeki') return LUCKY_COLOR_THEMES.Tanah;
  return LUCKY_COLOR_THEMES.Air;
}

/**
 * Resolve combined Card Visual Theme:
 * - Visual Aura & Frame driven by the user's Kitab Lucky Color / Element (Warna Keberuntungan!)
 *   so cards stay jewel-toned and personally varied instead of monotonous yellow!
 * - Authentic 5-Tier Fortune Spectrum metadata (spectrumLevel, tierName, spectrumAccent, spectrumColorName)
 *   preserved cleanly for the compact spectrum score box inside both toolbar & card!
 */
export function resolveCardTheme(monthNum = 12, gender = 'L', spectrumLevel = 4, { intent = 'profil', seed = '', element = '', hasMother = true } = {}) {
  const m = Math.min(12, Math.max(1, Number(monthNum) || 12));
  const mo = MONTHLY_ART_EDITIONS[m] || MONTHLY_ART_EDITIONS[12];
  const sp = FORTUNE_SPECTRUM[spectrumLevel] || FORTUNE_SPECTRUM[4];
  const lucky = resolveLuckyColorTheme(element, intent, hasMother);
  const isFemale = String(gender || 'L').toUpperCase() === 'P';

  const intentOffsets = {
    profil: 0,
    jodoh: 3,
    rezeki: 6,
    'hari-baik': 9,
    'manazil-bulan': 13,
    'langit-nyata': 14,
    'tanya-cepat': 17,
    'nama-anak': 15,
  };
  const h = quickSeedInt(`${seed}|${intent}|${m}|${isFemale ? 'P' : 'L'}|${spectrumLevel}|${lucky.key}`);
  const frontIdx = ((m - 1) + (intentOffsets[intent] || 0) + (seed ? (h % 5) : 0)) % CARD_BACKDROP_GALLERY.length;
  let backIdx = (frontIdx + 7 + (h % 11)) % CARD_BACKDROP_GALLERY.length;
  if (backIdx === frontIdx) backIdx = (backIdx + 1) % CARD_BACKDROP_GALLERY.length;
  const patternId = CARD_SURFACE_PATTERNS[(h + (intentOffsets[intent] || 0)) % CARD_SURFACE_PATTERNS.length];

  return {
    month: mo.month,
    monthName: mo.monthName,
    edition: mo.edition,
    bgFile: CARD_BACKDROP_GALLERY[frontIdx] || mo.bgFile,
    backBgFile: CARD_BACKDROP_GALLERY[backIdx] || './assets/art/art-card-back-ornate.jpg',
    patternId,
    genderCode: isFemale ? 'P' : 'L',
    genderDisplay: isFemale ? 'Perempuan' : 'Laki-laki',
    ornamentStyle: isFemale ? 'filigree' : 'geometric',
    // Preserve exact 5-tier score spectrum for the compact spectrum bar box
    level: sp.level,
    tierName: sp.tierName,
    spectrumColorName: sp.colorName,
    spectrumAccent: sp.accent,
    spectrumPrimary: sp.primary,
    spectrumBorder: sp.border,
    // Drive card frame, surface, masthead & toolbar visuals with Warna Keberuntungan (Lucky Color!)
    luckyKey: lucky.key,
    colorName: lucky.colorName,
    colorNameEn: lucky.colorNameEn,
    accent: lucky.accent,
    primary: lucky.primary,
    accentSoft: lucky.accentSoft,
    border: lucky.border,
    glow: lucky.glow,
    surface: lucky.surface,
    mastheadGrad: lucky.mastheadGrad,
    printBg: lucky.printBg,
    printAccent: lucky.printAccent,
    printBorder: lucky.printBorder,
    railHarmony: lucky.railHarmony,
  };
}

/**
 * Refined bank-note / manuscript corner ornament SVG (zero religious symbols).
 */
export function renderCardCornerSvg(ornamentStyle, positionClass = '') {
  if (ornamentStyle === 'filigree') {
    return `<svg class="card-ornament ${positionClass}" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M6 54 C6 22, 22 6, 54 6" fill="none" stroke="currentColor" stroke-width="1.6" />
      <path d="M12 44 C14 25, 25 14, 44 12" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.7" />
      <circle cx="15" cy="15" r="2.6" fill="currentColor" />
    </svg>`;
  }
  return `<svg class="card-ornament ${positionClass}" viewBox="0 0 64 64" aria-hidden="true">
    <polyline points="6,50 6,6 50,6" fill="none" stroke="currentColor" stroke-width="1.8" />
    <polyline points="13,38 13,13 38,13" fill="none" stroke="currentColor" stroke-width="0.9" opacity="0.7" />
    <rect x="10.5" y="10.5" width="5" height="5" transform="rotate(45 13 13)" fill="currentColor" />
  </svg>`;
}

// 12 Poetic, Dignified, Warm Nusantara & Islamic Wisdom Notices (never preachy, never repeats back-to-back!)
export const ANTI_SYIRIK_NOTICES = Object.freeze([
  {
    title: 'Cermin Diri, Bukan Penentu Takdir',
    text: 'Hitungan huruf dan kalender hanyalah cermin untuk mengenal diri. Ketetapan sejati tetap di tangan Allah semata—melangkahlah tenang dengan doa dan ikhtiar terbaik.',
  },
  {
    title: 'Adab Membaca Warisan Klasik',
    text: 'Para pujangga menyusun hisab agar manusia lebih berhati-hati dalam bersikap, bukan untuk menyandarkan nasib pada angka. Jaga tauhid, utamakan amal baik.',
  },
  {
    title: 'Yang Baik Jadi Semangat, Yang Kurang Jadi Pengingat',
    text: 'Jika terbaca kebaikan, syukuri dan wujudkan lewat usaha nyata; jika ada catatan waspada, jadikan bahan mawas diri tanpa rasa takut maupun takhayul.',
  },
  {
    title: 'Bintang Hanyalah Ciptaan-Nya',
    text: 'Langit, matahari, dan hari-hari beredar atas izin Sang Pencipta—tidak punya kuasa memberi untung atau rugi. Sandarkan harapan hanya kepada Tuhan Yang Maha Esa.',
  },
  {
    title: 'Setiap Hari Baik Bila Niatnya Baik',
    text: 'Tidak ada hari sial bagi hati yang tulus berikhtiar. Nikmati khasanah 4 kitab klasik ini sebagai wawasan budaya sambil tetap mengawali rencana dengan doa.',
  },
  {
    title: 'Ikhtiar & Akhlak Melampaui Hitungan',
    text: 'Keharmonisan jodoh dan kelapangan rezeki dibangun dari akhlak, kejujuran, serta rida Tuhan—jauh lebih besar nilainya daripada sekadar kecocokan angka.',
  },
  {
    title: 'Kearifan Leluhur, Kejernihan Iman',
    text: 'Mempelajari naskah klasik memperkaya pandangan sejarah kita. Tetap jernih akal sehatnya, kokoh keyakinannya, dan jauh dari sikap syirik.',
  },
  {
    title: 'Ilmu Titen untuk Mawas Diri',
    text: 'Dalam tradisi Nusantara, membaca tanda waktu adalah latihan kesabaran dan kesiapan batin—bukan kepastian gaib. Doa yang tulus selalu lebih utama.',
  },
  {
    title: 'Peta Budaya, Bukan Kunci Masa Depan',
    text: 'Masa depan Anda tidak pernah dikunci oleh tanggal lahir atau ejaan nama. Teruslah belajar, berkarya, dan bertawakal hanya kepada Allah.',
  },
  {
    title: 'Tenang Melangkah Tanpa Takhayul',
    text: 'Ambil hikmah yang menenangkan hati dan tinggalkan kecemasan yang tidak berdasar. Keselamatan dan keberkahan sepenuhnya bersumber dari kasih sayang Tuhan.',
  },
  {
    title: 'Musyawarah & Ilmu Tetap yang Utama',
    text: 'Saat mengambil keputusan besar, jadikan akal sehat, musyawarah keluarga, dan doa sebagai pijakan utama—naskah klasik cukup sebagai bahan renungan tambahan.',
  },
  {
    title: 'Jaga Hati, Syukuri Perjalanan',
    text: 'Terima kasih telah menelusuri khasanah naskah Nusantara. Semoga menambah keluasan wawasan tanpa sedikit pun menggeser tawakal kita kepada Tuhan Yang Maha Esa.',
  },
]);

import { drawRandomAntiSyirikQuote, TOTAL_ANTI_SYIRIK_QUOTES } from './anti-syirik-vault.js';

export { TOTAL_ANTI_SYIRIK_QUOTES };

export function getNextAntiSyirikNotice() {
  return drawRandomAntiSyirikQuote();
}
