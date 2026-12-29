// Core Provenance, 5-Badge Taxonomy & Deterministic Math Helpers
// Shared across all isolated plugins — contains ZERO kitab-specific rules.

export const BADGE_META = Object.freeze({
  VERBATIM: {
    type: 'VERBATIM',
    label: 'ASLI KITAB',
    shortLabel: 'Asli',
    description: '100% mengikuti rumus, tabel, dan ketentuan cetakan asli kitab.',
    cssClass: 'badge-verbatim',
  },
  ERRATA_FIX: {
    type: 'ERRATA_FIX',
    label: 'KOREKSI CETAK',
    shortLabel: 'Koreksi',
    description: 'Memperbaiki salah cetak / typo yang terbukti matematis dari pola kitab itu sendiri (mode mentah tetap dapat dilihat).',
    cssClass: 'badge-errata',
  },
  ENHANCEMENT: {
    type: 'ENHANCEMENT',
    label: 'PENYEMPURNAAN SISTEM',
    shortLabel: 'Sempurna',
    description: 'Pelengkapan teknis atau rekonstruksi bagian terpotong berbasis kaidah internal kitab yang sama.',
    cssClass: 'badge-enhancement',
  },
  ASTRONOMY: {
    type: 'ASTRONOMY',
    label: 'LENSA ASTRONOMI',
    shortLabel: 'Astronomi',
    description: 'Lapisan astronomi ilmiah modern (presesi aksial, Lahiri Ayanamsa, 13 rasi IAU + Ophiuchus, sunrise/sunset lokal).',
    cssClass: 'badge-astronomy',
  },
  SOURCE_GAP: {
    type: 'SOURCE_GAP',
    label: 'CELAH KITAB',
    shortLabel: 'Celah',
    description: 'Bagian hilang/ambigu pada cetakan asli yang tidak dapat direkonstruksi secara deterministik.',
    cssClass: 'badge-gap',
  },
});

/**
 * Create a standardized provenance badge object.
 */
export function createBadge(type, citation, extra = {}) {
  const meta = BADGE_META[type] || BADGE_META.VERBATIM;
  return {
    type: meta.type,
    label: meta.label,
    citation,
    originalRaw: extra.originalRaw ?? null,
    rationale: extra.rationale ?? null,
    kitabId: extra.kitabId ?? null,
  };
}

/**
 * Create a single transparent step for the Audit Trail drawer.
 */
export function createStep(label, formula, value, badge) {
  return { label, formula, value, badge };
}

/**
 * Wrap any kitab module output in the canonical EngineResult envelope.
 */
export function createEngineResult({ kitabId, moduleId, title, summary, data, badges = [], auditTrail = [] }) {
  return {
    kitabId,
    moduleId,
    title,
    summary,
    data,
    badges,
    auditTrail,
  };
}

/**
 * 1-indexed modular arithmetic (`mod*`): remainder 0 maps to divisor n.
 * Example: mod1(12, 12) === 12; mod1(13, 12) === 1.
 */
export function mod1(value, divisor) {
  const r = ((value % divisor) + divisor) % divisor;
  return r === 0 ? divisor : r;
}

/**
 * Synchronous deterministic 64-bit hex fingerprint (dual FNV-1a) for instant
 * canonical record verification even on non-HTTPS / file:// origins.
 */
export function deterministicHash(input) {
  const str = typeof input === 'string' ? input : stableStringify(input);
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= (c + i) & 0xffff;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const p1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const p2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `KITAB-${p1}${p2}`.toUpperCase();
}

/**
 * Async real SHA-256 fingerprint via Web Crypto API when available,
 * gracefully falling back to deterministicHash.
 */
export async function sha256Hex(input) {
  const str = typeof input === 'string' ? input : stableStringify(input);
  try {
    if (globalThis.crypto && globalThis.crypto.subtle) {
      const data = new TextEncoder().encode(str);
      const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fallback below
  }
  return deterministicHash(str);
}

/**
 * Stable canonical JSON serializer (sorted object keys) so identical objects
 * ALWAYS yield identical hashes for AI training records.
 */
export function stableStringify(obj) {
  if (obj === null || typeof obj !== 'object') {
    return JSON.stringify(obj);
  }
  if (Array.isArray(obj)) {
    return '[' + obj.map(stableStringify).join(',') + ']';
  }
  const keys = Object.keys(obj).sort();
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + stableStringify(obj[k])).join(',') + '}';
}
