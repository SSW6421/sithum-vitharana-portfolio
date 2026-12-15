/* Enclosure Design & Fabrication Showcase — Renderer, Per-Product Lightbox & Ambient Canvas */
const $ = (id) => document.getElementById(id);
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isHttpUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u.trim());

const productGalleries = {};
let activeGalleryId = null;
let activeSlideIndex = -1;
let previousFocus = null;

function isReadyEntry(entry) {
  return Boolean(
    entry &&
      entry.enabled !== false &&
      typeof entry.title === 'string' &&
      entry.title.trim() &&
      entry.image &&
      typeof entry.image.src === 'string' &&
      entry.image.src.trim()
  );
}

function registerProductGallery(entry) {
  if (!isReadyEntry(entry)) return [];
  const img = entry.image;
  const slides = [
    {
      src: img.src,
      alt: img.alt || entry.title || 'Enclosure photograph',
      caption: img.lightboxCaption || img.caption || entry.caption || entry.title || ''
    }
  ];
  if (Array.isArray(entry.additionalPhotos)) {
    entry.additionalPhotos.forEach((extra) => {
      if (extra && typeof extra.src === 'string' && extra.src.trim()) {
        slides.push({
          src: extra.src,
          alt: extra.alt || entry.title || 'Enclosure detail photograph',
          caption: extra.lightboxCaption || extra.caption || entry.title || ''
        });
      }
    });
  }
  productGalleries[entry.id] = slides;
  return slides;
}

function renderPhotoButton(entry, opts = {}) {
  const slides = registerProductGallery(entry);
  if (!slides.length) return '';
  const img = entry.image;
  const displaySrc = window.getWebpThumb ? window.getWebpThumb(img.src, '../../') : img.src;
  const meta = window.getWebpThumbMeta ? window.getWebpThumbMeta(img.src) : null;
  const wVal = Number(img.width || (meta && meta.w) || 1448);
  const hVal = Number(img.height || (meta && meta.h) || 1086);
  const fit = img.fit === 'contain' ? 'contain' : 'cover';
  const pos = img.objectPosition || '50% 50%';
  const loadingAttr = opts.priority ? ' fetchpriority="high"' : ' loading="lazy"';
  const btnClass = 'enc-photo' + (opts.buttonClass ? ' ' + opts.buttonClass : '');
  const frameClass = 'enc-photo-frame' + (opts.frameClass ? ' ' + opts.frameClass : '');
  const countBadge =
    slides.length > 1
      ? '<span class="enc-photo-count">' + slides.length + ' photos</span>'
      : '';
  const blurBg =
    img.backdropBlur
      ? '<img class="enc-photo-bg-blur" src="' + esc(displaySrc) + '" alt="" aria-hidden="true"' + loadingAttr + ' decoding="async">'
      : '';
  const ariaText =
    slides.length > 1
      ? 'Open ' + slides.length + '-photo viewer: ' + (entry.title || img.alt || 'Enclosure')
      : 'Open full-size photograph: ' + (entry.title || img.alt || 'Enclosure');

  return (
    '<button class="' + btnClass + '" type="button" data-gallery-id="' + esc(entry.id) + '" data-slide-index="0" aria-label="' + esc(ariaText) + '">' +
      '<span class="' + frameClass + '">' +
        blurBg +
        '<img class="enc-photo-main" src="' + esc(displaySrc) + '" alt="' + esc(img.alt || entry.title || '') + '" width="' + wVal + '" height="' + hVal + '"' + loadingAttr + ' decoding="async" style="object-fit:' + esc(fit) + ';object-position:' + esc(pos) + ';">' +
        countBadge +
        '<span class="enc-photo-zoom" aria-hidden="true">&#8599;</span>' +
      '</span>' +
    '</button>'
  );
}

