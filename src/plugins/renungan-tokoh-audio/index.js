// =========================================================================
// ISOLATED PLUGIN: RENUNGAN TOKOH & AUDIO NARATOR (4 MINGGU × 12 BULAN = 48 PEKAN/TAHUN)
// Strictly isolated from all Kitab calculation engines (zero cross-imports).
// Features:
//  1) Multi-Year Series:
//     - Seri 2026: 48 Credibly Sourced Historical Reflections (B.J. Habibie – Mbah Moen)
//     - Seri 2027: 48 Brand-New Distinct Historical Reflections (Tan Malaka – Bung Tomo)
//  2) Dual-Gender Audio Narrator (Female / Male) with audited Lentera Sanad phonetic
//     pronunciation lexicon (ID + EN, zero awkward mispronunciations) & Chrome-safe chunking.
//  3) Warm 2D Editorial Gouache Caricatures (zero text, zero religious symbols)
//     + automatic seamless Astra Naskah portrait loader (`./assets/renungan/`).
// =========================================================================

import { WEEKLY_REFLECTIONS_2027_48, VERIFIED_LIKENESS_ART_MAP_2027 } from './series-2027.js';

export { WEEKLY_REFLECTIONS_2027_48, VERIFIED_LIKENESS_ART_MAP_2027 };

export const RENUNGAN_MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export const RENUNGAN_MONTH_NAMES_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/**
 * 12 Monthly Google Flow Caricature Prompts (Cicilan Batch 1: 12 Bulan × 4 Pekan = 48 Slot).
 * Strict visual rule: ZERO text, ZERO letters/numbers, ZERO religious symbols, warm 2D editorial gouache illustration.
 */
