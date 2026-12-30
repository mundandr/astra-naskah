// =========================================================================
// EDISI BAHASA RINGAN — 4 KITAB KLASIK (ON-SCREEN, PDF RINGAN & PNG RINGAN)
// Zero Archaic Jargon (NO "ari-ari", "naga", "mod 9", "lauh", "rakam", "wuku", "manzilah", "naḥs", "pendeta"!)
// Preserves ALL Crucial Kitab Insights: Ancaman/Musuh, Penyakit/Kesehatan, Pasangan (Istri/Suami),
// Jumlah/Sifat Anak, Perawakan, Rezeki/Usaha, Usia Rawan & Arah — in light everyday language!
// Includes 2 Layperson-Friendly Visual Diagrams (Simple Compass + 6-Year Income Rhythm Chart)!
// Strict Isolation Preserved: All 4 Books remain clearly separated & faithful to their original intent!
// Distinct Visual Identity: Warm Botanical Emerald-Sage, Ivory Parchment & Burnished Honey-Gold
// =========================================================================

import { formatIndonesianDate } from './calendar.js';
import { adaptTextForGender } from './glossary.js';
import { buildCompanionNarrativeAndWirid } from './card-exporter.js';
import { renderPortableBarcodeSvg } from '../plugins/card-atelier/index.js';
import { LENTERA_SANAD_INFO } from '../plugins/lentera-sanad-bridge/index.js';

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Translate the 9 physical-care points (Tajul Muluk p. 122) into crystal-clear everyday health care — ZERO "ari-ari"!
const PLAIN_HEALTH_CARE_9 = Object.freeze({
  1: {
    id: 'Jaga kesehatan penglihatan (terutama mata kanan): biasakan istirahat mata berkala dan pencahayaan yang nyaman.',
    en: 'Care for your eyesight (especially the right eye): take regular visual breaks and keep comfortable lighting.',
  },
  2: {
    id: 'Jaga kesehatan penglihatan (terutama mata kiri): kurangi kelelahan layar dan cukupkan waktu tidur.',
    en: 'Care for your eyesight (especially the left eye): limit eye strain and prioritize restorative sleep.',
  },
  3: {
    id: 'Perhatikan kesehatan pendengaran (telinga kanan): jaga kebersihan telinga dan hindari suara terlalu bising.',
    en: 'Protect your hearing (right ear): maintain ear hygiene and avoid prolonged harsh noise.',
  },
  4: {
    id: 'Perhatikan kesehatan pendengaran (telinga kiri): beri waktu tenang untuk telinga dan pikiran saat lelah.',
    en: 'Protect your hearing (left ear): give your ears and mind quiet moments to recover.',
  },
  5: {
    id: 'Jaga kesehatan saluran pernapasan dan hidung: perhatikan kualitas udara, kebersihan, serta daya tahan tubuh.',
    en: 'Look after your breathing and nasal wellness: maintain clean air, good hygiene, and steady immunity.',
  },
  6: {
    id: 'Jaga kesehatan pernapasan dan sinus: waspadai perubahan cuaca mendadak serta jaga kehangatan tubuh.',
    en: 'Look after your respiratory and sinus health: adapt gently to weather shifts and rest well.',
  },
  7: {
    id: 'Jaga kesehatan mulut/gigi serta kehati-hatian bertutur kata agar membawa kesejukan dan terhindar dari salah paham.',
    en: 'Care for oral wellness and choose gentle, measured words so your speech prevents avoidable misunderstandings.',
  },
  8: {
    id: 'Jaga kesehatan area perut bagian bawah, pinggul, dan pencernaan: terapkan pola makan teratur dan cukup minum air putih.',
    en: 'Care for your lower abdomen, hips, and digestion: keep balanced regular meals and stay well hydrated.',
  },
  9: {
    id: 'Jaga kebersihan serta kesehatan organ intim dan saluran kemih secara rutin dengan pola hidup bersih dan cukup minum air.',
    en: 'Maintain daily hygiene and healthy routines for reproductive and urinary wellness, including ample hydration.',
  },
});

const DIR_EN_MAP = Object.freeze({
  timur: 'East',
  barat: 'West',
  utara: 'North',
  selatan: 'South',
  'timur laut': 'Northeast',
  tenggara: 'Southeast',
  'barat daya': 'Southwest',
  'barat laut': 'Northwest',
});

function cleanDirection(raw, isEn = false) {
  const cleaned = String(raw || '')
    .replace(/\s*\((?:Masyriq|Maghrib|Syamal|Janub)[^)]*\)/gi, '')
    .replace(/\bMasyriq\b/gi, 'Timur')
    .replace(/\bMaghrib\b/gi, 'Barat')
    .replace(/\bSyamal\b/gi, 'Utara')
    .replace(/\bJanub\b/gi, 'Selatan')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!isEn) return cleaned || 'Timur';
  let out = cleaned;
  for (const [idDir, enDir] of Object.entries(DIR_EN_MAP).sort((a, b) => b[0].length - a[0].length)) {
    out = out.replace(new RegExp(`\\b${idDir}\\b`, 'gi'), enDir);
  }
  return out || 'East';
}

function cleanDayName(raw, isEn = false) {
  let s = String(raw || '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\bAhad\b/gi, 'Minggu')
    .replace(/\bKhamis\b/gi, 'Kamis')
    .replace(/\bJumaat\b/gi, 'Jumat')
    .replace(/\bIsnin\b/gi, 'Senin')
    .replace(/\bSelasa\b/gi, 'Selasa')
    .replace(/\bRabu\b/gi, 'Rabu')
    .replace(/\bSabtu\b/gi, 'Sabtu')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!isEn) return s;
  return s
    .replace(/\bMinggu\b/gi, 'Sunday')
    .replace(/\bSenin\b/gi, 'Monday')
    .replace(/\bSelasa\b/gi, 'Tuesday')
    .replace(/\bRabu\b/gi, 'Wednesday')
    .replace(/\bKamis\b/gi, 'Thursday')
    .replace(/\bJumat\b/gi, 'Friday')
    .replace(/\bSabtu\b/gi, 'Saturday');
}

