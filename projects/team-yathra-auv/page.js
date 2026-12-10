/* Team Yathra AUV — Page Renderer, Lightbox, Lazy 3D CAD Wiring & Ambient Canvas */
const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const valid = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);

const galleries = {};
let activeGallery = null;
let activeIndex = 0;
let previousFocus = null;

function photo(item, key, idx, extraClass = '') {
  if (!item) return '';
  const aspectStyle = item.aspect ? ' style="aspect-ratio:' + esc(item.aspect) + '"' : '';
  const displaySrc = window.getWebpThumb ? window.getWebpThumb(item.src, '../../') : item.src;
  const prio = (key === 'hero' || String(extraClass).includes('hero')) ? 'fetchpriority="high" ' : '';
  return (
    '<button class="auv-photo ' +
    extraClass +
    '" type="button" data-gallery="' +
    esc(key) +
    '" data-index="' +
    idx +
    '" aria-label="View photograph: ' +
    esc(item.caption || item.alt || 'Team Yathra AUV photo') +
    '">' +
      '<span class="auv-photo-frame"' + aspectStyle + '>' +
        '<img ' + prio + 'decoding="async" src="' + esc(displaySrc) + '" alt="' + esc(item.alt || item.caption || 'Team Yathra AUV photograph') + '">' +
        '<span class="auv-photo-zoom" aria-hidden="true">&#8599;</span>' +
        (item.caption ? '<span class="auv-photo-overlay-caption">' + esc(item.caption) + '</span>' : '') +
      '</span>' +
    '</button>'
  );
}

function renderCadAssemblyBlock(cad) {
  if (!cad) return '';
  const partsHtml = (cad.parts || [])
    .map(
      (p) =>
        '<button type="button" class="auv-part-chip" data-cad-part="' +
        esc(p.meshName) +
        '" title="' +
        esc(p.dims) +
        '">' +
        esc(p.label) +
        ' <small>(' +
        esc(p.dims) +
        ')</small></button>'
    )
    .join('');

  return (
    '<div class="auv-cad-panel" id="auv-arm-viewer" data-model-src="' + esc(cad.modelSrc) + '">' +
      '<div class="auv-cad-header">' +
        '<div class="auv-cad-title">' +
          '<h3>Robotic Arm &amp; Gripper CAD Subassemblies</h3>' +
          '<p class="auv-cad-note">' + esc(cad.note) + '</p>' +
        '</div>' +
        '<div class="auv-cad-controls">' +
          '<div class="auv-seg" role="group" aria-label="CAD display mode">' +
            '<button type="button" class="is-active" data-cad-mode="assembled">Component preview</button>' +
            '<button type="button" data-cad-mode="exploded">Illustrative exploded view</button>' +
          '</div>' +
          '<button type="button" class="auv-cad-btn" data-cad-reset>Reset View</button>' +
        '</div>' +
      '</div>' +
      '<div class="auv-cad-stage">' +
        '<img class="auv-cad-poster" src="' + esc(cad.posterSrc) + '" alt="3D CAD preview of the robotic arm and gripper subassemblies">' +
        '<div class="auv-cad-canvas-host" aria-label="Interactive 3D viewer for the robotic arm components"></div>' +
        '<div class="auv-cad-overlay">' +
          '<span class="auv-cad-pill auv-cad-status">Preview ready &middot; Interactive 3D loads on scroll or click</span>' +
          '<button type="button" class="auv-cad-pill auv-cad-activate" data-cad-load>Load 3D Viewer</button>' +
        '</div>' +
      '</div>' +
      '<div class="auv-part-chips" role="group" aria-label="Highlight arm component">' +
        '<button type="button" class="auv-part-chip is-active" data-cad-part="">All Components (6)</button>' +
        partsHtml +
      '</div>' +
    '</div>'
  );
}

