# Sithum Vitharana – Personal Engineering Portfolio

A modern, clean, formal personal portfolio website designed specifically for an **Electrical & Electronic Engineering undergraduate**. Built with a focus on performance, accessibility, minimal static architecture (GitHub Pages ready), and clean data-driven content management.

---

## 🚀 Key Features

- **No Build Step Required**: Pure HTML5, Tailwind CSS (via Play CDN), and vanilla JavaScript. Runs directly in any browser or on GitHub Pages.
- **Data-Driven Architecture**: 100% of the site's content (bio, stats, projects, education, awards, experience, volunteering, skills, contact) lives cleanly in `/js/data.js`.
- **Engineering CV Aesthetic**:
  - Dark mode by default (charcoal `#181b1c` & slate palette with high contrast).
  - Clean light mode version with 1-click persistent toggle.
  - Single muted teal accent color (`#2dd4bf`).
  - Geometric sans headings (`Space Grotesk`), clean body text (`Inter`), and monospaced badges (`JetBrains Mono`).
  - Formal CV-style uppercase section titles with teal underline rules.
- **Components Built-in**:
  - Reusable card grid with interactive **Project Detail Modals** (problem statement, circuit architecture, validation specs, GitHub/demo links).
  - Vertical **Academic & Competition Timeline** with alternating responsive nodes.
  - **Experience & Leadership** cards with role category tags and skill chips.
  - **Volunteering & Social Outreach** cards with integrated thumbnail photo gallery lightboxes.
  - **Categorized Skills** chips with SVG icons and hover states.
  - **Contact & Communication** panel with one-click email copy button and interactive message transmission form.
  - **Active ScrollSpy Navigation** & mobile hamburger drawer.
- **Accessibility & Performance**:
  - Full keyboard navigation and modal `Escape` dismiss.
  - `prefers-reduced-motion` compliance.
  - SEO and Open Graph meta tags.
  - Print stylesheet for clean CV printing.

---

## 📁 Project Directory Structure

```text
Sithum_Portfolio/
├── index.html                 # Semantic HTML skeleton and modal shells
├── README.md                  # Setup, customization & deployment guide
├── css/
│   └── custom.css             # Theme CSS variables, animations & design system
├── js/
│   ├── data.js                # CENTRAL DATA STORE: Edit your content here!
│   └── main.js                # Dynamic rendering, theme engine, modals & scrollspy
└── assets/
    ├── cv/                    # Place your PDF resume/CV here
    │   └── Sithum_Vitharana_CV.pdf
    ├── images/                # Profile photo, project diagrams & gallery images
    │   ├── favicon.svg
    │   ├── profile-placeholder.svg
    │   ├── project-inverter.svg
    │   ├── project-robotics.svg
    │   ├── project-iot.svg
    │   ├── vol-1.svg
    │   ├── vol-2.svg
    │   └── vol-3.svg
    └── icons/                 # Custom SVG icons if needed
```

---

## ✍️ How to Edit Your Content (Section by Section)

You only need to edit **`js/data.js`**. The website automatically renders your changes without touching HTML or CSS!

### 1. Personal & Hero Info (`portfolioData.personal`)
```javascript
personal: {
  name: "Your Full Name",
  role: "Electrical & Electronic Engineering Undergraduate",
  institution: "Faculty of Engineering, University of Moratuwa",
  location: "Colombo, Sri Lanka",
  tagline: "Your engineering mission statement...",
  status: {
    isAvailable: true,
    text: "Open for Research Internships & Engineering Collaborations"
  },
  avatar: "assets/images/your-photo.jpg",
  cvPath: "assets/cv/Your_CV_Name.pdf",
  socialLinks: [...]
}
```

### 2. Education & About (`portfolioData.about`)
- Add or modify paragraphs in `about.paragraphs`.
- Update your degree, GPA, and coursework highlights in `about.education`.
- Add technical interests in `about.researchInterests`.

### 3. Projects & Technical Specifications (`portfolioData.projects`)
Each project object supports full technical breakdowns that appear inside the modal:
```javascript
{
  id: "project-unique-id",
  title: "Project Title",
  category: "Power Electronics / Embedded / Robotics",
  summary: "Short 2-sentence summary for the card view.",
  image: "assets/images/project-image.png",
  tags: ["STM32", "Altium", "C++", "FreeRTOS"],
  githubUrl: "https://github.com/your-username/repo",
  demoUrl: "https://...",
  fullDetails: {
    problemStatement: "The real-world engineering challenge...",
    architecture: "Circuit topology, MCU clocking, sensor interface...",
    keyFeatures: [
      "Specification 1 (e.g. 94% efficiency)",
      "Specification 2 (e.g. 20kHz SPWM switching)"
    ],
    outcomes: "Validation results from laboratory testing..."
  }
}
```

### 4. Achievements Timeline (`portfolioData.achievements`)
Add awards, hackathons, and honors with year, title, issuer, description, and badge tag.

### 5. Experience & Leadership (`portfolioData.experience`)
Add internships, research assistantships, or IEEE student branch leadership roles with bullet points and skill tags.

### 6. Volunteering & Social Initiatives (`portfolioData.volunteering`)
Add community outreach, STEM workshops, or student union activities with impact metrics and optional photo galleries.

### 7. Skills (`portfolioData.skills`)
Add or organize technical competencies into categories (Embedded, Power, Circuit EDA, Software, etc.).

---

## 🌐 Deploying to GitHub Pages (2 Minutes)

1. Create a new GitHub repository named `sithum-portfolio` (or `<your-username>.github.io`).
2. Push all files from this directory to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. Go to your repository on GitHub:
   - Click **Settings** > **Pages** (left sidebar).
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Select branch: **`main`** / folder: **`/ (root)`** and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` in ~30 seconds!

---

## 🖥️ Local Preview

Simply open `index.html` in any web browser, or run a local server:
- Using Python: `python -m http.server 8000`
- Using Node / npx: `npx serve .`
- Using VS Code: Right-click `index.html` > **Open with Live Server**.
