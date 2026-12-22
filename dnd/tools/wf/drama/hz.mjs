import { pathToFileURL } from 'url';
const m = await import(pathToFileURL(process.argv[2]).href);
const SC = m.SCENES || m.default || {};
const han = s => (s.match(/[一-鿿]/g) || []).length;
const rows = [];
for (const [id, s] of Object.entries(SC)) { let n = 0; const w = o => { if (typeof o === 'string') n += han(o); else if (Array.isArray(o)) o.forEach(w); else if (o && typeof o === 'object') Object.values(o).forEach(w); }; w(s); rows.push([id, n]); }
const tot = rows.reduce((a, r) => a + r[1], 0);
console.log(`scenes=${rows.length} hanzi=${tot} avg=${Math.round(tot / Math.max(1, rows.length))} required>=${rows.length * 850}`);
console.log('shortest: ' + rows.sort((a, b) => a[1] - b[1]).slice(0, 8).map(r => r.join('=')).join(' '));
