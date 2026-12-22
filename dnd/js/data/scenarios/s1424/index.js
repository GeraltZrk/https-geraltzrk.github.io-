// Assembles the s1424 campaign bundle from its parts (see docs/CONTENT_GUIDE.md §0).
import { META } from './meta.js';
import { CODEX } from './codex.js';
import { ENEMIES } from './enemies.js';
import { ITEMS } from './items.js';
import { SCENES as PROLOGUES_A } from './prologues_a.js';
import { SCENES as PROLOGUES_B } from './prologues_b.js';
import { SCENES as ACT1_A } from './act1_a.js';
import { SCENES as ACT1_B } from './act1_b.js';
import { SCENES as ACT2_R1 } from './act2_r1.js';
import { SCENES as ACT2_R2 } from './act2_r2.js';
import { SCENES as ACT2_R3 } from './act2_r3.js';
import { SCENES as ACT3_R1 } from './act3_r1.js';
import { SCENES as ACT3_R2 } from './act3_r2.js';
import { SCENES as ACT3_R3 } from './act3_r3.js';
import { SCENES as REWRITE_R1 } from './rewrite_r1.js';
import { SCENES as REWRITE_R2 } from './rewrite_r2.js';
import { SCENES as REWRITE_R3 } from './rewrite_r3.js';
import { RECAP as R0 } from './recap_0.js';
import { RECAP as R1 } from './recap_1.js';
import { RECAP as R2 } from './recap_2.js';
import { RECAP as R3 } from './recap_3.js';

export default {
  ...META,
  codex: CODEX,
  enemies: ENEMIES,
  items: ITEMS,
  recap: { ...R0, ...R1, ...R2, ...R3 },
  scenes: {
    ...PROLOGUES_A,
    ...PROLOGUES_B,
    ...ACT1_A,
    ...ACT1_B,
    ...ACT2_R1,
    ...ACT2_R2,
    ...ACT2_R3,
    ...ACT3_R1,
    ...ACT3_R2,
    ...ACT3_R3,
    ...REWRITE_R1,
    ...REWRITE_R2,
    ...REWRITE_R3,
  },
};
