/* 第二幕，共守：从没有一个人信，到八千人的屋顶。
   骨架：正文待写。出口、旗标、日期和休息照 ROUTES.md，选项结果和战斗照 SCENES_*.md 补齐。 */
const TENT_FIGHT = {
  title: '大帐门口',
  intro: ['你一把抓住那件披风，披风里的人闷声骂了句娘。', { speaker: '泰伦', text: '将就一下，留个全尸！' }],
  enemies: [{ id: 's1082_guard', n: 1 }, { id: 's1082_legionary', n: 2 }],
  fleeable: false,
  specials: [
    {
      id: 'cape',
      name: '拽住披风一角，绕着他跑一圈',
      desc: '杂技检定，成功把他裹成一只粽子。',
      check: { skill: 'acrobatics', dc: 13 },
      success: {
        text: '披风在他身上绕了两圈，他看不见路，也抡不开槊。',
        dmgAll: '1d8',
        type: 'bludgeoning',
        applyAll: { cond: 'restrained', turns: 1 },
      },
      fail: { text: '披风撕了，你坐在了地上。', selfDmg: '1d6' },
    },
  ],
  beats: [
    { when: 'round 2', text: ['维利斯把担架横了过来，一排人绊倒在上面。'], applyFoes: { cond: 'prone', turns: 1 } },
    { when: 'round 3', text: [{ speaker: '娜赫拉', text: '捂耳朵！我算过，够他们聋三天！' }, '她自己的火药车炸了。'], dmgFoes: '2d6 fire' },
  ],
  win: { effects: ['companion -velis', 'companion -nahra'], goto: 'a2s_02', text: ['（待写）'] },
  lose: { effects: ['companion -velis', 'companion -nahra', 'hp =12'], goto: 'a2s_02', text: ['（待写）'] },
};

const RAVINE_FIGHT = {
  title: '隘口前的督战队',
  intro: ['满地都是闭着眼的死人。督战队长牵着马，在死人中间慢慢走。', { speaker: '督战队长', text: '死人怎么还眨眼？补刀，一个一个补！' }],
  enemies: [{ id: 's1082_guard', n: 2, name: '督战队' }, { id: 's1082_legionary', n: 2 }],
  fleeable: false,
  specials: [
    {
      id: 'mud',
      name: '把他们引进柱营挖的那个坑',
      desc: '隐匿检定，成功让他们踩进去半条腿。',
      check: { skill: 'stealth', dc: 13 },
      success: {
        text: '柱营的人挖坑是练过的。两个人一起没到了大腿根。',
        dmgAll: '2d6',
        type: 'bludgeoning',
        applyAll: { cond: 'restrained', turns: 1 },
      },
      fail: { text: '先踩进去的是你。', selfDmg: '1d6' },
    },
  ],
  beats: [
    {
      when: 'foe 50%',
      text: ['地上伸出一双手，抱住了他的脚脖子。', { speaker: '老哈桑', text: '你踩着我了。' }],
      applyFoes: { cond: 'prone', turns: 1 },
    },
    { when: 'foes 1', text: [{ speaker: '罗莎', text: '还剩一个，押他跑的下注！' }], applyFoes: { cond: 'frightened', turns: 2 } },
  ],
  win: { goto: 'a2s_05', text: ['（待写）'] },
  lose: { effects: ['rep river -1', 'hp =15'], goto: 'a2s_05', text: ['（待写）'] },
};

const FISH_FIGHT = {
  title: '江都城主的家宴',
  intro: ['客人全钻到了桌子下面。城主两只袖子一抖，笑还挂在脸上。'],
  enemies: [{ id: 's1082_jiangdu', n: 1 }, { id: 's1082_local_guard', n: 2, name: '城主的家丁' }],
  fleeable: false,
  specials: [
    {
      id: 'oil',
      name: '踢翻油锅',
      desc: '巧手检定，成功造成 2d6 火焰伤害。',
      check: { skill: 'sleight', dc: 13 },
      success: { text: '炸鱼的油锅翻了过去，满地都是蹦着的火苗。', dmgAll: '2d6', type: 'fire' },
      fail: { text: '油溅在你自己腿上。', selfDmg: '1d6' },
    },
  ],
  beats: [
    { when: 'foe 60%', text: [{ speaker: '江都城主', text: '你吃一口，就一口，我一万户人都谢你。' }] },
    { when: 'foe 30%', text: ['你们俩一起撞开窗户，从二楼掉进了荷花池。'], dmgParty: '1d6', dmgFoes: '1d6' },
  ],
  win: { effects: ['rest long'], goto: 'a2s_07', text: ['（待写）'] },
  lose: { effects: ['rest long'], goto: 'a2s_07', text: ['（待写）'] },
};

