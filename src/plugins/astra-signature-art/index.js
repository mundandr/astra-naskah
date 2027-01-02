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
    sapphire: '#0f2b5c',
    emerald: '#0f766e',
    crimsonPlum: '#7a1f45',
    turquoise: '#0891b2',
    champagneGold: '#e5b85c',
    twilightCoral: '#e07a5f',
  },
  colorRule: 'Vibrant jewel-toned multi-color editorial gouache (sapphire, turquoise, emerald, crimson-plum, twilight coral, saffron-gold) — NEVER flat monochrome brown or sepia!',
  framingRule: 'Strict waist-up / chest-up behind carved wooden podium, ship rail, study desk, or veranda balustrade (never full head-to-toe body).',
  contentGuard: 'Zero text, zero letters/numbers, zero watermarks, zero religious symbols (no crescents, domes, calligraphy, or crosses).',
  signaturePromptPrefix: 'Signature Astra Naskah vibrant jewel-toned 2D editorial gouache storytelling scene (NOT monochrome brown), waist-up portrait with authentic historical likeness of',
  signaturePromptSuffix: 'luminous multi-colored sky with delicate golden geometric astrolabe orbital rings, lower body completely hidden behind foreground desk/railing/podium, zero text, zero letters, zero watermarks, zero religious symbols',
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
  { weekSlot: 25, figure: 'Abu Rayhan al-Biruni',           status: 'verified-signature', file: './assets/renungan/renungan-m07.jpg' },
  { weekSlot: 26, figure: 'Al-Khawarizmi',                  status: 'verified-signature', file: './assets/renungan/renungan-w26.jpg' },
  { weekSlot: 27, figure: 'Ibn al-Haytham',                 status: 'verified-signature', file: './assets/renungan/renungan-w27.jpg' },
  { weekSlot: 28, figure: 'Fatimah al-Fihri',               status: 'verified-signature', file: './assets/renungan/renungan-w28.jpg' },
  { weekSlot: 29, figure: 'Albert Einstein',                status: 'verified-signature', file: './assets/renungan/renungan-m08.jpg' },
  { weekSlot: 30, figure: 'Marie Curie',                    status: 'verified-signature', file: './assets/renungan/renungan-w30.jpg' },
  { weekSlot: 31, figure: 'Nikola Tesla',                   status: 'verified-signature', file: './assets/renungan/renungan-w31.jpg' },
  { weekSlot: 32, figure: 'Katherine Johnson',              status: 'verified-signature', file: './assets/renungan/renungan-w32.jpg' },
  { weekSlot: 33, figure: 'Imam al-Bukhari',                status: 'verified-signature', file: './assets/renungan/renungan-w33.jpg' },
  { weekSlot: 34, figure: 'Imam asy-Syafi’i',               status: 'verified-signature', file: './assets/renungan/renungan-w34.jpg' },
  { weekSlot: 35, figure: 'Ibnu Battutah',                  status: 'verified-signature', file: './assets/renungan/renungan-w35.jpg' },
  { weekSlot: 36, figure: 'Imam al-Ghazali',                status: 'verified-signature', file: './assets/renungan/renungan-w36.jpg' },
  { weekSlot: 37, figure: 'Ibnu Sina (Avicenna)',           status: 'verified-signature', file: './assets/renungan/renungan-m10.jpg' },
  { weekSlot: 38, figure: 'dr. Cipto Mangunkusumo',         status: 'verified-signature', file: './assets/renungan/renungan-w38.jpg' },
  { weekSlot: 39, figure: 'Florence Nightingale',           status: 'verified-signature', file: './assets/renungan/renungan-w39.jpg' },
  { weekSlot: 40, figure: 'dr. Wahidin Soedirohoesodo',     status: 'verified-signature', file: './assets/renungan/renungan-w40.jpg' },
  { weekSlot: 41, figure: 'Thomas Alva Edison',             status: 'verified-signature', file: './assets/renungan/renungan-m11.jpg' },
  { weekSlot: 42, figure: 'Abraham Lincoln',                status: 'verified-signature', file: './assets/renungan/renungan-w42.jpg' },
  { weekSlot: 43, figure: 'Muhammad Ali',                   status: 'verified-signature', file: './assets/renungan/renungan-w43.jpg' },
  { weekSlot: 44, figure: 'Susi Susanti',                   status: 'verified-signature', file: './assets/renungan/renungan-w44.jpg' },
  { weekSlot: 45, figure: 'Umar bin Abdul Aziz',            status: 'verified-signature', file: './assets/renungan/renungan-w45.jpg' },
  { weekSlot: 46, figure: 'Salahuddin al-Ayyubi',           status: 'verified-signature', file: './assets/renungan/renungan-w46.jpg' },
  { weekSlot: 47, figure: 'Syafruddin Prawiranegara',       status: 'verified-signature', file: './assets/renungan/renungan-w47.jpg' },
  { weekSlot: 48, figure: 'K.H. Maimoen Zubair (Mbah Moen)', status: 'verified-signature', file: './assets/renungan/renungan-w48.jpg' },
]);

