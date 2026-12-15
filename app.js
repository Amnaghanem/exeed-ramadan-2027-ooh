/* Mira Media — EXEED Ramadan 2027 cover */

(function () {
  'use strict';

  const SLIDES = [
    { id: 'cover', title: 'Cover' },
    { id: 'who', title: 'Who We Are' },
    { id: 'auto', title: 'Automotive Expertise' },
    { id: 'market', title: "Dubai's Automotive Landscape" },
    { id: 'performance', title: 'UAE Automotive Market' },
    { id: 'landscape', title: 'Competitive Landscape' },
    { id: 'activity', title: 'Competitor Visibility' },
    { id: 'audience', title: 'Automotive Audience' },
    { id: 'targeting', title: 'Geographic Targeting' },
    { id: 'markets', title: 'Dubai First' },
    { id: 'corridors', title: 'OOH Corridors' },
    { id: 'formats', title: 'SZR Formats' },
    { id: 'hessa', title: 'Hessa Formats' },
    { id: 'umm', title: 'Umm Suqeim Screen' },
    { id: 'khail', title: 'Al Khail Road' },
    { id: 'mbz', title: 'SMBZ Hoardings' },
    { id: 'citywalk', title: 'City Walk' },
    { id: 'adh', title: 'Abu Dhabi' },
    { id: 'adhhoard', title: 'Airport Road Hoarding' },
    { id: 'corniche', title: 'Corniche Cityboard' },
    { id: 'sharjah', title: 'Sharjah' },
    { id: 'ittihad', title: 'Ittihad Road' },
    { id: 'tawun', title: 'Al Tawun' },
    { id: 'rak', title: 'Ras Al Khaimah' },
    { id: 'rakh', title: 'RAK Entrance' },
    { id: 'sitesmap', title: 'All locations' },
    { id: 'close', title: 'Book the campaign' },
  ];

  let state = {};
  let current = 0;

  function esc(s) {
    const d = document.createElement('div');
    d.textContent = s ?? '';
    return d.innerHTML;
  }

  function renderCover() {
    const c = state;
    return `<article class="slide slide-cover" data-slide="1">
      <div class="pitch-cover">
        <video class="pitch-hero" src="${esc(c.cover.video)}" poster="${esc(c.cover.still)}" autoplay muted loop playsinline></video>
        <img class="cover-still" src="${esc(c.cover.still)}" alt="" />
        <img class="cover-brand" src="${esc(c.brand.logo)}" alt="Mira Media" />
        <img class="cover-client" src="${esc(c.client.logo)}" alt="EXEED" />
        <div class="cover-copy">
          <p class="pitch-kicker"><span class="pitch-kicker-line"></span>${esc(c.meta.kicker)}</p>
          <h1 class="pitch-title">${esc(c.cover.line1)}<br>${esc(c.cover.line2)}</h1>
          <p class="pitch-lead">${esc(c.cover.hook).replace(/\n/g, "<br>")}</p>
          <p class="pitch-prepared">${esc(c.cover.prepared)}</p>
        </div>
      </div>
    </article>`;
  }

  function renderWho() {
    const w = state.who;
    const caps = w.capabilities.map((name, i) => `
      <article>
        <span>${String(i + 1).padStart(2, '0')}</span>
        <h2>${esc(name)}</h2>
      </article>`).join('');
    const copy = w.paragraphs.map((p) => `<p class="why-lead">${esc(p)}</p>`).join('');
    return `<article class="slide who-slide" data-slide="2">
      <div class="who-copy">
        <p class="story-kicker">${esc(w.kicker)}</p>
        <h1 class="why-title">${esc(w.title)} <span>${esc(w.accent)}</span></h1>
        <hr class="why-rule" />
        ${copy}
        <div class="who-caps">${caps}</div>
      </div>
      <div class="who-photos">
        ${w.photos.map((photo) => `<figure class="who-photo"><img src="${esc(photo.src)}" alt="${esc(photo.alt)}" /></figure>`).join('')}
      </div>
    </article>`;
  }

  function renderAuto() {
    const a = state.auto;
    const frames = a.frames.map((frame) => `
      <figure class="auto-frame">
        <div class="auto-ph">
          <img src="${esc(frame.src)}" alt="${esc(frame.alt)}" style="object-position:${esc(frame.focus)}" />
        </div>
        <figcaption>${esc(frame.title)}</figcaption>
      </figure>`).join('');
    const logos = a.logos.map((logo) => `
      <img src="${esc(logo.src)}" alt="${esc(logo.name)}" data-fit="${esc(logo.fit)}" />`).join('');
    return `<article class="slide auto-slide" data-slide="3">
      <header class="auto-copy">
        <p class="story-kicker">${esc(a.kicker)}</p>
        <h1 class="why-title">${esc(a.title)} <span>${esc(a.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(a.subtitle)}</p>
      </header>
      <div class="auto-photos">${frames}</div>
      <section class="auto-trust" aria-label="Trusted by automotive brands">
        <p class="auto-trust-label">Trusted by automotive brands</p>
        <div class="auto-logos">${logos}</div>
      </section>
    </article>`;
  }

  function renderMarket() {
    const m = state.market;
    const stats = m.stats.map((stat) => `
      <div class="mi-stat${stat.lead ? ' is-lead' : ''}">
        <strong>${esc(stat.value)}</strong>
        <p>${esc(stat.label)}</p>
      </div>`).join('');
    const maxPop = Math.max(...m.population.years.map((year) => Number(year.value)));
    const bars = m.population.years.map((year) => {
      const height = maxPop > 0 ? (Number(year.value) / maxPop) * 100 : 0;
      return `
      <div class="mi-bar${year.note ? ' is-peak' : ''}">
        <span class="mi-growth">${year.note ? esc(year.note) : ''}</span>
        <span class="mi-bar-value">${esc(year.value)}</span>
        <div class="mi-bar-track"><div class="mi-bar-fill" style="height:${height}%"></div></div>
        <span class="mi-bar-year">${esc(year.year)}</span>
      </div>`;
    }).join('');
    const sources = m.sources.map((source) =>
      `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}, ${esc(source.year)}</a>`
    ).join('<span class="mi-dot" aria-hidden="true">·</span>');
    return `<article class="slide mi-slide" data-slide="4">
      <header class="mi-copy">
        <p class="story-kicker">${esc(m.kicker)}</p>
        <h1 class="why-title">${esc(m.title)} <span>${esc(m.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(m.subtitle)}</p>
      </header>
      <div class="mi-main">
        <div class="mi-stats">${stats}</div>
        <figure class="mi-chart">
          <figcaption>${esc(m.population.label)} <span>${esc(m.population.unit)}</span></figcaption>
          <div class="mi-bars">
            <div class="mi-axis" aria-hidden="true"><span>0</span></div>
            ${bars}
          </div>
        </figure>
      </div>
      <section class="mi-insight">
        <p class="mi-insight-label">${esc(m.insight.label)}</p>
        <p>${esc(m.insight.text)}</p>
      </section>
      <footer class="mi-sources">${sources}</footer>
    </article>`;
  }

  function renderPerformance() {
    const p = state.performance;
    const sales = p.sales.years;
    const axisMax = 300000;
    const ticks = [300000, 200000, 100000, 0];
    const bars = sales.map((year) => {
      const height = axisMax > 0 ? (year.value / axisMax) * 100 : 0;
      return `
      <div class="perf-bar${year.current ? ' is-current' : ''}">
        <div class="perf-bar-track">
          <span class="perf-bar-value" style="bottom:${height}%">${year.value.toLocaleString('en-US')}</span>
          <div class="perf-bar-fill" style="height:${height}%"></div>
        </div>
        <span class="perf-bar-year">${esc(year.year)}</span>
      </div>`;
    }).join('');
    const axis = ticks.map((tick) => `<span>${tick.toLocaleString('en-US')}</span>`).join('');
    const grid = ticks.map(() => '<span></span>').join('');
    const highlights = p.sales.highlights.map((item) => `
      <div class="perf-highlight${item.lead ? ' is-lead' : ''}${item.up ? ' is-up' : ''}">
        <strong>${esc(item.value)}</strong>
        <p>${esc(item.label)}</p>
      </div>`).join('');
    const legend = p.suv.slices.map((slice, i) => `
      <li>
        <i class="${i === 0 ? 'is-suv' : 'is-other'}"></i>
        <span><strong>${slice.share}%</strong> ${esc(slice.name)}</span>
      </li>`).join('');
    const sources = p.sources.map((source) =>
      `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`
    ).join('<span class="mi-dot" aria-hidden="true">·</span>');
    return `<article class="slide mi-slide perf-slide" data-slide="5">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="perf-main">
        <section class="perf-sales" aria-label="Passenger car sales">
          <div class="perf-head">
            <h2>${esc(p.sales.label)}</h2>
            <p>${esc(p.sales.note)}</p>
          </div>
          <div class="perf-chart">
            <div class="perf-yaxis" aria-hidden="true">${axis}</div>
            <div class="perf-plot">
              <div class="perf-grid" aria-hidden="true">${grid}</div>
              ${bars}
            </div>
          </div>
          <div class="perf-highlights">${highlights}</div>
        </section>
        <section class="perf-suv" aria-label="Light vehicle segment">
          <div class="perf-head">
            <h2>${esc(p.suv.label)}</h2>
            <p>${esc(p.suv.note)}</p>
          </div>
          <div class="perf-mix">
            <div class="perf-donut-lock">
              <svg viewBox="0 0 42 42" aria-hidden="true">
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="rgba(75,30,68,0.28)" stroke-width="6"></circle>
                <circle cx="21" cy="21" r="15.915" fill="none" stroke="#4b1e44" stroke-width="6" stroke-dasharray="60 40" stroke-dashoffset="0" transform="rotate(-90 21 21)"></circle>
              </svg>
              <strong>60%</strong>
            </div>
            <ul class="perf-legend">${legend}</ul>
          </div>
          <p class="perf-note">${esc(p.suv.text)}</p>
          <figure class="perf-photo">
            <img src="${esc(p.suv.photo)}" alt="${esc(p.suv.photoLabel)}" />
          </figure>
        </section>
      </div>
      <section class="mi-insight">
        <p class="mi-insight-label">${esc(p.insight.label)}</p>
        <p>${esc(p.insight.text)}</p>
      </section>
      <footer class="mi-sources">${sources}</footer>
    </article>`;
  }

  function renderLandscape() {
    const p = state.landscape;
    const cells = p.brands.map((brand) => `
      <article class="land-cell">
        <div class="land-logo"><img src="${esc(brand.logo)}" alt="${esc(brand.name)}" /></div>
        <div class="land-vehicle">
          ${brand.photo ? `<img src="${esc(brand.photo)}" alt="${esc(brand.name)} ${esc(brand.model)}" />` : ''}
        </div>
        <strong>${esc(brand.model)}</strong>
        <p>${esc(brand.positioning)}</p>
      </article>`).join('');
    const sources = p.sources.map((source) =>
      `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`
    ).join('<span class="mi-dot" aria-hidden="true">·</span>');
    return `<article class="slide mi-slide land-slide" data-slide="6">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="land-grid">${cells}</div>
      <section class="mi-insight">
        <p class="mi-insight-label">${esc(p.insight.label)}</p>
        <p>${esc(p.insight.text)}</p>
      </section>
      <p class="land-method">${esc(p.method)}</p>
      <footer class="mi-sources">${sources}</footer>
    </article>`;
  }

  function renderActivity() {
    const p = state.activity;
    const cells = p.brands.map((item) => `
      <article class="ooh-cell">
        <div class="ooh-photo">
          ${item.photo ? `<img src="${esc(item.photo)}" alt="${esc(item.name)} campaign" />` : ''}
        </div>
        <div class="ooh-logo"><img src="${esc(item.logo)}" alt="${esc(item.name)}" /></div>
        <div class="ooh-copy">
          <p>${esc(item.lines[0])}</p>
          <p>${esc(item.lines[1])}</p>
          <strong>${esc(item.model)}</strong>
        </div>
      </article>`).join('');
    const sources = p.sources.map((source) =>
      `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`
    ).join('<span class="mi-dot" aria-hidden="true">·</span>');
    return `<article class="slide mi-slide ooh-slide" data-slide="7">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="ooh-grid">${cells}</div>
      <section class="mi-insight">
        <p class="mi-insight-label">${esc(p.insight.label)}</p>
        <p>${esc(p.insight.text)}</p>
      </section>
      <footer class="mi-sources">${sources}</footer>
    </article>`;
  }

  function renderAudience() {
    const p = state.audience;
    const cells = p.segments.map((segment) => `
      <article class="aud-cell">
        <p class="aud-num">${esc(segment.num)}</p>
        <div class="aud-flags">
          ${segment.flags.map((flag) => `<img src="${esc(flag)}" alt="" />`).join('')}
        </div>
        <p class="aud-prefix">${segment.prefix ? esc(segment.prefix) : ''}</p>
        <strong class="aud-share${segment.open ? ' is-open' : ''}">${esc(segment.share)}</strong>
        <h2>${esc(segment.name)}</h2>
        <p class="aud-detail">${segment.detail ? esc(segment.detail) : ''}</p>
      </article>`).join('');
    const sources = p.sources.map((source) =>
      `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`
    ).join('<span class="mi-dot" aria-hidden="true">·</span>');
    return `<article class="slide mi-slide aud-slide" data-slide="8">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="aud-grid">${cells}</div>
      <section class="mi-insight">
        <p class="mi-insight-label">${esc(p.insight.label)}</p>
        <p>${esc(p.insight.text)}</p>
      </section>
      <p class="aud-method">${esc(p.method)}</p>
      <footer class="mi-sources">${sources}</footer>
    </article>`;
  }

  function renderTargeting() {
    const p = state.targeting;
    const cells = p.audiences.map((item) => `
      <article class="geo-card">
        <p class="geo-num">${esc(item.num)}</p>
        <h2>${esc(item.name)}</h2>
        <h3>Potential residential catchments</h3>
        <p class="geo-list">${esc(item.catchments)}</p>
        <div class="geo-split" aria-hidden="true"></div>
        <h3>Major connecting roads</h3>
        <p class="geo-list">${esc(item.roads)}</p>
      </article>`).join('');
    const rooms = p.showrooms.map((room) => `
      <li>
        <i aria-hidden="true"></i>
        <span><strong>${esc(room.name)}</strong> ${esc(room.place)}</span>
      </li>`).join('');
    return `<article class="slide mi-slide geo-slide" data-slide="9">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="geo-grid">${cells}</div>
      <div class="geo-foot">
        <section class="geo-profile" aria-label="${esc(p.profile.label)}">
          <h2>${esc(p.profile.label)}</h2>
          <div class="geo-stats">
            <p><strong>${esc(p.profile.price)}</strong><span>${esc(p.profile.priceLabel)}</span></p>
            <p><strong>${esc(p.profile.income)}</strong><span>${esc(p.profile.incomeLabel)}</span></p>
          </div>
          <p class="geo-focus">${esc(p.profile.focus)}</p>
        </section>
        <section class="geo-rooms" aria-label="${esc(p.showroomsLabel)}">
          <h2>${esc(p.showroomsLabel)}</h2>
          <ul>${rooms}</ul>
        </section>
      </div>
      <section class="mi-insight">
        <p class="mi-insight-label">${esc(p.insight.label)}</p>
        <p>${esc(p.insight.text)}</p>
      </section>
      <p class="geo-method">${esc(p.method)}</p>
    </article>`;
  }

  function corIcon(kind) {
    const paths = {
      home: '<path d="M2.6 7.4 8 3.1l5.4 4.3V13a.8.8 0 0 1-.8.8H10v-3.1H6V13.8H3.4a.8.8 0 0 1-.8-.8V7.4z"/>',
      road: '<path d="M4.2 14 6.3 2h3.4L11.8 14"/><path d="M8 4.2v1.7M8 8v1.7M8 11.8V13.4"/>',
      shop: '<path d="M3.1 6.4 4.3 3h7.4l1.2 3.4M3.1 6.4h9.8V13H3.1V6.4z"/><path d="M3.1 6.4c.7.9 1.8.9 2.4 0 .6.9 1.6.9 2.2 0 .6.9 1.6.9 2.2 0 .6.9 1.7.9 2.4 0"/>',
      pin: '<path d="M8 13.6s3.8-3.2 3.8-6.3A3.8 3.8 0 0 0 8 3.5a3.8 3.8 0 0 0-3.8 3.8c0 3.1 3.8 6.3 3.8 6.3z"/><circle cx="8" cy="7.2" r="1.15" fill="currentColor" stroke="none"/>',
    };
    return `<svg viewBox="0 0 16 16" aria-hidden="true">${paths[kind]}</svg>`;
  }

  function corFact(icon, label, text, via) {
    if (!text && !via) return '';
    return `<div class="cor-row${via && !text ? ' is-via' : ''}">
      <span class="cor-ico">${corIcon(icon)}</span>
      <p><span>${esc(label)}</span> ${text ? esc(text) : ''}${via ? ` <em>${esc(via)}</em>` : ''}</p>
    </div>`;
  }

  function renderCorridors() {
    const p = state.corridors;
    const items = p.roads.map((road, index) => `
      <details class="cor-item" data-road="${esc(road.num)}"${index === 0 ? ' open' : ''}>
        <summary>
          <span class="cor-num">${esc(road.num)}</span>
          <span class="cor-name">${esc(road.name)} <small>${esc(road.code)}</small></span>
          <span class="cor-role">${esc(road.role)}</span>
          <span class="cor-chev" aria-hidden="true"></span>
        </summary>
        <div class="cor-panel">
          <div class="cor-stats">
            ${road.stats.map((stat) => `<p><strong>${esc(stat.value)}</strong><span>${esc(stat.label)}</span></p>`).join('')}
          </div>
          <p class="cor-sources">${road.sources.map((source) => `<a href="${esc(source.href)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`).join('<span aria-hidden="true"> · </span>')}</p>
          ${corFact('home', road.communitiesLabel, road.communities)}
          ${corFact('road', 'Major road connections', road.roads, road.roadsVia)}
          ${corFact('shop', 'Shopping and lifestyle destinations', road.shopping, road.shoppingVia)}
          ${corFact('pin', 'Showroom connectivity', road.showroomVia ? '' : road.showroom, road.showroomVia ? road.showroom : '')}
        </div>
      </details>`).join('');
    const life = p.lifestyle.map((place) => `
      <article class="cor-life-card">
        <div class="cor-life-name">
          <h3><i aria-hidden="true"></i>${esc(place.name)}</h3>
        </div>
        <div class="cor-life-facts">
          <p><span>Communities</span>${esc(place.communities)}</p>
          <p><span>Road connectivity</span>${esc(place.roads)}${place.roadsVia ? ` <em>${esc(place.roadsVia)}</em>` : ''}</p>
          <p><span>Lifestyle destinations</span>${esc(place.places)}</p>
        </div>
      </article>`).join('');
    return `<article class="slide mi-slide cor-slide" data-slide="11">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="cor-body">
        <aside class="cor-locator" aria-label="Dubai corridor plan">
          <svg class="cor-svg" viewBox="0 0 200 250" role="img" aria-label="Plan of the five Dubai corridors. Yellow marks City Walk, beside Sheikh Zayed Road.">
            <rect x="46" y="28" width="128" height="200" rx="18" fill="#e6dee3"/>
            <path class="cor-road is-hot" data-road="01" d="M78 40 V216"/>
            <path class="cor-road" data-road="04" d="M118 40 V216"/>
            <path class="cor-road" data-road="05" d="M156 40 V216"/>
            <path class="cor-road" data-road="03" d="M78 112 H156"/>
            <path class="cor-road" data-road="02" d="M78 168 H156"/>
            <circle class="cor-spot" cx="92" cy="78" r="5.5"/>
            <text x="40" y="22">E11</text>
            <text x="118" y="22" text-anchor="middle">E44</text>
            <text x="174" y="22" text-anchor="end">E311</text>
            <text x="8" y="116">D63</text>
            <text x="8" y="172">D61</text>
            <text class="cor-spot-label" x="102" y="74">City Walk</text>
          </svg>
          <p class="cor-key"><span><i></i>Corridor</span><span><b></b>Luxury</span><span><em></em>Via connecting roads</span></p>
        </aside>
        <div class="cor-list">${items}</div>
      </div>
      <section class="cor-life" aria-label="${esc(p.lifestyleLabel)}">
        <h2>${esc(p.lifestyleLabel)}</h2>
        ${life}
        <p class="cor-life-role">${esc(p.lifestyleRole)}</p>
      </section>
    </article>`;
  }

  function renderMarkets() {
    const p = state.markets;
    const emirates = p.emirates.map((item) => `
      <li${item.now ? ' class="is-now"' : ''}>
        <span class="mkt-num">${esc(item.num)}</span>
        <h2>${esc(item.name)}</h2>
        <p>${item.code ? `<span class="mkt-code">${esc(item.code)}</span>` : ''}${esc(item.note)}</p>
      </li>`).join('');
    const sites = p.sites.map((site) => `
      <li><span>${esc(site.num)}</span><strong>${esc(site.name)}</strong></li>`).join('');
    const luxury = p.luxury.map((name) => `<p class="mkt-lux-name">${esc(name)}</p>`).join('');
    return `<article class="slide mi-slide mkt-slide" data-slide="10">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <ol class="mkt-markets">${emirates}</ol>
      <div class="mkt-body">
        <section class="mkt-sites" aria-label="${esc(p.sitesLabel)}">
          <h2>${esc(p.sitesLabel)}</h2>
          <ol>${sites}</ol>
        </section>
        <section class="mkt-lux" aria-label="${esc(p.luxuryLabel)}">
          <h2>${esc(p.luxuryLabel)}</h2>
          ${luxury}
          <p class="mkt-lux-note">${esc(p.luxuryNote)}</p>
        </section>
      </div>
    </article>`;
  }

  function renderFormatSlide(p, slideNum) {
    const options = p.options.map((option) => `
      <article class="fmt-option">
        <p class="fmt-num">${esc(option.num)}</p>
        <h2>${esc(option.name)} <small>${esc(option.type)}</small></h2>
        <button type="button" class="fmt-photo" data-full="${esc(option.image)}" aria-label="${esc(option.imageAlt)}">
          <img src="${esc(option.image)}" alt="" />
        </button>
        <dl>
          ${option.fields.map((field) => `
            <div${field.price ? ' class="is-price"' : ''}>
              <dt>${esc(field.label)}</dt>
              <dd>${esc(field.value)}</dd>
            </div>`).join('')}
        </dl>
      </article>`).join('');
    const gridClass = p.wide === "first" ? "fmt-grid is-first" : "fmt-grid";
    const slideClass = p.wide === "first" ? "slide mi-slide fmt-slide is-dense" : "slide mi-slide fmt-slide";
    return `<article class="${slideClass}" data-slide="${slideNum}">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
        ${p.price ? `<p class="fmt-range">${esc(p.price)}</p>` : ""}
      </header>
      <div class="${gridClass}">${options}</div>
    </article>`;
  }

  function renderFormats() {
    return renderFormatSlide(state.formats, "12");
  }

  function renderHessa() {
    return renderFormatSlide(state.hessa, "13");
  }

  function renderUmm() {
    const p = state.umm;
    const fields = [
      { label: "Location", value: "Art of Living Mall, Al Barsha 2" },
      { label: "Size", value: `${p.stats[0].value} ${p.stats[0].label}` },
      { label: "Clients", value: `${p.stats[1].value} ${p.stats[1].label}` },
      { label: "Ad duration", value: "15 seconds" },
      { label: "Loop", value: "Once a minute" },
      { label: "Impressions", value: `${p.stats[2].value} ${p.stats[2].label}` },
      { label: "Frequency", value: `${p.stats[3].value} ${p.stats[3].label}` },
      { label: "Audience", value: p.notes[0] },
      { label: "Audience share", value: p.notes[1] },
      { label: "Motion", value: p.notes[2] },
    ];
    const specs = fields.map((field) => `
      <div>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide umm-slide" data-slide="14">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="umm-stage">
        <article class="fmt-option">
          <div class="umm-copy">
            <p class="fmt-num">01</p>
            <h2>Digital screen <small>Full bay LED</small></h2>
            <dl>${specs}</dl>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderKhail() {
    const p = state.khail;
    const specs = p.fields.map((field) => `
      <div>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide khl-slide" data-slide="15">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="khl-stage">
        <article class="fmt-option">
          <div class="khl-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderMbz() {
    const sites = [state.ranches, state.mirdif];
    const cards = sites.map((site, index) => {
      const fields = site.fields
        .filter((field) => field.label !== "Location highlights")
        .map((field) => `
          <div>
            <dt>${esc(field.label)}</dt>
            <dd>${esc(field.value)}</dd>
          </div>`).join('');
      return `<article class="fmt-option">
        <p class="fmt-num">0${index + 1}</p>
        <h2>${esc(site.accent)} <small>${esc(site.type)}</small></h2>
        <button type="button" class="fmt-photo" data-full="${esc(site.image)}" aria-label="${esc(site.imageAlt)}">
          <img src="${esc(site.image)}" alt="" />
        </button>
        <dl>${fields}</dl>
      </article>`;
    }).join('');
    return `<article class="slide mi-slide fmt-slide mbz-slide" data-slide="16">
      <header class="mi-copy">
        <p class="story-kicker">${esc(state.ranches.kicker)}</p>
        <h1 class="why-title">Sheikh Mohammed Bin Zayed Road <span>Two Hoardings</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">Arabian Ranches, and Al Warqa / Mirdif before the Ras Al Khor Road exit. Photographs show the format on the road, not proposed EXEED creative.</p>
      </header>
      <div class="fmt-grid">${cards}</div>
    </article>`;
  }

  function renderCityWalk() {
    const p = state.citywalk;
    const specs = p.fields.map((field) => `
      <div${field.wide ? ' class="is-wide"' : ''}>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide cwk-slide" data-slide="17">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="cwk-stage">
        <article class="fmt-option">
          <div class="cwk-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
            <p class="cwk-why"><span>Why this matters for EXEED</span> ${esc(p.why)}</p>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <video class="cwk-video" src="${esc(p.video)}" poster="${esc(p.image)}" autoplay muted loop playsinline></video>
            <img class="cwk-still" src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderAdh() {
    const p = state.adh;
    return `<article class="slide mi-slide adh-slide" data-slide="18">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <ol class="adh-cards">
        <li>
          <span class="adh-num">01</span>
          <h2>Dubai</h2>
          <p>Starting here</p>
        </li>
        <li class="is-now">
          <span class="adh-num">02</span>
          <h2>Abu Dhabi</h2>
          <p>Corniche and Airport Road</p>
        </li>
        <li>
          <span class="adh-num">03</span>
          <h2>Sharjah</h2>
          <p>Ittihad and Al Tawun</p>
        </li>
        <li>
          <span class="adh-num">04</span>
          <h2>Ras Al Khaimah</h2>
          <p><span class="adh-code">RAK</span>SMBZ entrance</p>
        </li>
      </ol>
      <div class="adh-body">
        <section class="adh-panel" aria-label="Roads">
          <h2>Roads</h2>
          <ol>
            <li><span>01</span><strong>Corniche</strong><em>The waterfront road.</em></li>
            <li><span>02</span><strong>Airport Road</strong><em>Sheikh Rashid Bin Saeed Street.</em></li>
          </ol>
        </section>
        <section class="adh-side" aria-label="Site">
          <h2>Site</h2>
          <p class="adh-side-name">ADH1</p>
          <p class="adh-side-note">One location on Corniche and Airport Road.</p>
        </section>
      </div>
    </article>`;
  }

  function renderAdhHoard() {
    const p = state.adhhoard;
    const specs = p.fields.map((field) => `
      <div>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide aho-slide" data-slide="19">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="aho-stage">
        <article class="fmt-option">
          <div class="aho-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
            <p class="aho-why"><span>Why this location</span> ${esc(p.why)}</p>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderSharjah() {
    const p = state.sharjah;
    return `<article class="slide mi-slide shj-slide" data-slide="21">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)}</h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <ol class="shj-cards">
        <li>
          <span class="shj-num">01</span>
          <h2>Dubai</h2>
          <p>Starting here</p>
        </li>
        <li>
          <span class="shj-num">02</span>
          <h2>Abu Dhabi</h2>
          <p>Corniche and Airport Road</p>
        </li>
        <li class="is-now">
          <span class="shj-num">03</span>
          <h2>Sharjah</h2>
          <p>Ittihad and Al Tawun</p>
        </li>
        <li>
          <span class="shj-num">04</span>
          <h2>Ras Al Khaimah</h2>
          <p><span class="shj-code">RAK</span>SMBZ entrance</p>
        </li>
      </ol>
      <div class="shj-body">
        <section class="shj-panel" aria-label="Roads">
          <h2>Roads</h2>
          <ol>
            <li><span>01</span><strong>Ittihad Road</strong><em>The main road between Sharjah and Dubai.</em></li>
            <li><span>02</span><strong>Al Tawun</strong><em>A two-faced LED screen toward Dubai.</em></li>
          </ol>
        </section>
        <section class="shj-side" aria-label="Sites">
          <h2>Sites</h2>
          <p class="shj-side-name">Two sites</p>
          <p class="shj-side-note">Ittihad Road and Al Tawun.</p>
        </section>
      </div>
    </article>`;
  }

  function renderIttihad() {
    const p = state.ittihad;
    const specs = p.fields.map((field) => `
      <div${field.label === "Coverage" ? ' class="is-wide"' : ''}>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide itt-slide" data-slide="22">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)}</h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="itt-stage">
        <article class="fmt-option">
          <div class="itt-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
            <p class="itt-why"><span>Why this matters for EXEED</span> ${esc(p.why)}</p>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderCorniche() {
    const p = state.corniche;
    const specs = p.fields.map((field) => `
      <div>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide cnb-slide" data-slide="20">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)} <span>${esc(p.accent)}</span></h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="cnb-stage">
        <article class="fmt-option">
          <div class="cnb-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
            <p class="cnb-why"><span>Why this matters for EXEED</span> ${esc(p.why)}</p>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderTawun() {
    const p = state.tawun;
    const specs = p.fields.map((field) => `
      <div>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide taw-slide" data-slide="23">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)}</h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="taw-stage">
        <article class="fmt-option">
          <div class="taw-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
            <p class="taw-why"><span>Why this matters for EXEED</span> ${esc(p.why)}</p>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderRak() {
    const p = state.rak;
    return `<article class="slide mi-slide rak-slide" data-slide="24">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)}</h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <ol class="rak-cards">
        <li>
          <span class="rak-num">01</span>
          <h2>Dubai</h2>
          <p>Starting here</p>
        </li>
        <li>
          <span class="rak-num">02</span>
          <h2>Abu Dhabi</h2>
          <p>Corniche and Airport Road</p>
        </li>
        <li>
          <span class="rak-num">03</span>
          <h2>Sharjah</h2>
          <p>Ittihad and Al Tawun</p>
        </li>
        <li class="is-now">
          <span class="rak-num">04</span>
          <h2>Ras Al Khaimah</h2>
          <p><span class="rak-code">RAK</span>SMBZ entrance</p>
        </li>
      </ol>
      <div class="rak-body">
        <section class="rak-panel" aria-label="Roads">
          <h2>Roads</h2>
          <ol>
            <li><span>01</span><strong>Sheikh Mohammed Bin Zayed Road</strong><em>The entrance to Ras Al Khaimah.</em></li>
          </ol>
        </section>
        <section class="rak-side" aria-label="Site">
          <h2>Site</h2>
          <p class="rak-side-name">RAK entrance</p>
          <p class="rak-side-note">One location at the Sheikh Mohammed Bin Zayed Road entrance.</p>
        </section>
      </div>
    </article>`;
  }

  function renderRakh() {
    const p = state.rakh;
    const specs = p.fields.map((field) => `
      <div>
        <dt>${esc(field.label)}</dt>
        <dd>${esc(field.value)}</dd>
      </div>`).join('');
    return `<article class="slide mi-slide fmt-slide rkh-slide" data-slide="25">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)}</h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="rkh-stage">
        <article class="fmt-option">
          <div class="rkh-copy">
            <p class="fmt-num">01</p>
            <h2>${esc(p.name)} <small>${esc(p.type)}</small></h2>
            <dl>${specs}</dl>
            <p class="rkh-why"><span>Why this matters for EXEED</span> ${esc(p.why)}</p>
          </div>
          <button type="button" class="fmt-photo" data-full="${esc(p.image)}" aria-label="${esc(p.imageAlt)}">
            <img src="${esc(p.image)}" alt="" />
          </button>
        </article>
      </div>
    </article>`;
  }

  function renderSitesMap() {
    const p = state.sitesmap;
    return `<article class="slide mi-slide sit-slide" data-slide="26">
      <header class="mi-copy">
        <p class="story-kicker">${esc(p.kicker)}</p>
        <h1 class="why-title">${esc(p.title)}</h1>
        <hr class="why-rule" />
        <p class="auto-sub">${esc(p.subtitle)}</p>
      </header>
      <div class="sit-frame">
        <iframe class="sit-map" title="All proposed outdoor locations" src="${esc(p.src)}" loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </article>`;
  }

  function renderClose() {
    const p = state.close;
    const lines = p.lines.map((line) => `<p>${esc(line)}</p>`).join('');
    return `<article class="slide mi-slide bye-slide" data-slide="27">
      <div class="bye-stack">
        <a class="bye-logo" href="${esc(p.websiteHref)}" target="_blank" rel="noopener">
          <img src="${esc(p.logo)}" alt="Mira Media" />
        </a>
        <hr class="bye-rule" />
        <p class="bye-kicker">${esc(p.kicker)}</p>
        <h1 class="bye-title">${esc(p.title[0])}<br>${esc(p.title[1])}</h1>
        <div class="bye-lines">${lines}</div>
        <div class="bye-pills">
          <a class="bye-pill" href="${esc(p.emailHref)}">
            <span>${esc(p.emailLabel)}</span>
            ${esc(p.email)}
          </a>
          <a class="bye-pill" href="${esc(p.phoneHref)}">
            <span>${esc(p.phoneLabel)}</span>
            ${esc(p.phone)}
          </a>
        </div>
        <p class="bye-address">${esc(p.address)}</p>
      </div>
    </article>`;
  }

  function renderSlide(index) {
    if (SLIDES[index].id === 'cover') return renderCover();
    if (SLIDES[index].id === 'who') return renderWho();
    if (SLIDES[index].id === 'auto') return renderAuto();
    if (SLIDES[index].id === 'market') return renderMarket();
    if (SLIDES[index].id === 'performance') return renderPerformance();
    if (SLIDES[index].id === 'landscape') return renderLandscape();
    if (SLIDES[index].id === 'activity') return renderActivity();
    if (SLIDES[index].id === 'audience') return renderAudience();
    if (SLIDES[index].id === 'targeting') return renderTargeting();
    if (SLIDES[index].id === 'corridors') return renderCorridors();
    if (SLIDES[index].id === 'markets') return renderMarkets();
    if (SLIDES[index].id === 'formats') return renderFormats();
    if (SLIDES[index].id === 'hessa') return renderHessa();
    if (SLIDES[index].id === 'umm') return renderUmm();
    if (SLIDES[index].id === 'khail') return renderKhail();
    if (SLIDES[index].id === 'mbz') return renderMbz();
    if (SLIDES[index].id === 'citywalk') return renderCityWalk();
    if (SLIDES[index].id === 'adh') return renderAdh();
    if (SLIDES[index].id === 'adhhoard') return renderAdhHoard();
    if (SLIDES[index].id === 'corniche') return renderCorniche();
    if (SLIDES[index].id === 'sharjah') return renderSharjah();
    if (SLIDES[index].id === 'ittihad') return renderIttihad();
    if (SLIDES[index].id === 'tawun') return renderTawun();
    if (SLIDES[index].id === 'rak') return renderRak();
    if (SLIDES[index].id === 'rakh') return renderRakh();
    if (SLIDES[index].id === 'sitesmap') return renderSitesMap();
    if (SLIDES[index].id === 'close') return renderClose();
    return '';
  }

  function goTo(index) {
    current = Math.max(0, Math.min(SLIDES.length - 1, index));
    const stage = document.getElementById('slide-stage');
    stage.innerHTML = renderSlide(current);
    stage.classList.remove('slide-in');
    void stage.offsetWidth;
    stage.classList.add('slide-in');

    const pad = (n) => String(n).padStart(2, '0');
    document.getElementById('slide-counter').textContent = `${pad(current + 1)} / ${pad(SLIDES.length)}`;
    document.getElementById('prev-btn').disabled = current === 0;
    document.getElementById('next-btn').disabled = current === SLIDES.length - 1;

    const dots = document.getElementById('pitch-dots');
    dots.innerHTML = SLIDES.map((_, i) =>
      `<span class="pitch-dot${i === current ? ' is-on' : ''}"></span>`
    ).join('');

    document.querySelectorAll('.overview-thumb').forEach((thumb, i) => {
      thumb.classList.toggle('active', i === current);
    });
  }

  function renderOverview() {
    document.getElementById('overview-grid').innerHTML = SLIDES.map((s, i) => `
      <button type="button" class="overview-thumb" data-index="${i}">
        <span class="overview-thumb-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="overview-thumb-title">${esc(s.title)}</span>
      </button>
    `).join('');

    document.querySelectorAll('.overview-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        goTo(parseInt(btn.dataset.index, 10));
        document.getElementById('overview-dialog').close();
      });
    });
  }

  function preparePrint() {
    const root = document.getElementById('print-root');
    root.innerHTML = SLIDES.map((_, i) => renderSlide(i)).join('');
    root.hidden = false;
    root.querySelectorAll('video').forEach((video) => video.pause());
  }

  function cleanupPrint() {
    const root = document.getElementById('print-root');
    root.innerHTML = '';
    root.hidden = true;
  }

  function initNav() {
    document.getElementById('slide-stage').addEventListener('toggle', (e) => {
      const item = e.target;
      if (!item.classList || !item.classList.contains('cor-item')) return;
      const list = item.parentElement;
      if (!list || !list.classList.contains('cor-list')) return;
      if (item.open) {
        list.querySelectorAll('.cor-item').forEach((el) => {
          if (el !== item && el.open) el.open = false;
        });
      }
      const open = list.querySelector('.cor-item[open]');
      const slide = item.closest('.cor-slide');
      if (!slide) return;
      slide.querySelectorAll('.cor-road').forEach((road) => {
        road.classList.toggle('is-hot', !!open && road.dataset.road === open.dataset.road);
      });
    }, true);

    document.getElementById('prev-btn').addEventListener('click', () => goTo(current - 1));
    document.getElementById('next-btn').addEventListener('click', () => goTo(current + 1));

    document.addEventListener('keydown', (e) => {
      if (document.getElementById('photo-dialog').open) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); goTo(current + 1); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); goTo(current - 1); }
    });

    const photoDialog = document.getElementById('photo-dialog');
    const photoFull = document.getElementById('photo-full');
    document.getElementById('slide-stage').addEventListener('click', (e) => {
      const btn = e.target.closest('.fmt-photo');
      if (!btn) return;
      photoFull.src = btn.dataset.full;
      photoFull.alt = btn.getAttribute('aria-label') || '';
      photoDialog.showModal();
    });
    document.getElementById('photo-close').addEventListener('click', () => photoDialog.close());
    photoDialog.addEventListener('click', (e) => {
      if (e.target === photoDialog) photoDialog.close();
    });
    photoDialog.addEventListener('close', () => { photoFull.removeAttribute('src'); });

    const dialog = document.getElementById('overview-dialog');
    document.getElementById('overview-btn').addEventListener('click', () => dialog.showModal());
    document.getElementById('overview-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

    document.getElementById('print-btn').addEventListener('click', () => {
      preparePrint();
      window.print();
    });
    window.addEventListener('beforeprint', preparePrint);
    window.addEventListener('afterprint', cleanupPrint);
  }

  function init() {
    state = window.DECK;
    document.title = state.meta.title;
    renderOverview();
    initNav();
    goTo(0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
