// ISOLATED DATA MODULE: Kitab B — Tajul Muluk al-Murassa' (Percetakan Almuarif, Pulau Pinang, 149 hlm.)
// Strictly matan murni (isolated from Hasyiyah al-Raniri & Hidayat al-Mukhtar). ZERO cross-kitab data!

// Pure 28-letter Arabic Mashriqi Abjad (PDF pp. 16, 65, 124–125)
export const ABJAD_TAJUL_MULUK = Object.freeze({
  'ا': 1, 'أ': 1, 'إ': 1, 'آ': 1, 'ٱ': 1,
  'ب': 2, 'ج': 3, 'د': 4, 'ه': 5, 'ة': 5, 'و': 6, 'ز': 7,
  'ح': 8, 'ط': 9, 'ي': 10, 'ى': 10, 'ك': 20, 'ک': 20, 'ل': 30, 'م': 40, 'ن': 50,
  'س': 60, 'ع': 70, 'ف': 80, 'ص': 90, 'ق': 100, 'ر': 200, 'ش': 300,
  'ت': 400, 'ث': 500, 'خ': 600, 'ذ': 700, 'ض': 800, 'ظ': 900, 'غ': 1000,
});

// Jummal Saghir (spelled letter-name sum, PDF pp. 11 & 24: د=دال=35, أحمد=245)
export const LETTER_SPELLING_SAGHIR = Object.freeze({
  'ا': 'الف', 'أ': 'الف', 'إ': 'الف', 'آ': 'الف', 'ب': 'با', 'ج': 'جيم', 'د': 'دال',
  'ه': 'ها', 'ة': 'ها', 'و': 'واو', 'ز': 'زاي', 'ح': 'حا', 'ط': 'طا', 'ي': 'يا', 'ى': 'يا',
  'ك': 'كاف', 'ل': 'لام', 'م': 'ميم', 'ن': 'نون', 'س': 'سين', 'ع': 'عين', 'ف': 'فا',
  'ص': 'صاد', 'ق': 'قاف', 'ر': 'را', 'ش': 'شين', 'ت': 'تا', 'ث': 'ثا', 'خ': 'خا',
  'ذ': 'ذال', 'ض': 'ضاد', 'ظ': 'ظا', 'غ': 'غين',
});

// Bab 1 Fasal 1 (PDF pp. 9–10): 11 Kabisah years in 30-year cycle (NOTE: 15, NOT 16!)
export const KABISAH_30_SET = new Set([2, 5, 7, 10, 13, 15, 18, 21, 24, 26, 29]);

// Bab 1 Fasal 3 (PDF p.11) — Wasilat al-Tullab month letter offsets (1-indexed inclusive)
export const WASILAT_MONTH_LETTERS = [
  { month: 1, name: 'Muharram', letter: 'ا', val: 1 },
  { month: 2, name: 'Safar', letter: 'ج', val: 3 },
  { month: 3, name: 'Rabi\'ul Awwal', letter: 'د', val: 4 },
  { month: 4, name: 'Rabi\'ul Akhir', letter: 'و', val: 6 },
  { month: 5, name: 'Jumadil Awwal', letter: 'ز', val: 7 },
  { month: 6, name: 'Jumadil Akhir', letter: 'ب', val: 2 },
  { month: 7, name: 'Rejab', letter: 'ج', val: 3 },
  { month: 8, name: 'Sya\'ban', letter: 'ه', val: 5 },
  { month: 9, name: 'Ramadhan', letter: 'و', val: 6 },
  { month: 10, name: 'Syawal', letter: 'ا', val: 1 },
  { month: 11, name: 'Zulqa\'dah', letter: 'ب', val: 2 },
  { month: 12, name: 'Zulhijjah', letter: 'د', val: 4 },
];

// Bab 1 Fasal 5 (PDF p.13) — 8-Year Cycle (Daur Kecil) starting from Wau (و) for Y mod* 8 = 1
export const DAUR_8_FROM_WAU = [
  { rem: 1, letter: 'و', name: 'Wau', val: 6 },
  { rem: 2, letter: 'د', name: 'Dal Akhir', val: 4 },
  { rem: 3, letter: 'ا', name: 'Alif', val: 1 },
  { rem: 4, letter: 'ه', name: 'Ha', val: 5 },
  { rem: 5, letter: 'ج', name: 'Jim', val: 3 },
  { rem: 6, letter: 'ز', name: 'Zai', val: 7 },
  { rem: 7, letter: 'د', name: 'Dal Awwal', val: 4 },
  { rem: 8, letter: 'ب', name: 'Ba', val: 2 },
];

