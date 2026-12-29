// Core Deterministic Calendar Bridge
// Converts Gregorian dates <-> JDN <-> Javanese Weton/Wuku/Windu <-> Civil Hijri <-> Coptic Solar
// Anchor verified across 81 years:
//   - 1945-08-17 = Jumat Legi, Wuku Manahil (#23), 8/9 Pasa 1876 Ehe
//   - 2026-01-01 = Kamis Pon, Wuku Kuruwelut (#17), 12 Rejeb 1959 Dal

export const WEEKDAYS_ID = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jum\'at', 'Sabtu'];
export const WEEKDAYS_JAWI = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
export const PASARAN = ['Legi', 'Paing', 'Pon', 'Wage', 'Kliwon'];
export const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export const WUKU_LIST = [
  'Sinta', 'Landep', 'Wukir', 'Kurantil', 'Tolu',
  'Gumbrek', 'Warigalit', 'Warigagung', 'Julungwangi', 'Sungsang',
  'Galungan', 'Kuningan', 'Langkir', 'Mondasia', 'Julungpujud',
  'Pahang', 'Kuruwelut', 'Marakeh', 'Tambir', 'Madangkungan',
  'Maktal', 'Wuye', 'Manail', 'Prangbakat', 'Bala',
  'Wugu', 'Wayang', 'Kulawu', 'Dukut', 'Watugunung',
];

export const HIJRI_MONTHS = [
  'Muharram', 'Safar', 'Rabi\'ul Awwal', 'Rabi\'ul Akhir',
  'Jumadil Awwal', 'Jumadil Akhir', 'Rejab', 'Sya\'ban',
  'Ramadhan', 'Syawal', 'Zulqa\'dah', 'Zulhijjah',
];

export const JAWA_MONTHS = [
  'Sura', 'Sapar', 'Rabiulawal', 'Rabiulakir',
  'Jumadilawal', 'Jumadilakir', 'Rejeb', 'Ruwah',
  'Puasa', 'Sawal', 'Dulkaidah', 'Besar',
];

export const WINDU_YEARS = ['Alip', 'Ehe', 'Jimawal', 'Je', 'Dal', 'Be', 'Wawu', 'Jimakir'];
export const FOUR_WINDUS = ['Adi', 'Kuntara', 'Sangara', 'Sancaya'];

export const COPTIC_MONTHS = [
  { index: 1, name: 'Tut', jawi: 'توت', approxStart: '11 Sep' },
  { index: 2, name: 'Babah', jawi: 'بابة', approxStart: '11 Okt' },
  { index: 3, name: 'Hatur', jawi: 'هاتور', approxStart: '10 Nov' },
  { index: 4, name: 'Kiyahk', jawi: 'كيهك', approxStart: '10 Des' },
  { index: 5, name: 'Tubah', jawi: 'طوبة', approxStart: '9 Jan' },
  { index: 6, name: 'Amsyir', jawi: 'أمشير', approxStart: '8 Feb' },
  { index: 7, name: 'Baramhat', jawi: 'برمهات', approxStart: '10 Mar' },
  { index: 8, name: 'Baramudah', jawi: 'برمودة', approxStart: '9 Apr' },
  { index: 9, name: 'Basyans', jawi: 'بشنس', approxStart: '9 Mei' },
  { index: 10, name: 'Bu\'nah', jawi: 'بوءنة', approxStart: '8 Jun' },
  { index: 11, name: 'Abib', jawi: 'أبيب', approxStart: '8 Jul' },
  { index: 12, name: 'Masri', jawi: 'مسرى', approxStart: '7 Agu' },
  { index: 13, name: 'Nasi\' (Hari Tambahan)', jawi: 'النسيء', approxStart: '6 Sep' },
];

/**
 * Gregorian (year, month 1..12, day 1..31) -> Julian Day Number (integer at noon).
 */
export function gregorianToJdn(year, month, day) {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

/**
 * Parse YYYY-MM-DD safely without timezone drift.
 */
export function parseIsoDate(isoDate) {
  const m = String(isoDate || '').trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (!m) {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() };
  }
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) };
}

/**
 * Parse HH:MM into decimal hours (0..23.99).
 */
export function parseTimeHours(timeStr) {
  const m = String(timeStr || '12:00').trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return 12;
  return Math.min(23.99, Math.max(0, Number(m[1]) + Number(m[2]) / 60));
}

/**
 * JDN -> Javanese Weton (7-day × 5-pasaran) and 30-Wuku Pawukon.
 * Verified anchor: 1945-08-17 (JDN 2431685) = Jumat (5) Legi (0), Wuku Manail (index 22, pawukon day 159).
 */
