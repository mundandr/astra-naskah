// Core Deterministic Transliteration Helpers (Latin <-> Jawi/Arabic & Latin -> Aksara Jawa Nglegena)
// NOTE: Contains ZERO letter-value weights! Each kitab plugin applies its OWN isolated weight table.

export const AKSARA_JAWA_ORDER = [
  { key: 'ha', glyph: 'ꦲ', label: 'Ha' },
  { key: 'na', glyph: 'ꦤ', label: 'Na' },
  { key: 'ca', glyph: 'ꦕ', label: 'Ca' },
  { key: 'ra', glyph: 'ꦫ', label: 'Ra' },
  { key: 'ka', glyph: 'ꦏ', label: 'Ka' },
  { key: 'da', glyph: 'ꦢ', label: 'Da' },
  { key: 'ta', glyph: 'ꦠ', label: 'Ta' },
  { key: 'sa', glyph: 'ꦱ', label: 'Sa' },
  { key: 'wa', glyph: 'ꦮ', label: 'Wa' },
  { key: 'la', glyph: 'ꦭ', label: 'La' },
  { key: 'pa', glyph: 'ꦥ', label: 'Pa' },
  { key: 'dha', glyph: 'ꦝ', label: 'Dha' },
  { key: 'ja', glyph: 'ꦗ', label: 'Ja' },
  { key: 'ya', glyph: 'ꦪ', label: 'Ya' },
  { key: 'nya', glyph: 'ꦚ', label: 'Nya' },
  { key: 'ma', glyph: 'ꦩ', label: 'Ma' },
  { key: 'ga', glyph: 'ꦒ', label: 'Ga' },
  { key: 'ba', glyph: 'ꦧ', label: 'Ba' },
  { key: 'tha', glyph: 'ꦛ', label: 'Tha' },
  { key: 'nga', glyph: 'ꦔ', label: 'Nga' },
];

export const AKSARA_GLYPH_MAP = Object.fromEntries(AKSARA_JAWA_ORDER.map((a) => [a.key, a.glyph]));

// Canonical Arabic/Jawi spellings for famous worked examples & common Indonesian/Malay names
// Ensures 100% deterministic zero-drift matching across runs & AI training records.
export const KNOWN_JAWI_NAMES = Object.freeze({
  muhammad: 'محمد',
  mohammad: 'محمد',
  mohamad: 'محمد',
  ahmad: 'احمد',
  achmad: 'احمد',
  ibrahim: 'ابراهيم',
  ismail: 'اسماعيل',
  sulaiman: 'سليمان',
  yusuf: 'يوسف',
  yusup: 'يوسف',
  jusuf: 'يوسف',
  bacharuddin: 'بحرالدين',
  baharuddin: 'بحرالدين',
  wahid: 'واحد',
  nyoman: 'ڽومن',
  ali: 'علي',
  husain: 'حسين',
  husein: 'حسين',
  husin: 'حسين',
  hasan: 'حسن',
  hasanah: 'حسنه',
  sadah: 'سعده',
  saadah: 'سعده',
  usman: 'عثمان',
  utsman: 'عثمان',
  salim: 'سالم',
  hajar: 'هجر',
  daud: 'داؤد',
  dawud: 'داؤد',
  jalut: 'جالوت',
  musa: 'موسى',
  firaun: 'فرعون',
  fatimah: 'فاطمه',
  aisyah: 'عائشه',
  khadijah: 'خديجه',
  aminah: 'امنه',
  maryam: 'مريم',
  siti: 'سيتي',
  agung: 'اݢوڠ',
  munandar: 'مونندر',
  maslinda: 'مسليندا',
  budi: 'بودي',
  andi: 'اندي',
  putri: 'ڤوتري',
  rizki: 'رزقي',
  rizky: 'رزقي',
  dewi: 'ديوي',
  sri: 'سري',
  soekarno: 'سوكارنو',
  habibie: 'حبيبي',
  kartini: 'كارتيني',
  ngasirah: 'ڠاسيره',
  tesla: 'تيسلا',
  nikola: 'نيكولا',
  chairil: 'خيريل',
  anwar: 'انور',
  saleha: 'صالحه',
  solichah: 'صالحه',
  tuti: 'توتي',
  marini: 'ماريني',
  rahmat: 'رحمة',
  hidayat: 'هداية',
  nur: 'نور',
  nurul: 'نورول',
  wahyu: 'وحي',
  umar: 'عمر',
  abubakar: 'ابوبكر',
  abdullah: 'عبدالله',
  abdurrahman: 'عبدالرحمن',
  sudargo: 'سودارݢو',
  satimah: 'ستيمه',
  surono: 'سورونو',
  martiyah: 'مارتيه',
  marno: 'مارنو',
  dini: 'ديني',
  sukirna: 'سوكيرنا',
  suradaya: 'سورادايا',
  surajaya: 'سوراجايا',
});

