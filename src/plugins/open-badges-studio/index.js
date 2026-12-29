// ISOLATED PLUGIN: International Digital Credentials Studio — 1EdTech Open Badges 3.0 + W3C Verifiable Credentials 2.0
// Modeled on Canvas Credentials (Instructure):
//  - Genuine Server-Side NIST P-256 ECDSA (ES256, RFC 7515) Cryptographic Signing via Supabase Edge Function `ob3-issuer`
//  - Official W3C `did:web:mundandr.github.io:astra-naskah` Public Key Document (`/did.json` & `/.well-known/did.json`)
//  - Real Binary PNG `iTXt` Open Badges 3.0 Baking & Unbaking (`keyword: openbadgecredential` + IEEE 802.3 CRC-32)
//  - 100% Offline Browser Web Crypto API Verification (Detects even 1-character tampering immediately!)
//  - One-Click LinkedIn "Add to Profile" Certification Link + Downloadable `.ob3.json` Wallet File
//  - 5-Tier Stackable Learning Pathway (Canvas Credentials-style Milestone Progression!)
// Strict Zero Cross-Contamination: NEVER imports any Kitab, Astronomy, or other plugin!

import { getSupabaseConfig } from '../../core/visitor-log.js';

export const PLUGIN_META = Object.freeze({
  id: 'open-badges-studio',
  name: 'Open Badges 3.0 & W3C Verifiable Credentials Studio (International Standard)',
  standard: '1EdTech Open Badges 3.0 / W3C VC Data Model 2.0 / RFC 7515 ES256',
});

export const OB3_ISSUER_DID = 'did:web:mundandr.github.io:astra-naskah';
export const OB3_ISSUER_KEY_ID = 'did:web:mundandr.github.io:astra-naskah#key-1';
export const OB3_ISSUER_URL = 'https://mundandr.github.io/astra-naskah';

// Authentic Public Verification Key matching `/.well-known/did.json` & Supabase `astra_ob3_public_keys`
// (Public key ONLY — Private key NEVER leaves Supabase `private_ob3` server vault!)
export const OB3_EMBEDDED_PUBLIC_JWK = Object.freeze({
  kty: 'EC',
  crv: 'P-256',
  x: 'PJCZS3CBVcKwike8XDDWT24omnTu2HgAXSqlOzZuk9o',
  y: 'e6PBVTqplwerX9xpBZD2RVNUU38wuFIATmirRGAcCxM',
  alg: 'ES256',
  use: 'sig',
  ext: true,
  key_ops: ['verify'],
});

