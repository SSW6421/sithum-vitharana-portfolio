/* BottleMate V2.0 — Refined Engineering Showcase Renderer */
const $ = (id) => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const valid = u => typeof u === 'string' && /^https?:\/\//i.test(u);
const rich = v => esc(v).replace(/\*\*([^*]+)\*\*/g, '<strong class="bm-em">$1</strong>');
const paras = s => String(s || '').split(/\n\s*\n/).filter(Boolean).map(p => '<p>' + rich(p.trim()) + '</p>').join('');
const list = (items, cls = 'bm-feature-list') => items?.length ? '<ul class="' + cls + '">' + items.map(x => '<li>' + rich(x) + '</li>').join('') + '</ul>' : '';
const tags = items => items?.length ? '<div class="bm-tags">' + items.map(t => '<span>' + esc(t) + '</span>').join('') + '</div>' : '';
const action = (href, label, primary = false, external = false) => '<a class="bm-btn' + (primary ? ' bm-btn-primary' : '') + '" href="' + esc(href) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(label) + ' <span aria-hidden="true">' + (external ? '↗' : '→') + '</span></a>';

const galleries = {};
let activeGallery = null, activeIndex = 0, previousFocus = null;

function photo(item, key, idx, style = '') {
  if (!item) return '';
  const displaySrc = window.getWebpThumb ? window.getWebpThumb(item.src, '../../') : item.src;
  const prio = (key === 'hero' || String(style).includes('hero')) ? 'fetchpriority="high" ' : '';
  return '<button class="bm-photo ' + style + '" type="button" data-gallery="' + esc(key) + '" data-index="' + idx + '" aria-label="Enlarge ' + esc(item.caption || 'project photograph') + '"><span class="bm-photo-frame"><img ' + prio + 'decoding="async" src="' + esc(displaySrc) + '" alt="' + esc(item.caption || 'Project photograph') + '"><span class="bm-photo-zoom" aria-hidden="true">↗</span></span>' + (item.caption ? '<span class="bm-caption">' + esc(item.caption) + '</span>' : '') + '</button>';
}

function gallery(key, items, style = '') {
  if (!items?.length) return '';
  galleries[key] = items;
  return '<div class="bm-gallery ' + style + '">' + items.map((it, i) => photo(it, key, i)).join('') + '</div>';
}

function featured(key, items, idx = 0, style = '') {
  if (!items?.[idx]) return '';
  galleries[key] = items;
  return photo(items[idx], key, idx, style);
}

function video(v, title = '', caption = '') {
  if (!v?.src) return '';
  return '<figure class="bm-video"><video controls playsinline preload="none" ' + (v.poster ? 'poster="' + esc(v.poster) + '"' : '') + '><source src="' + esc(v.src) + '" type="video/mp4"></video><figcaption><strong>' + esc(title || 'Project demonstration') + '</strong>' + (caption || v.caption ? '<span>' + esc(caption || v.caption) + '</span>' : '') + '</figcaption></figure>';
}

function embed(url, title) {
  return valid(url) ? '<figure class="bm-video"><iframe allowfullscreen loading="lazy" title="' + esc(title) + '" src="' + esc(url) + '"></iframe><figcaption>' + esc(title) + '</figcaption></figure>' : '';
}

function downloads(items) {
  return items?.length ? '<div class="bm-actions">' + items.map(d => action(d.src, d.title + ' (PDF)', false, true)).join('') + '</div>' : '';
}

