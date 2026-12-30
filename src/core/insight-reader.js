// Plain-Indonesian Clickable Insight & Story Reader Builder
// Translates archaic manuscript phrases into engaging, crystal-clear everyday Indonesian
// with clickable detail views (Makna, Ciri Waspada / Orang Jahat, Pantangan, Saran Kebaikan, Istilah Asli).
// Strictly preserves 100% Kitab Isolation — every card cites ONLY its single origin kitab!

// 5-Tier Blue-to-Red Severity Spectrum (Consistent Across Cards, Tiles & Print!)
// 5 = Biru (Sangat Baik) • 4 = Hijau (Baik) • 3 = Kuning/Emas (Seimbang) • 2 = Jingga (Perlu Waspada) • 1 = Merah (Perhatian Ekstra / Buruk)
export const TONE_LEVEL_META = Object.freeze({
  5: { level: 5, label: 'Sangat Baik' },
  4: { level: 4, label: 'Baik' },
  3: { level: 3, label: 'Seimbang' },
  2: { level: 2, label: 'Waspada' },
  1: { level: 1, label: 'Perhatian Ekstra' },
});

export function resolveToneMeta(level = 3) {
  const lv = Math.max(1, Math.min(5, Math.round(Number(level) || 3)));
  return TONE_LEVEL_META[lv];
}

export function classifyTextToneLevel(text = '') {
  const s = String(text || '').toLowerCase();
  if (/sangat baik|sempurna|makmur|wasesa segara|segara wasesa|tunggak semi|satriya wibawa|dadi kayu|dangu watu|tulus banyu|nohan rembulan|begja|pengantin|sama-sama kasih|slamet|guru|ratu|cepat menjadi kaya|keberuntungan terus|perjodohannya kekal/.test(s)) {
    return 5;
  }
  if (/cerai|mati|pati|celaka|buruk|nahas|wurung geni|lebu katiup|lebu katiub|tunggak tan semi|pisang punggel|punggel|melarat|sengsara|mamat|sama-sama benci|sempoyong|nujupati|demangkaduruan|macanketawang|jahat|musuh|rumah terbalik|berpecah|berseteru/.test(s)) {
    return 1;
  }
  if (/waspada|rintangan|satriya wirang|bumi kapetak|gonto|godaan|benci|kurang baik|rogoh|pitutur|jagur macan|kerangan srengenge|wogan uler|cantula|brama panas|apesan|lara|wali|boros|sukar|tergesa/.test(s)) {
    return 2;
  }
  if (/baik|yuwana|dana|lungguh|sri|kaya|berekat|murah rezeki|murah rejeki|rejeki|rezeki|sumur sinaba|kasih|hayat|selamat|rukun|damai|tenteram|tentram|berwibawa|gigis bumi|ginuron|kuat kemenangan|ilmu lantipan|punjul|mantrisinaroja|satryapinayungan|harmonis/.test(s)) {
    return 4;
  }
  return 3;
}

// Plain-Indonesian trait & enemy-warning notes per Buruj from Kitab Bintang Dua Belas (Penang 1957)
const BINTANG12_READER_NOTES = Object.freeze({
  1: {
    watak: 'Berani mengambil inisiatif, cepat bertindak, tegas, dan berhati hangat namun mudah tersulut jika merasa diremehkan.',
    ciriJahat: 'Dalam bab Musuh & Hasad kitab ini, pemilik Al-Hamal diingatkan mewaspadai orang yang tampak ramah dan sering memuji di depan namun diam-diam iri pada pencapaiannya—khususnya perselisihan dari lingkungan dekat atau rekan kerja.',
    pantangan: 'Hindari keputusan emosional mendadak, jaga keselamatan di tempat tinggi (usia rawan di naskah), serta berhati-hati memulai urusan besar pada hari kurang cocok.',
  },
  2: {
    watak: 'Sabar, tekun membangun harta pelan-pelan, setia pada janji, dan punya selera keindahan serta kenyamanan rumah tangga.',
    ciriJahat: 'Kitab mengingatkan agar waspada terhadap orang yang datang membawa tawaran cepat untung atau meminjam harta dengan janji manis tapi enggan mengembalikan.',
    pantangan: 'Berhati-hati merencanakan perjalanan jauh di bulan Kiyahk/Babah (akhir tahun) dan hindari keras kepala saat menerima nasihat keluarga.',
  },
  3: {
    watak: 'Cerdas berkomunikasi, luwes bergaul, cepat tangkap ilmu baru, dan cocok di bidang dagang maupun negosiasi.',
    ciriJahat: 'Dalam catatan bab musuhnya, waspadai pihak yang suka mengadu domba lewat ucapan, gosip, atau memelintir perkataan di belakang Anda.',
    pantangan: 'Jangan mudah menceritakan rahasia rencana usaha sebelum matang, serta jaga pola istirahat saat pikiran terlalu penuh.',
  },
  4: {
    watak: 'Peka perasaannya, sangat menyayangi keluarga, penuh empati, dan rezekinya sering datang lewat kepercayaan orang lain.',
    ciriJahat: 'Naskah mengingatkan agar berhati-hati terhadap orang bermuka dua yang memanfaatkan kebaikan hati dan sifat mudah iba Anda.',
    pantangan: 'Hindari menyimpan dendam atau kesedihan berlarut-larut; perhatikan kesehatan pencernaan dan istirahat cukup.',
  },
  5: {
    watak: 'Berwibawa alami, dermawan, suka melindungi orang sekitar, dan memiliki jiwa pemimpin yang menonjol.',
    ciriJahat: 'Kitab memperingatkan adanya rasa dengki dari orang yang merasa tersaingi oleh karisma atau kedudukan Anda—terutama yang bersikap terlalu menjilat.',
    pantangan: 'Waspada saat melakukan perjalanan air/laut jauh menurut catatan kitab, dan hindari sikap terlalu percaya diri tanpa mengecek detail.',
  },
  6: {
    watak: 'Teliti, rapi, suka berpikir mendalam, pandai menyusun rencana, dan dapat diandalkan dalam pekerjaan detail.',
    ciriJahat: 'Kitab mencatat agar waspada pada fitnah halus atau orang yang mencari-cari kesalahan kecil Anda di lingkungan pergaulan.',
    pantangan: 'Jangan terlalu memforsir diri dengan kekhawatiran berlebihan; jaga kesehatan perut dan tidur teratur.',
  },
  7: {
    watak: 'Cinta damai, adil dalam menimbang persoalan, disukai banyak orang, dan pandai menjaga keseimbangan relasi.',
    ciriJahat: 'Dalam kitab ini, orang yang perlu diwaspadai adalah pihak yang memanfaatkan sikap sungkan Anda untuk membebankan tanggung jawab berat.',
    pantangan: 'Hindari menunda keputusan penting terlalu lama karena ragu-ragu; berani berkata tegas bila diperlukan.',
  },
  8: {
    watak: 'Berpendirian kuat, tajam intuisinya, tahan menghadapi ujian berat, dan sulit ditebak isi hatinya.',
    ciriJahat: 'Kitab menyoroti kehati-hatian terhadap musuh tersembunyi—orang yang diam-diam memendam iri lama dan menunggu momen lengah.',
    pantangan: 'Hindari menyimpan amarah yang bisa merugikan diri sendiri dan jaga tutur kata ketika sedang kecewa.',
  },
  9: {
    watak: 'Berjiwa bebas, optimis, suka belajar hal luas atau merantau, dan berhati lapang dalam membantu sesama.',
    ciriJahat: 'Waspadai orang yang mencoba menjatuhkan nama baik Anda saat Anda sedang jauh atau lengah mengawasi urusan di rumah.',
    pantangan: 'Jangan tergesa-gesa menandatangani kesepakatan tanpa membaca syaratnya dengan teliti.',
  },
  10: {
    watak: 'Disiplin, pekerja keras, realistis, dan biasanya semakin mapan seiring bertambahnya usia serta pengalaman.',
    ciriJahat: 'Kitab mengingatkan waspada terhadap rekan yang iri pada ketekunan Anda lalu mencoba menghambat jalan karier dari belakang.',
    pantangan: 'Hindari bekerja berlebihan sampai melupakan kesehatan tulang/sendi dan waktu hangat bersama keluarga.',
  },
  11: {
    watak: 'Berpikiran maju, kreatif, menghargai persahabatan, dan sering punya ide unik yang membantu banyak orang.',
    ciriJahat: 'Perlu memilah mana teman tulus dan mana yang hanya mendekat saat Anda sedang lapang rezeki.',
    pantangan: 'Hindari memaksakan kehendak saat berdiskusi dan jaga kestabilan keuangan agar tidak bocor di hal impulsif.',
  },
  12: {
    watak: 'Lembut hati, penuh kasih, imajinatif, dan sering merasakan firasat halus sebelum suatu kejadian datang.',
    ciriJahat: 'Kitab mengingatkan agar berhati-hati pada orang yang suka memanipulasi perasaan atau datang berpura-pura butuh pertolongan demi niat buruk.',
    pantangan: 'Jangan mudah terpengaruh omongan negatif; perbanyak doa, ketenangan hati, dan lingkungan pergaulan yang sehat.',
  },
});

