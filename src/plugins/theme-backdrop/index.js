// ISOLATED PLUGIN: Dynamic Theme Backdrop & Google Flow Rotation Engine
// Enforces: 1) Major Event > 2) Monthly (1..12) + Weekly Variant (1..4) > 3) Default Cosmic Astrolabe
// Strict visual policy: ZERO text, ZERO religious symbols.

const STORAGE_THEME_OVERRIDE_KEY = 'kitab_theme_override_v1';
const STORAGE_CUSTOM_FLOW_KEY = 'kitab_custom_flow_bg_v1';

let cachedManifest = null;

export async function loadThemeManifest() {
  if (cachedManifest) return cachedManifest;
  try {
    const res = await fetch('./assets/themes/google-flow-prompts.json');
    if (res.ok) {
      cachedManifest = await res.json();
      return cachedManifest;
    }
  } catch {
    // Fallback minimal manifest if loaded via file://
  }
  cachedManifest = {
    defaultTheme: {
      id: 'default-cosmic-astrolabe',
      label: 'Astro-Naskah Kosmik (Default)',
      file: './assets/themes/default-cosmic-astrolabe.jpg',
      accent: '#d4af37',
      secondary: '#38bdf8',
      googleFlowPrompt: '16:9 deep obsidian cosmic night sky with translucent brass astrolabe rings, zero text, zero religious symbols.',
    },
    monthlyThemes: [
      {
        month: 12,
        name: 'Desember — Langit Hujan Muson & Bintang Zamrud',
        file: './assets/themes/month-12-desember.jpg',
        accent: '#10b981',
        secondary: '#d4af37',
        weeklyVariants: ['Week 1..4 Monsoon Emerald Starlight'],
        googleFlowPrompt: '16:9 serene tropical Nusantara night twilight over misty terraced volcanic ridges, zero text, zero Christmas trees or religious symbols.',
      },
    ],
    majorEvents: [
      {
        id: 'tahun-baru',
        name: 'Tahun Baru — Cakrawala Fajar Emas',
        match: { type: 'mm-dd-range', start: '12-30', end: '01-03' },
        file: './assets/themes/event-new-year-horizon.jpg',
        accent: '#f59e0b',
        secondary: '#38bdf8',
        googleFlowPrompt: '16:9 cosmic dawn over calm archipelago sea with golden light ribbons, zero text, zero religious symbols.',
      },
    ],
  };
  return cachedManifest;
}

function mmddInRange(mmdd, start, end) {
  if (start <= end) return mmdd >= start && mmdd <= end;
  // Crosses year boundary (e.g. 12-30 to 01-03)
  return mmdd >= start || mmdd <= end;
}

/**
 * Determine active theme slot automatically for a given JS Date (or manual override).
 */
export function resolveActiveTheme(manifest, dateObj = new Date(), overrideId = null) {
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  const weekOfMonth = Math.min(4, Math.ceil(day / 7));
  const mmdd = `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  // Manual override check
  if (overrideId && overrideId !== 'auto') {
    if (overrideId === manifest.defaultTheme.id) {
      return {
        source: 'manual',
        category: 'Default Kosmik',
        weekOfMonth,
        theme: manifest.defaultTheme,
      };
    }
    const ev = (manifest.majorEvents || []).find((e) => e.id === overrideId);
    if (ev) return { source: 'manual', category: 'Hari Besar', weekOfMonth, theme: ev };
    const mo = (manifest.monthlyThemes || []).find((m) => `month-${m.month}` === overrideId);
    if (mo) {
      return {
        source: 'manual',
        category: `Bulanan (Minggu ${weekOfMonth})`,
        weekOfMonth,
        weeklyMood: mo.weeklyVariants ? mo.weeklyVariants[weekOfMonth - 1] : '',
        theme: mo,
      };
    }
  }

  // Priority 1: Active Major Event / Astronomical Window
  for (const ev of manifest.majorEvents || []) {
    if (ev.match && ev.match.type === 'mm-dd-range' && mmddInRange(mmdd, ev.match.start, ev.match.end)) {
      return {
        source: 'auto-event',
        category: 'Hari Besar / Momen Langit',
        weekOfMonth,
        theme: ev,
      };
    }
  }

  // Priority 2: Monthly Theme + Weekly Variant
  const mo = (manifest.monthlyThemes || []).find((m) => m.month === month);
  if (mo) {
    return {
      source: 'auto-monthly',
      category: `Tema Bulan ${month} • Minggu ke-${weekOfMonth}`,
      weekOfMonth,
      weeklyMood: mo.weeklyVariants ? mo.weeklyVariants[weekOfMonth - 1] : '',
      theme: mo,
    };
  }

  return {
    source: 'default',
    category: 'Default Kosmik',
    weekOfMonth,
    theme: manifest.defaultTheme,
  };
}

export function getSavedThemeOverride() {
  try {
    return localStorage.getItem(STORAGE_THEME_OVERRIDE_KEY) || 'auto';
  } catch {
    return 'auto';
  }
}

export function saveThemeOverride(id) {
  try {
    localStorage.setItem(STORAGE_THEME_OVERRIDE_KEY, id);
  } catch {
    // ignore
  }
}

export function getCustomFlowImage() {
  try {
    return localStorage.getItem(STORAGE_CUSTOM_FLOW_KEY) || null;
  } catch {
    return null;
  }
}

export function saveCustomFlowImage(dataUrl) {
  try {
    if (!dataUrl) localStorage.removeItem(STORAGE_CUSTOM_FLOW_KEY);
    else localStorage.setItem(STORAGE_CUSTOM_FLOW_KEY, dataUrl);
    return true;
  } catch {
    return false;
  }
}

/**
 * Probe whether a theme asset file exists; falls back smoothly to default-cosmic-astrolabe.jpg.
 */
export function verifyImageWithFallback(primaryUrl, fallbackUrl = './assets/themes/default-cosmic-astrolabe.jpg') {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ url: primaryUrl, usedFallback: false });
    img.onerror = () => resolve({ url: fallbackUrl, usedFallback: true });
    img.src = primaryUrl;
  });
}
