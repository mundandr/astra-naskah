// MUSEUM-GRADE ARTISTIC EDITORIAL PDF BOOKLET & HIGH-DPI 2D PNG EXPORTER
// 100% Client-Side, ZERO Cross-Kitab Contamination (Every Kitab Strictly Isolated with Its Own Label & Cover!)
// Features:
//  - Monthly 2D Google Flow Atmospheric Art + Bespoke 2D Topic Art + Authentic Miniature Book Covers + 2D Buruj Crest
//  - True Hanging-Indent Aligned Typography (`◆ Bold Label: value...` with every wrapped line aligned strictly under text!)
//  - Generous Vertical Breathing Room for Qur'an & Wirid Arabic Calligraphy (`Amiri`, zero collision, balanced padding!)
//  - Spacious, Un-Cramped A4 Editorial PDF (`10pt`, `line-height: 1.56`, crisp system/Georgia kerning, zero squished letters!)

import { formatIndonesianDate } from './calendar.js';
import { ARCHAIC_PHRASE_TOOLTIPS, GLOSSARY_TERMS, adaptTextForGender } from './glossary.js';
import {
  GOOGLE_FLOW_ART_STOCK,
  renderBuruj2DArtSvg,
  renderHarmonicRadarSvg,
  renderPalSrigatiSvg,
  renderCompatibilityDonutSvg,
  renderCompassRoseSvg,
  renderSolarArcSvg,
  renderAstrolabeSkySvg,
  renderOracleMatrixSvg,
} from '../plugins/icon-art-studio/index.js';
import { renderPortableBarcodeSvg } from '../plugins/card-atelier/index.js';
import { bakeOb3IntoPngBytes } from '../plugins/open-badges-studio/index.js';
import { localizeWiridPlanMeta } from '../plugins/lentera-sanad-bridge/index.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isWarningBullet(it) {
  if (!it) return false;
  if (it.warn === true) return true;
  const k = String(it.k || '').toLowerCase();
  const v = String(it.v || '').toLowerCase().trim();
  if (/musuh|pantangan|waspada|kewaspadaan|bahaya|celaka|nahas/.test(k)) return true;
  if (/^(buruk|cerai|banyak celakanya|lebu katiup|lauh al-mamat|tidak baik)/.test(v)) return true;
  return false;
}

function isHighlightBullet(it) {
  if (!it || isWarningBullet(it)) return false;
  if (it.highlight === true) return true;
  const k = String(it.k || '').toLowerCase();
  return /kesesuaian pasangan|status jodoh|pancasuda jodoh|saran hari akad|saran tanggal|panduan jam terbaik|rezeki & harta|usaha & pal srigati|lauh syams|perbintangan weton|tabel induk al-bīrūnī|ilmu nujum|fal rasul/.test(k);
}

const ABBR_DOT_TOKEN = '\uE000';

function protectAbbrevDots(text) {
  return String(text ?? '')
    .replace(/\b(hlm|hal|no|qs|hr|thn|bln|tgl|cth|dkk|dsb|dll|dr|ir|kh|prof|ust|hj|st|bag|fasal|f)\./gi, `$1${ABBR_DOT_TOKEN}`)
    .replace(/\b([A-Z])\.(?=\s+[A-Z])/g, `$1${ABBR_DOT_TOKEN}`);
}

function restoreAbbrevDots(text) {
  return String(text ?? '').replaceAll(ABBR_DOT_TOKEN, '.');
}

/**
 * Split a bullet value into semantic clauses while protecting abbreviations (hlm., No., QS., HR., thn.)
 * so we NEVER split inside `hlm. 351` or `hlm. 24` and NEVER cut mid-sentence.
 */
function splitClausesWithSeparators(text) {
  const s = protectAbbrevDots(text);
  if (!s.trim()) return [];
  const parts = s.split(/(\s*(?:[.;]|•)\s+)/);
  const out = [];
  for (let i = 0; i < parts.length; i += 2) {
    const body = restoreAbbrevDots(parts[i] || '');
    const sep = restoreAbbrevDots(parts[i + 1] || '');
    if (body || sep) out.push({ body, sep });
  }
  return out;
}

const RE_STABILO_WARN = /waspad|pantang|hindar|musuh|curang|celaka|sakit|buruk|cerai|fitnah|surut|apes|lawan|kewaspadaan|faraj|zakar|khianat|nahas|kritis|karam|unlucky|naḥs|bahaya|rugi|keras bila marah|berkongsi tanggungan|mamat/i;
const RE_STABILO_GOOD = /rezeki|melimpah|kaya|jaya|baik|puncak|cocok|selaras|bahagia|mandiri|mulia|beruntung|sangat|lucky|sa‘d|hayat|wiji|terdekat|kawan|harmonis|berkah|sukses|untung|skor\s*\d|matahari|manzilah|berkembang|berdagang|usaha|hidup mandiri/i;
const RE_STABILO_EMPTY_WARN = /^(?:waspada|apes|pantangan|lawan)\s*:\s*(?:—|-|tidak ada|nihil)\.?$/i;
// Citations & page references (e.g. "(hlm. 24)", "(Tabel Al-Bīrūnī hlm. 351: Lucky)", "Status tabel hlm. 351: ") MUST NEVER be stabilo-highlighted!
const RE_STABILO_CITATION = /(\s*\([^)]*(?:\bhlm\.?|\bhal\.?|\bNo\.\s*\d|\bTabel\b|\bFasal\b|\bRumah\s*\d|\bPasal\b)[^)]*\)|(?:Status\s+tabel\s+|Tabel\s+[^:]{0,28}\s+)?\b(?:hlm|hal)\.?\s*\d+(?:[–-]\d+)?(?:\s*:)?\s*)/gi;

function splitCitationsOutOfMark(text, mark) {
  const s = String(text ?? '');
  if (!s) return [];
  if (!mark) return [{ text: s, mark: null }];
  const pieces = s.split(RE_STABILO_CITATION).filter((p) => p !== undefined && p !== '');
  const out = [];
  for (const piece of pieces) {
    RE_STABILO_CITATION.lastIndex = 0;
    const isCite = RE_STABILO_CITATION.test(piece);
    RE_STABILO_CITATION.lastIndex = 0;
    if (isCite || !piece.trim()) {
      out.push({ text: piece, mark: null });
    } else {
      // Keep leading/trailing whitespace outside the stabilo mark so pills sit tightly on words
      const m = piece.match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (m[1]) out.push({ text: m[1], mark: null });
      if (m[2]) out.push({ text: m[2], mark });
      if (m[3]) out.push({ text: m[3], mark: null });
    }
  }
  return out;
}

/**
 * Semantic Stabilo Segmenter shared by BOTH PDF HTML & Canvas PNG!
 * - Protects abbreviations (`hlm.`, `No.`, `QS.`, `HR.`) from splitting
 * - Never highlights page citations (`hlm. 351`, `(hlm. 24)`, `(Tabel Al-Bīrūnī hlm. 351: Lucky)`)
 * - Supports `disableStabilo: true` (e.g. for Sains Langit Nyata / IAU section so laypeople read calmly)
 */
export function segmentTextForStabilo(val, { highlight = false, warn = false, disableStabilo = false } = {}) {
  const raw = String(val ?? '').trim();
  if (!raw) return [];
  if (disableStabilo) return [{ text: raw, mark: null }];
  const clauses = splitClausesWithSeparators(raw);
  if (!clauses.length) return [{ text: raw, mark: null }];

  const tagged = clauses.map((c, idx) => {
    const b = c.body.trim();
    if (!b || RE_STABILO_EMPTY_WARN.test(b)) return { body: c.body, sep: c.sep, mark: null };

    if (warn) {
      const isRisk = idx === 0 || RE_STABILO_WARN.test(b) || b.length <= 130;
      return { body: c.body, sep: c.sep, mark: isRisk ? 'red' : null };
    }

    if (highlight) {
      if (RE_STABILO_WARN.test(b) && !/hari baik|jaya|puncak|cocok sempurna|rezeki melimpah|lauh al-hayat/i.test(b)) {
        return { body: c.body, sep: c.sep, mark: 'red' };
      }
      if (RE_STABILO_GOOD.test(b) || idx === 0) {
        return { body: c.body, sep: c.sep, mark: 'yellow' };
      }
      return { body: c.body, sep: c.sep, mark: null };
    }

    if (/^(?:pantangan|pantang|usia kritis|apes|waspada)\b/i.test(b) || /\bpantang(?:an)?\s+[a-z]/i.test(b)) {
      return { body: c.body, sep: c.sep, mark: 'red' };
    }
    if (/^(?:hari baik|jaya|puncak usia)\b/i.test(b)) {
      return { body: c.body, sep: c.sep, mark: 'yellow' };
    }
    return { body: c.body, sep: c.sep, mark: null };
  });

  if (highlight && !tagged.some((x) => x.mark)) {
    tagged[0].mark = 'yellow';
  }

  // Peel page citations out of marked clauses and merge adjacent runs sharing the exact same mark
  const runs = [];
  const pushRun = (text, mark) => {
    if (!text) return;
    const prev = runs[runs.length - 1];
    if (prev && prev.mark === mark) prev.text += text;
    else runs.push({ text, mark });
  };

  for (const t of tagged) {
    if (t.body) {
      for (const piece of splitCitationsOutOfMark(t.body, t.mark)) {
        pushRun(piece.text, piece.mark);
      }
    }
    if (t.sep) {
      pushRun(t.sep, null);
    }
  }
  return runs;
}

/**
 * Semantic multi-line stabilo formatter for PDF HTML (`box-decoration-break: clone` ensures crisp wrap across EVERY line!).
 */
function formatPdfBulletValue(val, highlight, warn = false, disableStabilo = false) {
  const runs = segmentTextForStabilo(val, { highlight, warn, disableStabilo });
  if (!runs.length) return esc(String(val ?? ''));
  return runs
    .map((r) => {
      if (r.mark === 'yellow') return `<mark class="stabilo-mark">${esc(r.text)}</mark>`;
      if (r.mark === 'red') return `<mark class="stabilo-warn-mark">${esc(r.text)}</mark>`;
      return esc(r.text);
    })
    .join('');
}

