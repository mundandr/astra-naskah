// Bonus Features Orchestrator — 100% Isolated Delegation to the 3 Classical Kitabs & Astronomy Overlay!
// 1. Wedding Akad Date Auditor & 90-Day Recommender (Betaljemur No. 34–39 + Tajul Muluk Lunar/Nahas + Bintang 12 Lucky Day)
// 2. Baby Name Advisor & 3-Kitab Compatibility Checker (Betaljemur No. 65/114 + Bintang 12 Buruj + Tajul Muluk Lauh/Mod 9)
// 3. Nusantara Heritage Mini-Game (5-Round Cultural Quiz + Historical Ghalib-Maghlub Arena)

import { resolveCalendarContext, formatIndonesianDate } from './calendar.js';
import { resolveDualScripts, parseAksaraJawaNglegena } from './transliteration.js';
import { calcBuruj } from '../plugins/bintang-dua-belas/index.js';
import { calcDailyOmensAndKetika, calcLauhSyamsAlMaarif, calcPersonalTajulProfile, calcNagaAndJekian } from '../plugins/tajul-muluk/index.js';
import { calcBirthAndDestiny, calcAkadWeddingDay, calcDirectionsAndArchitecture } from '../plugins/betaljemur-adammakna/index.js';
import { runManazilAlQamarSuite } from '../plugins/manazil-al-qamar/index.js';
import { getSolarPranataMangsa, computeLocalSolarDay, INDONESIA_CITIES } from '../plugins/astronomy-real-sky/index.js';

// =========================================================================
// 0. 5 DISTINCT HAJAT TYPES (PROVES WHY AKAD ≠ KERJA ≠ RUMAH ≠ SAFAR ≠ TANAM!)
// =========================================================================

export const HAJAT_TYPES = Object.freeze([
  {
    id: 'akad',
    name: 'Akad Nikah / Tunangan',
    kitabBasis: 'Betaljemur No. 34–39 (3 Jenis Hari, 5 Saat Ijab, Suhara, Tarub) + Tajul Muluk Lunar Nikah + Hari Mujur Bintang 12',
    shortDesc: 'Memakai rumus khusus pernikahan & 5 blok jam ijab (Slamet/Rejeki), bukan rumus pindah rumah atau dagang.',
  },
  {
    id: 'kerja',
    name: 'Mulai Kerja / Dagang / Usaha',
    kitabBasis: 'Betaljemur No. 92 (Wiji 5), No. 147 (Saat Agung), No. 220 (Arah Menang) + Tajul Muluk Lunar Dagang & Ketika Lima + Sa\'ah Planet',
    shortDesc: 'Fokus pada hari dagang/syura/raja, pembagian waktu Ketika Lima (Maisura & Sri), dan arah keberuntungan usaha.',
  },
  {
    id: 'rumah',
    name: 'Pindah / Bangun Rumah',
    kitabBasis: 'Betaljemur No. 151 (Neptu Rakam ÷6) & No. 176 (Neptu Rumah Khusus ÷4) + Tajul Muluk Naga 4 Kuartal & Jekian (hindari Hari 10 Di Bumi)',
    shortDesc: 'Memakai 2 tabel Neptu khusus rumah (berbeda dari Neptu standar!) + saringan arah Naga & Jekian pacak tiang.',
  },
  {
    id: 'safar',
    name: 'Perjalanan Jauh / Musafir',
    kitabBasis: 'Betaljemur No. 136 (Naga Tahun) & No. 140 (Rijalolah 10 Hr) + Tajul Muluk Lunar Musafir/Berlayar & Jekian 10 Hari',
    shortDesc: 'Menyaring khusus larangan berlayar/kerja jauh di 30 Hari Lunar, serta arah aman berangkat dari Ekor Naga.',
  },
  {
    id: 'tanam',
    name: 'Bertanam / Mulai Panen',
    kitabBasis: 'Betaljemur No. 307 (Pranata Mangsa 350 Hr) vs Pranata Solar Pakubuwana VII (365 Hr) + Fisika Bayangan Pecak + Tajul Muluk Lunar Tanam',
    shortDesc: 'Menggabungkan hari tanam/menabur padi Tajul Muluk dengan kalender musim Solar nyata & panjang bayangan Matahari.',
  },
]);