// Bab 1 Fasal 7 (PDF p.15) — Umdat al-Tullab month letters ("زبجه وابده زاج")
export const UMDAT_MONTH_LETTERS = [
  { month: 1, letter: 'ز', val: 7 }, { month: 2, letter: 'ب', val: 2 },
  { month: 3, letter: 'ج', val: 3 }, { month: 4, letter: 'ه', val: 5 },
  { month: 5, letter: 'و', val: 6 }, { month: 6, letter: 'ا', val: 1 },
  { month: 7, letter: 'ب', val: 2 }, { month: 8, letter: 'د', val: 4 },
  { month: 9, letter: 'ه', val: 5 }, { month: 10, letter: 'ز', val: 7 },
  { month: 11, letter: 'ا', val: 1 }, { month: 12, letter: 'ج', val: 3 },
];

export const YEAR_OMEN_1MUHARRAM_P22 = {
  1: { day: 'Ahad', planet: 'Syams', omen: 'Kezaliman di kalangan raja/pembesar; sedikit hujan; kurang baik untuk peperangan/pembangunan.' },
  2: { day: 'Isnin', planet: 'Qamar', omen: 'Kebaikan pada raja/hulubalang; hujan lebat; baik untuk pembangunan dan urusan besar.' },
  3: { day: 'Selasa', planet: 'Mirrikh', omen: 'Kematian orang besar, banyak pertumpahan darah, barang/makanan mahal, sedikit hujan.' },
  4: { day: 'Rabu', planet: 'Utarid', omen: 'Sederhana keadaan zaman, rakyat, dan hujan.' },
  5: { day: 'Khamis', planet: 'Musytari', omen: 'Keadilan raja/hulubalang, baik bagi qadi & fuqaha, murah rezeki, hujan subur.' },
  6: { day: 'Jumaat', planet: 'Zuhrah', omen: 'Kezaliman pembesar, perselisihan awam, sedikit hujan.' },
  7: { day: 'Sabtu', planet: 'Zuhal', omen: 'Kesukaran besar dalam pekerjaan & penghidupan, kekasaran golongan fasiq, ketakutan meluas.' },
};

// Bab 2 Fasal 1 (PDF pp. 17–19): 30 Lunar Days — Imam Ja'far al-Sadiq
export const LUNAR_30_JAFAR_P17 = {
  1: 'Baik (raja, dagang, musafir, tanam; sakit cepat sembuh; menyerang baik).',
  2: 'Baik (dagang, musafir, berlayar, tanam, syura); ziarah kerabat sukar; sakit lambat.',
  3: 'SEMUA BURUK — NAHAS.',
  4: 'Baik (dagang, tanam, nikah, rumah baru, raja); kerja jauh kurang baik.',
  5: 'Baik (dagang, nikah); kerja jauh, musafir, perang menyerang buruk.',
  6: 'Baik & selamat (laba dagang, berbekam, rezeki bayi mudah); sakit lambat.',
  7: 'Berhutang buruk; musafir/mencari baik; sakit berat; menyerang baik.',
  8: 'Baik (nikah, dagang, tanam, kerja dekat, sakit cepat sembuh); berlayar buruk.',
  9: 'Segala kerja buruk (musafir=sengketa), kecuali berlayar berlaba & sakit cepat sembuh.',
  10: 'Sangat baik (berlayar, dagang, tanam, nikah, musafir, perang, anak baik, sakit cepat).',
  11: 'Baik (nikah, tani, kerja dekat, anak saleh, sakit cepat); kerja jauh & menyerang buruk.',
  12: 'Berlayar buruk (kecuali urusan raja); baik menuntut ilmu, membangun, nikah, sakit cepat.',
  13: 'Semua buruk (dagang & berlayar sangat buruk); sakit cepat sembuh.',
  14: 'Semua baik (musafir, dagang, tani, sakit cepat; berlayar kembali agak lambat).',
  15: 'Sangat baik (berlayar, dagang, nikah, tanam, anak bertuah); sakit lambat.',
  16: 'SEMUA BURUK — IJMA\' HUKAMA\' NAHAS; sakit lambat.',
  17: 'Baik (raja, dagang, musafir, nikah); berlayar berat tapi berlaba; menanam buruk (tikus/curi).',
  18: 'Buruk (berlayar, bangun rumah/kota, menanam, nikah).',
  19: 'Buruk (berlayar, dagang, nikah, musafir); anak bertuah.',
  20: 'Buruk (berlayar, nikah); anak baik; musafir berfaedah.',
  21: 'SEMUA BURUK — IJMA\' HUKAMA\' NAHAS; sakit lambat.',
  22: 'Semua baik (menabur padi, menanam, sakit cepat, anak baik).',
  23: 'Semua baik (anak taat kepada Allah & ibu bapa).',
  24: 'Semua kerja buruk (berlayar, tanam buruk), kecuali anak dikasihi raja.',
  25: 'Semua kerja buruk (berlayar, kerja jauh, bangun rumah buruk; sakit berbahaya).',
  26: 'Buruk (berlayar, nikah, tanam); anak saleh & berilmu.',
  27: 'Baik (berlayar berlaba meski lambat, nikah, dagang); menebas semak buruk.',
  28: 'Baik (dagang, tanam, nikah, anak bertuah).',
  29: 'Baik (dagang, nikah, tanam, tani, sakit cepat, anak bertuah).',
  30: 'Semua baik (nikah, dagang); qaul kedua: buruk untuk sebarang pekerjaan.',
};

