// ISOLATED ENGINE: Kitab Ke-4 — Manāzil al-Qamar (28 Rumah Bulan) — Abū Rayḥān al-Bīrūnī (1000–1029 M)
// Verbatim Tables: Al-Āthār al-Bāqiyah (1000 M) Bab XXI hlm. 343–353 (Sachau 1879) & Kitāb al-Tafhīm (1029 M) §164–166 (BL MS Or. 8349)
// Pure self-contained Lunar Orbital Mechanics (Jean Meeus Ch. 47 truncated series, ~0.08° precision)
// Strict Zero Cross-Contamination: NEVER imports Bintang 12, Tajul Muluk, Betaljemur, Astronomy, or any other plugin!

import { createBadge, createStep, createEngineResult } from '../../core/provenance.js';
import { PLUGIN_META, MANAZIL_28, AL_SUFI_HR_REF } from './data.js';

export { PLUGIN_META, MANAZIL_28, AL_SUFI_HR_REF };

const DEG2RAD = Math.PI / 180;
const SPAN_DEG = 360 / 28; // 12° 51′ 25.7″ — exact match to Al-Bīrūnī Table p. 351!

function norm360(deg) {
  return ((deg % 360) + 360) % 360;
}

function dateToJulianDay(isoDate = '2026-01-01', timeStr = '12:00', tzHours = 7) {
  const [y, m, d] = String(isoDate || '2026-01-01').split('-').map(Number);
  const [hh, mm] = String(timeStr || '12:00').split(':').map(Number);
  const utHour = (hh || 12) + (mm || 0) / 60 - (Number(tzHours) || 7);
  let Y = y || 2026;
  let M = m || 1;
  const D = (d || 1) + utHour / 24;
  if (M <= 2) {
    Y -= 1;
    M += 12;
  }
  const A = Math.floor(Y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + D + B - 1524.5;
}

/**
 * Self-contained Jean Meeus Ch. 47 Lunar Ecliptic Longitude + Sun Longitude + Lahiri Ayanamsa (~0.08° precision).
 */
export function computeLunarPosition(isoDate, timeStr = '12:00', tzHours = 7) {
  const jd = dateToJulianDay(isoDate, timeStr, tzHours);
  const T = (jd - 2451545.0) / 36525.0; // Julian centuries from J2000.0

  // Sun mean longitude & anomaly (Meeus Ch. 25)
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const Ms = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Cs =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Ms * DEG2RAD) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Ms * DEG2RAD) +
    0.000289 * Math.sin(3 * Ms * DEG2RAD);
  const sunTropicalLon = norm360(L0 + Cs);

  // Moon mean arguments (Meeus Ch. 47)
  const Lp = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const F = norm360(93.2720950 + 483202.0175233 * T - 0.0036539 * T * T);

  // Principal periodic longitude terms (degrees)
  const dL =
    6.288774 * Math.sin(Mp * DEG2RAD) +
    1.274027 * Math.sin((2 * D - Mp) * DEG2RAD) +
    0.658314 * Math.sin(2 * D * DEG2RAD) +
    0.213618 * Math.sin(2 * Mp * DEG2RAD) -
    0.185116 * Math.sin(M * DEG2RAD) -
    0.114332 * Math.sin(2 * F * DEG2RAD) +
    0.058793 * Math.sin((2 * D - 2 * Mp) * DEG2RAD) +
    0.057066 * Math.sin((2 * D - M - Mp) * DEG2RAD) +
    0.053322 * Math.sin((2 * D + Mp) * DEG2RAD) +
    0.045758 * Math.sin((2 * D - M) * DEG2RAD) -
    0.040923 * Math.sin((M - Mp) * DEG2RAD) -
    0.034720 * Math.sin(D * DEG2RAD);

  const moonTropicalLon = norm360(Lp + dL);

  // Lahiri / Chitrapaksha Ayanamsa anchored at Spica = 180° (Al-Simak #14 / Al-Ghafr #15 exact boundary!)
  const ayanamsaDeg = 23.853056 + (50.290966 / 3600) * (T * 100);
  const moonSiderealLon = norm360(moonTropicalLon - ayanamsaDeg);

  // Lunar Phase & Illumination
  const phaseAngle = norm360(moonTropicalLon - sunTropicalLon);
  const illuminationPct = Math.round(((1 - Math.cos(phaseAngle * DEG2RAD)) / 2) * 100);

  let phaseId = 'Hilal Muda (Tumbuh)';
  let phaseEn = 'Waxing Crescent';
  if (phaseAngle < 12 || phaseAngle >= 348) { phaseId = 'Bulan Baru (Ijtimak / Muḥāq)'; phaseEn = 'New Moon (Conjunction)'; }
  else if (phaseAngle < 78) { phaseId = 'Hilal Muda (Tumbuh)'; phaseEn = 'Waxing Crescent'; }
  else if (phaseAngle < 102) { phaseId = 'Perbani Awal (Kuarter I)'; phaseEn = 'First Quarter'; }
  else if (phaseAngle < 168) { phaseId = 'Cembung Menuju Purnama'; phaseEn = 'Waxing Gibbous'; }
  else if (phaseAngle < 192) { phaseId = 'Bulan Purnama (Badr)'; phaseEn = 'Full Moon (Badr)'; }
  else if (phaseAngle < 258) { phaseId = 'Cembung Menyusut'; phaseEn = 'Waning Gibbous'; }
  else if (phaseAngle < 282) { phaseId = 'Perbani Akhir (Kuarter III)'; phaseEn = 'Last Quarter'; }
  else { phaseId = 'Sabit Tua (Akhir Bulan)'; phaseEn = 'Waning Crescent'; }

  return {
    jd,
    moonTropicalLon: Number(moonTropicalLon.toFixed(2)),
    moonSiderealLon: Number(moonSiderealLon.toFixed(2)),
    sunTropicalLon: Number(sunTropicalLon.toFixed(2)),
    ayanamsaDeg: Number(ayanamsaDeg.toFixed(2)),
    phaseAngle: Number(phaseAngle.toFixed(1)),
    illuminationPct,
    phaseId,
    phaseEn,
  };
}