function renderPage(d) {
  const m = d.media || {}, images = k => m[k]?.images || [], videos = k => m[k]?.videos || [];
  const hero = images('hero')[0] || (d.coverImage ? { src: d.coverImage, caption: 'BottleMate V2.0 — Complete product kit' } : null);
  const hasDemo = videos('evaluation').length || images('evaluation').length || valid(d.demoVideoUrl);

  $('bm-hero').innerHTML =
    '<div class="bm-wrap">' +
      '<a class="bm-back" href="../../index.html#projects">← Back to Projects</a>' +
      '<div class="bm-hero-grid">' +
        '<div class="bm-hero-copy">' +
          '<div class="bm-kicker">' + esc(d.category) + ' <span class="bm-badge">' + esc(d.badge) + '</span></div>' +
          '<h1>' + esc(d.title) + '</h1>' +
          '<p class="bm-tagline">' + esc(d.tagline) + '</p>' +
          '<div class="bm-copy">' + paras(d.heroIntro || d.summary) + '</div>' +
          '<div class="bm-meta">' +
            '<div><span>Project</span><b>' + esc(d.projectType) + '</b></div>' +
            '<div><span>Period</span><b>' + esc(d.developmentPeriod) + '</b></div>' +
            '<div><span>Team</span><b>' + esc(d.teamSummary) + '</b></div>' +
          '</div>' +
          '<div class="bm-actions">' +
            (valid(d.productWebsiteUrl) ? action(d.productWebsiteUrl, 'Visit Product Website', true, true) : '') +
            (hasDemo ? action('#demonstration', 'Watch Demonstration') : '') +
            (valid(d.githubUrl) ? action(d.githubUrl, 'View on GitHub', false, true) : '') +
          '</div>' +
        '</div>' +
        (hero ? featured('hero', [hero], 0, 'bm-hero-photo') : '') +
      '</div>' +
    '</div>';

  const sections = [];
  function sec(id, kicker, title, html, nav = title, supporting = '') {
    if (html) sections.push({ id, kicker, title, html, nav, supporting });
  }
  const copy = (s, wide = false) => '<div class="bm-copy' + (wide ? ' bm-copy-wide' : '') + '">' + paras(s) + '</div>';

  // 01. Overview
  sec('overview', '01 / Project Overview', 'From a timer to actual intake',
    copy(d.overview, true) +
    '<div class="bm-highlights">' + (d.highlights || []).map(x => '<div><span aria-hidden="true">●</span>' + esc(x) + '</div>').join('') + '</div>' +
    '<div class="bm-system"><div class="bm-eyebrow">SYSTEM AT A GLANCE</div><div class="bm-flow">' +
      [['Sense', 'Load cell + HX711'], ['Process', 'ESP32-C3 · filtering & detection'], ['Decide', 'Adaptive reminder logic'], ['Respond', 'OLED · light ring · Android app']]
        .map(([a, b], i) => '<div><span>0' + (i + 1) + '</span><b>' + a + '</b><small>' + b + '</small></div>').join('') +
    '</div></div>' +
    (d.researchValidation ? '<div class="bm-research"><h3>Research &amp; validation</h3>' + copy(d.researchValidation) + '</div>' : ''),
    'Overview');

  // 02. Product Demonstration
  if (hasDemo) {
    sec('demonstration', '02 / Evaluation', 'Product Demonstration',
      copy(d.demoIntro, true) +
      (d.evaluationDate ? '<div class="bm-date">' + esc(d.evaluationDate) + '</div>' : '') +
      (videos('evaluation').length ? videos('evaluation').map((v, i) => video(v, i === 0 ? d.demoTitle : 'Additional demonstration', i === 0 ? d.demoCaption : '')).join('') : embed(d.demoVideoUrl, d.demoTitle || 'Product demonstration')) +
      gallery('evaluation', images('evaluation'), 'bm-gallery-three'),
      'Demo');
  }

  // 03. My Engineering Contributions
  sec('contributions', '03 / Individual Contribution', 'My Engineering Contributions',
    '<div class="bm-contribution">' + copy(d.myContributionsIntro) + list(d.myContributionsList) + '</div>',
    'My Contributions');

  // 04. The Smart Base
  const sbImages = images('smart-base');
  const interfacesHtml = d.smartBaseInterfaces?.length
    ? '<div class="bm-interfaces">' + d.smartBaseInterfaces.map(it => '<div><h4>' + esc(it.title) + '</h4><p>' + rich(it.description) + '</p></div>').join('') + '</div>'
    : '';
  sec('smart-base', '04 / Standalone Device', 'The Smart Base',
    '<div class="bm-split">' + featured('smart-base', sbImages, 0, 'bm-featured') +
      '<div>' + copy(d.smartBaseDescription) + list(d.smartBaseFeatures) + '</div></div>' +
    interfacesHtml +
    (sbImages.length > 1 ? gallery('smart-base-more', sbImages.slice(1), 'bm-gallery-two') : '') +
    (images('oled-interface').length ? '<h3>128 &times; 64 OLED Interface</h3>' + gallery('oled-interface', images('oled-interface'), 'bm-oled-grid') : '') +
    videos('firmware').map(v => video(v, 'Standalone base demonstration')).join(''),
    'Smart Base',
    d.smartBaseTagline || 'Intelligence in a compact form.');

  // 05. Hardware Engineering
  const hardware = images('hardware');
  const hwSubs = d.hardwareSubsections || [];
  galleries.hardware = hardware;
  sec('hardware', '05 / Electronics & PCB Fabrication', 'Hardware Engineering',
    copy(d.hardwareIntro, true) +
    '<div class="bm-hardware-rows">' + hwSubs.map((s, i) =>
      '<div class="bm-split bm-hardware-row ' + (i % 2 ? 'bm-reverse' : '') + '">' +
        '<div class="bm-hardware-text"><span class="bm-eyebrow">0' + (i + 1) + '</span><h3>' + esc(s.title) + '</h3>' + copy(s.description) + '</div>' +
        photo(hardware[i], 'hardware', i, 'bm-tech-featured') +
      '</div>'
    ).join('') + '</div>' +
    (hardware.length > hwSubs.length
      ? '<h3>' + esc(d.hardwareCopperLabel || 'Two-layer PCB — Top and Bottom Copper Layouts') + '</h3>' +
        gallery('hardware-extra', hardware.slice(hwSubs.length), 'bm-gallery-two bm-tech')
      : '') +
    downloads(m.hardware?.documents),
    'Hardware');

  // 06. Mechanical Design & Enclosure (2x2 balanced CAD + enclosure layout)
  const mech = images('mechanical');
  const mechTop = mech.slice(0, 2);
  const mechBottom = mech.slice(2);
  sec('mechanical', '06 / Fusion 360 & Product Manufacturing', 'Mechanical Design',
    copy(d.mechanicalDescription, true) +
    (mechTop.length ? gallery('mechanical-top', mechTop, 'bm-gallery-two bm-tech bm-cad-pair') : '') +
    (mechBottom.length ? gallery('mechanical-bottom', mechBottom, 'bm-gallery-two bm-tech bm-cad-pair') : '') +
    videos('mechanical').map(v => video(v, 'Enclosure development')).join('') +
    downloads(m.mechanical?.documents),
    'Mechanical Design');

  // 07. Firmware & Connectivity
  sec('firmware', '07 / Embedded Intelligence', 'Firmware &amp; Connectivity',
    copy(d.firmwareOverview, true) + list(d.firmwareHighlights) +
    (d.firmwareTimeline?.length ? '<h3>Development Milestones</h3><div class="bm-timeline">' + d.firmwareTimeline.map((x, i) => '<div><span>0' + (i + 1) + '</span><h4>' + esc(x.title) + '</h4><p>' + esc(x.description) + '</p></div>').join('') + '</div>' : '') +
    gallery('firmware', images('firmware'), 'bm-tech') +
    (valid(d.firmwareDocsUrl) ? action(d.firmwareDocsUrl, 'Firmware documentation', false, true) : ''),
    'Firmware');

  // 08. Android Companion Application
  const appLight = images('app-light'), appDark = images('app-dark');
  sec('mobile-app', '08 / Connected Experience', 'Android Application',
    copy(d.appIntro, true) + list(d.appFeatures) + tags(d.appTechnologies) +
    (appLight.length ? '<div class="bm-app-group"><div class="bm-group-head"><span>Light Theme</span><p>Clean, accessible and informative.</p></div>' + gallery('app-light', appLight, 'bm-phone-grid') + '</div>' : '') +
    (appDark.length ? '<div class="bm-app-group"><div class="bm-group-head"><span>Dark Theme</span><p>Designed for a comfortable viewing experience.</p></div>' + gallery('app-dark', appDark, 'bm-phone-grid') + '</div>' : '') +
    [...videos('app-light'), ...videos('app-dark')].map(v => video(v, 'Application walkthrough')).join('') +
    (!videos('app-light').length && !videos('app-dark').length ? embed(d.appWalkthroughVideoUrl, 'Application walkthrough') : ''),
    'Mobile App',
    d.appTagline || 'Your hydration, in your hands.');

  // 09. Beyond the Prototype (Product Experience) + Product Website
  const pkg = images('packaging');
  const pkgBox = pkg.slice(0, 2);
  const pkgManuals = pkg.slice(2, 4);
  const pkgWarranty = pkg.slice(4, 6);
  const pkgLabel = pkg.slice(6, 7);

  const expGroupsHtml = pkg.length ? (
    '<div class="bm-exp-grid">' +
      (pkgBox.length ? '<div class="bm-exp-block"><div><span class="bm-eyebrow">A / Product Packaging</span><h3>' + esc(d.packagingTitle || 'Product Packaging') + '</h3><p class="bm-copy">' + rich(d.packagingDescription || '') + '</p></div>' + gallery('pkg-box', pkgBox, 'bm-gallery-two') + '</div>' : '') +
      (pkgManuals.length ? '<div class="bm-exp-block"><div><span class="bm-eyebrow">B / User Documentation</span><h3>' + esc(d.manualsTitle || 'Designed to Get Started') + '</h3><p class="bm-copy">' + rich(d.manualsDescription || '') + '</p><div class="bm-pill-row"><span class="bm-pill">A3 Fold-Out Manual</span><span class="bm-pill">A5 Quick-Start Guide</span></div></div>' + gallery('pkg-manuals', pkgManuals, 'bm-gallery-two bm-tech') + '</div>' : '') +
      (pkgWarranty.length ? '<div class="bm-exp-block"><div><span class="bm-eyebrow">C / Warranty Card</span><h3>' + esc(d.warrantyTitle || 'Designed with Confidence') + '</h3>' + (d.warrantyHighlight ? '<div class="bm-pill-row"><span class="bm-pill">' + esc(d.warrantyHighlight) + '</span></div>' : '') + '<p class="bm-copy">' + rich(d.warrantyDescription || '') + '</p></div>' + gallery('pkg-warranty', pkgWarranty, 'bm-gallery-two bm-tech') + '</div>' : '') +
      (pkgLabel.length ? '<div class="bm-exp-block bm-exp-split"><div><span class="bm-eyebrow">D / Product Identification</span><h3>' + esc(d.identificationTitle || 'Attention to the Details') + '</h3><p class="bm-copy">' + rich(d.identificationDescription || '') + '</p></div>' + gallery('pkg-label', pkgLabel, 'bm-tech') + '</div>' : '') +
    '</div>'
  ) : '';

  sec('product-experience', '09 / Product Packaging & Documentation', d.productExperienceHeading || 'Beyond the Prototype',
    copy(d.productExperienceIntro, true) +
    (d.productDevelopmentNote ? '<div class="bm-research"><h3>Manufacturing &amp; Cost Overview</h3>' + copy(d.productDevelopmentNote) + '</div>' : '') +
    expGroupsHtml +
    downloads(m.documents?.documents),
    'Product Experience');

  // 10. Explore BottleMate (Product Website)
  if (valid(d.productWebsiteUrl) || images('website').length) {
    sec('website', '10 / Online Showcase', d.websiteHeading || 'Explore BottleMate',
      '<div class="bm-website"><div class="bm-section-bar"><div>' + copy(d.websiteDescription) + '</div>' +
      (valid(d.productWebsiteUrl) ? action(d.productWebsiteUrl, 'Visit Product Website', true, true) : '') + '</div>' +
      gallery('website', images('website'), 'bm-gallery-four bm-tech') + '</div>',
      'Website',
      d.websiteTagline || 'The complete product experience, online.');
  }

  // 11. Project Team & Technologies
  sec('team', '11 / Collaboration', 'Project Team &amp; Technologies',
    copy(d.teamCourseNote, true) + gallery('team', images('team'), 'bm-gallery-two') +
    '<div class="bm-team">' + (d.teamMembers || []).map(t => '<div><h4>' + esc(t.title) + '</h4><p>' + esc(t.description) + '</p></div>').join('') + '</div>' +
    '<h3>Technologies &amp; Tools</h3>' + tags(d.technologies) +
    '<div class="bm-actions">' +
      action('../../index.html#projects', 'Back to Projects') +
      (valid(d.productWebsiteUrl) ? action(d.productWebsiteUrl, 'Visit Product Website', true, true) : '') +
      (valid(d.githubUrl) ? action(d.githubUrl, 'View on GitHub', false, true) : '') +
    '</div>',
    'Team');

  $('bm-subnav-links').innerHTML = sections.map(s => '<a href="#' + s.id + '" data-subnav="' + s.id + '">' + esc(s.nav) + '</a>').join('');
  $('bm-sections').innerHTML = sections.map(s =>
    '<section class="bm-section" id="' + s.id + '"><div class="bm-wrap">' +
      '<div class="bm-section-head"><span class="bm-kicker">' + esc(s.kicker) + '</span><h2>' + s.title + '</h2>' +
      (s.supporting ? '<p class="bm-supporting">' + esc(s.supporting) + '</p>' : '') +
      '</div>' + s.html +
    '</div></section>'
  ).join('');
}

