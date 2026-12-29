// ISOLATED ENGINE PLUGIN: Kitab B — Tajul Muluk al-Murassa' (Percetakan Almuarif, Pulau Pinang)
// Imports ONLY from ../../core/* and its own ./data.js. ZERO cross-kitab imports!

import { createBadge, createStep, createEngineResult, mod1 } from '../../core/provenance.js';
import {
  ABJAD_TAJUL_MULUK,
  LETTER_SPELLING_SAGHIR,
  KABISAH_30_SET,
  WASILAT_MONTH_LETTERS,
  DAUR_8_FROM_WAU,
  UMDAT_MONTH_LETTERS,
  YEAR_OMEN_1MUHARRAM_P22,
  LUNAR_30_JAFAR_P17,
  KETIKA_LIMA_CYCLE,
  KETIKA_LIMA_SLOTS,
  FASAL7_RAW_ANOMALIES,
  LAUH_HAYAT_RAW_P27,
  LAUH_HAYAT_FIXED_P27,
  REJANG_30_TAJUL_P65,
  REJANG_MSS1230_RESTORED,
  JODOH_45_TAJUL_P125,
  KASIH_BENCI_MOD6_P115,
  LETAK_CELAKA_MOD9_P122,
  NAGA_4_KUARTAL_P63,
  JEKIAN_10_P64,
  NAHAS_TAHUN_AKBAR_P108,
  FAL_RASUL_16_P30,
} from './data.js';

export const PLUGIN_META = Object.freeze({
  id: 'tajul-muluk',
  title: 'Kitab Tajul Muluk',
  subtitle: 'Percetakan Almuarif Sdn. Bhd., Pulau Pinang (Matan Murni, 149 hlm.)',
  script: 'Jawi / 28 Huruf Arab Murni',
});

const DAYS_7 = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];

/**
 * Pure 28-letter Arabic Mashriqi Hisab Jummal Kabir & Saghir (PDF pp. 11, 16, 24, 65, 124–125).
 * Tajul Muluk does NOT define extra Jawi letters (چ ڠ ڤ ݢ ڽ); any such letter is flagged explicitly!
 */
export function sumAbjadTajulMuluk(arabicText) {
  const clean = String(arabicText || '').trim();
  let kabir = 0;
  let saghir = 0;
  const unknownJawi = [];
  const breakdown = [];

  for (const ch of clean) {
    if (/\s|[\u064B-\u065F\u0670\u0640]/.test(ch)) continue;
    if (ABJAD_TAJUL_MULUK[ch] !== undefined) {
      const v = ABJAD_TAJUL_MULUK[ch];
      kabir += v;
      const spell = LETTER_SPELLING_SAGHIR[ch] || '';
      let sv = 0;
      for (const sc of spell) sv += ABJAD_TAJUL_MULUK[sc] || 0;
      saghir += sv;
      breakdown.push({ ch, value: v, saghirValue: sv });
    } else if ('چڠڤݢگڽء'.includes(ch)) {
      unknownJawi.push(ch);
      breakdown.push({ ch, value: 0, note: 'Huruf Jawi tidak ada di tabel Abjad 28 huruf Tajul Muluk' });
    }
  }
  return { raw: clean, kabir, saghir, unknownJawi, breakdown };
}

/**
 * 1. Kalender Hijriah Hisab 30 Tahun (Bab 1 Fasal 1–3) + Daur 8 Tahun / Umdat al-Tullab (Fasal 5–8)
 */
