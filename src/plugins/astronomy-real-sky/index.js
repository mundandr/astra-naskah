// ISOLATED PLUGIN: Modern Scientific Astronomy Overlay (Lensa Astronomi)
// Responds directly to Neil deGrasse Tyson's "Debunks Your Star Sign" (Axial Precession + Ophiuchus)
// NEVER mutates or overrides any Kitab plugin — operates strictly as a side-by-side scientific overlay.

import { createBadge, createStep, createEngineResult } from '../../core/provenance.js';
import { parseIsoDate, parseTimeHours } from '../../core/calendar.js';

export const PLUGIN_META = Object.freeze({
  id: 'astronomy-real-sky',
  name: 'Lensa Astronomi Modern (Precession & IAU 13 Rasi)',
  badgeType: 'ASTRONOMY',
});

export const INDONESIA_CITIES = Object.freeze([
  { name: 'Yogyakarta', lat: -7.7956, lon: 110.3695, tz: 7 },
  { name: 'Jakarta', lat: -6.2088, lon: 106.8456, tz: 7 },
  { name: 'Surabaya', lat: -7.2575, lon: 112.7521, tz: 7 },
  { name: 'Bandung', lat: -6.9175, lon: 107.6191, tz: 7 },
  { name: 'Semarang', lat: -6.9667, lon: 110.4167, tz: 7 },
  { name: 'Banda Aceh', lat: 5.5483, lon: 95.3238, tz: 7 },
  { name: 'Medan', lat: 3.5952, lon: 98.6722, tz: 7 },
  { name: 'Palembang', lat: -2.9761, lon: 104.7754, tz: 7 },
  { name: 'Denpasar', lat: -8.6705, lon: 115.2126, tz: 8 },
  { name: 'Makassar', lat: -5.1477, lon: 119.4327, tz: 8 },
  { name: 'Balikpapan', lat: -1.2379, lon: 116.8529, tz: 8 },
  { name: 'Jayapura', lat: -2.5916, lon: 140.6690, tz: 9 },
  { name: 'Pulau Pinang (MY)', lat: 5.4141, lon: 100.3288, tz: 8 },
  { name: 'Kuala Lumpur (MY)', lat: 3.1390, lon: 101.6869, tz: 8 },
  { name: 'Singapura (SG)', lat: 1.3521, lon: 103.8198, tz: 8 },
  { name: 'Makkah (SA)', lat: 21.4225, lon: 39.8262, tz: 3 },
  { name: 'Madinah (SA)', lat: 24.5247, lon: 39.5692, tz: 3 },
  { name: 'Kairo (EG)', lat: 30.0444, lon: 31.2357, tz: 2 },
  { name: 'Tokyo (JP)', lat: 35.6762, lon: 139.6503, tz: 9 },
  { name: 'Sydney (AU)', lat: -33.8688, lon: 151.2093, tz: 10 },
  { name: 'London (UK)', lat: 51.5072, lon: -0.1276, tz: 0 },
  { name: 'Berlin (DE)', lat: 52.5200, lon: 13.4050, tz: 1 },
  { name: 'Paris (FR)', lat: 48.8566, lon: 2.3522, tz: 1 },
  { name: 'New York (US)', lat: 40.7128, lon: -74.0060, tz: -5 },
]);

const TWELVE_SIGNS = [
  { num: 1, latin: 'Aries', arab: 'Al-Hamal', symbol: '♈' },
  { num: 2, latin: 'Taurus', arab: 'Ath-Thaur', symbol: '♉' },
  { num: 3, latin: 'Gemini', arab: 'Al-Jauza\'', symbol: '♊' },
  { num: 4, latin: 'Cancer', arab: 'As-Saratan', symbol: '♋' },
  { num: 5, latin: 'Leo', arab: 'Al-Asad', symbol: '♌' },
  { num: 6, latin: 'Virgo', arab: 'As-Sunbulah', symbol: '♍' },
  { num: 7, latin: 'Libra', arab: 'Al-Mizan', symbol: '♎' },
  { num: 8, latin: 'Scorpius', arab: 'Al-\'Aqrab', symbol: '♏' },
  { num: 9, latin: 'Sagittarius', arab: 'Al-Qaus', symbol: '♐' },
  { num: 10, latin: 'Capricornus', arab: 'Al-Jady', symbol: '♑' },
  { num: 11, latin: 'Aquarius', arab: 'Ad-Dalw', symbol: '♒' },
  { num: 12, latin: 'Pisces', arab: 'Al-Hut', symbol: '♓' },
];

