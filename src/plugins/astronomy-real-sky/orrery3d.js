// INTERACTIVE 3D CELESTIAL ORRERY & WEEKLY COSMIC CHRONICLE (Lentera Sanad 3D Motion SOP!)
// Lives strictly inside `astronomy-real-sky` plugin — zero cross-kitab imports!
// Upgrades:
//   - Smart Radial Elbow Leader-Line Callout (`tarikan garis`) drawn LAST (ABOVE Sun/Earth/Moon) — NEVER covered by the Sun!
//   - Sleek Editorial Cinema Ribbon (clean 12px glass bar, zero bloated oval!)
//   - Rich 18-Event Historical & Recent Cosmic Catalog (240 SM .. 2026 M) + live optional `./assets/data/cosmic-events.json` feed!
//   - TRUE Weekly-Once Per Device Rarity (`localStorage` key `astra_weekly_cosmic_seen_<YYYY-Www>`):
//       • Automatically chooses THIS week's unique cosmic milestone from the 18-event archive
//       • Plays gently ONCE per calendar week per laptop (never spams; paused cleanly during Demo Presesi!)
//       • Manual subtle replay button `✦ Fenomena Pekan Ini` available anytime if user wants to re-watch!

import { runAstronomyOverlay, INDONESIA_CITIES } from './index.js';

const CONSTELLATIONS_13_RING = [
  { name: 'Aries', short: 'Ari', start: 28.69, end: 53.42, color: '#93c5fd', stars: [[0,0],[5,3],[11,1],[15,-4]] },
  { name: 'Taurus', short: 'Tau', start: 53.42, end: 90.14, color: '#93c5fd', stars: [[0,4],[6,1],[13,-2],[19,2],[12,-6]] },
  { name: 'Gemini', short: 'Gem', start: 90.14, end: 117.99, color: '#93c5fd', stars: [[0,5],[8,4],[2,-4],[10,-5],[15,0]] },
  { name: 'Cancer', short: 'Cnc', start: 117.99, end: 138.04, color: '#93c5fd', stars: [[0,3],[5,0],[11,3],[9,-5]] },
  { name: 'Leo', short: 'Leo', start: 138.04, end: 173.85, color: '#fde68a', stars: [[0,4],[5,7],[10,2],[18,1],[14,-4],[4,-3]] },
  { name: 'Virgo', short: 'Vir', start: 173.85, end: 217.81, color: '#93c5fd', stars: [[0,2],[7,5],[14,1],[21,-2],[12,-5]] },
  { name: 'Libra', short: 'Lib', start: 217.81, end: 241.05, color: '#93c5fd', stars: [[0,0],[8,6],[14,0],[8,-6]] },
  { name: 'Scorpius', short: 'Sco', start: 241.05, end: 247.64, color: '#fca5a5', stars: [[0,5],[4,1],[7,-3],[11,-5],[13,-2]] },
  { name: 'Ophiuchus (Rasi Ke-13!)', short: 'Oph #13', start: 247.64, end: 266.24, color: '#c084fc', isOphiuchus: true, stars: [[0,8],[6,3],[12,6],[10,-4],[4,-5],[0,8]] },
  { name: 'Sagittarius', short: 'Sgr', start: 266.24, end: 299.66, color: '#93c5fd', stars: [[0,4],[8,5],[14,0],[8,-5],[2,-3]] },
  { name: 'Capricornus', short: 'Cap', start: 299.66, end: 327.49, color: '#93c5fd', stars: [[0,3],[9,1],[16,4],[11,-4],[4,-2]] },
  { name: 'Aquarius', short: 'Aqr', start: 327.49, end: 351.65, color: '#93c5fd', stars: [[0,4],[6,0],[12,3],[18,-2],[11,-5]] },
  { name: 'Pisces', short: 'Psc', start: 351.65, end: 388.69, color: '#93c5fd', stars: [[0,4],[6,-2],[13,-5],[20,-1],[24,4]] },
];

const TROPICAL_NAMES = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo',
  'Libra', 'Scorpius', 'Sagittarius', 'Capricornus', 'Aquarius', 'Pisces',
];

const SOLAR_PLANETS = [
  {
    id: 'mercury', name: 'Merkurius', orbitR: 42, baseAngle: 0.7, speed: 0.0042, size: 3.6,
    blurColor: 'rgba(148, 163, 184, 0.34)', coreLight: '#cbd5e1', coreDark: '#475569',
    yTilt: 2.5, moons: [], fact: 'Terdekat Matahari • 0 Satelit',
  },
  {
    id: 'venus', name: 'Venus', orbitR: 62, baseAngle: 2.35, speed: 0.0026, size: 5.0,
    blurColor: 'rgba(253, 224, 160, 0.32)', coreLight: '#fef3c7', coreDark: '#b45309',
    yTilt: -3.2, moons: [], fact: 'Bintang Kejora • Rotasi Terbalik',
  },
  {
    id: 'mars', name: 'Mars', orbitR: 112, baseAngle: 4.0, speed: 0.0017, size: 4.8,
    blurColor: 'rgba(248, 113, 113, 0.34)', coreLight: '#fca5a5', coreDark: '#991b1b',
    yTilt: 3.8,
    moons: [
      { name: 'Phobos', r: 11, speed: 2.1, size: 1.5, color: '#e2e8f0' },
      { name: 'Deimos', r: 16.5, speed: 1.15, size: 1.2, color: '#cbd5e1' },
    ],
    fact: 'Planet Merah • 2 Satelit (Phobos & Deimos)',
  },
  {
    id: 'jupiter', name: 'Jupiter', orbitR: 138, baseAngle: 1.35, speed: 0.0009, size: 9.2,
    blurColor: 'rgba(217, 167, 112, 0.28)', coreLight: '#fed7aa', coreDark: '#9a3412',
    yTilt: -5.5, hasBands: true,
    moons: [
      { name: 'Io', r: 15, speed: 2.0, size: 1.5, color: '#fde047' },
      { name: 'Europa', r: 19, speed: 1.5, size: 1.4, color: '#bae6fd' },
      { name: 'Ganymede', r: 23, speed: 1.0, size: 1.8, color: '#cbd5e1' },
      { name: 'Callisto', r: 27, speed: 0.7, size: 1.6, color: '#94a3b8' },
    ],
    fact: 'Planet Terbesar • 95 Satelit (4 Galilea)',
  },
  {
    id: 'saturn', name: 'Saturnus', orbitR: 158, baseAngle: 5.15, speed: 0.00065, size: 7.8,
    blurColor: 'rgba(234, 208, 152, 0.28)', coreLight: '#fef08a', coreDark: '#a16207',
    hasRing: true, yTilt: 6.8,
    moons: [{ name: 'Titan', r: 22, speed: 0.9, size: 1.8, color: '#fdba74' }],
    fact: 'Cincin Es Megah • 146 Satelit (Titan)',
  },
  {
    id: 'uranus', name: 'Uranus', orbitR: 192, baseAngle: 3.1, speed: 0.00042, size: 5.8,
    blurColor: 'rgba(125, 211, 252, 0.24)', coreLight: '#a5f3fc', coreDark: '#0369a1',
    yTilt: -8.0, moons: [], fact: 'Raksasa Es Miring 98° • 28 Satelit',
  },
  {
    id: 'neptune', name: 'Neptunus', orbitR: 210, baseAngle: 0.2, speed: 0.00032, size: 5.5,
    blurColor: 'rgba(96, 165, 250, 0.24)', coreLight: '#93c5fd', coreDark: '#1e3a8a',
    yTilt: 7.4, moons: [{ name: 'Triton', r: 13, speed: -1.2, size: 1.4, color: '#e0f2fe' }],
    fact: 'Planet Terjauh • 16 Satelit (Triton)',
  },
  {
    id: 'pluto', name: 'Pluto', orbitR: 226, baseAngle: 4.7, speed: 0.00024, size: 3.4,
    blurColor: 'rgba(203, 213, 225, 0.25)', coreLight: '#e2e8f0', coreDark: '#64748b',
    yTilt: 16.5, isPluto: true,
    moons: [{ name: 'Charon', r: 9.5, speed: 1.3, size: 1.5, color: '#cbd5e1' }],
    fact: 'Planet Kerdil (IAU 24 Agt 2006)',
  },
];

// Curated 18-Event Chronicle of Recorded Cosmic & Historical Events (Rotates 1× per ISO Week per Device!)
// Designed to be extended cleanly via `./assets/data/cosmic-events.json` for latest real-world discoveries!
export const COSMIC_CHRONICLE_EVENTS = [
  { id: 'mars-perseverance', kind: 'mars-rocket', era: '2020 – 2026', title: 'Roket Misi Mars (Perseverance & Antarplanet)', sub: 'Peluncuran roket dari Bumi menyusuri orbit transfer menuju Planet Merah Mars', durationSec: 13 },
  { id: 'jwst-telescope-launch', kind: 'telescope-rocket', era: '1990 & 2021', title: 'Roket Pembawa Teleskop (Hubble & James Webb)', sub: 'Roket meluncur melepas teleskop cermin emas menuju orbit Bumi & titik L2', durationSec: 13 },
  { id: 'apollo-iss-astronaut', kind: 'astronaut', era: '1969 & ISS', title: 'Astronot & Misi Manusia di Antariksa', sub: 'Astronot EVA melayang di orbit Bumi–Bulan — bukti keluasan ilmu ciptaan Allah', durationSec: 13 },
  { id: 'chelyabinsk-2013', kind: 'meteor', mode: 'earthfall', era: '15 Feb 2013', title: 'Superbolide Chelyabinsk (2013)', sub: 'Meteor 20 meter menembus atmosfer Bumi di langit Rusia', headColor: '#fff7ed', tailColor: 'rgba(251, 146, 60, 0.96)', dustColor: 'rgba(239, 68, 68, 0.56)', durationSec: 11, sparks: true, size: 3.8 },
  { id: 'halley-1986', kind: 'meteor', mode: 'earth-flyby', era: '240 SM – 1986', title: 'Komet Halley (1P/Halley)', sub: 'Komet periodik 76 tahun — melintas dekat Bumi & kembali pada 2061', headColor: '#e0f2fe', tailColor: 'rgba(56, 189, 248, 0.94)', dustColor: 'rgba(253, 224, 71, 0.56)', durationSec: 13, dualTail: true, size: 4.1 },
  { id: 'tsuchinshan-2024', kind: 'meteor', mode: 'earth-flyby', era: 'Okt 2024', title: 'Komet Tsuchinshan-ATLAS (C/2023 A3)', sub: 'Komet terang abad ke-21 melintas dekat Bumi & langit Indonesia (2024)', headColor: '#fefce8', tailColor: 'rgba(253, 224, 71, 0.92)', dustColor: 'rgba(251, 146, 60, 0.52)', durationSec: 13, dualTail: true, size: 4.1 },
  { id: 'inshiqaq-617', kind: 'moon-split', era: '±617 M', title: 'Inshiqaq al-Qamar (Bulan Terbelah)', sub: 'Catatan sejarah mukjizat terbelahnya Bulan (QS. Al-Qamar: 1)', durationSec: 13 },
  { id: 'mars-moons', kind: 'planet-focus', targetId: 'mars', era: '1877 M', title: 'Satelit Mars: Phobos & Deimos', sub: 'Ditemukan Asaph Hall (1877) — 2 bulan alami mengorbit Mars', durationSec: 12 },
  { id: 'pluto-2006', kind: 'planet-focus', targetId: 'pluto', era: '24 Agt 2006', title: 'Klasifikasi IAU Pluto (2006)', sub: 'Pluto resmi beralih dari Planet ke-9 menjadi Planet Kerdil', durationSec: 12 },
  { id: 'sn-1054', kind: 'supernova', era: '4 Jul 1054', title: 'Supernova Kepiting (SN 1054)', sub: 'Bintang meledak terang di siang hari selama 23 hari — kini Nebula Kepiting', durationSec: 12 },
  { id: 'tunguska-1908', kind: 'meteor', mode: 'earthfall', era: '30 Jun 1908', title: 'Peristiwa Tunguska (1908)', sub: 'Ledakan meteoroid masuk ke atmosfer Bumi di Siberia (1908)', headColor: '#fef9c3', tailColor: 'rgba(245, 158, 11, 0.94)', dustColor: 'rgba(239, 68, 68, 0.50)', durationSec: 11, sparks: true, size: 3.7 },
  { id: 'leonids-1833', kind: 'meteor', mode: 'earthfall', era: '12 Nov 1833', title: 'Badai Meteor Leonids Agung (1833)', sub: 'Ribuan meteor memasuki atmosfer Bumi menyala di langit malam', headColor: '#eff6ff', tailColor: 'rgba(96, 165, 250, 0.94)', dustColor: 'rgba(191, 219, 254, 0.45)', durationSec: 11, sparks: true, size: 3.3 },
  { id: 'shoemaker-1994', kind: 'planet-focus', targetId: 'jupiter', era: 'Jul 1994', title: 'Komet Shoemaker-Levy 9 & Jupiter', sub: 'Tumbukan komet pertama di tata surya yang disaksikan langsung manusia', durationSec: 12 },
  { id: 'halebopp-1997', kind: 'meteor', mode: 'earth-flyby', era: '1997 M', title: 'Komet Agung Hale-Bopp (1997)', sub: 'Melintas dekat Bumi & terlihat mata telanjang selama 18 bulan', headColor: '#f5f3ff', tailColor: 'rgba(129, 140, 248, 0.92)', dustColor: 'rgba(254, 243, 199, 0.50)', durationSec: 13, dualTail: true, size: 4.0 },
  { id: 'iss-orbit', kind: 'satellite', era: '1998 – Kini', title: 'Stasiun Luar Angkasa ISS & JWST', sub: 'ISS mengorbit Bumi 16×/hari (408 km) & Teleskop James Webb di titik L2', durationSec: 12 },
  { id: 'aurora-solar', kind: 'aurora', era: 'Siklus 25 (2024–2026)', title: 'Badai Magnetik & Aurora Kutub', sub: 'Puncak Siklus Matahari 25 memicu aurora terang hingga lintang rendah', durationSec: 12 },
  { id: 'earth-flood', kind: 'earth-flood', era: 'Catatan Purba', title: 'Banjir Besar & Siklus Samudra Bumi', sub: 'Visualisasi gelombang badai air global melingkupi atmosfer Bumi', durationSec: 12 },
  { id: 'oumuamua-2017', kind: 'meteor', mode: 'earth-flyby', era: 'Okt 2017', title: 'Pengunjung Antarbintang 1I/\'Oumuamua', sub: 'Objek pertama dari luar Tata Surya melintas mendekati orbit Bumi & Matahari', headColor: '#fce7f3', tailColor: 'rgba(244, 114, 182, 0.88)', dustColor: 'rgba(192, 132, 252, 0.40)', durationSec: 11, size: 3.4 },
  { id: 'neowise-2020', kind: 'meteor', mode: 'earth-flyby', era: 'Jul 2020', title: 'Komet NEOWISE (C/2020 F3)', sub: 'Komet cemerlang melintas dekat Bumi dengan ekor ion & debu kembar', headColor: '#ecfeff', tailColor: 'rgba(34, 211, 238, 0.92)', dustColor: 'rgba(253, 224, 71, 0.50)', durationSec: 12, dualTail: true, size: 3.8 },
  { id: 'saturn-cassini', kind: 'planet-focus', targetId: 'saturn', era: '2004 – 2017', title: 'Misi Cassini-Huygens di Saturnus', sub: 'Mengungkap cincin es Saturnus dan danau metana di bulan Titan', durationSec: 12 },
  { id: 'perseids-annual', kind: 'meteor', mode: 'earthfall', era: 'Agustus', title: 'Hujan Meteor Perseids (Swift-Tuttle)', sub: 'Debu komet Swift-Tuttle masuk ke atmosfer Bumi setiap Agustus', headColor: '#ecfdf5', tailColor: 'rgba(52, 211, 153, 0.94)', dustColor: 'rgba(167, 243, 208, 0.45)', durationSec: 11, sparks: true, size: 3.2 },
];

