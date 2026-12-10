/* FPGA VGA Arcade — Refined Engineering Showcase Renderer */
const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const valid = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);
const rich = (v) => esc(v).replace(/\*\*([^*]+)\*\*/g, '<strong class="fa-em">$1</strong>');
const paras = (s) => String(s || '').split(/\n\s*\n/).filter(Boolean).map((p) => '<p>' + rich(p.trim()) + '</p>').join('');
const list = (items, cls = 'fa-feature-list') => items?.length ? '<ul class="' + cls + '">' + items.map((x) => '<li>' + rich(x) + '</li>').join('') + '</ul>' : '';
const tags = (items) => items?.length ? '<div class="fa-tags">' + items.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div>' : '';
const action = (href, label, primary = false, external = false, arrow = null, download = false) =>
  '<a class="fa-btn' + (primary ? ' fa-btn-primary' : '') + '" href="' + esc(href) + '"' +
  (download ? ' download' : '') +
  (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
  esc(label) + ' <span aria-hidden="true">' + (arrow || (external ? '↗' : '→')) + '</span></a>';

const galleries = {};
let activeGallery = null, activeIndex = 0, previousFocus = null;

function photo(item, key, idx, style = '') {
  if (!item) return '';
  const displaySrc = window.getWebpThumb ? window.getWebpThumb(item.src, '../../') : item.src;
  const prio = (key === 'hero' || String(style).includes('hero')) ? 'fetchpriority="high" ' : '';
  return (
    '<button class="fa-photo ' + style + '" type="button" data-gallery="' + esc(key) + '" data-index="' + idx + '" aria-label="Enlarge ' + esc(item.caption || 'project photograph') + '">' +
      '<span class="fa-photo-frame"><img ' + prio + 'decoding="async" src="' + esc(displaySrc) + '" alt="' + esc(item.caption || 'FPGA VGA Arcade media') + '"><span class="fa-photo-zoom" aria-hidden="true">↗</span></span>' +
      (item.caption ? '<span class="fa-caption">' + esc(item.caption) + '</span>' : '') +
    '</button>'
  );
}

function gallery(key, items, style = '') {
  if (!items?.length) return '';
  galleries[key] = items;
  return '<div class="fa-gallery ' + style + '">' + items.map((it, i) => photo(it, key, i)).join('') + '</div>';
}

function renderPage(d) {
  const m = d.media || {};
  const copy = (s, wide = false) => '<div class="fa-copy' + (wide ? ' fa-copy-wide' : '') + '">' + paras(s) + '</div>';
  const ghUrl = valid(d.githubUrl) ? d.githubUrl : (valid(d.links?.github) ? d.links.github : '');
  const releaseDownloadUrl = valid(d.releaseDownloadUrl) ? d.releaseDownloadUrl : (valid(d.links?.releaseDownload) ? d.links.releaseDownload : d.localReleaseZip);
  const bitstreamUrl = valid(d.bitstreamUrl) ? d.bitstreamUrl : (valid(d.links?.bitstream) ? d.links.bitstream : '');
  const quickStartUrl = valid(d.quickStartUrl) ? d.quickStartUrl : (valid(d.links?.quickStart) ? d.links.quickStart : (ghUrl ? ghUrl + '#readme' : ''));

  if (m.hero) galleries.hero = [m.hero];

  $('fa-hero').innerHTML =
    '<div class="fa-wrap">' +
      '<a class="fa-back" href="../../index.html#projects">← Back to Projects</a>' +
      '<div class="fa-hero-grid">' +
        '<div class="fa-hero-copy">' +
          '<div class="fa-kicker">' + esc(d.category) + '<span class="fa-badge">BASYS 3 FPGA</span></div>' +
          '<h1>' + esc(d.title) + '<br><span style="font-size:.60em;font-weight:650;color:var(--text-secondary)">' + esc(d.subtitle) + '</span></h1>' +
          '<p class="fa-tagline">' + esc(d.tagline) + '</p>' +
          '<div class="fa-copy">' + paras(d.summary) + '</div>' +
          '<div class="fa-meta">' +
            '<div><span>Project Type</span><b>' + esc(d.projectType) + '</b></div>' +
            '<div><span>Target Board</span><b>Digilent Basys 3</b></div>' +
            '<div><span>Date</span><b>' + esc(d.developmentPeriod) + '</b></div>' +
          '</div>' +
          '<div class="fa-actions">' +
            (m.video?.src ? action('#gameplay', 'Watch Gameplay', true) : '') +
            action('#download', 'Download & Play') +
            (ghUrl ? action(ghUrl, 'View GitHub', false, true) : '') +
          '</div>' +
        '</div>' +
        (m.hero ? photo(m.hero, 'hero', 0, 'fa-hero-photo') : '') +
      '</div>' +
    '</div>';

  const sections = [];
  const sec = (id, kicker, title, html, nav = title) => { if (html) sections.push({ id, kicker, title, html, nav }); };

  // 01. Overview & At a Glance
  sec(
    'overview',
    '01 / Project Introduction',
    'At a Glance',
    copy(d.overview, true) +
      (d.highlights?.length ? '<div class="fa-highlights">' + d.highlights.map((x) => '<div><span aria-hidden="true">●</span>' + esc(x) + '</div>').join('') + '</div>' : ''),
    'Overview'
  );

  // 02. Gameplay Demonstration
  sec(
    'gameplay',
    '02 / Real Hardware Footage',
    'Gameplay Demonstration',
    '<div class="fa-demo-grid">' +
      (m.video?.src
        ? '<figure class="fa-video-card"><video controls playsinline preload="none" ' +
          (m.video.poster ? 'poster="' + esc(m.video.poster) + '"' : '') +
          '><source src="' + esc(m.video.src) + '" type="video/mp4"></video><figcaption>' + esc(m.video.caption || 'Gameplay demonstration') + '</figcaption></figure>'
        : '') +
      '<div style="display:grid;gap:14px">' +
        copy(d.gameplay) +
        '<div class="fa-note">Note: Gameplay footage contains flashing LEDs, high-contrast CRT/VGA colour cycling, and rainbow effects.</div>' +
      '</div>' +
    '</div>' +
      (m.gallery?.length ? gallery('gameplay', m.gallery) : ''),
    'Gameplay'
  );

  // 03. Game Modes & Visual Effects
  if (d.features?.length) {
    sec(
      'modes',
      '03 / Switch-Controlled Modes',
      'Game Modes &amp; Visual Effects',
      list(d.features),
      'Modes'
    );
  }

  // 04. Hardware Architecture & VGA Timing
  if (m.architecture) galleries.arch = [m.architecture];
  sec(
    'architecture',
    '04 / Digital Design',
    'Hardware Architecture &amp; VGA Timing',
    copy(d.architecture, true) +
      (m.architecture ? photo(m.architecture, 'arch', 0, 'fa-tech') : '') +
      copy(d.timing, true) +
      '<div class="fa-table-wrap"><table class="fa-table"><thead><tr><th>Parameter</th><th>Value</th><th>Notes</th></tr></thead><tbody>' +
      '<tr><td>Board Clock</td><td>100 MHz</td><td>Derived to 25 MHz pixel enable (÷4)</td></tr>' +
      '<tr><td>Active Display</td><td>640 × 480</td><td>12-bit RGB444 colour, no frame buffer</td></tr>' +
      '<tr><td>Frame Timing</td><td>800 × 525 total</td><td>Calculated 59.52 Hz refresh rate</td></tr>' +
      '</tbody></table></div>',
    'Architecture'
  );

  // 05. FPGA Implementation Results
  if (d.implementationResults?.length) {
    sec(
      'implementation',
      '05 / Vivado 2019.2 Reports',
      'FPGA Implementation Results',
      '<div class="fa-metrics-grid">' +
        d.implementationResults.map((r) => '<div class="fa-metric"><span>' + esc(r.title) + '</span><b>' + esc(r.description) + '</b></div>').join('') +
      '</div>' +
      (d.validationNote ? '<div class="fa-note">' + esc(d.validationNote) + '</div>' : ''),
      'Results'
    );
  }

  // 06. Download & Play + Player Controls
  const controlsRows = (d.controls || []).map((c) => '<tr><td>' + esc(c.title) + '</td><td>' + esc(c.description) + '</td></tr>').join('');
  sec(
    'download',
    '06 / Run on Your Basys 3',
    'Download &amp; Play',
    '<div class="fa-play-card">' +
      copy(d.playItYourself, true) +
      '<div class="fa-note"><strong>Hardware Required:</strong> Digilent Basys 3 FPGA board (XC7A35T-1CPG236), VGA monitor &amp; cable, Micro-USB programming cable, and Vivado Hardware Manager. Runs directly on FPGA hardware (not a browser game).</div>' +
      '<div class="fa-actions">' +
        (releaseDownloadUrl ? action(releaseDownloadUrl, 'Download Game (v1.0.0 ZIP)', true, valid(releaseDownloadUrl), '↓', !valid(releaseDownloadUrl)) : '') +
        (bitstreamUrl ? action(bitstreamUrl, 'Download pong.bit', false, true, '↓') : '') +
        (ghUrl ? action(ghUrl, 'View GitHub Repository', false, true) : '') +
        (quickStartUrl ? action(quickStartUrl, 'Read Setup Instructions', false, true) : '') +
      '</div>' +
    '</div>' +
    (controlsRows ? '<h3>Player Controls</h3><div class="fa-table-wrap"><table class="fa-table"><thead><tr><th>Input</th><th>Action</th></tr></thead><tbody>' + controlsRows + '</tbody></table></div>' : ''),
    'Download & Play'
  );

  // 07. Technologies & Source
  sec(
    'technologies',
    '07 / Stack & Source',
    'Technologies &amp; GitHub Repository',
    tags(d.technologies) +
      '<div class="fa-actions">' +
      action('../../index.html#projects', 'Back to Projects', false, false, '←') +
      (ghUrl ? action(ghUrl, 'Explore Repository on GitHub', true, true) : '') +
      '</div>',
    'Source'
  );

  $('fa-subnav-links').innerHTML = sections.map((s) => '<a href="#' + s.id + '" data-subnav="' + s.id + '">' + esc(s.nav) + '</a>').join('');
  $('fa-sections').innerHTML = sections.map((s) =>
    '<section class="fa-section" id="' + s.id + '"><div class="fa-wrap">' +
      '<div class="fa-section-head"><span class="fa-kicker">' + esc(s.kicker) + '</span><h2>' + s.title + '</h2></div>' +
      s.html +
    '</div></section>'
  ).join('');
}

function showLightbox(key, index) {
  if (!galleries[key]?.[index]) return;
  activeGallery = key; activeIndex = index; previousFocus = document.activeElement;
  $('fa-lightbox').classList.remove('hidden'); $('fa-lightbox').classList.add('flex');
  document.body.style.overflow = 'hidden';
  updateLightbox(); $('fa-lb-close').focus();
}
function updateLightbox() {
  const a = galleries[activeGallery], item = a?.[activeIndex];
  if (!item) return;
  $('fa-lb-img').src = item.src;
  $('fa-lb-img').alt = item.caption || 'FPGA VGA Arcade media';
  $('fa-lb-caption').textContent = item.caption || '';
  $('fa-lb-counter').textContent = String(activeIndex + 1).padStart(2, '0') + ' / ' + String(a.length).padStart(2, '0');
  $('fa-lb-prev').style.display = $('fa-lb-next').style.display = a.length > 1 ? '' : 'none';
}
function navigateFaLightbox(n) { const a = galleries[activeGallery]; if (a) { activeIndex = (activeIndex + n + a.length) % a.length; updateLightbox(); } }
function closeFaLightbox() {
  const b = $('fa-lightbox'); if (b.classList.contains('hidden')) return;
  b.classList.add('hidden'); b.classList.remove('flex'); document.body.style.overflow = '';
  $('fa-lb-img').removeAttribute('src'); previousFocus?.focus(); activeGallery = null;
}

function initTechMeshCanvas() {
  const canvas = document.getElementById('tech-mesh-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, dpr = 1, particles = [], raf;
  const mouse = { x: null, y: null, radius: 170 };
  let lastScrollY = window.scrollY, scrollVelocity = 0, active = !document.hidden, resizeTimer = null;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.max(Math.floor((width * height) / 19000), 28), 64);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.0, ps: Math.random() * 0.02 + 0.008, pp: Math.random() * Math.PI * 2, d: Math.random() * 0.5 + 0.5
    }));
  }
  function draw() {
    if (!active) return;
    ctx.clearRect(0, 0, width, height); scrollVelocity *= 0.88;
    const isDark = document.documentElement.classList.contains('dark');
    const base = isDark ? 'rgba(98, 216, 201,' : 'rgba(0, 107, 99,';
    const maxDist = 145, maxDistSq = maxDist * maxDist, mouseRadSq = mouse.radius * mouse.radius;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy - scrollVelocity * 0.18 * p.d;
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < -10) p.y = height + 10; else if (p.y > height + 10) p.y = -10;
      let mouseDist = -1;
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x, dy = mouse.y - p.y, distSq = dx * dx + dy * dy;
        if (distSq > 0 && distSq < mouseRadSq) {
          mouseDist = Math.sqrt(distSq);
          const f = (mouse.radius - mouseDist) / mouse.radius;
          p.x -= (dx / mouseDist) * f * 1.15; p.y -= (dy / mouseDist) * f * 1.15;
        }
      }
      p.pp += p.ps; const pulse = Math.sin(p.pp);
      ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(p.r + pulse * 0.45, 0.75), 0, Math.PI * 2);
      ctx.fillStyle = `${base} ${(isDark ? 0.52 : 0.42) + pulse * 0.12})`; ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j], dx = p.x - p2.x, dy = p.y - p2.y, distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.strokeStyle = `${base} ${(1 - dist / maxDist) * (isDark ? 0.19 : 0.13)})`; ctx.lineWidth = 0.9; ctx.stroke();
        }
      }
      if (mouseDist >= 0) {
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.strokeStyle = `${base} ${(1 - mouseDist / mouse.radius) * (isDark ? 0.34 : 0.24)})`; ctx.lineWidth = 1.15; ctx.stroke();
      }
    }
    raf = requestAnimationFrame(draw);
  }
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  document.addEventListener('mouseleave', () => { mouse.x = null; mouse.y = null; });
  window.addEventListener('scroll', () => { const curY = window.scrollY; scrollVelocity = Math.max(Math.min(curY - lastScrollY, 35), -35); lastScrollY = curY; }, { passive: true });
  document.addEventListener('visibilitychange', () => { active = !document.hidden; cancelAnimationFrame(raf); if (active) raf = requestAnimationFrame(draw); });
  window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 150); });
  resize(); if (active) raf = requestAnimationFrame(draw);
}

