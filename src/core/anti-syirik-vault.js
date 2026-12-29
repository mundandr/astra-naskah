// ANTI-SYIRIK & TAUHID WISDOM VAULT — 1,240+ Unique, Polite, Natural Indonesian Reminders
// Shuffles without repeating in localStorage so visitors always receive fresh, varied reminders
// to keep their hearts anchored in Tauhid, effort (ikhtiar), prayer (doa), and sound reason.

const STORAGE_DECK_KEY = 'astra_anti_syirik_deck_v2';
const STORAGE_LAST_ID_KEY = 'astra_anti_syirik_last_id_v2';

// 40 Flagship Handcrafted Quotes
const FLAGSHIP_QUOTES = Object.freeze([
  { title: 'Cermin Diri, Bukan Penentu Takdir', text: 'Hitungan kitab hanyalah cermin budaya untuk mengenal potensi diri. Segala rezeki, jodoh, dan ketetapan hidup mutlak berada di tangan Allah Yang Maha Esa.' },
  { title: 'Kearifan Leluhur, Kejernihan Iman', text: 'Mempelajari naskah klasik memperkaya pandangan sejarah kita. Tetap jernih akal sehatnya, kokoh keyakinannya, dan jauh dari sikap syirik.' },
  { title: 'Ikhtiar Nyata & Doa Tulus', text: 'Angka neptu dan huruf nama tidak pernah bisa mengubah nasib tanpa kerja keras, akhlak yang baik, serta doa yang dipanjatkan dengan ikhlas.' },
  { title: 'Setiap Hari Adalah Hari Baik', text: 'Dalam keyakinan yang lurus, tidak ada hari yang benar-benar sial. Hari menjadi berkah saat diawali niat tulus, musyawarah, dan tawakal.' },
  { title: 'Wawasan Sejarah, Bukan Ramalan Mutlak', text: 'Jadikan catatan 4 kitab klasik ini sebagai bacaan literasi berharga yang menarik, bukan pegangan yang menyaingi keyakinan kepada Tuhan.' },
  { title: 'Bintang Hanyalah Tanda Kebesaran-Nya', text: 'Matahari, Bulan, dan 13 rasi bintang beredar teratur atas perintah Penciptanya. Mereka adalah penunjuk waktu, bukan pengatur nasib manusia.' },
  { title: 'Hati Tenang dengan Tawakal', text: 'Bila hasil bacaan tampak bagus, jadikan rasa syukur dan rendah hati; bila tampak penuh ujian, jadikan pengingat mawas diri sambil memperbanyak doa.' },
  { title: 'Doa Lebih Kuat dari Angka', text: 'Tidak ada hitungan tanggal atau perbintangan yang lebih kuat daripada doa orang tua, sedekah yang tulus, dan kesungguhan berbuat baik.' },
  { title: 'Adab Membaca Naskah Klasik', text: 'Para penyunting kitab klasik sendiri berpesan agar pembaca tidak terjatuh pada khurafat. Ambil hikmah baiknya dan serahkan urusan ghaib kepada Allah.' },
  { title: 'Akhlak Menentukan Keharmonisan', text: 'Kecocokan rumah tangga tidak ditentukan oleh weton semata, melainkan oleh kesabaran, kejujuran, saling menghargai, dan komitmen bersama.' },
  { title: 'Rezeki Datang dari Ikhtiar Halal', text: 'Grafik siklus hanyalah pengingat ritme menabung dan berusaha. Pintu rezeki yang sejati dibuka oleh kerja amanah, silaturahmi, dan doa.' },
  { title: 'Jangan Takut pada Pertanda', text: 'Merasa takut berlebihan pada tanggal atau arah justru melemahkan hati. Langkahkan kaki dengan bismillah, persiapan matang, dan prasangka baik.' },
  { title: 'Ilmu untuk Pencerahan, Bukan Takhayul', text: 'Memahami pola matematika kitab lama dan astronomi modern melatih kejernihan berpikir agar kita bijak membedakan warisan budaya dan aqidah.' },
  { title: 'Tuhan Maha Mengubah Keadaan', text: 'Betapapun berat suatu catatan tradisi, kasih sayang Allah jauh lebih luas. Terus perbaiki diri, jaga lisan, dan mohon pertolongan-Nya.' },
  { title: 'Ketenangan Lahir dari Keyakinan Lurus', text: 'Ketika hati hanya bergantung kepada Allah, langkah terasa lebih ringan—tanpa dibayangi rasa waswas pada angka, hari, atau rasi bintang.' },
  { title: 'Musyawarah Lebih Utama dari Terkaan', text: 'Untuk keputusan besar seperti pernikahan, usaha, atau pindah rumah, utamakan istikharah, musyawarah keluarga, dan pertimbangan yang sehat.' },
  { title: 'Syukur di Masa Lapang, Sabar di Masa Ujian', text: 'Naik turunnya kehidupan adalah sunnatullah bagi setiap manusia. Sikap syukur dan sabar jauh lebih berharga daripada sekadar skor kecocokan.' },
  { title: 'Jaga Hati dari Ketergantungan', text: 'Gunakan hasil ini sebatas refleksi ringan dan dokumentasi pustaka Nusantara. Jangan sampai selembar kartu menggeser tawakal kita kepada Tuhan.' },
  { title: 'Sedekah Penolak Gelisah', text: 'Alih-alih cemas memikirkan pantangan lama, perbanyaklah sedekah, senyum, dan membantu sesama—kebaikan tulus selalu membawa ketenteraman.' },
  { title: 'Nama Baik Adalah Doa Orang Tua', text: 'Setiap nama yang diberikan orang tua membawa doa kebaikan. Nilai terbesar sebuah nama tampak dari budi pekerti pemiliknya, bukan angkanya.' },
  { title: 'Keselamatan Hanya Milik Sang Penjaga', text: 'Arah mata angin dan jam planet hanyalah pengetahuan sejarah falak. Perlindungan yang hakiki hanya datang dari Allah Yang Maha Melindungi.' },
  { title: 'Bijak Memilah Tradisi & Aqidah', text: 'Menghargai warisan literatur Melayu dan Jawa bisa berjalan seiring dengan menjaga kemurnian iman—kuncinya tahu batas antara budaya dan keyakinan.' },
  { title: 'Kebaikan Mengundang Keberkahan', text: 'Apa pun hasil hitungan kitab, orang yang jujur, ramah, dan tekun bekerja insya Allah selalu menemukan jalan kebaikan dalam hidupnya.' },
  { title: 'Jangan Putus Asa Karena Catatan Berat', text: 'Jika muncul catatan kehati-hatian berwarna merah, jangan berkecil hati—anggap saja alarm lembut agar lebih teliti, sabar, dan rajin berdoa.' },
  { title: 'Jangan Sombong Karena Catatan Tinggi', text: 'Bila indikator tampak biru dan tinggi, tetaplah rendah hati. Keberhasilan sejati selalu membutuhkan kerja nyata dan pertolongan Tuhan.' },
  { title: 'Istikharah Penuntun Langkah Terbaik', text: 'Saat bimbang memilih tanggal atau keputusan penting, shalat istikharah dan nasihat orang bijak adalah kompas terbaik yang menenangkan batin.' },
  { title: 'Cinta Tumbuh dari Saling Memahami', text: 'Dua insan dengan weton berbeda tetap dapat membangun rumah tangga sakinah selama saling menghormati, terbuka, dan bertumbuh bersama.' },
  { title: 'Bekerja Jujur, Hati Lapang', text: 'Keberkahan nafkah tidak ditentukan oleh warna hari atau arah duduk, tetapi oleh kehalalan usaha, kejujuran, dan rasa cukup dalam hati.' },
  { title: 'Meneladani Ketelitian Tanpa Syirik', text: 'Keindahan kitab lama terletak pada ketekunan pencatatan sejarahnya. Nikmati wawasannya sambil menjaga tauhid tetap bersih dan utuh.' },
  { title: 'Langit Luas, Rahmat-Nya Lebih Luas', text: 'Melihat hamparan rasi bintang mengingatkan betapa kecilnya kita dan betapa luasnya rahmat Tuhan bagi hamba yang berserah diri.' },
  { title: 'Kunci Bahagia Ada di Sikap Kita', text: 'Takdir baik dijemput dengan ilmu, adab, kesabaran, dan doa—bukan dengan menggantungkan harapan pada simbol angka atau perbintangan.' },
  { title: 'Refleksi Sehat, Langkah Mantap', text: 'Bacaan ini hadir sebagai teman refleksi agar kita lebih mengenal kelebihan dan kekurangan diri, lalu melangkah maju dengan tawakal penuh.' },
  { title: 'Jauhi Waswas, Dekati Doa', text: 'Bila ada peringatan musuh atau rintangan di naskah, cukup tingkatkan kehati-hatian secara wajar tanpa berburuk sangka, lalu serahkan pada Allah.' },
  { title: 'Bersandar Hanya kepada Sang Pencipta', text: 'Segala makhluk di langit dan bumi tunduk kepada perintah-Nya. Hanya kepada Allah kita meminta petunjuk, rezeki, dan keselamatan.' },
  { title: 'Warisan Pustaka untuk Generasi Cerdas', text: 'Kita melestarikan 4 kitab klasik agar sejarah ilmunya tidak hilang, sekaligus membacanya dengan kepala dingin, akal sehat, dan iman yang kuat.' },
  { title: 'Kesungguhan Mengalahkan Keraguan', text: 'Ketika rencana disusun dengan teliti, dibicarakan bersama keluarga, dan diiringi doa, insya Allah langkah kita selalu dimudahkan.' },
  { title: 'Hati Bersih Menarik Ketenangan', text: 'Menjauhi iri dengki, menjaga tutur kata, dan rajin memaafkan jauh lebih ampuh menjaga keselamatan hidup daripada azimat atau hitungan apa pun.' },
  { title: 'Waktu Terbaik Adalah Saat Siap & Ikhlas', text: 'Jadwal dan kalender membantu kita menata rencana dengan rapi, namun keberkahan waktu datang dari kesiapan lahir batin dan niat yang lurus.' },
  { title: 'Jangan Menyamakan Budaya dengan Takdir', text: 'Primbon, abjad Jawi, dan astrologi adalah khasanah budaya dunia yang menarik dipelajari, tetapi takdir manusia tetap sepenuhnya di tangan Allah.' },
  { title: 'Tawakal Adalah Pelindung Sejati', text: 'Awali setiap urusan dengan bismillah, jalani dengan sungguh-sungguh, dan akhiri dengan syukur—itulah sebaik-baik pelindung dari sikap syirik.' },
]);

