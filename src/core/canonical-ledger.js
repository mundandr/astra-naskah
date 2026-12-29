// Core Canonical Name Registry & AI Training Dataset Vault
// Solves: "data terekam untuk pelatihan AI agar ndak silap nama yang sama berbeda hasil"
// Guarantees 100% deterministic orthography lock + SHA-256 fingerprint + JSONL export.

import { deterministicHash, sha256Hex, stableStringify } from './provenance.js';
import { normalizeNameKey, latinToJawi, latinToTajulArabic, parseAksaraJawaNglegena } from './transliteration.js';

const STORAGE_PROFILES_KEY = 'kitab_vault_canonical_profiles_v1';
const STORAGE_RECORDS_KEY = 'kitab_vault_ai_records_v1';
const STORAGE_PASSPHRASE_KEY = 'kitab_vault_passphrase_hash_v1';

function readStorage(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    if (typeof localStorage === 'undefined') return false;
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Retrieve all locked canonical person profiles (keyed by normalized Latin name).
 */
export function listCanonicalProfiles() {
  return readStorage(STORAGE_PROFILES_KEY, {});
}

/**
 * Look up a canonical profile by Latin name.
 */
export function getCanonicalProfile(latinName) {
  const key = normalizeNameKey(latinName);
  if (!key) return null;
  const map = listCanonicalProfiles();
  return map[key] || null;
}

/**
 * Resolve & check a name against the Canonical Registry.
 * If the name was previously locked, detects whether the user's current Jawi/Aksara
 * matches or drifts from the locked canonical orthography!
 */
export function checkCanonicalConsistency({ latinName, jawiOverride, tajulOverride, aksaraOverride }) {
  const key = normalizeNameKey(latinName);
  const existing = key ? getCanonicalProfile(key) : null;

  const autoJawi = latinToJawi(jawiOverride || latinName);
  const autoTajul = latinToTajulArabic(tajulOverride || latinName);
  const autoAksara = parseAksaraJawaNglegena(aksaraOverride || latinName);

  const proposedJawi = jawiOverride ? jawiOverride.trim() : (existing ? existing.jawiScript : autoJawi.script);
  const proposedTajul = tajulOverride
    ? tajulOverride.trim()
    : (existing && existing.tajulScript ? existing.tajulScript : autoTajul.script);
  const proposedAksaraKeys = aksaraOverride
    ? parseAksaraJawaNglegena(aksaraOverride).keys
    : (existing ? existing.aksaraKeys : autoAksara.keys);

  let driftWarning = null;
  if (existing) {
    const jawiDiff = jawiOverride && jawiOverride.trim() !== existing.jawiScript;
    const aksaraDiff =
      aksaraOverride &&
      proposedAksaraKeys.join(',') !== (existing.aksaraKeys || []).join(',');
    if (jawiDiff || aksaraDiff) {
      driftWarning = {
        message: `Deteksi Drift Nama "${existing.latinName}": ejaan berbeda dari rekaman kanonik terkunci!`,
        lockedJawi: existing.jawiScript,
        lockedAksara: (existing.aksaraKeys || []).join(', '),
        attemptedJawi: proposedJawi,
        attemptedAksara: proposedAksaraKeys.join(', '),
      };
    }
  }

  return {
    key,
    isLocked: Boolean(existing),
    lockedProfile: existing,
    effectiveJawi: proposedJawi,
    effectiveTajul: proposedTajul,
    tajulAdapted: !tajulOverride && Boolean(autoTajul.adaptedFromJawi),
    effectiveAksaraKeys: proposedAksaraKeys,
    jawiMethod: existing && !jawiOverride ? 'canonical-locked' : autoJawi.method,
    tajulMethod: existing && existing.tajulScript && !tajulOverride ? 'canonical-locked' : autoTajul.method,
    aksaraMethod: existing && !aksaraOverride ? 'canonical-locked' : autoAksara.method,
    driftWarning,
  };
}

/**
 * Lock (or explicitly update) a person's canonical orthography so future queries
 * for the same name ALWAYS produce bit-for-bit identical results.
 */
export function lockCanonicalProfile({ latinName, jawiScript, aksaraKeys, motherName, motherJawi, gender, birthDate, birthTime, city }) {
  const key = normalizeNameKey(latinName);
  if (!key) return null;
  const profiles = listCanonicalProfiles();
  const entry = {
    key,
    latinName: latinName.trim(),
    jawiScript: (jawiScript || latinToJawi(latinName).script).trim(),
    aksaraKeys: Array.isArray(aksaraKeys) ? aksaraKeys : parseAksaraJawaNglegena(latinName).keys,
    motherName: (motherName || '').trim(),
    motherJawi: (motherJawi || (motherName ? latinToJawi(motherName).script : '')).trim(),
    gender: gender || 'L',
    birthDate: birthDate || '',
    birthTime: birthTime || '12:00',
    city: city || 'Yogyakarta',
    fingerprint: deterministicHash({
      key,
      jawiScript: (jawiScript || '').trim(),
      aksaraKeys,
      motherJawi: (motherJawi || '').trim(),
      gender,
      birthDate,
      birthTime,
    }),
    updatedAt: new Date().toISOString(),
  };
  profiles[key] = entry;
  writeStorage(STORAGE_PROFILES_KEY, profiles);
  return entry;
}

export function deleteCanonicalProfile(key) {
  const profiles = listCanonicalProfiles();
  delete profiles[key];
  writeStorage(STORAGE_PROFILES_KEY, profiles);
}

/**
 * List all saved deterministic AI Training Records.
 */
export function listTrainingRecords() {
  return readStorage(STORAGE_RECORDS_KEY, []);
}

/**
 * Record a complete multi-kitab deterministic calculation snapshot for AI Training / Grounding.
 * Deduplicates by `deterministicHash` so the exact same input+mode produces one canonical verified record,
 * and flags `verifiedConsistent: true` when re-computed identically!
 */
export async function saveTrainingRecord({ inputSnapshot, mode, outputs }) {
  const canonicalPayload = {
    engineVersion: '1.0.0',
    mode,
    input: inputSnapshot,
  };
  const inputHash = await sha256Hex(canonicalPayload);
  const outputHash = await sha256Hex(outputs);

  const records = listTrainingRecords();
  const existingIdx = records.findIndex((r) => r.inputHash === inputHash);

  const record = {
    id: `REC-${deterministicHash(inputHash).slice(6, 14)}`,
    recordedAt: new Date().toISOString(),
    engineVersion: '1.0.0',
    mode,
    inputHash,
    outputHash,
    consistencyStatus:
      existingIdx >= 0
        ? records[existingIdx].outputHash === outputHash
          ? 'VERIFIED_IDENTICAL'
          : 'ENGINE_UPDATED_DIFF'
        : 'NEW_CANONICAL_RECORD',
    input: inputSnapshot,
    outputs,
  };

  if (existingIdx >= 0) {
    records[existingIdx] = record;
  } else {
    records.unshift(record);
    // Keep up to 500 clean records in localStorage
    if (records.length > 500) records.length = 500;
  }
  writeStorage(STORAGE_RECORDS_KEY, records);
  return record;
}

export function clearTrainingRecords() {
  writeStorage(STORAGE_RECORDS_KEY, []);
}

/**
 * Export recorded corpus as OpenAI / Gemini / Llama-compatible JSONL training file.
 * Each line is a self-contained deterministic prompt/completion + full citation & badge ground truth.
 */
export function exportTrainingJsonl(records = listTrainingRecords()) {
  const lines = records.map((rec) => {
    const trainingRow = {
      id: rec.id,
      engine_version: rec.engineVersion,
      deterministic_input_hash: rec.inputHash,
      deterministic_output_hash: rec.outputHash,
      rule_mode: rec.mode,
      canonical_input: rec.input,
      system_instruction:
        'Gunakan aturan terisolasi dari 3 kitab (Bintang Dua Belas, Tajul Muluk, Betaljemur Adammakna) tanpa mencampur ketentuan antar-kitab. Wajib sertakan badge provenance dan sitasi halaman.',
      user_query: `Analisis lengkap untuk ${rec.input.latinName} (Jawi: ${rec.input.jawiScript}, Aksara: ${(rec.input.aksaraKeys || []).join('-')}), Ibu: ${rec.input.motherName || '-'} (${rec.input.motherJawi || '-'}), Gender: ${rec.input.gender}, Lahir: ${rec.input.birthDate} ${rec.input.birthTime}, Mode: ${rec.mode}.`,
      ground_truth_outputs: rec.outputs,
    };
    return stableStringify(trainingRow);
  });
  return lines.join('\n');
}

// --- Optional Client-Side Secret Passphrase Gate ($0 Netlify Private Vault) ---

export function hasPassphraseGate() {
  return Boolean(readStorage(STORAGE_PASSPHRASE_KEY, null));
}

export async function setPassphraseGate(passphrase) {
  if (!passphrase || !passphrase.trim()) {
    writeStorage(STORAGE_PASSPHRASE_KEY, null);
    return false;
  }
  const hash = await sha256Hex(`KITAB-SECRET-SALT::${passphrase.trim()}`);
  writeStorage(STORAGE_PASSPHRASE_KEY, hash);
  return true;
}

export async function verifyPassphraseGate(passphrase) {
  const saved = readStorage(STORAGE_PASSPHRASE_KEY, null);
  if (!saved) return true;
  const attempt = await sha256Hex(`KITAB-SECRET-SALT::${String(passphrase || '').trim()}`);
  return attempt === saved;
}
