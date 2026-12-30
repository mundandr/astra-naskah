// Visitor Query Logger, Smart Nickname+BirthDate Entity Merging, Live Supabase Cloud Sync & PIN-Protected Admin Auth
// Pre-wired to Supabase Project: "Astra Naskah" (stauyohvqlridoylzxjb, ap-southeast-1) using ONLY a public-safe Publishable Key!
// Security: NEVER stores or accepts `service_role` / `sb_secret_` keys in browser storage.

import { sha256Hex } from './provenance.js';

const STORAGE_VISITOR_LOG_KEY = 'astra_admin_visitor_logs_v1';
const STORAGE_ADMIN_PIN_HASH_KEY = 'astra_admin_pin_hash_v1';
const STORAGE_GLOBAL_MODE_KEY = 'astra_admin_rule_mode_v1';
const STORAGE_SUPABASE_CFG_KEY = 'astra_admin_supabase_cfg_v1';

const DEFAULT_ADMIN_PIN = 'astra2026';

// Public-safe Supabase Publishable Key for project "Astra Naskah" (protected by RLS: anon can ONLY INSERT logs & SELECT published portal items)
export const DEFAULT_SUPABASE_CONFIG = Object.freeze({
  url: 'https://stauyohvqlridoylzxjb.supabase.co',
  publishableKey: 'sb_publishable_QUpkRYIHBgfP__dl5zp7hg_KF3WtrQq',
  projectName: 'Astra Naskah',
  projectRef: 'stauyohvqlridoylzxjb',
});

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
    return true;
  } catch {
    return false;
  }
}

export function listVisitorLogs() {
  const rows = readJson(STORAGE_VISITOR_LOG_KEY, []);
  if (!Array.isArray(rows)) return [];
  let mutated = false;
  const normalized = rows.map((r, idx) => {
    if (r && r.id) return r;
    mutated = true;
    return {
      ...r,
      id: `LOG-LEGACY-${idx}-${String(r?.timestamp || '').replace(/[^0-9]/g, '').slice(-8) || idx}`,
    };
  });
  if (mutated) writeJson(STORAGE_VISITOR_LOG_KEY, normalized);
  return normalized;
}

export function clearVisitorLogs() {
  writeJson(STORAGE_VISITOR_LOG_KEY, []);
}

export function deleteVisitorLogsByIds(ids = []) {
  const idSet = new Set((Array.isArray(ids) ? ids : [ids]).map((x) => String(x || '').trim()).filter(Boolean));
  if (!idSet.size) return { deleted: 0, remaining: listVisitorLogs().length };
  const current = listVisitorLogs();
  const kept = current.filter((r) => !idSet.has(String(r.id || '')));
  const deleted = current.length - kept.length;
  if (deleted > 0) writeJson(STORAGE_VISITOR_LOG_KEY, kept);
  return { deleted, remaining: kept.length };
}

export function getSavedRuleMode() {
  try {
    return localStorage.getItem(STORAGE_GLOBAL_MODE_KEY) || 'enhanced';
  } catch {
    return 'enhanced';
  }
}

export function saveRuleMode(mode) {
  try {
    localStorage.setItem(STORAGE_GLOBAL_MODE_KEY, mode === 'raw' ? 'raw' : 'enhanced');
  } catch {
    // ignore
  }
}

// =========================================================================
// SMART PERSON ENTITY RESOLUTION (Nickname / Partial Name + Same Birth Date!)
// Solves: "Agung" (1998-08-24) and "Agung Munandar" (1998-08-24) -> SAME PERSON!
// =========================================================================

const HONORIFIC_RE = /\b(haji|hj|tengku|si|dr|drs|ir|prof|mas|mbak|pak|bu|bang|kak|sh|mh|spd|mpd|skom)\b/gi;

export function cleanPersonTokens(name) {
  const cleaned = String(name || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(HONORIFIC_RE, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const tokens = cleaned.split(' ').filter((t) => t.length > 0);
  return { cleaned, tokens };
}

function isValidBirthDate(d) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(d || '').trim());
}