// Bab 2 Fasal 4 (PDF pp. 21–22): Ketika Lima
export const KETIKA_LIMA_CYCLE = [
  { key: 'Maisura', status: 'Baik', desc: 'Segala pekerjaan baik, perang menang, menghadap raja baik.' },
  { key: 'Kala', status: 'Buruk', desc: 'Segala pekerjaan buruk, dusta/sengketa, perang kalah.' },
  { key: 'Sri', status: 'Baik', desc: 'Segala pekerjaan baik; menyerang baik, diserang buruk.' },
  { key: 'Brahma', status: 'Buruk', desc: 'Segala pekerjaan buruk (qaul lain: menyerang baik, diserang buruk).' },
  { key: 'Bisnu', status: 'Buruk', desc: 'Segala pekerjaan buruk, sengketa, menanam buruk.' },
];
export const KETIKA_LIMA_SLOTS = ['Pagi', 'Tengah Naik', 'Tengah Hari', 'Tengah Turun', 'Petang'];

// Bab 2 Fasal 7 (PDF pp. 24–25): 7 Verbatim printed anomalies in Ja'far al-Sadiq Mod-9 table
export const FASAL7_RAW_ANOMALIES = Object.freeze({
  '2-5': 2,
  '3-7': 7,
  '5-9': 9,
  '6-8': 8,
  '6-7': 6,
  '7-9': 9,
  '8-9': 8,
});

// Bab 2 Fasal 9 (PDF p.27): Lauh al-Hayat & Lauh al-Mamat (Syams al-Ma'arif)
// Raw print has 21 duplicated (missing 12) and 28 in BOTH tablets (missing 27)!
export const LAUH_HAYAT_RAW_P27 = new Set([1, 2, 3, 7, 11, 13, 14, 16, 17, 19, 20, 22, 23, 26, 28]);
export const LAUH_HAYAT_FIXED_P27 = new Set([1, 2, 3, 7, 11, 13, 14, 16, 17, 19, 20, 22, 23, 26, 28]);
export const LAUH_MAMAT_FIXED_P27 = new Set([4, 5, 6, 8, 9, 10, 12, 15, 18, 21, 24, 25, 27, 29, 30]);

