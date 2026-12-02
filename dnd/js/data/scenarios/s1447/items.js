// s1447《盟主》/ items.js：本剧本专用的剧情物品（圣经第 14.2 节）。格式见 docs/DATA_GUIDE.md。
export const ITEMS = {
  woodcutter_axe: {
    id: 'woodcutter_axe', name: '樵斧', en: "Woodcutter's Axe", value: 10,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile'] },
    desc: '柴门弟子的斧子，栗木柄，斧刃磨得很薄。柴门的人每天拿它劈一千斧。数值同战斧。',
  },
  chai_token: {
    id: 'chai_token', name: '柴门的斧牌', relic: true, value: 0,
    desc: '一块刻着斧子的栗木牌，是柴门的信物。山下认得它的人不多，认得的都是买过柴门的炭的人。',
  },
  axe_manual: {
    id: 'axe_manual', name: '斧谱', relic: true, value: 0,
    desc: '柴门二百年的功夫，用炭画在一张张树皮上，拿麻绳穿成一册。历代掌门各添过几页。',
  },
  tiger_scroll: {
    id: 'tiger_scroll', name: '伏虎道拳谱', relic: true, value: 0,
    desc: '锋爪部是仙界最北的虎人门派，修的功夫叫伏虎道。这卷拳谱是山门陷落那天从藏经的石室里抢出来的。',
  },
  cotiam_seal: {
    id: 'cotiam_seal', name: '科提安家的印', relic: true, value: 0,
    desc: '蒂摩·科提安的私印。他是室利起义的首领，广室城破后被命令秩序处决。室利的遗民认这枚印。',
  },
  sir_banner: {
    id: 'sir_banner', name: '室利的丝旗', relic: true, value: 0,
    desc: '广室城最后一面义军的旗，丝织的。旗杆是掌旗少年阿伽的父亲削的。',
  },
  bianfang_token: {
    id: 'bianfang_token', name: '边方的路引', relic: true, value: 0,
    desc: '边方是仙界以东的军国。这张路引是一个边方商人给的，凭它可以进边方的地界。',
  },
  bianfang_pledge: {
    id: 'bianfang_pledge', name: '盖印的承诺', relic: true, value: 0,
    desc: '边方使者裴仲明留下的一张纸，盖着他的印，写着边方不会坐视仙界有难。纸上没有写日期。',
  },
  command_tally: {
    id: 'command_tally', name: '什长的腰牌', relic: true, value: 0,
    desc: '命令秩序发给什长的铜腰牌，上面有猪令的番号和你那一什的编号。什长管十个兵。',
  },
  korashi_key: {
    id: 'korashi_key', name: '镣钥', relic: true, value: 0,
    desc: '开寇拉希镣铐的钥匙。寇拉希是黑魔晶，大地精用它打成镣铐，锁住会法术的人。一把钥匙只开一个镣棚的镣。',
  },
  first_master_letter: {
    id: 'first_master_letter', name: '首座手札', relic: true, value: 0,
    desc: '首座是武林各派名义上的共主。这是高首座的亲笔信，请各派掌门见一见持信的人。各派的山门凭它进得去。',
  },
  eel_roster: {
    id: 'eel_roster', name: '鳝鱼田的名册', relic: true, value: 0,
    desc: '鳝鱼田是仙界北部的大派。名册上记着二百年来每一个弟子的名字，用油布包着。靳掌门临死前把它交给了柳蘅。',
  },
  first_seal: {
    id: 'first_seal', name: '首座的印', relic: true, value: 0,
    desc: '静思堂里传下来的旧印，历代首座用它召集正道大会。印在谁手里，谁就还能以首座的名义说话。',
  },
  drill_manual: {
    id: 'drill_manual', name: '操典抄本', relic: true, value: 0,
    desc: '罗怙手抄的命令秩序操典，记着他们怎样列阵、怎样换阵。页边有他十几年里写下的批注。',
  },
  mist_mask: {
    id: 'mist_mask', name: '鱼鳔面罩', slot: 'trinket', value: 60,
    passives: { saveBonus: 1, skill: { survival: 2 } },
    desc: '浸过药的鱼鳔，蒙在口鼻上。戴着它在仙界的雾里不容易迷路，也不怕毒雾。佩戴时豁免检定 +1，生存检定 +2。',
  },
};