// 5-Tier Stackable Learning Pathway (International Micro-Credential Progression)
export const OB3_PATHWAY_TIERS = Object.freeze([
  {
    tier: 1,
    id: 'pathway-seeker',
    titleId: 'Pencari Ilmu',
    titleEn: 'Seeker of Clarity',
    achievementType: 'Badge',
    color: '#0284c7',
    glow: 'rgba(14, 165, 233, 0.28)',
    criteria: 'Menyelesaikan minimal 1 sesi resmi Kuis Wawasan Islam & Tauhid (5 soal berbatas detik).',
    criteriaEn: 'Complete at least 1 official weekly Islamic Knowledge Quiz round (5 timed questions).',
    check: (s) => (s.weeksPlayed || 0) >= 1,
  },
  {
    tier: 2,
    id: 'pathway-tauhid',
    titleId: 'Penjaga Tauhid 5/5',
    titleEn: 'Guardian of Tauhid 5/5',
    achievementType: 'MicroCredential',
    color: '#059669',
    glow: 'rgba(16, 185, 129, 0.28)',
    criteria: 'Meraih nilai sempurna 5/5 benar (≥ 500 poin) dalam satu sesi resmi pekanan.',
    criteriaEn: 'Score a perfect 5/5 (≥ 500 points) in a single official weekly run.',
    check: (s) => (s.bestCorrect || 0) >= 5 || (s.bestPoints || 0) >= 500,
  },
  {
    tier: 3,
    id: 'pathway-monthly',
    titleId: 'Cendekia Bulanan',
    titleEn: 'Monthly Laureate',
    achievementType: 'Certificate',
    color: '#7c3aed',
    glow: 'rgba(139, 92, 246, 0.28)',
    criteria: 'Menempati Peringkat Juara 1 Bulanan dan tampil di panggung sorotan selama 1 bulan berikutnya.',
    criteriaEn: 'Finish #1 on the Monthly Leaderboard and reign on the spotlight stage all next month.',
    check: (s) => Boolean(s.isMonthlyChamp),
  },
  {
    tier: 4,
    id: 'pathway-semester',
    titleId: 'Mahkota Semester 6 Bulan',
    titleEn: 'Semi-Annual Distinction',
    achievementType: 'Certificate',
    color: '#ea580c',
    glow: 'rgba(249, 115, 22, 0.28)',
    criteria: 'Masuk 4 Besar (Juara 1, 2, 3, atau Harapan 1) pada Papan Peringkat 6 Bulanan.',
    criteriaEn: 'Place in the Top 3 or Honorable Mention on the 6-Month Leaderboard.',
    check: (s) => Boolean(s.isSemesterTop4),
  },
  {
    tier: 5,
    id: 'pathway-incumbent',
    titleId: 'Petahana Agung 1 Tahun',
    titleEn: 'Annual Grand Incumbent',
    achievementType: 'Diploma',
    color: '#d97706',
    glow: 'rgba(245, 158, 11, 0.34)',
    criteria: 'Meraih takhta Peringkat #1 Tahunan dan bertahta di Grand Billboard sepanjang tahun berikutnya.',
    criteriaEn: 'Claim the #1 Annual Grand Incumbent throne and headline the Grand Billboard all next year.',
    check: (s) => Boolean(s.isAnnualIncumbent),
  },
]);

export function evaluatePathwayProgress(stats = {}) {
  const tiers = OB3_PATHWAY_TIERS.map((t) => ({
    ...t,
    earned: Boolean(t.check(stats)),
  }));
  const earnedCount = tiers.filter((t) => t.earned).length;
  const nextTier = tiers.find((t) => !t.earned) || null;
  return {
    tiers,
    earnedCount,
    totalCount: tiers.length,
    progressPct: Math.round((earnedCount / tiers.length) * 100),
    nextTier,
  };
}

