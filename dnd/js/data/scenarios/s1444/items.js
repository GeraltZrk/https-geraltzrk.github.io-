// s1444《送神》物品。
export const ITEMS = {
  shield_strap: { id: 'shield_strap', name: '科琳的盾带', desc: '一截牛皮盾带，一头还连着两颗铆钉，是从科琳那面裂了的盾上崩下来的。你在她背后站了一年，她的后背一直归你管。', value: 0, relic: true },
  moon_badge: { id: 'moon_badge', name: '银月徽', desc: '流亡的达梅里亚人认自己人用的徽章，背面刻着编号。有人看见它会给你让座，也有人看见它就骂你是杀大公的。', value: 0, relic: true },
  bardswood_letter: { id: 'bardswood_letter', name: '皇帝的信', desc: '替皇帝管密探的巴兹伍德写来的，火漆上印着一只合着的眼睛。信里只有一件事：等科琳打赢，就射死她。', value: 0, relic: true },
  grudge_page: { id: 'grudge_page', name: '账页：玛瑙之门', desc: '从兵团账本上抄下来的一页。二十年前玛瑙之门陷落，死了一千三百个矮人，欠债的写着科尔古斯·杜坎森。你父亲的名字也在上面，后面写着“下落不明”。', value: 0, relic: true },
  chain_link: { id: 'chain_link', name: '一节断链', desc: '一指来长的铁环，断口还是新的。你和马布格在这条链子上锁了三年。', value: 0, relic: true },
  blade_and_hammer: {
    id: 'blade_and_hammer', name: '刀与锤', desc: '烂刀氏族的人随身带的一对工具，短刀剔骨头，锤子磨骨头。乌什卡送葬用它们，打仗也用它们。', value: 0, relic: true,
    weapon: { dmg: '1d8', type: 'bludgeoning', props: ['versatile'], bonus: 1 },
  },
  procession_head: {
    id: 'procession_head', name: '游行用的权杖头', desc: '一截铜包木的权杖头，原来插在神王庙游行用的长杆上。杆子早就丢了，阿坦拿它当圣徽，有时候也拿它敲人。', value: 0, relic: true,
    weapon: { dmg: '1d6', type: 'bludgeoning', props: ['casting'] },
  },
  kill_token: { id: 'kill_token', name: '杀大酋长的凶器', desc: '你就是用它杀的大酋长。上面有一个缺口，跟他脖子上的伤口对得上，天下找不出第二件。', value: 0, quest: true },
  fraud_plaque: { id: 'fraud_plaque', name: '“冒功”木牌', desc: '审判那天挂在你脖子上的牌子，两个字是多米尼克用左手写的。绳子磨破了你的脖子，你一直没扔。', value: 0, quest: true },
  wooden_leg: { id: 'wooden_leg', name: '一条木腿', desc: '从科琳的裹尸布里找到的，做工很好，脚踝上刻过字，被人刮掉了，只剩半只蓝眼睛。有人拿它换走了她的左腿。', value: 0, quest: true },
  corin_jar: { id: 'corin_jar', name: '装着科琳的罐子', desc: '洛朗用来装死人魂的罐子，封口的蜡是蓝的。科琳在里面，脾气不太好，一天要问三遍有没有吃的。', value: 0, relic: true },
  corin_sword: {
    id: 'corin_sword', name: '科琳的剑', desc: '在大酋长胸口插了五十来天，全军最壮的汉子排着队也没拔出来。命中和伤害 +1。蓝牙看见它会哭。', value: 0, relic: true,
    weapon: { dmg: '1d8', type: 'slashing', props: ['versatile'], bonus: 1 },
  },
  voice_letters: { id: 'voice_letters', name: '三摞神谕', desc: '二十年里寄给兽人的，寄给科琳身边人的，还有一摞没寄出去的，都说是神亲口说的话。三摞信是同一个人的笔迹，奥特拉克元老的。', value: 0, quest: true },
  mural_piece: { id: 'mural_piece', name: '一块壁画', desc: '从壁画神殿里带出来的，上面画着神王死的那天：他躺在石头中间，左臂和左腿都没了。', value: 0, relic: true },
  one_sleeve_coat: {
    id: 'one_sleeve_coat', name: '只有一只袖子的外衣', desc: '奥特拉克元老照着你现在的样子做的，左边没有袖子，口子缝得很平。厚实，合身，护甲 +1。', value: 0, relic: true,
    slot: 'trinket', passives: { ac: 1 },
  },
  tan_book: { id: 'tan_book', name: '阿坦的祷告簿', desc: '四十一句晨祷，每句后面都空着一行，留给神王回话。最后一页有回话，写着：去吧，孩子。', value: 0, relic: true },
  empty_jar: { id: 'empty_jar', name: '空罐子', desc: '洛朗的罐子，封蜡已经敲掉了，里面放着十二片铜扣，是他淹死的十二个弟兄马鞍上的。', value: 0, relic: true },
};