export function lookupManzilahByLon(lonDeg) {
  const norm = norm360(lonDeg);
  const idx = Math.min(27, Math.floor(norm / SPAN_DEG));
  const m = MANAZIL_28[idx];
  const degreeInMansion = Number((norm - idx * SPAN_DEG).toFixed(2));
  const progressPct = Math.min(100, Math.round((degreeInMansion / SPAN_DEG) * 100));
  return {
    ...m,
    startDeg: Number((idx * SPAN_DEG).toFixed(2)),
    endDeg: Number(((idx + 1) * SPAN_DEG).toFixed(2)),
    degreeInMansion,
    progressPct,
  };
}

function formatTableLuckLabels(tableLuck) {
  if (tableLuck === 'Lucky') {
    return {
      id: 'Sa‘d / Baik (Tabel Al-Bīrūnī hlm. 351: Lucky)',
      en: 'Sa‘d / Lucky (Al-Bīrūnī Table p. 351)',
    };
  }
  if (tableLuck === 'Middling') {
    return {
      id: 'Mutawassiṭ / Sedang (Tabel Al-Bīrūnī hlm. 351: Middling)',
      en: 'Middling / Moderate (Al-Bīrūnī Table p. 351)',
    };
  }
  if (tableLuck === 'Mixed') {
    return {
      id: 'Mumtazij / Campuran (Tabel Al-Bīrūnī hlm. 351: Mixed)',
      en: 'Mixed / Balanced (Al-Bīrūnī Table p. 351)',
    };
  }
  return {
    id: 'Naḥs / Waspada Klasik (Tabel Al-Bīrūnī hlm. 351: Unlucky)',
    en: 'Unlucky / Classical Caution (Al-Bīrūnī Table p. 351)',
  };
}

/**
 * Main Kitab Ke-4 Calculation: 28 Manāzil al-Qamar — Abū Rayḥān al-Bīrūnī (1000–1029 M)
 */
