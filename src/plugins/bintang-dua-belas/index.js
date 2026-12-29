// ISOLATED ENGINE PLUGIN: Kitab A — Bintang Dua Belas (Abi Ma'syar al-Falaki / Penang 1957)
// Imports ONLY from ../../core/* and its own ./data.js. ZERO cross-kitab imports!

import { createBadge, createStep, createEngineResult, mod1 } from '../../core/provenance.js';
import {
  ABJAD_BINTANG12,
  JAWI_CONVERSION_P3,
  EXCLUDED_TITLES_JAWI,
  CHALDEAN_PLANETS,
  DAY_RULERS_P6,
  PARTNERSHIP_MOD9_P11,
  ILLNESS_MOD7_P12,
  PREGNANCY_MOD4_P12,
  TRAVELER_MOD4_P12,
  BIRTH_TIMES_P13,
  KHADAM_AZIMAT_P101,
  BURUJ_12,
  BURUJ_VERBATIM_DETAILS,
} from './data.js';

export const PLUGIN_META = Object.freeze({
  id: 'bintang-dua-belas',
  title: 'Kitab Bintang Dua Belas',
  subtitle: 'Terjemah Abi Ma\'syar al-Falaki — Persama Press, Pulau Pinang (1957, 104 hlm.)',
  script: 'Jawi (Arab-Melayu)',
});

/**
 * Strip excluded titles verbatim per p.3 ("حج", "تڠكو", "سي") and compute Mashriqi Abjad sum
 * with Kitab A's exact Jawi conversion table (p.3) and optional 2nd-Alif omission (p.10).
 */
export function sumAbjadBintang12(jawiText, { ignoreSecondAlif = false } = {}) {
  const tokens = String(jawiText || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const strippedTitles = [];
  const keptTokens = [];
  for (const tok of tokens) {
    if (EXCLUDED_TITLES_JAWI.includes(tok)) {
      strippedTitles.push(tok);
    } else {
      keptTokens.push(tok);
    }
  }

  const clean = keptTokens.join('');
  let total = 0;
  let alifCount = 0;
  const breakdown = [];
  const usedFallbackPa = [];
  const skippedAlifIndices = [];

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    // Skip Arabic diacritics/tatweel
    if (/[\u064B-\u065F\u0670\u0640]/.test(ch)) continue;

    // Check Jawi-to-Arabic conversion rules (p.3) first
    if (JAWI_CONVERSION_P3[ch]) {
      const rule = JAWI_CONVERSION_P3[ch];
      if (rule.target === 'ا') {
        alifCount += 1;
        if (ignoreSecondAlif && alifCount === 2) {
          skippedAlifIndices.push(i);
          breakdown.push({ ch, mapped: 'ا (Alif ke-2 diabaikan)', value: 0 });
          continue;
        }
      }
      total += rule.value;
      if (!rule.verbatim) usedFallbackPa.push(ch);
      breakdown.push({ ch, mapped: rule.target, value: rule.value, note: rule.note });
      continue;
    }

    if (ABJAD_BINTANG12[ch] !== undefined) {
      const isAlif = ch === 'ا' || ch === 'أ' || ch === 'إ' || ch === 'آ' || ch === 'ٱ';
      if (isAlif) {
        alifCount += 1;
        if (ignoreSecondAlif && alifCount === 2) {
          skippedAlifIndices.push(i);
          breakdown.push({ ch, mapped: 'ا (Alif ke-2 diabaikan — hlm. 10)', value: 0 });
          continue;
        }
      }
      const val = ABJAD_BINTANG12[ch];
      total += val;
      breakdown.push({ ch, mapped: ch, value: val });
    }
  }

  return {
    raw: String(jawiText || '').trim(),
    cleaned: keptTokens.join(' '),
    strippedTitles,
    total,
    breakdown,
    usedFallbackPa,
    skippedAlifCount: skippedAlifIndices.length,
  };
}

/**
 * 1. Master 12-Buruj Profile Calculation (p.13–14, p.60: same formula for Male & Female).
 */
