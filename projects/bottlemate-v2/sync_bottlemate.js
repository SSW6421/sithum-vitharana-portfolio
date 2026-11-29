/* Regenerate manifest.js from content.txt and the numbered media in this directory.
   Run: node sync_bottlemate.js (no dependencies). */
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const text = fs.readFileSync(path.join(dir, 'content.txt'), 'utf8');
const fields = {};
let key = null;
for (const line of text.split(/\r?\n/)) {
  if (/^\s*#/.test(line)) continue;
  const m = line.match(/^([A-Za-z][A-Za-z0-9 &-]*):\s*(.*)$/);
  if (m) { key = m[1]; fields[key] = m[2]; }
  else if (key) fields[key] += '\n' + line;
}
const camel = s => s.replace(/&/g,' ').trim().split(/\s+/).map((v,i) => i ? v[0].toUpperCase()+v.slice(1).toLowerCase() : v.toLowerCase()).join('');
const arrays = new Set(['Highlights','My Contributions List','Smart Base Features','Firmware Highlights','App Features','Product Experience Items']);
const structures = new Set(['Hardware Subsections','Team Members','Firmware Timeline','Smart Base Interfaces']);
const data = {};
for (const [k,v] of Object.entries(fields)) {
  const t = v.trim(), ck = camel(k);
  if (arrays.has(k)) data[ck] = t.split('\n').map(s=>s.replace(/^\s*-\s*/, '').trim()).filter(Boolean);
  else if (structures.has(k)) data[ck] = t.split('\n').map(s=>s.replace(/^\s*-\s*/, '').trim()).filter(Boolean).map(s=>{const [title,...rest]=s.split('|');return {title:title.trim(),description:rest.join('|').trim()};});
  else if (k==='OLED Captions') data.oledCaptions = Object.fromEntries(t.split('\n').filter(s=>/^\d+:/.test(s)).map(s=>[s.split(':')[0],s.substring(s.indexOf(':')+1).trim()]));
  else if (['Technologies','App Technologies','Tags'].includes(k)) data[ck] = t.split(',').map(s=>s.trim()).filter(Boolean);
  else data[ck] = t;
}
// Retain the existing data schema; the acronym field is handled explicitly above.
data.coverImage = fs.existsSync(path.join(dir,'1.jpg')) ? '1.jpg' : '';
const capsPath = path.join(dir,'captions.json');
const caps = fs.existsSync(capsPath) ? JSON.parse(fs.readFileSync(capsPath,'utf8')) : {};
const folders = ['hero','evaluation','smart-base','oled-interface','hardware','mechanical','firmware','app-light','app-dark','packaging','website','team','documents'];
data.media = {};
for (const folder of folders) {
  const d = path.join(dir,folder);
  const entries = fs.existsSync(d) ? fs.readdirSync(d).filter(f=>fs.statSync(path.join(d,f)).isFile()).sort((a,b)=>a.localeCompare(b,undefined,{numeric:true})) : [];
  const imgs=entries.filter(f=>/\.(jpe?g|png|webp|gif|svg)$/i.test(f)&&!/-poster\./i.test(f));
  const vids=entries.filter(f=>/\.mp4$/i.test(f));
  const docs=entries.filter(f=>/\.pdf$/i.test(f));
  const obj = f=>({src:folder+'/'+f,caption:caps[folder+'/'+f] || (folder==='oled-interface' ? (data.oledCaptions||{})[path.parse(f).name] : '') || path.parse(f).name.replace(/[-_]/g,' ')});
  data.media[folder] = {images:imgs.map(obj), videos:vids.map(f=>{const v=obj(f);const poster=path.parse(f).name+'-poster.jpg';if(entries.includes(poster))v.poster=folder+'/'+poster;return v;}), documents:docs.map(f=>({src:folder+'/'+f,title:caps[folder+'/'+f]||path.parse(f).name.replace(/[-_]/g,' ')}))};
}
fs.writeFileSync(path.join(dir,'manifest.js'),'/** Generated from content.txt and captions.json. Run node sync_bottlemate.js to update. */\nwindow.bottleMateData = '+JSON.stringify(data,null,2)+';\n');
console.log('Generated manifest.js');
