// Bytes and text: base64, a checksum, and deflate/inflate with a plain-script inflate for browsers without DecompressionStream.

export function toBase64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

export function fromBase64(text) {
  const bin = atob(text);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** FNV-1a, eight hex digits. Catches codes that were cut short or altered on the way. */
export function checksum(bytes) {
  let x = 0x811c9dc5;
  for (let i = 0; i < bytes.length; i++) { x ^= bytes[i]; x = Math.imul(x, 0x01000193); }
  return (x >>> 0).toString(16).padStart(8, '0');
}

async function pipe(bytes, stream) {
  const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
  return new Uint8Array(await res.arrayBuffer());
}

/** Raw deflate, or null when the browser cannot compress. */
export async function deflate(bytes) {
  try { return await pipe(bytes, new CompressionStream('deflate-raw')); } catch (e) { return null; }
}

export async function inflate(bytes) {
  if (typeof DecompressionStream !== 'undefined') {
    let ds = null;
    try { ds = new DecompressionStream('deflate-raw'); } catch (e) { /* older browsers know gzip only */ }
    if (ds) return pipe(bytes, ds);
  }
  return inflateSync(bytes);
}

const LEN_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
const LEN_BITS = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
const DIST_BASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
const DIST_BITS = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
const ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

/** Lookup table indexed by the next `max` bits (least significant first): value << 4 | code length. */
function table(lengths) {
  let max = 0;
  const count = new Uint16Array(16);
  for (const l of lengths) { count[l]++; if (l > max) max = l; }
  count[0] = 0;
  const next = new Uint16Array(17);
  for (let l = 1; l <= 15; l++) next[l + 1] = (next[l] + count[l]) << 1;
  const t = new Uint16Array(1 << max);
  for (let sym = 0; sym < lengths.length; sym++) {
    const l = lengths[sym];
    if (!l) continue;
    let code = next[l]++;
    let rev = 0;
    for (let i = 0; i < l; i++) { rev = (rev << 1) | (code & 1); code >>= 1; }
    for (let i = rev; i < t.length; i += 1 << l) t[i] = (sym << 4) | l;
  }
  return { t, max };
}

let fixed = null;
function fixedTables() {
  if (!fixed) {
    const l = new Uint8Array(288);
    l.fill(8, 0, 144); l.fill(9, 144, 256); l.fill(7, 256, 280); l.fill(8, 280, 288);
    fixed = [table(l), table(new Uint8Array(30).fill(5))];
  }
  return fixed;
}

/** Raw inflate in plain script. */
export function inflateSync(src) {
  let out = new Uint8Array(Math.max(1024, src.length * 4));
  let o = 0, p = 0, buf = 0, n = 0;
  const bad = () => { throw new Error('compressed data is damaged'); };
  const need = (k) => { while (n < k) { if (p >= src.length + 4) bad(); buf |= (src[p++] || 0) << n; n += 8; } };
  const bits = (k) => { if (!k) return 0; need(k); const v = buf & ((1 << k) - 1); buf >>>= k; n -= k; return v; };
  const symbol = (tb) => { need(tb.max); const e = tb.t[buf & ((1 << tb.max) - 1)]; const l = e & 15; if (!l) bad(); buf >>>= l; n -= l; return e >> 4; };
  const room = (k) => { if (o + k > out.length) { const b = new Uint8Array(Math.max(out.length * 2, o + k)); b.set(out.subarray(0, o)); out = b; } };
  let last = 0;
  while (!last) {
    last = bits(1);
    const type = bits(2);
    if (type === 0) {
      buf = 0; p -= n >> 3; n = 0;
      const len = src[p] | (src[p + 1] << 8);
      p += 4;
      if (p + len > src.length) bad();
      room(len);
      out.set(src.subarray(p, p + len), o);
      p += len; o += len;
      continue;
    }
    let lit, dist;
    if (type === 1) [lit, dist] = fixedTables();
    else if (type === 2) {
      const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4;
      const cl = new Uint8Array(19);
      for (let i = 0; i < hc; i++) cl[ORDER[i]] = bits(3);
      const ct = table(cl);
      const ls = new Uint8Array(hl + hd);
      for (let i = 0; i < ls.length;) {
        const s = symbol(ct);
        if (s < 16) { ls[i++] = s; continue; }
        const v = s === 16 ? (i ? ls[i - 1] : bad()) : 0;
        let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7);
        if (i + r > ls.length) bad();
        while (r--) ls[i++] = v;
      }
      lit = table(ls.subarray(0, hl));
      dist = table(ls.subarray(hl));
    } else bad();
    for (;;) {
      const s = symbol(lit);
      if (s === 256) break;
      if (s < 256) { if (o === out.length) room(1); out[o++] = s; continue; }
      if (s > 285) bad();
      const len = LEN_BASE[s - 257] + bits(LEN_BITS[s - 257]);
      const d = symbol(dist);
      if (d > 29) bad();
      const back = DIST_BASE[d] + bits(DIST_BITS[d]);
      if (back > o) bad();
      room(len);
      for (let i = 0; i < len; i++, o++) out[o] = out[o - back];
    }
  }
  return out.slice(0, o);
}
