// ISOLATED ENGINE PLUGIN: Kitab C — Primbon Betaljemur Adammakna (KPH Cakraningrat, No. 1–337)
// Imports ONLY from ../../core/* and its own ./data.js. ZERO cross-kitab imports!

import { createBadge, createStep, createEngineResult, mod1 } from '../../core/provenance.js';
import { PASARAN, WEEKDAYS_ID } from '../../core/calendar.js';
import {
  NEPTU_STANDAR,
  NEPTU_RAKAM,
  NEPTU_RUMAH_176,
  NEPTU_NABI_298,
  AKSARA_STANDAR_20,
  AKSARA_NO18,
  AKSARA_NO19,
  AKSARA_NO114_NEPTU,
  NIKAH_NO15_MOD9,
  NIKAH_NO18_MOD9,
  NIKAH_NO16_MOD4,
  NIKAH_NO17_HARI28,
  NIKAH_NO19_MOD7,
  NIKAH_NO20_MOD5,
  NIKAH_NO22_PANCASUDA,
  NIKAH_NO23_MOD5,
  WIJI_5_NO92,
  PAL_SRIGATI_NO96,
  PANCASUDA_RAKAM_NO104,
  WATAK_MOD9_NO106,
  WATAK_MOD8_NO107,
  WATAK_NAMA_NO114,
  RAMALAN_NABI_NO116,
  PERBINTANGAN_WETON_NO117,
  KALA_WUKU_MOD10,
  WUKU_30_NO118,
  NAGA_BETALJEMUR_NO136,
  RIJALOLAH_NO140,
  SAAT_AGUNG_NO147,
  SAAT_AGUNG_NAMES,
  PRANATA_MANGSA_350_NO307,
  FOUR_WINDU_NO312,
  AKAD_HARI_NO34_JENIS1,
  AKAD_HARI_NO34_JENIS2,
  AKAD_HARI_NO34_JENIS3,
  SAAT_IJAB_SLOTS_NO35,
  SAAT_IJAB_PROPHETS_NO35,
  SAAT_IJAB_QUALITY_NO35,
  SAAT_IJAB_PASARAN_OFFSET,
  BINTANG_SUHARA_NO37,
  TARUB_NO39,
  ILMU_NUJUM_21_QUESTIONS,
  ILMU_NUJUM_BAGIAN_1_21,
  ILMU_NUJUM_RECOVERED_FROM_BABON,
} from './data.js';

export const PLUGIN_META = Object.freeze({
  id: 'betaljemur-adammakna',
  title: 'Kitab Primbon Betaljemur Adammakna',
  subtitle: 'KPH Cakraningrat — Terj. Ir. Wibatsu Harianto (1994, 261 hlm., No. 1–337)',
  script: 'Kalender Jawa & 20 Aksara Jawa Nglegena',
});

export function getNeptuStandar(weekdayId, pasaran) {
  const h = NEPTU_STANDAR.hari[weekdayId] ?? 5;
  const p = NEPTU_STANDAR.pasaran[pasaran] ?? 5;
  return { hari: h, pasaran: p, total: h + p };
}

export function getNeptuRakam(weekdayId, pasaran) {
  const h = NEPTU_RAKAM.hari[weekdayId] ?? 3;
  const p = NEPTU_RAKAM.pasaran[pasaran] ?? 2;
  return { hari: h, pasaran: p, total: h + p };
}

/**
 * 1. Kelahiran, Weton, 12 Perbintangan Weton (No. 117), 30 Wuku (No. 118),
 *    Pancasuda Rakam (No. 104), Wiji 5 (No. 92), Aksara Nama (No. 65 & No. 114), & Pal Srigati (No. 96)
 */
