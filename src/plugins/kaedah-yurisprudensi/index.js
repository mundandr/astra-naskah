// ISOLATED PLUGIN: Kaedah & Yurisprudensi Naskah (Analogi Imam Syafi'i vs Mazhab Syafi'iyah)
// Imports ZERO other plugins! Operates strictly as a pure scholarly jurisprudence & quality auditor
// receiving already-computed isolated data objects from the orchestrator.
// Core doctrine:
//   - Matan / Qaul Asli (100% Verbatim): Never overwritten or altered.
//   - Tashih Matba'i (98–99%): Mathematically provable printing typos corrected transparently.
//   - Takhrij / Yurisprudensi (85–99%): Disciplined extension filling kekosongan hukum strictly via
//     internal principles (qawa'id) of the SAME kitab — zero guessing, zero cross-kitab mixing!
//   - Tawaqquf (0% — Jujur Berhenti): Genuine gaps with no internal proof are NEVER fabricated.

export const PLUGIN_META = Object.freeze({
  id: 'kaedah-yurisprudensi',
  name: 'Plugin Kaedah & Yurisprudensi 3 Kitab',
  doctrine: 'Analogi Ushul: Matan Asli (Syafi\'i) tetap dijaga utuh; Takhrij & Yurisprudensi (Syafi\'iyah) mengisi kekosongan kaidah secara terukur (85%–99%) tanpa keluar dari prinsip kitab.',
});

/**
 * Authentic Metadata & Original Extracted Covers for the 3 Primary Manuscripts
 * Used in the dedicated "3 Kitab & Adab" public tab!
 */