// Official IAU 1930 (Eugène Delporte) physical ecliptic constellation boundaries in J2000.0 ecliptic longitude.
// Verified against IAU Delporte B1875->J2000 crossings, Jean Meeus (Astronomical Algorithms), & NASA Space Place.
// Separates hard astronomy (degrees, bright stars, physical stay days) from modern 13-sign cultural notes (Walter Berg 1995).
export const IAU_13_BOUNDARIES_TROPICAL_J2000 = Object.freeze([
  {
    num: 1, name: 'Aries', short: 'Ari', arab: 'Al-Hamal', idName: 'Domba Jantan', symbol: '♈',
    startLon: 28.69, endLon: 53.42, spanDeg: 24.7, days: '~24,5 hr', approxDates: '19 Apr – 13 Mei',
    brightStar: 'Hamal (α Arietis, mag 2,0)',
    astroFact: 'Dahulu menjadi titik Ekuinoks Musim Semi (0° Aries) pada era Hipparchus (~130 SM); akibat presesi, titik 0° kini sudah bergeser masuk ke Pisces.',
    modern13Note: 'Arketipe Bintang 13 modern: perintis berenergi cepat, berani memulai langkah baru, lugas.',
  },
  {
    num: 2, name: 'Taurus', short: 'Tau', arab: 'Ath-Thaur', idName: 'Banteng', symbol: '♉',
    startLon: 53.42, endLon: 90.14, spanDeg: 36.7, days: '~37 hr', approxDates: '14 Mei – 20 Jun',
    brightStar: 'Aldebaran (α Tauri, mag 0,85) & Gugus Pleiades (M45)',
    astroFact: 'Menjadi rumah Nebula Kepiting (M1), sisa ledakan Supernova SN 1054 yang tercatat terang di siang hari.',
    modern13Note: 'Arketipe Bintang 13 modern: kokoh, telaten, menghargai kestabilan dan karya nyata.',
  },
  {
    num: 3, name: 'Gemini', short: 'Gem', arab: 'Al-Jauza\'', idName: 'Si Kembar', symbol: '♊',
    startLon: 90.14, endLon: 117.99, spanDeg: 27.9, days: '~28–30 hr', approxDates: '21 Jun – 20 Jul',
    brightStar: 'Pollux (β Geminorum, mag 1,14) & Castor (α Geminorum)',
    astroFact: 'Saat ini titik Balik Matahari Juni (Solstis Utara 90°) terletak di perbatasan Taurus–Gemini, bukan di Cancer.',
    modern13Note: 'Arketipe Bintang 13 modern: komunikatif, luwes, serba ingin tahu, dan mudah beradaptasi.',
  },
  {
    num: 4, name: 'Cancer', short: 'Cnc', arab: 'As-Saratan', idName: 'Ketam / Kepiting', symbol: '♋',
    startLon: 117.99, endLon: 138.04, spanDeg: 20.1, days: '~20 hr', approxDates: '21 Jul – 9 Agu',
    brightStar: 'Altarf (β Cancri, mag 3,5) & Gugus Beehive (M44)',
    astroFact: 'Salah satu rasi ekliptika paling redup namun menyimpan gugus bintang terbuka M44 (Praesepe) yang tampak mata telanjang di langit gelap.',
    modern13Note: 'Arketipe Bintang 13 modern: protektif, peka rasa, setia pada keluarga dan akar tradisi.',
  },
  {
    num: 5, name: 'Leo', short: 'Leo', arab: 'Al-Asad', idName: 'Singa', symbol: '♌',
    startLon: 138.04, endLon: 173.85, spanDeg: 35.8, days: '~36,5 hr', approxDates: '10 Agu – 15 Sep',
    brightStar: 'Regulus (α Leonis, mag 1,35 — tepat 0,5° dari ekliptika!)',
    astroFact: 'Bintang utamanya Regulus terletak sangat dekat dengan garis edar Matahari sehingga kerap mengalami okultasi oleh Bulan dan planet.',
    modern13Note: 'Arketipe Bintang 13 modern: percaya diri, berwibawa hangat, kreatif, dan berjiwa pemimpin.',
  },
  {
    num: 6, name: 'Virgo', short: 'Vir', arab: 'As-Sunbulah', idName: 'Perawan / Bulir Gandum', symbol: '♍',
    startLon: 173.85, endLon: 217.81, spanDeg: 44.0, days: '~44,5 hr (Terlama!)', approxDates: '16 Sep – 30 Okt',
    brightStar: 'Spica (α Virginis, mag 0,97 — acuan Lahiri Ayanamsa 180°!)',
    astroFact: 'Rasi terpanjang di sepanjang ekliptika (44°, Matahari melintasinya ~44,5 hari — hampir 7× lebih lama dari Scorpius!). Bintang Spica adalah patokan 180° sistem Sidereal Lahiri.',
    modern13Note: 'Arketipe Bintang 13 modern: analitis, cermat, sistematis, dan tekun melayani kebaikan.',
  },
  {
    num: 7, name: 'Libra', short: 'Lib', arab: 'Al-Mizan', idName: 'Neraca / Timbangan', symbol: '♎',
    startLon: 217.81, endLon: 241.05, spanDeg: 23.2, days: '~23 hr', approxDates: '31 Okt – 22 Nov',
    brightStar: 'Zubeneschamali (β Librae) & Zubenelgenubi (α Librae)',
    astroFact: 'Dalam catatan Yunani–Babilonia purba, bintang-bintang Libra sempat dianggap "Capit Kalajengking" (sebagaimana arti nama Arabnya: Zubana) sebelum berdiri sebagai rasi tersendiri.',
    modern13Note: 'Arketipe Bintang 13 modern: adil, diplomatis, penengah konflik, dan peka estetika.',
  },
  {
    num: 8, name: 'Scorpius', short: 'Sco', arab: 'Al-\'Aqrab', idName: 'Kalajengking', symbol: '♏',
    startLon: 241.05, endLon: 247.64, spanDeg: 6.6, days: '~6,5 hr (Tersingkat!)', approxDates: '23 Nov – 29 Nov',
    brightStar: 'Antares (α Scorpii, superraksasa merah mag 0,96)',
    astroFact: 'Rasi ekliptika TERSINGKAT menurut IAU 1930: Matahari hanya menyerempet ujung utara batas Scorpius selama ~6,5 hari (6,6°) sebelum langsung masuk ke Ophiuchus!',
    modern13Note: 'Arketipe Bintang 13 modern: intens, tajam mengamati, penuh tekad dan keberanian batin.',
  },
  {
    num: 9, name: 'Ophiuchus (Rasi Ke-13!)', short: 'Oph #13', arab: 'Al-Hawwa\' (الحوّاء)', idName: 'Sang Pembawa Ular', symbol: '⛎',
    startLon: 247.64, endLon: 266.24, spanDeg: 18.6, days: '~18,5 hr (3× Scorpius!)', approxDates: '30 Nov – 17 Des',
    isOphiuchus: true,
    brightStar: 'Rasalhague (α Ophiuchi, mag 2,08) & Bintang Barnard',
    astroFact: 'Rasi KE-13 RESMI di jalur Matahari menurut IAU 1930 & NASA (dipetakan klasik oleh ‘Abd al-Raḥmān al-Ṣūfī tahun 964 M sebagai Al-Ḥawwā’ dengan 24 bintang utama + 5 sekitar)! Matahari melintasinya ~18,5 hari (hampir 3× lebih lama dari Scorpius). Bangsa Babilonia (~3.000 thn lalu) sengaja mengeluarkannya agar pas 12 bulan kalender.',
    modern13Note: 'Kajian Astrologi 13 Modern (Walter Berg 1995 — terpisah dari sains NASA & 4 Kitab): melambangkan Asclepius sang penyembuh, pencari kebenaran mendalam, transformatif, dan pembawa pembaruan.',
  },
  {
    num: 10, name: 'Sagittarius', short: 'Sgr', arab: 'Al-Qaus', idName: 'Pemanah', symbol: '♐',
    startLon: 266.24, endLon: 299.66, spanDeg: 33.4, days: '~32–33 hr', approxDates: '18 Des – 19 Jan',
    brightStar: 'Kaus Australis (ε Sagittarii) & Arah Pusat Galaksi Bima Sakti (Sgr A*)',
    astroFact: 'Arah rasi Sagittarius (bersama perbatasan Ophiuchus–Scorpius) menunjuk langsung ke Pusat Galaksi Bima Sakti beserta lubang hitam supermasif Sagittarius A*.',
    modern13Note: 'Arketipe Bintang 13 modern: berwawasan luas, optimis, suka pengembaraan ilmu dan filosofi.',
  },
  {
    num: 11, name: 'Capricornus', short: 'Cap', arab: 'Al-Jady', idName: 'Kambing Laut', symbol: '♑',
    startLon: 299.66, endLon: 327.49, spanDeg: 27.8, days: '~27,5 hr', approxDates: '20 Jan – 15 Feb',
    brightStar: 'Deneb Algedi (δ Capricorni, mag 2,85)',
    astroFact: 'Titik Balik Matahari Desember (Solstis Selatan) dahulu berada di Capricornus (asal nama Garis Balik Selatan / Tropic of Capricorn), kini sudah bergeser masuk ke Sagittarius.',
    modern13Note: 'Arketipe Bintang 13 modern: disiplin tinggi, tekun mendaki tujuan jangka panjang, dan bertanggung jawab.',
  },
  {
    num: 12, name: 'Aquarius', short: 'Aqr', arab: 'Ad-Dalw', idName: 'Pembawa Air', symbol: '♒',
    startLon: 327.49, endLon: 351.65, spanDeg: 24.2, days: '~24 hr', approxDates: '16 Feb – 11 Mar',
    brightStar: 'Sadalsuud (β Aquarii) & Sadalmelik (α Aquarii)',
    astroFact: 'Menjadi rumah Nebula Heliks (NGC 7293) dan bintang katai ultra-dingin TRAPPIST-1 dengan 7 planet seukuran Bumi. Sekitar tahun 2600 M, titik Ekuinoks akan memasuki Aquarius.',
    modern13Note: 'Arketipe Bintang 13 modern: visioner, independen, humanis, dan gemar gagasan pembaruan.',
  },
  {
    num: 13, name: 'Pisces', short: 'Psc', arab: 'Al-Hut', idName: 'Dua Ikan', symbol: '♓',
    startLon: 351.65, endLon: 388.69, spanDeg: 37.0, days: '~37,5 hr', approxDates: '12 Mar – 18 Apr',
    brightStar: 'Alpherg (η Piscium) & Galaksi Spiral M74',
    astroFact: 'Saat ini titik 0° Ekuinoks Musim Semi (21 Maret) secara fisik berada di dalam rasi Pisces (sejak abad ke-1 SM hingga sekitar abad ke-26 M).',
    modern13Note: 'Arketipe Bintang 13 modern: imajinatif, penuh empati, reflektif, dan lembut batinnya.',
  },
]);