export function calcBirthAndDestiny({ cal, aksaraKeys = [], mode = 'enhanced' }) {
  const { weekdayId, pasaran, wetonLabel, pasaranIndex, wukuNumber } = cal.javanese;
  const nStd = getNeptuStandar(weekdayId, pasaran);
  const nRakam = getNeptuRakam(weekdayId, pasaran);

  // No. 92: 3 Pekan Berturut-turut (+0, +7, +14 days => Pasaran +0, +2, +4 mod 5!)
  const p1 = PASARAN[pasaranIndex];
  const p2 = PASARAN[(pasaranIndex + 2) % 5];
  const p3 = PASARAN[(pasaranIndex + 4) % 5];
  const wijiTotal =
    3 * nStd.hari +
    NEPTU_STANDAR.pasaran[p1] +
    NEPTU_STANDAR.pasaran[p2] +
    NEPTU_STANDAR.pasaran[p3];
  const wijiR = mod1(wijiTotal, 5);
  const wijiResult = WIJI_5_NO92[wijiR];

  // No. 104: Pancasuda Rakam (NEPTU KHUSUS!)
  const rakamR = mod1(nRakam.total, 7);
  const pancasudaRakam = PANCASUDA_RAKAM_NO104[rakamR];

  // No. 106 (Mod 9) & No. 107 (Mod 8)
  const mod9R = mod1(nStd.total, 9);
  const mod8R = mod1(nStd.total, 8);

  // No. 116 (12 Nabi) & No. 117 (12 Perbintangan Weton 7..18)
  const nabi116 = RAMALAN_NABI_NO116[nStd.total];
  const bintang117 = PERBINTANGAN_WETON_NO117[nStd.total];

  // No. 118 (30 Wuku + Kala Mod 10)
  const wukuInfo = WUKU_30_NO118[(wukuNumber - 1) % 30];
  const kalaMod10 = KALA_WUKU_MOD10[mod1(wukuNumber, 10)];

  // No. 65 (Nama bayi mod 5 == 0, Aksara 1..20) & No. 114 (Neptu + Jem depan+akhir, siklus 21)
  const aksaraSum65 = aksaraKeys.reduce((acc, k) => acc + (AKSARA_STANDAR_20[k] || 0), 0);
  const no65Total = nStd.total + aksaraSum65;
  const no65Rem = no65Total % 5;

  let no114 = null;
  if (aksaraKeys.length >= 1) {
    const firstKey = aksaraKeys[0];
    const lastKey = aksaraKeys[aksaraKeys.length - 1];
    const v1 = (AKSARA_NO114_NEPTU[firstKey] || 0) + (AKSARA_STANDAR_20[firstKey] || 0);
    const v2 = (AKSARA_NO114_NEPTU[lastKey] || 0) + (AKSARA_STANDAR_20[lastKey] || 0);
    const total114 = v1 + v2;
    const idx21 = (((total114 - 5) % 21) + 21) % 21;
    no114 = {
      firstKey, lastKey, v1, v2, total: total114,
      watak: WATAK_NAMA_NO114[idx21],
    };
  }

  // No. 96: Pal Srigati 108 tahun (18 slots × 6 yrs)
  const srigatiRow = PAL_SRIGATI_NO96[nStd.total].map((val, idx) => ({
    ageStart: idx * 6,
    ageEnd: (idx + 1) * 6,
    score: nStd.total === 14 && idx === 15 && mode === 'raw' ? 'i [typo]' : val,
    numericScore: val,
    isErrataCell: nStd.total === 14 && idx === 15,
  }));

  const badges = [
    createBadge('VERBATIM', 'Betaljemur No. 2, 65, 92, 96, 104, 106–107, 114, 116–118', { kitabId: PLUGIN_META.id }),
  ];
  if (cal.shiftedForJawaAsar) {
    badges.push(createBadge('ENHANCEMENT', 'Betaljemur No. 293 (hlm. 224 — Pergantian Malam Asar 16.00)', {
      kitabId: PLUGIN_META.id,
      rationale: 'Jam lahir ≥ 16.00 digeser +1 hari ke malam hari Jawa berikutnya sesuai Catatan No. 293.',
    }));
  }
  if (nStd.total === 14) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Betaljemur No. 96 (Pal Srigati Neptu 14 Usia 96)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Tercetak huruf "i" pada kolom usia 96',
      rationale: 'Periodisitas eksak 14 kolom baris 14 membuktikan nilai sebenarnya adalah 1.',
    }));
  }
  const wukuEffective =
    mode === 'enhanced' && wukuInfo.kayuRecovered
      ? { ...wukuInfo, kayu: wukuInfo.kayuRecovered }
      : wukuInfo;
  if (wukuInfo.errata) {
    if (mode === 'enhanced' && wukuInfo.kayuRecovered) {
      badges.push(createBadge('ENHANCEMENT', `Betaljemur No. 118 (Wuku ${wukuInfo.name} — Tradisi Pawukon)`, {
        kitabId: PLUGIN_META.id,
        originalRaw: wukuInfo.kayu,
        rationale: wukuInfo.errata,
      }));
    } else {
      badges.push(createBadge('SOURCE_GAP', `Betaljemur No. 118 (Wuku ${wukuInfo.name})`, {
        kitabId: PLUGIN_META.id,
        rationale: wukuInfo.errata,
      }));
    }
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'birth-destiny-profile',
    title: `Profil Kelahiran Jawa — ${wetonLabel} (Neptu ${nStd.total}) • Wuku ${wukuInfo.name}`,
    summary: `Bintang Weton (No. 117): ${bintang117.name} • Pancasuda Rakam (No. 104): ${pancasudaRakam.split(' — ')[0]} • Wiji (No. 92): ${wijiResult.wiji}`,
    badges,
    auditTrail: [
      createStep('Neptu Standar (No. 2)', `${weekdayId}(${nStd.hari}) + ${pasaran}(${nStd.pasaran})`, nStd.total, badges[0]),
      createStep('Neptu Rakam Khusus (No. 104)', `${weekdayId}(${nRakam.hari}) + ${pasaran}(${nRakam.pasaran}) = ${nRakam.total} mod* 7`, `${rakamR}: ${pancasudaRakam}`, badges[0]),
      createStep('Wiji 3 Pekan (No. 92)', `${weekdayId} ${p1} + ${p2} + ${p3} = ${wijiTotal} mod* 5`, `${wijiR}: ${wijiResult.wiji}`, badges[0]),
      createStep('12 Perbintangan Weton (No. 117)', `Neptu ${nStd.total} ∈ [7..18]`, `${bintang117.name} (${bintang117.origin})`, badges[0]),
      createStep('Nama Aksara No. 65 & No. 114', `Nglegena [${aksaraKeys.join(', ')}]`, `No.65: ${no65Total} mod 5 = ${no65Rem} (${no65Rem === 0 ? 'Cocok/Baik' : 'Bersisa ' + no65Rem}) | No.114: ${no114 ? no114.total + ' → ' + no114.watak : '-'}`, badges[0]),
    ],
    data: {
      wetonLabel, nStd, nRakam,
      wiji92: { total: wijiTotal, r: wijiR, ...wijiResult, weeks: [p1, p2, p3] },
      pancasuda104: { total: nRakam.total, r: rakamR, text: pancasudaRakam },
      mod9_106: { r: mod9R, text: WATAK_MOD9_NO106[mod9R] },
      mod8_107: { r: mod8R, text: WATAK_MOD8_NO107[mod8R] },
      nabi116, bintang117,
      wuku118: { ...wukuEffective, kala: kalaMod10 },
      nama65: { aksaraKeys, aksaraSum: aksaraSum65, total: no65Total, rem: no65Rem, isCocok: no65Rem === 0 },
      nama114: no114,
      palSrigati96: srigatiRow,
    },
  });
}

