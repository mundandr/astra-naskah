// ISOLATED DATA MODULE: Kitab C — Primbon Betaljemur Adammakna (KPH Cakraningrat, 1994, 261 hlm., No. 1–337)
// Strictly preserves ALL 4 Hari/Pasaran Neptu tables & ALL 4 Aksara Jawa Neptu tables WITHOUT mixing!

// 1. NEPTU STANDAR (No. 2, p.7)
export const NEPTU_STANDAR = Object.freeze({
  hari: { Ahad: 5, Senin: 4, Selasa: 3, Rabu: 7, Kamis: 8, 'Jum\'at': 6, Sabtu: 9 },
  pasaran: { Kliwon: 8, Legi: 5, Paing: 9, Pon: 7, Wage: 4 },
  bulan: { Sura: 7, Sapar: 2, Rabiulawal: 3, Rabiulakir: 5, Jumadilawal: 6, Jumadilakir: 1, Rejeb: 2, Ruwah: 4, Puasa: 5, Sawal: 7, Dulkaidah: 1, Besar: 3 },
  tahun: { Alip: 1, Ehe: 5, Jimawal: 3, Je: 7, Dal: 4, Be: 2, Wawu: 6, Jimakir: 3 },
});

// 2. NEPTU RAKAM KHUSUS (No. 104 p.67 & No. 151 p.124)
export const NEPTU_RAKAM = Object.freeze({
  hari: { 'Jum\'at': 1, Sabtu: 2, Ahad: 3, Senin: 4, Selasa: 5, Rabu: 6, Kamis: 7 },
  pasaran: { Kliwon: 1, Legi: 2, Paing: 3, Pon: 4, Wage: 5 },
});

// 3. NEPTU RUMAH KHUSUS (No. 176 p.141)
export const NEPTU_RUMAH_176 = Object.freeze({
  hari: { Ahad: 6, Senin: 4, Selasa: 3, Rabu: 6, Kamis: 5, 'Jum\'at': 7, Sabtu: 8 },
  pasaran: { Kliwon: 8, Legi: 5, Paing: 9, Pon: 7, Wage: 4 },
});

// 4. NEPTU SABDA NABI KHUSUS (No. 298 p.227)
export const NEPTU_NABI_298 = Object.freeze({
  hari: { Ahad: 5, Senin: 6, Selasa: 7, Rabu: 1, Kamis: 2, 'Jum\'at': 3, Sabtu: 4 },
  pasaran: { Legi: 3, Paing: 4, Pon: 5, Wage: 1, Kliwon: 2 },
});

// 5. AKSARA JAWA STANDAR 1–20 (No. 20 p.16, No. 65 p.42, No. 167 p.135, No. 270 p.212)
export const AKSARA_STANDAR_20 = Object.freeze({
  ha: 1, na: 2, ca: 3, ra: 4, ka: 5,
  da: 6, ta: 7, sa: 8, wa: 9, la: 10,
  pa: 11, dha: 12, ja: 13, ya: 14, nya: 15,
  ma: 16, ga: 17, ba: 18, tha: 19, nga: 20,
});

// 6. AKSARA JAWA KHUSUS NO. 18 (p.14–15 — Sudargo: sa=9, ga=2; Satimah: sa=9, ma=4)
export const AKSARA_NO18 = Object.freeze({
  ha: 1, na: 3, ca: 5, ra: 7, ka: 2,
  da: 4, ta: 7, sa: 9, wa: 1, la: 1,
  pa: 7, dha: 3, ja: 6, ya: 5, nya: 10,
  ma: 4, ga: 2, ba: 4, tha: 9, nga: 10,
});

// 7. AKSARA JAWA KHUSUS NO. 19 (p.15 — Surono: sa=3, na=3; Martiyah: ma=5, ya=8)
export const AKSARA_NO19 = Object.freeze({
  ha: 6, na: 3, ca: 3, ra: 3, ka: 3,
  da: 5, ta: 3, sa: 3, wa: 6, la: 5,
  pa: 1, dha: 4, ja: 3, ya: 8, nya: 3,
  ma: 5, ga: 1, ba: 2, tha: 4, nga: 2,
});

// 8. AKSARA JAWA KHUSUS NO. 114 NEPTU + JEM (p.79 — Suradaya: sa=3+8=11, ya=4+14=18 -> 29)
export const AKSARA_NO114_NEPTU = Object.freeze({
  ha: 7, na: 3, ca: 6, ra: 3, ka: 5,
  da: 3, ta: 8, sa: 3, wa: 6, la: 3,
  pa: 3, dha: 2, ja: 6, ya: 4, nya: 5,
  ma: 4, ga: 4, ba: 2, tha: 3, nga: 5,
});

// No. 15 (pp. 12–13): 45 Pasangan Mod 9 x Mod 9
export const NIKAH_NO15_MOD9 = Object.freeze({
  '1-1': 'Baik, saling mencintai', '1-2': 'Baik', '1-3': 'Kuat tetapi rejekinya jauh',
  '1-4': 'Banyak celakanya', '1-5': 'Bercerai', '1-6': 'Sulit kehidupannya',
  '1-7': 'Banyak musuh', '1-8': 'Sengsara', '1-9': 'Tempat berlindung',
  '2-2': 'Selamat, rejeki banyak', '2-3': 'Salah satu meninggal terlebih dahulu', '2-4': 'Banyak mengalami godaan',
  '2-5': 'Banyak celakanya', '2-6': 'Cepat menjadi kaya', '2-7': 'Banyak anaknya yang mati',
  '2-8': 'Murah rejeki', '2-9': 'Banyak rejeki', '3-3': 'Melarat',
  '3-4': 'Banyak celakanya', '3-5': 'Cepat bercerai', '3-6': 'Mendapat anugerah',
  '3-7': 'Banyak celakanya', '3-8': 'Salah satu meninggal terlebih dahulu', '3-9': 'Banyak rejeki',
  '4-4': 'Sering sakit', '4-5': 'Banyak mengalami godaan', '4-6': 'Banyak rejeki',
  '4-7': 'Melarat', '4-8': 'Mengalami banyak rintangan', '4-9': 'Salah satu kalah',
  '5-5': 'Mengalami keberuntungan terus menerus', '5-6': 'Murah rejeki', '5-7': 'Mata pencahariannya tetap terus ada',
  '5-8': 'Mengalami banyak rintangan', '5-9': 'Murah rejeki', '6-6': 'Banyak celakanya',
  '6-7': 'Rukun damai / Tenteram', '6-8': 'Banyak musuh', '6-9': 'Sengsara',
  '7-7': 'Terhukum oleh istrinya', '7-8': 'Terhalang karena dirinya sendiri / celaka dari diri sendiri', '7-9': 'Perjodohannya kekal',
  '8-8': 'Dicintai oleh orang lain', '8-9': 'Banyak celakanya', '9-9': 'Susah rejeki',
});

// No. 18 (p. 14): 45 Pasangan Aksara Jawa Mod 9 x Mod 9
export const NIKAH_NO18_MOD9 = Object.freeze({
  '1-1': 'Baik', '1-2': 'Baik', '1-3': 'Bertengkar', '1-4': 'Cerai', '1-5': 'Cerai', '1-6': 'Cerai', '1-7': 'Jadi musuh', '1-8': 'Mati', '1-9': 'Jadi penghulu',
  '2-2': 'Baik', '2-3': 'Mati', '2-4': 'Baik', '2-5': 'Cerai', '2-6': 'Jelek', '2-7': 'Sering cerai / rujuk', '2-8': 'Tahan lama tidak cerai', '2-9': 'Baik',
  '3-3': 'Lipat', '3-4': 'Tidak jadi', '3-5': 'Cerai', '3-6': 'Baik', '3-7': 'Celaka', '3-8': 'Cerai', '3-9': 'Baik',
  '4-4': 'Jahat', '4-5': 'Cerai', '4-6': 'Cerai', '4-7': 'Jadi musuh', '4-8': 'Jadi musuh', '4-9': 'Dikata jelek oleh orang',
  '5-5': 'Siang sialnya', '5-6': 'Cerai', '5-7': 'Cerai', '5-8': 'Cerai', '5-9': 'Baik',
  '6-6': 'Jelek tapi tidak cerai', '6-7': 'Baik', '6-8': 'Baik', '6-9': 'Cerai',
  '7-7': 'Baik', '7-8': 'Baik', '7-9': 'Kejahatan', '8-8': 'Baik', '8-9': 'Banyak anak tapi mendapat celaka', '9-9': 'Berpisah tapi tidak cerai',
});

