// Optional Variant Cards Generator (2–3 Swipeable Interpretations with Probability % & Optional Codes!)
// Locks canonical Primary Code for identical (name + birthDate + mother/partner), while surfacing
// transparent 2nd/3rd spelling or calling-name possibilities (e.g. "Fajriani" vs "Fajri Ani" vs "Fajri",
// or "Nurhoyon" o->و vs a-vowel transliteration) without EVER breaking kitab isolation!

import { latinToJawi, latinToTajulArabic, extractDefaultFamousName } from './transliteration.js';
import { deterministicHash } from './provenance.js';

const CANONICAL_CODE_BOOK_KEY = 'astra_canonical_card_codes_v1';

function normKey(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '').trim();
}

/**
 * Locks and retrieves a persistent canonical 6-hex root ID for the exact same person/couple,
 * ensuring the exact same input ALWAYS resolves to the identical primary code across visits!
 */
export function resolveCanonicalRootKey({ intent, name, mother = '', partnerName = '', birthDate = '', partnerDate = '' }) {
  const sig = [
    intent || 'profil',
    normKey(name),
    normKey(birthDate),
    intent === 'jodoh' ? normKey(partnerName) : normKey(mother),
    intent === 'jodoh' ? normKey(partnerDate) : '',
  ].join('|');

  let book = {};
  try {
    book = JSON.parse(localStorage.getItem(CANONICAL_CODE_BOOK_KEY) || '{}');
  } catch {
    book = {};
  }

  if (book[sig]) return book[sig];
  const generated = deterministicHash(`CANONICAL-ROOT|${sig}`).replace(/^KITAB-/i, '').slice(0, 8).toUpperCase();
  book[sig] = generated;
  try {
    const trimmed = Object.fromEntries(Object.entries(book).slice(-250));
    localStorage.setItem(CANONICAL_CODE_BOOK_KEY, JSON.stringify(trimmed));
  } catch {
    // ignore
  }
  return generated;
}

/**
 * Detect smart Indonesian/Malay compound splits (e.g. "Fajriani" -> "Fajri Ani", "Sitiarah" -> "Siti Arah")
 * or calling-name alternatives, AND vowel/phoneme Jawi/Arab transliteration variants (e.g. "Nurhoyon" o vs a/u).
 */
