/* Regenerate media-manifest.json and manifest.js from showcase-content.txt, captions.json and showcase media.
   Run: node projects/node-1/sync_node1.js (no external dependencies). */
const fs = require('fs');
const path = require('path');

const pageDir = __dirname;
const repoRoot = path.resolve(pageDir, '..', '..');
const assetRootName = '2_NODE 1 \u2013 Smart & Intelligent Power Socket';
const projectAssetDir = path.join(repoRoot, 'assets', 'images', 'projects', assetRootName);
const showcaseDir = path.join(projectAssetDir, 'showcase');

const encodePath = (rel) =>
  rel.split('/').map((seg) => encodeURIComponent(seg)).join('/');

const contentPath = path.join(projectAssetDir, 'showcase-content.txt');
const text = fs.readFileSync(contentPath, 'utf8');
const fields = {};
let key = null;
for (const line of text.split(/\r?\n/)) {
  if (/^\s*#/.test(line)) continue;
  const m = line.match(/^([A-Za-z][A-Za-z0-9 &-]*):\s*(.*)$/);
  if (m) {
    key = m[1].trim();
    fields[key] = m[2];
  } else if (key) {
    fields[key] += '\n' + line;
  }
}

const camel = (s) =>
  s
    .replace(/&/g, ' ')
    .trim()
    .split(/\s+/)
    .map((v, i) => (i ? v[0].toUpperCase() + v.slice(1).toLowerCase() : v.toLowerCase()))
    .join('');

const arrays = new Set(['Highlights', 'My Contributions List']);
const structures = new Set([
  'Features List',
  'Hardware Subsections',
  'Firmware Architecture',
  'Firmware Features',
  'Web App Features',
  'Experience Steps',
  'Team Members'
]);
const csvKeys = new Set(['Technologies', 'Web App Stack']);

const data = {};
for (const [k, v] of Object.entries(fields)) {
  const t = v.trim();
  const ck = camel(k);
  if (arrays.has(k)) {
    data[ck] = t.split('\n').map((s) => s.replace(/^\s*-\s*/, '').trim()).filter(Boolean);
  } else if (structures.has(k)) {
    data[ck] = t
      .split('\n')
      .map((s) => s.replace(/^\s*-\s*/, '').trim())
      .filter(Boolean)
      .map((s) => {
        const [title, ...rest] = s.split('|');
        return { title: title.trim(), description: rest.join('|').trim() };
      });
  } else if (csvKeys.has(k)) {
    data[ck] = t.split(',').map((s) => s.trim()).filter(Boolean);
  } else {
    data[ck] = t;
  }
}

const relFromPageBase = `../../assets/images/projects/${assetRootName}`;
const coverFile = ['1.jpeg', '1.jpg', '1.png'].find((f) => fs.existsSync(path.join(projectAssetDir, f))) || '';
data.coverImage = coverFile ? encodePath(`${relFromPageBase}/${coverFile}`) : '';

const capsPath = path.join(projectAssetDir, 'captions.json');
const caps = fs.existsSync(capsPath) ? JSON.parse(fs.readFileSync(capsPath, 'utf8')) : {};

const folders = [
  'hero',
  'product',
  'demonstration',
  'hardware',
  'pcb',
  'enclosure',
  'development',
  'web-app',
  'website',
  'exhibition',
  'team',
  'documents'
];

data.media = {};
const manifestItems = [];

for (const folder of folders) {
  const dirPath = path.join(showcaseDir, folder);
  const entries = fs.existsSync(dirPath)
    ? fs
        .readdirSync(dirPath)
        .filter((f) => fs.statSync(path.join(dirPath, f)).isFile())
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    : [];

  const imgs = entries.filter((f) => /\.(jpe?g|png|webp|gif|svg)$/i.test(f) && !/-poster\./i.test(f));
  const vids = entries.filter((f) => /\.(mp4|webm)$/i.test(f));
  const docs = entries.filter((f) => /\.pdf$/i.test(f));

  const buildMediaObj = (f, order, kind) => {
    const capKey = `${folder}/${f}`;
    const caption = caps[capKey] || path.parse(f).name.replace(/[-_]/g, ' ');
    const srcFromPage = encodePath(`${relFromPageBase}/showcase/${capKey}`);
    const srcFromRepo = encodePath(`assets/images/projects/${assetRootName}/showcase/${capKey}`);
    const item = {
      src: srcFromPage,
      repoPath: srcFromRepo,
      caption,
      alt: caption,
      section: folder,
      order: order + 1,
      kind
    };
    manifestItems.push(item);
    return item;
  };

  data.media[folder] = {
    images: imgs.map((f, idx) => buildMediaObj(f, idx, 'image')),
    videos: vids.map((f, idx) => {
      const v = buildMediaObj(f, idx, 'video');
      const posterName = path.parse(f).name + '-poster.jpg';
      if (entries.includes(posterName)) {
        v.poster = encodePath(`${relFromPageBase}/showcase/${folder}/${posterName}`);
      }
      return v;
    }),
    documents: docs.map((f, idx) => {
      const d = buildMediaObj(f, idx, 'document');
      return { src: d.src, title: d.caption, section: folder, order: idx + 1 };
    })
  };
}

fs.writeFileSync(
  path.join(projectAssetDir, 'media-manifest.json'),
  JSON.stringify({ project: data.title, generatedAt: new Date().toISOString(), items: manifestItems }, null, 2)
);

fs.writeFileSync(
  path.join(pageDir, 'manifest.js'),
  '/** Generated from showcase-content.txt, captions.json and showcase/ media. Run node projects/node-1/sync_node1.js to update. */\n' +
    'window.node1Data = ' +
    JSON.stringify(data, null, 2) +
    ';\n'
);

console.log(`Synced NODE 1 manifest: ${manifestItems.length} media item(s) across showcase/`);
