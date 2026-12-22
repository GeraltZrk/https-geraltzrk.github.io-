import { META } from './meta.js';
import { CODEX } from './codex.js';
import { ENEMIES } from './enemies.js';
import { ITEMS } from './items.js';
import { SCENES as P0 } from './prologues_a.js';
import { SCENES as P1 } from './prologues_b.js';
import { SCENES as P2 } from './act1_a.js';
import { SCENES as P3 } from './act1_b.js';
import { SCENES as P4 } from './act2_r1.js';
import { SCENES as P5 } from './act2_r2.js';
import { SCENES as P6 } from './act2_r3.js';
import { SCENES as P7 } from './act3_r1.js';
import { SCENES as P8 } from './act3_r2.js';
import { SCENES as P9 } from './act3_r3.js';
import { SCENES as P10 } from './rewrite_r1.js';
import { SCENES as P11 } from './rewrite_r2.js';
import { SCENES as P12 } from './rewrite_r3.js';
import { RECAP as R0 } from './recap_0.js';
import { RECAP as R1 } from './recap_1.js';
import { RECAP as R2 } from './recap_2.js';
import { RECAP as R3 } from './recap_3.js';

export default {
  ...META,
  codex: CODEX,
  items: ITEMS,
  enemies: ENEMIES,
  recap: { ...R0, ...R1, ...R2, ...R3 },
  scenes: {
    ...P0,
    ...P1,
    ...P2,
    ...P3,
    ...P4,
    ...P5,
    ...P6,
    ...P7,
    ...P8,
    ...P9,
    ...P10,
    ...P11,
    ...P12,
  },
};
