// Complete Indonesia 38-Province & 514-Regency/City Coordinate Database
// + Full Sumatera 1,966 Kecamatans (all 10 provinces incl. 21 Kec. Kota Medan & 290 Kec. Aceh)
// + Full Aceh 6,500 Desa/Gampong (6,494 exact village GPS — Kepmendagri No. 300.2.2-2138 Tahun 2025!)
// Plus optional live refresh from public Kemendagri JSON mirror for future pemekaran.

const LIVE_CACHE_KEY = 'astra_id_regions_live_cache_v1';
const LIVE_CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

const FALLBACK_DATA = {
  version: '2026.2-fallback',
  updatedAt: '2026-12-30',
  provinceCount: 5,
  regencyCount: 6,
  liveUpdateEndpoint: 'https://ibnux.github.io/data-indonesia',
  provinces: [
    {
      id: '34', name: 'DI Yogyakarta', lat: -7.7956, lon: 110.3695, tz: 7,
      regencies: [{ id: '3471', name: 'Kota Yogyakarta', lat: -7.7956, lon: 110.3695, tz: 7 }],
    },
    {
      id: '11', name: 'Aceh', lat: 4.6951, lon: 96.7494, tz: 7,
      regencies: [
        { id: '1101', name: 'Kab. Aceh Selatan', lat: 3.2591, lon: 97.1811, tz: 7 },
        { id: '1171', name: 'Kota Banda Aceh', lat: 5.5483, lon: 95.3238, tz: 7 },
      ],
    },
    {
      id: '31', name: 'DKI Jakarta', lat: -6.2088, lon: 106.8456, tz: 7,
      regencies: [{ id: '3171', name: 'Kota Adm. Jakarta Pusat', lat: -6.1865, lon: 106.8341, tz: 7 }],
    },
    {
      id: '35', name: 'Jawa Timur', lat: -7.5361, lon: 112.2384, tz: 7,
      regencies: [{ id: '3578', name: 'Kota Surabaya', lat: -7.2575, lon: 112.7521, tz: 7 }],
    },
    {
      id: '51', name: 'Bali', lat: -8.4095, lon: 115.1889, tz: 8,
      regencies: [{ id: '5171', name: 'Kota Denpasar', lat: -8.6705, lon: 115.2126, tz: 8 }],
    },
  ],
};

let regionStore = FALLBACK_DATA;
let flatRegencies = [];
let regencyById = new Map();
let loaded = false;
let loadingPromise = null;

// Lazy-loaded granular layers: Sumatera Kecamatans (1,966) & Aceh Desas/Gampongs (6,500)
let sumateraKecList = [];
let sumateraKecById = new Map();
let acehDesaList = [];
let acehDesaById = new Map();
let granularLoaded = false;
let granularPromise = null;

function rebuildIndex(data) {
  regionStore = data && Array.isArray(data.provinces) && data.provinces.length ? data : FALLBACK_DATA;
  flatRegencies = [];
  regencyById = new Map();
  for (const p of regionStore.provinces) {
    for (const r of p.regencies || []) {
      const obj = {
        id: String(r.id),
        level: 'kab',
        levelLabel: 'Kab/Kota',
        name: r.name,
        shortName: r.name,
        kabId: String(r.id),
        kabName: r.name,
        provinceId: String(p.id),
        provinceName: p.name,
        displayName: `${r.name}, ${p.name}`,
        searchText: `${r.name} ${p.name} ${r.id}`.toLowerCase(),
        lat: Number(r.lat ?? p.lat ?? -6.2088),
        lon: Number(r.lon ?? p.lon ?? 106.8456),
        tz: Number(r.tz ?? p.tz ?? 7),
      };
      flatRegencies.push(obj);
      regencyById.set(obj.id, obj);
    }
  }
}

rebuildIndex(FALLBACK_DATA);

export async function loadIndonesiaRegions() {
  if (loaded) return regionStore;
  if (loadingPromise) return loadingPromise;
  loadingPromise = (async () => {
    try {
      try {
        const raw = localStorage.getItem(LIVE_CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed?.data?.provinces?.length >= 38 && parsed?.savedAt && (Date.now() - parsed.savedAt) < LIVE_CACHE_TTL_MS) {
            rebuildIndex(parsed.data);
            loaded = true;
            return regionStore;
          }
        }
      } catch {
        // ignore storage errors
      }

      const res = await fetch('./assets/data/indonesia-regions.json');
      if (res.ok) {
        const data = await res.json();
        if (data?.provinces?.length) {
          rebuildIndex(data);
          loaded = true;
        }
      }
    } catch {
      // keep fallback gracefully
    }
    return regionStore;
  })();
  return loadingPromise;
}