function getIsoWeekKey(date = new Date()) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return { key: `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`, weekIndex: d.getUTCFullYear() * 53 + weekNo };
}

function normDeg(d) {
  return ((d % 360) + 360) % 360;
}

function easeOutCubic(t) {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

// Exact Lahiri-aligned precession drift since 285 CE (Titik 0° Lahiri = 23.853° at J2000.0)
// IMPORTANT: CONSTELLATIONS_13_RING is anchored in J2000.0 Ecliptic Longitude (where J2000 already includes +23.853° drift!).
// Therefore, the real Sun star-background longitude on the J2000 ring for any simulated year `simYear` is:
//   sunLonJ2000(simYear) = normDeg(tropLon - (simYear - 2000) * 50.290966 / 3600)
// Verification:
//   • Aug 24, 1998 (tropLon 151.0°): at 1998 M -> 151.03° = LEO (exact match with IAU 1930!); at 500 SM -> 185.9° = VIRGO!
//   • Dec 5, 2026 (tropLon 253.0°): at 2026 M -> 252.6° = OPHIUCHUS #13!; at 500 SM -> 287.9° = SAGITTARIUS!
const PRECESSION_DEG_PER_YEAR = 50.290966 / 3600; // ~0.0139697°/yr (25,772-year cycle)
const LAHIRI_AT_J2000 = 23.853056;

function precessionShiftForYear(year) {
  return normDeg(LAHIRI_AT_J2000 + (year - 2000) * PRECESSION_DEG_PER_YEAR);
}

function sunLonJ2000ForYear(tropLon, year) {
  return normDeg(tropLon - (year - 2000) * PRECESSION_DEG_PER_YEAR);
}

function findConstellationByJ2000Deg(deg) {
  const d = normDeg(deg);
  for (const c of CONSTELLATIONS_13_RING) {
    if (c.end > 360) {
      if (d >= c.start || d < c.end - 360) return c;
    } else if (d >= c.start && d < c.end) {
      return c;
    }
  }
  return CONSTELLATIONS_13_RING[0];
}

function getPlutoFactForYear(simYear) {
  if (simYear < 1930) return 'Belum ditemukan (baru 1930)';
  if (simYear < 2006) return 'Planet ke-9 (1930–2006)';
  return 'Planet Kerdil (IAU 24 Agt 2006)';
}

function project3D(x, y, z, yaw, pitch, cx, cy, fov, camZoom = 1, panX = 0, panY = 0) {
  const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const cosP = Math.cos(pitch), sinP = Math.sin(pitch);
  const y2 = y * cosP - z1 * sinP;
  const z2 = y * sinP + z1 * cosP;

  const camDist = 470;
  const depth = Math.max(80, camDist + z2);
  const scale = (fov / depth) * camZoom;
  return {
    sx: cx + (x1 - panX) * scale,
    sy: cy - (y2 - panY) * scale,
    scale,
    z: z2,
    rawX: x1,
    rawY: y2,
  };
}

// Preload genuine NASA LRO Moon texture once globally!
let nasaMoonImg = null;
let nasaMoonReady = false;
function ensureNasaMoonTexture() {
  if (nasaMoonImg) return;
  nasaMoonImg = new Image();
  nasaMoonImg.onload = () => { nasaMoonReady = true; };
  nasaMoonImg.src = './assets/textures/nasa-moon-512.jpg';
}

export function mountSky3DOrrery(containerEl, { isoDate = new Date().toISOString().slice(0, 10), city = INDONESIA_CITIES[0], compact = false } = {}) {
  if (!containerEl) return { setDate() {}, destroy() {} };
  ensureNasaMoonTexture();

  let activeIso = isoDate;
  let activeYear = Number(String(isoDate).slice(0, 4)) || new Date().getFullYear();
  let astro = runAstronomyOverlay({ isoDate: activeIso, timeStr: '12:00', city });

  const baseYear = activeYear;
  let simYear = activeYear;
  let yaw = 0.65;
  let pitch = 0.46;
  let autoSpin = true;
  let demoAnimating = false;
  let rafId = null;
  let destroyed = false;

  // Smooth Lentera Sanad camera zoom & focus target
  let camZoom = 1.0;
  let targetZoom = 1.0;
  let camPanX = 0;
  let camPanY = 0;
  let manualFocusId = null;
  let manualFocusGalaxy = null;
  let galaxyZoomEnv = 0;
  let hoveredPlanetId = null;
  let hoveredGalaxy = null;
  let hoveredPrecessionRing = false;
  let pointerPos = { x: -9999, y: -9999, active: false };

  // Distant Extragalactic Galaxies anchored STRICTLY at the far outer edges of deep space (AND CLICKABLE TO ZOOM!)
  const distantGalaxies = [
    {
      id: 'm31',
      name: 'Galaksi Andromeda (M31)',
      fact: '2,5 juta thn cahaya ✦ Spiral raksasa jauh di luar Bima Sakti',
      zoomSub: '±1 triliun bintang ✦ Tetangga besar Bima Sakti dengan satelit M32 & M110 (klik lagi untuk keluar)',
      edgeX: 0.09, edgeY: 0.18, phase: 0.2, rx: 25, ry: 8.5, tilt: -0.42,
      core: '#fef3c7', arm: 'rgba(147, 197, 253, 0.48)', armBright: '#93c5fd',
      companions: [{ dx: -0.62, dy: -0.34, r: 9, lbl: 'M110' }, { dx: 0.48, dy: 0.36, r: 6.5, lbl: 'M32' }],
    },
    {
      id: 'm51',
      name: 'Galaksi Pusaran (M51)',
      fact: '23 juta thn cahaya ✦ Galaksi spiral klasik (Whirlpool) di tepi jagat',
      zoomSub: 'Lengan spiral simetris bertautan dengan galaksi pendamping NGC 5195 (klik lagi untuk keluar)',
      edgeX: 0.91, edgeY: 0.20, phase: 2.3, rx: 20, ry: 10, tilt: 0.48,
      core: '#f3e8ff', arm: 'rgba(192, 132, 252, 0.46)', armBright: '#d8b4fe',
      companions: [{ dx: 0.86, dy: -0.22, r: 10, lbl: 'NGC 5195' }],
    },
    {
      id: 'lmc',
      name: 'Awan Magellan Besar (LMC)',
      fact: '163.000 thn cahaya ✦ Galaksi satelit jauh di tepi langit selatan',
      zoomSub: 'Rumah Nebula Tarantula — pabrik bintang paling aktif di Gugus Lokal (klik lagi untuk keluar)',
      edgeX: 0.89, edgeY: 0.80, phase: 4.4, rx: 22, ry: 11, tilt: -0.24,
      core: '#e0f2fe', arm: 'rgba(56, 189, 248, 0.44)', armBright: '#7dd3fc',
      companions: [{ dx: 0.34, dy: -0.18, r: 11, lbl: 'Nebula Tarantula', pink: true }],
    },
  ];

  const bgStars = Array.from({ length: 160 }, (_, i) => {
    const a = ((i * 137.508) % 360) * (Math.PI / 180);
    const phi = Math.acos(1 - 2 * ((i + 0.5) / 160));
    const r = 248 + (i % 55);
    return {
      x: r * Math.sin(phi) * Math.cos(a),
      y: r * Math.cos(phi),
      z: r * Math.sin(phi) * Math.sin(a),
      size: 0.65 + (i % 3) * 0.42,
      twinkle: i * 0.6,
    };
  });

  // Real Main Asteroid Belt (between Mars r=112 and Jupiter r=138) + Milky Way Star-Cloud (Al-Majarrah, Al-Bīrūnī §167!)
  const asteroidBelt = Array.from({ length: 92 }, (_, i) => ({
    angle: (i / 92) * Math.PI * 2 + (i % 7) * 0.08,
    radius: 120 + (i % 13) * 1.15,
    y: ((i % 9) - 4) * 1.15,
    speed: 0.0011 + (i % 5) * 0.00012,
    size: 0.8 + (i % 3) * 0.45,
  }));
  const milkyWayBand = Array.from({ length: 64 }, (_, i) => {
    const ang = (i / 64) * Math.PI * 2;
    const tilt = 0.92;
    const r = 258;
    const spread = ((i % 7) - 3) * 4.5;
    return {
      x: r * Math.cos(ang),
      y: r * Math.sin(ang) * Math.sin(tilt) + spread,
      z: r * Math.sin(ang) * Math.cos(tilt),
      rPx: 14 + (i % 4) * 6,
    };
  });

  // =========================================================================
  // WEEKLY-ONCE PER DEVICE RARE COSMIC CHRONICLE (Rotates every ISO Week!)
  // =========================================================================
  let eventCatalog = [...COSMIC_CHRONICLE_EVENTS];
  const weekMeta = getIsoWeekKey(new Date());
  const weeklyStorageKey = `astra_weekly_cosmic_seen_${weekMeta.key}`;
  const getWeeklyEventSpec = () => eventCatalog[weekMeta.weekIndex % eventCatalog.length];

  // Optional live feed refresh (if `assets/data/cosmic-events.json` adds newer discoveries!)
  fetch('./assets/data/cosmic-events.json')
    .then((r) => (r.ok ? r.json() : null))
    .then((json) => {
      if (Array.isArray(json?.events) && json.events.length) {
        eventCatalog = [...json.events, ...COSMIC_CHRONICLE_EVENTS];
      }
    })
    .catch(() => {});

  let alreadySeenThisWeek = false;
  try {
    alreadySeenThisWeek = Boolean(localStorage.getItem(weeklyStorageKey));
  } catch {
    alreadySeenThisWeek = false;
  }

  let activeEvent = null;
  // If user has NOT yet seen this week's rare event on this laptop, play ONCE after calm 4.5s delay!
  let weeklyAutoDelaySec = alreadySeenThisWeek ? -1 : 4.5;
  let lastBannerText = '';

  let weeklyReplayOffset = 0;
  function buildActiveEvent(spec, earth3D) {
    let startOffset = null, exitOffset = null;
    if (spec.kind === 'meteor') {
      // Anchor comet/meteor path RELATIVE TO EARTH so it genuinely approaches/enters Earth from any camera tilt/pan!
      const eAng = Math.atan2(earth3D.z, earth3D.x);
      const approachAng = eAng + 0.58;
      startOffset = {
        x: Math.cos(approachAng) * 165,
        y: 68,
        z: Math.sin(approachAng) * 165,
      };
      const exitAng = eAng - 1.05;
      exitOffset = {
        x: Math.cos(exitAng) * 185,
        y: -52,
        z: Math.sin(exitAng) * 185,
      };
    }
    return { spec, elapsed: 0, startOffset, exitOffset };
  }

  function evalMeteorPos3D(ev, earth3D, tClamped) {
    const t = Math.max(0, Math.min(1, tClamped));
    const s = { x: earth3D.x + ev.startOffset.x, y: earth3D.y + ev.startOffset.y, z: earth3D.z + ev.startOffset.z };
    if (ev.spec.mode === 'earthfall') {
      // Smooth curved atmospheric entry straight INTO Earth's center!
      const ctrl = {
        x: (s.x + earth3D.x) * 0.5 + 18,
        y: (s.y + earth3D.y) * 0.5 + 24,
        z: (s.z + earth3D.z) * 0.5 - 12,
      };
      const u = 1 - t;
      return {
        x: u * u * s.x + 2 * u * t * ctrl.x + t * t * earth3D.x,
        y: u * u * s.y + 2 * u * t * ctrl.y + t * t * earth3D.y,
        z: u * u * s.z + 2 * u * t * ctrl.z + t * t * earth3D.z,
      };
    }
    // Earth-flyby comet (Halley, Tsuchinshan-ATLAS, Hale-Bopp, NEOWISE):
    // Swoops tightly right past Earth's orbit at closest approach (t=0.52), then slingshots back outward!
    const peri = { x: earth3D.x * 0.90, y: earth3D.y + 7, z: earth3D.z * 0.90 };
    const e = { x: earth3D.x + ev.exitOffset.x, y: earth3D.y + ev.exitOffset.y, z: earth3D.z + ev.exitOffset.z };
    const ctrl = {
      x: 2 * peri.x - 0.5 * (s.x + e.x),
      y: 2 * peri.y - 0.5 * (s.y + e.y),
      z: 2 * peri.z - 0.5 * (s.z + e.z),
    };
    const u = 1 - t;
    return {
      x: u * u * s.x + 2 * u * t * ctrl.x + t * t * e.x,
      y: u * u * s.y + 2 * u * t * ctrl.y + t * t * e.y,
      z: u * u * s.z + 2 * u * t * ctrl.z + t * t * e.z,
    };
  }

  containerEl.innerHTML = `
    <div class="orrery-shell ${compact ? 'orrery-compact' : ''}">
      <div class="orrery-topbar">
        <div class="orrery-title-group">
          ${
            compact
              ? '<span class="muted" style="font-size:0.75rem">Arahkan kursor ke planet untuk memperjelas namanya; klik planet (mis. Mars/Pluto) untuk zoom dekat.</span>'
              : '<span class="orrery-live-badge"><span class="live-dot"></span> PETA LANGIT 3D LIVE</span><strong class="orrery-heading">Matahari, Bumi, Bulan (NASA LRO) &amp; 13 Rasi Ekliptika</strong>'
          }
        </div>
        <div class="orrery-btns">
          <button type="button" class="btn btn-outline-sky orrery-btn-reset hidden" title="Kembali ke tampilan penuh 13 rasi">✕ Reset Zoom</button>
          <button type="button" class="btn btn-ghost orrery-btn-weekly" title="Putar ulang fenomena sejarah langka pekan ini (${weekMeta.key})">✦ Fenomena Pekan Ini</button>
          <button type="button" class="btn btn-outline-sky orrery-btn-demo" title="Lihat animasi pergeseran rasi dari 500 SM ke zaman sekarang">▶ Demo Presesi</button>
          <button type="button" class="btn btn-ghost orrery-btn-spin" title="Jeda atau lanjutkan putaran kamera">Jeda Putar</button>
        </div>
      </div>

      <div class="orrery-stage">
        <canvas class="orrery-canvas" aria-label="Visualisasi 3D Interaktif Matahari, Bumi, Bulan, Planet, dan 13 Rasi Bintang"></canvas>
        <!-- Sleek Editorial Cinema Bar (Clean rectangular frosted bar, ZERO bloated oval!) -->
        <div class="orrery-rare-ribbon hidden" aria-live="polite">
          <span class="orrery-rare-era"></span>
          <div class="orrery-rare-copy">
            <strong class="orrery-rare-title"></strong>
            <span class="orrery-rare-sub"></span>
          </div>
        </div>
        <div class="orrery-drag-hint">Geser untuk putar ✦ Arahkan kursor ke garis emas kutub Bumi, planet, atau galaksi jauh ✦ Klik planet atau galaksi untuk zoom</div>
      </div>

      <div class="orrery-telemetry-strip" aria-label="Data Telemetri Langit 3D">
        <div class="orrery-tel-item"><span>Tahun Simulasi</span><strong class="orrery-year-val font-mono"></strong></div>
        <div class="orrery-tel-item"><span>Geseran Presesi</span><strong class="orrery-drift-val font-mono"></strong></div>
        <div class="orrery-tel-item"><span>Zodiak Kalender</span><strong class="orrery-trop-val"></strong></div>
        <div class="orrery-tel-item"><span>Rasi Asli (IAU)</span><strong class="orrery-iau-val"></strong></div>
        <div class="orrery-tel-item"><span>Fase Bulan Riil</span><strong class="orrery-moon-val"></strong></div>
      </div>

      <div class="orrery-controls">
        <label class="orrery-slider-label">
          <span>Geser Tahun Presesi (500 SM — 14.000 M):</span>
          <span class="orrery-slider-year font-mono"></span>
        </label>
        <input type="range" class="orrery-year-slider" min="-500" max="14000" step="25" value="${simYear}" />
        <div class="orrery-presets">
          <button type="button" class="orrery-chip" data-year="-500">500 SM (Babilonia)</button>
          <button type="button" class="orrery-chip" data-year="285">285 M (Titik 0°)</button>
          <button type="button" class="orrery-chip" data-year="2006">2006 M (Pluto IAU)</button>
          <button type="button" class="orrery-chip" data-year="${baseYear}">Tahun Pilihan (${baseYear})</button>
          <button type="button" class="orrery-chip" data-year="13000">13.000 M</button>
        </div>
      </div>
    </div>
  `;

  const canvas = containerEl.querySelector('.orrery-canvas');
  const ctx = canvas.getContext('2d');
  const slider = containerEl.querySelector('.orrery-year-slider');
  const btnDemo = containerEl.querySelector('.orrery-btn-demo');
  const btnSpin = containerEl.querySelector('.orrery-btn-spin');
  const btnReset = containerEl.querySelector('.orrery-btn-reset');
  const btnWeekly = containerEl.querySelector('.orrery-btn-weekly');
  const rareRibbon = containerEl.querySelector('.orrery-rare-ribbon');
  const rareEraEl = containerEl.querySelector('.orrery-rare-era');
  const rareTitleEl = containerEl.querySelector('.orrery-rare-title');
  const rareSubEl = containerEl.querySelector('.orrery-rare-sub');
  const elYearVal = containerEl.querySelector('.orrery-year-val');
  const elSliderYear = containerEl.querySelector('.orrery-slider-year');
  const elDriftVal = containerEl.querySelector('.orrery-drift-val');
  const elTropVal = containerEl.querySelector('.orrery-trop-val');
  const elIauVal = containerEl.querySelector('.orrery-iau-val');
  const elMoonVal = containerEl.querySelector('.orrery-moon-val');

  let latestEarth3D = { x: 86, y: 0, z: 0 };

  function formatYear(y) {
    const yr = Math.round(y);
    return yr < 0 ? `${Math.abs(yr)} SM` : `${yr} M`;
  }

  function setCinemaRibbon(era, title, sub = '') {
    const key = `${era}|${title}|${sub}`;
    if (key === lastBannerText || !rareRibbon) return;
    lastBannerText = key;
    if (!title) {
      rareRibbon.classList.add('hidden');
    } else {
      rareEraEl.textContent = era || 'KRONIK LANGIT';
      rareTitleEl.textContent = title;
      rareSubEl.textContent = sub;
      rareRibbon.classList.remove('hidden');
    }
  }

  function updateHud() {
    const d = astro.data;
    const tropLon = d.sun.tropicalLon;
    const driftDeg = precessionShiftForYear(simYear);
    const realLonJ2000 = sunLonJ2000ForYear(tropLon, simYear);
    const realConst = findConstellationByJ2000Deg(realLonJ2000);
    const tropSign = TROPICAL_NAMES[Math.floor(normDeg(tropLon) / 30) % 12];

    if (elYearVal) elYearVal.textContent = formatYear(simYear);
    if (elSliderYear) elSliderYear.textContent = formatYear(simYear);
    if (elDriftVal) elDriftVal.textContent = `Δ ${driftDeg.toFixed(1)}°`;
    if (elTropVal) elTropVal.textContent = `${tropSign} (${tropLon.toFixed(0)}°)`;
    if (elIauVal) {
      elIauVal.textContent = realConst.name;
      elIauVal.style.color = realConst.isOphiuchus ? '#d8b4fe' : '#38bdf8';
    }
    if (elMoonVal) elMoonVal.textContent = `${d.moon.phaseLabel.split(' ')[0]} ${d.moon.phaseLabel.split(' ')[1] || ''} (${d.moon.illuminationPct}%)`;
  }

  let dragging = false;
  let movedDist = 0;
  let lastX = 0, lastY = 0;

  function updatePointerCanvas(e) {
    const rect = canvas.getBoundingClientRect();
    pointerPos = { x: e.clientX - rect.left, y: e.clientY - rect.top, active: true };
  }

  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture?.(e.pointerId);
    dragging = true;
    movedDist = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    updatePointerCanvas(e);
  });

  canvas.addEventListener('pointermove', (e) => {
    updatePointerCanvas(e);
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    movedDist += Math.hypot(dx, dy);
    lastX = e.clientX;
    lastY = e.clientY;
    yaw += dx * 0.0065;
    pitch = Math.max(-1.12, Math.min(1.22, pitch + dy * 0.0065));
  });

  canvas.addEventListener('pointerup', () => {
    if (dragging && movedDist < 6) {
      if (hoveredGalaxy) {
        if (manualFocusGalaxy?.id === hoveredGalaxy.id) {
          manualFocusGalaxy = null;
          btnReset?.classList.add('hidden');
        } else {
          manualFocusGalaxy = hoveredGalaxy;
          manualFocusId = null;
          activeEvent = null;
          btnReset?.classList.remove('hidden');
        }
      } else if (hoveredPlanetId) {
        manualFocusGalaxy = null;
        if (manualFocusId === hoveredPlanetId) {
          manualFocusId = null;
          btnReset?.classList.add('hidden');
        } else {
          manualFocusId = hoveredPlanetId;
          activeEvent = null;
          btnReset?.classList.remove('hidden');
        }
      } else if (manualFocusId || manualFocusGalaxy) {
        manualFocusId = null;
        manualFocusGalaxy = null;
        btnReset?.classList.add('hidden');
      }
    }
    dragging = false;
  });

  canvas.addEventListener('pointerleave', () => {
    dragging = false;
    pointerPos.active = false;
    hoveredPlanetId = null;
    hoveredGalaxy = null;
  });

  btnReset?.addEventListener('click', () => {
    manualFocusId = null;
    manualFocusGalaxy = null;
    btnReset.classList.add('hidden');
  });

  btnWeekly?.addEventListener('click', () => {
    demoAnimating = false;
    btnDemo.textContent = '▶ Demo Presesi';
    manualFocusId = null;
    manualFocusGalaxy = null;
    btnReset?.classList.add('hidden');
    const chosen = eventCatalog[(weekMeta.weekIndex + weeklyReplayOffset) % eventCatalog.length];
    weeklyReplayOffset += 1;
    activeEvent = buildActiveEvent(chosen, latestEarth3D);
    try { localStorage.setItem(weeklyStorageKey, '1'); } catch {}
    weeklyAutoDelaySec = -1;
  });

  slider.addEventListener('input', () => {
    demoAnimating = false;
    btnDemo.textContent = '▶ Demo Presesi';
    simYear = Number(slider.value);
    updateHud();
  });

  btnSpin.addEventListener('click', () => {
    autoSpin = !autoSpin;
    btnSpin.textContent = autoSpin ? 'Jeda Putar' : 'Lanjut Putar';
  });

  btnDemo.addEventListener('click', () => {
    demoAnimating = !demoAnimating;
    if (demoAnimating) {
      // Disable rare events during Demo Presesi so demo stays clean & focused!
      activeEvent = null;
      manualFocusId = null;
      btnReset?.classList.add('hidden');
      simYear = -500;
      slider.value = String(simYear);
      btnDemo.textContent = '⏹ Hentikan Demo';
    } else {
      btnDemo.textContent = '▶ Demo Presesi';
    }
  });

  containerEl.querySelectorAll('.orrery-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      demoAnimating = false;
      btnDemo.textContent = '▶ Demo Presesi';
      simYear = Number(btn.dataset.year);
      slider.value = String(simYear);
      updateHud();
    });
  });

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(280, Math.round(rect.width));
    const h = compact ? 315 : 385;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    }
    return { w, h, dpr };
  }

  let tick = 0;
  let lastFrameMs = performance.now();

  function renderFrame(nowMs = performance.now()) {
    if (destroyed) return;
    const dt = Math.min(0.05, Math.max(0.008, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;

    const slowMo = (manualFocusId || activeEvent) ? 0.36 : 1.0;
    tick += dt * slowMo;

    if (autoSpin && !dragging && !manualFocusId) {
      yaw += dt * (activeEvent ? 0.04 : 0.11);
    }
    if (demoAnimating) {
      simYear += dt * 1100;
      if (simYear >= baseYear) {
        simYear = baseYear;
        demoAnimating = false;
        btnDemo.textContent = '▶ Demo Presesi';
      }
      slider.value = String(Math.round(simYear));
      updateHud();
    }

    const { w, h, dpr } = resizeCanvas();
    const cx = w * 0.5;
    const cy = h * 0.53;
    const fov = Math.min(w, h) * 1.18;

    const d = astro.data;
    const tropLon = d.sun.tropicalLon;
    const driftDeg = precessionShiftForYear(simYear);
    // Exact J2000 star-background longitude of the Sun & Moon for simYear (NO double subtraction!)
    const realSunLon = sunLonJ2000ForYear(tropLon, simYear);
    // Reference position of the same tropical date back in the zero-precession era (~285 CE) on the J2000 star ring:
    const ancientAnchorLon = normDeg(realSunLon + driftDeg);
    const moonLonJ2000 = sunLonJ2000ForYear(d.moon.tropicalLon, simYear);
    const ringR = 172;
    const earthOrbitR = 86;

    const earthAngle = (normDeg(realSunLon + 180) * Math.PI) / 180;
    const earth3D = { x: earthOrbitR * Math.cos(earthAngle), y: 0, z: earthOrbitR * Math.sin(earthAngle) };
    latestEarth3D = earth3D;

    const moonOrbitR = 25;
    const moonAngle = (moonLonJ2000 * Math.PI) / 180;
    const moon3D = {
      x: earth3D.x + moonOrbitR * Math.cos(moonAngle),
      y: 4.5 * Math.sin(moonAngle * 2),
      z: earth3D.z + moonOrbitR * Math.sin(moonAngle),
    };

    const planetPositions = SOLAR_PLANETS.map((pl) => {
      const a = pl.baseAngle + tick * pl.speed * 18;
      return {
        pl,
        x: pl.orbitR * Math.cos(a),
        y: pl.yTilt * Math.sin(a * 1.25),
        z: pl.orbitR * Math.sin(a),
      };
    });

    // Weekly-Once Per Laptop Rare Trigger (suppressed during Demo Presesi or Manual Focus!)
    if (!activeEvent && !demoAnimating && !manualFocusId && weeklyAutoDelaySec > 0) {
      weeklyAutoDelaySec -= dt;
      if (weeklyAutoDelaySec <= 0) {
        weeklyAutoDelaySec = -1;
        activeEvent = buildActiveEvent(getWeeklyEventSpec(), earth3D);
        try { localStorage.setItem(weeklyStorageKey, '1'); } catch {}
      }
    } else if (activeEvent) {
      activeEvent.elapsed += dt;
      if (activeEvent.elapsed >= activeEvent.spec.durationSec) {
        activeEvent = null;
      }
    }

    // Smooth Lentera-Sanad Eased Camera Focus & Zoom
    let focusWorld = null;
    targetZoom = 1.0;

    if (manualFocusId) {
      if (manualFocusId === 'earth') { focusWorld = earth3D; targetZoom = 2.35; }
      else if (manualFocusId === 'moon') { focusWorld = moon3D; targetZoom = 2.8; }
      else {
        const hit = planetPositions.find((p) => p.pl.id === manualFocusId);
        if (hit) { focusWorld = hit; targetZoom = hit.pl.id === 'mars' || hit.pl.id === 'pluto' ? 2.55 : 2.15; }
      }
    } else if (activeEvent && !dragging) {
      const sp = activeEvent.spec;
      const frac = activeEvent.elapsed / sp.durationSec;
      const env = frac < 0.16 ? easeOutCubic(frac / 0.16) : frac > 0.84 ? easeOutCubic((1 - frac) / 0.16) : 1;
      if (sp.kind === 'planet-focus') {
        const hit = planetPositions.find((p) => p.pl.id === sp.targetId);
        if (hit) { focusWorld = hit; targetZoom = 1 + 1.35 * env; }
      } else if (sp.kind === 'moon-split') {
        focusWorld = moon3D; targetZoom = 1 + 1.65 * env;
      } else if (sp.kind === 'earth-flood' || sp.kind === 'aurora' || sp.kind === 'satellite' || sp.kind === 'telescope-rocket' || sp.kind === 'astronaut') {
        focusWorld = sp.kind === 'astronaut'
          ? { x: earth3D.x * 0.72 + moon3D.x * 0.28, y: earth3D.y + 5, z: earth3D.z * 0.72 + moon3D.z * 0.28 }
          : earth3D;
        targetZoom = 1 + (sp.kind === 'astronaut' ? 1.45 : 1.18) * env;
      } else if (sp.kind === 'mars-rocket') {
        const marsHit = planetPositions.find((p) => p.pl.id === 'mars');
        if (marsHit) {
          const tFly = Math.min(1, frac * 1.12);
          focusWorld = {
            x: earth3D.x + (marsHit.x - earth3D.x) * tFly,
            y: earth3D.y + (marsHit.y - earth3D.y) * tFly + 14 * Math.sin(tFly * Math.PI),
            z: earth3D.z + (marsHit.z - earth3D.z) * tFly,
          };
          targetZoom = 1 + 0.85 * env;
        }
      } else if (sp.kind === 'meteor' && activeEvent.startOffset) {
        const t = Math.min(1, frac * 1.05);
        const curPos = evalMeteorPos3D(activeEvent, earth3D, t);
        // Keep Earth & the approaching comet/meteor framed smoothly together!
        focusWorld = {
          x: curPos.x * 0.45 + earth3D.x * 0.55,
          y: curPos.y * 0.45 + earth3D.y * 0.55,
          z: curPos.z * 0.45 + earth3D.z * 0.55,
        };
        targetZoom = 1 + 0.56 * env;
      }
    }

    let desiredPanX = 0, desiredPanY = 0;
    if (focusWorld) {
      const raw = project3D(focusWorld.x, focusWorld.y, focusWorld.z, yaw, pitch, cx, cy, fov, 1, 0, 0);
      desiredPanX = raw.rawX * 0.82;
      desiredPanY = raw.rawY * 0.82;
    }

    const lerpSpeed = Math.min(1, dt * 2.8);
    camZoom += (targetZoom - camZoom) * lerpSpeed;
    camPanX += (desiredPanX - camPanX) * lerpSpeed;
    camPanY += (desiredPanY - camPanY) * lerpSpeed;

    ctx.save();
    ctx.scale(dpr, dpr);

    // Deep space radial background
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
    bgGrad.addColorStop(0, '#0d1a3a');
    bgGrad.addColorStop(0.55, '#070e22');
    bgGrad.addColorStop(1, '#040814');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 1. Soft Milky Way Band (Al-Majarrah) + Background 3D Starfield + Main Asteroid Belt (Mars–Jupiter) + Voyager 1
    for (const mw of milkyWayBand) {
      const pmw = project3D(mw.x, mw.y, mw.z, yaw, pitch, cx, cy, fov, 1 + (camZoom - 1) * 0.25, camPanX * 0.25, camPanY * 0.25);
      const mg = ctx.createRadialGradient(pmw.sx, pmw.sy, 1, pmw.sx, pmw.sy, mw.rPx * pmw.scale);
      mg.addColorStop(0, 'rgba(129, 140, 248, 0.055)');
      mg.addColorStop(1, 'rgba(129, 140, 248, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(pmw.sx, pmw.sy, mw.rPx * pmw.scale, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const s of bgStars) {
      const p = project3D(s.x, s.y, s.z, yaw, pitch, cx, cy, fov, 1 + (camZoom - 1) * 0.3, camPanX * 0.3, camPanY * 0.3);
      const alpha = 0.22 + 0.48 * (0.5 + 0.5 * Math.sin(tick * 1.6 + s.twinkle));
      ctx.fillStyle = `rgba(226, 232, 240, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, Math.max(0.55, s.size * p.scale * 0.8), 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant Extragalactic Galaxies anchored STRICTLY at far outer viewport corners (NEVER crossing Solar System!)
    hoveredGalaxy = null;
    for (const gx of distantGalaxies) {
      // Gentle subtle parallax drift clamped strictly inside outer corner margin!
      const px = Math.max(26, Math.min(w - 26, gx.edgeX * w + Math.sin(yaw * 0.35 + gx.phase) * 14));
      const py = Math.max(36, Math.min(h - 46, gx.edgeY * h + Math.cos(pitch * 0.4 + gx.phase) * 10));
      const grx = gx.rx;
      const gry = gx.ry;
      // Gently breathe visibility so distant galaxies sometimes appear clearly and sometimes fade softly afar!
      const breath = 0.32 + 0.58 * (0.5 + 0.5 * Math.sin(tick * 0.35 + gx.phase));
      const distG = pointerPos.active ? Math.hypot(px - pointerPos.x, py - pointerPos.y) : 9999;
      const isGHot = distG < grx + 14;
      if (isGHot) hoveredGalaxy = { ...gx, sx: px, sy: py, grx };

      ctx.save();
      ctx.globalAlpha = isGHot ? 0.96 : breath;
      ctx.translate(px, py);
      ctx.rotate(gx.tilt + tick * 0.012);
      const halo = ctx.createRadialGradient(0, 0, 1, 0, 0, grx * 1.15);
      halo.addColorStop(0, isGHot ? '#ffffff' : gx.core);
      halo.addColorStop(0.28, gx.arm);
      halo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.scale(1, gry / grx);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, grx * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isGHot ? 'rgba(254, 240, 138, 0.82)' : gx.arm;
      ctx.lineWidth = isGHot ? 1.4 : 0.9;
      for (let arm = 0; arm < 2; arm++) {
        ctx.beginPath();
        for (let k = 0; k <= 14; k++) {
          const ang = arm * Math.PI + k * 0.38;
          const rr = (k / 14) * grx * 0.95;
          const ax = Math.cos(ang) * rr;
          const ay = Math.sin(ang) * rr;
          if (k === 0) ctx.moveTo(ax, ay);
          else ctx.lineTo(ax, ay);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Main Asteroid Belt between Mars & Jupiter
    for (const ast of asteroidBelt) {
      const a = ast.angle + tick * ast.speed * 14;
      const pa = project3D(ast.radius * Math.cos(a), ast.y, ast.radius * Math.sin(a), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      ctx.fillStyle = pa.z < 0 ? 'rgba(203, 213, 225, 0.34)' : 'rgba(148, 163, 184, 0.16)';
      ctx.beginPath();
      ctx.arc(pa.sx, pa.sy, Math.max(0.65, ast.size * pa.scale * 0.65), 0, Math.PI * 2);
      ctx.fill();
    }

    // Voyager 1 Interstellar Probe beacon beyond outer planets
    const pVoy = project3D(-220, 48, 128, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
    const voyAlpha = 0.35 + 0.5 * (0.5 + 0.5 * Math.sin(tick * 2.4));
    ctx.fillStyle = `rgba(56, 189, 248, ${voyAlpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(pVoy.sx, pVoy.sy, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = '600 7.5px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
    ctx.textAlign = 'left';
    ctx.fillText('Voyager 1', pVoy.sx + 5, pVoy.sy + 2.5);

    // Optional Rare Supernova SN 1054 Star Burst in Taurus!
    if (activeEvent?.spec?.kind === 'supernova') {
      const snFrac = activeEvent.elapsed / activeEvent.spec.durationSec;
      const snGlow = Math.sin(Math.min(1, snFrac) * Math.PI);
      const snRad = (74 * Math.PI) / 180;
      const pSn = project3D(ringR * Math.cos(snRad), 10, ringR * Math.sin(snRad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      const sg = ctx.createRadialGradient(pSn.sx, pSn.sy, 2, pSn.sx, pSn.sy, 32 * snGlow + 6);
      sg.addColorStop(0, `rgba(255,255,255,${snGlow.toFixed(2)})`);
      sg.addColorStop(0.4, `rgba(56,189,248,${(snGlow * 0.75).toFixed(2)})`);
      sg.addColorStop(1, 'rgba(192,132,252,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(pSn.sx, pSn.sy, 32 * snGlow + 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Ecliptic Ring & Earth Orbit
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let deg = 0; deg <= 360; deg += 4) {
      const rad = (deg * Math.PI) / 180;
      const p = project3D(ringR * Math.cos(rad), 0, ringR * Math.sin(rad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      if (deg === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let deg = 0; deg <= 360; deg += 6) {
      const rad = (deg * Math.PI) / 180;
      const p = project3D(earthOrbitR * Math.cos(rad), 0, earthOrbitR * Math.sin(rad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      if (deg === 0) ctx.moveTo(p.sx, p.sy);
      else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // 3. 13 IAU Constellations (Anchored strictly in J2000 Ecliptic Longitude!)
    const activeConst = findConstellationByJ2000Deg(realSunLon);
    for (const c of CONSTELLATIONS_13_RING) {
      const midDeg = normDeg((c.start + c.end) / 2);
      const rad = (midDeg * Math.PI) / 180;
      const pos = project3D(ringR * Math.cos(rad), 12 * Math.sin(rad * 2), ringR * Math.sin(rad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      const isActive = c.name === activeConst.name;
      const alpha = pos.z < 0 ? 0.94 : 0.4;

      ctx.strokeStyle = isActive
        ? (c.isOphiuchus ? 'rgba(216, 180, 254, 0.95)' : 'rgba(250, 204, 21, 0.95)')
        : (c.isOphiuchus ? `rgba(192, 132, 252, ${alpha * 0.78})` : `rgba(148, 163, 184, ${alpha * 0.48})`);
      ctx.lineWidth = isActive ? 1.85 : 1;
      ctx.beginPath();
      c.stars.forEach(([ox, oy], idx) => {
        const sRad = ((midDeg + (ox - 10) * 0.7) * Math.PI) / 180;
        const sp = project3D(ringR * Math.cos(sRad), oy * 1.4, ringR * Math.sin(sRad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
        if (idx === 0) ctx.moveTo(sp.sx, sp.sy);
        else ctx.lineTo(sp.sx, sp.sy);
      });
      ctx.stroke();

      for (const [ox, oy] of c.stars) {
        const sRad = ((midDeg + (ox - 10) * 0.7) * Math.PI) / 180;
        const sp = project3D(ringR * Math.cos(sRad), oy * 1.4, ringR * Math.sin(sRad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
        ctx.fillStyle = isActive ? '#fef08a' : (c.isOphiuchus ? '#e9d5ff' : '#f1f5f9');
        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy, isActive ? 2.4 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.font = isActive ? '700 11px "Plus Jakarta Sans", sans-serif' : '600 9.5px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = isActive
        ? (c.isOphiuchus ? '#e9d5ff' : '#fde047')
        : (c.isOphiuchus ? `rgba(216, 180, 254, ${alpha})` : `rgba(203, 213, 225, ${alpha})`);
      ctx.fillText(c.short, pos.sx, pos.sy - 13);
    }

    // 4. Solar System Planets + Pluto (Collect Focused Callouts to Draw LAST above Sun!)
    let bestHoverId = null;
    let bestHoverDist = 28;
    const projPlanets = planetPositions.map((item) => {
      const pp = project3D(item.x, item.y, item.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      if (pointerPos.active) {
        const dist = Math.hypot(pp.sx - pointerPos.x, pp.sy - pointerPos.y);
        if (dist < bestHoverDist) {
          bestHoverDist = dist;
          bestHoverId = item.pl.id;
        }
      }
      return { ...item, pp };
    });

    const pSun = project3D(0, 0, 0, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
    const pEarth = project3D(earth3D.x, earth3D.y, earth3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
    const pMoon = project3D(moon3D.x, moon3D.y, moon3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);

    if (pointerPos.active) {
      if (Math.hypot(pEarth.sx - pointerPos.x, pEarth.sy - pointerPos.y) < 22) bestHoverId = 'earth';
      if (Math.hypot(pMoon.sx - pointerPos.x, pMoon.sy - pointerPos.y) < 16) bestHoverId = 'moon';
    }
    hoveredPlanetId = bestHoverId;
    canvas.style.cursor = (hoveredPlanetId || hoveredGalaxy || manualFocusGalaxy) ? 'pointer' : (dragging ? 'grabbing' : 'grab');

    const deferredCallouts = [];

    for (const item of projPlanets) {
      const { pl, pp } = item;
      const isFocused =
        hoveredPlanetId === pl.id ||
        manualFocusId === pl.id ||
        (activeEvent?.spec?.kind === 'planet-focus' && activeEvent.spec.targetId === pl.id);
      const pr = Math.max(3.2, pl.size * pp.scale * (isFocused ? 1.25 : 1.05));

      ctx.save();
      if (!isFocused) {
        const bGrad = ctx.createRadialGradient(pp.sx, pp.sy, pr * 0.15, pp.sx, pp.sy, pr * 2.3);
        bGrad.addColorStop(0, pl.blurColor);
        bGrad.addColorStop(0.55, pl.blurColor.replace(/0\.\d+\)/, '0.13)'));
        bGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = bGrad;
        ctx.beginPath();
        ctx.arc(pp.sx, pp.sy, pr * 2.3, 0, Math.PI * 2);
        ctx.fill();
        if (pl.hasRing) {
          ctx.strokeStyle = 'rgba(234, 208, 152, 0.16)';
          ctx.lineWidth = Math.max(1.2, 2.2 * pp.scale);
          ctx.beginPath();
          ctx.ellipse(pp.sx, pp.sy, pr * 2.35, pr * 0.72, -0.35, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        if (pl.hasRing) {
          ctx.strokeStyle = 'rgba(253, 230, 138, 0.78)';
          ctx.lineWidth = Math.max(2, 3.2 * pp.scale);
          ctx.beginPath();
          ctx.ellipse(pp.sx, pp.sy, pr * 2.35, pr * 0.72, -0.32, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = 'rgba(180, 140, 80, 0.45)';
          ctx.lineWidth = Math.max(1, 1.5 * pp.scale);
          ctx.beginPath();
          ctx.ellipse(pp.sx, pp.sy, pr * 1.85, pr * 0.56, -0.32, 0, Math.PI * 2);
          ctx.stroke();
        }

        const pg = ctx.createRadialGradient(pp.sx - pr * 0.3, pp.sy - pr * 0.3, 1, pp.sx, pp.sy, pr);
        pg.addColorStop(0, pl.coreLight);
        pg.addColorStop(1, pl.coreDark);
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(pp.sx, pp.sy, pr, 0, Math.PI * 2);
        ctx.fill();

        if (pl.hasBands) {
          ctx.strokeStyle = 'rgba(154, 52, 18, 0.42)';
          ctx.lineWidth = Math.max(1.2, pr * 0.18);
          ctx.beginPath();
          ctx.moveTo(pp.sx - pr * 0.85, pp.sy - pr * 0.25);
          ctx.lineTo(pp.sx + pr * 0.85, pp.sy - pr * 0.25);
          ctx.moveTo(pp.sx - pr * 0.8, pp.sy + pr * 0.28);
          ctx.lineTo(pp.sx + pr * 0.8, pp.sy + pr * 0.28);
          ctx.stroke();
          ctx.fillStyle = 'rgba(220, 38, 38, 0.75)';
          ctx.beginPath();
          ctx.ellipse(pp.sx + pr * 0.25, pp.sy + pr * 0.28, pr * 0.24, pr * 0.14, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        for (const m of pl.moons) {
          const ma = tick * m.speed * 1.8;
          const mr = m.r * pp.scale * 1.25;
          const mx = pp.sx + mr * Math.cos(ma);
          const my = pp.sy + mr * 0.48 * Math.sin(ma);
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.ellipse(pp.sx, pp.sy, mr, mr * 0.48, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = m.color;
          ctx.beginPath();
          ctx.arc(mx, my, Math.max(1.8, m.size * pp.scale), 0, Math.PI * 2);
          ctx.fill();
          if (camZoom > 1.45) {
            ctx.font = '600 8px "Plus Jakarta Sans", sans-serif';
            ctx.fillStyle = '#e2e8f0';
            ctx.textAlign = 'center';
            ctx.fillText(m.name, mx, my - 5);
          }
        }

        ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(pp.sx, pp.sy, pr + 4, 0, Math.PI * 2);
        ctx.stroke();

        // Defer callout leader-line drawing until AFTER Sun/Earth/Moon so Sun NEVER covers text!
        deferredCallouts.push({
          sx: pp.sx,
          sy: pp.sy,
          pr,
          title: pl.name,
          sub: pl.isPluto ? getPlutoFactForYear(simYear) : pl.fact,
        });
      }
      ctx.restore();
    }

    // 5. Line-of-Sight Beam & Precession Arc (from Ancient Tropical Star Anchor -> Actual IAU Star Position!)
    const sunAngle = (realSunLon * Math.PI) / 180;
    const target3D = { x: ringR * Math.cos(sunAngle), y: 0, z: ringR * Math.sin(sunAngle) };
    const anchorAngle = (ancientAnchorLon * Math.PI) / 180;
    const tropTarget3D = { x: ringR * Math.cos(anchorAngle), y: 0, z: ringR * Math.sin(anchorAngle) };
    const pTarget = project3D(target3D.x, target3D.y, target3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
    const pTrop = project3D(tropTarget3D.x, tropTarget3D.y, tropTarget3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);

    if (driftDeg > 1.5 && driftDeg < 358.5) {
      ctx.strokeStyle = 'rgba(244, 114, 182, 0.85)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const arcSpan = driftDeg <= 180 ? driftDeg : -(360 - driftDeg);
      const steps = Math.max(8, Math.min(48, Math.round(Math.abs(arcSpan) / 2)));
      for (let i = 0; i <= steps; i++) {
        const aDeg = normDeg(ancientAnchorLon - (arcSpan * i) / steps);
        const rad = (aDeg * Math.PI) / 180;
        const pt = project3D((ringR - 4) * Math.cos(rad), 0, (ringR - 4) * Math.sin(rad), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
        if (i === 0) ctx.moveTo(pt.sx, pt.sy);
        else ctx.lineTo(pt.sx, pt.sy);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(244, 114, 182, 0.35)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(pSun.sx, pSun.sy);
      ctx.lineTo(pTrop.sx, pTrop.sy);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const beamGrad = ctx.createLinearGradient(pEarth.sx, pEarth.sy, pTarget.sx, pTarget.sy);
    beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.58)');
    beamGrad.addColorStop(0.5, 'rgba(250, 204, 21, 0.92)');
    beamGrad.addColorStop(1, activeConst.isOphiuchus ? 'rgba(192, 132, 252, 0.94)' : 'rgba(56, 189, 248, 0.94)');
    ctx.strokeStyle = beamGrad;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(pEarth.sx, pEarth.sy);
    ctx.lineTo(pTarget.sx, pTarget.sy);
    ctx.stroke();

    ctx.fillStyle = activeConst.isOphiuchus ? '#d8b4fe' : '#fde047';
    ctx.beginPath();
    ctx.arc(pTarget.sx, pTarget.sy, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Moon orbit ring around Earth
    ctx.strokeStyle = 'rgba(203, 213, 225, 0.25)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    for (let deg = 0; deg <= 360; deg += 15) {
      const r = (deg * Math.PI) / 180;
      const mp = project3D(earth3D.x + moonOrbitR * Math.cos(r), 4.5 * Math.sin(r * 2), earth3D.z + moonOrbitR * Math.sin(r), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      if (deg === 0) ctx.moveTo(mp.sx, mp.sy);
      else ctx.lineTo(mp.sx, mp.sy);
    }
    ctx.stroke();

    // 6. Depth-Sorted Sun, Earth, and Real NASA LRO Textured Moon
    const bodies = [
      { id: 'sun', z: pSun.z, p: pSun },
      { id: 'earth', z: pEarth.z, p: pEarth },
      { id: 'moon', z: pMoon.z, p: pMoon },
    ].sort((a, b) => b.z - a.z);

    for (const body of bodies) {
      if (body.id === 'sun') {
        const r = Math.max(12, 20 * body.p.scale);
        const halo = ctx.createRadialGradient(body.p.sx, body.p.sy, r * 0.2, body.p.sx, body.p.sy, r * 2.4);
        halo.addColorStop(0, 'rgba(254, 240, 138, 1)');
        halo.addColorStop(0.35, 'rgba(251, 146, 60, 0.6)');
        halo.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(body.p.sx, body.p.sy, r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        const core = ctx.createRadialGradient(body.p.sx - r * 0.25, body.p.sy - r * 0.25, 2, body.p.sx, body.p.sy, r);
        core.addColorStop(0, '#ffffff'); core.addColorStop(0.5, '#fde047'); core.addColorStop(1, '#ea580c');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(body.p.sx, body.p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '700 9.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#fde68a';
        ctx.textAlign = 'center';
        ctx.fillText('MATAHARI', body.p.sx, body.p.sy + r + 12);
      } else if (body.id === 'earth') {
        const r = Math.max(8.5, 13 * body.p.scale);
        const precRad = (driftDeg * Math.PI) / 180;
        const tilt = 23.4 * (Math.PI / 180);
        const axisLen = 26;
        const poleX = earth3D.x + axisLen * Math.sin(tilt) * Math.cos(precRad);
        const poleY = axisLen * Math.cos(tilt);
        const poleZ = earth3D.z + axisLen * Math.sin(tilt) * Math.sin(precRad);
        const pPoleN = project3D(poleX, poleY, poleZ, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
        const pPoleS = project3D(earth3D.x - (poleX - earth3D.x) * 0.7, -poleY * 0.7, earth3D.z - (poleZ - earth3D.z) * 0.7, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);

        // Golden Axial Precession Cone (25,772-year Earth wobble loop — HOVER-ONLY text on dashed ring!)
        ctx.save();
        const wobblePts = [];
        let topWobbleY = pPoleN.sy;
        let topWobbleX = pPoleN.sx;
        let minRingDist = 9999;
        for (let a = 0; a <= 360; a += 18) {
          const ar = (a * Math.PI) / 180;
          const wr = project3D(earth3D.x + axisLen * Math.sin(tilt) * Math.cos(ar), poleY, earth3D.z + axisLen * Math.sin(tilt) * Math.sin(ar), yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
          wobblePts.push(wr);
          if (wr.sy < topWobbleY) { topWobbleY = wr.sy; topWobbleX = wr.sx; }
          if (pointerPos.active) {
            const dPt = Math.hypot(wr.sx - pointerPos.x, wr.sy - pointerPos.y);
            if (dPt < minRingDist) minRingDist = dPt;
          }
        }
        hoveredPrecessionRing = pointerPos.active && minRingDist < 16;

        ctx.strokeStyle = hoveredPrecessionRing ? 'rgba(254, 240, 138, 0.98)' : 'rgba(251, 191, 36, 0.68)';
        ctx.lineWidth = hoveredPrecessionRing ? 1.8 : 1.15;
        ctx.setLineDash([3, 2]);
        ctx.beginPath();
        wobblePts.forEach((wr, i) => {
          if (i === 0) ctx.moveTo(wr.sx, wr.sy);
          else ctx.lineTo(wr.sx, wr.sy);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Earth 23.4° tilt axis + bright North Pole marker on precession loop
        ctx.strokeStyle = '#fcd34d';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pPoleS.sx, pPoleS.sy);
        ctx.lineTo(pPoleN.sx, pPoleN.sy);
        ctx.stroke();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(pPoleN.sx, pPoleN.sy, hoveredPrecessionRing ? 3.2 : 2.3, 0, Math.PI * 2);
        ctx.fill();

        // ONLY show Precession text when pointer hovers over the dashed golden ring (clean uncluttered sky!)
        if (hoveredPrecessionRing) {
          deferredCallouts.push({
            sx: topWobbleX,
            sy: topWobbleY,
            pr: 6,
            title: 'Presesi Poros Bumi (23,4°)',
            sub: 'Goyangan sumbu kutub • 1 putaran = 25.772 tahun',
          });
        }
        ctx.restore();

        const eg = ctx.createRadialGradient(body.p.sx - r * 0.3, body.p.sy - r * 0.3, 1, body.p.sx, body.p.sy, r);
        eg.addColorStop(0, '#7dd3fc'); eg.addColorStop(0.55, '#2563eb'); eg.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = eg;
        ctx.beginPath();
        ctx.arc(body.p.sx, body.p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(52, 211, 153, 0.65)';
        ctx.beginPath();
        ctx.arc(body.p.sx - r * 0.15, body.p.sy - r * 0.1, r * 0.45, 0.2, 2.4);
        ctx.fill();

        if (activeEvent?.spec?.kind === 'aurora') {
          const pulse = 0.6 + 0.4 * Math.sin(tick * 2.2);
          const aGrad = ctx.createLinearGradient(body.p.sx - r, body.p.sy - r * 1.1, body.p.sx + r, body.p.sy - r * 0.6);
          aGrad.addColorStop(0, `rgba(16, 185, 129, ${(0.2 * pulse).toFixed(2)})`);
          aGrad.addColorStop(0.5, `rgba(52, 211, 153, ${(0.85 * pulse).toFixed(2)})`);
          aGrad.addColorStop(1, `rgba(167, 139, 250, ${(0.7 * pulse).toFixed(2)})`);
          ctx.strokeStyle = aGrad;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(body.p.sx, body.p.sy - r * 0.72, r * 0.85, r * 0.28, -0.22, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (activeEvent?.spec?.kind === 'earth-flood') {
          const wave = (tick * 1.4) % 1;
          ctx.strokeStyle = `rgba(56, 189, 248, ${(0.85 - wave * 0.65).toFixed(2)})`;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.arc(body.p.sx, body.p.sy, r * (1.05 + wave * 0.65), 0, Math.PI * 2);
          ctx.stroke();
        }

        if (activeEvent?.spec?.kind === 'satellite' || manualFocusId === 'earth') {
          const satA = tick * 1.15;
          const satR = 18;
          const satP = project3D(
            earth3D.x + satR * Math.cos(satA),
            satR * 0.48 * Math.sin(satA * 1.2),
            earth3D.z + satR * Math.sin(satA),
            yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY
          );
          ctx.save();
          ctx.translate(satP.sx, satP.sy);
          ctx.rotate(satA * 0.4);
          ctx.strokeStyle = '#60a5fa';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(-7.5, -2); ctx.lineTo(7.5, -2);
          ctx.moveTo(-7.5, 2); ctx.lineTo(7.5, 2);
          ctx.stroke();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // James Webb Space Telescope (JWST) at Sun–Earth L2 (directly outward behind Earth!)
          const jwstP = project3D(
            earth3D.x * 1.19,
            earth3D.y + 4,
            earth3D.z * 1.19,
            yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY
          );
          ctx.save();
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const ang = (s * Math.PI) / 3;
            const hx = jwstP.sx + Math.cos(ang) * 3.4;
            const hy = jwstP.sy + Math.sin(ang) * 3.4;
            if (s === 0) ctx.moveTo(hx, hy);
            else ctx.lineTo(hx, hy);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.font = '600 7.5px "JetBrains Mono", monospace';
          ctx.fillStyle = '#fde68a';
          ctx.textAlign = 'left';
          ctx.fillText('JWST (L2)', jwstP.sx + 6, jwstP.sy + 2.5);
          ctx.restore();
        }

        ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'center';
        ctx.fillText('BUMI (23.4°)', body.p.sx, body.p.sy + r + 12);
      } else {
        const r = Math.max(5.2, 7.2 * body.p.scale);
        const isSplit = activeEvent?.spec?.kind === 'moon-split';
        const splitFrac = isSplit
          ? Math.sin(Math.min(1, activeEvent.elapsed / activeEvent.spec.durationSec) * Math.PI)
          : 0;
        const sepPx = splitFrac * r * 0.38;

        const drawMoonHalf = (side) => {
          ctx.save();
          const ox = side === 0 ? 0 : side * sepPx;
          ctx.beginPath();
          if (side === -1) ctx.rect(body.p.sx + ox - r - 2, body.p.sy - r - 2, r + 2, r * 2 + 4);
          else if (side === 1) ctx.rect(body.p.sx + ox, body.p.sy - r - 2, r + 2, r * 2 + 4);
          else ctx.rect(body.p.sx - r - 2, body.p.sy - r - 2, r * 2 + 4, r * 2 + 4);
          ctx.clip();

          ctx.beginPath();
          ctx.arc(body.p.sx + ox, body.p.sy, r, 0, Math.PI * 2);
          ctx.clip();

          if (nasaMoonReady && nasaMoonImg) {
            ctx.drawImage(nasaMoonImg, body.p.sx + ox - r, body.p.sy - r, r * 2, r * 2);
          } else {
            ctx.fillStyle = '#e2e8f0';
            ctx.fillRect(body.p.sx + ox - r, body.p.sy - r, r * 2, r * 2);
          }

          const frac = (d.moon.illuminationPct || 50) / 100;
          ctx.fillStyle = 'rgba(7, 13, 28, 0.72)';
          ctx.beginPath();
          ctx.arc(body.p.sx + ox, body.p.sy, r + 1, Math.PI / 2, -Math.PI / 2);
          ctx.ellipse(body.p.sx + ox, body.p.sy, Math.abs(r * (2 * frac - 1)), r + 1, 0, -Math.PI / 2, Math.PI / 2, frac > 0.5);
          ctx.fill();
          ctx.restore();
        };

        if (isSplit && splitFrac > 0.04) {
          drawMoonHalf(-1);
          drawMoonHalf(1);
          ctx.strokeStyle = `rgba(254, 240, 138, ${(0.85 * splitFrac).toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(body.p.sx, body.p.sy - r * 1.15);
          ctx.lineTo(body.p.sx, body.p.sy + r * 1.15);
          ctx.stroke();
        } else {
          drawMoonHalf(0);
        }

        ctx.font = '600 8.5px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.fillText('BULAN', body.p.sx, body.p.sy - r - 6);
      }
    }

    // 7. Physically Accurate Earth-Targeted Comet & Atmospheric Entry Meteor Render
    if (activeEvent?.spec?.kind === 'meteor' && activeEvent.startOffset) {
      const sp = activeEvent.spec;
      const frac = activeEvent.elapsed / sp.durationSec;
      const isEarthfall = sp.mode === 'earthfall';
      const tHead = isEarthfall
        ? Math.min(1, easeOutCubic(Math.min(1, frac * 1.28)))
        : Math.min(1, frac * 1.04);
      const tTail = Math.max(0, tHead - 0.16);
      const head3D = evalMeteorPos3D(activeEvent, earth3D, tHead);
      const tail3D = evalMeteorPos3D(activeEvent, earth3D, tTail);
      const ph = project3D(head3D.x, head3D.y, head3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      const pt = project3D(tail3D.x, tail3D.y, tail3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);

      // Subtle dashed orbital path preview for Earth-flyby comets so visitors see it visibly approaching Earth!
      if (!isEarthfall) {
        ctx.save();
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.24)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        for (let k = 0; k <= 28; k++) {
          const wp = evalMeteorPos3D(activeEvent, earth3D, k / 28);
          const pp = project3D(wp.x, wp.y, wp.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
          if (k === 0) ctx.moveTo(pp.sx, pp.sy);
          else ctx.lineTo(pp.sx, pp.sy);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      const fade = frac > 0.86 ? Math.max(0, (1 - frac) / 0.14) : Math.min(1, frac * 7);
      const arrivedImpact = isEarthfall && tHead >= 0.96;

      ctx.save();
      ctx.globalAlpha = fade;

      if (!arrivedImpact) {
        // Dust/Motion Trail along trajectory
        const tGrad = ctx.createLinearGradient(ph.sx, ph.sy, pt.sx, pt.sy);
        tGrad.addColorStop(0, sp.headColor);
        tGrad.addColorStop(0.35, sp.tailColor);
        tGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.strokeStyle = tGrad;
        ctx.lineWidth = Math.max(2.2, sp.size * ph.scale * 1.25);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ph.sx, ph.sy);
        ctx.lineTo(pt.sx, pt.sy);
        ctx.stroke();

        // Physically real Anti-Solar Ion Tail (points strictly AWAY from the Sun!) for comets
        if (sp.dualTail) {
          const rLen = Math.hypot(head3D.x, head3D.y, head3D.z) || 1;
          const antiSun3D = {
            x: head3D.x + (head3D.x / rLen) * 48,
            y: head3D.y + (head3D.y / rLen) * 48,
            z: head3D.z + (head3D.z / rLen) * 48,
          };
          const pIon = project3D(antiSun3D.x, antiSun3D.y, antiSun3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
          const iGrad = ctx.createLinearGradient(ph.sx, ph.sy, pIon.sx, pIon.sy);
          iGrad.addColorStop(0, 'rgba(186, 230, 253, 0.92)');
          iGrad.addColorStop(0.45, sp.dustColor || 'rgba(56, 189, 248, 0.55)');
          iGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.strokeStyle = iGrad;
          ctx.lineWidth = Math.max(2.4, sp.size * ph.scale * 1.55);
          ctx.beginPath();
          ctx.moveTo(ph.sx, ph.sy);
          ctx.lineTo(pIon.sx, pIon.sy);
          ctx.stroke();
        }

        // Glowing Comet Coma / Bolide Head
        const glow = ctx.createRadialGradient(ph.sx, ph.sy, 0.5, ph.sx, ph.sy, sp.size * 4.2);
        glow.addColorStop(0, '#ffffff');
        glow.addColorStop(0.38, sp.headColor);
        glow.addColorStop(0.68, sp.tailColor);
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(ph.sx, ph.sy, sp.size * 4.2, 0, Math.PI * 2);
        ctx.fill();

        if (sp.sparks && tHead > 0.35) {
          for (let k = 0; k < 7; k++) {
            const sx = ph.sx + Math.cos(tick * 18 + k * 1.7) * (5 + k * 2.2);
            const sy = ph.sy + Math.sin(tick * 15 + k * 2.0) * (5 + k * 2.0);
            ctx.fillStyle = k % 2 === 0 ? '#fde68a' : '#fb923c';
            ctx.beginPath();
            ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Dramatic Atmospheric Entry Flash & Expanding Shockwave Ring right on Earth!
      if (isEarthfall && tHead > 0.86) {
        const impFrac = Math.min(1, (frac - 0.68) / 0.28);
        const flashA = Math.max(0, 1 - impFrac);
        const ringRpx = 10 + impFrac * 34 * pEarth.scale;
        ctx.strokeStyle = `rgba(251, 191, 36, ${(flashA * 0.95).toFixed(2)})`;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(pEarth.sx, pEarth.sy, ringRpx, 0, Math.PI * 2);
        ctx.stroke();

        const burst = ctx.createRadialGradient(pEarth.sx, pEarth.sy, 1, pEarth.sx, pEarth.sy, 22 * pEarth.scale);
        burst.addColorStop(0, `rgba(255, 255, 255, ${(flashA * 0.95).toFixed(2)})`);
        burst.addColorStop(0.5, `rgba(251, 146, 60, ${(flashA * 0.65).toFixed(2)})`);
        burst.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = burst;
        ctx.beginPath();
        ctx.arc(pEarth.sx, pEarth.sy, 22 * pEarth.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Small floating label right beside the moving comet/meteor
      ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'left';
      ctx.fillText(sp.title.split('(')[0].trim(), ph.sx + 9, ph.sy - 6);
      ctx.restore();
    }

    // 7B. HISTORIC SPACEFLIGHT ANIMATIONS: Rocket to Mars, Space Telescope Rocket (Hubble/JWST), & EVA Astronaut!
    if (activeEvent?.spec?.kind === 'mars-rocket') {
      const marsHit = planetPositions.find((p) => p.pl.id === 'mars');
      if (marsHit) {
        const frac = Math.min(1, activeEvent.elapsed / activeEvent.spec.durationSec);
        const t = easeOutCubic(Math.min(1, frac * 1.08));
        const midCtrl = {
          x: (earth3D.x + marsHit.x) * 0.5 + 28,
          y: 34,
          z: (earth3D.z + marsHit.z) * 0.5 - 24,
        };
        const evalArc = (u) => {
          const inv = 1 - u;
          return {
            x: inv * inv * earth3D.x + 2 * inv * u * midCtrl.x + u * u * marsHit.x,
            y: inv * inv * earth3D.y + 2 * inv * u * midCtrl.y + u * u * marsHit.y,
            z: inv * inv * earth3D.z + 2 * inv * u * midCtrl.z + u * u * marsHit.z,
          };
        };
        // Dashed Hohmann transfer path Earth -> Mars
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 146, 60, 0.58)';
        ctx.lineWidth = 1.3;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let k = 0; k <= 28; k++) {
          const wp = evalArc(k / 28);
          const pp = project3D(wp.x, wp.y, wp.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
          if (k === 0) ctx.moveTo(pp.sx, pp.sy);
          else ctx.lineTo(pp.sx, pp.sy);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        const posNow = evalArc(t);
        const posPrev = evalArc(Math.max(0, t - 0.03));
        const pNow = project3D(posNow.x, posNow.y, posNow.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
        const pPrev = project3D(posPrev.x, posPrev.y, posPrev.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
        const ang = Math.atan2(pNow.sy - pPrev.sy, pNow.sx - pPrev.sx);

        // Draw crisp 2D/3D Rocket heading into Mars!
        ctx.translate(pNow.sx, pNow.sy);
        ctx.rotate(ang);
        const scR = Math.max(0.95, pNow.scale * 1.15);
        ctx.scale(scR, scR);
        // Thruster exhaust flame
        const flameLen = 10 + 5 * Math.sin(tick * 28);
        const fGrad = ctx.createLinearGradient(-8, 0, -8 - flameLen, 0);
        fGrad.addColorStop(0, '#ffffff');
        fGrad.addColorStop(0.4, '#f59e0b');
        fGrad.addColorStop(1, 'rgba(239,68,68,0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.moveTo(-7, -2.5); ctx.lineTo(-8 - flameLen, 0); ctx.lineTo(-7, 2.5);
        ctx.closePath(); ctx.fill();
        // Rocket fuselage & fins
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(10, 0); ctx.quadraticCurveTo(4, -3.5, -7, -3); ctx.lineTo(-7, 3); ctx.quadraticCurveTo(4, 3.5, 10, 0);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(-4, -3); ctx.lineTo(-9, -6.5); ctx.lineTo(-7, -2.5);
        ctx.moveTo(-4, 3); ctx.lineTo(-9, 6.5); ctx.lineTo(-7, 2.5);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath(); ctx.arc(2, 0, 1.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#fdba74';
        ctx.textAlign = 'left';
        ctx.fillText('Roket Misi Mars', pNow.sx + 12, pNow.sy - 8);
      }
    } else if (activeEvent?.spec?.kind === 'telescope-rocket') {
      const frac = Math.min(1, activeEvent.elapsed / activeEvent.spec.durationSec);
      const deployFrac = Math.max(0, (frac - 0.42) / 0.58);
      const outDir = Math.atan2(earth3D.z, earth3D.x);
      const rDist = 14 + 34 * easeOutCubic(Math.min(1, frac * 1.45));
      const craft3D = {
        x: earth3D.x + Math.cos(outDir) * rDist,
        y: earth3D.y + 8 + 10 * Math.sin(frac * Math.PI),
        z: earth3D.z + Math.sin(outDir) * rDist,
      };
      const pc = project3D(craft3D.x, craft3D.y, craft3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      ctx.save();
      ctx.translate(pc.sx, pc.sy);
      const scT = Math.max(1.0, pc.scale * 1.25);
      ctx.scale(scT, scT);
      if (deployFrac < 0.25) {
        // Ascending Carrier Rocket
        ctx.rotate(-0.65);
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(11, 0); ctx.lineTo(-7, -3.2); ctx.lineTo(-7, 3.2); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(-7, -2); ctx.lineTo(-17, 0); ctx.lineTo(-7, 2); ctx.closePath(); ctx.fill();
      } else {
        // Unfolding Golden Hexagonal Space Telescope (JWST / Hubble mirror!)
        const unfold = easeOutCubic(deployFrac);
        // Sunshield diamond layers
        ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
        ctx.beginPath();
        ctx.moveTo(0, 6); ctx.lineTo(13 * unfold, 11); ctx.lineTo(0, 15); ctx.lineTo(-13 * unfold, 11); ctx.closePath();
        ctx.fill();
        // Golden hexagonal primary mirror petals
        ctx.fillStyle = '#fbbf24';
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 0.9;
        const hexOffsets = [[0, 0], [-5.2 * unfold, -2.5], [5.2 * unfold, -2.5], [-5.2 * unfold, 3], [5.2 * unfold, 3]];
        for (const [hx, hy] of hexOffsets) {
          ctx.beginPath();
          for (let s = 0; s < 6; s++) {
            const a = (s * Math.PI) / 3;
            const px = hx + Math.cos(a) * 2.8;
            const py = hy + Math.sin(a) * 2.8;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      }
      ctx.restore();
      ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#fde68a';
      ctx.textAlign = 'left';
      ctx.fillText(deployFrac < 0.25 ? 'Roket Peluncur Teleskop' : 'Teleskop Antariksa (JWST)', pc.sx + 14, pc.sy - 6);
    } else if (activeEvent?.spec?.kind === 'astronaut') {
      const frac = Math.min(1, activeEvent.elapsed / activeEvent.spec.durationSec);
      const floatA = frac * Math.PI * 1.4;
      const ast3D = {
        x: earth3D.x + 21 * Math.cos(floatA),
        y: earth3D.y + 8 + 4 * Math.sin(tick * 2.4),
        z: earth3D.z + 21 * Math.sin(floatA),
      };
      const pa = project3D(ast3D.x, ast3D.y, ast3D.z, yaw, pitch, cx, cy, fov, camZoom, camPanX, camPanY);
      // Graceful curved safety tether from Earth orbit station to Astronaut
      ctx.save();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
      ctx.lineWidth = 0.95;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(pEarth.sx, pEarth.sy - 6);
      ctx.quadraticCurveTo((pEarth.sx + pa.sx) * 0.5, pa.sy + 14, pa.sx, pa.sy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Detailed EVA Astronaut Silhouette (White Suit + Golden Helmet Visor + PLSS Backpack!)
      ctx.translate(pa.sx, pa.sy);
      ctx.rotate(0.25 * Math.sin(tick * 1.6));
      const scA = Math.max(1.0, pa.scale * 1.15);
      ctx.scale(scA, scA);
      // Backpack
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-5.8, -4.5, 3.2, 8.5);
      // Torso
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-3.2, -4.2, 6.8, 9.2, 2.5);
      ctx.fill();
      // Helmet & Gold Reflective Visor
      ctx.beginPath(); ctx.arc(0.3, -7.8, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.ellipse(1.3, -7.8, 2.4, 2.1, 0, 0, Math.PI * 2); ctx.fill();
      // Arms & Legs gently drifting in zero-G
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-2.5, -2); ctx.lineTo(-7.2, 1.5);
      ctx.moveTo(3.2, -2); ctx.lineTo(7.8, -4.5);
      ctx.moveTo(-1.2, 5); ctx.lineTo(-3.2, 10.5);
      ctx.moveTo(1.8, 5); ctx.lineTo(4.2, 9.8);
      ctx.stroke();
      ctx.restore();

      ctx.font = '700 9px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#e0f2fe';
      ctx.textAlign = 'left';
      ctx.fillText('Astronot EVA', pa.sx + 13, pa.sy - 8);
    }

    if (hoveredGalaxy && !manualFocusGalaxy) {
      deferredCallouts.push({
        sx: hoveredGalaxy.sx,
        sy: hoveredGalaxy.sy,
        pr: hoveredGalaxy.grx,
        isGalaxy: true,
        title: hoveredGalaxy.name,
        sub: `${hoveredGalaxy.fact} ✦ Klik untuk zoom`,
      });
    }

    // 7C. DEEP-SPACE TELESCOPE GALAXY ZOOM LENS (Smooth Animated Magnification when User Clicks Any Galaxy!)
    const targetGalEnv = manualFocusGalaxy ? 1 : 0;
    galaxyZoomEnv += (targetGalEnv - galaxyZoomEnv) * Math.min(1, dt * 4.5);
    if (galaxyZoomEnv > 0.02 && manualFocusGalaxy) {
      const gx = manualFocusGalaxy;
      const e = easeOutCubic(galaxyZoomEnv);
      const lensR = Math.min(w, h) * 0.37 * (0.72 + 0.28 * e);
      const lx = w * 0.5;
      const ly = h * 0.54;

      ctx.save();
      // Gently dim solar system behind deep-space telescope viewport
      ctx.fillStyle = `rgba(3, 7, 18, ${(0.76 * e).toFixed(2)})`;
      ctx.fillRect(0, 0, w, h);

      // Circular Telescope Lens Viewport
      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, lensR, 0, Math.PI * 2);
      ctx.clip();

      const deepGrad = ctx.createRadialGradient(lx, ly, 4, lx, ly, lensR);
      deepGrad.addColorStop(0, '#131d3b');
      deepGrad.addColorStop(0.65, '#070e24');
      deepGrad.addColorStop(1, '#020510');
      ctx.fillStyle = deepGrad;
      ctx.fillRect(lx - lensR, ly - lensR, lensR * 2, lensR * 2);

      // Distant field stars inside lens
      for (let k = 0; k < 56; k++) {
        const ang = k * 2.39996;
        const dist = Math.sqrt((k + 0.5) / 56) * lensR * 0.96;
        const sx = lx + Math.cos(ang + tick * 0.01) * dist;
        const sy = ly + Math.sin(ang + tick * 0.01) * dist;
        ctx.fillStyle = k % 4 === 0 ? 'rgba(254, 240, 138, 0.72)' : 'rgba(226, 232, 240, 0.52)';
        ctx.beginPath();
        ctx.arc(sx, sy, k % 5 === 0 ? 1.5 : 0.9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Magnified Luminous Multi-Arm Rotating Spiral Galaxy!
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(gx.tilt + tick * 0.055);
      const scaleY = gx.id === 'm31' ? 0.44 : gx.id === 'm51' ? 0.82 : 0.68;
      ctx.scale(1, scaleY);

      const outerR = lensR * 0.82;
      const nebHalo = ctx.createRadialGradient(0, 0, 4, 0, 0, outerR);
      nebHalo.addColorStop(0, '#ffffff');
      nebHalo.addColorStop(0.18, gx.core);
      nebHalo.addColorStop(0.48, gx.arm);
      nebHalo.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = nebHalo;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.fill();

      // 4 Logarithmic Spiral Arms + Star-Forming Clusters!
      const armCount = gx.id === 'lmc' ? 2 : 4;
      for (let arm = 0; arm < armCount; arm++) {
        ctx.strokeStyle = arm % 2 === 0 ? gx.armBright : gx.arm;
        ctx.lineWidth = arm % 2 === 0 ? 2.6 : 1.5;
        ctx.globalAlpha = arm % 2 === 0 ? 0.72 : 0.45;
        ctx.beginPath();
        for (let step = 0; step <= 32; step++) {
          const frac = step / 32;
          const a = (arm * Math.PI * 2) / armCount + frac * 4.4;
          const rr = 6 + frac * outerR * 0.92;
          const px = Math.cos(a) * rr;
          const py = Math.sin(a) * rr;
          if (step === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Luminous star-forming H-II knots along the arms!
        ctx.globalAlpha = 0.85;
        for (let k = 4; k <= 28; k += 4) {
          const frac = k / 32;
          const a = (arm * Math.PI * 2) / armCount + frac * 4.4 + (k % 3 - 1) * 0.08;
          const rr = 8 + frac * outerR * 0.88;
          ctx.fillStyle = k % 8 === 0 ? '#f472b6' : '#e0f2fe';
          ctx.beginPath();
          ctx.arc(Math.cos(a) * rr, Math.sin(a) * rr, 1.8 + (1 - frac) * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Blazing Galactic Bulge Core
      ctx.globalAlpha = 1;
      const coreG = ctx.createRadialGradient(0, 0, 1, 0, 0, outerR * 0.28);
      coreG.addColorStop(0, '#ffffff');
      coreG.addColorStop(0.45, '#fef08a');
      coreG.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = coreG;
      ctx.beginPath();
      ctx.arc(0, 0, outerR * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Real Satellite Companion Galaxies / Nebulae (M32, M110, NGC 5195, Tarantula Nebula!)
      for (const comp of gx.companions || []) {
        const cxC = lx + comp.dx * lensR * 0.72;
        const cyC = ly + comp.dy * lensR * 0.72;
        const cg = ctx.createRadialGradient(cxC, cyC, 1, cxC, cyC, comp.r * 1.7);
        cg.addColorStop(0, comp.pink ? '#fbcfe8' : '#ffffff');
        cg.addColorStop(0.45, comp.pink ? 'rgba(244, 114, 182, 0.72)' : 'rgba(186, 230, 253, 0.55)');
        cg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cxC, cyC, comp.r * 1.7, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#fde68a';
        ctx.textAlign = 'center';
        ctx.fillText(comp.lbl, cxC, cyC - comp.r - 4);
      }

      ctx.restore(); // end lens clip

      // Golden Telescope Reticle Rim & Crosshair Ticks
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(lx, ly, lensR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.42)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.arc(lx, ly, lensR + 7, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 8. SMART RADIAL LEADER-LINE CALLOUTS (`tarikan garis`) — NEVER OVERLAPS GALAXY IMAGE OR SUN!
    for (const c of deferredCallouts) {
      const labelText = `${c.title} ✦ ${c.sub}`;
      ctx.save();
      ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
      const tw = ctx.measureText(labelText).width;
      const boxW = Math.min(w - 28, tw + 18);
      const boxH = 22;

      let elbowX, elbowY, boxX, boxY, lineEndX;
      if (c.isGalaxy) {
        // Place galaxy label strictly AWAY from the galaxy spiral (inward from left/right corner — ZERO overlap!)
        const onLeft = c.sx < w * 0.5;
        const onTop = c.sy < h * 0.5;
        const clearGap = (c.pr || 24) + 18;
        elbowX = c.sx + (onLeft ? clearGap : -clearGap);
        elbowY = Math.max(54, Math.min(h - 46, c.sy + (onTop ? 26 : -26)));
        boxX = onLeft
          ? Math.min(w - boxW - 10, elbowX + 8)
          : Math.max(10, elbowX - boxW - 8);
        boxY = Math.max(50, Math.min(h - boxH - 28, elbowY - boxH / 2));
        lineEndX = onLeft ? boxX : boxX + boxW;
      } else {
        // Extend radially outward AWAY from the Sun so the callout box NEVER sits over the Sun!
        const goRight = c.sx >= pSun.sx;
        const goUp = c.sy <= pSun.sy + 30;
        elbowX = c.sx + (goRight ? 32 : -32);
        elbowY = Math.max(54, Math.min(h - 46, c.sy + (goUp ? -46 : 46)));
        boxX = Math.max(10, Math.min(w - boxW - 10, goRight ? elbowX + 10 : elbowX - boxW - 10));
        boxY = Math.max(52, Math.min(h - boxH - 28, elbowY - boxH / 2));
        lineEndX = goRight ? boxX : boxX + boxW;
      }

      // Glowing elbow leader line (`tarikan garis`)
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.85)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(c.sx, c.sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(lineEndX, boxY + boxH / 2);
      ctx.stroke();

      // Anchor dot on planet / galaxy
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(c.sx, c.sy, 2.6, 0, Math.PI * 2);
      ctx.fill();

      // Clean dark glass callout badge (topmost z-order — 100% readable above Sun & never over galaxy!)
      ctx.fillStyle = 'rgba(6, 12, 26, 0.95)';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 7);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'left';
      ctx.fillText(labelText, boxX + 9, boxY + 14.5, boxW - 18);
      ctx.restore();
    }

    // Update TOP-CENTER Editorial Cinema Bar
    if (manualFocusGalaxy) {
      setCinemaRibbon('ZOOM GALAKSI', manualFocusGalaxy.name, manualFocusGalaxy.zoomSub || manualFocusGalaxy.fact);
    } else if (manualFocusId) {
      const pMeta = SOLAR_PLANETS.find((x) => x.id === manualFocusId);
      if (pMeta) {
        setCinemaRibbon('ZOOM PLANET', pMeta.name, pMeta.isPluto ? getPlutoFactForYear(simYear) : pMeta.fact);
      } else if (manualFocusId === 'earth') {
        setCinemaRibbon('ZOOM BUMI', 'Bumi & Stasiun ISS', 'Poros miring 23,4° — pemicu presesi 25.772 tahun');
      } else if (manualFocusId === 'moon') {
        setCinemaRibbon('NASA LRO', 'Bulan Nyata', `${d.moon.phaseLabel} (${d.moon.illuminationPct}%)`);
      }
    } else if (activeEvent) {
      setCinemaRibbon(activeEvent.spec.era || 'FENOMENA PEKAN INI', activeEvent.spec.title, activeEvent.spec.sub);
    } else {
      setCinemaRibbon('', '', '');
    }

    ctx.restore();
    rafId = requestAnimationFrame(renderFrame);
  }

  updateHud();
  rafId = requestAnimationFrame(renderFrame);

  return {
    setDate(newIsoDate) {
      if (!newIsoDate) return;
      activeIso = newIsoDate;
      activeYear = Number(String(newIsoDate).slice(0, 4)) || new Date().getFullYear();
      simYear = activeYear;
      slider.value = String(simYear);
      astro = runAstronomyOverlay({ isoDate: activeIso, timeStr: '12:00', city });
      updateHud();
    },
    destroy() {
      destroyed = true;
      if (rafId) cancelAnimationFrame(rafId);
    },
  };
}
