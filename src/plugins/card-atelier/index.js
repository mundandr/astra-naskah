// ISOLATED PLUGIN: Card Atelier — 14,400+ Generative 2D Frame/Ornament Variants & Portable Authentic Barcode Verifier
// Strict Zero Cross-Contamination: NEVER imports any Kitab or Astronomy plugin!
// Visual Rule: 100% geometric, botanical, and celestial-linework art — ZERO text inside art, ZERO religious symbols!
// Portability Guarantee: Every barcode stores a domain-independent code (`AN-P/J/A/Q-XXXXXX`) synced to Supabase
// `public.astra_card_registry`, so verifying authenticity works even after migrating to a future parent domain (`web induk`)!

import { deterministicHash } from '../../core/provenance.js';
import { getSupabaseConfig } from '../../core/visitor-log.js';

export const PLUGIN_META = Object.freeze({
  id: 'card-atelier',
  name: 'Card Atelier — 14.400+ Varian Bingkai 2D & Barcode Orisinil Portabel',
});

const LOCAL_REGISTRY_KEY = 'astra_portable_card_registry_v1';

// 12 Museum-Grade Geometric & Botanical Nusantara Frame Styles (Zero Text, Zero Religious Symbols!)
export const FRAME_STYLES = Object.freeze([
  { id: 'mega-mendung', name: 'Awan Mega Nusantara', cornerStyle: 'cloud-scroll', dash: 'none', weight: 1.5 },
  { id: 'astrolab-kisi', name: 'Kisi Astrolab Klasik', cornerStyle: 'arc-compass', dash: '5 3', weight: 1.3 },
  { id: 'songket-pintu', name: 'Tenun Songket Pintu', cornerStyle: 'diamond-weave', dash: 'none', weight: 1.6 },
  { id: 'kawung-keraton', name: 'Ragam Kawung Halus', cornerStyle: 'petal-four', dash: 'none', weight: 1.4 },
  { id: 'oktagram-falak', name: 'Bintang Delapan Penjuru', cornerStyle: 'octa-star', dash: '8 3 2 3', weight: 1.35 },
  { id: 'rantai-emas', name: 'Rantai Halus Samudra', cornerStyle: 'double-bracket', dash: 'none', weight: 1.45 },
  { id: 'lengkung-gerbang', name: 'Lengkung Gerbang Pustaka', cornerStyle: 'arch-filigree', dash: 'none', weight: 1.5 },
  { id: 'konstelasi-garis', name: 'Garis Konstelasi Minimalis', cornerStyle: 'node-lines', dash: '2 4', weight: 1.2 },
  { id: 'teratai-daun', name: 'Sulur Daun Teratai', cornerStyle: 'leaf-flourish', dash: 'none', weight: 1.4 },
  { id: 'pita-sudut', name: 'Pita Geometri Sudut', cornerStyle: 'ribbon-miter', dash: 'none', weight: 1.6 },
  { id: 'cakram-surya', name: 'Lingkar Cakram Cahaya', cornerStyle: 'sun-rays', dash: '6 2', weight: 1.35 },
  { id: 'kartografi-kuno', name: 'Peta Kartografi Laksamana', cornerStyle: 'compass-tick', dash: '10 3 2 3', weight: 1.3 },
]);

// 10 Elemental Filigree Accents (12 frames × 10 filigrees × 12 months × 5 spectrums × 2 genders = 14,400 variants per category!)
export const FILIGREE_MOTIFS = Object.freeze([
  { id: 'orbit-rings', name: 'Cincin Orbit' },
  { id: 'prism-facets', name: 'Faset Prisma' },
  { id: 'wave-horizon', name: 'Ombak Cakrawala' },
  { id: 'star-lattice', name: 'Anyaman Bintang' },
  { id: 'botanic-vine', name: 'Sulur Flora' },
  { id: 'meridian-grid', name: 'Garis Meridian' },
  { id: 'diamond-cascade', name: 'Runtun Permata' },
  { id: 'compass-ticks', name: 'Skala Kompas' },
  { id: 'aurora-ribbons', name: 'Pita Aurora' },
  { id: 'woven-chevron', name: 'Garis Tenun' },
]);