// Strip raw philological debug annotations (e.g. "(hlm. 30 vs H8 hlm. 32: ...)" or "[anomali: ...]")
// ONLY for clean collector's print readability (raw mode & audit drawer in web app remain untouched!).
function cleanDisplay(str) {
  return String(str ?? '')
    .replace(/\s*\(hlm\.\s*\d+\s*vs[^)]*\)/gi, ' (serta hari terkait di bab Rumah 8)')
    .replace(/\s*\(tercetak salah[^)]*\)/gi, '')
    .replace(/\s*\[anomali:\s*seharusnya\s+([^\]]+)\]/gi, ' (rujukan klasik: $1)')
    .replace(/\s*\[sic\]/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const SPECTRUM_LEGEND = [
  { lv: 5, short: 'Biru', color: '#2563eb', name: 'Biru ✦ Sangat Baik (80–100%)', desc: 'Indikator 4 kitab sangat selaras & lapang; jadikan rasa syukur dan semangat memberi manfaat.' },
  { lv: 4, short: 'Hijau', color: '#10b981', name: 'Hijau • Baik & Harmonis (68–79%)', desc: 'Mayoritas indikator positif & stabil; pertahankan konsistensi ikhtiar, amanah, dan akhlak baik.' },
  { lv: 3, short: 'Kuning', color: '#eab308', name: 'Kuning • Seimbang (56–67%)', desc: 'Perpaduan peluang dan ujian wajar; kuncinya ada pada kesabaran, ketelitian, dan strategi matang.' },
  { lv: 2, short: 'Jingga', color: '#f97316', name: 'Jingga • Perlu Waspada (44–55%)', desc: 'Ada catatan kehati-hatian; perkuat musyawarah, doa, dan kendali emosi sebelum mengambil langkah.' },
  { lv: 1, short: 'Merah', color: '#ef4444', name: 'Merah • Kehati-hatian Ekstra (<44%)', desc: 'Bukan pertanda sial mutlak, melainkan pengingat mawas diri untuk memperbanyak doa & sedekah.' },
];

const KITAB_IDENTITY = Object.freeze({
  bintang12: {
    id: 'bintang12',
    badge: 'KITAB A • BINTANG DUA BELAS',
    edition: 'Terjemah Abi Ma\'syar al-Falaki — Persama Press, Penang (1957)',
    cover: './assets/covers/cover-bintang-dua-belas.jpg',
    accent: '#38bdf8',
    printAccent: '#1d4ed8',
    printSoft: '#eff6ff',
  },
  tajulmuluk: {
    id: 'tajulmuluk',
    badge: 'KITAB B • TAJUL MULUK AL-MURASSA\'',
    edition: 'Matan Jawi Murni — Percetakan Almuarif, Pulau Pinang',
    cover: './assets/covers/cover-tajul-muluk.jpg',
    accent: '#34d399',
    printAccent: '#047857',
    printSoft: '#ecfdf5',
  },
  betaljemur: {
    id: 'betaljemur',
    badge: 'KITAB C • PRIMBON BETALJEMUR ADAMMAKNA',
    edition: 'KPH Cakraningrat — Keraton Ngayogyakarta Hadiningrat (No. 1–337)',
    cover: './assets/covers/cover-betaljemur.jpg',
    accent: '#fbbf24',
    printAccent: '#b45309',
    printSoft: '#fffbeb',
  },
  astronomy: {
    id: 'astronomy',
    badge: 'SAINS LANGIT NYATA • ASTRONOMI MODERN (IAU 13 RASI)',
    edition: 'Data Astronomi Modern — Terpisah Mutlak dari 4 Kitab Tradisional',
    cover: null,
    accent: '#c084fc',
    printAccent: '#6d28d9',
    printSoft: '#f5f3ff',
  },
  manazil: {
    id: 'manazil',
    badge: 'KITAB D • MANĀZIL AL-QAMAR — AL-BĪRŪNĪ (28 STASIUN BULAN)',
    edition: 'Al-Āthār al-Bāqiyah (1000 M, Manuskrip Edinburgh MS Or. 161 f.1r 1307 M) & Al-Tafhīm (1029 M)',
    cover: './assets/covers/cover-al-biruni-manazil.jpg',
    accent: '#818cf8',
    printAccent: '#3730a3',
    printSoft: '#eef2ff',
  },
});

// =========================================================================
// 1. STRICTLY ISOLATED PER-KITAB VERBATIM DOSSIER BUILDER
// ZERO MIXING: Every single section belongs to ONE & ONLY ONE source kitab!
// Every point uses `{ k: 'Bold Label', v: 'Verbatim content' }` for crisp Hanging-Indent!
// =========================================================================
export function buildCompanionNarrativeAndWirid(b, { lang = 'id' } = {}) {
  const b12 = b.kitabA.buruj.data;
  const sec = b12.section;
  const det = b12.details || {};
  const bp = b.kitabC.birthProfile.data;
  const tmLauh = b.kitabB.lauh.data;
  const tmCal = b.kitabB.calendarHisab.data;
  const tmDay = b.kitabB.dailyOmens.data;
  const tmPers = b.kitabB.personalProfile.data;
  const tmNaga = b.kitabB.nagaJekian.data;
  const ab = b.astroBirth.data;
  const ev = b.evaluation;

  const spectrumNarrative = SPECTRUM_LEGEND.find((s) => s.lv === ev.level) || SPECTRUM_LEGEND[2];
  const peakRow = [...bp.palSrigati96].sort((x, y) => y.numericScore - x.numericScore)[0];
  const lowRow = [...bp.palSrigati96].sort((x, y) => x.numericScore - y.numericScore)[0];
  const isFemale = b12.gender === 'Perempuan';

  const buildManazilSection = () =>
    b.manazil?.data
      ? [{
          kitab: KITAB_IDENTITY.manazil,
          headline: `Manzilah #${b.manazil.data.sidereal.num}: ${b.manazil.data.sidereal.name} (${b.manazil.data.sidereal.ar}) — ${b.manazil.data.sidereal.star}`,
          citation: `Al-Bīrūnī, Al-Āthār al-Bāqiyah (1000 M) hlm. 351–352 & Al-Tafhīm (1029 M) • ${b.manazil.data.ratingLabelId}`,
          cols: [
            [
              { k: 'Posisi Bulan Riil (Sidereal)', v: `Bujur Sidereal ${b.manazil.data.pos.moonSiderealLon}° (${b.manazil.data.sidereal.seasonId} • ${b.manazil.data.sidereal.starCount} bintang) • Fase ${b.manazil.data.pos.phaseId} (${b.manazil.data.pos.illuminationPct}%).` },
              { k: 'Makna & Pandangan Falak vs Arab (hlm. 352)', v: `${b.manazil.data.sidereal.meaningId}. Falak: ${b.manazil.data.sidereal.astronomersEn} | Arab klasik: ${b.manazil.data.sidereal.arabsEn}.` },
            ],
            [
              { k: 'Tabel Induk Al-Bīrūnī (hlm. 351)', v: `${b.manazil.data.ratingLabelId} • Cuaca: ${b.manazil.data.sidereal.weatherId} • Durasi Nau’: ${b.manazil.data.sidereal.nauDaysMost}/${b.manazil.data.sidereal.nauDaysDinawari} hari. ${b.manazil.data.sidereal.guidanceId}`, highlight: true },
              { k: 'Keterangan Anwā\' & Presesi', v: `${b.manazil.data.sidereal.anwaId} (Manzilah Tropis sebelum presesi: #${b.manazil.data.tropical.num} ${b.manazil.data.tropical.name}).` },
            ],
          ],
        }]
      : [];

  let kitabSections = [];
  let wiridTitle = 'Amalan, Doa & Wirid Penjaga Hati (Harian)';
  let wiridItems = [];
  let diagramGuide = [];

  if (b.intent === 'jodoh' && b.kitabC.marriageSuite) {
    const m = b.kitabC.marriageSuite.data;
    const pA = b.kitabA.partnership.data;
    const jB = b.kitabB.jodohCelaka.data;
    const topAkad = b.akadPlanner?.recommendations?.[0];
    const userIsMale = String(b.gender || 'L').toUpperCase() !== 'P';
    const userRoleLbl = userIsMale ? `Mempelai Pria (${b.displayName})` : `Mempelai Wanita (${b.displayName})`;
    const partnerRoleLbl = userIsMale ? `Mempelai Wanita (${b.partnerDisplay})` : `Mempelai Pria (${b.partnerDisplay})`;
    const hasMomJodoh = Boolean(String(b.form?.mother || b.motherDisplay || '').trim());

    kitabSections = [
      {
        kitab: KITAB_IDENTITY.bintang12,
        headline: `Keserasian Nama: ${pA.verdict} (Sisa ${pA.remainder}) ✦ Bab Nikah ${userRoleLbl}`,
        citation: `hlm. 3, 11 & ${sec.pages}`,
        cols: [
          [
            { k: 'Dasar Hitung Pasangan (hlm. 3 & 11)', v: `${userRoleLbl}: ${b.b12NameSourceLabel || b.displayName} (${b.nameJawi}) + ${partnerRoleLbl}: ${b.b12PartnerSourceLabel || b.partnerDisplay} (${b.partnerJawi}).` },
            { k: 'Kesesuaian Pasangan Bersama (hlm. 11)', v: `${pA.verdict} — ${pA.text}` },
            ...(hasMomJodoh
              ? [
                  { k: `Bab Perkawinan — ${userRoleLbl} (Rumah 7)`, v: det.marriage || '-' },
                  { k: `Bab Keturunan / Anak — ${userRoleLbl} (Rumah 5)`, v: det.children || '-' },
                ]
              : [
                  { k: `Catatan Individu — ${userRoleLbl}`, v: `Nama Ibu ${userRoleLbl} belum diisi, sehingga bab individu Rumah 5 & 7 tidak diterakan agar tidak keliru.` },
                ]),
          ],
          [
            { k: `Unsur & Perawakan — ${userRoleLbl}`, v: hasMomJodoh ? `${b12.burj.name} (${b12.burj.element}) — ${b12.effectiveCompat.replace(/\.+$/, '')}. ${det.physique || ''}`.trim() : 'Isi nama ibu kandung untuk membuka catatan unsur & perawakan individu.' },
            { k: `Catatan Individu — ${partnerRoleLbl}`, v: `Untuk rincian bab individu ${partnerRoleLbl} (Rumah 5, 7 & 12), cek juga profil ${b.partnerDisplay} bersama nama ibu kandungnya agar tidak tercampur dengan catatan ${userRoleLbl}.` },
            { k: `Hari Baik & Warna — ${userRoleLbl}`, v: hasMomJodoh ? `Hari baik: ${cleanDisplay(sec.luckyDay)}. ${det.clothing || cleanDisplay(sec.ring)}` : 'Gunakan hari terbaik dari saran kalender akad di bawah.' },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.tajulmuluk,
        headline: `Matriks 45 Pasangan (${jB.rm}, ${jB.rf}): ${jB.pair.status}`,
        citation: 'hlm. 62–63, 115, 122 & 125–126',
        cols: [
          [
            { k: 'Status Jodoh 45 Pasangan', v: `${jB.pair.status} — ${jB.pair.text}` },
            { k: 'Kasih–Benci (Mod 6, hlm. 115)', v: jB.kasihBenci },
          ],
          [
            { k: 'Kewaspadaan Fisik (Mod 9, hlm. 122)', v: `Titik perhatian tradisi: ${jB.celakaText} (pengingat menjaga kesehatan & keselamatan).` },
            { k: 'Dasar Hitung Tajul Muluk', v: 'Memakai 28 huruf Arab Mashriqi murni dari Nama Lengkap kedua pasangan tanpa dicampur Kitab A.' },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.betaljemur,
        headline: `11 Rumus Nikah (No. 15–25): Inti ${m.no22.name}`,
        citation: 'Pasal No. 15–25 & Saran Akad No. 34–39',
        cols: [
          [
            { k: 'Pancasuda Jodoh (No. 22)', v: `${m.no22.name} — ${m.no22.desc}` },
            { k: 'Weton & Hari (No. 15–17)', v: `No. 15: ${m.no15.meaning} • No. 16: ${m.no16.meaning} • No. 17 (${m.no17.pairLabel}): ${m.no17.meaning}.` },
            { k: 'Aksara Nama (No. 18–20)', v: `No. 18: ${m.no18?.meaning || '-'} • No. 19: ${m.no19?.meaning || '-'} • No. 20: ${m.no20?.meaning || '-'}.` },
          ],
          [
            { k: 'Kraton Mulyo (No. 21)', v: m.no21?.verdict || '-' },
            { k: 'Siklus 5 & Tanggal (No. 23–25)', v: `No. 23: ${m.no23.meaning} • No. 24: ${m.no24.result} • No. 25: ${m.no25.result}.` },
            { k: 'Saran Hari Akad (No. 34–35)', v: topAkad ? `Terdekat paling selaras: ${formatIndonesianDate(topAkad.isoDate)} (${topAkad.cal?.javanese?.wetonLabel || topAkad.baAkad?.data?.wetonLabel || 'Hari Selaras'}, skor ${topAkad.score}%).` : 'Tetapkan lewat musyawarah keluarga dan doa istikharah.' },
          ],
        ],
      },
      ...buildManazilSection(),
      {
        kitab: KITAB_IDENTITY.astronomy,
        headline: `Posisi Langit Nyata Lahir: ${ab.sun.iau13.name} (Presesi Δ ${ab.ayanamsaDeg}°)`,
        citation: 'IAU 1930 (13 Rasi) & Sidereal Lahiri',
        cols: [
          [
            { k: 'Matahari Lahir Riil (IAU)', v: `${ab.sun.iau13.name} (Zodiak kalender Tropis: ${ab.sun.tropicalSign.latin}, pergeseran presesi Δ ${ab.ayanamsaDeg}°).` },
            { k: 'Nakshatra Bulan & Aspek', v: `${ab.moon.nakshatra.name} Pada ${ab.moon.nakshatra.pada} • Aspek Solunar: ${ab.solunarAspect.name}.` },
          ],
        ],
      },
    ];
    diagramGuide = [
      'Diagram Donat merangkum proporsi indikator Baik (Biru), Sedang (Kuning), dan Waspada (Merah) dari seluruh rumus jodoh kitab klasik.',
      'Grafik Pal Srigati 108 Tahun memetakan ritme 6-tahunan sebagai bahan persiapan matang dalam membangun rumah tangga.',
    ];
  } else if (b.intent === 'hari-baik') {
    const dC = b.kitabC.directionsArch.data;
    const dB = b.kitabB.dailyOmens.data;
    const nB = b.kitabB.nagaJekian.data;
    const h = b.hajatPlanner?.audit;
    const topRec = b.hajatPlanner?.recommendations?.[0];

    kitabSections = [
      {
        kitab: KITAB_IDENTITY.bintang12,
        headline: `Sa'ah 12 Jam Lokal (${b.city.name}) — Terbit ${b.astroTarget.data.localSolar.sunrise} • Terbenam ${b.astroTarget.data.localSolar.sunset}`,
        citation: 'hlm. 6–9 (Sa\'ah 24 Jam Chaldean)',
        cols: [
          [
            { k: 'Ringkasan Sa\'ah Hari Ini', v: b.kitabA.saah.summary },
            { k: 'Panjang 1 Jam Sa\'ah Siang', v: `± ${b.astroTarget.data.localSolar.daySlotMin ?? 60} menit (menyesuaikan koordinat lintang/bujur riil ${b.city.name}).` },
          ],
          [
            { k: 'Panduan Jam Terbaik', v: 'Pilih jam berstatus Baik/Sangat Baik (Syams, Musytari, Zuhrah, Qamar — warna Biru/Hijau pada busur diagram).' },
            { k: 'Keselarasan Hari Rencana', v: `${formatIndonesianDate(b.targetCal.gregorian.isoDate)} ✦ Skor gabungan 4 kitab: ${h ? h.score : ev.score}%.` },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.tajulmuluk,
        headline: `Tanggal ${dB.day} Hijriah (${(dB.isNahasCipher || dB.isNahasHukama || dB.isNahasAkbar || dB.isKenangDay) ? 'Hari Nahas — Waspada' : 'Hari Aman'}) & Naga Mengedar`,
        citation: 'hlm. 17–22, 63–64 & 108–109',
        cols: [
          [
            { k: 'Kualitas Tanggal Lunar (hlm. 17–19)', v: dB.jafarDay },
            { k: 'Ketika Lima (hlm. 21–22)', v: `Utamakan waktu "Maisura" atau "Sri" (${(dB.ketikaSlots || []).filter((k) => k.status === 'Baik').map((k) => `${k.slot} ${k.key}`).join(' ✦ ') || 'cek jadwal siang'}); hindari waktu Kala/Brahma.` },
          ],
          [
            { k: 'Naga Mengedar (hlm. 63)', v: `Kepala di ${nB.naga.kepala} (hindari menghadapnya) ✦ Ekor di ${nB.naga.ekor} ✦ Mulai kerja: ${nB.naga.startWork}.` },
            { k: 'Jekian / Rijalul Ghaib (hlm. 64)', v: `Posisi: ${nB.jekian.dir} — ${nB.jekian.advice}` },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.betaljemur,
        headline: `Kompas Naga, Saat Agung & Rumah — ${b.targetCal.javanese.wetonLabel}`,
        citation: 'No. 136, 140, 147, 151, 176 & 220',
        cols: [
          [
            { k: 'Naga Tahun (No. 136)', v: `Kepala di ${dC.naga136.kepala} (pantang dihadapi) ✦ Ekor di ${dC.naga136.ekor} ✦ Punggung di ${dC.naga136.punggung}.` },
            { k: 'Arah Keunggulan Hari (No. 220)', v: `Arah Menang: ${dC.judi220.menang} ✦ Arah Kalah (hindari): ${dC.judi220.kalah}.` },
            { k: 'Rijalolah (No. 140)', v: dC.rijal140?.text || '-' },
          ],
          [
            { k: 'Waktu Baik Saat Agung (No. 147)', v: dC.saatAgung147.filter((x) => x.status === 'Baik').map((x) => `${x.name} (${x.range})`).join(' ✦ ') || 'Ikuti jam Sa\'ah & Ketika Lima yang baik.' },
            { k: 'Pindah & Bangun Rumah (No. 151 & 176)', v: `Pindah (No. 151): ${dC.pindah151?.text || '-'} ✦ Bangun (No. 176, Neptu Khusus ${dC.rumah176?.total ?? '-'}): ${dC.rumah176?.text || '-'}.` },
            { k: 'Saran Tanggal Terdekat', v: topRec ? `${formatIndonesianDate(topRec.isoDate)} (${topRec.cal?.javanese?.wetonLabel || topRec.wetonLabel || 'Hari Selaras'}, skor ${topRec.score}%).` : 'Awali setiap rencana baik dengan doa & persiapan matang.' },
          ],
        ],
      },
      ...buildManazilSection(),
      {
        kitab: KITAB_IDENTITY.astronomy,
        headline: `Langit Nyata Rencana: Matahari di ${b.astroTarget.data.sun.iau13.name} • ${b.astroTarget.data.moon.phaseLabel}`,
        citation: 'IAU 1930 & Ephemeris Lokal',
        cols: [
          [
            { k: 'Posisi Matahari & Bulan Riil', v: `Matahari IAU: ${b.astroTarget.data.sun.iau13.name} (Δ ${b.astroTarget.data.ayanamsaDeg}°) • Iluminasi Bulan: ${b.astroTarget.data.moon.illuminationPct}% (${b.astroTarget.data.moon.phaseLabel}).` },
          ],
        ],
      },
    ];
    diagramGuide = [
      'Kompas 8 Penjuru menandai arah selaras (Biru) dan arah kehati-hatian Naga (Merah) dari Betaljemur & Tajul Muluk.',
      'Busur 12 Sa\'ah Siang membagi waktu terbit hingga terbenam Matahari lokal menjadi 12 bagian jam planet Chaldean.',
    ];
  } else if (b.intent === 'rezeki') {
    // TOPIC-FOCUSED REZEKI, KARIER & NASIB (strictly provision, career, 6-yr cycle, work direction — NO marriage/children/physique dump!)
    const hasMomRez = Boolean(String(b.form?.mother || b.motherDisplay || '').trim());
    kitabSections = [
      hasMomRez
        ? {
            kitab: KITAB_IDENTITY.bintang12,
            headline: `Pola Rezeki & Hari Usaha — Buruj #${b12.burj.num} ${b12.burj.name} (${b12.burj.element})`,
            citation: `Rumah 2 (Harta) & ${sec.pages} (${b12.gender})`,
            cols: [
              [
                { k: 'Pola Rezeki & Harta (Rumah 2)', v: det.wealth || '-' },
                { k: 'Hari & Bulan Paling Mendukung Usaha', v: `Hari mujur: ${cleanDisplay(sec.luckyDay)} ✦ Hari waspada: ${cleanDisplay(sec.badDay)} ✦ Bulan Qibti baik: ${cleanDisplay(sec.copticGood || 'Umum')}.` },
              ],
              [
                { k: 'Arah & Langkah Usaha', v: `Arah usaha & perjalanan: ${cleanDisplay(sec.directions)}.` },
                { k: 'Pantangan & Kehati-hatian Harta', v: det.enemies || 'Hindari transaksi tergesa-gesa atau janji bisnis tanpa perjanjian tertulis.', warn: true },
              ],
            ],
          }
        : {
            kitab: KITAB_IDENTITY.bintang12,
            headline: 'Bagian Buruj Rezeki Tidak Dihitung — Membutuhkan Nama Ibu Kandung (hlm. 3)',
            citation: 'Batas Kejujuran Naskah (Tawaqquf)',
            cols: [[{ k: 'Alasan Tidak Diterakan', v: 'Kitab Bintang Dua Belas (hlm. 3) mewajibkan Nama + Nama Ibu Kandung untuk membuka bab Rumah 2 (Harta).' }]],
          },
      {
        kitab: KITAB_IDENTITY.tajulmuluk,
        headline: hasMomRez
          ? `Lauh Usaha: ${tmLauh.tablet} (Sisa ${tmLauh.r}) ✦ Arah Naga ${tmNaga.naga.ekor}`
          : `Tahun Daur ${tmCal.daurYear.name} (${tmCal.hijriYear} H) ✦ Arah Naga Usaha`,
        citation: 'hlm. 13, 17–19, 26–27 & 63',
        cols: [
          [
            ...(hasMomRez ? [{ k: 'Lauh Syams al-Ma\'arif (hlm. 26–27)', v: `${tmLauh.tablet} (Sisa ${tmLauh.r}) — cermin ketahanan rezeki & ikhtiar.` }] : []),
            { k: `Watak Tahun ${tmCal.daurYear.name} (hlm. 13)`, v: tmCal.yearOmen?.omen || 'Menjaga keseimbangan usaha halal, amanah, dan musyawarah.' },
          ],
          [
            { k: 'Arah Memulai Usaha / Kerja (hlm. 63)', v: `Mulai dari Ekor Naga ${tmNaga.naga.ekor} (arah kerja: ${tmNaga.naga.startWork}); hindari menghadap Kepala Naga ${tmNaga.naga.kepala}.` },
            { k: `Kualitas Tanggal Lahir (${tmDay.day} ${tmCal.monthName})`, v: tmDay.jafarDay },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.betaljemur,
        headline: `Bidang Usaha ${bp.wiji92.wiji} & Kurva Pal Srigati 108 Tahun (Neptu ${bp.nStd.total})`,
        citation: 'Pasal No. 92 (Wiji 5), No. 96 (Pal Srigati), No. 104 (Pancasuda) & No. 116',
        cols: [
          [
            { k: `Bidang Usaha & Profesi Cocok (No. 92 — ${bp.wiji92.wiji})`, v: adaptTextForGender(bp.wiji92.job, b.gender) },
            { k: 'Pola Rezeki Pancasuda (No. 104)', v: bp.pancasuda104.text },
          ],
          [
            { k: 'Puncak & Fase Hemat 6-Tahunan (No. 96)', v: `Puncak rezeki: usia ${peakRow.ageStart}–${peakRow.ageEnd} thn (skor ${peakRow.score}/9) ✦ Fase hemat/menabung: usia ${lowRow.ageStart}–${lowRow.ageEnd} thn (skor ${lowRow.score}/9).` },
            { k: `Sedekah & Pantangan Usaha (${bp.nabi116.nabi} — No. 116)`, v: adaptTextForGender(bp.nabi116.desc, b.gender) },
          ],
        ],
      },
      ...buildManazilSection(),
    ];
    diagramGuide = [
      'Grafik Pal Srigati 108 Tahun memetakan naik-turun rezeki tiap 6 tahun (skala 1–9): maksimalkan ekspansi di titik puncak & perkuat tabungan di fase rendah.',
      'Kompas Wiji 5 menunjukkan arah usaha paling selaras menurut Pasal No. 92 Betaljemur.',
    ];
  } else if (b.intent === 'tanya-cepat') {
    // TOPIC-FOCUSED TANYA CEPAT (ONLY Fal Rasul + Ilmu Nujum 21x21 + Adab Istikharah!)
    kitabSections = [
      {
        kitab: KITAB_IDENTITY.tajulmuluk,
        headline: `Kitab al-Fal: #${b.fal?.entry?.num || 1} ${b.fal?.entry?.name || '-'} (${b.fal?.entry?.status || '-'})`,
        citation: 'Bab Fal Rasul (hlm. 30–32) & Catatan Syaikh Ahmad al-Fatani',
        cols: [
          [
            { k: 'Hasil 4 Lemparan Fal', v: `Pola: ${(b.form?.falBits || []).join(' ')} → #${b.fal?.entry?.num || 1} ${b.fal?.entry?.name || '-'}.` },
            { k: 'Isi Petunjuk Naskah', v: b.fal?.entry?.omen || '-' },
          ],
          [
            { k: 'Catatan Kritis Penyunting Kitab (hlm. 32)', v: 'Syaikh Ahmad al-Fatani menegaskan di pinggir naskah bahwa Fal Rasul hanyalah wawasan budaya—tetap utamakan shalat Istikharah & akal sehat.' },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.betaljemur,
        headline: `Ilmu Nujum 21×21: Bagian ${b.nujum?.data?.bagian || 1}, Huruf ${b.nujum?.data?.letter || 'A'}`,
        citation: 'Pasal No. 337 (Matriks 441 Sel, hlm. 249–261)',
        cols: [
          [
            { k: `Pertanyaan Pilihan #${b.nujum?.data?.q || 1}`, v: b.nujum?.data?.questionText || '-' },
            { k: `Jawaban Matriks (Bagian ${b.nujum?.data?.bagian || 1} — Huruf ${b.nujum?.data?.letter || 'A'})`, v: b.nujum?.data?.answerText || '-' },
          ],
        ],
      },
    ];
    diagramGuide = [
      'Matriks 21×21 memetakan pertemuan nomor pertanyaan (1–21) dengan huruf pilihan (A–U) secara deterministik sesuai Pasal No. 337.',
    ];
  } else if (b.intent === 'manazil-bulan') {
    // TOPIC-FOCUSED KITAB KE-4 MANAZIL AL-QAMAR ONLY (+ Astronomy Comparison)
    kitabSections = [
      ...buildManazilSection(),
      {
        kitab: KITAB_IDENTITY.astronomy,
        headline: `Komparasi Presesi Bulan: Sidereal ${b.manazil?.data?.pos?.moonSiderealLon ?? '-'}° vs Tropis (Δ ${ab.ayanamsaDeg}°)`,
        citation: 'IAU 1930 • Meeus Ch. 47 • Ayanamsa Lahiri',
        cols: [
          [
            { k: 'Posisi Bulan Astronomis Nyata', v: `Rasi Bulan IAU: ${ab.moon.iau13.name} ✦ Fase: ${ab.moon.phaseLabel} (${ab.moon.illuminationPct}%) ✦ Nakshatra: ${ab.moon.nakshatra.name} Pada ${ab.moon.nakshatra.pada}.` },
          ],
        ],
      },
    ];
    diagramGuide = [
      'Cakram 28 Manāzil al-Qamar menandai posisi stasiun Bulan sejati (Sidereal) serta stasiun seberangnya (Raqīb) dari Tabel Induk Al-Bīrūnī hlm. 351–352.',
    ];
  } else if (b.intent === 'langit-nyata') {
    // TOPIC-FOCUSED BINTANG 13 LANGIT NYATA ONLY (+ Kebal Presesi Comparison)
    kitabSections = [
      {
        kitab: KITAB_IDENTITY.astronomy,
        headline: `Matahari Lahir Nyata di Rasi ${ab.sun.iau13.name} (IAU 1930: ${ab.sun.iau13.spanDeg}°, ${ab.sun.iau13.days} ✦ Δ ${ab.ayanamsaDeg}°)`,
        citation: 'IAU 1930 (Eugène Delporte) • NASA Space Place • Ayanamsa Lahiri',
        cols: [
          [
            { k: 'Zodiak Kalender vs Bintang 13 IAU', v: `Zodiak Tropis mencatat ${ab.sun.tropicalSign.latin} (${ab.sun.tropicalLon.toFixed(1)}°), namun akibat presesi poros Bumi 25.772 tahun, Matahari sejati berada di rasi ${ab.sun.iau13.name} (${ab.sun.iau13.approxDates}, bintang utama: ${ab.sun.iau13.brightStar || '-'}).` },
            { k: 'Posisi Bulan & Nakshatra', v: `Bulan di ${ab.moon.iau13.name} ✦ Fase ${ab.moon.phaseLabel} (${ab.moon.illuminationPct}%) ✦ Nakshatra ${ab.moon.nakshatra.name} Pada ${ab.moon.nakshatra.pada} ✦ Aspek Solunar: ${ab.solunarAspect.name}.` },
          ],
          [
            { k: 'Mengapa 2 Kitab Nusantara Kebal Presesi?', v: `Kitab Bintang Dua Belas (Buruj ${b12.burj.name}) dihitung dari abjad huruf Jawi, dan Betaljemur No. 117 (${bp.bintang117.name}) dihitung dari Neptu Weton (${bp.nStd.total}) — keduanya tidak bergeser oleh presesi kalender.` },
          ],
        ],
      },
      ...buildManazilSection(),
    ];
    diagramGuide = [
      'Peta Astrolabe membandingkan 12 Zodiak Tropis (cincin luar) dengan 13 Rasi IAU nyata termasuk Ophiuchus (cincin dalam).',
    ];
  } else if (b.intent === 'nama-anak' && b.babyAdvisor) {
    // TOPIC-FOCUSED SARAN NAMA ANAK (Child Name Audit Across 4 Books ONLY — NO adult marriage/enemies dump!)
    const ch = b.babyAdvisor.checked;
    const effB12 = ch.b12Child.data;
    const effBp = ch.baProfile.data;
    const effTmLauh = ch.tmLauh.data;
    kitabSections = [
      {
        kitab: KITAB_IDENTITY.bintang12,
        headline: `Buruj Calon Anak "${ch.childName}": ${effB12.burj.name} (${effB12.burj.element}) — ${ch.parentElementHarmony}`,
        citation: `hlm. 3 & ${effB12.section.pages}`,
        cols: [
          [
            { k: 'Arti & Ejaan Jawi Nama Anak', v: `${ch.childName} ("${ch.meaning}") ✦ Jawi: ${ch.dualChild.jawi.script}.` },
            { k: 'Keserasian Unsur Anak & Ibu', v: `${ch.parentElementHarmony} ✦ Hari baik anak: ${cleanDisplay(effB12.section.luckyDay)}.` },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.tajulmuluk,
        headline: `${effTmLauh.tablet} (Sisa ${effTmLauh.r}) ✦ 28 Huruf Arab "${ch.dualChild.tajul.script}"`,
        citation: 'hlm. 26–27 & 122',
        cols: [
          [
            { k: 'Lauh Syams al-Ma\'arif Anak', v: `${effTmLauh.tablet} (Sisa ${effTmLauh.r}) ✦ Titik perhatian kesehatan (Mod 9): ${ch.tmPers.data.celakaText}.` },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.betaljemur,
        headline: `Uji Nama Anak No. 65 (${ch.isNo65Cocok ? 'Cocok Sempurna ÷5' : `Sisa ${effBp.nama65.rem}`}) & Weton ${ch.cal.javanese.wetonLabel}`,
        citation: 'Pasal No. 65, No. 114 & No. 118',
        cols: [
          [
            { k: 'Aksara Nglegena & Watak Nama (No. 65 & 114)', v: `Aksara: [${ch.childAksara.join(', ')}] ✦ No. 65: ${ch.isNo65Cocok ? 'Cocok (habis dibagi 5)' : `Sisa ${effBp.nama65.rem}`} ✦ No. 114: ${effBp.nama114?.watak || '-'}.` },
            { k: 'Wuku & Pancasuda Lahir Anak', v: `Wuku ${effBp.wuku118.name} ✦ Pancasuda: ${effBp.pancasuda104.text}.` },
          ],
        ],
      },
      ...buildManazilSection(),
    ];
    diagramGuide = [
      'Radar 4 Kitab Nama Anak mengukur kecocokan Aksara Jawa No. 65, Keserasian Unsur Bintang 12, Lauh Tajul Muluk, dan Skor Total.',
    ];
  } else {
    // PROFIL & WATAK DIRI — FULL 4 STRICTLY ISOLATED KITAB SECTIONS!
    const effB12 = b12;
    const effSec = effB12.section;
    const effDet = effB12.details || {};
    const effBp = bp;
    const effTmLauh = tmLauh;
    const effPeak = [...effBp.palSrigati96].sort((x, y) => y.numericScore - x.numericScore)[0];
    const effLow = [...effBp.palSrigati96].sort((x, y) => x.numericScore - y.numericScore)[0];
    const effFemale = effB12.gender === 'Perempuan';

    const hasMomExp = Boolean(String(b.form?.mother || b.motherDisplay || '').trim());
    const hasDadExp = Boolean(String(b.form?.father || b.fatherDisplay || '').trim());
    const hasAnyParentExp = hasMomExp || hasDadExp;

    kitabSections = [
      hasMomExp
        ? {
            kitab: KITAB_IDENTITY.bintang12,
            headline: `Buruj #${effB12.burj.num}: ${effB12.burj.name} (${effB12.burj.latin}) — Unsur ${effB12.burj.element} ✦ Planet ${effB12.burj.planet}`,
            citation: `hlm. 3, 13–14 & ${effSec.pages} (${effB12.gender}) ✦ Dekan #${effB12.solvedDecan?.index || 1} (${effB12.solvedDecan?.label || '-'})`,
            cols: [
              [
                { k: 'Dasar Hitung (hlm. 3)', v: `${b.b12NameSourceLabel || b.displayName}.` },
                { k: 'Perawakan & Ciri Tubuh', v: effDet.physique || '-' },
                { k: effFemale ? 'Perkawinan / Suami (Rumah 7)' : 'Perkawinan / Istri (Rumah 7)', v: effDet.marriage || '-' },
                { k: 'Keturunan / Anak (Rumah 5)', v: effDet.children || '-' },
              ],
              [
                { k: 'Rezeki & Harta (Rumah 2)', v: effDet.wealth || '-' },
                { k: 'Kesehatan & Obat (Rumah 6)', v: effDet.health || '-' },
                { k: 'Ciri Musuh & Pantangan (Rumah 12)', v: effDet.enemies || '-', warn: true },
                { k: 'Hari, Arah, Usia & Pakaian', v: `Hari baik: ${cleanDisplay(effSec.luckyDay)} ✦ Waspada: ${cleanDisplay(effSec.badDay)} ✦ Arah: ${cleanDisplay(effSec.directions)} ✦ Usia kritis: ${cleanDisplay(effSec.criticalAges)} ✦ ${effDet.clothing || cleanDisplay(effSec.ring)}` },
              ],
            ],
          }
        : {
            kitab: KITAB_IDENTITY.bintang12,
            headline: 'Tidak Dihitung — Membutuhkan Nama Ibu Kandung (Kaidah hlm. 3)',
            citation: 'Batas Kejujuran Naskah (Tawaqquf)',
            cols: [
              [
                { k: 'Alasan Tidak Diterakan', v: 'Kitab Bintang Dua Belas (hlm. 3) mewajibkan penjumlahan nilai huruf Nama + Nama Ibu Kandung. Karena Nama Ibu belum tersedia, bagian Buruj 12 sengaja tidak dihitung agar tidak keliru.' },
              ],
            ],
          },
      {
        kitab: KITAB_IDENTITY.tajulmuluk,
        headline: hasMomExp
          ? `${effTmLauh.tablet} (Sisa ${effTmLauh.r}) ✦ Tahun Daur ${tmCal.daurYear.name} (${tmCal.hijriYear} H)`
          : `Tahun Daur ${tmCal.daurYear.name} (${tmCal.hijriYear} H) ✦ Kalender & Naga Lahir`,
        citation: hasMomExp
          ? 'hlm. 9–22, 26–27, 63 & 122 (28 Huruf Arab Murni)'
          : 'hlm. 9–22 & 63 (Khusus Bagian Berbasis Tanggal Lahir — Lauh Ibu Tidak Dihitung)',
        cols: [
          [
            ...(hasMomExp
              ? [{ k: 'Lauh Syams al-Ma\'arif (hlm. 26–27)', v: `${effTmLauh.tablet} (Sisa ${effTmLauh.r}) — dihitung murni dari Nama Lengkap 28 huruf Arab + Nama Ibu + tanggal Hijriah.` }]
              : [{ k: 'Lauh Syams al-Ma\'arif (hlm. 26–27)', v: 'Tidak diterakan karena memerlukan Nama Ibu Kandung.' }]),
            { k: `Tafsir Tanggal ${tmDay.day} ${tmCal.monthName} (hlm. 17–19)`, v: tmDay.jafarDay },
          ],
          [
            { k: 'Tahun Daur & Awal Muharram (hlm. 13, 22)', v: `Tahun ${tmCal.daurYear.name} (1 Muharram: ${tmCal.muharram1}) — ${tmCal.yearOmen?.omen || 'Menjaga keseimbangan ikhtiar dan keadilan.'}` },
            {
              k: hasAnyParentExp ? 'Titik Waspada & Naga (hlm. 63, 122)' : 'Naga Kuartal (hlm. 63)',
              v: hasAnyParentExp
                ? `Kewaspadaan fisik Mod 9: ${tmPers.celakaText} ✦ Naga Kuartal: Kepala ${tmNaga.naga.kepala}, Ekor ${tmNaga.naga.ekor}.`
                : `Naga Kuartal: Kepala ${tmNaga.naga.kepala}, Ekor ${tmNaga.naga.ekor}. (Bagian Mod 9 orang tua hlm. 122 tidak diterakan karena nama Ibu/Ayah belum tersedia.)`,
            },
          ],
        ],
      },
      {
        kitab: KITAB_IDENTITY.betaljemur,
        headline: `${b.birthCal.javanese.wetonLabel} (Neptu ${effBp.nStd.total}) ✦ ${effBp.bintang117.name} ✦ Wuku ${effBp.wuku118.name}`,
        citation: 'No. 2, 65, 92, 96, 104, 106–107, 114 & 116–118',
        cols: [
          [
            { k: `Perbintangan Weton (No. 117 — ${effBp.bintang117.name})`, v: `${effBp.bintang117.note} Kawan: ${effBp.bintang117.ally}; Lawan: ${effBp.bintang117.enemy}; Jaya: ${effBp.bintang117.glory}; Apes: ${effBp.bintang117.misfortune}; ${effBp.bintang117.ring}.` },
            { k: `Ramalan Nabi (No. 116 — ${effBp.nabi116.nabi})`, v: adaptTextForGender(effBp.nabi116.desc, b.gender) },
            { k: 'Aksara Nama Jawa (No. 65 & 114)', v: `No. 65: ${effBp.nama65.isCocok ? 'Cocok Sempurna (habis dibagi 5)' : `Sisa ${effBp.nama65.rem}`}${effBp.nama114 ? ` ✦ No. 114: ${adaptTextForGender(String(effBp.nama114.watak).replace(/\.+$/, ''), b.gender)}` : ''}.` },
          ],
          [
            { k: `Wuku ${effBp.wuku118.name} (No. 118)`, v: `Dewa: ${effBp.wuku118.dewa} ✦ Kayu: ${effBp.wuku118.kayu} ✦ Burung: ${effBp.wuku118.burung} ✦ Candra: ${effBp.wuku118.candra} ✦ Arah Kala 7 hr: duduk di ${effBp.wuku118.kala.seat} hadap ${effBp.wuku118.kala.facing}.` },
            { k: 'Pancasuda & Watak (No. 104, 106–107)', v: `Rakam: ${effBp.pancasuda104.text} ✦ ÷9: ${effBp.mod9_106.text} ✦ ÷8: ${adaptTextForGender(effBp.mod8_107.text, b.gender)}` },
            { k: 'Usaha & Pal Srigati (No. 92 & 96)', v: `${effBp.wiji92.wiji} (${effBp.wiji92.job}) ✦ Puncak usia ${effPeak.ageStart}–${effPeak.ageEnd} thn (skor ${effPeak.score}/9); fase hemat usia ${effLow.ageStart}–${effLow.ageEnd} thn (skor ${effLow.score}/9).` },
          ],
        ],
      },
      ...buildManazilSection(),
      {
        kitab: KITAB_IDENTITY.astronomy,
        headline: `Matahari Lahir Nyata di Rasi ${ab.sun.iau13.name} (IAU 1930: ${ab.sun.iau13.spanDeg}°, ${ab.sun.iau13.days} ✦ Δ ${ab.ayanamsaDeg}°)`,
        citation: 'IAU 1930 (Eugène Delporte) • NASA Space Place • Ayanamsa Lahiri',
        cols: [
          [
            { k: 'Komparasi Zodiak vs Bintang 13 IAU', v: `Zodiak kalender Tropis mencatat ${ab.sun.tropicalSign.latin} (${ab.sun.tropicalLon.toFixed(1)}°), namun akibat presesi sumbu Bumi 25.772 tahun, posisi Matahari sejati berada di rasi ${ab.sun.iau13.name} (${ab.sun.iau13.approxDates}, bintang utama: ${ab.sun.iau13.brightStar || '-'}).` },
          ],
          [
            { k: 'Bulan, Nakshatra & Solunar', v: `Fase Bulan: ${ab.moon.phaseLabel} (${ab.moon.illuminationPct}%) ✦ Nakshatra Bulan: ${ab.moon.nakshatra.name} Pada ${ab.moon.nakshatra.pada} ✦ Aspek Solunar: ${ab.solunarAspect.name}.` },
          ],
        ],
      },
    ];

    diagramGuide = [
      'Radar 4 Pilar merangkum keseimbangan Rezeki (Pal Srigati), Pancasuda (No. 104), Nama Aksara (No. 65), dan Watak Dasar (No. 106–107).',
      'Grafik Pal Srigati 108 Tahun adalah peta refleksi tiap 6 tahun—jadikan pengingat bersyukur di masa lapang & bersiap bijak di masa ujian.',
    ];
  }

  // DYNAMIC RESULT-SPECIFIC DOA & AMALAN PLANNER (Strict per Intent + Buruj 1–12 Kitab A hlm. 101–104 + Evaluation Tier — NOT always Ayat Kursi!)
  // Localized seamlessly via isolated `lentera-sanad-bridge` plugin (Kemenag RI in ID, Sahih International / Quran.com & Sunnah.com in EN!)
  const rawPlan = buildDynamicWiridPlan(b, { b12, ev });
  const isBabyLoc = b.intent === 'nama-anak' && Boolean(b.babyAdvisor);
  const effB12Loc = isBabyLoc ? b.babyAdvisor.checked.b12Child.data : b12;
  const hasMomLoc = Boolean(String(b.form?.mother || b.motherDisplay || '').trim()) || isBabyLoc;
  const dynamicPlan = localizeWiridPlanMeta(rawPlan, {
    lang,
    intent: b.intent,
    burjName: effB12Loc?.burj?.name || '',
    hasMom: hasMomLoc,
    wetonLabel: b.birthCal?.javanese?.wetonLabel || '',
  });
  wiridTitle = dynamicPlan.title;
  wiridItems = dynamicPlan.items;

  return {
    spectrumNarrative,
    kitabSections,
    diagramGuide,
    wiridTitle,
    wiridItems,
    wiridButtonTitle: dynamicPlan.buttonTitle,
    wiridButtonSub: dynamicPlan.buttonSub,
    wiridButtonTip: dynamicPlan.buttonTip,
    legend: SPECTRUM_LEGEND,
  };
}

// Official Lentera Sanad (`@LenteraSanad`) — Qur'an Kemenag RI & Hadits Shahih Reference Metadata
export const LENTERA_SANAD_BRIDGE = Object.freeze({
  channelName: 'Lentera Sanad',
  handle: '@LenteraSanad',
  channelUrl: 'https://www.youtube.com/@LenteraSanad',
  quranApiSource: 'Qur\'an Kemenag RI (quran.kemenag.go.id)',
  hadithSource: 'Hadits.id (Shahih → Hasan)',
});

function buildDynamicWiridPlan(b, { b12, ev }) {
  const isBaby = b.intent === 'nama-anak' && b.babyAdvisor;
  const effB12 = isBaby ? b.babyAdvisor.checked.b12Child.data : b12;
  const hasMom = Boolean(String(b.form?.mother || b.motherDisplay || '').trim()) || isBaby;
  const burjNum = hasMom ? Number(effB12?.burj?.num || 0) : 0;
  const burjName = effB12?.burj?.name || '';
  const tmLauh = isBaby ? b.babyAdvisor.checked.tmLauh.data : b.kitabB?.lauh?.data;
  const tmDay = b.kitabB?.dailyOmens?.data;
  const tmIsHayat = hasMom ? Boolean(tmLauh?.isHayat) : !(tmDay?.isNahas);
  const bp = isBaby ? b.babyAdvisor.checked.baProfile.data : b.kitabC?.birthProfile?.data;
  const nabi116Name = bp?.nabi116?.nabi || 'Weton Lahir';
  const wukuName = bp?.wuku118?.name || 'Wuku';
  const pancaText = String(bp?.pancasuda104?.text || '');
  const pancaNeedsCare = /lebu katiup|satria wirang|bumi kapetak|pisang punggel/i.test(pancaText);
  const mzSid = b.manazil?.data?.sidereal || null;
  const mzRating = mzSid?.rating || 'mumtazij';
  const mzLabel = mzSid ? `Manzilah #${mzSid.num} ${mzSid.name}` : 'Manāzil al-Qamar';

  const AYAT_KURSI_AR = 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ';
  const AYAT_KURSI_LATIN = 'Allāhu lā ilāha illā huw(a), al-ḥayyul-qayyūm(u), lā ta\'khużuhū sinatuw wa lā naum(un), lahū mā fis-samāwāti wa mā fil-arḍ(i), man żal-lażī yasyfa‘u ‘indahū illā bi\'iżnih(ī), ya‘lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai\'im min ‘ilmihī illā bimā syā\'(a), wasi‘a kursiyyuhus-samāwāti wal-arḍ(a), wa lā ya\'ūduhū ḥifẓuhumā, wa huwal-‘aliyyul-‘aẓīm(u).';
  const AYAT_KURSI_TR = 'Allah, tidak ada tuhan selain Dia, Yang Maha Hidup lagi terus-menerus mengurus (makhluk-Nya). Dia tidak dilanda kantuk dan tidak pula tidur. Milik-Nyalah apa yang ada di langit dan di bumi. Tidak ada yang dapat memberi syafaat di sisi-Nya tanpa izin-Nya. Dia mengetahui apa yang ada di hadapan dan di belakang mereka. Mereka tidak mengetahui sesuatu pun dari ilmu-Nya, kecuali apa yang Dia kehendaki. Kursi-Nya meliputi langit dan bumi, Dia tidak merasa berat memelihara keduanya, dan Dialah Yang Maha Tinggi lagi Maha Agung.';

  // ── 1. KITAB A (Bintang Dua Belas — Khusus Buruj 1–12 hlm. 101–104 atau Topik Khusus) ──
  const buildKitabADoa = () => {
    if (b.intent === 'jodoh') {
      return {
        kitabTag: 'KITAB A • BINTANG DUA BELAS (BAB NIKAH)',
        shortSub: 'QS. Al-Furqan 74 • Sakinah',
        wide: true,
        label: '1. Doa Keluarga Sakinah (QS. Al-Furqan: 74)',
        guide: 'Baca utuh 1× (atau 3×) selesai shalat fardhu mendoakan keserasian pasangan:',
        arab: 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا',
        latin: 'Rabbanā hab lanā min azwājinā wa żurriyyātinā qurrata a‘yuniw waj‘alnā lil-muttaqīna imāmā(n).',
        translation: 'Wahai Tuhan kami, anugerahkanlah kepada kami penyejuk mata dari pasangan dan keturunan kami serta jadikanlah kami sebagai pemimpin bagi orang-orang yang bertakwa.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/25?from=74&to=74',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 25:74) ✦ Lentera Sanad',
        note: `Diselaraskan dengan hasil Keserasian Nama & Bab Perkawinan Kitab A (${b.kitabA?.partnership?.data?.verdict || burjName}).`,
      };
    }
    if (b.intent === 'hari-baik') {
      return {
        kitabTag: 'KITAB A • BINTANG DUA BELAS (SA\'AH 24 JAM)',
        shortSub: 'QS. Thaha 25–28 • Doa Hajat',
        wide: true,
        label: '1. Doa Kelapangan & Kemudahan Urusan (QS. Thaha: 25–28)',
        guide: 'Baca utuh 1× pada jam Sa\'ah baik sebelum memulai akad, rapat, usaha, atau perjalanan:',
        arab: 'رَبِّ اشْرَحْ لِي صَدْرِي ﴿٢٥﴾ وَيَسِّرْ لِي أَمْرِي ﴿٢٦﴾ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ﴿٢٧﴾ يَفْقَهُوا قَوْلِي ﴿٢٨﴾',
        latin: 'Rabbisyraḥ lī ṣadrī. Wa yassir lī amrī. Waḥlul ‘uqdatam mil lisānī. Yafqahū qaulī.',
        translation: 'Wahai Tuhanku, lapangkanlah dadaku, mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku agar mereka mengerti perkataanku.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/20?from=25&to=28',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 20:25–28) ✦ Lentera Sanad',
        note: 'Doa Nabi Musa AS memohon kelapangan dada, kelancaran tutur, dan kemudahan segala hajat di waktu yang direncanakan.',
      };
    }
    if (b.intent === 'rezeki') {
      return {
        kitabTag: 'KITAB A • BINTANG DUA BELAS (RUMAH 2 REZEKI)',
        shortSub: 'QS. At-Talaq 2–3 • Ayat 1000 Dinar',
        wide: true,
        label: '1. Ayat Seribu Dinar — Jalan Keluar & Rezeki (QS. At-Talaq: 2–3)',
        guide: 'Baca utuh 1× (atau 3×) selesai Subuh & Dhuha sebelum berikhtiar:',
        arab: 'وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا ﴿٢﴾ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا ﴿٣﴾',
        latin: 'Wa may yattaqillāha yaj‘al lahū makhrajā(n). Wa yarzuqhu min ḥaiṡu lā yaḥtasib(u), wa may yatawakkal ‘alallāhi fa huwa ḥasbuh(ū), innallāha bāligu amrih(ī), qad ja‘alallāhu likulli syai\'in qadrā(n).',
        translation: 'Siapa yang bertakwa kepada Allah, niscaya Dia akan membukakan jalan keluar baginya dan menganugerahkan kepadanya rezeki dari arah yang tidak dia duga. Siapa yang bertawakal kepada Allah, niscaya Allah akan mencukupkan keperluannya. Sesungguhnya Allahlah yang menuntaskan urusan-Nya; sungguh Allah telah membuat ketentuan bagi setiap sesuatu.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/65?from=2&to=3',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 65:2–3) ✦ Lentera Sanad',
        note: `Menjadi penguat ikhtiar halal bagi hasil Rumah 2 (Harta & Rezeki) ${hasMom ? `Buruj ${burjName}` : 'Anda'}.`,
      };
    }
    if (isBaby) {
      return {
        kitabTag: 'KITAB A • BINTANG DUA BELAS (CALON BUAH HATI)',
        shortSub: 'Doa Perlindungan Anak (HR. Bukhari)',
        wide: true,
        label: '1. Doa Perlindungan Anak (HR. Bukhari No. 3371)',
        guide: 'Baca utuh 1× pagi & petang sambil mendoakan keselamatan buah hati:',
        arab: 'أُعِيذُكُمَا بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ',
        latin: 'U‘īżukumā bikalimātillāhit-tāmmati min kulli syaiṭāniw wa hāmmatiw wa min kulli ‘ainil lāmmah.',
        translation: 'Aku memohon perlindungan untuk kalian berdua dengan kalimat-kalimat Allah yang sempurna dari segala gangguan setan, binatang berbisa, dan setiap pandangan mata yang mendatangkan mudarat.',
        sanadUrl: 'https://www.hadits.id/hadits/bukhari/3120',
        sanadLabel: 'Shahih Al-Bukhari ✦ Lentera Sanad',
        note: `Doa Nabi Ibrahim yang dibacakan Rasulullah SAW bagi cucu beliau — selaras dengan nama calon anak (${burjName}).`,
      };
    }

    const burujMap = {
      1: {
        shortSub: 'Ali Imran 18 & Ayat Kursi • Hamal',
        label: '1. Ayat Kursi & Kesaksian Tauhid (QS. Al-Baqarah: 255 • Bab Al-Hamal hlm. 101)',
        guide: 'Baca utuh 1× dari awal hingga akhir (bukan dipotong) pagi & petang sesuai rujukan bab Buruj Al-Hamal:',
        arab: AYAT_KURSI_AR,
        latin: AYAT_KURSI_LATIN,
        translation: AYAT_KURSI_TR,
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/2?from=255&to=255',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 2:255) ✦ Lentera Sanad',
        note: 'Kitab A hlm. 101–102 merujuk khusus QS. Ali Imran: 18, Ar-Ra\'d: 11, dan Ayat Kursi sebagai benteng tauhid bagi Buruj Al-Hamal.',
      },
      2: {
        shortSub: 'QS. Al-Insyirah 1–8 • Ats-Tsaur',
        label: '1. Surah Al-Insyirah Utuh (QS. Al-Insyirah: 1–8 • Bab Ats-Tsaur hlm. 102)',
        guide: 'Baca utuh 1× (atau 3×) selesai shalat fardhu untuk melapangkan jalan & meredakan beban hati:',
        arab: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ﴿١﴾ وَوَضَعْنَا عَنْكَ وِزْرَكَ ﴿٢﴾ الَّذِي أَنْقَضَ ظَهْرَكَ ﴿٣﴾ وَرَفَعْنَا لَكَ ذِكْرَكَ ﴿٤﴾ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٦﴾ فَإِذَا فَرَغْتَ فَانْصَبْ ﴿٧﴾ وَإِلَىٰ رَبِّكَ فَارْغَبْ ﴿٨﴾',
        latin: 'Alam nasyraḥ laka ṣadrak(a). Wa waḍa‘nā ‘anka wizrak(a). Allażī anqaḍa ẓahrak(a). Wa rafa‘nā laka żikrak(a). Fa\'inna ma‘al-‘usri yusrā(n). Inna ma‘al-‘usri yusrā(n). Fa iżā faragta fanṣab. Wa ilā rabbika fargab.',
        translation: 'Bukankah Kami telah melapangkan dadamu (Nabi Muhammad), meringankan beban darimu yang memberatkan punggungmu, dan meninggikan sebutan namamu? Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan ada kemudahan. Apabila engkau telah selesai dari suatu kebajikan, teruslah bekerja keras dan hanya kepada Tuhanmu berharaplah.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/94?from=1&to=8',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 94:1–8) ✦ Lentera Sanad',
        note: 'Meneguhkan kesabaran unsur Tanah (Ats-Tsaur) bahwa setiap ujian pasti disertai kelapangan dari Allah SWT.',
      },
      3: {
        shortSub: 'QS. Thaha 25–28 • Al-Jauza\'',
        label: '1. Doa Nabi Musa — Kelapangan & Kefasihan (QS. Thaha: 25–28 • Bab Al-Jauza\' hlm. 102)',
        guide: 'Baca utuh 1× setiap pagi & sebelum bermusyawarah atau mengambil keputusan penting:',
        arab: 'رَبِّ اشْرَحْ لِي صَدْرِي ﴿٢٥﴾ وَيَسِّرْ لِي أَمْرِي ﴿٢٦﴾ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ﴿٢٧﴾ يَفْقَهُوا قَوْلِي ﴿٢٨﴾',
        latin: 'Rabbisyraḥ lī ṣadrī. Wa yassir lī amrī. Waḥlul ‘uqdatam mil lisānī. Yafqahū qaulī.',
        translation: 'Wahai Tuhanku, lapangkanlah dadaku, mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku agar mereka mengerti perkataanku.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/20?from=25&to=28',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 20:25–28) ✦ Lentera Sanad',
        note: 'Selaras dengan watak unsur Angin (Al-Jauza\') agar kecerdasan akal dan tutur kata selalu membawa manfaat serta keteduhan.',
      },
      4: {
        shortSub: 'QS. Al-Isra 82 & Ayat Kursi • Sarathan',
        label: '1. Ayat Kursi & Syifa\' (QS. Al-Baqarah: 255 & Al-Isra\': 82 • Bab As-Sarathan hlm. 102)',
        guide: 'Baca utuh 1× dari awal hingga akhir pada pagi, petang & sebelum tidur sesuai rujukan bab As-Sarathan:',
        arab: `${AYAT_KURSI_AR}\nوَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ`,
        latin: `${AYAT_KURSI_LATIN} Wa nunazzilu minal-qur\'āni mā huwa syifā\'uw wa raḥmatul lil-mu\'minīn(a).`,
        translation: `${AYAT_KURSI_TR} Dan Kami turunkan dari Al-Qur'an sesuatu yang menjadi penawar (penyembuh) dan rahmat bagi orang-orang mukmin.`,
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/17?from=82&to=82',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 2:255 & 17:82) ✦ Lentera Sanad',
        note: 'Kitab A hlm. 102 merujuk khusus QS. Al-Isra\': 82 (Syifa\') & Ayat Kursi bagi Buruj As-Sarathan sebagai penjaga kesehatan lahir batin.',
      },
      5: {
        shortSub: 'QS. At-Taubah 129 • Al-Asad',
        label: '1. Ayat Keteguhan & Tawakal (QS. At-Taubah: 129 • Bab Al-Asad hlm. 102)',
        guide: 'Baca utuh 7× pagi & 7× petang (HR. Abu Dawud) untuk keteduhan jiwa & wibawa yang bijak:',
        arab: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ ۖ عَلَيْهِ تَوَكَّلْتُ ۖ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
        latin: 'Ḥasbiyallāhu lā ilāha illā huw(a), ‘alaihi tawakkaltu wa huwa rabbul-‘arsyil-‘aẓīm(i).',
        translation: 'Cukuplah Allah bagiku. Tidak ada tuhan selain Dia. Hanya kepada-Nya aku bertawakal dan Dia adalah Tuhan pemilik ‘Arasy (singgasana) yang agung.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/9?from=129&to=129',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 9:129) ✦ Lentera Sanad',
        note: 'Menyejukkan sifat tegas unsur Api (Al-Asad) agar hati selalu tenang dan hanya bersandar kepada Allah SWT.',
      },
      6: {
        shortSub: 'QS. Al-Isra 82 & Asmaul Husna • Sunbulah',
        label: '1. Ayat Syifa\' & Asmaul Husna (QS. Al-Isra\': 82 • Bab As-Sunbulah hlm. 102–103)',
        guide: 'Baca utuh ayat di bawah 1× lalu zikirkan Asmaul Husna 33× pagi & petang:',
        arab: 'وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِلْمُؤْمِنِينَ ۙ وَلَا يَزِيدُ الظَّالِمِينَ إِلَّا خَسَارًا\nيَا حَفِيظُ يَا لَطِيفُ يَا شَافِي (33×)',
        latin: 'Wa nunazzilu minal-qur\'āni mā huwa syifā\'uw wa raḥmatul lil-mu\'minīn(a), wa lā yazīduẓ-ẓālimīna illā khasārā(n). Yā Ḥafīẓu, Yā Laṭīfu, Yā Syāfī (33×).',
        translation: 'Kami turunkan dari Al-Qur’an sesuatu yang menjadi penawar dan rahmat bagi orang-orang mukmin, sedangkan bagi orang-orang zalim hanya menambah kerugian. Wahai Yang Maha Menjaga, Maha Lembut, Maha Menyembuhkan.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/17?from=82&to=82',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 17:82) ✦ Lentera Sanad',
        note: 'Kitab A hlm. 102–103 merujuk khusus Asmaul Husna & QS. Al-Isra\': 82 bagi Buruj As-Sunbulah.',
      },
      7: {
        shortSub: 'QS. At-Talaq 2–3 • Al-Mizan',
        label: '1. Ayat Seribu Dinar — Keseimbangan & Jalan Keluar (QS. At-Talaq: 2–3 • Bab Al-Mizan hlm. 103)',
        guide: 'Baca utuh 1× selesai Subuh untuk menjaga keadilan langkah & kelapangan rezeki:',
        arab: 'وَمَنْ يَتَّقِ اللَّهَ يَجْعَلْ لَهُ مَخْرَجًا ﴿٢﴾ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ۚ وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا ﴿٣﴾',
        latin: 'Wa may yattaqillāha yaj‘al lahū makhrajā(n). Wa yarzuqhu min ḥaiṡu lā yaḥtasib(u), wa may yatawakkal ‘alallāhi fa huwa ḥasbuh(ū), innallāha bāligu amrih(ī), qad ja‘alallāhu likulli syai\'in qadrā(n).',
        translation: 'Siapa yang bertakwa kepada Allah, niscaya Dia membukakan jalan keluar baginya dan menganugerahkan rezeki dari arah yang tidak diduga. Siapa yang bertawakal kepada Allah, niscaya Allah mencukupkan keperluannya.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/65?from=2&to=3',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 65:2–3) ✦ Lentera Sanad',
        note: 'Menyelaraskan watak timbangan Al-Mizan agar ikhtiar usaha dan tawakal selalu berbuah berkah.',
      },
      8: {
        shortSub: 'QS. Al-Buruj 20–22 • Al-Aqrab',
        label: '1. Ayat Lauh Mahfuz & Bismillah al-Kafi (QS. Al-Buruj: 20–22 • Bab Al-Aqrab hlm. 103)',
        guide: 'Baca utuh 1× (atau 3×) pagi & petang sesuai rujukan bab Buruj Al-Aqrab:',
        arab: 'وَاللَّهُ مِنْ وَرَائِهِمْ مُحِيطٌ ﴿٢٠﴾ بَلْ هُوَ قُرْآنٌ مَجِيدٌ ﴿٢١﴾ فِي لَوْحٍ مَحْفُوظٍ ﴿٢٢﴾\nبِسْمِ اللَّهِ الْكَافِي، بِسْمِ اللَّهِ الشَّافِي',
        latin: 'Wallāhu miw warā\'ihim muḥīṭ(un). Bal huwa qur\'ānum majīd(un). Fī lauḥim maḥfūẓ(in). Bismillāhil-kāfī, bismillāhisy-syāfī.',
        translation: 'Padahal Allah mengepung dari belakang mereka. Bahkan, ia adalah Al-Qur’an yang mulia yang tersimpan dalam Lauhul Mahfuz. Dengan nama Allah Yang Maha Mencukupi, dengan nama Allah Yang Maha Menyembuhkan.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/85?from=20&to=22',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 85:20–22) ✦ Lentera Sanad',
        note: 'Kitab A hlm. 103 merujuk langsung QS. Al-Buruj: 20–22 dan zikir Bismillah al-Kafi/Syafi bagi Buruj Al-Aqrab.',
      },
      9: {
        shortSub: 'Al-Falaq & An-Nas • Al-Qaus',
        label: '1. Al-Mu\'awwidzatain Utuh (QS. Al-Falaq 1–5 & An-Nas 1–6 • Bab Al-Qaus hlm. 103)',
        guide: 'Baca utuh kedua surah di bawah 3× pagi, 3× petang & sebelum tidur:',
        arab: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ﴿١﴾ مَلِكِ النَّاسِ ﴿٢﴾ إِلَٰهِ النَّاسِ ﴿٣﴾ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ﴿٤﴾ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ﴿٥﴾ مِنَ الْجِنَّةِ وَالنَّاسِ ﴿٦﴾',
        latin: 'Qul a‘ūżu birabbil-falaq(i). Min syarri mā khalaq(a). Wa min syarri gāsiqin iżā waqab(a). Wa min syarrin-naffāṡāti fil-‘uqad(i). Wa min syarri ḥāsidin iżā ḥasad(a). Qul a‘ūżu birabbin-nās(i). Malikin-nās(i). Ilāhin-nās(i). Min syarril-waswāsil-khannās(i). Allażī yuwaswisu fī ṣudūrin-nās(i). Minal jinnati wan-nās(i).',
        translation: 'Katakanlah: Aku berlindung kepada Tuhan yang menguasai fajar, dari kejahatan makhluk-Nya, dari kejahatan malam apabila gelap gulita, dari kejahatan para penyihir, dan dari kejahatan orang dengki apabila ia dengki. Dan aku berlindung kepada Tuhan, Raja, dan Sembahan manusia, dari bisikan setan yang bersembunyi di dada manusia, dari golongan jin dan manusia.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/113?from=1&to=5',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 113 & 114) ✦ Lentera Sanad',
        note: 'Pelindung nabawi dari sifat hasad dan marabahaya perjalanan bagi pemilik Buruj Al-Qaus.',
      },
      10: {
        shortSub: 'Doa Benteng Tahassantu • Al-Jady',
        label: '1. Doa Benteng Tahassantu Billah (Rujukan Kitab A hlm. 103 • Bab Al-Jady)',
        guide: 'Baca utuh 1× pagi & petang dengan penuh tawakal kepada Allah Yang Maha Hidup:',
        arab: 'تَحَصَّنْتُ بِذِي الْعِزَّةِ وَالْجَبَرُوتِ، وَاعْتَصَمْتُ بِرَبِّ الْمَلَكُوتِ، وَتَوَكَّلْتُ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ، اللَّهُمَّ اصْرِفْ عَنَّا الْأَذَى إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
        latin: 'Taḥaṣṣantu biżil-‘izzati wal-jabarūt, wa‘taṣamtu birabbil-malakūt, wa tawakkaltu ‘alal-ḥayyil-lażī lā yamūt, Allāhumaṣrif ‘annal-ażā innaka ‘alā kulli syai\'in qadīr.',
        translation: 'Aku membentengi diri dengan Zat Pemilik kemuliaan dan keperkasaan, aku berpegang teguh kepada Tuhan semesta kerajaan langit dan bumi, dan aku bertawakal kepada Yang Maha Hidup dan tidak pernah mati. Ya Allah, palingkanlah dari kami segala marabahaya, sesungguhnya Engkau Maha Kuasa atas segala sesuatu.',
        sanadUrl: 'https://www.youtube.com/@LenteraSanad',
        sanadLabel: 'Doa Ma\'tsur Klasik ✦ Lentera Sanad',
        note: 'Kitab A hlm. 103 menuliskan khusus Doa Benteng Tahassantu Billah al-Hayy al-Qayyum bagi Buruj Al-Jady.',
      },
      11: {
        shortSub: 'QS. Ali Imran 18–19 • Ad-Dali',
        label: '1. Ayat Kesaksian Tauhid (QS. Ali Imran: 18–19 • Bab Ad-Dali hlm. 104)',
        guide: 'Baca utuh 1× selesai shalat Subuh & Maghrib sesuai rujukan bab Buruj Ad-Dali:',
        arab: 'شَهِدَ اللَّهُ أَنَّهُ لَا إِلَٰهَ إِلَّا هُوَ وَالْمَلَائِكَةُ وَأُولُو الْعِلْمِ قَائِمًا بِالْقِسْطِ ۚ لَا إِلَٰهَ إِلَّا هُوَ الْعَزِيزُ الْحَكِيمُ ﴿١٨﴾ إِنَّ الدِّينَ عِنْدَ اللَّهِ الْإِسْلَامُ ﴿١٩﴾',
        latin: 'Syahidallāhu annahū lā ilāha illā huw(a), wal-malā\'ikatu wa ulul-‘ilmi qā\'imam bil-qisṭ(i), lā ilāha illā huwal-‘azīzul-ḥakīm(u). Innad-dīna ‘indallāhil-islām(u).',
        translation: 'Allah menyatakan bahwa tidak ada tuhan selain Dia, Yang menegakkan keadilan; demikian pula para malaikat dan orang-orang berilmu. Tidak ada tuhan selain Dia, Yang Maha Perkasa lagi Maha Bijaksana. Sesungguhnya agama yang diridai di sisi Allah ialah Islam.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/3?from=18&to=19',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 3:18–19) ✦ Lentera Sanad',
        note: 'Kitab A hlm. 104 merujuk khusus QS. Ali Imran: 18–19 bagi pemilik Buruj Ad-Dali.',
      },
      12: {
        shortSub: 'Ayat Kursi & Mu\'awwidzatain • Al-Hut',
        label: '1. Hijab Dinding Badan: Ayat Kursi & Al-Falaq (QS. Al-Baqarah: 255 • Bab Al-Hut hlm. 104)',
        guide: 'Baca utuh 1× Ayat Kursi lalu 3× Al-Falaq pada pagi, petang & sebelum tidur:',
        arab: AYAT_KURSI_AR,
        latin: AYAT_KURSI_LATIN,
        translation: AYAT_KURSI_TR,
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/2?from=255&to=255',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 2:255) ✦ Lentera Sanad',
        note: 'Kitab A hlm. 104 merujuk rangkaian Al-Fatihah, Ayat Kursi & Al-Mu\'awwidzatain bagi Buruj Al-Hut.',
      },
    };
    const picked = burujMap[burjNum];
    if (picked) {
      return {
        kitabTag: `KITAB A • BINTANG DUA BELAS (${burjName.toUpperCase()})`,
        wide: true,
        ...picked,
      };
    }
    return ev.level <= 2
      ? {
          kitabTag: 'KITAB A • AMALAN PENGUAT HATI (TANPA NAMA IBU)',
          shortSub: 'Al-Falaq 1–5 • Penjaga Hati',
          wide: true,
          label: '1. Surah Al-Falaq Utuh (QS. Al-Falaq: 1–5)',
          guide: 'Baca utuh 3× pagi & petang (Buruj Kitab A tidak dihitung tanpa nama Ibu; doa ini sebagai penguat penjagaan diri):',
          arab: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ﴿١﴾ مِنْ شَرِّ مَا خَلَقَ ﴿٢﴾ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ﴿٣﴾ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ﴿٤﴾ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ ﴿٥﴾',
          latin: 'Qul a‘ūżu birabbil-falaq(i). Min syarri mā khalaq(a). Wa min syarri gāsiqin iżā waqab(a). Wa min syarrin-naffāṡāti fil-‘uqad(i). Wa min syarri ḥāsidin iżā ḥasad(a).',
          translation: 'Katakanlah: Aku berlindung kepada Tuhan yang menjaga fajar, dari kejahatan makhluk yang Dia ciptakan, dari kejahatan malam apabila telah gelap gulita, dari kejahatan para penyihir yang meniup pada buhul-buhul, dan dari kejahatan orang yang dengki apabila ia dengki.',
          sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/113?from=1&to=5',
          sanadLabel: 'Qur\'an Kemenag RI (QS. 113:1–5) ✦ Lentera Sanad',
          note: 'Memohon perlindungan Allah SWT dari segala marabahaya dan sifat dengki.',
        }
      : {
          kitabTag: 'KITAB A • AMALAN PENGUAT HATI (TANPA NAMA IBU)',
          shortSub: 'Al-Insyirah 1–8 • Kelapangan',
          wide: true,
          label: '1. Surah Al-Insyirah Utuh (QS. Al-Insyirah: 1–8)',
          guide: 'Baca utuh 1× (atau 3×) selesai shalat (Buruj Kitab A tidak dihitung tanpa nama Ibu):',
          arab: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ﴿١﴾ وَوَضَعْنَا عَنْكَ وِزْرَكَ ﴿٢﴾ الَّذِي أَنْقَضَ ظَهْرَكَ ﴿٣﴾ وَرَفَعْنَا لَكَ ذِكْرَكَ ﴿٤﴾ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٥﴾ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴿٦﴾ فَإِذَا فَرَغْتَ فَانْصَبْ ﴿٧﴾ وَإِلَىٰ رَبِّكَ فَارْغَبْ ﴿٨﴾',
          latin: 'Alam nasyraḥ laka ṣadrak(a). Wa waḍa‘nā ‘anka wizrak(a). Allażī anqaḍa ẓahrak(a). Wa rafa‘nā laka żikrak(a). Fa\'inna ma‘al-‘usri yusrā(n). Inna ma‘al-‘usri yusrā(n). Fa iżā faragta fanṣab. Wa ilā rabbika fargab.',
          translation: 'Bukankah Kami telah melapangkan dadamu, meringankan beban darimu, dan meninggikan sebutan namamu? Maka sesungguhnya beserta kesulitan ada kemudahan. Sesungguhnya beserta kesulitan ada kemudahan. Apabila engkau selesai dari suatu urusan, tetaplah bekerja keras dan hanya kepada Tuhanmu berharaplah.',
          sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/94?from=1&to=8',
          sanadLabel: 'Qur\'an Kemenag RI (QS. 94:1–8) ✦ Lentera Sanad',
          note: 'Melapangkan dada dan menumbuhkan keyakinan akan kemudahan dari Allah SWT.',
        };
  };

  // ── 2. KITAB B (Tajul Muluk — Lauh al-Hayat vs Lauh al-Mamat, Hari Nahas/Aman & Jodoh/Hajat) ──
  const buildKitabBDoa = () => {
    if (b.intent === 'jodoh') {
      return {
        kitabTag: 'KITAB B • TAJUL MULUK (MATRIKS JODOH & KASIH-BENCI)',
        label: '2. Doa Keberkahan Akad & Penyejuk Hati (HR. Abu Dawud No. 2130)',
        guide: 'Baca utuh 1× lalu zikirkan "Ya Latif" 33× untuk melembutkan komunikasi pasangan:',
        arab: 'بَارَكَ اللَّهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ\nيَا لَطِيفُ (33×)',
        latin: 'Bārakallāhu laka wa bāraka ‘alaika wa jama‘a bainakumā fī khair. Yā Laṭīf (33×).',
        translation: 'Semoga Allah memberkahimu, melimpahkan keberkahan atasmu, dan menghimpun kalian berdua dalam kebaikan. Wahai Zat Yang Maha Lembut.',
        sanadUrl: 'https://www.hadits.id/hadits/dawud/1819',
        sanadLabel: 'Shahih Sunan Abu Dawud ✦ Lentera Sanad',
        note: `Selaras hasil Tajul Muluk (${b.kitabB?.jodohCelaka?.data?.pair?.status || 'Matriks 45 Pasangan'}) agar kasih sayang tetap terjaga dari salah paham.`,
      };
    }
    if (b.intent === 'hari-baik') {
      return {
        kitabTag: 'KITAB B • TAJUL MULUK (TANGGAL LUNAR & NAGA)',
        label: '2. Doa Keberkahan Langkah & Tempat (QS. Al-Isra\': 80)',
        guide: 'Baca utuh 1× sebelum melangkah keluar rumah atau memulai pekerjaan di tanggal rencana:',
        arab: 'رَبِّ أَدْخِلْنِي مُدْخَلَ صِدْقٍ وَأَخْرِجْنِي مُخْرَجَ صِدْقٍ وَاجْعَلْ لِي مِنْ لَدُنْكَ سُلْطَانًا نَصِيرًا',
        latin: 'Rabbi adkhilnī mudkhala ṣidqiw wa akhrijnī mukhraja ṣidqiw waj‘al lī mil ladunka sulṭānan naṣīrā(n).',
        translation: 'Ya Tuhanku, masukkan aku (ke tempat dan keadaan apa saja) dengan cara yang benar, keluarkan pula aku dengan cara yang benar, dan berikanlah kepadaku dari sisi-Mu kekuasaan yang dapat menolongku.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/17?from=80&to=80',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 17:80) ✦ Lentera Sanad',
        note: `Menjadi pegangan tauhid atas catatan Tanggal ${tmDay?.day || ''} Hijriah (${(tmDay?.isNahasCipher || tmDay?.isNahasHukama || tmDay?.isNahasAkbar || tmDay?.isKenangDay) ? 'Hari Nahas — ekstra hati-hati' : 'Hari Aman'}) & arah Naga Kuartal.`,
      };
    }
    if (b.intent === 'rezeki') {
      return {
        kitabTag: 'KITAB B • TAJUL MULUK (LAUH & HARTA)',
        label: '2. Doa Kecukupan Rezeki Halal (HR. Tirmidzi No. 3563)',
        guide: 'Baca utuh 1× setiap pagi & zikirkan Ya Fattah Ya Razzaq 33×:',
        arab: 'اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ\nيَا فَتَّاحُ يَا رَزَّاقُ (33×)',
        latin: 'Allāhummakfinī biḥalālika ‘an ḥarāmika wa agninī bifaḍlika ‘amman siwāk. Yā Fattāḥu Yā Razzāq (33×).',
        translation: 'Ya Allah, cukupkanlah aku dengan rezeki halal-Mu sehingga terhindar dari yang haram, dan kayakanlah aku dengan karunia-Mu agar tidak bergantung kepada selain-Mu. Wahai Yang Maha Pembuka lagi Maha Pemberi Rezeki.',
        sanadUrl: 'https://www.hadits.id/hadits/tirmidzi/3486',
        sanadLabel: 'Hasan Sunan At-Tirmidzi ✦ Lentera Sanad',
        note: `Selaras status Tajul Muluk (${hasMom && tmLauh ? tmLauh.tablet : 'Kalender Hijriah'}) agar rezeki datang dari pintu halal yang menenteramkan.`,
      };
    }
    if (tmIsHayat) {
      return {
        kitabTag: `KITAB B • TAJUL MULUK (${hasMom && tmLauh ? 'LAUH AL-HAYAT' : 'HARI AMAN'})`,
        label: '2. Doa Syukur & Penjaga Nikmat (QS. An-Naml: 19)',
        guide: 'Baca utuh 1× selesai shalat sebagai pengikat keberkahan & kerendahan hati:',
        arab: 'رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ',
        latin: 'Rabbi auzi‘nī an asykura ni‘matakal-latī an‘amta ‘alayya wa ‘alā wālidayya wa an a‘mala ṣāliḥan tarḍāhu.',
        translation: 'Ya Tuhanku, anugerahkanlah aku ilham dan kemampuan untuk tetap mensyukuri nikmat-Mu yang telah Engkau anugerahkan kepadaku dan kepada kedua orang tuaku, serta untuk tetap mengerjakan kebajikan yang Engkau ridai.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/27?from=19&to=19',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 27:19) ✦ Lentera Sanad',
        note: `Menanggapi hasil baik Tajul Muluk (${hasMom && tmLauh ? `${tmLauh.tablet} Sisa ${tmLauh.r}` : `Tgl ${tmDay?.day || ''} Hijriah Aman`}) agar nikmat selalu diberkahi dan jauh dari sifat lalai.`,
      };
    }
    return {
      kitabTag: `KITAB B • TAJUL MULUK (${hasMom && tmLauh ? 'LAUH AL-MAMAT / WASPADA' : 'TGL NAHAS / WASPADA'})`,
      label: '2. Doa Nabi Yunus — Jalan Keluar & Tawakal (QS. Al-Anbiya\': 87)',
      guide: 'Baca utuh 3× (atau 11×) lalu zikirkan Hasbunallahu wa ni\'mal wakil 33×:',
      arab: 'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ\nحَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ (33×)',
      latin: 'Lā ilāha illā anta subḥānaka innī kuntu minaẓ-ẓālimīn(a). Ḥasbunallāhu wa ni‘mal-wakīl (33×).',
      translation: 'Tidak ada tuhan selain Engkau. Maha Suci Engkau. Sesungguhnya aku termasuk orang-orang yang zalim. Cukuplah Allah menjadi Penolong kami dan Dia sebaik-baik Pelindung.',
      sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/21?from=87&to=87',
      sanadLabel: 'Qur\'an Kemenag RI (QS. 21:87) ✦ Lentera Sanad',
      note: `Penguat hati atas catatan kehati-hatian Tajul Muluk (${hasMom && tmLauh ? `${tmLauh.tablet} Sisa ${tmLauh.r}` : 'Tanggal Waspada'}): bukan pertanda buruk mutlak, melainkan pengingat memperbanyak doa & istighfar.`,
    };
  };

  // ── 3. KITAB C (Primbon Betaljemur Adammakna — Weton, Pancasuda No. 104, Bab Nabi No. 116 & Wuku No. 118) ──
  const buildKitabCDoa = () => {
    if (isBaby) {
      return {
        kitabTag: `KITAB C • BETALJEMUR (WUKU ${wukuName.toUpperCase()})`,
        label: '3. Doa Keturunan Shalih & Berilmu (QS. Ali Imran: 38 & HR. Bukhari)',
        guide: 'Baca utuh 1× selesai shalat fardhu mendoakan masa depan buah hati:',
        arab: 'رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً إِنَّكَ سَمِيعُ الدُّعَاءِ\nاللَّهُمَّ فَقِّهْهُ فِي الدِّينِ وَعَلِّمْهُ التَّأْوِيلَ',
        latin: 'Rabbi hab lī mil ladunka żurriyyatan ṭayyibah(tan), innaka samī‘ud-du‘ā\'(i). Allāhumma faqqihhu fid-dīni wa ‘allimhut-ta\'wīl.',
        translation: 'Wahai Tuhanku, karuniakanlah kepadaku keturunan yang baik dari sisi-Mu; sesungguhnya Engkau Maha Mendengar doa. Ya Allah, fahamkanlah ia dalam urusan agama dan ajarkanlah kepadanya hikmah takwil.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/3?from=38&to=38',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 3:38) & Bukhari ✦ Lentera Sanad',
        note: `Menyelaraskan doa orang tua dengan catatan Weton & Wuku ${wukuName} pada Kitab Betaljemur.`,
      };
    }
    if (pancaNeedsCare || ev.level <= 2) {
      return {
        kitabTag: `KITAB C • BETALJEMUR (${nabi116Name.toUpperCase()} & WUKU ${wukuName.toUpperCase()})`,
        label: '3. Doa Keteguhan Hati & Sedekah Tolak Bala (QS. Ali Imran: 8)',
        guide: 'Baca utuh 1× selesai shalat & rutinkan sedekah ikhlas kepada yang membutuhkan:',
        arab: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً ۚ إِنَّكَ أَنْتَ الْوَهَّابُ',
        latin: 'Rabbanā lā tuzig qulūbanā ba‘da iż hadaitanā wa hab lanā mil ladunka raḥmah(tan), innaka antal-wahhāb(u).',
        translation: 'Wahai Tuhan kami, janganlah Engkau jadikan hati kami berpaling setelah Engkau berikan petunjuk kepada kami, dan anugerahkanlah kepada kami rahmat dari hadirat-Mu. Sesungguhnya Engkau Maha Pemberi.',
        sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/3?from=8&to=8',
        sanadLabel: 'Qur\'an Kemenag RI (QS. 3:8) ✦ Lentera Sanad',
        note: `Menjawab catatan kehati-hatian Pancasuda & Bab ${nabi116Name} (No. 116) / Wuku ${wukuName} (No. 118): dalam adab Islam, simbol sedekah tradisi kitab diwujudkan melalui sedekah halal ikhlas kepada fakir miskin.`,
      };
    }
    return {
      kitabTag: `KITAB C • BETALJEMUR (${nabi116Name.toUpperCase()} & WUKU ${wukuName.toUpperCase()})`,
      label: '3. Doa Sapu Jagat & Keberkahan Sedekah (QS. Al-Baqarah: 201)',
      guide: 'Baca utuh 1× (atau 3×) selesai shalat & iringi dengan sedekah Subuh ikhlas:',
      arab: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      latin: 'Rabbanā ātinā fid-dun-yā ḥasanataw wa fil-ākhirati ḥasanataw wa qinā ‘ażāban-nār(i).',
      translation: 'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.',
      sanadUrl: 'https://quran.kemenag.go.id/quran/per-ayat/surah/2?from=201&to=201',
      sanadLabel: 'Qur\'an Kemenag RI (QS. 2:201) ✦ Lentera Sanad',
      note: `Menyelaraskan potensi baik Weton ${b.birthCal?.javanese?.wetonLabel || ''}, Bab ${nabi116Name} (No. 116), dan Wuku ${wukuName} (No. 118) dengan sedekah ikhlas & kebaikan dunia-akhirat.`,
    };
  };

  // ── 4. KITAB D (Manāzil al-Qamar — Al-Bīrūnī hlm. 351–352: Sa'd vs Naḥs vs Mumtazij) ──
  const buildKitabDDoa = () => {
    if (mzRating === 'saad') {
      return {
        kitabTag: `KITAB D • MANĀZIL AL-BĪRŪNĪ (${mzLabel.toUpperCase()} — SA‘D / BAIK)`,
        label: '4. Doa Keberkahan & Istiqamah Langkah (HR. Ahmad)',
        guide: 'Baca utuh 1× pagi hari lalu lanjutkan Shalawat 11×:',
        arab: 'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَزِدْنَا مِنْ فَضْلِكَ\nاللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ (11×)',
        latin: 'Allāhumma bārik lanā fīmā razaqtanā wa zidnā min faḍlik. Allāhumma ṣalli ‘alā sayyidinā Muḥammad (11×).',
        translation: 'Ya Allah, berkahilah kami pada apa yang telah Engkau rezekikan kepada kami dan tambahkanlah bagi kami karunia-Mu. Ya Allah, limpahkanlah shalawat atas junjungan kami Nabi Muhammad.',
        sanadUrl: 'https://www.youtube.com/@LenteraSanad',
        sanadLabel: 'Doa Sunnah ✦ Lentera Sanad',
        note: `Sesuai status Baik (Sa'd) pada ${mzLabel} (hlm. 351): jadikan momentum lapang untuk menebar manfaat dan menjaga adab.`,
      };
    }
    if (mzRating === 'nahs') {
      return {
        kitabTag: `KITAB D • MANĀZIL AL-BĪRŪNĪ (${mzLabel.toUpperCase()} — NAḤS / WASPADA)`,
        label: '4. Doa Perlindungan dari Kesedihan & Keraguan (HR. Bukhari No. 6369)',
        guide: 'Baca utuh 1× pagi & petang lalu Istighfar 33× untuk menenangkan pikiran:',
        arab: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ\nأَسْتَغْفِرُ اللَّهَ الْعَظِيمَ (33×)',
        latin: 'Allāhumma innī a‘ūżu bika minal-hammi wal-ḥazan, wa a‘ūżu bika minal-‘ajzi wal-kasal. Astagfirullāhal-‘aẓīm (33×).',
        translation: 'Ya Allah, sesungguhnya aku berlindung kepada-Mu dari rasa gundah dan kesedihan, serta aku berlindung kepada-Mu dari kelemahan dan kemalasan. Aku memohon ampun kepada Allah Yang Maha Agung.',
        sanadUrl: 'https://www.hadits.id/hadits/bukhari/5892',
        sanadLabel: 'Shahih Al-Bukhari ✦ Lentera Sanad',
        note: `Sesuai catatan Waspada Klasik (Naḥs) pada ${mzLabel} (hlm. 351): pengingat menunda keputusan tergesa, menjaga lisan, dan memperbanyak istighfar.`,
      };
    }
    return {
      kitabTag: `KITAB D • MANĀZIL AL-BĪRŪNĪ (${mzLabel.toUpperCase()} — SEIMBANG)`,
      label: '4. Doa Memohon Pilihan Terbaik (HR. Tirmidzi No. 3516)',
      guide: 'Baca utuh 1× sebelum mengambil keputusan penting, lalu Istighfar 33×:',
      arab: 'اللَّهُمَّ خِرْ لِي وَاخْتَرْ لِي\nأَسْتَغْفِرُ اللَّهَ الْعَظِيمَ (33×)',
      latin: 'Allāhumma khir lī wakhtar lī. Astagfirullāhal-‘aẓīm (33×).',
      translation: 'Ya Allah, pilihkanlah yang terbaik untukku dan tentukanlah bagiku jalan yang paling maslahat. Aku memohon ampun kepada Allah Yang Maha Agung.',
      sanadUrl: 'https://www.hadits.id/hadits/tirmidzi/3438',
      sanadLabel: 'Sunan At-Tirmidzi ✦ Lentera Sanad',
      note: `Sesuai sifat Campuran/Seimbang (Mumtazij) pada ${mzLabel} (hlm. 351): memohon petunjuk Allah agar selalu memilih jalan yang paling maslahat.`,
    };
  };

  const itemA = buildKitabADoa();
  const itemB = buildKitabBDoa();
  const itemC = buildKitabCDoa();
  const itemD = buildKitabDDoa();

  const titleByIntent = {
    jodoh: 'Doa & Amalan 4 Kitab — Keharmonisan Rumah Tangga',
    'hari-baik': 'Doa & Amalan 4 Kitab — Memulai Hajat & Rencana Baik',
    rezeki: 'Doa & Amalan 4 Kitab — Kelapangan Rezeki Halal',
    'nama-anak': 'Doa & Amalan 4 Kitab — Perlindungan & Berkah Buah Hati',
  };
  const btnTitleByIntent = {
    jodoh: 'Doa Sakinah (4 Kitab)',
    'hari-baik': 'Doa Hajat (4 Kitab)',
    rezeki: 'Doa Rezeki (4 Kitab)',
    'nama-anak': 'Doa Anak (4 Kitab)',
  };

  return {
    title: titleByIntent[b.intent] || `Doa & Amalan Khusus 4 Kitab (${hasMom ? burjName : b.birthCal?.javanese?.wetonLabel || 'Profil'})`,
    buttonTitle: btnTitleByIntent[b.intent] || 'Lihat Doa 4 Kitab',
    buttonSub: itemA.shortSub || 'Sesuai hasil 4 kitab Anda',
    buttonTip: `Klik untuk membaca 4 rangkaian doa lengkap (Arab, Latin & Terjemahan Kemenag RI / Lentera Sanad) sesuai hasil Kitab A (${hasMom ? burjName : 'Umum'}), Kitab B (${tmIsHayat ? 'Hayat/Aman' : 'Waspada'}), Kitab C (${wukuName}), dan Kitab D (${mzLabel}).`,
    items: [itemA, itemB, itemC, itemD],
  };
}

// Extra classical/ambiguous terms & explicit Editor Notes explained cleanly at the end of every PDF/PNG
const PDF_EDITOR_NOTE_RULES = Object.freeze([
  {
    re: /catatan editor hlm\.\s*122|Farajnya\s*\(perempuan\)\s*\/\s*Zakarnya/i,
    term: 'Catatan Editor (Tajul Muluk hlm. 122)',
    desc: 'Pada cetakan asli Tajul Muluk hlm. 122 baris sisa 9 hanya tertulis "farajnya" (perempuan). Tim editor melengkapi padanan anatomis bagi laki-laki ("zakarnya" / area saluran kemih & organ reproduksi) semata sebagai pengingat menjaga kebersihan dan kesehatan diri—bukan vonis penyakit.',
    isEditorNote: true,
  },
  {
    re: /rujukan klasik:|serta hari terkait di bab Rumah 8/i,
    term: 'Catatan Koreksi Cetak (Errata Naskah)',
    desc: 'Beberapa cetakan lama kitab memiliki selisih cetak antar-halaman; teks pada dokumen ini telah dirapikan merujuk bab terkait di kitab yang sama tanpa mencampur ketentuan antar-kitab.',
    isEditorNote: true,
  },
]);

const PDF_EXTRA_AMBIGUOUS_TERMS = Object.freeze([
  ['Maghrib', 'Bahasa Arab klasik: arah Barat (arah Matahari terbenam).'],
  ['Naga Kuartal', 'Posisi simbolis arah Naga yang bergeser setiap 3 bulan Hijriah (Tajul Muluk hlm. 63): hindari menghadap Kepala Naga, mulai langkah dari arah Ekor.'],
  ['Mod 9', 'Sisa pembagian total nilai huruf dengan 9 (sisa 0 dihitung 9) — metode klasik "gugurkan sembilan-sembilan".'],
  ['Mod 6', 'Sisa pembagian total angka dengan 6 (sisa 0 dihitung 6) untuk melihat dinamika kecocokan di kitab klasik.'],
  ['Dekan', 'Pembagian tiap bintang (30°) menjadi 3 bagian masing-masing 10° untuk ketelitian watak di Kitab Bintang Dua Belas.'],
  ['Candra', 'Perumpamaan puitis/lambang watak dalam tradisi Wuku Jawa (Betaljemur No. 118).'],
  ['Rakam', 'Tabel Neptu khusus Betaljemur No. 104 untuk membaca pembawaan Pancasuda (berbeda dari Neptu Standar No. 2).'],
  ['Ayanamsa', 'Besar sudut pergeseran presesi sumbu Bumi antara zodiak kalender Tropis dengan letak bintang nyata (Sidereal Lahiri ≈ 24°).'],
  ['Solunar', 'Sudut relatif antara Matahari dan Bulan saat kelahiran (misalnya Konjungsi, Oposisi, Trine) dalam astronomi pengamatan.'],
]);

/**
 * Dynamically scans the actual text rendered inside THIS user's dossier and returns
 * (1) any triggered Editor Notes (e.g. "catatan editor hlm. 122") and
 * (2) concise, everyday-Indonesian explanations for classical/ambiguous terms appearing in the document.
 */
export function buildPdfEditorNotesAndGlossary(guide) {
  const corpus = (guide?.kitabSections || [])
    .map((sec) => {
      const colTxt = (sec.cols || [])
        .flat()
        .map((it) => `${it.k || ''}: ${it.v || ''}`)
        .join(' ');
      return `${sec.headline || ''} ${sec.citation || ''} ${colTxt}`;
    })
    .join('\n');

  const notes = [];
  const seen = new Set();
  const pushEntry = (term, desc, isEditorNote = false) => {
    const key = term.toLowerCase().replace(/[^a-z0-9]+/g, '');
    if (seen.has(key)) return;
    seen.add(key);
    notes.push({ term, desc, isEditorNote });
  };

  // 1. Always surface any triggered Editor Notes FIRST!
  for (const rule of PDF_EDITOR_NOTE_RULES) {
    if (rule.re.test(corpus)) {
      pushEntry(rule.term, rule.desc, true);
    }
  }

  // 2. Match archaic/ambiguous classical phrases from central glossary bank
  const matchWord = (phrase) => {
    const escP = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(?<![\\p{L}])${escP}(?![\\p{L}])`, 'iu').test(corpus);
  };

  for (const [phrase, tip] of ARCHAIC_PHRASE_TOOLTIPS) {
    if (notes.length >= 10) break;
    if (matchWord(phrase)) pushEntry(phrase, tip, false);
  }

  for (const [phrase, tip] of PDF_EXTRA_AMBIGUOUS_TERMS) {
    if (notes.length >= 10) break;
    if (matchWord(phrase)) pushEntry(phrase, tip, false);
  }

  for (const g of GLOSSARY_TERMS) {
    if (notes.length >= 10) break;
    if ((g.aliases || []).some((a) => matchWord(a))) {
      pushEntry(g.term, g.short, false);
    }
  }

  return notes;
}

// =========================================================================
// 2. STANDALONE 2D ARTWORK & SVG VECTOR GENERATORS
// =========================================================================
function buildStandaloneBurujCrestSvg(bundle) {
  const b12 = bundle.kitabA.buruj.data;
  const ct = bundle.cardTheme;
  const accent = ct.accent || '#38bdf8';
  const innerArt = renderBuruj2DArtSvg(b12.burj.num, b12.burj.element).replace(/\sclass="[^"]*"/g, '');
  const seed = (b12.burj.num * 37 + bundle.displayName.length * 13) % 97;
  const starPts = Array.from({ length: 5 }, (_, i) => {
    const ang = ((seed * 13 + i * 68) % 360) * (Math.PI / 180);
    const rad = 28 + ((seed + i * 11) % 11);
    return [52 + rad * Math.cos(ang), 52 + rad * Math.sin(ang)];
  });
  const starPath = starPts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 104" width="104" height="104">
    <circle cx="52" cy="52" r="49" fill="#091326" stroke="${accent}" stroke-width="1.8" stroke-dasharray="4 3" />
    <circle cx="52" cy="52" r="42" fill="#0d1b36" stroke="rgba(255,255,255,0.22)" stroke-width="1" />
    <polyline points="${starPath}" fill="none" stroke="${accent}" stroke-width="1" opacity="0.48" />
    ${starPts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.5" fill="#ffffff" opacity="0.82" />`).join('')}
    ${innerArt}
  </svg>`;
}

function buildStandaloneKitabEmblemSvg(kitabKey) {
  const svgs = {
    bintang12: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><circle cx="14" cy="14" r="11" fill="rgba(56,189,248,0.22)" stroke="#60a5fa" stroke-width="1.6"/><polygon points="14,4 16.4,11.6 24,14 16.4,16.4 14,24 11.6,16.4 4,14 11.6,11.6" fill="#7dd3fc"/><circle cx="14" cy="14" r="2.2" fill="#0f172a"/></svg>`,
    tajulmuluk: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><rect x="5" y="5" width="18" height="18" rx="3" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="1.5"/><rect x="6.5" y="6.5" width="15" height="15" rx="2" transform="rotate(45 14 14)" fill="rgba(16,185,129,0.34)" stroke="#6ee7b7" stroke-width="1.4"/><circle cx="14" cy="14" r="2.6" fill="#a7f3d0"/></svg>`,
    betaljemur: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path d="M14 3.5c3 3.2 3 7.3 0 10.5-3-3.2-3-7.3 0-10.5Z" fill="#fcd34d"/><path d="M14 24.5c3-3.2 3-7.3 0-10.5-3 3.2-3 7.3 0 10.5Z" fill="#f59e0b"/><path d="M3.5 14c3.2-3 7.3-3 10.5 0-3.2 3-7.3 3-10.5 0Z" fill="#fbbf24"/><path d="M24.5 14c-3.2-3-7.3-3-10.5 0 3.2 3 7.3 3 10.5 0Z" fill="#fbbf24"/><circle cx="14" cy="14" r="2.4" fill="#fffbeb" stroke="#b45309" stroke-width="1.2"/></svg>`,
    astronomy: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><circle cx="14" cy="14" r="6" fill="rgba(192,132,252,0.4)" stroke="#c084fc" stroke-width="1.6"/><ellipse cx="14" cy="14" rx="11.5" ry="4.2" transform="rotate(-24 14 14)" fill="none" stroke="#7dd3fc" stroke-width="1.5"/><circle cx="22" cy="9.5" r="2" fill="#fde68a"/></svg>`,
    manazil: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><circle cx="14" cy="14" r="11" fill="rgba(99,102,241,0.28)" stroke="#818cf8" stroke-width="1.5" stroke-dasharray="2.5 2"/><circle cx="13" cy="14" r="6.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/><circle cx="16.2" cy="12.5" r="5" fill="#1e1b4b"/><circle cx="20.5" cy="9" r="1.7" fill="#7dd3fc"/></svg>`,
  };
  return svgs[kitabKey] || svgs.bintang12;
}

function buildOrnateCornerSvg(accent = '#38bdf8') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56">
    <path d="M4 52V14Q4 4 14 4H52" fill="none" stroke="${accent}" stroke-width="1.8" opacity="0.8"/>
    <path d="M10 46V16Q10 10 16 10H46" fill="none" stroke="#fde68a" stroke-width="0.9" opacity="0.55"/>
    <polygon points="10,10 14,14 10,18 6,14" fill="#fde68a" opacity="0.85"/>
    <circle cx="24" cy="10" r="1.5" fill="${accent}" opacity="0.7"/>
    <circle cx="10" cy="24" r="1.5" fill="${accent}" opacity="0.7"/>
  </svg>`;
}

function normalizeSvgForRaster(svgMarkup, fallbackW, fallbackH) {
  if (!svgMarkup) return '';
  let s = String(svgMarkup).trim();
  if (!s.includes('xmlns=')) s = s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
  const vb = s.match(/viewBox="0\s+0\s+([\d.]+)\s+([\d.]+)"/);
  const w = vb ? Number(vb[1]) : fallbackW;
  const h = vb ? Number(vb[2]) : fallbackH;
  if (!/\swidth=/.test(s.slice(0, 120))) {
    s = s.replace('<svg ', `<svg width="${w}" height="${h}" font-family="Segoe UI, Arial, sans-serif" `);
  } else {
    s = s.replace('<svg ', '<svg font-family="Segoe UI, Arial, sans-serif" ');
  }
  return s;
}

function buildDiagramsForBundle(b) {
  const ct = b.cardTheme;
  const ev = b.evaluation;
  const bp = b.kitabC.birthProfile.data;
  const accent = ct.accent || '#38bdf8';

  if (b.intent === 'jodoh') {
    return {
      frontTitle: 'Proporsi Keserasian 4 Kitab Klasik',
      frontSvg: normalizeSvgForRaster(renderCompatibilityDonutSvg(ev.stats), 172, 172),
      backTitle: `Grafik Siklus Pal Srigati 108 Tahun — Neptu ${bp.nStd.total}`,
      backSvg: normalizeSvgForRaster(renderPalSrigatiSvg(bp.palSrigati96, accent), 680, 166),
    };
  }
  if (b.intent === 'hari-baik') {
    const dC = b.kitabC.directionsArch.data;
    const nB = b.kitabB.nagaJekian.data;
    const ls = b.astroTarget.data.localSolar;
    return {
      frontTitle: 'Kompas 8 Penjuru Arah Hajat',
      frontSvg: normalizeSvgForRaster(
        renderCompassRoseSvg({
          goodDirs: [dC.naga136.ekor, dC.naga136.punggung, dC.judi220.menang],
          avoidDirs: [dC.naga136.kepala, nB.naga.kepala],
          centerLabel: 'NAGA',
        }),
        208,
        212
      ),
      backTitle: `Busur 12 Jam Sa'ah Siang (${b.city.name})`,
      backSvg: normalizeSvgForRaster(renderSolarArcSvg(b.kitabA.saah.data.dayHours, ls.daySlots, ls.sunrise, ls.sunset), 320, 162),
    };
  }
  if (b.intent === 'tanya-cepat' && b.kitabC.ilmuNujum) {
    return {
      frontTitle: 'Matriks Ilmu Nujum 21×21 & 4 Lemparan Fal',
      frontSvg: normalizeSvgForRaster(
        renderOracleMatrixSvg({
          q: b.kitabC.ilmuNujum.data.q,
          l: b.kitabC.ilmuNujum.data.l,
          bagian: b.kitabC.ilmuNujum.data.bagian,
          falBits: b.form.falBits,
          accent,
        }),
        280,
        156
      ),
      backTitle: `Grafik Siklus Pal Srigati 108 Tahun — Neptu ${bp.nStd.total}`,
      backSvg: normalizeSvgForRaster(renderPalSrigatiSvg(bp.palSrigati96, accent), 680, 166),
    };
  }
  if (b.intent === 'langit-nyata') {
    return {
      frontTitle: 'Peta Langit Presesi (Tropis vs 13 Rasi IAU)',
      frontSvg: normalizeSvgForRaster(renderAstrolabeSkySvg(b.astroBirth), 280, 280),
      backTitle: `Grafik Siklus Pal Srigati 108 Tahun — Neptu ${bp.nStd.total}`,
      backSvg: normalizeSvgForRaster(renderPalSrigatiSvg(bp.palSrigati96, accent), 680, 166),
    };
  }

  const st = ev.stats || {};
  return {
    frontTitle: 'Radar Harmoni 4 Pilar',
    frontSvg: normalizeSvgForRaster(
      renderHarmonicRadarSvg(
        [
          { label: 'Rezeki', score: st.srigatiPct || 70 },
          { label: 'Pancasuda', score: st.rakamScore || 70 },
          { label: 'Nama', score: st.namaScore || 75 },
          { label: 'Watak', score: st.mod9Score || 70 },
        ],
        accent
      ),
      256,
      196
    ),
    backTitle: `Grafik Siklus Pal Srigati 108 Tahun — Neptu ${bp.nStd.total}`,
    backSvg: normalizeSvgForRaster(renderPalSrigatiSvg(bp.palSrigati96, accent), 680, 136),
  };
}