function renderAdditionalCadTiles(items) {
  if (!items?.length) return '';
  return (
    '<div class="auv-cad-extra-head">' +
      '<h3>Additional CAD components</h3>' +
      '<span class="auv-detail-line">Separate hardware component models from the vehicle build</span>' +
    '</div>' +
    '<div class="auv-cad-grid-2">' +
      items
        .map(
          (item) =>
            '<article class="auv-cad-panel auv-cad-tile" id="' + esc(item.id) + '" data-model-src="' + esc(item.modelSrc) + '">' +
              '<div class="auv-cad-header">' +
                '<div class="auv-cad-title">' +
                  '<h3>' + esc(item.title) + '</h3>' +
                  '<p class="auv-cad-note">' + esc(item.subtitle) + '</p>' +
                '</div>' +
                '<button type="button" class="auv-cad-btn" data-cad-reset>Reset View</button>' +
              '</div>' +
              '<div class="auv-cad-stage auv-cad-stage--sm">' +
                '<img class="auv-cad-poster" loading="lazy" src="' + esc(item.posterSrc) + '" alt="' + esc(item.alt) + '">' +
                '<div class="auv-cad-canvas-host" aria-label="Interactive 3D viewer for ' + esc(item.title) + '"></div>' +
                '<div class="auv-cad-overlay">' +
                  '<span class="auv-cad-pill auv-cad-status">Static preview</span>' +
                  '<button type="button" class="auv-cad-pill auv-cad-activate" data-cad-load>Load 3D</button>' +
                '</div>' +
              '</div>' +
            '</article>'
        )
        .join('') +
    '</div>'
  );
}