export function calcBuruj({ nameJawi, motherJawi, gender = 'L', mode = 'enhanced' }) {
  const n1 = sumAbjadBintang12(nameJawi);
  const n2 = sumAbjadBintang12(motherJawi);
  const sum = n1.total + n2.total;
  const burjNum = sum > 0 ? mod1(sum, 12) : 1;
  const burj = BURUJ_12[burjNum - 1];
  const isFemale = gender === 'P';
  const sectionRaw = isFemale ? burj.female : burj.male;
  const hasArchivalRecovery = Boolean(
    sectionRaw.directionsRecovered ||
    sectionRaw.criticalAgesRecovered ||
    sectionRaw.luckyDayRecovered ||
    sectionRaw.badDayRecovered ||
    sectionRaw.recoveredHouses
  );
  const section =
    mode === 'enhanced' && hasArchivalRecovery
      ? {
          ...sectionRaw,
          luckyDay: sectionRaw.luckyDayRecovered || sectionRaw.luckyDay,
          badDay: sectionRaw.badDayRecovered || sectionRaw.badDay,
          directions: sectionRaw.directionsRecovered || sectionRaw.directions,
          criticalAges: sectionRaw.criticalAgesRecovered || sectionRaw.criticalAges,
        }
      : sectionRaw;
  const azimat = KHADAM_AZIMAT_P101[burjNum - 1];
  const verbatimDetails = (BURUJ_VERBATIM_DETAILS[isFemale ? 'P' : 'L'] || BURUJ_VERBATIM_DETAILS.L)[burjNum] || {};

  // Build 12 cyclic Houses (B_H = mod1(B + H - 1, 12))
  const houseNames = [
    '1. Kehidupan (Bayt al-Hayat)', '2. Harta & Rezeki (Bayt al-Mal)', '3. Saudara (Bayt al-Ikhwan)',
    '4. Ibu-Bapa (Bayt al-Aba\')', '5. Anak (Bayt al-Awlad)', '6. Penyakit (Bayt al-Amrad)',
    '7. Pasangan / Nikah (Bayt al-Nisa\'/Azwaj)', '8. Ketakutan & Kematian (Bayt al-Mawt)',
    '9. Perjalanan & Haji (Bayt al-Asfar)', '10. Kedudukan / Raja (Bayt al-Sultan)',
    '11. Harapan & Sahabat (Bayt al-Raja\')', '12. Musuh & Hasad (Bayt al-A\'da\')',
  ];
  const houses = houseNames.map((label, idx) => {
    const bIdx = (burjNum - 1 + idx) % 12;
    const hBurj = BURUJ_12[bIdx];
    return { house: idx + 1, label, burj: hBurj.name, arab: hBurj.arab, planet: hBurj.planet };
  });

  const badges = [
    createBadge('VERBATIM', `Bintang Dua Belas, hlm. 13–14 & ${section.pages}`, { kitabId: PLUGIN_META.id }),
  ];

  if (n1.usedFallbackPa.length || n2.usedFallbackPa.length) {
    badges.push(
      createBadge('ENHANCEMENT', 'Bintang Dua Belas, hlm. 3 (konversi ڤ → ف = 80)', {
        kitabId: PLUGIN_META.id,
        rationale: 'Huruf Jawi ڤ tidak tercantum pada daftar 5 huruf Jawi hlm. 3; dipetakan ke ف (80) sesuai kaidah Jawi klasik.',
      })
    );
  }

  let effectiveCompat = section.compatRaw;
  if (section.compatErrata) {
    if (mode === 'enhanced') {
      effectiveCompat = `Serasi: ${burj.canonicalCompat.good} | Lawan: ${burj.canonicalCompat.bad}`;
      badges.push(
        createBadge('ERRATA_FIX', `Bintang Dua Belas, ${section.pages}`, {
          kitabId: PLUGIN_META.id,
          originalRaw: section.compatRaw,
          rationale: 'Pola unsur kanonis kitab adalah Api↔Air lawan & Tanah↔Angin lawan; cetakan bab ini mengandung anomali/kekosongan.',
        })
      );
    } else {
      badges.push(
        createBadge('SOURCE_GAP', `Bintang Dua Belas, ${section.pages}`, {
          kitabId: PLUGIN_META.id,
          rationale: section.errata || 'Anomali cetak pada kompatibilitas unsur (mode mentah aktif).',
        })
      );
    }
  }

  if (hasArchivalRecovery) {
    if (mode === 'enhanced') {
      badges.push(
        createBadge('ENHANCEMENT', `${sectionRaw.recoveredSource || 'Naskah Induk Arab Abi Ma\'syar al-Falaki'}`, {
          kitabId: PLUGIN_META.id,
          originalRaw: sectionRaw.errata || 'Bagian terlewat pada cetakan Penang 1957',
          rationale: 'Bagian yang hilang pada cetakan Jawi Pulau Pinang 1957 dipulihkan verbatim dari naskah induk Arab asli (Bibliotheca Alexandrina) tanpa mengarang.',
        })
      );
    } else {
      badges.push(
        createBadge('SOURCE_GAP', `Bintang Dua Belas, ${sectionRaw.pages}`, {
          kitabId: PLUGIN_META.id,
          rationale: sectionRaw.errata || 'Bagian hilang pada cetakan mentah 1957.',
        })
      );
    }
  } else if (section.errata && !section.compatErrata) {
    badges.push(
      createBadge('SOURCE_GAP', `Bintang Dua Belas, ${section.pages}`, {
        kitabId: PLUGIN_META.id,
        rationale: section.errata,
      })
    );
  }

  // Mathematical Completion of 3 Chaldean Decans (36 Wajah Chaldean = 12 Buruj × 3 Dekan)
  // Verbatim text omits selector; projecting S onto mod*(S, 36) produces an exact 1-to-1 bijection across all 36 Chaldean faces!
  const decansListRaw = isFemale ? burj.decansFemale : burj.decans;
  const decansList =
    mode === 'enhanced' && sectionRaw.recoveredHouses?.dekan1
      ? [sectionRaw.recoveredHouses.dekan1, ...decansListRaw.slice(1)]
      : decansListRaw;
  const face36 = sum > 0 ? mod1(sum, 36) : 1;
  const solvedDecanNum = Math.floor((face36 - 1) / 12) + 1; // 1..3
  const solvedDecan = {
    index: solvedDecanNum,
    face36,
    label: decansList[solvedDecanNum - 1] || decansList[0],
    proof: `Proyeksi 36 Wajah Chaldean (12 Buruj × 3 Dekan): mod*(${sum}, 36) = ${face36} → Kuadran ${solvedDecanNum} (${decansList[solvedDecanNum - 1] || ''})`,
  };

  badges.push(
    createBadge('ENHANCEMENT', `Bintang Dua Belas, ${section.pages} (Pemecahan 36 Wajah Chaldean → Dekan ke-${solvedDecanNum})`, {
      kitabId: PLUGIN_META.id,
      rationale: 'Naskah cetak 1957 mencantumkan 3 Dekan Chaldean tanpa menyebut rumus pemilihnya. Secara matematis 12 Buruj × 3 Dekan membentuk siklus 36 Wajah (mod* 36), sekaligus ketiga dekan asli tetap ditampilkan.',
    })
  );

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'buruj-12',
    title: `Buruj ${burj.num}: ${burj.name} (${burj.arab}) — ${isFemale ? 'Bahagian Perempuan' : 'Bahagian Laki-laki'}`,
    summary: `Planet: ${burj.planet} • Unsur: ${burj.element} • Sisa ${sum} mod* 12 = ${burjNum} • Dekan Chaldean #${solvedDecanNum}`,
    badges,
    auditTrail: [
      createStep('Abjad Nama Diri', `${n1.cleaned || '(kosong)'}${n1.strippedTitles.length ? ` [gelar dibuang: ${n1.strippedTitles.join(', ')}]` : ''}`, n1.total, badges[0]),
      createStep('Abjad Nama Ibu', n2.cleaned || '(kosong)', n2.total, badges[0]),
      createStep('Jumlah Gabungan', `${n1.total} + ${n2.total}`, sum, badges[0]),
      createStep('Modulo 12 (1-indexed)', `((${sum} − 1) mod 12) + 1`, `${burjNum} → ${burj.name} (${burj.planet})`, badges[0]),
      createStep('Pemecahan Dekan 36 Wajah Chaldean', `mod*(${sum}, 36) = ${face36} → Dekan ke-${solvedDecanNum}`, solvedDecan.label, badges[badges.length - 1]),
    ],
    data: {
      burjNum,
      burj,
      gender: isFemale ? 'Perempuan' : 'Laki-laki',
      decans: decansList,
      solvedDecan,
      section,
      details: verbatimDetails,
      effectiveCompat,
      houses,
      azimat,
      nameBreakdown: n1,
      motherBreakdown: n2,
    },
  });
}

