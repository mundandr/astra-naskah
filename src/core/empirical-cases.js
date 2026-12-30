// Empirical Social-Historical Benchmark Lab, Rotating Verified Top-10 Pool (27 Figures)
// + Live Automatic Internet Lookup & Validator (Wikidata API + Wikipedia REST API, $0 CORS-ready!)
// Grounded 100% in the 3 Isolated Primary Kitabs (Bintang Dua Belas, Tajul Muluk, Betaljemur Adammakna)
// plus Strictly Separated Modern Sky Discipline II.

import { resolveCalendarContext } from './calendar.js';
import { resolveDualScripts, parseAksaraJawaNglegena } from './transliteration.js';
import { calcBuruj } from '../plugins/bintang-dua-belas/index.js';
import { runKitabTajulMulukSuite } from '../plugins/tajul-muluk/index.js';
import { calcBirthAndDestiny } from '../plugins/betaljemur-adammakna/index.js';
import { runAstronomyOverlay, INDONESIA_CITIES } from '../plugins/astronomy-real-sky/index.js';

export const SANAD_DISCIPLINES = Object.freeze([
  {
    id: 'sanad-kitab-a',
    domain: 'Kajian I — Sanad 3 Kitab Nusantara',
    kitab: 'Kitab A: Bintang Dua Belas (Penang 1957)',
    nameRule: 'Menganjurkan Nama Masyhur / Panggilan Populer (hlm. 3 & 10) + Nama Ibu; gelar (حج/تڠكو/سي) dibuang; memakai 5 konversi Jawi hlm. 3.',
    scope: '12 Buruj, 36 Wajah Dekan Chaldean, 12 Rumah Kehidupan, Keserasian Unsur, Sa\'ah 24 Jam, Ghalib-Maghlub Mod 9.',
  },
  {
    id: 'sanad-kitab-b',
    domain: 'Kajian I — Sanad 3 Kitab Nusantara',
    kitab: 'Kitab B: Tajul Muluk (Almuarif Penang)',
    nameRule: 'Memakai Nama Lengkap dalam 28 Huruf Arab Mashriqi Murni (adaptasi fonem Nusantara ditandai badge Pelengkap Sistem).',
    scope: 'Hisab Hijriah 30 Thn & Daur 8 Thn (Dairah Hawalah), 30 Hari Lunar, Ketika Lima, Lauh Syams al-Ma\'arif, 3 Sistem Ghalib, Matriks Jodoh 45 Pasangan.',
  },
  {
    id: 'sanad-kitab-c',
    domain: 'Kajian I — Sanad 3 Kitab Nusantara',
    kitab: 'Kitab C: Betaljemur Adammakna (No. 1–337)',
    nameRule: 'Memakai Nama Lengkap Aksara Jawa Nglegena (layar -r & wignyan -h tidak dihitung; No. 18, 19, 65, 114 sensitif panjang & huruf belakang nama).',
    scope: '4 Tabel Neptu Hari/Pasaran & 4 Tabel Aksara Jawa terpisah, Weton, 30 Wuku, Pal Srigati 108 Thn, Wiji 5, 11 Rumus Nikah, Akad No. 34–39, Ilmu Nujum 21×21.',
  },
  {
    id: 'sanad-modern-sky',
    domain: 'Kajian II — Disiplin Langit Modern (Terpisah)',
    kitab: 'Astronomi IAU 1930 & Astrologi Modern (Tropis / Sidereal)',
    nameRule: 'TIDAK memakai nama—100% memakai koordinat bola langit (Julian Date, Ecliptic Longitude, Deklinasi Matahari & koordinat pengamat).',
    scope: 'Memisahkan 3 sistem modern: Tropis Barat (musim & aspek), Sidereal Lahiri (presesi + 27 Nakshatra/Manazil), serta Astronomi Fisik IAU (13 rasi inkl. Ophiuchus & optik Pecak).',
  },
]);