function buildNameSpellingCandidates(fullName, explicitFamous = '') {
  const clean = String(fullName || '').trim().replace(/\s+/g, ' ');
  if (!clean) return [];
  const words = clean.split(' ').filter(Boolean);
  const out = [];
  const seen = new Set([clean.toLowerCase()]);

  const pushCand = (cand) => {
    const k = `${cand.label}|${cand.famousName || ''}|${cand.fullName || ''}|${cand.jawiCustom || ''}|${cand.tajulCustom || ''}`.toLowerCase();
    if (!seen.has(k)) {
      seen.add(k);
      out.push(cand);
    }
  };

  // Case 1: Multi-word name (e.g. "Fajri Ani" or "Agung Munandar")
  if (words.length >= 2) {
    const autoFam = extractDefaultFamousName(clean).famous;
    const lastWord = words[words.length - 1];
    // Option A: Full name in Bintang 12 as well (in case user is known by full name)
    pushCand({
      label: `Ejaan Lengkap (${clean})`,
      reason: `Jika di keseharian lebih dikenal dengan nama utuh "${clean}" termasuk di Kitab Bintang 12.`,
      fullName: clean,
      famousName: clean,
      forceFullNameB12: true,
    });
    // Option B: Last/second word calling name (e.g. "Fajri Ani" called "Ani")
    if (lastWord.length >= 3 && lastWord.toLowerCase() !== (explicitFamous || autoFam).toLowerCase()) {
      pushCand({
        label: `Panggilan "${lastWord}"`,
        reason: `Jika panggilan akrab sehari-hari adalah "${lastWord}" (mempengaruhi hitungan Nama Masyhur Bintang 12).`,
        fullName: clean,
        famousName: lastWord,
      });
    }
    // Option C: Joined KTP spelling (e.g. "Fajri Ani" -> "Fajriani")
    if (words.length === 2 && (words[0].length + words[1].length) <= 14) {
      const joined = words[0] + words[1].toLowerCase();
      pushCand({
        label: `Ejaan Sambung "${joined}"`,
        reason: `Jika tertulis menyatu tanpa spasi di KTP/akta ("${joined}"), jumlah huruf alif/aksara sedikit bergeser.`,
        fullName: joined,
        famousName: explicitFamous || words[0],
      });
    }
  } else if (words.length === 1) {
    const w = words[0];
    // Case 2: Single long compound name like "Fajriani" -> split "Fajri Ani" or calling "Fajri" / "Ani"
    const suffixMatch = w.match(/^([a-zA-Z]{4,})(ani|wati|yanti|sari|putri|putra|anto|andi|udin|uddin|ansyah|awan|ini|ati)$/i);
    if (suffixMatch) {
      const part1 = suffixMatch[1];
      const part2 = suffixMatch[2].charAt(0).toUpperCase() + suffixMatch[2].slice(1).toLowerCase();
      const splitName = `${part1} ${part2}`;
      pushCand({
        label: `Pisah Kata "${splitName}"`,
        reason: `Banyak nama seperti "${w}" ditulis terpisah "${splitName}" di KTP atau dipanggil "${part1}".`,
        fullName: splitName,
        famousName: part1,
      });
      if (part2.length >= 3) {
        pushCand({
          label: `Panggilan "${part2}"`,
          reason: `Varian jika lebih akrab disapa "${part2}" di lingkungan sehari-hari.`,
          fullName: w,
          famousName: part2,
        });
      }
    }
  }

  // Case 3: Ambiguous Nusantara vowels/phonemes (e.g. "Nurhoyon" o -> و vs a/tanpa wau, "e", "f/p", "kh/h", "c/sy")
  const baseJawi = latinToJawi(explicitFamous || extractDefaultFamousName(clean).famous).script;
  const baseTajul = latinToTajulArabic(clean).script;

  if (/[oO]/.test(clean)) {
    // Variant: 'o' written without extra wau (short vowel dammah in classic Arabic spelling, e.g. Nurhoyon -> نورحين vs نورهويون)
    const shortOVariant = clean.replace(/o/gi, 'a');
    const altJawi = latinToJawi(explicitFamous ? explicitFamous.replace(/o/gi, 'a') : extractDefaultFamousName(shortOVariant).famous).script;
    const altTajul = latinToTajulArabic(shortOVariant).script;
    if (altJawi !== baseJawi || altTajul !== baseTajul) {
      pushCand({
        label: `Ejaan Vokal Pendek (Huruf "o" Tanpa Wau)`,
        reason: `Dalam tulisan Arab/Jawi klasik, vokal "o" seperti pada "${clean}" kadang tidak memakai huruf Wau (و) penuh melainkan harakat pendek.`,
        fullName: clean,
        famousName: explicitFamous || extractDefaultFamousName(clean).famous,
        jawiCustom: altJawi,
        tajulCustom: altTajul,
      });
    }
  } else if (/[eE]/.test(clean)) {
    const shortEVariant = clean.replace(/e/gi, 'a');
    const altJawi = latinToJawi(explicitFamous ? explicitFamous.replace(/e/gi, 'a') : extractDefaultFamousName(shortEVariant).famous).script;
    const altTajul = latinToTajulArabic(shortEVariant).script;
    if (altJawi !== baseJawi || altTajul !== baseTajul) {
      pushCand({
        label: `Ejaan Vokal Pepet ("e" Tanpa Ya')`,
        reason: `Vokal "e" pepet pada "${clean}" dalam naskah Jawi/Arab sering ditulis tanpa tambahan huruf Ya' (ي).`,
        fullName: clean,
        famousName: explicitFamous || extractDefaultFamousName(clean).famous,
        jawiCustom: altJawi,
        tajulCustom: altTajul,
      });
    }
  } else if (/([fF]|[pP]|[cC]|[gG])/.test(clean)) {
    // Classical phonetic rounding variant
    const altClean = clean.replace(/p/gi, 'f').replace(/c/gi, 's');
    const altTajul = latinToTajulArabic(altClean).script;
    if (altTajul !== baseTajul) {
      pushCand({
        label: `Varian Fonetik Arab Klasik`,
        reason: `Penyesuaian bunyi konsonan Nusantara pada "${clean}" menurut tradisi ejaan kitab Arab klasik.`,
        fullName: clean,
        famousName: explicitFamous || extractDefaultFamousName(clean).famous,
        tajulCustom: altTajul,
      });
    }
  }

  return out;
}

/**
 * Generates 1 Primary Canonical Spec + up to 2 Optional Alternative Variant Specs (Total 2–3 Cards!)
 * with clean probability percentages summing to 100% and deterministic optional codes (-V2, -V3).
 */
