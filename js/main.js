/**
 * ==============================================================================
 * MAIN INTERACTION, ANIMATION & RENDERING SCRIPT (main.js)
 * ==============================================================================
 * Features:
 * - Interactive Dynamic Tech Mesh Canvas Animation
 * - Reference-Inspired 3-Column Hero Section Renderer
 * - Dark/Light Theme Switching with LocalStorage persistence
 * - Dynamic Section Rendering from data.js
 * - Sticky Navbar & Active Section ScrollSpy
 * - Mobile Hamburger Navigation
 * - Project Detail Modals & Lightbox with Accessible Focus Management
 * - Scroll-Reveal Intersection Observers
 * - Contact Form Handler & Email Copy Clipboard Utility
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Theme System
  initTheme();

  // 2. Populate all sections from window.portfolioData
  if (typeof portfolioData !== "undefined") {
    renderAllSections(portfolioData);
  } else {
    console.error("portfolioData is not defined. Ensure js/data.js is loaded before main.js.");
  }

  // 3. Initialize Interactive Canvas Tech Mesh & Hero/About Wireframe Mesh
  initTechMeshCanvas();
  initHeroAboutWireframe();

  // 4. Initialize Hero-to-About Portrait Scroll Transition
  initPortraitScrollTransition();

  // 5. Initialize UI Behaviors & Observers
  initNavbarAndScrollSpy();
  initScrollReveal();
  initSignalLines();
  initModalListeners();
  initContactForm();
  initInstantNavigationPrefetch();
});

/* ==============================================================================
   1. THEME TOGGLE CONTROLLER
   ============================================================================== */
function initTheme() {
  const themeToggleButtons = document.querySelectorAll(".theme-toggle");
  const htmlElement = document.documentElement;

  // Retrieve saved theme or default to 'dark'
  const savedTheme = localStorage.getItem("portfolio_theme");
  
  if (savedTheme === "light") {
    htmlElement.classList.remove("dark");
  } else {
    htmlElement.classList.add("dark");
  }

  updateThemeIcons();

  themeToggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark = htmlElement.classList.toggle("dark");
      localStorage.setItem("portfolio_theme", isDark ? "dark" : "light");
      updateThemeIcons();
    });
  });

  function updateThemeIcons() {
    const isDark = htmlElement.classList.contains("dark");
    themeToggleButtons.forEach((btn) => {
      const icon = btn.querySelector(".theme-icon");
      if (icon) {
        icon.innerHTML = isDark
          ? `<svg class="w-5 h-5 text-amber-300 transition-transform duration-300 rotate-0 hover:rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>`
          : `<svg class="w-5 h-5 text-slate-700 transition-transform duration-300 -rotate-12 hover:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>`;
      }
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    });
  }
}

/* ==============================================================================
   2. INTERACTIVE TECH MESH CANVAS ANIMATION
   ============================================================================== */
function initTechMeshCanvas() {
  const canvas = document.getElementById("tech-mesh-canvas");
  if (!canvas) return;

  // Check for reduced motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  let animationFrameId = null;
  let resizeTimer = null;
  let isCanvasActive = !document.hidden;
  let isCanvasVisible = false;
  let cachedBounds = [];

  function cacheSectionBounds() {
    const specs = [
      { id: "hero", opacity: 0 },
      { id: "about", opacity: 0 },
      { id: "projects", opacity: 0 },
      { id: "volunteering", opacity: 0.22 },
      { id: "engagements", opacity: 0.22 }
    ];
    cachedBounds = specs
      .map((s) => {
        const el = document.getElementById(s.id);
        return el ? { top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight, opacity: s.opacity } : null;
      })
      .filter(Boolean);
  }

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initParticles();
    cacheSectionBounds();
  }

  function initParticles() {
    particles = [];
    // Restrained atmospheric density, reduced on mobile screens
    const isMobile = width < 768;
    const particleCount = Math.floor((width * height) / (isMobile ? 36000 : 28000));
    const count = isMobile
      ? Math.min(Math.max(particleCount, 14), 24)
      : Math.min(Math.max(particleCount, 22), 48);

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.3 + 0.7,
        pulseSpeed: Math.random() * 0.014 + 0.005,
        pulsePhase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.45 + 0.45
      });
    }
  }

  function syncCanvasLoop() {
    if (isCanvasActive && isCanvasVisible) {
      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(renderMesh);
      }
    } else if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  function updateSectionOpacity() {
    const viewMid = window.scrollY + height * 0.45;
    let nextOpacity = 0.75;
    for (let i = 0; i < cachedBounds.length; i++) {
      const b = cachedBounds[i];
      if (viewMid >= b.top && viewMid <= b.bottom) {
        nextOpacity = b.opacity;
        break;
      }
    }
    canvas.style.opacity = String(nextOpacity);
    isCanvasVisible = nextOpacity > 0;
    syncCanvasLoop();
  }

  function renderMesh() {
    if (!isCanvasActive || !isCanvasVisible) {
      animationFrameId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Smoothly decay scroll velocity for gentle parallax drift
    scrollVelocity *= 0.88;

    const isDark = document.documentElement.classList.contains("dark");
    const nodeBase = isDark ? "rgba(87, 207, 194," : "rgba(8, 124, 114,";
    const lineBase = isDark ? "rgba(87, 207, 194," : "rgba(8, 124, 114,";
    const maxDistance = 130;
    const maxDistanceSq = maxDistance * maxDistance;

    // Update & draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy - scrollVelocity * 0.12 * p.depth;

      // Wrap vertically when scrolling, bounce horizontally
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;

      // Draw particle node with subtle pulse
      p.pulsePhase += p.pulseSpeed;
      const pulse = Math.sin(p.pulsePhase);
      const currentRadius = Math.max(p.radius + pulse * 0.3, 0.65);
      const nodeAlpha = (isDark ? 0.34 : 0.24) + pulse * 0.07;

      ctx.beginPath();
      ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
      ctx.fillStyle = `${nodeBase} ${nodeAlpha})`;
      ctx.fill();

      // Connect particle to neighboring nodes (squared-distance guard avoids sqrt overhead)
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistanceSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / maxDistance) * (isDark ? 0.09 : 0.07);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${lineBase} ${alpha})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(renderMesh);
  }

  let scrollTicking = false;
  window.addEventListener("scroll", () => {
    const curY = window.scrollY;
    scrollVelocity = Math.max(Math.min(curY - lastScrollY, 35), -35);
    lastScrollY = curY;
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateSectionOpacity();
        scrollTicking = false;
      });
    }
  }, { passive: true });

  // Pause animation when browser tab is hidden
  document.addEventListener("visibilitychange", () => {
    isCanvasActive = !document.hidden;
    syncCanvasLoop();
  });

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resizeCanvas();
      updateSectionOpacity();
    }, 140);
  });

  if ("ResizeObserver" in window && document.body) {
    new ResizeObserver(() => cacheSectionBounds()).observe(document.body);
  }

  resizeCanvas();
  updateSectionOpacity();
}

/* ==============================================================================
   2B. SCOPED CURSOR-REACTIVE PARTICLE NETWORK (HERO & ABOUT ONLY, FROM NODE 1)
   ============================================================================== */
function initHeroAboutWireframe() {
  const heroCanvas = document.getElementById("hero-wireframe-canvas");
  const aboutCanvas = document.getElementById("about-wireframe-canvas");
  if (!heroCanvas && !aboutCanvas) return;

  const layers = [];
  if (heroCanvas) {
    layers.push({
      canvas: heroCanvas,
      section: document.getElementById("hero"),
      intensity: 1,
      mouseRadius: 175,
      repelStrength: 1.15,
      visible: true,
      w: 0,
      h: 0,
      docLeft: 0,
      docTop: 0,
      particles: []
    });
  }
  if (aboutCanvas) {
    layers.push({
      canvas: aboutCanvas,
      section: document.getElementById("about"),
      intensity: 0.45,
      mouseRadius: 155,
      repelStrength: 0.75,
      visible: false,
      w: 0,
      h: 0,
      docLeft: 0,
      docTop: 0,
      particles: []
    });
  }

  let rafId = null;
  let resizeTimer = null;
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  const pointer = { clientX: null, clientY: null, active: false };

  function isMotionEnabled() {
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function populateParticles(layer) {
    const isMobile = layer.w < 768;
    const densityDivisor = isMobile ? 24000 : 17000;
    const rawCount = Math.floor((layer.w * layer.h) / densityDivisor);
    const count = isMobile
      ? Math.min(Math.max(rawCount, 16), 28)
      : Math.min(Math.max(rawCount, 30), 75);

    layer.particles = Array.from({ length: count }, () => ({
      x: Math.random() * layer.w,
      y: Math.random() * layer.h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.0,
      ps: Math.random() * 0.02 + 0.008,
      pp: Math.random() * Math.PI * 2,
      d: Math.random() * 0.5 + 0.5
    }));
  }

  function updateLayerBounds(layer) {
    if (!layer.section) return;
    const rect = layer.section.getBoundingClientRect();
    layer.docLeft = rect.left + window.scrollX;
    layer.docTop = rect.top + window.scrollY;
    layer.w = Math.max(1, Math.floor(rect.width));
    layer.h = Math.max(1, Math.floor(rect.height));
  }

  function resizeLayer(layer) {
    if (!layer.section) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    updateLayerBounds(layer);
    layer.canvas.width = Math.floor(layer.w * dpr);
    layer.canvas.height = Math.floor(layer.h * dpr);
    const ctx = layer.canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    populateParticles(layer);
  }

  function drawLayer(layer, animate, scrollX, scrollY) {
    const ctx = layer.canvas.getContext("2d");
    if (!ctx || !layer.w || !layer.h || !layer.section) return;

    ctx.clearRect(0, 0, layer.w, layer.h);

    const isDark = document.documentElement.classList.contains("dark");
    const base = isDark ? "rgba(98, 216, 201," : "rgba(0, 107, 99,";
    const maxDist = 145;
    const maxDistSq = maxDist * maxDist;
    const mouseRadiusSq = layer.mouseRadius * layer.mouseRadius;
    const k = layer.intensity;

    // Resolve viewport cursor position using cached document coordinates (no per-frame getBoundingClientRect)
    let localMouseX = null;
    let localMouseY = null;
    if (animate && pointer.active && pointer.clientX !== null && pointer.clientY !== null) {
      const lx = pointer.clientX + scrollX - layer.docLeft;
      const ly = pointer.clientY + scrollY - layer.docTop;
      if (lx >= -layer.mouseRadius && lx <= layer.w + layer.mouseRadius &&
          ly >= -layer.mouseRadius && ly <= layer.h + layer.mouseRadius) {
        localMouseX = lx;
        localMouseY = ly;
      }
    }

    const particles = layer.particles;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (animate) {
        p.x += p.vx;
        p.y += p.vy - scrollVelocity * 0.14 * p.d;
        if (p.x < 0 || p.x > layer.w) p.vx *= -1;
        if (p.y < -10) p.y = layer.h + 10;
        else if (p.y > layer.h + 10) p.y = -10;

        if (localMouseX !== null && localMouseY !== null) {
          const dx = localMouseX - p.x;
          const dy = localMouseY - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0 && distSq < mouseRadiusSq) {
            const dist = Math.sqrt(distSq);
            const f = (layer.mouseRadius - dist) / layer.mouseRadius;
            p.x -= (dx / dist) * f * layer.repelStrength;
            p.y -= (dy / dist) * f * layer.repelStrength;
          }
        }
        p.pp += p.ps;
      }

      const pulse = Math.sin(p.pp);
      const nodeAlpha = ((isDark ? 0.56 : 0.45) + pulse * 0.12) * k;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(p.r + pulse * 0.45, 0.75), 0, Math.PI * 2);
      ctx.fillStyle = `${base} ${nodeAlpha.toFixed(3)})`;
      ctx.fill();

      // Inter-particle connections (squared-distance early exit before Math.sqrt)
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const linkAlpha = (1 - dist / maxDist) * (isDark ? 0.21 : 0.14) * k;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${base} ${linkAlpha.toFixed(3)})`;
          ctx.lineWidth = k > 0.7 ? 0.9 : 0.75;
          ctx.stroke();
        }
      }

      // Thin teal cursor-to-particle line fading as cursor moves away
      if (localMouseX !== null && localMouseY !== null) {
        const dx = p.x - localMouseX;
        const dy = p.y - localMouseY;
        const distSq = dx * dx + dy * dy;
        if (distSq < mouseRadiusSq) {
          const proximity = 1 - Math.sqrt(distSq) / layer.mouseRadius;
          const cursorAlpha = proximity * (isDark ? 0.46 : 0.32) * k;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(localMouseX, localMouseY);
          ctx.strokeStyle = `${base} ${cursorAlpha.toFixed(3)})`;
          ctx.lineWidth = k > 0.7 ? 1.15 : 0.9;
          ctx.stroke();
        }
      }
    }
  }

  function renderFrame() {
    scrollVelocity *= 0.88;
    const sx = window.scrollX;
    const sy = window.scrollY;
    let anyVisible = false;

    for (const layer of layers) {
      if (layer.visible) {
        anyVisible = true;
        drawLayer(layer, true, sx, sy);
      }
    }

    if (anyVisible && !document.hidden && isMotionEnabled()) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = null;
    }
  }

  function renderStatic() {
    cancelAnimationFrame(rafId);
    rafId = null;
    const sx = window.scrollX;
    const sy = window.scrollY;
    for (const layer of layers) {
      drawLayer(layer, false, sx, sy);
    }
  }

  function syncLoop() {
    if (document.hidden || !isMotionEnabled()) {
      renderStatic();
      return;
    }
    const anyVisible = layers.some((l) => l.visible);
    if (anyVisible && rafId === null) {
      rafId = requestAnimationFrame(renderFrame);
    } else if (!anyVisible && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  layers.forEach(resizeLayer);

  window.addEventListener("mousemove", (e) => {
    pointer.clientX = e.clientX;
    pointer.clientY = e.clientY;
    pointer.active = true;
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  window.addEventListener("blur", () => {
    pointer.active = false;
  });

  window.addEventListener("scroll", () => {
    const curY = window.scrollY;
    scrollVelocity = Math.max(Math.min(curY - lastScrollY, 35), -35);
    lastScrollY = curY;
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const match = layers.find((l) => l.section === entry.target);
          if (match) match.visible = entry.isIntersecting;
        });
        syncLoop();
      },
      { threshold: 0.01 }
    );
    layers.forEach((l) => l.section && observer.observe(l.section));
  }

  document.addEventListener("visibilitychange", syncLoop);

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      layers.forEach(resizeLayer);
      if (!isMotionEnabled()) renderStatic();
      else syncLoop();
    }, 120);
  });

  const themeObserver = new MutationObserver(() => {
    if (!isMotionEnabled()) renderStatic();
    else {
      const sx = window.scrollX;
      const sy = window.scrollY;
      layers.forEach((l) => l.visible && drawLayer(l, false, sx, sy));
    }
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

  if ("ResizeObserver" in window && document.body) {
    new ResizeObserver(() => layers.forEach(updateLayerBounds)).observe(document.body);
  }

  if (isMotionEnabled()) syncLoop();
  else renderStatic();
}

/* ==============================================================================
   3. DYNAMIC SECTION RENDERERS & RESPONSIVE WEBP THUMBNAIL HELPER
   ============================================================================== */
function getOptimizedImgSrc(src) {
  if (!src) return "";
  return typeof window.getWebpThumb === "function" ? window.getWebpThumb(src, "") : src;
}

function renderPictureImg(src, opts = {}) {
  const entry = typeof window.getWebpThumbMeta === "function" ? window.getWebpThumbMeta(src) : null;
  const resolvedSrc = escapeHtml((entry && entry.webp) ? entry.webp : (src || ""));
  const fetchPrio = opts.fetchpriority
    ? `fetchpriority="${escapeHtml(opts.fetchpriority)}"`
    : "";
  const attrs = [
    opts.id ? `id="${escapeHtml(opts.id)}"` : "",
    `src="${resolvedSrc}"`,
    `alt="${escapeHtml(opts.alt ?? "")}"`,
    opts.ariaHidden ? 'aria-hidden="true"' : "",
    fetchPrio,
    'decoding="async"',
    (opts.width || (entry && entry.w)) ? `width="${Number(opts.width || entry.w)}"` : "",
    (opts.height || (entry && entry.h)) ? `height="${Number(opts.height || entry.h)}"` : "",
    opts.style ? `style="${escapeHtml(opts.style)}"` : "",
    opts.className ? `class="${escapeHtml(opts.className)}"` : "",
    opts.onerror ? `onerror="${opts.onerror}"` : ""
  ]
    .filter(Boolean)
    .join(" ");

  return `<img ${attrs} />`;
}
function renderAllSections(data) {
  renderHero(data);
  renderAbout(data.about, data.personal);
  renderProjects(data.projects);
  renderAchievements(data.achievements);
  renderExperience(data.experience);
  renderVolunteering(data.volunteering);
  renderSkills(data.skills);
  if (data.engagements) renderEngagements(data.engagements);
  else if (data.experiences) renderEngagements(data.experiences);
  renderContact(data.contact, data.personal);
  renderFooter(data.personal);

  // Re-align scroll position when arriving via a #section hash (e.g. Back to Projects / Volunteering / Skills)
  if (window.location.hash && window.location.hash.length > 1) {
    let targetEl = null;
    try {
      targetEl = document.querySelector(window.location.hash);
    } catch (_) {}
    if (targetEl) {
      targetEl.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-visible"));
      if (targetEl.classList.contains("reveal-on-scroll")) targetEl.classList.add("is-visible");
      const snapToHash = () => targetEl.scrollIntoView({ behavior: "auto", block: "start" });
      requestAnimationFrame(() => {
        snapToHash();
        setTimeout(snapToHash, 60);
      });
    }
  }
}

// --- 3.1 Hero Section (Inspired by Reference Layout) ---
function renderHero(data) {
  const heroContent = document.getElementById("hero-content");
  if (!heroContent) return;

  const { personal, heroStats } = data;

  const socialLinksHtml = personal.socialLinks
    .map((item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" 
         class="p-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all duration-200" 
         aria-label="${item.ariaLabel}" title="${item.platform}">
        ${getIconSvg(item.icon, "w-4 h-4 sm:w-5 sm:h-5")}
      </a>
    `)
    .join("");

  const statsHtml = heroStats
    .map((stat) => `
      <div class="card-glass p-4 text-left">
        <div class="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">${escapeHtml(stat.label)}</div>
        <div class="text-base sm:text-lg font-bold font-heading text-[var(--text-primary)] mt-0.5">${escapeHtml(stat.value)}</div>
      </div>
    `)
    .join("");

  heroContent.innerHTML = `
    <!-- 3-Column Asymmetrical Focal Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
      
      <!-- Left Column: Big Bold Name, Accent Line & Socials -->
      <div class="lg:col-span-4 text-left space-y-6 z-10">
        <div class="space-y-3">
          <h1 class="text-5xl sm:text-6xl lg:text-7xl font-extrabold font-heading tracking-tight text-[var(--text-primary)] leading-[0.95]">
            ${escapeHtml(personal.firstName)}<br />
            <span>${escapeHtml(personal.lastName)}.</span>
          </h1>
          <div class="hero-accent-bar"></div>
        </div>

        <p class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
          ${escapeHtml(personal.role)}
        </p>

        <!-- Minimal Social Links Row -->
        <div class="flex items-center gap-2 pt-2">
          ${socialLinksHtml}
        </div>
      </div>

      <!-- Center Column: Focal Portrait Frame with Scroll Transition -->
      <div class="lg:col-span-4 flex justify-center items-end relative z-10 order-first lg:order-none my-2 lg:my-0">
        <div id="hero-portrait-frame" class="hero-portrait-frame">
          <div class="hero-portrait-glow"></div>
          ${renderPictureImg(personal.avatar, {
            id: "hero-portrait-img",
            alt: `${personal.fullName} Portrait`,
            className: "hero-portrait-img",
            fetchpriority: "high"
          })}
        </div>
      </div>

      <!-- Right Column: Introduction Hook, Bio & Arrow CTA -->
      <div class="lg:col-span-4 text-left space-y-5 z-10">
        
        <!-- Introducing Subtitle -->
        <div class="space-y-2">
          <p class="text-xs font-mono tracking-widest text-[var(--text-muted)] uppercase">
            - ${escapeHtml(personal.heroIntroPrefix || 'Introducing')}
          </p>
          <h2 class="text-xl sm:text-2xl font-bold font-heading text-[var(--text-primary)] leading-snug">
            ${escapeHtml(personal.heroHeadline || personal.role)}
          </h2>
        </div>

        <!-- Bio Paragraph -->
        <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed font-body prose-justify">
          ${escapeHtml(personal.heroBio || personal.tagline)}
        </p>

        <!-- Arrow Link CTA & Action Row -->
        <div class="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
          <a href="${personal.heroCtaTarget || '#about'}" 
             class="inline-flex items-center gap-2 text-sm sm:text-base font-bold font-heading text-[var(--accent-primary)] hover:underline group">
            <span>${escapeHtml(personal.heroCtaText || 'Explore My Work')}</span>
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/>
            </svg>
          </a>

          <a href="${personal.cvPath}" target="_blank" 
             class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-mono font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            <span>Resume.pdf</span>
          </a>
        </div>

        <!-- Live Status Pill -->
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono border border-[var(--border-highlight)] bg-[var(--accent-subtle)] text-[var(--accent-primary)]">
          <span class="w-2 h-2 rounded-full bg-[var(--accent-primary)] animate-pulse"></span>
          <span>${escapeHtml(personal.status.text)}</span>
        </div>
      </div>

    </div>

    <!-- Quick Stats Metric Grid Under Hero -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-[var(--border-color)] relative z-10">
      ${statsHtml}
    </div>
  `;
}