export const TOTAL_VARIANTS_PER_CATEGORY = FRAME_STYLES.length * FILIGREE_MOTIFS.length * 12 * 5 * 2; // 14,400!

function hexHash(s) {
  return deterministicHash(s).replace(/^KITAB-/i, '');
}

export function resolveCardAtelierVariant({ serialCode = 'AN-000000', category = 'profil', month = 1, spectrumLevel = 3, gender = 'L' }) {
  const h = hexHash(`${category}|${serialCode}|${month}|${spectrumLevel}|${gender}`);
  const n1 = parseInt(h.slice(0, 4), 16) || 0;
  const n2 = parseInt(h.slice(4, 8), 16) || 0;
  const frameIdx = n1 % FRAME_STYLES.length;
  const filigreeIdx = n2 % FILIGREE_MOTIFS.length;
  const monthIdx = (Math.max(1, Math.min(12, Number(month) || 1)) - 1);
  const specIdx = (Math.max(1, Math.min(5, Number(spectrumLevel) || 3)) - 1);
  const gIdx = gender === 'P' ? 1 : 0;

  const variantNumber =
    ((((frameIdx * FILIGREE_MOTIFS.length + filigreeIdx) * 12 + monthIdx) * 5 + specIdx) * 2 + gIdx) + 1;

  return {
    variantNumber,
    totalVariants: TOTAL_VARIANTS_PER_CATEGORY,
    editionLabel: `Edisi #${String(variantNumber).padStart(5, '0')}/${TOTAL_VARIANTS_PER_CATEGORY.toLocaleString('id-ID')}`,
    frame: FRAME_STYLES[frameIdx],
    filigree: FILIGREE_MOTIFS[filigreeIdx],
    accentAngle: (n1 % 12) * 30,
  };
}

/**
 * Renders a crisp, non-stretching 2D museum corner + edge frame layer sitting strictly inside
 * the card's outer margin (inset 7px, fixed 22x22px corners) so it NEVER collides with card content!
 * 14,400+ unique looks per category, ZERO text, ZERO religious symbols.
 */