export function evaluateHajatDate3Kitabs({ hajatType = 'kerja', isoDate, groomBurjSec = null, brideBurjSec = null, city = INDONESIA_CITIES[0], mode = 'enhanced' }) {
  const mzSuite = runManazilAlQamarSuite({ isoDate, timeStr: '12:00', tzHours: city?.tz || 7 });
  const mzData = mzSuite?.data || null;
  const mzRating = mzData?.sidereal?.rating || 'mumtazij';
  const mzDelta = mzRating === 'saad' ? 4 : mzRating === 'nahs' ? -4 : 0;
  const mzShortTag = mzData
    ? `Manzilah #${mzData.sidereal.num} ${mzData.sidereal.name} (${mzRating === 'saad' ? 'Baik/Sa‘d' : mzRating === 'nahs' ? 'Waspada/Naḥs' : 'Seimbang'})`
    : '';

  if (hajatType === 'akad') {
    const ak = evaluateAkadDate3Kitabs({ akadIsoDate: isoDate, groomBurjSec, brideBurjSec, mode });
    const adjScore = Math.max(15, Math.min(98, ak.score + mzDelta));
    const adjTier = adjScore >= 78 ? 'Sangat Baik' : adjScore >= 62 ? 'Baik' : adjScore >= 46 ? 'Cukup' : 'Kurang Disarankan';
    return {
      ...ak,
      score: adjScore,
      tier: adjTier,
      manazil: mzSuite,
      hajatType: 'akad',
      hajatMeta: HAJAT_TYPES[0],
      keyReason: `No. 34: ${ak.baAkad.data.no34.goodCount}/3 baik ✦ Ijab terbaik: ${ak.baAkad.data.bestSlots[0]?.range || '-'}${mzShortTag ? ` ✦ ${mzShortTag}` : ''}`,
      solarMangsa: getSolarPranataMangsa(isoDate),
      solarOptics: computeLocalSolarDay(isoDate, city.lat, city.lon, city.tz),
    };
  }

  const cal = resolveCalendarContext(isoDate, '09:00', { applyJawaAsar: false });
  const dC = calcDirectionsAndArchitecture({ cal, mode });
  const tmDay = calcDailyOmensAndKetika({ hijriMonth: cal.hijri.month, hijriDay: cal.hijri.day, mode });
  const nB = calcNagaAndJekian({ hijriMonth: cal.hijri.month, hijriDay: cal.hijri.day, mode });
  const solarMangsa = getSolarPranataMangsa(isoDate);
  const solarOptics = computeLocalSolarDay(isoDate, city.lat, city.lon, city.tz);

  const lunarTxt = String(tmDay.data.jafarDay || '');
  const tmHasNahas = tmDay.data.isNahasCipher || tmDay.data.isNahasHukama || tmDay.data.isKenangDay || tmDay.data.isNahasAkbar;
  const tmLunarBad = /^(buruk|semua buruk|semua kerja buruk|segala kerja buruk)/i.test(lunarTxt);
  const goodKetika = tmDay.data.ketikaSlots.filter((k) => k.status === 'Baik').length;

  let score = 50;
  let keyReason = '';

  if (hajatType === 'kerja') {
    const dagangGood = !tmLunarBad && /dagang|raja|syura|semua baik|sangat baik|laba/i.test(lunarTxt);
    score = (dagangGood ? 36 : tmLunarBad ? 8 : 22) + goodKetika * 12 + (tmHasNahas ? -22 : 16) + 14 + mzDelta;
    keyReason = `Ketika Lima baik: ${goodKetika}/5 ✦ Arah mendukung (No. 220): ${dC.data.judi220.menang}${mzShortTag ? ` ✦ ${mzShortTag}` : ''}`;
  } else if (hajatType === 'rumah') {
    const p151Good = /kuwat|lungguh|sri/i.test(dC.data.pindah151.text);
    const r176Good = /karta|yasa/i.test(dC.data.rumah176.text);
    const jekian10Bad = nB.data.jKey === 10; // Jekian Day 10 ("Di Bumi") forbids erecting house pillars!
    const lunarHouseBad = /bangun rumah.*buruk|semua buruk|semua kerja buruk/i.test(lunarTxt);
    score = (p151Good ? 28 : 10) + (r176Good ? 28 : 10) + (jekian10Bad ? -20 : 14) + (tmHasNahas || lunarHouseBad ? -18 : 22) + mzDelta;
    keyReason = `Pindah (No.151): ${dC.data.pindah151.text.split(' (')[0]} ✦ Bangun (No.176): ${dC.data.rumah176.text.split(' (')[0]}${mzShortTag ? ` ✦ ${mzShortTag}` : ''}`;
  } else if (hajatType === 'safar') {
    const safarGood = !tmLunarBad && /musafir|berlayar|semua baik|sangat baik/i.test(lunarTxt) && !/berlayar buruk|musafir=sengketa|kerja jauh.*buruk/i.test(lunarTxt);
    score = (safarGood ? 42 : tmLunarBad ? 10 : 24) + (tmHasNahas ? -22 : 20) + goodKetika * 10 + mzDelta;
    keyReason = `Mulai arah ${nB.data.naga.ekor} ✦ Hindari Kepala Naga ${nB.data.naga.kepala} ✦ Jekian: ${nB.data.jekian.dir}${mzShortTag ? ` ✦ ${mzShortTag}` : ''}`;
  } else {
    // tanam
    const tanamGood = !tmLunarBad && /tanam|tani|padi|semua baik|sangat baik/i.test(lunarTxt) && !/menanam buruk|tanam buruk/i.test(lunarTxt);
    score = (tanamGood ? 44 : tmLunarBad ? 10 : 24) + (tmHasNahas ? -20 : 20) + goodKetika * 10 + mzDelta;
    keyReason = `Mangsa Solar: ${solarMangsa.name} ✦ Bayangan Bedug Riil: ${solarOptics.approxPecakNoon} pecak${mzShortTag ? ` ✦ ${mzShortTag}` : ''}`;
  }

  const finalScore = Math.max(15, Math.min(98, Math.round(score)));
  const tier = finalScore >= 78 ? 'Sangat Baik' : finalScore >= 62 ? 'Baik' : finalScore >= 46 ? 'Cukup' : 'Kurang Disarankan';

  return {
    hajatType,
    hajatMeta: HAJAT_TYPES.find((h) => h.id === hajatType) || HAJAT_TYPES[1],
    isoDate,
    formattedDate: formatIndonesianDate(isoDate),
    cal,
    dC,
    tmDay,
    nB,
    manazil: mzSuite,
    tmHasNahas,
    solarMangsa,
    solarOptics,
    keyReason,
    score: finalScore,
    tier,
  };
}