export const BINTANG_13_AUTHORITATIVE_SOURCES = Object.freeze([
  {
    id: 'iau-1930',
    category: 'Sains Astronomi Resmi',
    title: 'IAU 1930 — Eugène Delporte (Délimitation scientifique des constellations)',
    detail: 'Menetapkan batas geometris resmi 88 rasi langit (berbasis grid B1875.0) yang membuktikan ekliptika Matahari melintasi tepat 13 rasi dengan lebar tak seragam (6,6° di Scorpius hingga 44,0° di Virgo; 18,6° di Ophiuchus).',
  },
  {
    id: 'nasa-spaceplace',
    category: 'Klarifikasi NASA',
    title: 'NASA Space Place — "Constellations and the Calendar"',
    detail: 'Menjelaskan bahwa bangsa Babilonia ~3.000 tahun lalu sengaja tidak memasukkan Ophiuchus agar pas 12 bulan kalender (30° per tanda), sambil menegaskan: astronomi adalah sains fisika langit, bukan astrologi ramalan.',
  },
  {
    id: 'meeus-jpl',
    category: 'Algoritma Ephemeris',
    title: 'Jean Meeus (Astronomical Algorithms) & Presesi Aksial 25.772 Tahun',
    detail: 'Menjadi rumus bujur ekliptika Matahari & Bulan di mesin ini beserta laju presesi 50,291"/tahun (Ayanamsa Lahiri J2000 = 23,853° terhadap bintang acuan Spica di Virgo).',
  },
  {
    id: 'walter-berg-1995',
    category: 'Kajian Astrologi 13 Modern (Terpisah)',
    title: 'Walter Berg — The 13 Signs of the Zodiac (Thorsons, 1995) & True Sidereal',
    detail: 'Pelopor sistem interpretasi karakter 13 rasi berbasis batas nyata IAU (termasuk Ophiuchus #13). Disajikan terpisah murni sebagai wawasan budaya modern — BUKAN sains NASA dan TIDAK dicampur ke 4 Kitab Klasik.',
  },
]);

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function norm360(deg) {
  return ((deg % 360) + 360) % 360;
}

/**
 * Exact Julian Date (UT) for Gregorian date & local time + timezone offset.
 */
export function toJulianDate(isoDate, timeStr = '12:00', tzHours = 7) {
  const { year, month, day } = parseIsoDate(isoDate);
  const localHours = parseTimeHours(timeStr);
  const utcHours = localHours - tzHours;
  let y = year;
  let m = month;
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + utcHours / 24 + B - 1524.5;
}

/**
 * Lahiri (Chitrapaksha) Ayanamsa in degrees at Julian Date JD.
 * Anchor J2000.0 = 23°51'11" (23.853056°), precession rate = 50.290966"/year (~25,772-year cycle).
 * At 2026-01-01 -> ~24.216° (24°13').
 */
