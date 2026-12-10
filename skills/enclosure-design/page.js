/* Enclosure Design & Fabrication Showcase — Renderer, Lightbox & Ambient Canvas */
const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isHttpUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u.trim());

const galleryItems = [];
let activeGalleryIndex = -1;
let previousFocus = null;

function registerPhoto(item) {
  if (!item || !item.src) return -1;
  const idx = galleryItems.length;
  galleryItems.push(item);
  return idx;
}

function photoButton(item, extraClass = '', stageClass = '') {
  if (!item) return '';
  const idx = registerPhoto(item);
  const displaySrc = window.getWebpThumb ? window.getWebpThumb(item.src, '../../') : item.src;
  const meta = window.getWebpThumbMeta ? window.getWebpThumbMeta(item.src) : null;
  const wAttr = (item.width || (meta && meta.w)) ? ' width="' + Number(item.width || meta.w) + '"' : '';
  const hAttr = (item.height || (meta && meta.h)) ? ' height="' + Number(item.height || meta.h) + '"' : '';
  return (
    '<button class="enc-photo ' + extraClass + '" type="button" data-gallery-index="' + idx + '" aria-label="View photograph: ' + esc(item.caption || item.alt || 'Enclosure photograph') + '">' +
      '<span class="enc-photo-frame ' + stageClass + '">' +
        (item.discreetLabel ? '<span class="enc-discreet-label">' + esc(item.discreetLabel) + '</span>' : '') +
        '<img src="' + esc(displaySrc) + '" alt="' + esc(item.alt || item.caption || '') + '"' + wAttr + hAttr + ' decoding="async">' +
        '<span class="enc-photo-zoom" aria-hidden="true">&#8599;</span>' +
        (item.caption ? '<span class="enc-photo-overlay-caption">' + esc(item.caption) + '</span>' : '') +
      '</span>' +
    '</button>'
  );
}

function renderMethodPills(methods, accentFirst = false) {
  if (!Array.isArray(methods) || !methods.length) return '';
  return (
    '<div class="enc-pill-row">' +
      methods
        .map((m, i) => '<span class="enc-pill' + (accentFirst && i === 0 ? ' enc-pill--accent' : '') + '">' + esc(m) + '</span>')
        .join('') +
    '</div>'
  );
}

function renderAwardBlock(award) {
  if (!award || !award.title) return '';
  return (
    '<div class="enc-card-award">' +
      '<span class="enc-card-award-title">' + esc(award.title) + (award.event ? ' &middot; ' + esc(award.event) : '') + '</span>' +
      (award.creditNote ? '<span>' + esc(award.creditNote) + '</span>' : '') +
    '</div>'
  );
}

function renderAdditionalThumbs(photos) {
  if (!Array.isArray(photos) || !photos.length) return '';
  return (
    '<div class="enc-card-thumbs" aria-label="Additional build photographs">' +
      photos.map((p) => photoButton(p)).join('') +
    '</div>'
  );
}