// Plain-Indonesian translations for Betaljemur No. 106 (Mod 9) & No. 107 (Mod 8)
const PLAIN_MOD9 = Object.freeze({
  1: { short: 'Bahagia hingga usia tua', full: 'Dangu Watu menggambarkan keteguhan hati seperti batu karang—kebahagiaan dan ketenteraman hidup cenderung awet hingga usia lanjut.' },
  2: { short: 'Perlu jaga relasi agar terhindar konflik', full: 'Jagur Macan ibarat harimau yang disegani namun mudah memancing persaingan. Kitab mengingatkan agar menjaga kerendahan hati supaya tidak banyak musuh.' },
  3: { short: 'Berwibawa & disegani sekitar', full: 'Gigis Bumi menandakan pengaruh sosial yang kuat dan tutur kata yang didengar orang banyak—gunakan wibawa untuk mengayomi.' },
  4: { short: 'Perlu kerja cerdas mengelola keuangan', full: 'Kerangan Srengenge mengingatkan agar tidak terlena oleh status atau penampilan luar, melainkan disiplin menabung dan mengelola risiko.' },
  5: { short: 'Sering mendapat jalan keberuntungan', full: 'Nohan Rembulan melambangkan cahaya teduh seperti bulan—banyak jalan kemudahan dan simpati datang dalam perjalanan hidup.' },
  6: { short: 'Perlu ketekunan ekstra soal rezeki', full: 'Wogan Uler menjadi pengingat agar rajin belajar keterampilan baru, tidak cepat menyerah, dan cermat mengatur pengeluaran.' },
  7: { short: 'Lancar di berbagai bidang pekerjaan', full: 'Tulus Banyu ibarat air jernih yang mengalir tenang—pekerjaan yang ditekuni dengan tulus cenderung berjalan mulus.' },
  8: { short: 'Waspada sifat tergesa-gesa', full: 'Wurung Geni ibarat api yang cepat menyala namun mudah padam. Kuncinya adalah mengendalikan emosi dan menuntaskan rencana sampai selesai.' },
  9: { short: 'Disukai atasan & banyak keberuntungan', full: 'Dadi Kayu menggambarkan pribadi yang bermanfaat dan dipercaya kalangan berpengaruh sehingga rezeki dan dukungan mengalir baik.' },
});

const PLAIN_MOD8 = Object.freeze({
  1: { short: 'Dihormati & sering jadi tempat bertanya', full: 'Ginuron Keringan berarti pemikirannya dipercaya sehingga orang sekitar sering meminta nasihat dan pendapatnya.' },
  2: { short: 'Waspada godaan & jaga kesetiaan', full: 'Dur, Raben, Apesan adalah peringatan keras kitab agar selalu jujur, setia dalam rumah tangga, dan menjauhi jalan pintas agar terhindar dari kesialan.' },
  3: { short: 'Cenderung suka berpindah / merantau', full: 'Nglampra Mblaur menandakan jiwa pengelana yang dinamis—perlu membangun pijakan tetap agar hidup lebih tenang.' },
  4: { short: 'Jaga diri dari sifat serakah', full: 'Brama Panas menjadi pengingat untuk selalu bersyukur, menahan nafsu ingin serba cepat, dan rajin berbagi.' },
  5: { short: 'Tangguh & bermental pemenang', full: 'Kuat Kemenangan melambangkan daya tahan tinggi saat menghadapi tantangan dan kuat mempertahankan prinsip.' },
  6: { short: 'Perlu ekstra hati-hati mengambil langkah', full: 'Cantula mengingatkan agar selalu bermusyawarah sebelum mengambil keputusan besar dan menjauhi pergaulan berisiko.' },
  7: { short: 'Punya kelebihan menonjol dalam bakat', full: 'Punjul berarti memiliki potensi di atas rata-rata dalam bidang yang digeluti bila diasah dengan disiplin.' },
  8: { short: 'Cerdas & cepat menguasai banyak ilmu', full: 'Ilmu Lantipan menunjukkan kecerdasan tinggi dan rasa ingin tahu yang luas.' },
});

const PLAIN_PANCASUDA = Object.freeze({
  1: { short: 'Berhati lapang & murah rezeki', full: 'Segara Wasesa ibarat samudra luas—pemaaf, berwibawa, dan rezekinya cenderung lapang.' },
  2: { short: 'Rezeki terus tumbuh berkesinambungan', full: 'Tunggak Semi ibarat tunas pohon yang selalu tumbuh kembali—meski sempat turun, jalan rezeki selalu muncul lagi.' },
  3: { short: 'Berkharisma & dihormati lingkungan', full: 'Satriya Wibawa menggambarkan kemudahan meraih kehormatan, kepercayaan, dan kenyamanan hidup.' },
  4: { short: 'Jadi sumber ilmu & tempat mengadu', full: 'Sumur Sinaba ibarat sumur jernih yang dicari banyak orang—wawasan dan kebaikannya membuat orang betah mendekat.' },
  5: { short: 'Cocok usaha mandiri / tahan banting', full: 'Bumi Kapetak (di No. 104) menggambarkan ketekunan bekerja keras seperti petani yang sabar mengolah hasil.' },
  6: { short: 'Jaga kehormatan & waspada rintangan', full: 'Satriya Wirang (di No. 104) mengingatkan agar menjaga nama baik, tidak mudah terpancing malu/emosi, dan rajin bersedekah.' },
  7: { short: 'Perlu cermat mengatur tabungan & tempat tinggal', full: 'Lebu Katiub Angin mengingatkan agar tidak boros dan menjaga kestabilan rencana hidup agar tidak mudah goyah.' },
});

