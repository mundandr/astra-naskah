// =========================================================================
// ISOLATED PLUGIN: LENTERA SANAD BILINGUAL QUR'AN & HADITH BRIDGE
// Connected to @LenteraSanad:
//  - ID Mode: Official Qur'an Kemenag RI (quran.kemenag.go.id) & Hadits.id (Shahih -> Hasan)
//  - EN Mode: Sahih International / Quran.com (quran.com) & Sunnah.com (Authentic Collections)
// Zero cross-imports from any Kitab calculation plugin!
// =========================================================================

export const LENTERA_SANAD_INFO = Object.freeze({
  channelName: 'Lentera Sanad',
  handle: '@LenteraSanad',
  channelUrl: 'https://www.youtube.com/@LenteraSanad',
  id: {
    quranSource: "Qur'an Kemenag RI (quran.kemenag.go.id)",
    hadithSource: 'Hadits.id (Shahih → Hasan)',
    modalSourceRibbon: 'AMALAN & DOA 4 KITAB ✦ ARAB, LATIN & TERJEMAHAN RESMI KEMENAG RI • TERHUBUNG LENTERA SANAD',
    bridgeKicker: '✦ TERHUBUNG PROYEK LENTERA SANAD (@LenteraSanad)',
    bridgeText: "Seluruh ayat Al-Qur'an, transliterasi Latin, dan terjemahan di atas mengikuti jalur verifikasi resmi <strong>Qur'an Kemenag RI</strong> &amp; standar sanad <strong>Lentera Sanad</strong> (Shahih → Hasan) — ikut tercetak utuh pada <strong>Cetak PDF</strong> &amp; <strong>PNG Lengkap</strong>.",
    bridgeBtn: 'Buka Lentera Sanad ↗',
    latinLabel: 'Bacaan Latin:',
    trLabel: 'Terjemahan:',
    verifyBtn: 'Cek Sumber Resmi ↗',
  },
  en: {
    quranSource: 'Quran.com — Sahih International (quran.com)',
    hadithSource: 'Sunnah.com (Authentic Sahih → Hasan)',
    modalSourceRibbon: '4-CLASSIC PRAYERS & SUPPLICATIONS ✦ ARABIC, LATIN & ENGLISH (QURAN.COM / SUNNAH.COM) • LENTERA SANAD',
    bridgeKicker: '✦ CONNECTED TO LENTERA SANAD (@LenteraSanad)',
    bridgeText: 'All Qur\'anic verses, Latin transliterations, and English translations follow verified <strong>Quran.com (Sahih International)</strong> &amp; <strong>Sunnah.com</strong> authentic chains curated with <strong>Lentera Sanad</strong> — also printed in full on <strong>Print PDF</strong> &amp; <strong>Full PNG</strong>.',
    bridgeBtn: 'Open Lentera Sanad ↗',
    latinLabel: 'Transliteration:',
    trLabel: 'English Translation:',
    verifyBtn: 'Verify Official Source ↗',
  },
});

