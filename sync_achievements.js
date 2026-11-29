/**
 * sync_achievements.js
 * Scans `assets/images/achievements/` for folders (e.g. "1_UPAA USA 2026")
 * Reads details.txt and discovers all numbered photos (1.jpg, 2.jpg, ...)
 * Updates the `achievements` array inside `js/data.js`.
 */

const fs = require('fs');
const path = require('path');

const achievementsDir = path.join(__dirname, 'assets', 'images', 'achievements');
const dataJsPath = path.join(__dirname, 'js', 'data.js');

if (!fs.existsSync(achievementsDir)) {
  console.error("Achievements directory not found:", achievementsDir);
  process.exit(1);
}

const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.JPG', '.JPEG', '.PNG', '.WEBP']);

function parseTextFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split(/\r?\n/);

  const data = {
    title: '',
    badge: '',
    year: '',
    issuer: '',
    certificateUrl: '',
    summary: ''
  };

  let inSummary = false;
  const summaryLines = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith('#')) continue;

    const match = trimmed.match(/^(Title|Badge|Year|Issuer|Certificate\s*URL):\s*(.*)$/i);
    if (match) {
      const key = match[1].toLowerCase().replace(/\s+/g, '');
      const val = match[2].trim();
      if (key === 'title') data.title = val;
      else if (key === 'badge') data.badge = val;
      else if (key === 'year') data.year = val;
      else if (key === 'issuer') data.issuer = val;
      else if (key === 'certificateurl') data.certificateUrl = val;
      inSummary = false;
      continue;
    }

    if (/^(Summary|Description):\s*(.*)$/i.test(trimmed)) {
      const inline = trimmed.replace(/^(Summary|Description):\s*/i, '').trim();
      if (inline) summaryLines.push(inline);
      inSummary = true;
      continue;
    }

    if (inSummary && trimmed.length > 0) {
      summaryLines.push(trimmed);
    }
  }

  data.summary = summaryLines.join(' ').trim();
  return data;
}

function sync() {
  const entries = fs.readdirSync(achievementsDir, { withFileTypes: true });
  const folders = entries.filter(
    e => e.isDirectory() && !e.name.startsWith('_') && !e.name.toLowerCase().includes('template')
  );

  folders.sort((a, b) => {
    const numA = parseInt(a.name.match(/^(\d+)/)?.[1] || '9999', 10);
    const numB = parseInt(b.name.match(/^(\d+)/)?.[1] || '9999', 10);
    if (numA !== numB) return numA - numB;
    return a.name.localeCompare(b.name);
  });

  const parsed = [];

  for (const folder of folders) {
    const folderPath = path.join(achievementsDir, folder.name);
    const files = fs.readdirSync(folderPath);

    const txtName = files.find(f => /^(details|info|content)\.txt$/i.test(f)) || files.find(f => f.endsWith('.txt'));
    const info = txtName ? parseTextFile(path.join(folderPath, txtName)) : {};

    const images = files.filter(f => imageExtensions.has(path.extname(f)));
    images.sort((a, b) => {
      const numA = parseInt(a.match(/^(\d+)/)?.[1] || '9999', 10);
      const numB = parseInt(b.match(/^(\d+)/)?.[1] || '9999', 10);
      if (numA !== numB) return numA - numB;
      return a.localeCompare(b);
    });

    const cleanId = 'ach-' + folder.name.toLowerCase().replace(/^\d+[_\-\s]*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const titleFromFolder = folder.name.replace(/^\d+[_\-\s]*/, '').trim();
    const title = info.title || titleFromFolder || folder.name;
    const photoPaths = images.map(img => `assets/images/achievements/${folder.name}/${img}`);

    parsed.push({
      id: cleanId,
      year: info.year || '',
      title: title,
      issuer: info.issuer || '',
      description: info.summary || '',
      badge: info.badge || 'Award',
      certificateUrl: info.certificateUrl || '#',
      coverImage: photoPaths[0] || 'assets/images/project-robotics.svg',
      photos: photoPaths
    });
  }

  console.log(`Discovered ${parsed.length} achievements from ${achievementsDir}`);
  return parsed;
}

if (require.main === module) {
  const achievements = sync();

  if (process.argv.includes('--write') && achievements.length > 0) {
    let dataContent = fs.readFileSync(dataJsPath, 'utf8');
    const startPattern = 'achievements: [';
    const endPattern = '\n  // ----------------------------------------------------------------------------\n  // 6. LEADERSHIP & EXPERIENCE';

    const startIdx = dataContent.indexOf(startPattern);
    const endIdx = dataContent.indexOf(endPattern);

    if (startIdx !== -1 && endIdx !== -1) {
      const newBlock = `achievements: ${JSON.stringify(achievements, null, 4)},\n`;
      dataContent = dataContent.substring(0, startIdx) + newBlock + dataContent.substring(endIdx);
      fs.writeFileSync(dataJsPath, dataContent, 'utf8');
      console.log("Successfully synchronized and written achievements to js/data.js!");
    } else {
      console.error("Could not find insertion points in js/data.js", { startIdx, endIdx });
    }
  } else {
    console.log("Achievements preview complete. Run with --write to save directly into js/data.js");
  }
}