export const THREE_KITABS_PROFILE = Object.freeze([
  {
    id: 'bintang-dua-belas',
    shortCode: 'Kitab A',
    title: 'Bintang Dua Belas',
    subtitle: 'Terjemahan daripada Abi Ma\'syar al-Falaki oleh Abu Abdul Qadir',
    edition: 'Persama Press, Pulau Pinang — 1376 H / 1957 M (104 hlm, Aksara Jawi)',
    coverFile: './assets/covers/cover-bintang-dua-belas.jpg',
    accent: '#38bdf8',
    authorBio:
      'Merujuk pada tradisi falak klasik Abu Ma\'syar al-Balkhi (787–886 M), ahli astronomi-matematika era Keemasan Baghdad yang karyanya sangat berpengaruh di dunia Islam hingga Eropa (dikenal sebagai Albumasar). Edisi Jawi ini diterjemahkan ke bahasa Melayu oleh Abu Abdul Qadir dan diterbitkan Haji Muhammad Ali bin Haji Muhammad Rawa di Pulau Pinang pada 1957.',
    methodSummary:
      'Memakai 5 kaidah konversi huruf Jawi khas hlm. 3 (ڠ→ن, ݢ→ق, چ→ش, ڽ→ي, ء→ا), memerintahkan pemakaian Nama Masyhur + Nama Ibu dengan membuang gelar, menghitung 12 Buruj (mod 12), 36 Wajah Dekan, 12 Rumah Kehidupan, keserasian 4 unsur, Sa\'ah 24 jam, dan Ghalib-Maghlub (mod 9 tanpa Alif kedua).',
    wiseUsage:
      'Gunakan sebagai cermin kepribadian historis dan latihan matematika huruf Jawi. Jangan pernah meyakini planet atau rasi punya kuasa memberi manfaat atau mudarat di luar kehendak Allah.',
  },
  {
    id: 'tajul-muluk',
    shortCode: 'Kitab B',
    title: 'Tajul Muluk al-Murassa\'',
    subtitle: 'Bi ad-Durar wa al-Jawahir al-Manzumat (Mahkota Para Raja)',
    edition: 'Percetakan Almuarif Sdn. Bhd., Pulau Pinang (149 hlm — mencakup pembuka Sirāj al-Ẓalām karya Tgk. Chik Kuta Karang Aceh 1266 H / 1849 M)',
    coverFile: './assets/covers/cover-tajul-muluk.jpg',
    accent: '#34d399',
    authorBio:
      'Ensiklopedia Melayu-Islam klasik paling berpengaruh dari tradisi intelektual Aceh dan Semenanjung Melayu. Pada hlm. 4–5 cetakan asli tercatat jelas bahwa penghimpunnya (Haji Ismail Aceh) memuatkan di bagian awal kitab "Sirāj Nūr al-Ẓalām" karya ulama besar Aceh Syaikh ‘Abbās al-Āsyī (Teungku Chik Kuta Karang, selesai 9 Rajab 1266 H / 1849 M). Di Astra Naskah, matan murni dipisahkan ketat dari hasyiyah al-Raniri dan lampiran Hidayat al-Mukhtar.',
    methodSummary:
      'Memakai Nama Lengkap dalam 28 huruf Arab Mashriqi murni (tanpa huruf Jawi tambahan), Hisab Hijriah 30 tahun & Daur 8 tahun (Dairah Hawalah), 30 hari lunar, Ketika Lima, Lauh al-Hayat/Mamat (tabel Syams al-Ma\'arif), 3 sistem Ghalib-Maghlub terpisah, Matriks Jodoh 45 pasangan, dan Jadwal 6 Sa\'ah.',
    wiseUsage:
      'Pahami sebagai catatan kearifan tata waktu dan etika kehati-hatian (ikhtiar) masyarakat Melayu klasik. Segala hari adalah ciptaan Tuhan dan menjadi baik apabila diisi niat serta amal yang benar.',
  },
  {
    id: 'betaljemur-adammakna',
    shortCode: 'Kitab C',
    title: 'Primbon Betaljemur Adammakna',
    subtitle: 'Dipetik dari Kitab Adammakna karya Kangjeng Pangeran Harya Cakraningrat',
    edition: 'Penerbit Soemodidjojo Mahadewa, Ngayogyakarta Hadiningrat (261 hlm, No. 1–337)',
    coverFile: './assets/covers/cover-betaljemur.jpg',
    accent: '#fbbf24',
    authorBio:
      'Disusun dari naskah istana Keraton Ngayogyakarta Hadiningrat karya Kangjeng Pangeran Harya (KPH) Cakraningrat dan dihimpun ulang oleh R. Soemodidjojo. Kitab ini merupakan puncak kodifikasi ilmu titen (pengamatan berulang lintas generasi) Jawa yang mencakup 337 pasal kehidupan—mulai dari kalender Weton-Wuku, watak, pernikahan, tata hari akad, hingga arsitektur rumah.',
    methodSummary:
      'Menjaga 4 tabel Neptu Hari/Pasaran berbeda (Standar No. 2, Rakam No. 104/151, Rumah No. 176, Sabda Nabi No. 298) dan 4 tabel Aksara Jawa Nglegena berbeda (No. 18, 19, 20/65, 114), batas hari Jawa pukul 16.00 (Asar), 11 rumus nikah, 5 Saat Ijab (No. 35), Pal Srigati 108 tahun, 30 Wuku, dan Ilmu Nujum 21×21.',
    wiseUsage:
      'Ilmu titen Jawa sejatinya adalah seni mawas diri, menjaga harmoni keluarga, dan menghormati sesama—bukan takhayul. Bila hitungan kurang serasi, jadikan pengingat untuk lebih sabar dan bijak berkomunikasi, bukan alasan memutus silaturahmi.',
  },
]);

/**
 * Dignified, Scholarly Ethics & Anti-Syirik Charter
 */