function showLightbox(key, index) {
  if (!galleries[key]?.[index]) return;
  activeGallery = key; activeIndex = index; previousFocus = document.activeElement;
  $('bm-lightbox').classList.remove('hidden');
  $('bm-lightbox').classList.add('flex');
  document.body.style.overflow = 'hidden';
  updateLightbox();
  $('bm-lb-close').focus();
}

function updateLightbox() {
  const a = galleries[activeGallery], item = a?.[activeIndex];
  if (!item) return;
  $('bm-lb-img').src = item.src;
  $('bm-lb-img').alt = item.caption || 'Project media';
  $('bm-lb-caption').textContent = item.caption || '';
  $('bm-lb-counter').textContent = String(activeIndex + 1).padStart(2, '0') + ' / ' + String(a.length).padStart(2, '0');
  $('bm-lb-prev').style.display = $('bm-lb-next').style.display = a.length > 1 ? '' : 'none';
}

function navigateBmLightbox(n) {
  const a = galleries[activeGallery];
  if (a) { activeIndex = (activeIndex + n + a.length) % a.length; updateLightbox(); }
}

function closeBmLightbox() {
  const b = $('bm-lightbox');
  if (b.classList.contains('hidden')) return;
  b.classList.add('hidden');
  b.classList.remove('flex');
  document.body.style.overflow = '';
  $('bm-lb-img').removeAttribute('src');
  previousFocus?.focus();
  activeGallery = null;
}

