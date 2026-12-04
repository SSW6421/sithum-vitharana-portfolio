# Sithum Vitharana — Engineering Portfolio

Personal engineering portfolio for **Sithum Vitharana** (Electrical & Electronic Engineering Undergraduate, University of Peradeniya), showcasing embedded systems, PCB & electronics design, robotics, FPGA hardware, technical leadership, and community outreach.

- **Live Portfolio:** https://ssw6421.github.io/sithum-vitharana-portfolio/
- **Root Domain Redirect:** https://ssw6421.github.io/ (hosted via `SSW6421/SSW6421.github.io`)
- **Repository:** https://github.com/SSW6421/sithum-vitharana-portfolio

---

## Repository Layout

Static HTML, Tailwind Play CDN, custom CSS design tokens, and vanilla JavaScript—no bundler or build step is required for deployment.

```text
Sithum_Portfolio/
├── index.html                  # Main single-page portfolio & modals
├── .nojekyll                   # Disables Jekyll so assets with spaces/symbols serve cleanly
├── css/
│   ├── custom.css              # Design tokens, dark/light themes, layout utilities
│   └── sections-refined.css    # Atmospheric canvas masks, timeline, project grid & halos
├── js/
│   ├── data.js                 # Portfolio content store (bio, projects, awards, experience, etc.)
│   └── main.js                 # Rendering, project filters, modals, lightboxes, contact & canvas
├── projects/                   # Dedicated interactive project showcase pages
│   ├── node-1/                 # NODE 1 – Smart & Intelligent Power Socket
│   ├── bottlemate-v2/          # BottleMate V2.0 – Smart Hydration Base & Android App
│   └── fpga-vga-arcade/        # FPGA VGA Arcade – Basys 3
├── volunteering/               # Dedicated storytelling pages
│   ├── stem-outreach/          # STEM Education & Volunteering
│   └── water-safety/           # Lifesaving & Water Safety
├── assets/
│   ├── cv/                     # Public CV download (Sithum_Vitharana_CV.pdf)
│   └── images/                 # Portraits, logos, projects, achievements, engagements & volunteering
└── sync_*.js                   # Optional Node.js scripts for regenerating sections from local folders
```

### Typography & Styling
- Headings & body: `Plus Jakarta Sans` (with `Inter` fallback)
- Technical labels & badges: `JetBrains Mono`
- Themes: Charcoal & muted teal dark mode default with persistent light/dark theme toggle

---

## Local Preview

Serve the repository root locally so relative paths and module scripts resolve identically to GitHub Pages:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://localhost:8000/index.html` in your browser.

---

## Maintenance & Content Sync

- Main portfolio content lives in `js/data.js`, while dedicated project/volunteering showcases use their local `manifest.js` files.
- Helper scripts (`sync_all.js`, `sync_projects.js`, `sync_achievements.js`, `sync_events.js`, and subpage `sync_*.js`) regenerate entries from folder `details.txt` / `content.txt` files. Note that `js/data.js` also carries hand-tuned card presentation fields (`cardTitle`, `cardCategory`, `filterCategories`, `cardBadge`, `cardSummary`, `cardHighlights`, `imagePosition`) and `EXPERIENCE_ORG_LOGOS` mappings live in `js/main.js`.
- Contact form submissions post via FormSubmit (`contact.formAction` in `js/data.js`) with a `mailto:` compose fallback.

---

## Deployment (GitHub Pages)

GitHub Pages is configured on `SSW6421/sithum-vitharana-portfolio` to publish directly from the **`master`** branch root (`/`) at:

`https://ssw6421.github.io/sithum-vitharana-portfolio/`

```bash
git add <reviewed-files>
git commit -m "Prepare repository for public use"
git push origin master
```