function renderPage(d) {
  galleries.hero = [d.heroPhoto];
  galleries.pool = d.technical.poolPhotos;
  galleries.singapore = d.singapore.photos;

  $('auv-hero').innerHTML =
    '<div class="auv-wrap">' +
      '<a class="auv-back" href="../../index.html#projects">&larr; Back to Projects</a>' +
      '<div class="auv-hero-grid">' +
        '<div class="auv-hero-copy">' +
          '<div class="auv-hero-top">' +
            '<span class="auv-badge">' + esc(d.badge) + '</span>' +
            '<span class="auv-detail-line">' + esc(d.detailLine) + '</span>' +
          '</div>' +
          '<h1>' + esc(d.title) + '</h1>' +
          '<p class="auv-tagline">' + esc(d.supportingHeadline) + '</p>' +
          '<div class="auv-copy"><p>' + esc(d.heroCopy) + '</p></div>' +
          '<div class="auv-actions">' +
            '<a class="auv-btn auv-btn-primary" href="' + esc(d.sauvcResultsUrl) + '" target="_blank" rel="noopener noreferrer">View official SAUVC results <span aria-hidden="true">&#8599;</span></a>' +
            '<a class="auv-btn" href="#cad">Inspect Mechanical CAD <span aria-hidden="true">&rarr;</span></a>' +
            (valid(d.githubUrl) ? '<a class="auv-btn" href="' + esc(d.githubUrl) + '" target="_blank" rel="noopener noreferrer">View on GitHub <span aria-hidden="true">&#8599;</span></a>' : '') +
          '</div>' +
        '</div>' +
        photo(d.heroPhoto, 'hero', 0, 'auv-hero-photo') +
      '</div>' +
    '</div>';

  const sections = [
    {
      id: 'constraints',
      kicker: '01 / Constraints & Workflow',
      title: d.constraints.heading,
      nav: 'Constraints',
      html:
        '<div class="auv-copy auv-copy-wide"><p>' + esc(d.constraints.copy) + '</p></div>' +
        '<div class="auv-flow">' +
          d.constraints.steps
            .map(
              (s, i) =>
                '<article class="auv-step-card">' +
                  '<span class="auv-step-num">Step 0' + (i + 1) + '</span>' +
                  '<h3>' + esc(s.title) + '</h3>' +
                  '<p>' + esc(s.description) + '</p>' +
                '</article>'
            )
            .join('') +
        '</div>'
    },
    {
      id: 'cad',
      kicker: '02 / My Contribution',
      title: d.contribution.heading,
      nav: 'CAD & Arm',
      html:
        '<div class="auv-contribution"><div class="auv-copy auv-copy-wide"><p>' + esc(d.contribution.copy) + '</p></div></div>' +
        renderCadAssemblyBlock(d.contribution.cadAssembly) +
        renderAdditionalCadTiles(d.contribution.additionalComponents)
    },
    {
      id: 'testing',
      kicker: '03 / Technical Approach & Testing',
      title: d.technical.heading,
      nav: 'Systems & Pool',
      html:
        '<div class="auv-copy auv-copy-wide"><p>' + esc(d.technical.copy) + '</p></div>' +
        '<div class="auv-tech-grid">' +
          d.technical.groups
            .map(
              (g) =>
                '<article class="auv-tech-card">' +
                  '<h3>' + esc(g.title) + '</h3>' +
                  '<p>' + esc(g.description) + '</p>' +
                '</article>'
            )
            .join('') +
        '</div>' +
        '<div class="auv-pool-grid">' +
          d.technical.poolPhotos.map((p, i) => photo(p, 'pool', i)).join('') +
        '</div>'
    },
    {
      id: 'singapore',
      kicker: '04 / SAUVC 2025 Standings',
      title: d.singapore.heading,
      nav: 'Singapore Result',
      html:
        '<div class="auv-copy auv-copy-wide"><p>' + esc(d.singapore.copy) + '</p></div>' +
        '<div class="auv-result-row">' +
          '<div class="auv-stats-row">' +
            d.singapore.ranks
              .map((r) => '<div class="auv-stat-card"><b>' + esc(r.value) + '</b><span>' + esc(r.label) + '</span></div>')
              .join('') +
          '</div>' +
          '<a class="auv-btn auv-btn-primary" href="' + esc(d.sauvcResultsUrl) + '" target="_blank" rel="noopener noreferrer">Official SAUVC 2025 Results <span aria-hidden="true">&#8599;</span></a>' +
        '</div>' +
        '<div class="auv-sg-layout">' +
          d.singapore.photos.map((p, i) => photo(p, 'singapore', i, p.slotClass || '')).join('') +
        '</div>' +
        '<p class="auv-context-note">Submission round context: <a class="auv-inline-link" href="' + esc(d.sauvcSubmissionPostUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(d.singapore.submissionContext) + '</a></p>'
    }
  ];

  $('auv-subnav-links').innerHTML = sections
    .map((s) => '<a href="#' + esc(s.id) + '" data-subnav="' + esc(s.id) + '">' + esc(s.nav) + '</a>')
    .join('');

  $('auv-sections').innerHTML = sections
    .map(
      (s) =>
        '<section id="' + esc(s.id) + '" class="auv-section">' +
          '<div class="auv-wrap">' +
            '<div class="auv-section-head">' +
              '<span class="auv-eyebrow">' + esc(s.kicker) + '</span>' +
              '<h2>' + esc(s.title) + '</h2>' +
            '</div>' +
            s.html +
          '</div>' +
        '</section>'
    )
    .join('');
}

function setupLazyCadViewers(d) {
  const cadContainers = [
    {
      el: $('auv-arm-viewer'),
      options: {
        modelSrc: d.contribution.cadAssembly.modelSrc,
        parts: d.contribution.cadAssembly.parts,
        padding: 1.48
      }
    },
    ...(d.contribution.additionalComponents || []).map((c) => ({
      el: $(c.id),
      options: { modelSrc: c.modelSrc, padding: 1.48 }
    }))
  ].filter((x) => x.el);

  let modulePromise = null;
  function loadViewerModule() {
    if (!modulePromise) modulePromise = import('./cad-viewer.js');
    return modulePromise;
  }

  async function activateContainer(entry) {
    if (entry.controller || entry.el.dataset.cadMounted === '1' || entry.el.dataset.cadMounted === 'loading') {
      return entry.controller;
    }
    const mod = await loadViewerModule();
    const ctrl = await mod.mountCadViewer(entry.el, entry.options);
    if (ctrl) {
      entry.controller = ctrl;
      const loadBtn = entry.el.querySelector('[data-cad-load]');
      if (loadBtn) loadBtn.classList.add('hidden');
    }
    return ctrl;
  }

  cadContainers.forEach((entry) => {
    const el = entry.el;

    const loadBtn = el.querySelector('[data-cad-load]');
    loadBtn?.addEventListener('click', () => activateContainer(entry));

    const resetBtn = el.querySelector('[data-cad-reset]');
    resetBtn?.addEventListener('click', async () => {
      const ctrl = entry.controller || (await activateContainer(entry));
      ctrl?.resetView();
    });

    el.querySelectorAll('[data-cad-mode]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        el.querySelectorAll('[data-cad-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        const ctrl = entry.controller || (await activateContainer(entry));
        ctrl?.setExploded(btn.dataset.cadMode === 'exploded');
      });
    });

    el.querySelectorAll('[data-cad-part]').forEach((chip) => {
      chip.addEventListener('click', async () => {
        el.querySelectorAll('[data-cad-part]').forEach((c) => c.classList.toggle('is-active', c === chip));
        const ctrl = entry.controller || (await activateContainer(entry));
        ctrl?.selectPart(chip.dataset.cadPart || null);
      });
    });
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ioEntry) => {
          if (!ioEntry.isIntersecting) return;
          const match = cadContainers.find((c) => c.el === ioEntry.target);
          if (match) {
            io.unobserve(ioEntry.target);
            activateContainer(match);
          }
        });
      },
      { rootMargin: '250px 0px' }
    );
    cadContainers.forEach((entry) => io.observe(entry.el));
  }
}