// Complete 48-week stock manifest for Seri 2027 (48 distinct historical figures)
export const ASTRA_2027_PORTRAIT_MANIFEST = Object.freeze([
  { weekSlot: 1,  figure: 'Tan Malaka',                      status: 'verified-signature', file: './assets/renungan/renungan-2027-w01.jpg' },
  { weekSlot: 2,  figure: 'Kasman Singodimedjo',             status: 'verified-signature', file: './assets/renungan/renungan-2027-w02.jpg' },
  { weekSlot: 3,  figure: 'Socrates',                        status: 'verified-signature', file: './assets/renungan/renungan-2027-w03.jpg' },
  { weekSlot: 4,  figure: 'Diogenes dari Sinope',            status: 'verified-signature', file: './assets/renungan/renungan-2027-w04.jpg' },
  { weekSlot: 5,  figure: 'Chairil Anwar',                   status: 'verified-signature', file: './assets/renungan/renungan-2027-w05.jpg' },
  { weekSlot: 6,  figure: 'Raja Ali Haji',                   status: 'verified-signature', file: './assets/renungan/renungan-2027-w06.jpg' },
  { weekSlot: 7,  figure: 'Jalaluddin Rumi',                 status: 'verified-signature', file: './assets/renungan/renungan-2027-w07.jpg' },
  { weekSlot: 8,  figure: 'Murasaki Shikibu',                status: 'verified-signature', file: './assets/renungan/renungan-2027-w08.jpg' },
  { weekSlot: 9,  figure: 'Martha Christina Tiahahu',        status: 'verified-signature', file: './assets/renungan/renungan-2027-w09.jpg' },
  { weekSlot: 10, figure: 'Dewi Sartika',                    status: 'verified-signature', file: './assets/renungan/renungan-2027-w10.jpg' },
  { weekSlot: 11, figure: 'Harriet Tubman',                  status: 'verified-signature', file: './assets/renungan/renungan-2027-w11.jpg' },
  { weekSlot: 12, figure: 'Malala Yousafzai',                status: 'verified-signature', file: './assets/renungan/renungan-2027-w12.jpg' },
  { weekSlot: 13, figure: 'Mansa Musa',                      status: 'verified-signature', file: './assets/renungan/renungan-2027-w13.jpg' },
  { weekSlot: 14, figure: 'Laksamana Cheng Ho',              status: 'verified-signature', file: './assets/renungan/renungan-2027-w14.jpg' },
  { weekSlot: 15, figure: 'Ratu Shima',                      status: 'verified-signature', file: './assets/renungan/renungan-2027-w15.jpg' },
  { weekSlot: 16, figure: 'Mahatma Gandhi',                  status: 'verified-signature', file: './assets/renungan/renungan-2027-w16.jpg' },
  { weekSlot: 17, figure: 'Ahmad ibn Majid',                 status: 'verified-signature', file: './assets/renungan/renungan-2027-w17.jpg' },
  { weekSlot: 18, figure: 'Nellie Bly',                      status: 'verified-signature', file: './assets/renungan/renungan-2027-w18.jpg' },
  { weekSlot: 19, figure: 'Ernest Shackleton',               status: 'verified-signature', file: './assets/renungan/renungan-2027-w19.jpg' },
  { weekSlot: 20, figure: 'Roald Amundsen',                  status: 'verified-signature', file: './assets/renungan/renungan-2027-w20.jpg' },
  { weekSlot: 21, figure: 'Mimar Sinan',                     status: 'verified-signature', file: './assets/renungan/renungan-2027-w21.jpg' },
  { weekSlot: 22, figure: 'Ludwig van Beethoven',            status: 'verified-signature', file: './assets/renungan/renungan-2027-w22.jpg' },
  { weekSlot: 23, figure: 'Raden Saleh',                     status: 'verified-signature', file: './assets/renungan/renungan-2027-w23.jpg' },
  { weekSlot: 24, figure: 'Affandi',                         status: 'verified-signature', file: './assets/renungan/renungan-2027-w24.jpg' },
  { weekSlot: 25, figure: 'Ibnu Khaldun',                    status: 'verified-signature', file: './assets/renungan/renungan-2027-w25.jpg' },
  { weekSlot: 26, figure: 'Ada Lovelace',                    status: 'verified-signature', file: './assets/renungan/renungan-2027-w26.jpg' },
  { weekSlot: 27, figure: 'Al-Jazari',                       status: 'verified-signature', file: './assets/renungan/renungan-2027-w27.jpg' },
  { weekSlot: 28, figure: 'Alan Turing',                     status: 'verified-signature', file: './assets/renungan/renungan-2027-w28.jpg' },
  { weekSlot: 29, figure: 'Alexander Fleming',               status: 'verified-signature', file: './assets/renungan/renungan-2027-w29.jpg' },
  { weekSlot: 30, figure: 'Tu Youyou',                       status: 'verified-signature', file: './assets/renungan/renungan-2027-w30.jpg' },
  { weekSlot: 31, figure: 'Louis Pasteur',                   status: 'verified-signature', file: './assets/renungan/renungan-2027-w31.jpg' },
  { weekSlot: 32, figure: 'Galileo Galilei',                 status: 'verified-signature', file: './assets/renungan/renungan-2027-w32.jpg' },
  { weekSlot: 33, figure: 'Imam Malik bin Anas',             status: 'verified-signature', file: './assets/renungan/renungan-2027-w33.jpg' },
  { weekSlot: 34, figure: 'Imam Abu Hanifah',                status: 'verified-signature', file: './assets/renungan/renungan-2027-w34.jpg' },
  { weekSlot: 35, figure: 'Imam Ahmad bin Hanbal',           status: 'verified-signature', file: './assets/renungan/renungan-2027-w35.jpg' },
  { weekSlot: 36, figure: 'Syekh Nawawi al-Bantani',         status: 'verified-signature', file: './assets/renungan/renungan-2027-w36.jpg' },
  { weekSlot: 37, figure: 'Chiune Sugihara',                 status: 'verified-signature', file: './assets/renungan/renungan-2027-w37.jpg' },
  { weekSlot: 38, figure: 'Irena Sendler',                   status: 'verified-signature', file: './assets/renungan/renungan-2027-w38.jpg' },
  { weekSlot: 39, figure: 'Wangari Maathai',                 status: 'verified-signature', file: './assets/renungan/renungan-2027-w39.jpg' },
  { weekSlot: 40, figure: 'A.R. Baswedan',                   status: 'verified-signature', file: './assets/renungan/renungan-2027-w40.jpg' },
  { weekSlot: 41, figure: 'Orville & Wilbur Wright',         status: 'verified-signature', file: './assets/renungan/renungan-2027-w41.jpg' },
  { weekSlot: 42, figure: 'Helen Keller',                    status: 'verified-signature', file: './assets/renungan/renungan-2027-w42.jpg' },
  { weekSlot: 43, figure: 'Walt Disney',                     status: 'verified-signature', file: './assets/renungan/renungan-2027-w43.jpg' },
  { weekSlot: 44, figure: 'Rudy Hartono',                    status: 'verified-signature', file: './assets/renungan/renungan-2027-w44.jpg' },
  { weekSlot: 45, figure: 'Sunan Kalijaga (Raden Said)',     status: 'verified-signature', file: './assets/renungan/renungan-2027-w45.jpg' },
  { weekSlot: 46, figure: 'Abah Guru Sekumpul',              status: 'verified-signature', file: './assets/renungan/renungan-2027-w46.jpg' },
  { weekSlot: 47, figure: 'K.H. Zainuddin MZ',               status: 'verified-signature', file: './assets/renungan/renungan-2027-w47.jpg' },
  { weekSlot: 48, figure: 'Bung Tomo (Sutomo)',              status: 'verified-signature', file: './assets/renungan/renungan-2027-w48.jpg' },
]);

