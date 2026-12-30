// Interactive Plain-Indonesian Glossary Dictionary (Kamus Istilah 3 Kitab & Astronomi)
// Lets general visitors click any unfamiliar classical/math term (like "Mod 9", "Weton", "Lauh al-Mamat", "Presesi")
// for an instant plain-language explanation without leaving the page!

export const GLOSSARY_TERMS = Object.freeze([
  {
    key: 'mod9',
    term: 'Mod 9 (Sisa Bagi 9)',
    aliases: ['Mod 9', 'mod* 9', 'Sisa 9', 'Mod 9×9'],
    origin: 'Istilah Hitungan Kitab',
    short: 'Cara menghitung dengan mengurangi total angka 9 demi 9 sampai tersisa angka 1 sampai 9.',
    detail: 'Dalam kitab klasik (Jawi disebut "gugurkan sembilan-sembilan"), jika jumlah angka misalnya 20, dikurangi 9 berulang kali (20 − 9 = 11, lalu 11 − 9 = 2), sehingga hasilnya adalah 2. Jika habis dibagi 9 (sisa 0), hasilnya dianggap 9.',
  },
  {
    key: 'mod30',
    term: 'Mod 30 (Sisa Bagi 30)',
    aliases: ['Mod 30', 'mod* 30', 'Sisa 30'],
    origin: 'Kitab Bintang 12 & Tajul Muluk',
    short: 'Mengurangi total angka 30 demi 30 hingga tersisa angka 1 sampai 30 untuk dicocokkan ke papan tabel.',
    detail: 'Dipakai saat menghitung Papan Lauh al-Hayat & Lauh al-Mamat. Jika habis dibagi 30, sisanya dihitung 30.',
  },
  {
    key: 'mod6',
    term: 'Mod 6 (Sisa Bagi 6)',
    aliases: ['Mod 6', 'mod* 6', 'Sisa 6'],
    origin: 'Kitab Tajul Muluk & Betaljemur',
    short: 'Membagi total angka dengan 6 untuk mendapat sisa 1 sampai 6.',
    detail: 'Di Tajul Muluk (hlm. 115) dipakai untuk melihat kecenderungan kasih-benci pasangan; di Betaljemur (No. 151) dipakai untuk hitungan pindah rumah.',
  },
  {
    key: 'weton',
    term: 'Weton',
    aliases: ['Weton'],
    origin: 'Kitab Betaljemur Adammakna',
    short: 'Gabungan 7 hari Masehi/Jawa (Senin–Ahad) dengan 5 hari Pasaran Jawa (Legi, Paing, Pon, Wage, Kliwon).',
    detail: 'Karena 7 × 5 = 35, siklus Weton berulang persis setiap 35 hari sekali (selapan). Contoh: Senin Legi, Jum\'at Kliwon.',
  },
  {
    key: 'neptu',
    term: 'Neptu',
    aliases: ['Neptu', 'Neptu Rakam', 'Neptu Standar'],
    origin: 'Kitab Betaljemur Adammakna',
    short: 'Angka bobot nilai untuk setiap Hari, Pasaran, Bulan, Tahun, atau Aksara Jawa.',
    detail: 'Uniknya, di Betaljemur tidak hanya ada 1 tabel Neptu: ada 4 tabel Neptu Hari/Pasaran berbeda (Standar No. 2, Rakam No. 104/151, Rumah No. 176, dan Sabda Nabi No. 298) yang dipisahkan ketat di web ini.',
  },
  {
    key: 'wuku',
    term: 'Wuku (Pawukon)',
    aliases: ['Wuku', 'Pawukon'],
    origin: 'Kitab Betaljemur Adammakna (No. 118)',
    short: 'Siklus 30 nama pekan khas Jawa-Bali (Sinta sampai Watugunung), masing-masing berlangsung 7 hari (Ahad–Sabtu).',
    detail: 'Total satu siklus lengkap Pawukon adalah 30 × 7 = 210 hari. Setiap Wuku memiliki simbol kayu, burung, pralambang watak, dan catatan kewaspadaan sendiri.',
  },
  {
    key: 'pancasuda',
    term: 'Pancasuda',
    aliases: ['Pancasuda'],
    origin: 'Kitab Betaljemur Adammakna (No. 22 & 104)',
    short: 'Kelompok 7 kategori gambaran rezeki & pembawaan (Segara Wasesa sampai Lebu Katiup Angin).',
    detail: 'Untuk profil kelahiran (No. 104) menggunakan Neptu Rakam dibagi 7; sedangkan untuk jodoh (No. 22) memakai gabungan Weton dibagi 10 (jika sisa 8/9/0 berpindah dibagi 7).',
  },
  {
    key: 'buruj',
    term: 'Buruj (12 Bintang)',
    aliases: ['Buruj', 'As-Sunbulah', 'Al-Qaus', 'Al-Jauza\''],
    origin: 'Kitab Bintang Dua Belas (Penang 1957)',
    short: '12 kategori bintang klasik (Al-Hamal hingga Al-Hut) yang dikelompokkan dalam 4 unsur: Api, Tanah, Angin, Air.',
    detail: 'Di Kitab Bintang Dua Belas, Buruj seseorang TIDAK diambil dari tanggal lahir seperti zodiak Barat, melainkan dari penjumlahan nilai huruf Jawi Nama Diri + Nama Ibu lalu dibagi 12.',
  },
  {
    key: 'jawi',
    term: 'Aksara Jawi',
    aliases: ['Abjad Jawi', 'Jawi'],
    origin: 'Kitab Bintang Dua Belas (hlm. 3)',
    short: 'Tulisan Arab-Melayu klasik yang menambahkan 5–6 huruf bunyi Nusantara (ݢ g, ڠ ng, ڤ p, چ c, ڽ ny).',
    detail: 'Di Kitab Bintang Dua Belas hlm. 3, huruf Jawi dikonversi ke bobot Arab tertentu (ݢ→ق=100, ڠ→ن=50, چ→ش=300, ڽ→ي=10). Sementara Kitab Tajul Muluk hanya memakai 28 huruf Arab murni.',
  },
  {
    key: 'jummal',
    term: 'Hisab Jummal (Kabir & Saghir)',
    aliases: ['Jummal Kabir', 'Jummal Saghir', 'Jummal'],
    origin: 'Kitab Tajul Muluk (hlm. 11 & 24)',
    short: 'Sistem penjumlahan nilai angka 28 huruf Arab Mashriqi (Alif = 1 hingga Ghain = 1000).',
    detail: 'Jummal Kabir menjumlahkan nilai huruf penyusun nama secara langsung (dipakai untuk hampir semua rumus kitab). Jummal Saghir menjumlahkan huruf-huruf pengeja nama hurufnya sebagai pembanding.',
  },
  {
    key: 'lauh',
    term: 'Lauh al-Hayat & Lauh al-Mamat',
    aliases: ['Lauh al-Hayat', 'Lauh al-Mamat', 'Syams al-Ma\'arif'],
    origin: 'Kitab Tajul Muluk & Bintang 12',
    short: 'Dua papan angka 1–30 klasik (Sisi Hidup & Sisi Mawas Diri) dari penjumlahan Nama, Ibu, Hari, Tanggal Hijriah + 20.',
    detail: 'Pola papan Bintang 12 (blok 3-3 beraturan) berbeda total dari Tajul Muluk (tabel Syams al-Ma\'arif). Jangan diartikan sebagai ramalan usia—jadikan pengingat menjaga kesehatan & memperbanyak doa.',
  },
  {
    key: 'palsrigati',
    term: 'Pal Srigati',
    aliases: ['Pal Srigati'],
    origin: 'Kitab Betaljemur Adammakna (No. 96)',
    short: 'Tabel siklus naik-turun rezeki setiap rentang 6 tahun (usia 0–6 hingga 102–108 tahun) berdasarkan Neptu Weton.',
    detail: 'Skor berkisar 1 hingga 9 (semakin tinggi berarti fase lebih lapang menurut tradisi). Digunakan sebagai motivasi menabung di masa lapang dan bersabar saat masa tenang.',
  },
  {
    key: 'wiji5',
    term: 'Wiji 5 (Arah Usaha)',
    aliases: ['Wiji 5', 'Wiji Selatan', 'Wiji Timur', 'Wiji Barat', 'Wiji Utara', 'Wiji Tengah'],
    origin: 'Kitab Betaljemur Adammakna (No. 92)',
    short: '5 karakter bakat usaha (Timur/Pegawai, Selatan/Saudagar, Barat/Petani, Utara/Birokrat, Tengah/Mandiri).',
    detail: 'Dihitung dari jumlah Neptu 3 hari lahir berturut-turut dalam rentang 3 pekan (+0, +7, +14 hari), lalu dibagi 5.',
  },
  {
    key: 'nglegena',
    term: 'Aksara Nglegena',
    aliases: ['Aksara Nglegena', 'Nglegena'],
    origin: 'Kitab Betaljemur Adammakna (No. 18–20, 65, 114)',
    short: '20 huruf dasar Aksara Jawa (Ha Na Ca Ra Ka sampai Ma Ga Ba Tha Nga) tanpa tanda bunyi akhir.',
    detail: 'Sesuai contoh asli Betaljemur, konsonan penutup seperti "-r" (layar), "-h" (wignyan), dan "-ng" (cecak) tidak ikut dihitung sebagai huruf sendiri.',
  },
  {
    key: 'kabisah',
    term: 'Tahun Kabisah & Basitah',
    aliases: ['Kabisah', 'Basitah'],
    origin: 'Kitab Tajul Muluk (Bab 1 Fasal 1)',
    short: 'Tahun Kabisah adalah tahun kabisat Hijriah (355 hari); Basitah adalah tahun biasa (354 hari).',
    detail: 'Dalam siklus 30 tahun Tajul Muluk, ada 11 tahun Kabisah (termasuk tahun ke-15, bukan ke-16 seperti tabel umum lain).',
  },
  {
    key: 'daur8',
    term: 'Daur 8 Tahun (Tahun Alif..Jim)',
    aliases: ['Tahun Alif', 'Daur 8', 'Windu'],
    origin: 'Kitab Tajul Muluk & Kalender Jawa',
    short: 'Siklus 8 nama tahun Hijriah/Jawa (Alif, Ha/Ehe, Jim Awal, Zai/Je, Dal, Ba/Be, Wau, Jim Akhir).',
    detail: 'Di Tajul Muluk, hitungan sisa bagi 8 dimulai dari huruf Wau (hlm. 13), sedangkan di Kalender Jawa 8 tahun membentuk satu Windu.',
  },
  {
    key: 'ketikalima',
    term: 'Ketika Lima & Saat Ijab',
    aliases: ['Ketika Lima', 'Saat Ijab', 'Saat Agung'],
    origin: 'Kitab Tajul Muluk & Betaljemur',
    short: 'Pembagian waktu siang menjadi 5 atau 7 blok jam untuk memilih momen paling tenang memulai hajat atau akad.',
    detail: 'Di Tajul Muluk dikenal 5 waktu (Maisura, Kala, Sri, Brahma, Bisnu); di Betaljemur No. 35 dikenal 5 blok jam ijab (06.00–17.59) dengan kategori terbaik "Slamet" dan "Rejeki".',
  },
  {
    key: 'saah',
    term: 'Sa\'ah Planet (12 Jam Matahari)',
    aliases: ['Sa\'ah', 'Sa\'ah Planet'],
    origin: 'Kitab Bintang Dua Belas (hlm. 6–9)',
    short: '12 jam siang (dari Matahari terbit sampai terbenam) dan 12 jam malam yang masing-masing dikaitkan dengan 7 planet klasik.',
    detail: 'Panjang 1 jam Sa\'ah menyesuaikan waktu terbit–terbenam lokal kota Anda (dihitung akurat lewat rumus astronomi NOAA).',
  },
  {
    key: 'naga',
    term: 'Naga Hari / Naga Tahun & Jekian',
    aliases: ['Naga Tahun', 'Naga', 'Jekian', 'Rijalolah'],
    origin: 'Kitab Tajul Muluk & Betaljemur',
    short: 'Arah mata angin simbolis tradisi Nusantara (Kepala = dihindari, Ekor/Punggung = arah memulai langkah).',
    detail: 'Dipakai masyarakat tempo dulu sebagai etika arah perjalanan atau memulai bangunan. Cukup jadikan kearifan budaya tanpa keyakinan mistis.',
  },
  {
    key: 'presesi',
    term: 'Presesi Aksial Bumi',
    aliases: ['Presesi', 'presesi', 'Presesi Aksial', 'Ayanamsa'],
    origin: 'Sains Astronomi Modern (IAU)',
    short: 'Goyangan lambat poros rotasi Bumi seperti gasing dengan siklus sekitar 25.772 tahun.',
    detail: 'Karena presesi, latar rasi bintang Matahari pada tanggal yang sama bergeser ~1 derajat setiap 71,6 tahun—kini sudah bergeser ~24,2° (hampir 1 rasi penuh!) dibanding kalender zodiak 2.000 tahun lalu.',
  },
  {
    key: 'ophiuchus',
    term: 'Ophiuchus (Rasi Ke-13)',
    aliases: ['Ophiuchus'],
    origin: 'Sains Astronomi Modern (IAU 1930)',
    short: 'Rasi bintang ke-13 ("Sang Pembawa Ular") yang secara nyata dilalui jalur Matahari setiap sekitar 29 November – 17 Desember.',
    detail: 'Zodiak populer hanya mencantumkan 12 rasi, padahal menurut batas resmi Persatuan Astronomi Internasional (IAU 1930), Matahari menghabiskan ~18 hari di Ophiuchus—jauh lebih lama daripada di Scorpius (~6 hari).',
  },
  {
    key: 'falnujum',
    term: 'Fal Rasul & Ilmu Nujum 21×21',
    aliases: ['Fal Rasul', 'Ilmu Nujum', 'Kitab al-Fal'],
    origin: 'Kitab Tajul Muluk & Betaljemur No. 337',
    short: 'Permainan undian/konsultasi simbolis klasik (4 lemparan kode biner di Tajul Muluk; matriks 21 soal × 21 huruf di Betaljemur).',
    detail: 'Syaikh Ahmad al-Fatani sendiri dalam catatan pinggir Tajul Muluk (hlm. 32) mengingatkan agar tidak dijadikan keyakinan pasti—utamakan musyawarah dan doa istikharah.',
  },
  {
    key: 'manazil',
    term: 'Manāzil al-Qamar (28 Rumah Bulan — Al-Bīrūnī)',
    aliases: ['Manāzil al-Qamar', 'Manazil al-Qamar', 'Manzilah', '28 Rumah Bulan'],
    origin: 'Kitab Ke-4 ✦ Al-Bīrūnī (Al-Āthār 1000 M hlm. 343–353 & Al-Tafhīm 1029 M)',
    short: '28 stasiun bintang nyata (masing-masing 12° 51′ 26″) yang dilalui Bulan setiap malam dalam orbit 27,3 hari, diaudit verbatim dari tabel Al-Bīrūnī.',
    detail: 'Disebut langsung dalam QS. Yasin (36): 39 dan QS. Yunus (10): 5 sebagai tanda keteraturan ciptaan Allah. Abū Rayḥān al-Bīrūnī menyusun tabel induk lengkap ke-28 stasiun—termasuk jumlah bintang, cuaca (Kering/Lembap), durasi hujan Anwā’, dan sifat klasiknya—dalam Al-Āthār al-Bāqiyah (Bab XXI, hlm. 351–352) dan Kitāb al-Tafhīm (§164–166, MS BL Or. 8349).',
  },
  {
    key: 'sirajulzalam',
    term: 'Sirāj al-Ẓalām (Bagian Pembuka Kitab Tajul Muluk — Aceh 1849)',
    aliases: ['Sirāj al-Ẓalām', 'Sirājul Zalām', 'Sirajul Zalam', 'Teungku Chik Kuta Karang'],
    origin: 'Kitab B (Tajul Muluk hlm. 4–5) ✦ Syekh ‘Abbās al-Āsyī (Aceh, 1266 H / 1849 M)',
    short: 'Risalah ilmu falak & hisab kalender karya ulama besar Aceh Teungku Chik Kuta Karang yang terhimpun sebagai bagian pembuka Kitab Tajul Muluk.',
    detail: 'Pada halaman 4–5 cetakan asli Tajul Muluk, penghimpunnya (Haji Ismail Aceh) menuliskan secara eksplisit bahwa bagian pembuka kitab ini adalah "Sirāj Nūr al-Ẓalām" karya Syaikh ‘Abbās orang Aceh (selesai 9 Rajab 1266 H / 1849 M). Karena itu, karya ini dijaga murni di dalam Kitab B dan tidak dicampur dengan Kitab Ke-4 milik Al-Bīrūnī.',
  },
]);