// =========================================================================
// 1. BASE64URL & IEEE 802.3 CRC-32 UTILITIES (ZERO EXTERNAL DEPENDENCIES)
// =========================================================================
function b64uToBytes(str) {
  const clean = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = clean + '='.repeat((4 - (clean.length % 4)) % 4);
  if (typeof Buffer !== 'undefined') {
    return new Uint8Array(Buffer.from(pad, 'base64'));
  }
  const bin = atob(pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToUtf8(bytes) {
  return new TextDecoder('utf-8').decode(bytes);
}

function utf8ToBytes(str) {
  return new TextEncoder().encode(String(str ?? ''));
}

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function readUint32BE(arr, off) {
  return (((arr[off] << 24) | (arr[off + 1] << 16) | (arr[off + 2] << 8) | arr[off + 3]) >>> 0);
}

function writeUint32BE(arr, off, val) {
  arr[off] = (val >>> 24) & 0xff;
  arr[off + 1] = (val >>> 16) & 0xff;
  arr[off + 2] = (val >>> 8) & 0xff;
  arr[off + 3] = val & 0xff;
}

// =========================================================================
// 2. REAL 1EDTECH OPEN BADGES 3.0 PNG BINARY `iTXt` BAKING & UNBAKING!
// Spec: PNG `iTXt` chunk with keyword `openbadgecredential` inserted before `IEND`
// =========================================================================
const PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
const OB3_ITXT_KEYWORD = 'openbadgecredential';

function isPngBytes(u8) {
  if (!u8 || u8.length < 33) return false;
  for (let i = 0; i < 8; i++) {
    if (u8[i] !== PNG_SIG[i]) return false;
  }
  return true;
}

/**
 * Injects a genuine spec-compliant 1EdTech Open Badges 3.0 `iTXt` chunk (`openbadgecredential`)
 * directly into a PNG binary buffer right before the `IEND` chunk with valid CRC-32!
 */
export function bakeOb3IntoPngBytes(pngInput, compactJws) {
  const src = pngInput instanceof Uint8Array ? pngInput : new Uint8Array(pngInput);
  if (!isPngBytes(src)) throw new Error('Input is not a valid PNG file.');
  const payloadStr = String(compactJws || '').trim();
  if (!payloadStr) return src;

  // Locate IEND chunk
  let offset = 8;
  let iendOffset = -1;
  while (offset + 12 <= src.length) {
    const len = readUint32BE(src, offset);
    const type = String.fromCharCode(src[offset + 4], src[offset + 5], src[offset + 6], src[offset + 7]);
    if (type === 'IEND') {
      iendOffset = offset;
      break;
    }
    offset += 12 + len;
  }
  if (iendOffset < 0) throw new Error('PNG IEND chunk not found.');

  // Build iTXt chunk payload:
  // Keyword ("openbadgecredential") + 0x00 + CompFlag(0) + CompMethod(0) + LangTag("") + 0x00 + TransKeyword("") + 0x00 + UTF8 Text
  const kwBytes = utf8ToBytes(OB3_ITXT_KEYWORD);
  const textBytes = utf8ToBytes(payloadStr);
  const dataLen = kwBytes.length + 5 + textBytes.length;
  const chunk = new Uint8Array(12 + dataLen);

  writeUint32BE(chunk, 0, dataLen);
  chunk[4] = 105; // 'i'
  chunk[5] = 84;  // 'T'
  chunk[6] = 88;  // 'X'
  chunk[7] = 116; // 't'
  chunk.set(kwBytes, 8);
  const metaStart = 8 + kwBytes.length;
  chunk[metaStart] = 0;     // null terminator after keyword
  chunk[metaStart + 1] = 0; // compression flag = uncompressed
  chunk[metaStart + 2] = 0; // compression method = 0
  chunk[metaStart + 3] = 0; // empty language tag + null
  chunk[metaStart + 4] = 0; // empty translated keyword + null
  chunk.set(textBytes, metaStart + 5);

  const crcVal = crc32(chunk.subarray(4, 8 + dataLen));
  writeUint32BE(chunk, 8 + dataLen, crcVal);

  // Concatenate: [0..iendOffset) + chunk + [iendOffset..end)
  const out = new Uint8Array(src.length + chunk.length);
  out.set(src.subarray(0, iendOffset), 0);
  out.set(chunk, iendOffset);
  out.set(src.subarray(iendOffset), iendOffset + chunk.length);
  return out;
}

/**
 * Extracts an embedded Open Badges 3.0 `openbadgecredential` JWS or JSON-LD from ANY PNG binary!
 */
export function extractOb3FromPngBytes(pngInput) {
  const src = pngInput instanceof Uint8Array ? pngInput : new Uint8Array(pngInput);
  if (!isPngBytes(src)) return null;

  let offset = 8;
  while (offset + 12 <= src.length) {
    const len = readUint32BE(src, offset);
    const type = String.fromCharCode(src[offset + 4], src[offset + 5], src[offset + 6], src[offset + 7]);
    const dataStart = offset + 8;
    const dataEnd = dataStart + len;
    if (dataEnd + 4 > src.length) break;

    if (type === 'iTXt' && len > 20) {
      const data = src.subarray(dataStart, dataEnd);
      const nul1 = data.indexOf(0);
      if (nul1 > 0) {
        const kw = bytesToUtf8(data.subarray(0, nul1));
        if (kw === OB3_ITXT_KEYWORD || kw === 'openbadges') {
          const compFlag = data[nul1 + 1];
          if (compFlag === 0) {
            const nul2 = data.indexOf(0, nul1 + 3); // end of language tag
            const nul3 = nul2 >= 0 ? data.indexOf(0, nul2 + 1) : -1; // end of translated keyword
            if (nul3 >= 0) {
              const text = bytesToUtf8(data.subarray(nul3 + 1)).trim();
              if (text) return { keyword: kw, payload: text };
            }
          }
        }
      }
    }
    if (type === 'IEND') break;
    offset += 12 + len;
  }
  return null;
}

// =========================================================================
// 3. SERVER-SIDE ES256 ISSUANCE & LIVE/OFFLINE CRYPTOGRAPHIC VERIFICATION
// =========================================================================
function getIssuerEndpoint() {
  const cfg = getSupabaseConfig();
  const base = (cfg?.url || 'https://stauyohvqlridoylzxjb.supabase.co').replace(/\/+$/, '');
  return {
    endpoint: `${base}/functions/v1/ob3-issuer`,
    apikey: cfg?.publishableKey || 'sb_publishable_QUpkRYIHBgfP__dl5zp7hg_KF3WtrQq',
  };
}

export async function issueSignedOb3Credential(payload) {
  const { endpoint, apikey } = getIssuerEndpoint();
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok || !data?.ok) {
      return { ok: false, error: data?.error || `HTTP ${res.status}` };
    }
    return data;
  } catch (err) {
    return { ok: false, error: String(err?.message || err) };
  }
}