export const ASTRA_PORTRAIT_MANIFEST_BY_YEAR = Object.freeze({
  2026: ASTRA_48_PORTRAIT_MANIFEST,
  2027: ASTRA_2027_PORTRAIT_MANIFEST,
});

export function resolveSignaturePortraitForWeek(weekSlot, year = 2026) {
  const manifest = ASTRA_PORTRAIT_MANIFEST_BY_YEAR[Number(year)] || ASTRA_48_PORTRAIT_MANIFEST;
  const entry = manifest.find((x) => x.weekSlot === Number(weekSlot));
  const file = entry?.file || '';
  return {
    year: Number(year) === 2027 ? 2027 : 2026,
    weekSlot: Number(weekSlot),
    figure: entry?.figure || '',
    status: entry?.status || 'queued-for-flow',
    file,
    assetPath: file,
    hasVerifiedArt: Boolean(file),
  };
}

export function getSignatureStockSummary(year = 2026) {
  const manifest = ASTRA_PORTRAIT_MANIFEST_BY_YEAR[Number(year)] || ASTRA_48_PORTRAIT_MANIFEST;
  const total = manifest.length;
  const verifiedSignature = manifest.filter((x) => x.status === 'verified-signature').length;
  const verifiedClassical = manifest.filter((x) => x.status === 'verified-classical').length;
  const covered = verifiedSignature + verifiedClassical;
  return {
    year: Number(year) === 2027 ? 2027 : 2026,
    total,
    verifiedSignature,
    verifiedClassical,
    covered,
    queued: total - covered,
    coveragePct: Math.round((covered / total) * 100),
  };
}