export const GLOSSARY_BY_KEY = Object.freeze(
  Object.fromEntries(GLOSSARY_TERMS.map((g) => [g.key, g]))
);

// Ordered longest-first regex lookup for inline interactive tooltips
const ALIAS_PAIRS = GLOSSARY_TERMS
  .flatMap((g) => g.aliases.map((a) => ({ alias: a, key: g.key })))
  .sort((a, b) => b.alias.length - a.alias.length);

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const INLINE_PATTERN = new RegExp(
  `\\b(${ALIAS_PAIRS.map((p) => escapeRegex(p.alias)).join('|')})\\b`,
  'g'
);

const ALIAS_LOOKUP = new Map(ALIAS_PAIRS.map((p) => [p.alias.toLowerCase(), p.key]));

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Safely escape plain text, add hover tooltips for Buruj number-codes like (2, 6, 10) / (3, 7, 11),
 * AND wrap recognized classical/astronomy terms in clickable dotted-underline buttons (`class="glossary-inline"`)!
 */
const BURUJ_CODE_TOOLTIPS = Object.freeze({
  '1, 5, 9': 'Nomor urut 12 Buruj Unsur Api: #1 Al-Hamal (Aries), #5 Al-Asad (Leo), #9 Al-Qaus (Sagittarius)',
  '2, 6, 10': 'Nomor urut 12 Buruj Unsur Tanah: #2 Ath-Thaur (Taurus), #6 As-Sunbulah (Virgo), #10 Al-Jady (Capricornus)',
  '3, 7, 11': 'Nomor urut 12 Buruj Unsur Angin: #3 Al-Jauza\' (Gemini), #7 Al-Mizan (Libra), #11 Ad-Dalw (Aquarius)',
  '4, 8, 12': 'Nomor urut 12 Buruj Unsur Air: #4 As-Saratan (Cancer), #8 Al-\'Aqrab (Scorpius), #12 Al-Hut (Pisces)',
});

