// Full-Screen Islamic Knowledge & Faith Quiz Arena + Luxury Next-Period Incumbent Billboard + Open Badges 3.0 Trophy Pathway
// 100% Bilingual (ID | EN), Star Separators (✦), Unbroken Parentheses (.nowrap-paren), Luxury Light & Dark Mode Harmony!

import {
  TOTAL_ISLAMIC_QUIZ_BANK,
  drawIslamicQuizRound,
  getSavedPlayerIdentity,
  savePlayerIdentity,
  getPeriodKeys,
  checkWeeklyQuizLock,
  submitWeeklyQuizRun,
  fetchQuizBillboards,
  renderQuizResultAnimationSvg,
  buildAwardCertificateSvg,
} from '../plugins/islamic-quiz-arena/index.js';
import {
  renderPortableBarcodeSvg,
  registerPortableCard,
} from '../plugins/card-atelier/index.js';
import {
  evaluatePathwayProgress,
  issueSignedOb3Credential,
  buildLinkedInAddCertificationUrl,
  buildOb3WalletJsonEnvelope,
  downloadOb3JsonLdFile,
} from '../plugins/open-badges-studio/index.js';
import { exportSvgMarkupAsPng } from './card-exporter.js';
import { getLang, t } from './i18n.js';

const QUESTION_SECONDS = 20;
const STAR = '<span class="sep-star" aria-hidden="true">✦</span>';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function paren(text) {
  return `<span class="nowrap-paren">(${esc(text)})</span>`;
}

function formatMonthLabel(monthKey) {
  if (!/^\d{4}-\d{2}$/.test(String(monthKey || ''))) return monthKey || '-';
  const [y, m] = monthKey.split('-').map(Number);
  const namesId = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const namesEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const arr = getLang() === 'en' ? namesEn : namesId;
  return `${arr[(m - 1) % 12]} ${y}`;
}

function formatSemesterLabel(semKey) {
  const m = String(semKey || '').match(/^(\d{4})-S([12])$/);
  if (!m) return semKey || '-';
  const isEn = getLang() === 'en';
  if (isEn) {
    return m[2] === '1'
      ? `Term 1 ${paren(`Jan–Jun ${m[1]}`)}`
      : `Term 2 ${paren(`Jul–Dec ${m[1]}`)}`;
  }
  return m[2] === '1'
    ? `Semester 1 ${paren(`Jan–Jun ${m[1]}`)}`
    : `Semester 2 ${paren(`Jul–Des ${m[1]}`)}`;
}

function formatSemesterPlain(semKey) {
  const m = String(semKey || '').match(/^(\d{4})-S([12])$/);
  if (!m) return semKey || '-';
  const isEn = getLang() === 'en';
  if (isEn) return m[2] === '1' ? `Jan–Jun ${m[1]}` : `Jul–Dec ${m[1]}`;
  return m[2] === '1' ? `Jan–Jun ${m[1]}` : `Jul–Des ${m[1]}`;
}

function rankMeta(idx) {
  const names = t('quiz.rankNames') || ['Juara 1', 'Juara 2', 'Juara 3', 'Harapan 1'];
  if (idx === 0) return { label: names[0], cls: 'rank-1', medal: '🥇' };
  if (idx === 1) return { label: names[1], cls: 'rank-2', medal: '🥈' };
  if (idx === 2) return { label: names[2], cls: 'rank-3', medal: '🥉' };
  if (idx === 3) return { label: names[3], cls: 'rank-4', medal: '🏅' };
  return { label: `#${idx + 1}`, cls: '', medal: '✦' };
}