function parsePantanganFromNabiDesc(desc = '') {
  const mPantang = desc.match(/Pantangan:\s*([^.;]+)/i);
  const mSedekah = desc.match(/Sedekah:\s*([^.;]+)/i) || desc.match(/Penolak:\s*([^.;]+)/i);
  return {
    pantangan: mPantang ? mPantang[1].trim() : 'Menjaga perilaku baik, menghindari sifat sombong, dan tidak lalai beribadah.',
    sedekah: mSedekah ? mSedekah[1].trim() : 'Memperbanyak sedekah ikhlas kepada sesama sesuai kemampuan.',
  };
}

/**
 * Build clickable plain-Indonesian insight cards for Kitab A (Bintang Dua Belas)
 * Powered directly by VERBATIM 24-Profile Kitab Dossier (Perawakan, Pernikahan, Anak, Rezeki, Kesehatan/Obat, Musuh & Pakaian!)
 */
export function buildBintang12Insights(b) {
  const b12 = b.kitabA.buruj.data;
  const burj = b12.burj;
  const sec = b12.section;
  const det = b12.details || {};
  const note = BINTANG12_READER_NOTES[burj.num] || BINTANG12_READER_NOTES[1];

  return [
    {
      id: 'b12-perawakan',
      toneLevel: 4,
      kicker: 'Perawakan, Ciri Tubuh & Watak',
      title: `${burj.name} (${burj.latin}) — Unsur ${burj.element}`,
      short: det.physique || note.watak,
      modal: {
        source: 'Kitab Bintang Dua Belas (Persama Press Penang, 1957)',
        citation: `Bab Buruj ${burj.num} (${b12.gender}, ${sec.pages})`,
        badges: b.kitabA.buruj.badges,
        meaning: `Ciri Perawakan & Tanda Tubuh di Kitab: ${det.physique || '-'}\n\nWatak Umum: ${note.watak}`,
        watchOut: `Keserasian unsur: ${b12.effectiveCompat.replace(/\.+$/, '')}. Planet penguasa tradisi: ${burj.planet}. Dekan Chaldean terpilih: #${b12.solvedDecan?.index || 1} (${b12.solvedDecan?.label || '-'}).`,
        pantangan: det.clothing ? `Pakaian & Pantangan: ${det.clothing}` : note.pantangan,
        advice: `Hari terbaik: ${sec.luckyDay}. Arah baik: ${sec.directions}`,
        original: `Buruj ${burj.num}: ${burj.name} (${burj.arab}) ✦ Dasar hitung: ${b.b12NameSourceLabel || b.displayName}`,
      },
    },
    {
      id: 'b12-nikah-anak',
      toneLevel: classifyTextToneLevel(`${det.marriage || ''} ${det.children || ''}`),
      kicker: 'Perkawinan (Pasangan) & Keturunan (Anak)',
      title: b12.gender === 'Perempuan' ? 'Catatan Suami & Keturunan (Rumah 7 & 5)' : 'Catatan Istri & Keturunan (Rumah 7 & 5)',
      short: `${det.marriage || ''} ${det.children || ''}`.trim().slice(0, 155) + '…',
      modal: {
        source: 'Kitab Bintang Dua Belas (Rumah 7 Pernikahan & Rumah 5 Anak)',
        citation: `Buruj ${burj.num} (${b12.gender}, ${sec.pages})`,
        badges: b.kitabA.buruj.badges,
        meaning: `✦ Bab Perkawinan (Rumah 7): ${det.marriage || '-'}\n\n✦ Bab Keturunan / Anak (Rumah 5): ${det.children || '-'}`,
        watchOut: `Keserasian unsur pasangan: ${b12.effectiveCompat.replace(/\.+$/, '')}.`,
        pantangan: 'Catatan kitab klasik soal jumlah/ujian pernikahan bukan vonis takdir—jadikan pengingat untuk menjaga kesetiaan, komunikasi lembut, dan doa keluarga.',
        advice: 'Perbanyak doa ketenangan keluarga (QS. Al-Furqan: 74) dan pilih pasangan berdasarkan agama serta akhlak mulia.',
        original: `Bayt al-Azwaj (Rumah 7) & Bayt al-Awlad (Rumah 5) — ${burj.name} (${sec.pages})`,
      },
    },
    {
      id: 'b12-rezeki-sehat',
      toneLevel: classifyTextToneLevel(`${det.wealth || ''} ${det.health || ''}`),
      kicker: 'Rezeki, Kesehatan & Obat Tradisi',
      title: 'Pola Harta (Rumah 2) & Kesehatan (Rumah 6)',
      short: `${det.wealth || ''} ${det.health || ''}`.trim().slice(0, 155) + '…',
      modal: {
        source: 'Kitab Bintang Dua Belas (Rumah 2 Harta & Rumah 6 Kesehatan)',
        citation: `Buruj ${burj.num} (${b12.gender}, ${sec.pages})`,
        badges: b.kitabA.buruj.badges,
        meaning: `✦ Pola Rezeki & Harta (Rumah 2): ${det.wealth || '-'}\n\n✦ Keluhan Kesehatan & Ramuan Tradisi (Rumah 6): ${det.health || '-'}`,
        watchOut: `Catatan usia waspada (Rumah 8): ${sec.criticalAges.replace(/\.+$/, '')}.`,
        pantangan: `Hari waspada: ${sec.badDay}. Bulan Qibti kurang cocok: ${sec.copticBad || 'Umum'}.`,
        advice: 'Ramuan tradisional kitab adalah catatan sejarah pengobatan klasik—untuk keluhan kesehatan modern tetap konsultasikan dengan dokter.',
        original: `Bayt al-Mal (Rumah 2) & Bayt al-Amrad (Rumah 6) — ${burj.name} (${sec.pages})`,
      },
    },
    {
      id: 'b12-musuh-pakaian',
      toneLevel: 2,
      kicker: 'Ciri Musuh, Warna Pakaian & Pantangan',
      title: `Hari Baik: ${sec.luckyDay} ✦ Arah & Cincin`,
      short: `${det.enemies || note.ciriJahat}`.slice(0, 150) + '…',
      modal: {
        source: 'Kitab Bintang Dua Belas (Rumah 12 Musuh, Pakaian & Cincin)',
        citation: `Buruj ${burj.num} (${b12.gender}, ${sec.pages})`,
        badges: b.kitabA.buruj.badges,
        meaning: `✦ Ciri Musuh & Hasad (Rumah 12): ${det.enemies || note.ciriJahat}\n\n✦ Warna Pakaian, Makanan & Pantangan: ${det.clothing || note.pantangan}`,
        watchOut: `Hari kurang baik: ${sec.badDay}. Bulan Qibti terbaik: ${sec.copticGood || 'Umum'}.`,
        pantangan: 'Tetap berprasangka baik kepada sesama tanpa kehilangan kewaspadaan; hindari mudah membocorkan rahasia harta atau rencana besar.',
        advice: `Arah baik & kebiasaan: ${sec.directions} Catatan cincin tradisi (wawasan budaya): ${sec.ring}`,
        original: `Bayt al-A'da' (Rumah 12) — ${burj.name} (${sec.pages})`,
      },
    },
  ];
}