// Color-coded warm-amber explainer for archaic/ambiguous classical phrases (e.g. "menyerang baik", "raja, dagang", "Satriya Wirang")!
export const ARCHAIC_PHRASE_TOOLTIPS = Object.freeze([
  ['menyerang baik', 'Arti Modern: Baik untuk berinisiatif / mengambil langkah proaktif lebih dulu dalam strategi & negosiasi (bukan anjuran bertengkar).'],
  ['raja, dagang', 'Arti Modern: Hari baik untuk menemui pimpinan/atasan, mengurus birokrasi, atau memulai transaksi niaga.'],
  ['menghadap raja', 'Arti Modern: Baik untuk bertemu atasan, pejabat, atau mengajukan usulan resmi.'],
  ['sakit cepat sembuh', 'Arti Tradisi: Keluhan ringan di hari ini dinilai cepat pulih (tetap utamakan periksa medis).'],
  ['Lebu Katiup Angin', 'Kiasan Jawa ("debu tertiup angin"): pengingat mengelola tabungan & pijakan hidup agar stabil, tidak mudah terombang-ambing.'],
  ['Lebu Katiub Angin', 'Kiasan Jawa ("debu tertiup angin"): pengingat mengelola tabungan & pijakan hidup agar stabil.'],
  ['Satriya Wirang', 'Kiasan Jawa ("ksatria menanggung malu"): pengingat menjaga nama baik, tutur kata, dan menghindari langkah gegabah.'],
  ['Satriya Wibawa', 'Kiasan Jawa ("ksatria berwibawa"): lambang kemudahan mendapat kepercayaan & kehormatan di lingkungan.'],
  ['Bumi Kapetak', 'Kiasan Jawa ("tanah terpendam"): lambang ketekunan bekerja keras dari bawah dengan sabar & mandiri.'],
  ['Segara Wasesa', 'Kiasan Jawa ("samudra luas"): lambang hati lapang, pemaaf, dan kelapangan rezeki.'],
  ['Wasesa Segara', 'Kiasan Jawa ("samudra luas"): lambang hati lapang, pemaaf, dan kelapangan rezeki.'],
  ['Tunggak Semi', 'Kiasan Jawa ("tunggul bertunas lagi"): rezeki yang selalu menemukan jalan tumbuh kembali.'],
  ['Sumur Sinaba', 'Kiasan Jawa ("sumur yang didatangi"): berwawasan luas sehingga sering menjadi tempat bertanya.'],
  ['Wurung Geni', 'Kiasan Jawa ("api gagal menyala"): pengingat mengendalikan emosi & menuntaskan rencana hingga selesai.'],
  ['Jagur Macan', 'Kiasan Jawa ("harimau berjaga"): pribadi disegani, namun diingatkan tetap rendah hati agar tak memicu konflik.'],
  ['Dangu Watu', 'Kiasan Jawa ("batu kokoh"): keteguhan hati dan ketenteraman yang awet hingga usia lanjut.'],
  ['Tulus Banyu', 'Kiasan Jawa ("air jernih mengalir"): pekerjaan yang dijalani ikhlas cenderung berjalan lancar.'],
  ['Nohan Rembulan', 'Kiasan Jawa ("cahaya bulan teduh"): banyak mendapat simpati dan jalan kemudahan.'],
  ['Wogan Uler', 'Kiasan Jawa ("ulat tekun"): pengingat rajin mengasah keterampilan dan cermat mengatur pengeluaran.'],
  ['Kerangan Srengenge', 'Kiasan Jawa ("gerhana matahari"): pengingat disiplin finansial agar tidak terlena penampilan luar.'],
  ['Dadi Kayu', 'Kiasan Jawa ("menjadi pohon besar"): pribadi bermanfaat dan sering dipercaya pimpinan.'],
  ['Ginuron Keringan', 'Kiasan Jawa ("digurui & dihormati"): nasihat dan pendapatnya dipercaya orang banyak.'],
  ['Kasih-benci', 'Istilah Tajul Muluk (hlm. 115): pemetaan dinamika kehangatan vs potensi selisih paham antar pasangan.'],
  ['musafir', 'Arti Modern: Orang yang bepergian jauh / melakukan perjalanan dinas atau merantau.'],
  ['Tarub', 'Tradisi Jawa: pemasangan tenda atau hiasan janur menjelang akad/resepsi pernikahan.'],
  ['Pecak', 'Satuan falak Jawa (~25 cm panjang telapak kaki) untuk mengukur bayangan Matahari tengah hari.'],
  ['Nahas', 'Istilah falak klasik: hari pengingat untuk lebih berhati-hati, memperbanyak doa, dan menunda langkah gegabah.'],
  ['Naḥs / Waspada Klasik', 'Arti Sederhana: "Kurang beruntung / perlu ekstra hati-hati" menurut catatan klasik Al-Bīrūnī (hlm. 351). Bukan berarti sial mutlak—cukup jadi pengingat agar lebih teliti, bermusyawarah, dan menghindari langkah gegabah.'],
  ['Waspada Klasik', 'Arti Sederhana: "Kurang beruntung / rawan hambatan" menurut catatan klasik Al-Bīrūnī (hlm. 351). Sikapi dengan persiapan matang & doa, bukan ketakutan mistis.'],
  ['Sa‘d / Baik Klasik', 'Klasifikasi Al-Bīrūnī (hlm. 351): stasiun Bulan yang dinilai selaras & mendukung ikhtiar baik secara klasik (Lucky).'],
  ['Sa‘d / Baik', 'Klasifikasi Al-Bīrūnī (hlm. 351): stasiun Bulan yang dinilai selaras & mendukung ikhtiar baik secara klasik (Lucky).'],
  ['Baik Klasik', 'Klasifikasi Al-Bīrūnī (hlm. 351): stasiun Bulan yang dinilai selaras & mendukung ikhtiar baik (Lucky).'],
  ['Mutawassiṭ / Sedang', 'Klasifikasi Al-Bīrūnī (hlm. 351): stasiun Bulan bersifat netral/tengah-tengah — hasil bergantung pada usaha & musyawarah.'],
  ['Mumtazij / Campuran', 'Klasifikasi Al-Bīrūnī (hlm. 351): stasiun Bulan berkarakter campuran (peluang sekaligus ujian yang menuntut kebijaksanaan).'],
  ['Raqīb', 'Istilah Al-Bīrūnī (§166): stasiun Bulan ke-14 yang tepat berseberangan (180°) di cakrawala.'],
  ['Tunggak tan semi', 'Kiasan Jawa ("tunggul lama bertunas"): pengingat menjaga usaha bersama agar sumber nafkah tetap tumbuh & stabil.'],
  ['Pedaringan Kebak', 'Kiasan Jawa ("lumbung beras penuh"): lambang kecukupan rezeki rumah tangga apabila dikelola bersama dengan hemat.'],
  ['Yuwana', 'Istilah Betaljemur (No. 17): selamat, teduh, dan terjaga nama baiknya walau menghadapi gosip atau fitnah.'],
  ['Lungguh', 'Istilah Betaljemur (No. 20/23): berkedudukan baik, dihormati, atau mudah memperoleh posisi & amanah.'],
  ['Gonto', 'Istilah Betaljemur (No. 16): catatan tradisi soal jarak kelahiran anak yang agak lama (ikhtiar kesehatan & doa tetap utama).'],
  ['Dana', 'Istilah Betaljemur (No. 23): kecukupan nafkah dan kemurahan hati dalam berbagi rezeki.'],
  ['Pegat', 'Istilah Betaljemur (No. 22): pengingat menjaga komunikasi & kesabaran agar terhindar dari perpecahan rumah tangga.'],
  ['Pesthi', 'Istilah Betaljemur (No. 22): rumah tangga cenderung rukun, tenteram, dan awet hingga tua.'],
  ['Tinari', 'Istilah Betaljemur (No. 22): mudah mendapat kebahagiaan dan jalan keluar dalam mencari rezeki.'],
  ['Padu', 'Istilah Betaljemur (No. 22): potensi sering berbeda pendapat ringan — obatnya saling mendengarkan tanpa meninggikan suara.'],
  ['Sujanan', 'Istilah Betaljemur (No. 22): pengingat kuat menjaga kesetiaan, keterbukaan, dan saling percaya pasangan.'],
  ['Laki-laki kasih', 'Istilah Tajul Muluk (hlm. 115): pihak suami cenderung lebih besar rasa sayang & perhatiannya kepada istri.'],
  ['Perempuan kasih', 'Istilah Tajul Muluk (hlm. 115): pihak istri cenderung lebih dalam rasa sayang & pengabdiannya kepada suami.'],
  ['Sama-sama kasih', 'Istilah Tajul Muluk (hlm. 115): kasih sayang timbal balik yang seimbang antara kedua belah pihak.'],
  ['Tiada kekal, jahat datangnya', 'Ungkapan Melayu lama Tajul Muluk (hlm. 62): peringatan agar ekstra sabar, jaga lisan, dan perbanyak doa agar rumah tangga tetap utuh.'],
  ['hamparan terbentang', 'Ungkapan Melayu lama Bintang 12 (hlm. 11): kiasan rumah tangga lapang, tenteram, dan berkecukupan rezeki.'],
  ['Masyriq', 'Bahasa Arab klasik: arah Timur (tempat Matahari terbit).'],
  ['Ekor Naga', 'Istilah arah tradisi (Tajul Muluk & Betaljemur): arah yang dinilai selaras untuk memulai langkah atau keberangkatan.'],
  ['Kepala Naga', 'Istilah arah tradisi (Tajul Muluk & Betaljemur): arah simbolis yang biasa dihindari saat memulai langkah penting.'],
  ['Maisura', 'Ketika Lima (Tajul Muluk): waktu yang dinilai lapang, tenteram, dan mendukung hajat baik.'],
  ['Bisnu', 'Ketika Lima (Tajul Muluk): waktu tenang yang cocok untuk urusan damai dan kesepakatan.'],
  ['Brahma', 'Ketika Lima (Tajul Muluk): waktu berenergi tinggi, perlu kehati-hatian agar tak terpancing emosi.'],
  ['Sri', 'Ketika Lima (Tajul Muluk): waktu yang melambangkan rezeki, keberkahan, dan kelancaran usaha.'],
  ['Kala', 'Ketika Lima (Tajul Muluk): waktu pengingat untuk ekstra waspada dan menunda langkah gegabah.'],
  ['Suhara', 'Bintang Suhara / Zohrah (Betaljemur No. 37): arah letak planet Venus simbolis dalam tradisi memilih arah akad.'],
  ['Slamet', 'Saat Ijab Betaljemur No. 35: rentang waktu terbaik yang melambangkan keselamatan & ketenangan akad.'],
  ['Rejeki', 'Saat Ijab Betaljemur No. 35: rentang waktu baik yang melambangkan kelapangan rezeki rumah tangga.'],
  ['Nau’', 'Ilmu Anwā’ Al-Bīrūnī (hlm. 351): rentang hari saat terbenamnya bintang di fajar yang oleh tradisi Arab klasik dihubungkan dengan datangnya hujan/perubahan cuaca.'],
  ['Anwā’', 'Ilmu cuaca & musim bintang Arab klasik yang dicatat lengkap oleh Al-Bīrūnī dalam Al-Āthār al-Bāqiyah (1000 M).'],
  ['Hilal Muda', 'Fase sabit awal Bulan (Waxing Crescent) ketika cahaya Bulan baru mulai tumbuh setelah ijtima’ (Bulan baru).'],
  ['Hilal Tua', 'Fase sabit akhir Bulan (Waning Crescent) menjelang akhir bulan Hijriah sebelum ijtima’ berikutnya.'],
  ['Cembung Awal', 'Fase Bulan cembung yang terus membesar menuju Purnama (Waxing Gibbous).'],
  ['Cembung Akhir', 'Fase Bulan cembung yang berangsur mengecil setelah Purnama (Waning Gibbous).'],
  ['Sidereal', 'Sistem koordinat langit berbasis bintang tetap (fixed stars) yang bebas dari pergeseran presesi 25.772 tahun.'],
  ['Tropis', 'Sistem kalender zodiak berdasarkan titik ekuinoks musim semi (21 Maret), sehingga kini bergeser ~24,2° dari bintang nyata.'],
  ['Nakshatra', '27 pembagian jalur bintang Bulan dalam astronomi Sidereal India/Veda (setiap bagian selebar 13°20′).'],
  ['Pranata Mangsa', 'Kalender musim pertanian Jawa 12 musim (365 hari solar) yang dibakukan Sri Susuhunan Pakubuwana VII (1855).'],
  ['Al-Ṣarfah', 'Manzilah #12 (bintang Denebola / β Leonis): disebut Ṣarfah ("pengubah") karena panas berbalik pergi saat terbit fajar, dan dingin pergi saat terbenam.'],
  ['Unlucky', 'Arti Sederhana: "Kurang beruntung / rawan hambatan" (dalam tabel Al-Bīrūnī hlm. 351 disebut Naḥs). Bukan berarti pasti sial atau kutukan—cukup jadikan pengingat agar lebih hati-hati, teliti, tidak tergesa-gesa, dan memperbanyak doa.'],
  ['Lucky', 'Arti Sederhana: "Beruntung / membawa kemudahan" (dalam tabel Al-Bīrūnī hlm. 351 disebut Sa‘d). Stasiun Bulan yang dinilai selaras dan mendukung ikhtiar baik Anda.'],
  ['Middling', 'Arti Sederhana: "Sedang / netral" (dalam tabel Al-Bīrūnī hlm. 351 disebut Mutawassiṭ). Tidak condong berat maupun mudah—hasilnya sangat ditentukan oleh kesungguhan usaha dan musyawarah.'],
  ['Mixed', 'Arti Sederhana: "Campuran — ada peluang sekaligus ujian" (dalam tabel Al-Bīrūnī hlm. 351 disebut Mumtazij). Ada sisi keberuntungan sekaligus hal yang perlu disikapi bijak dan sabar.'],
  // Comprehensive Audit of Ambiguous / Easily Misinterpreted Phrases Across All 4 Kitabs!
  ['sering bersuami', 'Makna Klasik Betaljemur (No. 107, adaptasi perempuan): Bukan berarti "playgirl" atau suka berganti pasangan! Dalam primbon lama, ungkapan ini menandai potensi ujian kesetiaan atau menikah lebih dari sekali (karena pisah/wafat) jika komunikasi & komitmen tidak dijaga.'],
  ['sering beristri', 'Makna Klasik Betaljemur (No. 107): Bukan berarti otomatis "playboy" atau selingkuh! Dalam primbon lama, ungkapan ini menandai potensi ujian kesetiaan atau menikah lebih dari sekali (pisah/wafat) bila kurang menjaga komunikasi & amanah rumah tangga.'],
  ['curang', 'Catatan Tafsir Betaljemur (No. 107): Bukan vonis sifat jahat, melainkan peringatan keras agar selalu menjaga kejujuran, amanah, dan menjauhi jalan pintas dalam bekerja maupun berelasi.'],
  ['pendeta', 'Arti Modern (Terjemahan Jawa Lama Betaljemur): Maksudnya ulama, guru besar, pembimbing rohani, akademisi, atau penasihat masyarakat yang dihormati.'],
  ['sering celaka/sengsara', 'Pengingat Klasik (Betaljemur No. 107): Bukan takdir buruk mutlak, melainkan anjuran ekstra hati-hati mengambil keputusan besar, menjaga keselamatan, dan memperbanyak sedekah.'],
  ['Ari-ari', 'Istilah Melayu-Jawi (Tajul Muluk hlm. 122): Area perut bagian bawah / bawah pusar (bukan plasenta bayi); pengingat menjaga kesehatan pencernaan dan organ perut bawah.'],
  ['Farajnya', 'Istilah Melayu Klasik (Tajul Muluk hlm. 122): Area organ reproduksi & saluran kemih perempuan; pengingat menjaga kebersihan serta kesehatan diri.'],
  ['Zakarnya', 'Padanan Editor (Tajul Muluk hlm. 122): Area saluran kemih & organ reproduksi laki-laki; pengingat menjaga kebersihan serta kesehatan diri.'],
  ['memicu \'ain', 'Istilah Tradisi Klasik (Bintang 12): Pandangan iri atau dengki orang lain; sikapi dengan kerendahan hati, tidak pamer berlebihan, dan rutin membaca doa perlindungan.'],
  ['pola ganjil (1–3 kali)', 'Catatan Klasik Bintang 12: Pola tradisi yang mengingatkan bahwa pernikahan pertama sering membawa ujian awal—tetap bisa awet 1× seumur hidup dengan kesabaran & musyawarah.'],
  ['ora duwe manuk', 'Pralambang Wuku Marakeh ("tidak berburung"): kiasan Jawa agar lebih kuat berpijak di basis sendiri dan menyiapkan rencana ekstra matang bila merantau jauh.'],
  ['berkulit gelap', 'Ciri simbolis naskah abad ke-19 (Kitab Bintang 12 Rumah 12): jangan dijadikan prasangka fisik/ras—cukup waspadai niat curang dari siapa pun.'],
  ['berkulit putih', 'Ciri simbolis naskah abad ke-19 (Kitab Bintang 12 Rumah 12): jangan dijadikan prasangka fisik/ras—cukup waspadai tipu daya dari siapa pun.'],
  ['orang besar', 'Arti Modern: Atasan, pimpinan lembaga, pejabat berwenang, atau tokoh berpengaruh di lingkungan Anda.'],
  ['priyayi', 'Istilah Jawa Klasik: Pegawai tinggi, kalangan terhormat, atau profesional mapan.'],
  ['tamak', 'Pengingat Klasik (Betaljemur No. 107): Anjuran melatih rasa cukup (qana‘ah) dan berbagi agar hati selalu tenang serta terhindar dari keserakahan.'],
  ['bodoh tetapi baik hati', 'Terjemahan Jawa Lama (No. 114): Maksudnya berhati polos, tulus, dan mudah percaya orang—pengingat agar tetap teliti sebelum mempercayakan urusan penting.'],
  ['suhunan', 'Istilah Jawa (No. 116): Otak hewan (pantangan simbolis tradisi); cukup sikapi sebagai pengingat pola makan sehat & seimbang.'],
  ['mandi tuk pitu', 'Tradisi Jawa (No. 116): Mandi air dari tujuh sumber mata air sebagai simbol penyucian diri; dalam Islam cukup menjaga wudhu, kebersihan, dan doa.'],
  ['kain dodod', 'Busana adat keraton Jawa; dalam tradisi No. 116 bermakna anjuran bersedekah pakaian layak pakai kepada yang membutuhkan.'],
  ['berlayar', 'Arti Modern: Perjalanan jauh, ekspedisi, atau merantau lintas daerah maupun luar negeri.'],
  ['berhuma', 'Arti Modern: Bercocok tanam, bertani, atau merintis usaha produktif baru.'],
  ['menang perang', 'Arti Modern: Unggul dalam persaingan sehat, negosiasi, atau perjuangan mempertahankan hak—bukan anjuran kekerasan.'],
  ['Dewa Batara', 'Simbol pewayangan/kearifan budaya Jawa kuno sebagai penanda karakter pekan Wuku, BUKAN sesembahan.'],
]);

