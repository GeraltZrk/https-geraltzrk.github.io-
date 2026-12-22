// s1447《盟主》/ items.js：本剧本专用的剧情物品（清单见 ROUTES.md 第 8.2 节）。格式见 docs/DATA_GUIDE.md。
export const ITEMS = {
  woodcutter_axe: {
    id: 'woodcutter_axe', name: '樵斧', en: "Woodcutter's Axe", value: 10,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile'] },
    desc: '柴门的斧子，栗木柄，刃磨得很薄。柴门的人每天拿它劈一千斧。数值同战斧。',
  },
  chai_token: {
    id: 'chai_token', name: '柴门的斧牌', relic: true, value: 0,
    desc: '一块刻着斧子的栗木牌，是柴门的信物。山下认得它的人不多，认得的都是买过柴门的炭的人。',
  },
  axe_manual: {
    id: 'axe_manual', name: '斧谱', relic: true, value: 0,
    desc: '柴门二百年的斧法，拿炭画在树皮上，麻绳穿成一册。最后一页是师父常洛画的，画着一个歪了的第三下。',
  },
  tiger_scroll: {
    id: 'tiger_scroll', name: '伏虎道拳谱', relic: true, value: 0,
    desc: '锋爪部是最北边的虎人门派，1447年6月让命令秩序打下来了。这卷拳谱是城破那天从石室里抢出来的。',
  },
  cotiam_seal: {
    id: 'cotiam_seal', name: '科提安家的印', relic: true, value: 0,
    desc: '蒂摩·科提安的私印。他是室利起义的首领，广室城破后死在刑台上。逃出来的室利人还认这枚印。',
  },
  sir_banner: {
    id: 'sir_banner', name: '室利的丝旗', relic: true, value: 0,
    desc: '广室城最后一面义军的旗，丝织的。扛旗的是十四岁的阿伽，旗杆是他父亲削的。',
  },
  command_tally: {
    id: 'command_tally', name: '什长的腰牌', relic: true, value: 0,
    desc: '命令秩序发给什长的铜腰牌，刻着你的军号。凭它管十个兵。',
  },
  korashi_key: {
    id: 'korashi_key', name: '镣钥', relic: true, value: 0,
    desc: '开寇拉希镣铐的钥匙。寇拉希是黑魔晶，戴上它打的镣，法术就放不出来。',
  },
  eel_roster: {
    id: 'eel_roster', name: '鳝鱼田的名册', relic: true, value: 0,
    desc: '鳝鱼田二百年来每个弟子的名字，油布包着。掌门姓靳，大弟子叫柳蘅。',
  },
  first_seal: {
    id: 'first_seal', name: '首座的印', relic: true, value: 0,
    desc: '历代首座传下来的旧铜印。八派说大战在即要好好收着，所以给你的那一枚是萝卜。',
  },
  drill_manual: {
    id: 'drill_manual', name: '操典抄本', relic: true, value: 0,
    desc: '罗怙手抄的命令秩序操典，抄了十二年。早操的口号旁边他画了个圈：这不像军人写的。',
  },
  black_wolf_banner: {
    id: 'black_wolf_banner', name: '黑狼旗', relic: true, value: 0,
    desc: '大元帅莫古翁的帅旗，黑底上绣着一头狼。这面旗打了十几年仗，没有倒过。',
  },
  wolf_marshal_saber: {
    id: 'wolf_marshal_saber', name: '大元帅的横刀', value: 400,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile'], bonus: 2 },
    desc: '大元帅莫古翁的佩刀，刀柄缠着黑狼皮。他很少拔它，砍人他用斧子。命中和伤害 +2。',
  },
  marshal_whistles: {
    id: 'marshal_whistles', name: '三令的帅哨', relic: true, value: 0,
    desc: '三只铜哨，狼令、猪令、狮令的元帅各一只。三只一起吹，三万人都得听。',
  },
  // ---- 第四版新增
  luobo_yin: {
    id: 'luobo_yin', name: '萝卜印', relic: true, value: 0,
    desc: '八派给盟主的大印，拿萝卜刻的，四个字：盟主之印。一掐一个坑，还能闻见萝卜味。',
  },
  luobo_mine: {
    id: 'luobo_mine', name: '你自己的萝卜印', relic: true, value: 0,
    desc: '你重新刻的那一枚，字是歪的，难看得很。盖过它的纸，从江北到江南都有人认。',
  },
  luobo_dry: {
    id: 'luobo_dry', name: '干瘪的萝卜印', relic: true, value: 0,
    desc: '你当年那枚印，大元帅莫古翁替你收了四年，缩成核桃大，字还看得清一个“主”。',
  },
  white_sheet: {
    id: 'white_sheet', name: '你家的床单', relic: true, value: 0,
    desc: '一条旧白布床单，角上绣着你的名字。1447年3月2日，有人把它挂上了广室城头。',
  },
  nine_tallies: {
    id: 'nine_tallies', name: '九块腰牌', relic: true, value: 0,
    desc: '哈戈，乌登，基莱，木里，萨加，多根，贝鲁，伊坎，纳什。穿在一根皮绳上，走一步响一声。',
  },
  burnt_torch: {
    id: 'burnt_torch', name: '冯椿的火把', relic: true, value: 0,
    desc: '烧了半截的松木火把，把上有五个黑指印，是大师兄冯椿的。柴门着火那天早上，他举的就是这一根。',
  },
  boat_ticket: {
    id: 'boat_ticket', name: '船票', relic: true, value: 0,
    desc: '高首座塞给你的一张纸，写着能坐一个人。开船的日子写了，坐到哪里没写。',
  },
  stele_rubbing: {
    id: 'stele_rubbing', name: '石碑拓片', relic: true, value: 0,
    desc: '侠岛石碑背面的拓片。七个盟主，七个名字，个个只当了七天。第八个名字是你的。',
  },
  key_blank: {
    id: 'key_blank', name: '镣钥匙坯', relic: true, value: 0,
    desc: '开寇拉希镣铐的钥匙坯，铁的，还差最后一锉。锉好了，命令秩序的镣一把一把都打得开。',
  },
  original_letter: {
    id: 'original_letter', name: '大元帅的原信', relic: true, value: 0,
    desc: '莫古翁写给八派的那封信：“把1419年欠我一场比武的那个人交出来。”高首座当众念的时候，没有念“比武”。',
  },
  song_ledger: {
    id: 'song_ledger', name: '宋长生的账本', relic: true, value: 0,
    desc: '棺材匠宋长生记的账。你每盖一次印死了谁，他就写一行：名字，尺寸，棺材钱。钱都是他垫的。',
  },
  mountain_plaques: {
    id: 'mountain_plaques', name: '四十块匾', relic: true, value: 0,
    desc: '四十座山门的门匾，一家一块，捆在四十个人的背上。沉得直不起腰，没有一个人肯放下。',
  },
  voting_beans: {
    id: 'voting_beans', name: '一袋豆子', relic: true, value: 0,
    desc: '黑豆和白豆，掺在一个布袋里。村里有大事，一人抓一颗，数豆子说了算。',
  },
  deed_bundle: {
    id: 'deed_bundle', name: '八派的田契', relic: true, value: 0,
    desc: '一大捆发黄的纸，盖着八派的印。山下三百年的地租都写在上面。',
  },
  faceless_mask: {
    id: 'faceless_mask', name: '黑面具', relic: true, value: 0,
    desc: '无面者戴的黑铁面具。戴上它的人在军册上已经死了，没有人看你，也没有人敢跟你说话。',
  },
  gao_glove: {
    id: 'gao_glove', name: '种菜的手套', relic: true, value: 0,
    desc: '从高首座右手上扯下来的。历任首座的右手心都有一圈冻疤，他没有，所以他从来不摘手套。',
  },
  spare_axe: {
    id: 'spare_axe', name: '莫古翁的木斧', value: 20,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile'], bonus: 1 },
    desc: '一整块硬木削的斧子，莫古翁用来练第三下的，斧刃往左边磨歪了。命中和伤害 +1。',
  },
};
