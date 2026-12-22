// s1444《送神》第一幕后半：公祭，断桥。还有共用结局《推车的人》。
// 骨架：正文都是“（待写）”，写手只改文字。选项、旗标、出口按 ROUTES.md 和 SCENES_*.md，改动见 ROUTES.md 末尾的“骨架说明”。
export const SCENES = {
  a1_12: {
    id: 'a1_12', title: '谁捅死了谁', chapter: '第一幕 · 公祭', art: 'ev_dwarven_dungeon_ongoing', loc: '卡斯托纳斯 · 奈拉特神殿的地牢', date: '1444年奈拉月17日',
    first: ['world days =45', 'level 3', 'rest long', 'codex tenth_council'],
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '刀往下压：你从背后捅死了科琳！', if: '!flag.a1_x_12', effects: ['flag a1_x_12'], result: ['（待写）'], goto: 'a1_12' },
      { text: '让他把右手从袖子里伸出来', if: '!flag.a1_x_12', effects: ['flag a1_x_12'], result: ['（待写）'], goto: 'a1_12' },
      {
        text: '想起来了：审判那晚你冻得发抖，身上根本没有披风', if: '!flag.a1_x_12', check: { skill: 'investigation', dc: 11 }, effects: ['flag a1_x_12'],
        ok: { text: ['（待写）'], goto: 'a1_12' }, fail: { text: ['（待写）'], goto: 'a1_12' },
      },
      { text: '告诉他：她临死叫的名字是两个字，你的名字四个字', if: '!flag.a1_x_12 && flag.lips_seen', effects: ['flag a1_x_12'], result: ['（待写）'], goto: 'a1_12' },
      // 第二步
      {
        text: '夺下多米尼克腰上的钥匙，开门把她拉出来', if: 'flag.a1_x_12', check: { skill: 'athletics', dc: 12 }, effects: ['companion +garaele'],
        ok: { text: ['（待写）'], goto: 'a1_13' }, fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a1_13' },
      },
      { text: '打开隔壁的牢门，放出二十个兽人俘虏', tag: '承嗣派', if: 'flag.a1_x_12', effects: ['rep clans +1', 'companion +garaele'], result: ['（待写）'], goto: 'a1_13' },
      {
        text: '叫多米尼克护着她，自己一个打两个', tag: '试炼派', if: 'flag.a1_x_12', check: { skill: 'athletics', dc: 13 }, effects: ['companion +garaele'],
        ok: { text: ['（待写）'], effects: ['rep corintar +1'], goto: 'a1_13' },
        fail: { text: ['（待写）'], effects: ['damage 1d8', 'rep corintar +1'], goto: 'a1_13' },
      },
      {
        text: '冲楼上三百个兵喊：有人在神殿里杀人，都下来看！', tag: '无冕派', if: 'flag.a1_x_12', effects: ['world word +1', 'companion +garaele'], result: ['（待写）'],
        goto: 'a1_13',
      },
      {
        text: '把牢门整扇扯下来，当盾牌推过去', tag: '左手', if: 'flag.a1_x_12', effects: [{ if: '!is.god', then: ['world white +1'] }, 'companion +garaele'],
        result: ['（待写）'], goto: 'a1_13',
      },
      {
        text: '拿一根铁丝开矮人的锁，把刺客锁在里面', tag: '负怨者兵团', if: "flag.a1_x_12 && origin == 'grudge'", effects: ['companion +garaele'],
        result: ['（待写）'], goto: 'a1_13',
      },
    ],
  },
  a1_13: {
    id: 'a1_13', title: '一条街一条街地搜', art: 'ev_wex_precipice', loc: '卡斯托纳斯 · 下城', date: '1444年奈拉月17日',
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '告诉那个声音：好', if: '!flag.a1_x_13', effects: ['flag wish_2', 'var deals +1', 'flag daras_alive', 'flag a1_x_13'],
        result: ['（待写）'], goto: 'a1_13',
      },
      {
        text: '回头去井里救达拉斯', if: '!flag.a1_x_13', check: { skill: 'athletics', dc: 13 }, effects: ['flag a1_x_13'],
        ok: { text: ['（待写）'], effects: ['flag daras_alive'], goto: 'a1_13' },
        fail: { text: ['（待写）'], effects: ['damage 1d10', 'flag daras_alive'], goto: 'a1_13' },
      },
      { text: '先走，保住大酋长', if: '!flag.a1_x_13', effects: ['flag daras_dead', 'var names +1', 'flag a1_x_13'], result: ['（待写）'], goto: 'a1_13' },
      {
        text: '吹兽人的撤退号', tag: '承嗣派', if: '!flag.a1_x_13', effects: ['flag daras_alive', 'rep clans +1', 'flag a1_x_13'], result: ['（待写）'],
        goto: 'a1_13',
      },
      {
        text: '一个人堵住巷口，让别人先走', tag: '试炼派', if: '!flag.a1_x_13', check: { skill: 'athletics', dc: 14 },
        effects: ['rep companies +1', 'flag a1_x_13'], ok: { text: ['（待写）'], effects: ['flag daras_alive'], goto: 'a1_13' },
        fail: { text: ['（待写）'], effects: ['damage 1d10', 'flag daras_alive'], goto: 'a1_13' },
      },
      {
        text: '挨家敲门，让大家点灯出来看', tag: '无冕派', if: '!flag.a1_x_13', effects: ['flag daras_alive', 'world word +1', 'flag a1_x_13'],
        result: ['（待写）'], goto: 'a1_13',
      },
      // 第二步
      {
        text: '把刀咬在嘴里，去掰车底那些手', if: 'flag.a1_x_13', result: ['（待写）'],
        combat: {
          title: '吊在半空', intro: '（待写）', enemies: [{ id: 'griffon_starved' }, { id: 'morningstar_young', n: 2 }],
          specials: [
            {
              id: 'ride', name: '骑到狮鹫背上', check: { skill: 'animal', dc: 13 }, success: { text: '（待写）', dmgAll: '6d6', type: 'bludgeoning' },
              fail: { text: '（待写）', selfDmg: '1d8' },
            },
          ],
          beats: [{ when: 'round 2', dmgParty: '1d6', text: ['（待写）'] }, { when: 'round 3', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_14' }, lose: { effects: ['damage 1d8'], text: ['（待写）'], goto: 'a1_14' },
        },
      },
      {
        text: '对阿坦说：没事，他们都好好的', if: 'party.tan && !flag.a1_x_tan13 && flag.a1_x_13 && (flag.wish_2 || flag.daras_dead)',
        effects: ['var tan_lies +1', 'flag a1_x_tan13'], result: ['（待写）'], goto: 'a1_13',
      },
      {
        text: '说实话，他们都死了', if: 'party.tan && !flag.a1_x_tan13 && flag.a1_x_13 && (flag.wish_2 || flag.daras_dead)',
        effects: ['flag a1_x_tan13'], result: ['（待写）'], goto: 'a1_13',
      },
    ],
  },
  a1_14: {
    id: 'a1_14', title: '跪在雪里的石像', art: 'ev_high_temple_in_distance', loc: '试炼山顶', date: '1444年奈拉月19日',
    first: ['codex trials_of_castan'],
    text: ['（待写）'],
    choices: [
      {
        text: '挡在锤子前面', check: { skill: 'athletics', dc: 13 }, effects: ['flag golem_seen', 'companion +belgrak', 'codex ninth_trial'],
        ok: { text: ['（待写）'], goto: 'a1_15' }, fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a1_15' },
      },
      {
        text: '告诉他：砸了它，就再也没有人知道科琳是怎么死的', check: { skill: 'persuasion', dc: 12 },
        effects: ['flag golem_seen', 'companion +belgrak', 'codex ninth_trial'], ok: { text: ['（待写）'], goto: 'a1_15' },
        fail: { text: ['（待写）'], goto: 'a1_15' },
      },
      {
        text: '让他砸，自己冲着北面山谷里的兽人营火喊：你们大酋长还没死！', tag: '承嗣派',
        effects: ['rep clans +1', 'flag golem_seen', 'companion +belgrak', 'codex ninth_trial'], result: ['（待写）'], goto: 'a1_15',
      },
      {
        text: '从他锤子下面走过去，去够悬崖边那把皇帝的椅子', tag: '试炼派', check: { skill: 'athletics', dc: 14 },
        effects: ['flag golem_seen', 'companion +belgrak', 'codex ninth_trial'],
        ok: { text: ['（待写）'], effects: ['rep corintar +1'], goto: 'a1_15' },
        fail: { text: ['（待写）'], effects: ['damage 1d6', 'rep corintar +1'], goto: 'a1_15' },
      },
      {
        text: '敲敲那把椅子：四百年没人坐，天塌了吗？你替谁丢人？', tag: '无冕派',
        effects: ['world word +1', 'flag golem_seen', 'companion +belgrak', 'codex ninth_trial'], result: ['（待写）'], goto: 'a1_15',
      },
      {
        text: '告诉他：我父亲就是玛瑙之门的守门人', tag: '负怨者兵团', if: "origin == 'grudge'",
        effects: ['approval belgrak +2', 'flag golem_seen', 'companion +belgrak', 'codex ninth_trial'], result: ['（待写）'], goto: 'a1_15',
      },
      {
        text: '走过去，在椅子上坐一坐', tag: '神', if: 'is.god', effects: ['flag golem_seen', 'companion +belgrak', 'codex ninth_trial'],
        result: ['（待写）'], goto: 'a1_15',
      },
    ],
  },
  a1_15: {
    id: 'a1_15', title: '他当他死了', art: 'ev_cave', loc: '试炼山顶 · 石屋', date: '1444年奈拉月19日',
    first: ['codex dookan', 'codex khugdihr'],
    text: ['（待写）'],
    choices: [
      {
        text: '告诉他：他听得见。你再说一遍', effects: ['flag gurzan_told'], result: ['（待写）'],
        combat: {
          title: '山顶石屋', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 3 }], allies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_16' },
          lose: { text: ['（待写）'], goto: 'a1_16' },
        },
      },
      {
        text: '什么也不说，把那碗酒替他父亲喝了', result: ['（待写）'],
        combat: {
          title: '山顶石屋', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 3 }], allies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_16' },
          lose: { text: ['（待写）'], goto: 'a1_16' },
        },
      },
      {
        text: '告诉他：等这事完了，我照规矩去跟你要那二十个氏族', tag: '承嗣派', effects: ['rep clans +1'], result: ['（待写）'],
        combat: {
          title: '山顶石屋', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 3 }], allies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_16' },
          lose: { text: ['（待写）'], goto: 'a1_16' },
        },
      },
      {
        text: '约他：等这事完了，你我一起上来，打那尊石像', tag: '试炼派', effects: ['rep companies +1'], result: ['（待写）'],
        combat: {
          title: '山顶石屋', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 3 }], allies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_16' },
          lose: { text: ['（待写）'], goto: 'a1_16' },
        },
      },
      {
        text: '告诉他：没有神。只有你爹', tag: '无冕派', effects: ['world word +1'], result: ['（待写）'],
        combat: {
          title: '山顶石屋', intro: '（待写）', enemies: [{ id: 'morningstar_young', n: 3 }], allies: [{ id: 'gurzan_young' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }], fleeable: false, win: { text: ['（待写）'], goto: 'a1_16' },
          lose: { text: ['（待写）'], goto: 'a1_16' },
        },
      },
    ],
  },
  a1_16: {
    id: 'a1_16', title: '公祭前夜', art: 'ev_multi_racial_merc', loc: '卡斯托纳斯城外 · 营地', date: '1444年奈拉月21日',
    first: ['world days =41', 'rest short', 'var night =0'],
    text: ['（待写）'],
    shop: { name: '愚足', blurb: '半身人行商，馅饼凉了照原价卖', stock: ['healing_potion', 'halfling_pie', 'bandage', 'antidote'] },
    choices: [
      {
        text: '出城找乌什卡回来：我来请你磨骨头，别人磨不匀', if: 'flag.ushka_left && !flag.ushka_back && var.night < 2', once: true,
        check: { skill: 'persuasion', dc: 12 }, effects: ['flag ushka_back', 'companion +ushka', 'var night +1'],
        ok: { text: ['（待写）'], goto: 'a1_16' }, fail: { text: ['（待写）'], effects: ['damage 1d4'], goto: 'a1_16' },
      },
      {
        text: '陪乌什卡磨锤子', if: '!flag.ushka_left && party.ushka && var.night < 2', once: true, effects: ['approval ushka +1', 'var night +1'],
        result: ['（待写）'], goto: 'a1_16',
      },
      {
        text: '去找洛朗，再练一夜剑', tag: '试炼派', if: 'var.night < 2', once: true,
        effects: ['flag laurens_lesson', 'rep companies +1', 'var night +1'], result: ['（待写）'], goto: 'a1_16',
      },
      { text: '找老布兰多克喝酒', if: 'var.night < 2', once: true, effects: ['flag a1_x_brandoc', 'var night +1'], result: ['（待写）'], goto: 'a1_16' },
      {
        text: '办自己的那件事', if: 'var.night < 2', once: true,
        effects: [
          'flag own_clue',
          { if: "origin == 'corintar'", then: ['quest q_o_corintar start'] },
          { if: "origin == 'sons'", then: ['quest q_o_sons start'] },
          { if: "origin == 'wex'", then: ['quest q_o_wex start'] },
          { if: "origin == 'grudge'", then: ['quest q_o_grudge start'] },
          { if: "origin == 'tide'", then: ['quest q_o_tide start'] },
          'var night +1',
        ],
        result: ['（待写）'], goto: 'a1_16',
      },
      {
        text: '告诉老霍恩他儿子埋在哪', if: 'var.night < 2', once: true,
        effects: ['flag horn_told', { if: '!flag.name_will', then: ['flag name_will', 'var names +1'] }, 'var night +1'], result: ['（待写）'],
        goto: 'a1_16',
      },
      { text: '睡一觉', if: 'var.night < 2', once: true, effects: ['heal 2d8', 'var night +1'], result: ['（待写）'], goto: 'a1_16' },
      {
        text: '去俘虏营，把三百个人的脚镣松一夜，天亮以前自己再锁上', tag: '承嗣派', if: 'var.night < 2', once: true, effects: ['rep clans +2', 'var night +1'],
        result: ['（待写）'], goto: 'a1_16',
      },
      {
        text: '跟排队磕头的人坐一会儿，听他们到底求什么', tag: '无冕派', if: 'var.night < 2', once: true, effects: ['world word +1', 'var night +1'],
        result: ['（待写）'], goto: 'a1_16',
      },
      { text: '天亮了，推车去广场', if: 'var.night >= 2', result: ['（待写）'], goto: 'a1_17' },
      {
        text: '对阿坦说：没有', if: 'party.tan && !flag.a1_x_tan16 && var.night >= 1', effects: ['var tan_lies +1', 'flag a1_x_tan16'],
        result: ['（待写）'], goto: 'a1_16',
      },
      { text: '对阿坦说：说过，每天夜里都说', if: 'party.tan && !flag.a1_x_tan16 && var.night >= 1', effects: ['flag a1_x_tan16'], result: ['（待写）'], goto: 'a1_16' },
    ],
  },
  a1_17: {
    id: 'a1_17', title: '圣手', art: 'ev_piety', loc: '卡斯托纳斯 · 军团广场', date: '1444年奈拉月22日',
    first: ['world days =40', { if: '!is.god', then: ['world white +1'] }, 'flag holy_hand', 'quest q_proof stage 2', 'codex regent_court', 'codex corinite'],
    text: ['（待写）'],
    choices: [
      { text: '直说：大酋长是我杀的，跟科琳没关系', result: ['（待写）'], goto: 'a1_18' },
      { text: '叫蓝牙上来认', if: 'flag.tusk_told', result: ['（待写）'], goto: 'a1_18' },
      { text: '用兽人话喊给俘虏听', tag: '承嗣派', effects: ['rep clans +1'], result: ['（待写）'], goto: 'a1_18' },
      { text: '叫台下最能打的砍我一刀，空手接住给他们看', tag: '试炼派', effects: ['rep corintar +1'], result: ['（待写）'], goto: 'a1_18' },
      { text: '补一句：没有神帮过我，天上也没人派我来', tag: '无冕派', effects: ['world word +1'], result: ['（待写）'], goto: 'a1_18' },
      {
        text: '往北走，替兽人把脖子上的链子扯断', tag: '神', if: 'is.god',
        effects: ['flag rt_h', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a1'], result: ['（待写）'],
        goto: 'gd_h_01',
      },
      {
        text: '往山上走，坐到那把椅子上去', tag: '神', if: 'is.god',
        effects: ['flag rt_t', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a1'], result: ['（待写）'],
        goto: 'gd_t_01',
      },
      {
        text: '往天上走，敲门看看他到底在不在', tag: '神', if: 'is.god',
        effects: ['flag rt_c', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a1'], result: ['（待写）'],
        goto: 'gd_c_01',
      },
    ],
  },
  a1_18: {
    id: 'a1_18', title: '供起来', art: 'ev_piety', loc: '卡斯托纳斯 · 焦塔顶', date: '1444年奈拉月22日',
    text: ['（待写）'],
    choices: [
      // 第一步
      { text: '答应那个求儿子活到二十岁的母亲：他会的', if: '!flag.a1_x_18', effects: ['flag a1_x_18'], result: ['（待写）'], goto: 'a1_18' },
      { text: '对她说实话：我听得见你，可是我办不到', if: '!flag.a1_x_18', effects: ['flag a1_x_mother', 'flag a1_x_18'], result: ['（待写）'], goto: 'a1_18' },
      {
        text: '用圣手下一道令：三百个俘虏，今天全放', tag: '承嗣派', if: '!flag.a1_x_18', effects: ['flag holy_used', 'rep clans +2', 'flag a1_x_18'],
        result: ['（待写）'], goto: 'a1_18',
      },
      {
        text: '用圣手下一道令：试炼山顶那把椅子，我要去坐', tag: '试炼派', if: '!flag.a1_x_18', effects: ['flag holy_used', 'rep corintar +1', 'flag a1_x_18'],
        result: ['（待写）'], goto: 'a1_18',
      },
      { text: '冲着排队的人喊：我不是圣人，都回家去', tag: '无冕派', if: '!flag.a1_x_18', effects: ['world word +1', 'flag a1_x_18'], result: ['（待写）'], goto: 'a1_18' },
      // 第二步
      { text: '告诉他：是你在求我原谅，不是我求你', if: 'flag.a1_x_18', result: ['（待写）'], goto: 'a1_19' },
      {
        text: '把金链子绕上他的脖子：钥匙', if: 'flag.a1_x_18', check: { skill: 'intimidation', dc: 12 }, ok: { text: ['（待写）'], goto: 'a1_19' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a1_19' },
      },
      { text: '问他：你明知道是我杀的，为什么还要喊圣手？', if: 'flag.a1_x_18', result: ['（待写）'], goto: 'a1_19' },
    ],
  },
  a1_19: {
    id: 'a1_19', title: '别烧他', art: 'ev_castellos_is_dead', loc: '卡斯托纳斯 · 军团广场', date: '1444年奈拉月22日',
    first: ['codex deadfang'],
    text: ['（待写）'],
    choices: [
      // 第一步
      {
        text: '踩着人头冲进火里抢车', if: '!flag.a1_x_19', check: { skill: 'acrobatics', dc: 13 },
        effects: ['flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'], ok: { text: ['（待写）'], goto: 'a1_19' },
        fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a1_19' },
      },
      {
        text: '先找射箭的人', if: '!flag.a1_x_19',
        effects: ['damage 1d6', 'flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'], result: ['（待写）'], goto: 'a1_19',
      },
      {
        text: '冲俘虏喊：救你们大酋长！', tag: '承嗣派', if: '!flag.a1_x_19',
        effects: ['rep clans +1', 'flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'], result: ['（待写）'],
        goto: 'a1_19',
      },
      {
        text: '什么也不喊，自己走进火里，把他扛出来', tag: '试炼派', if: '!flag.a1_x_19',
        effects: ['damage 1d8', 'rep corintar +1', 'flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'],
        result: ['（待写）'], goto: 'a1_19',
      },
      {
        text: '接着老布兰多克往下喊：她是被人从背后捅死的！别拜她，查凶手！', tag: '无冕派', if: '!flag.a1_x_19',
        effects: ['world word +2', 'flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'], result: ['（待写）'],
        goto: 'a1_19',
      },
      {
        text: '把柴堆下面的铁架子整个掀翻', tag: '左手', if: '!flag.a1_x_19',
        effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'],
        result: ['（待写）'], goto: 'a1_19',
      },
      {
        text: '吹一口气', tag: '神', if: '!flag.a1_x_19 && is.god',
        effects: ['flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'], result: ['（待写）'], goto: 'a1_19',
      },
      {
        text: '叫达拉斯带人从井边杀过来接应', tag: '达梅里亚之子', if: "!flag.a1_x_19 && origin == 'sons' && flag.daras_alive",
        effects: ['rep moon +1', 'flag a1_x_19', 'flag brandoc_spoke', 'flag korgus_spoke', 'var names +1'], result: ['（待写）'], goto: 'a1_19',
      },
      // 第二步
      { text: '推着着火的车直冲过去，看谁不让路', if: 'flag.a1_x_19', result: ['（待写）'], goto: 'a1_20' },
      { text: '叫大酋长一路骂人，谁挡路骂谁', if: 'flag.a1_x_19', result: ['（待写）'], goto: 'a1_20' },
      {
        text: '站住，跟他们讲最后一次道理', if: 'flag.a1_x_19', check: { skill: 'persuasion', dc: 14 }, ok: { text: ['（待写）'], goto: 'a1_20' },
        fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a1_20' },
      },
      { text: '不跑，推着车慢慢走', tag: '神', if: 'flag.a1_x_19 && is.god', result: ['（待写）'], goto: 'a1_20' },
      {
        text: '对阿坦说：是神迹', if: 'party.tan && !flag.a1_x_tan19 && flag.a1_x_19', effects: ['var tan_lies +1', 'flag a1_x_tan19'],
        result: ['（待写）'], goto: 'a1_19',
      },
      { text: '对阿坦说：不是，他一直就没死透', if: 'party.tan && !flag.a1_x_tan19 && flag.a1_x_19', effects: ['flag a1_x_tan19'], result: ['（待写）'], goto: 'a1_19' },
      {
        text: '对马布格说：对，都是为了那三百个人', tag: '退潮的人', if: "flag.a1_x_19 && origin == 'tide' && !flag.a1_x_mabug && !flag.a1_x_mabug_wait", once: true,
        effects: ['flag a1_x_mabug'], result: ['（待写）'],
      },
      {
        text: '对马布格说：等跑出去，我亲口告诉你', tag: '退潮的人', if: "flag.a1_x_19 && origin == 'tide' && !flag.a1_x_mabug && !flag.a1_x_mabug_wait", once: true,
        effects: ['flag a1_x_mabug_wait'], result: ['（待写）'],
      },
    ],
  },
  a1_20: {
    id: 'a1_20', title: '断桥', art: 'ev_looming_death', loc: '卡斯托纳斯 · 断桥，焦塔下面', date: '1444年奈拉月22日',
    first: ['quest q_proof stage 3'],
    text: ['（待写）'],
    choices: [
      {
        text: '不松手，抓得更紧，问他：十一日那天，是你扶住了她？', check: { skill: 'athletics', dc: 13, adv: 'flag.glove_seen' }, effects: ['flag laurens_known'],
        ok: { text: ['（待写）'], goto: 'a1_21' }, fail: { text: ['（待写）'], effects: ['damage 1d8'], goto: 'a1_21' },
      },
      { text: '松开他的手，抱住车一起往前撞', effects: ['damage 1d6', 'flag laurens_known'], result: ['（待写）'], goto: 'a1_21' },
      { text: '冲北岸喊兽人话：搭绳子，拉住你们大酋长！', tag: '承嗣派', effects: ['rep clans +1', 'flag laurens_known'], result: ['（待写）'], goto: 'a1_21' },
      {
        text: '借他的手荡过去，落在他背后，剑先出鞘', tag: '试炼派', check: { skill: 'acrobatics', dc: 13 }, effects: ['rep companies +1', 'flag laurens_known'],
        ok: { text: ['（待写）'], goto: 'a1_21' }, fail: { text: ['（待写）'], effects: ['damage 1d6'], goto: 'a1_21' },
      },
      { text: '冲着南岸的火把喊：杀科琳的人在这里！姓普拉斯，叫洛朗！', tag: '无冕派', effects: ['world word +1', 'flag laurens_known'], result: ['（待写）'], goto: 'a1_21' },
      { text: '抓住断桥的铁梁', tag: '左手', effects: [{ if: '!is.god', then: ['world white +1'] }, 'flag laurens_known'], result: ['（待写）'], goto: 'a1_21' },
    ],
  },
  a1_21: {
    id: 'a1_21', title: '我算过的', art: 'ev_looming_death', loc: '卡斯托纳斯 · 断桥', date: '1444年奈拉月22日',
    first: ['codex soul_jars', 'var a1_talk =0', 'quest q_corin done'],
    text: ['（待写）'],
    choices: [
      {
        text: '问他：她倒下的时候，喊的是谁的名字？', if: 'var.a1_talk < 2', once: true,
        effects: ['var a1_talk +1', { if: 'var.a1_talk >= 2', then: ['flag a1_x_21'] }], result: ['（待写）'], goto: 'a1_21',
      },
      {
        text: '问他：坑里那两个人是谁雇的？', if: 'var.a1_talk < 2', once: true,
        effects: ['var a1_talk +1', { if: 'var.a1_talk >= 2', then: ['flag a1_x_21'] }], result: ['（待写）'], goto: 'a1_21',
      },
      {
        text: '问他：那三百个俘虏，三千个兽人，你算过他们的命没有？', tag: '承嗣派', if: 'var.a1_talk < 2', once: true,
        effects: ['rep clans +1', 'var a1_talk +1', { if: 'var.a1_talk >= 2', then: ['flag a1_x_21'] }], result: ['（待写）'], goto: 'a1_21',
      },
      {
        text: '告诉他：梦里那个声音在骗你', tag: '无冕派', if: 'var.a1_talk < 2', once: true,
        effects: ['world word +1', 'var a1_talk +1', { if: 'var.a1_talk >= 2', then: ['flag a1_x_21'] }], result: ['（待写）'], goto: 'a1_21',
      },
      {
        text: '问他：那只罐子里，是不是大公？', tag: '达梅里亚之子', if: "origin == 'sons' && var.a1_talk < 2", once: true,
        effects: ['var a1_talk +1', { if: 'var.a1_talk >= 2', then: ['flag a1_x_21'] }], result: ['（待写）'], goto: 'a1_21',
      },
      {
        text: '拔剑：那就打', tag: '试炼派', effects: ['rep companies +1'], result: ['（待写）'],
        combat: {
          title: '我算过的', intro: '（待写）', enemies: [{ id: 'laurens_white' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_22' }, lose: { text: ['（待写）'], goto: 'a1_22' },
        },
      },
      {
        text: '扑上去夺他腰上的罐子', result: ['（待写）'],
        combat: {
          title: '我算过的', intro: '（待写）', enemies: [{ id: 'laurens_white' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_22' }, lose: { text: ['（待写）'], goto: 'a1_22' },
        },
      },
      {
        text: '抄起车上那条木腿：这条才是你的', if: 'flag.leg_found', result: ['（待写）'],
        combat: {
          title: '我算过的', intro: '（待写）', enemies: [{ id: 'laurens_white' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }, { when: 'round 4', end: 'lose', text: ['（待写）'] }], fleeable: false,
          win: { text: ['（待写）'], goto: 'a1_22' }, lose: { text: ['（待写）'], goto: 'a1_22' },
        },
      },
    ],
  },
  a1_22: {
    id: 'a1_22', title: '你站哪边', art: 'ev_wex_precipice', loc: '卡斯托纳斯 · 断桥', date: '1444年奈拉月22日',
    first: ['level 4', 'rest long', 'codex duel_of_claims'],
    text: ['（待写）'],
    choices: [
      { text: '冲北岸喊：大酋长是我杀的，二十个氏族归我！', if: "faction == 'heirs' || faction == ''", effects: ['flag rt_h'], result: ['（待写）'], goto: 'a2h_01' },
      {
        text: '拦住古尔赞，照兽人的规矩当场报名', if: "faction != 'heirs' && faction != ''", result: ['（待写）'],
        combat: {
          title: '断桥报名', intro: '古尔赞：报名可以。先接我三斧子。', enemies: [{ id: 'gurzan_young' }], fleeable: false,
          win: { effects: ['flag rt_h', 'flag rt_paid', 'rep corintar -2', 'rep temples -1'], text: ['（待写）'], goto: 'a2h_01' },
          lose: { effects: ['flag rt_h', 'flag rt_paid', 'rep corintar -2', 'rep temples -1', 'damage 2d6'], text: ['（待写）'], goto: 'a2h_01' },
        },
      },
      { text: '指着山顶喊：椅子空着，我来坐！', if: "faction == 'tried' || faction == ''", effects: ['flag rt_t'], result: ['（待写）'], goto: 'a2t_01' },
      {
        text: '砍断北岸搭过来的绳子，跟洛朗抢着上山', if: "faction != 'tried' && faction != ''",
        effects: ['flag rt_t', 'flag rt_paid', 'rep clans -2', 'approval ushka -2', 'damage 1d8'], result: ['（待写）'], goto: 'a2t_01',
      },
      { text: '冲南岸喊：天上没人！椅子拆了！', if: "faction == 'crownless' || faction == ''", effects: ['flag rt_c'], result: ['（待写）'], goto: 'a2c_01' },
      {
        text: '把身上的钱全撒进人堆，抢出一条路再喊', if: "faction != 'crownless' && faction != ''",
        effects: ['flag rt_c', 'flag rt_paid', 'gold -40', 'rep corintar -2', 'rep temples -1'], result: ['（待写）'], goto: 'a2c_01',
      },
      { text: '把车推到桥边，松手，自己走（故事到此结束）', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_cart' },
    ],
  },
  end_cart: {
    id: 'end_cart', title: '推车的人', chapter: '结局', art: 'ev_far_and_wide', loc: '城外的路', date: '1444年',
    enter: ['flag fin_cart'],
    ending: 'cart_goes_on',
    text: ['（待写）'],
  },
};