/**
 * Gender-Aware Classical Text Adapter:
 * Preserves full fidelity of the 4 kitabs while adjusting male-default Javanese phrasing
 * (e.g. Betaljemur No. 107 "sering beristri") when the visitor selected Perempuan ('P'),
 * so female readers NEVER see confusing male-addressed prose!
 */
export function adaptTextForGender(text, gender = 'L') {
  const s = String(text ?? '');
  if (String(gender || 'L').toUpperCase() !== 'P') return s;
  return s
    .replace(/\bsering beristri\b/gi, (m) => (m[0] === 'S' ? 'Sering bersuami' : 'sering bersuami'))
    .replace(/\bbanyak istrinya\b/gi, 'sering bersuami')
    .replace(/\bbersama anak istri\b/gi, 'bersama suami & anak')
    .replace(/\bbelum beristri\b/gi, 'belum menikah')
    .replace(/(?<!Pria\s)\bberistri\b/gi, (m) => (m[0] === 'B' ? 'Bersuami' : 'bersuami'));
}

const ARCHAIC_LOOKUP = new Map(ARCHAIC_PHRASE_TOOLTIPS.map(([p, tip]) => [p.toLowerCase(), tip]));
const ARCHAIC_SAFE_PATTERN = new RegExp(
  `(<[^>]+>)|(?<![\\p{L}])(${ARCHAIC_PHRASE_TOOLTIPS.map(([p]) => escapeRegex(p)).sort((a, b) => b.length - a.length).join('|')})(?![\\p{L}])`,
  'giu'
);