// --- 3.2 About Section (Balanced Modular Option 04) ---
function renderAbout(about, personal) {
  const container = document.getElementById("about-content");
  if (!container) return;

  const aboutAvatar = about.avatar || personal.avatar;

  const paragraphsHtml = about.paragraphs
    .map((p) => `<p class="text-[var(--text-secondary)] leading-relaxed text-sm mb-2.5 last:mb-0 prose-justify">${escapeHtml(p)}</p>`)
    .join("");

  const educationHtml = about.education
    .map((edu, idx) => `
      <div class="${idx > 0 ? 'pt-3.5 mt-3.5 border-t border-[var(--border-color)]' : ''}">
        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 mb-1">
          <h4 class="text-sm sm:text-[15px] font-bold font-heading text-[var(--text-primary)] leading-snug">${escapeHtml(edu.degree)}</h4>
          <span class="text-[11px] font-mono text-[var(--accent-primary)] px-2 py-0.5 rounded bg-[var(--accent-subtle)] border border-[var(--border-highlight)] whitespace-nowrap w-fit shrink-0">${escapeHtml(edu.period)}</span>
        </div>
        <p class="text-xs sm:text-sm font-medium text-[var(--text-muted)] mb-1">
          ${escapeHtml(edu.institution)} &bull; <span class="text-[var(--text-primary)] font-semibold">${escapeHtml(edu.gpa)}</span>
        </p>
        ${edu.highlights && edu.highlights.length ? `
          <p class="text-xs text-[var(--text-secondary)] leading-relaxed prose-justify">${escapeHtml(edu.highlights[0])}</p>
        ` : ""}
      </div>
    `)
    .join("");

  const researchIcons = [
    '<svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h3l2.5-6 3.5 12 2.5-6H21"/></svg>',
    '<svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>',
    '<svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/></svg>',
    '<svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    '<svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/></svg>'
  ];

  const researchHtml = about.researchInterests
    .map((res, idx) => `
      <div class="flex items-start gap-2.5 px-3 py-2.5 rounded-lg bg-[var(--bg-elevated)]/70 border border-[var(--border-color)] hover:border-[var(--border-highlight)] transition-colors">
        ${researchIcons[idx % researchIcons.length]}
        <span class="text-xs font-medium text-[var(--text-secondary)] leading-snug">${escapeHtml(res)}</span>
      </div>
    `)
    .join("");

  container.innerHTML = `
    <div class="space-y-4 sm:space-y-5">
      <!-- Top Row: 55% Background & Focus | 45% Formal Education -->
      <div class="grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-4 sm:gap-5 items-stretch">
        
        <!-- Left Column (55%): Compact Portrait + Background & Focus -->
        <div class="card-static p-5 sm:p-6 flex items-center">
          <div class="flex flex-col sm:flex-row items-center gap-5 w-full">
            <div class="w-32 sm:w-36 md:w-40 aspect-[4/5] rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-elevated)] shrink-0 shadow-sm">
              ${renderPictureImg(aboutAvatar, {
                alt: `${personal.fullName} Profile`,
                loading: "lazy",
                className: "w-full h-full object-cover object-top"
              })}
            </div>
            <div class="min-w-0 flex-1 text-left">
              <h3 class="text-base sm:text-lg font-bold font-heading text-[var(--text-primary)] mb-2.5 flex items-center gap-2">
                <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                <span>Background &amp; Focus</span>
              </h3>
              ${paragraphsHtml}
            </div>
          </div>
        </div>

        <!-- Right Column (45%): Unified Formal Education Container -->
        <div class="card-static p-5 sm:p-6 flex flex-col justify-center">
          <h3 class="text-base sm:text-lg font-bold font-heading text-[var(--text-primary)] mb-3.5 flex items-center gap-2">
            <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/></svg>
            <span>Formal Education</span>
          </h3>
          <div>
            ${educationHtml}
          </div>
        </div>

      </div>

      <!-- Bottom Row: Full-width Research & Technical Interests -->
      <div class="card-static p-5 sm:p-6">
        <h3 class="text-sm sm:text-base font-bold font-heading text-[var(--text-primary)] mb-3 flex items-center gap-2">
          <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
          <span>Research &amp; Technical Interests</span>
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3">
          ${researchHtml}
        </div>
      </div>
    </div>
  `;
}

// --- 3.3 Projects Section (Refined Editorial Cards, Filtering & Spotlight) ---
const PROJECT_FILTER_CATEGORIES = [
  "All",
  "Embedded Systems",
  "Robotics",
  "Electronics",
  "IoT",
  "FPGA",
  "Signal Processing"
];

let activeProjectFilter = "All";

function renderProjectFilters(projects) {
  const filterContainer = document.getElementById("project-filters");
  if (!filterContainer) return;

  const existingButtons = filterContainer.querySelectorAll("[data-filter-category]");
  if (existingButtons.length === PROJECT_FILTER_CATEGORIES.length) {
    existingButtons.forEach((btn) => {
      const category = btn.getAttribute("data-filter-category");
      const isSelected = activeProjectFilter === category;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    });
  } else {
    filterContainer.innerHTML = PROJECT_FILTER_CATEGORIES.map((category) => {
      const isSelected = activeProjectFilter === category;
      const count = category === "All"
        ? projects.length
        : projects.filter((p) => Array.isArray(p.filterCategories) && p.filterCategories.includes(category)).length;

      return `
        <button type="button"
                role="tab"
                aria-selected="${isSelected ? "true" : "false"}"
                data-filter-category="${escapeHtml(category)}"
                class="project-filter-btn ${isSelected ? "is-active" : ""}">
          <span>${escapeHtml(category)}</span>
          <span class="text-[10px] opacity-75">(${count})</span>
        </button>
      `;
    }).join("");
  }

  if (!filterContainer.dataset.bound) {
    filterContainer.dataset.bound = "true";

    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter-category]");
      if (!btn) return;
      const nextCategory = btn.getAttribute("data-filter-category");
      if (nextCategory === activeProjectFilter) return;
      activeProjectFilter = nextCategory;
      renderProjects(portfolioData.projects, { animate: true });
    });

    filterContainer.addEventListener("keydown", (e) => {
      const tabs = Array.from(filterContainer.querySelectorAll("[data-filter-category]"));
      const idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        tabs[(idx + 1) % tabs.length].focus();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        tabs[(idx - 1 + tabs.length) % tabs.length].focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        tabs[0].focus();
      } else if (e.key === "End") {
        e.preventDefault();
        tabs[tabs.length - 1].focus();
      }
    });
  }
}

function bindProjectCardSpotlights(container) {
  if (!container) return;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion || container.dataset.spotlightBound) return;

  container.dataset.spotlightBound = "true";
  container.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".project-card-editorial");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  }, { passive: true });
}

function renderProjects(projects, options = {}) {
  const { animate = false } = options;
  const container = document.getElementById("projects-grid");
  if (!container) return;

  renderProjectFilters(projects);

  const matchingIds = new Set(
    (activeProjectFilter === "All"
      ? projects
      : projects.filter((p) => Array.isArray(p.filterCategories) && p.filterCategories.includes(activeProjectFilter))
    ).map((p) => String(p.id))
  );

  const existingCards = Array.from(container.querySelectorAll(":scope > .project-card-editorial"));
  const hasAllRenderedCards = existingCards.length === projects.length;

  if (hasAllRenderedCards) {
    container.classList.add("is-visible");

    // Cancel any in-flight card or ghost animations immediately on rapid clicks.
    container.querySelectorAll(":scope > .project-card-exit-ghost").forEach((g) => g.remove());
    existingCards.forEach((card) => {
      card.getAnimations().forEach((anim) => anim.cancel());
    });

    const reduceMotion = !animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gridRect = container.getBoundingClientRect();
    const firstRects = new Map();

    if (!reduceMotion) {
      existingCards.forEach((card) => {
        if (!card.hidden && card.style.display !== "none") {
          firstRects.set(card.dataset.projectId, card.getBoundingClientRect());
        }
      });
    }

    // Apply new visibility state immediately (nonmatching cards removed from layout & tab order).
    existingCards.forEach((card) => {
      const isMatch = matchingIds.has(card.dataset.projectId);
      const firstRect = firstRects.get(card.dataset.projectId);

      if (!isMatch && firstRect && !reduceMotion && typeof card.animate === "function") {
        const ghost = card.cloneNode(true);
        ghost.classList.add("project-card-exit-ghost");
        ghost.removeAttribute("tabindex");
        ghost.setAttribute("aria-hidden", "true");
        ghost.style.left = `${firstRect.left - gridRect.left}px`;
        ghost.style.top = `${firstRect.top - gridRect.top}px`;
        ghost.style.width = `${firstRect.width}px`;
        ghost.style.height = `${firstRect.height}px`;
        container.appendChild(ghost);

        const exitAnim = ghost.animate(
          [
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(0.92)" }
          ],
          {
            duration: 220,
            easing: "cubic-bezier(0.4, 0, 1, 1)",
            fill: "forwards"
          }
        );
        exitAnim.onfinish = () => ghost.remove();
      }

      card.hidden = !isMatch;
      card.style.display = isMatch ? "" : "none";
    });

    // FLIP move for staying cards + gentle fade-in for newly revealed cards.
    if (!reduceMotion) {
      existingCards.forEach((card) => {
        if (card.hidden || typeof card.animate !== "function") return;
        const firstRect = firstRects.get(card.dataset.projectId);
        if (firstRect) {
          const lastRect = card.getBoundingClientRect();
          const dx = firstRect.left - lastRect.left;
          const dy = firstRect.top - lastRect.top;
          if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
            card.animate(
              [
                { transform: `translate(${dx}px, ${dy}px)` },
                { transform: "translate(0, 0)" }
              ],
              {
                duration: 320,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)"
              }
            );
          }
        } else {
          card.animate(
            [
              { opacity: 0, transform: "scale(0.95)" },
              { opacity: 1, transform: "scale(1)" }
            ],
            {
              duration: 260,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)"
            }
          );
        }
      });
    }

    return;
  }

  const filteredProjects = activeProjectFilter === "All"
    ? projects
    : projects.filter((p) => Array.isArray(p.filterCategories) && p.filterCategories.includes(activeProjectFilter));

  if (!filteredProjects.length) {
    container.innerHTML = `
      <div class="col-span-full card-static p-8 text-center space-y-3">
        <p class="text-base font-heading font-semibold text-[var(--text-primary)]">No projects match this filter yet.</p>
        <p class="text-sm text-[var(--text-secondary)]">Select another category or view all engineering projects.</p>
        <button type="button" onclick="activeProjectFilter='All'; renderProjects(portfolioData.projects, { animate: true });"
                class="project-filter-btn is-active">Show All Projects</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredProjects
    .map((project) => {
      const coverSrc = project.cardImage || project.image;
      const isContain = project.imageFit === "contain";
      const imageFit = isContain ? "object-contain" : "object-cover";
      const imagePosition = project.imagePosition || "center center";
      const categoryLabel = project.cardCategory || project.category || "";
      const badgeLabel = project.cardBadge || project.badge || "";
      const titleText = project.cardTitle || project.title || "";
      const summaryText = project.cardSummary || project.summary || "";
      const highlightsText =
        project.cardHighlights || (Array.isArray(project.tags) ? project.tags.slice(0, 3).join(" · ") : "");

      const isOngoing = Boolean(project.isOngoing);
      const hasCustomPage = !isOngoing && Boolean(project.customPageUrl && project.customPageUrl.trim());
      const customUrl = hasCustomPage ? escapeHtml(project.customPageUrl.trim()) : "";
      const cardAction = hasCustomPage
        ? `window.location.href='${customUrl}'`
        : `openProjectModal('${project.id}')`;

      return `
        <article class="project-card-editorial ${isOngoing ? 'cursor-default opacity-90' : 'group cursor-pointer'}" data-project-id="${project.id}"
                 ${isOngoing ? '' : `tabindex="0"
                 aria-label="${hasCustomPage ? 'Explore project' : 'View project details'}: ${escapeHtml(project.title)}"
                 onclick="if(!event.target.closest('a,button')) ${cardAction}"
                 onkeydown="if(event.key==='Enter'||event.key===' '){if(!event.target.closest('a,button')){event.preventDefault(); ${cardAction};}}"`}>
          <!-- Framed Cover Photograph (16:10 consistent frame) -->
          <div class="project-thumb-outer">
            <div class="project-thumb-wrap">
              ${isContain ? renderPictureImg(coverSrc, { alt: "", ariaHidden: true, loading: "lazy", className: "project-thumb-bg-blur" }) : ''}
              ${renderPictureImg(coverSrc, {
                alt: project.title,
                loading: "lazy",
                style: `object-position: ${imagePosition};`,
                className: `project-thumb-img ${imageFit}`
              })}
            </div>
          </div>

          <!-- Compact Editorial Card Body -->
          <div class="p-4 flex-1 flex flex-col justify-between relative z-10">
            <div>
              <div class="flex items-center justify-between gap-2 min-h-[20px] mb-1.5">
                <span class="text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--accent-primary)] leading-tight">
                  ${escapeHtml(categoryLabel)}
                </span>
                ${badgeLabel ? `
                  <span class="shrink-0 px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold tracking-wide bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">
                    ${escapeHtml(badgeLabel)}
                  </span>` : ''}
              </div>

              <h3 class="text-[16.5px] font-bold font-heading text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-[1.28] mb-2">
                ${escapeHtml(titleText)}
              </h3>

              <p class="text-[13px] text-[var(--text-secondary)] leading-[1.52] prose-justify">
                ${escapeHtml(summaryText)}
              </p>
            </div>

            <div class="mt-3.5">
              ${highlightsText ? `
                <p class="text-[11px] font-medium text-[var(--text-muted)] tracking-[0.01em] mb-2.5">
                  ${escapeHtml(highlightsText)}
                </p>
              ` : ''}

              <div class="flex items-center justify-between pt-2.5 border-t border-[var(--border-color)]">
                ${isOngoing ? `
                  <span class="inline-flex items-center gap-1.5 text-[12px] font-mono font-medium text-[var(--text-muted)]">
                    <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] opacity-80"></span>
                    <span>Ongoing · In Progress</span>
                  </span>
                ` : hasCustomPage ? `
                  <a href="${customUrl}"
                     class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-primary)]">
                    <span>${escapeHtml(project.cardCta || 'Explore Project')}</span>
                    <span aria-hidden="true" class="project-card-arrow">&rarr;</span>
                  </a>
                ` : `
                  <button type="button" onclick="openProjectModal('${project.id}')"
                          class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-primary)]">
                    <span>View Details</span>
                    <span aria-hidden="true" class="project-card-arrow">&rarr;</span>
                  </button>
                `}

                <div class="flex items-center gap-1.5">
                  ${project.githubUrl ? `
                    <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer"
                       class="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                       aria-label="View ${escapeHtml(titleText)} source on GitHub"
                       title="View Source on GitHub">
                      ${getIconSvg("github", "w-4 h-4")}
                    </a>` : ''}
                  ${project.demoUrl ? `
                    <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer"
                       class="p-1.5 rounded-md text-[var(--text-muted)] hover:text-[var(--accent-primary)] transition-colors"
                       aria-label="View live demonstration for ${escapeHtml(titleText)}"
                       title="Live Demonstration">
                      ${getIconSvg("external-link", "w-4 h-4")}
                    </a>` : ''}
                </div>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  bindProjectCardSpotlights(container);
}