function renderProjectAnchor(link, linkClass = 'enc-card-link') {
  if (!link || !link.href) return '';
  const ext = Boolean(link.external);
  return (
    '<a class="' + linkClass + '" href="' + esc(link.href) + '"' +
      (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
      esc(link.label || 'View project') +
      ' <span aria-hidden="true">' + (ext ? '&#8599;' : '&rarr;') + '</span>' +
    '</a>'
  );
}

function renderPage(d) {
  galleryItems.length = 0;

  const builds = Array.isArray(d.builds) ? d.builds : [];
  const heroBuild = builds.find((b) => b.placement === 'hero') || builds[0];
  const supportingBuilds = builds.filter((b) => b !== heroBuild);

  $('enc-hero').innerHTML =
    '<div class="enc-wrap">' +
      '<a class="enc-back" href="' + esc(d.hero.backHref || '../../index.html#skills') + '">&larr; ' + esc(d.hero.backLabel || 'Back to Skills') + '</a>' +
      '<div class="enc-hero-grid">' +
        '<div>' +
          '<span class="enc-eyebrow">' + esc(d.hero.eyebrow) + '</span>' +
          '<h1>' + esc(d.hero.title) + '</h1>' +
          '<p class="enc-intro">' + esc(d.hero.intro) + '</p>' +
          renderMethodPills(d.hero.craftMethods, true) +
        '</div>' +
        (heroBuild ? photoButton(heroBuild.coverImage, 'enc-hero-photo') : '') +
      '</div>' +
      (heroBuild
        ? '<article class="enc-hero-feature" aria-label="' + esc(heroBuild.title) + '">' +
            '<div>' +
              '<span class="enc-eyebrow">' + esc(d.sectionsHead.featuredEyebrow) + '</span>' +
              '<div class="enc-feature-head">' +
                '<h2>' + esc(heroBuild.title) + '</h2>' +
                (heroBuild.subtitle ? '<span class="enc-feature-sub">' + esc(heroBuild.subtitle) + '</span>' : '') +
              '</div>' +
              '<p class="enc-copy">' + esc(heroBuild.shortDescription) + '</p>' +
              '<p class="enc-contrib-line"><strong>My contribution:</strong> ' + esc(heroBuild.myContribution) + '</p>' +
              renderAwardBlock(heroBuild.award) +
              renderAdditionalThumbs(heroBuild.additionalPhotos) +
            '</div>' +
            '<div class="enc-feature-side">' +
              renderMethodPills(heroBuild.fabricationMethods, true) +
              renderProjectAnchor(heroBuild.projectLink, 'enc-action-link') +
            '</div>' +
          '</article>'
        : '') +
    '</div>';

  $('enc-examples').innerHTML =
    '<div class="enc-wrap">' +
      '<div class="enc-section-head">' +
        '<span class="enc-eyebrow">' + esc(d.sectionsHead.examplesEyebrow) + '</span>' +
        '<h2>' + esc(d.sectionsHead.examplesTitle) + '</h2>' +
        (d.sectionsHead.examplesSubtitle ? '<p class="enc-section-sub">' + esc(d.sectionsHead.examplesSubtitle) + '</p>' : '') +
      '</div>' +
      '<div class="enc-examples-grid">' +
        supportingBuilds
          .map(
            (b) =>
              '<article class="enc-card" id="build-' + esc(b.id) + '">' +
                photoButton(b.coverImage, '', 'enc-card-stage') +
                '<div class="enc-card-body">' +
                  '<div>' +
                    (b.subtitle ? '<div class="enc-card-meta">' + esc(b.subtitle) + '</div>' : '') +
                    '<h3>' + esc(b.title) + '</h3>' +
                    '<p class="enc-copy">' + esc(b.shortDescription) + '</p>' +
                    '<p class="enc-contrib-line"><strong>My contribution:</strong> ' + esc(b.myContribution) + '</p>' +
                    renderAwardBlock(b.award) +
                    renderMethodPills(b.fabricationMethods) +
                    renderAdditionalThumbs(b.additionalPhotos) +
                  '</div>' +
                  (b.projectLink && b.projectLink.href
                    ? '<div class="enc-card-foot">' + renderProjectAnchor(b.projectLink, 'enc-card-link') + '</div>'
                    : '') +
                '</div>' +
              '</article>'
          )
          .join('') +
      '</div>' +
    '</div>';

  const cre8 = d.cre8den || {};
  const hasCre8Url = isHttpUrl(cre8.url);
  $('enc-cre8den').innerHTML =
    '<div class="enc-wrap">' +
      '<div class="enc-cre8den-card">' +
        '<div class="enc-cre8den-text">' +
          '<span class="enc-eyebrow">' + esc(cre8.eyebrow) + '</span>' +
          '<h2>' + esc(cre8.heading) + '</h2>' +
          '<p class="enc-copy">' + esc(cre8.copy) + '</p>' +
          (cre8.methodsNote ? '<p class="enc-cre8den-note">' + esc(cre8.methodsNote) + '</p>' : '') +
        '</div>' +
        (hasCre8Url
          ? '<a class="enc-action-link enc-action-link--primary" href="' + esc(cre8.url.trim()) + '" target="_blank" rel="noopener noreferrer">' +
              esc(cre8.actionLabel || 'Visit CRE8DEN') + ' <span aria-hidden="true">&rarr;</span>' +
            '</a>'
          : '') +
      '</div>' +
    '</div>';
}

function showLightbox(index) {
  if (!galleryItems.length) return;
  activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  previousFocus = document.activeElement;
  const item = galleryItems[activeGalleryIndex];
  const lb = $('enc-lightbox');
  $('enc-lb-img').src = item.src;
  $('enc-lb-img').alt = item.alt || item.caption || 'Enclosure photograph';
  $('enc-lb-caption').textContent = item.caption || '';
  $('enc-lb-counter').textContent = activeGalleryIndex + 1 + ' / ' + galleryItems.length;
  $('enc-lb-prev').style.display = galleryItems.length > 1 ? '' : 'none';
  $('enc-lb-next').style.display = galleryItems.length > 1 ? '' : 'none';
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('enc-lb-close').focus();
}

window.closeEncLightbox = function closeEncLightbox() {
  $('enc-lightbox').classList.add('hidden');
  document.body.style.overflow = '';
  activeGalleryIndex = -1;
  if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
};

window.navigateEncLightbox = function navigateEncLightbox(step) {
  if (activeGalleryIndex >= 0) showLightbox(activeGalleryIndex + step);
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
  if (!window.enclosureShowcaseData) {
    $('enc-hero').innerHTML = '<p class="enc-wrap">Enclosure showcase content is unavailable.</p>';
    return;
  }

  renderPage(window.enclosureShowcaseData);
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
    const b = e.target.closest('[data-gallery-index]');
    if (b) showLightbox(Number(b.dataset.galleryIndex));
  });

  $('enc-lightbox').addEventListener('click', (e) => {
    if (e.target === $('enc-lightbox')) closeEncLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (activeGalleryIndex < 0) return;
    if (e.key === 'Escape') closeEncLightbox();
    if (e.key === 'ArrowLeft') navigateEncLightbox(-1);
    if (e.key === 'ArrowRight') navigateEncLightbox(1);
    if (e.key === 'Tab') {
      const focusable = ['enc-lb-close', 'enc-lb-prev', 'enc-lb-next'].map($).filter((b) => b.style.display !== 'none');
      const i = focusable.indexOf(document.activeElement);
      if ((e.shiftKey && i === 0) || (!e.shiftKey && i === focusable.length - 1)) {
        e.preventDefault();
        focusable[e.shiftKey ? focusable.length - 1 : 0].focus();
      }
    }
  });

  let sx = 0;
  $('enc-lightbox').addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
  $('enc-lightbox').addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) navigateEncLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });
}

document.addEventListener('DOMContentLoaded', init);