export function calcHijriCalendarHisab({ hijriYear, hijriMonth = 1 }) {
  const rem30 = mod1(hijriYear, 30);
  const isKabisah = KABISAH_30_SET.has(rem30);

  // Bab 1 Fasal 2 (PDF p.10): 1 Muharram weekday from Base 900 H (1 Muharram 901 H = Ahad = 1)
  const E = hijriYear - 1 - 900;
  const q = Math.floor(E / 30);
  const r = ((E % 30) + 30) % 30;
  let k = 0;
  for (let i = 1; i <= r; i++) {
    if (KABISAH_30_SET.has(i)) k += 1;
  }
  const b = r - k;
  const totalShift = 5 * q + 5 * k + 4 * b + 1;
  const muharram1Ordinal = mod1(totalShift, 7); // 1=Ahad .. 7=Sabtu

  // Bab 1 Fasal 3 (PDF p.11): Wasilat al-Tullab month initial day
  const mInfo = WASILAT_MONTH_LETTERS[(hijriMonth - 1) % 12];
  const month1WasilatOrdinal = mod1(muharram1Ordinal + mInfo.val - 1, 7);

  // Bab 1 Fasal 5–8 (PDF pp. 13, 15–16): Daur 8 Tahun mulai Wau + Umdat al-Tullab
  const rem8 = mod1(hijriYear, 8);
  const daurYear = DAUR_8_FROM_WAU[rem8 - 1];
  const umdatM = UMDAT_MONTH_LETTERS[(hijriMonth - 1) % 12];
  const umdatSum = mod1(daurYear.val + umdatM.val, 7);
  // Arba'iyah: 1=Rabu(4), 2=Khamis(5), 3=Jumaat(6), 4=Sabtu(7), 5=Ahad(1), 6=Isnin(2), 7=Selasa(3)
  const arbaiyahOrdinal = mod1(3 + umdatSum, 7);
  const khamisiyahOrdinal = mod1(4 + umdatSum, 7);

  const yearOmen = YEAR_OMEN_1MUHARRAM_P22[muharram1Ordinal];
  const royalWarAdvice = isKabisah
    ? 'Tahun Kabisah (355 hr): kurang baik untuk memulai perang besar / menaklukkan benteng (hlm. 22).'
    : 'Tahun Basitah (354 hr): baik untuk peperangan & membangun benteng/istana (hlm. 22).';

  const bVer = createBadge('VERBATIM', 'Tajul Muluk Bab 1 Fasal 1–8 & Bab 2 Fasal 5 (PDF hlm. 9–16, 22)', { kitabId: PLUGIN_META.id });
  const bEnh = createBadge('ENHANCEMENT', 'Tajul Muluk PDF hlm. 12 (Rekonstruksi Dairah Hawalah)', {
    kitabId: PLUGIN_META.id,
    rationale: 'Roda dalam diagram Dairah Hawalah hlm. 12 kosong pada seluruh 3 salinan PDF; direkonstruksi otomatis dari kaidah Fasal 4–5.',
  });

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'hijri-hisab-30-8',
    title: `Hisab Tarikh Hijriah ${hijriYear} H — ${mInfo.name}`,
    summary: `1 Muharram: ${DAYS_7[muharram1Ordinal - 1]} (${isKabisah ? 'Kabisah 355 hr' : 'Basitah 354 hr'}) • Daur 8: ${daurYear.name} (${daurYear.letter}) • 1 ${mInfo.name}: ${DAYS_7[month1WasilatOrdinal - 1]} (Wasilat) / ${DAYS_7[arbaiyahOrdinal - 1]} (Arba'iyah)`,
    badges: [bVer, bEnh],
    auditTrail: [
      createStep('Siklus 30 Thn (Fasal 1)', `${hijriYear} mod* 30 = ${rem30} ∈ Kabisah{2,5,7,10,13,15,18,21,24,26,29}?`, isKabisah ? 'Kabisah (355 hr)' : 'Basitah (354 hr)', bVer),
      createStep('1 Muharram (Fasal 2, basis 900 H)', `E=${E} = ${q}×30 + ${r} (k=${k}, b=${b}) → S=${totalShift} mod* 7`, `${muharram1Ordinal} (${DAYS_7[muharram1Ordinal - 1]})`, bVer),
      createStep('1 Bulan via Wasilat (Fasal 3)', `${DAYS_7[muharram1Ordinal - 1]} + Huruf ${mInfo.letter}(${mInfo.val}) − 1`, DAYS_7[month1WasilatOrdinal - 1], bVer),
      createStep('Daur Kecil 8 Thn (Fasal 5, mulai Wau)', `${hijriYear} mod* 8 = ${rem8} → ${daurYear.name} (${daurYear.letter}=${daurYear.val})`, `Umdat ${umdatM.letter}(${umdatM.val}) → S=${umdatSum} → Arba'iyah: ${DAYS_7[arbaiyahOrdinal - 1]}, Khamisiyah: ${DAYS_7[khamisiyahOrdinal - 1]}`, bVer),
    ],
    data: {
      hijriYear, hijriMonth, monthName: mInfo.name, isKabisah, rem30,
      muharram1: DAYS_7[muharram1Ordinal - 1],
      muharram1Ordinal,
      month1Wasilat: DAYS_7[month1WasilatOrdinal - 1],
      daurYear,
      month1Arbaiyah: DAYS_7[arbaiyahOrdinal - 1],
      month1Khamisiyah: DAYS_7[khamisiyahOrdinal - 1],
      yearOmen,
      royalWarAdvice,
    },
  });
}

/**
 * 2. Hari Sa'ad & Nahas (Bab 2 Fasal 1–2, p.71–72, p.108–109) + Ketika Lima (Fasal 4) + Perang Mod 8
 */