// --- 3.3b Engagements Section (Compact Photography Gallery) ---
const ENGAGEMENT_CROP_MAP = {
  "00-perabots-2026": "center 28%",
  "01-engex-2025": "center 24%",
  "02-luminex-eees-night": "center 22%",
  "03-ieee-iceeet-2026": "center 25%",
  "04-icpc-sri-lanka-2025-26": "center 28%",
  "05-perabots-2025": "center 32%",
  "06-sauvc-2025": "center 32%",
  "07-techno-2026": "center 45%",
  "08-eeeraps-2025-and-career-fair": "center 24%",
  "09-oaeg-agm-2024": "center 22%",
  "10-electrolizer-25": "center 20%",
  "11-ieee-iciis-2025": "center 35%",
  "12-dharawa-26": "center 35%",
  "13-supremesat-field-visit": "center 36%",
  "14-oaeg-congregation": "center 30%",
  "15-dharawa-25": "center 18%",
  "16-ieee-student-branch-agm-2024-25": "center 22%"
};

let engagementsExpanded = false;
let lastEngagementsInitialCount = null;

function getEngagementInitialCount() {
  const width = window.innerWidth || document.documentElement.clientWidth || 1024;
  if (width >= 1024) return 16; // 4 columns x 4 rows
  if (width >= 768) return 12;  // 3 columns x 4 rows
  if (width >= 640) return 8;   // 2 columns x 4 rows
  return 6;                     // 1 column mobile
}

function renderEngagements(engagements) {
  const container = document.getElementById("engagements-grid");
  const toggleWrap = document.getElementById("engagements-toggle-wrap");
  if (!container || !Array.isArray(engagements)) return;

  const initialCount = getEngagementInitialCount();
  lastEngagementsInitialCount = initialCount;
  const hasOverflow = engagements.length > initialCount;
  const visibleEngagements = (!hasOverflow || engagementsExpanded)
    ? engagements
    : engagements.slice(0, initialCount);

  container.innerHTML = visibleEngagements
    .map((event) => {
      const coverSrc = event.coverImage || (event.photos && event.photos[0] ? event.photos[0].src : "");
      const photoCount = event.photos && event.photos.length ? event.photos.length : 0;
      const countLabel = `${String(photoCount).padStart(2, "0")} Photo${photoCount === 1 ? "" : "s"}`;
      const cropPos = event.coverPosition || ENGAGEMENT_CROP_MAP[event.id] || "center 30%";

      return `
        <article class="card-glass overflow-hidden flex flex-col group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                 data-engagement-id="${escapeHtml(event.id)}"
                 tabindex="0"
                 role="button"
                 aria-haspopup="dialog"
                 aria-label="Open gallery: ${escapeHtml(event.title)}"
                 onclick="openEngagementModal('${event.id}')"
                 onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openEngagementModal('${event.id}');}">
          <div class="relative w-full aspect-[16/10] overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-color)] flex items-center justify-center">
            ${coverSrc ? `
              ${renderPictureImg(coverSrc, {
                alt: event.title,
                loading: "lazy",
                style: `object-position: ${cropPos};`,
                className: "w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300",
                onerror: "this.style.display='none'; this.closest('.relative')?.querySelector('.hidden')?.classList.remove('hidden');"
              })}
              <div class="hidden flex-col items-center justify-center gap-1.5 text-[var(--text-muted)]">
                <svg class="w-7 h-7 text-[var(--accent-primary)]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                <span class="text-[11px] font-mono">Gallery pending</span>
              </div>
            ` : `
              <div class="flex flex-col items-center justify-center gap-1.5 text-[var(--text-muted)]">
                <svg class="w-7 h-7 text-[var(--accent-primary)]/60" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                <span class="text-[11px] font-mono">Photos pending</span>
              </div>
            `}
            <div class="absolute bottom-2.5 right-2.5 z-20 px-2 py-0.5 rounded-md bg-black/65 backdrop-blur-sm border border-white/10 text-[11px] font-mono text-white/95 flex items-center gap-1">
              <svg class="w-3 h-3 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              <span>${countLabel}</span>
            </div>
          </div>
          <div class="px-3.5 py-3 text-left">
            <h3 class="text-sm font-semibold font-heading text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug line-clamp-2">
              ${escapeHtml(event.title)}
            </h3>
          </div>
        </article>
      `;
    })
    .join("");

  if (toggleWrap) {
    if (!hasOverflow) {
      toggleWrap.innerHTML = "";
    } else {
      const remaining = engagements.length - initialCount;
      toggleWrap.innerHTML = `
        <button type="button"
                id="engagements-toggle-btn"
                aria-expanded="${engagementsExpanded ? "true" : "false"}"
                aria-controls="engagements-grid"
                class="project-filter-btn px-5 py-2.5 text-xs sm:text-[13px] font-semibold">
          <span>${engagementsExpanded ? "Show Less" : `See More (${remaining} more)`}</span>
          <span aria-hidden="true">${engagementsExpanded ? "&uarr;" : "&darr;"}</span>
        </button>
      `;
      const btn = document.getElementById("engagements-toggle-btn");
      if (btn) {
        btn.addEventListener("click", () => {
          engagementsExpanded = !engagementsExpanded;
          renderEngagements(engagements);
        });
      }
    }
  }

  if (!container.dataset.resizeBound) {
    container.dataset.resizeBound = "true";
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!engagementsExpanded && getEngagementInitialCount() !== lastEngagementsInitialCount) {
          renderEngagements(engagements);
        }
      }, 150);
    }, { passive: true });
  }
}

// Backward compatibility alias
function renderExperiences(experiences) {
  renderEngagements(experiences);
}