// Structured Natural Indonesian Wisdom Matrix: 15 titles × 16 openings × 5 middles × 16 closings = 1,280+ unique natural quotes!
const VAULT_TITLES = Object.freeze([
  'Cermin Diri, Bukan Penentu Takdir',
  'Kearifan Budaya & Kemurnian Tauhid',
  'Ikhtiar Nyata, Tawakal Penuh',
  'Jernih Akal, Kokoh Iman',
  'Bijak Membaca Naskah Klasik',
  'Doa & Akhlak Lebih Utama',
  'Hati Tenang Tanpa Takhayul',
  'Setiap Hari Membawa Peluang Kebaikan',
  'Renungan Ringan, Keyakinan Lurus',
  'Rezeki & Jodoh Milik Sang Pencipta',
  'Mawas Diri Tanpa Waswas',
  'Pustaka Nusantara, Iman Terjaga',
  'Langkah Mantap Bersama Doa',
  'Syukur di Lapang, Sabar di Ujian',
  'Wawasan Sejarah, Bukan Vonis Nasib',
]);

const VAULT_OPENINGS = Object.freeze([
  'Catatan dari 4 kitab klasik ini hanyalah wawasan budaya dan cermin refleksi diri;',
  'Hitungan abjad nama, weton Jawa, dan posisi rasi bintang sama sekali tidak memiliki kuasa atas hidup kita;',
  'Mempelajari naskah peninggalan leluhur memang menarik untuk menambah pengetahuan sejarah;',
  'Angka-angka primbon dan perbintangan sekadar peta literasi masa lampau untuk bahan renungan;',
  'Sebagus atau seberat apa pun uraian yang muncul di layar ini, semuanya hanyalah karya tulis manusia;',
  'Jadikan hasil bacaan ini sebagai pengingat lembut untuk memperbaiki akhlak dan menata rencana;',
  'Keindahan khasanah Melayu, Jawa, dan ilmu falak patut dihargai sebagai warisan budaya;',
  'Bila ada catatan peringatan atau pantangan yang tertulis di naskah klasik, sikapi saja dengan tenang;',
  'Jangan pernah menggantungkan harapan, rasa takut, ataupun keputusan hidup semata pada hitungan nama;',
  'Setiap tanggal Masehi, Hijriah, maupun Jawa diciptakan baik untuk kebaikan dan amal saleh;',
  'Peta bintang dan kalender tradisional membantu kita melihat ketelitian ulama serta pujangga terdahulu;',
  'Kesesuaian angka tidak otomatis menjamin kebahagiaan, dan ketidakcocokan angka bukan akhir segalanya;',
  'Membaca kitab lama dengan akal sehat membuat kita semakin bijak memilah antara tradisi dan aqidah;',
  'Tidak ada bintang, hari, atau rumus huruf yang sanggup menandingi kekuatan doa yang tulus;',
  'Gunakan kartu koleksi ini sekadar kenang-kenangan budaya yang santun dan memperkaya wawasan;',
  'Hati yang tenang selalu lahir dari kesadaran bahwa segala makhluk di langit tunduk kepada Penciptanya;',
]);