const ROOF_FIGHT = {
  title: '沙渚城的屋脊上',
  intro: ['多伦多尔在前面的屋脊上跑，每一步都先跺一脚。三个工兵转过身，拦在你面前。'],
  enemies: [{ id: 's1082_yan_sapper', n: 2, name: '军团工兵' }, { id: 's1082_legionary', n: 1 }],
  fleeable: false,
  specials: [
    {
      id: 'tiles',
      name: '掀起一垄瓦砸过去',
      desc: '运动检定，成功砸得他们抱头。',
      check: { skill: 'athletics', dc: 13 },
      success: { text: '一整垄瓦哗啦啦滑下去，像发了一场大水。', dmgAll: '2d6', type: 'bludgeoning' },
      fail: { text: '瓦滑了，你也滑了。', selfDmg: '1d6' },
    },
  ],
  beats: [
    { when: 'round 2', text: ['瓦踩塌了，两个人一起掉进人家灶房，锅碗响成一片。'], dmgFoes: '1d8' },
    {
      when: 'foes 1',
      text: ['最后那个停了手，一颗玻璃眼珠映着太阳。', { speaker: '罗莎', text: '三百一十三号？我押了五个铜钱，赌守将是你！' }],
      end: 'win',
    },
  ],
  win: { goto: 'a2s_10', text: ['（待写）'] },
  lose: { effects: ['hp =18'], goto: 'a2s_10', text: ['（待写）'] },
};

const SLUICE_FIGHT = {
  title: '闸口，水没到膝盖',
  intro: ['四个工兵拿铁棍撬着水门的闸轮。黑水从门缝里挤进来，嘶嘶地响。'],
  enemies: [{ id: 's1082_yan_sapper', n: 2, name: '军团工兵' }, { id: 's1082_legionary', n: 2 }],
  fleeable: false,
  specials: [
    {
      id: 'gate',
      name: '关上半扇闸门',
      desc: '运动检定，成功用闸门把他们拍进水里。',
      check: { skill: 'athletics', dc: 14 },
      success: { text: '半扇铁闸轰地落下来，把两个人连铁棍一起压进了水里。', dmgAll: '2d6', type: 'bludgeoning' },
      fail: { text: '闸轮空转了一圈，把手敲在你下巴上。', selfDmg: '1d8' },
    },
  ],
  beats: [
    { when: 'round 2', text: ['水漫到了腰，抬腿像踩在棉花里。'], applyParty: { cond: 'slowed', turns: 2 } },
    { when: 'round 3', text: ['他们先怕了。', { speaker: '军团工兵', text: '船呢？你们的船呢？' }], applyFoes: { cond: 'frightened', turns: 1 } },
  ],
  win: { goto: 'a2s_12', text: ['（待写）'] },
  lose: { effects: ['hp =15'], goto: 'a2s_12', text: ['（待写）'] },
};