export function buildVariantCardSpecs(form, intent = 'profil') {
  if (!['profil', 'rezeki', 'jodoh'].includes(intent)) {
    return [{
      index: 0,
      id: 'primary',
      suffix: '',
      label: 'Utama (Terkunci)',
      reason: 'Perhitungan standar sesuai data yang Anda masukkan.',
      probabilityPct: 100,
      overrides: {},
    }];
  }

  const userName = (form.name || '').trim() || 'Tamu Nusantara';
  const partnerName = (form.partnerName || '').trim();
  const options = [];

  if (intent === 'jodoh' && partnerName) {
    const pCands = buildNameSpellingCandidates(partnerName, form.partnerFamousName);
    const uCands = buildNameSpellingCandidates(userName, form.famousName);
    if (pCands[0]) {
      options.push({
        label: `Pasangan: ${pCands[0].label}`,
        reason: pCands[0].reason,
        overrides: {
          partnerName: pCands[0].fullName || form.partnerName,
          partnerFamousName: pCands[0].famousName ?? form.partnerFamousName,
          partnerJawiCustom: pCands[0].jawiCustom || '',
          partnerTajulCustom: pCands[0].tajulCustom || '',
        },
      });
    }
    if (uCands[0]) {
      options.push({
        label: `Anda: ${uCands[0].label}`,
        reason: uCands[0].reason,
        overrides: {
          name: uCands[0].fullName || form.name,
          famousName: uCands[0].famousName ?? form.famousName,
          forceFullNameB12: Boolean(uCands[0].forceFullNameB12),
          jawiCustom: uCands[0].jawiCustom || '',
          tajulCustom: uCands[0].tajulCustom || '',
        },
      });
    }
    if (options.length < 2 && pCands[1]) {
      options.push({
        label: `Pasangan: ${pCands[1].label}`,
        reason: pCands[1].reason,
        overrides: {
          partnerName: pCands[1].fullName || form.partnerName,
          partnerFamousName: pCands[1].famousName ?? form.partnerFamousName,
          partnerJawiCustom: pCands[1].jawiCustom || '',
          partnerTajulCustom: pCands[1].tajulCustom || '',
        },
      });
    }
  } else {
    // Priority: Explicit 2-name / renamed / prophetic alternate names (LATEST/ACTIVE name is ALWAYS Variant 1!)
    const explicitAlts = Array.isArray(form.alternateNames)
      ? form.alternateNames.map((x) => String(x || '').trim()).filter((x) => x && x.toLowerCase() !== userName.toLowerCase())
      : [];

    if (explicitAlts.length > 0) {
      const seenAlt = new Set([userName.toLowerCase()]);
      for (const alt of explicitAlts) {
        const k = alt.toLowerCase();
        if (seenAlt.has(k)) continue;
        seenAlt.add(k);
        options.push({
          label: `Varian Nama: ${alt}`,
          reason: `Perhitungan alternatif menggunakan nama lain / nama lahir "${alt}" (nama terakhir "${userName}" diprioritaskan pada kartu Utama).`,
          overrides: {
            name: alt,
            famousName: alt,
            forceFullNameB12: true,
            jawiCustom: '',
            tajulCustom: '',
          },
        });
        if (options.length >= 2) break;
      }
    } else {
      const uCands = buildNameSpellingCandidates(userName, form.famousName);
      for (const c of uCands.slice(0, 2)) {
        options.push({
          label: c.label,
          reason: c.reason,
          overrides: {
            name: c.fullName || form.name,
            famousName: c.famousName ?? form.famousName,
            forceFullNameB12: Boolean(c.forceFullNameB12),
            jawiCustom: c.jawiCustom || '',
            tajulCustom: c.tajulCustom || '',
          },
        });
      }
    }
  }

  // Assign transparent probability weights summing strictly to 100%
  const trimmed = options.slice(0, 2);
  if (trimmed.length === 0) {
    return [{
      index: 0,
      id: 'primary',
      suffix: '',
      label: 'Utama (Terkunci)',
      reason: 'Ejaan tunggal baku—kode ini dikunci tetap konsisten setiap kali Anda mengecek ulang.',
      probabilityPct: 100,
      overrides: {},
    }];
  }

  if (trimmed.length === 1) {
    return [
      {
        index: 0,
        id: 'primary',
        suffix: '',
        label: 'Utama (Terkunci)',
        reason: 'Tafsiran baku sesuai data utama Anda (dikunci agar kode tetap identik).',
        probabilityPct: 68,
        overrides: {},
      },
      {
        index: 1,
        id: 'opt-2',
        suffix: 'V2',
        label: trimmed[0].label,
        reason: trimmed[0].reason,
        probabilityPct: 32,
        overrides: trimmed[0].overrides,
      },
    ];
  }

  return [
    {
      index: 0,
      id: 'primary',
      suffix: '',
      label: 'Utama (Terkunci)',
      reason: 'Tafsiran baku sesuai data utama Anda (dikunci agar kode tetap identik).',
      probabilityPct: 62,
      overrides: {},
    },
    {
      index: 1,
      id: 'opt-2',
      suffix: 'V2',
      label: trimmed[0].label,
      reason: trimmed[0].reason,
      probabilityPct: 24,
      overrides: trimmed[0].overrides,
    },
    {
      index: 2,
      id: 'opt-3',
      suffix: 'V3',
      label: trimmed[1].label,
      reason: trimmed[1].reason,
      probabilityPct: 14,
      overrides: trimmed[1].overrides,
    },
  ];
}