// Strip ALL archaic terms, gender-adapt "pendeta" -> "ustazah/ustaz", & convert cryptic Javanese/Malay idioms into light everyday phrasing!
export function stripArchaicJargon(text, isEn = false, gender = 'L') {
  const isFemale = String(gender || 'L').toUpperCase().startsWith('P');
  const spiritualRoleId = isFemale ? 'ustazah / pembimbing rohani' : 'ustaz / pembimbing rohani';
  const spiritualRoleEn = 'spiritual teacher / educator';

  let s = String(text ?? '')
    .replace(/\s*\(hlm\.[^)]*\)/gi, '')
    .replace(/\s*\(No\.[^)]*\)/gi, '')
    .replace(/\s*\(Tabel[^)]*\)/gi, '')
    .replace(/\s*\(serta hari terkait[^)]*\)/gi, '')
    .replace(/\s*\((?:Thaur|Sunbulah|Jady|Jauza'|Mizan|Dalw|Hamal|Asad|Qaus|Saratan|'Aqrab|Hut)[^)]*\)/gi, '')
    .replace(/\s*\[[^\]]*\]/g, '')
    .replace(/Status\s+tabel\s+hlm\.\s*\d+\s*:\s*/gi, '')
    .replace(/Table\s+p\.\s*\d+\s+status\s*:\s*/gi, '')
    .replace(/Waspada\s+Klasik\s*\(Unlucky\)\s*,?\s*/gi, isEn ? 'Extra caution advised — ' : 'Perlu ekstra hati-hati dan tenang — ')
    .replace(/Baik\s*\(Lucky\)\s*,?\s*/gi, isEn ? 'Supportive & favorable — ' : 'Suasana sangat mendukung — ')
    .replace(/Seimbang\s*\(Middling\)\s*,?\s*/gi, isEn ? 'Balanced — ' : 'Suasana seimbang — ')
    .replace(/\bUnlucky\b\s*,?\s*(?:Dry|Moist|Moderate)?\.?\s*/gi, isEn ? 'Extra caution advised — ' : 'Perlu ekstra hati-hati — ')
    .replace(/\bLucky\b\s*,?\s*(?:Dry|Moist|Moderate)?\.?\s*/gi, isEn ? 'Supportive & favorable — ' : 'Suasana mendukung — ')
    .replace(/\bMiddling\b\s*,?\s*(?:Dry|Moist|Moderate)?\.?\s*/gi, isEn ? 'Balanced — ' : 'Suasana seimbang — ')
    .replace(/^(?:Kering|Lembap|Sedang|Basah)\.\s*/i, '')
    .replace(/—\s*(?:Kering|Lembap|Sedang|Basah)\.\s*/gi, '— ')
    .replace(/^[A-Z][^—–]{4,38}\s+iku\s*[—–-]\s*/i, '')
    .replace(/\bpendeta\b/gi, isEn ? spiritualRoleEn : spiritualRoleId)
    .replace(/\bpandhita\b/gi, isEn ? spiritualRoleEn : spiritualRoleId)
    .replace(/\braja\s*\/\s*hulubalang\b/gi, isEn ? 'leaders and public officials' : 'pemimpin dan aparat pemerintahan')
    .replace(/\bqadi\s*(?:&|dan)\s*fuqaha\b/gi, isEn ? 'judges, scholars, and legal experts' : 'para hakim, ulama, dan ahli hukum')
    .replace(/\bTunggak\s+semi\s*[—–-]\s*/gi, isEn ? 'Provision keeps renewing: ' : 'Rezeki cenderung selalu tumbuh kembali: ')
    .replace(/\bSumur\s+sinaba\s*[—–-]\s*/gi, isEn ? 'Sought out for wisdom: ' : 'Sering menjadi tempat bertanya dan rujukan ilmu: ')
    .replace(/\bWasesa\s+segara\s*[—–-]\s*/gi, isEn ? 'Broad-hearted and respected: ' : 'Berhati luas, pemaaf, dan berwibawa: ')
    .replace(/\bSatria\s+wibawa\s*[—–-]\s*/gi, isEn ? 'Honorable and steady fortune: ' : 'Memiliki kehormatan dan kemudahan hidup: ')
    .replace(/\bSatriya\s+wirang\s*[—–-]\s*|\bSatria\s+wirang\s*[—–-]\s*/gi, isEn ? 'Stay calm through social tests: ' : 'Perlu menjaga ketenangan hati dan nama baik saat diuji: ')
    .replace(/\bLebu\s+katiup\s+angin\s*[—–-]\s*/gi, isEn ? 'Needs steady savings habits: ' : 'Perlu disiplin menjaga tabungan agar rezeki tidak cepat habis: ')
    .replace(/\bBumi\s+kapetak\s*[—–-]\s*/gi, isEn ? 'Resilient and hardworking: ' : 'Pekerja keras dan kuat menghadapi tekanan: ')
    .replace(/\bAri-ari\b/gi, isEn ? 'lower abdomen & hips' : 'perut bagian bawah & pinggul')
    .replace(/\bFarajnya\b/gi, isEn ? 'reproductive wellness' : 'kesehatan organ intim')
    .replace(/\bZakarnya\b/gi, isEn ? 'reproductive wellness' : 'kesehatan organ intim')
    .replace(/\bNaga\s+Kuartal\b/gi, isEn ? 'seasonal direction guide' : 'arah langkah musiman')
    .replace(/\bNaga\s+Tahun\b/gi, isEn ? 'annual direction guide' : 'arah langkah tahunan')
    .replace(/\bKepala\s+Naga\b/gi, isEn ? 'direction to avoid' : 'arah yang sebaiknya dihindari')
    .replace(/\bEkor\s+Naga\b/gi, isEn ? 'supportive starting direction' : 'arah awal yang mendukung')
    .replace(/\bLauh\s+al-Hayat\b/gi, isEn ? 'Strong Vitality' : 'Daya Hidup Kuat & Lapang')
    .replace(/\bLauh\s+al-Mamat\b/gi, isEn ? 'Mindful Caution' : 'Pengingat Kehati-hatian & Sabar')
    .replace(/\bMod\s*\d+\b/gi, '')
    .replace(/\bSisa\s*\d+\b/gi, '')
    .replace(/\bMasyriq\b/gi, isEn ? 'East' : 'Timur')
    .replace(/\bMaghrib\b/gi, isEn ? 'West' : 'Barat')
    .replace(/\bSyamal\b/gi, isEn ? 'North' : 'Utara')
    .replace(/\bJanub\b/gi, isEn ? 'South' : 'Selatan')
    .replace(/\bPancasuda\b/gi, isEn ? 'core character pattern' : 'pola watak dasar')
    .replace(/\bPal\s+Srigati\b/gi, isEn ? '6-year financial rhythm' : 'ritme rezeki 6-tahunan')
    .replace(/\bWuku\b/gi, isEn ? 'birth-week cycle' : 'siklus pekan lahir')
    .replace(/\bManzilah\b/gi, isEn ? 'lunar phase station' : 'posisi bulan lahir')
    .replace(/\bSa‘d\b|\bSa'd\b/gi, isEn ? 'Favorable' : 'Kondusif')
    .replace(/\bNaḥs\b|\bNahs\b/gi, isEn ? 'Needs Caution' : 'Perlu Kehati-hatian')
    .replace(/\bMumtazij\b/gi, isEn ? 'Balanced' : 'Seimbang')
    .replace(/\bBuruj\b/gi, isEn ? 'birth sign' : 'kelompok watak')
    .replace(/\bsakit angin\b/gi, isEn ? 'fatigue, muscle aches, or digestive wind' : 'masuk angin, pegal-pegal, atau gangguan lambung')
    .replace(/\bsejuk\s*\/\s*dingin\b/gi, isEn ? 'chills or fatigue' : 'kedinginan atau kelelahan')
    .replace(/\s*\(\s*\)/g, '')
    .replace(/\.{2,}/g, '.')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const ELEMENT_PLAIN = Object.freeze({
  Api: {
    id: 'bersemangat, cepat bertindak, tegas, dan berjiwa pelopor — paling optimal saat diimbangi kesabaran serta kepala dingin.',
    en: 'energetic, decisive, proactive, and natural at leading — strongest when balanced with patience and calm reflection.',
  },
  Tanah: {
    id: 'tekun, sabar, dapat dipercaya, dan kuat membangun fondasi jangka panjang — kuncinya tetap terbuka pada pembaruan.',
    en: 'steady, reliable, grounded, and gifted at building lasting foundations — strongest when paired with openness to new ideas.',
  },
  Angin: {
    id: 'cerdas, luwes berkomunikasi, mudah bergaul, dan cepat membaca peluang — kuncinya fokus menuntaskan satu per satu rencana.',
    en: 'articulate, adaptable, sociable, and quick to spot opportunities — strongest when paired with consistent follow-through.',
  },
  Air: {
    id: 'peka, hangat, penuh empati, dan tenang dalam merangkul orang sekitar — kuncinya menjaga batas diri agar tidak mudah larut oleh perasaan.',
    en: 'empathetic, warm, intuitive, and calming toward others — strongest when paired with healthy personal boundaries.',
  },
});

const TIER_PLAIN = Object.freeze({
  5: { id: 'Sangat Selaras & Lapang', en: 'Highly Favorable & Harmonious' },
  4: { id: 'Baik & Mendukung', en: 'Favorable & Supportive' },
  3: { id: 'Seimbang (Perlu Kematangan)', en: 'Balanced (Guided by Wisdom)' },
  2: { id: 'Perlu Kehati-hatian Ekstra', en: 'Calls for Extra Care' },
  1: { id: 'Waspada & Perkuat Doa', en: 'Stay Mindful & Strengthen Prayer' },
});

function extractPlainSentence(raw, maxLen = 280, isEn = false, gender = 'L') {
  const adapted = adaptTextForGender(String(raw || ''), gender);
  const clean = stripArchaicJargon(adapted, isEn, gender);
  if (!clean) return '';
  if (clean.length <= maxLen) return clean;
  const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
  let out = '';
  for (const sent of sentences) {
    if (out && (out.length + sent.length + 1) > maxLen) break;
    out = out ? `${out} ${sent}` : sent;
  }
  return out || `${clean.slice(0, maxLen).replace(/\s+\S*$/, '')}.`;
}

function summarizeHijriDayPlain(jafarDay, isEn = false) {
  const raw = String(jafarDay || '');
  const low = raw.toLowerCase();
  const hasGood = /baik|mulia|beruntung|rezeki|berfaedah|selamat|bahagia/.test(low);
  const hasCaution = /buruk|nahas|sakit|susah|celaka|kurang|jangan|hindari/.test(low);
  if (isEn) {
    if (hasGood && hasCaution) {
      return 'Your birth day blends positive energy for family, children, or purposeful travel alongside a clear reminder not to rush high-risk commitments or contracts.';
    }
    if (hasGood) {
      return 'Your birth day carries encouraging momentum for honest work, family warmth, and purposeful journeys.';
    }
    return 'Your birth day serves as a gentle reminder to prepare thoroughly, consult trusted loved ones, and avoid hasty decisions.';
  }
  if (hasGood && hasCaution) {
    return 'Hari kelahiran membawa sisi baik untuk keluarga, kebaikan anak, atau perjalanan yang bermanfaat; sekaligus peringatan agar tidak tergesa mengambil keputusan besar atau perjalanan berisiko.';
  }
  if (hasGood) {
    return 'Hari kelahiran membawa suasana yang mendukung untuk usaha halal, keharmonisan keluarga, dan perjalanan yang membawa kebaikan.';
  }
  return 'Hari kelahiran menjadi pengingat yang baik untuk bersiap matang, bermusyawarah dengan keluarga, dan tidak tergesa-gesa dalam melangkah.';
}

// =========================================================================
// TWO LAYPERSON-FRIENDLY VISUAL DIAGRAMS (ON-SCREEN + PDF RINGAN + PNG RINGAN!)
// =========================================================================
export function renderPlainDirectionCompassSvg({ goodDir = 'Utara', workDir = 'Barat Daya', avoidDir = 'Selatan', luckyDay = 'Senin', isEn = false } = {}) {
  const dirs = [
    { name: 'Utara', en: 'N', id: 'U', deg: 0 },
    { name: 'Timur Laut', en: 'NE', id: 'TL', deg: 45 },
    { name: 'Timur', en: 'E', id: 'T', deg: 90 },
    { name: 'Tenggara', en: 'SE', id: 'TG', deg: 135 },
    { name: 'Selatan', en: 'S', id: 'S', deg: 180 },
    { name: 'Barat Daya', en: 'SW', id: 'BD', deg: 225 },
    { name: 'Barat', en: 'W', id: 'B', deg: 270 },
    { name: 'Barat Laut', en: 'NW', id: 'BL', deg: 315 },
  ];
  const norm = (v) => String(v || '').toLowerCase();
  const matchDir = (target, d) => {
    const t = norm(target);
    const idn = norm(d.name);
    const enn = norm(DIR_EN_MAP[idn] || idn);
    const multi = idn.includes(' ');
    if (multi) return t.includes(idn) || t.includes(enn);
    return (t.includes(idn) && !t.includes('laut') && !t.includes('daya')) || (t === enn);
  };
  const cx = 112, cy = 88;
  const pt = (deg, r) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 176" class="ps-visual-svg" role="img" aria-label="${isEn ? 'Simple Everyday Direction Guide' : 'Visual Kompas Arah Langkah Ringan'}">
    <rect width="360" height="176" rx="14" fill="#f5fbf8" stroke="#c5dfd2" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="58" fill="#ffffff" stroke="#b9dacb" stroke-width="1.5"/>
    <circle cx="${cx}" cy="${cy}" r="36" fill="none" stroke="#d9ece3" stroke-dasharray="3 3"/>
    ${dirs
      .map((d) => {
        const isGood = matchDir(goodDir, d) || matchDir(workDir, d);
        const isAvoid = !isGood && matchDir(avoidDir, d);
        const [x1, y1] = pt(d.deg, 14);
        const [x2, y2] = pt(d.deg, 49);
        const [lx, ly] = pt(d.deg, 69);
        const col = isGood ? '#0f766e' : isAvoid ? '#dc2626' : '#cbd5e1';
        return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${isGood || isAvoid ? 3 : 1.1}" stroke-linecap="round"/>
                <circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${isGood || isAvoid ? 6.2 : 2.5}" fill="${isGood ? '#10b981' : isAvoid ? '#ef4444' : '#94a3b8'}"/>
                <text x="${lx.toFixed(1)}" y="${(ly + 3.2).toFixed(1)}" text-anchor="middle" fill="${isGood ? '#065f46' : isAvoid ? '#b91c1c' : '#64748b'}" font-family="Segoe UI, Arial, sans-serif" font-size="9" font-weight="${isGood || isAvoid ? '800' : '600'}">${isEn ? d.en : d.id}</text>`;
      })
      .join('')}
    <circle cx="${cx}" cy="${cy}" r="16" fill="#0d4a3e"/>
    <text x="${cx}" y="${cy + 3}" text-anchor="middle" fill="#f5da9a" font-family="Segoe UI, Arial, sans-serif" font-size="7.5" font-weight="800">${isEn ? 'GUIDE' : 'ARAH'}</text>

    <!-- Right Plain Legend Column -->
    <text x="198" y="34" fill="#0d4a3e" font-family="Georgia, serif" font-size="12.5" font-weight="700">${isEn ? 'Everyday Direction Map' : 'Peta Arah Langkah'}</text>
    <circle cx="204" cy="58" r="5" fill="#10b981"/>
    <text x="216" y="55" fill="#065f46" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800">${isEn ? 'BEST STARTING SIDE' : 'ARAH TERBAIK MULAI'}</text>
    <text x="216" y="69" fill="#233b33" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="600">${esc(`${goodDir} / ${workDir}`.slice(0, 24))}</text>

    <circle cx="204" cy="96" r="5" fill="#ef4444"/>
    <text x="216" y="93" fill="#b91c1c" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800">${isEn ? 'AVOID FACING DIRECTLY' : 'HINDARI MENGHADAP'}</text>
    <text x="216" y="107" fill="#233b33" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="600">${esc(avoidDir.slice(0, 24))}</text>

    <rect x="198" y="124" width="146" height="34" rx="8" fill="#fef9eb" stroke="#e5c574" stroke-width="1"/>
    <text x="208" y="138" fill="#9a6516" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800">${isEn ? 'BEST DAY TO START' : 'HARI PALING MENDUKUNG'}</text>
    <text x="208" y="151" fill="#1c2b26" font-family="Segoe UI, Arial, sans-serif" font-size="10.2" font-weight="700">${esc(luckyDay.slice(0, 24))}</text>
  </svg>`;
}

export function renderPlainRhythmChartSvg(rows = [], { peakRow = null, lowRow = null, isEn = false } = {}) {
  const safeRows = rows && rows.length ? rows : Array.from({ length: 12 }, (_, i) => ({ ageStart: i * 6, ageEnd: (i + 1) * 6, score: 3, numericScore: 3 }));
  const W = 520, H = 176, padL = 56, padR = 16, padT = 34, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const pts = safeRows.map((r, i) => {
    const x = padL + (i / Math.max(1, safeRows.length - 1)) * plotW;
    const y = padT + plotH - ((Math.max(1, Math.min(9, Number(r.numericScore) || 1)) - 1) / 8) * plotH;
    return { x, y, ...r };
  });
  const poly = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${padL},${padT + plotH} ${poly} ${pts[pts.length - 1].x.toFixed(1)},${padT + plotH}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" class="ps-visual-svg" role="img" aria-label="${isEn ? '6-Year Provision & Effort Rhythm' : 'Grafik Ritme Rezeki Tiap 6 Tahun'}">
    <defs>
      <linearGradient id="psRhythmGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10b981" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#10b981" stop-opacity="0.03"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" rx="14" fill="#f5fbf8" stroke="#c5dfd2" stroke-width="1.2"/>
    <text x="14" y="21" fill="#0d4a3e" font-family="Georgia, serif" font-size="10.4" font-weight="700">${isEn ? '↑ 6-Year Provision Rhythm (Higher = Better)' : '↑ Ritme Rezeki 6-Tahunan (Makin Tinggi = Lapang)'}</text>
    <circle cx="${W - 116}" cy="17" r="3.4" fill="#0f766e"/><text x="${W - 109}" y="20.5" fill="#065f46" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="700">${isEn ? 'Peak' : 'Puncak'}</text>
    <circle cx="${W - 58}" cy="17" r="3.4" fill="#ef4444"/><text x="${W - 51}" y="20.5" fill="#b91c1c" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="700">${isEn ? 'Save' : 'Hemat'}</text>

    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="#94b5a7" stroke-width="1.1"/>
    <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#94b5a7" stroke-width="1.1"/>
    ${[
      { v: 9, lbl: isEn ? '9 Peak' : '9 Lapang', col: '#0f766e' },
      { v: 5, lbl: isEn ? '5 Steady' : '5 Cukup', col: '#4b635a' },
      { v: 1, lbl: isEn ? '1 Save' : '1 Hemat', col: '#b91c1c' },
    ]
      .map(({ v, lbl, col }) => {
        const y = padT + plotH - ((v - 1) / 8) * plotH;
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#d9ece3" stroke-dasharray="3 3"/>
                <text x="${padL - 6}" y="${y + 3}" text-anchor="end" fill="${col}" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="700">${lbl}</text>`;
      })
      .join('')}

    <polygon points="${area}" fill="url(#psRhythmGrad)"/>
    <polyline points="${poly}" fill="none" stroke="#0f766e" stroke-width="2.4" stroke-linejoin="round"/>
    ${pts
      .map((p) => {
        const col = p.numericScore >= 5 ? '#0f766e' : p.numericScore >= 3 ? '#d97706' : '#ef4444';
        return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="${col}" stroke="#ffffff" stroke-width="1.3"/>
                <text x="${p.x.toFixed(1)}" y="${(p.y - 6).toFixed(1)}" text-anchor="middle" fill="#132a23" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="800">${p.score}</text>
                <text x="${p.x.toFixed(1)}" y="${padT + plotH + 13}" text-anchor="middle" fill="#4b635a" font-family="Segoe UI, Arial, sans-serif" font-size="7.8">${p.ageEnd}</text>`;
      })
      .join('')}
    <text x="${(padL + W - padR) / 2}" y="${H - 5}" text-anchor="middle" fill="#3b5d53" font-family="Segoe UI, Arial, sans-serif" font-size="8.4" font-weight="700">${
      peakRow && lowRow
        ? (isEn
            ? `Age in Years • Best growth window: Age ${peakRow.ageStart}–${peakRow.ageEnd} | Save carefully: Age ${lowRow.ageStart}–${lowRow.ageEnd}`
            : `Usia (Tahun) • Masa paling lapang: Usia ${peakRow.ageStart}–${peakRow.ageEnd} thn | Perkuat tabungan: Usia ${lowRow.ageStart}–${lowRow.ageEnd} thn`)
        : (isEn ? 'Age in Years (6-year cycle)' : 'Usia dalam Tahun (siklus tiap 6 tahun)')
    }</text>
  </svg>`;
}

/**
 * Builds a 100% Everyday Light-Language ("Bahasa Ringan") Summary across all 4 Strictly Isolated Books!
 * Keeps ALL crucial kitab points: Ancaman/Musuh, Penyakit/Kesehatan, Istri/Suami, Jumlah Anak, Perawakan, Rezeki & Arah!
 * ZERO archaic jargon ("ari-ari", "naga", "mod 9", "lauh", "wuku", "rakam", "pancasuda", "manzilah", "naḥs", "pendeta").
 */
export function buildPlain4BookSummary(bundle, { lang = 'id' } = {}) {
  const isEn = lang === 'en';
  const b12 = bundle.kitabA.buruj.data;
  const sec = b12.section || {};
  const det = b12.details || {};
  const tmLauh = bundle.kitabB.lauh.data;
  const tmCal = bundle.kitabB.calendarHisab.data;
  const tmDay = bundle.kitabB.dailyOmens.data;
  const tmPers = bundle.kitabB.personalProfile.data;
  const tmNaga = bundle.kitabB.nagaJekian.data;
  const bp = bundle.kitabC.birthProfile.data;
  const mz = bundle.manazil?.data || null;
  const ev = bundle.evaluation || { level: 3, score: 70 };
  const gender = bundle.gender || 'L';
  const isFemale = String(gender).toUpperCase().startsWith('P');

  const hasMom = Boolean(String(bundle.form?.mother || bundle.motherDisplay || '').trim()) || (bundle.intent === 'nama-anak' && Boolean(bundle.babyAdvisor));
  const hasDad = Boolean(String(bundle.form?.father || bundle.fatherDisplay || '').trim());
  const hasAnyParent = hasMom || hasDad;

  const isCouple = bundle.intent === 'jodoh' && Boolean(bundle.kitabC.marriageSuite);
  const subjectTitle = isCouple ? `${bundle.displayName} & ${bundle.partnerDisplay}` : bundle.displayName;
  const tierMeta = TIER_PLAIN[ev.level] || TIER_PLAIN[3];

  const peakRow = [...(bp.palSrigati96 || [])].sort((x, y) => y.numericScore - x.numericScore)[0];
  const lowRow = [...(bp.palSrigati96 || [])].sort((x, y) => x.numericScore - y.numericScore)[0];

  const celakaKey = Number(tmPers?.r || tmPers?.rem || tmPers?.mod9 || 0);
  const healthCareItem = PLAIN_HEALTH_CARE_9[celakaKey] || PLAIN_HEALTH_CARE_9[8];
  const goodStartDir = cleanDirection(tmNaga?.naga?.ekor || 'Timur', isEn);
  const startWorkDir = cleanDirection(tmNaga?.naga?.startWork || 'Timur', isEn);
  const avoidDir = cleanDirection(tmNaga?.naga?.kepala || 'Barat', isEn);
  const luckyDayClean = cleanDayName(sec.luckyDay || bundle.birthCal?.javanese?.weekdayId || 'Senin', isEn);
  const badDayRaw = cleanDayName(sec.badDay || '', isEn);
  const hasBadDay = Boolean(badDayRaw && badDayRaw !== '-' && badDayRaw !== '—');
  const elemPlain = (ELEMENT_PLAIN[b12.burj?.element] || ELEMENT_PLAIN.Api)[isEn ? 'en' : 'id'];

  // Crucial Kitab A details cleaned into everyday light phrasing (keeping exact marriage/spouse, children, health, enemies, physique, critical ages!)
  const marriageCleanId = extractPlainSentence(det.marriage || '', 260, false, gender);
  const childrenCleanId = extractPlainSentence(det.children || '', 240, false, gender);
  const healthCleanId = extractPlainSentence(det.health || '', 240, false, gender);
  const enemiesCleanId = extractPlainSentence(det.enemies || '', 260, false, gender);
  const physiqueCleanId = extractPlainSentence(det.physique || '', 220, false, gender);
  const wealthCleanId = extractPlainSentence(det.wealth || '', 230, false, gender);
  const clothingCleanId = extractPlainSentence(det.clothing || sec.ring || '', 190, false, gender);
  const critAgesClean = stripArchaicJargon(sec.criticalAges || '', isEn, gender).replace(/^usia\s+/i, '');

  const spouseTitleId = isFemale ? 'Pasangan / Suami' : 'Pasangan / Istri';
  const spouseTitleEn = isFemale ? 'Marriage & Husband' : 'Marriage & Wife';

  // ── 1. KITAB 1 — BINTANG DUA BELAS (Full Crucial Insights in Light Everyday Language) ──
  let bookA;
  if (isCouple) {
    const pA = bundle.kitabA.partnership.data;
    const isGoodPair = /baik|cocok|serasi|bahagia|kuat/i.test(`${pA.verdict} ${pA.text}`);
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 • BINTANG DUA BELAS (NAME HARMONY, FAMILY & CAUTION)' : 'KITAB 1 • BINTANG DUA BELAS (PASANGAN, ANAK & KEWASPADAAN)',
      headline: isEn
        ? (isGoodPair ? 'Encouraging Name Compatibility & Warm Partnership' : 'Needs Patience & Open Heart in Communication')
        : (isGoodPair ? 'Nama Pasangan Cenderung Serasi & Saling Menguatkan' : 'Butuh Kesabaran & Komunikasi Terbuka Bersama'),
      points: isEn
        ? [
            { label: 'Core Reading', text: isGoodPair ? 'Both names show supportive chemistry for building a steady household together.' : 'Different temperaments may surface; gentle listening and mutual respect keep the bond strong.' },
            { label: spouseTitleEn, text: marriageCleanId ? `Classical marriage note (light reading): build mutual fidelity, gentle speech, and clear agreements on household roles.` : 'Mutual trust and patience keep family harmony resilient.' },
            { label: 'Children & Family', text: childrenCleanId ? 'Children bring joy and responsibility; prioritize steady upbringing, warmth, and prayer for their well-being.' : 'Nurture family warmth and steady education for future children.' },
            { label: 'Threats & Cautions', text: 'Protect the household from outside gossip, envy, or hasty promises; settle disagreements privately.', warn: true },
          ]
        : [
            { label: 'Gambaran Pasangan', text: `${stripArchaicJargon(pA.verdict, false, gender)} — ${extractPlainSentence(pA.text, 220, false, gender)}` },
            ...(marriageCleanId ? [{ label: `Catatan ${spouseTitleId}`, text: marriageCleanId }] : []),
            ...(childrenCleanId ? [{ label: 'Catatan Keturunan / Anak', text: childrenCleanId }] : []),
            ...(enemiesCleanId ? [{ label: 'Ancaman & Hal yang Diwaspadai', text: enemiesCleanId, warn: true }] : []),
            { label: 'Hari Paling Mendukung', text: `Hari yang nyaman untuk urusan penting keluarga: ${luckyDayClean}.` },
          ],
    };
  } else if (!hasMom) {
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 • BINTANG DUA BELAS' : 'KITAB 1 • BINTANG DUA BELAS',
      headline: isEn ? 'Mother’s Name Needed for This Book' : 'Memerlukan Nama Ibu Kandung',
      points: isEn
        ? [
            { label: 'Honest Note', text: 'This classical book calculates exclusively from your name combined with your mother’s name, so it is left blank to stay 100% accurate.' },
          ]
        : [
            { label: 'Catatan Kejujuran', text: 'Kitab pertama ini hanya dapat dihitung bila nama ibu kandung ikut diisi, sehingga bagian watak, pasangan, anak, kesehatan, dan ancaman dari kitab ini sengaja dikosongkan agar tidak keliru.' },
          ],
    };
  } else {
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 • BINTANG DUA BELAS (FAMILY, HEALTH, THREATS & WEALTH)' : 'KITAB 1 • BINTANG DUA BELAS (PASANGAN, ANAK, PENYAKIT & ANCAMAN)',
      headline: isEn
        ? `Core Temperament: ${b12.burj?.element === 'Api' ? 'Driven & Proactive' : b12.burj?.element === 'Tanah' ? 'Steady & Grounded' : b12.burj?.element === 'Angin' ? 'Communicative & Agile' : 'Warm & Empathetic'}`
        : `Pembawaan Diri: Pribadi yang ${b12.burj?.element === 'Api' ? 'Bersemangat & Tegas' : b12.burj?.element === 'Tanah' ? 'Tekun & Dapat Dipercaya' : b12.burj?.element === 'Angin' ? 'Luwes & Cerdas Bergaul' : 'Peka, Hangat & Tenang'}`,
      points: isEn
        ? [
            { label: 'Character & Demeanor', text: `Your core temperament is ${elemPlain}` },
            { label: spouseTitleEn, text: `Classical marriage note (${isFemale ? 'husband' : 'wife'}): relationship stability flourishes through loyalty, calm speech, and careful partner selection—treat classical counts as reflective caution, never rigid destiny.` },
            { label: 'Children & Offspring', text: 'Classical family note highlights strong parental care and devotion; keep children’s health, moral grounding, and education close to heart.' },
            { label: 'Wealth & Best Days', text: `Favorable day: ${luckyDayClean}. Supportive direction: ${cleanDirection(sec.directions, true)}.${hasBadDay ? ` Stay calm and avoid rushing major deals on ${badDayRaw}.` : ''}` },
            { label: 'Health & Illness Care', text: 'Pay close attention to fatigue, digestion, stress-related aches, and seasonal changes; prioritize rest and natural balanced habits.', warn: true },
            { label: 'Threats, Rivals & Critical Ages', text: `Stay alert against envy, insincere flattery, or rushed financial trust${critAgesClean ? `; exercise extra care around ages ${critAgesClean}` : ''}.`, warn: true },
          ]
        : [
            { label: 'Watak & Perawakan', text: `${physiqueCleanId ? `${physiqueCleanId} ` : ''}Pembawaan alami Anda ${elemPlain}` },
            ...(marriageCleanId ? [{ label: `Perkawinan (${spouseTitleId})`, text: marriageCleanId }] : []),
            ...(childrenCleanId ? [{ label: 'Keturunan & Anak', text: childrenCleanId }] : []),
            { label: 'Rezeki & Harta', text: wealthCleanId || 'Rezeki tumbuh baik melalui ketekunan dan amanah; hindari tergesa percaya pada janji yang belum jelas.' },
            ...(healthCleanId ? [{ label: 'Kesehatan & Penyakit yang Perlu Dijaga', text: healthCleanId, warn: true }] : []),
            {
              label: 'Ancaman, Ciri Musuh & Usia Rawan',
              text: `${enemiesCleanId || 'Waspadai sifat iri, hasad, atau janji manis orang yang belum teruji amanahnya.'}${critAgesClean ? ` Perkuat doa dan kehati-hatian pada rentang usia ${critAgesClean}.` : ''}`,
              warn: true,
            },
            { label: 'Hari, Arah & Busana Mendukung', text: `Hari terbaik: ${luckyDayClean}${hasBadDay ? ` (lebih hati-hati di hari ${badDayRaw})` : ''}. Arah mendukung: ${cleanDirection(sec.directions, false)}.${clothingCleanId ? ` ${clothingCleanId}` : ''}` },
          ],
    };
  }

  // ── 2. KITAB 2 — TAJUL MULUK (Zero "ari-ari", Zero "naga", Zero "Lauh", Zero "Mod 9"!) ──
  let bookB;
  if (isCouple) {
    const jB = bundle.kitabB.jodohCelaka.data;
    const isStrongMatch = /baik|bahagia|kaya|harmonis|kasih/i.test(`${jB.pair.status} ${jB.pair.text}`);
    bookB = {
      id: 'kitabB',
      accent: '#047857',
      softBg: '#f0fdf4',
      bookLabel: isEn ? 'BOOK 2 • TAJUL MULUK (COUPLE DYNAMICS, HEALTH & DIRECTION)' : 'KITAB 2 • TAJUL MULUK (DINAMIKA PASANGAN, KESEHATAN & ARAH)',
      headline: isEn
        ? (isStrongMatch ? 'Warm Affection & Supportive Household Energy' : 'Harmonious When Emotions Are Managed Gently')
        : (isStrongMatch ? 'Hubungan Cenderung Hangat & Saling Menyayangi' : 'Harmonis Bila Emosi & Komunikasi Dijaga Lembut'),
      points: isEn
        ? [
            { label: 'Relationship Tone', text: isStrongMatch ? 'Traditional compatibility shows supportive affection and strong mutual care when built on honesty.' : 'There can be occasional friction; prioritizing empathy and letting small disagreements go quickly protects the marriage.' },
            { label: 'Health & Body Care', text: healthCareItem.en, warn: true },
            { label: 'Best Direction to Start', text: `When starting major family steps or journeys, begin from the ${goodStartDir} (heading toward ${startWorkDir}) and avoid initiating directly toward the ${avoidDir}.` },
          ]
        : [
            { label: 'Gambaran Hubungan', text: `${stripArchaicJargon(jB.pair.status, false, gender)} — ${extractPlainSentence(jB.pair.text, 200, false, gender)}` },
            { label: 'Titik Kesehatan & Kewaspadaan Tubuh', text: healthCareItem.id, warn: true },
            { label: 'Arahan Arah Langkah', text: `Saat memulai urusan besar atau perjalanan keluarga, awali dari arah ${goodStartDir} (menuju ${startWorkDir}) dan hindari memulai langsung menghadap ke arah ${avoidDir}.` },
          ],
    };
  } else {
    const isStrongLife = Boolean(tmLauh?.isHayat);
    const yearOmenPlain = extractPlainSentence(tmCal?.yearOmen?.omen || '', 190, isEn, gender);
    bookB = {
      id: 'kitabB',
      accent: '#047857',
      softBg: '#f0fdf4',
      bookLabel: isEn ? 'BOOK 2 • TAJUL MULUK (VITALITY, HEALTH FOCUS & DIRECTION)' : 'KITAB 2 • TAJUL MULUK (DAYA HIDUP, KESEHATAN & ARAH LANGKAH)',
      headline: hasMom
        ? (isEn
            ? (isStrongLife ? 'Strong Resilience & Open Life Energy' : 'Gentle Reminder for Patience & Careful Steps')
            : (isStrongLife ? 'Daya Hidup Kuat, Lapang & Mudah Bangkit' : 'Pengingat untuk Sabar, Tenang & Tidak Tergesa'))
        : (isEn ? 'Birth-Day Momentum & Practical Direction Guide' : 'Gambaran Hari Lahir & Panduan Arah Langkah'),
      points: isEn
        ? [
            ...(hasMom
              ? [{
                  label: 'Overall Vitality',
                  text: isStrongLife
                    ? 'Your name pattern reflects resilience, steady recovery from challenges, and good capacity to grow.'
                    : 'Your pattern invites calm steadiness, avoiding unnecessary risks, and leaning on prayer and wise counsel.',
                }]
              : []),
            { label: 'Birth-Day Character', text: summarizeHijriDayPlain(tmDay?.jafarDay, true) },
            ...(hasAnyParent ? [{ label: 'Health & Body Caution', text: healthCareItem.en, warn: true }] : []),
            { label: 'Best Direction to Start', text: `For major journeys or fresh starts, begin from the ${goodStartDir} (toward ${startWorkDir}) and avoid initiating key steps facing directly ${avoidDir}.` },
          ]
        : [
            ...(hasMom
              ? [{
                  label: 'Daya Hidup & Ketahanan',
                  text: isStrongLife
                    ? 'Cenderung memiliki daya tahan hidup yang baik, lapang dalam menghadapi tantangan, dan mudah menemukan jalan keluar dengan ikhtiar jujur.'
                    : 'Menjadi pengingat halus agar selalu tenang, tidak terburu-buru mengambil risiko besar, serta menguatkan doa dan musyawarah.',
                }]
              : []),
            { label: 'Makna Hari Lahir', text: summarizeHijriDayPlain(tmDay?.jafarDay, false) },
            ...(hasAnyParent ? [{ label: 'Kesehatan & Titik Rawan Tubuh', text: healthCareItem.id, warn: true }] : []),
            { label: 'Arah Terbaik Memulai Usaha', text: `Untuk memulai perjalanan atau langkah penting, awali dari arah ${goodStartDir} (mengarah ke ${startWorkDir}) dan hindari memulai langsung menghadap ke arah ${avoidDir}.` },
            ...(yearOmenPlain ? [{ label: 'Suasana Tahun Kelahiran', text: yearOmenPlain }] : []),
          ],
    };
  }

  // ── 3. KITAB 3 — BETALJEMUR ADAMMAKNA ("pendeta" -> "ustazah/ustaz", ZERO archaic jargon!) ──
  let bookC;
  if (isCouple) {
    const mC = bundle.kitabC.marriageSuite.data;
    const topAkad = bundle.akadPlanner?.recommendations?.[0];
    bookC = {
      id: 'kitabC',
      accent: '#b45309',
      softBg: '#fffbeb',
      bookLabel: isEn ? 'BOOK 3 • BETALJEMUR ADAMMAKNA (MARRIAGE & HOUSEHOLD RHYTHM)' : 'KITAB 3 • BETALJEMUR ADAMMAKNA (RUMAH TANGGA & HARI AKAD)',
      headline: isEn
        ? 'Household Harmony & Recommended Wedding Window'
        : 'Pola Keharmonisan Rumah Tangga & Waktu Akad Terbaik',
      points: isEn
        ? [
            { label: 'Household Character', text: 'Your birth-day pairing highlights the importance of shared financial transparency, mutual patience, and warmth toward both families.' },
            { label: 'Warning Points to Guard', text: 'Guard against stubbornness, sudden spending, and third-party interference in private family talks.', warn: true },
            ...(topAkad ? [{ label: 'Nearest Harmonious Date', text: `Suggested date for family consideration: ${topAkad.isoDate} (combined harmony ${topAkad.score}%).` }] : []),
          ]
        : [
            { label: 'Watak Rumah Tangga', text: extractPlainSentence(`${mC.no22.desc} ${mC.no15.meaning}.`, 230, false, gender) },
            { label: 'Hal yang Perlu Dijaga Bersama', text: 'Biasakan musyawarah terbuka soal keuangan rumah tangga, saling menghargai keluarga besar, dan utamakan kelembutan saat berbeda pendapat.', warn: true },
            ...(topAkad ? [{ label: 'Saran Hari Akad Terdekat', text: `Pilihan tanggal terdekat yang paling selaras: ${formatIndonesianDate(topAkad.isoDate)} (tingkat keselarasan ${topAkad.score}%).` }] : []),
          ],
    };
  } else {
    const jobClean = stripArchaicJargon(bp.wiji92?.job || '', isEn, gender);
    const watakClean = extractPlainSentence(
      `${bp.pancasuda104?.text || ''} ${bp.nabi116?.desc || ''}`,
      250,
      isEn,
      gender
    );
    const baNamaClean = bp.nama114 ? extractPlainSentence(bp.nama114.watak, 180, isEn, gender) : '';
    bookC = {
      id: 'kitabC',
      accent: '#b45309',
      softBg: '#fffbeb',
      bookLabel: isEn ? 'BOOK 3 • BETALJEMUR ADAMMAKNA (CAREER, HABITS & 6-YEAR RHYTHM)' : 'KITAB 3 • BETALJEMUR ADAMMAKNA (USAHA, PANTANGAN & RITME REZEKI)',
      headline: isEn
        ? `Best Career Path & Peak Years (${peakRow ? `Age ${peakRow.ageStart}–${peakRow.ageEnd}` : 'Balanced Flow'})`
        : `Bidang Usaha Cocok & Masa Puncak Rezeki (${peakRow ? `Usia ${peakRow.ageStart}–${peakRow.ageEnd} Thn` : 'Stabil'})`,
      points: isEn
        ? [
            { label: 'Suitable Work & Calling', text: 'Thrives best in teaching, spiritual mentoring, trustworthy trade, service, or steady management where consistency earns lasting respect.' },
            { label: '6-Year Financial Rhythm', text: peakRow && lowRow ? `Most expansive growth window appears around ages ${peakRow.ageStart}–${peakRow.ageEnd} (score ${peakRow.score}/9); prepare savings and spend carefully around ages ${lowRow.ageStart}–${lowRow.ageEnd} (score ${lowRow.score}/9).` : 'Financial rhythm flows steadily across 6-year life chapters.' },
            { label: 'Habits, Restraint & Charity', text: 'Pair diligence with calm temper control and regular sincere charity to protect blessings and peace of mind.' },
          ]
        : [
            { label: 'Bidang Usaha & Profesi Cocok', text: jobClean || 'Cocok pada bidang pendidikan, pembimbing rohani, perdagangan jujur, atau pelayanan masyarakat.' },
            { label: 'Ritme Rezeki Tiap 6 Tahun', text: peakRow && lowRow ? `Fase paling lapang untuk melangkah & berkembang tampak pada usia ${peakRow.ageStart}–${peakRow.ageEnd} tahun (nilai ${peakRow.score}/9). Sementara menjelang usia ${lowRow.ageStart}–${lowRow.ageEnd} tahun (nilai ${lowRow.score}/9), perkuat tabungan dan kendalikan pengeluaran lebih hemat.` : 'Ritme rezeki berjalan stabil sepanjang fase kehidupan.' },
            { label: 'Watak, Pantangan & Anjuran Sedekah', text: watakClean || 'Jaga ketekunan, kendalikan emosi saat tertekan, dan rutinkan sedekah ikhlas kepada yang membutuhkan.' },
            ...(baNamaClean ? [{ label: 'Sifat Nama Pribadi', text: baNamaClean }] : []),
          ],
    };
  }

  // ── 4. KITAB 4 — AL-BĪRŪNĪ (Posisi Bulan Lahir — ZERO "Manzilah / Naḥs / Sa'd / Anwā'"!) ──
  const mzRating = mz?.sidereal?.rating || 'mumtazij';
  const mzStatusPlain = mzRating === 'saad'
    ? (isEn ? 'Highly Supportive & Calm Momentum' : 'Sangat Kondusif & Terbuka untuk Melangkah')
    : mzRating === 'nahs'
      ? (isEn ? 'Mindful Caution — Avoid Rushed Decisions' : 'Pengingat Kehati-hatian — Jangan Tergesa-gesa')
      : (isEn ? 'Balanced — Success Follows Good Preparation' : 'Seimbang — Hasil Bergantung Kematangan Persiapan');
  const bookD = {
    id: 'kitabD',
    accent: '#4338ca',
    softBg: '#eef2ff',
    bookLabel: isEn ? 'BOOK 4 • AL-BĪRŪNĪ LUNAR CALENDAR (BIRTH MOON GUIDANCE)' : 'KITAB 4 • AL-BĪRŪNĪ (PANDUAN POSISI BULAN LAHIR)',
    headline: mzStatusPlain,
    points: mz
      ? (isEn
          ? [
              { label: 'Core Guidance', text: stripArchaicJargon(mz.sidereal.guidanceEn, true, gender), warn: mzRating === 'nahs' },
              { label: 'Natural Rhythm', text: `Moon illumination at birth was ${mz.pos.illuminationPct}% (${mz.pos.phaseEn}), symbolizing ${stripArchaicJargon(mz.sidereal.meaningEn, true, gender).toLowerCase()}.` },
            ]
          : [
              { label: 'Arahan Praktis', text: stripArchaicJargon(mz.sidereal.guidanceId, false, gender), warn: mzRating === 'nahs' },
              { label: 'Gambaran Suasana Lahir', text: `Cahaya Bulan saat lahir ${mz.pos.illuminationPct}% (${mz.pos.phaseId}), menggambarkan watak ${stripArchaicJargon(mz.sidereal.meaningId, false, gender).toLowerCase()}.` },
            ])
      : [
          {
            label: isEn ? 'Practical Guidance' : 'Arahan Praktis',
            text: isEn
              ? 'Plan major steps thoughtfully with calm timing and sincere prayer.'
              : 'Susun setiap rencana penting dengan tenang, terukur, dan diawali doa.',
          },
        ],
  };

  // ── 6 COLOR-CODED QUICK-GLANCE PILLARS (EVERY CRUCIAL QUESTION ANSWERED IN LIGHT LANGUAGE!) ──
  const doaGuide = buildCompanionNarrativeAndWirid(bundle, { lang });
  const keyTakeaways = isEn
    ? [
        { k: 'Character & Strengths', tone: 'teal', v: hasMom ? `Your character is naturally ${elemPlain}` : 'Your strength lies in consistency, honesty, and building steady trust over time.' },
        { k: `${spouseTitleEn} & Children`, tone: 'rose', v: hasMom ? 'Prioritize loyalty, gentle speech, and open family communication; invest steady care and moral guidance into raising children.' : 'Add the mother’s name to unlock Book 1’s detailed marriage and children guidance.' },
        { k: 'Work, Provision & Peak Ages', tone: 'amber', v: `${peakRow ? `Peak expansion window: ages ${peakRow.ageStart}–${peakRow.ageEnd} (score ${peakRow.score}/9); save wisely ahead of ages ${lowRow?.ageStart || 6}–${lowRow?.ageEnd || 12}. ` : ''}Excels in teaching, spiritual mentoring, honest trade, or steady management.` },
        { k: 'Best Day & Direction', tone: 'blue', v: `Favorable day: ${luckyDayClean}. Start major steps from the ${goodStartDir} (avoid initiating facing ${avoidDir}).` },
        { k: 'Health & Illness Prevention', tone: 'coral', v: `${hasAnyParent ? healthCareItem.en : 'Maintain steady rest, balanced meals, and regular checkups.'} Watch fatigue, stress, and seasonal shifts early.` },
        { k: 'Threats, Rivals & Restraint', tone: 'red', v: `Guard against envy, insincere flattery, and rushed promises${critAgesClean ? `; stay extra careful around ages ${critAgesClean}` : ''}. Pair sound judgment with sincere prayer.` },
      ]
    : [
        { k: 'Watak & Kelebihan Utama', tone: 'teal', v: hasMom ? `${physiqueCleanId ? `${physiqueCleanId} ` : ''}Pembawaan alami Anda ${elemPlain}` : 'Kekuatan utama Anda terletak pada ketekunan, sikap amanah, dan kemampuan membangun kepercayaan jangka panjang.' },
        { k: `${spouseTitleId} & Anak`, tone: 'rose', v: hasMom ? `${marriageCleanId || 'Keharmonisan rumah tangga terjaga lewat kesetiaan dan komunikasi lembut.'}${childrenCleanId ? ` Keturunan: ${childrenCleanId}` : ''}` : 'Isi nama ibu kandung bila ingin melihat rincian catatan pasangan dan keturunan dari Kitab 1.' },
        { k: 'Rezeki, Usaha & Masa Puncak', tone: 'amber', v: `${stripArchaicJargon(bp.wiji92?.job || 'Usaha amanah dan pendidikan', false, gender)} ${peakRow ? `Masa paling lapang: usia ${peakRow.ageStart}–${peakRow.ageEnd} tahun (nilai ${peakRow.score}/9); perkuat tabungan menjelang usia ${lowRow?.ageStart || 6}–${lowRow?.ageEnd || 12} tahun.` : ''}` },
        { k: 'Hari & Arah Terbaik', tone: 'blue', v: `Hari paling mendukung: ${luckyDayClean}${hasBadDay ? ` (hindari tergesa di hari ${badDayRaw})` : ''}. Awali langkah besar dari arah ${goodStartDir} dan hindari memulai langsung menghadap ${avoidDir}.` },
        { k: 'Kesehatan & Penyakit Dijaga', tone: 'coral', v: `${hasMom && healthCleanId ? `${healthCleanId} ` : ''}${hasAnyParent ? healthCareItem.id : 'Jaga pola istirahat teratur, pola makan seimbang, dan kebersihan diri.'}` },
        { k: 'Ancaman, Musuh & Pantangan', tone: 'red', v: `${hasMom && enemiesCleanId ? enemiesCleanId : 'Waspadai sifat iri, hasad, dan keputusan keuangan tergesa.'}${critAgesClean ? ` Hati-hati di rentang usia ${critAgesClean}.` : ''} Jadikan pengingat kehati-hatian—bukan ketakutan.` },
      ];

  const dateDisplay = isCouple
    ? `${formatIndonesianDate(bundle.birthCal.gregorian.isoDate)} & ${formatIndonesianDate(bundle.partnerCal.gregorian.isoDate)}`
    : formatIndonesianDate((bundle.intent === 'hari-baik' ? bundle.targetCal : bundle.birthCal).gregorian.isoDate);

  const compassSvg = renderPlainDirectionCompassSvg({
    goodDir: goodStartDir,
    workDir: startWorkDir,
    avoidDir,
    luckyDay: luckyDayClean,
    isEn,
  });
  const rhythmSvg = renderPlainRhythmChartSvg(bp.palSrigati96 || [], { peakRow, lowRow, isEn });

  return {
    lang,
    isEn,
    subjectTitle,
    dateDisplay,
    tierLabel: tierMeta[isEn ? 'en' : 'id'],
    score: ev.score,
    cardSerial: bundle.cardSerial || 'AN-RINGAN-0001',
    editionTitle: isEn ? 'LIGHT-READING SUMMARY OF 4 CLASSICAL BOOKS' : 'RINGKASAN BAHASA RINGAN — 4 KITAB KLASIK',
    editionSubtitle: isEn
      ? 'Family, health, cautions, work & directions in clear everyday English'
      : 'Intisari 4 kitab: pasangan, anak, kesehatan, ancaman, usaha & arah',
    books: [bookA, bookB, bookC, bookD],
    keyTakeaways,
    visuals: { compassSvg, rhythmSvg },
    wiridTitle: doaGuide.wiridTitle,
    wiridItems: doaGuide.wiridItems || [],
    sanadInfo: LENTERA_SANAD_INFO[isEn ? 'en' : 'id'],
  };
}

// =========================================================================
// ON-SCREEN COLLAPSIBLE ANIMATED "EDISI BAHASA RINGAN" ACCORDION + VISUALS
// Collapsed by default on web so main deck stays uncluttered; glides open smoothly on click!
// =========================================================================
export function renderPlainSummaryWebHtml(bundle, { lang = 'id', open = false } = {}) {
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;
  return `
    <section id="plain-summary-accordion" class="plain-summary-accordion ${open ? 'is-open' : ''}" aria-label="${esc(s.editionTitle)}">
      <div class="ps-acc-bar">
        <button id="btn-toggle-plain-summary" type="button" class="ps-acc-trigger" aria-expanded="${open ? 'true' : 'false'}">
          <span class="ps-acc-spark" aria-hidden="true">✦</span>
          <span class="ps-acc-copy">
            <span class="ps-kicker">${esc(isEn ? 'LIGHT-READING EDITION • CLICK TO EXPAND' : 'EDISI BAHASA RINGAN • KLIK UNTUK BUKA')}</span>
            <strong class="ps-acc-title">${esc(s.editionTitle)}</strong>
            <span class="ps-acc-sub">${esc(s.editionSubtitle)}</span>
          </span>
          <span class="ps-acc-chevron" aria-hidden="true">
            <span class="ps-acc-state-lbl">${open ? (isEn ? 'Hide' : 'Tutup') : (isEn ? 'Open' : 'Buka')}</span>
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7.5 10 12.5 15 7.5"/></svg>
          </span>
        </button>
        <div class="ps-head-actions">
          <button id="btn-plain-pdf-inline" type="button" class="btn-plain-export is-pdf">
            <span>${isEn ? 'Print Light PDF' : 'Cetak PDF Ringan'}</span>
          </button>
          <button id="btn-plain-png-inline" type="button" class="btn-plain-export is-png">
            <span>${isEn ? 'Save Light PNG' : 'Simpan PNG Ringan'}</span>
          </button>
        </div>
      </div>

      <div class="ps-acc-collapse">
        <div class="ps-acc-body">
          <!-- Layperson-Friendly Visual Guides (Simple Direction Compass + 6-Year Provision Rhythm) -->
          <div class="ps-visuals-grid">
            <div class="ps-visual-card">${s.visuals.compassSvg}</div>
            <div class="ps-visual-card">${s.visuals.rhythmSvg}</div>
          </div>

          <!-- 6 Crucial Life-Area Cards (Watak, Pasangan & Anak, Rezeki, Arah, Kesehatan, Ancaman/Pantangan) -->
          <div class="ps-takeaways-grid">
            ${s.keyTakeaways
              .map(
                (tk) => `<div class="ps-takeaway-card ps-tone-${esc(tk.tone || 'teal')}">
                  <div class="ps-tk-label">${esc(tk.k)}</div>
                  <p class="ps-tk-text">${esc(tk.v)}</p>
                </div>`
              )
              .join('')}
          </div>

          <!-- 4 Strictly Isolated Light-Language Book Cards -->
          <div class="ps-books-grid">
            ${s.books
              .map(
                (bk) => `<article class="ps-book-card" style="--ps-bk-accent:${bk.accent}">
                  <div class="ps-bk-kicker">${esc(bk.bookLabel)}</div>
                  <h4 class="ps-bk-headline">${esc(bk.headline)}</h4>
                  <ul class="ps-bk-list">
                    ${bk.points.map((pt) => `<li class="${pt.warn ? 'is-ps-warn' : ''}"><strong>${esc(pt.label)}:</strong> ${esc(pt.text)}</li>`).join('')}
                  </ul>
                </article>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

// =========================================================================
// DEDICATED WARM EMERALD-SAGE & IVORY PARCHMENT PDF ("PDF BAHASA RINGAN")
// =========================================================================
export function buildPlainSummaryPdfHtml(bundle, { lang = 'id' } = {}) {
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;
  const barcodeSvg = renderPortableBarcodeSvg(s.cardSerial, {
    darkSurface: false,
    compact: true,
    editionText: isEn ? 'LIGHT ED.' : 'BAHASA RINGAN',
  });
  const printedDate = new Date().toLocaleDateString(isEn ? 'en-US' : 'id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return `<!DOCTYPE html>
<html lang="${isEn ? 'en' : 'id'}">
<head>
  <meta charset="UTF-8" />
  <title>${esc(s.subjectTitle)} — ${esc(s.editionTitle)}</title>
  <style>
    @page { size: A4 portrait; margin: 10mm 11mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
      background: #faf8f3;
      color: #1c2b26;
      font-size: 9.4pt;
      line-height: 1.54;
    }
    .hero-banner {
      background: linear-gradient(125deg, #0b3b32 0%, #125849 58%, #1d6f5b 100%);
      color: #f8faf8;
      border-radius: 15px;
      padding: 14px 18px;
      border: 1.5px solid #c9a45c;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
    }
    .hb-kicker {
      font-size: 7.4pt;
      font-weight: 800;
      letter-spacing: 0.13em;
      color: #f3d799;
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .hb-name {
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 17.5pt;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.16;
    }
    .hb-sub { margin: 4px 0 0; font-size: 8.3pt; color: #d7efe6; }
    .hb-pill {
      flex-shrink: 0;
      text-align: center;
      background: rgba(255, 255, 255, 0.12);
      border: 1.2px solid #f3d799;
      border-radius: 12px;
      padding: 7px 12px;
    }
    .hb-score { font-size: 15.5pt; font-weight: 800; color: #f3d799; line-height: 1.1; }
    .hb-tier { font-size: 7.4pt; font-weight: 700; color: #ffffff; margin-top: 2px; }

    .visuals-row {
      display: grid;
      grid-template-columns: 0.85fr 1.15fr;
      gap: 9px;
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .vis-slot svg { width: 100%; height: auto; display: block; border-radius: 11px; }

    .takeaways {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px;
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .tk-box {
      background: #ffffff;
      border: 1.1px solid #cce3d8;
      border-left: 4px solid #0f766e;
      border-radius: 10px;
      padding: 8px 11px;
    }
    .tk-box.tk-rose { border-left-color: #db2777; background: #fff9fb; }
    .tk-box.tk-amber { border-left-color: #c98a2c; }
    .tk-box.tk-blue { border-left-color: #2563eb; }
    .tk-box.tk-coral { border-left-color: #ea580c; background: #fffaf5; }
    .tk-box.tk-red { border-left-color: #dc2626; background: #fef6f6; }
    .tk-k {
      font-size: 7.4pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #0f5f53;
      margin-bottom: 2px;
    }
    .tk-box.tk-rose .tk-k { color: #be185d; }
    .tk-box.tk-amber .tk-k { color: #9a6516; }
    .tk-box.tk-blue .tk-k { color: #1d4ed8; }
    .tk-box.tk-coral .tk-k { color: #c2410c; }
    .tk-box.tk-red .tk-k { color: #b91c1c; }
    .tk-v { margin: 0; font-size: 8.5pt; color: #243831; text-align: justify; }

    .book-card {
      background: #ffffff;
      border: 1.1px solid #d4e4dc;
      border-top: 3.5px solid var(--bk-accent, #0f766e);
      border-radius: 12px;
      padding: 10px 13px;
      margin-bottom: 9px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .bk-kicker {
      font-size: 7.3pt;
      font-weight: 800;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--bk-accent, #0f766e);
      margin-bottom: 2px;
    }
    .bk-title {
      margin: 0 0 6px;
      font-family: Georgia, serif;
      font-size: 11pt;
      font-weight: 700;
      color: #132a23;
    }
    .bk-list { margin: 0; padding: 0; list-style: none; }
    .bk-list li {
      position: relative;
      padding: 2.5px 6px 2.5px 17px;
      margin-bottom: 4px;
      text-align: justify;
      color: #263b34;
    }
    .bk-list li::before {
      content: '•';
      position: absolute;
      left: 5px;
      top: 2px;
      color: var(--bk-accent, #0f766e);
      font-weight: 800;
    }
    .bk-list li.is-warn {
      color: #7f1d1d;
      background: #fef2f2;
      border: 0.8px solid #fecaca;
      border-radius: 6px;
      padding: 4.5px 8px 4.5px 18px;
    }
    .bk-list li.is-warn::before {
      left: 6px;
      top: 4px;
      color: #dc2626;
    }
    .bk-list li:last-child { margin-bottom: 0; }

    .doa-wrap {
      background: #f2f8f5;
      border: 1.2px solid #b9dacb;
      border-radius: 12px;
      padding: 10px 13px;
      margin-top: 9px;
      margin-bottom: 9px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .doa-head { font-family: Georgia, serif; font-size: 10.4pt; font-weight: 700; color: #0d4a3e; margin: 0 0 7px; }
    .doa-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .doa-item { background: #ffffff; border: 1px solid #d4e4dc; border-radius: 9px; padding: 7px 9px; page-break-inside: avoid; break-inside: avoid; }
    .doa-lbl { font-size: 8pt; font-weight: 700; color: #0f5f53; margin-bottom: 3px; }
    .doa-ar { font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 11.8pt; line-height: 1.85; text-align: right; color: #0f2922; margin: 3px 0; }
    .doa-tr { font-size: 7.8pt; color: #364d45; margin-top: 3px; text-align: justify; }

    .foot-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      border-top: 1.2px solid #cbe0d5;
      padding-top: 7px;
      margin-top: 7px;
      font-size: 7.6pt;
      color: #4b635a;
    }
    .foot-bar svg { width: 130px; height: auto; display: block; }
  </style>
</head>
<body>
  <header class="hero-banner">
    <div>
      <div class="hb-kicker">✦ ASTRA NASKAH • ${esc(s.editionTitle)}</div>
      <h1 class="hb-name">${esc(s.subjectTitle)}</h1>
      <p class="hb-sub">${esc(s.dateDisplay)} • ${esc(s.editionSubtitle)}</p>
    </div>
    <div class="hb-pill">
      <div class="hb-score">${s.score}%</div>
      <div class="hb-tier">${esc(s.tierLabel)}</div>
    </div>
  </header>

  <section class="visuals-row">
    <div class="vis-slot">${s.visuals.compassSvg}</div>
    <div class="vis-slot">${s.visuals.rhythmSvg}</div>
  </section>

  <section class="takeaways">
    ${s.keyTakeaways
      .map(
        (tk) => `<div class="tk-box tk-${esc(tk.tone || 'teal')}">
          <div class="tk-k">${esc(tk.k)}</div>
          <p class="tk-v">${esc(tk.v)}</p>
        </div>`
      )
      .join('')}
  </section>

  ${s.books
    .map(
      (bk) => `<section class="book-card" style="--bk-accent:${bk.accent}">
        <div class="bk-kicker">${esc(bk.bookLabel)}</div>
        <h2 class="bk-title">${esc(bk.headline)}</h2>
        <ul class="bk-list">
          ${bk.points.map((pt) => `<li class="${pt.warn ? 'is-warn' : ''}"><strong>${esc(pt.label)}:</strong> ${esc(pt.text)}</li>`).join('')}
        </ul>
      </section>`
    )
    .join('')}

  <section class="doa-wrap">
    <h3 class="doa-head">✦ ${esc(s.wiridTitle)}</h3>
    <div class="doa-grid">
      ${s.wiridItems
        .slice(0, 4)
        .map(
          (w) => `<div class="doa-item">
            <div class="doa-lbl">${esc(w.label)}</div>
            <div class="doa-ar" dir="rtl">${esc(w.arab).replace(/\n/g, '<br/>')}</div>
            ${w.translation ? `<div class="doa-tr"><strong>${isEn ? 'Meaning' : 'Artinya'}:</strong> “${esc(w.translation)}”</div>` : ''}
          </div>`
        )
        .join('')}
    </div>
  </section>

  <footer class="foot-bar">
    <div>
      <strong>ASTRA NASKAH</strong> — ${esc(isEn ? 'Light-Reading 4-Book Edition (Complete Insights, Zero Jargon)' : 'Edisi Bahasa Ringan 4 Kitab (Inti Krusial Lengkap, Tanpa Istilah Kuno)')}<br/>
      ${esc(isEn ? 'Destiny belongs solely to God Almighty. Printed on' : 'Segala takdir milik Allah SWT. Dicetak')} ${esc(printedDate)} • mundandr.github.io/astra-naskah
    </div>
    <div>${barcodeSvg}</div>
  </footer>
</body>
</html>`;
}

export function triggerPlainSummaryPdfPrint(bundle, { lang = 'id' } = {}) {
  if (!bundle) return false;
  const oldFrame = document.getElementById('astra-print-plain-iframe');
  if (oldFrame) oldFrame.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'astra-print-plain-iframe';
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden;';
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(buildPlainSummaryPdfHtml(bundle, { lang }));
  doc.close();

  setTimeout(() => {
    try {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
    } catch {
      window.print();
    }
    setTimeout(() => {
      if (iframe.parentNode) iframe.remove();
    }, 3500);
  }, 450);
  return true;
}

// =========================================================================
// DEDICATED WARM EMERALD-IVORY POSTER PNG ("PNG BAHASA RINGAN" + VISUALS!)
// =========================================================================
function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function wrapCanvasLines(ctx, text, maxW, maxLines = 12) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const lines = [];
  let cur = words[0];
  for (let i = 1; i < words.length; i++) {
    const test = `${cur} ${words[i]}`;
    if (ctx.measureText(test).width <= maxW) {
      cur = test;
    } else {
      lines.push(cur);
      cur = words[i];
      if (lines.length >= maxLines - 1) break;
    }
  }
  lines.push(cur);
  return lines;
}

function svgToImage(svgText) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
  });
}

export async function exportPlainSummaryPng(bundle, { lang = 'id' } = {}) {
  if (!bundle) return { ok: false };
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;

  const [compassImg, rhythmImg] = await Promise.all([
    svgToImage(s.visuals.compassSvg),
    svgToImage(s.visuals.rhythmSvg),
  ]);

  const W = 1240;
  const PAD = 42;
  const INNER_W = W - PAD * 2;
  const COL_GAP = 16;
  const HALF_W = (INNER_W - COL_GAP) / 2;

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');

  // 1. Measure 6 Key Takeaway Cards (3 rows × 2 cols)
  const measuredTakeaways = s.keyTakeaways.map((tk) => {
    mCtx.font = '400 14.8px "Segoe UI", Arial, sans-serif';
    const lines = wrapCanvasLines(mCtx, tk.v, HALF_W - 42, 7);
    const h = 44 + lines.length * 21.5 + 16;
    return { ...tk, lines, h };
  });
  const tkRows = [];
  for (let i = 0; i < measuredTakeaways.length; i += 2) {
    const left = measuredTakeaways[i];
    const right = measuredTakeaways[i + 1];
    tkRows.push({ left, right, rowH: Math.max(left?.h || 90, right?.h || 90) });
  }

  // 2. Measure 4 Strictly Isolated Book Cards (Symmetric vertical padding on red highlight boxes!)
  const measuredBooks = s.books.map((bk) => {
    const pts = bk.points.map((pt) => {
      mCtx.font = '400 15px "Segoe UI", Arial, sans-serif';
      const lines = wrapCanvasLines(mCtx, `${pt.label}: ${pt.text}`, INNER_W - 72, 7);
      const textSpanH = (lines.length - 1) * 22 + 28;
      return { ...pt, lines, boxH: textSpanH, h: textSpanH + (pt.warn ? 8 : 2) };
    });
    const totalH = 72 + pts.reduce((a, p) => a + p.h, 0) + 16;
    return { ...bk, pts, totalH };
  });

  const HEADER_H = 152;
  const VISUALS_H = 224;
  const TAKEAWAYS_H = tkRows.reduce((a, r) => a + r.rowH + 14, 0);
  const BOOKS_H = measuredBooks.reduce((a, b) => a + b.totalH + 16, 0);
  const FOOTER_H = 92;
  const H = PAD + HEADER_H + 20 + VISUALS_H + 20 + TAKEAWAYS_H + 14 + BOOKS_H + 12 + FOOTER_H + PAD;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = Math.ceil(H);
  const ctx = canvas.getContext('2d');

  // Warm Botanical Ivory-Sage Canvas Backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#faf7f0');
  bgGrad.addColorStop(0.5, '#f2f8f5');
  bgGrad.addColorStop(1, '#f7f4ec');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#b9d6c8';
  ctx.lineWidth = 2;
  drawRoundRect(ctx, 18, 18, W - 36, H - 36, 24);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.45)';
  ctx.lineWidth = 1;
  drawRoundRect(ctx, 26, 26, W - 52, H - 52, 20);
  ctx.stroke();

  // ── HEADER BANNER ──
  let y = PAD;
  const heroGrad = ctx.createLinearGradient(PAD, y, PAD + INNER_W, y + HEADER_H);
  heroGrad.addColorStop(0, '#0a3a31');
  heroGrad.addColorStop(0.58, '#125a4b');
  heroGrad.addColorStop(1, '#1d715d');
  drawRoundRect(ctx, PAD, y, INNER_W, HEADER_H, 20);
  ctx.fillStyle = heroGrad;
  ctx.fill();
  ctx.strokeStyle = '#d8b467';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#f5da9a';
  ctx.font = '800 12.8px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`✦  ASTRA NASKAH  •  ${s.editionTitle}`, PAD + 26, y + 34);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 33px Georgia, "Times New Roman", serif';
  ctx.fillText(s.subjectTitle.slice(0, 42), PAD + 26, y + 80);

  ctx.fillStyle = '#d7efe6';
  ctx.font = '500 14.5px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${s.dateDisplay}  ✦  ${s.editionSubtitle}`, PAD + 26, y + 114);

  const pillW = 212;
  const pillX = PAD + INNER_W - pillW - 22;
  drawRoundRect(ctx, pillX, y + 28, pillW, 94, 16);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fill();
  ctx.strokeStyle = '#f5da9a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5da9a';
  ctx.font = '800 31px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${s.score}%`, pillX + pillW / 2, y + 72);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 12px "Segoe UI", Arial, sans-serif';
  ctx.fillText(s.tierLabel.slice(0, 26), pillX + pillW / 2, y + 99);
  ctx.textAlign = 'left';

  y += HEADER_H + 20;

  // ── 2 LAYPERSON-FRIENDLY VISUAL DIAGRAMS (COMPASS + 6-YEAR RHYTHM) ──
  const compW = Math.round(INNER_W * 0.42);
  const rhytW = INNER_W - compW - COL_GAP;
  if (compassImg) ctx.drawImage(compassImg, PAD, y, compW, VISUALS_H);
  if (rhythmImg) ctx.drawImage(rhythmImg, PAD + compW + COL_GAP, y, rhytW, VISUALS_H);
  y += VISUALS_H + 20;

  // ── 6 CRUCIAL LIFE-AREA CARDS (3 ROWS × 2 COLS) ──
  const tonePalette = {
    teal:  { bar: '#0f766e', bg: '#ffffff', bd: '#cde2d8' },
    rose:  { bar: '#db2777', bg: '#fff9fb', bd: '#f5cde0' },
    amber: { bar: '#c98a2c', bg: '#ffffff', bd: '#ead8b1' },
    blue:  { bar: '#2563eb', bg: '#ffffff', bd: '#c9daf8' },
    coral: { bar: '#ea580c', bg: '#fffaf5', bd: '#f6d2b8' },
    red:   { bar: '#dc2626', bg: '#fef6f6', bd: '#f5c7c7' },
  };
  const drawTkCard = (tk, cx, cy, ch) => {
    if (!tk) return;
    const pal = tonePalette[tk.tone] || tonePalette.teal;
    drawRoundRect(ctx, cx, cy, HALF_W, ch, 14);
    ctx.fillStyle = pal.bg;
    ctx.fill();
    ctx.strokeStyle = pal.bd;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawRoundRect(ctx, cx, cy + 10, 5.5, ch - 20, 3);
    ctx.fillStyle = pal.bar;
    ctx.fill();

    ctx.fillStyle = pal.bar;
    ctx.font = '800 12.6px "Segoe UI", Arial, sans-serif';
    ctx.fillText(tk.k.toUpperCase(), cx + 20, cy + 28);

    ctx.fillStyle = '#20362f';
    ctx.font = '400 14.8px "Segoe UI", Arial, sans-serif';
    let ly = cy + 50;
    for (const line of tk.lines) {
      ctx.fillText(line, cx + 20, ly);
      ly += 21.5;
    }
  };
  for (const row of tkRows) {
    drawTkCard(row.left, PAD, y, row.rowH);
    drawTkCard(row.right, PAD + HALF_W + COL_GAP, y, row.rowH);
    y += row.rowH + 14;
  }
  y += 10;

  // ── 4 STRICTLY ISOLATED LIGHT-LANGUAGE BOOK CARDS ──
  for (const bk of measuredBooks) {
    drawRoundRect(ctx, PAD, y, INNER_W, bk.totalH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#cfe1d8';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawRoundRect(ctx, PAD, y, INNER_W, 6, 4);
    ctx.fillStyle = bk.accent;
    ctx.fill();

    ctx.fillStyle = bk.accent;
    ctx.font = '800 12.2px "Segoe UI", Arial, sans-serif';
    ctx.fillText(bk.bookLabel, PAD + 22, y + 30);

    ctx.fillStyle = '#112922';
    ctx.font = '700 19.5px Georgia, "Times New Roman", serif';
    ctx.fillText(bk.headline, PAD + 22, y + 55);

    let py = y + 81;
    for (const pt of bk.pts) {
      if (pt.warn) {
        // Mathematically centered red warning pill: top gap = 6px, bottom gap = 6px!
        drawRoundRect(ctx, PAD + 18, py - 17, INNER_W - 36, pt.boxH, 8);
        ctx.fillStyle = '#fef2f2';
        ctx.fill();
        ctx.strokeStyle = '#fecaca';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.fillStyle = pt.warn ? '#dc2626' : bk.accent;
      ctx.beginPath();
      ctx.arc(PAD + 30, py - 5, 3.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pt.warn ? '#7f1d1d' : '#243a33';
      ctx.font = '400 15px "Segoe UI", Arial, sans-serif';
      let lineY = py;
      for (let i = 0; i < pt.lines.length; i++) {
        ctx.fillText(pt.lines[i], PAD + 44, lineY);
        lineY += 22;
      }
      py += pt.h;
    }
    y += bk.totalH + 16;
  }

  // ── FOOTER + PORTABLE BARCODE ──
  const barcodeSvg = renderPortableBarcodeSvg(s.cardSerial, {
    darkSurface: false,
    compact: true,
    editionText: isEn ? 'LIGHT ED.' : 'BAHASA RINGAN',
  });
  const barcodeImg = await svgToImage(barcodeSvg);

  ctx.strokeStyle = '#c5dccf';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(PAD, y + 10);
  ctx.lineTo(PAD + INNER_W, y + 10);
  ctx.stroke();

  ctx.fillStyle = '#133a30';
  ctx.font = '700 14px "Segoe UI", Arial, sans-serif';
  ctx.fillText(
    isEn
      ? 'ASTRA NASKAH — Light-Reading 4-Book Edition (Complete Crucial Insights, Zero Jargon)'
      : 'ASTRA NASKAH — Edisi Bahasa Ringan 4 Kitab (Inti Krusial Lengkap, Tanpa Istilah Kuno)',
    PAD,
    y + 40
  );
  ctx.fillStyle = '#4c655c';
  ctx.font = '500 13px "Segoe UI", Arial, sans-serif';
  ctx.fillText(
    isEn
      ? 'All destiny belongs solely to God Almighty — mundandr.github.io/astra-naskah'
      : 'Segala takdir, rezeki & keselamatan mutlak milik Allah SWT — mundandr.github.io/astra-naskah',
    PAD,
    y + 64
  );
  if (barcodeImg) {
    ctx.drawImage(barcodeImg, W - PAD - 186, y + 22, 180, 46);
  }

  const safeName = String(bundle.displayName || 'Astra').replace(/[^a-zA-Z0-9_-]+/g, '-');
  const fileName = `Astra-Naskah-${safeName}-${isEn ? 'Light-Reading' : 'Bahasa-Ringan'}.png`;

  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob || !blob.size) return resolve({ ok: false, fileName });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      resolve({ ok: true, fileName, size: blob.size, width: W, height: Math.ceil(H) });
    }, 'image/png');
  });
}