function getTopicArtFile(intent) {
  const item = GOOGLE_FLOW_ART_STOCK[`topic-2d-${intent}`] || GOOGLE_FLOW_ART_STOCK['topic-2d-profil'];
  return item.file;
}

// =========================================================================
// 3. SPACIOUS ARTISTIC A4 EDITORIAL PDF BOOKLET (ZERO SQUISHED LETTERS!)
// Clean 10pt Segoe UI/Georgia/Amiri typography, hanging-indent points,
// monthly 2D Google Flow art banner, real kitab covers, strictly isolated sections!
// =========================================================================
// =========================================================================
// CLEAN, ORGANIZED EXPORT FILENAME BUILDER (USED BY PDF SAVE DIALOG & PNG DOWNLOADS!)
// Format: {Nama}_{Topik}_Astra_Naskah_{Mode} (e.g. Agung_Munandar_Watak_Astra_Naskah_Mode_Ringan)
// =========================================================================
const EXPORT_TOPIC_SLUGS = Object.freeze({
  profil: { id: 'Watak', en: 'Profile' },
  jodoh: { id: 'Jodoh', en: 'Match' },
  rezeki: { id: 'Rezeki', en: 'Provision' },
  'hari-baik': { id: 'Hari_Baik', en: 'Good_Day' },
  'nama-anak': { id: 'Nama_Anak', en: 'Baby_Name' },
  'tanya-cepat': { id: 'Tanya_Cepat', en: 'Quick_Oracle' },
  'manazil-bulan': { id: 'Manazil_Bulan', en: 'Lunar_Mansions' },
  'langit-nyata': { id: 'Sains_Langit', en: 'Real_Sky' },
});