export function computeLahiriAyanamsa(jd) {
  const yearsSinceJ2000 = (jd - 2451545.0) / 365.25;
  return 23.853056 + (50.290966 / 3600) * yearsSinceJ2000;
}

/**
 * Apparent Solar Ecliptic Longitude & Declination (Meeus Astronomical Algorithms, accuracy ~0.01°).
 */
export function computeSolarPosition(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mrad = M * DEG2RAD;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  const trueLon = norm360(L0 + C);
  const omega = 125.04 - 1934.136 * T;
  const apparentLon = norm360(trueLon - 0.00569 - 0.00478 * Math.sin(omega * DEG2RAD));
  const eps0 = 23.439291 - 0.0130042 * T;
  const eps = eps0 + 0.00256 * Math.cos(omega * DEG2RAD);
  const declination = Math.asin(Math.sin(eps * DEG2RAD) * Math.sin(apparentLon * DEG2RAD)) * RAD2DEG;
  return { tropicalLon: apparentLon, declination, obliquity: eps };
}

/**
 * Low-precision Lunar Ecliptic Longitude (Meeus Ch. 47 leading terms, accuracy ~0.3°).
 * Crucial for Bintang Dua Belas talisman/ring lunar transit timing!
 */
export function computeLunarPosition(jd) {
  const T = (jd - 2451545.0) / 36525.0;
  const Lp = norm360(218.3164477 + 481267.88123421 * T);
  const D = norm360(297.8501921 + 445267.1114034 * T) * DEG2RAD;
  const M = norm360(357.5291092 + 35999.0502909 * T) * DEG2RAD;
  const Mp = norm360(134.9633964 + 477198.8675055 * T) * DEG2RAD;
  const F = norm360(93.2720950 + 483202.0175233 * T) * DEG2RAD;

  const lon =
    Lp +
    6.288774 * Math.sin(Mp) +
    1.274027 * Math.sin(2 * D - Mp) +
    0.658314 * Math.sin(2 * D) +
    0.213618 * Math.sin(2 * Mp) -
    0.185116 * Math.sin(M) -
    0.114332 * Math.sin(2 * F);

  const latDeg =
    5.128122 * Math.sin(F) +
    0.280602 * Math.sin(Mp + F) +
    0.277693 * Math.sin(Mp - F) +
    0.173237 * Math.sin(2 * D - F) +
    0.055413 * Math.sin(2 * D - Mp + F) +
    0.046271 * Math.sin(2 * D - Mp - F) +
    0.032573 * Math.sin(2 * D + F);

  const phaseAngle = norm360(lon - computeSolarPosition(jd).tropicalLon);
  const illumination = (1 - Math.cos(phaseAngle * DEG2RAD)) / 2;
  const isWaxing = phaseAngle < 180;
  return {
    tropicalLon: norm360(lon),
    latitudeDeg: Number(latDeg.toFixed(3)),
    phaseAngle,
    illuminationPct: Math.round(illumination * 100),
    isWaxing,
    phaseLabel: isWaxing ? 'Bulan Naik / Waxing (Cahaya Menguat)' : 'Bulan Turun / Waning (Cahaya Melemah)',
  };
}

/**
 * Exact Astronomical Lunar & Solar Eclipse Detector (Jean Meeus Ch. 47 & Ch. 54 syzygy + lunar node latitude |β|).
 * Scans the local 24h window around `isoDate` to pinpoint exact New/Full Moon syzygy and classify real eclipses!
 */
export function detectEclipseForDate(isoDate, tz = 7) {
  const jdNoon = toJulianDate(isoDate, '12:00', tz);
  const signedElong = (jd, targetDeg) => {
    const sunLon = computeSolarPosition(jd).tropicalLon;
    const moonLon = computeLunarPosition(jd).tropicalLon;
    let diff = norm360(moonLon - sunLon - targetDeg);
    if (diff > 180) diff -= 360;
    return diff;
  };

  for (const kind of ['lunar', 'solar']) {
    const targetDeg = kind === 'lunar' ? 180 : 0;
    // Sample 13 points across ±0.65 days (~31 hours centered on local noon) to find zero crossing
    const steps = 12;
    const span = 1.3;
    const startJd = jdNoon - span / 2;
    let prevJd = startJd;
    let prevDiff = signedElong(prevJd, targetDeg);
    let syzygyJd = null;

    for (let i = 1; i <= steps; i++) {
      const curJd = startJd + (i * span) / steps;
      const curDiff = signedElong(curJd, targetDeg);
      if (Math.abs(curDiff - prevDiff) < 60 && ((prevDiff <= 0 && curDiff >= 0) || (prevDiff >= 0 && curDiff <= 0))) {
        // Refine root with 3 secant steps (< 1 minute precision)
        let a = prevJd, b = curJd, fa = prevDiff, fb = curDiff;
        for (let k = 0; k < 3; k++) {
          const frac = Math.abs(fb - fa) > 1e-6 ? -fa / (fb - fa) : 0.5;
          const mid = a + Math.max(0, Math.min(1, frac)) * (b - a);
          const fm = signedElong(mid, targetDeg);
          if ((fa <= 0 && fm >= 0) || (fa >= 0 && fm <= 0)) { b = mid; fb = fm; }
          else { a = mid; fa = fm; }
        }
        syzygyJd = (a + b) / 2;
        break;
      }
      prevJd = curJd;
      prevDiff = curDiff;
    }

    if (syzygyJd !== null && Math.abs(syzygyJd - jdNoon) <= 0.62) {
      const moonAtSyz = computeLunarPosition(syzygyJd);
      const absBeta = Math.abs(moonAtSyz.latitudeDeg);

      if (kind === 'lunar' && absBeta <= 1.56) {
        const severity = absBeta <= 0.48 ? 'total' : absBeta <= 1.00 ? 'partial' : 'penumbral';
        const labelId =
          severity === 'total'
            ? 'Gerhana Bulan Total (Blood Moon / Khusūf Kullī)'
            : severity === 'partial'
              ? 'Gerhana Bulan Sebagian (Khusūf Juz’ī)'
              : 'Gerhana Bulan Penumbra';
        const shortLabel =
          severity === 'total'
            ? '🩸 Gerhana Bulan Total'
            : severity === 'partial'
              ? '🌗 Gerhana Bulan Sebagian'
              : '🌕 Gerhana Penumbra';
        return {
          kind: 'lunar',
          severity,
          labelId,
          shortLabel,
          betaDeg: Number(absBeta.toFixed(2)),
          syzygyJd,
          detailId: `Purnama berpapasan dekat simpul orbit Bulan (lintang ekliptika |β| = ${absBeta.toFixed(2)}° ≤ 1,56°), sehingga Bulan memasuki bayangan Bumi.`,
        };
      }

      if (kind === 'solar' && absBeta <= 1.55) {
        const severity = absBeta <= 0.99 ? 'central' : 'partial';
        const labelId =
          severity === 'central'
            ? 'Gerhana Matahari Total / Cincin (Kusūf)'
            : 'Gerhana Matahari Sebagian';
        const shortLabel =
          severity === 'central'
            ? '🌑 Gerhana Matahari'
            : '🌒 Gerhana Matahari Sebagian';
        return {
          kind: 'solar',
          severity,
          labelId,
          shortLabel,
          betaDeg: Number(absBeta.toFixed(2)),
          syzygyJd,
          detailId: `Bulan Baru sejajar dengan simpul orbit (|β| = ${absBeta.toFixed(2)}° ≤ 1,55°), bayangan Bulan menyapu permukaan Bumi (korona Matahari tampak di jalur totalitas).`,
        };
      }
    }
  }
  return null;
}