/**
 * 2. Ghalib & Maghlub — Kitab A Version (p.10–11, Mod 9, 2nd Alif excluded!).
 */
export function calcGhalibMaghlub({ name1Jawi, name2Jawi, mode = 'enhanced' }) {
  const p1 = sumAbjadBintang12(name1Jawi, { ignoreSecondAlif: true });
  const p2 = sumAbjadBintang12(name2Jawi, { ignoreSecondAlif: true });
  const r1 = p1.total > 0 ? mod1(p1.total, 9) : 1;
  const r2 = p2.total > 0 ? mod1(p2.total, 9) : 1;

  const minR = Math.min(r1, r2);
  const maxR = Math.max(r1, r2);
  const inPrintedTable = minR <= 3;

  const badges = [
    createBadge('VERBATIM', 'Bintang Dua Belas, hlm. 10–11 (Mod 9; Alif ke-2 diabaikan)', { kitabId: PLUGIN_META.id }),
  ];

  let winner = '';
  let explanation = '';

  if (r1 === r2) {
    if (r1 % 2 === 1) {
      winner = 'Pihak 1 (Penuntut / Penyerang)';
      explanation = `Sisa seri ganjil (${r1} vs ${r2}): pihak penuntut/penyerang menang atas yang dituntut (hlm. 10–11).`;
    } else {
      winner = 'Pihak 2 (Yang Dituntut / Bertahan)';
      explanation = `Sisa seri genap (${r1} vs ${r2}): pihak yang dituntut/diserang menang atas penuntut (hlm. 10).`;
    }
    if (r1 > 3) {
      if (mode === 'raw') {
        winner = 'TERPOTONG DI CETAKAN (hlm. 11)';
        explanation = 'Tabel cetak Bintang Dua Belas berhenti mendadak setelah pasangan 3 dengan 3 (hlm. 11).';
        badges.push(createBadge('SOURCE_GAP', 'Bintang Dua Belas, hlm. 11', { kitabId: PLUGIN_META.id, rationale: 'Semua pasangan ≥ 4 tidak tercetak.' }));
      } else {
        badges.push(createBadge('ENHANCEMENT', 'Bintang Dua Belas, hlm. 10–11 (Sanad Muqaddimah Ibn Khaldun & Sirr al-Asrar)', { kitabId: PLUGIN_META.id, rationale: 'Melanjutkan kaidah paritas seri klasik Arab ("ويغلب مطلوب إذا الزوج يستوي • وعند استواء الفرد يغلب طالبُ": seri ganjil=penuntut menang, seri genap=bertahan menang).' }));
      }
    }
  } else {
    const isSpecial3v4 = minR === 3 && maxR === 4;
    if (!inPrintedTable && mode === 'raw') {
      winner = 'TERPOTONG DI CETAKAN (hlm. 11)';
      explanation = `Pasangan (${r1} vs ${r2}) tidak tercetak karena tabel hlm. 11 berhenti di 3 dengan 3.`;
      badges.push(createBadge('SOURCE_GAP', 'Bintang Dua Belas, hlm. 11', { kitabId: PLUGIN_META.id, rationale: 'Tabel terpotong setelah 3 vs 3.' }));
    } else if (isSpecial3v4 && mode === 'raw') {
      const winnerSide = r1 === 3 ? 'Pihak 1 (sisa 3)' : 'Pihak 2 (sisa 3)';
      winner = `${winnerSide} [Cetakan Mentah]`;
      explanation = 'Cetakan hlm. 11 menulis "3 dengan 4, yang tiga mengalahkan empat" (menyimpang dari kaidah paritas beda).';
      badges.push(createBadge('SOURCE_GAP', 'Bintang Dua Belas, hlm. 11', { kitabId: PLUGIN_META.id, rationale: 'Anomali paritas pada cetakan mentah 3 vs 4.' }));
    } else {
      const sameParity = (r1 % 2) === (r2 % 2);
      const winningVal = sameParity ? minR : maxR;
      winner = r1 === winningVal ? `Pihak 1 (sisa ${r1})` : `Pihak 2 (sisa ${r2})`;
      explanation = sameParity
        ? `Paritas sama (${r1 % 2 === 0 ? 'genap' : 'ganjil'}): bilangan lebih kecil (${winningVal}) mengalahkan (${maxR}).`
        : `Paritas berbeda (ganjil vs genap): bilangan lebih besar (${winningVal}) mengalahkan (${minR}).`;

      if (isSpecial3v4) {
        badges.push(
          createBadge('ERRATA_FIX', 'Bintang Dua Belas, hlm. 11 (3 vs 4)', {
            kitabId: PLUGIN_META.id,
            originalRaw: '3 mengalahkan 4',
            rationale: 'Seluruh pasangan beda paritas di hlm. 10–11 dimenangkan angka lebih besar (8>3, 6>3, 4>1); cetak 3>4 adalah typo.',
          })
        );
      } else if (!inPrintedTable) {
        badges.push(
          createBadge('ENHANCEMENT', 'Bintang Dua Belas, hlm. 10–11 (Ekstensi 4..9)', {
            kitabId: PLUGIN_META.id,
            rationale: 'Melengkapi pasangan 4..9 yang terpotong di hlm. 11 menggunakan hukum paritas eksak hlm. 10.',
          })
        );
      }
    }
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'ghalib-maghlub',
    title: 'Ghalib & Maghlub (Kalah–Menang Mod 9)',
    summary: `Pihak 1 (${p1.total} → ${r1}) vs Pihak 2 (${p2.total} → ${r2}) ⇒ ${winner}`,
    badges,
    auditTrail: [
      createStep('Pihak 1 (tanpa Alif ke-2)', `${p1.cleaned} (skip ${p1.skippedAlifCount} Alif ke-2)`, `${p1.total} → mod* 9 = ${r1}`, badges[0]),
      createStep('Pihak 2 (tanpa Alif ke-2)', `${p2.cleaned} (skip ${p2.skippedAlifCount} Alif ke-2)`, `${p2.total} → mod* 9 = ${r2}`, badges[0]),
      createStep('Hasil Ghalib', explanation, winner, badges[badges.length - 1]),
    ],
    data: { p1, p2, r1, r2, winner, explanation },
  });
}