// No. 16, 17, 19, 20, 22, 23, 24, 25
export const NIKAH_NO16_MOD4 = { 1: 'Gonto (jarang memiliki anak)', 2: 'Gembili (banyak anak)', 3: 'Sri (banyak rejeki)', 4: 'Punggel (salah satu meninggal)' };
// No. 17 (pp. 13–14): 28 Pasangan Hari Kelahiran (0=Ahad..6=Sabtu)
export const NIKAH_NO17_HARI28 = Object.freeze({
  '0-0': 'Sering sakit', '0-1': 'Banyak penyakitnya', '0-2': 'Miskin', '0-3': 'Yuwana (selamat meski difitnah)', '0-4': 'Bertengkar', '0-5': 'Yuwana (selamat meski difitnah)', '0-6': 'Miskin',
  '1-1': 'Tidak baik', '1-2': 'Yuwana (selamat meski difitnah)', '1-3': 'Anaknya wanita', '1-4': 'Dicintai orang banyak', '1-5': 'Yuwana (selamat meski difitnah)', '1-6': 'Berekat (selalu cukup meski pendapatan sedikit)',
  '2-2': 'Tidak baik', '2-3': 'Kaya', '2-4': 'Kaya', '2-5': 'Bercerai', '2-6': 'Sering bertengkar',
  '3-3': 'Tidak baik', '3-4': 'Yuwana (selamat meski difitnah)', '3-5': 'Yuwana (selamat meski difitnah)', '3-6': 'Baik',
  '4-4': 'Yuwana (selamat meski difitnah)', '4-5': 'Yuwana (selamat meski difitnah)', '4-6': 'Bercerai',
  '5-5': 'Miskin', '5-6': 'Celaka', '6-6': 'Tidak baik',
});
export const NIKAH_NO19_MOD7 = {
  1: 'Tunggak tan semi (anaknya banyak yang mati)', 2: 'Pisang punggel (Cerai)', 3: 'Lumbung gumuling (Boros)',
  4: 'Sanggar waringin (Jadi tempat berlindung)', 5: 'Pedaringan kebak (Kaya)', 6: 'Satriya lelaku (Baik kalau berdagang)',
  7: 'Pandhita mukti (Tentram dan selamat)',
};
export const NIKAH_NO20_MOD5 = { 1: 'Sri (selamat, rejeki selalu diperoleh)', 2: 'Lungguh (berpangkat)', 3: 'Gedhong (Kaya)', 4: 'Lara (kesukaran)', 5: 'Pati (sengsara, sering kematian)' };
// NOTE ORDER DIFFERENCE vs No. 104!! In No. 22: 5=Satriya Wirang, 6=Bumi Kapetak!
export const NIKAH_NO22_PANCASUDA = {
  1: { name: 'Wasesa Segara', desc: 'Sudi memberi maaf, baik budi, berwibawa, lapang dada.' },
  2: { name: 'Tunggak Semi', desc: 'Banyak rejeki.' },
  3: { name: 'Satriya Wibawa', desc: 'Kemuliaan serta keluhuran diperolehnya.' },
  4: { name: 'Sumur Sinaba', desc: 'Sebagai sumber pengetahuan / tempat bertanya.' },
  5: { name: 'Satriya Wirang', desc: 'Menanggung susah / malu (penolak: menyembelih hewan).' },
  6: { name: 'Bumi Kapetak', desc: 'Hatinya kalut, rajin bekerja, tahan sengsara (penolak: menanam tanah).' },
  7: { name: 'Lebu Katiup Angin', desc: 'Tidak terkabul keinginannya, sering berpindah rumah (penolak: menyebar tanah).' },
};
// NOTE ORDER DIFFERENCE vs No. 20!! In No. 23: 1=Sri, 2=Dana, 3=Lara, 4=Pati, 5=Lungguh!
export const NIKAH_NO23_MOD5 = { 1: 'Sri (Baik)', 2: 'Dana (Baik)', 3: 'Lara (Jelek)', 4: 'Pati (Jelek)', 5: 'Lungguh (Baik)' };

// No. 92 (pp. 54–56): Wiji 5 (3 pekan berturut-turut mod 5)
export const WIJI_5_NO92 = {
  1: { wiji: 'Wiji Timur (Kaprayayen)', job: 'Bekerja pada orang lain atau menjadi pegawai pemerintah.' },
  2: { wiji: 'Wiji Selatan (Saudagar)', job: 'Berdagang adalah matapencaharian yang cocok.' },
  3: { wiji: 'Wiji Barat (Kapanditan)', job: 'Menjadi guru atau pendeta.' },
  4: { wiji: 'Wiji Utara (Patanen)', job: 'Bercocok tanam.' },
  5: { wiji: 'Wiji Tengah (Paugeran)', job: 'Bekerja apapun mendapat kebahagiaan.' },
};

// No. 96 (p. 59): Pal Srigati 12 x 18 = 216 cells (period-N exact! Row 14 col 16 = typo 'i' -> 1)
export const PAL_SRIGATI_NO96 = Object.freeze({
  7:  [5, 2, 5, 2, 1, 3, 3, 5, 2, 5, 2, 1, 3, 3, 5, 2, 5, 2],
  8:  [5, 2, 1, 2, 1, 4, 1, 8, 5, 2, 1, 2, 1, 4, 1, 8, 5, 2],
  9:  [3, 6, 2, 1, 5, 2, 5, 1, 2, 3, 6, 2, 1, 5, 2, 5, 1, 2],
  10: [2, 1, 5, 2, 2, 4, 1, 1, 5, 5, 2, 1, 5, 2, 2, 4, 1, 1],
  11: [3, 5, 2, 2, 9, 2, 1, 2, 3, 1, 3, 3, 5, 2, 2, 9, 2, 1],
  12: [1, 6, 2, 1, 5, 1, 2, 1, 2, 5, 5, 1, 1, 6, 2, 1, 5, 1],
  13: [4, 2, 1, 6, 1, 2, 2, 6, 3, 1, 2, 3, 6, 4, 2, 1, 6, 1],
  14: [2, 1, 2, 5, 5, 1, 5, 5, 2, 5, 1, 2, 5, 5, 2, 1, 2, 5], // index 15 (age 96): raw print typo 'i' -> fixed 1
  15: [3, 1, 2, 2, 6, 3, 1, 2, 3, 6, 6, 2, 1, 2, 5, 3, 1, 2],
  16: [1, 4, 2, 3, 1, 2, 4, 2, 3, 8, 3, 1, 8, 2, 1, 3, 1, 4],
  17: [2, 2, 1, 6, 1, 2, 2, 6, 3, 1, 2, 3, 6, 6, 2, 1, 5, 2],
  18: [3, 6, 2, 1, 5, 2, 5, 1, 2, 5, 5, 1, 1, 5, 2, 2, 1, 2],
});

// No. 104 (p. 67): Pancasuda Rakam (NOTE: 5=Bumi Kapetak, 6=Satriya Wirang — SWAPPED vs No. 22!)
export const PANCASUDA_RAKAM_NO104 = {
  1: 'Segara wasesa — banyak rejeki dan segala perbuatannya baik.',
  2: 'Tunggak semi — selalu mempunyai rejeki.',
  3: 'Satriya wibawa — selalu menemukan keenakan.',
  4: 'Sumur sinaba — dapat menjadi tempat pengungsian.',
  5: 'Bumi kapetak — dapat menjadi petani.',
  6: 'Satriya wirang — selalu mendapatkan rintangan / malu.',
  7: 'Lebu katiub angin — selalu berada dalam kekurangan dan sering berpindah tempat.',
};

// No. 106 (p. 68): Pembagian 9
export const WATAK_MOD9_NO106 = {
  1: 'Dangu watu — kebahagiaannya besar sampai tua.',
  2: 'Jagur macan — banyak musuh, banyak celaka.',
  3: 'Gigis bumi — pengaruhnya besar dan ditakuti orang.',
  4: 'Kerangan srengenge — banyak celaka, meski menjadi priyayi masih menderita kemiskinan.',
  5: 'Nohan rembulan — banyak beruntung.',
  6: 'Wogan uler — miskin.',
  7: 'Tulus banyu — dalam segala pekerjaan baik.',
  8: 'Wurung geni — celaka.',
  9: 'Dadi kayu — dicintai bangsawan, keberuntungan selamanya.',
};

// No. 107 (p. 69): Pembagian 8
export const WATAK_MOD8_NO107 = {
  1: 'Ginuron, keringan — dihormati, tempat orang bertanya.',
  2: 'Dur, raben, apesan — curang, sering beristri, sering celaka/sengsara.',
  3: 'Nglampra, mblaur — tempat tinggalnya tidak menentu.',
  4: 'Brama panas — tamak sifatnya (serakah).',
  5: 'Kuat kemenangan — kuat dan menang.',
  6: 'Cantula — buruk.',
  7: 'Punjul — dalam segala hal berlebihan.',
  8: 'Ilmu lantipan — pandai dalam segala ilmu.',
};

// No. 114 (p. 78): Watak Nama (Siklus 21; offset 5..25)
export const WATAK_NAMA_NO114 = [
  'Bumi bungkil budine iku — rendah budinya.',
  'Sri bodo ati dadine — bodoh tetapi baik hati.',
  'Langkah lengguk lengus karepe — sombong, seenaknya berbicara.',
  'Naga ber nalare — terang hatinya (pandai).',
  'Jaran makewuh karepe — pendiriannya tidak tetap.',
  'Banteng diri karepe — merasa lebih berharga dari orang lain.',
  'Prau angarahi karepe — selalu mencari keuntungan.',
  'Piting iku mangandilan — berfikirnya tidak jernih.',
  'Macan pinter pangarahe — siasatnya pandai mencapai maksud.',
  'Gunung manggon iku — teguh hatinya.',
  'Traju lumuh kasor karepe — keinginannya tidak dapat dihalangi.',
  'Klabang ladak atine — suka memfitnah.',
  'Tiba rikating karya dadine — ingin menyelesaikan sesuatu dengan cepat.',
  'Iwak bodo ati dadine — bodoh.',
  'Banyu watake iya atos — baik budi dan teguh hatinya.',
  'Panah ladak satenagane — segalanya keras (perbuatan & perkataan).',
  'Cakra kakehan karsa iku — banyak keinginannya.',
  'Bayi pinter pangarahe iku — pandai bersiasat mencapai maksud.',
  'Ratu bodo atine dadi — bodoh tetapi berpengaruh karena baik budinya.',
  'Baya rikat ing karepe — terlampau tergesa-gesa tanpa berfikir dulu.',
  'Pangulu galak ing wicara — perkataannya tajam.',
];

// No. 116 (pp. 80–81): 12 Ramalan Nabi (Neptu Standar 7..18)
export const RAMALAN_NABI_NO116 = Object.freeze({
  7: { nabi: 'Nabi Yunus', desc: 'Banyak anak, mata pencaharian tak tetap, banyak godaan. Penolak: sedekah timah 1 tail.' },
  8: { nabi: 'Nabi Ayub', desc: 'Sering cekcok, makan serba lezat. Pantangan: telur; sedekah kapas 1 tail.' },
  9: { nabi: 'Nabi Musa', desc: 'Banyak keinginannya, menang perang, menginginkan kebaikan; diingatkan menjaga nama baik keluarga dan menjauhi sifat dengki. Pantangan: daging kambing; sedekah sehelai kain.' },
  10: { nabi: 'Nabi Nuh', desc: 'Cocok berdagang & bertani. Pantangan: daging hewan terbang; sedekah kain.' },
  11: { nabi: 'Nabi Idris', desc: 'Jauh dari celaka, senang berbuat baik. Pantangan: emping beras; sedekah ikan.' },
  12: { nabi: 'Nabi Ibrahim', desc: 'Dekat masjid, rezeki sah. Pantangan: otak (suhunan); mandi tuk pitu tgl 15.' },
  13: { nabi: 'Nabi Adam', desc: 'Beruntung, banyak akal, anak banyak baik. Pantangan: daging hewan terbang; sedekah keris.' },
  14: { nabi: 'Nabi Sulaiman', desc: 'Kaya uang & pengetahuan, dihormati, jarang anak. Sedekah kain hitam/merah.' },
  15: { nabi: 'Nabi Daud', desc: 'Banyak anak, kesenangan bersama anak istri. Sedekah perak 5 dinar 10 saga.' },
  16: { nabi: 'Nabi Isa', desc: 'Mendapat anugerah, dicintai orang, kadang merasa berat hati. Sedekah beras merah sefitrah & ayam merah.' },
  17: { nabi: 'Nabi Mohammad', desc: 'Suka ibadah & berbuat baik, besar celaka & besar anugerah. Sedekah kain dodod putih.' },
  18: { nabi: 'Nabi Yusup', desc: 'Banyak untung, kaya, waspada celaka. Sedekah kain dodod kuning.' },
});

