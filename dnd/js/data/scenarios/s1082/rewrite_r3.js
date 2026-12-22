/* 护生的两条改写线：凡人《够了》，神《这回是真的》。
   两段的场次：第一段读 !flag.x_<场次>，第二段读 flag.x_<场次>。
   TAIL_* 是几条岔路共用的收尾，接在选项结果后面。 */
const NOT_ALLOWED_FIGHT = {
  title: '桥上，两万张弓下面',
  intro: [
    '他把白手套摘下来，叠好，放进怀里，然后拔出了刀。',
    { speaker: '贾埃雷尔', text: '四百万个人的太平，我不许他两个字就喊没了。' },
    '第一刀就把你的锅盖劈得跳了起来。你这才看出来，这个从来不亲手拿刀的人，刀法比泰伦还好。',
  ],
  enemies: [{ id: 's1082_jaerel', n: 1 }, { id: 's1082_jaher_guard', n: 2 }, { id: 's1082_recruit', n: 2 }],
  fleeable: false,
  specials: [
    {
      id: 'lid',
      name: '拿锅盖扣住他的刀',
      desc: '运动检定，成功让他呆住一轮。',
      check: { skill: 'athletics', dc: 16 },
      success: { text: '当的一声。锅盖上又多了一个坑，他的刀尖卡在里面，拔不出来。', applyAll: { cond: 'stunned', turns: 1 } },
      fail: { text: '刀从锅盖旁边滑过来，划开了你的胳膊。', selfDmg: '1d12' },
    },
    {
      id: 'plank',
      name: '踩翘桥板',
      desc: '杂技检定，成功让新兵摔倒。渡口的人知道哪一块会翘。',
      check: { skill: 'acrobatics', dc: 15, mods: [{ if: "origin == 'river'", n: 4, why: '这块桥板是你自己铺的' }] },
      success: {
        text: '桥板一头沉一头翘，两个新兵坐在了地上，看了看自己的弓，没有再捡。',
        dmgAll: '2d6',
        type: 'bludgeoning',
        applyAll: { cond: 'prone', turns: 1 },
      },
      fail: { text: '翘起来的是你这一头。', selfDmg: '1d8' },
    },
  ],
  beats: [
    {
      when: 'foe:s1082_jaerel 50%',
      text: [
        '沙洲上有人喊了一声，哑得像拉锯。',
        { speaker: '老锄', text: '小石头。' },
        '贾埃雷尔的刀停在半空。全天下只有一个人这么叫过他。',
        { speaker: '贾埃雷尔', text: '别这么叫我！' },
        '他红着眼睛又扑了上来，刀比刚才还快。',
      ],
      applyFoes: { cond: 'dazed', turns: 1 },
    },
    {
      when: 'foe:s1082_jaerel 20%',
      text: [
        '他半边身子都是血，回头冲两万新兵喊。',
        { speaker: '贾埃雷尔', text: '射！' },
        '两万张弓举着，没有一个人松手。',
        { speaker: '新兵', text: '殿下……那真是您爹啊？' },
      ],
      applyFoes: { cond: 'exposed', turns: 2 },
    },
  ],
  win: {
    effects: ['flag x_rw_h_03'],
    goto: 'rw_h_03',
    text: [
      '他最后一刀砍在锅盖上，刀断了。你一膝盖撞在他胸口，把他压在桥板上，断刀转了两圈，掉进河里。',
      '白手套从他怀里滑出来，还是干干净净的。',
      { speaker: '贾埃雷尔', text: '你现在停手，我保你的人都活。我说到做到。' },
      { speaker: '你', text: '你已经躺下了。' },
    ],
  },
  lose: {
    effects: ['flag x_rw_h_03', 'hp =30'],
    goto: 'rw_h_03',
    text: [
      '他把你按在桥板上，刀举了起来。你胳膊抬不动了，锅盖滚到了一边。',
      { speaker: '贾埃雷尔', text: '对不住。你是个好人。' },
      '刀没有落下来。老锄不知道什么时候蹚水上了桥，站在刀下面，脖子伸得长长的。',
      { speaker: '老锄', text: '先砍我。' },
      '贾埃雷尔的胳膊僵住了。你从下面一肘撞翻了他，刀飞进了河里。',
    ],
  },
};