export async function fetchLiveOb3CredentialByCode(rawCode) {
  const code = String(rawCode || '').trim().toUpperCase();
  const { endpoint } = getIssuerEndpoint();
  try {
    const res = await fetch(`${endpoint}?action=verify&code=${encodeURIComponent(code)}`);
    if (!res.ok) return { ok: false, found: false };
    return await res.json();
  } catch {
    return { ok: false, found: false };
  }
}

/**
 * Pure Web Crypto API (ECDSA P-256 / ES256) Offline Signature Verification!
 * Verifies ANY Open Badges 3.0 Compact JWS against the Issuer's Public Key (`/.well-known/did.json`).
 * Returns `{ valid, tampered, header, credential, reason }` — catches even 1-character forgery!
 */
export async function verifyOb3CompactJws(compactJws, publicJwk = OB3_EMBEDDED_PUBLIC_JWK) {
  const raw = String(compactJws || '').trim();
  const parts = raw.split('.');
  if (parts.length !== 3) {
    return { valid: false, tampered: true, reason: 'Format JWS tidak lengkap (harus header.payload.signature).' };
  }

  const [hB64, pB64, sB64] = parts;
  let header = null;
  let credential = null;
  try {
    header = JSON.parse(bytesToUtf8(b64uToBytes(hB64)));
    credential = JSON.parse(bytesToUtf8(b64uToBytes(pB64)));
  } catch {
    return { valid: false, tampered: true, reason: 'Payload JSON-LD di dalam kredensial rusak atau tidak valid.' };
  }

  if (header?.alg !== 'ES256') {
    return { valid: false, tampered: true, header, credential, reason: `Algoritma kriptografi tidak dikenal (${header?.alg}).` };
  }

  try {
    const keyObj = await globalThis.crypto.subtle.importKey(
      'jwk',
      publicJwk || OB3_EMBEDDED_PUBLIC_JWK,
      { name: 'ECDSA', namedCurve: 'P-256' },
      false,
      ['verify']
    );
    const sigBytes = b64uToBytes(sB64);
    const signingInput = utf8ToBytes(`${hB64}.${pB64}`);
    const ok = await globalThis.crypto.subtle.verify(
      { name: 'ECDSA', hash: { name: 'SHA-256' } },
      keyObj,
      sigBytes,
      signingInput
    );
    return {
      valid: ok,
      tampered: !ok,
      header,
      credential,
      issuerDid: credential?.issuer?.id || OB3_ISSUER_DID,
      algorithm: 'ECDSA P-256 (ES256 / SHA-256)',
      reason: ok
        ? 'Tanda tangan kriptografi ECDSA P-256 VALID! Kredensial 100% asli diterbitkan oleh ASTRA NASKAH dan belum pernah diubah 1 karakter pun.'
        : 'PERINGATAN KEAMANAN: Tanda tangan kriptografi GAGAL! Isi nama, skor, atau tanggal pada file ini telah dimodifikasi atau dipalsukan.',
    };
  } catch (err) {
    return { valid: false, tampered: true, header, credential, reason: `Gagal verifikasi Web Crypto: ${err?.message || err}` };
  }
}