/**
 * 2. Complete 11-System Marriage Suite (No. 15–25 — strictly isolated Aksara tables No. 18, 19, 20, 21!)
 */
export function calcMarriageSuite({ cal1, aksara1 = [], cal2, aksara2 = [] }) {
  const w1 = getNeptuStandar(cal1.javanese.weekdayId, cal1.javanese.pasaran);
  const w2 = getNeptuStandar(cal2.javanese.weekdayId, cal2.javanese.pasaran);
  const sumW = w1.total + w2.total;

  // No. 15: Mod 9 x Mod 9
  const r15_1 = mod1(w1.total, 9);
  const r15_2 = mod1(w2.total, 9);
  const k15 = `${Math.min(r15_1, r15_2)}-${Math.max(r15_1, r15_2)}`;
  const no15 = { r1: r15_1, r2: r15_2, pair: k15, meaning: NIKAH_NO15_MOD9[k15] };

  // No. 16: Mod 4
  const r16 = mod1(sumW, 4);
  const no16 = { sum: sumW, r: r16, meaning: NIKAH_NO16_MOD4[r16] };

  // No. 17: 28 Pasangan Hari Kelahiran (Ahad=0..Sabtu=6)
  const d1 = cal1.javanese.weekdayIndex;
  const d2 = cal2.javanese.weekdayIndex;
  const k17 = `${Math.min(d1, d2)}-${Math.max(d1, d2)}`;
  const no17 = {
    pairLabel: `${cal1.javanese.weekdayId} + ${cal2.javanese.weekdayId}`,
    key: k17,
    meaning: NIKAH_NO17_HARI28[k17],
  };

  // No. 18: Custom Aksara No. 18 (front + back each -> mod 9 x mod 9)
  let no18 = null;
  let no19 = null;
  let no20 = null;
  let no21 = null;
  if (aksara1.length && aksara2.length) {
    const f1 = aksara1[0], l1 = aksara1[aksara1.length - 1];
    const f2 = aksara2[0], l2 = aksara2[aksara2.length - 1];

    const s18_1 = (AKSARA_NO18[f1] || 0) + (AKSARA_NO18[l1] || 0);
    const s18_2 = (AKSARA_NO18[f2] || 0) + (AKSARA_NO18[l2] || 0);
    const r18_1 = mod1(s18_1, 9);
    const r18_2 = mod1(s18_2, 9);
    const k18 = `${Math.min(r18_1, r18_2)}-${Math.max(r18_1, r18_2)}`;
    no18 = { f1, l1, s1: s18_1, r1: r18_1, f2, l2, s2: s18_2, r2: r18_2, pair: k18, meaning: NIKAH_NO18_MOD9[k18] };

    // No. 19: Custom Aksara No. 19 (all 4 summed -> mod 7)
    const s19_1 = (AKSARA_NO19[f1] || 0) + (AKSARA_NO19[l1] || 0);
    const s19_2 = (AKSARA_NO19[f2] || 0) + (AKSARA_NO19[l2] || 0);
    const s19 = s19_1 + s19_2;
    const r19 = mod1(s19, 7);
    no19 = { s1: s19_1, s2: s19_2, sum: s19, r: r19, meaning: NIKAH_NO19_MOD7[r19] };

    // No. 20: Standard Aksara 1..20 (front only -> mod 5)
    const s20 = (AKSARA_STANDAR_20[f1] || 0) + (AKSARA_STANDAR_20[f2] || 0);
    const r20 = mod1(s20, 5);
    no20 = { f1, f2, sum: s20, r: r20, meaning: NIKAH_NO20_MOD5[r20] };

    // No. 21: Makam Agung / Kraton Mulyo (4 sides of 5 letters)
    const lineOf = (k) => {
      const idx = (AKSARA_STANDAR_20[k] || 1) - 1;
      return Math.floor(idx / 5) + 1; // 1=I, 2=II, 3=III, 4=IV
    };
    const ln1 = lineOf(f1);
    const ln2 = lineOf(f2);
    const roman = ['', 'I', 'II', 'III', 'IV'];
    let verdict21 = 'Nunggal Kraton Mulyo (Baik — tulus & saling mengasihi)';
    if (ln1 !== ln2) {
      // I loses to IV, IV loses to III, III loses to II, II loses to I
      const beats = { 4: 1, 3: 4, 2: 3, 1: 2 };
      if (beats[ln1] === ln2) verdict21 = `Tidak segaris (Jelek — Garis ${roman[ln1]} mengalahkan Garis ${roman[ln2]})`;
      else if (beats[ln2] === ln1) verdict21 = `Tidak segaris (Jelek — Garis ${roman[ln2]} mengalahkan Garis ${roman[ln1]})`;
      else verdict21 = `Tidak segaris berseberangan (Garis ${roman[ln1]} vs Garis ${roman[ln2]} — Jelek)`;
    }
    no21 = { f1, f2, line1: roman[ln1], line2: roman[ln2], sameLine: ln1 === ln2, verdict: verdict21 };
  }

  // No. 22: Hybrid Mod 10 / Mod 7 Pancasuda (p.17!)
  const mod10 = sumW % 10;
  const usedDivisor22 = (mod10 >= 1 && mod10 <= 7) ? 10 : 7;
  const r22 = usedDivisor22 === 10 ? mod10 : mod1(sumW, 7);
  const no22 = { sum: sumW, divisor: usedDivisor22, r: r22, ...NIKAH_NO22_PANCASUDA[r22] };

  // No. 23: Mod 5 (Sri, Dana, Lara, Pati, Lungguh — p.17!)
  const r23 = mod1(sumW, 5);
  const no23 = { sum: sumW, r: r23, meaning: NIKAH_NO23_MOD5[r23] };

  // No. 24 & No. 25: Full Hari+Pasaran+Bulan+Tanggal+Tahun (p.17–18)
  const full1 = w1.total + (NEPTU_STANDAR.bulan[cal1.jawa.monthName] || 1) + cal1.jawa.day + (NEPTU_STANDAR.tahun[cal1.jawa.winduYearName] || 1);
  const full2 = w2.total + (NEPTU_STANDAR.bulan[cal2.jawa.monthName] || 1) + cal2.jawa.day + (NEPTU_STANDAR.tahun[cal2.jawa.winduYearName] || 1);
  const fullSum = full1 + full2;
  const r24 = mod1(fullSum, 9);
  const cat24 = [1, 4, 7].includes(r24) ? 'Wali (Tidak Baik)' : [2, 5, 8].includes(r24) ? 'Penghulu (Sedang)' : 'Pengantin (Baik)';
  const r25 = mod1(fullSum, 3);
  const cat25 = r25 === 1 ? 'Begja (Baik)' : r25 === 2 ? 'Lara (Tidak Baik)' : 'Pati (Sangat Jelek)';

  const b = createBadge('VERBATIM', 'Betaljemur No. 15–25 (hlm. 12–18 — 4 Tabel Aksara & Hybrid Mod 10/7 Terisolasi)', { kitabId: PLUGIN_META.id });

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'marriage-suite-11',
    title: `Perhitungan Jodoh & Nikah Betaljemur (No. 15–25)`,
    summary: `No.15: ${no15.meaning} • No.22 (${no22.divisor}): ${no22.name} • No.23: ${no23.meaning} • No.24: ${cat24}`,
    badges: [b],
    auditTrail: [
      createStep('No. 15 (Weton Mod 9×9)', `${w1.total}→${r15_1} & ${w2.total}→${r15_2}`, `(${k15}): ${no15.meaning}`, b),
      createStep('No. 16 (Weton Mod 4)', `${sumW} mod* 4`, `${r16}: ${no16.meaning}`, b),
      createStep('No. 18 & 19 (Aksara Khusus)', no18 ? `No.18:(${no18.pair}) | No.19:${no19.sum}→${no19.r}` : '—', no18 ? `${no18.meaning} | ${no19.meaning}` : '—', b),
      createStep('No. 22 (Hybrid Mod 10/7)', `${sumW} mod 10 = ${mod10} → pakai pembagi ${usedDivisor22}`, `${r22}: ${no22.name}`, b),
      createStep('No. 23, 24 & 25', `Weton=${sumW} | Penuh=${fullSum}`, `No.23:${no23.meaning} | No.24:${cat24} | No.25:${cat25}`, b),
    ],
    data: { no15, no16, no17, no18, no19, no20, no21, no22, no23, no24: { full1, full2, fullSum, r: r24, result: cat24 }, no25: { fullSum, r: r25, result: cat25 } },
  });
}