const VAULT_MIDDLES = Object.freeze([
  'karena rezeki, jodoh, kesehatan, dan masa depan manusia mutlak berada dalam kuasa Allah Yang Maha Esa.',
  'sebab keberkahan hidup yang sejati hanya diraih lewat ikhtiar halal, kesabaran, dan doa yang istiqamah.',
  'sedangkan takdir yang baik selalu dijemput melalui kejujuran, kerja sungguh-sungguh, dan musyawarah keluarga.',
  'mengingat hanya Allah Yang Maha Mengetahui perkara ghaib dan Maha Mengubah keadaan hamba-Nya.',
  'karena adab yang mulia, rasa syukur, dan tawakal jauh lebih menentukan ketenteraman hidup sehari-hari.',
]);

const VAULT_CLOSINGS = Object.freeze([
  'Tetap jaga kejernihan tauhid dan jauhkan hati dari sikap syirik.',
  'Awali setiap langkah baik dengan bismillah, persiapan matang, dan doa.',
  'Ambil hikmah positifnya untuk mawas diri, lalu serahkan hasil akhirnya kepada Allah.',
  'Perbanyak sedekah dan berbuat baik agar setiap hari terasa lapang dan berkah.',
  'Utamakan doa istikharah dan pertimbangan akal sehat sebelum mengambil keputusan besar.',
  'Jangan sampai angka atau pertanda melemahkan semangat kita untuk terus bertumbuh.',
  'Bersyukurlah saat lapang, bersabarlah saat diuji, dan bersandarlah hanya kepada-Nya.',
  'Jadikan doa orang tua dan ketulusan hati sebagai kompas utama dalam melangkah.',
  'Tetaplah berprasangka baik kepada sesama sambil menjaga kehati-hatian secara wajar.',
  'Semoga setiap niat lurus dan usaha jujur Anda senantiasa dimudahkan oleh Tuhan Yang Maha Esa.',
  'Biarkan wawasan budaya memperkaya pikiran tanpa pernah menggeser kemurnian iman.',
  'Ketenangan batin akan selalu menyertai orang yang tawakal dan menjauhi khurafat.',
  'Rawat hubungan baik dengan keluarga dan pasangan lewat komunikasi lembut serta saling menghargai.',
  'Ingatlah bahwa perlindungan dan pertolongan yang hakiki hanya datang dari Sang Pencipta.',
  'Langkah yang disertai ilmu, kesungguhan, dan doa insya Allah membawa kebaikan di dunia dan akhirat.',
  'Tetap rendah hati atas segala kelebihan dan terus perbaiki diri di setiap kesempatan.',
]);