export const ANTI_SYIRIK_PILLARS = Object.freeze([
  {
    num: '01',
    title: 'Tauhid di Atas Segalanya',
    body: 'Angka, huruf, bintang, dan hari tidak memiliki daya cipta, tidak mendatangkan rezeki, dan tidak menolak mudarat. Segala ketetapan mutlak berada dalam kuasa Allah Yang Maha Esa.',
  },
  {
    num: '02',
    title: 'Bedakan Hisab Budaya dengan Ramalan Gaib',
    body: 'Sebagaimana ilmu fisika atau meteorologi membaca pola alam tanpa mengklaim kuasa Tuhan, studi 3 kitab ini membedah pola matematis dan sejarah pemikiran Nusantara secara rasional dan terukur.',
  },
  {
    num: '03',
    title: 'Ambil Hikmah untuk Mawas Diri (Muhasabah)',
    body: 'Catatan baik jadikan penyemangat berbuat kebajikan; catatan peringatan jadikan bahan evaluasi akhlak dan kehati-hatian—bukan sumber ketakutan, kecemasan, atau prasangka buruk.',
  },
  {
    num: '04',
    title: 'Sanad Jelas, Jujur atas Batas Ilmu',
    body: 'Mengikuti disiplin keilmuan Islam yang menuntut rujukan (sanad) jelas agar tidak tersesat: setiap angka wajib transparan asalnya, dan bila naskah memiliki celah, sistem jujur menyatakan batasnya tanpa mengarang.',
  },
]);

/**
 * Epistemological 4-Tier Hierarchy (Syafi'i vs Syafi'iyah Analogy)
 */
export const SYAFII_EPISTEMOLOGY = Object.freeze([
  {
    tier: 'Lapis 1 — Matan Asli (Qaul Kitab)',
    analogy: 'Sebanding dengan Qaul Imam Syafi\'i',
    confidence: '100% Verbatim',
    color: '#34d399',
    desc: 'Rumus, bobot huruf, tabel neptu, dan sitasi halaman/pasal langsung dari cetakan fisik 3 kitab. Mutlak dijaga utuh dan tidak pernah ditimpa.',
  },
  {
    tier: 'Lapis 2 — Tashih Matba\'i (Koreksi Cetak)',
    analogy: 'Koreksi salah salin/cetak yang terbukti matematis',
    confidence: '98% – 99%',
    color: '#fbbf24',
    desc: 'Memperbaiki salah cetak aritmetika atau baris geser di cetakan lama (seperti salah jumlah modulo hlm. 49/58 dan baris geser Malam Ahad Jadwal 6) dengan tetap menyimpan versi mentah untuk pembanding.',
  },
  {
    tier: 'Lapis 3 — Takhrij & Yurisprudensi Kaedah',
    analogy: 'Sebanding dengan Mazhab Syafi\'iyah & Rechtsvinding',
    confidence: '85% – 98%',
    color: '#38bdf8',
    desc: 'Mengisi kekosongan kaidah pada kasus modern atau halaman terpotong (36 Wajah Dekan, Dairah Hawalah, adaptasi fonem Nusantara, 5 jenis hajat, optik Pecak) murni dari prinsip internal kitab yang sama—bukan tebakan.',
  },
  {
    tier: 'Lapis 4 — Tawaqquf (Batas Kejujuran)',
    analogy: 'Berhenti jujur ketika tidak ada dalil/kaidah',
    confidence: '0% (Tidak Dikarang)',
    color: '#f87171',
    desc: 'Bila halaman naskah hilang total tanpa pola pemulihan atau data ibu kandung tokoh tidak tercatat publik, sistem secara sadar menolak mengarang dan melaporkannya terbuka.',
  },
]);

/**
 * Complete 14-Entry Jurisprudence & Refinement Precedents Corpus (YUR-A01 .. YUR-C05)
 * Every entry documents the exact gap (kekosongan hukum), internal principle (kaedah), mathematical proof, and confidence band (88%–99%).
 */