function sanitizeExportSegment(raw, maxLen = 42) {
  const cleaned = String(raw || '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' dan ')
    .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
    .trim()
    .replace(/[\s-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '');
  if (!cleaned) return 'Tamu';
  if (cleaned.length <= maxLen) return cleaned;
  return cleaned.slice(0, maxLen).replace(/_[^_]*$/, '') || cleaned.slice(0, maxLen);
}

export function buildExportDocumentName(bundle, { mode = 'lengkap', lang = 'id' } = {}) {
  const isEn = lang === 'en';
  const intent = bundle?.intent || 'profil';
  const rawSubject = intent === 'jodoh'
    ? `${bundle?.displayName || 'Pria'} ${isEn ? 'and' : 'dan'} ${bundle?.partnerDisplay || 'Wanita'}`
    : (bundle?.displayName || 'Tamu');
  const nameSlug = sanitizeExportSegment(rawSubject, 42);
  const topicSlug = (EXPORT_TOPIC_SLUGS[intent] || EXPORT_TOPIC_SLUGS.profil)[isEn ? 'en' : 'id'];
  const modeMap = {
    lengkap: isEn ? 'Full_Report' : 'Lengkap',
    kartu: isEn ? 'Card' : 'Kartu',
    ringan: isEn ? 'Light_Edition' : 'Mode_Ringan',
  };
  const modeSlug = modeMap[mode] || (isEn ? 'Full_Report' : 'Lengkap');
  return `${nameSlug}_${topicSlug}_Astra_Naskah_${modeSlug}`;
}

export function runIframePrintWithDocumentTitle(iframe, docTitle) {
  const prevTitle = document.title;
  let restored = false;
  const restore = () => {
    if (restored) return;
    restored = true;
    document.title = prevTitle;
  };
  try {
    if (docTitle) document.title = docTitle;
    const onAfter = () => {
      window.removeEventListener('afterprint', onAfter);
      restore();
    };
    window.addEventListener('afterprint', onAfter, { once: true });
    iframe.contentWindow.addEventListener?.('afterprint', restore, { once: true });
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
  } catch {
    window.print();
  }
  setTimeout(() => {
    restore();
    if (iframe.parentNode) iframe.remove();
  }, 4500);
}

export function buildEditorialPdfHtml(bundle, { lang = 'id' } = {}) {
  const isEnPdf = lang === 'en';
  const ct = bundle.cardTheme;
  const ev = bundle.evaluation;
  const b12 = bundle.kitabA.buruj.data;
  const bp = bundle.kitabC.birthProfile.data;
  const guide = buildCompanionNarrativeAndWirid(bundle, { lang });
  const diagrams = buildDiagramsForBundle(bundle);
  const burujCrestSvg = buildStandaloneBurujCrestSvg(bundle);
  const topicArtUrl = getTopicArtFile(bundle.intent);
  const monthArtUrl = ct.bgFile || './assets/themes/month-08-agustus.jpg';
  const baseHref = typeof window !== 'undefined' ? new URL('./', window.location.href).href : './';

  const safeName = bundle.displayName.replace(/[^a-zA-Z0-9_-]+/g, '-');
  const printTitle = `Astra-Naskah-${safeName}-${bundle.intent}`;
  const headline = bundle.intent === 'jodoh' ? `${bundle.displayName} & ${bundle.partnerDisplay}` : bundle.displayName;
  const metaChips = [
    bundle.gender === 'P' ? '♀ Perempuan' : '♂ Laki-laki',
    formatIndonesianDate(bundle.birthCal.gregorian.isoDate),
    `${bundle.birthCal.javanese.wetonLabel} (Neptu ${bp.nStd.total})`,
    `Wuku ${bp.wuku118.name}`,
    bundle.birthCal.hijri.formatted,
  ];

  const renderPdfKitabBlock = (sec) => {
    const k = sec.kitab;
    const isTwoCol = sec.cols.length > 1;
    const coverHtml = k.cover
      ? `<img src="${esc(k.cover)}" alt="" class="kb-cover" />`
      : `<div class="kb-emblem-box">${buildStandaloneKitabEmblemSvg(k.id)}</div>`;

    return `
      <section class="kitab-section" style="--k-accent:${k.printAccent};--k-soft:${k.printSoft}">
        <div class="kb-header">
          ${coverHtml}
          <div class="kb-head-copy">
            <div class="kb-badge-row">
              <span class="kb-badge">${esc(k.badge)}</span>
              <span class="kb-cite">${esc(sec.citation)}</span>
            </div>
            <h2 class="kb-headline">${esc(sec.headline)}</h2>
            <div class="kb-edition">${esc(k.edition)}</div>
          </div>
        </div>
        <div class="kb-body ${isTwoCol ? 'kb-two-col' : ''}">
          ${sec.cols
            .map(
              (items) => `<ul class="hanging-list">
                ${items
                  .map((it) => {
                    const isAstroSec = k.id === 'astronomy';
                    const warn = isAstroSec ? false : isWarningBullet(it);
                    const hi = isAstroSec ? false : isHighlightBullet(it);
                    return `<li class="hl-item ${warn ? 'is-warn' : hi ? 'is-stabilo' : ''}">
                      <span class="hl-dot"></span>
                      <div class="hl-text"><strong>${warn ? '⚠ ' : ''}${esc(it.k)}:</strong> ${formatPdfBulletValue(it.v, hi, warn, isAstroSec)}</div>
                    </li>`;
                  })
                  .join('')}
              </ul>`
            )
            .join('')}
        </div>
      </section>
    `;
  };

  // CONTINUOUS FLOWING A4 ARCHITECTURE (ZERO forced half-blank pages, ZERO orphan footers, ZERO cut-off verses/blocks!):
  // Uses a native print repeating `<tfoot>` anti-tamper barcode so EVERY printed page automatically carries
  // the authentic Astra Naskah verification barcode while sections flow seamlessly one after another!
  const findSec = (id) => guide.kitabSections.find((s) => s.kitab?.id === id) || null;
  const secA = findSec('bintang12');
  const secB = findSec('tajulmuluk');
  const secC = findSec('betaljemur');
  const secManazil = findSec('manazil');
  const secAstro = findSec('astronomy');
  const editorGlossaryNotes = buildPdfEditorNotesAndGlossary(guide);
  const baseSerial = String(bundle.cardSerial || 'AN-P-000000').toUpperCase();
  const runningBarcodeSvg = renderPortableBarcodeSvg(baseSerial, {
    darkSurface: false,
    compact: true,
    editionText: 'ORISINIL',
  });
  const printedDateStr = new Date().toLocaleDateString('id-ID');

  const pdfDocName = buildExportDocumentName(bundle, { mode: 'lengkap', lang });

  return `<!DOCTYPE html>
<html lang="${lang === 'en' ? 'en' : 'id'}">
<head>
  <meta charset="UTF-8" />
  <base href="${esc(baseHref)}" />
  <title>${esc(pdfDocName)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Cinzel:wght@600;700&display=swap" rel="stylesheet" />
  <style>
    @page {
      size: A4 portrait;
      margin: 9mm 10mm 9mm 10mm;
      @bottom-center {
        content: "Halaman " counter(page) " dari " counter(pages);
        font-family: 'Segoe UI', Arial, sans-serif;
        font-size: 7pt;
        color: #64748b;
      }
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Arial, sans-serif;
      font-size: 9.4pt;
      line-height: 1.52;
      letter-spacing: 0.01em;
    }
    /* Native Continuous Print Shell — Repeating Anti-Tamper Barcode Footer on EVERY Printed Page, Zero Orphan Footer! */
    table.print-shell {
      width: 100%;
      border-collapse: collapse;
      border: 0;
    }
    table.print-shell > thead { display: table-header-group; }
    table.print-shell > tfoot { display: table-footer-group; }
    table.print-shell > tbody > tr > td,
    table.print-shell > thead > tr > td,
    table.print-shell > tfoot > tr > td {
      padding: 0;
      border: 0;
      vertical-align: top;
    }
    .pdf-running-foot-wrap {
      padding-top: 8px;
    }
    .flow-content {
      display: block;
    }

    /* Illuminated Imsakiyah-Grade Collector Masthead (Clean Arch Illumination, Zero Clipped Corner Lines!) */
    .masthead {
      position: relative;
      overflow: hidden;
      background: ${ct.mastheadGrad || 'linear-gradient(128deg, #091329 0%, #122449 52%, #19315c 100%)'};
      color: #f8fafc;
      border-radius: 16px;
      padding: 19px 24px;
      border: 1.5px solid #d4a652;
      box-shadow: 0 6px 20px rgba(9, 19, 41, 0.22);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 18px;
      margin-bottom: 12px;
    }
    .mh-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.30;
    }
    .mh-scrim {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 86% 42%, rgba(243, 215, 153, 0.20) 0%, transparent 46%),
                  linear-gradient(108deg, rgba(8, 16, 36, 0.88) 12%, rgba(16, 31, 62, 0.68) 58%, rgba(10, 20, 44, 0.82) 100%);
    }
    .mh-filigree {
      position: absolute;
      inset: 6px;
      border-radius: 11px;
      border: 0.75px solid rgba(243, 215, 153, 0.28);
      pointer-events: none;
      z-index: 1;
    }
    .mh-arch-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    .mh-left, .mh-crest { position: relative; z-index: 2; }
    .mh-left { flex: 1; min-width: 0; }
    .mh-top-row {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 7px;
    }
    .mh-topic-art {
      width: 46px;
      height: 46px;
      border-radius: 12px;
      object-fit: cover;
      border: 1.4px solid rgba(243, 215, 153, 0.60);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.32);
      flex-shrink: 0;
    }
    .mh-kicker {
      font-size: 7.4pt;
      font-weight: 800;
      letter-spacing: 0.14em;
      color: #f3d799;
      text-transform: uppercase;
    }
    .mh-title-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 2px;
    }
    .mh-title {
      margin: 0;
      font-family: 'Cinzel', Georgia, serif;
      font-size: 18pt;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.14;
      text-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    }
    .mh-tier-pill {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 3px 11px;
      border-radius: 999px;
      font-size: 7.9pt;
      font-weight: 700;
      background: rgba(8, 16, 36, 0.66);
      border: 1.2px solid ${ct.spectrumAccent || ct.accent || '#f3d799'};
      color: #fef3c7;
      white-space: nowrap;
    }
    .mh-star { color: ${ct.spectrumAccent || ct.accent || '#fbbf24'}; font-size: 8.6pt; line-height: 1; }
    .mh-meta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .mh-chip {
      font-size: 7.7pt;
      font-weight: 600;
      padding: 2.5px 9px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.10);
      border: 0.9px solid rgba(243, 215, 153, 0.34);
      color: #f1f5f9;
    }
    .mh-crest {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
      padding: 2px 6px;
      background: transparent;
      border: none;
    }
    .mh-crest svg { width: 72px; height: 72px; display: block; }
    .mh-crest-lbl {
      font-size: 7pt;
      font-weight: 800;
      letter-spacing: 0.09em;
      color: #f3d799;
      text-transform: uppercase;
    }

    /* Ultra-Slim 1-Line Spectrum Bar */
    .spectrum-slim {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 7px 12px;
      border-radius: 10px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      margin-bottom: 11px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .sp-dots { display: inline-flex; align-items: center; gap: 5px; flex-shrink: 0; }
    .sp-chip {
      font-size: 7.5pt;
      font-weight: 700;
      padding: 2px 8px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      color: #64748b;
      background: #ffffff;
    }
    .sp-chip.active { color: #ffffff; border-color: transparent; }
    .sp-desc { font-size: 8.3pt; color: #334155; flex: 1; text-align: justify; text-justify: inter-word; line-height: 1.42; }

    /* Strictly Isolated Per-Kitab Section Card (Authentic Miniature Cover + Hanging-Indent Justified List!) */
    .kitab-section {
      background: #ffffff;
      border: 1.2px solid #cbd5e1;
      border-top: 3.5px solid var(--k-accent, #1d4ed8);
      border-radius: 13px;
      overflow: hidden;
      margin-bottom: 11px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .kb-header {
      background: var(--k-soft, #eff6ff);
      border-bottom: 1px solid #dbe4f0;
      padding: 9px 14px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .kb-cover {
      width: 36px;
      height: 49px;
      object-fit: cover;
      border-radius: 5px;
      border: 1.2px solid rgba(15, 23, 42, 0.22);
      box-shadow: 0 2px 5px rgba(15, 23, 42, 0.14);
      flex-shrink: 0;
    }
    .kb-emblem-box {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: #0f172a;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .kb-emblem-box svg { width: 24px; height: 24px; }
    .kb-head-copy { flex: 1; min-width: 0; }
    .kb-badge-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 2px;
    }
    .kb-badge {
      display: inline-block;
      font-size: 7.3pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #ffffff;
      background: var(--k-accent, #1d4ed8);
      padding: 2px 9px;
      border-radius: 999px;
    }
    .kb-cite { font-size: 7.6pt; font-weight: 600; color: #475569; }
    .kb-headline {
      margin: 0;
      font-family: Georgia, serif;
      font-size: 10.8pt;
      font-weight: 700;
      color: #0f172a;
      line-height: 1.26;
    }
    .kb-edition { font-size: 7.4pt; color: #64748b; margin-top: 2px; }

    .kb-body { padding: 11px 14px 12px; }
    .kb-two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    /* TRUE HANGING-INDENT JUSTIFIED BULLETS (Rata Kiri-Kanan + Sejajar Rapi!) */
    .hanging-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 7px;
    }
    .hl-item {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .hl-dot {
      width: 6px;
      height: 6px;
      border-radius: 2px;
      transform: rotate(45deg);
      background: var(--k-accent, #1d4ed8);
      margin-top: 6px;
      flex-shrink: 0;
    }
    .hl-text {
      flex: 1;
      font-size: 8.8pt;
      line-height: 1.54;
      color: #1e293b;
      text-align: justify;
      text-justify: inter-word;
      hyphens: auto;
    }
    .hl-text strong { color: #0f172a; font-weight: 700; }
    .hl-item.is-warn {
      background: #fef2f2;
      border: 1px solid #fecaca;
      border-left: 3px solid #dc2626;
      border-radius: 7px;
      padding: 5px 8px;
    }
    .hl-item.is-warn .hl-dot { background: #dc2626; }
    .hl-item.is-warn .hl-text { color: #7f1d1d; }
    .hl-item.is-warn .hl-text strong { color: #b91c1c; }
    .stabilo-mark {
      background: linear-gradient(180deg, transparent 22%, rgba(250, 204, 21, 0.56) 22%, rgba(250, 204, 21, 0.56) 94%, transparent 94%);
      color: #0f172a;
      padding: 0 3px;
      border-radius: 3px;
      font-weight: 700;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
    }
    .stabilo-warn-mark {
      background: linear-gradient(180deg, transparent 22%, rgba(254, 202, 202, 0.78) 22%, rgba(254, 202, 202, 0.78) 94%, transparent 94%);
      color: #7f1d1d;
      padding: 0 3px;
      border-radius: 3px;
      font-weight: 700;
      box-decoration-break: clone;
      -webkit-box-decoration-break: clone;
    }
    .wirid-guide {
      font-size: 7.4pt;
      font-weight: 700;
      color: #0369a1;
      background: #f0f9ff;
      border-left: 2.5px solid #0284c7;
      padding: 4px 7px;
      border-radius: 5px;
      margin-bottom: 0;
      line-height: 1.38;
    }

    /* Running Header on Page 2 & 3 */
    .page-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 14px;
      border-radius: 10px;
      background: #0b1428;
      color: #f8fafc;
      border-left: 4px solid ${ct.primary || '#2563eb'};
      margin-bottom: 11px;
    }
    .page-bar strong { font-family: 'Cinzel', Georgia, serif; font-size: 9.6pt; letter-spacing: 0.05em; }
    .page-bar span { font-size: 7.8pt; color: #93c5fd; font-weight: 600; }

    /* Balanced Vector Diagram Showcase (Page 3 — Fits Comfortably Without Overflow!) */
    .diagram-stage {
      display: grid;
      grid-template-columns: 235px 1fr;
      gap: 11px;
      margin-bottom: 11px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .diag-box {
      background: #0b1428;
      border: 1.3px solid #1e3a5f;
      border-radius: 13px;
      padding: 10px 12px;
      color: #f8fafc;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .diag-title {
      font-size: 7.6pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #93c5fd;
      margin-bottom: 6px;
      text-align: center;
    }
    .diag-box svg { width: 100%; max-height: 146px; height: auto; display: block; }
    .diag-note {
      font-size: 7.7pt;
      color: #cbd5e1;
      text-align: justify;
      text-justify: inter-word;
      margin-top: 6px;
      line-height: 1.44;
    }

    /* Flowing Amalan, Doa & Wirid Panel — Every Verse Box Protected with break-inside: avoid so ZERO Verses Cut! */
    .wirid-panel {
      background: #fffdf6;
      border: 1.3px solid #e5d4a1;
      border-top: 3.5px solid #b45309;
      border-radius: 13px;
      padding: 11px 14px;
      margin-bottom: 11px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .wirid-head {
      font-size: 8.6pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #92400e;
      margin-bottom: 9px;
      page-break-after: avoid;
      break-after: avoid;
    }
    .wirid-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }
    .wirid-card {
      background: #ffffff;
      border: 1px solid #efe2be;
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .wirid-card.is-wide {
      grid-column: 1 / -1;
      background: #fffbeb;
      border: 1.2px solid #e6c677;
      padding: 11px 15px;
    }
    .wirid-tag {
      display: inline-block;
      font-size: 6.4pt;
      font-weight: 800;
      letter-spacing: 0.06em;
      color: #0369a1;
      background: #e0f2fe;
      padding: 1.5px 6px;
      border-radius: 999px;
      margin-bottom: 4px;
      align-self: flex-start;
    }
    .wirid-lbl {
      display: grid;
      grid-template-columns: 16px 1fr;
      column-gap: 4px;
      align-items: baseline;
      font-size: 8.1pt;
      font-weight: 700;
      color: #92400e;
      padding-bottom: 6px;
      border-bottom: 1px dashed #eedfae;
      margin-bottom: 8px;
      line-height: 1.36;
    }
    .wirid-lbl-num { font-weight: 800; color: #b45309; text-align: right; }
    .wirid-lbl-txt { display: block; }
    .wirid-arab {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      font-family: 'Amiri', Georgia, serif;
      font-size: 12.6pt;
      line-height: 1.95;
      color: #0f172a;
      text-align: right;
      margin: 10px 0;
      padding: 10px 10px;
      background: #fffdf8;
      border-radius: 7px;
      border: 1px solid #f5ead0;
    }
    .wirid-card.is-wide .wirid-arab {
      font-size: 13.4pt;
      line-height: 2.15;
      margin: 11px 0;
      padding: 12px 14px;
      background: rgba(255, 255, 255, 0.85);
      border-radius: 8px;
      border: 1px solid #f0dca8;
    }
    .wirid-latin {
      font-size: 7.5pt;
      font-style: italic;
      color: #3730a3;
      line-height: 1.45;
      margin: 0 0 4px;
    }
    .wirid-tr {
      font-size: 7.6pt;
      color: #0f172a;
      line-height: 1.45;
      background: #f8fafc;
      border-left: 2.5px solid #047857;
      padding: 4px 7px;
      border-radius: 4px;
      margin: 0 0 5px;
      text-align: justify;
    }
    .wirid-sanad {
      font-size: 6.5pt;
      font-weight: 700;
      color: #047857;
      margin-top: 3px;
    }
    .wirid-note {
      font-size: 7.8pt;
      color: #475569;
      line-height: 1.46;
      text-align: justify;
      text-justify: inter-word;
      margin-top: 0;
    }

    /* Dynamic Editor Notes & Ambiguous Terms Glossary Box (Page 4) */
    .editor-glossary-box {
      background: #f8fafc;
      border: 1.2px solid #cbd5e1;
      border-top: 3px solid #4f46e5;
      border-radius: 12px;
      padding: 9px 13px 10px;
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .eg-head {
      font-size: 8.1pt;
      font-weight: 800;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: #3730a3;
      margin-bottom: 7px;
    }
    .eg-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px 15px;
    }
    /* Strict 2-Column Hanging Indent: Wrapped Lines Align Directly Under First Word, NEVER Under Icon! */
    .eg-item {
      display: grid;
      grid-template-columns: 14px 1fr;
      column-gap: 5px;
      align-items: start;
      font-size: 7.5pt;
      line-height: 1.46;
      color: #334155;
    }
    .eg-mark {
      color: #4f46e5;
      font-weight: 800;
      font-size: 7.6pt;
      line-height: 1.46;
      text-align: center;
    }
    .eg-copy {
      display: block;
      text-align: justify;
      text-justify: inter-word;
    }
    .eg-item.is-editor {
      grid-column: 1 / -1;
      background: #eef2ff;
      border: 1px solid #c7d2fe;
      border-left: 3px solid #4f46e5;
      border-radius: 6px;
      padding: 6px 9px;
      color: #1e1b4b;
    }
    .eg-item strong { color: #0f172a; }
    .eg-item.is-editor strong { color: #3730a3; }

    .tauhid-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #334155;
      border-radius: 10px;
      padding: 8px 13px;
      margin-bottom: 9px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .tauhid-box strong { display: block; font-size: 8pt; color: #0f172a; margin-bottom: 2px; letter-spacing: 0.04em; text-transform: uppercase; }
    .tauhid-box p { margin: 0; font-size: 7.9pt; color: #334155; line-height: 1.48; text-align: justify; text-justify: inter-word; }

    .pdf-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding-top: 7px;
      border-top: 1px solid #cbd5e1;
      font-size: 7.4pt;
      color: #475569;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .pdf-footer strong { color: #0f172a; }
    .pf-copy { flex: 1; line-height: 1.42; }
    .pf-sub { font-size: 6.7pt; color: #64748b; }
    .pf-barcode { flex-shrink: 0; display: inline-flex; align-items: center; }
    .pf-barcode svg { height: 34px; width: auto; display: block; }
  </style>
</head>
<body>
  <table class="print-shell">
    <tfoot class="pdf-running-foot">
      <tr>
        <td>
          <div class="pdf-running-foot-wrap">
            <footer class="pdf-footer">
              <span class="pf-copy">
                <strong>ASTRA NASKAH</strong> ✦ Dokumen Koleksi Pribadi ${esc(bundle.displayName)}${bundle.cardVariant ? ` (${esc(bundle.cardVariant.label)})` : ''} — 4 Kitab Terisolasi + Sains Langit IAU<br/>
                <span class="pf-sub">Kode Anti-Sunting Tiap Laman: <strong>${esc(baseSerial)}</strong> ✦ Dicetak ${esc(printedDateStr)} ✦ Barcode Orisinil Astra Naskah</span>
              </span>
              <span class="pf-barcode">${runningBarcodeSvg}</span>
            </footer>
          </div>
        </td>
      </tr>
    </tfoot>
    <tbody>
      <tr>
        <td>
          <main class="flow-content">
            <!-- MASTHEAD ARTISTIK BERGAYA IMSAKIYAH + SPEKTRUM -->
            <header class="masthead">
              <img src="${esc(monthArtUrl)}" alt="" class="mh-bg" />
              <div class="mh-scrim"></div>
              <div class="mh-filigree" aria-hidden="true"></div>
              <svg class="mh-arch-svg" viewBox="0 0 800 140" preserveAspectRatio="none" aria-hidden="true">
                <path d="M190 12 Q400 3 610 12" stroke="#f3d799" stroke-opacity="0.34" stroke-width="0.95" fill="none"/>
                <circle cx="668" cy="70" r="88" stroke="#f3d799" stroke-opacity="0.14" stroke-width="0.85" stroke-dasharray="3.5 5" fill="none"/>
                <circle cx="668" cy="70" r="60" stroke="#f3d799" stroke-opacity="0.10" stroke-width="0.7" fill="none"/>
                <path d="M552 24 L554.5 18 L557 24 L554.5 30 Z M598 114 L600 110 L602 114 L600 118 Z" fill="#f3d799" fill-opacity="0.38"/>
              </svg>
              <div class="mh-left">
                <div class="mh-top-row">
                  <img src="${esc(topicArtUrl)}" alt="" class="mh-topic-art" />
                  <div>
                    <div class="mh-kicker">✦ ASTRA NASKAH ✦ EDISI ${esc(ct.monthName.toUpperCase())} (${esc(ct.edition.toUpperCase())})</div>
                    <div class="mh-title-row">
                      <h1 class="mh-title">${esc(headline)}</h1>
                      <span class="mh-tier-pill"><span class="mh-star">✦</span>${esc(ct.tierName)} (${ev.score}%)</span>
                    </div>
                  </div>
                </div>
                <div class="mh-meta-row">
                  ${metaChips.map((c) => `<span class="mh-chip">${esc(c)}</span>`).join('')}
                </div>
              </div>
              <div class="mh-crest">
                ${burujCrestSvg}
                <span class="mh-crest-lbl">${esc(b12.burj.element)} ✦ ${esc(b12.burj.name.split('(')[0].trim())}</span>
              </div>
            </header>

            <div class="spectrum-slim">
              <div class="sp-dots">
                ${guide.legend
                  .map(
                    (s) => `<span class="sp-chip ${s.lv === ev.level ? 'active' : ''}" style="${s.lv === ev.level ? `background:${s.color}` : ''}">${esc(s.short)}</span>`
                  )
                  .join('')}
              </div>
              <div class="sp-desc"><strong>${esc(guide.spectrumNarrative.name)}:</strong> ${esc(guide.spectrumNarrative.desc)}</div>
            </div>

            <!-- 4 KITAB TERISOLASI BERSAMBUNG RAPI (ZERO RUANG KOSONG & ZERO TEKS TERPOTONG!) -->
            ${secA ? renderPdfKitabBlock(secA) : ''}
            ${secB ? renderPdfKitabBlock(secB) : ''}
            ${secC ? renderPdfKitabBlock(secC) : ''}
            ${secManazil ? renderPdfKitabBlock(secManazil) : ''}
            ${secAstro ? renderPdfKitabBlock(secAstro) : ''}

            <!-- VISUAL DIAGRAM -->
            <div class="diagram-stage">
              <div class="diag-box">
                <div class="diag-title">${esc(diagrams.frontTitle)}</div>
                ${diagrams.frontSvg}
                <div class="diag-note">${esc(guide.diagramGuide[0] || '')}</div>
              </div>
              <div class="diag-box">
                <div class="diag-title">${esc(diagrams.backTitle)}</div>
                ${diagrams.backSvg}
                <div class="diag-note">${esc(guide.diagramGuide[1] || guide.diagramGuide[0] || '')}</div>
              </div>
            </div>

            <!-- AMALAN & WIRID DINAMIS SESUAI HASIL KARTU -->
            <div class="wirid-panel">
              <div class="wirid-head">${esc(guide.wiridTitle)}</div>
              <div class="wirid-grid">
                ${guide.wiridItems
                  .map((w, wIdx) => {
                    const cleanLbl = String(w.label || '').replace(/^\d+\.\s*/, '').trim();
                    return `<div class="wirid-card ${w.wide ? 'is-wide' : ''}">
                      ${w.kitabTag ? `<span class="wirid-tag">${esc(w.kitabTag)}</span>` : ''}
                      <div class="wirid-lbl"><span class="wirid-lbl-num">${wIdx + 1}.</span><span class="wirid-lbl-txt">${esc(cleanLbl)}</span></div>
                      ${w.guide ? `<div class="wirid-guide">${esc(w.guide)}</div>` : ''}
                      <div class="wirid-arab" dir="rtl">${esc(w.arab).replace(/\n/g, '<br/>')}</div>
                      ${w.latin ? `<div class="wirid-latin"><strong>${isEnPdf ? 'Transliteration' : 'Latin'}:</strong> ${esc(w.latin)}</div>` : ''}
                      ${w.translation ? `<div class="wirid-tr"><strong>${isEnPdf ? 'Meaning' : 'Artinya'}:</strong> "${esc(w.translation)}"</div>` : ''}
                      <div class="wirid-note">${esc(w.note)}</div>
                      ${w.sanadLabel ? `<div class="wirid-sanad">✦ ${esc(w.sanadLabel)}</div>` : ''}
                    </div>`;
                  })
                  .join('')}
              </div>
            </div>

            ${editorGlossaryNotes.length
              ? `<div class="editor-glossary-box">
                  <div class="eg-head">✦ Catatan Editor &amp; Penjelasan Istilah Klasik / Ambigu pada Dokumen Ini</div>
                  <div class="eg-grid">
                    ${editorGlossaryNotes
                      .map(
                        (n) => `<div class="eg-item ${n.isEditorNote ? 'is-editor' : ''}"><span class="eg-mark">${n.isEditorNote ? '✎' : '✦'}</span><span class="eg-copy"><strong>${esc(n.term)}:</strong> ${esc(n.desc)}</span></div>`
                      )
                      .join('')}
                  </div>
                </div>`
              : ''}

            <div class="tauhid-box">
              <strong>Pesan Tauhid &amp; Sikap Bijak</strong>
              <p>Seluruh hasil di atas dipisahkan ketat menurut 4 kitab klasik berdampingan dengan data sains langit IAU agar pembaca melihat perbedaan sanad dan perhitungannya secara jernih. Angka, huruf, weton, dan rasi bintang tidak memiliki kuasa menentukan takdir—segala rezeki, jodoh, keselamatan, dan kebaikan mutlak milik Allah Yang Maha Esa. Simpan dokumen PDF ini secara pribadi karena data isian tidak disimpan permanen di peramban publik.</p>
            </div>
          </main>
        </td>
      </tr>
    </tbody>
  </table>
</body>
</html>`;
}

export function triggerBulletproofPdfPrint(bundle, { lang = 'id' } = {}) {
  if (!bundle) return false;

  const oldFrame = document.getElementById('astra-print-iframe');
  if (oldFrame) oldFrame.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'astra-print-iframe';
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(buildEditorialPdfHtml(bundle, { lang }));
  doc.close();

  const pdfDocName = buildExportDocumentName(bundle, { mode: 'lengkap', lang });
  const runPrint = () => runIframePrintWithDocumentTitle(iframe, pdfDocName);

  let fired = false;
  iframe.onload = () => {
    if (fired) return;
    fired = true;
    setTimeout(runPrint, 480);
  };
  setTimeout(() => {
    if (!fired) {
      fired = true;
      runPrint();
    }
  }, 1400);
  return true;
}

// =========================================================================
// 4. ARTISTIC MUSEUM-GRADE PNG EXPORTER (2D ART + COVERS + HANGING INDENT!)
// =========================================================================
function svgStringToImage(svgStr) {
  return new Promise((resolve) => {
    if (!svgStr) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  });
}

function loadLocalImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

// Draw cover-cropped image cleanly inside a rounded clip region
function drawCoverImage(ctx, img, x, y, w, h, r = 0, alpha = 1) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  ctx.save();
  if (r > 0) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.clip();
  } else {
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
  }
  ctx.globalAlpha = alpha;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;
  let dw = w, dh = h, dx = x, dy = y;
  if (imgRatio > boxRatio) {
    dw = h * imgRatio;
    dx = x - (dw - w) / 2;
  } else {
    dh = w / imgRatio;
    dy = y - (dh - h) / 2;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

/**
 * Token-level Hanging-Indent Wrapping with Semantic Multi-Line Stabilo Marks!
 * Returns array of lines, each an array of `{ text, bold, mark: null | 'yellow' | 'red', width }`.
 * NEVER cuts stabilo off after line 1 and NEVER muddies the bold label prefix!
 */
function layoutStyledHangingBullet(ctx, label, value, maxW, { boldFont, regFont, maxLines = 16, highlight = false, warn = false, disableStabilo = false }) {
  const tokens = [];
  const labelWords = `${label}:`.trim().split(/\s+/).filter(Boolean);
  ctx.font = boldFont;
  for (const w of labelWords) {
    tokens.push({ text: w, bold: true, mark: null, width: ctx.measureText(w).width });
  }

  const runs = segmentTextForStabilo(value, { highlight, warn, disableStabilo });
  ctx.font = regFont;
  for (const r of runs) {
    const words = r.text.trim().split(/\s+/).filter(Boolean);
    for (const w of words) {
      tokens.push({ text: w, bold: false, mark: r.mark, width: ctx.measureText(w).width });
    }
  }

  ctx.font = regFont;
  const spaceW = ctx.measureText(' ').width;
  const lines = [];
  let curLine = [];
  let curW = 0;

  for (const tok of tokens) {
    const addW = curLine.length ? spaceW + tok.width : tok.width;
    if (curLine.length && curW + addW > maxW) {
      lines.push(curLine);
      if (lines.length >= maxLines) {
        const lastLine = lines[lines.length - 1];
        if (lastLine.length) {
          const lastTok = lastLine[lastLine.length - 1];
          lastTok.text = lastTok.text.replace(/[.,;•:]+$/, '') + '…';
          ctx.font = lastTok.bold ? boldFont : regFont;
          lastTok.width = ctx.measureText(lastTok.text).width;
        }
        return lines;
      }
      curLine = [tok];
      curW = tok.width;
    } else {
      curLine.push(tok);
      curW += addW;
    }
  }
  if (curLine.length && lines.length < maxLines) lines.push(curLine);
  return lines;
}

/**
 * Renders ONE wrapped line of styled tokens with:
 * - True Rata Kiri-Kanan justification on non-final lines
 * - Per-span Multi-Line Stabilo Highlighter washes behind ONLY the exact highlighted clauses (across EVERY line!)
 */
function drawJustifiedStyledLine(ctx, lineTokens, x, baselineY, maxW, { boldFont, regFont, boldColor, regColor, justify = true, lineH = 22 } = {}) {
  if (!lineTokens || !lineTokens.length) return;
  ctx.font = regFont;
  const normalSpaceW = ctx.measureText(' ').width;
  const wordsW = lineTokens.reduce((acc, t) => acc + t.width, 0);
  const gapCount = lineTokens.length - 1;
  let gapW = normalSpaceW;
  if (justify && gapCount > 0) {
    const candidate = (maxW - wordsW) / gapCount;
    if (candidate >= normalSpaceW * 0.65 && candidate <= normalSpaceW * 2.35) {
      gapW = candidate;
    }
  }

  // 1. Pre-compute exact x coordinates for every token on this line
  const placed = [];
  let curX = x;
  for (const t of lineTokens) {
    placed.push({ ...t, x: curX });
    curX += t.width + gapW;
  }

  // 2. Paint smooth multi-line Stabilo washes behind contiguous runs of `yellow` or `red` marks!
  let i = 0;
  while (i < placed.length) {
    const mk = placed[i].mark;
    if (!mk) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 < placed.length && placed[j + 1].mark === mk) j++;
    const spanX = Math.max(x - 3, placed[i].x - 3);
    const spanEnd = Math.min(x + maxW + 3, placed[j].x + placed[j].width + 3);
    const spanW = Math.max(6, spanEnd - spanX);
    const rectY = baselineY - 14.5;
    const rectH = lineH - 2.5;

    roundRectPath(ctx, spanX, rectY, spanW, rectH, 4.5);
    ctx.fillStyle = mk === 'red' ? 'rgba(244, 63, 94, 0.24)' : 'rgba(250, 204, 21, 0.24)';
    ctx.fill();

    // Subtle stabilo bottom ink accent stroke for crisp editorial legibility
    ctx.fillStyle = mk === 'red' ? 'rgba(251, 113, 133, 0.45)' : 'rgba(250, 204, 21, 0.48)';
    ctx.fillRect(spanX + 2, rectY + rectH - 1.8, Math.max(2, spanW - 4), 1.6);

    i = j + 1;
  }

  // 3. Render crisp text tokens over the stabilo washes
  for (const p of placed) {
    ctx.font = p.bold ? boldFont : regFont;
    if (p.bold) {
      ctx.fillStyle = boldColor;
    } else if (p.mark === 'red') {
      ctx.fillStyle = '#ffe4e6';
    } else if (p.mark === 'yellow') {
      ctx.fillStyle = '#fef9c3';
    } else {
      ctx.fillStyle = regColor;
    }
    ctx.fillText(p.text, p.x, baselineY);
  }
}

/**
 * Editorial Rata Kiri-Kanan (Full Justification) renderer for HTML5 Canvas lines!
 * Stretches inter-word spaces cleanly on non-final wrapped lines (capped at 2.1x normal space so zero rivers!).
 */
function drawJustifiedLine(ctx, text, x, y, maxW, { font, color, justify = true } = {}) {
  if (font) ctx.font = font;
  if (color) ctx.fillStyle = color;
  const trimmed = String(text || '').trim();
  if (!trimmed) return;
  const words = trimmed.split(/\s+/);
  if (!justify || words.length <= 1) {
    ctx.fillText(trimmed, x, y);
    return;
  }
  const normalSpaceW = ctx.measureText(' ').width;
  const wordsW = words.reduce((acc, w) => acc + ctx.measureText(w).width, 0);
  const gapCount = words.length - 1;
  const extraPerGap = (maxW - wordsW) / gapCount;
  // Only justify when line reasonably fills the width & space won't stretch grotesquely
  if (extraPerGap < normalSpaceW * 0.6 || extraPerGap > normalSpaceW * 2.4) {
    ctx.fillText(trimmed, x, y);
    return;
  }
  let curX = x;
  for (let i = 0; i < words.length; i++) {
    ctx.fillText(words[i], curX, y);
    curX += ctx.measureText(words[i]).width + extraPerGap;
  }
}

function drawJustifiedMixedLine(ctx, boldPart, regPart, x, y, maxW, { boldFont, regFont, boldColor, regColor, justify = true } = {}) {
  const bWords = String(boldPart || '').trim().split(/\s+/).filter(Boolean);
  const rWords = String(regPart || '').trim().split(/\s+/).filter(Boolean);
  const tokens = [
    ...bWords.map((w) => ({ text: w, bold: true })),
    ...rWords.map((w) => ({ text: w, bold: false })),
  ];
  if (!tokens.length) return;
  if (!justify || tokens.length <= 1) {
    let cx = x;
    if (boldPart) {
      ctx.font = boldFont;
      ctx.fillStyle = boldColor;
      ctx.fillText(boldPart, cx, y);
      cx += ctx.measureText(boldPart).width;
    }
    if (regPart) {
      ctx.font = regFont;
      ctx.fillStyle = regColor;
      ctx.fillText(regPart, cx, y);
    }
    return;
  }
  ctx.font = regFont;
  const normalSpaceW = ctx.measureText(' ').width;
  const wordsW = tokens.reduce((acc, t) => {
    ctx.font = t.bold ? boldFont : regFont;
    return acc + ctx.measureText(t.text).width;
  }, 0);
  const gapCount = tokens.length - 1;
  const gapW = (maxW - wordsW) / gapCount;
  const effGap = gapW >= normalSpaceW * 0.6 && gapW <= normalSpaceW * 2.4 ? gapW : normalSpaceW;
  let curX = x;
  for (const t of tokens) {
    ctx.font = t.bold ? boldFont : regFont;
    ctx.fillStyle = t.bold ? boldColor : regColor;
    ctx.fillText(t.text, curX, y);
    curX += ctx.measureText(t.text).width + effGap;
  }
}

function drawAutoFitSingleLine(ctx, text, x, y, maxW, { weight = '700', baseSize = 14, minSize = 9.5, family = '"Segoe UI", Arial, sans-serif' } = {}) {
  const str = String(text || '').trim();
  if (!str) return baseSize;
  let sz = baseSize;
  ctx.font = `${weight} ${sz}px ${family}`;
  while (ctx.measureText(str).width > maxW && sz > minSize) {
    sz = Math.max(minSize, +(sz - 0.5).toFixed(1));
    ctx.font = `${weight} ${sz}px ${family}`;
  }
  ctx.fillText(str, x, y, maxW);
  return sz;
}

function wrapPlainLines(ctx, text, maxW, maxLines = 10) {
  const paragraphs = String(text || '').split('\n');
  const lines = [];
  for (const para of paragraphs) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    if (!words.length) continue;
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        if (lines.length >= maxLines) {
          lines[lines.length - 1] = lines[lines.length - 1].replace(/\s*\S*$/, '') + '…';
          return lines;
        }
        line = words[i];
      } else {
        line = test;
      }
    }
    if (line) {
      lines.push(line);
      if (lines.length >= maxLines) return lines;
    }
  }
  return lines;
}

