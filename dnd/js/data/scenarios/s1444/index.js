// Assembles the s1444 campaign bundle from its parts (see docs/CONTENT_GUIDE.md §0).
import { META } from './meta.js';
import { CODEX } from './codex.js';
import { ENEMIES } from './enemies.js';
import { ITEMS } from './items.js';
import { SCENES as PROLOGUES_A } from './prologues_a.js';
import { SCENES as PROLOGUES_B } from './prologues_b.js';
import { SCENES as ACT1 } from './act1.js';
import { SCENES as ACT2 } from './act2.js';
import { SCENES as ACT3 } from './act3.js';
import { SCENES as ACT4 } from './act4.js';
import { SCENES as FINALE } from './finale.js';
import { SCENES as REWRITE_MORTAL } from './rewrite_mortal.js';
import { SCENES as REWRITE_GOD } from './rewrite_god.js';

export default {
  ...META,
  codex: CODEX,
  enemies: ENEMIES,
  items: ITEMS,
  scenes: { ...PROLOGUES_A, ...PROLOGUES_B, ...ACT1, ...ACT2, ...ACT3, ...ACT4, ...FINALE, ...REWRITE_MORTAL, ...REWRITE_GOD },
};