/**
 * Build clickable plain-Indonesian insight cards for Kitab C (Betaljemur Adammakna — Profil & Rezeki)
 */
export function buildBetaljemurProfileInsights(b) {
  const bp = b.kitabC.birthProfile.data;
  const m9 = PLAIN_MOD9[bp.mod9_106.r] || { short: bp.mod9_106.text, full: bp.mod9_106.text };
  const m8 = PLAIN_MOD8[bp.mod8_107.r] || { short: bp.mod8_107.text, full: bp.mod8_107.text };
  const ps = PLAIN_PANCASUDA[bp.pancasuda104.r] || { short: bp.pancasuda104.text, full: bp.pancasuda104.text };
  const nabiParsed = parsePantanganFromNabiDesc(bp.nabi116.desc);

  // Split Wuku candra into readable trait vs danger warning (and strip duplicate "Waspada:" / "Celaka" prefix!)
  const candraParts = String(bp.wuku118.candra || '').split(';');
  const wukuImage = (candraParts[0] || '').trim();
  const wukuDangerRaw = (candraParts[1] || 'Jaga kewaspadaan dalam pergaulan sehari-hari').trim();
  const wukuDangerClean = wukuDangerRaw.replace(/^(celaka|waspada|bahaya)[:\s-]*/i, '').trim();

  // Exact manuscript-grounded 5-tier severity per Betaljemur Pasal!
  const pancasudaToneMap = { 1: 5, 2: 5, 3: 4, 4: 4, 5: 3, 6: 2, 7: 1 };
  const mod9ToneMap = { 1: 5, 2: 2, 3: 4, 4: 2, 5: 5, 6: 2, 7: 5, 8: 1, 9: 5 };
  const mod8ToneMap = { 1: 4, 2: 1, 3: 3, 4: 2, 5: 5, 6: 1, 7: 4, 8: 5 };
  const psTone = pancasudaToneMap[bp.pancasuda104.r] ?? 3;
  // Watak combines No. 106 (primary) & No. 107: keep severe warning prominent if No. 106 is 1 (Wurung geni)!
  const m9Tone = mod9ToneMap[bp.mod9_106.r] ?? 3;
  const m8Tone = mod8ToneMap[bp.mod8_107.r] ?? 3;
  const watakTone = m9Tone === 1 || m8Tone === 1 ? Math.min(2, m9Tone) : Math.round((m9Tone + m8Tone) / 2);
  const wukuTone = /tenggelam|senjata|dibunuh|terbakar|jatuh|kejatuhan|racun|bisa|petir|kecurian|tipu|fitnah|gila/i.test(wukuDangerRaw) ? 1 : 2;
  const nabiTone = classifyTextToneLevel(`${bp.nabi116.desc} ${bp.bintang117.note}`);

  return [
    {
      id: 'ba-pancasuda',
      toneLevel: psTone,
      kicker: 'Pola Rezeki & Pembawaan',
      title: ps.short,
      short: `Pancasuda ${bp.pancasuda104.text.split(' — ')[0]}: ${ps.full.slice(0, 92)}…`,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: 'Pasal No. 104 (Pancasuda Rakam, hlm. 67)',
        badges: b.kitabC.birthProfile.badges,
        meaning: ps.full,
        watchOut: `Arah usaha yang paling selaras menurut Pasal No. 92 (${bp.wiji92.wiji}): ${bp.wiji92.job}`,
        pantangan: 'Hindari bermalas-malasan saat sedang berada di masa lapang; jaga amanah dan kejujuran dalam mencari nafkah.',
        advice: 'Syukuri kelapangan rezeki dengan rajin berbagi dan menabung untuk fase siklus yang lebih tenang.',
        original: `Pancasuda Rakam (No. 104): ${bp.pancasuda104.text} ✦ Wiji 5 (No. 92): ${bp.wiji92.wiji}`,
      },
    },
    {
      id: 'ba-wuku',
      toneLevel: wukuTone,
      kicker: `Wuku ${bp.wuku118.name} — Peringatan Bahaya`,
      title: `Waspada: ${wukuDangerClean}`,
      short: `Simbol "${wukuImage}" (Kayu ${bp.wuku118.kayu}, Burung ${bp.wuku118.burung}) — kitab mengingatkan agar waspada ${wukuDangerClean}.`,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: `Pasal No. 118 — 30 Wuku Pawukon (Wuku #${bp.wuku118.num} ${bp.wuku118.name}, hlm. 84–90)`,
        badges: b.kitabC.birthProfile.badges,
        meaning: `Setiap orang yang lahir pada Wuku ${bp.wuku118.name} digambarkan dengan pralambang "${wukuImage}". Simbol kayu tradisinya adalah ${bp.wuku118.kayu} dan burungnya ${bp.wuku118.burung}.`,
        watchOut: `Peringatan khusus di kitab untuk Wuku ${bp.wuku118.name}: "${wukuDangerRaw}". Ini bisa dijadikan pengingat praktis agar lebih teliti memilih teman, menjaga keselamatan fisik, dan tidak lengah.`,
        pantangan: `Arah Kala wuku ini duduk di ${bp.wuku118.kala.seat} menghadap ${bp.wuku118.kala.facing} (tradisi menyarankan menghindari arah tersebut selama 7 hari wuku berjalan).`,
        advice: 'Jadikan peringatan wuku sekadar pengingat untuk mawas diri dan berdoa memohon keselamatan kepada Tuhan Yang Maha Melindungi.',
        original: `Wuku ${bp.wuku118.name} ✦ Dewa tradisi: ${bp.wuku118.dewa} ✦ Candra: ${bp.wuku118.candra}`,
      },
    },
    {
      id: 'ba-watak',
      toneLevel: watakTone,
      kicker: 'Watak Umur & Sifat Tersembunyi',
      title: m9.short,
      short: `${m8.short}. Klik untuk tahu arti lengkap istilah klasik "${bp.mod9_106.text.split(' — ')[0]}" & "${bp.mod8_107.text.split(' — ')[0]}".`,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: 'Pasal No. 106 (Pembagian 9, hlm. 68) & No. 107 (Pembagian 8, hlm. 69)',
        badges: b.kitabC.birthProfile.badges,
        meaning: `1) ${m9.full}\n\n2) ${m8.full}`,
        watchOut: 'Jika ada sisi sifat kurang baik yang disebut kitab (seperti godaan emosi, kurang sabar, atau kecerobohan), anggaplah sebagai cermin dini agar kita bisa memperbaikinya secara sadar.',
        pantangan: 'Hindari mengambil keputusan besar dalam kondisi emosi tinggi, dan selalu jaga kejujuran serta kesetiaan kepada keluarga.',
        advice: 'Karakter yang mulia selalu bisa dibentuk lewat kebiasaan baik, lingkungan sehat, dan doa yang istiqamah.',
        original: `No. 106: ${bp.mod9_106.text} | No. 107: ${bp.mod8_107.text}`,
      },
    },
    {
      id: 'ba-pantangan',
      toneLevel: nabiTone,
      kicker: 'Pantangan & Saran Tradisi Kitab',
      title: `${bp.bintang117.name} & ${bp.nabi116.nabi}`,
      short: `Pantangan tradisi: ${nabiParsed.pantangan}. Masa jaya tradisi: ${bp.bintang117.glory}.`,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: 'Pasal No. 116 (12 Ramalan Nabi, hlm. 80–81) & No. 117 (12 Perbintangan Weton, hlm. 82–84)',
        badges: b.kitabC.birthProfile.badges,
        meaning: `Menurut Pasal No. 116 (Neptu ${bp.nStd.total} — ${bp.nabi116.nabi}): ${bp.nabi116.desc}\n\nMenurut Pasal No. 117 (${bp.bintang117.name}): ${bp.bintang117.note}`,
        watchOut: `Hari/bulan kurang cocok di No. 117: ${bp.bintang117.misfortune}. Lawan bintang tradisi: ${bp.bintang117.enemy} (Kawan: ${bp.bintang117.ally}).`,
        pantangan: `Pantangan yang tertulis di kitab: ${nabiParsed.pantangan}. (Catatan: ini adalah catatan budaya masa lalu, bukan larangan agama—tetap sesuaikan dengan kesehatan & syariat.)`,
        advice: `Saran sedekah tradisi di kitab: ${nabiParsed.sedekah}. Sedekah tulus kepada orang membutuhkan selalu mendatangkan keberkahan atas izin Tuhan.`,
        original: `No. 116 (${bp.nabi116.nabi}) ✦ No. 117 (${bp.bintang117.name} / ${bp.bintang117.origin}) ✦ No. 65 Nama: ${bp.nama65.isCocok ? 'Cocok (habis dibagi 5)' : 'Sisa ' + bp.nama65.rem}${bp.nama114 ? ' ✦ No. 114: ' + bp.nama114.watak : ''}`,
      },
    },
  ];
}