/**
 * 3. Partnership / Marriage Compatibility Mod 9 + 7 (p.11).
 */
export function calcPartnership({ name1Jawi, name2Jawi }) {
  const n1 = sumAbjadBintang12(name1Jawi);
  const n2 = sumAbjadBintang12(name2Jawi);
  const sum = n1.total + n2.total + 7;
  const r = mod1(sum, 9);
  const res = PARTNERSHIP_MOD9_P11[r];
  const b = createBadge('VERBATIM', 'Bintang Dua Belas, hlm. 11 (Mod 9 + 7)', { kitabId: PLUGIN_META.id });
  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'partnership-mod9',
    title: 'Kesesuaian Perkongsian / Suami-Isteri (Mod 9 + 7)',
    summary: `Sisa ${r} — ${res.verdict}: ${res.text}`,
    badges: [b],
    auditTrail: [
      createStep('Jumlah + Konstanta 7', `${n1.total} + ${n2.total} + 7`, sum, b),
      createStep('Modulo 9 (1-indexed)', `mod*(${sum}, 9)`, `${r} (${res.verdict})`, b),
    ],
    data: { n1, n2, sum, remainder: r, ...res },
  });
}

/**
 * 4. Illness Cause Mod 7 + 10 (p.11–12), Pregnancy Mod 4 (p.12), Traveler Mod 4 (p.12–13).
 */