/**
 * Map a J2000-precessed tropical longitude into the exact IAU 1930 13-constellation sky.
 */
export function longitudeToIau13(tropicalLon, jd) {
  // Adjust boundary reference from J2000.0 to target epoch via precession (+50.290966"/yr)
  const precessFromJ2000 = ((jd - 2451545.0) / 365.25) * (50.290966 / 3600);
  const lonJ2000 = norm360(tropicalLon - precessFromJ2000);
  const lonCheck = lonJ2000 < 28.69 ? lonJ2000 + 360 : lonJ2000;
  for (const c of IAU_13_BOUNDARIES_TROPICAL_J2000) {
    if (lonCheck >= c.startLon && lonCheck < c.endLon) {
      return { ...c, lonJ2000: Number(lonJ2000.toFixed(2)) };
    }
  }
  return { ...IAU_13_BOUNDARIES_TROPICAL_J2000[12], lonJ2000: Number(lonJ2000.toFixed(2)) };
}

/**
 * NOAA Sunrise/Sunset algorithm for local latitude/longitude & timezone.
 * Returns exact local sunrise, sunset, solar noon, day/night lengths, and 12 unequal daytime + 12 nighttime Sa'ah slots!
 */
export function computeLocalSolarDay(isoDate, lat = -7.7956, lon = 110.3695, tz = 7) {
  const jdNoon = toJulianDate(isoDate, '12:00', tz);
  const T = (jdNoon - 2451545.0) / 36525.0;
  const { declination, obliquity } = computeSolarPosition(jdNoon);

  // Equation of time (minutes)
  const L0 = norm360(280.46646 + 36000.76983 * T) * DEG2RAD;
  const M = norm360(357.52911 + 35999.05029 * T) * DEG2RAD;
  const e = 0.016708634 - 0.000042037 * T;
  const y = Math.tan((obliquity * DEG2RAD) / 2) ** 2;
  const eqTime =
    4 *
    RAD2DEG *
    (y * Math.sin(2 * L0) -
      2 * e * Math.sin(M) +
      4 * e * y * Math.sin(M) * Math.cos(2 * L0) -
      0.5 * y * y * Math.sin(4 * L0) -
      1.25 * e * e * Math.sin(2 * M));

  // Hour angle for standard refraction (-0.833 deg -> zenith 90.833 deg)
  const latRad = lat * DEG2RAD;
  const decRad = declination * DEG2RAD;
  const cosH =
    (Math.cos(90.833 * DEG2RAD) / (Math.cos(latRad) * Math.cos(decRad))) -
    Math.tan(latRad) * Math.tan(decRad);
  const clampedCosH = Math.max(-1, Math.min(1, cosH));
  const haDeg = Math.acos(clampedCosH) * RAD2DEG;

  const solarNoonMin = 720 - 4 * lon - eqTime + tz * 60;
  const sunriseMin = solarNoonMin - 4 * haDeg;
  const sunsetMin = solarNoonMin + 4 * haDeg;
  const dayLenMin = sunsetMin - sunriseMin;
  const nightLenMin = 1440 - dayLenMin;

  // Noon gnomon shadow length ratio (tan |lat - dec|) -> compare against Betaljemur No. 307 Pecak Bedug!
  const zenithDiffDeg = Math.abs(lat - declination);
  const shadowRatio = Math.tan(zenithDiffDeg * DEG2RAD);
  // Human foot (~1/7 of body height): pecak ≈ 7 * shadowRatio (Java Kulminasi Utama occurs when zenithDiffDeg < 1.5°!)
  const approxPecakNoon = Number((7 * shadowRatio).toFixed(1));
  const isKulminasiTanpaBayangan = zenithDiffDeg < 1.5;

  const fmtMin = (totalMin) => {
    const m = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    const hh = Math.floor(m / 60);
    const mm = m % 60;
    return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  };

  const daySlotMin = dayLenMin / 12;
  const nightSlotMin = nightLenMin / 12;
  const daySlots = Array.from({ length: 12 }, (_, idx) => ({
    hourNumber: idx + 1,
    start: fmtMin(sunriseMin + idx * daySlotMin),
    end: fmtMin(sunriseMin + (idx + 1) * daySlotMin),
  }));
  const nightSlots = Array.from({ length: 12 }, (_, idx) => ({
    hourNumber: idx + 1,
    start: fmtMin(sunsetMin + idx * nightSlotMin),
    end: fmtMin(sunsetMin + (idx + 1) * nightSlotMin),
  }));

  return {
    sunrise: fmtMin(sunriseMin),
    solarNoon: fmtMin(solarNoonMin),
    sunset: fmtMin(sunsetMin),
    dayLengthMin: Math.round(dayLenMin),
    nightLengthMin: Math.round(nightLenMin),
    daySlotMin: Number(daySlotMin.toFixed(1)),
    nightSlotMin: Number(nightSlotMin.toFixed(1)),
    declinationDeg: Number(declination.toFixed(2)),
    zenithAngleDeg: Number(zenithDiffDeg.toFixed(2)),
    approxPecakNoon,
    isKulminasiTanpaBayangan,
    daySlots,
    nightSlots,
  };
}