/**
 * Build clickable plain-Indonesian insight cards for Cek Jodoh (All 3 Kitabs separately!)
 */
export function buildJodohBetaljemurInsights(b) {
  const m = b.kitabC.marriageSuite.data;
  const no22ToneMap = { 1: 5, 2: 5, 3: 5, 4: 4, 5: 2, 6: 2, 7: 1 };
  const items = [
    {
      id: 'jodoh-no22',
      toneLevel: no22ToneMap[m.no22.r] ?? 3,
      kicker: 'Ramalan Rumah Tangga (No. 22)',
      title: m.no22.name,
      short: m.no22.desc,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: `Pasal No. 22 (Pancasuda Jodoh ÷${m.no22.divisor}, hlm. 17)`,
        badges: b.kitabC.marriageSuite.badges,
        meaning: `${m.no22.name} menggambarkan dinamika utama rumah tangga pasangan ini: ${m.no22.desc}`,
        watchOut: 'Jika muncul kategori yang berat (seperti Satriya Wirang, Bumi Kapetak, atau Lebu Katiup Angin), artinya pasangan disarankan memperbanyak komunikasi terbuka, kesabaran, dan saling mengalah.',
        pantangan: 'Hindari membiarkan kesalahpahaman kecil menumpuk tanpa dibicarakan baik-baik.',
        advice: 'Kunci rumah tangga harmonis tetap terletak pada akhlak mulia, saling menghormati, dan doa bersama—bukan semata angka weton.',
        original: `No. 22 Jumlah Weton ${m.no22.sum} ÷ ${m.no22.divisor} = Sisa ${m.no22.r} (${m.no22.name})`,
      },
    },
    {
      id: 'jodoh-no15-17',
      toneLevel: classifyTextToneLevel(m.no15.meaning),
      kicker: 'Keserasian Weton & Hari Lahir (No. 15–17)',
      title: `${m.no15.meaning}`,
      short: `Hari lahir (${m.no17.pairLabel}): ${m.no17.meaning}. Soal keturunan/rejeki (No. 16): ${m.no16.meaning}.`,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: 'Pasal No. 15, No. 16 & No. 17 (hlm. 12–14)',
        badges: b.kitabC.marriageSuite.badges,
        meaning: `✦ Pasal No. 15 (Weton ÷9): ${m.no15.meaning}\n✦ Pasal No. 16 (Weton ÷4): ${m.no16.meaning}\n✦ Pasal No. 17 (Pasangan Hari ${m.no17.pairLabel}): ${m.no17.meaning}`,
        watchOut: 'Catatan arti istilah klasik: "Yuwana" berarti selamat meski diterpa fitnah; "Berekat" berarti rezeki selalu mencukupi meski tampak sederhana; "Gembili" berarti ramai/banyak anak.',
        pantangan: 'Jangan berkecil hati jika salah satu rumus menunjukkan tantangan—di Betaljemur sendiri ada 11 sudut pandang berbeda yang saling melengkapi.',
        advice: 'Bangun kebiasaan musyawarah keluarga dan doa bersama sebelum melangkah ke jenjang pernikahan.',
        original: `No.15 (${m.no15.pair}) ✦ No.16 (Sisa ${m.no16.r}) ✦ No.17 (${m.no17.pairLabel})`,
      },
    },
    {
      id: 'jodoh-aksara',
      toneLevel: m.no18 ? classifyTextToneLevel(`${m.no18.meaning} ${m.no19?.meaning || ''}`) : 3,
      kicker: 'Kecocokan Nama & Kraton (No. 18–21)',
      title: m.no18 ? `${m.no18.meaning} ✦ ${m.no20 ? m.no20.meaning.split(' (')[0] : ''}` : 'Hitungan Aksara Nama',
      short: m.no19 ? `No. 19: ${m.no19.meaning}. No. 21: ${m.no21.verdict}.` : 'Menggunakan 4 tabel aksara Jawa nglegena.',
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: 'Pasal No. 18, 19, 20 & 21 (hlm. 14–16)',
        badges: b.kitabC.marriageSuite.badges,
        meaning: `✦ No. 18 (Aksara depan & akhir): ${m.no18 ? m.no18.meaning : '—'}\n✦ No. 19 (Gabungan 4 aksara ÷7): ${m.no19 ? m.no19.meaning : '—'}\n✦ No. 20 (Huruf depan ÷5): ${m.no20 ? m.no20.meaning : '—'}\n✦ No. 21 (Kraton Mulyo): ${m.no21 ? m.no21.verdict : '—'}`,
        watchOut: 'Keempat pasal ini memakai 3 tabel bobot aksara Jawa berbeda yang terisolasi murni sesuai buku (sandhangan layar -r dan wignyan -h tidak ikut dihitung).',
        pantangan: 'Jangan jadikan perbedaan garis aksara sebagai alasan memutus silaturahmi atau menolak orang baik akhlaknya.',
        advice: 'Fokus pada kesamaan visi hidup, tanggung jawab, dan kesiapan mental berumah tangga.',
        original: `No.18 (${m.no18 ? m.no18.pair : '-'}) ✦ No.19 (${m.no19 ? m.no19.r : '-'}) ✦ No.20 (${m.no20 ? m.no20.r : '-'}) ✦ No.21 (Garis ${m.no21 ? m.no21.line1 + ' vs ' + m.no21.line2 : '-'})`,
      },
    },
    {
      id: 'jodoh-no23-25',
      toneLevel: classifyTextToneLevel(`${m.no23.meaning} ${m.no24.result} ${m.no25.result}`),
      kicker: 'Siklus 5 & Tanggal Penuh (No. 23–25)',
      title: `${m.no23.meaning} ✦ ${m.no24.result}`,
      short: `Hasil hitungan tanggal lengkap (No. 25): ${m.no25.result}.`,
      modal: {
        source: 'Kitab Primbon Betaljemur Adammakna',
        citation: 'Pasal No. 23, No. 24 & No. 25 (hlm. 17–18)',
        badges: b.kitabC.marriageSuite.badges,
        meaning: `✦ No. 23 (Sri–Dana–Lara–Pati–Lungguh): ${m.no23.meaning}\n✦ No. 24 (Wali / Penghulu / Pengantin): ${m.no24.result}\n✦ No. 25 (Begja / Lara / Pati): ${m.no25.result}`,
        watchOut: 'Pasal No. 24 dan 25 menghitung bukan hanya hari & pasaran, tetapi juga bulan, tanggal, dan tahun Jawa kedua calon.',
        pantangan: 'Hindari mencari-cari alasan mistis saat menghadapi ujian rumah tangga; selesaikan setiap masalah dengan kepala dingin.',
        advice: 'Niatkan pernikahan untuk ibadah dan kebaikan bersama—insya Allah segala tantangan bisa dilewati.',
        original: `No.23 (Sisa ${m.no23.r}) ✦ No.24 (Total ${m.no24.fullSum} → Sisa ${m.no24.r}) ✦ No.25 (Sisa ${m.no25.r})`,
      },
    },
  ];
  return items;
}