// =========================================================================
// BESPOKE COLLECTOR METALLIC SHIELD / CREST SVG EMBLEMS (5 DISTINCT TIERS!)
// =========================================================================
function renderPathwayEmblemSvg(tierNum, earned = false, size = 64) {
  const uid = `t${tierNum}_${size}_${earned ? 'e' : 'l'}`;
  const stateCls = earned ? 'emblem-earned' : 'emblem-preview';

  if (tierNum === 1) {
    // Tier 1: Sapphire Celestial Star Compass Hex-Shield
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" class="pathway-emblem-svg ${stateCls}" aria-hidden="true">
      <defs>
        <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#38bdf8"/><stop offset="52%" stop-color="#0284c7"/><stop offset="100%" stop-color="#1e40af"/>
        </linearGradient>
        <linearGradient id="rim_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#e0f2fe"/><stop offset="50%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0369a1"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(56,189,248,0.34)" stroke-width="1.2" stroke-dasharray="3 4" class="emblem-spin-slow"/>
      <polygon points="40,7 68,23 68,57 40,73 12,57 12,23" fill="url(#g_${uid})" stroke="url(#rim_${uid})" stroke-width="2.4"/>
      <polygon points="40,14 61,26 61,54 40,66 19,54 19,26" fill="none" stroke="rgba(224,242,254,0.45)" stroke-width="1"/>
      <polygon points="40,19 45,35 61,40 45,45 40,61 35,45 19,40 35,35" fill="#f0f9ff" opacity="0.95"/>
      <polygon points="40,28 43,37 52,40 43,43 40,52 37,43 28,40 37,37" fill="#38bdf8"/>
      <circle cx="40" cy="40" r="3.4" fill="#fff"/>
      <circle cx="62" cy="18" r="2.2" fill="#bae6fd" class="qa-pulse"/>
    </svg>`;
  }

  if (tierNum === 2) {
    // Tier 2: Emerald 5-Star Tauhid Heraldic Shield
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" class="pathway-emblem-svg ${stateCls}" aria-hidden="true">
      <defs>
        <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#34d399"/><stop offset="52%" stop-color="#059669"/><stop offset="100%" stop-color="#064e3b"/>
        </linearGradient>
        <linearGradient id="rim_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#d1fae5"/><stop offset="50%" stop-color="#6ee7b7"/><stop offset="100%" stop-color="#047857"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(16,185,129,0.34)" stroke-width="1.2" stroke-dasharray="4 3" class="emblem-spin-slow"/>
      <path d="M40 8 L66 19 V43 C66 57 54 67 40 73 C26 67 14 57 14 43 V19 Z" fill="url(#g_${uid})" stroke="url(#rim_${uid})" stroke-width="2.4"/>
      <path d="M40 15 L60 23 V42 C60 53 50 61 40 66 C30 61 20 53 20 42 V23 Z" fill="none" stroke="rgba(209,250,229,0.45)" stroke-width="1"/>
      <path d="M26 32 L40 23 L54 32" fill="none" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round"/>
      <polygon points="40,29 44,38 54,39 46,45 48,55 40,50 32,55 34,45 26,39 36,38" fill="#fef3c7"/>
      <circle cx="28" cy="28" r="1.8" fill="#a7f3d0"/><circle cx="52" cy="28" r="1.8" fill="#a7f3d0"/>
      <circle cx="40" cy="21" r="2.2" fill="#fde68a" class="qa-pulse"/>
    </svg>`;
  }

  if (tierNum === 3) {
    // Tier 3: Amethyst Royal Laurel Octagon Medallion
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" class="pathway-emblem-svg ${stateCls}" aria-hidden="true">
      <defs>
        <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c084fc"/><stop offset="52%" stop-color="#7c3aed"/><stop offset="100%" stop-color="#3b0764"/>
        </linearGradient>
        <linearGradient id="rim_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3e8ff"/><stop offset="50%" stop-color="#d8b4fe"/><stop offset="100%" stop-color="#6d28d9"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(168,85,247,0.38)" stroke-width="1.3" stroke-dasharray="2 4" class="emblem-spin-slow"/>
      <polygon points="27,9 53,9 71,27 71,53 53,71 27,71 9,53 9,27" fill="url(#g_${uid})" stroke="url(#rim_${uid})" stroke-width="2.4"/>
      <circle cx="40" cy="40" r="24" fill="none" stroke="rgba(243,232,255,0.45)" stroke-width="1.1"/>
      <path d="M24 52 C19 42 21 30 29 24 M56 52 C61 42 59 30 51 24" fill="none" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M21 44 L26 42 M21 36 L26 36 M59 44 L54 42 M59 36 L54 36" stroke="#fde68a" stroke-width="1.6" stroke-linecap="round"/>
      <polygon points="40,25 44,35 55,36 47,43 49,53 40,47 31,53 33,43 25,36 36,35" fill="#faf5ff"/>
      <circle cx="40" cy="40" r="4" fill="#c084fc"/>
      <circle cx="63" cy="18" r="2.2" fill="#fde68a" class="qa-pulse"/>
    </svg>`;
  }

  if (tierNum === 4) {
    // Tier 4: Solar Amber Imperial Crown Diamond Crest
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" class="pathway-emblem-svg ${stateCls}" aria-hidden="true">
      <defs>
        <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#fb923c"/><stop offset="52%" stop-color="#ea580c"/><stop offset="100%" stop-color="#7c2d12"/>
        </linearGradient>
        <linearGradient id="rim_${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffedd5"/><stop offset="50%" stop-color="#fdba74"/><stop offset="100%" stop-color="#c2410c"/>
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(249,115,22,0.4)" stroke-width="1.3" stroke-dasharray="5 3" class="emblem-spin-slow"/>
      <polygon points="40,6 73,40 40,74 7,40" fill="url(#g_${uid})" stroke="url(#rim_${uid})" stroke-width="2.4"/>
      <polygon points="40,14 65,40 40,66 15,40" fill="none" stroke="rgba(255,237,213,0.52)" stroke-width="1.1"/>
      <path d="M24 47 L27 31 L34 39 L40 27 L46 39 L53 31 L56 47 Z" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="25" y="49" width="30" height="4.5" rx="2.2" fill="#fde68a"/>
      <circle cx="40" cy="24" r="2.4" fill="#fffbeb" class="qa-pulse"/>
      <circle cx="27" cy="28" r="1.8" fill="#fed7aa"/><circle cx="53" cy="28" r="1.8" fill="#fed7aa"/>
    </svg>`;
  }

  // Tier 5: Imperial Sovereign Gold Holographic Astrolabe Diploma Trophy
  return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" class="pathway-emblem-svg emblem-tier5 ${stateCls}" aria-hidden="true">
    <defs>
      <linearGradient id="g_${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/><stop offset="42%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/>
      </linearGradient>
      <linearGradient id="rim_${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#fde047"/><stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
    </defs>
    <circle cx="40" cy="40" r="37" fill="none" stroke="rgba(245,158,11,0.55)" stroke-width="1.4" stroke-dasharray="4 3" class="emblem-spin-slow"/>
    <circle cx="40" cy="40" r="31" fill="url(#g_${uid})" stroke="url(#rim_${uid})" stroke-width="2.6"/>
    <circle cx="40" cy="40" r="25" fill="rgba(120,53,15,0.28)" stroke="rgba(254,249,195,0.68)" stroke-width="1.2"/>
    <path d="M23 48 L26 29 L33 38 L40 23 L47 38 L54 29 L57 48 Z" fill="#fffbeb" stroke="#d97706" stroke-width="1.1" stroke-linejoin="round"/>
    <rect x="24" y="50" width="32" height="5" rx="2.5" fill="#fef08a"/>
    <polygon points="40,34 42.5,40 40,46 37.5,40" fill="#f59e0b"/>
    <path d="M12 16 L14 21 L19 23 L14 25 L12 30 L10 25 L5 23 L10 21 Z" fill="#fde047" class="qa-pulse"/>
    <path d="M68 12 L69.5 16 L73.5 17.5 L69.5 19 L68 23 L66.5 19 L62.5 17.5 L66.5 16 Z" fill="#fffbeb" class="qa-pulse"/>
  </svg>`;
}

function renderSovereignBillboardEmblemSvg() {
  return `<svg viewBox="0 0 92 92" width="76" height="76" class="billboard-sovereign-svg" aria-hidden="true">
    <defs>
      <linearGradient id="bbGoldGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/><stop offset="48%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <radialGradient id="bbAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(251,191,36,0.55)"/><stop offset="100%" stop-color="rgba(251,191,36,0)"/>
      </radialGradient>
    </defs>
    <circle cx="46" cy="46" r="44" fill="url(#bbAura)"/>
    <circle cx="46" cy="46" r="37" fill="none" stroke="rgba(245,158,11,0.55)" stroke-width="1.4" stroke-dasharray="4 4" class="emblem-spin-slow"/>
    <polygon points="46,11 75,28 75,64 46,81 17,64 17,28" fill="url(#bbGoldGrad)" stroke="#fef9c3" stroke-width="2"/>
    <polygon points="46,18 69,31 69,61 46,74 23,61 23,31" fill="rgba(120,53,15,0.25)" stroke="rgba(254,249,195,0.65)" stroke-width="1"/>
    <path d="M29 54 L32 35 L39 44 L46 28 L53 44 L60 35 L63 54 Z" fill="#fffbeb"/>
    <rect x="30" y="56" width="32" height="4.8" rx="2.4" fill="#fef08a"/>
    <circle cx="46" cy="24" r="2.8" fill="#ffffff" class="qa-pulse"/>
    <path d="M14 18 L16 22 L20 24 L16 26 L14 30 L12 26 L8 24 L12 22 Z" fill="#fde047" class="qa-pulse"/>
    <path d="M78 62 L79.5 66 L83.5 67.5 L79.5 69 L78 73 L76.5 69 L72.5 67.5 L76.5 66 Z" fill="#fef08a" class="qa-pulse"/>
  </svg>`;
}

export function createIslamicQuizArenaController(mountEl) {
  const local = {
    identity: getSavedPlayerIdentity(),
    lockStatus: null,
    billboards: null,
    loadingBoards: false,
    boardTab: 'semester', // 'monthly' | 'semester' | 'history'
    selectedTierId: null, // Interactive collector badge preview drawer!
    phase: 'lobby', // 'lobby' | 'playing' | 'finished'
    isPractice: false,
    questions: [],
    qIdx: 0,
    correctCount: 0,
    timeBonus: 0,
    answered: null,
    timeLeft: QUESTION_SECONDS,
    timerHandle: null,
    lastResult: null,
    lastSignedOb3: null,
    signingBusy: false,
    credentialStatusMsg: '',
    errorMsg: '',
  };

  function clearTimer() {
    if (local.timerHandle) {
      clearInterval(local.timerHandle);
      local.timerHandle = null;
    }
  }

  function startQuestionTimer() {
    clearTimer();
    local.timeLeft = QUESTION_SECONDS;
    local.timerHandle = setInterval(() => {
      if (local.phase !== 'playing' || local.answered !== null) {
        clearTimer();
        return;
      }
      local.timeLeft -= 1;
      const pill = mountEl.querySelector('#quiz-timer-pill');
      const fill = mountEl.querySelector('#quiz-timer-fill');
      if (pill) {
        pill.textContent = `⏱ ${Math.max(0, local.timeLeft)} ${t('quiz.secUnit')}`;
        pill.classList.toggle('is-urgent', local.timeLeft <= 5);
      }
      if (fill) {
        fill.style.width = `${Math.max(0, (local.timeLeft / QUESTION_SECONDS) * 100)}%`;
        fill.classList.toggle('is-urgent', local.timeLeft <= 5);
      }
      if (local.timeLeft <= 0) {
        clearTimer();
        local.answered = -1;
        render();
      }
    }, 1000);
  }

  async function refreshState() {
    local.loadingBoards = true;
    render();
    try {
      const [boards, lock] = await Promise.all([
        fetchQuizBillboards(),
        local.identity ? checkWeeklyQuizLock(local.identity.playerId) : Promise.resolve(null),
      ]);
      local.billboards = boards;
      local.lockStatus = lock;
    } finally {
      local.loadingBoards = false;
      render();
    }
  }

  async function ensureSignedAward({ rankLabel, playerName, periodLabel, points, awardCode, achievementType = 'Certificate' }) {
    const safeCode = awardCode || 'AN-Q-000000';
    const signed = await issueSignedOb3Credential({
      code: safeCode,
      category: 'kuis',
      recipientName: playerName,
      achievementName: `Astra Naskah — ${rankLabel} (Islamic Knowledge & Tauhid)`,
      achievementType,
      rankLabel,
      periodLabel,
      points,
      description: `Awarded to ${playerName} for achieving ${rankLabel} (${points} points) during ${periodLabel} in the Astra Naskah Islamic Knowledge & Tauhid Arena.`,
      criteria: `Verified under Astra Naskah timed Islamic knowledge assessment (${TOTAL_ISLAMIC_QUIZ_BANK.toLocaleString('en-US')}+ randomized questions, 20s/question, 1 official run/week).`,
      tags: ['Open Badges 3.0', 'W3C Verifiable Credential', 'Islamic Literacy', 'Tauhid', rankLabel],
    });
    if (signed?.ok) {
      local.lastSignedOb3 = signed;
      return signed;
    }
    registerPortableCard({
      code: safeCode,
      category: 'kuis',
      subjectName: playerName,
      variantLabel: rankLabel,
      editionLabel: periodLabel,
      summary: `${rankLabel} Kuis Wawasan Islam (${points} poin, ${periodLabel})`,
    });
    return null;
  }

  async function downloadAwardCard({ rankLabel, playerName, periodLabel, achievedDate, points, awardCode, mode = 'png' }) {
    const safeCode = awardCode || 'AN-Q-000000';
    const isEn = getLang() === 'en';
    local.signingBusy = true;
    local.credentialStatusMsg = isEn
      ? 'Cryptographically signing Open Badges 3.0 credential (ECDSA P-256)...'
      : 'Menandatangani kredensial Open Badges 3.0 (ECDSA P-256)...';
    render();

    const signed = await ensureSignedAward({
      rankLabel,
      playerName,
      periodLabel,
      points,
      awardCode: safeCode,
      achievementType: /petahana|juara|incumbent|place|champion/i.test(rankLabel) ? 'Certificate' : 'Badge',
    });

    const cleanName = String(playerName || 'Winner').replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 28);
    const cleanRank = String(rankLabel || 'Award').replace(/[^a-zA-Z0-9_-]+/g, '-');

    if (mode === 'jsonld') {
      if (signed?.ok) {
        const env = buildOb3WalletJsonEnvelope(signed);
        downloadOb3JsonLdFile(env, `AstraNaskah-OB3-${cleanRank}-${cleanName}.ob3.json`);
        local.credentialStatusMsg = isEn
          ? `✓ Signed W3C Open Badges 3.0 file (.ob3.json) downloaded (${safeCode})!`
          : `✓ File W3C Open Badges 3.0 (.ob3.json) bertanda tangan ES256 berhasil diunduh (${safeCode})!`;
      } else {
        local.credentialStatusMsg = isEn
          ? 'Signing server is temporarily unreachable; please retry when online.'
          : 'Koneksi penandatanganan server sedang terbatas; coba lagi saat terhubung internet.';
      }
      local.signingBusy = false;
      render();
      return;
    }

    if (mode === 'linkedin') {
      const url = buildLinkedInAddCertificationUrl({
        achievementName: `Astra Naskah — ${rankLabel} (Islamic Knowledge & Tauhid)`,
        credentialCode: safeCode,
        issuedAtIso: signed?.credential?.validFrom || new Date().toISOString(),
        verificationUrl: signed?.verificationUrl || '',
      });
      window.open(url, '_blank', 'noopener,noreferrer');
      local.credentialStatusMsg = isEn
        ? `✓ Official LinkedIn "Add to Profile" opened with Credential ID ${safeCode}!`
        : `✓ Tautan resmi "Add to LinkedIn Profile" dibuka dengan Credential ID ${safeCode}!`;
      local.signingBusy = false;
      render();
      return;
    }

    const barcodeSvgInner = renderPortableBarcodeSvg(safeCode, { darkSurface: true, compact: true })
      .replace(/^<svg[^>]*>/, '')
      .replace(/<\/svg>$/, '');

    const svg = buildAwardCertificateSvg({
      rankLabel,
      playerName,
      periodLabel,
      achievedDate,
      points,
      awardCode: safeCode,
      barcodeSvgInner,
    });
    const out = await exportSvgMarkupAsPng(svg, `Piagam-OB3-${cleanRank}-${cleanName}.png`, 1200, 760, {
      ob3Jws: signed?.jws || '',
    });
    local.credentialStatusMsg = out.baked
      ? (isEn
          ? `✓ Baked Open Badges 3.0 PNG Certificate downloaded (${safeCode})! Offline ES256 verifiable.`
          : `✓ Piagam PNG Baked Open Badges 3.0 (ES256 tertanam di iTXt) berhasil diunduh (${safeCode})!`)
      : `✓ Piagam PNG berhasil diunduh (${safeCode}).`;
    local.signingBusy = false;
    render();
  }

  function startRun(practice = false) {
    const isEn = getLang() === 'en';
    if (!practice && !local.identity) {
      local.errorMsg = isEn
        ? 'Please enter your Full Name and Birth Date first (zero sign-up needed).'
        : 'Silakan isi Nama Lengkap dan Tanggal Lahir Anda terlebih dahulu (tanpa login/password).';
      render();
      return;
    }
    if (!practice && local.lockStatus?.locked) {
      local.errorMsg = isEn
        ? `You already completed your official run for week ${local.lockStatus.period.isoWeek}. Try again next Monday or use Free Practice Mode.`
        : `Anda sudah mengikuti sesi resmi pekan ${local.lockStatus.period.isoWeek}. Coba lagi pekan depan atau gunakan Mode Latihan.`;
      render();
      return;
    }
    local.errorMsg = '';
    local.isPractice = practice;
    local.questions = drawIslamicQuizRound(5, getLang());
    local.qIdx = 0;
    local.correctCount = 0;
    local.timeBonus = 0;
    local.answered = null;
    local.phase = 'playing';
    local.lastResult = null;
    render();
    startQuestionTimer();
  }

  async function finishRun() {
    clearTimer();
    local.phase = 'finished';
    if (!local.isPractice && local.identity) {
      const submitted = await submitWeeklyQuizRun({
        identity: local.identity,
        correctCount: local.correctCount,
        timeBonus: local.timeBonus,
      });
      local.lastResult = submitted.row;
      registerPortableCard({
        code: submitted.row.award_code,
        category: 'kuis',
        subjectName: submitted.row.player_name,
        variantLabel: `Pekan ${submitted.row.iso_week}`,
        editionLabel: `${submitted.row.correct_count}/5 Benar`,
        summary: `Skor Kuis Wawasan Islam: ${submitted.row.points} poin (${submitted.row.correct_count}/5 benar, pekan ${submitted.row.iso_week}).`,
      });
      local.lockStatus = { locked: true, period: submitted.period, existingRun: submitted.row, source: 'local' };
      local.billboards = await fetchQuizBillboards();
    } else {
      local.lastResult = {
        correct_count: local.correctCount,
        points: local.correctCount * 100 + local.timeBonus,
        time_bonus: local.timeBonus,
        award_code: 'MODE-LATIHAN',
      };
    }
    render();
  }

  function renderBillboardHeader() {
    const b = local.billboards;
    const isEn = getLang() === 'en';
    const period = b?.period || getPeriodKeys();

    const semInc = b?.semesterIncumbent;
    const annInc = b?.annualIncumbent;
    const heroWinner = (annInc?.isReigning ? annInc : null) || (semInc?.isReigning ? semInc : null) || semInc || annInc;

    let heroBadgeText = '';
    let heroDescHtml = '';
    if (heroWinner && annInc?.isReigning && heroWinner === annInc) {
      heroBadgeText = isEn
        ? `★ GRAND 1-YEAR INCUMBENT ${paren(`REIGNS ${period.yearNum}`)}`
        : `★ GRAND BILLBOARD PETAHANA 1 TAHUN ${paren(`TAYANG ${period.yearNum}`)}`;
      heroDescHtml = isEn
        ? `Champion of ${annInc.wonYear} reigning all year long with <strong>${annInc.total_points} pts</strong> ${STAR} ${annInc.weeks_played} active weeks ${STAR} Code: <code>${esc(annInc.award_code)}</code>.`
        : `Juara tahun ${annInc.wonYear} yang bertahta penuh sepanjang ${period.yearNum} dengan <strong>${annInc.total_points} poin</strong> ${STAR} ${annInc.weeks_played} pekan aktif ${STAR} Kode: <code>${esc(annInc.award_code)}</code>.`;
    } else if (heroWinner && semInc?.isReigning) {
      const wonTxt = formatSemesterPlain(semInc.wonPeriodKey);
      const reignTxt = formatSemesterPlain(semInc.reignPeriodKey);
      heroBadgeText = isEn
        ? `★ 6-MONTH INCUMBENT ${paren(`REIGNS ${reignTxt.toUpperCase()}`)}`
        : `★ PETAHANA 6 BULAN ${paren(`TAYANG ${reignTxt.toUpperCase()}`)}`;
      heroDescHtml = isEn
        ? `Winner of ${wonTxt}, reigning across ${reignTxt} with <strong>${semInc.total_points} pts</strong> ${STAR} ${semInc.weeks_played} active weeks ${STAR} Code: <code>${esc(semInc.award_code)}</code>.`
        : `Pemenang sesi ${wonTxt} yang bertahta penuh selama sesi ${reignTxt} dengan <strong>${semInc.total_points} poin</strong> ${STAR} ${semInc.weeks_played} pekan aktif ${STAR} Kode: <code>${esc(semInc.award_code)}</code>.`;
    } else if (heroWinner) {
      const curTxt = formatSemesterPlain(period.semesterKey);
      const nextTxt = formatSemesterPlain(period.nextSemesterKey);
      heroBadgeText = isEn
        ? `★ LEADING 6-MONTH CONTENDER ${paren(`FOR ${nextTxt.toUpperCase()} THRONE`)}`
        : `★ PEMUNCAK SEMENTARA ${paren(`UNTUK TAKHTA ${nextTxt.toUpperCase()}`)}`;
      heroDescHtml = isEn
        ? `Currently leading ${curTxt} with <strong>${heroWinner.total_points} pts</strong> ${STAR} The #1 winner at the end of ${curTxt} will reign on this Grand Billboard throughout ${nextTxt}!`
        : `Memimpin sementara di sesi ${curTxt} dengan <strong>${heroWinner.total_points} poin</strong> ${STAR} Pemenang akhir sesi ${curTxt} akan bertahta penuh di Billboard ini sepanjang ${nextTxt}!`;
    } else {
      const curTxt = formatSemesterPlain(period.semesterKey);
      const nextTxt = formatSemesterPlain(period.nextSemesterKey);
      heroBadgeText = `★ ${t('quiz.incumbentCrown')} ${paren(curTxt.toUpperCase())}`;
      heroDescHtml = isEn
        ? `Champions of ${curTxt} reign on this Grand Billboard for the entire next 6-month season ${paren(nextTxt)}. Join the weekly Islamic Knowledge Arena ${paren(`${TOTAL_ISLAMIC_QUIZ_BANK.toLocaleString('en-US')}+ questions`)} and claim the throne!`
        : `Pemenang sesi ${curTxt} akan tampil penuh sebagai Petahana pada 6 bulan berikutnya ${paren(nextTxt)}. Raih skor tercepat & konsisten di Arena Kuis Wawasan Islam ${paren(`${TOTAL_ISLAMIC_QUIZ_BANK.toLocaleString('id-ID')}+ soal`)}!`;
    }

    const mon = b?.monthlyChampion;
    const monReignLabel = mon?.isReigning
      ? formatMonthLabel(mon.reignPeriodKey)
      : formatMonthLabel(period.monthKey);
    const monNextLabel = formatMonthLabel(period.nextMonthKey);

    return `
      <section class="incumbent-billboard" aria-label="Hall of Fame Billboard">
        <div class="billboard-sparkle-layer" aria-hidden="true"></div>
        <div class="incumbent-billboard-grid">
          <div class="billboard-hero-lead">
            <div class="billboard-crest-wrap">${renderSovereignBillboardEmblemSvg()}</div>
            <div style="min-width:0;flex:1">
              <div class="incumbent-crown-pill">${heroBadgeText}</div>
              <h2 class="incumbent-name">${heroWinner ? esc(heroWinner.player_name) : esc(t('quiz.incumbentEmptyTitle'))}</h2>
              <p class="incumbent-desc" style="margin:0;font-size:0.84rem;line-height:1.56">${heroDescHtml}</p>
              ${
                heroWinner
                  ? `<div style="margin-top:11px;display:flex;gap:8px;flex-wrap:wrap">
                      <button type="button" class="btn btn-primary btn-sheen" data-dl-award="incumbent" style="padding:7px 14px;font-size:0.76rem">${esc(t('quiz.btnDlIncumbent'))}</button>
                    </div>`
                  : ''
              }
            </div>
          </div>

          <div class="monthly-spotlight-card">
            <div class="monthly-spotlight-head">
              <div class="monthly-medal-orb" aria-hidden="true">${renderPathwayEmblemSvg(3, Boolean(mon), 42)}</div>
              <div style="min-width:0;flex:1">
                <div class="monthly-kicker-text">
                  ${esc(t('quiz.monthlyKicker'))} ${paren(monReignLabel.toUpperCase())}
                </div>
                <strong class="monthly-spotlight-title">
                  ${mon ? `🥇 ${esc(mon.player_name)}` : esc(t('quiz.monthlyEmptyTitle'))}
                </strong>
              </div>
            </div>
            <div class="monthly-spotlight-sub">
              ${
                mon
                  ? (mon.isReigning
                      ? (isEn
                          ? `Won ${esc(formatMonthLabel(mon.wonPeriodKey))}, reigning all ${esc(monReignLabel)} ${STAR} <strong>${mon.total_points} pts</strong> ${STAR} <code>${esc(mon.award_code)}</code>`
                          : `Juara ${esc(formatMonthLabel(mon.wonPeriodKey))}, bertahan penuh ${esc(monReignLabel)} ${STAR} <strong>${mon.total_points} poin</strong> ${STAR} <code>${esc(mon.award_code)}</code>`)
                      : (isEn
                          ? `Leading ${esc(monReignLabel)} ${paren(`${mon.total_points} pts`)} ${STAR} Winner headlines ${esc(monNextLabel)}!`
                          : `Memimpin ${esc(monReignLabel)} ${paren(`${mon.total_points} poin`)} ${STAR} Juara akhir bulan bertahta di ${esc(monNextLabel)}!`))
                  : esc(t('quiz.monthlyEmptyDesc'))
              }
            </div>
            ${
              mon
                ? `<button type="button" class="btn btn-outline-sky" data-dl-award="monthly1" style="margin-top:4px;padding:6px 11px;font-size:0.73rem;align-self:flex-start">${esc(t('quiz.btnDlMonthly'))}</button>`
                : ''
            }
          </div>
        </div>
      </section>
    `;
  }

  function renderPathwayStrip() {
    const b = local.billboards;
    const isEn = getLang() === 'en';
    const pid = local.identity?.playerId;
    const mySem = (b?.semesterTop || []).findIndex((x) => x.player_id === pid);
    const myMon = (b?.monthlyTop || []).findIndex((x) => x.player_id === pid);
    const myRow = mySem >= 0 ? b.semesterTop[mySem] : myMon >= 0 ? b.monthlyTop[myMon] : local.lockStatus?.existingRun;
    const prog = evaluatePathwayProgress({
      weeksPlayed: pid ? (myRow?.weeks_played || (local.lockStatus?.locked ? 1 : 0)) : 0,
      bestCorrect: pid ? (myRow?.best_correct ?? myRow?.correct_count ?? 0) : 0,
      bestPoints: pid ? (myRow?.best_points ?? myRow?.points ?? 0) : 0,
      isMonthlyChamp: Boolean(pid && (myMon === 0 || b?.monthlyChampion?.player_id === pid)),
      isSemesterTop4: Boolean(pid && ((mySem >= 0 && mySem <= 3) || b?.semesterIncumbent?.player_id === pid)),
      isAnnualIncumbent: Boolean(pid && b?.annualIncumbent?.player_id === pid),
    });

    const selectedTier = prog.tiers.find((x) => x.id === local.selectedTierId) || null;
    const railWidthPct = prog.earnedCount <= 0 ? 6 : Math.min(100, Math.round((prog.earnedCount / prog.totalCount) * 100));

    return `
      <section class="ob3-pathway-panel glass" aria-label="Open Badges 3.0 Trophy Pathway">
        <div class="card-head" style="margin-bottom:6px">
          <div>
            <div class="kitab-source-ribbon">${esc(t('quiz.pathwayRibbon'))}</div>
            <h3 class="form-title" style="margin:2px 0 0;font-size:1.08rem">${esc(t('quiz.pathwayTitle'))} ${paren(t('quiz.pathwaySubtitle'))}</h3>
          </div>
          <span class="pathway-progress-pill">
            <span class="pathway-pill-dot"></span>
            ${prog.earnedCount} / ${prog.totalCount} ${esc(t('quiz.pathwayBadgesCount'))} ${paren(`${prog.progressPct}%`)}
          </span>
        </div>

        <!-- Luminous 5-Node Connected Milestone Track -->
        <div class="ob3-milestone-rail" aria-hidden="true">
          <div class="ob3-rail-bar"><div class="ob3-rail-fill" style="width:${railWidthPct}%"></div></div>
          <div class="ob3-rail-nodes">
            ${prog.tiers
              .map(
                (tr) => `<span class="ob3-rail-node ${tr.earned ? 'is-earned' : ''}" style="--node-color:${tr.color}">
                  ${tr.earned ? '✓' : tr.tier}
                </span>`
              )
              .join('')}
          </div>
        </div>

        <!-- 5 Luxury Metallic Foil Collector Shield Cards -->
        <div class="ob3-pathway-grid">
          ${prog.tiers
            .map((tier) => {
              const titleMain = isEn ? tier.titleEn : tier.titleId;
              const stageSubEn = {
                1: 'Stage 1 ✦ First Run',
                2: 'Stage 2 ✦ Perfect Score',
                3: 'Stage 3 ✦ Monthly #1',
                4: 'Stage 4 ✦ 6-Month Top 4',
                5: 'Stage 5 ✦ Annual Throne',
              };
              const stageSubId = {
                1: 'Tahap 1 ✦ Sesi Perdana',
                2: 'Tahap 2 ✦ Nilai Sempurna',
                3: 'Tahap 3 ✦ Juara Bulanan',
                4: 'Tahap 4 ✦ 4 Besar Semester',
                5: 'Tahap 5 ✦ Takhta 1 Tahun',
              };
              const titleSub = isEn ? stageSubEn[tier.tier] : stageSubId[tier.tier];
              const criteriaText = isEn ? (tier.criteriaEn || tier.criteria) : tier.criteria;
              const isSelected = local.selectedTierId === tier.id;
              return `<button type="button" class="ob3-tier-card tier-theme-${tier.tier} ${tier.earned ? 'is-earned' : ''} ${isSelected ? 'is-selected' : ''}" data-inspect-tier="${esc(tier.id)}" style="--tier-accent:${tier.color};--tier-glow:${tier.glow || 'rgba(56,189,248,0.28)'}">
                <div class="ob3-tier-top">
                  <span class="ob3-tier-badge">TIER ${tier.tier} ${STAR} ${esc(tier.achievementType)}</span>
                  <span class="ob3-tier-state">${tier.earned ? esc(t('quiz.pathwayEarned')) : esc(t('quiz.pathwayLocked'))}</span>
                </div>
                <div class="ob3-emblem-stage">
                  ${renderPathwayEmblemSvg(tier.tier, tier.earned, 64)}
                </div>
                <strong class="ob3-tier-title">${esc(titleMain)}</strong>
                <span class="ob3-tier-sub">${esc(titleSub)}</span>
                <p class="ob3-tier-desc">${esc(criteriaText)}</p>
                <div class="ob3-tier-cta">${isSelected ? (isEn ? 'Hide Spec ▲' : 'Tutup Pratinjau ▲') : (isEn ? 'Inspect Emblem ✦' : 'Intip Lencana ✦')}</div>
              </button>`;
            })
            .join('')}
        </div>

        ${
          selectedTier
            ? `<div class="ob3-inspector-drawer" style="--tier-accent:${selectedTier.color}">
                <div class="ob3-inspector-emblem">${renderPathwayEmblemSvg(selectedTier.tier, true, 84)}</div>
                <div class="ob3-inspector-body">
                  <div class="ob3-tier-badge">TIER ${selectedTier.tier} ${STAR} 1EDTECH OPEN BADGES 3.0 ${STAR} ${esc(selectedTier.achievementType.toUpperCase())}</div>
                  <h4 style="margin:3px 0 4px;font-family:'Cinzel',serif;font-size:1.02rem">${esc(isEn ? selectedTier.titleEn : selectedTier.titleId)}</h4>
                  <p class="muted" style="margin:0 0 8px;font-size:0.79rem;line-height:1.5">${esc(isEn ? (selectedTier.criteriaEn || selectedTier.criteria) : selectedTier.criteria)}</p>
                  <div class="ob3-inspector-chips">
                    <span class="ob3-spec-chip">✦ PNG iTXt Baked Credential</span>
                    <span class="ob3-spec-chip">✦ W3C ECDSA P-256 (ES256)</span>
                    <span class="ob3-spec-chip">✦ LinkedIn Add-to-Profile Ready</span>
                    <span class="ob3-spec-chip">✦ Offline Verifiable</span>
                  </div>
                </div>
              </div>`
            : ''
        }

        <div class="ob3-pathway-footer">
          <span>${esc(t('quiz.pathwayDidNote'))}: <code class="font-mono">did:web:mundandr.github.io:astra-naskah</code> ${STAR} <strong>ECDSA P-256 ${paren('ES256')}</strong></span>
          <a href="./did.json" target="_blank" rel="noopener" class="ob3-did-link">${esc(t('quiz.pathwayDidLink'))}</a>
        </div>
        ${local.credentialStatusMsg ? `<div class="verify-result-box is-valid" style="margin-top:8px;font-size:0.78rem">${esc(local.credentialStatusMsg)}</div>` : ''}
      </section>
    `;
  }

  function renderQuizStage() {
    const isEn = getLang() === 'en';
    const period = local.lockStatus?.period || getPeriodKeys();
    const id = local.identity;
    const bankCountStr = TOTAL_ISLAMIC_QUIZ_BANK.toLocaleString(isEn ? 'en-US' : 'id-ID');

    if (local.phase === 'lobby') {
      const locked = Boolean(local.lockStatus?.locked);
      const run = local.lockStatus?.existingRun;
      return `
        <div class="quiz-stage-card quiz-arena-panel glass">
          <div class="card-head">
            <div>
              <span class="eyebrow-pill" style="margin-bottom:4px">${esc(t('quiz.arenaEyebrow'))}</span>
              <h3 class="form-title" style="margin:0">${esc(t('quiz.arenaTitle'))} ${paren(t('quiz.arenaSub'))}</h3>
            </div>
            <span class="arena-live-counter">✦ ${bankCountStr}+ ${esc(t('quiz.arenaBankBadge'))}</span>
          </div>

          <!-- Luminous Mission Specs Bar -->
          <div class="arena-mission-strip">
            <div class="arena-mission-pill">
              <span class="mission-val">5</span>
              <span class="mission-lbl">${isEn ? 'Questions / Run' : 'Soal / Sesi'}</span>
            </div>
            <div class="arena-mission-pill">
              <span class="mission-val">20s</span>
              <span class="mission-lbl">${isEn ? 'Speed Bonus' : 'Bonus Cepat'}</span>
            </div>
            <div class="arena-mission-pill">
              <span class="mission-val">1×</span>
              <span class="mission-lbl">${isEn ? 'Official / Week' : 'Resmi / Pekan'}</span>
            </div>
            <div class="arena-mission-pill">
              <span class="mission-val">OB3</span>
              <span class="mission-lbl">${isEn ? 'Signed Award' : 'Piagam ES256'}</span>
            </div>
          </div>

          <p class="muted quiz-intro-copy" style="margin:0;font-size:0.83rem;line-height:1.6">${t('quiz.arenaIntro')}</p>

          <form id="quiz-identity-form" class="simple-grid" style="margin-top:2px">
            <div class="field">
              <label for="quiz-player-name">${esc(t('quiz.nameLabel'))} <span class="opt-tag">${esc(t('quiz.nameTag'))}</span></label>
              <input id="quiz-player-name" type="text" value="${esc(id?.fullName || '')}" placeholder="${isEn ? 'e.g. Agung Munandar' : 'cth. Agung Munandar'}" required />
            </div>
            <div class="field">
              <label for="quiz-player-birth">${esc(t('quiz.birthLabel'))} <span class="opt-tag">${esc(t('quiz.birthTag'))}</span></label>
              <input id="quiz-player-birth" type="date" value="${esc(id?.birthDate || '1998-08-24')}" required />
            </div>
            <div class="field field-span-2" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
              <div class="muted" style="font-size:0.76rem">
                ${
                  id
                    ? `${isEn ? 'Locked Player ID' : 'ID Peserta Terkunci'}: <code class="font-mono" style="color:var(--accent-sky)">${esc(id.playerId)}</code> ${STAR} ${isEn ? 'Active Week' : 'Pekan aktif'}: <strong>${esc(period.isoWeek)}</strong>`
                    : (isEn ? 'Enter your full name & birth date to unlock the official weekly run.' : 'Isi nama & tanggal lahir lalu simpan untuk membuka arena resmi.')
                }
              </div>
              <button type="submit" class="btn btn-outline-sky" style="padding:7px 14px;font-size:0.78rem">${id ? esc(t('quiz.btnUpdateId')) : esc(t('quiz.btnLockId'))}</button>
            </div>
          </form>

          ${local.errorMsg ? `<div class="error-text" style="font-size:0.8rem">${esc(local.errorMsg)}</div>` : ''}

          ${
            locked && run
              ? `<div class="verify-result-box is-valid">
                  <strong>${isEn ? `Official Run Completed for ${esc(period.isoWeek)}!` : `Sesi Resmi Pekan ${esc(period.isoWeek)} Sudah Anda Selesaikan!`}</strong><br/>
                  ${isEn ? 'Recorded score' : 'Skor tercatat'}: <strong>${run.correct_count}/5 (${run.points} ${isEn ? 'pts' : 'Poin'})</strong> ${STAR} Barcode: <code>${esc(run.award_code || 'AN-Q')}</code>.<br/>
                  <span class="muted">${isEn ? `Next official run opens in ±${period.daysUntilNextWeek} days (next Monday). Meanwhile, enjoy Free Practice Mode below!` : `Kesempatan resmi berikutnya terbuka dalam ±${period.daysUntilNextWeek} hari lagi (Senin depan). Sambil menunggu, Anda tetap bisa mengasah ilmu lewat Mode Latihan di bawah!`}</span>
                </div>`
              : ''
          }

          <div class="widget-row" style="margin-top:4px">
            <button id="btn-start-official-quiz" type="button" class="btn btn-outline-sky" disabled style="padding:11px 18px;opacity:0.65;cursor:not-allowed" title="${isEn ? 'Official ranked season opens once national curation is registered' : 'Sesi resmi berperingkat dibuka setelah pendaftaran kurasi nasional selesai'}">
              🔒 ${isEn ? 'Official Season (In Development)' : 'Sesi Resmi (Tahap Pengembangan)'}
            </button>
            <button id="btn-start-practice-quiz" type="button" class="btn btn-primary btn-sheen" style="padding:11px 22px">
              ▶ ${isEn ? 'Open Practice Simulation' : 'Buka Simulasi Latihan (Aktif)'}
            </button>
          </div>
        </div>
      `;
    }

    if (local.phase === 'playing') {
      const cur = local.questions[local.qIdx];
      const pct = Math.max(0, (local.timeLeft / QUESTION_SECONDS) * 100);
      const isTimeout = local.answered === -1;
      const isCorrect = local.answered === cur.answer;
      const cleanTopic = String(cur.topic || '').replace(/\s*&\s*Anti-Syirik/gi, ' & Iman');

      return `
        <div class="quiz-stage-card quiz-arena-panel glass">
          <div class="quiz-timer-row">
            <span class="badge ${local.isPractice ? 'badge-enhancement' : 'badge-verbatim'}">
              ${local.isPractice ? esc(t('quiz.practiceTag')) : esc(t('quiz.officialTag'))} ${STAR} ${esc(t('quiz.questionLabel'))} ${local.qIdx + 1}/${local.questions.length} ${STAR} ${esc(cleanTopic)}
            </span>
            <span id="quiz-timer-pill" class="quiz-timer-pill ${local.timeLeft <= 5 ? 'is-urgent' : ''}">⏱ ${local.timeLeft} ${esc(t('quiz.secUnit'))}</span>
          </div>
          <div class="quiz-timer-track">
            <div id="quiz-timer-fill" class="quiz-timer-fill ${local.timeLeft <= 5 ? 'is-urgent' : ''}" style="width:${pct}%"></div>
          </div>

          <h3 style="margin:6px 0 4px;font-size:1.08rem;line-height:1.45">${esc(cur.q)}</h3>

          <div class="quiz-opt-list">
            ${cur.options
              .map((opt, oi) => {
                let cls = '';
                if (local.answered !== null) {
                  if (oi === cur.answer) cls = 'opt-correct';
                  else if (oi === local.answered) cls = 'opt-wrong';
                }
                return `<button type="button" class="quiz-opt-btn ${cls}" data-arena-opt="${oi}" ${local.answered !== null ? 'disabled' : ''}>
                  <strong>${String.fromCharCode(65 + oi)}.</strong> ${esc(opt)}
                </button>`;
              })
              .join('')}
          </div>

          ${
            local.answered !== null
              ? `<div class="reader-section ${isCorrect ? 'reader-good' : 'reader-warn'}">
                  <div class="reader-label">${
                    isTimeout
                      ? (isEn ? 'Time\'s Up! Here is the right answer:' : 'Waktu Habis! Ini Jawaban yang Tepat:')
                      : isCorrect
                        ? (isEn ? `Masha Allah, Spot On! (+${100 + local.timeLeft} pts)` : `Masya Allah, Tepat! (+${100 + local.timeLeft} Poin)`)
                        : (isEn ? 'Not Quite — Here is the insight:' : 'Belum Tepat — Ini Penjelasannya:')
                  }</div>
                  <p class="reader-text">${esc(cur.explain)}</p>
                  <div style="margin-top:10px">
                    <button id="btn-arena-next" type="button" class="btn btn-primary btn-sheen">
                      ${local.qIdx + 1 < local.questions.length ? esc(t('quiz.btnNextQ')) : esc(t('quiz.btnSeeResult'))}
                    </button>
                  </div>
                </div>`
              : ''
          }
        </div>
      `;
    }

    const c = local.correctCount;
    const pts = local.lastResult?.points ?? (c * 100 + local.timeBonus);
    const code = local.lastResult?.award_code || 'MODE-LATIHAN';
    const headline = isEn
      ? (c === 5 ? 'Masha Allah! Perfect 5/5 — Brilliant!' : c >= 3 ? `Well Done! (${c}/5 Correct)` : `Keep Going! (${c}/5 Correct) — Every Step Grows Wisdom`)
      : (c === 5 ? 'Masya Allah! Sempurna 5/5 — Luar Biasa!' : c >= 3 ? `Alhamdulillah, Bagus Sekali! (${c}/5 Benar)` : c === 1 ? 'Jangan Bersedih ya — Baru Benar 1/5, Yuk Terus Belajar!' : `Tetap Semangat! (${c}/5 Benar) — Ilmu Agama Terus Tumbuh`);
    const subCopy = isEn
      ? (c === 5 ? 'Outstanding Tauhid & Islamic literacy mastery! Your speed bonus boosts your standing on the official leaderboard.' : c >= 3 ? 'Solid knowledge! Stay consistent each week to climb the 6-Month Podium & Annual Incumbent Billboard.' : 'Gentle rain helps fresh sprouts grow. Every question learned today makes you stronger next week!')
      : (c === 5 ? 'Pemahaman Tauhid dan wawasan keislaman Anda sangat cemerlang! Poin kecepatan ikut mengangkat posisi Anda di Papan Juara.' : c >= 3 ? 'Wawasan Islam Anda sudah sangat kuat. Pertahankan konsistensi tiap pekan agar menembus Podium 6 Bulanan & Billboard Petahana!' : 'Awan mendung membawa hujan yang menumbuhkan tunas baru. Setiap ilmu hari ini membuat pekan depan jauh lebih siap!');

    return `
      <div class="quiz-stage-card quiz-arena-panel glass" style="text-align:center">
        ${renderQuizResultAnimationSvg(c)}
        <h3 class="form-title" style="margin:0;font-size:1.25rem">${esc(headline)}</h3>
        <p class="muted" style="margin:0 auto;max-width:520px;font-size:0.84rem;line-height:1.55">${esc(subCopy)}</p>
        <div class="widget-row" style="justify-content:center;margin:6px 0">
          <span class="badge badge-verbatim" style="font-size:0.85rem;padding:6px 14px">${isEn ? 'Score' : 'Skor'}: ${c} / 5</span>
          <span class="badge badge-enhancement" style="font-size:0.85rem;padding:6px 14px">${isEn ? 'Total Points' : 'Total Poin'}: ${pts}</span>
          ${!local.isPractice ? `<span class="badge badge-astronomy" style="font-size:0.8rem;padding:6px 12px">Barcode: ${esc(code)}</span>` : ''}
        </div>
        <div class="widget-row" style="justify-content:center;margin-top:6px">
          ${
            !local.isPractice
              ? `<button id="btn-dl-my-run-card" type="button" class="btn btn-primary btn-sheen" ${local.signingBusy ? 'disabled' : ''}>${esc(t('quiz.dlBakedPng'))}</button>
                 <button id="btn-dl-my-run-json" type="button" class="btn btn-outline-sky" ${local.signingBusy ? 'disabled' : ''}>${esc(t('quiz.dlWalletJson'))}</button>
                 <button id="btn-add-my-run-linkedin" type="button" class="btn btn-outline-sky" ${local.signingBusy ? 'disabled' : ''}>${esc(t('quiz.addLinkedIn'))}</button>`
              : ''
          }
          <button id="btn-arena-back-lobby" type="button" class="btn btn-ghost">${esc(t('quiz.btnBackLobby'))}</button>
          <button id="btn-arena-practice-again" type="button" class="btn btn-ghost">${esc(t('quiz.btnPracticeAgain'))}</button>
        </div>
        ${local.credentialStatusMsg ? `<div class="verify-result-box is-valid" style="margin-top:8px;font-size:0.78rem">${esc(local.credentialStatusMsg)}</div>` : ''}
      </div>
    `;
  }

  function renderPodiumStage(list, periodHtml) {
    const isEn = getLang() === 'en';
    const p1 = list[0] || null;
    const p2 = list[1] || null;
    const p3 = list[2] || null;

    const pillar = (slot, row, rankNum, medal, cls) => `
      <div class="podium-pillar ${cls} ${row ? 'has-winner' : 'is-open'}">
        <div class="podium-avatar-badge">${medal}</div>
        <div class="podium-winner-name">${row ? esc(row.player_name) : (isEn ? 'Open Slot' : 'Menanti Juara')}</div>
        <div class="podium-winner-pts">${row ? `${row.total_points} pt` : (isEn ? `Rank #${rankNum}` : `Takhta #${rankNum}`)}</div>
        <div class="podium-pedestal"><span>#${rankNum}</span></div>
      </div>
    `;

    return `
      <div class="podium-stage-showcase" aria-label="Champion Podium">
        <div class="podium-pillars-row">
          ${pillar('p2', p2, 2, '🥈', 'pillar-silver')}
          ${pillar('p1', p1, 1, '👑', 'pillar-gold')}
          ${pillar('p3', p3, 3, '🥉', 'pillar-bronze')}
        </div>
        ${
          !list.length
            ? `<div class="podium-stage-caption">
                <strong>${esc(t('quiz.podiumEmptyTitle'))} ${periodHtml}</strong>
                <span>${esc(t('quiz.podiumEmptyDesc'))}</span>
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderPodiumPanel() {
    const b = local.billboards;
    const isEn = getLang() === 'en';
    const period = b?.period || getPeriodKeys();
    const list = local.boardTab === 'monthly' ? (b?.monthlyTop || []) : (b?.semesterTop || []);
    const periodHtml = local.boardTab === 'monthly'
      ? esc(formatMonthLabel(period.monthKey))
      : formatSemesterLabel(period.semesterKey);

    let bodyHtml = '';
    if (local.boardTab === 'history') {
      const hist = b?.monthlyHistory || [];
      bodyHtml = hist.length
        ? `<div class="quiz-history-grid">
            ${hist
              .map(
                (h) => `<div class="quiz-history-pill">
                  <div style="font-size:0.68rem;font-weight:800;color:var(--accent-sky)">${esc(formatMonthLabel(h.monthKey))}</div>
                  <strong style="display:block;margin:3px 0">🥇 ${esc(h.champion.player_name)}</strong>
                  <div class="muted" style="font-size:0.72rem">${h.champion.total_points} ${isEn ? 'pts' : 'poin'} ${STAR} <code>${esc(h.champion.award_code)}</code></div>
                </div>`
              )
              .join('')}
          </div>`
        : `<p class="muted" style="font-size:0.8rem">${isEn ? 'Monthly champion history will appear here automatically after players finish official rounds.' : 'Riwayat juara bulanan akan tampil otomatis setelah ada peserta yang menyelesaikan kuis resmi.'}</p>`;
    } else {
      const rowsHtml = list.length
        ? `<div class="podium-list">
            ${list
              .slice(0, 8)
              .map((row, idx) => {
                const rm = rankMeta(idx);
                const canAward = idx <= 3;
                return `<div class="podium-row ${rm.cls}">
                  <div style="min-width:0">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span class="podium-rank-tag">${rm.medal} ${rm.label}</span>
                      <strong style="font-size:0.86rem">${esc(row.player_name)}</strong>
                    </div>
                    <div class="muted" style="font-size:0.72rem;margin-top:2px">
                      ${row.weeks_played} ${isEn ? 'wk' : 'pekan'} ${STAR} ${isEn ? 'Best' : 'Terbaik'} ${row.best_correct}/5 ${STAR} <code>${esc(row.award_code)}</code>
                    </div>
                  </div>
                  <div style="text-align:right;flex-shrink:0">
                    <div style="font-family:'JetBrains Mono',monospace;font-weight:800;font-size:0.9rem;color:var(--accent-sky)">${row.total_points} pt</div>
                    ${
                      canAward
                        ? `<div style="display:flex;gap:4px;justify-content:flex-end;margin-top:3px;flex-wrap:wrap">
                            <button type="button" class="btn-micro-sync" data-podium-award-idx="${idx}" data-award-mode="png">PNG OB3</button>
                            <button type="button" class="btn-micro-sync" data-podium-award-idx="${idx}" data-award-mode="jsonld">.ob3.json</button>
                            <button type="button" class="btn-micro-sync" data-podium-award-idx="${idx}" data-award-mode="linkedin">LinkedIn</button>
                          </div>`
                        : ''
                    }
                  </div>
                </div>`;
              })
              .join('')}
          </div>`
        : '';

      bodyHtml = renderPodiumStage(list, periodHtml) + rowsHtml;
    }

    return `
      <aside class="quiz-stage-card quiz-leaderboard-panel glass" aria-label="Leaderboard">
        <div class="card-head">
          <div>
            <span class="eyebrow-pill" style="margin-bottom:4px">${esc(t('quiz.podiumEyebrow'))}</span>
            <h3 class="form-title" style="margin:0;font-size:1.04rem">${esc(t('quiz.podiumTitle'))}</h3>
          </div>
          <button id="btn-refresh-boards" type="button" class="btn btn-ghost" style="padding:5px 10px;font-size:0.72rem">${local.loadingBoards ? '...' : esc(t('quiz.btnRefresh'))}</button>
        </div>

        <div class="side-switch" style="align-self:flex-start">
          <button type="button" class="side-tab ${local.boardTab === 'semester' ? 'active' : ''}" data-board-tab="semester">${esc(t('quiz.tabSemester'))}</button>
          <button type="button" class="side-tab ${local.boardTab === 'monthly' ? 'active' : ''}" data-board-tab="monthly">${esc(t('quiz.tabMonthly'))}</button>
          <button type="button" class="side-tab ${local.boardTab === 'history' ? 'active' : ''}" data-board-tab="history">${esc(t('quiz.tabHistory'))}</button>
        </div>

        <div class="muted podium-meta-line" style="font-size:0.74rem;line-height:1.55">${esc(t('quiz.periodActive'))} <strong>${periodHtml}</strong> ${STAR} ${esc(t('quiz.podiumRewardNote'))}</div>
        ${bodyHtml}
      </aside>
    `;
  }

  function bindEvents() {
    const idForm = mountEl.querySelector('#quiz-identity-form');
    if (idForm) {
      idForm.onsubmit = async (e) => {
        e.preventDefault();
        const nm = (mountEl.querySelector('#quiz-player-name')?.value || '').trim();
        const bd = (mountEl.querySelector('#quiz-player-birth')?.value || '').trim();
        const saved = savePlayerIdentity(nm, bd);
        if (!saved) {
          local.errorMsg = getLang() === 'en'
            ? 'Please enter a valid Full Name (min 2 chars) and Birth Date.'
            : 'Mohon isi Nama Lengkap (min. 2 huruf) dan Tanggal Lahir yang valid.';
          render();
          return;
        }
        local.identity = saved;
        local.errorMsg = '';
        await refreshState();
      };
    }

    mountEl.querySelectorAll('[data-inspect-tier]').forEach((btn) => {
      btn.onclick = () => {
        const tid = btn.dataset.inspectTier;
        local.selectedTierId = local.selectedTierId === tid ? null : tid;
        render();
      };
    });

    mountEl.querySelector('#btn-start-official-quiz')?.addEventListener('click', () => startRun(false));
    mountEl.querySelector('#btn-start-practice-quiz')?.addEventListener('click', () => startRun(true));
    mountEl.querySelector('#btn-refresh-boards')?.addEventListener('click', () => refreshState());

    mountEl.querySelectorAll('[data-board-tab]').forEach((btn) => {
      btn.onclick = () => {
        local.boardTab = btn.dataset.boardTab;
        render();
      };
    });

    mountEl.querySelectorAll('[data-arena-opt]').forEach((btn) => {
      btn.onclick = () => {
        if (local.answered !== null) return;
        clearTimer();
        const chosen = Number(btn.dataset.arenaOpt);
        local.answered = chosen;
        const cur = local.questions[local.qIdx];
        if (chosen === cur.answer) {
          local.correctCount += 1;
          local.timeBonus += Math.max(0, local.timeLeft);
        }
        render();
      };
    });

    mountEl.querySelector('#btn-arena-next')?.addEventListener('click', () => {
      if (local.qIdx + 1 < local.questions.length) {
        local.qIdx += 1;
        local.answered = null;
        render();
        startQuestionTimer();
      } else {
        finishRun();
      }
    });

    mountEl.querySelector('#btn-arena-back-lobby')?.addEventListener('click', () => {
      local.phase = 'lobby';
      render();
    });
    mountEl.querySelector('#btn-arena-practice-again')?.addEventListener('click', () => startRun(true));

    const getMyRunPayload = () => {
      if (!local.lastResult || !local.identity) return null;
      const period = getPeriodKeys();
      return {
        rankLabel: local.correctCount === 5 ? 'SEMPURNA 5/5 PEKANAN' : `CAPAIAN ${local.correctCount}/5 PEKANAN`,
        playerName: local.identity.fullName,
        periodLabel: `Pekan ${period.isoWeek} (${formatMonthLabel(period.monthKey)})`,
        achievedDate: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        points: local.lastResult.points,
        awardCode: local.lastResult.award_code,
      };
    };
    mountEl.querySelector('#btn-dl-my-run-card')?.addEventListener('click', () => { const p = getMyRunPayload(); if (p) downloadAwardCard({ ...p, mode: 'png' }); });
    mountEl.querySelector('#btn-dl-my-run-json')?.addEventListener('click', () => { const p = getMyRunPayload(); if (p) downloadAwardCard({ ...p, mode: 'jsonld' }); });
    mountEl.querySelector('#btn-add-my-run-linkedin')?.addEventListener('click', () => { const p = getMyRunPayload(); if (p) downloadAwardCard({ ...p, mode: 'linkedin' }); });

    mountEl.querySelector('[data-dl-award="incumbent"]')?.addEventListener('click', () => {
      const inc = local.billboards?.annualIncumbent || local.billboards?.semesterIncumbent;
      if (!inc) return;
      downloadAwardCard({
        rankLabel: `PETAHANA JUARA 1 (${local.billboards.period.yearNum})`,
        playerName: inc.player_name,
        periodLabel: `Grand Billboard Petahana ${local.billboards.period.yearNum}`,
        achievedDate: new Date(inc.last_played_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        points: inc.total_points,
        awardCode: inc.award_code,
        mode: 'png',
      });
    });

    mountEl.querySelector('[data-dl-award="monthly1"]')?.addEventListener('click', () => {
      const mon = local.billboards?.monthlyChampion;
      if (!mon) return;
      downloadAwardCard({
        rankLabel: 'JUARA 1 BULANAN',
        playerName: mon.player_name,
        periodLabel: formatMonthLabel(mon.wonPeriodKey || local.billboards.period.monthKey),
        achievedDate: new Date(mon.last_played_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
        points: mon.total_points,
        awardCode: mon.award_code,
        mode: 'png',
      });
    });

    mountEl.querySelectorAll('[data-podium-award-idx]').forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.dataset.podiumAwardIdx);
        const mode = btn.dataset.awardMode || 'png';
        const list = local.boardTab === 'monthly' ? (local.billboards?.monthlyTop || []) : (local.billboards?.semesterTop || []);
        const row = list[idx];
        if (!row) return;
        const periodLabel = local.boardTab === 'monthly'
          ? formatMonthLabel(local.billboards.period.monthKey)
          : formatSemesterPlain(local.billboards.period.semesterKey);
        downloadAwardCard({
          rankLabel: rankMeta(idx).label.toUpperCase(),
          playerName: row.player_name,
          periodLabel,
          achievedDate: new Date(row.last_played_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
          points: row.total_points,
          awardCode: row.award_code,
          mode,
        });
      };
    });
  }

  function render() {
    if (!mountEl) return;
    const isEn = getLang() === 'en';
    const isSimPlaying = local.phase === 'playing' || local.phase === 'result';
    mountEl.innerHTML = `
      <div class="quiz-arena-shell quiz-dev-stage">
        ${
          !isSimPlaying
            ? `<div class="quiz-dev-watermark" aria-hidden="true">
                 <span>${isEn ? 'IN DEVELOPMENT ✦ PREVIEW' : 'SEDANG DIKEMBANGKAN'}</span>
                 <span>${isEn ? 'SIMULATION OPEN BELOW' : 'PRATINJAU & SIMULASI'}</span>
                 <span>${isEn ? 'IN DEVELOPMENT ✦ PREVIEW' : 'SEDANG DIKEMBANGKAN'}</span>
               </div>`
            : ''
        }
        <div class="quiz-dev-banner glass">
          <span class="quiz-dev-dot" aria-hidden="true"></span>
          <div style="flex:1;min-width:0">
            <strong>${isEn ? 'Development Preview — Official Leaderboard Paused Pending Curation' : 'Tahap Pengembangan — Sesi Resmi & Papan Juara Ditangguhkan Sementara'}</strong>
            <div class="muted" style="font-size:0.76rem;margin-top:2px;line-height:1.45">${isEn
              ? 'You may scroll freely to preview the arena and click <strong>Try Simulation</strong> below. Digital badges use the international open technical format (1EdTech Open Badges 3.0 / W3C ES256); national institutional curation will be pursued separately.'
              : 'Anda dapat menggulir bebas untuk melihat pratinjau tampilan dan membuka <strong>Simulasi Latihan</strong> di bawah. Piagam menggunakan format standar teknis internasional (<em class="en-term">1EdTech Open Badges 3.0</em> / <em class="en-term">W3C ES256</em>), sedangkan pengajuan kurasi resmi nasional sedang disiapkan.'}</div>
          </div>
          ${
            !isSimPlaying
              ? `<button id="btn-dev-quick-sim" type="button" class="btn btn-primary btn-sheen" style="padding:8px 14px;font-size:0.76rem;white-space:nowrap">▶ ${isEn ? 'Try Simulation' : 'Coba Simulasi'}</button>`
              : ''
          }
        </div>
        ${renderBillboardHeader()}
        ${renderPathwayStrip()}
        <div class="quiz-main-grid">
          ${renderQuizStage()}
          ${renderPodiumPanel()}
        </div>
      </div>
    `;
    bindEvents();
    mountEl.querySelector('#btn-dev-quick-sim')?.addEventListener('click', () => startRun(true));
  }

  return {
    mount() {
      render();
      refreshState();
    },
    refreshLanguage() {
      render();
    },
    destroy() {
      clearTimer();
    },
  };
}