export function runManazilAlQamarSuite({ isoDate = '0571-04-20', timeStr = '12:00', tzHours = 7 } = {}) {
  const pos = computeLunarPosition(isoDate, timeStr, tzHours);
  const sidereal = lookupManzilahByLon(pos.moonSiderealLon);
  const tropical = lookupManzilahByLon(pos.moonTropicalLon);
  const shifted = sidereal.num !== tropical.num;
  const luckLabels = formatTableLuckLabels(sidereal.tableLuck);
  // Al-Bīrūnī Kitāb al-Tafhīm §166 (p. 86): Raqīb / Naẓīr is the exact opposite 14th station setting as this one rises!
  const raqib = MANAZIL_28[(sidereal.num - 1 + 14) % 28];
  const sufiRef = AL_SUFI_HR_REF[sidereal.num] || null;

  const badges = [
    createBadge('VERBATIM', PLUGIN_META.citation, { kitabId: PLUGIN_META.id }),
    createBadge('ASTRONOMY', `Jean Meeus Ch. 47 (Bujur Bulan Riil Sidereal ${pos.moonSiderealLon}°, Ayanamsa ${pos.ayanamsaDeg}°)`, {
      kitabId: PLUGIN_META.id,
    }),
  ];

  return createEngineResult({
    kitabId: PLUGIN_META.id,
    moduleId: 'manazil-28',
    title: 'Manāzil al-Qamar (28 Rumah Bulan — Al-Bīrūnī 1000–1029 M)',
    summary: `Manzilah #${sidereal.num} ${sidereal.name} (${sidereal.ar}) — ${sidereal.star} ✦ ${luckLabels.id}`,
    badges,
    auditTrail: [
      createStep('Bujur Bulan Tropis (Meeus Ch.47)', `Tanggal ${isoDate} (${timeStr} UTC+${tzHours})`, `${pos.moonTropicalLon}° → #${tropical.num} ${tropical.name}`, badges[1]),
      createStep('Koreksi Presesi Bintang Tetap (Spica = 180°)', `${pos.moonTropicalLon}° − ${pos.ayanamsaDeg}°`, `${pos.moonSiderealLon}° → #${sidereal.num} ${sidereal.name} (${sidereal.startDms}–${sidereal.endDeg}°)`, badges[1]),
      createStep('Tabel Induk Al-Bīrūnī (hlm. 351–352)', `Manzilah #${sidereal.num} (${sidereal.starCount} bintang • ${sidereal.seasonId})`, `${luckLabels.id} • Cuaca: ${sidereal.weatherId} • Nau’: ${sidereal.nauDaysMost}/${sidereal.nauDaysDinawari} hari`, badges[0]),
    ],
    data: {
      isoDate,
      pos,
      sidereal,
      tropical,
      raqib,
      sufiRef,
      shifted,
      ratingLabelId: luckLabels.id,
      ratingLabelEn: luckLabels.en,
      climatologyNoteId: PLUGIN_META.climatologyNoteId,
      climatologyNoteEn: PLUGIN_META.climatologyNoteEn,
    },
  });
}

/**
 * Couple Lunar Mansion Resonance (Strictly Isolated inside Kitab Ke-4!)
 */
