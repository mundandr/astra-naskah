// Interactive 12-Month Hijri Calendar + 4-Mazhab Printable Fasting / Imsakiyah & 5-Time Prayer Modal UI
// Supports 514 Kab/Kota Indonesia + 1,966 Sumatera Kecamatans (incl. 21 Kec. Kota Medan) + 6,500 Aceh Desa/Gampong!

import { getLiveClockSnapshot } from './calendar.js';
import {
  loadIndonesiaRegions,
  loadGranularSumateraAceh,
  getAllRegencies,
  getNearbyPeerLocations,
  findAnyLocationById,
  searchAllLocations,
} from './indonesia-regions.js';
import {
  HIJRI_MONTHS_12,
  FOUR_MAZHABS,
  CALC_METHODS,
  RAMADAN_FRAME_STYLES,
  POSTER_THEME_DESIGNS,
  resolvePosterDesign,
  resolveYearlyHijriCover,
  getStabiloLegendText,
  formatHijriGregorianSpan,
  formatHijriYearGregSpan,
  buildHijriYear12Months,
  computeDailyPrayerTimes,
  computeSurroundingCityOffsets,
  fetchHijriMonthScheduleOnline,
  triggerImsakiyahPdfPrint,
  exportImsakiyahAsPng,
} from '../plugins/hijri-imsakiyah/index.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatCityDisplayValue(city) {
  const tzLbl = city.tz === 7 ? 'WIB' : city.tz === 8 ? 'WITA' : city.tz === 9 ? 'WIT' : `UTC${city.tz >= 0 ? '+' : ''}${city.tz}`;
  return `${city.name} (${tzLbl})`;
}

