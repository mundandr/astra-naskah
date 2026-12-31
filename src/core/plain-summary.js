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

  const dirPairRaw = goodDir && workDir && goodDir.toLowerCase() !== workDir.toLowerCase() ? `${goodDir} / ${workDir}` : (goodDir || workDir || '-');
  const fitSvgSize = (str, base = 10.2, maxChars = 20) => {
    const len = String(str || '').length;
    if (len <= maxChars) return base;
    return Math.max(7.6, +(base * (maxChars / len)).toFixed(1));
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

    <!-- Right Plain Legend Column (Auto-sized — zero mid-word slicing!) -->
    <text x="198" y="34" fill="#0d4a3e" font-family="Georgia, serif" font-size="12.5" font-weight="700">${isEn ? 'Everyday Direction Map' : 'Peta Arah Langkah'}</text>
    <circle cx="204" cy="58" r="5" fill="#10b981"/>
    <text x="216" y="55" fill="#065f46" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800">${isEn ? 'BEST STARTING SIDE' : 'ARAH TERBAIK MULAI'}</text>
    <text x="216" y="69" fill="#233b33" font-family="Segoe UI, Arial, sans-serif" font-size="${fitSvgSize(dirPairRaw, 10.2, 21)}" font-weight="600">${esc(dirPairRaw)}</text>

    <circle cx="204" cy="96" r="5" fill="#ef4444"/>
    <text x="216" y="93" fill="#b91c1c" font-family="Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="800">${isEn ? 'AVOID FACING DIRECTLY' : 'HINDARI MENGHADAP'}</text>
    <text x="216" y="107" fill="#233b33" font-family="Segoe UI, Arial, sans-serif" font-size="${fitSvgSize(avoidDir, 10.2, 21)}" font-weight="600">${esc(avoidDir)}</text>

    <rect x="198" y="124" width="146" height="34" rx="8" fill="#fef9eb" stroke="#e5c574" stroke-width="1"/>
    <text x="208" y="138" fill="#9a6516" font-family="Segoe UI, Arial, sans-serif" font-size="8.2" font-weight="800">${isEn ? 'BEST DAY TO START' : 'HARI PALING MENDUKUNG'}</text>
    <text x="208" y="151" fill="#1c2b26" font-family="Segoe UI, Arial, sans-serif" font-size="${fitSvgSize(luckyDay, 10.2, 21)}" font-weight="700">${esc(luckyDay)}</text>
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

  const intent = bundle.intent || 'profil';
  const isCouple = intent === 'jodoh' && Boolean(bundle.kitabC.marriageSuite);
  const subjectTitle = isCouple ? `${bundle.displayName} & ${bundle.partnerDisplay}` : bundle.displayName;
  const tierMeta = TIER_PLAIN[ev.level] || TIER_PLAIN[3];

  // Explicit Groom vs Bride role labels for Cek Jodoh (NEVER mixed!)
  const userIsMale = !isFemale;
  const userRoleId = userIsMale ? `Mempelai Pria (${bundle.displayName})` : `Mempelai Wanita (${bundle.displayName})`;
  const partnerRoleId = userIsMale ? `Mempelai Wanita (${bundle.partnerDisplay})` : `Mempelai Pria (${bundle.partnerDisplay})`;
  const userRoleEn = userIsMale ? `Groom (${bundle.displayName})` : `Bride (${bundle.displayName})`;
  const partnerRoleEn = userIsMale ? `Bride (${bundle.partnerDisplay})` : `Groom (${bundle.partnerDisplay})`;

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

  const doaGuide = buildCompanionNarrativeAndWirid(bundle, { lang });
  const dateDisplay = isCouple
    ? `${formatIndonesianDate(bundle.birthCal.gregorian.isoDate)} & ${formatIndonesianDate(bundle.partnerCal.gregorian.isoDate)}`
    : formatIndonesianDate((intent === 'hari-baik' ? bundle.targetCal : bundle.birthCal).gregorian.isoDate);

  const compassSvg = renderPlainDirectionCompassSvg({
    goodDir: goodStartDir,
    workDir: startWorkDir,
    avoidDir,
    luckyDay: luckyDayClean,
    isEn,
  });
  const rhythmSvg = renderPlainRhythmChartSvg(bp.palSrigati96 || [], { peakRow, lowRow, isEn });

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
    bookLabel: isEn ? 'BOOK 4 ✦ AL-BĪRŪNĪ LUNAR CALENDAR (MOON GUIDANCE)' : 'KITAB 4 ✦ AL-BĪRŪNĪ (PANDUAN POSISI BULAN)',
    headline: mzStatusPlain,
    points: mz
      ? (isEn
          ? [
              { label: 'Core Guidance', text: stripArchaicJargon(mz.sidereal.guidanceEn, true, gender), warn: mzRating === 'nahs' },
              { label: 'Natural Rhythm', text: `Moon illumination was ${mz.pos.illuminationPct}% (${mz.pos.phaseEn}), symbolizing ${stripArchaicJargon(mz.sidereal.meaningEn, true, gender).toLowerCase()}.` },
            ]
          : [
              { label: 'Arahan Praktis', text: stripArchaicJargon(mz.sidereal.guidanceId, false, gender), warn: mzRating === 'nahs' },
              { label: 'Gambaran Suasana Bulan', text: `Cahaya Bulan ${mz.pos.illuminationPct}% (${mz.pos.phaseId}), menggambarkan watak ${stripArchaicJargon(mz.sidereal.meaningId, false, gender).toLowerCase()}.` },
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

  const tidyCopy = (s) => String(s || '').replace(/\.{2,}/g, '.').replace(/\s{2,}/g, ' ').trim();
  const makePayload = ({ books, keyTakeaways, editionTitle, editionSubtitle, visuals }) => ({
    lang,
    isEn,
    intent,
    subjectTitle,
    dateDisplay,
    tierLabel: tierMeta[isEn ? 'en' : 'id'],
    score: ev.score,
    cardSerial: bundle.cardSerial || 'AN-RINGAN-0001',
    editionTitle,
    editionSubtitle,
    books: (books || []).map((bk) => ({
      ...bk,
      points: (bk.points || []).map((pt) => ({ ...pt, text: tidyCopy(pt.text) })),
    })),
    keyTakeaways: (keyTakeaways || []).map((tk) => ({ ...tk, v: tidyCopy(tk.v) })),
    visuals,
    wiridTitle: doaGuide.wiridTitle,
    wiridItems: doaGuide.wiridItems || [],
    sanadInfo: LENTERA_SANAD_INFO[isEn ? 'en' : 'id'],
  });

  // =========================================================================
  // TOPIC-FOCUSED MODES (Non-Watak & Non-Pasangan Stay Strictly Focused!)
  // =========================================================================
  if (intent === 'rezeki') {
    const jobClean = stripArchaicJargon(bp.wiji92?.job || '', isEn, gender);
    const rezekiBooks = [
      hasMom
        ? {
            id: 'kitabA',
            accent: '#0f766e',
            softBg: '#ecfdf5',
            bookLabel: isEn ? 'BOOK 1 ✦ BINTANG DUA BELAS (PROVISION & BUSINESS CAUTION)' : 'KITAB 1 ✦ BINTANG DUA BELAS (POLA REZEKI & KEHATI-HATIAN USAHA)',
            headline: isEn ? `Favorable Work Day: ${luckyDayClean}` : `Hari Terbaik Usaha: ${luckyDayClean}`,
            points: isEn
              ? [
                  { label: 'Wealth Flow', text: 'Steady growth comes from honest craftsmanship, clear contracts, and trustworthy partnerships.' },
                  { label: 'Best Day & Direction', text: `Favorable day: ${luckyDayClean}${hasBadDay ? ` (avoid rushing deals on ${badDayRaw})` : ''}. Supportive direction: ${cleanDirection(sec.directions, true)}.` },
                  { label: 'Financial Caution', text: 'Stay alert against hasty promises, envy from rivals, or lending without written clarity.', warn: true },
                ]
              : [
                  { label: 'Pola Rezeki & Harta', text: wealthCleanId || 'Rezeki tumbuh stabil melalui ketekunan dan amanah; hindari janji keuntungan cepat yang belum jelas.' },
                  { label: 'Hari & Arah Mendukung Usaha', text: `Hari terbaik: ${luckyDayClean}${hasBadDay ? ` (hindari kesepakatan tergesa di hari ${badDayRaw})` : ''}. Arah usaha mendukung: ${cleanDirection(sec.directions, false)}.` },
                  { label: 'Waspada Rekan & Harta', text: enemiesCleanId || 'Waspadai sifat iri rekan atau janji manis yang belum teruji amanahnya dalam urusan harta.', warn: true },
                ],
          }
        : {
            id: 'kitabA',
            accent: '#0f766e',
            softBg: '#ecfdf5',
            bookLabel: isEn ? 'BOOK 1 ✦ BINTANG DUA BELAS (REZEKI)' : 'KITAB 1 ✦ BINTANG DUA BELAS (REZEKI)',
            headline: isEn ? 'Mother’s Name Needed for Book 1 Wealth Section' : 'Memerlukan Nama Ibu untuk Rincian Rezeki Kitab 1',
            points: [{ label: isEn ? 'Honest Note' : 'Catatan Kejujuran', text: isEn ? 'Add mother’s name to unlock Book 1’s wealth chapter.' : 'Isi nama ibu kandung bila ingin membuka rincian pola rezeki dari Kitab 1.' }],
          },
      {
        id: 'kitabB',
        accent: '#047857',
        softBg: '#f0fdf4',
        bookLabel: isEn ? 'BOOK 2 ✦ TAJUL MULUK (EFFORT MOMENTUM & WORK DIRECTION)' : 'KITAB 2 ✦ TAJUL MULUK (DAYA USAHA & ARAH KERJA)',
        headline: isEn ? `Start Business Steps from ${goodStartDir}` : `Awali Langkah Usaha dari Arah ${goodStartDir}`,
        points: isEn
          ? [
              ...(hasMom ? [{ label: 'Business Vitality', text: tmLauh?.isHayat ? 'Resilient capacity to recover and open fresh income doors.' : 'Reminder to avoid speculative risks and build steady reserves.' }] : []),
              { label: 'Starting Direction', text: `Begin new ventures or journeys from the ${goodStartDir} (toward ${startWorkDir}) and avoid initiating directly facing ${avoidDir}.` },
            ]
          : [
              ...(hasMom ? [{ label: 'Ketahanan Ikhtiar', text: tmLauh?.isHayat ? 'Daya tahan usaha cenderung kuat dan mudah menemukan jalan keluar lewat ikhtiar halal.' : 'Pengingat untuk menahan risiko besar, menjaga cadangan dana, dan memantapkan perencanaan.' }] : []),
              { label: 'Arah Memulai Usaha', text: `Awali langkah usaha atau perjalanan niaga dari arah ${goodStartDir} (menuju ${startWorkDir}) dan hindari memulai langsung menghadap ke arah ${avoidDir}.` },
            ],
      },
      {
        id: 'kitabC',
        accent: '#b45309',
        softBg: '#fffbeb',
        bookLabel: isEn ? 'BOOK 3 ✦ BETALJEMUR ADAMMAKNA (CAREER FIT & 6-YEAR RHYTHM)' : 'KITAB 3 ✦ BETALJEMUR ADAMMAKNA (BIDANG USAHA & RITME 6-TAHUNAN)',
        headline: isEn
          ? `Peak Expansion Window: Age ${peakRow?.ageStart || 12}–${peakRow?.ageEnd || 18}`
          : `Bidang Usaha Cocok & Puncak Rezeki (Usia ${peakRow?.ageStart || 12}–${peakRow?.ageEnd || 18} Thn)`,
        points: isEn
          ? [
              { label: 'Best Profession / Trade', text: 'Excels in trustworthy commerce, teaching, service leadership, or disciplined management.' },
              { label: '6-Year Financial Rhythm', text: peakRow && lowRow ? `Most expansive phase: ages ${peakRow.ageStart}–${peakRow.ageEnd} (score ${peakRow.score}/9); prioritize saving ahead of ages ${lowRow.ageStart}–${lowRow.ageEnd} (score ${lowRow.score}/9).` : 'Income grows steadily across 6-year chapters.' },
              { label: 'Charity & Restraint', text: 'Pair consistent hard work with sincere charity and disciplined budgeting.' },
            ]
          : [
              { label: 'Bidang Usaha & Profesi Cocok', text: jobClean || 'Cocok pada perdagangan amanah, pendidikan, pelayanan, atau pengelolaan usaha mandiri.' },
              { label: 'Ritme Rezeki 6-Tahunan', text: peakRow && lowRow ? `Masa paling lapang untuk berkembang: usia ${peakRow.ageStart}–${peakRow.ageEnd} tahun (nilai ${peakRow.score}/9). Perkuat tabungan dan kendalikan belanja menjelang usia ${lowRow.ageStart}–${lowRow.ageEnd} tahun (nilai ${lowRow.score}/9).` : 'Ritme rezeki stabil sepanjang fase kehidupan.' },
              { label: 'Pola Rezeki & Sedekah', text: extractPlainSentence(bp.pancasuda104?.text || 'Jaga amanah, hindari boros, dan rutinkan sedekah ikhlas.', 220, false, gender) },
            ],
      },
      bookD,
    ];
    const rezekiTakeaways = isEn
      ? [
          { k: 'Best Work & Calling', tone: 'teal', v: 'Thrives in trustworthy trade, mentoring, service, or steady management where consistency builds lasting reputation.' },
          { k: 'Peak & Saving Ages (6-Yr)', tone: 'amber', v: peakRow && lowRow ? `Best expansion: ages ${peakRow.ageStart}–${peakRow.ageEnd} (score ${peakRow.score}/9). Build savings ahead of ages ${lowRow.ageStart}–${lowRow.ageEnd} (score ${lowRow.score}/9).` : 'Plan savings steadily across each 6-year cycle.' },
          { k: 'Best Day & Work Direction', tone: 'blue', v: `Favorable day: ${luckyDayClean}. Start ventures from ${goodStartDir} (avoid initiating facing ${avoidDir}).` },
          { k: 'Financial Cautions', tone: 'red', v: 'Avoid impulsive debts, unclear verbal deals, or envy-driven rivalries; protect blessings with honest work and charity.' },
        ]
      : [
          { k: 'Bidang Usaha & Profesi Cocok', tone: 'teal', v: jobClean || 'Cocok pada usaha amanah, perdagangan jujur, pendidikan, atau pelayanan yang mengandalkan kepercayaan.' },
          { k: 'Masa Puncak & Fase Hemat', tone: 'amber', v: peakRow && lowRow ? `Masa paling lapang: usia ${peakRow.ageStart}–${peakRow.ageEnd} tahun (nilai ${peakRow.score}/9). Perkuat tabungan menjelang usia ${lowRow.ageStart}–${lowRow.ageEnd} tahun (nilai ${lowRow.score}/9).` : 'Atur ritme kerja dan tabungan secara disiplin.' },
          { k: 'Hari & Arah Terbaik Usaha', tone: 'blue', v: `Hari terbaik: ${luckyDayClean}. Awali langkah usaha dari arah ${goodStartDir} dan hindari memulai langsung menghadap ${avoidDir}.` },
          { k: 'Pantangan & Kewaspadaan Harta', tone: 'red', v: `${hasMom && enemiesCleanId ? enemiesCleanId : 'Hindari utang konsumtif, janji bisnis tanpa catatan jelas, dan sifat tergesa-gesa.'} Jaga berkah harta lewat sedekah ikhlas.` },
        ];
    return makePayload({
      books: rezekiBooks,
      keyTakeaways: rezekiTakeaways,
      editionTitle: isEn ? 'LIGHT-READING GUIDE — PROVISION, CAREER & DIRECTION' : 'RINGKASAN BAHASA RINGAN — REZEKI, USAHA & ARAH KERJA',
      editionSubtitle: isEn ? 'Focused strictly on career fit, 6-year income rhythm, work direction & prayers' : 'Fokus khusus bidang usaha, ritme rezeki 6-tahunan, arah langkah & doa rezeki',
      visuals: { compassSvg, rhythmSvg },
    });
  }

  if (intent === 'hari-baik') {
    const dC = bundle.kitabC.directionsArch.data;
    const dB = bundle.kitabB.dailyOmens.data;
    const nB = bundle.kitabB.nagaJekian.data;
    const hp = bundle.hajatPlanner;
    const hm = hp?.audit?.hajatMeta || { name: 'Rencana Hajat' };
    const topRec = hp?.recommendations?.[0];
    const hasNahas = Boolean(dB.isNahasCipher || dB.isNahasHukama || dB.isNahasAkbar || dB.isKenangDay);
    const goodSaahHours = (bundle.kitabA.saah?.data?.dayHours || [])
      .map((h, i) => ({ h, slot: bundle.astroTarget?.data?.localSolar?.daySlots?.[i] }))
      .filter((x) => /baik|sangat/i.test(x.h.quality))
      .slice(0, 3)
      .map((x) => (x.slot ? `${x.slot.start}–${x.slot.end}` : `Jam ke-${x.h.hour}`))
      .join(', ');
    const goodKetikaStr = (dB.ketikaSlots || [])
      .filter((k) => k.status === 'Baik')
      .map((k) => `${k.slot} (${k.key})`)
      .join(', ');
    const hbCompass = renderPlainDirectionCompassSvg({
      goodDir: cleanDirection(nB.naga.ekor, isEn),
      workDir: cleanDirection(dC.judi220.menang, isEn),
      avoidDir: cleanDirection(nB.naga.kepala, isEn),
      luckyDay: cleanDayName(bundle.targetCal.javanese.weekdayId, isEn),
      isEn,
    });
    const hbBooks = [
      {
        id: 'kitabA',
        accent: '#0f766e',
        softBg: '#ecfdf5',
        bookLabel: isEn ? 'BOOK 1 ✦ BEST LOCAL DAYTIME HOURS' : 'KITAB 1 ✦ JAM SIANG TERBAIK DI LOKASI ANDA',
        headline: isEn ? `Best Starting Windows (${bundle.city.name})` : `Jam Paling Mendukung (${bundle.city.name})`,
        points: [
          {
            label: isEn ? 'Recommended Hours' : 'Rentang Jam Terbaik',
            text: goodSaahHours
              ? (isEn ? `Local daylight windows aligned with favorable hours: ${goodSaahHours}.` : `Rentang jam siang paling mendukung di ${bundle.city.name}: ${goodSaahHours}.`)
              : (isEn ? 'Morning hours after sunrise are generally calmer and fresher.' : 'Utamakan memulai pada jam pagi yang tenang setelah matahari terbit.'),
          },
          {
            label: isEn ? 'Sunrise & Sunset' : 'Matahari Lokal',
            text: isEn
              ? `Sunrise ${bundle.astroTarget.data.localSolar.sunrise} — Sunset ${bundle.astroTarget.data.localSolar.sunset}.`
              : `Matahari terbit ${bundle.astroTarget.data.localSolar.sunrise} dan terbenam ${bundle.astroTarget.data.localSolar.sunset}.`,
          },
        ],
      },
      {
        id: 'kitabB',
        accent: '#047857',
        softBg: '#f0fdf4',
        bookLabel: isEn ? 'BOOK 2 ✦ TAJUL MULUK (PLAN DATE QUALITY & DIRECTION)' : 'KITAB 2 ✦ TAJUL MULUK (KUALITAS TANGGAL & ARAH LANGKAH)',
        headline: hasNahas
          ? (isEn ? 'Date Calls for Extra Care — Consider Alternatives' : 'Tanggal Perlu Kehati-hatian Ekstra — Pertimbangkan Tanggal Saran')
          : (isEn ? 'Calm & Supportive Date for Stepping Forward' : 'Tanggal Relatif Aman & Mendukung untuk Melangkah'),
        points: [
          { label: isEn ? 'Day Quality' : 'Suasana Tanggal', text: summarizeHijriDayPlain(dB.jafarDay, isEn), warn: hasNahas },
          ...(goodKetikaStr ? [{ label: isEn ? 'Supportive Time Blocks' : 'Waktu Baik Siang', text: goodKetikaStr }] : []),
          {
            label: isEn ? 'Direction Guide' : 'Panduan Arah',
            text: isEn
              ? `Start from ${cleanDirection(nB.naga.ekor, true)} and avoid initiating directly toward ${cleanDirection(nB.naga.kepala, true)}.`
              : `Awali langkah dari arah ${cleanDirection(nB.naga.ekor, false)} dan hindari memulai langsung menghadap ke arah ${cleanDirection(nB.naga.kepala, false)}.`,
          },
        ],
      },
      {
        id: 'kitabC',
        accent: '#b45309',
        softBg: '#fffbeb',
        bookLabel: isEn ? 'BOOK 3 ✦ BETALJEMUR ADAMMAKNA (PURPOSE-SPECIFIC GUIDE)' : `KITAB 3 ✦ BETALJEMUR (${hm.name.toUpperCase()})`,
        headline: isEn ? `Evaluation for ${hm.name} (${hp?.audit?.score || ev.score}%)` : `Evaluasi Khusus ${hm.name} (Skor ${hp?.audit?.score || ev.score}%)`,
        points: [
          { label: isEn ? 'Core Finding' : 'Inti Evaluasi Tanggal', text: stripArchaicJargon(hp?.audit?.keyReason || dC.judi220.menang, isEn, gender) },
          {
            label: isEn ? 'Supportive Direction' : 'Arah Mendukung',
            text: isEn
              ? `Favorable side: ${cleanDirection(dC.judi220.menang, true)} (avoid facing ${cleanDirection(dC.judi220.kalah, true)}).`
              : `Arah yang mendukung: ${cleanDirection(dC.judi220.menang, false)} (hindari memulai menghadap ${cleanDirection(dC.judi220.kalah, false)}).`,
          },
          ...(topRec ? [{ label: isEn ? 'Nearest Suggested Date' : 'Saran Tanggal Terdekat', text: `${formatIndonesianDate(topRec.isoDate)} (${topRec.cal?.javanese?.wetonLabel || ''}, skor ${topRec.score}%).` }] : []),
        ],
      },
      bookD,
    ];
    const hbTakeaways = isEn
      ? [
          { k: 'Purpose & Date Score', tone: 'teal', v: `${hm.name} on ${dateDisplay} scores ${hp?.audit?.score || ev.score}% (${tierMeta.en}).` },
          { k: 'Best Daytime Hours', tone: 'amber', v: goodSaahHours ? `Prioritize starting around ${goodSaahHours} (${bundle.city.name}).` : 'Prioritize calm early morning hours.' },
          { k: 'Best Starting Direction', tone: 'blue', v: `Start from ${cleanDirection(nB.naga.ekor, true)} / ${cleanDirection(dC.judi220.menang, true)}; avoid facing ${cleanDirection(nB.naga.kepala, true)}.` },
          { k: 'Key Caution & Alternative', tone: hasNahas ? 'red' : 'coral', v: topRec ? `Alternative highly favorable date: ${formatIndonesianDate(topRec.isoDate)} (score ${topRec.score}%). Always open with prayer.` : 'Prepare calmly and begin every good step with sincere prayer.' },
        ]
      : [
          { k: 'Fokus Rencana & Skor', tone: 'teal', v: `Rencana "${hm.name}" pada ${dateDisplay} meraih skor ${hp?.audit?.score || ev.score}% (${tierMeta.id}).` },
          { k: 'Jam Terbaik Memulai', tone: 'amber', v: goodSaahHours ? `Utamakan memulai pada jam ${goodSaahHours} (waktu lokal ${bundle.city.name}).` : 'Utamakan jam pagi yang tenang dan segar.' },
          { k: 'Arah Langkah Terbaik', tone: 'blue', v: `Awali dari arah ${cleanDirection(nB.naga.ekor, false)} atau ${cleanDirection(dC.judi220.menang, false)}; hindari memulai langsung menghadap ${cleanDirection(nB.naga.kepala, false)}.` },
          { k: 'Peringatan & Tanggal Alternatif', tone: hasNahas ? 'red' : 'coral', v: `${hasNahas ? 'Tanggal ini masuk catatan kehati-hatian — ' : ''}${topRec ? `Saran tanggal terbaik terdekat: ${formatIndonesianDate(topRec.isoDate)} (skor ${topRec.score}%).` : 'Awali setiap rencana dengan doa dan persiapan matang.'}` },
        ];
    return makePayload({
      books: hbBooks,
      keyTakeaways: hbTakeaways,
      editionTitle: isEn ? `LIGHT-READING DATE GUIDE — ${hm.name.toUpperCase()}` : `RINGKASAN BAHASA RINGAN — ${hm.name.toUpperCase()}`,
      editionSubtitle: isEn ? 'Focused strictly on your chosen plan date, best local hours, direction & prayers' : 'Fokus khusus tanggal rencana, jam terbaik lokal, arah langkah & doa hajat',
      visuals: { compassSvg: hbCompass, rhythmSvg: null },
    });
  }

  if (intent === 'nama-anak' && bundle.babyAdvisor) {
    const ch = bundle.babyAdvisor.checked;
    const chB12 = ch.b12Child.data;
    const chBp = ch.baProfile.data;
    const chCompass = renderPlainDirectionCompassSvg({
      goodDir: cleanDirection(chB12.section?.directions || 'Timur', isEn),
      workDir: cleanDirection(tmNaga?.naga?.startWork || 'Timur', isEn),
      avoidDir,
      luckyDay: cleanDayName(chB12.section?.luckyDay || 'Senin', isEn),
      isEn,
    });
    const childBooks = [
      {
        id: 'kitabA',
        accent: '#0f766e',
        softBg: '#ecfdf5',
        bookLabel: isEn ? 'BOOK 1 ✦ CHILD & MOTHER HARMONY' : 'KITAB 1 ✦ KESERASIAN NAMA ANAK & IBU',
        headline: ch.parentElementHarmony,
        points: [
          { label: isEn ? 'Meaning of Name' : 'Arti & Doa Nama', text: `${ch.childName}: ${ch.meaning}.` },
          { label: isEn ? 'Best Day for Child' : 'Hari Mendukung Anak', text: cleanDayName(chB12.section?.luckyDay || 'Senin', isEn) },
        ],
      },
      {
        id: 'kitabB',
        accent: '#047857',
        softBg: '#f0fdf4',
        bookLabel: isEn ? 'BOOK 2 ✦ TAJUL MULUK (CHILD VITALITY)' : 'KITAB 2 ✦ TAJUL MULUK (DAYA HIDUP NAMA ANAK)',
        headline: ch.isTmHayat ? (isEn ? 'Strong & Bright Vitality' : 'Daya Hidup Kuat & Penuh Harapan') : (isEn ? 'Reminder for Extra Parental Prayer & Care' : 'Pengingat Memperbanyak Doa & Penjagaan Anak'),
        points: [
          { label: isEn ? 'Health Care Focus' : 'Perhatian Kesehatan Anak', text: (PLAIN_HEALTH_CARE_9[Number(ch.tmPers?.data?.celakaR || 8)] || PLAIN_HEALTH_CARE_9[8])[isEn ? 'en' : 'id'] },
        ],
      },
      {
        id: 'kitabC',
        accent: '#b45309',
        softBg: '#fffbeb',
        bookLabel: isEn ? 'BOOK 3 ✦ BETALJEMUR (NAME & BIRTH HARMONY)' : 'KITAB 3 ✦ BETALJEMUR (KESELARASAN NAMA & HARI LAHIR)',
        headline: ch.isNo65Cocok ? (isEn ? 'Harmonious Name Fit (Score ' + ch.score + '%)' : 'Nama Sangat Selaras (Skor ' + ch.score + '%)') : (isEn ? 'Good Name Option (Score ' + ch.score + '%)' : 'Pilihan Nama Baik (Skor ' + ch.score + '%)'),
        points: [
          { label: isEn ? 'Name Character' : 'Watak Nama Pilihan', text: extractPlainSentence(chBp.nama114?.watak || 'Membawa kebaikan, ketenangan, dan keberkahan bagi keluarga.', 210, isEn, ch.gender) },
        ],
      },
      bookD,
    ];
    const childTakeaways = isEn
      ? [
          { k: 'Chosen Name & Meaning', tone: 'teal', v: `${ch.childName} — ${ch.meaning} (combined harmony ${ch.score}%).` },
          { k: 'Harmony With Mother', tone: 'rose', v: ch.parentElementHarmony },
          { k: 'Character & Birth Pattern', tone: 'amber', v: extractPlainSentence(chBp.pancasuda104?.text || 'Steady, kind-hearted, and blessed character.', 200, true, ch.gender) },
          { k: 'Parental Guidance', tone: 'blue', v: 'Above all numbers, a good Islamic/noble meaning and loving upbringing are the greatest gifts for a child.' },
        ]
      : [
          { k: 'Calon Nama & Arti Doa', tone: 'teal', v: `${ch.childName} — ${ch.meaning} (skor keselarasan 4 kitab: ${ch.score}%).` },
          { k: 'Keserasian Anak & Ibu', tone: 'rose', v: ch.parentElementHarmony },
          { k: 'Gambaran Watak Nama', tone: 'amber', v: extractPlainSentence(chBp.nama114?.watak || chBp.pancasuda104?.text || 'Membawa kebaikan dan keteduhan bagi keluarga.', 200, false, ch.gender) },
          { k: 'Nasihat Utama Orang Tua', tone: 'blue', v: 'Nama yang indah maknanya, teladan akhlak, serta doa tulus orang tua adalah sebaik-baik bekal masa depan anak.' },
        ];
    return makePayload({
      books: childBooks,
      keyTakeaways: childTakeaways,
      editionTitle: isEn ? `LIGHT-READING BABY NAME AUDIT — ${ch.childName.toUpperCase()}` : `RINGKASAN BAHASA RINGAN — SARAN NAMA "${ch.childName.toUpperCase()}"`,
      editionSubtitle: isEn ? 'Focused strictly on child name harmony, meaning & parental prayers' : 'Fokus khusus keselarasan calon nama anak, arti nama & doa orang tua',
      visuals: { compassSvg: chCompass, rhythmSvg: null },
    });
  }

  if (intent === 'tanya-cepat') {
    const tcBooks = [
      {
        id: 'kitabB',
        accent: '#047857',
        softBg: '#f0fdf4',
        bookLabel: isEn ? 'BOOK 2 ✦ TAJUL MULUK (CLASSIC LOT GUIDANCE)' : 'KITAB 2 ✦ TAJUL MULUK (PETUNJUK KITAB AL-FAL)',
        headline: `#${bundle.fal?.entry?.num || 1} ${bundle.fal?.entry?.name || '-'} (${bundle.fal?.entry?.status || '-'})`,
        points: [
          { label: isEn ? 'Manuscript Note' : 'Pesan Naskah', text: stripArchaicJargon(bundle.fal?.entry?.omen || '-', isEn, gender) },
          { label: isEn ? 'Scholarly Reminder' : 'Pesan Bijak Ulama', text: isEn ? 'Syaikh Ahmad al-Fatani reminds readers never to treat classical lots as certainty—pray Istikharah and seek wise counsel.' : 'Penyunting kitab sendiri mengingatkan agar hasil kocokan tidak dijadikan kepastian—utamakan shalat Istikharah & musyawarah.' },
        ],
      },
      {
        id: 'kitabC',
        accent: '#b45309',
        softBg: '#fffbeb',
        bookLabel: isEn ? 'BOOK 3 ✦ BETALJEMUR (21×21 QUESTION MATRIX)' : 'KITAB 3 ✦ BETALJEMUR (JAWABAN MATRIKS PERTANYAAN)',
        headline: bundle.nujum?.data?.questionText || (isEn ? 'Selected Question' : 'Pertanyaan Pilihan'),
        points: [
          { label: isEn ? 'Direct Answer' : 'Inti Jawaban', text: stripArchaicJargon(bundle.nujum?.data?.answerText || '-', isEn, gender) },
        ],
      },
    ];
    const tcTakeaways = isEn
      ? [
          { k: 'Question Checked', tone: 'teal', v: bundle.nujum?.data?.questionText || 'Quick classical reflection.' },
          { k: 'Core Reflection', tone: 'amber', v: `${stripArchaicJargon(bundle.fal?.entry?.omen || '', true, gender)} ${stripArchaicJargon(bundle.nujum?.data?.answerText || '', true, gender)}`.trim() },
          { k: 'Wise Next Step', tone: 'blue', v: 'Combine calm logical judgment, trusted family advice, and Istikharah prayer before deciding.' },
          { k: 'Cultural Boundary', tone: 'coral', v: 'This is a cultural manuscript reflection, never a substitute for prayer, reason, or professional advice.' },
        ]
      : [
          { k: 'Pertanyaan yang Dicek', tone: 'teal', v: bundle.nujum?.data?.questionText || 'Refleksi cepat naskah klasik.' },
          { k: 'Inti Petunjuk 2 Kitab', tone: 'amber', v: `${stripArchaicJargon(bundle.fal?.entry?.omen || '', false, gender)} ${stripArchaicJargon(bundle.nujum?.data?.answerText || '', false, gender)}`.trim() },
          { k: 'Langkah Bijak Selanjutnya', tone: 'blue', v: 'Padukan pertimbangan akal sehat, nasihat orang tepercaya, dan shalat Istikharah sebelum memutuskan.' },
          { k: 'Batas Sikap Bijak', tone: 'coral', v: 'Jadikan sekadar bahan renungan budaya—keputusan terbaik dan takdir sepenuhnya berada dalam ketetapan Allah SWT.' },
        ];
    return makePayload({
      books: tcBooks,
      keyTakeaways: tcTakeaways,
      editionTitle: isEn ? 'LIGHT-READING QUICK REFLECTION' : 'RINGKASAN BAHASA RINGAN — TANYA CEPAT 2 KITAB',
      editionSubtitle: isEn ? 'Focused strictly on your selected question & Istikharah guidance' : 'Fokus khusus jawaban pertanyaan pilihan Anda & panduan Istikharah',
      visuals: { compassSvg: null, rhythmSvg: null },
    });
  }

  if (intent === 'manazil-bulan' || intent === 'langit-nyata') {
    const ab = bundle.astroBirth.data;
    const skyBooks = intent === 'manazil-bulan'
      ? [bookD]
      : [
          {
            id: 'astro',
            accent: '#4338ca',
            softBg: '#eef2ff',
            bookLabel: isEn ? 'REAL SKY SCIENCE ✦ 13 IAU CONSTELLATIONS (NASA)' : 'SAINS LANGIT NYATA ✦ 13 RASI BINTANG RESMI (IAU / NASA)',
            headline: isEn ? `Real Sun Constellation: ${ab.sun.iau13.name}` : `Posisi Matahari Asli Saat Lahir: ${ab.sun.iau13.name}`,
            points: [
              {
                label: isEn ? 'Calendar vs Real Sky' : 'Zodiak Kalender vs Langit Asli',
                text: isEn
                  ? `Popular calendar zodiacs list ${ab.sun.tropicalSign.latin}, but Earth’s 25,772-year axial wobble shifted the real Sun backdrop by ${ab.ayanamsaDeg}° into ${ab.sun.iau13.name}.`
                  : `Zodiak kalender umum mencatat ${ab.sun.tropicalSign.latin}, namun goyangan poros Bumi selama 25.772 tahun menggeser posisi Matahari asli sebesar ${ab.ayanamsaDeg}° ke rasi ${ab.sun.iau13.name}.`,
              },
              {
                label: isEn ? 'Moon Position' : 'Posisi Bulan Nyata',
                text: isEn
                  ? `Moon illumination ${ab.moon.illuminationPct}% (${ab.moon.phaseLabel}) in constellation ${ab.moon.iau13.name}.`
                  : `Cahaya Bulan ${ab.moon.illuminationPct}% (${ab.moon.phaseLabel}) berada di gugus rasi ${ab.moon.iau13.name}.`,
              },
            ],
          },
          bookD,
        ];
    const skyTakeaways = intent === 'manazil-bulan'
      ? [
          { k: isEn ? 'Birth Moon Station' : 'Posisi Bulan Lahir', tone: 'teal', v: mz ? `${mz.sidereal.name} (${mz.pos.illuminationPct}% ${isEn ? mz.pos.phaseEn : mz.pos.phaseId}) — ${mzStatusPlain}.` : mzStatusPlain },
          { k: isEn ? 'Practical Guidance' : 'Arahan Praktis', tone: 'blue', v: mz ? stripArchaicJargon(isEn ? mz.sidereal.guidanceEn : mz.sidereal.guidanceId, isEn, gender) : 'Susun rencana matang dengan tenang.' },
        ]
      : [
          { k: isEn ? 'True Sun Constellation' : 'Rasi Matahari Sejati', tone: 'teal', v: `${ab.sun.iau13.name} (${ab.sun.iau13.approxDates}) — ${isEn ? 'shifted' : 'bergeser'} ${ab.ayanamsaDeg}° ${isEn ? 'from' : 'dari'} ${ab.sun.tropicalSign.latin}.` },
          { k: isEn ? 'Why Classics Don’t Shift' : 'Mengapa Kitab Klasik Tidak Bergeser', tone: 'blue', v: isEn ? 'Book 1 (name letters) & Book 3 (birth day-cycle) do not depend on Western star dates, so they stay unaffected by precession.' : 'Kitab Bintang 12 (huruf nama) & Betaljemur (hari-pasaran lahir) tidak memakai zodiak kalender Barat sehingga tidak ikut bergeser.' },
        ];
    return makePayload({
      books: skyBooks,
      keyTakeaways: skyTakeaways,
      editionTitle: intent === 'manazil-bulan'
        ? (isEn ? 'LIGHT-READING — BIRTH MOON GUIDANCE' : 'RINGKASAN BAHASA RINGAN — POSISI BULAN AL-BĪRŪNĪ')
        : (isEn ? 'LIGHT-READING — REAL 13-CONSTELLATION SKY' : 'RINGKASAN BAHASA RINGAN — BINTANG 13 LANGIT NYATA'),
      editionSubtitle: intent === 'manazil-bulan'
        ? (isEn ? 'Focused strictly on Al-Bīrūnī’s birth-moon reading & practical guidance' : 'Fokus khusus panduan posisi bulan lahir Al-Bīrūnī & doa')
        : (isEn ? 'Focused strictly on real NASA/IAU Sun & Moon sky science' : 'Fokus khusus posisi nyata Matahari & Bulan (IAU 13 Rasi)'),
      visuals: { compassSvg: null, rhythmSvg: null },
    });
  }

  // =========================================================================
  // FULL 4-BOOK DOSSIER (STRICTLY FOR `profil` / WATAK & `jodoh` / PASANGAN!)
  // =========================================================================
  // ── 1. KITAB 1 — BINTANG DUA BELAS (Jodoh Explicitly Separates Pria vs Wanita!) ──
  let bookA;
  if (isCouple) {
    const pA = bundle.kitabA.partnership.data;
    const isGoodPair = /baik|cocok|serasi|bahagia|kuat/i.test(`${pA.verdict} ${pA.text}`);
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 ✦ BINTANG DUA BELAS (COUPLE HARMONY & INDIVIDUAL NOTES)' : 'KITAB 1 ✦ BINTANG DUA BELAS (KESERASIAN BERSAMA & CATATAN PRIA/WANITA)',
      headline: isEn
        ? (isGoodPair ? 'Encouraging Name Compatibility & Warm Partnership' : 'Needs Patience & Open Heart in Communication')
        : (isGoodPair ? 'Nama Pasangan Cenderung Serasi & Saling Menguatkan' : 'Butuh Kesabaran & Komunikasi Terbuka Bersama'),
      points: isEn
        ? [
            { label: `Couple Harmony (${userRoleEn} & ${partnerRoleEn})`, text: isGoodPair ? 'Both names show supportive chemistry for building a steady household together.' : 'Different temperaments may surface; gentle listening and mutual respect keep the bond strong.' },
            ...(hasMom
              ? [
                  { label: `Marriage Note for ${userRoleEn}`, text: `Build mutual fidelity, gentle speech, and clear agreements on household roles.` },
                  { label: `Children & Family for ${userRoleEn}`, text: 'Children bring joy and responsibility; prioritize steady upbringing, warmth, and prayer for their well-being.' },
                  { label: `Cautions for ${userRoleEn}`, text: 'Protect the household from outside gossip, envy, or hasty promises; settle disagreements privately.', warn: true },
                ]
              : [{ label: `Individual Note for ${userRoleEn}`, text: `Mother’s name for ${userRoleEn} was not entered, so individual marriage/children notes are intentionally omitted.` }]),
            { label: `Individual Note for ${partnerRoleEn}`, text: `To avoid mixing readings between partners, check ${partnerRoleEn}’s personal profile with their mother’s name separately for their individual Book 1 notes.` },
          ]
        : [
            { label: `Keserasian Bersama (${userRoleId} & ${partnerRoleId})`, text: `${stripArchaicJargon(pA.verdict, false, gender)} — ${extractPlainSentence(pA.text, 220, false, gender)}` },
            ...(hasMom
              ? [
                  ...(marriageCleanId ? [{ label: `Catatan ${spouseTitleId} — Khusus ${userRoleId}`, text: marriageCleanId }] : []),
                  ...(childrenCleanId ? [{ label: `Catatan Keturunan / Anak — Khusus ${userRoleId}`, text: childrenCleanId }] : []),
                  ...(enemiesCleanId ? [{ label: `Ancaman & Waspada — Khusus ${userRoleId}`, text: enemiesCleanId, warn: true }] : []),
                  { label: `Hari Paling Mendukung — Khusus ${userRoleId}`, text: `Hari yang nyaman untuk urusan penting: ${luckyDayClean}.` },
                ]
              : [{ label: `Catatan Individu — ${userRoleId}`, text: `Nama ibu kandung ${userRoleId} belum diisi, sehingga catatan individu (pasangan/anak/waspada) sengaja tidak diterakan agar tidak keliru.` }]),
            {
              label: `Catatan Individu — Khusus ${partnerRoleId}`,
              text: `Agar hasil Pria dan Wanita tidak pernah tercampur: catatan individu ${partnerRoleId} (watak rumah tangga, anak & kewaspadaan Kitab 1) memerlukan nama ibu kandung ${bundle.partnerDisplay} dan dapat dilihat terpisah pada menu Profil & Watak Diri.`,
            },
          ],
    };
  } else if (!hasMom) {
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 ✦ BINTANG DUA BELAS' : 'KITAB 1 ✦ BINTANG DUA BELAS',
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
      bookLabel: isEn ? 'BOOK 1 ✦ BINTANG DUA BELAS (FAMILY, HEALTH, THREATS & WEALTH)' : 'KITAB 1 ✦ BINTANG DUA BELAS (PASANGAN, ANAK, PENYAKIT & ANCAMAN)',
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
      bookLabel: isEn ? 'BOOK 2 ✦ TAJUL MULUK (COUPLE DYNAMICS, HEALTH & DIRECTION)' : 'KITAB 2 ✦ TAJUL MULUK (DINAMIKA PASANGAN, KESEHATAN & ARAH)',
      headline: isEn
        ? (isStrongMatch ? 'Warm Affection & Supportive Household Energy' : 'Harmonious When Emotions Are Managed Gently')
        : (isStrongMatch ? 'Hubungan Cenderung Hangat & Saling Menyayangi' : 'Harmonis Bila Emosi & Komunikasi Dijaga Lembut'),
      points: isEn
        ? [
            { label: `Relationship Tone (${userRoleEn} & ${partnerRoleEn})`, text: isStrongMatch ? 'Traditional compatibility shows supportive affection and strong mutual care when built on honesty.' : 'There can be occasional friction; prioritizing empathy and letting small disagreements go quickly protects the marriage.' },
            { label: 'Shared Health Caution', text: healthCareItem.en, warn: true },
            { label: 'Best Direction to Start', text: `When starting major family steps or journeys, begin from the ${goodStartDir} (heading toward ${startWorkDir}) and avoid initiating directly toward the ${avoidDir}.` },
          ]
        : [
            { label: `Gambaran Hubungan (${userRoleId} & ${partnerRoleId})`, text: `${stripArchaicJargon(jB.pair.status, false, gender)} — ${extractPlainSentence(jB.pair.text, 200, false, gender)}` },
            { label: 'Titik Kesehatan & Kewaspadaan Bersama', text: healthCareItem.id, warn: true },
            { label: 'Arahan Arah Langkah Keluarga', text: `Saat memulai urusan besar atau perjalanan keluarga, awali dari arah ${goodStartDir} (menuju ${startWorkDir}) dan hindari memulai langsung menghadap ke arah ${avoidDir}.` },
          ],
    };
  } else {
    const isStrongLife = Boolean(tmLauh?.isHayat);
    const yearOmenPlain = extractPlainSentence(tmCal?.yearOmen?.omen || '', 190, isEn, gender);
    bookB = {
      id: 'kitabB',
      accent: '#047857',
      softBg: '#f0fdf4',
      bookLabel: isEn ? 'BOOK 2 ✦ TAJUL MULUK (VITALITY, HEALTH FOCUS & DIRECTION)' : 'KITAB 2 ✦ TAJUL MULUK (DAYA HIDUP, KESEHATAN & ARAH LANGKAH)',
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
      bookLabel: isEn ? 'BOOK 3 ✦ BETALJEMUR ADAMMAKNA (MARRIAGE & HOUSEHOLD RHYTHM)' : 'KITAB 3 ✦ BETALJEMUR ADAMMAKNA (RUMAH TANGGA & HARI AKAD)',
      headline: isEn
        ? 'Household Harmony & Recommended Wedding Window'
        : 'Pola Keharmonisan Rumah Tangga & Waktu Akad Terbaik',
      points: isEn
        ? [
            { label: 'Household Character (Both Partners)', text: 'Your birth-day pairing highlights the importance of shared financial transparency, mutual patience, and warmth toward both families.' },
            { label: 'Warning Points to Guard', text: 'Guard against stubbornness, sudden spending, and third-party interference in private family talks.', warn: true },
            ...(topAkad ? [{ label: 'Nearest Harmonious Date', text: `Suggested date for family consideration: ${topAkad.isoDate} (combined harmony ${topAkad.score}%).` }] : []),
          ]
        : [
            { label: `Watak Rumah Tangga (${userRoleId} & ${partnerRoleId})`, text: extractPlainSentence(`${mC.no22.desc} ${mC.no15.meaning}.`, 230, false, gender) },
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
      bookLabel: isEn ? 'BOOK 3 ✦ BETALJEMUR ADAMMAKNA (CAREER, HABITS & 6-YEAR RHYTHM)' : 'KITAB 3 ✦ BETALJEMUR ADAMMAKNA (USAHA, PANTANGAN & RITME REZEKI)',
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

  // ── 6 COLOR-CODED QUICK-GLANCE PILLARS (PROFIL & JODOH) ──
  const keyTakeaways = isCouple
    ? (isEn
        ? [
            { k: `Couple Compatibility`, tone: 'teal', v: `${userRoleEn} & ${partnerRoleEn}: combined 4-book alignment ${ev.score}% (${tierMeta.en}).` },
            { k: `For ${userRoleEn}`, tone: 'rose', v: hasMom ? `Focus on loyalty, gentle speech, and clear household agreements.` : `Add mother’s name for ${userRoleEn} to unlock individual Book 1 family notes.` },
            { k: `For ${partnerRoleEn}`, tone: 'amber', v: `Check ${partnerRoleEn}’s personal profile separately with their mother’s name so both partners’ individual readings stay 100% distinct.` },
            { k: 'Best Day & Family Direction', tone: 'blue', v: `Favorable day: ${luckyDayClean}. Start major family steps from ${goodStartDir} (avoid facing ${avoidDir}).` },
            { k: 'Shared Health Attention', tone: 'coral', v: healthCareItem.en },
            { k: 'Household Cautions', tone: 'red', v: 'Guard against stubbornness, outside gossip, and financial secrecy; settle differences warmly in private.' },
          ]
        : [
            { k: 'Keselarasan Pasangan Bersama', tone: 'teal', v: `${userRoleId} & ${partnerRoleId}: tingkat keselarasan gabungan 4 kitab ${ev.score}% (${tierMeta.id}).` },
            { k: `Khusus ${userRoleId}`, tone: 'rose', v: hasMom ? `${marriageCleanId || 'Jaga kesetiaan dan komunikasi lembut.'}${childrenCleanId ? ` Keturunan: ${childrenCleanId}` : ''}` : `Isi nama ibu kandung ${userRoleId} untuk membuka rincian pasangan & keturunan dari Kitab 1.` },
            { k: `Khusus ${partnerRoleId}`, tone: 'amber', v: `Rincian individu ${partnerRoleId} dipisahkan agar tidak bercampur — cek menu Profil & Watak Diri atas nama ${bundle.partnerDisplay} + nama ibu kandungnya.` },
            { k: 'Hari & Arah Baik Keluarga', tone: 'blue', v: `Hari mendukung: ${luckyDayClean}. Awali langkah besar keluarga dari arah ${goodStartDir} dan hindari menghadap langsung ${avoidDir}.` },
            { k: 'Kesehatan & Titik Perhatian', tone: 'coral', v: healthCareItem.id },
            { k: 'Pantangan & Penjaga Keharmonisan', tone: 'red', v: `${hasMom && enemiesCleanId ? `Khusus ${userRoleId}: ${enemiesCleanId}` : 'Jaga rumah tangga dari gosip luar, keras kepala, dan keterbukaan keuangan yang terhambat.'}` },
          ])
    : (isEn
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
          ]);

  return makePayload({
    books: [bookA, bookB, bookC, bookD],
    keyTakeaways,
    editionTitle: isCouple
      ? (isEn ? 'LIGHT-READING COUPLE SUMMARY — 4 CLASSICAL BOOKS' : 'RINGKASAN BAHASA RINGAN — PASANGAN 4 KITAB KLASIK')
      : (isEn ? 'LIGHT-READING SUMMARY OF 4 CLASSICAL BOOKS' : 'RINGKASAN BAHASA RINGAN — 4 KITAB KLASIK'),
    editionSubtitle: isCouple
      ? (isEn ? 'Couple harmony, separate groom/bride notes, akad timing & prayers' : 'Keserasian pasangan, catatan terpisah pria/wanita, akad & doa')
      : (isEn ? 'Family, health, cautions, work & directions in clear everyday English' : 'Intisari 4 kitab: pasangan, anak, kesehatan, ancaman, usaha & arah'),
    visuals: { compassSvg, rhythmSvg },
  });
}

// =========================================================================
// ON-SCREEN COLLAPSIBLE ANIMATED "EDISI BAHASA RINGAN" ACCORDION + VISUALS
// Collapsed by default on web so main deck stays uncluttered; glides open smoothly on click!
// =========================================================================
export function renderPlainSummaryWebHtml(bundle, { lang = 'id', open = false } = {}) {
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;
  const hasComp = Boolean(s.visuals?.compassSvg);
  const hasRhythm = Boolean(s.visuals?.rhythmSvg);
  const visualsHtml = (hasComp || hasRhythm)
    ? `<div class="ps-visuals-grid ${hasComp && hasRhythm ? '' : 'is-single-visual'}">
        ${hasComp ? `<div class="ps-visual-card">${s.visuals.compassSvg}</div>` : ''}
        ${hasRhythm ? `<div class="ps-visual-card">${s.visuals.rhythmSvg}</div>` : ''}
      </div>`
    : '';
  return `
    <section id="plain-summary-accordion" class="plain-summary-accordion ${open ? 'is-open' : ''}" aria-label="${esc(s.editionTitle)}">
      <div class="ps-acc-bar">
        <button id="btn-toggle-plain-summary" type="button" class="ps-acc-trigger" aria-expanded="${open ? 'true' : 'false'}">
          <span class="ps-acc-spark" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M10 1.8L12.2 7.8L18.2 10L12.2 12.2L10 18.2L7.8 12.2L1.8 10L7.8 7.8Z"/></svg>
          </span>
          <span class="ps-acc-copy">
            <span class="ps-kicker">${esc(isEn ? 'LIGHT-READING EDITION ✦ CLICK TO EXPAND' : 'EDISI BAHASA RINGAN ✦ KLIK UNTUK BUKA')}</span>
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
          ${visualsHtml}

          <!-- Topic-Focused Light-Language Takeaways -->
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
                    ${bk.points.map((pt) => `<li class="${pt.warn ? 'is-ps-warn' : ''}"><span class="ps-bk-mark" aria-hidden="true">•</span><span class="ps-bk-copy"><strong>${esc(pt.label)}:</strong> ${esc(pt.text)}</span></li>`).join('')}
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
// ARTISTIC IMSAKIYAH-INSPIRED TOPIC PALETTES (NOT ALL GREEN — EVERY TOPIC HAS ITS OWN SIGNATURE ART!)
// =========================================================================
export const PLAIN_TOPIC_PALETTES = Object.freeze({
  profil: {
    gradCss: 'linear-gradient(128deg, #0d1d3a 0%, #173463 54%, #244b85 100%)',
    g0: '#0d1d3a', g1: '#173463', g2: '#244b85',
    border: '#d6ae60', gold: '#f5da9a', sub: '#dbeafe',
    accent: '#1d4ed8', softBg: '#f6f8fc', bodyTint: '#f8fafd',
  },
  jodoh: {
    gradCss: 'linear-gradient(128deg, #43122c 0%, #6d1d45 54%, #8e2859 100%)',
    g0: '#43122c', g1: '#6d1d45', g2: '#8e2859',
    border: '#e5b887', gold: '#fde2c4', sub: '#fce7f3',
    accent: '#be185d', softBg: '#fdf7fa', bodyTint: '#fef9fb',
  },
  rezeki: {
    gradCss: 'linear-gradient(128deg, #0b3b32 0%, #125849 54%, #1d6f5b 100%)',
    g0: '#0b3b32', g1: '#125849', g2: '#1d6f5b',
    border: '#c9a45c', gold: '#f3d799', sub: '#d7efe6',
    accent: '#0f766e', softBg: '#f5faf8', bodyTint: '#faf8f3',
  },
  'hari-baik': {
    gradCss: 'linear-gradient(128deg, #2d1e12 0%, #52341b 54%, #754a24 100%)',
    g0: '#2d1e12', g1: '#52341b', g2: '#754a24',
    border: '#e2b86b', gold: '#fde68a', sub: '#fef3c7',
    accent: '#b45309', softBg: '#fdfaf4', bodyTint: '#fcf9f2',
  },
  'nama-anak': {
    gradCss: 'linear-gradient(128deg, #0e3744 0%, #175769 54%, #21768b 100%)',
    g0: '#0e3744', g1: '#175769', g2: '#21768b',
    border: '#deb973', gold: '#fae3b4', sub: '#cffafe',
    accent: '#0e7490', softBg: '#f4fbfc', bodyTint: '#f7fbfc',
  },
  'tanya-cepat': {
    gradCss: 'linear-gradient(128deg, #231542 0%, #3a216d 54%, #512f91 100%)',
    g0: '#231542', g1: '#3a216d', g2: '#512f91',
    border: '#d8b467', gold: '#f5da9a', sub: '#ede9fe',
    accent: '#6d28d9', softBg: '#f8f6fd', bodyTint: '#faf8fd',
  },
  'manazil-bulan': {
    gradCss: 'linear-gradient(128deg, #0c1535 0%, #1b2c63 54%, #2a4187 100%)',
    g0: '#0c1535', g1: '#1b2c63', g2: '#2a4187',
    border: '#d8b467', gold: '#f5da9a', sub: '#e0e7ff',
    accent: '#3730a3', softBg: '#f5f7fd', bodyTint: '#f8f9fd',
  },
  'langit-nyata': {
    gradCss: 'linear-gradient(128deg, #0b1630 0%, #192d57 54%, #28467d 100%)',
    g0: '#0b1630', g1: '#192d57', g2: '#28467d',
    border: '#d8b467', gold: '#f5da9a', sub: '#dbeafe',
    accent: '#2563eb', softBg: '#f5f8fd', bodyTint: '#f8fafe',
  },
});

export function resolvePlainTopicPalette(intent = 'profil') {
  return PLAIN_TOPIC_PALETTES[intent] || PLAIN_TOPIC_PALETTES.profil;
}

// =========================================================================
// DEDICATED ARTISTIC IMSAKIYAH-INSPIRED LIGHT-READING PDF ("PDF BAHASA RINGAN")
// =========================================================================
export function buildPlainSummaryPdfHtml(bundle, { lang = 'id' } = {}) {
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;
  const pal = resolvePlainTopicPalette(s.intent);
  const bgArtUrl = bundle?.cardTheme?.bgFile
    ? new URL(bundle.cardTheme.bgFile, (typeof window !== 'undefined' && window.location?.href) || 'https://mundandr.github.io/astra-naskah/').href
    : '';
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
      background: ${pal.bodyTint};
      color: #1c2b26;
      font-size: 9.4pt;
      line-height: 1.54;
    }
    .hero-banner {
      position: relative;
      overflow: hidden;
      background: ${pal.gradCss};
      color: #f8faf8;
      border-radius: 16px;
      padding: 16px 21px;
      border: 1.6px solid ${pal.border};
      margin-bottom: 11px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
    }
    .hb-art-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      opacity: 0.24;
    }
    .hb-scrim {
      position: absolute;
      inset: 0;
      background: radial-gradient(circle at 86% 24%, rgba(245, 218, 154, 0.22) 0%, transparent 46%),
                  ${pal.gradCss};
      opacity: 0.84;
    }
    .hb-inner-frame {
      position: absolute;
      inset: 5px;
      border-radius: 11px;
      border: 0.85px solid rgba(245, 218, 154, 0.44);
      pointer-events: none;
      z-index: 1;
    }
    .hb-orn-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    }
    .hb-copy, .hb-pill { position: relative; z-index: 2; }
    .hb-kicker {
      font-size: 7.3pt;
      font-weight: 800;
      letter-spacing: 0.13em;
      color: ${pal.gold};
      text-transform: uppercase;
      margin-bottom: 3px;
    }
    .hb-name {
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 18pt;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.15;
    }
    .hb-sub { margin: 4px 0 0; font-size: 8.2pt; color: ${pal.sub}; }
    .hb-pill {
      flex-shrink: 0;
      text-align: center;
      background: rgba(10, 15, 28, 0.34);
      border: 1.2px solid ${pal.gold};
      border-radius: 12px;
      padding: 8px 14px;
    }
    .hb-score { font-size: 15.5pt; font-weight: 800; color: ${pal.gold}; line-height: 1.1; }
    .hb-tier { font-size: 7.3pt; font-weight: 700; color: #ffffff; margin-top: 2px; }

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
    /* Strict 2-Column Hanging Indent so wrapped text NEVER drops under the star icon! */
    .bk-list li {
      display: grid;
      grid-template-columns: 14px 1fr;
      column-gap: 5px;
      align-items: start;
      padding: 2.5px 6px 2.5px 4px;
      margin-bottom: 4px;
      color: #263b34;
    }
    .bk-star {
      color: var(--bk-accent, #0f766e);
      font-size: 9.8pt;
      font-weight: 800;
      line-height: 1.24;
      text-align: center;
    }
    .bk-pt-copy {
      display: block;
      text-align: justify;
      text-justify: inter-word;
    }
    .bk-list li.is-warn {
      color: #7f1d1d;
      background: #fef2f2;
      border: 0.8px solid #fecaca;
      border-radius: 6px;
      padding: 4.5px 8px 4.5px 6px;
    }
    .bk-list li.is-warn .bk-star { color: #dc2626; }
    .bk-list li:last-child { margin-bottom: 0; }

    .doa-wrap {
      background: #f5f7f6;
      border: 1.2px solid #cbd9d3;
      border-radius: 12px;
      padding: 10px 13px;
      margin-top: 9px;
      margin-bottom: 9px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .doa-head-bar {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 8px;
      margin: 0 0 7px;
      flex-wrap: wrap;
    }
    .doa-head { font-family: Georgia, serif; font-size: 10.4pt; font-weight: 700; color: #0d4a3e; margin: 0; }
    .doa-sanad-head { font-size: 7.1pt; font-weight: 700; color: #9a6516; background: #fef9eb; border: 0.8px solid #e5c574; padding: 1.5px 7px; border-radius: 999px; }
    .doa-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .doa-item { background: #ffffff; border: 1px solid #d4e4dc; border-radius: 9px; padding: 8px 10px; page-break-inside: avoid; break-inside: avoid; display: flex; flex-direction: column; gap: 3px; }
    .doa-lbl-row {
      display: grid;
      grid-template-columns: 15px 1fr;
      column-gap: 4px;
      align-items: baseline;
      font-size: 8.1pt;
      font-weight: 700;
      color: #0f5f53;
      line-height: 1.38;
    }
    .doa-num { font-weight: 800; color: #9a6516; text-align: right; }
    .doa-title { display: block; }
    .doa-ar { font-family: 'Amiri', 'Traditional Arabic', serif; font-size: 11.8pt; line-height: 1.85; text-align: right; color: #0f2922; margin: 3px 0 2px; }
    .doa-latin { font-size: 7.6pt; color: #0f4c5c; font-style: italic; line-height: 1.44; text-align: justify; }
    .doa-latin strong { font-style: normal; color: #0d4a3e; }
    .doa-tr { font-size: 7.7pt; color: #364d45; margin-top: 1px; text-align: justify; line-height: 1.46; }
    .doa-sanad-pill {
      margin-top: auto;
      padding-top: 3px;
      font-size: 6.9pt;
      font-weight: 700;
      color: #4b635a;
      border-top: 0.6px dashed #d4e4dc;
    }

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
    ${bgArtUrl ? `<img src="${esc(bgArtUrl)}" alt="" class="hb-art-bg" />` : ''}
    <div class="hb-scrim" aria-hidden="true"></div>
    <div class="hb-inner-frame" aria-hidden="true"></div>
    <svg class="hb-orn-svg" viewBox="0 0 800 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M16 16 L38 16 M16 16 L16 38 M784 16 L762 16 M784 16 L784 38 M16 104 L38 104 M16 104 L16 82 M784 104 L762 104 M784 104 L784 82" stroke="${pal.gold}" stroke-width="1.35" stroke-opacity="0.72" fill="none" stroke-linecap="round"/>
      <circle cx="635" cy="16" r="88" stroke="${pal.gold}" stroke-opacity="0.16" stroke-width="0.9" stroke-dasharray="4 5" fill="none"/>
      <circle cx="635" cy="16" r="56" stroke="${pal.gold}" stroke-opacity="0.13" stroke-width="0.7" fill="none"/>
      <path d="M554 24 L557 18 L560 24 L557 30 Z M602 96 L604 92 L606 96 L604 100 Z" fill="${pal.gold}" fill-opacity="0.48"/>
    </svg>
    <div class="hb-copy">
      <div class="hb-kicker">✦ ASTRA NASKAH ✦ ${esc(s.editionTitle)}</div>
      <h1 class="hb-name">${esc(s.subjectTitle)}</h1>
      <p class="hb-sub">${esc(s.dateDisplay)} ✦ ${esc(s.editionSubtitle)}</p>
    </div>
    <div class="hb-pill">
      <div class="hb-score">${s.score}%</div>
      <div class="hb-tier">✦ ${esc(s.tierLabel)}</div>
    </div>
  </header>

  ${
    (s.visuals?.compassSvg || s.visuals?.rhythmSvg)
      ? `<section class="visuals-row" style="${s.visuals?.compassSvg && s.visuals?.rhythmSvg ? '' : 'grid-template-columns:1fr;max-width:440px;margin-left:auto;margin-right:auto;'}">
          ${s.visuals?.compassSvg ? `<div class="vis-slot">${s.visuals.compassSvg}</div>` : ''}
          ${s.visuals?.rhythmSvg ? `<div class="vis-slot">${s.visuals.rhythmSvg}</div>` : ''}
        </section>`
      : ''
  }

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
          ${bk.points.map((pt) => `<li class="${pt.warn ? 'is-warn' : ''}"><span class="bk-star" aria-hidden="true">•</span><span class="bk-pt-copy"><strong>${esc(pt.label)}:</strong> ${esc(pt.text)}</span></li>`).join('')}
        </ul>
      </section>`
    )
    .join('')}

  <section class="doa-wrap">
    <div class="doa-head-bar">
      <h3 class="doa-head">✦ ${esc(s.wiridTitle)}</h3>
      <span class="doa-sanad-head">✦ ${esc(s.sanadInfo?.label || 'Lentera Sanad')}</span>
    </div>
    <div class="doa-grid">
      ${s.wiridItems
        .slice(0, 4)
        .map((w, idx) => {
          const cleanTitle = String(w.label || '').replace(/^\d+\.\s*/, '').trim();
          const sanadTxt = w.sanadLabel || (isEn ? 'Verified Source ✦ Lentera Sanad' : 'Rujukan Sanad ✦ Lentera Sanad');
          return `<div class="doa-item">
            <div class="doa-lbl-row"><span class="doa-num">${idx + 1}.</span><span class="doa-title">${esc(cleanTitle)}</span></div>
            <div class="doa-ar" dir="rtl">${esc(w.arab).replace(/\n/g, '<br/>')}</div>
            ${w.latin ? `<div class="doa-latin"><strong>${isEn ? 'Latin' : 'Latin'}:</strong> ${esc(w.latin)}</div>` : ''}
            ${w.translation ? `<div class="doa-tr"><strong>${isEn ? 'Meaning' : 'Artinya'}:</strong> “${esc(w.translation)}”</div>` : ''}
            <div class="doa-sanad-pill">✦ ${esc(sanadTxt)}</div>
          </div>`;
        })
        .join('')}
    </div>
  </section>

  <footer class="foot-bar">
    <div>
      <strong>ASTRA NASKAH</strong> — ${esc(isEn ? 'Light-Reading 4-Book Edition (Complete Insights, Zero Jargon)' : 'Edisi Bahasa Ringan 4 Kitab (Inti Krusial Lengkap, Tanpa Istilah Kuno)')}<br/>
      ${esc(isEn ? 'Prayers & Quran/Hadith references verified via Lentera Sanad. Printed' : 'Rujukan ayat & doa terverifikasi bersama Lentera Sanad. Dicetak')} ${esc(printedDate)} ✦ mundandr.github.io/astra-naskah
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

export function splitTierLabelForPill(tierLabel = '') {
  const raw = String(tierLabel || '').trim();
  const m = raw.match(/^([^(]+?)\s*(\([^)]+\))$/);
  if (m) return { main: m[1].trim(), sub: m[2].trim() };
  return { main: raw, sub: '' };
}

function drawAutoFitCanvasText(ctx, text, x, y, maxW, { weight = '700', baseSize = 14, minSize = 9.5, family = '"Segoe UI", Arial, sans-serif' } = {}) {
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

function wrapCanvasLines(ctx, text, maxW, maxLines = 28) {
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
      if (lines.length >= maxLines - 1) {
        const rest = words.slice(i).join(' ');
        if (ctx.measureText(rest).width <= maxW) {
          lines.push(rest);
        } else {
          let tail = words[i];
          for (let j = i + 1; j < words.length; j++) {
            const cand = `${tail} ${words[j]}`;
            if (ctx.measureText(`${cand}…`).width <= maxW) tail = cand;
            else break;
          }
          lines.push(`${tail}…`);
        }
        return lines;
      }
      cur = words[i];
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
    s.visuals?.compassSvg ? svgToImage(s.visuals.compassSvg) : Promise.resolve(null),
    s.visuals?.rhythmSvg ? svgToImage(s.visuals.rhythmSvg) : Promise.resolve(null),
  ]);

  const drawMiniStar = (c, cx, cy, r = 4.6) => {
    const inner = r * 0.36;
    c.beginPath();
    c.moveTo(cx, cy - r);
    c.lineTo(cx + inner, cy - inner);
    c.lineTo(cx + r, cy);
    c.lineTo(cx + inner, cy + inner);
    c.lineTo(cx, cy + r);
    c.lineTo(cx - inner, cy + inner);
    c.lineTo(cx - r, cy);
    c.lineTo(cx - inner, cy - inner);
    c.closePath();
    c.fill();
  };

  const W = 1240;
  const PAD = 42;
  const INNER_W = W - PAD * 2;
  const COL_GAP = 16;
  const HALF_W = (INNER_W - COL_GAP) / 2;

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');

  // 1. Measure 6 Key Takeaway Cards (3 rows × 2 cols — dynamic full-wrap, zero dropped words!)
  const measuredTakeaways = s.keyTakeaways.map((tk) => {
    mCtx.font = '400 14.8px "Segoe UI", Arial, sans-serif';
    const lines = wrapCanvasLines(mCtx, tk.v, HALF_W - 42, 24);
    const h = 44 + lines.length * 21.5 + 16;
    return { ...tk, lines, h };
  });
  const tkRows = [];
  for (let i = 0; i < measuredTakeaways.length; i += 2) {
    const left = measuredTakeaways[i];
    const right = measuredTakeaways[i + 1];
    tkRows.push({ left, right, rowH: Math.max(left?.h || 90, right?.h || 90) });
  }

  // 2. Measure 4 Strictly Isolated Book Cards (Symmetric vertical padding + full word wrap, zero clipping!)
  const measuredBooks = s.books.map((bk) => {
    const pts = bk.points.map((pt) => {
      mCtx.font = '400 15px "Segoe UI", Arial, sans-serif';
      const lines = wrapCanvasLines(mCtx, `${pt.label}: ${pt.text}`, INNER_W - 72, 24);
      const textSpanH = (lines.length - 1) * 22 + 28;
      return { ...pt, lines, boxH: textSpanH, h: textSpanH + (pt.warn ? 8 : 2) };
    });
    const totalH = 72 + pts.reduce((a, p) => a + p.h, 0) + 16;
    return { ...bk, pts, totalH };
  });

  const HEADER_H = 152;
  const hasAnyVis = Boolean(compassImg || rhythmImg);
  const VISUALS_H = hasAnyVis ? 224 : 0;
  const TAKEAWAYS_H = tkRows.reduce((a, r) => a + r.rowH + 14, 0);
  const BOOKS_H = measuredBooks.reduce((a, b) => a + b.totalH + 16, 0);
  const FOOTER_H = 92;
  const H = PAD + HEADER_H + 20 + (hasAnyVis ? VISUALS_H + 20 : 0) + TAKEAWAYS_H + 14 + BOOKS_H + 12 + FOOTER_H + PAD;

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

  // ── HEADER BANNER (Artistic Topic-Varied Imsakiyah-Grade Filigree Header — NOT Always Green!) ──
  const pal = resolvePlainTopicPalette(s.intent);
  let y = PAD;
  const heroGrad = ctx.createLinearGradient(PAD, y, PAD + INNER_W, y + HEADER_H);
  heroGrad.addColorStop(0, pal.g0);
  heroGrad.addColorStop(0.56, pal.g1);
  heroGrad.addColorStop(1, pal.g2);
  drawRoundRect(ctx, PAD, y, INNER_W, HEADER_H, 20);
  ctx.fillStyle = heroGrad;
  ctx.fill();
  ctx.strokeStyle = pal.border;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Inner Imsakiyah-style hairline gold frame & subtle celestial orbital arc
  drawRoundRect(ctx, PAD + 8, y + 8, INNER_W - 16, HEADER_H - 16, 14);
  ctx.strokeStyle = 'rgba(245, 218, 154, 0.44)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.save();
  drawRoundRect(ctx, PAD, y, INNER_W, HEADER_H, 20);
  ctx.clip();
  ctx.strokeStyle = 'rgba(245, 218, 154, 0.16)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.arc(PAD + INNER_W - 220, y + 20, 128, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.arc(PAD + INNER_W - 220, y + 20, 82, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  const pillW = 248;
  const pillX = PAD + INNER_W - pillW - 24;
  const leftMaxW = pillX - (PAD + 26) - 20;

  ctx.fillStyle = pal.gold;
  drawAutoFitCanvasText(ctx, `✦  ASTRA NASKAH  ✦  ${s.editionTitle}`, PAD + 26, y + 36, leftMaxW, { weight: '800', baseSize: 12.8, minSize: 9.8 });

  ctx.fillStyle = '#ffffff';
  drawAutoFitCanvasText(ctx, s.subjectTitle, PAD + 26, y + 82, leftMaxW, { weight: '700', baseSize: 33, minSize: 19, family: 'Georgia, "Times New Roman", serif' });

  ctx.fillStyle = pal.sub;
  drawAutoFitCanvasText(ctx, `${s.dateDisplay}  ✦  ${s.editionSubtitle}`, PAD + 26, y + 116, leftMaxW, { weight: '500', baseSize: 14.5, minSize: 10.5 });

  drawRoundRect(ctx, pillX, y + 22, pillW, 108, 16);
  ctx.fillStyle = 'rgba(10, 15, 28, 0.36)';
  ctx.fill();
  ctx.strokeStyle = pal.gold;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = pal.gold;
  ctx.font = '800 31px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${s.score}%`, pillX + pillW / 2, y + 63);
  const tierSplit = splitTierLabelForPill(s.tierLabel);
  ctx.fillStyle = '#ffffff';
  if (tierSplit.sub) {
    drawAutoFitCanvasText(ctx, `✦ ${tierSplit.main}`, pillX + pillW / 2, y + 90, pillW - 22, { weight: '800', baseSize: 13, minSize: 10 });
    ctx.fillStyle = pal.sub;
    drawAutoFitCanvasText(ctx, tierSplit.sub, pillX + pillW / 2, y + 111, pillW - 22, { weight: '600', baseSize: 11.4, minSize: 9.5 });
  } else {
    drawAutoFitCanvasText(ctx, `✦ ${tierSplit.main}`, pillX + pillW / 2, y + 97, pillW - 22, { weight: '700', baseSize: 12.6, minSize: 9.8 });
  }
  ctx.textAlign = 'left';

  y += HEADER_H + 20;

  // ── LAYPERSON-FRIENDLY VISUAL DIAGRAMS (ONLY THOSE RELEVANT TO THE TOPIC!) ──
  if (hasAnyVis) {
    if (compassImg && rhythmImg) {
      const compW = Math.round(INNER_W * 0.42);
      const rhytW = INNER_W - compW - COL_GAP;
      ctx.drawImage(compassImg, PAD, y, compW, VISUALS_H);
      ctx.drawImage(rhythmImg, PAD + compW + COL_GAP, y, rhytW, VISUALS_H);
    } else if (compassImg) {
      const cw = Math.round(INNER_W * 0.56);
      ctx.drawImage(compassImg, PAD + Math.round((INNER_W - cw) / 2), y, cw, VISUALS_H);
    } else if (rhythmImg) {
      ctx.drawImage(rhythmImg, PAD, y, INNER_W, VISUALS_H);
    }
    y += VISUALS_H + 20;
  }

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
    drawAutoFitCanvasText(ctx, tk.k.toUpperCase(), cx + 20, cy + 28, HALF_W - 36, { weight: '800', baseSize: 12.6, minSize: 10 });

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
    drawAutoFitCanvasText(ctx, bk.bookLabel, PAD + 22, y + 30, INNER_W - 44, { weight: '800', baseSize: 12.2, minSize: 9.8 });

    ctx.fillStyle = '#112922';
    drawAutoFitCanvasText(ctx, bk.headline, PAD + 22, y + 55, INNER_W - 44, { weight: '700', baseSize: 19.5, minSize: 13.5, family: 'Georgia, "Times New Roman", serif' });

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
      ctx.arc(PAD + 30, py - 5, 3.1, 0, Math.PI * 2);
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

  const footMaxW = INNER_W - 208;
  ctx.fillStyle = '#133a30';
  drawAutoFitCanvasText(
    ctx,
    isEn
      ? 'ASTRA NASKAH — Light-Reading 4-Book Edition (Complete Crucial Insights, Zero Jargon)'
      : 'ASTRA NASKAH — Edisi Bahasa Ringan 4 Kitab (Inti Krusial Lengkap, Tanpa Istilah Kuno)',
    PAD,
    y + 40,
    footMaxW,
    { weight: '700', baseSize: 14, minSize: 10.5 }
  );
  ctx.fillStyle = '#4c655c';
  drawAutoFitCanvasText(
    ctx,
    isEn
      ? 'All destiny belongs solely to God Almighty — mundandr.github.io/astra-naskah'
      : 'Segala takdir, rezeki & keselamatan mutlak milik Allah SWT — mundandr.github.io/astra-naskah',
    PAD,
    y + 64,
    footMaxW,
    { weight: '500', baseSize: 13, minSize: 10 }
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
