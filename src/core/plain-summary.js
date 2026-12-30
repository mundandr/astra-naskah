// =========================================================================
// PLAIN-LANGUAGE 4-BOOK SUMMARY, PDF & PNG EXPORTER ("EDISI BAHASA MUDAH")
// Zero Archaic Jargon (NO "ari-ari", "naga", "mod 9", "lauh", "rakam", "wuku", "manzilah", "naḥs"!)
// Strict Isolation Preserved: All 4 Books remain clearly separated & faithful to their original intent!
// Distinct Visual Identity: Warm Botanical Emerald-Sage, Ivory Parchment & Burnished Honey-Gold
// Full Bilingual Support: Indonesian (ID) & Natural English (EN) + Lentera Sanad Prayers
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

// Translate the 9 physical-care points (Tajul Muluk p. 122) into crystal-clear everyday health care — ZERO "ari-ari" or archaic anatomy!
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
    id: 'Jaga kesehatan mulut serta kehati-hatian dalam bertutur kata agar selalu membawa kesejukan dan terhindar dari salah paham.',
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

// Strip ALL archaic terms, parenthetical citations, & cryptic labels so everyday readers grasp the meaning effortlessly!
export function stripArchaicJargon(text, isEn = false) {
  let s = String(text ?? '')
    .replace(/\s*\(hlm\.[^)]*\)/gi, '')
    .replace(/\s*\(No\.[^)]*\)/gi, '')
    .replace(/\s*\(Tabel[^)]*\)/gi, '')
    .replace(/\s*\[[^\]]*\]/g, '')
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
    .replace(/\bPancasuda\b/gi, isEn ? 'core character pattern' : 'pola watak dasar')
    .replace(/\bPal\s+Srigati\b/gi, isEn ? '6-year financial rhythm' : 'ritme rezeki 6-tahunan')
    .replace(/\bWuku\b/gi, isEn ? 'birth-week cycle' : 'siklus pekan lahir')
    .replace(/\bManzilah\b/gi, isEn ? 'lunar phase station' : 'posisi bulan lahir')
    .replace(/\bSa‘d\b|\bSa'd\b/gi, isEn ? 'Favorable' : 'Kondusif')
    .replace(/\bNaḥs\b|\bNahs\b/gi, isEn ? 'Needs Caution' : 'Perlu Kehati-hatian')
    .replace(/\bMumtazij\b/gi, isEn ? 'Balanced' : 'Seimbang')
    .replace(/\s*\(\s*\)/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .trim();
  return s;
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

function extractPlainSentence(raw, maxLen = 210, isEn = false) {
  const clean = stripArchaicJargon(raw, isEn);
  if (!clean) return '';
  const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
  let out = '';
  for (const sent of sentences) {
    if (out && (out.length + sent.length + 1) > maxLen) break;
    out = out ? `${out} ${sent}` : sent;
  }
  return out || clean.slice(0, maxLen).replace(/\s+\S*$/, '') + '.';
}

function summarizeHijriDayPlain(jafarDay, isEn = false) {
  const raw = String(jafarDay || '');
  const low = raw.toLowerCase();
  const hasGood = /baik|mulia|beruntung|rezeki|berfaedah|selamat|bahagia/.test(low);
  const hasCaution = /buruk|nahas|sakit|susah|celaka|kurang|jangan|hindari/.test(low);
  if (isEn) {
    if (hasGood && hasCaution) {
      return 'Your birth day blends positive energy for family, learning, or purposeful travel alongside a reminder not to rush high-risk commitments or contracts.';
    }
    if (hasGood) {
      return 'Your birth day carries encouraging momentum for honest work, family warmth, and purposeful journeys.';
    }
    return 'Your birth day serves as a gentle reminder to prepare thoroughly, consult trusted loved ones, and avoid hasty decisions.';
  }
  if (hasGood && hasCaution) {
    return 'Hari kelahiran membawa sisi baik untuk keluarga, kebaikan anak, atau perjalanan yang bermanfaat; sekaligus pengingat agar tidak tergesa mengambil keputusan besar atau perjalanan berisiko.';
  }
  if (hasGood) {
    return 'Hari kelahiran membawa suasana yang mendukung untuk usaha halal, keharmonisan keluarga, dan perjalanan yang membawa kebaikan.';
  }
  return 'Hari kelahiran menjadi pengingat yang baik untuk bersiap matang, bermusyawarah dengan keluarga, dan tidak tergesa-gesa dalam melangkah.';
}

/**
 * Builds a 100% Everyday Plain-Language Summary across all 4 Strictly Isolated Books!
 * ZERO archaic words ("ari-ari", "naga", "mod 9", "lauh", "wuku", "rakam", "pancasuda", "manzilah", "naḥs").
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

  // ── 1. KITAB A — BINTANG DUA BELAS (Plain Everyday Guidance) ──
  let bookA;
  if (isCouple) {
    const pA = bundle.kitabA.partnership.data;
    const isGoodPair = /baik|cocok|serasi|bahagia|kuat/i.test(`${pA.verdict} ${pA.text}`);
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 • BINTANG DUA BELAS (CLASSICAL NAME HARMONY)' : 'KITAB 1 • BINTANG DUA BELAS (KESERASIAN NAMA)',
      headline: isEn
        ? (isGoodPair ? 'Encouraging Name Compatibility & Warm Partnership' : 'Needs Patience & Open Heart in Communication')
        : (isGoodPair ? 'Nama Pasangan Cenderung Serasi & Saling Menguatkan' : 'Butuh Kesabaran & Komunikasi Terbuka Bersama'),
      points: isEn
        ? [
            { label: 'Core Reading', text: isGoodPair ? 'Both names show supportive chemistry for building a steady household together.' : 'Different temperaments may surface; gentle listening and mutual respect keep the bond strong.' },
            { label: 'Best Supporting Day', text: `Favorable day for family discussions or steps together: ${luckyDayClean}.` },
            { label: 'Practical Advice', text: 'Support each other’s honest work, stay transparent on household plans, and avoid letting minor ego linger.' },
          ]
        : [
            { label: 'Gambaran Utama', text: `${stripArchaicJargon(pA.verdict)} — ${extractPlainSentence(adaptTextForGender(pA.text, gender), 190)}` },
            { label: 'Hari Paling Mendukung', text: `Hari yang nyaman untuk urusan penting keluarga: ${luckyDayClean}.` },
            { label: 'Arahan Praktis', text: 'Saling menguatkan dalam mencari rezeki halal, jaga keterbukaan, dan selesaikan perbedaan dengan kepala dingin.' },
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
            { label: 'Catatan Kejujuran', text: 'Kitab pertama ini hanya dapat dihitung bila nama ibu kandung ikut diisi, sehingga bagian ini sengaja dikosongkan agar tidak keliru.' },
          ],
    };
  } else {
    const wealthPlain = extractPlainSentence(adaptTextForGender(det.wealth || '', gender), 175, false);
    const carePlain = extractPlainSentence(adaptTextForGender(det.enemies || det.health || '', gender), 175, false);
    bookA = {
      id: 'kitabA',
      accent: '#0f766e',
      softBg: '#ecfdf5',
      bookLabel: isEn ? 'BOOK 1 • BINTANG DUA BELAS (CHARACTER, WORK & CAUTION)' : 'KITAB 1 • BINTANG DUA BELAS (WATAK, REZEKI & HARI BAIK)',
      headline: isEn
        ? `Natural Disposition: ${b12.burj?.element === 'Api' ? 'Driven & Proactive' : b12.burj?.element === 'Tanah' ? 'Steady & Grounded' : b12.burj?.element === 'Angin' ? 'Communicative & Agile' : 'Warm & Empathetic'}`
        : `Pembawaan Diri: Pribadi yang ${b12.burj?.element === 'Api' ? 'Bersemangat & Tegas' : b12.burj?.element === 'Tanah' ? 'Tekun & Dapat Dipercaya' : b12.burj?.element === 'Angin' ? 'Luwes & Cerdas Bergaul' : 'Peka, Hangat & Tenang'}`,
      points: isEn
        ? [
            { label: 'Natural Strength', text: `Your core temperament is ${elemPlain}` },
            { label: 'Best Days & Direction', text: `Most supportive day: ${luckyDayClean}. Supportive direction: ${cleanDirection(sec.directions, true)}.${hasBadDay ? ` Stay extra calm and avoid rushing big commitments on ${badDayRaw}.` : ''}` },
            { label: 'Wealth & Social Care', text: 'Focus on honest, steady efforts and choose trustworthy partners; stay cautious of envy or hasty promises from people you barely know.' },
          ]
        : [
            { label: 'Kekuatan Watak', text: `Pembawaan alami Anda ${elemPlain}` },
            { label: 'Hari & Arah Mendukung', text: `Hari terbaik untuk memulai rencana: ${luckyDayClean}. Arah yang mendukung: ${cleanDirection(sec.directions, false)}.${hasBadDay ? ` Sebaiknya lebih tenang dan tidak tergesa pada hari ${badDayRaw}.` : ''}` },
            { label: 'Rezeki & Pergaulan', text: wealthPlain || 'Rezeki tumbuh baik melalui ketekunan dan amanah; hindari tergesa percaya pada janji yang belum jelas.' },
            ...(carePlain ? [{ label: 'Hal yang Perlu Dijaga', text: carePlain }] : []),
          ],
    };
  }

  // ── 2. KITAB B — TAJUL MULUK (Zero "ari-ari", Zero "naga", Zero "Lauh", Zero "Mod 9"!) ──
  let bookB;
  if (isCouple) {
    const jB = bundle.kitabB.jodohCelaka.data;
    const isStrongMatch = /baik|bahagia|kaya|harmonis|kasih/i.test(`${jB.pair.status} ${jB.pair.text}`);
    bookB = {
      id: 'kitabB',
      accent: '#047857',
      softBg: '#f0fdf4',
      bookLabel: isEn ? 'BOOK 2 • TAJUL MULUK (COUPLE DYNAMICS & WELLNESS)' : 'KITAB 2 • TAJUL MULUK (DINAMIKA PASANGAN & KESEHATAN)',
      headline: isEn
        ? (isStrongMatch ? 'Warm Affection & Supportive Household Energy' : 'Harmonious When Emotions Are Managed Gently')
        : (isStrongMatch ? 'Hubungan Cenderung Hangat & Saling Menyayangi' : 'Harmonis Bila Emosi & Komunikasi Dijaga Lembut'),
      points: isEn
        ? [
            { label: 'Relationship Tone', text: isStrongMatch ? 'Traditional compatibility shows supportive affection and strong mutual care when built on honesty.' : 'There can be occasional friction; prioritizing empathy and letting small disagreements go quickly protects the marriage.' },
            { label: 'Health Care Reminder', text: healthCareItem.en },
            { label: 'Supportive Direction', text: `When starting major family steps or journeys, starting from the ${goodStartDir} (heading toward ${startWorkDir}) is recommended, avoiding starting directly toward the ${avoidDir}.` },
          ]
        : [
            { label: 'Gambaran Hubungan', text: `${stripArchaicJargon(jB.pair.status)} — ${extractPlainSentence(jB.pair.text, 180)}` },
            { label: 'Perhatian Kesehatan', text: healthCareItem.id },
            { label: 'Arahan Arah Langkah', text: `Saat memulai urusan besar atau perjalanan keluarga, awali dari arah ${goodStartDir} (menuju ${startWorkDir}) dan hindari memulai langsung menghadap ke arah ${avoidDir}.` },
          ],
    };
  } else {
    const isStrongLife = Boolean(tmLauh?.isHayat);
    bookB = {
      id: 'kitabB',
      accent: '#047857',
      softBg: '#f0fdf4',
      bookLabel: isEn ? 'BOOK 2 • TAJUL MULUK (LIFE VITALITY, DIRECTION & HEALTH)' : 'KITAB 2 • TAJUL MULUK (DAYA HIDUP, ARAH & KESEHATAN)',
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
            ...(hasAnyParent ? [{ label: 'Health Care Focus', text: healthCareItem.en }] : []),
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
            ...(hasAnyParent ? [{ label: 'Perhatian Kesehatan Diri', text: healthCareItem.id }] : []),
            { label: 'Arah Terbaik Memulai Usaha', text: `Untuk memulai perjalanan atau langkah penting, awali dari arah ${goodStartDir} (mengarah ke ${startWorkDir}) dan hindari memulai langsung menghadap ke arah ${avoidDir}.` },
          ],
    };
  }

  // ── 3. KITAB C — BETALJEMUR ADAMMAKNA (Zero "Pal Srigati", Zero "Wuku", Zero "Rakam", Zero "Pancasuda"!) ──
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
            { label: 'Practical Home Guidance', text: 'Schedule major family talks calmly and avoid bringing work stress into private discussions.' },
            ...(topAkad ? [{ label: 'Nearest Harmonious Date', text: `Suggested date for family consideration: ${topAkad.isoDate} (combined harmony ${topAkad.score}%).` }] : []),
          ]
        : [
            { label: 'Watak Rumah Tangga', text: extractPlainSentence(`${mC.no22.desc} ${mC.no15.meaning}.`, 200) },
            { label: 'Hal yang Perlu Dijaga', text: 'Biasakan musyawarah terbuka soal keuangan rumah tangga, saling menghargai keluarga besar, dan utamakan kelembutan saat berbeda pendapat.' },
            ...(topAkad ? [{ label: 'Saran Hari Akad Terdekat', text: `Pilihan tanggal terdekat yang paling selaras: ${formatIndonesianDate(topAkad.isoDate)} (tingkat keselarasan ${topAkad.score}%).` }] : []),
          ],
    };
  } else {
    const jobClean = stripArchaicJargon(bp.wiji92?.job || '', false);
    const watakClean = extractPlainSentence(
      adaptTextForGender(`${bp.pancasuda104?.text || ''} ${bp.nabi116?.desc || ''}`, gender),
      210,
      false
    );
    bookC = {
      id: 'kitabC',
      accent: '#b45309',
      softBg: '#fffbeb',
      bookLabel: isEn ? 'BOOK 3 • BETALJEMUR ADAMMAKNA (CAREER, TEMPERAMENT & 6-YEAR RHYTHM)' : 'KITAB 3 • BETALJEMUR ADAMMAKNA (USAHA, WATAK & RITME REZEKI)',
      headline: isEn
        ? `Best Career Path & Peak Years (${peakRow ? `Age ${peakRow.ageStart}–${peakRow.ageEnd}` : 'Balanced Flow'})`
        : `Bidang Usaha Cocok & Masa Puncak Rezeki (${peakRow ? `Usia ${peakRow.ageStart}–${peakRow.ageEnd} Thn` : 'Stabil'})`,
      points: isEn
        ? [
            { label: 'Suitable Work & Enterprise', text: 'Thrives best in structured, trustworthy service, trade, education, or steady management where consistency builds lasting respect.' },
            { label: '6-Year Financial Rhythm', text: peakRow && lowRow ? `Most expansive growth window appears around ages ${peakRow.ageStart}–${peakRow.ageEnd} (score ${peakRow.score}/9); prepare savings and spend mindfully around ages ${lowRow.ageStart}–${lowRow.ageEnd} (score ${lowRow.score}/9).` : 'Financial rhythm flows steadily across 6-year life chapters.' },
            { label: 'Everyday Character Tip', text: 'Pair your natural diligence with calm emotional control and regular charity to keep blessings flowing smoothly.' },
          ]
        : [
            { label: 'Bidang Usaha Cocok', text: jobClean || 'Cocok pada usaha yang mengutamakan amanah, ketekunan, dan pelayanan yang baik.' },
            { label: 'Ritme Rezeki Tiap 6 Tahun', text: peakRow && lowRow ? `Fase paling lapang untuk melangkah & berkembang tampak pada usia ${peakRow.ageStart}–${peakRow.ageEnd} tahun (nilai ${peakRow.score}/9). Sementara menjelang usia ${lowRow.ageStart}–${lowRow.ageEnd} tahun (nilai ${lowRow.score}/9), perkuat tabungan dan kelola pengeluaran lebih hemat.` : 'Ritme rezeki berjalan stabil sepanjang fase kehidupan.' },
            { label: 'Watak & Sikap Harian', text: watakClean || 'Jaga ketekunan, kendalikan emosi saat tertekan, dan rutinkan sedekah untuk menjaga ketenangan hati.' },
          ],
    };
  }

  // ── 4. KITAB D — AL-BĪRŪNĪ (28 STASIUN BULAN — ZERO "Manzilah / Naḥs / Sa'd / Anwā'" Jargon!) ──
  const mzRating = mz?.sidereal?.rating || 'mumtazij';
  const mzStatusPlain = mzRating === 'saad'
    ? (isEn ? 'Highly Supportive & Calm Momentum' : 'Sangat Kondusif & Terbuka untuk Melangkah')
    : mzRating === 'nahs'
      ? (isEn ? 'Mindful Phase — Avoid Rushed Decisions' : 'Pengingat Kehati-hatian — Jangan Tergesa-gesa')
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
              { label: 'Core Guidance', text: stripArchaicJargon(mz.sidereal.guidanceEn, true) },
              { label: 'Natural Rhythm', text: `Moon illumination at birth was ${mz.pos.illuminationPct}% (${mz.pos.phaseEn}), symbolizing ${stripArchaicJargon(mz.sidereal.meaningEn, true).toLowerCase()}.` },
            ]
          : [
              { label: 'Arahan Praktis', text: stripArchaicJargon(mz.sidereal.guidanceId, false) },
              { label: 'Gambaran Suasana Lahir', text: `Cahaya Bulan saat lahir ${mz.pos.illuminationPct}% (${mz.pos.phaseId}), menggambarkan watak ${stripArchaicJargon(mz.sidereal.meaningId, false).toLowerCase()}.` },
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

  // ── OVERALL CLEAR 4-PILLAR ACTION CONCLUSION (Everyday Language!) ──
  const doaGuide = buildCompanionNarrativeAndWirid(bundle, { lang });
  const keyTakeaways = isEn
    ? [
        { k: 'Core Strength', v: hasMom ? `Your character is naturally ${elemPlain}` : 'Your strength lies in consistency, honesty, and building steady trust over time.' },
        { k: 'Best Timing & Direction', v: `Favorable day: ${luckyDayClean}. Start important steps from the ${goodStartDir} (avoid initiating facing ${avoidDir}).${peakRow ? ` Peak growth phase: ages ${peakRow.ageStart}–${peakRow.ageEnd}.` : ''}` },
        { k: 'Health & Mindful Habits', v: `${hasAnyParent ? healthCareItem.en : 'Maintain steady rest, balanced meals, and calm speech.'}${lowRow ? ` Build extra savings ahead of ages ${lowRow.ageStart}–${lowRow.ageEnd}.` : ''}` },
        { k: 'Heart & Daily Prayer', v: 'Treat these four classical readings as reflective heritage, never fixed fate. Pray sincerely, think clearly, and trust God Almighty with the outcome.' },
      ]
    : [
        { k: 'Kekuatan Utama Anda', v: hasMom ? `Pembawaan alami Anda ${elemPlain}` : 'Kekuatan utama Anda terletak pada ketekunan, sikap amanah, dan kemampuan membangun kepercayaan jangka panjang.' },
        { k: 'Hari, Arah & Masa Terbaik', v: `Hari paling mendukung: ${luckyDayClean}. Awali langkah besar dari arah ${goodStartDir} (hindari memulai langsung menghadap ${avoidDir}).${peakRow ? ` Masa paling lapang untuk berkembang: usia ${peakRow.ageStart}–${peakRow.ageEnd} tahun.` : ''}` },
        { k: 'Kesehatan & Kehati-hatian', v: `${hasAnyParent ? healthCareItem.id : 'Jaga pola istirahat teratur, kesehatan tubuh, dan kelembutan bertutur kata.'}${lowRow ? ` Siapkan tabungan lebih kuat menjelang usia ${lowRow.ageStart}–${lowRow.ageEnd} tahun.` : ''}` },
        { k: 'Ketenangan Hati & Doa', v: 'Jadikan catatan 4 kitab ini sebagai bahan renungan dan pengingat kehati-hatian—bukan penentu nasib. Tetap utamakan doa, ikhtiar halal, akal sehat, dan tawakal kepada Allah SWT.' },
      ];

  const dateDisplay = isCouple
    ? `${formatIndonesianDate(bundle.birthCal.gregorian.isoDate)} & ${formatIndonesianDate(bundle.partnerCal.gregorian.isoDate)}`
    : formatIndonesianDate((bundle.intent === 'hari-baik' ? bundle.targetCal : bundle.birthCal).gregorian.isoDate);

  return {
    lang,
    isEn,
    subjectTitle,
    dateDisplay,
    tierLabel: tierMeta[isEn ? 'en' : 'id'],
    score: ev.score,
    cardSerial: bundle.cardSerial || 'AN-PLAIN-0001',
    editionTitle: isEn ? 'PLAIN-LANGUAGE SUMMARY OF 4 CLASSICAL BOOKS' : 'KESIMPULAN BAHASA MUDAH — 4 KITAB KLASIK',
    editionSubtitle: isEn
      ? 'Everyday clear guidance with zero obscure terms — faithful to each book’s true meaning'
      : 'Arahan bahasa sehari-hari tanpa istilah kuno yang membingungkan — maksud asli tiap kitab tetap terjaga utuh',
    books: [bookA, bookB, bookC, bookD],
    keyTakeaways,
    wiridTitle: doaGuide.wiridTitle,
    wiridItems: doaGuide.wiridItems || [],
    sanadInfo: LENTERA_SANAD_INFO[isEn ? 'en' : 'id'],
  };
}

// =========================================================================
// ON-SCREEN SPECIAL WARM EMERALD-IVORY SUMMARY PANEL
// =========================================================================
export function renderPlainSummaryWebHtml(bundle, { lang = 'id' } = {}) {
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;
  return `
    <section class="plain-summary-showcase" aria-label="${esc(s.editionTitle)}">
      <div class="ps-head">
        <div class="ps-head-copy">
          <div class="ps-kicker">✦ ${esc(isEn ? 'EASY-TO-UNDERSTAND EDITION • ZERO CLASSICAL JARGON' : 'EDISI BAHASA MUDAH • TANPA ISTILAH KUNO')}</div>
          <h3 class="ps-title">${esc(s.editionTitle)}</h3>
          <p class="ps-sub">${esc(s.editionSubtitle)}</p>
        </div>
        <div class="ps-head-actions">
          <button id="btn-plain-pdf-inline" type="button" class="btn-plain-export is-pdf">
            <span>${isEn ? 'Print Plain PDF' : 'Cetak PDF Mudah'}</span>
          </button>
          <button id="btn-plain-png-inline" type="button" class="btn-plain-export is-png">
            <span>${isEn ? 'Save Plain PNG' : 'Simpan PNG Mudah'}</span>
          </button>
        </div>
      </div>

      <div class="ps-takeaways-grid">
        ${s.keyTakeaways
          .map(
            (tk, idx) => `<div class="ps-takeaway-card ps-tk-${idx + 1}">
              <div class="ps-tk-label">${esc(tk.k)}</div>
              <p class="ps-tk-text">${esc(tk.v)}</p>
            </div>`
          )
          .join('')}
      </div>

      <div class="ps-books-grid">
        ${s.books
          .map(
            (bk) => `<article class="ps-book-card" style="--ps-bk-accent:${bk.accent}">
              <div class="ps-bk-kicker">${esc(bk.bookLabel)}</div>
              <h4 class="ps-bk-headline">${esc(bk.headline)}</h4>
              <ul class="ps-bk-list">
                ${bk.points.map((pt) => `<li><strong>${esc(pt.label)}:</strong> ${esc(pt.text)}</li>`).join('')}
              </ul>
            </article>`
          )
          .join('')}
      </div>
    </section>
  `;
}

// =========================================================================
// DEDICATED WARM EMERALD-SAGE & IVORY PARCHMENT PDF ("PDF BAHASA MUDAH")
// =========================================================================
export function buildPlainSummaryPdfHtml(bundle, { lang = 'id' } = {}) {
  const s = buildPlain4BookSummary(bundle, { lang });
  const isEn = s.isEn;
  const barcodeSvg = renderPortableBarcodeSvg(s.cardSerial, {
    darkSurface: false,
    compact: true,
    editionText: isEn ? 'PLAIN ED.' : 'EDISI MUDAH',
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
    @page { size: A4 portrait; margin: 11mm 12mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      font-family: 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif;
      background: #faf8f3;
      color: #1c2b26;
      font-size: 9.7pt;
      line-height: 1.56;
    }
    .hero-banner {
      background: linear-gradient(125deg, #0b3b32 0%, #125849 58%, #1d6f5b 100%);
      color: #f8faf8;
      border-radius: 16px;
      padding: 16px 20px;
      border: 1.5px solid #c9a45c;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
    }
    .hb-kicker {
      font-size: 7.5pt;
      font-weight: 800;
      letter-spacing: 0.14em;
      color: #f3d799;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .hb-name {
      margin: 0;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 18pt;
      font-weight: 700;
      color: #ffffff;
      line-height: 1.18;
    }
    .hb-sub {
      margin: 5px 0 0;
      font-size: 8.6pt;
      color: #d7efe6;
    }
    .hb-pill {
      flex-shrink: 0;
      text-align: center;
      background: rgba(255, 255, 255, 0.12);
      border: 1.2px solid #f3d799;
      border-radius: 12px;
      padding: 8px 13px;
    }
    .hb-score { font-size: 16pt; font-weight: 800; color: #f3d799; line-height: 1.1; }
    .hb-tier { font-size: 7.6pt; font-weight: 700; color: #ffffff; margin-top: 2px; }

    .takeaways {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 9px;
      margin-bottom: 12px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .tk-box {
      background: #ffffff;
      border: 1.1px solid #cce3d8;
      border-left: 4px solid #0f766e;
      border-radius: 11px;
      padding: 9px 12px;
    }
    .tk-box.tk-2 { border-left-color: #c98a2c; }
    .tk-box.tk-3 { border-left-color: #c2594a; }
    .tk-box.tk-4 { border-left-color: #4338ca; }
    .tk-k {
      font-size: 7.6pt;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #0f5f53;
      margin-bottom: 3px;
    }
    .tk-box.tk-2 .tk-k { color: #9a6516; }
    .tk-box.tk-3 .tk-k { color: #a33e30; }
    .tk-box.tk-4 .tk-k { color: #3730a3; }
    .tk-v { margin: 0; font-size: 8.8pt; color: #243831; text-align: justify; }

    .book-card {
      background: #ffffff;
      border: 1.1px solid #d4e4dc;
      border-top: 3.5px solid var(--bk-accent, #0f766e);
      border-radius: 12px;
      padding: 11px 14px;
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .bk-kicker {
      font-size: 7.4pt;
      font-weight: 800;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--bk-accent, #0f766e);
      margin-bottom: 2px;
    }
    .bk-title {
      margin: 0 0 7px;
      font-family: Georgia, serif;
      font-size: 11.4pt;
      font-weight: 700;
      color: #132a23;
    }
    .bk-list { margin: 0; padding: 0 0 0 15px; }
    .bk-list li { margin-bottom: 4.5px; text-align: justify; color: #263b34; }
    .bk-list li:last-child { margin-bottom: 0; }

    .doa-wrap {
      background: #f2f8f5;
      border: 1.2px solid #b9dacb;
      border-radius: 12px;
      padding: 11px 14px;
      margin-top: 10px;
      margin-bottom: 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .doa-head {
      font-family: Georgia, serif;
      font-size: 10.6pt;
      font-weight: 700;
      color: #0d4a3e;
      margin: 0 0 8px;
    }
    .doa-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
    .doa-item {
      background: #ffffff;
      border: 1px solid #d4e4dc;
      border-radius: 9px;
      padding: 8px 10px;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .doa-lbl { font-size: 8.2pt; font-weight: 700; color: #0f5f53; margin-bottom: 4px; }
    .doa-ar {
      font-family: 'Amiri', 'Traditional Arabic', serif;
      font-size: 12.2pt;
      line-height: 1.9;
      text-align: right;
      color: #0f2922;
      margin: 4px 0;
    }
    .doa-tr { font-size: 8pt; color: #364d45; margin-top: 3px; text-align: justify; }

    .foot-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      border-top: 1.2px solid #cbe0d5;
      padding-top: 8px;
      margin-top: 8px;
      font-size: 7.7pt;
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

  <section class="takeaways">
    ${s.keyTakeaways
      .map(
        (tk, idx) => `<div class="tk-box tk-${idx + 1}">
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
          ${bk.points.map((pt) => `<li><strong>${esc(pt.label)}:</strong> ${esc(pt.text)}</li>`).join('')}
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
      <strong>ASTRA NASKAH</strong> — ${esc(isEn ? 'Plain-Language 4-Book Edition (Zero Jargon, Strictly Isolated per Book)' : 'Edisi Bahasa Mudah 4 Kitab (Tanpa Istilah Kuno, Tetap Terpisah Per Kitab)')}<br/>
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
// DEDICATED WARM EMERALD-IVORY POSTER PNG ("PNG BAHASA MUDAH")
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

  const W = 1240;
  const PAD = 44;
  const INNER_W = W - PAD * 2;
  const COL_GAP = 18;
  const HALF_W = (INNER_W - COL_GAP) / 2;

  const measureCanvas = document.createElement('canvas');
  const mCtx = measureCanvas.getContext('2d');

  // 1. Measure 4 Key Takeaway Cards (2×2 grid)
  const measuredTakeaways = s.keyTakeaways.map((tk) => {
    mCtx.font = '400 15.2px "Segoe UI", Arial, sans-serif';
    const lines = wrapCanvasLines(mCtx, tk.v, HALF_W - 44, 6);
    const h = 48 + lines.length * 22 + 18;
    return { ...tk, lines, h };
  });
  const tkRow1H = Math.max(measuredTakeaways[0]?.h || 96, measuredTakeaways[1]?.h || 96);
  const tkRow2H = Math.max(measuredTakeaways[2]?.h || 96, measuredTakeaways[3]?.h || 96);

  // 2. Measure 4 Strictly Isolated Book Cards (full-width stacked for effortless phone readability!)
  const measuredBooks = s.books.map((bk) => {
    const pts = bk.points.map((pt) => {
      mCtx.font = '400 15.4px "Segoe UI", Arial, sans-serif';
      const lines = wrapCanvasLines(mCtx, `${pt.label}: ${pt.text}`, INNER_W - 68, 6);
      return { ...pt, lines, h: lines.length * 22.5 + 8 };
    });
    const totalH = 74 + pts.reduce((a, p) => a + p.h, 0) + 18;
    return { ...bk, pts, totalH };
  });

  const HEADER_H = 158;
  const TAKEAWAYS_H = tkRow1H + tkRow2H + 16;
  const BOOKS_H = measuredBooks.reduce((a, b) => a + b.totalH + 16, 0);
  const FOOTER_H = 92;
  const H = PAD + HEADER_H + 22 + TAKEAWAYS_H + 24 + BOOKS_H + 12 + FOOTER_H + PAD;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = Math.ceil(H);
  const ctx = canvas.getContext('2d');

  // Warm Botanical Ivory-Sage Canvas Backdrop (Distinct from dark midnight classical card!)
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, '#faf7f0');
  bgGrad.addColorStop(0.5, '#f2f8f5');
  bgGrad.addColorStop(1, '#f7f4ec');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Outer fine gold-sage museum frame
  ctx.strokeStyle = '#b9d6c8';
  ctx.lineWidth = 2;
  drawRoundRect(ctx, 18, 18, W - 36, H - 36, 24);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.45)';
  ctx.lineWidth = 1;
  drawRoundRect(ctx, 26, 26, W - 52, H - 52, 20);
  ctx.stroke();

  // ── HEADER BANNER (Deep Botanical Emerald + Burnished Honey-Gold) ──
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
  ctx.font = '800 13px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`✦  ASTRA NASKAH  •  ${s.editionTitle}`, PAD + 28, y + 36);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 34px Georgia, "Times New Roman", serif';
  ctx.fillText(s.subjectTitle.slice(0, 42), PAD + 28, y + 84);

  ctx.fillStyle = '#d7efe6';
  ctx.font = '500 15px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${s.dateDisplay}  ✦  ${s.editionSubtitle}`.slice(0, 96), PAD + 28, y + 118);

  // Score Pill on Right
  const pillW = 214;
  const pillX = PAD + INNER_W - pillW - 24;
  drawRoundRect(ctx, pillX, y + 30, pillW, 96, 16);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.fill();
  ctx.strokeStyle = '#f5da9a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5da9a';
  ctx.font = '800 32px "Segoe UI", Arial, sans-serif';
  ctx.fillText(`${s.score}%`, pillX + pillW / 2, y + 74);
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 12.5px "Segoe UI", Arial, sans-serif';
  ctx.fillText(s.tierLabel.slice(0, 26), pillX + pillW / 2, y + 102);
  ctx.textAlign = 'left';

  y += HEADER_H + 22;

  // ── 4 KEY TAKEAWAY CARDS (2×2 Grid) ──
  const tkColors = ['#0f766e', '#c98a2c', '#c2594a', '#4338ca'];
  const drawTkCard = (tk, idx, cx, cy, ch) => {
    drawRoundRect(ctx, cx, cy, HALF_W, ch, 14);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#cde2d8';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawRoundRect(ctx, cx, cy + 12, 5.5, ch - 24, 3);
    ctx.fillStyle = tkColors[idx % tkColors.length];
    ctx.fill();

    ctx.fillStyle = tkColors[idx % tkColors.length];
    ctx.font = '800 13px "Segoe UI", Arial, sans-serif';
    ctx.fillText(tk.k.toUpperCase(), cx + 22, cy + 30);

    ctx.fillStyle = '#20362f';
    ctx.font = '400 15.2px "Segoe UI", Arial, sans-serif';
    let ly = cy + 54;
    for (const line of tk.lines) {
      ctx.fillText(line, cx + 22, ly);
      ly += 22;
    }
  };
  drawTkCard(measuredTakeaways[0], 0, PAD, y, tkRow1H);
  drawTkCard(measuredTakeaways[1], 1, PAD + HALF_W + COL_GAP, y, tkRow1H);
  y += tkRow1H + 16;
  drawTkCard(measuredTakeaways[2], 2, PAD, y, tkRow2H);
  drawTkCard(measuredTakeaways[3], 3, PAD + HALF_W + COL_GAP, y, tkRow2H);
  y += tkRow2H + 24;

  // ── 4 STRICTLY ISOLATED PLAIN-LANGUAGE BOOK CARDS ──
  for (const bk of measuredBooks) {
    drawRoundRect(ctx, PAD, y, INNER_W, bk.totalH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = '#cfe1d8';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Top color bar
    drawRoundRect(ctx, PAD, y, INNER_W, 6, 4);
    ctx.fillStyle = bk.accent;
    ctx.fill();

    ctx.fillStyle = bk.accent;
    ctx.font = '800 12.5px "Segoe UI", Arial, sans-serif';
    ctx.fillText(bk.bookLabel, PAD + 24, y + 32);

    ctx.fillStyle = '#112922';
    ctx.font = '700 20px Georgia, "Times New Roman", serif';
    ctx.fillText(bk.headline, PAD + 24, y + 58);

    let py = y + 84;
    for (const pt of bk.pts) {
      ctx.fillStyle = bk.accent;
      ctx.beginPath();
      ctx.arc(PAD + 30, py - 5, 3.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#243a33';
      ctx.font = '400 15.4px "Segoe UI", Arial, sans-serif';
      for (let i = 0; i < pt.lines.length; i++) {
        ctx.fillText(pt.lines[i], PAD + 44, py);
        py += 22.5;
      }
      py += 8;
    }
    y += bk.totalH + 16;
  }

  // ── FOOTER + PORTABLE BARCODE ──
  const barcodeSvg = renderPortableBarcodeSvg(s.cardSerial, {
    darkSurface: false,
    compact: true,
    editionText: isEn ? 'PLAIN ED.' : 'EDISI MUDAH',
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
      ? 'ASTRA NASKAH — Plain-Language 4-Book Edition (Zero Jargon, Faithful to Each Book)'
      : 'ASTRA NASKAH — Edisi Bahasa Mudah 4 Kitab (Tanpa Istilah Kuno, Tetap Terpisah Per Kitab)',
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
  const fileName = `Astra-Naskah-${safeName}-${isEn ? 'Plain-Summary' : 'Bahasa-Mudah'}.png`;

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
