// =========================================================================
// ISOLATED PLUGIN: ASTRA NASKAH SIGNATURE ART & 48-FIGURE PORTRAIT STOCK STUDIO
// Manages the unified "ASTRA NASKAH ONLY" visual house style & 48-week likeness stock:
//  - Midnight-sapphire indigo & antique burnished-gold gouache palette
//  - Delicate golden celestial astrolabe ring backdrop (zero text, zero religious symbols)
//  - Strict half-bust framing (waist/chest-up behind carved wooden podium/desk/balcony)
//  - Complete 48-slot registry tracking verified portraits vs queued Google Flow batches!
// =========================================================================

export const ASTRA_SIGNATURE_STYLE_DNA = Object.freeze({
  brandSeal: '✦ ASTRA NASKAH',
  palette: {
    obsidian: '#171411',
    sapphire: '#0f1f3a',
    champagneGold: '#d9b98c',
    emeraldAccent: '#0f766e',
  },
  framingRule: 'Strict waist-up / chest-up behind carved wooden podium, study desk, or veranda railing (never full head-to-toe body).',
  contentGuard: 'Zero text, zero letters/numbers, zero watermarks, zero religious symbols (no crescents, domes, calligraphy, or crosses).',
  signaturePromptPrefix: 'Signature Astra Naskah 2D editorial gouache caricature, waist-up portrait with unmistakable likeness of',
  signaturePromptSuffix: 'midnight-sapphire sky with delicate golden geometric astrolabe orbital rings, lower body completely hidden behind wooden desk or podium, zero text, zero letters, zero watermarks, zero religious symbols',
});