// No. 117 (pp. 82–84): 12 PERBINTANGAN BERBASIS NEPTU WETON 7..18 (VERBATIM DARI HLM. 82–84!)
export const PERBINTANGAN_WETON_NO117 = Object.freeze({
  7:  { name: 'Bintang Mijan', origin: 'Al-Mizan (Libra)', ally: 'Bintang Kuda', enemy: 'Bintang Jadi', ring: 'Cincin bermata hijau', glory: 'Sabtu bulan Besar', misfortune: 'Jum\'at bulan Rejeb', note: 'Banyak untung dan banyak godaan, kesaktian angin, berbicara atas dasar kenyataan; keluhan khas di kepala.' },
  8:  { name: 'Bintang Arab', origin: 'Al-\'Aqrab (Scorpio)', ally: 'Bintang Sur', enemy: 'Bintang Kuda', ring: 'Cincin bermata hitam', glory: 'Rabu bulan Ruwah', misfortune: 'Selasa bulan Maulud', note: 'Dicintai orang, cocok mengabdi pada orang besar, kaya harta benda dan beruntung lewat persaudaraan; keluhan di tenggorokan, pening, dan lesu.' },
  9:  { name: 'Bintang Kukus', origin: 'Al-Qaus (Sagittarius)', ally: 'Bintang Jun', enemy: 'Bintang Surtan', ring: 'Cincin bermata putih', glory: 'Kamis bulan Puasa', misfortune: 'Rabu bulan Syawal', note: 'Dicintai orang besar, rambut hitam, luhur budi, baik hati dan penyayang, namun tutur kata bisa terasa panas sehingga mudah bermusuhan; keturunan banyak anak wanita, orang tuanya sentosa; penyakit khas pusing & waspada racun makanan.' },
  10: { name: 'Bintang Jadi', origin: 'Al-Jady (Capricorn)', ally: 'Bintang Surtan', enemy: 'Bintang Sada', ring: 'Cincin bermata hitam', glory: 'Rabu bulan Rabiulawal', misfortune: 'Sabtu bulan Syawal', note: 'Banyak untung, berpendirian keras hati; diingatkan berhati-hati terhadap hewan bertanduk/kuda/hewan buas.' },
  11: { name: 'Bintang Dalu', origin: 'Ad-Dalw (Aquarius)', ally: 'Bintang Sada', enemy: 'Bintang Mijan', ring: 'Cincin bermata merah', glory: 'Jum\'at bulan Dulkaidah', misfortune: 'Selasa bulan Jumadilakir', note: 'Sopan santun, warna kulit putih kemerahan, rambut hitam, tutur kata enak didengar; berpeluang menerima harta warisan.' },
  12: { name: 'Bintang Kuda', origin: 'Al-Hut (Pisces)', ally: 'Bintang Sumbul', enemy: 'Bintang Sada', ring: 'Cincin bermata merah', glory: 'Kamis bulan Besar', misfortune: 'Selasa bulan Rejeb', note: 'Banyak rezeki, anak laki-laki banyak, berwatak keras bila marah dan cemburu; waspada fitnah & surut rezeki di usia 50 tahun (lingsir tuwuh).' },
  13: { name: 'Bintang Asma', origin: 'Al-Hamal (Aries)', ally: 'Bintang Mijan', enemy: 'Bintang Arab', ring: 'Cincin bermata putih', glory: 'Ahad bulan Syawal', misfortune: 'Sabtu bulan Ruwah', note: 'Pekerja keras, disenangi sesama, dihormati; pantangan tradisi merantau jauh dan pakaian kuning; waspada sakit perut/panas/kepala di usia 20 atau 30 tahun.' },
  14: { name: 'Bintang Sur', origin: 'Ath-Thaur (Taurus)', ally: 'Bintang Arab', enemy: 'Bintang Dalu', ring: 'Cincin berwarna putih', glory: 'Rabu bulan Sapar', misfortune: 'Sabtu bulan Ruwah', note: 'Kulit agak kemerahan, muka lebar, leher jenjang, dada bidang, bicaranya dipercaya dan hasil kerjanya sangat baik; jodoh dari jauh/luar negeri; pantang memaki orang; waspada sakit perut usia 12 atau 18 tahun.' },
  15: { name: 'Bintang Jun', origin: 'Al-Jauza\' (Gemini)', ally: 'Bintang Kukus', enemy: 'Bintang Sada', ring: 'Cincin bermata hitam', glory: 'Ahad bulan Rabiulawal', misfortune: 'Rabu bulan Puasa', note: 'Tutur kata lemah lembut, tangkas, rajin bekerja, banyak anak, senang berbuat baik; kurang cocok jual beli dan waspada bahaya api; keluhan panas & pening.' },
  16: { name: 'Bintang Surtan', origin: 'As-Saratan (Cancer)', ally: 'Bintang Arab', enemy: 'Bintang Dalu', ring: 'Cincin bermata hijau', glory: 'Rabu bulan Syawal', misfortune: 'Ahad bulan Jumadilawal', note: 'Tubuh sedang, warna kulit kuning kehijauan, ada tanda/toh di perut, berwatak tegas dan pencemburu; waspada sakit saat usia 7 bulan.' },
  17: { name: 'Bintang Sada', origin: 'Al-Asad (Leo)', ally: 'Bintang Arab', enemy: 'Bintang Mijan', ring: 'Cincin bermata merah', glory: 'Ahad bulan Jumadilawal', misfortune: 'Sabtu bulan Besar', note: 'Sopan santun, sabar, ikhlas, manis tutur katanya, giat bekerja; pada usia 40 tahun (setengah tuwuh) rezeki sempat menyusut & kurang cocok berdagang; keluhan di perut.' },
  18: { name: 'Bintang Sumbul', origin: 'As-Sunbulah (Virgo)', ally: 'Bintang Arab', enemy: 'Bintang Kuda', ring: 'Cincin bermata hijau', glory: 'Rabu bulan Jumadilakir', misfortune: 'Sabtu bulan Dulkaidah', note: 'Kulit putih kemerahan, banyak pengetahuan, kaya, cocok bertani/menanam; pantangan tradisi melakukan perjalanan malam hari.' },
});

// No. 118 (pp. 84–90): 30 Wuku Pawukon + Kala Mod 10
export const KALA_WUKU_MOD10 = {
  1: { seat: 'Timur Laut', facing: 'Barat Daya' }, 2: { seat: 'Barat', facing: 'Timur' },
  3: { seat: 'Tenggara', facing: 'Barat Laut' }, 4: { seat: 'Bawah', facing: 'Atas (dilarang memanjat 7 hari)' },
  5: { seat: 'Barat Laut', facing: 'Tenggara' }, 6: { seat: 'Selatan', facing: 'Utara' },
  7: { seat: 'Atas', facing: 'Bawah (dilarang memanjat 7 hari)' }, 8: { seat: 'Utara', facing: 'Selatan' },
  9: { seat: 'Barat Daya', facing: 'Timur Laut' }, 10: { seat: 'Timur', facing: 'Barat' },
};