export function recommendBestHajatDates({ hajatType = 'kerja', startIsoDate, groomBurjSec = null, brideBurjSec = null, city = INDONESIA_CITIES[0], count = 5, mode = 'enhanced' }) {
  if (hajatType === 'akad') {
    return recommendBestAkadDates({ startIsoDate, groomBurjSec, brideBurjSec, count, mode }).map((r) => ({
      ...r,
      hajatType: 'akad',
      hajatMeta: HAJAT_TYPES[0],
      keyReason: `No. 34: ${r.baAkad.data.no34.goodCount}/3 baik • Ijab terbaik: ${r.baAkad.data.bestSlots[0]?.range || '-'}`,
    }));
  }
  const start = startIsoDate || new Date().toISOString().slice(0, 10);
  const list = [];
  for (let offset = 1; offset <= 60; offset++) {
    const iso = addDaysIso(start, offset);
    const ev = evaluateHajatDate3Kitabs({ hajatType, isoDate: iso, city, mode });
    if (!ev.tmHasNahas && ev.score >= 62) {
      list.push(ev);
    }
  }
  list.sort((a, b) => b.score - a.score || a.isoDate.localeCompare(b.isoDate));
  return list.slice(0, count);
}

// =========================================================================
// 0b. LABORATORIUM PEMECAHAN RUMUS KLASIK (BUKTI MATEMATIS & FISIKA!)
// =========================================================================

export const SOLVED_CLASSICAL_PROOFS = Object.freeze([
  {
    id: 'proof-pecak-physics',
    kitab: 'Betaljemur No. 307 × Fisika Optik Matahari',
    badge: 'ASTRONOMY',
    title: 'Memecahkan Misteri "Pecak Bedug" & Selisih 15,24 Hari Pranata Mangsa',
    problem: 'Tabel No. 307 memakai siklus 350 hari (10×35 Weton) sehingga bergeser 15,24 hari/tahun dari Matahari, dan mencetak Kasapuluh Bedug = 9 (mustahil secara optik).',
    solution: 'Secara fisika bola langit, panjang bayangan manusia di tengah hari adalah Pecak = 7 · tan(|φ − δ|). Di lintang Jawa (~7,8°S), bayangan nol (0 pecak) terjadi 2× setahun saat Kulminasi Utama (Kapat/Oktober & Kawolu/Februari), membuktikan deret simetris (3,2,1,0,1,2,1,0,1,[2],3,3) sehingga Kasapuluh pasti = 2 pecak—dan kami sajikan pembanding Solar 365 hr Pakubuwana VII secara real-time!',
  },
  {
    id: 'proof-36-decans',
    kitab: 'Bintang Dua Belas (hlm. 14–101)',
    badge: 'ENHANCEMENT',
    title: 'Memecahkan Rumus Pemilih 3 Dekan Chaldean (36 Wajah)',
    problem: 'Cetakan Penang 1957 mencantumkan 3 Hal/Dekan Chaldean di tiap bab Buruj, namun lupa mencantumkan rumus aritmetis untuk memilih Dekan ke-1, ke-2, atau ke-3.',
    solution: 'Karena 12 Buruj × 3 Dekan = 36 Wajah Chaldean (Wujuh al-Buruj), proyeksi jumlah Nama+Ibu ke mod*(S, 36) memetakan bijeksi persis 1-ke-1 ke kuadran Dekan 1 (1–12), Dekan 2 (13–24), atau Dekan 3 (25–36), tanpa mengubah hasil Buruj mod* 12.',
  },
  {
    id: 'proof-dairah-hawalah',
    kitab: 'Tajul Muluk (PDF hlm. 12 — Kosong di 3 Salinan)',
    badge: 'ENHANCEMENT',
    title: 'Rekonstruksi Roda Dalam "Dairah Hawalah" yang Hilang Cetak',
    problem: 'Pada seluruh 3 edisi PDF Tajul Muluk, lingkaran dalam diagram Dairah Hawalah hlm. 12 tercetak kosong total.',
    solution: 'Diturunkan kembali 100% dari hukum Fasal 4–5 (siklus 8 tahun mulai huruf Wau: و د ا هـ ج ز د ب + geseran Arba\'iyah/Khamisiyah) sehingga roda 8 sektornya kini pulih dan berjalan otomatis untuk tahun Hijriah berapa pun.',
  },
  {
    id: 'proof-night-saah',
    kitab: 'Tajul Muluk Jadwal 6 & Bintang 12 hlm. 8',
    badge: 'ERRATA_FIX',
    title: 'Pemulihan Kontinuitas 24 Jam Planet Chaldean & Jam Lokal NOAA',
    problem: 'Bintang 12 (Sabtu Siang jam 11) melompati Syams, sedangkan Tajul Muluk Jadwal 6 (Malam Ahad & Jumaat) bergeser −1 kolom hingga jam 12 kosong; plus orang awam sering mengira jam Sa\'ah rata 06:00–18:00.',
    solution: 'Dipulihkan lewat hukum siklik Chaldean 24 jam tanpa putus (Jam h = (PenguasaHari + h − 1) mod 7) dan dikalibrasi menit demi menit mengikuti waktu terbit–terbenam lokal (algoritma surya NOAA) di kota pengguna.',
  },
  {
    id: 'proof-lauh-bijection',
    kitab: 'Tajul Muluk Jadwal 13 (hlm. 26–27)',
    badge: 'ERRATA_FIX',
    title: 'Pembuktian Bijeksi 15+15 Papan Lauh Syams al-Ma\'arif',
    problem: 'Cetakan lama membalik angka 12 menjadi 21 (ganda), menghilangkan 27 (diganti 28 ganda di kedua papan), serta salah menjumlah contoh Ibrahim(259)+Hajar(208) menjadi 417.',
    solution: 'Terbukti secara himpunan bijektif: 15 angka Lauh al-Hayat + 15 angka Lauh al-Mamat = tepat {1..30} tanpa duplikasi, dan 259 + 208 = 467.',
  },
  {
    id: 'proof-ghalib-invariant',
    kitab: 'Bintang 12 hlm. 11 & Tajul Muluk Fasal 7–8',
    badge: 'ENHANCEMENT',
    title: 'Hukum Paritas Lengkap 81 Pasangan Ghalib-Maghlub',
    problem: 'Tabel Bintang 12 terpotong mendadak setelah 3 vs 3 (menghilangkan 36 pasangan 4..9), sedangkan Tajul Muluk Fasal 8 ternyata memakai hukum paritas berkebalikan dari Mod 9.',
    solution: 'Dipecahkan menyeluruh menjadi hukum paritas deterministik (teruji pada Daud vs Jalut, Musa vs Firaun, Ahmad vs Husain, Ali vs Yusuf, dan Ibrahim vs Sulaiman) dan diisolasi ketat antar-kitab.',
  },
  {
    id: 'proof-nujum-latin-square',
    kitab: 'Betaljemur No. 337 (hlm. 249)',
    badge: 'VERBATIM',
    title: 'Rumus Tertutup Matriks 441 Sel Ilmu Nujum (Latin Square 21×21)',
    problem: 'Di buku cetak pengguna harus menelusuri tabel raksasa 21 baris × 21 kolom secara manual dan rentan salah baris (termasuk beberapa huruf cetak yang hilang di Bagian 1, 4, 5).',
    solution: 'Audit matriks membuktikan seluruh 441 sel tunduk pada persamaan siklik eksak: Bagian(q, ℓ) = ((q + ℓ − 2) mod 21) + 1, dengan pelaporan jujur untuk sel yang memang terlewat cetak.',
  },
  {
    id: 'proof-dual-script',
    kitab: 'Bintang 12 hlm. 3 × Tajul Muluk 28 Huruf Arab',
    badge: 'ENHANCEMENT',
    title: 'Pemisahan Ortografi Jawi Melayu vs 28 Huruf Arab Murni',
    problem: 'Nama Nusantara berbunyi g/ng/p/c/ny (seperti Bagas, Putri, Candra) jika dikirim mentah beraksara Jawi ke Tajul Muluk akan gugur bernilai 0 karena Tajul Muluk tidak memiliki tabel huruf Jawi.',
    solution: 'Mesin Dual-Script memisahkan otomatis ejaan Jawi hlm. 3 (بݢس) untuk Bintang 12 dan ejaan Arab 28 huruf murni (بغس) untuk Tajul Muluk agar 0 huruf gugur tanpa pernah mencampur tabel bobot kedua kitab.',
  },
]);