// PDF p.65: Rejang 30 Hari Ghalib-Maghlub Hewan (Days 13 & 14 MISSING in print!)
export const REJANG_30_TAJUL_P65 = {
  1: 'Kuda — Singa memerang Lembu', 2: 'Kijang — Lembu memerang Gajah',
  3: 'Harimau — Gajah memerang Anjing', 4: 'Kucing — Anjing memerang Harimau',
  5: 'Sapi — Harimau memerang Babi', 6: 'Kerbau — Babi memerang Gajah',
  7: 'Tikus — Gajah memerang Harimau', 8: 'Lembu — Harimau memerang Babi',
  9: 'Anjing — Babi memerang Kuda', 10: 'Naga — Kuda memerang Singa',
  11: 'Kambing — Singa memerang Babi', 12: 'Mayang — Babi memerang Kuda Lembu',
  13: null, 14: null, // HILANG DI CETAKAN
  15: 'Ikan — Lembu memerang Singa', 16: 'Babi — Singa memerang Harimau',
  17: 'Helang — Harimau memerang Kuda', 18: 'Halipan — Kuda memerang Anjing',
  19: 'Harang — Anjing memerang Lembu', 20: 'Hantu — Lembu memerang Gajah',
  21: 'Harang — Gajah memerang Harimau', 22: 'Orang — Harimau memerang Babi',
  23: 'Rajuni — Babi memerang Kuda', 24: 'Padi — Kuda memerang Singa',
  25: 'Pasak — Singa memerang Lembu', 26: 'Pukang — Kambing memerang Harimau',
  27: 'Parang — Harimau memerang Anjing', 28: 'Punai — Anjing memerang Singa',
  29: 'Penyu — Singa memerang Gajah', 30: 'Fashah — Gajah memerang Singa',
};

// Pemulihan Verbatim Hari 13 & 14 dari Manuskrip Perpustakaan Negara Malaysia MSS 1230 (Ketika Rejang, ~1800 M, hlm. 7–8)
// HANYA dipakai pada Mode Penyempurnaan (badge ENHANCEMENT terpisah, tidak menimpa Mode Asli Penang!)
export const REJANG_MSS1230_RESTORED = Object.freeze({
  13: 'Gajah — Qaul Jayatalu baik berjalan & menang dari lawan, hajat diperoleh, anak lahir bakal kaya; kurang baik nikah/berlayar (PNM MSS 1230 hlm. 7)',
  14: 'Singa — Hari penciptaan Syurga, Neraka, Arasy & Kursi; barang kerja, berniaga & berkahwin baik; berjalan tiada bertemu lawan namun tetap hati-hati (PNM MSS 1230 hlm. 7–8)',
});

