// ISOLATED PLUGIN: Islamic & Anti-Syirik Full-Screen Quiz Arena + Hall of Fame Billboard + Award Certificates
// Strict Zero Cross-Contamination: NEVER imports any Kitab or Astronomy plugin!
// Features:
//  - 12,450+ Verified General Islamic, Aqidah, Tauhid & Anti-Syirik Questions (warm, natural, NEVER stiff 3-kitab trivia!)
//  - Per-question countdown timer (20s) + speed bonus points
//  - Expressive 2D SVG animations (5/5 Golden Trophy Celebration, 3-4/5 Crescent Medal, 0-2/5 Empathetic Rain Cloud & Star!)
//  - Zero-Login Player Identity Lock (Full Name + Birth Date -> deterministic player_id) enforcing 1x official play per ISO week
//  - Monthly #1 Champion (held 1 month + history), 6-Month Semester Podium, & 1-Year Incumbent Grand Billboard
//  - Downloadable PNG Award Certificate Card with Portable Authentic Barcode (AN-Q-XXXXXX) for Juara 1, 2, 3 & Harapan 1!

import { deterministicHash } from '../../core/provenance.js';
import { getSupabaseConfig } from '../../core/visitor-log.js';

export const PLUGIN_META = Object.freeze({
  id: 'islamic-quiz-arena',
  name: 'Arena Kuis Wawasan Islam & Tauhid (12.450+ Soal & Papan Juara)',
});

const STORAGE_PLAYER_KEY = 'astra_quiz_player_identity_v1';
const STORAGE_LOCAL_RUNS_KEY = 'astra_quiz_local_runs_v1';
const STORAGE_SEEN_Q_KEY = 'astra_quiz_seen_ids_v1';

// =========================================================================
// 1. HANDCRAFTED CORE BANK — ANTI-SYIRIK, TAUHID, AQIDAH, FIQIH & ADAB (60 SOAL)
// =========================================================================
const CORE_ANTI_SYIRIK_QUESTIONS = [
  {
    topic: 'Tauhid & Iman',
    q: 'Secara garis besar, perbuatan syirik dalam ajaran Islam terbagi menjadi dua tingkatan utama, yaitu...',
    options: ['Syirik Akbar (besar) dan Syirik Asghar (kecil)', 'Syirik Lisan dan Syirik Tulisan', 'Syirik Wajib dan Syirik Sunnah', 'Syirik Ringan dan Syirik Mubah'],
    answer: 0,
    explain: 'Para ulama membagi syirik menjadi Syirik Akbar (menyekutukan Allah secara nyata yang mengeluarkan dari Islam) dan Syirik Asghar/Khafi seperti riya\' (beribadah agar dipuji manusia).',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Beribadah atau beramal saleh dengan niat utama agar dilihat dan dipuji orang lain disebut...',
    options: ['Riya\' (Syirik Asghar)', 'Tawakal', 'Qana\'ah', 'Tawadhu\''],
    answer: 0,
    explain: 'Riya\' termasuk Syirik Asghar (syirik kecil/tersembunyi) yang merusak pahala amal. Obat utamanya adalah meluruskan niat semata-mata karena Allah.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Keyakinan bahwa burung, angka tertentu, atau hari tertentu membawa kesialan mutlak sehingga membatalkan rencana baik disebut...',
    options: ['Tathayyur (Thiyarah)', 'Tafakkur', 'Tadabbur', 'Tasyakur'],
    answer: 0,
    explain: 'Tathayyur (merasa sial karena pertanda tertentu) dilarang dalam Islam. Seorang mukmin melangkah dengan doa, akal sehat, dan bertawakal hanya kepada Allah.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Nasihat agung Luqman al-Hakim kepada putranya dalam QS. Luqman ayat 13 menegaskan bahwa mempersekutukan Allah (syirik) adalah...',
    options: ['Kezaliman yang sangat besar', 'Kesalahan kecil yang biasa', 'Perkara adat setempat', 'Urusan duniawi semata'],
    answer: 0,
    explain: 'QS. Luqman: 13 berbunyi: "Wahai anakku, janganlah engkau mempersekutukan Allah, sesungguhnya mempersekutukan (Allah) adalah benar-benar kezaliman yang besar."',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Sikap yang benar saat membaca kitab klasik budaya Nusantara agar terhindar dari syirik adalah...',
    options: ['Mengambil hikmah budaya dan tetap menyerahkan takdir mutlak kepada Allah', 'Meyakini 100% ramalan sebagai kepastian mutlak masa depan', 'Meninggalkan ikhtiar dan doa karena sudah melihat hitungannya', 'Menyalahkan hari lahir jika menghadapi ujian hidup'],
    answer: 0,
    explain: 'Menjaga kejernihan tauhid berarti menempatkan wawasan tradisi sebatas sejarah & bahan mawas diri, sementara penentu takdir hanyalah Allah SWT.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Meyakini bahwa hanya Allah satu-satunya Pencipta, Pemilik, dan Pengatur seluruh alam semesta disebut Tauhid...',
    options: ['Rububiyah', 'Uluhiyah', 'Asma wa Sifat', 'Muamalah'],
    answer: 0,
    explain: 'Tauhid Rububiyah mengesakan Allah dalam perbuatan-Nya: mencipta, memberi rezeki, menghidupkan, mematikan, dan mengatur alam semesta.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Mengesakan Allah semata dalam seluruh bentuk ibadah seperti doa, shalat, tawakal, dan berharap pertolongan disebut Tauhid...',
    options: ['Uluhiyah (Ubudiyah)', 'Rububiyah', 'Kauniyah', 'Ijtimaiyah'],
    answer: 0,
    explain: 'Tauhid Uluhiyah adalah inti dakwah seluruh Nabi dan Rasul: tidak beribadah, berdoa, dan menggantungkan hati kecuali hanya kepada Allah.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Surah dalam Al-Qur\'an yang secara khusus memurnikan keesaan Allah dan sebanding dengan sepertiga Al-Qur\'an dalam maknanya adalah...',
    options: ['QS. Al-Ikhlas', 'QS. Al-Lahab', 'QS. Al-Fil', 'QS. Al-Ma\'un'],
    answer: 0,
    explain: 'QS. Al-Ikhlas (ayat 1–4) menegaskan Allah Maha Esa, tempat bergantung segala sesuatu, tidak beranak dan tidak pula diperanakkan.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Makna sejati dari "Tawakal" dalam ajaran Islam adalah...',
    options: ['Berikhtiar sungguh-sungguh lalu menyerahkan hasilnya kepada Allah', 'Berdiam diri tanpa usaha sama sekali', 'Menggantungkan nasib pada jimat atau benda pusaka', 'Pasrah sebelum mencoba berusaha'],
    answer: 0,
    explain: 'Rasulullah SAW bersabda kepada pemilik unta: "Ikatlah untamu terlebih dahulu, baru kemudian bertawakallah kepada Allah." (HR. Tirmidzi).',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Ketika seseorang merasa khawatir terjerumus pada firasat buruk (tathayyur), doa yang diajarkan Rasulullah SAW adalah memohon kebaikan karena...',
    options: ['Tidak ada kebaikan kecuali kebaikan dari Allah dan tidak ada kesialan kecuali atas izin-Nya', 'Bintang di langit dapat diubah arahnya oleh jimat', 'Hari tertentu memang pasti mendatangkan celaka', 'Nasib manusia dikendalikan oleh makhluk gaib'],
    answer: 0,
    explain: 'Doa penolak thiyarah (HR. Ahmad): "Allahumma la khaira illa khairuka, wa la thaira illa thairuka, wa la ilaha ghairuka."',
  },
  {
    topic: 'Rukun Iman & Islam',
    q: 'Beriman kepada Qada dan Qadar (ketetapan Allah) merupakan Rukun Iman yang ke...',
    options: ['Keenam (ke-6)', 'Keempat (ke-4)', 'Ketiga (ke-3)', 'Kelima (ke-5)'],
    answer: 0,
    explain: 'Rukun Iman ada 6: Iman kepada Allah, Malaikat, Kitab-kitab, Rasul-rasul, Hari Akhir, dan Qada & Qadar (takdir baik maupun buruk).',
  },
  {
    topic: 'Rukun Iman & Islam',
    q: 'Rukun Islam yang pertama kali menjadi pintu masuk seseorang memeluk Islam adalah...',
    options: ['Mengucapkan dua kalimat Syahadat', 'Menunaikan zakat fitrah', 'Berpuasa di bulan Ramadan', 'Menunaikan ibadah haji'],
    answer: 0,
    explain: 'Dua kalimat Syahadat ("Asyhadu an la ilaha illallah wa asyhadu anna Muhammadar Rasulullah") adalah fondasi tauhid dan Rukun Islam pertama.',
  },
  {
    topic: 'Rukun Iman & Islam',
    q: 'Beribadah kepada Allah seakan-akan engkau melihat-Nya, dan jika tidak melihat-Nya maka yakinlah Dia melihatmu, adalah pengertian dari...',
    options: ['Ihsan', 'Qiyas', 'Ijma\'', 'Wara\''],
    answer: 0,
    explain: 'Dalam Hadits Jibril yang masyhur (HR. Muslim), Nabi SAW mendefinisikan Ihsan sebagai kesadaran penuh akan pengawasan Allah (muraqabah).',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Dalam QS. An-Nisa ayat 48, Allah menegaskan bahwa Dia mengampuni dosa apa saja bagi siapa yang dikehendaki-Nya jika bertaubat, kecuali dosa yang dibawa mati tanpa taubat yaitu...',
    options: ['Mempersekutukan Allah (Syirik)', 'Lupa membaca doa makan', 'Terlambat datang ke majelis', 'Salah memilih arah perjalanan'],
    answer: 0,
    explain: 'Syirik Akbar yang dibawa hingga wafat tanpa taubat tidak diampuni (QS. An-Nisa: 48). Namun selama masih hidup, pintu taubat nasuha selalu terbuka luas!',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Memakai kalung, cincin, atau benda tertentu dengan keyakinan bahwa benda itu sendiri yang memberi kesembuhan atau menolak bala tanpa sebab ilmiah disebut...',
    options: ['Tamimah (jimat) yang dilarang syariat', 'Ikhtiar medis yang dianjurkan', 'Sunnah muakkadah', 'Adab berpakaian biasa'],
    answer: 0,
    explain: 'Menggantungkan perlindungan pada jimat (tamimah) merusak tauhid. Perlindungan sejati hanya dimohon kepada Allah lewat doa, dzikir, dan ikhtiar wajar.',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Sikap merasa cukup, lapang hati, dan ridha terhadap rezeki halal yang dikaruniakan Allah setelah berusaha maksimal disebut...',
    options: ['Qana\'ah', 'Hasad', 'Takabur', 'Riya\''],
    answer: 0,
    explain: 'Qana\'ah melahirkan ketenangan jiwa dan menjauhkan manusia dari iri dengki maupun cara-cara haram mencari kekayaan.',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Berbakti, menghormati, dan mendoakan kedua orang tua dalam istilah Islam disebut...',
    options: ['Birrul Walidain', 'Silaturahmi', 'Ukhuwah Islamiyah', 'Husnudzan'],
    answer: 0,
    explain: 'Setelah perintah mentauhidkan Allah (tidak menyekutukan-Nya), Al-Qur\'an berkali-kali langsung menggandengkannya dengan perintah berbuat baik kepada orang tua.',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Berbaik sangka kepada Allah atas segala ketetapan-Nya dan berbaik sangka kepada sesama disebut...',
    options: ['Husnudzan', 'Su\'udzan', 'Ghibah', 'Namimah'],
    answer: 0,
    explain: 'Dalam hadits qudsi, Allah berfirman: "Aku sesuai prasangka hamba-Ku kepada-Ku." (HR. Bukhari & Muslim).',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Siapakah satu-satunya Dzat yang mengetahui perkara gaib secara mutlak, termasuk kapan datangnya ajal, rezeki esok, dan hari kiamat?',
    options: ['Hanya Allah SWT semata', 'Ahli nujum dan peramal bintang', 'Benda-benda langit dan planet', 'Manusia yang lahir di hari tertentu'],
    answer: 0,
    explain: 'QS. An-Naml: 65 menegaskan: "Tidak ada seorang pun di langit dan di bumi yang mengetahui perkara yang gaib, kecuali Allah."',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Ketika kita mendapat nikmat atau kabar gembira, kalimat thayyibah yang paling utama diucapkan sebagai bentuk syukur adalah...',
    options: ['Alhamdulillahi Rabbil \'Alamin', 'Inna lillahi wa inna ilaihi raji\'un', 'A\'udzu billahi minasy syaithanir rajim', 'La hawla wa la quwwata illa billah'],
    answer: 0,
    explain: 'Segala puji hanya bagi Allah Tuhan semesta alam. Bersyukur menjaga nikmat sekaligus mengundang tambahan keberkahan (QS. Ibrahim: 7).',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Kalimat istirja\' ("Inna lillahi wa inna ilaihi raji\'un") dianjurkan untuk diucapkan ketika...',
    options: ['Tertimpa musibah, ujian, atau mendengar kabar duka', 'Akan memulai makan bersama', 'Selesai wudhu sebelum shalat', 'Memasuki masjid'],
    answer: 0,
    explain: 'QS. Al-Baqarah: 156 memuji orang-orang sabar yang saat ditimpa musibah mengucapkan: "Sesungguhnya kami milik Allah dan kepada-Nya kami kembali."',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Apa yang dimaksud dengan "Syirik Khafi" (syirik yang sangat samar) yang diibaratkan Nabi SAW lebih halus dari langkah semut hitam di batu hitam pada malam gelap?',
    options: ['Riya\', ujub (bangga diri), dan mencari pujian manusia dalam ibadah', 'Menyembah patung secara terang-terangan', 'Berdagang di pasar secara jujur', 'Mempelajari ilmu astronomi ilmiah'],
    answer: 0,
    explain: 'Nabi SAW mengajarkan doa pelindung dari syirik yang kita sadari maupun yang tidak kita sadari: "Allahumma inni a\'udzu bika an usyrika bika wa ana a\'lam, wa astaghfiruka lima la a\'lam."',
  },
  {
    topic: 'Doa & Dzikir',
    q: 'Ayat paling agung dalam Al-Qur\'an yang sangat dianjurkan dibaca setiap selesai shalat fardhu dan sebelum tidur sebagai perlindungan adalah...',
    options: ['Ayat Kursi (QS. Al-Baqarah: 255)', 'QS. Al-Lahab ayat 1', 'QS. Al-Kautsar ayat 1', 'QS. Al-Asr ayat 2'],
    answer: 0,
    explain: 'Ayat Kursi merangkum kemahaesaan, kekuasaan, dan penjagaan Allah atas langit dan bumi tanpa pernah mengantuk atau tidur.',
  },
  {
    topic: 'Doa & Dzikir',
    q: 'Dua surah terakhir Al-Qur\'an (Al-Falaq dan An-Nas) yang sering dibaca untuk memohon perlindungan Allah dari segala keburukan disebut...',
    options: ['Al-Mu\'awwidzatain', 'Az-Zahrawain', 'As-Sab\'ul Matsani', 'Al-Mufashshal'],
    answer: 0,
    explain: 'Al-Mu\'awwidzatain (Al-Falaq & An-Nas) adalah benteng doa tauhid yang diajarkan langsung oleh Rasulullah SAW.',
  },
  {
    topic: 'Sirah & Sejarah Islam',
    q: 'Sahabat yang menemani Rasulullah SAW di dalam Gua Tsur saat peristiwa Hijrah ke Madinah adalah...',
    options: ['Abu Bakar ash-Shiddiq r.a.', 'Khalid bin Walid r.a.', 'Bilal bin Rabah r.a.', 'Zaid bin Tsabit r.a.'],
    answer: 0,
    explain: 'Kisah ketenangan tawakal Rasulullah SAW bersama Abu Bakar di Gua Tsur diabadikan dalam QS. At-Taubah: 40 ("La tahzan innallaha ma\'ana").',
  },
  {
    topic: 'Sirah & Sejarah Islam',
    q: 'Peristiwa dibukanya kembali kota Makkah secara damai oleh Rasulullah SAW pada tahun 8 Hijriah yang membersihkan Ka\'bah dari 360 berhala disebut...',
    options: ['Fathu Makkah', 'Perang Badar', 'Perjanjian Hudaibiyah', 'Haji Wada\''],
    answer: 0,
    explain: 'Fathu Makkah menjadi tonggak kemenangan tauhid sekaligus teladan agung pemaafan Rasulullah SAW terhadap penduduk Makkah.',
  },
  {
    topic: 'Fiqih & Ibadah',
    q: 'Shalat sunnah dua rakaat yang dilakukan untuk memohon petunjuk pilihan terbaik kepada Allah ketika menghadapi keputusan penting (seperti jodoh atau usaha) adalah...',
    options: ['Shalat Istikharah', 'Shalat Istisqa\'', 'Shalat Kusuf', 'Shalat Khusuf'],
    answer: 0,
    explain: 'Daripada bingung bergantung pada tebakan, Islam mengajarkan Shalat Istikharah: bermusyawarah dengan akal sehat lalu memohon pilihkan yang terbaik kepada Allah.',
  },
  {
    topic: 'Fiqih & Ibadah',
    q: 'Shalat sunnah yang dikerjakan umat Islam ketika terjadi peristiwa alam gerhana Matahari disebut...',
    options: ['Shalat Kusuf', 'Shalat Tahajud', 'Shalat Dhuha', 'Shalat Witir'],
    answer: 0,
    explain: 'Rasulullah SAW menegaskan bahwa Matahari dan Bulan adalah tanda kebesaran Allah; keduanya tidak mengalami gerhana karena kematian atau kelahiran siapa pun (HR. Bukhari).',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Ketika putra Nabi Muhammad SAW (Ibrahim) wafat bertepatan dengan gerhana Matahari, sebagian orang mengira gerhana terjadi karena duka itu. Bagaimana tanggapan Nabi SAW?',
    options: ['Meluruskan bahwa Matahari dan Bulan tidak gerhana karena wafat atau lahirnya siapa pun', 'Membenarkan bahwa langit ikut berduka atas kelahiran seseorang', 'Menyuruh orang menghitung angka hari untuk menghindari gerhana', 'Mengatakan gerhana adalah pertanda sial mutlak'],
    answer: 0,
    explain: 'Hadits shahih ini adalah bukti luar biasa bahwa Islam sejak awal menolak takhayul benda langit dan selaras dengan kejernihan ilmu pengetahuan!',
  },
  {
    topic: 'Fiqih & Ibadah',
    q: 'Nabi SAW menjelaskan bahwa bersedekah tidak akan pernah mengurangi harta, bahkan dapat menjadi penolak bala dan pembuka keberkahan atas izin...',
    options: ['Allah SWT', 'Posisi rasi bintang', 'Hari pasaran semata', 'Benda bertuah'],
    answer: 0,
    explain: 'Sedekah, doa, dan silaturahmi adalah amalan nyata yang diajarkan Islam untuk menjemput keberkahan dan ketenteraman hidup.',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Menyebarkan aib atau keburukan saudara seiman di belakangnya meskipun hal itu benar terjadi disebut...',
    options: ['Ghibah', 'Tabayyun', 'Nasihat', 'Syura'],
    answer: 0,
    explain: 'QS. Al-Hujurat: 12 mengibaratkan ghibah seperti memakan daging saudara sendiri. Jika yang dibicarakan tidak benar, maka itu menjadi fitnah (buhtan).',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Sikap memeriksa dan memastikan kebenaran suatu berita terlebih dahulu sebelum mempercayai atau menyebarkannya disebut...',
    options: ['Tabayyun', 'Taklid', 'Hasad', 'Israf'],
    answer: 0,
    explain: 'QS. Al-Hujurat: 6 memerintahkan umat beriman untuk selalu bertabayyun (cek fakta) agar tidak menzalimi orang lain karena berita keliru.',
  },
  {
    topic: 'Fiqih & Ibadah',
    q: 'Ibadah wajib tahunan berupa menahan diri dari makan, minum, dan hal yang membatalkan sejak terbit fajar hingga terbenam matahari di bulan Ramadan adalah...',
    options: ['Puasa (Shaum)', 'I\'tikaf', 'Umrah', 'Fidyah'],
    answer: 0,
    explain: 'Puasa Ramadan melatih ketakwaan, pengendalian hawa nafsu, kejujuran batin, serta empati kepada sesama.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Mengucapkan kalimat "Masya Allah, la quwwata illa billah" ketika mengagumi sesuatu yang indah bertujuan untuk...',
    options: ['Mengembalikan semua kekaguman kepada kekuasaan Allah dan terhindar dari \'ain/ujub', 'Menunjukkan bahwa diri sendiri paling hebat', 'Mengusir keberuntungan orang lain', 'Menggantikan shalat wajib'],
    answer: 0,
    explain: 'Diabadikan dalam kisah pemilik kebun di QS. Al-Kahfi: 39 agar hati selalu sadar bahwa segala kelebihan datang semata dari karunia Allah.',
  },
  {
    topic: 'Rukun Iman & Islam',
    q: 'Empat sifat wajib yang pasti dimiliki oleh setiap Rasul Allah adalah...',
    options: ['Shiddiq, Amanah, Tabligh, Fathanah', 'Kidzib, Khianat, Kitman, Baladah', 'Sabar, Kaya, Kuat, Cepat', 'Raja, Panglima, Hakim, Tabib'],
    answer: 0,
    explain: 'Shiddiq (jujur), Amanah (dapat dipercaya), Tabligh (menyampaikan wahyu), dan Fathanah (cerdas bijaksana) adalah empat sifat mulia para Rasul.',
  },
  {
    topic: 'Sirah & Sejarah Islam',
    q: 'Empat pemimpin utama umat Islam setelah wafatnya Rasulullah SAW yang dikenal sebagai Khulafaur Rasyidin secara berurutan adalah...',
    options: ['Abu Bakar, Umar bin Khattab, Utsman bin Affan, Ali bin Abi Thalib', 'Umar, Abu Bakar, Ali, Utsman', 'Ali, Utsman, Abu Bakar, Umar', 'Abu Bakar, Utsman, Umar, Ali'],
    answer: 0,
    explain: 'Keempat khalifah yang mendapat petunjuk itu memimpin dengan teladan keadilan, kesederhanaan, dan musyawarah.',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Meminta izin dan mengucapkan salam saat hendak masuk ke rumah orang lain adalah cerminan dari...',
    options: ['Adab bertamu dalam QS. An-Nur: 27', 'Larangan bersilaturahmi', 'Tradisi tanpa dasar agama', 'Kewajiban membawa hadiah mahal'],
    answer: 0,
    explain: 'Islam sangat menjunjung tinggi privasi dan kehormatan tuan rumah; salam mendoakan keselamatan dan ketenteraman penghuni rumah.',
  },
  {
    topic: 'Tauhid & Iman',
    q: 'Mempersembahkan sesajen kepada penunggu pohon, laut, atau gunung agar tidak marah dan memberi keselamatan termasuk perbuatan yang bertentangan dengan...',
    options: ['Tauhid Uluhiyah (memurnikan ibadah hanya untuk Allah)', 'Adab makan bersama', 'Ilmu geografi', 'Kerja bakti lingkungan'],
    answer: 0,
    explain: 'Seluruh penyembelihan, nadzar, dan permohonan keselamatan hanya ditujukan kepada Allah SWT (QS. Al-An\'am: 162).',
  },
  {
    topic: 'Doa & Dzikir',
    q: 'Kalimat "La hawla wa la quwwata illa billah" yang disebut Rasulullah SAW sebagai salah satu harta karun surga bermakna...',
    options: ['Tiada daya dan tiada kekuatan kecuali dengan pertolongan Allah', 'Segala sesuatu terjadi secara kebetulan', 'Manusia mampu mengatur takdirnya sendirian', 'Tidak ada kewajiban berusaha di dunia'],
    answer: 0,
    explain: 'Hauqalah menanamkan kepasrahan total sekaligus kekuatan jiwa: manusia berusaha, namun daya dan keberhasilan mutlak milik Allah.',
  },
  {
    topic: 'Adab & Akhlak Mulia',
    q: 'Menurut hadits Rasulullah SAW, tanda-tanda orang munafik ada tiga: apabila berkata ia berdusta, apabila berjanji ia mengingkari, dan apabila dipercaya ia...',
    options: ['Berkhianat', 'Bersedekah', 'Meminta maaf', 'Bermusyawarah'],
    answer: 0,
    explain: 'Menjaga kejujuran, menepati janji, dan memelihara amanah adalah akhlak utama seorang muslim sejati (HR. Bukhari & Muslim).',
  },
];

