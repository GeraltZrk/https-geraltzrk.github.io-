// Moving saves between devices and copies of the game: one text code (also used as the file) that holds every save.
// Nothing is written before the whole code has been read and checked, and a failed write puts everything back.
import * as State from '../core/state.js';
import { toBase64, fromBase64, checksum, deflate, inflate } from './pack.js';

const PREFIX = 'anbdnd.';               // same as LS_PREFIX in core/state.js
const BACKUP = PREFIX + 'importBackup';
const HEAD = 'ANBALL1';
export const MANUAL_SLOTS = ['1', '2', '3', '4', '5', '6'];
export const SLOTS = ['auto', ...MANUAL_SLOTS];
export const slotName = (s) => (s === 'auto' ? '自动存档' : `存档 ${s}`);

const store = () => { try { return window.localStorage || null; } catch (e) { return null; } };

let storageKnown = null;
/** Can this browser keep saves for this page? */
export function storageOk() {
  if (storageKnown !== null) return storageKnown;
  try { const s = store(); s.setItem(PREFIX + 'probe', '1'); storageKnown = s.getItem(PREFIX + 'probe') === '1'; s.removeItem(PREFIX + 'probe'); } catch (e) { storageKnown = false; }
  return storageKnown;
}

// ---- export ------------------------------------------------------------------------
/** Every save on this device. A running game goes in with its current state, even where the browser keeps nothing. */
export function collect(app) {
  const out = [];
  for (const slot of SLOTS) {
    const state = State.loadSlot(slot);
    const info = State.listSaves().find((s) => s.slot === slot) || {};
    if (state) out.push({ slot, when: info.when || 0, state: JSON.parse(State.serialise(state)) });
  }
  if (app && app.engine) {
    const now = { slot: 'auto', when: Date.now(), state: JSON.parse(State.serialise(app.engine.state)) };
    const i = out.findIndex((s) => s.slot === 'auto');
    if (i >= 0) out[i] = now; else out.unshift(now);
  }
  return out;
}

export async function exportAll(app) {
  const meta = State.loadMeta();
  const saves = collect(app);
  const json = JSON.stringify({ app: 'anbdnd', format: 1, when: Date.now(), saves, meta: { endings: meta.endings, codex: meta.codex } });
  const plain = new TextEncoder().encode(json);
  const small = await deflate(plain);
  const bytes = small || plain;
  return { count: saves.length, code: `${HEAD}:${small ? 'z' : 'p'}:${checksum(bytes)}:${toBase64(bytes)}` };
}

// ---- reading -----------------------------------------------------------------------
export class TransferError extends Error {}
const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const num = (v) => typeof v === 'number' && Number.isFinite(v);

/** Why a save cannot be used here, or null when it can. */
function stateProblem(app, st) {
  if (!isObj(st) || typeof st.scenario !== 'string' || !isObj(st.pc)) return '内容不完整';
  const sc = app.scenarios.find((s) => s.id === st.scenario);
  if (!sc) return '这个版本里没有它的剧本';
  if (typeof st.scene !== 'string' || typeof st.pc.name !== 'string' || !num(st.pc.level) || !num(st.pc.hp) || !num(st.pc.maxHp) || !num(st.gold)) return '内容不完整';
  if (!app.db.classes[st.pc.cls] || !app.db.races[st.pc.race]) return '主角的职业或种族在这个版本里不存在';
  if (!isObj(st.pc.abil) || !Array.isArray(st.party) || !Array.isArray(st.log)) return '内容不完整';
  for (const k of ['companions', 'inv', 'flags', 'vars', 'rep', 'world', 'quests', 'codex', 'visited']) if (!isObj(st[k])) return '内容不完整';
  return null;
}

/** Read a code or the contents of a save file. Throws TransferError with a message for the player. */
export async function read(app, text) {
  const src = String(text || '').replace(/[\s\u200b\ufeff]+/g, '');
  if (!src) throw new TransferError('还没有内容。先选一个存档文件，或者把存档码粘贴进来。');
  let data;
  const all = src.match(/ANBALL1:([zp]):([0-9a-f]{8}):([A-Za-z0-9+/=]*)/);
  if (all) {
    let bytes;
    try { bytes = fromBase64(all[3]); } catch (e) { throw new TransferError('存档码不完整，可能没有复制全。请回到原来的设备重新复制一次。'); }
    if (checksum(bytes) !== all[2]) throw new TransferError('存档码不完整，可能没有复制全。请回到原来的设备重新复制一次。');
    try { data = JSON.parse(new TextDecoder().decode(all[1] === 'z' ? await inflate(bytes) : bytes)); } catch (e) { throw new TransferError('存档码读不出来，内容已经损坏。'); }
  } else if (src.startsWith(HEAD.slice(0, 6))) {
    throw new TransferError('存档码不完整，可能没有复制全。请回到原来的设备重新复制一次。');
  } else {
    const one = State.importCode(src.startsWith('ANB1:') ? src : String(text).trim());
    if (!one) throw new TransferError('这不是本游戏的存档。请选用游戏导出的文件，或者粘贴以 ANB 开头的存档码。');
    data = Array.isArray(one.saves) ? one : { app: 'anbdnd', format: 1, saves: [{ slot: 'auto', when: 0, state: one }] };
  }
  if (!isObj(data) || data.app !== 'anbdnd' || !Array.isArray(data.saves)) throw new TransferError('这不是本游戏的存档。');
  if (data.format !== 1) throw new TransferError('这份存档来自更新的版本。请先更新这台设备上的游戏。');
  const saves = data.saves.slice(0, 20).map((s) => {
    const state = isObj(s) ? s.state : null;
    const problem = stateProblem(app, state);
    const slot = isObj(s) && SLOTS.includes(s.slot) ? s.slot : 'auto';
    return { slot, when: isObj(s) && num(s.when) ? s.when : 0, problem, state: problem ? null : State.migrate(state) };
  });
  const meta = isObj(data.meta) ? data.meta : {};
  if (!saves.length && !Object.keys(meta.endings || {}).length) throw new TransferError('这份文件里没有存档。');
  return { saves, meta };
}

