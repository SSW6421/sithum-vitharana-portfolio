/* Regenerate manifest.js from showcase-content.txt and media-manifest.json.
   Run: node projects/fpga-vga-arcade/sync_arcade.js */
const fs = require('fs');
const path = require('path');

const pageDir = __dirname;
const repoRoot = path.resolve(pageDir, '..', '..');
const projectsRoot = path.join(repoRoot, 'assets', 'images', 'projects');
const folderName = fs.readdirSync(projectsRoot).find((n) => /FPGA VGA Arcade/i.test(n) && !/Package/i.test(n));
if (!folderName) {
  console.error('Could not locate FPGA VGA Arcade folder under assets/images/projects');
  process.exit(1);
}
const assetDir = path.join(projectsRoot, folderName);
const relAssetBase = `../../assets/images/projects/${folderName}`;
const encodePath = (rel) => rel.split('/').map((s) => encodeURIComponent(s)).join('/');

const text = fs.readFileSync(path.join(assetDir, 'showcase-content.txt'), 'utf8');
const fields = {};
let key = null;
for (const line of text.split(/\r?\n/)) {
  if (/^\s*#/.test(line)) continue;
  const m = line.match(/^([A-Za-z][A-Za-z0-9 &-]*):\s*(.*)$/);
  if (m) { key = m[1].trim(); fields[key] = m[2]; }
  else if (key) fields[key] += '\n' + line;
}

const camel = (s) =>
  s.replace(/&/g, ' ').trim().split(/\s+/).map((v, i) => (i ? v[0].toUpperCase() + v.slice(1).toLowerCase() : v.toLowerCase())).join('');

const arrays = new Set(['Highlights', 'Features']);
const structures = new Set(['Implementation Results', 'Controls']);
const data = {};
for (const [k, v] of Object.entries(fields)) {
  const t = v.trim(), ck = camel(k);
  if (arrays.has(k)) data[ck] = t.split('\n').map((s) => s.replace(/^\s*-\s*/, '').trim()).filter(Boolean);
  else if (structures.has(k)) {
    data[ck] = t.split('\n').map((s) => s.replace(/^\s*-\s*/, '').trim()).filter(Boolean).map((s) => {
      const [title, ...rest] = s.split('|');
      return { title: title.trim(), description: rest.join('|').trim() };
    });
  } else if (k === 'Technologies') {
    data[ck] = t.split(',').map((s) => s.trim()).filter(Boolean);
  } else {
    data[ck] = t;
  }
}

const manifestJson = JSON.parse(fs.readFileSync(path.join(assetDir, 'media-manifest.json'), 'utf8'));
const toUrl = (f) => encodePath(`${relAssetBase}/${f}`);

data.media = {
  hero: manifestJson.hero ? { src: toUrl(manifestJson.hero.src), caption: manifestJson.hero.caption } : null,
  gallery: (manifestJson.gallery || []).map((g) => ({ src: toUrl(g.src), caption: g.caption })),
  video: manifestJson.video ? {
    src: toUrl(manifestJson.video.src),
    poster: manifestJson.video.poster ? toUrl(manifestJson.video.poster) : '',
    caption: manifestJson.video.caption
  } : null,
  architecture: manifestJson.architecture ? { src: toUrl(manifestJson.architecture.src), caption: manifestJson.architecture.caption } : null
};

const localZip = path.join(pageDir, 'downloads', 'basys3-vga-arcade-v1.0.0.zip');
data.localReleaseZip = fs.existsSync(localZip) ? 'downloads/basys3-vga-arcade-v1.0.0.zip' : '';
data.links = manifestJson.links || {};

fs.writeFileSync(
  path.join(pageDir, 'manifest.js'),
  '/** Generated from showcase-content.txt and media-manifest.json. Run node projects/fpga-vga-arcade/sync_arcade.js to update. */\n' +
    'window.fpgaArcadeData = ' + JSON.stringify(data, null, 2) + ';\n'
);
console.log('Generated projects/fpga-vga-arcade/manifest.js from', folderName);