/**
 * Normalize a Latin name key for canonical registry lookups.
 */
export function normalizeNameKey(name) {
  return String(name || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/['`’.,\-_]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Check if string already contains Arabic / Jawi script characters.
 */
export function hasArabicScript(text) {
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(String(text || ''));
}

/**
 * Deterministic Latin -> Jawi/Arabic transliterator.
 * Uses KNOWN_JAWI_NAMES per token first, then falls back to systematic Malay Jawi phonetics.
 * Always returns `{ script, isKnownCanonical, notes }` so UI can flag `ENHANCEMENT` if phonetic fallback was used.
 */
export function latinToJawi(input) {
  const raw = String(input || '').trim();
  if (!raw) return { script: '', isKnownCanonical: true, method: 'empty' };
  if (hasArabicScript(raw)) {
    return { script: raw, isKnownCanonical: true, method: 'native-script' };
  }

  const wholeKey = normalizeNameKey(raw).replace(/\s+/g, '');
  if (KNOWN_JAWI_NAMES[wholeKey]) {
    return { script: KNOWN_JAWI_NAMES[wholeKey], isKnownCanonical: true, method: 'canonical-dict' };
  }

  const words = normalizeNameKey(raw).split(' ').filter(Boolean);
  let allKnown = true;
  const converted = words.map((w) => {
    if (KNOWN_JAWI_NAMES[w]) return KNOWN_JAWI_NAMES[w];
    allKnown = false;
    return phoneticWordToJawi(w);
  });

  return {
    script: converted.join(' '),
    isKnownCanonical: allKnown,
    method: allKnown ? 'canonical-dict' : 'phonetic-jawi',
  };
}

function phoneticWordToJawi(word) {
  let out = '';
  let i = 0;
  const n = word.length;
  while (i < n) {
    const two = word.slice(i, i + 2);
    const ch = word[i];

    // Digraphs first
    if (two === 'ng') { out += 'ڠ'; i += 2; continue; }
    if (two === 'ny') { out += 'ڽ'; i += 2; continue; }
    if (two === 'sy' || two === 'sh') { out += 'ش'; i += 2; continue; }
    if (two === 'kh') { out += 'خ'; i += 2; continue; }
    if (two === 'gh') { out += 'غ'; i += 2; continue; }
    if (two === 'dz' || two === 'dh') { out += 'ذ'; i += 2; continue; }
    if (two === 'ts' || two === 'th') { out += 'ث'; i += 2; continue; }
    if (two === 'ch') { out += 'چ'; i += 2; continue; }

    // Single letters
    switch (ch) {
      case 'a': {
        // Authentic Classical Jawi / Kitab Bintang 12 rule:
        // Initial 'a' -> ا; final 'a' -> ا; OPEN syllable 'a' (followed by consonant+vowel or vowel) -> ا;
        // CLOSED syllable short 'a' (C+a+C at word end or before consonant cluster, e.g. -nan-, -dar, -man) -> OMITTED!
        const next1 = word[i + 1] || '';
        const next2 = word[i + 2] || '';
        const isClosedCoda = Boolean(
          i > 0 &&
          isConsonant(next1) &&
          (!next2 || isConsonant(next2))
        );
        if (i === 0 || i === n - 1 || !isClosedCoda) out += 'ا';
        break;
      }
      case 'e':
        // Schwa often omitted in Jawi except initial; keep ي if final or front vowel
        if (i === 0) out += 'ا';
        else if (i === n - 1) out += 'ي';
        break;
      case 'i': out += i === 0 ? 'اي' : 'ي'; break;
      case 'o':
      case 'u': out += i === 0 ? 'او' : 'و'; break;
      case 'b': out += 'ب'; break;
      case 'c': out += 'چ'; break;
      case 'd': out += 'د'; break;
      case 'f': out += 'ف'; break;
      case 'g': out += 'ݢ'; break;
      case 'h': out += 'ه'; break;
      case 'j': out += 'ج'; break;
      case 'k': out += 'ك'; break;
      case 'l': out += 'ل'; break;
      case 'm': out += 'م'; break;
      case 'n': out += 'ن'; break;
      case 'p': out += 'ڤ'; break;
      case 'q': out += 'ق'; break;
      case 'r': out += 'ر'; break;
      case 's': out += 'س'; break;
      case 't': out += 'ت'; break;
      case 'v': out += 'ف'; break;
      case 'w': out += 'و'; break;
      case 'x': out += 'كس'; break;
      case 'y': out += 'ي'; break;
      case 'z': out += 'ز'; break;
      default: break;
    }
    i++;
  }
  return out;
}

export const KNOWN_TAJUL_ARABIC_NAMES = Object.freeze({
  agung: 'اغونغ',
  putri: 'فوتري',
  sudargo: 'سودارغو',
});

const JAWI_ONLY_REGEX = /[ݢگڠڤچڽ]/;

/**
 * Deterministic Latin -> Pure 28-Letter Arabic Mashriqi Orthography for Kitab B (Tajul Muluk).
 * Tajul Muluk ONLY defines the 28 standard Arabic Abjad letters (no Jawi ݢ/ڠ/ڤ/چ/ڽ).
 * - If a name uses only the 28 standard Arabic letters (e.g., Maslinda, Munandar, Muhammad, Siti),
 *   its spelling is IDENTICAL to latinToJawi (`adaptedFromJawi: false`).
 * - If a name contains Nusantara phonemes absent from the 28 Arabic letters (g, ng, p, c, ny),
 *   it converts them to standard 28-letter Arabic phonetic orthography (g->غ, ng->نغ, p->ف, c->تش, ny->ني)
 *   so ZERO letters silently drop to 0 and ZERO weights are borrowed from Kitab A!
 */
export function latinToTajulArabic(input) {
  const raw = String(input || '').trim();
  if (!raw) return { script: '', isKnownCanonical: true, adaptedFromJawi: false, adaptations: [], method: 'empty' };

  if (hasArabicScript(raw)) {
    const hasJawiOnly = JAWI_ONLY_REGEX.test(raw);
    if (!hasJawiOnly) {
      return { script: raw, isKnownCanonical: true, adaptedFromJawi: false, adaptations: [], method: 'native-arabic-28' };
    }
    const adapted = raw
      .replace(/ڠ/g, 'نغ')
      .replace(/[ݢگ]/g, 'غ')
      .replace(/ڤ/g, 'ف')
      .replace(/چ/g, 'تش')
      .replace(/ڽ/g, 'ني');
    return {
      script: adapted,
      isKnownCanonical: false,
      adaptedFromJawi: true,
      adaptations: ['Jawi→Arab 28'],
      method: 'jawi-to-arabic-28',
    };
  }

  const wholeKey = normalizeNameKey(raw).replace(/\s+/g, '');
  if (KNOWN_TAJUL_ARABIC_NAMES[wholeKey]) {
    return {
      script: KNOWN_TAJUL_ARABIC_NAMES[wholeKey],
      isKnownCanonical: true,
      adaptedFromJawi: true,
      adaptations: ['Adaptasi 28 huruf Arab'],
      method: 'canonical-arabic-28',
    };
  }
  if (KNOWN_JAWI_NAMES[wholeKey] && !JAWI_ONLY_REGEX.test(KNOWN_JAWI_NAMES[wholeKey])) {
    return {
      script: KNOWN_JAWI_NAMES[wholeKey],
      isKnownCanonical: true,
      adaptedFromJawi: false,
      adaptations: [],
      method: 'canonical-dict',
    };
  }

  const words = normalizeNameKey(raw).split(' ').filter(Boolean);
  let allKnown = true;
  let adaptedFromJawi = false;
  const adaptations = new Set();

  const converted = words.map((w) => {
    if (KNOWN_TAJUL_ARABIC_NAMES[w]) {
      adaptedFromJawi = true;
      adaptations.add(`${w}→${KNOWN_TAJUL_ARABIC_NAMES[w]}`);
      return KNOWN_TAJUL_ARABIC_NAMES[w];
    }
    if (KNOWN_JAWI_NAMES[w] && !JAWI_ONLY_REGEX.test(KNOWN_JAWI_NAMES[w])) {
      return KNOWN_JAWI_NAMES[w];
    }
    allKnown = false;
    const res = phoneticWordToTajulArabic(w);
    if (res.adapted) {
      adaptedFromJawi = true;
      res.notes.forEach((n) => adaptations.add(n));
    }
    return res.script;
  });

  return {
    script: converted.join(' '),
    isKnownCanonical: allKnown,
    adaptedFromJawi,
    adaptations: [...adaptations],
    method: adaptedFromJawi ? 'phonetic-arabic-28' : (allKnown ? 'canonical-dict' : 'phonetic-jawi'),
  };
}

function phoneticWordToTajulArabic(word) {
  let out = '';
  let i = 0;
  const n = word.length;
  let adapted = false;
  const notes = [];

  while (i < n) {
    const two = word.slice(i, i + 2);
    const ch = word[i];

    // Digraphs first (pure 28 Arabic letters ONLY!)
    if (two === 'ng') { out += 'نغ'; adapted = true; notes.push('ng→نغ'); i += 2; continue; }
    if (two === 'ny') { out += 'ني'; adapted = true; notes.push('ny→ني'); i += 2; continue; }
    if (two === 'sy' || two === 'sh') { out += 'ش'; i += 2; continue; }
    if (two === 'kh') { out += 'خ'; i += 2; continue; }
    if (two === 'gh') { out += 'غ'; i += 2; continue; }
    if (two === 'dz' || two === 'dh') { out += 'ذ'; i += 2; continue; }
    if (two === 'ts' || two === 'th') { out += 'ث'; i += 2; continue; }
    if (two === 'ch') { out += 'تش'; adapted = true; notes.push('ch→تش'); i += 2; continue; }

    switch (ch) {
      case 'a': {
        const next1 = word[i + 1] || '';
        const next2 = word[i + 2] || '';
        const isClosedCoda = Boolean(i > 0 && isConsonant(next1) && (!next2 || isConsonant(next2)));
        if (i === 0 || i === n - 1 || !isClosedCoda) out += 'ا';
        break;
      }
      case 'e':
        if (i === 0) out += 'ا';
        else if (i === n - 1) out += 'ي';
        break;
      case 'i': out += i === 0 ? 'اي' : 'ي'; break;
      case 'o':
      case 'u': out += i === 0 ? 'او' : 'و'; break;
      case 'b': out += 'ب'; break;
      case 'c': out += 'تش'; adapted = true; notes.push('c→تش'); break;
      case 'd': out += 'د'; break;
      case 'f': out += 'ف'; break;
      case 'g': out += 'غ'; adapted = true; notes.push('g→غ'); break;
      case 'h': out += 'ه'; break;
      case 'j': out += 'ج'; break;
      case 'k': out += 'ك'; break;
      case 'l': out += 'ل'; break;
      case 'm': out += 'م'; break;
      case 'n': out += 'ن'; break;
      case 'p': out += 'ف'; adapted = true; notes.push('p→ف'); break;
      case 'q': out += 'ق'; break;
      case 'r': out += 'ر'; break;
      case 's': out += 'س'; break;
      case 't': out += 'ت'; break;
      case 'v': out += 'ف'; break;
      case 'w': out += 'و'; break;
      case 'x': out += 'كس'; break;
      case 'y': out += 'ي'; break;
      case 'z': out += 'ز'; break;
      default: break;
    }
    i++;
  }
  return { script: out, adapted, notes };
}

/**
 * Extract the default Nama Masyhur (calling name) per Kitab Bintang Dua Belas hlm. 3:
 * "adapun Haji dan Tengku dan Si tiada dikira jumlah nama; dan jika bagi seseorang dua nama,
 *  maka yang dipakai namanya yang termasyhur sahaja, tiada lain."
 * Strips honorifics/titles and picks the primary first calling word when a multi-word full name is given.
 * Used EXCLUSIVELY by Kitab A (Bintang Dua Belas) — NEVER alters Kitab B or Kitab C full names!
 */
const HONORIFIC_PREFIXES = new Set([
  'h', 'hj', 'haji', 'hajjah', 'tengku', 'teuku', 'tgk', 'si',
  'dr', 'drs', 'dra', 'prof', 'ir', 'kh', 'ust', 'ustadz', 'ustadzah',
  'raden', 'r', 'ra', 'rm', 'kph', 'krh', 'ki', 'nyai', 'mas', 'mbak', 'bang', 'pak', 'bu', 'ibu', 'bapak',
]);

export function extractDefaultFamousName(fullName) {
  const raw = String(fullName || '').trim();
  if (!raw) return { famous: '', autoExtracted: false, strippedTitles: [] };
  if (hasArabicScript(raw)) {
    const parts = raw.split(/\s+/).filter(Boolean);
    return { famous: parts[0] || raw, autoExtracted: parts.length > 1, strippedTitles: [] };
  }
  const tokens = raw
    .replace(/,/g, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const strippedTitles = [];
  const kept = [];
  for (const tok of tokens) {
    const clean = tok.toLowerCase().replace(/[^a-z]/g, '');
    if (kept.length === 0 && HONORIFIC_PREFIXES.has(clean)) {
      strippedTitles.push(tok);
      continue;
    }
    // Skip trailing academic degrees like S.H., M.Pd., Ph.D.
    if (kept.length > 0 && (/^[A-Z]\.[A-Za-z.]+$/.test(tok) || /^(sh|mh|se|mm|spd|mpd|skom|mkom|st|mt|msi|phd)$/i.test(clean))) {
      strippedTitles.push(tok);
      continue;
    }
    kept.push(tok);
  }
  if (!kept.length) return { famous: raw, autoExtracted: false, strippedTitles };
  const primary = kept[0];
  return {
    famous: primary,
    autoExtracted: kept.length > 1 || strippedTitles.length > 0,
    strippedTitles,
  };
}

/**
 * Resolve BOTH orthographic scripts side-by-side so UI shows 2 boxes ONLY when they actually differ!
 */
export function resolveDualScripts(input) {
  const jawi = latinToJawi(input);
  const tajul = latinToTajulArabic(input);
  return {
    jawi,
    tajul,
    differs: Boolean(jawi.script && tajul.script && jawi.script !== tajul.script),
  };
}

function isConsonant(c) {
  return Boolean(c && !'aeiou'.includes(c));
}

// Known exact Javanese Aksara Nglegena decompositions verified against Betaljemur worked examples
export const KNOWN_AKSARA_NAMES = Object.freeze({
  sudargo: ['sa', 'da', 'ga'],          // Betaljemur No. 18 p.15: sa(9) + ga(2) = 11 -> 2 (layar -r omitted)
  satimah: ['sa', 'ta', 'ma'],          // Betaljemur No. 18 p.15: sa(9) + ma(4) = 13 -> 4 (wignyan -h omitted)
  surono: ['sa', 'ra', 'na'],           // Betaljemur No. 19 p.15: sa(3) + na(3) = 6
  martiyah: ['ma', 'ta', 'ya'],         // Betaljemur No. 19 p.15: ma(5) + ya(8) = 13 (layar -r & wignyan -h omitted)
  marno: ['ma', 'na'],                  // Betaljemur No. 20 p.16: ma(16)
  dini: ['da', 'na'],                   // Betaljemur No. 20 p.16: da(6)
  sukirna: ['sa', 'ka', 'na'],          // Betaljemur No. 65 p.42: sa(8)+ka(5)+na(2) = 15 (layar -r omitted!)
  suradaya: ['sa', 'ra', 'da', 'ya'],   // Betaljemur No. 114 p.79: sa(11) + ya(18) = 29
  surajaya: ['sa', 'ra', 'ja', 'ya'],   // Betaljemur No. 167 p.135: sa(8) .. ya(14)
  karangnangka: ['ka', 'ra', 'na', 'ka'], // Betaljemur No. 167 p.135: ka(5) .. ka(5)
  kajoran: ['ka', 'ja', 'ra', 'na'],    // Betaljemur No. 270 p.212: ka(5)
});

const GLYPH_TO_KEY = Object.fromEntries(AKSARA_JAWA_ORDER.map((a) => [a.glyph, a.key]));

/**
 * Parse a Latin name OR Unicode Aksara Jawa string into its array of 20 Hanacaraka nglegena keys.
 * Strictly honors Javanese sandhangan orthography proven across Betaljemur Adammakna:
 *   - Coda -r (before consonant or word-end) = sandhangan layar (NOT aksara 'ra')
 *   - Coda -h (before consonant or word-end) = sandhangan wignyan (NOT aksara 'ha')
 *   - Coda -ng (before consonant or word-end) = sandhangan cecak (NOT aksara 'nga')
 *   - Initial vowel (a/i/u/e/o) = aksara 'ha'
 *   - Nasal homorganic clusters (nd/nt/nc/nj/mp/mb) follow standard Javanese syllable onset/pasangan;
 *     note: nasal before consonant at word end or sandhangan is handled cleanly.
 */
export function parseAksaraJawaNglegena(input) {
  const raw = String(input || '').trim();
  if (!raw) return { keys: [], glyphs: '', isKnownCanonical: true, method: 'empty' };

  // Check if user passed Unicode Javanese script (U+A980..U+A9DF)
  if (/[\uA980-\uA9DF]/.test(raw)) {
    const keys = [];
    for (const ch of raw) {
      if (GLYPH_TO_KEY[ch]) keys.push(GLYPH_TO_KEY[ch]);
    }
    return {
      keys,
      glyphs: keys.map((k) => AKSARA_GLYPH_MAP[k]).join(''),
      isKnownCanonical: true,
      method: 'native-aksara',
    };
  }

  // Check if user passed comma-separated explicit keys e.g. "sa, da, ga"
  if (raw.includes(',')) {
    const validSet = new Set(AKSARA_JAWA_ORDER.map((a) => a.key));
    const parts = raw.toLowerCase().split(',').map((s) => s.trim()).filter((s) => validSet.has(s));
    if (parts.length > 0) {
      return {
        keys: parts,
        glyphs: parts.map((k) => AKSARA_GLYPH_MAP[k]).join(''),
        isKnownCanonical: true,
        method: 'explicit-keys',
      };
    }
  }

  const normKey = normalizeNameKey(raw).replace(/\s+/g, '');
  if (KNOWN_AKSARA_NAMES[normKey]) {
    const keys = [...KNOWN_AKSARA_NAMES[normKey]];
    return {
      keys,
      glyphs: keys.map((k) => AKSARA_GLYPH_MAP[k]).join(''),
      isKnownCanonical: true,
      method: 'canonical-dict',
    };
  }

  // General phonetic Javanese Nglegena parser
  const words = normalizeNameKey(raw).split(' ').filter(Boolean);
  const allKeys = [];
  for (const w of words) {
    if (KNOWN_AKSARA_NAMES[w]) {
      allKeys.push(...KNOWN_AKSARA_NAMES[w]);
    } else {
      allKeys.push(...phoneticWordToNglegena(w));
    }
  }

  return {
    keys: allKeys,
    glyphs: allKeys.map((k) => AKSARA_GLYPH_MAP[k]).join(''),
    isKnownCanonical: false,
    method: 'phonetic-aksara',
  };
}

function phoneticWordToNglegena(word) {
  const keys = [];
  const vowels = 'aeiou';
  let i = 0;
  const n = word.length;

  while (i < n) {
    const ch = word[i];
    const two = word.slice(i, i + 2);
    const next = word[i + 1] || '';
    const next2 = word[i + 2] || '';

    // Initial or hiatus vowel -> 'ha' (e.g. "Agung" -> ha, ga; "Aisah" -> ha, ha, sa)
    if (vowels.includes(ch)) {
      if (i === 0) {
        keys.push('ha');
      }
      i++;
      continue;
    }

    // Digraphs
    if (two === 'ng') {
      // Coda 'ng' (not followed by vowel) = sandhangan cecak -> NOT nglegena!
      if (!next2 || !vowels.includes(next2)) {
        i += 2;
        continue;
      }
      keys.push('nga');
      i += 2;
      continue;
    }
    if (two === 'ny') { keys.push('nya'); i += 2; continue; }
    if (two === 'dh') { keys.push('dha'); i += 2; continue; }
    if (two === 'th') { keys.push('tha'); i += 2; continue; }
    if (two === 'sy' || two === 'sh') { keys.push('sa'); i += 2; continue; }
    if (two === 'kh') { keys.push('ka'); i += 2; continue; }
    if (two === 'gh') { keys.push('ga'); i += 2; continue; }

    // Coda sandhangan rules:
    // -r followed by consonant or end of word -> layar (NOT aksara ra)
    if (ch === 'r' && (!next || !vowels.includes(next))) {
      i++;
      continue;
    }
    // -h followed by consonant or end of word -> wignyan (NOT aksara ha)
    if (ch === 'h' && (!next || !vowels.includes(next))) {
      i++;
      continue;
    }

    // Standard single consonants -> Hanacaraka 20
    const singleMap = {
      h: 'ha', n: 'na', c: 'ca', r: 'ra', k: 'ka',
      d: 'da', t: 'ta', s: 'sa', w: 'wa', l: 'la',
      p: 'pa', j: 'ja', y: 'ya', m: 'ma', g: 'ga',
      b: 'ba', f: 'pa', v: 'pa', q: 'ka', z: 'ja', x: 'sa',
    };
    if (singleMap[ch]) {
      // Skip duplicate adjacent identical consonant (e.g., "Muhammad" -> mm = single ma)
      if (ch === next) {
        i++;
        continue;
      }
      keys.push(singleMap[ch]);
    }
    i++;
  }

  return keys;
}
