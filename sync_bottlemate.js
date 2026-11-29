/**
 * sync_bottlemate.js
 * Scans `projects/bottlemate-v2/content.txt` and all media subfolders:
 *   hero, evaluation, smart-base, oled-interface, hardware, mechanical,
 *   firmware, app-light, app-dark, packaging, website, team, documents
 * Generates `projects/bottlemate-v2/manifest.js` for static / GitHub Pages hosting.
 */

const fs = require('fs');
const path = require('path');

const bmDir = path.join(__dirname, 'projects', 'bottlemate-v2');
const contentTxtPath = path.join(bmDir, 'content.txt');
const manifestJsPath = path.join(bmDir, 'manifest.js');

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg']);
const VIDEO_EXTS = new Set(['.mp4', '.webm', '.mov']);
const DOC_EXTS = new Set(['.pdf']);

const SUBFOLDERS = [
  'hero', 'evaluation', 'smart-base', 'oled-interface', 'hardware',
  'mechanical', 'firmware', 'app-light', 'app-dark', 'packaging',
  'website', 'team', 'documents'
];

function numericSort(a, b) {
  const numA = parseInt(a.match(/^(\d+)/)?.[1] || '9999', 10);
  const numB = parseInt(b.match(/^(\d+)/)?.[1] || '9999', 10);
  if (numA !== numB) return numA - numB;
  return a.localeCompare(b);
}

function scanSubfolder(sub) {
  const dirPath = path.join(bmDir, sub);
  if (!fs.existsSync(dirPath)) return { images: [], videos: [], documents: [] };

  const files = fs.readdirSync(dirPath).filter(f => !f.startsWith('.'));
  const images = files
    .filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()) && !/poster/i.test(f))
    .sort(numericSort)
    .map(f => ({
      filename: f,
      src: `${sub}/${f}`,
      num: parseInt(f.match(/^(\d+)/)?.[1] || '0', 10)
    }));

  const posters = files.filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase()) && /poster/i.test(f));

  const videos = files
    .filter(f => VIDEO_EXTS.has(path.extname(f).toLowerCase()))
    .sort(numericSort)
    .map(f => {
      const base = path.basename(f, path.extname(f));
      const matchedPoster = posters.find(p => p.toLowerCase().startsWith(base.toLowerCase())) || posters[0] || '';
      return {
        filename: f,
        src: `${sub}/${f}`,
        poster: matchedPoster ? `${sub}/${matchedPoster}` : ''
      };
    });

  const documents = files
    .filter(f => DOC_EXTS.has(path.extname(f).toLowerCase()))
    .sort(numericSort)
    .map(f => ({
      filename: f,
      title: path.basename(f, path.extname(f)).replace(/^\d+[_\-\s]*/, '').replace(/[_-]+/g, ' ').trim() || f,
      src: `${sub}/${f}`
    }));

  return { images, videos, documents };
}