/**
 * 3. Arah, Naga, Rijalolah, Saat Agung, Pindah Rumah Rakam (No. 151), Rumah Neptu 176, & Berjudi No. 220
 */
export function calcDirectionsAndArchitecture({ cal, mode = 'enhanced' }) {
  const { weekdayId, pasaran } = cal.javanese;
  const nStd = getNeptuStandar(weekdayId, pasaran);
  const nRakam = getNeptuRakam(weekdayId, pasaran);
  const nRumah = (NEPTU_RUMAH_176.hari[weekdayId] ?? 5) + (NEPTU_RUMAH_176.pasaran[pasaran] ?? 5);
  const nNabi298 = (NEPTU_NABI_298.hari[weekdayId] ?? 5) + (NEPTU_NABI_298.pasaran[pasaran] ?? 3);

  const naga136 = NAGA_BETALJEMUR_NO136.find((q) => q.months.includes(cal.jawa.month)) || NAGA_BETALJEMUR_NO136[0];
  const rijalKey = mod1(cal.jawa.day, 10);
  const rijal140 = RIJALOLAH_NO140[rijalKey];

  // No. 147 Saat Agung
  const saatTimes = [...SAAT_AGUNG_NO147[weekdayId]];
  const isRabuSaatErrata = weekdayId === 'Rabu';
  if (isRabuSaatErrata && mode === 'raw') saatTimes[0] = '1-1 [typo cetak]';

  // No. 151 Pindah Rumah Rakam Mod 6
  const pindahLabels = { 1: 'Pitutur (Banyak masalah)', 2: 'Demangkaduruan (Selalu sakit)', 3: 'Satryapinayungan (Tercapai, dicintai)', 4: 'Mantrisinaroja (Disukai orang)', 5: 'Macanketawang (Selalu cekcok)', 6: 'Nujupati (Sengsara)' };
  const r151 = mod1(nRakam.total, 6);

  // No. 176 Membuat/Memindah Rumah (NEPTU KHUSUS!)
  const rumah176Labels = { 1: 'Guru (Tumpuan bertanya, rejeki baik)', 2: 'Ratu (Disegani, jauh malapetaka)', 3: 'Rogoh (Sering kecurian)', 4: 'Sempoyong (Sering sakit & susah)' };
  const r176 = mod1(nRumah, 4);

  // No. 220 Arah Keberuntungan / Berjudi (mod 4; flags fatal book example error for Neptu 18!)
  const judiMap = {
    3: { kalah: 'Barat', menang: 'Timur' }, // 7, 11, 15
    0: { kalah: 'Utara', menang: 'Selatan' }, // 8, 12, 16
    1: { kalah: 'Timur', menang: 'Barat' }, // 9, 13, 17
    2: { kalah: 'Selatan', menang: 'Utara' }, // 10, 14, 18
  };
  const judi220 = judiMap[nStd.total % 4];

  // No. 298 Barang Hilang (NEPTU KHUSUS KE-4!)
  const nabi298Labels = { 1: 'Ahmad (dapat ditemukan)', 2: 'Ngijrail (sukar ditemukan)', 3: 'Yusup (susah payah)', 4: 'Brahim (tak dapat ditemukan)', 5: 'Jibrail (ramai pembicaraan)' };
  const r298 = mod1(nNabi298, 5);

  const badges = [
    createBadge('VERBATIM', 'Betaljemur No. 136, 140, 147, 151, 176, 220, 298', { kitabId: PLUGIN_META.id }),
  ];
  if (rijal140.hasErrata) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Betaljemur No. 140 (Rijalolah Tgl 6/16/26)', {
      kitabId: PLUGIN_META.id,
      originalRaw: rijal140.raw,
      rationale: 'Kompas berlawanan jarum jam kehilangan Tenggara dan mencetak Barat ganda.',
    }));
  }
  if (isRabuSaatErrata) {
    badges.push(createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Betaljemur No. 147 (Saat Agung Rabu)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Rabu Wiji: 1 - 1',
      rationale: 'Pola durasi 12 jam (2-2-1-2-2-2-1) & kolom berikut 3-5 membuktikan nilai benar adalah 1 - 3.',
    }));
  }
  if (nStd.total === 18) {
    badges.push(createBadge('ERRATA_FIX', 'Betaljemur No. 220 (Contoh Cetak Sabtu Paing = 18)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Catatan hlm. 164 salah menulis: "harus ke arah Selatan"',
      rationale: 'Pada tabel No. 220 baris 18, Selatan justru kolom KALAH; kolom MENANG adalah Utara!',
    }));
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'directions-saat-architecture',
    title: 'Arah Naga, Rijalolah, Saat Agung & 3 Pasal Neptu Khusus',
    summary: `Naga: Kepala ${naga136.kepala} (Ekor ${naga136.ekor}) • Pindah Rumah (No.151): ${pindahLabels[r151].split(' (')[0]} • Rumah (No.176): ${rumah176Labels[r176].split(' (')[0]}`,
    badges,
    auditTrail: [
      createStep('Naga Tahun (No. 136)', naga136.label, `Baik: Ekor ${naga136.ekor} & Punggung ${naga136.punggung} | Hindari: Kepala ${naga136.kepala} & Perut ${naga136.perut}`, badges[0]),
      createStep('Pindah Rumah Rakam (No. 151)', `Neptu Rakam ${nRakam.total} mod* 6 = ${r151}`, pindahLabels[r151], badges[0]),
      createStep('Bangun Rumah Khusus (No. 176)', `Neptu Khusus No.176 = ${nRumah} mod* 4 = ${r176}`, rumah176Labels[r176], badges[0]),
      createStep('Sabda Nabi Khusus (No. 298)', `Neptu Khusus No.298 = ${nNabi298} mod* 5 = ${r298}`, nabi298Labels[r298], badges[0]),
    ],
    data: {
      naga136,
      rijal140: { key: rijalKey, text: mode === 'enhanced' ? rijal140.fixed : rijal140.raw },
      saatAgung147: SAAT_AGUNG_NAMES.map((s, idx) => ({ ...s, range: saatTimes[idx] })),
      pindah151: { total: nRakam.total, r: r151, text: pindahLabels[r151] },
      rumah176: { total: nRumah, r: r176, text: rumah176Labels[r176] },
      judi220: { neptu: nStd.total, ...judi220 },
      nabi298: { total: nNabi298, r: r298, text: nabi298Labels[r298] },
    },
  });
}

