/**
 * BottleMate V2.0 — Dedicated Project Showcase Renderer (page.js)
 * Reads `window.bottleMateData` from manifest.js and renders all sections cleanly.
 */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initTechMesh();

  const data = window.bottleMateData;
  if (!data) {
    console.error("bottleMateData not found. Ensure manifest.js is loaded.");
    return;
  }

  renderPage(data);
  initSubnavScrollSpy();
  initLightboxEvents();
});

/* ==============================================================================
   HELPERS
   ============================================================================== */
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidUrl(url) {
  return typeof url === "string" && /^https?:\/\/.+/i.test(url.trim());
}

function renderParagraphs(text) {
  if (!text) return "";
  return text
    .split(/\n\s*\n/)
    .map((p) => `<p class="leading-[1.75] text-[var(--text-secondary)]">${escapeHtml(p.trim())}</p>`)
    .join("");
}

function renderVideoBlock(videoObj, embedUrl, title, caption) {
  if (videoObj && videoObj.src) {
    return `
      <div class="space-y-3">
        <div class="relative w-full aspect-video rounded-xl overflow-hidden border border-[var(--border-color)] bg-black shadow-lg">
          <video controls preload="metadata" ${videoObj.poster ? `poster="${escapeHtml(videoObj.poster)}"` : ""} class="w-full h-full object-contain">
            <source src="${escapeHtml(videoObj.src)}" type="video/mp4" />
            Your browser does not support HTML5 video playback.
          </video>
        </div>
        ${(title || caption) ? `
          <div class="text-left">
            ${title ? `<p class="text-sm font-semibold font-heading text-[var(--text-primary)]">${escapeHtml(title)}</p>` : ""}
            ${caption ? `<p class="text-xs text-[var(--text-muted)] mt-0.5">${escapeHtml(caption)}</p>` : ""}
          </div>` : ""}
      </div>
    `;
  }
  if (isValidUrl(embedUrl)) {
    return `
      <div class="space-y-3">
        <div class="relative w-full aspect-video rounded-xl overflow-hidden border border-[var(--border-color)] bg-black shadow-lg">
          <iframe src="${escapeHtml(embedUrl.trim())}" title="${escapeHtml(title || 'Project Video')}"
                  class="w-full h-full" frameborder="0" allowfullscreen loading="lazy"></iframe>
        </div>
        ${(title || caption) ? `
          <div class="text-left">
            ${title ? `<p class="text-sm font-semibold font-heading text-[var(--text-primary)]">${escapeHtml(title)}</p>` : ""}
            ${caption ? `<p class="text-xs text-[var(--text-muted)] mt-0.5">${escapeHtml(caption)}</p>` : ""}
          </div>` : ""}
      </div>
    `;
  }
  return "";
}

/* ==============================================================================
   LIGHTBOX STATE & CONTROLS
   ============================================================================== */
const bmGalleries = {};
let activeGalleryKey = null;
let activeLightboxIdx = 0;
let lastFocusEl = null;

function registerGallery(key, items) {
  if (!Array.isArray(items) || items.length === 0) return;
  bmGalleries[key] = items.map((it, i) => ({
    src: it.src,
    caption: it.caption || `Image ${i + 1} of ${items.length}`
  }));
}

function openBmLightbox(key, index) {
  const list = bmGalleries[key];
  if (!list || !list[index]) return;
  lastFocusEl = document.activeElement;
  activeGalleryKey = key;
  activeLightboxIdx = index;
  updateBmLightboxUI();

  const lb = document.getElementById("bm-lightbox");
  if (lb) {
    lb.classList.remove("hidden");
    lb.classList.add("flex");
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("bm-lb-close");
    if (closeBtn) closeBtn.focus();
  }
}