export function evaluateManazilCouple(isoDate1, isoDate2) {
  const r1 = runManazilAlQamarSuite({ isoDate: isoDate1 });
  const r2 = runManazilAlQamarSuite({ isoDate: isoDate2 });
  const diffRaw = Math.abs(r1.data.pos.moonSiderealLon - r2.data.pos.moonSiderealLon);
  const sepDeg = Number(Math.min(diffRaw, 360 - diffRaw).toFixed(1));

  let aspectId = 'Harmoni Berdampingan';
  let aspectEn = 'Companion Rhythm';
  let level = 'good';
  let noteId = 'Jarak rumah Bulan keduanya menunjukkan ritme batin yang saling melengkapi dalam musyawarah.';
  let noteEn = 'The angular spacing between both lunar mansions reflects a complementary rhythm built on dialogue.';

  if (sepDeg <= 15) {
    aspectId = 'Iqtirān (Semanāzil / Serumpun Bintang)';
    aspectEn = 'Conjunction (Shared Lunar Station)';
    level = 'good';
    noteId = 'Bulan lahir keduanya berdekatan pada gugus bintang yang sama — mudah saling mengerti perasaan tanpa banyak kata.';
    noteEn = 'Both birth moons rest near the same star station—often sharing intuitive understanding and warmth.';
  } else if (Math.abs(sepDeg - 120) <= 16) {
    aspectId = 'Tathlīth / Trine 120° (Aspek Selaras Falak Klasik)';
    aspectEn = 'Trine 120° (Classical Falak Harmony)';
    level = 'good';
    noteId = 'Sudut segitiga 120° dalam ilmu Falak klasik dikenal sebagai aspek paling lapang dan saling menguatkan.';
    noteEn = 'The 120° trine is honored in classical Falak as the most flowing and mutually supportive aspect.';
  } else if (Math.abs(sepDeg - 60) <= 14) {
    aspectId = 'Tasdīs / Sextile 60° (Saling Menopang)';
    aspectEn = 'Sextile 60° (Cooperative Support)';
    level = 'good';
    noteId = 'Sudut 60° menandakan kerja sama yang hangat, komunikatif, dan mudah menemukan jalan tengah.';
    noteEn = 'A 60° sextile symbolizes warm cooperation, easy communication, and shared problem-solving.';
  } else if (Math.abs(sepDeg - 90) <= 14) {
    aspectId = 'Tarbī‘ / Kuadrat 90° (Dinamis & Mengasah Kedewasaan)';
    aspectEn = 'Square 90° (Dynamic Growth)';
    level = 'neutral';
    noteId = 'Sudut siku 90° memberi dinamika karakter berbeda yang justru saling mengasah kedewasaan jika dijaga dengan sabar.';
    noteEn = 'A 90° square pairs distinct temperaments that sharpen mutual maturity through patience and respect.';
  } else if (sepDeg >= 165) {
    aspectId = 'Muqābalah / Seberang 180° (Cermin Saling Melengkapi)';
    aspectEn = 'Opposition 180° (Full-Moon Mirror)';
    level = 'neutral';
    noteId = 'Posisi berhadapan 180° bagai dua sisi purnama: saling melengkapi kelebihan dan kekurangan bila menjaga keseimbangan ego.';
    noteEn = 'Facing across 180° like a full moon mirror: contrasting strengths that balance each other with mutual care.';
  }

  return {
    r1: r1.data,
    r2: r2.data,
    sepDeg,
    aspectId,
    aspectEn,
    level,
    noteId,
    noteEn,
  };
}

/**
 * Bespoke 28-Sector Celestial Astrolabe Wheel SVG for Al-Bīrūnī's 28 Manāzil al-Qamar!
 */