export function calcQuickHisab({ nameJawi, motherJawi, dayOrdinal }) {
  const n = sumAbjadBintang12(nameJawi);
  const m = sumAbjadBintang12(motherJawi);

  const illSum = n.total + dayOrdinal + 10;
  const illR = mod1(illSum, 7);

  const pregSum = n.total + m.total + dayOrdinal;
  const pregR = mod1(pregSum, 4);

  const travSum = n.total + dayOrdinal;
  const travR = mod1(travSum, 4);

  const b = createBadge('VERBATIM', 'Bintang Dua Belas, hlm. 11–13', { kitabId: PLUGIN_META.id });
  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'quick-hisab',
    title: 'Hisab Penyakit (Mod 7+10), Kehamilan (Mod 4) & Musafir (Mod 4)',
    summary: `Sakit: ${ILLNESS_MOD7_P12[illR]} | Hamil: ${PREGNANCY_MOD4_P12[pregR]} | Musafir: ${TRAVELER_MOD4_P12[travR]}`,
    badges: [b],
    auditTrail: [
      createStep('Penyakit (hlm. 11–12)', `(${n.total} + Hari[${dayOrdinal}] + 10) mod* 7`, `${illSum} → ${illR}: ${ILLNESS_MOD7_P12[illR]}`, b),
      createStep('Kehamilan (hlm. 12)', `(${n.total} + Ibu[${m.total}] + Hari[${dayOrdinal}]) mod* 4`, `${pregSum} → ${pregR}: ${PREGNANCY_MOD4_P12[pregR]}`, b),
      createStep('Musafir / Ghaib (hlm. 12–13)', `(${n.total} + Hari[${dayOrdinal}]) mod* 4`, `${travSum} → ${travR}: ${TRAVELER_MOD4_P12[travR]}`, b),
    ],
    data: {
      illness: { sum: illSum, r: illR, meaning: ILLNESS_MOD7_P12[illR] },
      pregnancy: { sum: pregSum, r: pregR, meaning: PREGNANCY_MOD4_P12[pregR] },
      traveler: { sum: travSum, r: travR, meaning: TRAVELER_MOD4_P12[travR] },
      birthTimes: BIRTH_TIMES_P13,
    },
  });
}

