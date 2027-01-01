/**
 * ELBESH STUDIO — Interactive Frontend Engine
 * Pure vanilla JavaScript — zero external runtime dependencies.
 * Respects `prefers-reduced-motion` and keeps all work GitHub Pages ready.
 */

'use strict';

(() => {
  const DATA = window.STUDIO_DATA;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchPointer = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     ICON LIBRARY (Consistent minimalist architectural SVGs)
  ------------------------------------------------------------------------- */
  const ICONS = {
    identity: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/>
        <circle cx="12" cy="12" r="2.8"/>
      </svg>`,
    marketing: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 17l6-6 4 4 8-8"/>
        <path d="M15 7h6v6"/>
      </svg>`,
    camera: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>
        <circle cx="12" cy="14" r="3.5"/>
      </svg>`,
    production: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="8" height="8" rx="1"/>
        <rect x="13" y="3" width="8" height="12" rx="1"/>
        <rect x="3" y="13" width="8" height="8" rx="1"/>
        <circle cx="17" cy="19" r="2"/>
      </svg>`,
    web: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2.5" y="4" width="19" height="14" rx="2"/>
        <path d="M8 21h8M12 18v3"/>
        <path d="M9.5 10l-2 1.5 2 1.5M14.5 10l2 1.5-2 1.5"/>
      </svg>`,
    solutions: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3"/>
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>
      </svg>`,
    arrowRight: `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6"/>
      </svg>`,
    arrowUpRight: `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M7 17L17 7M7 7h10v10"/>
      </svg>`,
    check: `
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 6L9 17l-5-5"/>
      </svg>`,
    download: `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 20h16"/>
      </svg>`,
  };

  /* Helper to safely escape text when building HTML strings */
  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  /* ------------------------------------------------------------------------
     1. DYNAMIC CONTENT RENDERING (from assets/js/data.js)
  ------------------------------------------------------------------------- */
  const renderMarquee = () => {
    const track = document.querySelector('[data-marquee-track]');
    if (!track || !DATA) return;

    const groupMarkup = DATA.keywords
      .map(
        (kw) =>
          `<span class="marquee-item">${esc(kw)}</span><span class="marquee-sep" aria-hidden="true"></span>`
      )
      .join('');

    // Duplicate twice for seamless infinite CSS scroll
    track.innerHTML = `<div class="marquee-group">${groupMarkup}</div><div class="marquee-group" aria-hidden="true">${groupMarkup}</div>`;
  };

  const renderServices = () => {
    const grid = document.querySelector('[data-services-grid]');
    if (!grid || !DATA) return;

    grid.innerHTML = DATA.services
      .map(
        (s, i) => `
      <article class="service-card" style="--stagger: ${i * 0.07}s">
        <div>
          <div class="service-top">
            <div class="service-icon">${ICONS[s.icon] || ICONS.solutions}</div>
            <span class="service-index">${esc(s.index)}</span>
          </div>
          <p class="service-accent" style="margin-top: 26px;">${esc(s.accent)}</p>
          <h3 class="service-title">${esc(s.title)}</h3>
          <ul class="service-items">
            ${s.items.map((item) => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </div>
        <a href="#contact" class="service-link" data-preselect-service="${esc(s.title)}">
          <span>Inquire about this service</span>
          ${ICONS.arrowRight}
        </a>
      </article>`
      )
      .join('');

    // Pre-select the matching option inside the Contact form when clicked
    grid.querySelectorAll('[data-preselect-service]').forEach((link) => {
      link.addEventListener('click', () => {
        const select = document.getElementById('clientService');
        const value = link.getAttribute('data-preselect-service');
        if (select && value) {
          select.value = value;
        }
      });
    });
  };

  const renderPortfolio = () => {
    const grid = document.querySelector('[data-portfolio-grid]');
    const countAll = document.querySelector('[data-count-all]');
    if (!grid || !DATA) return;

    if (countAll) countAll.textContent = String(DATA.projects.length);

    grid.innerHTML = DATA.projects
      .map((p, i) => {
        const mediaContent = p.image
          ? `<img src="${esc(p.image)}" alt="${esc(p.name)} — ${esc(p.category)}" class="project-real-img" loading="lazy" decoding="async">`
          : `
            <div class="project-mockup mock-${esc(p.theme)}">
              <div class="mock-bg" aria-hidden="true"></div>
              <div class="mock-chrome">
                <span class="mock-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="mock-badge">Preview ${esc(p.index)}</span>
              </div>
              <div class="mock-center">
                <span class="mock-index">CASE ${esc(p.index)}</span>
                <span class="mock-brand">${esc(p.name)}</span>
                <span class="mock-tagline">${esc(p.tagline)}</span>
              </div>
              <div class="mock-footer">
                <span>${esc(p.domain)}</span>
                <span>Mockup Slot</span>
              </div>
            </div>`;

        return `
        <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer"
           class="project-card span-${esc(p.span)}"
           data-category="${esc(p.filter)}"
           data-cursor-text="Visit"
           style="transition-delay: ${(i % 2) * 0.08}s"
           aria-label="Visit ${esc(p.name)} website (opens in a new tab)">
          <div class="project-media">
            ${mediaContent}
            <div class="project-overlay">
              <span class="overlay-domain">${esc(p.domain)}</span>
              <span class="overlay-visit">Visit Site ${ICONS.arrowUpRight}</span>
            </div>
          </div>
          <div class="project-meta">
            <div>
              <h3 class="project-name">${esc(p.name)}</h3>
              <p class="project-cat">${esc(p.category)}</p>
            </div>
            <span class="project-arrow" aria-hidden="true">${ICONS.arrowUpRight}</span>
          </div>
        </a>`;
      })
      .join('');
  };

  /* ------------------------------------------------------------------------
     GRAPHIC DESIGN SHOWCASE + LIGHTBOX MODAL
  ------------------------------------------------------------------------- */
  const renderGraphicDesign = () => {
    const grid = document.querySelector('[data-gd-grid]');
    if (!grid || !DATA || !DATA.graphicDesign) return;

    grid.innerHTML = DATA.graphicDesign
      .map((item, i) => {
        const visual = item.image
          ? `<img src="${esc(item.image)}" alt="${esc(item.title)} — ${esc(item.category)}" class="gd-real-img" loading="lazy" decoding="async">`
          : `
            <div class="gd-canvas ${esc(item.theme)}">
              <div class="gd-canvas-art" aria-hidden="true"></div>
              <div class="gd-canvas-top">
                <span class="gd-canvas-idx">${esc(item.index)}</span>
                <span class="gd-canvas-cat">${esc(item.category)}</span>
              </div>
              <div class="gd-canvas-center">
                <span class="gd-canvas-ar font-arabic" dir="rtl" lang="ar">${esc(item.arabicTitle)}</span>
                <span class="gd-canvas-title">${esc(item.title)}</span>
              </div>
              <div class="gd-canvas-bottom">
                <span>${esc(item.tag)}</span>
                <span class="gd-slot-pill">Mockup Slot</span>
              </div>
            </div>`;

        return `
        <button type="button" class="gd-card gd-ratio-${esc(item.ratio.replace('/', '-'))}"
                data-gd-category="${esc(item.filter)}"
                data-gd-index="${i}"
                data-cursor-text="View"
                style="transition-delay: ${(i % 3) * 0.07}s"
                aria-label="Preview ${esc(item.title)}">
          <div class="gd-media">
            ${visual}
            <div class="gd-hover-veil">
              <span class="gd-view-pill">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/>
                </svg>
                <span>Preview Concept</span>
              </span>
            </div>
          </div>
          <div class="gd-meta">
            <div>
              <h3 class="gd-title">${esc(item.title)}</h3>
              <p class="gd-sub">${esc(item.tag)}</p>
            </div>
            <span class="gd-ar font-arabic" dir="rtl" lang="ar">${esc(item.arabicTitle)}</span>
          </div>
        </button>`;
      })
      .join('');

    // Pre-select Digital Design service when clicking section CTA
    const inquireBtn = document.querySelector('[data-gd-inquire]');
    if (inquireBtn) {
      inquireBtn.addEventListener('click', () => {
        const select = document.getElementById('clientService');
        if (select) select.value = 'Digital Design & Creative Production';
      });
    }

    // Lightbox modal binding
    const modal = document.getElementById('gdModal');
    if (!modal) return;
    const modalMedia = modal.querySelector('[data-gd-modal-media]');
    const modalCat = modal.querySelector('[data-gd-modal-cat]');
    const modalAr = modal.querySelector('[data-gd-modal-ar]');
    const modalTitle = modal.querySelector('[data-gd-modal-title]');
    const modalTag = modal.querySelector('[data-gd-modal-tag]');
    const modalDesc = modal.querySelector('[data-gd-modal-desc]');
    const modalCta = modal.querySelector('[data-gd-modal-cta]');
    const closers = modal.querySelectorAll('[data-gd-close]');

    const closeModal = () => {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
      window.setTimeout(() => {
        if (!modal.classList.contains('is-open')) modal.hidden = true;
      }, 280);
    };

    const openModal = (item) => {
      modalCat.textContent = item.category;
      modalAr.textContent = item.arabicTitle;
      modalTitle.textContent = item.title;
      modalTag.textContent = item.tag;
      modalDesc.textContent = item.description;

      if (item.image) {
        modalMedia.innerHTML = `<img src="${esc(item.image)}" alt="${esc(item.title)}" class="gd-modal-img">`;
      } else {
        modalMedia.innerHTML = `
          <div class="gd-canvas ${esc(item.theme)} gd-modal-canvas">
            <div class="gd-canvas-art" aria-hidden="true"></div>
            <div class="gd-canvas-top">
              <span class="gd-canvas-idx">${esc(item.index)}</span>
              <span class="gd-canvas-cat">${esc(item.category)}</span>
            </div>
            <div class="gd-canvas-center">
              <span class="gd-canvas-ar font-arabic" dir="rtl" lang="ar">${esc(item.arabicTitle)}</span>
              <span class="gd-canvas-title">${esc(item.title)}</span>
            </div>
            <div class="gd-canvas-bottom">
              <span>${esc(item.tag)}</span>
              <span class="gd-slot-pill">Ready for Artwork</span>
            </div>
          </div>`;
      }

      modal.hidden = false;
      window.requestAnimationFrame(() => modal.classList.add('is-open'));
      document.body.style.overflow = 'hidden';
    };

    grid.querySelectorAll('.gd-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-gd-index'));
        if (DATA.graphicDesign[idx]) openModal(DATA.graphicDesign[idx]);
      });
    });

    closers.forEach((btn) => btn.addEventListener('click', closeModal));
    if (modalCta) {
      modalCta.addEventListener('click', () => {
        const select = document.getElementById('clientService');
        if (select) select.value = 'Digital Design & Creative Production';
        closeModal();
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  };

  const initGraphicDesignFilters = () => {
    const bar = document.querySelector('[data-gd-filter-bar]');
    if (!bar) return;

    const buttons = bar.querySelectorAll('.gd-filter-btn');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-gd-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        document.querySelectorAll('.gd-card').forEach((card) => {
          const cat = card.getAttribute('data-gd-category');
          const show = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !show);
          if (show) {
            window.requestAnimationFrame(() => card.classList.add('is-visible'));
          }
        });
      });
    });
  };

  /* ------------------------------------------------------------------------
     SUCCESS PARTNERS LOGO CURTAIN
  ------------------------------------------------------------------------- */
  const renderPartners = () => {
    const track = document.querySelector('[data-partners-track]');
    if (!track || !DATA || !DATA.partners || !DATA.partners.length) return;

    const buildGroup = (isClone) => {
      const items = DATA.partners
        .map((partner) => {
          const inner = `
            <div class="partner-tile" title="${esc(partner.name)}">
              <img src="${esc(partner.logo)}" alt="${isClone ? '' : esc(partner.name)}" class="partner-logo" loading="lazy" decoding="async">
            </div>`;
          return partner.url
            ? `<a href="${esc(partner.url)}" target="_blank" rel="noopener noreferrer" class="partner-link" aria-label="${esc(partner.name)}">${inner}</a>`
            : inner;
        })
        .join('');
      return `<div class="partners-group"${isClone ? ' aria-hidden="true"' : ''}>${items}</div>`;
    };

    track.innerHTML = `${buildGroup(false)}${buildGroup(true)}`;
  };

  const renderProducts = () => {
    const container = document.querySelector('[data-products-container]');
    if (!container || !DATA || !DATA.products.length) return;

    const featured = DATA.products.find((p) => p.featured) || DATA.products[0];
    const others = DATA.products.filter((p) => p !== featured);

    const featuredHtml = `
      <article class="product-featured" data-reveal>
        <div class="product-media">
          <img src="${esc(featured.image)}" alt="${esc(featured.alt)}" loading="lazy" decoding="async">
          <span class="product-badge-float">${esc(featured.badge)}</span>
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span>${esc(featured.format)}</span>
            <span class="product-index">Product ${esc(featured.index)}</span>
          </div>
          <h3 class="product-title">${esc(featured.title)}</h3>
          <p class="product-desc">${esc(featured.description)}</p>
          <ul class="product-features">
            ${featured.features
              .map(
                (f) => `
              <li>
                ${ICONS.check}
                <span><strong>${esc(f.label)}:</strong> ${esc(f.detail)}</span>
              </li>`
              )
              .join('')}
          </ul>
          <div class="product-actions">
            <a href="${esc(featured.downloadUrl)}" target="_blank" rel="noopener noreferrer"
               class="btn btn-dark" data-cursor-text="Get">
              ${ICONS.download}
              <span>${esc(featured.ctaLabel || 'Download')}</span>
            </a>
          </div>
        </div>
      </article>`;

    const othersHtml = others
      .map(
        (prod) => `
      <article class="product-card-compact" data-reveal>
        <div class="product-media">
          <img src="${esc(prod.image)}" alt="${esc(prod.alt)}" loading="lazy" decoding="async">
          <span class="product-badge-float">${esc(prod.badge)}</span>
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span>${esc(prod.format)}</span>
            <span class="product-index">#${esc(prod.index)}</span>
          </div>
          <h3 class="product-title">${esc(prod.title)}</h3>
          <p class="product-desc">${esc(prod.description)}</p>
          <div class="product-actions">
            <a href="${esc(prod.downloadUrl)}" target="_blank" rel="noopener noreferrer"
               class="btn btn-outline-dark" data-cursor-text="Get">
              ${ICONS.download}
              <span>${esc(prod.ctaLabel || 'Download')}</span>
            </a>
          </div>
        </div>
      </article>`
      )
      .join('');

    const soonHtml = `
      <div class="product-soon-slot" data-reveal style="--d: 0.1s">
        <span class="soon-tag">Coming Soon</span>
        <p class="soon-title">More Studio Releases</p>
        <p class="soon-desc">
          Brand templates, design assets, and digital toolkits are actively in production.
        </p>
      </div>`;

    container.innerHTML = `${featuredHtml}<div class="products-grid-more">${othersHtml}${soonHtml}</div>`;
  };

  const renderStrengths = () => {
    const list = document.querySelector('[data-why-list]');
    if (!list || !DATA) return;

    list.innerHTML = DATA.strengths
      .map(
        (item, i) => `
      <div class="why-row" data-reveal style="--d: ${i * 0.06}s">
        <span class="why-index">${esc(item.index)}</span>
        <h3 class="why-title">${esc(item.title)}</h3>
        <p class="why-desc">${esc(item.description)}</p>
        <span class="why-tag">${esc(item.tag)}</span>
      </div>`
      )
      .join('');
  };

  /* ------------------------------------------------------------------------
     2. LOGO LOADER SCREEN (LogoLoader-2x.gif)
  ------------------------------------------------------------------------- */
  const initIntro = () => {
    const intro = document.querySelector('[data-intro-screen]');
    let timer = null;
    let done = false;

    const unlock = () => {
      if (done) return;
      done = true;
      if (timer) window.clearTimeout(timer);
      document.body.classList.remove('intro-active');
      document.body.classList.add('page-ready');
      if (intro) intro.classList.add('is-done');
    };

    if (!intro || prefersReducedMotion) {
      unlock();
      return;
    }

    // Hold ~3.3s so 2x LogoLoader-2x.gif completes البش ستوديو reveal + brief hold
    timer = window.setTimeout(unlock, 3300);
  };

  /* ------------------------------------------------------------------------
     3. HERO CONCEPT CYCLER (CREATE. / DESIGN. / BUILD. / IMPACT.)
  ------------------------------------------------------------------------- */
  const initConceptCycler = () => {
    const container = document.querySelector('[data-concept-cycler]');
    if (!container || !DATA || !DATA.heroConcepts.length) return;

    const words = DATA.heroConcepts;
    container.innerHTML = words
      .map(
        (word, idx) =>
          `<span class="cycler-word${idx === 0 ? ' is-active' : ''}">${esc(word)}</span>`
      )
      .join('');

    if (prefersReducedMotion || words.length < 2) return;

    const spans = container.querySelectorAll('.cycler-word');
    let current = 0;

    window.setInterval(() => {
      const prev = spans[current];
      current = (current + 1) % spans.length;
      const next = spans[current];

      prev.classList.remove('is-active');
      prev.classList.add('is-exit');

      next.classList.remove('is-exit');
      next.classList.add('is-active');

      window.setTimeout(() => prev.classList.remove('is-exit'), 700);
    }, 2400);
  };

  /* ------------------------------------------------------------------------
     4. HERO INTERACTIVE GEOMETRIC CANVAS
  ------------------------------------------------------------------------- */
  const initHeroCanvas = () => {
    const canvas = document.querySelector('[data-hero-canvas]');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let points = [];
    let pointer = { x: -9999, y: -9999 };
    let rafId = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 22 : width < 1100 ? 34 : 48;
      points = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 640 ? 110 : 155;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Subtle pointer repulsion on desktop
        const dxp = p.x - pointer.x;
        const dyp = p.y - pointer.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP > 0 && distP < 140) {
          p.x += (dxp / distP) * 0.55;
          p.y += (dyp / distP) * 0.55;
        }

        // Draw links
        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.16;
            ctx.strokeStyle = `rgba(0, 217, 245, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        // Draw node
        ctx.fillStyle = 'rgba(0, 217, 245, 0.42)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const hero = canvas.closest('.hero');
    if (hero && !isTouchPointer) {
      hero.addEventListener('pointermove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        pointer.x = x;
        pointer.y = y;
        hero.style.setProperty('--mx', `${x.toFixed(1)}px`);
        hero.style.setProperty('--my', `${y.toFixed(1)}px`);
      });
      hero.addEventListener('pointerleave', () => {
        pointer.x = -9999;
        pointer.y = -9999;
        hero.style.setProperty('--mx', '50%');
        hero.style.setProperty('--my', '45%');
      });
    }

    // Pause animation when hero is scrolled out of view for great performance
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0].isIntersecting;
        if (visible && !rafId) {
          rafId = window.requestAnimationFrame(draw);
        } else if (!visible && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0 }
    );

    resize();
    io.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
  };

  /* ------------------------------------------------------------------------
     5. HEADER, MOBILE MENU, SCROLL PROGRESS & ACTIVE SPY
  ------------------------------------------------------------------------- */
  const initNavigation = () => {
    const header = document.querySelector('[data-header]');
    const nav = document.querySelector('[data-nav]');
    const toggle = document.querySelector('[data-nav-toggle]');
    const backdrop = document.querySelector('[data-nav-backdrop]');
    const progress = document.querySelector('[data-scroll-progress]');
    const fabTop = document.querySelector('[data-fab-top]');
    const backTopBtns = document.querySelectorAll('[data-back-top], [data-fab-top]');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = Array.from(document.querySelectorAll('main section[id]'));

    const setMenuOpen = (open) => {
      if (!nav || !toggle || !backdrop) return;
      nav.classList.toggle('is-open', open);
      toggle.classList.toggle('is-active', open);
      backdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    if (toggle) {
      toggle.addEventListener('click', () => {
        setMenuOpen(!nav.classList.contains('is-open'));
      });
    }
    if (backdrop) {
      backdrop.addEventListener('click', () => setMenuOpen(false));
    }
    if (nav) {
      nav.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => setMenuOpen(false));
      });
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });

    // Back-to-top actions
    backTopBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });

    // Subtle parallax elements
    const parallaxEls = document.querySelectorAll('[data-parallax]');

    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (header) {
        header.classList.toggle('is-scrolled', y > 40);
      }
      if (progress) {
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
      if (fabTop) {
        fabTop.classList.toggle('is-visible', y > 540);
      }

      // Active navigation link spy
      let activeId = 'home';
      const offset = y + 180;
      sections.forEach((sec) => {
        if (sec.offsetTop <= offset) {
          activeId = sec.id;
        }
      });
      // Map secondary sections cleanly
      if (activeId === 'partners') {
        activeId = 'graphic-design';
      } else if (activeId === 'why-us' || activeId === 'founder') {
        activeId = 'products';
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === `#${activeId}`);
      });

      // Gentle parallax on desktop
      if (!prefersReducedMotion && !isTouchPointer && y < window.innerHeight * 1.2) {
        parallaxEls.forEach((el) => {
          const factor = parseFloat(el.getAttribute('data-parallax')) || 0.05;
          el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  };

  /* ------------------------------------------------------------------------
     6. PORTFOLIO FILTER TABS
  ------------------------------------------------------------------------- */
  const initPortfolioFilters = () => {
    const bar = document.querySelector('[data-filter-bar]');
    if (!bar) return;

    const buttons = bar.querySelectorAll('.filter-btn');
    const getCards = () => document.querySelectorAll('.project-card');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        getCards().forEach((card) => {
          const cat = card.getAttribute('data-category');
          const show = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !show);
          if (show) {
            // Re-ensure visibility when switching tabs
            window.requestAnimationFrame(() => card.classList.add('is-visible'));
          }
        });
      });
    });
  };

  /* ------------------------------------------------------------------------
     7. SCROLL REVEAL OBSERVER
  ------------------------------------------------------------------------- */
  const initScrollReveals = () => {
    const targets = document.querySelectorAll('[data-reveal], .service-card, .project-card, .gd-card');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    targets.forEach((el) => observer.observe(el));
  };

  /* ------------------------------------------------------------------------
     7B. ANIMATED HIGHLIGHTER, HAND-DRAWN CIRCLE & UNDERLINE MARKS
  ------------------------------------------------------------------------- */
  const initAnimatedMarks = () => {
    const circleMarks = document.querySelectorAll('mark.hl-circle');
    const underlineMarks = document.querySelectorAll('mark.hl-underline');
    const allMarks = document.querySelectorAll('mark.hl, mark.hl-circle, mark.hl-underline');
    if (!allMarks.length) return;

    const svgNS = 'http://www.w3.org/2000/svg';

    // Inject organic hand-drawn double-stroke ellipse SVG into each .hl-circle
    circleMarks.forEach((el) => {
      if (el.querySelector('.mark-svg')) return;
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'mark-svg');
      svg.setAttribute('viewBox', '0 0 220 74');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');

      const p1 = document.createElementNS(svgNS, 'path');
      p1.setAttribute('class', 'mark-path');
      p1.setAttribute('pathLength', '1');
      p1.setAttribute(
        'd',
        'M18,22 C54,4 166,2 204,21 C222,30 218,54 188,63 C146,75 62,74 22,58 C0,49 2,30 26,18'
      );

      const p2 = document.createElementNS(svgNS, 'path');
      p2.setAttribute('class', 'mark-path mark-path-2');
      p2.setAttribute('pathLength', '1');
      p2.setAttribute(
        'd',
        'M14,28 C48,8 172,7 207,27 C220,38 206,61 174,66 C126,74 56,70 18,52'
      );

      svg.appendChild(p1);
      svg.appendChild(p2);
      el.appendChild(svg);
    });

    // Inject organic curved brush underline SVG into each .hl-underline
    underlineMarks.forEach((el) => {
      if (el.querySelector('.mark-svg')) return;
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('class', 'mark-svg');
      svg.setAttribute('viewBox', '0 0 240 20');
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.setAttribute('aria-hidden', 'true');

      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('class', 'mark-path');
      path.setAttribute('pathLength', '1');
      path.setAttribute('d', 'M3,14 C56,4 152,5 237,11');

      svg.appendChild(path);
      el.appendChild(svg);
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      allMarks.forEach((m) => m.classList.add('is-marked'));
      return;
    }

    const markObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-marked');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.25,
        rootMargin: '0px 0px -45px 0px',
      }
    );

    allMarks.forEach((m) => markObserver.observe(m));
  };

  /* ------------------------------------------------------------------------
     8. CUSTOM ANIMATED CURSOR (Desktop Only)
  ------------------------------------------------------------------------- */
  const initCustomCursor = () => {
    if (isTouchPointer || prefersReducedMotion) return;

    const cursor = document.querySelector('[data-cursor]');
    const label = document.querySelector('[data-cursor-label]');
    if (!cursor || !label) return;

    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let active = false;

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      window.requestAnimationFrame(tick);
    };

    window.addEventListener(
      'pointermove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!active) {
          active = true;
          rx = mx;
          ry = my;
          document.body.classList.add('cursor-ready');
          window.requestAnimationFrame(tick);
        }
      },
      { passive: true }
    );

    document.addEventListener('pointerover', (e) => {
      const textEl = e.target.closest('[data-cursor-text]');
      const interactiveEl = e.target.closest('a, button, input, select, textarea');
      if (textEl) {
        label.textContent = textEl.getAttribute('data-cursor-text');
        document.body.classList.add('cursor-text');
        document.body.classList.remove('cursor-hover');
      } else if (interactiveEl) {
        document.body.classList.add('cursor-hover');
        document.body.classList.remove('cursor-text');
      } else {
        document.body.classList.remove('cursor-hover', 'cursor-text');
      }
    });

    document.addEventListener('pointerleave', () => {
      document.body.classList.remove('cursor-hover', 'cursor-text');
    });
  };

  /* ------------------------------------------------------------------------
     9. FUNCTIONAL CONTACT FORM (Direct WhatsApp & Mailto Handoff)
  ------------------------------------------------------------------------- */
  const initContactForm = () => {
    const form = document.querySelector('[data-contact-form]');
    const mailtoBtn = document.querySelector('[data-mailto-btn]');
    const feedback = document.querySelector('[data-form-feedback]');
    if (!form || !DATA) return;

    const getValidatedValues = () => {
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const service = form.service.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        feedback.classList.remove('is-info');
        feedback.textContent = 'Please complete your name, email, and project brief first.';
        return null;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.classList.remove('is-info');
        feedback.textContent = 'Please enter a valid email address.';
        form.email.focus();
        return null;
      }

      feedback.textContent = '';
      return { name, email, service, message };
    };

    const buildMessage = (v) =>
      `Hello Elbesh Studio!\n\nName: ${v.name}\nEmail: ${v.email}\nService: ${v.service}\n\nProject Brief:\n${v.message}`;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const values = getValidatedValues();
      if (!values) return;

      const text = encodeURIComponent(buildMessage(values));
      const waUrl = `https://wa.me/${DATA.brand.whatsappNumber}?text=${text}`;

      feedback.classList.add('is-info');
      feedback.textContent = 'Opening WhatsApp with your project brief ready to send...';
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });

    if (mailtoBtn) {
      mailtoBtn.addEventListener('click', () => {
        const values = getValidatedValues();
        if (!values) return;

        const subject = encodeURIComponent(
          `Project Inquiry: ${values.service} — ${values.name}`
        );
        const body = encodeURIComponent(buildMessage(values));

        feedback.classList.add('is-info');
        feedback.textContent = 'Opening your email app with your project brief...';
        window.location.href = `mailto:${DATA.brand.email}?subject=${subject}&body=${body}`;
      });
    }
  };

  /* ------------------------------------------------------------------------
     10. FOOTER YEAR & BOOTSTRAP
  ------------------------------------------------------------------------- */
  const initFooterYear = () => {
    const yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };

  const boot = () => {
    renderMarquee();
    renderServices();
    renderPortfolio();
    renderGraphicDesign();
    renderPartners();
    renderProducts();
    renderStrengths();
    initFooterYear();
    initConceptCycler();
    initNavigation();
    initPortfolioFilters();
    initGraphicDesignFilters();
    initScrollReveals();
    initAnimatedMarks();
    initHeroCanvas();
    initCustomCursor();
    initContactForm();
    initIntro();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
