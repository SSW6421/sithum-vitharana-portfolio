/**
 * sync_events.js
 * Scans `assets/images/events/` for folders (e.g., "1_Pera Bots 2025", "2_IEEE ICEEET")
 * Reads details.txt (or content.txt / info.txt), discovers photos (1.jpg, 2.jpg, etc.),
 * and updates the `engagements` array inside `js/data.js`.
 */

const fs = require('fs');
const path = require('path');

const engagementsDir = path.join(__dirname, 'assets', 'images', 'engagements');
const legacyEventsDir = path.join(__dirname, 'assets', 'images', 'events');
const eventsDir = fs.existsSync(engagementsDir) ? engagementsDir : legacyEventsDir;
const eventsRelBase = fs.existsSync(engagementsDir) ? 'assets/images/engagements' : 'assets/images/events';
const dataJsPath = path.join(__dirname, 'js', 'data.js');

if (!fs.existsSync(eventsDir)) {
  console.error("Events directory not found:", eventsDir);
  process.exit(1);
}

const imageExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.JPG', '.JPEG', '.PNG', '.WEBP']);

function parseTextFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split(/\r?\n/);

  const data = {
    title: '',
    subtitle: '',
    year: '',
    location: '',
    role: '',
    summary: '',
    about: '',
    involvement: '',
    whatIGained: [],
    highlights: [],
    links: []
  };

  let currentSection = null;
  const sectionBuffers = {
    summary: [],
    about: [],
    involvement: []
  };

  for (let rawLine of lines) {
    const line = rawLine.trim();

    // Ignore comment lines
    if (line.startsWith('#')) continue;

    // Detect single-line metadata (Title and optional Event URL)
    const metaMatch = line.match(/^(Title|Subtitle|Year|Location|Role|Event\s*URL):\s*(.*)$/i);
    if (metaMatch) {
      const rawKey = metaMatch[1].toLowerCase().replace(/\s+/g, '');
      const key = rawKey === 'eventurl' ? 'eventUrl' : rawKey;
      const val = metaMatch[2].trim();
      data[key] = val;
      currentSection = null;
      continue;
    }

    // Detect section headers
    if (/^Summary:\s*$/i.test(line)) { currentSection = 'summary'; continue; }
    if (/^(About|Description):\s*$/i.test(line)) { currentSection = 'about'; continue; }
    if (/^Involvement:\s*$/i.test(line)) { currentSection = 'involvement'; continue; }
    if (/^What I Gained:\s*$/i.test(line)) { currentSection = 'whatIGained'; continue; }
    if (/^Highlights:\s*$/i.test(line)) { currentSection = 'highlights'; continue; }
    if (/^Links:\s*$/i.test(line)) { currentSection = 'links'; continue; }

    // Collect into current section
    if (currentSection === 'summary' || currentSection === 'about' || currentSection === 'involvement') {
      if (rawLine.trim().length > 0 || sectionBuffers[currentSection].length > 0) {
        sectionBuffers[currentSection].push(rawLine);
      }
    } else if (currentSection === 'whatIGained') {
      if (line.startsWith('-') || line.startsWith('*')) {
        const item = line.replace(/^[-*]\s*/, '').trim();
        if (item) data.whatIGained.push(item);
      } else if (line.length > 0) {
        data.whatIGained.push(line);
      }
    } else if (currentSection === 'highlights') {
      if (line.startsWith('-') || line.startsWith('*')) {
        const item = line.replace(/^[-*]\s*/, '').trim();
        if (item) data.highlights.push(item);
      } else if (line.length > 0) {
        data.highlights.push(line);
      }
    } else if (currentSection === 'links') {
      if (line.startsWith('-') || line.startsWith('*')) {
        const clean = line.replace(/^[-*]\s*/, '').trim();
        const parts = clean.split(/:\s*(https?:\/\/.*)$/i);
        if (parts.length >= 2) {
          data.links.push({ label: parts[0].trim(), url: parts[1].trim() });
        } else {
          data.links.push({ label: 'Event Link', url: clean });
        }
      }
    }
  }

  data.summary = sectionBuffers.summary.join('\n').trim();
  data.about = sectionBuffers.about.join('\n').trim();
  data.involvement = sectionBuffers.involvement.join('\n').trim();

  return data;
}

