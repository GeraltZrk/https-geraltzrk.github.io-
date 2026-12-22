// 前情提要：守土线（第二幕、第三幕、终章、两个改写结局）。
export const RECAP = {
  // 第二幕
  a2k_01: '你带败兵回城，有个骑士捅死了扶起孩子的兽人，科尔古斯下令听见你的铃先杀，你们一路逃到城下。',
  a2k_02: [
    { text: '元帅里凯恩诬赖你害死国王，下令射你，弓手却全射在他自己脚边，城门开了，' },
    { if: 'flag.ricain_shamed', text: '他挂上耻辱牌去守西门。' },
    { if: '!flag.ricain_shamed', text: '元帅还是他当。' },
  ],
  a2k_03: '科尔古斯说谁站着接完他十拳，他就带十万人退走，你接住了三拳，全城第一次喊出你的名字。',
  a2k_04: [
    { text: '猎户盖林拿你当饵，要用石梁压死科尔古斯，坑里却锁着两百个百姓，' },
    { if: 'flag.k_rib', text: '你点了头，压死四十个，科尔古斯没死。' },
    { if: '!flag.k_rib', text: '科尔古斯替他们顶住石梁，人全活了。' },
  ],
  a2k_05: [
    { text: '兽人拿刀逼守将薇拉的女儿骗开北要塞，你救下姑娘，叫开了门，' },
    { if: 'flag.fort_yours', text: '两百守军留下，替你守着。' },
    { if: '!flag.fort_yours', text: '两百守军跟你回了城。' },
  ],
  a2k_06: '科尔古斯半夜隔着水管求你打赢他，里凯恩的副官趴在房梁上偷听，知道了他只追你的铃。',
  a2k_07: [
    { text: '兽人把下城的俘虏锁在攻城车上推进缺口，你拦下了车，矮人莫丽当众念出你背上第四行，卖狼门的价钱是科尔古斯的头，动手的是你，' },
    { if: 'flag.tried_knife', text: '你砍了他一刀，砍偏了。' },
    { if: 'flag.refused_knife && !flag.tried_knife', text: '他低下头，你没有砍。' },
    { if: '!flag.tried_knife && !flag.refused_knife', text: '你扔了刀，朝十万兽人走过去。' },
  ],
  a2k_08: [
    { text: '科拉琳德认了，她卖掉狼门，救你是为了叫你杀科尔古斯，' },
    { if: 'flag.cora_told_wall', text: '你又逼她认了，白墙也是她放兽人过的，' },
    { text: '老兵们要杀她，' },
    { if: 'flag.cora_pushed', text: '你让开了门，她挨完打还来教你接拳。' },
    { if: '!flag.cora_pushed', text: '你保下了她，她教你接第五拳。' },
  ],
  a2k_09: [
    { text: '你拿全城的粪水冲走了挖地道的兽人，' },
    { if: "origin == 'march'", text: '替你扳开闸的是哨长托马尔，从灰岩哨起他就一路跟着你。' },
    { if: "origin == 'gate'", text: '替你砸开闸的是你的爱人布兰玛，她还活着，跟你走了。' },
    { if: "origin == 'eye'", text: '又从一封信里知道，科拉琳德拿凯罗的哥哥换了你的命。' },
  ],
  a2k_10: [
    { text: '凯罗的哥哥替你跪在兽人面前，是凯罗自己误射死的，他要去找科尔古斯送死，' },
    { if: 'flag.caero_dead', text: '你让他去了，他死了。' },
    { if: '!flag.caero_dead', text: '你把他拦了下来。' },
  ],
  a2k_11: [
    { text: '里凯恩骗你摇铃引开兽人，自己带五千兵逃了，你接住科尔古斯五拳，' },
    { if: 'flag.stake_people', text: '赢回三百个俘虏，' },
    { if: 'flag.stake_days', text: '换来三天停战，' },
    { if: 'flag.stake_ask', text: '叫他当众审了古鲁克，' },
    { text: '他捏扁了你的铃。' },
  ],
  a2k_12: [
    { text: '四千百姓把你那四行字刻在背上挡兽人，古鲁克捅死了市长玛格达，' },
    { if: 'flag.iron_early', text: '你倒下铁水，三百人没跑开，' },
    { if: '!flag.iron_early', text: '你让开百姓倒下铁水，' },
    { text: '龙炉塌了，城丢了。' },
  ],
  a2k_13: [
    { text: '你带三百人躲在首座夫人的粮仓里，她替你骗走了来搜的兽人，' },
    { if: '!visited.a3l_01 && !visited.a3m_01 && !flag.walked_away', text: '你们逃去北要塞。' },
    { if: 'visited.a3l_01', text: '你去偷龙炉的铁龙头。' },
    { if: 'visited.a3m_01', text: '你去河边带两万七千俘虏逃走。' },
    { if: 'flag.walked_away', text: '你却塞住铃一个人走了。' },
  ],

  // 第三幕
  a3k_01: [
    { if: 'flag.crossed', text: '你接了科尔古斯五拳，铃扁了，' },
    { text: '里凯恩的副官要把北要塞和九百个败兵卖给兽人，你抢下钥匙，带败兵进了要塞，铃也敲圆了。' },
  ],
  a3k_02: '三千多百姓逃进北要塞，追来的四百个兽人死了头领，全疯了，只有铃和那扇大铁门的响声叫得醒他们。',
  a3k_03: [
    { text: '老兵要砍一个守门小兵，科拉琳德站出来认了，白墙门楼上的岗是她叫撤的，兽人才关得了门，' },
    { if: 'flag.cora_dead', text: '你亲手砍了她。' },
    { if: 'flag.cora_exiled && !flag.cora_dead', text: '你把她赶走了。' },
    { if: '!flag.cora_exiled && !flag.cora_dead', text: '往后罚她守门。' },
  ],
  a3k_04: [
    { text: '你去愚猎谷背回了国王的尸首，科尔古斯在那里替他赶乌鸦，' },
    { if: 'flag.stabbed_sleeping', text: '你趁他睡着捅了他一刀，' },
    { if: '!flag.stabbed_sleeping', text: '你敲铃让他睡了一觉，' },
    { text: '丢光了兵的里凯恩跟你回来站岗。' },
  ],
  a3k_05: [
    { if: "origin == 'march'", text: '托马尔拿全哨四十三条命换了你一条，他挖好坟等你埋他，' },
    { if: "origin == 'march' && flag.debt_paid", text: '你埋了一半又刨出来，说这个人死了。' },
    { if: "origin == 'march' && flag.debt_forgiven", text: '你跟他说算了。' },
    { if: "origin == 'march' && flag.debt_work", text: '你叫他满月去点灰岩哨的烽火。' },
    { if: "origin == 'gate'", text: '义兄哈尔伦为救九百个矮人，划掉了布兰玛的名字，古鲁克的亲卫拿六个矮人来换他，你们把人抢了回来，' },
    { if: "origin == 'gate' && flag.debt_paid", text: '布兰玛也划了他的名字。' },
    { if: "origin == 'gate' && flag.debt_forgiven", text: '你撕了名单。' },
    { if: "origin == 'gate' && flag.debt_work", text: '你叫他满月去挖空兽人脚下。' },
    { if: "origin == 'eye'", text: '你念了科拉琳德的草稿，她本来想自己替你死，又划掉，换成了凯罗的哥哥，' },
    { if: "origin == 'eye' && flag.debt_paid && !flag.cora_dead", text: '你废了她写信的手。' },
    { if: "origin == 'eye' && flag.debt_paid && flag.cora_dead", text: '你烧了她的信。' },
    { if: "origin == 'eye' && flag.debt_forgiven && !flag.cora_dead", text: '你把草稿还给了她。' },
    { if: "origin == 'eye' && flag.debt_forgiven && flag.cora_dead", text: '你把信跟她埋在一起。' },
    { if: "origin == 'eye' && flag.debt_work", text: '满月要念给十万人听。' },
  ],
  a3k_06: [
    { text: '古鲁克来找你，说满月那夜会扔一根矛到你脚边，叫你捅死科尔古斯，' },
    { if: 'flag.guru_exposed', text: '你转头全告诉了科尔古斯，他早就知道。' },
    { if: 'flag.guru_deal && !flag.guru_exposed', text: '你答应了。' },
    { if: 'flag.dagor_kept', text: '你没答应，只留下了他发疯的小儿子。' },
  ],
  a3k_07: [
    { text: '你凑齐了叫阵要的三只铁环，布罗格手下的兽人和被他们杀了男人的寡妇当面对上了，科尔古斯约你满月在要塞门口单打，' },
    { if: 'flag.k_bells', text: '大铁门已经化成了四千只铃。' },
    { if: '!flag.k_bells', text: '大铁门留着没有化。' },
  ],
  a3k_08: '兽人先知格拉玛告诉你，科尔古斯耳朵里是死人下的命令，他一死，十万兽人全疯，你只能打赢他，不能打死他。',
  a3k_09: [
    { text: '决斗前一夜，伯爵卡莱昂带四十个骑士来杀科尔古斯，你护住了他，' },
    { if: 'flag.gd_from_a3', text: '然后朝十万兽人走了过去。' },
    { if: '!flag.gd_from_a3 && visited.rw_k_01', text: '把决斗搬到了都城门口。' },
    { if: '!flag.gd_from_a3 && !visited.rw_k_01', text: '叫伯爵连夜去炸龙炉的炉心。' },
  ],
  f_k_01: [
    { text: '满月，科尔古斯答应你接满他十拳就绕开北要塞，你发现他的小儿子也听得见那道命令，' },
    { if: 'flag.gd_from_f', text: '你没打，朝十万兽人走了过去。' },
    { if: '!flag.gd_from_f', text: '你们开打了。' },
  ],
  f_k_02: '第六拳你拿铃打碎了科尔古斯的右拳，第七拳他耳朵里的命令逼得他不认得你，你把他叫醒了。',
  f_k_03: [
    { text: '古鲁克扔来长矛叫你捅死科尔古斯，' },
    { if: 'flag.f_stabbed', text: '你捅了，当场疯死两百多个兽人，你又喊他站起来，' },
    { if: '!flag.f_stabbed', text: '你没有捅，' },
    { text: '第十拳你们打成平手，北要塞归你。' },
  ],
  f_k_04: [
    { text: '兽人又要疯了，你叫伯爵炸掉龙炉的炉心，那道命令从此哑了，' },
    { if: '!flag.x_fk04_run', text: '伯爵没能出来，' },
    { if: 'flag.guru_dead', text: '你杀了古鲁克，' },
    { if: '!flag.guru_dead', text: '你放走了古鲁克，' },
    { text: '十万兽人绕开了北要塞。' },
  ],
  end_k: '北要塞守了二十年，科尔古斯在都城死在一个红头发姑娘手里，兽人没有再发疯，他小儿子来投奔，你们开了门。',

  // 凡人改写
  rw_k_01: '古鲁克编了一道假令，谁弄响铃就杀谁，你叫他自己把铃弄响，他当众认了，你带四千只铃到了都城下。',
  rw_k_02: '地精乌霍作证，你背上的字是古鲁克刻的，他拿矛捅科尔古斯，被折断了胳膊，你跟科尔古斯赌都城归谁。',
  rw_k_03: '你打碎了科尔古斯的右拳，打到第九拳，他耳朵里的声音叫他红了眼，老鲱鱼喊全城一起摇铃。',
  rw_k_04: '四千只铃叫醒了科尔古斯，他跟你打完第十拳，你当着全城赢了他，可他趴在地上快断气了。',
  rw_k_05: '你赶在古鲁克前面接过科尔古斯的铁链，喊主帅还在，关门，一个都不许少，十万兽人全醒了，答应回山里。',
  rw_k_06: [
    { text: '你领十万兽人回山里，' },
    { if: 'flag.guru_dead', text: '叫古鲁克给市长玛格达偿了命，' },
    { if: '!flag.guru_dead', text: '也放古鲁克回了家，' },
    { text: '数齐了人，亲手关上了狼门。' },
  ],
  rw_k_end: '都城回来了，十万兽人回了山里，那道命令留在你耳朵里，全城替你摇铃盖住它，科尔古斯年年来找你打架。',

  // 成神
  gd_k_01: [
    { if: 'is.god', text: '你成了神，朝十万兽人走过去，古鲁克拿俘虏铺在路上拦你，你一个不少地救下来，科尔古斯要跟你打。' },
    { if: '!is.god', text: '你朝十万兽人走过去，叫他们停下，可你的神力没有了，斧子砍伤了你，你退了回来。' },
  ],
  gd_k_02: '科尔古斯打到天黑也打不倒你，你听见他耳朵里有个声音叫他杀人，他打裂的那座山塌了下来。',
  gd_k_03: '你憋住一口气，托住塌下来的山，叫人打开白墙的门，十万兽人全逃了进来，一个都没有死。',
  gd_k_04: [
    { text: '你把整道白墙端起来转了个身，叫没有台阶的那一面堵住兽人下山的口子，' },
    { if: 'flag.orcs_out', text: '他们都回了山里。' },
    { if: 'flag.orcs_in', text: '又在墙里分给他们一块地。' },
    { if: 'flag.orcs_asked', text: '走还是留，由他们自己挑。' },
  ],
  gd_k_05: '你从科尔古斯耳朵里拽出那道杀人的命令，他亲手掐死了它，你又把这一仗死了的人全喊活了，当众定了科拉琳德卖门的账。',
  gd_k_end: '死了的人都活着回了家，东坎诺没有亡，国王当着全城听你把话说完，科尔古斯睡醒了，又来找你打架。',
};
