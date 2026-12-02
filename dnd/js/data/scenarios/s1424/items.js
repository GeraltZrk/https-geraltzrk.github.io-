// s1424 / items.js：本剧本专用的剧情物品（圣经第 14.2 节）。格式见 docs/DATA_GUIDE.md。
export const ITEMS = {
  scout_badge: {
    id: 'scout_badge', name: '边区斥候腰牌', relic: true, value: 0,
    desc: '卡斯泰利尔蛇脊边区发给斥候的铜腰牌，正面是白龙，背面刻着灰岩哨的编号。凭它可以过王国的关卡，也能证明你是从哪条路上下来的。',
  },
  witness_seal: {
    id: 'witness_seal', name: '见证官的印', relic: true, value: 0,
    desc: '蓝宝石之眼骑士团发给见证官的印，印面是一只睁着的眼睛。盖了它的文书，东坎诺各国都承认。',
  },
  cart_plank: {
    id: 'cart_plank', name: '刻字的车帮木板', relic: true, value: 0,
    desc: '从运尸车上拆下来的一块车帮。兽人让俘虏在上面刻了一句话：这只是序曲。接下来轮到你们，你们的国，你们的神。',
  },
  hold_ledger: {
    id: 'hold_ledger', name: '山堡总账', relic: true, value: 0,
    desc: '玛瑙之门的总账，记着围城九年里山堡的收支、人口和每一次进攻的人数。总账官莫丽把它从起火的账房里推了出来。',
  },
  forge_key: {
    id: 'forge_key', name: '主锻炉的钥匙', relic: true, value: 0,
    desc: '玛瑙之门主锻炉的钥匙，炉头基尔达交出来的。建造者巴尔加尔是玛瑙之门的人，所以这把钥匙也能开卡斯托纳斯龙炉最老的那道符文锁。',
  },
  gate_horn: {
    id: 'gate_horn', name: '守门长的号角', slot: 'trinket', relic: true, value: 0,
    passives: { saveBonus: 1 },
    desc: '玛瑙之门守门长哈尔伦的号角，一任传一任。弃守那天，他在侧井的井底把它摘下来交给了你。佩戴时豁免检定 +1。',
  },
  witness_writ: {
    id: 'witness_writ', name: '骑士团的见证书', relic: true, value: 0,
    desc: '你替蓝宝石之眼骑士团写的见证书，记着界桥比武场上发生的事：运尸车，那句话，还有一封没人应的战书。',
  },
  royal_warrant: {
    id: 'royal_warrant', name: '王命手令', relic: true, value: 0,
    desc: '国王温斯坦四世给你的手令，准你在王军出征前以他的名义办事。王军败了以后，它只是一张盖过印的纸。',
  },
  white_dragon_banner: {
    id: 'white_dragon_banner', name: '白龙旗', relic: true, value: 0,
    desc: '卡斯泰利尔的王旗，蓝底上一条白龙。你从愚猎谷的泥里把它抢了回来，旗角上还有旗手的血。',
  },
  ruby_key: {
    id: 'ruby_key', name: '纳斯红宝石钥匙', en: 'Ruby Key of Nath', relic: true, value: 0,
    desc: '纳斯双钥之一，原先供在万神道神王大殿的高坛上。古卡斯塔诺的规矩是，没有钥匙的军队不得进入卡斯托纳斯。',
    enTerms: { '纳斯双钥': 'Keys of Nath', '卡斯托纳斯': 'Castonath' },
  },
  pattern_casket: {
    id: 'pattern_casket', name: '图样匣', relic: true, value: 0,
    desc: '一只包铁的木匣，装着龙炉的图样和炉铭拓本。巴尔加匠团靠它才能在别处重新起炉。匣子很重，要两个人抬。',
  },
  trial_rolls: {
    id: 'trial_rolls', name: '裁决录', relic: true, value: 0,
    desc: '蓝宝石之眼骑士团四百年骑士裁决的记录，这是存在王都的副本。哪块地判给了谁家，上面都有，可以当地契用。',
  },
  royal_seal: {
    id: 'royal_seal', name: '国王的小印', relic: true, value: 0,
    desc: '卡斯泰利尔国王随身用的小印。王国没有了，可帝国的书记官还认这枚印，拿它可以替人作担保。',
  },
  hookpole: {
    id: 'hookpole', name: '长杆钩锤', en: 'Hook-hammer', value: 30,
    weapon: { dmg: '1d10', type: 'bludgeoning', props: ['two_handed'] },
    grants: ['fighter_trip_attack'],
    desc: '兽人造来对付骑兵的兵器，长杆顶上一面是弯刃，一面是锤头。数值同长戟。会用的人能拿弯刃把对手钩倒。',
  },
  orcrend_snare: {
    id: 'orcrend_snare', name: '盖林的绳套', slot: 'trinket', relic: true, value: 0,
    passives: { skill: { survival: 2, stealth: 2 } },
    desc: '盖林·裂兽者用了十四年的绳套，他回山之前留给了你。佩戴时生存和隐匿检定各 +2。',
  },
  // ---- 改写线（docs/design/s1424/rewrite.md 第 6 节）
  forge_buckler: {
    id: 'forge_buckler', name: '炉钢盾', en: 'Forge-steel Buckler', relic: true, value: 0,
    shield: 2, passives: { resist: ['bludgeoning'] },
    desc: '布罗妮丝一夜打出来的圆盾，用的是巴尔加尔当年留给龙炉的炉钢，盾心錾着匠团的炉铭。持盾时护甲 +2，钝击伤害减半。她说杜坎森的拳头砸得断石像，砸不穿这个。',
  },
  dookanson_chain: {
    id: 'dookanson_chain', name: '杜坎森的铁链', en: "Dookanson's Chain", slot: 'trinket', relic: true, value: 0,
    passives: { dmg: 1, skill: { intimidation: 2 } },
    desc: '科尔古斯·杜坎森缠在拳头上的铁链，在北墙下的夺斗里归了你。照兽人的规矩，抢来的算数。佩戴时武器伤害 +1，威吓检定 +2。',
  },
  north_wall_writ: {
    id: 'north_wall_writ', name: '北墙见证书', relic: true, value: 0,
    desc: '蓝宝石之眼骑士团为北墙下那场夺斗写的见证书：谁点了谁的名，押的是什么，谁赢了。末尾有两种手印，一种是人的，一种是兽人的。',
  },
};