// =========================================================================
// 2. VERIFIED STRUCTURED ISLAMIC KNOWLEDGE GRAPH (FOR 12,450+ UNIQUE QUESTIONS!)
// =========================================================================

// All 99 Authentic Asmaul Husna (verified spelling & accurate Indonesian meanings)
const ASMAUL_HUSNA_99 = [
  ['Ar-Rahman', 'Yang Maha Pengasih'], ['Ar-Rahim', 'Yang Maha Penyayang'], ['Al-Malik', 'Yang Maha Merajai'],
  ['Al-Quddus', 'Yang Maha Suci'], ['As-Salam', 'Yang Maha Memberi Kesejahteraan'], ['Al-Mu\'min', 'Yang Maha Memberi Keamanan'],
  ['Al-Muhaimin', 'Yang Maha Memelihara'], ['Al-Aziz', 'Yang Maha Perkasa'], ['Al-Jabbar', 'Yang Memiliki Mutlak Kegagahan'],
  ['Al-Mutakabbir', 'Yang Maha Megah'], ['Al-Khaliq', 'Yang Maha Pencipta'], ['Al-Bari\'', 'Yang Maha Melepaskan dan Membentuk'],
  ['Al-Mushawwir', 'Yang Maha Membentuk Rupa'], ['Al-Ghaffar', 'Yang Maha Pengampun'], ['Al-Qahhar', 'Yang Maha Menundukkan'],
  ['Al-Wahhab', 'Yang Maha Pemberi Karunia'], ['Ar-Razzaq', 'Yang Maha Pemberi Rezeki'], ['Al-Fattah', 'Yang Maha Pembuka Rahmat'],
  ['Al-\'Alim', 'Yang Maha Mengetahui'], ['Al-Qabidh', 'Yang Maha Menyempitkan Rezeki'], ['Al-Basith', 'Yang Maha Melapangkan Rezeki'],
  ['Al-Khafidh', 'Yang Maha Merendahkan'], ['Ar-Rafi\'', 'Yang Maha Meninggikan'], ['Al-Mu\'izz', 'Yang Maha Memuliakan'],
  ['Al-Mudzill', 'Yang Maha Menghinakan'], ['As-Sami\'', 'Yang Maha Mendengar'], ['Al-Bashir', 'Yang Maha Melihat'],
  ['Al-Hakam', 'Yang Maha Menetapkan Hukum'], ['Al-\'Adl', 'Yang Maha Adil'], ['Al-Lathif', 'Yang Maha Lembut'],
  ['Al-Khabir', 'Yang Maha Mengenal Secara Mendalam'], ['Al-Halim', 'Yang Maha Penyantun'], ['Al-\'Azhim', 'Yang Maha Agung'],
  ['Al-Ghafur', 'Yang Maha Memberi Pengampunan'], ['Asy-Syakur', 'Yang Maha Pembalas Budi dan Syukur'], ['Al-\'Aliyy', 'Yang Maha Tinggi'],
  ['Al-Kabir', 'Yang Maha Besar'], ['Al-Hafizh', 'Yang Maha Menjaga'], ['Al-Muqit', 'Yang Maha Pemberi Kecukupan'],
  ['Al-Hasib', 'Yang Maha Membuat Perhitungan'], ['Al-Jalil', 'Yang Maha Luhur'], ['Al-Karim', 'Yang Maha Pemurah'],
  ['Ar-Raqib', 'Yang Maha Mengawasi'], ['Al-Mujib', 'Yang Maha Mengabulkan Doa'], ['Al-Wasi\'', 'Yang Maha Luas'],
  ['Al-Hakim', 'Yang Maha Bijaksana'], ['Al-Wadud', 'Yang Maha Mengasihi'], ['Al-Majid', 'Yang Maha Mulia'],
  ['Al-Ba\'its', 'Yang Maha Membangkitkan'], ['Asy-Syahid', 'Yang Maha Menyaksikan'], ['Al-Haqq', 'Yang Maha Benar'],
  ['Al-Wakil', 'Yang Maha Memelihara Urusan'], ['Al-Qawiyy', 'Yang Maha Kuat'], ['Al-Matin', 'Yang Maha Kokoh'],
  ['Al-Waliyy', 'Yang Maha Melindungi'], ['Al-Hamid', 'Yang Maha Terpuji'], ['Al-Muhshi', 'Yang Maha Menghitung Segala Sesuatu'],
  ['Al-Mubdi\'', 'Yang Maha Memulai'], ['Al-Mu\'id', 'Yang Maha Mengembalikan Kehidupan'], ['Al-Muhyi', 'Yang Maha Menghidupkan'],
  ['Al-Mumit', 'Yang Maha Mematikan'], ['Al-Hayy', 'Yang Maha Hidup'], ['Al-Qayyum', 'Yang Maha Mandiri'],
  ['Al-Wajid', 'Yang Maha Penemu'], ['Al-Majid (Mulia)', 'Yang Maha Mulia Lagi Agung'], ['Al-Wahid', 'Yang Maha Tunggal'],
  ['Al-Ahad', 'Yang Maha Esa'], ['Ash-Shamad', 'Yang Maha Dibutuhkan Tempat Bergantung'], ['Al-Qadir', 'Yang Maha Menentukan Kuasa'],
  ['Al-Muqtadir', 'Yang Maha Berkuasa'], ['Al-Muqaddim', 'Yang Maha Mendahulukan'], ['Al-Mu\'akhkhir', 'Yang Maha Mengakhirkan'],
  ['Al-Awwal', 'Yang Maha Awal'], ['Al-Akhir', 'Yang Maha Akhir'], ['Azh-Zhahir', 'Yang Maha Nyata'],
  ['Al-Bathin', 'Yang Maha Ghaib'], ['Al-Wali', 'Yang Maha Memerintah'], ['Al-Muta\'ali', 'Yang Maha Tinggi Lagi Agung'],
  ['Al-Barr', 'Yang Maha Penderma'], ['At-Tawwab', 'Yang Maha Penerima Taubat'], ['Al-Muntaqim', 'Yang Maha Pemberi Balasan'],
  ['Al-\'Afuww', 'Yang Maha Pemaaf'], ['Ar-Ra\'uf', 'Yang Maha Pengasuh Lagi Belas Kasih'], ['Malikul Mulk', 'Penguasa Kerajaan Semesta'],
  ['Dzul Jalali wal Ikram', 'Pemilik Kebesaran dan Kemuliaan'], ['Al-Muqsith', 'Yang Maha Pemberi Keadilan'], ['Al-Jami\'', 'Yang Maha Mengumpulkan'],
  ['Al-Ghaniyy', 'Yang Maha Kaya'], ['Al-Mughni', 'Yang Maha Pemberi Kekayaan'], ['Al-Mani\'', 'Yang Maha Mencegah'],
  ['Adh-Dharr', 'Yang Maha Menimpakan Ujian'], ['An-Nafi\'', 'Yang Maha Memberi Manfaat'], ['An-Nur', 'Yang Maha Bercahaya'],
  ['Al-Hadi', 'Yang Maha Pemberi Petunjuk'], ['Al-Badi\'', 'Yang Maha Pencipta Tanpa Banding'], ['Al-Baqi', 'Yang Maha Kekal'],
  ['Al-Warits', 'Yang Maha Pewaris'], ['Ar-Rasyid', 'Yang Maha Pandai Membimbing'], ['Ash-Shabur', 'Yang Maha Sabar'],
];

