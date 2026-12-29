// AutoTutor.Pro-Inspired Public Visitor Reviews Engine (Live Supabase Sync + Progressive Seed Replacement)
// Connects directly to `public.astra_public_reviews` using modern `sb_publishable_...` key (RLS enabled, zero secrets!)
// Progressive Replacement Rule: Every genuine visitor review replaces 1 starter example review until 0 starter reviews remain!

import { getSupabaseConfig } from './visitor-log.js';

const LOCAL_REVIEWS_KEY = 'astra_naskah_local_reviews_v1';

export const STARTER_REVIEWS = Object.freeze([
  {
    id: 'seed-1',
    is_starter: true,
    created_at: '2026-12-26T09:15:00Z',
    author_name: 'Rizky Pratama',
    author_role: 'Yogyakarta',
    rating: 5,
    topic_tag: 'Profil & Watak Diri',
    comment: 'Sangat rapi dan mudah dipahami orang awam. Tidak perlu bisa baca huruf Arab atau aksara Jawa karena otomatis terketik, plus kartunya enak disimpan ke PNG & PDF.',
  },
  {
    id: 'seed-2',
    is_starter: true,
    created_at: '2026-12-27T14:20:00Z',
    author_name: 'Siti Rahmawati',
    author_role: 'Bandung',
    rating: 5,
    topic_tag: 'Cek Jodoh & Pasangan',
    comment: 'Suka sekali sama tampilan pink saat pilih Cek Jodoh dan pengingat bijaknya supaya tidak jatuh ke syirik. Saran tanggal akad dan penjelasannya sopan dan menenangkan.',
  },
  {
    id: 'seed-3',
    is_starter: true,
    created_at: '2026-12-28T08:40:00Z',
    author_name: 'Hendra Wijaya',
    author_role: 'Surabaya',
    rating: 5,
    topic_tag: 'Bintang Langit Nyata',
    comment: 'Peta langit 3D-nya bikin betah! Baru tahu soal pergeseran presesi rasi Ophiuchus dan bisa zoom langsung lihat dua bulan Mars serta status Pluto 2006.',
  },
  {
    id: 'seed-4',
    is_starter: true,
    created_at: '2026-12-28T10:05:00Z',
    author_name: 'Rina Kusuma Putri',
    author_role: 'Semarang',
    rating: 5,
    topic_tag: 'Saran & Cek Nama Anak',
    comment: 'Alhamdulillah sangat membantu waktu cari inspirasi nama anak yang maknanya bagus sekaligus dicek dari 4 kitab berbeda tanpa dicampur-campur.',
  },
  {
    id: 'seed-5',
    is_starter: true,
    created_at: '2026-12-28T11:30:00Z',
    author_name: 'Fajar Nugroho',
    author_role: 'Makassar',
    rating: 4,
    topic_tag: 'Hari Baik & Arah Hajat',
    comment: 'Enak sekali karena kalender Jawa dan Hijriah otomatis muncul dari tanggal Masehi biasa. Fitur simpan gambar lengkap berikut amalan dan doanya sangat bermanfaat.',
  },
]);

function readLocalReviews() {
  try {
    const raw = localStorage.getItem(LOCAL_REVIEWS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalReview(rev) {
  try {
    const cur = readLocalReviews();
    const next = [rev, ...cur.filter((r) => r.id !== rev.id)].slice(0, 60);
    localStorage.setItem(LOCAL_REVIEWS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota
  }
}

function buildHeaders(publishableKey) {
  const h = { 'Content-Type': 'application/json', apikey: publishableKey };
  // Modern `sb_publishable_...` works cleanly via `apikey`; only legacy JWT `eyJ...` uses Bearer!
  if (String(publishableKey || '').startsWith('eyJ')) {
    h.Authorization = `Bearer ${publishableKey}`;
  }
  return h;
}

/**
 * Pure merge helper: real reviews ALWAYS replace starter reviews 1-for-1 until 0 starter reviews remain!
 */
export function mergeReviewsWithProgressiveReplacement(realList = [], starterList = STARTER_REVIEWS) {
  const seen = new Set();
  const realUnique = [];
  for (const item of realList) {
    if (!item || item.is_starter) continue;
    const sig = `${String(item.author_name || '').toLowerCase()}|${String(item.comment || '').slice(0, 48).toLowerCase()}`;
    if (seen.has(sig)) continue;
    seen.add(sig);
    realUnique.push({ ...item, is_starter: false });
  }
  // Each real review permanently displaces 1 starter review; >= starterList.length real reviews -> 0 fake/starter reviews!
  const remainingStarters = starterList.slice(realUnique.length);
  return [...realUnique, ...remainingStarters];
}

export async function fetchPublicReviews() {
  const local = readLocalReviews();
  const cfg = getSupabaseConfig();
  const apiKey = cfg.publishableKey || cfg.anonKey || '';
  let remote = [];

  if (cfg.url && apiKey && !cfg.disabled) {
    try {
      const endpoint = `${cfg.url.replace(/\/$/, '')}/rest/v1/astra_public_reviews?select=id,created_at,author_name,author_role,rating,comment,topic_tag&is_visible=eq.true&order=created_at.desc&limit=50`;
      const res = await fetch(endpoint, { headers: buildHeaders(apiKey) });
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows)) remote = rows;
      }
    } catch {
      // gracefully fall back to local + starter reviews
    }
  }

  return mergeReviewsWithProgressiveReplacement([...remote, ...local], STARTER_REVIEWS);
}

export async function submitPublicReview({ authorName, authorRole, rating, comment, topicTag }) {
  const name = String(authorName || '').trim();
  const role = String(authorRole || '').trim() || 'Pengunjung Nusantara';
  const body = String(comment || '').trim();
  const stars = Math.min(5, Math.max(1, Number(rating) || 5));
  const tag = String(topicTag || 'Umum').trim();

  if (name.length < 2) return { ok: false, error: 'Mohon isi nama Anda (minimal 2 huruf).' };
  if (body.length < 10) return { ok: false, error: 'Mohon tulis ulasan minimal 10 karakter.' };
  if (/https?:\/\/|www\./i.test(body)) return { ok: false, error: 'Mohon tidak menyertakan tautan/URL pada ulasan.' };

  const localEntry = {
    id: `local-${Date.now()}`,
    is_starter: false,
    created_at: new Date().toISOString(),
    author_name: name.slice(0, 60),
    author_role: role.slice(0, 60),
    rating: stars,
    comment: body.slice(0, 500),
    topic_tag: tag.slice(0, 40),
  };

  let syncedCloud = false;
  const cfg = getSupabaseConfig();
  const apiKey = cfg.publishableKey || cfg.anonKey || '';
  if (cfg.url && apiKey && !cfg.disabled) {
    try {
      const endpoint = `${cfg.url.replace(/\/$/, '')}/rest/v1/astra_public_reviews`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { ...buildHeaders(apiKey), Prefer: 'return=representation' },
        body: JSON.stringify({
          author_name: localEntry.author_name,
          author_role: localEntry.author_role,
          rating: localEntry.rating,
          comment: localEntry.comment,
          topic_tag: localEntry.topic_tag,
          is_visible: true,
        }),
      });
      if (res.ok) {
        const rows = await res.json().catch(() => []);
        if (Array.isArray(rows) && rows[0]?.id) {
          localEntry.id = rows[0].id;
        }
        syncedCloud = true;
      }
    } catch {
      syncedCloud = false;
    }
  }

  saveLocalReview(localEntry);
  return { ok: true, review: localEntry, syncedCloud };
}