export function getAllSeriesStockSummary() {
  const s2026 = getSignatureStockSummary(2026);
  const s2027 = getSignatureStockSummary(2027);
  const total = s2026.total + s2027.total;
  const covered = s2026.covered + s2027.covered;
  return {
    years: [2026, 2027],
    total,
    covered,
    queued: total - covered,
    coveragePct: Math.round((covered / total) * 100),
    byYear: { 2026: s2026, 2027: s2027 },
  };
}

export function getNextQueuedFlowBatch(limit = 6, year = 2026) {
  const manifest = ASTRA_PORTRAIT_MANIFEST_BY_YEAR[Number(year)] || ASTRA_48_PORTRAIT_MANIFEST;
  return manifest.filter((x) => x.status === 'queued-for-flow').slice(0, limit);
}

// =========================================================================
// NEXT-YEAR (YEAR 2) 48 NEW STORYTELLING EVENT-SCENE PORTRAIT MANIFEST
// Distinct waist-up action poses & vibrant multi-color jewel settings (ship decks, mountain passes,
// wind tunnels, conference tables, starry observatories, ocean harbors) capturing each figure's iconic lesson!
// =========================================================================
const YEAR2_SCENE_SPECS = Object.freeze([
  ['B.J. Habibie', 'Terowongan Angin & Sayap Pesawat N250', 'leaning over glowing blueprint table holding sleek silver wing model inside bright cobalt-teal aerospace lab', 'cobalt blue, luminous turquoise & warm gold'],
  ['Mohammad Hatta', 'Meja Diplomasi KMB Den Haag', 'adjusting spectacles beside vintage leather briefcase & carved conference table with emerald velvet drapes', 'emerald green, sapphire twilight & ivory gold'],
  ['Mohammad Natsir', 'Mosi Integral di Mimbar Parlemen', 'gesturing calmly from carved teak parliament podium wearing neat jas tambal with deep teal-gold hall behind', 'deep teal, warm amber & sapphire blue'],
  ['Hoegeng Iman Santoso', 'Mengatur Lalu Lintas di Persimpangan Hujan', 'saluting warmly from waist-up behind rain-glistened patrol barrier with vibrant twilight sky & streetlamps', 'indigo blue, silver rain & warm saffron glow'],
  ['Buya Hamka', 'Menulis Tafsir di Beranda Senja', 'resting fountain pen beside open unprinted notebook overlooking misty emerald mountain valley & coral sunset', 'emerald valley, coral twilight & deep plum'],
  ['Pramoedya Ananta Toer', 'Mesin Tik Tua di Teras Pesisir', 'typing determinedly waist-up behind antique typewriter with tropical sea breeze & magenta-turquoise dusk sky', 'turquoise sea, sunset magenta & warm ochre'],
  ['K.H. Ahmad Dahlan', 'Mengajar di Ruang Kelas Kauman', 'holding wooden pointer beside classic slate board (blank) in sunlit veranda with lush green courtyard trees', 'sunlit jade, warm cream & royal blue'],
  ['K.H. Hasyim Asy’ari', 'Musyawarah Ulama di Pendopo Jombang', 'seated waist-up behind carved wooden lectern welcoming listeners beneath indigo starry pendopo rafters', 'sapphire night, forest green & burnished gold'],
  ['Cut Nyak Dhien', 'Strategi di Pos Bukit Rimba Aceh', 'broad-featured authentic Acehnese heroine holding brass camp lantern beside wooden hill-fort rail amid emerald rainforest', 'crimson-plum, turquoise songket, emerald & coral sky'],
  ['Laksamana Malahayati', 'Komando Armada Inong Balee di Selat Malaka', 'commanding waist-up on warship bow deck holding wooden spyglass with billowing crimson-turquoise sails at sunrise', 'crimson, turquoise sea, saffron gold & indigo'],
  ['Syiah Kuala', 'Majelis Ilmu di Tepian Krueng Aceh', 'teaching calmly waist-up behind carved study balustrade overlooking shimmering turquoise river & emerald palms', 'river turquoise, royal teal & sunset gold'],
  ['Sultan Iskandar Muda', 'Inspeksi Dermaga Rempah Banda Aceh', 'standing waist-up at palace harbor balcony surveying colorful trading ships under vivid crimson-sapphire twilight', 'royal gold, ruby crimson & deep ocean blue'],
  ['R.A. Kartini', 'Menulis Surat di Jendela Pendopo Jepara', 'writing thoughtfully beside blooming jasmine & vibrant batik drape opening to pink-turquoise dawn sky', 'batik indigo, coral dawn, jade & gold'],
  ['H. Agus Salim', 'Forum Diplomasi Internasional', 'speaking persuasively waist-up behind ornate wooden conference rail in jewel-toned emerald & sapphire hall', 'emerald drape, midnight sapphire & warm gold'],
  ['Jenderal Soedirman', 'Tandu Gerilya di Lereng Gunung Berkabut', 'wrapped in traditional woven blanket & headband waist-up above misty emerald-jade mountain ridge at golden dawn', 'emerald mist, deep indigo & sunrise gold'],
  ['Sutan Sjahrir', 'Perundingan Linggarjati di Beranda Bukit', 'leaning thoughtfully over carved balcony table with vivid turquoise highlands & sunset lavender clouds behind', 'lavender dusk, turquoise hills & cobalt'],
  ['Ki Hajar Dewantara', 'Taman Siswa di Bawah Pohon Rindang', 'guiding students waist-up from sunlit veranda table surrounded by colorful tropical blossoms & clear blue sky', 'sky azure, garden emerald & warm marigold'],
  ['Rahmah El Yunusiyah', 'Merintis Sekolah Putri Padang Panjang', 'holding neat wooden book-box waist-up at arched Minang veranda overlooking vivid emerald hills & golden sky', 'crimson-gold songket, emerald & cobalt sky'],
  ['Siti Walidah (Nyai Ahmad Dahlan)', 'Dapur Umum & Pendidikan Perempuan', 'serving warmly behind woven veranda table framed by lush jade foliage & soft rose-amber sunrise', 'rose-amber sunrise, jade & ivory gold'],
  ['K.H. Zainul Arifin', 'Memimpin Barisan Penjaga Kemerdekaan', 'standing waist-up behind wooden command desk under vivid sapphire-gold dawn over Nusantara horizon', 'deep sapphire, olive-emerald & burnished gold'],
  ['K.H. Abdurrahman Wahid (Gus Dur)', 'Dialog Persaudaraan di Beranda Terbuka', 'smiling warmly waist-up behind batik-draped table surrounded by colorful garden lantern glow at twilight', 'vibrant batik teal, violet dusk & golden glow'],
  ['Sultan Hamengkubuwono IX', 'Membuka Gerbang Keraton Bagi Rakyat', 'standing waist-up behind ornate green-and-gold carved pavilion rail greeting dawn over lush Javanese trees', 'keraton emerald, antique gold & azure dawn'],
  ['Nelson Mandela', 'Menatap Laut dari Jendela Pulau Robben ke Fajar', 'standing waist-up behind stone balcony railing gazing toward bright turquoise ocean & radiant sunrise', 'turquoise ocean, coral-gold dawn & royal blue'],
  ['Baharuddin Lopa', 'Memeriksa Berkas Keadilan di Meja Hakim', 'inspecting thick blank ledger waist-up behind wooden desk with deep sapphire curtains & warm brass lamp', 'judicial sapphire, burgundy velvet & brass gold'],
  ['Abu Rayhan al-Biruni', 'Mengukur Radius Bumi dari Puncak Bukit Nandana', 'sighting a gleaming brass astrolabe waist-up behind stone parapet above colorful turquoise-rose mountain horizon', 'cobalt sky, turquoise ridge & burnished brass'],
  ['Al-Khawarizmi', 'Bayt al-Hikmah Bagdad — Meja Geometri', 'drawing pure geometric circles with brass compass waist-up inside vibrant turquoise-tiled library', 'turquoise mosaic, royal indigo & saffron gold'],
  ['Ibn al-Haytham', 'Eksperimen Cahaya Kamera Obscura', 'observing a golden beam of light through dark-sapphire chamber aperture waist-up behind wooden optical bench', 'midnight sapphire, prism cyan & radiant gold'],
  ['Fatimah al-Fihri', 'Mengawasi Pembangunan Halaman Al-Qarawiyyin', 'standing waist-up behind carved cedar balcony overlooking turquoise-emerald Fez courtyard fountain at sunset', 'emerald-turquoise zellige, plum-rose & gold'],
  ['Albert Einstein', 'Pelayaran Samudra & Biola di Geladak Kapal', 'holding wooden violin waist-up at ocean-liner ship railing beneath vivid starry indigo-turquoise sea sky', 'ocean teal, deep indigo & warm starlight'],
  ['Marie Curie', 'Cahaya Radium Biru di Laboratorium Paris', 'holding luminous cyan-blue glass flask waist-up behind wooden lab bench amid rich midnight-teal glow', 'luminous cyan, deep plum & warm copper'],
  ['Nikola Tesla', 'Menara Eksperimen Kilat Colorado', 'standing waist-up behind brass instrument console with soft violet-blue electric aurora glowing in starry sky', 'electric violet, cobalt blue & silver-gold'],
  ['Katherine Johnson', 'Menghitung Lintasan Orbit di Ruang NASA', 'working waist-up at drafting table with sweeping golden orbital trajectories curving across deep sapphire window', 'cosmic sapphire, coral sunset & radiant gold'],
  ['Imam al-Bukhari', 'Perjalanan Mencari Hadits di Kafeilah Malam', 'writing by brass lantern waist-up at wooden travel chest inside cobalt-turquoise caravanserai courtyard', 'cobalt-turquoise tiles, indigo & lamp gold'],
  ['Imam asy-Syafi’i', 'Mengajar di Serambi Sungai Nil Fustat', 'standing waist-up behind carved book lectern overlooking turquoise-gold Nile River & coral twilight sky', 'emerald cloak, turquoise Nile & coral dusk'],
  ['Ibnu Battutah', 'Berlayar di Geladak Kapal Dhow Samudra Hindia', 'holding gleaming brass astrolabe waist-up at wooden ship rail with colorful billowing sails & turquoise waves', 'deep turquoise sea, crimson sail & sapphire sky'],
  ['Imam al-Ghazali', 'Merenung di Menara Damaskus Saat Fajar', 'seated waist-up at carved wooden window ledge gazing at violet-turquoise dawn sky & peaceful courtyard trees', 'slate-teal, violet-gold dawn & emerald'],
  ['Ibnu Sina (Avicenna)', 'Meracik Herbal di Taman Botani Isfahan', 'examining emerald medicinal leaves & brass mortar waist-up behind stone garden table with vibrant flowers', 'botanical emerald, turquoise ceramic & saffron'],
  ['dr. Cipto Mangunkusumo', 'Merawat Pasien Wabah di Pos Lapangan', 'leaning waist-up behind wooden field-clinic table holding vintage stethoscope beside sunlit teal-emerald hills', 'clinic ivory, emerald hills & warm amber'],
  ['Florence Nightingale', 'Lentera Malam di Koridor Rumah Sakit Scutari', 'raising glowing brass lantern waist-up behind arched hospital balustrade overlooking deep sapphire-turquoise sea', 'sapphire night, warm amber glow & crimson trim'],
  ['dr. Wahidin Soedirohoesodo', 'Gagasan Dana Pelajar di Pendopo Yogyakarta', 'conversing warmly waist-up behind carved wooden table with lush emerald palms & coral-gold sky outside', 'emerald-gold batik, warm coral & midnight blue'],
  ['Thomas Alva Edison', 'Detik Pertama Bola Lampu Menyala di Menlo Park', 'examining glowing golden glass bulb waist-up behind cluttered oak workbench in vibrant indigo-copper workshop', 'warm tungsten gold, indigo blue & copper'],
  ['Abraham Lincoln', 'Berdiri di Jendela Fajar Saat Menulis Pidato', 'standing waist-up beside draped crimson-navy window gazing into bright turquoise-rose sunrise over river valley', 'deep navy, crimson drape & rose-gold sunrise'],
  ['Muhammad Ali', 'Momen Kemenangan Damai di Luar Ring', 'smiling confidently waist-up behind press balcony rail draped with emerald-gold floral garland & vivid stadium twilight', 'emerald, royal gold & twilight sapphire'],
  ['Susi Susanti', 'Podium Emas Barcelona yang Penuh Haru', 'holding bright golden laurel wreath waist-up behind sleek sapphire-crimson podium with colorful confetti light', 'crimson-white, cobalt blue & shimmering gold'],
  ['Umar bin Abdul Aziz', 'Mematikan Pelita Negara di Ruang Damaskus', 'pinching out tall ornate golden state lamp while small personal clay lamp glows in vivid turquoise-crimson tiled chamber', 'turquoise mosaic, royal sapphire & burgundy'],
  ['Salahuddin al-Ayyubi', 'Keadilan di Kemah Pimpinan Saat Damai', 'seated waist-up behind woven emerald-gold command table sharing cool pomegranate pitcher beneath colorful pavilion', 'emerald-gold silk, ruby accent & starry indigo'],
  ['Syafruddin Prawiranegara', 'Siaran Radio PDRI dari Hutan Bukittinggi', 'speaking waist-up into vintage brass radio microphone behind wooden jungle-post desk under emerald-violet twilight', 'jungle emerald, twilight violet & brass gold'],
  ['K.H. Maimoen Zubair (Mbah Moen)', 'Majelis Subuh di Serambi Pesantren Sarang', 'smiling serenely waist-up behind carved wooden veranda railing overlooking turquoise Java Sea sunrise & palm trees', 'turquoise sunrise sea, ivory-emerald & gold'],
]);