// =========================================================================
// 1. WEDDING AKAD DATE AUDITOR & 90-DAY BEST-DATE RECOMMENDER (3 KITABS)
// =========================================================================

function addDaysIso(isoDate, deltaDays) {
  const [y, m, d] = String(isoDate || new Date().toISOString().slice(0, 10)).split('-').map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

function dayMatchesLabel(weekdayId, labelStr) {
  const s = String(labelStr || '').toLowerCase();
  const w = String(weekdayId || '').toLowerCase().replace("'", '');
  if (w === 'ahad') return s.includes('ahad') || s.includes('minggu');
  if (w === 'senin') return s.includes('senin') || s.includes('isnin');
  if (w === 'kamis') return s.includes('kamis') || s.includes('khamis');
  if (w === 'jumat') return s.includes('jumat') || s.includes('jumaat') || s.includes("jum'at");
  return s.includes(w);
}

export function evaluateAkadDate3Kitabs({ akadIsoDate, eventMode = 'akad', groomBurjSec = null, brideBurjSec = null, mode = 'enhanced' }) {
  const cal = resolveCalendarContext(akadIsoDate, '09:00', { applyJawaAsar: false });
  const baAkad = calcAkadWeddingDay({ cal });
  const tmDay = calcDailyOmensAndKetika({ hijriMonth: cal.hijri.month, hijriDay: cal.hijri.day, mode });
  const normalizedMode = ['akad', 'tunangan', 'keduanya'].includes(eventMode) ? eventMode : 'akad';

  // Score Betaljemur No. 34 + No. 39 (0..45)
  let score = baAkad.data.no34.goodCount * 13 + (baAkad.data.tarub39.good ? 6 : 0);

  // Score Tajul Muluk 30 Hari Lunar & Nahas Filter (0..35)
  const lunarTxt = String(tmDay.data.jafarDay || '');
  const tmLunarBad = /^(buruk|semua buruk|semua kerja buruk|segala kerja buruk)/i.test(lunarTxt) || /nikah buruk/i.test(lunarTxt);
  const tmNikahGood = !tmLunarBad && /nikah|semua baik|sangat baik/i.test(lunarTxt);
  const tmTunanganGood = !tmLunarBad && /syura|nikah|bertemu|musyawarah|semua baik|sangat baik|raja/i.test(lunarTxt);
  const tmHasNahas = tmDay.data.isNahasCipher || tmDay.data.isNahasHukama || tmDay.data.isKenangDay || tmDay.data.isNahasAkbar;

  if (normalizedMode === 'tunangan') {
    if (tmTunanganGood && !tmHasNahas) score += 35;
    else if (!tmHasNahas && !tmLunarBad) score += 24;
    else if (tmHasNahas || tmLunarBad) score -= 18;
  } else if (normalizedMode === 'keduanya') {
    if (tmNikahGood && tmTunanganGood && !tmHasNahas) score += 36;
    else if ((tmNikahGood || tmTunanganGood) && !tmHasNahas) score += 26;
    else if (!tmHasNahas && !tmLunarBad) score += 18;
    else if (tmHasNahas || tmLunarBad) score -= 20;
  } else {
    if (tmNikahGood && !tmHasNahas) score += 35;
    else if (!tmHasNahas && !tmLunarBad) score += 22;
    else if (tmHasNahas || tmLunarBad) score -= 18;
  }

  // Score Bintang 12 Groom/Bride Lucky vs Bad Days (0..20)
  const wd = cal.javanese.weekdayId;
  const b12Hits = [];
  const b12Warns = [];
  if (groomBurjSec) {
    if (dayMatchesLabel(wd, groomBurjSec.luckyDay)) { score += 10; b12Hits.push(`Hari mujur mempelai 1 (${wd})`); }
    if (dayMatchesLabel(wd, groomBurjSec.badDay)) { score -= 10; b12Warns.push(`Hari waspada mempelai 1 (${wd})`); }
  }
  if (brideBurjSec) {
    if (dayMatchesLabel(wd, brideBurjSec.luckyDay)) { score += 10; b12Hits.push(`Hari mujur mempelai 2 (${wd})`); }
    if (dayMatchesLabel(wd, brideBurjSec.badDay)) { score -= 10; b12Warns.push(`Hari waspada mempelai 2 (${wd})`); }
  }

  const finalScore = Math.max(15, Math.min(98, Math.round(score)));
  const tier = finalScore >= 78 ? 'Sangat Baik' : finalScore >= 62 ? 'Baik' : finalScore >= 46 ? 'Cukup' : 'Kurang Disarankan';
  const eventLabel = normalizedMode === 'tunangan' ? 'Tunangan / Lamaran' : normalizedMode === 'keduanya' ? 'Tunangan & Akad Nikah' : 'Akad Nikah';
  const bestSlots = baAkad.data.bestSlots || [];
  const bestHoursText = bestSlots.slice(0, 2).map((s) => `${s.range} (${s.label})`).join(' • ') || '06:00–08:24';

  return {
    isoDate: akadIsoDate,
    eventMode: normalizedMode,
    eventLabel,
    formattedDate: formatIndonesianDate(akadIsoDate),
    cal,
    baAkad,
    tmDay,
    tmNikahGood,
    tmTunanganGood,
    tmHasNahas,
    b12Hits,
    b12Warns,
    bestHoursText,
    score: finalScore,
    tier,
  };
}

export function recommendBestAkadDates({
  startIsoDate,
  endIsoDate = '',
  rangeDays = 180,
  eventMode = 'akad',
  groomBurjSec = null,
  brideBurjSec = null,
  count = 12,
  mode = 'enhanced',
}) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const start = startIsoDate || addDaysIso(todayIso, 7);
  let totalDays = Math.max(14, Math.min(400, Number(rangeDays) || 180));
  if (endIsoDate && /^\d{4}-\d{2}-\d{2}$/.test(endIsoDate)) {
    const msDiff = Date.parse(endIsoDate) - Date.parse(start);
    if (Number.isFinite(msDiff) && msDiff >= 0) {
      totalDays = Math.max(1, Math.min(400, Math.round(msDiff / 86400000)));
    }
  }

  const candidates = [];
  for (let offset = 0; offset <= totalDays; offset++) {
    const iso = addDaysIso(start, offset);
    const ev = evaluateAkadDate3Kitabs({ akadIsoDate: iso, eventMode, groomBurjSec, brideBurjSec, mode });
    if (!ev.tmHasNahas && ev.baAkad.data.no34.goodCount >= 2) {
      // Slightly prefer weekend (Sabtu/Ahad/Jum'at) as tiebreaker for real-world practicality
      const isWeekend = [0, 5, 6].includes(ev.cal.javanese.weekdayIndex);
      candidates.push({ ...ev, isWeekend, sortKey: ev.score + (isWeekend ? 2 : 0) });
    }
  }
  candidates.sort((a, b) => b.sortKey - a.sortKey || a.isoDate.localeCompare(b.isoDate));

  // Spread selections smoothly across months when scanning 6+ months so customer gets diverse options!
  const picked = [];
  const monthCounts = new Map();
  for (const c of candidates) {
    const mKey = c.isoDate.slice(0, 7);
    const curM = monthCounts.get(mKey) || 0;
    if (totalDays >= 120 && curM >= 3 && picked.length < count) continue;
    picked.push(c);
    monthCounts.set(mKey, curM + 1);
    if (picked.length >= count) break;
  }
  if (picked.length < count) {
    for (const c of candidates) {
      if (!picked.includes(c)) picked.push(c);
      if (picked.length >= count) break;
    }
  }
  return picked.slice(0, count);
}