// --- 3.4 Achievements Section (Balanced 2x2 Milestones Grid) ---
function renderAchievements(achievements) {
  const container = document.getElementById("achievements-timeline");
  if (!container) return;

  container.innerHTML = achievements
    .map((item, index) => {
      const photos = Array.isArray(item.photos) && item.photos.length > 0
        ? item.photos
        : (item.coverImage ? [item.coverImage] : []);
      const coverSrc = item.coverImage || photos[0] || "assets/images/project-robotics.svg";
      const cropPos = item.coverPosition || "center 30%";
      const photoCount = photos.length;

      return `
        <article class="achievement-card group cursor-pointer"
                 tabindex="0"
                 role="button"
                 aria-haspopup="dialog"
                 aria-label="View award photos: ${escapeHtml(item.title)}"
                 onclick="openAchievementModal(${index})"
                 onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openAchievementModal(${index});}">
          <!-- Landscape Cover Photo Frame -->
          <div class="achievement-photo-frame">
            ${renderPictureImg(coverSrc, {
              alt: item.title,
              loading: "lazy",
              style: `object-position: ${cropPos};`,
              onerror: "this.onerror=null; this.src='assets/images/project-robotics.svg';"
            })}
            <!-- Scrimmed Ranking Badge (Top Left, High Contrast) -->
            <div class="absolute top-3 left-3 z-20">
              <span class="achievement-badge-scrim">
                ${escapeHtml(item.badge)}
              </span>
            </div>

            ${photoCount > 0 ? `
              <div class="achievement-badge-scrim absolute bottom-3 right-3 z-20 !px-2.5 !py-1 !text-[11px] !border-white/15">
                <svg class="w-3.5 h-3.5 text-[var(--accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                <span>${photoCount} photo${photoCount > 1 ? 's' : ''}</span>
              </div>` : ''}
          </div>

          <!-- Editorial Milestone Content -->
          <div class="p-6 flex-1 flex flex-col justify-between gap-4 text-left">
            <div>
              <h3 class="text-lg sm:text-[19px] font-bold font-heading text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                ${escapeHtml(item.title)}
              </h3>
              ${item.issuer ? `
                <p class="text-xs font-medium text-[var(--accent-primary)] mt-1.5 leading-snug">
                  ${escapeHtml(item.issuer)}
                </p>` : ''}
              ${item.description ? `
                <p class="text-sm text-[var(--text-secondary)] mt-2.5 leading-relaxed prose-justify">
                  ${escapeHtml(item.description)}
                </p>` : ''}
            </div>

            <div class="pt-3.5 border-t border-[var(--border-color)] flex items-center justify-between text-xs font-mono">
              <span class="text-[var(--text-muted)] font-semibold">${escapeHtml(item.year || 'Award')}</span>
              <span class="text-[var(--accent-primary)] font-semibold font-body inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                <span>View Photos</span>
                <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// --- 3.5 Experience & Leadership Section (Vertical Professional Timeline + Org Logos) ---
// Central asset map for transparent organisation logos (SVG working copies in assets/images/experience-logos/)
const EXPERIENCE_ORG_LOGOS = {
  "Secretary": {
    key: "eees",
    path: "assets/images/experience-logos/eees.svg",
    uploaded: true
  },
  "Organising Committee Member · PeraBots 2025 & 2026": {
    key: "perabots",
    path: "assets/images/experience-logos/perabots.png",
    uploaded: true
  },
  "2nd Year Department Representative": {
    key: "deee",
    path: "assets/images/experience-logos/deee.svg",
    uploaded: true
  },
  "Executive Committee Member & Project Chairperson": {
    key: "oaeg",
    path: "assets/images/experience-logos/oaeg.svg",
    uploaded: true
  },
  "National Project Coordinator": {
    key: "sasnaka",
    path: "assets/images/experience-logos/sasnaka-sansada.svg",
    uploaded: true
  }
};

function getOrgIconName(type) {
  const t = (type || "").toLowerCase();
  if (t.includes("executive") || t.includes("society")) return "zap";
  if (t.includes("academic")) return "book-open";
  if (t.includes("engineering")) return "cpu";
  return "layers";
}

function renderExperience(experience) {
  const container = document.getElementById("experience-list");
  if (!container) return;

  container.innerHTML = experience
    .map((exp) => {
      const skillsHtml = (exp.skills || [])
        .map((s) => `<span class="skill-chip-refined">${escapeHtml(s)}</span>`)
        .join("");

      const iconName = getOrgIconName(exp.type);
      const logoMeta = exp.logo || EXPERIENCE_ORG_LOGOS[exp.role] || null;
      const hasLogo = Boolean(logoMeta && logoMeta.uploaded && logoMeta.path);
      const logoVariantClass = hasLogo && logoMeta.key ? ` exp-logo-slot--${escapeHtml(logoMeta.key)}` : "";

      return `
        <article class="exp-timeline-item">
          <span class="exp-timeline-marker" aria-hidden="true"></span>

          <div class="card-static p-5 sm:p-6">
            <div class="exp-card-layout">
              <!-- Left Column: Role, Organisation, Description, Bullets & Competencies -->
              <div class="exp-card-main space-y-3.5">
                <div class="space-y-1.5">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="exp-org-badge">
                      <span class="text-[var(--accent-primary)]">${getIconSvg(iconName, "w-3.5 h-3.5")}</span>
                      <span>${escapeHtml(exp.type)}</span>
                    </span>
                  </div>
                  <h3 class="text-lg sm:text-[19px] font-bold font-heading text-[var(--text-primary)] leading-snug">
                    ${escapeHtml(exp.role)}
                  </h3>
                  <div class="flex items-center gap-3 min-w-0">
                    ${hasLogo ? `
                      <span class="exp-logo-slot-mobile${logoVariantClass}" aria-hidden="true">
                        <img src="${escapeHtml(logoMeta.path)}" alt="" loading="lazy" />
                      </span>
                    ` : ''}
                    <p class="text-sm font-semibold text-[var(--accent-primary)] leading-snug min-w-0">
                      ${escapeHtml(exp.organization)}
                      <span class="text-[var(--text-muted)] font-normal">&middot; ${escapeHtml(exp.location)}</span>
                    </p>
                  </div>
                </div>

                <p class="text-sm text-[var(--text-secondary)] max-w-none leading-relaxed prose-justify">
                  ${escapeHtml(exp.description)}
                </p>

                ${Array.isArray(exp.points) && exp.points.length ? `
                  <ul class="space-y-1.5 text-xs sm:text-[13.5px] text-[var(--text-secondary)] max-w-none leading-relaxed">
                    ${exp.points.slice(0, 3).map((pt) => `
                      <li class="flex items-start gap-2.5">
                        <span class="text-[var(--accent-primary)] mt-1 text-[10px]" aria-hidden="true">&#9670;</span>
                        <span>${escapeHtml(pt)}</span>
                      </li>
                    `).join("")}
                  </ul>
                ` : ''}

                ${skillsHtml ? `
                  <div class="exp-skills-row pt-1">
                    ${skillsHtml}
                  </div>
                ` : ''}
              </div>

              <!-- Right Column: Date Badge + Centred Organisation Logo Below -->
              <div class="exp-card-aside order-first md:order-none">
                <span class="exp-date-badge text-xs font-mono text-[var(--text-secondary)] px-3 py-1 rounded-md bg-[var(--bg-secondary)] border border-[var(--border-color)] whitespace-nowrap">
                  ${escapeHtml(exp.period)}
                </span>
                ${hasLogo ? `
                  <div class="exp-logo-slot-desktop${logoVariantClass}" aria-hidden="true">
                    <img src="${escapeHtml(logoMeta.path)}" alt="" loading="lazy" />
                  </div>
                ` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// --- 3.6 Volunteering Section (Alternating Editorial Feature Cards) ---
function renderVolunteering(volunteering) {
  const container = document.getElementById("volunteering-grid");
  if (!container) return;

  container.innerHTML = volunteering
    .map((item, index) => {
      const kicker = item.number
        ? `${escapeHtml(item.number)} — ${escapeHtml(item.category || "")}`
        : escapeHtml(item.category || "");

      const flipOnDesktop = index % 2 === 1;
      const imageOrderClass = flipOnDesktop ? "order-1 lg:order-2" : "order-1 lg:order-1";
      const textOrderClass = flipOnDesktop ? "order-2 lg:order-1" : "order-2 lg:order-2";

      const textContent = `
        <span class="text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--accent-primary)] font-semibold mb-3">
          ${kicker}
        </span>
        <h3 class="text-2xl sm:text-3xl font-bold font-heading text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-tight mb-3">
          ${escapeHtml(item.title)}
        </h3>
        ${item.subtitle ? `
          <p class="text-sm sm:text-base font-medium text-[var(--text-primary)] opacity-90 mb-3 leading-relaxed">
            ${escapeHtml(item.subtitle)}
          </p>
        ` : ''}
        <p class="text-sm text-[var(--text-secondary)] leading-relaxed mb-7 prose-justify">
          ${escapeHtml(item.summary)}
        </p>
        <div>
          <span class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-highlight)] bg-[var(--accent-subtle)] text-[var(--accent-primary)] font-mono text-xs font-semibold group-hover:bg-[var(--accent-primary)] group-hover:text-slate-950 transition-all">
            <span>${escapeHtml(item.ctaLabel || 'Explore My Journey')}</span>
            <span aria-hidden="true" class="group-hover:translate-x-1 transition-transform duration-200">&rarr;</span>
          </span>
        </div>
      `;

      if (!item.coverImage) {
        return `
          <a href="${escapeHtml(item.href || '#')}"
             class="group block card-glass overflow-hidden border border-[var(--border-color)] hover:border-[var(--border-highlight)] transition-all duration-300">
            <div class="p-7 sm:p-10 max-w-3xl flex flex-col justify-center">
              ${textContent}
            </div>
          </a>
        `;
      }

      return `
        <a href="${escapeHtml(item.href || '#')}"
           class="group block card-glass overflow-hidden border border-[var(--border-color)] hover:border-[var(--border-highlight)] transition-all duration-300">
          <div class="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div class="lg:col-span-6 ${imageOrderClass} relative overflow-hidden bg-[var(--bg-secondary)] h-[240px] sm:h-[290px] lg:h-[340px]">
              ${renderPictureImg(item.coverImage, {
                alt: item.coverAlt || item.title,
                loading: "lazy",
                style: item.coverPosition ? `object-position: ${item.coverPosition};` : "",
                className: "w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              })}
            </div>

            <div class="lg:col-span-6 ${textOrderClass} p-7 sm:p-10 flex flex-col justify-center">
              ${textContent}
            </div>
          </div>
        </a>
      `;
    })
    .join("");
}

// --- 3.7 Skills & Memberships Section (Refined Tool Chips & Affiliations) ---
function getToolBadgeHtml(skillName) {
  const s = (skillName || "").toLowerCase();
  const badges = [
    { match: "kicad", code: "Ki", color: "#314CB0" },
    { match: "altium", code: "AD", color: "#A5915F" },
    { match: "matlab", code: "ML", color: "#E16737" },
    { match: "fusion 360", code: "F3", color: "#E06B26" },
    { match: "python", code: "Py", color: "#3776AB" },
    { match: "vivado", code: "Vi", color: "#C83E4D" },
    { match: "verilog", code: "HDL", color: "#0D9488" },
    { match: "embedded c", code: "C", color: "#4B6EAF" },
    { match: "c++", code: "C++", color: "#00599C" },
    { match: "git", code: "Git", color: "#F05032" },
    { match: "linux", code: "Sh", color: "#64748B" },
    { match: "autocad", code: "CAD", color: "#E51937" },
    { match: "proteus", code: "Pr", color: "#2563EB" }
  ];
  const found = badges.find((b) => s.includes(b.match));
  if (found) {
    return `<span class="inline-flex items-center justify-center min-w-[1.25rem] h-[1.15rem] px-1 rounded text-[9px] font-mono font-bold text-white shrink-0" style="background:${found.color};">${found.code}</span>`;
  }
  return `<span class="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" aria-hidden="true"></span>`;
}

function renderSkills(skills) {
  const container = document.getElementById("skills-grid");
  if (!container) return;

  const skillsHtml = skills
    .map((group) => {
      const chipsHtml = group.items
        .map((skill) => `
          <span class="skill-chip-refined">
            ${getToolBadgeHtml(skill)}
            <span>${escapeHtml(skill)}</span>
          </span>
        `)
        .join("");

      return `
        <div class="card-glass p-6 space-y-4">
          <div class="flex items-center gap-3 border-b border-[var(--border-color)] pb-3">
            <div class="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">
              ${getIconSvg(group.icon, "w-4 h-4")}
            </div>
            <div>
              <h3 class="text-base sm:text-lg font-bold font-heading text-[var(--text-primary)] leading-snug">${escapeHtml(group.category)}</h3>
              <p class="text-xs text-[var(--text-muted)] mt-0.5">${escapeHtml(group.description)}</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            ${chipsHtml}
          </div>
        </div>
      `;
    })
    .join("");

  // Featured Skill Showcase card (e.g. Enclosure Design & Fabrication)
  const featured = portfolioData.featuredSkillShowcase;
  const featuredHtml = featured
    ? (() => {
        const thumb = featured.thumbnail || {};
        const badges = (featured.highlights || [])
          .map((tag) => `<span class="skill-chip-refined text-[11px]">${escapeHtml(tag)}</span>`)
          .join("");
        return `
          <a href="${escapeHtml(featured.href)}"
             class="card-glass skills-featured-card md:col-span-2 group block p-5 sm:p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
              <div class="md:col-span-5 lg:col-span-4">
                <div class="skills-featured-thumb">
                  ${renderPictureImg(thumb.src || "", {
                    alt: thumb.alt || featured.title,
                    width: Number(thumb.width) || 1004,
                    height: Number(thumb.height) || 1280,
                    loading: "lazy"
                  })}
                  <span class="skills-featured-tag">BottleMate V2</span>
                </div>
              </div>
              <div class="md:col-span-7 lg:col-span-8 flex flex-col justify-between gap-4">
                <div>
                  <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span class="text-[11px] font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold">
                      ${escapeHtml(featured.eyebrow || 'Featured Skill')}
                    </span>
                    <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">
                      ${escapeHtml(featured.badge || 'HARDWARE SHOWCASE')}
                    </span>
                  </div>
                  <h3 class="text-lg sm:text-xl font-bold font-heading text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors leading-snug">
                    ${escapeHtml(featured.title)}
                  </h3>
                  <p class="text-sm text-[var(--text-secondary)] leading-relaxed mt-2 prose-justify">
                    ${escapeHtml(featured.description)}
                  </p>
                </div>
                ${badges ? `<div class="flex flex-wrap gap-2">${badges}</div>` : ''}
                <div class="pt-2 border-t border-[var(--border-color)] flex items-center justify-between">
                  <span class="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold text-[var(--accent-primary)]">
                    <span>${escapeHtml(featured.cta || 'View Enclosure Showcase')}</span>
                    <span aria-hidden="true" class="skills-featured-arrow">&rarr;</span>
                  </span>
                </div>
              </div>
            </div>
          </a>
        `;
      })()
    : "";

  // Append Professional Memberships and Languages cards
  const memberships = portfolioData.memberships || [];
  const languages = portfolioData.languages || [];

  const membershipsHtml = memberships
    .map((m) => `
      <div class="p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)]">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold font-heading text-[var(--text-primary)]">${escapeHtml(m.institution)}</span>
          <span class="text-[10px] font-mono text-[var(--accent-primary)] px-2 py-0.5 rounded bg-[var(--accent-subtle)]">${escapeHtml(m.type)}</span>
        </div>
        <p class="text-[11px] font-mono text-[var(--text-muted)] mt-1">ID / Note: ${escapeHtml(m.memberNo)}</p>
      </div>
    `)
    .join("");

  const languagesHtml = languages
    .map((l) => `
      <div class="p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)] flex items-center justify-between">
        <span class="text-xs font-bold font-heading text-[var(--text-primary)]">${escapeHtml(l.language)}</span>
        <span class="text-[11px] font-mono text-[var(--accent-primary)]">${escapeHtml(l.level)}</span>
      </div>
    `)
    .join("");

  const extraCardHtml = `
    <div class="card-glass p-6 space-y-5 md:col-span-2">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Memberships -->
        <div class="space-y-3">
          <div class="flex items-center gap-2 border-b border-[var(--border-color)] pb-2">
            ${getIconSvg("book-open", "w-4 h-4 text-[var(--accent-primary)]")}
            <h4 class="text-sm font-bold font-heading uppercase tracking-wider text-[var(--text-primary)]">Professional Affiliations &amp; Memberships</h4>
          </div>
          <div class="space-y-2">
            ${membershipsHtml}
          </div>
        </div>

        <!-- Languages -->
        <div class="space-y-3">
          <div class="flex items-center gap-2 border-b border-[var(--border-color)] pb-2">
            ${getIconSvg("terminal", "w-4 h-4 text-[var(--accent-primary)]")}
            <h4 class="text-sm font-bold font-heading uppercase tracking-wider text-[var(--text-primary)]">Language Proficiencies</h4>
          </div>
          <div class="space-y-2">
            ${languagesHtml}
          </div>
        </div>
      </div>
    </div>
  `;

  container.innerHTML = featuredHtml + skillsHtml + extraCardHtml;
}

// --- 3.8 Contact Section ---
function renderContact(contact, personal) {
  const container = document.getElementById("contact-content");
  if (!container) return;

  const socialLinksHtml = personal.socialLinks
    .map((item) => `
      <a href="${item.url}" target="_blank" rel="noopener noreferrer" 
         class="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all text-xs font-mono"
         aria-label="${item.ariaLabel}">
        ${getIconSvg(item.icon, "w-4 h-4")}
        <span>${escapeHtml(item.platform)}</span>
      </a>
    `)
    .join("");

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <!-- Left Info Box -->
      <div class="lg:col-span-5 space-y-6">
        <div class="card-static p-6 sm:p-8 space-y-6">
          <h3 class="text-xl font-bold font-heading text-[var(--text-primary)]">
            Communication Channels
          </h3>
          <p class="text-sm text-[var(--text-secondary)] leading-relaxed prose-justify">
            ${escapeHtml(contact.message)}
          </p>

          <div class="space-y-4 pt-2">
            <!-- Email Item with Copy Helper -->
            <div class="flex items-start gap-3">
              <div class="p-2.5 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent-primary)] mt-1">
                ${getIconSvg("mail", "w-5 h-5")}
              </div>
              <div class="flex-1 min-w-0">
                <span class="text-xs font-mono uppercase text-[var(--text-muted)]">Direct Email</span>
                <div class="flex items-center gap-2 mt-0.5">
                  <a href="mailto:${contact.email}" class="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] truncate">
                    ${escapeHtml(contact.email)}
                  </a>
                  <button type="button" onclick="copyEmailToClipboard('${contact.email}')" 
                          id="copy-email-btn"
                          class="text-xs px-2 py-1 rounded bg-[var(--bg-elevated)] hover:bg-[var(--accent-subtle)] hover:text-[var(--accent-primary)] text-[var(--text-secondary)] border border-[var(--border-color)] transition-colors"
                          title="Copy email to clipboard">
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <!-- Location Item -->
            <div class="flex items-start gap-3">
              <div class="p-2.5 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent-primary)] mt-1">
                ${getIconSvg("map-pin", "w-5 h-5")}
              </div>
              <div>
                <span class="text-xs font-mono uppercase text-[var(--text-muted)]">Location</span>
                <p class="text-sm font-medium text-[var(--text-primary)] mt-0.5">
                  ${escapeHtml(contact.location)}
                </p>
              </div>
            </div>

            <!-- Availability Note -->
            <div class="p-3.5 rounded-lg bg-[var(--accent-subtle)] border border-[var(--border-highlight)] text-xs text-[var(--accent-primary)] font-medium">
              ${escapeHtml(contact.availability)}
            </div>
          </div>

          <!-- Social Links -->
          <div class="pt-4 border-t border-[var(--border-color)]">
            <span class="text-xs font-mono uppercase text-[var(--text-muted)] block mb-3">Professional Profiles</span>
            <div class="flex flex-wrap gap-2">
              ${socialLinksHtml}
            </div>
          </div>
        </div>
      </div>

      <!-- Right Contact Form -->
      <div class="lg:col-span-7">
        <div class="card-glass p-6 sm:p-8">
          <h3 class="text-xl font-bold font-heading text-[var(--text-primary)] mb-2">
            Send a Direct Message
          </h3>
          <p class="text-xs font-mono text-[var(--text-muted)] mb-6">All inquiries receive a response within 24–48 hours.</p>

          <form id="portfolio-contact-form" class="space-y-4">
            <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-name" class="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Your Name *</label>
                <input type="text" id="contact-name" name="name" required placeholder="Dr. Jane Doe / Eng. John"
                       class="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)]" />
              </div>
              <div>
                <label for="contact-email" class="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Email Address *</label>
                <input type="email" id="contact-email" name="email" required placeholder="name@institution.edu"
                       class="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)]" />
              </div>
            </div>

            <div>
              <label for="contact-subject" class="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Subject / Topic *</label>
              <input type="text" id="contact-subject" name="subject" required placeholder="Undergraduate Internship / Research Collaboration"
                     class="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)]" />
            </div>

            <div>
              <label for="contact-message" class="block text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] mb-1.5">Message Body *</label>
              <textarea id="contact-message" name="message" rows="5" required placeholder="Brief summary of your inquiry, opportunity, or technical question..."
                        class="w-full px-4 py-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-color)] text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] transition-colors focus:border-[var(--accent-primary)] resize-y"></textarea>
            </div>

            <div class="pt-2 flex flex-wrap items-center justify-between gap-4">
              <span id="form-feedback" class="text-xs font-mono leading-relaxed" role="status" aria-live="polite"></span>
              <button type="submit" id="form-submit-btn" 
                      class="px-6 py-3 rounded-lg font-heading font-semibold text-sm bg-[var(--accent-primary)] text-slate-950 hover:bg-[var(--accent-hover)] transition-all shadow-md shadow-teal-500/10 inline-flex items-center gap-2 shrink-0">
                <span>Transmit Message</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

// --- 3.9 Footer Section ---
function renderFooter(personal) {
  const container = document.getElementById("footer-content");
  if (!container) return;

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-body text-[var(--text-muted)]">
      <span>&copy; 2026 Sithum Vitharana. All rights reserved.</span>
      <button type="button" onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="text-[var(--accent-primary)] hover:underline inline-flex items-center gap-1.5 font-medium">
        <span>Back to top</span>
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
      </button>
    </div>
  `;
}

/* ==============================================================================
   4. PROJECT MODAL & GALLERY HANDLERS
   ============================================================================== */
let lastActiveElement = null;

let currentProjectModalId = null;
let currentProjectGalleryIndex = 0;
let currentProjectGalleryImages = [];
let projectModalCloseTimer = null;

function formatInlineRichText(str) {
  return escapeHtml(str)
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-[var(--text-primary)]">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border-color)] text-[var(--accent-primary)] font-mono text-[0.9em]">$1</code>');
}

function formatProjectRichText(text) {
  if (!text) return "";
  return text
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const isBulletBlock = lines.length > 0 && lines.every((l) => /^[-*•]\s+/.test(l));
      if (isBulletBlock) {
        const items = lines
          .map((l) => l.replace(/^[-*•]\s+/, "").trim())
          .map((item) => `<li class="flex items-start gap-2.5"><span class="text-[var(--accent-primary)] font-bold mt-0.5">&bull;</span><span>${formatInlineRichText(item)}</span></li>`)
          .join("");
        return `<ul class="space-y-2 text-sm sm:text-base leading-relaxed">${items}</ul>`;
      }
      return `<p class="leading-[1.7] prose-justify">${formatInlineRichText(lines.join(" "))}</p>`;
    })
    .join("");
}

function setProjectGalleryIndex(index) {
  if (!currentProjectGalleryImages.length) return;
  const total = currentProjectGalleryImages.length;
  currentProjectGalleryIndex = ((index % total) + total) % total;

  const mainImg = document.getElementById("project-gallery-main-img");
  const bgImg = document.getElementById("project-gallery-bg-img");
  const counter = document.getElementById("project-gallery-counter");
  const displaySrc = getOptimizedImgSrc(currentProjectGalleryImages[currentProjectGalleryIndex]);
  if (bgImg) {
    bgImg.src = displaySrc;
  }
  if (mainImg) {
    mainImg.style.opacity = "0.4";
    mainImg.src = displaySrc;
    mainImg.alt = `${document.getElementById("project-modal-title")?.textContent || "Project"} — Image ${currentProjectGalleryIndex + 1}`;
    requestAnimationFrame(() => {
      mainImg.style.opacity = "1";
    });
  }
  if (counter) {
    const curStr = String(currentProjectGalleryIndex + 1).padStart(2, "0");
    const totStr = String(total).padStart(2, "0");
    counter.textContent = `${curStr} / ${totStr}`;
  }

  document.querySelectorAll("[data-project-thumb-idx]").forEach((btn) => {
    const idx = parseInt(btn.getAttribute("data-project-thumb-idx"), 10);
    if (idx === currentProjectGalleryIndex) {
      btn.classList.add("border-[var(--accent-primary)]", "ring-2", "ring-[var(--accent-primary)]/40", "opacity-100");
      btn.classList.remove("border-[var(--border-color)]", "opacity-65");
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    } else {
      btn.classList.remove("border-[var(--accent-primary)]", "ring-2", "ring-[var(--accent-primary)]/40", "opacity-100");
      btn.classList.add("border-[var(--border-color)]", "opacity-65");
    }
  });
}

function navigateProjectGallery(direction) {
  setProjectGalleryIndex(currentProjectGalleryIndex + direction);
}

function bindProjectGallerySwipe() {
  const stage = document.getElementById("project-gallery-stage");
  if (!stage || currentProjectGalleryImages.length <= 1) return;

  let touchStartX = 0;
  let touchStartY = 0;

  stage.addEventListener("touchstart", (e) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  stage.addEventListener("touchend", (e) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      navigateProjectGallery(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}

function renderExpandedProjectModalHtml(project, linksHtml) {
  const layout = project.popupLayout || {};
  const captions = layout.captions || project.imageCaptions || {};
  const allImgs = Array.isArray(project.images) ? project.images : [];
  const getImgIndex = (src) => {
    const idx = allImgs.indexOf(src);
    return idx >= 0 ? idx : 0;
  };

  const renderClickableFigure = (src, fallbackCaption = "", aspectClass = "aspect-[4/3]", fitContain = false) => {
    const safeSrc = escapeHtml(getOptimizedImgSrc(src));
    const caption = captions[src] || fallbackCaption || "";
    const idx = getImgIndex(src);
    return `
      <figure class="group/fig relative rounded-xl overflow-hidden border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 transition-all duration-300 hover:border-[var(--border-highlight)]">
        <button type="button"
                onclick="openProjectLightbox('${project.id}', ${idx})"
                aria-label="${escapeHtml(caption || project.title)}"
                class="relative block w-full ${aspectClass} overflow-hidden ${fitContain ? 'bg-[var(--bg-elevated)] p-2' : 'bg-slate-950'} cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]">
          <img src="${safeSrc}"
               alt="${escapeHtml(caption || project.title)}"
               decoding="async"
               class="w-full h-full ${fitContain ? 'object-contain' : 'object-cover'} transition-transform duration-500 group-hover/fig:scale-[1.02]" />
          <span class="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/60 backdrop-blur-md text-white/90 border border-white/10 opacity-75 group-hover/fig:opacity-100 group-hover/fig:text-teal-300 transition-all" aria-hidden="true">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
          </span>
          ${caption ? `
            <span class="absolute inset-x-0 bottom-0 px-3 py-2.5 pt-7 bg-gradient-to-t from-black/85 via-black/55 to-transparent text-left text-[11px] sm:text-xs text-white/95 leading-snug opacity-0 translate-y-1 group-hover/fig:opacity-100 group-hover/fig:translate-y-0 group-focus-visible/fig:opacity-100 transition-all duration-300 pointer-events-none">
              ${escapeHtml(caption)}
            </span>
          ` : ""}
        </button>
      </figure>
    `;
  };

  const hero = layout.hero || {};
  const highlights = Array.isArray(hero.highlights) ? hero.highlights : [];
  const heroBadges = Array.isArray(hero.badges) ? hero.badges : [];
  const highlightsHtml = highlights.length > 0
    ? `
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
        ${highlights.map((h) => `
          <div class="px-3.5 py-2.5 rounded-xl bg-[var(--bg-elevated)]/80 border border-[var(--border-color)]">
            <div class="text-sm sm:text-base font-bold font-heading text-[var(--accent-primary)] leading-tight">${escapeHtml(h.value || "")}</div>
            <div class="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5 leading-snug">${escapeHtml(h.label || "")}</div>
          </div>
        `).join("")}
      </div>
    `
    : "";

  const heroHtml = `
    <header class="pr-8 pb-5 border-b border-[var(--border-color)] space-y-4">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div class="lg:col-span-7 space-y-2.5">
          <div class="flex flex-wrap items-center gap-2">
            ${project.category ? `<span class="text-[11px] font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">${escapeHtml(project.category)}</span>` : ""}
            ${project.projectType ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)]">${escapeHtml(project.projectType)}</span>` : ""}
          </div>
          <h2 id="project-modal-title" class="text-xl sm:text-2xl lg:text-3xl font-bold font-heading text-[var(--text-primary)] leading-tight">
            ${escapeHtml(project.title)}
          </h2>
          ${hero.tagline ? `<p class="text-sm font-semibold text-[var(--accent-primary)]">${escapeHtml(hero.tagline)}</p>` : ""}
          ${project.summary ? `<p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed prose-justify">${escapeHtml(project.summary)}</p>` : ""}
          ${heroBadges.length > 0 ? `
            <div class="flex flex-wrap gap-1.5 pt-0.5">
              ${heroBadges.map((b) => `<span class="px-2 py-0.5 rounded-md text-[11px] font-mono bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">${escapeHtml(b)}</span>`).join("")}
            </div>
          ` : ""}
          ${highlightsHtml}
          ${hero.showLinksInHeader && linksHtml ? `<div class="pt-1">${linksHtml.replace("pt-5 border-t border-[var(--border-color)]", "")}</div>` : ""}
        </div>
        ${hero.image ? `
          <div class="lg:col-span-5">
            ${renderClickableFigure(hero.image, hero.caption || "", "aspect-[4/3]")}
          </div>
        ` : ""}
      </div>
    </header>
  `;

  const sections = Array.isArray(layout.sections) ? layout.sections : [];
  const sectionsHtml = sections.map((sec) => {
    const paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs : [];
    const textHtml = paragraphs.map((p) => `<div class="text-xs sm:text-sm text-[var(--text-secondary)]">${formatProjectRichText(p)}</div>`).join("");
    const headerHtml = `
      <div class="space-y-1">
        ${sec.eyebrow ? `<p class="text-[11px] font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">${escapeHtml(sec.eyebrow)}</p>` : ""}
        ${sec.title ? `<h3 class="text-base sm:text-lg font-bold font-heading text-[var(--text-primary)] leading-snug">${escapeHtml(sec.title)}</h3>` : ""}
      </div>
    `;

    if (sec.layout === "split") {
      const imgs = Array.isArray(sec.images) ? sec.images : [];
      const isContain = sec.fit === "contain";
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div class="lg:col-span-7 space-y-2.5">
              ${headerHtml}
              <div class="space-y-2.5">${textHtml}</div>
            </div>
            ${imgs.length > 0 ? `
              <div class="lg:col-span-5 space-y-3">
                ${imgs.map((src) => renderClickableFigure(src, "", "aspect-[4/3]", isContain)).join("")}
              </div>
            ` : ""}
          </div>
        </section>
      `;
    }

    if (sec.layout === "gallery") {
      const imgs = Array.isArray(sec.images) ? sec.images : [];
      const isContain = sec.fit === "contain";
      const colsClass = imgs.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          <div class="space-y-2 max-w-none">${textHtml}</div>
          ${imgs.length > 0 ? `
            <div class="grid grid-cols-1 ${colsClass} gap-3.5 pt-1">
              ${imgs.map((src) => renderClickableFigure(src, "", isContain ? "aspect-[16/10]" : "aspect-[4/3]", isContain)).join("")}
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "steps") {
      const steps = Array.isArray(sec.steps) ? sec.steps : [];
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          <div class="space-y-2 max-w-none">${textHtml}</div>
          ${steps.length > 0 ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              ${steps.map((st, idx) => `
                <div class="relative p-3.5 rounded-xl bg-[var(--bg-elevated)]/75 border border-[var(--border-color)] flex flex-col gap-1.5">
                  <div class="flex items-center justify-between">
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-md text-[11px] font-mono font-bold bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">
                      ${String(idx + 1).padStart(2, "0")}
                    </span>
                    ${idx < steps.length - 1 ? `
                      <span class="hidden lg:inline-flex text-[var(--accent-primary)]/70" aria-hidden="true">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
                      </span>
                    ` : ""}
                  </div>
                  <h4 class="text-xs sm:text-sm font-bold font-heading text-[var(--text-primary)]">${escapeHtml(st.title || "")}</h4>
                  <p class="text-xs text-[var(--text-secondary)] leading-relaxed prose-justify">${escapeHtml(st.detail || "")}</p>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "comparison") {
      const cmp = sec.comparison || {};
      const imgs = Array.isArray(sec.images) ? sec.images : [];
      const cmpSliderHtml = (cmp.before && cmp.after)
        ? `
          <div class="rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/60 p-3.5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span class="text-[var(--text-secondary)]">${escapeHtml(cmp.beforeLabel || "Original Input")}</span>
              ${cmp.meta ? `<span class="text-[var(--text-muted)]">${escapeHtml(cmp.meta)}</span>` : ""}
              <span class="text-[var(--accent-primary)] font-semibold">${escapeHtml(cmp.afterLabel || "Sobel Filter Output")}</span>
            </div>
            <div class="relative w-full max-w-[440px] mx-auto aspect-square rounded-lg overflow-hidden border border-[var(--border-color)] bg-slate-950 select-none" data-compare-box>
              <img src="${escapeHtml(getOptimizedImgSrc(cmp.after))}" alt="${escapeHtml(cmp.afterLabel || "After")}" decoding="async" class="absolute inset-0 w-full h-full object-contain pointer-events-none" />
              <div data-compare-clip class="absolute inset-0 overflow-hidden" style="clip-path: inset(0 50% 0 0);">
                <img src="${escapeHtml(getOptimizedImgSrc(cmp.before))}" alt="${escapeHtml(cmp.beforeLabel || "Before")}" decoding="async" class="w-full h-full object-contain pointer-events-none" />
              </div>
              <div data-compare-line class="absolute top-0 bottom-0 w-0.5 bg-[var(--accent-primary)] pointer-events-none shadow-[0_0_8px_rgba(45,212,191,0.8)]" style="left: 50%;">
                <span class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-7 h-7 rounded-full bg-[var(--bg-card)] border-2 border-[var(--accent-primary)] text-[var(--accent-primary)] flex items-center justify-center text-[10px] font-mono font-bold shadow-md">&harr;</span>
              </div>
              <input type="range" min="0" max="100" value="50" aria-label="Before and after comparison slider"
                     oninput="const box=this.closest('[data-compare-box]');const v=this.value;box.querySelector('[data-compare-clip]').style.clipPath='inset(0 '+(100-v)+'% 0 0)';box.querySelector('[data-compare-line]').style.left=v+'%';"
                     class="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20" />
            </div>
          </div>
        `
        : "";
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          <div class="space-y-2 max-w-none">${textHtml}</div>
          ${cmpSliderHtml}
          ${imgs.length > 0 ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              ${imgs.map((src) => renderClickableFigure(src, "", "aspect-[4/3]")).join("")}
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "matrices") {
      const kernels = Array.isArray(sec.kernels) ? sec.kernels : [];
      const mag = sec.magnitudeFormula || null;
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          <div class="space-y-2 max-w-none">${textHtml}</div>
          ${kernels.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
              ${kernels.map((k) => `
                <div class="p-4 rounded-xl bg-[var(--bg-elevated)]/75 border border-[var(--border-color)] space-y-2.5">
                  <div class="text-xs font-mono font-semibold text-[var(--accent-primary)] uppercase tracking-wider">${escapeHtml(k.name || "")}</div>
                  <div class="grid grid-cols-3 gap-1.5 max-w-[190px]">
                    ${(k.rows || []).flat().map((val) => `
                      <div class="h-10 rounded-lg border ${val === 0 ? 'border-[var(--border-color)] text-[var(--text-muted)] bg-[var(--bg-card)]/40' : 'border-[var(--border-highlight)] text-[var(--text-primary)] bg-[var(--accent-subtle)]/60 font-bold'} flex items-center justify-center font-mono text-sm">
                        ${val > 0 ? `+${val}` : val}
                      </div>
                    `).join("")}
                  </div>
                  ${k.equation ? `<p class="text-[11px] font-mono text-[var(--text-secondary)]">${escapeHtml(k.equation)}</p>` : ""}
                </div>
              `).join("")}
            </div>
          ` : ""}
          ${mag ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="px-3.5 py-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)]/50">
                <span class="block text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">Theoretical Magnitude</span>
                <span class="text-xs sm:text-sm font-mono font-semibold text-[var(--text-secondary)]">${escapeHtml(mag.theory || "")}</span>
              </div>
              <div class="px-3.5 py-2.5 rounded-lg border border-[var(--border-highlight)] bg-[var(--accent-subtle)]/50">
                <span class="block text-[10px] font-mono uppercase tracking-wider text-[var(--accent-primary)]">Hardware Approximation</span>
                <span class="text-xs sm:text-sm font-mono font-semibold text-[var(--text-primary)]">${escapeHtml(mag.hardware || "")}</span>
              </div>
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "architecture") {
      const flow = Array.isArray(sec.flow) ? sec.flow : [];
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          <div class="space-y-2 max-w-none">${textHtml}</div>
          ${flow.length > 0 ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
              ${flow.map((node, idx) => `
                <div class="relative p-3.5 rounded-xl bg-[var(--bg-elevated)]/75 border border-[var(--border-color)] flex flex-col gap-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">${escapeHtml(node.module || `STAGE 0${idx + 1}`)}</span>
                    ${idx < flow.length - 1 ? `<span class="hidden lg:inline-flex text-[var(--accent-primary)]/75" aria-hidden="true"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg></span>` : ""}
                  </div>
                  <h4 class="text-xs sm:text-sm font-bold font-heading text-[var(--text-primary)]">${escapeHtml(node.title || "")}</h4>
                  <p class="text-xs text-[var(--text-secondary)] leading-relaxed prose-justify">${escapeHtml(node.detail || "")}</p>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "highlights") {
      const items = Array.isArray(sec.items) ? sec.items : [];
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          ${items.length > 0 ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              ${items.map((item) => `
                <div class="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)]/70 border border-[var(--border-color)]">
                  <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/></svg>
                  <span class="text-xs sm:text-sm text-[var(--text-secondary)] leading-snug">${formatInlineRichText(item)}</span>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "specs") {
      const metrics = Array.isArray(sec.metrics) ? sec.metrics : [];
      const table = sec.table || null;
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-3">
          ${headerHtml}
          <div class="space-y-2 max-w-none">${textHtml}</div>
          ${metrics.length > 0 ? `
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1">
              ${metrics.map((m) => `
                <div class="px-3.5 py-2.5 rounded-xl bg-[var(--bg-elevated)]/80 border border-[var(--border-color)]">
                  <div class="text-sm sm:text-base font-bold font-heading text-[var(--accent-primary)] leading-tight">${escapeHtml(m.value || "")}</div>
                  <div class="text-[11px] sm:text-xs text-[var(--text-muted)] mt-0.5 leading-snug">${escapeHtml(m.label || "")}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}
          ${table && Array.isArray(table.columns) && Array.isArray(table.rows) ? `
            <div class="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--bg-elevated)]/50">
              <table class="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr class="border-b border-[var(--border-color)] bg-[var(--bg-elevated)]">
                    ${table.columns.map((col) => `<th class="px-3.5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-primary)] font-semibold">${escapeHtml(col)}</th>`).join("")}
                  </tr>
                </thead>
                <tbody class="divide-y divide-[var(--border-color)]/70">
                  ${table.rows.map((row) => `
                    <tr>
                      ${row.map((cell, ci) => `<td class="px-3.5 py-2 ${ci === 0 ? 'font-medium text-[var(--text-primary)]' : 'font-mono text-xs text-[var(--text-secondary)]'}">${escapeHtml(cell)}</td>`).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : ""}
        </section>
      `;
    }

    if (sec.layout === "math") {
      const imgs = Array.isArray(sec.images) ? sec.images : [];
      const isContain = sec.fit === "contain";
      return `
        <section class="pt-5 border-t border-[var(--border-color)]/70">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div class="lg:col-span-6 space-y-2.5">
              ${headerHtml}
              ${sec.formula ? `
                <div class="px-3.5 py-2.5 rounded-lg border border-[var(--border-highlight)] bg-[var(--accent-subtle)]/50 font-mono text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  ${escapeHtml(sec.formula)}
                </div>
              ` : ""}
              <div class="space-y-2.5">${textHtml}</div>
            </div>
            ${imgs.length > 0 ? `
              <div class="lg:col-span-6 space-y-3">
                ${imgs.map((src) => renderClickableFigure(src, "", "aspect-[16/9]", isContain)).join("")}
              </div>
            ` : ""}
          </div>
        </section>
      `;
    }

    return `
      <section class="pt-5 border-t border-[var(--border-color)]/70 space-y-2.5">
        ${headerHtml}
        <div class="space-y-2 max-w-none">${textHtml}</div>
      </section>
    `;
  }).join("");

  const footerCfg = layout.footer || {};
  const techList = Array.isArray(project.technologies) && project.technologies.length > 0
    ? project.technologies
    : (Array.isArray(project.tags) ? project.tags : []);
  const teamList = Array.isArray(project.team) ? project.team.filter(Boolean) : [];

  const footerParts = [];
  if (footerCfg.showTechnologies !== false && techList.length > 0) {
    footerParts.push(`
      <div class="space-y-2">
        <h3 class="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] font-semibold">Technologies &amp; Hardware</h3>
        <div class="flex flex-wrap gap-1.5">
          ${techList.map((tech) => `<span class="px-2.5 py-1 rounded-full text-xs font-mono bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)]">${escapeHtml(tech)}</span>`).join("")}
        </div>
      </div>
    `);
  }
  if (footerCfg.showTeam !== false && teamList.length > 0) {
    footerParts.push(`
      <div class="space-y-2">
        <h3 class="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] font-semibold">Project Team</h3>
        <div class="flex flex-wrap gap-1.5">
          ${teamList.map((member) => `<span class="px-2.5 py-1 rounded-full text-xs font-mono bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">${escapeHtml(member)}</span>`).join("")}
        </div>
      </div>
    `);
  }

  const footerHtml = (footerParts.length > 0 || (footerCfg.showProjectLinksWhenProvided !== false && linksHtml))
    ? `
      <footer class="pt-5 border-t border-[var(--border-color)] space-y-4">
        ${footerParts.length > 0 ? `<div class="grid grid-cols-1 ${footerParts.length > 1 ? 'md:grid-cols-2' : ''} gap-4">${footerParts.join("")}</div>` : ""}
        ${(footerCfg.ctaTitle || footerCfg.ctaText) ? `
          <div class="space-y-1 pt-2 border-t border-[var(--border-color)]/60">
            ${footerCfg.ctaTitle ? `<h3 class="text-sm font-bold font-heading text-[var(--text-primary)]">${escapeHtml(footerCfg.ctaTitle)}</h3>` : ""}
            ${footerCfg.ctaText ? `<p class="text-xs sm:text-sm text-[var(--text-secondary)]">${escapeHtml(footerCfg.ctaText)}</p>` : ""}
          </div>
        ` : ""}
        ${footerCfg.showProjectLinksWhenProvided !== false ? linksHtml : ""}
      </footer>
    `
    : "";

  return `
    ${heroHtml}
    <div class="space-y-5 mt-5">
      ${sectionsHtml}
      ${footerHtml}
    </div>
  `;
}

function openProjectModal(projectId) {
  const project = portfolioData.projects.find((p) => p.id === projectId);
  if (!project) return;

  if (projectModalCloseTimer) {
    clearTimeout(projectModalCloseTimer);
    projectModalCloseTimer = null;
  }

  lastActiveElement = document.activeElement;
  currentProjectModalId = project.id;

  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("project-modal-body");
  if (!modal || !modalBody) return;

  const fullDetails = project.fullDetails || {};

  // 1. Gallery setup (hidden completely if no images are available)
  const rawImages = Array.isArray(project.images) ? project.images.filter(Boolean) : [];
  currentProjectGalleryImages = rawImages.length > 0
    ? rawImages
    : (project.image && !project.image.endsWith("project-robotics.svg") && !project.image.endsWith("project-iot.svg") && !project.image.endsWith("project-inverter.svg") ? [project.image] : []);
  currentProjectGalleryIndex = 0;

  let galleryHtml = "";
  if (currentProjectGalleryImages.length > 0) {
    const hasMultiple = currentProjectGalleryImages.length > 1;
    const totStr = String(currentProjectGalleryImages.length).padStart(2, "0");

    const thumbsHtml = hasMultiple
      ? `
        <div class="project-thumbs-strip flex items-center gap-2.5 overflow-x-auto py-1 mt-3">
          ${currentProjectGalleryImages.map((src, idx) => `
            <button type="button"
                    data-project-thumb-idx="${idx}"
                    onclick="setProjectGalleryIndex(${idx})"
                    aria-label="View image ${idx + 1} of ${currentProjectGalleryImages.length}"
                    class="shrink-0 w-20 sm:w-24 aspect-[16/10] rounded-lg overflow-hidden bg-slate-900 border transition-all duration-200 hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${idx === 0 ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40 opacity-100' : 'border-[var(--border-color)] opacity-65'}">
              <img src="${escapeHtml(getOptimizedImgSrc(src))}" alt="${escapeHtml(project.title)} thumbnail ${idx + 1}" fetchpriority="low" decoding="async" class="w-full h-full object-cover" />
            </button>
          `).join("")}
        </div>
      `
      : "";

    const firstDisplaySrc = escapeHtml(getOptimizedImgSrc(currentProjectGalleryImages[0]));
    galleryHtml = `
      <div class="my-6 sm:my-7">
        <div id="project-gallery-stage" class="relative w-full rounded-xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center min-h-[220px] max-h-[480px] group/stage">
          <img id="project-gallery-bg-img"
               src="${firstDisplaySrc}"
               alt=""
               aria-hidden="true"
               decoding="async"
               class="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-65 brightness-75 pointer-events-none select-none" />
          <img id="project-gallery-main-img"
               src="${firstDisplaySrc}"
               alt="${escapeHtml(project.title)} — Image 1"
               fetchpriority="high"
               decoding="async"
               onclick="openProjectLightbox('${project.id}', currentProjectGalleryIndex)"
               class="project-gallery-img relative z-10 w-full max-h-[480px] object-contain cursor-zoom-in select-none" />

          <!-- Fullscreen button -->
          <button type="button"
                  onclick="openProjectLightbox('${project.id}', currentProjectGalleryIndex)"
                  aria-label="View image fullscreen"
                  title="Fullscreen view"
                  class="absolute top-3 right-3 z-10 p-2 rounded-lg bg-black/60 backdrop-blur-md text-white/90 hover:text-teal-300 border border-white/10 hover:border-teal-400/50 transition-all opacity-80 group-hover/stage:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
          </button>

          ${hasMultiple ? `
            <!-- Image counter -->
            <div id="project-gallery-counter" class="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-xs font-mono text-white/95">
              01 / ${totStr}
            </div>

            <!-- Prev Arrow -->
            <button type="button"
                    onclick="navigateProjectGallery(-1)"
                    aria-label="Previous project image"
                    class="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-teal-300 border border-white/10 hover:border-teal-400/50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
            </button>

            <!-- Next Arrow -->
            <button type="button"
                    onclick="navigateProjectGallery(1)"
                    aria-label="Next project image"
                    class="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-teal-300 border border-white/10 hover:border-teal-400/50 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </button>
          ` : ''}
        </div>
        ${thumbsHtml}
      </div>
    `;
  }

  // 2. Key Features / Focus Areas (2-col on desktop, 1-col on mobile)
  const focusItems = [
    ...(Array.isArray(fullDetails.keyFocusAreas) ? fullDetails.keyFocusAreas : []),
    ...(Array.isArray(fullDetails.keyFeatures) ? fullDetails.keyFeatures : [])
  ].filter(Boolean);

  const keyFocusTitle = (fullDetails.keyFocusAreas && fullDetails.keyFocusAreas.length > 0 && (!fullDetails.keyFeatures || fullDetails.keyFeatures.length === 0))
    ? "Key Focus Areas"
    : "Key Features &amp; Focus Areas";

  const keyFocusHtml = focusItems.length > 0
    ? `
      <section class="space-y-3">
        <h3 class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">${keyFocusTitle}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${focusItems.map((item) => `
            <div class="flex items-start gap-2.5 px-3.5 py-2.5 rounded-lg bg-[var(--bg-elevated)]/70 border border-[var(--border-color)]">
              <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/>
              </svg>
              <span class="text-xs sm:text-sm text-[var(--text-secondary)] leading-snug">${escapeHtml(item)}</span>
            </div>
          `).join("")}
        </div>
      </section>
    `
    : "";

  // 3. Overview & Technical Approach + Optional Sections
  const overviewText = fullDetails.overview || "";
  const technicalText = fullDetails.technicalApproach || fullDetails.architecture || "";

  const optionalSections = [
    { title: "Problem Statement", text: fullDetails.problemStatement },
    { title: "My Contributions", text: fullDetails.myContributions },
    { title: "Design &amp; Development", text: fullDetails.designAndDevelopment },
    { title: "Design &amp; Manufacturing", text: fullDetails.designAndManufacturing },
    { title: "Challenges &amp; Solutions", text: fullDetails.challengesAndSolutions },
    { title: "Results &amp; Outcomes", text: fullDetails.resultsAndOutcomes || fullDetails.outcomes },
    { title: "Achievements", text: fullDetails.achievements },
    { title: "Current Progress", text: fullDetails.currentProgress },
    { title: "Future Development", text: fullDetails.futureDevelopment }
  ]
    .filter((s) => s.text && s.text.trim().length > 0)
    .map((s) => `
      <section class="space-y-2 pt-2 border-t border-[var(--border-color)]/60">
        <h3 class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">${s.title}</h3>
        <div class="max-w-none space-y-3 text-sm sm:text-base text-[var(--text-secondary)]">
          ${formatProjectRichText(s.text)}
        </div>
      </section>
    `)
    .join("");

  // 4. Technologies & Tools badges
  const techList = Array.isArray(project.technologies) && project.technologies.length > 0
    ? project.technologies
    : (Array.isArray(project.tags) ? project.tags : []);

  const techHtml = techList.length > 0
    ? `
      <section class="space-y-3 pt-4 border-t border-[var(--border-color)]">
        <h3 class="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] font-semibold">Technologies &amp; Tools</h3>
        <div class="flex flex-wrap gap-2">
          ${techList.map((tech) => `
            <span class="px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)]">
              ${escapeHtml(tech)}
            </span>
          `).join("")}
        </div>
      </section>
    `
    : "";

  // 5. Optional Project Links (only valid URLs)
  const isValidUrl = (url) => typeof url === "string" && /^https?:\/\/.+/i.test(url.trim());
  const linkConfigs = [
    { url: project.projectUrl, label: "Project Website", icon: "external-link", primary: true },
    { url: project.githubUrl, label: "GitHub Repository", icon: "github", primary: false },
    { url: project.demoUrl && project.demoUrl !== project.projectUrl ? project.demoUrl : "", label: "Watch Demonstration", icon: "play", primary: !isValidUrl(project.projectUrl) },
    { url: project.documentationUrl, label: "View Documentation", icon: "file", primary: false },
    { url: project.linkedinUrl, label: "LinkedIn Post", icon: "linkedin", primary: false }
  ].filter((l) => isValidUrl(l.url));

  const renderLinkIcon = (iconName) => {
    if (iconName === "play") {
      return `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
    }
    if (iconName === "file") {
      return `<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`;
    }
    return getIconSvg(iconName, "w-4 h-4");
  };

  const linksHtml = linkConfigs.length > 0
    ? `
      <div class="flex flex-wrap items-center gap-3 pt-5 border-t border-[var(--border-color)]">
        ${linkConfigs.map((l) => `
          <a href="${escapeHtml(l.url.trim())}" target="_blank" rel="noopener noreferrer"
             class="${l.primary
               ? 'px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-slate-950 font-bold hover:bg-[var(--accent-hover)]'
               : 'px-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]'} text-xs font-mono inline-flex items-center gap-2 transition-all">
            ${renderLinkIcon(l.icon)}
            <span>${l.label}</span>
          </a>
        `).join("")}
      </div>
    `
    : "";

  const isExpandedPopup = Boolean(project.popupLayout && project.popupLayout.variant === "expanded");
  const modalBox = modal.querySelector(":scope > div");
  if (modalBox) {
    modalBox.classList.toggle("max-w-[1080px]", isExpandedPopup);
    modalBox.classList.toggle("max-w-[1100px]", !isExpandedPopup);
  }

  if (isExpandedPopup) {
    modalBody.innerHTML = renderExpandedProjectModalHtml(project, linksHtml);
  } else {
    modalBody.innerHTML = `
    <!-- 1. Clean & Spacious Project Header -->
    <header class="pr-10 space-y-3 border-b border-[var(--border-color)] pb-5">
      ${project.category ? `
        <p class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
          ${escapeHtml(project.category)}
        </p>` : ''}

      <h2 id="project-modal-title" class="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-[var(--text-primary)] leading-tight">
        ${escapeHtml(project.title)}
      </h2>

      ${(project.projectType || project.status || project.duration) ? `
        <div class="flex flex-wrap items-center gap-2 pt-0.5">
          ${project.projectType ? `
            <span class="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-color)]">
              ${escapeHtml(project.projectType)}
            </span>` : ''}
          ${project.status ? `
            <span class="px-2.5 py-0.5 rounded-md text-xs font-mono font-medium bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">
              ${escapeHtml(project.status)}
            </span>` : ''}
          ${project.duration ? `
            <span class="px-2.5 py-0.5 rounded-md text-xs font-mono text-[var(--text-muted)] border border-[var(--border-color)]">
              ${escapeHtml(project.duration)}
            </span>` : ''}
        </div>` : ''}

      ${project.summary ? `
        <p class="text-sm sm:text-base text-[var(--text-secondary)] max-w-none leading-relaxed pt-1 prose-justify">
          ${escapeHtml(project.summary)}
        </p>` : ''}
    </header>

    <!-- 2. Prominent Image Gallery -->
    ${galleryHtml}

    <!-- 3. Structured Content Sections -->
    <div class="space-y-6 mt-6">
      ${overviewText ? `
        <section class="space-y-2">
          <h3 class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">Project Overview</h3>
          <div class="max-w-none space-y-3 text-sm sm:text-base text-[var(--text-secondary)]">
            ${formatProjectRichText(overviewText)}
          </div>
        </section>
      ` : ''}

      ${technicalText ? `
        <section class="space-y-2 pt-2 border-t border-[var(--border-color)]/60">
          <h3 class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">Technical Approach</h3>
          <div class="max-w-none space-y-3 text-sm sm:text-base text-[var(--text-secondary)]">
            ${formatProjectRichText(technicalText)}
          </div>
        </section>
      ` : ''}

      ${keyFocusHtml}
      ${optionalSections}
      ${techHtml}
      ${linksHtml}
    </div>
  `;
  }

  modalBody.scrollTop = 0;
  bindProjectGallerySwipe();

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  modal.classList.remove("hidden", "modal-closing");
  modal.classList.add("flex");
  if (!reduceMotion) {
    modal.classList.add("modal-entering");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.remove("modal-entering");
      });
    });
  }

  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("project-modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal || modal.classList.contains("hidden")) return;

  const finishClose = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex", "modal-closing", "modal-entering");
    document.body.style.overflow = "";
    currentProjectModalId = null;

    if (lastActiveElement && typeof lastActiveElement.focus === "function") {
      lastActiveElement.focus();
    }
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    finishClose();
    return;
  }

  modal.classList.add("modal-closing");
  projectModalCloseTimer = setTimeout(finishClose, 200);
}

function openGalleryModal(volId, photoIndex) {
  const item = portfolioData.volunteering.find((v) => v.id === volId);
  if (!item || !item.gallery || !item.gallery[photoIndex]) return;

  const photo = item.gallery[photoIndex];
  const modal = document.getElementById("gallery-modal");
  const modalImg = document.getElementById("gallery-modal-img");
  const modalCaption = document.getElementById("gallery-modal-caption");
  if (!modal || !modalImg || !modalCaption) return;

  modalImg.src = photo.image;
  modalCaption.textContent = `${item.title} — ${photo.caption || photo.title}`;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeGalleryModal() {
  const modal = document.getElementById("gallery-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
}

/* --- Beyond the Projects Event Modal & Lightbox Logic --- */
let lastActiveExperienceElement = null;
let currentLightboxEvent = null;
let currentLightboxPhotoIndex = 0;

function openExperienceModal(eventId) {
  const list = (portfolioData && (portfolioData.engagements || portfolioData.experiences)) || [];
  const event = list.find((e) => e.id === eventId);
  if (!event) return;

  lastActiveExperienceElement = document.activeElement;

  const modal = document.getElementById("experience-modal");
  const modalBody = document.getElementById("experience-modal-body");
  if (!modal || !modalBody) return;

  const modalBox = modal.querySelector(":scope > div");
  if (modalBox) {
    modalBox.classList.remove("max-w-[1060px]");
    modalBox.classList.add("max-w-4xl");
  }

  // Role label styles
  const roleStyles = {
    "Organizing Committee": "text-amber-300 border-amber-400/40 bg-amber-400/10",
    "Volunteer":            "text-emerald-300 border-emerald-400/40 bg-emerald-400/10",
    "Participant":          "text-teal-300 border-teal-400/40 bg-teal-400/10",
    "Attendee":             "text-sky-300 border-sky-400/40 bg-sky-400/10",
    "Presenter":            "text-violet-300 border-violet-400/40 bg-violet-400/10",
    "Representative":       "text-rose-300 border-rose-400/40 bg-rose-400/10",
  };
  const roleStyle = event.role ? (roleStyles[event.role] || "text-[var(--accent-primary)] border-[var(--border-highlight)] bg-[var(--accent-subtle)]") : "";

  // Build Photo Gallery HTML (if available)
  let photosHtml = "";
  if (Array.isArray(event.photos) && event.photos.length > 0) {
    const photosGrid = event.photos
      .map((p, idx) => `
        <div class="relative group/photo cursor-pointer overflow-hidden rounded-xl border border-[var(--border-color)] aspect-[16/10] bg-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-400"
             tabindex="0"
             role="button"
             aria-label="Enlarge photograph: ${escapeHtml(p.caption || p.alt || 'Event photo ' + (idx + 1))}"
             onclick="openExperienceLightbox('${event.id}', ${idx})"
             onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openExperienceLightbox('${event.id}', ${idx});}">
          <img src="${escapeHtml(getOptimizedImgSrc(p.src))}" alt="${escapeHtml(p.alt || event.title)}" fetchpriority="low" decoding="async"
               class="w-full h-full object-cover group-hover/photo:scale-105 transition-transform duration-300"
               onerror="this.onerror=null; this.src='assets/images/project-robotics.svg';" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity flex flex-col justify-end p-3 text-left">
            <div class="flex items-center justify-between text-white text-xs font-mono">
              <span class="truncate pr-2 text-teal-300">${escapeHtml(p.caption || p.alt || 'Click to enlarge')}</span>
              <svg class="w-4 h-4 shrink-0 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"/></svg>
            </div>
          </div>
        </div>
      `)
      .join("");

    photosHtml = `
      <div class="my-6">
        <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-3 flex items-center justify-between">
          <span>Event Photographs (${event.photos.length})</span>
          <span class="text-[11px] text-[var(--text-muted)] font-normal">Click any photo to view full-size</span>
        </h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          ${photosGrid}
        </div>
      </div>
    `;
  }

  // Highlights HTML (optional)
  let highlightsHtml = "";
  if (Array.isArray(event.highlights) && event.highlights.length > 0) {
    highlightsHtml = `
      <div class="p-4 sm:p-5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] space-y-2">
        <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold">Key Highlights &amp; Outcomes</h4>
        <ul class="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
          ${event.highlights.map(h => `<li class="flex items-start gap-2"><span class="text-[var(--accent-primary)] font-bold">&bull;</span><span>${escapeHtml(h)}</span></li>`).join('')}
        </ul>
      </div>
    `;
  }

  // What I Gained HTML (optional)
  let whatIGainedHtml = "";
  if (Array.isArray(event.whatIGained) && event.whatIGained.length > 0) {
    whatIGainedHtml = `
      <div class="p-4 sm:p-5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] space-y-2.5">
        <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold flex items-center gap-2">
          <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          <span>What I Gained &amp; Value</span>
        </h4>
        <ul class="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
          ${event.whatIGained.map(item => `<li class="flex items-start gap-2"><span class="text-[var(--accent-primary)] font-bold text-base leading-none">&bull;</span><span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Links HTML (optional)
  let linksHtml = "";
  if (Array.isArray(event.links) && event.links.length > 0) {
    linksHtml = `
      <div class="pt-4 border-t border-[var(--border-color)] flex flex-wrap items-center gap-3">
        <span class="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider">Relevant Links:</span>
        ${event.links.map(l => `
          <a href="${l.url}" target="_blank" rel="noopener noreferrer" 
             class="px-3.5 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-elevated)] text-xs font-mono font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] inline-flex items-center gap-1.5 transition-all">
            ${getIconSvg("external-link", "w-3.5 h-3.5")}
            <span>${escapeHtml(l.label)}</span>
          </a>
        `).join('')}
      </div>
    `;
  }

  modalBody.innerHTML = `
    <!-- Header -->
    <div class="space-y-2 border-b border-[var(--border-color)] pb-4 text-left">
      <div class="flex flex-wrap items-center gap-2">
        ${event.role ? `
          <span class="px-2.5 py-0.5 rounded text-xs font-mono font-semibold border ${roleStyle}">
            ${escapeHtml(event.role)}
          </span>` : ''}
        ${event.subtitle ? `
          <span class="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent-primary)]">
            ${escapeHtml(event.subtitle)}
          </span>` : ''}
        ${event.year ? `<span class="text-xs font-mono text-[var(--text-muted)]">${escapeHtml(event.year)}</span>` : ''}
        ${event.location ? `<span class="text-xs font-mono text-[var(--text-muted)]">&bull; ${escapeHtml(event.location)}</span>` : ''}
      </div>

      <h2 id="experience-modal-title" class="text-2xl sm:text-3xl font-bold font-heading text-[var(--text-primary)] mt-1">
        ${escapeHtml(event.title)}
      </h2>
    </div>

    <!-- Event Photos Gallery -->
    ${photosHtml}

    <!-- Detailed Text Blocks -->
    <div class="space-y-5 text-sm sm:text-base text-[var(--text-secondary)] text-left">
      ${event.description ? `
        <div>
          <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-1 font-semibold">About the Experience</h4>
          <p class="leading-relaxed font-body prose-justify">${escapeHtml(event.description)}</p>
        </div>` : ''}

      ${event.involvement ? `
        <div class="p-4 sm:p-5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-color)] space-y-2">
          <div class="flex items-center gap-2">
            <h4 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] font-semibold">My Involvement</h4>
            ${event.role ? `<span class="px-2 py-0.5 rounded text-[11px] font-mono font-semibold border ${roleStyle}">Role: ${escapeHtml(event.role)}</span>` : ''}
          </div>
          <p class="leading-relaxed text-xs sm:text-sm text-[var(--text-secondary)] font-body prose-justify">${escapeHtml(event.involvement)}</p>
        </div>` : ''}

      ${whatIGainedHtml}
      ${highlightsHtml}
      ${linksHtml}
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("experience-modal-close");
  if (closeBtn) closeBtn.focus();
}

let currentEngagementPhotos = [];
let currentEngagementPhotoIndex = 0;
let currentEngagementEventId = null;

function setEngagementGalleryIndex(index) {
  if (!currentEngagementPhotos.length) return;
  const total = currentEngagementPhotos.length;
  currentEngagementPhotoIndex = ((index % total) + total) % total;
  const item = currentEngagementPhotos[currentEngagementPhotoIndex];

  const mainImg = document.getElementById("engagement-gallery-main-img");
  const bgImg = document.getElementById("engagement-gallery-bg-img");
  const counter = document.getElementById("engagement-gallery-counter");
  const displaySrc = getOptimizedImgSrc(item.src);
  if (bgImg) bgImg.src = displaySrc;
  if (mainImg) {
    mainImg.src = displaySrc;
    mainImg.alt = item.alt || item.caption || "Engagement photograph";
  }
  if (counter) {
    counter.textContent = `${String(currentEngagementPhotoIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }

  document.querySelectorAll("[data-eng-thumb-idx]").forEach((btn) => {
    const idx = parseInt(btn.getAttribute("data-eng-thumb-idx"), 10);
    const active = idx === currentEngagementPhotoIndex;
    btn.classList.toggle("border-[var(--accent-primary)]", active);
    btn.classList.toggle("ring-2", active);
    btn.classList.toggle("ring-[var(--accent-primary)]/40", active);
    btn.classList.toggle("opacity-100", active);
    btn.classList.toggle("border-[var(--border-color)]", !active);
    btn.classList.toggle("opacity-60", !active);
    if (active) btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  });
}

function navigateEngagementGallery(direction) {
  setEngagementGalleryIndex(currentEngagementPhotoIndex + direction);
}

function openEngagementModal(eventId) {
  const list = (portfolioData && (portfolioData.engagements || portfolioData.experiences)) || [];
  const event = list.find((e) => e.id === eventId);
  if (!event) return;

  lastActiveExperienceElement = document.activeElement;
  currentEngagementEventId = event.id;

  const modal = document.getElementById("experience-modal");
  const modalBody = document.getElementById("experience-modal-body");
  if (!modal || !modalBody) return;

  const modalBox = modal.querySelector(":scope > div");
  if (modalBox) {
    modalBox.classList.remove("max-w-4xl");
    modalBox.classList.add("max-w-[1060px]");
  }

  const photos = Array.isArray(event.photos) && event.photos.length > 0
    ? event.photos
    : (event.coverImage ? [{ src: event.coverImage, alt: event.title }] : []);
  currentEngagementPhotos = photos;
  currentEngagementPhotoIndex = 0;

  const hasMultiple = photos.length > 1;
  const totStr = String(photos.length).padStart(2, "0");
  const briefText = event.description || event.summary || "";
  const validEventUrl = typeof event.eventUrl === "string" && /^https?:\/\/.+/i.test(event.eventUrl.trim())
    ? event.eventUrl.trim()
    : (Array.isArray(event.links) && event.links[0]?.url && /^https?:\/\/.+/i.test(event.links[0].url) ? event.links[0].url : "");

  const thumbsHtml = hasMultiple
    ? `
      <div class="flex items-center gap-2 overflow-x-auto pt-2.5 pb-1">
        ${photos.map((p, idx) => `
          <button type="button"
                  data-eng-thumb-idx="${idx}"
                  onclick="setEngagementGalleryIndex(${idx})"
                  aria-label="View photograph ${idx + 1}"
                  class="shrink-0 w-20 sm:w-24 aspect-[16/10] rounded-lg overflow-hidden border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${idx === 0 ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-primary)]/40 opacity-100' : 'border-[var(--border-color)] opacity-60 hover:opacity-90'}">
            <img src="${escapeHtml(getOptimizedImgSrc(p.src))}" alt="" fetchpriority="low" decoding="async" class="w-full h-full object-cover" />
          </button>
        `).join("")}
      </div>
    `
    : "";

  modalBody.innerHTML = `
    <div class="space-y-3.5 text-left">
      <div class="pr-10 space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 id="experience-modal-title" class="text-lg sm:text-2xl font-bold font-heading text-[var(--text-primary)] leading-snug">
            ${escapeHtml(event.title)}
          </h2>
          ${validEventUrl ? `
            <a href="${escapeHtml(validEventUrl)}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border-highlight)] bg-[var(--accent-subtle)] text-[var(--accent-primary)] text-xs font-mono font-semibold hover:bg-[var(--accent-primary)] hover:text-slate-950 transition-colors">
              <span>Event Link</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            </a>
          ` : ""}
        </div>
        ${briefText ? `<p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-none prose-justify">${escapeHtml(briefText)}</p>` : ""}
      </div>

      ${photos.length > 0 ? `
        <div>
          <div id="engagement-gallery-stage" class="relative w-full h-[44vh] sm:h-[52vh] max-h-[480px] rounded-xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center group/stage">
            <img id="engagement-gallery-bg-img" src="${escapeHtml(getOptimizedImgSrc(photos[0].src))}" alt="" aria-hidden="true" decoding="async"
                 class="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-60 brightness-75 pointer-events-none select-none" />
            <img id="engagement-gallery-main-img" src="${escapeHtml(getOptimizedImgSrc(photos[0].src))}" alt="${escapeHtml(photos[0].alt || event.title)}" fetchpriority="high" decoding="async"
                 onclick="openExperienceLightbox(currentEngagementEventId, currentEngagementPhotoIndex)"
                 class="relative z-10 w-full h-full object-contain cursor-zoom-in select-none" />

            <button type="button"
                    onclick="openExperienceLightbox(currentEngagementEventId, currentEngagementPhotoIndex)"
                    aria-label="View photograph fullscreen"
                    title="Fullscreen view"
                    class="absolute top-3 right-3 z-20 p-2 rounded-lg bg-black/60 backdrop-blur-md text-white/90 hover:text-teal-300 border border-white/10 hover:border-teal-400/50 transition-all opacity-80 group-hover/stage:opacity-100">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
            </button>

            ${hasMultiple ? `
              <div id="engagement-gallery-counter" class="absolute bottom-3 right-3 z-20 px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-md border border-white/10 text-xs font-mono text-white/95">
                01 / ${totStr}
              </div>
              <button type="button" onclick="navigateEngagementGallery(-1)" aria-label="Previous photograph"
                      class="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-teal-300 border border-white/10 hover:border-teal-400/50 transition-all">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button type="button" onclick="navigateEngagementGallery(1)" aria-label="Next photograph"
                      class="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-teal-300 border border-white/10 hover:border-teal-400/50 transition-all">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
              </button>
            ` : ""}
          </div>
          ${thumbsHtml}
        </div>
      ` : ""}
    </div>
  `;

  const stage = document.getElementById("engagement-gallery-stage");
  if (stage && hasMultiple) {
    let sx = 0, sy = 0;
    stage.addEventListener("touchstart", (e) => { sx = e.changedTouches[0].clientX; sy = e.changedTouches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) navigateEngagementGallery(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("experience-modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeExperienceModal() {
  const modal = document.getElementById("experience-modal");
  if (!modal) return;

  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "";
  currentEngagementPhotos = [];
  currentEngagementEventId = null;

  if (lastActiveExperienceElement) {
    lastActiveExperienceElement.focus();
  }
}

function openExperienceLightbox(eventId, photoIndex) {
  if (!portfolioData || (!portfolioData.engagements && !portfolioData.experiences)) return;
  const list = (portfolioData && (portfolioData.engagements || portfolioData.experiences)) || [];
  const event = list.find((e) => e.id === eventId);
  if (!event || !Array.isArray(event.photos) || !event.photos[photoIndex]) return;

  currentLightboxEvent = event;
  currentLightboxPhotoIndex = photoIndex;

  updateExperienceLightboxUI();

  const lightbox = document.getElementById("experience-lightbox");
  if (lightbox) {
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    const closeBtn = document.getElementById("lightbox-close-btn");
    if (closeBtn) closeBtn.focus();
  }
}

function updateExperienceLightboxUI() {
  if (!currentLightboxEvent || !Array.isArray(currentLightboxEvent.photos)) return;
  const photos = currentLightboxEvent.photos;
  const currentPhoto = photos[currentLightboxPhotoIndex];
  if (!currentPhoto) return;

  const img = document.getElementById("lightbox-main-img");
  const caption = document.getElementById("lightbox-caption");
  const counter = document.getElementById("lightbox-counter");

  if (img) {
    img.src = currentPhoto.src;
    img.alt = currentPhoto.alt || currentLightboxEvent.title;
  }
  if (caption) {
    caption.textContent = currentPhoto.caption || currentPhoto.alt || currentLightboxEvent.title;
  }
  if (counter) {
    counter.textContent = `${currentLightboxPhotoIndex + 1} of ${photos.length}`;
  }
}

function openAchievementModal(index) {
  if (!portfolioData || !Array.isArray(portfolioData.achievements)) return;
  const item = portfolioData.achievements[index];
  if (!item) return;

  lastActiveExperienceElement = document.activeElement;

  const modal = document.getElementById("experience-modal");
  const modalBody = document.getElementById("experience-modal-body");
  if (!modal || !modalBody) return;

  const modalBox = modal.querySelector(":scope > div");
  if (modalBox) {
    modalBox.classList.remove("max-w-[1060px]");
    modalBox.classList.add("max-w-4xl");
  }

  const photos = Array.isArray(item.photos) && item.photos.length > 0
    ? item.photos
    : (item.coverImage ? [item.coverImage] : []);

  const photosHtml = photos.length > 0
    ? `
      <div class="mt-5">
        <div class="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] mb-3">
          <span>Award Photographs (${photos.length})</span>
          <span class="text-[11px] text-[var(--text-muted)] font-normal normal-case">Click any photo to view full-size</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          ${photos.map((src, idx) => `
            <div class="relative group/photo cursor-pointer overflow-hidden rounded-xl border border-[var(--border-color)] aspect-[16/10] bg-slate-950 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                 tabindex="0"
                 role="button"
                 aria-label="Enlarge photograph ${idx + 1}: ${escapeHtml(item.title)}"
                 onclick="openAchievementLightbox(${index}, ${idx})"
                 onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault(); openAchievementLightbox(${index}, ${idx});}">
              <img src="${escapeHtml(getOptimizedImgSrc(src))}" alt="" aria-hidden="true" decoding="async"
                   class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-65 brightness-75 pointer-events-none select-none" />
              <img src="${escapeHtml(getOptimizedImgSrc(src))}" alt="${escapeHtml(item.title)} — Photo ${idx + 1}" decoding="async"
                   class="relative z-10 w-full h-full object-contain group-hover/photo:scale-[1.03] transition-transform duration-300" />
              <div class="absolute bottom-2 right-2 z-20 px-2 py-0.5 rounded bg-black/65 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-white/90">
                ${idx + 1} / ${photos.length}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `
    : `<p class="text-sm text-[var(--text-muted)] py-6">No photographs added yet.</p>`;

  const certLinkHtml = item.certificateUrl && item.certificateUrl !== "#"
    ? `
      <div class="pt-4 mt-5 border-t border-[var(--border-color)] flex justify-end">
        <a href="${item.certificateUrl}" target="_blank" rel="noopener noreferrer"
           class="px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-slate-950 text-xs font-mono font-bold hover:bg-[var(--accent-hover)] inline-flex items-center gap-2 transition-all">
          ${getIconSvg("external-link", "w-4 h-4")}
          <span>View Certificate</span>
        </a>
      </div>`
    : "";

  modalBody.innerHTML = `
    <div class="space-y-2 border-b border-[var(--border-color)] pb-4 text-left pr-8">
      <div class="flex flex-wrap items-center gap-2">
        ${item.badge ? `
          <span class="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">
            ${escapeHtml(item.badge)}
          </span>` : ''}
        ${item.year ? `<span class="text-xs font-mono text-[var(--text-muted)]">${escapeHtml(item.year)}</span>` : ''}
        ${item.issuer ? `<span class="text-xs font-mono text-[var(--text-muted)]">&bull; ${escapeHtml(item.issuer)}</span>` : ''}
      </div>
      <h2 id="experience-modal-title" class="text-xl sm:text-2xl font-bold font-heading text-[var(--text-primary)] mt-1">
        ${escapeHtml(item.title)}
      </h2>
      ${item.description ? `<p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pt-1 prose-justify">${escapeHtml(item.description)}</p>` : ''}
    </div>

    ${photosHtml}
    ${certLinkHtml}
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("experience-modal-close");
  if (closeBtn) closeBtn.focus();
}

function openAchievementLightbox(achievementIndex, photoIndex) {
  if (!portfolioData || !Array.isArray(portfolioData.achievements)) return;
  const item = portfolioData.achievements[achievementIndex];
  if (!item) return;

  const imgs = Array.isArray(item.photos) && item.photos.length > 0
    ? item.photos
    : (item.coverImage ? [item.coverImage] : []);
  if (!imgs[photoIndex]) return;

  currentLightboxEvent = {
    title: item.title,
    photos: imgs.map((src, idx) => ({
      src,
      alt: `${item.title} - Photo ${idx + 1}`,
      caption: `${item.title} • Photo ${idx + 1} of ${imgs.length}`
    }))
  };
  currentLightboxPhotoIndex = photoIndex;

  updateExperienceLightboxUI();

  const lightbox = document.getElementById("experience-lightbox");
  if (lightbox) {
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    const closeBtn = document.getElementById("lightbox-close-btn");
    if (closeBtn) closeBtn.focus();
  }
}

function openProjectLightbox(projectId, photoIndex) {
  if (!portfolioData || !portfolioData.projects) return;
  const project = portfolioData.projects.find((p) => p.id === projectId);
  if (!project) return;

  const imgs = Array.isArray(project.images) && project.images.length > 0
    ? project.images
    : [project.image].filter(Boolean);
  if (!imgs[photoIndex]) return;

  currentLightboxEvent = {
    title: project.title,
    photos: imgs.map((src, idx) => ({
      src,
      alt: `${project.title} - Figure ${idx + 1}`,
      caption: (project.imageCaptions && project.imageCaptions[src])
        ? project.imageCaptions[src]
        : `${project.title} • Figure ${idx + 1} of ${imgs.length}`
    }))
  };
  currentLightboxPhotoIndex = photoIndex;

  updateExperienceLightboxUI();

  const lightbox = document.getElementById("experience-lightbox");
  if (lightbox) {
    lightbox.classList.remove("hidden");
    lightbox.classList.add("flex");
    const closeBtn = document.getElementById("lightbox-close-btn");
    if (closeBtn) closeBtn.focus();
  }
}

function closeExperienceLightbox() {
  const lightbox = document.getElementById("experience-lightbox");
  if (!lightbox) return;

  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");

  // Keep underlying modal open and focus its close button
  const projectModal = document.getElementById("project-modal");
  if (projectModal && !projectModal.classList.contains("hidden")) {
    const projClose = document.getElementById("project-modal-close");
    if (projClose) projClose.focus();
    return;
  }

  const modalClose = document.getElementById("experience-modal-close");
  if (modalClose) modalClose.focus();
}

function navigateExperienceLightbox(direction) {
  if (!currentLightboxEvent || !Array.isArray(currentLightboxEvent.photos)) return;
  const photos = currentLightboxEvent.photos;
  if (!photos.length) return;

  currentLightboxPhotoIndex = (currentLightboxPhotoIndex + direction + photos.length) % photos.length;
  updateExperienceLightboxUI();
}

function initModalListeners() {
  // ESC and Arrow Keys listener
  window.addEventListener("keydown", (e) => {
    // 1. If Lightbox is open, handle Lightbox navigation / closing first
    const experienceLightbox = document.getElementById("experience-lightbox");
    if (experienceLightbox && !experienceLightbox.classList.contains("hidden")) {
      if (e.key === "Escape") {
        closeExperienceLightbox();
        return;
      }
      if (e.key === "ArrowLeft") {
        navigateExperienceLightbox(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        navigateExperienceLightbox(1);
        return;
      }
    }

    // 2. If Project Modal is open (and lightbox is closed), handle gallery arrow keys
    const projectModalEl = document.getElementById("project-modal");
    if (projectModalEl && !projectModalEl.classList.contains("hidden")) {
      if (e.key === "ArrowLeft") {
        navigateProjectGallery(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        navigateProjectGallery(1);
        return;
      }
    }

    // 2b. If Engagement Gallery Modal is open (and lightbox is closed), handle gallery arrow keys
    const experienceModalEl = document.getElementById("experience-modal");
    if (experienceModalEl && !experienceModalEl.classList.contains("hidden") && currentEngagementPhotos.length > 1) {
      if (e.key === "ArrowLeft") {
        navigateEngagementGallery(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        navigateEngagementGallery(1);
        return;
      }
    }

    // 3. Escape closes active modal
    if (e.key === "Escape") {
      const experienceModal = document.getElementById("experience-modal");
      if (experienceModal && !experienceModal.classList.contains("hidden")) {
        closeExperienceModal();
        return;
      }
      closeProjectModal();
      closeGalleryModal();
    }
  });

  // Background backdrop clicks
  const projectModal = document.getElementById("project-modal");
  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  const galleryModal = document.getElementById("gallery-modal");
  if (galleryModal) {
    galleryModal.addEventListener("click", (e) => {
      if (e.target === galleryModal) {
        closeGalleryModal();
      }
    });
  }

  const experienceModal = document.getElementById("experience-modal");
  if (experienceModal) {
    experienceModal.addEventListener("click", (e) => {
      if (e.target === experienceModal) {
        closeExperienceModal();
      }
    });
  }

  const experienceLightbox = document.getElementById("experience-lightbox");
  if (experienceLightbox) {
    experienceLightbox.addEventListener("click", (e) => {
      if (e.target === experienceLightbox) {
        closeExperienceLightbox();
      }
    });
  }
}

/* ==============================================================================
   6. HERO-TO-ABOUT PORTRAIT SCROLL TRANSITION
   ============================================================================== */
function initPortraitScrollTransition() {
  const heroPortrait = document.getElementById("hero-portrait-frame");
  const heroSection = document.getElementById("hero");

  if (!heroPortrait || !heroSection) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  let ticking = false;
  let cachedHeroHeight = heroSection.offsetHeight || 600;
  let cachedIsDesktop = window.innerWidth >= 1024;
  let wasRestored = true;

  function updatePortraitPosition() {
    const scrollY = window.scrollY;

    if (cachedIsDesktop && scrollY > 0) {
      const progress = Math.min(Math.max(scrollY / (cachedHeroHeight * 0.75), 0), 1);
      const moveX = -progress * 70;
      const moveY = progress * 35;
      const scale = 1 - progress * 0.10;
      const opacity = Math.max(1 - progress * 0.55, 0.45);

      heroPortrait.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(${scale})`;
      heroPortrait.style.opacity = `${opacity}`;
      wasRestored = false;
    } else if (!wasRestored) {
      heroPortrait.style.transform = "none";
      heroPortrait.style.opacity = "1";
      wasRestored = true;
    }

    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updatePortraitPosition);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    cachedHeroHeight = heroSection.offsetHeight || 600;
    cachedIsDesktop = window.innerWidth >= 1024;
    updatePortraitPosition();
  });

  updatePortraitPosition();
}

/* ==============================================================================
   7. NAVBAR & SCROLLSPY
   ============================================================================== */
function initNavbarAndScrollSpy() {
  const navbar = document.getElementById("main-navbar");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const indicator = document.getElementById("nav-active-indicator");
  const progressBar = document.getElementById("scroll-progress-bar");
  const sections = document.querySelectorAll("section[id]");
  let currentActiveId = "hero";
  let cachedDocHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  let lastScrolledState = false;

  function refreshDocHeight() {
    cachedDocHeight = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function moveNavIndicator(activeLink) {
    if (!indicator) return;
    if (!activeLink || !activeLink.offsetParent) {
      indicator.style.opacity = "0";
      return;
    }
    indicator.style.opacity = "1";
    indicator.style.width = `${activeLink.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeLink.offsetLeft}px)`;
  }

  function updateScrollProgress() {
    if (!progressBar) return;
    const pct = cachedDocHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / cachedDocHeight) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(2)}%`;
  }

  // Sticky Navbar frosted glass + scroll progress bar (batched in rAF)
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(() => {
        const isScrolled = window.scrollY > 24;
        if (navbar && isScrolled !== lastScrolledState) {
          lastScrolledState = isScrolled;
          if (isScrolled) {
            navbar.classList.add("shadow-sm", "bg-[var(--navbar-bg)]", "backdrop-blur-md");
            navbar.classList.remove("bg-transparent");
          } else {
            navbar.classList.remove("shadow-sm");
          }
        }
        updateScrollProgress();
        ticking = false;
      });
    }
  }, { passive: true });

  if ("ResizeObserver" in window && document.body) {
    new ResizeObserver(refreshDocHeight).observe(document.body);
  }

  // Mobile Menu Toggle
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isExpanded = mobileMenu.classList.toggle("hidden");
      mobileToggle.setAttribute("aria-expanded", !isExpanded);
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active Section ScrollSpy using IntersectionObserver
  const observerOptions = {
    root: null,
    rootMargin: "-22% 0px -65% 0px",
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const activeId = entry.target.getAttribute("id");
        currentActiveId = activeId;
        updateActiveNavLinks(activeId);
      }
    });
  }, observerOptions);

  sections.forEach((sec) => spyObserver.observe(sec));

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = (link.getAttribute("href") || "").replace("#", "");
      if (targetId) {
        currentActiveId = targetId;
        updateActiveNavLinks(targetId);
      }
    });
  });

  window.addEventListener("resize", () => {
    refreshDocHeight();
    const activeLink = Array.from(navLinks).find(
      (link) => link.getAttribute("href") === `#${currentActiveId}`
    );
    moveNavIndicator(activeLink);
    updateScrollProgress();
  });

  function updateActiveNavLinks(id) {
    let matchedLink = null;
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) {
        link.classList.add("is-active", "text-[var(--accent-primary)]", "font-semibold");
        link.classList.remove("text-[var(--text-secondary)]");
        matchedLink = link;
      } else {
        link.classList.remove("is-active", "text-[var(--accent-primary)]", "font-semibold");
        link.classList.add("text-[var(--text-secondary)]");
      }
    });
    moveNavIndicator(matchedLink);

    mobileNavLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) {
        link.classList.add("text-[var(--accent-primary)]", "bg-[var(--accent-subtle)]");
        link.classList.remove("text-[var(--text-secondary)]");
      } else {
        link.classList.remove("text-[var(--accent-primary)]", "bg-[var(--accent-subtle)]");
        link.classList.add("text-[var(--text-secondary)]");
      }
    });
  }

  updateScrollProgress();
}

/* ==============================================================================
   6. SCROLL-REVEAL ANIMATION OBSERVER
   ============================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (!elements.length) return;

  const revealSectionByHash = (hash) => {
    if (!hash || hash.length <= 1 || !hash.startsWith("#")) return;
    try {
      const target = document.querySelector(hash);
      if (!target) return;
      if (target.classList.contains("reveal-on-scroll")) target.classList.add("is-visible");
      target.querySelectorAll(".reveal-on-scroll").forEach((el) => el.classList.add("is-visible"));
    } catch (_) {}
  };

  document.addEventListener("click", (e) => {
    const link = e.target && typeof e.target.closest === "function" ? e.target.closest('a[href^="#"]') : null;
    if (link) revealSectionByHash(link.getAttribute("href"));
  });
  if (window.location.hash) revealSectionByHash(window.location.hash);

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "360px 0px 360px 0px" }
  );

  elements.forEach((el) => revealObserver.observe(el));
}

function initSignalLines() {
  const paths = document.querySelectorAll(".signal-line-path");
  if (!paths.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    paths.forEach((p) => p.classList.add("is-drawn"));
    return;
  }

  const signalObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-drawn");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  paths.forEach((p) => signalObserver.observe(p));
}

function initInstantNavigationPrefetch() {
  if (typeof portfolioData === "undefined") return;
  const prefetchedUrls = new Set();
  const prefetchedImgs = new Set();

  const SUBPAGE_ASSETS = {
    "projects/bottlemate-v2/index.html": [
      "projects/bottlemate-v2/bottlemate.css?v=4",
      "projects/bottlemate-v2/manifest.js?v=2",
      "projects/bottlemate-v2/page.js?v=3",
      "assets/images/thumbs/1-bf2200cd97.webp"
    ],
    "projects/node-1/index.html": [
      "projects/node-1/node-1.css?v=4",
      "projects/node-1/manifest.js?v=2",
      "projects/node-1/page.js?v=3",
      "assets/images/thumbs/1-node1-v2-finished-fe52348b08.webp"
    ],
    "projects/team-yathra-auv/index.html": [
      "projects/team-yathra-auv/team-yathra-auv.css?v=4",
      "projects/team-yathra-auv/manifest.js?v=2",
      "projects/team-yathra-auv/page.js?v=4",
      "assets/images/thumbs/7-60c6f3018e.webp"
    ],
    "projects/fpga-vga-arcade/index.html": [
      "projects/fpga-vga-arcade/arcade.css?v=4",
      "projects/fpga-vga-arcade/manifest.js?v=2",
      "projects/fpga-vga-arcade/page.js?v=3",
      "assets/images/thumbs/1-aa220468b9.webp"
    ],
    "volunteering/stem-outreach/index.html": [
      "volunteering/stem-outreach/stem.css?v=4",
      "volunteering/stem-outreach/manifest.js?v=2",
      "volunteering/stem-outreach/page.js?v=3",
      "assets/images/thumbs/01-6c966659a6.webp"
    ],
    "volunteering/water-safety/index.html": [
      "volunteering/stem-outreach/stem.css?v=4",
      "volunteering/water-safety/water-safety.css",
      "volunteering/water-safety/manifest.js?v=2",
      "volunteering/stem-outreach/page.js?v=3",
      "assets/images/thumbs/01-99045cfd6c.webp"
    ],
    "skills/enclosure-design/index.html": [
      "skills/enclosure-design/enclosure.css?v=6",
      "skills/enclosure-design/manifest.js?v=4",
      "skills/enclosure-design/page.js?v=6",
      "assets/images/thumbs/5-9abc7aa223.webp"
    ]
  };

  function prefetchDocOrAsset(href) {
    if (!href || prefetchedUrls.has(href)) return;
    prefetchedUrls.add(href);
    if (/\.(webp|jpg|jpeg|png|svg)(\?|$)/i.test(href)) {
      warmImage(href);
      return;
    }
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = href;
    document.head.appendChild(link);
  }

  function warmImage(src) {
    if (!src) return;
    const url = getOptimizedImgSrc(src);
    if (!url || prefetchedImgs.has(url)) return;
    prefetchedImgs.add(url);
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  }

  function warmSubpage(rawHref) {
    if (!rawHref) return;
    const clean = rawHref.split("#")[0].split("?")[0].replace(/^\.\//, "");
    if (!/^(projects|volunteering|skills)\//i.test(clean)) return;
    const pageUrl = clean.endsWith("/") ? `${clean}index.html` : clean;
    prefetchDocOrAsset(pageUrl);
    const extras = SUBPAGE_ASSETS[pageUrl] || [];
    extras.forEach(prefetchDocOrAsset);
  }

  function handleInteractiveWarm(target) {
    if (!target || typeof target.closest !== "function") return;

    const anchor = target.closest("a[href]");
    if (anchor) {
      const href = anchor.getAttribute("href") || "";
      if (/^(projects|volunteering|skills)\//i.test(href)) {
        warmSubpage(href);
      }
    }

    const projCard = target.closest("[data-project-id]");
    if (projCard) {
      const pid = projCard.getAttribute("data-project-id");
      const proj = (portfolioData.projects || []).find((p) => p.id === pid);
      if (proj) {
        if (proj.customPageUrl) warmSubpage(proj.customPageUrl.trim());
        else (proj.images || []).slice(0, 8).forEach(warmImage);
      }
    }

    const onclickEl = target.closest("[onclick]");
    if (onclickEl) {
      const oc = onclickEl.getAttribute("onclick") || "";
      const achMatch = oc.match(/openAchievementModal\(['"]([^'"]+)['"]\)/);
      if (achMatch) {
        const item = (portfolioData.achievements || []).find((a) => a.id === achMatch[1]);
        if (item && Array.isArray(item.photos)) item.photos.forEach(warmImage);
      }
      const engMatch = oc.match(/open(?:Engagement|Experience)Modal\(['"]([^'"]+)['"]\)/);
      if (engMatch) {
        const ev = (portfolioData.beyondProjects || []).find((b) => b.id === engMatch[1]);
        if (ev && Array.isArray(ev.photos)) ev.photos.slice(0, 8).forEach((p) => warmImage(p.src));
      }
    }
  }

  document.addEventListener("pointerover", (e) => handleInteractiveWarm(e.target), { passive: true });
  document.addEventListener("focusin", (e) => handleInteractiveWarm(e.target), { passive: true });
  document.addEventListener("touchstart", (e) => handleInteractiveWarm(e.target), { passive: true });

  // Quiet idle background warm-up after main page finishes loading
  window.addEventListener("load", () => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && conn.saveData) return;

    const queue = [];
    Object.keys(SUBPAGE_ASSETS).forEach((pageUrl) => {
      queue.push(() => warmSubpage(pageUrl));
    });
    (portfolioData.projects || []).forEach((p) => {
      if (!p.customPageUrl && Array.isArray(p.images) && p.images[0]) {
        queue.push(() => warmImage(p.images[0]));
      }
    });
    (portfolioData.achievements || []).forEach((a) => {
      if (Array.isArray(a.photos)) {
        a.photos.slice(0, 2).forEach((src) => queue.push(() => warmImage(src)));
      }
    });
    (portfolioData.beyondProjects || []).forEach((ev) => {
      if (Array.isArray(ev.photos) && ev.photos[0]) {
        queue.push(() => warmImage(ev.photos[0].src));
      }
    });

    const scheduleIdle = window.requestIdleCallback
      ? (fn) => window.requestIdleCallback(fn, { timeout: 1200 })
      : (fn) => setTimeout(fn, 140);

    function pump() {
      if (!queue.length) return;
      if (document.hidden) {
        setTimeout(pump, 600);
        return;
      }
      for (let i = 0; i < 2 && queue.length; i++) {
        const job = queue.shift();
        try { job(); } catch (_) {}
      }
      if (queue.length) setTimeout(() => scheduleIdle(pump), 140);
    }

    setTimeout(() => scheduleIdle(pump), 650);
  }, { once: true });
}

/* ==============================================================================
   7. CONTACT FORM & CLIPBOARD HELPERS
   ============================================================================== */
function buildMailtoFallbackUrl(recipient, name, senderEmail, subject, message) {
  const fullSubject = subject || "Portfolio Inquiry";
  const body = `From: ${name} (${senderEmail})\n\n${message}`;
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(body)}`;
}

function initContactForm() {
  const form = document.getElementById("portfolio-contact-form");
  if (!form) return;

  const defaultButtonHtml = `<span>Transmit Message</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>`;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("form-submit-btn");
    const feedback = document.getElementById("form-feedback");

    const name = (form.querySelector('[name="name"]')?.value || "").trim();
    const senderEmail = (form.querySelector('[name="email"]')?.value || "").trim();
    const subject = (form.querySelector('[name="subject"]')?.value || "").trim();
    const message = (form.querySelector('[name="message"]')?.value || "").trim();
    const honey = form.querySelector('[name="_honey"]')?.value || "";

    // Silently short-circuit honeypot bot fills without calling external endpoint
    if (honey) {
      form.reset();
      return;
    }

    const contactCfg = (typeof portfolioData !== "undefined" && portfolioData.contact) || {};
    const recipient = contactCfg.email || "ssw6421@gmail.com";
    const endpoint = contactCfg.formAction && !contactCfg.formAction.includes("placeholder")
      ? contactCfg.formAction
      : `https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`;
    const mailtoHref = buildMailtoFallbackUrl(recipient, name, senderEmail, subject, message);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>Sending Message...</span>`;
    }
    if (feedback) {
      feedback.innerHTML = `<span class="text-[var(--text-muted)]">&bull; Sending your message...</span>`;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          _replyto: senderEmail,
          _subject: `Portfolio Inquiry: ${subject}`,
          subject,
          message,
          _template: "table"
        })
      });

      let payload = {};
      try {
        payload = await response.json();
      } catch (_) {
        payload = {};
      }

      const succeeded = response.ok && (payload.success === true || payload.success === "true");
      if (succeeded) {
        if (feedback) {
          feedback.innerHTML = `<span class="text-[var(--accent-primary)]">&bull; Message sent to ${escapeHtml(recipient)}. Thank you!</span>`;
        }
        form.reset();
        setTimeout(() => {
          if (feedback) feedback.innerHTML = "";
        }, 7000);
      } else {
        const msg = String(payload.message || "");
        const needsActivation = /activat/i.test(msg);
        if (feedback) {
          feedback.innerHTML = needsActivation
            ? `<span class="text-amber-400">&bull; First-time setup pending: check ${escapeHtml(recipient)} for the FormSubmit activation link, or <a href="${escapeHtml(mailtoHref)}" class="underline text-[var(--accent-primary)]">open in email app</a>.</span>`
            : `<span class="text-rose-400">&bull; Could not deliver online. <a href="${escapeHtml(mailtoHref)}" class="underline text-[var(--accent-primary)]">Open in email app instead</a>.</span>`;
        }
      }
    } catch (_) {
      if (feedback) {
        feedback.innerHTML = `<span class="text-rose-400">&bull; Network error sending online. <a href="${escapeHtml(mailtoHref)}" class="underline text-[var(--accent-primary)]">Open in email app instead</a>.</span>`;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultButtonHtml;
      }
    }
  });
}

