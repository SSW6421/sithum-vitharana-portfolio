/**
 * sync_projects.js
 * Scans `assets/images/projects/` for folders (e.g. "1_EMG Prosthetic Hand", "2_AUV SAUVC 2025")
 * Reads details.txt and discovers all numbered images (1.jpeg, 2.jpeg, 3.jpeg, etc.)
 * Compiles projects data and updates `js/data.js`.
 */

const fs = require('fs');
const path = require('path');

const projectsDir = path.join(__dirname, 'assets', 'images', 'projects');
const dataJsPath = path.join(__dirname, 'js', 'data.js');

if (!fs.existsSync(projectsDir)) {
  console.error("Projects directory not found:", projectsDir);
  process.exit(1);
}

const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.JPG', '.JPEG', '.PNG', '.WEBP']);

const SINGLE_LINE_KEYS = {
  title: 'title',
  category: 'category',
  badge: 'badge',
  projecttype: 'projectType',
  status: 'status',
  duration: 'duration',
  featured: 'featured',
  pageurl: 'customPageUrl',
  custompageurl: 'customPageUrl',
  coverimage: 'coverImage',
  projecturl: 'projectUrl',
  githuburl: 'githubUrl',
  github: 'githubUrl',
  demourl: 'demoUrl',
  demo: 'demoUrl',
  documentationurl: 'documentationUrl',
  docsurl: 'documentationUrl',
  linkedinurl: 'linkedinUrl',
  linkedin: 'linkedinUrl'
};

const SECTION_HEADERS = [
  { regex: /^Summary:\s*$/i, key: 'summary', type: 'text' },
  { regex: /^Overview:\s*$/i, key: 'overview', type: 'text' },
  { regex: /^Technical\s*Approach:\s*$/i, key: 'technicalApproach', type: 'text' },
  { regex: /^Key\s*Focus\s*Areas:\s*$/i, key: 'keyFocusAreas', type: 'list' },
  { regex: /^(Key\s*Features|Features|Specifications):\s*$/i, key: 'keyFeatures', type: 'list' },
  { regex: /^My\s*Contributions?:\s*$/i, key: 'myContributions', type: 'text' },
  { regex: /^Design\s*(?:&|and)\s*Development:\s*$/i, key: 'designAndDevelopment', type: 'text' },
  { regex: /^Design\s*(?:&|and)\s*Manufacturing:\s*$/i, key: 'designAndManufacturing', type: 'text' },
  { regex: /^Challenges?\s*(?:&|and)\s*Solutions?:\s*$/i, key: 'challengesAndSolutions', type: 'text' },
  { regex: /^(Results?\s*(?:&|and)\s*Outcomes?|Outcomes?|Results?|Validation):\s*$/i, key: 'resultsAndOutcomes', type: 'text' },
  { regex: /^Achievements?:\s*$/i, key: 'achievements', type: 'text' },
  { regex: /^Current\s*Progress:\s*$/i, key: 'currentProgress', type: 'text' },
  { regex: /^Future\s*Development:\s*$/i, key: 'futureDevelopment', type: 'text' },
  { regex: /^Problem\s*Statement:\s*$/i, key: 'problemStatement', type: 'text' },
  { regex: /^Architecture:\s*$/i, key: 'architecture', type: 'text' },
  { regex: /^Technologies:\s*$/i, key: 'technologies', type: 'csv' },
  { regex: /^Team:\s*$/i, key: 'team', type: 'csv' },
  { regex: /^Tags:\s*$/i, key: 'tags', type: 'csv' }
];

function parseTextFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split(/\r?\n/);

  const data = {
    title: '',
    category: '',
    badge: '',
    projectType: '',
    status: '',
    duration: '',
    featured: false,
    customPageUrl: '',
    coverImage: '',
    summary: '',
    overview: '',
    technicalApproach: '',
    keyFocusAreas: [],
    keyFeatures: [],
    myContributions: '',
    designAndDevelopment: '',
    designAndManufacturing: '',
    challengesAndSolutions: '',
    resultsAndOutcomes: '',
    achievements: '',
    currentProgress: '',
    futureDevelopment: '',
    problemStatement: '',
    architecture: '',
    technologies: [],
    team: [],
    tags: [],
    projectUrl: '',
    githubUrl: '',
    demoUrl: '',
    documentationUrl: '',
    linkedinUrl: ''
  };

  let currentSection = null;
  let currentType = null;
  const buffers = {};

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith('#')) continue;

    // Check inline "Key: value" metadata
    const inlineMatch = trimmed.match(/^([A-Za-z0-9 &/]+?):\s*(.+)$/);
    if (inlineMatch) {
      const normKey = inlineMatch[1].toLowerCase().replace(/\s+/g, '');
      const val = inlineMatch[2].trim();

      if (SINGLE_LINE_KEYS[normKey]) {
        const target = SINGLE_LINE_KEYS[normKey];
        data[target] = target === 'featured' ? val.toLowerCase() === 'true' : val;
        currentSection = null;
        currentType = null;
        continue;
      }
      if (normKey === 'tags') {
        data.tags = val.split(',').map(t => t.trim()).filter(Boolean);
        currentSection = null;
        currentType = null;
        continue;
      }
      if (normKey === 'technologies') {
        data.technologies = val.split(',').map(t => t.trim()).filter(Boolean);
        currentSection = null;
        currentType = null;
        continue;
      }
      if (normKey === 'team') {
        data.team = val.split(/[|,]/).map(t => t.trim()).filter(Boolean);
        currentSection = null;
        currentType = null;
        continue;
      }
      // Support inline single-line section values too (e.g. "Summary: Short text...")
      const headerMatch = SECTION_HEADERS.find(h => h.regex.test(`${inlineMatch[1]}:`));
      if (headerMatch) {
        currentSection = headerMatch.key;
        currentType = headerMatch.type;
        buffers[currentSection] = [val];
        continue;
      }
    }

    // Check empty single-line key like "Demo URL:"
    const emptyKeyMatch = trimmed.match(/^([A-Za-z0-9 &/]+?):\s*$/);
    if (emptyKeyMatch) {
      const normKey = emptyKeyMatch[1].toLowerCase().replace(/\s+/g, '');
      if (SINGLE_LINE_KEYS[normKey]) {
        currentSection = null;
        currentType = null;
        continue;
      }
    }

    // Check section header "Section Name:"
    const sectionHeader = SECTION_HEADERS.find(h => h.regex.test(trimmed));
    if (sectionHeader) {
      currentSection = sectionHeader.key;
      currentType = sectionHeader.type;
      if (!buffers[currentSection]) buffers[currentSection] = [];
      continue;
    }

    // Any other unrecognized "Header:" resets currentSection so sections don't bleed into each other
    if (/^[A-Za-z][A-Za-z0-9 &/-]{1,40}:\s*$/.test(trimmed)) {
      currentSection = null;
      currentType = null;
      continue;
    }

    if (!currentSection) continue;

    if (currentType === 'list') {
      if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
        const item = trimmed.replace(/^[-*]\s*/, '').trim();
        if (item) data[currentSection].push(item);
      } else if (trimmed.length > 0) {
        data[currentSection].push(trimmed);
      }
    } else if (currentType === 'csv') {
      if (trimmed.length > 0) {
        buffers[currentSection].push(trimmed);
      }
    } else {
      if (trimmed.length > 0 || buffers[currentSection].length > 0) {
        buffers[currentSection].push(trimmed);
      }
    }
  }

  for (const h of SECTION_HEADERS) {
    if (h.type === 'text' && buffers[h.key]) {
      data[h.key] = buffers[h.key].join('\n').trim();
    } else if (h.type === 'csv' && buffers[h.key] && buffers[h.key].length > 0) {
      data[h.key] = buffers[h.key]
        .join(', ')
        .split(h.key === 'team' ? /[|,]/ : ',')
        .map(t => t.trim())
        .filter(Boolean);
    }
  }

  return data;
}