export const WUKU_30_NO118 = [
  { num: 1, name: 'Sinta', dewa: 'Batara Yamadipati', kayu: 'Gendayakan', burung: 'Gagak', candra: 'Wulan kerahinan; celaka setengah tua', errata: 'Teks cetak Kala hadap Selatan (seharusnya Barat Daya).' },
  { num: 2, name: 'Landep', dewa: 'Batara Maha Dewa', kayu: 'Gendayakan', burung: 'Atat kembang', candra: 'Sinar matahari; waspada kejatuhan kayu' },
  { num: 3, name: 'Wukir', dewa: 'Batara Mahayekti', kayu: 'Nagasari', burung: 'Manyar', candra: 'Indah dari jauh; celaka difitnah' },
  { num: 4, name: 'Kurantil', dewa: 'Batara Langsur', kayu: 'Ingas', burung: 'Slinditan', candra: 'Anggara kasih nuju wogan; celaka memanjat' },
  { num: 5, name: 'Tolu', dewa: 'Batara Bayu', kayu: '[tidak tercetak di babon hlm. 83/85]', kayuRecovered: 'Walikukun / Wijayamulya (tradisi Pawukon Jawa)', burung: 'Branjangan', candra: 'Lengkawa kuwung; celaka taring/tanduk', errata: 'Atribut kayu memang tidak tercetak sejak babon Jawa hlm. 83; tradisi Pawukon mencatat kayu Walikukun/Wijayamulya.' },
  { num: 6, name: 'Gumbrek', dewa: 'Batara Cakra', kayu: 'Waringin', burung: 'Ayam hutan', candra: 'Geter pater wong tinungku abane; celaka tenggelam' },
  { num: 7, name: 'Warigalit', dewa: 'Batara Asmara', kayu: 'Sulastri', burung: 'Kepodang', candra: 'Tan nganti sandang pangane; celaka tersangkut' },
  { num: 8, name: 'Warigagung', dewa: 'Batara Maharesi', kayu: 'Cemara', burung: 'Betet', candra: 'Ketug lindu; celaka dibuat sahabat' },
  { num: 9, name: 'Julungwangi', dewa: 'Batara Sambo', kayu: 'Cempaka', burung: 'Ketilang', candra: 'Ikhlas, disayangi bangsawan; celaka diterkam singa' },
  { num: 10, name: 'Sungsang', dewa: 'Batara Gana', kayu: 'Tangan', burung: 'Nuri', candra: 'Mega mendung; celaka terkena besi' },
  { num: 11, name: 'Galungan', dewa: 'Batara Kamajaya', kayu: 'Tangan', burung: 'Bido', candra: 'Andap asor; celaka berkelahi' },
  { num: 12, name: 'Kuningan', dewa: 'Batara Indra', kayu: 'Wijayakusuma', burung: 'Rang-urangan', candra: 'Pinuteja (berhati selamat); celaka diamuk', errata: 'Kalimat Kala hilang di teks hlm. 86 (diambil dari diagram hlm. 90: Barat).' },
  { num: 13, name: 'Langkir', dewa: 'Batara Kala', kayu: 'Cemara sol & Ingas', burung: 'Gemak', candra: 'Uripe sarwa oyod; celaka kecurian & berkelahi' },
  { num: 14, name: 'Mondasia', dewa: 'Batara Brahma', kayu: 'Asam', burung: 'Platuk bawang', candra: 'Anggarakasih (pelindung); celaka kena taring' },
  { num: 15, name: 'Julungpujud', dewa: 'Batara Guritna', kayu: 'Rembuyut', burung: 'Emprit tondang', candra: 'Lengkawa; celaka ditenung/guna-guna' },
  { num: 16, name: 'Pahang', dewa: 'Batara Tantra', kayu: 'Gendayakan', burung: 'Cocak', candra: 'Ora pinuju ngati; celaka dianiaya' },
  { num: 17, name: 'Kuruwelut', dewa: 'Batara Wisnu', kayu: 'Parijata', burung: 'Sepahan', candra: 'Air dalam pasu jernih (selalu selamat); celaka peluru' },
  { num: 18, name: 'Marakeh', dewa: 'Batara Surenggana', kayu: 'Trengguli', burung: 'Tidak berburung (ora duwe manuk — lambang pantangan bepergian jauh)', candra: 'Damar agung marapit; celaka dianiaya' },
  { num: 19, name: 'Tambir', dewa: 'Batara Siwa', kayu: 'Kayu beracun', burung: 'Prenjak', candra: 'Anggara kasih upas racun; celaka difitnah' },
  { num: 20, name: 'Madangkungan', dewa: 'Batara Basuki', kayu: 'Plasa', burung: 'Pelung', candra: 'Unen-unen kang mbarung; celaka ancaman malam' },
  { num: 21, name: 'Maktal', dewa: 'Batara Sakri', kayu: 'Nagasari', burung: 'Ayam hutan', candra: 'Poncawarna amor angin (berhati lapang); celaka berkelahi' },
  { num: 22, name: 'Wuye', dewa: 'Batara Kuwera', kayu: 'Tal', burung: 'Gogik', candra: 'Getih tinubing ngarum-arum; cepat putus asa' },
  { num: 23, name: 'Manail', dewa: 'Batara Gatra', kayu: 'Tigaron', burung: 'Sepahan', candra: 'Lintang agung awor mungsuh; celaka kena besi' },
  { num: 24, name: 'Prangbakat', dewa: 'Batara Bisma', kayu: 'Tirisan', burung: 'Urang-urangan', candra: 'Anggarakasih wesi katen purasani; celaka memanjat' },
  { num: 25, name: 'Bala', dewa: 'Batara Durga', kayu: 'Cemara', burung: 'Ayam hutan', candra: 'Sarwa tiba ing sela mangsa; celaka diracun/tenung' },
  { num: 26, name: 'Wugu', dewa: 'Batara Singajanma', kayu: 'Wuni', burung: 'Kepodang', candra: 'Akasa awang-awang (hati terbuka); celaka racun' },
  { num: 27, name: 'Wayang', dewa: 'Batara Sri', kayu: 'Cempaka', burung: 'Ayam hutan', candra: 'Pradangga pati (membuat jelas); celaka serangan' },
  { num: 28, name: 'Kulawu', dewa: 'Batara Sadana', kayu: 'Tal', burung: 'Nuri', candra: 'Bun tiba ing sendang agung; celaka racun/ular' },
  { num: 29, name: 'Dukut', dewa: 'Batara Sakri', kayu: 'Pandan', burung: 'Ayam hutan', candra: 'Suket tunggal asri; celaka di medan perang' },
  { num: 30, name: 'Watugunung', dewa: 'Batara Anantaboga', kayu: 'Wijayakusuma', burung: 'Gogik', candra: 'Gerah uripe; celaka dianiaya' },
];

// No. 136 (p. 114): Naga Tahun 4 Kuartal
export const NAGA_BETALJEMUR_NO136 = [
  { months: [1, 2, 3], label: 'Sura, Sapar, Rabiulawal', kepala: 'Timur', ekor: 'Barat', punggung: 'Utara', perut: 'Selatan' },
  { months: [4, 5, 6], label: 'Rabiulakir, Jumadilawal, Jumadilakir', kepala: 'Utara', ekor: 'Selatan', punggung: 'Barat', perut: 'Timur' },
  { months: [7, 8, 9], label: 'Rejeb, Ruwah, Puasa', kepala: 'Barat', ekor: 'Timur', punggung: 'Selatan', perut: 'Utara' },
  { months: [10, 11, 12], label: 'Sawal, Dulkaidah, Besar', kepala: 'Selatan', ekor: 'Utara', punggung: 'Timur', perut: 'Barat' },
];

// No. 140 (p. 115): Rijalolah 10 Hari (Row 6 raw print = Barat duplicate; CCW compass missing Tenggara!)
export const RIJALOLAH_NO140 = {
  1: { raw: 'Langit memanggul gelap', fixed: 'Langit memanggul gelap' },
  2: { raw: 'Bumi memanggul naga', fixed: 'Bumi memanggul naga' },
  3: { raw: 'Barat memanggul harimau', fixed: 'Barat memanggul harimau' },
  4: { raw: 'Barat Daya memanggul sapi', fixed: 'Barat Daya memanggul sapi' },
  5: { raw: 'Selatan memanggul kuldi', fixed: 'Selatan memanggul kuldi' },
  6: { raw: 'Barat memanggul badak [DUPLIKAT CETAK]', fixed: 'Tenggara memanggul badak', hasErrata: true },
  7: { raw: 'Timur memanggul gajah', fixed: 'Timur memanggul gajah' },
  8: { raw: 'Timur Laut memanggul api', fixed: 'Timur Laut memanggul api' },
  9: { raw: 'Utara memanggul api', fixed: 'Utara memanggul api' },
  10: { raw: 'Barat Laut memanggul angin', fixed: 'Barat Laut memanggul angin' },
};

// No. 147 (p. 121): Saat Agung 7x7 (Rabu Wiji raw = '1 - 1', fixed = '1 - 3')
export const SAAT_AGUNG_NO147 = Object.freeze({
  Ahad:     ['6-8', '8-10', '10-11', '11-13', '13-15', '15-17', '17-18'],
  Senin:    ['4-6', '6-8', '8-9', '9-11', '11-13', '13-15', '15-16'],
  Selasa:   ['2-4', '4-6', '6-7', '7-9', '9-11', '11-13', '13-14'],
  Rabu:     ['1-3', '3-5', '5-6', '6-8', '8-10', '10-12', '12-13'], // raw[0] = '1-1'
  Kamis:    ['11-1', '1-3', '3-4', '4-6', '6-8', '8-10', '10-11'],
  'Jum\'at':['9-11', '11-1', '1-2', '2-4', '4-6', '6-8', '8-9'],
  Sabtu:    ['7-9', '9-11', '11-12', '12-2', '2-4', '4-6', '6-7'],
});
export const SAAT_AGUNG_NAMES = [
  { name: '1. Wiji', status: 'Baik' }, { name: '2. Cahya', status: 'Baik' }, { name: '3. Lara', status: 'Jelek' },
  { name: '4. Rejeki', status: 'Baik' }, { name: '5. Malaekat', status: 'Jelek' }, { name: '6. Puji', status: 'Jelek' }, { name: '7. Pati', status: 'Jelek' },
];

// No. 307 (p. 230): Pranata Mangsa 350 Hari (10 x 35 Weton-locked! Kasapuluh Bedug raw=9 -> fixed=2)
export const PRANATA_MANGSA_350_NO307 = [
  { num: 1, name: 'Kasa', startWeton: 'Selasa Legi', days: 41, bedugRaw: 3, bedugFixed: 3, asar: 10, candra: 'Sotya sinarawedi.' },
  { num: 2, name: 'Karo', startWeton: 'Senin Paing', days: 23, bedugRaw: 2, bedugFixed: 2, asar: 9, candra: 'Rontoging tarulata.' },
  { num: 3, name: 'Katelu', startWeton: 'Rabu Kliwon', days: 23, bedugRaw: 1, bedugFixed: 1, asar: 8, candra: 'Wiji tuwuh sinimpenan.' },
  { num: 4, name: 'Kapat', startWeton: 'Jum\'at Pon', days: 24, bedugRaw: 0, bedugFixed: 0, asar: 7, candra: 'Lung-lungan tumelung.' },
  { num: 5, name: 'Kalima', startWeton: 'Senin Paing', days: 25, bedugRaw: 1, bedugFixed: 1, asar: 8, candra: 'Pancuran muncar.' },
  { num: 6, name: 'Kanem', startWeton: 'Jum\'at Paing', days: 41, bedugRaw: 2, bedugFixed: 2, asar: 9, candra: 'Gentong pecah.' },
  { num: 7, name: 'Kapitu', startWeton: 'Kamis Pon', days: 41, bedugRaw: 1, bedugFixed: 1, asar: 8, candra: 'Udan rasa mulya.' },
  { num: 8, name: 'Kawolu', startWeton: 'Rabu Wage', days: 25, bedugRaw: 0, bedugFixed: 0, asar: 7, candra: 'Sri rasa mulya.' },
  { num: 9, name: 'Kasanga', startWeton: 'Ahad Wage', days: 24, bedugRaw: 1, bedugFixed: 1, asar: 8, candra: 'Wedaring Wacana.' },
  { num: 10, name: 'Kasapuluh', startWeton: 'Rabu Pon', days: 23, bedugRaw: 9, bedugFixed: 2, asar: 9, candra: 'Wijining locana.', hasErrata: true },
  { num: 11, name: 'Desta', startWeton: 'Jum\'at Legi', days: 19, bedugRaw: 3, bedugFixed: 3, asar: 10, candra: 'Sekar Lesahing jagad.' },
  { num: 12, name: 'Sada', startWeton: 'Rabu Kliwon', days: 41, bedugRaw: 3, bedugFixed: 3, asar: 11, candra: 'Surya numpang arga.' },
];