/**
 * 4. Pranata Mangsa 350 Hari (No. 307), Tahun Sirah/Windu (No. 308–312) & Selamatan Kematian (No. 332)
 */
export function calcPranataAndSelamatan({ cal, mode = 'enhanced' }) {
  const { weekdayIndex, pasaranIndex, wetonLabel } = cal.javanese;

  // No. 332: Exact verified 7 funeral milestones (+0, +2, +6, +39, +99, +353, +999 days)
  const addDays = (delta) => {
    const w = WEEKDAYS_ID[(weekdayIndex + delta) % 7];
    const p = PASARAN[(pasaranIndex + delta) % 5];
    return `${w} ${p}`;
  };
  const selamatan332 = [
    { label: 'Nyur Tanah (Hari 1)', offset: 0, weton: addDays(0) },
    { label: '3 Hari (Nelung Dina)', offset: 2, weton: addDays(2) },
    { label: '7 Hari (Mitung Dina)', offset: 6, weton: addDays(6) },
    { label: '40 Hari (Matang Puluh)', offset: 39, weton: addDays(39) },
    { label: '100 Hari (Nyatus)', offset: 99, weton: addDays(99) },
    { label: 'Mendhak (354 Hari Jawa)', offset: 353, weton: addDays(353) },
    { label: 'Nyewu (1000 Hari)', offset: 999, weton: addDays(999) },
  ];

  // No. 307: 350-day Pranata Mangsa table
  const mangsaTable = PRANATA_MANGSA_350_NO307.map((row) => ({
    ...row,
    bedugEffective: mode === 'enhanced' ? row.bedugFixed : row.bedugRaw,
  }));

  const winduInfo = FOUR_WINDU_NO312[cal.jawa.fourWinduName] || FOUR_WINDU_NO312.Adi;

  const badges = [
    createBadge('VERBATIM', 'Betaljemur No. 307 (hlm. 230), No. 311–312 (hlm. 232–233), No. 332 (hlm. 245–246)', { kitabId: PLUGIN_META.id }),
    createBadge(mode === 'enhanced' ? 'ERRATA_FIX' : 'SOURCE_GAP', 'Betaljemur No. 307 (Kasapuluh Pecak Bedug)', {
      kitabId: PLUGIN_META.id,
      originalRaw: 'Kasapuluh Bedug = 9 (Asar = 9)',
      rationale: 'Pola simetris bayangan zenith (3,2,1,0,1,2,1,0,1,[2],3,3) & selisih Asar−Bedug=7 membuktikan nilai benar adalah 2.',
    }),
  ];

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'pranata-350-selamatan-332',
    title: `Pranata Mangsa 350 Hr, Windu ${cal.jawa.fourWinduName} & Selamatan (No. 332)`,
    summary: `Tahun Jawa ${cal.jawa.year} ${cal.jawa.winduYearName} (Sirah ${cal.jawa.tahunSirah}) • Nyewu dari ${wetonLabel}: ${selamatan332[6].weton}`,
    badges,
    auditTrail: [
      createStep('Siklus Pranata Mangsa No. 307', '41+23+23+24+25+41+41+25+24+23+19+41', '350 hari (= 10 × 35 Weton; meleset 15,24 hr/thn vs Matahari!)', badges[1]),
      createStep('Selamatan Kematian (No. 332)', `Basis ${wetonLabel}`, selamatan332.map((s) => `${s.label.split(' (')[0]}: ${s.weton}`).join(' | '), badges[0]),
    ],
    data: { mangsaTable, winduInfo, tahunSirah: cal.jawa.tahunSirah, jawaYear: cal.jawa.year, selamatan332 },
  });
}