const STAGE_FIGHT = {
  title: '受降台上',
  intro: [
    '他把长槊一横，袍子绊住了自己的脚。台下一个老兵嘀咕：“陛下使的是刀啊。”',
    { speaker: '泰伦', text: '朕……朕今天换一样使！' },
  ],
  enemies: [{ id: 's1082_teren', n: 1 }, { id: 's1082_guard', n: 2 }],
  fleeable: false,
  specials: [
    {
      id: 'robe',
      name: '踩住他的长袍下摆',
      desc: '巧手检定，成功把他绊倒。',
      check: { skill: 'sleight', dc: 15 },
      success: { text: '他往前冲，袍子没有跟着去。', dmgAll: '2d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
      fail: { text: '他一甩袍子，你也跟着转了半圈。', selfDmg: '1d8' },
    },
  ],
  beats: [
    { when: 'foe:s1082_teren 50%', text: ['面具从额头裂到了下巴。', { speaker: '泰伦', text: '脏活我替他们干了三十年！我就不能当一天皇帝？' }] },
    {
      when: 'foe:s1082_teren 30%',
      text: [
        '面具掉在台板上，转了两圈，不动了。三万人看见的是亲卫统领泰伦，满头是汗。',
        { speaker: '守军', text: '……这不是泰统领吗？他还欠我三顿酒钱！' },
      ],
      applyFoes: { cond: 'frightened', turns: 1 },
    },
  ],
  win: {
    effects: ['flag x_rw_h_04'],
    goto: 'rw_h_04',
    text: ['你一锅盖拍在他脸上，他仰面坐进雪里，长槊滚下了台。三万守军安静了一下，然后有人带头鼓起掌来，像刚看完一场戏。'],
  },
  lose: {
    effects: ['flag x_rw_h_04', 'hp =30'],
    goto: 'rw_h_04',
    text: [
      '他把你踩在脚下，得意得忘了形，把面具往额头上一掀，喘了口气。',
      { speaker: '泰伦', text: '闷死我了！' },
      '话出了口他才想起来，台下还站着三万人。三万人全看见了他的脸，一个接一个，把弩放了下来。',
    ],
  },
};

const PALACE_FIGHT = {
  title: '宫门口的三百把刀',
  intro: ['三百个亲卫踏上台阶，刀尖顶着柱营的胸口。', { speaker: '亲卫队长', text: '把埃利扎尔交出来！大殿下的命，得有人偿！' }],
  enemies: [{ id: 's1082_jaher_guard', n: 3 }],
  fleeable: false,
  specials: [
    {
      id: 'door',
      name: '推上半扇宫门',
      desc: '运动检定，成功夹住他们。',
      check: { skill: 'athletics', dc: 16 },
      success: {
        text: '门轴二十七年没上过油，响得像杀猪，门板拍了他们一脸。',
        dmgAll: '3d6',
        type: 'bludgeoning',
        applyAll: { cond: 'dazed', turns: 1 },
      },
      fail: { text: '门没动，你脚下滑了一跤。', selfDmg: '1d8' },
    },
  ],
  beats: [
    {
      when: 'foe 50%',
      text: ['埃拉斯端着一碗羊肉面从旁边路过，伸了一下脚。', { speaker: '埃拉斯', text: '哎哟，对不住，没看见。' }],
      applyFoes: { cond: 'prone', turns: 1 },
    },
  ],
  win: {
    effects: ['flag x_rw_h_05'],
    goto: 'rw_h_05',
    text: [
      '领头的三个滚下了台阶，血衣掉在地上。后面两百九十七个人看看血衣，又看看你，谁也不肯第一个上来。',
      { speaker: '你', text: '他是我杀的，不是埃利扎尔。要偿命，冲我来。' },
      '队长盯着你看了很久，捡起血衣叠好，抱在怀里走了。刀留在了台阶上。',
    ],
  },
  lose: {
    effects: ['flag x_rw_h_05', 'hp =30'],
    goto: 'rw_h_05',
    text: [
      '你被一刀背砸倒在门槛上。柱营用身子堵住了大门，亲卫一步一步往里挤。',
      '埃利扎尔自己走了出去，一直走到他们的刀尖前面，摘下了头盔。',
      { speaker: '埃利扎尔', text: '他是我哥。我比你们想他。砍吧。' },
      '刀尖顶在他胸口上，顶了很久。然后一把一把，垂了下去。',
    ],
  },
};

const TAIL_SHOAL = [
  '船头撞上了沙子。你扶他踩上沙洲，苏摩在远处喊出了最后一声：“三百！”',
  { text: '天亮了。', cls: 'blow' },
  '十万人看见河中间的沙洲上多了一个扛锄头的老头，正在摘他头上那顶破草帽。',
];

const TAIL_BOWS = [
  '南岸十万人的兵器都躺在泥里。你转过身，想告诉老锄可以回家了，却看见他正盯着桥头。',
  '桥头站着两万个人，两万张弓拉得满满的，箭头全对着他的胸口。',
];

const TAIL_MASK_GONE = [
  '从1038年打起的东征，在这座桥上停了。',
  { speaker: '维利斯', text: '出事了！高台上那张金面具不见了！泰伦也不见了！' },
];

const TAIL_KEYS = [
  '过了傲山，东征打下的四十一座城，一座一座派人来领自己的城门钥匙。有座城换过三次门，领到的钥匙谁也捅不开，守城的老头拿着它乐：“挂起来，当铃铛。”',
  '你在路上听了一冬天的铃铛响，直到洛德康的急报追上来。',
  { if: '!flag.jae_dead', text: '皇位空了三个月，三百个亲卫提着刀守在宫门口，要抬贾埃雷尔坐上去。' },
  { if: 'flag.jae_dead', text: '皇位空了三个月，三百个亲卫提着刀守在宫门口，要拿埃利扎尔的命，替贾埃雷尔报仇。' },
];

const TAIL_TAKEN = [
  '夜里，维利斯来砸你的门。',
  { if: '!flag.jae_dead', speaker: '维利斯', text: '贾埃雷尔不见了！芦苇荡里那个{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}，带着六十三个人把他拖走了，往千爪林去的！' },
  { if: 'flag.jae_dead', speaker: '维利斯', text: '泰伦不见了！芦苇荡里那个{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}，带着六十三个人把他拖走了，往千爪林去的！' },
];

const TAIL_DARK = [
  '黑地里，两边的人都听见你在说话，声音不大。',
  { speaker: '你', text: '好了。现在谁也看不见谁了。' },
];

const TAIL_LIT = [
  '到了晚上，军团亮成了一大片，人人手里都是空的。泰伦把长槊扔了三次，每次扔完又捡回来，头顶的光亮了又灭，灭了又亮，旁边的人都让他晃得睁不开眼。',
  { if: 'flag.h_ship_forty', text: '老哈桑头顶亮得最早。他打了一辈子仗，身上从来没带过刀，只带着饼。' },
  { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '可是河对岸，天楼的城头还黑着。一千张弩全上了弦，对准了这片亮光。' },
  { if: 'flag.gd_from_a1', text: '可是对面的山坡还黑着。一千张弩全上了弦，对准了这片亮光。' },
  { if: 'flag.gd_from_a2', text: '可是对岸的芦苇还黑着。一千张弩全上了弦，对准了这片亮光。' },
];

const TAIL_TENT = [
  '对面也亮了。整个东洲只剩下一个地方还是黑的，是一顶帐篷，贾埃雷尔的帐篷。',
];

const TAIL_NAMES = [
  { if: "origin == 'legion'", text: '念到第九队的鼓手班长，他停住了。那是你的班长，泰博河撤退那夜敲着鼓等你们回来的人。他看着你，等你动手。你打了他一拳，把他打翻在地，又把他拽起来坐好：“接着念。”' },
  { if: "origin == 'xia'", text: '念到一个抬担架的武僧，他停住了。那是你父亲。他看着你，等你动手。你的拳头攥了又松，松了又攥，最后说：“把他的名字再念一遍。念响一点。”' },
  { if: "origin == 'river'", text: '念到榕湾渡一个划船的女人，他停住了。那是你母亲。他看着你，等你动手。你打了他一拳，血从他鼻子里流下来，滴在白手套上，他没有擦。“接着念。”你说。' },
  '天亮的时候，帐篷亮得刺眼。贾埃雷尔走了出来，手里什么都没有。老锄扛着锄头站在门口。',
  { speaker: '老锄', text: '走。挨家挨户，报信去。' },
];

const TAIL_HOME = [
  '船开了。三千条桨拿着工钱划，三十万人扶着船舷往家的方向看。',
  '走到豆坡村，豆子正好熟了。老锄站在地头看了看天，又看了看你：“亮度刚好。别动。”',
];

export const SCENES = {
  rw_h_01: {
    id: 'rw_h_01', title: '划到两军中间', chapter: '改写历史 · 够了', art: 'ev_looming_death',
    loc: '烟河江心，天黑着', date: '1096年10月31日正午',
    first: ['level 9', 'quest q_h stage 17', 'codex siran'],
    text: [
      { if: '!flag.x_rw_h_01', text: '老锄上了船，坐下，又站起来要下去：“豆子忘了浇水。”' },
      { if: '!flag.x_rw_h_01', text: '你一把把他按回船板上。太阳刚刚全黑，正午的烟河伸手不见五指。桥上还有两万人在往对岸跑，桥链由{?origin == \'legion\':哥哥阿拉什|}{?origin == \'xia\':大师兄宁川|}{?origin == \'river\':阿蓬|}替你抱着，你手里换成了两支桨。' },
      { if: '!flag.x_rw_h_01 && party.velis', text: '维利斯站在齐胸的水里，肩膀顶着船尾。二十七年前他抬着这个人逃命，抬到半路听见追兵，扔下担架跑了。' },
      { if: '!flag.x_rw_h_01 && party.velis', speaker: '维利斯', text: '陛下，剩下这段我抬不了。水太深。' },
      { if: '!flag.x_rw_h_01 && party.velis', speaker: '老锄', text: '够远了。' },
      { if: '!flag.x_rw_h_01', text: '小船冲进了黑地里。你要去河中间的沙洲：南岸是十万凤凰军团，北岸是刚过河的天楼百姓，沙洲正好夹在当中。老锄得站上去，让十万人认出他就是真皇帝贾赫，叫他们停手。' },
      { if: '!flag.x_rw_h_01', speaker: '苏摩', text: '数到三百天就亮！天一亮军团就冲城！一！二！三！' },
      { if: '!flag.x_rw_h_01', text: '船头挂着希兰的领航灯。没有它，你看不见水里的暗桩。有了它，两岸都看得见你。' },
      { if: '!flag.x_rw_h_01 && flag.jae_drown', text: '下游的泥滩上，贾埃雷尔从水里爬了起来，浑身往下滴水。' },
      { if: '!flag.x_rw_h_01 && !flag.jae_drown', text: '桥头，贾埃雷尔从你拽他上岸的地方站了起来，右胳膊垂着，使不上劲。' },
      { if: '!flag.x_rw_h_01', speaker: '贾埃雷尔', text: '射那盏灯。' },
      { if: '!flag.x_rw_h_01', speaker: '你', text: '船上是你爹！' },
      { if: '!flag.x_rw_h_01', speaker: '贾埃雷尔', text: '我看见了。射。' },
      { if: '!flag.x_rw_h_01', text: '两岸的弓弦一起响了。', cls: 'blow' },

      { if: 'flag.x_rw_h_01', text: '沙洲只剩一箭远了，老锄伸过手来，按住了你的桨。' },
      { if: 'flag.x_rw_h_01', speaker: '老锄', text: '回去。' },
      { if: 'flag.x_rw_h_01', text: '你以为自己听错了。桥上，苏摩已经数到了一百九十。' },
      { if: 'flag.x_rw_h_01', speaker: '老锄', text: '我一开口，就死人。' },
      { if: 'flag.x_rw_h_01', speaker: '你', text: '你还没开口呢！' },
      { if: 'flag.x_rw_h_01', speaker: '老锄', text: '开过。1038年。' },
      { if: 'flag.x_rw_h_01', text: '那年他领着第一批人站在沙漠旁边，有人问他往哪边去，他抬手指了指东边，只说了一个字。' },
      { if: 'flag.x_rw_h_01', speaker: '老锄', text: '我说，走。' },
      { if: 'flag.x_rw_h_01', text: '他们走了五十八年。', cls: 'blow' },
      { if: 'flag.x_rw_h_01', text: '打下四十一座城，死了多少人，他在豆子地里算了二十七年，没有算清。现在你要他再开一次口，他的手抖得整条船都在晃。' },
      { if: 'flag.x_rw_h_01', speaker: '老锄', text: '我怕他们又听我的。' },
      { if: "flag.x_rw_h_01 && origin == 'legion'", text: '桥上传来号子声。阿拉什抱着桥链在喊，他的嗓门整条河都听得见，你的桨一直跟着他的拍子。这次你不能停在半路上。' },
      { if: "flag.x_rw_h_01 && origin == 'xia'", text: '怀里那块写着“逃兵”的木牌硌着你的胸口。你爹当年抬的也是这个人，抬到肩膀磨烂。剩下的就这一箭远。' },
      { if: "flag.x_rw_h_01 && origin == 'river'", text: '1069年你母亲渡他过河的那一夜，也黑成这样。你问他，我娘那天掉过头没有。他说：“没有。她比你凶。”' },
      { if: 'flag.x_rw_h_01', text: '他要是天亮以前站不上那片沙子，攻城的号一响，桥上那两万人先死。' },
    ],
    choices: [
      {
        text: '亮着灯，举起锅盖顶着箭划', tag: '胆大', if: '!flag.x_rw_h_01', once: true,
        check: { abil: 'con', save: true, dc: 16, mods: [{ if: 'flag.jae_pulled', n: 2, why: '他右手使不上劲，令喊晚了，箭少一排' }, { if: 'item.s1082_potlid >= 1', n: 1, why: '豆坡村的锅盖是生铁的' }] },
        ok: {
          effects: ['flag x_rw_h_01'],
          text: [
            '当。当。当。箭打在豆坡村那只生铁锅盖上，满河都听得见。',
            { if: 'visited.a2h_05', text: '黑地里忽然有人喊：“是锅盖船！它捞过我！别射！”' },
            { if: '!visited.a2h_05', text: '黑地里忽然有人喊：“是那个种豆的老头！他给咱们营送过豆子！别射！”' },
            '箭稀了下来。有个弓箭手嚷得比谁都响：“我弦断了！射不了！”旁边的人一听，弦也都断了。',
          ],
        },
        fail: {
          effects: ['flag x_rw_h_01', 'hp -10'],
          text: [
            '当，当，第三声没有响。一支箭绕过锅盖，扎穿了你早上抱铜柱烫烂的那只手，把你的手掌钉在了桨上。你疼得眼前全是白的，干脆不拔了，就这么钉着接着划。',
            '老锄把锅盖抢了过去，两只手举在你头顶上。黑地里有人听见那个响声，喊了起来：“别射了！是豆坡村那口锅！”',
          ],
        },
      },
      {
        text: '灭了灯，摸黑划', if: '!flag.x_rw_h_01', once: true,
        check: { skill: 'stealth', dc: 17, alt: ['survival'], mods: [{ if: "origin == 'river'", n: 2, why: '你在这种水上长大' }] },
        ok: {
          effects: ['flag x_rw_h_01'],
          text: [
            '你一口吹灭了灯。箭全扎进你刚才待过的那片水里，像下了一阵急雨。',
            '你靠耳朵划。左边是桥上两万双脚，右边是水打在暗桩上，中间没有声音的地方就是路。岸上，贾埃雷尔等了一会儿，轻声问旁边的人：“沉了吗？”没有人答得上来。',
          ],
        },
        fail: {
          effects: ['flag x_rw_h_01', 'hp -8'],
          text: [
            { if: '!(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty)', text: '船撞上了一根竖在水里的桅杆。是贾埃雷尔前年骗你们上去、沉在江心的那几条大船。你们俩翻进了冰水里。' },
            { if: 'flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty', text: '船撞上了早上那条火船的残骸，翻了个底朝天。你们俩掉进了冰水里。' },
            '你呛得什么都看不见，有人一把揪住你的领子，拖着你往前游。种了二十七年豆子的老头，力气大得吓人。他把你扔回翻过来的船里，自己也爬了上来，锄头还在肩上。',
          ],
        },
      },
      {
        text: '叫希兰点一盏灯往下游划，引开箭', if: '!flag.x_rw_h_01', once: true, effects: ['flag x_rw_h_01', 'approval siran +1'],
        result: [
          '希兰点起三盏灯，跳上另一条小船，一路往下游划，一路用两种话骂贾埃雷尔的祖宗。骂到一半想起来他祖宗就坐在你船上，改口骂起了他的箭法。',
          '箭全追着她去了。你听见木头裂开的声音，听见她落水，心一直提到嗓子眼。过了一会儿，黑地里又骂上了，这次漏着风。她让箭杆磕掉了一颗牙。',
        ],
      },
      {
        text: '念一段咒，在下游变出一盏假灯', tag: '施法者', if: '!flag.x_rw_h_01 && is.caster', once: true, check: { skill: 'arcana', dc: 15 },
        ok: {
          effects: ['flag x_rw_h_01'],
          text: ['两里外的水面上亮起一盏灯，灯下还坐着两个影子，一个扛着锄头。两岸的箭全朝那边去了，把影子射得像两只刺猬。老锄看着远处的自己中了八十多箭：“他挺能扛。”'],
        },
        fail: {
          effects: ['flag x_rw_h_01', 'hp -6'],
          text: ['灯亮了。亮在你自己头顶上，比刚才那盏大十倍，连老锄草帽上的窟窿都照得清清楚楚。箭来得像下雹子，你把锅盖扣在两个人头上，挨到灯灭，肩膀上插着两支箭。'],
        },
      },
      {
        text: '伸手接住第一支箭，扔回去', tag: '神', if: '!flag.x_rw_h_01 && is.god', once: true, effects: ['flag x_rw_h_01', 'rep legion +1'],
        result: [
          '你在黑地里接住第一支箭，看了看，随手往回一扔。满天的箭跟着它一起掉了头，嗖嗖地飞回两岸，一支一支插进弓箭手自己的箭袋里，插得整整齐齐。',
          '岸上没有人再拉弓。有个弓箭手摸了摸自己的箭袋，小声说：“还多给了我一支。”',
        ],
      },
      {
        text: '把桨塞进他手里：要回去你自己划', if: 'flag.x_rw_h_01', goto: 'rw_h_02',
        result: [
          '他握住了桨。调个头，划上十几下，他就能回去接着当种豆的老锄。',
          '桥上，有个小孩在黑地里问：“娘，还有多远？”他娘喘着气说：“快了，别松手。”',
          '老锄听完了。他把桨往前推了一下，又推了一下，越划越快，快得你差点坐不稳。',
          ...TAIL_SHOAL,
        ],
      },
      {
        text: '把三块木牌放在他膝盖上：她问你什么时候停', if: 'flag.x_rw_h_01 && visited.a2h_07', goto: 'rw_h_02',
        result: [
          '三块木牌，一块是一个儿子，全死在泰博堡。那个女人走了四百里来雾洲问皇帝什么时候才肯停，临走把牌子留给老锄看着，不知道自己问的就是皇帝。',
          '老锄把三块牌子一块一块摸过去，揣进怀里，站了起来，船差点翻了。',
          { speaker: '老锄', text: '今天。我去答她。' },
          ...TAIL_SHOAL,
        ],
      },
      {
        text: '告诉他：不叫你当皇帝，就当一刻钟证人', if: 'flag.x_rw_h_01', goto: 'rw_h_02',
        result: [
          { speaker: '你', text: '你就上去说一句，那场仗是你开的头，你说停。说完就下来，谁叫你陛下你都别理。' },
          { speaker: '老锄', text: '一刻钟？' },
          { speaker: '你', text: '多一下都不行。到了时候，我拽也把你拽回豆子地里。' },
          '他伸出一根又粗又黑的手指头，在你眼前晃了晃：“你数着。”然后松开了你的桨。',
          ...TAIL_SHOAL,
        ],
      },
    ],
  },

  rw_h_02: {
    id: 'rw_h_02', title: '够了', art: 'ev_big_star_in_sky',
    loc: '两军中间的沙洲', date: '1096年10月31日，天亮回来',
    first: ['flag know_chu', 'codex laochu', 'codex elas'],
    text: [
      '“一个种地的疯子。”贾埃雷尔的声音不高，全军都听见了，“放箭。”',
      '没有人放箭，也没有人把弓放下。十万人都在看沙洲上那个老头。他摘了草帽，把腰直了起来。他弯了二十七年，这时候大家才看见他有这么高。',
      { speaker: '南岸的兵', text: '这不是去年冬天那个说自己是贾赫的吗？我还往他头上扣过锅！' },
      '有人笑了一声。旁边的老兵回头看了那个人一眼，他就不笑了。',
      '你站到老锄前面，举起了锅盖。现在十万人都愣着，只要有一支箭射中他，这场仗就再也停不下来了。',
      { text: '箭来了。', cls: 'blow' },
      '是个十六七岁的新兵，手抖得太厉害，弦自己滑了。箭打在你的锅盖上，当的一声，弹进水里。前排的弩手以为开打了，哗地一下全举了起来。贾埃雷尔的手已经抬到了半空。',
      '老锄从你背后探出头，看着那个新兵。',
      { speaker: '老锄', text: '手往下压半寸。' },
      '新兵吓傻了，照着做了，把手往下压了半寸。',
      '队伍里，一个只剩半边眉毛的老军士浑身一震。他当新兵那年，也有人在队前站住，说过一模一样的话，把他的手往下压了半寸。那个人是贾赫。',
      '老军士从队伍里走出来，走进了河里。水淹到膝盖，淹到腰，淹到胸口，他还在往前走。',
      { speaker: '贾埃雷尔', text: '回来！那是个骗子！' },
      '老军士没有回头。十万人看着他的背影，有几个人往前挪了半步，又站住了。他们就差有人推一把。',
    ],
    choices: [
      {
        text: '朝十万人喊：当了十年兵的，出来认认他是谁！', goto: 'rw_h_02b',
        result: [
          '你把嗓子都喊破了。第一个走出来的是个断了三根手指的弩手，第二个是喂马的，第三个拄着拐。他们跟着老军士往河里走，十个，一百个，几千个，河面上全是人头。',
          '新兵们站在原地，听着老兵一边走一边哭，开始互相问：“真是他？那台上那个是谁？”',
        ],
      },
      {
        text: '喊多伦多尔：泥猴儿，他问你鞋擦了没有', goto: 'rw_h_02b',
        result: [
          { if: 'flag.h_dor_doubt', text: '去年在江都的酒桌上，他就起了疑心，回去以后一夜一夜睡不着。' },
          '攻城塔的顶上，多伦多尔的脸一下子白了。泥猴儿是贾赫给他起的小名，三十七年没有人叫过了。他从塔上一步一步走下来，走到河边，隔着水看着老锄，又低头看了看自己的鞋。鞋上全是泥。',
          '这个打了一辈子城的人一屁股坐在泥里，哭出了声。他的八千工兵站在他身后，把镐头一把一把扔在了地上。',
        ],
      },
      {
        text: '叫维利斯把担架铺在沙地上：抬过他的人在这里', goto: 'rw_h_02b', effects: ['approval velis +2'],
        result: [
          { speaker: '维利斯', text: '我叫维利斯！1069年我抬着他逃命，听见追兵，扔下担架跑了！我是逃兵！' },
          { speaker: '维利斯', text: '可我摸过他的手！他十根手指都在！台上那个，左手少半截！' },
          '六十三个人从桥上跳进浅水，一个接一个站到他身后。他们全见过受伤的皇帝，全上过泰伦的单子，全是军册上写着“已死”的人。十万双眼睛一起转向高台，去看金面具的左手。那只手慢慢缩进了袖子里。',
        ],
      },
      {
        text: '把泰伦推到前面：你来说', goto: 'rw_h_02b',
        result: [
          '泰伦左右看了看，两岸的弓都对着他。他清了清嗓子。',
          { speaker: '泰伦', text: '他是真的，台上那个是假的！我替假的杀了十四年人，灭了十四年的口！要不你们以为我这槊是干什么使的？' },
          '没有人出声。这些年各营里莫名其妙没了的兄弟，每个人都能数出几个。有人开始哭。',
          { speaker: '泰伦', text: '看我干什么？我说一次真话，你们还不习惯了？' },
        ],
      },
      {
        text: '回头喊埃利扎尔', if: 'flag.eli_ok', goto: 'rw_h_02b',
        result: [
          '埃利扎尔骑着马冲进浅水，摘下头盔往河里一摔，露出那张被炮片划烂的脸。',
          { speaker: '埃利扎尔', text: '我说了十四年！我说营里那个不是我父亲！你们说我疯了！' },
          '很久没有人应。然后有个老兵扯着嗓子喊：“二殿下没疯！”接着是一百个人，一万个人，喊声从河边一直滚到看不见的地方。他趴在马脖子上，半边脸哭，半边脸笑。',
        ],
      },
      {
        text: '让每个老兵都看见他们当兵第一天看见的那张脸', tag: '神', if: 'is.god', goto: 'rw_h_02b', effects: ['rep legion +2'],
        result: [
          '你在老锄肩膀上拍了一下。二十七年的皱纹、烧疤和泥，十万人眨了一下眼睛的工夫全看不见了。沙洲上站着的，是1038年领他们过沙漠的那个人。',
          '再眨一下，又是种豆的老头。这一下就够了，几千个老兵已经在往水里走。老锄摸了摸自己的脸：“别乱动我。”',
        ],
      },
    ],
  },

  rw_h_02b: {
    id: 'rw_h_02b', title: '正主来了', art: 'ev_big_star_in_sky',
    text: [
      '老军士走到沙洲跟前，把长矛横着放在老锄脚前，水从他的盔甲里往外淌。',
      { speaker: '老军士', text: '末将迟到二十七年。' },
      '老锄伸手把他拽了起来。然后他转过身，对着南岸十万人，把肩上的锄头拿下来，往沙子里一插。',
      { speaker: '老锄', text: '够了。', cls: 'blow' },
      '就两个字，哑得像拉锯。五十八年前喊那一声“走”的，也是这个嗓子。',
      '河面上静得能听见水从桥板缝里漏下去。',
      '南岸第一根长矛倒了，声音不大。接着是第二根，第十根，然后像下雨一样，从河边一直响到看不见的地方。刀，矛，云梯，全倒在了泥里。有个老兵坐在地上脱了靴子，倒里面的沙子，倒着倒着，抱着靴子哭了起来。',
      '高台上，戴金面具的皇帝抬起手，把面具摘了，松了松脖子。面具下面是一张满是旧疤的脸，十万人谁也没见过。',
      { speaker: '埃拉斯', text: '正主来了，那我可以收摊了。' },
      '他往台阶下走了两步，又走了回来。',
      { speaker: '埃拉斯', text: '我叫埃拉斯，洛德康打擂台的！泰博堡是我卖的，三百一十三号没卖过！省得你们回头又挑个人顶罪！' },
      '十万人慢慢转过头来，看着你。十四年前，就是这些人围着铜柱，喊着要把你烧死。',
      { speaker: '老军士', text: '那天举盾照你的四十个人，有我一个。' },
      '他朝你弯下了腰。他身后，一排，两排，一百排，十万人的头低了下去，像风吹过一大片庄稼。',
      { if: 'visited.a2h_07', text: '一个女人从桥上走下来，正是死了三个儿子的那个。她认出了雾洲上种豆的老头：“是你？”老锄说：“是我。今天停。”她扇了他一巴掌，然后抱住他，哭得站不住。' },
      { if: 'flag.h_ship_forty', speaker: '老哈桑', text: '当年喊烧死你，数我喊得最响！三百一十三，这次我不欠你了！' },
    ],
    choices: [
      {
        text: '把号牌递给埃拉斯：背面空着，你来刻我的名字', tag: '胆大', goto: 'rw_h_03', effects: ['rep legion +1'],
        result: [
          '铜牌的正面是三百一十三，背面空了十四年。埃拉斯看了看，掏出切羊肉的小刀，趴在台阶上刻了半天，刻得歪歪扭扭，还割破了自己的手。',
          { speaker: '埃拉斯', text: '{pc}。是这两笔吧？我当年填罪状的时候写过一遍，记得。' },
          '他把牌子挂回你脖子上，挂得很小心。老军士跟着念了一遍你的名字，然后是他身后的人，一个传一个。',
          ...TAIL_BOWS,
        ],
      },
      {
        text: '走上高台，替那三万人揍他一拳', goto: 'rw_h_03',
        result: [
          '他看见你的拳头过来了。打了半辈子擂台的人，闭着眼睛都躲得开。他没有躲，仰面摔下了台阶，吐出一颗牙。',
          { speaker: '埃拉斯', text: '这一拳我等了十四年。还差两万九千九百九十九下，我记着。' },
          '你甩了甩手，疼得要命，心里那口气总算吐了出来。你伸手把他拉了起来，他愣了一下，没敢松开。',
          ...TAIL_BOWS,
        ],
      },
      {
        text: '拦住他：三万人的名字，你欠着呢', goto: 'rw_h_03', effects: ['rep commons +1'],
        result: [
          '埃拉斯坐在台阶上，把左脚的靴子脱了下来。全军都知道陛下的靴底有四指厚，都说是为了显高。他从里面抽出厚厚一沓纸，踩得又黑又硬，上面密密麻麻，全是人名。',
          { text: '靴子里垫的，是泰博堡死的三万个人的名字。', cls: 'reveal' },
          { speaker: '埃拉斯', text: '原来垫的是木头。从泰博堡回来，我就换了。踩着他们，我不敢走快。' },
          '老军士接过那沓纸，翻到自己弟弟的名字，手抖得拿不住。',
          ...TAIL_BOWS,
        ],
      },
    ],
  },

  rw_h_03: {
    id: 'rw_h_03', title: '我不许', art: 'ev_wex_precipice',
    loc: '桥上', date: '1096年10月31日午后',
    first: ['level 10', 'codex jaerel', 'codex thousand_claws', 'quest q_h stage 18'],
    text: [
      { if: '!flag.x_rw_h_03', text: '贾埃雷尔没有跪：“父亲，您二十七年前就死了。请您接着死。”' },
      { if: '!flag.x_rw_h_03', text: '十万人哭的时候，他只用了一炷香，就把桥头关得死死的。拉弓的两万新兵上个月才从西边坐船来，没见过什么老皇帝，只认得每个月给他们发饷的皇长子。' },
      { if: '!flag.x_rw_h_03', speaker: '老锄', text: '让他们回家。' },
      { if: '!flag.x_rw_h_03', speaker: '贾埃雷尔', text: '回哪个家？您一句够了，帝国明天就散，四十一座城互相打，要死四百万人。我算了二十七年，没有算错过。' },
      { if: '!flag.x_rw_h_03', speaker: '贾埃雷尔', text: '今天死您一个，我再抹了自己的脖子赔您。埃拉斯把面具戴回去，大家就还有皇帝。' },
      { if: '!flag.x_rw_h_03', speaker: '埃拉斯', text: '我都收摊了！' },
      { if: '!flag.x_rw_h_03', text: '没有人笑。贾埃雷尔举起了一只手。' },
      { if: '!flag.x_rw_h_03 && flag.h_banquet', text: '你在江都看他给六十三个仇家倒过酒，手稳得像石头。现在这只手在抖。' },
      { if: '!flag.x_rw_h_03', speaker: '贾埃雷尔', text: '我数到十。您说一句您认错了，您是个种豆的，我就放您走。一。' },
      { if: '!flag.x_rw_h_03', text: '他的手一落，老锄就死。南岸十万人刚扔下的矛马上会捡起来，替两个皇帝接着杀，杀到最后一个。' },
      { if: '!flag.x_rw_h_03', speaker: '贾埃雷尔', text: '二。' },
      { if: '!flag.x_rw_h_03', text: '老锄站着没动，也没有开口。柱营的{?flag.crossed:三百一十|两百七十}个兄弟从桥上挤到了你身后，全在等你。' },

      { if: 'flag.x_rw_h_03', text: '贾埃雷尔趴在桥板上，脸贴着水。两万张弓还举着，只要他喊一个字。' },
      { if: 'flag.x_rw_h_03', text: '他没有喊。他看着蹚水走过来的父亲，声音又轻了回去。' },
      { if: 'flag.x_rw_h_03', speaker: '贾埃雷尔', text: '您走了二十七年，一个字都没捎回来。我每天夜里都等着您推门进来，骂我一句。' },
      { if: 'flag.x_rw_h_03', speaker: '贾埃雷尔', text: '您骂一句，我就停了。' },
      { if: 'flag.x_rw_h_03', text: '老锄在他旁边蹲了下来，蹲得很慢。' },
      { if: 'flag.x_rw_h_03', speaker: '老锄', text: '该骂。我躲了。' },
      { if: 'flag.x_rw_h_03', text: '父子俩谁也说不下去了。' },
      { if: "flag.x_rw_h_03 && origin == 'legion'", speaker: '阿拉什', text: '第九队一百个人，他明知道要死，没拦。你说怎么算就怎么算，哥听你的。' },
      { if: "flag.x_rw_h_03 && origin == 'xia'", speaker: '宁川', text: '杀你爹的令是他下的。你动手，我替他念经。你不动手，我替你爹谢你。' },
      { if: "flag.x_rw_h_03 && origin == 'river'", speaker: '阿蓬', text: '四十条船，都是他叫人凿的。你说沉就沉，你说捞就捞，我听你的。' },
      { if: 'flag.x_rw_h_03', text: '刀在你手里。六十三个仇家站在你身后，有人在哭，有人在咬牙。他杀了{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}个人，现在他的死活归你定。' },
    ],
    choices: [
      {
        text: '抱起锅盖，带着柱营冲桥', tag: '胆大', if: '!flag.x_rw_h_03',
        result: '你吼了一声，柱营跟着你冲了上去。桥板在脚下乱跳。第一排新兵看见一群没有盔甲的人举着铁锹、船桨和一只锅盖朝自己扑过来，吓得把箭射到了天上。贾埃雷尔把他们推到两边，自己迎了上来。',
        combat: NOT_ALLOWED_FIGHT,
      },
      {
        text: '一个人走上桥，叫他出来跟你打', if: '!flag.x_rw_h_03',
        result: [
          { speaker: '你', text: '我是{pc}，柱营三百一十三号！你叫两万个孩子替你杀你爹，你自己怎么不敢来？' },
          '两万新兵一齐扭头看他。他数到四，停住了，把手放下来，朝身后的亲卫摆了摆，让他们大半留在原地。',
        ],
        combat: { ...NOT_ALLOWED_FIGHT, enemies: [{ id: 's1082_jaerel', n: 1 }, { id: 's1082_jaher_guard', n: 1 }, { id: 's1082_recruit', n: 1 }] },
      },
      {
        text: '朝他伸出你烫烂的那只手：上午这只手拉过你', if: '!flag.x_rw_h_03 && flag.jae_pulled',
        result: [
          '你走上桥，把手摊开给他看。手掌上是两道铜柱烫出来的印子，肉还翻着。上午他掉进河里，就是这只手把他拽上来的。',
          { speaker: '贾埃雷尔', text: '五。六。……七。' },
          '他数不下去了。他看着你的手，眼圈一点一点红了。',
        ],
        combat: { ...NOT_ALLOWED_FIGHT, beats: [{ when: 'round 1', text: ['他右手的骨头也是上午拽伤的。刀换到左手，才拔得出来。', { speaker: '贾埃雷尔', text: '你不该拉我。你不拉我，今天就太平了。' }], applyFoes: { cond: 'weakened', turns: 2 } }, ...NOT_ALLOWED_FIGHT.beats] },
      },
      {
        text: '把“逃兵”木牌举给新兵看：抬皇帝的人，他这么记', tag: '山门', if: "!flag.x_rw_h_03 && origin == 'xia'",
        result: [
          { speaker: '你', text: '我爹抬着受伤的皇帝，抬到肩膀磨烂！他派人杀了我爹，军册上记的是逃兵！你们今天替他卖命，明天他怎么记你们？' },
          '新兵们看着那块木牌。前排有一个把弓放在地上，悄悄往后退，接着退了一大片。',
        ],
        combat: { ...NOT_ALLOWED_FIGHT, enemies: [{ id: 's1082_jaerel', n: 1 }, { id: 's1082_jaher_guard', n: 2 }] },
      },
      {
        text: '钻到桥板下面游过去，从他脚边出来', tag: '身手', if: "!flag.x_rw_h_03 && class in ['rogue', 'monk', 'ranger']", check: { skill: 'acrobatics', dc: 16, alt: ['stealth'] },
        ok: {
          text: ['他数到八，脚下的桥板翻了。你从水里蹿出来，一把抱住他的腿，把皇长子摔了个嘴啃泥。两万新兵张大了嘴，忘了自己手里还拉着弓。'],
          combat: { ...NOT_ALLOWED_FIGHT, beats: [{ when: 'round 1', text: ['他撑着桥板往起爬，满嘴是血。这辈子没有人摔过他。'], applyFoes: { cond: 'dazed', turns: 1 } }, ...NOT_ALLOWED_FIGHT.beats] },
        },
        fail: { effects: ['hp -5'], text: ['你刚把头露出水面，他的靴子就踩住了你的手指。“九。”他低头看着你，“我就知道你会从下面来。你是撬船板的人。”'], combat: NOT_ALLOWED_FIGHT },
      },
      {
        text: '刀架在他脖子上：你自己喊停', if: 'flag.x_rw_h_03', goto: 'rw_h_04',
        result: [
          '他看了看两万张弓，看了看南岸坐在泥里哭的十万人，最后看着他父亲。',
          { speaker: '贾埃雷尔', text: '停。' },
          '这个字他憋了二十七年，喊出来的时候嗓子都劈了。两万张弓垂了下来。有个新兵一屁股坐在弓上，问旁边的人：“那饷还发吗？”',
          ...TAIL_MASK_GONE,
        ],
      },
      {
        text: '松开他，问：那只狗叫什么名字？', if: 'flag.x_rw_h_03', goto: 'rw_h_04',
        result: [
          '老锄在船上跟你说过，贾埃雷尔小时候养过一只狗。狗咬了人，他自己动手杀了它，盖上一块白布，哭了一夜。从那以后他杀了人，都送一床白布。',
          { speaker: '贾埃雷尔', text: '……叫豆子。' },
          { speaker: '老锄', text: '我知道。' },
          '他躲在千爪林，种了二十七年豆子。',
          '贾埃雷尔趴在桥板上，哭得喘不上气来。他抬起一只手，朝两万新兵往下压了压。弓全松了。',
          ...TAIL_MASK_GONE,
        ],
      },
      {
        text: '把他交给那六十三个人，叫他们定', if: 'flag.x_rw_h_03', goto: 'rw_h_04', effects: ['rep commons +1'],
        result: [
          '最老的婆婆走上桥来。他送过她家两床白布，一床盖她男人，一床盖她儿子。她今天带来了一床，展开，扔在他脸上。',
          { speaker: '豆坡村的婆婆', text: '想死？便宜你了。活着，一家一家去报信。人埋在哪里，你自己去说。' },
          '贾埃雷尔把白布从脸上拿下来，抱在怀里，冲两万新兵哑着嗓子喊：“放下吧。”弓全松了。',
          ...TAIL_MASK_GONE,
        ],
      },
      {
        text: '一刀了结', if: 'flag.x_rw_h_03', goto: 'rw_h_04', effects: ['flag jae_dead', 'flag rw_jae_bridge'],
        result: [
          '他看见你举刀，没有躲，还替你把领子拉开了一点。',
          { speaker: '贾埃雷尔', text: '谢谢。我好多年没睡着过了。' },
          '两万新兵没了发令的人。第一个扔下弓的喊了一声娘，后面的跟着全扔了。',
          '老锄拿来一床白布，给儿子盖上，把四个角一个一个掖好。他在旁边坐到天黑，一句都没有怪你。',
          ...TAIL_MASK_GONE,
        ],
      },
    ],
  },

  rw_h_04: {
    id: 'rw_h_04', title: '又一个贾赫', art: 'ev_sun_cult_debate',
    loc: '傲山 · 受降台', date: '1096年冬，大雪',
    first: ['rest long', 'codex greyface', 'codex aoshan', 'quest q_h stage 19'],
    text: [
      { if: '!flag.x_rw_h_04', text: '“朕才是贾赫。”戴金面具的人站在傲山的受降台上，抬手一指老锄，“那个种豆的是冒牌货。将就一下，射死他。”' },
      { if: '!flag.x_rw_h_04', text: '一听“将就一下”，你就知道面具下面是谁。泰伦。那天他趁大家哭，偷了埃拉斯扔在高台上的金面具，骑着快马抢在大军前面跑了两千里。' },
      { if: '!flag.x_rw_h_04', text: '你带着十万人回家，傲山是唯一的路。山上三万守军驻了十年，没去过天楼，也没见过真皇帝，他们只认得这张金脸。' },
      { if: '!flag.x_rw_h_04', speaker: '泰伦', text: '跟朕打回去！天楼抢到的，都归你们！' },
      { if: '!flag.x_rw_h_04', text: '三万张弩抬了起来。大雪封了山，你们的粮只剩五天。他们一放箭，刚停下来的仗又得从头打起。' },
      { if: '!flag.x_rw_h_04', text: '你指着老锄喊：“他才是贾赫！”三万人看了看他肩上的锄头，笑成了一片。' },
      { if: '!flag.x_rw_h_04', speaker: '守军', text: '皇帝扛锄头？那我还是太阳呢！' },
      { if: '!flag.x_rw_h_04 && flag.eli_ok', text: '埃利扎尔仰头看着台上，喊得满山都听见：“那个，也不是我父亲！”你身后十万人跟着笑，他自己也笑了。这次他说的话，人人都信。' },
      { if: '!flag.x_rw_h_04 && !flag.jae_dead', text: '贾埃雷尔戴着铐子走在队伍里，叹了口气：“当年那张面具是我叫人打的。我就知道，早晚有人拿它干这种事。”' },
      { if: '!flag.x_rw_h_04', text: '埃拉斯光着脸挤到你旁边，仰头看了半天。' },
      { if: '!flag.x_rw_h_04', speaker: '埃拉斯', text: '你别去证明他是真的，你证明台上那个戴不住就行。这张脸我戴了二十七年，夹耳朵，不能擤鼻涕，不能当着人吃饭。' },
      { if: '!flag.x_rw_h_04', speaker: '埃拉斯', text: '你看，他袍子都穿反了。' },

      { if: 'flag.x_rw_h_04', text: '金面具在雪地里打了两个转，停在你脚边。泰伦坐在旁边，没有跑，三万守军放下弩围了过来，像看耍猴的。' },
      { if: 'flag.x_rw_h_04', speaker: '泰伦', text: '脏活我替他们干了三十年。当两个月皇帝，过分吗？' },
      { if: 'flag.x_rw_h_04', speaker: '埃拉斯', text: '好玩吗？' },
      { if: 'flag.x_rw_h_04', speaker: '泰伦', text: '……冷。脸都冻在上面了。你怎么不早说？' },
      { if: "flag.x_rw_h_04 && origin == 'legion'", text: '阿拉什走过去，把他从雪里拎了起来：“你吃过我娘三碗饭，发过誓把我们两兄弟带回去。你当了皇帝，也还是个吃了饭不认账的。”泰伦张了张嘴，这次没有话说。' },
      { if: "flag.x_rw_h_04 && origin == 'xia' && party.yiqing", text: '易青说了一声对不住。两声脆响，泰伦的两只手腕都脱了臼。她替你爹拧的，拧完想了想，没有给他接上。' },
      { if: "flag.x_rw_h_04 && origin == 'river'", text: '守军里有不少榕湾渡附近的人。你说出那四十条船是谁凿的，几百张弩自己抬了起来，全对准了泰伦。你伸手把最前面那张压了下去：“他欠的，叫他活着还。”' },
      { if: 'flag.x_rw_h_04', text: '你捡起面具。很沉，里面有一股羊肉味。谁戴上它，谁就能再当一次贾赫，再叫十万人去死。现在它归你处置。' },
    ],
    choices: [
      {
        text: '一个人走上台，当着三万人叫他摘下来', tag: '胆大', if: '!flag.x_rw_h_04',
        result: [
          '你走上台阶，三万张弩跟着你走。你在他面前三步站住，伸出手：“拿来。”',
          { speaker: '泰伦', text: '你凭什么？你一个号！' },
          { speaker: '你', text: '凭你绑过我一次。松手，还是我替你摘？' },
        ],
        combat: STAGE_FIGHT,
      },
      {
        text: '在台下支起大锅煮豆子面，请守军一起吃，等他饿', if: '!flag.x_rw_h_04', once: true, effects: ['flag x_rw_h_04', 'rep legion +1'],
        result: [
          '五天的粮，你一锅全下了。香味飘了三天，三万人端着碗吃了你三天面。戴金面具的人站在台上咽口水，咽得台下都听得见，他不能摘，一摘就不是皇帝了。',
          '第三天半夜，有人溜到灶后面，手刚伸进锅里，你就点亮了灯。当年你也是这么在灶后面撞见假皇帝偷鸡腿的。泰伦把面具推在额头上，嘴边糊着豆渣，你身后站着三百个起夜的守军。',
          { speaker: '泰伦', text: '……有盐吗？' },
          '一架没打，人抓住了。粮也吃光了，后面两百里，全军饿着肚子过的雪山，走在最前面背人的就是那三万个守军。',
        ],
      },
      {
        text: '让埃拉斯上台，教他怎么当皇帝', if: '!flag.x_rw_h_04',
        result: [
          { speaker: '埃拉斯', text: '靴子要垫四指！手别抖！你这嗓子不行，再拖长一点！说“朕”！' },
          { speaker: '泰伦', text: '朕……' },
          { speaker: '埃拉斯', text: '没吃饭吗？' },
          '三万人先是愣住，后来笑得弩都端不稳了。泰伦一槊杆扫过去，扫断了埃拉斯两根肋骨，自己的面具也气歪了。埃拉斯躺在台阶上还在喊：“哎，这一下像皇帝！”',
        ],
        combat: { ...STAGE_FIGHT, beats: [{ when: 'round 1', text: ['三万人笑得弩都端不稳了。他的手抖得握不住槊。'], applyFoes: { cond: 'weakened', turns: 2 } }, ...STAGE_FIGHT.beats] },
      },
      {
        text: '喊：泰伦！你在我家吃过几碗饭？', tag: '军团', if: "!flag.x_rw_h_04 && origin == 'legion'", once: true, effects: ['flag x_rw_h_04', 'rep legion +1'],
        result: [
          '那年他来征兵，坐在你家桌边，吃着你娘盛的饭，发誓把两兄弟活着带回来。你跟他讨这笔账讨了十四年，他每次都嘴硬，都要回同一句话。',
          { speaker: '泰伦', text: '两碗！第三碗是锅巴！' },
          '喊完他自己愣住了。台下三万人也愣住了。',
          { speaker: '守军', text: '陛下……在他家吃过锅巴？' },
          '笑声从第一排炸到了山顶上。泰伦一把扯下面具，狠狠摔在雪里：“不当了！”',
        ],
      },
      {
        text: '学着皇帝的腔调，替他把话接下去', tag: '卖艺人', if: '!flag.x_rw_h_04 && is.performer', once: true, check: { skill: 'performance', dc: 16 },
        ok: {
          effects: ['flag x_rw_h_04', 'rep legion +1'],
          text: [
            '泰伦张开胳膊：“朕要带你们打回天楼……”你躲在人堆里，拿一模一样的腔调接了下去：“……打之前，朕先解个手。”',
            { speaker: '泰伦', text: '那不是朕说的！' },
            '“朕憋不住了。”“谁！谁在学我！”三万人笑得坐在了雪里。泰伦气得把面具往上一掀，瞪着眼睛满场找你，等他想起来自己脸上没东西了，已经晚了。',
          ],
        },
        fail: {
          text: ['你学得太像了。台下三万人齐刷刷朝你跪了下来：“陛下！”泰伦指着你尖叫：“他也是假的！”两边的人都糊涂了，他趁乱从台上跳下来，长槊直奔你的喉咙。'],
          combat: STAGE_FIGHT,
        },
      },
      {
        text: '叫面具自己开口说话', tag: '神', if: '!flag.x_rw_h_04 && is.god', once: true, effects: ['flag x_rw_h_04', 'rep legion +2'],
        result: [
          '你冲台上打了个响指。金面具的嘴动了，声音又响又委屈，满山都听得见：“我脸后面这个叫泰伦。他三天没洗脸了。放我下来。”',
          '泰伦两只手去捂面具的嘴，捂不住。它把他这三十年杀过谁、冒领过谁的功，一件一件往外倒。三万守军把弩放在了地上，听得连雪落在脖子里都忘了掸。',
        ],
      },
      {
        text: '把面具扔进台上那只火盆', if: 'flag.x_rw_h_04', goto: 'rw_h_05',
        result: [
          { if: 'visited.a2h_01', text: '就是这只火盆。十年前面具滚到你脚边，你把第一张扔了进去，拉着四十个人逃命，没跑出三里，台上又站起来一个贾赫。这次再也没有备用的了。' },
          { if: '!visited.a2h_01', text: '十年前，埃利扎尔就是在这座台上把面具从假皇帝脸上扯下来的。那天它被人戴了回去。今天没有人伸手了。' },
          '金子慢慢塌下去，先是鼻子，然后是嘴。泰伦跪在火盆旁边伸手去捞，烫得直叫，捞出来一根金条，形状像个问号。',
          ...TAIL_KEYS,
        ],
      },
      {
        text: '把面具给老锄', if: 'flag.x_rw_h_04', goto: 'rw_h_05',
        result: [
          '三万人屏住了气，等着看真皇帝戴上它。老锄翻过来看了看，走到路边舀了一瓢雪水，去浇他随身带的那袋豆种。水从两只眼睛里全漏光了。',
          { speaker: '老锄', text: '没用。' },
          '他把面具递给一个守军的小孩。那孩子拿它堆了个雪人，雪人戴着凤凰帝国的脸，在傲山上站到开春。',
          ...TAIL_KEYS,
        ],
      },
      {
        text: '扣回泰伦头上，叫他戴着它给十万人煮饭', if: 'flag.x_rw_h_04', goto: 'rw_h_05',
        result: [
          { speaker: '你', text: '你想当皇帝，那就当。从这里到千爪林，十万人一天两顿，陛下亲自煮。' },
          '从此每到开饭，队伍里就有人冲他喊：“陛下，加勺盐！”“陛下，糊了！”他气得发抖，勺子可一下都没停。走到第十天，他煮的面居然好吃了，他自己躲在面具里偷偷高兴，让你看见了。',
          ...TAIL_KEYS,
        ],
      },
    ],
  },

  rw_h_05: {
    id: 'rw_h_05', title: '谁当皇帝', art: 'ev_diverse_court',
    loc: '洛德康 · 大殿', date: '1097年春',
    first: ['rest short', 'codex lot_dekkhang_ring', 'codex baihon_xinh', 'quest q_h stage 20'],
    text: [
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', text: '三百把刀同时出了鞘，喊的是同一句话：“请大殿下登基！”' },
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', text: '宫门只隔着一层木板。门外是皇帝的三百个亲卫，门里是你，柱营，一把空了三个月的皇座，还有戴着铐子的贾埃雷尔。' },
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', text: '埃利扎尔已经走到了皇座旁边，手放在椅背上，一直在抖。这把椅子他想了四十年。' },
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', speaker: '埃利扎尔', text: '听见没有，哥？又是喊你。从小到大，全是喊你。' },
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', speaker: '亲卫队长', text: '大殿下！您咳嗽一声，里面的人我们全宰了，一个不留！' },
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', text: '贾埃雷尔杀了{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}个人，就为了不让兄弟两个打起来，不让帝国打内战。现在那场内战就站在门外，打不打，全看他咳不咳嗽这一声。' },
      { if: '!flag.x_rw_h_05 && !flag.jae_dead', text: '椅子离他十步。他盯着椅子，一句话都不说。' },

      { if: '!flag.x_rw_h_05 && flag.jae_dead', text: '三百把刀同时出了鞘，领头的亲卫队长捧着一件血衣：“拿埃利扎尔的命来抵！”' },
      { if: '!flag.x_rw_h_05 && flag.jae_dead', text: '血衣是贾埃雷尔的。你在天楼的桥上杀了他，消息走了三个月，传到洛德康就变了样：二皇子为了抢皇位，杀了自己的亲哥哥。' },
      { if: '!flag.x_rw_h_05 && flag.jae_dead', text: '埃利扎尔站在空皇座旁边，手放在椅背上，一直在抖。这把椅子他想了四十年。' },
      { if: '!flag.x_rw_h_05 && flag.jae_dead', speaker: '埃利扎尔', text: '他们喊的还是他。他都死了，喊的还是他。' },
      { if: '!flag.x_rw_h_05 && flag.jae_dead', text: '宫门只隔着一层木板，门闩已经裂了。外面是三百个亲卫，城里还有四千个，今天门口要是见了血，明天全城选边，后天就是贾埃雷尔最怕的那场内战。' },
      { if: '!flag.x_rw_h_05 && flag.jae_dead', text: '柱营的人看着你。砍断门闩的斧子声，一下比一下近。' },

      { if: 'flag.x_rw_h_05', text: '三百把刀躺在台阶上，没有人要了。大殿里只剩下一把空椅子，和一屋子盯着它的人。' },
      { if: 'flag.x_rw_h_05', text: '老锄走进来，看都没看椅子，先把上面的绣花垫子抽走了：“拔草，垫膝盖。”' },
      { if: 'flag.x_rw_h_05', speaker: '埃拉斯', text: '也别看我。我坐了二十七年，又硬又凉，还硌屁股。' },
      { if: 'flag.x_rw_h_05 && flag.eli_ok', text: '埃利扎尔把手从椅背上拿开了：“我想了四十年。原来我就想听人说一句，我没疯。你说过了。”' },
      { if: 'flag.x_rw_h_05 && !flag.eli_ok', text: '埃利扎尔的手还按在椅背上：“我想坐。可我一坐上去，他们是不是又要说我疯了？”' },
      { if: 'flag.x_rw_h_05 && !flag.jae_dead', speaker: '贾埃雷尔', text: '总得有个人管事。没有人管，明年春天就打。' },
      { if: "flag.x_rw_h_05 && origin == 'legion'", text: '泰伦蹲在殿门口，问你他现在算什么。你说算欠债的。他想了想：“行。那我得多活几年。”' },
      { if: 'flag.x_rw_h_05 && party.varuna', text: '伐鲁纳扶了扶眼镜，小声问那间学堂还算不算数。你叫他自己去宫里挑一间房子。他挑了最大的那间，是放皇冠的。' },
      { if: 'flag.x_rw_h_05', text: '所有人都看着你。十四年前你在柱营，吃饭排最后，连凳子都轮不上坐。现在凤凰帝国的皇座给谁，你说了算。' },
    ],
    choices: [
      {
        text: '打开贾埃雷尔的铐子，推他出门，由他自己说', if: '!flag.x_rw_h_05 && !flag.jae_dead', once: true, effects: ['flag x_rw_h_05'],
        result: [
          '埃利扎尔骂你疯了。你打开铐子，拉开宫门，把贾埃雷尔推了出去。三百个亲卫跪了下来，刀尖冲地，只等他开口。',
          '他站在台阶上，看了他们很久，声音还是那么轻。',
          { speaker: '贾埃雷尔', text: '我杀了{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}个人，就为了没有今天这一场。你们敢？' },
          '第一把刀掉在台阶上，叮叮当当滚到了底。然后是三百把。他转身走回门里，把两只手伸到你面前。',
          { speaker: '贾埃雷尔', text: '快铐上。我刚才真想咳嗽。' },
        ],
      },
      {
        text: '不信他，关上大门，自己站出去', tag: '胆大', if: '!flag.x_rw_h_05 && !flag.jae_dead', once: true, effects: ['flag x_rw_h_05', 'hp -6'],
        result: [
          '你把门在身后带上，一个人对着三百把刀。',
          { speaker: '你', text: '他在里面还债，欠了{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}条命。谁想替他还，进来报名。' },
          '没有人报名。有个胆大的冲上来，一刀砍在你胳膊上，血顺着手指往下滴。你没有还手，也没有让开。第二刀举起来的时候，门里面传来一声喊，声音不高，三百个人都听见了。',
          { speaker: '贾埃雷尔', text: '都放下。' },
          '他隔着门板又说了一句，是对你说的：“你流血了没有？叫人包一下。”',
        ],
      },
      {
        text: '带柱营堵在宫门口', if: '!flag.x_rw_h_05 && flag.jae_dead',
        result: '门闩断了。大门轰地撞开，春天的太阳照进来，照着三百把刀。你和柱营两百多人肩膀挨着肩膀，把门洞堵得严严实实。十四年来，你们一直是冲在最前面替别人送死的，今天是第一次替自己拦门。',
        combat: PALACE_FIGHT,
      },
      {
        text: '扶埃利扎尔坐下', if: 'flag.x_rw_h_05', goto: 'rw_h_06', effects: ['flag h_throne_eli'],
        result: [
          '你把他按在了椅子上。他坐得笔直，两只手不知道往哪里放，满殿的人都等着新皇帝的第一道旨。他憋了半天。',
          { speaker: '埃利扎尔', text: '谁再说我疯，得当面给我讲个笑话。不好笑的，罚去修桥。' },
          '{?flag.h_ship_forty:罗莎|有个大胆的兵}在人堆里喊了一个，说有个皇帝想吃羊腿，得先问面具同不同意。埃利扎尔笑了起来，只有半边脸动。满殿的人都跟着笑，这次没有一个人是在笑他。',
          ...TAIL_TAKEN,
        ],
      },
      {
        text: '放一条板凳，叫贾埃雷尔坐：你只管还债', if: 'flag.x_rw_h_05 && !flag.jae_dead', goto: 'rw_h_06', effects: ['flag h_throne_jae'],
        result: [
          '皇座空着，旁边放了一条厨房里搬来的板凳。你说：你不管兵，不管税，只管还债，一家一家还，还不完不许站起来。',
          '贾埃雷尔坐了下来，板凳矮，他的膝盖顶着胸口。他嘴唇动了很久，在算数。他算了二十七年的账，这是第一次算对了。',
          { speaker: '贾埃雷尔', text: '{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}家，一年走一百家，我得走到走不动。' },
          { speaker: '老锄', text: '我陪你走。' },
          ...TAIL_TAKEN,
        ],
      },
      {
        text: '宣布没有皇帝了，各城管各城的', if: 'flag.x_rw_h_05', goto: 'rw_h_06', effects: ['flag h_throne_none'],
        result: [
          '你说完，殿里吵了整整一个下午。四十一座城的使者先是不信，后来抢着问税还交不交，最后抱在一起哭，哭完发现还没到饭点。',
          '椅子没有地方放，你叫人抬到洛德康的擂台旁边，给卖羊肉面的埃拉斯当凳子。他坐上去颠了颠：“硬。凉。我就说吧。”一碗面卖三个钱，坐过皇座的那碗卖五个。',
          ...TAIL_TAKEN,
        ],
      },
      {
        text: '自己坐上去，当一天皇帝，只下一道旨', if: 'flag.x_rw_h_05', goto: 'rw_h_06', effects: ['flag h_throne_none', 'rep crown +2'],
        result: [
          '你坐了上去。满殿的人哗啦啦跪了一地，连埃拉斯都跪得很熟练。你只说了一句话。',
          { speaker: '你', text: '打下来的城，还给人家。永远不许再打第二遍。' },
          '史官写完，等着第二道。没有第二道了。你坐到天黑，屁股硌得生疼，自己站起来走了，椅子送给了摆面摊的埃拉斯。史书上，你是凤凰帝国在位最短的皇帝，也是下旨最少的一个。',
          ...TAIL_TAKEN,
        ],
      },
    ],
  },

  rw_h_06: {
    id: 'rw_h_06', title: '闩在你手里', art: 'ev_treasure_fleet_ship',
    loc: '千爪林 · 豆坡村外的水塘', date: '1097年夏',
    first: ['codex velis', 'codex varuna', 'quest q_h stage 21'],
    text: [
      '“他在那条船里。”{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}把一根铁撬塞进你手里，“闩在外面，塞子我拔了。跟他对我们干的一样。”',
      '水塘中间，一条旧渡船正在往下沉。岸上站着六十三个人，家里人全是照着贾埃雷尔那张单子杀的，谁也不说话，就等着看它沉。老锄也站在岸上，手里攥着锄头。你看他，他把脸转了过去：“别问我。”',
      '你蹚着水爬上船，蹲在舱盖上。水已经漫过了船帮。',

      { if: '!flag.rw_jae_bridge', text: '下面的人敲了三下舱盖，声音不大。贾埃雷尔敲门，从来只敲三下。你以为他要求饶。' },
      { if: '!flag.rw_jae_bridge', speaker: '贾埃雷尔', text: '是你啊。来得正好，我这里有一包油纸，{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}个人埋在哪里，全写着。先拿出去，别泡坏了。' },
      { if: '!flag.rw_jae_bridge', speaker: '你', text: '你呢？' },
      { if: '!flag.rw_jae_bridge', speaker: '贾埃雷尔', text: '人不用管。' },
      { if: '!flag.rw_jae_bridge', text: '一个油纸包从板缝里一点一点塞了出来。你把它扔到岸上，{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}接住了。他不识字，把最上面一张递给会念的人，手一直在抖。' },
      { if: '!flag.rw_jae_bridge && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty)', text: '“你给看看，有没有我老婆。”有。“阿桂，三十四岁，卖醋的。江心，第二道弯往下四十步，水深三丈。”后面还有一行小字：“她怕黑。捞的时候，带一盏灯。”' },
      { if: '!flag.rw_jae_bridge && flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty', text: '“你给看看，有没有我爹。”有。“老余，六十一岁，撑船的。渡口下游第三道弯，柳树根下面。”后面还有一行小字：“他腿不好。抬的时候慢一点。”' },
      { if: '!flag.rw_jae_bridge', text: '念的人念不下去了。水又涨了一拃，已经到了他的下巴，他说话都带着水声。他一死，剩下那些没写完的，再也没有人知道。' },

      { if: 'flag.rw_jae_bridge', text: '贾埃雷尔死在了天楼的桥上，他们把替他动手的人抓了来。舱盖砸得咚咚响，里面的人从头喊到尾。' },
      { if: 'flag.rw_jae_bridge', speaker: '泰伦', text: '三百一十三！开开！将就一下！水到我脖子了！' },
      { if: 'flag.rw_jae_bridge', speaker: '泰伦', text: '我有用！人埋在哪里，我背得出来！贾埃雷尔那张单子，我全背得出来！' },
      { if: 'flag.rw_jae_bridge', text: '他真的背了起来，一个一个往外喊，喊得又急又破。岸上的人慢慢围到了水边。有人听见了自己爹的名字，有人听见了埋人的那棵树。' },
      { if: 'flag.rw_jae_bridge && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty)', text: '“卖醋的阿桂！江心第二道弯往下四十步！那条船是我的船工沉的，他们回来跟我说过！”{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}一下子跪在了水里。阿桂是他老婆。' },
      { if: 'flag.rw_jae_bridge && flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty', text: '“撑船的老余！渡口下游第三道弯，柳树根下面！”{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}一下子跪在了水里。老余是他爹。' },
      { if: 'flag.rw_jae_bridge', text: '他才背了两百多个，水已经灌进了嘴里。他一死，剩下的再也没有人知道埋在哪里。' },

      '岸上六十三双眼睛看着你手里的铁撬。',
    ],
    choices: [
      {
        text: '撬开闩，把他拽出来', tag: '胆大', check: { skill: 'athletics', dc: 17 },
        ok: {
          goto: 'rw_h_06b',
          text: [
            '那年在江心，你手里也是这么一根铁撬。你知道往哪里别，一下，两下，闩崩飞了。船在你脚下翻了个身沉下去，你一只手拎着他的领子，游回了岸边。',
            { if: '!flag.rw_jae_bridge', text: '贾埃雷尔趴在泥里咳了半天，抬起头，问的第一句话是：“从哪一家开始？”' },
            { if: '!flag.rw_jae_bridge', text: '{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}站了很久，把他从地上拽了起来：“我家。”' },
            { if: 'flag.rw_jae_bridge', text: '泰伦趴在泥里咳了半天，还在往外背，停不下来。{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}蹲在他旁边，把一碗水推了过去：“慢点背。从头背。”' },
          ],
        },
        fail: {
          effects: ['hp -10'], goto: 'rw_h_06b',
          text: [
            '铁撬刚插进去，船先沉了。你憋着一口气跟下去，在水下面一寸一寸地撬，胸口像要炸开。',
            '闩开的时候你已经看不见东西了。有只手从舱里伸出来，抓住你，两条腿一蹬，把你顶出了水面。你们俩趴在岸上，吐了一肚子泥水。',
            { if: '!flag.rw_jae_bridge', text: '贾埃雷尔缓过气来，先摸了摸你还有没有鼻息，然后抬起头，问那六十三个人：“从哪一家开始？”' },
            { if: 'flag.rw_jae_bridge', speaker: '泰伦', text: '救你上来，算不算……抵一条？' },
          ],
        },
      },
      {
        text: '一脚踹在闩根上：这种闩我会拆', tag: '渡口', if: "origin == 'river'", goto: 'rw_h_06b',
        result: [
          '四十条船，都是用这样的闩闷死的。这些年你把它在脑子里拆过一千遍，知道它最吃不住劲的是哪一寸。一脚下去，闩断成两截。',
          { speaker: '你', text: '我们榕湾渡的人造船，闩往后都装在里面。' },
          { if: '!flag.rw_jae_bridge', text: '贾埃雷尔从舱里爬出来，浑身往下淌水。他把断掉的闩捡起来看了看，抱在怀里，朝那六十三个人跪了下去：“从哪一家开始？”' },
          { if: 'flag.rw_jae_bridge', text: '泰伦从舱里滚出来，抱着你的腿不撒手，嘴里还在背：“榕湾渡，阿水家……榕湾渡，老阿伯……”那四十家，他以前说记不住，这次一家都没落下。' },
        ],
      },
      {
        text: '把铁撬还给那个男人：你家的仇，你定', goto: 'rw_h_06b', effects: ['rep commons +1'],
        result: [
          '他攥着铁撬站在水边。水没过了舱盖。水面上冒了一串泡。',
          { if: '!(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty)', speaker: '死了老婆的男人', text: '……混账东西。' },
          { if: 'flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty', speaker: '死了爹的船户', text: '……混账东西。' },
          '他把铁撬咬在嘴里，一头扎了下去。他把人拖上岸，先揍了一顿，揍得自己手都破了，揍完一屁股坐在地上，哭得像个孩子。',
          { if: '!(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty)', speaker: '死了老婆的男人', text: '她怕黑。我不能把人关在黑地里。她会骂我的。' },
          { if: 'flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty', speaker: '死了爹的船户', text: '我爹撑了一辈子船，没看着人淹死过。他会拿桨抽我的。' },
        ],
      },
      {
        text: '隔着舱板问他：他们死的时候，你听见了什么', goto: 'rw_h_06b',
        result: [
          { if: '!flag.rw_jae_bridge && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty)', text: '里面静了一会儿。“有人在唱歌，前一天刚成亲的那一对。后来不唱了。”他说，“我每天夜里都听见。有时候我跟着唱，后面的词我不会。”' },
          { if: '!flag.rw_jae_bridge && flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty', text: '里面静了一会儿。“榕湾渡沉船那夜，有个老头在骂人，骂得很大声，骂到水进了嘴里。”他说，“我每天夜里都听见他骂我。我起来给他回话。”' },
          { if: 'flag.rw_jae_bridge', text: '“你爹娘的名字！”泰伦在里面喊，“他们死以前都喊爹娘的名字！我每天夜里都听见！你满意了吧！开不开！”' },
          { if: 'flag.h_ship_wounded && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty) && !flag.rw_jae_bridge', text: '岸上，从那条船里活着出来的新娘先哭了。她隔着水，把后面的词唱完了。' },
          '岸上有人往水里走了一步。又有人走了一步。最后六十三个人全下了水，把那条船连人带泥，一起抬上了岸。',
        ],
      },
      {
        text: '不开，站在那里等', goto: 'rw_h_06b', effects: [{ if: 'flag.jae_dead', then: ['flag teren_dead'], else: ['flag jae_dead'] }],
        result: [
          { if: '!flag.rw_jae_bridge', text: '你坐在船舷上，把铁撬横在膝盖上。水没过舱盖的时候，下面又敲了三下。声音不大。' },
          { if: 'flag.rw_jae_bridge', text: '你坐在船舷上，把铁撬横在膝盖上。下面还在背名字，越背越快，背到半个名字，停了。' },
          { text: '然后没有了。', cls: 'blow' },
          '六十三个人站到船完全看不见，才一个一个散了。有人走的时候朝你低了低头，{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}把那根铁撬要了回去，说要拿回家挂在墙上。',
          { if: '!flag.rw_jae_bridge', text: '老锄自己下了水，把船拖上岸，给儿子盖上一床白布，在旁边坐到天亮。他没有怪你。天亮以后，他跟你要了一碗水喝。' },
          { if: 'flag.rw_jae_bridge', text: '埃拉斯把泰伦埋在了路边，插了块木头，想了半天，写了三个字：将就了。' },
        ],
      },
    ],
  },

  rw_h_06b: {
    id: 'rw_h_06b', title: '全村人都不说话', art: 'ev_elephants_and_peasants',
    loc: '千爪林 · 豆坡村', date: '1097年夏，第二天',
    text: [
      '你一脚踏进豆坡村，全村两百多口人忽然都不说话了。',
      '树下的老头闭了嘴，井边洗衣服的女人停了手，所有人都站在原地看着你。你后背一凉，手按上了刀。',
      '这个村子一不说话，就要出事。第一次，他们瞒着你，种豆的老锄就是真皇帝。第二次，泰伦来烧村。你飞快地扫了一眼屋顶，墙角，草垛，哪里都没有人影。',
      { speaker: '你', text: '谁来了？说话！' },
      '没有人应。最老的婆婆抿着嘴，憋得脸通红。',
      '一个小孩先憋不住了，噗的一声笑了出来。',
      { text: '全村人让开了一条路。', cls: 'blow' },
      '后面是一长桌饭，从村头一直摆到村尾。豆腐，豆花，豆饼，豆子炖肉，没有一样不是豆子。柱营的人已经坐下了，正拿筷子敲着碗喊你的名字。',
      { speaker: '豆坡村的婆婆', text: '让你吓我们那么多次！也叫你吓一次！' },
      { if: "origin == 'legion'", text: '阿拉什坐在桌边，手里是从{?flag.rw_jae_bridge:泰伦嘴里抄下来的那本名册|油纸包里翻出来的那一页}，上面写着第九队，一百个人。他握着炭笔，把还活着的几个一个一个划掉。划到自己，他停了一下，划得特别重，笔都断了。“小子，咱们俩都不在上面了。明天回家，娘的饭该凉了。”' },
      { if: "origin == 'xia'", text: '老锄从你手里要走了那块写着“逃兵”的木牌，蹲在灶前，亲手塞进火里，看着它烧完。“不是逃兵。”他说。{?party.velis:维利斯在旁边哭得端不住碗。当年那副旧担架，他昨夜铺在你爹坟前，坐了一宿。|锅里的水正好开了。}' },
      { if: "origin == 'river'", text: '老锄眯着眼睛，捏着一根针，把两颗金扣子缝在你的衣襟上，一颗是你母亲留下的，一颗是他自己的。“她划船，稳。”没牙的老船主阿努查拿着{?flag.rw_jae_bridge:泰伦背出来的名册|那包油纸}，把榕湾渡四十条船从头点到尾：“齐了。都有地方烧香了。”' },
      { if: '!flag.jae_dead', text: '贾埃雷尔戴着铐子站在村口，没有进来。没有人叫他，也没有人赶他。' },
      '老锄没有坐桌子。他蹲在桌子尽头的豆子地里，背对着你们。',
    ],
    choices: [
      {
        text: '端一碗饭，走到地里给老锄', goto: 'rw_h_end',
        result: [
          '你端着碗往地里走，一只脚刚抬过田埂。',
          { speaker: '老锄', text: '别踩。刚出苗。' },
          '他头都没回。你一只脚悬在半空，端着一碗豆子炖肉，晃了半天，最后跟他一起蹲在田埂上，把那碗饭分着吃了。他吃得很快，吃完把碗还给你，说了一句他这辈子最长的话：“明年你来，地里给你留一垄。”',
        ],
      },
      {
        text: '在桌角给贾埃雷尔摆一副碗筷', tag: '胆大', if: '!flag.jae_dead', goto: 'rw_h_end', effects: ['rep commons -1', 'rep crown +1'],
        result: [
          '碗放在桌上的那一声，整条桌子都静了。六十三个人停了筷子，有人站起来就走。',
          '最老的婆婆盯着那只碗看了很久，然后伸手，把它往最远的桌角推，推到桌子边沿，差一点就掉下去。',
          { speaker: '豆坡村的婆婆', text: '坐那里。离我远点。吃饱了，明天好走路。' },
          '贾埃雷尔坐了下来，端着碗，半天没有动筷子。他面前那碗豆花，慢慢漫了出来。你看了一会儿才看见，是他的眼泪掉进去了。',
        ],
      },
      {
        text: '拉希兰坐到身边，问她海图上那座岛还在不在', if: 'flag.siran_love', goto: 'rw_h_end', effects: ['approval siran +2'],
        result: [
          '希兰光着脚踩在你的靴面上，从怀里掏出一块羊皮。海上有座没名字的小岛，旁边写着你的名字，墨都磨花了。',
          { speaker: '希兰', text: '我画了八年图，就这一处没让别人抄。左边深，右边浅，中间能停一条船。你敢不敢去？' },
          '你还没答，她已经在你脸上亲了一口，牙缝漏着风，亲得全村人一起敲碗。',
        ],
      },
      {
        text: '抓住易青的手腕，抢先说一声：对不住了', if: 'flag.yiqing_love', goto: 'rw_h_end', effects: ['approval yiqing +2'],
        result: [
          '易青吓了一跳，另一只手已经摆好了架势。这句话向来是她说，说完就是骨头响。',
          { speaker: '易青', text: '你、你对不住我什么？' },
          { speaker: '你', text: '往后几十年，都得麻烦你了。' },
          '她的脸从脖子一直红到耳朵尖，一巴掌拍在你背上，拍得你把豆花喷了维利斯一身。“对不住！”她喊完，抱着你的胳膊不撒手了。',
        ],
      },
      {
        text: '坐下来，先吃三碗', goto: 'rw_h_end',
        result: [
          '你在柱营十四年，领饭永远排在最后，锅里剩什么吃什么。今天全桌的人都等着你先动筷子，你端起碗，忽然鼻子一酸，赶紧拿碗挡住了脸。',
          { if: 'flag.h_ship_forty', speaker: '老哈桑', text: '哭什么？快吃！你吃完了我才好骂你欠我的！' },
          { if: '!flag.h_ship_forty', speaker: '柱营的大嗓门', text: '三百一十三号先吃！吃！谁敢抢我剁谁的手！' },
          '第一碗你没尝出味道，第二碗咸了，第三碗的时候，满桌的人已经开始抢锅底。',
        ],
      },
    ],
  },

  rw_h_end: {
    id: 'rw_h_end', title: '够了', art: 'ev_elephants_and_peasants',
    loc: '豆坡村 · 洛德康', date: '1097年以后',
    first: [
      'quest q_h done',
      'quest q_life done',
      { if: "origin == 'legion'", then: ['quest q_legion done'] },
      { if: "origin == 'xia'", then: ['quest q_xia done'] },
      { if: "origin == 'river'", then: ['quest q_river done'] },
      'codex free_crossing',
      'codex rewritten_victory',
    ],
    enter: ['flag rw_won', 'flag rw_h_won', 'flag know_chu'],
    text: [
      '从1038年打到1096年的东征，停在天楼城外一片沙洲上。天楼没有丢，城里的十二万人搬回自己家，锅还在灶上。凤凰帝国从来没有在东海边盖过宫殿，四十一座城的钥匙，都挂在自己人的墙上。',
      '史官跑来问你：“陛下那天一共说了几句？”你说两句。第一句是够了，第二句是别踩豆子。史官想了想，把第二句也写进去了。',
      { if: 'flag.h_throne_eli', text: '洛德康的皇座上坐着埃利扎尔。他早上审案子，下午听笑话。再没有人说他疯，有几个大臣倒是让他的笑话逼得快疯了。' },
      { if: 'flag.h_throne_jae && !flag.jae_dead', text: '洛德康的皇座一直空着，旁边的板凳上坐着贾埃雷尔。来告状的人都看得见他身后那面墙，写满了名字，还一家，划一个。' },
      { if: 'flag.h_throne_jae && flag.jae_dead', text: '洛德康的皇座一直空着。旁边那条板凳，如今坐着芦苇荡来的{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}。谁想打仗，得先坐到他对面，听他说说家里的事。' },
      { if: 'flag.h_throne_none', text: '洛德康没有皇帝了。皇座摆在擂台旁边，谁吃面谁坐。前几年还有人想抢，坐过一次，都嫌硌屁股。' },
      { if: '!flag.jae_dead', text: '贾埃雷尔背着那包油纸，一家一家去送信。每到一家，他敲三下门。开门的人有的打他，有的骂他，有一个老太太给了他一碗水。{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}家，他走了四十年。' },
      { if: 'flag.jae_dead && !flag.rw_jae_bridge', text: '贾埃雷尔的坟在豆子地旁边，老锄每年给它换一床新白布。那包油纸由{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:死了爹的船户|死了老婆的男人}接着往下送，每到一家，也敲三下门。' },
      { if: 'flag.rw_jae_bridge', text: '贾埃雷尔的坟在豆子地旁边，老锄每年给它换一床新白布。那些名字和埋人的地方，{?flag.teren_dead:从泰伦那里只问出两百多个，剩下的，大家拿着铁锹自己去找|泰伦背，伐鲁纳写，写成了厚厚一本，抄了{?flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}份，一家送一份}。' },
      '老锄和埃拉斯在豆坡村口开了个豆面摊，真皇帝种豆，假皇帝下面。一个一天说不了十个字，一个从早说到晚。拴驴的桩子，就是当年绑你的那根铜柱。',
      '有一天来了个说话像喊的女人，十根手指全是黑的。娜赫拉坐下来算了一下午，把笔一摔：“三万条命的黑锅，十四年，三百条烂命，怎么算你都该死了！我算了四遍！”你给她添了一勺豆子。她吃着吃着哭了，哭得比说话还响。',
      { if: 'party.velis', text: '维利斯还背着那副担架，见一个抬一个。千爪林谁家有人病得走不动，在路口喊一声，他就来，从来没有再扔下过谁。' },
      { if: 'party.siran && flag.siran_love', text: '你和希兰在那座小岛上盖了间屋子，门朝着海。她还是不穿鞋，你的靴面上永远有两个湿脚印。' },
      { if: 'party.siran && !flag.siran_love', text: '希兰的海图抄了三百份，谁要都给。她在每份的角上都写了一行小字：上船以前，先看看闩装在哪一面。' },
      { if: 'party.yiqing && flag.yiqing_love', text: '易青跟你成亲那天，对着满院子客人说了三遍对不住。喜酒喝到一半，她给两个打架的客人各接上了一条胳膊。' },
      { if: 'party.yiqing && !flag.yiqing_love', text: '易青回了溪梁院。掌院宁照问她，1084年是谁说漏了嘴。她说是我。掌院说我早知道了，去把地扫了。' },
      { if: 'party.varuna', text: '伐鲁纳的学堂开在宫里放皇冠的那间屋子，第一天来了两百个孩子，有虎人，有烟州人，有大头兵的儿子。他说一点都不累，尾巴抽了一下。' },
      { if: "origin == 'legion'", text: '你和阿拉什一起回了家。娘站在院子里看了你们很久，先打了大的，再打小的：“谁叫你们这么晚！”桌上两只碗，都是热的。' },
      { if: "origin == 'xia'", text: '你扫了十三年的那座坟，碑上刻了你父亲的名字。溪梁院新收了一百多个徒弟，每天抢着去扫，你想扫一次还得排队。' },
      { if: "origin == 'river'", text: '榕湾渡第一次在夜里点了灯。你带着徒弟造船，舱盖的闩一律装在里面。有人问为什么，你叫他先进去，把盖子合上，自己想。' },
      { if: 'is.longlived', text: '你活得比他们都长。1127年，老锄学会了包饺子，包得很难看，你一口气吃了四十个。那一年东洲什么大事都没有发生。' },
      { if: '!is.longlived', text: '1127年，东洲什么大事都没有发生。那一年老锄学会了包饺子，包得很难看，托人给你捎来一篮子，全散了，煮成一锅汤，你喝得干干净净。' },
      '你从船上回来，把那只锅盖从桅杆上摘下来，上面数得清的箭坑有六十一个。你把它盖回豆坡村的大锅上，严丝合缝。',
      '锅里的水开了。',
    ],
    ending: 'enough',
  },

  gd_h_01: {
    id: 'gd_h_01', title: '两边都在向你祷告', chapter: '神 · 这回是真的', art: 'ev_big_star_in_sky',
    loc: '两边军队中间', date: '那一天',
    first: ['level 10', 'codex sun_cult', 'quest q_h start'],
    text: [
      { if: '!is.god', text: '你站在两边军队中间，手心里的光闪了两下，灭了。没有人朝你跪下来，头顶的太阳也不听你的。一支箭贴着你的耳朵飞了过去，你还是个凡人。' },

      { if: 'is.god && !flag.gd_from_a1 && !flag.gd_from_a2', text: '十万个人在求你让他们赢，十二万个人在求你别让他们死，喊的是同一个名字，你的名字。' },
      { if: 'is.god && flag.gd_from_a1', text: '台东边，军团在求你让他们赢。台西边，仙界的弩手在求你别让他们死。喊的是同一个名字，你的名字。你站在傲山的受降台上，皇帝那张金面具就掉在你脚边。' },
      { if: 'is.god && flag.gd_from_a2', text: '南岸的军团在求你让他们赢，北岸江右的弩手在求你别让他们死，喊的是同一个名字，你的名字。你一步从雾洲跨到了战场当中，千爪林的豆子地里，老锄慢慢直起了腰。' },
      { if: "is.god && origin == 'legion'", text: '几万个声音里，有一个你听得最清楚。两千里外，你娘在灶台边合着两只手：“我就两个儿子。不管谁赢，叫他们回来吃饭。”' },
      { if: "is.god && origin == 'xia'", text: '几万个声音里，有一个你听得最清楚。溪梁院的掌院宁照在扫坟，一边扫一边念叨：“你要真成了神，先下来把地扫了。今天该你。”' },
      { if: "is.god && origin == 'river'", text: '几万个声音里，有一片你听得最清楚，从河底传上来，是榕湾渡沉掉的那四十条船。他们不求你报仇，他们问：“孩子，还有船吗？我们想回家。”' },
      { if: 'is.god && flag.gd_from_f', text: '正午的天黑刚过去，太阳正露出一条亮边，两边的人都等着天亮好动手。' },
      { if: 'is.god && flag.gd_from_a3', text: '十月三十一日的早晨，太阳挂得好好的。桥才铺了一半，桥上全是跑到一半的人。' },
      { if: 'is.god && !flag.gd_from_f && !flag.gd_from_a3', text: '晴天，太阳正好挂在头顶上，连一片云都没有。' },
      { if: 'is.god', text: '贾埃雷尔从军阵里走了出来。别人都在往后退，只有他往前走，白手套干干净净的。' },
      { if: 'is.god', speaker: '贾埃雷尔', text: '不管你是什么，太阳在我们旗子上。请让开。' },
      { if: 'is.god', text: '他身后的军团一齐拔出了刀，声音像铁皮房顶上落了一场冰雹。对面，弩弦一排一排地绷紧。' },
      { if: 'is.god && !flag.gd_from_a1 && !flag.gd_from_a2', text: '你要是不管，今天天黑以前，这里得死二十万人。' },
      { if: 'is.god && (flag.gd_from_a1 || flag.gd_from_a2)', text: '你要是不管，今天天黑以前，这里得死几万人。' },
      { if: 'is.god', text: '两边都伸长了脖子等着，看神站到哪一边去。' },
      { if: 'is.god && party.yiqing', speaker: '易青', text: '你、你要干什么？你先跟我说一声！' },
    ],
    choices: [
      { text: '手里的光灭了，你退了回去', if: '!is.god && flag.gd_from_a2', goto: 'a3h_01', result: '你趁还没有人看见，退进了人堆里。' },
      { text: '手里的光灭了，你退了回去', if: '!is.god && flag.gd_from_a3 && !flag.gd_from_a2', goto: 'f_h_01', result: '你趁还没有人看见，退进了人堆里。' },
      { text: '手里的光灭了，你退了回去', if: '!is.god && flag.gd_from_f && !flag.gd_from_a2 && !flag.gd_from_a3', goto: 'f_h_04', result: '你趁还没有人看见，退进了人堆里。' },
      { text: '手里的光灭了，你退了回去', if: '!is.god && !flag.gd_from_a2 && !flag.gd_from_a3 && !flag.gd_from_f', goto: 'end_owed', result: '你趁还没有人看见，退进了人堆里。' },
      {
        text: '抬起手，把太阳关了', if: 'is.god', goto: 'gd_h_02',
        result: [
          { if: '!flag.gd_from_f', text: '你抬起一只手，往下一压。太阳灭了，跟吹灭一盏灯一样快。' },
          { if: 'flag.gd_from_f', text: '你抬起一只手，把太阳刚露出来的那条亮边又按了回去。天重新黑透了。' },
          '黑地里，两边的喊声像被一刀切断了。有匹马打了个响鼻，吓趴下一整排人。',
          ...TAIL_DARK,
        ],
      },
      {
        text: '先给一次机会：谁先放下刀，我就帮谁', if: 'is.god', goto: 'gd_h_02',
        result: [
          '两边几万根手指头一起指着对面，喊的是同一句话：“他们先！”',
          '你数到十。有个伙夫把菜刀放下了，看看左右，又悄悄捡了起来。',
          { speaker: '你', text: '那都别看了。' },
          '你抬手往下一压，太阳灭了。',
          ...TAIL_DARK,
        ],
      },
      {
        text: '问贾埃雷尔：你说太阳在谁的旗子上？', if: 'is.god', goto: 'gd_h_02', effects: ['rep crown -1'],
        result: [
          '贾埃雷尔抬起手，指着头顶那面金太阳旗。',
          { speaker: '贾埃雷尔', text: '在我们……' },
          '太阳灭了。他的手还举着，可是连他自己都看不见了。这个一辈子什么都算得准的人，在黑地里轻轻“咦”了一声。',
          ...TAIL_DARK,
        ],
      },
      {
        text: '把两边的刀都变成热包子', tag: '胆大', if: 'is.god', goto: 'gd_h_02', effects: ['rep commons +1'],
        result: [
          '几万个拔刀的人手里一软，低头一看，是个热包子。有人烫得左手倒右手，有人已经咬了一口：“猪肉的！”',
          '安静了不到十个数。前排一个军官把包子往地上一摔，赤手空拳扑过了河，两边的人马上用拳头打成了一团。',
          { speaker: '你', text: '行。那都别看了。' },
          '你抬手往下一压，太阳灭了。',
          ...TAIL_DARK,
        ],
      },
    ],
  },

  gd_h_02: {
    id: 'gd_h_02', title: '求你点亮', art: 'ev_looming_death',
    loc: '两边军队中间，全黑', date: '同一天，没有太阳',
    first: ['codex elas', 'codex first_dark'],
    text: [
      '“陛下！把太阳叫回来！”满营的人在黑地里喊，喊得嗓子都破了，“您叫回来过！您再叫一次！”',
      '高台上，金面具的皇帝应了一声。所有人都听见他张开胳膊的时候，袍子哗啦一响。{?flag.gd_from_a1:四|}{?flag.gd_from_a2:九|}{?!flag.gd_from_a1 && !flag.gd_from_a2:十四|}年前那场天黑，他就是这么一张胳膊，天就亮了。',
      '大家屏住气等着。天还是黑的。',
      '马惊了，踩着人往外冲，黑地里到处是骨头断的声音。有个孩子的嗓子在喊娘。贾埃雷尔的脚步声一个营一个营地走过去，挨个叮嘱：“别放刀。一放下，对面就冲过来了。”',
      { speaker: '埃拉斯', text: '别喊了！我不会！' },
      '台上静了一下，喊的人也静了。',
      { speaker: '埃拉斯', text: '上次天黑是算好的！观星人早好多年就算好了，哪天黑，黑多久，连几时亮都写在纸上！我就是张了张胳膊！' },
      { speaker: '埃拉斯', text: '我叫埃拉斯，洛德康打擂台的，不是皇帝。泰博堡的城防图是我卖的，死了三万人。罪名是我随手挑的，挑了柱营的三百一十三号，他替我背了{?flag.gd_from_a1:四|}{?flag.gd_from_a2:九|}{?!flag.gd_from_a1 && !flag.gd_from_a2:十四|}年黑锅！' },
      { text: '面具砸在木板上，当啷一声。', cls: 'blow' },
      '很久没有人喊。然后你听见盔甲响，一大片，由远到近，是几万人在黑地里转过身来，朝着你，一排一排地跪了下去。',
      { speaker: '黑地里的兵', text: '三百一十三……大神……当年我也喊过烧死你。我错了。求你点亮吧。' },
      { speaker: '你', text: '行。谁把刀放下，谁头顶上就亮。' },
      '没有人动。大家都在黑地里听，听旁边的人放没放。第一个得有人带头，你听见了三个人，离你都不远。',
    ],
    choices: [
      {
        text: '第一束光给那个哭着喊娘的新兵', goto: 'gd_h_03',
        result: [
          { speaker: '你', text: '你，喊娘的那个。把刀扔了。' },
          '哐当一声。一束太阳正正好好落在他头上，照出一张十六岁的脸，鼻涕还挂着，吓得原地蹦了起来。',
          { speaker: '旁边的人', text: '……暖和吗？' },
          '他伸出手，接了接那束光，哇的一声又哭了：“暖和！”满地都是扔刀的声音。',
          ...TAIL_LIT,
        ],
      },
      {
        text: '第一束光给半边眉毛的老军士', goto: 'gd_h_03', effects: ['rep legion +2'],
        result: [
          '他把刀插进土里，光落下来的时候，他正仰着脸。他就剩半边眉毛，眯着眼睛看了很久。',
          { speaker: '老军士', text: '上次那个是假的。这个是真的。' },
          '他回头吼了一声，嗓门像打雷：“都放下！听我的！”三千个老兵在黑地里答应了一声，头顶上哗地亮了一大片。',
          ...TAIL_LIT,
        ],
      },
      {
        text: '第一束光给埃拉斯，他手里早就没有刀了', goto: 'gd_h_03',
        result: [
          '光落在高台上。所有人第一次看见假皇帝长什么样：一脸的旧疤，左手小指短一截，眼睛眯成一条缝。没有人笑他。',
          { speaker: '埃拉斯', text: '{?flag.gd_from_a1:十七|}{?flag.gd_from_a2:二十二|}{?!flag.gd_from_a1 && !flag.gd_from_a2:二十七|}年没晒过脸了。别关，再照一会儿。' },
          '他就那么仰着脸站着，眼泪顺着疤往下淌。台下有个老兵看了一会儿，把刀轻轻放在了脚边。',
          ...TAIL_LIT,
        ],
      },
      {
        text: '谁都不先给，坐着等', goto: 'gd_h_03',
        result: [
          '你一屁股坐在地上，从怀里摸出半个饼，嚼得很响。黑地里几万人听着你吃饼。',
          '等了一顿饭的工夫，远处响了一声，是刀落在石头上。接着又一声。然后像下冰雹一样，噼里啪啦响成了一片。',
          '你拍掉手上的饼渣，打了个响指。四万个人头顶上同时亮了，亮得你自己都眯起了眼睛。',
          ...TAIL_LIT,
        ],
      },
    ],
  },

  gd_h_03: {
    id: 'gd_h_03', title: '亮着的人，黑着的人', art: 'ev_wex_precipice',
    loc: '军营和对岸之间', date: '同一天，一块亮一块黑',
    first: ['codex dorendor'],
    text: [
      { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '第一支箭从黑漆漆的天楼城头上射了出来，直奔一个空着手的伙头兵。' },
      { if: 'flag.gd_from_a1', text: '第一支箭从对面黑漆漆的山坡上射了出来，直奔一个空着手的伙头兵。' },
      { if: 'flag.gd_from_a2', text: '第一支箭从对岸黑漆漆的芦苇里射了出来，直奔一个空着手的伙头兵。' },
      '他正捧着头顶那束光看，手里连把勺子都没有。你隔着半里地伸出两根手指，把箭捏住了。',
      { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '一个女人跪在你面前，抓着你的裤脚。她是从沙渚城逃出来的，一城八千户，全让凤凰军团放水淹了。' },
      { if: '!flag.gd_from_a1 && !flag.gd_from_a2', speaker: '沙渚城的女人', text: '淹死我娘的就是他们！我不求你帮我！你就闭一下眼睛！就这一次，你别管！' },
      { if: 'flag.gd_from_a1', text: '一个老头跪在你面前，抓着你的裤脚。他的村子在千爪林，三个村子，全让凤凰军团一把火烧了。' },
      { if: 'flag.gd_from_a1', speaker: '烧掉村子的老头', text: '烧死我孙子的就是他们！我不求你帮我！你就闭一下眼睛！就这一次，你别管！' },
      { if: 'flag.gd_from_a2', text: '一个江右的水兵跪在你面前，抓着你的裤脚。他守的水寨让凤凰军团从水里凿穿，三百个兄弟没有一个游上来。' },
      { if: 'flag.gd_from_a2', speaker: '江右的水兵', text: '淹死我兄弟的就是他们！我不求你帮我！你就闭一下眼睛！就这一次，你别管！' },
      '他们说得没有错。可军团这边，几万个人刚刚听了你的话，把刀扔了。现在他们亮晃晃地站在光里，一个都躲不掉。',
      '黑地里，一千张弩一起响了。',
      '多伦多尔推开盾兵，走到最亮的地方，扯开领子，把胸口对着对面。',
      { if: '!flag.gd_from_a1 && !flag.gd_from_a2', speaker: '多伦多尔', text: '水是我放的！跟他们没关系！射我！' },
      { if: 'flag.gd_from_a1', speaker: '多伦多尔', text: '烧村那天，我的工兵正在给他们挖井！我看见了，我没拦！射我！' },
      { if: 'flag.gd_from_a2', speaker: '多伦多尔', text: '水寨是我凿沉的！跟他们没关系！射我！' },
      { text: '一千支箭，全停在了半空。', cls: 'blow' },
      '你抬着一只手。每支箭离人的胸口只差一寸，每个箭头上都亮起一张脸，照得清清楚楚，是它要射的那个人。',
      '放箭的人自己看见了。有人看见的是个缺牙的伙夫，有人看见的是个哭花了脸的孩子，跟自己儿子一样大。',
      { if: 'visited.a2h_10', text: '最边上，那个抱着孙子的老兵看着箭头上的脸，看了很久，把弩放在了地上。他第一个。' },
      { if: "origin == 'river'", text: '离得很远的榕湾渡，河面上忽然亮起了四十盏灯，正好是四十条船沉下去的地方。你闭着眼睛都数得出来。' },
      '一千个放箭的人看着你，等你说他们错了。你没有说。你只是没有把手放下来。',
    ],
    choices: [
      {
        text: '叫放箭的人自己走过去，把箭推完，或者拿下来', goto: 'gd_h_04',
        result: [
          '一千个人从黑地里走了出来，每人站到自己那支箭跟前。推一寸，仇就报了。',
          '九百九十个把箭摘了下来。最后十个不肯，手扶着箭杆，跟对面那个人脸对脸站了一整夜。谁也没有说话，后来有一个当兵的把自己的水壶递了过去。天亮的时候，那十支箭也摘了。',
          { if: 'flag.h_ship_forty', text: '罗莎押了五个铜钱，赌那最后十个也会摘。她赢了，赢了八十个，全换成饼分给了他们。' },
          ...TAIL_TENT,
        ],
      },
      {
        text: '叫下手毁了他们家的人，自己走出来', goto: 'gd_h_04', effects: ['rep commons +2'],
        result: [
          { speaker: '你', text: '动手的，自己出来。我数得清人，别叫我点名。' },
          { if: '!flag.gd_from_a1', text: '三千个工兵站了出来，多伦多尔站在第一个。' },
          { if: 'flag.gd_from_a1', text: '两百个放火的站了出来。多伦多尔看了看，自己也走过去，站在了第一个。' },
          { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '你罚他们把沙渚城一块砖一块砖修回去，八千户人家搬着小板凳坐在旁边看，哪一块不满意，拆了重砌。多伦多尔打了一辈子城，这是他第一次修城，光一个灶台就让一个老太太骂着砌了九遍。' },
          { if: 'flag.gd_from_a1', text: '你罚他们把三个村子一间一间盖回去，村里人搬着小板凳坐在旁边看，哪一间不满意，拆了重盖。光一个灶台，多伦多尔就让一个老太太骂着砌了九遍。' },
          { if: 'flag.gd_from_a2', text: '你罚他们把水寨一根桩一根桩打回去，江右的水兵坐在船头上看，哪一根不满意，拔了重打。光一根歪桩子，多伦多尔就让一个老水兵骂着打了九遍。' },
          ...TAIL_TENT,
        ],
      },
      {
        text: '把毁掉的家一间一间扶起来，就放在他们面前', goto: 'gd_h_04', effects: ['rep commons +2'],
        result: [
          { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '你把另一只手往上一托。沙渚城从水里站了起来，墙自己站直，泥自己退干净，门上贴的喜字还是红的。灶膛里的火热着，锅里的饭刚好。' },
          { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '抓着你裤脚的女人不说话了。一扇窗户推开，有个老太太探出头来冲她嚷：“死哪里去了！饭都凉了！”她扔下弩就往家跑，跑掉了一只鞋。' },
          { if: 'flag.gd_from_a1', text: '你把另一只手往上一托。三个村子从灰里站了起来，黑掉的房梁变白，茅草一根一根铺回屋顶。灶膛里的火热着，锅里的饭刚好。' },
          { if: 'flag.gd_from_a1', text: '抓着你裤脚的老头不说话了。村口跑出来一个五六岁的孩子，拖着个草编的蚂蚱：“爷爷！我饿了！”老头跪着爬了两步，站起来就跑，拐杖都不要了。' },
          { if: 'flag.gd_from_a2', text: '你把另一只手往上一托。水寨哗啦一声从江底冒了出来，桩子自己站直，旗子自己抖干了水。灶膛里的火热着，锅里的饭刚好。' },
          { if: 'flag.gd_from_a2', text: '抓着你裤脚的水兵不说话了。寨墙上探出一排湿漉漉的脑袋，数了数，三百个，领头的冲他骂：“你一个人站对岸干什么？换岗了！”他一头扎进江里，往寨子游。' },
          '一千张弩扔了一地。箭还停在半空，已经没有人记得它们了。',
          ...TAIL_TENT,
        ],
      },
      {
        text: '把一千支箭都变成豆苗', goto: 'gd_h_04',
        result: [
          '箭杆一软，长出了两片叶子。一千棵豆苗从半空里掉下来，端端正正插了一地。',
          '两边的人正要往前冲，黑地里有个老头嚷了起来，嗓子哑得像拉锯：“别踩！”',
          '所有人的脚都停住了。几万个打了半辈子仗的人低着头，踮着脚尖，一步一步绕着豆苗走，走着走着，两边的人撞在了一起，互相说了声对不住。',
          ...TAIL_TENT,
        ],
      },
    ],
  },

  gd_h_04: {
    id: 'gd_h_04', title: '只有他一个人黑着', art: 'load_19',
    loc: '贾埃雷尔的帐篷', date: '当天夜里，只有这里还黑着',
    first: ['flag know_chu', 'codex laochu', 'codex jaerel', 'codex thousand_claws'],
    text: [
      '你在帐篷的柱子上敲了三下。里面的人说：“请进。小心脚下，太黑了。”',
      { if: 'visited.a2h_12', speaker: '贾埃雷尔', text: '你也敲三下。' },
      { if: 'visited.a2h_12', speaker: '你', text: '跟你学的。' },
      '你摸黑走进去，膝盖撞在一张桌子上。他的声音就在桌子对面，刀横在他膝盖上，你听得见他的手指在刀鞘上一下一下地敲。',
      { speaker: '贾埃雷尔', text: '我一放下，明天就打内战，死四百万。我算过很多遍了。你能把太阳关一辈子吗？' },
      { speaker: '你', text: '不用关。打不起来了。从今天起，谁先拔刀，谁头顶上就天黑。' },
      { speaker: '贾埃雷尔', text: '谁都算？' },
      { speaker: '你', text: '谁都算。皇帝也算。' },
      '他不信。你听见刀出鞘一寸，帐篷里一下子黑得像塞满了棉花，连你自己的呼吸都闷住了。他把刀推回去，帐篷缝里透进来一丝光。他又拔，又推，一共试了三次。',
      '然后很久没有声音。',
      { speaker: '贾埃雷尔', text: '那{?flag.gd_from_a1:三百九十一|}{?flag.gd_from_a2:四百多|}{?!flag.gd_from_a1 && !flag.gd_from_a2 && flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?!flag.gd_from_a1 && !flag.gd_from_a2 && flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.gd_from_a1 && !flag.gd_from_a2 && !flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}个人……' },
      '他为了不打内战，把见过假皇帝秘密的人，一个一个全杀了。他一直说，杀这些人，是为了救四百万。现在你一句话，仗就打不起来了。',
      { speaker: '贾埃雷尔', text: '……白杀了？' },
      { speaker: '你', text: '白杀了。', cls: 'blow' },
      '他喘气的声音变了，像有人踩住了他的胸口。刀还在他膝盖上，他是东洲最后一个拿着刀的人。',
      { speaker: '贾埃雷尔', text: '他们的名字，我一个都没忘。我不敢说。说出来，就都是真的了。' },
    ],
    choices: [
      {
        text: '叫他把名字说出来，说一个，亮一点', goto: 'gd_h_05',
        result: [
          { speaker: '贾埃雷尔', text: '……阿顺。抬担架的。二十六岁。' },
          '帐篷里亮了一点，刚够你看见他的手。他又说了一个，又亮了一点。说到第十个，看得见他的脸，他一直在流泪，自己不知道。',
          { if: '!flag.gd_from_a1 && !flag.gd_from_a2', text: '他说到了榕湾渡，说到了江心。外面的人远远看过来，那顶帐篷像一只慢慢点着的灯笼。' },
          { if: 'flag.gd_from_a1 || flag.gd_from_a2', text: '他说到了溪梁院，说到了榕湾渡。外面的人远远看过来，那顶帐篷像一只慢慢点着的灯笼。' },
          ...TAIL_NAMES,
        ],
      },
      {
        text: '把老锄叫进来，让他坐在儿子对面听', goto: 'gd_h_05',
        result: [
          { if: 'flag.gd_from_a1', text: '掀帘子进来的是千爪林种豆的老锄，你叫他来，只因为那些名字里有他的邻居。贾埃雷尔手里的刀掉在了地上。“父亲。”他说。你这才知道，老锄就是真皇帝贾赫，千爪林那夜他没有死。' },
          { if: '!flag.gd_from_a1', text: '老锄掀开帘子，摸着黑坐下，锄头靠在桌边。贾埃雷尔手里的刀掉在了地上。父子俩{?flag.gd_from_a1:十七|}{?flag.gd_from_a2:二十二|}{?!flag.gd_from_a1 && !flag.gd_from_a2:二十七|}年没坐过一张桌子了。' },
          '贾埃雷尔一个一个往下说，老锄一个一个听着。听到第一百个，老锄开了口。',
          { speaker: '老锄', text: '下一个，算我的。' },
          { speaker: '老锄', text: '我没拦你。我躲了。' },
          '从那以后，两个人一人念一句，帐篷里一点一点亮了起来，照见他们俩皱着眉头的样子，一模一样。',
          ...TAIL_NAMES,
        ],
      },
      {
        text: '替他说第一个，你自己的', goto: 'gd_h_05',
        result: [
          { speaker: '你', text: '{pc}。' },
          { speaker: '贾埃雷尔', text: '……你也在里面。三百一十三号。你的死活是我签的字，签的时候我在喝茶。' },
          { speaker: '你', text: '你现在记住了。下一个。' },
          '帐篷里亮了一点。他摸索着把刀递过来，放在你手上，手抖得刀鞘咔咔响。没了刀，他反倒坐直了，开始往下念。',
          ...TAIL_NAMES,
        ],
      },
      {
        text: '站起来走出去，把他留在黑地里', goto: 'gd_h_05',
        result: [
          { speaker: '贾埃雷尔', text: '你去哪里？……你别走。' },
          '你没有回头。走出十步，听见背后有人在念名字，念得很轻，一个接一个。没有人叫他念。',
          '你在外面的草地上坐了下来，听他念。他每念一个，帐篷布上就亮起指甲盖那么大的一点。你数着，数到睡着了。',
          ...TAIL_NAMES,
        ],
      },
    ],
  },

  gd_h_05: {
    id: 'gd_h_05', title: '我可没拔刀', art: 'ev_treasure_fleet_ship',
    loc: '北渡港', date: '三天以后',
    first: ['codex beikdugang', 'codex treasure_fleet', 'codex sea_supply'],
    text: [
      '“大神，我可没拔刀。”北渡港的奴隶主站在大太阳里，笑眯眯地朝你拱手。',
      '他脚下的船舱里锁着三千个人。铁链从舱口垂下来，一动就响。',
      '你要带三十万人坐船回家，都是让东征赶出家门的。整个东海，只有他手里有这么多船，这么多桨手。',
      { speaker: '奴隶主', text: '鞭子不算刀，锁也不算刀。您那条规矩，我一个字都没犯。您要用船，好说，一个桨手一天三个钱，我给您打九折。' },
      '他把账本翻开给你看，字写得很漂亮。他头顶上的太阳又大又圆，一点都没有黑。',
      '你定的规矩，管不住他。码头上挤满了人，有当兵的，有船商，有别处来的奴隶主，全在看。他要是没事，明天满天下的恶人都会把刀收起来，改用锁。',
      { if: '!visited.a3h_05', text: '底舱里忽然有人喊了一嗓子。那个声音你认得，就是喊劈了你也认得。' },
      { if: "!visited.a3h_05 && origin == 'legion'", speaker: '阿拉什', text: '小子！你都当神了！你现在才来？' },
      { if: "!visited.a3h_05 && origin == 'xia'", speaker: '宁川', text: '{m:师弟|f:师妹}！你都成仙了！你现在才来？' },
      { if: "!visited.a3h_05 && origin == 'river'", speaker: '阿蓬', text: '你都能管太阳了！你现在才来？我手都划断了一根指头！' },
      { if: "!visited.a3h_05 && origin == 'legion'", text: '是你哥阿拉什。你在柱营里天天想他，他就锁在这里划了{?flag.gd_from_a1:四|}{?flag.gd_from_a2:九|}{?!flag.gd_from_a1 && !flag.gd_from_a2:十四|}年船。' },
      { if: "!visited.a3h_05 && origin == 'xia'", text: '是大师兄宁川。溪梁院早给他立了牌位，他就锁在这里划了{?flag.gd_from_a1:四|}{?flag.gd_from_a2:九|}{?!flag.gd_from_a1 && !flag.gd_from_a2:十四|}年船。' },
      { if: "!visited.a3h_05 && origin == 'river'", text: '是跟你一起长大的阿蓬。你以为他早淹死了，他就锁在这里划了{?flag.gd_from_a1:四|}{?flag.gd_from_a2:九|}{?!flag.gd_from_a1 && !flag.gd_from_a2:十四|}年船。' },
      { if: "visited.a3h_05 && origin == 'legion'", speaker: '阿拉什', text: '当年锁我的就是他！去年河上的桨手全放了，他转头又买了三千个！' },
      { if: "visited.a3h_05 && origin == 'xia'", speaker: '宁川', text: '当年锁我的就是他！去年河上的桨手全放了，他转头又买了三千个！' },
      { if: "visited.a3h_05 && origin == 'river'", speaker: '阿蓬', text: '当年锁我的就是他！去年河上的桨手全放了，他转头又买了三千个！' },
      '奴隶主还在笑，手指头上转着一大串钥匙，叮叮当当。',
      { speaker: '奴隶主', text: '怎么样，大神？规矩是您自己定的。' },
    ],
    choices: [
      {
        text: '改规矩：谁手里攥着别人的钥匙，谁头顶就天黑', goto: 'gd_h_end', effects: ['rep ports +2'],
        result: [
          { speaker: '你', text: '我定的，那我改改。' },
          '奴隶主头顶上咔嚓一下黑了，黑得只剩下牙。同一刻，全东洲攥着钥匙的人头顶全黑了，监工，牢头，逼债的，一个个哇哇叫着，摸黑抢着去开锁。',
          '他一把一把地开，开到第一百把，手都磨破了。他越急越捅不准，长凳上的人冲他说：“慢点。我锁了{?flag.gd_from_a1:四年|}{?flag.gd_from_a2:九年|}{?!flag.gd_from_a1 && !flag.gd_from_a2:十二年|}，不差这一会儿。”',
          ...TAIL_HOME,
        ],
      },
      {
        text: '叫他自己坐到长凳上划，划到对岸，太阳才落', goto: 'gd_h_end',
        result: [
          '三千把锁自己开了，三千个人走上甲板。奴隶主发现自己坐在长凳上，手里握着桨，怎么甩都甩不掉。',
          '他划了三桨就哭了。打拍子的鼓手一点没放慢，咚，咚，咚。三千个人趴在船舷上，第一次看着别人划。有人好心教他：“腰使劲，别光用胳膊。”',
          '太阳为了等他，在天上挂了两天两夜。鸡都叫糊涂了。',
          ...TAIL_HOME,
        ],
      },
      {
        text: '把三千人的卖身账全记到他头上，叫他自己还', goto: 'gd_h_end',
        result: [
          '你在账本上吹了一口气。他低头一翻，每一页上的名字都变成了他自己的，三千张卖身契，全是他把自己卖给了自己。',
          { speaker: '奴隶主', text: '我……我欠我自己九万两？利钱还是我定的？' },
          '他拨着算盘算了一夜，照他自己定的利钱，还到死都还不清。天亮的时候，他把船，桨，码头，连脚上的靴子，全赔给了桨手，光着脚走的。',
          ...TAIL_HOME,
        ],
      },
      {
        text: '先让桨上的亲人打你一拳，再动手', goto: 'gd_h_end',
        result: [
          { if: "origin == 'legion'", text: '你弹开阿拉什的锁，把脸凑了过去。他真打，一拳捣在你下巴上，疼得自己直甩手：“神是硬的！”然后一把抱住你，哭得像头牛，说他喊了这么多年号子，就怕你听不见。' },
          { if: "origin == 'xia'", text: '你弹开宁川的锁，把脸凑了过去。他念了声罪过，一拳捣在你下巴上，疼得自己直甩手：“神是硬的！”然后一把抱住你，说他在底舱打坐，每天都给你留着一个位子。' },
          { if: "origin == 'river'", text: '你弹开阿蓬的锁，把脸凑了过去。他拿缺了指头的那只手，一拳捣在你下巴上，疼得直甩：“神是硬的！”然后一把抱住你，问你渡口那条小船还在不在，他欠你三个铜钱。' },
          '哭完，他抹了把脸，扭头看着奴隶主：“他，我自己来。”',
          '你给他让开了路。奴隶主的钥匙掉了一地，三千个人从舱口走上来，走得很慢，把他围在了中间。他们没有打他，只叫他跪着，把三千把锁一把一把开完。',
          ...TAIL_HOME,
        ],
      },
    ],
  },

  gd_h_end: {
    id: 'gd_h_end', title: '这回是真的', art: 'ev_surakes_sun_garden',
    loc: '泰博河的桥头 · 榕湾渡', date: '那年以后',
    first: [
      'quest q_h done',
      'quest q_life done',
      { if: "origin == 'legion'", then: ['quest q_legion done'] },
      { if: "origin == 'xia'", then: ['quest q_xia done'] },
      { if: "origin == 'river'", then: ['quest q_river done'] },
      'codex open_road',
      'codex divine_victory',
    ],
    enter: ['flag gd_won', 'flag gd_h_won', 'flag know_chu'],
    text: [
      '1082年那场天黑，是皇帝算好的日子。这一场，没有人算过。太阳是你关的，也是你一个人一个人点亮的。',
      '天楼没有陷落。1127年没有人遇刺，1137年也没有。皇帝死后那场要死四百万人的内战，一天都没有打。有过两个将军不信，约在河边拔了刀，结果头顶全黑，谁也找不到谁，坐在泥里对骂了一夜，天亮各自回家吃饭了。',
      '北渡港的三千条桨送三十万人回家，桨手拿工钱。船走到哪里，烧掉的村子就亮到哪里，黑了的房梁自己立起来，走丢的牛自己站在圈里。回家的人站在门口，不敢推门。你在背后替他们推了一把。',
      '埃拉斯光着脸，在天楼城下支了个面摊，招牌是他自己写的：打过擂台，当过皇帝，面更拿手。有人问他当皇帝什么滋味，他说夹耳朵。',
      '贾埃雷尔走了{?flag.gd_from_a1:三百九十一|}{?flag.gd_from_a2:四百多|}{?!flag.gd_from_a1 && !flag.gd_from_a2 && flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty:两千|}{?!flag.gd_from_a1 && !flag.gd_from_a2 && flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):三千|}{?!flag.gd_from_a1 && !flag.gd_from_a2 && !flag.h_checked && !(flag.h_ship_wounded && flag.h_ship_village && flag.h_ship_forty):四千|}家，一家一家去报信，每到一家敲三下门。老锄扛着锄头跟在后面，趁他在屋里挨骂，把人家荒了的地翻一遍。有一家的孩子问他是谁，他想了想：“他爹。”',
      '娜赫拉管着全东洲的粮，算盘打得冒烟。她给你立了一本账，写着“柱上那天，欠命一条”，年年算利息，年年给你送一车饼，说这辈子还不清了，叫你别死。',
      '当年绑你的那根铜柱，立在泰博河的桥头。正午，它的影子指着桥栏上三万个名字。每年2月12日正午，你让太阳暗一下。全东洲的人都停下手里的活，跟着数，数到三百，天亮了，大家接着干活。',
      '观星人苏摩把你关太阳的那天写进了新历书，旁边注了一行小字：这一次没有算到，不怪我。',
      { if: 'party.velis', text: '维利斯没有把担架烧掉。他抬着它走在回家的船队最后面，专捡走不动的，捡一个，数一个。数到一千那天，他终于睡了个整觉。' },
      { if: 'party.siran && flag.siran_love', text: '希兰问你神能不能下海。你试了试，能，就是一下去整片海都亮了，鱼全围着你们俩转。她笑得呛了水，搂着你的脖子说，往后点灯的钱省了。' },
      { if: 'party.siran && !flag.siran_love', text: '希兰画完了海图最后的一角。她去找你，说有一段夜路太黑，能不能给照一下。你照了一夜，那段海现在叫灯路。' },
      { if: 'party.yiqing && flag.yiqing_love', text: '易青嫁给你那天，要你答应一件事：关灯以前，提前说一声。你答应了。洞房那天夜里，你说：“我关灯了啊。”她说：“……对不住，你关吧。”' },
      { if: 'party.yiqing && !flag.yiqing_love', text: '易青在溪梁院教接骨，上课第一句话还是对不住。她托你下次关灯提前说一声，上次天黑，她正给人接着胳膊，接反了。' },
      { if: 'party.varuna', text: '伐鲁纳跟在你后面写，写秃了六十支笔：“慢点走，我记不下来了。”那本书后来是东洲所有学堂的第一课，开头写着：这次天黑，是真的。' },
      { if: "origin == 'legion'", text: '你娘问你，当了神还吃不吃饭。你说吃，三碗。阿拉什在旁边说：“第三碗是锅巴。”你娘说神也得洗碗。' },
      { if: "origin == 'xia'", text: '你站在溪梁院那座无名坟前，太阳自己往下低了低，碑上慢慢长出了字，是你父亲的名字。你扫了那么多年的地方，如今到了正午，总比别处亮一点。' },
      { if: "origin == 'river'", text: '四十条船从河底一条一条浮了上来，干干净净，舱盖全开着。船上的人揉着眼睛坐起来，问怎么天亮了。榕湾渡那天夜里点了灯，四十户，一户不少。' },
      '有一年，你坐在榕湾渡的桥头晒太阳，有个孩子跑过来，问太阳归不归你管。',
      { speaker: '你', text: '不归。我就管过一次。' },
      '他抬头看了看天，天很高，太阳正好照着整条河。',
      { speaker: '孩子', text: '那你管得挺好的。' },
    ],
    ending: 'real_dark',
  },
};