function updateBmLightboxUI() {
  const list = bmGalleries[activeGalleryKey];
  if (!list || !list[activeLightboxIdx]) return;
  const item = list[activeLightboxIdx];
  const img = document.getElementById("bm-lb-img");
  const cap = document.getElementById("bm-lb-caption");
  const cnt = document.getElementById("bm-lb-counter");
  if (img) {
    img.src = item.src;
    img.alt = item.caption || "Project media";
  }
  if (cap) cap.textContent = item.caption || "";
  if (cnt) cnt.textContent = `${String(activeLightboxIdx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;

  const prevBtn = document.getElementById("bm-lb-prev");
  const nextBtn = document.getElementById("bm-lb-next");
  const showNav = list.length > 1;
  if (prevBtn) prevBtn.style.display = showNav ? "" : "none";
  if (nextBtn) nextBtn.style.display = showNav ? "" : "none";
}

function navigateBmLightbox(dir) {
  const list = bmGalleries[activeGalleryKey];
  if (!list || list.length <= 1) return;
  activeLightboxIdx = (activeLightboxIdx + dir + list.length) % list.length;
  updateBmLightboxUI();
}

function closeBmLightbox() {
  const lb = document.getElementById("bm-lightbox");
  if (!lb || lb.classList.contains("hidden")) return;
  lb.classList.add("hidden");
  lb.classList.remove("flex");
  document.body.style.overflow = "";
  if (lastFocusEl && typeof lastFocusEl.focus === "function") lastFocusEl.focus();
}

function initLightboxEvents() {
  const lb = document.getElementById("bm-lightbox");
  if (!lb) return;

  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeBmLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (lb.classList.contains("hidden")) return;
    if (e.key === "Escape") closeBmLightbox();
    else if (e.key === "ArrowLeft") navigateBmLightbox(-1);
    else if (e.key === "ArrowRight") navigateBmLightbox(1);
  });

  let sx = 0;
  lb.addEventListener("touchstart", (e) => {
    if (e.changedTouches?.[0]) sx = e.changedTouches[0].clientX;
  }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (!e.changedTouches?.[0]) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 45) navigateBmLightbox(dx < 0 ? 1 : -1);
  }, { passive: true });
}

function renderGalleryGrid(galleryKey, images, colsClass = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3", aspectClass = "aspect-[16/10]") {
  if (!Array.isArray(images) || images.length === 0) return "";
  registerGallery(galleryKey, images);

  return `
    <div class="grid ${colsClass} gap-4">
      ${images.map((img, idx) => `
        <button type="button"
                onclick="openBmLightbox('${galleryKey}', ${idx})"
                class="group relative ${aspectClass} w-full rounded-xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center hover:border-[var(--border-highlight)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 text-left">
          <img src="${escapeHtml(img.src)}" alt="" aria-hidden="true" loading="lazy"
               class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-65 brightness-75 pointer-events-none" />
          <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || `Figure ${idx + 1}`)}" loading="lazy"
               class="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300" />
          ${img.caption ? `
            <div class="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
              <span class="text-xs font-mono text-white/95 block truncate">${escapeHtml(img.caption)}</span>
            </div>` : ""}
        </button>
      `).join("")}
    </div>
  `;
}

/* ==============================================================================
   PAGE RENDERING
   ============================================================================== */
function renderPage(data) {
  const media = data.media || {};
  const heroContainer = document.getElementById("bm-hero");
  const subnavContainer = document.getElementById("bm-subnav-links");
  const sectionsContainer = document.getElementById("bm-sections");

  // 1. HERO SECTION
  const heroImg = (media.hero?.images?.[0]?.src) || data.coverImage || "";
  if (heroImg) registerGallery("hero", [{ src: heroImg, caption: data.title }]);

  const hasDemoVideo = Boolean(media.evaluation?.videos?.[0] || media['smart-base']?.videos?.[0] || isValidUrl(data.demoVideoUrl));

  heroContainer.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="mb-6">
        <a href="../../index.html#projects"
           class="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] hover:underline">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
          <span>Back to Projects</span>
        </a>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div class="${heroImg ? 'lg:col-span-6' : 'lg:col-span-9'} space-y-5">
          <div class="flex flex-wrap items-center gap-2.5">
            ${data.category ? `<span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] font-semibold">${escapeHtml(data.category)}</span>` : ""}
            ${data.badge ? `<span class="px-2.5 py-0.5 rounded-md text-xs font-mono font-bold bg-[var(--accent-subtle)] text-[var(--accent-primary)] border border-[var(--border-highlight)]">${escapeHtml(data.badge)}</span>` : ""}
          </div>

          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-[var(--text-primary)] leading-tight">
            ${escapeHtml(data.title)}
          </h1>

          ${data.tagline ? `<p class="text-lg sm:text-xl font-medium text-[var(--accent-primary)]">${escapeHtml(data.tagline)}</p>` : ""}

          ${(data.heroIntro || data.summary) ? `
            <p class="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              ${escapeHtml(data.heroIntro || data.summary)}
            </p>` : ""}

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
            ${data.projectType ? `
              <div class="p-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                <div class="font-mono uppercase tracking-wider text-[var(--text-muted)] text-[10px]">Project Type</div>
                <div class="font-semibold text-[var(--text-primary)] mt-0.5">${escapeHtml(data.projectType)}</div>
              </div>` : ""}
            ${data.developmentPeriod ? `
              <div class="p-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)]">
                <div class="font-mono uppercase tracking-wider text-[var(--text-muted)] text-[10px]">Development Period</div>
                <div class="font-mono font-semibold text-[var(--text-primary)] mt-0.5">${escapeHtml(data.developmentPeriod)}</div>
              </div>` : ""}
            ${data.teamSummary ? `
              <div class="p-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] sm:col-span-1">
                <div class="font-mono uppercase tracking-wider text-[var(--text-muted)] text-[10px]">Academic Context</div>
                <div class="font-medium text-[var(--text-secondary)] mt-0.5 line-clamp-2">${escapeHtml(data.teamSummary)}</div>
              </div>` : ""}
          </div>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            ${isValidUrl(data.productWebsiteUrl) ? `
              <a href="${escapeHtml(data.productWebsiteUrl)}" target="_blank" rel="noopener noreferrer"
                 class="px-5 py-2.5 rounded-lg bg-[var(--accent-primary)] text-slate-950 font-heading font-bold text-xs sm:text-sm hover:bg-[var(--accent-hover)] transition-all inline-flex items-center gap-2">
                <span>Visit Product Website</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </a>` : ""}
            <a href="#demonstration"
               class="px-5 py-2.5 rounded-lg border border-[var(--border-highlight)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:text-[var(--accent-primary)] font-mono font-semibold text-xs sm:text-sm transition-all inline-flex items-center gap-2">
              <svg class="w-4 h-4 text-[var(--accent-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              <span>${hasDemoVideo ? 'Watch Demonstration' : 'View Evaluation'}</span>
            </a>
            ${isValidUrl(data.githubUrl) ? `
              <a href="${escapeHtml(data.githubUrl)}" target="_blank" rel="noopener noreferrer"
                 class="px-4 py-2.5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] font-mono text-xs sm:text-sm transition-all inline-flex items-center gap-2">
                <span>View GitHub Repository</span>
              </a>` : ""}
          </div>
        </div>

        ${heroImg ? `
          <div class="lg:col-span-6">
            <button type="button" onclick="openBmLightbox('hero', 0)"
                    class="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center shadow-xl hover:border-[var(--border-highlight)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
              <img src="${escapeHtml(heroImg)}" alt="" aria-hidden="true"
                   class="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-65 brightness-75 pointer-events-none" />
              <img src="${escapeHtml(heroImg)}" alt="${escapeHtml(data.title)}"
                   class="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500" />
            </button>
          </div>` : ""}
      </div>
    </div>
  `;

  // 2. BUILD SECTIONS
  const navItems = [];
  const sectionHtml = [];

  // 04. OVERVIEW
  if (data.overview || (data.highlights && data.highlights.length)) {
    navItems.push({ id: "overview", label: "Overview" });
    sectionHtml.push(`
      <section id="overview" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">01 // Project Overview</span>
            <h2 class="section-title text-[var(--text-primary)]">From Timer Guesswork to Real Intake</h2>
          </div>
          ${data.overview ? `<div class="max-w-3xl space-y-4 text-sm sm:text-base">${renderParagraphs(data.overview)}</div>` : ""}
          ${data.highlights?.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
              ${data.highlights.map((h) => `
                <div class="card-static px-4 py-3.5 flex items-center gap-3">
                  <span class="w-2 h-2 rounded-full bg-[var(--accent-line)] shrink-0"></span>
                  <span class="text-sm font-medium text-[var(--text-primary)]">${escapeHtml(h)}</span>
                </div>
              `).join("")}
            </div>` : ""}
        </div>
      </section>
    `);
  }

  // 05. PRODUCT DEMONSTRATION & EVALUATION
  const demoVideo = media.evaluation?.videos?.[0] || media['smart-base']?.videos?.[0] || null;
  const evalImages = media.evaluation?.images || [];
  if (demoVideo || isValidUrl(data.demoVideoUrl) || evalImages.length > 0) {
    sectionHtml.push(`
      <section id="demonstration" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div class="section-title-wrap mb-0">
              <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">02 // Demonstration &amp; Evaluation</span>
              <h2 class="section-title text-[var(--text-primary)]">Product Demonstration</h2>
            </div>
            ${data.evaluationDate ? `<span class="text-xs font-mono px-3 py-1 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[var(--text-secondary)]">Evaluation Date: ${escapeHtml(data.evaluationDate)}</span>` : ""}
          </div>
          ${renderVideoBlock(demoVideo, data.demoVideoUrl, data.demoTitle, data.demoCaption)}
          ${evalImages.length > 0 ? `
            <div class="space-y-3">
              <h3 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">Evaluation Day &amp; Demonstration Gallery</h3>
              ${renderGalleryGrid("evaluation", evalImages)}
            </div>` : ""}
        </div>
      </section>
    `);
  }

  // 06. MY CONTRIBUTIONS
  if (data.myContributionsIntro || (data.myContributionsList && data.myContributionsList.length)) {
    navItems.push({ id: "contributions", label: "My Contributions" });
    sectionHtml.push(`
      <section id="contributions" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">03 // Individual Ownership</span>
            <h2 class="section-title text-[var(--text-primary)]">My Engineering Contributions</h2>
          </div>
          ${data.myContributionsIntro ? `<div class="max-w-3xl text-sm sm:text-base">${renderParagraphs(data.myContributionsIntro)}</div>` : ""}
          ${data.myContributionsList?.length ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
              ${data.myContributionsList.map((c) => `
                <div class="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)]">
                  <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/></svg>
                  <span class="text-sm text-[var(--text-primary)] leading-snug">${escapeHtml(c)}</span>
                </div>
              `).join("")}
            </div>` : ""}
        </div>
      </section>
    `);
  }

  // 07. THE SMART BASE & OLED INTERFACE
  const smartBaseImgs = media['smart-base']?.images || [];
  const oledImgs = media['oled-interface']?.images || [];
  const firmwareVid = media.firmware?.videos?.[0] || null;
  if (data.smartBaseDescription || smartBaseImgs.length || oledImgs.length) {
    navItems.push({ id: "smart-base", label: "Smart Base" });
    if (smartBaseImgs.length) registerGallery("smart-base", smartBaseImgs);
    if (oledImgs.length) registerGallery("oled-interface", oledImgs);

    sectionHtml.push(`
      <section id="smart-base" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">04 // Standalone Device</span>
            <h2 class="section-title text-[var(--text-primary)]">The Smart Base</h2>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            ${smartBaseImgs[0] ? `
              <div class="lg:col-span-6">
                <button type="button" onclick="openBmLightbox('smart-base', 0)"
                        class="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center hover:border-[var(--border-highlight)] transition-all">
                  <img src="${escapeHtml(smartBaseImgs[0].src)}" alt="" aria-hidden="true" loading="lazy" class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-65 brightness-75 pointer-events-none" />
                  <img src="${escapeHtml(smartBaseImgs[0].src)}" alt="BottleMate Smart Base" loading="lazy" class="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300" />
                </button>
              </div>` : ""}
            <div class="${smartBaseImgs[0] ? 'lg:col-span-6' : 'lg:col-span-12'} space-y-5">
              ${data.smartBaseDescription ? `<div class="text-sm sm:text-base">${renderParagraphs(data.smartBaseDescription)}</div>` : ""}
              ${data.smartBaseFeatures?.length ? `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  ${data.smartBaseFeatures.map((f) => `
                    <div class="flex items-center gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent-line)] shrink-0"></span>
                      <span>${escapeHtml(f)}</span>
                    </div>
                  `).join("")}
                </div>` : ""}
            </div>
          </div>

          ${smartBaseImgs.length > 1 ? renderGalleryGrid("smart-base-more", smartBaseImgs.slice(1)) : ""}

          ${oledImgs.length > 0 ? `
            <div class="space-y-4 pt-4">
              <h3 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">128&times;64 OLED Interface Screens</h3>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                ${oledImgs.map((img, idx) => `
                  <button type="button" onclick="openBmLightbox('oled-interface', ${idx})"
                          class="group card-static p-2.5 flex flex-col gap-2 hover:border-[var(--border-highlight)] transition-all text-left">
                    <div class="w-full aspect-[2/1] rounded-lg overflow-hidden bg-black flex items-center justify-center">
                      <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.caption || 'OLED screen')}" loading="lazy"
                           class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                    </div>
                    ${img.caption ? `<span class="text-[11px] font-mono text-[var(--text-secondary)] truncate w-full">${escapeHtml(img.caption)}</span>` : ""}
                  </button>
                `).join("")}
              </div>
            </div>` : ""}

          ${firmwareVid ? renderVideoBlock(firmwareVid, "", "Smart Base Firmware & UI Demonstration", "") : ""}
        </div>
      </section>
    `);
  }

  // 08. HARDWARE ENGINEERING (Alternating subsections + gallery)
  const hwImgs = media.hardware?.images || [];
  if (data.hardwareIntro || data.hardwareSubsections?.length || hwImgs.length) {
    navItems.push({ id: "hardware", label: "Hardware" });
    if (hwImgs.length) registerGallery("hardware", hwImgs);

    const subs = data.hardwareSubsections || [];
    const subRows = subs.map((sub, idx) => {
      const img = hwImgs[idx] || null;
      const isEven = idx % 2 === 0;
      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-6 ${isEven ? '' : 'lg:order-2'} space-y-2.5">
            <span class="text-xs font-mono text-[var(--accent-primary)]">0${idx + 1}</span>
            <h3 class="text-xl font-bold font-heading text-[var(--text-primary)]">${escapeHtml(sub.title)}</h3>
            <p class="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">${escapeHtml(sub.description)}</p>
          </div>
          ${img ? `
            <div class="lg:col-span-6 ${isEven ? '' : 'lg:order-1'}">
              <button type="button" onclick="openBmLightbox('hardware', ${idx})"
                      class="group relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center hover:border-[var(--border-highlight)] transition-all">
                <img src="${escapeHtml(img.src)}" alt="" aria-hidden="true" loading="lazy" class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-65 brightness-75 pointer-events-none" />
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(sub.title)}" loading="lazy" class="relative z-10 w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300" />
              </button>
            </div>` : ""}
        </div>
      `;
    }).join("");

    const extraHw = hwImgs.length > subs.length ? renderGalleryGrid("hardware-extra", hwImgs.slice(subs.length)) : "";

    sectionHtml.push(`
      <section id="hardware" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">05 // Electronics &amp; PCB Fabrication</span>
            <h2 class="section-title text-[var(--text-primary)]">Hardware Engineering</h2>
          </div>
          ${data.hardwareIntro ? `<div class="max-w-3xl text-sm sm:text-base">${renderParagraphs(data.hardwareIntro)}</div>` : ""}
          ${subRows ? `<div class="space-y-12 pt-2">${subRows}</div>` : ""}
          ${extraHw ? `<div class="space-y-3 pt-4"><h3 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">Hardware &amp; Fabrication Gallery</h3>${extraHw}</div>` : ""}
        </div>
      </section>
    `);
  }

  // 09. MECHANICAL DESIGN & MANUFACTURING
  const mechImgs = media.mechanical?.images || [];
  const mechVid = media.mechanical?.videos?.[0] || null;
  if (data.mechanicalDescription || mechImgs.length || mechVid) {
    navItems.push({ id: "mechanical", label: "Mechanical Design" });
    if (mechImgs.length) registerGallery("mechanical", mechImgs);

    sectionHtml.push(`
      <section id="mechanical" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">06 // Fusion 360 &amp; Enclosure</span>
            <h2 class="section-title text-[var(--text-primary)]">Mechanical Design &amp; Manufacturing</h2>
          </div>
          ${data.mechanicalDescription ? `<div class="max-w-3xl space-y-4 text-sm sm:text-base">${renderParagraphs(data.mechanicalDescription)}</div>` : ""}
          ${mechImgs[0] ? `
            <button type="button" onclick="openBmLightbox('mechanical', 0)"
                    class="group relative w-full aspect-[16/9] max-h-[520px] rounded-2xl overflow-hidden border border-[var(--border-color)] bg-slate-950 flex items-center justify-center hover:border-[var(--border-highlight)] transition-all">
              <img src="${escapeHtml(mechImgs[0].src)}" alt="" aria-hidden="true" loading="lazy" class="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-65 brightness-75 pointer-events-none" />
              <img src="${escapeHtml(mechImgs[0].src)}" alt="BottleMate V2.0 Fusion 360 CAD" loading="lazy" class="relative z-10 w-full h-full object-contain group-hover:scale-[1.01] transition-transform duration-300" />
            </button>` : ""}
          ${mechImgs.length > 1 ? renderGalleryGrid("mechanical-more", mechImgs.slice(1)) : ""}
          ${mechVid ? renderVideoBlock(mechVid, "", "3D CAD &amp; Assembly Overview", "") : ""}
        </div>
      </section>
    `);
  }

  // 10. FIRMWARE & CONNECTIVITY
  const fwImgs = media.firmware?.images || [];
  if (data.firmwareOverview || data.firmwareHighlights?.length || fwImgs.length) {
    navItems.push({ id: "firmware", label: "Firmware" });
    sectionHtml.push(`
      <section id="firmware" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">07 // Embedded Intelligence</span>
            <h2 class="section-title text-[var(--text-primary)]">Firmware &amp; Connectivity</h2>
          </div>
          ${data.firmwareOverview ? `<div class="max-w-3xl space-y-4 text-sm sm:text-base">${renderParagraphs(data.firmwareOverview)}</div>` : ""}
          ${data.firmwareHighlights?.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              ${data.firmwareHighlights.map((h) => `
                <div class="card-static px-4 py-3 text-xs sm:text-sm text-[var(--text-primary)] flex items-center gap-2.5">
                  <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent-line)] shrink-0"></span>
                  <span>${escapeHtml(h)}</span>
                </div>
              `).join("")}
            </div>` : ""}
          ${fwImgs.length ? renderGalleryGrid("firmware", fwImgs) : ""}
          ${isValidUrl(data.firmwareDocsUrl) ? `
            <div>
              <a href="${escapeHtml(data.firmwareDocsUrl)}" target="_blank" rel="noopener noreferrer"
                 class="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-card)] text-xs font-mono hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-all">
                <span>View Firmware Documentation</span>
              </a>
            </div>` : ""}
        </div>
      </section>
    `);
  }

  // 11. ANDROID COMPANION APPLICATION
  const appLightImgs = media['app-light']?.images || [];
  const appDarkImgs = media['app-dark']?.images || [];
  const appVid = media['app-light']?.videos?.[0] || media['app-dark']?.videos?.[0] || null;
  if (data.appIntro || data.appFeatures?.length || appLightImgs.length || appDarkImgs.length) {
    navItems.push({ id: "mobile-app", label: "Mobile App" });
    if (appLightImgs.length) registerGallery("app-light", appLightImgs);
    if (appDarkImgs.length) registerGallery("app-dark", appDarkImgs);

    const renderPortraitStrip = (key, imgs, label) => {
      if (!imgs.length) return "";
      return `
        <div class="space-y-3">
          <h3 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">${label} (${imgs.length})</h3>
          <div class="flex md:grid md:grid-cols-4 lg:grid-cols-6 gap-4 overflow-x-auto pb-2 snap-x">
            ${imgs.map((img, idx) => `
              <button type="button" onclick="openBmLightbox('${key}', ${idx})"
                      class="shrink-0 w-44 sm:w-48 md:w-auto snap-start group rounded-xl overflow-hidden border border-[var(--border-color)] bg-slate-950 hover:border-[var(--border-highlight)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400">
                <img src="${escapeHtml(img.src)}" alt="${escapeHtml(label)} screenshot ${idx + 1}" loading="lazy"
                     class="w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-300" />
              </button>
            `).join("")}
          </div>
        </div>
      `;
    };

    sectionHtml.push(`
      <section id="mobile-app" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">08 // Companion Software</span>
            <h2 class="section-title text-[var(--text-primary)]">Android Companion Application</h2>
          </div>
          ${data.appIntro ? `<div class="max-w-3xl text-sm sm:text-base">${renderParagraphs(data.appIntro)}</div>` : ""}
          ${data.appFeatures?.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${data.appFeatures.map((f) => `
                <div class="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <svg class="w-4 h-4 text-[var(--accent-primary)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
                  <span>${escapeHtml(f)}</span>
                </div>
              `).join("")}
            </div>` : ""}
          ${data.appTechnologies?.length ? `
            <div class="flex flex-wrap gap-2">
              ${data.appTechnologies.map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
            </div>` : ""}
          ${renderPortraitStrip("app-dark", appDarkImgs, "Dark Theme Screenshots")}
          ${renderPortraitStrip("app-light", appLightImgs, "Light Theme Screenshots")}
          ${(appVid || isValidUrl(data.appWalkthroughVideoUrl)) ? renderVideoBlock(appVid, data.appWalkthroughVideoUrl, "Android Application Walkthrough", "") : ""}
        </div>
      </section>
    `);
  }

  // 12. PRODUCT EXPERIENCE & WEBSITE
  const pkgImgs = media.packaging?.images || [];
  const webImgs = media.website?.images || [];
  const docs = media.documents?.documents || [];
  if (data.productExperienceIntro || pkgImgs.length || webImgs.length || docs.length || isValidUrl(data.productWebsiteUrl)) {
    navItems.push({ id: "product-experience", label: "Product Experience" });
    sectionHtml.push(`
      <section id="product-experience" class="py-16 sm:py-20 border-b border-[var(--border-color)]">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div class="section-title-wrap mb-4">
            <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">09 // Packaging, Guides &amp; Web Portal</span>
            <h2 class="section-title text-[var(--text-primary)]">Product Experience</h2>
          </div>

          ${data.productExperienceIntro ? `<div class="max-w-3xl text-sm sm:text-base">${renderParagraphs(data.productExperienceIntro)}</div>` : ""}

          ${data.productExperienceItems?.length ? `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${data.productExperienceItems.map((it) => `
                <div class="card-static px-4 py-3 flex items-center gap-3 text-sm text-[var(--text-primary)]">
                  <span class="w-2 h-2 rounded-full bg-[var(--accent-line)] shrink-0"></span>
                  <span>${escapeHtml(it)}</span>
                </div>
              `).join("")}
            </div>` : ""}

          ${pkgImgs.length ? renderGalleryGrid("packaging", pkgImgs) : ""}

          ${docs.length ? `
            <div class="space-y-3">
              <h3 class="text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)]">Product Manuals &amp; Documentation</h3>
              <div class="flex flex-wrap gap-3">
                ${docs.map((d) => `
                  <a href="${escapeHtml(d.src)}" target="_blank" rel="noopener noreferrer"
                     class="px-4 py-2.5 rounded-lg border border-[var(--border-highlight)] bg-[var(--bg-card)] text-xs font-mono font-semibold text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-slate-950 transition-all inline-flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
                    <span>${escapeHtml(d.title)} (PDF)</span>
                  </a>
                `).join("")}
              </div>
            </div>` : ""}

          ${(isValidUrl(data.productWebsiteUrl) || webImgs.length) ? `
            <div class="pt-6 border-t border-[var(--border-color)] space-y-5">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 class="text-lg font-bold font-heading text-[var(--text-primary)]">Dedicated BottleMate Product Website</h3>
                  ${data.websiteDescription ? `<p class="text-sm text-[var(--text-secondary)] mt-1">${escapeHtml(data.websiteDescription)}</p>` : ""}
                </div>
                ${isValidUrl(data.productWebsiteUrl) ? `
                  <a href="${escapeHtml(data.productWebsiteUrl)}" target="_blank" rel="noopener noreferrer"
                     class="shrink-0 px-5 py-2.5 rounded-lg bg-[var(--accent-primary)] text-slate-950 font-heading font-bold text-xs sm:text-sm hover:bg-[var(--accent-hover)] transition-all inline-flex items-center gap-2">
                    <span>Open bottlemate.github.io</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                  </a>` : ""}
              </div>
              ${webImgs.length ? renderGalleryGrid("website", webImgs, "grid-cols-1 md:grid-cols-2") : ""}
            </div>` : ""}
        </div>
      </section>
    `);
  }

  // 13 & 14. TEAM & PROJECT TECHNOLOGIES
  const teamImgs = media.team?.images || [];
  if (data.teamCourseNote || data.teamMembers?.length || teamImgs.length || data.technologies?.length) {
    navItems.push({ id: "team", label: "Team" });
    sectionHtml.push(`
      <section id="team" class="py-16 sm:py-20">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div class="space-y-6">
            <div class="section-title-wrap mb-4">
              <span class="text-xs font-mono uppercase tracking-widest text-[var(--accent-primary)] mb-1">10 // Collaboration</span>
              <h2 class="section-title text-[var(--text-primary)]">Project Team</h2>
            </div>
            ${data.teamCourseNote ? `<p class="text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl leading-relaxed">${escapeHtml(data.teamCourseNote)}</p>` : ""}
            ${teamImgs.length ? renderGalleryGrid("team", teamImgs, "grid-cols-1 md:grid-cols-2") : ""}
            ${data.teamMembers?.length ? `
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${data.teamMembers.map((m) => `
                  <div class="card-static p-4 space-y-1">
                    <div class="font-heading font-bold text-base text-[var(--text-primary)]">${escapeHtml(m.title)}</div>
                    ${m.description ? `<p class="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">${escapeHtml(m.description)}</p>` : ""}
                  </div>
                `).join("")}
              </div>` : ""}
          </div>

          ${data.technologies?.length ? `
            <div class="pt-8 border-t border-[var(--border-color)] space-y-4">
              <h3 class="text-xs font-mono uppercase tracking-widest text-[var(--text-muted)] font-semibold">Project Technologies</h3>
              <div class="flex flex-wrap gap-2">
                ${data.technologies.map((t) => `
                  <span class="px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-color)]">
                    ${escapeHtml(t)}
                  </span>
                `).join("")}
              </div>
            </div>` : ""}
        </div>
      </section>
    `);
  }

  subnavContainer.innerHTML = navItems
    .map((n) => `<a href="#${n.id}" data-subnav="${n.id}" class="px-3 py-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">${n.label}</a>`)
    .join("");

  sectionsContainer.innerHTML = sectionHtml.join("");
}

/* ==============================================================================
   SHARED THEME, MOBILE NAV, SUBNAV SCROLLSPY & MESH
   ============================================================================== */
function initThemeToggle() {
  const buttons = document.querySelectorAll(".theme-toggle");
  const sunSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>`;
  const moonSvg = `<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>`;

  const syncIcons = () => {
    const isDark = document.documentElement.classList.contains("dark");
    buttons.forEach((btn) => {
      const icon = btn.querySelector(".theme-icon");
      if (icon) icon.innerHTML = isDark ? sunSvg : moonSvg;
    });
  };
  syncIcons();

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isDark = document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", !isDark);
      localStorage.setItem("theme", isDark ? "light" : "dark");
      syncIcons();
    });
  });
}