export const ASTRA_YEAR2_EVENT_SCENES_48 = Object.freeze(
  YEAR2_SCENE_SPECS.map(([figure, sceneTitle, pose, colorfulPalette], idx) => ({
    weekSlot: idx + 1,
    yearCycle: 2,
    figure,
    sceneTitle,
    pose,
    colorfulPalette,
    status: 'planned-year2-flow',
    prompt: `${ASTRA_SIGNATURE_STYLE_DNA.signaturePromptPrefix} ${figure}, scene "${sceneTitle}": ${pose}. Color palette: ${colorfulPalette}. ${ASTRA_SIGNATURE_STYLE_DNA.signaturePromptSuffix}.`,
  }))
);

export function resolveYear2EventSceneForWeek(weekSlot) {
  return ASTRA_YEAR2_EVENT_SCENES_48.find((x) => x.weekSlot === Number(weekSlot)) || ASTRA_YEAR2_EVENT_SCENES_48[0];
}

export function getNextYearEventScenesSummary() {
  return {
    yearCycle: 2,
    total: ASTRA_YEAR2_EVENT_SCENES_48.length,
    uniqueScenes: new Set(ASTRA_YEAR2_EVENT_SCENES_48.map((x) => x.sceneTitle)).size,
    antiMonochrome: true,
    framing: 'waist-up',
  };
}