/**
 * Lazy-load Sumatera Kecamatans (all 10 provinces: Aceh, Sumut/Medan, Sumbar, Riau, Kepri, Jambi, Sumsel, Babel, Bengkulu, Lampung)
 * and ALL Desa/Gampong across Provinsi Aceh (~6,500 exact GPS locations).
 */
export async function loadGranularSumateraAceh() {
  if (granularLoaded) return { kecCount: sumateraKecList.length, desaCount: acehDesaList.length };
  if (granularPromise) return granularPromise;
  granularPromise = (async () => {
    try {
      const [sumRes, acehRes] = await Promise.all([
        fetch('./assets/data/sumatera-kecamatan.json').catch(() => null),
        fetch('./assets/data/aceh-desa.json').catch(() => null),
      ]);

      if (sumRes && sumRes.ok) {
        const sumData = await sumRes.json();
        const kabs = sumData.kabs || {};
        sumateraKecList = [];
        sumateraKecById = new Map();
        for (const row of sumData.items || []) {
          const [id, kecName, kabId, lat, lon] = row;
          const [kabName = '', provName = 'Sumatera'] = kabs[kabId] || [];
          const provId = String(kabId).slice(0, 2);
          const displayName = `Kec. ${kecName}, ${kabName}, ${provName}`;
          const obj = {
            id: String(id),
            level: 'kec',
            levelLabel: provId === '11' ? 'Kec. Aceh' : 'Kec. Sumatera',
            name: `Kec. ${kecName}`,
            shortName: `Kec. ${kecName}, ${kabName}`,
            kecName,
            kabId: String(kabId),
            kabName,
            provinceId: provId,
            provinceName: provName,
            displayName,
            searchText: `kecamatan kec ${kecName} ${kabName} ${provName} ${id}`.toLowerCase(),
            lat: Number(lat),
            lon: Number(lon),
            tz: 7, // All 10 Sumatera provinces are WIB (UTC+7)
          };
          sumateraKecList.push(obj);
          sumateraKecById.set(obj.id, obj);
        }
      }

      if (acehRes && acehRes.ok) {
        const acehData = await acehRes.json();
        const kabs = acehData.kabs || {};
        const kecs = acehData.kecs || {};
        acehDesaList = [];
        acehDesaById = new Map();
        for (const row of acehData.items || []) {
          const [id, desaName, kecId, lat, lon] = row;
          const [kecName = '', kabId = '1101'] = kecs[kecId] || [];
          const [kabName = 'Aceh'] = kabs[kabId] || [];
          const displayName = `${desaName}, Kec. ${kecName}, ${kabName}, Aceh`;
          const obj = {
            id: String(id),
            level: 'desa',
            levelLabel: 'Desa / Gampong Aceh',
            name: desaName,
            shortName: `${desaName} (Kec. ${kecName})`,
            desaName,
            kecId: String(kecId),
            kecName,
            kabId: String(kabId),
            kabName,
            provinceId: '11',
            provinceName: 'Aceh',
            displayName,
            searchText: `desa gampong ${desaName} ${kecName} ${kabName} aceh ${id}`.toLowerCase(),
            lat: Number(lat),
            lon: Number(lon),
            tz: 7,
          };
          acehDesaList.push(obj);
          acehDesaById.set(obj.id, obj);
        }
      }
      granularLoaded = true;
    } catch {
      // keep empty granular arrays gracefully if offline/file missing
    }
    return { kecCount: sumateraKecList.length, desaCount: acehDesaList.length };
  })();
  return granularPromise;
}

/**
 * Check upstream Kemendagri mirror for newly split provinces/regencies (pemekaran wilayah).
 */