function initTechMeshCanvas() {
  const canvas = document.getElementById('tech-mesh-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, dpr = 1, particles = [], raf;
  const mouse = { x: null, y: null, radius: 170 };
  let lastScrollY = window.scrollY, scrollVelocity = 0;
  let active = !document.hidden;
  let resizeTimer = null;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.max(Math.floor((width * height) / 19000), 28), 64);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.0,
      ps: Math.random() * 0.02 + 0.008,
      pp: Math.random() * Math.PI * 2,
      d: Math.random() * 0.5 + 0.5
    }));
  }

  function draw() {
    if (!active) return;
    ctx.clearRect(0, 0, width, height);
    scrollVelocity *= 0.88;
    const isDark = document.documentElement.classList.contains('dark');
    const base = isDark ? 'rgba(98, 216, 201,' : 'rgba(0, 107, 99,';
    const maxDist = 145;
    const maxDistSq = maxDist * maxDist;
    const mouseRadSq = mouse.radius * mouse.radius;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy - scrollVelocity * 0.18 * p.d;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;

      let mouseDist = -1;
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0 && distSq < mouseRadSq) {
          mouseDist = Math.sqrt(distSq);
          const f = (mouse.radius - mouseDist) / mouse.radius;
          p.x -= (dx / mouseDist) * f * 1.15;
          p.y -= (dy / mouseDist) * f * 1.15;
        }
      }

      p.pp += p.ps;
      const pulse = Math.sin(p.pp);
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(p.r + pulse * 0.45, 0.75), 0, Math.PI * 2);
      ctx.fillStyle = `${base} ${(isDark ? 0.52 : 0.42) + pulse * 0.12})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x, dy = p.y - p2.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${base} ${(1 - dist / maxDist) * (isDark ? 0.19 : 0.13)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      if (mouseDist >= 0) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `${base} ${(1 - mouseDist / mouse.radius) * (isDark ? 0.34 : 0.24)})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
    }
    raf = requestAnimationFrame(draw);
  }

  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
  window.addEventListener('scroll', () => {
    const curY = window.scrollY;
    scrollVelocity = Math.max(Math.min(curY - lastScrollY, 35), -35);
    lastScrollY = curY;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    active = !document.hidden;
    cancelAnimationFrame(raf);
    if (active) raf = requestAnimationFrame(draw);
  });
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
  resize();
  if (active) raf = requestAnimationFrame(draw);
}