export const SCENES = {
  a2s_01: {
    id: 'a2s_01', title: '没有一个人信', chapter: '第二幕 · 共守', art: 'ev_wex_precipice',
    loc: '傲山 · 多伦多尔的后帐', date: '1086年10月30日傍晚',
    first: ['quest q_s start'],
    text: ['（待写）'],
    choices: [
      { text: '把面具递给他：你自己闻，里面是什么味', goto: 'a2s_02', effects: ['companion -velis', 'companion -nahra'] },
      { text: '刀架上他的脖子，挟着他从十万人中间走出去', check: { skill: 'athletics', dc: 14, alt: ['intimidation'] },
        effects: ['companion -velis', 'companion -nahra'], ok: { goto: 'a2s_02', text: ['（待写）'] },
        fail: { effects: ['damage 1d8'], goto: 'a2s_02', text: ['（待写）'] } },
      { text: '掉头冲向泰伦，把裹脸的披风扯下来', tag: '胆大', combat: TENT_FIGHT },
      { text: '把第三块桥板扔在他脚下：你欠我的，今天还', goto: 'a2s_02', effects: ['companion -velis', 'companion -nahra'] },
    ],
  },
  a2s_02: {
    id: 'a2s_02', title: '你是谁家的兵', art: 'ev_diverse_court',
    loc: '天楼 · 议事会', date: '1087年春',
    first: ['companion +shenlian', 'companion +guan', 'codex tianlou', 'codex shenlian', 'codex guan_chao', 'codex yanhe_cities'],
    text: ['（待写）'],
    choices: [
      { text: '抢过面具，用刀尖在里面刻一个“跑”字，再还给他们', check: { skill: 'sleight', dc: 13 }, effects: ['flag s_carved'],
        ok: { goto: 'a2s_03', text: ['（待写）'] }, fail: { effects: ['damage 1d6'], goto: 'a2s_03', text: ['（待写）'] } },
      { text: '一脚踢翻郑雍的椅子：和平？他明天就打过来！', goto: 'a2s_03', effects: ['rep river -1', 'rep commons +1'] },
      { text: '跟郑雍打赌：我守住江右一年，你站着跟我说话', check: { skill: 'persuasion', dc: 13 },
        ok: { effects: ['flag s_bet'], goto: 'a2s_03', text: ['（待写）'] }, fail: { goto: 'a2s_03', text: ['（待写）'] } },
      { text: '请傲山逃来的剑客替你作保', if: 'flag.duel_won || flag.duel_deal', goto: 'a2s_03', effects: ['gold +60', 'rep xia +1'] },
    ],
  },
  a2s_03: {
    id: 'a2s_03', title: '第一封箭书', art: 'ev_cave',
    loc: '江右关 · 壕沟', date: '1090年夏',
    first: ['world years =6', 'item +s1082_letters', 'codex luo_heng', 'quest q_s stage 2'],
    text: ['（待写）'],
    choices: [
      { text: '把四十副镣铐全打开：要走的现在走，我不拦', goto: 'a2s_04' },
      { text: '拎着三块死囚牌，拍在骆衡的棋盘上：你自己来挖', goto: 'a2s_04', effects: ['rep river -1'] },
      { text: '拿刀堵住壕口：现在跑，天亮照样是死！挖完再骂我', check: { skill: 'intimidation', dc: 13 }, ok: { goto: 'a2s_04', text: ['（待写）'] },
        fail: { goto: 'a2s_04', text: ['（待写）'] } },
      { text: '先把人全抬出来，再扒开河堤，把壕灌满', tag: '渡口', if: "origin == 'river'", goto: 'a2s_04' },
      { text: '跺一脚，叫壕沟自己沉下去两丈', tag: '神', if: 'is.god', goto: 'a2s_04' },
    ],
  },
  a2s_04: {
    id: 'a2s_04', title: '前面是柱营', art: 'ev_settings_conquerors',
    loc: '江右 · 隘口', date: '1090年秋',
    first: ['level 5', 'flag s_faked', 'codex upper_yanshen_battle', 'codex pillar_camp'],
    text: ['（待写）'],
    choices: [
      { text: '扯开嗓子喊：开饭了！再拍倒那个没听懂的新兵', check: { skill: 'athletics', dc: 13 }, ok: { text: ['（待写）'], combat: RAVINE_FIGHT },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], combat: RAVINE_FIGHT } },
      { text: '摘下头盔往前走十步，让他们看清是你，再喊', effects: ['damage 1d10'], combat: RAVINE_FIGHT },
      { text: '下令放箭，谁上来射谁', effects: ['flag s_shot'], combat: RAVINE_FIGHT },
      { text: '学泰伦的口气下令：后撤三十步，整队！', tag: '军团', if: "origin == 'legion'", check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], combat: { ...RAVINE_FIGHT, enemies: [{ id: 's1082_guard', n: 1, name: '督战队' }, { id: 's1082_legionary', n: 2 }] } },
        fail: { text: ['（待写）'], combat: { ...RAVINE_FIGHT, enemies: [{ id: 's1082_guard', n: 3, name: '督战队' }, { id: 's1082_legionary', n: 2 }] } } },
      { text: '对着整条山沟说一声：躺下', tag: '神', if: 'is.god', goto: 'a2s_05' },
    ],
  },
  a2s_05: {
    id: 'a2s_05', title: '溪梁院的火', art: 'ev_dark_forest',
    loc: '仙界 · 溪梁院', date: '1091年冬，夜',
    first: ['rest short', 'codex creekbridge'],
    text: ['（待写）'],
    choices: [
      { text: '冲进正屋救宁照', goto: 'a2s_06', effects: ['damage 2d6', 'flag s_ning'] },
      { text: '下井捞金甲', goto: 'a2s_06', effects: ['flag s_armor', 'approval yiqing -2'] },
      { text: '叫易青进屋，你下井，两样都赌', check: { skill: 'athletics', dc: 14 }, effects: ['flag s_both'], ok: { goto: 'a2s_06', text: ['（待写）'] },
        fail: { goto: 'a2s_06', text: ['（待写）'] } },
      { text: '先去停灵的偏屋，把我爹的骨头抱出来', tag: '山门', if: "origin == 'xia'", goto: 'a2s_06', effects: ['flag s_ning'] },
    ],
  },
  a2s_06: {
    id: 'a2s_06', title: '今晚别吃鱼', art: 'ev_fat_loot',
    loc: '江都 · 城主府', date: '1092年春，夜',
    first: ['world years =4', 'quest q_s stage 3'],
    text: ['（待写）'],
    choices: [
      { text: '把整条鱼夹进城主碗里：鱼头朝谁，谁先吃', effects: ['flag s_fish'],
        combat: { ...FISH_FIGHT, beats: [{ when: 'round 1', text: ['他掀了桌子，衣袖先翻了，掉出两把短刀。'], applyFoes: { cond: 'dazed', turns: 1 } }, { when: 'foe 60%', text: [{ speaker: '江都城主', text: '你吃一口，就一口，我一万户人都谢你。' }] }, { when: 'foe 30%', text: ['你们俩一起撞开窗户，从二楼掉进了荷花池。'], dmgParty: '1d6', dmgFoes: '1d6' }] } },
      { text: '一口咬下去，装作中毒倒在桌上', check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], combat: { ...FISH_FIGHT, enemies: [{ id: 's1082_jiangdu', n: 1 }] } },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], combat: FISH_FIGHT } },
      { text: '把多伦多尔的信大声念给客人听，叫他们看桌子下面', effects: ['flag s_fish', 'rep river -1'], combat: FISH_FIGHT },
      { text: '趁上汤，把鱼肚子里的刀换成他自己那双银筷子', check: { skill: 'sleight', dc: 14 }, effects: ['flag s_fish'],
        ok: { text: ['（待写）'], combat: { ...FISH_FIGHT, beats: [{ when: 'round 1', text: ['他掰开鱼肚子，看见了自己的筷子。厨子在门口笑出了声。'], applyFoes: { cond: 'exposed', turns: 2 } }, { when: 'foe 60%', text: [{ speaker: '江都城主', text: '你吃一口，就一口，我一万户人都谢你。' }] }, { when: 'foe 30%', text: ['你们俩一起撞开窗户，从二楼掉进了荷花池。'], dmgParty: '1d6', dmgFoes: '1d6' }] } },
        fail: { text: ['（待写）'], combat: FISH_FIGHT } },
      { text: '把鱼叫醒', tag: '神', if: 'is.god', goto: 'a2s_07', effects: ['flag s_fish', 'rest long'] },
    ],
  },
  a2s_07: {
    id: 'a2s_07', title: '三万两', art: 'ev_treasure_fleet_ship',
    loc: '天楼 · 沈莲的船底舱', date: '1092年冬，夜',
    first: ['flag know_contract', 'item +s1082_contract', 'codex hired_ambush', 'codex yanszin'],
    text: ['（待写）'],
    choices: [
      { text: '举着雇契冲上甲板，念给码头上两百个船工听', goto: 'a2s_08', effects: ['rep commons +1', 'rep river -1', 'flag s_read'] },
      { text: '把纸揣进怀里，朝外面喊：点啊，明天全城都会问', check: { skill: 'intimidation', dc: 14 }, effects: ['flag s_kept'],
        ok: { goto: 'a2s_08', text: ['（待写）'] }, fail: { effects: ['damage 2d6'], goto: 'a2s_08', text: ['（待写）'] } },
      { text: '把纸还给沈莲：你家的事，你自己说', goto: 'a2s_08', effects: ['approval shenlian +2', 'flag s_read'] },
      { text: '这座城先动的手，那就让它自己走过去道歉', tag: '神', if: 'is.god && !flag.gd_won', goto: 'gd_s_01',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2', 'level 10'] },
    ],
  },
  a2s_08: {
    id: 'a2s_08', title: '见人就笑', art: 'load_26',
    loc: '天楼 · 水门营房', date: '1093年冬，夜',
    first: ['world years =3', 'codex beikdugang'],
    text: ['（待写）'],
    choices: [
      { text: '把弩推还给关潮：你去，我在门外等', goto: 'a2s_09', effects: ['flag guan_own', 'item +s1082_tianlou_crossbow'] },
      { text: '开门对护卫说：图是我弄丢的', goto: 'a2s_09', effects: ['flag guan_hid', 'rep river -1', { if: '!flag.x_a2s_08', then: ['damage 3d6'] }] },
      { text: '押着关汐走上大街，当众问他：图卖给谁了', goto: 'a2s_09', effects: ['flag guan_exposed', 'flag guan_gone', 'flag s_rudder', 'companion -guan'] },
      { text: '先去赌坊，把那八百两赢回来', if: "class == 'rogue'", once: true, check: { skill: 'sleight', dc: 14 },
        ok: { effects: ['flag x_a2s_08'], text: ['（待写）'] }, fail: { text: ['（待写）'] } },
    ],
  },
  a2s_09: {
    id: 'a2s_09', title: '守将的印', art: 'ev_wex_precipice',
    loc: '沙渚城 · 屋顶上', date: '1094年2月底，放水前一天',
    first: ['world years =2', 'rest short', 'quest q_s stage 4'],
    text: ['（待写）'],
    choices: [
      { text: '先叫沈莲把一条船的舵卸下来锁进我屋里，再上房', effects: ['flag s_rudder'],
        combat: { ...ROOF_FIGHT, enemies: [{ id: 's1082_yan_sapper', n: 2, name: '军团工兵' }, { id: 's1082_legionary', n: 2 }] } },
      { text: '印往易青怀里一塞，拉着关潮就往上爬', if: '!flag.guan_gone', combat: ROOF_FIGHT },
      { text: '印往易青怀里一塞，自己往上爬', if: 'flag.guan_gone', combat: ROOF_FIGHT },
      { text: '不管工兵，吹号，叫八百个守军一条街一条街地围他', goto: 'a2s_10', effects: ['rep commons -1'] },
      { text: '抄近路，堵在他前面', if: "class == 'monk' || class == 'rogue' || race == 'harpy'",
        combat: { ...ROOF_FIGHT, beats: [{ when: 'round 1', text: ['你从他们背后的屋檐下面翻了上来。'], applyFoes: { cond: 'dazed', turns: 1 } }, { when: 'round 2', text: ['瓦踩塌了，两个人一起掉进人家灶房，锅碗响成一片。'], dmgFoes: '1d8' }, { when: 'foes 1', text: ['最后那个停了手，一颗玻璃眼珠映着太阳。', { speaker: '罗莎', text: '三百一十三号？我押了五个铜钱，赌守将是你！' }], end: 'win' }] } },
    ],
  },
  a2s_10: {
    id: 'a2s_10', title: '坝上', art: 'ev_wex_precipice',
    loc: '沙渚城上游 · 坝上', date: '1094年2月底，夜',
    first: ['world years =2', 'codex rezangal'],
    text: ['（待写）'],
    choices: [
      { text: '抢他的马，马上往回跑', goto: 'a2s_11' },
      { text: '跳下去，把酒坛和刀鞘塞进闸轮', check: { skill: 'athletics', dc: 14 }, ok: { effects: ['flag s_wheel'], goto: 'a2s_11', text: ['（待写）'] },
        fail: { effects: ['damage 1d10'], goto: 'a2s_11', text: ['（待写）'] } },
      { text: '刀架在他脖子上：叫他们停！', check: { skill: 'intimidation', dc: 16 },
        ok: { effects: ['flag s_wheel'], goto: 'a2s_11', text: ['（待写）'] }, fail: { goto: 'a2s_11', text: ['（待写）'] } },
      { text: '告诉他：真皇帝的金甲在我手里，上面有你划的刀痕', goto: 'a2s_11' },
    ],
  },
  a2s_11: {
    id: 'a2s_11', title: '水来了', art: 'ev_looming_death',
    loc: '沙渚城，大水里', date: '1094年2月底，同夜',
    text: ['（待写）'],
    choices: [
      { text: '先去药庐，一个一个往楼上背', check: { skill: 'athletics', dc: 13 }, effects: ['flag s_roof_med'],
        ok: { goto: 'a2s_12', text: ['（待写）'] }, fail: { goto: 'a2s_12', text: ['（待写）'] } },
      { text: '先去孩子最多的那条巷', goto: 'a2s_12', effects: ['flag s_roof_kids'] },
      { text: '先去闸口，把撬闸的工兵赶下水', effects: ['flag s_roof_gate'], combat: SLUICE_FIGHT },
      { text: '拆下城门板当船，药庐和巷子两头跑', tag: '渡口', if: "origin == 'river'", check: { skill: 'survival', dc: 14 }, effects: ['flag s_roof_kids'],
        ok: { effects: ['flag s_roof_med'], goto: 'a2s_12', text: ['（待写）'] }, fail: { goto: 'a2s_12', text: ['（待写）'] } },
    ],
  },
  a2s_12: {
    id: 'a2s_12', title: '请你代守', art: 'ev_looming_death',
    loc: '沙渚城 · 码头边的屋顶上', date: '1094年2月底，后半夜',
    text: ['（待写）'],
    choices: [
      { text: '告诉他们：没有船了。议事会跑了。我没跑', goto: 'a2s_13', effects: ['flag s_told_roof'] },
      { text: '骗他们：船天亮就到，先把孩子往高处递', check: { skill: 'deception', dc: 14 }, effects: ['flag s_lied_roof'],
        ok: { goto: 'a2s_13', text: ['（待写）'] }, fail: { goto: 'a2s_13', text: ['（待写）'] } },
      { text: '把信和十二个名字一字一句念给他们听', goto: 'a2s_13', effects: ['flag s_letter_out'] },
      { text: '蹲下来，跟水说：出去', tag: '神', if: 'is.god', goto: 'a2s_13', effects: ['flag s_roof_all'] },
    ],
  },
  a2s_13: {
    id: 'a2s_13', title: '天亮前后', art: 'ev_elephants_and_peasants',
    loc: '沙渚城 · 屋顶上', date: '1094年3月，天亮',
    first: ['level 6', 'codex siran', 'codex elizar'],
    text: ['（待写）'],
    choices: [
      { text: '上埃利扎尔的马，去把船追回来', goto: 'a3s_01' },
      { text: '朝多伦多尔喊：我认罪，放他们上船！', tag: '改投军团', goto: 'a3k_01', effects: ['unflag route_s', 'flag route_k', 'flag crossed', 'flag x_from_s'] },
      { text: '跳上希兰的船，去下游救人', tag: '改走护生', goto: 'a3h_01', effects: ['unflag route_s', 'flag route_h', 'flag crossed', 'flag x_from_s'] },
      { text: '松开手，让水把你带走', goto: 'end_owed', effects: ['flag fin_from_a2'] },
    ],
  },
};