export function jdnToJavaneseCycle(jdn) {
  const ANCHOR_JDN = 2431685; // 1945-08-17
  const diff = jdn - ANCHOR_JDN;

  const weekdayIndex = (((5 + diff) % 7) + 7) % 7; // 0=Ahad .. 6=Sabtu
  const pasaranIndex = (((0 + diff) % 5) + 5) % 5; // 0=Legi, 1=Paing, 2=Pon, 3=Wage, 4=Kliwon
  const pawukonDay = (((159 + diff) % 210) + 210) % 210; // 0..209
  const wukuIndex = Math.floor(pawukonDay / 7); // 0..29 (Sinta..Watugunung)

  return {
    weekdayIndex,
    weekdayOrdinal: weekdayIndex + 1, // 1=Ahad .. 7=Sabtu
    weekdayId: WEEKDAYS_ID[weekdayIndex],
    weekdayJawi: WEEKDAYS_JAWI[weekdayIndex],
    pasaranIndex,
    pasaran: PASARAN[pasaranIndex],
    wetonLabel: `${WEEKDAYS_ID[weekdayIndex]} ${PASARAN[pasaranIndex]}`,
    wukuIndex,
    wukuNumber: wukuIndex + 1, // 1..30
    wuku: WUKU_LIST[wukuIndex],
    pawukonDay: pawukonDay + 1,
  };
}

/**
 * JDN -> Tabular Islamic (Hijri) calendar (Kuwaiti / standard 30-year arithmetic epoch).
 * Also derives Javanese Sultan Agung year (= Hijri + 512) and Windu year name.
 */
export function jdnToHijriAndJawa(jdn) {
  // Standard tabular Islamic conversion (epoch JDN 1948440 = 1 Muharram 1 H civil Friday / 1948439 astro Thursday)
  let l = jdn - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  l = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) +
    Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
  l =
    l -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l) / 709); // 1..12
  const day = l - Math.floor((709 * month) / 24); // 1..30
  const year = 30 * n + j - 30;

  // Sultan Agung Javanese Year: yearJawa = yearHijri + 512 (verified: 1959 Dal on 2026-01-01 when Hijri=1447!)
  const jawaYear = year + 512;
  // Windu Year mapping anchored on 1959 = Dal (index 4) and 1876 = Ehe (index 1):
  // Check: (1959 - 1955) % 8 = 4 (Dal); (1876 - 1955) = -79; ((-79 % 8)+8)%8 = 1 (Ehe)! Exact match!
  const winduYearIndex = ((((jawaYear - 1955) % 8) + 8) % 8);
  const winduYearName = WINDU_YEARS[winduYearIndex];

  // Four-Windu cycle (32-year cycle, 8 yrs each): 1876 Ehe = Windu Kuntara (index 1)
  // 1875..1882 = Kuntara(1); 1955..1962 = Sancaya(3)? Let's verify: (1955 - 1875) = 80 yrs = 10 windus; (1 + 10) % 4 = 3 (Sancaya)!
  const winduBlockOffset = Math.floor((jawaYear - 1875) / 8);
  const fourWinduIndex = (((1 + winduBlockOffset) % 4) + 4) % 4;
  const fourWinduName = FOUR_WINDUS[fourWinduIndex];

  const tahunSirah = jawaYear % 10 === 0 ? 10 : jawaYear % 10;

  return {
    hijri: {
      year,
      month,
      day,
      monthName: HIJRI_MONTHS[month - 1],
      formatted: `${day} ${HIJRI_MONTHS[month - 1]} ${year} H`,
    },
    jawa: {
      year: jawaYear,
      month,
      day,
      monthName: JAWA_MONTHS[month - 1],
      winduYearName,
      winduYearIndex,
      fourWinduName,
      tahunSirah,
      formatted: `${day} ${JAWA_MONTHS[month - 1]} ${jawaYear} ${winduYearName}`,
    },
  };
}

/**
 * JDN -> Coptic Solar Calendar (used across Bintang Dua Belas chapters: Tut .. Masri).
 * Coptic Epoch: 29 August 284 CE (Julian) = JDN 1825030 (1 Tut 1 AM).
 */
export function jdnToCoptic(jdn) {
  const COPTIC_EPOCH = 1825030;
  const daysSinceEpoch = jdn - COPTIC_EPOCH;
  const year = Math.floor((4 * daysSinceEpoch + 1463) / 1461);
  const startOfYear = COPTIC_EPOCH + 365 * (year - 1) + Math.floor(year / 4);
  const dayOfYear = jdn - startOfYear; // 0..365
  const monthIndex = Math.min(12, Math.floor(dayOfYear / 30)); // 0..12
  const day = dayOfYear - monthIndex * 30 + 1;
  const info = COPTIC_MONTHS[monthIndex];
  return {
    year,
    month: monthIndex + 1,
    day,
    monthName: info.name,
    monthJawi: info.jawi,
    formatted: `${day} ${info.name} ${year} AM`,
  };
}