export function calcDailyOmensAndKetika({ hijriMonth = 1, hijriDay = 1, mode = 'enhanced' }) {
  const day = Math.min(30, Math.max(1, hijriDay));
  const jafarDay = LUNAR_30_JAFAR_P17[day];

  // 7 Nahas cipher verse: {3, 5, 13, 16, 21, 24, 25} (Jadwal 8 raw print adds typo 26!)
  const nahasCipherSet = new Set([3, 5, 13, 16, 21, 24, 25]);
  const nahasHukamaSet = new Set([3, 5, 7, 13, 16, 21, 24]);
  const isNahasCipher = nahasCipherSet.has(day) || (mode === 'raw' && day === 26);
  const isNahasHukama = nahasHukamaSet.has(day);

  // Formula 25 - 2m (p.71–72; Rejab m=7 prints typo 9 instead of 11!)
  const kenangDayRaw = hijriMonth === 7 ? 9 : 25 - 2 * hijriMonth;
  const kenangDayFixed = 25 - 2 * hijriMonth;
  const isKenangDay = day === (mode === 'enhanced' ? kenangDayFixed : kenangDayRaw);

  // Nahas Tahun Akbar / Kala / Celaka (p.108–109)
  const akbarRow = NAHAS_TAHUN_AKBAR_P108[hijriMonth] || { akbar: [], kala: [], celaka: [] };
  const isNahasAkbar = (akbarRow.akbar || []).includes(day);
  const isKala = (akbarRow.kala || []).includes(day);
  const isCelaka = (akbarRow.celaka || []).includes(day);

  // Ketika Lima (5x5 cyclic, p.21–22): Row d = (day - 1) mod 5, Col t = 0..4 -> cycle[(t - d) mod 5]
  const rowIdx = (day - 1) % 5;
  const ketikaSlots = KETIKA_LIMA_SLOTS.map((slotName, colIdx) => {
    const k = KETIKA_LIMA_CYCLE[((colIdx - rowIdx) % 5 + 5) % 5];
    return { slot: slotName, ...k };
  });

  // 30-Day Warfare Mod 8 (Jadwal 11, p.21)
  const r8 = day % 8;
  let warfare30 = 'Keduanya Ghalib';
  if ([1, 4, 6].includes(r8)) warfare30 = 'Penyerang Ghalib, Yang Diserang Maghlub';
  else if ([2, 0].includes(r8)) warfare30 = 'Penyerang Maghlub, Yang Diserang Ghalib';
  else if ([3, 7].includes(r8)) warfare30 = 'Seri (Tiada Ghalib & Tiada Maghlub)';

  const badges = [
    createBadge('VERBATIM', 'Tajul Muluk Bab 2 Fasal 1–4 & hlm. 71–72, 108–109', { kitabId: PLUGIN_META.id }),
  ];
  if (day === 26) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Tajul Muluk PDF hlm. 20 (Jadwal 8)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Tgl 26 bertanda Nahas di Jadwal 8',
      rationale: 'Pada bait sandi huruf ke-26 adalah د (tanpa titik = Sa\'d); tanda nahas di Jadwal 8 adalah salah cetak.',
    }));
  }
  if (hijriMonth === 7) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Tajul Muluk PDF hlm. 72 (Tanggal Kenang Rejab)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Rejab = 9 (سمبیلن)',
      rationale: 'Pola aritmetis pasti 25 − 2m menghasilkan 23, 21, 19, 17, 15, 13, [11], 9, 7, 5, 3, 1.',
    }));
  }
  if (akbarRow.missingInP109) {
    badges.push(createBadge('SOURCE_GAP', 'Tajul Muluk PDF hlm. 108→109 (Nahas Tahun Akbar)', {
      kitabId: PLUGIN_META.id,
      rationale: 'Rabi\'ul Awwal hilang pada pergantian halaman hlm. 108→109 sehingga tanggal Kala & Celaka-nya tidak tercetak.',
    }));
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'saad-nahas-ketika',
    title: `Hari Sa'ad / Nahas & Ketika Lima — Tgl ${day} Bulan ke-${hijriMonth}`,
    summary: `${isNahasCipher || isNahasHukama || isNahasAkbar ? 'WASPADA NAHAS' : 'RELATIF SA\'AD'} • Ketika Lima pagi: ${ketikaSlots[0].key} (${ketikaSlots[0].status})`,
    badges,
    auditTrail: [
      createStep('30 Hari Lunar (Ja\'far al-Sadiq)', `Tgl ${day}`, jafarDay, badges[0]),
      createStep('Saringan Nahas Bulanan', `Sandi {3,5,13,16,21,24,25} | Hukama {3,5,7,13,16,21,24} | Kenang tgl ${mode === 'enhanced' ? kenangDayFixed : kenangDayRaw}`, `Sandi=${isNahasCipher}, Hukama=${isNahasHukama}, Kenang=${isKenangDay}, Akbar=${isNahasAkbar}`, badges[badges.length - 1]),
      createStep('Ketika Lima (Tgl mod 5)', `Baris ${rowIdx + 1} (${day}, ...)`, ketikaSlots.map((s) => `${s.slot}:${s.key}`).join(' | '), badges[0]),
    ],
    data: {
      day, jafarDay, isNahasCipher, isNahasHukama, isKenangDay,
      kenangDay: mode === 'enhanced' ? kenangDayFixed : kenangDayRaw,
      isNahasAkbar, isKala, isCelaka, akbarRow, ketikaSlots, warfare30,
    },
  });
}

/**
 * 3. ALL THREE DISTINCT Ghalib & Maghlub Systems inside Tajul Muluk!
 */
