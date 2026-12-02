// Print every id a campaign may refer to (races, classes, backgrounds, shared enemies and items, portrait keys)
// as a Markdown reference. Used to refresh docs/collab/IDS.md:
//
//   node tools/list-ids.mjs > docs/collab/IDS.md
import { DB } from '../js/data/index.js';
import { ART } from '../js/data/art.js';

const out = [];
const p = (s = '') => out.push(s);
const tags = (x) => (x.tags && x.tags.length ? `　标签：${x.tags.map((t) => '`is.' + t + '`').join(' ')}` : '');
p('# 数据 id 速查');
p();
p('这份清单由 `node tools/list-ids.mjs` 生成，列出剧本里可以引用的现成 id。字段的含义见 `dnd/docs/DATA_GUIDE.md`，插图的 key 见 `dnd/docs/ART_GUIDE.md`。剧本自己新加的敌人和物品写在大纲第 16 节，由主控放进该剧本的 `enemies.js` 和 `items.js`。');
p();
p('条件里这样用：`race == \'elf\'`、`subrace == \'sun_elf\'`、`class in [\'wizard\',\'sorcerer\']`、`bg == \'noble\'`、`is.caster`。');
p();
p(`## 种族（${Object.keys(DB.races).length} 个）`);
p();
p('| id | 名字 | 亚种（id 名字） | 标签 |');
p('|---|---|---|---|');
for (const r of Object.values(DB.races)) {
  const subs = (r.subraces || []).map((s) => `\`${s.id}\` ${s.name}`).join('，') || '无';
  p(`| \`${r.id}\` | ${r.name} | ${subs} | ${(r.tags || []).map((t) => '`is.' + t + '`').join(' ')} |`);
}
p();
p(`## 职业（${Object.keys(DB.classes).length} 个）`);
p();
p('| id | 名字 | 子职（id 名字） | 标签 |');
p('|---|---|---|---|');
for (const c of Object.values(DB.classes)) {
  const subs = (c.subclasses || []).map((s) => `\`${s.id}\` ${s.name}`).join('，') || '无';
  p(`| \`${c.id}\` | ${c.name} | ${subs} | ${(c.tags || []).map((t) => '`is.' + t + '`').join(' ')} |`);
}
p();
p(`## 背景（${Object.keys(DB.backgrounds).length} 个）`);
p();
p(Object.values(DB.backgrounds).map((b) => `\`${b.id}\` ${b.name}${b.tags && b.tags.length ? '（' + b.tags.map((t) => '`is.' + t + '`').join(' ') + '）' : ''}`).join('，'));
p();
const enemies = Object.values(DB.enemies).filter((e) => e && e.id);
p(`## 通用敌人（${enemies.length} 个，按等级）`);
p();
p('战斗里的敌人等级要和队伍相当。队伍等级见该剧本 `plan.json` 的 `levels`。');
p();
const byLevel = {};
for (const e of enemies) (byLevel[e.level ?? '?'] ||= []).push(e);
for (const lv of Object.keys(byLevel).sort((a, b) => Number(a) - Number(b))) {
  p(`- **${lv} 级**：${byLevel[lv].map((e) => `\`${e.id}\` ${e.name}`).join('，')}`);
}
p();
const items = Object.values(DB.items).filter((i) => i && i.id);
const kind = (i) => (i.weapon ? '武器' : i.armor ? '护甲' : i.shield ? '盾' : i.consumable || i.use ? '消耗品' : i.slot ? '饰品和杂项装备' : '其他');
p(`## 通用物品（${items.length} 个）`);
p();
const byKind = {};
for (const i of items) (byKind[kind(i)] ||= []).push(i);
for (const k of Object.keys(byKind)) p(`- **${k}**：${byKind[k].map((i) => `\`${i.id}\` ${i.name}`).join('，')}`);
p();
const ports = Object.entries(ART.portraits).filter(([, v]) => !v.npc);
const sets = {};
for (const [key, v] of ports) (sets[v.race || key.split('_')[0]] ||= []).push(key);
p(`## 头像（${ports.length} 张）`);
p();
p('多数头像的 key 是 `<图集>_<角色>`，女性在后面加 `_f`，例如 `sun_elf_court_mage` 和 `sun_elf_court_mage_f`。下表每个图集列出有哪些角色，标“有女”的另有 `_f` 版本。有的图集不照这个规则，表里直接给出完整的 key，照抄就行。准确的清单在 `dnd/js/data/art.js` 的 `ART.portraits`。');
p();
for (const [race, keys] of Object.entries(sets)) {
  if (!keys.every((k) => k.startsWith(race + '_'))) {
    p(`- \`${race}\`（不照规则，下面是完整的 key）：${keys.map((k) => '`' + k + '`').join('、')}`);
    continue;
  }
  const merged = {};
  for (const k of keys) { const role = k.slice(race.length + 1); const base = role.replace(/_f$/, ''); merged[base] = merged[base] || role.endsWith('_f'); }
  p(`- \`${race}\`：${Object.entries(merged).map(([r, f]) => r + (f ? '（有女）' : '')).join('、')}`);
}
console.log(out.join('\n'));