export const YURISPRUDENSI_CORPUS = Object.freeze([
  {
    code: 'YUR-A01',
    kitabId: 'bintang-dua-belas',
    kitabName: 'Kitab A — Bintang Dua Belas',
    category: 'Takhrij Sanad Nama',
    title: 'Isolasi Nama Masyhur (hlm. 3 & 10) vs Nama Lengkap',
    confidencePct: 99,
    matanIssue: 'Banyak pengguna modern bingung apakah memakai nama akta lengkap atau nama panggilan yang dikenal sehari-hari, sementara kitab-kitab lain menuntut nama lengkap.',
    kaedahProof: 'Hlm. 3 & 10 Bintang Dua Belas secara tekstual memerintahkan mengambil "nama yang masyhur dipakai orang" serta membuang gelar (حج/تڠكو/سي). Maka Takhrij sistem mengisolasi Nama Masyhur eksklusif untuk Kitab A tanpa menyentuh Kitab B & C.',
    citation: 'Bintang Dua Belas, hlm. 3 & hlm. 10',
  },
  {
    code: 'YUR-A02',
    kitabId: 'bintang-dua-belas',
    kitabName: 'Kitab A — Bintang Dua Belas',
    category: 'Tashih Matba\'i',
    title: 'Koreksi Slip Modulo 12 & Pengecualian Alif Kedua Ghalib-Maghlub',
    confidencePct: 99,
    matanIssue: 'Cetakan 1957 memuat beberapa slip penjumlahan contoh (hlm. 49, 58, 79) dan aturan halus hlm. 10 yang membuang Alif kedua pada Ghalib-Maghlub.',
    kaedahProof: 'Fungsi modulo 1-indeks ((Total − 1) mod 12) + 1 dan filter Alif kedua pada fungsi Ghalib-Maghlub diverifikasi terhadap contoh klasik Daud vs Jalut & Musa vs Fir\'aun (100% deterministik).',
    citation: 'Bintang Dua Belas, hlm. 10, 49, 58, 79',
  },
  {
    code: 'YUR-A03',
    kitabId: 'bintang-dua-belas',
    kitabName: 'Kitab A — Bintang Dua Belas',
    category: 'Takhrij Matematis',
    title: 'Penyempurnaan 36 Wajah Dekan Chaldean (Wajh 1–36)',
    confidencePct: 92,
    matanIssue: 'Kitab menyebut tiga wajah (dekan) per buruj dan planet penguasanya, namun tidak menuliskan rumus seleksi deterministik antara Wajah 1, 2, atau 3 untuk nama tertentu.',
    kaedahProof: 'Berdasarkan urutan klasik planet Chaldean (Zuhal→Musytari→Mirrikh→Syams→Zuhrah→Utarid→Qamar) yang persis sama dengan urutan Sa\'ah kitab ini, residu mod*(Total, 36) memetakan setiap nama ke Wajah 1–36 secara periodik tanpa kontradiksi dengan Buruj utamanya.',
    citation: 'Bintang Dua Belas, bab 12 Buruj (hlm. 12–100)',
  },
  {
    code: 'YUR-A04',
    kitabId: 'bintang-dua-belas',
    kitabName: 'Kitab A — Bintang Dua Belas',
    category: 'Takhrij Astronomis',
    title: 'Kalibrasi Bulan Koptik (+13 Hari Julian) & Transit Bulan Cincin',
    confidencePct: 95,
    matanIssue: 'Kalender Koptik/Julian yang dirujuk cetakan abad ke-20 sudah bergeser +13 hari terhadap Gregorian modern, dan transit Bulan di 12 rasi berubah akibat presesi.',
    kaedahProof: 'Menampilkan hasil naskah asli secara utuh berdampingan dengan bujur ekliptika Bulan riil (Meeus Ch. 47) dan koreksi presesi Lahiri (~24,2°) pada lapisan terpisah.',
    citation: 'Bintang Dua Belas, bab Cincin & Bulan Koptik',
  },
  {
    code: 'YUR-B01',
    kitabId: 'tajul-muluk',
    kitabName: 'Kitab B — Tajul Muluk',
    category: 'Tashih Matba\'i',
    title: 'Pemulihan Baris Geser Sa\'ah Malam Ahad (Jadwal 6)',
    confidencePct: 99,
    matanIssue: 'Pada cetakan litografi lama Jadwal 6, kolom Malam Ahad tercetak bergeser satu siklus sehingga memutus kontinuitas 24 jam planet Chaldean.',
    kaedahProof: 'Dalam kaidah hisab Islam, "Malam [Hari d]" mendahului "Siang [Hari d]" dan melanjutkan langsung Jam ke-12 "Siang [Hari d−1]". Karena Siang Sabtu dimulai Zuhal (indeks 0), Jam 1 Malam Ahad terbukti matematis = (0 + 12) mod 7 = 5 (Utarid).',
    citation: 'Tajul Muluk, Jadwal 6 Sa\'ah Malam & Siang',
  },
  {
    code: 'YUR-B02',
    kitabId: 'tajul-muluk',
    kitabName: 'Kitab B — Tajul Muluk',
    category: 'Takhrij Rekonstruksi',
    title: 'Rekonstruksi 8 Sektor Dairah Hawalah (hlm. 12)',
    confidencePct: 96,
    matanIssue: 'Diagram lingkaran Dairah Hawalah pada cetakan batu lama buram dan sebagian sektornya terpotong sehingga sulit dibaca masyarakat awam.',
    kaedahProof: 'Direkonstruksi penuh berbasis siklus 8 tahun Hijriah baku (Alif, Ba, Jim, Dal Awwal, Ha, Zai, Dal Akhir, Ba\') yang terikat secara aljabar dengan tabel Hisab 30 tahun Hijriah pada halaman yang sama.',
    citation: 'Tajul Muluk, hlm. 12 (Dairah Hawalah)',
  },
  {
    code: 'YUR-B03',
    kitabId: 'tajul-muluk',
    kitabName: 'Kitab B — Tajul Muluk',
    category: 'Kaidah Anti-Campur',
    title: 'Pemisahan Polaritas 3 Sistem Ghalib-Maghlub',
    confidencePct: 99,
    matanIssue: 'Pembaca awam sering menyamakan Fasal 8 Tajul Muluk (jumlah mentah — angka besar menang) dengan Fasal 7 & Kitab A (modulo 9 — paritas & tabel khusus yang polaritasnya berlawanan).',
    kaedahProof: 'Ketiga sistem dikunci dalam fungsi terpisah dengan verifikasi contoh uji kitab asli (termasuk kasus seri dan beda paritas) agar tidak pernah tertukar polaritas menang-kalahnya.',
    citation: 'Tajul Muluk, Fasal 7 & Fasal 8',
  },
  {
    code: 'YUR-B04',
    kitabId: 'tajul-muluk',
    kitabName: 'Kitab B — Tajul Muluk',
    category: 'Takhrij Ortografi',
    title: 'Adaptasi Fonem Nusantara (g/ng/p/c/ny) ke 28 Huruf Arab Mashriqi',
    confidencePct: 89,
    matanIssue: 'Tajul Muluk hanya memakai 28 huruf Arab murni tanpa 5 huruf Jawi tambahan; nama Indonesia modern seperti "Agung", "Putri", atau "Candra" akan kehilangan huruf bila dipaksa masuk mentah.',
    kaedahProof: 'Menerapkan korespondensi fonetik klasik Arab-Nusantara (g→غ, ng→نغ, p→ف, c→تش, ny→ني) sehingga 0 huruf gugur, dengan ejaan historis baku (seperti Bacharuddin→بحرالدين, Jusuf→يوسف) serta badge transparan Pelengkap Sistem.',
    citation: 'Tajul Muluk, Fasal Abjad 28 Huruf Mashriqi',
  },
  {
    code: 'YUR-B05',
    kitabId: 'tajul-muluk',
    kitabName: 'Kitab B — Tajul Muluk',
    category: 'Takhrij Filologi',
    title: 'Pemurnian Matan dari Hasyiyah al-Raniri & Lampiran Hidayat al-Mukhtar',
    confidencePct: 97,
    matanIssue: 'Cetakan populer Tajul Muluk menggabungkan catatan pinggir (hasyiyah) dan kitab lampiran berbeda di tepi halaman yang kerap dianggap bagian dari rumus inti Tajul Muluk.',
    kaedahProof: 'Seluruh tabel perhitungan (Lauh Syams al-Ma\'arif, Matriks 45 Jodoh, Ketika Lima, Naga) disaring eksklusif dari matan inti Tajul Muluk.',
    citation: 'Tajul Muluk, edisi Almuarif Penang (149 hlm)',
  },
  {
    code: 'YUR-C01',
    kitabId: 'betaljemur-adammakna',
    kitabName: 'Kitab C — Betaljemur Adammakna',
    category: 'Kaidah Anti-Campur',
    title: 'Penguncian 4 Tabel Neptu Hari/Pasaran & 4 Tabel Aksara Jawa',
    confidencePct: 99,
    matanIssue: 'Mayoritas situs primbon populer memakai Neptu Standar (No. 2) untuk semua bab—padahal Betaljemur memiliki 4 tabel hari/pasaran dan 4 tabel aksara yang bobotnya berbeda tajam!',
    kaedahProof: 'Sistem mengunci tabel khusus per pasal: Standar (No. 2), Rakam/Pancasuda (No. 104/151), Bangun Rumah (No. 176), Sabda Nabi (No. 298), serta Aksara No. 18, No. 19, No. 20/65, dan No. 114 (Neptu+Jem).',
    citation: 'Betaljemur Adammakna, No. 2, 18, 19, 20, 65, 104, 114, 151, 176, 298',
  },
  {
    code: 'YUR-C02',
    kitabId: 'betaljemur-adammakna',
    kitabName: 'Kitab C — Betaljemur Adammakna',
    category: 'Takhrij Kalender',
    title: 'Kaidah Batas Hari Jawa Pukul 16.00 (Asar) vs Kelahiran Dini Hari',
    confidencePct: 98,
    matanIssue: 'Masyarakat sering keliru menyamakan batas hari Jawa (setelah Asar / 16.00) dengan batas tengah malam 00.00—misalnya lahir dini hari pukul 02.00 tetap masuk hari berjalan, bukan hari berikutnya.',
    kaedahProof: 'Kalender Jawa otomatis menambahkan +1 hari hanya bila kelahiran/hajat melewati pukul 16.00 WIB (saklar eksplisit di formulir), sementara jam 00.00–15.59 tetap pada hari Masehi berjalan.',
    citation: 'Betaljemur Adammakna, Kaidah Pergantian Hari Jawa',
  },
  {
    code: 'YUR-C03',
    kitabId: 'betaljemur-adammakna',
    kitabName: 'Kitab C — Betaljemur Adammakna',
    category: 'Takhrij Tematik',
    title: 'Pemisahan 5 Jenis Rencana Hajat & 5 Saat Ijab Akad Nikah',
    confidencePct: 95,
    matanIssue: 'Tanggal baik untuk akad nikah sangat berbeda syaratnya dengan tanggal buka usaha, bangun rumah, bepergian, atau bercocok tanam.',
    kaedahProof: 'Masing-masing hajat diarahkan ke pasal spesifiknya: Akad (No. 34–39 + 5 Saat Ijab Ahmad–Israil), Rumah (Tabel Khusus No. 176), Pindah/Usaha (No. 151 + Ketika Lima), Safar (Arah Naga), dan Tanam (Pranata Mangsa + Hari Lunar).',
    citation: 'Betaljemur Adammakna, No. 34–39, 151, 176, 307',
  },
  {
    code: 'YUR-C04',
    kitabId: 'betaljemur-adammakna',
    kitabName: 'Kitab C — Betaljemur Adammakna',
    category: 'Takhrij Fisika Optik',
    title: 'Kalibrasi Bayangan Pecak Bedug (No. 307) & Drift Pranata Mangsa 350 Hari',
    confidencePct: 96,
    matanIssue: 'Pranata Mangsa No. 307 memakai siklus 350 hari (10×35 weton) sehingga meleset 15,24 hari setiap tahun dibanding musim Matahari riil (365,24 hari).',
    kaedahProof: 'Naskah No. 307 ditampilkan utuh sebagai data tradisional, disandingkan dengan Pranata Mangsa Solar (Pakubuwana VII 1855) serta perhitungan sudut zenit Matahari lokal NOAA (pecak ≈ 7 · tan |lintang − deklinasi|).',
    citation: 'Betaljemur Adammakna, No. 307 & Astronomi NOAA',
  },
  {
    code: 'YUR-C05',
    kitabId: 'betaljemur-adammakna',
    kitabName: 'Kitab C — Betaljemur Adammakna',
    category: 'Takhrij Linguistik',
    title: 'Normalisasi Aksara Jawa Nglegena untuk Nama Indonesia Modern',
    confidencePct: 91,
    matanIssue: 'Pasal No. 18, 19, 65, dan 114 menghitung 20 aksara pokok Nglegena (Ha–Nga) tanpa menyertakan sandhangan penutup (layar -r, wignyan -h, cecak -ng), yang kerap salah dihitung jika memakai huruf Latin mentah.',
    kaedahProof: 'Parser suku kata deterministik memisahkan konsonan pokok ke 20 aksara Hanacaraka, membuang coda layar/wignyan/cecak sesuai contoh buku (mis. Suradaya, Sudargo, Satimah), dan mencetak daftar aksaranya agar selalu dapat diaudit.',
    citation: 'Betaljemur Adammakna, No. 18, 19, 20, 65, 114',
  },
]);