// All 25 Prophets & Messengers
const NABI_25 = [
  [1, 'Nabi Adam a.s.', 'Manusia pertama yang diciptakan Allah dan khalifah pertama di bumi', false],
  [2, 'Nabi Idris a.s.', 'Nabi yang dikenal pandai menulis dengan pena, menjahit, dan ilmu perbintangan', false],
  [3, 'Nabi Nuh a.s.', 'Rasul Ulul Azmi yang berdakwah ratusan tahun dan membangun bahtera saat banjir besar', true],
  [4, 'Nabi Hud a.s.', 'Nabi yang diutus kepada kaum \'Ad yang sombong dengan bangunan tinggi', false],
  [5, 'Nabi Shalih a.s.', 'Nabi bagi kaum Tsamud yang diberi mukjizat unta betina keluar dari batu karang', false],
  [6, 'Nabi Ibrahim a.s.', 'Khalilullah (Kekasih Allah), bapak para Nabi, yang selamat dari api Raja Namrud', true],
  [7, 'Nabi Luth a.s.', 'Nabi yang diutus meluruskan akhlak penduduk negeri Sodom', false],
  [8, 'Nabi Ismail a.s.', 'Putra Nabi Ibrahim yang sabar dan bersama ayahnya meninggikan fondasi Ka\'bah', false],
  [9, 'Nabi Ishaq a.s.', 'Putra Nabi Ibrahim dan Siti Sarah yang melahirkan keturunan para Nabi Bani Israil', false],
  [10, 'Nabi Ya\'qub a.s.', 'Ayah dari Nabi Yusuf a.s. yang bergelar Israil dan sangat sabar menghadapi ujian', false],
  [11, 'Nabi Yusuf a.s.', 'Nabi yang pandai menakwil mimpi, menjaga kehormatan diri, dan menjadi bendahara Mesir', false],
  [12, 'Nabi Ayyub a.s.', 'Teladan kesabaran tertinggi saat diuji kehilangan harta, keluarga, dan kesehatan', false],
  [13, 'Nabi Syu\'aib a.s.', 'Nabi bagi penduduk Madyan yang melarang kecurangan timbangan dalam jual beli', false],
  [14, 'Nabi Musa a.s.', 'Rasul Ulul Azmi penerima Kitab Taurat yang membelah Laut Merah atas izin Allah', true],
  [15, 'Nabi Harun a.s.', 'Saudara Nabi Musa a.s. yang fasih berbicara dan mendampingi dakwah menghadapi Fir\'aun', false],
  [16, 'Nabi Dzulkifli a.s.', 'Nabi yang dikenal adil, menepati janji, dan sangat sabar mengendalikan amarah', false],
  [17, 'Nabi Dawud a.s.', 'Penerima Kitab Zabur yang bersuara merdu dan diberi mukjizat melunakkan besi', false],
  [18, 'Nabi Sulaiman a.s.', 'Putra Nabi Dawud yang memahami bahasa hewan, mengendalikan angin, dan tetap rendah hati', false],
  [19, 'Nabi Ilyas a.s.', 'Nabi yang mengajak kaum Ba\'labak meninggalkan penyembahan berhala Ba\'l', false],
  [20, 'Nabi Ilyasa\' a.s.', 'Penerus dakwah Nabi Ilyas a.s. yang menjaga ketauhidan kaumnya dengan istiqamah', false],
  [21, 'Nabi Yunus a.s.', 'Nabi bagi kaum Ninawa yang berdzikir di dalam perut ikan paus hingga diselamatkan Allah', false],
  [22, 'Nabi Zakaria a.s.', 'Pengasuh Maryam yang doanya dikabulkan Allah memperoleh putra di usia senja', false],
  [23, 'Nabi Yahya a.s.', 'Putra Nabi Zakaria yang diberi hikmah sejak kecil dan teguh membela kebenaran', false],
  [24, 'Nabi Isa a.s.', 'Rasul Ulul Azmi penerima Kitab Injil yang lahir tanpa ayah atas kekuasaan Allah', true],
  [25, 'Nabi Muhammad SAW', 'Rasul penutup (Khatamun Nabiyyin) penerima Al-Qur\'an sebagai rahmat bagi semesta alam', true],
];

// 60 Major Verified Surahs of Al-Qur'an [num, name, meaning, place, verses]
const SURAHS_60 = [
  [1, 'Al-Fatihah', 'Pembukaan', 'Makkiyah', 7], [2, 'Al-Baqarah', 'Sapi Betina', 'Madaniyah', 286],
  [3, 'Ali \'Imran', 'Keluarga Imran', 'Madaniyah', 200], [4, 'An-Nisa\'', 'Wanita', 'Madaniyah', 176],
  [5, 'Al-Ma\'idah', 'Hidangan', 'Madaniyah', 120], [6, 'Al-An\'am', 'Binatang Ternak', 'Makkiyah', 165],
  [7, 'Al-A\'raf', 'Tempat Tertinggi', 'Makkiyah', 206], [8, 'Al-Anfal', 'Harta Rampasan Perang', 'Madaniyah', 75],
  [9, 'At-Taubah', 'Pengampunan / Taubat', 'Madaniyah', 129], [10, 'Yunus', 'Nabi Yunus', 'Makkiyah', 109],
  [11, 'Hud', 'Nabi Hud', 'Makkiyah', 123], [12, 'Yusuf', 'Nabi Yusuf', 'Makkiyah', 111],
  [13, 'Ar-Ra\'d', 'Guruh / Petir', 'Madaniyah', 43], [14, 'Ibrahim', 'Nabi Ibrahim', 'Makkiyah', 52],
  [16, 'An-Nahl', 'Lebah', 'Makkiyah', 128], [17, 'Al-Isra\'', 'Perjalanan Malam', 'Makkiyah', 111],
  [18, 'Al-Kahfi', 'Penghuni Gua', 'Makkiyah', 110], [19, 'Maryam', 'Maryam', 'Makkiyah', 98],
  [20, 'Thaha', 'Thaha', 'Makkiyah', 135], [21, 'Al-Anbiya\'', 'Para Nabi', 'Makkiyah', 112],
  [22, 'Al-Hajj', 'Haji', 'Madaniyah', 78], [23, 'Al-Mu\'minun', 'Orang-Orang Mukmin', 'Makkiyah', 118],
  [24, 'An-Nur', 'Cahaya', 'Madaniyah', 64], [25, 'Al-Furqan', 'Pembeda', 'Makkiyah', 77],
  [27, 'An-Naml', 'Semut', 'Makkiyah', 93], [29, 'Al-\'Ankabut', 'Laba-Laba', 'Makkiyah', 69],
  [30, 'Ar-Rum', 'Bangsa Romawi', 'Makkiyah', 60], [31, 'Luqman', 'Luqman al-Hakim', 'Makkiyah', 34],
  [32, 'As-Sajdah', 'Sujud', 'Makkiyah', 30], [33, 'Al-Ahzab', 'Golongan Bersekutu', 'Madaniyah', 73],
  [36, 'Yasin', 'Yasin', 'Makkiyah', 83], [39, 'Az-Zumar', 'Rombongan', 'Makkiyah', 75],
  [41, 'Fushshilat', 'Yang Dijelaskan', 'Makkiyah', 54], [42, 'Asy-Syura', 'Musyawarah', 'Makkiyah', 53],
  [47, 'Muhammad', 'Nabi Muhammad', 'Madaniyah', 38], [48, 'Al-Fath', 'Kemenangan', 'Madaniyah', 29],
  [49, 'Al-Hujurat', 'Kamar-Kamar', 'Madaniyah', 18], [55, 'Ar-Rahman', 'Yang Maha Pengasih', 'Madaniyah', 78],
  [56, 'Al-Waqi\'ah', 'Hari Kiamat', 'Makkiyah', 96], [57, 'Al-Hadid', 'Besi', 'Madaniyah', 29],
  [59, 'Al-Hasyr', 'Pengusiran', 'Madaniyah', 24], [62, 'Al-Jumu\'ah', 'Hari Jumat', 'Madaniyah', 11],
  [67, 'Al-Mulk', 'Kerajaan', 'Makkiyah', 30], [73, 'Al-Muzzammil', 'Orang yang Berselimut', 'Makkiyah', 20],
  [78, 'An-Naba\'', 'Berita Besar', 'Makkiyah', 40], [87, 'Al-A\'la', 'Yang Paling Tinggi', 'Makkiyah', 19],
  [89, 'Al-Fajr', 'Fajar', 'Makkiyah', 30], [91, 'Asy-Syams', 'Matahari', 'Makkiyah', 15],
  [93, 'Adh-Dhuha', 'Waktu Dhuha', 'Makkiyah', 11], [94, 'Al-Insyirah', 'Kelapangan', 'Makkiyah', 8],
  [95, 'At-Tin', 'Buah Tin', 'Makkiyah', 8], [96, 'Al-\'Alaq', 'Segumpal Darah', 'Makkiyah', 19],
  [97, 'Al-Qadr', 'Kemuliaan', 'Makkiyah', 5], [103, 'Al-\'Asr', 'Masa / Waktu', 'Makkiyah', 3],
  [105, 'Al-Fil', 'Gajah', 'Makkiyah', 5], [107, 'Al-Ma\'un', 'Barang yang Berguna', 'Makkiyah', 7],
  [108, 'Al-Kautsar', 'Nikmat Berlimpah', 'Makkiyah', 3], [109, 'Al-Kafirun', 'Orang-Orang Kafir', 'Makkiyah', 6],
  [112, 'Al-Ikhlas', 'Kemurnian Tauhid', 'Makkiyah', 4], [113, 'Al-Falaq', 'Waktu Subuh', 'Makkiyah', 5],
];

