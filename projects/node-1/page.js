/* NODE 1 — Refined Engineering Showcase Renderer */
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const valid = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);
const rich = (v) =>
  esc(v)
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="nm-em">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="nm-code">$1</code>');
const paras = (s) => String(s || '').split(/\n\s*\n/).filter(Boolean).map((p) => '<p>' + rich(p.trim()) + '</p>').join('');
const list = (items, cls = 'nm-feature-list') =>
  items?.length ? '<ul class="' + cls + '">' + items.map((x) => '<li>' + rich(x) + '</li>').join('') + '</ul>' : '';
const tags = (items) =>
  items?.length ? '<div class="nm-tags">' + items.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' : '';
const action = (href, label, primary = false, external = false, arrow = null) =>
  '<a class="nm-btn' +
  (primary ? ' nm-btn-primary' : '') +
  '" href="' +
  esc(href) +
  '"' +
  (external ? ' target="_blank" rel="noopener noreferrer"' : '') +
  '>' +
  esc(label) +
  ' <span aria-hidden="true">' +
  (arrow || (external ? '↗' : '→')) +
  '</span></a>';

const FEATURE_ICONS = [
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>',
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>',
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/></svg>'
];

const STEP_ICONS = [
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M11 4v4m2-4v4m-6 0h10v4a5 5 0 01-5 5v3H12v-3a5 5 0 01-5-5V8z"/></svg>',
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/></svg>',
  '<svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>'
];

const galleries = {};
let activeGallery = null;
let activeIndex = 0;
let previousFocus = null;

function photo(item, key, idx, style = '') {
  if (!item) return '';
  const displaySrc = window.getWebpThumb ? window.getWebpThumb(item.src, '../../') : item.src;
  const prio = (key === 'hero' || String(style).includes('hero')) ? 'fetchpriority="high" ' : '';
  return (
    '<button class="nm-photo ' +
    style +
    '" type="button" data-gallery="' +
    esc(key) +
    '" data-index="' +
    idx +
    '" aria-label="Enlarge ' +
    esc(item.caption || 'project photograph') +
    '"><span class="nm-photo-frame"><img ' + prio + 'decoding="async" src="' +
    esc(displaySrc) +
    '" alt="' +
    esc(item.alt || item.caption || 'Project photograph') +
    '"><span class="nm-photo-zoom" aria-hidden="true">↗</span></span>' +
    (item.caption ? '<span class="nm-caption">' + esc(item.caption) + '</span>' : '') +
    '</button>'
  );
}

function gallery(key, items, style = '') {
  if (!items?.length) return '';
  galleries[key] = items;
  return '<div class="nm-gallery ' + style + '">' + items.map((it, i) => photo(it, key, i)).join('') + '</div>';
}

function featured(key, items, idx = 0, style = '') {
  if (!items?.[idx]) return '';
  galleries[key] = items;
  return photo(items[idx], key, idx, style);
}

function videoBlock(v, title = '', caption = '') {
  if (!v?.src) return '';
  return (
    '<figure class="nm-feature-card"><video controls playsinline preload="none" ' +
    (v.poster ? 'poster="' + esc(v.poster) + '"' : '') +
    ' style="width:100%;aspect-ratio:16/9;background:#080a0d;border-radius:6px"><source src="' +
    esc(v.src) +
    '" type="video/mp4"></video><figcaption><strong>' +
    esc(title || 'Demonstration') +
    '</strong>' +
    (caption || v.caption ? ' <span>' + esc(caption || v.caption) + '</span>' : '') +
    '</figcaption></figure>'
  );
}

function downloads(items) {
  return items?.length
    ? '<div class="nm-actions">' + items.map((d) => action(d.src, d.title + ' (PDF)', false, true)).join('') + '</div>'
    : '';
}