// Authentic English Qur'an (Sahih International / Quran.com) & Sunnah.com Hadith lookup keyed by source URL or verse marker
const EN_SCRIPTURE_MAP = Object.freeze({
  'surah/25?from=74': {
    labelEn: '1. Supplication for a Serene Family (QS. Al-Furqan 25:74)',
    guideEn: 'Recite in full 1× (or 3×) after daily prayers, asking for lasting harmony between spouses:',
    translationEn: 'Our Lord, grant us from among our spouses and offspring comfort to our eyes and make us a leader for the righteous.',
    sanadUrlEn: 'https://quran.com/25/74',
    sanadLabelEn: 'Quran.com — Sahih International (25:74) ✦ Lentera Sanad',
    noteEn: 'Harmonized with your Classical Book A Marriage & Name Compatibility reading.',
  },
  'surah/20?from=25': {
    labelEn: '1. Prophet Musa’s Supplication for Clarity & Ease (QS. Taha 20:25–28)',
    guideEn: 'Recite in full 1× each morning or before important negotiations, journeys, and decisions:',
    translationEn: 'My Lord, expand for me my breast with assurance, ease for me my task, and untie the knot from my tongue that they may understand my speech.',
    sanadUrlEn: 'https://quran.com/20/25-28',
    sanadLabelEn: 'Quran.com — Sahih International (20:25–28) ✦ Lentera Sanad',
    noteEn: 'Aligned with your Book A reading to invite clarity of mind, calm speech, and smooth undertakings.',
  },
  'surah/65?from=2': {
    labelEn: '1. Verse of Reliance & Unexpected Provision (QS. At-Talaq 65:2–3)',
    guideEn: 'Recite in full 1× (or 3×) after Fajr & Dhuha before setting out for honest work:',
    translationEn: 'And whoever fears Allah—He will make for him a way out and will provide for him from where he does not expect. And whoever relies upon Allah—then He is sufficient for him. Indeed, Allah will accomplish His purpose. Allah has already set for everything a decreed extent.',
    sanadUrlEn: 'https://quran.com/65/2-3',
    sanadLabelEn: 'Quran.com — Sahih International (65:2–3) ✦ Lentera Sanad',
    noteEn: 'Strengthens lawful effort and trust in God alongside your Book A House of Provision reading.',
  },
  'bukhari/3120': {
    labelEn: '1. Prophetic Supplication for a Child’s Protection (Sahih al-Bukhari 3371)',
    guideEn: 'Recite in full 1× morning and evening praying for the child’s safety and wellbeing:',
    translationEn: 'I seek protection for you both in the perfect words of Allah from every devil, every poisonous creature, and every envious harmful eye.',
    sanadUrlEn: 'https://sunnah.com/bukhari:3371',
    sanadLabelEn: 'Sahih al-Bukhari 3371 (Sunnah.com) ✦ Lentera Sanad',
    noteEn: 'The supplication of Prophet Ibrahim AS recited by Prophet Muhammad SAW for his grandchildren.',
  },
  'surah/2?from=255': {
    labelEn: '1. Ayat al-Kursi — Verse of the Throne (QS. Al-Baqarah 2:255)',
    guideEn: 'Recite in full 1× from start to finish morning, evening, and before sleep:',
    translationEn: 'Allah—there is no deity except Him, the Ever-Living, the Sustainer of all existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is presently before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.',
    sanadUrlEn: 'https://quran.com/2/255',
    sanadLabelEn: 'Quran.com — Sahih International (2:255) ✦ Lentera Sanad',
    noteEn: 'Cited in Classical Book A (Bintang Dua Belas) as a complete shield of monotheism and serenity.',
  },
  'surah/94?from=1': {
    labelEn: '1. Surah Ash-Sharh — Relief After Hardship (QS. Ash-Sharh 94:1–8)',
    guideEn: 'Recite the complete chapter 1× (or 3×) after daily prayers to ease anxiety and invite openness:',
    translationEn: 'Did We not expand for you your breast, and remove from you your burden which had weighed upon your back, and raise high for you your repute? For indeed, with hardship will be ease. Indeed, with hardship will be ease. So when you have finished your duties, then stand up for worship, and to your Lord direct your longing.',
    sanadUrlEn: 'https://quran.com/94/1-8',
    sanadLabelEn: 'Quran.com — Sahih International (94:1–8) ✦ Lentera Sanad',
    noteEn: 'Grounds patience and optimism that every period of challenge is paired with ease from Allah.',
  },
  'surah/17?from=82': {
    labelEn: '1. Verse of Healing & Mercy (QS. Al-Isra 17:82)',
    guideEn: 'Recite in full 1× morning and evening for inner healing, clarity, and protection:',
    translationEn: 'And We send down of the Qur’an that which is healing and mercy for the believers, but it does not increase the wrongdoers except in loss.',
    sanadUrlEn: 'https://quran.com/17/82',
    sanadLabelEn: 'Quran.com — Sahih International (17:82) ✦ Lentera Sanad',
    noteEn: 'Specifically referenced in Classical Book A (p. 102–103) for healing of heart and body.',
  },
  'surah/9?from=129': {
    labelEn: '1. Verse of Steadfast Reliance (QS. At-Tawbah 9:129)',
    guideEn: 'Recite in full 7× in the morning and 7× in the evening (Sunan Abi Dawud) for calm confidence:',
    translationEn: 'Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.',
    sanadUrlEn: 'https://quran.com/9/129',
    sanadLabelEn: 'Quran.com — Sahih International (9:129) ✦ Lentera Sanad',
    noteEn: 'Balances fiery energy with serenity, keeping reliance anchored solely in Allah.',
  },
  'surah/85?from=20': {
    labelEn: '1. Verses of the Preserved Tablet & Bismillah al-Kafi (QS. Al-Buruj 85:20–22)',
    guideEn: 'Recite in full 1× (or 3×) morning and evening as cited in Book A p. 103:',
    translationEn: 'While Allah encompasses them from behind. But this is an honored Qur’an inscribed in a Preserved Slate. In the name of Allah the Sufficient, in the name of Allah the Healer.',
    sanadUrlEn: 'https://quran.com/85/20-22',
    sanadLabelEn: 'Quran.com — Sahih International (85:20–22) ✦ Lentera Sanad',
    noteEn: 'Directly cited in Classical Book A (p. 103) for the Al-Aqrab station.',
  },
  'surah/113?from=1': {
    labelEn: '1. Chapters of Seeking Refuge (QS. Al-Falaq 113 & An-Nas 114)',
    guideEn: 'Recite both chapters in full 3× morning, 3× evening, and before sleep:',
    translationEn: 'Say: I seek refuge in the Lord of daybreak from the evil of that which He created, from the evil of darkness when it settles, from the evil of blowers in knots, and from the evil of an envier when he envies. Say: I seek refuge in the Lord, Sovereign, and God of mankind from the evil of the retreating whisperer who whispers into the breasts of mankind.',
    sanadUrlEn: 'https://quran.com/113',
    sanadLabelEn: 'Quran.com — Sahih International (113 & 114) ✦ Lentera Sanad',
    noteEn: 'Prophetic shield against envy, hidden harm, and restlessness.',
  },
  'surah/3?from=18': {
    labelEn: '1. Verse of Monotheistic Witness (QS. Ali Imran 3:18–19)',
    guideEn: 'Recite in full 1× after Fajr and Maghrib prayers as cited in Book A p. 104:',
    translationEn: 'Allah witnesses that there is no deity except Him, and so do the angels and those of knowledge—that He is maintaining creation in justice. There is no deity except Him, the Exalted in Might, the Wise.',
    sanadUrlEn: 'https://quran.com/3/18-19',
    sanadLabelEn: 'Quran.com — Sahih International (3:18–19) ✦ Lentera Sanad',
    noteEn: 'Directly referenced in Classical Book A (p. 104) for the Ad-Dali station.',
  },
  'dawud/1819': {
    labelEn: '2. Prophetic Marriage Blessing & Ya Latif (Sunan Abi Dawud 2130)',
    guideEn: 'Recite in full 1× followed by "Ya Latif" (O Most Gentle) 33× to nurture gentle harmony:',
    translationEn: 'May Allah bless you, shower His blessings upon you, and unite you both in goodness. O Most Gentle (33×).',
    sanadUrlEn: 'https://sunnah.com/abudawud:2130',
    sanadLabelEn: 'Sunan Abi Dawud 2130 (Sunnah.com) ✦ Lentera Sanad',
    noteEn: 'Paired with Classical Book B (Tajul Muluk) compatibility reading to keep affection gentle and resilient.',
  },
  'surah/17?from=80': {
    labelEn: '2. Supplication for Truthful Entry & Exit (QS. Al-Isra 17:80)',
    guideEn: 'Recite in full 1× before stepping out or launching a planned venture:',
    translationEn: 'My Lord, cause me to enter a sound entrance and to exit a sound exit and grant me from Yourself a supporting authority.',
    sanadUrlEn: 'https://quran.com/17/80',
    sanadLabelEn: 'Quran.com — Sahih International (17:80) ✦ Lentera Sanad',
    noteEn: 'Anchors your Book B lunar-day & directional plan in sincere reliance upon Allah.',
  },
  'tirmidzi/3486': {
    labelEn: '2. Supplication for Lawful Sufficiency (Jami` at-Tirmidhi 3563)',
    guideEn: 'Recite in full 1× each morning followed by "Ya Fattah Ya Razzaq" 33×:',
    translationEn: 'O Allah, suffice me with what You have made lawful against what You have forbidden, and enrich me by Your grace so I depend on none besides You. O Opener, O Provider (33×).',
    sanadUrlEn: 'https://sunnah.com/tirmidhi:3563',
    sanadLabelEn: 'Jami` at-Tirmidhi 3563 (Sunnah.com) ✦ Lentera Sanad',
    noteEn: 'Paired with Classical Book B (Tajul Muluk) to invite peaceful, ethical livelihood.',
  },
  'surah/27?from=19': {
    labelEn: '2. Supplication of Gratitude & Righteous Action (QS. An-Naml 27:19)',
    guideEn: 'Recite in full 1× after daily prayers to protect blessings through humility and gratitude:',
    translationEn: 'My Lord, enable me to be grateful for Your favor which You have bestowed upon me and upon my parents and to do righteousness of which You approve.',
    sanadUrlEn: 'https://quran.com/27/19',
    sanadLabelEn: 'Quran.com — Sahih International (27:19) ✦ Lentera Sanad',
    noteEn: 'Responds to a favorable Book B (Tajul Muluk) reading so blessings stay grounded in gratitude.',
  },
  'surah/21?from=87': {
    labelEn: '2. Supplication of Prophet Yunus — Relief & Trust (QS. Al-Anbiya 21:87)',
    guideEn: 'Recite in full 3× (or 11×) followed by "Hasbunallahu wa ni‘mal-wakil" 33×:',
    translationEn: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers. Sufficient for us is Allah, and He is the best Disposer of affairs.',
    sanadUrlEn: 'https://quran.com/21/87',
    sanadLabelEn: 'Quran.com — Sahih International (21:87) ✦ Lentera Sanad',
    noteEn: 'Responds to a cautious Book B (Tajul Muluk) note—not a doom verdict, but a gentle reminder to pray and reflect.',
  },
  'surah/3?from=38': {
    labelEn: '3. Supplication for Righteous & Wise Offspring (QS. Ali Imran 3:38 & Bukhari)',
    guideEn: 'Recite in full 1× after daily prayers praying for your child’s character and wisdom:',
    translationEn: 'My Lord, grant me from Yourself a good offspring. Indeed, You are the Hearer of supplication. O Allah, grant them deep understanding of faith and teach them sound wisdom.',
    sanadUrlEn: 'https://quran.com/3/38',
    sanadLabelEn: 'Quran.com (3:38) & Sahih al-Bukhari ✦ Lentera Sanad',
    noteEn: 'Harmonizes parents’ prayers with Classical Book C (Betaljemur) birth Weton & Wuku notes.',
  },
  'surah/3?from=8': {
    labelEn: '3. Supplication for Steadfast Hearts & Charity (QS. Ali Imran 3:8)',
    guideEn: 'Recite in full 1× after prayers and pair with sincere charity to those in need:',
    translationEn: 'Our Lord, let not our hearts deviate after You have guided us and grant us from Yourself mercy. Indeed, You are the Bestower.',
    sanadUrlEn: 'https://quran.com/3/8',
    sanadLabelEn: 'Quran.com — Sahih International (3:8) ✦ Lentera Sanad',
    noteEn: 'Addresses Classical Book C (Betaljemur) caution notes—expressing traditional alms through pure halal charity.',
  },
  'surah/2?from=201': {
    labelEn: '3. Comprehensive Prayer for Goodness & Charity (QS. Al-Baqarah 2:201)',
    guideEn: 'Recite in full 1× (or 3×) after daily prayers and pair with sincere morning charity:',
    translationEn: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
    sanadUrlEn: 'https://quran.com/2/201',
    sanadLabelEn: 'Quran.com — Sahih International (2:201) ✦ Lentera Sanad',
    noteEn: 'Aligns your Classical Book C (Betaljemur) Weton & Wuku strengths with sincere gratitude and generosity.',
  },
  'bukhari/5892': {
    labelEn: '4. Protection from Anxiety & Hesitation (Sahih al-Bukhari 6369)',
    guideEn: 'Recite in full 1× morning and evening followed by Istighfar 33× for calm clarity:',
    translationEn: 'O Allah, I seek refuge in You from worry and grief, and I seek refuge in You from inability and laziness. I seek forgiveness from Allah the Almighty (33×).',
    sanadUrlEn: 'https://sunnah.com/bukhari:6369',
    sanadLabelEn: 'Sahih al-Bukhari 6369 (Sunnah.com) ✦ Lentera Sanad',
    noteEn: 'Paired with a Classical Caution (Nahs) Manazil station in Book D (Al-Biruni p. 351): pause before rushed choices.',
  },
  'tirmidzi/3438': {
    labelEn: '4. Seeking the Best Choice from Allah (Jami` at-Tirmidhi 3516)',
    guideEn: 'Recite in full 1× before major decisions followed by Istighfar 33×:',
    translationEn: 'O Allah, choose for me what is best and select for me the most beneficial path. I seek forgiveness from Allah the Almighty (33×).',
    sanadUrlEn: 'https://sunnah.com/tirmidhi:3516',
    sanadLabelEn: 'Jami` at-Tirmidhi 3516 (Sunnah.com) ✦ Lentera Sanad',
    noteEn: 'Paired with a Balanced/Mixed (Mumtazij) Manazil station in Book D (Al-Biruni p. 351).',
  },
});