function parseContentTxt(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);

  const singleKeys = {
    title: 'title',
    category: 'category',
    badge: 'badge',
    tagline: 'tagline',
    projecttype: 'projectType',
    developmentperiod: 'developmentPeriod',
    evaluationdate: 'evaluationDate',
    teamsummary: 'teamSummary',
    productwebsiteurl: 'productWebsiteUrl',
    githuburl: 'githubUrl',
    demovideourl: 'demoVideoUrl',
    firmwaredocsurl: 'firmwareDocsUrl',
    appwalkthroughvideourl: 'appWalkthroughVideoUrl',
    demotitle: 'demoTitle',
    democaption: 'demoCaption'
  };

  const sectionHeaders = {
    'summary': { key: 'summary', type: 'text' },
    'herointro': { key: 'heroIntro', type: 'text' },
    'overview': { key: 'overview', type: 'text' },
    'highlights': { key: 'highlights', type: 'list' },
    'mycontributionsintro': { key: 'myContributionsIntro', type: 'text' },
    'mycontributionslist': { key: 'myContributionsList', type: 'list' },
    'smartbasedescription': { key: 'smartBaseDescription', type: 'text' },
    'smartbasefeatures': { key: 'smartBaseFeatures', type: 'list' },
    'oledcaptions': { key: 'oledCaptions', type: 'map' },
    'hardwareintro': { key: 'hardwareIntro', type: 'text' },
    'hardwaresubsections': { key: 'hardwareSubsections', type: 'pairedList' },
    'mechanicaldescription': { key: 'mechanicalDescription', type: 'text' },
    'firmwareoverview': { key: 'firmwareOverview', type: 'text' },
    'firmwarehighlights': { key: 'firmwareHighlights', type: 'list' },
    'appintro': { key: 'appIntro', type: 'text' },
    'appfeatures': { key: 'appFeatures', type: 'list' },
    'apptechnologies': { key: 'appTechnologies', type: 'csv' },
    'productexperienceintro': { key: 'productExperienceIntro', type: 'text' },
    'productexperienceitems': { key: 'productExperienceItems', type: 'list' },
    'websitedescription': { key: 'websiteDescription', type: 'text' },
    'teamcoursenote': { key: 'teamCourseNote', type: 'text' },
    'teammembers': { key: 'teamMembers', type: 'pairedList' },
    'technologies': { key: 'technologies', type: 'csv' }
  };

  const result = {
    oledCaptions: {},
    hardwareSubsections: [],
    teamMembers: [],
    highlights: [],
    myContributionsList: [],
    smartBaseFeatures: [],
    firmwareHighlights: [],
    appFeatures: [],
    appTechnologies: [],
    productExperienceItems: [],
    technologies: []
  };

  let curSection = null;
  const buffers = {};

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (trimmed.startsWith('#')) continue;

    // Key: value on one line
    const kv = trimmed.match(/^([A-Za-z0-9 ]+):\s*(.+)$/);
    if (kv && !/^\d+$/.test(kv[1])) {
      const norm = kv[1].toLowerCase().replace(/\s+/g, '');
      if (singleKeys[norm]) {
        result[singleKeys[norm]] = kv[2].trim();
        curSection = null;
        continue;
      }
      if (sectionHeaders[norm]) {
        curSection = sectionHeaders[norm];
        if (curSection.type === 'csv') {
          result[curSection.key] = kv[2].split(',').map(s => s.trim()).filter(Boolean);
        } else {
          buffers[curSection.key] = [kv[2].trim()];
        }
        continue;
      }
    }

    // Section header "Header:"
    const hdr = trimmed.match(/^([A-Za-z0-9 ]+):\s*$/);
    if (hdr) {
      const norm = hdr[1].toLowerCase().replace(/\s+/g, '');
      if (sectionHeaders[norm]) {
        curSection = sectionHeaders[norm];
        if (!buffers[curSection.key]) buffers[curSection.key] = [];
        continue;
      }
      if (singleKeys[norm]) {
        curSection = null;
        continue;
      }
    }

    if (!curSection) continue;

    if (curSection.type === 'list') {
      if (/^[-*]\s+/.test(trimmed)) {
        result[curSection.key].push(trimmed.replace(/^[-*]\s+/, '').trim());
      } else if (trimmed.length > 0) {
        result[curSection.key].push(trimmed);
      }
    } else if (curSection.type === 'pairedList') {
      if (/^[-*]\s+/.test(trimmed)) {
        const body = trimmed.replace(/^[-*]\s+/, '').trim();
        const [left, ...rest] = body.split('|');
        result[curSection.key].push({
          title: (left || '').trim(),
          description: rest.join('|').trim()
        });
      }
    } else if (curSection.type === 'map') {
      const m = trimmed.match(/^(\d+)\s*:\s*(.+)$/);
      if (m) result.oledCaptions[m[1]] = m[2].trim();
    } else if (curSection.type === 'csv') {
      if (trimmed.length > 0) buffers[curSection.key].push(trimmed);
    } else {
      if (trimmed.length > 0 || buffers[curSection.key].length > 0) {
        buffers[curSection.key].push(trimmed);
      }
    }
  }

  for (const h of Object.values(sectionHeaders)) {
    if (h.type === 'text' && buffers[h.key]) {
      result[h.key] = buffers[h.key].join('\n').trim();
    } else if (h.type === 'csv' && buffers[h.key] && buffers[h.key].length > 0) {
      result[h.key] = buffers[h.key].join(', ').split(',').map(s => s.trim()).filter(Boolean);
    }
  }

  return result;
}

function buildManifest() {
  const content = parseContentTxt(contentTxtPath);
  const rootFiles = fs.existsSync(bmDir) ? fs.readdirSync(bmDir) : [];
  const rootCovers = rootFiles.filter(f => IMAGE_EXTS.has(path.extname(f).toLowerCase())).sort(numericSort);

  const media = {};
  for (const sub of SUBFOLDERS) {
    media[sub] = scanSubfolder(sub);
  }

  // Attach optional OLED captions by image number or index
  if (media['oled-interface'] && content.oledCaptions) {
    media['oled-interface'].images = media['oled-interface'].images.map((img, idx) => ({
      ...img,
      caption: content.oledCaptions[String(img.num || idx + 1)] || ''
    }));
  }

  const manifest = {
    ...content,
    coverImage: rootCovers[0] ? `projects/bottlemate-v2/${rootCovers[0]}` : (media.hero.images[0] ? `projects/bottlemate-v2/${media.hero.images[0].src}` : ''),
    media
  };

  const output = `/**\n * Auto-generated by sync_bottlemate.js — do not edit manually.\n * Edit projects/bottlemate-v2/content.txt and drop media into subfolders, then run sync_bottlemate.js.\n */\nwindow.bottleMateData = ${JSON.stringify(manifest, null, 2)};\n`;
  fs.writeFileSync(manifestJsPath, output, 'utf8');
  console.log("Generated projects/bottlemate-v2/manifest.js successfully!");
  return manifest;
}

if (require.main === module) {
  buildManifest();
}