/**
 * 5. Oracle Matriks 21×21 Ilmu Nujum (No. 337, pp. 248–260 — LENGKAP 441/441 SEL!)
 * Closed-form formula verified across all 441 cells: Bagian(q, l) = ((q + l - 2) mod 21) + 1
 */
export function calcIlmuNujum21({ questionNum = 1, letter = 'A', mode = 'enhanced' }) {
  const q = Math.min(21, Math.max(1, Number(questionNum) || 1));
  const letterUpper = String(letter || 'A').trim().toUpperCase().slice(0, 1);
  const l = Math.min(21, Math.max(1, letterUpper.charCodeAt(0) - 64)); // A=1 .. U=21
  const cleanLetter = String.fromCharCode(64 + l);
  const bagian = ((q + l - 2) % 21) + 1;
  const cellKey = `${bagian}:${cleanLetter}`;

  const badges = [
    createBadge('VERBATIM', `Betaljemur No. 337 (Matriks 21×21 hlm. 249–260 → Bagian ${bagian}, Huruf ${cleanLetter})`, { kitabId: PLUGIN_META.id }),
  ];

  let answerText = ILMU_NUJUM_BAGIAN_1_21[bagian]?.[cleanLetter] ?? null;
  const recovered = ILMU_NUJUM_RECOVERED_FROM_BABON[cellKey] || null;

  if (answerText === null) {
    if (mode === 'enhanced' && recovered) {
      answerText = `${recovered.indonesian} (Babon Jawa asli: "${recovered.javanese}")`;
      badges.push(createBadge('ENHANCEMENT', recovered.citation, {
        kitabId: PLUGIN_META.id,
        originalRaw: `Terlewat di cetakan Indonesia 1994 (Bagian ${bagian} Huruf ${cleanLetter})`,
        rationale: 'Dipulihkan verbatim dari babon asli berbahasa Jawa (Penerbit Soemodidjojo Mahadewa, hlm. 236–237).',
      }));
    } else {
      answerText = `[HILANG DI CETAKAN INDONESIA 1994 — Bagian ${bagian} huruf ${cleanLetter} terlewat; tersedia pemulihan dari babon Jawa pada mode Sempurna]`;
      badges.push(createBadge('SOURCE_GAP', `Betaljemur No. 337 Bagian ${bagian} Huruf ${cleanLetter}`, {
        kitabId: PLUGIN_META.id,
        rationale: 'Entri ini terlewat pada cetakan Indonesia 1994 (Bagian 1-R, Bagian 4-H, Bagian 5-O).',
      }));
    }
  }

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'ilmu-nujum-21',
    title: `Ilmu Nujum 21×21 — Soal ${q} × Huruf ${cleanLetter} → Bagian ${bagian}`,
    summary: answerText,
    badges,
    auditTrail: [
      createStep('Soal Pertanyaan', ILMU_NUJUM_21_QUESTIONS[q - 1], `q = ${q}`, badges[0]),
      createStep('Formula Matriks 441 Sel (hlm. 249)', `((q[${q}] + ℓ[${l}/${cleanLetter}] − 2) mod 21) + 1`, `Bagian ${bagian}, Huruf ${cleanLetter}`, badges[0]),
      ...(recovered && mode === 'enhanced'
        ? [createStep('Pemulihan Babon Jawa', recovered.citation, recovered.javanese, badges[badges.length - 1])]
        : []),
    ],
    data: { q, questionText: ILMU_NUJUM_21_QUESTIONS[q - 1], letter: cleanLetter, l, bagian, answerText, recoveredFromBabon: Boolean(recovered) },
  });
}