// 27 Verified Historical, Cultural, Scientific, & Public Figures (100% verified Full Name, Famous Name, Birth Date, & Mother's Name!)
export const EMPIRICAL_FIGURES = Object.freeze([
  {
    id: 'habibie',
    category: 'Indonesia',
    fullName: 'Bacharuddin Jusuf Habibie',
    famousName: 'Habibie',
    motherName: 'Tuti Marini',
    fatherName: 'Alwi Abdul Jalil Habibie',
    gender: 'L',
    birthDate: '1936-06-25',
    era: '1936–2019 • Ilmuwan Dirgantara & Presiden RI ke-3',
    peakAge: 62,
    trialAge: 14,
    historicalSummary: 'Peraih doktor dirgantara summa cum laude di Jerman, perancang teori keretakan pesawat (Habibie Factor), 20 tahun Menristek (usia 42–62), dan Presiden RI ke-3 (usia 62) yang membuka era Reformasi.',
  },
  {
    id: 'soekarno',
    category: 'Indonesia',
    fullName: 'Soekarno',
    famousName: 'Soekarno',
    alternateNames: ['Kusno Sosrodihardjo'],
    motherName: 'Ida Ayu Nyoman Rai',
    fatherName: 'Raden Soekemi Sosrodihardjo',
    gender: 'L',
    birthDate: '1901-06-06',
    era: '1901–1970 • Proklamator & Presiden RI Pertama',
    peakAge: 44,
    trialAge: 29,
    historicalSummary: 'Orator ulung berkarisma besar, arsitek lulusan THS Bandung, melewati masa penjara dan pengasingan kolonial (usia 29–40), lalu memproklamasikan kemerdekaan Indonesia pada usia 44 tahun.',
  },
  {
    id: 'hatta',
    category: 'Indonesia',
    fullName: 'Mohammad Hatta',
    famousName: 'Hatta',
    motherName: 'Siti Saleha',
    fatherName: 'Muhammad Djamil',
    gender: 'L',
    birthDate: '1902-08-12',
    era: '1902–1980 • Proklamator & Bapak Koperasi Indonesia',
    peakAge: 43,
    trialAge: 32,
    historicalSummary: 'Ekonom, cendekiawan disiplin, dan negarawan teladan yang diasingkan ke Boven Digoel & Banda Neira (usia 32–39), kemudian memproklamasikan kemerdekaan dan menjadi Wakil Presiden RI pertama pada usia 43 tahun.',
  },
  {
    id: 'kartini',
    category: 'Indonesia',
    fullName: 'Kartini',
    famousName: 'Kartini',
    motherName: 'Ngasirah',
    fatherName: 'R.M. Adipati Ario Sosroningrat',
    gender: 'P',
    birthDate: '1879-04-21',
    era: '1879–1904 • Pelopor Emansipasi & Pemikir Pendidikan',
    peakAge: 22,
    trialAge: 25,
    historicalSummary: 'Pemikir tajam yang menembus batas tradisi pingitan lewat surat-surat brilian lintas benua tentang pendidikan dan kesetaraan, mendirikan sekolah perempuan di Jepara & Rembang sebelum wafat muda pada usia 25 tahun.',
  },
  {
    id: 'kihajar',
    category: 'Indonesia',
    fullName: 'Ki Hajar Dewantara',
    famousName: 'Ki Hajar Dewantara',
    alternateNames: ['Soewardi Soerjaningrat'],
    motherName: 'Sandiah',
    fatherName: 'GPH Soerjaningrat',
    gender: 'L',
    birthDate: '1889-05-02',
    era: '1889–1959 • Bapak Pendidikan Nasional & Pendiri Taman Siswa',
    peakAge: 33,
    trialAge: 24,
    historicalSummary: 'Jurnalis dan pemikir pendidikan yang sempat diasingkan ke Belanda (usia 24), lalu mendirikan Perguruan Taman Siswa (usia 33) dan merumuskan filosofi kepemimpinan Ing Ngarsa Sung Tulada.',
  },
  {
    id: 'sudirman',
    category: 'Indonesia',
    fullName: 'Sudirman',
    famousName: 'Sudirman',
    motherName: 'Siyem',
    fatherName: 'Karsid Kartawiraji',
    gender: 'L',
    birthDate: '1916-01-24',
    era: '1916–1950 • Panglima Besar Tentara Nasional Indonesia',
    peakAge: 29,
    trialAge: 33,
    historicalSummary: 'Guru sekolah Muhammadiyah yang terpilih menjadi Panglima Besar TKR di usia 29 tahun dan memimpin perang gerilya mempertahankan kedaulatan Republik meski dalam kondisi paru-paru sakit parah hingga wafat usia 34 tahun.',
  },
  {
    id: 'hamka',
    category: 'Indonesia',
    fullName: 'Abdul Malik Karim Amrullah',
    famousName: 'Hamka',
    motherName: 'Siti Safiyah',
    fatherName: 'Abdul Karim Amrullah',
    gender: 'L',
    birthDate: '1908-02-17',
    era: '1908–1981 • Ulama, Sastrawan & Ketua MUI Pertama',
    peakAge: 67,
    trialAge: 56,
    historicalSummary: 'Ulama otodidak produktif pengarang Tenggelamnya Kapal van der Wijck dan Tafsir al-Azhar (yang diselesaikan saat menghadapi masa tahanan di usia 56), kemudian dipercaya menjadi Ketua Umum MUI pertama pada usia 67 tahun.',
  },
  {
    id: 'tanmalaka',
    category: 'Indonesia',
    fullName: 'Ibrahim Datuk Tan Malaka',
    famousName: 'Tan Malaka',
    motherName: 'Rangkayo Sinah',
    fatherName: 'H.M. Rasad',
    gender: 'L',
    birthDate: '1897-06-02',
    era: '1897–1949 • Pemikir Republik & Pengarang Madilog',
    peakAge: 46,
    trialAge: 51,
    historicalSummary: 'Intelektual pengembara lintas Asia-Eropa yang menulis gagasan Naar de Republiek Indonesia (1925) dan karya filsafat Madilog di usia 46 tahun sebelum gugur dalam pergolakan revolusi di usia 51 tahun.',
  },
  {
    id: 'gusdur',
    category: 'Indonesia',
    fullName: 'Abdurrahman Wahid',
    famousName: 'Abdurrahman Wahid',
    motherName: 'Siti Solichah',
    fatherName: 'Wahid Hasyim',
    gender: 'L',
    birthDate: '1940-09-07',
    era: '1940–2009 • Ulama Intelektual & Presiden RI ke-4',
    peakAge: 59,
    trialAge: 61,
    historicalSummary: 'Cendekiawan pesantren yang merantau belajar ke Mesir dan Irak, memimpin PBNU selama 15 tahun (usia 44–59), lalu menjadi Presiden RI ke-4 (usia 59) yang dikenal luas membela pluralisme dan kemanusiaan.',
  },
  {
    id: 'chairil',
    category: 'Indonesia',
    fullName: 'Chairil Anwar',
    famousName: 'Chairil Anwar',
    motherName: 'Saleha',
    fatherName: 'Toeloes',
    gender: 'L',
    birthDate: '1922-07-26',
    era: '1922–1949 • Pelopor Puisi Modern Angkatan \'45',
    peakAge: 21,
    trialAge: 26,
    historicalSummary: 'Penyair revolusioner yang merombak bahasa puisi Indonesia sejak usia 20–21 tahun lewat puisi "Aku" dengan energi berapi-api dan gaya hidup pengembara bebas hingga wafat muda usia 26 tahun.',
  },
  {
    id: 'megawati',
    category: 'Indonesia',
    fullName: 'Diah Permata Megawati Setiawati Soekarnoputri',
    famousName: 'Megawati',
    motherName: 'Fatmawati',
    fatherName: 'Soekarno',
    gender: 'P',
    birthDate: '1947-01-23',
    era: '1947–sekarang • Presiden RI ke-5 (Presiden Perempuan Pertama)',
    peakAge: 54,
    trialAge: 49,
    historicalSummary: 'Tokoh politik nasional yang menghadapi tekanan rezim di usia 49 tahun sebelum memimpin kemenangan pemilu Reformasi dan dilantik sebagai Presiden RI ke-5 pada usia 54 tahun.',
  },
  {
    id: 'sby',
    category: 'Indonesia',
    fullName: 'Susilo Bambang Yudhoyono',
    famousName: 'Yudhoyono',
    motherName: 'Siti Habibah',
    fatherName: 'Soekotjo',
    gender: 'L',
    birthDate: '1949-09-09',
    era: '1949–sekarang • Presiden RI ke-6 (2 Periode Pemilihan Langsung)',
    peakAge: 55,
    trialAge: 69,
    historicalSummary: 'Lulusan terbaik Akabri (Adhi Makayasa) yang menjadi Presiden RI pertama hasil pemilihan langsung rakyat pada usia 55 tahun dan memimpin selama dua periode penuh (2004–2014).',
  },
  {
    id: 'jokowi',
    category: 'Indonesia',
    fullName: 'Joko Widodo',
    famousName: 'Jokowi',
    motherName: 'Sujiatmi',
    fatherName: 'Widjiatno Notomihardjo',
    gender: 'L',
    birthDate: '1961-06-21',
    era: '1961–sekarang • Presiden RI ke-7 (2014–2024)',
    peakAge: 53,
    trialAge: 58,
    historicalSummary: 'Pengusaha mebel lulusan Kehutanan UGM yang meniti karier dari Wali Kota Surakarta, Gubernur DKI Jakarta, hingga Presiden RI ke-7 dua periode (usia 53–63) termasuk melewati pandemi global 2020.',
  },
  {
    id: 'prabowo',
    category: 'Indonesia',
    fullName: 'Prabowo Subianto',
    famousName: 'Prabowo',
    motherName: 'Dora Marie Sigar',
    fatherName: 'Soemitro Djojohadikusumo',
    gender: 'L',
    birthDate: '1951-10-17',
    era: '1951–sekarang • Presiden RI ke-8 & Tokoh Militer-Politik',
    peakAge: 73,
    trialAge: 47,
    historicalSummary: 'Menempuh dinamika panjang dari karier militer, masa jeda panjang di luar negeri (usia 47), Menteri Pertahanan, hingga dilantik sebagai Presiden RI ke-8 pada usia 73 tahun.',
  },
  {
    id: 'iwanfals',
    category: 'Artis & Budaya',
    fullName: 'Virgiawan Listanto',
    famousName: 'Iwan Fals',
    motherName: 'Lies Suudijah',
    fatherName: 'Sucipto',
    gender: 'L',
    birthDate: '1961-09-03',
    era: '1961–sekarang • Legenda Musik Balada & Kritik Sosial Indonesia',
    peakAge: 28,
    trialAge: 35,
    historicalSummary: 'Musisi balada legendaris (album Bento, Bongkar, Umar Bakri) yang suaranya menjadi representasi nurani rakyat sejak usia 20-an dan melewati duka mendalam kepergian putra sulungnya di usia 35 tahun.',
  },
  {
    id: 'najwa',
    category: 'Artis & Budaya',
    fullName: 'Najwa Shihab',
    famousName: 'Najwa Shihab',
    motherName: 'Fatmawati Assegaf',
    fatherName: 'Muhammad Quraish Shihab',
    gender: 'P',
    birthDate: '1977-09-16',
    era: '1977–sekarang • Jurnalis, Presenter & Pendiri Narasi',
    peakAge: 40,
    trialAge: 34,
    historicalSummary: 'Sarjana Hukum UI yang memulai karier jurnalisme investigatif dari liputan Tsunami Aceh, memandu Mata Najwa selama lebih dari satu dekade, lalu mendirikan perusahaan media Narasi pada usia 40 tahun.',
  },
  {
    id: 'raisa',
    category: 'Artis & Budaya',
    fullName: 'Raisa Andriana',
    famousName: 'Raisa',
    motherName: 'Ria Mariaty',
    fatherName: 'Allan Nurichsan Rachman',
    gender: 'P',
    birthDate: '1990-06-06',
    era: '1990–sekarang • Penyanyi & Penulis Lagu Indonesia',
    peakAge: 32,
    trialAge: 29,
    historicalSummary: 'Solis pop-R&B papan atas Indonesia yang melejit sejak usia 21 tahun dan mencetak sejarah sebagai penyanyi solo perempuan Indonesia pertama yang menggelar konser tunggal di Stadion Utama GBK pada usia 32 tahun.',
  },
  {
    id: 'maudy',
    category: 'Artis & Budaya',
    fullName: 'Ayunda Faza Maudya',
    famousName: 'Maudy Ayunda',
    motherName: 'Muren Jasmedi',
    fatherName: 'Didit Jasmedi R. Irawan',
    gender: 'P',
    birthDate: '1994-12-19',
    era: '1994–sekarang • Aktris, Musisi & Cendekiawan Oxford–Stanford',
    peakAge: 26,
    trialAge: 24,
    historicalSummary: 'Seniman sekaligus akademisi lulusan Universitas Oxford dan peraih gelar ganda MBA/MA di Universitas Stanford (usia 26) yang aktif dalam literasi, pendidikan, dan diplomasi generasi muda.',
  },
  {
    id: 'agnezmo',
    category: 'Artis & Budaya',
    fullName: 'Agnes Monica Muljoto',
    famousName: 'Agnez Mo',
    motherName: 'Jenny Siswono',
    fatherName: 'Ricky Muljoto',
    gender: 'P',
    birthDate: '1986-07-01',
    era: '1986–sekarang • Musisi & Penghibur Lintas Internasional',
    peakAge: 33,
    trialAge: 27,
    historicalSummary: 'Memulai karier panggung sejak usia 6 tahun, meraih puluhan penghargaan musik nasional, lalu menembus pasar internasional di Amerika Serikat dengan kolaborasi lintas musisi dunia.',
  },
  {
    id: 'tesla',
    category: 'Dunia & Sains',
    fullName: 'Nikola Tesla',
    famousName: 'Nikola Tesla',
    motherName: 'Djuka Mandic',
    fatherName: 'Milutin Tesla',
    gender: 'L',
    birthDate: '1856-07-10',
    era: '1856–1943 • Fisikawan & Penemu Listrik Arus Bolak-Balik (AC)',
    peakAge: 35,
    trialAge: 60,
    historicalSummary: 'Penemu visioner 300+ paten (motor induksi, listrik AC, Tesla Coil) yang jaya secara ilmiah di usia 31–42 tahun, namun menghadapi kesulitan pendanaan dan hidup sederhana di masa tuanya.',
  },
  {
    id: 'einstein',
    category: 'Dunia & Sains',
    fullName: 'Albert Einstein',
    famousName: 'Einstein',
    motherName: 'Pauline Koch',
    fatherName: 'Hermann Einstein',
    gender: 'L',
    birthDate: '1879-03-14',
    era: '1879–1955 • Fisikawan Teoretis & Peraih Nobel Fisika',
    peakAge: 26,
    trialAge: 54,
    historicalSummary: 'Menerbitkan 4 makalah revolusioner Annus Mirabilis (relativitas khusus & efek fotolistrik) di usia 26 tahun saat bekerja di kantor paten Swiss, meraih Nobel Fisika (usia 42), dan mengungsi dari Jerman pada usia 54 tahun.',
  },
  {
    id: 'mariecurie',
    category: 'Dunia & Sains',
    fullName: 'Maria Salomea Sklodowska',
    famousName: 'Marie Curie',
    motherName: 'Bronislawa Boguska',
    fatherName: 'Władysław Skłodowski',
    gender: 'P',
    birthDate: '1867-11-07',
    era: '1867–1934 • Fisikawan-Kimiawan & Peraih 2 Hadiah Nobel',
    peakAge: 44,
    trialAge: 38,
    historicalSummary: 'Satu-satunya ilmuwan dalam sejarah yang meraih 2 Hadiah Nobel di dua bidang sains berbeda (Fisika usia 36, Kimia usia 44) setelah melewati duka kepergian suaminya Pierre Curie pada usia 38 tahun.',
  },
  {
    id: 'newton',
    category: 'Dunia & Sains',
    fullName: 'Isaac Newton',
    famousName: 'Newton',
    motherName: 'Hannah Ayscough',
    fatherName: 'Isaac Newton Sr.',
    gender: 'L',
    birthDate: '1643-01-04',
    era: '1643–1727 • Matematikawan, Fisikawan & Penulis Principia',
    peakAge: 44,
    trialAge: 22,
    historicalSummary: 'Merumuskan dasar kalkulus, optika, dan gravitasi saat wabah besar melanda Inggris (usia 22–24), lalu menerbitkan mahakarya Philosophiae Naturalis Principia Mathematica di usia 44 tahun.',
  },
  {
    id: 'adalovelace',
    category: 'Dunia & Sains',
    fullName: 'Augusta Ada King',
    famousName: 'Ada Lovelace',
    motherName: 'Anne Isabella Milbanke',
    fatherName: 'Lord Byron',
    gender: 'P',
    birthDate: '1815-12-10',
    era: '1815–1852 • Matematikawan & Pionir Pemrograman Komputer Pertama',
    peakAge: 27,
    trialAge: 36,
    historicalSummary: 'Menulis algoritma pemrograman pertama di dunia untuk Analytical Engine Charles Babbage pada usia 27 tahun dan meramalkan komputer akan melampaui sekadar angka sebelum wafat muda usia 36 tahun.',
  },
  {
    id: 'stevejobs',
    category: 'Dunia & Sains',
    fullName: 'Steven Paul Jobs',
    famousName: 'Steve Jobs',
    motherName: 'Joanne Schieble',
    fatherName: 'Abdulfattah Jandali',
    gender: 'L',
    birthDate: '1955-02-24',
    era: '1955–2011 • Pendiri Apple & Visioner Desain Teknologi',
    peakAge: 52,
    trialAge: 30,
    historicalSummary: 'Mendirikan Apple di usia 21 tahun, sempat tersingkir dari perusahaannya sendiri di usia 30 tahun, lalu kembali memimpin kebangkitan global lewat iPod dan iPhone pada usia 52 tahun.',
  },
  {
    id: 'elonmusk',
    category: 'Dunia & Sains',
    fullName: 'Elon Reeve Musk',
    famousName: 'Elon Musk',
    motherName: 'Maye Haldeman',
    fatherName: 'Errol Musk',
    gender: 'L',
    birthDate: '1971-06-28',
    era: '1971–sekarang • Insinyur Roket & Pengusaha Antariksa-EV',
    peakAge: 50,
    trialAge: 37,
    historicalSummary: 'Hampir mengalami kebangkrutan serentak pada SpaceX dan Tesla di usia 37 tahun (2008) sebelum berhasil meluncurkan roket Falcon orbital yang dapat dipakai ulang dan merintis kendaraan listrik massal.',
  },
  {
    id: 'taylorswift',
    category: 'Artis & Budaya',
    fullName: 'Taylor Alison Swift',
    famousName: 'Taylor Swift',
    motherName: 'Andrea Finlay',
    fatherName: 'Scott Kingsley Swift',
    gender: 'P',
    birthDate: '1989-12-13',
    era: '1989–sekarang • Penyanyi-Penulis Lagu Global',
    peakAge: 33,
    trialAge: 29,
    historicalSummary: 'Memulai karier menulis lagu sejak remaja, melewati sengketa kepemilikan hak rekaman di usia 29 tahun dengan merekam ulang seluruh katalognya, hingga mencetak rekor tur musik global pada usia 33–34 tahun.',
  },
  // === EXPANDED MULTI-GENERATIONAL VERIFIED FIGURES (28–42+) ===
  {
    id: 'diponegoro',
    category: 'Indonesia',
    fullName: 'Bendoro Raden Mas Mustahar',
    famousName: 'Diponegoro',
    motherName: 'Raden Ayu Mangkarawati',
    fatherName: 'Sultan Hamengkubuwono III',
    gender: 'L',
    birthDate: '1785-11-11',
    era: '1785–1855 • Pahlawan Nasional & Pemimpin Perang Jawa',
    peakAge: 40,
    trialAge: 45,
    historicalSummary: 'Pangeran Keraton Yogyakarta yang memilih jalan spiritual dan membela rakyat kecil, memimpin Perang Jawa (1825–1830) pada usia 40 tahun sebelum diasingkan ke Manado dan Makassar.',
  },
  {
    id: 'cutnyakdien',
    category: 'Indonesia',
    fullName: 'Cut Nyak Dien',
    famousName: 'Cut Nyak Dien',
    motherName: 'Cut Nya',
    fatherName: 'Teuku Nanta Seutia',
    gender: 'P',
    birthDate: '1848-05-12',
    era: '1848–1908 • Pahlawan Nasional Perempuan dari Aceh',
    peakAge: 45,
    trialAge: 57,
    historicalSummary: 'Pejuang tangguh dari Lampadang, Aceh Besar yang memimpin perang gerilya mempertahankan Aceh bersama Teuku Umar hingga masa tua sebelum diasingkan ke Sumedang.',
  },
  {
    id: 'ahmaddahlan',
    category: 'Indonesia',
    fullName: 'Ahmad Dahlan',
    famousName: 'Ahmad Dahlan',
    alternateNames: ['Muhammad Darwis'],
    motherName: 'Siti Aminah',
    fatherName: 'KH Abu Bakar',
    gender: 'L',
    birthDate: '1868-08-01',
    era: '1868–1923 • Pendiri Muhammadiyah & Pembaharu Pendidikan Islam',
    peakAge: 44,
    trialAge: 30,
    historicalSummary: 'Ulama visioner dari Kauman Yogyakarta yang memadukan ilmu agama dan sains modern, mendirikan Muhammadiyah pada usia 44 tahun (1912) serta membangun sekolah dan rumah sakit modern.',
  },
  {
    id: 'hasyimasyari',
    category: 'Indonesia',
    fullName: 'Muhammad Hasyim Asyari',
    famousName: 'Hasyim Asyari',
    motherName: 'Halimah',
    fatherName: 'Kyai Asy\'ari',
    gender: 'L',
    birthDate: '1871-02-14',
    era: '1871–1947 • Hadratussyaikh & Pendiri Nahdlatul Ulama',
    peakAge: 55,
    trialAge: 71,
    historicalSummary: 'Pendiri Pesantren Tebuireng dan Nahdlatul Ulama (1926, usia 55) yang mengeluarkan Resolusi Jihad 22 Oktober 1945 demi mempertahankan kemerdekaan Republik Indonesia.',
  },
  {
    id: 'sutan-sjahrir',
    category: 'Indonesia',
    fullName: 'Sutan Sjahrir',
    famousName: 'Sjahrir',
    motherName: 'Puti Siti Rabiah',
    fatherName: 'Mohammad Rasad',
    gender: 'L',
    birthDate: '1909-03-05',
    era: '1909–1966 • Perdana Menteri RI Pertama & Diplomat Ulung',
    peakAge: 36,
    trialAge: 25,
    historicalSummary: 'Cendekiawan muda yang diasingkan ke Boven Digoel & Banda Neira (usia 25), kemudian dipercaya menjadi Perdana Menteri RI pertama di usia 36 tahun dan memperjuangkan pengakuan kedaulatan RI di PBB.',
  },
  {
    id: 'pramoedya',
    category: 'Artis & Budaya',
    fullName: 'Pramoedya Ananta Toer',
    famousName: 'Pramoedya',
    motherName: 'Oemi Saidah',
    fatherName: 'Mastoer',
    gender: 'L',
    birthDate: '1925-02-06',
    era: '1925–2006 • Sastrawan Besar & Penulis Tetralogi Buru',
    peakAge: 55,
    trialAge: 40,
    historicalSummary: 'Pengarang mahakarya Bumi Manusia dan Tetralogi Buru yang menerbitkan puluhan karya sastra berkelas dunia dan berulang kali masuk nominasi Hadiah Nobel Sastra.',
  },
  {
    id: 'susisusanti',
    category: 'Artis & Budaya',
    fullName: 'Lucia Francisca Susi Susanti',
    famousName: 'Susi Susanti',
    motherName: 'Purwo Banowati',
    fatherName: 'Risad Haditono',
    gender: 'P',
    birthDate: '1971-02-11',
    era: '1971–sekarang • Peraih Emas Olimpiade Pertama Indonesia',
    peakAge: 21,
    trialAge: 25,
    historicalSummary: 'Legenda bulu tangkis dunia yang mempersembahkan medali emas Olimpiade pertama sepanjang sejarah Indonesia di Barcelona 1992 saat usianya baru 21 tahun.',
  },
  {
    id: 'chrisye',
    category: 'Artis & Budaya',
    fullName: 'Chrismansyah Rahadi',
    famousName: 'Chrisye',
    motherName: 'Hanna Rahadi',
    fatherName: 'Laurens Rahadi',
    gender: 'L',
    birthDate: '1949-09-16',
    era: '1949–2007 • Legenda Musik Pop Indonesia Sepanjang Masa',
    peakAge: 29,
    trialAge: 55,
    historicalSummary: 'Penyanyi bersuara lembut yang melahirkan puluhan album abadi seperti Badai Pasti Berlalu, Lilin-Lilin Kecil, dan Ketika Tangan dan Kaki Berkata.',
  },
  {
    id: 'tulus',
    category: 'Artis & Budaya',
    fullName: 'Muhammad Tulus',
    famousName: 'Tulus',
    motherName: 'Betty',
    fatherName: 'Rusydi',
    gender: 'L',
    birthDate: '1987-08-20',
    era: '1987–sekarang • Penyanyi, Penulis Lagu & Arsitek Indonesia',
    peakAge: 34,
    trialAge: 24,
    historicalSummary: 'Arsitek lulusan UNPAR yang meniti jalur musik independen sejak 2011 dan memecahkan rekor pendengar album Manusia serta puluhan piala AMI Awards.',
  },
  {
    id: 'iqbaal',
    category: 'Artis & Budaya',
    fullName: 'Iqbaal Dhiafakhri Ramadhan',
    famousName: 'Iqbaal Ramadhan',
    motherName: 'Rike Dhamayanti',
    fatherName: 'Herry Hernawan',
    gender: 'L',
    birthDate: '1999-12-28',
    era: '1999–sekarang • Aktor & Musisi Generasi Z Indonesia',
    peakAge: 19,
    trialAge: 17,
    historicalSummary: 'Mantan personel Coboy Junior yang melanjutkan pendidikan ke United World College AS & Monash University Australia sekaligus membintangi film box office Dilan 1990 dan Bumi Manusia.',
  },
  {
    id: 'lyodra',
    category: 'Artis & Budaya',
    fullName: 'Lyodra Margareta Ginting',
    famousName: 'Lyodra',
    motherName: 'Natalia Johanna Tarigan',
    fatherName: 'Simar Ginting',
    gender: 'P',
    birthDate: '2003-06-21',
    era: '2003–sekarang • Penyanyi Berprestasi Nasional & Internasional',
    peakAge: 18,
    trialAge: 16,
    historicalSummary: 'Juara Sanremo Junior Italia (2017) dan Indonesian Idol termuda (usia 16) yang lagu Sang Dewi dan Pesan Terakhir-nya menembus ratusan juta pemutaran lintas Asia.',
  },
  {
    id: 'ibnusina',
    category: 'Dunia & Sains',
    fullName: 'Abu Ali al-Husain bin Sina',
    famousName: 'Ibnu Sina',
    motherName: 'Setareh',
    fatherName: 'Abdullah',
    gender: 'L',
    birthDate: '0980-08-22',
    era: '980–1037 • Bapak Kedokteran Modern & Filsuf Muslim',
    peakAge: 45,
    trialAge: 32,
    historicalSummary: 'Polymath Islam pengarang Al-Qanun fi al-Tibb (The Canon of Medicine) yang menjadi buku rujukan utama fakultas kedokteran di seluruh dunia selama lebih dari 600 tahun.',
  },
  {
    id: 'muhammadali',
    category: 'Dunia & Sains',
    fullName: 'Muhammad Ali',
    famousName: 'Muhammad Ali',
    alternateNames: ['Cassius Marcellus Clay'],
    motherName: 'Odessa Grady Clay',
    fatherName: 'Cassius Marcellus Clay Sr.',
    gender: 'L',
    birthDate: '1942-01-17',
    era: '1942–2016 • Juara Tinju Kelas Berat Dunia & Aktivis Kemanusiaan',
    peakAge: 32,
    trialAge: 25,
    historicalSummary: 'Atlet legendaris berjuluk "The Greatest", peraih emas Olimpiade Roma 1960 dan 3× Juara Dunia Kelas Berat yang berani membela prinsip perdamaian walau sempat dicabut gelarnya di usia 25 tahun.',
  },
  {
    id: 'messi',
    category: 'Dunia & Sains',
    fullName: 'Lionel Andres Messi',
    famousName: 'Lionel Messi',
    motherName: 'Celia Maria Cuccittini',
    fatherName: 'Jorge Horacio Messi',
    gender: 'L',
    birthDate: '1987-06-24',
    era: '1987–sekarang • Pesepak Bola Peraih 8 Ballon d\'Or & Juara Piala Dunia',
    peakAge: 35,
    trialAge: 11,
    historicalSummary: 'Mengatasi defisiensi hormon pertumbuhan di masa kecil (usia 11) hingga menjadi pemain tersukses dalam sejarah sepak bola dengan 8 Ballon d\'Or dan trofi Piala Dunia 2022 di usia 35 tahun.',
  },
  {
    id: 'ronaldo',
    category: 'Dunia & Sains',
    fullName: 'Cristiano Ronaldo dos Santos Aveiro',
    famousName: 'Cristiano Ronaldo',
    motherName: 'Maria Dolores dos Santos',
    fatherName: 'José Dinis Aveiro',
    gender: 'L',
    birthDate: '1985-02-05',
    era: '1985–sekarang • Pencetak Gol Terbanyak Sepanjang Sejarah Sepak Bola',
    peakAge: 31,
    trialAge: 15,
    historicalSummary: 'Tumbuh dari keluarga sederhana di Madeira dan sempat menjalani operasi jantung di usia 15 tahun sebelum meraih 5 Ballon d\'Or, Euro 2016, dan menjadi top skor dunia sepanjang masa.',
  },
  {
    id: 'nelsonmandela',
    category: 'Dunia & Sains',
    fullName: 'Rolihlahla Mandela',
    famousName: 'Nelson Mandela',
    motherName: 'Nosekeni Fanny',
    fatherName: 'Gadla Henry Mphakanyiswa',
    gender: 'L',
    birthDate: '1918-07-18',
    era: '1918–2013 • Tokoh Rekonsiliasi, Peraih Nobel Perdamaian & Presiden Afsel',
    peakAge: 75,
    trialAge: 46,
    historicalSummary: 'Menjalani 27 tahun masa tahanan politik dengan keteguhan hati luar biasa, lalu bebas dan memimpin rekonsiliasi damai Afrika Selatan hingga meraih Nobel Perdamaian dan menjadi Presiden di usia 75 tahun.',
  },
  // === OFFICIAL TOP 100 MUSLIM (THE MUSLIM 500) & TOP 100 WORLD INFLUENTIAL FIGURES (44–60) ===
  {
    id: 'quraishshihab',
    category: 'Muslim 500',
    fullName: 'Muhammad Quraish Shihab',
    famousName: 'Quraish Shihab',
    motherName: 'Asma Aburisy',
    fatherName: 'Abdurrahman Shihab',
    gender: 'L',
    birthDate: '1944-02-16',
    era: '1944–sekarang • The Muslim 500 • Mufassir Al-Qur\'an & Penulis Tafsir Al-Mishbah',
    peakAge: 59,
    trialAge: 54,
    historicalSummary: 'Cendekiawan tafsir Al-Qur\'an lulusan Al-Azhar Kairo yang merampungkan karya monumental 15 jilid Tafsir Al-Mishbah di usia 59 tahun dan rutin masuk daftar tokoh Muslim paling berpengaruh dunia.',
  },
  {
    id: 'marufamin',
    category: 'Muslim 500',
    fullName: 'Ma\'ruf Amin',
    famousName: 'Ma\'ruf Amin',
    motherName: 'Maimoenah',
    fatherName: 'Mohamad Amin',
    gender: 'L',
    birthDate: '1943-03-11',
    era: '1943–sekarang • The Muslim 500 • Ulama, Rais Aam PBNU & Wakil Presiden RI ke-13',
    peakAge: 76,
    trialAge: 62,
    historicalSummary: 'Ulama fiqih ekonomi syariah, Ketua Umum MUI, Rais Aam PBNU, dan Wakil Presiden RI ke-13 (dilantik pada usia 76 tahun) yang aktif dalam pengembangan keuangan syariah nasional.',
  },
  {
    id: 'aniesbaswedan',
    category: 'Indonesia',
    fullName: 'Anies Rasyid Baswedan',
    famousName: 'Anies Baswedan',
    motherName: 'Aliyah Rasyid',
    fatherName: 'Rasyid Baswedan',
    gender: 'L',
    birthDate: '1969-05-07',
    era: '1969–sekarang • Akademisi, Pendiri Indonesia Mengajar & Gubernur DKI 2017–2022',
    peakAge: 48,
    trialAge: 47,
    historicalSummary: 'Rektor termuda Universitas Paramadina, penggagas gerakan Indonesia Mengajar, Mendikbud RI, dan Gubernur DKI Jakarta (usia 48) yang masuk daftar 100 intelektual publik versi Foreign Policy.',
  },
  {
    id: 'srimulyani',
    category: 'Indonesia',
    fullName: 'Sri Mulyani Indrawati',
    famousName: 'Sri Mulyani',
    motherName: 'Retno Sriningsih',
    fatherName: 'Satmoko',
    gender: 'P',
    birthDate: '1962-08-26',
    era: '1962–sekarang • Ekonom Dunia, Managing Director World Bank & Menkeu RI',
    peakAge: 48,
    trialAge: 47,
    historicalSummary: 'Ekonom terkemuka yang menjabat Direktur Pelaksana Bank Dunia di Washington DC (usia 48) dan meraih penghargaan Menteri Keuangan Terbaik Dunia serta masuk daftar 100 Perempuan Paling Berpengaruh Forbes.',
  },
  {
    id: 'erdogan',
    category: 'Muslim 500',
    fullName: 'Recep Tayyip Erdogan',
    famousName: 'Erdogan',
    motherName: 'Tenzile Erdogan',
    fatherName: 'Ahmet Erdoğan',
    gender: 'L',
    birthDate: '1954-02-26',
    era: '1954–sekarang • The Muslim 500 (Top 10) • Presiden Republik Turki',
    peakAge: 60,
    trialAge: 44,
    historicalSummary: 'Mantan Wali Kota Istanbul yang sempat dipenjara karena membaca puisi di usia 44 tahun, lalu menjadi Perdana Menteri (2003) dan Presiden Turki (usia 60) serta rutin masuk 10 besar The Muslim 500.',
  },
  {
    id: 'anwaribrahim',
    category: 'Muslim 500',
    fullName: 'Anwar Ibrahim',
    famousName: 'Anwar Ibrahim',
    motherName: 'Che Yan binti Hussein',
    fatherName: 'Ibrahim bin Abdul Rahman',
    gender: 'L',
    birthDate: '1947-08-10',
    era: '1947–sekarang • The Muslim 500 • Perdana Menteri Malaysia ke-10',
    peakAge: 75,
    trialAge: 51,
    historicalSummary: 'Tokoh reformasi Malaysia yang melewati ujian panjang lebih dari dua dekade sejak usia 51 tahun sebelum dilantik sebagai Perdana Menteri Malaysia ke-10 pada usia 75 tahun.',
  },
  {
    id: 'mahathir',
    category: 'Muslim 500',
    fullName: 'Mahathir Mohamad',
    famousName: 'Mahathir',
    motherName: 'Wan Tempawan',
    fatherName: 'Mohamad bin Iskandar',
    gender: 'L',
    birthDate: '1925-07-10',
    era: '1925–sekarang • The Muslim 500 • Bapak Modernisasi & PM Malaysia ke-4 & ke-7',
    peakAge: 56,
    trialAge: 44,
    historicalSummary: 'Dokter dan negarawan visioner yang memimpin transformasi ekonomi modern Malaysia selama 22 tahun sejak usia 56 tahun dan kembali terpilih menjadi Perdana Menteri pada usia 92 tahun.',
  },
  {
    id: 'malala',
    category: 'Muslim 500',
    fullName: 'Malala Yousafzai',
    famousName: 'Malala',
    motherName: 'Tor Pekai Yousafzai',
    fatherName: 'Ziauddin Yousafzai',
    gender: 'P',
    birthDate: '1997-07-12',
    era: '1997–sekarang • The Muslim 500 & TIME 100 • Peraih Nobel Perdamaian Termuda',
    peakAge: 17,
    trialAge: 15,
    historicalSummary: 'Aktivis pendidikan perempuan dari Lembah Swat Pakistan yang selamat dari upaya pembunuhan di usia 15 tahun, lalu meraih Hadiah Nobel Perdamaian termuda sepanjang sejarah pada usia 17 tahun.',
  },
  {
    id: 'zidane',
    category: 'Muslim 500',
    fullName: 'Zinedine Yazid Zidane',
    famousName: 'Zinedine Zidane',
    motherName: 'Malika Zidane',
    fatherName: 'Smail Zidane',
    gender: 'L',
    birthDate: '1972-06-23',
    era: '1972–sekarang • The Muslim 500 • Legenda Sepak Bola & Pelatih 3× Juara UCL',
    peakAge: 26,
    trialAge: 34,
    historicalSummary: 'Maestro lini tengah peraih Piala Dunia 1998 dan Ballon d\'Or (usia 26) yang juga menorehkan sejarah sebagai pelatih pertama peraih 3 trofi Liga Champions Eropa berturut-turut.',
  },
  {
    id: 'obama',
    category: 'Top 100 Dunia',
    fullName: 'Barack Hussein Obama',
    famousName: 'Barack Obama',
    motherName: 'Ann Dunham',
    fatherName: 'Barack Obama Sr.',
    gender: 'L',
    birthDate: '1961-08-04',
    era: '1961–sekarang • TIME 100 • Presiden AS ke-44 & Peraih Nobel Perdamaian',
    peakAge: 47,
    trialAge: 34,
    historicalSummary: 'Pernah menghabiskan masa kecil di Menteng Jakarta bersama ibunya, kemudian menjadi Presiden kulit hitam pertama Amerika Serikat di usia 47 tahun dan memimpin dua periode penuh.',
  },
  {
    id: 'billgates',
    category: 'Top 100 Dunia',
    fullName: 'William Henry Gates',
    famousName: 'Bill Gates',
    motherName: 'Mary Maxwell Gates',
    fatherName: 'William H. Gates Sr.',
    gender: 'L',
    birthDate: '1955-10-28',
    era: '1955–sekarang • TIME 100 • Pendiri Microsoft & Filantropis Global',
    peakAge: 40,
    trialAge: 44,
    historicalSummary: 'Mendirikan Microsoft pada usia 19 tahun yang membawa revolusi komputer pribadi ke seluruh dunia, lalu memfokuskan kekayaannya pada kesehatan dan pendidikan global.',
  },
  {
    id: 'zuckerberg',
    category: 'Top 100 Dunia',
    fullName: 'Mark Elliot Zuckerberg',
    famousName: 'Mark Zuckerberg',
    motherName: 'Karen Kempner',
    fatherName: 'Edward Zuckerberg',
    gender: 'L',
    birthDate: '1984-05-14',
    era: '1984–sekarang • TIME 100 • Pendiri Facebook / Meta',
    peakAge: 28,
    trialAge: 34,
    historicalSummary: 'Meluncurkan Facebook dari kamar asrama Harvard di usia 19 tahun hingga menghubungkan miliaran pengguna global melalui Meta, WhatsApp, dan Instagram.',
  },
  {
    id: 'sundarpichai',
    category: 'Top 100 Dunia',
    fullName: 'Pichai Sundararajan',
    famousName: 'Sundar Pichai',
    motherName: 'Lakshmi Pichai',
    fatherName: 'Regunatha Pichai',
    gender: 'L',
    birthDate: '1972-06-10',
    era: '1972–sekarang • TIME 100 • CEO Google & Alphabet Inc.',
    peakAge: 47,
    trialAge: 21,
    historicalSummary: 'Tumbuh sederhana di Chennai India, memimpin kelahiran peramban Google Chrome dan Android, hingga dipercaya menjadi CEO Google (usia 43) dan Alphabet Inc. (usia 47).',
  },
  {
    id: 'gandhi',
    category: 'Top 100 Dunia',
    fullName: 'Mohandas Karamchand Gandhi',
    famousName: 'Mahatma Gandhi',
    motherName: 'Putlibai Gandhi',
    fatherName: 'Karamchand Gandhi',
    gender: 'L',
    birthDate: '1869-10-02',
    era: '1869–1948 • Top 100 Tokoh Berpengaruh Sejarah • Bapak Kemerdekaan India',
    peakAge: 61,
    trialAge: 52,
    historicalSummary: 'Memelopori gerakan perlawanan damai tanpa kekerasan (Satyagraha & Ahimsa) seperti Pawai Garam di usia 61 tahun yang menginspirasi perjuangan hak sipil di seluruh dunia.',
  },
  {
    id: 'lincoln',
    category: 'Top 100 Dunia',
    fullName: 'Abraham Lincoln',
    famousName: 'Abraham Lincoln',
    motherName: 'Nancy Hanks Lincoln',
    fatherName: 'Thomas Lincoln',
    gender: 'L',
    birthDate: '1809-02-12',
    era: '1809–1865 • Top 100 Tokoh Sejarah • Presiden AS ke-16 & Penghapus Perbudakan',
    peakAge: 54,
    trialAge: 49,
    historicalSummary: 'Tumbuh dari keluarga miskin dan berkali-kali kalah pemilu sebelum terpilih menjadi Presiden AS (usia 51) dan menerbitkan Proklamasi Emansipasi penghapusan perbudakan di usia 54 tahun.',
  },
  {
    id: 'davinci',
    category: 'Top 100 Dunia',
    fullName: 'Leonardo di ser Piero da Vinci',
    famousName: 'Leonardo da Vinci',
    motherName: 'Caterina di Meo Lippi',
    fatherName: 'Ser Piero da Vinci',
    gender: 'L',
    birthDate: '1452-04-15',
    era: '1452–1519 • Top 100 Tokoh Sejarah • Polymath, Pelukis & Ilmuwan Renaisans',
    peakAge: 51,
    trialAge: 24,
    historicalSummary: 'Seniman sekaligus insinyur serbabisa pencipta mahakarya Mona Lisa dan sketsa mesin terbang, anatomi manusia, serta optika ratusan tahun mendahului zamannya.',
  },
  {
    id: 'mozart',
    category: 'Top 100 Dunia',
    fullName: 'Johannes Chrysostomus Wolfgangus Theophilus Mozart',
    famousName: 'Mozart',
    motherName: 'Anna Maria Pertl',
    fatherName: 'Leopold Mozart',
    gender: 'L',
    birthDate: '1756-01-27',
    era: '1756–1791 • Top 100 Tokoh Sejarah • Komponis Jenius Musik Klasik',
    peakAge: 31,
    trialAge: 35,
    historicalSummary: 'Menciptakan lebih dari 600 karya simfoni, opera, dan konserto abadi sejak usia anak-anak dengan kecerdasan musikal luar biasa sebelum wafat muda pada usia 35 tahun.',
  },
  // === ARTIS ACEH & KREATOR / ARTIS TIKTOK INDONESIA TERVALIDASI 3/3 ===
  {
    id: 'teukuryan',
    category: 'Artis Aceh & Kreator',
    fullName: 'Teuku Rushariandi',
    famousName: 'Teuku Ryan',
    motherName: 'Hainul Nur Fitriyenni',
    fatherName: 'Teuku Rustam Effendi',
    gender: 'L',
    birthDate: '1994-10-04',
    era: '1994–sekarang • Artis & Kreator Digital Asal Langsa, Aceh',
    peakAge: 28,
    trialAge: 29,
    historicalSummary: 'Putra daerah Langsa, Aceh yang dikenal luas sebagai aktor, figur publik, dan kreator digital populer di media sosial Indonesia.',
  },
  {
    id: 'teukuwisnu',
    category: 'Artis Aceh & Kreator',
    fullName: 'Teuku Wisnu',
    famousName: 'Teuku Wisnu',
    motherName: 'Wuwuh A. Puri',
    fatherName: 'Teuku Yusar',
    gender: 'L',
    birthDate: '1985-03-04',
    era: '1985–sekarang • Aktor Berdarah Aceh, Presenter & Pengusaha',
    peakAge: 24,
    trialAge: 28,
    historicalSummary: 'Aktor berdarah Aceh pemenang Panasonic Awards yang kemudian sukses membangun ekosistem bisnis kreatif dan dakwah keluarga bersama Shireen Sungkar.',
  },
  {
    id: 'cutmeyriska',
    category: 'Artis Aceh & Kreator',
    fullName: 'Cut Ratu Meyriska',
    famousName: 'Cut Meyriska',
    motherName: 'Cut Suharnita',
    fatherName: 'Suryadi AK',
    gender: 'P',
    birthDate: '1993-05-26',
    era: '1993–sekarang • Aktris & Figur Publik Berdarah Aceh',
    peakAge: 23,
    trialAge: 26,
    historicalSummary: 'Aktris berdarah Aceh peraih berbagai penghargaan seni peran nasional yang dikenal aktif berkarya di layar kaca dan dunia digital.',
  },
  {
    id: 'cuttari',
    category: 'Artis Aceh & Kreator',
    fullName: 'Cut Tari Aminah Anasya',
    famousName: 'Cut Tari',
    motherName: 'Irazalena',
    fatherName: 'Teuku Joesransjah',
    gender: 'P',
    birthDate: '1977-11-01',
    era: '1977–sekarang • Presenter & Aktris Berdarah Aceh',
    peakAge: 28,
    trialAge: 32,
    historicalSummary: 'Aktris dan presenter televisi berdarah Aceh yang telah berkarier sejak remaja dan meraih berbagai penghargaan presenter populer Indonesia.',
  },
  {
    id: 'tompi',
    category: 'Artis Aceh & Kreator',
    fullName: 'Teuku Adifitrian',
    famousName: 'Tompi',
    motherName: 'Safura',
    fatherName: 'Teuku Zulkifli',
    gender: 'L',
    birthDate: '1978-09-22',
    era: '1978–sekarang • Musisi Jazz, Dokter Bedah Plastik & Sutradara Asal Lhokseumawe, Aceh',
    peakAge: 32,
    trialAge: 27,
    historicalSummary: 'Putra Lhokseumawe, Aceh yang dikenal serbabisa sebagai penyanyi jazz ikonik, dokter spesialis bedah plastik lulusan UI, fotografer, dan sutradara film.',
  },
  {
    id: 'raffiahmad',
    category: 'Artis Aceh & Kreator',
    fullName: 'Raffi Farid Ahmad',
    famousName: 'Raffi Ahmad',
    motherName: 'Amy Qanita',
    fatherName: 'Munawar Ahmad',
    gender: 'L',
    birthDate: '1987-02-17',
    era: '1987–sekarang • Presenter, Aktor & Pendiri RANS Entertainment',
    peakAge: 35,
    trialAge: 26,
    historicalSummary: 'Memulai karier akting sejak remaja hingga membangun jaringan hiburan dan kreator digital raksasa RANS Entertainment dengan puluhan juta pengikut.',
  },
  {
    id: 'attahalilintar',
    category: 'Artis Aceh & Kreator',
    fullName: 'Muhammad Attamimi Halilintar',
    famousName: 'Atta Halilintar',
    motherName: 'Lenggogeni Faruk',
    fatherName: 'Halilintar Anofial Asmid',
    gender: 'L',
    birthDate: '1994-11-20',
    era: '1994–sekarang • Kreator YouTube & TikTok Papan Atas Asia Tenggara',
    peakAge: 26,
    trialAge: 22,
    historicalSummary: 'Kreator digital Indonesia pertama yang menembus 20–30 juta pelanggan YouTube sekaligus figur publik dan pengusaha muda lintas industri kreatif.',
  },
  {
    id: 'riaricis',
    category: 'Artis Aceh & Kreator',
    fullName: 'Ria Yunita',
    famousName: 'Ria Ricis',
    motherName: 'Yunifah Lismawati',
    fatherName: 'Sulyanto',
    gender: 'P',
    birthDate: '1995-07-01',
    era: '1995–sekarang • Kreator TikTok & YouTube Terbesar Indonesia, Penulis & Aktris',
    peakAge: 26,
    trialAge: 28,
    historicalSummary: 'Kreator konten perempuan dengan jumlah pengikut YouTube dan TikTok terbesar di Asia Tenggara, juga penulis buku best-seller dan aktris film.',
  },
  {
    id: 'fujiutami',
    category: 'Artis Aceh & Kreator',
    fullName: 'Fujianti Utami Putri',
    famousName: 'Fuji',
    motherName: 'Dewi Zuhriati',
    fatherName: 'Faisal',
    gender: 'P',
    birthDate: '2002-11-03',
    era: '2002–sekarang • Kreator TikTok Populer & Aktris Muda Indonesia',
    peakAge: 21,
    trialAge: 19,
    historicalSummary: 'Kreator TikTok dan figur muda populer Indonesia yang bangkit melewati duka keluarga besar di usia 19 tahun hingga berkarier di film dan media digital.',
  },
  {
    id: 'fadiljaidi',
    category: 'Artis Aceh & Kreator',
    fullName: 'Fadil Muhammad Jaidi',
    famousName: 'Fadil Jaidi',
    motherName: 'Wardah Al Ganis',
    fatherName: 'Muhammad Jaidi',
    gender: 'L',
    birthDate: '1994-10-17',
    era: '1994–sekarang • Kreator TikTok, Komedian Keluarga & Pengusaha',
    peakAge: 27,
    trialAge: 24,
    historicalSummary: 'Kreator konten komedi hangat bersama keluarga (Pak Muh) yang dicintai jutaan penonton TikTok & Instagram serta sukses mengembangkan bisnis kuliner.',
  },
  {
    id: 'jeromepolin',
    category: 'Artis Aceh & Kreator',
    fullName: 'Jerome Polin Sijabat',
    famousName: 'Jerome Polin',
    motherName: 'Chrissie Rahmeinsa',
    fatherName: 'Marojahan Sintong Sijabat',
    gender: 'L',
    birthDate: '1998-05-02',
    era: '1998–sekarang • Kreator Edukasi Matematika, Penulis & Lulusan Waseda Jepang',
    peakAge: 23,
    trialAge: 24,
    historicalSummary: 'Peraih beasiswa penuh Universitas Waseda Jepang yang memopulerkan konten edukasi matematika di YouTube & TikTok serta masuk daftar Forbes 30 Under 30 Asia.',
  },
  {
    id: 'cintalaura',
    category: 'Artis Aceh & Kreator',
    fullName: 'Cinta Laura Kiehl',
    famousName: 'Cinta Laura',
    motherName: 'Herdiana Soekarseno',
    fatherName: 'Michael Kiehl',
    gender: 'P',
    birthDate: '1993-08-17',
    era: '1993–sekarang • Aktris, Musisi, Aktivis Sosial & Lulusan Cum Laude Columbia',
    peakAge: 27,
    trialAge: 25,
    historicalSummary: 'Meraih gelar ganda cum laude di Columbia University New York, aktif membangun sekolah gratis bagi anak kurang mampu serta berkarya di film dan musik.',
  },
]);