export function calcGhalib3Modes({ name1Ar, name2Ar, hijriDay = 1, mode = 'enhanced' }) {
  const s1 = sumAbjadTajulMuluk(name1Ar);
  const s2 = sumAbjadTajulMuluk(name2Ar);

  // Mode 1: Bab 2 Fasal 7 — Ja'far al-Sadiq (Mod 9; ALL equal = Attacker wins!)
  const r1 = s1.kabir > 0 ? mod1(s1.kabir, 9) : 1;
  const r2 = s2.kabir > 0 ? mod1(s2.kabir, 9) : 1;
  const pairKey = `${Math.min(r1, r2)}-${Math.max(r1, r2)}`;
  let f7Winner = '';
  let f7Errata = false;
  if (r1 === r2) {
    f7Winner = `Pihak 1 / Penyerang (seri ${r1} vs ${r2} → penyerang selalu menang di Fasal 7)`;
  } else if (mode === 'raw' && FASAL7_RAW_ANOMALIES[pairKey]) {
    const w = FASAL7_RAW_ANOMALIES[pairKey];
    f7Winner = (r1 === w ? `Pihak 1 (${r1})` : `Pihak 2 (${r2})`) + ' [Cetakan Mentah Anomali]';
    f7Errata = true;
  } else {
    const sameP = (r1 % 2) === (r2 % 2);
    const w = sameP ? Math.min(r1, r2) : Math.max(r1, r2);
    f7Winner = r1 === w ? `Pihak 1 (sisa ${r1})` : `Pihak 2 (sisa ${r2})`;
    if (FASAL7_RAW_ANOMALIES[pairKey]) f7Errata = true;
  }

  // Mode 2: Bab 2 Fasal 8 — Abu Ma'syar (RAW SUM WITHOUT MOD 9 — INVERTED PARITY LAW!)
  let f8Winner = '';
  let f8Rule = '';
  if (s1.kabir === s2.kabir) {
    if (s1.kabir % 2 === 0) {
      f8Winner = `Pihak 2 / Bertahan (seri genap ${s1.kabir})`;
      f8Rule = 'Sama & Genap → Bertahan (Matlub) menang.';
    } else {
      f8Winner = `Pihak 1 / Penyerang (seri ganjil ${s1.kabir})`;
      f8Rule = 'Sama & Ganjil → Penyerang (Talib) menang.';
    }
  } else if ((s1.kabir % 2) !== (s2.kabir % 2)) {
    const w = Math.min(s1.kabir, s2.kabir);
    f8Winner = s1.kabir === w ? `Pihak 1 (${s1.kabir})` : `Pihak 2 (${s2.kabir})`;
    f8Rule = 'Beda Paritas (Ganjil vs Genap) → BILANGAN KECIL MENANG (kebalikan Mod 9!).';
  } else {
    const w = Math.max(s1.kabir, s2.kabir);
    f8Winner = s1.kabir === w ? `Pihak 1 (${s1.kabir})` : `Pihak 2 (${s2.kabir})`;
    f8Rule = 'Sama Paritas & Tak Sama → BILANGAN BESAR MENANG (kebalikan Mod 9!).';
  }

  // Mode 3: Rejang 30 Hari Hewan Memerang (PDF p.65; Hari 13–14 dipulihkan dgn badge ENHANCEMENT dari PNM MSS 1230 hlm. 7–8!)
  const day = Math.min(30, Math.max(1, hijriDay));
  const rejangRaw = REJANG_30_TAJUL_P65[day];
  const rejangRestored = !rejangRaw ? REJANG_MSS1230_RESTORED[day] || null : null;
  const rejang = rejangRaw || (mode === 'enhanced' ? rejangRestored : null);

  const badges = [
    createBadge('VERBATIM', 'Tajul Muluk Bab 2 Fasal 7–8 (hlm. 24–25) & hlm. 65', { kitabId: PLUGIN_META.id }),
  ];
  if (f7Errata) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', `Tajul Muluk Fasal 7 (${pairKey})`, {
      kitabId: PLUGIN_META.id,
      originalRaw: `Cetakan hlm. 24–25 memenangkan ${FASAL7_RAW_ANOMALIES[pairKey]}`,
      rationale: 'Pasangan ini menyimpang dari hukum paritas Fasal 7 (7 anomali cetak ditemukan pada audit).',
    }));
  }
  if (!rejangRaw) {
    if (mode === 'enhanced' && rejangRestored) {
      badges.push(createBadge('ENHANCEMENT', `Pemulihan Manuskrip PNM MSS 1230 hlm. 7–8 (Rejang Tgl ${day})`, {
        kitabId: PLUGIN_META.id,
        originalRaw: `Tanggal ${day} hilang pada cetakan Tajul Muluk Penang hlm. 65`,
        rationale: 'Dipulihkan secara transparan dari manuskrip asli Melayu Jawi Perpustakaan Negara Malaysia MSS 1230 (Ketika Rejang, hlm. 7–8) tanpa mengubah Mode Asli Penang.',
      }));
    } else {
      badges.push(createBadge('SOURCE_GAP', `Tajul Muluk PDF hlm. 65 (Rejang Tgl ${day})`, {
        kitabId: PLUGIN_META.id,
        rationale: 'Tanggal 13 dan 14 hilang total pada cetakan Rejang 30 Hari hlm. 65 (aktif pada Mode Penyempurnaan via PNM MSS 1230).',
      }));
    }
  }
  if (s1.unknownJawi.length || s2.unknownJawi.length) {
    badges.push(createBadge('SOURCE_GAP', 'Tajul Muluk Abjad 28 Huruf Arab Murni', {
      kitabId: PLUGIN_META.id,
      rationale: `Huruf Jawi [${[...s1.unknownJawi, ...s2.unknownJawi].join(', ')}] tidak memiliki bobot di tabel 28 huruf Arab Tajul Muluk (dihitung 0 agar tidak mencampur tabel Bintang Dua Belas!).`,
    }));
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'ghalib-3-modes',
    title: 'Ghalib & Maghlub — 3 Sistem Terpisah Tajul Muluk',
    summary: `Fasal 7 (Mod 9): ${f7Winner} | Fasal 8 (Raw Sum): ${f8Winner}`,
    badges,
    auditTrail: [
      createStep('Jummal Kabir Pihak 1 & 2', `${s1.raw} (${s1.kabir}, Saghir ${s1.saghir}) vs ${s2.raw} (${s2.kabir}, Saghir ${s2.saghir})`, `Mod 9: ${r1} vs ${r2}`, badges[0]),
      createStep('Fasal 7 (Ja\'far al-Sadiq Mod 9)', 'Seri=Penyerang; sama paritas=kecil, beda=besar', f7Winner, badges[0]),
      createStep('Fasal 8 (Abu Ma\'syar Raw Sum)', f8Rule, f8Winner, badges[0]),
      createStep('Rejang 30 Hari (hlm. 65)', `Tanggal Hijriah ${day}`, rejang || '[HILANG DI CETAKAN hlm. 65]', badges[badges.length - 1]),
    ],
    data: { s1, s2, r1, r2, fasal7: { winner: f7Winner, hasErrata: f7Errata }, fasal8: { winner: f8Winner, rule: f8Rule }, rejang30: { day, entry: rejang } },
  });
}