/**
 * 6. Hari Akad Nikah & 5 Slot Jam Saat Ijab (Betaljemur No. 34, 35, 37 & 39, pp. 22–26)
 * Strictly isolated inside Kitab C — zero cross-kitab imports!
 */
export function calcAkadWeddingDay({ cal }) {
  const { weekdayIndex, weekdayId, pasaran, wetonLabel } = cal.javanese;
  const jawaDay = Math.min(30, Math.max(1, cal.jawa.day || 1));
  const occIdx = Math.min(4, Math.floor((jawaDay - 1) / 7));
  const nStd = getNeptuStandar(weekdayId, pasaran);

  const j1 = (AKAD_HARI_NO34_JENIS1[weekdayIndex] || [])[occIdx] || 'Harja';
  const j2 = (AKAD_HARI_NO34_JENIS2[weekdayIndex] || [])[occIdx] || 'Harja';
  const j3 = (AKAD_HARI_NO34_JENIS3[weekdayIndex] || [])[occIdx] || 'Harja';

  const isGoodNo34 = (txt) => /harja|beruntung|berbahagia|senang|tercapai|sahabat|makmur/i.test(String(txt || ''));
  const goodCount34 = [j1, j2, j3].filter(isGoodNo34).length;

  const rowShift = (jawaDay - 1) % 5;
  const pasShift = SAAT_IJAB_PASARAN_OFFSET[pasaran] ?? 0;
  const saatIjab35 = SAAT_IJAB_SLOTS_NO35.map((range, col) => {
    const prophet = SAAT_IJAB_PROPHETS_NO35[(rowShift + col) % 5];
    const quality = SAAT_IJAB_QUALITY_NO35[(pasShift + col) % 5];
    const status = quality === 'Slamet' ? 'Sangat Baik' : quality === 'Rejeki' ? 'Baik (Cukupan)' : 'Hindari';
    return { range, prophet, quality, label: `${prophet} ${quality}`, status };
  });

  const bestSlots = saatIjab35.filter((s) => s.status !== 'Hindari');
  const suhara37 = BINTANG_SUHARA_NO37[weekdayIndex] || { siang: '-', malam: '-' };
  const tarub39 = TARUB_NO39[nStd.total] || { good: false, text: '-' };

  const badges = [
    createBadge('VERBATIM', 'Betaljemur No. 34–35, 37 & 39 (hlm. 22–26)', { kitabId: PLUGIN_META.id }),
  ];

  const verdict = goodCount34 === 3
    ? 'Sangat Baik (3/3 Jenis No. 34 selaras)'
    : goodCount34 === 2
      ? 'Baik (2/3 Jenis No. 34 mendukung)'
      : goodCount34 === 1
        ? 'Selektif (1/3 Jenis No. 34)'
        : 'Kurang Disarankan (0/3 Jenis No. 34)';

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'akad-nikah-no34-39',
    title: `Hari Akad & 5 Saat Ijab — ${wetonLabel} (Tgl ${jawaDay} ${cal.jawa.monthName})`,
    summary: `${verdict} • Jam Ijab terbaik (No. 35): ${bestSlots.map((s) => `${s.range} (${s.label})`).join(' | ')}`,
    badges,
    auditTrail: [
      createStep(`No. 34 (${weekdayId} ke-${occIdx + 1} Bulan Jawa)`, `Tgl ${jawaDay} ${cal.jawa.monthName}`, `Jenis I: ${j1} | Jenis II: ${j2} | Jenis III: ${j3}`, badges[0]),
      createStep('No. 35 (5 Pembagian Waktu Saat Ijab 2j 24m)', `Tgl ${jawaDay} mod* 5 = ${rowShift + 1}, Pasaran ${pasaran}`, bestSlots.map((s) => `${s.range} ${s.label} [${s.status}]`).join(' | '), badges[0]),
      createStep('No. 37 Bintang Suhara & No. 39 Tarub', `Hari ${weekdayId}, Neptu ${nStd.total}`, `Suhara Siang ${suhara37.siang} | Tarub: ${tarub39.text}`, badges[0]),
    ],
    data: {
      wetonLabel,
      jawaDay,
      occurrence: occIdx + 1,
      no34: { j1, j2, j3, goodCount: goodCount34, verdict },
      saatIjab35,
      bestSlots,
      suhara37,
      tarub39,
    },
  });
}

/**
 * Run complete isolated Betaljemur Adammakna suite.
 */
export function runKitabBetaljemurSuite({ cal, aksaraKeys = [], partnerCal = null, partnerAksaraKeys = [], mode = 'enhanced' }) {
  return {
    meta: PLUGIN_META,
    birthProfile: calcBirthAndDestiny({ cal, aksaraKeys, mode }),
    marriageSuite: partnerCal ? calcMarriageSuite({ cal1: cal, aksara1: aksaraKeys, cal2: partnerCal, aksara2: partnerAksaraKeys }) : null,
    directionsArch: calcDirectionsAndArchitecture({ cal, mode }),
    pranataSelamatan: calcPranataAndSelamatan({ cal, mode }),
    ilmuNujumQuestions: ILMU_NUJUM_21_QUESTIONS,
  };
}