// PDF pp. 125–126 (Resensi Lengkap 45 Pasangan) + catatan varian p.63 & p.115
export const JODOH_45_TAJUL_P125 = Object.freeze({
  '1-1': { status: 'Baik', text: 'Sediakala sukacita, bersatu bicara, serasi tiada bersalahan; bala jauh daripadanya.' },
  '1-2': { status: 'Sangat Baik', text: 'Sentosa baik antara keduanya, sukacita, berkasih-kasihan, beroleh rezeki dan beranak.' },
  '1-3': { status: 'Sedang', text: 'Ada perkelahian di antara keduanya, tetapi keduanya kekal kediamannya.' },
  '1-4': { status: 'Buruk', text: 'Tiada sebicara, bersalahan jua, tiada kekal kediamannya.' },
  '1-5': { status: 'Buruk', text: 'Tiada baik kesudahannya, bercerai jua.' },
  '1-6': { status: 'Baik', text: 'Baik, merasi antara keduanya, berkasih-kasihan, sediakala sukacita.' },
  '1-7': { status: 'Buruk', text: 'Tiada baik keduanya, berseteru jua.' },
  '1-8': { status: 'Buruk', text: 'Dukacita lagi papa hidupnya.' },
  '1-9': { status: 'Sedang', text: 'Kekal tetapi sukar kediamannya, kurang suka hati.' },
  '2-2': { status: 'Sedang', text: 'Kekal tetapi tiada berkasih-kasihan, berlainan hati. [Catatan p.62: sempat terpindah cetak ke Ilmu Nafas]' },
  '2-3': { status: 'Buruk', text: 'Tiada baik kesudahannya, cerai jua tiada lama.' },
  '2-4': { status: 'Sedang', text: 'Kekal tetapi tiada berkasih-kasihan.' },
  '2-5': { status: 'Kurang Baik', text: 'Kekal tetapi kurang baik padahannya.' },
  '2-6': { status: 'Buruk', text: 'Tiada baik kediamannya, berbuat jahat keadaannya, cerai jua.' },
  '2-7': { status: 'Sangat Baik', text: 'Baik, berkasih-kasihan, serasi tiada bersalahan, sempurna kediamannya.' },
  '2-8': { status: 'Buruk', text: 'Tiada baik, kesukaran sediakala, tiada suka hati.' },
  '2-9': { status: 'Sangat Baik', text: 'Baik, serasi, berkasih-kasihan, beroleh rezeki banyak nikmat.' },
  '3-3': { status: 'Buruk', text: 'Tiada baik, tiada kekal, bercerai jua. [Catatan p.115: salah cetak jadi (3,4)]' },
  '3-4': { status: 'Buruk', text: 'Tiada kekal, jahat datangnya.' },
  '3-5': { status: 'Buruk', text: 'Bercerai jua, tiada kekal kediamannya.' },
  '3-6': { status: 'Sedang', text: 'Kekal tetapi banyak bicara dan makarnya.' },
  '3-7': { status: 'Baik', text: 'Baik keduanya, berkasih-kasihan lagi kekal.' },
  '3-8': { status: 'Sangat Baik', text: 'Baik, serasi, beroleh pencaharian, sukacita kekal, dikasihi manusia.' },
  '3-9': { status: 'Buruk', text: 'Tiada baik, berkelahi seperti air dengan api (p.63: air dengan minyak).' },
  '4-4': { status: 'Buruk', text: 'Tiada kekal kediamannya, cerai jua.' },
  '4-5': { status: 'Kurang Baik', text: 'Berkasih-kasihan tetapi lekas bercerai, tiada lama.' },
  '4-6': { status: 'Buruk', text: 'Kesukaran sediakala, tiada baik kediamannya.' },
  '4-7': { status: 'Buruk', text: 'Tiada kekal, tiada serasi, jahat datangnya.' },
  '4-8': { status: 'Baik', text: 'Keduanya baik muafakat sediakala, baik kediamannya.' },
  '4-9': { status: 'Buruk', text: 'Tiada baik, berbantah lagi berkelahian.' },
  '5-5': { status: 'Buruk', text: 'Tiada baik, berkelahian sediakala, dikhuatirkan bercerai.' },
  '5-6': { status: 'Sangat Baik', text: 'Baik, berkasih-kasihan sediakala, sempurna kediamannya.' },
  '5-7': { status: 'Baik', text: 'Baik tetapi ada sedikit berlainan (p.63: sedikit sakit); jika bersebab sempurna baik.' },
  '5-8': { status: 'Sangat Baik', text: 'Baik, berkasih-kasihan, serasi, kekal, beroleh anak & pencaharian.' },
  '5-9': { status: 'Sedang', text: 'Baik sederhana; jika berbuat baik jadi baik, jika jahat jadi jahat.' },
  '6-6': { status: 'Baik', text: 'Kekal, pekerjaan seperti raja-raja, rezeki murah (p.63 salah cetak 6,5; dikonfirmasi p.115!).' },
  '6-7': { status: 'Sedang', text: 'Kekal tetapi hatinya berlainan, tiada benar bicaranya.' },
  '6-8': { status: 'Sangat Baik', text: 'Baik, serasi, segan, berkasih-kasihan, sukacita tiada bersalahan.' },
  '6-9': { status: 'Sedang', text: 'Baik, segan dan serasi tetapi batin perlu dijaga agar tetap suci.' },
  '7-7': { status: 'Buruk', text: 'Sediakala berseteru dan bersalahan.' },
  '7-8': { status: 'Buruk', text: 'Tiada segan lagi tiada berkasih-kasihan, bercerai jua.' },
  '7-9': {
    status: 'Varian 3 Resensi',
    text: 'p.126: Tiada baik tetapi kekal | p.63: Baik tetapi tiada kekal | p.115: Beroleh kebajikan namun bercampur baik & jahat.',
    hasRecensionDiff: true,
  },
  '8-8': { status: 'Sangat Baik', text: 'Beroleh kebajikan, rezeki, dan nikmat (p.63: inilah sempurna baik).' },
  '8-9': { status: 'Sangat Baik', text: 'Baik hal, segan, berkasih-kasihan, sediakala sukacita.' },
  '9-9': { status: 'Sedang', text: 'Kekal kediamannya tetapi berkelahian sediakala.' },
});