export async function exportCardAsPng(bundle, { mode = 'card-only', lang = 'id' } = {}) {
  if (!bundle) return false;
  const ct = bundle.cardTheme;
  const ev = bundle.evaluation;
  const b12 = bundle.kitabA.buruj.data;
  const bp = bundle.kitabC.birthProfile.data;
  const guide = buildCompanionNarrativeAndWirid(bundle);
  const diagrams = buildDiagramsForBundle(bundle);
  const isFull = mode === 'full';

  // Load ALL 2D Google Flow art, miniature kitab covers (incl. Manāzil Al-Bīrūnī!), ornate corners & SVG diagrams!
  const [
    monthBgImg,
    topicArtImg,
    covB12,
    covTm,
    covBa,
    covManazil,
    burujImg,
    cornerSvgImg,
    frontDiagImg,
    backDiagImg,
    embB12,
    embTm,
    embBa,
    embManazil,
    embAstro,
  ] = await Promise.all([
    loadLocalImage(ct.bgFile || './assets/themes/month-08-agustus.jpg'),
    loadLocalImage(getTopicArtFile(bundle.intent)),
    loadLocalImage(KITAB_IDENTITY.bintang12.cover),
    loadLocalImage(KITAB_IDENTITY.tajulmuluk.cover),
    loadLocalImage(KITAB_IDENTITY.betaljemur.cover),
    loadLocalImage(KITAB_IDENTITY.manazil.cover),
    svgStringToImage(buildStandaloneBurujCrestSvg(bundle)),
    svgStringToImage(buildOrnateCornerSvg(ct.accent || '#38bdf8')),
    svgStringToImage(diagrams.frontSvg),
    svgStringToImage(diagrams.backSvg),
    svgStringToImage(buildStandaloneKitabEmblemSvg('bintang12')),
    svgStringToImage(buildStandaloneKitabEmblemSvg('tajulmuluk')),
    svgStringToImage(buildStandaloneKitabEmblemSvg('betaljemur')),
    svgStringToImage(buildStandaloneKitabEmblemSvg('manazil')),
    svgStringToImage(buildStandaloneKitabEmblemSvg('astronomy')),
  ]);

  const coverMap = { bintang12: covB12, tajulmuluk: covTm, betaljemur: covBa, manazil: covManazil, astronomy: null };
  const emblemMap = { bintang12: embB12, tajulmuluk: embTm, betaljemur: embBa, manazil: embManazil, astronomy: embAstro };

  const W = 1380;
  const PAD = 46;
  const INNER_W = W - PAD * 2;
  const COL_GAP = 24;
  const LINE_H = 22;
  const ITEM_GAP = 10;
  const BOLD_FONT = '700 14.6px "Segoe UI", "Plus Jakarta Sans", Arial, sans-serif';
  const REG_FONT = '400 14.6px "Segoe UI", "Plus Jakarta Sans", Arial, sans-serif';

  const mCanvas = document.createElement('canvas');
  const mCtx = mCanvas.getContext('2d');

  // In 'card-only' mode, show a sleek concise 2-item digest per strictly isolated kitab; in 'full' mode show EVERY item!
  const sectionsToDraw = guide.kitabSections.map((sec) => ({
    ...sec,
    cols: isFull ? sec.cols : sec.cols.map((col) => col.slice(0, 2)),
  }));

  // Measure every isolated kitab section accurately with Hanging Indent!
  const measuredSections = sectionsToDraw.map((sec) => {
    const numCols = sec.cols.length;
    const colW = numCols === 2 ? (INNER_W - 44 - COL_GAP) / 2 : INNER_W - 44;
    const indentTextW = colW - 22; // 22px hanging indent for diamond bullet + clean gap!

    const laidOutCols = sec.cols.map((col) => {
      let colH = 0;
      const isAstroSec = sec.kitab?.id === 'astronomy';
      const items = col.map((it) => {
        const warn = isAstroSec ? false : isWarningBullet(it);
        const hi = isAstroSec ? false : isHighlightBullet(it);
        const lines = layoutStyledHangingBullet(mCtx, it.k, it.v, indentTextW, {
          boldFont: BOLD_FONT,
          regFont: REG_FONT,
          maxLines: 24,
          highlight: hi,
          warn,
          disableStabilo: isAstroSec,
        });
        const ih = lines.length * LINE_H;
        colH += ih + ITEM_GAP;
        return { ...it, warn, hi, lines, ih };
      });
      return { items, colH: Math.max(0, colH - ITEM_GAP) };
    });

    const bodyH = Math.max(...laidOutCols.map((c) => c.colH));
    const headerH = 74;
    const totalH = headerH + 18 + bodyH + 22;
    return { ...sec, laidOutCols, colW, headerH, totalH };
  });

  // Measure Wirid section with EXACT SYMMETRIC TOP/BOTTOM SPACING around every Arabic verse (ZERO harakat collision!)
  let wiridH = 0;
  const wiridWideRows = [];
  const wiridCols = [];
  let wiridGridRowH = 0;
  if (isFull) {
    const wideItems = guide.wiridItems.filter((w) => w.wide);
    const gridItems = guide.wiridItems.filter((w) => !w.wide);
    const fullBoxW = INNER_W - 44;

    for (const w of wideItems) {
      mCtx.font = '700 14px "Segoe UI", Arial, sans-serif';
      const lblL = wrapPlainLines(mCtx, w.label, fullBoxW - 32, 3);
      mCtx.font = '600 12.5px "Segoe UI", Arial, sans-serif';
      const guideL = w.guide ? wrapPlainLines(mCtx, w.guide, fullBoxW - 32, 3) : [];
      mCtx.font = '600 22px "Amiri", Georgia, serif';
      const arabL = wrapPlainLines(mCtx, w.arab, fullBoxW - 56, 12);
      mCtx.font = '400 13px "Segoe UI", Arial, sans-serif';
      const noteL = wrapPlainLines(mCtx, w.note, fullBoxW - 32, 4);
      // Symmetric gap = 24px above visual top of harakat AND 24px below descenders of last Arabic line
      const guideBlockH = guideL.length ? 16 + guideL.length * 18 + 40 : 42;
      const arabBlockH = arabL.length * 44;
      const boxH = 24 + lblL.length * 20 + guideBlockH + arabBlockH + 4 + noteL.length * 19 + 14;
      wiridWideRows.push({ w, lblL, guideL, arabL, noteL, boxH });
    }

    const wCount = Math.max(1, gridItems.length);
    const wColW = (fullBoxW - (wCount - 1) * 16) / wCount;
    for (const w of gridItems) {
      mCtx.font = '700 13.5px "Segoe UI", Arial, sans-serif';
      const lblL = wrapPlainLines(mCtx, w.label, wColW - 28, 3);
      mCtx.font = '600 12px "Segoe UI", Arial, sans-serif';
      const guideL = w.guide ? wrapPlainLines(mCtx, w.guide, wColW - 28, 3) : [];
      mCtx.font = '600 20px "Amiri", Georgia, serif';
      const arabL = wrapPlainLines(mCtx, w.arab, wColW - 32, 8);
      mCtx.font = '400 13px "Segoe UI", Arial, sans-serif';
      const noteL = wrapPlainLines(mCtx, w.note, wColW - 28, 5);
      // Symmetric gap = 22px above harakat AND 22px below descenders
      const guideBlockH = guideL.length ? 15 + guideL.length * 17 + 34 : 36;
      const arabBlockH = arabL.length * 38;
      const ownH = 24 + lblL.length * 19 + guideBlockH + arabBlockH + 6 + noteL.length * 19 + 14;
      if (ownH > wiridGridRowH) wiridGridRowH = ownH;
      wiridCols.push({ w, lblL, guideL, arabL, noteL, ownH });
    }
    const wideSumH = wiridWideRows.reduce((a, r) => a + r.boxH + 14, 0);
    wiridH = 52 + wideSumH + (wiridCols.length ? wiridGridRowH + 18 : 6);
  }

  // Measure Compact Editor Notes & Ambiguous Terms Glossary Box for Full PNG!
  const pngNotes = isFull ? buildPdfEditorNotesAndGlossary(guide) : [];
  let notesBoxH = 0;
  const laidOutNotes = [];
  if (isFull && pngNotes.length) {
    const noteW = INNER_W - 44;
    let nyAcc = 46;
    for (const n of pngNotes) {
      const fullTxt = `${n.isEditorNote ? '✎ ' : '◆ '}${n.term}: ${n.desc}`;
      mCtx.font = n.isEditorNote ? '600 13.2px "Segoe UI", Arial, sans-serif' : '400 13px "Segoe UI", Arial, sans-serif';
      const nLines = wrapPlainLines(mCtx, fullTxt, noteW - 20, 4);
      const itemH = nLines.length * 19 + (n.isEditorNote ? 12 : 6);
      laidOutNotes.push({ ...n, nLines, itemH });
      nyAcc += itemH + 4;
    }
    notesBoxH = nyAcc + 12;
  }

  const HEADER_H = 194;
  const SPECTRUM_H = 44;
  const DIAG_H = isFull ? 256 : 214;
  const SECTIONS_H = measuredSections.reduce((a, s) => a + s.totalH + 18, 0);
  const FOOTER_H = 74;
  const H = PAD + HEADER_H + 14 + SPECTRUM_H + 16 + DIAG_H + 18 + SECTIONS_H + (isFull ? wiridH + 16 : 0) + (notesBoxH ? notesBoxH + 14 : 0) + FOOTER_H + 22;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = Math.ceil(H);
  const ctx = canvas.getContext('2d');

  // Rich Midnight Museum Canvas Backdrop + subtle celestial starfield dots
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#060d1e');
  bg.addColorStop(0.5, '#0b1730');
  bg.addColorStop(1, '#050b18');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative star dust across backdrop margins (artistic depth!)
  for (let i = 0; i < 42; i++) {
    const sx = ((i * 193 + 47) % (W - 80)) + 40;
    const sy = ((i * 317 + 83) % (H - 80)) + 40;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(253, 230, 138, 0.25)' : 'rgba(147, 197, 253, 0.18)';
    ctx.beginPath();
    ctx.arc(sx, sy, i % 4 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Refined double-line museum border + 4 Ornate 2D Filigree Corners!
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
  ctx.lineWidth = 1.4;
  roundRectPath(ctx, 18, 18, W - 36, H - 36, 22);
  ctx.stroke();

  if (cornerSvgImg) {
    const cs = 46;
    const drawCorner = (tx, ty, sx, sy) => {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.scale(sx, sy);
      ctx.drawImage(cornerSvgImg, 0, 0, cs, cs);
      ctx.restore();
    };
    drawCorner(24, 24, 1, 1);
    drawCorner(W - 24, 24, -1, 1);
    drawCorner(24, H - 24, 1, -1);
    drawCorner(W - 24, H - 24, -1, -1);
  }

  // ── 1. ILLUMINATED MUSEUM COLLECTOR MASTHEAD ("WAH!" Champagne-Gold Serif + Soft Melting Cover Art!) ──
  let y = PAD;
  roundRectPath(ctx, PAD, y, INNER_W, HEADER_H, 20);
  const mastGrad = ctx.createLinearGradient(PAD, y, PAD + INNER_W, y + HEADER_H);
  mastGrad.addColorStop(0, '#0a1632');
  mastGrad.addColorStop(0.5, '#102248');
  mastGrad.addColorStop(1, '#081226');
  ctx.fillStyle = mastGrad;
  ctx.fill();

  // Monthly 2D Google Flow artwork smoothly melting downward into the midnight card surface!
  if (monthBgImg) {
    drawCoverImage(ctx, monthBgImg, PAD, y, INNER_W, HEADER_H, 20, 0.44);
    ctx.save();
    roundRectPath(ctx, PAD, y, INNER_W, HEADER_H, 20);
    ctx.clip();
    const scrimH = ctx.createLinearGradient(PAD, y, PAD + INNER_W, y);
    scrimH.addColorStop(0, 'rgba(6, 13, 30, 0.90)');
    scrimH.addColorStop(0.5, 'rgba(10, 22, 48, 0.56)');
    scrimH.addColorStop(1, 'rgba(6, 13, 30, 0.86)');
    ctx.fillStyle = scrimH;
    ctx.fillRect(PAD, y, INNER_W, HEADER_H);
    const scrimMelt = ctx.createLinearGradient(0, y + HEADER_H * 0.45, 0, y + HEADER_H);
    scrimMelt.addColorStop(0, 'rgba(6, 13, 30, 0)');
    scrimMelt.addColorStop(1, 'rgba(7, 15, 34, 0.96)');
    ctx.fillStyle = scrimMelt;
    ctx.fillRect(PAD, y, INNER_W, HEADER_H);
    ctx.restore();
  }

  // Champagne-gold hairline + spectrum glow border
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.42)';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, PAD, y, INNER_W, HEADER_H, 20);
  ctx.stroke();

  // Radiant left jewel ribbon
  const ribGrad = ctx.createLinearGradient(0, y + 14, 0, y + HEADER_H - 14);
  ribGrad.addColorStop(0, '#fde68a');
  ribGrad.addColorStop(0.5, ct.accent || '#38bdf8');
  ribGrad.addColorStop(1, '#fde68a');
  roundRectPath(ctx, PAD, y + 14, 5.5, HEADER_H - 28, 3);
  ctx.fillStyle = ribGrad;
  ctx.fill();

  // Bespoke 2D Topic Art Medallion with luminous gold halo frame!
  if (topicArtImg) {
    ctx.save();
    ctx.shadowColor = ct.accent || '#38bdf8';
    ctx.shadowBlur = 18;
    drawCoverImage(ctx, topicArtImg, PAD + 24, y + 26, 78, 78, 18, 1);
    ctx.restore();
    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 1.8;
    roundRectPath(ctx, PAD + 24, y + 26, 78, 78, 18);
    ctx.stroke();
  }

  const textX = PAD + 118;
  const maxHeadW = INNER_W - 300;
  ctx.fillStyle = '#fde68a';
  drawAutoFitSingleLine(ctx, `✦  ASTRA NASKAH  ✦  EDISI ${ct.monthName.toUpperCase()} (${ct.edition.toUpperCase()})`, textX, y + 40, maxHeadW, { weight: '800', baseSize: 12.5, minSize: 9.5 });

  // Metallic Champagne-Gold → Ivory Display Headline — smoothly auto-fits font size so names NEVER slice mid-word!
  const headline = bundle.intent === 'jodoh' ? `${bundle.displayName} & ${bundle.partnerDisplay}` : bundle.displayName;
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 3;
  const nameGrad = ctx.createLinearGradient(textX, y + 50, textX, y + 92);
  nameGrad.addColorStop(0, '#ffffff');
  nameGrad.addColorStop(0.55, '#fef9c3');
  nameGrad.addColorStop(1, '#fcd34d');
  ctx.fillStyle = nameGrad;
  drawAutoFitSingleLine(ctx, headline, textX, y + 84, maxHeadW, { weight: '700', baseSize: 39, minSize: 21, family: '"Cinzel", Georgia, serif' });
  ctx.restore();

  // Delicate illuminated gold accent underline beneath name
  const ulGrad = ctx.createLinearGradient(textX, y + 94, textX + 280, y + 94);
  ulGrad.addColorStop(0, ct.accent || '#38bdf8');
  ulGrad.addColorStop(0.5, '#fde68a');
  ulGrad.addColorStop(1, 'rgba(253, 230, 138, 0)');
  ctx.fillStyle = ulGrad;
  ctx.fillRect(textX, y + 93, 280, 1.8);

  // Auto-measured Jewel Spectrum Pill
  const pillText = `★ ${ct.tierName} (${ev.score}%)  ✦  ${ct.colorName}`;
  ctx.font = '700 13.8px "Segoe UI", Arial, sans-serif';
  const pillW = Math.ceil(ctx.measureText(pillText).width) + 36;
  roundRectPath(ctx, textX, y + 104, pillW, 31, 15.5);
  const pillBg = ctx.createLinearGradient(textX, y + 104, textX + pillW, y + 135);
  pillBg.addColorStop(0, 'rgba(12, 24, 52, 0.88)');
  pillBg.addColorStop(1, 'rgba(22, 38, 76, 0.82)');
  ctx.fillStyle = pillBg;
  ctx.fill();
  ctx.strokeStyle = ct.accent || '#38bdf8';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#fefce8';
  ctx.fillText(pillText, textX + 18, y + 124);

  // Identity Meta Strip cleanly auto-fitted (ZERO silent clipping!)
  ctx.fillStyle = '#e0f2fe';
  const metaLine = `${formatIndonesianDate(bundle.birthCal.gregorian.isoDate)}  ✦  ${bundle.birthCal.javanese.wetonLabel} (Neptu ${bp.nStd.total})  ✦  Wuku ${bp.wuku118.name}  ✦  ${bundle.birthCal.hijri.formatted}`;
  drawAutoFitSingleLine(ctx, metaLine, PAD + 26, y + 170, INNER_W - 210, { weight: '600', baseSize: 13.2, minSize: 9.8 });

  // Top-Right 2D Personal Buruj Constellation Medallion SVG!
  const crestSize = 112;
  const crestX = PAD + INNER_W - crestSize - 28;
  const crestY = y + 22;
  if (burujImg) ctx.drawImage(burujImg, crestX, crestY, crestSize, crestSize);
  ctx.fillStyle = '#fde68a';
  ctx.font = '800 11.4px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${b12.burj.element.toUpperCase()} ✦ ${b12.burj.name.split('(')[0].trim().toUpperCase()}`, crestX + crestSize / 2, crestY + crestSize + 22);
  ctx.textAlign = 'left';

  // ── 2. SLIM 1-LINE 5-TIER SPECTRUM BAR ──
  y += HEADER_H + 14;
  roundRectPath(ctx, PAD, y, INNER_W, SPECTRUM_H, 11);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();

  let sx = PAD + 14;
  guide.legend.forEach((lg) => {
    const active = lg.lv === ev.level;
    ctx.font = '700 12px "Segoe UI", Arial, sans-serif';
    const sw = Math.ceil(ctx.measureText(lg.short).width) + 22;
    roundRectPath(ctx, sx, y + 10, sw, 24, 12);
    ctx.fillStyle = active ? lg.color : 'rgba(15, 23, 42, 0.72)';
    ctx.fill();
    ctx.strokeStyle = lg.color;
    ctx.lineWidth = active ? 0 : 1.1;
    if (!active) ctx.stroke();
    ctx.fillStyle = active ? '#ffffff' : '#cbd5e1';
    ctx.fillText(lg.short, sx + 11, y + 26);
    sx += sw + 7;
  });

  ctx.fillStyle = '#e2e8f0';
  const spSummary = `${guide.spectrumNarrative.name}: ${guide.spectrumNarrative.desc}`;
  drawAutoFitSingleLine(ctx, spSummary, sx + 10, y + 26.5, Math.max(120, PAD + INNER_W - sx - 20), { weight: '500', baseSize: 13, minSize: 9.5 });

  // ── 3. LIVE 2D DIAGRAMS STAGE ──
  y += SPECTRUM_H + 16;
  const leftDiagW = 360;
  const rightDiagW = INNER_W - leftDiagW - 18;

  roundRectPath(ctx, PAD, y, leftDiagW, DIAG_H, 15);
  ctx.fillStyle = 'rgba(9, 19, 38, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.34)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#93c5fd';
  ctx.font = '800 12px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(diagrams.frontTitle.toUpperCase(), PAD + leftDiagW / 2, y + 24);
  ctx.textAlign = 'left';
  if (frontDiagImg) {
    const availH = DIAG_H - 40, availW = leftDiagW - 28;
    const sc = Math.min(availW / (frontDiagImg.naturalWidth || 256), availH / (frontDiagImg.naturalHeight || 196));
    const dw = (frontDiagImg.naturalWidth || 256) * sc, dh = (frontDiagImg.naturalHeight || 196) * sc;
    ctx.drawImage(frontDiagImg, PAD + (leftDiagW - dw) / 2, y + 32 + (availH - dh) / 2, dw, dh);
  }

  const rx = PAD + leftDiagW + 18;
  roundRectPath(ctx, rx, y, rightDiagW, DIAG_H, 15);
  ctx.fillStyle = 'rgba(9, 19, 38, 0.92)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(52, 211, 153, 0.34)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#6ee7b7';
  ctx.font = '800 12px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(diagrams.backTitle.toUpperCase(), rx + rightDiagW / 2, y + 24);
  ctx.textAlign = 'left';
  if (backDiagImg) {
    const availH = DIAG_H - 42, availW = rightDiagW - 28;
    const sc = Math.min(availW / (backDiagImg.naturalWidth || 680), availH / (backDiagImg.naturalHeight || 136));
    const dw = (backDiagImg.naturalWidth || 680) * sc, dh = (backDiagImg.naturalHeight || 136) * sc;
    ctx.drawImage(backDiagImg, rx + (rightDiagW - dw) / 2, y + 32 + (availH - dh) / 2, dw, dh);
  }

  // ── 4. STRICTLY ISOLATED PER-KITAB SECTIONS (BOOK COVERS + HANGING-INDENT BULLETS!) ──
  y += DIAG_H + 18;
  for (const sec of measuredSections) {
    const k = sec.kitab;
    roundRectPath(ctx, PAD, y, INNER_W, sec.totalH, 16);
    ctx.fillStyle = 'rgba(13, 25, 50, 0.84)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tinted Kitab Header Band with Authentic Book Cover Miniature!
    ctx.save();
    roundRectPath(ctx, PAD, y, INNER_W, sec.headerH, 16);
    ctx.clip();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillRect(PAD, y, INNER_W, sec.headerH);
    ctx.fillStyle = k.accent;
    ctx.fillRect(PAD, y, INNER_W, 3.5);
    ctx.restore();

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(PAD, y + sec.headerH);
    ctx.lineTo(PAD + INNER_W, y + sec.headerH);
    ctx.stroke();

    // Miniature Book Cover (or Astronomy Emblem)
    const covImg = coverMap[k.id];
    const embImg = emblemMap[k.id];
    let headTextX = PAD + 22;
    if (covImg) {
      drawCoverImage(ctx, covImg, PAD + 18, y + 12, 38, 52, 5, 1);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.lineWidth = 1;
      roundRectPath(ctx, PAD + 18, y + 12, 38, 52, 5);
      ctx.stroke();
      headTextX = PAD + 70;
    } else if (embImg) {
      roundRectPath(ctx, PAD + 18, y + 17, 40, 40, 10);
      ctx.fillStyle = 'rgba(192, 132, 252, 0.16)';
      ctx.fill();
      ctx.drawImage(embImg, PAD + 24, y + 23, 28, 28);
      headTextX = PAD + 70;
    }

    // Kitab Label Pill (auto-measured!)
    ctx.font = '800 11.2px "Segoe UI", Arial, sans-serif';
    const badgeW = Math.ceil(ctx.measureText(k.badge).width) + 22;
    roundRectPath(ctx, headTextX, y + 13, badgeW, 22, 11);
    ctx.fillStyle = k.accent;
    ctx.fill();
    ctx.fillStyle = '#06101f';
    ctx.fillText(k.badge, headTextX + 11, y + 28);

    // Right-aligned edition tag (measured first so citation never collides!)
    ctx.fillStyle = 'rgba(148, 163, 184, 0.78)';
    ctx.font = '500 11.5px "Segoe UI", Arial, sans-serif';
    const edW = ctx.measureText(k.edition).width;
    ctx.textAlign = 'right';
    ctx.fillText(k.edition, PAD + INNER_W - 20, y + 28);
    ctx.textAlign = 'left';

    // Citation safely auto-fitted beside badge (zero mid-word truncation!)
    ctx.fillStyle = '#94a3b8';
    const citeX = headTextX + badgeW + 10;
    const maxCiteW = Math.max(90, PAD + INNER_W - 20 - edW - 22 - citeX);
    drawAutoFitSingleLine(ctx, `✦  ${sec.citation}`, citeX, y + 28, maxCiteW, { weight: '600', baseSize: 12, minSize: 9 });

    // Kitab Section Headline smoothly auto-fitted (zero cut words!)
    ctx.fillStyle = '#ffffff';
    drawAutoFitSingleLine(ctx, sec.headline, headTextX, y + 57, PAD + INNER_W - 22 - headTextX, { weight: '700', baseSize: 18.5, minSize: 12.5, family: 'Georgia, serif' });

    // Hanging-Indent Columns!
    sec.laidOutCols.forEach((col, cIdx) => {
      const colX = PAD + 22 + cIdx * (sec.colW + COL_GAP);
      let cy = y + sec.headerH + 18;
      for (const it of col.items) {
        const warn = Boolean(it.warn);
        const hi = Boolean(it.hi);
        // Crisp rotated diamond bullet marker at colX + 4 (Red warning diamond for enemies/pantangan, Gold for Stabilo highlight!)
        ctx.save();
        ctx.translate(colX + 5, cy + 10);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = warn ? '#ef4444' : hi ? '#facc15' : k.accent;
        ctx.fillRect(-3.2, -3.2, 6.4, 6.4);
        ctx.restore();

        // EVERY line of this bullet strictly starts at colX + 20 (TRUE HANGING INDENT + RATA KIRI-KANAN + MULTI-LINE SMART STABILO!)
        const tx = colX + 20;
        const textMaxW = sec.colW - 22;
        const bCol = warn ? '#fca5a5' : hi ? '#fde047' : '#f8fafc';
        const rCol = warn ? '#fecaca' : '#cbd5e1';
        let ly = cy + 15;
        it.lines.forEach((lineTokens, lIdx) => {
          const isLastLine = lIdx === it.lines.length - 1;
          drawJustifiedStyledLine(ctx, lineTokens, tx, ly, textMaxW, {
            boldFont: BOLD_FONT,
            regFont: REG_FONT,
            boldColor: bCol,
            regColor: rCol,
            justify: !isLastLine,
            lineH: LINE_H,
          });
          ly += LINE_H;
        });
        cy += it.ih + ITEM_GAP;
      }
    });

    y += sec.totalH + 18;
  }

  // ── 5. SPACIOUS AMALAN, DOA & WIRID (FULL-WIDTH UNABRIDGED AYAT KURSI + 3-COLUMN DAILY DOA!) ──
  if (isFull && (wiridWideRows.length || wiridCols.length)) {
    roundRectPath(ctx, PAD, y, INNER_W, wiridH, 16);
    ctx.fillStyle = 'rgba(251, 191, 36, 0.07)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.34)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.font = '800 13.5px "Segoe UI", Arial, sans-serif';
    ctx.fillText(`✦  ${guide.wiridTitle.toUpperCase()}`, PAD + 22, y + 32);

    const fullBoxW = INNER_W - 44;
    let wyCursor = y + 46;

    // 5a. Full-width calligraphic banner cards (e.g. Unabridged Ayat Kursi 100% utuh!)
    for (const wr of wiridWideRows) {
      const wx = PAD + 22;
      roundRectPath(ctx, wx, wyCursor, fullBoxW, wr.boxH, 12);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.84)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      let ty = wyCursor + 24;
      ctx.fillStyle = '#fde68a';
      ctx.font = '700 14px "Segoe UI", Arial, sans-serif';
      for (const l of wr.lblL) {
        ctx.fillText(l, wx + 16, ty);
        ty += 20;
      }

      ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(wx + 16, ty - 4);
      ctx.lineTo(wx + fullBoxW - 16, ty - 4);
      ctx.stroke();
      ctx.setLineDash([]);

      if (wr.guideL.length) {
        ty += 16;
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '600 12.5px "Segoe UI", Arial, sans-serif';
        for (const gl of wr.guideL) {
          ctx.fillText(gl, wx + 16, ty);
          ty += 18;
        }
        // Exact symmetric 24px visual gap above tall Arabic harakat/waqaf marks!
        ty += 40;
      } else {
        ty += 42;
      }

      // Subtle symmetrical calligraphic frame behind the full Arabic verse
      const arabBoxTop = ty - 33;
      const arabBoxH = wr.arabL.length * 44 + 14;
      roundRectPath(ctx, wx + 16, arabBoxTop, fullBoxW - 32, arabBoxH, 10);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.save();
      ctx.direction = 'rtl';
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 22px "Amiri", Georgia, serif';
      ctx.textAlign = 'right';
      for (const al of wr.arabL) {
        ctx.fillText(al, wx + fullBoxW - 28, ty);
        ty += 44;
      }
      ctx.restore();
      ctx.textAlign = 'left';

      // Exact symmetric 24px visual gap below Arabic descenders to Note!
      ty += 4;
      wr.noteL.forEach((nl, nIdx) => {
        drawJustifiedLine(ctx, nl, wx + 16, ty, fullBoxW - 32, {
          font: '400 13px "Segoe UI", Arial, sans-serif',
          color: '#cbd5e1',
          justify: nIdx < wr.noteL.length - 1,
        });
        ty += 19;
      });

      wyCursor += wr.boxH + 14;
    }

    // 5b. 3-column daily doa & zikir cards cleanly underneath (equal top/bottom spacing around Arabic!)
    if (wiridCols.length) {
      const wColW = (fullBoxW - (wiridCols.length - 1) * 16) / wiridCols.length;
      const innerH = wiridGridRowH;
      wiridCols.forEach((wc, idx) => {
        const wx = PAD + 22 + idx * (wColW + 16);
        const wy = wyCursor;
        const extraHalf = Math.max(0, (innerH - wc.ownH) / 2);
        roundRectPath(ctx, wx, wy, wColW, innerH, 12);
        ctx.fillStyle = 'rgba(7, 15, 33, 0.72)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.24)';
        ctx.lineWidth = 1;
        ctx.stroke();

        let ty = wy + 24;
        ctx.fillStyle = '#fcd34d';
        ctx.font = '700 13.5px "Segoe UI", Arial, sans-serif';
        for (const l of wc.lblL) {
          ctx.fillText(l, wx + 14, ty);
          ty += 19;
        }

        ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(wx + 14, ty - 4);
        ctx.lineTo(wx + wColW - 14, ty - 4);
        ctx.stroke();
        ctx.setLineDash([]);

        if (wc.guideL && wc.guideL.length) {
          ty += 15;
          ctx.fillStyle = '#7dd3fc';
          ctx.font = '600 12px "Segoe UI", Arial, sans-serif';
          for (const gl of wc.guideL) {
            ctx.fillText(gl, wx + 14, ty);
            ty += 17;
          }
          // Exact symmetric 22px + balanced vertical centering for 1-line vs 2-line cards!
          ty += 34 + extraHalf;
        } else {
          ty += 36 + extraHalf;
        }
        ctx.save();
        ctx.direction = 'rtl';
        ctx.fillStyle = '#ffffff';
        ctx.font = '600 20px "Amiri", Georgia, serif';
        ctx.textAlign = 'right';
        for (const al of wc.arabL) {
          ctx.fillText(al, wx + wColW - 16, ty);
          ty += 38;
        }
        ctx.restore();
        ctx.textAlign = 'left';

        // Exact symmetric 22px + balanced bottom half!
        ty += 6 + extraHalf;
        wc.noteL.forEach((nl, nIdx) => {
          drawJustifiedLine(ctx, nl, wx + 14, ty, wColW - 28, {
            font: '400 13px "Segoe UI", Arial, sans-serif',
            color: '#cbd5e1',
            justify: nIdx < wc.noteL.length - 1,
          });
          ty += 19;
        });
      });
    }
    y += wiridH + 16;
  }

  // ── 5c. CATATAN EDITOR & KAMUS ISTILAH AMBIGU (FULL PNG) ──
  if (isFull && laidOutNotes.length && notesBoxH > 0) {
    roundRectPath(ctx, PAD, y, INNER_W, notesBoxH, 14);
    ctx.fillStyle = 'rgba(99, 102, 241, 0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(129, 140, 248, 0.34)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    ctx.fillStyle = '#c7d2fe';
    ctx.font = '800 12.8px "Segoe UI", Arial, sans-serif';
    ctx.fillText('✦  CATATAN EDITOR & PENJELASAN ISTILAH KLASIK / AMBIGU', PAD + 22, y + 28);

    let ny = y + 48;
    for (const ln of laidOutNotes) {
      if (ln.isEditorNote) {
        roundRectPath(ctx, PAD + 20, ny - 14, INNER_W - 40, ln.itemH, 8);
        ctx.fillStyle = 'rgba(99, 102, 241, 0.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(165, 180, 252, 0.38)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.font = ln.isEditorNote ? '600 13.2px "Segoe UI", Arial, sans-serif' : '400 13px "Segoe UI", Arial, sans-serif';
      ctx.fillStyle = ln.isEditorNote ? '#e0e7ff' : '#cbd5e1';
      let lny = ny + (ln.isEditorNote ? 3 : 0);
      for (const lineStr of ln.nLines) {
        ctx.fillText(lineStr, PAD + 30, lny);
        lny += 19;
      }
      ny += ln.itemH + 4;
    }
    y += notesBoxH + 14;
  }

  // ── 6. DIGNIFIED FOOTER + PORTABLE AUTHENTIC BARCODE (SAFELY INWARD — NEVER TOUCHES CORNER FRAME!) ──
  const barcodeSvg = renderPortableBarcodeSvg(bundle.cardSerial || 'AN-P-000000', {
    darkSurface: true,
    compact: true,
    editionText: bundle.atelierVariant ? `#${String(bundle.atelierVariant.variantNumber).padStart(5, '0')}` : '',
  });
  const barcodeImg = await svgStringToImage(barcodeSvg);
  const footLeftX = PAD + 34; // 80px from canvas left — completely clear of bottom-left corner filigree!
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 13px "Segoe UI", Arial, sans-serif';
  ctx.fillText('ASTRA NASKAH — 4 Kitab Klasik Terisolasi (Bintang 12 ✦ Tajul Muluk ✦ Betaljemur ✦ Manāzil Al-Bīrūnī) & Sains Langit IAU', footLeftX, H - 56);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 12px "Segoe UI", Arial, sans-serif';
  ctx.fillText('Segala takdir, rezeki, dan keselamatan mutlak milik Allah SWT — mundandr.github.io/astra-naskah', footLeftX, H - 36);
  if (barcodeImg) {
    // Positioned safely inside inner safe zone (right edge = W - 80, bottom edge = H - 34; corner frame sits at 24..70!)
    ctx.drawImage(barcodeImg, W - PAD - 208, H - 76, 174, 41);
  }

  const fileName = `${buildExportDocumentName(bundle, { mode: isFull ? 'lengkap' : 'kartu', lang })}.png`;

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob || blob.size === 0) {
        resolve(false);
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve({ ok: true, size: blob.size, fileName, width: W, height: Math.ceil(H) });
    }, 'image/png');
  });
}