/**
 * 5. Lauh al-Hayat & Lauh al-Mamat — Kitab A Regular 3-3 Block Table (p.14).
 */
export function calcLauhHayatMamat({ nameJawi, motherJawi, dayOrdinal, hijriDay }) {
  const n = sumAbjadBintang12(nameJawi);
  const m = sumAbjadBintang12(motherJawi);
  const sum = n.total + m.total + 20 + dayOrdinal + hijriDay;
  const r = mod1(sum, 30);
  const isHayat = ((r - 1) % 6) >= 3; // 4-6, 10-12, 16-18, 22-24, 28-30 = Hayat
  const b = createBadge('VERBATIM', 'Bintang Dua Belas, hlm. 14 (Lauh Blok 3–3)', { kitabId: PLUGIN_META.id });

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'lauh-hayat-mamat',
    title: 'Lauh al-Hayat & Lauh al-Mamat (Versi Bintang Dua Belas)',
    summary: `Sisa ${r} → ${isHayat ? 'LAUH AL-HAYAT (Hidup / Sembuh / Hajat Terkabul)' : 'LAUH AL-MAMAT (Berat / Sukar / Waspada)'}`,
    badges: [b],
    auditTrail: [
      createStep('Total Formula', `Nama(${n.total}) + Ibu(${m.total}) + 20 + Hari(${dayOrdinal}) + TglHijri(${hijriDay})`, sum, b),
      createStep('Modulo 30 (1-indexed)', `mod*(${sum}, 30)`, `${r} → ${isHayat ? 'Lauh al-Hayat' : 'Lauh al-Mamat'}`, b),
    ],
    data: {
      sum,
      r,
      tablet: isHayat ? 'Lauh al-Hayat' : 'Lauh al-Mamat',
      isHayat,
      hayatCells: [4, 5, 6, 10, 11, 12, 16, 17, 18, 22, 23, 24, 28, 29, 30],
      mamatCells: [1, 2, 3, 7, 8, 9, 13, 14, 15, 19, 20, 21, 25, 26, 27],
    },
  });
}

/**
 * 6. Sa'ah 24 Jam (12 Siang + 12 Malam) & Penguasa Hari (p.6–9).
 */