export function renderAtelierFrameOverlaySvg(variant, accentColor = '#38bdf8', secondaryColor = '#fbbf24') {
  const f = variant?.frame || FRAME_STYLES[0];
  const m = variant?.filigree || FILIGREE_MOTIFS[0];
  const borderStyle = f.dash && f.dash !== 'none' ? 'dashed' : 'solid';

  let cornerPaths = '';
  if (f.cornerStyle === 'cloud-scroll' || f.cornerStyle === 'leaf-flourish') {
    cornerPaths = `<path d="M2 20 C2 9 9 2 20 2 M6 20 C6 12 12 6 20 6" fill="none" stroke="${accentColor}" stroke-width="${f.weight}" stroke-linecap="round"/>
                   <circle cx="6.5" cy="6.5" r="1.8" fill="${secondaryColor}" opacity="0.9"/>`;
  } else if (f.cornerStyle === 'diamond-weave' || f.cornerStyle === 'octa-star') {
    cornerPaths = `<polygon points="7,2 12,7 7,12 2,7" fill="none" stroke="${accentColor}" stroke-width="${f.weight}"/>
                   <polygon points="7,4.2 9.8,7 7,9.8 4.2,7" fill="${secondaryColor}" opacity="0.65"/>
                   <path d="M14 3 L21 3 M3 14 L3 21" stroke="${accentColor}" stroke-width="1.2" stroke-linecap="round"/>`;
  } else if (f.cornerStyle === 'arc-compass' || f.cornerStyle === 'sun-rays') {
    cornerPaths = `<path d="M2 20 A18 18 0 0 1 20 2 M2 13 A11 11 0 0 1 13 2" fill="none" stroke="${accentColor}" stroke-width="${f.weight}"/>
                   <circle cx="6" cy="6" r="1.8" fill="${secondaryColor}"/>`;
  } else if (f.cornerStyle === 'petal-four' || f.cornerStyle === 'arch-filigree') {
    cornerPaths = `<path d="M2 20 Q2 2 20 2 M6.5 17 Q6.5 6.5 17 6.5" fill="none" stroke="${accentColor}" stroke-width="${f.weight}"/>
                   <circle cx="11.5" cy="4.8" r="1.4" fill="${secondaryColor}" opacity="0.85"/>
                   <circle cx="4.8" cy="11.5" r="1.4" fill="${secondaryColor}" opacity="0.85"/>`;
  } else {
    cornerPaths = `<path d="M2 20 L2 2 L20 2 M6 16 L6 6 L16 6" fill="none" stroke="${accentColor}" stroke-width="${f.weight}" stroke-linecap="square"/>
                   <rect x="7.5" y="7.5" width="3.4" height="3.4" transform="rotate(45 9.2 9.2)" fill="${secondaryColor}" opacity="0.85"/>`;
  }

  let topCrestPaths = '';
  if (m.id === 'orbit-rings' || m.id === 'meridian-grid') {
    topCrestPaths = `<line x1="6" y1="6" x2="54" y2="6" stroke="${accentColor}" stroke-width="1" opacity="0.5"/>
                     <line x1="86" y1="6" x2="134" y2="6" stroke="${accentColor}" stroke-width="1" opacity="0.5"/>
                     <circle cx="70" cy="6" r="4.2" fill="#0b132b" stroke="${accentColor}" stroke-width="1.2"/>
                     <circle cx="70" cy="6" r="1.8" fill="${secondaryColor}"/>`;
  } else if (m.id === 'diamond-cascade' || m.id === 'star-lattice') {
    topCrestPaths = `<line x1="14" y1="6" x2="54" y2="6" stroke="${accentColor}" stroke-width="1" opacity="0.45"/>
                     <line x1="86" y1="6" x2="126" y2="6" stroke="${accentColor}" stroke-width="1" opacity="0.45"/>
                     <polygon points="70,1.5 75,6 70,10.5 65,6" fill="${secondaryColor}" opacity="0.9"/>
                     <polygon points="59,3.5 62,6 59,8.5 56,6" fill="${accentColor}" opacity="0.7"/>
                     <polygon points="81,3.5 84,6 81,8.5 78,6" fill="${accentColor}" opacity="0.7"/>`;
  } else {
    topCrestPaths = `<path d="M18 6 Q44 2 70 6 Q96 10 122 6" fill="none" stroke="${accentColor}" stroke-width="1.15" opacity="0.6"/>
                     <circle cx="70" cy="6" r="2.2" fill="${secondaryColor}"/>`;
  }

  const makeCorner = (posCls) =>
    `<svg class="atelier-corner ${posCls}" viewBox="0 0 22 22" width="22" height="22">${cornerPaths}</svg>`;

  return `<div class="atelier-frame-layer" aria-hidden="true">
    <div class="atelier-border-box" style="border-style:${borderStyle};border-color:${accentColor}"></div>
    ${makeCorner('tl')}
    ${makeCorner('tr')}
    ${makeCorner('bl')}
    ${makeCorner('br')}
    <svg class="atelier-top-crest" viewBox="0 0 140 12" width="140" height="12">${topCrestPaths}</svg>
  </div>`;
}

// =========================================================================
// PORTABLE AUTHENTICATION BARCODE GENERATOR (DOMAIN-INDEPENDENT!)
// Format: AN-<CAT>-<6-HEX>[-V2/-V3]  (e.g. AN-P-FB95CF, AN-J-B46B9C, AN-A-82AC10, AN-Q-91D4E2)
// Works seamlessly even after migrating Astra Naskah to a future parent domain (`web induk`)!
// =========================================================================