function sync() {
  const entries = fs.readdirSync(projectsDir, { withFileTypes: true });
  const folders = entries.filter(
    e => e.isDirectory() && !e.name.startsWith('_') && !e.name.toLowerCase().includes('template') && !e.name.toLowerCase().includes('package')
  );

  folders.sort((a, b) => {
    const numA = parseInt(a.name.match(/^(\d+)/)?.[1] || '9999', 10);
    const numB = parseInt(b.name.match(/^(\d+)/)?.[1] || '9999', 10);
    if (numA !== numB) return numA - numB;
    return a.name.localeCompare(b.name);
  });

  const parsedProjects = [];

  for (const folder of folders) {
    let effectiveFolderPath = path.join(projectsDir, folder.name);
    let imgRelPrefix = `assets/images/projects/${folder.name}`;
    let entries = fs.readdirSync(effectiveFolderPath, { withFileTypes: true });
    let files = entries.filter(e => !e.isDirectory()).map(e => e.name);

    // Support zip-extracted single nested subfolder (e.g. 8_Buzzer_system/8_Buzzer system/)
    if (files.length === 0) {
      const subDirs = entries.filter(e => e.isDirectory());
      if (subDirs.length === 1) {
        effectiveFolderPath = path.join(effectiveFolderPath, subDirs[0].name);
        imgRelPrefix = `${imgRelPrefix}/${subDirs[0].name}`;
        entries = fs.readdirSync(effectiveFolderPath, { withFileTypes: true });
        files = entries.filter(e => !e.isDirectory()).map(e => e.name);
      }
    }

    const txtName = files.find(f => /^(details|project|content|info)\.txt$/i.test(f)) || files.find(f => f.endsWith('.txt'));
    let projectInfo = {};
    if (txtName) {
      projectInfo = parseTextFile(path.join(effectiveFolderPath, txtName));
    }

    const images = files.filter(f => imageExtensions.has(path.extname(f)));
    images.sort((a, b) => {
      const numA = parseInt(a.match(/^(\d+)/)?.[1] || '9999', 10);
      const numB = parseInt(b.match(/^(\d+)/)?.[1] || '9999', 10);
      if (numA !== numB) return numA - numB;
      return a.localeCompare(b);
    });

    const cleanId = 'project-' + folder.name.toLowerCase().replace(/^\d+[_\-\s]*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const titleFromFolder = folder.name.replace(/^\d+[_\-\s]*/, '').trim();

    let imagePaths = images.map(img => `${imgRelPrefix}/${img}`);

    // Optional popup-layout.json for expanded project popups
    let popupLayout = null;
    let imageCaptions = null;
    const popupLayoutPath = path.join(effectiveFolderPath, 'popup-layout.json');
    if (fs.existsSync(popupLayoutPath)) {
      try {
        const rawLayout = JSON.parse(fs.readFileSync(popupLayoutPath, 'utf8'));
        if (rawLayout && rawLayout.variant === 'expanded') {
          const resolveImg = (imgName) => {
            if (!imgName) return '';
            return imgName.includes('/') ? imgName : `${imgRelPrefix}/${imgName}`;
          };
          const resolvedCaptions = {};
          if (rawLayout.captions && typeof rawLayout.captions === 'object') {
            for (const [k, v] of Object.entries(rawLayout.captions)) {
              resolvedCaptions[resolveImg(k)] = v;
            }
            imageCaptions = resolvedCaptions;
          }
          popupLayout = {
            ...rawLayout,
            hero: rawLayout.hero ? {
              ...rawLayout.hero,
              image: resolveImg(rawLayout.hero.image)
            } : null,
            sections: Array.isArray(rawLayout.sections) ? rawLayout.sections.map(sec => ({
              ...sec,
              images: Array.isArray(sec.images) ? sec.images.map(resolveImg) : [],
              ...(sec.comparison ? {
                comparison: {
                  ...sec.comparison,
                  before: resolveImg(sec.comparison.before),
                  after: resolveImg(sec.comparison.after)
                }
              } : {})
            })) : [],
            captions: resolvedCaptions
          };
        }
      } catch (err) {
        console.warn(`Warning: Failed to parse popup-layout.json in ${folder.name}:`, err.message);
      }
    }

    // If project links to a dedicated page folder (e.g. projects/bottlemate-v2/index.html),
    // read card metadata from content.txt and prefer 1.* inside that dedicated folder when available
    if (projectInfo.customPageUrl && projectInfo.customPageUrl.includes('/')) {
      const pageDirRel = path.posix.dirname(projectInfo.customPageUrl);
      const pageDirAbs = path.join(__dirname, pageDirRel);
      const pageContentTxt = path.join(pageDirAbs, 'content.txt');
      if (fs.existsSync(pageContentTxt)) {
        const pageInfo = parseTextFile(pageContentTxt);
        if (pageInfo.title) projectInfo.title = pageInfo.title;
        if (pageInfo.category) projectInfo.category = pageInfo.category;
        if (pageInfo.badge) projectInfo.badge = pageInfo.badge;
        if (pageInfo.summary) projectInfo.summary = pageInfo.summary;
        if (pageInfo.tags && pageInfo.tags.length) projectInfo.tags = pageInfo.tags;
        if (pageInfo.projectUrl) projectInfo.projectUrl = pageInfo.projectUrl;
      }
      if (fs.existsSync(pageDirAbs)) {
        const pageImgs = fs.readdirSync(pageDirAbs)
          .filter(f => imageExtensions.has(path.extname(f)))
          .sort((a, b) => {
            const numA = parseInt(a.match(/^(\d+)/)?.[1] || '9999', 10);
            const numB = parseInt(b.match(/^(\d+)/)?.[1] || '9999', 10);
            return numA !== numB ? numA - numB : a.localeCompare(b);
          });
        if (pageImgs.length > 0) {
          imagePaths = pageImgs.map(img => `${pageDirRel}/${img}`);
        }
      }
    }

    const title = projectInfo.title || titleFromFolder || folder.name;

    const coverFile = projectInfo.coverImage || imagePaths[0] || 'assets/images/project-robotics.svg';

    const tags = projectInfo.tags && projectInfo.tags.length
      ? projectInfo.tags
      : (projectInfo.technologies && projectInfo.technologies.length ? projectInfo.technologies : ['Engineering', 'Design']);

    parsedProjects.push({
      id: cleanId,
      title: title,
      category: projectInfo.category || '',
      badge: projectInfo.badge || '',
      projectType: projectInfo.projectType || '',
      status: projectInfo.status || '',
      duration: projectInfo.duration || '',
      featured: typeof projectInfo.featured === 'boolean' ? projectInfo.featured : true,
      customPageUrl: projectInfo.customPageUrl || '',
      summary: projectInfo.summary || '',
      image: coverFile,
      images: imagePaths,
      tags: tags,
      technologies: projectInfo.technologies || [],
      ...(projectInfo.team && projectInfo.team.length ? { team: projectInfo.team } : {}),
      ...(imageCaptions ? { imageCaptions } : {}),
      ...(popupLayout ? { popupLayout } : {}),
      projectUrl: projectInfo.projectUrl || '',
      githubUrl: projectInfo.githubUrl || '',
      demoUrl: projectInfo.demoUrl || '',
      documentationUrl: projectInfo.documentationUrl || '',
      linkedinUrl: projectInfo.linkedinUrl || '',
      fullDetails: {
        overview: projectInfo.overview || '',
        technicalApproach: projectInfo.technicalApproach || '',
        keyFocusAreas: projectInfo.keyFocusAreas || [],
        keyFeatures: projectInfo.keyFeatures || [],
        myContributions: projectInfo.myContributions || '',
        designAndDevelopment: projectInfo.designAndDevelopment || '',
        designAndManufacturing: projectInfo.designAndManufacturing || '',
        challengesAndSolutions: projectInfo.challengesAndSolutions || '',
        resultsAndOutcomes: projectInfo.resultsAndOutcomes || '',
        achievements: projectInfo.achievements || '',
        currentProgress: projectInfo.currentProgress || '',
        futureDevelopment: projectInfo.futureDevelopment || '',
        problemStatement: projectInfo.problemStatement || '',
        architecture: projectInfo.architecture || ''
      }
    });
  }

  console.log(`Discovered ${parsedProjects.length} projects from ${projectsDir}`);
  return parsedProjects;
}

if (require.main === module) {
  const projects = sync();

  if (process.argv.includes('--write') && projects.length > 0) {
    let dataContent = fs.readFileSync(dataJsPath, 'utf8');
    const startPattern = 'projects: [';
    const endPattern = '\n  // ----------------------------------------------------------------------------\n  // 4. EVENTS & ENGAGEMENTS';

    const startIdx = dataContent.indexOf(startPattern);
    const endIdx = dataContent.indexOf(endPattern);

    if (startIdx !== -1 && endIdx !== -1) {
      const newBlock = `projects: ${JSON.stringify(projects, null, 4)},\n`;
      dataContent = dataContent.substring(0, startIdx) + newBlock + dataContent.substring(endIdx);
      fs.writeFileSync(dataJsPath, dataContent, 'utf8');
      console.log("Successfully synchronized and written projects to js/data.js!");
    } else {
      console.error("Could not find insertion points in js/data.js", { startIdx, endIdx });
    }
  } else {
    console.log("Projects preview complete. Run with --write to save directly into js/data.js");
  }
}