function init() {
  if (!window.fpgaArcadeData) { $('fa-hero').innerHTML = '<p class="fa-wrap">FPGA VGA Arcade content not available.</p>'; return; }
  renderPage(window.fpgaArcadeData);
  initTechMeshCanvas();
  const syncTheme = () => { const dark = document.documentElement.classList.contains('dark'); document.querySelectorAll('.theme-icon').forEach((e) => (e.innerHTML = dark ? '☀' : '☾')); };
  syncTheme();
  document.querySelectorAll('.theme-toggle').forEach((b) => b.addEventListener('click', () => { const dark = document.documentElement.classList.toggle('dark'); try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {} syncTheme(); }));
  const toggle = $('mobile-menu-toggle'), menu = $('mobile-menu');
  toggle?.addEventListener('click', () => { const hidden = menu.classList.toggle('hidden'); toggle.setAttribute('aria-expanded', String(!hidden)); });
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-gallery]'); if (b) showLightbox(b.dataset.gallery, Number(b.dataset.index)); });
  $('fa-lightbox').addEventListener('click', (e) => { if (e.target === $('fa-lightbox')) closeFaLightbox(); });
  window.addEventListener('keydown', (e) => {
    if (!activeGallery) return;
    if (e.key === 'Escape') closeFaLightbox(); if (e.key === 'ArrowLeft') navigateFaLightbox(-1); if (e.key === 'ArrowRight') navigateFaLightbox(1);
    if (e.key === 'Tab') { const f = ['fa-lb-close', 'fa-lb-prev', 'fa-lb-next'].map($).filter((b) => b.style.display !== 'none'); const i = f.indexOf(document.activeElement); if ((e.shiftKey && i === 0) || (!e.shiftKey && i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  });
  let sx = 0; $('fa-lightbox').addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
  $('fa-lightbox').addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) navigateFaLightbox(dx < 0 ? 1 : -1); }, { passive: true });
  const nav = [...document.querySelectorAll('[data-subnav]')], sections = nav.map((a) => $(a.dataset.subnav));
  function scrollSpy() { let sel = sections[0]; for (const s of sections) if (s && s.getBoundingClientRect().top <= 155) sel = s; nav.forEach((a) => { const on = a.dataset.subnav === sel?.id; a.classList.toggle('fa-active', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); }
  window.addEventListener('scroll', scrollSpy, { passive: true }); scrollSpy();
}
document.addEventListener('DOMContentLoaded', init);
