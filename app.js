/* ==========================================================================
   EMCA HOMES — Interactive Tri-Fusion Engine
   1. Render Side-Box Animated Matrix (dashboard.render.com/register)
   2. Tepu Spark Flashes Screen Canvas (tepusolutions.com)
   3. Apartments.com Marketplace Prototype for EMCA Homes (Kitwe, Zambia)
   ========================================================================== */

(() => {
  'use strict';

  const OFFICIAL_LINKS = Object.freeze({
    facebook: 'https://web.facebook.com/share/1Ca61PzMwe/',
    tiktok: 'https://vm.tiktok.com/ZS9PrUx9PFWeW-E5DRx/',
    maps: 'https://maps.app.goo.gl/L896gADTuvFJ3ZB89?g_st=awb',
    whatsapp: 'https://wa.me/260969235707',
    telegram: 'https://t.me/EMCAHomesBot',
    email: 'mailto:muhireric2001@mail.com',
    phone: 'tel:+260966584650',
  });

  // Custom EMCA Support Bot Hub — paste the WhatsApp Bot URL into whatsapp.url when ready
  const EMCA_SUPPORT_BOTS = Object.freeze({
    telegram: Object.freeze({
      name: 'EMCA Support Telegram Bot',
      url: OFFICIAL_LINKS.telegram,
      desc: '@EMCAHomesBot · Instant Telegram chat',
    }),
    whatsapp: Object.freeze({
      name: 'EMCA Support WhatsApp Bot',
      url: '', // <-- Paste EMCA Support WhatsApp Bot link here (e.g. 'https://wa.me/...')
      descLive: 'Automated WhatsApp Bot · Instant chat',
      descPending: 'Automated WhatsApp bot · Link pending',
    }),
  });

  // Integer Kwacha minor-unit (Ngwee) constants for exact financial integrity
  const SHUTTLE_ZMW_NGWEE = 175500; // K1,755.00
  const EXTENDED_STAY_MIN_DAYS = 30;
  const EXTENDED_STAY_DISCOUNT_BPS = 1800; // 18.00% in basis points

  const PROPERTIES = Object.freeze([
    Object.freeze({
      id: 'emca-1',
      title: 'EMCA Homes Flagship Suite 1',
      badge: 'EMCA Flagship Suite 1',
      badgeGreen: true,
      address: 'Mukuba Rd, Peaceful Riverside, Kitwe',
      beds: 2,
      baths: 2,
      sqft: 2067,
      nightlyZmw: 1500,
      monthlyZmw: 33750,
      unitLabel: 'day',
      rating: '4.9 Superhost',
      tags: Object.freeze(['riverside', '2bed', 'cbu', 'corporate']),
      amenities: Object.freeze([
        '60" 4K Smart HDTV (Netflix, Disney+, Apple TV)',
        'High-Speed Fiber WiFi & Dedicated Workspace',
        '1 King Bed + 1 Queen Bed + Living Sofa',
        'Fully Equipped Modern Kitchen & Dining',
        'Free Residential Garage (5 Spaces)',
        'Reliable Borehole Water & Backup Power',
        'Air Conditioning & Washing Machine',
        '24-Hour Security & Private Check-In',
      ]),
      quickAmenities: Object.freeze(['60" Smart TV', 'Fiber WiFi', '5-Car Garage', '24h Security']),
      desc: 'Spacious 2-bedroom executive apartment in peaceful Riverside, Kitwe — featuring a full kitchen, dedicated workspace, balcony, free Wi-Fi, AC, and gated parking. Ideal for corporate travelers, consultants & families.',
      photos: Object.freeze([
        'assets/emca1_living.jpg',
        'assets/emca1_media_lounge.jpg',
        'assets/emca1_open_plan.jpg',
        'assets/emca1_bedroom.jpg',
        'assets/emca1_master_bed.jpg',
        'assets/emca1_kitchen.jpg',
        'assets/emca1_fitted_kitchen.jpg',
        'assets/hero.jpg',
      ]),
      photoLabels: Object.freeze([
        'Sitting Room',
        'Media Lounge',
        'Open-Plan Lounge',
        'Bedroom',
        'Master Suite',
        'Kitchen',
        'Fitted Kitchen',
        'Exterior',
      ]),
    }),
    Object.freeze({
      id: 'emca-2',
      title: 'EMCA Homes Flagship Suite 2',
      badge: 'EMCA Flagship Suite 2',
      badgeGreen: true,
      address: '1 Mukuba Road, Peaceful Riverside, Kitwe',
      beds: 2,
      baths: 2,
      sqft: 2454,
      nightlyZmw: 1500,
      monthlyZmw: 33750,
      unitLabel: 'day',
      rating: '9.7/10 Wonderful',
      tags: Object.freeze(['riverside', '2bed', 'corporate']),
      amenities: Object.freeze([
        'Spacious 2-Bed / 2-Bath Modern Executive Suite',
        '24-Hour Front Desk & Concierge Support',
        'Ambient Cove Lighting & Smart TV Wall',
        'Rainfall Walk-In Shower & Hot Water',
        'Daily Housekeeping & In-Unit Laundry Service',
        'Air Conditioning & High-Speed WiFi',
        'Stone-Pillared Gated Private Parking',
        'Airport Shuttle Service Available',
      ]),
      quickAmenities: Object.freeze(['24h Concierge', 'Ambient Lounge', 'In-Unit Laundry', '24h Security']),
      desc: 'Recently renovated 2-bedroom residence at 1 Mukuba Road, Riverside, Kitwe — offering extra-wide living and dining space, full kitchen, in-unit laundry, 24-hour security, and quiet privacy. Ideal for mining & corporate executives and extended stays.',
      photos: Object.freeze([
        'assets/emca2_living.jpg',
        'assets/emca2_ambient_lounge.jpg',
        'assets/emca2_bedroom.jpg',
        'assets/emca2_master_suite.jpg',
        'assets/emca2_exec_bedroom.jpg',
        'assets/emca2_bathroom.jpg',
        'assets/emca2_shower_bath.jpg',
        'assets/emca2_exterior.jpg',
      ]),
      photoLabels: Object.freeze([
        'Sitting Room',
        'Ambient TV Lounge',
        'Bedroom',
        'Master Suite',
        'Executive Bedroom',
        'Bathroom',
        'Walk-In Shower',
        'Exterior',
      ]),
    }),
    Object.freeze({
      id: 'emca-3',
      title: 'EMCA Spacious Zamtel Flat — Ground Floor B19',
      badge: 'EMCA Homes Lusaka',
      badgeGreen: true,
      address: 'Lake Road, Zamtel Flats F9, Ground Floor B19, Ibex Hill / Kabulonga (Near Crossroads Mall & US Embassy), Lusaka',
      beds: 2,
      baths: 2,
      sqft: 1280,
      nightlyZmw: 850,
      monthlyZmw: 18900,
      unitLabel: 'day',
      rating: '4.8 ★ Verified',
      tags: Object.freeze(['lusaka', '2bed', 'corporate']),
      amenities: Object.freeze([
        'Spacious 2-Bedroom Furnished Apartment (Ground Floor B19)',
        'Lake Road, Zamtel Flats F9 — Ibex Hill / Kabulonga, Lusaka',
        'Minutes from Crossroads Mall & U.S. Embassy',
        'Tufted Master Bedroom Suite & Modern Leather Sitting Room',
        'Private Garden Veranda, Pergola Balcony & Dedicated Water Tank',
        '24/7 Guarded Compound, Fast WiFi & Free On-Site Parking',
      ]),
      quickAmenities: Object.freeze(['Ground Floor B19', '2 Bedrooms', 'Near Crossroads Mall', 'Near US Embassy']),
      desc: 'Smart, move-in ready 2-bedroom Lusaka apartment at Zamtel Flats F9 (Ground Floor B19) on Lake Road, combining everyday comfort, privacy, and central Ibex Hill / Kabulonga access at an unbeatable daily rate of K850. Ideal for solo business travelers & budget-smart stays.',
      photos: Object.freeze([
        'assets/emca3_exterior.jpg',
        'assets/emca3_balcony.jpg',
        'assets/emca3_designer_lounge.jpg',
        'assets/emca3_sitting.jpg',
        'assets/emca3_living_lounge.jpg',
        'assets/emca3_sectional_lounge.jpg',
        'assets/emca3_bedroom.jpg',
        'assets/emca3_master_suite.jpg',
      ]),
      photoLabels: Object.freeze([
        'Exterior',
        'Balcony',
        'Designer Lounge',
        'Sitting Room',
        'Living Lounge',
        'Sectional Lounge',
        'Bedroom',
        'Master Suite',
      ]),
    }),
    Object.freeze({
      id: 'emca-4',
      title: 'EMCA Haven (Sovereign 3-Bedroom Duplex / Apartment)',
      badge: 'EMCA Homes Lusaka',
      badgeGreen: true,
      address: 'Lake Road, Zamtel Flats F9, Ground Floor B19, Ibex Hill / Kabulonga (Near Crossroads Mall & US Embassy), Lusaka',
      beds: 3,
      baths: 3,
      sqft: 2480,
      nightlyZmw: 1200,
      monthlyZmw: 26460,
      unitLabel: 'day',
      rating: '5★ Family Pick',
      tags: Object.freeze(['lusaka', '3bed', 'corporate']),
      amenities: Object.freeze([
        'Spacious 3-Bedroom, 3-Bathroom Duplex / Apartment (Ground Floor B19)',
        'Lake Road, Zamtel Flats F9 — Ibex Hill / Kabulonga, Lusaka',
        'Minutes from Crossroads Mall & U.S. Embassy',
        'Private Garden Pergola & Outdoor Balcony Lounge',
        'Crisp Hotel-Grade Bedrooms & Modern Sitting Room',
        '24/7 Guarded Compound, Water Backup & Private Parking',
      ]),
      quickAmenities: Object.freeze(['Ground Floor B19', 'Near Crossroads Mall', 'Near US Embassy', '3 Beds · 3 Baths']),
      desc: 'Expansive 3-bedroom, 3-bathroom duplex apartment at Zamtel Flats F9 (Ground Floor B19) on Lake Road in Ibex Hill / Kabulonga — offering multi-level privacy and standout value at K1,200/day. Ideal for project teams, diplomats & family stays in Lusaka.',
      photos: Object.freeze([
        'assets/emca4_exterior.jpg',
        'assets/emca4_balcony.jpg',
        'assets/emca4_sitting.jpg',
        'assets/emca4_tv_lounge.jpg',
        'assets/emca4_lounge_seating.jpg',
        'assets/emca4_bedroom.jpg',
        'assets/emca4_master_suite.jpg',
        'assets/emca4_queen_suite.jpg',
      ]),
      photoLabels: Object.freeze([
        'Exterior',
        'Balcony',
        'Sitting Room',
        'Smart TV Lounge',
        'Lounge Seating',
        'Bedroom',
        'Master Suite',
        'Queen Suite',
      ]),
    }),
  ]);

  // =========================================================================
  // 0. VIBESEC SANITIZERS & SAFE STORAGE UTILITIES
  // =========================================================================
  const HTML_ESCAPE_MAP = Object.freeze({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  });

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (ch) => HTML_ESCAPE_MAP[ch]);
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, '&#96;');
  }

  // VibeSec: single-segment asset filenames only (no "..", no nested paths) or inline base64 images
  const SAFE_MEDIA_RE = /^(?:assets\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)|data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+)$/;

  function safeMediaSrc(src) {
    const s = String(src ?? '').trim();
    return SAFE_MEDIA_RE.test(s) ? s : '';
  }

  // VibeSec: parse with the WHATWG URL parser + explicit official-host allowlist
  const OFFICIAL_EXTERNAL_HOSTS = Object.freeze(new Set([
    'web.facebook.com', 'www.facebook.com', 'facebook.com',
    'vm.tiktok.com', 'www.tiktok.com',
    'maps.app.goo.gl', 'www.google.com', 'maps.google.com',
    'wa.me', 'api.whatsapp.com',
    't.me', 'telegram.me',
  ]));
  const SAFE_MAILTO_RE = /^mailto:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const SAFE_TEL_RE = /^tel:\+?[0-9]{7,15}$/;

  function safeExternalUrl(url) {
    const s = String(url ?? '').trim();
    if (!s || s.length > 4096 || /[\u0000-\u001F\u007F\s\\]/.test(s)) return '#';
    if (SAFE_MAILTO_RE.test(s) || SAFE_TEL_RE.test(s)) return s;
    try {
      const u = new URL(s);
      if (u.protocol !== 'https:' || u.username || u.password || u.port) return '#';
      if (!OFFICIAL_EXTERNAL_HOSTS.has(u.hostname.toLowerCase())) return '#';
      return u.href;
    } catch (_) {
      return '#';
    }
  }

  // VibeSec: strip control chars, bidi overrides & spreadsheet/CSV formula triggers from guest input
  function sanitizeGuestText(value, maxLen) {
    let s = String(value ?? '')
      .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (/^\+[0-9\s()-]{6,20}$/.test(s)) return s.slice(0, maxLen); // valid international phone
    s = s.replace(/^[=+\-@|%]+/, '').trim();
    return s.slice(0, maxLen);
  }

  const ALLOWED_CATEGORIES = Object.freeze(new Set(['all', 'riverside', '2bed', '3bed', 'cbu', 'corporate', 'lusaka', 'kitwe', 'family', 'budget']));
  const ALLOWED_SORTS = Object.freeze(new Set(['featured', 'price-asc', 'price-desc', 'size-desc', 'beds-desc', 'rating']));
  const ALLOWED_CORRIDORS = Object.freeze(new Set(['all', 'kitwe', 'lusaka']));
  const ALLOWED_MODALS = Object.freeze(new Set(['property-modal']));
  const ALLOWED_DRAWERS = Object.freeze(new Set(['menu-drawer']));
  const ALLOWED_STAY_TYPES = new Set();
  const BOOKING_COOLDOWN_MS = 3000;

  // Application State — Zambian Kwacha (ZMW) only
  const state = {
    searchQuery: '',
    stayMode: 'all',
    bedsFilter: 'all',
    category: 'all',
    sortBy: 'featured',
    tepuFx: true,
    vividFx: false,
    activeModalProp: null,
  };

  // =========================================================================
  // 1. ENGINE: ACHROMATIC AMBIENT CANVAS MOTION (VISIBILITY-AWARE)
  // =========================================================================
  function initTepuSparkFlashes() {
    const canvas = document.getElementById('tepu-spark-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    if (prefersReduced || saveData) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let resizeTimer = 0;
    const sparks = [];

    function resize() {
      const maxDpr = window.innerWidth <= 768 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    }, { passive: true });

    function spawnSpark(forceVisible) {
      const isEmerald = Math.random() < 0.45;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 4 + Math.random() * 6,
        life: forceVisible ? Math.random() * 0.7 : 0,
        duration: 2.8 + Math.random() * 3.0,
        vx: (Math.random() - 0.5) * 5,
        vy: -2.5 - Math.random() * 5,
        color: isEmerald ? '16, 185, 129' : '232, 246, 238',
        angle: Math.random() * Math.PI,
      };
    }

    for (let i = 0; i < 16; i++) {
      sparks.push(spawnSpark(true));
    }

    let lastTime = performance.now();

    function drawStarFlash(s, alpha) {
      const r = s.radius * 0.42;
      const softAlpha = alpha * 0.52;
      ctx.save();
      ctx.translate(s.x, s.y);

      // Soft ambient copper/ivory halo
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.5);
      grad.addColorStop(0, `rgba(255, 252, 245, ${softAlpha * 0.92})`);
      grad.addColorStop(0.4, `rgba(${s.color}, ${softAlpha * 0.48})`);
      grad.addColorStop(1, `rgba(${s.color}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, r * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Delicate 4-point specular star glint
      ctx.rotate(s.angle * 0.15);
      ctx.strokeStyle = `rgba(${s.color}, ${softAlpha * 0.65})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-r * 1.9, 0);
      ctx.lineTo(r * 1.9, 0);
      ctx.moveTo(0, -r * 1.9);
      ctx.lineTo(0, r * 1.9);
      ctx.stroke();

      // Crisp warm center core
      ctx.fillStyle = `rgba(255, 253, 248, ${softAlpha * 0.95})`;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.1, r * 0.34), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function frame(now) {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (state.tepuFx) {
        const targetCount = state.vividFx ? 24 : 16;
        while (sparks.length < targetCount) sparks.push(spawnSpark(false));
        while (sparks.length > targetCount) sparks.pop();

        for (let i = 0; i < sparks.length; i++) {
          const s = sparks[i];
          s.life += dt / s.duration;
          s.x += s.vx * dt;
          s.y += s.vy * dt;

          if (s.life >= 1) {
            sparks[i] = spawnSpark(false);
            continue;
          }

          const peak = s.life < 0.28 ? s.life / 0.28 : 1 - (s.life - 0.28) / 0.72;
          const intensity = Math.pow(Math.max(0, peak), 1.6) * (state.vividFx ? 1 : 0.72);
          if (intensity > 0.02) {
            drawStarFlash(s, intensity);
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(frame);
      }
    });

    rafId = requestAnimationFrame(frame);
  }

  // =========================================================================
  // 3. HELPERS & ZAMBIAN KWACHA (ZMW) FORMATTING
  // =========================================================================
  function formatZmk(zmk) {
    return `K${Math.round(zmk).toLocaleString()}`;
  }

  function formatPropNightly(p) {
    return formatZmk(p.nightlyZmw);
  }

  function formatPropMonthly(p) {
    return formatZmk(p.monthlyZmw);
  }

  function syncMapPinPrices() {
    document.querySelectorAll('.map-pin-btn').forEach((pin) => {
      const prop = PROPERTIES.find((p) => p.id === pin.dataset.propId);
      if (!prop) return;
      const unit = prop.unitLabel || 'day';
      const priceEl = pin.querySelector('.map-pin-price');
      if (priceEl) priceEl.textContent = `${formatPropNightly(prop)}/${unit}`;
    });

    const activePin = document.querySelector('.map-pin-btn.active');
    const activeProp = activePin
      ? PROPERTIES.find((p) => p.id === activePin.dataset.propId)
      : PROPERTIES[0];
    if (activeProp) {
      const unit = activeProp.unitLabel || 'day';
      setText('map-preview-title', activeProp.title);
      setText(
        'map-preview-meta',
        `${activeProp.address} · ${activeProp.beds} Beds · ${activeProp.baths} Baths · ${formatPropNightly(activeProp)}/${unit}`
      );
    }
  }

  function showToast(msg) {
    const el = document.getElementById('toast-msg');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 3200);
  }

  // =========================================================================
  // 4. LISTINGS RENDERING & FILTERING
  // =========================================================================
  function getFilteredProperties() {
    const q = state.searchQuery.trim().toLowerCase();
    let list = PROPERTIES.filter((p) => {
      if (state.category !== 'all' && !p.tags.includes(state.category)) {
        return false;
      }
      if (state.bedsFilter !== 'all') {
        const b = Number(state.bedsFilter);
        if (b === 1 && p.beds !== 1) return false;
        if (b === 2 && p.beds !== 2) return false;
        if (b === 3 && p.beds < 3) return false;
      }
      if (q) {
        const haystack = [
          p.title,
          p.address,
          p.desc,
          ...p.amenities,
          ...p.quickAmenities,
          `${p.beds} bed`,
          `${p.beds}-bed`,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (state.sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.nightlyZmw - b.nightlyZmw);
    } else if (state.sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.nightlyZmw - a.nightlyZmw);
    } else if (state.sortBy === 'size-desc') {
      list = [...list].sort((a, b) => b.sqft - a.sqft);
    }
    return list;
  }

  function renderListings() {
    const grid = document.getElementById('listings-grid');
    const summary = document.getElementById('results-summary');
    if (!grid) return;

    const list = getFilteredProperties();
    if (summary) {
      summary.textContent =
        list.length === 0
          ? 'No EMCA Homes residences match that filter — try clearing filters.'
          : `Showing ${list.length} verified EMCA Homes furnished ${list.length === 1 ? 'residence' : 'residences'} across Kitwe & Lusaka`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:42px 20px;border:1px dashed var(--border-strong);border-radius:14px;background:var(--bg-subtle);">
          <div style="font-size:18px;font-weight:700;margin-bottom:8px;">No matching suites found</div>
          <p style="font-size:13.5px;color:var(--ink-secondary);margin:0 0 16px;">Reset your search or explore all EMCA Homes residences across Kitwe &amp; Lusaka.</p>
          <button type="button" id="reset-filters-btn" class="btn-primary-sm">Show All EMCA Homes</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.searchQuery = '';
          state.bedsFilter = 'all';
          state.category = 'all';
          const sq = document.getElementById('search-query');
          const sb = document.getElementById('search-beds');
          if (sq) sq.value = '';
          if (sb) sb.value = 'all';
          updateCategoryPills();
          renderListings();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const unit = escapeHtml(p.unitLabel || 'day');
        const primaryPrice =
          state.stayMode === 'month'
            ? `${formatPropMonthly(p)}/mo`
            : `${formatPropNightly(p)}/${unit}`;
        const secondaryPrice =
          state.stayMode === 'month'
            ? `${formatPropNightly(p)}/${unit}`
            : `${formatPropMonthly(p)}/mo`;

        const safeId = escapeAttr(p.id);
        const safeTitle = escapeHtml(p.title);
        const safeCover = escapeAttr(safeMediaSrc(p.photos[0]));
        const safeBadge = escapeHtml(p.badge);
        const safeRating = escapeHtml(p.rating);
        const safeAddress = escapeHtml(p.address);
        const safeMapsUrl = escapeAttr(safeExternalUrl(OFFICIAL_LINKS.maps));
        const cityLabel = p.tags.includes('lusaka') ? 'Lusaka' : 'Kitwe';

        return `
          <article class="property-card" data-id="${safeId}" data-photo-idx="0">
            <div class="property-media" data-open-prop="${safeId}">
              <img class="card-main-photo" src="${safeCover}" alt="${escapeAttr(p.title)}" loading="lazy" />
              <button type="button" class="card-nav-btn card-nav-btn--prev" data-card-nav="-1" data-prop-id="${safeId}" aria-label="Previous photo">‹</button>
              <button type="button" class="card-nav-btn card-nav-btn--next" data-card-nav="1" data-prop-id="${safeId}" aria-label="Next photo">›</button>
              <span class="card-badge ${p.badgeGreen ? 'card-badge--green' : ''}">${safeBadge}</span>
              <span class="card-rating-pill">${safeRating}</span>
              <div class="card-dots" aria-hidden="true">
                ${p.photos.map((_, idx) => `<span class="card-dot ${idx === 0 ? 'active' : ''}"></span>`).join('')}
              </div>
              <span class="card-photo-pill">1 / ${p.photos.length} Photos</span>
            </div>
            <div class="property-body">
              <div class="property-price-row">
                <span class="property-price">${escapeHtml(primaryPrice)}</span>
                <span class="property-price-sub">${escapeHtml(secondaryPrice)}</span>
              </div>
              <h3 class="property-title" data-open-prop="${safeId}">${safeTitle}</h3>
              <div class="property-address">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--emca-green)" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
                <span>${safeAddress}</span>
              </div>
              <div class="property-specs">
                <span>${p.beds === 1 ? '1 Bed' : `${Number(p.beds)} Beds`}</span>
                <span>·</span>
                <span>${Number(p.baths)} Baths</span>
                <span>·</span>
                <span>${cityLabel}</span>
              </div>
              <div class="property-amenities">
                ${p.quickAmenities.map((a) => `<span class="amenity-tag">${escapeHtml(a)}</span>`).join('')}
              </div>
              <div class="property-footer">
                <button type="button" class="btn-card-primary" data-open-prop="${safeId}">View Suite &amp; Book</button>
                <a href="${safeMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-card-map" title="Open location on Google Maps">
                  Maps ↗
                </a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function updateCategoryPills() {
    document.querySelectorAll('#category-pills .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.category);
    });
  }

  // =========================================================================
  // 5. PROPERTY MODAL, MAP PINS, INTEGER-EXACT ESTIMATOR & CONTROLS
  // =========================================================================
  let activePhotoIdx = 0;

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function setModalPhoto(idx) {
    const prop = state.activeModalProp;
    if (!prop || !prop.photos.length) return;
    activePhotoIdx = ((idx % prop.photos.length) + prop.photos.length) % prop.photos.length;
    const src = safeMediaSrc(prop.photos[activePhotoIdx]);
    const label = (prop.photoLabels && prop.photoLabels[activePhotoIdx]) || `Photo ${activePhotoIdx + 1}`;

    const mainImg = document.getElementById('modal-main-img');
    if (mainImg && src) {
      mainImg.src = src;
      mainImg.alt = `${prop.title} — ${label}`;
    }
    const ambient = document.getElementById('modal-ambient-bg');
    if (ambient && src) ambient.src = src;
    setText('modal-photo-counter', `${activePhotoIdx + 1} / ${prop.photos.length} · ${label}`);

    document.querySelectorAll('#modal-thumbs .modal-thumb-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === activePhotoIdx);
    });
  }

  function openPropertyModal(propId) {
    const prop = PROPERTIES.find((p) => p.id === propId);
    if (!prop) return;
    state.activeModalProp = prop;

    const unit = prop.unitLabel || 'day';
    setText('modal-prop-badge', `${prop.badge} · ${prop.rating}`);
    setText('modal-prop-title', prop.title);
    setText('modal-prop-address', prop.address);
    setText('modal-prop-price', `${formatPropNightly(prop)} / ${unit}`);
    setText('modal-prop-monthly', `${formatPropMonthly(prop)} / month · Zambian Kwacha (ZMW)`);
    setText('modal-prop-desc', prop.desc);

    const thumbs = document.getElementById('modal-thumbs');
    if (thumbs) {
      thumbs.innerHTML = prop.photos
        .map((rawSrc, i) => {
          const src = escapeAttr(safeMediaSrc(rawSrc));
          const label = (prop.photoLabels && prop.photoLabels[i]) || `View ${i + 1}`;
          return `
            <button type="button" class="modal-thumb-btn ${i === 0 ? 'active' : ''}" data-thumb-idx="${i}">
              <img src="${src}" alt="${escapeAttr(label)}" class="modal-thumb" />
              <span class="modal-thumb-label">${escapeHtml(label)}</span>
            </button>
          `;
        })
        .join('');
    }

    setModalPhoto(0);

    const amenitiesEl = document.getElementById('modal-amenities');
    if (amenitiesEl) {
      amenitiesEl.innerHTML = '';
      prop.amenities.forEach((amenity) => {
        const div = document.createElement('div');
        div.textContent = `✓ ${amenity}`;
        amenitiesEl.appendChild(div);
      });
    }

    document.getElementById('booking-handoff-box')?.classList.remove('visible');
    openModal('property-modal');
  }

  function openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('open');
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('open');
  }

  function openDrawer(id) {
    const d = document.getElementById(id);
    if (d) d.classList.add('open');
  }

  function closeDrawer(id) {
    const d = document.getElementById(id);
    if (d) d.classList.remove('open');
  }

  function resolveSelectedTierProperty() {
    const tierEl = document.getElementById('calc-tier');
    const rawVal = tierEl ? String(tierEl.value).trim() : '';
    return PROPERTIES.find((p) => p.id === rawVal) || PROPERTIES[0];
  }

  // Exact integer minor-unit (Ngwee) Kwacha estimator — zero floating-point drift
  function updateCalculator() {
    const prop = resolveSelectedTierProperty();
    const daysEl = document.getElementById('calc-nights');
    const shuttleEl = document.getElementById('calc-shuttle');
    if (!prop || !daysEl) return;

    const rawDays = Number.parseInt(daysEl.value, 10);
    const days = Number.isFinite(rawDays) ? Math.min(90, Math.max(1, rawDays)) : 14;
    const includeShuttle = Boolean(shuttleEl && shuttleEl.checked);

    setText(
      'calc-nights-label',
      days === 1 ? '1 Day' : `${days} Days${days >= EXTENDED_STAY_MIN_DAYS ? ' (18% Off!)' : ''}`
    );

    const dailyZmwNgwee = Math.round(prop.nightlyZmw * 100);
    const subtotalNgwee = dailyZmwNgwee * days;
    const discountNgwee =
      days >= EXTENDED_STAY_MIN_DAYS
        ? Math.round((subtotalNgwee * EXTENDED_STAY_DISCOUNT_BPS) / 10000)
        : 0;
    const netNgwee = subtotalNgwee - discountNgwee + (includeShuttle ? SHUTTLE_ZMW_NGWEE : 0);

    const totalZmw = Math.round(netNgwee / 100);
    const savedZmw = Math.round(discountNgwee / 100);

    setText('calc-total-usd', `K${totalZmw.toLocaleString()}`);

    const shuttleNote = includeShuttle ? ' · Includes Airport Shuttle (+K1,755)' : '';
    const metaText =
      discountNgwee > 0
        ? `Saved K${savedZmw.toLocaleString()} (18% Corporate Extended-Stay Discount)${shuttleNote}`
        : `Standard Zambian Kwacha (ZMW) Rate${shuttleNote}`;

    setText('calc-total-meta', metaText);
  }

  function copyTextSafely(text, onDone) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(text)
        .then(onDone)
        .catch(() => fallbackCopyText(text, onDone));
      return;
    }
    fallbackCopyText(text, onDone);
  }

  function fallbackCopyText(text, onDone) {
    let ok = false;
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy') === true;
      document.body.removeChild(ta);
    } catch (_) {
      ok = false;
    }
    if (ok) {
      onDone();
    } else {
      // VibeSec: never claim an official payment/contact number was copied when it was not
      showToast(`Copy blocked by your browser — please copy manually: ${text.slice(0, 80)}`);
    }
  }

  function initUIEvents() {
    // Event Delegation on Listings Grid (Airbnb inline carousel + modal open)
    document.getElementById('listings-grid')?.addEventListener('click', (e) => {
      const navBtn = e.target.closest('[data-card-nav]');
      if (navBtn) {
        e.stopPropagation();
        const card = navBtn.closest('.property-card');
        const prop = PROPERTIES.find((p) => p.id === navBtn.dataset.propId);
        if (!card || !prop || !prop.photos.length) return;
        const delta = Number.parseInt(navBtn.dataset.cardNav, 10) || 0;
        const curr = Number.parseInt(card.dataset.photoIdx || '0', 10) || 0;
        const nextIdx = ((curr + delta) % prop.photos.length + prop.photos.length) % prop.photos.length;
        card.dataset.photoIdx = String(nextIdx);

        const img = card.querySelector('.card-main-photo');
        const safeSrc = safeMediaSrc(prop.photos[nextIdx]);
        if (img && safeSrc) img.src = safeSrc;
        const pill = card.querySelector('.card-photo-pill');
        if (pill) pill.textContent = `${nextIdx + 1} / ${prop.photos.length} Photos`;
        card.querySelectorAll('.card-dot').forEach((d, idx) => d.classList.toggle('active', idx === nextIdx));
        return;
      }

      const target = e.target.closest('[data-open-prop]');
      if (target) {
        const card = target.closest('.property-card');
        const startIdx = card ? Number.parseInt(card.dataset.photoIdx || '0', 10) || 0 : 0;
        openPropertyModal(target.dataset.openProp);
        if (startIdx > 0) setModalPhoto(startIdx);
      }
    });

    // Event Delegation on Modal Thumbnails
    document.getElementById('modal-thumbs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('.modal-thumb-btn');
      if (!btn) return;
      const idx = Number.parseInt(btn.dataset.thumbIdx, 10);
      if (Number.isFinite(idx)) setModalPhoto(idx);
    });

    // Category Pills & Sort (VibeSec: allowlisted state values only)
    const pickCategory = (v) => (ALLOWED_CATEGORIES.has(v) ? v : 'all');
    document.querySelectorAll('#category-pills .filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = pickCategory(btn.dataset.filter);
        updateCategoryPills();
        renderListings();
      });
    });

    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      state.sortBy = ALLOWED_SORTS.has(e.target.value) ? e.target.value : 'featured';
      renderListings();
    });

    // Footer Quick Filter Links
    document.querySelectorAll('[data-quick-filter]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = pickCategory(link.dataset.quickFilter);
        updateCategoryPills();
        renderListings();
      });
    });

    // Interactive 3D Map Pins & Corridor Focus Switcher
    const mapCard = document.getElementById('kitwe-map-canvas');

    function selectMapPin(pin) {
      if (!pin) return;
      const prop = PROPERTIES.find((p) => p.id === pin.dataset.propId);
      if (!prop) return;
      document.querySelectorAll('.map-pin-btn').forEach((b) => b.classList.remove('active'));
      pin.classList.add('active');
      const unit = prop.unitLabel || 'day';
      setText('map-preview-title', prop.title);
      setText(
        'map-preview-meta',
        `${prop.address} · ${prop.beds} Beds · ${prop.baths} Baths · ${formatPropNightly(prop)}/${unit}`
      );
      const previewBtn = document.getElementById('map-preview-btn');
      if (previewBtn) previewBtn.dataset.propId = prop.id;
    }

    document.querySelectorAll('.map-pin-btn').forEach((pin) => {
      pin.addEventListener('click', () => selectMapPin(pin));
    });

    document.querySelectorAll('.map-corridor-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.mapCorridor || 'all';
        const corridor = ALLOWED_CORRIDORS.has(raw) ? raw : 'all';
        document.querySelectorAll('.map-corridor-btn').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        if (mapCard) mapCard.setAttribute('data-corridor', corridor);
        if (corridor !== 'all') {
          const firstPin = Array.from(document.querySelectorAll('.map-pin-btn')).find(
            (pin) => pin.dataset.city === corridor
          );
          if (firstPin) selectMapPin(firstPin);
        }
      });
    });

    document.getElementById('map-preview-btn')?.addEventListener('click', (e) => {
      openPropertyModal(e.currentTarget.dataset.propId);
    });

    // Calculator Events
    ['calc-tier', 'calc-nights', 'calc-shuttle'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateCalculator);
      document.getElementById(id)?.addEventListener('change', updateCalculator);
    });

    document.getElementById('calc-book-btn')?.addEventListener('click', () => {
      const selected = resolveSelectedTierProperty();
      openPropertyModal(selected ? selected.id : 'emca-1');
      showToast(`Quote attached for ${selected ? selected.title : 'EMCA Homes'} — complete your dates below!`);
    });

    // Modals & Drawers
    document.getElementById('modal-prev-btn')?.addEventListener('click', () => setModalPhoto(activePhotoIdx - 1));
    document.getElementById('modal-next-btn')?.addEventListener('click', () => setModalPhoto(activePhotoIdx + 1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('property-modal');
        closeDrawer('menu-drawer');
        return;
      }
      if (!document.getElementById('property-modal')?.classList.contains('open')) return;
      if (e.key === 'ArrowLeft') setModalPhoto(activePhotoIdx - 1);
      if (e.key === 'ArrowRight') setModalPhoto(activePhotoIdx + 1);
    });

    document.getElementById('open-menu-btn')?.addEventListener('click', () => openDrawer('menu-drawer'));

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ALLOWED_MODALS.has(btn.dataset.closeModal)) closeModal(btn.dataset.closeModal);
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.remove('open');
      });
    });

    document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (ALLOWED_DRAWERS.has(btn.dataset.closeDrawer)) closeDrawer(btn.dataset.closeDrawer);
      });
    });

    document.querySelectorAll('.drawer-backdrop').forEach((bg) => {
      bg.addEventListener('click', (e) => {
        if (e.target === bg) bg.classList.remove('open');
      });
    });

    // One-Click Copy for Official Payment & Contact Numbers (with sandbox fallback)
    document.querySelectorAll('[data-copy-value]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = String(btn.dataset.copyValue || '').trim();
        const label = String(btn.dataset.copyLabel || val).trim();
        if (!val) return;
        copyTextSafely(val, () => showToast(`Copied ${label}: ${val}`));
      });
    });

    // 1-Click Share Suite Details (Apartments.com Corporate Coordinator Feature)
    document.getElementById('modal-share-btn')?.addEventListener('click', () => {
      const p = state.activeModalProp;
      if (!p) return;
      const unit = p.unitLabel || 'day';
      const summary = `${p.title} (${p.rating}) — ${formatPropNightly(p)}/${unit} | ${p.beds} Beds, ${p.baths} Baths | ${p.address} | WhatsApp: +260 96 9235707 | Telegram: https://t.me/EMCAHomesBot`;
      copyTextSafely(summary, () => showToast(`Copied ${p.title} details to clipboard!`));
    });

    // Enforce min check-in date = today (local calendar date, not UTC)
    const toLocalIso = (d) =>
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const checkinEl = document.getElementById('book-checkin');
    if (checkinEl) {
      const maxDate = new Date();
      maxDate.setFullYear(maxDate.getFullYear() + 2);
      checkinEl.setAttribute('min', toLocalIso(new Date()));
      checkinEl.setAttribute('max', toLocalIso(maxDate));
    }

    // Stay-type allowlist derived from the official <option> values
    document.querySelectorAll('#book-stay-type option').forEach((opt) => {
      if (opt.value) ALLOWED_STAY_TYPES.add(opt.value);
    });

    // Validated Booking Inquiry Form Submission + Booking.com-Style Instant WhatsApp/Telegram Handoff
    let lastBookingSubmitAt = 0;
    document.getElementById('booking-form')?.addEventListener('submit', (e) => {
      e.preventDefault();

      // VibeSec: client-side anti-spam cooldown
      const now = Date.now();
      if (now - lastBookingSubmitAt < BOOKING_COOLDOWN_MS) {
        showToast('Please wait a moment before sending another inquiry.');
        return;
      }

      const nameInput = document.getElementById('book-name');
      const contactInput = document.getElementById('book-contact');
      const checkinInput = document.getElementById('book-checkin');
      const stayTypeInput = document.getElementById('book-stay-type');

      const name = sanitizeGuestText(nameInput?.value, 100);
      const contact = sanitizeGuestText(contactInput?.value, 120);
      const checkin = String(checkinInput?.value || '').trim();
      const rawStay = String(stayTypeInput?.value || '').trim();
      const stayType = ALLOWED_STAY_TYPES.has(rawStay) ? rawStay : (ALLOWED_STAY_TYPES.values().next().value || 'Short Stay');

      if (name.length < 2 || contact.length < 5 || !checkin) {
        showToast('Please enter your name, phone/email, and check-in date.');
        return;
      }

      const validContact =
        /^\+?[0-9\s()-]{7,20}$/.test(contact) || /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(contact);
      if (!validContact) {
        showToast('Please enter a valid phone number (e.g. +260 97…) or email address.');
        return;
      }

      const isoOk = /^\d{4}-\d{2}-\d{2}$/.test(checkin);
      const minIso = toLocalIso(new Date());
      const maxIso = checkinInput?.getAttribute('max') || '9999-12-31';
      if (!isoOk || Number.isNaN(Date.parse(`${checkin}T00:00:00`)) || checkin < minIso || checkin > maxIso) {
        showToast('Please choose a valid check-in date from today onwards.');
        return;
      }

      lastBookingSubmitAt = now;
      const prop = state.activeModalProp;
      const propName = prop ? prop.title : 'EMCA Homes';
      const rateText = prop ? `${formatPropNightly(prop)}/${prop.unitLabel || 'day'}` : '';
      const msgText = `Hello EMCA Homes! I would like to book ${propName}${rateText ? ` (${rateText})` : ''}.\nName: ${name}\nContact: ${contact}\nCheck-in: ${checkin}\nStay Type: ${stayType}`;

      const waLink = document.getElementById('booking-wa-link');
      if (waLink) {
        waLink.href = safeExternalUrl(`https://wa.me/260969235707?text=${encodeURIComponent(msgText)}`);
      }
      setText(
        'booking-handoff-summary',
        `${propName} · Check-in ${checkin} · ${stayType} · Guest: ${name} (${contact})`
      );
      document.getElementById('booking-handoff-box')?.classList.add('visible');
      showToast(`Inquiry ready for ${propName} — tap WhatsApp or Telegram to confirm instantly!`);
    });
  }

  function initScrollPolish() {
    const progressEl = document.getElementById('header-scroll-progress');
    const navLinks = Array.from(document.querySelectorAll('.header-center .nav-link[href^="#"]'));
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute('href') || '';
        return {
          link,
          section: /^#[a-zA-Z][a-zA-Z0-9_-]*$/.test(href) ? document.getElementById(href.slice(1)) : null,
        };
      })
      .filter((item) => item.section);

    let ticking = false;
    function updateScroll() {
      ticking = false;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progressEl && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        progressEl.style.width = `${pct.toFixed(1)}%`;
      }

      const offset = window.scrollY + 140;
      let activeItem = null;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].section.offsetTop <= offset) {
          activeItem = sections[i];
        }
      }
      navLinks.forEach((l) => l.classList.toggle('is-active', Boolean(activeItem && activeItem.link === l)));
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScroll);
        }
      },
      { passive: true }
    );
    updateScroll();
  }

  function initEmcaSupportHub() {
    const hub = document.getElementById('emca-support-hub');
    const launcher = document.getElementById('emca-support-launcher');
    const popover = document.getElementById('emca-support-popover');
    const closeBtn = document.getElementById('emca-support-close');
    const tgLink = document.getElementById('emca-bot-telegram');
    const waLink = document.getElementById('emca-bot-whatsapp');
    const waDesc = document.getElementById('emca-bot-whatsapp-desc');
    const waPill = document.getElementById('emca-bot-whatsapp-pill');
    const launcherSub = document.getElementById('emca-launcher-sub');
    if (!hub || !launcher || !popover) return;

    // Hydrate bot channels from EMCA_SUPPORT_BOTS config
    if (tgLink) {
      const safeTg = safeExternalUrl(EMCA_SUPPORT_BOTS.telegram.url);
      if (safeTg !== '#') {
        tgLink.setAttribute('href', safeTg);
        tgLink.setAttribute('target', '_blank');
        tgLink.setAttribute('rel', 'noopener noreferrer');
      }
    }

    const safeWaBot = EMCA_SUPPORT_BOTS.whatsapp.url ? safeExternalUrl(EMCA_SUPPORT_BOTS.whatsapp.url) : '#';
    const waBotReady = safeWaBot !== '#';

    if (waLink) {
      if (waBotReady) {
        waLink.setAttribute('href', safeWaBot);
        waLink.setAttribute('target', '_blank');
        waLink.setAttribute('rel', 'noopener noreferrer');
        waLink.removeAttribute('data-bot-pending');
        if (waDesc) waDesc.textContent = EMCA_SUPPORT_BOTS.whatsapp.descLive;
        if (waPill) {
          waPill.textContent = 'Live ↗';
          waPill.classList.remove('emca-bot-pill--pending');
          waPill.classList.add('emca-bot-pill--live');
        }
      } else {
        waLink.setAttribute('href', '#emca-whatsapp-bot');
        waLink.removeAttribute('target');
        waLink.setAttribute('data-bot-pending', 'true');
        if (waDesc) waDesc.textContent = EMCA_SUPPORT_BOTS.whatsapp.descPending;
        if (waPill) {
          waPill.textContent = 'Soon';
          waPill.classList.remove('emca-bot-pill--live');
          waPill.classList.add('emca-bot-pill--pending');
        }
        waLink.addEventListener('click', (e) => {
          e.preventDefault();
          showToast('EMCA Support WhatsApp Bot link is coming soon — try our Telegram Bot now!');
        });
      }
    }

    let isOpen = false;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    const DRAG_THRESHOLD_PX = 6;
    const EDGE_PAD_PX = 10;

    function updatePopoverPlacement() {
      const rect = launcher.getBoundingClientRect();
      const popWidth = Math.min(332, window.innerWidth - 28);
      const popHeight = 320;
      const openBelow = rect.top < popHeight && window.innerHeight - rect.bottom > rect.top;
      const alignRight = rect.left + popWidth > window.innerWidth - EDGE_PAD_PX && rect.right > popWidth;
      hub.setAttribute('data-pop-v', openBelow ? 'bottom' : 'top');
      hub.setAttribute('data-pop-h', alignRight ? 'right' : 'left');
    }

    function setOpen(nextOpen) {
      isOpen = Boolean(nextOpen);
      if (isOpen) updatePopoverPlacement();
      hub.setAttribute('data-open', isOpen ? 'true' : 'false');
      launcher.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      popover.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    }

    function clampPosition(left, top) {
      const rect = launcher.getBoundingClientRect();
      const maxLeft = Math.max(EDGE_PAD_PX, window.innerWidth - rect.width - EDGE_PAD_PX);
      const maxTop = Math.max(EDGE_PAD_PX, window.innerHeight - rect.height - EDGE_PAD_PX);
      return {
        left: Math.min(maxLeft, Math.max(EDGE_PAD_PX, left)),
        top: Math.min(maxTop, Math.max(EDGE_PAD_PX, top)),
      };
    }

    launcher.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const rect = hub.getBoundingClientRect();
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      if (launcher.setPointerCapture) {
        try { launcher.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    launcher.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
        moved = true;
        hub.classList.add('is-dragging');
        hub.style.bottom = 'auto';
        hub.style.right = 'auto';
      }
      if (!moved) return;
      const pos = clampPosition(origLeft + dx, origTop + dy);
      hub.style.left = `${pos.left}px`;
      hub.style.top = `${pos.top}px`;
      if (isOpen) updatePopoverPlacement();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      hub.classList.remove('is-dragging');
      if (launcher.releasePointerCapture) {
        try { launcher.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    }

    launcher.addEventListener('pointerup', endDrag);
    launcher.addEventListener('pointercancel', endDrag);

    launcher.addEventListener('click', (e) => {
      if (moved) {
        e.preventDefault();
        moved = false;
        return;
      }
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        setOpen(false);
        launcher.focus();
      });
    }

    document.addEventListener('click', (e) => {
      if (isOpen && !hub.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        setOpen(false);
        launcher.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (hub.style.top) {
        const rect = hub.getBoundingClientRect();
        const pos = clampPosition(rect.left, rect.top);
        hub.style.left = `${pos.left}px`;
        hub.style.top = `${pos.top}px`;
      }
      if (isOpen) updatePopoverPlacement();
    }, { passive: true });
  }

  // Boot Everything
  document.addEventListener('DOMContentLoaded', () => {
    initTepuSparkFlashes();
    initUIEvents();
    initScrollPolish();
    initEmcaSupportHub();
    renderListings();
    updateCalculator();
    syncMapPinPrices();
  });
})();