// =========================================================================
// 2. BABY NAME ADVISOR & 3-KITAB COMPATIBILITY CHECKER
// =========================================================================

export const CURATED_BABY_NAMES = Object.freeze({
  L: [
    { name: 'Rayyan', meaning: 'Pintu surga; berwajah teduh dan menenteramkan' },
    { name: 'Arjuna', meaning: 'Satria jujur, halus budi, dan tekun meraih cita' },
    { name: 'Farhan', meaning: 'Pembawa kegembiraan dan kelapangan hati' },
    { name: 'Naufal', meaning: 'Dermawan, suka menolong, dan berparas baik' },
    { name: 'Haidar', meaning: 'Pemberani, tangguh, dan berwibawa' },
    { name: 'Azzam', meaning: 'Bertekad kuat dan konsisten dalam kebaikan' },
    { name: 'Bima', meaning: 'Kuat pendirian, jujur, dan pelindung keluarga' },
    { name: 'Gibran', meaning: 'Cerdas, menyatukan, dan penuh kasih' },
    { name: 'Fathan', meaning: 'Pembuka jalan kemudahan dan kecerdasan' },
    { name: 'Danish', meaning: 'Berilmu, bijaksana, dan santun' },
    { name: 'Raka', meaning: 'Bulan purnama; penerang bagi sekitarnya' },
    { name: 'Haris', meaning: 'Penjaga yang amanah dan bertanggung jawab' },
    { name: 'Nizam', meaning: 'Teratur, disiplin, dan berjiwa pemimpin' },
    { name: 'Rafif', meaning: 'Berakhlak mulia dan rendah hati' },
    { name: 'Salman', meaning: 'Selamat, tulus, dan membawa kedamaian' },
    { name: 'Zaidan', meaning: 'Tumbuh subur dan bertambah keberkahannya' },
    { name: 'Alvaro', meaning: 'Bijaksana, adil, dan menjaga kebenaran' },
    { name: 'Saka', meaning: 'Tiang penyangga kokoh bagi keluarga' },
    { name: 'Mahesa', meaning: 'Pemimpin besar yang tenang dan arif' },
    { name: 'Ihsan', meaning: 'Selalu berbuat kebaikan dengan tulus' },
    { name: 'Malik', meaning: 'Berwibawa dan mampu memimpin diri sendiri' },
    { name: 'Rasyid', meaning: 'Cerdas dan mendapat petunjuk yang lurus' },
    { name: 'Bagas', meaning: 'Sehat, kuat, dan bersemangat tinggi' },
    { name: 'Dimas', meaning: 'Yang dikasihi dan dijaga keluarga' },
  ],
  P: [
    { name: 'Aisyah', meaning: 'Hidup penuh keberkahan, cerdas, dan penyayang' },
    { name: 'Zahra', meaning: 'Bunga mekar yang bercahaya indah' },
    { name: 'Kirana', meaning: 'Sinar yang elok dan jernih hatinya' },
    { name: 'Naila', meaning: 'Anugerah yang meraih banyak kebaikan' },
    { name: 'Safira', meaning: 'Permata biru yang berharga dan anggun' },
    { name: 'Humaira', meaning: 'Ceria, hangat, dan lembut tutur katanya' },
    { name: 'Laras', meaning: 'Selaras, tenang, dan membawa harmoni' },
    { name: 'Salma', meaning: 'Selamat, damai, dan menyejukkan hati' },
    { name: 'Rania', meaning: 'Mempesona dengan budi pekerti luhur' },
    { name: 'Khansa', meaning: 'Perempuan tangguh, mulia, dan penyabar' },
    { name: 'Nadine', meaning: 'Penuh harapan baik bagi keluarga' },
    { name: 'Amira', meaning: 'Anggun, makmur, dan berjiwa pemimpin' },
    { name: 'Sekar', meaning: 'Bunga harum kebanggaan orang tua' },
    { name: 'Hana', meaning: 'Bahagia, lembut, dan murah rezeki' },
    { name: 'Alisha', meaning: 'Terlindungi dan berhati mulia' },
    { name: 'Arumi', meaning: 'Keturunan baik yang lembut perangainya' },
    { name: 'Kayla', meaning: 'Mahkota keindahan yang bijaksana' },
    { name: 'Shafira', meaning: 'Istimewa, jujur, dan meneduhkan' },
    { name: 'Talita', meaning: 'Gadis muda yang ramah dan bersemangat' },
    { name: 'Alya', meaning: 'Tinggi derajatnya dan mulia akhlaknya' },
    { name: 'Raisa', meaning: 'Pemimpin yang tenang, teduh, dan bijaksana' },
    { name: 'Dewi', meaning: 'Cahaya kebaikan dan kelembutan' },
    { name: 'Yasmin', meaning: 'Melati putih yang harum dan sederhana' },
    { name: 'Laila', meaning: 'Ketenangan malam yang penuh syukur' },
  ],
});