function renderPage(d) {
  const m = d.media || {};
  const images = (k) => m[k]?.images || [];
  const videos = (k) => m[k]?.videos || [];
  const copy = (s, wide = false) => '<div class="nm-copy' + (wide ? ' nm-copy-wide' : '') + '">' + paras(s) + '</div>';

  const heroImg = images('hero')[0] || (d.coverImage ? { src: d.coverImage, caption: 'NODE 1 V2 finished smart power socket' } : null);
  const hasDemo = videos('demonstration').length > 0 || images('demonstration').length > 0;

  $('nm-hero').innerHTML =
    '<div class="nm-wrap">' +
      '<a class="nm-back" href="../../index.html#projects">← Back to Projects</a>' +
      '<div class="nm-hero-grid">' +
        '<div class="nm-hero-copy">' +
          '<div class="nm-kicker">' + esc(d.category) + (d.badge ? ' <span class="nm-badge">' + esc(d.badge) + '</span>' : '') + '</div>' +
          '<h1>NODE 1<br><span style="font-size:.62em;font-weight:650;color:var(--text-secondary)">Smart &amp; Intelligent Power Socket</span></h1>' +
          '<p class="nm-tagline">' + esc(d.tagline) + '</p>' +
          '<div class="nm-copy">' + paras(d.heroIntro) + '</div>' +
          '<div class="nm-meta">' +
            '<div><span>Project Type</span><b>' + esc(d.projectType) + '</b></div>' +
            '<div><span>Team</span><b>' + esc(d.teamSummary) + '</b></div>' +
            '<div><span>Milestone</span><b>' + esc(d.developmentPeriod) + '</b></div>' +
          '</div>' +
          '<div class="nm-actions">' +
            (valid(d.productWebsiteUrl) ? action(d.productWebsiteUrl, 'Visit Product Website', true, true) : '') +
            (hasDemo ? action('#product', 'View Demonstration') : '') +
            (valid(d.githubFirmwareUrl) ? action(d.githubFirmwareUrl, 'Explore GitHub', false, true) : '') +
          '</div>' +
        '</div>' +
        (heroImg ? featured('hero', [heroImg], 0, 'nm-hero-photo') : '') +
      '</div>' +
    '</div>';

  const sections = [];
  function sec(id, kicker, title, html, nav = title, supporting = '') {
    if (html) sections.push({ id, kicker, title, html, nav, supporting });
  }

  // 01. Overview
  sec(
    'overview',
    '01 / Project Overview',
    'Making Everyday Appliances Smarter',
    copy(d.overview, true) +
      (d.highlights?.length
        ? '<div class="nm-highlights">' + d.highlights.map((x) => '<div><span aria-hidden="true">●</span>' + esc(x) + '</div>').join('') + '</div>'
        : ''),
    'Overview'
  );

  // 02. Features
  if (d.featuresList?.length) {
    sec(
      'features',
      '02 / Core Capabilities',
      'More Than an Ordinary Socket',
      '<div class="nm-card-grid-4">' +
        d.featuresList
          .map(
            (f, i) =>
              '<article class="nm-feature-card"><div class="nm-card-top"><span class="nm-card-index">0' +
              (i + 1) +
              '</span><span class="nm-card-icon" aria-hidden="true">' +
              (FEATURE_ICONS[i] || FEATURE_ICONS[0]) +
              '</span></div><h4>' +
              esc(f.title) +
              '</h4><p>' +
              rich(f.description) +
              '</p></article>'
          )
          .join('') +
        '</div>',
      'Features'
    );
  }

  // 03. The Product & Evolution
  const prodImgs = images('product');
  const demoVids = videos('demonstration');
  if (prodImgs.length || demoVids.length) {
    sec(
      'product',
      '03 / Product Evolution',
      'Designed for Everyday Use',
      '<div class="nm-split">' +
        (prodImgs.length ? featured('product', prodImgs, 0, 'nm-featured') : '') +
        '<div>' + copy(d.productDescription) + '</div>' +
      '</div>' +
        (demoVids.length ? demoVids.map((v, i) => videoBlock(v, 'Demonstration ' + (i + 1))).join('') : '') +
        (prodImgs.length > 1 ? gallery('product-more', prodImgs.slice(1), 'nm-gallery-two') : ''),
      'Product'
    );
  }

  // 04. My Engineering Contributions
  if (d.myContributionsIntro || d.myContributionsList?.length) {
    sec(
      'contributions',
      '04 / Individual Contribution',
      'My Engineering Contributions',
      '<div class="nm-contribution">' + copy(d.myContributionsIntro) + list(d.myContributionsList) + '</div>',
      'My Contributions'
    );
  }

  // 05. Hardware Engineering
  const hwImgs = images('hardware');
  const pcbImgs = images('pcb');
  const devImgs = images('development');
  const hwSubs = d.hardwareSubsections || [];
  galleries.hardware = hwImgs;
  sec(
    'hardware',
    '05 / Electronics & PCB Development',
    'Hardware Engineering',
    copy(d.hardwareIntro, true) +
      '<div class="nm-hardware-rows">' +
      hwSubs
        .map(
          (s, i) =>
            '<div class="nm-split nm-hardware-row ' +
            (i % 2 ? 'nm-reverse' : '') +
            '">' +
              '<div class="nm-hardware-text"><span class="nm-eyebrow">0' + (i + 1) + '</span><h3>' + esc(s.title) + '</h3>' + copy(s.description) + '</div>' +
              (hwImgs[i] ? photo(hwImgs[i], 'hardware', i, 'nm-tech-featured') : '') +
            '</div>'
        )
        .join('') +
      '</div>' +
      (pcbImgs.length
        ? '<h3>' + esc(d.hardwareCopperLabel || 'Two-Layer PCB & Fabricated Boards') + '</h3>' + gallery('pcb', pcbImgs, (pcbImgs.length === 5 ? 'nm-gallery-five' : 'nm-gallery-four') + ' nm-tech')
        : '') +
      (devImgs.length
        ? '<h3>Prototyping, Soldering &amp; Internal Integration</h3>' + gallery('development', devImgs, 'nm-gallery-four')
        : '') +
      downloads(m.documents?.documents),
    'Hardware'
  );

  // 06. Mechanical Design & Manufacturing
  const encImgs = images('enclosure');
  if (encImgs.length || d.mechanicalIntro) {
    sec(
      'enclosure',
      '06 / Enclosure & Product Development',
      'From Design to Physical Product',
      '<div class="nm-split">' +
        '<div>' + copy(d.mechanicalIntro) + '</div>' +
        (encImgs.length ? featured('enclosure', encImgs, 0, 'nm-featured') : '') +
      '</div>' +
        (encImgs.length > 1 ? gallery('enclosure-more', encImgs.slice(1), 'nm-gallery-two') : ''),
      'Enclosure'
    );
  }

  // 07. Embedded System & IoT Connectivity
  sec(
    'firmware',
    '07 / Embedded System & IoT Architecture',
    'Connected Embedded Intelligence',
    copy(d.firmwareIntro, true) +
      (d.firmwareArchitecture?.length
        ? '<div class="nm-system"><div class="nm-eyebrow">SYSTEM ARCHITECTURE</div><div class="nm-flow">' +
          d.firmwareArchitecture
            .map((st, i) => '<div><span>0' + (i + 1) + '</span><b>' + esc(st.title) + '</b><small>' + esc(st.description) + '</small></div>')
            .join('') +
          '</div></div>'
        : '') +
      (d.firmwareFeatures?.length
        ? '<div class="nm-timeline">' +
          d.firmwareFeatures
            .map((f, i) => '<div><span>0' + (i + 1) + '</span><h4>' + esc(f.title) + '</h4><p>' + rich(f.description) + '</p></div>')
            .join('') +
          '</div>'
        : '') +
      (valid(d.githubFirmwareUrl)
        ? '<div class="nm-actions">' + action(d.githubFirmwareUrl, 'Inspect Firmware & Web Source on GitHub', false, true) + '</div>'
        : ''),
    'IoT & Firmware'
  );

  // 08. Web Application
  const webAppImgs = images('web-app');
  const desktopApps = webAppImgs.filter((x) => !/mobile/i.test(x.src));
  const mobileApps = webAppImgs.filter((x) => /mobile/i.test(x.src));
  galleries['web-app'] = webAppImgs;
  sec(
    'web-app',
    '08 / Connected Web Dashboard',
    'Control at Your Fingertips',
    copy(d.webAppIntro, true) +
      (d.webAppFeatures?.length
        ? '<div class="nm-timeline">' +
          d.webAppFeatures
            .map((f, i) => '<div><span>0' + (i + 1) + '</span><h4>' + esc(f.title) + '</h4><p>' + rich(f.description) + '</p></div>')
            .join('') +
          '</div>'
        : '') +
      tags(d.webAppStack) +
      (webAppImgs.length
        ? '<div class="' +
          (desktopApps.length && mobileApps.length ? 'nm-webapp-grid' : '') +
          '">' +
          (desktopApps.length
            ? '<div class="nm-webapp-desktop nm-gallery nm-gallery-two">' +
              desktopApps.map((it) => photo(it, 'web-app', webAppImgs.indexOf(it))).join('') +
              '</div>'
            : '') +
          (mobileApps.length
            ? '<div class="nm-webapp-mobile">' + photo(mobileApps[0], 'web-app', webAppImgs.indexOf(mobileApps[0])) + '</div>'
            : '') +
          '</div>'
        : ''),
    'Web App',
    d.webAppTagline || 'Your appliances, wherever you are.'
  );

  // 09. Product Experience
  if (d.experienceSteps?.length) {
    sec(
      'experience',
      '09 / User Workflow',
      'Plug In. Connect. Control.',
      copy(d.experienceIntro, true) +
        '<div class="nm-card-grid-3">' +
        d.experienceSteps
          .map(
            (s, i) =>
              '<article class="nm-feature-card"><div class="nm-card-top"><span class="nm-card-index">STEP 0' +
              (i + 1) +
              '</span><span class="nm-card-icon" aria-hidden="true">' +
              (STEP_ICONS[i] || STEP_ICONS[0]) +
              '</span></div><h4>' +
              esc(s.title) +
              '</h4><p>' +
              rich(s.description) +
              '</p></article>'
          )
          .join('') +
        '</div>',
      'Experience'
    );
  }

  // 10. EngEx 2025 Exhibition
  const exhImgs = images('exhibition');
  if (exhImgs.length || d.exhibitionIntro) {
    sec(
      'exhibition',
      '10 / Public Product Showcase',
      'From Development to Demonstration <span class="nm-badge">' + esc(d.exhibitionBadge || 'ENGEX 2025') + '</span>',
      copy(d.exhibitionIntro, true) + (exhImgs.length ? gallery('exhibition', exhImgs, 'nm-gallery-three') : ''),
      'Exhibition'
    );
  }

  // 11. Product Website
  const siteImgs = images('website');
  if (valid(d.productWebsiteUrl) || valid(d.altWebsiteUrl) || siteImgs.length) {
    sec(
      'website',
      '11 / Online Showcase',
      d.websiteHeading || 'Explore NODE 1',
      '<div class="nm-website"><div class="nm-section-bar"><div>' +
        copy(d.websiteDescription) +
        '</div><div class="nm-actions">' +
        (valid(d.productWebsiteUrl) ? action(d.productWebsiteUrl, 'Visit Nodamic Website', true, true) : '') +
        (valid(d.altWebsiteUrl) ? action(d.altWebsiteUrl, 'View Product Showcase', false, true) : '') +
        '</div></div>' +
        (siteImgs.length ? gallery('website', siteImgs, 'nm-gallery-two nm-tech') : '') +
        '</div>',
      'Website',
      d.websiteTagline || 'A smarter approach to everyday power.'
    );
  }

  // 12. Project Team & Technologies
  const teamImgs = images('team');
  const boothTeam = teamImgs.slice(0, 1);
  const portraitTeam = teamImgs.slice(1);
  galleries.team = teamImgs;
  sec(
    'team',
    '12 / Collaboration',
    'The Nodamic Team',
    copy(d.teamNote, true) +
      (teamImgs.length
        ? '<div class="' +
          (boothTeam.length && portraitTeam.length ? 'nm-team-photos' : '') +
          '">' +
          (boothTeam.length ? photo(boothTeam[0], 'team', 0) : '') +
          (portraitTeam.length
            ? '<div class="nm-team-portraits">' +
              portraitTeam
                .map((it) => photo(it, 'team', teamImgs.indexOf(it), 'nm-tech'))
                .join('')
                .replace(/nm-photo-frame/g, 'nm-photo-frame nm-portrait-frame') +
              '</div>'
            : '') +
          '</div>'
        : '') +
      '<div class="nm-team">' +
      (d.teamMembers || []).map((t) => '<div><h4>' + esc(t.title) + '</h4><p>' + esc(t.description) + '</p></div>').join('') +
      '</div>' +
      '<h3>Technologies &amp; Engineering Stack</h3>' +
      tags(d.technologies) +
      '<div class="nm-actions">' +
      action('../../index.html#projects', 'Back to Projects', false, false, '←') +
      (valid(d.githubHardwareUrl) ? action(d.githubHardwareUrl, 'Hardware & PCB Repository', false, true) : '') +
      (valid(d.githubFirmwareUrl) ? action(d.githubFirmwareUrl, 'Firmware & Web App Repository', false, true) : '') +
      '</div>',
    'Team'
  );

  $('nm-subnav-links').innerHTML = sections.map((s) => '<a href="#' + s.id + '" data-subnav="' + s.id + '">' + esc(s.nav) + '</a>').join('');
  $('nm-sections').innerHTML = sections
    .map(
      (s) =>
        '<section class="nm-section" id="' +
        s.id +
        '"><div class="nm-wrap">' +
        '<div class="nm-section-head"><span class="nm-kicker">' +
        esc(s.kicker) +
        '</span><h2>' +
        s.title +
        '</h2>' +
        (s.supporting ? '<p class="nm-supporting">' + esc(s.supporting) + '</p>' : '') +
        '</div>' +
        s.html +
        '</div></section>'
    )
    .join('');
}

