// s1687《八席》/ prologues_a.js：骨架。每一场照 SCENES_0.md 的同名条目写满正文，去向和标记照这里。
export const SCENES = {

p_wand_01: {
  id: 'p_wand_01',
  title: '割',
  chapter: '序章 · 第三十四道红线',
  art: 'ev_looming_death',
  text: ['（待写）'],
  first: ['codex royal_wizards', 'codex floodborn', 'item +preceptor_ring'],
  choices: [
    { text: '扑过去，用背顶住房门', goto: 'p_wand_02', effects: ['hp -2', 'flag w_door'] },
    {
      text: '撞开卡米尔，揪着师父的领子往外拖',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['flag w_dragged'], goto: 'p_wand_02' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag w_door'], goto: 'p_wand_02' },
    },
    {
      text: '冲卡米尔喊：他割断的是你那道！',
      check: { skill: 'deception', dc: 13 },
      ok: { text: '（待写）', effects: ['flag w_lied'], goto: 'p_wand_02' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag w_lied'], goto: 'p_wand_02' },
    },
    {
      text: '念一道护咒，罩住师父的喉咙',
      tag: '施法者',
      if: 'is.caster',
      check: { skill: 'arcana', dc: 13 },
      ok: { text: '（待写）', effects: ['flag w_dragged'], goto: 'p_wand_02' },
      fail: { text: '（待写）', effects: ['flag w_door'], goto: 'p_wand_02' },
    },
  ],
},

p_wand_02: {
  id: 'p_wand_02',
  title: '门外的孩子',
  text: ['（待写）'],
  choices: [
    { text: '用背死死顶住门', goto: 'p_wand_03', effects: ['hp -3', 'flag ricard_mine'] },
    { text: '拉开门，把孩子一把举到自己肩上', goto: 'p_wand_03', effects: ['rep royal -1', 'flag ricard_mine'] },
    {
      text: '踹倒总管，抱起孩子跳窗',
      check: { skill: 'acrobatics', alt: ['athletics'], dc: 12 },
      ok: { text: '（待写）', effects: ['flag ricard_mine'], goto: 'p_wand_03' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag ricard_mine'], goto: 'p_wand_03' },
    },
    {
      text: '冲走廊喊：他要送一个九岁的孩子去替国王死！',
      check: { skill: 'intimidation', dc: 13 },
      ok: { text: '（待写）', effects: ['flag ricard_mine'], goto: 'p_wand_03' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag ricard_mine'], goto: 'p_wand_03' },
    },
  ],
},

// 待写战斗：noble_retainer×2，village_militia×1
p_wand_03: {
  id: 'p_wand_03',
  title: '汤锅里的孩子',
  text: ['（待写）'],
  choices: [
    { text: '端起旁边那锅滚油，泼过去', goto: 'p_wand_04', effects: ['flag cook_kind'] },
    {
      text: '给他盛一碗洗锅水：陛下今晚就是喝这个死的',
      check: { skill: 'deception', dc: 12 },
      ok: { text: '（待写）', effects: ['flag cook_kind'], goto: 'p_wand_04' },
      fail: { text: '（待写）', effects: ['flag cook_kind'], goto: 'p_wand_04' },
    },
    { text: '把候补徽记拍在案板上：两袋金冠在这里，来拿', goto: 'p_wand_04', effects: ['hp -3', 'flag cook_kind'] },
    { text: '也钻进一口锅，等他揭盖，一刀背敲在他鼻子上', tag: '矮个子', if: 'is.halfling || is.gnome || is.goblin', goto: 'p_wand_04', effects: ['flag cook_kind'] },
  ],
},

p_wand_04: {
  id: 'p_wand_04',
  title: '嬷嬷的汤',
  text: ['（待写）'],
  first: ['flag knows_tryan', 'flag met_ere'],
  choices: [
    {
      text: '掀翻桌子，带里卡德往外冲',
      check: { skill: 'athletics', dc: 12 },
      ok: { text: '（待写）', effects: ['flag sold_by_ochi'], goto: 'p_wand_05' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag sold_by_ochi'], goto: 'p_wand_05' },
    },
    { text: '抓住嬷嬷，把剔鱼刀抵在她脖子上', goto: 'p_wand_05', effects: ['hp -3', 'flag sold_by_ochi'] },
    { text: '对绑你的女人说：我自己走，这孩子你不许碰', goto: 'p_wand_05', effects: ['flag ricard_deal', 'flag sold_by_ochi'] },
    { text: '端起那碗汤，看着嬷嬷，一口喝干', goto: 'p_wand_05', effects: ['flag ochi_soup', 'flag sold_by_ochi'] },
  ],
},

p_wand_05: {
  id: 'p_wand_05',
  title: '石板下面',
  text: ['（待写）'],
  first: ['flag met_ere', 'codex erelorna'],
  choices: [
    { text: '趁她贴着你胸口，咬住她的耳朵不松口', goto: 'p_wand_06', effects: ['hp -3', 'flag ere_ear'] },
    { text: '问她：墙上那十一道线是谁？', goto: 'p_wand_06' },
    { text: '求她把师父的戒指留给你', goto: 'p_wand_06' },
    {
      text: '挣断右手的皮带',
      check: { abil: 'str', dc: 13 },
      ok: { text: '（待写）', effects: ['flag p_wand_hand'], goto: 'p_wand_06' },
      fail: { text: '（待写）', effects: ['hp -2'], goto: 'p_wand_06' },
    },
  ],
},

p_wand_06: {
  id: 'p_wand_06',
  title: '第一场',
  text: ['（待写）'],
  first: ['world waterline =1'],
  choices: [
    {
      text: '张开嘴，把水一口一口咽下去',
      check: { abil: 'con', save: true, dc: 12 },
      ok: { text: '（待写）', effects: ['flag cook_dead'], goto: 'p_wand_07' },
      fail: { text: '（待写）', effects: ['hp -4', 'flag cook_dead'], goto: 'p_wand_07' },
    },
    {
      text: '抓住胸口那道水线，拼命往上拽',
      check: { abil: 'str', dc: 12, adv: 'flag.p_wand_hand' },
      ok: { text: '（待写）', effects: ['flag cook_dead'], goto: 'p_wand_07' },
      fail: { text: '（待写）', effects: ['hp -3', 'flag cook_dead'], goto: 'p_wand_07' },
    },
    { text: '喊师父的名字', goto: 'p_wand_07', effects: ['hp -2', 'flag cook_dead'] },
    { text: '让水停在你嘴边，再伸手管一管楼上', tag: '神', if: 'is.god', goto: 'p_wand_07', effects: ['flag god_cook'] },
  ],
},

p_wand_07: {
  id: 'p_wand_07',
  title: '掀开石板',
  text: ['（待写）'],
  first: ['codex camir', 'item +camir_cape', 'item +camir_dagger', 'level 2', 'rest long', 'quest q_debt start', 'companion +tryan'],
  choices: [
    {
      text: '用断开的皮带勒住他的脖子',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', goto: 'a1_01' },
      fail: { text: '（待写）', effects: ['hp -2'], goto: 'a1_01' },
    },
    { text: '告诉他：我给首座守了六年门，你天天从我面前走过', goto: 'a1_01', effects: ['rep royal +1'] },
    { text: '不答话，伸手要披风', goto: 'a1_01', effects: ['gold +15'] },
    { text: '告诉他：那晚我骗你，断的那道不是你的。现在是了', if: 'flag.w_lied', goto: 'a1_01', effects: ['rep royal +1'] },
  ],
},

p_musket_01: {
  id: 'p_musket_01',
  title: '葡萄',
  chapter: '序章 · 一颗葡萄',
  art: 'ev_diverse_court',
  text: ['（待写）'],
  first: ['codex ancardia', 'codex splendid_court', 'flag met_aleck'],
  choices: [
    {
      text: '拔枪打他',
      check: { abil: 'dex', dc: 13 },
      ok: { text: '（待写）', effects: ['flag m_shot', 'rep nobles -1'], goto: 'p_musket_02' },
      fail: { text: '（待写）', effects: ['flag m_shot', 'hp -2', 'rep nobles -1'], goto: 'p_musket_02' },
    },
    { text: '跪下去抱住托曼', goto: 'p_musket_02', effects: ['flag m_held'] },
    {
      text: '夺过那半串葡萄，全塞进阿莱克嘴里',
      check: { skill: 'athletics', dc: 13 },
      ok: { text: '（待写）', effects: ['flag m_stuffed'], goto: 'p_musket_02' },
      fail: { text: '（待写）', effects: ['flag m_stuffed', 'hp -3'], goto: 'p_musket_02' },
    },
    { text: '站到第二颗葡萄前面，指着自己的额头：来', goto: 'p_musket_02', effects: ['flag m_held', 'flag met_ere'] },
  ],
},

p_musket_02: {
  id: 'p_musket_02',
  title: '合用',
  text: ['（待写）'],
  first: ['flag met_ere'],
  choices: [
    { text: '抓起那十二枚金冠，一枚一枚砸在阿莱克脸上', goto: 'p_musket_03', effects: ['hp -2', 'flag toman_gold'] },
    {
      text: '抢回国书，塞进嘴里嚼碎咽下去',
      check: { skill: 'sleight', dc: 12 },
      ok: { text: '（待写）', effects: ['rep ancardia +1', 'flag toman_gold'], goto: 'p_musket_03' },
      fail: { text: '（待写）', effects: ['flag toman_gold'], goto: 'p_musket_03' },
    },
    {
      text: '拔枪指着总管：把你念过的话吃回去',
      check: { skill: 'intimidation', dc: 13 },
      ok: { text: '（待写）', effects: ['flag toman_gold'], goto: 'p_musket_03' },
      fail: { text: '（待写）', effects: ['hp -2', 'flag toman_gold'], goto: 'p_musket_03' },
    },
    { text: '问满堂：买我的是谁？站出来！', goto: 'p_musket_03', effects: ['flag toman_gold'] },
  ],
},

// 待写战斗：noble_retainer×2（阿莱克家的家丁），友军 ancardian_rifle×1（改名伊迪丝）。主角 1 级，敌人别再加
p_musket_03: {
  id: 'p_musket_03',
  title: '四百只脚一个声音',
  text: ['（待写）'],
  first: ['flag knows_edith', 'flag cook_kind'],
  choices: [
    {
      text: '猛地转身，照军校的规矩喊一声：立定！',
      check: { skill: 'intimidation', alt: ['performance'], dc: 13 },
      ok: { text: '（待写）', goto: 'p_musket_04' },
      fail: { text: '（待写）', goto: 'p_musket_04' },
    },
    { text: '跳上鱼车，抡起一条冻鲟鱼', goto: 'p_musket_04' },
    { text: '把伊迪丝和厨子推上车，自己往反方向跑，引开追兵', goto: 'p_musket_04', effects: ['hp -5'] },
    {
      text: '趁乱去抢她那颗不肯给的子弹',
      check: { skill: 'sleight', dc: 14 },
      ok: { text: '（待写）', goto: 'p_musket_04' },
      fail: { text: '（待写）', effects: ['hp -2'], goto: 'p_musket_04' },
    },
  ],
},

};