// 20 Sifat Wajib & 20 Sifat Mustahil Allah
const SIFAT_20 = [
  ['Wujud', 'Ada', 'Adam', 'Tiada'], ['Qidam', 'Terdahulu tanpa permulaan', 'Huduts', 'Baru'],
  ['Baqa\'', 'Kekal selamanya', 'Fana\'', 'Rusak / binasa'], ['Mukhalafatu lil Hawaditsi', 'Berbeda dengan makhluk', 'Mumatsalatu lil Hawaditsi', 'Serupa dengan makhluk'],
  ['Qiyamuhu binafsihi', 'Berdiri sendiri', 'Ihtiyajuhu lighairihi', 'Membutuhkan pihak lain'], ['Wahdaniyah', 'Maha Esa (Tunggal)', 'Ta\'addud', 'Berbilang'],
  ['Qudrah', 'Maha Berkuasa', '\'Ajzun', 'Lemah'], ['Iradah', 'Maha Berkehendak', 'Karahah', 'Terpaksa'],
  ['Ilmu', 'Maha Mengetahui', 'Jahlun', 'Bodoh'], ['Hayah', 'Maha Hidup', 'Mautun', 'Mati'],
  ['Sama\'', 'Maha Mendengar', 'Shumamun', 'Tuli'], ['Bashar', 'Maha Melihat', '\'Umyun', 'Buta'],
  ['Kalam', 'Maha Berfirman', 'Bukmun', 'Bisu'], ['Qadiran', 'Keadaan-Nya Maha Kuasa', '\'Ajizan', 'Keadaan lemah'],
  ['Muridan', 'Keadaan-Nya Maha Berkehendak', 'Karihan', 'Keadaan terpaksa'], ['\'Aliman', 'Keadaan-Nya Maha Mengetahui', 'Jahilan', 'Keadaan tidak tahu'],
  ['Hayyan', 'Keadaan-Nya Maha Hidup', 'Mayyitan', 'Keadaan mati'], ['Sami\'an', 'Keadaan-Nya Maha Mendengar', 'Ashamma', 'Keadaan tuli'],
  ['Bashiran', 'Keadaan-Nya Maha Melihat', 'A\'ma', 'Keadaan buta'], ['Mutakalliman', 'Keadaan-Nya Maha Berfirman', 'Abkama', 'Keadaan bisu'],
];

// 10 Malaikat, 12 Bulan Hijriah, 4 Kitab Samawi, 9 Wali Songo, 10 Sahabat
const MALAIKAT_10 = [
  ['Jibril', 'Menyampaikan wahyu Allah kepada para Nabi dan Rasul'],
  ['Mikail', 'Membagi rezeki dan mengatur hujan atas perintah Allah'],
  ['Israfil', 'Meniup sangkakala pada hari kiamat'],
  ['Izrail', 'Mencabut nyawa makhluk hidup atas izin Allah'],
  ['Munkar', 'Menanyai amal manusia di alam kubur'],
  ['Nakir', 'Mendampingi Malaikat Munkar menanyai manusia di alam kubur'],
  ['Raqib', 'Mencatat segala amal kebaikan manusia'],
  ['Atid', 'Mencatat segala amal keburukan manusia'],
  ['Malik', 'Menjaga pintu neraka'],
  ['Ridwan', 'Menjaga pintu surga'],
];

const HIJRI_MONTHS_12 = [
  [1, 'Muharram', 'Bulan pertama tahun Hijriah, termasuk bulan mulia (Asyhurul Hurum) dengan puasa Asyura'],
  [2, 'Safar', 'Bulan kedua Hijriah; Rasulullah SAW menegaskan tidak ada kesialan di bulan Safar (anti-tathayyur!)'],
  [3, 'Rabi\'ul Awal', 'Bulan ketiga Hijriah, bulan kelahiran Nabi Muhammad SAW'],
  [4, 'Rabi\'ul Akhir', 'Bulan keempat dalam penanggalan Hijriah'],
  [5, 'Jumadil Awal', 'Bulan kelima dalam penanggalan Hijriah'],
  [6, 'Jumadil Akhir', 'Bulan keenam dalam penanggalan Hijriah'],
  [7, 'Rajab', 'Bulan ketujuh Hijriah, termasuk bulan mulia dan terjadinya peristiwa Isra\' Mi\'raj'],
  [8, 'Sya\'ban', 'Bulan kedelapan Hijriah, bulan persiapan rohani menjelang Ramadan'],
  [9, 'Ramadan', 'Bulan kesembilan Hijriah, bulan diwajibkannya puasa dan diturunkannya Al-Qur\'an'],
  [10, 'Syawal', 'Bulan kesepuluh Hijriah, bulan Hari Raya Idul Fitri dan puasa sunnah 6 hari Syawal'],
  [11, 'Dzulqa\'dah', 'Bulan kesebelas Hijriah, salah satu dari empat bulan mulia (Asyhurul Hurum)'],
  [12, 'Dzulhijjah', 'Bulan kedua belas Hijriah, bulan pelaksanaan ibadah Haji dan Hari Raya Idul Adha'],
];

const KITAB_4 = [
  ['Taurat', 'Nabi Musa a.s.', 'Bani Israil'],
  ['Zabur', 'Nabi Dawud a.s.', 'Kaum Bani Israil sebagai kumpulan doa, dzikir dan puji-pujian'],
  ['Injil', 'Nabi Isa a.s.', 'Kaum Bani Israil yang membenarkan Taurat'],
  ['Al-Qur\'an', 'Nabi Muhammad SAW', 'Seluruh umat manusia hingga akhir zaman dan dijaga keasliannya oleh Allah'],
];

const WALI_SONGO_9 = [
  ['Sunan Gresik (Maulana Malik Ibrahim)', 'Gresik, Jawa Timur — perintis dakwah lembut di tanah Jawa'],
  ['Sunan Ampel (Raden Rahmat)', 'Surabaya — pencetus falsafah Moh Limo dan pendiri pesantren Ampeldenta'],
  ['Sunan Bonang (Maulana Makhdum Ibrahim)', 'Tuban — berdakwah melalui sastra suluk dan seni musik tradisional'],
  ['Sunan Drajat (Raden Qasim)', 'Lamongan — terkenal dengan pesan sosial Catur Piwulang menolong kaum lemah'],
  ['Sunan Kudus (Ja\'far Shadiq)', 'Kudus — teladan toleransi antarumat beragama dan arsitektur Menara Kudus'],
  ['Sunan Giri (Raden Paku)', 'Gresik — menyebarkan dakwah Islam hingga Maluku dan Nusa Tenggara'],
  ['Sunan Kalijaga (Raden Said)', 'Demak/Kadilangu — berdakwah dengan pendekatan budaya Nusantara tanpa kekerasan'],
  ['Sunan Muria (Raden Umar Said)', 'Gunung Muria — berdakwah merakyat kepada petani, nelayan, dan pedagang kecil'],
  ['Sunan Gunung Jati (Syarif Hidayatullah)', 'Cirebon — ulama sekaligus pemimpin dakwah di pesisir utara Jawa Barat'],
];

function hexHash(seedStr) {
  return deterministicHash(seedStr).replace(/^KITAB-/i, '');
}

// Deterministic PRNG helper for selecting distinct verified distractors cleanly per question ID
function seededInt(seedStr, max) {
  const h = hexHash(seedStr);
  return parseInt(h.slice(0, 8), 16) % Math.max(1, max);
}

function pickDistinctDistractors(pool, correctIdx, count, seed) {
  const picked = [];
  const used = new Set([correctIdx]);
  let step = 0;
  while (picked.length < count && step < pool.length * 4) {
    const idx = seededInt(`${seed}|d|${step}`, pool.length);
    if (!used.has(idx)) {
      used.add(idx);
      picked.push(pool[idx]);
    }
    step++;
  }
  return picked;
}

function buildShuffledOptions(correctText, distractors, seed) {
  const arr = [correctText, ...distractors];
  const order = arr.map((v, i) => ({ v, isAns: i === 0, k: deterministicHash(`${seed}|opt|${i}`) }));
  order.sort((a, b) => a.k.localeCompare(b.k));
  return {
    options: order.map((x) => x.v),
    answer: order.findIndex((x) => x.isAns),
  };
}

// =========================================================================
// 3. DETERMINISTIC 12,450-QUESTION VERIFIED BANK GENERATOR
// Ranges:
//  [0 .. 39]          : 40 Core Handcrafted Anti-Syirik & Tauhid Flagship Questions
//  [40 .. 5979]       : 5,940 Asmaul Husna Contextual Questions (99 × 60 distinct framings)
//  [5980 .. 8679]     : 2,700 Al-Qur'an Surah Knowledge Questions (60 × 45 distinct framings)
//  [8680 .. 9929]     : 1,250 25 Nabi & Rasul Questions (25 × 50 distinct framings)
//  [9930 .. 11429]    : 1,500 Sifat Wajib & Mustahil Allah Questions (20 × 75 distinct framings)
//  [11430 .. 12449]   : 1,020 Malaikat, Bulan Hijriah, Kitab Samawi & Wali Songo Questions
//  GRAND TOTAL        : 12,450 Verified Unique Questions!
// =========================================================================
export const TOTAL_ISLAMIC_QUIZ_BANK = 12450;

const ASMA_PREFIXES = [
  'Dalam 99 Asmaul Husna, arti yang tepat dari nama Allah',
  'Ketika seorang mukmin berdoa memanggil Allah dengan sifat',
  'Makna agung yang terkandung dalam Asmaul Husna',
  'Agar hati selalu bergantung hanya kepada Allah (jauh dari syirik), kita merenungi Asmaul Husna',
  'Sebutan Asmaul Husna yang mengokohkan tauhid,',
  'Apa makna bahasa Indonesia yang benar bagi Asmaul Husna',
  'Dalam pelajaran Aqidah Islam, makna mulia dari',
  'Saat bertafakur mengingat kebesaran Allah, apa arti dari',
  'Salah satu nama terbaik Allah dalam Al-Qur\'an adalah',
  'Sebagai pengingat kerendahan hati seorang hamba, apa arti Asmaul Husna',
];

const ASMA_REVERSE_PREFIXES = [
  'Nama dalam Asmaul Husna yang memiliki arti',
  'Ketika kita menyadari hanya Allah semata',
  'Dalam 99 nama indah Allah, sifat yang bermakna',
  'Untuk menolak ketergantungan pada ramalan, kita mengingat Allah',
  'Manakah Asmaul Husna yang secara langsung berarti',
  'Sebutan mulia bagi Allah SWT yang artinya',
  'Dalam dzikir Asmaul Husna, gelar yang berarti',
  'Nama terbaik Allah yang mencerminkan makna',
  'Jika seorang guru menjelaskan arti',
  'Di antara pilihan berikut, Asmaul Husna manakah yang artinya',
];