export function buildJodohOtherKitabsInsights(b) {
  const pA = b.kitabA.partnership;
  const jB = b.kitabB.jodohCelaka;
  const pAToneMap = { 7: 5, 5: 5, 4: 5, 2: 4, 3: 3, 6: 2, 1: 1, 8: 1, 9: 1 };
  const tmStatusTone = { 'Sangat Baik': 5, Baik: 4, Sedang: 3, 'Varian 3 Resensi': 3, 'Kurang Baik': 2, Buruk: 1 };
  const kasihToneMap = { 3: 5, 1: 4, 2: 4, 4: 2, 5: 2, 6: 1 };
  return {
    bintang12: {
      id: 'jodoh-b12',
      toneLevel: pAToneMap[pA.data.remainder] ?? 3,
      kicker: 'Keserasian Nama (Mod 9 + 7)',
      title: pA.data.verdict,
      short: pA.data.text,
      modal: {
        source: 'Kitab Bintang Dua Belas (Penang 1957)',
        citation: 'Halaman 11 (Kesesuaian Perkongsian / Suami-Isteri)',
        badges: pA.badges,
        meaning: `Nilai gabungan nama Anda dan pasangan ditambah 7 lalu dibagi 9 menyisakan ${pA.data.remainder} (${pA.data.verdict}): "${pA.data.text}".`,
        watchOut: 'Kitab Bintang Dua Belas menghitung kecocokan murni dari huruf Jawi nama—tidak memakai tanggal lahir.',
        pantangan: 'Jangan jadikan hasil kurang bagus sebagai vonis putus; jadikan pengingat memperbanyak saling pengertian.',
        advice: 'Komunikasi jujur dan saling menghargai keluarga kedua belah pihak jauh lebih menentukan kebahagiaan.',
        original: `Jumlah Abjad Nama (${pA.data.n1.total} + ${pA.data.n2.total} + 7 = ${pA.data.sum}) mod* 9 = ${pA.data.remainder}`,
      },
    },
    tajulMuluk: [
      {
        id: 'jodoh-tm-pair',
        toneLevel: tmStatusTone[jB.data.pair.status] ?? 3,
        kicker: 'Matriks 45 Pasangan (hlm. 62–63)',
        title: `${jB.data.pair.status}`,
        short: jB.data.pair.text,
        modal: {
          source: 'Kitab Tajul Muluk (Percetakan Almuarif Penang)',
          citation: 'Matriks Jodoh Mod 9×9 (hlm. 62–63 & 114–115)',
          badges: jB.badges,
          meaning: `Menurut 28 huruf Arab murni Tajul Muluk, pasangan sisa (${jB.data.rm}, ${jB.data.rf}) berstatus "${jB.data.pair.status}": ${jB.data.pair.text}.`,
          watchOut: `Kasih-Benci (Mod 6, hlm. 115): ${jB.data.kasihBenci}.`,
          pantangan: 'Waspadai sikap saling curiga atau egois yang bisa memicu perselisihan kecil membesar.',
          advice: 'Perbanyak saling mendoakan dan jaga kelembutan tutur kata dalam keseharian.',
          original: `Pasangan (${jB.data.rm}, ${jB.data.rf}) ✦ Kasih-Benci Sisa ${jB.data.r6}: ${jB.data.kasihBenci}`,
        },
      },
      {
        id: 'jodoh-tm-celaka',
        toneLevel: kasihToneMap[jB.data.r6] ?? 2,
        kicker: 'Peringatan Kasih & Kewaspadaan',
        title: jB.data.kasihBenci,
        short: `Titik kewaspadaan fisik/kesehatan tradisi (hlm. 122): ${jB.data.celakaText}.`,
        modal: {
          source: 'Kitab Tajul Muluk (Percetakan Almuarif Penang)',
          citation: 'Kasih-Benci Mod 6 (hlm. 115) & Letak Celaka Mod 9 (hlm. 122)',
          badges: jB.badges,
          meaning: `Hasil Kasih-Benci (gabungan nama ÷6): ${jB.data.kasihBenci}. Sementara tabel Letak Celaka (hlm. 122) menandai bagian "${jB.data.celakaText}" sebagai pengingat menjaga kesehatan & keselamatan area tersebut.`,
          watchOut: 'Istilah singkat seperti "Mata kiri" atau "Kaki" di hlm. 122 maksudnya adalah bagian tubuh yang dalam tradisi lama disarankan lebih dijaga dari cedera atau sakit—bukan kutukan!',
          pantangan: 'Jangan khawatir berlebihan; cukup jaga pola hidup sehat, keselamatan berkendara, dan rutin berdoa.',
          advice: 'Selalu awali perjalanan dan aktivitas harian dengan membaca doa keselamatan.',
          original: `Mod 6 = ${jB.data.r6} (${jB.data.kasihBenci}) ✦ Mod 9 Letak Celaka = ${jB.data.celakaR} (${jB.data.celakaText})`,
        },
      },
    ],
  };
}

/**
 * Build clickable plain-Indonesian insight cards for Hari Baik
 */