function initMobileNav() {
  const toggle = document.getElementById("mobile-menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = !menu.classList.contains("hidden");
    menu.classList.toggle("hidden", open);
    toggle.setAttribute("aria-expanded", String(!open));
  });
}

function initSubnavScrollSpy() {
  const links = document.querySelectorAll("[data-subnav]");
  const sections = Array.from(links).map((l) => document.getElementById(l.getAttribute("data-subnav"))).filter(Boolean);
  if (!sections.length) return;

  const update = () => {
    const pos = window.scrollY + 150;
    let current = sections[0].id;
    for (const s of sections) {
      if (s.offsetTop <= pos) current = s.id;
    }
    links.forEach((l) => {
      const active = l.getAttribute("data-subnav") === current;
      l.classList.toggle("bg-[var(--accent-subtle)]", active);
      l.classList.toggle("text-[var(--accent-primary)]", active);
      l.classList.toggle("font-semibold", active);
      l.classList.toggle("text-[var(--text-secondary)]", !active);
    });
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initTechMesh() {
  const canvas = document.getElementById("tech-mesh-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, particles = [], raf;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.max(Math.floor((w * h) / 20000), 25), 60);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.6 + 0.9
    }));
  }

  function draw() {
    if (document.hidden) return;
    ctx.clearRect(0, 0, w, h);
    const isDark = document.documentElement.classList.contains("dark");
    const base = isDark ? "rgba(98, 216, 201," : "rgba(0, 107, 99,";
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `${base} ${isDark ? 0.45 : 0.35})`;
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `${base} ${(1 - dist / 140) * (isDark ? 0.16 : 0.11)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else raf = requestAnimationFrame(draw);
  });
  resize();
  raf = requestAnimationFrame(draw);
}
