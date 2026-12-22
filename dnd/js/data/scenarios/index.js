// Scenario list shown on the new-game screen. Bundles load on demand.
// (scenarios/demo is a tiny reference campaign for content writers; it is not listed in the game.)
export const SCENARIOS = [
  {
    id: 's1022', era: 1022, yearLabel: '1022', title: '无冕之年',
    tags: ['绞架开场', '脖子上的坏蛋', '八岁的公爵'], art: 'ck3_damesteeth',
    blurb: '五国签了和约，谁毁约，就绞死监誓人。监誓人是你，上任才三天，有人杀了二十三个使者。绞索收紧的时候，一年多以前就死了的术士王在你脑子里说：别踢腿，踢腿死得快。',
    load: () => import('./s1022/index.js'),
  },
  {
    id: 's1082', era: 1082, yearLabel: '1082', title: '日尽之城',
    tags: ['替死鬼翻身', '倒计时十四年', '金面具的秘密'], art: 'ev_sun_cult_priest',
    blurb: '打败仗死了三万人，全军说是你卖的，把你绑在铜柱上让太阳活活晒死。正午，天忽然黑了。太阳王说，太阳不肯看你死，借你十四年替他打仗。后来你才知道，天什么时候黑，他半年前就算好了，连你的罪名都是他挑的。',
    load: () => import('./s1082/index.js'),
  },
  {
    id: 's1127', era: 1127, yearLabel: '1127', title: '余日',
    tags: ['替弟复仇', '死囚翻身', '弑君'], art: 'load_10',
    blurb: '皇帝死在天楼，身上穿着你的衣服，刺客七个，刀口十九个。朝廷说门是你弟弟开的，抓不到他，就在你脸上烙了“弑君”两个字，罚你给死皇帝守棺材，每年冬至挨十九鞭。第四年冬至，你夺过鞭子，抡起斧子，劈开了皇帝的棺材。',
    load: () => import('./s1127/index.js'),
  },
  {
    id: 's1424', era: 1424, yearLabel: '1424', title: '潮信',
    tags: ['复仇', '脖子上的铃', '翻身'], art: 'ev_orc_with_axe',
    blurb: '国王要砍你的头，刀砍偏了，他就在你脖子上焊了一只铃，叫你走到哪响到哪，人人朝你扔石头。可是兽人一听见这只铃，全停了手。你背上被人刻了四行字，五个国王看了都不敢念。夜里有人摸到你床边，拿一把薄刀剥你背上的皮。',
    load: () => import('./s1424/index.js'),
  },
  {
    id: 's1444', era: 1444, yearLabel: '1444', title: '送神',
    tags: ['复仇', '会骂人的尸体', '三条路线'], art: 'ev_orc_with_axe',
    blurb: '兽人大酋长是你杀的，功劳却记给了死去的圣女。你说了句实话，挨了二十军棍，当夜被人活埋。坑里那具大酋长的尸体睁开眼，叫出了你的名字：“天下只有我能替你作证。”',
    load: () => import('./s1444/index.js'),
  },
  {
    id: 's1447', era: 1447, yearLabel: '1447', title: '盟主',
    tags: ['武侠', '复仇', '翻身'], art: 'ev_high_temple_in_distance',
    blurb: '八派推你当盟主，递给你的大印是一根萝卜刻的，因为他们只打算用你七天，第七天拿你去送死。可是敌人的大元帅割断你的绳子，说他没要过你。你身后，八派一起拔了刀。',
    load: () => import('./s1447/index.js'),
  },
  {
    id: 's1551', era: 1551, yearLabel: '1551', title: '同日之下',
    tags: ['冒牌先知', '嘴里藏骨头', '三条路线'], art: 'ev_genie_ruins',
    blurb: '先知一百年前就被怪物吃了，现在受全军跪拜的是个冒牌货。能戳穿它的只有一截手指骨，你偷来了，正含在自己嘴里。天亮以后他们要一根一根数骨头，少一根，就砍你的头。',
    load: () => import('./s1551/index.js'),
  },
  {
    id: 's1563', era: 1563, yearLabel: '1563', title: '裂冠',
    tags: ['怪物', '复仇', '三条路线'], art: 'ev_aelnar',
    blurb: '大人物发誓，按的是穷人的手印。他们说话不算数，变成怪物的是替他们按手印的人。你按了三十七次，一次都没变，从今天起，轮到他们怕你。',
    load: () => import('./s1563/index.js'),
  },
  {
    id: 's1687', era: 1687, yearLabel: '1687', title: '八席',
    tags: ['水牢', '替国王淹死', '倒计时八场雨'], art: 'ev_looming_death',
    blurb: '国王加冕那天，你被绑在王座下面的水牢里替他淹死，你没死成。每熬过一场大雨，他的本事就漏给你一样。八场雨以后，他一样都不剩，所以他身边的八个法师，打算在第七场以后杀了你。',
    load: () => import('./s1687/index.js'),
  },
  {
    id: 's1750', era: 1750, yearLabel: '1750', title: '玫瑰航路',
    tags: ['活埋', '海上复仇', '九十二天'], art: 'ev_treasure_fleet_ship',
    blurb: '洛伦特东洲公司的风历写明哪天起风，五十一年没错过一次。今晚，它送死人回家的船上，有一口钉死的棺材在敲。明年风历的最后一行写着你的名字，离那天还有九十二天：抢下这家公司，守住这座城，或者叫它赔到破产。',
    load: () => import('./s1750/index.js'),
  },
  {
    id: 's1751', era: 1751, yearLabel: '1750', title: '庙心',
    tags: ['自己的葬礼', '活人点灯', '三条路线'], art: 'ev_priest_phantom',
    blurb: '刻着你名字的那盏灯灭了，全天楼都在哭你的丧。你活得好好的，替你死在灯里的是你师父的女儿。你在账上已经是死人，正好去查：每年送进高庙守灯的九个人，为什么没有一个回来过。',
    load: () => import('./s1751/index.js'),
  },
  {
    id: 's1820', era: 1820, yearLabel: '1820', title: '泪尽',
    tags: ['倒计时八个月', '许愿成真', '拍卖自己'], art: 'ev_diverse_court',
    blurb: '你被押上拍卖台，起拍价一枚铜板。你用这枚铜板买下了自己，然后拍卖师掰开你的嘴看牙，全天下最有权势的三个人开始抢你。因为你许的愿会成真。十年前你欠下一笔账，自己一点也不记得，今年泪落月二十九日晚上十点零七分到期，还不上就没命。',
    load: () => import('./s1820/index.js'),
  },
];