function showLightbox(key, index) {
  if (!galleries[key]?.[index]) return;
  activeGallery = key;
  activeIndex = index;
  previousFocus = document.activeElement;
  $('nm-lightbox').classList.remove('hidden');
  $('nm-lightbox').classList.add('flex');
  document.body.style.overflow = 'hidden';
  updateLightbox();
  $('nm-lb-close').focus();
}

function updateLightbox() {
  const a = galleries[activeGallery];
  const item = a?.[activeIndex];
  if (!item) return;
  $('nm-lb-img').src = item.src;
  $('nm-lb-img').alt = item.alt || item.caption || 'Project media';
  $('nm-lb-caption').textContent = item.caption || '';
  $('nm-lb-counter').textContent = String(activeIndex + 1).padStart(2, '0') + ' / ' + String(a.length).padStart(2, '0');
  $('nm-lb-prev').style.display = $('nm-lb-next').style.display = a.length > 1 ? '' : 'none';
}

function navigateNmLightbox(n) {
  const a = galleries[activeGallery];
  if (a) {
    activeIndex = (activeIndex + n + a.length) % a.length;
    updateLightbox();
  }
}

function closeNmLightbox() {
  const b = $('nm-lightbox');
  if (b.classList.contains('hidden')) return;
  b.classList.add('hidden');
  b.classList.remove('flex');
  document.body.style.overflow = '';
  $('nm-lb-img').removeAttribute('src');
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

  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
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
  if (!window.node1Data) {
    $('nm-hero').innerHTML = '<p class="nm-wrap">NODE 1 project content not available.</p>';
    return;
  }
  renderPage(window.node1Data);
  initTechMeshCanvas();

  const syncTheme = () => {
    const dark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('.theme-icon').forEach((e) => (e.innerHTML = dark ? '☀' : '☾'));
  };
  syncTheme();
  document.querySelectorAll('.theme-toggle').forEach((b) =>
    b.addEventListener('click', () => {
      const dark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
      syncTheme();
    })
  );

  const toggle = $('mobile-menu-toggle'), menu = $('mobile-menu');
  toggle?.addEventListener('click', () => {
    const hidden = menu.classList.toggle('hidden');
    toggle.setAttribute('aria-expanded', String(!hidden));
  });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-gallery]');
    if (b) showLightbox(b.dataset.gallery, Number(b.dataset.index));
  });

  $('nm-lightbox').addEventListener('click', (e) => {
    if (e.target === $('nm-lightbox')) closeNmLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!activeGallery) return;
    if (e.key === 'Escape') closeNmLightbox();
    if (e.key === 'ArrowLeft') navigateNmLightbox(-1);
    if (e.key === 'ArrowRight') navigateNmLightbox(1);
    if (e.key === 'Tab') {
      const focusable = ['nm-lb-close', 'nm-lb-prev', 'nm-lb-next'].map($).filter((b) => b.style.display !== 'none');
      const i = focusable.indexOf(document.activeElement);
      if ((e.shiftKey && i === 0) || (!e.shiftKey && i === focusable.length - 1)) {
        e.preventDefault();
        focusable[e.shiftKey ? focusable.length - 1 : 0].focus();
      }
    }
  });

  let sx = 0;
  $('nm-lightbox').addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
  $('nm-lightbox').addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) navigateNmLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  const nav = [...document.querySelectorAll('[data-subnav]')];
  const sections = nav.map((a) => $(a.dataset.subnav));
  function scrollSpy() {
    let selected = sections[0];
    for (const s of sections) if (s && s.getBoundingClientRect().top <= 155) selected = s;
    nav.forEach((a) => {
      const on = a.dataset.subnav === selected?.id;
      a.classList.toggle('nm-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', scrollSpy, { passive: true });
  scrollSpy();
}

document.addEventListener('DOMContentLoaded', init);
