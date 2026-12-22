// s1750《玫瑰航路》：物品。
export const ITEMS = {
  tide_chart: { id: 'tide_chart', name: '河口潮图', desc: '哥哥画的潮图，浅滩标得清清楚楚。角上有个油指印，是他吃花生时按的。', value: 0, quest: true },
  pilot_whistle: { id: 'pilot_whistle', name: '引水哨', desc: '铜哨子，吹三声是“有人在这里”。槃陀教你的第一件事就是吹它。', value: 0, quest: true },
  company_token: { id: 'company_token', name: '公司腰牌', desc: '洛伦特东洲公司随船人员的铜牌，背面刻着你的编号和领药的日子。', value: 0, quest: true },
  dry_powder: { id: 'dry_powder', name: '干火药', desc: '油布包了三层的火药，沾了水也能点着。只够放一次。', value: 0, quest: true },
  copper_coupler: { id: 'copper_coupler', name: '铜接环', desc: '多林打的接环，说能用一百年，他自己要活着看它用到第一百年。', value: 0, quest: true },
  salve_case: {
    id: 'salve_case', name: '船医药匣', desc: '塞莉娜的药膏，恢复 2d4+2 点生命。盖子上写着：少说话，多躺着。', value: 30,
    use: { target: 'ally', heal: '2d4+2', combat: true, outside: true },
  },
  ship_saber: {
    id: 'ship_saber', name: '船上佩刀', desc: '船上用的短刀，砍缆绳也砍人。命中和伤害 +1。', value: 90,
    weapon: { dmg: '1d8', type: 'slashing', props: ['finesse'], bonus: 1 },
  },
  reef_musket: {
    id: 'reef_musket', name: '外沙洲火枪', desc: '炮垒里的长火枪，枪托磨得发亮。命中和伤害 +1。', value: 130,
    weapon: { dmg: '1d12', type: 'piercing', props: ['ranged', 'two_handed'], bonus: 1 },
  },
  river_ward: {
    id: 'river_ward', name: '护河结', desc: '卡鲁尼亚纳庙里求来的绳结，系在手腕上。寒冷伤害减半。', value: 70,
    slot: 'trinket', passives: { resist: ['cold'] },
  },
  s1750_three_crowns: { id: 's1750_three_crowns', name: '三枚金冠', desc: '雷诺在刑场上买你的钱。刽子手不敢收，三枚金冠掉在地上，是你自己捡起来的。', value: 0, quest: true },
  s1750_last_crown: { id: 's1750_last_crown', name: '剩下的一枚金冠', desc: '三枚里剩下的那一枚。另外两枚压在雷诺的眼睛上。', value: 0, quest: true },
  s1750_crooked_nail: {
    id: 's1750_crooked_nail', name: '钉歪的钉子', desc: '雷诺钉了一辈子钉子，只有这颗是歪的。戴着它，体质豁免有优势，受到的治疗多 2 点。', value: 0,
    slot: 'trinket', passives: { saveAdv: ['con'], healBonus: 2 },
  },
  s1750_calendar_key: { id: 's1750_calendar_key', name: '风历院的钥匙', desc: '小小一把铜钥匙，开风历院的铁门。你从玛丽安腰带上偷来的，为它全场两百个人脱了鞋。', value: 0, quest: true },
  s1750_temple_spear: {
    id: 's1750_temple_spear', name: '庙卫长枪', desc: '辛陀送的，五十年前高庙卫兵用的枪，枪尖很窄。命中和伤害 +2。', value: 180,
    weapon: { dmg: '1d10', type: 'piercing', props: ['versatile'], bonus: 2 },
  },
  s1750_renaud_saber: {
    id: 's1750_renaud_saber', name: '雷诺的军刀', desc: '护手内侧刻着两个小字：小船。命中和伤害 +2。', value: 0,
    weapon: { dmg: '1d10', type: 'slashing', props: ['finesse'], bonus: 2 },
  },
  s1750_awake_tonic: {
    id: 's1750_awake_tonic', name: '醒神药', desc: '苦得让人哭。解除睡着、麻痹和眩晕。喝一瓶，身上多一片白瓷。', value: 20,
    use: { target: 'self', heal: '1d4', cleanse: ['asleep', 'paralyzed', 'dazed', 'stunned'], combat: true, outside: false, effects: ['world porcelain +1'] },
  },
  s1750_seasick_tonic: {
    id: 's1750_seasick_tonic', name: '晕船药', desc: '公司发的，不要钱，恢复 2d4 点生命。全海湾人人喝它，大人喝，小孩也喝。', value: 10,
    use: { target: 'ally', heal: '2d4', cleanse: ['poisoned'], combat: true, outside: true },
  },
  s1750_clerk_ledger: { id: 's1750_clerk_ledger', name: '1699 年的账页', desc: '公司金库里的第一页账，纸已经发黄，三个签名都还看得清。', value: 0, quest: true },
  s1750_ballot_box: { id: 's1750_ballot_box', name: '1731 年的票匣', desc: '一只木匣，封条写着“船主公投，1731”。封条没有人拆过。', value: 0, quest: true },
  s1750_bond_roll: { id: 's1750_bond_roll', name: '四千张卖身契', desc: '共和国奴兵的卖身契，用麻绳捆成一捆，扛着要两个人。', value: 0, quest: true },
  s1750_policy_bundle: { id: 's1750_policy_bundle', name: '一捆保单', desc: '遇风赔十倍的保单，每张背面都有公司的红印。', value: 0, quest: true },
  s1750_bela_token: { id: 's1750_bela_token', name: '贝拉的免风木牌', desc: '巴掌大一块木牌，正面烫着玫瑰，背面用刀刻了三十一条船名。', value: 0, quest: true },
  s1750_thimble: {
    id: 's1750_thimble', name: '姐姐的顶针', desc: '伊薇特缝帆布时戴的顶针，凹坑一圈一圈。戴着它，巧手 +1，医疗 +1。', value: 0,
    slot: 'trinket', passives: { skill: { sleight: 1, medicine: 1 } },
  },
  s1750_lamp_wick: {
    id: 's1750_lamp_wick', name: '灯芯', desc: '外沙洲灯塔的灯芯，剪得很齐，没有烧过。戴着它，察觉 +2。', value: 0,
    slot: 'trinket', passives: { skill: { perception: 2 } },
  },
  s1750_brother_lid: { id: 's1750_brother_lid', name: '刻字的棺盖', desc: '哥哥那口棺材的盖子，内侧有字，是用指甲和钉子尖刻的。', value: 0, quest: true },
};