function translateKitabTagEn(tag) {
  return String(tag || '')
    .replace(/KITAB A/g, 'BOOK A')
    .replace(/KITAB B/g, 'BOOK B')
    .replace(/KITAB C/g, 'BOOK C')
    .replace(/KITAB D/g, 'BOOK D')
    .replace(/BAB NIKAH/g, 'MARRIAGE CHAPTER')
    .replace(/RUMAH 2 REZEKI/g, 'HOUSE OF PROVISION')
    .replace(/CALON BUAH HATI/g, 'BABY NAME')
    .replace(/AMALAN PENGUAT HATI \(TANPA NAMA IBU\)/g, 'HEART-STRENGTHENING PRACTICE (NO MOTHER NAME)')
    .replace(/MATRIKS JODOH & KASIH-BENCI/g, 'COMPATIBILITY MATRIX')
    .replace(/TANGGAL LUNAR & NAGA/g, 'LUNAR DAY & DIRECTION')
    .replace(/LAUH & HARTA/g, 'TABLET & PROVISION')
    .replace(/HARI AMAN/g, 'SAFE DAY')
    .replace(/TGL NAHAS \/ WASPADA/g, 'CAUTIOUS LUNAR DAY')
    .replace(/WASPADA/g, 'MINDFUL')
    .replace(/BAIK/g, 'FAVORABLE')
    .replace(/SEIMBANG/g, 'BALANCED');
}