function showCopiedButtonState() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;
  const originalText = btn.textContent;
  btn.textContent = "Copied!";
  btn.classList.add("text-[var(--accent-primary)]", "border-[var(--accent-primary)]");
  setTimeout(() => {
    btn.textContent = originalText;
    btn.classList.remove("text-[var(--accent-primary)]", "border-[var(--accent-primary)]");
  }, 2000);
}

function copyEmailToClipboard(email) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(showCopiedButtonState).catch(() => {
      fallbackCopyText(email);
    });
    return;
  }
  fallbackCopyText(email);
}

function fallbackCopyText(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showCopiedButtonState();
  } catch (_) {}
}

/* ==============================================================================
   8. UTILITIES & ICONS
   ============================================================================== */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getIconSvg(name, classes = "w-5 h-5") {
  const icons = {
    github: `<svg class="${classes}" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    linkedin: `<svg class="${classes}" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    mail: `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`,
    "book-open": `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>`,
    cpu: `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m16-6h2m-2 6h2M7 7h10v10H7z"/></svg>`,
    zap: `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`,
    layers: `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11l-7 4-7-4 7-4 7 4zm0 6l-7 4-7-4 7-4 7 4zM5 7l7-4 7 4-7 4-7-4z"/></svg>`,
    terminal: `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
    "map-pin": `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`,
    "external-link": `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>`
  };
  return icons[name] || `<svg class="${classes}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/></svg>`;
}

function openEngagementLightbox(eventId, idx) { openExperienceLightbox(eventId, idx); }