export function describe(app, state, when) {
  const sc = app.scenarios.find((s) => s.id === state.scenario);
  const cls = app.db.classes[state.pc.cls];
  const d = when ? new Date(when) : null;
  const p = (n) => String(n).padStart(2, '0');
  return {
    who: `${state.pc.name}，${cls ? cls.name : ''} ${state.pc.level} 级`,
    where: `${sc ? `《${sc.title}》` : ''}${state.location ? ' ' + state.location : ''}`,
    when: d ? `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}` : '',
  };
}

/** What each slot holds now. */
export function current(app) {
  const list = State.listSaves();
  return Object.fromEntries(SLOTS.map((slot) => {
    const state = State.loadSlot(slot);
    const info = list.find((s) => s.slot === slot) || {};
    return [slot, state ? { state, when: info.when || 0, raw: State.serialise(state) } : null];
  }));
}

/** Default places: the same slot if it is free, else a free one, else nowhere until the player picks. Never an occupied one. */
export function suggest(app, incoming) {
  const now = current(app);
  const usable = app.engine ? MANUAL_SLOTS : SLOTS;    // a running game keeps writing the automatic slot
  const taken = new Set(SLOTS.filter((s) => now[s]));
  const plan = incoming.saves.map((s) => {
    if (s.problem) return 'skip';
    const raw = State.serialise(s.state);
    if (SLOTS.some((k) => now[k] && now[k].raw === raw)) return 'same';
    return null;
  });
  incoming.saves.forEach((s, i) => { if (plan[i] === null && usable.includes(s.slot) && !taken.has(s.slot)) { plan[i] = s.slot; taken.add(s.slot); } });
  incoming.saves.forEach((s, i) => { if (plan[i] === null) { const free = MANUAL_SLOTS.find((k) => !taken.has(k)); plan[i] = free || 'skip'; if (free) taken.add(free); } });
  return { plan, now, usable };
}

// ---- writing -----------------------------------------------------------------------
/** items: [{ slot, state, when }]. Writes all of them or none. */
export function apply(app, items, meta) {
  const s = store();
  if (!s || !storageOk()) throw new TransferError('这个浏览器不让本页保存内容，没法导入。');
  const keys = [...items.map((x) => PREFIX + 'save.' + x.slot), PREFIX + 'index', PREFIX + 'meta', BACKUP];
  const before = new Map(keys.map((k) => [k, s.getItem(k)]));
  try {
    if (items.length) {
      const list = State.listSaves();
      s.setItem(BACKUP, JSON.stringify({ when: Date.now(), slots: items.map((x) => ({ slot: x.slot, raw: before.get(PREFIX + 'save.' + x.slot), info: list.find((i) => i.slot === x.slot) || null })) }));
      const index = list.filter((i) => !items.some((x) => x.slot === i.slot));
      for (const x of items) {
        const st = x.state;
        const sc = app.scenarios.find((e) => e.id === st.scenario);
        const raw = State.serialise(st);
        s.setItem(PREFIX + 'save.' + x.slot, raw);
        if (s.getItem(PREFIX + 'save.' + x.slot) !== raw) throw new Error('not stored');
        index.push({ slot: x.slot, when: x.when || Date.now(), scenario: st.scenario, name: st.pc.name, level: st.pc.level, cls: st.pc.cls, race: st.pc.race, date: st.date, location: st.location, scene: st.scene, title: sc ? sc.title : '', ...(x.slot === 'auto' ? { auto: true } : {}) });
      }
      s.setItem(PREFIX + 'index', JSON.stringify(index));
    }
    const mine = State.loadMeta();
    for (const [k, v] of Object.entries(isObj(meta.endings) ? meta.endings : {})) if (!mine.endings[k] && isObj(v)) mine.endings[k] = { when: num(v.when) ? v.when : 0, cheats: !!v.cheats };
    for (const k of Object.keys(isObj(meta.codex) ? meta.codex : {})) mine.codex[k] = true;
    s.setItem(PREFIX + 'meta', JSON.stringify(mine));
    app.meta = mine;
  } catch (e) {
    for (const k of keys) if (before.get(k) === null) s.removeItem(k);
    for (const k of keys) if (before.get(k) !== null) s.setItem(k, before.get(k));
    throw new TransferError('浏览器给的空间不够，这次没有导入。原来的存档一个都没动。可以先删掉几个不要的存档再试。');
  }
}

export function lastImport() {
  try { const b = JSON.parse(store().getItem(BACKUP)); return b && Array.isArray(b.slots) ? b : null; } catch (e) { return null; }
}

/** Put the slots touched by the last import back to what they were. */
export function undoImport() {
  const b = lastImport();
  const s = store();
  if (!b) return false;
  const index = State.listSaves().filter((i) => !b.slots.some((x) => x.slot === i.slot));
  s.removeItem(BACKUP);
  for (const x of b.slots) {
    if (x.raw === null) s.removeItem(PREFIX + 'save.' + x.slot);
    else { s.setItem(PREFIX + 'save.' + x.slot, x.raw); if (x.info) index.push(x.info); }
  }
  s.setItem(PREFIX + 'index', JSON.stringify(index));
  return true;
}