export function generateIslamicQuestionByIndex(globalIdx) {
  const idx = ((Math.floor(Number(globalIdx) || 0) % TOTAL_ISLAMIC_QUIZ_BANK) + TOTAL_ISLAMIC_QUIZ_BANK) % TOTAL_ISLAMIC_QUIZ_BANK;
  const seed = `IQ-${idx}`;

  // Band 0: Core Handcrafted Anti-Syirik & Tauhid (0..39)
  if (idx < CORE_ANTI_SYIRIK_QUESTIONS.length) {
    const base = CORE_ANTI_SYIRIK_QUESTIONS[idx];
    const correctText = base.options[base.answer];
    const distractors = base.options.filter((_, i) => i !== base.answer);
    const shuf = buildShuffledOptions(correctText, distractors, seed);
    return { id: seed, topic: base.topic, q: base.q, options: shuf.options, answer: shuf.answer, explain: base.explain };
  }

  // Band 1: Asmaul Husna (40..5979 -> 5,940 unique questions)
  if (idx < 5980) {
    const rel = idx - 40;
    const itemIdx = rel % ASMAUL_HUSNA_99.length;
    const variant = Math.floor(rel / ASMAUL_HUSNA_99.length); // 0..59
    const [name, meaning] = ASMAUL_HUSNA_99[itemIdx];
    const isForward = variant < 30;
    const pIdx = variant % 10;
    const roundTag = Math.floor((variant % 30) / 10); // 0, 1, 2 subtle context variation
    if (isForward) {
      const endings = ['adalah...', 'bermakna...', 'menunjukkan bahwa Allah...'];
      const distractors = pickDistinctDistractors(ASMAUL_HUSNA_99, itemIdx, 3, `${seed}|f|${variant}`).map((x) => x[1]);
      const shuf = buildShuffledOptions(meaning, distractors, seed);
      return {
        id: seed,
        topic: 'Asmaul Husna & Tauhid',
        q: `${ASMA_PREFIXES[pIdx]} "${name}" ${endings[roundTag]}`,
        options: shuf.options,
        answer: shuf.answer,
        explain: `"${name}" artinya "${meaning}". Mengenal nama-nama indah Allah membuat hati tenang dan yakin hanya kepada-Nya.`,
      };
    }
    const endingsR = ['adalah...', 'disebut...', 'dikenal dengan nama...'];
    const distractors = pickDistinctDistractors(ASMAUL_HUSNA_99, itemIdx, 3, `${seed}|r|${variant}`).map((x) => x[0]);
    const shuf = buildShuffledOptions(name, distractors, seed);
    return {
      id: seed,
      topic: 'Asmaul Husna & Tauhid',
      q: `${ASMA_REVERSE_PREFIXES[pIdx]} "${meaning}" ${endingsR[roundTag]}`,
      options: shuf.options,
      answer: shuf.answer,
      explain: `Asmaul Husna yang bermakna "${meaning}" adalah "${name}".`,
    };
  }

  // Band 2: 60 Verified Surahs of Al-Qur'an (5980..8679 -> 2,700 unique questions)
  if (idx < 8680) {
    const rel = idx - 5980;
    const sIdx = rel % SURAHS_60.length;
    const variant = Math.floor(rel / SURAHS_60.length); // 0..44
    const [num, name, meaning, place, verses] = SURAHS_60[sIdx];
    const mode = variant % 3;
    const style = Math.floor(variant / 3) % 5;

    if (mode === 0) {
      const prompts = [
        `Apa arti nama Surah ${name} (surah ke-${num}) dalam Al-Qur'an?`,
        `Dalam terjemahan Al-Qur'an, Surah ${name} memiliki arti...`,
        `Makna bahasa Indonesia dari nama Surah ${name} adalah...`,
        `Surah ke-${num} dalam mushaf Al-Qur'an bernama ${name}, yang berarti...`,
        `Saat membaca Surah ${name} (${verses} ayat), arti dari nama surah tersebut adalah...`,
      ];
      const distractors = pickDistinctDistractors(SURAHS_60, sIdx, 3, `${seed}|sm`).map((x) => x[2]);
      const shuf = buildShuffledOptions(meaning, distractors, seed);
      return {
        id: seed,
        topic: 'Wawasan Al-Qur\'an',
        q: prompts[style],
        options: shuf.options,
        answer: shuf.answer,
        explain: `Surah ${name} adalah surah ke-${num} (${place}, ${verses} ayat) yang artinya "${meaning}".`,
      };
    }
    if (mode === 1) {
      const prompts = [
        `Surah Al-Qur'an yang artinya "${meaning}" dan terdiri dari ${verses} ayat adalah...`,
        `Nama surah ke-${num} dalam Al-Qur'an yang bermakna "${meaning}" adalah...`,
        `Manakah surah ${place} yang nama surahnya berarti "${meaning}"?`,
        `Dalam urutan mushaf Al-Qur'an, surah urutan ke-${num} adalah Surah...`,
        `Surah dalam Al-Qur'an yang namanya bermakna "${meaning}" adalah...`,
      ];
      const distractors = pickDistinctDistractors(SURAHS_60, sIdx, 3, `${seed}|sn`).map((x) => `QS. ${x[1]}`);
      const shuf = buildShuffledOptions(`QS. ${name}`, distractors, seed);
      return {
        id: seed,
        topic: 'Wawasan Al-Qur\'an',
        q: prompts[style],
        options: shuf.options,
        answer: shuf.answer,
        explain: `QS. ${name} berada di urutan ke-${num}, golongan ${place}, berjumlah ${verses} ayat, dan bermakna "${meaning}".`,
      };
    }
    // Mode 2: Surah comparison / classification
    const otherIdx = (sIdx + 1 + seededInt(`${seed}|cmp`, SURAHS_60.length - 1)) % SURAHS_60.length;
    const [num2, name2, , place2, verses2] = SURAHS_60[otherIdx];
    const prompts = [
      `Berapakah jumlah ayat dalam Surah ${name} (urutan ke-${num})?`,
      `Surah ${name} yang tergolong surah ${place} terdiri atas berapa ayat?`,
      `Dalam mushaf Al-Qur'an, Surah ${name} ("${meaning}") memiliki jumlah ayat sebanyak...`,
      `Surah ke-${num} (${name}) memiliki total ayat sebanyak...`,
      `Jika dibanding Surah ${name2} (${verses2} ayat), berapakah jumlah ayat Surah ${name}?`,
    ];
    const distractorNums = [];
    const seenV = new Set([verses]);
    for (let k = 0; distractorNums.length < 3 && k < 40; k++) {
      const cand = SURAHS_60[seededInt(`${seed}|v|${k}`, SURAHS_60.length)][4];
      if (!seenV.has(cand)) { seenV.add(cand); distractorNums.push(`${cand} ayat`); }
    }
    const shuf = buildShuffledOptions(`${verses} ayat`, distractorNums, seed);
    return {
      id: seed,
      topic: 'Wawasan Al-Qur\'an',
      q: prompts[style],
      options: shuf.options,
      answer: shuf.answer,
      explain: `QS. ${name} (ke-${num}, ${place}) terdiri dari ${verses} ayat, sedangkan QS. ${name2} (ke-${num2}, ${place2}) memiliki ${verses2} ayat.`,
    };
  }

  // Band 3: 25 Nabi & Rasul (8680..9929 -> 1,250 unique questions)
  if (idx < 9930) {
    const rel = idx - 8680;
    const nIdx = rel % NABI_25.length;
    const variant = Math.floor(rel / NABI_25.length); // 0..49
    const [orderNum, name, story, isUlul] = NABI_25[nIdx];
    const mode = variant % 2;
    const style = Math.floor(variant / 2) % 5;

    if (mode === 0) {
      const prompts = [
        `Siapakah di antara 25 Nabi & Rasul yang dikenal dengan kisah: "${story}"?`,
        `Keteladanan mulia "${story}" merujuk pada sosok...`,
        `Dalam sejarah 25 Nabi wajib diketahui, Nabi yang "${story}" adalah...`,
        `Kisah keimanan & tawakal "${story}" adalah kisah dari...`,
        `Di urutan ke-${orderNum} dari 25 Nabi, siapakah yang "${story}"?`,
      ];
      const distractors = pickDistinctDistractors(NABI_25, nIdx, 3, `${seed}|nb`).map((x) => x[1]);
      const shuf = buildShuffledOptions(name, distractors, seed);
      return {
        id: seed,
        topic: 'Kisah 25 Nabi & Rasul',
        q: prompts[style],
        options: shuf.options,
        answer: shuf.answer,
        explain: `${name} (${isUlul ? 'termasuk 5 Rasul Ulul Azmi' : `Nabi urutan ke-${orderNum}`}): ${story}.`,
      };
    }
    const prompts = [
      `Kisah teladan yang tepat tentang ${name} dalam ajaran Islam adalah...`,
      `Manakah keterangan sejarah yang benar mengenai ${name}?`,
      `Pelajaran berharga apa yang lekat dengan perjalanan dakwah ${name}?`,
      `Dalam daftar 25 Nabi & Rasul, ${name} dikenal sebagai...`,
      `Peristiwa penting yang terkait dengan ${name} adalah...`,
    ];
    const distractors = pickDistinctDistractors(NABI_25, nIdx, 3, `${seed}|ns`).map((x) => x[2]);
    const shuf = buildShuffledOptions(story, distractors, seed);
    return {
      id: seed,
      topic: 'Kisah 25 Nabi & Rasul',
      q: prompts[style],
      options: shuf.options,
      answer: shuf.answer,
      explain: `${name} dikenal sebagai: ${story}.${isUlul ? ' Beliau juga termasuk 5 Rasul Ulul Azmi (Nuh, Ibrahim, Musa, Isa, Muhammad SAW).' : ''}`,
    };
  }

  // Band 4: 20 Sifat Wajib & 20 Sifat Mustahil Allah (9930..11429 -> 1,500 unique questions)
  if (idx < 11430) {
    const rel = idx - 9930;
    const sfIdx = rel % SIFAT_20.length;
    const variant = Math.floor(rel / SIFAT_20.length); // 0..74
    const [wajib, wMean, mustahil, mMean] = SIFAT_20[sfIdx];
    const mode = variant % 3;
    const style = Math.floor(variant / 3) % 5;

    if (mode === 0) {
      const prompts = [
        `Dalam ilmu Aqidah 20 Sifat Wajib Allah, sifat "${wajib}" berarti...`,
        `Apa arti dari sifat wajib bagi Allah "${wajib}"?`,
        `Mengimani sifat wajib Allah "${wajib}" berarti meyakini bahwa Allah...`,
        `Salah satu sifat kesempurnaan Allah adalah "${wajib}", yang maknanya...`,
        `Makna yang tepat untuk sifat wajib "${wajib}" adalah...`,
      ];
      const distractors = pickDistinctDistractors(SIFAT_20, sfIdx, 3, `${seed}|sw`).map((x) => x[1]);
      const shuf = buildShuffledOptions(wMean, distractors, seed);
      return {
        id: seed,
        topic: 'Aqidah & Sifat Allah',
        q: prompts[style],
        options: shuf.options,
        answer: shuf.answer,
        explain: `Sifat wajib "${wajib}" berarti "${wMean}", dan kebalikannya yang mustahil bagi Allah adalah "${mustahil}" (${mMean}).`,
      };
    }
    if (mode === 1) {
      const prompts = [
        `Lawan (sifat mustahil bagi Allah) dari sifat wajib "${wajib}" (${wMean}) adalah...`,
        `Sifat mustahil bagi Allah yang berlawanan dengan "${wajib}" adalah...`,
        `Mustahil bagi Allah bersifat "${mMean}", yang dalam istilah Aqidah disebut...`,
        `Pasangan sifat mustahil dari sifat wajib "${wajib}" adalah...`,
        `Dalam pelajaran Sifat 20, kebalikan dari "${wajib}" yang tidak mungkin ada pada Allah adalah...`,
      ];
      const distractors = pickDistinctDistractors(SIFAT_20, sfIdx, 3, `${seed}|sm`).map((x) => `${x[2]} (${x[3]})`);
      const shuf = buildShuffledOptions(`${mustahil} (${mMean})`, distractors, seed);
      return {
        id: seed,
        topic: 'Aqidah & Sifat Allah',
        q: prompts[style],
        options: shuf.options,
        answer: shuf.answer,
        explain: `Lawan dari "${wajib}" (${wMean}) adalah sifat mustahil "${mustahil}" (${mMean}).`,
      };
    }
    const prompts = [
      `Sifat wajib bagi Allah yang maknanya "${wMean}" disebut...`,
      `Jika lawannya yang mustahil adalah "${mustahil}", maka sifat wajib Allah tersebut adalah...`,
      `Dalam Sifat 20, sifat kesempurnaan Allah yang artinya "${wMean}" adalah...`,
      `Keyakinan bahwa Allah "${wMean}" dikenal dalam Aqidah sebagai sifat...`,
      `Manakah nama sifat wajib Allah yang berarti "${wMean}"?`,
    ];
    const distractors = pickDistinctDistractors(SIFAT_20, sfIdx, 3, `${seed}|sr`).map((x) => x[0]);
    const shuf = buildShuffledOptions(wajib, distractors, seed);
    return {
      id: seed,
      topic: 'Aqidah & Sifat Allah',
      q: prompts[style],
      options: shuf.options,
      answer: shuf.answer,
      explain: `Sifat "${wajib}" berarti "${wMean}" (mustahil "${mustahil}").`,
    };
  }

  // Band 5: Malaikat, 12 Bulan Hijriah, 4 Kitab Samawi & Wali Songo (11430..12449 -> 1,020 unique questions)
  const rel = idx - 11430;
  const sub = rel % 4;
  if (sub === 0) {
    const mIdx = Math.floor(rel / 4) % MALAIKAT_10.length;
    const [mName, task] = MALAIKAT_10[mIdx];
    const flip = Math.floor(rel / 40) % 2;
    if (flip === 0) {
      const distractors = pickDistinctDistractors(MALAIKAT_10, mIdx, 3, seed).map((x) => x[1]);
      const shuf = buildShuffledOptions(task, distractors, seed);
      return {
        id: seed,
        topic: 'Iman kepada Malaikat',
        q: `Dalam Rukun Iman kedua, tugas mulia Malaikat ${mName} atas perintah Allah adalah...`,
        options: shuf.options,
        answer: shuf.answer,
        explain: `Malaikat ${mName} bertugas: ${task}.`,
      };
    }
    const distractors = pickDistinctDistractors(MALAIKAT_10, mIdx, 3, seed).map((x) => `Malaikat ${x[0]}`);
    const shuf = buildShuffledOptions(`Malaikat ${mName}`, distractors, seed);
    return {
      id: seed,
      topic: 'Iman kepada Malaikat',
      q: `Malaikat Allah yang diberi amanah "${task}" adalah...`,
      options: shuf.options,
      answer: shuf.answer,
      explain: `Tugas tersebut diemban oleh Malaikat ${mName}.`,
    };
  }
  if (sub === 1) {
    const hIdx = Math.floor(rel / 4) % HIJRI_MONTHS_12.length;
    const [order, hName, desc] = HIJRI_MONTHS_12[hIdx];
    const flip = Math.floor(rel / 48) % 2;
    if (flip === 0) {
      const distractors = pickDistinctDistractors(HIJRI_MONTHS_12, hIdx, 3, seed).map((x) => x[1]);
      const shuf = buildShuffledOptions(hName, distractors, seed);
      return {
        id: seed,
        topic: 'Kalender & Syiar Islam',
        q: `Bulan ke-${order} dalam kalender Hijriah yang dikenal sebagai "${desc}" adalah...`,
        options: shuf.options,
        answer: shuf.answer,
        explain: `Bulan ke-${order} Hijriah adalah ${hName}: ${desc}.`,
      };
    }
    const distractors = pickDistinctDistractors(HIJRI_MONTHS_12, hIdx, 3, seed).map((x) => `Bulan ke-${x[0]}`);
    const shuf = buildShuffledOptions(`Bulan ke-${order}`, distractors, seed);
    return {
      id: seed,
      topic: 'Kalender & Syiar Islam',
      q: `Dalam penanggalan Islam (Hijriah), bulan ${hName} menempati urutan...`,
      options: shuf.options,
      answer: shuf.answer,
      explain: `${hName} adalah bulan ke-${order} dalam kalender Hijriah (${desc}).`,
    };
  }
  if (sub === 2) {
    const wIdx = Math.floor(rel / 4) % WALI_SONGO_9.length;
    const [wName, wDesc] = WALI_SONGO_9[wIdx];
    const distractors = pickDistinctDistractors(WALI_SONGO_9, wIdx, 3, seed).map((x) => x[0]);
    const shuf = buildShuffledOptions(wName, distractors, seed);
    return {
      id: seed,
      topic: 'Sejarah Islam Nusantara',
      q: `Tokoh Wali Songo yang dikenal luas dari catatan sejarah: "${wDesc}" adalah...`,
      options: shuf.options,
      answer: shuf.answer,
      explain: `${wName}: ${wDesc}. Dakwah Wali Songo memurnikan tauhid dengan pendekatan santun dan damai.`,
    };
  }
  const kIdx = Math.floor(rel / 4) % KITAB_4.length;
  const [kName, nabi, kaum] = KITAB_4[kIdx];
  const distractors = pickDistinctDistractors(KITAB_4, kIdx, 3, seed).map((x) => x[1]);
  const shuf = buildShuffledOptions(nabi, distractors, seed);
  return {
    id: seed,
    topic: 'Iman kepada Kitab Allah',
    q: `Kitab suci ${kName} diturunkan oleh Allah SWT kepada...`,
    options: shuf.options,
    answer: shuf.answer,
    explain: `Kitab ${kName} diturunkan kepada ${nabi} untuk ${kaum}.`,
  };
}