/**
 * Solar Pranata Mangsa (Pakubuwana VII 1855 reform, 365/366-day solar anchored on June 22)
 * for side-by-side comparison with Betaljemur No. 307's 350-day weton-locked cycle.
 */
export function getSolarPranataMangsa(isoDate) {
  const { month, day } = parseIsoDate(isoDate);
  const md = month * 100 + day;
  const ranges = [
    { num: 1, name: 'Kasa', start: 622, end: 801, days: 41 },
    { num: 2, name: 'Karo', start: 802, end: 824, days: 23 },
    { num: 3, name: 'Katelu', start: 825, end: 917, days: 24 },
    { num: 4, name: 'Kapat', start: 918, end: 1012, days: 25 },
    { num: 5, name: 'Kalima', start: 1013, end: 1108, days: 27 },
    { num: 6, name: 'Kanem', start: 1109, end: 1221, days: 43 },
    { num: 7, name: 'Kapitu', start: 1222, end: 202, days: 43 },
    { num: 8, name: 'Kawolu', start: 203, end: 228, days: 26 },
    { num: 9, name: 'Kasanga', start: 301, end: 325, days: 25 },
    { num: 10, name: 'Kasepuluh', start: 326, end: 418, days: 24 },
    { num: 11, name: 'Desta', start: 419, end: 511, days: 23 },
    { num: 12, name: 'Sada', start: 512, end: 621, days: 41 },
  ];
  for (const r of ranges) {
    if (r.start <= r.end) {
      if (md >= r.start && md <= r.end) return r;
    } else {
      if (md >= r.start || md <= r.end) return r;
    }
  }
  return ranges[6];
}

// 27 Sidereal Lunar Mansions (Nakshatra / Jyotisha, 13°20' each — parallel to classical 28 Manazil al-Qamar)
const NAKSHATRA_27 = Object.freeze([
  { num: 1, name: 'Ashwini', ruler: 'Ketu', manzil: 'Asy-Syaratan', theme: 'Pelopor cepat, inisiatif baru, penyembuh' },
  { num: 2, name: 'Bharani', ruler: 'Venus', manzil: 'Al-Butain', theme: 'Daya tahan, transformasi, tanggung jawab besar' },
  { num: 3, name: 'Krittika', ruler: 'Matahari', manzil: 'Ats-Tsurayya', theme: 'Tajam, kritis, pemurni kebenaran' },
  { num: 4, name: 'Rohini', ruler: 'Bulan', manzil: 'Ad-Dabaran', theme: 'Kreatif, subur, daya tarik & estetika' },
  { num: 5, name: 'Mrigashira', ruler: 'Mars', manzil: 'Al-Haq\'ah', theme: 'Penjelajah rasa ingin tahu, pencari ilmu' },
  { num: 6, name: 'Ardra', ruler: 'Rahu', manzil: 'Al-Han\'ah', theme: 'Intelektual tajam, melewati badai menuju kejernihan' },
  { num: 7, name: 'Punarvasu', ruler: 'Jupiter', manzil: 'Adz-Dzira\'', theme: 'Pemulihan, kebijaksanaan, kembali ke pokok' },
  { num: 8, name: 'Pushya', ruler: 'Saturnus', manzil: 'An-Nathrah', theme: 'Pengayom, disiplin, memelihara ilmu & sesama' },
  { num: 9, name: 'Ashlesha', ruler: 'Merkurius', manzil: 'Ath-Tharf', theme: 'Strategis, pengamat tajam, intuisi psikologis' },
  { num: 10, name: 'Magha', ruler: 'Ketu', manzil: 'Al-Jabhah', theme: 'Wibawa tradisi, kepemimpinan & warisan leluhur' },
  { num: 11, name: 'Purva Phalguni', ruler: 'Venus', manzil: 'Az-Zubrah', theme: 'Karya seni, kehangatan sosial, kelapangan' },
  { num: 12, name: 'Uttara Phalguni', ruler: 'Matahari', manzil: 'Ash-Sharfah', theme: 'Amanah, kemitraan stabil, pengabdian' },
  { num: 13, name: 'Hasta', ruler: 'Bulan', manzil: 'Al-\'Awwa\'', theme: 'Terampil berkarya, cekatan, teliti' },
  { num: 14, name: 'Chitra', ruler: 'Mars', manzil: 'As-Simak', theme: 'Perancang ulung, arsitektur gagasan, presisi' },
  { num: 15, name: 'Swati', ruler: 'Rahu', manzil: 'Al-Ghafr', theme: 'Mandiri, fleksibel seperti angin, diplomasi' },
  { num: 16, name: 'Vishakha', ruler: 'Jupiter', manzil: 'Az-Zubana', theme: 'Ambisi terarah, ketekunan meraih tujuan' },
  { num: 17, name: 'Anuradha', ruler: 'Saturnus', manzil: 'Al-Iklil', theme: 'Persahabatan setia, dedikasi & kerja tim' },
  { num: 18, name: 'Jyeshtha', ruler: 'Merkurius', manzil: 'Al-Qalb', theme: 'Pelindung senior, keberanian intelektual' },
  { num: 19, name: 'Mula', ruler: 'Ketu', manzil: 'Asy-Syaulah', theme: 'Menggali sampai akar masalah, riset mendalam' },
  { num: 20, name: 'Purva Ashadha', ruler: 'Venus', manzil: 'An-Na\'a\'im', theme: 'Keyakinan kuat, persuasi & optimisme' },
  { num: 21, name: 'Uttara Ashadha', ruler: 'Matahari', manzil: 'Al-Baldah', theme: 'Kemenangan bertahap, integritas jangka panjang' },
  { num: 22, name: 'Shravana', ruler: 'Bulan', manzil: 'Sa\'d adz-Dzabih', theme: 'Pendengar cermat, pewaris tradisi lisan & ilmu' },
  { num: 23, name: 'Dhanishta', ruler: 'Mars', manzil: 'Sa\'d Bula\'', theme: 'Ritme, organisasi, karya berdampak luas' },
  { num: 24, name: 'Shatabhisha', ruler: 'Rahu', manzil: 'Sa\'d as-Su\'ud', theme: 'Pemikir independen, sains, pemecah teka-teki' },
  { num: 25, name: 'Purva Bhadrapada', ruler: 'Jupiter', manzil: 'Sa\'d al-Akhbiyah', theme: 'Idealis, visi masa depan, transformasi pemikiran' },
  { num: 26, name: 'Uttara Bhadrapada', ruler: 'Saturnus', manzil: 'Al-Fargh al-Muqaddam', theme: 'Kedalaman batin, ketenangan & pengendalian diri' },
  { num: 27, name: 'Revati', ruler: 'Merkurius', manzil: 'Al-Fargh al-Mu\'akhkhar', theme: 'Penuntun perjalanan, empati & penyelesaian utuh' },
]);