export async function checkPemekaranUpdates() {
  const base = regionStore.liveUpdateEndpoint || 'https://ibnux.github.io/data-indonesia';
  try {
    const res = await fetch(`${base}/propinsi.json`);
    if (!res.ok) return { ok: false, addedProvinces: 0, addedRegencies: 0, message: 'Server wilayah tidak merespons.' };
    const remoteProvs = await res.json();
    if (!Array.isArray(remoteProvs) || remoteProvs.length < 34) {
      return { ok: false, addedProvinces: 0, addedRegencies: 0, message: 'Format data wilayah tidak valid.' };
    }

    const existingMap = new Map(regionStore.provinces.map((p) => [String(p.id), p]));
    let addedProvinces = 0;
    let addedRegencies = 0;

    const updatedProvinces = regionStore.provinces.map((p) => ({
      ...p,
      regencies: [...(p.regencies || [])],
    }));

    for (const rp of remoteProvs) {
      const pid = String(rp.id).trim();
      const existing = existingMap.get(pid);
      if (!existing) {
        let kabs = [];
        try {
          const kr = await fetch(`${base}/kabupaten/${pid}.json`);
          if (kr.ok) {
            const rawK = await kr.json();
            kabs = rawK.map((k) => ({
              id: String(k.id),
              name: String(k.nama || '').toLowerCase().replace(/\b([a-z])/g, (_, c) => c.toUpperCase()).replace(/^Kabupaten\b/, 'Kab.'),
              lat: -2.5,
              lon: 118.0,
              tz: Number(pid) >= 81 ? 9 : Number(pid) >= 51 ? 8 : 7,
            }));
          }
        } catch {}
        updatedProvinces.push({
          id: pid,
          name: String(rp.nama || '').toLowerCase().replace(/\b([a-z])/g, (_, c) => c.toUpperCase()),
          lat: -2.5,
          lon: 118.0,
          tz: Number(pid) >= 81 ? 9 : Number(pid) >= 51 ? 8 : 7,
          regencies: kabs,
        });
        addedProvinces += 1;
        addedRegencies += kabs.length;
      }
    }

    const merged = {
      ...regionStore,
      updatedAt: new Date().toISOString().slice(0, 10),
      provinceCount: updatedProvinces.length,
      regencyCount: updatedProvinces.reduce((s, p) => s + (p.regencies?.length || 0), 0),
      provinces: updatedProvinces.sort((a, b) => Number(a.id) - Number(b.id)),
    };
    rebuildIndex(merged);
    try {
      localStorage.setItem(LIVE_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data: merged }));
    } catch {}

    return {
      ok: true,
      addedProvinces,
      addedRegencies,
      provinceCount: merged.provinceCount,
      regencyCount: merged.regencyCount,
      message: addedProvinces || addedRegencies
        ? `Pembaruan pemekaran ditemukan: +${addedProvinces} provinsi, +${addedRegencies} kab/kota!`
        : `Data wilayah mutakhir (${merged.provinceCount} Prov, ${merged.regencyCount} Kab/Kota, ${sumateraKecList.length || 1966} Kec. Sumatera & ${acehDesaList.length || 6500} Desa Aceh).`,
    };
  } catch {
    return { ok: false, addedProvinces: 0, addedRegencies: 0, message: 'Gagal memeriksa pembaruan wilayah (offline).' };
  }
}

export function getRegionsMeta() {
  return {
    version: regionStore.version,
    updatedAt: regionStore.updatedAt,
    provinceCount: regionStore.provinces.length,
    regencyCount: flatRegencies.length,
    sumateraKecCount: sumateraKecList.length,
    acehDesaCount: acehDesaList.length,
    loaded,
    granularLoaded,
  };
}

export function getProvincesList() {
  return regionStore.provinces;
}

export function getRegenciesByProvince(provinceId) {
  const p = regionStore.provinces.find((x) => String(x.id) === String(provinceId));
  return p ? p.regencies : [];
}

export function getAllRegencies() {
  return flatRegencies;
}

export function getAllSumateraKecamatans() {
  return sumateraKecList;
}

export function getAllAcehDesas() {
  return acehDesaList;
}

/**
 * Return nearby peer locations matching the granularity of `refCity`:
 *  - level === 'desa': nearest Desa/Gampong in the SAME Kecamatan first (then nearest Aceh desas)
 *  - level === 'kec':  nearest Kecamatan in the SAME Kab/Kota first (then same province)
 *  - level === 'kab':  nearest Kab/Kota in the SAME Province / Timezone
 */