/**
 * 4. Lauh al-Hayat & Lauh al-Mamat — Syams al-Ma'arif Version (Bab 2 Fasal 9, PDF pp. 26–27)
 */
export function calcLauhSyamsAlMaarif({ nameAr, motherAr, dayOrdinal, hijriDay, mode = 'enhanced' }) {
  const n = sumAbjadTajulMuluk(nameAr);
  const m = sumAbjadTajulMuluk(motherAr);
  const sum = n.kabir + m.kabir + dayOrdinal + hijriDay + 20;
  const r = mod1(sum, 30);

  const isHayat = mode === 'enhanced' ? LAUH_HAYAT_FIXED_P27.has(r) : LAUH_HAYAT_RAW_P27.has(r);
  const pregnancyNote = isHayat
    ? (r % 2 === 1 ? 'Kehamilan (hlm. 27): Ganjil di Hayat = Perempuan' : 'Kehamilan (hlm. 27): Genap di Hayat = Laki-laki')
    : 'Kehamilan (hlm. 27): Jatuh di Lauh al-Mamat (waspada).';

  const badges = [
    createBadge('VERBATIM', 'Tajul Muluk Bab 2 Fasal 9 (Syams al-Ma\'arif, PDF hlm. 26–27)', { kitabId: PLUGIN_META.id }),
  ];
  if ([12, 21, 27, 28].includes(r)) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Tajul Muluk Jadwal 13 (hlm. 27)', {
      kitabId: PLUGIN_META.id,
      originalRaw: '12 terbalik jadi 21 (ganda); 27 hilang diganti 28 (ganda di kedua tabel)',
      rationale: 'Koreksi penempatan 12 & 27 ke Lauh al-Mamat memulihkan bijeksi 15+15 = 30 angka.',
    }));
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'lauh-syams-al-maarif',
    title: 'Lauh al-Hayat & Lauh al-Mamat (Versi Syams al-Ma\'arif)',
    summary: `Sisa ${r} → ${isHayat ? 'LAUH AL-HAYAT' : 'LAUH AL-MAMAT'} • ${pregnancyNote}`,
    badges,
    auditTrail: [
      createStep('Jumlah Formula Fasal 9', `Nama(${n.kabir}) + Ibu(${m.kabir}) + Hari(${dayOrdinal}) + TglHijri(${hijriDay}) + Us(20)`, sum, badges[0]),
      createStep('Modulo 30 & Lookup Jadwal 13', `mod*(${sum}, 30) = ${r}`, isHayat ? 'Lauh al-Hayat' : 'Lauh al-Mamat', badges[badges.length - 1]),
    ],
    data: { sum, r, isHayat, tablet: isHayat ? 'Lauh al-Hayat' : 'Lauh al-Mamat', pregnancyNote },
  });
}

/**
 * 5. Matriks Jodoh 45 Pasangan (Mod 9×9, 3 Resensi) + Kasih-Benci (Mod 6) + Letak Celaka (Mod 9)
 */