const ELEMENT_OPPOSITES = Object.freeze({ Api: 'Air', Air: 'Api', Tanah: 'Angin', Angin: 'Tanah' });

export function evaluateBabyName3Kitabs({ childName, motherName = '', fatherName = '', birthIsoDate, gender = 'L', mode = 'enhanced', meaning = '' }) {
  const cal = resolveCalendarContext(birthIsoDate, '09:00', { applyJawaAsar: false });
  const dualChild = resolveDualScripts(childName);
  const dualMom = resolveDualScripts(motherName);
  const childAksara = parseAksaraJawaNglegena(childName).keys;

  // Kitab A: Bintang Dua Belas (Buruj Anak dari Jawi Anak + Ibu)
  const b12Child = calcBuruj({ nameJawi: dualChild.jawi.script, motherJawi: dualMom.jawi.script, gender, mode });
  let parentElementHarmony = 'Netral / Baik';
  let b12Score = 24;
  if (motherName.trim()) {
    const b12Mom = calcBuruj({ nameJawi: dualMom.jawi.script, motherJawi: '', gender: 'P', mode });
    const cEl = b12Child.data.burj.element;
    const mEl = b12Mom.data.burj.element;
    if (cEl === mEl) {
      parentElementHarmony = `Sangat Serasi (Sama-sama Unsur ${cEl})`;
      b12Score = 34;
    } else if (ELEMENT_OPPOSITES[cEl] !== mEl) {
      parentElementHarmony = `Harmonis (Unsur ${cEl} selaras dengan ${mEl})`;
      b12Score = 30;
    } else {
      parentElementHarmony = `Dinamis (Unsur ${cEl} melengkapi ${mEl})`;
      b12Score = 20;
    }
  }

  // Kitab B: Tajul Muluk (28 Huruf Arab -> Lauh al-Hayat + Letak Waspada Mod 9)
  const tmLauh = calcLauhSyamsAlMaarif({
    nameAr: dualChild.tajul.script,
    motherAr: dualMom.tajul.script,
    dayOrdinal: cal.hijriWeekday.ordinal,
    hijriDay: cal.hijri.day,
    mode,
  });
  const tmPers = calcPersonalTajulProfile({
    nameAr: dualChild.tajul.script,
    motherAr: dualMom.tajul.script,
    orthographyAdapted: dualChild.tajul.adaptedFromJawi || dualMom.tajul.adaptedFromJawi,
  });
  const tmScore = tmLauh.data.isHayat ? 32 : 16;

  // Kitab C: Betaljemur No. 65 (Aksara Nama + Weton mod 5 == 0 -> Cocok!) + No. 114
  const baProfile = calcBirthAndDestiny({ cal, aksaraKeys: childAksara, mode });
  const isNo65Cocok = baProfile.data.nama65.isCocok;
  const baScore = isNo65Cocok ? 34 : baProfile.data.nama65.rem <= 2 ? 20 : 12;

  const totalScore = Math.min(98, b12Score + tmScore + baScore);

  return {
    childName,
    meaning: meaning || 'Pilihan nama calon buah hati',
    gender,
    dualChild,
    childAksara,
    cal,
    b12Child,
    parentElementHarmony,
    tmLauh,
    tmPers,
    baProfile,
    isNo65Cocok,
    isTmHayat: tmLauh.data.isHayat,
    score: totalScore,
    highlights: [
      isNo65Cocok ? 'Cocok Betaljemur No. 65 (÷5)' : `Betaljemur No. 65 Sisa ${baProfile.data.nama65.rem}`,
      `Bintang 12: ${b12Child.data.burj.name} (${b12Child.data.burj.element})`,
      tmLauh.data.isHayat ? 'Tajul Muluk: Lauh al-Hayat' : 'Tajul Muluk: Sisi Mawas Diri',
    ],
  };
}