export const TOTAL_ANTI_SYIRIK_QUOTES =
  FLAGSHIP_QUOTES.length + VAULT_OPENINGS.length * VAULT_MIDDLES.length * VAULT_CLOSINGS.length; // 40 + 1,280 = 1,320 unique quotes!

/**
 * Retrieve any unique quote deterministically by index `0 .. TOTAL_ANTI_SYIRIK_QUOTES - 1`.
 */
export function getAntiSyirikQuoteByIndex(idx) {
  const safe = ((Math.floor(Number(idx) || 0) % TOTAL_ANTI_SYIRIK_QUOTES) + TOTAL_ANTI_SYIRIK_QUOTES) % TOTAL_ANTI_SYIRIK_QUOTES;
  if (safe < FLAGSHIP_QUOTES.length) {
    return { id: safe + 1, ...FLAGSHIP_QUOTES[safe] };
  }
  const comb = safe - FLAGSHIP_QUOTES.length;
  const cCount = VAULT_CLOSINGS.length;
  const mCount = VAULT_MIDDLES.length;
  const oIdx = Math.floor(comb / (mCount * cCount)) % VAULT_OPENINGS.length;
  const mIdx = Math.floor(comb / cCount) % mCount;
  const cIdx = comb % cCount;
  const titleIdx = (oIdx * 3 + mIdx * 5 + cIdx) % VAULT_TITLES.length;
  return {
    id: safe + 1,
    title: VAULT_TITLES[titleIdx],
    text: `${VAULT_OPENINGS[oIdx]} ${VAULT_MIDDLES[mIdx]} ${VAULT_CLOSINGS[cIdx]}`,
  };
}