const INLINE_SAFE_PATTERN = new RegExp(
  `(<[^>]+>)|\\b(${ALIAS_PAIRS.map((p) => escapeRegex(p.alias)).join('|')})\\b`,
  'g'
);

// EYD V / PUEBI Automatic English-Word Italicizer for Indonesian Prose (Zero False Positives on ID/Arab/Jawa!)
const ENGLISH_TERMS_EYD = Object.freeze([
  'Verifiable Credentials',
  'Stackable Digital Pathway',
  'Open Badges',
  'Grand Billboard',
  'Baked PNG',
  'Fixed Stars',
  'Waxing Crescent',
  'Waning Crescent',
  'Waxing Gibbous',
  'Waning Gibbous',
  'First Quarter',
  'Last Quarter',
  'Full Moon',
  'New Moon',
  'Unlucky',
  'Middling',
  'Lucky',
  'Mixed',
  'Astronomers',
  'Tropical',
  'Sidereal',
  'Conjunction',
  'Opposition',
  'Trine',
  'Square',
  'Sextile',
  'Whirlpool',
  'Spacewalk',
  'Offline',
  'Online',
  'Wallet',
  'Fallback',
  'Default',
  'Billboard',
  'Leaderboard',
  'Preview',
  'Heliacal',
  'By setting',
]);