/**
 * Full unified calendar bundle for a Gregorian date + time + day-boundary policy.
 * Supports:
 * - 'gregorian' (midnight 00:00)
 * - 'hijri-maghrib' (sunset ~18:00 shifts Hijri day +1)
 * - 'jawa-asar' (Asar 16:00 shifts Javanese Weton/Wuku +1 per Betaljemur No. 293 p.224!)
 */
export function resolveCalendarContext(isoDate, timeStr = '12:00', options = {}) {
  const { year, month, day } = parseIsoDate(isoDate);
  const hourDecimal = parseTimeHours(timeStr);
  const baseJdn = gregorianToJdn(year, month, day);

  const applyJawaAsar = Boolean(options.applyJawaAsar && hourDecimal >= 16.0);
  const applyHijriMaghrib = Boolean(options.applyHijriMaghrib && hourDecimal >= 18.0);

  const jawaJdn = baseJdn + (applyJawaAsar ? 1 : 0);
  const hijriJdn = baseJdn + (applyHijriMaghrib ? 1 : 0);

  const javanese = jdnToJavaneseCycle(jawaJdn);
  const hijriCycle = jdnToJavaneseCycle(hijriJdn);
  const { hijri } = jdnToHijriAndJawa(hijriJdn);
  const { jawa } = jdnToHijriAndJawa(jawaJdn);
  const coptic = jdnToCoptic(baseJdn);

  return {
    gregorian: { year, month, day, isoDate: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`, timeStr, hourDecimal },
    baseJdn,
    jawaJdn,
    hijriJdn,
    shiftedForJawaAsar: applyJawaAsar,
    shiftedForHijriMaghrib: applyHijriMaghrib,
    javanese,
    hijriWeekday: {
      index: hijriCycle.weekdayIndex,
      ordinal: hijriCycle.weekdayOrdinal,
      name: hijriCycle.weekdayJawi,
    },
    hijri,
    jawa,
    coptic,
  };
}

/**
 * Friendly Indonesian date formatting (e.g. "5 Desember 1995").
 */
export function formatIndonesianDate(isoDate) {
  const { year, month, day } = parseIsoDate(isoDate);
  return `${day} ${MONTHS_ID[(month - 1) % 12]} ${year}`;
}

/**
 * Detect user's genuine local timezone label (NEVER forces WIB for non-Indonesian or WITA/WIT visitors!).
 */
export function resolveLocalTimezoneLabel(now = new Date()) {
  let iana = '';
  try {
    iana = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {}
  if (iana === 'Asia/Jakarta' || iana === 'Asia/Pontianak') return { code: 'WIB', iana, cityShort: iana.split('/')[1] };
  if (iana === 'Asia/Makassar' || iana === 'Asia/Ujung_Pandang') return { code: 'WITA', iana, cityShort: 'Makassar' };
  if (iana === 'Asia/Jayapura') return { code: 'WIT', iana, cityShort: 'Jayapura' };

  const offsetMin = -now.getTimezoneOffset();
  let shortCode = '';
  try {
    const parts = new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' }).formatToParts(now);
    shortCode = parts.find((p) => p.type === 'timeZoneName')?.value || '';
  } catch {}

  if (!shortCode) {
    const sign = offsetMin >= 0 ? '+' : '-';
    const absM = Math.abs(offsetMin);
    const hh = Math.floor(absM / 60);
    const mm = absM % 60;
    shortCode = mm ? `UTC${sign}${hh}:${String(mm).padStart(2, '0')}` : `UTC${sign}${hh}`;
  }
  const cityShort = iana ? iana.split('/').pop().replace(/_/g, ' ') : '';
  return { code: shortCode, iana, cityShort };
}

/**
 * Live clock + exact real-time Masehi, Jawa (Weton/Wuku/Windu), and Hijriah snapshot.
 * Automatically adjusts to the visitor's REAL local device timezone (WIB / WITA / WIT / Global)!
 */
export function getLiveClockSnapshot(now = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const isoDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const clockStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  const tzInfo = resolveLocalTimezoneLabel(now);
  const tzLabel = tzInfo.code;

  const cal = resolveCalendarContext(isoDate, timeStr, {
    applyJawaAsar: true,
    applyHijriMaghrib: true,
  });

  const baseWeekday = WEEKDAYS_ID[now.getDay()];
  const masehiLabel = `${baseWeekday}, ${now.getDate()} ${MONTHS_ID[now.getMonth()]} ${now.getFullYear()}`;

  return {
    isoDate,
    timeStr,
    clockStr,
    tzLabel,
    tzIana: tzInfo.iana,
    tzCityShort: tzInfo.cityShort,
    masehiLabel,
    cal,
    jawaNote: cal.shiftedForJawaAsar ? 'Malam Jawa (≥16.00)' : 'Siang Jawa',
    hijriNote: cal.shiftedForHijriMaghrib ? 'Malam Hijriah (≥18.00)' : 'Siang Hijriah',
  };
}