export function buildHariBaikInsights(b) {
  const dC = b.kitabC.directionsArch.data;
  const dB = b.kitabB.dailyOmens.data;
  const nB = b.kitabB.nagaJekian.data;

  return {
    tajulMuluk: [
      {
        id: 'hb-tm-lunar',
        toneLevel: (dB.isNahasCipher || dB.isNahasHukama || dB.isNahasAkbar) ? 1 : classifyTextToneLevel(dB.jafarDay),
        kicker: 'Kualitas Tanggal Hijriah',
        title: `Tgl ${b.targetCal.hijri.day} ${b.targetCal.hijri.monthName}`,
        short: dB.jafarDay,
        modal: {
          source: 'Kitab Tajul Muluk (Almuarif Penang)',
          citation: 'Bab 30 Hari Lunar Imam Ja\'far al-Sadiq (hlm. 17–19)',
          badges: b.kitabB.dailyOmens.badges,
          meaning: dB.jafarDay,
          watchOut: `Tanggal Kenang bulan ini jatuh pada tanggal ${dB.kenangDay} Hijriah (tradisi lama menghindari urusan besar di tanggal tersebut).`,
          pantangan: 'Hindari memaksakan agenda penting tanpa persiapan matang dan musyawarah keluarga.',
          advice: 'Setiap hari dapat menjadi hari penuh berkah bila diawali niat tulus, persiapan baik, dan doa kepada Tuhan.',
          original: `Tgl ${b.targetCal.hijri.day} ${b.targetCal.hijri.monthName} ${b.targetCal.hijri.year} H`,
        },
      },
      {
        id: 'hb-tm-naga',
        toneLevel: 3,
        kicker: 'Arah Naga & Jekian',
        title: `Baik dari ${nB.naga.ekor} ✦ Hindari ${nB.naga.kepala}`,
        short: `Jekian hari ke-${nB.jKey}: posisi di ${nB.jekian.dir} (${nB.jekian.advice}).`,
        modal: {
          source: 'Kitab Tajul Muluk (Almuarif Penang)',
          citation: 'Naga Mengedar 4 Kuartal & Jekian 10 Hari (hlm. 63–64)',
          badges: b.kitabB.nagaJekian.badges,
          meaning: `Pada kuartal bulan ini (${nB.naga.label}), tradisi menyarankan memulai kerja atau perjalanan menuju arah Ekor (${nB.naga.ekor}) dan menghindari arah Kepala Naga (${nB.naga.kepala}).`,
          watchOut: `Jekian hari ke-${nB.jKey}: berada di arah ${nB.jekian.dir}. Catatan kitab: ${nB.jekian.advice}.`,
          pantangan: 'Jangan menghentikan hajat baik semata karena arah mata angin—ini sekadar wawasan tradisi kompas Nusantara.',
          advice: 'Utamakan keselamatan lalu lintas, cuaca cerah, dan kemudahan bagi seluruh keluarga.',
          original: `Kepala: ${nB.naga.kepala} ✦ Perut: ${nB.naga.perut} ✦ Ekor: ${nB.naga.ekor} ✦ Jekian #${nB.jKey}: ${nB.jekian.dir}`,
        },
      },
    ],
    betaljemur: [
      {
        id: 'hb-ba-rumah',
        toneLevel: classifyTextToneLevel(`${dC.pindah151.text} ${dC.rumah176.text}`),
        kicker: 'Pindah & Bangun Rumah',
        title: `Pindah: ${dC.pindah151.text.split(' (')[0]}`,
        short: `Bangun rumah (No. 176): ${dC.rumah176.text}.`,
        modal: {
          source: 'Kitab Primbon Betaljemur Adammakna',
          citation: 'Pasal No. 151 (Neptu Rakam, hlm. 124) & No. 176 (Neptu Rumah Khusus, hlm. 141)',
          badges: b.kitabC.directionsArch.badges,
          meaning: `✦ Pindah Rumah (No. 151 — Neptu Rakam ${dC.pindah151.total}): ${dC.pindah151.text}\n✦ Membuat / Memindah Rumah (No. 176 — Neptu Khusus ${dC.rumah176.total}): ${dC.rumah176.text}`,
          watchOut: 'Perhatikan bahwa Betaljemur memakai DUA tabel neptu berbeda untuk kedua pasal ini—sistem kami sudah memisahkannya 100% sesuai kitab asli.',
          pantangan: 'Jika hasil jatuh pada kategori kurang baik (seperti Rogoh / Sempoyong / Nujupati), masyarakat Jawa biasanya memilih tanggal alternatif yang lebih lapang atau mengadakan syukuran/doa bersama.',
          advice: 'Pastikan kesiapan dana, desain bangunan yang aman, dan selamatan syukur memohon keberkahan rumah baru kepada Tuhan.',
          original: `No. 151 (Rakam ${dC.pindah151.total}→${dC.pindah151.r}) ✦ No. 176 (Neptu Khusus ${dC.rumah176.total}→${dC.rumah176.r})`,
        },
      },
      {
        id: 'hb-ba-arah',
        toneLevel: 4,
        kicker: 'Naga Tahun & Arah Keberuntungan',
        title: `Arah Baik: ${dC.judi220.menang} & ${dC.naga136.ekor}`,
        short: `Rijalolah (No. 140): ${dC.rijal140.text}. Hindari Kepala Naga: ${dC.naga136.kepala}.`,
        modal: {
          source: 'Kitab Primbon Betaljemur Adammakna',
          citation: 'Pasal No. 136 (Naga Tahun), No. 140 (Rijalolah) & No. 220 (Arah Keberuntungan)',
          badges: b.kitabC.directionsArch.badges,
          meaning: `✦ Naga Tahun (No. 136): Arah baik menuju ${dC.naga136.ekor} atau ${dC.naga136.punggung}; hindari ${dC.naga136.kepala}.\n✦ Arah Keberuntungan (No. 220): Arah mendukung adalah ${dC.judi220.menang} (kurang mendukung: ${dC.judi220.kalah}).\n✦ Rijalolah (No. 140): ${dC.rijal140.text}.`,
          watchOut: 'Sistem kami juga otomatis mengoreksi salah cetak pada contoh buku No. 220 (Sabtu Paing) serta duplikat arah Barat pada Rijalolah tanggal 6/16/26.',
          pantangan: 'Gunakan panduan arah hanya sebagai kearifan budaya, bukan alasan berjudi atau mempercayai takhayul.',
          advice: 'Tetap utamakan doa sebelum berangkat dan perencanaan yang matang.',
          original: `No. 136 (${dC.naga136.label}) ✦ No. 140 (Key ${dC.rijal140.key}) ✦ No. 220 (Neptu ${dC.judi220.neptu})`,
        },
      },
    ],
  };
}

/**
 * Build clickable plain-Indonesian insight cards for Kitab B (Tajul Muluk) in Profil & Rezeki!
 * Strictly isolated: uses ONLY Tajul Muluk's own 28-letter Arabic Abjad, Hisab Hijriah, Lauh Syams al-Ma'arif, & Letak Waspada.
 */