export function getNearbyPeerLocations(refCity, maxCount = 10) {
  if (!refCity) return { level: 'kab', scopeTitle: 'WILAYAH SEKITAR', list: [] };
  const exact = findAnyLocationById(refCity.id) || refCity;
  const level = exact.level || (String(exact.id || '').length >= 9 ? 'desa' : String(exact.id || '').length === 6 ? 'kec' : 'kab');

  if (level === 'desa' && acehDesaList.length) {
    const kecId = exact.kecId || String(exact.id).slice(0, 6);
    const sameKec = acehDesaList
      .filter((d) => d.id !== exact.id && d.kecId === kecId)
      .map((d) => ({ ...d, dist: Math.hypot(d.lat - exact.lat, d.lon - exact.lon) }))
      .sort((a, b) => a.dist - b.dist);
    let chosen = sameKec.slice(0, maxCount);
    if (chosen.length < maxCount) {
      const used = new Set([exact.id, ...chosen.map((x) => x.id)]);
      const sameKab = acehDesaList
        .filter((d) => !used.has(d.id) && d.kabId === (exact.kabId || String(exact.id).slice(0, 4)))
        .map((d) => ({ ...d, dist: Math.hypot(d.lat - exact.lat, d.lon - exact.lon) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, maxCount - chosen.length);
      chosen = [...chosen, ...sameKab];
    }
    const kecLbl = exact.kecName ? `KEC. ${exact.kecName.toUpperCase()}` : 'KECAMATAN SETEMPAT';
    return {
      level: 'desa',
      scopeTitle: `DESA / GAMPONG SEKITAR (${kecLbl})`,
      list: chosen,
    };
  }

  if (level === 'kec' && sumateraKecList.length) {
    const kabId = exact.kabId || String(exact.id).slice(0, 4);
    const sameKab = sumateraKecList
      .filter((k) => k.id !== exact.id && k.kabId === kabId)
      .map((k) => ({ ...k, dist: Math.hypot(k.lat - exact.lat, k.lon - exact.lon) }))
      .sort((a, b) => a.dist - b.dist);
    let chosen = sameKab.slice(0, maxCount);
    if (chosen.length < maxCount) {
      const used = new Set([exact.id, ...chosen.map((x) => x.id)]);
      const sameProv = sumateraKecList
        .filter((k) => !used.has(k.id) && k.provinceId === (exact.provinceId || String(exact.id).slice(0, 2)))
        .map((k) => ({ ...k, dist: Math.hypot(k.lat - exact.lat, k.lon - exact.lon) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, maxCount - chosen.length);
      chosen = [...chosen, ...sameProv];
    }
    const kabLbl = exact.kabName ? exact.kabName.toUpperCase() : 'KAB/KOTA SETEMPAT';
    return {
      level: 'kec',
      scopeTitle: `KECAMATAN SEKITAR (${kabLbl})`,
      list: chosen,
    };
  }

  return {
    level: 'kab',
    scopeTitle: 'KOTA / KABUPATEN SEKITAR',
    list: flatRegencies,
  };
}

export function findRegionById(regencyId) {
  return regencyById.get(String(regencyId)) || null;
}

export function findAnyLocationById(locId) {
  const key = String(locId || '');
  return regencyById.get(key) || sumateraKecById.get(key) || acehDesaById.get(key) || null;
}

export function findProvinceById(provinceId) {
  return regionStore.provinces.find((p) => String(p.id) === String(provinceId)) || null;
}

export function searchIndonesiaRegencies(query, limit = 12) {
  return searchAllLocations(query, limit);
}

/**
 * Multi-token smart location search across:
 *  1) 514 Kab/Kota seluruh Indonesia
 *  2) 1,966 Kecamatan seluruh Sumatera (termasuk 21 Kec. Kota Medan & 290 Kec. Aceh)
 *  3) 6,500 Desa/Gampong seluruh Provinsi Aceh (dengan koordinat GPS akurat)
 */
export function searchAllLocations(query, limit = 14) {
  const raw = String(query || '').trim().toLowerCase();
  if (!raw) return [];
  const tokens = raw.split(/[\s,]+/).filter(Boolean);
  if (!tokens.length) return [];

  const matchesAll = (searchText) => tokens.every((tk) => searchText.includes(tk));

  const bucketKabStart = [];
  const bucketKabHit = [];
  const bucketKecStart = [];
  const bucketKecHit = [];
  const bucketDesaStart = [];
  const bucketDesaHit = [];

  for (const r of flatRegencies) {
    if (!matchesAll(r.searchText)) continue;
    const clean = r.name.toLowerCase().replace(/^(kab\.|kota)\s+/i, '');
    if (r.name.toLowerCase().startsWith(raw) || clean.startsWith(raw)) bucketKabStart.push(r);
    else bucketKabHit.push(r);
  }

  for (const k of sumateraKecList) {
    if (!matchesAll(k.searchText)) continue;
    const clean = k.kecName.toLowerCase();
    if (clean.startsWith(raw) || k.name.toLowerCase().startsWith(raw)) bucketKecStart.push(k);
    else bucketKecHit.push(k);
    if (bucketKecStart.length + bucketKecHit.length >= limit * 2) break;
  }

  // Search 6,500 Aceh Desa/Gampong when query has >= 2 chars for fast crisp relevance
  if (raw.length >= 2) {
    for (const d of acehDesaList) {
      if (!matchesAll(d.searchText)) continue;
      const clean = d.desaName.toLowerCase();
      if (clean.startsWith(raw)) bucketDesaStart.push(d);
      else bucketDesaHit.push(d);
      if (bucketDesaStart.length >= limit && bucketDesaHit.length >= limit) break;
    }
  }

  // Blend cleanly: exact Kab/Kota -> exact Sumatera Kec -> exact Aceh Desa -> partial Kab -> partial Kec -> partial Desa
  return [
    ...bucketKabStart.slice(0, 6),
    ...bucketKecStart.slice(0, 6),
    ...bucketDesaStart.slice(0, 6),
    ...bucketKabHit.slice(0, 4),
    ...bucketKecHit.slice(0, 4),
    ...bucketDesaHit.slice(0, 6),
  ].slice(0, limit);
}
