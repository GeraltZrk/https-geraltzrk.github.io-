// Unit test of js/offline/pack.js against Node's own zlib.
import zlib from 'node:zlib';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { inflateSync, inflate, deflate, toBase64, fromBase64 } from '../js/offline/pack.js';

const same = (a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)) === 0;
const art = fs.readFileSync(new URL('../js/data/art.js', import.meta.url));
const zh = fs.readFileSync(new URL('../js/data/scenarios/index.js', import.meta.url));
const inputs = { empty: Buffer.alloc(0), one: Buffer.from('a'), art, zh, random: crypto.randomBytes(200000), zeros: Buffer.alloc(300000), mixed: Buffer.concat([art, crypto.randomBytes(70000), zh]) };
let bad = 0;
for (const [name, buf] of Object.entries(inputs)) {
  for (const opt of [{ level: 0 }, { level: 1 }, { level: 9 }, { strategy: zlib.constants.Z_FIXED }, { strategy: zlib.constants.Z_HUFFMAN_ONLY }]) {
    try { if (!same(inflateSync(new Uint8Array(zlib.deflateRawSync(buf, opt))), buf)) throw new Error('different'); } catch (e) { bad++; console.log('FAIL', name, JSON.stringify(opt), e.message); }
  }
  const z = await deflate(new Uint8Array(buf));
  if (!same(await inflate(z), buf) || !same(inflateSync(z), buf) || !same(fromBase64(toBase64(z)), z)) { bad++; console.log('FAIL round trip', name); }
}
let threw = false;
try { inflateSync(new Uint8Array(zlib.deflateRawSync(art)).slice(0, 3000)); } catch { threw = true; }
if (!threw) { bad++; console.log('FAIL cut data not noticed'); }
console.log(bad ? `${bad} failed` : 'pack: all ok');
process.exitCode = bad ? 1 : 0;
