/**
 * sync_projects.js
 * Scans `assets/images/projects/` for folders (e.g. "1_EMG Prosthetic Hand", "2_AUV SAUVC 2025")
 * Reads details.txt and discovers image 1 (1.jpg, 1.png, 1.svg, etc.)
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

function parseTextFile(filePath) {
  const text = fs.readFileSync(filePath, 'utf8');
  const lines = text.split(/\r?\n/);

  const data = {
    title: '',
    category: '',
    featured: false,
    summary: '',
    tags: [],
    demoUrl: '',
    githubUrl: '',
    problemStatement: '',
    architecture: '',
    keyFeatures: [],
    outcomes: ''
  };

  let currentSection = null;
  const sectionBuffers = {
    summary: [],
    problemStatement: [],
    architecture: [],
    outcomes: []
  };

  for (let rawLine of lines) {
    const line = rawLine.trim();

    // Ignore comment lines
    if (line.startsWith('#')) continue;

    // Detect single-line metadata
    const metaMatch = line.match(/^(Title|Category|Featured|Tags|Demo\s*URL|GitHub\s*URL|Demo|GitHub):\s*(.*)$/i);
    if (metaMatch) {
      const key = metaMatch[1].toLowerCase().replace(/\s+/g, '');
      const val = metaMatch[2].trim();

      if (key === 'title') data.title = val;
      else if (key === 'category') data.category = val;
      else if (key === 'featured') data.featured = val.toLowerCase() === 'true';
      else if (key === 'tags') {
        data.tags = val.split(',').map(t => t.trim()).filter(Boolean);
      }
      else if (key === 'demourl' || key === 'demo') data.demoUrl = val;
      else if (key === 'githuburl' || key === 'github') data.githubUrl = val;

      currentSection = null;
      continue;
    }

    // Detect multi-line section headers
    if (/^Summary:\s*$/i.test(line)) { currentSection = 'summary'; continue; }
    if (/^Problem\s*Statement:\s*$/i.test(line)) { currentSection = 'problemStatement'; continue; }
    if (/^Architecture:\s*$/i.test(line)) { currentSection = 'architecture'; continue; }
    if (/^(Key\s*Features|Features|Specifications):\s*$/i.test(line)) { currentSection = 'keyFeatures'; continue; }
    if (/^(Outcomes|Results|Validation):\s*$/i.test(line)) { currentSection = 'outcomes'; continue; }

    // Collect into current section
    if (currentSection === 'summary' || currentSection === 'problemStatement' || currentSection === 'architecture' || currentSection === 'outcomes') {
      if (rawLine.trim().length > 0 || sectionBuffers[currentSection].length > 0) {
        sectionBuffers[currentSection].push(rawLine);
      }
    } else if (currentSection === 'keyFeatures') {
      if (line.startsWith('-') || line.startsWith('*')) {
        const item = line.replace(/^[-*]\s*/, '').trim();
        if (item) data.keyFeatures.push(item);
      } else if (line.length > 0) {
        data.keyFeatures.push(line);
      }
    }
  }

  data.summary = sectionBuffers.summary.join('\n').trim();
  data.problemStatement = sectionBuffers.problemStatement.join('\n').trim();
  data.architecture = sectionBuffers.architecture.join('\n').trim();
  data.outcomes = sectionBuffers.outcomes.join('\n').trim();

  return data;
}

function sync() {
  const entries = fs.readdirSync(projectsDir, { withFileTypes: true });
  // Ignore archive folders and the master Template_Folder
  const folders = entries.filter(e => e.isDirectory() && !e.name.startsWith('_') && !e.name.toLowerCase().includes('template'));

  // Sort folders: folders starting with numbers (e.g. "1_...", "2_...") sorted numerically
  folders.sort((a, b) => {
    const numA = parseInt(a.name.match(/^(\d+)/)?.[1] || '9999', 10);
    const numB = parseInt(b.name.match(/^(\d+)/)?.[1] || '9999', 10);
    if (numA !== numB) return numA - numB;
    return a.name.localeCompare(b.name);
  });

  const parsedProjects = [];

  for (const folder of folders) {
    const folderPath = path.join(projectsDir, folder.name);
    const files = fs.readdirSync(folderPath);

    // Look for text file
    const txtName = files.find(f => /^(details|project|content|info)\.txt$/i.test(f)) || files.find(f => f.endsWith('.txt'));
    let projectInfo = {};
    if (txtName) {
      projectInfo = parseTextFile(path.join(folderPath, txtName));
    }

    // Collect and sort images
    const images = files.filter(f => imageExtensions.has(path.extname(f)));
    images.sort((a, b) => {
      const numA = parseInt(a.match(/^(\d+)/)?.[1] || '9999', 10);
      const numB = parseInt(b.match(/^(\d+)/)?.[1] || '9999', 10);
      if (numA !== numB) return numA - numB;
      return a.localeCompare(b);
    });

    const cleanId = 'project-' + folder.name.toLowerCase().replace(/^\d+[_\-\s]*/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const titleFromFolder = folder.name.replace(/^\d+[_\-\s]*/, '').trim();

    const title = projectInfo.title || titleFromFolder || folder.name;
    const coverFile = images[0] ? `assets/images/projects/${folder.name}/${images[0]}` : 'assets/images/project-robotics.svg';

    parsedProjects.push({
      id: cleanId,
      title: title,
      category: projectInfo.category || 'Engineering Project',
      featured: typeof projectInfo.featured === 'boolean' ? projectInfo.featured : true,
      summary: projectInfo.summary || '',
      image: coverFile,
      tags: projectInfo.tags && projectInfo.tags.length ? projectInfo.tags : ['Engineering', 'Design'],
      demoUrl: projectInfo.demoUrl || '',
      githubUrl: projectInfo.githubUrl || '',
      fullDetails: {
        problemStatement: projectInfo.problemStatement || '',
        architecture: projectInfo.architecture || '',
        keyFeatures: projectInfo.keyFeatures || [],
        outcomes: projectInfo.outcomes || ''
      }
    });
  }

  console.log(`Discovered ${parsedProjects.length} projects from ${projectsDir}`);
  return parsedProjects;
}

// Export for usage or execute directly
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