/**
 * Verifies an uploaded `.png` (Baked OB3 Certificate) OR `.json`/`.ob3.json` (W3C Verifiable Credential)
 * completely offline in the browser!
 */
export async function verifyUploadedCredentialBytes(bytes, fileName = '') {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  // Case 1: Baked PNG image!
  if (isPngBytes(u8)) {
    const extracted = extractOb3FromPngBytes(u8);
    if (!extracted) {
      return {
        ok: false,
        sourceType: 'PNG',
        valid: false,
        tampered: false,
        reason: `File PNG "${fileName}" tidak memuat metadata Open Badges 3.0 (chunk iTXt openbadgecredential). Pastikan Anda mengunggah Piagam PNG resmi berstandar OB 3.0 dari Astra Naskah.`,
      };
    }
    const v = await verifyOb3CompactJws(extracted.payload);
    return { ok: true, sourceType: 'Baked PNG (OB 3.0 iTXt)', fileName, jws: extracted.payload, ...v };
  }

  // Case 2: JSON-LD / JWS file!
  const text = bytesToUtf8(u8).trim();
  if (text.startsWith('{')) {
    try {
      const obj = JSON.parse(text);
      const jws = obj?.proof?.jws || obj?.jws || obj?.ob3_jws || '';
      if (jws) {
        const v = await verifyOb3CompactJws(jws);
        return { ok: true, sourceType: 'W3C Verifiable Credential JSON-LD', fileName, jws, ...v };
      }
      return {
        ok: false,
        sourceType: 'JSON',
        valid: false,
        tampered: false,
        reason: 'File JSON tidak mengandung bukti tanda tangan kriptografi (proof.jws).',
      };
    } catch {
      return { ok: false, sourceType: 'Unknown', valid: false, tampered: true, reason: 'Format file JSON rusak.' };
    }
  }

  // Case 3: Raw Compact JWS string
  if (text.split('.').length === 3) {
    const v = await verifyOb3CompactJws(text);
    return { ok: true, sourceType: 'Compact JWS (ES256)', fileName, jws: text, ...v };
  }

  return {
    ok: false,
    sourceType: 'Unknown',
    valid: false,
    tampered: false,
    reason: 'Format file tidak didukung. Unggah Piagam PNG resmi (.png) atau file Kredensial OB 3.0 (.ob3.json).',
  };
}

// =========================================================================
// 4. LINKEDIN "ADD TO PROFILE" & W3C JSON-LD WALLET EXPORT
// =========================================================================
export function buildLinkedInAddCertificationUrl({
  achievementName = 'Astra Naskah Islamic & Tauhid Distinction',
  credentialCode = 'AN-Q-000000',
  issuedAtIso = new Date().toISOString(),
  verificationUrl = '',
}) {
  const dt = new Date(issuedAtIso);
  const year = Number.isFinite(dt.getTime()) ? dt.getFullYear() : new Date().getFullYear();
  const month = Number.isFinite(dt.getTime()) ? dt.getMonth() + 1 : new Date().getMonth() + 1;
  const certUrl = verificationUrl || `${OB3_ISSUER_URL}/?verify=${encodeURIComponent(credentialCode)}`;
  const params = new URLSearchParams({
    startTask: 'CERTIFICATION_NAME',
    name: achievementName,
    organizationName: 'ASTRA NASKAH',
    issueYear: String(year),
    issueMonth: String(month),
    certUrl,
    certId: credentialCode,
  });
  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function buildOb3WalletJsonEnvelope({ credential, jws, issuerDid = OB3_ISSUER_DID, kid = OB3_ISSUER_KEY_ID }) {
  return {
    ...credential,
    proof: {
      type: 'JsonWebSignature2020',
      created: credential?.validFrom || new Date().toISOString(),
      proofPurpose: 'assertionMethod',
      verificationMethod: kid,
      cryptosuite: 'ES256',
      jws,
      issuerDid,
    },
  };
}

export function downloadOb3JsonLdFile(envelope, fileName = 'Astra-Naskah-Credential.ob3.json') {
  const blob = new Blob([JSON.stringify(envelope, null, 2)], { type: 'application/ld+json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
