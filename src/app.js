// ASTRA NASKAH — Cute Animated 2D Icons + Quiet Luxury UI + Two-Sided Diagram Cards + Clickable Story Reader
// Strict Zero Cross-Contamination: Each kitab plugin runs in complete isolation!

import { resolveCalendarContext, formatIndonesianDate, getLiveClockSnapshot } from './core/calendar.js';
import { deterministicHash } from './core/provenance.js';
import { latinToJawi, latinToTajulArabic, resolveDualScripts, parseAksaraJawaNglegena, extractDefaultFamousName } from './core/transliteration.js';
import {
  buildBundleCacheKey,
  getCachedBundle,
  setCachedBundle,
  verifyIsolatedBundleIntegrity,
  recordComputeDuration,
  getCalcGuardMetrics,
} from './core/calc-guard.js';
import { GLOSSARY_TERMS, GLOSSARY_BY_KEY, annotateGlossaryHtml, italicizeEnglishTermsInHtml, adaptTextForGender } from './core/glossary.js';
import {
  HAJAT_TYPES,
  evaluateHajatDate3Kitabs,
  recommendBestHajatDates,
  SOLVED_CLASSICAL_PROOFS,
  evaluateAkadDate3Kitabs,
  recommendBestAkadDates,
  evaluateBabyName3Kitabs,
  recommendBabyNames,
  pickQuizRound,
  HISTORICAL_DUEL_PRESETS,
} from './core/bonus-features.js';
import {
  SANAD_DISCIPLINES,
  EMPIRICAL_FIGURES,
  loadExtendedVerifiedFigures,
  getAllVerifiedFigures,
  getFigureAccuracyBadge,
  searchVerifiedFiguresLocal,
  getRandomTop10Figures,
  runEmpiricalAuditForObject,
  runEmpiricalFigureAudit,
} from './core/empirical-cases.js';
import {
  THREE_KITABS_PROFILE,
  ANTI_SYIRIK_PILLARS,
  SYAFII_EPISTEMOLOGY,
  YURISPRUDENSI_CORPUS,
  auditBundleJurisprudence,
} from './plugins/kaedah-yurisprudensi/index.js';
import {
  checkCanonicalConsistency,
  lockCanonicalProfile,
  listCanonicalProfiles,
  deleteCanonicalProfile,
  saveTrainingRecord,
  listTrainingRecords,
  exportTrainingJsonl,
} from './core/canonical-ledger.js';
import {
  evaluateBundleSpectrum,
  resolveCardTheme,
  renderCardCornerSvg,
  getNextAntiSyirikNotice,
} from './core/card-themes.js';
import {
  buildCompanionNarrativeAndWirid,
  triggerBulletproofPdfPrint,
  exportCardAsPng,
  exportCoupleDateCardPng,
  exportBatchCoupleDateCardsPng,
  triggerCoupleDateCardsPdf,
} from './core/card-exporter.js';
import {
  renderPlainSummaryWebHtml,
  triggerPlainSummaryPdfPrint,
  exportPlainSummaryPng,
} from './core/plain-summary.js';
import { LENTERA_SANAD_INFO } from './plugins/lentera-sanad-bridge/index.js';
import {
  loadIndonesiaRegions,
  loadGranularSumateraAceh,
  checkPemekaranUpdates,
  getRegionsMeta,
  getProvincesList,
  getRegenciesByProvince,
  findRegionById,
  findAnyLocationById,
  searchAllLocations,
} from './core/indonesia-regions.js';
import { getLivePrayerReminderSnapshot } from './plugins/hijri-imsakiyah/index.js';
import { getLang, setLang, t, getIntentCopy } from './core/i18n.js';
import { resolveCanonicalRootKey, buildVariantCardSpecs } from './core/variant-cards.js';
// Dev Quiz Arena, Hijri Calendar Modal, Open Badges 3.0 Verifier & Golden Tests are TRUE LAZY-LOADED
// via dynamic `await import(...)` ONLY when clicked — zero bytes downloaded during initial page load!
let _ob3ModPromise = null;
function loadOb3Module() {
  if (!_ob3ModPromise) _ob3ModPromise = import('./plugins/open-badges-studio/index.js');
  return _ob3ModPromise;
}
let _renunganModPromise = null;
function loadRenunganModule() {
  if (!_renunganModPromise) _renunganModPromise = import('./plugins/renungan-tokoh-audio/index.js?v=20270103');
  return _renunganModPromise;
}
let _signatureArtModPromise = null;
function loadSignatureArtModule() {
  if (!_signatureArtModPromise) _signatureArtModPromise = import('./plugins/astra-signature-art/index.js?v=20270103');
  return _signatureArtModPromise;
}
import {
  resolveCardAtelierVariant,
  renderAtelierFrameOverlaySvg,
  buildPortableCardCode,
  renderPortableBarcodeSvg,
  registerPortableCard,
  verifyPortableCardCode,
} from './plugins/card-atelier/index.js';
import {
  ACEH_PRAJA_ARCHIVE,
  ACEH_MANUSCRIPT_TRAIL,
  DOCUMENTED_PRAJA_PAIRS,
  inspectAcehPrajaName,
  evaluateAcehPrajaCouple,
} from './plugins/warisan-aceh-praja/index.js';
import {
  fetchPublicReviews,
  submitPublicReview,
} from './core/reviews-engine.js';
import {
  resolveToneMeta,
  classifyTextToneLevel,
  buildBintang12Insights,
  buildTajulMulukProfileInsights,
  buildBetaljemurProfileInsights,
  buildJodohBetaljemurInsights,
  buildJodohOtherKitabsInsights,
  buildHariBaikInsights,
} from './core/insight-reader.js';
import {
  listVisitorLogs,
  groupVisitorLogsByName,
  clearVisitorLogs,
  deleteVisitorLogsByIds,
  logVisitorQuery,
  exportVisitorLogsCsv,
  getSupabaseConfig,
  saveSupabaseConfig,
  testSupabaseConnection,
  getSavedRuleMode,
  saveRuleMode,
  verifyAdminPin,
  updateAdminPin,
  isUsingDefaultAdminPin,
} from './core/visitor-log.js';

import { runKitabBintang12Suite, calcGhalibMaghlub } from './plugins/bintang-dua-belas/index.js';
import { runKitabTajulMulukSuite, calcGhalib3Modes, lookupFalRasul, reconstructDairahHawalah } from './plugins/tajul-muluk/index.js';
import { runKitabBetaljemurSuite, calcIlmuNujum21 } from './plugins/betaljemur-adammakna/index.js';
import { ILMU_NUJUM_21_QUESTIONS } from './plugins/betaljemur-adammakna/data.js';
import {
  MANAZIL_28,
  runManazilAlQamarSuite,
  evaluateManazilCouple,
  renderManazilWheelSvg,
} from './plugins/manazil-al-qamar/index.js';
import {
  runAstronomyOverlay,
  computeLocalSolarDay,
  getSolarPranataMangsa,
  INDONESIA_CITIES,
  IAU_13_BOUNDARIES_TROPICAL_J2000,
  BINTANG_13_AUTHORITATIVE_SOURCES,
} from './plugins/astronomy-real-sky/index.js';
import { mountSky3DOrrery } from './plugins/astronomy-real-sky/orrery3d.js';
import {
  loadThemeManifest,
  resolveActiveTheme,
  getSavedThemeOverride,
  saveThemeOverride,
  getCustomFlowImage,
  saveCustomFlowImage,
  verifyImageWithFallback,
} from './plugins/theme-backdrop/index.js';
import {
  listGoogleFlowArtStock,
  renderCuteTopicIcon,
  renderTopicCorner2DShowcase,
  renderHeroSeamless2DArt,
  renderAcehPrajaBgSvg,
  HERO_SCENIC_ART_TOTAL,
  renderKitabBadgeFrame,
  renderAccuracyEmblemSvg,
  renderPersonalCardCrest,
  sepOrnament,
  uiIcon,
  renderSpectrumBarSvg,
  renderHarmonicRadarSvg,
  renderPalSrigatiSvg,
  renderCompatibilityDonutSvg,
  renderCompassRoseSvg,
  renderSolarArcSvg,
  renderAstrolabeSkySvg,
  renderOracleMatrixSvg,
  renderElementalCompassMiniSvg,
  renderMiniManazilPhaseSvg,
  renderWeeklyRhythmAndMetersSvg,
  renderFigure2DVectorAvatar,
  renderEditorialArtFillerSvg,
  renderPrajaMiniEmblemSvg,
  renderAcehHeritageCrestSvg,
  renderMicroVectorSepSvg,
} from './plugins/icon-art-studio/index.js';

const INTENTS = [
  {
    id: 'profil',
    name: 'Profil & Watak Diri',
    desc: 'Kenali sifat dasar, pantangan, ciri orang perlu diwaspadai, dan grafik hidup Anda.',
    tag: '4 Kitab Klasik + Sains Langit IAU',
    hint: 'Ketik nama Latin & tanggal Masehi—tulisan Jawi/Arab, Weton, Wuku, dan Hijriah terketik otomatis.',
  },
  {
    id: 'jodoh',
    name: 'Cek Jodoh & Pasangan',
    desc: 'Lihat kecocokan rumah tangga dari 4 kitab klasik lengkap dengan penjabaran mudah dipahami.',
    tag: '4 Kitab Terpisah + 11 Rumus Betaljemur',
    hint: 'Masukkan nama dan tanggal lahir Masehi Anda serta pasangan—tanpa perlu tahu tulisan Arab atau weton.',
  },
  {
    id: 'rezeki',
    name: 'Rezeki, Karier & Nasib',
    desc: 'Arah usaha cocok, puncak siklus rezeki 108 tahun Pal Srigati, dan pantangan usaha.',
    tag: 'Kompas Wiji 5 & Grafik Pal Srigati',
    hint: 'Isi data singkat di bawah untuk melihat arah usaha cocok dan siklus peruntungan tiap 6 tahun.',
  },
  {
    id: 'hari-baik',
    name: 'Hari Baik & Arah Hajat',
    desc: 'Cek tanggal rencana, kompas 8 penjuru Naga, jam Matahari lokal, serta pindah/bangun rumah.',
    tag: 'Kompas 8 Arah & 12 Jam Matahari',
    hint: 'Pilih tanggal rencana hajat (Masehi) dan kota terdekat agar jam Matahari terbit/terbenam akurat.',
  },
  {
    id: 'tanya-cepat',
    name: 'Tanya Cepat (Fal & Nujum)',
    desc: 'Pilih pertanyaan, kocok kartu klasik dua kitab, dan baca jawaban beserta penjelasannya.',
    tag: 'Fal Rasul 4 Lemparan & Matriks Nujum 21×21',
    hint: 'Pilih pertanyaan yang paling dekat dengan situasi Anda, lalu klik tombol untuk mengocok kartu.',
  },
  {
    id: 'manazil-bulan',
    name: 'Manāzil Bulan 28 (Al-Bīrūnī)',
    desc: 'Lacak rumah Bulan riil Anda di 28 bintang tetap menurut tabel asli Al-Bīrūnī (Al-Āthār 1000 M & Al-Tafhīm 1029 M).',
    tag: 'Kitab Ke-4 ✦ Astrolab 28 Stasiun Bulan',
    hint: 'Masukkan tanggal lahir atau rencana (Masehi) untuk memetakan posisi Bulan riil pada 28 Manāzil al-Qamar Al-Bīrūnī.',
  },
  {
    id: 'langit-nyata',
    name: 'Bintang Langit Nyata (Sains)',
    desc: 'Bandingkan zodiak kalender biasa dengan posisi Matahari asli di 13 rasi IAU (Ophiuchus).',
    tag: 'Peta 3D Presesi & Rasi Ke-13 Ophiuchus',
    hint: 'Masukkan tanggal lahir Masehi untuk melihat peta 3D posisi Matahari yang sesungguhnya.',
  },
  {
    id: 'nama-anak',
    name: 'Saran & Cek Nama Anak',
    desc: 'Cari rekomendasi & uji kecocokan nama buah hati lintas 4 kitab dari tanggal lahir & nama ibu.',
    tag: 'Betaljemur No. 65, Bintang 12 & Tajul Muluk',
    hint: 'Isi nama ibu & tanggal lahir/HPL anak—kosongkan nama calon anak jika ingin langsung dapat 6 rekomendasi terbaik.',
  },
];

const state = {
  intent: 'profil',
  cardSide: 'front',
  heroArtSeed: Math.floor(Math.random() * HERO_SCENIC_ART_TOTAL),
  ruleMode: getSavedRuleMode(),
  manifest: null,
  activeThemeMeta: null,
  adminUnlocked: false,
  adminTab: 'logs',
  adminLogView: 'grouped',
  adminSearch: '',
  adminSelectedLogIds: new Set(),
  activeView: 'intip',
  yurFilter: 'all',
  empCategory: 'all',
  empTop10: getRandomTop10Figures('all', 10),
  empActiveObject: EMPIRICAL_FIGURES[0],
  empSearchQuery: '',
  empSearchLoading: false,
  empSearchError: '',
  empManualMother: '',
  selectedEmpiricalId: 'habibie',
  homeOrrery: null,
  resultOrrery: null,
  sky3dVisible: (() => {
    try { return localStorage.getItem('astra_sky3d_visible') !== '0'; } catch { return true; }
  })(),
  plainSummaryOpen: false,
  toastTimer: null,
  toastFadeTimer: null,
  toastRemainingMs: 6000,
  toastStartedAt: 0,
  toastPaused: false,
  hasResult: false,
  isTokohPreview: false,
  sessionResults: new Map(), // Multi-topic session memory (kept hidden when switching topics until page close!)
  reviews: [],
  reviewPage: 0,
  reviewComposerOpen: false,
  reviewStar: 5,
  reviewStatusMsg: '',
  reviewStatusOk: true,
  reviewSubmitting: false,
  activeInsightsMap: new Map(), // Stores clickable story modal payloads by id
  quiz: {
    tab: 'quiz',
    questions: pickQuizRound(5),
    idx: 0,
    score: 0,
    answered: null,
    duelP1: 'Daud',
    duelP2: 'Jalut',
  },
  form: {
    name: '',
    famousName: '',
    forceFullNameB12: false,
    jawiCustom: '',
    tajulCustom: '',
    mother: '',
    motherJawiCustom: '',
    motherTajulCustom: '',
    father: '',
    fatherTajulCustom: '',
    gender: 'L',
    birthDate: '2000-08-17',
    partnerName: '',
    partnerFamousName: '',
    forceFullPartnerB12: false,
    partnerJawiCustom: '',
    partnerTajulCustom: '',
    partnerDate: '2002-04-20',
    akadDate: '',
    akadEventMode: 'akad',
    akadRangeDays: 180,
    akadCustomStart: '',
    akadCustomEnd: '',
    pickedAkadDates: [],
    hajatType: 'kerja',
    hajatName: '',
    childName: '',
    targetDate: new Date().toISOString().slice(0, 10),
    provinceId: '',
    regencyId: '',
    userPickedRegion: false,
    regionQuery: '',
    regionSyncNote: '',
    cityIndex: '0',
    customCityName: '',
    customCityLat: '-6.2088',
    customCityLon: '106.8456',
    customCityTz: '7',
    customCityStatus: '',
    afterAsar: false,
    nujumQ: 1,
    nujumLetter: 'B',
    falBits: ['ه', 'ه', 'ه', 'ه'],
  },
  variantSpecs: [],
  activeVariantIdx: 0,
  variantBaseForm: null,
  variantIntent: 'profil',
  quizArenaCtrl: null,
  hijriCalCtrl: null,
  lastBundle: null,
};

const $ = (id) => document.getElementById(id);

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function smartWordTrim(str, maxLen = 105) {
  const s = String(str || '').trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen).replace(/\s+\S*$/, '').trim();
  return `${cut || s.slice(0, maxLen)}…`;
}

function gl(str) {
  const g = state.lastBundle?.gender || state.form?.gender || 'L';
  return annotateGlossaryHtml(adaptTextForGender(str, g));
}

function openGlossaryModal(key) {
  const item = GLOSSARY_BY_KEY[key];
  if (!item) return;
  $('glossary-modal-origin').textContent = item.origin;
  $('glossary-modal-title').textContent = item.term;
  $('glossary-modal-body').innerHTML = `
    <div class="reader-section">
      <div class="reader-label"><span class="icon-lead">${uiIcon('book', 14)}</span><span class="icon-text-col">Arti Singkat Bahasa Sehari-hari</span></div>
      <p class="reader-text">${esc(item.short)}</p>
    </div>
    <div class="reader-section reader-good">
      <div class="reader-label"><span class="icon-lead" style="color:var(--emerald)">${uiIcon('info', 14)}</span><span class="icon-text-col">Penjelasan Lengkap &amp; Contoh</span></div>
      <p class="reader-text">${esc(item.detail)}</p>
    </div>
  `;
  $('modal-glossary').classList.remove('hidden');
}

function renderGlossaryFooter(filter = '') {
  const grid = $('glossary-grid');
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  const list = q
    ? GLOSSARY_TERMS.filter((g) => `${g.term} ${g.aliases.join(' ')} ${g.short} ${g.detail} ${g.origin}`.toLowerCase().includes(q))
    : GLOSSARY_TERMS;
  grid.innerHTML = list.length
    ? list
        .map(
          (g) => `<button type="button" class="glossary-card" data-glossary-key="${esc(g.key)}">
            <span class="glossary-card-origin">${esc(g.origin)}</span>
            <strong class="glossary-card-title">${esc(g.term)}</strong>
            <span class="glossary-card-desc">${esc(g.short)}</span>
          </button>`
        )
        .join('')
    : '<div class="muted">Tidak ada istilah yang cocok dengan pencarian Anda.</div>';
}

function joinSep(parts = []) {
  return parts.filter(Boolean).join(sepOrnament());
}

const BADGE_INFO = Object.freeze({
  VERBATIM: {
    cls: 'badge-verbatim',
    text: 'Sesuai Naskah Asli',
    explain: 'Dihitung 100% mengikuti rumus dan tabel asli pada halaman kitab cetakan tanpa diubah sedikit pun.',
  },
  ERRATA_FIX: {
    cls: 'badge-errata',
    text: 'Koreksi Salah Cetak',
    explain: 'Di buku cetakan lama ada salah ketik yang terbukti secara matematis; otomatis dibenarkan sambil tetap mencatat isi aslinya.',
  },
  ENHANCEMENT: {
    cls: 'badge-enhancement',
    text: 'Pelengkap Sistem',
    explain: 'Melengkapi bagian tabel yang terpotong di buku memakai pola kaidah internal kitab yang sama.',
  },
  ASTRONOMY: {
    cls: 'badge-astronomy',
    text: 'Data Astronomi Riil',
    explain: 'Dihitung dari posisi Matahari & Bulan nyata di langit menurut standar astronomi modern (IAU).',
  },
  SOURCE_GAP: {
    cls: 'badge-gap',
    text: 'Bagian Hilang di Buku',
    explain: 'Bagian ini memang kosong atau terlewat di cetakan asli buku; disampaikan jujur tanpa mengarang.',
  },
});

function renderBadges(badges = []) {
  const seen = new Set();
  const deduped = badges.filter((b) => {
    const k = `${b.type}:${b.citation || ''}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  return `<div class="badge-row">${deduped
    .map((b) => {
      const m = BADGE_INFO[b.type] || BADGE_INFO.VERBATIM;
      const tip = `${m.explain}${b.citation ? ' Sumber: ' + b.citation : ''}`;
      return `<span class="badge ${m.cls}" title="${esc(tip)}">${esc(m.text)}</span>`;
    })
    .join('')}</div>`;
}

function renderBadgeExplainer() {
  return `<details class="badge-explainer">
    <summary><span class="icon-lead">${uiIcon('info', 15)}</span><span class="icon-text-col">Apa arti label "Sesuai Naskah Asli" &amp; label warna lainnya?</span></summary>
    <div class="explainer-grid">
      ${Object.values(BADGE_INFO)
        .map(
          (m) => `<div class="explainer-item">
            <div><span class="badge ${m.cls}">${esc(m.text)}</span></div>
            <span>${esc(m.explain)}</span>
          </div>`
        )
        .join('')}
    </div>
  </details>`;
}

function renderAuditDrawer(steps = [], badges = [], label = 'Lihat Rumus & Halaman Asli Kitab', extraHtml = '') {
  const notes = badges
    .filter((b) => b.originalRaw || b.rationale)
    .map((b) => {
      const m = BADGE_INFO[b.type] || BADGE_INFO.VERBATIM;
      return `<div class="errata-note"><strong>${esc(m.text)} (${esc(b.citation)}):</strong> ${
        b.originalRaw ? `<em>Cetakan asli:</em> ${esc(b.originalRaw)}. ` : ''
      }${esc(b.rationale || '')}</div>`;
    })
    .join('');

  return `<details class="audit-box">
    <summary>${esc(label)}</summary>
    ${notes}
    <ul class="audit-list">
      ${steps
        .map(
          (s) => `<li class="audit-item">
            <strong>${esc(s.label)}</strong>: <span class="font-mono">${esc(s.value ?? s.output ?? '—')}</span>
            <div class="muted" style="font-size:0.75rem">Cara hitung: ${esc(s.formula ?? s.input ?? '—')}</div>
          </li>`
        )
        .join('')}
    </ul>
    ${extraHtml}
  </details>`;
}

// Render clickable plain-Indonesian insight tile with 5-Tier Blue-to-Red Severity Coloring + Gender-Aware Phrasing!
function renderClickableInsightTile(item, { wide = false } = {}) {
  state.activeInsightsMap.set(item.id, item);
  const g = state.lastBundle?.gender || state.form?.gender || 'L';
  const titleTxt = adaptTextForGender(item.title, g);
  const shortTxt = adaptTextForGender(item.short, g);
  const lv = item.toneLevel || classifyTextToneLevel(`${titleTxt} ${shortTxt}`);
  const meta = resolveToneMeta(lv);
  return `<button type="button" class="insight-tile tone-lv-${meta.level} ${wide ? 'insight-tile-wide' : ''}" data-insight-id="${esc(item.id)}">
    <div class="insight-head-row">
      <div class="kv-k">${esc(item.kicker)}</div>
      <span class="tone-pill tone-pill-${meta.level}">${esc(meta.label)}</span>
    </div>
    <div class="kv-v tone-text-${meta.level}">${italicizeEnglishTermsInHtml(esc(titleTxt))}</div>
    <div class="kv-note">${italicizeEnglishTermsInHtml(esc(shortTxt))}</div>
    <div class="insight-cta"><span>Baca penjabaran &amp; pantangan</span> ${uiIcon('arrowRight', 13)}</div>
  </button>`;
}

// Render 2-column insight grid cleanly: if odd count, last card spans full width (so zero cramped boxes!);
// the seamless 2D Khazanah panoramic art now sits OUTSIDE the inner box below "Lihat Rumus..." to fill leftover vertical card height!
function renderInsightGridWithArtFiller(cards) {
  const list = Array.isArray(cards) ? cards.filter(Boolean) : [];
  const hasOddLast = list.length % 2 === 1;
  const tilesHtml = list
    .map((item, idx) => renderClickableInsightTile(item, { wide: hasOddLast && idx === list.length - 1 }))
    .join('');
  return `<div class="kv-grid">${tilesHtml}</div>`;
}

function renderKitabBottomKhazanah(kitabId, seed = 'ASTRA') {
  return renderEditorialArtFillerSvg(seed || 'ASTRA', { kitabId, panoramic: true });
}

function computeExactLiveAge(birthIsoDate, now = new Date()) {
  const m = String(birthIsoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const by = Number(m[1]), bm = Number(m[2]) - 1, bd = Number(m[3]);
  const birth = new Date(by, bm, bd, 0, 0, 0);
  if (Number.isNaN(birth.getTime()) || birth > now) return null;
  let years = now.getFullYear() - by;
  let months = now.getMonth() - bm;
  let days = now.getDate() - bd;
  if (days < 0) {
    const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthDays;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  const pad2 = (n) => String(n).padStart(2, '0');
  return {
    years,
    months,
    days,
    clock: `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`,
  };
}

function updateResultLiveAgeBadge(now = new Date()) {
  const el = $('result-live-age');
  if (!el) return;
  const b = state.lastBundle;
  // Show Live Age ONLY on personal birth-date topics (NEVER on Jodoh, Hari Baik, Tanya Cepat, Nama Anak, or Kuis!)
  const SHOW_LIVE_AGE_INTENTS = new Set(['profil', 'rezeki', 'langit-nyata', 'manazil-bulan']);
  if (!b || !SHOW_LIVE_AGE_INTENTS.has(b.intent) || !b.birthCal?.gregorian?.isoDate) {
    el.classList.add('hidden');
    return;
  }
  const isEn = getLang() === 'en';
  const birthIso = String(b.birthCal.gregorian.isoDate || '');
  const birthYr = Number(birthIso.slice(0, 4)) || 0;
  const deathIso = String(b.figureMeta?.deathDate || '').trim();
  const eraStr = String(b.figureMeta?.era || '');

  // 1. Explicit deathDate on verified figure -> exact Hidup – Wafat lifespan (NEVER ticking live age!)
  if (/^\d{4}-\d{2}-\d{2}$/.test(deathIso)) {
    const dYr = Number(deathIso.slice(0, 4));
    const lived = Math.max(0, dYr - birthYr);
    el.classList.remove('hidden');
    el.innerHTML = `<span class="tla-k"><span class="tla-live-star" aria-hidden="true">✦</span>${isEn ? 'Life Span (Passed Away)' : 'Hidup – Wafat / Meninggal'}</span>
      <strong class="tla-v">${birthYr} – ${dYr} <span class="tla-sub">(${isEn ? `Aged ${lived}` : `Wafat ${lived} Thn`})</span></strong>`;
    return;
  }

  // 2. Era string lifespan range (supports 3-digit & 4-digit years, e.g. "571–632 M" or "1936–2019")
  const spanM = eraStr.match(/\b(\d{3,4})\s*[–-]\s*(\d{3,4})(\s*M)?\b/i);
  if (spanM) {
    const y1 = Number(spanM[1]);
    const y2 = Number(spanM[2]);
    const livedYrs = Math.max(0, y2 - y1);
    const suf = spanM[3] ? ' M' : '';
    el.classList.remove('hidden');
    el.innerHTML = `<span class="tla-k"><span class="tla-live-star" aria-hidden="true">✦</span>${isEn ? 'Life Span (Passed Away)' : 'Hidup – Wafat / Meninggal'}</span>
      <strong class="tla-v">${y1} – ${y2}${suf} <span class="tla-sub">(${isEn ? `Aged ${livedYrs}` : `Wafat ${livedYrs} Thn`})</span></strong>`;
    return;
  }

  // 3. Historical figure born before 1912 without explicit death year
  if (birthYr > 0 && birthYr < 1912) {
    const isProphetDefault = birthIso === '0571-04-20' && /muhammad/i.test(b.displayName || '');
    el.classList.remove('hidden');
    el.innerHTML = isProphetDefault
      ? `<span class="tla-k"><span class="tla-live-star" aria-hidden="true">✦</span>${isEn ? 'Historical Life Span' : 'Hidup – Wafat (Sirah)'}</span>
         <strong class="tla-v">571 – 632 M <span class="tla-sub">(${isEn ? '63 Hijri Yrs' : 'Wafat 63 Thn Hijriah'})</span></strong>`
      : `<span class="tla-k"><span class="tla-live-star" aria-hidden="true">✦</span>${isEn ? 'Historical Figure' : 'Hidup – Wafat (Sejarah)'}</span>
         <strong class="tla-v">${isEn ? 'Born' : 'Lahir'} ${birthYr}${birthYr < 1000 ? ' M' : ''} <span class="tla-sub">(${isEn ? 'Deceased' : 'Wafat'})</span></strong>`;
    return;
  }

  const age = computeExactLiveAge(birthIso, now);
  if (!age) {
    el.classList.add('hidden');
    return;
  }
  el.classList.remove('hidden');
  el.innerHTML = `<span class="tla-k"><span class="tla-live-star" aria-hidden="true">✦</span>${isEn ? 'Live Age Now' : 'Umur Live Sekarang'}</span>
    <strong class="tla-v">${age.years} ${isEn ? 'Yrs' : 'Thn'} ${age.months} ${isEn ? 'Mo' : 'Bln'} ${age.days} ${isEn ? 'D' : 'Hr'} <span class="tla-clock font-mono">${age.clock}</span></strong>`;
}

function formatReaderHangingHtml(rawText) {
  const lines = String(rawText || '').split('\n');
  const hasStructured = lines.some((ln) => /^\s*(✦|◆|•|–|-|\d+\.)\s+/.test(ln));
  if (!hasStructured) return `<p class="reader-text">${gl(rawText)}</p>`;
  return lines
    .map((ln) => {
      const m = ln.match(/^\s*(✦|◆|•|–|-|\d+\.)\s+(.*)$/);
      if (m) {
        const mark = m[1] === '•' || m[1] === '-' || m[1] === '–' ? '✦' : m[1];
        return `<div class="reader-hanging-row"><span class="rhl-mark" aria-hidden="true">${esc(mark)}</span><span class="rhl-copy">${gl(m[2])}</span></div>`;
      }
      return ln.trim() ? `<p class="reader-text">${gl(ln)}</p>` : '';
    })
    .join('');
}

function openInsightModal(id) {
  const item = state.activeInsightsMap.get(id);
  if (!item || !item.modal) return;
  const m = item.modal;
  const isA13 = Boolean(m.isAstronomy13);
  $('insight-modal-source').textContent = `${m.source} — ${m.citation}`;
  $('insight-modal-title').textContent = item.title;
  $('insight-modal-body').innerHTML = `
    ${m.badges ? renderBadges(m.badges) : ''}
    <div class="reader-section">
      <div class="reader-label"><span class="icon-lead">${uiIcon('book', 14)}</span><span class="icon-text-col">${isA13 ? 'Data Fisik Astronomi Resmi (IAU 1930 &amp; NASA)' : 'Penjabaran Bahasa Sehari-hari'}</span></div>
      ${formatReaderHangingHtml(m.meaning)}
    </div>
    <div class="reader-section ${isA13 ? '' : 'reader-warn'}">
      <div class="reader-label"><span class="icon-lead" style="color:${isA13 ? 'var(--accent-sky)' : 'var(--amber)'}">${uiIcon(isA13 ? 'spark' : 'alert', 14)}</span><span class="icon-text-col">${isA13 ? 'Bintang Utama &amp; Fakta Langit Nyata' : 'Hal &amp; Ciri yang Perlu Diwaspadai'}</span></div>
      ${formatReaderHangingHtml(m.watchOut)}
    </div>
    <div class="reader-section reader-warn">
      <div class="reader-label"><span class="icon-lead" style="color:var(--amber)">${uiIcon('info', 14)}</span><span class="icon-text-col">${isA13 ? 'Kajian Astrologi 13 Modern (Walter Berg 1995 — Terpisah)' : 'Pantangan &amp; Catatan Kehati-hatian Kitab'}</span></div>
      ${formatReaderHangingHtml(m.pantangan)}
    </div>
    <div class="reader-section reader-good">
      <div class="reader-label"><span class="icon-lead" style="color:var(--emerald)">${uiIcon('shield', 14)}</span><span class="icon-text-col">${isA13 ? 'Batas Disiplin Ilmu &amp; Sikap Bijak' : 'Saran Kebaikan &amp; Ikhtiar Bijak'}</span></div>
      ${formatReaderHangingHtml(m.advice)}
    </div>
    <div class="reader-original">
      <strong>${isA13 ? 'Rujukan Primer Astronomi:' : 'Istilah &amp; Catatan Asli Kitab:'}</strong> ${gl(m.original)}
    </div>
  `;
  $('modal-insight').classList.remove('hidden');
}

// ============================================================
// LIVE CLOCK & NUSANTARA CALENDAR TICKER
// ============================================================
function updateLiveClock() {
  const snap = getLiveClockSnapshot(new Date());
  const isEn = getLang() === 'en';
  const elTime = $('live-time');
  const elMasehi = $('live-masehi');
  const elWeton = $('live-weton');
  const elJawaFull = $('live-jawa-full');
  const elHijri = $('live-hijri');
  const elHijriNote = $('live-hijri-note');

  const masehiDisplay = isEn
    ? new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
    : snap.masehiLabel;
  const jawaNoteDisplay = isEn
    ? (/malam/i.test(snap.jawaNote) ? 'Javanese Eve ≥16:00' : 'Javanese Day')
    : snap.jawaNote;
  const hijriNoteDisplay = isEn
    ? (/malam/i.test(snap.hijriNote) ? 'Hijri Night' : 'Hijri Daytime')
    : snap.hijriNote;
  const enDayMap = { Ahad: 'Sunday', Isnin: 'Monday', Selasa: 'Tuesday', Rabu: 'Wednesday', Khamis: 'Thursday', Jumaat: 'Friday', Sabtu: 'Saturday' };
  const hijriDayDisplay = isEn ? (enDayMap[snap.cal.hijriWeekday.name] || snap.cal.hijriWeekday.name) : snap.cal.hijriWeekday.name;

  if (elTime) elTime.textContent = `${snap.clockStr} ${snap.tzLabel}`;
  if (elMasehi) {
    const citySuffix = snap.tzCityShort && !['WIB', 'WITA', 'WIT'].includes(snap.tzLabel) ? ` ✦ ${snap.tzCityShort}` : '';
    elMasehi.textContent = `${masehiDisplay}${citySuffix}`;
  }
  if (elWeton) elWeton.innerHTML = joinSep([esc(snap.cal.javanese.wetonLabel), `Wuku ${esc(snap.cal.javanese.wuku)}`]);
  if (elJawaFull) elJawaFull.innerHTML = `${esc(snap.cal.jawa.formatted)} <span class="nowrap-paren" style="opacity:.8">(${esc(jawaNoteDisplay)})</span>`;
  if (elHijri) elHijri.textContent = snap.cal.hijri.formatted;
  if (elHijriNote) elHijriNote.innerHTML = joinSep([esc(hijriDayDisplay), esc(hijriNoteDisplay)]);
  updateResultLiveAgeBadge(new Date());

  // Compact space-saving yellow/amber prayer & fasting reminder cue inside "WAKTU SEKARANG"
  const elCue = $('live-prayer-cue');
  if (elCue) {
    try {
      const prayerCity = state.hijriActiveCity || resolveSelectedCity(state.form);
      const cue = getLivePrayerReminderSnapshot(new Date(), prayerCity, 'syafii', 20, isEn ? 'en' : 'id');
      if (cue?.text) {
        const cueParts = String(cue.text).split(/\s*•\s*/).filter(Boolean).map((part) => esc(part));
        elCue.innerHTML = `<span class="cue-lead-star" aria-hidden="true">${renderMicroVectorSepSvg(9)}</span><span>${cueParts.join(renderMicroVectorSepSvg(6))}</span>`;
        elCue.classList.remove('hidden');
        elCue.classList.toggle('is-urgent', Boolean(cue.urgent));
        elCue.classList.toggle('is-fasting', Boolean(cue.isFastingDay));
        elCue.title = isEn
          ? `${cue.cityShort} • Fajr ${cue.times.subuh} • Dhuhr ${cue.times.dzuhur} • Asr ${cue.times.ashar} • Maghrib ${cue.times.maghrib} • Isha ${cue.times.isya}`
          : `${cue.cityShort} • Subuh ${cue.times.subuh} • Dzuhur ${cue.times.dzuhur} • Ashar ${cue.times.ashar} • Maghrib ${cue.times.maghrib} • Isya ${cue.times.isya}`;
      }
    } catch {
      // ignore gracefully
    }
  }
}

function updateThemeToggleIcon() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const ico = isLight ? uiIcon('moon', 20) : uiIcon('sun', 20);
  const ttl = isLight ? 'Aktifkan Mode Gelap' : 'Aktifkan Mode Terang';
  for (const id of ['btn-color-mode', 'btn-color-mode-float']) {
    const btn = $(id);
    if (!btn) continue;
    btn.innerHTML = ico;
    btn.title = ttl;
    btn.setAttribute('aria-label', ttl);
  }
}

function toggleColorModeTheme() {
  const html = document.documentElement;
  const next = html.dataset.theme === 'light' ? 'dark' : 'light';
  html.dataset.theme = next;
  try { localStorage.setItem('astra_color_mode', next); } catch {}
  updateThemeToggleIcon();
}

function initFloatingScrollThemeOrb() {
  const headerBtn = $('btn-color-mode');
  const floatBtn = $('btn-color-mode-float');
  if (!floatBtn) return;
  let docked = false;
  const syncDock = () => {
    const shouldDock = window.scrollY > 115;
    if (shouldDock === docked) return;
    docked = shouldDock;
    floatBtn.classList.toggle('is-docked', docked);
    headerBtn?.classList.toggle('is-hopped-away', docked);
  };
  window.addEventListener('scroll', syncDock, { passive: true });
  syncDock();
}

function localizeTierName(level, fallback, isEn) {
  if (!isEn) return fallback;
  const map = { 5: 'Peak Harmony', 4: 'Favorable', 3: 'Balanced', 2: 'Mindful', 1: 'Cautious' };
  return map[Number(level)] || fallback;
}

function openWiridDoaModal() {
  if (!state.lastBundle) return;
  const lang = getLang();
  const sanadMeta = LENTERA_SANAD_INFO[lang] || LENTERA_SANAD_INFO.id;
  const guide = buildCompanionNarrativeAndWirid(state.lastBundle, { lang });
  $('insight-modal-source').textContent = sanadMeta.modalSourceRibbon;
  $('insight-modal-title').textContent = guide.wiridTitle || (lang === 'en' ? '4-Book Prayers & Reflections' : 'Amalan, Doa & Wirid 4 Kitab');
  $('insight-modal-body').innerHTML = `
    <div class="doa-modal-stack">
      ${(guide.wiridItems || [])
        .map(
          (w) => `<div class="doa-modal-card ${w.wide ? 'is-wide' : ''}">
            ${w.kitabTag ? `<div class="doa-modal-ktag">${esc(w.kitabTag)}</div>` : ''}
            <div class="doa-modal-lbl">${esc(w.label)}</div>
            ${w.guide ? `<div class="doa-modal-guide">${esc(w.guide)}</div>` : ''}
            <div class="doa-modal-arab" dir="rtl">${esc(w.arab).replace(/\n/g, '<br/>')}</div>
            ${w.latin ? `<div class="doa-modal-latin"><strong>${esc(sanadMeta.latinLabel)}</strong> ${esc(w.latin)}</div>` : ''}
            ${w.translation ? `<div class="doa-modal-tr"><strong>${esc(sanadMeta.trLabel)}</strong> “${esc(w.translation)}”</div>` : ''}
            <div class="doa-modal-note">${esc(w.note)}</div>
            ${
              w.sanadUrl
                ? `<div class="doa-sanad-bar">
                    <span class="doa-sanad-pill">✦ ${esc(w.sanadLabel || 'Lentera Sanad')}</span>
                    <a href="${esc(w.sanadUrl)}" target="_blank" rel="noopener noreferrer" class="doa-sanad-link">${esc(sanadMeta.verifyBtn)}</a>
                  </div>`
                : ''
            }
          </div>`
        )
        .join('')}
      <div class="lentera-sanad-bridge">
        <div class="lsb-copy">
          <div class="lsb-kicker">${esc(sanadMeta.bridgeKicker)}</div>
          <p class="lsb-text">${sanadMeta.bridgeText}</p>
        </div>
        <a href="${esc(sanadMeta.channelUrl)}" target="_blank" rel="noopener noreferrer" class="lsb-btn">${esc(sanadMeta.bridgeBtn)}</a>
      </div>
    </div>
  `;
  $('modal-insight').classList.remove('hidden');
}

// ============================================================
// ADMIN-MANAGED DYNAMIC BACKGROUND THEME (2D GOOGLE FLOW)
// ============================================================
async function applyThemeBackdrop() {
  if (!state.manifest) state.manifest = await loadThemeManifest();
  const custom = getCustomFlowImage();
  const override = getSavedThemeOverride();
  const resolved = resolveActiveTheme(state.manifest, new Date(), override);
  state.activeThemeMeta = resolved;

  let imgUrl = resolved.theme.file;
  if (custom) {
    imgUrl = custom;
  } else {
    const probe = await verifyImageWithFallback(resolved.theme.file, state.manifest.defaultTheme.file);
    imgUrl = probe.url;
  }

  const bgEl = $('backdrop-image');
  if (bgEl) bgEl.style.backgroundImage = `url('${imgUrl}')`;
}

// ============================================================
// ROTATING POLITE WISDOM TOAST (6s AUTO-FADE, BLINKING RED CLOSE, PAUSES ON HOVER!)
// ============================================================
const TOAST_TOTAL_MS = 6000;

function clearToastTimers() {
  if (state.toastTimer) { clearTimeout(state.toastTimer); state.toastTimer = null; }
  if (state.toastFadeTimer) { clearTimeout(state.toastFadeTimer); state.toastFadeTimer = null; }
}

function startToastCountdown(ms) {
  clearToastTimers();
  const toast = $('syirik-toast');
  const fill = $('toast-progress-fill');
  if (!toast || toast.classList.contains('hidden')) return;

  state.toastRemainingMs = Math.max(400, ms);
  state.toastStartedAt = Date.now();
  state.toastPaused = false;
  toast.classList.remove('toast-fading');

  if (fill) {
    const pct = Math.max(0, Math.min(100, (state.toastRemainingMs / TOAST_TOTAL_MS) * 100));
    fill.style.transition = 'none';
    fill.style.width = `${pct}%`;
    void fill.offsetWidth;
    fill.style.transition = `width ${state.toastRemainingMs}ms linear`;
    fill.style.width = '0%';
  }

  state.toastTimer = setTimeout(() => {
    toast.classList.add('toast-fading');
    state.toastFadeTimer = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('toast-fading');
    }, 680);
  }, state.toastRemainingMs);
}

function pauseToastCountdown() {
  const toast = $('syirik-toast');
  const fill = $('toast-progress-fill');
  if (!toast || toast.classList.contains('hidden') || state.toastPaused) return;
  state.toastPaused = true;
  clearToastTimers();
  toast.classList.remove('toast-fading');
  const elapsed = Date.now() - state.toastStartedAt;
  state.toastRemainingMs = Math.max(800, state.toastRemainingMs - elapsed);
  if (fill) {
    const pct = Math.max(0, Math.min(100, (state.toastRemainingMs / TOAST_TOTAL_MS) * 100));
    fill.style.transition = 'none';
    fill.style.width = `${pct}%`;
  }
}

function resumeToastCountdown() {
  if (!state.toastPaused) return;
  startToastCountdown(state.toastRemainingMs);
}

function showAntiSyirikToast() {
  const notice = getNextAntiSyirikNotice();
  const toast = $('syirik-toast');
  if (!toast) return;
  $('syirik-toast-icon').innerHTML = `<svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
    <path d="M18.8 16.2A7.2 7.2 0 0 1 9.8 7.2a7.6 7.6 0 1 0 9 9Z" fill="currentColor" opacity="0.92"/>
    <path d="M18.5 5.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9Z" fill="currentColor"/>
  </svg>`;
  $('syirik-toast-title').textContent = notice.title;
  $('syirik-toast-text').textContent = notice.text;
  toast.classList.remove('hidden', 'toast-fading');
  toast.style.animation = 'none';
  void toast.offsetWidth;
  toast.style.animation = '';
  startToastCountdown(TOAST_TOTAL_MS);
}

// ============================================================
// STEP 1 & STEP 2: CUTE 2D ANIMATED INTENT CARDS + SIMPLE FORM
// ============================================================
function applyLanguageUi() {
  const lang = getLang();
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-pill').forEach((p) => {
    p.classList.toggle('active', p.dataset.lang === lang);
  });
  const setTxt = (id, val) => { const el = $(id); if (el) el.textContent = val; };
  const setHtml = (id, val) => { const el = $(id); if (el) el.innerHTML = val; };

  setTxt('brand-slogan', t('brandSub'));
  setTxt('renungan-btn-label', t('btnRenungan'));
  setTxt('renungan-btn-sub', t('btnRenunganSub'));
  setTxt('btn-open-verify', t('btnVerifyCode'));
  setTxt('nav-label-intip', t('navIntip'));
  setTxt('nav-label-kuis', t('navQuiz'));
  setTxt('nav-label-kitab', t('navKitab'));
  setTxt('live-k-now', t('liveNow'));
  setTxt('live-k-jawa', t('liveJawa'));
  setTxt('live-k-hijri', t('liveHijri'));
  const hijriChip = document.querySelector('#btn-open-hijri-cal .live-cal-chip');
  if (hijriChip) hijriChip.textContent = lang === 'en' ? '12 Mo & Fasting ↗' : '12 Bln & Puasa ↗';
  setTxt('live-k-sources', t('liveSources'));
  setTxt('live-sources-val', t('liveSourcesVal'));
  setTxt('glossary-sum-title', t('glossaryTitle'));
  setTxt('glossary-sum-sub', ` ${t('glossarySub')}`);
  setHtml('footer-main-copy', t('footerMain'));
  setTxt('footer-sub-copy', t('footerDesc'));

  const heroEyebrow = document.querySelector('.hero-head .eyebrow-pill');
  if (heroEyebrow) heroEyebrow.textContent = t('step1Eyebrow');
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) heroTitle.textContent = t('heroTitle');
  const heroDesc = document.querySelector('.hero-desc');
  if (heroDesc) heroDesc.innerHTML = t('heroDesc');

  const formEyebrow = document.querySelector('#simple-form-panel .eyebrow-pill');
  if (formEyebrow) formEyebrow.textContent = t('step2Eyebrow');
  const asarSpan = document.querySelector('#asar-toggle-wrap span');
  if (asarSpan) asarSpan.textContent = t('asarLabel');

  setTxt('btn-side-front', t('sideFront'));
  setTxt('btn-side-back', t('sideBack'));
  const doaPill = lang === 'en' ? '✦ Prayers' : '✦ Doa';
  const plainPill = lang === 'en' ? '✦ Light' : '✦ Ringan';
  setHtml('btn-print-pdf', `${uiIcon('printer', 15)} <span>${esc(t('btnPrintPdf'))}</span><span class="btn-doa-tag">${doaPill}</span>`);
  setHtml('btn-export-png-card', `${uiIcon('layers', 14)} <span>${esc(t('btnPngCard'))}</span>`);
  setHtml('btn-export-png-full', `${uiIcon('book', 14)} <span>${esc(t('btnPngFull'))}</span><span class="btn-doa-tag">${doaPill}</span>`);
  setTxt('rail-plain-sep-lbl', lang === 'en' ? 'LIGHT-READING EDITION' : 'EDISI BAHASA RINGAN');
  setHtml('btn-print-plain-pdf', `${uiIcon('printer', 14)} <span>${lang === 'en' ? 'Light PDF' : 'PDF Ringan'}</span><span class="btn-plain-tag">${plainPill}</span>`);
  setHtml('btn-export-plain-png', `${uiIcon('layers', 14)} <span>${lang === 'en' ? 'Light PNG' : 'PNG Ringan'}</span><span class="btn-plain-tag">${plainPill}</span>`);
  setHtml('btn-change-topic', `${uiIcon('up', 14)} <span>${esc(t('btnChangeTopic'))}</span>`);
  const railLeftCap = document.querySelector('.rail-left .rail-caption');
  if (railLeftCap) railLeftCap.textContent = lang === 'en' ? 'CARD SIDE' : 'SISI KARTU';
  const railRightCap = document.querySelector('.rail-right .rail-caption');
  if (railRightCap) railRightCap.textContent = lang === 'en' ? 'SAVE & PRINT' : 'SIMPAN & CETAK';
  setTxt('rail-kbd-copy', lang === 'en' ? 'Card: Flip ✦ 2× Scroll' : 'Kartu: Balik ✦ 2× Gulir');

  const skyEyebrow = document.querySelector('#sky-3d-showcase .eyebrow-pill');
  if (skyEyebrow) skyEyebrow.textContent = t('sky3dEyebrow');
  const skyTitle = document.querySelector('.sky-showcase-title');
  if (skyTitle) skyTitle.textContent = t('sky3dTitle');
  const skyBtn = $('btn-toggle-3d-sky');
  if (skyBtn) {
    skyBtn.textContent = state.sky3dVisible ? t('sky3dHide') : t('sky3dShow');
    skyBtn.classList.toggle('is-sky-hidden-cue', !state.sky3dVisible);
  }

  const footerAdmin = $('btn-open-admin');
  if (footerAdmin) footerAdmin.textContent = t('adminBtn');

  const toastKicker = document.querySelector('.syirik-toast-kicker');
  if (toastKicker) {
    toastKicker.innerHTML = `${esc(t('toastKicker'))} <span id="toast-countdown-hint" class="toast-mini-warn">${lang === 'en' ? '✦ Auto-closes in 6s' : '✦ Tutup otomatis 6 dtk'}</span>`;
  }
  const glSearch = $('glossary-search');
  if (glSearch) {
    glSearch.placeholder = lang === 'en'
      ? 'Search terms... (e.g. mod 9, weton, neptu, ophiuchus, lauh)'
      : 'Cari istilah... (misal: mod 9, weton, neptu, ophiuchus, lauh)';
  }
  const verTitle = $('verify-modal-title');
  if (verTitle) verTitle.textContent = lang === 'en' ? 'Verify Original Credential & Barcode' : 'Verifikasi Kredensial & Barcode Orisinil';
  const vTabCode = $('btn-vtab-code');
  if (vTabCode) vTabCode.textContent = lang === 'en' ? 'Check Code / Barcode' : 'Cek Kode / Barcode';
  const vTabFile = $('btn-vtab-file');
  if (vTabFile) vTabFile.textContent = lang === 'en' ? 'Verify PNG / JSON-LD File (Offline)' : 'Verifikasi File PNG / JSON-LD (Offline)';

  updateLiveClock();
  renderIntentGrid();
  renderSimpleForm();
  renderTokohTeaserStrip();
  renderKitabAdabView();
  renderReviewsSection();
  if (state.quizArenaCtrl?.refreshLanguage) state.quizArenaCtrl.refreshLanguage();
  // Live re-translate visible 2-sided card, charts, right-rail Doa & Plain-Language Summary on ID <-> EN switch!
  if (state.lastBundle && state.hasResult) {
    displayBundleResult(state.lastBundle, { showToast: false, isTokohPreview: state.isTokohPreview });
  }
  // Also re-translate open Renungan modal live if open!
  if (state.activeRenunganStory && $('modal-renungan') && !$('modal-renungan').classList.contains('hidden')) {
    Promise.all([loadRenunganModule(), loadSignatureArtModule()]).then(([mod, artMod]) =>
      renderRenunganModalContent(mod, state.activeRenunganStory, artMod)
    );
  }
}

let _sky3dNudgeTimer = null;
function trigger3dSkyNudge() {
  const btn = $('btn-toggle-3d-sky');
  if (!btn) return;
  btn.classList.toggle('is-sky-hidden-cue', !state.sky3dVisible);
  if (state.sky3dVisible) {
    btn.classList.remove('btn-3d-nudge');
    return;
  }
  btn.classList.remove('btn-3d-nudge');
  void btn.offsetWidth;
  btn.classList.add('btn-3d-nudge');
  if (_sky3dNudgeTimer) clearTimeout(_sky3dNudgeTimer);
  _sky3dNudgeTimer = setTimeout(() => {
    btn.classList.remove('btn-3d-nudge');
  }, 5600);
}

function renderIntentGrid() {
  $('intent-grid').innerHTML = INTENTS.map((item) => {
    const loc = getIntentCopy(item.id);
    const name = loc.name || item.name;
    const desc = loc.desc || item.desc;
    const tag = loc.tag || item.tag;
    return `<button type="button" class="intent-card ${state.intent === item.id ? 'active' : ''}" data-intent="${item.id}" role="radio" aria-checked="${state.intent === item.id}">
      ${renderCuteTopicIcon(item.id, 'cute-md')}
      <div class="intent-meta">
        <div class="intent-name">${esc(name)}</div>
        <div class="intent-desc">${esc(desc)}</div>
        <div class="intent-tag">${esc(tag)}</div>
      </div>
    </button>`;
  }).join('');

  document.querySelectorAll('.intent-card').forEach((btn) => {
    btn.onclick = () => {
      state.intent = btn.dataset.intent;
      state.heroArtSeed = (state.heroArtSeed + 37) % HERO_SCENIC_ART_TOTAL;
      const heroArtHost = $('hero-seamless-art-mount');
      if (heroArtHost) heroArtHost.innerHTML = renderHeroSeamless2DArt(state.heroArtSeed);
      // Clicking Kuis Islam & Papan Juara opens the dedicated full-screen Islamic Quiz & Billboard view immediately!
      if (state.intent === 'main-kuis') {
        switchMainView('kuis-arena');
        return;
      }
      renderIntentGrid();
      renderSimpleForm();
      trigger3dSkyNudge();
      if (state.sessionResults.has(state.intent)) {
        displayBundleResult(state.sessionResults.get(state.intent), { showToast: false, isTokohPreview: false });
      } else if (state.sessionResults.size > 0) {
        renderSessionTabsBar();
      }
      $('simple-form-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  });
}

function renderDateAutoPreview(isoDate, afterAsar = false) {
  const cal = resolveCalendarContext(isoDate, afterAsar ? '17:00' : '10:00', { applyJawaAsar: afterAsar });
  const textHtml = joinSep([
    `<strong>${esc(formatIndonesianDate(isoDate))}</strong>`,
    `Weton <strong>${esc(cal.javanese.wetonLabel)}</strong>`,
    `Wuku <strong>${esc(cal.javanese.wuku)}</strong>`,
    esc(cal.jawa.formatted),
    `<strong>${esc(cal.hijri.formatted)}</strong>`,
  ]);
  return `<span class="icon-lead">${uiIcon('calendar', 14)}</span><span class="icon-text-col">${textHtml}</span>`;
}

const DUAL_SLOT_CONFIG = Object.freeze({
  name: {
    latinKey: 'name',
    jawiKey: 'jawiCustom',
    tajulKey: 'tajulCustom',
    wrapId: 'wrap-dual-name',
    singleLabel: 'Jawi & Arab Otomatis (Sama di 2 Kitab)',
    b12Label: 'Versi Bintang 12 (Jawi hlm. 3)',
    tmLabel: 'Versi Tajul Muluk (Arab 28 Huruf)',
    placeholderB12: 'اݢوڠ مونندر',
    placeholderTm: 'اغونغ مونندر',
  },
  mother: {
    latinKey: 'mother',
    jawiKey: 'motherJawiCustom',
    tajulKey: 'motherTajulCustom',
    wrapId: 'wrap-dual-mother',
    singleLabel: 'Jawi & Arab Ibu Otomatis (Sama di 2 Kitab)',
    b12Label: 'Ibu — Bintang 12 (Jawi hlm. 3)',
    tmLabel: 'Ibu — Tajul Muluk (Arab 28 Huruf)',
    placeholderB12: 'مسليندا',
    placeholderTm: 'مسليندا',
  },
  partner: {
    latinKey: 'partnerName',
    jawiKey: 'partnerJawiCustom',
    tajulKey: 'partnerTajulCustom',
    wrapId: 'wrap-dual-partner',
    singleLabel: 'Jawi & Arab Pasangan (Sama di 2 Kitab)',
    b12Label: 'Pasangan — Bintang 12 (Jawi hlm. 3)',
    tmLabel: 'Pasangan — Tajul Muluk (Arab 28 Huruf)',
    placeholderB12: 'ڤوتري',
    placeholderTm: 'فوتري',
  },
});

/**
 * Resolve effective name for Kitab A (Bintang Dua Belas) strictly prioritizing hlm. 3:
 * "jika bagi seseorang dua nama, maka yang dipakai namanya yang termasyhur sahaja, tiada lain."
 * Kitab B (Tajul Muluk) & Kitab C (Betaljemur) ALWAYS remain untouched on full name!
 */
function resolveBintang12EffectiveName(f = state.form) {
  const fullClean = String(f.name || '').trim();
  const manualFamous = String(f.famousName || '').trim();
  if (manualFamous) {
    return {
      name: manualFamous,
      mode: 'manual-famous',
      autoExtracted: false,
      usesFamous: true,
      label: `Nama Masyhur "${manualFamous}" (perintah Bintang 12 hlm. 3)`,
    };
  }
  if (!f.forceFullNameB12 && fullClean) {
    const ex = extractDefaultFamousName(fullClean);
    if (ex.autoExtracted && ex.famous) {
      return {
        name: ex.famous,
        mode: 'auto-famous',
        autoExtracted: true,
        usesFamous: true,
        label: `Nama Masyhur Otomatis "${ex.famous}" (perintah Bintang 12 hlm. 3)`,
      };
    }
  }
  return {
    name: fullClean || 'Tamu Nusantara',
    mode: f.forceFullNameB12 ? 'forced-full' : 'single',
    autoExtracted: false,
    usesFamous: false,
    label: `Nama Lengkap "${fullClean || 'Tamu Nusantara'}"`,
  };
}

/**
 * Resolve effective partner name for Kitab A (Bintang Dua Belas hlm. 3, 11 & 60):
 * Hlm. 3 ("yang dipakai namanya yang termasyhur sahaja") + hlm. 60 ("cara perempuan samalah seperti laki-laki jua")
 * apply to BOTH partners in Kitab A hlm. 11! Kitab B (Tajul Muluk) & Kitab C (Betaljemur) stay on full name!
 */
function resolveBintang12EffectivePartnerName(f = state.form) {
  const fullClean = String(f.partnerName || '').trim();
  const manualFamous = String(f.partnerFamousName || '').trim();
  if (manualFamous) {
    return {
      name: manualFamous,
      mode: 'manual-famous',
      autoExtracted: false,
      usesFamous: true,
      label: `Nama Masyhur "${manualFamous}" (perintah Bintang 12 hlm. 3 & 11)`,
    };
  }
  if (!f.forceFullPartnerB12 && fullClean) {
    const ex = extractDefaultFamousName(fullClean);
    if (ex.autoExtracted && ex.famous) {
      return {
        name: ex.famous,
        mode: 'auto-famous',
        autoExtracted: true,
        usesFamous: true,
        label: `Nama Masyhur Otomatis "${ex.famous}" (perintah Bintang 12 hlm. 3 & 11)`,
      };
    }
  }
  return {
    name: fullClean || 'Pasangan',
    mode: f.forceFullPartnerB12 ? 'forced-full' : 'single',
    autoExtracted: false,
    usesFamous: false,
    label: `Nama Lengkap "${fullClean || 'Pasangan'}"`,
  };
}

function renderDualScriptInnerHtml(slotKey) {
  const cfg = DUAL_SLOT_CONFIG[slotKey];
  const isEn = getLang() === 'en';
  const f = state.form;
  const latinVal = f[cfg.latinKey] || '';
  const b12Eff =
    slotKey === 'name'
      ? resolveBintang12EffectiveName(f)
      : slotKey === 'partner'
        ? resolveBintang12EffectivePartnerName(f)
        : null;
  const famousActive = Boolean((slotKey === 'name' || slotKey === 'partner') && b12Eff && b12Eff.usesFamous);
  const famousVal = famousActive ? b12Eff.name : '';
  const jawiCustom = (f[cfg.jawiKey] || '').trim();
  const tajulCustom = (f[cfg.tajulKey] || '').trim();
  const dual = resolveDualScripts(latinVal);
  const dualFamous = famousActive ? resolveDualScripts(famousVal) : null;

  const effB12 = jawiCustom || (dualFamous ? dualFamous.jawi.script : dual.jawi.script);
  const effTm = tajulCustom || dual.tajul.script;
  const showTwo = Boolean(famousActive || dual.differs || (effB12 && effTm && effB12 !== effTm));

  const singleLblEn = {
    name: 'Auto Jawi & Arabic (Identical in Both Classics)',
    mother: 'Mother\'s Auto Jawi & Arabic (Same in Both)',
    partner: 'Partner\'s Auto Jawi & Arabic (Same in Both)',
  };
  const b12LblEn = {
    name: 'Bintang 12 Edition (Jawi p. 3)',
    mother: 'Mother — Bintang 12 (Jawi p. 3)',
    partner: 'Partner — Bintang 12 (Jawi p. 3)',
  };
  const tmLblEn = {
    name: 'Tajul Muluk Edition (28 Arabic Letters)',
    mother: 'Mother — Tajul Muluk (28 Arabic Letters)',
    partner: 'Partner — Tajul Muluk (28 Arabic Letters)',
  };

  if (!showTwo) {
    const statusText = !effB12
      ? (isEn ? 'Type Latin name above' : 'Ketik nama Latin di atas')
      : jawiCustom || tajulCustom
        ? (isEn ? 'Manually adjusted' : 'Ejaan disesuaikan manual')
        : (isEn ? 'Identical for Bintang 12 & Tajul Muluk' : 'Sama persis untuk Bintang 12 & Tajul Muluk');
    const forceFlag = slotKey === 'name' ? f.forceFullNameB12 : slotKey === 'partner' ? f.forceFullPartnerB12 : false;
    const manualFam = slotKey === 'name' ? f.famousName : slotKey === 'partner' ? f.partnerFamousName : '';
    const showRestoreFamous = (slotKey === 'name' || slotKey === 'partner') && !String(manualFam || '').trim() && forceFlag && latinVal.trim().includes(' ');
    const singleLabel = isEn ? (singleLblEn[slotKey] || cfg.singleLabel) : cfg.singleLabel;
    return `<div class="jawi-live-pill">
      <span class="icon-lead" style="color:var(--emerald)">${uiIcon('book', 14)}</span>
      <div class="jawi-live-body">
        <div class="jawi-live-top">
          <span class="jawi-live-label">${esc(singleLabel)}</span>
          <span id="status-${slotKey}-single" class="jawi-live-status">${esc(statusText)}</span>
        </div>
        <input id="f-${slotKey}-jawi" type="text" dir="rtl" class="font-jawi jawi-live-input" value="${esc(effB12)}" placeholder="${esc(cfg.placeholderB12)}" aria-label="${esc(singleLabel)}" />
      </div>
    </div>
    ${
      showRestoreFamous
        ? `<div class="dual-script-note" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <span>${isEn ? 'Bintang 12 is currently set to calculate your Full Name.' : 'Saat ini Kitab Bintang 12 disetel menghitung Nama Lengkap.'}</span>
            <button id="btn-toggle-b12-scope-${slotKey}" type="button" class="b12-scope-toggle">${isEn ? '↩ Prioritize Calling Name (p. 3)' : '↩ Utamakan Nama Masyhur (hlm. 3)'}</button>
          </div>`
        : ''
    }`;
  }

  const baseB12 = isEn ? (b12LblEn[slotKey] || cfg.b12Label) : cfg.b12Label;
  const baseTm = isEn ? (tmLblEn[slotKey] || cfg.tmLabel) : cfg.tmLabel;
  const b12Title = famousActive ? `${baseB12} ✦ ${isEn ? 'Calling Name' : 'Nama Masyhur'}` : baseB12;
  const tmTitle = famousActive ? `${baseTm} ✦ ${isEn ? 'Full Name' : 'Nama Lengkap'}` : baseTm;
  const b12Status = jawiCustom
    ? (isEn ? 'Edited manually' : 'Diedit manual')
    : famousActive
      ? `${b12Eff.autoExtracted ? (isEn ? 'Auto p. 3:' : 'Otomatis hlm. 3:') : (isEn ? 'Known as:' : 'Masyhur:')} "${famousVal}"`
      : (isEn ? 'Auto Jawi (ݢ/ڠ/ڤ/چ/ڽ)' : 'Otomatis (ݢ/ڠ/ڤ/چ/ڽ)');
  const tmStatus = tajulCustom
    ? (isEn ? 'Edited manually' : 'Diedit manual')
    : famousActive
      ? 'Tetap dari Nama Lengkap'
      : 'Otomatis 28 huruf Arab';
  const noteText = famousActive
    ? slotKey === 'partner'
      ? `Sesuai kaidah Bintang 12 hlm. 3, 11 & 60 (berlaku untuk laki-laki maupun perempuan), hitung pasangan memakai Nama Masyhur "${famousVal}". Tajul Muluk & Betaljemur tetap memakai Nama Lengkap.`
      : `Sesuai perintah Kitab Bintang 12 hlm. 3, hitungan Buruj & pasangan otomatis memakai Nama Masyhur "${famousVal}". Tajul Muluk & Betaljemur tetap memakai Nama Lengkap.`
    : 'Tampil 2 versi karena kosakata mengandung bunyi Jawi (g/ng/p/c/ny) yang beda cara tulis antara Bintang 12 & Tajul Muluk.';
  const forceFlag = slotKey === 'name' ? f.forceFullNameB12 : slotKey === 'partner' ? f.forceFullPartnerB12 : false;
  const manualFam = slotKey === 'name' ? f.famousName : slotKey === 'partner' ? f.partnerFamousName : '';
  const showToggleFull =
    (slotKey === 'name' || slotKey === 'partner') &&
    !String(manualFam || '').trim() &&
    (famousActive || forceFlag) &&
    latinVal.trim().includes(' ');

  return `
    <div class="dual-script-grid">
      <div class="jawi-live-pill pill-tm">
        <span class="icon-lead" style="color:var(--emerald)">${uiIcon('book', 14)}</span>
        <div class="jawi-live-body">
          <div class="jawi-live-top">
            <span class="jawi-live-label">${esc(tmTitle)}</span>
            <span id="status-${slotKey}-tm" class="jawi-live-status">${esc(tmStatus)}</span>
          </div>
          <input id="f-${slotKey}-tajul" type="text" dir="rtl" class="font-jawi jawi-live-input" value="${esc(effTm)}" placeholder="${esc(cfg.placeholderTm)}" aria-label="${esc(tmTitle)}" />
        </div>
      </div>
      <div class="jawi-live-pill pill-b12">
        <span class="icon-lead" style="color:#60a5fa">${uiIcon('book', 14)}</span>
        <div class="jawi-live-body">
          <div class="jawi-live-top">
            <span class="jawi-live-label">${esc(b12Title)}</span>
            <span id="status-${slotKey}-b12" class="jawi-live-status">${esc(b12Status)}</span>
          </div>
          <input id="f-${slotKey}-jawi" type="text" dir="rtl" class="font-jawi jawi-live-input" value="${esc(effB12)}" placeholder="${esc(cfg.placeholderB12)}" aria-label="${esc(b12Title)}" />
        </div>
      </div>
    </div>
    <div class="dual-script-note" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
      <span>${esc(noteText)}</span>
      ${
        showToggleFull
          ? `<button id="btn-toggle-b12-scope-${slotKey}" type="button" class="b12-scope-toggle">${
              forceFlag ? '↩ Utamakan Nama Masyhur (hlm. 3)' : 'Atau hitung Nama Lengkap saja'
            }</button>`
          : ''
      }
    </div>
  `;
}

function bindDualScriptSlot(slotKey) {
  const cfg = DUAL_SLOT_CONFIG[slotKey];
  const jawiEl = $(`f-${slotKey}-jawi`);
  const tajulEl = $(`f-${slotKey}-tajul`);

  if (jawiEl) {
    const onJawi = () => {
      state.form[cfg.jawiKey] = jawiEl.value;
      if (!tajulEl) {
        // Single synced mode: keep Tajul synced unless user split them
        state.form[cfg.tajulKey] = jawiEl.value;
        const st = $(`status-${slotKey}-single`);
        if (st) st.textContent = jawiEl.value.trim() ? 'Ejaan disesuaikan manual' : 'Ketik nama Latin di atas';
      } else {
        const st = $(`status-${slotKey}-b12`);
        if (st) st.textContent = jawiEl.value.trim() ? 'Diedit manual' : 'Otomatis (ݢ/ڠ/ڤ/چ/ڽ)';
      }
    };
    jawiEl.addEventListener('input', onJawi);
    jawiEl.addEventListener('change', onJawi);
  }

  if (tajulEl) {
    const onTajul = () => {
      state.form[cfg.tajulKey] = tajulEl.value;
      const st = $(`status-${slotKey}-tm`);
      if (st) st.textContent = tajulEl.value.trim() ? 'Diedit manual' : 'Otomatis 28 huruf Arab';
    };
    tajulEl.addEventListener('input', onTajul);
    tajulEl.addEventListener('change', onTajul);
  }

  const toggleScopeBtn = $(`btn-toggle-b12-scope-${slotKey}`);
  if (toggleScopeBtn) {
    toggleScopeBtn.onclick = () => {
      if (slotKey === 'name') {
        state.form.forceFullNameB12 = !state.form.forceFullNameB12;
        state.form.jawiCustom = '';
      } else if (slotKey === 'partner') {
        state.form.forceFullPartnerB12 = !state.form.forceFullPartnerB12;
        state.form.partnerJawiCustom = '';
      }
      refreshDualScriptSlot(slotKey);
    };
  }
}

function refreshDualScriptSlot(slotKey) {
  const cfg = DUAL_SLOT_CONFIG[slotKey];
  const wrap = $(cfg.wrapId);
  if (!wrap) return;
  wrap.innerHTML = renderDualScriptInnerHtml(slotKey);
  bindDualScriptSlot(slotKey);
}

function resolveSelectedCity(f = state.form) {
  if (String(f.provinceId) === 'custom' || String(f.cityIndex) === 'custom') {
    return {
      name: (f.customCityName || '').trim() || 'Kota Luar Negeri',
      lat: Number.isFinite(Number(f.customCityLat)) ? Number(f.customCityLat) : -6.2088,
      lon: Number.isFinite(Number(f.customCityLon)) ? Number(f.customCityLon) : 106.8456,
      tz: Number.isFinite(Number(f.customCityTz)) ? Number(f.customCityTz) : 7,
    };
  }
  if (f.regencyId) {
    const anyLoc = findAnyLocationById(f.regencyId);
    if (anyLoc) {
      return {
        id: anyLoc.id,
        level: anyLoc.level || 'kab',
        name: anyLoc.displayName || `${anyLoc.name}, ${anyLoc.provinceName}`,
        shortName: anyLoc.shortName || anyLoc.name,
        provinceName: anyLoc.provinceName,
        lat: anyLoc.lat,
        lon: anyLoc.lon,
        tz: anyLoc.tz,
      };
    }
  }
  return {
    id: '',
    isDefaultFallback: true,
    name: 'Indonesia Barat (Acuan WIB)',
    shortName: 'Acuan WIB',
    provinceName: 'Indonesia',
    lat: -6.2088,
    lon: 106.8456,
    tz: 7,
  };
}

function renderRegionPickerHtml(f, labelText = 'Lokasi (38 Provinsi & 514 Kab/Kota Indonesia)', subTag = 'Termasuk Aceh Selatan & luar negeri') {
  const provinces = getProvincesList();
  const meta = getRegionsMeta();
  const isCustom = String(f.provinceId) === 'custom';
  const hasProv = Boolean(f.provinceId) && !isCustom;
  const regencies = hasProv ? getRegenciesByProvince(f.provinceId) : [];
  const activeCity = resolveSelectedCity(f);

  const provOptions =
    `<option value="" ${!f.provinceId ? 'selected' : ''}>-- Pilih Provinsi --</option>` +
    provinces
      .map((p) => `<option value="${esc(p.id)}" ${hasProv && String(f.provinceId) === String(p.id) ? 'selected' : ''}>${esc(p.name)}</option>`)
      .join('') +
    `<option value="custom" ${isCustom ? 'selected' : ''}>${esc(t('foreignOption'))}</option>`;

  const regOptions =
    `<option value="" ${!f.regencyId ? 'selected' : ''}>-- Pilih Kab/Kota --</option>` +
    regencies
      .map((r) => `<option value="${esc(r.id)}" ${String(f.regencyId) === String(r.id) ? 'selected' : ''}>${esc(r.name)}</option>`)
      .join('');

  const customCityHtml = isCustom
    ? `<div class="custom-city-box">
        <div class="custom-city-row">
          <input id="f-custom-city-name" type="text" value="${esc(f.customCityName)}" placeholder="Ketik kota luar negeri / kab. pemekaran baru (cth. Amsterdam, Seoul, Makkah)" />
          <button id="btn-lookup-city" type="button" class="btn btn-outline-sky" style="padding:5px 10px;font-size:0.74rem">Cari Koordinat</button>
        </div>
        <div class="custom-city-row">
          <input id="f-custom-city-lat" type="text" value="${esc(f.customCityLat)}" placeholder="Lintang" title="Lintang (Latitude)" />
          <input id="f-custom-city-lon" type="text" value="${esc(f.customCityLon)}" placeholder="Bujur" title="Bujur (Longitude)" />
          <input id="f-custom-city-tz" type="text" value="${esc(f.customCityTz)}" placeholder="UTC" title="Zona Waktu UTC" />
        </div>
        <div id="custom-city-status" class="muted" style="font-size:0.7rem">${esc(f.customCityStatus || 'Ketik nama kota lalu klik "Cari Koordinat" otomatis, atau isi Lintang/Bujur/UTC manual.')}</div>
      </div>`
    : '';

  const tzStr = activeCity.tz === 7 ? 'WIB' : activeCity.tz === 8 ? 'WITA' : activeCity.tz === 9 ? 'WIT' : `UTC${activeCity.tz >= 0 ? '+' : ''}${activeCity.tz}`;
  const committedRegionVal = activeCity.isDefaultFallback ? '' : `${activeCity.name} (${tzStr})`;
  const granularSummary = meta.granularLoaded
    ? `${meta.provinceCount} Prov ✦ ${meta.regencyCount} Kab/Kota ✦ ${meta.sumateraKecCount.toLocaleString('id-ID')} Kec. Sumatera ✦ ${meta.acehDesaCount.toLocaleString('id-ID')} Desa Aceh`
    : `${meta.provinceCount} Prov, ${meta.regencyCount} Kab/Kota + Kec. Sumatera & Desa Aceh`;
  const activeLocLine = activeCity.isDefaultFallback
    ? `Belum memilih lokasi — sementara acuan <strong>WIB</strong> ✦ ${granularSummary}`
    : `${granularSummary}`;

  return `<div class="field field-span-2">
    <label for="f-region-search">${esc(labelText)} <span class="opt-tag">${esc(subTag)}</span></label>
    <div class="region-picker-stack">
      <div class="region-search-row">
        <div class="live-suggest-wrap has-inline-clear">
          <input id="f-region-search" type="text" value="${esc(f.regionQuery || committedRegionVal)}" data-committed="${esc(committedRegionVal)}" placeholder="Ketik langsung kab/kota, kec. Sumatera/Medan, atau desa/gampong Aceh..." autocomplete="off" spellcheck="false" />
          ${committedRegionVal ? `<button id="btn-clear-region" type="button" class="input-inline-clear" aria-label="Bersihkan lokasi" title="Bersihkan & ganti lokasi lain">✕</button>` : ''}
          <div id="region-suggest-dropdown" class="live-suggest-menu hidden" role="listbox" aria-label="Saran Wilayah Indonesia"></div>
        </div>
        <button id="btn-sync-pemekaran" type="button" class="btn-micro-sync" title="Periksa pembaruan pemekaran provinsi & kab/kota Indonesia">↻ Cek Pemekaran</button>
      </div>
      ${customCityHtml}
      <div class="region-meta-foot">
        <span>${activeLocLine}</span>
        <details class="region-browse-drawer">
          <summary>Pilih manual via daftar provinsi ▾</summary>
          <div class="region-cascade-row" style="margin-top:6px">
            <select id="f-province" aria-label="${esc(t('provinceLabel'))}">${provOptions}</select>
            ${
              !isCustom
                ? `<select id="f-regency" aria-label="${esc(t('regencyLabel'))}">${regOptions}</select>`
                : `<div class="muted" style="font-size:0.76rem;align-self:center">Mode Luar Negeri / Pemekaran Baru Aktif</div>`
            }
          </div>
        </details>
        <span id="region-sync-note">${esc(f.regionSyncNote || '')}</span>
      </div>
    </div>
  </div>`;
}

function renderSimpleForm() {
  const current = INTENTS.find((x) => x.id === state.intent) || INTENTS[0];
  const locIntent = getIntentCopy(current.id);
  const formPanel = $('simple-form-panel');
  if (formPanel) formPanel.dataset.topic = state.intent;
  $('form-topic-medallion').innerHTML = renderCuteTopicIcon(current.id, 'cute-md');
  const cornerHost = $('form-topic-corner-art');
  if (cornerHost) cornerHost.innerHTML = renderTopicCorner2DShowcase(current.id);
  $('form-topic-title').textContent = locIntent.name || current.name;
  $('form-topic-hint').textContent = locIntent.hint || current.hint;

  const isEn = getLang() === 'en';
  const f = state.form;
  const fatherAutoArab = (f.father || '').trim() ? latinToTajulArabic(f.father).script : '';
  const fatherEffArab = (f.fatherTajulCustom || '').trim() || fatherAutoArab;
  const fatherFieldHtml = `<div class="field field-span-2">
    <label for="f-father">${esc(t('fatherFieldLabel'))} <span class="opt-tag">${esc(t('fatherFieldTag'))}</span></label>
    <input id="f-father" type="text" value="${esc(f.father)}" placeholder="${esc(t('fatherFieldPh'))}" />
    ${
      (f.father || '').trim()
        ? `<div class="jawi-live-pill pill-tm" style="margin-top:5px">
            <span class="icon-lead" style="color:var(--emerald)">${uiIcon('book', 14)}</span>
            <div class="jawi-live-body">
              <div class="jawi-live-top">
                <span class="jawi-live-label">${isEn ? 'Father\'s 28 Arabic Letters (Tajul Muluk p. 122 only — Zero effect on Kitab A & C)' : '28 Huruf Arab Ayah (Khusus Tajul Muluk hlm. 122 — Tidak Mengubah Bintang 12 / Betaljemur)'}</span>
                <span class="jawi-live-status">${f.fatherTajulCustom ? (isEn ? 'Edited manually' : 'Diedit manual') : (isEn ? 'Auto 28 Arabic letters' : 'Otomatis 28 huruf Arab')}</span>
              </div>
              <input id="f-father-tajul" type="text" dir="rtl" class="font-jawi jawi-live-input" value="${esc(fatherEffArab)}" placeholder="عربي ٢٨ حروف" />
            </div>
          </div>`
        : ''
    }
  </div>`;

  const genderField = `<div class="field">
    <label>${isEn ? 'Gender' : 'Jenis Kelamin'} <span class="opt-tag">${isEn ? 'For manuscript chapter & card frame' : 'Untuk bab kitab &amp; ornamen bingkai'}</span></label>
    <div class="gender-group">
      <button type="button" class="gender-btn ${f.gender === 'L' ? 'active-male' : ''}" data-gender="L">${uiIcon('male', 15)} <span>${isEn ? 'Male' : 'Laki-laki'}</span></button>
      <button type="button" class="gender-btn ${f.gender === 'P' ? 'active-female' : ''}" data-gender="P">${uiIcon('female', 15)} <span>${isEn ? 'Female' : 'Perempuan'}</span></button>
    </div>
  </div>`;

  let html = '';
  if (state.intent === 'profil' || state.intent === 'rezeki') {
    html = `
      <div class="field">
        <label for="f-name">${isEn ? 'Full Name (Latin)' : 'Nama Lengkap (Latin)'} <span class="opt-tag">${isEn ? 'Used by Tajul Muluk & Betaljemur' : 'Wajib untuk Tajul Muluk &amp; Betaljemur'}</span></label>
        <input id="f-name" type="text" value="${esc(f.name)}" placeholder="${isEn ? 'e.g. Muhammad' : 'cth. Muhammad'}" autocomplete="name" />
      </div>
      <div class="field">
        <label for="f-famous-name">${isEn ? 'Calling / Known Name' : 'Nama Panggilan / Masyhur'} <span class="opt-tag">${isEn ? 'Priority for Bintang 12 (p. 3)' : 'Prioritas Bintang 12 (hlm. 3)'}</span></label>
        <input id="f-famous-name" type="text" value="${esc(f.famousName)}" placeholder="${f.name && f.name.trim().includes(' ') ? (isEn ? `Auto uses &quot;${esc(extractDefaultFamousName(f.name).famous)}&quot; — change if called otherwise` : `Otomatis pakai &quot;${esc(extractDefaultFamousName(f.name).famous)}&quot; — ubah jika panggilan lain`) : (isEn ? 'e.g. Muhammad (prioritized for Bintang 12)' : 'cth. Muhammad (diprioritaskan utk Bintang 12)')}" />
      </div>
      <div class="field field-span-2">
        <div id="wrap-dual-name" class="dual-script-wrap">${renderDualScriptInnerHtml('name')}</div>
      </div>
      ${genderField}
      <div class="field">
        <label for="f-birth">${isEn ? 'Birth Date (Gregorian)' : 'Tanggal Lahir (Masehi)'}</label>
        <input id="f-birth" type="date" value="${esc(f.birthDate)}" />
        <div id="preview-birth" class="date-convert-pill">${renderDateAutoPreview(f.birthDate, f.afterAsar)}</div>
      </div>
      <div class="field field-span-2">
        <label for="f-mother">${isEn ? 'Biological Mother\'s Full Name' : 'Nama Lengkap Ibu Kandung'} <span class="opt-tag">${isEn ? 'For Bintang 12 & Tajul Muluk' : 'Untuk Kitab Bintang 12 &amp; Tajul Muluk'}</span></label>
        <input id="f-mother" type="text" value="${esc(f.mother)}" placeholder="${isEn ? 'e.g. Aminah (optional)' : 'cth. Aminah (boleh dikosongkan)'}" />
        <div id="wrap-dual-mother" class="dual-script-wrap">${renderDualScriptInnerHtml('mother')}</div>
      </div>
      ${fatherFieldHtml}
    `;
  } else if (state.intent === 'jodoh') {
    const autoUserFam = f.name && f.name.trim().includes(' ') ? extractDefaultFamousName(f.name).famous : '';
    const autoPartFam = f.partnerName && f.partnerName.trim().includes(' ') ? extractDefaultFamousName(f.partnerName).famous : '';
    html = `
      <div class="field">
        <label for="f-name">${isEn ? 'Your Full Name (Latin)' : 'Nama Lengkap Anda (Latin)'} <span class="opt-tag">Tajul Muluk &amp; Betaljemur</span></label>
        <input id="f-name" type="text" value="${esc(f.name)}" placeholder="${isEn ? 'e.g. Muhammad' : 'cth. Muhammad'}" />
      </div>
      <div class="field">
        <label for="f-famous-name">${isEn ? 'Your Calling / Known Name' : 'Nama Panggilan / Masyhur Anda'} <span class="opt-tag">${isEn ? 'Bintang 12 (p. 3 & 11)' : 'Bintang 12 (hlm. 3 &amp; 11)'}</span></label>
        <input id="f-famous-name" type="text" value="${esc(f.famousName)}" placeholder="${autoUserFam ? (isEn ? `Auto uses &quot;${esc(autoUserFam)}&quot;` : `Otomatis pakai &quot;${esc(autoUserFam)}&quot; — ubah jika lain`) : (isEn ? 'e.g. Muhammad (Bintang 12 priority)' : 'cth. Muhammad (prioritas Bintang 12)')}" />
      </div>
      <div class="field field-span-2">
        <div id="wrap-dual-name" class="dual-script-wrap">${renderDualScriptInnerHtml('name')}</div>
      </div>
      ${genderField}
      <div class="field">
        <label for="f-birth">${isEn ? 'Your Birth Date (Gregorian)' : 'Tanggal Lahir Anda (Masehi)'}</label>
        <input id="f-birth" type="date" value="${esc(f.birthDate)}" />
        <div id="preview-birth" class="date-convert-pill">${renderDateAutoPreview(f.birthDate, f.afterAsar)}</div>
      </div>
      <div class="field">
        <label for="f-partner-name">${isEn ? 'Partner\'s Full Name (Latin)' : 'Nama Lengkap Pasangan (Latin)'} <span class="opt-tag">Tajul Muluk &amp; Betaljemur</span></label>
        <input id="f-partner-name" type="text" value="${esc(f.partnerName)}" placeholder="${isEn ? 'e.g. Aisyah' : 'cth. Aisyah'}" />
      </div>
      <div class="field">
        <label for="f-partner-famous-name">${isEn ? 'Partner\'s Calling Name' : 'Nama Panggilan / Masyhur Pasangan'} <span class="opt-tag">${isEn ? 'Bintang 12 (p. 3 & 11)' : 'Bintang 12 (hlm. 3 &amp; 11)'}</span></label>
        <input id="f-partner-famous-name" type="text" value="${esc(f.partnerFamousName)}" placeholder="${autoPartFam ? (isEn ? `Auto uses &quot;${esc(autoPartFam)}&quot;` : `Otomatis pakai &quot;${esc(autoPartFam)}&quot; — ubah jika panggilannya lain`) : (isEn ? 'Auto first word — edit if called otherwise' : 'Otomatis kata pertama — ubah jika panggilannya lain')}" />
      </div>
      <div class="field field-span-2">
        <div id="wrap-dual-partner" class="dual-script-wrap">${renderDualScriptInnerHtml('partner')}</div>
      </div>
      <div class="field">
        <label for="f-partner-date">${isEn ? 'Partner\'s Birth Date (Gregorian)' : 'Tanggal Lahir Pasangan (Masehi)'}</label>
        <input id="f-partner-date" type="date" value="${esc(f.partnerDate)}" />
        <div id="preview-partner" class="date-convert-pill">${renderDateAutoPreview(f.partnerDate, false)}</div>
      </div>
      <div class="field">
        <label for="f-akad-date">${isEn ? 'Planned Engagement / Wedding Date' : 'Tanggal Rencana Tunangan / Akad'} <span class="opt-tag">${isEn ? 'Optional ✦ auto scans 6 months ahead!' : 'Opsional ✦ otomatis cari 6 bulan ke depan!'}</span></label>
        <input id="f-akad-date" type="date" value="${esc(f.akadDate)}" />
        <div id="preview-akad" class="date-convert-pill">${f.akadDate ? renderDateAutoPreview(f.akadDate, false) : `<span class="icon-lead">${uiIcon('calendar', 14)}</span><span class="icon-text-col">${isEn ? 'Leave blank to scan <strong>6 months ahead</strong> automatically (custom range + pick 1–5 keepsake cards!).' : 'Kosongkan untuk cari otomatis <strong>6 bulan ke depan</strong> (bisa atur rentang sendiri &amp; pilih 1–5 kartu!).'}</span>`}</div>
      </div>
    `;
  } else if (state.intent === 'nama-anak') {
    html = `
      <div class="field">
        <label for="f-child-name">Nama Calon Anak (Latin) <span class="opt-tag">Opsional • kosongkan untuk 6 saran otomatis</span></label>
        <input id="f-child-name" type="text" value="${esc(f.childName)}" placeholder="cth. Rayyan / Aisyah (atau biarkan kosong)" />
      </div>
      <div class="field">
        <label>Jenis Kelamin Calon Anak</label>
        <div class="gender-group">
          <button type="button" class="gender-btn ${f.gender === 'L' ? 'active-male' : ''}" data-gender="L">${uiIcon('male', 15)} <span>Anak Laki-laki</span></button>
          <button type="button" class="gender-btn ${f.gender === 'P' ? 'active-female' : ''}" data-gender="P">${uiIcon('female', 15)} <span>Anak Perempuan</span></button>
        </div>
      </div>
      <div class="field">
        <label for="f-birth">Tanggal Lahir / Perkiraan Lahir (HPL)</label>
        <input id="f-birth" type="date" value="${esc(f.birthDate)}" />
        <div id="preview-birth" class="date-convert-pill">${renderDateAutoPreview(f.birthDate, f.afterAsar)}</div>
      </div>
      <div class="field">
        <label for="f-mother">Nama Lengkap Ibu Kandung <span class="opt-tag">Untuk Bintang 12 &amp; Tajul Muluk</span></label>
        <input id="f-mother" type="text" value="${esc(f.mother)}" placeholder="cth. Aminah" />
        <div id="wrap-dual-mother" class="dual-script-wrap">${renderDualScriptInnerHtml('mother')}</div>
      </div>
      ${fatherFieldHtml}
    `;
  } else if (state.intent === 'main-kuis') {
    html = `
      <div class="field field-span-2">
        <div class="kv-box" style="background:var(--accent-soft);border-color:var(--border)">
          <div class="kv-k">Layar Khusus Kuis Wawasan Islam &amp; Tauhid (12.450+ Soal Acak)</div>
          <div class="kv-v">Klik tombol di bawah untuk masuk ke Arena Kuis berbatas detik, Papan Juara 6 Bulanan &amp; Grand Billboard Petahana 1 Tahun!</div>
          <div class="kv-note">Tanpa login—cukup Nama Lengkap &amp; Tanggal Lahir (1× resmi per minggu) untuk berpeluang meraih Piagam Juara 1, 2, 3 &amp; Harapan 1 ber-barcode orisinil.</div>
        </div>
      </div>
    `;
  } else if (state.intent === 'hari-baik') {
    const hajatOpts = HAJAT_TYPES.map(
      (h) => `<option value="${esc(h.id)}" ${f.hajatType === h.id ? 'selected' : ''}>${esc(h.name)}</option>`
    ).join('');
    const activeHajat = HAJAT_TYPES.find((h) => h.id === f.hajatType) || HAJAT_TYPES[1];
    html = `
      <div class="field field-span-2">
        <label for="f-hajat-type">Jenis Rencana Hajat <span class="opt-tag">Tiap hajat memakai rumus kitab yang BERBEDA!</span></label>
        <select id="f-hajat-type">${hajatOpts}</select>
        <div id="preview-hajat-rule" class="date-convert-pill"><span class="icon-lead">${uiIcon('compass', 14)}</span><span class="icon-text-col"><strong>${esc(activeHajat.name)}:</strong> ${esc(activeHajat.shortDesc)}</span></div>
      </div>
      <div class="field">
        <label for="f-hajat-name">Nama / Catatan Hajat <span class="opt-tag">Khusus Hari Baik (terpisah dari menu lain)</span></label>
        <input id="f-hajat-name" type="text" value="${esc(f.hajatName)}" placeholder="cth. Buka Usaha / Akad / Pindah Rumah" />
      </div>
      ${genderField}
      <div class="field field-span-2">
        <label for="f-target-date">Tanggal Rencana Hajat (Masehi)</label>
        <input id="f-target-date" type="date" value="${esc(f.targetDate)}" />
        <div id="preview-target" class="date-convert-pill">${renderDateAutoPreview(f.targetDate, f.afterAsar)}</div>
      </div>
      ${renderRegionPickerHtml(f, 'Kabupaten / Kota Lokasi Hajat', 'Untuk jam Matahari terbit/terbenam & Pecak riil')}
    `;
  } else if (state.intent === 'tanya-cepat') {
    html = `
      <div class="field">
        <label for="f-name">Nama Anda <span class="opt-tag">Opsional</span></label>
        <input id="f-name" type="text" value="${esc(f.name)}" placeholder="cth. Muhammad / Aisyah" />
      </div>
      ${genderField}
      <div class="field field-span-2">
        <label for="f-nujum-q">Pilih Pertanyaan yang Sedang Dipikirkan (Ilmu Nujum 21 Soal)</label>
        <select id="f-nujum-q">
          ${ILMU_NUJUM_21_QUESTIONS.map((q, i) => `<option value="${i + 1}" ${Number(f.nujumQ) === i + 1 ? 'selected' : ''}>${esc(q)}</option>`).join('')}
        </select>
      </div>
    `;
  } else if (state.intent === 'manazil-bulan') {
    html = `
      <div class="field">
        <label for="f-name">${isEn ? 'Your Name' : 'Nama Anda'} <span class="opt-tag">${isEn ? 'Optional' : 'Opsional'}</span></label>
        <input id="f-name" type="text" value="${esc(f.name)}" placeholder="${isEn ? 'e.g. Muhammad' : 'cth. Muhammad'}" />
      </div>
      ${genderField}
      <div class="field field-span-2">
        <label for="f-birth">${isEn ? 'Birth or Target Date (Gregorian)' : 'Tanggal Lahir atau Tanggal Rencana (Masehi)'} <span class="opt-tag">${isEn ? 'Calculates real Meeus Ch. 47 Moon Mansion' : 'Hitung posisi Bulan riil 28 Manāzil al-Qamar'}</span></label>
        <input id="f-birth" type="date" value="${esc(f.birthDate)}" />
        <div id="preview-birth" class="date-convert-pill">${renderDateAutoPreview(f.birthDate, f.afterAsar)}</div>
      </div>
      ${renderRegionPickerHtml(f, isEn ? 'Birth City or Timezone Region' : 'Kabupaten / Kota Lahir atau Domisili', isEn ? 'Locks your UTC+7 / +8 / +9 lunar longitude precisely' : 'Mengunci zona waktu WIB / WITA / WIT untuk bujur Bulan riil')}
    `;
  } else {
    html = `
      <div class="field">
        <label for="f-name">Nama Anda <span class="opt-tag">Opsional</span></label>
        <input id="f-name" type="text" value="${esc(f.name)}" placeholder="cth. Muhammad" />
      </div>
      ${genderField}
      <div class="field field-span-2">
        <label for="f-birth">Tanggal Lahir (Masehi)</label>
        <input id="f-birth" type="date" value="${esc(f.birthDate)}" />
        <div id="preview-birth" class="date-convert-pill">${renderDateAutoPreview(f.birthDate, f.afterAsar)}</div>
      </div>
      ${renderRegionPickerHtml(f, 'Kabupaten / Kota Lahir atau Domisili', 'Seluruh 38 Provinsi & 514 Kab/Kota Indonesia + Luar Negeri')}
    `;
  }

  $('dynamic-fields').innerHTML = html;

  const asarWrap = $('asar-toggle-wrap');
  if (asarWrap) {
    const showAsar = ['profil', 'jodoh', 'rezeki', 'hari-baik', 'nama-anak'].includes(state.intent);
    asarWrap.classList.toggle('hidden', !showAsar);
  }
  $('chk-asar').checked = state.form.afterAsar;

  $('btn-submit-peek').innerHTML =
    state.intent === 'tanya-cepat'
      ? `${uiIcon('dice', 16)} <span>${esc(t('btnSubmitDice'))}</span>`
      : state.intent === 'nama-anak'
        ? `${uiIcon('spark', 16)} <span>${esc(t('btnSubmitBaby'))}</span>`
        : state.intent === 'main-kuis'
          ? `${uiIcon('dice', 16)} <span>${esc(t('btnSubmitQuiz'))}</span>`
          : `${uiIcon('spark', 16)} <span>${esc(t('btnSubmitDefault'))}</span>`;

  document.querySelectorAll('.gender-btn').forEach((btn) => {
    btn.onclick = () => {
      state.form.gender = btn.dataset.gender;
      renderSimpleForm();
    };
  });

  const bindVal = (id, key, onChange) => {
    const el = $(id);
    if (!el) return;
    const handler = () => {
      state.form[key] = el.value;
      persistFormSession();
      if (onChange) onChange(el.value);
    };
    el.addEventListener('input', handler);
    el.addEventListener('change', handler);
  };

  bindVal('f-name', 'name', () => {
    state.form.jawiCustom = '';
    state.form.tajulCustom = '';
    const famEl = $('f-famous-name');
    if (famEl && !state.form.famousName) {
      const autoF = extractDefaultFamousName(state.form.name);
      famEl.placeholder = autoF.autoExtracted
        ? `Otomatis pakai "${autoF.famous}" — ubah jika panggilan lain`
        : 'cth. Muhammad (diprioritaskan utk Bintang 12)';
    }
    refreshDualScriptSlot('name');
  });
  bindVal('f-mother', 'mother', () => {
    state.form.motherJawiCustom = '';
    state.form.motherTajulCustom = '';
    refreshDualScriptSlot('mother');
  });
  bindVal('f-father', 'father', () => {
    state.form.fatherTajulCustom = '';
    const prevEl = $('f-father-tajul');
    const typed = (state.form.father || '').trim();
    if (typed && !prevEl) {
      renderSimpleForm();
      const inp = $('f-father');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    } else if (prevEl) {
      prevEl.value = typed ? latinToTajulArabic(typed).script : '';
    }
  });
  bindVal('f-father-tajul', 'fatherTajulCustom');
  bindVal('f-partner-name', 'partnerName', () => {
    state.form.partnerJawiCustom = '';
    state.form.partnerTajulCustom = '';
    const pFamEl = $('f-partner-famous-name');
    if (pFamEl && !state.form.partnerFamousName) {
      const autoP = extractDefaultFamousName(state.form.partnerName);
      pFamEl.placeholder = autoP.autoExtracted
        ? `Otomatis pakai "${autoP.famous}" — ubah jika panggilannya lain (cth. Ani)`
        : 'Otomatis kata pertama — ubah jika panggilannya lain';
    }
    refreshDualScriptSlot('partner');
  });
  bindVal('f-partner-famous-name', 'partnerFamousName', () => {
    state.form.partnerJawiCustom = '';
    refreshDualScriptSlot('partner');
  });
  bindDualScriptSlot('name');
  bindDualScriptSlot('mother');
  bindDualScriptSlot('partner');

  // Active-In-Box 514 Kab/Kota + 1,966 Sumatera Kec. + 6,500 Aceh Desa Autocomplete (Empty until picked; shows picked location inside box + 1-click ✕ & auto-select!)
  const regSearch = $('f-region-search');
  const regDrop = $('region-suggest-dropdown');
  const clearRegBtn = $('btn-clear-region');
  if (clearRegBtn) {
    clearRegBtn.onclick = () => {
      state.form.provinceId = '';
      state.form.regencyId = '';
      state.form.userPickedRegion = false;
      state.form.regionQuery = '';
      state.hijriActiveCity = null;
      persistFormSession();
      updateLiveClock();
      renderSimpleForm();
      setTimeout(() => $('f-region-search')?.focus(), 20);
    };
  }
  if (regSearch && regDrop) {
    const committedVal = regSearch.dataset.committed || '';
    let pickedRegion = false;

    const updateRegionSuggest = () => {
      const q = (regSearch.value || '').trim();
      if (!q || (committedVal && q === committedVal)) {
        state.form.regionQuery = '';
        regDrop.classList.add('hidden');
        regDrop.innerHTML = '';
        return;
      }
      state.form.regionQuery = q;
      const hits = searchAllLocations(q, 14);
      const itemsHtml = hits
        .map((h) => {
          const sub = h.level === 'desa'
            ? `Kec. ${h.kecName}, ${h.kabName}, Aceh ✦ GPS ${h.lat.toFixed(3)}°, ${h.lon.toFixed(3)}°`
            : h.level === 'kec'
              ? `${h.kabName}, ${h.provinceName} ✦ GPS ${h.lat.toFixed(3)}°, ${h.lon.toFixed(3)}°`
              : `Provinsi ${h.provinceName} ✦ UTC+${h.tz}`;
          const lvlCls = h.level === 'desa' ? 'tag-desa' : h.level === 'kec' ? 'tag-kec' : 'tag-kab';
          return `<button type="button" class="live-suggest-item" data-pick-region-prov="${esc(h.provinceId)}" data-pick-region-id="${esc(h.id)}">
            <span class="live-suggest-main">
              <span class="live-suggest-title">${esc(h.name)}</span>
              <span class="live-suggest-sub">${esc(sub)}</span>
            </span>
            <span class="live-suggest-tag ${lvlCls}">${esc(h.levelLabel || 'Pilih')}</span>
          </button>`;
        })
        .join('');
      const fallbackHtml = `<div class="live-suggest-footer">
        <button type="button" class="live-suggest-item" data-pick-region-custom="${esc(q)}">
          <span class="live-suggest-main">
            <span class="live-suggest-title">🌍 Cari "${esc(q)}" di Luar Negeri / Pemekaran Baru</span>
            <span class="live-suggest-sub">Buka pencari koordinat otomatis global (OpenStreetMap)</span>
          </span>
          <span class="live-suggest-tag">Global</span>
        </button>
      </div>`;
      regDrop.innerHTML = (itemsHtml || `<div class="muted" style="padding:8px 10px;font-size:0.75rem">Tidak ditemukan di 514 kab/kota, kec. Sumatera &amp; desa Aceh.</div>`) + fallbackHtml;
      regDrop.classList.remove('hidden');

      regDrop.querySelectorAll('[data-pick-region-id]').forEach((btn) => {
        btn.onmousedown = (ev) => {
          ev.preventDefault();
          pickedRegion = true;
          state.form.provinceId = btn.dataset.pickRegionProv;
          state.form.regencyId = btn.dataset.pickRegionId;
          state.form.userPickedRegion = true;
          state.form.regionQuery = '';
          state.hijriActiveCity = null;
          persistFormSession();
          updateLiveClock();
          renderSimpleForm();
        };
      });
      regDrop.querySelector('[data-pick-region-custom]')?.addEventListener('mousedown', (ev) => {
        ev.preventDefault();
        pickedRegion = true;
        state.form.provinceId = 'custom';
        state.form.customCityName = q;
        state.form.userPickedRegion = true;
        state.form.regionQuery = '';
        persistFormSession();
        renderSimpleForm();
      });
    };
    regSearch.addEventListener('focus', () => {
      pickedRegion = false;
      if (committedVal && regSearch.value === committedVal) {
        regSearch.select();
      }
    });
    regSearch.addEventListener('input', updateRegionSuggest);
    regSearch.addEventListener('blur', () => {
      setTimeout(() => {
        regDrop.classList.add('hidden');
        if (!pickedRegion && regSearch) {
          state.form.regionQuery = '';
          regSearch.value = committedVal;
        }
      }, 180);
    });
  }
  const provSel = $('f-province');
  if (provSel) {
    provSel.onchange = () => {
      state.form.provinceId = provSel.value;
      if (provSel.value && provSel.value !== 'custom') {
        const list = getRegenciesByProvince(provSel.value);
        state.form.regencyId = list[0] ? String(list[0].id) : '';
        state.form.userPickedRegion = Boolean(list[0]);
      } else if (!provSel.value) {
        state.form.regencyId = '';
        state.form.userPickedRegion = false;
      } else {
        state.form.userPickedRegion = true;
      }
      persistFormSession();
      renderSimpleForm();
    };
  }
  const regSel = $('f-regency');
  if (regSel) {
    regSel.onchange = () => {
      state.form.regencyId = regSel.value;
      state.form.userPickedRegion = Boolean(regSel.value);
      persistFormSession();
      updateLiveClock();
      renderSimpleForm();
    };
  }
  const syncPemBtn = $('btn-sync-pemekaran');
  if (syncPemBtn) {
    syncPemBtn.onclick = async () => {
      const noteEl = $('region-sync-note');
      if (noteEl) noteEl.textContent = 'Memeriksa pembaruan wilayah...';
      const res = await checkPemekaranUpdates();
      state.form.regionSyncNote = res.message;
      renderSimpleForm();
    };
  }

  bindVal('f-custom-city-name', 'customCityName');
  bindVal('f-custom-city-lat', 'customCityLat');
  bindVal('f-custom-city-lon', 'customCityLon');
  bindVal('f-custom-city-tz', 'customCityTz');
  const lookupCityBtn = $('btn-lookup-city');
  if (lookupCityBtn) {
    lookupCityBtn.onclick = async () => {
      const q = (state.form.customCityName || '').trim();
      if (q.length < 2) return;
      const stEl = $('custom-city-status');
      if (stEl) stEl.textContent = 'Mencari koordinat kota di OpenStreetMap...';
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=1`);
        const arr = await res.json();
        if (arr && arr[0]) {
          const lat = Number(arr[0].lat);
          const lon = Number(arr[0].lon);
          const tz = Math.max(-12, Math.min(14, Math.round(lon / 15)));
          state.form.customCityLat = lat.toFixed(4);
          state.form.customCityLon = lon.toFixed(4);
          state.form.customCityTz = String(tz);
          state.form.customCityStatus = `Ditemukan: ${arr[0].display_name.split(',').slice(0, 2).join(', ')} (${lat.toFixed(2)}°, ${lon.toFixed(2)}°, UTC${tz >= 0 ? '+' : ''}${tz})`;
          renderSimpleForm();
        } else if (stEl) {
          stEl.textContent = 'Kota tidak ditemukan — silakan isi Lintang/Bujur/UTC secara manual.';
        }
      } catch {
        if (stEl) stEl.textContent = 'Koneksi pencarian kota terbatas — silakan isi Lintang/Bujur/UTC manual.';
      }
    };
  }
  bindVal('f-nujum-q', 'nujumQ');
  bindVal('f-child-name', 'childName');
  bindVal('f-famous-name', 'famousName', () => {
    state.form.jawiCustom = '';
    refreshDualScriptSlot('name');
  });
  bindVal('f-hajat-name', 'hajatName');
  bindVal('f-hajat-type', 'hajatType', (val) => {
    const activeHajat = HAJAT_TYPES.find((h) => h.id === val) || HAJAT_TYPES[1];
    const pr = $('preview-hajat-rule');
    if (pr) {
      pr.innerHTML = `<span class="icon-lead">${uiIcon('compass', 14)}</span><span class="icon-text-col"><strong>${esc(activeHajat.name)}:</strong> ${esc(activeHajat.shortDesc)}</span>`;
    }
  });
  bindVal('f-akad-date', 'akadDate', (val) => {
    const p = $('preview-akad');
    if (p) {
      p.innerHTML = val
        ? renderDateAutoPreview(val, false)
        : `<span class="icon-lead">${uiIcon('calendar', 14)}</span><span class="icon-text-col">Kosongkan untuk cari otomatis <strong>6 bulan ke depan</strong> (bisa atur rentang sendiri &amp; pilih 1–5 kartu!).</span>`;
    }
  });

  bindVal('f-birth', 'birthDate', (val) => {
    const p = $('preview-birth');
    if (p) p.innerHTML = renderDateAutoPreview(val, state.form.afterAsar);
  });
  bindVal('f-partner-date', 'partnerDate', (val) => {
    const p = $('preview-partner');
    if (p) p.innerHTML = renderDateAutoPreview(val, false);
  });
  bindVal('f-target-date', 'targetDate', (val) => {
    const p = $('preview-target');
    if (p) p.innerHTML = renderDateAutoPreview(val, state.form.afterAsar);
  });
}

// ============================================================
// COMPUTE ALL ISOLATED ENGINES QUIETLY BEHIND THE SCENES
// ============================================================
function computeIsolatedBundle(formOverride = null, { intentOverride = null, variantSpec = null, canonicalRootOverride = '' } = {}) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const activeIntent = intentOverride || state.intent;
  const f = formOverride ? { ...state.form, ...formOverride } : state.form;
  const isHajatOnly = activeIntent === 'hari-baik';
  const displayName = isHajatOnly
    ? ((f.hajatName || '').trim() || 'Rencana Hajat')
    : ((f.name || '').trim() || 'Tamu Nusantara');
  const famousNameClean = isHajatOnly ? '' : (f.famousName || '').trim();
  const motherDisplay = (f.mother || '').trim();
  const fatherDisplay = (f.father || '').trim();
  const partnerDisplay = (f.partnerName || '').trim() || 'Pasangan';

  // Full name drives Kitab B (Tajul Muluk 28-letter Arabic) & Kitab C (Betaljemur Aksara Nglegena No. 18–20, 65, 114)!
  const canonicalMain = checkCanonicalConsistency({
    latinName: displayName,
    jawiOverride: isHajatOnly ? undefined : (f.jawiCustom || undefined),
    tajulOverride: isHajatOnly ? undefined : (f.tajulCustom || undefined),
  });
  const nameJawiFull = canonicalMain.effectiveJawi;
  const nameTajul = canonicalMain.effectiveTajul;
  const aksaraKeys = canonicalMain.effectiveAksaraKeys;

  // Kitab A (Bintang Dua Belas hlm. 3, 10, 11 & 60) ALWAYS prioritizes Nama Masyhur for BOTH user & partner!
  const b12Eff = resolveBintang12EffectiveName(isHajatOnly ? { ...f, name: displayName, famousName: '' } : f);
  const useFamousForB12 = Boolean(b12Eff.usesFamous && !f.jawiCustom);
  const nameJawi = useFamousForB12 ? latinToJawi(b12Eff.name).script : nameJawiFull;
  const b12NameSourceLabel = b12Eff.label;

  const motherAutoTajul = motherDisplay ? latinToTajulArabic(motherDisplay) : { script: '', adaptedFromJawi: false };
  const motherJawi = f.motherJawiCustom
    ? f.motherJawiCustom.trim()
    : (motherDisplay ? latinToJawi(motherDisplay).script : '');
  const motherTajul = f.motherTajulCustom
    ? f.motherTajulCustom.trim()
    : motherAutoTajul.script;

  // Father's name ONLY for Kitab B (Tajul Muluk hlm. 122: Diri + Ibu + Bapa mod* 9) — ZERO contamination to Kitab A or C!
  const fatherAutoTajul = fatherDisplay ? latinToTajulArabic(fatherDisplay) : { script: '', adaptedFromJawi: false };
  const fatherTajul = f.fatherTajulCustom
    ? f.fatherTajulCustom.trim()
    : fatherAutoTajul.script;

  const partnerCanonical = checkCanonicalConsistency({
    latinName: partnerDisplay,
    jawiOverride: f.partnerJawiCustom || undefined,
    tajulOverride: f.partnerTajulCustom || undefined,
  });
  const partnerB12Eff = resolveBintang12EffectivePartnerName(f);
  const useFamousPartnerB12 = Boolean(partnerB12Eff.usesFamous && !f.partnerJawiCustom);
  const partnerJawi = useFamousPartnerB12
    ? latinToJawi(partnerB12Eff.name).script
    : partnerCanonical.effectiveJawi;
  const b12PartnerSourceLabel = partnerB12Eff.label;
  const partnerTajul = partnerCanonical.effectiveTajul;
  const partnerAksaraKeys = partnerCanonical.effectiveAksaraKeys;
  const tajulAdapted = Boolean(
    canonicalMain.tajulAdapted ||
    (!f.motherTajulCustom && motherAutoTajul.adaptedFromJawi) ||
    (!f.fatherTajulCustom && fatherAutoTajul.adaptedFromJawi) ||
    (activeIntent === 'jodoh' && partnerCanonical.tajulAdapted)
  );

  const city = resolveSelectedCity(f);

  const canonicalRoot = canonicalRootOverride || resolveCanonicalRootKey({
    intent: activeIntent,
    name: displayName,
    mother: motherDisplay,
    partnerName: activeIntent === 'jodoh' ? partnerDisplay : '',
    birthDate: f.birthDate,
    partnerDate: activeIntent === 'jodoh' ? f.partnerDate : '',
  });
  const cardSerial = buildPortableCardCode(activeIntent, canonicalRoot, variantSpec?.suffix || '');

  // O(1) Deterministic Cache Lookup (Instant repeat calculations, zero drift!)
  const cacheKey = buildBundleCacheKey({
    intent: activeIntent,
    ruleMode: state.ruleMode,
    cardSerial,
    displayName,
    nameJawi,
    nameTajul,
    motherJawi,
    motherTajul,
    fatherTajul,
    partnerDisplay: activeIntent === 'jodoh' ? partnerDisplay : '',
    partnerJawi: activeIntent === 'jodoh' ? partnerJawi : '',
    partnerTajul: activeIntent === 'jodoh' ? partnerTajul : '',
    aksaraKeys,
    partnerAksaraKeys: activeIntent === 'jodoh' ? partnerAksaraKeys : [],
    gender: f.gender,
    birthDate: f.birthDate,
    partnerDate: activeIntent === 'jodoh' ? f.partnerDate : '',
    targetDate: f.targetDate,
    akadDate: activeIntent === 'jodoh' ? `${f.akadDate}|${f.akadEventMode}|${f.akadRangeDays}|${f.akadCustomStart}|${f.akadCustomEnd}` : '',
    hajatType: f.hajatType,
    afterAsar: f.afterAsar,
    cityKey: `${city.name}|${city.lat}|${city.lon}|${city.tz}`,
    nujumQ: activeIntent === 'tanya-cepat' ? f.nujumQ : 0,
    nujumLetter: activeIntent === 'tanya-cepat' ? f.nujumLetter : '',
    falBits: activeIntent === 'tanya-cepat' ? f.falBits : [],
    childName: activeIntent === 'nama-anak' ? f.childName : '',
  });
  const cached = getCachedBundle(cacheKey);
  if (cached) return cached;

  const birthTime = f.afterAsar ? '17:00' : '10:00';
  const birthCal = resolveCalendarContext(f.birthDate, birthTime, { applyJawaAsar: f.afterAsar });
  const targetCal = resolveCalendarContext(f.targetDate, f.afterAsar ? '17:00' : '10:00', { applyJawaAsar: f.afterAsar });
  const partnerCal = resolveCalendarContext(f.partnerDate, '10:00', { applyJawaAsar: false });
  const activeCal = activeIntent === 'hari-baik' ? targetCal : birthCal;

  const astroBirth = runAstronomyOverlay({ isoDate: f.birthDate, timeStr: birthTime, city });
  const astroTarget = runAstronomyOverlay({ isoDate: f.targetDate, timeStr: '12:00', city });

  const kitabA = runKitabBintang12Suite({
    nameJawi,
    motherJawi,
    gender: f.gender,
    partnerJawi: activeIntent === 'jodoh' ? partnerJawi : '',
    dayOrdinal: activeCal.javanese.weekdayOrdinal,
    hijriDay: activeCal.hijri.day,
    mode: state.ruleMode,
  });

  const kitabB = runKitabTajulMulukSuite({
    nameAr: nameTajul,
    motherAr: motherTajul,
    fatherAr: fatherTajul,
    partnerAr: activeIntent === 'jodoh' ? partnerTajul : '',
    dayOrdinal: activeCal.hijriWeekday.ordinal,
    hijriYear: activeCal.hijri.year,
    hijriMonth: activeCal.hijri.month,
    hijriDay: activeCal.hijri.day,
    mode: state.ruleMode,
    orthographyAdapted: tajulAdapted,
  });

  const kitabC = runKitabBetaljemurSuite({
    cal: activeCal,
    aksaraKeys,
    partnerCal: activeIntent === 'jodoh' ? partnerCal : null,
    partnerAksaraKeys: activeIntent === 'jodoh' ? partnerAksaraKeys : [],
    mode: state.ruleMode,
  });

  const nujum = calcIlmuNujum21({ questionNum: Number(f.nujumQ) || 1, letter: f.nujumLetter, mode: state.ruleMode });
  const fal = lookupFalRasul(f.falBits.join(' '));

  // Kitab Ke-4 (Strictly Isolated): 28 Manazil al-Qamar & Sirajul Zalam (Aceh 1849 & Al-Biruni)
  const manazilDate = activeIntent === 'hari-baik' ? f.targetDate : f.birthDate;
  const manazil = runManazilAlQamarSuite({
    isoDate: manazilDate,
    timeStr: activeIntent === 'hari-baik' ? '12:00' : birthTime,
    tzHours: city.tz || 7,
  });
  const manazilCouple = activeIntent === 'jodoh' ? evaluateManazilCouple(f.birthDate, f.partnerDate) : null;

  // Bonus 1: Upgraded Tunangan / Akad Date Planner (6 Months Default + Custom Range + Pick 1–5 Favorite Date Cards!)
  let akadPlanner = null;
  if (activeIntent === 'jodoh') {
    const groomBurjSec = kitabA.buruj?.data?.section || null;
    const partnerBurj = runKitabBintang12Suite({
      nameJawi: partnerJawi,
      motherJawi: '',
      gender: f.gender === 'L' ? 'P' : 'L',
      dayOrdinal: partnerCal.javanese.weekdayOrdinal,
      hijriDay: partnerCal.hijri.day,
      mode: state.ruleMode,
    });
    const brideBurjSec = partnerBurj.buruj?.data?.section || null;
    const eventMode = f.akadEventMode || 'akad';
    const rangeDays = Number(f.akadRangeDays) || 180;
    const todayIso = new Date().toISOString().slice(0, 10);
    const recommendations = recommendBestAkadDates({
      startIsoDate: f.akadCustomStart || todayIso,
      endIsoDate: f.akadCustomEnd || '',
      rangeDays,
      eventMode,
      groomBurjSec,
      brideBurjSec,
      count: 12,
      mode: state.ruleMode,
    });
    const selectedIso = f.akadDate || (recommendations[0] ? recommendations[0].isoDate : todayIso);
    const selectedAudit = evaluateAkadDate3Kitabs({
      akadIsoDate: selectedIso,
      eventMode,
      groomBurjSec,
      brideBurjSec,
      mode: state.ruleMode,
    });
    akadPlanner = {
      eventMode,
      rangeDays,
      customStart: f.akadCustomStart || '',
      customEnd: f.akadCustomEnd || '',
      selectedIso,
      selectedAudit,
      recommendations,
      groomBurjSec,
      brideBurjSec,
    };
  }

  // Bonus 2: Baby Name Advisor & 3-Kitab Compatibility Checker
  let babyAdvisor = null;
  if (activeIntent === 'nama-anak') {
    const recs = recommendBabyNames({
      motherName: motherDisplay,
      fatherName: fatherDisplay || displayName,
      birthIsoDate: f.birthDate,
      gender: f.gender,
      count: 6,
      mode: state.ruleMode,
    });
    const targetChildName = (f.childName || '').trim() || (recs[0] ? recs[0].childName : 'Rayyan');
    const checked = evaluateBabyName3Kitabs({
      childName: targetChildName,
      motherName: motherDisplay,
      fatherName: fatherDisplay || displayName,
      birthIsoDate: f.birthDate,
      gender: f.gender,
      mode: state.ruleMode,
      meaning: recs.find((r) => r.childName.toLowerCase() === targetChildName.toLowerCase())?.meaning || 'Nama pilihan orang tua',
    });
    babyAdvisor = { checked, recommendations: recs };
  }

  // Bonus 3: 5-Type Hajat Planner for Hari Baik & Arah Hajat (Akad vs Kerja vs Rumah vs Safar vs Tanam!)
  let hajatPlanner = null;
  if (activeIntent === 'hari-baik') {
    const hType = f.hajatType || 'kerja';
    const audit = evaluateHajatDate3Kitabs({
      hajatType: hType,
      isoDate: f.targetDate,
      groomBurjSec: kitabA.buruj?.data?.section || null,
      city,
      mode: state.ruleMode,
    });
    const recommendations = recommendBestHajatDates({
      hajatType: hType,
      startIsoDate: new Date().toISOString().slice(0, 10),
      groomBurjSec: kitabA.buruj?.data?.section || null,
      city,
      count: 5,
      mode: state.ruleMode,
    });
    hajatPlanner = { hajatType: hType, audit, recommendations };
  }

  const bundle = {
    intent: activeIntent,
    cardSerial,
    cardVariant: variantSpec || { index: 0, id: 'primary', suffix: '', label: 'Utama (Terkunci)', probabilityPct: 100, reason: '' },
    displayName: activeIntent === 'nama-anak' && babyAdvisor ? babyAdvisor.checked.childName : displayName,
    famousName: famousNameClean,
    useFamousForB12,
    b12NameSourceLabel,
    b12PartnerSourceLabel,
    motherDisplay,
    fatherDisplay,
    partnerDisplay,
    gender: f.gender,
    form: { ...f },
    activeCal,
    nameJawi,
    nameTajul,
    motherJawi,
    motherTajul,
    fatherTajul,
    partnerJawi,
    partnerTajul,
    tajulAdapted,
    aksaraKeys,
    birthCal,
    targetCal,
    partnerCal,
    city,
    kitabA,
    kitabB,
    kitabC,
    manazil,
    manazilCouple,
    astroBirth,
    astroTarget,
    nujum,
    fal,
    akadPlanner,
    babyAdvisor,
    hajatPlanner,
  };

  const evalResult = activeIntent === 'nama-anak' && babyAdvisor
    ? {
        score: babyAdvisor.checked.score,
        level: babyAdvisor.checked.score >= 82 ? 5 : babyAdvisor.checked.score >= 68 ? 4 : babyAdvisor.checked.score >= 54 ? 3 : 2,
        stats: {
          srigatiPct: babyAdvisor.checked.isNo65Cocok ? 94 : 60,
          rakamScore: babyAdvisor.checked.isTmHayat ? 90 : 52,
          namaScore: babyAdvisor.checked.score,
          mod9Score: 80,
        },
      }
    : evaluateBundleSpectrum(bundle);
  const monthForCard =
    activeIntent === 'hari-baik'
      ? targetCal.gregorian.month
      : activeIntent === 'tanya-cepat'
        ? new Date().getMonth() + 1
        : birthCal.gregorian.month;

  bundle.evaluation = evalResult;
  bundle.cardTheme = resolveCardTheme(monthForCard, f.gender, evalResult.level, {
    intent: activeIntent,
    seed: cardSerial,
    element: bundle.kitabA?.buruj?.data?.burj?.element || '',
    hasMother: Boolean(motherDisplay),
  });
  bundle.atelierVariant = resolveCardAtelierVariant({
    serialCode: cardSerial,
    category: activeIntent,
    month: monthForCard,
    spectrumLevel: evalResult.level,
    gender: f.gender,
  });
  bundle.integrity = verifyIsolatedBundleIntegrity(bundle);
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  recordComputeDuration(t1 - t0);
  setCachedBundle(cacheKey, bundle);
  return bundle;
}

// Strip raw philological notes & cryptic Javanese prefixes for clean plain-Indonesian collectible cards
function cleanPlainCardCopy(text = '') {
  return String(text || '')
    .replace(/\s*\(hlm\.\s*\d+\s*vs[^)]*\)/gi, '')
    .replace(/\s*\(tercetak salah[^)]*\)/gi, '')
    .replace(/\s*\[sic\]/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function plainMeaningAfterDash(text = '') {
  const s = String(text || '').trim();
  const parts = s.split(/\s*[—–]\s*/);
  if (parts.length > 1) {
    const meaning = parts.slice(1).join(' — ').replace(/\.+$/, '').trim();
    return meaning.charAt(0).toUpperCase() + meaning.slice(1);
  }
  return s;
}

// ============================================================
// RENDER TWO-SIDED COMPACT COLLECTIBLE ART CARD (FRONT & BACK)
// ============================================================
function renderTwoSidedCollectibleCard(b) {
  const lang = getLang();
  const isEnCard = lang === 'en';
  const ct = b.cardTheme;
  const ev = b.evaluation;
  const tierLabel = localizeTierName(ev.level, ct.tierName, isEnCard);
  const intentMeta = INTENTS.find((x) => x.id === b.intent) || INTENTS[0];
  const locIntent = getIntentCopy(b.intent);
  const b12 = b.kitabA.buruj.data;
  const burj = b12.burj;
  const b12Sec = b12.section;
  const bp = b.kitabC.birthProfile.data;
  const ab = b.astroBirth.data;

  const styleVars = [
    `--card-surface:${ct.surface}`,
    `--card-accent:${ct.accent}`,
    `--card-accent-soft:${ct.accentSoft}`,
    `--card-border:${ct.border}`,
    `--card-glow:${ct.glow}`,
    `--card-print-bg:${ct.printBg}`,
    `--card-print-accent:${ct.printAccent}`,
    `--card-print-border:${ct.printBorder}`,
  ].join(';');

  const cardHeadline = b.intent === 'jodoh' ? `${b.displayName} & ${b.partnerDisplay}` : b.displayName;
  const genderIcon = uiIcon(b.gender === 'P' ? 'female' : 'male', 12);

  let idChips = [];
  if (b.intent === 'jodoh') {
    idChips = [
      `${genderIcon} ${esc(b.displayName)} (${esc(b.birthCal.javanese.wetonLabel)})`,
      `${esc(b.partnerDisplay)} (${esc(b.partnerCal.javanese.wetonLabel)})`,
      `${esc(formatIndonesianDate(b.birthCal.gregorian.isoDate))} &amp; ${esc(formatIndonesianDate(b.partnerCal.gregorian.isoDate))}`,
    ];
  } else if (b.intent === 'hari-baik') {
    idChips = [
      esc(formatIndonesianDate(b.targetCal.gregorian.isoDate)),
      joinSep([esc(b.targetCal.javanese.wetonLabel), `Wuku ${esc(b.targetCal.javanese.wuku)}`]),
      esc(b.targetCal.hijri.formatted),
      esc(b.city.name),
    ];
  } else if (b.intent === 'tanya-cepat') {
    idChips = [esc(b.displayName), esc(formatIndonesianDate(b.targetCal.gregorian.isoDate)), esc(b.targetCal.hijri.formatted)];
  } else {
    idChips = [
      `${genderIcon} ${esc(ct.genderDisplay)}`,
      esc(formatIndonesianDate(b.birthCal.gregorian.isoDate)),
      `${esc(b.birthCal.javanese.wetonLabel)} (Neptu ${bp.nStd.total})`,
      `Wuku ${esc(bp.wuku118.name)}`,
      esc(b.birthCal.hijri.formatted),
    ];
  }

  let frontDiagramTitle = '';
  let frontDiagramSvg = '';
  let frontHighlightsHtml = '';
  let backDiagramTitle = '';
  let backDiagramSvg = '';
  let backGridHtml = '';

  if (b.intent === 'profil') {
    const st = ev.stats;
    const tmLauh = b.kitabB.lauh.data;
    const tmCal = b.kitabB.calendarHisab.data;
    const tmDay = b.kitabB.dailyOmens.data;
    const tmPers = b.kitabB.personalProfile.data;
    frontDiagramTitle = isEnCard ? '4-Pillar Harmony Radar' : 'Radar 4 Pilar';
    frontDiagramSvg = renderHarmonicRadarSvg(
      [
        { label: isEnCard ? 'Provision' : 'Rezeki', score: st.srigatiPct || 70 },
        { label: isEnCard ? 'Character' : 'Pancasuda', score: st.rakamScore || 70 },
        { label: isEnCard ? 'Name' : 'Nama', score: st.namaScore || 75 },
        { label: isEnCard ? 'Temperament' : 'Watak', score: st.mod9Score || 70 },
      ],
      ct.accent
    );
    const hasMomCard = Boolean(String(b.form?.mother || b.motherDisplay || '').trim());
    const hasDadCard = Boolean(String(b.form?.father || b.fatherDisplay || '').trim());
    const hasAnyParentCard = hasMomCard || hasDadCard;
    // Join ONLY complete self-contained clauses (NEVER chop mid-sentence like "...sehingga komunikasi.")
    const joinCompleteClauses = (rawParts, maxLen = 240) => {
      const clauses = [];
      for (const part of rawParts) {
        if (!part) continue;
        const firstSentence = String(part).split(/\.(?:\s|$)/)[0].trim();
        for (const sub of firstSentence.split(/\s*;\s*/)) {
          const clean = sub.replace(/[;,\s]+$/, '').trim();
          if (clean) clauses.push(clean);
        }
      }
      if (!clauses.length) return '';
      const kept = [];
      let len = 0;
      for (const cl of clauses) {
        const add = kept.length ? cl.length + 2 : cl.length;
        if (kept.length > 0 && len + add > maxLen) break;
        kept.push(cl);
        len += add;
      }
      return kept.join('; ');
    };
    const b12Det = b12.details || {};
    const b12VividJoined = joinCompleteClauses([b12Det.physique, b12Det.marriage, b12Det.health], 245);
    const b12VividSnippet = b12VividJoined ? ` Catatan naskah: ${b12VividJoined}.` : '';
    const baCoreWatak = plainMeaningAfterDash(bp.mod9_106.text);
    const mzShortLuck = b.manazil?.data
      ? (isEnCard
          ? `${b.manazil.data.ratingLabelEn} (${b.manazil.data.sidereal.tableLuck})`
          : `${b.manazil.data.ratingLabelId.split('(')[0].trim()} (${b.manazil.data.sidereal.tableLuck})`)
      : '';
    const elemEnMap = { Api: 'Fire', Tanah: 'Earth', Angin: 'Air', Air: 'Water' };
    const burjElemEn = elemEnMap[burj.element] || burj.element;
    frontHighlightsHtml = isEnCard
      ? `
      ${
        hasMomCard
          ? `<div class="heirloom-block hb-b12">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: `p. ${esc(String(b12Sec.pages || '').replace(/^hlm\.\s*/i, ''))}` })}
               <div class="hb-headline">${esc(`${burj.name} (${burj.latin}) — Element: ${burjElemEn}`)}</div>
               <p class="hb-desc">Ruling Planet: ${esc(burj.planet)}. Favorable classical day: ${esc(b12Sec.luckyDay)}. Computed strictly from Jawi letter values of Name + Mother’s Name (Book 1, p. 3).</p>
             </div>`
          : `<div class="heirloom-block hb-b12 hb-missing-parent">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Honest Boundary (p. 3)' })}
               <div class="hb-headline">Not Computed — Mother’s Name Required</div>
               <p class="hb-desc">Bintang Dua Belas (p. 3) strictly requires Name + Mother’s Name, so this section is kept blank to preserve accuracy.</p>
             </div>`
      }
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: hasMomCard ? 'pp. 17, 26–27, 122' : 'pp. 13 & 17 (Date-Based)' })}
        <div class="hb-headline">${hasMomCard ? esc(`${tmLauh.tablet} (Rem. ${tmLauh.r}) • Cycle Year ${tmCal.daurYear.name}`) : esc(`Cycle Year ${tmCal.daurYear.name} (${tmCal.hijriYear} H)`)}</div>
        <p class="hb-desc">Hijri birth date: ${tmDay.day} ${esc(tmCal.monthName)} (${tmDay.isNahas ? 'Mindful caution date' : 'Favorable lunar date'}). Pure 28-letter Arabic Mashriqi method, strictly isolated from Book 1.</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'No. 104, 106, 116–118' })}
        <div class="hb-headline">${esc(`${bp.bintang117.name} • ${bp.nabi116.nabi}`)}</div>
        <p class="hb-desc">Javanese Weton ${esc(b.birthCal.javanese.wetonLabel)} (Neptu ${bp.nStd.total}) • Wuku #${bp.wuku118.num} ${esc(bp.wuku118.name)}. See the plain-language summary below for everyday English guidance.</p>
      </div>
      ${b.manazil?.data ? `<div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: `Al-Āthār p. 351 ✦ ${b.manazil.data.pos.moonSiderealLon}°` })}
        <div class="hb-headline">#${b.manazil.data.sidereal.num} ${esc(b.manazil.data.sidereal.name)} (${esc(b.manazil.data.sidereal.ar)})</div>
        <p class="hb-desc">${esc(b.manazil.data.sidereal.star.split('(')[0].trim())} ✦ ${esc(mzShortLuck)} ✦ ${esc(b.manazil.data.sidereal.weatherEn)} (${b.manazil.data.pos.illuminationPct}%).</p>
      </div>` : ''}
      <div class="heirloom-block hb-astro">
        ${renderKitabBadgeFrame('astronomy', { compact: true, metaText: ab.eclipse ? ab.eclipse.shortLabel : 'IAU 13 Constellations' })}
        <div class="hb-headline">${esc(ab.sun.iau13.name)}</div>
        <p class="hb-desc">Calendar tropical zodiac lists ${esc(ab.sun.tropicalSign.latin)}, while Earth’s axial precession (Δ ${ab.ayanamsaDeg}°) places the real Sun inside ${esc(ab.sun.iau13.name)}.</p>
      </div>
    `
      : `
      ${
        hasMomCard
          ? `<div class="heirloom-block hb-b12">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: esc(b12Sec.pages) })}
               <div class="hb-headline">${gl(`${burj.name} (${burj.latin}) — Unsur ${burj.element}`)}</div>
               <p class="hb-desc">${gl(`Planet: ${burj.planet}. Hari baik: ${b12Sec.luckyDay}. ${b12.effectiveCompat.replace(/\.+$/, '')}.${b12VividSnippet}`)}</p>
             </div>`
          : `<div class="heirloom-block hb-b12 hb-missing-parent">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Batas Kejujuran (hlm. 3)' })}
               <div class="hb-headline">Tidak Dihitung — Membutuhkan Nama Ibu</div>
               <p class="hb-desc">Kitab Bintang Dua Belas mewajibkan Nama + Nama Ibu Kandung. Bagian ini tidak diterakan agar perhitungan tetap akurat.</p>
             </div>`
      }
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: hasMomCard ? 'hlm. 17, 26–27, 122' : 'hlm. 13 & 17 (Berbasis Tanggal)' })}
        <div class="hb-headline">${hasMomCard ? gl(`${tmLauh.tablet} (Sisa ${tmLauh.r}) & Tahun ${tmCal.daurYear.name}`) : gl(`Tahun Daur ${tmCal.daurYear.name} (${tmCal.hijriYear} H)`)}</div>
        <p class="hb-desc">${gl(`Tgl ${tmDay.day} ${tmCal.monthName}: ${tmDay.jafarDay}`)}${hasAnyParentCard ? ` ${gl(`Waspada Mod 9: ${tmPers.celakaText}.`)}` : ' (Lauh & Mod 9 orang tua tidak diterakan karena nama Ibu/Ayah belum tersedia.)'}</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'No. 104, 106, 116–118' })}
        <div class="hb-headline">${gl(`${bp.bintang117.name} & ${bp.nabi116.nabi}`)}</div>
        <p class="hb-desc">${gl(`Pancasuda: ${bp.pancasuda104.text} Watak inti: ${baCoreWatak}. Wuku ${bp.wuku118.name}.`)}</p>
      </div>
      ${b.manazil?.data ? `<div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: `Al-Āthār hlm. 351 ✦ ${b.manazil.data.pos.moonSiderealLon}°` })}
        <div class="hb-headline">${gl(`#${b.manazil.data.sidereal.num} ${b.manazil.data.sidereal.name}`)} (${esc(b.manazil.data.sidereal.ar)})</div>
        <p class="hb-desc">${gl(`${b.manazil.data.sidereal.star.split('(')[0].trim()} ✦ ${mzShortLuck} ✦ ${b.manazil.data.sidereal.weatherId} (${b.manazil.data.pos.illuminationPct}%).`)}</p>
      </div>` : ''}
      <div class="heirloom-block hb-astro">
        ${renderKitabBadgeFrame('astronomy', { compact: true, metaText: ab.eclipse ? ab.eclipse.shortLabel : 'IAU 13 Rasi' })}
        <div class="hb-headline">${gl(ab.sun.iau13.name)}${ab.eclipse ? ` <span class="eclipse-mini-badge">${esc(ab.eclipse.shortLabel)}</span>` : ''}</div>
        <p class="hb-desc">${gl(`Zodiak kalender umum: ${ab.sun.tropicalSign.latin}, posisi Matahari asli bergeser Δ ${ab.ayanamsaDeg}° oleh presesi Bumi.${ab.eclipse ? ` Pada tanggal ini tercatat ${ab.eclipse.labelId} (|β| = ${ab.eclipse.betaDeg}°).` : ''}`)}</p>
      </div>
    `;

    backDiagramTitle = isEnCard
      ? `108-Year Provision Cycle Chart — Neptu ${bp.nStd.total} (Higher = More Abundant)`
      : `Grafik Siklus Rezeki 108 Tahun — Neptu ${bp.nStd.total} (Makin Tinggi Makin Lapang)`;
    backDiagramSvg = renderPalSrigatiSvg(bp.palSrigati96, ct.accent, { lang });
    const baWatak9 = plainMeaningAfterDash(bp.mod9_106.text);
    const baWatak8 = plainMeaningAfterDash(bp.mod8_107.text);
    const baNamaAction = bp.nama114 ? plainMeaningAfterDash(bp.nama114.watak) : 'Nama selaras dengan langkah usaha yang tenang';
    const baPeak = [...bp.palSrigati96].sort((x, y) => y.numericScore - x.numericScore)[0];
    const baLow = [...bp.palSrigati96].sort((x, y) => x.numericScore - y.numericScore)[0];
    const tmNagaB = b.kitabB.nagaJekian.data;
    const tmPersB = b.kitabB.personalProfile.data;
    const mzBack = b.manazil?.data;
    const wukuInfoStr = bp.wuku118?.dewa
      ? `Wuku #${bp.wuku118.num} ${bp.wuku118.name} (Dewa ${bp.wuku118.dewa}, Kayu ${bp.wuku118.kayu}, Burung ${bp.wuku118.burung}; Kala di ${bp.wuku118.kala?.seat || '-'} menghadap ${bp.wuku118.kala?.facing || '-'}).`
      : `Wuku ${bp.wuku118.name}.`;
    const b12ExtraWealth = joinCompleteClauses([b12Det.wealth, b12Det.marriage, b12Det.children], 290);
    const trimWordsSafe = (str, maxLen = 290) => joinCompleteClauses([str], maxLen);
    const badDayClean = cleanPlainCardCopy(b12Sec.badDay).replace(/\.+$/, '').trim();
    const hasRealBadDay = Boolean(badDayClean && badDayClean !== '—' && badDayClean !== '-');
    const critAgesClean = cleanPlainCardCopy(b12Sec.criticalAges).replace(/^usia\s+/i, '').replace(/\.+$/, '').trim();
    const waspadaClause = hasRealBadDay
      ? `lebih hati-hati di hari ${gl(badDayClean)} dan usia ${esc(critAgesClean)}`
      : `lebih hati-hati pada rentang usia ${esc(critAgesClean)}`;
    const mzTempClean = String(mzBack?.sidereal?.temperamentId || '').replace(/\.+$/, '').trim();
    const mzMeaningClean = String(mzBack?.sidereal?.meaningId || '').replace(/\.+$/, '').trim();
    const tmYearOmenClean = String(tmCal?.yearOmen?.omen || 'Menjaga keseimbangan ikhtiar, amanah, dan musyawarah.').replace(/\.+$/, '').trim();
    backGridHtml = isEnCard
      ? `
      <div class="heirloom-block hb-ba span-full">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Enterprise, Wuku & 6-Year Rhythm (No. 65, 92, 96, 106–118)' })}
        <div class="hb-headline">Career Focus, Birth Cycle &amp; Practical Pacing</div>
        <p class="hb-desc"><strong>Peak growth years:</strong> leverage expansion windows around ages ${baPeak.ageStart}–${baPeak.ageEnd} (score ${baPeak.score}/9) and strengthen savings ahead of ages ${baLow.ageStart}–${baLow.ageEnd} (score ${baLow.score}/9). <strong>Birth Wuku:</strong> #${bp.wuku118.num} ${esc(bp.wuku118.name)} (Neptu ${bp.nStd.total}).</p>
      </div>
      ${
        hasMomCard
          ? `<div class="heirloom-block hb-b12">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: `Directions & Milestones (${esc(String(b12Sec.pages || '').replace(/^hlm\.\s*/i, 'p. '))})` })}
               <div class="hb-headline">Supportive Directions &amp; Key Milestones</div>
               <p class="hb-desc"><strong>Favorable direction:</strong> ${esc(cleanPlainCardCopy(b12Sec.directions))}. <strong>Mindful age checkpoints:</strong> ${esc(critAgesClean)} — pair key decisions with calm counsel and sincere prayer.</p>
             </div>`
          : `<div class="heirloom-block hb-b12 hb-missing-parent">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Mother’s Name Required' })}
               <div class="hb-headline">Book 1 Section Intentionally Omitted</div>
               <p class="hb-desc">Bintang Dua Belas requires the mother’s name (p. 3). Add it in the form whenever you wish to unlock this section.</p>
             </div>`
      }
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Seasonal Direction & Cycle Year (pp. 13, 63–64, 122)' })}
        <div class="hb-headline">Starting Direction &amp; Annual Character</div>
        <p class="hb-desc"><strong>Recommended starting direction:</strong> begin key steps from ${esc(tmNagaB.naga.ekor)} and avoid initiating major ventures facing ${esc(tmNagaB.naga.kepala)}. <strong>Cycle Year ${esc(tmCal.daurYear.name)}:</strong> prioritize fairness, calm patience, and consistent habits.</p>
      </div>
      ${mzBack ? `<div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: `Al-Bīrūnī pp. 351–352 ✦ Al-Tafhīm §166` })}
        <div class="hb-headline">#${mzBack.sidereal.num} ${esc(mzBack.sidereal.name)} (${esc(mzBack.sufiRef?.hr || mzBack.sidereal.star.split('(')[0].trim())})</div>
        <p class="hb-desc"><strong>Meaning &amp; guidance:</strong> ${esc(mzBack.sidereal.meaningEn)}. ${esc(mzBack.sidereal.guidanceEn)} <strong>Opposite station (Raqīb):</strong> #${mzBack.raqib?.num} ${esc(mzBack.raqib?.name || '-')}.</p>
      </div>` : ''}
      <div class="heirloom-block hb-astro">
        ${renderKitabBadgeFrame('astronomy', { compact: true, metaText: 'Real IAU Sun, Moon & Nakshatra' })}
        <div class="hb-headline">Moon in ${esc(ab.moon.iau13.name)} ✦ Nakshatra ${esc(ab.moon.nakshatra?.name || '-')}</div>
        <p class="hb-desc"><strong>Lead solar star:</strong> ${esc(ab.sun.iau13.brightStar.split('(')[0].trim())} (${esc(ab.sun.iau13.name)}). <strong>Lunar illumination:</strong> ${ab.moon.illuminationPct}% (${esc(ab.moon.phaseLabel)}). <strong>Nakshatra:</strong> ${esc(ab.moon.nakshatra?.name || '-')} Pada ${ab.moon.nakshatra?.pada || 1}.</p>
      </div>
    `
      : `
      <div class="heirloom-block hb-ba span-full">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Usaha, Wuku & Siklus (No. 65, 92, 96, 106–118)' })}
        <div class="hb-headline">Fokus Usaha, Wuku Lahir &amp; Langkah Bijak</div>
        <p class="hb-desc"><strong>Bidang cocok:</strong> ${gl(bp.wiji92.job)} <strong>Pembawaan inti:</strong> ${gl(baWatak9)}; ${gl(baWatak8.toLowerCase())}. <strong>Karakter nama:</strong> ${gl(baNamaAction)}. <strong>Puncak &amp; fase hemat:</strong> maksimalkan peluang pada usia ${baPeak.ageStart}–${baPeak.ageEnd} thn (skor ${baPeak.score}/9) dan perkuat tabungan menjelang usia ${baLow.ageStart}–${baLow.ageEnd} thn (skor ${baLow.score}/9). <strong>Rincian Wuku:</strong> ${gl(wukuInfoStr)}</p>
      </div>
      ${
        hasMomCard
          ? `<div class="heirloom-block hb-b12">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: `Arah, Rezeki & Usia Kritis (${esc(b12Sec.pages)})` })}
               <div class="hb-headline">Arah Melangkah, Rezeki &amp; Relasi</div>
               <p class="hb-desc"><strong>Saran arah:</strong> ${gl(cleanPlainCardCopy(b12Sec.directions))} <strong>Usia &amp; hari waspada:</strong> ${waspadaClause}.${b12ExtraWealth ? ` <strong>Rezeki &amp; relasi:</strong> ${gl(trimWordsSafe(b12ExtraWealth, 240))}.` : ''}</p>
             </div>`
          : `<div class="heirloom-block hb-b12 hb-missing-parent">
               ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Nama Ibu Belum Tersedia' })}
               <div class="hb-headline">Bagian Buruj Bintang Dua Belas Tidak Diterakan</div>
               <p class="hb-desc">Arah, rezeki, dan relasi Kitab A memerlukan Nama Ibu Kandung (hlm. 3). Silakan lengkapi nama ibu di formulir jika ingin melihat bagian ini.</p>
             </div>`
      }
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Arah Naga, Jekian & Daur Tahun (hlm. 13, 63–64, 122)' })}
        <div class="hb-headline">Panduan Arah Naga, Daur Tahun &amp; Titik Rawan</div>
        <p class="hb-desc"><strong>Arah melangkah:</strong> awali urusan dari ${gl(`Ekor Naga ${tmNagaB.naga.ekor}`)}, hindari menghadap ke ${gl(`Kepala Naga ${tmNagaB.naga.kepala}`)}${tmNagaB.jekian?.dir ? ` (Jekian: ${esc(tmNagaB.jekian.dir)})` : ''}. <strong>Watak Tahun ${esc(tmCal.daurYear.name)}:</strong> ${gl(tmYearOmenClean)}.${hasAnyParentCard ? ` <strong>Titik rawan Mod 9:</strong> jaga kesehatan area ${gl(tmPersB.celakaText)}.` : ''}</p>
      </div>
      ${mzBack ? `<div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: `Al-Bīrūnī hlm. 351–352 ✦ Al-Tafhīm §166` })}
        <div class="hb-headline">${gl(`#${mzBack.sidereal.num} ${mzBack.sidereal.name}`)} (${esc(mzBack.sufiRef?.hr || mzBack.sidereal.star.split('(')[0].trim())})</div>
        <p class="hb-desc"><strong>Makna &amp; panduan:</strong> ${gl(mzMeaningClean)}. ${gl(mzBack.sidereal.guidanceId)} <strong>Stasiun penyeimbang (Raqīb):</strong> #${mzBack.raqib?.num} ${gl(mzBack.raqib?.name || '-')} (${esc(mzTempClean)}).</p>
      </div>` : ''}
      <div class="heirloom-block hb-astro">
        ${renderKitabBadgeFrame('astronomy', { compact: true, metaText: 'Matahari IAU, Bulan Riil & Nakshatra' })}
        <div class="hb-headline">${gl(`Bulan ${ab.moon.iau13.name} ✦ Nakshatra ${ab.moon.nakshatra?.name || '-'}`)}</div>
        <p class="hb-desc"><strong>Bintang utama Matahari:</strong> ${gl(ab.sun.iau13.brightStar.split('(')[0].trim())} (${esc(ab.sun.iau13.name)}). <strong>Bulan lahir:</strong> ${gl(ab.moon.phaseLabel)} (${ab.moon.illuminationPct}%). <strong>Nakshatra:</strong> ${gl(`${ab.moon.nakshatra?.name || '-'} Pada ${ab.moon.nakshatra?.pada || 1} — ${ab.moon.nakshatra?.theme || '-'}`)}. ${ab.eclipse ? `<strong>Fenomena langka:</strong> ${esc(ab.eclipse.labelId)}.` : ''}</p>
      </div>
    `;
  } else if (b.intent === 'jodoh') {
    const mC = b.kitabC.marriageSuite.data;
    const jB = b.kitabB.jodohCelaka.data;
    const pA = b.kitabA.partnership.data;

    frontDiagramTitle = isEnCard ? '4-Book Proportion' : 'Proporsi 4 Kitab';
    frontDiagramSvg = renderCompatibilityDonutSvg({ ...ev.stats, lang });
    frontHighlightsHtml = `
      <div class="heirloom-block hb-b12">
        ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'hlm. 11' })}
        <div class="hb-headline">${gl(`${pA.verdict} (Sisa ${pA.remainder})`)}</div>
        <p class="hb-desc">${gl(pA.text)}</p>
      </div>
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'hlm. 62–63 & 115' })}
        <div class="hb-headline">${gl(`${jB.pair.status} — Pasangan (${jB.rm}, ${jB.rf})`)}</div>
        <p class="hb-desc">${gl(`${jB.pair.text} Kasih-benci: ${jB.kasihBenci}.`)}</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'No. 22 & 15' })}
        <div class="hb-headline">${gl(`${mC.no22.name} & ${mC.no15.meaning}`)}</div>
        <p class="hb-desc">${gl(mC.no22.desc)}</p>
      </div>
      ${b.manazilCouple ? `<div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: `Al-Bīrūnī ✦ Jarak Δ ${b.manazilCouple.sepDeg}°` })}
        <div class="hb-headline">${gl(`${b.manazilCouple.aspectId} ✦ #${b.manazilCouple.r1.sidereal.num} & #${b.manazilCouple.r2.sidereal.num}`)}</div>
        <p class="hb-desc">${gl(`${b.manazilCouple.r1.sidereal.name} (${b.manazilCouple.r1.ratingLabelId.split('(')[0].trim()}) bertemu ${b.manazilCouple.r2.sidereal.name} (${b.manazilCouple.r2.ratingLabelId.split('(')[0].trim()}). ${b.manazilCouple.noteId || 'Saling melengkapi ritme emosi & musyawarah.'}`)}</p>
      </div>` : ''}
    `;

    backDiagramTitle = 'Panduan Praktis Rumah Tangga — Terpisah 4 Kitab (Bahasa Mudah Dipahami)';
    const isJodohNegative = (txt) =>
      /\b(jelek|buruk|cerai|susah|malu|lara|pati|pegat|padu|sujanan|punggel|gonto|lebu|celaka|kurang|sakit|rugi|berat|halangan)\b/i.test(String(txt || ''));
    const jodohPosParts = [];
    const jodohWarnParts = [];
    const pushJodohFact = (label, rawText) => {
      const cleanTxt = String(rawText || '').replace(/\.+$/, '').trim();
      if (!cleanTxt) return;
      if (isJodohNegative(cleanTxt)) jodohWarnParts.push(`${label} (${gl(cleanTxt.toLowerCase())})`);
      else jodohPosParts.push(`${label} (${gl(cleanTxt.toLowerCase())})`);
    };
    pushJodohFact(`hari lahir ${esc(mC.no17.pairLabel)}`, mC.no17.meaning);
    pushJodohFact('siklus 5 rezeki', mC.no23.meaning);
    if (mC.no20?.meaning) pushJodohFact('aksara nama depan', mC.no20.meaning);
    pushJodohFact('siklus keturunan & rezeki', mC.no16.meaning);
    pushJodohFact(`Pancasuda ${esc(mC.no22.name)}`, mC.no22.desc);

    const jodohPosHtml = jodohPosParts.length
      ? `<strong>Sisi positif pasangan:</strong> ${jodohPosParts.join(', ')}. `
      : '';
    const jodohWarnHtml = jodohWarnParts.length
      ? `<strong>Catatan kehati-hatian:</strong> ${jodohWarnParts.join(', ')}. `
      : '<strong>Catatan kehati-hatian:</strong> tetap jaga keterbukaan dan hindari ego saat berbeda pendapat. ';
    backGridHtml = `
      <div class="heirloom-block hb-ba span-full">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Ringkasan 11 Rumus Nikah (No. 15–25)' })}
        <div class="hb-headline">Inti Dinamika Pasangan &amp; Hal yang Perlu Dilakukan</div>
        <p class="hb-desc">${jodohPosHtml}${jodohWarnHtml}<strong>Langkah terbaik:</strong> perkuat komunikasi terbuka, kelola keuangan keluarga bersama secara transparan, dan pilih hari akad terbaik lewat doa istikharah.</p>
      </div>
      <div class="heirloom-block hb-b12">
        ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Keserasian Nama (hlm. 11)' })}
        <div class="hb-headline">${gl(`${pA.verdict} (Sisa ${pA.remainder})`)}</div>
        <p class="hb-desc">${gl(pA.text)} <strong>Langkah bijak:</strong> jaga kehangatan rumah tangga dan saling mendukung rezeki halal.</p>
      </div>
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Jodoh & Kasih-Benci (hlm. 62–63, 115, 122)' })}
        <div class="hb-headline">${gl(`${jB.pair.status} ✦ ${jB.kasihBenci}`)}</div>
        <p class="hb-desc">${gl(jB.pair.text)} <strong>Yang perlu dilakukan:</strong> perbanyak saling mengalah saat beda pendapat dan jaga kesehatan area ${esc(jB.celakaText)}.</p>
      </div>
      ${b.manazilCouple ? `<div class="heirloom-block hb-manazil span-full">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: 'Kitab Ke-4 ✦ 28 Manāzil al-Qamar (Al-Bīrūnī hlm. 351–352)' })}
        <div class="hb-headline">${gl(`Keselarasan Stasiun Bulan Lahir: ${b.manazilCouple.aspectId} (Δ ${b.manazilCouple.sepDeg}°)`)}</div>
        <p class="hb-desc">${gl(`Bulan lahir Anda di #${b.manazilCouple.r1.sidereal.num} ${b.manazilCouple.r1.sidereal.name} (${b.manazilCouple.r1.ratingLabelId.split('(')[0].trim()}) dan pasangan di #${b.manazilCouple.r2.sidereal.num} ${b.manazilCouple.r2.sidereal.name} (${b.manazilCouple.r2.ratingLabelId.split('(')[0].trim()}). Jadikan pemahaman karakter langit ini sebagai pengingat saling menenangkan saat emosi naik.`)}</p>
      </div>` : ''}
    `;
  } else if (b.intent === 'rezeki') {
    const wijiDir = bp.wiji92.wiji.includes('Timur')
      ? ['Timur']
      : bp.wiji92.wiji.includes('Selatan')
        ? ['Selatan']
        : bp.wiji92.wiji.includes('Barat')
          ? ['Barat']
          : bp.wiji92.wiji.includes('Utara')
            ? ['Utara']
            : ['Timur', 'Selatan', 'Barat', 'Utara'];

    frontDiagramTitle = isEnCard
      ? `108-Year Provision Curve — Neptu ${bp.nStd.total}`
      : `Kurva Pal Srigati 108 Tahun — Neptu ${bp.nStd.total}`;
    frontDiagramSvg = renderPalSrigatiSvg(bp.palSrigati96, ct.accent, { lang });
    frontHighlightsHtml = `
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Usaha No. 92' })}
        <div class="hb-headline">${gl(bp.wiji92.wiji)}</div>
        <p class="hb-desc">${gl(bp.wiji92.job)}</p>
      </div>
      <div class="heirloom-block hb-b12">
        ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: esc(b12Sec.pages) })}
        <div class="hb-headline">${gl(`${burj.name} — Hari Mujur: ${b12Sec.luckyDay}`)}</div>
        <p class="hb-desc">${gl(`Arah baik: ${b12Sec.directions} Bulan baik: ${b12Sec.copticGood}.`)}</p>
      </div>
    `;

    const peaks = bp.palSrigati96
      .filter((r) => r.numericScore >= 5)
      .slice(0, 6)
      .map((r) => `Usia ${r.ageStart}–${r.ageEnd} thn (Skor ${r.score})`)
      .join(', ');

    backDiagramTitle = 'Kompas Arah Wiji Usaha & Puncak Rezeki';
    backDiagramSvg = renderCompassRoseSvg({ goodDirs: wijiDir, avoidDirs: [], centerLabel: 'WIJI 5' });
    backGridHtml = `
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Pal Srigati No. 96' })}
        <div class="hb-headline">Rentang Skor Tertinggi</div>
        <p class="hb-desc">${gl(peaks || 'Siklus stabil merata sepanjang 18 fase 6-tahunan.')}</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'No. 104 & 116' })}
        <div class="hb-headline">${esc(bp.nabi116.nabi)}</div>
        <p class="hb-desc">${gl(`${bp.pancasuda104.text} ${bp.nabi116.desc}`)}</p>
      </div>
    `;
  } else if (b.intent === 'hari-baik') {
    const dC = b.kitabC.directionsArch.data;
    const dB = b.kitabB.dailyOmens.data;
    const nB = b.kitabB.nagaJekian.data;

    frontDiagramTitle = 'Kompas 8 Arah';
    frontDiagramSvg = renderCompassRoseSvg({
      goodDirs: [dC.naga136.ekor, dC.naga136.punggung, dC.judi220.menang],
      avoidDirs: [dC.naga136.kepala, nB.naga.kepala],
      centerLabel: 'NAGA',
    });
    frontHighlightsHtml = `
      <div class="heirloom-block hb-b12">
        ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: esc(b.city.name) })}
        <div class="hb-headline">Terbit ${b.astroTarget.data.localSolar.sunrise} — Terbenam ${b.astroTarget.data.localSolar.sunset}</div>
        <p class="hb-desc">${gl(`${b.kitabA.saah.summary}.`)}</p>
      </div>
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Hari Lunar & Naga' })}
        <div class="hb-headline">${gl(dB.jafarDay)}</div>
        <p class="hb-desc">${gl(`Mulai dari Ekor Naga ${nB.naga.ekor}, hindari Kepala Naga ${nB.naga.kepala}. Jekian: ${nB.jekian.dir}.`)}</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Rumah & Arah' })}
        <div class="hb-headline">${gl(`Pindah: ${dC.pindah151.text.split(' (')[0]} ✦ Bangun: ${dC.rumah176.text.split(' (')[0]}`)}</div>
        <p class="hb-desc">${gl(`Arah mendukung (No. 220): ${dC.judi220.menang}. Rijalolah: ${dC.rijal140.text}.`)}</p>
      </div>
    `;

    backDiagramTitle = `Busur 12 Jam Siang Sa'ah Planet (${esc(b.city.name)})`;
    backDiagramSvg = renderSolarArcSvg(
      b.kitabA.saah.data.dayHours,
      b.astroTarget.data.localSolar.daySlots,
      b.astroTarget.data.localSolar.sunrise,
      b.astroTarget.data.localSolar.sunset
    );
    backGridHtml = `
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Ketika Lima' })}
        <div class="hb-headline">${gl('5 Waktu Ketika Lima (Siang)')}</div>
        <p class="hb-desc">${gl(dB.ketikaSlots.map((k) => `${k.slot}: ${k.key} (${k.status})`).join(' ✦ '))}</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Saat Agung No. 147' })}
        <div class="hb-headline">Hari ${esc(b.targetCal.javanese.weekdayId)}</div>
        <p class="hb-desc">${gl(dC.saatAgung147.map((s) => `${s.name} ${s.range}`).join(' ✦ '))}</p>
      </div>
    `;
  } else if (b.intent === 'tanya-cepat') {
    frontDiagramTitle = 'Matriks 21×21 & Fal';
    frontDiagramSvg = renderOracleMatrixSvg({
      q: b.nujum.data.q,
      l: b.nujum.data.l,
      bagian: b.nujum.data.bagian,
      falBits: state.form.falBits,
      accent: ct.accent,
    });
    frontHighlightsHtml = `
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Kitab al-Fal' })}
        <div class="hb-headline">${gl(`#${b.fal.entry.num} ${b.fal.entry.name} — ${b.fal.entry.status}`)}</div>
        <p class="hb-desc">${gl(b.fal.entry.omen)}</p>
      </div>
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Ilmu Nujum No. 337' })}
        <div class="hb-headline">Bagian ${b.nujum.data.bagian}, Huruf ${b.nujum.data.letter}</div>
        <p class="hb-desc">${gl(b.nujum.data.answerText)}</p>
      </div>
    `;

    backDiagramTitle = 'Rincian Pertanyaan & Catatan Kejujuran Naskah';
    backGridHtml = `
      <div class="heirloom-block hb-ba span-full">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Ilmu Nujum 21×21' })}
        <div class="hb-headline">${gl(b.nujum.data.questionText)}</div>
        <p class="hb-desc">${gl(`Titik temu 441 sel Ilmu Nujum: Soal #${b.nujum.data.q} × Huruf ${b.nujum.data.letter} → Bagian ${b.nujum.data.bagian}.`)}</p>
      </div>
      <div class="heirloom-block hb-tm span-full">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Catatan Syaikh Ahmad al-Fatani hlm. 32' })}
        <div class="hb-headline">Utamakan Istikharah &amp; Musyawarah</div>
        <p class="hb-desc">${gl('Penyunting asli kitab sendiri mengingatkan agar Fal Rasul tidak dijadikan keyakinan pasti—jadikan sekadar wawasan budaya.')}</p>
      </div>
    `;
  } else if (b.intent === 'nama-anak' && b.babyAdvisor) {
    const ch = b.babyAdvisor.checked;
    frontDiagramTitle = 'Harmoni 4 Kitab';
    frontDiagramSvg = renderHarmonicRadarSvg(
      [
        { label: 'No. 65 (÷5)', score: ch.isNo65Cocok ? 95 : 58 },
        { label: 'Bintang 12', score: ch.parentElementHarmony.includes('Sangat') ? 94 : 80 },
        { label: 'Tajul Muluk', score: ch.isTmHayat ? 92 : 54 },
        { label: 'Skor Total', score: ch.score },
      ],
      ct.accent
    );
    frontHighlightsHtml = `
      <div class="heirloom-block hb-ba">
        ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Nama Anak No. 65 & 114' })}
        <div class="hb-headline">${ch.isNo65Cocok ? 'Cocok Sempurna (Habis Dibagi 5)' : `Bersisa ${ch.baProfile.data.nama65.rem} (No. 65)`}</div>
        <p class="hb-desc">${gl(`Weton ${ch.cal.javanese.wetonLabel} + Aksara Nglegena [${ch.childAksara.join(', ')}]. ${ch.baProfile.data.nama114 ? ch.baProfile.data.nama114.watak : ''}`)}</p>
      </div>
      <div class="heirloom-block hb-b12">
        ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Buruj Anak + Ibu' })}
        <div class="hb-headline">${gl(`${ch.b12Child.data.burj.name} (${ch.b12Child.data.burj.latin}) — Unsur ${ch.b12Child.data.burj.element}`)}</div>
        <p class="hb-desc">${gl(`${ch.parentElementHarmony}. Ejaan Jawi: ${ch.dualChild.jawi.script}.`)}</p>
      </div>
      <div class="heirloom-block hb-tm">
        ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Lauh & Arab 28 Huruf' })}
        <div class="hb-headline">${gl(`${ch.tmLauh.data.tablet} (Sisa ${ch.tmLauh.data.r})`)}</div>
        <p class="hb-desc">${gl(`Arab 28 huruf: ${ch.dualChild.tajul.script}. Titik waspada Mod 9: ${ch.tmPers.data.celakaText}.`)}</p>
      </div>
    `;
    backDiagramTitle = `Makna & Rincian 4 Kitab untuk Nama "${ch.childName}"`;
    backGridHtml = `
      <div class="heirloom-block hb-ba span-full">${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Arti & Doa Nama' })}<div class="hb-headline">${esc(ch.childName)}</div><p class="hb-desc">${gl(`${ch.meaning} — Nama adalah doa terbaik orang tua bagi buah hati.`)}</p></div>
      <div class="heirloom-block hb-b12">${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Hari Baik Anak' })}<div class="hb-headline">${esc(ch.b12Child.data.section.luckyDay)}</div><p class="hb-desc">${gl(`Arah tradisi: ${ch.b12Child.data.section.directions}`)}</p></div>
      <div class="heirloom-block hb-ba">${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'Wuku & Pancasuda' })}<div class="hb-headline">${gl(`Wuku ${ch.baProfile.data.wuku118.name}`)}</div><p class="hb-desc">${gl(ch.baProfile.data.pancasuda104.text)}</p></div>
    `;
  } else if (b.intent === 'manazil-bulan' && b.manazil?.data) {
    const mz = b.manazil.data;
    const isEnCard = getLang() === 'en';
    frontDiagramTitle = isEnCard ? '28 Lunar Mansions Astrolabe' : 'Cakram 28 Manāzil al-Qamar';
    frontDiagramSvg = renderManazilWheelSvg(mz, { lang: getLang(), size: 236 });
    frontHighlightsHtml = `
      <div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: isEnCard ? `Sidereal ${mz.pos.moonSiderealLon}°` : `Bulan Riil ${mz.pos.moonSiderealLon}°` })}
        <div class="hb-headline">${gl(`#${mz.sidereal.num} ${mz.sidereal.name}`)} (${esc(mz.sidereal.ar)})</div>
        <p class="hb-desc">${gl(`${mz.sidereal.star} ✦ ${isEnCard ? mz.ratingLabelEn : mz.ratingLabelId} ✦ ${isEnCard ? mz.pos.phaseEn : mz.pos.phaseId} (${mz.pos.illuminationPct}%).`)}</p>
      </div>
      <div class="heirloom-block hb-manazil">
        ${renderKitabBadgeFrame('manazil', { compact: true, metaText: isEnCard ? `${mz.sidereal.weatherEn} ✦ Nau’ ${mz.sidereal.nauDaysMost}d` : `${mz.sidereal.weatherId} ✦ Nau’ ${mz.sidereal.nauDaysMost} hr` })}
        <div class="hb-headline">${gl(isEnCard ? mz.sidereal.meaningEn : mz.sidereal.meaningId)}</div>
        <p class="hb-desc">${gl(isEnCard ? mz.sidereal.guidanceEn : mz.sidereal.guidanceId)}</p>
      </div>
    `;
    backDiagramTitle = isEnCard
      ? 'Real Sidereal Moon vs Classical Tropical & Al-Bīrūnī Table p. 351–352'
      : 'Komparasi Manāzil Riil vs Tropis & Tabel Induk Al-Bīrūnī (hlm. 351–352)';
    backGridHtml = `
      <div class="heirloom-block hb-manazil">${renderKitabBadgeFrame('manazil', { compact: true, metaText: 'Bintang Tetap (Al-Bīrūnī)' })}<div class="hb-headline">${gl(`#${mz.sidereal.num} ${mz.sidereal.name}`)} (${mz.sidereal.starCount} ${isEnCard ? 'stars' : 'bintang'})</div><p class="hb-desc">${gl(isEnCard ? mz.sidereal.temperamentEn : mz.sidereal.temperamentId)}</p></div>
      <div class="heirloom-block hb-astro">${renderKitabBadgeFrame('astronomy', { compact: true, metaText: `Presesi Δ ${mz.pos.ayanamsaDeg}°` })}<div class="hb-headline">${gl(`${isEnCard ? 'Tropical' : 'Tropis'}: #${mz.tropical.num} ${mz.tropical.name}`)}</div><p class="hb-desc">${gl(mz.shifted ? (isEnCard ? 'Axial precession shifted the calendar mansion relative to the real fixed stars.' : 'Presesi poros Bumi menggeser hitungan kalender Tropis dari gugus bintang tetap riil.') : (isEnCard ? 'Sidereal and tropical positions align in this sector.' : 'Posisi bintang tetap Sidereal dan Tropis selaras pada sektor ini.'))}</p></div>
      <div class="heirloom-block hb-manazil span-full">${renderKitabBadgeFrame('manazil', { compact: true, metaText: 'Al-Āthār al-Bāqiyah (1000 M) hlm. 343–353' })}<div class="hb-headline">${gl(`Anwā’ & ${isEnCard ? 'Astronomers vs Classical Arabs' : 'Pandangan Falak vs Arab Klasik'}`)}</div><p class="hb-desc">${gl(isEnCard ? mz.sidereal.anwaEn : mz.sidereal.anwaId)}</p></div>
    `;
  } else {
    frontDiagramTitle = 'Peta Presesi Langit';
    frontDiagramSvg = renderAstrolabeSkySvg(b.astroBirth);
    frontHighlightsHtml = `
      <div class="heirloom-block hb-astro">
        ${renderKitabBadgeFrame('astronomy', { compact: true, metaText: 'IAU 13 Rasi' })}
        <div class="hb-headline">${gl(ab.sun.iau13.name)}</div>
        <p class="hb-desc">${gl(`Rentang riil Matahari: ${ab.sun.iau13.approxDates} (${ab.sun.iau13.days}). Presesi: Δ ${ab.ayanamsaDeg}°.`)}</p>
      </div>
      <div class="heirloom-block hb-astro">
        ${renderKitabBadgeFrame('astronomy', { compact: true, metaText: 'Tropis vs Sidereal' })}
        <div class="hb-headline">${gl(`Tropis: ${ab.sun.tropicalSign.latin} → Sidereal: ${ab.sun.siderealSign.latin}`)}</div>
        <p class="hb-desc">${gl('Goyangan poros Bumi (Presesi ~25.772 tahun) menggeser rasi latar Matahari hampir 1 rasi penuh sejak zaman kuno.')}</p>
      </div>
    `;

    backDiagramTitle = 'Komparasi 5 Lensa: Mengapa 2 Kitab Nusantara Kebal Presesi?';
    backGridHtml = `
      <div class="heirloom-block hb-b12">${renderKitabBadgeFrame('bintang12', { compact: true, metaText: '1. Kebal Presesi' })}<div class="hb-headline">${gl(`${burj.name} (${burj.latin})`)}</div><p class="hb-desc">${gl('KEBAL presesi tanggal karena dihitung dari nilai huruf Jawi Nama + Nama Ibu.')}</p></div>
      <div class="heirloom-block hb-ba">${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: '2. No. 117 Kebal Presesi' })}<div class="hb-headline">${esc(bp.bintang117.name)}</div><p class="hb-desc">${gl(`KEBAL presesi tanggal karena dipetakan dari Neptu Weton (${bp.nStd.total}).`)}</p></div>
      <div class="heirloom-block hb-astro span-full">${renderKitabBadgeFrame('astronomy', { compact: true, metaText: '3. Transit Bulan Riil' })}<div class="hb-headline">${gl(`Bulan di ${ab.moon.iau13.name} (${ab.moon.phaseLabel}, ${ab.moon.illuminationPct}%)`)}</div><p class="hb-desc">${gl(`Posisi Bulan astronomis nyata (Nakshatra ${ab.moon.nakshatra?.name || '-'}) sebagai pembanding ilmiah.`)}</p></div>
    `;
  }

  const isFront = state.cardSide === 'front';
  const fullWidthFrontChart = b.intent === 'rezeki';
  const cardSerial = b.cardSerial || `AN-${deterministicHash(`${b.displayName}|${b.birthCal.gregorian.isoDate}|${b.intent}`).slice(6, 12).toUpperCase()}`;
  const atelierVar = b.atelierVariant || resolveCardAtelierVariant({ serialCode: cardSerial, category: b.intent, month: ct.monthIndex || 1, spectrumLevel: ev.level, gender: b.gender });
  const atelierFrameSvg = renderAtelierFrameOverlaySvg(atelierVar, ct.accent, ct.border);
  const barcodeHtml = renderPortableBarcodeSvg(cardSerial, {
    darkSurface: true,
    compact: true,
    editionText: `#${String(atelierVar.variantNumber).padStart(5, '0')}`,
  });
  const personalCrestHtml = renderPersonalCardCrest({
    intent: b.intent,
    element: burj.element,
    burjNum: burj.num,
    burjName: burj.name,
    pasaran: b.activeCal?.javanese?.pasaran || b.birthCal?.javanese?.pasaran || '',
    serial: cardSerial,
    accent: ct.accent,
  });

  // Rich Left-Column Direct Key Facts From the 4 Isolated Kitabs (Zero preachy summary — pure verbatim essentials!)
  const hasMomLayout = Boolean(String(b.form?.mother || b.motherDisplay || '').trim());
  const hasDadLayout = Boolean(String(b.form?.father || b.fatherDisplay || '').trim());
  const hasAnyParentLayout = hasMomLayout || hasDadLayout;
  const tmNagaL = b.kitabB?.nagaJekian?.data;
  const tmDayL = b.kitabB?.dailyOmens?.data;
  const tmPersL = b.kitabB?.personalProfile?.data;
  const b12DetL = b12.details || {};
  const cleanLuckyDayL = hasMomLayout ? cleanPlainCardCopy(b12Sec.luckyDay).split('.')[0].trim() : `${b.birthCal.javanese.weekdayId}`;
  const cleanBadDayL = hasMomLayout ? cleanPlainCardCopy(b12Sec.badDay).split('.')[0].trim() : '—';
  const cleanWijiShort = bp.wiji92.wiji.split('(')[0].trim();
  const b12PantangShort = hasMomLayout
    ? (b12DetL.enemies || b12DetL.clothing || `Hari waspada ${cleanBadDayL}`).split('.')[0].trim()
    : 'Membutuhkan Nama Ibu Kandung untuk membaca pantangan & musuh Bintang Dua Belas (hlm. 3)';
  const tmNoteShort = hasAnyParentLayout && tmPersL?.celakaText
    ? `Titik rawan Mod 9: ${tmPersL.celakaText}${tmDayL?.jafarDay ? ` ✦ Tgl lahir: ${tmDayL.jafarDay.split('.')[0].trim()}` : ''}.`
    : (tmDayL?.jafarDay ? `Tgl lahir (hlm. 17): ${tmDayL.jafarDay.split('.')[0].trim()}.` : 'Lihat rincian kalender Tajul Muluk di sisi belakang.');
  const baNabiShort = bp.nabi116?.desc
    ? `${bp.nabi116.nabi}: ${bp.nabi116.desc.split('.').slice(0, 2).join('.').trim()}.`
    : `Wuku ${bp.wuku118.name} ✦ ${bp.pancasuda104?.div7?.name || '-'}.`;
  const mzShortFact = b.manazil?.data
    ? `#${b.manazil.data.sidereal.num} ${b.manazil.data.sidereal.name} — ${b.manazil.data.ratingLabelId} (${b.manazil.data.sidereal.weatherId}, Nau’ ${b.manazil.data.sidereal.nauDaysMost} hr).`
    : '';
  const tmLauhL = b.kitabB?.lauh?.data;
  const stL = ev.stats || {};
  const mzDataL = b.manazil?.data;
  const leftCompanionHtml = b.intent === 'profil'
    ? `<div class="card-left-companions">
        <div class="card-visual-mini cvm-teal">
          <div class="lmc-k">${hasMomLayout ? '✦ UNSUR &amp; KOMPAS ARAH MUJUR' : '✦ KOMPAS ARAH WIJI &amp; NAGA LAHIR'}</div>
          <div class="cvm-svg-wrap">
            ${renderElementalCompassMiniSvg({
              element: hasMomLayout ? burj.element : 'Weton',
              luckyDir: bp.wiji92.wiji,
              nagaEkor: tmNagaL?.naga?.ekor || 'Timur',
              nagaKepala: tmNagaL?.naga?.kepala || 'Barat',
              accent: ct.accent,
            })}
          </div>
          <div class="lmc-note">${gl(`${hasMomLayout ? `Hari ${cleanLuckyDayL} ✦ ` : ''}${cleanWijiShort}${tmNagaL ? ` ✦ Ekor Naga ${tmNagaL.naga.ekor}` : ''}`)}</div>
        </div>
        <div class="card-visual-mini cvm-indigo">
          <div class="lmc-k">✦ CAKRAM MANĀZIL &amp; BULAN</div>
          <div class="cvm-svg-wrap">
            ${renderMiniManazilPhaseSvg({
              moonIllumPct: mzDataL?.pos?.illuminationPct ?? ab.moon.illuminationPct,
              manazilNum: mzDataL?.sidereal?.num ?? 1,
              raqibNum: mzDataL?.raqib?.num ?? 15,
              rating: mzDataL?.sidereal?.rating ?? 'mumtazij',
              accent: '#818cf8',
            })}
          </div>
          <div class="lmc-note">${gl(mzDataL ? `#${mzDataL.sidereal.num} ${mzDataL.sidereal.name} ✦ Raqīb #${mzDataL.raqib?.num || '-'}` : `${ab.moon.phaseLabel}`)}</div>
        </div>
        <div class="card-visual-mini cvm-amber">
          <div class="lmc-k">✦ RITME 7 HARI &amp; METERAN SIKLUS</div>
          <div class="cvm-svg-wrap">
            ${renderWeeklyRhythmAndMetersSvg({
              luckyDay: hasMomLayout ? cleanLuckyDayL : '',
              badDay: hasMomLayout ? cleanBadDayL : '',
              wukuNum: bp.wuku118.num || 1,
              wukuName: bp.wuku118.name,
              isHayat: hasMomLayout ? Boolean(tmLauhL?.isHayat) : null,
              namaScore: stL.namaScore || 75,
              rakamScore: stL.rakamScore || 68,
              accent: ct.accent,
            })}
          </div>
          <div class="lmc-note">${gl(hasMomLayout ? `Baik: ${cleanLuckyDayL} ✦ Waspada: ${cleanBadDayL}` : `Wuku #${bp.wuku118.num} ${bp.wuku118.name} ✦ Neptu ${bp.nStd.total}`)}</div>
        </div>
      </div>`
    : b.intent === 'jodoh'
      ? `<div class="card-left-companions">
          <div class="left-mini-card lmc-mujur">
            <div class="lmc-k">✦ RINGKAS 4 KITAB</div>
            <div class="lmc-v">${ev.stats.good || 0} Baik ✦ ${ev.stats.warn || 0} Waspada</div>
            <div class="lmc-note">Utamakan musyawarah, komunikasi lembut, dan doa keluarga.</div>
          </div>
          ${b.manazilCouple ? `<div class="left-mini-card lmc-manazil">
            <div class="lmc-k">✦ SUDUT BULAN LAHIR</div>
            <div class="lmc-v">${gl(`${b.manazilCouple.aspectId} (Δ ${b.manazilCouple.sepDeg}°)`)}</div>
            <div class="lmc-note">${gl(`#${b.manazilCouple.r1.sidereal.num} ${b.manazilCouple.r1.sidereal.name} ✦ #${b.manazilCouple.r2.sidereal.num} ${b.manazilCouple.r2.sidereal.name}`)}</div>
          </div>` : ''}
        </div>`
      : '';

  // Full-Width 2×2 Notes Section BELOW Split (With Clear Ornamental Divider — Zero Empty Right-Hand Void!)
  const fullWidthNotesBandHtml = b.intent === 'profil'
    ? `<section class="card-notes-band" aria-label="Catatan Penting 4 Kitab">
        <div class="card-notes-divider">
          <span class="cnd-line"></span>
          <span class="cnd-pill">✦ CATATAN PENTING DARI 4 KITAB</span>
          <span class="cnd-line"></span>
        </div>
        <div class="card-notes-grid-2x2">
          <div class="lsc-row lsc-fact is-b12">
            <strong>Kitab A (Bintang 12 ✦ Pantangan &amp; Musuh)</strong>
            ${gl(`${b12PantangShort}. Hari waspada: ${cleanBadDayL}.`)}
          </div>
          <div class="lsc-row lsc-fact is-tm">
            <strong>Kitab B (Tajul Muluk ✦ Hlm. 17 &amp; 122)</strong>
            ${gl(tmNoteShort)}
          </div>
          <div class="lsc-row lsc-fact is-ba">
            <strong>Kitab C (Betaljemur ✦ No. 116 &amp; Wuku)</strong>
            ${gl(`${baNabiShort} Wuku ${bp.wuku118.name}.`)}
          </div>
          ${mzShortFact ? `<div class="lsc-row lsc-fact is-mz">
            <strong>Kitab D (Manāzil Al-Bīrūnī ✦ Hlm. 351)</strong>
            ${gl(mzShortFact)}
          </div>` : ''}
        </div>
      </section>`
    : '';

  // Full-Width 2×2 Companion Band on BACK CARD too (balances back card length & depth with the rich front card!)
  const b12HealthShort = hasMomLayout
    ? (b12DetL.health || 'Jaga pola istirahat dan kesehatan saat perubahan musim').split('.')[0].trim()
    : 'Jaga kesehatan, pola istirahat, dan keseimbangan lahir batin sepanjang siklus tahun';
  const b12ClothingShort = hasMomLayout
    ? (b12DetL.clothing || `Utamakan warna serasi unsur ${burj.element}`).split('.')[0].trim()
    : '';
  const backNotesBandHtml = b.intent === 'profil'
    ? `<section class="card-notes-band card-back-notes-band" aria-label="Kewaspadaan Kritis, Busana, Kesehatan dan Amalan">
        <div class="card-notes-divider">
          <span class="cnd-line"></span>
          <span class="cnd-pill">✦ KEWASPADAAN KRITIS, BUSANA, KESEHATAN &amp; AMALAN</span>
          <span class="cnd-line"></span>
        </div>
        <div class="card-notes-grid-2x2">
          <div class="lsc-row lsc-fact is-b12">
            <strong>Bahaya &amp; Pantangan Kritis (Pengingat Utama)</strong>
            ${gl(hasMomLayout ? `${b12PantangShort}. Hari waspada: ${cleanBadDayL}.` : 'Pantangan musuh Kitab Bintang 12 tidak diterakan karena membutuhkan Nama Ibu Kandung (hlm. 3).')}
          </div>
          <div class="lsc-row lsc-fact is-tm">
            <strong>Busana, Cincin &amp; Etika Tidur (Kitab A)</strong>
            ${gl(hasMomLayout ? `${b12ClothingShort || `Utamakan warna serasi unsur ${burj.element}`}. ${cleanPlainCardCopy(b12Sec.ring || '').split('.')[0].trim()}.` : `Perkuat ketenangan langkah bersama unsur Weton ${bp.wetonLabel} & arah usaha ${cleanWijiShort}.`)}
          </div>
          <div class="lsc-row lsc-fact is-ba">
            <strong>Kesehatan &amp; Obat Tradisi (Kitab A &amp; B)</strong>
            ${gl(`${b12HealthShort}.${hasAnyParentLayout ? ` Titik rawan Mod 9: ${tmPersL?.celakaText || '-'}.` : ''}`)}
          </div>
          <div class="lsc-row lsc-fact is-mz">
            <strong>Amalan &amp; Doa Pembuka Kebaikan</strong>
            ${gl(`Awali urusan besar dengan shalat Istikharah, bacaan Ayat Kursi utuh pagi–petang, sedekah rutin, serta tawakal kepada Tuhan Yang Maha Esa.`)}
          </div>
        </div>
      </section>`
    : `<section class="card-notes-band card-back-notes-band" aria-label="Langkah Praktis dan Doa">
        <div class="card-notes-divider">
          <span class="cnd-line"></span>
          <span class="cnd-pill">✦ PANDUAN IKHTIAR &amp; PENGINGAT BIJAK</span>
          <span class="cnd-line"></span>
        </div>
        <div class="card-notes-grid-2x2">
          <div class="lsc-row lsc-fact is-b12">
            <strong>Hari Baik &amp; Arah Mendukung</strong>
            ${gl(`Hari mujur: ${cleanLuckyDayL} ✦ ${cleanWijiShort}${tmNagaL ? ` ✦ Mulai dari Ekor Naga ${tmNagaL.naga.ekor}` : ''}.`)}
          </div>
          <div class="lsc-row lsc-fact is-mz">
            <strong>Langkah Utama &amp; Tawakal</strong>
            ${gl('Jadikan hitungan 4 kitab sebagai wawasan budaya & pengingat kehati-hatian; utamakan musyawarah, akal sehat, doa, dan sedekah.')}
          </div>
        </div>
      </section>`;

  const cardPatCls = `card-pat-${ct.patternId || 'diamond'}`;

  const kickerParts = [
    'ASTRA NASKAH',
    esc(locIntent.name || intentMeta.name).replace(/(\([^)]+\))/g, '<span class="nowrap-paren">$1</span>'),
    `${esc(ct.monthName)} <span class="nowrap-paren">(${esc(atelierVar.frame.name)})</span>`,
  ];

  const editionDisp = isEnCard
    ? String(atelierVar.editionLabel || '').replace(/^Edisi\s*/i, 'Edition ')
    : atelierVar.editionLabel;

  const accInfo = getFigureAccuracyBadge(b.form);
  const accLangEn = isEnCard;
  const posterAccBadgeHtml = ['profil', 'rezeki'].includes(b.intent)
    ? `<span class="acc-badge ${accInfo.cls}" title="${esc(accLangEn ? accInfo.tipEn : accInfo.tipId)}">${renderAccuracyEmblemSvg(accInfo.code)}<span>${esc(accLangEn ? accInfo.shortEn : accInfo.shortId)}</span></span>${b.form?.approxDate ? `<span class="acc-badge acc-basic" title="${isEnCard ? 'Historical approximate Gregorian date; Book 1 & 2 name math remains exact.' : 'Tanggal kalender Masehi bersifat perkiraan sejarah; perhitungan huruf Kitab A & B murni akurat dari nama.'}">${isEnCard ? 'Hist. Date' : 'Tgl Tradisi'}</span>` : ''}`
    : '';

  return `
    <article class="card-face card-front-face ${cardPatCls} ${isFront ? 'flip-pop' : 'face-hidden-screen'}" style="${styleVars}">
      ${atelierFrameSvg}

      <div class="card-front-banner">
        <div class="card-banner-photo" style="background-image:url('${ct.bgFile}')" aria-hidden="true"></div>
        <div class="card-banner-inner">
          <div class="card-banner-left">
            <div class="card-brand-line">
              ${renderCuteTopicIcon(b.intent, 'cute-sm')}
              <div>
                <div class="card-kicker-text">${joinSep(kickerParts)}</div>
                <div class="card-side-label">${isEnCard ? 'Front Side' : 'Sisi Depan'} — ${esc(editionDisp)}${b.cardVariant && b.cardVariant.index > 0 ? ` ✦ ${esc(b.cardVariant.label)} <span class="nowrap-paren">(${b.cardVariant.probabilityPct}%)</span>` : ''}</div>
              </div>
            </div>

            <div class="card-top-row">
              <h2 class="card-subject-name">${esc(cardHeadline)}</h2>
              <div class="spectrum-pill" title="${isEnCard ? '5-tier spectrum: Red → Orange → Yellow → Green → Blue' : 'Skala 5 tingkat: Merah → Jingga → Kuning → Hijau → Biru'}">
                ${renderSpectrumBarSvg(ev.level, tierLabel)}
                <span>${esc(tierLabel)} (${ev.score}%)</span>
              </div>
            </div>

            <div class="card-identity-strip">
              ${idChips.map((c) => `<span class="id-chip">${c}</span>`).join('')}
              ${posterAccBadgeHtml}
            </div>
          </div>

          ${personalCrestHtml}
        </div>
      </div>

      <div class="card-body">
        ${
          fullWidthFrontChart
            ? `<div class="card-diagram-box">
                 <div class="diagram-label">${esc(frontDiagramTitle)}</div>
                 ${frontDiagramSvg}
               </div>
               <div class="card-highlights-grid">${frontHighlightsHtml}</div>`
            : `<div class="card-feature-split">
                 <div class="card-left-stack">
                   <div class="card-diagram-box">
                     <div class="diagram-label">${esc(frontDiagramTitle)}</div>
                     ${frontDiagramSvg}
                   </div>
                   ${leftCompanionHtml}
                 </div>
                 <div class="card-highlights-col">${frontHighlightsHtml}</div>
               </div>`
        }

        ${fullWidthNotesBandHtml}

        <div class="card-footer-seal">
          <span class="seal-row"><span class="icon-lead" style="color:${ct.accent}">${uiIcon('shield', 13)}</span><span class="icon-text-col">${isEnCard ? '4 Classical Books Archive — destiny belongs solely to God Almighty.' : 'Khasanah 4 Kitab Klasik — takdir milik Tuhan Yang Maha Esa.'}</span></span>
          <span class="font-mono">${isEnCard ? 'Page 1/2' : 'Hal. 1/2'} ✦ ${esc(cardSerial)}</span>
        </div>
      </div>
    </article>

    <article class="card-face card-back-face ${cardPatCls} ${!isFront ? 'flip-pop' : 'face-hidden-screen'}" style="${styleVars}">
      <div class="card-back-art-layer" style="background-image:url('${ct.backBgFile}')" aria-hidden="true"></div>
      <div class="card-back-scrim"></div>
      ${atelierFrameSvg}

      <div class="card-back-header">
        <div>
          <div class="card-kicker-text">${joinSep([isEnCard ? 'BACK SIDE' : 'SISI BELAKANG KARTU', esc(cardHeadline), esc(editionDisp)])}</div>
          <h3 class="card-back-title">${esc(backDiagramTitle)}</h3>
        </div>
        <div class="spectrum-pill">
          ${renderSpectrumBarSvg(ev.level, tierLabel)}
          <span>${esc(tierLabel)}</span>
        </div>
      </div>

      <div class="card-body">
        ${backDiagramSvg ? `<div class="card-diagram-box">${backDiagramSvg}</div>` : ''}
        <div class="card-highlights-grid">${backGridHtml}</div>
        ${backNotesBandHtml}
        <div class="card-footer-seal" style="align-items:flex-end">
          <span class="seal-row"><span class="icon-lead" style="color:${ct.accent}">${uiIcon('shield', 13)}</span><span class="icon-text-col">${isEnCard ? 'Prioritize prayer, reason, and sincere effort.' : 'Utamakan doa, akal sehat, dan ikhtiar terbaik.'}</span></span>
          <div class="card-barcode-stack" title="${isEnCard ? 'Original Astra Naskah Barcode — Verify authenticity via Check Barcode' : 'Barcode Orisinil Astra Naskah — Lacak keaslian lewat tombol Cek Barcode'}">
            <span class="barcode-micro-cap">${isEnCard ? 'ORIGINAL ASTRA NASKAH' : 'ORISINIL ASTRA NASKAH'}</span>
            <span class="card-barcode-wrap">${barcodeHtml}</span>
          </div>
        </div>
      </div>
    </article>
  `;
}

// ============================================================
// RENDER ISOLATED CLICKABLE INSIGHT BREAKDOWN (EASY TO READ!)
// ============================================================
function renderAcehPrajaHeritageCard(name1, name2 = '') {
  const isCouple = Boolean(String(name2 || '').trim());
  const isEn = getLang() === 'en';
  const archiveDrawer = `<details class="b13-sources-drawer" style="margin-top:8px">
    <summary><span>${isEn ? 'Explore Archive of 13 Acehnese Praja (9 Verified Letters + Manuscript Trail)' : 'Lihat Arsip 13 Praja Aceh (9 Huruf Hijaiyah Terverifikasi + Jejak Manuskrip Kuno)'}</span><span>${isEn ? 'Open ▾' : 'Buka ▾'}</span></summary>
    <div class="aceh-praja-archive-grid">
      ${ACEH_PRAJA_ARCHIVE.map(
        (p) => `<div class="aceh-praja-chip ${p.status === 'DOCUMENTED' ? 'is-documented' : 'is-gap'}">
          <div class="praja-chip-title">${p.emoji} <strong>${esc(p.acehName)}</strong></div>
          <div class="praja-chip-sub">${esc(p.indoName)} ✦ ${p.status === 'DOCUMENTED' ? `Huruf <strong>${esc(p.hijaiyah)}</strong>` : '<strong>Celah Naskah</strong>'}</div>
          ${p.status === 'DOCUMENTED' && p.documentedEndings.length ? `<div class="praja-chip-endings">${p.documentedEndings.map((e) => `-${e}`).join(', ')}</div>` : p.status !== 'DOCUMENTED' ? `<div class="praja-chip-endings">Menunggu verifikasi manuskrip dayah</div>` : ''}
        </div>`
      ).join('')}
    </div>
    <div class="praja-manuscript-trail">
      <strong style="font-size:0.77rem;color:var(--amber)">✦ Jejak Manuskrip Kuno &amp; Lembaga Penyimpan Naskah Aceh</strong>
      ${ACEH_MANUSCRIPT_TRAIL.map(
        (m) => `<div class="praja-trail-item"><strong>${esc(m.source)}</strong> (${esc(m.custodian)}): ${esc(m.detail)}</div>`
      ).join('')}
    </div>
  </details>`;

  if (isCouple) {
    const ev = evaluateAcehPrajaCouple(name1, name2);
    const anyMatched = ev.p1.matched || ev.p2.matched;
    const bgId1 = ev.p1.matched ? ev.p1.praja.id : (ev.p2.matched ? ev.p2.praja.id : '');
    const bgId2 = ev.p1.matched && ev.p2.matched ? ev.p2.praja.id : '';
    if (!anyMatched && !ev.mod5) {
      return `<article class="result-card glass card-full aceh-praja-card is-unmatched-compact">
        <div class="praja-gentle-row">
          <div>
            <div class="kitab-source-ribbon">WARISAN LISAN ACEH ✦ PRAJA (KHUSUS WEB, TIDAK MASUK PDF/PNG)</div>
            <p class="praja-gentle-note">${isEn ? 'The name endings for this couple are not yet recorded among the 9 verified Acehnese Praja letters—preserved honestly without guesswork.' : 'Akhiran nama pasangan ini belum tercatat dalam 9 huruf Praja Aceh yang terverifikasi publik—kami menjaga keaslian warisan Aceh tanpa mengarang.'}</p>
          </div>
        </div>
        ${archiveDrawer}
      </article>`;
    }
    return `<article class="result-card glass card-full aceh-praja-card ${anyMatched ? 'is-matched' : 'is-unmatched-compact'}">
      ${bgId1 ? renderAcehPrajaBgSvg(bgId1, bgId2) : ''}
      <div class="praja-card-content">
        <div class="card-head">
          <div>
            <div class="kitab-source-ribbon">WARISAN MANUSKRIP &amp; LISAN ACEH ✦ PRAJA / PEURAJA (KHUSUS WEB ✦ TERPISAH DARI 4 KITAB)</div>
            <h4 class="card-title">${esc(ev.verdict)}</h4>
          </div>
          ${renderBadges([ev.badge])}
        </div>
        <div class="kv-grid praja-kv-grid">
          <div class="praja-self-showcase">
            <div class="pss-emblem">${ev.p1.matched ? renderPrajaMiniEmblemSvg(ev.p1.praja.id, { variant: 'self', size: 42 }) : uiIcon('scroll', 24)}</div>
            <div class="pss-body">
              <div class="pss-kicker"><span class="prk-star">✦</span><span class="prk-txt">PRAJA PRIBADI ANDA (${esc(name1.toUpperCase())})</span></div>
              <div class="pss-title-row">
                <strong class="pss-title">${ev.p1.matched ? `${esc(ev.p1.praja.acehName)} (${esc(ev.p1.praja.indoName)})` : 'Belum Terdokumentasi'}</strong>
                ${ev.p1.matched ? `<span class="pss-pill">${esc(ev.p1.praja.hijaiyah)}</span>` : ''}
              </div>
              <p class="pss-note">${ev.p1.matched ? esc(ev.p1.praja.traits) : 'Akhiran nama ini berada di luar 9 huruf yang telah diverifikasi dari arsip Aceh.'}</p>
            </div>
          </div>
          <div class="praja-match-showcase" style="margin-top:0">
            <div class="pms-emblem">${ev.p2.matched ? renderPrajaMiniEmblemSvg(ev.p2.praja.id, { variant: 'match', size: 42 }) : uiIcon('scroll', 24)}</div>
            <div class="pms-body">
              <div class="pms-kicker"><span class="prk-star">✦</span><span class="prk-txt">PRAJA PASANGAN (${esc(name2.toUpperCase())})</span></div>
              <div class="pms-title-row">
                <strong class="pms-title">${ev.p2.matched ? `${esc(ev.p2.praja.acehName)} (${esc(ev.p2.praja.indoName)})` : 'Belum Terdokumentasi'}</strong>
                ${ev.p2.matched ? `<span class="pms-pill">${esc(ev.p2.praja.hijaiyah)}</span>` : ''}
              </div>
              <p class="pms-note">${ev.p2.matched ? esc(ev.p2.praja.traits) : 'Akhiran nama pasangan berada di luar 9 huruf yang telah diverifikasi dari arsip Aceh.'}</p>
            </div>
          </div>
          <div class="kv-box praja-glass-box" style="grid-column:1 / -1">
            <div class="kv-k">Keterangan &amp; Analogi Budaya Aceh</div>
            <div class="kv-v">${ev.documentedPair ? esc(ev.documentedPair.verdict) : 'Catatan Pelestarian Jujur'}</div>
            <div class="kv-note">${esc(ev.explanation)}</div>
          </div>
          ${
            ev.mod5
              ? `<div class="kv-box praja-glass-box" style="grid-column:1 / -1">
                  <div class="kv-k">Rumus Jodoh 5 Sifat Tajol Mulok Aceh (Urutan Hijaiyah 1–28, Mod 5 — Adi Warsidi / Acehkini.id 2023)</div>
                  <div class="kv-v">${esc(ev.mod5.sifat.title)}</div>
                  <div class="kv-note"><strong>Hitungan:</strong> ${esc(ev.mod5.formulaText)}. ${esc(ev.mod5.sifat.meaning)}</div>
                </div>`
              : ''
          }
        </div>
        ${archiveDrawer}
      </div>
    </article>`;
  }

  const p1 = inspectAcehPrajaName(name1);
  if (!p1.matched) {
    return `<article class="result-card glass card-full aceh-praja-card is-unmatched-compact">
      <div class="praja-gentle-row">
        <div>
          <div class="kitab-source-ribbon">WARISAN LISAN ACEH ✦ PRAJA / PEURAJA (KHUSUS WEB ✦ ARSIP BELUM LENGKAP)</div>
          <p class="praja-gentle-note">${isEn
            ? `The final syllable of "${esc(name1)}" is not yet recorded among the 9 verified Acehnese Praja letters. We keep this section strictly honest (and web-only, excluded from PNG/PDF) until the remaining dayah manuscripts are verified.`
            : `Akhiran nama "${esc(name1)}" belum masuk dalam 9 huruf Praja Aceh yang terverifikasi dari rujukan resmi. Demi menjaga kejujuran warisan Aceh, bagian ini tidak dikarang (dan hanya tampil di web, tidak masuk ke kartu PNG/PDF).`}</p>
        </div>
      </div>
      ${archiveDrawer}
    </article>`;
  }

  const bestPrajaMatchMap = {
    keubeu: {
      partnerId: 'cicem',
      title: 'Praja Cicém (Burung)',
      ending: 'Akhiran -ti ✦ Huruf Ta (ت)',
      analogy: 'Ibarat burung di punggung kerbau yang saling menjaga dan mendatangkan keteduhan — pasangan paling serasi dalam riwayat pesisir Aceh.',
    },
    cicem: {
      partnerId: 'keubeu',
      title: 'Praja Keubeu (Kerbau)',
      ending: 'Akhiran -di / -dar ✦ Huruf Dal (د)',
      analogy: 'Ibarat burung di punggung kerbau yang saling membantu dengan damai — pasangan paling serasi terdokumentasi dalam warisan lisan Aceh.',
    },
    krueng: {
      partnerId: 'kameng',
      title: 'Praja Kamèng (Kambing)',
      ending: 'Akhiran -ri ✦ Huruf Ra (ر)',
      analogy: 'Air sungai yang mengalir tenang memberi kehidupan — pasangan terdokumentasi yang saling menyejukkan dalam tradisi Aceh.',
    },
    kameng: {
      partnerId: 'krueng',
      title: 'Praja Krueng (Sungai)',
      ending: 'Akhiran -wi ✦ Huruf Wau (و)',
      analogy: 'Bertemu sumber air yang sejuk dan menenangkan — pasangan terdokumentasi paling selaras dalam riwayat Aceh.',
    },
  };
  const prajaBest = bestPrajaMatchMap[p1.praja.id] || null;
  const matchedEndPill = p1.matchedEnding ? `Akhiran -${p1.matchedEnding}` : '9 Huruf Aceh';
  const prajaSelfShowcaseHtml = `<div class="praja-self-showcase">
    <div class="pss-emblem">${renderPrajaMiniEmblemSvg(p1.praja.id, { variant: 'self', size: 44 })}</div>
    <div class="pss-body">
      <div class="pss-kicker"><span class="prk-star">✦</span><span class="prk-txt">PRAJA PRIBADI ANDA${renderMicroVectorSepSvg(6)}UJUNG NAMA "${esc(name1.toUpperCase())}"</span></div>
      <div class="pss-title-row">
        <strong class="pss-title">${esc(p1.praja.acehName)} (${esc(p1.praja.indoName)})</strong>
        <span class="pss-pill">${esc(matchedEndPill)} ✦ ${esc(p1.praja.hijaiyah)}</span>
      </div>
      <div class="pss-traits-box">
        <span class="pss-traits-lbl">Watak Tradisi Aceh:</span> ${esc(p1.praja.traits)}
      </div>
      ${p1.variantNote ? `<p class="pss-variant-note">${esc(p1.variantNote)}</p>` : ''}
    </div>
  </div>`;

  const prajaBestShowcaseHtml = prajaBest
    ? `<div class="praja-match-showcase">
        <div class="pms-emblem">${renderPrajaMiniEmblemSvg(prajaBest.partnerId, { variant: 'match', size: 44 })}</div>
        <div class="pms-body">
          <div class="pms-kicker"><span class="prk-star">✦</span><span class="prk-txt">PASANGAN PALING SERASI TERDOKUMENTASI (KHUSUS WARISAN WEB)</span></div>
          <div class="pms-title-row">
            <strong class="pms-title">${esc(prajaBest.title)}</strong>
            <span class="pms-pill">${esc(prajaBest.ending)}</span>
          </div>
          <p class="pms-note">${esc(prajaBest.analogy)}</p>
        </div>
      </div>`
    : '';

  return `<article class="result-card glass card-full aceh-praja-card is-matched" data-praja="${esc(p1.praja.id)}">
    ${renderAcehPrajaBgSvg(p1.praja.id)}
    <div class="praja-card-content">
      <div class="card-head">
        <div>
          <div class="kitab-source-ribbon">WARISAN MANUSKRIP &amp; LISAN ACEH ✦ PRAJA / PEURAJA (KHUSUS WEB ✦ TERPISAH DARI 4 KITAB)</div>
          <h4 class="card-title praja-hero-heading">${renderAcehHeritageCrestSvg(28)}<span>${isEn ? 'Acehnese Praja &amp; Name Heritage' : 'Khazanah Praja &amp; Watak Tradisi Aceh'}</span></h4>
        </div>
        ${renderBadges([p1.badge])}
      </div>
      <div class="praja-heirloom-duo ${prajaBestShowcaseHtml ? 'has-pair' : ''}">
        ${prajaSelfShowcaseHtml}
        ${prajaBestShowcaseHtml}
      </div>
      ${archiveDrawer}
    </div>
  </article>`;
}

function renderManazilAlQamarCard(b, { showFullAtlas = false } = {}) {
  if (!b?.manazil?.data) return '';
  const mz = b.manazil.data;
  const isEn = getLang() === 'en';
  const s = mz.sidereal;
  const ratingCls = s.rating === 'saad' ? 'is-saad' : s.rating === 'nahs' ? 'is-nahs' : 'is-mumtazij';
  const ratingLbl = isEn ? mz.ratingLabelEn : mz.ratingLabelId;

  // Register all 28 Mansions (100% Verbatim Al-Bīrūnī Table pp. 351–352 & Prose pp. 343–350!)
  const atlasButtons = MANAZIL_28.map((m) => {
    const insightId = `manazil-28-${m.num}`;
    const isAct = m.num === s.num;
    const mRatingCls = m.rating === 'saad' ? 'is-saad' : m.rating === 'nahs' ? 'is-nahs' : 'is-mumtazij';
    const mLuckStr = m.tableLuck === 'Lucky'
      ? (isEn ? 'Lucky (Sa‘d)' : 'Sa‘d / Baik (Lucky)')
      : m.tableLuck === 'Middling'
        ? (isEn ? 'Middling' : 'Mutawassiṭ / Sedang (Middling)')
        : m.tableLuck === 'Mixed'
          ? (isEn ? 'Mixed' : 'Mumtazij / Campuran (Mixed)')
          : (isEn ? 'Unlucky (Classical Caution)' : 'Naḥs / Waspada Klasik (Unlucky)');

    state.activeInsightsMap.set(insightId, {
      id: insightId,
      title: `#${m.num} ${m.name} (${m.ar}) — ${m.star}`,
      modal: {
        isAstronomy13: false,
        source: 'Kitab Ke-4 ✦ Al-Bīrūnī — Al-Āthār al-Bāqiyah (1000 M, hlm. 343–353) & Al-Tafhīm (1029 M)',
        citation: `Tabel Induk hlm. 351–352 ✦ ${mLuckStr} ✦ ${m.starCount} ${isEn ? 'stars' : 'bintang'} ✦ ${isEn ? m.weatherEn : m.weatherId}`,
        badges: b.manazil.badges,
        meaning: `${isEn ? m.meaningEn : m.meaningId}. ${isEn ? m.temperamentEn : m.temperamentId}`,
        watchOut: isEn
          ? `Astronomers (p. 352): ${m.astronomersEn} • Classical Arabs: ${m.arabsEn}. Weather & Anwā’ (p. 351): ${m.weatherEn}, Nau’ lasts ${m.nauDaysMost} day(s) (most books) / ${m.nauDaysDinawari} day(s) (Al-Dīnawarī). ${m.anwaEn}`
          : `Ahli Falak (hlm. 352): ${m.astronomersEn} • Tradisi Arab: ${m.arabsEn}. Cuaca & Anwā’ (hlm. 351): ${m.weatherId}, durasi Nau’ ${m.nauDaysMost} hari (mayoritas) / ${m.nauDaysDinawari} hari (Al-Dīnawarī). ${m.anwaId}`,
        pantangan: m.philologicalNoteId
          ? (isEn ? m.philologicalNoteEn : m.philologicalNoteId)
          : m.rating === 'nahs'
            ? (isEn
                ? 'Marked Unlucky in Al-Bīrūnī\'s Table p. 351: read calmly as a reminder for careful consultation rather than superstition.'
                : 'Dicatat Unlucky (Waspada) pada Tabel Al-Bīrūnī hlm. 351: sikapi sebagai pengingat kehati-hatian & musyawarah, bukan penentu takdir.')
            : (isEn
                ? 'Lunar stations measure celestial time as signs of Allah\'s order (Qur\'an 36:39), never determining fate.'
                : '28 rumah Bulan adalah tanda keteraturan ciptaan Allah (QS. Yasin:39) untuk hisab waktu, bukan penentu takdir.'),
        advice: isEn ? m.guidanceEn : m.guidanceId,
        original: `Al-Bīrūnī (1000 M), Bab XXI hlm. 351–352 ✦ Awal sektor: ${m.startDms} ✦ Musim (by setting): ${isEn ? m.seasonEn : m.seasonId} ✦ ${m.ar}`,
      },
    });

    return `<button type="button" class="manazil-atlas-pill ${mRatingCls} ${isAct ? 'is-active' : ''}" data-insight-id="${insightId}">
      <span class="mz-pill-top"><span class="font-mono">#${m.num}</span><span class="font-jawi mz-pill-ar">${esc(m.hijaiyah)}</span></span>
      <strong class="mz-pill-name">${esc(m.name)}</strong>
      <span class="mz-pill-star">${esc(m.star.split('(')[0].trim())}</span>
    </button>`;
  }).join('');

  const coupleHtml = b.intent === 'jodoh' && b.manazilCouple
    ? `<div class="manazil-couple-banner ${b.manazilCouple.level === 'good' ? 'is-good' : 'is-neutral'}">
        <div class="mz-couple-head">
          <strong>✦ ${isEn ? 'Couple Lunar Mansion Aspect' : 'Keselarasan 28 Rumah Bulan Pasangan'}: ${esc(isEn ? b.manazilCouple.aspectEn : b.manazilCouple.aspectId)}</strong>
          <span class="font-mono mz-sep-pill">Δ ${b.manazilCouple.sepDeg}°</span>
        </div>
        <p class="mz-prose">${esc(isEn ? b.manazilCouple.noteEn : b.manazilCouple.noteId)} (${esc(b.displayName)}: #${b.manazilCouple.r1.sidereal.num} ${esc(b.manazilCouple.r1.sidereal.name)} ✦ ${esc(b.partnerDisplay)}: #${b.manazilCouple.r2.sidereal.num} ${esc(b.manazilCouple.r2.sidereal.name)}).</p>
      </div>`
    : '';

  const philologyBanner = s.philologicalNoteId
    ? `<div class="mz-philology-banner">
        <strong>✦ ${isEn ? 'Al-Bīrūnī Primary Manuscript Note' : 'Catatan Filologi Naskah Asli Al-Bīrūnī'}:</strong>
        <span>${esc(isEn ? s.philologicalNoteEn : s.philologicalNoteId)}</span>
      </div>`
    : '';

  const atlasInner = `
    <div class="manazil-atlas-legend">
      <span class="mz-leg-item"><i class="mz-dot is-saad"></i> ${isEn ? 'Lucky / Sa‘d (p. 351)' : 'Sa‘d / Lucky (hlm. 351)'}</span>
      <span class="mz-leg-item"><i class="mz-dot is-mumtazij"></i> ${isEn ? 'Middling / Mixed (p. 351)' : 'Sedang / Campuran (hlm. 351)'}</span>
      <span class="mz-leg-item"><i class="mz-dot is-nahs"></i> ${isEn ? 'Unlucky / Classical Caution (p. 351)' : 'Waspada / Unlucky (hlm. 351)'}</span>
      <span class="muted" style="margin-left:auto;font-size:0.72rem">${isEn ? 'Click any of the 28 stations for verbatim Al-Bīrūnī details' : 'Klik salah satu dari 28 stasiun untuk data verbatim Al-Bīrūnī'}</span>
    </div>
    <div class="manazil-atlas-grid">${atlasButtons}</div>
  `;

  return `<article class="result-card glass card-full kitab-card-manazil">
    <div class="card-head">
      <div>
        ${renderKitabBadgeFrame('manazil', { metaText: isEn ? 'Al-Āthār (1000 CE) pp. 343–353 & Al-Tafhīm (1029 CE)' : 'QS. Yasin:39 ✦ Al-Āthār al-Bāqiyah (1000 M) hlm. 351–352' })}
        <h4 class="card-title">#${s.num} ${esc(s.name)} <span class="font-jawi" style="font-weight:700;margin-left:4px">${esc(s.ar)}</span> — ${esc(s.star)}</h4>
      </div>
      ${renderBadges(b.manazil.badges)}
    </div>

    <div class="manazil-stage-grid">
      <div class="manazil-wheel-box">
        ${renderManazilWheelSvg(mz, { lang: getLang(), size: 266 })}
        <div class="manazil-wheel-caption">
          <span>${isEn ? 'Real Sidereal Moon' : 'Bulan Riil (Sidereal)'}: <strong class="font-mono">${mz.pos.moonSiderealLon}°</strong></span>
          <span>✦</span>
          <span>${isEn ? 'Illumination' : 'Cahaya Bulan'}: <strong class="font-mono">${mz.pos.illuminationPct}%</strong></span>
        </div>
      </div>

      <div class="manazil-reading-col">
        <div class="manazil-status-row">
          <span class="manazil-rating-pill ${ratingCls}">${gl(ratingLbl)}</span>
          <span class="manazil-meta-chip mz-chip-weather">☁ ${gl(isEn ? s.weatherEn : s.weatherId)}</span>
          <span class="manazil-meta-chip mz-chip-season">${gl(isEn ? s.seasonEn : s.seasonId)}</span>
          <span class="manazil-meta-chip">${gl(isEn ? mz.pos.phaseEn : mz.pos.phaseId)}</span>
          <span class="manazil-meta-chip font-mono">${s.starCount} ★</span>
        </div>

        <div class="manazil-kv-grid">
          <div class="mz-info-card mz-card-sapphire">
            <div class="mz-card-eyebrow">${isEn ? 'AL-BĪRŪNĪ ✦ P. 352' : 'AL-BĪRŪNĪ ✦ HLM. 352'}</div>
            <div class="mz-card-k">✦ ${isEn ? 'Star Meaning & Astronomers vs Arabs' : 'Makna Bintang & Falak vs Arab'}</div>
            <div class="mz-card-v">${gl(isEn ? s.meaningEn : s.meaningId)}</div>
            <div class="mz-card-note">${gl(isEn ? `Astronomers: ${s.astronomersEn} ✦ Arabs: ${s.arabsEn}. ${s.temperamentEn}` : `Ahli Falak: ${s.astronomersEn} ✦ Tradisi Arab: ${s.arabsEn}. ${s.temperamentId}`)}</div>
          </div>

          <div class="mz-info-card mz-card-verdict ${ratingCls}">
            <div class="mz-card-eyebrow">${isEn ? 'AL-BĪRŪNĪ MASTER TABLE ✦ P. 351' : 'TABEL INDUK AL-BĪRŪNĪ ✦ HLM. 351'}</div>
            <div class="mz-card-k">✦ ${isEn ? 'Status & Wise Guidance' : 'Status & Panduan Bijak'}</div>
            <div class="mz-card-v">${gl(ratingLbl)}</div>
            <div class="mz-card-note">${gl(isEn ? s.guidanceEn : s.guidanceId)}</div>
          </div>

          <div class="mz-info-card mz-card-teal">
            <div class="mz-card-k">✦ ${gl(isEn ? 'Anwā’ Weather & Rain Duration' : 'Ilmu Anwā’ & Cuaca Langit')}</div>
            <div class="mz-card-subtag">${isEn ? 'Al-Bīrūnī p. 351' : 'Al-Bīrūnī hlm. 351'}${mz.sufiRef ? ` ✦ Al-Ṣūfī 964 M (${esc(mz.sufiRef.hr)})` : ''}</div>
            <div class="mz-card-v">${gl(`${isEn ? s.weatherEn : s.weatherId} — Nau’ ${s.nauDaysMost}${s.nauDaysDinawari !== s.nauDaysMost ? `–${s.nauDaysDinawari}` : ''} ${isEn ? 'day(s)' : 'hari'}`)}</div>
            <div class="mz-card-note">${gl(isEn ? s.anwaEn : s.anwaId)}${mz.climatologyNoteId ? `<br/><span class="mz-climate-caveat"><strong>✦ ${isEn ? 'Al-Tafhīm §166 (p. 87):' : 'Al-Tafhīm §166 (hlm. 87):'}</strong> ${gl(isEn ? mz.climatologyNoteEn : mz.climatologyNoteId)}</span>` : ''}</div>
          </div>

          <div class="mz-info-card mz-card-amethyst">
            <div class="mz-card-k">✦ ${gl(isEn ? 'Real Fixed Stars vs Tropical Sky' : 'Bintang Tetap Riil vs Tropis')}</div>
            <div class="mz-card-subtag">${gl(`${isEn ? `Precession Δ ${mz.pos.ayanamsaDeg}°` : `Presesi Δ ${mz.pos.ayanamsaDeg}°`}${mz.raqib ? ` ✦ Raqīb #${mz.raqib.num} ${mz.raqib.name}` : ''}`)}</div>
            <div class="mz-card-v">${gl(`${isEn ? 'Real' : 'Riil'}: #${s.num} ${s.name} ${mz.shifted ? `✦ ${isEn ? 'Tropical' : 'Tropis'}: #${mz.tropical.num} ${mz.tropical.name}` : '✦ Selaras'}`)}</div>
            <div class="mz-card-note">${gl(isEn
              ? `Sector starts at ${s.startDms} (Al-Bīrūnī p. 351), anchored to Spica = 180° for ${mz.isoDate}.${mz.sufiRef?.rise ? ` Heliacal dawn rise (Al-Ṣūfī 964 CE): ${mz.sufiRef.rise}.` : ''}`
              : `Batas sektor dimulai pada ${s.startDms} (Al-Bīrūnī hlm. 351), ditambatkan pada Spica = 180° untuk tanggal ${mz.isoDate}.${mz.sufiRef?.rise ? ` Terbit fajar (Al-Ṣūfī 964 M): ${mz.sufiRef.rise}.` : ''}`)}</div>
          </div>
        </div>
        ${philologyBanner}
      </div>
    </div>

    ${coupleHtml}

    ${
      showFullAtlas
        ? `<div class="manazil-atlas-section">
             <h5 class="manazil-atlas-title">${isEn ? 'Interactive Atlas of All 28 Manāzil al-Qamar — Verbatim Al-Bīrūnī (p. 351–352)' : 'Atlas Interaktif 28 Manāzil al-Qamar — Verbatim Tabel Al-Bīrūnī (hlm. 351–352)'}</h5>
             ${atlasInner}
           </div>`
        : `<details class="b13-sources-drawer" style="margin-top:8px">
             <summary><span>${isEn ? 'Explore All 28 Lunar Mansions Interactive Atlas (Al-Bīrūnī p. 351–352)' : 'Buka Atlas Interaktif 28 Manāzil al-Qamar (Tabel Verbatim Al-Bīrūnī hlm. 351–352)'}</span><span>${isEn ? 'Open ▾' : 'Buka ▾'}</span></summary>
             <div style="margin-top:10px">${atlasInner}</div>
           </details>`
    }

    ${renderAuditDrawer(b.manazil.auditTrail, b.manazil.badges, isEn ? 'View Lunar Orbital Formula (Meeus Ch. 47) & Primary Citations' : 'Lihat Rumus Orbit Bulan (Meeus Ch. 47) & Rujukan Verbatim Al-Bīrūnī')}
  </article>`;
}

function renderKitabBreakdown(b) {
  state.activeInsightsMap.clear();
  const b12 = b.kitabA.buruj.data;
  const burj = b12.burj;
  const b12Sec = b12.section;
  const bp = b.kitabC.birthProfile.data;
  const ab = b.astroBirth.data;

  const headerBlock = (title) => `
    <div class="breakdown-top">
      <h3 class="breakdown-heading">${esc(title)}</h3>
      <span class="muted">Klik kotak mana saja untuk membaca penjabaran lengkap, pantangan &amp; saran</span>
    </div>
    ${renderBadgeExplainer()}
  `;

  if (b.intent === 'profil' || b.intent === 'rezeki') {
    const b12Cards = buildBintang12Insights(b);
    const tmCards = buildTajulMulukProfileInsights(b);
    const baCards = buildBetaljemurProfileInsights(b);
    const tmPers = b.kitabB.personalProfile.data;
    const tmLauh = b.kitabB.lauh.data;
    const tmCal = b.kitabB.calendarHisab.data;
    const n1Letters = (b12.nameBreakdown?.breakdown || [])
      .map((x) => `<span class="jawi-pill"><span class="font-jawi">${esc(x.ch)}</span> = ${x.value}</span>`)
      .join('');
    const n2Letters = (b12.motherBreakdown?.breakdown || [])
      .map((x) => `<span class="jawi-pill"><span class="font-jawi">${esc(x.ch)}</span> = ${x.value}</span>`)
      .join('');
    const tmN1Letters = (tmPers.nameBreakdown?.breakdown || [])
      .map((x) => `<span class="jawi-pill ${x.note ? 'jawi-pill-gap' : ''}" title="${esc(x.note || '')}"><span class="font-jawi">${esc(x.ch)}</span> = ${x.value}${x.note ? ' (Jawi)' : ''}</span>`)
      .join('');
    const tmN2Letters = (tmPers.motherBreakdown?.breakdown || [])
      .map((x) => `<span class="jawi-pill ${x.note ? 'jawi-pill-gap' : ''}" title="${esc(x.note || '')}"><span class="font-jawi">${esc(x.ch)}</span> = ${x.value}${x.note ? ' (Jawi)' : ''}</span>`)
      .join('');

    const jawiVerifierHtml = `<div class="jawi-override-box">
      <div style="font-size:0.76rem"><strong>Rincian Per Huruf Abjad Jawi (Kitab Bintang Dua Belas hlm. 3) — ${esc(b.b12NameSourceLabel || b.displayName)}:</strong></div>
      <div class="jawi-letter-pills">${n1Letters || '<span class="muted">—</span>'}</div>
      ${n2Letters ? `<div style="font-size:0.74rem;margin-top:4px">Nama Ibu:</div><div class="jawi-letter-pills">${n2Letters}</div>` : ''}
      <div class="muted" style="font-size:0.73rem">Kaidah hlm. 3 &amp; 10 <em>Kitab Bintang Dua Belas</em>: menghitung <strong>Nama Masyhur + Nama Ibu</strong> (terpisah dari <em>Tajul Muluk</em> &amp; <em>Betaljemur</em> yang tetap utuh memakai Nama Lengkap). Anda bisa sesuaikan ejaan Jawi di bawah:</div>
      <div class="widget-row">
        <input id="inline-jawi-name" type="text" dir="rtl" class="font-jawi" value="${esc(b.nameJawi)}" placeholder="Ejaan Jawi Nama" style="flex:1;min-width:130px;padding:6px 10px;border-radius:8px;background:var(--surface-strong);color:var(--text);border:1px solid var(--border-soft)" />
        <input id="inline-jawi-mother" type="text" dir="rtl" class="font-jawi" value="${esc(b.motherJawi)}" placeholder="Jawi Ibu (opsional)" style="flex:1;min-width:110px;padding:6px 10px;border-radius:8px;background:var(--surface-strong);color:var(--text);border:1px solid var(--border-soft)" />
        <button id="btn-apply-jawi-inline" type="button" class="btn btn-outline-sky" style="padding:6px 12px;font-size:0.76rem">Hitung Ulang</button>
      </div>
    </div>`;

    const tmLetterHtml = `<div class="jawi-override-box" style="border-color:rgba(52,211,153,0.4);background:rgba(16,185,129,0.08)">
      <div style="font-size:0.76rem"><strong>Rincian 28 Huruf Arab Murni (Kitab Tajul Muluk hlm. 16, 26–27):</strong></div>
      <div class="jawi-letter-pills">${tmN1Letters || '<span class="muted">—</span>'}</div>
      ${tmN2Letters ? `<div style="font-size:0.74rem;margin-top:4px">Nama Ibu (28 Huruf Arab):</div><div class="jawi-letter-pills">${tmN2Letters}</div>` : ''}
      <div class="muted" style="font-size:0.73rem">Kitab Tajul Muluk memakai <strong>28 huruf Arab murni</strong> (tanpa ݢ/ڠ/ڤ/چ/ڽ). Versi ejaan Arab 28 huruf dipisahkan otomatis dari Jawi Bintang 12 agar tidak ada huruf gugur bernilai 0—dan bisa disesuaikan mandiri di bawah ini:</div>
      <div class="widget-row">
        <input id="inline-tajul-name" type="text" dir="rtl" class="font-jawi" value="${esc(b.nameTajul)}" placeholder="Arab 28 Huruf Nama" style="flex:1;min-width:130px;padding:6px 10px;border-radius:8px;background:var(--surface-strong);color:var(--text);border:1px solid var(--border-soft)" />
        <input id="inline-tajul-mother" type="text" dir="rtl" class="font-jawi" value="${esc(b.motherTajul)}" placeholder="Arab 28 Ibu (opsional)" style="flex:1;min-width:110px;padding:6px 10px;border-radius:8px;background:var(--surface-strong);color:var(--text);border:1px solid var(--border-soft)" />
        <button id="btn-apply-tajul-inline" type="button" class="btn btn-outline-sky" style="padding:6px 12px;font-size:0.76rem">Hitung Ulang</button>
      </div>
    </div>`;

    const tmCombinedSteps = [
      ...b.kitabB.personalProfile.auditTrail,
      ...b.kitabB.lauh.auditTrail,
      ...b.kitabB.calendarHisab.auditTrail.slice(0, 2),
    ];
    const tmCombinedBadges = [
      ...b.kitabB.personalProfile.badges,
      ...b.kitabB.lauh.badges,
    ];

    const hasMomBd = Boolean(String(b.form?.mother || b.motherDisplay || '').trim());
    const hasDadBd = Boolean(String(b.form?.father || b.fatherDisplay || '').trim());
    const hasAnyParentBd = hasMomBd || hasDadBd;
    const filteredTmCards = hasMomBd
      ? tmCards
      : tmCards.filter((c) => {
          const titleL = String(c?.title || '').toLowerCase();
          if (titleL.includes('lauh')) return false;
          if (!hasAnyParentBd && (titleL.includes('mod 9') || titleL.includes('celaka') || titleL.includes('titik'))) return false;
          return true;
        });

    return `
      ${headerBlock(b.intent === 'rezeki' ? 'Penjabaran Rezeki, Pantangan & Karier dari 4 Kitab Terpisah' : 'Penjabaran Lengkap 4 Kitab Terpisah (Klik Kotak untuk Baca Detail)')}
      <div class="cards-grid">
        <article class="result-card glass kitab-card-b12">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('bintang12')}
              <h4 class="card-title">${hasMomBd ? `${esc(burj.name)} (${esc(burj.latin)}) — Unsur ${esc(burj.element)}` : 'Tidak Dihitung — Membutuhkan Nama Ibu Kandung'}</h4>
            </div>
            ${hasMomBd ? renderBadges(b.kitabA.buruj.badges) : '<span class="acc-badge acc-basic">Batas Kejujuran</span>'}
          </div>
          ${
            hasMomBd
              ? `${renderInsightGridWithArtFiller(b12Cards)}
                 ${renderAuditDrawer(b.kitabA.buruj.auditTrail, b.kitabA.buruj.badges, 'Lihat Rumus, Ejaan Jawi & Halaman Asli Kitab', jawiVerifierHtml)}
                 ${renderKitabBottomKhazanah('bintang12', `${b.displayName}|${b.birthCal.gregorian.isoDate}|b12`)}`
              : `<p class="muted" style="font-size:0.84rem;line-height:1.55;margin:6px 0 0">Sesuai kaidah asli <em>Bintang Dua Belas</em> (hlm. 3), penentuan Buruj 12 mewajibkan penjumlahan huruf <strong>Nama + Nama Ibu Kandung</strong>. Karena nama ibu belum tersedia untuk data ini, bagian Buruj sengaja tidak diterakan agar tidak keliru.</p>
                 ${renderKitabBottomKhazanah('bintang12', `${b.displayName}|${b.birthCal.gregorian.isoDate}|b12`)}`
          }
        </article>

        <article class="result-card glass kitab-card-tm">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('tajulmuluk')}
              <h4 class="card-title">${hasMomBd ? joinSep([esc(tmLauh.tablet), `Tahun ${esc(tmCal.daurYear.name)} (${tmCal.hijriYear} H)`]) : `Tahun ${esc(tmCal.daurYear.name)} (${tmCal.hijriYear} H) — Berbasis Tanggal Lahir`}</h4>
            </div>
            ${renderBadges(tmCombinedBadges)}
          </div>
          ${renderInsightGridWithArtFiller(filteredTmCards)}
          ${!hasMomBd ? `<p class="muted" style="font-size:0.78rem;margin:8px 0 0">Catatan kejujuran: Tabel <em>Lauh Syams al-Ma'arif</em>${!hasAnyParentBd ? ' dan kewaspadaan Mod 9 orang tua (hlm. 122)' : ''} tidak diterakan karena memerlukan Nama Ibu Kandung.</p>` : ''}
          ${renderAuditDrawer(tmCombinedSteps, tmCombinedBadges, 'Lihat Rumus Arab 28 Huruf & Halaman Asli Tajul Muluk', tmLetterHtml)}
          ${renderKitabBottomKhazanah('tajulmuluk', `${b.displayName}|${b.birthCal.gregorian.isoDate}|tm`)}
        </article>

        <article class="result-card glass card-full kitab-card-ba">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('betaljemur')}
              <h4 class="card-title">${joinSep([`${esc(bp.wetonLabel)} (Neptu ${bp.nStd.total})`, `Wuku ${esc(bp.wuku118.name)}`])}</h4>
            </div>
            ${renderBadges(b.kitabC.birthProfile.badges)}
          </div>
          ${renderInsightGridWithArtFiller(baCards)}
          ${renderAuditDrawer(b.kitabC.birthProfile.auditTrail, b.kitabC.birthProfile.badges)}
        </article>
        ${renderManazilAlQamarCard(b, { showFullAtlas: false })}
        ${renderAcehPrajaHeritageCard(b.displayName)}
      </div>
    `;
  }

  if (b.intent === 'jodoh') {
    const baJodohCards = buildJodohBetaljemurInsights(b);
    const otherJodoh = buildJodohOtherKitabsInsights(b);
    const pA = b.kitabA.partnership;
    const jB = b.kitabB.jodohCelaka;
    const mC = b.kitabC.marriageSuite;
    return `
      ${headerBlock('Penjabaran Kecocokan dari 4 Kitab Terpisah (Klik Kotak untuk Detail)')}
      <div class="cards-grid">
        <article class="result-card glass kitab-card-b12">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('bintang12')}
              <h4 class="card-title">Keserasian Nama &amp; Buruj</h4>
            </div>
            ${renderBadges(pA.badges)}
          </div>
          ${renderInsightGridWithArtFiller([otherJodoh.bintang12])}
          ${renderAuditDrawer(pA.auditTrail, pA.badges)}
          ${renderKitabBottomKhazanah('bintang12', `${b.displayName}|${b.partnerDisplay}|b12`)}
        </article>

        <article class="result-card glass kitab-card-tm">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('tajulmuluk')}
              <h4 class="card-title">Matriks Jodoh, Kasih-Benci &amp; Kewaspadaan</h4>
            </div>
            ${renderBadges(jB.badges)}
          </div>
          ${renderInsightGridWithArtFiller(otherJodoh.tajulMuluk)}
          ${renderAuditDrawer(jB.auditTrail, jB.badges)}
          ${renderKitabBottomKhazanah('tajulmuluk', `${b.displayName}|${b.partnerDisplay}|tm`)}
        </article>

        <article class="result-card glass card-full kitab-card-ba">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('betaljemur')}
              <h4 class="card-title">Ringkasan Mudah Dipahami dari 11 Hitungan Perjodohan</h4>
            </div>
            ${renderBadges(mC.badges)}
          </div>
          ${renderInsightGridWithArtFiller(baJodohCards)}
          ${renderAuditDrawer(mC.auditTrail, mC.badges)}
        </article>

        ${b.akadPlanner ? renderAkadPlannerCard(b.akadPlanner, b) : ''}
        ${renderManazilAlQamarCard(b, { showFullAtlas: false })}
        ${renderAcehPrajaHeritageCard(b.displayName, b.partnerDisplay)}
      </div>
    `;
  }

  if (b.intent === 'hari-baik') {
    const solarHours = b.astroTarget.data.localSolar.daySlots || [];
    const saahRows = b.kitabA.saah.data.dayHours
      .map(
        (h, idx) => `<tr>
          <td>Jam ke-${h.hour}</td>
          <td class="font-mono">${esc(solarHours[idx] ? `${solarHours[idx].start}–${solarHours[idx].end}` : `Jam ${h.hour}`)}</td>
          <td><strong>${esc(h.planet)}</strong></td>
          <td style="color:${h.quality.includes('Sangat') ? '#38bdf8' : h.quality.includes('Baik') ? 'var(--emerald)' : h.quality.includes('Nahas') ? 'var(--rose)' : 'var(--amber)'}">${esc(h.quality)}</td>
        </tr>`
      )
      .join('');
    const hbIns = buildHariBaikInsights(b);
    const dB = b.kitabB.dailyOmens;
    const dC = b.kitabC.directionsArch;
    const hp = b.hajatPlanner;
    const hm = hp ? hp.audit.hajatMeta : HAJAT_TYPES[1];

    const hajatPlannerHtml = hp
      ? `<article class="result-card glass card-full kitab-card-astro">
          <div class="card-head">
            <div>
              <div class="kitab-source-ribbon">Evaluasi Khusus: ${esc(hm.name)} — Rumus Berbeda Tiap Jenis Rencana!</div>
              <h4 class="card-title">${esc(hp.audit.formattedDate)} (${esc(hp.audit.cal.javanese.wetonLabel)}) — Skor ${hp.audit.score}% (${esc(hp.audit.tier)})</h4>
            </div>
            <span class="badge ${hp.audit.score >= 78 ? 'badge-verbatim' : hp.audit.score >= 62 ? 'badge-enhancement' : 'badge-errata'}">${esc(hm.name)}</span>
          </div>
          <div class="kv-box">
            <div class="kv-k">Dasar Kitab Khusus untuk ${esc(hm.name)}</div>
            <div class="kv-v">${gl(hp.audit.keyReason)}</div>
            <div class="kv-note">${gl(hm.kitabBasis)} • Pranata Mangsa Solar: <strong>${esc(hp.audit.solarMangsa.name)}</strong> • Bayangan Bedug Riil (${esc(b.city.name)}): <strong>${hp.audit.solarOptics.approxPecakNoon} pecak</strong>${hp.audit.solarOptics.isKulminasiTanpaBayangan ? ' (Hari Tanpa Bayangan!)' : ''}.</div>
          </div>
          <div>
            <div class="kv-k" style="margin-bottom:6px">5 Rekomendasi Tanggal Terbaik Khusus "${esc(hm.name)}" (Klik untuk Langsung Cek):</div>
            <div class="akad-rec-grid">
              ${hp.recommendations
                .map((r) => {
                  const tierCls = r.score >= 90 && !r.tmHasNahas
                    ? 'tier-prime'
                    : (r.score < 58 || r.tmHasNahas)
                      ? 'tier-rawan'
                      : r.score >= 76
                        ? 'tier-good'
                        : 'tier-mid';
                  const pillLbl = r.score >= 90 && !r.tmHasNahas
                    ? `★ ${r.score}%`
                    : (r.score < 58 || r.tmHasNahas)
                      ? `⚠ ${r.score}%`
                      : `${r.score}%`;
                  return `<button type="button" class="akad-rec-card ${tierCls} ${r.isoDate === b.targetCal.gregorian.isoDate ? 'selected' : ''}" data-pick-hajat-date="${esc(r.isoDate)}">
                    <div class="card-head" style="gap:6px">
                      <strong style="font-size:0.83rem">${esc(r.formattedDate)}</strong>
                      <span class="badge akad-score-pill">${pillLbl}</span>
                    </div>
                    <div class="kv-note akad-date-meta">${esc(r.cal.javanese.wetonLabel)} ✦ ${esc(r.cal.hijri.formatted)}</div>
                    <div class="muted" style="font-size:0.69rem;text-align:left">${esc(r.keyReason)}</div>
                  </button>`;
                })
                .join('')}
            </div>
          </div>
          ${
            hp.hajatType === 'akad' && hp.audit.baAkad
              ? `<div>
                  <div class="kv-k" style="margin-bottom:6px">${gl('5 Pembagian Waktu Saat Ijab Nikah (Betaljemur No. 35) untuk Tanggal Ini:')}</div>
                  <div class="ijab-slot-grid">
                    ${hp.audit.baAkad.data.saatIjab35
                      .map(
                        (s) => `<div class="ijab-slot-card ${s.status === 'Sangat Baik' ? 'slot-best' : s.status.includes('Baik') ? 'slot-good' : ''}">
                          <div class="font-mono" style="font-weight:700">${esc(s.range)}</div>
                          <div style="font-weight:700;margin-top:2px">${esc(s.label)}</div>
                          <div class="muted" style="font-size:0.7rem">${esc(s.status)}</div>
                        </div>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }
        </article>`
      : '';

    return `
      ${headerBlock(`Panduan Tanggal & Waktu Khusus "${hm.name}" (Terpisah Per Kitab)`)}
      <div class="cards-grid">
        ${hajatPlannerHtml}
        <article class="result-card glass kitab-card-tm">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('tajulmuluk')}
              <h4 class="card-title">Hari Lunar, Naga &amp; Jekian</h4>
            </div>
            ${renderBadges(dB.badges)}
          </div>
          ${renderInsightGridWithArtFiller(hbIns.tajulMuluk)}
          ${renderAuditDrawer(dB.auditTrail, dB.badges)}
          ${renderKitabBottomKhazanah('tajulmuluk', `${b.targetCal.gregorian.isoDate}|hb-tm`)}
        </article>

        <article class="result-card glass kitab-card-ba">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('betaljemur', { metaText: 'No. 136–298' })}
              <h4 class="card-title">Pindah/Bangun Rumah &amp; Arah Baik</h4>
            </div>
            ${renderBadges(dC.badges)}
          </div>
          ${renderInsightGridWithArtFiller(hbIns.betaljemur)}
          ${renderAuditDrawer(dC.auditTrail, dC.badges)}
          ${renderKitabBottomKhazanah('betaljemur', `${b.targetCal.gregorian.isoDate}|hb-ba`)}
        </article>

        <article class="result-card glass card-full kitab-card-b12">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('bintang12', { metaText: `Matahari Riil ${esc(b.city.name)}` })}
              <h4 class="card-title">12 Jam Siang (Sa'ah Planet) — Terbit ${b.astroTarget.data.localSolar.sunrise} s.d. ${b.astroTarget.data.localSolar.sunset}</h4>
            </div>
            ${renderBadges([...b.kitabA.saah.badges, { type: 'ASTRONOMY', citation: 'NOAA Sunrise/Sunset' }])}
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Urutan</th><th>Jam Lokal</th><th>Planet</th><th>Kualitas Menurut Kitab</th></tr></thead>
              <tbody>${saahRows}</tbody>
            </table>
          </div>
        </article>
        ${renderManazilAlQamarCard(b, { showFullAtlas: false })}
      </div>
    `;
  }

  if (b.intent === 'tanya-cepat') {
    return `
      ${headerBlock('Kocok Ulang Kartu Klasik (2 Kitab Terpisah)')}
      <div class="cards-grid">
        <article class="result-card glass kitab-card-tm">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('tajulmuluk', { metaText: 'hlm. 30–32' })}
              <h4 class="card-title">Kitab al-Fal — 4 Lemparan Klasik</h4>
            </div>
            ${renderBadges([b.fal.badge])}
          </div>
          <div class="widget-row">
            ${state.form.falBits
              .map((bit, i) => `<button type="button" class="btn btn-outline-sky fal-bit-btn" data-idx="${i}">Lempar ${i + 1}: <span class="font-jawi">${bit}</span></button>`)
              .join('')}
            <button type="button" id="btn-fal-reroll" class="btn btn-primary">${uiIcon('dice', 15)} <span>Kocok Ulang Fal</span></button>
          </div>
          <div class="kv-box">
            <div class="kv-k">#${b.fal.entry.num} ${esc(b.fal.entry.name)} (${esc(b.fal.entry.status)})</div>
            <div class="kv-v">${esc(b.fal.entry.omen)}</div>
          </div>
        </article>

        <article class="result-card glass kitab-card-ba">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('betaljemur', { metaText: 'No. 337' })}
              <h4 class="card-title">Ilmu Nujum — Matriks 21×21</h4>
            </div>
            ${renderBadges(b.nujum.badges)}
          </div>
          <div class="widget-row">
            <select id="nujum-letter-live" class="btn" style="padding:8px 12px">
              ${Array.from({ length: 21 }, (_, i) => {
                const ch = String.fromCharCode(65 + i);
                return `<option value="${ch}" ${state.form.nujumLetter === ch ? 'selected' : ''}>Kartu Huruf ${ch}</option>`;
              }).join('')}
            </select>
            <button type="button" id="btn-nujum-reroll" class="btn btn-primary">${uiIcon('spark', 15)} <span>Ambil Kartu Acak (A–U)</span></button>
          </div>
          <div class="kv-box">
            <div class="kv-k">Bagian ${b.nujum.data.bagian} ${sepOrnament()} Huruf ${b.nujum.data.letter}</div>
            <div class="kv-v">${esc(b.nujum.data.answerText)}</div>
          </div>
          ${renderAuditDrawer(b.nujum.auditTrail, b.nujum.badges)}
        </article>
      </div>
    `;
  }

  if (b.intent === 'nama-anak' && b.babyAdvisor) {
    const ch = b.babyAdvisor.checked;
    const recs = b.babyAdvisor.recommendations;
    return `
      ${headerBlock('6 Rekomendasi Nama Anak Paling Serasi & Audit 4 Kitab Terpisah')}
      <div class="cards-grid">
        <article class="result-card glass card-full kitab-card-ba">
          <div class="card-head">
            <div>
              <div class="kitab-source-ribbon">Klik Salah Satu Nama Saran untuk Langsung Melihat Kartu &amp; Hitungannya</div>
              <h4 class="card-title">Rekomendasi Nama ${ch.gender === 'P' ? 'Anak Perempuan' : 'Anak Laki-laki'} — Weton ${esc(ch.cal.javanese.wetonLabel)}</h4>
            </div>
            <span class="badge badge-enhancement">Disaring 4 Kitab Terpisah</span>
          </div>
          <div class="baby-rec-grid">
            ${recs
              .map(
                (r) => `<button type="button" class="baby-name-card ${r.childName.toLowerCase() === ch.childName.toLowerCase() ? 'selected' : ''}" data-pick-child="${esc(r.childName)}">
                  <div class="card-head" style="gap:6px">
                    <strong style="font-size:0.95rem">${esc(r.childName)}</strong>
                    <span class="badge ${r.score >= 82 ? 'badge-verbatim' : 'badge-enhancement'}">${r.score}%</span>
                  </div>
                  <div class="kv-note" style="margin-top:0">${esc(r.meaning)}</div>
                  <div class="muted" style="font-size:0.7rem;margin-top:4px">${r.highlights.map(esc).join(' • ')}</div>
                </button>`
              )
              .join('')}
          </div>
        </article>

        <article class="result-card glass kitab-card-b12">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('bintang12')}
              <h4 class="card-title">${esc(ch.b12Child.data.burj.name)} (${esc(ch.b12Child.data.burj.latin)}) — Unsur ${esc(ch.b12Child.data.burj.element)}</h4>
            </div>
            ${renderBadges(ch.b12Child.badges)}
          </div>
          <div class="kv-box">
            <div class="kv-k">Keserasian Unsur Anak &amp; Ibu</div>
            <div class="kv-v">${esc(ch.parentElementHarmony)}</div>
            <div class="kv-note">${gl(`Ejaan Jawi Anak: ${ch.dualChild.jawi.script} (Nilai ${ch.b12Child.data.nameBreakdown.total}). Hari baik: ${ch.b12Child.data.section.luckyDay}.`)}</div>
          </div>
          ${renderAuditDrawer(ch.b12Child.auditTrail, ch.b12Child.badges)}
        </article>

        <article class="result-card glass kitab-card-tm">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('tajulmuluk')}
              <h4 class="card-title">${gl(`${ch.tmLauh.data.tablet} (Sisa ${ch.tmLauh.data.r})`)}</h4>
            </div>
            ${renderBadges([...ch.tmPers.badges, ...ch.tmLauh.badges])}
          </div>
          <div class="kv-box">
            <div class="kv-k">28 Huruf Arab Murni &amp; Papan Syams al-Ma'arif</div>
            <div class="kv-v">${esc(ch.dualChild.tajul.script)} — ${gl(`Waspada Mod 9: ${ch.tmPers.data.celakaText}`)}</div>
            <div class="kv-note">${gl(ch.tmLauh.summary)}</div>
          </div>
          ${renderAuditDrawer([...ch.tmPers.auditTrail, ...ch.tmLauh.auditTrail], ch.tmPers.badges)}
        </article>

        <article class="result-card glass card-full kitab-card-ba">
          <div class="card-head">
            <div>
              ${renderKitabBadgeFrame('betaljemur', { metaText: 'Pasal No. 65 & No. 114' })}
              <h4 class="card-title">Uji Nama Anak Betaljemur — ${ch.isNo65Cocok ? 'Cocok (Habis Dibagi 5)' : `Sisa ${ch.baProfile.data.nama65.rem}`}</h4>
            </div>
            ${renderBadges(ch.baProfile.badges)}
          </div>
          <div class="kv-grid">
            <div class="kv-box"><div class="kv-k">Aksara Nglegena Nama</div><div class="kv-v">${esc(ch.childAksara.join(' - ') || '—')}</div><div class="kv-note">${gl('Mengikuti aturan asli Betaljemur: layar (-r) dan wignyan (-h) tidak dihitung.')}</div></div>
            <div class="kv-box"><div class="kv-k">Watak Nama No. 114</div><div class="kv-v">${esc(ch.baProfile.data.nama114 ? ch.baProfile.data.nama114.watak : '—')}</div><div class="kv-note">${gl(`Weton ${ch.cal.javanese.wetonLabel} • Wuku ${ch.baProfile.data.wuku118.name}`)}</div></div>
          </div>
          ${renderAuditDrawer(ch.baProfile.auditTrail, ch.baProfile.badges)}
        </article>
      </div>
    `;
  }

  if (b.intent === 'main-kuis') {
    return renderMiniGameSection();
  }

  if (b.intent === 'manazil-bulan') {
    const isEn = getLang() === 'en';
    return `
      ${headerBlock(isEn ? 'Kitab Ke-4: 28 Manāzil al-Qamar & Sirājul Zalām (Isolated Lunar Falak)' : 'Kitab Ke-4: 28 Manāzil al-Qamar & Sirājul Zalām (Terisolasi Penuh)')}
      <div class="cards-grid">
        ${renderManazilAlQamarCard(b, { showFullAtlas: true })}
      </div>
    `;
  }

  // Register all 13 IAU Ecliptic Constellations (Bintang 13) with vibrant element colors & friendly plain Indonesian!
  const B13_ELEMENT_BY_NUM = {
    1: { cls: 'el-fire', lbl: 'Api' },
    2: { cls: 'el-earth', lbl: 'Tanah' },
    3: { cls: 'el-air', lbl: 'Udara' },
    4: { cls: 'el-water', lbl: 'Air' },
    5: { cls: 'el-fire', lbl: 'Api' },
    6: { cls: 'el-earth', lbl: 'Tanah' },
    7: { cls: 'el-air', lbl: 'Udara' },
    8: { cls: 'el-water', lbl: 'Air' },
    9: { cls: 'el-ophiuchus', lbl: 'Rasi Ke-13' },
    10: { cls: 'el-fire', lbl: 'Api' },
    11: { cls: 'el-earth', lbl: 'Tanah' },
    12: { cls: 'el-air', lbl: 'Udara' },
    13: { cls: 'el-water', lbl: 'Air' },
  };
  const b13TilesHtml = IAU_13_BOUNDARIES_TROPICAL_J2000.map((c) => {
    const insightId = `iau13-rasi-${c.num}`;
    const isUserSun = ab.sun.iau13.name === c.name;
    const elMeta = B13_ELEMENT_BY_NUM[c.num] || { cls: 'el-air', lbl: 'Langit' };
    state.activeInsightsMap.set(insightId, {
      id: insightId,
      title: `${c.symbol} #${c.num} ${c.name} (${c.idName} / ${c.arab})`,
      modal: {
        isAstronomy13: true,
        source: 'Sains Langit IAU 1930 • NASA Space Place • Jean Meeus',
        citation: `Lintasan Matahari Nyata: ${c.approxDates} (${c.days})`,
        badges: b.astroBirth.badges,
        meaning: `Secara astronomi nyata, Matahari melintasi rasi ${c.name} (${c.idName}) sekitar ${c.approxDates} selama ${c.days}. Ukuran tiap rasi di langit memang tidak sama rata—berbeda dengan zodiak koran yang dibagi rata 30 hari.`,
        watchOut: `Bintang paling terang di rasi ini: ${c.brightStar}.\n\nTahukah Anda? ${c.astroFact}`,
        pantangan: `${c.modern13Note} Ingat: catatan sifat 13 rasi (Walter Berg 1995) adalah wawasan budaya modern, terpisah dari sains NASA maupun 4 Kitab Klasik.`,
        advice: 'Nikmati keindahan 13 rasi langit sebagai tadabbur kebesaran Allah Pencipta alam semesta. Jangan campurkan posisi bintang langit dengan hitungan 4 kitab klasik, dan jangan jadikan bintang sebagai penentu takdir.',
        original: `IAU 1930 Delporte J2000 • Rentang ${c.startLon.toFixed(2)}° s.d. ${c.endLon.toFixed(2)}° (${c.spanDeg}°) • Padanan Arab Falak: ${c.arab}`,
      },
    });
    return `<button type="button" class="b13-tile ${elMeta.cls} ${isUserSun ? 'is-active' : ''} ${c.isOphiuchus ? 'is-ophiuchus' : ''}" data-insight-id="${insightId}">
      <div class="b13-top">
        <span class="b13-sym">${c.symbol}</span>
        <span class="b13-num">#${c.num}${isUserSun ? ' ★ Anda' : ` · ${elMeta.lbl}`}</span>
      </div>
      <strong class="b13-name">${esc(c.name.replace(' (Rasi Ke-13!)', ''))}</strong>
      <span class="b13-dates">${esc(c.approxDates)}</span>
      <span class="b13-span">${esc(c.idName)} • ${esc(c.days.replace(' (Terlama!)', '').replace(' (Tersingkat!)', '').replace(' (3× Scorpius!)', ''))}</span>
    </button>`;
  }).join('');

  const b13SourcesHtml = BINTANG_13_AUTHORITATIVE_SOURCES.map(
    (src) => `<div class="b13-source-card">
      <span class="b13-src-cat">${esc(src.category)}</span>
      <strong class="b13-src-title">${esc(src.title)}</strong>
      <p class="kv-note" style="margin-top:4px">${esc(src.detail)}</p>
    </div>`
  ).join('');

  const curRasi = ab.sun.iau13;

  return `
    ${headerBlock('Bintang 13 Langit Nyata — Posisi Matahari Asli vs Zodiak Kalender (Terpisah dari 4 Kitab)')}
    <div class="cards-grid">
      <article class="result-card glass card-full kitab-card-astro">
        <div class="card-head">
          <div>
            ${renderKitabBadgeFrame('astronomy', { metaText: 'Kajian Langit Nyata — Terpisah dari 4 Kitab Klasik' })}
            <h4 class="card-title">${ab.isOphiuchusSun ? 'Kejutan Langit! Matahari Asli Anda Berada di Rasi Ke-13: Ophiuchus!' : `Posisi Matahari Asli Saat Lahir: ${esc(curRasi.name)} (${esc(curRasi.idName || '')})`}</h4>
          </div>
          ${renderBadges(b.astroBirth.badges)}
        </div>
        <div id="result-orrery-mount"></div>

        <div class="b13-hero-explainer">
          <strong>${esc(t('b13Title'))}</strong>
          <p>${esc(t('b13Intro'))}</p>
          <div class="b13-element-legend">
            <span class="b13-el-pill el-fire">🔥 Rasi Api (Aries, Leo, Sagittarius)</span>
            <span class="b13-el-pill el-earth">🌿 Rasi Tanah (Taurus, Virgo, Capricornus)</span>
            <span class="b13-el-pill el-air">💨 Rasi Udara (Gemini, Libra, Aquarius)</span>
            <span class="b13-el-pill el-water">💧 Rasi Air (Cancer, Scorpius, Pisces)</span>
            <span class="b13-el-pill el-ophiuchus">✨ Rasi Ke-13 Ophiuchus (30 Nov – 17 Des)</span>
          </div>
        </div>

        <div class="kv-grid">
          <div class="kv-box">
            <div class="kv-k">Zodiak Kalender Biasa vs Langit Asli</div>
            <div class="kv-v">${esc(ab.sun.tropicalSign.latin)} → Aslinya <span style="color:var(--accent-sky)">${esc(curRasi.name)}</span></div>
            <div class="kv-note">Matahari melintasi <strong>${esc(curRasi.name)}</strong> pada <strong>${esc(curRasi.approxDates)}</strong> (${esc(curRasi.days)}). Bintang paling terangnya: <strong>${esc(curRasi.brightStar || '-')}</strong>.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k">Posisi Bulan Saat Anda Lahir</div>
            <div class="kv-v" style="color:var(--emerald)">Bulan di ${esc(ab.moon.iau13.name)} (${esc(ab.moon.phaseLabel)})</div>
            <div class="kv-note">Nakshatra Sidereal: <strong>${esc(ab.moon.nakshatra.name)}</strong> (Pada ${ab.moon.nakshatra.pada}) — "${esc(ab.moon.nakshatra.theme)}". Pergeseran poros Bumi: Δ ${ab.ayanamsaDeg}°.</div>
          </div>
          <div class="kv-box">
            <div class="kv-k">Kenapa 4 Kitab Klasik Tidak Ikut Bergeser?</div>
            <div class="kv-v" style="color:var(--amber)">${joinSep([esc(burj.name), esc(bp.bintang117.name)])}</div>
            <div class="kv-note">Kitab <em>Bintang 12</em> memakai hitungan huruf Nama+Ibu, <em>Betaljemur</em> memakai Neptu Weton, dan <em>Manāzil Al-Bīrūnī</em> sudah bertambat pada bintang tetap riil (Spica) — terpisah dari zodiak kalender tropis.</div>
          </div>
        </div>

        <div class="b13-section">
          <div class="b13-section-head">
            <div>
              <strong>Pilih &amp; Klik Salah Satu dari 13 Kartu Rasi Langit di Bawah:</strong>
              <div class="muted" style="font-size:0.75rem">Bintang ★ menandai rasi asli Matahari pada tanggal lahir Anda.</div>
            </div>
          </div>
          <div class="bintang13-grid">${b13TilesHtml}</div>
        </div>

        <details class="b13-sources-drawer">
          <summary><span>${esc(t('b13SourcesSummary'))}</span><span>Buka ▾</span></summary>
          <div class="b13-sources-grid">${b13SourcesHtml}</div>
        </details>

        ${renderAuditDrawer(b.astroBirth.auditTrail, b.astroBirth.badges)}
      </article>
    </div>
  `;
}

function buildCoupleDateCardData(bundle, ev) {
  const coupleNames = `${bundle.displayName} & ${bundle.partnerDisplay}`;
  const cardCode = buildPortableCardCode('akad', `${coupleNames}|${ev.isoDate}|${ev.eventMode || 'akad'}`);
  const ba = ev.baAkad.data;
  const tm = ev.tmDay.data;
  return {
    isoDate: ev.isoDate,
    eventMode: ev.eventMode || 'akad',
    eventLabel: ev.eventLabel || 'Akad Nikah',
    coupleNames,
    formattedDate: ev.formattedDate,
    wetonLabel: ba.wetonLabel,
    hijriFormatted: ev.cal.hijri.formatted,
    score: ev.score,
    tier: ev.tier,
    bestHoursText: ev.bestHoursText || (ba.bestSlots || []).slice(0, 2).map((s) => `${s.range} (${s.label})`).join(' • '),
    betaljemurReason: `${ba.no34.verdict} (Jenis I: ${ba.no34.j1}, II: ${ba.no34.j2}, III: ${ba.no34.j3}). Tarub: ${ba.tarub39.text}.`,
    tajulReason: `${ev.tmHasNahas ? 'Ada catatan nahas' : 'Bebas hari nahas'} • Hari Lunar: ${tm.jafarDay}`,
    bintangReason: ev.b12Hits?.length
      ? `Selaras dengan ${ev.b12Hits.join(' & ')}.`
      : ev.b12Warns?.length
        ? `Perlu doa ekstra: ${ev.b12Warns.join(', ')}.`
        : 'Hari aman & netral bagi kedua mempelai (tidak bentrok hari waspada).',
    cardCode,
  };
}

function renderAkadPlannerCard(ap, b) {
  const sel = ap.selectedAudit;
  const ba = sel.baAkad.data;
  const tm = sel.tmDay.data;
  const pickedSet = new Set(state.form.pickedAkadDates || []);
  const activeMode = ap.eventMode || 'akad';
  const activeRange = Number(ap.rangeDays) || 180;
  const isCustomRange = Boolean(ap.customStart && ap.customEnd);

  // Build selected 1–5 couple date cards array (preserving user selection order!)
  const pickedCards = (state.form.pickedAkadDates || [])
    .slice(0, 5)
    .map((iso) => {
      const hit = ap.recommendations.find((r) => r.isoDate === iso);
      const evObj =
        hit ||
        evaluateAkadDate3Kitabs({
          akadIsoDate: iso,
          eventMode: activeMode,
          groomBurjSec: ap.groomBurjSec,
          brideBurjSec: ap.brideBurjSec,
          mode: state.ruleMode,
        });
      return buildCoupleDateCardData(b, evObj);
    });

  const isSelectedPicked = pickedSet.has(ap.selectedIso);
  const modeLabelMap = {
    akad: 'Akad Nikah',
    tunangan: 'Tunangan / Lamaran',
    keduanya: 'Tunangan & Akad Nikah',
  };

  return `
    <article class="result-card glass card-full kitab-card-tm">
      <div class="card-head">
        <div>
          <div class="kitab-source-ribbon">Perencana Tanggal ${esc(modeLabelMap[activeMode] || 'Akad')} — 6 Bulan / Rentang Bebas + 1–5 Kartu Pilihan</div>
          <h4 class="card-title">Pilih 1 s.d. 5 Tanggal Favorit &amp; Unduh Kartu Ringkas untuk Pasangan</h4>
        </div>
        <span class="badge ${sel.score >= 78 ? 'badge-verbatim' : sel.score >= 62 ? 'badge-enhancement' : 'badge-errata'}">Skor Hari Aktif: ${sel.score}% (${esc(sel.tier)})</span>
      </div>

      <div class="akad-controls-panel">
        <div class="akad-mode-pills">
          <strong style="font-size:0.74rem;margin-right:4px">Jenis Acara:</strong>
          <button type="button" class="akad-pill-btn ${activeMode === 'akad' ? 'active' : ''}" data-akad-mode="akad">Akad Nikah Saja</button>
          <button type="button" class="akad-pill-btn ${activeMode === 'tunangan' ? 'active' : ''}" data-akad-mode="tunangan">Tunangan / Lamaran Saja</button>
          <button type="button" class="akad-pill-btn ${activeMode === 'keduanya' ? 'active' : ''}" data-akad-mode="keduanya">Tunangan &amp; Akad Sekaligus</button>
        </div>
        <div class="akad-range-pills">
          <strong style="font-size:0.74rem;margin-right:4px">Rentang Cari:</strong>
          <button type="button" class="akad-pill-btn ${!isCustomRange && activeRange === 90 ? 'active' : ''}" data-akad-range="90">3 Bulan</button>
          <button type="button" class="akad-pill-btn ${!isCustomRange && activeRange === 180 ? 'active' : ''}" data-akad-range="180">6 Bulan (Standar)</button>
          <button type="button" class="akad-pill-btn ${!isCustomRange && activeRange === 365 ? 'active' : ''}" data-akad-range="365">1 Tahun</button>
          <span class="muted" style="font-size:0.72rem;margin-left:6px">atau rentang sendiri:</span>
          <input id="akad-range-start" type="date" value="${esc(ap.customStart)}" style="padding:4px 8px;border-radius:8px;border:1px solid var(--border-soft);background:var(--surface);color:var(--text);font-size:0.74rem" title="Tanggal Mulai Pencarian" />
          <span class="muted" style="font-size:0.74rem">s.d.</span>
          <input id="akad-range-end" type="date" value="${esc(ap.customEnd)}" style="padding:4px 8px;border-radius:8px;border:1px solid var(--border-soft);background:var(--surface);color:var(--text);font-size:0.74rem" title="Tanggal Akhir Pencarian" />
          <button id="btn-apply-akad-range" type="button" class="btn btn-outline-sky" style="padding:4px 10px;font-size:0.72rem">Terapkan Rentang</button>
        </div>
        <div class="widget-row" style="justify-content:space-between">
          <div class="muted" style="font-size:0.76rem">Klik kartu untuk melihat detail, atau klik <strong>"+ Pilih Kartu"</strong> (bebas pilih 1, 2, 3, 4, maks 5 hari favorit Anda!).</div>
          <div class="widget-row">
            <input id="akad-date-live" type="date" value="${esc(ap.selectedIso)}" style="padding:5px 9px;border-radius:9px;background:var(--surface);color:var(--text);border:1px solid var(--border-soft);font-family:inherit;font-size:0.78rem" />
            <button id="btn-check-akad-live" type="button" class="btn btn-outline-sky" style="padding:5px 11px;font-size:0.75rem">Cek Tanggal</button>
            <button id="btn-toggle-pick-current-akad" type="button" class="akad-pick-chip ${isSelectedPicked ? 'picked' : ''}" style="padding:6px 11px">${isSelectedPicked ? '✓ Masuk Kartu Pilihan' : '+ Masukkan ke Kartu'}</button>
          </div>
        </div>
      </div>

      <div class="akad-rec-grid">
        ${ap.recommendations
          .map((r) => {
            const picked = pickedSet.has(r.isoDate);
            const isPrime = r.score >= 90 && !r.tmHasNahas;
            const isRawan = r.score < 58 || r.tmHasNahas;
            const tierCls = isPrime ? 'tier-prime' : isRawan ? 'tier-rawan' : r.score >= 76 ? 'tier-good' : 'tier-mid';
            const pillLbl = isPrime ? `★ ${r.score}%` : isRawan ? `⚠ ${r.score}%` : `${r.score}%`;
            return `<div class="akad-rec-card ${tierCls} ${r.isoDate === ap.selectedIso ? 'selected' : ''}">
              <button type="button" style="all:unset;cursor:pointer;display:block;width:100%" data-pick-akad="${esc(r.isoDate)}">
                <div class="card-head" style="gap:6px">
                  <strong style="font-size:0.82rem">${esc(r.formattedDate)}</strong>
                  <span class="badge akad-score-pill">${pillLbl}</span>
                </div>
                <div class="kv-note akad-date-meta">${esc(r.cal.javanese.wetonLabel)} ✦ ${esc(r.cal.hijri.formatted)}</div>
                <div class="muted" style="font-size:0.69rem;margin-top:2px;text-align:left">Jam terbaik: ${esc(r.baAkad.data.bestSlots[0]?.range || '-')} (${esc(r.baAkad.data.bestSlots[0]?.label || '')})</div>
              </button>
              <div class="akad-pick-row">
                <span class="muted" style="font-size:0.67rem">${isPrime ? '✦ Istimewa' : isRawan ? '⚠ Rawan Kitab' : (r.isWeekend ? 'Akhir Pekan' : 'Hari Kerja')}</span>
                <button type="button" class="akad-pick-chip ${picked ? 'picked' : ''}" data-toggle-card-date="${esc(r.isoDate)}">
                  ${picked ? '✓ Dipilih' : '+ Pilih Kartu'}
                </button>
              </div>
            </div>`;
          })
          .join('')}
      </div>

      <div class="couple-cards-tray">
        <div class="couple-tray-head">
          <div>
            <strong style="font-size:0.9rem">Kartu Ringkas Pilihan Pasangan (${pickedCards.length} / 5 Dipilih)</strong>
            <div class="muted" style="font-size:0.75rem">Bisa pilih 1, 2, 3, 4, atau maksimal 5 tanggal—tinggal sekali klik untuk mengunduh semua PNG atau gabungan 1 PDF!</div>
          </div>
          <div class="couple-tray-actions">
            <button id="btn-batch-couple-png" type="button" class="btn btn-primary" ${!pickedCards.length ? 'disabled' : ''} style="padding:7px 13px;font-size:0.76rem">
              Unduh Semua (${pickedCards.length} Kartu PNG)
            </button>
            <button id="btn-batch-couple-pdf" type="button" class="btn btn-outline-sky" ${!pickedCards.length ? 'disabled' : ''} style="padding:7px 13px;font-size:0.76rem">
              Unduh 1 PDF (${pickedCards.length} Kartu)
            </button>
            ${pickedCards.length ? `<button id="btn-clear-couple-picks" type="button" class="btn btn-ghost" style="padding:7px 10px;font-size:0.74rem">Reset Pilihan</button>` : ''}
          </div>
        </div>
        ${
          pickedCards.length
            ? `<div class="couple-mini-cards-grid">
                ${pickedCards
                  .map(
                    (c, idx) => `<div class="couple-mini-card">
                      <div class="cmc-kicker">PILIHAN #${idx + 1} ✦ ${esc(c.eventLabel.toUpperCase())} ✦ ${c.score}%</div>
                      <div class="cmc-date">${esc(c.formattedDate)}</div>
                      <div class="cmc-meta">${esc(c.wetonLabel)} ✦ ${esc(c.hijriFormatted)}</div>
                      <div class="cmc-meta" style="color:#6ee7b7">Jam Terbaik: ${esc(c.bestHoursText)}</div>
                      <div class="cmc-reason">${esc(smartWordTrim(c.betaljemurReason, 108))}</div>
                      <div class="cmc-foot">
                        <span class="font-mono" style="font-size:0.66rem;color:#94a3b8">${esc(c.cardCode)}</span>
                        <div style="display:flex;gap:5px">
                          <button type="button" class="btn-micro-sync" data-dl-single-couple="${idx}" style="color:#38bdf8;border-color:rgba(56,189,248,0.45)">PNG</button>
                          <button type="button" class="btn-micro-sync" data-toggle-card-date="${esc(c.isoDate)}" style="color:#fda4af;border-color:rgba(244,63,94,0.4)">Hapus</button>
                        </div>
                      </div>
                    </div>`
                  )
                  .join('')}
              </div>`
            : `<div class="muted" style="font-size:0.78rem">Belum ada tanggal dipilih. Klik tombol <strong>"+ Pilih Kartu"</strong> pada 1 hingga 5 tanggal di atas agar kartu pasangan siap diunduh!</div>`
        }
      </div>

      <div class="kv-grid">
        <div class="kv-box">
          ${renderKitabBadgeFrame('betaljemur', { compact: true, metaText: 'No. 34, 37 & 39' })}
          <div class="kv-v">${esc(sel.formattedDate)} (${esc(ba.wetonLabel)})</div>
          <div class="kv-note">${gl(`${ba.no34.verdict} — Jenis I: ${ba.no34.j1}, II: ${ba.no34.j2}, III: ${ba.no34.j3}. Tarub (No. 39): ${ba.tarub39.text}. Bintang Suhara siang: ${ba.suhara37.siang}.`)}</div>
        </div>
        <div class="kv-box">
          ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: '30 Hari Lunar & Nahas' })}
          <div class="kv-v">${esc(sel.cal.hijri.formatted)} — ${sel.tmHasNahas ? 'Ada Catatan Nahas' : 'Bebas Nahas'}</div>
          <div class="kv-note">${gl(`Imam Ja'far al-Sadiq: ${tm.jafarDay}`)}</div>
        </div>
        <div class="kv-box">
          ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Hari Mujur Mempelai' })}
          <div class="kv-v">${sel.b12Hits.length ? esc(sel.b12Hits.join(' & ')) : 'Hari Netral'}</div>
          <div class="kv-note">${sel.b12Warns.length ? `Catatan waspada: ${esc(sel.b12Warns.join(', '))}.` : 'Tidak bertabrakan dengan hari kurang baik kedua mempelai.'}</div>
        </div>
      </div>

      <div>
        <div class="kv-k" style="margin-bottom:6px">${gl('5 Pembagian Waktu Saat Ijab / Prosesi (Betaljemur No. 35, hlm. 24) — Prioritaskan Slamet & Rejeki:')}</div>
        <div class="ijab-slot-grid">
          ${ba.saatIjab35
            .map(
              (s) => `<div class="ijab-slot-card ${s.status === 'Sangat Baik' ? 'slot-best' : s.status.includes('Baik') ? 'slot-good' : ''}">
                <div class="font-mono" style="font-weight:700">${esc(s.range)}</div>
                <div style="font-weight:700;margin-top:2px">${esc(s.label)}</div>
                <div class="muted" style="font-size:0.7rem">${esc(s.status)}</div>
              </div>`
            )
            .join('')}
        </div>
      </div>
    </article>
  `;
}

function renderMiniGameSection() {
  const qz = state.quiz;
  const isQuizTab = qz.tab === 'quiz';
  let inner = '';

  if (isQuizTab) {
    const done = qz.idx >= qz.questions.length;
    if (done) {
      const rank = qz.score === 5 ? 'Empu Pustaka Nusantara' : qz.score >= 3 ? 'Penjelajah Khasanah' : 'Sahabat Pembelajar';
      inner = `
        <div class="kv-box" style="text-align:center;padding:22px;background:var(--accent-soft);border-color:var(--border)">
          <div class="kv-k">Ronde Selesai!</div>
          <h4 class="card-title" style="font-size:1.35rem;margin:6px 0">Skor Anda: ${qz.score} / ${qz.questions.length} — ${esc(rank)}</h4>
          <p class="muted">Luar biasa! Anda baru saja menguji wawasan lintas 4 kitab klasik &amp; sains langit IAU.</p>
          <button id="btn-quiz-restart" type="button" class="btn btn-primary" style="margin-top:8px">${uiIcon('dice', 15)} <span>Main Ronde Baru (5 Soal Acak)</span></button>
        </div>
      `;
    } else {
      const cur = qz.questions[qz.idx];
      inner = `
        <div class="kv-box">
          <div class="card-head">
            <span class="badge badge-enhancement">Soal ${qz.idx + 1} / ${qz.questions.length} — ${esc(cur.topic)}</span>
            <span class="font-mono" style="font-size:0.8rem;font-weight:700">Skor: ${qz.score}</span>
          </div>
          <h4 class="card-title" style="margin:10px 0 12px;font-size:1.02rem">${esc(cur.q)}</h4>
          <div class="quiz-opt-list">
            ${cur.options
              .map((opt, oi) => {
                let cls = '';
                if (qz.answered !== null) {
                  if (oi === cur.answer) cls = 'opt-correct';
                  else if (oi === qz.answered) cls = 'opt-wrong';
                }
                return `<button type="button" class="quiz-opt-btn ${cls}" data-quiz-opt="${oi}" ${qz.answered !== null ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
              })
              .join('')}
          </div>
          ${
            qz.answered !== null
              ? `<div class="reader-section ${qz.answered === cur.answer ? 'reader-good' : 'reader-warn'}" style="margin-top:12px">
                  <div class="reader-label">${qz.answered === cur.answer ? 'Jawaban Benar!' : 'Belum Tepat — Ini Penjelasannya:'}</div>
                  <p class="reader-text">${gl(cur.explain)}</p>
                  <div style="margin-top:8px"><button id="btn-quiz-next" type="button" class="btn btn-primary">${qz.idx + 1 < qz.questions.length ? 'Soal Berikutnya →' : 'Lihat Gelar & Skor Akhir'}</button></div>
                </div>`
              : ''
          }
        </div>
      `;
    }
  } else {
    // Historical Ghalib-Maghlub Duel Simulator (Isolated Kitab A Mod 9 vs Kitab B Fasal 8 Raw Sum!)
    const d1 = resolveDualScripts(qz.duelP1 || 'Daud');
    const d2 = resolveDualScripts(qz.duelP2 || 'Jalut');
    const resA = calcGhalibMaghlub({ name1Jawi: d1.jawi.script, name2Jawi: d2.jawi.script, mode: state.ruleMode });
    const resB = calcGhalib3Modes({ name1Ar: d1.tajul.script, name2Ar: d2.tajul.script, hijriDay: 1, mode: state.ruleMode });

    inner = `
      <div class="kv-box">
        <div class="kv-k">Pilih Contoh Sejarah Klasik atau Ketik 2 Nama (Simulasi Edukatif Tanpa Syirik)</div>
        <div class="orrery-presets" style="margin:8px 0 12px">
          ${HISTORICAL_DUEL_PRESETS.map((p, idx) => `<button type="button" class="orrery-chip duel-preset-btn" data-duel-idx="${idx}">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="simple-grid">
          <div class="field"><label for="duel-p1">Pihak 1 (Penyerang / Penuntut)</label><input id="duel-p1" type="text" value="${esc(qz.duelP1)}" /></div>
          <div class="field"><label for="duel-p2">Pihak 2 (Bertahan / Dituntut)</label><input id="duel-p2" type="text" value="${esc(qz.duelP2)}" /></div>
        </div>
        <button id="btn-run-duel" type="button" class="btn btn-primary" style="margin-top:10px">${uiIcon('spark', 15)} <span>Bandingkan 2 Kitab</span></button>
      </div>
      <div class="cards-grid" style="margin-top:10px">
        <div class="kv-box kitab-card-b12" style="border-top:3px solid #60a5fa">
          ${renderKitabBadgeFrame('bintang12', { compact: true, metaText: 'Mod 9 (Tanpa Alif ke-2)' })}
          <div class="kv-v" style="margin-top:6px">Pemenang: ${esc(resA.data.winner)}</div>
          <div class="kv-note">${gl(`Jawi: ${d1.jawi.script} (Sisa ${resA.data.r1}) vs ${d2.jawi.script} (Sisa ${resA.data.r2}). ${resA.data.explanation}`)}</div>
        </div>
        <div class="kv-box kitab-card-tm" style="border-top:3px solid #34d399">
          ${renderKitabBadgeFrame('tajulmuluk', { compact: true, metaText: 'Fasal 8 Raw Sum — Kebalikan Paritas!' })}
          <div class="kv-v" style="margin-top:6px">Pemenang: ${esc(resB.data.fasal8.winner)}</div>
          <div class="kv-note">${gl(`Arab 28 huruf: ${d1.tajul.script} (${resB.data.s1.kabir}) vs ${d2.tajul.script} (${resB.data.s2.kabir}). ${resB.data.fasal8.rule}`)}</div>
        </div>
      </div>
    `;
  }

  return `
    <div class="cards-grid">
      <article class="result-card glass card-full">
        <div class="card-head">
          <div>
            <div class="kitab-source-ribbon">Mini-Game Budaya Nusantara — Edukatif &amp; Seru</div>
            <h4 class="card-title">Kuis Kilat Khasanah &amp; Arena Perbandingan Ghalib-Maghlub</h4>
          </div>
          <div class="side-switch">
            <button type="button" class="side-tab ${isQuizTab ? 'active' : ''}" data-game-tab="quiz">Kuis 5 Ronde</button>
            <button type="button" class="side-tab ${!isQuizTab ? 'active' : ''}" data-game-tab="duel">Arena Ghalib-Maghlub</button>
          </div>
        </div>
        ${inner}
      </article>
    </div>
  `;
}

function updateCardSideButtons() {
  const isFront = state.cardSide === 'front';
  $('btn-side-front').classList.toggle('active', isFront);
  $('btn-side-front').setAttribute('aria-selected', String(isFront));
  $('btn-side-back').classList.toggle('active', !isFront);
  $('btn-side-back').setAttribute('aria-selected', String(!isFront));
}

function renderSessionTabsBar() {
  const bar = $('session-tabs-bar');
  if (!bar) return;
  const entries = Array.from(state.sessionResults.entries());
  if (!entries.length) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  bar.innerHTML = `
    <div class="session-pills-row">
      <span class="muted" style="font-size:0.72rem;font-weight:700">Hasil Sesi Anda:</span>
      ${entries
        .map(([intentId, b]) => {
          const im = INTENTS.find((x) => x.id === intentId);
          const isCur = state.lastBundle === b;
          return `<button type="button" class="session-pill-btn ${isCur ? 'active' : ''}" data-session-intent="${esc(intentId)}">${esc(im ? im.name : intentId)} ✓</button>`;
        })
        .join('')}
    </div>
    <span class="session-save-note">${uiIcon('info', 14)} <span>Simpan segera (PDF/PNG) — data tidak disimpan permanen dan akan hilang saat Anda meninggalkan situs ini.</span></span>
  `;
  bar.querySelectorAll('[data-session-intent]').forEach((btn) => {
    btn.onclick = () => {
      const target = state.sessionResults.get(btn.dataset.sessionIntent);
      if (target) {
        state.intent = target.intent;
        renderIntentGrid();
        renderSimpleForm();
        displayBundleResult(target, { showToast: false, isTokohPreview: false });
      }
    };
  });
}

let hideFloatingTip = () => {};

let _railKbdLitTimer = null;

function setCardSide(side) {
  hideFloatingTip();
  state.cardSide = side === 'back' ? 'back' : 'front';
  updateCardSideButtons();
  if (state.lastBundle) {
    $('printable-card-sheet').innerHTML = renderTwoSidedCollectibleCard(state.lastBundle);
  }
  // Vividly light up the "← → 2× Gulir Item" hint whenever the user flips sides so they discover 2× quick-scroll!
  const kbdHint = $('rail-kbd-hint');
  if (kbdHint) {
    kbdHint.classList.remove('is-lit');
    void kbdHint.offsetWidth;
    kbdHint.classList.add('is-lit');
    if (_railKbdLitTimer) clearTimeout(_railKbdLitTimer);
    _railKbdLitTimer = setTimeout(() => kbdHint.classList.remove('is-lit'), 3200);
  }
}

function bindInteractiveResultWidgets() {
  document.querySelectorAll('.insight-tile, .manazil-atlas-pill[data-insight-id]').forEach((tile) => {
    tile.onclick = () => openInsightModal(tile.dataset.insightId);
  });

  const applyJawiBtn = $('btn-apply-jawi-inline');
  if (applyJawiBtn) {
    applyJawiBtn.onclick = () => {
      state.form.jawiCustom = ($('inline-jawi-name')?.value || '').trim();
      state.form.motherJawiCustom = ($('inline-jawi-mother')?.value || '').trim();
      refreshDualScriptSlot('name');
      refreshDualScriptSlot('mother');
      renderResults(false);
    };
  }

  const applyTajulBtn = $('btn-apply-tajul-inline');
  if (applyTajulBtn) {
    applyTajulBtn.onclick = () => {
      state.form.tajulCustom = ($('inline-tajul-name')?.value || '').trim();
      state.form.motherTajulCustom = ($('inline-tajul-mother')?.value || '').trim();
      refreshDualScriptSlot('name');
      refreshDualScriptSlot('mother');
      renderResults(false);
    };
  }

  document.querySelectorAll('.fal-bit-btn').forEach((btn) => {
    btn.onclick = () => {
      const i = Number(btn.dataset.idx);
      state.form.falBits[i] = state.form.falBits[i] === 'ه' ? 'و' : 'ه';
      renderResults(false);
    };
  });
  const falBtn = $('btn-fal-reroll');
  if (falBtn) {
    falBtn.onclick = () => {
      state.form.falBits = Array.from({ length: 4 }, () => (Math.random() < 0.5 ? 'ه' : 'و'));
      renderResults(true);
    };
  }
  const nujSel = $('nujum-letter-live');
  if (nujSel) {
    nujSel.onchange = () => {
      state.form.nujumLetter = nujSel.value;
      renderResults(false);
    };
  }
  const nujBtn = $('btn-nujum-reroll');
  if (nujBtn) {
    nujBtn.onclick = () => {
      state.form.nujumLetter = String.fromCharCode(65 + Math.floor(Math.random() * 21));
      renderResults(true);
    };
  }

  // 5-Type Hajat Planner recommended date click
  document.querySelectorAll('[data-pick-hajat-date]').forEach((btn) => {
    btn.onclick = () => {
      state.form.targetDate = btn.dataset.pickHajatDate;
      const topTarget = $('f-target-date');
      if (topTarget) topTarget.value = state.form.targetDate;
      const p = $('preview-target');
      if (p) p.innerHTML = renderDateAutoPreview(state.form.targetDate, state.form.afterAsar);
      renderResults(false);
    };
  });

  // Akad / Tunangan Date Planner interactive buttons (3 Modes, 6-Month / Custom Range, Pick 1–5 Cards & 1-Click Batch PNG/PDF!)
  document.querySelectorAll('[data-akad-mode]').forEach((btn) => {
    btn.onclick = () => {
      state.form.akadEventMode = btn.dataset.akadMode;
      renderResults(false);
    };
  });
  document.querySelectorAll('[data-akad-range]').forEach((btn) => {
    btn.onclick = () => {
      state.form.akadRangeDays = Number(btn.dataset.akadRange) || 180;
      state.form.akadCustomStart = '';
      state.form.akadCustomEnd = '';
      renderResults(false);
    };
  });
  const applyRangeBtn = $('btn-apply-akad-range');
  if (applyRangeBtn) {
    applyRangeBtn.onclick = () => {
      const s = ($('akad-range-start')?.value || '').trim();
      const e = ($('akad-range-end')?.value || '').trim();
      if (!s || !e || e < s) return;
      state.form.akadCustomStart = s;
      state.form.akadCustomEnd = e;
      renderResults(false);
    };
  }
  const togglePickDate = (iso) => {
    if (!iso) return;
    const cur = [...(state.form.pickedAkadDates || [])];
    const idx = cur.indexOf(iso);
    if (idx >= 0) {
      cur.splice(idx, 1);
    } else if (cur.length < 5) {
      cur.push(iso);
    }
    state.form.pickedAkadDates = cur;
    renderResults(false);
  };
  document.querySelectorAll('[data-toggle-card-date]').forEach((btn) => {
    btn.onclick = (e) => {
      e.stopPropagation();
      togglePickDate(btn.dataset.toggleCardDate);
    };
  });
  const toggleCurBtn = $('btn-toggle-pick-current-akad');
  if (toggleCurBtn) {
    toggleCurBtn.onclick = () => togglePickDate(state.lastBundle?.akadPlanner?.selectedIso);
  }
  const clearPicksBtn = $('btn-clear-couple-picks');
  if (clearPicksBtn) {
    clearPicksBtn.onclick = () => {
      state.form.pickedAkadDates = [];
      renderResults(false);
    };
  }
  const getPickedCoupleCardPayloads = () => {
    const b = state.lastBundle;
    const ap = b?.akadPlanner;
    if (!b || !ap) return [];
    return (state.form.pickedAkadDates || []).slice(0, 5).map((iso) => {
      const hit = ap.recommendations.find((r) => r.isoDate === iso);
      const evObj =
        hit ||
        evaluateAkadDate3Kitabs({
          akadIsoDate: iso,
          eventMode: ap.eventMode || 'akad',
          groomBurjSec: ap.groomBurjSec,
          brideBurjSec: ap.brideBurjSec,
          mode: state.ruleMode,
        });
      const data = buildCoupleDateCardData(b, evObj);
      registerPortableCard({
        code: data.cardCode,
        category: 'akad',
        subjectName: data.coupleNames,
        variantLabel: data.eventLabel,
        editionLabel: data.formattedDate,
        summary: `${data.eventLabel} ${data.formattedDate} (${data.wetonLabel}, Skor ${data.score}%).`,
      });
      return data;
    });
  };
  const batchPngBtn = $('btn-batch-couple-png');
  if (batchPngBtn) {
    batchPngBtn.onclick = async () => {
      const list = getPickedCoupleCardPayloads();
      if (!list.length) return;
      batchPngBtn.disabled = true;
      batchPngBtn.textContent = `Mengunduh ${list.length} PNG...`;
      await exportBatchCoupleDateCardsPng(list);
      batchPngBtn.disabled = false;
      batchPngBtn.textContent = `Unduh Semua (${list.length} Kartu PNG)`;
    };
  }
  const batchPdfBtn = $('btn-batch-couple-pdf');
  if (batchPdfBtn) {
    batchPdfBtn.onclick = () => {
      const list = getPickedCoupleCardPayloads();
      if (list.length) triggerCoupleDateCardsPdf(list);
    };
  }
  document.querySelectorAll('[data-dl-single-couple]').forEach((btn) => {
    btn.onclick = () => {
      const list = getPickedCoupleCardPayloads();
      const idx = Number(btn.dataset.dlSingleCouple);
      if (list[idx]) exportCoupleDateCardPng({ ...list[idx], rankNum: idx + 1 });
    };
  });

  document.querySelectorAll('[data-pick-akad]').forEach((btn) => {
    btn.onclick = () => {
      state.form.akadDate = btn.dataset.pickAkad;
      const topAkad = $('f-akad-date');
      if (topAkad) topAkad.value = state.form.akadDate;
      renderResults(false);
    };
  });
  const checkAkadBtn = $('btn-check-akad-live');
  if (checkAkadBtn) {
    checkAkadBtn.onclick = () => {
      const val = $('akad-date-live')?.value || '';
      if (!val) return;
      state.form.akadDate = val;
      const topAkad = $('f-akad-date');
      if (topAkad) topAkad.value = val;
      renderResults(false);
    };
  }

  // Baby Name Advisor recommendation click
  document.querySelectorAll('[data-pick-child]').forEach((btn) => {
    btn.onclick = () => {
      state.form.childName = btn.dataset.pickChild;
      const topChild = $('f-child-name');
      if (topChild) topChild.value = state.form.childName;
      renderResults(false);
    };
  });

  // Mini-Game interactive handlers
  document.querySelectorAll('[data-game-tab]').forEach((btn) => {
    btn.onclick = () => {
      state.quiz.tab = btn.dataset.gameTab;
      $('kitab-breakdown').innerHTML = renderMiniGameSection();
      bindInteractiveResultWidgets();
    };
  });
  document.querySelectorAll('[data-quiz-opt]').forEach((btn) => {
    btn.onclick = () => {
      if (state.quiz.answered !== null) return;
      const chosen = Number(btn.dataset.quizOpt);
      state.quiz.answered = chosen;
      if (chosen === state.quiz.questions[state.quiz.idx].answer) state.quiz.score += 1;
      $('kitab-breakdown').innerHTML = renderMiniGameSection();
      bindInteractiveResultWidgets();
    };
  });
  const quizNext = $('btn-quiz-next');
  if (quizNext) {
    quizNext.onclick = () => {
      state.quiz.idx += 1;
      state.quiz.answered = null;
      $('kitab-breakdown').innerHTML = renderMiniGameSection();
      bindInteractiveResultWidgets();
    };
  }
  const quizRestart = $('btn-quiz-restart');
  if (quizRestart) {
    quizRestart.onclick = () => {
      state.quiz.questions = pickQuizRound(5);
      state.quiz.idx = 0;
      state.quiz.score = 0;
      state.quiz.answered = null;
      $('kitab-breakdown').innerHTML = renderMiniGameSection();
      bindInteractiveResultWidgets();
    };
  }
  document.querySelectorAll('.duel-preset-btn').forEach((btn) => {
    btn.onclick = () => {
      const p = HISTORICAL_DUEL_PRESETS[Number(btn.dataset.duelIdx)];
      if (!p) return;
      state.quiz.duelP1 = p.p1;
      state.quiz.duelP2 = p.p2;
      $('kitab-breakdown').innerHTML = renderMiniGameSection();
      bindInteractiveResultWidgets();
    };
  });
  const duelBtn = $('btn-run-duel');
  if (duelBtn) {
    duelBtn.onclick = () => {
      state.quiz.duelP1 = ($('duel-p1')?.value || 'Daud').trim();
      state.quiz.duelP2 = ($('duel-p2')?.value || 'Jalut').trim();
      $('kitab-breakdown').innerHTML = renderMiniGameSection();
      bindInteractiveResultWidgets();
    };
  }

  // Bind clickable 13-Constellation tiles inside Bintang Langit Nyata!
  document.querySelectorAll('.b13-tile[data-insight-id]').forEach((tile) => {
    tile.onclick = () => openInsightModal(tile.dataset.insightId);
  });

  // Mount full-size 3D Sky Orrery inside langit-nyata result card (and hide duplicate bottom showcase!)
  if (state.resultOrrery) {
    state.resultOrrery.destroy();
    state.resultOrrery = null;
  }
  const resOrreryMount = $('result-orrery-mount');
  const bottomSkySection = $('sky-3d-showcase');
  if (resOrreryMount && state.lastBundle) {
    if (bottomSkySection) bottomSkySection.classList.add('hidden');
    state.resultOrrery = mountSky3DOrrery(resOrreryMount, {
      isoDate: state.lastBundle.birthCal.gregorian.isoDate,
      city: state.lastBundle.city,
      compact: false,
    });
  } else if (bottomSkySection) {
    bottomSkySection.classList.remove('hidden');
  }
}

function renderVariantCardsBar() {
  const bar = $('variant-cards-bar');
  if (!bar) return;
  const specs = state.variantSpecs || [];
  if (specs.length <= 1 || state.lastBundle?.intent === 'main-kuis') {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }
  const activeIdx = Math.max(0, Math.min(specs.length - 1, state.activeVariantIdx || 0));
  const activeSpec = specs[activeIdx];
  const baseRoot = resolveCanonicalRootKey({
    intent: state.variantIntent || state.intent,
    name: (state.variantBaseForm?.name || '').trim() || 'Tamu Nusantara',
    mother: (state.variantBaseForm?.mother || '').trim(),
    partnerName: (state.variantIntent || state.intent) === 'jodoh' ? (state.variantBaseForm?.partnerName || '').trim() : '',
    birthDate: state.variantBaseForm?.birthDate || state.form.birthDate,
    partnerDate: (state.variantIntent || state.intent) === 'jodoh' ? (state.variantBaseForm?.partnerDate || state.form.partnerDate) : '',
  });

  bar.classList.remove('hidden');
  bar.innerHTML = `
    <div class="variant-bar-top">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <strong style="font-size:0.8rem">${esc(t('variantLabel'))}</strong>
        <span class="badge badge-enhancement">${specs.length} Kartu Tersedia (100% Terdistribusi)</span>
      </div>
      <div class="variant-nav-group">
        <button id="btn-var-prev" type="button" class="variant-arrow-btn">${esc(t('variantPrev'))}</button>
        <span class="font-mono" style="font-size:0.74rem;color:var(--text-muted)">${activeIdx + 1} / ${specs.length}</span>
        <button id="btn-var-next" type="button" class="variant-arrow-btn">${esc(t('variantNext'))}</button>
      </div>
    </div>
    <div class="variant-pill-strip">
      ${specs
        .map((sp, i) => {
          const code = buildPortableCardCode(state.variantIntent || state.intent, baseRoot, sp.suffix);
          return `<button type="button" class="variant-option-pill ${i === activeIdx ? 'active' : ''}" data-pick-variant="${i}">
            <span>${esc(sp.label)}</span>
            <span class="variant-pct-badge">${sp.probabilityPct}%</span>
            <span class="font-mono" style="font-size:0.67rem;color:var(--text-muted)">${esc(code)}</span>
          </button>`;
        })
        .join('')}
    </div>
    <div class="variant-reason-note">${esc(activeSpec.reason)}</div>
  `;

  const switchToVariant = (nextIdx) => {
    const safeIdx = ((nextIdx % specs.length) + specs.length) % specs.length;
    state.activeVariantIdx = safeIdx;
    const sp = specs[safeIdx];
    const mergedForm = { ...(state.variantBaseForm || state.form), ...(sp.overrides || {}) };
    const b = computeIsolatedBundle(mergedForm, {
      intentOverride: state.variantIntent || state.intent,
      variantSpec: sp,
      canonicalRootOverride: baseRoot,
    });
    if (state.lastBundle?.figureMeta) b.figureMeta = state.lastBundle.figureMeta;
    displayBundleResult(b, { showToast: false, isTokohPreview: state.isTokohPreview });
  };

  $('btn-var-prev')?.addEventListener('click', () => switchToVariant(activeIdx - 1));
  $('btn-var-next')?.addEventListener('click', () => switchToVariant(activeIdx + 1));
  bar.querySelectorAll('[data-pick-variant]').forEach((btn) => {
    btn.onclick = () => switchToVariant(Number(btn.dataset.pickVariant));
  });
}

function displayBundleResult(bundle, { showToast = true, isTokohPreview = false } = {}) {
  hideFloatingTip();
  state.lastBundle = bundle;
  state.hasResult = true;
  state.isTokohPreview = Boolean(isTokohPreview);

  const isGameOnly = bundle.intent === 'main-kuis';
  const isEn = getLang() === 'en';
  const intentMeta = INTENTS.find((x) => x.id === bundle.intent) || INTENTS[0];
  const locIntent = getIntentCopy(bundle.intent);
  const topicLabel = locIntent.name || intentMeta.name;
  const subjectTitle = bundle.intent === 'jodoh' ? `${bundle.displayName} & ${bundle.partnerDisplay}` : bundle.displayName;

  const tbIcon = $('result-toolbar-icon');
  if (tbIcon) tbIcon.innerHTML = renderCuteTopicIcon(bundle.intent, 'cute-md');
  const tbKicker = $('result-toolbar-kicker');
  if (tbKicker) {
    tbKicker.textContent = isEn
      ? `ISOLATED 4-CLASSIC READING ✦ ${String(bundle.cardTheme.monthName || '').toUpperCase()}`
      : `HASIL BACAAN 4 KITAB TERISOLASI ✦ EDISI ${String(bundle.cardTheme.monthName || '').toUpperCase()}`;
  }
  $('result-headline-label').innerHTML = isGameOnly
    ? esc(topicLabel)
    : `<span class="toolbar-topic-name">${esc(topicLabel)}</span><span class="toolbar-name-sep">✦</span><span class="toolbar-subject-accent">${esc(subjectTitle)}</span>`;
  const tierDisp = localizeTierName(bundle.evaluation.level, bundle.cardTheme.tierName, isEn);
  const luckyColorDisp = isEn ? (bundle.cardTheme.colorNameEn || bundle.cardTheme.colorName) : bundle.cardTheme.colorName;
  $('result-card-edition').innerHTML = isGameOnly
    ? (isEn ? 'Heritage Quiz & Sky Science' : 'Permainan Budaya Nusantara & Sains Langit')
    : joinSep([
        `<span style="color:${bundle.cardTheme.accent};font-weight:700">${isEn ? 'Lucky Palette:' : 'Warna Keberuntungan:'} ${esc(luckyColorDisp)}</span>`,
        esc(tierDisp),
        esc(isEn ? String(bundle.atelierVariant?.editionLabel || '').replace(/^Edisi\s*/i, 'Edition ') : (bundle.atelierVariant?.editionLabel || `Latar Bulan ${bundle.cardTheme.monthName}`)),
      ]);
  const tbSpec = $('result-toolbar-spectrum');
  if (tbSpec) {
    tbSpec.innerHTML = isGameOnly
      ? ''
      : `${renderSpectrumBarSvg(bundle.evaluation.level, tierDisp)}<div class="toolbar-spec-copy"><span class="toolbar-spec-tier">${esc(tierDisp)}</span><span class="toolbar-spec-score font-mono">${bundle.evaluation.score}%</span></div>`;
  }
  updateResultLiveAgeBadge(new Date());
  const resSec = $('results-section');
  resSec.style.setProperty('--active-spectrum-border', bundle.cardTheme.border);
  resSec.style.setProperty('--active-spectrum-accent', bundle.cardTheme.accent);
  resSec.style.setProperty('--active-spectrum-primary', bundle.cardTheme.primary || bundle.cardTheme.accent);
  // Complementary Color Harmony for Side Rails & Bottom Accordion keyed to the user's Lucky Color Palette!
  const railHarmony = bundle.cardTheme.railHarmony || { accent: '#d4a652', accentLight: '#b47c2a', border: 'rgba(212, 166, 82, 0.46)', borderLight: 'rgba(180, 124, 42, 0.36)', soft: 'rgba(212, 166, 82, 0.16)', softLight: 'rgba(180, 124, 42, 0.10)' };
  resSec.style.setProperty('--rail-harmony-accent', railHarmony.accent);
  resSec.style.setProperty('--rail-harmony-accent-light', railHarmony.accentLight);
  resSec.style.setProperty('--rail-harmony-border', railHarmony.border);
  resSec.style.setProperty('--rail-harmony-border-light', railHarmony.borderLight);
  resSec.style.setProperty('--rail-harmony-soft', railHarmony.soft);
  resSec.style.setProperty('--rail-harmony-soft-light', railHarmony.softLight);

  updateCardSideButtons();
  renderVariantCardsBar();
  $('card-stage-shell')?.classList.toggle('hidden', isGameOnly);
  $('printable-card-sheet').classList.toggle('hidden', isGameOnly);
  document.querySelectorAll('.card-side-rail').forEach((el) => el.classList.toggle('hidden', isGameOnly));

  const plainHost = $('plain-summary-panel');
  if (plainHost) {
    plainHost.classList.toggle('hidden', isGameOnly);
    plainHost.innerHTML = isGameOnly ? '' : renderPlainSummaryWebHtml(bundle, { lang: getLang(), open: false });
    if (!isGameOnly) {
      const acc = $('plain-summary-accordion');
      const trig = $('btn-toggle-plain-summary');
      const stLbl = acc?.querySelector('.ps-acc-state-lbl');
      trig?.addEventListener('click', () => {
        const nowOpen = !acc.classList.contains('is-open');
        acc.classList.toggle('is-open', nowOpen);
        trig.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        if (stLbl) stLbl.textContent = nowOpen ? (getLang() === 'en' ? 'Hide' : 'Tutup') : (getLang() === 'en' ? 'Open' : 'Buka');
      });
      $('btn-plain-pdf-inline')?.addEventListener('click', () => triggerPlainSummaryPdfPrint(bundle, { lang: getLang() }));
      $('btn-plain-png-inline')?.addEventListener('click', () => exportPlainSummaryPng(bundle, { lang: getLang() }));
    }
  }

  if (!isGameOnly) {
    $('printable-card-sheet').innerHTML = renderTwoSidedCollectibleCard(bundle);
    // Sync dynamic result-specific Doa & Amalan button inside right SIMPAN & CETAK rail (localized ID / EN via Lentera Sanad!)
    const doaGuide = buildCompanionNarrativeAndWirid(bundle, { lang: getLang() });
    const doaBtn = $('btn-open-doa-modal');
    const doaTitleEl = $('rail-doa-title');
    const doaSubEl = $('rail-doa-sub');
    if (doaTitleEl) doaTitleEl.textContent = doaGuide.wiridButtonTitle || (isEn ? 'View 4-Book Prayers' : 'Lihat Doa & Amalan');
    if (doaSubEl) doaSubEl.textContent = doaGuide.wiridButtonSub || (isEn ? 'Tailored to your 4 books' : 'Sesuai hasil kartu Anda');
    if (doaBtn) {
      doaBtn.removeAttribute('title');
      doaBtn.setAttribute('data-tip', doaGuide.wiridButtonTip || (isEn ? 'Click to read 4 tailored prayers (Arabic, transliteration & English translation).' : 'Klik untuk membaca doa & amalan sesuai hasil kartu Anda.'));
      doaBtn.setAttribute('aria-label', `${doaGuide.wiridButtonTitle || 'Lihat Doa & Amalan'} — ${doaGuide.wiridButtonSub || ''}`);
    }
    // Register portable barcode asynchronously in Supabase + local registry!
    registerPortableCard({
      code: bundle.cardSerial,
      category: bundle.intent,
      subjectName: subjectTitle,
      variantLabel: bundle.cardVariant?.label || 'Utama (Terkunci)',
      editionLabel: bundle.atelierVariant?.editionLabel || '',
      summary: `${topicLabel} ✦ ${bundle.kitabA.buruj.data.burj.name} ✦ Weton ${bundle.activeCal.javanese.wetonLabel}`,
    });
  }
  const breakdownHtml = renderKitabBreakdown(bundle);
  // For Tokoh previews: keep Penjabaran Lengkap 4 Kitab HIDDEN by default until clicked manually!
  $('kitab-breakdown').innerHTML =
    isTokohPreview && !isGameOnly
      ? `<details class="tokoh-breakdown-drawer glass">
          <summary><span>Buka Penjabaran Lengkap 4 Kitab Terpisah (${esc(bundle.displayName)})</span><span>Klik untuk Detail ▾</span></summary>
          <div class="tokoh-breakdown-inner">${breakdownHtml}</div>
        </details>`
      : breakdownHtml;

  $('results-section').classList.remove('hidden');
  renderSessionTabsBar();

  if (state.homeOrrery && ['profil', 'langit-nyata', 'nama-anak'].includes(bundle.intent)) {
    state.homeOrrery.setDate(bundle.birthCal.gregorian.isoDate);
  }

  bindInteractiveResultWidgets();
  trigger3dSkyNudge();
  if (showToast && !isGameOnly && !isTokohPreview) showAntiSyirikToast();
  return bundle;
}

function renderResults(showToast = true, opts = {}) {
  const baseForm = { ...state.form };
  const specs = buildVariantCardSpecs(baseForm, state.intent);
  state.variantSpecs = specs;
  state.activeVariantIdx = 0;
  state.variantBaseForm = baseForm;
  state.variantIntent = state.intent;
  const bundle = computeIsolatedBundle(baseForm, {
    intentOverride: state.intent,
    variantSpec: specs[0],
  });
  if (!opts.isTokohPreview && bundle.intent !== 'main-kuis') {
    state.sessionResults.set(bundle.intent, bundle);
  }
  return displayBundleResult(bundle, { showToast, isTokohPreview: Boolean(opts.isTokohPreview) });
}

async function handlePublicSubmit(e) {
  e.preventDefault();
  if (state.intent === 'main-kuis') {
    switchMainView('kuis-arena');
    return;
  }
  state.cardSide = 'front';
  if (state.intent === 'tanya-cepat') {
    state.form.falBits = Array.from({ length: 4 }, () => (Math.random() < 0.5 ? 'ه' : 'و'));
    state.form.nujumLetter = String.fromCharCode(65 + Math.floor(Math.random() * 21));
  }

  const bundle = renderResults(true);
  $('results-section').scrollIntoView({ behavior: 'smooth', block: 'start' });

  const intentMeta = INTENTS.find((x) => x.id === bundle.intent) || INTENTS[0];
  const shortSummary =
    bundle.intent === 'jodoh'
      ? `B12:${bundle.kitabA.partnership.data.verdict} | TM:${bundle.kitabB.jodohCelaka.data.pair.status} | BA:${bundle.kitabC.marriageSuite.data.no22.name}`
      : bundle.intent === 'hari-baik'
        ? `Pindah:${bundle.kitabC.directionsArch.data.pindah151.text.split(' (')[0]} | Naga:${bundle.kitabC.directionsArch.data.naga136.ekor}`
        : bundle.intent === 'tanya-cepat'
          ? `Fal:#${bundle.fal.entry.num} ${bundle.fal.entry.name} | Nujum:Bag.${bundle.nujum.data.bagian} ${bundle.nujum.data.letter}`
          : bundle.intent === 'langit-nyata'
            ? `Tropis:${bundle.astroBirth.data.sun.tropicalSign.latin} | IAU:${bundle.astroBirth.data.sun.iau13.name}`
            : bundle.intent === 'manazil-bulan' && bundle.manazil?.data
              ? `Manazil:#${bundle.manazil.data.sidereal.num} ${bundle.manazil.data.sidereal.name} (${bundle.manazil.data.sidereal.star})`
              : `B12:${bundle.kitabA.buruj.data.burj.name} | BA:${bundle.kitabC.birthProfile.data.bintang117.name} | IAU:${bundle.astroBirth.data.sun.iau13.name}`;

  logVisitorQuery({
    nama: bundle.displayName,
    gender: bundle.gender,
    topik: intentMeta.name,
    tglLahir: bundle.intent === 'hari-baik' ? bundle.targetCal.gregorian.isoDate : bundle.birthCal.gregorian.isoDate,
    pasangan: bundle.intent === 'jodoh' ? bundle.partnerDisplay : '-',
    ibu: bundle.motherDisplay || '-',
    kota: bundle.city.name,
    weton: bundle.intent === 'hari-baik' ? bundle.targetCal.javanese.wetonLabel : bundle.birthCal.javanese.wetonLabel,
    ringkasan: shortSummary,
  });

  saveTrainingRecord({
    inputSnapshot: {
      latinName: bundle.displayName,
      jawiScript: bundle.nameJawi,
      aksaraKeys: bundle.aksaraKeys,
      motherName: bundle.motherDisplay,
      motherJawi: bundle.motherJawi,
      gender: bundle.gender,
      birthDate: bundle.birthCal.gregorian.isoDate,
      birthTime: bundle.birthCal.gregorian.timeStr,
      city: bundle.city.name,
      intent: bundle.intent,
    },
    mode: state.ruleMode,
    outputs: {
      spectrumLevel: bundle.evaluation.level,
      kitabA_buruj: bundle.kitabA.buruj.data.burj.name,
      kitabC_weton: bundle.kitabC.birthProfile.data.wetonLabel,
      kitabC_bintang117: bundle.kitabC.birthProfile.data.bintang117.name,
      astronomy_iau13: bundle.astroBirth.data.sun.iau13.name,
      summary: shortSummary,
    },
  });
}

function triggerPrintPdf() {
  if (!state.lastBundle) return;
  triggerBulletproofPdfPrint(state.lastBundle, { lang: getLang() });
}

// ============================================================
// PIN-PROTECTED ADMIN MODE
// ============================================================
function openAdminEntry() {
  if (state.adminUnlocked) {
    $('modal-admin').classList.remove('hidden');
    renderAdminBody();
    return;
  }
  $('admin-pin-input').value = '';
  $('admin-gate-error').classList.add('hidden');
  $('modal-admin-gate').classList.remove('hidden');
  setTimeout(() => $('admin-pin-input').focus(), 60);
}

function renderAdminTabs() {
  const allLogs = listVisitorLogs();
  const revCount = state.reviews.length;
  const tabs = [
    { id: 'logs', icon: 'list', label: 'Riwayat Pengunjung', badge: String(allLogs.length) },
    { id: 'reviews', icon: 'spark', label: 'Ulasan Publik', badge: String(revCount) },
    { id: 'themes', icon: 'palette', label: 'Tema & Galeri 2D', badge: '26' },
    { id: 'kaedah', icon: 'shield', label: 'Yurisprudensi', badge: '14' },
    { id: 'settings', icon: 'sliders', label: 'Cloud & Keamanan', badge: '' },
    { id: 'tests', icon: 'check', label: 'Uji Akurasi', badge: '75' },
  ];
  $('admin-tabs-bar').innerHTML = tabs
    .map(
      (t) => `<button type="button" class="admin-tab ${state.adminTab === t.id ? 'active' : ''}" data-admin-tab="${t.id}">
        ${uiIcon(t.icon, 15)} <span>${esc(t.label)}</span>${t.badge ? `<span class="admin-tab-badge">${esc(t.badge)}</span>` : ''}
      </button>`
    )
    .join('');

  document.querySelectorAll('.admin-tab').forEach((btn) => {
    btn.onclick = () => {
      state.adminTab = btn.dataset.adminTab;
      renderAdminBody();
    };
  });
}

function renderAdminKpiStrip() {
  const allLogs = listVisitorLogs();
  const uniquePeople = groupVisitorLogsByName(allLogs).length;
  const supaCfg = getSupabaseConfig();
  const revCount = state.reviews.length;
  const avgStar = revCount
    ? (state.reviews.reduce((a, r) => a + (Number(r.rating) || 5), 0) / revCount).toFixed(1)
    : '5.0';
  return `
    <div class="admin-kpi-grid">
      <div class="admin-kpi-card kpi-sky">
        <span class="kpi-label">Orang Unik Tergabung</span>
        <strong class="kpi-value">${uniquePeople}</strong>
        <span class="kpi-sub">${allLogs.length} total klik intip naskah</span>
      </div>
      <div class="admin-kpi-card kpi-amber">
        <span class="kpi-label">Ulasan Pengunjung</span>
        <strong class="kpi-value">★ ${avgStar}</strong>
        <span class="kpi-sub">${revCount} ulasan tampil publik</span>
      </div>
      <div class="admin-kpi-card kpi-emerald">
        <span class="kpi-label">Supabase Cloud</span>
        <strong class="kpi-value">${supaCfg.disabled ? 'Dijeda' : 'Aktif'}</strong>
        <span class="kpi-sub">ap-southeast-1 • RLS Aman</span>
      </div>
      <div class="admin-kpi-card kpi-violet">
        <span class="kpi-label">Kunci Presisi &amp; Kecepatan</span>
        <strong class="kpi-value">${(() => { const g = getCalcGuardMetrics(); return g.lastIntegrityOk ? `${g.lastComputeMs} ms` : 'Cek!'; })()}</strong>
        <span class="kpi-sub">${(() => { const g = getCalcGuardMetrics(); return `${g.lastChecksTotal ? `${g.lastChecksPassed}/${g.lastChecksTotal} lulus` : 'Siap'} • ${g.hits}× cache instan`; })()}</span>
      </div>
    </div>
  `;
}

function renderAdminBody() {
  renderAdminTabs();
  const body = $('admin-body');

  if (state.adminTab === 'logs') {
    const allLogs = listVisitorLogs();
    const validIdSet = new Set(allLogs.map((r) => String(r.id || '')));
    // Prune stale selected IDs that no longer exist
    for (const id of [...state.adminSelectedLogIds]) {
      if (!validIdSet.has(id)) state.adminSelectedLogIds.delete(id);
    }
    const q = state.adminSearch.trim().toLowerCase();
    const filtered = q
      ? allLogs.filter((r) => `${r.nama} ${r.topik} ${r.weton} ${r.pasangan} ${r.ibu} ${r.ringkasan}`.toLowerCase().includes(q))
      : allLogs;
    const grouped = groupVisitorLogsByName(filtered);
    const recordsCount = listTrainingRecords().length;
    const isGrouped = state.adminLogView === 'grouped';
    const selectedCount = state.adminSelectedLogIds.size;

    const logsContentHtml = !filtered.length
      ? `<div class="admin-empty-state">
          ${uiIcon('list', 28)}
          <strong>Belum ada riwayat ketikan yang cocok</strong>
          <span class="muted">Setiap kali pengunjung menekan "Intip Hasilnya Sekarang", nama &amp; topiknya akan langsung terekam rapi di sini.</span>
        </div>`
      : isGrouped
        ? `<div class="grouped-log-list">
            ${grouped
              .map((g) => {
                const groupIds = g.entries.map((r) => String(r.id || '')).filter(Boolean);
                const allChecked = groupIds.length > 0 && groupIds.every((id) => state.adminSelectedLogIds.has(id));
                return `<div class="grouped-log-card ${allChecked ? 'is-selected' : ''}">
                  <div class="grouped-log-head">
                    <div class="grouped-person-id">
                      <input type="checkbox" class="admin-chk admin-grp-chk" data-group-ids="${esc(groupIds.join(','))}" ${allChecked ? 'checked' : ''} title="Pilih semua riwayat ${esc(g.displayName)}" aria-label="Pilih riwayat ${esc(g.displayName)}" />
                      <span class="person-avatar">${esc((g.displayName || 'T').slice(0, 1).toUpperCase())}</span>
                      <div>
                        <strong class="person-name">${esc(g.displayName)}</strong>
                        <div class="person-meta">${esc(g.gender)}${g.birthDate && g.birthDate !== '-' ? ` ✦ Lahir ${esc(g.birthDate)}` : ''} ✦ Weton ${esc(g.latestWeton)}</div>
                      </div>
                    </div>
                    <div class="widget-row">
                      <span class="badge badge-verbatim">${g.totalRuns}× generate</span>
                      <span class="font-mono muted" style="font-size:0.72rem">${esc(g.latestTimestamp.replace('T', ' ').slice(0, 16))}</span>
                      <button type="button" class="admin-del-btn" data-del-ids="${esc(groupIds.join(','))}" title="Hapus seluruh riwayat ${esc(g.displayName)}">Hapus</button>
                    </div>
                  </div>
                  ${
                    g.hasMultipleAliases
                      ? `<div class="partner-chips-row">
                          <span class="muted" style="font-size:0.71rem;align-self:center">Alias digabung otomatis:</span>
                          ${g.aliases.map((al) => `<span class="alias-chip">${esc(al)}</span>`).join('')}
                        </div>`
                      : ''
                  }
                  <div class="partner-chips-row">
                    ${g.topicSummary.map((t) => `<span class="topic-chip">${esc(t.name)} (${t.count}×)</span>`).join('')}
                  </div>
                  ${
                    g.partnerSummary.length
                      ? `<div class="partner-chips-row">
                          <span class="muted" style="font-size:0.71rem;align-self:center">Pasangan dicek:</span>
                          ${g.partnerSummary.map((p) => `<span class="partner-chip">${esc(p.name)} (${p.count}×)</span>`).join('')}
                        </div>`
                      : ''
                  }
                  <details class="audit-box" style="padding-top:4px">
                    <summary style="font-size:0.74rem">Buka ${g.entries.length} log detail untuk ${esc(g.displayName)}</summary>
                    <ul class="audit-list">
                      ${g.entries
                        .slice(0, 20)
                        .map((r) => {
                          const rid = String(r.id || '');
                          const isSel = state.adminSelectedLogIds.has(rid);
                          return `<li class="audit-item audit-item-row" style="font-size:0.74rem">
                            <input type="checkbox" class="admin-chk admin-row-chk" data-log-id="${esc(rid)}" ${isSel ? 'checked' : ''} aria-label="Pilih log ${esc(rid)}" />
                            <div class="audit-item-main">
                              <span class="font-mono">${esc(r.timestamp.replace('T', ' ').slice(0, 16))}</span> — <strong>${esc(r.topik)}</strong>
                              ${r.pasangan && r.pasangan !== '-' ? ` ✦ Pasangan: <strong>${esc(r.pasangan)}</strong>` : ''}
                              <div class="muted">${esc(r.ringkasan)}</div>
                            </div>
                            <button type="button" class="admin-del-btn is-mini" data-del-ids="${esc(rid)}" title="Hapus 1 baris log ini">✕</button>
                          </li>`;
                        })
                        .join('')}
                    </ul>
                  </details>
                </div>`;
              })
              .join('')}
          </div>`
        : `<div class="table-scroll admin-table-wrap"><table class="data-table">
            <thead><tr><th style="width:28px"><input id="admin-chk-all-flat" type="checkbox" class="admin-chk" ${filtered.length > 0 && filtered.slice(0, 80).every((r) => state.adminSelectedLogIds.has(String(r.id || ''))) ? 'checked' : ''} aria-label="Pilih semua baris" /></th><th>Waktu</th><th>Nama</th><th>Gender</th><th>Topik</th><th>Tanggal</th><th>Weton</th><th>Ringkasan Hasil</th><th>Aksi</th></tr></thead>
            <tbody>
              ${filtered
                .slice(0, 80)
                .map((r) => {
                  const rid = String(r.id || '');
                  const isSel = state.adminSelectedLogIds.has(rid);
                  return `<tr class="${isSel ? 'is-row-selected' : ''}">
                    <td><input type="checkbox" class="admin-chk admin-row-chk" data-log-id="${esc(rid)}" ${isSel ? 'checked' : ''} aria-label="Pilih baris" /></td>
                    <td class="font-mono" style="white-space:nowrap;font-size:0.73rem">${esc(r.timestamp.replace('T', ' ').slice(0, 16))}</td>
                    <td><strong>${esc(r.nama)}</strong>${r.pasangan && r.pasangan !== '-' ? `<div class="muted" style="font-size:0.71rem">Pasangan: ${esc(r.pasangan)}</div>` : ''}</td>
                    <td>${esc(r.gender)}</td>
                    <td>${esc(r.topik)}</td>
                    <td class="font-mono" style="white-space:nowrap;font-size:0.74rem">${esc(r.tglLahir)}</td>
                    <td style="white-space:nowrap">${esc(r.weton)}</td>
                    <td style="font-size:0.75rem">${esc(r.ringkasan)}</td>
                    <td><button type="button" class="admin-del-btn is-mini" data-del-ids="${esc(rid)}" title="Hapus log ini">Hapus</button></td>
                  </tr>`;
                })
                .join('')}
            </tbody>
          </table></div>`;

    body.innerHTML = `
      ${renderAdminKpiStrip()}
      <div class="admin-toolbar-box">
        <div class="admin-toolbar-top">
          <div class="admin-search-wrap">
            <input id="admin-log-search" class="admin-input" type="text" value="${esc(state.adminSearch)}" placeholder="Cari nama pengunjung, pasangan, topik, atau weton..." />
          </div>
          <div class="admin-toolbar-actions">
            <div class="side-switch">
              <button id="btn-view-grouped" type="button" class="side-tab ${isGrouped ? 'active' : ''}">Gabung Per Orang</button>
              <button id="btn-view-flat" type="button" class="side-tab ${!isGrouped ? 'active' : ''}">Tabel Baris</button>
            </div>
            ${
              selectedCount > 0
                ? `<button id="btn-delete-selected-logs" type="button" class="btn admin-del-selected-btn admin-sm-btn">Hapus Terpilih (${selectedCount})</button>`
                : ''
            }
            <button id="btn-export-csv" type="button" class="btn btn-outline-sky admin-sm-btn">CSV</button>
            <button id="btn-export-jsonl-admin" type="button" class="btn btn-outline-sky admin-sm-btn">JSONL (${recordsCount})</button>
            <button id="btn-clear-logs" type="button" class="btn btn-ghost admin-sm-btn">Hapus Semua</button>
          </div>
        </div>
      </div>

      ${logsContentHtml}
    `;

    $('btn-view-grouped').onclick = () => { state.adminLogView = 'grouped'; renderAdminBody(); };
    $('btn-view-flat').onclick = () => { state.adminLogView = 'flat'; renderAdminBody(); };
    $('admin-log-search').oninput = (e) => {
      state.adminSearch = e.target.value;
      renderAdminBody();
      const inp = $('admin-log-search');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    };
    body.querySelectorAll('.admin-grp-chk').forEach((chk) => {
      chk.onchange = () => {
        const ids = String(chk.dataset.groupIds || '').split(',').filter(Boolean);
        ids.forEach((id) => (chk.checked ? state.adminSelectedLogIds.add(id) : state.adminSelectedLogIds.delete(id)));
        renderAdminBody();
      };
    });
    body.querySelectorAll('.admin-row-chk').forEach((chk) => {
      chk.onchange = () => {
        const id = String(chk.dataset.logId || '');
        if (!id) return;
        if (chk.checked) state.adminSelectedLogIds.add(id);
        else state.adminSelectedLogIds.delete(id);
        renderAdminBody();
      };
    });
    const chkAllFlat = $('admin-chk-all-flat');
    if (chkAllFlat) {
      chkAllFlat.onchange = () => {
        filtered.slice(0, 80).forEach((r) => {
          const id = String(r.id || '');
          if (id) chkAllFlat.checked ? state.adminSelectedLogIds.add(id) : state.adminSelectedLogIds.delete(id);
        });
        renderAdminBody();
      };
    }
    body.querySelectorAll('[data-del-ids]').forEach((btn) => {
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const ids = String(btn.dataset.delIds || '').split(',').filter(Boolean);
        if (!ids.length) return;
        deleteVisitorLogsByIds(ids);
        ids.forEach((id) => state.adminSelectedLogIds.delete(id));
        renderAdminBody();
      };
    });
    $('btn-delete-selected-logs')?.addEventListener('click', () => {
      const ids = [...state.adminSelectedLogIds];
      if (!ids.length) return;
      deleteVisitorLogsByIds(ids);
      state.adminSelectedLogIds.clear();
      renderAdminBody();
    });
    $('btn-export-csv').onclick = () => {
      const blob = new Blob([exportVisitorLogsCsv()], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `riwayat-pengunjung-astra-naskah-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
    };
    $('btn-export-jsonl-admin').onclick = () => {
      const blob = new Blob([exportTrainingJsonl()], { type: 'application/x-ndjson;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `arsip-deterministik-astra-naskah-${new Date().toISOString().slice(0, 10)}.jsonl`;
      a.click();
    };
    $('btn-clear-logs').onclick = () => {
      clearVisitorLogs();
      state.adminSelectedLogIds.clear();
      renderAdminBody();
    };
    return;
  }

  if (state.adminTab === 'reviews') {
    const total = state.reviews.length;
    const avg = total ? (state.reviews.reduce((a, r) => a + (Number(r.rating) || 5), 0) / total).toFixed(1) : '5.0';
    body.innerHTML = `
      <div class="admin-box">
        <div class="admin-section-head">
          <div>
            <strong>Daftar Ulasan Pengunjung (${total} ulasan • Rata-rata ★ ${avg}/5.0)</strong>
            <div class="muted">Tersinkron otomatis dengan tabel <code>public.astra_public_reviews</code> di Supabase Cloud.</div>
          </div>
          <button id="btn-admin-refresh-rev" type="button" class="btn btn-outline-sky admin-sm-btn">↻ Muat Ulang Cloud</button>
        </div>
        <div class="admin-reviews-grid">
          ${state.reviews
            .map((r) => {
              const stars = '★'.repeat(r.rating || 5) + '☆'.repeat(Math.max(0, 5 - (r.rating || 5)));
              return `<article class="admin-review-item">
                <div class="admin-review-top">
                  <span class="review-stars">${stars}</span>
                  <span class="review-topic-badge ${reviewTopicBadgeClass(r.topic_tag)}">${esc(r.topic_tag || 'Umum')}</span>
                </div>
                <p class="admin-review-body">"${esc(r.comment)}"</p>
                <div class="admin-review-foot">
                  <strong>${esc(r.author_name)}</strong>
                  <span>${esc(r.author_role || 'Pengunjung Nusantara')}</span>
                </div>
              </article>`;
            })
            .join('')}
        </div>
      </div>
    `;
    $('btn-admin-refresh-rev').onclick = async () => {
      state.reviews = await fetchPublicReviews();
      renderReviewsSection();
      renderAdminBody();
    };
    return;
  }

  if (state.adminTab === 'themes') {
    const m = state.manifest;
    const saved = getSavedThemeOverride();
    const hasCustom = Boolean(getCustomFlowImage());
    const galleryItems = [
      { id: m.defaultTheme.id, label: 'Default 2D Kosmik', file: m.defaultTheme.file },
      ...(m.monthlyThemes || []).map((mo) => ({ id: `month-${mo.month}`, label: `Bulan ${mo.month}: ${mo.name.split(' — ')[0]}`, file: mo.file })),
      ...(m.majorEvents || [])
        .filter((e) => ['tahun-baru', 'kemerdekaan-ri', 'ophiuchus-window'].includes(e.id))
        .map((e) => ({ id: e.id, label: `Momen: ${e.name.split(' — ')[0]}`, file: e.file })),
    ];
    const artStock = listGoogleFlowArtStock();

    const allPrompts = [
      { group: 'Default', name: m.defaultTheme.label, file: m.defaultTheme.file, prompt: m.defaultTheme.googleFlowPrompt },
      ...(m.monthlyThemes || []).map((mo) => ({ group: `Bulan ${mo.month}`, name: mo.name, file: mo.file, prompt: mo.googleFlowPrompt })),
      ...(m.majorEvents || []).map((e) => ({ group: `Hari Besar (${e.match.start}→${e.match.end})`, name: e.name, file: e.file, prompt: e.googleFlowPrompt })),
    ];

    body.innerHTML = `
      <div class="admin-box admin-theme-hero">
        <div class="admin-section-head">
          <div>
            <strong>Kontrol Tema Latar 2D (Eksklusif Pengelola)</strong>
            <div class="muted">Tema aktif saat ini: <strong style="color:var(--accent-sky)">${esc(state.activeThemeMeta ? `${state.activeThemeMeta.category} — ${state.activeThemeMeta.theme.name || state.activeThemeMeta.theme.label}` : 'Otomatis')}</strong></div>
          </div>
          <div class="widget-row">
            <button id="btn-theme-auto" type="button" class="btn ${saved === 'auto' ? 'btn-primary' : 'btn-ghost'} admin-sm-btn">Otomatis (Hari Besar &gt; Bulan)</button>
            <label class="btn btn-outline-sky admin-sm-btn" style="cursor:pointer">
              Unggah Latar Kustom
              <input id="admin-flow-upload" type="file" accept="image/*" style="display:none" />
            </label>
            ${hasCustom ? '<button id="btn-clear-custom-flow" type="button" class="btn btn-ghost admin-sm-btn">Hapus Kustom</button>' : ''}
          </div>
        </div>
      </div>

      <div class="admin-box">
        <strong>1. Galeri Latar Bulanan &amp; Hari Besar (16 Aset 2D • Tanpa Teks &amp; Simbol Agama)</strong>
        <div class="theme-gallery-grid">
          ${galleryItems
            .map(
              (it) => `<button type="button" class="theme-thumb-card ${saved === it.id ? 'selected' : ''}" data-theme-id="${esc(it.id)}">
                <img class="theme-thumb-img" src="${esc(it.file)}" alt="${esc(it.label)}" loading="lazy" />
                <div class="theme-thumb-caption">${esc(it.label)}</div>
              </button>`
            )
            .join('')}
        </div>
      </div>

      <div class="admin-box">
        <strong>2. Stok Ilustrasi 2D Pojok Topik &amp; Kartu (${artStock.length} Aset)</strong>
        <div class="art-gallery-grid">
          ${artStock
            .filter((a) => a.category === 'Topik 2D')
            .map(
              (a) => `<div class="theme-thumb-card" style="cursor:default">
                <img class="art-thumb-img" src="${esc(a.file)}" alt="${esc(a.label)}" loading="lazy" />
                <div class="theme-thumb-caption">${esc(a.label.replace('Ilustrasi 2D ', ''))}</div>
              </div>`
            )
            .join('')}
        </div>
      </div>

      <details class="admin-box">
        <summary style="cursor:pointer;font-weight:700;color:var(--accent-sky)">Daftar 20 Prompt Google Flow 2D Siap Salin</summary>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">
          ${allPrompts
            .map(
              (p, idx) => `<div class="kv-box">
                <div class="card-head">
                  <strong>[${esc(p.group)}] ${esc(p.name)}</strong>
                  <button type="button" class="btn btn-outline-sky admin-sm-btn copy-flow-btn" data-idx="${idx}">Salin Prompt</button>
                </div>
                <div class="prompt-code font-mono" style="margin-top:6px">${esc(p.prompt)}</div>
              </div>`
            )
            .join('')}
        </div>
      </details>
    `;

    $('btn-theme-auto').onclick = async () => {
      saveThemeOverride('auto');
      await applyThemeBackdrop();
      renderAdminBody();
    };
    document.querySelectorAll('.theme-thumb-card[data-theme-id]').forEach((card) => {
      card.onclick = async () => {
        saveThemeOverride(card.dataset.themeId);
        saveCustomFlowImage(null);
        await applyThemeBackdrop();
        renderAdminBody();
      };
    });
    $('admin-flow-upload').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        saveCustomFlowImage(reader.result);
        await applyThemeBackdrop();
        renderAdminBody();
      };
      reader.readAsDataURL(file);
    };
    const clr = $('btn-clear-custom-flow');
    if (clr) {
      clr.onclick = async () => {
        saveCustomFlowImage(null);
        await applyThemeBackdrop();
        renderAdminBody();
      };
    }
    document.querySelectorAll('.copy-flow-btn').forEach((btn) => {
      btn.onclick = () => {
        navigator.clipboard?.writeText(allPrompts[Number(btn.dataset.idx)].prompt);
        btn.textContent = 'Tersalin';
        setTimeout(() => { btn.textContent = 'Salin Prompt'; }, 1400);
      };
    });
    return;
  }

  if (state.adminTab === 'kaedah') {
    const liveAudit = state.lastBundle ? auditBundleJurisprudence(state.lastBundle) : null;
    body.innerHTML = `
      <div class="admin-box">
        <div class="admin-section-head">
          <div>
            <strong>Plugin Kaedah &amp; Yurisprudensi 4 Kitab (Matan Syafi'i vs Takhrij Syafi'iyah)</strong>
            <div class="muted">Menjaga presisi 88%–99% dengan isolasi ketat per kitab dan prinsip jujur Tawaqquf.</div>
          </div>
          ${
            liveAudit
              ? `<span class="yur-confidence-pill">Audit Terakhir (${esc(state.lastBundle.displayName)}): ${liveAudit.precisionPct}%</span>`
              : ''
          }
        </div>
      </div>
      <div class="yur-corpus-grid">
        ${YURISPRUDENSI_CORPUS.map(
          (c) => `<article class="yur-precedent-card">
            <div class="card-head" style="gap:6px">
              <span class="glossary-card-origin">${esc(c.code)} • ${esc(c.category)}</span>
              <span class="yur-confidence-pill">${c.confidencePct}%</span>
            </div>
            <strong style="font-size:0.84rem">${esc(c.title)}</strong>
            <div style="font-size:0.74rem;line-height:1.45">${gl(c.kaedahProof)}</div>
          </article>`
        ).join('')}
      </div>
    `;
    return;
  }

  if (state.adminTab === 'settings') {
    const profiles = Object.values(listCanonicalProfiles());
    const supaCfg = getSupabaseConfig();
    body.innerHTML = `
      <div class="admin-two-col">
        <div class="admin-box">
          <strong>1. Mode Akurasi Naskah</strong>
          <div class="muted">Pilih apakah typo cetakan lama (1957/1994) diperbaiki otomatis atau ditampilkan mentah apa adanya.</div>
          <div class="admin-choice-stack">
            <button id="btn-rule-enh" type="button" class="admin-choice-btn ${state.ruleMode === 'enhanced' ? 'active' : ''}">
              <strong>Mode Disempurnakan (Rekomendasi)</strong>
              <span>Koreksi typo cetak + pemulihan arsip Bibliotheca Alexandrina &amp; Babon Jawa aktif.</span>
            </button>
            <button id="btn-rule-raw" type="button" class="admin-choice-btn ${state.ruleMode === 'raw' ? 'active' : ''}">
              <strong>Mode Cetakan Asli Mentah</strong>
              <span>Tampilkan persis cetakan fisik 1957/1994 termasuk halaman kosong &amp; salah cetak.</span>
            </button>
          </div>
        </div>

        <div class="admin-box">
          <strong>2. Keamanan PIN Ruang Pengelola</strong>
          <div class="muted">${isUsingDefaultAdminPin() ? 'Saat ini memakai PIN bawaan (astra2026). Anda dapat menggantinya ke PIN pribadi.' : 'PIN pribadi pengelola aktif (tersimpan aman sebagai hash SHA-256).'}</div>
          <div class="admin-inline-form">
            <input id="admin-new-pin" class="admin-input" type="password" placeholder="Ketik PIN baru (min. 4 karakter)..." />
            <button id="btn-save-pin" type="button" class="btn btn-primary admin-sm-btn">Simpan PIN</button>
          </div>
          <div id="pin-status-msg" class="muted" style="font-size:0.76rem"></div>
        </div>
      </div>

      <div class="admin-box">
        <div class="admin-section-head">
          <div>
            <strong>3. Koneksi Cloud Supabase — Project "Astra Naskah"</strong>
            <div class="muted">Project Ref <code>stauyohvqlridoylzxjb</code> (Singapore <code>ap-southeast-1</code>) • Publishable Key aman dengan RLS.</div>
          </div>
          <span class="badge ${supaCfg.disabled ? 'badge-gap' : 'badge-verbatim'}">${supaCfg.disabled ? 'Dijeda' : 'Terhubung Otomatis'}</span>
        </div>
        <div class="admin-two-col">
          <input id="supa-url-input" class="admin-input" type="text" value="${esc(supaCfg.url)}" placeholder="https://stauyohvqlridoylzxjb.supabase.co" />
          <input id="supa-key-input" class="admin-input" type="password" value="${esc(supaCfg.publishableKey)}" placeholder="sb_publishable_..." />
        </div>
        <div class="widget-row">
          <button id="btn-save-supa" type="button" class="btn btn-primary admin-sm-btn">Simpan &amp; Uji Koneksi</button>
          <button id="btn-clear-supa" type="button" class="btn btn-ghost admin-sm-btn">${supaCfg.disabled ? 'Aktifkan Default' : 'Jeda Sinkronisasi'}</button>
          <span id="supa-status-msg" class="muted" style="font-size:0.76rem"></span>
        </div>
      </div>

      <div class="admin-box">
        <strong>4. Kunci Ejaan Nama Khusus (${profiles.length} Profil Terkunci — Anti-Silap)</strong>
        <div class="admin-lock-grid">
          <input id="lock-latin" class="admin-input" type="text" placeholder="Nama Latin (cth. Muhammad)" />
          <input id="lock-jawi" class="admin-input font-jawi" type="text" dir="rtl" placeholder="Jawi/Arab (cth. محمد)" />
          <input id="lock-aksara" class="admin-input font-mono" type="text" placeholder="Aksara Nglegena (cth. ma, ha, ma, da)" />
          <button id="btn-add-lock" type="button" class="btn btn-outline-sky admin-sm-btn">${uiIcon('lock', 14)} <span>Kunci Ejaan</span></button>
        </div>
        ${
          profiles.length
            ? `<div class="table-scroll admin-table-wrap" style="margin-top:6px"><table class="data-table"><thead><tr><th>Nama</th><th>Jawi</th><th>Aksara Jawa</th><th>Aksi</th></tr></thead><tbody>
                ${profiles.map((p) => `<tr><td><strong>${esc(p.latinName)}</strong></td><td class="font-jawi">${esc(p.jawiScript)}</td><td class="font-mono">${esc((p.aksaraKeys || []).join(', '))}</td><td><button type="button" class="btn btn-ghost admin-sm-btn del-lock-btn" data-key="${esc(p.key)}">Hapus</button></td></tr>`).join('')}
              </tbody></table></div>`
            : ''
        }
      </div>
    `;

    $('btn-rule-enh').onclick = () => {
      state.ruleMode = 'enhanced';
      saveRuleMode('enhanced');
      if (state.hasResult) renderResults(false);
      renderAdminBody();
    };
    $('btn-rule-raw').onclick = () => {
      state.ruleMode = 'raw';
      saveRuleMode('raw');
      if (state.hasResult) renderResults(false);
      renderAdminBody();
    };
    $('btn-save-pin').onclick = async () => {
      const ok = await updateAdminPin($('admin-new-pin').value);
      $('pin-status-msg').textContent = ok ? '✓ PIN pengelola berhasil diperbarui.' : 'PIN minimal 4 karakter.';
      if (ok) $('admin-new-pin').value = '';
    };
    $('btn-save-supa').onclick = async () => {
      const saved = saveSupabaseConfig({
        url: $('supa-url-input').value,
        publishableKey: $('supa-key-input').value,
      });
      if (!saved.ok) {
        $('supa-status-msg').textContent = saved.error;
        return;
      }
      $('supa-status-msg').textContent = 'Menguji koneksi ke Supabase Astra Naskah...';
      const test = await testSupabaseConnection();
      $('supa-status-msg').textContent = test.message;
    };
    $('btn-clear-supa').onclick = () => {
      if (supaCfg.disabled) saveSupabaseConfig({ url: '', publishableKey: '', disabled: false });
      else saveSupabaseConfig({ url: '', publishableKey: '', disabled: true });
      renderAdminBody();
    };
    $('btn-add-lock').onclick = () => {
      const latin = $('lock-latin').value.trim();
      if (!latin) return;
      lockCanonicalProfile({
        latinName: latin,
        jawiScript: $('lock-jawi').value.trim() || latinToJawi(latin).script,
        aksaraKeys: parseAksaraJawaNglegena($('lock-aksara').value.trim() || latin).keys,
      });
      renderAdminBody();
    };
    document.querySelectorAll('.del-lock-btn').forEach((btn) => {
      btn.onclick = () => {
        deleteCanonicalProfile(btn.dataset.key);
        renderAdminBody();
      };
    });
    return;
  }

  body.innerHTML = `<div class="admin-box"><div class="muted">Memuat modul uji akurasi otomatis...</div></div>`;
  import('../tests/golden-tests.js').then(({ runAllGoldenTests }) => {
    if (state.adminTab !== 'tests') return;
    const report = runAllGoldenTests();
    body.innerHTML = `
      <div class="admin-box" style="border-color:${report.failed === 0 ? 'var(--emerald)' : 'var(--rose)'}">
        <div class="admin-section-head">
          <div>
            <strong style="color:${report.failed === 0 ? 'var(--emerald)' : 'var(--rose)'};font-size:0.96rem">
              HASIL VERIFIKASI OTOMATIS: ${report.passed} / ${report.total} LULUS (${report.failed} gagal)
            </strong>
            <div class="muted">Menguji seluruh contoh hitungan verbatim 4 kitab terisolasi, pemulihan arsip, kalender Jawa 1945 &amp; 2026, Manāzil Al-Bīrūnī &amp; Al-Ṣūfī, serta Ophiuchus IAU.</div>
          </div>
          <span class="badge ${report.failed === 0 ? 'badge-verbatim' : 'badge-gap'}">${report.failed === 0 ? '100% AKURAT' : 'PERLU CEK'}</span>
        </div>
      </div>
      <div class="table-scroll admin-table-wrap">
        <table class="data-table">
          <thead><tr><th>Status</th><th>Kelompok</th><th>Pengujian</th><th>Hasil Terverifikasi</th></tr></thead>
          <tbody>
            ${report.results
              .map(
                (r) => `<tr>
                  <td style="white-space:nowrap;color:${r.pass ? 'var(--emerald)' : 'var(--rose)'};font-weight:700">${r.pass ? '✓ LULUS' : '✕ GAGAL'}</td>
                  <td style="white-space:nowrap">${esc(r.group)}</td>
                  <td>${esc(r.name)}</td>
                  <td class="font-mono" style="font-size:0.74rem">${esc(r.detail)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  });
}

// ============================================================
// MAIN 2-TAB VIEW ROUTER (Intip Naskah | 4 Kitab & Adab Bijak) + True Lazy-Load Dev Quiz!
// ============================================================
function switchMainView(viewId) {
  hideFloatingTip();
  state.activeView = ['intip', 'kuis-arena', 'kitab-adab'].includes(viewId) ? viewId : 'intip';
  ['intip', 'kuis-arena', 'kitab-adab'].forEach((id) => {
    const pane = $(`view-${id}`);
    if (pane) pane.classList.toggle('hidden', id !== state.activeView);
  });
  document.querySelectorAll('#main-nav-tabs .main-nav-btn, #btn-quiz-dev-dot').forEach((btn) => {
    const active = btn.dataset.view === state.activeView;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  if (state.activeView === 'kitab-adab') renderKitabAdabView();
  if (state.activeView === 'kuis-arena') {
    const mount = $('kuis-arena-mount');
    if (mount) {
      if (!state.quizArenaCtrl) {
        mount.innerHTML = `<div class="glass" style="padding:28px;text-align:center"><span class="muted">Memuat modul pratinjau Kuis &amp; Papan Juara sesuai permintaan...</span></div>`;
        import('./core/quiz-arena-ui.js').then(({ createIslamicQuizArenaController }) => {
          if (!state.quizArenaCtrl) state.quizArenaCtrl = createIslamicQuizArenaController(mount);
          state.quizArenaCtrl.mount();
        });
      } else {
        state.quizArenaCtrl.mount();
      }
    }
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================
// TAB 2: 3 KITAB & ADAB BIJAK (Visual Museum Gallery — Ringkas, Padat, Tanpa Bacot!)
// ============================================================
const KITAB_COMPACT_META = Object.freeze({
  'bintang-dua-belas': {
    shortAuthor: 'Abi Ma\'syar al-Falaki • Penang 1957',
    tags: ['12 Buruj', 'Aksara Jawi', 'Nama Masyhur'],
    oneLine: 'Cermin watak lewat huruf Jawi & 12 rasi—bukan penentu nasib di luar kuasa Allah.',
  },
  'tajul-muluk': {
    shortAuthor: 'Almuarif Penang • Pembuka Sirāj al-Ẓalām (Tgk. Chik Kuta Karang, Aceh 1849)',
    tags: ['28 Huruf Arab', 'Sirāj al-Ẓalām 1266 H', 'Ketika Lima'],
    oneLine: 'Dihimpun Haji Ismail Aceh memuat Sirāj al-Ẓalām (hlm. 4–5); kearifan tata waktu & kehati-hatian Melayu-Aceh.',
  },
  'betaljemur-adammakna': {
    shortAuthor: 'KPH Cakraningrat • Keraton Yogyakarta',
    tags: ['Weton & Wuku', 'Pal Srigati', '337 Pasal'],
    oneLine: 'Ilmu titen Jawa untuk mawas diri & menjaga harmoni keluarga, bukan takhayul.',
  },
});

function renderKitabAdabView() {
  const host = $('kitab-adab-mount');
  if (!host) return;
  const isEn = getLang() === 'en';
  const enKitabMeta = {
    'bintang-dua-belas': {
      shortAuthor: 'Abi Ma\'syar al-Falaki ✦ Persama Press Penang 1957 (104 pp.)',
      tags: ['Jawi Abjad p. 3', 'Calling Name Priority', '12 Buruj & 36 Decans'],
      oneLine: 'Read as a mirror of self-awareness and social prudence—never as an absolute decree.',
    },
    'tajul-muluk': {
      shortAuthor: 'Almuarif Penang (149 pp.) ✦ Opens with Sirāj al-Ẓalām (Aceh 1849)',
      tags: ['28 Arabic Letters', 'Sirāj al-Ẓalām 1266 H', '45-Pair Matrix'],
      oneLine: 'Includes Teungku Chik Kuta Karang\'s opening treatise (pp. 4–5), kept strictly isolated from print errata.',
    },
    'betaljemur-adammakna': {
      shortAuthor: 'KPH Cakraningrat ✦ Ir. Wibatsu Harianto 1994 (261 pp.)',
      tags: ['4 Neptu Tables', '11 Marriage Formulas', '108-Yr Pal Srigati'],
      oneLine: 'Treated as Nusantara cultural wisdom to plan thoughtfully alongside prayer and good character.',
    },
  };
  const enAdabPillars = [
    { num: '01', title: 'Cultural Mirror, Never Destiny', body: 'Only Allah holds absolute knowledge of the unseen and decrees fate. Use classical readings purely for reflection.' },
    { num: '02', title: 'Strict Isolation Across 4 Classics', body: 'Each manuscript keeps its own alphabet, Neptu table, lunar stations, and math rules—never blended or distorted.' },
    { num: '03', title: 'Honest Transparency on Source Gaps', body: 'Whenever an ancient print has a missing page or typo, it is flagged openly—never fabricated.' },
    { num: '04', title: 'Faith, Reason & Kindness First', body: 'A joyful home and blessed livelihood grow from sincere prayer, wisdom, effort, and mutual respect.' },
  ];

  const manazilCardHtml = `<article class="kitab-cover-card glass" style="border-top:3px solid #818cf8">
    <div class="kitab-cover-frame">
      <img src="./assets/covers/cover-al-biruni-manazil.jpg" alt="${isEn ? 'Original 1307 CE manuscript folio of Al-Bīrūnī Al-Āthār al-Bāqiyah (University of Edinburgh MS Or. 161, f.1r)' : 'Folio asli Manuskrip 1307 M Al-Āthār al-Bāqiyah Al-Bīrūnī (University of Edinburgh MS Or. 161, f.1r)'}" class="kitab-cover-img" loading="lazy" />
    </div>
    <div>
      <h3 class="card-title" style="font-size:1.02rem">${isEn ? 'Manāzil al-Qamar — Al-Bīrūnī' : 'Kitab Manāzil al-Qamar — Al-Bīrūnī'}</h3>
      <div class="muted" style="font-size:0.74rem;margin-top:2px">${isEn ? 'Al-Āthār al-Bāqiyah (1000 CE, Edinburgh MS Or. 161 f.1r 1307 CE) & Al-Tafhīm (1029 CE)' : 'Al-Āthār al-Bāqiyah (1000 M, Manuskrip Edinburgh Or. 161 f.1r 1307 M) & Al-Tafhīm (1029 M)'}</div>
    </div>
    <div class="kitab-tags-row">
      ${(isEn ? ['MS Edinburgh 1307 CE', '28 Lunar Stations', 'Table pp. 351–352'] : ['Manuskrip 1307 M', '28 Stasiun Bulan', 'Tabel hlm. 351–352']).map((tg) => `<span class="kitab-tag-chip">${esc(tg)}</span>`).join('')}
    </div>
    <p class="kitab-wise-line">${isEn ? 'Audited row-by-row from Al-Bīrūnī\'s original lunar station tables, honoring Qur\'anic timekeeping (36:39) with true orbital astronomy.' : 'Diaudit baris demi baris dari tabel asli Al-Bīrūnī (hlm. 351–352) yang memadukan tadabbur QS. Yasin:39 dengan astronomi orbit Bulan riil.'}</p>
  </article>`;

  host.innerHTML = `
    <div class="kitab-covers-grid">
      ${THREE_KITABS_PROFILE.map((k) => {
        const cm = isEn
          ? (enKitabMeta[k.id] || KITAB_COMPACT_META[k.id])
          : (KITAB_COMPACT_META[k.id] || { shortAuthor: k.edition, tags: [], oneLine: k.wiseUsage });
        return `<article class="kitab-cover-card glass" style="border-top:3px solid ${k.accent}">
          <div class="kitab-cover-frame">
            <img src="${esc(k.coverFile)}" alt="${isEn ? 'Original cover of' : 'Sampul asli'} ${esc(k.title)}" class="kitab-cover-img" loading="lazy" />
          </div>
          <div>
            <h3 class="card-title" style="font-size:1.02rem">${esc(k.title)}</h3>
            <div class="muted" style="font-size:0.74rem;margin-top:2px">${esc(cm.shortAuthor)}</div>
          </div>
          <div class="kitab-tags-row">
            ${cm.tags.map((tg) => `<span class="kitab-tag-chip">${esc(tg)}</span>`).join('')}
          </div>
          <p class="kitab-wise-line">${esc(cm.oneLine)}</p>
        </article>`;
      }).join('')}
      ${manazilCardHtml}
    </div>

    <div class="adab-compact-bar" style="margin-top:12px">
      ${(isEn ? enAdabPillars : ANTI_SYIRIK_PILLARS).map(
        (p) => `<div class="adab-chip-card">
          <span class="adab-num-badge">${esc(p.num)}</span>
          <div class="adab-copy">
            <strong class="adab-title">${esc(p.title)}</strong>
            <span class="adab-desc">${esc(p.body.split('.')[0])}.</span>
          </div>
        </div>`
      ).join('')}
    </div>
  `;
}

// ============================================================
// AUTOTUTOR.PRO-STYLE PUBLIC VISITOR REVIEWS (ABOVE GLOSSARY!)
// ============================================================
// Distinct per-topic badge color resolver (NOT all blue!)
function reviewTopicBadgeClass(tag) {
  const s = String(tag || '').toLowerCase();
  if (/jodoh|pasangan|couple|match/.test(s)) return 'rtb-jodoh';
  if (/rezeki|karier|nasib|fortune|career/.test(s)) return 'rtb-rezeki';
  if (/hari baik|hajat|date|direction/.test(s)) return 'rtb-haribaik';
  if (/langit|bintang 13|real sky|astronomi/.test(s)) return 'rtb-langit';
  if (/manazil|manāzil|bulan|lunar/.test(s)) return 'rtb-manazil';
  if (/nama anak|bayi|baby/.test(s)) return 'rtb-anak';
  if (/tanya|cepat|oracle|quick/.test(s)) return 'rtb-tanya';
  if (/profil|watak|profile/.test(s)) return 'rtb-profil';
  return 'rtb-umum';
}

function openReviewsModal(singleReview = null) {
  const titleEl = $('reviews-modal-title');
  const bodyEl = $('reviews-modal-body');
  if (!titleEl || !bodyEl) return;
  if (singleReview) {
    titleEl.textContent = `Ulasan dari ${singleReview.author_name}`;
    const stars = '★'.repeat(singleReview.rating || 5) + '☆'.repeat(Math.max(0, 5 - (singleReview.rating || 5)));
    bodyEl.innerHTML = `
      <div class="reader-section">
        <div class="review-card-top">
          <span class="review-stars" style="font-size:1rem">${stars}</span>
          <span class="review-topic-badge ${reviewTopicBadgeClass(singleReview.topic_tag)}">${esc(singleReview.topic_tag || 'Umum')}</span>
        </div>
        <p class="reader-text" style="margin-top:8px">"${esc(singleReview.comment)}"</p>
        <div class="muted" style="font-size:0.76rem;margin-top:6px"><strong>${esc(singleReview.author_name)}</strong> ✦ ${esc(singleReview.author_role || 'Pengunjung Nusantara')}</div>
      </div>
    `;
  } else {
    titleEl.textContent = `Semua Ulasan Pengunjung (${state.reviews.length})`;
    bodyEl.innerHTML = state.reviews
      .map((r) => {
        const stars = '★'.repeat(r.rating || 5) + '☆'.repeat(Math.max(0, 5 - (r.rating || 5)));
        return `<div class="reader-section">
          <div class="review-card-top">
            <span class="review-stars">${stars}</span>
            <span class="review-topic-badge ${reviewTopicBadgeClass(r.topic_tag)}">${esc(r.topic_tag || 'Umum')}</span>
          </div>
          <p class="reader-text" style="font-size:0.84rem">"${esc(r.comment)}"</p>
          <div class="muted" style="font-size:0.72rem"><strong>${esc(r.author_name)}</strong> ✦ ${esc(r.author_role || 'Pengunjung Nusantara')}</div>
        </div>`;
      })
      .join('');
  }
  $('modal-reviews').classList.remove('hidden');
}

function renderReviewsSection() {
  const host = $('reviews-section');
  if (!host) return;
  const isEn = getLang() === 'en';
  const total = state.reviews.length;
  const avg = total
    ? (state.reviews.reduce((a, r) => a + (Number(r.rating) || 5), 0) / total).toFixed(1)
    : '5.0';
  const perPage = 3;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const curPage = state.reviewPage % totalPages;
  const slice = state.reviews.slice(curPage * perPage, curPage * perPage + perPage);

  host.innerHTML = `
    <div class="reviews-head">
      <div class="reviews-title-row">
        <span class="eyebrow-pill" style="margin:0">${isEn ? 'VISITOR REVIEWS' : 'ULASAN PENGUNJUNG'}</span>
        <strong style="font-size:0.9rem">${isEn ? 'Community Impressions' : 'Cerita &amp; Kesan Pengguna'}</strong>
        <span class="reviews-rating-pill">★ ${avg} / 5.0 <span style="opacity:0.75;font-weight:600">(${total} ${isEn ? 'reviews' : 'ulasan'})</span></span>
      </div>
      <div class="reviews-actions">
        ${total > 3 ? `<button id="btn-rev-next" type="button" class="btn btn-ghost" style="padding:4px 10px;font-size:0.73rem" title="${isEn ? 'View next 3 reviews' : 'Lihat 3 ulasan berikutnya'}">${isEn ? '↻ Next' : '↻ Geser'}</button>` : ''}
        <button id="btn-rev-all" type="button" class="btn btn-ghost" style="padding:4px 10px;font-size:0.73rem">${isEn ? 'All' : 'Semua'}</button>
        <button id="btn-rev-toggle" type="button" class="btn btn-outline-sky" style="padding:5px 12px;font-size:0.74rem" aria-expanded="${state.reviewComposerOpen}">
          ${state.reviewComposerOpen ? (isEn ? '✕ Close' : '✕ Tutup Form') : `${uiIcon('pencil', 13)} <span>${isEn ? 'Write Review' : 'Tulis Ulasan'}</span>`}
        </button>
      </div>
    </div>

    <div class="reviews-grid">
      ${slice
        .map((r, i) => {
          const stars = '★'.repeat(r.rating || 5) + '☆'.repeat(Math.max(0, 5 - (r.rating || 5)));
          return `<button type="button" class="review-card" data-rev-idx="${curPage * perPage + i}">
            <div class="review-card-top">
              <span class="review-stars" aria-label="${r.rating}/5">${stars}</span>
              <span class="review-topic-badge ${reviewTopicBadgeClass(r.topic_tag)}">${esc(r.topic_tag || (isEn ? 'General' : 'Umum'))}</span>
            </div>
            <p class="review-quote">"${esc(r.comment)}"</p>
            <div class="review-author-line">
              <strong>${esc(r.author_name)}</strong>
              <span>${esc(r.author_role || 'Nusantara')}</span>
            </div>
          </button>`;
        })
        .join('')}
    </div>

    ${
      state.reviewComposerOpen
        ? `<form id="astra-review-form" class="review-composer" novalidate>
            <div class="reviews-head">
              <strong style="font-size:0.84rem">${isEn ? 'Share Your Review' : 'Tulis Ulasan Anda'} <span class="opt-tag" style="margin-left:4px">${isEn ? 'Appears Live' : 'Langsung Tampil'}</span></strong>
              <div class="review-star-picker" role="radiogroup" aria-label="${isEn ? 'Select rating' : 'Pilih bintang'}">
                ${[1, 2, 3, 4, 5]
                  .map(
                    (n) => `<button type="button" class="rev-star-btn ${n <= state.reviewStar ? 'lit' : ''}" data-rev-star="${n}" aria-label="${n} stars">★</button>`
                  )
                  .join('')}
                <span class="font-mono" style="font-size:0.72rem;font-weight:700;margin-left:4px;color:var(--amber)">${state.reviewStar}/5</span>
              </div>
            </div>
            <div class="review-composer-grid">
              <input id="rev-inp-name" type="text" maxlength="60" placeholder="${isEn ? 'Your Name (e.g. Budi Santoso)' : 'Nama Anda (cth. Budi Santoso)'}" required />
              <input id="rev-inp-role" type="text" maxlength="60" placeholder="${isEn ? 'City / Role (e.g. Banda Aceh)' : 'Kota / Profesi (cth. Yogyakarta)'}" />
              <select id="rev-inp-topic">
                <option value="Umum" selected>${isEn ? 'General (Whole Website)' : 'Umum (Keseluruhan Web)'}</option>
                ${INTENTS.map((it) => `<option value="${esc(it.name)}">${esc(getIntentCopy(it.id).name || it.name)}</option>`).join('')}
              </select>
            </div>
            <div class="review-composer-row">
              <input id="rev-inp-comment" type="text" maxlength="500" placeholder="${isEn ? 'Share your experience using Astra Naskah (polite, no links)...' : 'Bagikan kesan Anda memakai Astra Naskah (santun, tanpa tautan)...'}" required />
              <button id="btn-rev-submit" type="submit" class="btn btn-primary" ${state.reviewSubmitting ? 'disabled' : ''}>${state.reviewSubmitting ? (isEn ? 'Sending...' : 'Mengirim...') : (isEn ? 'Post Review' : 'Kirim Ulasan')}</button>
            </div>
            ${state.reviewStatusMsg ? `<div style="font-size:0.76rem;font-weight:600;color:${state.reviewStatusOk ? 'var(--emerald)' : 'var(--rose)'}">${esc(state.reviewStatusMsg)}</div>` : ''}
          </form>`
        : `<div class="reviews-foot">
            <span class="muted" style="font-size:0.71rem">${isEn ? 'Click any review card to read in full, or share your own experience.' : 'Klik kartu ulasan untuk membaca penuh, atau bagikan pengalaman Anda.'}</span>
          </div>`
    }
  `;

  const nextBtn = $('btn-rev-next');
  if (nextBtn) {
    nextBtn.onclick = () => {
      state.reviewPage = (state.reviewPage + 1) % totalPages;
      renderReviewsSection();
    };
  }
  const allBtn = $('btn-rev-all');
  if (allBtn) allBtn.onclick = () => openReviewsModal(null);

  const toggleBtn = $('btn-rev-toggle');
  if (toggleBtn) {
    toggleBtn.onclick = () => {
      state.reviewComposerOpen = !state.reviewComposerOpen;
      state.reviewStatusMsg = '';
      renderReviewsSection();
      if (state.reviewComposerOpen) setTimeout(() => $('rev-inp-name')?.focus(), 80);
    };
  }

  host.querySelectorAll('[data-rev-idx]').forEach((card) => {
    card.onclick = () => {
      const r = state.reviews[Number(card.dataset.revIdx)];
      if (r) openReviewsModal(r);
    };
  });

  host.querySelectorAll('[data-rev-star]').forEach((btn) => {
    btn.onclick = () => {
      state.reviewStar = Number(btn.dataset.revStar) || 5;
      renderReviewsSection();
    };
  });

  const revForm = $('astra-review-form');
  if (revForm) {
    revForm.onsubmit = async (e) => {
      e.preventDefault();
      state.reviewSubmitting = true;
      state.reviewStatusMsg = '';
      const payload = {
        authorName: $('rev-inp-name')?.value || '',
        authorRole: $('rev-inp-role')?.value || '',
        topicTag: $('rev-inp-topic')?.value || 'Umum',
        rating: state.reviewStar,
        comment: $('rev-inp-comment')?.value || '',
      };
      renderReviewsSection();
      const res = await submitPublicReview(payload);
      state.reviewSubmitting = false;
      if (res.ok && res.review) {
        state.reviews = [res.review, ...state.reviews];
        state.reviewPage = 0;
        state.reviewStatusOk = true;
        state.reviewStatusMsg = res.syncedCloud
          ? 'Terima kasih! Ulasan Anda sudah tersimpan ke cloud & langsung tampil.'
          : 'Terima kasih! Ulasan Anda langsung tampil pada sesi ini.';
        state.reviewComposerOpen = false;
      } else {
        state.reviewStatusOk = false;
        state.reviewStatusMsg = res.error || 'Gagal mengirim ulasan.';
      }
      renderReviewsSection();
    };
  }
}

// ============================================================
// COMPACT ALLURING MINI TOKOH & ARTIS TEASER STRIP (INSIDE INTIP NASKAH!)
// ============================================================
const MINI_ACCENTS = [
  { accent: '#38bdf8', bg: 'rgba(56, 189, 248, 0.10)' },
  { accent: '#f472b6', bg: 'rgba(244, 114, 182, 0.10)' },
  { accent: '#34d399', bg: 'rgba(52, 211, 153, 0.10)' },
  { accent: '#fbbf24', bg: 'rgba(251, 191, 36, 0.10)' },
  { accent: '#c084fc', bg: 'rgba(192, 132, 252, 0.10)' },
  { accent: '#2dd4bf', bg: 'rgba(45, 212, 191, 0.10)' },
];

function loadFigureIntoMainCard(fig) {
  if (!fig) return;
  // Prioritize LATEST/ACTIVE name (e.g. Muhammad Ali over Cassius Clay; Lalisa Manobal over Pranpriya; Nabi Muhammad + Ahmad)!
  const primaryName = String(fig.latestName || fig.fullName || fig.famousName || '').trim();
  const altList = [];
  const pushAlt = (n) => {
    const t = String(n || '').trim();
    if (t && t.toLowerCase() !== primaryName.toLowerCase() && !altList.some((x) => x.toLowerCase() === t.toLowerCase())) {
      altList.push(t);
    }
  };
  if (Array.isArray(fig.alternateNames)) {
    for (const a of fig.alternateNames) pushAlt(a);
  }
  // If 2-name artist has distinct famousName vs fullName (e.g. Bergek vs Zuhdi, Ariel vs Nazril Irham), expose clean 2-variant switch!
  if (altList.length === 0 && fig.famousName && fig.fullName && fig.famousName.toLowerCase() !== fig.fullName.toLowerCase()) {
    pushAlt(fig.famousName);
  }

  // ZERO PERTINGGAL: Build a temporary preview form object WITHOUT mutating state.form!
  // Your own typed form inputs remain 100% untouched so you never have to erase the figure's name!
  const previewForm = {
    ...state.form,
    name: primaryName,
    famousName: fig.famousName && fig.famousName !== primaryName ? fig.famousName : '',
    alternateNames: altList,
    approxDate: Boolean(fig.approxDate),
    mother: fig.motherName || '',
    father: fig.fatherName || '',
    gender: fig.gender || 'L',
    birthDate: fig.birthDate,
    afterAsar: false,
    jawiCustom: '',
    tajulCustom: '',
    motherJawiCustom: '',
    motherTajulCustom: '',
    fatherTajulCustom: '',
  };
  const specs = buildVariantCardSpecs(previewForm, 'profil');
  state.variantSpecs = specs;
  state.activeVariantIdx = 0;
  state.variantBaseForm = previewForm;
  state.variantIntent = 'profil';
  state.cardSide = 'front';

  const bundle = computeIsolatedBundle(previewForm, {
    intentOverride: 'profil',
    variantSpec: specs[0],
  });
  bundle.figureMeta = fig;
  // Tokoh preview: ZERO Anti-Syirik toast & keep Penjabaran Lengkap 4 Kitab hidden until clicked!
  displayBundleResult(bundle, { showToast: false, isTokohPreview: true });
  $('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Reusable Special Floating Full-Text Preview Card (readable full details BEFORE clicking any compact card or suggestion!)
let _smartPreviewEl = null;
function ensureSmartPreviewEl() {
  if (!_smartPreviewEl) {
    _smartPreviewEl = document.createElement('div');
    _smartPreviewEl.id = 'astra-smart-preview';
    _smartPreviewEl.className = 'astra-smart-preview';
    _smartPreviewEl.setAttribute('role', 'tooltip');
    document.body.appendChild(_smartPreviewEl);
    window.addEventListener('scroll', hideSmartFigurePreview, { passive: true });
  }
  return _smartPreviewEl;
}

function hideSmartFigurePreview() {
  if (_smartPreviewEl) _smartPreviewEl.classList.remove('is-open');
}

function showSmartFigurePreview(fig, anchorEl) {
  if (!fig || !anchorEl) return;
  const el = ensureSmartPreviewEl();
  const isEn = getLang() === 'en';
  const acc = getFigureAccuracyBadge(fig);
  const cal = resolveCalendarContext(fig.birthDate, '10:00');
  const alts = [
    ...(Array.isArray(fig.alternateNames) ? fig.alternateNames : []),
    ...(fig.fullName && fig.fullName !== fig.famousName ? [fig.fullName] : []),
  ].filter((x, i, arr) => x && x !== fig.famousName && arr.indexOf(x) === i);
  const parentLine = fig.motherName && fig.fatherName
    ? `<strong>Ibu:</strong> ${esc(fig.motherName)} ✦ <strong>Ayah:</strong> ${esc(fig.fatherName)}`
    : fig.motherName
      ? `<strong>Ibu:</strong> ${esc(fig.motherName)} <span class="muted">(Ayah opsional)</span>`
      : fig.fatherName
        ? `<strong>Ayah:</strong> ${esc(fig.fatherName)} <span class="muted">(Ibu belum tercatat — Bintang 12 &amp; Lauh tidak dihitung)</span>`
        : `<span class="muted">Nama Ibu &amp; Ayah belum tercatat — hanya Betaljemur, Manāzil &amp; Kalender Tajul Muluk yang dihitung.</span>`;

  el.innerHTML = `
    <div class="asp-head">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        ${renderFigure2DVectorAvatar({ category: fig.category || '', gender: fig.gender, name: fig.famousName, accent: '#38bdf8', vp: fig.vp || '' })}
        <div style="min-width:0">
          <div class="asp-name">${esc(fig.famousName)}</div>
          ${alts.length ? `<div class="asp-alt">${isEn ? 'Other name:' : 'Nama lahir / lain:'} ${esc(alts.join(' ✦ '))}</div>` : ''}
        </div>
      </div>
      <span class="acc-badge ${acc.cls}">${renderAccuracyEmblemSvg(acc.code)}<span>${esc(isEn ? acc.shortEn : acc.shortId)}</span></span>
    </div>
    <div class="asp-era">${esc(String(fig.era || fig.category || '').replace(/•/g, '✦'))}</div>
    <div class="asp-meta">
      <div><strong>${isEn ? 'Birth:' : 'Lahir:'}</strong> ${esc(formatIndonesianDate(fig.birthDate))} ✦ ${esc(cal.javanese.wetonLabel)}${fig.approxDate ? ' <em>(perkiraan tradisi)</em>' : ''}</div>
      <div>${parentLine}</div>
    </div>
    <div class="asp-hint">${isEn ? 'Click to open full 4-book poster card →' : 'Klik untuk membuka kartu 4 kitab lengkap →'}</div>
  `;

  el.classList.add('is-open');
  const rect = anchorEl.getBoundingClientRect();
  const pw = el.offsetWidth || 320;
  const ph = el.offsetHeight || 160;
  let left = rect.left + (rect.width - pw) / 2;
  left = Math.max(12, Math.min(window.innerWidth - pw - 12, left));
  let top = rect.top - ph - 10;
  if (top < 12) top = Math.min(window.innerHeight - ph - 12, rect.bottom + 10);
  el.style.left = `${Math.round(left)}px`;
  el.style.top = `${Math.round(top)}px`;
}

function renderTokohTeaserStrip() {
  const host = $('tokoh-teaser-section');
  if (!host) return;
  hideSmartFigurePreview();
  const allFigures = getAllVerifiedFigures();
  const visibleSlice = state.empTop10.slice(0, 5);
  const isEn = getLang() === 'en';

  const openManualFormWithName = (nameQuery) => {
    const clean = String(nameQuery || '').trim();
    state.empSearchError = '';
    if (clean) {
      state.form.name = clean;
      state.form.famousName = '';
      state.form.nameJawi = '';
      state.form.nameTajul = '';
      state.form.mother = '';
      state.form.motherJawi = '';
      state.form.motherTajul = '';
      state.form.father = '';
      state.form.fatherTajul = '';
    }
    state.intent = 'profil';
    if (typeof switchMainView === 'function') switchMainView('intip');
    renderIntentCards();
    renderForm();
    const formPanel = $('simple-form-panel');
    const nameInp = $('f-name');
    const scrollTarget = nameInp?.closest('.field') || formPanel;
    scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => {
      const inp = $('f-name');
      if (inp) {
        inp.focus({ preventScroll: true });
        try {
          const len = inp.value.length;
          inp.setSelectionRange(len, len);
        } catch {}
        inp.classList.remove('field-focus-pulse');
        void inp.offsetWidth;
        inp.classList.add('field-focus-pulse');
        setTimeout(() => inp.classList.remove('field-focus-pulse'), 1800);
      }
    }, 360);
  };

  host.innerHTML = `
    <div class="tokoh-teaser-head">
      <div class="tokoh-teaser-title">
        <span class="eyebrow-pill" style="margin:0">${esc(t('tokohEyebrow'))}</span>
        <span>${esc(t('tokohTitle'))}</span>
      </div>
      <form id="tokoh-quick-search" class="tokoh-inline-search">
        <div class="live-suggest-wrap">
          <input id="tokoh-search-input" type="text" value="${esc(state.empSearchQuery)}" placeholder="${esc(t('tokohSearchPh'))}" autocomplete="off" spellcheck="false" />
          <div id="tokoh-suggest-dropdown" class="live-suggest-menu hidden" role="listbox" aria-label="Saran Tokoh Tervalidasi"></div>
        </div>
        <button type="submit" class="btn btn-outline-sky" style="padding:5px 11px;font-size:0.74rem">${esc(t('tokohSearchBtn'))}</button>
        <button id="btn-shuffle-mini" type="button" class="btn btn-ghost" style="padding:5px 10px;font-size:0.74rem" title="Acak tokoh baru dari ${allFigures.length.toLocaleString('id-ID')} tokoh tervalidasi">${esc(t('tokohShuffle'))}</button>
      </form>
    </div>
    ${state.empSearchError ? `<div class="muted" style="font-size:0.75rem;margin:4px 0 8px">${esc(state.empSearchError)}</div>` : ''}
    <div class="tokoh-mini-grid">
      ${visibleSlice
        .map((f, idx) => {
          const pal = MINI_ACCENTS[idx % MINI_ACCENTS.length];
          const eraParts = String(f.era || '').split(/[•✦]/);
          const shortRole = (eraParts[1] || f.category || 'Tokoh').trim().split('&')[0].trim();
          const acc = getFigureAccuracyBadge(f);
          return `<button type="button" class="tokoh-mini-card" data-mini-fig="${esc(f.id)}" style="--mini-accent:${pal.accent};--mini-bg:${pal.bg}">
            <div class="tokoh-mini-top">
              ${renderFigure2DVectorAvatar({ category: f.category || shortRole, gender: f.gender, name: f.famousName, accent: pal.accent, vp: f.vp || '' })}
              <div class="tokoh-mini-meta">
                <div class="tokoh-mini-name">${esc(f.famousName)}</div>
                <div class="tokoh-mini-role">${esc(shortRole)}</div>
              </div>
            </div>
            <div class="tokoh-mini-hook">
              <span class="acc-badge ${acc.cls}">${renderAccuracyEmblemSvg(acc.code)}<span>${esc(isEn ? acc.shortEn : acc.shortId)}</span></span>
              <span>${isEn ? 'Peek →' : 'Intip →'}</span>
            </div>
          </button>`;
        })
        .join('')}
    </div>
  `;

  host.querySelectorAll('[data-mini-fig]').forEach((btn) => {
    const fig = allFigures.find((f) => f.id === btn.dataset.miniFig);
    btn.onclick = () => {
      hideSmartFigurePreview();
      loadFigureIntoMainCard(fig);
    };
    btn.addEventListener('mouseenter', () => showSmartFigurePreview(fig, btn));
    btn.addEventListener('focus', () => showSmartFigurePreview(fig, btn));
    btn.addEventListener('mouseleave', hideSmartFigurePreview);
    btn.addEventListener('blur', hideSmartFigurePreview);
  });

  // Instant offline-ready autocomplete dropdown across all 25,000+ unique verified figures!
  const searchInp = $('tokoh-search-input');
  const dropEl = $('tokoh-suggest-dropdown');

  if (searchInp && dropEl) {
    const updateTokohSuggest = () => {
      const q = (searchInp.value || '').trim();
      state.empSearchQuery = q;
      if (q.length < 1) {
        hideSmartFigurePreview();
        dropEl.classList.add('hidden');
        dropEl.innerHTML = '';
        return;
      }
      const hits = searchVerifiedFiguresLocal(q, 10);

      const itemsHtml = hits
        .map((f) => {
          const cal = resolveCalendarContext(f.birthDate, '10:00');
          const acc = getFigureAccuracyBadge(f);
          const altDisp = Array.isArray(f.alternateNames) && f.alternateNames[0]
            ? ` (${f.alternateNames[0]})`
            : f.fullName !== f.famousName
              ? ` (${f.fullName})`
              : '';
          return `<button type="button" class="live-suggest-item" data-suggest-fig="${esc(f.id)}">
            <span class="lsi-row-top">
              <span class="live-suggest-title">${esc(f.famousName)}${esc(altDisp)}</span>
              <span class="acc-badge ${acc.cls}">${renderAccuracyEmblemSvg(acc.code)}<span>${esc(isEn ? acc.shortEn : acc.shortId)}</span></span>
            </span>
            <span class="lsi-row-bot">
              <span class="live-suggest-sub">${esc(String(f.era || '').replace(/•/g, '✦'))} ✦ ${esc(cal.javanese.wetonLabel)}</span>
              <span class="live-suggest-tag">${esc(f.category)}</span>
            </span>
          </button>`;
        })
        .join('');

      const manualHtml = `<div class="live-suggest-footer">
        <button type="button" class="live-suggest-item" data-suggest-manual="${esc(q)}">
          <span class="lsi-row-top">
            <span class="live-suggest-title" style="display:inline-flex;align-items:center;gap:5px">${uiIcon('pencil', 13)}<span>${isEn ? `Enter "${esc(q)}" manually in form` : `Isi "${esc(q)}" sendiri di formulir`}</span></span>
            <span class="live-suggest-tag">${isEn ? 'Manual' : 'Isi Sendiri'}</span>
          </span>
          <span class="live-suggest-sub">${isEn ? 'Not listed? Fill birth date & mother/father name from your own search directly below.' : 'Belum ada di arsip? Masukkan tanggal lahir & nama ibu/ayah hasil pencarian sendiri di formulir.'}</span>
        </button>
      </div>`;

      dropEl.innerHTML = (itemsHtml || `<div class="muted" style="padding:8px 10px;font-size:0.75rem;line-height:1.45">${isEn ? `Not found in our ${allFigures.length.toLocaleString('en-US')}+ verified archive — you can enter their birth date & parent names manually below.` : `Belum ada di arsip ${allFigures.length.toLocaleString('id-ID')}+ tokoh — silakan masukkan data hasil pencarian Anda sendiri melalui tombol di bawah.`}</div>`) + manualHtml;
      dropEl.classList.remove('hidden');

      dropEl.querySelectorAll('[data-suggest-fig]').forEach((btn) => {
        const fig = allFigures.find((x) => x.id === btn.dataset.suggestFig);
        btn.onmousedown = (ev) => {
          ev.preventDefault();
          hideSmartFigurePreview();
          dropEl.classList.add('hidden');
          if (fig) {
            state.empSearchQuery = '';
            searchInp.value = '';
            loadFigureIntoMainCard(fig);
          }
        };
        btn.addEventListener('mouseenter', () => showSmartFigurePreview(fig, btn));
        btn.addEventListener('mouseleave', hideSmartFigurePreview);
      });
      const manualBtn = dropEl.querySelector('[data-suggest-manual]');
      if (manualBtn) {
        const triggerManual = (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          hideSmartFigurePreview();
          dropEl.classList.add('hidden');
          openManualFormWithName(q);
        };
        manualBtn.addEventListener('mousedown', triggerManual);
        manualBtn.addEventListener('click', triggerManual);
      }
    };

    searchInp.addEventListener('input', updateTokohSuggest);
    searchInp.addEventListener('focus', updateTokohSuggest);
    searchInp.addEventListener('blur', () => setTimeout(() => { hideSmartFigurePreview(); dropEl.classList.add('hidden'); }, 180));
  }

  const shuf = $('btn-shuffle-mini');
  if (shuf) {
    shuf.onclick = () => {
      state.empTop10 = getRandomTop10Figures('all', 10);
      state.empSearchError = '';
      renderTokohTeaserStrip();
    };
  }

  const form = $('tokoh-quick-search');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const q = ($('tokoh-search-input')?.value || '').trim();
      if (q.length < 2) return;
      const hits = searchVerifiedFiguresLocal(q, 5);
      if (hits[0]) {
        dropEl?.classList.add('hidden');
        state.empSearchError = '';
        loadFigureIntoMainCard(hits[0]);
        return;
      }
      dropEl?.classList.add('hidden');
      state.empSearchError = isEn
        ? `"${q}" is not in our ${allFigures.length.toLocaleString('en-US')}+ archive yet — we filled the name into the form above so you can add their DOB & mother/father name.`
        : `"${q}" belum ada di arsip ${allFigures.length.toLocaleString('id-ID')}+ tokoh — nama sudah diisikan ke kolom Nama di formulir atas agar Anda dapat melengkapi tanggal lahir & nama ibu/ayah sendiri.`;
      renderTokohTeaserStrip();
      openManualFormWithName(q);
    };
  }
}

// ============================================================
// LABORATORIUM PEMECAHAN RUMUS KLASIK (8 BUKTI MATEMATIS & FISIKA!)
// ============================================================
function renderDairahHawalahWheelSvg(dairah) {
  const cx = 105, cy = 105, rOut = 92, rIn = 46;
  const slices = dairah.sectors.map((s, idx) => {
    const a1 = ((idx * 45 - 90) * Math.PI) / 180;
    const a2 = (((idx + 1) * 45 - 90) * Math.PI) / 180;
    const mid = (a1 + a2) / 2;
    const x1 = cx + rOut * Math.cos(a1), y1 = cy + rOut * Math.sin(a1);
    const x2 = cx + rOut * Math.cos(a2), y2 = cy + rOut * Math.sin(a2);
    const lx = cx + 70 * Math.cos(mid), ly = cy + 70 * Math.sin(mid);
    const tx = cx + 52 * Math.cos(mid), ty = cy + 52 * Math.sin(mid);
    return `
      <path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z"
        fill="${s.isActive ? 'rgba(16,185,129,0.34)' : 'rgba(148,163,184,0.08)'}"
        stroke="${s.isActive ? '#34d399' : 'rgba(148,163,184,0.3)'}" stroke-width="${s.isActive ? 1.8 : 1}" />
      <text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" fill="${s.isActive ? '#6ee7b7' : '#e2e8f0'}" font-size="11" font-weight="700">${s.letter}</text>
      <text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" text-anchor="middle" fill="#94a3b8" font-size="6.8">${s.arbaiyahMuh1.slice(0, 3)}</text>
    `;
  });
  return `<svg viewBox="0 0 210 210" class="dairah-wheel-svg" role="img" aria-label="Rekonstruksi Dairah Hawalah 8 Sektor">
    ${slices.join('')}
    <circle cx="${cx}" cy="${cy}" r="${rIn - 12}" fill="#0a1224" stroke="#34d399" stroke-width="1.4" />
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#6ee7b7" font-size="8.5" font-weight="700">${dairah.hijriYear} H</text>
    <text x="${cx}" y="${cy + 9}" text-anchor="middle" fill="#f8fafc" font-size="8.5" font-weight="700">${esc(dairah.activeSector.name)}</text>
  </svg>`;
}

function renderMathProofLab() {
  const host = $('math-lab-body');
  if (!host) return;
  const todayIso = new Date().toISOString().slice(0, 10);
  const calNow = resolveCalendarContext(todayIso, '12:00');
  const city = INDONESIA_CITIES[Number(state.form.cityIndex) || 0] || INDONESIA_CITIES[0];
  const solarToday = computeLocalSolarDay(todayIso, city.lat, city.lon, city.tz);
  const solarMangsa = getSolarPranataMangsa(todayIso);
  const dairah = reconstructDairahHawalah({ hijriYear: calNow.hijri.year });

  host.innerHTML = `
    <div class="math-live-showcase">
      <div class="kv-box">
        <div class="kv-k">Bukti Fisika Optik Live Hari Ini (${esc(city.name)})</div>
        <div class="kv-v">Bayangan Bedug Riil: ${solarToday.approxPecakNoon} pecak (Sudut Zenit ${solarToday.zenithAngleDeg}°)</div>
        <div class="kv-note">Deklinasi Matahari: <strong>${solarToday.declinationDeg}°</strong> • Pranata Mangsa Solar (Pakubuwana VII): <strong>${esc(solarMangsa.name)}</strong> (${solarMangsa.days} hr). Rumus fisika: <code>Pecak = 7 · tan(|φ − δ|)</code> membuktikan mengapa bayangan nol (0 pecak) di Jawa terjadi 2× setahun (Oktober &amp; Februari) dan membongkar typo cetak <code>Kasapuluh = 9 → 2</code>!</div>
      </div>
      <div class="kv-box" style="display:flex;align-items:center;gap:12px">
        <div style="flex:0 0 120px">${renderDairahHawalahWheelSvg(dairah)}</div>
        <div style="min-width:0;flex:1">
          <div class="kv-k">Rekonstruksi Dairah Hawalah (Tajul Muluk hlm. 12)</div>
          <div class="kv-v">${calNow.hijri.year} H → Tahun ${esc(dairah.activeSector.name)} (${esc(dairah.activeSector.letter)})</div>
          <div class="kv-note">Roda dalam hlm. 12 kosong di semua 3 cetakan PDF; dipulihkan otomatis lewat daur 8 tahun mulai huruf Wau (1 Muharram Arba'iyah: <strong>${esc(dairah.activeSector.arbaiyahMuh1)}</strong>).</div>
        </div>
      </div>
    </div>

    <div class="math-proof-grid">
      ${SOLVED_CLASSICAL_PROOFS.map((p) => {
        const bMeta = BADGE_INFO[p.badge] || BADGE_INFO.ENHANCEMENT;
        return `<div class="math-proof-card">
          <div class="card-head" style="gap:6px">
            <span class="glossary-card-origin">${esc(p.kitab)}</span>
            <span class="badge ${bMeta.cls}">${esc(bMeta.text)}</span>
          </div>
          <strong style="font-size:0.86rem">${esc(p.title)}</strong>
          <div class="muted" style="font-size:0.75rem"><strong>Celah Naskah:</strong> ${esc(p.problem)}</div>
          <div style="font-size:0.77rem;line-height:1.45"><strong>Pemecahan:</strong> ${gl(p.solution)}</div>
        </div>`;
      }).join('')}
    </div>
  `;
}

// ============================================================
// BOOTSTRAP
// ============================================================
function renderOb3VerifiedBox(resBox, { code, sourceLabel, cryptoResult, record, jws, credential, ob3Mod = null }) {
  resBox.classList.remove('hidden', 'is-valid', 'is-missing');
  const isCryptoValid = Boolean(cryptoResult?.valid);
  const isTampered = Boolean(cryptoResult?.tampered);
  const isRevoked = record?.verification_status === 'revoked';

  if (isTampered || isRevoked) {
    resBox.classList.add('is-missing');
    resBox.innerHTML = `
      <strong>⚠ ${isRevoked ? 'KREDENSIAL DICABUT (<em class="en-term">REVOKED</em>)' : 'VERIFIKASI KRIPTOGRAFI GAGAL — TERINDIKASI DIMODIFIKASI!'}</strong><br/>
      ${esc(cryptoResult?.reason || 'Kredensial tidak lolos pemeriksaan tanda tangan digital.')}
    `;
    return;
  }

  resBox.classList.add('is-valid');
  const subj = credential?.credentialSubject || {};
  const ach = subj.achievement || {};
  const subjectName = subj.name || record?.subject_name || '-';
  const achName = ach.name || credential?.name || record?.variant_label || 'Kartu Astra Naskah';
  const issuerDid = credential?.issuer?.id || record?.issuer_did || 'did:web:mundandr.github.io:astra-naskah';
  const issuedDate = credential?.validFrom || record?.issued_at;
  const displayCode = code || subj.identifier?.[0]?.identityHash || record?.code || '-';
  const linkedInUrl = isCryptoValid && ob3Mod
    ? ob3Mod.buildLinkedInAddCertificationUrl({
        achievementName: achName,
        credentialCode: displayCode,
        issuedAtIso: issuedDate || new Date().toISOString(),
        verificationUrl: credential?.id || '',
      })
    : '';

  resBox.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
      <strong>✓ ${isCryptoValid ? 'KREDENSIAL <em class="en-term">OPEN BADGES 3.0</em> TERVERIFIKASI ASLI!' : `Kartu Terverifikasi Asli (${esc(sourceLabel)})`}</strong>
      ${isCryptoValid ? '<span class="ob3-crypto-pill">ES256 P-256 VALID</span>' : ''}
    </div>
    <div><strong>Penerima:</strong> ${esc(subjectName)} ✦ <strong>Kode:</strong> <code class="font-mono">${esc(displayCode)}</code></div>
    <div><strong>Pencapaian:</strong> ${esc(achName)}</div>
    ${ach.criteria?.narrative ? `<div class="muted" style="font-size:0.75rem;margin-top:3px"><strong>Kriteria:</strong> ${esc(ach.criteria.narrative)}</div>` : ''}
    ${record?.summary && !ach.criteria?.narrative ? `<div class="muted" style="font-size:0.75rem;margin-top:3px">${esc(record.summary)}</div>` : ''}
    <div class="muted" style="font-size:0.72rem;margin-top:5px">
      <strong>Penerbit (W3C DID):</strong> <code class="font-mono">${esc(issuerDid)}</code> ✦
      <strong>Sumber:</strong> ${esc(sourceLabel)} ✦
      <strong>Terbit:</strong> ${issuedDate ? esc(new Date(issuedDate).toLocaleString('id-ID')) : '-'}
    </div>
    ${
      isCryptoValid && jws && credential && ob3Mod
        ? `<div class="widget-row" style="margin-top:9px">
            <a href="${esc(linkedInUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:6px 12px;font-size:0.74rem;text-decoration:none">+ Tambahkan ke LinkedIn</a>
            <button id="btn-verify-dl-ob3" type="button" class="btn btn-outline-sky" style="padding:6px 12px;font-size:0.74rem">Unduh .ob3.json (<em class="en-term">Wallet</em>)</button>
          </div>`
        : ''
    }
  `;

  if (isCryptoValid && jws && credential && ob3Mod) {
    $('btn-verify-dl-ob3')?.addEventListener('click', () => {
      const env = ob3Mod.buildOb3WalletJsonEnvelope({ credential, jws, issuerDid });
      ob3Mod.downloadOb3JsonLdFile(env, `AstraNaskah-${displayCode}.ob3.json`);
    });
  }
}

async function openVerifyBarcodeModal(prefillCode = '') {
  const modal = $('modal-verify-barcode');
  const input = $('verify-barcode-input');
  const resBox = $('verify-barcode-result');
  if (!modal || !input || !resBox) return;
  modal.classList.remove('hidden');
  if (prefillCode) {
    input.value = prefillCode.toUpperCase();
    resBox.classList.remove('hidden', 'is-valid', 'is-missing');
    resBox.innerHTML = 'Memeriksa arsip orisinil & tanda tangan kriptografi <em class="en-term">Open Badges 3.0</em> (ES256)...';

    // Lazy-load Open Badges 3.0 module ONLY when user verifies a barcode!
    const ob3Mod = await loadOb3Module();
    const liveOb3 = await ob3Mod.fetchLiveOb3CredentialByCode(prefillCode);
    if (liveOb3?.found && liveOb3.record) {
      const rec = liveOb3.record;
      if (rec.ob3_jws) {
        const cryptoCheck = await ob3Mod.verifyOb3CompactJws(rec.ob3_jws, liveOb3.publicJwk);
        renderOb3VerifiedBox(resBox, {
          code: rec.code,
          sourceLabel: 'Open Badges 3.0 + Web Crypto ES256',
          cryptoResult: cryptoCheck,
          record: rec,
          jws: rec.ob3_jws,
          credential: cryptoCheck.credential || rec.ob3_credential,
          ob3Mod,
        });
        return;
      }
      renderOb3VerifiedBox(resBox, {
        code: rec.code,
        sourceLabel: 'Supabase Cloud (Arsip Orisinil)',
        cryptoResult: null,
        record: rec,
        ob3Mod,
      });
      return;
    }

    // 2. Fallback to portable registry lookup (handles offline & standard cards)
    const r = await verifyPortableCardCode(prefillCode);
    if (r.found && r.record) {
      renderOb3VerifiedBox(resBox, {
        code: r.record.code,
        sourceLabel: r.source,
        cryptoResult: null,
        record: r.record,
        ob3Mod,
      });
    } else {
      resBox.classList.add('is-missing');
      resBox.innerHTML = `<strong>✕ Belum Ditemukan</strong><br/>${esc(r.message || 'Kode tidak ditemukan.')}`;
    }
  } else {
    resBox.classList.add('hidden');
    setTimeout(() => input.focus(), 60);
  }
}

const FORM_SESSION_KEY = 'astra_form_session_v1';

function persistFormSession() {
  try {
    const snap = {
      name: state.form.name,
      famousName: state.form.famousName,
      mother: state.form.mother,
      father: state.form.father,
      gender: state.form.gender,
      birthDate: state.form.birthDate,
      partnerName: state.form.partnerName,
      partnerFamousName: state.form.partnerFamousName,
      partnerDate: state.form.partnerDate,
      childName: state.form.childName,
      provinceId: state.form.provinceId,
      regencyId: state.form.regencyId,
      userPickedRegion: Boolean(state.form.userPickedRegion),
      afterAsar: state.form.afterAsar,
    };
    sessionStorage.setItem(FORM_SESSION_KEY, JSON.stringify(snap));
  } catch {}
}

function restoreFormSession() {
  try {
    const raw = sessionStorage.getItem(FORM_SESSION_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved && typeof saved === 'object') {
      // Clear legacy DIY pre-fill unless user explicitly picked it
      if (saved.provinceId === '34' && saved.regencyId === '3471' && !saved.userPickedRegion) {
        saved.provinceId = '';
        saved.regencyId = '';
      }
      // Migrate legacy placeholder default dates to modern 2000s sample dates when inputs are blank
      if (!String(saved.name || '').trim() && (saved.birthDate === '1998-08-24' || saved.birthDate === '0571-04-20')) {
        saved.birthDate = '2000-08-17';
      }
      if (!String(saved.partnerName || '').trim() && (saved.partnerDate === '2003-04-15' || saved.partnerDate === '0614-01-01')) {
        saved.partnerDate = '2002-04-20';
      }
      Object.assign(state.form, saved);
    }
  } catch {}
}

function resetFormFields() {
  Object.assign(state.form, {
    name: '',
    famousName: '',
    forceFullNameB12: false,
    jawiCustom: '',
    tajulCustom: '',
    mother: '',
    motherJawiCustom: '',
    motherTajulCustom: '',
    father: '',
    fatherTajulCustom: '',
    birthDate: '2000-08-17',
    partnerName: '',
    partnerFamousName: '',
    forceFullPartnerB12: false,
    partnerJawiCustom: '',
    partnerTajulCustom: '',
    partnerDate: '2002-04-20',
    childName: '',
    hajatName: '',
    akadDate: '',
    provinceId: '',
    regencyId: '',
    userPickedRegion: false,
    customCityName: '',
    regionQuery: '',
    afterAsar: false,
  });
  state.hijriActiveCity = null;
  try { sessionStorage.removeItem(FORM_SESSION_KEY); } catch {}
  updateLiveClock();
  renderSimpleForm();
  const firstInput = $('f-name') || $('f-hajat-name') || $('f-child-name') || $('f-birth');
  if (firstInput) firstInput.focus();
}

function initFloatingTooltipPortal() {
  if (document.getElementById('astra-floating-tip')) return;
  const tipEl = document.createElement('div');
  tipEl.id = 'astra-floating-tip';
  tipEl.setAttribute('role', 'tooltip');
  document.body.appendChild(tipEl);

  let activeTarget = null;

  const hideTip = () => {
    activeTarget = null;
    tipEl.classList.remove('is-visible');
  };
  hideFloatingTip = hideTip;

  const showTip = (el) => {
    const txt = el?.getAttribute('data-tip');
    if (!txt || !el.isConnected) return hideTip();
    activeTarget = el;
    tipEl.textContent = txt;
    tipEl.classList.toggle('tip-archaic', el.classList.contains('archaic-tip'));
    tipEl.classList.add('is-visible');

    const rect = el.getBoundingClientRect();
    const tipRect = tipEl.getBoundingClientRect();
    const pad = 12;
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, left));

    let top = rect.top - tipRect.height - 10;
    if (top < pad) {
      top = Math.min(window.innerHeight - tipRect.height - pad, rect.bottom + 10);
    }
    tipEl.style.left = `${Math.round(left)}px`;
    tipEl.style.top = `${Math.round(top)}px`;
  };

  const TIP_SEL = '.archaic-tip, .num-code-tip, .rail-doa-cue';
  document.addEventListener('mouseover', (e) => {
    const target = e.target.closest?.(TIP_SEL);
    if (target) {
      showTip(target);
    } else if (activeTarget) {
      hideTip();
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (!activeTarget) return;
    if (!activeTarget.isConnected) return hideTip();
    const leaving = e.target.closest?.(TIP_SEL);
    if (leaving && !leaving.contains(e.relatedTarget)) hideTip();
  });
  document.addEventListener('focusin', (e) => {
    const target = e.target.closest?.(TIP_SEL);
    if (target) showTip(target);
    else if (activeTarget) hideTip();
  });
  document.addEventListener('focusout', (e) => {
    if (activeTarget && (!activeTarget.isConnected || e.target.closest?.(TIP_SEL))) hideTip();
  });
  document.addEventListener('pointerdown', (e) => {
    if (activeTarget && !e.target.closest?.(TIP_SEL)) hideTip();
  });
  document.addEventListener('keydown', (e) => {
    if (activeTarget && ['ArrowLeft', 'ArrowRight', 'Escape'].includes(e.key)) hideTip();
  });
  window.addEventListener('scroll', hideTip, { passive: true });
  window.addEventListener('blur', hideTip);
}

async function init() {
  initFloatingTooltipPortal();
  restoreFormSession();
  updateThemeToggleIcon();
  $('live-sources-sub').innerHTML = joinSep(['Bintang 12', 'Tajul Muluk', 'Betaljemur', 'Manazil 28']);
  $('gate-sigil-icon').innerHTML = uiIcon('lock', 22);
  const heroArtHost = $('hero-seamless-art-mount');
  if (heroArtHost) heroArtHost.innerHTML = renderHeroSeamless2DArt(state.heroArtSeed);

  updateLiveClock();
  setInterval(updateLiveClock, 1000);

  // Load 514 Kab/Kota Indonesia + 1,966 Sumatera Kecamatans + 6,500 Aceh Desa/Gampong asynchronously!
  Promise.all([loadIndonesiaRegions(), loadGranularSumateraAceh()]).then(() => {
    updateLiveClock();
    if (['hari-baik', 'langit-nyata', 'manazil-bulan'].includes(state.intent)) renderSimpleForm();
  });

  // Load 1,000+ Verified Public Figures JSON asynchronously for instant local autocomplete!
  loadExtendedVerifiedFigures().then(() => {
    renderTokohTeaserStrip();
  });

  applyLanguageUi();
  renderKitabAdabView();
  renderGlossaryFooter('');
  fetchPublicReviews().then((rows) => {
    state.reviews = rows;
    renderReviewsSection();
  });
  // Load theme backdrop asynchronously so interactive buttons & 3D sky toggle bind IMMEDIATELY without network blocking!
  applyThemeBackdrop().catch(() => {});

  document.querySelectorAll('.lang-pill').forEach((btn) => {
    btn.onclick = () => {
      setLang(btn.dataset.lang);
      applyLanguageUi();
    };
  });

  $('btn-open-renungan')?.addEventListener('click', () => openRenunganModal());
  $('btn-open-verify')?.addEventListener('click', () => openVerifyBarcodeModal(''));
  $('btn-open-hijri-cal')?.addEventListener('click', async () => {
    const modal = $('modal-hijri-calendar');
    const body = $('hijri-cal-body');
    if (!modal || !body) return;
    modal.classList.remove('hidden');
    if (!state.hijriCalCtrl) {
      body.innerHTML = `<div class="muted" style="padding:20px;text-align:center">Memuat Kalender Hijriah 12 Bulan &amp; Jadwal 4 Mazhab...</div>`;
      const { createHijriCalendarController } = await import('./core/hijri-calendar-ui.js');
      state.hijriCalCtrl = createHijriCalendarController(body, {
        getActiveCity: () => resolveSelectedCity(state.form),
        onCityChanged: (pickedCity) => {
          state.hijriActiveCity = pickedCity;
          updateLiveClock();
        },
      });
    }
    state.hijriCalCtrl.open();
  });
  $('verify-barcode-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    openVerifyBarcodeModal($('verify-barcode-input')?.value || '');
  });
  document.querySelectorAll('[data-vtab]').forEach((btn) => {
    btn.onclick = () => {
      const tab = btn.dataset.vtab;
      document.querySelectorAll('[data-vtab]').forEach((b) => b.classList.toggle('active', b.dataset.vtab === tab));
      $('vpane-code')?.classList.toggle('hidden', tab !== 'code');
      $('vpane-file')?.classList.toggle('hidden', tab !== 'file');
      $('verify-barcode-result')?.classList.add('hidden');
    };
  });
  const handleOb3FileVerify = async (file) => {
    if (!file) return;
    const resBox = $('verify-barcode-result');
    if (!resBox) return;
    resBox.classList.remove('hidden', 'is-valid', 'is-missing');
    resBox.innerHTML = `Membaca & memverifikasi tanda tangan kriptografi "${esc(file.name)}" secara <em class="en-term">offline</em>...`;
    const ob3Mod = await loadOb3Module();
    const buf = await file.arrayBuffer();
    const res = await ob3Mod.verifyUploadedCredentialBytes(new Uint8Array(buf), file.name);
    if (res.valid) {
      renderOb3VerifiedBox(resBox, {
        code: res.credential?.credentialSubject?.identifier?.[0]?.identityHash || '',
        sourceLabel: `${res.sourceType} — Verifikasi Offline`,
        cryptoResult: res,
        record: null,
        jws: res.jws,
        credential: res.credential,
        ob3Mod,
      });
    } else {
      resBox.classList.add('is-missing');
      resBox.innerHTML = `<strong>${res.tampered ? '⚠ PERINGATAN: FILE TERINDIKASI DIPALSUKAN / DIUBAH!' : '✕ Tidak Valid'}</strong><br/>${esc(res.reason)}`;
    }
  };
  $('ob3-file-input')?.addEventListener('change', (e) => handleOb3FileVerify(e.target.files?.[0]));
  const dropZone = $('ob3-dropzone');
  if (dropZone) {
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('is-drag'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('is-drag'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('is-drag');
      handleOb3FileVerify(e.dataTransfer?.files?.[0]);
    });
  }
  const urlVerify = new URLSearchParams(window.location.search).get('verify');
  if (urlVerify) openVerifyBarcodeModal(urlVerify);

  document.querySelectorAll('#main-nav-tabs .main-nav-btn').forEach((btn) => {
    btn.onclick = () => switchMainView(btn.dataset.view);
  });

  // Far-Right Golden Star (Dev Quiz Preview): DOUBLE-CLICK to open AND DOUBLE-CLICK again to close (with anti-double-fire guard)!
  const quizDevDot = $('btn-quiz-dev-dot');
  if (quizDevDot) {
    let lastDotTap = 0;
    let lastToggleAt = 0;
    const toggleQuizDev = () => {
      const now = Date.now();
      if (now - lastToggleAt < 350) return;
      lastToggleAt = now;
      switchMainView(state.activeView === 'kuis-arena' ? 'intip' : 'kuis-arena');
    };
    quizDevDot.addEventListener('click', (ev) => {
      ev.preventDefault();
      const now = Date.now();
      if (ev.detail >= 2 || (lastDotTap > 0 && now - lastDotTap <= 450)) {
        lastDotTap = 0;
        toggleQuizDev();
      } else {
        lastDotTap = now;
        quizDevDot.classList.remove('dot-nudge');
        void quizDevDot.offsetWidth;
        quizDevDot.classList.add('dot-nudge');
      }
    });
  }

  // Mount Live Interactive 3D Celestial Orrery below main reading flow
  const homeOrreryMount = $('home-orrery-mount');
  const ensureHomeOrreryMounted = () => {
    if (homeOrreryMount && !state.homeOrrery) {
      state.homeOrrery = mountSky3DOrrery(homeOrreryMount, {
        isoDate: new Date().toISOString().slice(0, 10),
        city: INDONESIA_CITIES[0],
        compact: true,
      });
    }
  };
  if (homeOrreryMount) {
    homeOrreryMount.classList.toggle('hidden', !state.sky3dVisible);
    if (state.sky3dVisible) ensureHomeOrreryMounted();
  }
  const btnToggle3d = $('btn-toggle-3d-sky');
  if (btnToggle3d && homeOrreryMount) {
    const syncSky3dToggleUi = () => {
      homeOrreryMount.classList.toggle('hidden', !state.sky3dVisible);
      btnToggle3d.textContent = state.sky3dVisible ? t('sky3dHide') : t('sky3dShow');
      btnToggle3d.classList.toggle('is-sky-hidden-cue', !state.sky3dVisible);
      if (state.sky3dVisible) {
        btnToggle3d.classList.remove('btn-3d-nudge');
        ensureHomeOrreryMounted();
        state.homeOrrery?.forceResize?.();
      }
    };
    syncSky3dToggleUi();
    btnToggle3d.onclick = () => {
      state.sky3dVisible = !state.sky3dVisible;
      try { localStorage.setItem('astra_sky3d_visible', state.sky3dVisible ? '1' : '0'); } catch {}
      syncSky3dToggleUi();
    };
  }

  // Bottom Glossary live search + Global delegated click handler for ALL inline & bottom glossary terms!
  const glSearch = $('glossary-search');
  if (glSearch) {
    glSearch.addEventListener('input', (e) => renderGlossaryFooter(e.target.value));
  }
  document.addEventListener('click', (e) => {
    const termBtn = e.target.closest?.('[data-glossary-key]');
    if (termBtn) {
      e.preventDefault();
      e.stopPropagation();
      openGlossaryModal(termBtn.dataset.glossaryKey);
    }
  });

  $('public-form').addEventListener('submit', handlePublicSubmit);
  $('btn-reset-form')?.addEventListener('click', resetFormFields);
  $('chk-asar').addEventListener('change', (e) => {
    state.form.afterAsar = e.target.checked;
    persistFormSession();
    const pb = $('preview-birth');
    if (pb) pb.innerHTML = renderDateAutoPreview(state.form.birthDate, state.form.afterAsar);
    const pt = $('preview-target');
    if (pt) pt.innerHTML = renderDateAutoPreview(state.form.targetDate, state.form.afterAsar);
  });

  $('btn-side-front').onclick = () => setCardSide('front');
  $('btn-side-back').onclick = () => setCardSide('back');
  $('btn-open-doa-modal')?.addEventListener('click', openWiridDoaModal);
  $('btn-print-pdf').onclick = triggerPrintPdf;
  $('btn-export-png-card').onclick = () => exportCardAsPng(state.lastBundle, { mode: 'card-only', lang: getLang(), cardDeckEl: $('printable-card-sheet') });
  $('btn-export-png-full').onclick = () => exportCardAsPng(state.lastBundle, { mode: 'full', lang: getLang(), cardDeckEl: $('printable-card-sheet') });
  $('btn-print-plain-pdf')?.addEventListener('click', () => triggerPlainSummaryPdfPrint(state.lastBundle, { lang: getLang() }));
  $('btn-export-plain-png')?.addEventListener('click', () => exportPlainSummaryPng(state.lastBundle, { lang: getLang() }));
  $('btn-change-topic').onclick = () => {
    $('intent-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $('btn-close-toast').onclick = () => {
    clearToastTimers();
    $('syirik-toast').classList.add('hidden');
  };
  const toastEl = $('syirik-toast');
  if (toastEl) {
    toastEl.addEventListener('mouseenter', pauseToastCountdown);
    toastEl.addEventListener('mouseleave', resumeToastCountdown);
    toastEl.addEventListener('focusin', pauseToastCountdown);
    toastEl.addEventListener('focusout', resumeToastCountdown);
  }

  $('btn-color-mode').onclick = toggleColorModeTheme;
  $('btn-color-mode-float')?.addEventListener('click', toggleColorModeTheme);
  initFloatingScrollThemeOrb();

  $('btn-open-admin').onclick = openAdminEntry;

  // Context-Aware Keyboard Left / Right Arrows:
  // - WHEN AT THE CARD (#card-stage-shell is active in viewport):
  //     * 1× press ← / → : flips Card Front ↔ Back cleanly
  //     * 2× fast tap ←← / →→ : cancels flip & scrolls UP (to Step 2 Form!) or DOWN (to Kitab A!)
  // - WHEN AT ANY OTHER ITEM (above or below the card):
  //     * 1× SINGLE press ← / → : IMMEDIATELY scrolls UP or DOWN to previous / next item (no double-tap needed!)
  let pendingArrowKey = '';
  let pendingArrowTimer = null;
  let lastScrollTargetIdx = -1;

  const getVisibleReadingSections = () => {
    const selectors = [
      '.hero-panel',
      '#simple-form-panel',
      '#card-stage-shell',
      '#kitab-breakdown .kitab-card-b12',
      '#kitab-breakdown .kitab-card-tm',
      '#kitab-breakdown .kitab-card-ba',
      '#kitab-breakdown .kitab-card-manazil',
      '#kitab-breakdown .kitab-card-astro',
      '#kitab-breakdown .aceh-praja-card',
      '#tokoh-teaser-section',
      '#sky-3d-showcase',
      '#reviews-section',
    ];
    const seen = new Set();
    const list = [];
    for (const sel of selectors) {
      document.querySelectorAll(sel).forEach((el) => {
        if (!seen.has(el) && el.offsetParent !== null && el.getBoundingClientRect().height > 20) {
          seen.add(el);
          const rect = el.getBoundingClientRect();
          list.push({ el, absTop: window.scrollY + rect.top, absBottom: window.scrollY + rect.bottom });
        }
      });
    }
    list.sort((a, b) => a.absTop - b.absTop);
    return list;
  };

  const getCurrentReadingIndex = (items) => {
    if (!items.length) return -1;
    const viewportMid = window.scrollY + window.innerHeight * 0.34;
    let curIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      // If viewport anchor is inside this section, distance is 0!
      const dist = viewportMid >= it.absTop - 24 && viewportMid <= it.absBottom - 24
        ? 0
        : Math.min(Math.abs(it.absTop - viewportMid), Math.abs(it.absBottom - viewportMid));
      if (dist < bestDist) {
        bestDist = dist;
        curIdx = i;
      }
    }
    return curIdx;
  };

  const isViewportOnCard = () => {
    const cardEl = $('card-stage-shell');
    if (!cardEl || cardEl.offsetParent === null) return false;
    const rect = cardEl.getBoundingClientRect();
    if (rect.height < 40) return false;
    const anchorY = window.innerHeight * 0.38;
    // True ONLY when the card visibly occupies the active viewing anchor band!
    return rect.top <= anchorY + 60 && rect.bottom >= anchorY - 40;
  };

  const scrollReadingItem = (dir) => {
    const items = getVisibleReadingSections();
    if (!items.length) return;
    let curIdx = getCurrentReadingIndex(items);
    const viewportMid = window.scrollY + window.innerHeight * 0.34;
    if (
      lastScrollTargetIdx >= 0 &&
      lastScrollTargetIdx < items.length &&
      Math.abs(items[lastScrollTargetIdx].absTop - viewportMid) < window.innerHeight * 0.45
    ) {
      curIdx = lastScrollTargetIdx;
    }

    const nextIdx = Math.max(0, Math.min(items.length - 1, curIdx + (dir > 0 ? 1 : -1)));
    lastScrollTargetIdx = nextIdx;
    const targetTop = Math.max(0, items[nextIdx].absTop - 24);
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      openAdminEntry();
      return;
    }
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      // Inside Weekly Reflection modal: ArrowLeft / ArrowRight glides smoothly between unlocked weeks!
      const renModal = $('modal-renungan');
      if (renModal && !renModal.classList.contains('hidden')) {
        e.preventDefault();
        const navBtn = e.key === 'ArrowLeft' ? $('btn-renungan-prev') : $('btn-renungan-next');
        if (navBtn && !navBtn.disabled) navBtn.click();
        return;
      }
      const modalOpen = [...document.querySelectorAll('.modal-overlay')].some((m) => !m.classList.contains('hidden'));
      if (modalOpen) return;
      if (state.activeView === 'intip' && (!state.lastBundle || state.lastBundle.intent !== 'main-kuis')) {
        e.preventDefault();
        const onCard = state.hasResult && isViewportOnCard();

        if (!onCard) {
          // OUTSIDE THE CARD -> 1× SINGLE PRESS IMMEDIATELY SCROLLS UP/DOWN ACROSS ITEMS!
          if (pendingArrowTimer) {
            clearTimeout(pendingArrowTimer);
            pendingArrowTimer = null;
            pendingArrowKey = '';
          }
          scrollReadingItem(e.key === 'ArrowRight' ? 1 : -1);
          return;
        }

        // AT THE CARD -> 1× FLIPS FRONT/BACK; FAST 2× ESCAPES UP (TO STEP 2!) OR DOWN (TO KITAB A!)
        if (pendingArrowTimer && pendingArrowKey === e.key) {
          clearTimeout(pendingArrowTimer);
          pendingArrowTimer = null;
          pendingArrowKey = '';
          const items = getVisibleReadingSections();
          const cardIdx = items.findIndex((it) => it.el.id === 'card-stage-shell');
          if (cardIdx >= 0) lastScrollTargetIdx = cardIdx;
          scrollReadingItem(e.key === 'ArrowRight' ? 1 : -1);
          return;
        }
        if (pendingArrowTimer) {
          clearTimeout(pendingArrowTimer);
          pendingArrowTimer = null;
        }
        const keyPressed = e.key;
        pendingArrowKey = keyPressed;
        pendingArrowTimer = setTimeout(() => {
          pendingArrowTimer = null;
          pendingArrowKey = '';
          setCardSide(keyPressed === 'ArrowLeft' ? 'front' : 'back');
        }, 250);
      }
    }
  });
  if (new URLSearchParams(window.location.search).get('admin') === '1') {
    openAdminEntry();
  }

  const togglePinBtn = $('btn-toggle-pin-vis');
  if (togglePinBtn) {
    togglePinBtn.onclick = () => {
      const inp = $('admin-pin-input');
      if (!inp) return;
      const showing = inp.type === 'text';
      inp.type = showing ? 'password' : 'text';
      togglePinBtn.textContent = showing ? 'Lihat' : 'Tutup';
    };
  }
  const lockAdminBtn = $('btn-admin-lock');
  if (lockAdminBtn) {
    lockAdminBtn.onclick = () => {
      state.adminUnlocked = false;
      $('modal-admin').classList.add('hidden');
    };
  }

  $('admin-gate-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = await verifyAdminPin($('admin-pin-input').value);
    if (ok) {
      state.adminUnlocked = true;
      $('modal-admin-gate').classList.add('hidden');
      $('modal-admin').classList.remove('hidden');
      renderAdminBody();
    } else {
      $('admin-gate-error').textContent = 'PIN pengelola tidak sesuai.';
      $('admin-gate-error').classList.remove('hidden');
    }
  });

  document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.onclick = () => {
      if (btn.dataset.close === 'modal-renungan' && state.renunganAudio) state.renunganAudio.stop();
      $(btn.dataset.close).classList.add('hidden');
    };
  });
  document.querySelectorAll('.modal-overlay').forEach((ov) => {
    ov.addEventListener('click', (e) => {
      if (e.target === ov) {
        if (ov.id === 'modal-renungan' && state.renunganAudio) state.renunganAudio.stop();
        ov.classList.add('hidden');
      }
    });
  });
}

// =========================================================================
// WEEKLY CREDIBLE REFLECTION & DUAL-VOICE AUDIO MODAL CONTROLLER
// (4 Minggu × 12 Bulan = 48 Pekan • Isolated Plugin `renungan-tokoh-audio`)
// =========================================================================
async function openRenunganModal(slotIndex = null, seriesYear = null) {
  const modal = $('modal-renungan');
  const body = $('renungan-modal-body');
  if (!modal || !body) return;
  modal.classList.remove('hidden');
  const isEn = getLang() === 'en';
  body.innerHTML = `<div class="muted" style="text-align:center;padding:34px 16px">${isEn ? 'Loading verified weekly story & voice narrator...' : 'Memuat kisah renungan terverifikasi & narator audio...'}</div>`;

  const [mod, artMod] = await Promise.all([loadRenunganModule(), loadSignatureArtModule()]);
  if (!state.renunganAudio) {
    state.renunganAudio = mod.createRenunganAudioPlayer({
      onStateChange: (audioSt) => updateRenunganAudioUi(audioSt),
    });
  }
  const now = new Date();
  const targetYear = seriesYear ? mod.normalizeSeriesYear(seriesYear, now) : mod.getDefaultSeriesYear(now);
  const activeStory = slotIndex === null
    ? mod.getCurrentWeeklyReflection(now, targetYear)
    : mod.getReflectionByIndex(slotIndex, targetYear);
  state.activeRenunganStory = activeStory;
  renderRenunganModalContent(mod, activeStory, artMod);
}

let _lastRenunganScrolledCue = '';
let _renunganManualScrollUntil = 0;

function updateRenunganAudioUi(audioSt) {
  const wave = $('renungan-wave-viz');
  const progFill = $('renungan-prog-fill');
  const playBtn = $('btn-renungan-play');
  const stopBtn = $('btn-renungan-stop');
  const statusEl = $('renungan-audio-status');
  const artCard = document.querySelector('.renungan-portrait-showcase');
  const scrollBody = document.querySelector('.renungan-scroll-body');
  const isEn = getLang() === 'en';
  const isActive = Boolean(audioSt.playing && !audioSt.paused);

  if (wave) wave.classList.toggle('is-speaking', isActive);
  if (artCard) artCard.classList.toggle('is-narrating', isActive);
  if (progFill) {
    // Silky-smooth 60 FPS continuous progress bar (pauses right where stopped, never jumps!)
    const pct = audioSt.finished
      ? 100
      : typeof audioSt.progressPct === 'number'
        ? Math.max(0, Math.min(100, audioSt.progressPct))
        : audioSt.playing && audioSt.totalChunks > 0
          ? Math.min(100, ((audioSt.chunkIndex + 1) / audioSt.totalChunks) * 100)
          : 0;
    progFill.style.width = `${pct.toFixed(2)}%`;
  }
  if (playBtn) {
    playBtn.classList.toggle('is-playing', isActive);
    playBtn.innerHTML = isActive
      ? `<svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="4" y="3.5" width="4" height="13" rx="1.2"/><rect x="12" y="3.5" width="4" height="13" rx="1.2"/></svg><span>${isEn ? 'Pause' : 'Jeda'}</span>`
      : `<svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M5.5 3.6a.9.9 0 0 1 1.35-.78l10 6.4a.9.9 0 0 1 0 1.56l-10 6.4A.9.9 0 0 1 5.5 16.4V3.6Z"/></svg><span>${audioSt.paused ? (isEn ? 'Resume' : 'Lanjut') : (isEn ? 'Listen' : 'Dengarkan')}</span>`;
  }
  if (stopBtn) stopBtn.classList.toggle('hidden', !audioSt.playing);

  // Live Synchronized Text Highlight + Auto-Scroll Choreography (Yields gracefully for 4.5s whenever user scrolls manually — NEVER stops audio!)
  const modalBody = $('renungan-modal-body');
  if (modalBody) {
    modalBody.querySelectorAll('.is-cue-active, .is-cue-read').forEach((el) => {
      el.classList.remove('is-cue-active', 'is-cue-read');
    });
    const allowAutoScroll = Date.now() >= _renunganManualScrollUntil;
    if (audioSt.playing && audioSt.activeCueId) {
      modalBody.querySelectorAll('[data-cue-idx]').forEach((el) => {
        const idx = Number(el.dataset.cueIdx);
        if (idx < audioSt.chunkIndex) el.classList.add('is-cue-read');
      });
      const activeEl = $(audioSt.activeCueId);
      if (activeEl) {
        activeEl.classList.add('is-cue-active');
        const cueKey = `${audioSt.activeCueId}|${audioSt.chunkIndex}`;
        if (scrollBody && allowAutoScroll && _lastRenunganScrolledCue !== cueKey) {
          _lastRenunganScrolledCue = cueKey;
          if (audioSt.activeCueType === 'name' || audioSt.activeCueType === 'headline') {
            scrollBody.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const sbRect = scrollBody.getBoundingClientRect();
            const elRect = activeEl.getBoundingClientRect();
            const desiredTop = scrollBody.scrollTop + (elRect.top - sbRect.top) - Math.max(76, sbRect.height * 0.34);
            scrollBody.scrollTo({ top: Math.max(0, desiredTop), behavior: 'smooth' });
          }
        }
      }
    } else if (audioSt.finished && scrollBody && allowAutoScroll && _lastRenunganScrolledCue !== 'done') {
      _lastRenunganScrolledCue = 'done';
      setTimeout(() => {
        if ($('modal-renungan') && !$('modal-renungan').classList.contains('hidden') && Date.now() >= _renunganManualScrollUntil) {
          scrollBody.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 900);
    } else if (!audioSt.playing && !audioSt.finished) {
      _lastRenunganScrolledCue = '';
    }
  }

  if (statusEl) {
    const voiceLabel = audioSt.gender === 'male'
      ? (isEn ? 'Male Voice' : 'Suara Pria')
      : (isEn ? 'Female Voice' : 'Suara Wanita');
    if (!audioSt.supported) {
      statusEl.textContent = isEn ? 'Audio narration is unavailable in this browser.' : 'Audio tidak didukung di peramban ini.';
    } else if (audioSt.playing && audioSt.paused) {
      statusEl.textContent = isEn ? `Paused ✦ ${voiceLabel}` : `Dijeda ✦ ${voiceLabel}`;
    } else if (audioSt.playing) {
      const phase = audioSt.activeCueType === 'name'
        ? (isEn ? 'Introducing Figure' : 'Memperkenalkan Tokoh')
        : audioSt.activeCueType === 'headline'
          ? (isEn ? 'Reading Title' : 'Membacakan Judul')
          : audioSt.activeCueType === 'lesson'
            ? (isEn ? 'Reading Reflection' : 'Membacakan Hikmah')
            : (isEn ? `Sentence ${Math.max(1, audioSt.chunkIndex - 1)}/${Math.max(1, audioSt.totalChunks - 3)}` : `Kalimat ${Math.max(1, audioSt.chunkIndex - 1)}/${Math.max(1, audioSt.totalChunks - 3)}`);
      statusEl.textContent = `${voiceLabel} ✦ ${phase}`;
    } else if (audioSt.finished) {
      statusEl.textContent = isEn ? `Completed ✦ Tap Listen to replay` : `Selesai dibacakan ✦ Klik Dengarkan untuk mengulang`;
    } else {
      statusEl.textContent = isEn
        ? `${voiceLabel} (${audioSt.speed || 1}×) ready ✦ Tap Listen or click any sentence`
        : `${voiceLabel} (${audioSt.speed || 1}×) siap ✦ Klik Dengarkan atau sentuh kalimat mana saja`;
    }
  }
  document.querySelectorAll('[data-renungan-voice]').forEach((b) => {
    const active = b.dataset.renunganVoice === audioSt.gender;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  document.querySelectorAll('[data-renungan-speed]').forEach((b) => {
    const active = Number(b.dataset.renunganSpeed) === Number(audioSt.speed || 1.0);
    b.classList.toggle('active', active);
  });
}

function renderRenunganModalContent(mod, story, artMod = null) {
  const body = $('renungan-modal-body');
  if (!body || !story) return;

  const isEn = getLang() === 'en';
  const now = new Date();
  const activeYear = mod.normalizeSeriesYear(story.year, now);
  const defaultYear = mod.getDefaultSeriesYear(now);
  const isPastArchiveYear = activeYear < now.getFullYear();
  const maxUnlockedIdx = Math.max(0, mod.getMaxUnlockedSlotForYear(activeYear, now)); // 47 for completed Seri 2026; weekly time-locked for active 2027!
  const curSlot = maxUnlockedIdx + 1;
  const isThisWeek = activeYear === defaultYear && story.index === maxUnlockedIdx;
  const canGoPrev = story.index > 0;
  const canGoNext = story.index < maxUnlockedIdx;
  const monthLabel = isEn ? story.monthNameEn : story.monthNameId;
  const nameParts = mod.splitFigureTitleLines(story.figureName);

  const artResolved = artMod ? artMod.resolveSignaturePortraitForWeek(story.weekSlot, activeYear) : null;
  const artStock = artMod ? artMod.getSignatureStockSummary(activeYear) : null;

  const kickerHtml = isEn
    ? `${isThisWeek ? 'THIS WEEK’S EDITION' : isPastArchiveYear ? `COMPLETE ${activeYear} ARCHIVE` : `SERI ${activeYear} ARCHIVE`} ${renderMicroVectorSepSvg(7)} ${esc(monthLabel.toUpperCase())} ${renderMicroVectorSepSvg(6)} WEEK ${story.weekInMonth}/4`
    : `${isThisWeek ? 'EDISI PEKAN INI' : isPastArchiveYear ? `ARSIP LENGKAP ${activeYear}` : `ARSIP SERI ${activeYear}`} ${renderMicroVectorSepSvg(7)} ${esc(monthLabel.toUpperCase())} ${renderMicroVectorSepSvg(6)} PEKAN ${story.weekInMonth}/4`;

  const yearButtonsHtml = [2027, 2026]
    .map((yr) => {
      const isActiveYr = yr === activeYear;
      const unlockedYr = Math.max(0, mod.getMaxUnlockedSlotForYear(yr, now) + 1);
      const titleTip = yr < now.getFullYear()
        ? (isEn ? `Series ${yr} — all 48 timeless figures unlocked` : `Seri ${yr} — seluruh 48 tokoh pertama terbuka penuh`)
        : (isEn ? `Series ${yr} — ${unlockedYr} of 48 weeks unlocked` : `Seri ${yr} — ${unlockedYr} dari 48 pekan terbuka`);
      return `<button type="button" class="renungan-year-btn ${isActiveYr ? 'active' : ''}" data-renungan-year="${yr}" aria-pressed="${isActiveYr}" title="${esc(titleTip)}">${isEn ? 'Series' : 'Seri'} ${yr}</button>`;
    })
    .join('');

  const audioSt = state.renunganAudio ? state.renunganAudio.getState() : { gender: 'female', speed: 1.0, playing: false, paused: false, supported: true };

  // Build month dropdown: ONLY months <= current unlocked week are selectable; future months show 🔒 disabled!
  const monthOptions = (isEn ? mod.RENUNGAN_MONTH_NAMES_EN : mod.RENUNGAN_MONTH_NAMES_ID)
    .map((mName, idx) => {
      const firstSlotOfMonth = idx * 4;
      const locked = firstSlotOfMonth > maxUnlockedIdx;
      return `<option value="${idx}" ${idx + 1 === story.month ? 'selected' : ''} ${locked ? 'disabled' : ''}>${locked ? '🔒 ' : ''}${isEn ? 'Month' : 'Bulan'} ${idx + 1} — ${esc(mName)}${locked ? (isEn ? ' (Locked)' : ' (Belum Terbuka)') : ''}</option>`;
    })
    .join('');

  const factNote = isEn ? story.factNoteEn : story.factNoteId;
  const svgArt = mod.renderRenunganCaricatureSvg(story);
  const directImgSrc = (artResolved?.hasVerifiedArt ? artResolved.assetPath : '') || story.preferredFlowImage || (story.hasFlowMonthImage ? story.flowMonthImage : '');
  const displaySentences = mod.splitDisplaySentences(isEn ? story.storyEn : story.storyId);
  const proseSentencesHtml = displaySentences
    .map((sent, i) => `<span id="renungan-cue-s${i}" class="renungan-cue-sent" data-cue-idx="${i + 2}" title="${isEn ? 'Click to listen from this sentence' : 'Klik untuk dengar mulai dari kalimat ini'}">${esc(sent)}</span>`)
    .join(' ');
  const lessonCueIdx = displaySentences.length + 2;
  _lastRenunganScrolledCue = '';
  _renunganManualScrollUntil = 0;

  body.innerHTML = `
    <!-- ZONE 1: DEDICATED HAIRLINE TOP BAR (NEVER OVERLAPS PROSE!) -->
    <div class="renungan-topbar">
      <div class="renungan-topbar-left">
        <span class="renungan-kicker-badge">${kickerHtml}</span>
        <span class="renungan-unlock-meta" title="${isPastArchiveYear ? (isEn ? `All 48 stories from Series ${activeYear} are unlocked` : `Seluruh 48 kisah Seri ${activeYear} terbuka penuh`) : (isEn ? 'Future weeks unlock automatically each week' : 'Kartu pekan mendatang terbuka otomatis setiap pekan baru')}">
          ${isPastArchiveYear ? (isEn ? `All 48/48 Unlocked` : `Lengkap 48/48 Terbuka`) : (isEn ? `Unlocked 1–${curSlot} of 48` : `Terbuka 1–${curSlot} dari 48`)}${artStock ? `${renderMicroVectorSepSvg(6)}${artStock.covered}/48 ${isEn ? 'Signature Art' : 'Potret Khas'}` : ''}
        </span>
      </div>
      <div class="renungan-topbar-right">
        <div class="renungan-year-switch" role="group" aria-label="${isEn ? 'Choose Reflection Series Year' : 'Pilih Seri Tahun Renungan'}">
          ${yearButtonsHtml}
        </div>
        <button id="btn-renungan-close-top" type="button" class="renungan-close-pill" aria-label="${isEn ? 'Close' : 'Tutup'}">
          <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5l10 10M15 5L5 15"/></svg>
        </button>
      </div>
    </div>

    <!-- ZONE 2: DEDICATED SCROLLABLE BODY WITH ULTRA-SLIM SCROLLBAR (ZERO FOOTER COLLISION!) -->
    <div class="renungan-scroll-body">
      <div class="renungan-editorial-layout">
        <!-- LEFT PORTRAIT SHOWCASE (Sticky Half-Bust Artwork + Compact Velvet Nameplate Directly Underneath!) -->
        <aside class="renungan-portrait-col">
          <div class="renungan-portrait-showcase">
            <div class="renungan-art-stage">
              <div class="renungan-svg-fallback">${svgArt}</div>
              ${directImgSrc ? `<img id="renungan-flow-img" class="renungan-flow-img" src="${esc(directImgSrc)}" alt="${esc(story.figureName)}" decoding="async" />` : ''}
              <div class="renungan-art-vignette" aria-hidden="true"></div>
              <span class="renungan-slot-pill">${activeYear} • #${story.weekSlot}/48 ✦ ${esc(monthLabel)} P${story.weekInMonth}</span>
              <span class="renungan-brand-seal" aria-hidden="true">✦ ASTRA NASKAH</span>
            </div>
            <div id="renungan-cue-name" class="renungan-velvet-plate" data-cue-idx="0">
              <div class="renungan-plate-ornament" aria-hidden="true">✦</div>
              <h4 class="renungan-plate-primary">${esc(nameParts.primary)}</h4>
              ${nameParts.paren ? `<p class="renungan-plate-paren">${esc(nameParts.paren)}</p>` : ''}
              <div class="renungan-plate-era">${esc(story.era)}</div>
            </div>
          </div>
        </aside>

        <!-- RIGHT LUXURY EDITORIAL READING & SMOOTH ACOUSTIC WAVE AUDIO STUDIO -->
        <div class="renungan-reading-pane">
          <h3 id="renungan-modal-title" class="renungan-editorial-title" data-cue-idx="1">${esc(isEn ? story.headlineEn : story.headlineId)}</h3>

          <!-- Studio Audio Capsule with Smooth Layered SVG Harmonic Wave -->
          <div class="renungan-studio-player">
            <div class="renungan-studio-top">
              <button id="btn-renungan-play" type="button" class="btn-renungan-orb-play">
                <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M5.5 3.6a.9.9 0 0 1 1.35-.78l10 6.4a.9.9 0 0 1 0 1.56l-10 6.4A.9.9 0 0 1 5.5 16.4V3.6Z"/></svg>
                <span>${isEn ? 'Listen' : 'Dengarkan'}</span>
              </button>
              <button id="btn-renungan-stop" type="button" class="btn-renungan-stop-ico hidden" title="Stop" aria-label="Hentikan suara">
                <svg viewBox="0 0 20 20" width="11" height="11" fill="currentColor" aria-hidden="true"><rect x="4.5" y="4.5" width="11" height="11" rx="2.2"/></svg>
              </button>
              <div class="renungan-voice-segment" role="group" aria-label="${isEn ? 'Choose Narrator Voice' : 'Pilih Suara Narator'}">
                <button type="button" class="renungan-vseg-btn ${audioSt.gender === 'female' ? 'active' : ''}" data-renungan-voice="female" aria-pressed="${audioSt.gender === 'female'}">♀ ${isEn ? 'Female' : 'Wanita'}</button>
                <button type="button" class="renungan-vseg-btn ${audioSt.gender === 'male' ? 'active' : ''}" data-renungan-voice="male" aria-pressed="${audioSt.gender === 'male'}">♂ ${isEn ? 'Male' : 'Pria'}</button>
              </div>
              <div class="renungan-speed-group" role="group" aria-label="${isEn ? 'Playback Speed' : 'Kecepatan Suara'}">
                ${[0.9, 1.0, 1.1].map((sp) => `<button type="button" class="renungan-spd-btn ${Number(audioSt.speed || 1) === sp ? 'active' : ''}" data-renungan-speed="${sp}">${sp}×</button>`).join('')}
              </div>
              <!-- Smooth Animated SVG Acoustic Wave Ribbon -->
              <div id="renungan-wave-viz" class="renungan-acoustic-ribbon" aria-hidden="true">
                <svg viewBox="0 0 140 28" class="acoustic-svg" preserveAspectRatio="none">
                  <path class="ac-wave ac-w1" d="M0 14 Q17.5 4 35 14 T70 14 T105 14 T140 14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
                  <path class="ac-wave ac-w2" d="M0 14 Q17.5 23 35 14 T70 14 T105 14 T140 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
                  <path class="ac-wave ac-w3" d="M0 14 Q17.5 9 35 14 T70 14 T105 14 T140 14" fill="none" stroke="currentColor" stroke-width="1.0" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
            <div class="renungan-prog-track"><div id="renungan-prog-fill" class="renungan-prog-fill"></div></div>
            <div id="renungan-audio-status" class="renungan-audio-status"></div>
          </div>

          <!-- Synchronized Drop-Cap Editorial Prose (Highlights & Auto-Scrolls Sentence by Sentence!) -->
          <p class="renungan-editorial-prose">${proseSentencesHtml}</p>

          <!-- Illuminated Pull-Quote Hikmah Card (Lights up & Scrolls into view when narrated!) -->
          <blockquote id="renungan-cue-lesson" class="renungan-hikmah-card" data-cue-idx="${lessonCueIdx}">
            <span class="renungan-quote-glyph" aria-hidden="true">“</span>
            <div class="renungan-hikmah-inner">
              <span class="renungan-hikmah-kicker">✦ ${isEn ? 'TIMELESS REFLECTION' : 'HIKMAH & RENUNGAN'}</span>
              <p>${esc(isEn ? story.lessonEn : story.lessonId)}</p>
            </div>
          </blockquote>

          ${factNote ? `<div class="renungan-fact-note"><strong>✓ ${isEn ? 'Fact-Check Integrity' : 'Verifikasi Fakta'}:</strong> ${esc(factNote)}</div>` : ''}

          <div class="renungan-source-bar">
            <span class="renungan-verified-dot" aria-hidden="true">✓</span>
            <span class="renungan-src-label">${isEn ? 'Verified Source' : 'Rujukan Kredibel'}:</span>
            <span class="renungan-src-val">${esc(story.sourceCitation)}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ZONE 3: PINNED BOTTOM NAVIGATION BAR (TIME-LOCKED: ONLY PAST & CURRENT WEEK UNLOCKED!) -->
    <div class="renungan-footer-nav">
      <div class="renungan-nav-group">
        <button id="btn-renungan-prev" type="button" class="btn-rnav" ${!canGoPrev ? 'disabled' : ''}>◀ ${isEn ? 'Prev Week' : 'Pekan Lalu'}</button>
        <button id="btn-renungan-random" type="button" class="btn-rnav btn-rnav-gold" ${maxUnlockedIdx < 1 ? 'disabled' : ''}>✦ ${isEn ? `Shuffle (${curSlot})` : `Acak (${curSlot} Terbuka)`}</button>
        <button id="btn-renungan-next" type="button" class="btn-rnav ${!canGoNext ? 'is-locked' : ''}" ${!canGoNext ? 'disabled' : ''} title="${!canGoNext ? (isEn ? 'Next card unlocks next week' : 'Kartu pekan berikutnya belum terbuka — nantikan pekan depan!') : ''}">
          ${canGoNext ? `${isEn ? 'Next Week' : 'Berikutnya'} ▶` : `🔒 ${isEn ? 'Unlocks Next Week' : 'Terbuka Pekan Depan'}`}
        </button>
      </div>
      <div class="renungan-month-picker-wrap">
        <select id="renungan-month-select" class="renungan-month-select" aria-label="${isEn ? 'Jump to month' : 'Pilih bulan'}">${monthOptions}</select>
        ${!isThisWeek ? `<button id="btn-renungan-today" type="button" class="btn-rnav btn-rnav-now">${isEn ? 'This Week' : 'Pekan Ini'}</button>` : ''}
      </div>
    </div>
  `;

  // Smooth non-blocking image reveal + graceful fallback from week image -> month image -> SVG
  const imgEl = $('renungan-flow-img');
  if (imgEl) {
    let fellBackToMonth = directImgSrc === story.flowMonthImage;
    const reveal = () => imgEl.classList.add('is-loaded');
    if (imgEl.complete && imgEl.naturalWidth > 0) reveal();
    else imgEl.onload = reveal;
    imgEl.onerror = () => {
      if (!fellBackToMonth && story.hasFlowMonthImage) {
        fellBackToMonth = true;
        imgEl.src = story.flowMonthImage;
      } else {
        imgEl.remove();
      }
    };
  }

  // Bind Top Close Pill & Series Year Switcher (Seri 2027 | Seri 2026)
  $('btn-renungan-close-top')?.addEventListener('click', () => {
    state.renunganAudio?.stop();
    $('modal-renungan')?.classList.add('hidden');
  });
  body.querySelectorAll('[data-renungan-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextYr = Number(btn.dataset.renunganYear);
      if (!nextYr || nextYr === activeYear) return;
      state.renunganAudio?.stop();
      const targetStory = mod.getCurrentWeeklyReflection(now, nextYr);
      state.activeRenunganStory = targetStory;
      renderRenunganModalContent(mod, targetStory, artMod);
    });
  });

  // Bind Dual-Voice Selector, Speed & Audio Controls
  body.querySelectorAll('[data-renungan-voice]').forEach((btn) => {
    btn.onclick = () => {
      const g = btn.dataset.renunganVoice;
      if (!state.renunganAudio) return;
      const wasPlaying = state.renunganAudio.getState().playing;
      state.renunganAudio.setGender(g);
      if (wasPlaying) state.renunganAudio.speakStory(story, getLang(), g);
    };
  });
  body.querySelectorAll('[data-renungan-speed]').forEach((btn) => {
    btn.onclick = () => {
      const sp = Number(btn.dataset.renunganSpeed);
      if (!state.renunganAudio) return;
      const wasPlaying = state.renunganAudio.getState().playing;
      state.renunganAudio.setSpeed(sp);
      if (wasPlaying) state.renunganAudio.speakStory(story, getLang());
    };
  });
  $('btn-renungan-play')?.addEventListener('click', () => {
    if (!state.renunganAudio) return;
    const st = state.renunganAudio.getState();
    if (st.playing) state.renunganAudio.togglePause();
    else state.renunganAudio.speakStory(story, getLang());
  });
  $('btn-renungan-stop')?.addEventListener('click', () => {
    state.renunganAudio?.stop();
  });

  // Tap any sentence (or title/hikmah) to jump narration directly there with live highlight & auto-scroll!
  body.querySelectorAll('.renungan-cue-sent').forEach((seg) => {
    seg.addEventListener('click', () => {
      const idx = Number(seg.dataset.cueIdx);
      if (Number.isFinite(idx)) state.renunganAudio?.speakStory(story, getLang(), null, idx);
    });
  });

  // Manual Scroll Tolerance: scrolling up/down pauses auto-scroll for 4.5s WITHOUT ever interrupting audio!
  const scrollBodyEl = body.querySelector('.renungan-scroll-body');
  if (scrollBodyEl) {
    const markManualScroll = () => { _renunganManualScrollUntil = Date.now() + 4500; };
    scrollBodyEl.addEventListener('wheel', markManualScroll, { passive: true });
    scrollBodyEl.addEventListener('touchmove', markManualScroll, { passive: true });
    scrollBodyEl.addEventListener('pointerdown', markManualScroll, { passive: true });
  }

  // Strictly Time-Locked Navigation (ONLY indices 0..maxUnlockedIdx allowed within active series year!)
  const jumpTo = (nextStory) => {
    if (!nextStory || nextStory.index > maxUnlockedIdx || nextStory.index < 0) return;
    state.renunganAudio?.stop();
    state.activeRenunganStory = nextStory;
    renderRenunganModalContent(mod, nextStory, artMod);
  };
  $('btn-renungan-prev')?.addEventListener('click', () => {
    if (canGoPrev) jumpTo(mod.getReflectionByIndex(story.index - 1, activeYear));
  });
  $('btn-renungan-next')?.addEventListener('click', () => {
    if (canGoNext) jumpTo(mod.getReflectionByIndex(story.index + 1, activeYear));
  });
  $('btn-renungan-random')?.addEventListener('click', () => jumpTo(mod.getRandomReflection(story.weekSlot, maxUnlockedIdx, activeYear)));
  $('btn-renungan-today')?.addEventListener('click', () => {
    state.renunganAudio?.stop();
    const todayStory = mod.getCurrentWeeklyReflection(now, defaultYear);
    state.activeRenunganStory = todayStory;
    renderRenunganModalContent(mod, todayStory, artMod);
  });
  $('renungan-month-select')?.addEventListener('change', (e) => {
    const mIdx = Number(e.target.value) || 0;
    const targetIdx = Math.min(maxUnlockedIdx, mIdx * 4);
    if (mIdx * 4 <= maxUnlockedIdx) jumpTo(mod.getReflectionByIndex(targetIdx, activeYear));
  });

  updateRenunganAudioUi(state.renunganAudio ? state.renunganAudio.getState() : audioSt);
}

init();