export function calcJodohAndCelaka({ maleAr, femaleAr, motherAr = '', fatherAr = '' }) {
  const m = sumAbjadTajulMuluk(maleAr);
  const f = sumAbjadTajulMuluk(femaleAr);
  const rm = m.kabir > 0 ? mod1(m.kabir, 9) : 1;
  const rf = f.kabir > 0 ? mod1(f.kabir, 9) : 1;
  const key = `${Math.min(rm, rf)}-${Math.max(rm, rf)}`;
  const pair = JODOH_45_TAJUL_P125[key];

  // Kasih-Benci Mod 6 (p.115)
  const sum6 = m.kabir + f.kabir;
  const r6 = sum6 > 0 ? mod1(sum6, 6) : 1;
  const kasihBenci = KASIH_BENCI_MOD6_P115[r6];

  // Letak Celaka Mod 9 (Ibu + Bapa + Diri, p.122)
  const mo = sumAbjadTajulMuluk(motherAr);
  const fa = sumAbjadTajulMuluk(fatherAr);
  const celakaSum = m.kabir + mo.kabir + fa.kabir;
  const celakaR = celakaSum > 0 ? mod1(celakaSum, 9) : 1;

  const badges = [
    createBadge('VERBATIM', 'Tajul Muluk PDF hlm. 62–63, 114–115, 122, 125–126', { kitabId: PLUGIN_META.id }),
  ];
  if (pair.hasRecensionDiff) {
    badges.push(createBadge('SOURCE_GAP', 'Tajul Muluk Pasangan (7,9) — 3 Resensi Berbeda', {
      kitabId: PLUGIN_META.id,
      rationale: 'Tiga salinan matriks di dalam Tajul Muluk (hlm. 63, 115, 126) memberi polaritas berbeda untuk (7,9); ketiganya ditampilkan verbatim.',
    }));
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'jodoh-mod9-mod6',
    title: 'Perjodohan Mod 9×9 (45 Pasangan) & Kasih-Benci Mod 6',
    summary: `Pasangan (${rm}, ${rf}): ${pair.status} | Kasih-Benci Mod 6: ${kasihBenci}`,
    badges,
    auditTrail: [
      createStep('Jodoh Terpisah Mod 9×9', `Laki(${m.kabir}→${rm}), Perempuan(${f.kabir}→${rf})`, `(${rm},${rf}): ${pair.status}`, badges[0]),
      createStep('Kasih-Benci Gabungan Mod 6', `(${m.kabir} + ${f.kabir}) mod* 6`, `${r6}: ${kasihBenci}`, badges[0]),
      createStep('Letak Celaka (hlm. 122)', `(Diri ${m.kabir} + Ibu ${mo.kabir} + Bapa ${fa.kabir}) mod* 9`, `${celakaR}: ${LETAK_CELAKA_MOD9_P122[celakaR]}`, badges[0]),
    ],
    data: { rm, rf, pairKey: key, pair, r6, kasihBenci, celakaR, celakaText: LETAK_CELAKA_MOD9_P122[celakaR] },
  });
}

/**
 * 6. Naga Mengedar 4 Kuartal & Jekian / Rijalul Ghaib 10 Hari (PDF pp. 63–64, 107)
 */
export function calcNagaAndJekian({ hijriMonth = 1, hijriDay = 1, mode = 'enhanced' }) {
  const naga = NAGA_4_KUARTAL_P63.find((q) => q.months.includes(hijriMonth)) || NAGA_4_KUARTAL_P63[0];
  const jKey = mod1(hijriDay, 10);
  const jekian = JEKIAN_10_P64[jKey];

  const badges = [
    createBadge('VERBATIM', 'Tajul Muluk PDF hlm. 63–64 & 107', { kitabId: PLUGIN_META.id }),
  ];
  if (jekian.missingInDiagram) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Tajul Muluk PDF hlm. 64 (Diagram Jekian Hari 9)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Label Hari 9 hilang pada gambar kompas',
      rationale: 'Teks prosa tepat di atas diagram menyebut posisi "Di Langit" untuk melengkapi siklus 10 hari.',
    }));
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'naga-jekian',
    title: 'Naga Mengedar di Bumi & Perjalanan Jekian (10 Hari)',
    summary: `Kepala Naga: ${naga.kepala} (Ekor: ${naga.ekor}) • Jekian Hari ${jKey}: ${jekian.dir}`,
    badges,
    auditTrail: [
      createStep('Kuartal Bulan Hijriah', naga.label, `Kepala ${naga.kepala} | Ekor ${naga.ekor} | Perut ${naga.perut} | Belakang ${naga.belakang}`, badges[0]),
      createStep('Siklus Jekian 10 Hari', `Tgl ${hijriDay} mod* 10 = ${jKey}`, `${jekian.dir} — ${jekian.advice}`, badges[badges.length - 1]),
    ],
    data: { naga, jKey, jekian },
  });
}

/**
 * 7. Fal Nama-Nama Rasul (4-bit binary wooden die, PDF pp. 30–32)
 */