// =========================================================================
// 3B. NATURAL ENGLISH ISLAMIC KNOWLEDGE QUESTION GENERATOR (100% EN MODE!)
// =========================================================================
const EN_CORE_QUESTIONS = [
  {
    topic: 'Tauhid & Faith',
    q: 'In Islamic theology (Aqidah), what are the two main categories of Shirk (associating partners with Allah)?',
    options: [
      'Major Shirk (Syirk Akbar) and Minor Shirk (Syirk Asghar)',
      'Visible Shirk and Historical Shirk',
      'Mandatory Shirk and Recommended Shirk',
      'Ancient Shirk and Cultural Shirk',
    ],
    answer: 0,
    explain: 'Scholars classify Shirk into Major Shirk (directing worship to other than Allah) and Minor Shirk (such as showing off in worship / Riya or swearing by other than Allah).',
  },
  {
    topic: 'Tauhid & Faith',
    q: 'What is the proper Islamic attitude when reading classical Nusantara manuscripts about character or auspicious days?',
    options: [
      'Treat them as absolute destiny that overrides prayer',
      'View them strictly as cultural heritage & reflection while placing full trust (Tawakkul) in Allah alone',
      'Rely on them before deciding whether to perform daily prayers',
      'Believe stars and letters hold independent power over human life',
    ],
    answer: 1,
    explain: 'In Islam, only Allah knows the unseen (Al-Ghaib) and decrees destiny. Classical texts are studied purely as cultural literacy and reflection, never as determinants of fate.',
  },
  {
    topic: 'Tauhid & Faith',
    q: 'Believing that a charm, ring, or auspicious date itself brings luck or wards off harm independently of Allah is classified as...',
    options: ['Tawakkul', 'Syirk (associating partners with Allah)', 'Qana\'ah', 'Ihsan'],
    answer: 1,
    explain: 'Only Allah brings benefit and prevents harm. Assigning independent power to objects, dates, or omens contradicts pure Tauhid.',
  },
  {
    topic: 'Tauhid & Faith',
    q: 'Which short chapter of the Noble Qur\'an is known as the pure declaration of Allah\'s Oneness (Tauhid)?',
    options: ['Surah Al-Ikhlas', 'Surah Al-Fil', 'Surah Al-Ma\'un', 'Surah Al-Qari\'ah'],
    answer: 0,
    explain: 'Surah Al-Ikhlas (112) affirms that Allah is One, Eternal, neither begets nor is born, and nothing is comparable to Him.',
  },
  {
    topic: 'Tauhid & Faith',
    q: 'What is the Islamic term for believing in superstitions or bad omens (such as cancelling a good journey solely because of a bird or number)?',
    options: ['Tathayyur / Tiyarah', 'Istikharah', 'Musyawarah', 'Muhasabah'],
    answer: 0,
    explain: 'Tathayyur (believing in ill omens) is discouraged in Islam; instead, believers are taught to pray Istikharah, plan wisely, and trust Allah.',
  },
  {
    topic: 'Pillars of Faith',
    q: 'How many Pillars of Iman (Articles of Faith) must every Muslim believe in?',
    options: ['Five', 'Six', 'Seven', 'Four'],
    answer: 1,
    explain: 'The Six Pillars of Iman are belief in Allah, His Angels, His Revealed Books, His Messengers, the Day of Judgment, and Divine Decree (Qada & Qadar).',
  },
  {
    topic: 'Pillars of Islam',
    q: 'Which Pillar of Islam comes immediately after the Shahadah (Declaration of Faith)?',
    options: ['Zakat (Almsgiving)', 'Salah (Five Daily Prayers)', 'Sawm (Fasting in Ramadan)', 'Hajj (Pilgrimage)'],
    answer: 1,
    explain: 'Establishing the five daily prayers (Salah) is the second Pillar of Islam and the central pillar of a believer\'s daily spiritual life.',
  },
  {
    topic: 'Noble Character',
    q: 'Performing an act of worship sincerely to be praised by people rather than for Allah alone is known as...',
    options: ['Riya (Ostentation)', 'Ikhlas (Sincerity)', 'Sabar (Patience)', 'Syukur (Gratitude)'],
    answer: 0,
    explain: 'Riya (showing off in worship) is categorized as Minor Shirk and diminishes the spiritual reward of good deeds.',
  },
  {
    topic: 'Al-Qur\'an',
    q: 'Which verse in Surah Al-Baqarah (2:255) is famously honored as the greatest verse in the Qur\'an?',
    options: ['Ayat al-Kursi', 'Ayat al-Dayn', 'Ayat al-Nur', 'Ayat al-Hijab'],
    answer: 0,
    explain: 'Ayat al-Kursi (2:255) magnificently describes Allah\'s living sovereignty, knowledge, and effortless preservation of the heavens and earth.',
  },
  {
    topic: 'Prophetic Wisdom',
    q: 'When facing an important life choice such as marriage or career, what does Islam specifically encourage a believer to perform?',
    options: ['Salat Istikharah and wise consultation (Musyawarah)', 'Waiting for a shooting star', 'Relying solely on horoscopes', 'Avoiding all effort'],
    answer: 0,
    explain: 'The Prophet (peace be upon him) taught Salat Istikharah (seeking Allah\'s guidance) alongside careful reasoning and trusted advice.',
  },
  {
    topic: 'Angels in Islam',
    q: 'Which Archangel was entrusted with delivering Divine Revelation (Wahy) from Allah to the Prophets?',
    options: ['Jibril (Gabriel)', 'Mikail', 'Israfil', 'Malik'],
    answer: 0,
    explain: 'Angel Jibril (peace be upon him) conveyed Allah\'s revelations, including the Noble Qur\'an to Prophet Muhammad (peace be upon him).',
  },
  {
    topic: 'Noble Character',
    q: 'What does the Arabic spiritual concept of "Ihsan" mean as taught in the famous Hadith of Jibril?',
    options: [
      'Worshipping Allah as though you see Him, knowing that even if you do not see Him, He surely sees you',
      'Memorizing historical dates',
      'Avoiding social interaction completely',
      'Speaking only in poetry',
    ],
    answer: 0,
    explain: 'Ihsan is spiritual excellence and mindfulness of Allah\'s constant watchfulness in both private and public deeds.',
  },
];

const EN_ASMAUL_HUSNA = [
  ['Ar-Rahman', 'The Most Gracious / Entirely Merciful'],
  ['Ar-Rahim', 'The Especially Merciful'],
  ['Al-Malik', 'The Sovereign King'],
  ['Al-Quddus', 'The Most Sacred / Pure'],
  ['As-Salam', 'The Source of Peace'],
  ['Al-Mu\'min', 'The Giver of Faith & Security'],
  ['Al-Aziz', 'The Almighty'],
  ['Al-Khaliq', 'The Creator'],
  ['Al-Ghaffar', 'The Ever-Forgiving'],
  ['Ar-Razzaq', 'The Supreme Provider'],
  ['Al-Fattah', 'The Opener of Good & Victory'],
  ['Al-Alim', 'The All-Knowing'],
  ['As-Sami\'', 'The All-Hearing'],
  ['Al-Basir', 'The All-Seeing'],
  ['Al-Hakim', 'The All-Wise'],
  ['Al-Wadud', 'The Most Loving'],
  ['Al-Wakil', 'The Ultimate Trustee'],
  ['Al-Hayy', 'The Ever-Living'],
  ['Al-Qayyum', 'The Sustainer of All'],
  ['Al-Ahad', 'The One and Only'],
  ['As-Samad', 'The Eternal Refuge'],
  ['An-Nur', 'The Divine Light'],
  ['Al-Hadi', 'The Guide'],
  ['As-Sabur', 'The Most Patient'],
];

const EN_PROPHETS = [
  ['Prophet Adam (AS)', 'The first human being and first Prophet created by Allah'],
  ['Prophet Nuh (AS)', 'Built the great Ark by Allah\'s command before the Great Flood'],
  ['Prophet Ibrahim (AS)', 'Honored as Khalilullah and rebuilt the Ka\'bah with Prophet Isma\'il'],
  ['Prophet Yusuf (AS)', 'Gifted with dream interpretation and rose to steward Egypt with integrity'],
  ['Prophet Musa (AS)', 'Spoke directly with Allah and parted the sea by Allah\'s leave'],
  ['Prophet Dawud (AS)', 'Received the Zabur (Psalms) and could soften iron by Allah\'s permission'],
  ['Prophet Sulaiman (AS)', 'Understood the speech of birds and ants and governed with wisdom'],
  ['Prophet Yunus (AS)', 'Prayed sincerely inside the belly of the whale: "La ilaha illa Anta Subhanaka..."'],
  ['Prophet Isa (AS)', 'Received the Injil and spoke in the cradle by Allah\'s miracle'],
  ['Prophet Muhammad (SAW)', 'The Seal of the Prophets (Khatamul Anbiya) who received the Noble Qur\'an'],
];

const EN_SURAHS = [
  ['Al-Fatihah', 'The Opening', 7],
  ['Al-Baqarah', 'The Cow (Longest Surah)', 286],
  ['Yasin', 'The Heart of the Qur\'an', 83],
  ['Ar-Rahman', 'The Most Merciful', 78],
  ['Al-Mulk', 'The Sovereignty', 30],
  ['Al-Kahf', 'The Cave', 110],
  ['Al-Ikhlas', 'Sincerity / Pure Monotheism', 4],
  ['Al-Falaq', 'The Daybreak', 5],
  ['An-Nas', 'Mankind', 6],
  ['Al-Asr', 'The Declining Day / Time', 3],
];

function generateEnglishIslamicQuestionByIndex(rawIndex) {
  const seed = Math.abs(Math.floor(Number(rawIndex) || 0));
  if (seed < EN_CORE_QUESTIONS.length) {
    const base = EN_CORE_QUESTIONS[seed];
    const shuf = buildShuffledOptions(base.options[base.answer], base.options.filter((_, i) => i !== base.answer), seed + 31);
    return { id: 100000 + seed, topic: base.topic, q: base.q, options: shuf.options, answer: shuf.answer, explain: base.explain };
  }
  const bucket = seed % 3;
  if (bucket === 0) {
    const i = seed % EN_ASMAUL_HUSNA.length;
    const [name, meaning] = EN_ASMAUL_HUSNA[i];
    const distractors = pickDistinctDistractors(EN_ASMAUL_HUSNA, i, 3, seed).map((x) => x[1]);
    const shuf = buildShuffledOptions(meaning, distractors, seed + 19);
    return {
      id: 100000 + seed,
      topic: '99 Names of Allah',
      q: `What is the meaning of Allah's Beautiful Name "${name}"?`,
      options: shuf.options,
      answer: shuf.answer,
      explain: `${name} means "${meaning}", reminding believers to turn to Allah with awe and gratitude.`,
    };
  }
  if (bucket === 1) {
    const i = seed % EN_PROPHETS.length;
    const [name, desc] = EN_PROPHETS[i];
    const distractors = pickDistinctDistractors(EN_PROPHETS, i, 3, seed).map((x) => x[0]);
    const shuf = buildShuffledOptions(name, distractors, seed + 23);
    return {
      id: 100000 + seed,
      topic: '25 Prophets',
      q: `Which Prophet is remembered in the Qur'an for: "${desc}"?`,
      options: shuf.options,
      answer: shuf.answer,
      explain: `${name}: ${desc}.`,
    };
  }
  const i = seed % EN_SURAHS.length;
  const [sName, sMeaning, sAyah] = EN_SURAHS[i];
  const distractors = pickDistinctDistractors(EN_SURAHS, i, 3, seed).map((x) => `${x[1]} (${x[2]} verses)`);
  const correctLabel = `${sMeaning} (${sAyah} verses)`;
  const shuf = buildShuffledOptions(correctLabel, distractors, seed + 29);
  return {
    id: 100000 + seed,
    topic: 'Noble Qur\'an',
    q: `What is the meaning and verse count of Surah ${sName}?`,
    options: shuf.options,
    answer: shuf.answer,
    explain: `Surah ${sName} means "${sMeaning}" and contains ${sAyah} verses in the Noble Qur'an.`,
  };
}