const TROPICAL_META = Object.freeze([
  { element: 'Api (Fire)', modality: 'Kardinal (Inisiator)' },
  { element: 'Tanah (Earth)', modality: 'Tetap (Stabilisator)' },
  { element: 'Udara (Air)', modality: 'Mutabel (Adaptor)' },
  { element: 'Air (Water)', modality: 'Kardinal (Inisiator)' },
  { element: 'Api (Fire)', modality: 'Tetap (Stabilisator)' },
  { element: 'Tanah (Earth)', modality: 'Mutabel (Adaptor)' },
  { element: 'Udara (Air)', modality: 'Kardinal (Inisiator)' },
  { element: 'Air (Water)', modality: 'Tetap (Stabilisator)' },
  { element: 'Api (Fire)', modality: 'Mutabel (Adaptor)' },
  { element: 'Tanah (Earth)', modality: 'Kardinal (Inisiator)' },
  { element: 'Udara (Air)', modality: 'Tetap (Stabilisator)' },
  { element: 'Air (Water)', modality: 'Mutabel (Adaptor)' },
]);

export function computeNakshatra(siderealLon) {
  const span = 360 / 27; // 13.333333°
  const idx = Math.floor(norm360(siderealLon) / span) % 27;
  const posInNak = norm360(siderealLon) - idx * span;
  const pada = Math.min(4, Math.floor(posInNak / (span / 4)) + 1);
  return { ...NAKSHATRA_27[idx], pada };
}

export function computeSolunarAspect(sunLon, moonLon) {
  const diff = norm360(moonLon - sunLon);
  const sep = diff > 180 ? 360 - diff : diff; // 0..180°
  const major = [
    { deg: 0, name: 'Konjungsi (0° — Bulan Baru)', nature: 'Penyatuan kehendak & awal siklus baru', orbMax: 10 },
    { deg: 60, name: 'Sekstil (60°)', nature: 'Harmonis — peluang & kemudahan kolaborasi', orbMax: 7 },
    { deg: 90, name: 'Kuadrat / Square (90° — Perempat)', nature: 'Dinamis — dorongan aksi lewat tantangan', orbMax: 8 },
    { deg: 120, name: 'Trine (120°)', nature: 'Sangat selaras — alur bakat & ketenangan alami', orbMax: 8 },
    { deg: 180, name: 'Oposisi (180° — Purnama)', nature: 'Polaritas — kesadaran objektif & keseimbangan dua kutub', orbMax: 10 },
  ];
  for (const a of major) {
    const orb = Math.abs(sep - a.deg);
    if (orb <= a.orbMax) {
      return { name: a.name, nature: a.nature, separationDeg: Number(sep.toFixed(1)), orbDeg: Number(orb.toFixed(1)), isMajor: true };
    }
  }
  return {
    name: `Elongasi ${sep.toFixed(1)}° (Non-Aspek Mayor)`,
    nature: 'Fase transisi siklus Matahari–Bulan',
    separationDeg: Number(sep.toFixed(1)),
    orbDeg: null,
    isMajor: false,
  };
}

/**
 * Main entry point for the Isolated Astronomy & Separate Modern Astrology Plugin.
 */