export function buildTajulMulukProfileInsights(b) {
  const tmCal = b.kitabB.calendarHisab.data;
  const tmDay = b.kitabB.dailyOmens.data;
  const tmLauh = b.kitabB.lauh.data;
  const tmPers = b.kitabB.personalProfile.data;
  const tmNaga = b.kitabB.nagaJekian.data;

  const isHayat = tmLauh.isHayat;
  const lauhTitle = isHayat ? 'Lauh al-Hayat (Sisi Hidup / Lapang)' : 'Lauh al-Mamat (Pengingat Mawas Diri)';
  const lauhShort = isHayat
    ? `Sisa ${tmLauh.r} dari 30 masuk papan Lauh al-Hayat (Syams al-Ma'arif)—melambangkan dorongan hidup, ketangguhan, dan kelancaran ikhtiar.`
    : `Sisa ${tmLauh.r} dari 30 masuk papan Lauh al-Mamat (Syams al-Ma'arif)—dijadikan pengingat lembut agar menjaga kesehatan, kehati-hatian, dan memperbanyak doa.`;

  const jawiGapNote = tmPers.unknownJawi.length
    ? `Catatan kejujuran naskah: Tajul Muluk memakai tabel 28 huruf Arab murni, sehingga huruf Jawi tambahan [${tmPers.unknownJawi.join(', ')}] bernilai 0 di kitab ini (tidak dicampur dengan tabel Bintang Dua Belas).`
    : b.tajulAdapted
      ? `Penyempurnaan Ejaan 28 Huruf: Karena Tajul Muluk hanya memuat 28 huruf Arab murni (tanpa ݢ/ڠ/ڤ/چ/ڽ), sistem otomatis menyiapkan versi Arab 28 huruf tersendiri ("${b.nameTajul}"${b.motherTajul ? ` + "${b.motherTajul}"` : ''}) agar seluruh bunyi nama terbaca utuh tanpa mencampur tabel Kitab Bintang Dua Belas.`
      : 'Seluruh huruf pada ejaan nama masuk penuh ke dalam tabel 28 huruf Arab murni Tajul Muluk (ejaan sama dengan Bintang Dua Belas).';

  return [
    {
      id: 'tm-hisab-lahir',
      toneLevel: (tmDay.isNahasCipher || tmDay.isNahasHukama) ? 1 : classifyTextToneLevel(tmDay.jafarDay),
      kicker: 'Hisab Tahun & Hari Lahir Hijriah',
      title: `Tahun ${tmCal.daurYear.name} (${tmCal.isKabisah ? 'Kabisah' : 'Basitah'})`,
      short: `Tgl ${tmDay.day} ${tmCal.monthName} ${tmCal.hijriYear} H: ${tmDay.jafarDay}`,
      modal: {
        source: 'Kitab Tajul Muluk (Percetakan Almuarif Penang)',
        citation: 'Bab 1 Fasal 1–8 & Bab 2 Fasal 1 (hlm. 9–19, 22)',
        badges: [...b.kitabB.calendarHisab.badges, ...b.kitabB.dailyOmens.badges],
        meaning: `Tahun kelahiran Anda (${tmCal.hijriYear} H) termasuk tahun ${tmCal.isKabisah ? 'Kabisah (355 hari)' : 'Basitah (354 hari)'}, Daur 8 Tahun huruf ${tmCal.daurYear.name} (${tmCal.daurYear.letter}), dengan 1 Muharram jatuh pada hari ${tmCal.muharram1}.\n\nMenurut Bab 30 Hari Lunar Imam Ja'far al-Sadiq untuk tanggal ${tmDay.day}: ${tmDay.jafarDay}`,
        watchOut: `Watak umum tahun 1 Muharram (${tmCal.muharram1} / Planet ${tmCal.yearOmen.planet}): ${tmCal.yearOmen.omen}`,
        pantangan: tmDay.isNahasCipher || tmDay.isNahasHukama
          ? 'Tanggal Hijriah lahir termasuk hari yang ditandai waspada (Nahas) dalam kitab—cukup jadikan pengingat untuk selalu tenang dan mengawali niat baik dengan doa.'
          : 'Tanggal Hijriah lahir tergolong relatif baik (Sa\'ad) menurut saringan kitab; tetap jaga kerendahan hati dan tidak tergesa-gesa.',
        advice: 'Kalender Hijriah di Tajul Muluk berguna untuk memahami tradisi hisab Melayu-Nusantara—tetap sandarkan keberhasilan pada doa dan kerja sungguh-sungguh.',
        original: `${b.kitabB.calendarHisab.summary} | Tgl ${tmDay.day}: ${tmDay.jafarDay}`,
      },
    },
    {
      id: 'tm-lauh',
      toneLevel: isHayat ? 5 : 1,
      kicker: 'Papan Syams al-Ma\'arif (Mod 30)',
      title: lauhTitle,
      short: lauhShort,
      modal: {
        source: 'Kitab Tajul Muluk (Bab 2 Fasal 9 — Syams al-Ma\'arif)',
        citation: 'Lauh al-Hayat & Lauh al-Mamat (hlm. 26–27)',
        badges: b.kitabB.lauh.badges,
        meaning: `Kitab Tajul Muluk menjumlahkan 28 huruf Arab Nama (${tmPers.nameBreakdown.kabir}) + Nama Ibu (${tmPers.motherBreakdown.kabir}) + Hari (${b.birthCal.hijriWeekday.ordinal}) + Tgl Hijriah (${tmDay.day}) + 20 = ${tmLauh.sum}, lalu dibagi 30 menyisakan ${tmLauh.r} → ${tmLauh.tablet}.`,
        watchOut: jawiGapNote,
        pantangan: 'Jangan pernah mengartikan "Lauh al-Mamat" sebagai ramalan umur atau musibah pasti—umur dan keselamatan 100% hanya milik Tuhan Yang Maha Esa.',
        advice: 'Jika hasil jatuh di sisi Hayat, syukuri dengan terus berbuat manfaat; jika di sisi Mamat, jadikan pengingat menjaga kesehatan, keselamatan, dan memperbanyak sedekah serta doa.',
        original: `Formula Fasal 9: Total ${tmLauh.sum} mod* 30 = ${tmLauh.r} (${tmLauh.tablet}) ✦ ${tmLauh.pregnancyNote}`,
      },
    },
    {
      id: 'tm-waspada',
      toneLevel: 2,
      kicker: 'Abjad Arab 28 Huruf & Titik Waspada',
      title: `Jummal ${tmPers.totalKabir} — Waspada: ${tmPers.celakaText}`,
      short: `Arah Naga bulan lahir: baik dari ${tmNaga.naga.ekor}, hindari ${tmNaga.naga.kepala}. Jekian: ${tmNaga.jekian.dir}.`,
      modal: {
        source: 'Kitab Tajul Muluk (Percetakan Almuarif Penang)',
        citation: 'Abjad Mashriqi 28 Huruf, Letak Celaka Mod 9 (hlm. 122) & Naga/Jekian (hlm. 63–64)',
        badges: [...b.kitabB.personalProfile.badges, ...b.kitabB.nagaJekian.badges],
        meaning: `Dengan tabel 28 huruf Arab murni Tajul Muluk, nilai Jummal Kabir Anda ${tmPers.nameBreakdown.kabir}${tmPers.motherBreakdown.kabir ? ` + Ibu ${tmPers.motherBreakdown.kabir} = ${tmPers.totalKabir}` : ''} (Jummal Saghir: ${tmPers.totalSaghir}). Sisa dibagi 9 adalah ${tmPers.celakaR}, yang pada hlm. 122 dipetakan pada titik "${tmPers.celakaText}" sebagai pengingat area fisik/kesehatan yang perlu dirawat.`,
        watchOut: `${jawiGapNote}\n\nArah Naga bulan ${tmCal.monthName}: Kepala di ${tmNaga.naga.kepala}, Ekor di ${tmNaga.naga.ekor}. Jekian hari ke-${tmNaga.jKey}: ${tmNaga.jekian.dir} (${tmNaga.jekian.advice}).`,
        pantangan: 'Gunakan catatan ini semata sebagai pengingat menjaga kesehatan tubuh dan kewaspadaan, bukan rasa takut berlebihan.',
        advice: 'Selalu jaga kebugaran, pola makan sehat, dan awali setiap perjalanan dengan doa keselamatan.',
        original: `Kabir ${tmPers.totalKabir} | Saghir ${tmPers.totalSaghir} | Mod 9 = ${tmPers.celakaR} (${tmPers.celakaText}) | Naga ${tmNaga.naga.label}`,
      },
    },
  ];
}
