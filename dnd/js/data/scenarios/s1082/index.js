// Assembles the s1082 campaign bundle from its parts (see docs/CONTENT_GUIDE.md §0).
import { META } from './meta.js';
import { CODEX } from './codex.js';
import { ENEMIES } from './enemies.js';
import { ITEMS } from './items.js';
import { SCENES as P0 } from './prologues.js';
import { SCENES as P1 } from './act1.js';
import { SCENES as P2 } from './act2_c.js';
import { SCENES as P3 } from './act2_w.js';
import { SCENES as P4 } from './act2_h.js';
import { SCENES as P5 } from './act3_c.js';
import { SCENES as P6 } from './act3_w.js';
import { SCENES as P7 } from './act3_h.js';
import { SCENES as P8 } from './rewrite_mortal.js';
import { SCENES as P9 } from './rewrite_god.js';

export default {
  ...META,
  codex: CODEX,
  enemies: ENEMIES,
  items: ITEMS,
  scenes: { ...P0, ...P1, ...P2, ...P3, ...P4, ...P5, ...P6, ...P7, ...P8, ...P9 },
};