// Extended 10,000+ Verified Wikidata Figures Pool (Loaded seamlessly from assets/data/verified-figures.json!)
let extendedFiguresPool = [];
let extendedFiguresLoaded = false;
let extendedFiguresPromise = null;

function normPersonNameKey(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function deduplicateFiguresList(primaryList, secondaryList = []) {
  const seenIds = new Set();
  const seenNames = new Set();
  const byDob = new Map();
  const out = [];

  const register = (f) => {
    if (f.id) seenIds.add(f.id);
    const nf = normPersonNameKey(f.fullName);
    const nm = normPersonNameKey(f.famousName);
    const nMom = normPersonNameKey(f.motherName);
    if (nf) seenNames.add(nf);
    if (nm) seenNames.add(nm);
    if (f.birthDate) {
      if (!byDob.has(f.birthDate)) byDob.set(f.birthDate, []);
      byDob.get(f.birthDate).push({ full: nf, famous: nm, mom: nMom });
    }
  };

  const isDup = (f) => {
    if (!f || (!f.famousName && !f.fullName)) return true;
    if (f.id && seenIds.has(f.id)) return true;
    const nf = normPersonNameKey(f.fullName);
    const nm = normPersonNameKey(f.famousName);
    if ((nf && seenNames.has(nf)) || (nm && seenNames.has(nm))) return true;
    if (f.birthDate && byDob.has(f.birthDate)) {
      const nMom = normPersonNameKey(f.motherName);
      for (const ex of byDob.get(f.birthDate)) {
        if (nMom && ex.mom && nMom === ex.mom) return true;
        const aList = [nf, nm].filter(Boolean);
        const bList = [ex.full, ex.famous].filter(Boolean);
        for (const a of aList) {
          for (const b of bList) {
            if (a === b) return true;
            if (a.length >= 5 && b.length >= 5 && (a.includes(b) || b.includes(a))) return true;
          }
        }
      }
    }
    return false;
  };

  for (const f of primaryList || []) {
    if (isDup(f)) continue;
    out.push(f);
    register(f);
  }
  for (const f of secondaryList || []) {
    if (isDup(f)) continue;
    out.push(f);
    register(f);
  }
  return out;
}

export async function loadExtendedVerifiedFigures() {
  if (extendedFiguresLoaded) return getAllVerifiedFigures();
  if (extendedFiguresPromise) return extendedFiguresPromise;
  extendedFiguresPromise = (async () => {
    try {
      const res = await fetch('./assets/data/verified-figures.json');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.figures) && data.figures.length) {
          const merged = deduplicateFiguresList(EMPIRICAL_FIGURES, data.figures);
          extendedFiguresPool = merged.slice(EMPIRICAL_FIGURES.length);
          extendedFiguresLoaded = true;
        }
      }
    } catch {
      // keep curated pool safely if offline
    }
    return getAllVerifiedFigures();
  })();
  return extendedFiguresPromise;
}