export function createHijriCalendarController(bodyEl, { getActiveCity, onCityChanged } = {}) {
  const todaySnap = getLiveClockSnapshot(new Date());
  const local = {
    tab: 'calendar12', // 'calendar12' | 'imsakiyah'
    hijriYear: todaySnap.cal.hijri.year || 1448,
    hijriMonth: todaySnap.cal.hijri.month || 9,
    selectedIsoDay: todaySnap.isoDate,
    mazhabId: 'syafii',
    methodId: 20,
    frameStyleId: 'lentera-ramadan',
    posterDesignId: 'auto',
    cityOverride: null,
    schedule: null,
    loadingSchedule: false,
    exportingPng: false,
  };

  function getCity() {
    if (local.cityOverride) return local.cityOverride;
    if (typeof getActiveCity === 'function') {
      const c = getActiveCity();
      if (c && Number.isFinite(Number(c.lat))) return c;
    }
    return {
      id: '',
      isDefaultFallback: true,
      name: 'Indonesia Barat (Standar WIB)',
      shortName: 'Standar WIB',
      provinceName: '',
      lat: -6.2088,
      lon: 106.8456,
      tz: 7,
    };
  }

  async function ensureScheduleLoaded(forceMonth = null) {
    if (forceMonth != null) local.hijriMonth = forceMonth;
    local.loadingSchedule = true;
    render();
    await Promise.all([loadIndonesiaRegions(), loadGranularSumateraAceh()]);
    const city = getCity();
    local.schedule = await fetchHijriMonthScheduleOnline({
      hijriYear: local.hijriYear,
      hijriMonth: local.hijriMonth,
      city,
      mazhabId: local.mazhabId,
      methodId: local.methodId,
    });
    local.loadingSchedule = false;
    render();
  }

  function renderMazhabControls(city) {
    const mz = FOUR_MAZHABS[local.mazhabId] || FOUR_MAZHABS.syafii;
    const cm = CALC_METHODS[Number(local.methodId)] || CALC_METHODS[20];
    const activeVal = city.isDefaultFallback ? '' : formatCityDisplayValue(city);
    return `
      <div class="hcal-controls-card">
        <div class="hcal-control-row">
          <div class="hcal-field">
            <label>Pilih 4 Mazhab (Fikih Waktu Shalat &amp; Puasa)</label>
            <div class="hcal-mazhab-pills" role="radiogroup" aria-label="Pilih Mazhab">
              ${Object.values(FOUR_MAZHABS)
                .map(
                  (m) => `<button type="button" class="hcal-mz-btn ${local.mazhabId === m.id ? 'active' : ''}" data-hcal-mazhab="${m.id}">
                    <strong>${esc(m.name)}</strong>
                    <span>${m.asrFactor === 2 ? 'Ashar 2×' : 'Ashar 1×'}</span>
                  </button>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="hcal-two-controls">
          <div class="hcal-field">
            <label for="hcal-city-search">Titik Lokasi Akurat (514 Kab/Kota ✦ Kec. Sumatera &amp; Medan ✦ 6.500 Desa Aceh)</label>
            <div class="live-suggest-wrap has-inline-clear">
              <input id="hcal-city-search" type="text" value="${esc(activeVal)}" data-committed="${esc(activeVal)}" placeholder="Langsung ketik desa Aceh, kecamatan Sumatera, atau kab/kota..." autocomplete="off" spellcheck="false" />
              ${activeVal ? `<button id="btn-hcal-clear-city" type="button" class="input-inline-clear" aria-label="Bersihkan lokasi" title="Bersihkan & ganti lokasi lain">✕</button>` : ''}
              <div id="hcal-city-dropdown" class="live-suggest-menu hidden" role="listbox"></div>
            </div>
            ${city.isDefaultFallback ? `<div class="hcal-active-loc-row"><span class="hcal-active-loc-pill is-unset">✦ Belum memilih lokasi — sementara memakai acuan WIB</span></div>` : ''}
          </div>
          <div class="hcal-field">
            <label for="hcal-method-select">Standar Sudut Falak &amp; Ihtiyat</label>
            <select id="hcal-method-select">
              ${Object.values(CALC_METHODS)
                .map((m) => `<option value="${m.id}" ${Number(local.methodId) === m.id ? 'selected' : ''}>${esc(m.label)}</option>`)
                .join('')}
            </select>
          </div>
        </div>

        <div class="hcal-mazhab-note">
          <div class="hcal-kaidah-hanging">
            <svg viewBox="0 0 18 18" width="15" height="15" class="hcal-scales-svg" aria-hidden="true"><path d="M9 2v13M5 15h8M3 5.5h12M3 5.5l-1.5 4h3L3 5.5Zm12 0l-1.5 4h3L15 5.5Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <div class="hcal-kaidah-copy"><strong>Kaidah ${esc(mz.name)}:</strong> ${esc(mz.asrRule)} ${esc(mz.ishaRule)} ${esc(mz.fastingNote)}</div>
          </div>
          <div class="hcal-mabims-sub">✦ Standar Falak Aktif: <strong>${esc(cm.label)}</strong> ✦ Titik GPS: <span class="font-mono">${Number(city.lat).toFixed(4)}°, ${Number(city.lon).toFixed(4)}°</span></div>
        </div>
      </div>
    `;
  }

  function renderCalendar12Tab(yearData, city) {
    const activeMonth = yearData.months[(local.hijriMonth - 1) % 12];
    const firstWeekday = activeMonth.days[0]?.weekdayIdx || 0;
    const blanks = Array.from({ length: firstWeekday }, () => '<div class="hcal-cell is-blank"></div>').join('');
    const todayIso = getLiveClockSnapshot(new Date()).isoDate;

    const dayObj = activeMonth.days.find((d) => d.isoDate === local.selectedIsoDay) || activeMonth.days[0];
    const dayTimes = dayObj
      ? computeDailyPrayerTimes({
          isoDate: dayObj.isoDate,
          lat: city.lat,
          lon: city.lon,
          tz: city.tz,
          mazhabId: local.mazhabId,
          methodId: local.methodId,
          isRamadan: activeMonth.num === 9,
        })
      : null;

    const cellsHtml = activeMonth.days
      .map((d) => {
        const isToday = d.isoDate === todayIso;
        const isSel = dayObj && d.isoDate === dayObj.isoDate;
        const kindCls = d.fasting.kind !== 'none' ? `kind-${d.fasting.kind}` : '';
        const badgeTxt = d.fasting.tags[0]?.label || '';
        return `<button type="button" class="hcal-cell ${kindCls} ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" data-hcal-day="${esc(d.isoDate)}">
          <div class="hcal-cell-top">
            <strong class="hcal-hnum">${d.hijriDay}</strong>
            <span class="hcal-gdate">${d.gregDay} ${esc(d.gregMonthShort)}</span>
          </div>
          ${badgeTxt ? `<span class="hcal-fast-dot ${esc(d.fasting.tags[0].cls)}">${esc(badgeTxt.replace('Puasa ', '').replace('Sunnah ', ''))}</span>` : ''}
        </button>`;
      })
      .join('');

    return `
      <div class="hcal-months-strip" role="tablist" aria-label="12 Bulan Hijriah">
        ${yearData.months
          .map((m) => {
            const firstD = m.days[0];
            const lastD = m.days[m.days.length - 1];
            const gSpanShort = firstD && lastD
              ? (firstD.gregYear === lastD.gregYear
                ? `${firstD.gregMonthShort}–${lastD.gregMonthShort} ${firstD.gregYear}`
                : `${firstD.gregMonthShort} '${String(firstD.gregYear).slice(-2)}–${lastD.gregMonthShort} '${String(lastD.gregYear).slice(-2)}`)
              : '';
            return `<button type="button" class="hcal-month-chip ${m.num === activeMonth.num ? 'active' : ''} ${m.num === 9 ? 'is-ramadan' : ''}" data-hcal-month="${m.num}">
              <span class="font-mono">${String(m.num).padStart(2, '0')} ✦ ${esc(gSpanShort)}</span>
              <strong>${esc(m.name)}</strong>
              <span class="font-jawi hcal-m-ar">${esc(m.ar)}</span>
            </button>`;
          })
          .join('')}
      </div>

      <div class="hcal-month-head">
        <div>
          <h4 style="margin:0;font-family:'Cinzel',serif;font-size:1.05rem">${esc(activeMonth.name)} ${yearData.hijriYear} H <span class="hcal-greg-badge">${esc(formatHijriGregorianSpan(activeMonth.days))}</span> <span class="font-jawi" style="margin-left:6px">${esc(activeMonth.ar)}</span></h4>
          <div class="muted" style="font-size:0.76rem">${esc(activeMonth.theme)}</div>
        </div>
        <button id="btn-jump-imsakiyah" type="button" class="btn btn-primary" style="padding:7px 14px;font-size:0.76rem">
          ✦ Buka Jadwal Puasa &amp; Cetak Imsakiyah (${esc(activeMonth.name)})
        </button>
      </div>

      <div class="hcal-legend-row">
        <span class="hcal-leg"><i class="dot-wajib"></i> Ramadan Wajib</span>
        <span class="hcal-leg"><i class="dot-utama"></i> Sunnah Utama (Arafah/Asyura/Syawal)</span>
        <span class="hcal-leg"><i class="dot-bidh"></i> Ayyamul Bidh (13–15)</span>
        <span class="hcal-leg"><i class="dot-sk"></i> Senin–Kamis</span>
        <span class="hcal-leg"><i class="dot-haram"></i> Hari Raya / Tasyrik</span>
      </div>

      <div class="hcal-weekdays-row">
        <span>Ahad</span><span>Senin</span><span>Selasa</span><span>Rabu</span><span>Kamis</span><span>Jum’at</span><span>Sabtu</span>
      </div>
      <div class="hcal-grid">${blanks}${cellsHtml}</div>

      ${
        dayObj && dayTimes
          ? `<div class="hcal-day-times-card">
              <div class="hcal-day-times-head">
                <div>
                  <strong>${dayObj.hijriDay} ${esc(activeMonth.name)} ${yearData.hijriYear} H</strong>
                  <span class="muted" style="margin-left:6px">✦ ${esc(dayObj.weekdayName)}, ${dayObj.gregDay} ${esc(dayObj.gregMonthShort)} ${dayObj.gregYear}</span>
                </div>
                <span class="badge badge-verbatim">${esc(FOUR_MAZHABS[local.mazhabId].name)} ✦ ${esc(city.shortName || city.name)}</span>
              </div>
              ${
                dayObj.fasting.tags.length
                  ? `<div class="hcal-day-tags">${dayObj.fasting.tags.map((tg) => `<span class="hcal-fast-pill ${esc(tg.cls)}">${esc(tg.label)}</span>`).join('')}</div>`
                  : ''
              }
              <div class="hcal-8times-grid">
                <div class="htime-box is-imsak"><span>Imsak</span><strong class="font-mono">${dayTimes.imsak}</strong></div>
                <div class="htime-box is-subuh"><span>Subuh</span><strong class="font-mono">${dayTimes.subuh}</strong></div>
                <div class="htime-box is-syuruq"><span>Syuruq</span><strong class="font-mono">${dayTimes.syuruq}</strong></div>
                <div class="htime-box is-dhuha"><span>Dhuha</span><strong class="font-mono">${dayTimes.dhuha}</strong></div>
                <div class="htime-box is-dzuhur"><span>Dzuhur</span><strong class="font-mono">${dayTimes.dzuhur}</strong></div>
                <div class="htime-box is-ashar"><span>Ashar</span><strong class="font-mono">${dayTimes.ashar}</strong></div>
                <div class="htime-box is-maghrib"><span>Maghrib (Buka)</span><strong class="font-mono">${dayTimes.maghrib}</strong></div>
                <div class="htime-box is-isya"><span>Isya</span><strong class="font-mono">${dayTimes.isya}</strong></div>
              </div>
            </div>`
          : ''
      }
    `;
  }

  function renderImsakiyahTab(city) {
    const sch = local.schedule;
    const isRamadan = local.hijriMonth === 9;
    const monthMeta = HIJRI_MONTHS_12[(local.hijriMonth - 1) % 12];
    const sampleDate = sch?.rows?.[0]?.isoDate || '2026-03-01';
    const peerInfo = getNearbyPeerLocations(city, 10);
    const offsets = computeSurroundingCityOffsets({
      refCity: city,
      allRegencies: getAllRegencies(),
      peerLocations: peerInfo.list,
      isoDate: sampleDate,
      mazhabId: local.mazhabId,
      methodId: local.methodId,
      maxCities: 10,
    });
    const gregSpanLabel = sch?.rows?.length ? formatHijriGregorianSpan(sch.rows) : '';

    const rowsHtml = sch?.rows?.length
      ? sch.rows
          .map((r) => {
            const hi = (isRamadan && (r.hijriDay === 1 || r.hijriDay === 17 || (r.hijriDay >= 21 && r.hijriDay % 2 === 1))) || (!isRamadan && r.fasting.kind === 'sunnah-utama');
            return `<tr class="${hi ? 'hcal-row-hi' : ''}">
              <td class="font-mono"><strong>${r.hijriDay}</strong></td>
              <td style="text-align:left;white-space:nowrap">${hi ? '<mark class="hcal-stabilo">' : ''}${esc(r.weekdayShort)}, ${r.gregDay} ${esc(r.gregMonthShort)} ${r.gregYear}${hi ? '</mark>' : ''}${!isRamadan && r.fasting.tags[0] ? ` <span class="hcal-mini-tag">${esc(r.fasting.tags[0].label.replace('Puasa ', ''))}</span>` : ''}</td>
              <td class="font-mono hcol-imsak"><strong>${esc(r.imsak)}</strong></td>
              <td class="font-mono hcol-subuh"><strong>${esc(r.subuh)}</strong></td>
              <td class="font-mono hcol-syuruq">${esc(r.syuruq)}</td>
              <td class="font-mono hcol-dhuha">${esc(r.dhuha)}</td>
              <td class="font-mono hcol-dzuhur"><strong>${esc(r.dzuhur)}</strong></td>
              <td class="font-mono hcol-ashar"><strong>${esc(r.ashar)}</strong></td>
              <td class="font-mono hcol-maghrib"><strong>${esc(r.maghrib)}</strong></td>
              <td class="font-mono hcol-isya"><strong>${esc(r.isya)}</strong></td>
            </tr>`;
          })
          .join('')
      : `<tr><td colspan="10" class="muted" style="padding:18px;text-align:center">${local.loadingSchedule ? 'Menghitung & menyinkronkan jadwal online Aladhan...' : 'Memuat jadwal...'}</td></tr>`;

    const activeCover = resolvePosterDesign(local.posterDesignId, local.hijriYear);
    return `
      <div class="hcal-imsak-toolbar">
        <div class="hcal-imsak-pickers">
          <button type="button" class="btn ${isRamadan ? 'btn-primary' : 'btn-outline-sky'}" id="btn-pick-ramadan" style="padding:6px 12px;font-size:0.75rem">🌙 Ramadan ${local.hijriYear} H${isRamadan && sch?.rows?.length ? ` (${sch.rows.length} Hari)` : ''}</button>
          <div class="hcal-month-spotlight" title="Pastikan bulan Hijriah sudah sesuai sebelum cetak PDF atau unduh PNG!">
            <span class="hcal-month-attn-badge">✦ Pilih Bulan</span>
            <select id="hcal-imsak-month-sel" class="hcal-month-select-anim" aria-label="Pilih Bulan Hijriah Sebelum Cetak">
              ${HIJRI_MONTHS_12.map((m) => `<option value="${m.num}" ${m.num === local.hijriMonth ? 'selected' : ''}>${m.num}. ${esc(m.name)} ${local.hijriYear} H</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="hcal-export-btns">
          <button id="btn-hcal-print-pdf" type="button" class="btn btn-primary" ${!sch ? 'disabled' : ''} style="padding:7px 14px;font-size:0.76rem">🖨 Cetak / Simpan PDF (A4)</button>
          <button id="btn-hcal-export-png" type="button" class="btn btn-outline-sky" ${!sch || local.exportingPng ? 'disabled' : ''} style="padding:7px 14px;font-size:0.76rem">${local.exportingPng ? 'Menyusun Poster...' : '🖼 Unduh Poster PNG'}</button>
        </div>
      </div>

      <div class="hcal-frame-row" role="radiogroup" aria-label="Pilih 5 Desain Latar Poster Tahun Ini">
        <span class="hcal-frame-lbl">✦ 5 Latar Poster:</span>
        <button type="button" class="hcal-frame-pill ${local.posterDesignId === 'auto' ? 'active' : ''}" data-hcal-poster="auto" title="Mengikuti edisi tahun Hijriah otomatis">Otomatis (${local.hijriYear} H)</button>
        ${POSTER_THEME_DESIGNS.map(
          (pd) => `<button type="button" class="hcal-frame-pill ${local.posterDesignId === pd.id ? 'active' : ''}" data-hcal-poster="${esc(pd.id)}" title="${esc(pd.title)} (Tanpa Bingkai Ganda)">${esc(pd.shortName)}</button>`
        ).join('')}
      </div>

      <div class="hcal-frame-row" role="radiogroup" aria-label="Pilih Bingkai Poster Ramadan & Imsakiyah">
        <span class="hcal-frame-lbl">✦ Bingkai Poster:</span>
        ${RAMADAN_FRAME_STYLES.map(
          (fr) => `<button type="button" class="hcal-frame-pill ${local.frameStyleId === fr.id ? 'active' : ''}" data-hcal-frame="${esc(fr.id)}" title="${esc(fr.desc)}">${esc(fr.name)}</button>`
        ).join('')}
      </div>

      ${
        sch
          ? `<div class="hcal-sync-ribbon ${sch.syncedOnline ? 'is-online' : ''}">
              <span>${sch.syncedOnline ? '✓ Tersinkron Online' : '✦ Hisab Presisi Offline'}</span>
              <span>${esc(sch.sourceLabel)}</span>
            </div>`
          : ''
      }

      <div class="table-scroll hcal-table-wrap">
        <table class="data-table hcal-table">
          <thead>
            <tr>
              <th>${isRamadan ? 'Ram.' : 'Hjr'}</th>
              <th style="text-align:left">Hari &amp; Masehi</th>
              <th>Imsak</th>
              <th>Subuh</th>
              <th>Syuruq</th>
              <th>Dhuha</th>
              <th>Dzuhur</th>
              <th>Ashar</th>
              <th>Maghrib</th>
              <th>Isya</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div class="hcal-stabilo-legend">
        <span class="hcal-stabilo-swatch"></span>
        <span class="hcal-stabilo-copy">${esc(getStabiloLegendText(local.hijriMonth))}</span>
      </div>

      ${
        offsets.length
          ? `<div class="hcal-offsets-panel">
              <div class="hcal-offsets-head">
                <strong>✦ Koreksi Titik Lokasi ${esc(peerInfo.scopeTitle)} (± Menit dari ${esc(city.shortName || city.name)})</strong>
                <span class="muted" style="font-size:0.7rem">Dihitung dari selisih bujur astronomis (4 mnt / 1°) &amp; lintang harian${gregSpanLabel ? ` ✦ ${esc(gregSpanLabel)}` : ''}</span>
              </div>
              <div class="hcal-offsets-grid">
                ${offsets
                  .map(
                    (o) => `<div class="hcal-offset-chip">
                      <strong>${esc(o.name)}</strong>
                      <span class="font-mono hcal-offset-val">${esc(o.summaryLabel)}</span>
                      <span class="muted" style="font-size:0.65rem">Subuh ${o.sampleSubuh} ✦ Buka ${o.sampleMaghrib}</span>
                    </div>`
                  )
                  .join('')}
              </div>
            </div>`
          : ''
      }

      <div class="muted" style="font-size:0.72rem;line-height:1.5;text-align:justify">
        <strong>Catatan Resmi:</strong> Jadwal ${esc(monthMeta.name)} ${local.hijriYear} H memakai desain latar tanpa bingkai ganda <strong>${esc(activeCover.title)}</strong>. Penetapan resmi 1 Ramadan, 1 Syawal &amp; 1 Dzulhijjah di Indonesia tetap mengikuti Sidang Isbat Kemenag RI (kriteria Neo-MABIMS tinggi hilal ≥ 3° &amp; elongasi ≥ 6,4°).
      </div>
    `;
  }

  function render() {
    if (!bodyEl) return;
    const city = getCity();
    const yearData = buildHijriYear12Months(local.hijriYear);
    const cover = resolvePosterDesign(local.posterDesignId, local.hijriYear);
    const gregYrSpan = formatHijriYearGregSpan(yearData);

    bodyEl.innerHTML = `
      <div class="hcal-shell">
        <div class="hcal-cover-hero" style="background-image:url('${esc(cover.file)}')">
          <div class="hcal-cover-scrim"></div>
          <div class="hcal-cover-inner">
            <div>
              <span class="hcal-cover-kicker">SAMPUL EDISI ${local.hijriYear} H (${esc(gregYrSpan)}) ✦ ${esc(cover.title.toUpperCase())}</span>
              <h4 class="hcal-cover-title">Kalender Hijriah ${local.hijriYear} H / ${esc(gregYrSpan)} &amp; Imsakiyah 4 Mazhab</h4>
              <div class="hcal-cover-sub">Setiap tahun Hijriah memiliki sampul artistik tersendiri + logo Astra Naskah &amp; AutoTutor.pro saat dicetak ke PDF / PNG.</div>
            </div>
            <div class="hcal-year-stepper">
              <button id="btn-hcal-prev-yr" type="button" class="btn btn-ghost hcal-yr-btn" title="Tahun Hijriah Sebelumnya">◀</button>
              <span class="font-mono hcal-yr-val">${local.hijriYear} H <small style="display:block;font-size:0.64rem;opacity:0.86">${esc(gregYrSpan)}</small></span>
              <button id="btn-hcal-next-yr" type="button" class="btn btn-ghost hcal-yr-btn" title="Tahun Hijriah Berikutnya">▶</button>
            </div>
          </div>
        </div>

        <div class="hcal-main-tabs">
          <div class="side-switch" role="tablist">
            <button type="button" class="side-tab ${local.tab === 'calendar12' ? 'active' : ''}" data-hcal-tab="calendar12">📅 Kalender 12 Bulan &amp; Puasa Sunnah</button>
            <button type="button" class="side-tab ${local.tab === 'imsakiyah' ? 'active' : ''}" data-hcal-tab="imsakiyah">🌙 Jadwal Puasa &amp; Imsakiyah (Cetak PDF/PNG)</button>
          </div>
        </div>

        ${renderMazhabControls(city)}

        ${local.tab === 'calendar12' ? renderCalendar12Tab(yearData, city) : renderImsakiyahTab(city)}
      </div>
    `;

    bindEvents(city);
  }

  function bindEvents(city) {
    bodyEl.querySelector('#btn-hcal-prev-yr')?.addEventListener('click', () => {
      local.hijriYear = Math.max(1440, local.hijriYear - 1);
      if (local.tab === 'imsakiyah') ensureScheduleLoaded();
      else render();
    });
    bodyEl.querySelector('#btn-hcal-next-yr')?.addEventListener('click', () => {
      local.hijriYear = Math.min(1465, local.hijriYear + 1);
      if (local.tab === 'imsakiyah') ensureScheduleLoaded();
      else render();
    });

    bodyEl.querySelectorAll('[data-hcal-tab]').forEach((btn) => {
      btn.onclick = () => {
        local.tab = btn.dataset.hcalTab;
        if (local.tab === 'imsakiyah') {
          ensureScheduleLoaded(local.hijriMonth === 9 ? 9 : 9);
        } else {
          render();
        }
      };
    });

    bodyEl.querySelector('#btn-jump-imsakiyah')?.addEventListener('click', () => {
      local.tab = 'imsakiyah';
      ensureScheduleLoaded(local.hijriMonth);
    });

    bodyEl.querySelectorAll('[data-hcal-mazhab]').forEach((btn) => {
      btn.onclick = () => {
        local.mazhabId = btn.dataset.hcalMazhab;
        const mz = FOUR_MAZHABS[local.mazhabId];
        if (mz) local.methodId = mz.defaultMethodId;
        if (local.tab === 'imsakiyah') ensureScheduleLoaded();
        else render();
      };
    });

    bodyEl.querySelector('#hcal-method-select')?.addEventListener('change', (e) => {
      local.methodId = Number(e.target.value) || 20;
      if (local.tab === 'imsakiyah') ensureScheduleLoaded();
      else render();
    });

    bodyEl.querySelectorAll('[data-hcal-month]').forEach((btn) => {
      btn.onclick = () => {
        local.hijriMonth = Number(btn.dataset.hcalMonth);
        render();
      };
    });

    bodyEl.querySelectorAll('[data-hcal-day]').forEach((btn) => {
      btn.onclick = () => {
        local.selectedIsoDay = btn.dataset.hcalDay;
        render();
      };
    });

    bodyEl.querySelector('#btn-pick-ramadan')?.addEventListener('click', () => {
      ensureScheduleLoaded(9);
    });
    bodyEl.querySelector('#hcal-imsak-month-sel')?.addEventListener('change', (e) => {
      ensureScheduleLoaded(Number(e.target.value) || 9);
    });

    bodyEl.querySelectorAll('[data-hcal-poster]').forEach((btn) => {
      btn.onclick = () => {
        local.posterDesignId = btn.dataset.hcalPoster || 'auto';
        render();
      };
    });

    bodyEl.querySelectorAll('[data-hcal-frame]').forEach((btn) => {
      btn.onclick = () => {
        local.frameStyleId = btn.dataset.hcalFrame || 'lentera-ramadan';
        render();
      };
    });

    bodyEl.querySelector('#btn-hcal-print-pdf')?.addEventListener('click', () => {
      if (!local.schedule) return;
      const peerInfo = getNearbyPeerLocations(city, 10);
      const offsets = computeSurroundingCityOffsets({
        refCity: city,
        allRegencies: getAllRegencies(),
        peerLocations: peerInfo.list,
        isoDate: local.schedule.rows[0]?.isoDate || '2026-03-01',
        mazhabId: local.mazhabId,
        methodId: local.methodId,
        maxCities: 10,
      });
      triggerImsakiyahPdfPrint(local.schedule, offsets, { offsetScopeTitle: peerInfo.scopeTitle, frameStyleId: local.frameStyleId, posterDesignId: local.posterDesignId });
    });

    bodyEl.querySelector('#btn-hcal-export-png')?.addEventListener('click', async () => {
      if (!local.schedule || local.exportingPng) return;
      local.exportingPng = true;
      render();
      const peerInfo = getNearbyPeerLocations(city, 10);
      const offsets = computeSurroundingCityOffsets({
        refCity: city,
        allRegencies: getAllRegencies(),
        peerLocations: peerInfo.list,
        isoDate: local.schedule.rows[0]?.isoDate || '2026-03-01',
        mazhabId: local.mazhabId,
        methodId: local.methodId,
        maxCities: 10,
      });
      await exportImsakiyahAsPng(local.schedule, offsets, { offsetScopeTitle: peerInfo.scopeTitle, frameStyleId: local.frameStyleId, posterDesignId: local.posterDesignId });
      local.exportingPng = false;
      render();
    });

    // Active-In-Box Instant Search Input (Empty until picked; displays picked location inside box + 1-click ✕ & auto-select!)
    const cityInp = bodyEl.querySelector('#hcal-city-search');
    const cityDrop = bodyEl.querySelector('#hcal-city-dropdown');
    const clearCityBtn = bodyEl.querySelector('#btn-hcal-clear-city');
    if (clearCityBtn) {
      clearCityBtn.onclick = () => {
        local.cityOverride = {
          id: '',
          isDefaultFallback: true,
          name: 'Indonesia Barat (Standar WIB)',
          shortName: 'Standar WIB',
          provinceName: '',
          lat: -6.2088,
          lon: 106.8456,
          tz: 7,
        };
        if (typeof onCityChanged === 'function') onCityChanged(null);
        render();
        setTimeout(() => bodyEl.querySelector('#hcal-city-search')?.focus(), 20);
      };
    }
    if (cityInp && cityDrop) {
      const committedVal = cityInp.dataset.committed || '';
      let pickedCity = false;

      const renderHits = (q) => {
        if (!q || q.length < 1 || (committedVal && q === committedVal)) {
          cityDrop.classList.add('hidden');
          cityDrop.innerHTML = '';
          return;
        }
        const hits = searchAllLocations(q, 14);
        cityDrop.innerHTML = hits.length
          ? hits
              .map((h) => {
                const sub = h.level === 'desa'
                  ? `Kec. ${h.kecName}, ${h.kabName}, Aceh ✦ GPS ${h.lat.toFixed(3)}°, ${h.lon.toFixed(3)}°`
                  : h.level === 'kec'
                    ? `${h.kabName}, ${h.provinceName} ✦ GPS ${h.lat.toFixed(3)}°, ${h.lon.toFixed(3)}°`
                    : `Provinsi ${h.provinceName} ✦ UTC+${h.tz}`;
                const lvlCls = h.level === 'desa' ? 'tag-desa' : h.level === 'kec' ? 'tag-kec' : 'tag-kab';
                return `<button type="button" class="live-suggest-item" data-hcal-pick-city="${esc(h.id)}">
                  <span class="live-suggest-main">
                    <span class="live-suggest-title">${esc(h.name)}</span>
                    <span class="live-suggest-sub">${esc(sub)}</span>
                  </span>
                  <span class="live-suggest-tag ${lvlCls}">${esc(h.levelLabel || 'Pilih')}</span>
                </button>`;
              })
              .join('')
          : '<div class="muted" style="padding:8px 10px;font-size:0.75rem">Ketik kab/kota, kec. Sumatera/Medan, atau desa/gampong Aceh (mis. Tapaktuan, Keude Bakongan, Medan Baru)...</div>';
        cityDrop.classList.remove('hidden');

        cityDrop.querySelectorAll('[data-hcal-pick-city]').forEach((b) => {
          b.onmousedown = (ev) => {
            ev.preventDefault();
            pickedCity = true;
            const picked = findAnyLocationById(b.dataset.hcalPickCity);
            if (picked) {
              local.cityOverride = {
                id: picked.id,
                level: picked.level,
                isDefaultFallback: false,
                name: picked.displayName,
                shortName: picked.shortName || picked.name,
                provinceName: picked.provinceName,
                lat: picked.lat,
                lon: picked.lon,
                tz: picked.tz,
              };
              if (typeof onCityChanged === 'function') onCityChanged(local.cityOverride);
              if (local.tab === 'imsakiyah') ensureScheduleLoaded();
              else render();
            }
          };
        });
      };

      cityInp.addEventListener('focus', () => {
        pickedCity = false;
        if (committedVal && cityInp.value === committedVal) {
          cityInp.select();
        }
      });
      cityInp.addEventListener('input', () => {
        renderHits((cityInp.value || '').trim());
      });
      cityInp.addEventListener('blur', () => {
        setTimeout(() => {
          cityDrop.classList.add('hidden');
          if (!pickedCity && cityInp) cityInp.value = committedVal;
        }, 180);
      });
    }
  }

  return {
    async open() {
      await Promise.all([loadIndonesiaRegions(), loadGranularSumateraAceh()]);
      render();
    },
    getSelectedCity() {
      return getCity();
    },
  };
}