function showLightbox(key, index) {
  const list = galleries[key];
  if (!list?.length) return;
  activeGallery = key;
  activeIndex = (index + list.length) % list.length;
  previousFocus = document.activeElement;
  const item = list[activeIndex];
  const lb = $('auv-lightbox');
  $('auv-lb-img').src = item.src;
  $('auv-lb-img').alt = item.alt || item.caption || 'Team Yathra AUV photograph';
  $('auv-lb-caption').textContent = item.caption || '';
  $('auv-lb-counter').textContent = activeIndex + 1 + ' / ' + list.length;
  $('auv-lb-prev').style.display = list.length > 1 ? '' : 'none';
  $('auv-lb-next').style.display = list.length > 1 ? '' : 'none';
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('auv-lb-close').focus();
}

window.closeAuvLightbox = function closeAuvLightbox() {
  $('auv-lightbox').classList.add('hidden');
  document.body.style.overflow = '';
  activeGallery = null;
  if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
};

window.navigateAuvLightbox = function navigateAuvLightbox(step) {
  if (activeGallery) showLightbox(activeGallery, activeIndex + step);
};

function initTechMeshCanvas() {
  const canvas = $('tech-mesh-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let raf = null;
  let active = !document.hidden;
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY;
  let resizeTimer = null;
  const mouse = { x: null, y: null, radius: 135 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(Math.floor((width * height) / 22000), 58);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.4 + 1.0,
      ps: 0.02 + Math.random() * 0.02,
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

      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0 && distSq < mouseRadSq) {
          const dist = Math.sqrt(distSq);
          const f = (mouse.radius - dist) / mouse.radius;
          p.x -= (dx / dist) * f * 1.1;
          p.y -= (dy / dist) * f * 1.1;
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
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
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
  if (!window.teamYathraAuvData) {
    $('auv-hero').innerHTML = '<p class="auv-wrap">Team Yathra AUV project content not available.</p>';
    return;
  }

  renderPage(window.teamYathraAuvData);
  setupLazyCadViewers(window.teamYathraAuvData);
  initTechMeshCanvas();

  const syncTheme = () => {
    const dark = document.documentElement.classList.contains('dark');
    document.querySelectorAll('.theme-icon').forEach((e) => (e.innerHTML = dark ? '&#9728;' : '&#9790;'));
  };
  syncTheme();
  document.querySelectorAll('.theme-toggle').forEach((b) =>
    b.addEventListener('click', () => {
      const dark = document.documentElement.classList.toggle('dark');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
      syncTheme();
    })
  );

  const toggle = $('mobile-menu-toggle');
  const menu = $('mobile-menu');
  toggle?.addEventListener('click', () => {
    const hidden = menu.classList.toggle('hidden');
    toggle.setAttribute('aria-expanded', String(!hidden));
  });

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-gallery]');
    if (b) showLightbox(b.dataset.gallery, Number(b.dataset.index));
  });

  $('auv-lightbox').addEventListener('click', (e) => {
    if (e.target === $('auv-lightbox')) closeAuvLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!activeGallery) return;
    if (e.key === 'Escape') closeAuvLightbox();
    if (e.key === 'ArrowLeft') navigateAuvLightbox(-1);
    if (e.key === 'ArrowRight') navigateAuvLightbox(1);
    if (e.key === 'Tab') {
      const focusable = ['auv-lb-close', 'auv-lb-prev', 'auv-lb-next'].map($).filter((b) => b.style.display !== 'none');
      const i = focusable.indexOf(document.activeElement);
      if ((e.shiftKey && i === 0) || (!e.shiftKey && i === focusable.length - 1)) {
        e.preventDefault();
        focusable[e.shiftKey ? focusable.length - 1 : 0].focus();
      }
    }
  });

  let sx = 0;
  $('auv-lightbox').addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
  $('auv-lightbox').addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) navigateAuvLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });

  const nav = [...document.querySelectorAll('[data-subnav]')];
  const sections = nav.map((a) => $(a.dataset.subnav));
  function scrollSpy() {
    let selected = sections[0];
    for (const s of sections) if (s && s.getBoundingClientRect().top <= 155) selected = s;
    nav.forEach((a) => {
      const on = a.dataset.subnav === selected?.id;
      a.classList.toggle('auv-active', on);
      if (on) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', scrollSpy, { passive: true });
  scrollSpy();
}

document.addEventListener('DOMContentLoaded', init);