function renderSecondaryLink(link, linkClass = 'enc-secondary-link') {
  if (!link || !link.href || !String(link.href).trim()) return '';
  const ext = Boolean(link.external);
  return (
    '<a class="' + linkClass + '" href="' + esc(link.href.trim()) + '"' +
      (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
      '<span>' + esc(link.label || 'View project') + '</span>' +
      '<span aria-hidden="true">' + (ext ? '&#8599;' : '&rarr;') + '</span>' +
    '</a>'
  );
}

function renderPage(d) {
  Object.keys(productGalleries).forEach((k) => delete productGalleries[k]);

  const intro = d.intro || {};
  const feat = d.featured && isReadyEntry(d.featured) ? d.featured : null;
  const gallerySection = d.gallerySection || {};
  const visibleGallery = (Array.isArray(d.gallery) ? d.gallery : []).filter(isReadyEntry);

  $('enc-hero').innerHTML =
    '<div class="enc-wrap">' +
      '<a class="enc-back" href="' + esc(intro.backHref || '../../index.html#skills') + '">&larr; ' + esc(intro.backLabel || 'Back to Skills') + '</a>' +
      '<header class="enc-intro-head">' +
        (intro.eyebrow ? '<span class="enc-eyebrow">' + esc(intro.eyebrow) + '</span>' : '') +
        '<h1>' + esc(intro.title || 'Enclosure Design & Fabrication') + '</h1>' +
        (intro.copy ? '<p class="enc-intro">' + esc(intro.copy) + '</p>' : '') +
      '</header>' +
      (feat
        ? '<article class="enc-featured-card" aria-label="' + esc(feat.title) + '">' +
            renderPhotoButton(feat, {
              priority: true,
              buttonClass: 'enc-featured-media',
              frameClass: 'enc-featured-stage'
            }) +
            '<div class="enc-featured-body">' +
              (feat.eyebrow ? '<span class="enc-eyebrow">' + esc(feat.eyebrow) + '</span>' : '') +
              '<h2>' + esc(feat.title) + '</h2>' +
              '<p class="enc-featured-copy">' + esc(feat.description || feat.caption || '') + '</p>' +
              (feat.projectLink && feat.projectLink.href
                ? '<div class="enc-featured-actions">' + renderSecondaryLink(feat.projectLink, 'enc-action-link') + '</div>'
                : '') +
            '</div>' +
          '</article>'
        : '') +
    '</div>';

  if (visibleGallery.length > 0) {
    $('enc-examples').classList.remove('hidden');
    $('enc-examples').innerHTML =
      '<div class="enc-wrap">' +
        '<div class="enc-section-head">' +
          (gallerySection.eyebrow ? '<span class="enc-eyebrow">' + esc(gallerySection.eyebrow) + '</span>' : '') +
          '<h2>' + esc(gallerySection.title || 'Selected Enclosures') + '</h2>' +
        '</div>' +
        '<div class="enc-gallery-grid">' +
          visibleGallery
            .map(
              (b) =>
                '<article class="enc-card" id="build-' + esc(b.id) + '">' +
                  renderPhotoButton(b, {
                    priority: false,
                    frameClass: 'enc-card-stage'
                  }) +
                  '<div class="enc-card-body">' +
                    '<div>' +
                      (b.subtitle ? '<div class="enc-card-sub">' + esc(b.subtitle) + '</div>' : '') +
                      '<h3>' + esc(b.title) + '</h3>' +
                      '<p class="enc-card-caption">' + esc(b.caption || '') + '</p>' +
                    '</div>' +
                    (b.projectLink && b.projectLink.href
                      ? '<div class="enc-card-foot">' + renderSecondaryLink(b.projectLink, 'enc-secondary-link') + '</div>'
                      : '') +
                  '</div>' +
                '</article>'
            )
            .join('') +
        '</div>' +
      '</div>';
  } else {
    $('enc-examples').classList.add('hidden');
    $('enc-examples').innerHTML = '';
  }

  const cre8 = d.cre8den || {};
  const hasCre8Url = isHttpUrl(cre8.url);
  $('enc-cre8den').innerHTML =
    '<div class="enc-wrap">' +
      '<div class="enc-cre8den-card">' +
        '<div class="enc-cre8den-text">' +
          (cre8.eyebrow ? '<span class="enc-eyebrow">' + esc(cre8.eyebrow) + '</span>' : '') +
          '<h2>' + esc(cre8.heading || 'Laser Cutting & Engraving through CRE8DEN') + '</h2>' +
          '<p class="enc-copy">' + esc(cre8.copy || '') + '</p>' +
        '</div>' +
        (hasCre8Url
          ? '<a class="enc-action-link enc-action-link--primary" href="' + esc(cre8.url.trim()) + '" target="_blank" rel="noopener noreferrer">' +
              '<span>' + esc(cre8.actionLabel || 'Explore CRE8DEN') + '</span>' +
              '<span aria-hidden="true">&#8599;</span>' +
            '</a>'
          : '') +
      '</div>' +
    '</div>';
}

function showLightbox(galleryId, slideIdx = 0) {
  const slides = productGalleries[galleryId];
  if (!slides || !slides.length) return;
  activeGalleryId = galleryId;
  activeSlideIndex = ((slideIdx % slides.length) + slides.length) % slides.length;
  if (!previousFocus) previousFocus = document.activeElement;
  const item = slides[activeSlideIndex];
  const lb = $('enc-lightbox');
  $('enc-lb-img').src = item.src;
  $('enc-lb-img').alt = item.alt || item.caption || 'Enclosure photograph';
  $('enc-lb-caption').textContent = item.caption || '';
  $('enc-lb-counter').textContent = slides.length > 1 ? activeSlideIndex + 1 + ' / ' + slides.length : '';
  $('enc-lb-prev').style.display = slides.length > 1 ? '' : 'none';
  $('enc-lb-next').style.display = slides.length > 1 ? '' : 'none';
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  $('enc-lb-close').focus();
}

window.closeEncLightbox = function closeEncLightbox() {
  $('enc-lightbox').classList.add('hidden');
  document.body.style.overflow = '';
  activeGalleryId = null;
  activeSlideIndex = -1;
  const toFocus = previousFocus;
  previousFocus = null;
  if (toFocus && typeof toFocus.focus === 'function') toFocus.focus();
};

window.navigateEncLightbox = function navigateEncLightbox(step) {
  if (!activeGalleryId || activeSlideIndex < 0) return;
  const slides = productGalleries[activeGalleryId];
  if (!slides || slides.length <= 1) return;
  showLightbox(activeGalleryId, activeSlideIndex + step);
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
      try {
        localStorage.setItem('portfolio_theme', dark ? 'dark' : 'light');
        localStorage.setItem('theme', dark ? 'dark' : 'light');
      } catch {}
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
    const b = e.target.closest('[data-gallery-id]');
    if (b) showLightbox(b.dataset.galleryId, Number(b.dataset.slideIndex || 0));
  });

  $('enc-lightbox').addEventListener('click', (e) => {
    if (e.target === $('enc-lightbox')) closeEncLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (!activeGalleryId || activeSlideIndex < 0) return;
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