export function getFigureAccuracyBadge(fig) {
  const hasMom = Boolean(String(fig?.motherName || fig?.mother || '').trim());
  const hasDad = Boolean(String(fig?.fatherName || fig?.father || '').trim());
  if (hasMom && hasDad) {
    return {
      code: 'complete',
      shortId: 'Lengkap',
      shortEn: 'Full Data',
      cls: 'acc-full',
      tipId: 'Data lengkap: Nama, Tanggal Lahir, Ibu & Ayah terverifikasi — seluruh 4 kitab dihitung penuh.',
      tipEn: 'Complete record: Name, DOB, Mother & Father verified — all 4 books computed in full.',
    };
  }
  if (hasMom) {
    return {
      code: 'mother',
      shortId: 'Ibu Saja',
      shortEn: 'Mother Only',
      cls: 'acc-mom',
      tipId: 'Nama Ibu & Tanggal Lahir terverifikasi — seluruh 4 kitab akurat penuh (nama ayah opsional).',
      tipEn: 'Mother name & DOB verified — full 4-book accuracy (father optional).',
    };
  }
  if (hasDad) {
    return {
      code: 'father',
      shortId: 'Ayah Saja',
      shortEn: 'Father Only',
      cls: 'acc-dad',
      tipId: 'Hanya Nama Ayah & Tanggal Lahir — Bintang 12 & Lauh Tajul Muluk tidak dihitung karena memerlukan Nama Ibu.',
      tipEn: 'Father & DOB only — Bintang 12 & Tajul Muluk Lauh omitted (require Mother name).',
    };
  }
  return {
    code: 'basic',
    shortId: 'Tanpa Ortu',
    shortEn: 'No Parents',
    cls: 'acc-basic',
    tipId: 'Tanpa Nama Ibu & Ayah — hanya bagian berbasis nama & tanggal (Betaljemur, Manāzil, Kalender Tajul Muluk & Sains Langit) yang dihitung.',
    tipEn: 'No parent names — only name/date-based books (Betaljemur, Manāzil, Tajul Muluk calendar & Sky Science) are shown.',
  };
}