export function renderManazilWheelSvg(manazilData, { lang = 'id', size = 276 } = {}) {
  const cx = 150;
  const cy = 150;
  const rOut = 132;
  const rMid = 102;
  const rIn = 62;
  const activeNum = manazilData.sidereal.num;
  const tropNum = manazilData.tropical.num;

  const ratingColor = {
    saad: { fill: 'rgba(16, 185, 129, 0.22)', active: '#10b981', stroke: 'rgba(16, 185, 129, 0.55)' },
    mumtazij: { fill: 'rgba(56, 189, 248, 0.18)', active: '#38bdf8', stroke: 'rgba(56, 189, 248, 0.5)' },
    nahs: { fill: 'rgba(245, 158, 11, 0.2)', active: '#f59e0b', stroke: 'rgba(245, 158, 11, 0.52)' },
  };

  const sectors = MANAZIL_28.map((m, idx) => {
    const a1 = ((idx * SPAN_DEG - 90) * Math.PI) / 180;
    const a2 = (((idx + 1) * SPAN_DEG - 90) * Math.PI) / 180;
    const mid = (a1 + a2) / 2;
    const x1 = cx + rOut * Math.cos(a1), y1 = cy + rOut * Math.sin(a1);
    const x2 = cx + rOut * Math.cos(a2), y2 = cy + rOut * Math.sin(a2);
    const xi1 = cx + rMid * Math.cos(a1), yi1 = cy + rMid * Math.sin(a1);
    const xi2 = cx + rMid * Math.cos(a2), yi2 = cy + rMid * Math.sin(a2);
    const tx = cx + 117 * Math.cos(mid), ty = cy + 117 * Math.sin(mid);
    const hx = cx + 84 * Math.cos(mid), hy = cy + 84 * Math.sin(mid);

    const isAct = m.num === activeNum;
    const isTrop = m.num === tropNum && tropNum !== activeNum;
    const rc = ratingColor[m.rating] || ratingColor.mumtazij;
    const fill = isAct ? rc.active : isTrop ? 'rgba(168, 85, 247, 0.35)' : rc.fill;
    const stroke = isAct ? '#fef08a' : isTrop ? '#c084fc' : 'rgba(148, 163, 184, 0.35)';

    return `
      <path d="M ${xi1.toFixed(1)} ${yi1.toFixed(1)} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOut} ${rOut} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${xi2.toFixed(1)} ${yi2.toFixed(1)} A ${rMid} ${rMid} 0 0 0 ${xi1.toFixed(1)} ${yi1.toFixed(1)} Z"
        fill="${fill}" stroke="${stroke}" stroke-width="${isAct ? 2.1 : 0.85}">
        <title>#${m.num} ${m.name} (${m.ar}) — ${m.star} [${m.tableLuck}]</title>
      </path>
      <text x="${tx.toFixed(1)}" y="${(ty + 3).toFixed(1)}" text-anchor="middle" fill="${isAct ? '#0f172a' : 'currentColor'}" font-size="${isAct ? '9.2' : '7.6'}" font-weight="${isAct ? '800' : '600'}" opacity="${isAct ? '1' : '0.82'}">${m.num}</text>
      <text x="${hx.toFixed(1)}" y="${(hy + 3.2).toFixed(1)}" text-anchor="middle" class="${isAct ? 'mz-letter-active' : 'mz-letter-idle'}" font-size="${isAct ? '9.6' : '8.6'}" font-weight="700">${m.hijaiyah}</text>
    `;
  }).join('');

  // Moon position needle (Sidereal) — with gentle slow blinking beacon halo!
  const moonRad = ((manazilData.pos.moonSiderealLon - 90) * Math.PI) / 180;
  const mx = cx + (rOut + 9) * Math.cos(moonRad);
  const my = cy + (rOut + 9) * Math.sin(moonRad);

  const labelCenter = lang === 'en' ? `STATION #${activeNum}` : `MANZILAH #${activeNum}`;

  return `<svg viewBox="0 0 300 300" width="${size}" height="${size}" class="manazil-wheel-svg" role="img" aria-label="Cakram 28 Manāzil al-Qamar Al-Bīrūnī — ${manazilData.sidereal.name}">
    <defs>
      <radialGradient id="mzCoreGrad" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#1e3a8a"/>
        <stop offset="100%" stop-color="#091022"/>
      </radialGradient>
    </defs>
    <circle cx="${cx}" cy="${cy}" r="${rOut + 12}" fill="none" stroke="rgba(245, 158, 11, 0.34)" stroke-width="1" stroke-dasharray="3 4"/>
    ${sectors}
    <circle cx="${cx}" cy="${cy}" r="${rIn}" fill="url(#mzCoreGrad)" stroke="#f59e0b" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="${rIn - 7}" fill="none" stroke="rgba(253, 224, 71, 0.45)" stroke-width="0.9" stroke-dasharray="2 3"/>
    <path d="M144 128 a11 11 0 1 0 12 15 a8.5 8.5 0 1 1 -12 -15 Z" fill="#fef08a"/>
    <text x="${cx}" y="${cy + 11}" text-anchor="middle" fill="#7dd3fc" font-size="8.2" font-weight="800" letter-spacing="0.06em">${labelCenter}</text>
    <text x="${cx}" y="${cy + 25}" text-anchor="middle" fill="#ffffff" font-size="10.6" font-weight="800" font-family="Cinzel, Georgia, serif">${manazilData.sidereal.name}</text>
    <text x="${cx}" y="${cy + 39}" text-anchor="middle" fill="#fde68a" font-size="11.5" font-family="Amiri, serif">${manazilData.sidereal.ar}</text>
    <g class="mz-moon-beacon-group">
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="10.5" fill="rgba(253, 224, 71, 0.32)" class="mz-moon-halo"/>
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="6" fill="#fef08a" stroke="#d97706" stroke-width="1.8" class="mz-moon-beacon"/>
    </g>
  </svg>`;
}