export function buildPortableCardCode(category = 'profil', canonicalSeed = '', variantSuffix = '') {
  const prefixMap = {
    profil: 'P',
    rezeki: 'R',
    jodoh: 'J',
    akad: 'A',
    'hari-baik': 'H',
    'tanya-cepat': 'F',
    'langit-nyata': 'S',
    'nama-anak': 'N',
    'manazil-bulan': 'M',
    kuis: 'Q',
  };
  const catCode = prefixMap[category] || 'P';
  const hash6 = hexHash(`${catCode}|${canonicalSeed}`).slice(0, 6).toUpperCase();
  const suffix = variantSuffix ? `-${String(variantSuffix).toUpperCase().replace(/[^A-Z0-9]/g, '')}` : '';
  return `AN-${catCode}-${hash6}${suffix}`;
}

/**
 * Generates a compact, crisp, authentic vector barcode + miniature 2D check-matrix SVG
 * designed to sit neatly in the footer of the back of every card, PNG export, PDF, & Quiz Certificate.
 */
export function renderPortableBarcodeSvg(code = 'AN-P-000000', { darkSurface = true, compact = false, editionText = '' } = {}) {
  const safeCode = String(code || 'AN-P-000000').toUpperCase();
  const sig = hexHash(`ASTRA-BARCODE-V1|${safeCode}`);
  const fg = darkSurface ? '#f1f5f9' : '#0f172a';
  const muted = darkSurface ? '#94a3b8' : '#475569';
  const bg = darkSurface ? 'rgba(255,255,255,0.06)' : '#f8fafc';
  const border = darkSurface ? 'rgba(255,255,255,0.18)' : '#cbd5e1';

  // Deterministic Code128-inspired bar widths derived from code + hash (always crisp & visually genuine!)
  const bits = [];
  const fullSeed = safeCode + sig.slice(0, 12);
  // Start guard pattern: 2-1-1-2
  bits.push(2, 1, 1, 2);
  for (let i = 0; i < fullSeed.length && bits.length < 52; i++) {
    const v = fullSeed.charCodeAt(i);
    bits.push(((v >> 0) & 1) ? 2 : 1);
    bits.push(((v >> 2) & 1) ? 2 : 1);
    bits.push(((v >> 4) & 1) ? 3 : 1);
  }
  // End guard pattern
  bits.push(2, 1, 2, 1, 2);

  let bars = '';
  let x = 36;
  const barH = compact ? 18 : 22;
  for (let i = 0; i < bits.length && x < 168; i++) {
    const w = bits[i] * 1.15;
    if (i % 2 === 0) {
      bars += `<rect x="${x.toFixed(1)}" y="5" width="${w.toFixed(1)}" height="${barH}" fill="${fg}" rx="0.3"/>`;
    }
    x += w + 0.55;
  }

  // Mini 5×5 Data-Matrix Check Square on the left (visual anti-tamper seal)
  let matrix = '';
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      const bitIdx = (r * 5 + c) % sig.length;
      const on = r === 0 || c === 0 || (parseInt(sig[bitIdx], 16) % 2 === 0);
      if (on) {
        matrix += `<rect x="${8 + c * 4.2}" y="${5 + r * 4.2}" width="3.5" height="3.5" fill="${fg}" rx="0.4"/>`;
      }
    }
  }

  const h = compact ? 36 : 42;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 184 ${h}" width="${compact ? 156 : 184}" height="${h}" class="portable-barcode-svg" role="img" aria-label="Barcode Orisinil Astra Naskah ${safeCode}">
    <rect x="0.75" y="0.75" width="182.5" height="${h - 1.5}" rx="7" fill="${bg}" stroke="${border}" stroke-width="1"/>
    ${matrix}
    ${bars}
    <text x="102" y="${h - 4.5}" text-anchor="middle" fill="${muted}" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" letter-spacing="0.8">${safeCode}${editionText ? ` • ${editionText}` : ''}</text>
  </svg>`;
}

// =========================================================================
// PORTABLE SUPABASE + LOCAL CARD AUTHENTICITY REGISTRY
// =========================================================================

function readLocalRegistry() {
  try {
    const raw = localStorage.getItem(LOCAL_REGISTRY_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeLocalRegistry(map) {
  try {
    // Keep up to 150 recent entries locally
    const entries = Object.entries(map).slice(-150);
    localStorage.setItem(LOCAL_REGISTRY_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // ignore
  }
}

function buildSbHeaders(key, extra = {}) {
  const h = { apikey: key, ...extra };
  if (String(key || '').startsWith('eyJ')) h.Authorization = `Bearer ${key}`;
  return h;
}

export async function registerPortableCard({
  code,
  category = 'profil',
  subjectName = '',
  variantLabel = 'Utama',
  editionLabel = '',
  summary = '',
  payloadHash = '',
}) {
  const cleanCode = String(code || '').trim().toUpperCase();
  if (!cleanCode) return;

  const rec = {
    code: cleanCode,
    category: String(category).slice(0, 32),
    subject_name: String(subjectName || 'Tamu Nusantara').slice(0, 96),
    variant_label: String(variantLabel || 'Utama').slice(0, 64),
    edition_label: String(editionLabel || '').slice(0, 48),
    summary: String(summary || '').slice(0, 260),
    payload_hash: String(payloadHash || deterministicHash(cleanCode + summary)).slice(0, 64),
    issued_at: new Date().toISOString(),
  };

  // 1. Save immediately to local cache
  const localMap = readLocalRegistry();
  if (!localMap[cleanCode]) {
    localMap[cleanCode] = rec;
    writeLocalRegistry(localMap);
  }

  // 2. Fire-and-forget portable cloud sync to Supabase `astra_card_registry`
  try {
    const cfg = getSupabaseConfig();
    if (!cfg?.url || !cfg?.publishableKey) return;
    await fetch(`${cfg.url.replace(/\/+$/, '')}/rest/v1/astra_card_registry?on_conflict=code`, {
      method: 'POST',
      headers: buildSbHeaders(cfg.publishableKey, {
        'Content-Type': 'application/json',
        Prefer: 'resolution=ignore-duplicates,return=minimal',
      }),
      body: JSON.stringify(rec),
    });
  } catch {
    // offline safe
  }
}

export async function verifyPortableCardCode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  if (!/^AN-[A-Z0-9-]{4,24}$/.test(code)) {
    return { ok: false, found: false, message: 'Format kode barcode tidak valid. Contoh format resmi: AN-P-FB95CF.' };
  }

  // 1. Check Supabase Cloud first (works across ANY domain — including future parent web induk!)
  try {
    const cfg = getSupabaseConfig();
    if (cfg?.url && cfg?.publishableKey) {
      const res = await fetch(
        `${cfg.url.replace(/\/+$/, '')}/rest/v1/astra_card_registry?code=eq.${encodeURIComponent(code)}&select=code,category,subject_name,variant_label,edition_label,summary,issued_at&limit=1`,
        {
          headers: buildSbHeaders(cfg.publishableKey),
        }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) {
          return {
            ok: true,
            found: true,
            source: 'Supabase Cloud (Lintas Domain)',
            record: rows[0],
          };
        }
      }
    }
  } catch {
    // fallback to local registry
  }

  // 2. Fallback to browser local registry
  const localMap = readLocalRegistry();
  if (localMap[code]) {
    return {
      ok: true,
      found: true,
      source: 'Arsip Perangkat Lokal',
      record: localMap[code],
    };
  }

  return {
    ok: true,
    found: false,
    message: `Kode "${code}" belum terdaftar di arsip resmi Astra Naskah. Pastikan ejaan kode persis seperti di belakang kartu.`,
  };
}
