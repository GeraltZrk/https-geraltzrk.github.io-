// s1444《送神》敌人和能叫来帮忙的人。
export const ENEMIES = {
  gurzan_young: {
    id: 'gurzan_young', name: '古尔赞，二十岁', type: 'humanoid', level: 4, desc: '大酋长的小儿子，个子像一扇门。他说话很慢，斧子很快，是来要回父亲的尸首的。', hp: 120, ac: 14,
    init: 1, saves: { str: 5, dex: 1, con: 4, int: 0, wis: 1, cha: 1 }, xp: 500, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened'],
    attacks: [
      { name: '双手大斧', hit: 6, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '把你按在地上', hit: 6, dmg: '2d6+4', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 13 } }, text: '{name}扔开斧子，一只手抓住对方的胸甲，把人按进泥里。',
      },
      {
        name: '抡开一圈', dmg: '3d6', type: 'slashing', aoe: { save: { abil: 'dex', dc: 13, half: true } }, recharge: 5, minRound: 2, weight: 6,
        text: '{name}双手抡斧转了一整圈，身边两步之内没有人站得住。',
      },
    ],
  },
  gurzan: {
    id: 'gurzan', name: '古尔赞', type: 'humanoid', level: 8, desc: '二十岁，杜坎森的小儿子。你杀了他父亲，他现在跟你站在一边。他专挡朝你来的那一刀。', hp: 120, ac: 16, init: 1,
    saves: { str: 6, dex: 1, con: 5, int: 0, wis: 2, cha: 2 }, xp: 700, ai: 'brute', condImmune: ['frightened'],
    attacks: [
      { name: '双手大斧', hit: 9, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '连人带盾撞开', hit: 9, dmg: '3d8+5', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 15 } }, text: '{name}低下头，一肩膀把人撞出去三步远。',
      },
    ],
  },
  gurzan_white: {
    id: 'gurzan_white', name: '古尔赞，白左臂', type: 'humanoid', level: 9, desc: '他把你的左手缝在自己肩上。右边是他自己在打，左边那只白手自己会动，两边常常不往一处使劲。', hp: 360,
    ac: 17, init: 1, saves: { str: 7, dex: 1, con: 6, int: 0, wis: 2, cha: 2 }, xp: 3000, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '一拳', hit: 9, dmg: '1d10+5', type: 'bludgeoning', multi: 2, weight: 3 },
      {
        name: '白手自己伸出来', hit: 9, dmg: '2d8+5', type: 'force', recharge: 4, weight: 5,
        apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 16 } }, text: '{name}还没抬胳膊，左肩上那只白手先掐住了对方的脖子。',
      },
      {
        name: '两只拳头砸地', dmg: '3d8', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 16, half: true } },
        apply: { cond: 'prone', turns: 1 }, recharge: 5, minRound: 2, weight: 6, text: '{name}举起两只拳头一起砸下来，圈里的地裂开了。',
      },
      { name: '咬牙站直', heal: '2d8+6', uses: 1, text: '{name}按住缝手的那道口子，咬着牙又站直了。', minRound: 3 },
    ],
  },
  laurens_white: {
    id: 'laurens_white', name: '洛朗，白左腿', type: 'humanoid', level: 5, desc: '他的左腿是从科琳身上取下来的，膝盖上还有她的雀斑。把他打倒，那条腿自己会站起来。', hp: 180, ac: 15,
    init: 2, saves: { str: 3, dex: 3, con: 3, int: 4, wis: 3, cha: 2 }, xp: 750, ai: 'cunning', traits: { boss: true },
    condImmune: ['frightened'],
    attacks: [
      { name: '长剑', hit: 8, dmg: '2d8+4', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '往前那半步', hit: 8, dmg: '3d8+4', type: 'piercing', recharge: 4, weight: 5, apply: { cond: 'bleeding', turns: 2 },
        text: '{name}往前踏了半步，剑尖从盾牌旁边钻了进来。',
      },
      {
        name: '白腿一跺', dmg: '3d8', type: 'force', aoe: { save: { abil: 'str', dc: 14, half: true } }, apply: { cond: 'prone', turns: 1 },
        recharge: 5, minRound: 2, weight: 6, text: '{name}那条白左腿自己抬起来，往地上一跺，周围的人都站不稳了。',
      },
    ],
  },
  laurens_duel: {
    id: 'laurens_duel', name: '洛朗，捆住一条腿', type: 'humanoid', level: 7, desc: '他拿皮带把左腿捆在腰上，只用右腿站着跟你打。他说不想靠科琳的腿赢你。', hp: 300, ac: 16,
    init: 1, saves: { str: 3, dex: 3, con: 4, int: 5, wis: 3, cha: 3 }, xp: 1650, ai: 'cunning', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '单腿出剑', hit: 8, dmg: '1d8+4', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '挑你的剑', hit: 9, dmg: '2d8+5', type: 'slashing', recharge: 4, weight: 5,
        apply: { cond: 'weakened', turns: 1, save: { abil: 'dex', dc: 15 } }, text: '{name}单腿往前一跳，剑尖绕过来，挑在握剑的手上。',
      },
      { name: '站稳', buff: { cond: 'shielded', turns: 2 }, uses: 2, text: '{name}把剑竖在身前，单腿站着，一点也不晃。' },
    ],
  },
  laurens: {
    id: 'laurens', name: '洛朗·西尔·普拉斯', type: 'humanoid', level: 11, desc: '他捅死了科琳，拿走了她的左腿，要带着四千死人去坐皇帝的椅子。他腰上挂着十二只罐子，装着他淹死的十二个弟兄。',
    hp: 480, ac: 18, init: 2, saves: { str: 3, dex: 3, con: 5, int: 6, wis: 4, cha: 3 }, xp: 4500, ai: 'caster', traits: { boss: true },
    resist: ['necrotic', 'psychic'], condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '长剑', hit: 12, dmg: '2d10+6', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '按住额头', hit: 12, dmg: '4d10', type: 'psychic', recharge: 4, weight: 5,
        apply: { cond: 'dazed', turns: 1, save: { abil: 'int', dc: 18 } }, text: '{name}伸手按住对方的额头，嘴里数着数，那个人的手脚一下子不听使唤了。',
      },
      {
        name: '开罐', dmg: '6d8', type: 'necrotic', aoe: { save: { abil: 'con', dc: 18, half: true } }, minRound: 2, weight: 6,
        text: '{name}拍开一只罐子，里面的死人骑着马冲了出来。', uses: 2,
      },
      { name: '那条腿先站起来', heal: '4d10+10', uses: 1, text: '{name}还没睁眼，左腿先站直了，把他整个人拽了起来。', minRound: 3 },
    ],
  },
  laurens_guard: {
    id: 'laurens_guard', name: '守罐子的死骑士', type: 'undead', level: 6, desc: '一身空盔甲，披着洛朗亲手缝的蓝披风。它守着放罐子的帐篷，头盔里面什么也没有。', hp: 90, ac: 16,
    init: 1, saves: { str: 4, dex: 1, con: 4, int: 0, wis: 2, cha: 0 }, xp: 350, ai: 'brute', immune: ['poison'],
    condImmune: ['poisoned', 'frightened', 'charmed', 'asleep'],
    attacks: [
      { name: '旧军刀', hit: 8, dmg: '2d6+5', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '盾牌砸人', hit: 8, dmg: '2d8+5', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, text: '{name}抡起空荡荡的胳膊，拿盾边砸了过来。',
      },
    ],
  },
  jar_dead: {
    id: 'jar_dead', name: '罐子里叫起来的死人', type: 'undead', level: 4, desc: '城南坑里埋的兵，被洛朗的罐子叫了起来。你认得他们的脸。叫对名字，他就躺回去。', hp: 42, ac: 13, init: 0,
    saves: { str: 3, dex: 0, con: 3, int: -2, wis: 0, cha: -2 }, xp: 150, ai: 'brute', immune: ['poison'],
    condImmune: ['poisoned', 'frightened', 'charmed', 'asleep'],
    attacks: [
      { name: '生锈的刀', hit: 6, dmg: '1d8+4', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '抱住不放', hit: 6, dmg: '1d8+4', type: 'necrotic', recharge: 5, weight: 5,
        apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 12 } }, text: '{name}张开胳膊抱住了眼前的人，身上冰凉。',
      },
    ],
  },
  morningstar_young: {
    id: 'morningstar_young', name: '晨星会的刀手', type: 'humanoid', level: 3, desc: '世家子弟，脸上抹着灰，手里的刀比他们的命还贵。他们是奥特拉克元老派来的。', hp: 30, ac: 13,
    init: 2, saves: { str: 1, dex: 3, con: 1, int: 1, wis: 0, cha: 1 }, xp: 100, ai: 'cunning',
    attacks: [
      { name: '细剑', hit: 5, dmg: '1d8+3', type: 'piercing', weight: 3 },
      {
        name: '背后来一刀', hit: 5, dmg: '2d6+3', type: 'piercing', recharge: 5, weight: 5, apply: { cond: 'bleeding', turns: 2 },
        text: '{name}绕到背后，一刀往腰眼上捅。',
      },
    ],
  },
  griffon_starved: {
    id: 'griffon_starved', name: '饿瘦的狮鹫', type: 'monstrosity', level: 3, desc: '骑它的骑士死了，它还戴着缰绳，在下城饿了好几天。它把你车上的死人当成了吃的。', hp: 38, ac: 13,
    init: 3, saves: { str: 4, dex: 3, con: 2, int: -4, wis: 1, cha: -2 }, xp: 100, ai: 'brute',
    attacks: [
      { name: '爪子', hit: 5, dmg: '1d8+3', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '叼起来扔', hit: 5, dmg: '2d6+3', type: 'piercing', recharge: 5, weight: 5, apply: { cond: 'prone', turns: 1 },
        text: '{name}叼住对方的肩膀往上飞，飞到屋顶那么高才松口。',
      },
    ],
  },
  black_feather: {
    id: 'black_feather', name: '黑羽刺客', type: 'humanoid', level: 5, desc: '奥特拉克养的杀手，从头到尾不说一句话。他们杀完人，往死人手里塞一根黑羽毛。', hp: 56, ac: 15,
    init: 4, saves: { str: 1, dex: 4, con: 2, int: 1, wis: 2, cha: -1 }, xp: 250, ai: 'cunning', condImmune: ['frightened'],
    attacks: [
      { name: '两把短刀', hit: 7, dmg: '1d8+4', type: 'piercing', multi: 2, weight: 3 },
      {
        name: '割喉', hit: 7, dmg: '3d6+4', type: 'slashing', recharge: 5, weight: 5, apply: { cond: 'bleeding', turns: 2 },
        text: '{name}从柱子后面伸出手来，刀贴着脖子一抹。',
      },
    ],
  },
  maugunia: {
    id: 'maugunia', name: '奥尔丁的莫古妮娅', type: 'humanoid', level: 6, desc: '她带着奥尔丁的重骑兵来抢你过冬的城，骑一匹披甲的大马，管所有人都叫“仆役”。', hp: 250, ac: 16,
    init: 2, saves: { str: 5, dex: 2, con: 4, int: 1, wis: 2, cha: 3 }, xp: 1200, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened'],
    attacks: [
      { name: '骑枪', hit: 8, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      {
        name: '重马冲过来', dmg: '4d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 14, half: true } },
        apply: { cond: 'prone', turns: 1 }, recharge: 5, minRound: 2, weight: 6, text: '{name}放下面甲，催马直冲，把人连盾带人撞翻。',
      },
      { name: '喊仆役上', buff: { cond: 'emboldened', turns: 2, all: true }, uses: 1, text: '{name}拿枪柄敲着马鞍喊：“仆役们，往前站！”' },
    ],
  },
  maugunia_wounded: {
    id: 'maugunia_wounded', name: '莫古妮娅，下了马', type: 'humanoid', level: 6, desc: '她的马死在冰河里了，肋骨断了两根，盔甲里还在往外流水。没了马，她更难对付。', hp: 260, ac: 17,
    init: 1, saves: { str: 5, dex: 2, con: 5, int: 1, wis: 2, cha: 3 }, xp: 1200, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened'],
    attacks: [
      { name: '双手剑', hit: 8, dmg: '2d8+5', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '拿头盔撞脸', hit: 8, dmg: '2d8+4', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 14 } }, text: '{name}抓住对方的领子，拿头盔照脸撞了上去。',
      },
      { name: '把箭折断', heal: '3d8+6', uses: 1, text: '{name}把肩上的箭杆折断，扔到地上，接着往前走。', minRound: 2 },
    ],
  },
  bladebreaker_chief: {
    id: 'bladebreaker_chief', name: '碎剑者的酋长', type: 'humanoid', level: 7, desc: '碎剑者氏族的酋长，辫子垂到腰，专折别人的刀。他要亲眼看看，只剩一只手的人配不配叫她出兵。', hp: 290,
    ac: 16, init: 2, saves: { str: 6, dex: 2, con: 5, int: 0, wis: 2, cha: 3 }, xp: 1650, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened'],
    attacks: [
      { name: '包铁的拳头', hit: 9, dmg: '2d8+5', type: 'bludgeoning', multi: 2, weight: 3 },
      {
        name: '折你的刀', hit: 9, dmg: '2d8+5', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'sundered', turns: 2, save: { abil: 'str', dc: 15 } }, text: '{name}空手夹住刀身，手腕一拧。',
      },
      {
        name: '甩辫子', dmg: '3d8', type: 'slashing', aoe: { save: { abil: 'dex', dc: 15, half: true } }, recharge: 5, minRound: 2, weight: 6,
        text: '{name}一转身，辫梢上的铁片跟着扫了一圈。',
      },
    ],
  },
  slaugh: {
    id: 'slaugh', name: '缝尸者斯劳', type: 'humanoid', level: 7, desc: '笑眯眯的兽人，有六只手，四只是他自己缝上去的。你的左臂就是他砍下来，缝到古尔赞肩上的。', hp: 280, ac: 15,
    init: 3, saves: { str: 3, dex: 4, con: 4, int: 3, wis: 2, cha: 1 }, xp: 1650, ai: 'cunning', traits: { boss: true },
    attacks: [
      { name: '四把剪子', hit: 9, dmg: '2d6+5', type: 'slashing', multi: 3, weight: 3 },
      {
        name: '缝住你', hit: 9, dmg: '2d8+5', type: 'piercing', recharge: 4, weight: 5,
        apply: { cond: 'restrained', turns: 2, save: { abil: 'str', dc: 15 } }, text: '{name}穿好针，几针就把对方的袖子缝在了墙上的皮子里。',
      },
      { name: '再缝一针', heal: '3d8+10', uses: 1, text: '{name}腾出两只手来，一边打一边给自己缝伤口。' },
    ],
  },
  stitched_guard: {
    id: 'stitched_guard', name: '缝起来的卫兵', type: 'undead', level: 6, desc: '上半身是兽人，下半身是马，接缝的线还是新的。斯劳叫它站着，它就站着。', hp: 84, ac: 15, init: 1,
    saves: { str: 5, dex: 1, con: 4, int: -3, wis: 0, cha: -3 }, xp: 350, ai: 'brute', immune: ['poison'],
    condImmune: ['poisoned', 'frightened', 'charmed', 'asleep'],
    attacks: [
      { name: '长柄刀', hit: 7, dmg: '2d6+4', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '马蹄踢人', hit: 7, dmg: '2d8+4', type: 'bludgeoning', recharge: 5, weight: 5,
        apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, text: '{name}抬起前蹄，照着胸口踢了过去。',
      },
    ],
  },
  golem_ninth: {
    id: 'golem_ninth', name: '第九道试炼的石像', type: 'construct', level: 6, desc: '它跟你一般高，自己的石头脑袋夹在胳膊底下，手里拿着石矛。缴下它的矛，它就认输，给赢了它的人跪着。', hp: 240,
    ac: 16, init: -1, saves: { str: 6, dex: -1, con: 6, int: 0, wis: 2, cha: 0 }, xp: 1200, ai: 'brute', traits: { boss: true },
    immune: ['poison', 'psychic'], condImmune: ['poisoned', 'frightened', 'charmed', 'asleep', 'paralyzed'],
    attacks: [
      { name: '石矛', hit: 8, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      {
        name: '拿脑袋砸人', hit: 8, dmg: '3d8+4', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 14 } }, text: '{name}抡起自己的脑袋砸过来，砸完又弯腰捡了回去。',
      },
      {
        name: '平台一震', dmg: '4d6', type: 'bludgeoning', aoe: { save: { abil: 'dex', dc: 14, half: true } },
        apply: { cond: 'prone', turns: 1 }, recharge: 5, minRound: 2, weight: 6, text: '{name}把石矛往地上一顿，整个平台跟着一震，边上的雪全滑了下去。',
      },
    ],
  },
  corin_shade: {
    id: 'corin_shade', name: '科琳，在冥路上', type: 'undead', level: 6, desc: '她死了四十来天，还是那身裂了的盔甲。她跟你打只是为了松松筋骨，每次出手以前都先喊一声“小心”。', hp: 230,
    ac: 16, init: 3, saves: { str: 5, dex: 3, con: 4, int: 0, wis: 2, cha: 3 }, xp: 1200, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '拳头', hit: 7, dmg: '1d6+4', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}先喊了一声“小心”，拳头才到。' },
      {
        name: '过肩摔', hit: 8, dmg: '2d6+4', type: 'bludgeoning', recharge: 4, weight: 5, apply: { cond: 'prone', turns: 1 },
        text: '{name}抓住对方的胳膊一转身，把人摔在路中间，又伸手把人拉了起来。',
      },
    ],
  },
  mural_warden_c: {
    id: 'mural_warden_c', name: '画里的双头龙', type: 'dragon', level: 6, desc: '一千四百多年前，就是它咬掉了神王的左臂和左腿。它活在画里，颜料还没有干。', hp: 250, ac: 15,
    init: 1, saves: { str: 6, dex: 1, con: 5, int: -1, wis: 2, cha: 0 }, xp: 1200, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '两个头一起咬', hit: 8, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      {
        name: '喷颜料', dmg: '4d6', type: 'acid', aoe: { save: { abil: 'dex', dc: 14, half: true } }, recharge: 5, minRound: 2, weight: 6,
        text: '{name}一个头喷红的，一个头喷黑的，沾上的地方开始冒烟。',
      },
      {
        name: '叼住左臂', hit: 8, dmg: '3d8+4', type: 'piercing', recharge: 4, weight: 5,
        apply: { cond: 'restrained', turns: 1, save: { abil: 'str', dc: 14 } }, text: '{name}看见那只白手，两个头一起扑过来抢。',
      },
    ],
  },
  korgus_dead: {
    id: 'korgus_dead', name: '科尔古斯·杜坎森，只用一只手', type: 'undead', level: 9, desc: '天下最能打的兽人。左臂干得像柴火，胸口还插着科琳的剑，他只用右手跟你打，一边打一边骂。', hp: 360,
    ac: 16, init: 2, saves: { str: 8, dex: 2, con: 7, int: 0, wis: 2, cha: 4 }, xp: 3000, ai: 'brute', traits: { boss: true },
    condImmune: ['poisoned', 'frightened', 'charmed', 'asleep'],
    attacks: [
      { name: '右拳', hit: 9, dmg: '1d10+5', type: 'bludgeoning', multi: 2, weight: 3, text: '{name}骂了一句脏话，拳头已经到了脸上。' },
      {
        name: '拎起来摔', hit: 9, dmg: '2d10+5', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, text: '{name}单手把人拎过头顶，摔在地上，低头看看摔死了没有。',
      },
      { name: '骂出来的劲', heal: '2d8+6', uses: 1, text: '{name}吐了一口黑血：“我那天没吃早饭！”他又站直了。', minRound: 2 },
    ],
  },
  korgus_ally: {
    id: 'korgus_ally', name: '大酋长，从车上下来了', type: 'undead', level: 9, desc: '他说过要跟你打一场，今天先替你打别人。他只有一只右手能用，够了。', hp: 150, ac: 16, init: 2,
    saves: { str: 8, dex: 2, con: 7, int: 0, wis: 2, cha: 4 }, xp: 900, ai: 'brute',
    condImmune: ['poisoned', 'frightened', 'charmed', 'asleep'],
    attacks: [
      { name: '右拳', hit: 10, dmg: '2d8+5', type: 'bludgeoning', multi: 2, weight: 3 },
      {
        name: '拎起来摔', hit: 10, dmg: '3d8+5', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 16 } }, text: '{name}单手把人拎过头顶，摔在地上。',
      },
    ],
  },
  crow_mouth: {
    id: 'crow_mouth', name: '古尔赞嘴里的声音', type: 'humanoid', level: 9, desc: '鸦王占了古尔赞的身子，借他的嘴说话，口气很和气。古尔赞少了一条胳膊，断口还在流血，再不按住他，他会死。', hp: 300,
    ac: 16, init: 1, saves: { str: 7, dex: 1, con: 5, int: 4, wis: 3, cha: 5 }, xp: 3000, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '抡斧子', hit: 10, dmg: '2d10+5', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '去吧，孩子', dmg: '4d8', type: 'psychic', aoe: { save: { abil: 'wis', dc: 16, half: true } }, apply: { cond: 'slowed', turns: 1 },
        recharge: 5, minRound: 2, weight: 6, text: '{name}说：“去吧，孩子，我看着呢。”这句话从四面八方一起响。',
      },
      {
        name: '叫你父亲的嗓子', hit: 10, dmg: '4d8', type: 'psychic', recharge: 4, weight: 5,
        apply: { cond: 'dazed', turns: 1, save: { abil: 'wis', dc: 16 } }, text: '{name}换了一副嗓子，叫出了对方的小名。',
      },
    ],
  },
  crow_king_shadow: {
    id: 'crow_king_shadow', name: '鸦王卡兹莱尔，坐着的影子', type: 'fiend', level: 10, desc: '他装成神王的样子，高得顶到天，一直坐在椅子上。神王缺左腿，他装神王，就一步也站不起来。', hp: 420,
    ac: 17, init: 0, saves: { str: 4, dex: 0, con: 5, int: 6, wis: 5, cha: 7 }, xp: 3600, ai: 'caster', traits: { boss: true },
    resist: ['necrotic'], condImmune: ['frightened', 'charmed', 'prone'],
    attacks: [
      { name: '黑羽毛', hit: 11, dmg: '2d10+5', type: 'necrotic', multi: 2, weight: 3 },
      {
        name: '雷劈下来', dmg: '5d8', type: 'lightning', aoe: { save: { abil: 'dex', dc: 17, half: true } }, recharge: 5, minRound: 2, weight: 6,
        text: '{name}坐着抬起右手，一道雷从云里劈了下来。',
      },
      {
        name: '好父亲的嗓子', hit: 11, dmg: '3d8', type: 'psychic', recharge: 4, weight: 5,
        apply: { cond: 'charmed', turns: 1, save: { abil: 'wis', dc: 17 } }, text: '{name}弯下腰，用好父亲的嗓子说：“孩子，你累了，跪下歇一会儿。”',
      },
      { name: '往椅背上一靠', buff: { cond: 'warded', turns: 2 }, uses: 1, text: '{name}往椅背上一靠，还跪着的人把他托得更高了。' },
    ],
  },
  crow_king: {
    id: 'crow_king', name: '鸦王卡兹莱尔', type: 'fiend', level: 12, desc: '神王的坏儿子，谁的嗓子都学得像。他的真身是一只瘦乌鸦，最怕别人看见他的脚。', hp: 520, ac: 18, init: 4,
    saves: { str: 3, dex: 5, con: 5, int: 7, wis: 5, cha: 8 }, xp: 5400, ai: 'caster', traits: { boss: true }, resist: ['necrotic'],
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '爪子和嘴', hit: 13, dmg: '2d10+6', type: 'piercing', multi: 3, weight: 3 },
      {
        name: '一千四百年的祷告', dmg: '6d8', type: 'psychic', aoe: { save: { abil: 'wis', dc: 18, half: true } },
        apply: { cond: 'dazed', turns: 1 }, recharge: 5, minRound: 2, weight: 6, text: '{name}把没人答过的祷告一把推了过来，满耳朵都是哭声。',
      },
      {
        name: '借你的嗓子', hit: 13, dmg: '4d10', type: 'psychic', recharge: 4, weight: 5,
        apply: { cond: 'hexed', turns: 2, save: { abil: 'wis', dc: 18 } }, text: '{name}张开嘴，出来的是对方自己的声音。',
      },
      { name: '捡起一根羽毛', heal: '4d10+20', uses: 1, text: '{name}弯腰捡起自己掉的羽毛，插回身上，拿翅膀盖住了脚。', minRound: 3 },
    ],
  },
  carleon_guard: {
    id: 'carleon_guard', name: '黑塔的墙兵', type: 'humanoid', level: 6, desc: '卡斯托纳斯白墙上的老兵，在墙上站了半辈子。一个人顶三个，因为他站得高，你站得低。', hp: 80, ac: 17,
    init: 1, saves: { str: 4, dex: 1, con: 4, int: 0, wis: 2, cha: 0 }, xp: 350, ai: 'brute',
    attacks: [
      { name: '长矛', hit: 8, dmg: '2d6+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '往下倒滚油', hit: 8, dmg: '3d6+4', type: 'fire', recharge: 5, weight: 5, apply: { cond: 'burning', turns: 2 }, text: '{name}把一锅滚油从墙头倒了下来。' },
    ],
  },
  wall_guard: {
    id: 'wall_guard', name: '白墙的守军', type: 'humanoid', level: 6, desc: '守白墙的兵，家就在墙后面。他们听见大酋长在墙头上喊的话以后，一个一个停了手。', hp: 72, ac: 15, init: 1,
    saves: { str: 3, dex: 2, con: 3, int: 0, wis: 1, cha: 0 }, xp: 350, ai: 'brute',
    attacks: [
      { name: '短剑和盾', hit: 7, dmg: '2d6+3', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '拿盾顶人', hit: 7, dmg: '2d6+3', type: 'bludgeoning', recharge: 5, weight: 5,
        apply: { cond: 'prone', turns: 1, save: { abil: 'str', dc: 14 } }, text: '{name}缩在盾后面，一步一步把人往墙边上顶。',
      },
    ],
  },
  carleon: {
    id: 'carleon', name: '卡莱昂·黑塔', type: 'humanoid', level: 9, desc: '守白墙的老领主，五十四岁。他女儿就在他身后的城里，头两轮你只有往后退的份。', hp: 360, ac: 18, init: 2,
    saves: { str: 6, dex: 2, con: 5, int: 2, wis: 4, cha: 4 }, xp: 3000, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '黑塔剑', hit: 10, dmg: '2d10+5', type: 'slashing', multi: 2, weight: 3 },
      {
        name: '全墙放箭', dmg: '4d8', type: 'piercing', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, weight: 6,
        text: '{name}把剑往下一劈，整段墙上的弓一齐响了。',
      },
      { name: '一步不退', buff: { cond: 'shielded', turns: 2 }, uses: 2, text: '{name}把盾立在地上，自己站在盾后面，身后就是城门。' },
    ],
  },
  temple_knight: {
    id: 'temple_knight', name: '神殿骑士', type: 'humanoid', level: 6, desc: '阿德安神殿的骑士，守着祭司投票的大门。枪尖一层叠着一层，从头到尾不说一句话。', hp: 78, ac: 17,
    init: 1, saves: { str: 4, dex: 1, con: 4, int: 0, wis: 3, cha: 1 }, xp: 350, ai: 'brute',
    attacks: [
      { name: '长枪', hit: 8, dmg: '2d6+4', type: 'piercing', multi: 2, weight: 3 },
      {
        name: '几支枪一起扎', hit: 8, dmg: '3d8+4', type: 'piercing', recharge: 5, weight: 5, apply: { cond: 'slowed', turns: 1 },
        text: '{name}旁边的枪也跟着扎了过来，三支枪扎的是同一个地方。',
      },
    ],
  },
  dominic: {
    id: 'dominic', name: '绞架峰的多米尼克', type: 'humanoid', level: 6, desc: '他是管死人的祭司，左手抡一杆称死人的铁秤。他每一下都留着力气，像是盼着你把他打倒。', hp: 220, ac: 14,
    init: 0, saves: { str: 4, dex: 0, con: 4, int: 2, wis: 5, cha: 3 }, xp: 1200, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '铁秤杆', hit: 8, dmg: '2d8+3', type: 'bludgeoning', multi: 2, weight: 3 },
      {
        name: '秤砣', hit: 8, dmg: '3d8+3', type: 'bludgeoning', recharge: 4, weight: 5,
        apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 14 } }, text: '{name}把秤砣抡圆了，砸下来的时候又偏了半寸。',
      },
      {
        name: '念判词', dmg: '3d8', type: 'necrotic', aoe: { save: { abil: 'wis', dc: 14, half: true } },
        apply: { cond: 'frightened', turns: 1 }, recharge: 5, minRound: 2, weight: 6, text: '{name}一个字一个字念起了判词，听的人觉得脚底下有个坑。',
      },
    ],
  },
  oswin: {
    id: 'oswin', name: '奥斯温大祭司', type: 'humanoid', level: 8, desc: '阿德安神殿的大祭司，祷告了四十年。他不带兵器，喊一声就能把一排人震得跪下。', hp: 360, ac: 16, init: 0,
    saves: { str: 1, dex: 0, con: 3, int: 3, wis: 6, cha: 6 }, xp: 2100, ai: 'caster', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '一声断喝', hit: 10, dmg: '2d8+5', type: 'thunder', multi: 2, weight: 3 },
      {
        name: '跪下！', dmg: '4d8', type: 'thunder', aoe: { save: { abil: 'str', dc: 16, half: true } }, apply: { cond: 'prone', turns: 1 },
        recharge: 5, minRound: 2, weight: 6, text: '{name}张嘴喊了一声“跪下”，整排人的膝盖一起砸在地砖上。',
      },
      { name: '领着念经', buff: { cond: 'warded', turns: 2, all: true }, uses: 2, text: '{name}起了个头，身后三百个祭司跟着他念。' },
    ],
  },
  lothane_iii: {
    id: 'lothane_iii', name: '洛萨恩三世', type: 'humanoid', level: 10, desc: '安本纳尔的皇帝，五十一岁，使一把威克斯大剑。全天下都信他是跟大公单打独斗，赢来的皇位。', hp: 380, ac: 18,
    init: 2, saves: { str: 6, dex: 2, con: 5, int: 4, wis: 3, cha: 5 }, xp: 3600, ai: 'brute', traits: { boss: true },
    condImmune: ['frightened', 'charmed'],
    attacks: [
      { name: '威克斯大剑', hit: 11, dmg: '2d10+6', type: 'slashing', multi: 2, weight: 3, text: '{name}双手握剑，先是一劈，紧跟着往上一挑。' },
      {
        name: '雷鸣斩', dmg: '4d8', type: 'thunder', aoe: { save: { abil: 'con', dc: 17, half: true } }, apply: { cond: 'prone', turns: 1 },
        recharge: 5, minRound: 2, weight: 6, text: '{name}一剑劈在地上，雷声贴着地面滚了过来。',
      },
      {
        name: '藏在手心里的法术', hit: 11, dmg: '6d8', type: 'force', recharge: 6, weight: 8,
        apply: { cond: 'dazed', turns: 1, save: { abil: 'con', dc: 17 } }, text: '{name}松开一只握剑的手，手心里亮起了一道法术。当年大公也是这么没防住的。', minRound: 3,
      },
    ],
  },
  morningstar_bravo: {
    id: 'morningstar_bravo', name: '晨星会的老刀手', type: 'humanoid', level: 8, desc: '奥特拉克家里养的打手，每个都在一间关着门的屋子里赤手打死过别的新人，才入的会。', hp: 105,
    ac: 16, init: 3, saves: { str: 2, dex: 4, con: 3, int: 1, wis: 1, cha: 1 }, xp: 700, ai: 'cunning',
    attacks: [
      { name: '短剑', hit: 9, dmg: '2d8+4', type: 'piercing', multi: 2, weight: 3 },
      {
        name: '下黑手', hit: 9, dmg: '3d8+5', type: 'piercing', recharge: 5, weight: 5, apply: { cond: 'bleeding', turns: 2 },
        text: '{name}左手撒了一把灰，右手的剑从底下捅了上来。',
      },
    ],
  },
  morningstar_elder: {
    id: 'morningstar_elder', name: '晨星会的元老', type: 'humanoid', level: 10, desc: '世家的老爷，白天在元老会里坐着，夜里偷偷拜鸦王。他今天穿了一件雪白的斗篷，怕脏。', hp: 380,
    ac: 16, init: 2, saves: { str: 1, dex: 2, con: 3, int: 5, wis: 4, cha: 5 }, xp: 3600, ai: 'caster', traits: { boss: true },
    condImmune: ['frightened', 'charmed'], resist: ['necrotic'],
    attacks: [
      { name: '鸦头杖', hit: 10, dmg: '2d8+5', type: 'necrotic', multi: 2, weight: 3 },
      {
        name: '一团黑羽毛', dmg: '4d8', type: 'necrotic', aoe: { save: { abil: 'dex', dc: 16, half: true } }, recharge: 5, minRound: 2, weight: 6,
        text: '{name}把袖子一抖，一团黑羽毛扑了出来，沾到的地方冒起了烟。',
      },
      {
        name: '开价', hit: 10, dmg: '1d8', type: 'psychic', recharge: 4, weight: 5,
        apply: { cond: 'charmed', turns: 1, save: { abil: 'wis', dc: 16 } }, text: '{name}客客气气地问：“你要多少？”',
      },
    ],
  },
  black_orc_raider: {
    id: 'black_orc_raider', name: '黑皮兽人', type: 'humanoid', level: 5, desc: '一辈子住在矿洞最底层的兽人，皮是黑的，没见过太阳。他们守着一条链子，守了几百年，没有人来换班。', hp: 60,
    ac: 15, init: 2, saves: { str: 4, dex: 2, con: 3, int: 0, wis: 1, cha: -1 }, xp: 250, ai: 'cunning',
    attacks: [
      { name: '黑曜石矛', hit: 7, dmg: '2d6+4', type: 'piercing', multi: 2, weight: 3 },
      { name: '从暗处扎', hit: 8, dmg: '3d6+4', type: 'piercing', recharge: 5, weight: 5, text: '{name}从没点灯的那一边一声不响地扎了过来。' },
    ],
  },
};