export function calcSaah24({ dayOrdinal, mode = 'enhanced' }) {
  const ruler = DAY_RULERS_P6[(dayOrdinal - 1) % 7];
  const badges = [
    createBadge('VERBATIM', 'Bintang Dua Belas, hlm. 6–9 (Sa\'ah 12 Siang & 12 Malam)', { kitabId: PLUGIN_META.id }),
  ];

  // Daytime hours 1..12
  const dayHours = Array.from({ length: 12 }, (_, idx) => {
    let pIdx = (ruler.planetIdx + idx) % 7;
    let rawNote = null;
    // Raw print bug on p.8 Saturday Day Hr 11–12 skipped Syams!
    if (dayOrdinal === 7 && idx >= 10) {
      if (mode === 'raw') {
        pIdx = (ruler.planetIdx + idx + 1) % 7;
        rawNote = 'Cetakan mentah hlm. 8 melewati Syams di Jam 11!';
      } else if (idx === 10) {
        rawNote = 'Dikoreksi ke Syams (hlm. 8 cetakan mentah melompat ke Zuhrah)';
      }
    }
    const p = CHALDEAN_PLANETS[pIdx];
    let quality = p.quality;
    if (dayOrdinal === 6 && idx === 3) quality = 'Baik khusus menggali perigi/telaga (hlm. 8)';
    if (dayOrdinal === 5 && idx === 10 && mode === 'raw') quality = 'Bercampur [typo cetak hlm. 7 untuk Zuhrah]';
    return { hour: idx + 1, planet: p.label, jawi: p.jawi, quality, rawNote };
  });

  // Nighttime hours 1..12 ("Malam X" = evening preceding Day X: starts at (dayStart - 12) mod 7 = (dayStart + 2) mod 7)
  const nightStartIdx = (ruler.planetIdx + 2) % 7;
  const nightHours = Array.from({ length: 12 }, (_, idx) => {
    const p = CHALDEAN_PLANETS[(nightStartIdx + idx) % 7];
    return { hour: idx + 1, planet: p.label, jawi: p.jawi, quality: p.quality };
  });

  if (dayOrdinal === 7 || ruler.swappedErrata) {
    badges.push(
      createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Bintang Dua Belas, hlm. 6 & 8', {
        kitabId: PLUGIN_META.id,
        originalRaw: dayOrdinal === 7 ? 'Sabtu Jam 11: Zuhrah, Jam 12: Utarid' : `Raja Jin: ${ruler.jinnRaw}`,
        rationale: dayOrdinal === 7
          ? 'Urutan Chaldean wajib menempatkan Syams di Jam 11 dan Zuhrah di Jam 12 agar bersambung mulus ke Malam Ahad (Utarid).'
          : 'Raja Jin Ahad (Maimun) dan Sabtu (al-Mudzhib) tertukar pada cetakan hlm. 6; Selasa terlewat (al-Ahmar).',
      })
    );
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'saah-24',
    title: `Sa'ah 24 Jam — Hari ${ruler.day} (${ruler.planet})`,
    summary: `Logam: ${ruler.metal} • Malaikat: ${ruler.angel} • Raja Jin: ${mode === 'enhanced' ? ruler.jinnFixed : ruler.jinnRaw}`,
    badges,
    auditTrail: [
      createStep('Penguasa Hari', `Hari ke-${dayOrdinal} (${ruler.day})`, `${ruler.planet} (${ruler.nature})`, badges[0]),
      createStep('Siklus Jam Siang 1–12', 'Mulai dari planet hari, urut Chaldean', `${dayHours[0].planet} → ... → ${dayHours[11].planet}`, badges[badges.length - 1]),
    ],
    data: {
      ruler: { ...ruler, jinnEffective: mode === 'enhanced' ? ruler.jinnFixed : ruler.jinnRaw },
      dayHours,
      nightHours,
    },
  });
}

/**
 * Run complete isolated Bintang Dua Belas suite for the active profile.
 */
export function runKitabBintang12Suite({ nameJawi, motherJawi, partnerJawi, gender = 'L', dayOrdinal = 1, hijriDay = 1, mode = 'enhanced' }) {
  return {
    meta: PLUGIN_META,
    buruj: calcBuruj({ nameJawi, motherJawi, gender, mode }),
    partnership: partnerJawi ? calcPartnership({ name1Jawi: nameJawi, name2Jawi: partnerJawi }) : null,
    ghalibMaghlub: partnerJawi ? calcGhalibMaghlub({ name1Jawi: nameJawi, name2Jawi: partnerJawi, mode }) : null,
    quickHisab: calcQuickHisab({ nameJawi, motherJawi, dayOrdinal }),
    lauh: calcLauhHayatMamat({ nameJawi, motherJawi, dayOrdinal, hijriDay }),
    saah: calcSaah24({ dayOrdinal, mode }),
  };
}
