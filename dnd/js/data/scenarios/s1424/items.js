// s1424 / items.js：本剧本专用的剧情物品（ROUTES.md 第 8.2 节）。格式见 docs/DATA_GUIDE.md。
export const ITEMS = {
  scout_badge: {
    id: 'scout_badge', name: '边区斥候腰牌', relic: true, value: 0,
    desc: '卡斯泰利尔边区发给斥候的铜腰牌，正面是白龙，背面刻着灰岩哨。国王当着满厅的人把它掰成两半，后来又还给了你。断口还割手。',
  },
  witness_seal: {
    id: 'witness_seal', name: '见证官的印', relic: true, value: 0,
    desc: '蓝宝石之眼发给见证官的印，印面是一只睁着的眼睛。盖了它的文书，东坎诺各国都认。被人逼着盖印，就把那只眼睛倒过来，这张证等于没盖。',
  },
  white_dragon_banner: {
    id: 'white_dragon_banner', name: '白龙旗', relic: true, value: 0,
    desc: '卡斯泰利尔的王旗，蓝底上一条白龙。国王死的那天倒在愚猎谷的泥里，旗角上有旗手的血。谁举着它，箭就朝谁飞。',
  },
  ruby_key: {
    id: 'ruby_key', name: '纳斯红宝石钥匙', en: 'Ruby Key of Nath', relic: true, value: 0,
    desc: '一把镶红宝石的钥匙，开得了天下所有玛瑙矮人造的锁。插进去转一下，三百把锁一起开。原来挂在科拉琳德脖子上。',
    enTerms: { '纳斯双钥': 'Keys of Nath', '卡斯托纳斯': 'Castonath' },
  },
  pattern_casket: {
    id: 'pattern_casket', name: '图样匣', relic: true, value: 0,
    desc: '一只包铁的木匣，装着龙炉的图样。有了它，换个地方也能把那座炉子原样垒起来。匣子很沉，两个人才抬得动。',
  },
  trial_rolls: {
    id: 'trial_rolls', name: '裁决录', relic: true, value: 0,
    desc: '蓝宝石之眼四百年断过的案子，抄了满满一箱。你从东墙教堂的火里抢出来，随身带着这一本，第一页烧穿了一个洞。',
  },
  royal_seal: {
    id: 'royal_seal', name: '王印', relic: true, value: 0,
    desc: '国王温斯坦四世的印，你从愚猎谷他的鞍袋里割下来的。盖上它，还有人当是国王的命令。',
  },
  hookpole: {
    id: 'hookpole', name: '长杆钩锤', en: 'Hook-hammer', value: 30,
    weapon: { dmg: '1d10', type: 'bludgeoning', props: ['two_handed'] },
    grants: ['fighter_trip_attack'],
    desc: '兽人造来对付骑兵的兵器，长杆顶上一面是弯刃，一面是锤头。弯刃把人钩下马，锤头砸开盔甲。',
  },
  // ---- 第四版新加（ROUTES.md 第 8.2 节）
  welded_bell: {
    id: 'welded_bell', name: '焊死的铃', en: 'Welded Bell', slot: 'trinket', relic: true, value: 0,
    passives: { skill: { stealth: -3, intimidation: 1 } },
    desc: '灰岩哨的警铃，拳头大，焊在一圈铁领子上，铁领子焊在你脖子上，锯都锯不下来。你走一步它响一声。隐匿检定 -3，威吓检定 +1。',
  },
  bell_fist_item: {
    id: 'bell_fist_item', name: '套在拳头上的铃', en: 'Bell on the Fist', relic: true, value: 0,
    weapon: { dmg: '1d10', type: 'bludgeoning', props: [] }, passives: { skill: { intimidation: 2 } },
    desc: '你把铃从脖子上扯下来，套在了拳头上。挨上一下，人飞出去，铃还在响。威吓检定 +2。',
  },
  flat_bell: {
    id: 'flat_bell', name: '捏扁的铃', en: 'Crushed Bell', relic: true, value: 0,
    desc: '科尔古斯用左手两根手指捏扁的。摇它，没有声音。扁下去的地方有两个指印。',
  },
  skinner_strip: {
    id: 'skinner_strip', name: '裹刀柄的蓝布', relic: true, value: 0,
    desc: '从刺客的薄刀上扯下来的一条蓝布，好料子，染得很匀。他要的不是你的命，是你背上那块皮。',
  },
  nine_receipts: {
    id: 'nine_receipts', name: '九年的收条', relic: true, value: 0,
    desc: '九张硝过的皮，一年一张，上面用账房字刻着卖了哪座城，换下了哪座城。每张末尾画着一只睁着的眼睛，是科拉琳德亲手画的。',
  },
  armos_glove: {
    id: 'armos_glove', name: '凯罗的手套', relic: true, value: 0,
    desc: '凯罗当着满桌的人砸在你脸上的那只铁手套，叫你出来跟他打。打完了，他没有要回去。',
  },
  ox_ring: {
    id: 'ox_ring', name: '三只铁环', relic: true, value: 0,
    desc: '从兽人头领脖子上赢来的铁环，三只扣在一起，挂在你的铃下面。照兽人的规矩，挂着三只环的人，大酋长不能不跟他打。',
  },
  letter_blank: {
    id: 'letter_blank', name: '一张白纸', relic: true, value: 0,
    desc: '科尔古斯的第四封信，上面一个字都没有。他说想了两天，不知道写什么，叫你想好了自己填。',
  },
  korgus_letters: {
    id: 'korgus_letters', name: '科尔古斯的信', relic: true, value: 0,
    desc: '兽人大酋长写给你的信，字很大，写错了就拿拳头抹掉。每一封的第一句都一样：手还在，多谢。',
  },
  magda_apron: {
    id: 'magda_apron', name: '玛格达的围裙', relic: true, value: 0,
    desc: '下城市长玛格达的围裙，上面有面粉、油渍和一个矛洞。挂上竹竿，两万多人就跟着它走。',
  },
  chain_forty_one: {
    id: 'chain_forty_one', name: '四十一只环的铁链', en: 'Chain of Forty-one', slot: 'trinket', relic: true, value: 0,
    passives: { dmg: 2, saveBonus: -1 },
    desc: '科尔古斯缠在拳头上的铁链，一个头领一只环，四十只，加上他自己的一只。你听见了，你当是下雨。武器伤害 +2，豁免检定 -1。',
  },
};