function sync() {
  const entries = fs.readdirSync(eventsDir, { withFileTypes: true });
  // Ignore archive folders and the master Template_Folder
  const folders = entries.filter(e => e.isDirectory() && !e.name.startsWith('_') && !e.name.toLowerCase().includes('template'));

  // Sort folders: folders starting with numbers (e.g. "1_...", "2_...") sorted numerically
  folders.sort((a, b) => {
    const numA = parseInt(a.name.match(/^(\d+)/)?.[1] || '9999', 10);
    const numB = parseInt(b.name.match(/^(\d+)/)?.[1] || '9999', 10);
    if (numA !== numB) return numA - numB;
    return a.name.localeCompare(b.name);
  });

  const parsedEvents = [];

  for (const folder of folders) {
    const folderPath = path.join(eventsDir, folder.name);
    const files = fs.readdirSync(folderPath);

    // Look for text file
    const txtName = files.find(f => /^(details|content|info|event)\.txt$/i.test(f)) || files.find(f => f.endsWith('.txt'));
    let eventInfo = {};
    if (txtName) {
      eventInfo = parseTextFile(path.join(folderPath, txtName));
    }

    // Collect and sort images
    const images = files.filter(f => imageExtensions.has(path.extname(f)));
    images.sort((a, b) => {
      const numA = parseInt(a.match(/^(\d+)/)?.[1] || '9999', 10);
      const numB = parseInt(b.match(/^(\d+)/)?.[1] || '9999', 10);
      if (numA !== numB) return numA - numB;
      return a.localeCompare(b);
    });

    if (images.length === 0 && !txtName) {
      continue; // Skip empty folders
    }

    // Clean folder ID
    const cleanId = folder.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const titleFromFolder = folder.name.replace(/^\d+[_\-\s]*/, '').trim();

    const title = eventInfo.title || titleFromFolder || folder.name;
    const coverFile = images[0] ? `${eventsRelBase}/${folder.name}/${images[0]}` : '';

    const photos = images.map((img, idx) => ({
      src: `${eventsRelBase}/${folder.name}/${img}`,
      alt: `${title} - Photo ${idx + 1}`,
      caption: idx === 0 ? `${title} • Official Showcase` : `${title} • Photograph ${idx + 1}`
    }));

    parsedEvents.push({
      id: cleanId,
      title: title,
      coverImage: coverFile,
      summary: eventInfo.summary || '',
      description: eventInfo.about || eventInfo.summary || '',
      eventUrl: eventInfo.eventUrl || (eventInfo.links && eventInfo.links[0] ? eventInfo.links[0].url : ''),
      photos: photos,
      links: eventInfo.links || []
    });
  }

  console.log(`Discovered ${parsedEvents.length} events from ${eventsDir}`);
  return parsedEvents;
}

// Export for usage or execute directly
if (require.main === module) {
  const events = sync();
  
  if (process.argv.includes('--write') && events.length > 0) {
    let dataContent = fs.readFileSync(dataJsPath, 'utf8');
    const startPattern = '// 4. EVENTS & ENGAGEMENTS (EVENTS · PEOPLE · PROFESSIONAL GROWTH)';
    const endPattern = '// 5. ACHIEVEMENTS & AWARDS (CARD GRID)';
    
    const startIdx = dataContent.indexOf(startPattern);
    const endIdx = dataContent.indexOf(endPattern);
    
    if (startIdx !== -1 && endIdx !== -1) {
      const newBlock = `// 4. EVENTS & ENGAGEMENTS (EVENTS · PEOPLE · PROFESSIONAL GROWTH)
  // ----------------------------------------------------------------------------
  engagements: ${JSON.stringify(events, null, 4)},\n\n  `;
      
      dataContent = dataContent.substring(0, startIdx) + newBlock + dataContent.substring(endIdx);
      fs.writeFileSync(dataJsPath, dataContent, 'utf8');
      console.log("Successfully synchronized and written to js/data.js!");
    } else {
      console.error("Could not find insertion points in js/data.js", { startIdx, endIdx });
    }
  } else {
    console.log("Sync preview complete. Run with --write to save directly into js/data.js");
  }
}