// =========================================================================
// 5. GENERIC HIGH-DPI SVG-TO-PNG DOWNLOADER (WITH OPTIONAL OB 3.0 `iTXt` BAKING!)
// =========================================================================
export async function exportSvgMarkupAsPng(svgMarkup, fileName = 'Astra-Naskah-Card.png', width = 1200, height = 760, { ob3Jws = '' } = {}) {
  const img = await svgStringToImage(svgMarkup);
  if (!img) return { ok: false, fileName };
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, width, height);
  return new Promise((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob || !blob.size) return resolve({ ok: false, fileName });
      let finalBlob = blob;
      let baked = false;
      if (ob3Jws) {
        try {
          const buf = await blob.arrayBuffer();
          const bakedBytes = bakeOb3IntoPngBytes(new Uint8Array(buf), ob3Jws);
          finalBlob = new Blob([bakedBytes], { type: 'image/png' });
          baked = true;
        } catch {
          finalBlob = blob;
        }
      }
      const url = URL.createObjectURL(finalBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve({ ok: true, baked, size: finalBlob.size, fileName });
    }, 'image/png');
  });
}

// =========================================================================
// 6. SHAREABLE COUPLE ENGAGEMENT / WEDDING DATE CARDS (1–5 PICKED -> 1-CLICK PNG & PDF!)
// =========================================================================
export function buildCoupleDateCardSvg({
  rankNum = 1,
  coupleNames = 'Pasangan Nusantara',
  eventLabel = 'Akad Nikah',
  formattedDate = '',
  wetonLabel = '',
  hijriFormatted = '',
  score = 85,
  tier = 'Sangat Baik',
  bestHoursText = '',
  betaljemurReason = '',
  tajulReason = '',
  bintangReason = '',
  cardCode = 'AN-A-000000',
}) {
  const accent = score >= 82 ? '#38bdf8' : score >= 70 ? '#34d399' : '#f472b6';
  const barcodeInner = renderPortableBarcodeSvg(cardCode, { darkSurface: true, compact: true })
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');

  const clipTxt = (s, max = 92) => {
    const clean = String(s || '').replace(/\s+/g, ' ').trim();
    return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 660" width="1080" height="660">
    <defs>
      <linearGradient id="cdBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#190e26"/>
        <stop offset="55%" stop-color="#28122f"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <radialGradient id="cdGlow" cx="85%" cy="15%" r="55%">
        <stop offset="0%" stop-color="#f472b6" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="#f472b6" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1080" height="660" rx="26" fill="url(#cdBg)"/>
    <rect width="1080" height="660" rx="26" fill="url(#cdGlow)"/>
    <rect x="20" y="20" width="1040" height="620" rx="18" fill="none" stroke="#f472b6" stroke-width="2.2" stroke-opacity="0.55"/>
    <rect x="30" y="30" width="1020" height="600" rx="13" fill="none" stroke="${accent}" stroke-width="1" stroke-dasharray="6 4" stroke-opacity="0.45"/>

    <!-- Header -->
    <text x="58" y="76" fill="#fbcfe8" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="800" letter-spacing="2.6">ASTRA NASKAH • KARTU RENCANA ${esc(eventLabel.toUpperCase())} • PILIHAN #${rankNum}</text>
    <text x="58" y="124" fill="#ffffff" font-family="Cinzel, Georgia, serif" font-size="34" font-weight="800">${esc(clipTxt(coupleNames, 42))}</text>

    <!-- Score Pill -->
    <rect x="820" y="54" width="202" height="64" rx="16" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="1.8"/>
    <text x="921" y="84" text-anchor="middle" fill="${accent}" font-family="Plus Jakarta Sans, sans-serif" font-size="24" font-weight="800">${score}%</text>
    <text x="921" y="106" text-anchor="middle" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">${esc(tier.toUpperCase())}</text>

    <!-- Date Hero Band -->
    <rect x="54" y="152" width="972" height="106" rx="16" fill="rgba(255,255,255,0.06)" stroke="rgba(244,114,182,0.34)"/>
    <text x="80" y="196" fill="#fde68a" font-family="Cinzel, Georgia, serif" font-size="32" font-weight="800">${esc(formattedDate)}</text>
    <text x="80" y="232" fill="#e2e8f0" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="600">Weton ${esc(wetonLabel)}  ✦  ${esc(hijriFormatted)}</text>
    <rect x="650" y="172" width="352" height="64" rx="12" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.45)"/>
    <text x="670" y="197" fill="#6ee7b7" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" letter-spacing="1.2">JAM TERBAIK (SAAT IJAB / PROSESI)</text>
    <text x="670" y="222" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700">${esc(clipTxt(bestHoursText, 36))}</text>

    <!-- 3 Isolated Kitab Concise Reasons -->
    <rect x="54" y="280" width="972" height="82" rx="13" fill="rgba(251,191,36,0.09)" stroke="rgba(251,191,36,0.32)"/>
    <text x="76" y="308" fill="#fbbf24" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" letter-spacing="1">KITAB BETALJEMUR ADAMMAKNA (NO. 34–39)</text>
    <text x="76" y="338" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5">${esc(clipTxt(betaljemurReason, 102))}</text>

    <rect x="54" y="376" width="972" height="82" rx="13" fill="rgba(52,211,153,0.09)" stroke="rgba(52,211,153,0.32)"/>
    <text x="76" y="404" fill="#34d399" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" letter-spacing="1">KITAB TAJUL MULUK (30 HARI LUNAR &amp; SARINGAN NAHAS)</text>
    <text x="76" y="434" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5">${esc(clipTxt(tajulReason, 102))}</text>

    <rect x="54" y="472" width="972" height="82" rx="13" fill="rgba(56,189,248,0.09)" stroke="rgba(56,189,248,0.32)"/>
    <text x="76" y="500" fill="#38bdf8" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="800" letter-spacing="1">KITAB BINTANG DUA BELAS (KESELARASAN HARI MEMPELAI)</text>
    <text x="76" y="530" fill="#f8fafc" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5">${esc(clipTxt(bintangReason, 102))}</text>

    <!-- Footer + Portable Barcode -->
    <text x="58" y="592" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="13.5" font-weight="600">Semua hari pada hakikatnya baik; kartu ini menjadi bahan musyawarah keluarga — serahkan keberkahan kepada Allah SWT.</text>
    <text x="58" y="616" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="12">Kode Orisinil Portabel: ${esc(cardCode)} • ASTRA NASKAH</text>
    <g transform="translate(838, 574) scale(1.02)">
      ${barcodeInner}
    </g>
  </svg>`;
}

export async function exportCoupleDateCardPng(coupleCard) {
  const svg = buildCoupleDateCardSvg(coupleCard);
  const safeCouple = sanitizeExportSegment(coupleCard.coupleNames || 'Pasangan', 36);
  const modeTag = sanitizeExportSegment(coupleCard.eventLabel || coupleCard.eventMode || 'Akad', 20);
  const fileName = `${safeCouple}_Kartu_${modeTag}_${coupleCard.isoDate}_Astra_Naskah.png`;
  return exportSvgMarkupAsPng(svg, fileName, 1080, 660);
}

export async function exportBatchCoupleDateCardsPng(coupleCards = []) {
  const results = [];
  for (let i = 0; i < coupleCards.length; i++) {
    const res = await exportCoupleDateCardPng({ ...coupleCards[i], rankNum: i + 1 });
    results.push(res);
    if (i < coupleCards.length - 1) {
      await new Promise((r) => setTimeout(r, 280));
    }
  }
  return results;
}

export function triggerCoupleDateCardsPdf(coupleCards = []) {
  if (!coupleCards.length) return false;
  const oldFrame = document.getElementById('astra-print-couple-iframe');
  if (oldFrame) oldFrame.remove();

  const cardsHtml = coupleCards
    .map(
      (c, i) => `<div class="couple-card-slot">${buildCoupleDateCardSvg({ ...c, rankNum: i + 1 })}</div>`
    )
    .join('');

  const safeCouplePdf = sanitizeExportSegment(coupleCards[0]?.coupleNames || 'Pasangan', 36);
  const evPdfSlug = sanitizeExportSegment(coupleCards[0]?.eventLabel || 'Akad', 20);
  const couplePdfName = `${safeCouplePdf}_Kartu_${evPdfSlug}_Astra_Naskah_${coupleCards.length}_Pilihan`;

  const html = `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"/>
  <title>${esc(couplePdfName)}</title>
  <style>
    @page { size: A4 portrait; margin: 10mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; background: #fff; color: #0f172a; }
    .head { display: flex; justify-content: space-between; align-items: center; border-bottom: 1.5px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 10px; font-size: 9pt; }
    .couple-card-slot { margin-bottom: 10px; page-break-inside: avoid; break-inside: avoid; }
    .couple-card-slot svg { width: 100%; height: auto; display: block; border-radius: 12px; }
  </style></head><body>
    <div class="head">
      <strong>ASTRA NASKAH — ${coupleCards.length} Kartu Pilihan Tanggal ${esc(coupleCards[0]?.eventLabel || 'Akad')} (${esc(coupleCards[0]?.coupleNames || '')})</strong>
      <span>Dicetak ${esc(new Date().toLocaleDateString('id-ID'))}</span>
    </div>
    ${cardsHtml}
  </body></html>`;

  const iframe = document.createElement('iframe');
  iframe.id = 'astra-print-couple-iframe';
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(html);
  doc.close();
  setTimeout(() => runIframePrintWithDocumentTitle(iframe, couplePdfName), 450);
  return true;
}