// No. 312 (p. 233): 4 Windu
export const FOUR_WINDU_NO312 = Object.freeze({
  Adi: { dir: 'Tenggara', desc: 'Raja panjang usia, namun banyak yang berani terhadap orang tua/tuannya.' },
  Kuntara: { dir: 'Barat Daya', desc: 'Raja panjang usia, pertengahan windu banyak bawahan berani pada tuannya & perang besar.' },
  Sangara: { dir: 'Timur Laut', desc: 'Panjang usia, makanan mahal; musuh dari Timur Laut merobohkan negara.' },
  Sancaya: { dir: 'Barat Laut', desc: 'Tidak panjang usia dan negara mengalami kerusakan.' },
});

// No. 34 (pp. 22–23): Memilih Hari Akad Nikah 3 Jenis (Occurrence ke-1..5 dalam bulan Jawa 30 hari)
// Keys: weekdayIndex (0=Ahad..6=Sabtu) -> array of 5 strings for occurrence 1..5
export const AKAD_HARI_NO34_JENIS1 = Object.freeze({
  5: ['Harja', 'Musuh Allah', 'Pati', 'Beruntung', 'Mendapat sahabat'],
  6: ['Serba tak tercapai', 'Musuh Allah', 'Besar nafsunya', 'Harja', 'Beruntung'],
  0: ['Serba tak tercapai', 'Harja', 'Pati', 'Berbahagia', 'Berdosa besar'],
  1: ['Musuh Allah', 'Harja', 'Sering mendapat hal tak menyenangkan', 'Beruntung', 'Aral Melintang'],
  2: ['Serba tak tercapai', 'Musuh Allah', 'Berdosa besar', 'Harja', 'Arah Melintang'],
  3: ['Serba tak tercapai', 'Harja', 'Pati', 'Senang', 'Sering mendapat hal tak menyenangkan'],
  4: ['Serba tak tercapai', 'Musuh Allah', 'Harja', 'Minta dihormat', 'Berdosa besar'],
});

export const AKAD_HARI_NO34_JENIS2 = Object.freeze({
  5: ['Harja', 'Musuh Allah', 'Pati', 'Tercapai maksudnya', 'Harja'],
  6: ['Musuh Allah', 'Serba tak tercapai', 'Banyak senang', 'Beruntung', 'Harja'],
  0: ['Serba tak tercapai', 'Harja', 'Musuh Allah', 'Beruntung', 'Harja'],
  1: ['Serba tak tercapai', 'Harja', 'Banyak senang', 'Musuh Allah', 'Mendapat kesenangan'],
  2: ['Serba tak tercapai', 'Banyak senang', 'Sering mendapat hal tak menyenangkan', 'Harja', 'Makmur'],
  3: ['Banyak senang', 'Harja', 'Pati', 'Harja', 'Musuh Allah'],
  4: ['Serba tak tercapai', 'Musuh Allah', 'Harja', 'Mendapat sahabat', 'Pati'],
});

export const AKAD_HARI_NO34_JENIS3 = Object.freeze({
  5: ['Harja', 'Musuh Allah', 'Rintangan Besar', 'Pati', 'Harja'],
  6: ['Musuh Allah', 'Serba tak tercapai', 'Murka', 'Harja', 'Harja'],
  0: ['Serba tak tercapai', 'Harja', 'Susah', 'Harja', 'Harja'],
  1: ['Serba tak tercapai', 'Harja', 'Susah', 'Harja', 'Musuh Allah'],
  2: ['Musuh Allah', 'Serba tak tercapai', 'Sering mendapat hal tak menyenangkan', 'Harja', 'Pati'],
  3: ['Kikir', 'Harja', 'Pati', 'Harja', 'Musuh Allah'],
  4: ['Serba tak tercapai', 'Musuh Allah', 'Harja', 'Sering dikerumungi orang', 'Musuh Allah'],
});

// No. 35 (p. 24): 5 Slot Saat Ijab (2j 24m): Nama Nabi (Tanggal mod* 5) × Kualitas (Pasaran)
export const SAAT_IJAB_SLOTS_NO35 = Object.freeze(['06.00–08.23', '08.24–10.47', '10.48–13.11', '13.12–15.35', '15.36–17.59']);
export const SAAT_IJAB_PROPHETS_NO35 = Object.freeze(['Ahmad', 'Jibrail', 'Ibrahim', 'Yusuf', 'Israil']);
export const SAAT_IJAB_QUALITY_NO35 = Object.freeze(['Pitutur', 'Rejeki', 'Slamet', 'Pangkalan', 'Pacakwesi']);
// Pasaran start offset into SAAT_IJAB_QUALITY_NO35 (Legi=0, Paing=1, Pon=2, Wage=3, Kliwon=4)
export const SAAT_IJAB_PASARAN_OFFSET = Object.freeze({ Legi: 0, Paing: 1, Pon: 2, Wage: 3, Kliwon: 4 });

// No. 37 (p. 25): Bintang Suhara (Jam Ijab)
export const BINTANG_SUHARA_NO37 = Object.freeze({
  0: { siang: '07.00–14.00', malam: '24.00' },
  1: { siang: '11.00', malam: '21.00–04.00' },
  2: { siang: '08.00–15.00', malam: '18.00–01.00' },
  3: { siang: '12.00', malam: '22.00–05.00' },
  4: { siang: '09.00–16.00', malam: '19.00–02.00' },
  5: { siang: '06.00–13.00', malam: '23.00' },
  6: { siang: '10.00–18.00', malam: '20.00–03.00' },
});

// No. 39 (p. 26): Hari Baik Memasang Tarub (Neptu Standar 7..18)
export const TARUB_NO39 = Object.freeze({
  7: { good: true, text: 'Aman tenteram dan baik' },
  13: { good: true, text: 'Aman tenteram dan baik' },
  10: { good: true, text: 'Temen dan Luhur, baik' },
  16: { good: true, text: 'Temen dan Luhur, baik' },
  8: { good: false, text: 'Siluman Pria, tidak baik' },
  14: { good: false, text: 'Siluman Pria, tidak baik' },
  9: { good: false, text: 'Dodok Atung, tidak baik' },
  15: { good: false, text: 'Dodok Atung, tidak baik' },
  11: { good: false, text: 'Siluman Wanita, tidak baik' },
  17: { good: false, text: 'Siluman Wanita, tidak baik' },
  12: { good: false, text: 'Bencana, tidak baik' },
  18: { good: false, text: 'Bencana, tidak baik' },
});

// No. 337 (pp. 248–252): Ilmu Nujum 21 Soal Pertanyaan & Bagian 1–6 (Bagian 1-R, 4-H, 5-N/O flagged!)
export const ILMU_NUJUM_21_QUESTIONS = [
  'I. Kemauan saya dapat tercapai atau tidak.',
  'II. Keuntungan saya sampai atau tidak.',
  'III. Dalam berdagang saya memperoleh untung atau tidak.',
  'IV. Keuntungan saya di sini atau di negeri lain.',
  'V. Orang yang telah pergi dapat pulang atau tidak.',
  'VI. Barang yang hilang dapat diketemukan atau tidak.',
  'VII. Sanak itu hatinya selamat atau tidak.',
  'VIII. Selamat atau tidak orang yang berjalan.',
  'IX. Orang itu mencintai saya atau tidak.',
  'X. Perkawinan itu baik atau tidak.',
  'XI. Baik tidakkah muka si suami atau si isteri.',
  'XII. Yang keluar pria atau wanita, ketika mengandung.',
  'XIII. Dapat sembuh atau tidak orang yang sakit.',
  'XIV. Orang yang kesusahan dapat dimaafkan atau tidak.',
  'XV. Banyak tidakkah halangan hari ini.',
  'XVI. Impian itu baik atau tidak.',
  'XVII. Keduten itu baik atau tidak.',
  'XVIII. Keuntungannya ada di daratan ataukah di lautan.',
  'XIX. Orang yang terkena perkara itu kalah atau menang.',
  'XX. Orang yang berperang hidup atau mati.',
  'XXI. Orang yang telah bercerai dapat menikah kembali atau tidak.',
];

// 3 sel yang hilang/tergeser di cetakan Indonesia 1994 (hlm. 250–252), dipulihkan VERBATIM dari babon Jawa asli
// (Kitab Primbon Betaljemur Adammakna, Soemodidjojo Mahadewa, hlm. 236–237 / jv.wikisource.org)!
export const ILMU_NUJUM_RECOVERED_FROM_BABON = Object.freeze({
  '1:R': {
    javanese: 'Wong kang lunga lawas mulihé.',
    indonesian: 'Orang yang pergi lama pulangnya.',
    citation: 'Babon Jawa Betaljemur Adammakna (Soemodidjojo Mahadewa, hlm. 236 — Bagian 1 Huruf R)',
  },
  '4:H': {
    javanese: 'Ing dharatan bisa uga untung ora kaharu-biru.',
    indonesian: 'Di daratan bisa juga beruntung tanpa gangguan / huru-hara.',
    citation: 'Babon Jawa Betaljemur Adammakna (Soemodidjojo Mahadewa, hlm. 237 — Bagian 4 Huruf H)',
  },
  '5:O': {
    javanese: 'Metu lanang cepak cilakané.',
    indonesian: 'Lahir bayi laki-laki, dekat dengan celaka (perlu kewaspadaan & doa keselamatan).',
    citation: 'Babon Jawa Betaljemur Adammakna (Soemodidjojo Mahadewa, hlm. 237 — Bagian 5 Huruf O)',
  },
});