export function runAstronomyOverlay({ isoDate, timeStr = '12:00', city = INDONESIA_CITIES[0] }) {
  const lat = city.lat ?? -7.7956;
  const lon = city.lon ?? 110.3695;
  const tz = city.tz ?? 7;

  const jd = toJulianDate(isoDate, timeStr, tz);
  const ayanamsa = computeLahiriAyanamsa(jd);
  const sun = computeSolarPosition(jd);
  const moon = computeLunarPosition(jd);

  const sunTropIdx = Math.floor(sun.tropicalLon / 30) % 12;
  const sunTropicalSign = TWELVE_SIGNS[sunTropIdx];
  const sunTropicalMeta = TROPICAL_META[sunTropIdx];
  const sunTropicalDecan = Math.floor((sun.tropicalLon % 30) / 10) + 1;

  const sunSiderealLon = norm360(sun.tropicalLon - ayanamsa);
  const sunSiderealSign = TWELVE_SIGNS[Math.floor(sunSiderealLon / 30) % 12];
  const sunSiderealDecan = Math.floor((sunSiderealLon % 30) / 10) + 1;
  const sunNakshatra = computeNakshatra(sunSiderealLon);
  const sunIau13 = longitudeToIau13(sun.tropicalLon, jd);

  const moonTropIdx = Math.floor(moon.tropicalLon / 30) % 12;
  const moonTropicalSign = TWELVE_SIGNS[moonTropIdx];
  const moonTropicalMeta = TROPICAL_META[moonTropIdx];
  const moonSiderealLon = norm360(moon.tropicalLon - ayanamsa);
  const moonSiderealSign = TWELVE_SIGNS[Math.floor(moonSiderealLon / 30) % 12];
  const moonNakshatra = computeNakshatra(moonSiderealLon);
  const moonIau13 = longitudeToIau13(moon.tropicalLon, jd);

  const solunarAspect = computeSolunarAspect(sun.tropicalLon, moon.tropicalLon);
  const eclipse = detectEclipseForDate(isoDate, tz);

  const localSolar = computeLocalSolarDay(isoDate, lat, lon, tz);
  const solarMangsa = getSolarPranataMangsa(isoDate);

  const astroBadge = createBadge(
    'ASTRONOMY',
    'Kajian Terpisah: Astronomi IAU 1930, Sidereal Jyotisha (27 Nakshatra) & Tropis Barat',
    {
      rationale:
        'Disiplin langit modern dipisahkan tegas dari 3 Kitab Nusantara. Membandingkan 3 kerangka berbeda: Tropis Barat (siklus musim Ekuinoks), Sidereal Lahiri (bintang tetap + 27 Nakshatra), dan Astronomi Ekliptika IAU (13 rasi fisik inkl. Ophiuchus).',
    }
  );

  const shifted = sunTropicalSign.latin !== sunIau13.name.split(' ')[0];

  return createEngineResult({
    kitabId: 'astronomy-real-sky',
    moduleId: 'tyson-precession-overlay',
    title: 'Bidang Kajian Terpisah — Astronomi IAU & Astrologi Modern (Tropis vs Sidereal)',
    summary: `Tropis: ${sunTropicalSign.latin} (${sunTropicalMeta.modality.split(' ')[0]}) | Sidereal: ${sunSiderealSign.latin} (Nakshatra Bulan: ${moonNakshatra.name}) | Langit Nyata IAU: ${sunIau13.name}`,
    badges: [astroBadge],
    auditTrail: [
      createStep('Julian Date (UT)', `${isoDate} ${timeStr} UTC+${tz}`, jd.toFixed(4), astroBadge),
      createStep('Lahiri Ayanamsa (Presesi)', '23.853° + 50.291"/thn × (Y − 2000)', `${ayanamsa.toFixed(3)}°`, astroBadge),
      createStep('1. Sistem Tropis Barat (Musim)', `${sunTropicalSign.latin} Dekan ${sunTropicalDecan} (${sunTropicalMeta.element}, ${sunTropicalMeta.modality})`, `Aspek Solunar: ${solunarAspect.name}`, astroBadge),
      createStep('2. Sistem Sidereal & 27 Nakshatra', `Matahari ${sunSiderealSign.latin} (${sunNakshatra.name} Pada ${sunNakshatra.pada})`, `Bulan ${moonSiderealSign.latin} — Nakshatra ${moonNakshatra.name} Pada ${moonNakshatra.pada} (Manzil ${moonNakshatra.manzil})`, astroBadge),
      createStep('3. Astronomi Ekliptika IAU 1930', 'Batas fisik 13 rasi nyata', `Matahari: ${sunIau13.name} (${sunIau13.approxDates}) | Bulan: ${moonIau13.name} (${moon.illuminationPct}%)`, astroBadge),
    ],
    data: {
      jd,
      ayanamsaDeg: Number(ayanamsa.toFixed(3)),
      precessionCycleYears: 25772,
      precessionShiftDetected: shifted,
      isOphiuchusSun: Boolean(sunIau13.isOphiuchus),
      sun: {
        tropicalLon: Number(sun.tropicalLon.toFixed(2)),
        tropicalSign: sunTropicalSign,
        tropicalMeta: sunTropicalMeta,
        tropicalDecan: sunTropicalDecan,
        siderealLon: Number(sunSiderealLon.toFixed(2)),
        siderealSign: sunSiderealSign,
        siderealDecan: sunSiderealDecan,
        nakshatra: sunNakshatra,
        iau13: sunIau13,
      },
      moon: {
        tropicalLon: Number(moon.tropicalLon.toFixed(2)),
        tropicalSign: moonTropicalSign,
        tropicalMeta: moonTropicalMeta,
        siderealLon: Number(moonSiderealLon.toFixed(2)),
        siderealSign: moonSiderealSign,
        nakshatra: moonNakshatra,
        iau13: moonIau13,
        illuminationPct: moon.illuminationPct,
        isWaxing: moon.isWaxing,
        phaseLabel: moon.phaseLabel,
        latitudeDeg: moon.latitudeDeg,
      },
      eclipse,
      solunarAspect,
      localSolar,
      solarMangsa,
      city,
      kitabImpactMatrix: [
        {
          kitab: 'Kitab A — Bintang Dua Belas',
          immune: 'Penentuan Buruj Diri ((Nama + Ibu) mod* 12) 100% KEBAL terhadap presesi tanggal zodiak.',
          affected: `Bulan Koptik (Julian, geser +13 hr) & Transit Bulan Cincin/Azimat (Saat ini Bulan di Tropis ${moonTropicalSign.arab} vs Langit Nyata IAU ${moonIau13.name}).`,
        },
        {
          kitab: 'Kitab B — Tajul Muluk',
          immune: 'Hisab Jummal, Ketika Lima, Fal 4-bit, Naga & Jekian bersifat simbolik-kalender.',
          affected: `Sa'ah 12 Siang & 12 Malam bergantung Terbit (${localSolar.sunrise}) & Terbenam (${localSolar.sunset}) lokal di ${city.name} (durasi 1 jam siang = ${localSolar.daySlotMin} mnt, bukan 60 mnt!).`,
        },
        {
          kitab: 'Kitab C — Betaljemur Adammakna',
          immune: '12 Perbintangan (No. 117) kebal presesi tanggal karena berbasis Neptu Weton 7–18; Weton 35 hr & Wuku 210 hr kontinu.',
          affected: `Pranata Mangsa No. 307 (350 hr) meleset 15,24 hr/thn vs Solar Mangsa nyata (${solarMangsa.name}, pecak bayangan tengah hari riil di ${city.name} ≈ ${localSolar.approxPecakNoon} telapak kaki). Gerhana tgl 15 (No. 237) secara sains hanya mungkin gerhana bulan.`,
        },
      ],
    },
  });
}