export function localizeWiridItem(item, lang = 'id') {
  if (lang !== 'en' || !item) return item;
  const url = String(item.sanadUrl || '');
  let matched = null;
  for (const key of Object.keys(EN_SCRIPTURE_MAP)) {
    if (url.includes(key)) {
      matched = EN_SCRIPTURE_MAP[key];
      break;
    }
  }
  if (!matched) {
    // Handle Tahassantu Billah & HR Ahmad Blessing cleanly
    if (/تَحَصَّنْتُ/.test(item.arab || '')) {
      return {
        ...item,
        kitabTag: translateKitabTagEn(item.kitabTag),
        label: '1. Classical Shield Supplication — Tahassantu Billah (Book A p. 103)',
        guide: 'Recite in full 1× morning and evening with sincere trust in the Ever-Living God:',
        translation: 'I fortify myself with the Possessor of Might and Majesty, hold fast to the Lord of the Dominion of heavens and earth, and place my trust in the Ever-Living who never dies. O Allah, turn away all harm from us, for You have power over all things.',
        sanadLabel: 'Classical Ma\'tsur Supplication ✦ Lentera Sanad',
        note: 'Specifically cited in Classical Book A (p. 103) for the Al-Jady station.',
      };
    }
    if (/بَارِكْ لَنَا/.test(item.arab || '')) {
      return {
        ...item,
        kitabTag: translateKitabTagEn(item.kitabTag),
        label: '4. Supplication for Continued Blessing & Steadfastness (Musnad Ahmad)',
        guide: 'Recite in full 1× in the morning followed by Salawat 11×:',
        translation: 'O Allah, bless us in what You have provided for us and increase us from Your bounty. O Allah, send peace and blessings upon Prophet Muhammad (11×).',
        sanadLabel: 'Prophetic Sunnah Supplication ✦ Lentera Sanad',
        note: 'Aligned with a Favorable (Sa‘d) Manazil station in Book D (Al-Biruni p. 351).',
      };
    }
    return { ...item, kitabTag: translateKitabTagEn(item.kitabTag) };
  }

  // Handle combined Ayat al-Kursi + Al-Isra 17:82 for As-Sarathan cleanly
  const isCombinedKursiSyifa = /وَنُنَزِّلُ/.test(item.arab || '') && /الْحَيُّ الْقَيُّومُ/.test(item.arab || '');
  return {
    ...item,
    kitabTag: translateKitabTagEn(item.kitabTag),
    label: isCombinedKursiSyifa ? '1. Ayat al-Kursi & Verse of Healing (QS. 2:255 & 17:82)' : matched.labelEn,
    guide: matched.guideEn,
    translation: isCombinedKursiSyifa
      ? `${EN_SCRIPTURE_MAP['surah/2?from=255'].translationEn} ${EN_SCRIPTURE_MAP['surah/17?from=82'].translationEn}`
      : matched.translationEn,
    sanadUrl: matched.sanadUrlEn,
    sanadLabel: isCombinedKursiSyifa ? 'Quran.com — Sahih International (2:255 & 17:82) ✦ Lentera Sanad' : matched.sanadLabelEn,
    note: matched.noteEn,
  };
}