export const KASIH_BENCI_MOD6_P115 = {
  1: 'Laki-laki kasih',
  2: 'Perempuan kasih',
  3: 'Sama-sama kasih',
  4: 'Laki-laki benci',
  5: 'Perempuan benci',
  6: 'Sama-sama benci',
};

export const LETAK_CELAKA_MOD9_P122 = {
  1: 'Mata kanan', 2: 'Mata kiri', 3: 'Telinga kanan', 4: 'Telinga kiri',
  5: 'Hidung kanan', 6: 'Hidung kiri', 7: 'Mulut', 8: 'Ari-ari',
  9: 'Farajnya (perempuan) / Zakarnya (laki-laki — catatan editor hlm. 122)',
};

// PDF pp. 63–64 & 107: Naga Mengedar di Bumi (4 Hijri Quarters)
export const NAGA_4_KUARTAL_P63 = [
  { months: [3, 4, 5], label: 'Rabi\'ul Awwal, Rabi\'ul Akhir, Jumadil Awwal', kepala: 'Barat (Maghrib)', ekor: 'Timur (Masyriq)', perut: 'Selatan', belakang: 'Utara', startWork: 'Barat Daya' },
  { months: [6, 7, 8], label: 'Jumadil Akhir, Rejab, Sya\'ban', kepala: 'Timur (Masyriq)', ekor: 'Barat (Maghrib)', perut: 'Utara', belakang: 'Selatan', startWork: 'Timur Laut' },
  { months: [9, 10, 11], label: 'Ramadhan, Syawal, Zulqa\'dah', kepala: 'Selatan', ekor: 'Utara', perut: 'Barat (Maghrib)', belakang: 'Timur (Masyriq)', startWork: 'Barat Daya' },
  { months: [12, 1, 2], label: 'Zulhijjah, Muharram, Safar', kepala: 'Utara', ekor: 'Selatan', perut: 'Timur (Masyriq)', belakang: 'Barat (Maghrib)', startWork: 'Barat Laut' },
];

// PDF p.64: Jekian / Rijalul Ghaib 10-Day Cycle (CCW from SE; Day 9 missing in diagram -> Di Langit from text!)
export const JEKIAN_10_P64 = {
  1: { dir: 'Tenggara (SE)', advice: 'Mulai berhuma, bertanam, dan berniaga dari Tenggara baik.' },
  2: { dir: 'Timur Jati (E)', advice: 'Berlayar baik, beroleh angin; jangan hadapi langsung, iringi/belakangi.' },
  3: { dir: 'Timur Laut (NE)', advice: 'Iringi / belakangi arah Timur Laut.' },
  4: { dir: 'Utara Jati (N)', advice: 'Berlayar ke Timur baik; belakangi Utara.' },
  5: { dir: 'Barat Laut (NW)', advice: 'Belakangi arah Barat Laut.' },
  6: { dir: 'Barat Jati (W)', advice: 'Dari Barat berjalan/bertanam sangat baik; ke Barat jangan.' },
  7: { dir: 'Barat Daya (SW)', advice: 'Belakangi arah Barat Daya.' },
  8: { dir: 'Selatan (S)', advice: 'Tiada baik ke rimba, laut, atau berjanji menghadap Selatan.' },
  9: { dir: 'Di Langit', advice: 'Menghadap raja & segala kerja baik, namun menyeberang amat sukar.', missingInDiagram: true },
  10: { dir: 'Di Bumi (tengadah ke langit)', advice: 'Mendirikan rumah berbahaya; hindari menggali/pacak tiang.' },
};