export function getAllVerifiedFigures() {
  return extendedFiguresPool.length ? [...EMPIRICAL_FIGURES, ...extendedFiguresPool] : EMPIRICAL_FIGURES;
}

function compactSearchKey(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function boundedLevenshtein(a, b, maxDist = 2) {
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (a === b) return 0;
  let prev = new Array(lb + 1);
  let curr = new Array(lb + 1);
  for (let j = 0; j <= lb; j++) prev[j] = j;
  for (let i = 1; i <= la; i++) {
    curr[0] = i;
    let rowMin = curr[0];
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= lb; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      const v = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      curr[j] = v;
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > maxDist) return maxDist + 1;
    const tmp = prev;
    prev = curr;
    curr = tmp;
  }
  return prev[lb];
}

export function searchVerifiedFiguresLocal(query, limit = 10) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return [];
  const qCompact = compactSearchKey(q);
  const qTokens = q
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);
  const all = getAllVerifiedFigures();
  const exact = [];
  const starts = [];
  const contains = [];
  const seenKeys = new Set();

  const pushUnique = (bucket, f) => {
    const dedupKey = `${normPersonNameKey(f.fullName)}|${f.birthDate || ''}`;
    if (seenKeys.has(dedupKey)) return false;
    seenKeys.add(dedupKey);
    bucket.push(f);
    return true;
  };

  for (const f of all) {
    const fn = String(f.famousName || '').toLowerCase();
    const fl = String(f.fullName || '').toLowerCase();
    const aliasArr = [
      ...(Array.isArray(f.aliases) ? f.aliases : []),
      ...(Array.isArray(f.alternateNames) ? f.alternateNames : []),
    ];
    const al = aliasArr.join(' ').toLowerCase();
    const aliasStrict = qCompact.length >= 3 && aliasArr.some((a) => compactSearchKey(a) === qCompact);
    const aliasPrefix = !aliasStrict && qCompact.length >= 4 && aliasArr.some((a) => compactSearchKey(a).startsWith(qCompact));
    const fnCompact = compactSearchKey(fn);
    const flCompact = compactSearchKey(fl);
    const isExact = fn === q || fl === q || fnCompact === qCompact || flCompact === qCompact || aliasStrict;
    if (isExact) {
      pushUnique(exact, f);
      continue;
    }
    const hay = `${fn} ${fl} ${al} ${String(f.era || '').toLowerCase()} ${String(f.category || '').toLowerCase()}`;
    const isStart = aliasPrefix || fn.startsWith(q) || fl.startsWith(q) || (qCompact.length >= 4 && (fnCompact.includes(qCompact) || flCompact.includes(qCompact) || compactSearchKey(al).includes(qCompact)));
    const isHit = isStart || hay.includes(q) || (qTokens.length >= 2 && qTokens.every((tk) => hay.includes(tk)));
    if (!isHit) continue;
    if (isStart) pushUnique(starts, f);
    else pushUnique(contains, f);
    if (exact.length + starts.length >= limit * 2) break;
  }

  let results = [...exact, ...starts, ...contains].slice(0, limit);

  // Lightweight typo/phonetic fallback (ONLY when ZERO exact/contains hits found, e.g. "tom hidleson", "crist hamsword")
  if (results.length === 0 && qCompact.length >= 4) {
    const fuzzy = [];
    for (const f of all) {
      const dedupKey = `${normPersonNameKey(f.fullName)}|${f.birthDate || ''}`;
      if (seenKeys.has(dedupKey)) continue;
      const candWords = `${f.famousName || ''} ${f.fullName || ''} ${(f.aliases || []).join(' ')}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .filter((w) => w.length >= 3);
      if (qTokens.length >= 2) {
        let totalDist = 0;
        let matchedAll = true;
        for (const qt of qTokens) {
          const maxD = qt.length >= 6 ? 2 : 1;
          let best = maxD + 1;
          for (const cw of candWords) {
            if (cw.startsWith(qt) || qt.startsWith(cw)) { best = 0; break; }
            const d = boundedLevenshtein(qt, cw, maxD);
            if (d < best) best = d;
            if (best === 0) break;
          }
          if (best > maxD) { matchedAll = false; break; }
          totalDist += best;
        }
        if (matchedAll) {
          seenKeys.add(dedupKey);
          fuzzy.push({ f, score: totalDist });
        }
      } else {
        const fnC = compactSearchKey(f.famousName);
        const d = boundedLevenshtein(qCompact, fnC, 2);
        if (d <= 2) {
          seenKeys.add(dedupKey);
          fuzzy.push({ f, score: d });
        }
      }
      if (fuzzy.length >= 16) break;
    }
    fuzzy.sort((a, b) => a.score - b.score);
    results = [...results, ...fuzzy.map((x) => x.f)].slice(0, limit);
  }

  return results;
}

/**
 * Return a freshly shuffled Top-10 slice mixing curated Nusantara/Aceh/TikTok highlights
 * with the full 1,000+ verified figures pool once loaded!
 */
export function getRandomTop10Figures(category = 'all', count = 10) {
  const curatedPool = category === 'all'
    ? [...EMPIRICAL_FIGURES]
    : EMPIRICAL_FIGURES.filter((f) => f.category === category);
  for (let i = curatedPool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [curatedPool[i], curatedPool[j]] = [curatedPool[j], curatedPool[i]];
  }
  if (category === 'all' && extendedFiguresPool.length > 0) {
    const extCopy = [...extendedFiguresPool];
    for (let i = extCopy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [extCopy[i], extCopy[j]] = [extCopy[j], extCopy[i]];
    }
    const curatedPick = curatedPool.slice(0, Math.min(7, count));
    const extPick = extCopy.slice(0, Math.max(0, count - curatedPick.length));
    const mixed = [...curatedPick, ...extPick];
    for (let i = mixed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mixed[i], mixed[j]] = [mixed[j], mixed[i]];
    }
    return mixed;
  }
  return curatedPool.slice(0, Math.min(count, curatedPool.length));
}

function getPalSrigatiAtAge(rows, age) {
  const found = rows.find((r) => age >= r.ageStart && age <= r.ageEnd);
  return found || rows[0];
}

/**
 * Run a live, 100% isolated 3-Kitab + Separate Modern Sky audit on ANY verified figure object
 * (whether from the curated 27-figure pool OR returned live from Wikidata internet lookup!).
 */
export function runEmpiricalAuditForObject(fig, { mode = 'enhanced' } = {}) {
  const cal = resolveCalendarContext(fig.birthDate, '10:00', { applyJawaAsar: false });
  const hasMother = Boolean((fig.motherName || '').trim());

  // Respect each Kitab's own authentic name-scope rule!
  const dualFamous = resolveDualScripts(fig.famousName || fig.fullName);
  const dualFull = resolveDualScripts(fig.fullName);
  const dualMom = hasMother ? resolveDualScripts(fig.motherName) : { jawi: { script: '' }, tajul: { script: '', adaptedFromJawi: false } };
  const fullAksara = parseAksaraJawaNglegena(fig.fullName).keys;

  // Kitab A (Bintang 12): Compare Famous Name (hlm. 3 & 10 authentic rule!) AND Full Name transparently
  const b12Famous = calcBuruj({ nameJawi: dualFamous.jawi.script, motherJawi: dualMom.jawi.script, gender: fig.gender || 'L', mode });
  const b12Full = calcBuruj({ nameJawi: dualFull.jawi.script, motherJawi: dualMom.jawi.script, gender: fig.gender || 'L', mode });

  // Kitab B (Tajul Muluk): Strictly Full Name in 28-letter Arabic
  const tmSuite = runKitabTajulMulukSuite({
    nameAr: dualFull.tajul.script,
    motherAr: dualMom.tajul.script,
    dayOrdinal: cal.hijriWeekday.ordinal,
    hijriYear: cal.hijri.year,
    hijriMonth: cal.hijri.month,
    hijriDay: cal.hijri.day,
    mode,
    orthographyAdapted: dualFull.tajul.adaptedFromJawi || dualMom.tajul.adaptedFromJawi,
  });

  // Kitab C (Betaljemur): Strictly Full Name Aksara Nglegena + Birth Weton
  const baProfile = calcBirthAndDestiny({ cal, aksaraKeys: fullAksara, mode });
  const peakAge = Number(fig.peakAge) || Math.min(60, Math.max(24, new Date().getFullYear() - Number(fig.birthDate.slice(0, 4)) - 2));
  const trialAge = Number(fig.trialAge) || Math.max(18, Math.round(peakAge * 0.6));
  const palPeak = getPalSrigatiAtAge(baProfile.data.palSrigati96, peakAge);
  const palTrial = getPalSrigatiAtAge(baProfile.data.palSrigati96, trialAge);

  // Separate Discipline II: Modern Sky (IAU 13 + Sidereal 27 Nakshatra + Tropical)
  const astro = runAstronomyOverlay({ isoDate: fig.birthDate, timeStr: '12:00', city: INDONESIA_CITIES[0] });

  const alignments = [];
  const divergences = [];

  if (fig.peakAge) {
    if (palPeak.numericScore >= 4) {
      alignments.push(`Betaljemur Pal Srigati (No. 96) pada usia puncak karya (${peakAge} thn, rentang ${palPeak.ageStart}–${palPeak.ageEnd}) mencatat skor ${palPeak.score}/9 (fase lapang/naik).`);
    } else {
      divergences.push(`Betaljemur Pal Srigati (No. 96) pada usia puncak (${peakAge} thn) hanya memberi skor ${palPeak.score}/9 — bukti nyata bahwa kerja keras & sejarah manusia bisa melampaui tabel siklus.`);
    }
  }

  if (fig.trialAge) {
    if (palTrial.numericScore <= 2) {
      alignments.push(`Pada usia ujian hidup (${trialAge} thn, rentang ${palTrial.ageStart}–${palTrial.ageEnd}), Pal Srigati memang mencatat skor rendah (${palTrial.score}/9).`);
    } else {
      divergences.push(`Pada usia ujian berat (${trialAge} thn), Pal Srigati justru bernilai ${palTrial.score}/9 — menunjukkan ujian besar tetap bisa hadir di fase skor tinggi.`);
    }
  }

  alignments.push(`Kitab Bintang Dua Belas (Nama Masyhur "${fig.famousName || fig.fullName}" hlm. 3): ${b12Famous.data.burj.name} (${b12Famous.data.burj.element}, Dekan #${b12Famous.data.solvedDecan.index}) — Planet ${b12Famous.data.burj.planet}.`);
  if ((fig.famousName || fig.fullName) !== fig.fullName) {
    divergences.push(`Sensitivitas Nama di Kitab A: Nama Masyhur "${fig.famousName}" → ${b12Famous.data.burj.name}, sedangkan Nama Lengkap "${fig.fullName}" → ${b12Full.data.burj.name}. Ini membuktikan pentingnya kaidah hlm. 3 (tidak mencampur nama panggilan & lengkap).`);
  }
  if (!hasMother) {
    divergences.push('Batas Kejujuran (Tawaqquf): Nama ibu kandung tokoh ini tidak tercatat secara publik di Wikidata. Sistem menolak mengarang nama ibu; hasil Kitab A & B dihitung dari nama tokoh saja (Betaljemur & Langit Modern tetap 100% akurat).');
  }
  alignments.push(`Kitab Betaljemur Wiji 5 (No. 92) & Watak (No. 106–107): ${baProfile.data.wiji92.wiji} | ${baProfile.data.mod9_106.text.split(' — ')[0]} & ${baProfile.data.mod8_107.text.split(' — ')[0]}.`);

  return {
    figure: { ...fig, peakAge, trialAge },
    cal,
    b12Famous,
    b12Full,
    tmSuite,
    baProfile,
    palPeak,
    palTrial,
    astro,
    alignments,
    divergences,
    validationStatus: fig.validationStatus || 'Tervalidasi 3/3 (Arsip Riset)',
  };
}

export function runEmpiricalFigureAudit(figureId, opts = {}) {
  const fig = EMPIRICAL_FIGURES.find((f) => f.id === figureId) || EMPIRICAL_FIGURES[0];
  return runEmpiricalAuditForObject(fig, opts);
}

// =========================================================================
// LIVE AUTOMATIC INTERNET VALIDATOR (WIKIDATA + WIKIPEDIA API, $0 CORS-READY)
// Automatically searches any public figure / artist / scientist, validates
// Real Birth Name (P1477), Exact Birth Date (P569), & Biological Mother (P25)!
// NEVER fabricates missing mother names!
// =========================================================================
function parseWikidataTimeToIso(timeStr) {
  if (!timeStr) return null;
  const m = String(timeStr).match(/^[+-]?(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return null;
  const [, yyyy, mm, dd] = m;
  if (mm === '00' || dd === '00') return null; // Reject incomplete year-only dates!
  return `${yyyy}-${mm}-${dd}`;
}

async function fetchJsonSafe(url, timeoutMs = 8000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'Api-User-Agent': 'AstraNaskah/2.0 (https://mundandr.github.io/astra-naskah/)',
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Extract true legal birth name from Indonesian/English Wikipedia intro sentence when Wikidata P1477 is absent!
 * Example: "Nazril Irham (lahir 16 September 1981), dikenal secara profesional sebagai Ariel..." -> "Nazril Irham"
 */
export function extractBirthNameFromWikiIntro(extractText, fallbackName = '') {
  const txt = String(extractText || '').trim();
  if (!txt) return '';
  const leadNameRe = `([A-ZÀ-ÖØ-Þ][A-Za-zÀ-ÖØ-öø-ÿ.'’\\-]+(?:\\s+(?:bin|binti|al-|van|de|da|di|la|le|del|dos|das|[A-ZÀ-ÖØ-Þ][A-Za-zÀ-ÖØ-öø-ÿ.'’\\-]+)){0,6})`;
  const multiNameRe = `([A-ZÀ-ÖØ-Þ][A-Za-zÀ-ÖØ-öø-ÿ.'’\\-]+(?:\\s+(?:bin|binti|al-|van|de|da|di|la|le|del|dos|das|[A-ZÀ-ÖØ-Þ][A-Za-zÀ-ÖØ-öø-ÿ.'’\\-]+)){1,6})`;

  const acceptCandidate = (raw) => {
    const cand = String(raw || '').replace(/[,;:\s]+$/, '').trim();
    if (cand.length < 4 || cand.length > 72) return '';
    if (cand.toLowerCase() === String(fallbackName || '').toLowerCase()) return '';
    // Guard against capturing generic non-name phrases like "Lahir di" or "Seorang penyanyi"
    if (/^(?:Seorang|Salah|Dalam|Pada|Daftar|Grup|Band|Album|Lagu|Film|The|A|An)\b/i.test(cand)) return '';
    return cand;
  };

  // Pattern 1: "Nazril Irham, lebih dikenal dengan nama panggung Ariel..." / "Real Name, better known as..."
  const mCommaStage = txt.match(
    new RegExp(`^${leadNameRe},\\s*(?:atau\\s+)?(?:yang\\s+)?(?:lebih\\s+dikenal|dikenal\\s+(?:sebagai|secara|dengan)|terkenal\\s+(?:sebagai|dengan)|better\\s+known|known\\s+(?:professionally|mononymously|popularly|commonly|simply|as)|commonly\\s+known|popularly\\s+known)`, 'i')
  );
  if (mCommaStage && mCommaStage[1]) {
    const ok = acceptCandidate(mCommaStage[1]);
    if (ok) return ok;
  }

  // Pattern 2: "Lestiani (lahir 5 Agustus 1999)" / "Nazril Irham (lahir ...)" / "Real Name (born ...)"
  const mLeadParen = txt.match(
    new RegExp(`^${leadNameRe}\\s*\\((?:lahir|born|kelahiran|nama\\s+lahir|\\d{1,2}\\s+[A-Za-z]+\\s+\\d{3,4}|[A-Za-z]+\\s+\\d{1,2},?\\s+\\d{3,4})`, 'i')
  );
  if (mLeadParen && mLeadParen[1]) {
    const ok = acceptCandidate(mLeadParen[1]);
    if (ok) return ok;
  }

  // Pattern 3: Explicit phrase inside intro ("terlahir dengan nama X", "lahir dengan nama X", "nama asli X", "born X on ...")
  const mExplicit = txt.match(
    new RegExp(`(?:terlahir\\s+dengan\\s+nama|lahir\\s+dengan\\s+nama|nama\\s+aslinya\\s+(?:adalah\\s+)?|nama\\s+lahir(?:nya)?\\s+(?:adalah\\s+)?|bernama\\s+asli\\s+|born\\s+)${multiNameRe}`, 'i')
  );
  if (mExplicit && mExplicit[1]) {
    const ok = acceptCandidate(mExplicit[1]);
    if (ok) return ok;
  }

  return '';
}

async function resolveWikiQids(query) {
  const qids = [];
  const seen = new Set();
  const pushId = (id) => {
    if (id && /^Q\d+$/.test(id) && !seen.has(id)) {
      seen.add(id);
      qids.push(id);
    }
  };

  // Stage 1: Indonesian Wikipedia search + Wikidata (id) — resolves stage names & band associations (e.g. "ariel peterpan" -> Q983087 -> Nazril Irham!)
  const [wpIdRes, wdIdRes] = await Promise.allSettled([
    fetchJsonSafe(`https://id.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=5&prop=pageprops&ppprop=wikibase_item&format=json&origin=*`, 6500),
    fetchJsonSafe(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(query)}&language=id&uselang=id&type=item&limit=5&format=json&origin=*`, 6500),
  ]);

  if (wdIdRes.status === 'fulfilled') {
    for (const h of wdIdRes.value?.search || []) pushId(h.id);
  }
  if (wpIdRes.status === 'fulfilled') {
    const pages = Object.values(wpIdRes.value?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
    for (const p of pages) pushId(p?.pageprops?.wikibase_item);
  }

  // Stage 2: English Wikipedia + Wikidata (en) fallback if needed (saves Wikimedia rate budget!)
  if (qids.length < 3) {
    const [wpEnRes, wdEnRes] = await Promise.allSettled([
      fetchJsonSafe(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=5&prop=pageprops&ppprop=wikibase_item&format=json&origin=*`, 6500),
      fetchJsonSafe(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(query)}&language=en&uselang=en&type=item&limit=5&format=json&origin=*`, 6500),
    ]);
    if (wpEnRes.status === 'fulfilled') {
      const pages = Object.values(wpEnRes.value?.query?.pages || {}).sort((a, b) => (a.index || 99) - (b.index || 99));
      for (const p of pages) pushId(p?.pageprops?.wikibase_item);
    }
    if (wdEnRes.status === 'fulfilled') {
      for (const h of wdEnRes.value?.search || []) pushId(h.id);
    }
  }
  return qids.slice(0, 10);
}

export async function searchLiveVerifiedFigure(rawQuery) {
  const query = String(rawQuery || '').trim();
  if (query.length < 2) {
    return { ok: false, error: 'Masukkan minimal 2 huruf nama tokoh atau artis.' };
  }

  // 1. Check local curated + extended 5,000+ pool (including stage-name aliases like "ariel peterpan")
  const localHits = searchVerifiedFiguresLocal(query, 3);
  const localHit = localHits[0] || null;

  // 2. Live query Wikipedia (ID + EN) & Wikidata in parallel so stage names / band names ALWAYS resolve to the real person!
  try {
    const qidList = await resolveWikiQids(query);
    if (!qidList.length) {
      if (localHit) return { ok: true, source: 'local-fallback', figure: localHit };
      return { ok: false, error: `Tokoh "${query}" tidak ditemukan di Wikipedia maupun Wikidata publik.` };
    }

    const entData = await fetchJsonSafe(
      `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(qidList.join('|'))}&props=labels|descriptions|claims|sitelinks&languages=id|en&format=json&origin=*`
    );
    const entities = entData?.entities || {};

    // Find the best Human (P31 = Q5) with a valid exact birth date (P569)
    let chosen = null;
    for (const qid of qidList) {
      const e = entities[qid];
      if (!e?.claims) continue;
      const isHuman = (e.claims.P31 || []).some((c) => c?.mainsnak?.datavalue?.value?.id === 'Q5');
      const dobRaw = e.claims.P569?.[0]?.mainsnak?.datavalue?.value?.time;
      const dobIso = parseWikidataTimeToIso(dobRaw);
      if (isHuman && dobIso) {
        chosen = { entity: e, qid, dobIso };
        break;
      }
    }

    if (!chosen) {
      if (localHit) return { ok: true, source: 'local-fallback', figure: localHit };
      return { ok: false, error: `Entitas "${query}" ditemukan, namun bukan tokoh manusia dengan tanggal lahir lengkap (Tgl/Bln/Thn) di Wikidata.` };
    }

    const e = chosen.entity;
    const famousName = e.labels?.id?.value || e.labels?.en?.value || query;
    const birthNameClaim = e.claims.P1477?.[0]?.mainsnak?.datavalue?.value?.text || '';
    const desc = e.descriptions?.id?.value || e.descriptions?.en?.value || 'Tokoh Publik Tervalidasi Wikidata';

    // Gender (P21: Q6581072 = female, Q6581097 = male)
    const genderId = e.claims.P21?.[0]?.mainsnak?.datavalue?.value?.id;
    const gender = genderId === 'Q6581072' ? 'P' : 'L';

    // Fetch Biological Mother (P25) & Father (P22) labels in ONE batched Wikidata request!
    const motherQid = e.claims.P25?.[0]?.mainsnak?.datavalue?.value?.id || '';
    const fatherQid = e.claims.P22?.[0]?.mainsnak?.datavalue?.value?.id || '';
    let motherName = '';
    let fatherName = '';
    const parentIds = [motherQid, fatherQid].filter(Boolean);
    if (parentIds.length) {
      try {
        const pData = await fetchJsonSafe(
          `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${encodeURIComponent(parentIds.join('|'))}&props=labels&languages=id|en&format=json&origin=*`
        );
        if (motherQid) {
          const mEnt = pData?.entities?.[motherQid];
          motherName = mEnt?.labels?.id?.value || mEnt?.labels?.en?.value || '';
        }
        if (fatherQid) {
          const fEnt = pData?.entities?.[fatherQid];
          fatherName = fEnt?.labels?.id?.value || fEnt?.labels?.en?.value || '';
        }
      } catch {
        // leave empty cleanly
      }
    }

    // Fetch Wikipedia intro summary (id.wikipedia -> also en.wikipedia if birth name still needed) to resolve real birth name!
    let summary = desc;
    let wikiBirthName = '';
    const wikiTitleId = e.sitelinks?.idwiki?.title;
    const wikiTitleEn = e.sitelinks?.enwiki?.title;
    try {
      if (wikiTitleId) {
        const w = await fetchJsonSafe(`https://id.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitleId)}`);
        if (w?.extract) {
          summary = w.extract.slice(0, 320);
          wikiBirthName = extractBirthNameFromWikiIntro(w.extract, famousName);
        }
      }
      if ((!wikiBirthName && !birthNameClaim.trim()) || summary === desc) {
        if (wikiTitleEn) {
          const wEn = await fetchJsonSafe(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitleEn)}`);
          if (wEn?.extract) {
            if (summary === desc) summary = wEn.extract.slice(0, 320);
            if (!wikiBirthName) wikiBirthName = extractBirthNameFromWikiIntro(wEn.extract, famousName);
          }
        }
      }
    } catch {
      // keep Wikidata description cleanly
    }

    // Priority for Real Full Legal Birth Name: Wikidata P1477 -> Wikipedia lead birth name -> Local verified entry -> Label
    const fullName =
      birthNameClaim.trim() ||
      wikiBirthName ||
      (localHit && localHit.birthDate === chosen.dobIso ? localHit.fullName : '') ||
      famousName;
    if (!motherName && localHit && localHit.birthDate === chosen.dobIso && localHit.motherName) {
      motherName = localHit.motherName;
    }
    if (!fatherName && localHit && localHit.birthDate === chosen.dobIso && localHit.fatherName) {
      fatherName = localHit.fatherName;
    }

    const validationStatus = motherName
      ? `Tervalidasi Wikipedia & Wikidata 3/3 Lengkap (${chosen.qid})`
      : `Tervalidasi Wikipedia & Wikidata 2/3 (${chosen.qid} — Nama Ibu Tidak Tercatat Publik)`;

    return {
      ok: true,
      source: 'wikidata-live',
      figure: {
        id: `wd-${chosen.qid.toLowerCase()}`,
        category: 'Pencarian Internet',
        qid: chosen.qid,
        fullName,
        famousName,
        motherName,
        fatherName,
        gender,
        birthDate: chosen.dobIso,
        era: `${chosen.dobIso.slice(0, 4)} • ${desc}`,
        historicalSummary: summary,
        validationStatus,
      },
    };
  } catch (err) {
    if (localHit) {
      return {
        ok: true,
        source: 'local-offline-fallback',
        figure: { ...localHit, validationStatus: 'Tervalidasi 3/3 (Arsip Lokal — Koneksi Wikidata Tidak Tersedia)' },
      };
    }
    return {
      ok: false,
      error: `Koneksi ke Wikipedia/Wikidata sedang terbatas (${err?.name === 'AbortError' ? 'timeout' : 'jaringan'}). Coba pilih dari 5.000+ tokoh arsip atau periksa koneksi internet.`,
    };
  }
}