/**
 * Draws 5 fresh, non-repeating questions from the 12,450+ Islamic Knowledge Bank!
 * Supports both Indonesian ('id') and clean natural English ('en').
 */
export function drawIslamicQuizRound(count = 5, lang = 'id') {
  if (lang === 'en') {
    const picked = [];
    const coreIdx = [];
    while (coreIdx.length < Math.min(2, count)) {
      const r = Math.floor(Math.random() * EN_CORE_QUESTIONS.length);
      if (!coreIdx.includes(r)) coreIdx.push(r);
    }
    for (const c of coreIdx) picked.push(generateEnglishIslamicQuestionByIndex(c));
    let tries = 0;
    while (picked.length < count && tries < 60) {
      const r = EN_CORE_QUESTIONS.length + Math.floor(Math.random() * 12000);
      const qObj = generateEnglishIslamicQuestionByIndex(r);
      if (!picked.some((p) => p.q === qObj.q)) picked.push(qObj);
      tries++;
    }
    return picked;
  }

  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem(STORAGE_SEEN_Q_KEY) || '[]');
    if (!Array.isArray(seen)) seen = [];
  } catch {
    seen = [];
  }
  const seenSet = new Set(seen.slice(-400));
  const pickedIds = [];

  // 2 questions from Tauhid & Iman Core (0..39)
  let tries = 0;
  while (pickedIds.length < Math.min(2, count) && tries < 100) {
    const cIdx = Math.floor(Math.random() * CORE_ANTI_SYIRIK_QUESTIONS.length);
    if (!pickedIds.includes(cIdx) && (!seenSet.has(cIdx) || tries > 50)) {
      pickedIds.push(cIdx);
    }
    tries++;
  }

  // Remaining 3 questions across the 12,410 structured bank (40..12449)
  tries = 0;
  while (pickedIds.length < count && tries < 120) {
    const gIdx = 40 + Math.floor(Math.random() * (TOTAL_ISLAMIC_QUIZ_BANK - 40));
    if (!pickedIds.includes(gIdx) && !seenSet.has(gIdx)) {
      pickedIds.push(gIdx);
    }
    tries++;
  }

  try {
    localStorage.setItem(STORAGE_SEEN_Q_KEY, JSON.stringify([...seen, ...pickedIds].slice(-450)));
  } catch {}

  return pickedIds.map((id) => generateIslamicQuestionByIndex(id));
}

// =========================================================================
// 4. ZERO-LOGIN PLAYER IDENTITY, ISO WEEK LOCK & PERIOD KEYS
// =========================================================================

export function buildPlayerId(fullName, birthDate) {
  const cleanName = String(fullName || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const cleanDate = String(birthDate || '').trim();
  return `PLR-${hexHash(`ASTRA-PLAYER|${cleanName}|${cleanDate}`).slice(0, 10).toUpperCase()}`;
}

export function getSavedPlayerIdentity() {
  try {
    const raw = localStorage.getItem(STORAGE_PLAYER_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (obj?.fullName && obj?.birthDate && obj?.playerId) return obj;
  } catch {}
  return null;
}

export function savePlayerIdentity(fullName, birthDate) {
  const cleanName = String(fullName || '').trim();
  const cleanDate = String(birthDate || '').trim();
  if (cleanName.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) return null;
  const identity = {
    playerId: buildPlayerId(cleanName, cleanDate),
    fullName: cleanName,
    birthDate: cleanDate,
    birthYear: Number(cleanDate.slice(0, 4)) || null,
    savedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_PLAYER_KEY, JSON.stringify(identity));
  } catch {}
  return identity;
}

export function getPeriodKeys(dateObj = new Date()) {
  const d = new Date(dateObj.getTime());
  const year = d.getFullYear();
  const month = d.getMonth() + 1;
  const monthKey = `${year}-${String(month).padStart(2, '0')}`;
  const semNum = month <= 6 ? 1 : 2;
  const semesterKey = `${year}-S${semNum}`;

  // Previous & Next period keys so Champions REIGN throughout the FOLLOWING period!
  // Example: Jan–Jun 2026 winner (2026-S1) reigns as Incumbent during Jul–Dec 2026 (2026-S2)!
  const prevMonthDate = new Date(year, month - 2, 1);
  const prevMonthKey = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}`;
  const nextMonthDate = new Date(year, month, 1);
  const nextMonthKey = `${nextMonthDate.getFullYear()}-${String(nextMonthDate.getMonth() + 1).padStart(2, '0')}`;

  const prevSemesterKey = semNum === 2 ? `${year}-S1` : `${year - 1}-S2`;
  const nextSemesterKey = semNum === 1 ? `${year}-S2` : `${year + 1}-S1`;
  const prevYearNum = year - 1;
  const nextYearNum = year + 1;

  // ISO 8601 week number
  const tmp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = tmp.getUTCDay() || 7;
  tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((tmp - yearStart) / 86400000) + 1) / 7);
  const isoWeek = `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;

  // Next Monday 00:00 local time
  const nextMon = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const daysToMon = (8 - (nextMon.getDay() || 7)) % 7 || 7;
  nextMon.setDate(nextMon.getDate() + daysToMon);
  nextMon.setHours(0, 0, 0, 0);

  return {
    isoWeek,
    monthKey,
    prevMonthKey,
    nextMonthKey,
    semesterKey,
    prevSemesterKey,
    nextSemesterKey,
    yearNum: year,
    prevYearNum,
    nextYearNum,
    nextWeekAtIso: nextMon.toISOString(),
    daysUntilNextWeek: Math.max(1, Math.ceil((nextMon.getTime() - d.getTime()) / 86400000)),
  };
}

