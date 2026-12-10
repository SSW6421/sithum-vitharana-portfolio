/* ==========================================================================
   Empowering the Next Generation — Interactive Documentary Controller
   Handles theme sync, mobile nav, subtle tech-mesh background, mosaic gallery,
   scroll reveals, optional future handbook/workshops media, and lightbox.
   ========================================================================== */

(function () {
  'use strict';

  const FALLBACK_PHOTOS = [
    { file: '01.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/01.jpg', caption: 'Learning beyond the classroom', group: 'outdoor', section: 'hero', width: 3000, height: 2000 },
    { file: '03.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/03.jpg', caption: 'A shared moment of learning and encouragement outdoors', group: 'outdoor', section: 'beyond-walls', width: 1600, height: 1505 },
    { file: '02.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/02.jpg', caption: 'Working through a mathematics question together beneath the trees', group: 'teaching', section: 'small-classrooms', width: 6000, height: 4000 },
    { file: '04.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/04.jpg', caption: 'A small classroom with students gathered around the board', group: 'teaching', section: 'small-classrooms', width: 1280, height: 720 },
    { file: '05.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/05.jpg', caption: 'Individual guidance beside a student’s desk', group: 'teaching', section: 'small-classrooms', width: 960, height: 1280 },
    { file: '06.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/06.jpg', caption: 'Working alongside students during a classroom exercise', group: 'teaching', section: 'small-classrooms', width: 1280, height: 960 },
    { file: '07.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/07.jpg', caption: 'A lesson in an open-sided school classroom', group: 'teaching', section: 'small-classrooms', width: 1280, height: 960 },
    { file: '08.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/08.jpg', caption: 'Explaining a problem at the classroom blackboard', group: 'teaching', section: 'small-classrooms', width: 1600, height: 1200 },
    { file: '09.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/09.jpg', caption: 'Working through a problem on the whiteboard', group: 'teaching', section: 'small-classrooms', width: 1156, height: 867 },
    { file: '10.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/10.jpg', caption: 'An explanation at the front of a classroom', group: 'teaching', section: 'small-classrooms', width: 1040, height: 780 },
    { file: '11.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/11.jpg', caption: 'Exploring a mathematics concept at the blackboard', group: 'teaching', section: 'larger-classrooms', width: 768, height: 1024 },
    { file: '13.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/13.jpg', caption: 'A wider view of the blackboard teaching session', group: 'teaching', section: 'larger-classrooms', width: 1024, height: 768 },
    { file: '14.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/14.jpg', caption: 'Students following a lesson at the whiteboard', group: 'teaching', section: 'larger-classrooms', width: 960, height: 1280 },
    { file: '15.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/15.jpg', caption: 'Explaining a concept to a classroom group', group: 'teaching', section: 'larger-classrooms', width: 960, height: 960 },
    { file: '16.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/16.jpg', caption: 'A classroom seminar with a larger group of students', group: 'teaching', section: 'larger-classrooms', width: 1600, height: 1200 },
    { file: '17.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/17.jpg', caption: 'A different perspective of the classroom seminar', group: 'teaching', section: 'larger-classrooms', width: 1600, height: 1200 },
    { file: '18.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/18.jpg', caption: 'A teaching session in a classroom with blue walls', group: 'teaching', section: 'larger-classrooms', width: 1600, height: 1200 },
    { file: '19.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/19.jpg', caption: 'A second moment from the same classroom session', group: 'teaching', section: 'larger-classrooms', width: 1600, height: 1200 },
    { file: '20.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/20.jpg', caption: 'A seminar in a spacious school classroom', group: 'teaching', section: 'larger-classrooms', width: 1600, height: 1200 },
    { file: '21.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/21.jpg', caption: 'A wide view of a seminar in a school hall', group: 'teaching', section: 'larger-classrooms', width: 1600, height: 1200 },
    { file: '22.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/22.jpg', caption: 'Engaging with students during the school-hall seminar', group: 'teaching', section: 'larger-classrooms', width: 1200, height: 1600 },
    { file: '23.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/23.jpg', caption: 'Students, teachers and volunteers after a school programme', group: 'community', section: 'reflection', width: 1024, height: 768 },
    { file: '24.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/24.jpg', caption: 'A shared moment with students and volunteers', group: 'community', section: 'reflection', width: 1280, height: 720 },
    { file: '25.jpg', src: '../../assets/images/volunteering/stem-outreach/photos/25.jpg', caption: 'A group photograph following a seminar', group: 'community', section: 'reflection', width: 1600, height: 1200 },
  ];

  const data = window.stemOutreachData || {
    photos: FALLBACK_PHOTOS,
    handbook: [],
    workshops: [],
  };

  const photos = Array.isArray(data.photos) && data.photos.length ? data.photos : FALLBACK_PHOTOS;

  // --- Theme Management ---
  function updateThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    const sunSvg =
      '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>';
    const moonSvg =
      '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';

    document.querySelectorAll('.theme-icon').forEach((el) => {
      el.innerHTML = isDark ? sunSvg : moonSvg;
    });
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  function initTheme() {
    updateThemeIcons();
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const root = document.documentElement;
        const willBeDark = !root.classList.contains('dark');
        root.classList.toggle('dark', willBeDark);
        try {
          localStorage.setItem('theme', willBeDark ? 'dark' : 'light');
        } catch (_) {}
        updateThemeIcons();
      });
    });
  }

  // --- Mobile Drawer ---
  function initMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('hidden', expanded);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.add('hidden');
      });
    });
  }

  // --- Subtle Tech Mesh Canvas ---
  function initTechMesh() {
    const canvas = document.getElementById('tech-mesh-canvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let active = !document.hidden;
    let raf = null;
    let resizeTimer = null;
    const count = Math.min(34, Math.max(16, Math.floor((width * height) / 48000)));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.8,
    }));

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    });

    document.addEventListener('visibilitychange', () => {
      active = !document.hidden;
      cancelAnimationFrame(raf);
      if (active) raf = requestAnimationFrame(frame);
    });

    const maxDistSq = 155 * 155;
    function frame() {
      if (!active) return;
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');
      const dotColor = isDark ? 'rgba(98, 216, 201, 0.36)' : 'rgba(0, 107, 99, 0.24)';
      const lineColor = isDark ? 'rgba(98, 216, 201, 0.08)' : 'rgba(23, 36, 41, 0.06)';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          if (dx * dx + dy * dy < maxDistSq) {
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(frame);
    }

    if (active) raf = requestAnimationFrame(frame);
  }

  // --- Populate Compact Justified Mosaic (2 Groups, Hover-Only Captions) ---
  function getRatio(photo) {
    if (photo && photo.width && photo.height) {
      return (photo.width / photo.height).toFixed(4);
    }
    return '1.3333';
  }

  function buildTileHtml(photo) {
    const caption = photo.caption || '';
    const displaySrc = window.getWebpThumb ? window.getWebpThumb(photo.src, '../../') : photo.src;
    return `
      <button type="button" class="stem-mosaic-item stem-reveal" style="flex: ${getRatio(photo)} 1 0%;" data-photo-file="${escapeAttr(photo.file)}" data-lightbox-index="${photo.globalIndex}" aria-label="View photograph: ${escapeAttr(caption || photo.file)}">
        <img src="${displaySrc}" alt="${escapeAttr(caption || 'Classroom outreach session')}" decoding="async" />
        ${caption ? `<span class="stem-photo-caption-hover">${escapeHtml(caption)}</span>` : ''}
      </button>`;
  }

  function renderJustifiedRows(container, items, rowSizes) {
    if (!container || !items.length) return;
    const rows = [];
    let cursor = 0;
    let sizeIdx = 0;

    while (cursor < items.length) {
      const size = rowSizes[sizeIdx] || 3;
      rows.push(items.slice(cursor, cursor + size));
      cursor += size;
      sizeIdx++;
    }

    container.innerHTML = `<div class="stem-justified-rows">${rows
      .map((row) => `<div class="stem-justified-row">${row.map(buildTileHtml).join('')}</div>`)
      .join('')}</div>`;
  }

  function renderMosaic() {
    const indexed = photos.map((p, idx) => ({ ...p, globalIndex: idx }));

    const smallContainer = document.getElementById('classroom-group-small');
    const small = indexed.filter((p) => p.section === 'small-classrooms');
    // Put 04.jpg + 02.jpg first as wide lead pair if both exist
    const lead04 = small.find((p) => p.file === '04.jpg');
    const lead02 = small.find((p) => p.file === '02.jpg');
    const orderedSmall = [
      ...(lead04 ? [lead04] : []),
      ...(lead02 ? [lead02] : []),
      ...small.filter((p) => p.file !== '04.jpg' && p.file !== '02.jpg'),
    ];
    renderJustifiedRows(smallContainer, orderedSmall, [2, 3, 3]);

    const largerContainer = document.getElementById('classroom-group-larger');
    const larger = indexed.filter((p) => p.section === 'larger-classrooms');
    renderJustifiedRows(largerContainer, larger, [4, 3, 4]);
  }

  function renderOptionalFeatureMedia(containerId, items, labelPrefix) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!Array.isArray(items) || items.length === 0) {
      container.classList.add('hidden');
      return;
    }

    container.classList.remove('hidden');
    container.innerHTML = items
      .map((item) => {
        if (item.ext === '.pdf') {
          return `<a href="${item.src}" target="_blank" rel="noopener noreferrer" class="stem-cv-btn">${escapeHtml(item.file)}</a>`;
        }
        const displaySrc = window.getWebpThumb ? window.getWebpThumb(item.src, '../../') : item.src;
        return `
          <div class="stem-photo-frame" data-custom-src="${item.src}" data-custom-caption="${escapeAttr(labelPrefix + ' — ' + item.file)}" tabindex="0" role="button" aria-label="View ${escapeAttr(labelPrefix)} media">
            <img src="${displaySrc}" alt="${escapeAttr(labelPrefix)}" fetchpriority="low" decoding="async" />
          </div>`;
      })
      .join('');
  }

  // --- Lightbox Controller ---
  let activeIndex = 0;
  let lastTriggerEl = null;
  let touchStartX = 0;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function openLightbox(index, triggerEl) {
    const modal = document.getElementById('stem-lightbox');
    if (!modal || !photos.length) return;
    lastTriggerEl = triggerEl || document.activeElement;
    activeIndex = ((index % photos.length) + photos.length) % photos.length;
    updateLightbox();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('stem-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function openCustomLightbox(src, caption, triggerEl) {
    const modal = document.getElementById('stem-lightbox');
    const img = document.getElementById('stem-lightbox-img');
    const counter = document.getElementById('stem-lightbox-counter');
    const capEl = document.getElementById('stem-lightbox-caption');
    if (!modal || !img) return;
    lastTriggerEl = triggerEl || document.activeElement;
    img.src = src;
    img.alt = caption || 'Outreach media';
    if (counter) counter.textContent = '01 / 01';
    if (capEl) capEl.textContent = caption || '';
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    const closeBtn = document.getElementById('stem-lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById('stem-lightbox');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function updateLightbox() {
    const photo = photos[activeIndex];
    const img = document.getElementById('stem-lightbox-img');
    const counter = document.getElementById('stem-lightbox-counter');
    const capEl = document.getElementById('stem-lightbox-caption');
    if (!photo || !img) return;

    img.src = photo.src;
    img.alt = photo.caption || 'STEM outreach photograph';
    if (counter) counter.textContent = `${pad2(activeIndex + 1)} / ${pad2(photos.length)}`;
    if (capEl) capEl.textContent = photo.caption || '';
  }

  function stepLightbox(delta) {
    activeIndex = ((activeIndex + delta) % photos.length + photos.length) % photos.length;
    updateLightbox();
  }

  function initLightbox() {
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-photo-file], [data-lightbox-index]');
      if (trigger) {
        const file = trigger.getAttribute('data-photo-file');
        let idx = file ? photos.findIndex((p) => p.file === file) : -1;
        if (idx < 0 && trigger.hasAttribute('data-lightbox-index')) {
          idx = parseInt(trigger.getAttribute('data-lightbox-index'), 10);
        }
        if (!Number.isNaN(idx) && idx >= 0) openLightbox(idx, trigger);
        return;
      }

      const custom = e.target.closest('[data-custom-src]');
      if (custom) {
        openCustomLightbox(
          custom.getAttribute('data-custom-src'),
          custom.getAttribute('data-custom-caption'),
          custom
        );
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const trigger = e.target.closest('[data-photo-file], [data-lightbox-index], [data-custom-src]');
      if (!trigger || trigger.tagName === 'BUTTON' || trigger.tagName === 'A') return;
      e.preventDefault();
      trigger.click();
    });

    const modal = document.getElementById('stem-lightbox');
    const closeBtn = document.getElementById('stem-lightbox-close');
    const prevBtn = document.getElementById('stem-lightbox-prev');
    const nextBtn = document.getElementById('stem-lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('stem-lightbox-stage')) {
          closeLightbox();
        }
      });

      modal.addEventListener(
        'touchstart',
        (e) => {
          if (e.changedTouches && e.changedTouches[0]) {
            touchStartX = e.changedTouches[0].clientX;
          }
        },
        { passive: true }
      );

      modal.addEventListener(
        'touchend',
        (e) => {
          if (!e.changedTouches || !e.changedTouches[0]) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 48) {
            stepLightbox(dx < 0 ? 1 : -1);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener('keydown', (e) => {
      if (!modal || modal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  // --- Scroll Reveal & Sticky Chapter Tracking ---
  function initObservers() {
    const reveals = document.querySelectorAll('.stem-reveal');
    const revealByHash = (hash) => {
      if (!hash || hash.length <= 1 || !hash.startsWith('#')) return;
      try {
        const target = document.querySelector(hash);
        if (!target) return;
        if (target.classList.contains('stem-reveal')) target.classList.add('is-visible');
        target.querySelectorAll('.stem-reveal').forEach((el) => el.classList.add('is-visible'));
      } catch (_) {}
    };

    document.addEventListener('click', (e) => {
      const link = e.target && typeof e.target.closest === 'function' ? e.target.closest('a[href^="#"]') : null;
      if (link) revealByHash(link.getAttribute('href'));
    });
    if (window.location.hash) revealByHash(window.location.hash);

    if (
      'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: '360px 0px 360px 0px' }
      );
      reveals.forEach((el) => revealObserver.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const chapterLinks = Array.from(document.querySelectorAll('.stem-subnav-links a'));
    const chapters = chapterLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    if ('IntersectionObserver' in window && chapters.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = '#' + entry.target.id;
              chapterLinks.forEach((link) => {
                link.classList.toggle('is-current', link.getAttribute('href') === id);
              });
            }
          });
        },
        { rootMargin: '-30% 0px -55% 0px' }
      );
      chapters.forEach((sec) => navObserver.observe(sec));
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initTechMesh();
    renderMosaic();
    renderOptionalFeatureMedia('handbook-media', data.handbook, 'Motivational Handbook');
    renderOptionalFeatureMedia('workshops-media', data.workshops, 'Volunteer Educator Workshops');
    initLightbox();
    initObservers();
  });
})();