function init() {
  if (!window.bottleMateData) { $('bm-hero').innerHTML = '<p class="bm-wrap">Project content not available.</p>'; return; }
  renderPage(window.bottleMateData);
  initTechMeshCanvas();
  const syncTheme = () => { const dark = document.documentElement.classList.contains('dark'); document.querySelectorAll('.theme-icon').forEach(e => e.innerHTML = dark ? '☀' : '☾'); };
  syncTheme();
  document.querySelectorAll('.theme-toggle').forEach(b => b.addEventListener('click', () => { const dark = document.documentElement.classList.toggle('dark'); try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {} syncTheme(); }));
  const toggle = $('mobile-menu-toggle'), menu = $('mobile-menu');
  toggle?.addEventListener('click', () => { const hidden = menu.classList.toggle('hidden'); toggle.setAttribute('aria-expanded', String(!hidden)); });
  document.addEventListener('click', e => { const b = e.target.closest('[data-gallery]'); if (b) showLightbox(b.dataset.gallery, Number(b.dataset.index)); });
  $('bm-lightbox').addEventListener('click', e => { if (e.target === $('bm-lightbox')) closeBmLightbox(); });
  window.addEventListener('keydown', e => { if (!activeGallery) return; if (e.key === 'Escape') closeBmLightbox(); if (e.key === 'ArrowLeft') navigateBmLightbox(-1); if (e.key === 'ArrowRight') navigateBmLightbox(1); if (e.key === 'Tab') { const focusable = ['bm-lb-close', 'bm-lb-prev', 'bm-lb-next'].map($).filter(b => b.style.display !== 'none'); const i = focusable.indexOf(document.activeElement); if ((e.shiftKey && i === 0) || (!e.shiftKey && i === focusable.length - 1)) { e.preventDefault(); focusable[e.shiftKey ? focusable.length - 1 : 0].focus(); } } });
  let sx = 0; $('bm-lightbox').addEventListener('touchstart', e => { sx = e.changedTouches[0].clientX; }, { passive: true }); $('bm-lightbox').addEventListener('touchend', e => { let dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) navigateBmLightbox(dx < 0 ? 1 : -1); }, { passive: true });
  const nav = [...document.querySelectorAll('[data-subnav]')], sections = nav.map(a => $(a.dataset.subnav));
  function scrollSpy() { let selected = sections[0]; for (const s of sections) if (s.getBoundingClientRect().top <= 155) selected = s; nav.forEach(a => { const on = a.dataset.subnav === selected?.id; a.classList.toggle('bm-active', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); }
  window.addEventListener('scroll', scrollSpy, { passive: true }); scrollSpy();
}
document.addEventListener('DOMContentLoaded', init);
