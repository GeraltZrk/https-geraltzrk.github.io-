// s1447《盟主》/ enemies.js：本剧本专用的敌人和友军（清单见 ROUTES.md 第 8.1 节）。格式见 docs/DATA_GUIDE.md。
// 血量按场次用 hpMult 调。只当友军用的写在最后一段，desc 以“友军”开头。
// 沿用的现成敌人不在这里：hobgoblin_legionary（正文叫“步军老兵”）、hobgoblin_banneret（旗官）、
// harimari_duelist、goblin_skirmisher、village_militia、crossbowman。
const S = (str, dex, con, int, wis, cha) => ({ str, dex, con, int, wis, cha });

export const ENEMIES = {
  command_footman: {
    id: 'command_footman', name: '步军什卒', en: 'Command Footman', type: 'humanoid', level: 2,
    desc: '命令秩序的普通步兵，持盾和矛，穿铁片甲。十个人编成一什，进退都听队正的哨子，身边的人倒了就由后排补上。',
    hp: 16, ac: 14, init: 1, saves: S(2, 1, 2, 0, 1, -1), xp: 50, ai: 'brute',
    traits: { packTactics: true },
    attacks: [
      { name: '矛刺', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 3 },
      { name: '盾墙', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}把盾沿搭上了旁边那面盾。' },
    ],
  },
  command_recruit: {
    id: 'command_recruit', name: '步军什卒', en: 'Command Recruit', type: 'humanoid', level: 1,
    desc: '命令秩序的新兵，铁片甲大了一号，矛端得很直。他还没有离开过队正的哨子，一个人落单就慌。',
    hp: 11, ac: 13, init: 0, saves: S(1, 1, 1, 0, 0, -1), xp: 25, ai: 'brute',
    attacks: [
      { name: '矛刺', hit: 3, dmg: '1d6+1', type: 'piercing', weight: 3 },
    ],
  },
  command_sergeant: {
    id: 'command_sergeant', name: '队正', en: 'Band Sergeant', type: 'humanoid', level: 3,
    desc: '管三个什的军士，腰上挂着一只铜哨。他吹一声，手下三十个人就换一个阵。',
    hp: 30, ac: 15, init: 1, saves: S(3, 1, 3, 1, 2, 1), xp: 100, ai: 'cunning',
    traits: { packTactics: true }, condImmune: ['frightened'],
    attacks: [
      { name: '横刀', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '吹哨换阵', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '铜哨响了两声，{name}身边的人同时往前上了一步。' },
    ],
  },
  command_scout: {
    id: 'command_scout', name: '狼令斥候', en: 'Wolf Command Scout', type: 'humanoid', level: 2,
    desc: '狼令的探子，轻装，牵着座狼探路，随身带着绳尺和画了一半的地图。他们的差事是看清楚了回去报告，不是打仗。',
    hp: 14, ac: 13, init: 3, saves: S(0, 3, 1, 1, 2, 0), xp: 50, ai: 'cunning',
    attacks: [
      { name: '短弓', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 3 },
      { name: '绊索', hit: 4, dmg: '1d4+1', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 11 } }, weight: 2, text: '{name}把一截绳子甩到了对手的脚下。' },
    ],
  },
  worg: {
    id: 'worg', name: '座狼', en: 'Worg', type: 'beast', level: 2,
    desc: '大地精的坐骑，比狼大一圈，肩高到人的胸口。它们成群行动，先把人扑倒，再下口。',
    hp: 22, ac: 13, init: 2, saves: S(3, 2, 2, -3, 1, -2), xp: 50, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '撕咬', hit: 4, dmg: '2d4+2', type: 'piercing', weight: 3 },
      { name: '扑倒', hit: 4, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 11 } }, weight: 2, text: '{name}整个身子撞了过来。' },
    ],
  },
  worg_rider: {
    id: 'worg_rider', name: '狼骑', en: 'Worg Rider', type: 'humanoid', level: 4,
    desc: '骑座狼的大地精骑军。他们不同人缠斗，从侧翼冲进来刺一枪就走，绕一圈再回来。',
    hp: 34, ac: 14, init: 3, saves: S(3, 3, 3, 0, 1, 0), xp: 150, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '骑枪冲刺', hit: 5, dmg: '1d10+3', type: 'piercing', extra: { dmg: '1d6', type: 'piercing' }, uses: 1, weight: 6, text: '{name}伏在座狼背上，平端骑枪冲了过来。' },
      { name: '弯刀', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '座狼撕咬', hit: 5, dmg: '1d6+3', type: 'piercing', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 12 } }, weight: 2 },
    ],
  },
  boar_rider: {
    id: 'boar_rider', name: '猪骑', en: 'Boar Rider', type: 'humanoid', level: 5,
    desc: '猪令的重骑，人和战猪都披铁甲。他们只做一件事：对着阵线最厚的地方撞进去。',
    hp: 58, ac: 16, init: 0, saves: S(5, 0, 4, 0, 1, 0), xp: 250, ai: 'brute',
    traits: { packTactics: true }, condImmune: ['frightened'],
    attacks: [
      { name: '长柄斧', hit: 6, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3 },
      { name: '冲撞', dmg: '2d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, text: '{name}压低身子，战猪朝人堆里撞了过来。' },
    ],
  },
  sunyanin_sapper: {
    id: 'sunyanin_sapper', name: '工兵', en: 'Sunyanin Sapper', type: 'humanoid', level: 3,
    desc: '工兵营的兵，多半是女兵，背着绳尺、镐和火油罐。筑堤、架砲、挖壕都是她们的事，打起来也不退。',
    hp: 26, ac: 13, init: 1, saves: S(3, 1, 3, 2, 1, 0), xp: 100, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '镐击', hit: 5, dmg: '1d8+3', type: 'piercing', weight: 3 },
      { name: '火油罐', dmg: '2d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 12, half: true } }, recharge: 5, minRound: 2, text: '{name}点着了罐口的布条，把罐子扔了过来。' },
    ],
  },
  chained_mage: {
    id: 'chained_mage', name: '戴镣法师', en: 'Chained Mage', type: 'humanoid', level: 5,
    desc: '大地精把会法术的人都叫作萨满，用黑魔晶打的镣铐锁着。上阵时解开一环，身后站着拿钥匙的兵。镣环一合上，法术就放不出来。',
    hp: 32, ac: 12, init: 1, saves: S(-1, 1, 1, 3, 2, 2), xp: 250, ai: 'caster',
    attacks: [
      { name: '火焰喷流', dmg: '4d6', type: 'fire', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 4, text: '看守松开了一环镣，{name}抬起了手。' },
      { name: '火星', hit: 6, dmg: '2d6+2', type: 'fire', weight: 2 },
      { name: '镣环', hit: 3, dmg: '1d4', type: 'bludgeoning', weight: 2, text: '看守把镣环合上了。{name}只能抡起手上的铁链。' },
    ],
  },
  wudik_archer: {
    id: 'wudik_archer', name: '舞镝门弓手', en: 'Wudikmen Archer', type: 'humanoid', level: 4,
    desc: '舞镝门修正矢道的弓手，掌门尚真的人。他们从不抢着放箭，瞄准了才撒手。',
    hp: 30, ac: 14, init: 3, saves: S(1, 4, 2, 1, 3, 0), xp: 150, ai: 'cunning',
    attacks: [
      { name: '连珠箭', hit: 6, dmg: '1d8+3', type: 'piercing', multi: 2, weight: 3 },
      { name: '瞄准', buff: { cond: 'focused', turns: 2 }, recharge: 5, text: '{name}把弓拉满，停住了。' },
      { name: '透甲箭', hit: 7, dmg: '2d8+3', type: 'piercing', recharge: 5, minRound: 2 },
    ],
  },
  bloodsong_reaver: {
    id: 'bloodsong_reaver', name: '血歌掠兵', en: 'Bloodsong Reaver', type: 'humanoid', level: 2,
    desc: '血歌氏族的棕皮兽人。他们是命令秩序的奴兵，每一仗都被派去打头阵，活下来的才有饭吃。',
    hp: 18, ac: 12, init: 1, saves: S(3, 1, 2, -1, 0, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '重斧', hit: 4, dmg: '1d10+2', type: 'slashing', weight: 3 },
      { name: '不要命', buff: { cond: 'reckless', turns: 2 }, uses: 1, text: '{name}把盾扔了，两手握住斧柄。' },
    ],
  },
  bloodsong_champion: {
    id: 'bloodsong_champion', name: '血歌先登', en: 'Bloodsong First-Over', type: 'humanoid', level: 6,
    desc: '血歌氏族里每次第一个上墙的勇士，两手各提一把斧。他敬重打得好的对手，也盼着死在这样的人手里。',
    hp: 120, ac: 15, init: 2, saves: S(6, 2, 5, 0, 2, 2), xp: 900, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '双斧连击', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '撞开', dmg: '2d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, minRound: 2, text: '{name}低下肩膀，朝人堆里撞了过来。' },
      { name: '战吼', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '{name}吼了一声，后面的兽人跟着吼了起来。' },
    ],
  },
  command_guard: {
    id: 'command_guard', name: '亲军甲士', en: 'Ninyu Guardsman', type: 'humanoid', level: 7,
    desc: '大元帅亲军的重甲兵，使长戟，腰上挂着寇拉希的粉囊。寇拉希是黑魔晶，粉末撒开，法术和外放的气都使不出来。',
    hp: 84, ac: 17, init: 1, saves: S(6, 1, 5, 1, 3, 1), xp: 600, ai: 'cunning',
    traits: { packTactics: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '重戟', hit: 7, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '撒寇拉希粉', dmg: '1d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 15, half: true } }, apply: { cond: 'weakened', turns: 2, save: { abil: 'con', dc: 15 } }, recharge: 5, minRound: 2, text: '{name}扯开粉囊，一把黑灰迎面撒了过来。' },
    ],
  },

  // ---- 友军
  chai_woodcutter: {
    id: 'chai_woodcutter', name: '柴门弟子', en: 'Chaimen Woodcutter', type: 'humanoid', level: 2,
    desc: '斧柯山柴门的弟子，使一把樵斧。他们没有同人交过几次手，可是每天劈一千斧，耐打，也站得住。',
    hp: 22, ac: 13, init: 0, saves: S(3, 0, 3, 0, 1, 0), xp: 50, ai: 'brute',
    attacks: [
      { name: '劈砍', hit: 4, dmg: '1d8+2', type: 'slashing', weight: 3 },
      { name: '顶住', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}横过斧柄，挡在了旁边的人身前。' },
    ],
  },
  xia_disciple: {
    id: 'xia_disciple', name: '各派弟子', en: 'Xia Disciple', type: 'humanoid', level: 3,
    desc: '八派里随便哪一派的弟子，兵器各不相同。一对一很少吃亏，不肯跟别派的人并肩站着打。',
    hp: 26, ac: 14, init: 3, saves: S(2, 3, 2, 0, 2, 0), xp: 75, ai: 'cunning',
    attacks: [
      { name: '快击', hit: 5, dmg: '1d6+3', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '闪身', buff: { cond: 'blurred', turns: 2 }, uses: 1, text: '{name}脚下一错，人已经不在原地。' },
    ],
  },
  sir_veteran: {
    id: 'sir_veteran', name: '室利老兵', en: 'Sir Veteran', type: 'humanoid', level: 3,
    desc: '北方之乱里活下来的室利步兵，持盾和短矛。他们同大地精打了两年，知道队列不能散。',
    hp: 28, ac: 15, init: 0, saves: S(3, 1, 3, 0, 1, 0), xp: 75, ai: 'brute',
    attacks: [
      { name: '矛刺', hit: 5, dmg: '1d8+2', type: 'piercing', weight: 3 },
      { name: '盾列', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}喊了一声口令，几面盾并到了一起。' },
    ],
  },
  // ---- 两位元帅。莫古翁共三套：moguwon_stick（序章末）、moguwon（面对面）、moguwon_seated（坐在石蒲团上）。
  moguwon: {
    id: 'moguwon', name: '莫古翁·狼裔', en: 'Moguwon Wolfborn', type: 'humanoid', level: 10,
    desc: '命令秩序的大元帅，大地精，瘦，不高，右手比左手粗一圈。他每天早上劈一百斧柴，第三下总是歪的。他从不骂人，打人的时候像在教徒弟。',
    hp: 220, ac: 18, init: 3, saves: S(7, 4, 7, 5, 6, 5), xp: 5000, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '劈柴', hit: 9, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '第三下', hit: 10, dmg: '4d10+5', type: 'slashing', recharge: 5, minRound: 3, weight: 8, text: '{name}的第三下歪着劈了下来：“看清楚，歪的也能砍死人。”' },
      { name: '记得交学费', hit: 9, dmg: '1d8+5', type: 'bludgeoning', apply: { cond: 'weakened', turns: 2, save: { abil: 'str', dc: 16 } }, weight: 2, text: '{name}拿斧背在对手的手腕上敲了一下，兵器掉在地上：“捡起来。学费记着。”' },
      { name: '肩膀一顶', hit: 9, dmg: '2d6+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 16 } }, recharge: 5, minRound: 2, text: '{name}矮身抢进一步，肩膀顶住了对手的胸口。' },
      { name: '一步不退', buff: { cond: 'shielded', turns: 2 }, uses: 1, text: '{name}把斧子横在身前，两只脚像钉在了地上。' },
    ],
  },
  kitokan: {
    id: 'kitokan', name: '基托坎·猪裔', en: 'Kitokan Boarborn', type: 'humanoid', level: 9,
    desc: '猪令的元帅，五十岁，大嗓门，爱吃，记仇，把战利品全挂在身上。广室城是他攻破的。他嘴里嚼着东西也能跟你打。',
    hp: 230, ac: 18, init: 1, saves: S(8, 1, 7, 2, 4, 3), xp: 3600, ai: 'brute',
    traits: { boss: true, packTactics: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '长柄斧', hit: 8, dmg: '2d10+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '战猪冲撞', dmg: '3d8', type: 'bludgeoning', aoe: { save: { abil: 'str', dc: 16, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, recharge: 5, minRound: 2, text: '{name}伏低身子，披甲的战猪直撞过来。' },
      { name: '肉汤里也有骨头', heal: '6d8+10', uses: 1, minRound: 2, weight: 12, text: '{name}抄起汤碗灌了一大口，连骨头一起嚼了，抹抹嘴接着打。' },
      { name: '帅哨', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '{name}吹了一声长哨，身后的兵一齐往前压了一步。' },
    ],
  },
  // 单打独斗用的两套：伤害照一个人扛得住的来，血也只有一个人砍得完的量。
  kitokan_solo: {
    id: 'kitokan_solo', name: '基托坎·猪裔', en: 'Kitokan, Alone at Table', type: 'humanoid', level: 7,
    desc: '猪令的元帅，五十岁，饭吃到一半，战猪不在帐里，身边也没有人敢上来帮他。他嘴里嚼着东西也能跟你打。',
    hp: 66, ac: 15, init: 1, saves: S(7, 1, 6, 2, 3, 3), xp: 1200, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '长柄斧', hit: 6, dmg: '2d8+4', type: 'slashing', weight: 3 },
      { name: '拿肚子撞人', hit: 7, dmg: '2d6+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, minRound: 2, text: '{name}把肚子一挺，整个人压了过来。' },
      { name: '肉汤里也有骨头', heal: '2d8+4', uses: 1, minRound: 2, weight: 12, text: '{name}抄起汤碗灌了一大口，连骨头一起嚼了，抹抹嘴接着打。' },
    ],
  },
  moguwon_duel: {
    id: 'moguwon_duel', name: '莫古翁·狼裔', en: 'Moguwon, One on One', type: 'humanoid', level: 9,
    desc: '莫古翁一个人站在你面前，不让任何人上来。他右手比左手粗一圈，打人的时候像在教徒弟。',
    hp: 84, ac: 16, init: 3, saves: S(7, 4, 7, 5, 6, 5), xp: 2500, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '第一下，直的', hit: 8, dmg: '2d8+5', type: 'bludgeoning', weight: 3 },
      { name: '第二下，扫小腿', hit: 8, dmg: '2d6+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 15 } }, minRound: 2, weight: 3, text: '{name}没有看你的脚，斧背贴着地扫了过去。' },
      { name: '第三下，歪的', hit: 9, dmg: '4d8+5', type: 'bludgeoning', recharge: 5, minRound: 3, weight: 8, text: '{name}的第三下歪着劈了下来：“看清楚，歪的也能打死人。”' },
    ],
  },
  xia_master: {
    id: 'xia_master', name: '各派掌门', en: 'Xia Master', type: 'humanoid', level: 8,
    desc: '仙界一派的掌门，功夫练了几十年，一对一没有输过几次。',
    hp: 85, ac: 16, init: 4, saves: S(4, 6, 4, 2, 5, 2), xp: 600, ai: 'cunning',
    attacks: [
      { name: '连击', hit: 7, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '闪身', buff: { cond: 'blurred', turns: 2 }, uses: 1, text: '{name}脚下一错，人已经不在原地。' },
      { name: '看家的一招', hit: 8, dmg: '3d8+4', type: 'piercing', recharge: 5, minRound: 2, text: '{name}使出了本门压箱底的那一招。' },
    ],
  },

  // ---- 第四版新增：对手
  war_boar: {
    id: 'war_boar', name: '咬死过人的战猪', en: 'Man-killer War Boar', type: 'beast', level: 5,
    desc: '猪令养的战猪里最凶的一头，咬死过六个骑手。没有人骑得住它。它不怕斧子，怕绳子。',
    hp: 60, ac: 14, init: 1, saves: S(5, 1, 5, -4, 1, -3), xp: 250, ai: 'brute',
    attacks: [
      { name: '獠牙', hit: 6, dmg: '2d8+3', type: 'piercing', weight: 3 },
      { name: '甩背', dmg: '2d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 13, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 13 } }, recharge: 5, text: '{name}四条腿一齐离了地，落下来的时候身边的人全滚了出去。' },
      { name: '刨蹄子', buff: { cond: 'reckless', turns: 2 }, uses: 1, text: '{name}拿前蹄刨土，眼睛红了。' },
    ],
  },
  jilin_rider: {
    id: 'jilin_rider', name: '戟林骑手', en: 'Jilin Rider', type: 'humanoid', level: 2,
    desc: '戟林是使枪的门派，在八派里。这些骑手枪上系着红缨，抢自己人的炭比打敌人狠。',
    hp: 16, ac: 13, init: 2, saves: S(2, 2, 1, 0, 0, 0), xp: 50, ai: 'cunning',
    attacks: [
      { name: '骑枪', hit: 4, dmg: '1d8+2', type: 'piercing', weight: 3 },
      { name: '拿马撞人', hit: 4, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 11 } }, recharge: 5, text: '{name}一带缰绳，马的胸口撞了过来。' },
    ],
  },
  well_mob: {
    id: 'well_mob', name: '地窖里的人', en: 'Cellar Refugee', type: 'humanoid', level: 1,
    desc: '城刚破，家刚没。他们在地窖里认出了你家的床单，手里有刀，不敢出声，眼睛里全是血丝。',
    hp: 9, ac: 11, init: 0, saves: S(1, 0, 1, 0, 0, 0), xp: 25, ai: 'brute',
    attacks: [
      { name: '菜刀', hit: 3, dmg: '1d6', type: 'slashing', weight: 3 },
      { name: '捂嘴按住', hit: 3, dmg: '1d4', type: 'bludgeoning', apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 10 } }, uses: 1, text: '{name}扑上来捂住对手的嘴，往地上按。' },
    ],
  },
  moguwon_stick: {
    id: 'moguwon_stick', name: '蒙头巾的俘虏', en: 'The Prisoner in a Headscarf', type: 'humanoid', level: 8,
    desc: '你押了一夜的俘虏，五十来岁，瘦，右手比左手粗一圈。他解开绳子，从地上捡了一根柴火棍。',
    hp: 160, ac: 18, init: 5, saves: S(6, 4, 6, 5, 6, 5), xp: 0, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed', 'prone'],
    attacks: [
      { name: '第一下，点手腕', hit: 8, dmg: '1d4+2', type: 'bludgeoning', apply: { cond: 'weakened', turns: 1, save: { abil: 'str', dc: 14 } }, weight: 3, text: '{name}手里的柴火棍点了一下，对手的虎口麻了。' },
      { name: '第二下，扫小腿', hit: 8, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 14 } }, minRound: 2, weight: 4, text: '{name}没有抬头，柴火棍贴着地扫了过去。' },
      { name: '第三下，歪的', hit: 9, dmg: '2d6+3', type: 'bludgeoning', minRound: 3, weight: 9, text: '{name}的第三下劈歪了一点，对手照样没有躲开。' },
    ],
  },
  zhu_spear: {
    id: 'zhu_spear', name: '朱掌门', en: 'Master Zhu', type: 'humanoid', level: 6,
    desc: '戟林的掌门朱瑞蓉，枪法公认第一。左肩比右肩低。她出枪快，骂人也快。',
    hp: 120, ac: 16, init: 5, saves: S(4, 6, 4, 2, 5, 4), xp: 900, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '一枪接一枪', hit: 7, dmg: '1d10+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '贯枪', hit: 8, dmg: '3d8+4', type: 'piercing', apply: { cond: 'bleeding', turns: 2, save: { abil: 'con', dc: 14 } }, recharge: 5, minRound: 2, text: '{name}把枪抽回到腰后，整个人跟着枪尖一起到了。' },
      { name: '回身扫枪', dmg: '2d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 14 } }, recharge: 5, text: '{name}把枪抡圆了，枪杆扫倒一片。' },
      { name: '枪尖顶住喉咙', hit: 7, dmg: '1d6+4', type: 'piercing', apply: { cond: 'exposed', turns: 2, save: { abil: 'wis', dc: 14 } }, uses: 1, text: '{name}的枪尖停在对手喉咙前面一寸：“再动一下试试。”' },
    ],
  },
  // 擂台上的那一场：她不打算打死人，枪枪留着力。
  zhu_ring: {
    id: 'zhu_ring', name: '朱掌门', en: 'Master Zhu in the Ring', type: 'humanoid', level: 4,
    desc: '戟林的掌门朱瑞蓉，枪法公认第一。左肩比右肩低。今天她只用一只手，出枪留着力，嘴上一点也不留。',
    hp: 84, ac: 15, init: 5, saves: S(4, 6, 4, 2, 5, 4), xp: 450, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '枪杆抽人', hit: 5, dmg: '1d6+2', type: 'bludgeoning', weight: 3 },
      { name: '枪尖顶住喉咙', hit: 5, dmg: '1d4+2', type: 'piercing', apply: { cond: 'exposed', turns: 1, save: { abil: 'wis', dc: 12 } }, uses: 1, text: '{name}的枪尖停在对手喉咙前面一寸：“再动一下试试。”' },
      { name: '贯枪', hit: 6, dmg: '2d8+2', type: 'piercing', uses: 1, minRound: 3, weight: 6, text: '{name}把枪抽回到腰后，整个人跟着枪尖一起到了。' },
    ],
  },
  zhu_winch: {
    id: 'zhu_winch', name: '朱掌门', en: 'Master Zhu at the Winch', type: 'humanoid', level: 9,
    desc: '朱掌门一只手使枪，一只手转绞盘。铁链连着静思堂下面的口子，绞盘转满四格，口子全开。',
    hp: 230, ac: 17, init: 4, saves: S(5, 8, 6, 3, 6, 5), xp: 3600, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '单手枪', hit: 8, dmg: '2d8+5', type: 'piercing', multi: 2, weight: 3 },
      { name: '转一格', dmg: '3d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 16, half: true } }, apply: { cond: 'weakened', turns: 1, save: { abil: 'con', dc: 16 } }, recharge: 4, minRound: 2, weight: 7, text: '{name}把绞盘推过一格，口子吸了一口，满屋子的人腿一软。' },
      { name: '满四格', heal: '14d12+24', uses: 1, minRound: 4, weight: 40, text: '绞盘转满了四格。四万人的力气顺着铁链灌进{name}身上，她的伤口一道一道合上了。' },
      { name: '贯枪', hit: 9, dmg: '4d8+5', type: 'piercing', recharge: 5, minRound: 3, text: '{name}松开绞盘，两只手一起握住了枪。' },
    ],
  },
  gao_roots: {
    id: 'gao_roots', name: '高首座', en: 'First Master Gao', type: 'humanoid', level: 7,
    desc: '仙界最好的老好人，手上全是泥，种菜的手套从来不摘。他先哭，然后动手。',
    hp: 150, ac: 15, init: 1, saves: S(2, 2, 5, 4, 7, 5), xp: 1800, ai: 'caster',
    traits: { boss: true, regen: 3 }, condImmune: ['charmed'],
    attacks: [
      { name: '树根抽打', hit: 7, dmg: '2d8+3', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '往土里拖', hit: 7, dmg: '2d6+3', type: 'bludgeoning', apply: { cond: 'restrained', turns: 2, save: { abil: 'str', dc: 15 } }, weight: 3, text: '{name}的手在土里一攥，对手的两条腿陷了下去：“别动，我埋得快，不疼。”' },
      { name: '整片菜地翻过来', dmg: '3d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}跺了一脚，一垄一垄的萝卜连着土一起掀了起来。' },
    ],
  },
  gao_garden: {
    id: 'gao_garden', name: '高首座', en: 'First Master Gao, Every Root on the Isle', type: 'humanoid', level: 10,
    desc: '全岛的草木都听高首座的。他站在树根中间，树根里缠着几百个活人，都露着脑袋，替他挡刀。',
    hp: 260, ac: 17, init: 2, saves: S(4, 3, 8, 5, 9, 7), xp: 5000, ai: 'caster',
    traits: { boss: true, regen: 5 }, condImmune: ['charmed'],
    attacks: [
      { name: '老树根', hit: 9, dmg: '2d10+5', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '埋到脖子', hit: 9, dmg: '3d6+5', type: 'bludgeoning', apply: { cond: 'restrained', turns: 2, save: { abil: 'str', dc: 17 } }, weight: 2, text: '地面在对手脚下张开，又合上。' },
      { name: '拿活人挡刀', buff: { cond: 'shielded', turns: 2 }, recharge: 5, text: '{name}把一圈缠住的兵举到身前：“往这里砍啊，孩子。”' },
      { name: '全岛的根', dmg: '4d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 17, half: true } }, apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 17 } }, recharge: 5, minRound: 2, text: '石坪裂开了，手臂粗的树根从每一道缝里钻出来。' },
      { name: '一口回春', heal: '6d10+10', uses: 1, minRound: 3, text: '{name}抓下一把树叶塞进嘴里，满岛的草黄了一片，他的伤好了。' },
    ],
  },
  root_hand: {
    id: 'root_hand', name: '树根', en: 'Grasping Root', type: 'plant', level: 3,
    desc: '从土里和水里伸出来的树根，专缠脚踝，往下拖。怕斧子，怕火。',
    hp: 24, ac: 12, init: 0, saves: S(3, 0, 3, -5, 0, -5), xp: 75, ai: 'brute',
    vuln: ['fire', 'slashing'], condImmune: ['frightened', 'charmed', 'prone', 'poisoned', 'asleep'],
    attacks: [
      { name: '抽', hit: 5, dmg: '1d8+3', type: 'bludgeoning', weight: 3 },
      { name: '缠脚踝', hit: 5, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 13 } }, weight: 2, text: '{name}绕上了对手的脚踝，往下一拽。' },
    ],
  },
  feng_chun: {
    id: 'feng_chun', name: '冯椿', en: 'Feng Chun', type: 'humanoid', level: 5,
    desc: '柴门大师兄，大块头，一双给你蒸过十年馒头的手。他挨打不还手，还手就是一下重的。',
    hp: 100, ac: 14, init: 0, saves: S(6, 0, 6, 0, 2, 2), xp: 600, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '推开', hit: 6, dmg: '1d6+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, weight: 3, text: '{name}不砍，拿肩膀把人撞了出去：“别打了行不行？”' },
      { name: '柴斧抡圆了', hit: 7, dmg: '4d8+4', type: 'slashing', recharge: 5, minRound: 2, text: '{name}挨了半天，忽然两只手握住斧柄，抡了一整圈。' },
      { name: '横着扫柴垛', dmg: '2d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 13, half: true } }, recharge: 5, minRound: 2, text: '{name}一脚踹塌了柴垛，几百斤木头滚了下来。' },
    ],
  },
  shang_bow: {
    id: 'shang_bow', name: '尚真', en: 'Shang Zhen', type: 'humanoid', level: 5,
    desc: '舞镝门的掌门，五十五岁，笑面虎。他在屋顶上射箭，箭头抹了药，一边射一边跟你谈价钱。',
    hp: 95, ac: 15, init: 4, saves: S(1, 6, 3, 3, 5, 4), xp: 600, ai: 'cunning',
    traits: { boss: true },
    attacks: [
      { name: '药箭', hit: 7, dmg: '1d8+4', type: 'piercing', multi: 2, apply: { cond: 'poisoned', turns: 2, save: { abil: 'con', dc: 13 } }, weight: 3 },
      { name: '一弓五箭', dmg: '2d8', type: 'piercing', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}往弓上搭了五支箭：“一起上？那算你们打折。”' },
      { name: '换个屋顶', buff: { cond: 'blurred', turns: 2 }, uses: 2, text: '{name}踩着瓦跑到隔壁屋顶上去了：“价钱还可以谈。”' },
    ],
  },
  jiangliu_monk: {
    id: 'jiangliu_monk', name: '江流寺护院', en: 'Jiangliu Temple Guard', type: 'humanoid', level: 3,
    desc: '首座寺里种菜的和尚，每天挑水浇地。扁担打人很疼。',
    hp: 28, ac: 14, init: 1, saves: S(3, 2, 3, 0, 2, 0), xp: 75, ai: 'brute',
    attacks: [
      { name: '扁担', hit: 5, dmg: '1d8+3', type: 'bludgeoning', weight: 3 },
      { name: '一桶水泼过来', hit: 5, dmg: '1d6+2', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'dex', dc: 12 } }, uses: 1, text: '{name}抡起水桶，连桶带水砸了过来。' },
    ],
  },
  overseer: {
    id: 'overseer', name: '督工队', en: 'Overseer', type: 'humanoid', level: 4,
    desc: '管民夫的兵，一条鞭子一只哨子。他们专打走得最慢的那一个。',
    hp: 34, ac: 14, init: 2, saves: S(3, 2, 3, 0, 1, 1), xp: 150, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '皮鞭', hit: 5, dmg: '1d8+3', type: 'slashing', weight: 3 },
      { name: '抽脚踝', hit: 5, dmg: '1d6+3', type: 'slashing', apply: { cond: 'slowed', turns: 2, save: { abil: 'dex', dc: 13 } }, weight: 2, text: '{name}的鞭梢绕上了对手的脚踝。' },
      { name: '吹哨叫人', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}把哨子塞进嘴里，吹得脸都紫了。' },
    ],
  },
  jilin_guard: {
    id: 'jilin_guard', name: '戟林枪队', en: 'Jilin Spear Guard', type: 'humanoid', level: 5,
    desc: '朱掌门的亲信，戟林最能打的枪手。她叫扎谁就扎谁，不问为什么。',
    hp: 46, ac: 16, init: 2, saves: S(4, 3, 3, 0, 2, 0), xp: 250, ai: 'cunning',
    traits: { packTactics: true },
    attacks: [
      { name: '长枪', hit: 6, dmg: '1d10+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '并枪上前', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}喊了一声，几杆枪并成一排往前压。' },
    ],
  },
  benan_visor: {
    id: 'benan_visor', name: '贝南', en: 'Benan', type: 'humanoid', level: 6,
    desc: '前锋的队正，大地精。腰上挂着九块腰牌，是九个旧部的，走一步响一声。',
    hp: 180, ac: 16, init: 2, saves: S(6, 2, 6, 1, 3, 2), xp: 900, ai: 'brute',
    traits: { boss: true }, condImmune: ['frightened'],
    attacks: [
      { name: '军刀', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '揪住领子撞脑门', hit: 7, dmg: '2d8+4', type: 'bludgeoning', apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 14 } }, recharge: 5, text: '{name}一把揪住对手的领子，拿面甲撞了上来，腰牌哗啦响成一片。' },
      { name: '九块牌', dmg: '3d6', type: 'slashing', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 5, minRound: 2, text: '{name}报一个名字砍一刀，连着报了九个。' },
    ],
  },
  visor_soldier: {
    id: 'visor_soldier', name: '扣面甲的前锋', en: 'Visored Vanguard', type: 'humanoid', level: 4,
    desc: '受罚的兵扣上铁面甲编进前锋，每一仗都走在最前面。面甲后面是谁，只有喊名字才知道。',
    hp: 34, ac: 15, init: 1, saves: S(3, 1, 3, 0, 1, 0), xp: 150, ai: 'brute',
    traits: { packTactics: true },
    attacks: [
      { name: '短矛', hit: 5, dmg: '1d8+3', type: 'piercing', weight: 3 },
      { name: '拿盾撞', hit: 5, dmg: '1d6+3', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 13 } }, weight: 2 },
    ],
  },
  boar_loyal: {
    id: 'boar_loyal', name: '基托坎的亲兵', en: "Kitokan's Household Guard", type: 'humanoid', level: 6,
    desc: '猪令元帅基托坎的亲兵，个个膀大腰圆，跟他吃一锅饭。元帅死了，他们还要替他把那顿饭吃完。',
    hp: 62, ac: 16, init: 1, saves: S(5, 1, 5, 0, 1, 1), xp: 350, ai: 'brute',
    traits: { packTactics: true }, condImmune: ['frightened'],
    attacks: [
      { name: '阔刃斧', hit: 7, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '抱住往地上摔', hit: 7, dmg: '2d6+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 15 } }, recharge: 5 },
    ],
  },
  moguwon_seated: {
    id: 'moguwon_seated', name: '莫古翁，坐在蒲团上', en: 'Moguwon on the Stone Cushion', type: 'humanoid', level: 9,
    desc: '莫古翁在石蒲团上坐了二十多天，头发全白了。他不起来，坐着打，只用一只手。',
    hp: 240, ac: 17, init: 2, saves: S(7, 0, 8, 5, 8, 6), xp: 3600, ai: 'cunning',
    traits: { boss: true }, condImmune: ['frightened', 'charmed', 'prone', 'restrained'],
    attacks: [
      { name: '单手斧', hit: 8, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '一把推开', hit: 8, dmg: '2d6+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, weight: 2, text: '{name}坐着没动，一只手按在对手胸口上，把人推出去一丈远。' },
      { name: '第三下', hit: 9, dmg: '4d8+5', type: 'slashing', recharge: 5, minRound: 3, text: '{name}的第三下还是歪的，对手照样没有躲开。' },
      { name: '口子吸了一口', dmg: '3d6', type: 'necrotic', aoe: { save: { abil: 'con', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '石蒲团下面吸了一口，屋里所有人一起往下矮了一截。{name}咳出一口血。' },
    ],
  },
  sir_governor: {
    id: 'sir_governor', name: '广室城总督', en: 'Governor of the Sir Capital', type: 'humanoid', level: 7,
    desc: '命令秩序派来管广室城的大地精。他只认条文上写着名字的大元帅，偏偏写着你名字的那一页还没有送到。',
    hp: 88, ac: 17, init: 1, saves: S(4, 1, 5, 3, 4, 4), xp: 600, ai: 'cunning',
    traits: { packTactics: true }, condImmune: ['frightened'],
    attacks: [
      { name: '横刀', hit: 7, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '念条文', buff: { cond: 'emboldened', turns: 2, all: true }, recharge: 5, text: '{name}翻开军法，大声念起了守城那一条，身边的兵站得更直了。' },
      { name: '城头放箭', dmg: '3d6', type: 'piercing', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, text: '{name}把手往下一劈，城头的箭落了下来。' },
    ],
  },
  trio_officer: {
    id: 'trio_officer', name: '三令的好手', en: 'Champion of the Three Commands', type: 'humanoid', level: 6,
    desc: '狼令、猪令、狮令里最能打的军官。大元帅的位子一空，第一个跳上擂台的就是他们。',
    hp: 62, ac: 16, init: 2, saves: S(5, 3, 4, 1, 2, 2), xp: 350, ai: 'cunning',
    condImmune: ['frightened'],
    attacks: [
      { name: '军刀', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '抢攻', hit: 7, dmg: '3d8+4', type: 'slashing', recharge: 5 },
    ],
  },

  // ---- 第四版新增：友军
  relay_axe: {
    id: 'relay_axe', name: '四十家的接力手', en: 'Relay Axeman', type: 'humanoid', level: 4,
    desc: '友军。四十座山门一家出一个人，一人二十五斧，砍完就换下一个。',
    hp: 38, ac: 14, init: 1, saves: S(3, 1, 3, 0, 1, 1), xp: 100, ai: 'brute',
    attacks: [
      { name: '照着豁口砍', hit: 6, dmg: '1d10+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '换人！', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}砍完了，喊了一声换人，后面的人接住了斧子。' },
    ],
  },
  tian_guizhi: {
    id: 'tian_guizhi', name: '田桂枝', en: 'Tian Guizhi', type: 'humanoid', level: 4,
    desc: '友军。鳝鱼田的佃户，四十岁，插秧快，骂人更快。没有练过武，一锄头砸断过座狼的脊梁。',
    hp: 44, ac: 13, init: 1, saves: S(4, 1, 4, 0, 2, 3), xp: 100, ai: 'brute',
    attacks: [
      { name: '锄头', hit: 6, dmg: '1d10+4', type: 'bludgeoning', weight: 3 },
      { name: '骂街', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}张嘴就骂，从对面的祖宗骂到对面的锅，自己人全笑了。' },
    ],
  },
  rice_farmer: {
    id: 'rice_farmer', name: '插秧的人', en: 'Rice Planter', type: 'humanoid', level: 1,
    desc: '友军。光着脚站在水田里，倒着走。谁追他，谁陷进去。',
    hp: 14, ac: 12, init: 1, saves: S(2, 1, 2, 0, 1, 0), xp: 25, ai: 'cunning',
    attacks: [
      { name: '钉耙', hit: 4, dmg: '1d6+2', type: 'piercing', weight: 3 },
      { name: '引他往泥里走', hit: 5, dmg: '1d4', type: 'bludgeoning', apply: { cond: 'slowed', turns: 2, save: { abil: 'str', dc: 12 } }, weight: 2, text: '{name}往后退了三步，追他的一脚踩进了烂泥。' },
    ],
  },
  lu_zhen: {
    id: 'lu_zhen', name: '陆掌门', en: 'Lu Zhen', type: 'humanoid', level: 6,
    desc: '友军。御犛门的掌门，三十岁上下，使一柄牛角斧。打仗她冲第一个。',
    hp: 72, ac: 15, init: 3, saves: S(6, 2, 5, 0, 2, 3), xp: 350, ai: 'brute',
    attacks: [
      { name: '牛角斧', hit: 7, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '低头撞过去', hit: 7, dmg: '2d8+4', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, recharge: 5, text: '{name}低下头，像她养的牛一样撞了过去。' },
    ],
  },
  lu_xiaoman: {
    id: 'lu_xiaoman', name: '陆小满', en: 'Lu Xiaoman', type: 'humanoid', level: 2,
    desc: '友军。御犛门掌门陆真的弟弟，十九岁。八派抽签抽中他，他哭了，你替了他。他的手抖，人不退。',
    hp: 20, ac: 13, init: 1, saves: S(2, 1, 2, 0, 1, 2), xp: 50, ai: 'brute',
    attacks: [
      { name: '短刀', hit: 4, dmg: '1d6+2', type: 'slashing', weight: 3 },
      { name: '挡在你前面', buff: { cond: 'shielded', turns: 2, all: true }, uses: 1, text: '{name}挡到了前面：“哥，我不哭。”' },
    ],
  },
  quan_master: {
    id: 'quan_master', name: '权掌门', en: 'Master Quan', type: 'humanoid', level: 6,
    desc: '友军。傲山的掌门，六十岁，端架子。他骂萝卜盟主骂得最难听，守墙守得最死。',
    hp: 70, ac: 17, init: 1, saves: S(5, 1, 5, 2, 4, 2), xp: 350, ai: 'brute',
    attacks: [
      { name: '山拳', hit: 7, dmg: '2d8+4', type: 'bludgeoning', multi: 2, weight: 3 },
      { name: '站着不动', buff: { cond: 'shielded', turns: 2, all: true }, recharge: 5, text: '{name}往墙边一站：“老夫站在这里，看谁过得去。”' },
    ],
  },
  manika: {
    id: 'manika', name: '摩尼迦', en: 'Manika Cotiam', type: 'humanoid', level: 5,
    desc: '友军。室利首领蒂摩·科提安的孙女，三十岁，带着六百个室利人。使弯刀，从来不护身。',
    hp: 52, ac: 14, init: 3, saves: S(3, 4, 3, 1, 1, 4), xp: 250, ai: 'brute',
    attacks: [
      { name: '弯刀', hit: 7, dmg: '1d10+4', type: 'slashing', multi: 2, weight: 3 },
      { name: '不护身', buff: { cond: 'reckless', turns: 2 }, uses: 1, text: '{name}把刀鞘扔了，两只手握住了刀。' },
    ],
  },
  brovag: {
    id: 'brovag', name: '布罗瓦格', en: 'Brovag Bloodsong', type: 'humanoid', level: 8,
    desc: '友军。血歌氏族的酋长，六千兽人的头，也是大地精的奴隶。他坐着也打得过你。',
    hp: 110, ac: 15, init: 1, saves: S(8, 1, 7, 1, 3, 5), xp: 600, ai: 'brute',
    condImmune: ['frightened'],
    attacks: [
      { name: '双斧', hit: 8, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      { name: '拎起来扔', hit: 8, dmg: '3d8+5', type: 'bludgeoning', apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, recharge: 5, text: '{name}把人拎过头顶，朝他自己人堆里扔了回去。' },
      { name: '吼一声', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}吼了一声，后面六千人跟着吼。' },
    ],
  },
};