export function recommendBabyNames({ motherName = '', fatherName = '', birthIsoDate, gender = 'L', count = 6, mode = 'enhanced' }) {
  const pool = CURATED_BABY_NAMES[gender === 'P' ? 'P' : 'L'] || CURATED_BABY_NAMES.L;
  const evaluated = pool.map((item) =>
    evaluateBabyName3Kitabs({
      childName: item.name,
      meaning: item.meaning,
      motherName,
      fatherName,
      birthIsoDate,
      gender,
      mode,
    })
  );
  evaluated.sort((a, b) => b.score - a.score || a.childName.localeCompare(b.childName));
  return evaluated.slice(0, count);
}

// =========================================================================
// 3. NUSANTARA HERITAGE MINI-GAME (CULTURAL QUIZ + HISTORICAL DUEL ARENA)
// =========================================================================

export const QUIZ_QUESTIONS_BANK = Object.freeze([
  {
    id: 'q1',
    topic: 'Kitab Bintang Dua Belas',
    q: 'Bagaimana cara Kitab Bintang Dua Belas (Penang 1957) menentukan Buruj seseorang?',
    options: [
      'Dari tanggal lahir Masehi seperti zodiak Barat',
      'Dari penjumlahan nilai Abjad Jawi Nama Diri + Nama Ibu lalu dibagi 12',
      'Dari jam lahir dan fase Bulan saja',
      'Dari gabungan hari dan pasaran Jawa',
    ],
    answer: 1,
    explain: 'Benar! Di hlm. 13–14 & 60, Buruj dihitung murni dari (Abjad Jawi Nama + Nama Ibu) mod* 12—sehingga kebal terhadap pergeseran presesi kalender!',
  },
  {
    id: 'q2',
    topic: 'Sains Langit IAU',
    q: 'Apa nama rasi bintang ke-13 yang secara nyata dilalui jalur Matahari setiap sekitar 29 Nov – 17 Des?',
    options: ['Orion', 'Cassiopeia', 'Ophiuchus', 'Andromeda'],
    answer: 2,
    explain: 'Tepat! Ophiuchus ("Sang Pembawa Ular") dilalui Matahari selama ~18 hari tiap tahun menurut batas resmi IAU 1930—lebih lama daripada Scorpius (~6 hari)!',
  },
  {
    id: 'q3',
    topic: 'Kitab Betaljemur Adammakna',
    q: 'Menurut Pasal No. 293 Betaljemur Adammakna, kapan pergantian hari Jawa (masuk malam berikutnya) dimulai?',
    options: ['Tepat pukul 00.00 tengah malam', 'Saat matahari terbit pukul 06.00', 'Saat waktu Asar sekitar pukul 16.00 sore', 'Saat tengah hari pukul 12.00'],
    answer: 2,
    explain: 'Benar! Betaljemur No. 293 (hlm. 224) menegaskan batas masuk malam hari Jawa dimulai pada waktu Asar (~16.00 sore).',
  },
  {
    id: 'q4',
    topic: 'Kitab Tajul Muluk',
    q: 'Mengapa penulisan nama Nusantara seperti "Bagas" harus dibedakan antara Bintang Dua Belas dan Tajul Muluk?',
    options: [
      'Karena Tajul Muluk memakai aksara Jawa',
      'Karena Bintang 12 punya konversi huruf Jawi (ݢ/ڠ), sedangkan Tajul Muluk hanya memakai 28 huruf Arab murni',
      'Karena Tajul Muluk tidak menghitung huruf vokal',
      'Karena keduanya memakai angka Romawi',
    ],
    answer: 1,
    explain: 'Cerdas! Bintang Dua Belas punya tabel konversi Jawi khusus di hlm. 3 (ݢ→ق=100, ڠ→ن=50), sedangkan Tajul Muluk hanya mendefinisikan 28 huruf Arab Mashriqi murni.',
  },
  {
    id: 'q5',
    topic: 'Kitab Betaljemur Adammakna',
    q: 'Berapa lama satu siklus lengkap 30 Wuku (Pawukon) dalam kalender Jawa?',
    options: ['35 hari', '108 hari', '210 hari', '350 hari'],
    answer: 2,
    explain: 'Tepat! 30 Wuku × 7 hari = 210 hari (dari Wuku Sinta sampai Wuku Watugunung), sedangkan 35 hari adalah siklus Weton (7 × 5).',
  },
  {
    id: 'q6',
    topic: 'Sains Langit IAU',
    q: 'Berapa lama satu putaran penuh goyangan poros Bumi (Presesi Aksial) yang menggeser posisi rasi bintang?',
    options: ['Sekitar 365 hari', 'Sekitar 1.000 tahun', 'Sekitar 25.772 tahun', 'Sekitar 100.000 tahun'],
    answer: 2,
    explain: 'Betul! Poros Bumi bergoyang lambat seperti gasing selama ~25.772 tahun, sehingga rasi Matahari bergeser ~1° setiap 71,6 tahun (~24,2° sejak zaman kuno).',
  },
  {
    id: 'q7',
    topic: 'Kitab Betaljemur Adammakna',
    q: 'Pada contoh cetak Betaljemur No. 220 (Sabtu Paing = Neptu 18), ke arah mana sebenarnya kolom MENANG yang benar di tabel?',
    options: ['Selatan (seperti contoh salah cetak)', 'Utara (sesuai tabel asli No. 220)', 'Timur Laut', 'Barat Daya'],
    answer: 1,
    explain: 'Jeli sekali! Pada tabel No. 220 baris 18, Selatan justru kolom KALAH—kolom MENANG yang benar adalah Utara. Sistem kami menandainya dengan badge Koreksi Salah Cetak.',
  },
  {
    id: 'q8',
    topic: 'Kitab Tajul Muluk',
    q: 'Dalam siklus 30 tahun Kalender Hijriah Tajul Muluk (Bab 1 Fasal 1), tahun kabisat manakah yang berbeda dari tabel umum?',
    options: ['Tahun ke-15 (bukan ke-16)', 'Tahun ke-10 (bukan ke-11)', 'Tahun ke-1 (bukan ke-2)', 'Tahun ke-28 (bukan ke-29)'],
    answer: 0,
    explain: 'Tepat! Tajul Muluk memakai tahun ke-15 sebagai Kabisah (355 hari), bukan tahun ke-16 seperti kalender tabular Barat tertentu.',
  },
  {
    id: 'q9',
    topic: 'Kitab Betaljemur Adammakna',
    q: 'Ada berapa tabel Neptu Hari & Pasaran yang BERBEDA di dalam satu kitab Betaljemur Adammakna?',
    options: ['Hanya 1 tabel saja', '2 tabel', '4 tabel berbeda antar-pasal (Standar, Rakam, Rumah, Sabda Nabi)', '12 tabel'],
    answer: 2,
    explain: 'Luar biasa! Ada 4 tabel Neptu Hari/Pasaran berbeda (No. 2, No. 104/151 Rakam, No. 176 Rumah, No. 298 Sabda Nabi) dan 4 tabel Aksara Jawa berbeda!',
  },
  {
    id: 'q10',
    topic: 'Kitab Bintang Dua Belas',
    q: 'Gelar apa saja yang WAJIB dibuang (tidak dihitung) saat menghitung nama di Kitab Bintang Dua Belas hlm. 3?',
    options: ['Doktor & Profesor', 'Haji (حج), Tengku (تڠكو), dan Si (سي)', 'Raden & Mas', 'Semua nama depan'],
    answer: 1,
    explain: 'Benar! Halaman 3 secara tegas menuliskan bahwa gelar "حج", "تڠكو", dan "سي" tidak ikut dihitung dalam jumlah abjad nama.',
  },
  {
    id: 'q11',
    topic: 'Etika & Khasanah Kitab',
    q: 'Siapa ulama penyunting kitab yang di catatan pinggir Tajul Muluk hlm. 32 mengingatkan agar Fal Rasul tidak dijadikan keyakinan pasti?',
    options: ['Imam Al-Bukhari', 'Syaikh Ahmad al-Fatani', 'Ibnu Sina', 'Al-Khawarizmi'],
    answer: 1,
    explain: 'Tepat! Syaikh Ahmad al-Fatani menuliskan catatan kritis langsung di pinggir hlm. 32 agar pembaca tetap bertawakal kepada Allah dan menjauhi syirik.',
  },
  {
    id: 'q12',
    topic: 'Kitab Betaljemur Adammakna',
    q: 'Dalam 5 Pembagian Waktu Saat Ijab Nikah (Betaljemur No. 35), dua kategori jam mana yang dinilai terbaik?',
    options: ['Pitutur & Pacakwesi', 'Slamet (Sangat Baik) & Rejeki (Baik)', 'Pangkalan & Pacakwesi', 'Kala & Brahma'],
    answer: 1,
    explain: 'Benar! Di hlm. 24 dijelaskan saat "Slamet" adalah sangat baik (dipakai priyayi) dan "Rejeki" baik/cukupan (dipakai saudagar).',
  },
]);

export function pickQuizRound(count = 5) {
  const copy = [...QUIZ_QUESTIONS_BANK];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

export const HISTORICAL_DUEL_PRESETS = Object.freeze([
  { label: 'Daud vs Jalut (Contoh Bintang 12 hlm. 10)', p1: 'Daud', p2: 'Jalut' },
  { label: 'Musa vs Fir\'aun (Contoh Bintang 12 hlm. 10)', p1: 'Musa', p2: 'Firaun' },
  { label: 'Ahmad vs Husain (Contoh Tajul Muluk Fasal 8)', p1: 'Ahmad', p2: 'Husain' },
  { label: 'Ali vs Yusuf (Contoh Tajul Muluk Fasal 8)', p1: 'Ali', p2: 'Yusuf' },
  { label: 'Ibrahim vs Sulaiman (Contoh Tajul Muluk Fasal 8)', p1: 'Ibrahim', p2: 'Sulaiman' },
]);