/**
 * Dynamically audit ANY already-computed isolated reading bundle (`b`)
 * without importing any other plugin — pure analytical jurisprudence inspection!
 */
export function auditBundleJurisprudence(b) {
  if (!b) return null;

  const activeRules = [];
  const notices = [];
  const tawaqqufGaps = [];

  // 1. Name-Scope Sanad check
  if (b.useFamousForB12) {
    activeRules.push({
      code: 'YUR-A01',
      status: 'TAKHRIJ AKTIF',
      confidence: 99,
      detail: `Kitab A memakai Nama Masyhur "${b.famousName}" (hlm. 3 & 10), sedangkan Kitab B & C tetap terkunci pada Nama Lengkap "${b.displayName}".`,
    });
  } else {
    activeRules.push({
      code: 'YUR-A01',
      status: 'MATAN BAKU',
      confidence: 100,
      detail: `Ketiga kitab memakai Nama Lengkap "${b.displayName}" secara konsisten tanpa pencampuran panggilan.`,
    });
  }

  // 2. Kitab A Decan 36-Face & Errata protection
  if (b.kitabA?.buruj?.data?.solvedDecan) {
    const dec = b.kitabA.buruj.data.solvedDecan;
    activeRules.push({
      code: 'YUR-A03',
      status: 'TAKHRIJ AKTIF',
      confidence: 92,
      detail: `Dekan 36-Wajah Chaldean diselesaikan deterministik: Wajah #${dec.face36} → Dekan ke-${dec.index} (${dec.ruler}).`,
    });
  }

  // 3. Kitab B Orthography Adaptation & Mother Name Gap check
  if (b.tajulAdapted) {
    activeRules.push({
      code: 'YUR-B04',
      status: 'TAKHRIJ AKTIF',
      confidence: 89,
      detail: 'Fonem Nusantara (g/ng/p/c/ny) diadaptasi ke 28 huruf Arab Mashriqi (0 huruf gugur) agar hisab Tajul Muluk tetap utuh.',
    });
  } else {
    activeRules.push({
      code: 'YUR-B04',
      status: 'MATAN BAKU',
      confidence: 100,
      detail: 'Seluruh huruf masuk langsung ke 28 huruf Arab Mashriqi asli tanpa adaptasi tambahan.',
    });
  }

  if (!b.motherDisplay) {
    tawaqqufGaps.push({
      code: 'TAWAQQUF-IBU',
      detail: 'Nama Ibu Kandung dikosongkan: Kitab A (hlm. 3) & Kitab B (Fasal 9) mensyaratkan nama ibu untuk akurasi penuh. Sistem menolak mengarang nama ibu dan menghitung berdasarkan nama diri saja.',
    });
  }

  // 4. Kitab C Strict Table Isolation & Asar Boundary
  activeRules.push({
    code: 'YUR-C01',
    status: 'MATAN BAKU',
    confidence: 99,
    detail: '4 Tabel Neptu Hari/Pasaran & 4 Tabel Aksara Jawa dikunci per pasal (tidak mencampur Standar No. 2 ke Rakam No. 104 atau Rumah No. 176).',
  });

  if (b.form?.afterAsar) {
    activeRules.push({
      code: 'YUR-C02',
      status: 'TAKHRIJ AKTIF',
      confidence: 98,
      detail: 'Batas hari Jawa sesudah Asar (16.00) aktif: Weton & tanggal Jawa dimajukan +1 hari sesuai kaidah tradisi.',
    });
  }

  if (b.intent === 'hari-baik' || b.intent === 'jodoh') {
    activeRules.push({
      code: 'YUR-C03',
      status: 'TAKHRIJ AKTIF',
      confidence: 95,
      detail: b.intent === 'jodoh'
        ? 'Rekomendasi Akad memakai pasal khusus No. 34–39 & 5 Saat Ijab (Ahmad–Israil), terpisah dari rumus watak.'
        : 'Rencana Hajat memakai tabel pasal sesuai jenis hajatnya (Akad/Kerja/Rumah/Safar/Tanam).',
    });
  }

  // 5. Analytical Cross-Kitab Structural Observation (NEVER mixes formulas — strictly observational!)
  const burjEl = b.kitabA?.buruj?.data?.burj?.element || '';
  const wetonLabel = b.activeCal?.javanese?.wetonLabel || '';
  const lauhName = b.kitabB?.personalProfile?.data?.lauh?.lauh || '';
  if (burjEl && wetonLabel) {
    notices.push(
      `Observasi Lintas-Kitab (Non-Campur): Kitab A menyoroti unsur ${burjEl}, Kitab B mencatat ${lauhName || 'hisab Hijriah'}, dan Kitab C memetakan siklus ${wetonLabel}. Ketiganya dibaca paralel seperti 3 saksi sejarah berbeda.`
    );
  }

  // Weighted precision confidence score (always honest: drops cleanly if mother name is omitted!)
  const avgRuleConf = activeRules.reduce((acc, r) => acc + r.confidence, 0) / Math.max(1, activeRules.length);
  const motherPenalty = b.motherDisplay ? 0 : 10;
  const precisionPct = Math.max(78, Math.min(99, Math.round(avgRuleConf - motherPenalty)));

  return {
    precisionPct,
    precisionBand: precisionPct >= 95 ? 'Presisi Sanad Sangat Tinggi (95%–99%)' : precisionPct >= 88 ? 'Presisi Kaidah Terukur (88%–94%)' : 'Parsial — Data Ibu Belum Diisi',
    activeRules,
    tawaqqufGaps,
    notices,
    corpusCount: YURISPRUDENSI_CORPUS.length,
  };
}