// LENGKAP 21 BAGIAN × 21 HURUF = 441 SEL (No. 337 Ilmu Nujum, hlm. 250–260 + verifikasi silang Babon Jawa hlm. 236–246)!
export const ILMU_NUJUM_BAGIAN_1_21 = Object.freeze({
  1: {
    A: 'Kemauannya dapat tercapai.', B: 'Tidak sampai bercerai.', C: 'Yang berperang tidak mati, hanya luka-luka.',
    D: 'Hari itu pembicaraannya kalah dan tunggulah hari lain.', E: 'Keuntungannya ada di lautan.',
    F: 'Keduten, akan ada berita kesusahan.', G: 'Impian akan kesusahan.', H: 'Hari ini banyak celakanya.',
    I: 'Kesusahannya dimaafkan.', J: 'Penyakitnya menjadi sebab meninggal.',
    K: 'Yang hamil melahirkan wanita dengan selamat.', L: 'Jika pria istrinya cantik, jika wanita bersuami jelek.',
    M: 'Menikah saat itu banyak celakanya.', N: 'Hanya baik di lahirnya, tetapi batinnya tidak.',
    O: 'Selamat pada hari itu.', P: 'Sanak itu hatinya tidak benar.',
    Q: 'Tidak hilang, lama kelamaan akan bertemu. [Catatan cetak hlm. 250: salah label huruf O]',
    R: null, // HILANG DI CETAKAN INDONESIA 1994 hlm. 250 -> dipulihkan di ILMU_NUJUM_RECOVERED_FROM_BABON['1:R']!
    S: 'Keberuntungannya ada di negeri lain.', T: 'Mendapatkan kerugian dalam bulan ini.', U: 'Tidak sampai beruntung.',
  },
  2: {
    A: 'Keberuntungan di negeri lain.', B: 'Jika tidak memperoleh pertolongan, tidak akan tercapai keinginannya.',
    C: 'Dapat kembali dengan istrinya dan tidak akan pernah berpisah kembali.', D: 'Yang berperang akan meninggal.',
    E: 'Tidak kalah dalam bertengkar, tetapi akan banyak mengeluarkan uang.', F: 'Keberuntungan ada di darat.',
    G: 'Keduten, akan bertemu dengan saudaranya.', H: 'Impiannya akan mendapatkan uang.',
    I: 'Hari ini tidak memperoleh halangan.', J: 'Tidak dapat dimaafkan dan jatuh pada celaka.',
    K: 'Sakitnya lekas sembuh.', L: 'Lahir pria dan panjang usianya.', M: 'Istrinya tidak baik, suaminya baik.',
    N: 'Pernikahan tersebut baik atas kehendak Allah.', O: 'Jika akan dicintai, jangan lupa kepada orang tuanya.',
    P: 'Jangan berjalan, tidak baik, akan memperoleh celaka.', Q: 'Sanak itu hatinya benar.',
    R: 'Barangnya hilang diambil pegawainya dan tidak dapat diketemukan.', S: 'Orang yang pergi akan cepat kembali.',
    T: 'Keberuntungannya ada di sini.', U: 'Akan memperoleh untung.',
  },
  3: {
    A: 'Tidak beruntung akibat istrinya.', B: 'Masih lama datangnya keuntungan.', C: 'Keinginannya akan tercapai, tetapi kurang.',
    D: 'Akan kembali setelah bercerai.', E: 'Yang pergi perang menang, akan cepat kembali.',
    F: 'Menang pertengkarannya dan tidak mengeluarkan uang.', G: 'Akan memperoleh keuntungan sedikit di darat.',
    H: 'Keduten, akan mendapatkan kiriman barang.', I: 'Impian tersebut tidak akan baik kejadiannya.',
    J: 'Ada halangan pada hari itu, tetapi ada satu yang jadi.', K: 'Sekali ini dimaafkan, lain kali tidak.',
    L: 'Si sakit dapat tertolong, tetapi lama sembuhnya.', M: 'Lahir bayi wanita dan pendek usianya.',
    N: 'Wajah istrinya tidak baik, wajah suaminya bagus.', O: 'Pernikahan tersebut berakibat tidak baik.',
    P: 'Orang tersebut nampaknya cinta, tetapi membuat celaka.', Q: 'Akan selamat jika berjalan hari ini.',
    R: 'Sanak tersebut dapat dipercaya.', S: 'Barang yang hilang tidak dapat diketemukan.',
    T: 'Orang yang pergi akan cepat kembali.', U: 'Tidak akan memperoleh keuntungan di sini.',
  },
  4: {
    A: 'Keuntungannya nanti jatuh di sini.', B: 'Memperoleh sedikit kerugian.', C: 'Ada keuntungannya, tetapi sedikit.',
    D: 'Tercapai keinginannya, tetapi ada yang menjahilinya.', E: 'Bercerai dan tidak akan kembali lagi.',
    F: 'Yang berperang memperoleh luka bahkan meninggal.', G: 'Pertengkarannya tidak cepat lekas selesai.',
    H: null, // HILANG DI CETAKAN INDONESIA 1994 hlm. 251 -> dipulihkan di ILMU_NUJUM_RECOVERED_FROM_BABON['4:H']!
    I: 'Keduten, akan memperoleh kabar dari saudara.', J: 'Impiannya baik.', K: 'Hari tersebut selamat, jauh dari rintangan.',
    L: 'Kesusahannya tidak dapat dimaafkan.', M: 'Kebutuhannya disediakan dan dapat juga meninggal.',
    N: 'Lahir bayi pria, tidak menurut orang tua.', O: 'Istrinya cantik, suaminya tidak baik.',
    P: 'Pernikahan tersebut baik.', Q: 'Berniat berbuat jahat dan tidak suka.', R: 'Akan selamat jika berjalan hari ini.',
    S: 'Sanak itu berbahaya, hatinya tidak baik.', T: 'Barang yang hilang akan cepat diketemukan.',
    U: 'Orang yang pergi tidak akan kembali jika belum beristri.',
  },
  5: {
    A: 'Yang pergi cepat kembali, tetapi pergi lagi.', B: 'Pindahlah dari sini, keberuntungannya ada di negeri lain.',
    C: 'Selalu memperoleh keuntungan.', D: 'Jika tidak dengan kawan, tidak akan beruntung.',
    E: 'Keinginannya tidak akan tercapai.', F: 'Perceraian karena keinginannya sendiri, tidak dapat kembali.',
    G: 'Yang pergi berperang beruntung memperoleh kehormatan.', H: 'Yang bertengkar tidak dapat diselesaikan sendiri.',
    I: 'Sebaiknya di lautan, karena banyak halangan di darat.', J: 'Keduten, akan bertengkar dengan saudara.',
    K: 'Impian tersebut tidak baik.', L: 'Hari ini mendekati sial / ada halangan.', M: 'Kesusahannya akan cepat hilang.',
    N: 'Orang yang sakit, meninggal dunia. [Koreksi label cetak hlm. 252: tercetak pada huruf O]',
    O: null, // HILANG DI CETAKAN INDONESIA 1994 hlm. 252 -> dipulihkan di ILMU_NUJUM_RECOVERED_FROM_BABON['5:O']!
    P: 'Istrinya tidak baik, suaminya bagus.', Q: 'Pernikahan jangan dibuat keramaian agar selamat.',
    R: 'Orang tersebut cintanya selamanya.', S: 'Akan memperoleh kesusahan jika berjalan hari ini.',
    T: 'Sanak tersebut mempunyai niat terhadap istri kita.', U: 'Barang yang hilang diambil oleh wanita.',
  },
  6: {
    A: 'Yang mengambil miliknya, sanak yang telah baik.', B: 'Cepat kembali saat ini sedang menerangkan masalahnya.',
    C: 'Di mana saja tak beruntung karena hatinya tak jujur.', D: 'Sekarang memperoleh kerugian.',
    E: 'Keuntungannya belum tiba.', F: 'Keinginannya tidak tercapai.',
    G: 'Terjadi perceraian karena bujukan orang, tetapi dapat kembali.', H: 'Yang berperang mati, hilang kepalanya.',
    I: 'Bertengkar dan tidak cepat selesai.', J: 'Keuntungannya di lautan.', K: 'Keduten, sanak yang dicintai datang.',
    L: 'Impiannya akan memperoleh celaka.', M: 'Pada hari ini, selamat.', N: 'Tidak dimaafkan, tiba saat celakanya.',
    O: 'Si sakit lekas sembuh.', P: 'Lahir bayi wanita, membuat miskin.', Q: 'Istrinya baik, dapat memberikan penghidupan.',
    R: 'Jangan menikah, banyak yang akan memfitnah.', S: 'Walau juga suka, hatinya tidak jujur.',
    T: 'Jangan berjalan hari ini, banyak halangan.', U: 'Sanak itu tidak jujur hatinya.',
  },
  7: {
    A: 'Sanak itu suka mencelakakan orang.', B: 'Barang yang hilang tidak dapat diketemukan, diambil pria.',
    C: 'Orang yang pergi cepat pulang.', D: 'Keberuntungannya tidak jatuh di negeri ini.',
    E: 'Akan memperoleh untung banyak.', F: 'Keuntungannya akan tiba tetapi jalannya sulit.',
    G: 'Dapat diharapkan, tetapi jangan tergesa-gesa.', H: 'Bercerai, tidak ada niat kembali.',
    I: 'Yang berperang luka, tetapi tidak meninggal.', J: 'Pertengkaran tersebut lama dapat diselesaikan.',
    K: 'Selalu memperoleh keuntungan baik di darat maupun di laut.', L: 'Keduten, akan memperoleh rezeki.',
    M: 'Impiannya baik, akan memperoleh kesenangan.', N: 'Hari ini ada orang yang membuat celaka.',
    O: 'Susahnya akan cepat hilang, ada pembesar yang menolong.', P: 'Tidak perlu diberi obat, akan sembuh dengan sendirinya.',
    Q: 'Lahir bayi pria, banyak beruntung.', R: 'Istrinya cantik, memperoleh keuntungan.',
    S: 'Pernikahan tersebut baik, tetapi mendapat susah di belakang hari.', T: 'Orang itu menyenangi karena ada sebabnya.',
    U: 'Baik, berjalanlah dua hari lagi.',
  },
  8: {
    A: 'Jika berjalan setelah lewat hari ini, baik.', B: 'Sanak tersebut menyimpan sakit hati kepadamu.',
    C: 'Barang yang hilang jika dicari akan ketemu.', D: 'Tidak pulang, karena ada yang disenanginya.',
    E: 'Pergilah dari sini agar memperoleh keuntungan.', F: 'Karena ulah orang, akan memperoleh kerugian.',
    G: 'Telah dekat keberuntungannya.', H: 'Yang diinginkan tak tercapai.',
    I: 'Bercerai, tak ada maksud untuk bersama kembali.', J: 'Yang berperang mati, mayatnya hilang.',
    K: 'Bertengkar itu sangat susah.', L: 'Lama-kelamaan jika di darat akan beruntung.',
    M: 'Keduten, tanda jauh keuntungannya.', N: 'Impiannya akan memperoleh kesusahan.',
    O: 'Ada rintangan tetapi ada juga yang menolong.', P: 'Mintalah ampun/maaf kepada Allah.',
    Q: 'Si sakit baiklah diobati di negeri lain.', R: 'Lahir bayi pria, kelak celaka diterkam harimau (waspada binatang buas).',
    S: 'Istrinya cantik, membawa harta.', T: 'Pernikahan akan baik jika tidak lewat bulan ini.',
    U: 'Orang tersebut menyimpan benci/dendam di hatinya.',
  },
  9: {
    A: 'Orang tersebut juga cinta.', B: 'Baik, berjalanlah sepuluh hari lagi.',
    C: 'Sanak itu baik hati dan mencintaimu.', D: 'Barang yang hilang masih berada di dalam rumah.',
    E: 'Yang pergi cepat kembali, tetapi menderita sakit.', F: 'Jangan pergi, keberuntunganmu akan tiba di sini.',
    G: 'Dari sanakmu akan memperoleh keuntungan.', H: 'Keberuntungan tidak tiba, malah mendapat kesusahan.',
    I: 'Kemauanmu dapat tercapai.', J: 'Bercerai karena hasutan/fitnah dan tak dapat kembali.',
    K: 'Yang berperang memperoleh keberuntungan dan kehormatan.', L: 'Pertengkaran putus/selesai di negeri lain.',
    M: 'Memperoleh keuntungan baik di darat maupun di laut.', N: 'Keduten, akan memperoleh rezeki.',
    O: 'Impiannya akan memperoleh kesusahan.', P: 'Hari ini ada satu orang yang membuat rintangan/halangan.',
    Q: 'Tidak dapat dimaafkan.', R: 'Si sakit sampai ajalnya (meninggal).',
    S: 'Lahir bayi wanita, perbuatannya kurang baik.', T: 'Istri miskin, tetapi baik hatinya.',
    U: 'Tundalah pernikahan tiga bulan mendatang, akan lebih baik.',
  },
  10: {
    A: 'Jangan menikah dalam tahun ini.', B: 'Orang itu cinta kepadamu.',
    C: 'Berjalanlah pada hari Ahad, jangan pada hari lain.', D: 'Sanak itu membencimu dalam batin.',
    E: 'Yang mengambil seorang wanita, diberikan kepada orang lain.', F: 'Lekas pulang dan hatinya senang.',
    G: 'Keberuntungannya ada di negeri lain.', H: 'Selama tiga bulan menderita banyak kerugian.',
    I: 'Keberuntungan tak akan tiba jika tidak ditolong orang lain.', J: 'Keinginannya tidak dapat tercapai.',
    K: 'Bercerai akibat saudara/famili, belum ada niat kembali.', L: 'Yang berperang menderita sakit.',
    M: 'Pertengkaran putus/selesai di negeri/pengadilan.', N: 'Baik di darat maupun di laut mendapat untung, tetapi ada yang mencegah.',
    O: 'Keduten, akan mengalami kesusahan.', P: 'Impiannya akan mengalami kesusahan.',
    Q: 'Tidak berhalangan dan seorang wanita membawa keuntungan.', R: 'Kurang dari tujuh hari memperoleh pengampunan.',
    S: 'Sembuhnya dapat diharapkan, tetapi jagalah baik-baik.', T: 'Lahir bayi pria, diangkat/diambil oleh pembesar.',
    U: 'Istrinya cantik dan kaya, tetapi menyakitkan hati.',
  },
  11: {
    A: 'Istrinya cantik, baik kelakuannya.', B: 'Pernikahan dalam tahun ini mendapat kebaikan.',
    C: 'Orang itu baik kepadamu.', D: 'Jika bukan hari Selasa, jangan berjalan.',
    E: 'Kelihatannya kurang baik, tetapi selamat hatinya.', F: 'Barang yang hilang diambil pria dan telah dijual.',
    G: 'Cepat kembali dengan hati yang susah.', H: 'Datangnya keberuntungan melalui jalan yang susah.',
    I: 'Memperoleh keuntungan dari seorang wanita.', J: 'Keberuntungannya hampir tiba di negeri ini.',
    K: 'Keinginannya dapat tercapai.', L: 'Perceraian terjadi karena saudara wanita, belum ada niat kembali.',
    M: 'Yang berperang terluka di bagian paha.', N: 'Pertengkaran selesai dalam waktu tiga bulan.',
    O: 'Tahun ini tidak memperoleh keuntungan, baik di darat maupun di laut.', P: 'Keduten, akan ada tamu wanita yang memberi keuntungan.',
    Q: 'Impiannya akan diundang dalam keramaian.', R: 'Hari ini akan memperoleh pengampunan/kelapangan.',
    S: 'Kesusahan tidak dapat dimaafkan.', T: 'Si sakit tidak ada obatnya, bila hatinya senang akan sembuh.',
    U: 'Lahir bayi wanita, panjang usianya dan bersuamikan orang besar.',
  },
  12: {
    A: 'Lahir bayi pria, tetapi mengalami kesulitan/musakat.', B: 'Istrinya keturunan bangsawan, tetapi membawa kesempitan harta.',
    C: 'Pernikahan ada suka dan tidaknya, banyak halangannya.', D: 'Orang tersebut tidak begitu menyenangi.',
    E: 'Jika berjalan jangan sampai melewati jam 10.', F: 'Sanak itu hanya mengincar keuntungan untuk dirinya saja.',
    G: 'Barang yang hilang diambil wanita, tidak dapat diketemukan.', H: 'Yang pergi cepat kembali dengan gembira, tetapi pergi lagi.',
    I: 'Ada keberuntungan, tetapi cepat berlalu.', J: 'Dalam bulan ini ada keuntungannya.',
    K: 'Di sini maupun di sana ada keberuntungannya.', L: 'Keinginannya nanti dapat tercapai.',
    M: 'Bercerai, dapat kembali berkumpul (rujuk).', N: 'Yang berperang menderita sakit keras.',
    O: 'Pertengkaran itu cepat mendapatkan penyelesaian.', P: 'Tahun ini keuntungannya ada di sini saja.',
    Q: 'Keduten, akan mendapat celaka karena seorang wanita.', R: 'Hari ini banyak halangan/sengkala.',
    S: 'Impiannya akan dipanggil pembesar dalam kesusahan.', T: 'Kesusahannya memperoleh pengampunan.',
    U: 'Si sakit jika tidak mendapatkan pertolongan akan meninggal.',
  },
  13: {
    A: 'Si sakit cepat sembuh.', B: 'Lahir bayi pria, membuat orang tuanya kekurangan.',
    C: 'Pria beristri lain bangsa, wanita bersuami sebangsa.', D: 'Pernikahan terlihat kasih, tetapi ada pamrih di baliknya.',
    E: 'Cinta, tetapi memiliki maksud/pamrih lain.', F: 'Yang berjalan lama perjalanannya karena menemui perselisihan.',
    G: 'Sanak itu mempunyai maksud tertentu, berhati-hatilah.', H: 'Barang yang hilang masih berada di dalam rumah.',
    I: 'Orang yang pergi lama kembalinya.', J: 'Keberuntungannya tiba di sini.',
    K: 'Tahun ini memperoleh keuntungan.', L: 'Datangnya keberuntungan masih lama.',
    M: 'Keinginannya tidak tercapai.', N: 'Bercerai dan tidak kembali karena perselisihan besar.',
    O: 'Yang berperang lekas datang.', P: 'Pertengkaran itu menjadi sebab celakanya.',
    Q: 'Tahun ini di daratan tidak memperoleh keuntungan.', R: 'Keduten, akan memperoleh kiriman.',
    S: 'Impiannya akan dipanggil orang yang sedang berperkara.', T: 'Hari ini tidak ada halangan.',
    U: 'Kesusahannya memperoleh pengampunan.',
  },
  14: {
    A: 'Kesusahannya tidak dapat dimaafkan.', B: 'Si sakit menunggu obat dari negeri lain.',
    C: 'Lahir bayi wanita, besar keberuntungannya.', D: 'Jika pria istrinya kaya, jika wanita suaminya miskin.',
    E: 'Pernikahan itu saling suka, tetapi tidak serasi.', F: 'Cinta, tetapi ada yang menghasut/mengganggu.',
    G: 'Jika ingin berjalan tunggulah sampai besok lusa.', H: 'Sanak itu selamat/baik hatinya.',
    I: 'Barang yang hilang masih ada, carilah dahulu.', J: 'Yang pergi hendak pulang, tetapi ada yang menghalangi.',
    K: 'Keberuntungannya jatuh di sini, tetapi banyak yang menghalangi.', L: 'Tidak memperoleh keuntungan.',
    M: 'Keberuntungan sudah dekat datangnya.', N: 'Keinginannya akan cepat tercapai.',
    O: 'Bercerai, tidak dapat kembali lagi.', P: 'Yang berperang meninggal karena ulah kawannya sendiri.',
    Q: 'Pertengkaran tidak menimbulkan perkara apa-apa.', R: 'Tahun ini keuntungan bukan di darat atau laut, melainkan di negeri lain.',
    S: 'Keduten, mendapat kabar saudaranya meninggal.', T: 'Impiannya akan diundang orang yang punya hajat.',
    U: 'Hari ini banyak halangan karena wanita.',
  },
  15: {
    A: 'Hari ini banyak halangannya karena bersenang-senang.', B: 'Kesusahannya tidak dapat dimaafkan.',
    C: 'Si sakit sukar sembuhnya.', D: 'Lahir bayi wanita, yang tua cepat meninggal.',
    E: 'Istrinya kurang baik, suaminya bagus.', F: 'Pernikahan tersebut baik selama-lamanya.',
    G: 'Cintanya hanya tiga bulan, setelah itu menjadi benci.', H: 'Hari ini boleh berjalan.',
    I: 'Sanak itu selamat/baik hatinya.', J: 'Barang yang hilang diambil wanita, tidak dapat diketemukan.',
    K: 'Yang pergi, dalam 3 sampai 7 hari akan kembali.', L: 'Keberuntungannya tidak datang, jangan diharapkan.',
    M: 'Tidak beruntung karena wanita.', N: 'Jika tidak memperoleh pertolongan, keberuntungan tidak tiba.',
    O: 'Keinginannya tercapai di negeri lain.', P: 'Perceraian karena ucapannya sendiri, belum ada niat rujuk.',
    Q: 'Yang berperang memperoleh keberuntungan dan kehormatan.', R: 'Pertengkaran putus di tangannya sendiri.',
    S: 'Tahun ini di darat maupun di laut menderita kerugian.', T: 'Keduten, mendapat kabar saudaranya menikah.',
    U: 'Impiannya baik, tidak ada perkara apa-apa.',
  },
  16: {
    A: 'Impiannya akan diundang orang yang sedang berduka/kematian.', B: 'Hari ini ada dua macam halangan.',
    C: 'Kesusahannya tidak dimaafkan hingga tiba apesnya.', D: 'Si sakit walau sembuh akan sakit kembali.',
    E: 'Lahir bayi pria, orang tuanya tidak panjang umur.', F: 'Istrinya cantik, suaminya tidak baik.',
    G: 'Pernikahan kurang baik, banyak perselisihan.', H: 'Orang tersebut cinta tetapi kemudian membencinya.',
    I: 'Jika berjalan berangkat jam 1 siang, akan selamat.', J: 'Sanak itu terlihat baik tetapi mempunyai maksud tertentu.',
    K: 'Barang yang hilang dapat diketemukan, pencurinya kebingungan.', L: 'Yang pergi lekas pulang, lalu pergi lagi.',
    M: 'Keberuntungan segera tiba serta banyak anak.', N: 'Tidak beruntung karena keuntungannya sudah diambil terlebih dahulu.',
    O: 'Keberuntungan bisa tiba berkat bantuan sanak saudara.', P: 'Keinginannya dapat tercapai.',
    Q: 'Perceraian dapat rujuk kembali karena anak.', R: 'Yang berperang mendapat bahaya luka-luka.',
    S: 'Pertengkaran selesai di negeri/pengadilan.', T: 'Tahun ini rugi, jangan bepergian.',
    U: 'Keduten, akan bertengkar atau terkena perkara dengan pembesar.',
  },
  17: {
    A: 'Keduten, akan sengsara terkena perkara pembesar.', B: 'Impiannya akan ada orang yang mencintai.',
    C: 'Hari ini jagalah baik-baik, ada bahaya datang.', D: 'Orang yang kesusahan segera memperoleh pertolongan.',
    E: 'Orang yang sakit jangan disusahkan, tidak berbahaya.', F: 'Lahir bayi wanita, orang tuanya mengalami kesusahan.',
    G: 'Istrinya cantik, suaminya tidak baik.', H: 'Pernikahannya tidak lama kemudian berpisah.',
    I: 'Cinta orang itu hanya polesan luar saja.', J: 'Hari ini berjalanlah, baik.',
    K: 'Sanak itu tidak selamat hatinya, akan membuat kesusahan.', L: 'Barang yang hilang diambil pria, hilang jejaknya.',
    M: 'Orang yang pergi akan pulang dengan selamat.', N: 'Jangan tinggalkan negeri ini, keberuntungan akan tiba.',
    O: 'Memperoleh keuntungan dari wanita.', P: 'Keberuntungan tidak tiba.',
    Q: 'Keinginannya masih lama tercapainya.', R: 'Perceraian karena hasutan saudara, belum berniat rujuk.',
    S: 'Yang berperang terluka badannya.', T: 'Pertengkaran berlangsung lama karena dianiaya pembesar.',
    U: 'Keuntungannya berada di negeri lain, baik di darat maupun di laut.',
  },
  18: {
    A: 'Keuntungannya ada di daratan.', B: 'Keduten, musuhmu teringat akan kebaikanmu.',
    C: 'Impiannya akan menerima uang.', D: 'Hari ini tidak ada halangannya.',
    E: 'Kesusahan datang dari anaknya sendiri.', F: 'Si sakit lekas sembuh.',
    G: 'Lahir bayi pria, berusia pendek.', H: 'Istrinya tidak baik, suaminya bagus.',
    I: 'Pernikahan itu baik, tetapi tidak berlangsung lama.', J: 'Cinta orang itu karena perjanjian.',
    K: 'Hari ini banyak celakanya jika berjalan pada waktu Asar.', L: 'Sanak itu benar hatinya karena ingat kebaikan.',
    M: 'Barang yang hilang tak dapat diketemukan, diambil wanita.', N: 'Yang pergi cepat datang, sedang singgah di jalan.',
    O: 'Tinggallah di negeri yang banyak gunungnya, itulah tempat keberuntungan.', P: 'Akan merugi karena kesalahan kawan.',
    Q: 'Keberuntungan sudah dekat datangnya.', R: 'Keinginannya lekas tercapai.',
    S: 'Bercerai, tidak segera rujuk kembali.', T: 'Yang berperang terluka di lehernya.',
    U: 'Pertengkaran cepat diputuskan, tetapi kesalahan ada pada dirimu sendiri.',
  },
  19: {
    A: 'Pertengkaran itu menang, tetapi banyak mengeluarkan uang.', B: 'Keuntunganmu ada di lautan.',
    C: 'Keduten, apa yang diinginkan dapat terlaksana.', D: 'Impiannya akan mendapatkan kesenangan.',
    E: 'Jika berada di rumah saja hari ini tidak ada halangannya.', F: 'Kesusahan akan ditolong orang lain.',
    G: 'Si sakit meninggal karena hatinya kurang senang.', H: 'Lahir bayi pria, ayahnya kalah wibawa.',
    I: 'Istrinya tidak baik, suaminya bagus.', J: 'Pernikahannya tidak berlangsung lama lalu bercerai.',
    K: 'Cinta orang tersebut hanya sebentar saja.', L: 'Jika berjalan hari ini celaka, berangkatlah jam 9 pagi.',
    M: 'Sanakmu kurang baik, dahulu pernah berselisih.', N: 'Barang yang hilang dapat diketemukan tetapi menjadi perkara.',
    O: 'Yang pergi akan pulang, sediakanlah biayanya.', P: 'Saat ini negeri ini banyak celakanya, belum ada keberuntungan.',
    Q: 'Tunggulah keuntunganmu dalam 12 hari lagi.', R: 'Dalam waktu 2 tahun memperoleh keberuntungan.',
    S: 'Ingatlah kepada Allah, apa yang diinginkan akan tercapai.', T: 'Bercerai namun rujuk lagi meski sempat menanggung malu.',
    U: 'Yang berperang selamat dan cepat kembali.',
  },
  20: {
    A: 'Yang berperang meninggal, hilang jasadnya.', B: 'Jika tidak benar, pertengkaran akan kalah serta keluar banyak biaya.',
    C: 'Di darat maupun di laut bisa memperoleh sedikit keuntungan.', D: 'Keduten, akan diundang keramaian tetapi hatinya susah.',
    E: 'Impiannya akan mendapati perkara orang.', F: 'Pada hari ini tidak ada halangannya.',
    G: 'Kesusahannya cepat memperoleh pengampunan.', H: 'Si sakit dapat sembuh.',
    I: 'Lahir bayi wanita, banyak godaannya.', J: 'Pria beristri lain bangsa, wanita bersuami sebangsa.',
    K: 'Pernikahannya selamat, tetapi tidak memperoleh anak.', L: 'Orang tersebut cinta hanya karena uangnya.',
    M: 'Hari itu jangan berjalan, di jalan banyak orang sakit.', N: 'Sanak itu tidak jujur hatinya.',
    O: 'Barang yang hilang ditemukan seorang anak, tidak dapat diketemukan kembali.', P: 'Tidak segera pulang, banyak susahnya.',
    Q: 'Keberuntungannya bulan depan di negeri lain.', R: 'Merugi karena ditipu/dijahili.',
    S: 'Dalam tahun ini datang keberuntungannya.', T: 'Keinginannya tercapai berkat wanita.',
    U: 'Bercerai, rujuk kembali tetapi tidak lama berpisah lagi.',
  },
  21: {
    A: 'Bercerai, rujuk lagi karena perbuatan buruknya dihentikan.', B: 'Yang berperang meninggal, hilang jasadnya.',
    C: 'Pertengkaran menang, tetapi banyak mengeluarkan uang.', D: 'Tahun ini keuntungannya ada di daratan.',
    E: 'Keduten, akan bertemu dengan saudaranya.', F: 'Impiannya akan kedatangan tamu.',
    G: 'Hari ini selamat, namun bagi orang lain banyak halangan.', H: 'Kesusahannya lama memperoleh pengampunan.',
    I: 'Si sakit lama sembuhnya.', J: 'Lahir bayi wanita, yang tua mengalami kesulitan.',
    K: 'Istrinya cantik, suaminya tidak baik.', L: 'Pernikahannya tidak lama lalu bercerai.',
    M: 'Saling mencintai dan sudah saling memahami.', N: 'Hari ini berjalanlah, selamat.',
    O: 'Sanak itu selamat/baik hatinya.', P: 'Barang yang hilang pengambilnya belum jauh, bisa diketemukan.',
    Q: 'Yang pergi jika menempuh jalan darat segera pulang.', R: 'Jangan pergi dari sini karena keberuntungan hampir tiba.',
    S: 'Bulan ini selalu menderita kerugian.', T: 'Jika tahun ini telah lewat, akan datang keberuntungannya.',
    U: 'Keinginannya banyak yang tercapai.',
  },
});

// Backwards-compatible slice alias for Bagian 1–6
export const ILMU_NUJUM_BAGIAN_1_6 = Object.freeze({
  1: ILMU_NUJUM_BAGIAN_1_21[1],
  2: ILMU_NUJUM_BAGIAN_1_21[2],
  3: ILMU_NUJUM_BAGIAN_1_21[3],
  4: ILMU_NUJUM_BAGIAN_1_21[4],
  5: ILMU_NUJUM_BAGIAN_1_21[5],
  6: ILMU_NUJUM_BAGIAN_1_21[6],
});