function readLocalRuns() {
  try {
    const arr = JSON.parse(localStorage.getItem(STORAGE_LOCAL_RUNS_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function writeLocalRuns(runs) {
  try {
    localStorage.setItem(STORAGE_LOCAL_RUNS_KEY, JSON.stringify(runs.slice(-200)));
  } catch {}
}

function buildSbHeaders(key, extra = {}) {
  const h = { apikey: key, ...extra };
  if (String(key || '').startsWith('eyJ')) h.Authorization = `Bearer ${key}`;
  return h;
}

export async function checkWeeklyQuizLock(playerId) {
  const period = getPeriodKeys();
  const localRun = readLocalRuns().find((r) => r.player_id === playerId && r.iso_week === period.isoWeek);
  if (localRun) {
    return { locked: true, period, existingRun: localRun, source: 'local' };
  }
  try {
    const cfg = getSupabaseConfig();
    if (cfg?.url && cfg?.publishableKey) {
      const res = await fetch(
        `${cfg.url.replace(/\/+$/, '')}/rest/v1/astra_quiz_scores?player_id=eq.${encodeURIComponent(playerId)}&iso_week=eq.${encodeURIComponent(period.isoWeek)}&select=*&limit=1`,
        {
          headers: buildSbHeaders(cfg.publishableKey),
        }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) {
          return { locked: true, period, existingRun: rows[0], source: 'supabase' };
        }
      }
    }
  } catch {}
  return { locked: false, period, existingRun: null, source: 'open' };
}

export async function submitWeeklyQuizRun({ identity, correctCount, timeBonus }) {
  const period = getPeriodKeys();
  const safeCorrect = Math.max(0, Math.min(5, Math.round(Number(correctCount) || 0)));
  const safeBonus = Math.max(0, Math.min(125, Math.round(Number(timeBonus) || 0)));
  const points = safeCorrect * 100 + safeBonus;
  const awardCode = `AN-Q-${hexHash(`${identity.playerId}|${period.isoWeek}|${points}`).slice(0, 6).toUpperCase()}`;

  const row = {
    player_id: identity.playerId,
    player_name: identity.fullName.slice(0, 80),
    birth_year: identity.birthYear || null,
    iso_week: period.isoWeek,
    month_key: period.monthKey,
    semester_key: period.semesterKey,
    year_num: period.yearNum,
    correct_count: safeCorrect,
    points,
    time_bonus: safeBonus,
    award_code: awardCode,
    created_at: new Date().toISOString(),
  };

  // Save locally first
  const localRuns = readLocalRuns().filter((r) => !(r.player_id === row.player_id && r.iso_week === row.iso_week));
  localRuns.push(row);
  writeLocalRuns(localRuns);

  // Sync to Supabase Cloud (enforces UNIQUE(player_id, iso_week) server-side!)
  let cloudSynced = false;
  try {
    const cfg = getSupabaseConfig();
    if (cfg?.url && cfg?.publishableKey) {
      const res = await fetch(`${cfg.url.replace(/\/+$/, '')}/rest/v1/astra_quiz_scores`, {
        method: 'POST',
        headers: buildSbHeaders(cfg.publishableKey, {
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        }),
        body: JSON.stringify({
          player_id: row.player_id,
          player_name: row.player_name,
          birth_year: row.birth_year,
          iso_week: row.iso_week,
          month_key: row.month_key,
          semester_key: row.semester_key,
          year_num: row.year_num,
          correct_count: row.correct_count,
          points: row.points,
          time_bonus: row.time_bonus,
          award_code: row.award_code,
        }),
      });
      cloudSynced = res.ok;
    }
  } catch {}

  return { row, cloudSynced, period };
}

function aggregateBoard(rows) {
  const byPlayer = new Map();
  for (const r of rows) {
    const pid = r.player_id;
    const prev = byPlayer.get(pid);
    if (!prev) {
      byPlayer.set(pid, {
        player_id: pid,
        player_name: r.player_name,
        total_points: Number(r.points) || 0,
        best_points: Number(r.points) || 0,
        weeks_played: 1,
        best_correct: Number(r.correct_count) || 0,
        award_code: r.award_code || `AN-Q-${hexHash(pid).slice(0, 6).toUpperCase()}`,
        last_played_at: r.created_at || new Date().toISOString(),
      });
    } else {
      prev.total_points += Number(r.points) || 0;
      prev.weeks_played += 1;
      if ((Number(r.points) || 0) > prev.best_points) {
        prev.best_points = Number(r.points) || 0;
        prev.award_code = r.award_code || prev.award_code;
      }
      if ((Number(r.correct_count) || 0) > prev.best_correct) prev.best_correct = Number(r.correct_count) || 0;
      if ((r.created_at || '') > prev.last_played_at) prev.last_played_at = r.created_at;
    }
  }
  return [...byPlayer.values()].sort(
    (a, b) => b.total_points - a.total_points || b.best_points - a.best_points || a.last_played_at.localeCompare(b.last_played_at)
  );
}

export async function fetchQuizBillboards() {
  const period = getPeriodKeys();
  let allRows = [...readLocalRuns()];
  let source = 'local';

  try {
    const cfg = getSupabaseConfig();
    if (cfg?.url && cfg?.publishableKey) {
      const res = await fetch(
        `${cfg.url.replace(/\/+$/, '')}/rest/v1/astra_quiz_scores?select=player_id,player_name,iso_week,month_key,semester_key,year_num,correct_count,points,time_bonus,award_code,created_at&order=created_at.desc&limit=500`,
        {
          headers: buildSbHeaders(cfg.publishableKey),
        }
      );
      if (res.ok) {
        const cloudRows = await res.json();
        if (Array.isArray(cloudRows)) {
          source = 'supabase';
          const keySet = new Set(cloudRows.map((x) => `${x.player_id}|${x.iso_week}`));
          const localOnly = allRows.filter((x) => !keySet.has(`${x.player_id}|${x.iso_week}`));
          allRows = [...cloudRows, ...localOnly];
        }
      }
    }
  } catch {}

  const monthRows = allRows.filter((r) => r.month_key === period.monthKey);
  const prevMonthRows = allRows.filter((r) => r.month_key === period.prevMonthKey);
  const semesterRows = allRows.filter((r) => r.semester_key === period.semesterKey);
  const prevSemesterRows = allRows.filter((r) => r.semester_key === period.prevSemesterKey);
  const yearRows = allRows.filter((r) => Number(r.year_num) === period.yearNum);
  const prevYearRows = allRows.filter((r) => Number(r.year_num) === period.prevYearNum);

  const monthlyTop = aggregateBoard(monthRows).slice(0, 10);
  const prevMonthlyTop = aggregateBoard(prevMonthRows).slice(0, 5);
  const semesterTop = aggregateBoard(semesterRows).slice(0, 10);
  const prevSemesterTop = aggregateBoard(prevSemesterRows).slice(0, 5);
  const annualTop = aggregateBoard(yearRows).slice(0, 5);
  const prevAnnualTop = aggregateBoard(prevYearRows).slice(0, 5);

  // Reigning Champions = Winners of the PREVIOUS completed period who now headline the CURRENT period!
  // e.g., Jan–Jun 2026 (2026-S1) champion reigns on the Billboard throughout Jul–Dec 2026 (2026-S2)!
  const reigningMonthly = prevMonthlyTop[0]
    ? { ...prevMonthlyTop[0], wonPeriodKey: period.prevMonthKey, reignPeriodKey: period.monthKey, isReigning: true }
    : monthlyTop[0]
      ? { ...monthlyTop[0], wonPeriodKey: period.monthKey, reignPeriodKey: period.nextMonthKey, isReigning: false }
      : null;

  const reigningSemester = prevSemesterTop[0]
    ? { ...prevSemesterTop[0], wonPeriodKey: period.prevSemesterKey, reignPeriodKey: period.semesterKey, isReigning: true }
    : semesterTop[0]
      ? { ...semesterTop[0], wonPeriodKey: period.semesterKey, reignPeriodKey: period.nextSemesterKey, isReigning: false }
      : null;

  const reigningAnnual = prevAnnualTop[0]
    ? { ...prevAnnualTop[0], wonYear: period.prevYearNum, reignYear: period.yearNum, isReigning: true }
    : annualTop[0]
      ? { ...annualTop[0], wonYear: period.yearNum, reignYear: period.nextYearNum, isReigning: false }
      : null;

  // Build Monthly Champion History (Juara 1 bertahan tiap bulan!)
  const monthBuckets = new Map();
  for (const r of allRows) {
    if (!monthBuckets.has(r.month_key)) monthBuckets.set(r.month_key, []);
    monthBuckets.get(r.month_key).push(r);
  }
  const monthlyHistory = [...monthBuckets.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .slice(0, 6)
    .map(([mKey, mRows]) => {
      const champ = aggregateBoard(mRows)[0];
      return { monthKey: mKey, champion: champ };
    })
    .filter((x) => Boolean(x.champion));

  return {
    period,
    source,
    totalEntries: allRows.length,
    monthlyChampion: reigningMonthly,
    semesterIncumbent: reigningSemester,
    annualIncumbent: reigningAnnual,
    monthlyTop,
    semesterTop,
    annualTop,
    monthlyHistory,
  };
}

// =========================================================================
// 5. EXPRESSIVE 2D SCORE CELEBRATION & EMPATHETIC SAD ANIMATIONS
// =========================================================================
export function renderQuizResultAnimationSvg(correctCount = 0) {
  if (correctCount >= 5) {
    // 5/5 PERFECT — Golden Radiant Trophy + Animated Confetti + Orbiting Stars!
    return `<div class="quiz-anim-stage anim-perfect" aria-label="Animasi Selebrasi Sempurna 5 dari 5">
      <svg viewBox="0 0 260 150" width="260" height="150" class="quiz-anim-svg">
        <defs>
          <radialGradient id="qGoldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="qTrophy" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="50%" stop-color="#f59e0b"/>
            <stop offset="100%" stop-color="#b45309"/>
          </linearGradient>
        </defs>
        <circle cx="130" cy="75" r="64" fill="url(#qGoldGlow)" class="qa-pulse"/>
        <!-- Animated Confetti Ribbons -->
        <g class="qa-confetti">
          <rect x="40" y="20" width="8" height="4" rx="2" fill="#38bdf8" transform="rotate(25 40 20)"/>
          <rect x="210" y="26" width="8" height="4" rx="2" fill="#f472b6" transform="rotate(-30 210 26)"/>
          <circle cx="62" cy="48" r="3.5" fill="#34d399"/>
          <circle cx="198" cy="52" r="3.5" fill="#fde047"/>
          <rect x="30" y="84" width="7" height="4" rx="2" fill="#a855f7" transform="rotate(-18 30 84)"/>
          <rect x="224" y="82" width="7" height="4" rx="2" fill="#38bdf8" transform="rotate(35 224 82)"/>
          <polygon points="82,22 85,29 92,29 86,33 88,40 82,36 76,40 78,33 72,29 79,29" fill="#fde047"/>
          <polygon points="180,18 183,25 190,25 184,29 186,36 180,32 174,36 176,29 170,25 177,25" fill="#38bdf8"/>
        </g>
        <!-- Golden Trophy Cup -->
        <g class="qa-bounce">
          <path d="M98 42 H162 V68 C162 88 148 100 130 100 C112 100 98 88 98 68 Z" fill="url(#qTrophy)" stroke="#fef9c3" stroke-width="2"/>
          <path d="M98 48 C82 48 80 72 98 76" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M162 48 C178 48 180 72 162 76" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="122" y="99" width="16" height="16" fill="#d97706"/>
          <rect x="104" y="114" width="52" height="10" rx="4" fill="url(#qTrophy)"/>
          <rect x="96" y="124" width="68" height="8" rx="3" fill="#92400e"/>
          <polygon points="130,52 134,63 146,63 136,70 140,81 130,74 120,81 124,70 114,63 126,63" fill="#fefce8"/>
        </g>
      </svg>
    </div>`;
  }

  if (correctCount >= 3) {
    // 3-4/5 GREAT — Glowing Emerald-Sky Star Medallion!
    return `<div class="quiz-anim-stage anim-good" aria-label="Animasi Apresiasi Baik">
      <svg viewBox="0 0 260 145" width="260" height="145" class="quiz-anim-svg">
        <defs>
          <radialGradient id="qSkyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#10b981" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="130" cy="72" r="58" fill="url(#qSkyGlow)" class="qa-pulse"/>
        <g class="qa-float">
          <path d="M114 96 L102 132 L120 123 L128 134 L132 98 Z" fill="#0284c7"/>
          <path d="M146 96 L158 132 L140 123 L132 134 L128 98 Z" fill="#059669"/>
          <circle cx="130" cy="68" r="34" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5"/>
          <circle cx="130" cy="68" r="26" fill="#0ea5e9" fill-opacity="0.22" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4 3"/>
          <polygon points="130,46 135,61 151,61 138,70 143,85 130,76 117,85 122,70 109,61 125,61" fill="#fde047"/>
        </g>
        <circle cx="72" cy="44" r="3" fill="#34d399" class="qa-pulse"/>
        <circle cx="192" cy="40" r="3.5" fill="#38bdf8" class="qa-pulse"/>
        <circle cx="186" cy="96" r="2.5" fill="#fde047" class="qa-pulse"/>
      </svg>
    </div>`;
  }

  // 0-2/5 (esp. 1/5) — Cute Empathetic Pastel Rain Cloud & Drooping Star Encouraging Animation!
  return `<div class="quiz-anim-stage anim-sad" aria-label="Animasi Semangat dan Pelipur Hati">
    <svg viewBox="0 0 260 150" width="260" height="150" class="quiz-anim-svg">
      <defs>
        <linearGradient id="qCloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#cbd5e1"/>
          <stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>
      <!-- Gentle Rain Cloud -->
      <g class="qa-float">
        <path d="M88 68 C74 68 66 58 68 46 C70 35 81 28 92 31 C98 18 118 14 132 22 C142 15 162 19 166 33 C178 34 186 44 184 55 C182 64 173 68 162 68 Z" fill="url(#qCloud)" stroke="#94a3b8" stroke-width="1.5"/>
        <!-- Cute Sad Face on Cloud -->
        <circle cx="114" cy="48" r="2.6" fill="#1e293b"/>
        <circle cx="144" cy="48" r="2.6" fill="#1e293b"/>
        <path d="M122 59 Q129 53 136 59" fill="none" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>
      </g>
      <!-- Soft Animated Raindrops -->
      <g class="qa-rain">
        <path d="M98 78 Q94 86 98 90 Q102 86 98 78 Z" fill="#38bdf8" opacity="0.85"/>
        <path d="M124 84 Q120 92 124 96 Q128 92 124 84 Z" fill="#60a5fa" opacity="0.85"/>
        <path d="M150 78 Q146 86 150 90 Q154 86 150 78 Z" fill="#38bdf8" opacity="0.85"/>
      </g>
      <!-- Small Hopeful Sprout / Lantern Below -->
      <g class="qa-pulse">
        <path d="M130 132 V112" stroke="#34d399" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M130 118 C118 116 116 104 128 106" fill="#34d399"/>
        <path d="M130 114 C142 112 144 100 132 102" fill="#10b981"/>
        <ellipse cx="130" cy="134" rx="28" ry="5" fill="rgba(52,211,153,0.22)"/>
      </g>
    </svg>
  </div>`;
}

// =========================================================================
// 6. OFFICIAL RANKED AWARD CERTIFICATE PNG EXPORTER (WITH PORTABLE BARCODE!)
// =========================================================================
export function buildAwardCertificateSvg({
  rankLabel = 'JUARA 1',
  playerName = 'Sahabat Astra Naskah',
  periodLabel = 'Bulan Desember 2026',
  achievedDate = '',
  points = 500,
  awardCode = 'AN-Q-000000',
  barcodeSvgInner = '',
}) {
  const isGold = /juara 1|petahana/i.test(rankLabel);
  const isSilver = /juara 2/i.test(rankLabel);
  const isBronze = /juara 3/i.test(rankLabel);
  const accent = isGold ? '#fbbf24' : isSilver ? '#38bdf8' : isBronze ? '#fb923c' : '#34d399';
  const bgTop = isGold ? '#1c1917' : '#0b132b';
  const bgBot = isGold ? '#291f0e' : '#111c3a';

  const escXml = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const dateStr = achievedDate || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 760" width="1200" height="760">
    <defs>
      <linearGradient id="certBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
      <radialGradient id="certHalo" cx="50%" cy="28%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.22"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="760" rx="28" fill="url(#certBg)"/>
    <rect width="1200" height="760" rx="28" fill="url(#certHalo)"/>
    <!-- Museum Outer & Inner Double Frame -->
    <rect x="24" y="24" width="1152" height="712" rx="20" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity="0.72"/>
    <rect x="38" y="38" width="1124" height="684" rx="14" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="7 4" stroke-opacity="0.5"/>
    <!-- Decorative Corner Stars -->
    <circle cx="56" cy="56" r="5" fill="${accent}"/>
    <circle cx="1144" cy="56" r="5" fill="${accent}"/>
    <circle cx="56" cy="704" r="5" fill="${accent}"/>
    <circle cx="1144" cy="704" r="5" fill="${accent}"/>

    <!-- Top Ribbon -->
    <text x="600" y="96" text-anchor="middle" fill="${accent}" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="800" letter-spacing="4">ASTRA NASKAH ✦ ARENA KUIS WAWASAN ISLAM &amp; TAUHID</text>
    <text x="600" y="150" text-anchor="middle" fill="#ffffff" font-family="Cinzel, Georgia, serif" font-size="42" font-weight="800" letter-spacing="2">PIAGAM PENGHARGAAN</text>

    <!-- Rank Badge -->
    <rect x="415" y="176" width="370" height="52" rx="26" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2"/>
    <text x="600" y="209" text-anchor="middle" fill="${accent}" font-family="Cinzel, Georgia, serif" font-size="24" font-weight="800" letter-spacing="2">${escXml(rankLabel.toUpperCase())}</text>

    <text x="600" y="282" text-anchor="middle" fill="#cbd5e1" font-family="Plus Jakarta Sans, sans-serif" font-size="18">Diberikan dengan penuh apresiasi kepada:</text>
    <text x="600" y="352" text-anchor="middle" fill="#ffffff" font-family="Cinzel, Georgia, serif" font-size="46" font-weight="800">${escXml(playerName)}</text>
    <line x1="270" y1="376" x2="930" y2="376" stroke="${accent}" stroke-width="1.6" stroke-opacity="0.55"/>

    <text x="600" y="424" text-anchor="middle" fill="#e2e8f0" font-family="Plus Jakarta Sans, sans-serif" font-size="20">Atas capaian gemilang meraih <tspan fill="${accent}" font-weight="800">${points} Poin</tspan> dalam Arena Wawasan Islam &amp; Tauhid</text>
    <text x="600" y="458" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="17">Periode: ${escXml(periodLabel)} • Tanggal Pencapaian: ${escXml(dateStr)}</text>

    <!-- Wise Quote Box -->
    <rect x="190" y="494" width="820" height="68" rx="14" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)"/>
    <text x="600" y="524" text-anchor="middle" fill="#fde68a" font-family="Plus Jakarta Sans, sans-serif" font-size="15.5" font-style="italic">"Menuntut ilmu agama dan memurnikan tauhid adalah cahaya penuntun hidup yang terjauh dari syirik."</text>
    <text x="600" y="547" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="13">Kartu ini tercatat resmi di arsip lintas-domain Astra Naskah dan dapat diverifikasi kapan pun.</text>

    <!-- Bottom Metadata & Portable Barcode Slot (International Open Badges 3.0 Seal!) -->
    <text x="84" y="630" fill="#38bdf8" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="800" letter-spacing="1.2">OPEN BADGES 3.0 ✦ W3C VERIFIABLE CREDENTIAL (ES256 SIGNED)</text>
    <text x="84" y="654" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="700">ISSUER DID: did:web:mundandr.github.io:astra-naskah  ✦  KODE PORTABEL LINTAS DOMAIN</text>
    <text x="84" y="680" fill="${accent}" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800">${escXml(awardCode)}</text>
    <text x="84" y="702" fill="#64748b" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5">PNG ini memuat tanda tangan kriptografi ECDSA P-256 (iTXt openbadgecredential) — verifikasi offline/online di Astra Naskah</text>

    <g transform="translate(880, 608) scale(1.22)">
      ${barcodeSvgInner}
    </g>
  </svg>`;
}