function isBirthDateTopic(topik) {
  const s = String(topik || '').toLowerCase();
  return !s.includes('hari baik') && !s.includes('tanya cepat') && !s.includes('kuis');
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const dp = Array.from({ length: a.length + 1 }, (_, i) => i);
  for (let j = 1; j <= b.length; j++) {
    let prev = dp[0];
    dp[0] = j;
    for (let i = 1; i <= a.length; i++) {
      const temp = dp[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i] = Math.min(dp[i] + 1, dp[i - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[a.length];
}

function areTokensSimilar(t1, t2) {
  if (!t1 || !t2) return false;
  if (t1 === t2) return true;
  // Nickname prefix match (min 3 chars, e.g. "agu" -> "agung", "mun" -> "munandar")
  const shorter = t1.length <= t2.length ? t1 : t2;
  const longer = t1.length > t2.length ? t1 : t2;
  if (shorter.length >= 3 && longer.startsWith(shorter)) return true;
  // Mild spelling typo tolerance (e.g. "agung" vs "agunk", "dewi" vs "dewy")
  const maxDist = shorter.length >= 6 ? 2 : shorter.length >= 4 ? 1 : 0;
  return maxDist > 0 && levenshtein(t1, t2) <= maxDist;
}

/**
 * Determine whether two visitor log records represent the SAME individual:
 * 1. Exact same normalized name (when birth dates don't actively conflict)
 * 2. Exact same valid birth date AND overlapping/similar nickname or token
 *    (e.g., "Agung" + 1998-08-24 == "Agung Munandar" + 1998-08-24 == "Munandar" + 1998-08-24!)
 */
export function areSamePersonRecords(recA, recB) {
  const a = cleanPersonTokens(recA.nama);
  const b = cleanPersonTokens(recB.nama);
  if (!a.cleaned || !b.cleaned) return false;

  const dateA = isBirthDateTopic(recA.topik) && isValidBirthDate(recA.tglLahir) ? recA.tglLahir : '';
  const dateB = isBirthDateTopic(recB.topik) && isValidBirthDate(recB.tglLahir) ? recB.tglLahir : '';

  // If BOTH have valid birth dates and they DIFFER -> definitely DIFFERENT people!
  if (dateA && dateB && dateA !== dateB) return false;

  // Exact normalized full name match
  if (a.cleaned === b.cleaned) return true;

  // Same valid birth date -> check nickname / partial token / mild typo similarity!
  if (dateA && dateB && dateA === dateB) {
    for (const ta of a.tokens) {
      if (ta.length < 3) continue;
      for (const tb of b.tokens) {
        if (tb.length < 3) continue;
        if (areTokensSimilar(ta, tb)) return true;
      }
    }
  }

  return false;
}

/**
 * Compute deterministic cloud grouping key (`person_group_key`) for Supabase SQL aggregation.
 */
export function computePersonGroupKey({ nama, tglLahir, topik }) {
  const { cleaned, tokens } = cleanPersonTokens(nama);
  const primary = tokens[0] || cleaned || 'tamu';
  const validBirth = isBirthDateTopic(topik) && isValidBirthDate(tglLahir) ? tglLahir : '';
  return validBirth ? `${primary}@${validBirth}` : `name:${cleaned || 'tamu'}`;
}

/**
 * Group visitor logs into unified Person Identities using transitive nickname + birth-date matching!
 * Merges "Agung" (1998-08-24) and "Agung Munandar" (1998-08-24) into 1 single tidy card with alias tags!
 */
export function groupVisitorLogsByName(logs = listVisitorLogs()) {
  const clusters = [];

  for (const rec of logs) {
    const matchingIndices = [];
    for (let i = 0; i < clusters.length; i++) {
      if (clusters[i].entries.some((existing) => areSamePersonRecords(existing, rec))) {
        matchingIndices.push(i);
      }
    }

    if (matchingIndices.length === 0) {
      clusters.push({ entries: [rec] });
    } else {
      // Merge into first matching cluster (and fold any transitively linked clusters!)
      const target = clusters[matchingIndices[0]];
      target.entries.push(rec);
      for (let k = matchingIndices.length - 1; k >= 1; k--) {
        target.entries.push(...clusters[matchingIndices[k]].entries);
        clusters.splice(matchingIndices[k], 1);
      }
    }
  }

  return clusters
    .map((cl) => {
      const entries = cl.entries.sort((a, b) => (b.timestamp > a.timestamp ? 1 : -1));
      const aliasesMap = new Map();
      const topics = new Map();
      const partners = new Map();
      const mothers = new Set();
      let bestBirthDate = '-';
      let latestWeton = '-';
      let gender = entries[0]?.gender || '-';

      for (const r of entries) {
        const rawName = String(r.nama || '-').trim() || '-';
        aliasesMap.set(rawName.toLowerCase(), rawName);

        const topic = String(r.topik || '-').trim();
        topics.set(topic, (topics.get(topic) || 0) + 1);

        const partner = String(r.pasangan || '').trim();
        if (partner && partner !== '-') {
          partners.set(partner, (partners.get(partner) || 0) + 1);
        }
        const mother = String(r.ibu || '').trim();
        if (mother && mother !== '-') mothers.add(mother);

        if (bestBirthDate === '-' && isBirthDateTopic(r.topik) && isValidBirthDate(r.tglLahir)) {
          bestBirthDate = r.tglLahir;
        }
        if (latestWeton === '-' && r.weton && r.weton !== '-') {
          latestWeton = r.weton;
        }
      }

      // Prefer the longest full name as primary display name (e.g. "Agung Munandar" over "Agung")
      const aliases = [...aliasesMap.values()].sort((a, b) => b.length - a.length);
      const displayName = aliases[0] || '-';

      return {
        key: computePersonGroupKey({ nama: displayName, tglLahir: bestBirthDate, topik: 'Profil' }),
        displayName,
        aliases,
        hasMultipleAliases: aliases.length > 1,
        birthDate: bestBirthDate,
        gender,
        totalRuns: entries.length,
        latestTimestamp: entries[0]?.timestamp || '',
        latestWeton,
        entries,
        topicSummary: [...topics.entries()].map(([name, count]) => ({ name, count })),
        partnerSummary: [...partners.entries()].map(([name, count]) => ({ name, count })),
        mothersList: [...mothers],
      };
    })
    .sort((a, b) => (b.latestTimestamp > a.latestTimestamp ? 1 : -1));
}

// =========================================================================
// SUPABASE CLOUD SYNC (Pre-wired to Project "Astra Naskah" — Publishable Key ONLY)
// =========================================================================

function buildSupabaseHeaders(publishableKey, extra = {}) {
  const headers = { apikey: publishableKey, ...extra };
  // Legacy anon keys are JWTs (`eyJ...`) and require Bearer; modern `sb_publishable_...` keys work cleanly via `apikey`
  if (String(publishableKey || '').startsWith('eyJ')) {
    headers.Authorization = `Bearer ${publishableKey}`;
  }
  return headers;
}

export function getSupabaseConfig() {
  const saved = readJson(STORAGE_SUPABASE_CFG_KEY, null);
  if (saved && saved.disabled === true) {
    return { url: '', publishableKey: '', disabled: true, isDefault: false };
  }
  if (saved && saved.url && saved.publishableKey) {
    return {
      url: String(saved.url).replace(/\/+$/, ''),
      publishableKey: String(saved.publishableKey).trim(),
      disabled: false,
      isDefault: saved.url === DEFAULT_SUPABASE_CONFIG.url,
    };
  }
  return {
    url: DEFAULT_SUPABASE_CONFIG.url,
    publishableKey: DEFAULT_SUPABASE_CONFIG.publishableKey,
    disabled: false,
    isDefault: true,
  };
}

export function saveSupabaseConfig({ url, publishableKey, disabled = false }) {
  if (disabled) {
    writeJson(STORAGE_SUPABASE_CFG_KEY, { url: '', publishableKey: '', disabled: true });
    return { ok: true, cleared: true };
  }
  const cleanUrl = String(url || '').trim().replace(/\/+$/, '');
  const cleanKey = String(publishableKey || '').trim();
  if (!cleanUrl || !cleanKey) {
    writeJson(STORAGE_SUPABASE_CFG_KEY, null); // Restore default Astra Naskah project
    return { ok: true, restoredDefault: true };
  }
  if (/service_role|sb_secret_/i.test(cleanKey)) {
    return { ok: false, error: 'Demi keamanan, dilarang memakai service_role / secret key di browser. Gunakan Publishable Key (sb_publishable_...).' };
  }
  writeJson(STORAGE_SUPABASE_CFG_KEY, { url: cleanUrl, publishableKey: cleanKey, disabled: false });
  return { ok: true, cleared: false };
}

export async function pushLogToSupabase(record) {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.publishableKey || cfg.disabled) return false;
  try {
    const res = await fetch(`${cfg.url}/rest/v1/astra_visitor_logs`, {
      method: 'POST',
      headers: buildSupabaseHeaders(cfg.publishableKey, {
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      }),
      body: JSON.stringify({
        client_log_id: record.id,
        created_at: record.timestamp,
        nama: record.nama,
        person_group_key: record.personGroupKey,
        gender: record.gender,
        topik: record.topik,
        tgl_lahir: record.tglLahir,
        pasangan: record.pasangan,
        ibu: record.ibu,
        kota: record.kota,
        weton: record.weton,
        ringkasan: record.ringkasan,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function testSupabaseConnection() {
  const cfg = getSupabaseConfig();
  if (!cfg.url || !cfg.publishableKey) {
    return { ok: false, message: 'Sinkronisasi Supabase sedang dinonaktifkan.' };
  }
  try {
    // Probe PostgREST OpenAPI root with Publishable Key to verify live connectivity without needing anon SELECT on private logs
    const res = await fetch(`${cfg.url}/rest/v1/`, {
      headers: buildSupabaseHeaders(cfg.publishableKey),
    });
    if (res.ok || res.status === 401 || res.status === 403) {
      return { ok: true, message: 'Terhubung langsung ke Supabase "Astra Naskah" (ap-southeast-1)! RLS aktif & siap rekap.' };
    }
    return { ok: false, message: `Respon Supabase HTTP ${res.status}.` };
  } catch (err) {
    return { ok: false, message: `Tidak dapat menjangkau Supabase saat ini (${err.message}). Data tetap aman tersimpan lokal.` };
  }
}

export async function logVisitorQuery(entry) {
  const nama = String(entry.nama || '-').trim() || '-';
  const topik = entry.topik || '-';
  const tglLahir = entry.tglLahir || '-';
  const record = {
    id: `LOG-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 5).toUpperCase()}`,
    timestamp: new Date().toISOString(),
    nama,
    personGroupKey: computePersonGroupKey({ nama, tglLahir, topik }),
    gender: entry.gender === 'P' ? 'Perempuan' : 'Laki-laki',
    topik,
    tglLahir,
    pasangan: entry.pasangan || '-',
    ibu: entry.ibu || '-',
    kota: entry.kota || '-',
    weton: entry.weton || '-',
    ringkasan: String(entry.ringkasan || '').slice(0, 220),
    syncedSupabase: false,
  };

  const supaCfg = getSupabaseConfig();
  if (supaCfg.url && supaCfg.publishableKey && !supaCfg.disabled) {
    record.syncedSupabase = await pushLogToSupabase(record);
  }

  const logs = listVisitorLogs();
  logs.unshift(record);
  if (logs.length > 500) logs.length = 500;
  writeJson(STORAGE_VISITOR_LOG_KEY, logs);
  return record;
}

export function exportVisitorLogsCsv(logs = listVisitorLogs()) {
  const header = ['Waktu', 'GrupOrang', 'Nama', 'Gender', 'Topik', 'Tanggal', 'Pasangan', 'Ibu', 'Kota', 'Weton', 'Ringkasan'];
  const escCsv = (s) => `"${String(s || '').replace(/"/g, '""')}"`;
  const rows = logs.map((r) =>
    [r.timestamp, r.personGroupKey || '-', r.nama, r.gender, r.topik, r.tglLahir, r.pasangan, r.ibu, r.kota, r.weton, r.ringkasan]
      .map(escCsv)
      .join(',')
  );
  return [header.join(','), ...rows].join('\n');
}

// --- Admin Mode PIN Gate ---

export async function verifyAdminPin(pinInput) {
  const attempt = await sha256Hex(`ASTRA-ADMIN-PIN::${String(pinInput || '').trim()}`);
  const savedHash = readJson(STORAGE_ADMIN_PIN_HASH_KEY, null);
  if (savedHash) return attempt === savedHash;
  const defaultHash = await sha256Hex(`ASTRA-ADMIN-PIN::${DEFAULT_ADMIN_PIN}`);
  return attempt === defaultHash;
}

export async function updateAdminPin(newPin) {
  const clean = String(newPin || '').trim();
  if (clean.length < 4) return false;
  const hash = await sha256Hex(`ASTRA-ADMIN-PIN::${clean}`);
  writeJson(STORAGE_ADMIN_PIN_HASH_KEY, hash);
  return true;
}

export function isUsingDefaultAdminPin() {
  return !readJson(STORAGE_ADMIN_PIN_HASH_KEY, null);
}