const ENGLISH_EYD_SAFE_PATTERN = new RegExp(
  `(<[^>]+>)|(?<![\\p{L}])(${ENGLISH_TERMS_EYD.map(escapeRegex).sort((a, b) => b.length - a.length).join('|')})(?![\\p{L}])`,
  'giu'
);

/**
 * Wrap unmistakable English words/phrases inside Indonesian HTML text with `<em class="en-term">...</em>`
 * per EYD V rules, strictly skipping HTML tags and attribute values!
 */
export function italicizeEnglishTermsInHtml(htmlStr, { force = false } = {}) {
  const isEnDoc = !force && typeof document !== 'undefined' && document.documentElement?.lang === 'en';
  if (isEnDoc) return String(htmlStr ?? '');
  return String(htmlStr ?? '').replace(ENGLISH_EYD_SAFE_PATTERN, (match, tag, word) => {
    if (tag) return tag;
    return `<em class="en-term">${word}</em>`;
  });
}

export function annotateGlossaryHtml(plainText, opts = {}) {
  let safe = escapeHtml(plainText);
  // 1. Cyan Tooltip: classical Buruj element number-codes `(1, 5, 9)`, `(2, 6, 10)`, `(3, 7, 11)`, `(4, 8, 12)`
  safe = safe.replace(/\((1,\s*5,\s*9|2,\s*6,\s*10|3,\s*7,\s*11|4,\s*8,\s*12)\)/g, (full, nums) => {
    const norm = nums.replace(/\s+/g, ' ').trim();
    const tip = BURUJ_CODE_TOOLTIPS[norm];
    if (!tip) return full;
    return `<span class="num-code-tip" tabindex="0" data-tip="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">${full}</span>`;
  });
  // 2. Warm-Amber Tooltip: archaic / ambiguous classical phrases (e.g. "menyerang baik", "Satriya Wirang", "Waspada Klasik")
  safe = safe.replace(ARCHAIC_SAFE_PATTERN, (match, tag, phrase) => {
    if (tag) return tag;
    const tip = ARCHAIC_LOOKUP.get(String(phrase || '').toLowerCase());
    if (!tip) return match;
    return `<span class="archaic-tip" tabindex="0" data-tip="${escapeHtml(tip)}" aria-label="${escapeHtml(tip)}">${phrase}</span>`;
  });
  // 3. Emerald Clickable Glossary: math/calendar terms opening full Kamus modal (skip inside HTML tags!)
  safe = safe.replace(INLINE_SAFE_PATTERN, (match, tag, word) => {
    if (tag) return tag;
    const key = ALIAS_LOOKUP.get(String(word || '').toLowerCase());
    if (!key) return match;
    const item = GLOSSARY_BY_KEY[key];
    return `<button type="button" class="glossary-inline" data-glossary-key="${key}" title="${escapeHtml(item.short)}">${word}</button>`;
  });
  // 4. EYD V Italicization for any standalone English terms in Indonesian prose (never touches HTML tags/attributes!)
  return italicizeEnglishTermsInHtml(safe, opts);
}