export function lookupFalRasul(bitsStr) {
  const normalized = String(bitsStr || 'ه ه ه ه').trim();
  const entry = FAL_RASUL_16_P30.find((f) => f.code === normalized) || FAL_RASUL_16_P30[15];
  return {
    entry,
    all16: FAL_RASUL_16_P30,
    badge: createBadge('VERBATIM', 'Tajul Muluk Kitab al-Fal, PDF hlm. 30–32 (+ catatan kritik Syaikh Ahmad al-Fatani)', { kitabId: PLUGIN_META.id }),
  };
}

/**
 * 7b. Personal Name & Maternal Profile — Pure 28-Letter Arabic Mashriqi (PDF pp. 16, 26–27, 122)
 * Strictly uses Tajul Muluk's own 28-letter Abjad & Letak Celaka Mod 9 — NEVER borrows Kitab A's Jawi table!
 */
export function calcPersonalTajulProfile({ nameAr, motherAr = '', fatherAr = '', orthographyAdapted = false }) {
  const n = sumAbjadTajulMuluk(nameAr);
  const m = sumAbjadTajulMuluk(motherAr);
  const fa = sumAbjadTajulMuluk(fatherAr);
  const totalKabir = n.kabir + m.kabir + fa.kabir;
  const totalSaghir = n.saghir + m.saghir + fa.saghir;
  const celakaR = totalKabir > 0 ? mod1(totalKabir, 9) : 1;
  const celakaText = LETAK_CELAKA_MOD9_P122[celakaR];
  const unknownAll = [...n.unknownJawi, ...m.unknownJawi, ...fa.unknownJawi];

  const badges = [
    createBadge('VERBATIM', 'Tajul Muluk PDF hlm. 16, 26–27 & 122 (28 Huruf Arab Murni)', { kitabId: PLUGIN_META.id }),
  ];
  if (orthographyAdapted && !unknownAll.length) {
    badges.push(
      createBadge('ENHANCEMENT', 'Tajul Muluk Adaptasi Ejaan Arab 28 Huruf (Tanpa Huruf Gugur 0)', {
        kitabId: PLUGIN_META.id,
        rationale: 'Kitab Tajul Muluk hanya memuat 28 huruf Arab murni (tanpa ݢ/ڠ/ڤ/چ/ڽ). Sistem otomatis menyusun versi ejaan Arab 28 huruf tersendiri agar bunyi nama Nusantara tetap terbaca penuh tanpa mencampur tabel Kitab Bintang Dua Belas.',
      })
    );
  }
  if (unknownAll.length) {
    badges.push(
      createBadge('SOURCE_GAP', 'Tajul Muluk Abjad 28 Huruf Arab Murni', {
        kitabId: PLUGIN_META.id,
        rationale: `Huruf Jawi tambahan [${unknownAll.join(', ')}] tidak didefinisikan pada tabel 28 huruf Arab Tajul Muluk sehingga bernilai 0 di kitab ini (tidak dicampur dengan tabel Bintang Dua Belas).`,
      })
    );
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'personal-profile-tajul',
    title: 'Profil Abjad 28 Huruf Arab & Letak Waspada (Mod 9)',
    summary: `Jummal Kabir: ${totalKabir} (Saghir: ${totalSaghir}) • Titik Waspada Mod 9: ${celakaText}`,
    badges,
    auditTrail: [
      createStep('Abjad Arab Nama Diri (28 Huruf)', n.raw || '(kosong)', `Kabir ${n.kabir} | Saghir ${n.saghir}`, badges[0]),
      createStep('Abjad Arab Nama Ibu (28 Huruf)', m.raw || '(kosong)', `Kabir ${m.kabir} | Saghir ${m.saghir}`, badges[0]),
      createStep('Letak Celaka / Titik Waspada (hlm. 122)', `(${n.kabir} + ${m.kabir}${fa.kabir ? ` + ${fa.kabir}` : ''}) mod* 9`, `Sisa ${celakaR} → ${celakaText}`, badges[badges.length - 1]),
    ],
    data: {
      nameBreakdown: n,
      motherBreakdown: m,
      fatherBreakdown: fa,
      totalKabir,
      totalSaghir,
      celakaR,
      celakaText,
      unknownJawi: unknownAll,
    },
  });
}

/**
 * 7c. Rekonstruksi Matematis Dairah Hawalah (PDF hlm. 12 — Roda Dalam Kosong di Semua 3 Salinan!)
 * & Koreksi Jadwal 6 Sa'ah Malam (hlm. 16–17 — Malam Ahad & Jumaat tergeser −1 kolom di cetakan!)
 */