// Complete 48-week stock manifest for the full 4 minggu × 12 bulan calendar year
export const ASTRA_48_PORTRAIT_MANIFEST = Object.freeze([
  { weekSlot: 1,  figure: 'B.J. Habibie',                   status: 'verified-signature', file: './assets/renungan/renungan-w01.jpg' },
  { weekSlot: 2,  figure: 'Mohammad Hatta',                 status: 'verified-signature', file: './assets/renungan/renungan-w02.jpg' },
  { weekSlot: 3,  figure: 'Mohammad Natsir',                status: 'verified-signature', file: './assets/renungan/renungan-w03.jpg' },
  { weekSlot: 4,  figure: 'Hoegeng Iman Santoso',           status: 'verified-signature', file: './assets/renungan/renungan-w04.jpg' },
  { weekSlot: 5,  figure: 'Buya Hamka',                     status: 'verified-signature', file: './assets/renungan/renungan-w05.jpg' },
  { weekSlot: 6,  figure: 'Pramoedya Ananta Toer',          status: 'verified-signature', file: './assets/renungan/renungan-w06.jpg' },
  { weekSlot: 7,  figure: 'K.H. Ahmad Dahlan',              status: 'verified-signature', file: './assets/renungan/renungan-w07.jpg' },
  { weekSlot: 8,  figure: 'K.H. Hasyim Asy’ari',            status: 'verified-signature', file: './assets/renungan/renungan-w08.jpg' },
  { weekSlot: 9,  figure: 'Cut Nyak Dhien',                 status: 'verified-signature', file: './assets/renungan/renungan-w09.jpg' },
  { weekSlot: 10, figure: 'Laksamana Malahayati',           status: 'verified-signature', file: './assets/renungan/renungan-w10.jpg' },
  { weekSlot: 11, figure: 'Syiah Kuala',                    status: 'verified-signature', file: './assets/renungan/renungan-w11.jpg' },
  { weekSlot: 12, figure: 'Sultan Iskandar Muda',           status: 'verified-signature', file: './assets/renungan/renungan-w12.jpg' },
  { weekSlot: 13, figure: 'R.A. Kartini',                   status: 'verified-signature', file: './assets/renungan/renungan-w13.jpg' },
  { weekSlot: 14, figure: 'H. Agus Salim',                  status: 'verified-signature', file: './assets/renungan/renungan-w14.jpg' },
  { weekSlot: 15, figure: 'Jenderal Soedirman',             status: 'verified-signature', file: './assets/renungan/renungan-w15.jpg' },
  { weekSlot: 16, figure: 'Sutan Sjahrir',                  status: 'verified-signature', file: './assets/renungan/renungan-w16.jpg' },
  { weekSlot: 17, figure: 'Ki Hajar Dewantara',             status: 'verified-signature', file: './assets/renungan/renungan-w17.jpg' },
  { weekSlot: 18, figure: 'Rahmah El Yunusiyah',            status: 'verified-signature', file: './assets/renungan/renungan-w18.jpg' },
  { weekSlot: 19, figure: 'Siti Walidah (Nyai Ahmad Dahlan)', status: 'verified-signature', file: './assets/renungan/renungan-w19.jpg' },
  { weekSlot: 20, figure: 'K.H. Zainul Arifin',             status: 'verified-signature', file: './assets/renungan/renungan-w20.jpg' },
  { weekSlot: 21, figure: 'K.H. Abdurrahman Wahid (Gus Dur)', status: 'verified-signature', file: './assets/renungan/renungan-w21.jpg' },
  { weekSlot: 22, figure: 'Sultan Hamengkubuwono IX',       status: 'verified-signature', file: './assets/renungan/renungan-w22.jpg' },
  { weekSlot: 23, figure: 'Nelson Mandela',                 status: 'verified-signature', file: './assets/renungan/renungan-w23.jpg' },
  { weekSlot: 24, figure: 'Baharuddin Lopa',                status: 'verified-signature', file: './assets/renungan/renungan-w24.jpg' },
  { weekSlot: 25, figure: 'Abu Rayhan al-Biruni',           status: 'verified-classical', file: './assets/renungan/renungan-m07.jpg' },
  { weekSlot: 26, figure: 'Al-Khawarizmi',                  status: 'verified-signature', file: './assets/renungan/renungan-w26.jpg' },
  { weekSlot: 27, figure: 'Ibn al-Haytham',                 status: 'verified-signature', file: './assets/renungan/renungan-w27.jpg' },
  { weekSlot: 28, figure: 'Fatimah al-Fihri',               status: 'verified-signature', file: './assets/renungan/renungan-w28.jpg' },
  { weekSlot: 29, figure: 'Albert Einstein',                status: 'verified-classical', file: './assets/renungan/renungan-m08.jpg' },
  { weekSlot: 30, figure: 'Marie Curie',                    status: 'verified-signature', file: './assets/renungan/renungan-w30.jpg' },
  { weekSlot: 31, figure: 'Nikola Tesla',                   status: 'verified-signature', file: './assets/renungan/renungan-w31.jpg' },
  { weekSlot: 32, figure: 'Katherine Johnson',              status: 'verified-signature', file: './assets/renungan/renungan-w32.jpg' },
  { weekSlot: 33, figure: 'Imam al-Bukhari',                status: 'verified-signature', file: './assets/renungan/renungan-w33.jpg' },
  { weekSlot: 34, figure: 'Imam asy-Syafi’i',               status: 'verified-signature', file: './assets/renungan/renungan-w34.jpg' },
  { weekSlot: 35, figure: 'Ibnu Battutah',                  status: 'verified-signature', file: './assets/renungan/renungan-w35.jpg' },
  { weekSlot: 36, figure: 'Imam al-Ghazali',                status: 'verified-signature', file: './assets/renungan/renungan-w36.jpg' },
  { weekSlot: 37, figure: 'Ibnu Sina (Avicenna)',           status: 'verified-classical', file: './assets/renungan/renungan-m10.jpg' },
  { weekSlot: 38, figure: 'dr. Cipto Mangunkusumo',         status: 'verified-signature', file: './assets/renungan/renungan-w38.jpg' },
  { weekSlot: 39, figure: 'Florence Nightingale',           status: 'verified-signature', file: './assets/renungan/renungan-w39.jpg' },
  { weekSlot: 40, figure: 'dr. Wahidin Soedirohoesodo',     status: 'verified-signature', file: './assets/renungan/renungan-w40.jpg' },
  { weekSlot: 41, figure: 'Thomas Alva Edison',             status: 'verified-classical', file: './assets/renungan/renungan-m11.jpg' },
  { weekSlot: 42, figure: 'Abraham Lincoln',                status: 'verified-signature', file: './assets/renungan/renungan-w42.jpg' },
  { weekSlot: 43, figure: 'Muhammad Ali',                   status: 'verified-signature', file: './assets/renungan/renungan-w43.jpg' },
  { weekSlot: 44, figure: 'Susi Susanti',                   status: 'verified-signature', file: './assets/renungan/renungan-w44.jpg' },
  { weekSlot: 45, figure: 'Umar bin Abdul Aziz',            status: 'verified-signature', file: './assets/renungan/renungan-w45.jpg' },
  { weekSlot: 46, figure: 'Salahuddin al-Ayyubi',           status: 'verified-signature', file: './assets/renungan/renungan-w46.jpg' },
  { weekSlot: 47, figure: 'Syafruddin Prawiranegara',       status: 'verified-signature', file: './assets/renungan/renungan-w47.jpg' },
  { weekSlot: 48, figure: 'K.H. Maimoen Zubair (Mbah Moen)', status: 'verified-signature', file: './assets/renungan/renungan-w48.jpg' },
]);

export function resolveSignaturePortraitForWeek(weekSlot) {
  const entry = ASTRA_48_PORTRAIT_MANIFEST.find((x) => x.weekSlot === Number(weekSlot));
  const file = entry?.file || '';
  return {
    weekSlot: Number(weekSlot),
    figure: entry?.figure || '',
    status: entry?.status || 'queued-for-flow',
    file,
    assetPath: file,
    hasVerifiedArt: Boolean(file),
  };
}

export function getSignatureStockSummary() {
  const total = ASTRA_48_PORTRAIT_MANIFEST.length;
  const verifiedSignature = ASTRA_48_PORTRAIT_MANIFEST.filter((x) => x.status === 'verified-signature').length;
  const verifiedClassical = ASTRA_48_PORTRAIT_MANIFEST.filter((x) => x.status === 'verified-classical').length;
  const covered = verifiedSignature + verifiedClassical;
  return {
    total,
    verifiedSignature,
    verifiedClassical,
    covered,
    queued: total - covered,
    coveragePct: Math.round((covered / total) * 100),
  };
}

export function getNextQueuedFlowBatch(limit = 6) {
  return ASTRA_48_PORTRAIT_MANIFEST.filter((x) => x.status === 'queued-for-flow').slice(0, limit);
}