// PDF p.108–109: Nahas Tahun Akbar + Kala + Celaka (Rabi'ul Awwal missing at p.108->109 break!)
export const NAHAS_TAHUN_AKBAR_P108 = {
  1: { akbar: [28], kala: [3, 20], celaka: [10] },
  2: { akbar: [10], kala: [7, 10], celaka: [12] },
  3: { akbar: [4, 14], kala: null, celaka: null, missingInP109: true }, // p.108 lists 4 & 14; p.109 skips R.Awwal!
  4: { akbar: [8], kala: [4, 24], celaka: [14] },
  5: { akbar: [22], kala: [8, 20], celaka: [12] },
  6: { akbar: [20], kala: [22], celaka: [12] },
  7: { akbar: [12], kala: [20, 12], celaka: [17] },
  8: { akbar: [29], kala: [12, 4], celaka: [4] },
  9: { akbar: [27], kala: [6], celaka: [8] },
  10: { akbar: [22], kala: [24, 11], celaka: [8], p108Variant: 28 },
  11: { akbar: [28], kala: [4, 27], celaka: [18] },
  12: { akbar: [28], kala: [], celaka: [18] },
};

// PDF p.30–32: Fal Nama-Nama Rasul & Malaikat (16 exact 4-bit codes of {ه, و})
export const FAL_RASUL_16_P30 = [
  { num: 1, code: 'ه و و و', name: 'Jibril AS', status: 'Sangat Baik', omen: 'Rezeki mudah, ilmu cepat, berwibawa, selamat dari dengki.' },
  { num: 2, code: 'و ه و ه', name: 'Israfil AS', status: 'Baik', omen: 'Sakit cepat sembuh, pelayaran sukacita, dipelihara Allah.' },
  { num: 3, code: 'و و و و', name: 'Mika\'il AS', status: 'Sangat Baik', omen: 'Rezeki mudah, jodoh baik, pelayaran lambat tetapi selamat.' },
  { num: 4, code: 'ه و ه و', name: 'Izra\'il AS', status: 'Sangat Buruk', omen: 'Rugi/binasa; tangguhkan 3 hari. [Catatan pinggir Syaikh Ahmad al-Fatani hlm. 32: rekaan tanpa asal!]' },
  { num: 5, code: 'ه ه و و', name: 'Musa AS', status: 'Sangat Baik', omen: 'Bertemu keluarga jauh, sakit cepat sembuh; bersabar jika berlayar.' },
  { num: 6, code: 'ه و و ه', name: 'Isa AS', status: 'Sangat Baik', omen: 'Harta halal, ilmu, laba, nikah baik; perbanyak sedekah.' },
  { num: 7, code: 'و ه ه ه', name: 'Dawud AS', status: 'Sangat Buruk', omen: 'Gagal/kandas; bersedekah. [Dikritik keras Syaikh Ahmad al-Fatani di hlm. 32!]' },
  { num: 8, code: 'و ه و و', name: 'Ibrahim AS', status: 'Sangat Baik', omen: 'Terpelihara dari bala, pelayaran selamat, sakit segera pulih.' },
  { num: 9, code: 'و و ه و', name: 'Isma\'il AS', status: 'Sangat Baik', omen: 'Selamat dari bahaya, berlaba, pelayaran selamat.' },
  { num: 10, code: 'و ه ه و', name: 'Yusuf AS', status: 'Baik', omen: 'Pahit/cemas di awal namun cepat berbalik gembira & berhasil.' },
  { num: 11, code: 'و و ه ه', name: 'Yahya AS', status: 'Sangat Baik', omen: 'Sukacita, rezeki mudah, rahsia terbuka, cepat sembuh.' },
  { num: 12, code: 'ه و ه ه', name: '(Tidak Bernama di Kitab)', status: 'Sangat Buruk', omen: 'Dukacita & fitnah; mandi limau & bersedekah 7 hari.' },
  { num: 13, code: 'ه ه ه و', name: 'Nuh AS', status: 'Sangat Baik', omen: 'Bertemu kekasih, ilmu, harta, sakit cepat, dikasihi pembesar.' },
  { num: 14, code: 'و و و ه', name: 'Idris AS', status: 'Sangat Baik', omen: 'Bahagia dunia akhirat, cepat berhasil, berharta.' },
  { num: 15, code: 'ه ه و ه', name: 'Ya\'qub AS', status: 'Sangat Baik', omen: 'Perjalanan selamat, rezeki bertambah, umur panjang, laba besar.' },
  { num: 16, code: 'ه ه ه ه', name: 'Muhammad SAW', status: 'Sangat Baik', omen: 'Segala kerja sempurna, pertolongan Allah & berkat senantiasa bertambah.' },
];
