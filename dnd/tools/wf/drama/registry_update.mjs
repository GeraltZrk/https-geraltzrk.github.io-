// usage: node registry_update.mjs <registry index.js> <id> <card.json>
import fs from 'node:fs';
const [,, reg, id, cardFile] = process.argv;
let src = fs.readFileSync(reg, 'utf8');
const card = JSON.parse(fs.readFileSync(cardFile, 'utf8'));
const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\s*\n\s*/g, '') + "'";
const re = new RegExp(`  \\{\\n    id: '${id}'[\\s\\S]*?\\n  \\},`);
const m = src.match(re);
if (!m) { console.error('entry not found', id); process.exit(1); }
let e = m[0];
if (card.title) e = e.replace(/title: '(?:[^'\\]|\\.)*'/, () => 'title: ' + q(card.title));
if (Array.isArray(card.tags) && card.tags.length) e = e.replace(/tags: \[[^\]]*\]/, () => 'tags: [' + card.tags.map(q).join(', ') + ']');
if (card.art) e = e.replace(/art: '(?:[^'\\]|\\.)*'/, () => 'art: ' + q(card.art));
if (card.blurb) e = e.replace(/blurb: '(?:[^'\\]|\\.)*'/, () => 'blurb: ' + q(card.blurb));
fs.writeFileSync(reg, src.replace(m[0], () => e));
console.log('registry updated', id, card.title);
