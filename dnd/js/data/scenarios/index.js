// Scenario list shown on the new-game screen. Bundles load on demand.
// (scenarios/demo is a tiny reference campaign for content writers; it is not listed in the game.)
export const SCENARIOS = [
  {
    id: 's1022', era: 1022, yearLabel: '1022', title: '无冕之年',
    tags: ['十字军之王 3 开局', '条约与冠冕', '跨三十一年'], art: 'ck3_landing',
    blurb: '术士王死后，五家签下和约。你受命担任监誓人，带着印章去见各国的国王。有人请你见证誓言，也有人想借你的印，让一场围城显得名正言顺。',
    load: () => import('./s1022/index.js'),
  },
  {
    id: 's1424', era: 1424, yearLabel: '1424', title: '潮信',
    tags: ['绿潮前夜', '骑士东坎诺的最后一年', '跨一年'], art: 'load_5',
    blurb: '四百年来，东坎诺的王国靠骑士比武了断争端，以为白墙之内永远太平。这年春天，矮人山堡玛瑙之门陷落，俘虏拉着一车车尸首下山，带来兽人的一句话：这只是序曲。你是最早看见这些车的人之一。',
    load: () => import('./s1424/index.js'),
  },
  {
    id: 's1444', era: 1444, yearLabel: '1444', title: '送神',
    tags: ['欧陆风云 4 开局', '绿潮之后', '跨二十八年'], art: 'load_8',
    blurb: '科琳和兽人大酋长杜坎森同归于尽。各营临时凑出一支收尸队，你是其中一员。第一具遗体就是杜坎森：边区兵要把他的头挂上城门，他的儿子要接父亲回家。',
    load: () => import('./s1444/index.js'),
  },
  {
    id: 's1447', era: 1447, yearLabel: '1447', title: '盟主',
    tags: ['东洲', '武林对军国', '跨十四年'], art: 'load_26',
    blurb: '灰元 1447 年，东洲的仙界。山里的门派各修各的功夫，各守各的山门，名义上奉一位首座，三百年没有人能号令各派一起打仗。这一年，大地精的军国“命令秩序”镇压了北边的起义，三路大军合兵南下。各派终于坐到了一起，第一件事是争谁来当盟主。',
    load: () => import('./s1447/index.js'),
  },
  {
    id: 's1687', era: 1687, yearLabel: '1687', title: '八席',
    tags: ['巫师王时代', '东坎诺统一战争', '跨三年'], art: 'ev_mages_estate',
    blurb: '灰元 1687 年，东坎诺。一百年前这里下过二十年血色的大雨，雨后出生的法师天分高得吓人，各国为了统一这片土地打了几十年。这年夏天，二十七岁的王家巫师卡米尔在卡斯托纳斯加冕。有人说他能结束战争，也有人叫他巫师王。你从加冕那天起就在他身边。',
    load: () => import('./s1687/index.js'),
  },
  {
    id: 's1751', era: 1751, yearLabel: '1750', title: '庙心',
    tags: ['东洲', '烟州灵乱', '跨十二年'], art: 'load_12',
    blurb: '灰元 1750 年冬，烟河入海口的天楼。高庙地下盘着一条石龙，爪上九颗宝石各对应一座远处的庙。这个冬天，宝石一颗接一颗黑了下去。龙令的使团正在城里谈和，谁都不愿先把这件事说破。',
    load: () => import('./s1751/index.js'),
  },
  {
    id: 's1820', era: 1820, yearLabel: '1820', title: '泪尽',
    tags: ['维多利亚 3 开局', '煤气灯下的奇幻', '跨十八年'], art: 'load_2',
    blurb: '彗星碎了，能用来施法的魔晶一年比一年少。你刚加入手头拮据的迟到者公司，接的第一单是替人看守一只果酱罐。罐里的仙子会说话，还特地叮嘱了一句：“别摇。”',
    load: () => import('./s1820/index.js'),
  },
];