export function reconstructDairahHawalah({ hijriYear = 1448 }) {
  const activePos = mod1(hijriYear, 8);
  const sectors = DAUR_8_FROM_WAU.map((d, idx) => {
    // 1 Muharram shift per Arba'iyah (Umdat Muharram = Zai = 7 -> (val + 7) mod* 7 = val)
    const arbaiyahMuh1 = DAYS_7[mod1(3 + mod1(d.val, 7), 7) - 1];
    const khamisiyahMuh1 = DAYS_7[mod1(4 + mod1(d.val, 7), 7) - 1];
    return {
      sector: idx + 1,
      name: d.name,
      letter: d.letter,
      abjadVal: d.val,
      arbaiyahMuh1,
      khamisiyahMuh1,
      isActive: idx + 1 === activePos,
    };
  });
  return {
    hijriYear,
    activeSector: sectors[activePos - 1],
    sectors,
    badge: createBadge('ENHANCEMENT', 'Tajul Muluk PDF hlm. 12 (Rekonstruksi Dairah Hawalah dari Fasal 4–5)', {
      kitabId: PLUGIN_META.id,
      rationale: 'Lingkaran dalam diagram Dairah Hawalah kosong di seluruh 3 edisi PDF; direkonstruksi persis dari siklus 8 huruf mulai Wau (hlm. 13, 15–16).',
    }),
  };
}

const CHALDEAN_7_TM = [
  { name: 'Zuhal (Saturnus)', quality: 'Nahas' },
  { name: 'Musytari (Jupiter)', quality: 'Sa\'ad (Sangat Baik)' },
  { name: 'Mirrikh (Mars)', quality: 'Nahas' },
  { name: 'Syams (Matahari)', quality: 'Sa\'ad (Baik)' },
  { name: 'Zuhrah (Venus)', quality: 'Sa\'ad (Sangat Baik)' },
  { name: 'Utarid (Merkurius)', quality: 'Kondisional' },
  { name: 'Qamar (Bulan)', quality: 'Kondisional' },
];
// Day 1=Ahad(Syams=3), 2=Isnin(Qamar=6), 3=Selasa(Mirrikh=2), 4=Rabu(Utarid=5), 5=Khamis(Musytari=1), 6=Jumaat(Zuhrah=4), 7=Sabtu(Zuhal=0)
const DAY_RULER_IDX_TM = [3, 6, 2, 5, 1, 4, 0];

export function calcNightSaahJadwal6({ dayOrdinal = 1 }) {
  const dIdx = (mod1(dayOrdinal, 7) - 1);
  // Islamic Hijriah night-first continuity: Malam [Hari d] precedes Siang [Hari d], following Siang [Hari d-1]!
  // e.g. Malam Ahad follows Siang Sabtu (Zuhal=0): Jam 1 Malam Ahad = (0 + 12) mod 7 = 5 (Utarid), seamlessly ending before Siang Ahad (Syams=3)!
  const prevDayIdx = (dIdx + 6) % 7;
  const startPrevDay = DAY_RULER_IDX_TM[prevDayIdx];
  const nightHours = Array.from({ length: 12 }, (_, h) => {
    const p = CHALDEAN_7_TM[(startPrevDay + 12 + h) % 7];
    return { hour: h + 1, planet: p.name, quality: p.quality };
  });
  const hadPrintShiftBug = dayOrdinal === 1 || dayOrdinal === 6; // Malam Ahad & Malam Jumaat shifted -1 in print!
  return {
    dayName: DAYS_7[dIdx],
    hadPrintShiftBug,
    nightHours,
    badge: createBadge(hadPrintShiftBug ? 'ERRATA_FIX' : 'VERBATIM', 'Tajul Muluk Jadwal 6 Sa\'ah Malam (PDF hlm. 16–17)', {
      kitabId: PLUGIN_META.id,
      originalRaw: hadPrintShiftBug ? 'Malam Ahad & Malam Jumaat pada Jadwal 6 bergeser −1 kolom sehingga Jam ke-12 kosong' : undefined,
      rationale: 'Dipulihkan lewat kontinuitas 24 jam Chaldean Hijriah (Malam d menyambung Siang d−1): Jam Malam h = (PenguasaSiang[d−1] + 12 + h − 1) mod 7.',
    }),
  };
}

/**
 * Run complete isolated Tajul Muluk suite.
 */
export function runKitabTajulMulukSuite({ nameAr, motherAr, partnerAr, fatherAr = '', dayOrdinal = 1, hijriYear = 1447, hijriMonth = 7, hijriDay = 12, mode = 'enhanced', orthographyAdapted = false }) {
  return {
    meta: PLUGIN_META,
    personalProfile: calcPersonalTajulProfile({ nameAr, motherAr, fatherAr, orthographyAdapted }),
    calendarHisab: calcHijriCalendarHisab({ hijriYear, hijriMonth }),
    dairahHawalah: reconstructDairahHawalah({ hijriYear }),
    nightSaah6: calcNightSaahJadwal6({ dayOrdinal }),
    dailyOmens: calcDailyOmensAndKetika({ hijriMonth, hijriDay, mode }),
    ghalib3: partnerAr ? calcGhalib3Modes({ name1Ar: nameAr, name2Ar: partnerAr, hijriDay, mode }) : null,
    lauh: calcLauhSyamsAlMaarif({ nameAr, motherAr, dayOrdinal, hijriDay, mode }),
    jodohCelaka: partnerAr ? calcJodohAndCelaka({ maleAr: nameAr, femaleAr: partnerAr, motherAr, fatherAr }) : null,
    nagaJekian: calcNagaAndJekian({ hijriMonth, hijriDay, mode }),
    falRasulTable: FAL_RASUL_16_P30,
  };
}