export function localizeWiridPlanMeta(plan, { lang = 'id', intent = 'profil', burjName = '', hasMom = false, wetonLabel = '' } = {}) {
  if (lang !== 'en') return plan;
  const titleByIntentEn = {
    jodoh: '4-Classic Prayers & Practices — Marital Harmony',
    'hari-baik': '4-Classic Prayers & Practices — Starting Noble Plans',
    rezeki: '4-Classic Prayers & Practices — Lawful Provision & Abundance',
    'nama-anak': '4-Classic Prayers & Practices — Child Protection & Blessing',
  };
  const btnTitleByIntentEn = {
    jodoh: 'Harmony Prayers (4 Books)',
    'hari-baik': 'Venture Prayers (4 Books)',
    rezeki: 'Provision Prayers (4 Books)',
    'nama-anak': 'Child Prayers (4 Books)',
  };
  return {
    ...plan,
    title: titleByIntentEn[intent] || `4-Classic Tailored Prayers (${hasMom && burjName ? burjName : wetonLabel || 'Profile'})`,
    buttonTitle: btnTitleByIntentEn[intent] || 'View 4-Book Prayers',
    buttonSub: String(plan.buttonSub || 'Tailored to your 4 books')
      .replace(/Doa Hajat/g, 'Venture Prayer')
      .replace(/Ayat 1000 Dinar/g, 'Provision Verse')
      .replace(/Doa Perlindungan Anak/g, 'Child Protection Dua')
      .replace(/Penjaga Hati/g, 'Heart Shield')
      .replace(/Kelapangan/g, 'Ease & Relief')
      .replace(/Doa Benteng Tahassantu/g, 'Fortress Dua')
      .replace(/Sesuai hasil 4 kitab Anda/g, 'Tailored to your 4 books'),
    buttonTip: 'Click to read all 4 tailored prayers with Arabic script, Latin transliteration & verified English Qur\'an/Hadith translations (Quran.com / Sunnah.com • Lentera Sanad).',
    items: (plan.items || []).map((w) => localizeWiridItem(w, 'en')),
  };
}