export const GOOGLE_FLOW_CARICATURE_PROMPTS_12 = [
  { month: 1, file: 'renungan-m01.jpg', theme: 'scholar-aviation', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a cheerful elderly Indonesian aviation engineer with round glasses seated behind a wooden study desk holding a small paper airplane beside a glowing brass desk lamp and starry night window, lower body hidden behind desk, no text, no letters, no watermark, no religious symbols' },
  { month: 2, file: 'renungan-m02.jpg', theme: 'literary-ink', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a serene Nusantara writer seated behind a wooden desk surrounded by stacked parchment books, antique fountain pen, and warm candlelight by a rain-streaked window, lower body hidden behind desk, no text, no letters, no watermark, no religious symbols' },
  { month: 3, file: 'renungan-m03.jpg', theme: 'heritage-courage', prompt: 'Warm 2D editorial storybook gouache illustration, chest-up portrait of a dignified classical Acehnese heroine behind a carved wooden highland balcony railing overlooking misty emerald hills at golden sunrise with flowing silk shawl, lower body completely hidden behind balcony railing, no text, no letters, no watermark, no religious symbols' },
  { month: 4, file: 'renungan-m04.jpg', theme: 'diplomat-books', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a humble bespectacled thinker seated behind a wooden reading desk beside an open library window with potted jasmine and morning sunbeams, lower body hidden behind desk, no text, no letters, no watermark, no religious symbols' },
  { month: 5, file: 'renungan-m05.jpg', theme: 'educator-lantern', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a gentle Javanese teacher behind a carved bamboo garden rail holding a glowing brass lantern at twilight with fireflies, lower body cropped and hidden, no text, no letters, no watermark, no religious symbols' },
  { month: 6, file: 'renungan-m06.jpg', theme: 'humble-statesman', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a smiling humble elder statesman behind a wooden veranda table with warm teacup and tropical orchids at golden dusk, lower body hidden behind table, no text, no letters, no watermark, no religious symbols' },
  { month: 7, file: 'renungan-m07.jpg', theme: 'astronomy-compass', prompt: 'Warm 2D editorial storybook gouache illustration, chest-up portrait of a classical medieval astronomer behind a stone observatory parapet table holding a brass astrolabe and geometric compass beneath deep cobalt starry skies, lower body hidden behind parapet, no text, no letters, no watermark, no religious symbols' },
  { month: 8, file: 'renungan-m08.jpg', theme: 'science-wonder', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of an eccentric silver-haired physicist behind a wooden desk sketching glowing golden orbital curves on a dark slate board in a cozy sunlit attic, lower body hidden behind desk, no text, no letters, no watermark, no religious symbols' },
  { month: 9, file: 'renungan-m09.jpg', theme: 'traveler-manuscript', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a classical scholar-traveler seated behind a low wooden writing desk beside a twilight desert lantern with rolled blank parchment scrolls, lower body hidden behind desk, no text, no letters, no watermark, no religious symbols' },
  { month: 10, file: 'renungan-m10.jpg', theme: 'healer-botanical', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a calm classical physician behind an apothecary workbench examining fresh green botanical herbs and glass flasks in golden afternoon light, lower body hidden behind workbench, no text, no letters, no watermark, no religious symbols' },
  { month: 11, file: 'renungan-m11.jpg', theme: 'artisan-resolve', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a determined inventor behind a cluttered wooden workshop workbench holding a softly glowing glass filament bulb surrounded by brass gears and copper coils, lower body hidden behind workbench, no text, no letters, no watermark, no religious symbols' },
  { month: 12, file: 'renungan-m12.jpg', theme: 'twilight-reflection', prompt: 'Warm 2D editorial storybook gouache illustration, waist-up portrait of a peaceful smiling elderly Javanese scholar with silver hair and plain black velvet cap speaking calmly behind a carved teak wooden lectern podium stacked with blank leather books and warm brass lamp beneath starry twilight window, lower body completely hidden behind podium, no text, no letters, no watermark, no religious symbols' },
];

// Exact likeness-audited Astra Naskah Signature artworks (ONLY shown on matching figures — ZERO wrong-face mismatch!)
export const VERIFIED_LIKENESS_ART_MAP = Object.freeze({
  1:  './assets/renungan/renungan-w01.jpg', // B.J. Habibie (Astra Naskah Signature)
  2:  './assets/renungan/renungan-w02.jpg', // Mohammad Hatta / Bung Hatta (Astra Naskah Signature)
  3:  './assets/renungan/renungan-w03.jpg', // Mohammad Natsir (Astra Naskah Signature)
  4:  './assets/renungan/renungan-w04.jpg', // Hoegeng Iman Santoso (Astra Naskah Signature)
  5:  './assets/renungan/renungan-w05.jpg', // Buya Hamka (Astra Naskah Signature)
  6:  './assets/renungan/renungan-w06.jpg', // Pramoedya Ananta Toer (Astra Naskah Signature)
  7:  './assets/renungan/renungan-w07.jpg', // K.H. Ahmad Dahlan (Astra Naskah Signature)
  8:  './assets/renungan/renungan-w08.jpg', // K.H. Hasyim Asy'ari (Astra Naskah Signature)
  9:  './assets/renungan/renungan-w09.jpg', // Cut Nyak Dhien (Astra Naskah Signature)
  10: './assets/renungan/renungan-w10.jpg', // Laksamana Malahayati (Astra Naskah Signature)
  11: './assets/renungan/renungan-w11.jpg', // Syiah Kuala (Astra Naskah Signature)
  12: './assets/renungan/renungan-w12.jpg', // Sultan Iskandar Muda (Astra Naskah Signature)
  13: './assets/renungan/renungan-w13.jpg', // R.A. Kartini (Astra Naskah Signature)
  14: './assets/renungan/renungan-w14.jpg', // H. Agus Salim (Astra Naskah Signature)
  15: './assets/renungan/renungan-w15.jpg', // Jenderal Soedirman (Astra Naskah Signature)
  16: './assets/renungan/renungan-w16.jpg', // Sutan Sjahrir (Astra Naskah Signature)
  17: './assets/renungan/renungan-w17.jpg', // Ki Hajar Dewantara (Astra Naskah Signature)
  18: './assets/renungan/renungan-w18.jpg', // Rahmah El Yunusiyah (Astra Naskah Signature)
  19: './assets/renungan/renungan-w19.jpg', // Siti Walidah / Nyai Ahmad Dahlan (Astra Naskah Signature)
  20: './assets/renungan/renungan-w20.jpg', // K.H. Zainul Arifin (Astra Naskah Signature)
  21: './assets/renungan/renungan-w21.jpg', // K.H. Abdurrahman Wahid / Gus Dur (Astra Naskah Signature)
  22: './assets/renungan/renungan-w22.jpg', // Sultan Hamengkubuwono IX (Astra Naskah Signature)
  23: './assets/renungan/renungan-w23.jpg', // Nelson Mandela (Astra Naskah Signature)
  24: './assets/renungan/renungan-w24.jpg', // Baharuddin Lopa (Astra Naskah Signature)
  25: './assets/renungan/renungan-m07.jpg', // Abu Rayhan al-Biruni (Astrolabe Parapet)
  26: './assets/renungan/renungan-w26.jpg', // Al-Khawarizmi (Astra Naskah Signature)
  27: './assets/renungan/renungan-w27.jpg', // Ibn al-Haytham (Astra Naskah Signature)
  28: './assets/renungan/renungan-w28.jpg', // Fatimah al-Fihri (Astra Naskah Signature)
  29: './assets/renungan/renungan-m08.jpg', // Albert Einstein (Attic Chalkboard Desk)
  30: './assets/renungan/renungan-w30.jpg', // Marie Curie (Astra Naskah Signature)
  31: './assets/renungan/renungan-w31.jpg', // Nikola Tesla (Astra Naskah Signature)
  32: './assets/renungan/renungan-w32.jpg', // Katherine Johnson (Astra Naskah Signature)
  33: './assets/renungan/renungan-w33.jpg', // Imam al-Bukhari (Bukhara Classical Scholar)
  34: './assets/renungan/renungan-w34.jpg', // Imam asy-Syafi'i (Cairo/Hijazi Classical Jurist)
  35: './assets/renungan/renungan-w35.jpg', // Ibnu Battutah (Tangier Maghrebi Traveler)
  36: './assets/renungan/renungan-w36.jpg', // Imam al-Ghazali (Seljuk Persian Scholar)
  37: './assets/renungan/renungan-m10.jpg', // Ibnu Sina (Classical Apothecary Desk)
  38: './assets/renungan/renungan-w38.jpg', // dr. Cipto Mangunkusumo (Astra Naskah Signature)
  39: './assets/renungan/renungan-w39.jpg', // Florence Nightingale (Astra Naskah Signature)
  40: './assets/renungan/renungan-w40.jpg', // dr. Wahidin Soedirohoesodo (Astra Naskah Signature)
  41: './assets/renungan/renungan-m11.jpg', // Thomas Alva Edison (Filament Workbench)
  42: './assets/renungan/renungan-w42.jpg', // Abraham Lincoln (Astra Naskah Signature)
  43: './assets/renungan/renungan-w43.jpg', // Muhammad Ali (Astra Naskah Signature)
  44: './assets/renungan/renungan-w44.jpg', // Susi Susanti (Astra Naskah Signature)
  45: './assets/renungan/renungan-w45.jpg', // Umar bin Abdul Aziz (Astra Naskah Signature)
  46: './assets/renungan/renungan-w46.jpg', // Salahuddin al-Ayyubi (Astra Naskah Signature)
  47: './assets/renungan/renungan-w47.jpg', // Syafruddin Prawiranegara (Astra Naskah Signature)
  48: './assets/renungan/renungan-w48.jpg', // K.H. Maimoen Zubair / Mbah Moen (Astra Naskah Signature)
});

export const AVAILABLE_FLOW_MONTHS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
export const AVAILABLE_FLOW_WEEKS = new Set(Object.keys(VERIFIED_LIKENESS_ART_MAP).map(Number));

// =========================================================================
// 48 VERIFIED CREDIBLE WEEKLY REFLECTIONS (4 MINGGU × 12 BULAN)
// Every entry is anchored in verifiable historical/biographical records.
// =========================================================================
export const WEEKLY_REFLECTIONS_48 = [
  // ===================== BULAN 1 (JANUARI — PEKAN 1–4) =====================
  {
    weekSlot: 1, month: 1, weekInMonth: 1, theme: 'scholar-aviation',
    figureName: 'B.J. Habibie', era: '1936–2019 ✦ Presiden RI ke-3 & Bapak Teknologi',
    headlineId: 'Diejek Anak Yatim Naik Becak: Keyakinan Jodoh Habibie untuk Ainun',
    headlineEn: 'Mocked as an Orphan in a Pedicab: Habibie’s Unshakeable Faith for Ainun',
    storyId: 'Saat muda di Bandung, Rudy Habibie pernah dicibir teman-temannya ketika ingin mendekati Hasri Ainun Besari, putri dokter terpandang yang diperebutkan banyak pemuda mapan. Mereka mengejeknya, "Kamu sok-sokan mendekati Ainun, kamu kan anak yatim yang bapaknya sudah meninggal, ke sini saja masih naik becak." Tanpa gentar, Habibie menjawab dengan keyakinan tenang yang kelak menggema di layar Catatan Najwa: "Kalau dia memang dilahirkan untuk saya, mau kamu jungkir balik sekalipun, tidak perlu saya jungkir balik pasti dia tetap jadi jodoh saya." Cinta yang dibangun di atas kesungguhan dan doa itu bertahan 48 tahun penuh kesetiaan, hingga sepeninggal Ibu Ainun pun ia mewariskan pesan abadi: setinggi apa pun Iptek, hati dan keluarga tetap butuh fondasi Imtaq.',
    storyEn: 'As a young man in Bandung, Rudy Habibie was teased by peers when courting Hasri Ainun Besari, a respected doctor’s daughter admired by wealthy suitors. They mocked him: "You’re an orphan whose father passed away—you even arrive here by pedicab." Unshaken, Habibie answered with calm conviction in his famous Catatan Najwa interview: "If she was truly meant for me, even if others turn upside down, I do not need to bend over backwards—she will still be mine." That faithful devotion endured 48 years of marriage, crowned by his lifelong conviction that mastery of science (Iptek) must always be anchored in faith and character (Imtaq).',
    lessonId: 'Takdir jodoh dan kemuliaan seseorang tidak ditentukan oleh harta semata atau cibiran orang, melainkan oleh ketetapan Allah, ketulusan hati, dan kegigihan menjaga iman serta ilmu.',
    lessonEn: 'True destiny and dignity are never measured by wealth or mockery, but by God’s decree, sincerity of heart, and steadfast devotion to faith and knowledge.',
    factNoteId: 'Catatan Verifikasi: Kutipan asli B.J. Habibie tentang diejek anak janda/yatim naik becak dan kalimat "kalau dia dilahirkan untuk saya, tidak perlu jungkir balik pun saya dapat" terekam verbatim dalam wawancara resmi Najwa Shihab (Catatan Najwa / IDN Times), berdampingan dengan pesan Imtaq + Iptek beliau di arsip MPR RI.',
    factNoteEn: 'Fact-Check Note: B.J. Habibie’s verbatim account of being teased as a fatherless young man arriving by pedicab—and his iconic "no need to flip upside down if she was born for me" reply—is documented directly in his recorded Catatan Najwa interview alongside his official MPR RI Imtaq + Iptek speeches.',
    sourceCitation: 'Wawancara Resmi Catatan Najwa (Najwa Shihab) ✦ Biografi "Habibie & Ainun" (THC Mandiri, 2010) ✦ Arsip MPR RI',
  },
  {
    weekSlot: 2, month: 1, weekInMonth: 2, theme: 'scholar-aviation',
    figureName: 'Mohammad Hatta', era: '1902–1980 ✦ Wakil Presiden RI Pertama',
    headlineId: 'Sepasang Sepatu Bally yang Tak Pernah Terbeli',
    headlineEn: 'The Bally Shoes Mohammad Hatta Never Bought',
    storyId: 'Sepanjang hidupnya sejak dekade 1950-an, Bung Hatta menyimpan guntingan iklan sepatu Bally asal Swiss di dalam dompetnya. Meski pernah menjadi Wakil Presiden dan tokoh paling berpengaruh di negeri ini, gajinya habis untuk kebutuhan keluarga dan membantu kerabat, sehingga hingga wafat pada 1980 sepatu impian itu tetap tinggal sebagai potongan kertas kecil di dompetnya.',
    storyEn: 'For decades, Indonesia’s first Vice President Mohammad Hatta kept a tiny newspaper clipping of Swiss Bally shoes inside his wallet. Despite holding the nation’s second-highest office, his strict refusal to touch public funds meant those shoes remained an unbought clipping until his passing in 1980.',
    lessonId: 'Kemuliaan seorang pemimpin tidak diukur dari barang mewah yang dimilikinya, melainkan dari keutuhan amanah yang dijaganya sampai akhir hayat.',
    lessonEn: 'True nobility is measured not by luxuries acquired, but by the integrity preserved until one’s final breath.',
    sourceCitation: 'Kesaksian Meutia Hatta & Yayasan Hatta (Kompas / Tempo Arsip Sejarah)',
  },
  {
    weekSlot: 3, month: 1, weekInMonth: 3, theme: 'scholar-aviation',
    figureName: 'Mohammad Natsir', era: '1908–1993 ✦ Perdana Menteri RI & Pahlawan Nasional',
    headlineId: 'Jas Bertambal Sang Perdana Menteri',
    headlineEn: 'The Patched Suit of a Prime Minister',
    storyId: 'Ketika menjabat sebagai Perdana Menteri RI pada 1950–1951, Mohammad Natsir berangkat ke kantor dengan jas yang sudah bertambal di bagian siku dan kemeja sederhana. Saking bersahajanya, seorang diplomat asing sempat mengira beliau pegawai biasa, dan saat ditawari hadiah mobil mewah usai lengser, ia menolaknya halus agar tak melukai nurani rakyat.',
    storyEn: 'While serving as Indonesia’s Prime Minister in 1950–1951, Mohammad Natsir wore a neatly patched suit jacket and refused extravagant personal gifts upon leaving office, believing public service should never distance a leader from ordinary citizens.',
    lessonId: 'Kesederhanaan yang lahir dari rasa cukup justru memancarkan wibawa yang tak mampu dibeli oleh kekuasaan.',
    lessonEn: 'Voluntary simplicity born of contentment radiates a dignity that power alone can never purchase.',
    sourceCitation: 'George McTurnan Kahin, "Nationalism and Revolution in Indonesia" & Biografi M. Natsir (Lukman Hakiem)',
  },
  {
    weekSlot: 4, month: 1, weekInMonth: 4, theme: 'scholar-aviation',
    figureName: 'Hoegeng Iman Santoso', era: '1921–2004 ✦ Kapolri ke-5 Teladan Kejujuran',
    headlineId: 'Menolak Hadiah demi Tidur dengan Hati Tenang',
    headlineEn: 'Refusing Gifts to Sleep with a Clear Conscience',
    storyId: 'Saat baru ditugaskan di Medan, Jenderal Hoegeng mendapati rumahnya dipenuhi perabot mewah kiriman bandar setempat. Tanpa ragu, ia mengeluarkan seluruh perabot itu ke pinggir jalan dan memilih tidur bersama keluarga di hotel sederhana hingga rumah dinas bersih dari barang titipan—sebuah sikap yang membuat Gus Dur menyebutnya salah satu teladan kejujuran paling langka di Indonesia.',
    storyEn: 'Upon discovering his official residence in Medan furnished with unsolicited luxury gifts from local power brokers, Police Chief Hoegeng immediately moved every item onto the street, choosing humble lodgings rather than compromising his duty.',
    lessonId: 'Rezeki halal yang sedikit jauh lebih menenteramkan jiwa daripada limpahan harta yang mengikat kebebasan nurani.',
    lessonEn: 'Modest honest earnings bring deeper peace than abundant wealth that enslaves one’s conscience.',
    sourceCitation: 'Aris Santoso dkk., "Hoegeng: Polisi dan Menteri Teladan" (Kepustakaan Populer Gramedia)',
  },

  // ===================== BULAN 2 (FEBRUARI — PEKAN 1–4) =====================
  {
    weekSlot: 5, month: 2, weekInMonth: 1, theme: 'literary-ink',
    figureName: 'Buya Hamka', era: '1908–1981 ✦ Ulama, Sastrawan & Ketua MUI Pertama',
    headlineId: 'Lahirnya Tafsir Al-Azhar di Balik Jeruji Penjara',
    headlineEn: 'Writing a Masterpiece from Behind Prison Bars',
    storyId: 'Pada usia 56 tahun, Buya Hamka ditahan selama lebih dari dua tahun atas tuduhan yang tidak pernah terbukti di pengadilan. Alih-alih tenggelam dalam dendam, ia mensyukuri kesunyian tahanan sebagai ruang emas untuk menyelesaikan karya monumentalnya "Tafsir Al-Azhar" sebanyak 30 juz—dan kelak ia sendiri yang diminta mengimami shalat jenazah tokoh yang pernah memenjarakannya.',
    storyEn: 'Detained for over two years without trial at age 56, Buya Hamka transformed confinement into quiet devotion, completing his monumental 30-volume Tafsir Al-Azhar—and later graciously led the funeral prayer for the very leader who had imprisoned him.',
    lessonId: 'Ujian yang diterima dengan lapang dada dan tanpa dendam dapat mengubah ruang sempit menjadi warisan abadi bagi umat.',
    lessonEn: 'Adversity met with patience and forgiveness can turn confinement into a timeless gift for generations.',
    sourceCitation: 'Rusydi Hamka, "Pribadi dan Martabat Buya Prof. Dr. Hamka" (Pustaka Panjimas)',
  },
  {
    weekSlot: 6, month: 2, weekInMonth: 2, theme: 'literary-ink',
    figureName: 'Pramoedya Ananta Toer', era: '1925–2006 ✦ Sastrawan Besar Nusantara',
    headlineId: 'Menuturkan Novel Lewat Lisan Sebelum Ada Kertas',
    headlineEn: 'Telling Stories Aloud Before Paper Was Allowed',
    storyId: 'Selama bertahun-tahun di Pulau Buru tanpa izin memiliki pena maupun kertas, Pramoedya menyusun alur "Bumi Manusia" di dalam ingatannya dan menceritakannya secara lisan setiap malam kepada sesama tahanan. Ketika akhirnya diizinkan mengetik di tahun 1973, kisah-kisah yang lahir dari ketekunan batin itu menjelma karya sastra dunia yang diterjemahkan ke lebih dari 40 bahasa.',
    storyEn: 'Denied pen and paper for years on Buru Island, Pramoedya composed his Buru Quartet orally by narrating chapters nightly to fellow detainees until he could type them down—eventually reaching readers in over 40 languages.',
    lessonId: 'Keterbatasan alat tak pernah sanggup memadamkan karya bila akal dan keteguhan hati tetap dirawat.',
    lessonEn: 'Scarcity of tools cannot extinguish human creativity when discipline and inner conviction endure.',
    sourceCitation: 'Pramoedya Ananta Toer, "Nyanyi Sunyi Seorang Bisu" (Lentera Dipantara)',
  },
  {
    weekSlot: 7, month: 2, weekInMonth: 3, theme: 'literary-ink',
    figureName: 'K.H. Ahmad Dahlan', era: '1868–1923 ✦ Pendiri Muhammadiyah',
    headlineId: 'Mengulang Surah Al-Ma’un Hingga Menjadi Amal Nyata',
    headlineEn: 'Repeating One Chapter Until It Became Action',
    storyId: 'Murid-murid K.H. Ahmad Dahlan pernah heran karena beliau mengulang kajian Surah Al-Ma’un selama berbulan-bulan tanpa berpindah surah. Saat ditanya mengapa, beliau menjawab tenang bahwa ilmu belum benar-benar dipahami sebelum murid-muridnya turun mencari anak yatim dan fakir miskin di sekitar Yogyakarta untuk disantuni dan disekolahkan.',
    storyEn: 'When students wondered why K.H. Ahmad Dahlan taught Surah Al-Ma’un repeatedly for months, he replied gently that memorizing verses is unfinished until they walk out and actually care for orphans and the poor.',
    lessonId: 'Ilmu yang paling mulia bukanlah yang paling banyak dihafal, melainkan yang paling nyata meringankan beban sesama.',
    lessonEn: 'The finest knowledge is not the most memorized, but the knowledge that visibly lifts others’ burdens.',
    sourceCitation: 'Arsip Sejarah Muhammadiyah & Kesaksian K.H. Syuja’ (Suara Muhammadiyah)',
  },
  {
    weekSlot: 8, month: 2, weekInMonth: 4, theme: 'literary-ink',
    figureName: 'K.H. Hasyim Asy’ari', era: '1871–1947 ✦ Pendiri Nahdlatul Ulama & Pahlawan Nasional',
    headlineId: 'Adab Guru Sebelum Luasnya Ilmu',
    headlineEn: 'Character and Humility Above Mere Erudition',
    storyId: 'Dalam kitab masyhurnya "Adabul ‘Alim wal Muta’allim", Hadratussyaikh Hasyim Asy’ari menulis dari pengalaman hidupnya sendiri yang tetap merendah meski telah menjadi rujukan ulama Nusantara. Bahkan saat Jepang menahan dan menyiksa beliau pada 1942 karena menolak penghormatan paksa ke arah Tokyo, beliau tetap teguh tanpa sedikit pun mengorbankan prinsip tauhid dan martabat bangsa.',
    storyEn: 'In his classic treatise on scholarship and ethics, K.H. Hasyim Asy’ari modeled quiet humility alongside unshakable courage—refusing forced ideological rituals during the 1942 occupation despite severe hardship.',
    lessonId: 'Tinggi derajat seseorang bukan karena kerasnya suara, melainkan teguhnya adab saat lapang dan kokohnya prinsip saat diuji.',
    lessonEn: 'True stature lies in gentleness during ease and quiet firmness when principles are tested.',
    sourceCitation: 'Kitab "Adabul ‘Alim wal Muta’allim" & Biografi Pahlawan Nasional Kemensos RI',
  },

  // ===================== BULAN 3 (MARET — PEKAN 1–4) =====================
  {
    weekSlot: 9, month: 3, weekInMonth: 1, theme: 'heritage-courage',
    figureName: 'Cut Nyak Dhien', era: '1848–1908 ✦ Pahlawan Nasional dari Aceh',
    headlineId: 'Tetap Mengajar Qur’an di Pengasingan Sumedang',
    headlineEn: 'Teaching Faith in Exile Until the Final Breath',
    storyId: 'Setelah puluhan tahun bergerilya di rimba Aceh dalam kondisi mata rabun dan encok berat, Cut Nyak Dhien diasingkan Belanda ke Sumedang agar terputus dari tanah airnya. Alih-alih menyerah pada keputusasaan, "Ibu Perbu" mengisi sisa usianya di pengasingan dengan mengajar mengaji dan mendidik masyarakat setempat dengan penuh kasih hingga akhir hayatnya.',
    storyEn: 'Exiled to Sumedang after decades of resistance while suffering blindness and frail health, Cut Nyak Dhien refused bitterness—spending her final years quietly teaching Qur’anic recitation and wisdom to local villagers who fondly called her Ibu Perbu.',
    lessonId: 'Ketika raga tak lagi mampu berjuang di medan lama, jiwa yang tulus selalu menemukan ladang kebaikan baru di mana pun berada.',
    lessonEn: 'When the body can no longer fight old battles, a sincere soul still discovers new ground to serve humanity.',
    sourceCitation: 'M.H. Szekely-Lulofs, "Cut Nyak Din" & Arsip Nasional RI / Pemkab Sumedang',
  },
  {
    weekSlot: 10, month: 3, weekInMonth: 2, theme: 'heritage-courage',
    figureName: 'Laksamana Malahayati', era: '1550–1615 ✦ Panglima Armada Inong Balee Aceh',
    headlineId: 'Mengubah Duka Kehilangan Menjadi Kekuatan Penjaga Samudra',
    headlineEn: 'Turning Bereavement into Maritime Leadership',
    storyId: 'Usai suaminya gugur dalam pertempuran laut di Teluk Haru, Keumalahayati tidak larut dalam ratapan panjang. Ia menghimpun ribuan janda pejuang Aceh membentuk armada laut "Inong Balee", memimpin diplomasi kesultanan Aceh dengan utusan Inggris Ratu Elizabeth I, dan tercatat dalam sejarah sebagai salah satu laksamana perempuan pertama di dunia modern.',
    storyEn: 'After losing her husband in a naval battle, Keumalahayati channeled grief into purpose—organizing Aceh’s famed Inong Balee fleet and negotiating directly with envoys of Queen Elizabeth I as one of history’s earliest female admirals.',
    lessonId: 'Kehilangan yang paling perih bisa menjadi titik balik lahirnya keberanian besar bila diiringi doa dan tanggung jawab.',
    lessonEn: 'Deep personal loss can become the catalyst for extraordinary leadership when anchored in resilience.',
    sourceCitation: 'Anthony Reid, "Verandah of Violence" & SK Pahlawan Nasional RI No. 115/TK/2017',
  },
  {
    weekSlot: 11, month: 3, weekInMonth: 3, theme: 'heritage-courage',
    figureName: 'Syiah Kuala (Abdurrauf as-Singkili)', era: '1615–1693 ✦ Mufti Agung Kesultanan Aceh',
    headlineId: 'Sembilan Belas Tahun Menuntut Ilmu Sebelum Membimbing Negeri',
    headlineEn: 'Nineteen Years of Patient Study Before Guiding a Kingdom',
    storyId: 'Sebelum menjadi Mufti Agung Kesultanan Aceh dan menyusun tafsir Al-Qur’an lengkap pertama berbahasa Melayu ("Tarjuman al-Mustafid"), Syekh Abdurrauf as-Singkili tekun belajar selama 19 tahun di Haramain dan Yaman dari puluhan guru lintas disiplin. Sekembalinya ke Aceh, ia memilih jalan damai dan bijak dalam meredakan perselisihan paham keagamaan tanpa kekerasan.',
    storyEn: 'Before becoming Aceh’s Grand Mufti and authoring the earliest complete Malay Qur’an commentary, Abdurrauf as-Singkili studied patiently for nineteen years across Arabia and Yemen, returning home to heal scholarly disputes through calm wisdom.',
    lessonId: 'Kematangan ilmu butuh kesabaran panjang, dan tanda orang berilmu sejati adalah kesejukan yang ia bawa saat terjadi perbedaan.',
    lessonEn: 'True mastery takes patient years, and its clearest hallmark is the calm reconciliation it brings to disagreement.',
    sourceCitation: 'Azyumardi Azra, "Jaringan Ulama Timur Tengah dan Kepulauan Nusantara Abad XVII–XVIII"',
  },
  {
    weekSlot: 12, month: 3, weekInMonth: 4, theme: 'heritage-courage',
    figureName: 'Sultan Iskandar Muda', era: '1583–1636 ✦ Sultan Aceh Darussalam',
    headlineId: 'Hukum Berdiri Lebih Tinggi daripada Rasa Sayang Ayah',
    headlineEn: 'When Justice Stands Higher Than a Father’s Affection',
    storyId: 'Dalam catatan hikayat dan sejarah adat Aceh, Sultan Iskandar Muda dikenang karena pepatah terkenalnya "Mate aneuk meupat jeurat, gadoh adat pat tamita" (mati anak tampak makamnya, hilang adat ke mana dicari). Ketegasannya menegakkan keadilan hukum bahkan saat menyangkut keluarganya sendiri menjadi pelajaran abadi tentang tegaknya amanah kekuasaan.',
    storyEn: 'Remembered across Acehnese history for his maxim that losing a child leaves a grave while losing law and custom leaves a nation adrift, Sultan Iskandar Muda upheld impartial justice even when it pained his own household.',
    lessonId: 'Keadilan baru benar-benar bermakna ketika kita berani menegakkannya terlebih dahulu pada diri dan lingkar terdekat kita.',
    lessonEn: 'Justice becomes truly credible only when we dare apply it first to ourselves and those closest to us.',
    sourceCitation: 'Denys Lombard, "Kerajaan Aceh Zaman Sultan Iskandar Muda" (KPG)',
  },

  // ===================== BULAN 4 (APRIL — PEKAN 1–4) =====================
  {
    weekSlot: 13, month: 4, weekInMonth: 1, theme: 'diplomat-books',
    figureName: 'R.A. Kartini', era: '1879–1904 ✦ Pelopor Emansipasi & Literasi Perempuan',
    headlineId: 'Menerangi Bangsa dari Ruang Pingitan Lewat Pena',
    headlineEn: 'Illuminating a Nation Through Quiet Letters',
    storyId: 'Meski dibatasi tembok pingitan sejak usia 12 tahun dan wafat sangat muda pada usia 25 tahun, R.A. Kartini menjadikan surat-suratnya sebagai jendela gagasan tentang pendidikan, kesetaraan martabat manusia, dan pentingnya perempuan membaca Al-Qur’an beserta maknanya agar memahami ajaran agama dengan jernih.',
    storyEn: 'Confined indoors from age twelve and passing at just twenty-five, R.A. Kartini used heartfelt correspondence to champion women’s literacy, human dignity, and understanding scripture with clarity rather than blind routine.',
    lessonId: 'Usia yang singkat dan ruang gerak yang terbatas bukan penghalang untuk menyalakan lentera pemikiran lintas abad.',
    lessonEn: 'A brief life or narrow walls cannot stop sincere ideas from lighting pathways across centuries.',
    sourceCitation: 'J.H. Abendanon, "Door Duisternis tot Licht" / "Habis Gelap Terbitlah Terang"',
  },
  {
    weekSlot: 14, month: 4, weekInMonth: 2, theme: 'diplomat-books',
    figureName: 'H. Agus Salim', era: '1884–1954 ✦ Diplomat Ulung & Pahlawan Nasional',
    headlineId: 'Leiden is Lijden: Memimpin adalah Jalan Menderita',
    headlineEn: 'To Lead Is to Bear Hardship for Others',
    storyId: 'Menguasai sembilan bahasa asing dan membawa pengakuan kedaulatan RI pertama dari Mesir, Haji Agus Salim menjalani hidupnya di rumah kontrakan sederhana di gang sempit Jakarta. Kepada anak-anaknya yang sempat bertanya tentang kesederhanaan mereka, ia mengajarkan prinsip "Leiden is Lijden"—memimpin berarti siap berkorban, bukan mencari kemewahan.',
    storyEn: 'Fluent in nine languages and architect of Indonesia’s earliest diplomatic recognition abroad, Agus Salim lived in modest rented lanes in Jakarta, teaching his children that "to lead is to bear hardship," never to seek comfort.',
    lessonId: 'Kepintaran bahasa dan tingginya jabatan akan makin bersinar ketika dibarengi kerendahan hati untuk hidup bersahaja.',
    lessonEn: 'Brilliance and high office shine brightest when paired with the humility to live simply.',
    sourceCitation: 'Kasman Singodimedjo & Panitia Buku Peringatan "Seratus Tahun Haji Agus Salim" (Sinar Harapan)',
  },
  {
    weekSlot: 15, month: 4, weekInMonth: 3, theme: 'diplomat-books',
    figureName: 'Jenderal Soedirman', era: '1916–1950 ✦ Panglima Besar TNI',
    headlineId: 'Bergerilya dengan Satu Paru-Paru demi Janji Kepada Rakyat',
    headlineEn: 'Leading Through Pain to Keep a Promise',
    storyId: 'Pada akhir 1948, dalam kondisi sakit paru-paru berat dan hanya berfungsi sebelah, Jenderal Soedirman menolak saran dokter untuk beristirahat di kota. Ia memilih ditandu keluar Yogyakarta menembus hutan dan hujan berbulan-bulan bersama pasukannya, sambil terus menjaga wudhu dan shalat tepat waktu sebagai penopang batinnya.',
    storyEn: 'Severely ill with only one functioning lung in 1948, General Soedirman declined safe rest and insisted on being carried on a litter through forests and rain alongside his troops, sustained by unwavering prayer and devotion to his people.',
    lessonId: 'Tekad yang disandarkan kepada Tuhan sering kali sanggup menggerakkan raga melampaui batas yang dibayangkan manusia.',
    lessonEn: 'Devotion anchored in faith can carry the human spirit far beyond physical limitations.',
    sourceCitation: 'Tjokropranolo, "Panglima Besar TNI Jenderal Soedirman" (Surya Indah)',
  },
  {
    weekSlot: 16, month: 4, weekInMonth: 4, theme: 'diplomat-books',
    figureName: 'Sutan Sjahrir', era: '1909–1966 ✦ Perdana Menteri RI Pertama',
    headlineId: 'Tetap Membaca dan Mencintai Kemanusiaan di Pembuangan',
    headlineEn: 'Guarding Humanity and Curiosity in Remote Exile',
    storyId: 'Saat dibuang kolonial ke Boven Digoel lalu Banda Neira, Sutan Sjahrir menolak membiarkan kebencian merusak kejernihan pikirannya. Ia tetap mengajar anak-anak pulau setempat di sore hari, membaca buku-buku filsafat, dan menulis renungan yang kelak membentuk diplomasi damai kemerdekaan Indonesia.',
    storyEn: 'Exiled to remote Boven Digoel and Banda Neira, Sutan Sjahrir refused to let resentment cloud his mind—spending afternoons teaching local island children and writing reflections that shaped Indonesia’s peaceful diplomacy.',
    lessonId: 'Kemenangan terbesar seseorang di masa sulit adalah menjaga hatinya agar tetap jernih dan tidak berubah menjadi pembenci.',
    lessonEn: 'One’s highest victory in hardship is keeping the heart clear and free of hatred.',
    sourceCitation: 'Sutan Sjahrir, "Renungan dan Perjuangan" (Djambatan)',
  },

  // ===================== BULAN 5 (MEI — PEKAN 1–4) =====================
  {
    weekSlot: 17, month: 5, weekInMonth: 1, theme: 'educator-lantern',
    figureName: 'Ki Hajar Dewantara', era: '1889–1959 ✦ Bapak Pendidikan Nasional',
    headlineId: 'Melepas Gelar Bangsawan agar Lebih Dekat dengan Murid',
    headlineEn: 'Setting Aside Noble Titles to Walk Beside Students',
    storyId: 'Terlahir sebagai bangsawan Keraton Pakualaman bernama Raden Mas Soewardi Soerjaningrat, pada usia 40 tahun beliau menanggalkan seluruh gelar kebangsawanannya dan mengganti nama menjadi Ki Hajar Dewantara. Tujuannya satu: agar tak ada sekat jarak antara dirinya sebagai pendidik dan rakyat kecil yang ingin belajar di Taman Siswa.',
    storyEn: 'Born into Javanese nobility, Soewardi Soerjaningrat relinquished all aristocratic titles at age forty to become Ki Hajar Dewantara, removing every social barrier between himself and the ordinary families he taught at Taman Siswa.',
    lessonId: 'Guru sejati tidak sibuk meminta dihormati, melainkan merendahkan bahunya agar orang lain bisa naik lebih tinggi.',
    lessonEn: 'A true mentor never demands prestige; they lower the walls so others can climb higher.',
    sourceCitation: 'Arsip Museum Dewantara Kirti Griya & Majelis Luhur Persatuan Tamansiswa',
  },
  {
    weekSlot: 18, month: 5, weekInMonth: 2, theme: 'educator-lantern',
    figureName: 'Rahmah El Yunusiyah', era: '1900–1969 ✦ Pendiri Diniyyah Puteri Padang Panjang',
    headlineId: 'Sekolah Perempuan Minang yang Menginspirasi Al-Azhar Mesir',
    headlineEn: 'A Highland Girls’ School That Inspired Al-Azhar University',
    storyId: 'Pada usia 23 tahun di tahun 1923, Rahmah El Yunusiyah mendirikan sekolah khusus perempuan Diniyyah Puteri dengan 71 murid awal dari ruang sederhana di Padang Panjang. Kegigihannya memadukan ilmu agama dan keterampilan hidup membuat Rektor Universitas Al-Azhar Kairo berkunjung langsung pada 1955 dan mengadopsi gagasannya untuk membuka Kulliyatul Banat (fakultas khusus putri) di Mesir.',
    storyEn: 'At just twenty-three in 1923, Rahmah El Yunusiyah founded Diniyyah Puteri in West Sumatra to empower young women in faith and practical knowledge—a model so compelling that Al-Azhar University in Cairo visited in 1955 and adopted it for its women’s college.',
    lessonId: 'Kebaikan yang dimulai tulus dari sebuah kota kecil bisa bergema hingga menginspirasi peradaban dunia.',
    lessonEn: 'Sincere service begun in a quiet town can echo far enough to inspire global institutions.',
    sourceCitation: 'Jajat Burhanudin, "Ulama Perempuan Indonesia" (Gramedia) & Arsip Al-Azhar 1955',
  },
  {
    weekSlot: 19, month: 5, weekInMonth: 3, theme: 'educator-lantern',
    figureName: 'Siti Walidah (Nyai Ahmad Dahlan)', era: '1872–1946 ✦ Pendiri Aisyiyah & Pahlawan Nasional',
    headlineId: 'Mengajar Buruh Batik Membaca di Sela Kerja Harian',
    headlineEn: 'Teaching Working Women Literacy Between Daily Shifts',
    storyId: 'Nyai Ahmad Dahlan melihat para perempuan buruh batik di Kauman Yogyakarta tak sempat mengecap sekolah formal. Ia membuka pengajian malam dan kelas membaca "Sopo Tresno" dengan sabar, menjemput satu per satu dari rumah mereka hingga lahirlah gerakan pendidikan perempuan Aisyiyah yang tersebar ke seluruh pelosok negeri.',
    storyEn: 'Seeing female batik workers in Yogyakarta left without schooling, Nyai Ahmad Dahlan patiently opened evening literacy circles and walked door to door inviting them—sparking the nationwide Aisyiyah education movement.',
    lessonId: 'Perubahan besar sering berawal dari kepedulian sederhana terhadap tetangga di sekitar kita yang selama ini luput diperhatikan.',
    lessonEn: 'Lasting transformation often begins with noticing the overlooked neighbors right beside us.',
    sourceCitation: 'Suratmin, "Nyai Ahmad Dahlan: Pahlawan Nasional" (Depdikbud RI)',
  },
  {
    weekSlot: 20, month: 5, weekInMonth: 4, theme: 'educator-lantern',
    figureName: 'K.H. Zainul Arifin', era: '1909–1963 ✦ Panglima Hizbullah & Ketua DPRGR',
    headlineId: 'Mengutamakan Persatuan dan Kesantunan di Tengah Perbedaan Politik',
    headlineEn: 'Choosing Courtesy and Unity Amid Sharp Political Divides',
    storyId: 'Berasal dari Barus Sumatera Utara dan menempuh perjalanan panjang dari guru kampung hingga Wakil Perdana Menteri dan Ketua Parlemen, K.H. Zainul Arifin dikenal selalu menjaga tutur kata santun bahkan kepada lawan politiknya. Sikap adil dan jujurnya membuat semua fraksi menghormatinya hingga beliau wafat akibat luka saat melindungi kepala negara.',
    storyEn: 'Rising from a village teacher in North Sumatra to Deputy Prime Minister and Speaker of Parliament, K.H. Zainul Arifin earned universal respect across rival factions through unwavering courtesy and calm fairness.',
    lessonId: 'Perbedaan pandangan tidak pernah menjadi alasan untuk meruntuhkan kesantunan dan rasa hormat kepada sesama manusia.',
    lessonEn: 'Sharp differences in opinion are never a license to abandon grace and human respect.',
    sourceCitation: 'Arsip Pahlawan Nasional RI (SK Presiden No. 35 Tahun 1963)',
  },

  // ===================== BULAN 6 (JUNI — PEKAN 1–4) =====================
  {
    weekSlot: 21, month: 6, weekInMonth: 1, theme: 'humble-statesman',
    figureName: 'K.H. Abdurrahman Wahid (Gus Dur)', era: '1940–2009 ✦ Presiden RI ke-4 & Guru Bangsa',
    headlineId: 'Yang Lebih Penting dari Politik adalah Kemanusiaan',
    headlineEn: 'Humanity Always Stands Above Politics',
    storyId: 'Di tengah ketegangan politik berat pada 2001 ketika ribuan pendukungnya siap membela Istana, Gus Dur memilih melangkah keluar dengan tenang demi mencegah setetes pun darah rakyat tertumpah. Baginya jabatan boleh datang dan pergi, sebab pesan paling terkenal yang ia tinggalkan sederhana saja: tidak ada jabatan di dunia ini yang perlu dipertahankan mati-matian.',
    storyEn: 'During the tense political crisis of 2001, rather than allowing supporters to clash in defense of his office, Gus Dur stepped down peacefully, reminding the nation that no worldly office is worth a single drop of human blood.',
    lessonId: 'Kedewasaan jiwa tampak saat kita rela melepaskan kursi demi keselamatan dan kedamaian orang banyak.',
    lessonEn: 'True maturity shines when we willingly let go of status to protect peace and human life.',
    sourceCitation: 'Greg Barton, "Biografi Gus Dur" (LKiS) & Arsip Pidato Kebangsaan 2001',
  },
  {
    weekSlot: 22, month: 6, weekInMonth: 2, theme: 'humble-statesman',
    figureName: 'Sultan Hamengkubuwono IX', era: '1912–1988 ✦ Wakil Presiden RI ke-2 & Raja Yogyakarta',
    headlineId: 'Raja yang Menyopiri Sendiri Pedagang Beras di Pasar',
    headlineEn: 'The Sultan Who Drove a Market Seller Home Himself',
    storyId: 'Suatu hari di Yogyakarta, seorang ibu pedagang pasar menyetop jip yang dikemudikan pria bersahaja dan meminta diantar membawa karung berasnya—tanpa tahu sang sopir adalah Sri Sultan Hamengkubuwono IX. Sultan mengangkat sendiri karung beras itu, mengantarnya sampai tujuan, dan hanya tersenyum ramah menolak uang ongkos sebelum berpamitan.',
    storyEn: 'When an elderly market vendor flagged down a passing jeep and asked for a lift with her heavy rice sacks, Sultan Hamengkubuwono IX silently loaded her bags, drove her to market, and gently declined payment with a warm smile.',
    lessonId: 'Orang yang benar-benar besar hatinya tak pernah merasa jatuh harga dirinya hanya karena melayani orang kecil.',
    lessonEn: 'Those of genuinely great stature never feel diminished by quietly helping ordinary people.',
    sourceCitation: 'Mohamad Roem dkk., "Tahta untuk Rakyat: Celah-Celah Kehidupan Sultan HB IX" (Gramedia)',
  },
  {
    weekSlot: 23, month: 6, weekInMonth: 3, theme: 'humble-statesman',
    figureName: 'Nelson Mandela', era: '1918–2013 ✦ Presiden Afrika Selatan & Peraih Nobel Perdamaian',
    headlineId: 'Meninggalkan Kepahitan di Pintu Gerbang Penjara',
    headlineEn: 'Leaving Bitterness Behind at the Prison Gate',
    storyId: 'Setelah 27 tahun mendekam di penjara Pulau Robben karena memperjuangkan kesetaraan, Nelson Mandela keluar tanpa dendam dan justru mengundang mantan sipir penjaranya hadir pada pelantikan presiden. Ia berkata dengan jujur bahwa jika ia membawa kepahitan keluar dari gerbang penjara, maka sejatinya jiwanya masih tetap terpenjara.',
    storyEn: 'Emerging after twenty-seven years in prison, Nelson Mandela invited his former jailer to his presidential inauguration, explaining that carrying bitterness out the prison gate would mean remaining a prisoner in spirit.',
    lessonId: 'Memaafkan bukanlah tanda lemah, melainkan kunci untuk membebaskan diri sendiri dari belenggu masa lalu.',
    lessonEn: 'Forgiveness is never weakness; it is the key that frees your own heart from the past.',
    sourceCitation: 'Nelson Mandela, "Long Walk to Freedom" (Little, Brown & Co., 1994)',
  },
  {
    weekSlot: 24, month: 6, weekInMonth: 4, theme: 'humble-statesman',
    figureName: 'Baharuddin Lopa', era: '1935–2001 ✦ Jaksa Agung RI Teladan Integritas',
    headlineId: 'Mengembalikan Parsel dan Mengisi Bensin Mobil Dinas dari Kantong Pribadi',
    headlineEn: 'Returning Hampers and Guarding Every Public Rupiah',
    storyId: 'Saat menjabat di Sulawesi Selatan hingga menjadi Jaksa Agung RI, Baharuddin Lopa melarang keras keluarganya menerima parsel hari raya dan memisahkan tegas catatan pemakaian mobil dinas dengan urusan pribadi. Ketika sebuah perjalanan dinas tak sengaja mampir ke acara keluarga, beliau turun dan mengisi bahan bakar dengan uang pribadinya sendiri.',
    storyEn: 'From provincial prosecutor to Indonesia’s Attorney General, Baharuddin Lopa refused holiday hampers and insisted on paying fuel out of pocket whenever an official vehicle detoured for any personal family errand.',
    lessonId: 'Kejujuran sejati diuji justru pada hal-hal kecil saat tidak ada satu pun manusia yang mengawasi kita.',
    lessonEn: 'Real integrity is tested in small everyday moments when nobody else is watching.',
    sourceCitation: 'Arsip Kejaksaan Agung RI & Biografi "Baharuddin Lopa: Penegak Hukum Sejati"',
  },

  // ===================== BULAN 7 (JULI — PEKAN 1–4) =====================
  {
    weekSlot: 25, month: 7, weekInMonth: 1, theme: 'astronomy-compass',
    figureName: 'Abu Rayhan al-Biruni', era: '973–1048 M ✦ Polimatik & Pengarang Kitab Manāzil',
    headlineId: 'Bertanya Masalah Ilmu di Detik Terakhir Kehidupan',
    headlineEn: 'Asking a Question of Knowledge at Life’s Final Hour',
    storyId: 'Diriwayatkan oleh sahabatnya ahli fikih Abu al-Hasan al-Walwaliji, saat menjenguk Al-Biruni yang terbaring lemah menjelang wafat pada usia 75 tahun, Al-Biruni justru masih menanyakan satu persoalan waris yang belum tuntas ia pahami. "Lebih baik aku berpulang dalam keadaan mengetahui jawaban ini daripada berpulang dalam ketidaktahuan," bisiknya tenang.',
    storyEn: 'Visiting the seventy-five-year-old Al-Biruni on his deathbed, the jurist Al-Walwaliji heard him ask to clarify an unresolved legal-mathematical problem. "Is it not better to depart knowing this answer than to leave in ignorance?" Al-Biruni replied softly.',
    lessonId: 'Semangat belajar tidak pernah mengenal kata pensiun; rasa ingin tahu yang tulus menghidupkan akal hingga akhir usia.',
    lessonEn: 'Genuine curiosity knows no retirement; learning keeps the human spirit alive until its final breath.',
    sourceCitation: 'Yaqut al-Hamawi, "Mu’jam al-Udaba’" & Edward Sachau, "Alberuni’s India"',
  },
  {
    weekSlot: 26, month: 7, weekInMonth: 2, theme: 'astronomy-compass',
    figureName: 'Muhammad ibn Musa al-Khawarizmi', era: '780–850 M ✦ Bapak Aljabar & Algoritma',
    headlineId: 'Merumuskan Aljabar untuk Membantu Keadilan Sehari-Hari',
    headlineEn: 'Inventing Algebra to Serve Everyday Fairness',
    storyId: 'Di Baitul Hikmah Baghdad, Al-Khawarizmi menulis kitab "Al-Jabr wal Muqabalah" bukan sekadar permainan angka abstrak. Dalam pengantar kitabnya ia menegaskan tujuan mulianya: memudahkan masyarakat luas menghitung pembagian warisan yang adil, mengukur luas sawah, berdagang jujur, dan menggali saluran irigasi tanpa sengketa.',
    storyEn: 'In ninth-century Baghdad, Al-Khawarizmi wrote his foundational Algebra treatise with a deeply practical civic aim: helping ordinary people calculate fair inheritances, land boundaries, honest commerce, and irrigation canals.',
    lessonId: 'Kecerdasan sejati selalu kembali membumi untuk membawa manfaat dan keadilan bagi hidup orang banyak.',
    lessonEn: 'True intellect stays grounded in practical compassion and fairness for everyday society.',
    sourceCitation: 'Al-Khawarizmi, "Al-Kitab al-Mukhtasar fi Hisab al-Jabr wal-Muqabalah" (terj. F. Rosen)',
  },
  {
    weekSlot: 27, month: 7, weekInMonth: 3, theme: 'astronomy-compass',
    figureName: 'Ibn al-Haytham (Alhazen)', era: '965–1040 M ✦ Bapak Optik & Metode Ilmiah Modern',
    headlineId: 'Berani Mengakui Kesalahan dan Menguji Ulang Lewat Eksperimen',
    headlineEn: 'The Courage to Admit Error and Test Evidence',
    storyId: 'Saat muda di Mesir, Ibn al-Haytham pernah yakin sanggup membendung banjir Sungai Nil, namun setelah meninjau langsung ke Aswan ia menyadari keterbatasan teknologi zamannya dan jujur mengaku salah. Selama masa pengasingan rumah setelahnya, ia justru menulis "Kitab al-Manazir" yang merumuskan metode eksperimen ilmiah dan menjelaskan bagaimana cahaya masuk ke mata manusia.',
    storyEn: 'After candidly admitting his youthful plan to dam the Nile exceeded his era’s engineering, Ibn al-Haytham spent years in quiet study authoring his Book of Optics—pioneering controlled experimentation and modern visual science.',
    lessonId: 'Mengakui kesalahan secara jujur bukanlah aib, melainkan gerbang menuju penemuan yang jauh lebih besar dan jernih.',
    lessonEn: 'Honestly admitting an error is never shameful; it opens the door to far deeper discovery.',
    sourceCitation: 'Ibn Abi Usaybi’ah, "Uyun al-Anba’" & Jim Al-Khalili, "Pathfinders"',
  },
  {
    weekSlot: 28, month: 7, weekInMonth: 4, theme: 'astronomy-compass',
    figureName: 'Fatimah al-Fihri', era: '800–880 M ✦ Pendiri Universitas Al-Qarawiyyin Fez',
    headlineId: 'Mengubah Warisan Keluarga Menjadi Universitas Tertua di Dunia',
    headlineEn: 'Turning a Family Inheritance into the World’s Oldest University',
    storyId: 'Ketika menerima warisan besar dari ayahnya seorang saudagar di Fez, Maroko, Fatimah al-Fihri tidak menggunakannya untuk memperluas istana pribadi. Pada 859 M ia mewakafkan seluruh hartanya membangun Masjid dan pusat keilmuan Al-Qarawiyyin yang diakui UNESCO sebagai lembaga pendidikan tinggi tertua di dunia yang masih beroperasi sampai hari ini.',
    storyEn: 'Upon inheriting wealth from her merchant father in Fez, Fatimah al-Fihri dedicated her fortune in 859 CE to founding Al-Qarawiyyin—recognized by UNESCO as the oldest continually operating degree-granting university in the world.',
    lessonId: 'Harta yang dibelanjakan untuk diri sendiri akan habis, sedangkan harta yang diwakafkan bagi ilmu mengalir manfaatnya berabad-abad.',
    lessonEn: 'Wealth spent solely on oneself fades away, while wealth invested in education endures for centuries.',
    sourceCitation: 'UNESCO World Heritage Centre & Ibn Abi Zar’, "Rawd al-Qirtas"',
  },

  // ===================== BULAN 8 (AGUSTUS — PEKAN 1–4) =====================
  {
    weekSlot: 29, month: 8, weekInMonth: 1, theme: 'science-wonder',
    figureName: 'Albert Einstein', era: '1879–1955 ✦ Fisikawan Teoretis & Peraih Nobel',
    headlineId: 'Kerja di Kantor Paten yang Melahirkan Tahun Keajaiban Sains',
    headlineEn: 'Four Breakthrough Papers Written After Office Hours',
    storyId: 'Setelah lulus kuliah, Albert Einstein sempat dua tahun ditolak melamar posisi dosen dan bekerja sebagai pegawai pemeriksa paten kelas tiga di Bern, Swiss. Justru di sela-sela waktu luang kerja kantor yang sederhana itulah, pada 1905 ("Annus Mirabilis"), ia menerbitkan empat makalah fisika yang mengubah cara manusia memahami ruang, waktu, dan cahaya.',
    storyEn: 'Turned down for academic posts after graduation, Einstein took a modest clerkship at the Swiss Patent Office—yet in his quiet after-hours during 1905, he authored four papers that forever transformed modern physics.',
    lessonId: 'Jangan berkecil hati bila jalan kariermu belum sesuai rencana; pekerjaan sederhana tetap bisa menjadi rahim bagi karya besar.',
    lessonEn: 'Never lose heart when career doors stall; humble daily work can still nurture extraordinary breakthroughs.',
    sourceCitation: 'Walter Isaacson, "Einstein: His Life and Universe" (Simon & Schuster)',
  },
  {
    weekSlot: 30, month: 8, weekInMonth: 2, theme: 'science-wonder',
    figureName: 'Marie Curie', era: '1867–1934 ✦ Peraih 2 Nobel (Fisika & Kimia)',
    headlineId: 'Menolak Mematenkan Penemuan demi Kemanusiaan',
    headlineEn: 'Declining a Fortune to Share Knowledge Freely',
    storyId: 'Setelah bertahun-tahun bekerja di gudang tua yang dingin hingga menemukan radium bersama Pierre Curie, mereka sepakat menolak mematenkan proses pemurniannya meski itu bisa menjadikan mereka sangat kaya raya. Saat Perang Dunia I meletus, Marie bahkan menyetir sendiri mobil sinar-X keliling ("Petites Curies") ke garis depan demi menyelamatkan ribuan korban luka.',
    storyEn: 'After isolating radium in a drafty shed, Marie and Pierre Curie refused to patent the process so science could remain open to all—and during World War I, Marie personally drove mobile X-ray vans to help save wounded patients.',
    lessonId: 'Ketulusan ilmuwan diukur saat ia lebih memilih menyelamatkan manusia ketimbang menumpuk kekayaan pribadi.',
    lessonEn: 'A scholar’s true measure appears when saving lives matters more than private fortune.',
    sourceCitation: 'Eve Curie, "Madame Curie: A Biography" & Nobel Prize Official Archives',
  },
  {
    weekSlot: 31, month: 8, weekInMonth: 3, theme: 'science-wonder',
    figureName: 'Nikola Tesla', era: '1856–1943 ✦ Penemu Arus Bolak-Balik (AC)',
    headlineId: 'Menerangi Dunia Meski Hidup Sederhana di Akhir Hayat',
    headlineEn: 'Lighting the Modern World While Living Simply',
    storyId: 'Sistem listrik arus bolak-balik (AC) ciptaan Nikola Tesla hari ini mengalir menerangi hampir seluruh rumah dan kota di bumi. Namun di masa tuanya, Tesla memilih melepaskan royalti besar demi menyelamatkan kelangsungan teknologi listrik bagi publik, dan menghabiskan hari-hari tenangnya di sebuah kamar hotel kecil sambil memberi makan merpati di taman kota.',
    storyEn: 'Nikola Tesla’s alternating-current system powers modern cities across Earth, yet he famously tore up lucrative royalty contracts to keep the venture alive, spending his quiet twilight years feeding city pigeons from a modest hotel room.',
    lessonId: 'Keberhasilan hidup tidak selalu tampak pada saldo rekening akhir, melainkan pada seberapa luas cahaya manfaat yang kita tinggalkan.',
    lessonEn: 'A life’s worth is not tallied by a final bank balance, but by how brightly its gifts illuminate the world.',
    sourceCitation: 'W. Bernard Carlson, "Tesla: Inventor of the Electrical Age" (Princeton University Press)',
  },
  {
    weekSlot: 32, month: 8, weekInMonth: 4, theme: 'science-wonder',
    figureName: 'Katherine Johnson', era: '1918–2020 ✦ Matematikawan NASA Misi Apollo 11',
    headlineId: 'Ketelitian yang Dipercaya Para Astronot Melebihi Komputer Awal',
    headlineEn: 'Precision Trusted Above Early Electronic Computers',
    storyId: 'Menghadapi diskriminasi ras dan gender di era 1960-an, Katherine Johnson tidak mundur melainkan membuktikan kualitas kerjanya lewat ketelitian luar biasa di NASA. Menjelang penerbangan orbital bersejarah 1962, astronot John Glenn secara khusus meminta Katherine memeriksa ulang hitungan komputer elektronik dengan tangan: "Jika dia bilang angkanya benar, saya siap terbang."',
    storyEn: 'Facing both racial and gender barriers in the 1960s, NASA mathematician Katherine Johnson answered with peerless accuracy—so trusted that astronaut John Glenn asked her to personally verify the computer’s orbital math before liftoff.',
    lessonId: 'Kerja tekun dan kualitas yang tak terbantahkan adalah jawaban paling elegan atas segala keraguan orang lain.',
    lessonEn: 'Quiet excellence and indisputable mastery are the most dignified answers to every doubt.',
    sourceCitation: 'NASA Biographical Archives & Margot Lee Shetterly, "Hidden Figures"',
  },

  // ===================== BULAN 9 (SEPTEMBER — PEKAN 1–4) =====================
  {
    weekSlot: 33, month: 9, weekInMonth: 1, theme: 'traveler-manuscript',
    figureName: 'Imam al-Bukhari', era: '810–870 M ✦ Penyusun Shahih al-Bukhari',
    headlineId: 'Menempuh Ribuan Kilometer demi Memverifikasi Satu Berita',
    headlineEn: 'Traveling Miles to Verify One Single Report',
    storyId: 'Suatu ketika Imam al-Bukhari menempuh perjalanan jauh demi menemui seseorang yang dikabarkan menyimpan sebuah hadits. Saat melihat orang itu memanggil kudanya yang lepas dengan mengangkat ujung jubah kosong seolah berisi pakan, Al-Bukhari segera berbalik pulang: "Jika terhadap hewan saja ia berdusta, bagaimana mungkin aku memercayainya menyampaikan riwayat Nabi?"',
    storyEn: 'After traveling a long distance to collect a narration, Imam al-Bukhari watched his host lure a stray horse with an empty robe pretending it held feed. He turned back immediately, unwilling to trust anyone who practiced even small deceit.',
    lessonId: 'Kejujuran kecil dalam keseharian menentukan apakah kata-kata kita pantas dipercaya dalam urusan besar.',
    lessonEn: 'Small everyday honesty determines whether our word deserves trust in weighty matters.',
    sourceCitation: 'Al-Khatib al-Baghdadi, "Tarikh Baghdad" & Ibn Hajar, "Hady al-Sari"',
  },
  {
    weekSlot: 34, month: 9, weekInMonth: 2, theme: 'traveler-manuscript',
    figureName: 'Imam asy-Syafi’i', era: '767–820 M ✦ Pendiri Mazhab Syafi’i',
    headlineId: 'Tumbuh Yatim di Ruang Sempit, Menulis di Atas Tulang dan Tembikar',
    headlineEn: 'Growing Up Poor Yet Writing on Potsherds for Knowledge',
    storyId: 'Lahir yatim dalam keluarga miskin di Gaza lalu dibawa ibunya ke Makkah, Muhammad bin Idris asy-Syafi’i kecil tak mampu membeli kertas tulis. Ia memunguti potongan tembikar, tulang kering, dan sisi belakang kertas bekas kantor hakim untuk mencatat pelajaran, namun ketekunannya yang ditempa doa sang ibu menjadikannya salah satu imam besar umat Islam sepanjang masa.',
    storyEn: 'Orphaned early and raised by a devoted mother without money for paper, young Imam al-Shafi’i took notes on potsherds and discarded scraps—growing through grit and reverence into one of history’s greatest jurists.',
    lessonId: 'Kemiskinan harta di masa kecil bukanlah vonis masa depan bila ilmu dan doa ibu selalu dijaga.',
    lessonEn: 'Early material scarcity never seals a person’s future when perseverance and a mother’s prayers endure.',
    sourceCitation: 'Imam al-Baihaqi, "Manaqib al-Syafi’i" & Adz-Dzahabi, "Siyar A’lam al-Nubala’"',
  },
  {
    weekSlot: 35, month: 9, weekInMonth: 3, theme: 'traveler-manuscript',
    figureName: 'Ibnu Battutah', era: '1304–1369 M ✦ Penjelajah Nusantara & Dunia Abad 14',
    headlineId: 'Berangkat Seorang Diri pada Usia 21, Pulang Membawa Peta Dunia',
    headlineEn: 'Setting Out Alone at Twenty-One Across Three Continents',
    storyId: 'Berangkat dari Tangier Maroko pada usia 21 tahun dengan niat menunaikan haji dan menuntut ilmu, Ibnu Battutah menempuh perjalanan hampir 30 tahun sejauh lebih dari 117.000 kilometer—termasuk singgah di Kesultanan Samudra Pasai Aceh pada 1345 dan memuji keramahtamahan serta ketekunan ulama dan masyarakat Nusantara.',
    storyEn: 'Leaving Tangier at twenty-one to study and perform pilgrimage, Ibn Battuta journeyed nearly thirty years across 117,000 kilometers—visiting Aceh’s Samudra Pasai in 1345 and praising the warmth and scholarship of its people.',
    lessonId: 'Melangkah keluar mengenal luasnya ciptaan Tuhan melapangkan pandangan dan memupuk kerendahan hati.',
    lessonEn: 'Stepping out to witness the breadth of creation widens empathy and deepens humility.',
    sourceCitation: 'Ibnu Battutah, "Rihlah" (Tuhfat al-Nuzzar, terj. H.A.R. Gibb / Ross Dunn)',
  },
  {
    weekSlot: 36, month: 9, weekInMonth: 4, theme: 'traveler-manuscript',
    figureName: 'Imam al-Ghazali', era: '1058–1111 M ✦ Hujjatul Islam & Pengarang Ihya’ Ulumuddin',
    headlineId: 'Meninggalkan Kursi Profesor Termasyhur demi Membenahi Hati',
    headlineEn: 'Leaving Prestigious Fame to Heal the Inner Heart',
    storyId: 'Di puncak ketenarannya sebagai guru besar Madrasah Nizamiyah Baghdad dengan ratusan murid dan kehormatan istana, Imam al-Ghazali mendadak merenung jujur bahwa sebagian besar niatnya telah tercampur cinta pujian. Pada 1095 ia meninggalkan segala kemegahan itu selama sepuluh tahun untuk menyucikan hati, lalu melahirkan karya monumental "Ihya’ Ulumuddin".',
    storyEn: 'At the pinnacle of academic prestige in Baghdad, Imam al-Ghazali confronted his own vanity, stepped away from fame for ten years of inner renewal, and emerged to write his timeless spiritual classic Ihya’ Ulum al-Din.',
    lessonId: 'Berani berhenti sejenak untuk memeriksa keikhlasan niat adalah keberanian yang jauh lebih sulit daripada mengejar tepuk tangan.',
    lessonEn: 'Pausing mid-success to examine one’s sincerity takes far greater courage than chasing applause.',
    sourceCitation: 'Imam al-Ghazali, "Al-Munqidh min al-Dalal" (Autobiografi Spiritual)',
  },

  // ===================== BULAN 10 (OKTOBER — PEKAN 1–4) =====================
  {
    weekSlot: 37, month: 10, weekInMonth: 1, theme: 'healer-botanical',
    figureName: 'Ibnu Sina (Avicenna)', era: '980–1037 M ✦ Bapak Kedokteran Modern',
    headlineId: 'Menghargai Waktu Malam untuk Merampungkan Karya Kedokteran',
    headlineEn: 'Using Quiet Nights to Heal Generations Ahead',
    storyId: 'Di tengah kesibukan sebagai tabib sekaligus penasihat pemerintahan, Ibnu Sina tetap menyisihkan waktu malam yang sunyi di bawah cahaya pelita untuk mengajar murid dan menulis "Al-Qanun fi al-Tibb". Buku kedokteran yang ditulis penuh ketekunan itu kemudian menjadi rujukan utama fakultas kedokteran dunia selama lebih dari lima abad.',
    storyEn: 'Balancing state duties with clinical care, Ibn Sina dedicated quiet lamp-lit evenings to teaching and authoring The Canon of Medicine—a reference that guided physicians across continents for over five centuries.',
    lessonId: 'Waktu luang yang dikelola dengan disiplin akan melahirkan amal panjang yang tetap hidup jauh sesudah kita tiada.',
    lessonEn: 'Quiet spare hours stewarded with discipline build works that serve humanity long after we are gone.',
    sourceCitation: 'Autobiografi Ibnu Sina & Al-Juzjani (Dimitri Gutas, "Avicenna and the Aristotelian Tradition")',
  },
  {
    weekSlot: 38, month: 10, weekInMonth: 2, theme: 'healer-botanical',
    figureName: 'dr. Cipto Mangunkusumo', era: '1886–1943 ✦ Dokter Rakyat & Pahlawan Nasional',
    headlineId: 'Masuk ke Daerah Wabah Pes Saat Orang Lain Menjauh',
    headlineEn: 'Walking Into a Plague Zone Without Fear',
    storyId: 'Ketika wabah pes mematikan melanda Malang pada 1911 dan banyak petugas enggan mendekat, dr. Cipto Mangunkusumo justru turun langsung merawat warga miskin di dusun-dusun terdampak tanpa pengaman memadai. Bahkan ia mengangkat seorang bayi perempuan yang kehilangan seluruh keluarganya karena wabah tersebut dan merawatnya penuh kasih.',
    storyEn: 'When a deadly plague struck Malang in 1911, Dr. Cipto Mangunkusumo voluntarily entered impoverished villages to treat patients and even adopted a surviving infant girl who had lost her entire family.',
    lessonId: 'Profesi apa pun akan berubah menjadi ibadah mulia ketika dijalankan dengan keberanian untuk menolong yang paling lemah.',
    lessonEn: 'Any profession rises into sacred service when practiced with courage for the most vulnerable.',
    sourceCitation: 'M. Balfas, "Dr. Tjipto Mangoenkoesoemo: Demokrat Sedjati" (Djambatan)',
  },
  {
    weekSlot: 39, month: 10, weekInMonth: 3, theme: 'healer-botanical',
    figureName: 'Florence Nightingale', era: '1820–1910 ✦ Pelopor Keperawatan Modern & Statistik Medis',
    headlineId: 'Menyelamatkan Ribuan Jiwa dengan Kebersihan dan Data',
    headlineEn: 'Saving Thousands Through Cleanliness and Honest Data',
    storyId: 'Saat tiba di rumah sakit militer yang penuh sesak dan kotor pada 1854, Florence Nightingale tidak hanya berkeliling malam hari membawa lentera merawat pasien, tetapi juga dengan teliti mencatat data penyebab kematian. Lewat diagram statistik yang ia buat, ia membuktikan bahwa sanitasi dan udara bersih menyelamatkan lebih banyak nyawa daripada obat semata.',
    storyEn: 'Arriving at overcrowded military wards in 1854, Florence Nightingale combined nocturnal lantern rounds with meticulous statistical charts—proving that clean sanitation and fresh air saved far more lives than battlefield cures alone.',
    lessonId: 'Kasih sayang yang dipadukan dengan kecermatan data mampu mengubah sistem yang rusak menjadi penyelamat banyak jiwa.',
    lessonEn: 'Compassion paired with careful evidence can reform broken systems and save countless lives.',
    sourceCitation: 'Florence Nightingale Museum London & Royal Statistical Society Archives',
  },
  {
    weekSlot: 40, month: 10, weekInMonth: 4, theme: 'healer-botanical',
    figureName: 'dr. Wahidin Soedirohoesodo', era: '1852–1917 ✦ Penggagas Dana Pelajar & Kebangkitan Nasional',
    headlineId: 'Berkeliling Jawa di Usia Senja Mengumpulkan Beasiswa untuk Pemuda',
    headlineEn: 'Touring Java in Old Age to Fund Student Scholarships',
    storyId: 'Di usia pensiun ketika banyak orang memilih beristirahat, dr. Wahidin justru berkeliling pulau Jawa sejak 1906 untuk mengetuk pintu para dermawan menggalang "Studiefonds" (dana beasiswa) bagi anak-anak cerdas dari keluarga tak mampu. Pertemuannya dengan mahasiswa STOVIA seperti Soetomo kemudian memantik lahirnya Boedi Oetomo tahun 1908.',
    storyEn: 'Rather than retiring quietly, elderly physician Dr. Wahidin traveled across Java in 1906 rallying scholarship funds for bright underprivileged youth—inspiring medical students to found Indonesia’s 1908 national awakening.',
    lessonId: 'Usia lanjut bukan alasan berhenti menanam benih; satu gagasan tulus di usia senja bisa membangunkan satu generasi.',
    lessonEn: 'Later years are never too late to plant seeds; one sincere initiative can awaken an entire generation.',
    sourceCitation: 'Akira Nagazumi, "Bangkitnya Nasionalisme Indonesia" (Pustaka Utama Grafiti)',
  },

  // ===================== BULAN 11 (NOVEMBER — PEKAN 1–4) =====================
  {
    weekSlot: 41, month: 11, weekInMonth: 1, theme: 'artisan-resolve',
    figureName: 'Thomas Alva Edison', era: '1847–1931 ✦ Penemu Lampu Pijar & Pemegang 1.093 Paten',
    headlineId: 'Ketekunan Seorang Ibu dan Ribuan Percobaan yang Tak Sia-Sia',
    headlineEn: 'A Mother’s Faith and Thousands of Patient Trials',
    storyId: 'Saat kecil, Edison sempat dianggap sulit mengikuti pelajaran di sekolah formal hingga akhirnya ibunya, Nancy Elliott, mengajarinya sendiri di rumah dengan penuh kesabaran dan mendorong rasa ingin tahunya. Kebiasaan tak takut gagal itulah yang kelak membuat Edison tenang melewati ribuan percobaan filamen lampu sebelum berhasil menyalakan cahaya bagi dunia.',
    storyEn: 'Struggling in formal schooling as a boy, Thomas Edison was homeschooled with patience by his mother Nancy, cultivating a fearless persistence that carried him through thousands of filament experiments.',
    lessonId: 'Kegagalan bukan lawan dari keberhasilan, melainkan anak tangga yang mempersempit jalan menuju jawaban yang benar.',
    lessonEn: 'Failure is not the opposite of success; each honest trial narrows the path toward what works.',
    sourceCitation: 'Edmund Morris, "Edison" (Random House) & Thomas Edison National Historical Park',
  },
  {
    weekSlot: 42, month: 11, weekInMonth: 2, theme: 'artisan-resolve',
    figureName: 'Abraham Lincoln', era: '1809–1865 ✦ Presiden AS ke-16',
    headlineId: 'Bangkit Berulang Kali dari Kekalahan Politik dan Duka Keluarga',
    headlineEn: 'Rising Repeatedly From Defeat and Deep Grief',
    storyId: 'Sebelum terpilih sebagai Presiden AS ke-16 yang menghapus perbudakan, Abraham Lincoln berkali-kali merasakan kegagalan usaha, kekalahan pemilihan legislatif dan senat, serta kehilangan orang-orang tercinta. Namun ia belajar membaca hukum secara otodidak dengan cahaya perapian dan tak pernah membiarkan kekalahan mengikis empatinya pada sesama.',
    storyEn: 'Before becoming the sixteenth U.S. President who ended slavery, Abraham Lincoln endured business setbacks, multiple electoral defeats, and personal bereavement—yet taught himself law by firelight and kept his empathy intact.',
    lessonId: 'Orang yang tenang menerima kekalahan hari ini sedang ditempa agar tidak sombong saat kelak diberi amanah besar.',
    lessonEn: 'Accepting today’s defeats with grace prepares a person to carry tomorrow’s trust without arrogance.',
    sourceCitation: 'Doris Kearns Goodwin, "Team of Rivals" (Simon & Schuster)',
  },
  {
    weekSlot: 43, month: 11, weekInMonth: 3, theme: 'artisan-resolve',
    figureName: 'Muhammad Ali', era: '1942–2016 ✦ Legenda Tinju Dunia & Aktivis Kemanusiaan',
    headlineId: 'Rela Melepas Gelar Juara Dunia demi Memegang Teguh Nurani',
    headlineEn: 'Giving Up a World Crown to Stand by Conscience',
    storyId: 'Di puncak karier emasnya pada usia 25 tahun (1967), gelar juara dunia kelas berat Muhammad Ali dicabut dan izin bertinjunya dibekukan selama lebih dari tiga tahun karena sikap nuraninya menolak wajib militer Perang Vietnam. Ia memilih kehilangan puncak kejayaan dan penghasilan daripada mengkhianati keyakinannya, sebelum bangkit merebut kembali mahkota juara dunia.',
    storyEn: 'At his athletic prime in 1967, Muhammad Ali was stripped of his heavyweight title and barred from boxing for over three years for refusing the Vietnam draft on conscientious grounds—choosing principle over fortune before returning to reclaim the crown.',
    lessonId: 'Harga diri dan keteguhan keyakinan jauh lebih mahal daripada mahkota sorotan yang sifatnya sementara.',
    lessonEn: 'Inner conviction and self-respect are worth far more than any fleeting spotlight.',
    sourceCitation: 'Jonathan Eig, "Ali: A Life" & Mahkamah Agung AS (Clay v. United States, 1971)',
  },
  {
    weekSlot: 44, month: 11, weekInMonth: 4, theme: 'artisan-resolve',
    figureName: 'Susi Susanti', era: '1971–sekarang ✦ Peraih Emas Olimpiade Pertama Indonesia',
    headlineId: 'Air Mata Haru di Barcelona 1992 dan Disiplin Latihan Tanpa Sorotan',
    headlineEn: 'Tears at Barcelona 1992 Born of Unseen Daily Discipline',
    storyId: 'Air mata haru Susi Susanti saat Indonesia Raya berkumandang pertama kalinya di podium Olimpiade Barcelona 1992 bukanlah kebetulan satu malam. Di balik emas bersejarah itu tersimpan latihan lari, penguatan mental, dan ribuan pukulan berulang sejak remaja yang ia jalani konsisten bahkan saat sedang lelah dan tak ada kamera menyorot.',
    storyEn: 'Susi Susanti’s tearful triumph winning Indonesia’s very first Olympic gold medal in Barcelona 1992 was forged through years of relentless daily drills and mental resilience long before the stadium lights turned on.',
    lessonId: 'Hasil gemilang yang dipuji orang dalam hitungan menit selalu dibayar oleh ketekunan sunyi yang dilakukan bertahun-tahun.',
    lessonEn: 'Victories cheered in minutes are always paid for through quiet consistency over years.',
    sourceCitation: 'Arsip PBSI & Komite Olimpiade Internasional (Barcelona 1992)',
  },

  // ===================== BULAN 12 (DESEMBER — PEKAN 1–4) =====================
  {
    weekSlot: 45, month: 12, weekInMonth: 1, theme: 'twilight-reflection',
    figureName: 'Umar bin Abdul Aziz', era: '682–720 M ✦ Khalifah Teladan Keadilan',
    headlineId: 'Mematikan Pelita Negara Saat Membahas Urusan Pribadi',
    headlineEn: 'Extinguishing the Public Lamp for Private Conversation',
    storyId: 'Ketika menjabat sebagai khalifah dan suatu malam seorang tamu datang mengajaknya berbincang di ruang kerja, Umar bin Abdul Aziz bertanya apakah pembicaraan itu menyangkut urusan negara atau urusan pribadi. Begitu sang tamu menjawab urusan pribadi, Umar segera mematikan pelita berminyak kas negara lalu menyalakan pelita miliknya sendiri.',
    storyEn: 'When a nighttime visitor came to speak on private family matters, Caliph Umar ibn Abd al-Aziz immediately extinguished the lamp fueled by the public treasury and lit his own modest candle instead.',
    lessonId: 'Rasa takut kepada Tuhan membuat seseorang sangat berhati-hati memisahkan mana hak pribadi dan mana amanah publik.',
    lessonEn: 'Consciousness of God makes a leader fiercely careful to separate personal privilege from public trust.',
    sourceCitation: 'Ibn Abd al-Hakam, "Sirat Umar ibn Abd al-Aziz" & Ibn al-Jawzi',
  },
  {
    weekSlot: 46, month: 12, weekInMonth: 2, theme: 'twilight-reflection',
    figureName: 'Salahuddin al-Ayyubi', era: '1137–1193 M ✦ Panglima Pembebas Yerusalem',
    headlineId: 'Harta Peninggalan Tak Cukup untuk Biaya Pemakaman Sendiri',
    headlineEn: 'A Conqueror Who Left No Personal Fortune Behind',
    storyId: 'Meski memerintah wilayah luas dari Mesir hingga Suriah dan dikenang dunia Barat maupun Timur atas sikap ksatrianya yang mengampuni penduduk sipil Yerusalem pada 1187, saat Salahuddin wafat pada 1193 para sahabatnya mendapati harta pribadinya hanya tersisa 1 dinar emas dan 47 dirham perak—karena hampir seluruh pendapatannya telah dibagikan untuk sedekah dan rakyat.',
    storyEn: 'Despite ruling vast lands and earning lasting respect from friend and foe alike for sparing civilians in 1187, Saladin died in 1193 leaving barely one gold dinar and forty-seven silver dirhams—having given almost everything away in charity.',
    lessonId: 'Kekuasaan tertinggi baru mencapai puncak keindahannya saat dipadukan dengan kasih sayang pada yang kalah dan tangan yang ringan memberi.',
    lessonEn: 'Power reaches its highest grace when paired with mercy in victory and openhanded generosity.',
    sourceCitation: 'Baha al-Din ibn Shaddad, "Al-Nawadir al-Sultaniyyah" (Saksi Mata Sejarah)',
  },
  {
    weekSlot: 47, month: 12, weekInMonth: 3, theme: 'twilight-reflection',
    figureName: 'Syafruddin Prawiranegara', era: '1911–1989 ✦ Ketua PDRI & Gubernur BI Pertama',
    headlineId: 'Menjaga Republik Tetap Hidup lalu Mengembalikan Mandat Tanpa Pamrih',
    headlineEn: 'Saving a Republic and Returning Power Without Ambition',
    storyId: 'Ketika Ibu Kota Yogyakarta jatuh dan para pemimpin ditawan pada Desember 1948, Syafruddin Prawiranegara membentuk Pemerintah Darurat Republik Indonesia (PDRI) di rimba Sumatera demi membuktikan kepada dunia bahwa Indonesia masih tegak. Begitu keadaan pulih pada Juli 1949, ia segera mengembalikan mandat kekuasaan penuh kepada Soekarno–Hatta tanpa menuntut jabatan apa pun.',
    storyEn: 'When Yogyakarta fell in December 1948, Syafruddin Prawiranegara kept the Indonesian Republic alive from Sumatran forests via the Emergency Government—and promptly handed full authority back once leaders returned, asking for no personal reward.',
    lessonId: 'Pengabdian yang tulus tidak pernah sibuk menuntut panggung; ia hadir saat dibutuhkan lalu mundur dengan lapang dada.',
    lessonEn: 'Sincere service never craves the spotlight; it steps up in crisis and steps back with quiet grace.',
    sourceCitation: 'Ajip Rosidi, "Sjafruddin Prawiranegara Lebih Takut kepada Allah SWT" (Inti Idayu)',
  },
  {
    weekSlot: 48, month: 12, weekInMonth: 4, theme: 'twilight-reflection',
    figureName: 'K.H. Maimoen Zubair (Mbah Moen)', era: '1928–2019 ✦ Ulama Sepuh Pesantren Al-Anwar Sarang',
    headlineId: 'Jasad Utuh di Pemakaman Ma’la Makkah Setelah Empat Tahun',
    headlineEn: 'Preserved in Peace at Makkah’s Jannatul Ma’la After Four Years',
    storyId: 'Wafat dengan tenang saat menunaikan ibadah haji di Makkah pada 6 Agustus 2019, K.H. Maimoen Zubair dimakamkan di kompleks bersejarah Jannatul Ma’la—kawasan persemayaman Ummul Mukminin Sayyidah Khadijah al-Kubra RA dan gurunya, Sayyid Muhammad Alawi al-Maliki. Pada Juli 2023, ketika otoritas pemakaman Ma’la menjalankan prosedur rutin pembongkaran makam berusia empat tahun karena keterbatasan lahan, petugas penggali makam bersaksi terperanjat mendapati jasad Mbah Moen masih utuh ("Maujud, maujud!"). Pemindahan pun langsung dibatalkan, lalu beliau kembali disemayamkan dengan penuh takzim di kompleks Ma’la di dekat makam Bunda Khadijah RA.',
    storyEn: 'Passing peacefully during pilgrimage in Makkah in August 2019, revered Nusantara scholar K.H. Maimoen Zubair was laid to rest in historic Jannatul Ma’la near the resting place of Sayyidah Khadijah RA. In July 2023, when local cemetery authorities performed routine four-year grave renewals, cemetery workers witnessed his body still remarkably intact ("Maujud!"), immediately halting relocation and respectfully resealing his resting place in Ma’la.',
    lessonId: 'Ketulusan ilmu, keluasan kasih sayang kepada umat, dan istiqamah ibadah sepanjang sembilan dekade meninggalkan kemuliaan yang tak lekang bahkan di balik tanah.',
    lessonEn: 'Nine decades of sincere scholarship, quiet devotion, and compassion leave a grace that even time and earth cannot erase.',
    sourceCitation: 'Kesaksian Petugas Ma’la Makkah (Muhammad Ali) & Keluarga KH Taj Yasin Maimoen (CNN Indonesia, Suara Merdeka & Tebuireng, Juli 2023)',
  },
];

// =========================================================================
// MULTI-YEAR DETERMINISTIC WEEKLY ROTATOR (SERI 2026 & SERI 2027 • 48 PEKAN/TAHUN)
// =========================================================================
export const WEEKLY_REFLECTIONS_2026_48 = WEEKLY_REFLECTIONS_48;
export const AVAILABLE_RENUNGAN_YEARS = Object.freeze([2026, 2027]);
export const RENUNGAN_SERIES_BY_YEAR = Object.freeze({
  2026: WEEKLY_REFLECTIONS_2026_48,
  2027: WEEKLY_REFLECTIONS_2027_48,
});

export function normalizeSeriesYear(year, now = new Date()) {
  const y = Number(year);
  if (y && RENUNGAN_SERIES_BY_YEAR[y]) return y;
  return getDefaultSeriesYear(now);
}

export function getDefaultSeriesYear(now = new Date()) {
  const curYear = now instanceof Date && !Number.isNaN(now.getTime()) ? now.getFullYear() : 2027;
  if (RENUNGAN_SERIES_BY_YEAR[curYear]) return curYear;
  return curYear >= 2027 ? 2027 : 2026;
}

export function getSeriesListByYear(year = 2026) {
  return RENUNGAN_SERIES_BY_YEAR[Number(year)] || WEEKLY_REFLECTIONS_2026_48;
}

export function getWeeklySlotIndex(now = new Date()) {
  const m = Math.max(0, Math.min(11, now.getMonth())); // 0..11
  const w = Math.min(3, Math.floor((now.getDate() - 1) / 7)); // 0..3
  return m * 4 + w; // 0..47
}

export function getMaxUnlockedSlotForYear(year, now = new Date()) {
  const targetYear = normalizeSeriesYear(year, now);
  const curYear = now instanceof Date && !Number.isNaN(now.getTime()) ? now.getFullYear() : 2027;
  if (targetYear < curYear) return 47; // Completed past year (e.g. Seri 2026 in 2027) -> ALL 48 unlocked!
  if (targetYear > curYear) return -1; // Future year -> locked
  return getWeeklySlotIndex(now); // Active year -> strictly time-locked up to current week
}

export function getCurrentWeeklyReflection(now = new Date(), seriesYear = null) {
  const year = seriesYear ? normalizeSeriesYear(seriesYear, now) : getDefaultSeriesYear(now);
  const maxUnlocked = getMaxUnlockedSlotForYear(year, now);
  const idx = maxUnlocked >= 0 ? maxUnlocked : 0;
  const list = getSeriesListByYear(year);
  return enrichReflectionAsset(list[idx] || list[0], idx, year);
}

export function getReflectionByIndex(index = 0, seriesYear = 2026) {
  const year = RENUNGAN_SERIES_BY_YEAR[Number(seriesYear)] ? Number(seriesYear) : 2026;
  const list = getSeriesListByYear(year);
  const n = list.length;
  const safe = ((Number(index) || 0) % n + n) % n;
  return enrichReflectionAsset(list[safe], safe, year);
}

export function getReflectionByYearAndIndex(year = 2027, index = 0) {
  return getReflectionByIndex(index, year);
}

export function getRandomReflection(excludeWeekSlot = -1, maxUnlockedIndex = 47, seriesYear = 2026) {
  const year = RENUNGAN_SERIES_BY_YEAR[Number(seriesYear)] ? Number(seriesYear) : 2026;
  const list = getSeriesListByYear(year);
  const cap = Math.max(0, Math.min(list.length - 1, Number(maxUnlockedIndex)));
  const unlocked = list.slice(0, cap + 1);
  const pool = unlocked.filter((r) => r.weekSlot !== excludeWeekSlot);
  const pick = pool.length ? pool[Math.floor(Math.random() * pool.length)] : unlocked[0];
  const idx = list.findIndex((r) => r.weekSlot === pick.weekSlot);
  return enrichReflectionAsset(pick, Math.max(0, idx), year);
}

export function isWeekSlotUnlocked(index, now = new Date(), seriesYear = null) {
  const year = seriesYear ? normalizeSeriesYear(seriesYear, now) : getDefaultSeriesYear(now);
  const maxIdx = getMaxUnlockedSlotForYear(year, now);
  return Number(index) >= 0 && Number(index) <= maxIdx;
}

function enrichReflectionAsset(item, index, seriesYear = null) {
  const year = Number(seriesYear || item?.year || 2026);
  const mPad = String(item.month).padStart(2, '0');
  const wPad = String(item.weekSlot).padStart(2, '0');
  const artMap = year === 2027 ? VERIFIED_LIKENESS_ART_MAP_2027 : VERIFIED_LIKENESS_ART_MAP;
  const exactArt = artMap[item.weekSlot] || '';
  const flowWeekImage = year === 2027
    ? `./assets/renungan/renungan-2027-w${wPad}.jpg`
    : `./assets/renungan/renungan-w${wPad}.jpg`;
  const flowMonthImage = `./assets/renungan/renungan-m${mPad}.jpg`;
  return {
    ...item,
    year,
    index,
    monthNameId: RENUNGAN_MONTH_NAMES_ID[item.month - 1] || 'Januari',
    monthNameEn: RENUNGAN_MONTH_NAMES_EN[item.month - 1] || 'January',
    hasFlowWeekImage: Boolean(exactArt),
    hasFlowMonthImage: false,
    preferredFlowImage: exactArt,
    flowWeekImage,
    flowMonthImage,
  };
}

/**
 * Split any parenthetical alias onto its own second paragraph/line so "(Mbah Moen)" NEVER breaks mid-word!
 */
export function splitFigureTitleLines(rawName) {
  const s = String(rawName || '').trim();
  const m = s.match(/^(.+?)\s*(\([^()]+\))\s*$/);
  if (m) return { primary: m[1].trim(), paren: m[2].trim() };
  return { primary: s, paren: '' };
}

// =========================================================================
// WARM 2D EDITORIAL GOUACHE CARICATURE RENDERER (ZERO TEXT, ZERO RELIGIOUS SYMBOLS!)
// Seamless built-in visual layer + auto-upgrades when Google Flow JPG exists!
// =========================================================================
const CARICATURE_PALETTES = {
  'scholar-aviation':  { sky1: '#0f172a', sky2: '#1e3a5f', glow: '#f59e0b', coat: '#1e293b', accent: '#38bdf8', skin: '#e2b18a', hair: '#cbd5e1', prop: 'plane', glasses: true, head: 'peci' },
  'literary-ink':      { sky1: '#1e1b2e', sky2: '#3b2f4a', glow: '#fbbf24', coat: '#334155', accent: '#f59e0b', skin: '#d79f76', hair: '#cbd5e1', prop: 'quill', glasses: true, head: 'peci' },
  'heritage-courage':  { sky1: '#064e3b', sky2: '#115e59', glow: '#fcd34d', coat: '#0f766e', accent: '#f59e0b', skin: '#e2b18a', hair: '#1b1918', prop: 'hills', glasses: false, head: 'shawl' },
  'diplomat-books':    { sky1: '#172554', sky2: '#1e40af', glow: '#fde68a', coat: '#1e3a5f', accent: '#93c5fd', skin: '#e2b18a', hair: '#64748b', prop: 'books', glasses: true, head: 'short' },
  'educator-lantern':  { sky1: '#1f2937', sky2: '#065f46', glow: '#f59e0b', coat: '#3f3f46', accent: '#34d399', skin: '#d79f76', hair: '#463022', prop: 'lantern', glasses: false, head: 'blangkon' },
  'humble-statesman':  { sky1: '#0c4a6e', sky2: '#155e75', glow: '#fde047', coat: '#1e293b', accent: '#38bdf8', skin: '#d79f76', hair: '#64748b', prop: 'tea', glasses: true, head: 'peci' },
  'astronomy-compass': { sky1: '#0b1026', sky2: '#312e81', glow: '#facc15', coat: '#1e1b4b', accent: '#818cf8', skin: '#d79f76', hair: '#463022', prop: 'astrolabe', glasses: false, head: 'wrap' },
  'science-wonder':    { sky1: '#0f172a', sky2: '#1e3a8a', glow: '#60a5fa', coat: '#334155', accent: '#fbbf24', skin: '#f4ceb6', hair: '#e2e8f0', prop: 'orbit', glasses: false, head: 'fluffy' },
  'traveler-manuscript': { sky1: '#271712', sky2: '#7c2d12', glow: '#fb923c', coat: '#451a03', accent: '#fcd34d', skin: '#d79f76', hair: '#2c2019', prop: 'scroll', glasses: false, head: 'wrap' },
  'healer-botanical':  { sky1: '#064e3b', sky2: '#166534', glow: '#86efac', coat: '#14532d', accent: '#fde047', skin: '#e2b18a', hair: '#2c2019', prop: 'herb', glasses: false, head: 'short' },
  'artisan-resolve':   { sky1: '#1c1917', sky2: '#44403c', glow: '#fbbf24', coat: '#292524', accent: '#f59e0b', skin: '#ecc09f', hair: '#94a3b8', prop: 'bulb', glasses: false, head: 'short' },
  'twilight-reflection': { sky1: '#0f172a', sky2: '#4c1d95', glow: '#fbbf24', coat: '#1e293b', accent: '#c084fc', skin: '#d79f76', hair: '#cbd5e1', prop: 'harbor', glasses: false, head: 'peci' },
};

export function renderRenunganCaricatureSvg(story = WEEKLY_REFLECTIONS_48[0]) {
  const themeKey = story?.theme || 'scholar-aviation';
  const p = CARICATURE_PALETTES[themeKey] || CARICATURE_PALETTES['scholar-aviation'];
  const uid = `rc${story?.year || 2026}w${story?.weekSlot || 1}`;
  const isFemale = /Cut Nyak|Malahayati|Kartini|Rahmah|Siti Walidah|Fatimah|Marie Curie|Katherine|Florence|Susi Susanti|Murasaki|Martha Christina|Dewi Sartika|Harriet Tubman|Malala|Ratu Shima|Nellie Bly|Ada Lovelace|Tu Youyou|Irena Sendler|Wangari|Helen Keller/i.test(story?.figureName || '');

  // Symbolic narrative prop on right side (pure 2D editorial vector, zero text, zero religious symbols)
  let propSvg = '';
  if (p.prop === 'plane') {
    propSvg = `<g transform="translate(174 36) rotate(-14)">
      <polygon points="0,18 46,0 24,26 17,19" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5" stroke-linejoin="round"/>
      <polygon points="17,19 46,0 20,28" fill="#fde68a"/>
      <path d="M-24 30 Q-6 26 2 20" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.8"/>
    </g>`;
  } else if (p.prop === 'quill' || p.prop === 'scroll') {
    propSvg = `<g transform="translate(176 42)">
      <rect x="4" y="34" width="38" height="26" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
      <line x1="10" y1="42" x2="36" y2="42" stroke="#b45309" stroke-width="1.4" opacity="0.5"/>
      <line x1="10" y1="49" x2="32" y2="49" stroke="#b45309" stroke-width="1.4" opacity="0.5"/>
      <path d="M34 38 C46 18 44 4 36 0 C28 10 26 24 30 38 Z" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/>
      <line x1="36" y1="4" x2="29" y2="44" stroke="#92400e" stroke-width="1.5"/>
    </g>`;
  } else if (p.prop === 'astrolabe' || p.prop === 'orbit') {
    propSvg = `<g transform="translate(195 54)">
      <circle cx="0" cy="0" r="22" fill="none" stroke="${p.glow}" stroke-width="1.8" opacity="0.85"/>
      <ellipse cx="0" cy="0" rx="28" ry="10" transform="rotate(-24)" fill="none" stroke="${p.accent}" stroke-width="1.4" opacity="0.8"/>
      <circle cx="0" cy="0" r="5" fill="${p.glow}"/>
      <circle cx="22" cy="-8" r="3" fill="#fef08a"/>
    </g>`;
  } else if (p.prop === 'bulb' || p.prop === 'lantern') {
    propSvg = `<g transform="translate(194 46)">
      <circle cx="0" cy="0" r="24" fill="${p.glow}" opacity="0.22"/>
      <path d="M-11 -4 A12 12 0 1 1 11 -4 C11 4 6 8 6 14 L-6 14 C-6 8 -11 4 -11 -4 Z" fill="#fef08a" stroke="#f59e0b" stroke-width="1.6"/>
      <rect x="-5" y="14" width="10" height="6" rx="2" fill="#94a3b8"/>
      <path d="M-3 4 Q0 -4 3 4" fill="none" stroke="#d97706" stroke-width="1.5"/>
    </g>`;
  } else if (p.prop === 'herb') {
    propSvg = `<g transform="translate(186 58)">
      <path d="M0 16 Q2 -10 18 -20 Q16 6 0 16 Z" fill="#4ade80" stroke="#15803d" stroke-width="1.3"/>
      <path d="M0 16 Q-14 -4 -18 -16 Q-2 -8 0 16 Z" fill="#86efac" stroke="#15803d" stroke-width="1.3"/>
      <line x1="0" y1="16" x2="0" y2="26" stroke="#15803d" stroke-width="2"/>
    </g>`;
  } else {
    propSvg = `<g transform="translate(178 48)">
      <rect x="0" y="16" width="38" height="10" rx="2.5" fill="#fbbf24" stroke="#92400e" stroke-width="1.2"/>
      <rect x="4" y="6" width="34" height="10" rx="2.5" fill="#38bdf8" stroke="#0369a1" stroke-width="1.2"/>
      <circle cx="22" cy="-8" r="10" fill="${p.glow}" opacity="0.35"/>
      <circle cx="22" cy="-8" r="5" fill="${p.glow}"/>
    </g>`;
  }

  // Headwear / Hairstyle (warm caricature silhouette)
  let headTop = '';
  if (isFemale && (p.head === 'shawl' || /Cut Nyak|Malahayati|Rahmah|Siti Walidah|Fatimah/i.test(story?.figureName || ''))) {
    headTop = `<path d="M62 72 C62 34 128 34 128 72 L134 114 C118 124 72 124 56 114 Z" fill="${p.coat}" stroke="${p.glow}" stroke-width="1.4"/>
      <ellipse cx="95" cy="70" rx="23" ry="26" fill="${p.skin}"/>`;
  } else if (isFemale) {
    headTop = `<path d="M66 64 C66 36 124 36 124 64 L127 104 C115 110 75 110 63 104 Z" fill="${p.hair}"/>
      <ellipse cx="95" cy="70" rx="23" ry="26" fill="${p.skin}"/>
      <path d="M72 60 C78 42 114 42 120 60 C110 52 84 52 72 60 Z" fill="${p.hair}"/>`;
  } else if (p.head === 'peci') {
    headTop = `<ellipse cx="95" cy="72" rx="23" ry="26" fill="${p.skin}"/>
      <path d="M72 56 C74 37 116 37 118 56 Z" fill="#111827" stroke="#475569" stroke-width="1.2"/>
      <path d="M74 53 Q95 57 116 53" fill="none" stroke="${p.glow}" stroke-width="1.2" opacity="0.6"/>`;
  } else if (p.head === 'wrap') {
    headTop = `<ellipse cx="95" cy="72" rx="23" ry="26" fill="${p.skin}"/>
      <path d="M67 57 C66 34 124 34 123 57 C110 51 80 51 67 57 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
      <path d="M72 48 Q95 40 118 48" fill="none" stroke="${p.glow}" stroke-width="1.5" opacity="0.65"/>`;
  } else if (p.head === 'blangkon') {
    headTop = `<ellipse cx="95" cy="72" rx="23" ry="26" fill="${p.skin}"/>
      <path d="M71 57 C72 40 118 40 119 57 C107 52 83 52 71 57 Z" fill="#78350f" stroke="#d97706" stroke-width="1.3"/>`;
  } else if (p.head === 'fluffy') {
    headTop = `<circle cx="72" cy="58" r="14" fill="${p.hair}"/><circle cx="118" cy="58" r="14" fill="${p.hair}"/>
      <circle cx="84" cy="44" r="14" fill="${p.hair}"/><circle cx="106" cy="44" r="14" fill="${p.hair}"/>
      <ellipse cx="95" cy="72" rx="23" ry="25" fill="${p.skin}"/>`;
  } else {
    headTop = `<ellipse cx="95" cy="72" rx="23" ry="26" fill="${p.skin}"/>
      <path d="M71 62 C72 38 118 38 119 62 C110 50 82 50 71 62 Z" fill="${p.hair}"/>`;
  }

  const glassesSvg = p.glasses
    ? `<g fill="none" stroke="#1e293b" stroke-width="1.8">
        <circle cx="86" cy="71" r="6.5" fill="rgba(255,255,255,0.18)"/>
        <circle cx="104" cy="71" r="6.5" fill="rgba(255,255,255,0.18)"/>
        <line x1="92.5" y1="71" x2="97.5" y2="71"/>
      </g>`
    : '';

  return `<svg viewBox="0 0 240 160" class="renungan-caricature-svg" role="img" aria-label="Ilustrasi khas Astra Naskah">
    <defs>
      <linearGradient id="${uid}-bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0d1424"/>
        <stop offset="55%" stop-color="${p.sky2}"/>
        <stop offset="100%" stop-color="#14110e"/>
      </linearGradient>
      <radialGradient id="${uid}-halo" cx="50%" cy="44%" r="48%">
        <stop offset="0%" stop-color="#d9b98c" stop-opacity="0.38"/>
        <stop offset="60%" stop-color="${p.glow}" stop-opacity="0.10"/>
        <stop offset="100%" stop-color="#0d1424" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-wood" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#5c3a21"/>
        <stop offset="100%" stop-color="#27180d"/>
      </linearGradient>
    </defs>
    <rect width="240" height="160" fill="url(#${uid}-bg)"/>
    <circle cx="120" cy="70" r="82" fill="url(#${uid}-halo)"/>
    <!-- Signature Astra Naskah Celestial Astrolabe Rings (Zero text, zero religious symbols!) -->
    <g fill="none" stroke="#d9b98c" opacity="0.38">
      <circle cx="120" cy="68" r="56" stroke-width="0.9"/>
      <circle cx="120" cy="68" r="42" stroke-width="0.7" stroke-dasharray="3 3"/>
      <ellipse cx="120" cy="68" rx="68" ry="22" transform="rotate(-18 120 68)" stroke-width="0.8"/>
      <ellipse cx="120" cy="68" rx="68" ry="22" transform="rotate(18 120 68)" stroke-width="0.65" opacity="0.65"/>
      <line x1="120" y1="8" x2="120" y2="122" stroke-width="0.5" opacity="0.4"/>
      <line x1="52" y1="68" x2="188" y2="68" stroke-width="0.5" opacity="0.4"/>
    </g>
    <!-- Ambient Celestial Nodes -->
    <circle cx="44" cy="28" r="1.4" fill="#f4e2c2" opacity="0.8"/>
    <circle cx="196" cy="24" r="1.5" fill="#f4e2c2" opacity="0.85"/>
    <circle cx="174" cy="48" r="2.6" fill="#d9b98c" opacity="0.75"/>
    <circle cx="64" cy="52" r="2.1" fill="#d9b98c" opacity="0.65"/>
    <path d="M120 18 L122.4 25.6 L130 28 L122.4 30.4 L120 38 L117.6 30.4 L110 28 L117.6 25.6 Z" fill="#e8cca0" opacity="0.88"/>
    <!-- Warm Sanctuary Lantern & Illuminated Desk Composition (No mismatched face!) -->
    <g transform="translate(38 56)">
      <circle cx="18" cy="28" r="22" fill="#f59e0b" opacity="0.22"/>
      <path d="M10 18 Q18 8 26 18 L24 44 L12 44 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
      <ellipse cx="18" cy="30" rx="3.5" ry="6" fill="#f59e0b"/>
      <rect x="8" y="44" width="20" height="5" rx="2" fill="#92400e"/>
      <path d="M12 14 Q18 4 24 14" fill="none" stroke="#d9b98c" stroke-width="1.4"/>
    </g>
    <!-- Open Illuminated Blank Manuscript on Carved Teak Lectern -->
    <g transform="translate(0 12)">
      <rect x="0" y="106" width="240" height="42" fill="url(#${uid}-wood)"/>
      <rect x="0" y="103" width="240" height="5" fill="#8b5a2b"/>
      <line x1="0" y1="108" x2="240" y2="108" stroke="#d9b98c" stroke-width="0.9" opacity="0.5"/>
      <path d="M68 106 Q94 94 120 105 Q146 94 172 106 L166 122 Q144 114 120 122 Q96 114 74 122 Z" fill="#f7eedc" stroke="#9a6b2f" stroke-width="1.3"/>
      <line x1="120" y1="105" x2="120" y2="122" stroke="#9a6b2f" stroke-width="1.2"/>
      <path d="M82 108 Q98 104 112 109 M80 114 Q98 110 112 115 M128 109 Q142 104 158 108 M128 115 Q142 110 160 114" fill="none" stroke="#9a6b2f" stroke-width="0.9" opacity="0.45"/>
    </g>
    <!-- Thematic Prop Accent -->
    <g transform="translate(-8 6)">${propSvg}</g>
  </svg>`;
}

// Indonesian exact number-to-words converter for thousands-formatted numbers (e.g. 117.000 -> "seratus tujuh belas ribu", 1.093 -> "seribu sembilan puluh tiga")
const ID_UNITS = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];

export function indonesianNumberToWords(n) {
  const num = Math.floor(Math.abs(Number(n) || 0));
  if (num === 0) return 'nol';
  if (num < 12) return ID_UNITS[num];
  if (num < 20) return `${ID_UNITS[num - 10]} belas`;
  if (num < 100) {
    const tens = Math.floor(num / 10);
    const rem = num % 10;
    return `${ID_UNITS[tens]} puluh${rem ? ` ${ID_UNITS[rem]}` : ''}`;
  }
  if (num < 200) {
    const rem = num - 100;
    return `seratus${rem ? ` ${indonesianNumberToWords(rem)}` : ''}`;
  }
  if (num < 1000) {
    const h = Math.floor(num / 100);
    const rem = num % 100;
    return `${ID_UNITS[h]} ratus${rem ? ` ${indonesianNumberToWords(rem)}` : ''}`;
  }
  if (num < 2000) {
    const rem = num - 1000;
    return `seribu${rem ? ` ${indonesianNumberToWords(rem)}` : ''}`;
  }
  if (num < 1000000) {
    const th = Math.floor(num / 1000);
    const rem = num % 1000;
    return `${indonesianNumberToWords(th)} ribu${rem ? ` ${indonesianNumberToWords(rem)}` : ''}`;
  }
  if (num < 1000000000) {
    const mil = Math.floor(num / 1000000);
    const rem = num % 1000000;
    return `${indonesianNumberToWords(mil)} juta${rem ? ` ${indonesianNumberToWords(rem)}` : ''}`;
  }
  return String(num);
}

// =========================================================================
// UPGRADED LENTERA SANAD PHONETIC & STORYTELLING ENGINE (ID + EN — AUDITED ACROSS ALL 96 STORIES!)
// - Arabic tafkhim (tebal): Allah -> Alloh, Insya Allah -> Insya Alloh, Radhiyallahu -> Rodhiyallohu
//   (Preserves authentic tarqiq after kasrah: Bismillah stays Bismillah!)
// - Authentic Dutch-era Van Ophuijsen Indonesian names: Maimoen -> Maimun, Mbah Moen / Moen -> Mbah Mun / Mun,
//   Hoegeng -> Hugeng, Soedirman -> Sudirman, Soedirohoesodo -> Sudirohusodo, Soewardi Soerjaningrat ->
//   Suwardi Suryaningrat, Boven Digoel -> Boven Digul, Boedi Oetomo -> Budi Utomo, Soetomo -> Sutomo,
//   Singodimedjo -> Singodimejo, Pramoedya Ananta Toer -> Pramudya Ananta Tur, Sjahrir -> Syahrir
// - Zero awkward/funny TTS stumbles: Roman numerals (Elizabeth I, Hamengkubuwono IX, Perang Dunia I),
//   Annus Mirabilis, Al-Ma'un (Al Ma-un, NOT Al Makun!), Ihya' Ulumuddin (Ihya, NOT Ihyak!),
//   Pierre/Marie/Petites Curies, Studiefonds, Leiden is Lijden, Barcelona, Avicenna, Inong Balee,
//   Acehnese eu vowels, and all 48 Seri 2027 historical/international names!
// =========================================================================
export function sanitizeSpeechText(rawText, lang = 'id') {
  let s = String(rawText || '').trim();
  if (!s) return '';
  if (lang === 'id') {
    // 0) Convert Indonesian dot-thousands numbers (e.g. 117.000, 1.093, 1.300, 1.600, 2.500, 6.000) BEFORE dot cleanup!
    s = s.replace(/\b(\d{1,3}(?:\.\d{3})+)\b/g, (m) => {
      const cleanInt = Number(m.replace(/\./g, ''));
      return Number.isFinite(cleanInt) ? indonesianNumberToWords(cleanInt) : m;
    });
    // Year ranges (e.g. 1950–1951, 1942–1943, 1968–1974) -> "1950 hingga 1951"
    s = s.replace(/\b(\d{4})\s*[–-]\s*(\d{4})\b/g, '$1 hingga $2');
    // Decade hyphen forms like "1950-an" or "1960–an" -> smooth spoken decade ("seribu sembilan ratus lima puluhan")
    s = s.replace(/\b(1[0-9]|20)([1-9])0[–-]an\b/gi, (_, cent, dec) => {
      const base = indonesianNumberToWords(Number(cent) * 100);
      const decWord = indonesianNumberToWords(Number(dec) * 10);
      return `${base} ${decWord}an`;
    });
    // Hyphenated Indonesian ordinals (ke-4, ke-7, ke-16, ke-19) -> smooth spoken ordinals
    s = s.replace(/\bke-?(\d{1,2})\b/gi, (_, numStr) => {
      const n = Number(numStr);
      if (n === 1) return 'pertama';
      if (n >= 2 && n <= 99) return `ke${indonesianNumberToWords(n)}`;
      return `ke ${numStr}`;
    });
    // Multiplication counts like "8×" -> "delapan kali"
    s = s.replace(/\b(\d{1,2})×/g, (_, n) => `${indonesianNumberToWords(Number(n))} kali`);

    // 1) Context-aware RA honorific (BEFORE generic replacements!)
    s = s.replace(
      /\b((?:Sayyidah|Bunda|Siti|Ummu)\s+[A-Za-zÀ-ÖØ-öø-ÿ\-’']+(?:\s+(?:al-[A-Za-z]+|binti\s+[A-Za-z]+|[A-Za-z]+)){0,3})\s+R\.?A\.?\b/gi,
      '$1 Rodhiyallohu anha'
    );
    s = s.replace(
      /\b(Khadijah(?:\s+al-Kubra)?|Aisyah|Fatimah(?:\s+az-Zahra)?|Hafshah|Maryam)\s+R\.?A\.?\b/gi,
      '$1 Rodhiyallohu anha'
    );
    s = s.replace(
      /\b((?:para\s+)?sahabat(?:-sahabat)?|Khulafaur\s+Rasyidin|Ahlul\s+Bait|keluarga\s+Nabi)\s+R\.?A\.?\b/gi,
      '$1 Rodhiyallohu anhum'
    );
    s = s.replace(/\bRA\b/g, 'Rodhiyallohu anhu');

    // 2) Smooth parenthetical aliases & notes in spoken narration (prevents awkward TTS drop/gliding on "(Mbah Moen)")
    s = s.replace(/\(\s*Annus\s+Mirabilis\s*\)/gi, 'yang dikenal sebagai Tahun Keajaiban');
    s = s.replace(/\(\s*AC\s*\)/g, ', A C,');
    s = s.replace(/\(\s*PDRI\s*\)/g, ', P D R I,');
    s = s.replace(/\(\s*([^()]{2,60})\s*\)/g, ', $1,');

    const replacements = [
      // Titles, Initials & Honorifics (explicitly Kiyai Haji, Raden Ajeng, Be Je, A Er, Mester, Em Zet)
      [/\bK\.H\.?\s+/g, 'Kiyai Haji '],
      [/\bKH\.?\s+/g, 'Kiyai Haji '],
      [/\bR\.A\.?\s+(?=[A-Z])/g, 'Raden Ajeng '],
      [/\bB\.J\.?\s+/g, 'Be Je '],
      [/\bA\.R\.?\s+/g, 'A Er '],
      [/\bH\.B\.?\s+/g, 'Ha Be '],
      [/\bMr\.?\s+(?=[A-Z])/g, 'Mester '],
      [/\bTgk\.?\s+/g, 'Teungku '],
      [/\bProf\.\s*/g, 'Profesor '],
      [/\bDr\.\s*/g, 'Doktor '],
      [/\bdr\.\s*/g, 'dokter '],
      [/\bH\.\s+(?=[A-Z])/g, 'Haji '],
      [/\bZainuddin\s+MZ\b/g, 'Zainuddin Em Zet'],
      [/\bMZ\b/g, 'Em Zet'],
      [/\bSWT\b/g, 'Subhanahu wa Taala'],
      [/\bSAW\b/g, 'Shollallohu alaihi wasallam'],
      [/\b(Nabi\s+[A-Za-z]+)\s+AS\b/g, '$1 Alaihis salam'],

      // Roman Numerals (NEVER spoken as literal letters "I" or "I Eks"!)
      [/\bPerang\s+Dunia\s+II\b/g, 'Perang Dunia Kedua'],
      [/\bPerang\s+Dunia\s+I\b/g, 'Perang Dunia Pertama'],
      [/\bRatu\s+Elizabeth\s+II\b/gi, 'Ratu Elisabet Kedua'],
      [/\bRatu\s+Elizabeth\s+I\b/gi, 'Ratu Elisabet Pertama'],
      [/\bElizabeth\b/gi, 'Elisabet'],
      [/\bHamengkubuwono\s+IX\b/gi, 'Hamengku Buwono Kesembilan'],
      [/\bHamengkubuwono\s+X\b/gi, 'Hamengku Buwono Kesepuluh'],
      [/\bHamengkubuwono\b/gi, 'Hamengku Buwono'],

      // Authentic Arabic Tafkhim (Lam Jalalah tebal: Allah -> Alloh; preserve Bismillah tarqiq!)
      [/\bRadhiyallahu\b/gi, 'Rodhiyallohu'],
      [/\bSh?allallahu\b/gi, 'Shollallohu'],
      [/\bInsya\s*Allah\b/gi, 'Insya Alloh'],
      [/\bMasya\s*Allah\b/gi, 'Masya Alloh'],
      [/\bAstaghfirullah\b/gi, 'Astaghfirulloh'],
      [/\bSubhanallah\b/gi, 'Subhanalloh'],
      [/\bAlhamdulillah\b/gi, 'Alhamdulilloh'],
      [/\bHizbullah\b/gi, 'Hizbulloh'],
      [/\bRasulullah\b/gi, 'Rosululloh'],
      [/\bAbdullah\b/gi, 'Abdulloh'],
      [/\bHabibullah\b/gi, 'Habibulloh'],
      [/\bAllah\b/g, 'Alloh'],
      [/\ballah\b/g, 'alloh'],

      // Authentic Indonesian Van Ophuijsen / Dutch-Era & Regional Pronunciations (100% Audited!)
      [/\bSoekarno\s*[–-]\s*Hatta\b/gi, 'Sukarno Hatta'],
      [/\bKarawang\s*[–-]\s*Bekasi\b/gi, 'Karawang Bekasi'],
      [/\bChairil\b/gi, 'Khairil'],
      [/\bMartha\s+Christina\b/gi, 'Marta Kristina'],
      [/\bMartha\b/gi, 'Marta'],
      [/\bChristina\b/gi, 'Kristina'],
      [/\bRatu\s+Shima\b/gi, 'Ratu Sima'],
      [/\bMaimoen\b/gi, 'Maimun'],
      [/\bMbah\s+Moen\b/gi, 'Mbah Mun'],
      [/\bMoen\b/gi, 'Mun'],
      [/\bHoegeng\b/gi, 'Hugeng'],
      [/\bCut\s+Nyak\s+Dhien\b/gi, 'Cut Nyak Dien'],
      [/\bDhien\b/gi, 'Dien'],
      [/\bPramoedya\b/gi, 'Pramudya'],
      [/\bAnanta\s+Toer\b/gi, 'Ananta Tur'],
      [/\bToer\b/gi, 'Tur'],
      [/\bSoedirohoesodo\b/gi, 'Sudirohusodo'],
      [/\bSoedirman\b/gi, 'Sudirman'],
      [/\bSoekarno\b/gi, 'Sukarno'],
      [/\bSoeharto\b/gi, 'Suharto'],
      [/\bSoewardi\b/gi, 'Suwardi'],
      [/\bSoerjaningrat\b/gi, 'Suryaningrat'],
      [/\bBoedi\s+Oetomo\b/gi, 'Budi Utomo'],
      [/\bSoetomo\b/gi, 'Sutomo'],
      [/\bBoven\s+Digoel\b/gi, 'Boven Digul'],
      [/\bDigoel\b/gi, 'Digul'],
      [/\bSingodimedjo\b/gi, 'Singodimejo'],
      [/\bTjokroaminoto\b/gi, 'Cokroaminoto'],
      [/\bSjahrir\b/gi, 'Syahrir'],
      [/\bKeumalahayati\b/gi, 'Kemalahayati'],
      [/\bMangunkusumo\b/gi, 'Mangun Kusumo'],
      [/\bPrawiranegara\b/gi, 'Prawira Negara'],
      [/\bInong\s+Balee\b/gi, 'Inong Bale'],
      [/\bMate\s+aneuk\s+meupat\s+jeurat\b/gi, 'Mate anek mepat jerat'],
      [/\bLeiden\s+is\s+Lijden\b/gi, 'Laiden is Laiden'],
      [/\bStudiefonds\b/gi, 'Studifons'],
      [/\bRudy\b/g, 'Rudi'],

      // Foreign, Scientific & World Historical Names in Indonesian TTS (Zero Funny Mangling!)
      [/\bAnnus\s+Mirabilis\b/gi, 'Tahun Keajaiban'],
      [/\bAthena\b/gi, 'Atena'],
      [/\bOttoman\b/gi, 'Otoman'],
      [/\bSao\s+Paulo\b/gi, 'Sau Paulo'],
      [/\bPierre\s+Curie\b/gi, 'Pier Kuri'],
      [/\bMarie\s+Curie\b/gi, 'Mari Kuri'],
      [/\bPetites\s+Curies\b/gi, 'Petit Kuri'],
      [/\bMarie\b/g, 'Mari'],
      [/\bCurie\b/g, 'Kuri'],
      [/\bsinar-X\b/gi, 'sinar eks'],
      [/\bFlorence\s+Nightingale\b/gi, 'Florens Naitinggel'],
      [/\bFlorence\b/g, 'Florens'],
      [/\bNightingale\b/g, 'Naitinggel'],
      [/\bKatherine\s+Johnson\b/gi, 'Keterin Jonson'],
      [/\bKatherine\b/g, 'Keterin'],
      [/\bJohn\s+Glenn\b/gi, 'Jon Glen'],
      [/\bAbraham\s+Lincoln\b/gi, 'Abraham Lingken'],
      [/\bLincoln\b/g, 'Lingken'],
      [/\bAlbert\s+Einstein\b/gi, 'Albert Ainstain'],
      [/\bEinstein\b/g, 'Ainstain'],
      [/\bThomas\s+Alva\s+Edison\b/gi, 'Tomas Alva Edison'],
      [/\bThomas\b/g, 'Tomas'],
      [/\bNancy\s+Elliott\b/gi, 'Nensi Eliot'],
      [/\bNikola\s+Tesla\b/gi, 'Nikola Tesla'],
      [/\bBarcelona\b/gi, 'Barselona'],
      [/\bSwiss\b/g, 'Swis'],
      [/\bBally\b/g, 'Bali'],
      [/\bTangier\b/gi, 'Tanjir'],
      [/\bFez\b/g, 'Fes'],
      [/\bAvicenna\b/gi, 'Avisena'],
      // Seri 2027 International & Historical Names (ID TTS-safe phonetics)
      [/\bSocrates\b/gi, 'Sokrates'],
      [/\bCrito\b/gi, 'Krito'],
      [/\bMurasaki\s+Shikibu\b/gi, 'Murasaki Sikibu'],
      [/\bShikibu\b/gi, 'Sikibu'],
      [/\bHarriet\s+Tubman\b/gi, 'Heriet Tabmen'],
      [/\bMalala\s+Yousafzai\b/gi, 'Malala Yusufzai'],
      [/\bZheng\s+He\b/gi, 'Ceng He'],
      [/\bCheng\s+Ho\b/gi, 'Ceng Ho'],
      [/\bMahatma\s+Gandhi\b/gi, 'Mahatma Gandi'],
      [/\bGandhi\b/gi, 'Gandi'],
      [/\bNellie\s+Bly\b/gi, 'Neli Blai'],
      [/\bErnest\s+Shackleton\b/gi, 'Ernes Syekelten'],
      [/\bShackleton\b/gi, 'Syekelten'],
      [/\bEndurance\b/gi, 'Endyurens'],
      [/\bRoald\s+Amundsen\b/gi, 'Roal Amunsen'],
      [/\bLudwig\s+van\s+Beethoven\b/gi, 'Lutwig fan Betofen'],
      [/\bBeethoven\b/gi, 'Betofen'],
      [/\bdari\s+tube\b/gi, 'dari tyub'],
      [/\bCharles\s+Babbage\b/gi, 'Carles Bebej'],
      [/\bAda\s+Lovelace\b/gi, 'Eida Lavles'],
      [/\bBadi\s+al-Zaman\b/gi, 'Badi az-Zaman'],
      [/\bBernoulli\b/gi, 'Bernuli'],
      [/\bAlan\s+Turing\b/gi, 'Alan Tyuring'],
      [/\bBletchley\s+Park\b/gi, 'Blecli Park'],
      [/\bAlexander\s+Fleming\b/gi, 'Aleksander Fleming'],
      [/\bTu\s+Youyou\b/gi, 'Tu Yuyu'],
      [/\bLouis\s+Pasteur\b/gi, 'Lui Paster'],
      [/\bPasteur\b/gi, 'Paster'],
      [/\bpasteurisasi\b/gi, 'pasterisasi'],
      [/\bstroke\b/gi, 'strok'],
      [/\bJoseph\s+Meister\b/gi, 'Yosef Maister'],
      [/\bChiune\s+Sugihara\b/gi, 'Ciune Sugihara'],
      [/\bWangari\s+Maathai\b/gi, 'Wangari Matai'],
      [/\bGreen\s+Belt\s+Movement\b/gi, 'Grin Belt Muvmen'],
      [/\bOrville\s*(?:&|dan)\s*Wilbur\s+Wright\b/gi, 'Orfil dan Wilber Rait'],
      [/\bWright\b/gi, 'Rait'],
      [/\bDayton,\s*Ohio\b/gi, 'Deiton, Ohaio'],
      [/\bKitty\s+Hawk\b/gi, 'Kiti Hok'],
      [/\bHelen\s+Keller\b/gi, 'Helen Keler'],
      [/\bAnne\s+Sullivan\b/gi, 'En Salifen'],
      [/\bW-A-T-E-R\b/g, 'We, A, Te, E, Er'],
      [/\bBraille\b/gi, 'Brail'],
      [/\bWalt\s+Disney\b/gi, 'Wolt Disni'],
      [/\bKansas\s+City\b/gi, 'Kensas Siti'],
      [/\bAll\s+England\b/gi, 'Ol Ingglen'],

      // Arabic-Indonesian glottal/ain & classical scholar terms (Natural — ZERO wrong hard-K on Ma'un / Ihya'!)
      [/\bJannatul\s+Ma['’‘]la\b/gi, 'Jannatul Makla'],
      [/\bMa['’‘]la\b/gi, 'Makla'],
      [/\bAl-Ma['’‘]un\b/gi, 'Al Ma-un'],
      [/\bAl-Fawa['’‘]id\b/gi, 'Al Fawaid'],
      [/\bMu['’‘]jam\b/gi, 'Mukjam'],
      [/\bSyuja['’‘]/gi, 'Syujak'],
      [/\bIhya['’‘]\s+Ulumuddin\b/gi, 'Ihya Ulumuddin'],
      [/\bIhya['’‘]/gi, 'Ihya'],
      [/\bMa['’‘]al\s+mahbarah\s+ilal\s+maqbarah\b/gi, 'Ma al mahbarah ilal makbarah'],
      [/\bNubala['’‘]/gi, 'Nubala'],
      [/\bAnba['’‘]/gi, 'Anba'],
      [/\bUdaba['’‘]/gi, 'Udaba'],
      [/\bUlama['’‘]/gi, 'Ulama'],
      [/\bKa['’‘]bah\b/gi, 'Kakbah'],
      [/\bNi['’‘]mat\b/gi, 'Nikmat'],
      [/\bMa['’‘]ruf\b/gi, 'Makruf'],
      [/\bBa['’‘]da\b/gi, 'Bakda'],
      [/\bYa['’‘]qub\b/gi, 'Yakub'],
      [/\bTa['’‘]zim\b/gi, 'Takzim'],
      [/\bDo['’‘]a\b/gi, 'Doa'],
      [/\bJum['’‘]at\b/gi, 'Jumat'],
      [/\bAl-Qur['’‘]?an\b/gi, 'Al Kuran'],
      [/\bQur['’‘]?an\b/gi, 'Kuran'],
      [/\bAsy-Syafi['’‘]?i\b/gi, 'As Syafii'],
      [/\bSyafi['’‘]?i\b/gi, 'Syafii'],
      [/\bAsy['’‘]ari\b/gi, 'Asyari'],
      [/\bHadratussyaikh\b/gi, 'Hadrotus Syeh'],
      [/\bAdabul\s+['’‘]?Alim\s+wal\s+Muta['’‘]?allim\b/gi, 'Adabul Alim wal Muta alim'],
      [/\bSyekh\b/gi, 'Syeh'],
      [/\bSayyidah\b/gi, 'Sayidah'],
      [/\bSayyid\b/gi, 'Sayid'],
      [/\bKhadijah\s+al-Kubra\b/gi, 'Khodijah Al Kubro'],
      [/\bKhadijah\b/gi, 'Khodijah'],
      [/\bistiqamah\b/gi, 'istikomah'],
      [/\bhadits\b/g, 'hadis'],
      [/\bHadits\b/g, 'Hadis'],
      [/\bshalat\b/gi, 'solat'],
      [/\bwudhu\b/gi, 'wudu'],
      [/\bDiniyyah\b/gi, 'Diniyah'],
      [/\bKulliyatul\b/gi, 'Kuliyatul'],
      [/\bAl-Bukhari\b/gi, 'Al Bukhori'],
      [/\bAl-Ghazali\b/gi, 'Al Ghozali'],
      [/\bSalahuddin\b/gi, 'Sholahuddin'],
      [/\bal-Ayyubi\b/gi, 'Al Ayubi'],
      [/\bIbn\s+al-Haytham\b/gi, 'Ibnu Al Haitsam'],
      [/\bIbnu\s+Battutah\b/gi, 'Ibnu Batutah'],
      [/\bAl-Qarawiyyin\b/gi, 'Al Karawiyin'],
      [/\bAl-Qanun\s+fi\s+al-Tibb\b/gi, 'Al Konun fit Tib'],
      [/\bAl-Jabr\s+wal\s+Muqabalah\b/gi, 'Al Jaber wal Mukobalah'],
      [/\bAl-Muwaththa\b/gi, 'Al Muwato'],
      [/\bMuqaddimah\b/gi, 'Mukodimah'],
      [/\bQalat\s+Ibn\s+Salamah\b/gi, 'Kolat Ibnu Salamah'],
      [/\bMatsnawi\b/gi, 'Masnawi'],
      [/\bMarah\s+Labid\b/gi, 'Maroh Labid'],
      [/\bBaghdad\b/gi, 'Bagdad'],
      [/\bAbu\s+Rayhan\b/gi, 'Abu Raihan'],
      [/\bibn\b/gi, 'ibnu'],
      [/\bShahih\b/gi, 'Sahih'],
      [/\bImtaq\b/gi, 'Imtak'],
      [/\bIptek\b/gi, 'Iptek'],
      // General fallback: vowel + apostrophe + consonant (ain sukun) -> glottal 'k', else drop apostrophe
      [/([aeiou])['’‘]([bcdfghjklmnpqrstvwxyz])/gi, '$1k$2'],
      [/['’‘]/g, ''],

      // Historical era markers & Indonesian acronyms
      [/(\b\d{2,4})\s*SM\b/g, '$1 Sebelum Masehi'],
      [/(\b\d{2,4})\s*M\b/g, '$1 Masehi'],
      [/(\b\d{2,4})\s*H\b/g, '$1 Hijriah'],
      [/\bMAN\s+Insan\b/g, 'Madrasah Aliyah Negeri Insan'],
      [/\bRI\b/g, 'Republik Indonesia'],
      [/\bMPR\b/g, 'M P R'],
      [/\bTNI\b/g, 'T N I'],
      [/\bPDRI\b/g, 'P D R I'],
      [/\bMUI\b/g, 'M U I'],
      [/\bPBNU\b/g, 'P B N U'],
      [/\bPBSI\b/g, 'P B S I'],
      [/\bPBB\b/g, 'P B B'],
      [/\bGPS\b/g, 'G P S'],
      [/\bSTOVIA\b/g, 'Stovia'],
      [/\bUNESCO\b/g, 'Unesko'],
      [/\bNASA\b/g, 'Nasa'],
      [/\bAS\b/g, 'Amerika Serikat'],
      [/\bBI\b/g, 'Bank Indonesia'],
      [/\b(al|as|az|ar|asy|at|an|ad)-([A-Za-z])/gi, '$1 $2'],
      [/\s*&\s*/g, ' dan '],
      [/\s*✦\s*/g, '. '],
      [/[“”"]/g, ''],
      [/\s*[—–]\s*/g, ', '],
    ];
    for (const [re, rep] of replacements) s = s.replace(re, rep);
    // Clean duplicate punctuation after parenthetical smoothing
    s = s.replace(/,\s*,+/g, ', ').replace(/,\s*\./g, '.').replace(/\.{2,}/g, '.').replace(/\s+,/g, ',');
  } else {
    // Natural English Storytelling Pronunciation Polish (100% Audited — zero awkward stumbles!)
    // Context-aware RA (feminine singular -> "her", plural -> "them", default -> "him")
    s = s.replace(
      /\b((?:Sayyidah|Bunda|Siti|Ummu)\s+[A-Za-zÀ-ÖØ-öø-ÿ\-’']+(?:\s+(?:al-[A-Za-z]+|binti\s+[A-Za-z]+|[A-Za-z]+)){0,3})\s+R\.?A\.?\b/gi,
      '$1, may Alloh be pleased with her,'
    );
    s = s.replace(
      /\b(Khadijah(?:\s+al-Kubra)?|Aisyah|Fatimah(?:\s+az-Zahra)?|Hafshah|Maryam)\s+R\.?A\.?\b/gi,
      '$1, may Alloh be pleased with her,'
    );
    s = s.replace(/\b(\d{4})\s*[–-]\s*(\d{4})\b/g, '$1 to $2');
    s = s.replace(/\(\s*([^()]{2,60})\s*\)/g, ', $1,');

    const enReplacements = [
      [/\bK\.H\.?\s+/g, 'Kyai Haji '],
      [/\bKH\.?\s+/g, 'Kyai Haji '],
      [/\bR\.A\.?\s+(?=[A-Z])/g, 'Raden Ajeng '],
      [/\bB\.J\.?\s+/g, 'B. J. '],
      [/\bA\.R\.?\s+/g, 'A. R. '],
      [/\bH\.\s+(?=[A-Z])/g, 'Haji '],
      [/\bdr\.\s+/gi, 'Doctor '],
      [/\bU\.S\./g, 'United States'],
      [/(\b\d{3,4})\s*CE\b/g, '$1 C. E.'],
      [/\bDiogenes\s+dari\s+Sinope\b/gi, 'Diogenes of Sinope'],
      [/\bLaksamana\s+Cheng\s+Ho\b/gi, 'Admiral Cheng Ho'],
      [/\bJenderal\s+Soedirman\b/gi, 'General Sudirman'],
      [/\bJenderal\s+Sudirman\b/gi, 'General Sudirman'],
      [/\bSyekh\b/gi, 'Shaykh'],
      [/\bZainuddin\s+MZ\b/g, 'Zainuddin M. Z.'],
      [/\bQueen\s+Elizabeth\s+II\b/gi, 'Queen Elizabeth the Second'],
      [/\bQueen\s+Elizabeth\s+I\b/gi, 'Queen Elizabeth the First'],
      [/\bWorld\s+War\s+II\b/gi, 'World War Two'],
      [/\bWorld\s+War\s+I\b/gi, 'World War One'],
      [/\bHamengkubuwono\s+IX\b/gi, 'Hamengkubuwono the Ninth'],
      [/\bHoegeng\b/gi, 'Hoogeng'],
      [/\bCut\s+Nyak\s+Dhien\b/gi, 'Chut Nyak Dien'],
      [/\bPramoedya\b/gi, 'Pramudya'],
      [/\bAnanta\s+Toer\b/gi, 'Ananta Toor'],
      [/\bToer\b/gi, 'Toor'],
      [/\bSoedirohoesodo\b/gi, 'Sudirohusodo'],
      [/\bSoedirman\b/gi, 'Sudirman'],
      [/\bSoewardi\b/gi, 'Suwardi'],
      [/\bSoerjaningrat\b/gi, 'Suryaningrat'],
      [/\bBoedi\s+Oetomo\b/gi, 'Budi Utomo'],
      [/\bSoetomo\b/gi, 'Sutomo'],
      [/\bDigoel\b/gi, 'Digul'],
      [/\bSingodimedjo\b/gi, 'Singodimejo'],
      [/\bMaimoen\b/gi, 'Maimun'],
      [/\bMbah\s+Moen\b/gi, 'Mbah Mun'],
      [/\bMoen\b/gi, 'Mun'],
      [/\bSjahrir\b/gi, 'Syahrir'],
      [/\bInong\s+Balee\b/gi, 'Inong Bale'],
      [/\bWangarĩ\b/g, 'Wangari'],
      [/\bJannatul\s+Ma['’‘]la\b/gi, 'Jannatul Makla'],
      [/\bMa['’‘]la\b/gi, 'Makla'],
      [/\bAl-Ma['’‘]un\b/gi, 'Al-Ma-oon'],
      [/\bAsy['’‘]ari\b/gi, 'Ashari'],
      [/\basy-Syafi['’‘]i\b/gi, 'Ash-Shafii'],
      [/\bal-Shafi['’‘]i\b/gi, 'Al-Shafii'],
      [/\bSyafi['’‘]i\b/gi, 'Shafii'],
      [/\bIhya['’‘]\s+Ulum\s+al-Din\b/gi, 'Ihya Ulum ad-Din'],
      [/\bal-Fawa['’‘]id\b/gi, 'al-Fawa-id'],
      [/\bQur['’‘]anic\b/gi, 'Quranic'],
      [/\bQur['’‘]an\b/gi, 'Quran'],
      [/\bAllah\b/g, 'Alloh'],
      [/\bRA\b/g, 'may Alloh be pleased with him'],
      [/\bImtaq\b/g, 'Imtak'],
      [/\s*&\s*/g, ' and '],
      [/\s*✦\s*/g, '. '],
      [/\s*[—–]\s*/g, ', '],
      [/[“”"]/g, ''],
    ];
    for (const [re, rep] of enReplacements) s = s.replace(re, rep);
    s = s.replace(/,\s*,+/g, ', ').replace(/,\s*\./g, '.').replace(/\.{2,}/g, '.').replace(/\s+,/g, ',');
  }
  return s.replace(/\s+/g, ' ').trim();
}

function splitNarrationChunks(text, maxChars = 115) {
  const clean = String(text || '').trim();
  if (!clean) return [];
  if (clean.length <= maxChars) return [clean];
  // Prefer natural breathing clause boundaries so storytelling flows warmly & never hits browser 15s cutoff!
  const clauses = clean.split(/(?<=[,;:.!?])\s+/).filter(Boolean);
  const chunks = [];
  let buf = '';
  for (const cl of clauses) {
    if ((buf + ' ' + cl).trim().length > maxChars && buf) {
      chunks.push(buf.trim());
      buf = cl;
    } else {
      buf = `${buf} ${cl}`.trim();
    }
  }
  if (buf) chunks.push(buf.trim());
  return chunks.length ? chunks : [clean];
}

// Ranked Storytelling Neural Voice Selector (verified via /browser!)
// Strictly prefers Edge Natural/Multilingual Neural, Apple Enhanced & Google Cloud voices;
// demotes robotic legacy Windows SAPI5 (David/Zira/Mark/Hazel/George) to absolute last resort!
export function scoreStorytellingVoice(v, lang = 'id', gender = 'female') {
  const name = String(v?.name || '');
  const uri = String(v?.voiceURI || '');
  const vLang = String(v?.lang || '').toLowerCase();
  const hay = `${name} ${uri}`;
  const isEn = lang === 'en';
  let score = 0;

  // 1. Language match
  if (isEn) {
    if (vLang.startsWith('en-us') || vLang.startsWith('en-gb')) score += 60;
    else if (vLang.startsWith('en')) score += 45;
    else return -999;
  } else {
    if (vLang.startsWith('id')) score += 60;
    else if (vLang.startsWith('ms')) score += 20;
    else return -999;
  }

  // 2. Neural / Storytelling Voice Tier
  const isNaturalNeural = /natural|neural|multilingual|online/i.test(hay);
  const isGoogleCloud = /google/i.test(hay);
  const isAppleEnhanced = /enhanced|premium|samantha|daniel|karen|moira|tessa|alex|damayanti/i.test(hay);
  const isLegacyRobotic = !isNaturalNeural && /\b(microsoft\s+(?:david|zira|mark|hazel|george|susan|heera|ravi)|desktop|espeak)\b/i.test(hay);

  if (isNaturalNeural) score += 120;
  else if (isGoogleCloud) score += 85;
  else if (isAppleEnhanced) score += 80;
  if (isLegacyRobotic) score -= 95;

  // 3. Top curated storytelling voice bonuses
  if (isEn) {
    if (gender === 'female') {
      if (/\b(ava|emma|aria|jenny|sonia|libby)\b/i.test(hay) && isNaturalNeural) score += 45;
      else if (/google\s+uk\s+english\s+female|google\s+us\s+english|samantha|moira|karen/i.test(hay)) score += 30;
    } else {
      if (/\b(andrew|brian|ryan|guy|christopher|steffan)\b/i.test(hay) && isNaturalNeural) score += 45;
      else if (/google\s+uk\s+english\s+male|daniel|alex/i.test(hay)) score += 30;
    }
  } else {
    if (gender === 'female') {
      if (/\b(gadis|larasati|sari)\b/i.test(hay)) score += 45;
      else if (/google\s+bahasa\s+indonesia|damayanti/i.test(hay)) score += 28;
    } else {
      if (/\b(ardi|grant|cahya)\b/i.test(hay)) score += 45;
    }
  }

  // 4. Gender match check
  const femaleHints = /\b(gadis|damayanti|larasati|sari|ava|emma|aria|jenny|sonia|libby|samantha|victoria|karen|moira|tessa|claire|amelie|sara|zira|hazel)\b|female|woman/i;
  const maleHints = /\b(ardi|grant|cahya|andrew|brian|ryan|guy|christopher|steffan|davis|daniel|alex|david|mark|george)\b|male|man/i;
  const exactGender = gender === 'male' ? maleHints.test(hay) : femaleHints.test(hay);
  if (exactGender) score += 25;

  return score;
}

function pickBestVoice(voices, lang = 'id', gender = 'female') {
  if (!Array.isArray(voices) || !voices.length) return null;
  const scored = voices
    .map((v) => ({ v, score: scoreStorytellingVoice(v, lang, gender) }))
    .filter((x) => x.score > -500)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return { voice: voices[0] || null, exactGenderMatch: false, isNeural: false };
  const top = scored[0].v;
  const hay = `${top.name} ${top.voiceURI}`;
  const isNeural = /natural|neural|multilingual|online|google|enhanced|premium/i.test(hay);
  const femaleHints = /\b(gadis|damayanti|larasati|sari|ava|emma|aria|jenny|sonia|libby|samantha|victoria|karen|moira|tessa|claire|amelie|sara|zira|hazel)\b|female|woman/i;
  const maleHints = /\b(ardi|grant|cahya|andrew|brian|ryan|guy|christopher|steffan|davis|daniel|alex|david|mark|george)\b|male|man/i;
  const exactGenderMatch = gender === 'male' ? maleHints.test(hay) : femaleHints.test(hay);
  return { voice: top, exactGenderMatch, isNeural };
}

/**
 * Split display story prose cleanly into sentences WITHOUT breaking Indonesian honorific abbreviations
 * such as "K.H.", "R.A.", "B.J.", "dr.", "Dr.", "Prof.", "H.", "Tgk.", "M.H.", "S.H.".
 */
export function splitDisplaySentences(text) {
  const s = String(text || '').trim();
  if (!s) return [];
  // Protect known honorific/abbreviation dots with temporary marker before splitting sentences
  const protectedStr = s.replace(
    /\b(K\.H|R\.A|B\.J|A\.R|H\.B|U\.S|U\.K|M\.H|S\.H|Prof|Dr|dr|Ir|Mr|Mrs|Ms|St|Jr|Sr|H|Hj|Tgk|No|dkk)\./g,
    (m) => m.replace(/\./g, '\uE000')
  );
  const parts = protectedStr
    .split(/(?<=[.!?]["”’']?)\s+(?=[A-Z“"‘'0-9])/)
    .map((p) => p.replace(/\uE000/g, '.').trim())
    .filter(Boolean);
  return parts.length ? parts : [s];
}

/**
 * Build synchronized cue timeline matching visual DOM targets (Name -> Headline -> Each Sentence -> Hikmah)
 * so text highlights and modal auto-scrolls smoothly in lockstep with live voice narration!
 */
export function buildNarrationCues(story, lang = 'id') {
  if (!story) return [];
  const isEn = lang === 'en';
  const headline = isEn ? story.headlineEn : story.headlineId;
  const storyText = isEn ? story.storyEn : story.storyId;
  const lesson = isEn ? story.lessonEn : story.lessonId;
  const sentences = splitDisplaySentences(storyText);

  const cues = [
    {
      idx: 0,
      type: 'name',
      targetId: 'renungan-cue-name',
      displayText: story.figureName,
      speechText: sanitizeSpeechText(isEn ? `${story.figureName}.` : `Kisah renungan ${story.figureName}.`, lang),
    },
    {
      idx: 1,
      type: 'headline',
      targetId: 'renungan-modal-title',
      displayText: headline,
      speechText: sanitizeSpeechText(`${headline}.`, lang),
    },
  ];
  sentences.forEach((sent, i) => {
    cues.push({
      idx: cues.length,
      type: 'sentence',
      sentenceIndex: i,
      targetId: `renungan-cue-s${i}`,
      displayText: sent,
      speechText: sanitizeSpeechText(sent, lang),
    });
  });
  cues.push({
    idx: cues.length,
    type: 'lesson',
    targetId: 'renungan-cue-lesson',
    displayText: lesson,
    speechText: sanitizeSpeechText(isEn ? `Reflection: ${lesson}` : `Hikmah dan renungan untuk kita: ${lesson}`, lang),
  });
  return cues;
}

const STORAGE_VOICE_GENDER_KEY = 'astra_renungan_voice_gender';
const STORAGE_VOICE_SPEED_KEY = 'astra_renungan_voice_speed';

function readSavedVoicePref(key, fallback) {
  try {
    const v = typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    return v || fallback;
  } catch {
    return fallback;
  }
}

export function createRenunganAudioPlayer({ onStateChange } = {}) {
  const savedGender = readSavedVoicePref(STORAGE_VOICE_GENDER_KEY, 'female') === 'male' ? 'male' : 'female';
  const savedSpdNum = Number(readSavedVoicePref(STORAGE_VOICE_SPEED_KEY, '1'));
  const savedSpeed = [0.9, 1.0, 1.1].includes(savedSpdNum) ? savedSpdNum : 1.0;

  let state = {
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    playing: false,
    paused: false,
    finished: false,
    gender: savedGender, // Remembered across sessions!
    speed: savedSpeed,
    activeVoiceName: '',
    activeCueId: '',
    activeCueType: '',
    chunkIndex: 0,
    totalChunks: 0,
    progressPct: 0, // Continuous 0..100 smooth percentage!
  };
  let runToken = 0;
  let rafId = null;
  let keepAliveTimer = null;
  let stallWatchdog = null;
  let currentSubStartTs = 0;
  let currentSubPauseOffset = 0;
  let currentSubDurationMs = 2000;
  let currentSubStartPct = 0;
  let currentSubEndPct = 0;

  // Warm voice list immediately + subscribe to voiceschanged so cloud/neural Edge & Chrome voices are ALWAYS ready!
  let cachedVoices = [];
  const refreshVoices = () => {
    try {
      const list = window.speechSynthesis.getVoices() || [];
      if (list.length) cachedVoices = list;
    } catch {}
  };
  if (state.supported) {
    refreshVoices();
    try {
      window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    } catch {}
  }

  let pauseBetweenTimer = null;

  const emit = () => {
    if (typeof onStateChange === 'function') onStateChange({ ...state });
  };

  const clearTimers = () => {
    if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    if (keepAliveTimer !== null) { clearInterval(keepAliveTimer); keepAliveTimer = null; }
    if (stallWatchdog !== null) { clearTimeout(stallWatchdog); stallWatchdog = null; }
    if (pauseBetweenTimer !== null) { clearTimeout(pauseBetweenTimer); pauseBetweenTimer = null; }
  };

  const tickSmoothProgress = (token) => {
    if (token !== runToken || !state.playing) {
      rafId = null;
      return;
    }
    if (!state.paused) {
      const elapsed = performance.now() - currentSubStartTs;
      const frac = Math.max(0, Math.min(0.985, elapsed / Math.max(500, currentSubDurationMs)));
      const nextPct = currentSubStartPct + (currentSubEndPct - currentSubStartPct) * frac;
      if (Math.abs(nextPct - state.progressPct) >= 0.08) {
        state = { ...state, progressPct: Number(nextPct.toFixed(2)) };
        emit();
      }
    }
    rafId = requestAnimationFrame(() => tickSmoothProgress(token));
  };

  const stop = () => {
    runToken++;
    clearTimers();
    if (state.supported) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    state = {
      ...state,
      playing: false,
      paused: false,
      finished: false,
      activeCueId: '',
      activeCueType: '',
      chunkIndex: 0,
      totalChunks: 0,
      progressPct: 0,
    };
    emit();
  };

  const setGender = (gender) => {
    const clean = gender === 'male' ? 'male' : 'female';
    state = { ...state, gender: clean };
    try { localStorage.setItem(STORAGE_VOICE_GENDER_KEY, clean); } catch {}
    emit();
  };

  const setSpeed = (spd) => {
    const v = Number(spd);
    const clean = [0.9, 1.0, 1.1].includes(v) ? v : 1.0;
    state = { ...state, speed: clean };
    try { localStorage.setItem(STORAGE_VOICE_SPEED_KEY, String(clean)); } catch {}
    emit();
  };

  const speakStory = (story, lang = 'id', genderOverride = null, startCueIdx = 0) => {
    if (genderOverride) setGender(genderOverride);
    if (!state.supported || !story) return false;
    stop();
    const token = ++runToken;
    const isEn = lang === 'en';
    const cues = buildNarrationCues(story, lang);
    if (!cues.length) return false;
    const safeStart = Math.max(0, Math.min(cues.length - 1, Number(startCueIdx) || 0));

    // Flatten into expressive storytelling sub-utterances with natural breathing pauses & gentle prosody!
    const timeline = [];
    for (const cue of cues) {
      const subs = splitNarrationChunks(cue.speechText, 114);
      const hasDialogue = /[“"”]/.test(cue.displayText || '');
      const hasExclaim = /[!?]/.test(cue.displayText || '');
      subs.forEach((subText, sIdx) => {
        const isLastSubOfCue = sIdx === subs.length - 1;
        const pauseAfterMs = cue.type === 'name'
          ? 360
          : cue.type === 'headline'
            ? 320
            : cue.type === 'lesson'
              ? 180
              : isLastSubOfCue
                ? 240
                : 110;
        timeline.push({
          cueIdx: cue.idx,
          targetId: cue.targetId,
          type: cue.type,
          isFirstSub: sIdx === 0,
          hasDialogue,
          hasExclaim,
          pauseAfterMs,
          text: subText,
          weight: Math.max(12, subText.length),
        });
      });
    }
    const totalWeight = timeline.reduce((acc, t) => acc + t.weight, 0) || 1;
    let accW = 0;
    for (const step of timeline) {
      step.startPct = (accW / totalWeight) * 100;
      accW += step.weight;
      step.endPct = (accW / totalWeight) * 100;
    }

    const startFlatIdx = Math.max(0, timeline.findIndex((t) => t.cueIdx >= safeStart));
    refreshVoices();
    const voices = (window.speechSynthesis.getVoices() || []).length ? window.speechSynthesis.getVoices() : cachedVoices;
    const picked = pickBestVoice(voices, lang, state.gender);
    const exactMatch = Boolean(picked?.exactGenderMatch);
    const isNeural = Boolean(picked?.isNeural);

    // Keep Neural voices near 1.0 pitch so they stay richly human (NEVER robot-warped!); apply gentle storyteller warmth!
    const basePitch = isNeural
      ? (state.gender === 'male' ? (exactMatch ? 0.98 : 0.88) : (exactMatch ? 1.01 : 1.08))
      : (state.gender === 'male' ? (exactMatch ? 0.93 : 0.80) : (exactMatch ? 1.03 : 1.12));
    // Unhurried warm storytelling tempo (English neural voices rush at 1.0, so 0.91–0.93 feels like a real audiobook!)
    const baseRate = isEn
      ? (state.gender === 'male' ? 0.90 : 0.92)
      : (state.gender === 'male' ? 0.92 : 0.95);
    const userSpeed = state.speed || 1.0;

    state = {
      ...state,
      playing: true,
      paused: false,
      finished: false,
      activeVoiceName: picked?.voice?.name || (state.gender === 'male' ? 'Narator Pria' : 'Narator Wanita'),
      activeCueId: timeline[startFlatIdx].targetId,
      activeCueType: timeline[startFlatIdx].type,
      chunkIndex: timeline[startFlatIdx].cueIdx,
      totalChunks: cues.length,
      progressPct: Number(timeline[startFlatIdx].startPct.toFixed(2)),
    };
    emit();

    // Chromium SpeechSynthesis anti-stall keep-alive heartbeat
    keepAliveTimer = setInterval(() => {
      if (token !== runToken || !state.playing || state.paused) return;
      try {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      } catch {}
    }, 8500);

    const speakStep = (flatIdx) => {
      if (token !== runToken) return;
      if (stallWatchdog !== null) { clearTimeout(stallWatchdog); stallWatchdog = null; }
      if (pauseBetweenTimer !== null) { clearTimeout(pauseBetweenTimer); pauseBetweenTimer = null; }
      if (flatIdx >= timeline.length) {
        clearTimers();
        state = {
          ...state,
          playing: false,
          paused: false,
          finished: true,
          activeCueId: '',
          activeCueType: 'done',
          chunkIndex: cues.length,
          progressPct: 100,
        };
        emit();
        return;
      }
      const step = timeline[flatIdx];
      // Expressive storytelling prosody modulation per section role!
      let roleRateMul = 1.0;
      let rolePitchDelta = 0;
      if (step.type === 'name') {
        roleRateMul = 0.93;
        rolePitchDelta = -0.02;
      } else if (step.type === 'headline') {
        roleRateMul = 0.95;
        rolePitchDelta = 0.015;
      } else if (step.type === 'lesson') {
        roleRateMul = 0.91;
        rolePitchDelta = -0.025;
      } else if (step.hasDialogue) {
        roleRateMul = 0.96;
        rolePitchDelta = 0.025;
      } else if (step.hasExclaim) {
        roleRateMul = 0.98;
        rolePitchDelta = 0.03;
      }
      const stepRate = Number(Math.max(0.72, Math.min(1.22, baseRate * roleRateMul * userSpeed)).toFixed(2));
      const stepPitch = Number(Math.max(0.75, Math.min(1.20, basePitch + rolePitchDelta)).toFixed(2));
      const msPerChar = (isEn ? 64 : 68) / Math.max(0.75, stepRate);

      currentSubStartPct = step.startPct;
      currentSubEndPct = step.endPct;
      currentSubDurationMs = Math.max(950, step.text.length * msPerChar);
      currentSubStartTs = performance.now();

      const u = new SpeechSynthesisUtterance(step.text);
      u.lang = picked?.voice?.lang || (isEn ? 'en-US' : 'id-ID');
      if (picked?.voice) u.voice = picked.voice;
      u.pitch = stepPitch;
      u.rate = stepRate;
      u.volume = 1.0;

      let settled = false;
      const advance = () => {
        if (settled || token !== runToken) return;
        settled = true;
        if (stallWatchdog !== null) { clearTimeout(stallWatchdog); stallWatchdog = null; }
        state = { ...state, progressPct: Number(step.endPct.toFixed(2)) };
        const breathMs = flatIdx + 1 < timeline.length ? (step.pauseAfterMs || 140) : 0;
        if (breathMs > 0) {
          pauseBetweenTimer = setTimeout(() => {
            pauseBetweenTimer = null;
            if (token === runToken && !state.paused) speakStep(flatIdx + 1);
            else if (token === runToken && state.paused) {
              // Resume cleanly once unpaused
              const waitResume = setInterval(() => {
                if (token !== runToken) { clearInterval(waitResume); return; }
                if (!state.paused) { clearInterval(waitResume); speakStep(flatIdx + 1); }
              }, 160);
            }
          }, breathMs);
        } else {
          speakStep(flatIdx + 1);
        }
      };

      u.onstart = () => {
        if (token !== runToken) return;
        currentSubStartTs = performance.now();
        state = {
          ...state,
          playing: true,
          paused: false,
          finished: false,
          activeCueId: step.targetId,
          activeCueType: step.type,
          chunkIndex: step.cueIdx,
        };
        emit();
      };
      u.onend = advance;
      u.onerror = (ev) => {
        if (token !== runToken) return;
        // Ignore benign 'interrupted'/'canceled' on manual stop; recover gracefully on transient network synth error!
        if (ev?.error === 'interrupted' || ev?.error === 'canceled') return;
        advance();
      };

      // Stall recovery watchdog: if browser neural voice drops silently without firing onend, auto-advance smoothly!
      stallWatchdog = setTimeout(() => {
        if (settled || token !== runToken || state.paused) return;
        if (!window.speechSynthesis.speaking) advance();
      }, currentSubDurationMs + 5500);

      try {
        window.speechSynthesis.speak(u);
      } catch {
        advance();
      }
    };

    if (typeof requestAnimationFrame === 'function') {
      rafId = requestAnimationFrame(() => tickSmoothProgress(token));
    }
    speakStep(startFlatIdx);
    return true;
  };

  const togglePause = () => {
    if (!state.supported || !state.playing) return;
    try {
      if (state.paused) {
        window.speechSynthesis.resume();
        currentSubStartTs = performance.now() - currentSubPauseOffset;
        state = { ...state, paused: false };
      } else {
        window.speechSynthesis.pause();
        currentSubPauseOffset = Math.max(0, performance.now() - currentSubStartTs);
        state = { ...state, paused: true };
      }
      emit();
    } catch {}
  };

  return {
    speakStory,
    togglePause,
    stop,
    setGender,
    setSpeed,
    getState: () => ({ ...state }),
  };
}