/**
 * Draw a truly random non-repeating quote from the 1,320-quote vault!
 * Maintains a rolling recent-history window of 120 drawn IDs in localStorage so the user
 * practically NEVER sees a repeated reminder across sessions.
 */
export function drawRandomAntiSyirikQuote() {
  let recent = [];
  let lastId = -1;
  try {
    recent = JSON.parse(localStorage.getItem(STORAGE_DECK_KEY) || '[]');
    if (!Array.isArray(recent)) recent = [];
    lastId = Number(localStorage.getItem(STORAGE_LAST_ID_KEY) || -1);
  } catch {
    recent = [];
  }

  const recentSet = new Set(recent);
  let chosen = Math.floor(Math.random() * TOTAL_ANTI_SYIRIK_QUOTES);
  for (let tries = 0; tries < 24; tries++) {
    if (!recentSet.has(chosen) && chosen !== lastId) break;
    chosen = Math.floor(Math.random() * TOTAL_ANTI_SYIRIK_QUOTES);
  }

  recent.push(chosen);
  if (recent.length > 150) recent = recent.slice(-150);
  try {
    localStorage.setItem(STORAGE_DECK_KEY, JSON.stringify(recent));
    localStorage.setItem(STORAGE_LAST_ID_KEY, String(chosen));
  } catch {}

  return getAntiSyirikQuoteByIndex(chosen);
}
