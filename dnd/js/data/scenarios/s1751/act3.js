// 这是骨架。带“（待写”的文字都要换成正文，检定和战斗的占位要换成真正的 check 和 combat。
// 骨架和大纲不一致的地方以大纲为准，并写进交付说明。
// s1751《庙心》/ act3.js：第三幕《十二年》（BIBLE.md §11.6，1751年6月至1762年秋，6级到8级）。hp 增减骨架没有写，注在选项上一行，写正文时补上。

export const SCENES = {
  a3_01: {
    id: 'a3_01',
    title: '木林重聚的声音',
    chapter: '第三幕 · 十二年',
    loc: '天楼临时收容院', date: '1751年6月',
    text: ['（待写）一句话提要：逃出木林的人带来消息，狐灵汇回狐仙，冷狐狸成了其中一个声音（隐泉改称灵域是第二年的事，本场不写）。原来的整张网已断，和议改为衡量天楼与龙令还肯不肯一起护粮、护庙、抵御灵域。鬼居把那一夜报成坎诺人盗庙，找不到收证言的官署，陆承礼被俘，诺里科仍靠鬼居供寇拉希，不肯凭一个人的话拘押希纳加，主角只能留着证据。白苇在队时先自己说出摇摆：木林叫她回去，她也怕回去后再没有单独回答的白苇。'],
    // §4.4：顺序执行。结界准确设1，灵潮只设下限7，和议减2。和议换含义要在第一段交代。
    // 只设 huszien_reunited，lingyuk_founded 挪到 a3_02（1752 年，二-9）。
    first: ['world wards =1', { if: 'world.tide < 7', then: ['world tide =7'] }, 'world truce -2',
      'flag huszien_reunited', 'codex huszien', 'codex rending', 'quest q_main stage 5'],
    choices: [
      // 白苇在队时的去留，两项互斥。正文应让玩家先作这个决定再离开。劝归不写成背叛，只说独立身份的目标结束。
      { text: '（待写）劝她留下，把这条路走完', if: 'party.baiwei && !flag.baiwei_kept_self && !flag.baiwei_left', once: true,
        effects: ['flag baiwei_kept_self', 'quest q_baiwei stage 3', 'rep yinquan -1'] },
      { text: '（待写）劝她回去，把见过的人带进狐仙', if: 'party.baiwei && !flag.baiwei_kept_self && !flag.baiwei_left', once: true,
        effects: ['flag baiwei_rejoined', 'flag baiwei_left', 'rep yinquan +1', 'companion -baiwei', 'quest q_baiwei fail'] },
      { text: '（待写）帮收容院安置逃出来的祠民', effects: ['world folk +1'], goto: 'a3_02' },
      { text: '（待写）整理失散名册，让人找得到家人', effects: ['rep commons +1'], goto: 'a3_02' },
    ],
  },

  a3_02: {
    id: 'a3_02',
    title: '自由以后的供奉',
    loc: '烟河东堤河岸', date: '1752年',
    text: ['（待写）一句话提要：一年过去，隐泉在这一年改称灵域。烟河浮出水面巡河，一条龙令军船挂着旗不肯按它的示意跪下，停在河心，跟船的十七条粮货船也被拦住。烟河对旗官说船走它的河，旗也得认河的主人。有 yanhe_heard 时它先叫主角上前，问这次替谁说话。沈砚在队写下实际答应的供奉范围，韩肃在队先看船上的人是否都下来了。'],
    // 灵域立国定在 1752 年（§1.8、二-9）。
    first: ['flag lingyuk_founded', 'codex spirit_hunters'],
    choices: [
      // 三个凡人选择互斥，都去03。旗官接受救命，却不肯把这一下写成令军向神行礼。
      { text: '（待写）替船上的人跪下，请它先放伤员', effects: ['world folk +1', 'rep dragon -1'], goto: 'a3_03' },
      // 谈定供奉：交出的是军船带的一份非救命军粮，军需官记下欠缺，不转成私人金钱或天楼借债。可不掷骰按它说出的份额成交。
      { text: '（待写）替两岸谈定这一次供奉', effects: ['rep spirits +1', 'rep dragon -1'], goto: 'a3_03' },
      // 同一项谈定供奉加掷检定：insight DC14，party:true，有 yanhe_heard +2“它认得你的声音”。认出它要的是供奉者公开承认它的名分。
      { text: '（待写·检定成功）替两岸谈定这一次供奉，它免去追加的一份供粮', effects: ['rep spirits +1', 'rep dragon -1', 'rep spirits +1'], goto: 'a3_03' },
      { text: '（待写·检定失败）替两岸谈定这一次供奉，卸货耽搁坏了一批鲜食', effects: ['rep spirits +1', 'rep dragon -1', 'world folk -1'], goto: 'a3_03' },
      // 烟河把军船推到浅滩，人能上岸，船与货要另雇工拖回。它没有因一句顶撞就承认人的命令。
      { text: '（待写）站到军船旗前，替龙令拒绝下跪', effects: ['rep dragon +1', 'rep spirits -1', 'world folk -1'], goto: 'a3_03' },
      // §17 钩子：神迹无检定。军船与十七船靠岸，东堤至天楼整段航道1752年内不再扣船，只许当年。不设三灵立誓或全局止战，不加新减债。
      { text: '（待写·神）当着烟河的面，把这一段河上的船放开', tag: '神', if: 'is.god',
        effects: ['flag gd_river_cargo_saved', 'world tide -2', 'world folk +2'], goto: 'a3_03' },
    ],
  },

  a3_03: {
    id: 'a3_03',
    title: '海上来的借据',
    loc: '被围的天楼港', date: '1753年',
    text: ['（待写）一句话提要：灵域把天楼逼回古城墙，三元议会的粮船从海上靠岸。娜拉先请主角看粮袋，再看运费、护航和军援的总账：天楼欠下一百万钱。少借的钱记在城账，不进私人钱包。主角先给饥民开仓，还是先同龙令定护粮信号。'],
    // 债务单位万钱，只在这里设一次（§4.6、§14.3）。
    first: ['flag tianlou_besieged', 'var debt =100', 'var debt_saved =0', 'codex triarchy'],
    // 商店（写正文时换成 shop）：stock healing_potion、bandage、antidote、chain_shirt，不卖任务物。
    choices: [
      // 休整：rest long。本幕枢纽长休、短休各一次。
      { text: '（待写）在城里好好歇一夜（长休）', once: true },
      // 休整：rest short。
      { text: '（待写）趁卸货的空当歇一会儿（短休）', once: true },
      { text: '（待写）细读这张借据和总账', once: true },
      { text: '（待写）请同伴说说这两年', once: true },
      // 重邀未永久离队者。任务此前已开始的不要再 start，以免把阶段重置。序章换来的好感照 a1_02、a1_04、a1_09 结算，全程各只给一次。
      { text: '（待写）重新邀请沈砚同行', if: 'flag.met_shenyan && !party.shenyan && !flag.shenyan_left', once: true, effects: ['companion +shenyan', { if: 'flag.a1_archive_found && !flag.a1_archive_credited', then: ['approval shenyan +1', 'flag a1_archive_credited'] }] },
      { text: '（待写）重新邀请白苇同行', if: 'flag.met_baiwei && !party.baiwei && !flag.baiwei_left', once: true, effects: ['companion +baiwei', { if: 'flag.p_hunter_spirit_sheltered && !flag.a1_shelter_credited', then: ['approval baiwei +1', 'flag a1_shelter_credited'] }] },
      { text: '（待写）重新邀请韩肃同行', if: 'flag.met_hansu && !party.hansu && !flag.hansu_left', once: true, effects: ['companion +hansu', { if: 'flag.p_wuhyun_stayed_for_wounded && !flag.a1_stayed_credited', then: ['approval hansu +1', 'flag a1_stayed_credited'] }] },
      { text: '（待写）重新邀请贝兰同行', if: 'flag.met_belan && !party.belan && !flag.belan_left', once: true, effects: ['companion +belan'] },
      // 以下两项互斥，都去04。
      { text: '（待写）先给饥民开仓', effects: ['world folk +1'], goto: 'a3_04' },
      { text: '（待写）先同龙令定下护粮信号', effects: ['world truce +1'], goto: 'a3_04' },
    ],
  },

  a3_04: {
    id: 'a3_04',
    title: '粮先上岸',
    loc: '天楼港外侧堤', date: '1753年',
    text: ['（待写）一句话提要：灵域四名护阵兵截住卸粮路。主角先决定是否承担整批粮的接岸护送，再迎战。承担护送的减债不须检定，败仗只决定主角丢多少私人物资。结果点明城账余额是80还是100。白苇在队只看人是否被放行、旗帜是否退走。'],
    choices: [
      // 写正文时：先选“承担护送”或“保全装备”，各自带一场同样的 combat。承担即减债，胜负都不收回。
      // 战斗：6级，s1751_liho_guard×4（§16.3），special 拉开码头吊网，athletics DC14，成功敌方 3d6 bludgeoning。不改 tide。
      { text: '（待写·战斗胜）承担接岸护送，护阵兵退走', effects: ['flag debt_convoy_saved', 'var debt -20', 'var debt_saved +20', 'rep commons +1'], goto: 'a3_05' },
      { text: '（待写·战斗败）承担接岸护送，丢下私人物资腾出小艇', effects: ['flag debt_convoy_saved', 'var debt -20', 'var debt_saved +20', 'gold -25'], goto: 'a3_05' },
      // 战斗同上。商行照昂贵的原方案卸货，不减债。
      { text: '（待写·战斗胜）先保全己方装备，护阵兵退走', effects: ['rep commons +1'], goto: 'a3_05' },
      { text: '（待写·战斗败）先保全己方装备，丢下私人物资撤开', effects: ['gold -25'], goto: 'a3_05' },
    ],
  },

  a3_05: {
    id: 'a3_05',
    title: '还在跳的林垣',
    loc: '林垣高庙', date: '1754年',
    text: ['（待写）一句话提要：主角回到暗墙旁，庙心还在座上。读 temple_lamwun_secured：旧班仍在、坏的是地面设施，或只有新看守守着最深处、暗室积水更重。商人当面摆出60钱，另许介绍坎诺商馆的生意。主角推回这笔钱、剪断只能整件出售的钻轴把整钻拆成泵具修庙，收钱把钻交给明知要盗庙的人，还是封存不修。不改 temples_saved。'],
    choices: [
      { text: '（待写）读旧构件上同行留下的刻记', tag: '侏儒', if: 'is.gnome', once: true, effects: ['rep cannorians +1'] },
      // 检定：arcana DC14，party:true，有 temple_lamwun_secured +2。成功省出一套民用零件，失败耗掉备用件，修理照样完成。
      { text: '（待写·检定成功）推回这60钱，把整钻拆成林垣的泵具', effects: ['flag lamwun_restored', 'world wards +1', 'world folk +1',
        { if: 'party.belan', then: ['flag belan_task_done', 'quest q_belan done'] }], goto: 'a3_06' },
      { text: '（待写·检定失败）推回这60钱，把整钻拆成林垣的泵具，耗掉备用件', effects: ['flag lamwun_restored', 'world wards +1',
        { if: 'party.belan', then: ['flag belan_task_done', 'quest q_belan done'] }], goto: 'a3_06' },
      // 实物随商人的车运走，本场不能再拿同一件钻修庙，不设修复标记。贝兰不在队时不设 belan_left。
      { text: '（待写）收下60钱，把钻交给来买的人', effects: ['gold +60', 'rep cannorians +2',
        { if: 'party.belan', then: ['flag belan_left', 'companion -belan', 'quest q_belan fail'] }], goto: 'a3_06' },
      { text: '（待写）封存钻头，暂不修理', goto: 'a3_06' },
    ],
  },

  a3_06: {
    id: 'a3_06',
    title: '谁来承担缺粮',
    loc: '天楼救济处', date: '1755年',
    text: ['（待写）一句话提要：一批已验收的粮被第二次记作海运损耗。沈砚在队时由他调阅凭证发现，不在则主角从两张收条发现。主角越过官署公开原始凭证让船户、仓工、领粮人共同复核，留城官署收回给主角的通融。或把原件交给官署销毁、先按旧账接下一批船，救济船按期卸粮让眼前饥民吃上饭，一位家属却被告知仍要替死者赔亏空。或封存等来年。'],
    choices: [
      // 公开复核无骰减债，另付天楼声望 -2（官署收回通融），这项代价不加回债务。检定：investigation DC14，party:true，有 shenyan_records_open +2“村里留着抄本”，只用来找活着的经手人。
      { text: '（待写·检定成功）公开原始凭证，找到仍活着的经手人', effects: ['flag debt_accounts_saved', 'var debt -15', 'var debt_saved +15', 'rep tianlou -2', 'rep commons +1',
        { if: 'party.shenyan', then: ['flag shenyan_task_done', 'quest q_shenyan done'] }], goto: 'a3_07' },
      { text: '（待写·检定失败）公开原始凭证，陪家属一起补验', effects: ['flag debt_accounts_saved', 'var debt -15', 'var debt_saved +15', 'rep tianlou -2',
        { if: 'party.shenyan', then: ['flag shenyan_task_done', 'quest q_shenyan done'] }], goto: 'a3_07' },
      // 亏空压给死去的运粮工，不减债。
      { text: '（待写）把原件交给官署销毁，先按旧账接下一批船', effects: ['rep tianlou +1', 'world folk +1',
        { if: 'party.shenyan', then: ['flag shenyan_left', 'companion -shenyan', 'quest q_shenyan fail'] }], goto: 'a3_07' },
      { text: '（待写）封存凭证，等来年再查', goto: 'a3_07' },
    ],
  },

  a3_07: {
    id: 'a3_07',
    title: '送到狐仙面前的话',
    loc: '木林外祠院', date: '1756年',
    text: ['（待写）一句话提要：四位灵域之母指定的书记接管了递消息的差事。林白蘅请主角删去围城死伤，冷狐狸的声音在帘后认出主角，要求把没删过的消息再读一次。读 gd_river_cargo_saved：书记必须承认1752年东堤至天楼整段航道整年自由通行，十七船船主已回乡。读 gd_shrine_freed：整座运粮营获释的人中有人就在祠外作证。白苇在队愿以姓名担保证言。'],
    first: ['flag four_mothers_ruled', 'codex four_mothers'],
    choices: [
      // §17 钩子：释放五名信使，当众废除四母先审后送的筛信规矩，书记交出截信签牌，冷狐狸此后直接收信。四母仍掌其他政务，不算全灵域臣服，全局仍留 a3_12 入口。
      { text: '（待写·神）把扣下的信摆出来，废掉先审后送的规矩', tag: '神', if: 'is.god && !flag.gd_messengers_freed', once: true,
        effects: ['flag gd_messengers_freed', 'world folk +2'] },
      // 两项互斥，只打开一次通话，不推翻政变。
      { text: '（待写）坚持带伤者当面作证', effects: ['rep spirits +1', 'rep yinquan -1'], goto: 'a3_08' },
      { text: '（待写）公开保留两份，请祠民一同来读', effects: ['rep commons +1'], goto: 'a3_08' },
    ],
  },

  a3_08: {
    id: 'a3_08',
    title: '留下白苇这个人',
    loc: '木林议事祠', date: '1756年',
    text: ['（待写）一句话提要：四母要求尚独立的狐灵归回，林白蘅说这是白苇对旧祠应尽的责任。读 gd_messengers_freed：信使把本场原话直接送到冷狐狸面前，林白蘅只能当面提要求，否则消息仍由四母选过再送。白苇在队且没有回归时，她明确拒绝让四母替自己决定，见过神废筛信规矩时说自己的名字也该由本人保管。已回归的只是狐仙中一声熟悉的提醒，从未入队或不在场时主角面对处境相同的狐灵。'],
    first: ['level 7'],
    choices: [
      // 白苇在队时两项互斥。无战斗，无神格导致离队。正文应让玩家先作这个决定。
      { text: '（待写）支持她，让她自己回答四母', if: 'party.baiwei && !flag.baiwei_left', once: true,
        effects: ['flag baiwei_kept_self', 'flag baiwei_task_done', 'quest q_baiwei done', 'rep spirits +1', 'rep yinquan -1'] },
      // 林白蘅让关卡记住这份名册，f_03 洞察因 baiwei_surrendered 加2，但 lingyuk_passage 没有这项人情也照样必得。
      { text: '（待写）明知她反对，仍把她交给四母', if: 'party.baiwei && !flag.baiwei_left && !flag.baiwei_task_done', once: true,
        effects: ['flag baiwei_surrendered', 'flag baiwei_left', 'rep yinquan +2', 'companion -baiwei', 'quest q_baiwei fail'] },
      // 两项承担不同对象，互斥，都不消除政变。
      { text: '（待写）为祠户争取不被征作民兵的纸面证明', effects: ['rep commons +1'], goto: 'a3_09' },
      { text: '（待写）给愿意离开的狐灵作去向担保', effects: ['rep spirits +1'], goto: 'a3_09' },
    ],
  },

  a3_09: {
    id: 'a3_09',
    title: '猩红的引路灯',
    loc: '烟河中段废驿', date: '1758年',
    text: ['（待写）一句话提要：两年过去，成群小灵绕开有人守的高庙，集中去没人守的旧驿。主角沿足迹找到被迫搬运链条的人，庙祝的祭司用死庙心存气。读前五庙 secured 说明哪些庙他没能夺下。贝兰在队认出拼起来的供气接头，沈砚在队指出这是在用死庙心存气。'],
    choices: [
      { text: '（待写）教搬运者用香灰标出不会被引回的退路', tag: '猎灵', if: "origin == 'hunter'", once: true, effects: ['rep commons +1'] },
      { text: '（待写）教逃出的工人识别存气盏', tag: '施法者', if: 'is.caster', once: true, effects: ['rep commons +1'] },
      // 检定：survival DC15，party:true，猎灵出身 +2。成功先放走搬运者再开战，失败惊动祭司直接开战。
      { text: '（待写·检定成功）沿异常足迹找到关人的地方，先放人', once: true, effects: ['rep commons +1'] },
      { text: '（待写·检定失败）惊动了祭司', once: true },
      // 战斗：7级，s1751_blood_priest×1、s1751_chain_acolyte×3（§16.3），special 踢翻存气盏，acrobatics DC15，成功敌方 3d6 force。
      { text: '（待写·战斗胜）救出搬运者，记下死心的去向', effects: ['flag deadheart_tracks'], goto: 'a3_10' },
      // 败或逃：另有主角 hp -5 且保1，由正文作者补。
      { text: '（待写·战斗败）带一名逃出的工人撤到路边', effects: ['world folk -1', 'flag deadheart_tracks'], goto: 'a3_10' },
    ],
  },

  a3_10: {
    id: 'a3_10',
    title: '先让这一季长出来',
    loc: '东堤与青浦之间', date: '1758年',
    text: ['（待写）一句话提要：同年入秋，天楼仍靠海路，乡间有田却缺牲口和运粮人。主角留到秋粮归仓，组织泵具、换工和短程转运计入下一期供给，或把时间用在追踪庙祝，不能两项都得。读 gd_river_cargo_saved：1752年自由通行的十七船船户送来不收租的驳船，承认整段航道当年的恩惠。'],
    choices: [
      // 地方供给无骰减债。检定：nature DC14，party:true，有 lamwun_restored +2“有能用的泵具”，成功另得余粮。
      { text: '（待写·检定成功）组织地方供给，安排田块轮流引水', effects: ['flag debt_local_saved', 'var debt -15', 'var debt_saved +15', 'rep cannorians -1', 'world folk +1'], goto: 'a3_11' },
      { text: '（待写·检定失败）组织地方供给，余粮少一些', effects: ['flag debt_local_saved', 'var debt -15', 'var debt_saved +15', 'rep cannorians -1'], goto: 'a3_11' },
      // 与地方供给收益相同且互斥，代价也相同，同样坎诺人声望 -1（二-19）。
      { text: '（待写）请愿意守约的渠灵参与分水', tag: '共约', if: "faction == 'accord'", effects: ['flag debt_local_saved', 'var debt -15', 'var debt_saved +15', 'rep cannorians -1'], goto: 'a3_11' },
      { text: '（待写）把这一季用在追踪庙祝', effects: ['rep dragon +1'], goto: 'a3_11' },
      // §17 钩子：青浦全县秧田当季成熟，守仓老人亲手打开空仓，县仓留足冬粮和下一季种粮，原三百亩包括在内。
      // 同时完成原有的一项地方供给，只减一次15。gd_05 的两岸三季稻与全债清偿另算，正史余额至少50。
      { text: '（待写·神）让青浦全县的秧田在这一季成熟', tag: '神', if: 'is.god',
        effects: ['flag gd_local_harvest', 'world folk +2', 'flag debt_local_saved', 'var debt -15', 'var debt_saved +15'], goto: 'a3_11' },
    ],
  },

  a3_11: {
    id: 'a3_11',
    title: '锁链接不到的地方',
    loc: '鳝鱼田外堤', date: '1759年',
    text: ['（待写）一句话提要：主角追上沿河铺设的红索，希纳加拿死庙心当锁头连起夺到的卫星高庙，要第二次对烟河动手（1751春试钻另算）。逐一读五庙 secured，守住的没落进链网。主角在堤上看见对岸庙台上的希纳加，隔水听他说只差让烟河认一条新规矩。锁头和死庙心都在对岸，够不到，眼前只是一段支索，砍断会让水立即推向堤后村镇。主角安排救援。不设洪灾，不预扣死亡。'],
    choices: [
      // 检定：insight DC15，party:true，有 deadheart_tracks +2。失败仍由村民报出低地居民位置。
      { text: '（待写·检定成功）看出他害怕大灵挣脱，指出最先受冲击的支堤', if: '!flag.flood_staging_ready', once: true, effects: ['flag flood_staging_ready'] },
      { text: '（待写·检定失败）由村民报出低地居民位置', if: '!flag.flood_staging_ready', once: true },
      // 两项互斥，只影响救援细节。
      { text: '（待写）派地方守庙人去东堤', effects: ['rep commons +1'], goto: 'a3_12' },
      { text: '（待写）请旧船户先备好船', effects: ['rep spirits +1'], goto: 'a3_12' },
    ],
  },

  a3_12: {
    id: 'a3_12',
    title: '水还没有越堤',
    loc: '烟河主堤', date: '1759年',
    text: ['（待写）一句话提要：水抬到堤边还没漫出，庙祝在红索另一端想让主角退开。持 yanhe_heard 时烟河说“我不戴锁，挡路的都得淹”，主角把柳埠撤离信交给等候的人。普通主角或继续救援的神去守已经安排的退路。'],
    // first 只记日期与地点，不设 flood_happened，不扣民生。
    choices: [
      { text: '（待写）去守已经安排的退路：上堤顶指挥', effects: ['flag rescue_dyke'], goto: 'a3_13' },
      { text: '（待写）去守已经安排的退路：去渡口抬伤者', effects: ['flag rescue_boats'], goto: 'a3_13' },
      // 神线入口（§13.1、裁定 1）：只设 gd_mid 与 gd_from_a3，清同组其余标记，不动局势，不设 once，不写 reqText。
      // 灵潮 -2 只在 gd_01 出手时结算一次。非神由 gd_01 退回本场。
      { text: '（待写·神）独自上堤，让烟河和锁它的人一起停手', tag: '神', if: 'is.god',
        effects: ['flag gd_mid', 'flag gd_from_a3', 'unflag gd_early', 'unflag gd_late', 'unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_f'],
        goto: 'gd_01' },
    ],
  },

  a3_13: {
    id: 'a3_13',
    title: '河挣开的那一下',
    loc: '东堤与青浦', date: '1759年',
    text: ['（待写）一句话提要：烟河自己挣开，希纳加没能驾驭它，水越过广域河岸。按 rescue_dyke 或 rescue_boats 写主角指挥已安排的人。救援档只读冻结的 temples_saved，有 yanhe_heard 则柳埠的人先走了。收尾直说洪水和饥荒造成四百多万人死亡。'],
    // 救援档：0—2 只保东堤，3—5 另保青浦（§4.4）。
    first: ['flag flood_happened', 'flag flood_cause_known', 'world folk -2', 'world tide +2', 'codex flood_1759', 'quest q_main stage 6',
      'flag flood_dongdi_saved',
      { if: 'var.temples_saved >= 3', then: ['flag flood_qingpu_saved'] },
      { if: 'flag.yanhe_heard', then: ['flag liubu_evacuated'] }],
    // 本场不再让玩家重选救援船还是守堤口，直接读 a3_12 设的 rescue_boats 或 rescue_dyke（二-19）。
    choices: [
      // 检定：athletics DC16，party:true，有 flood_staging_ready +2。
      { text: '（待写·检定成功）救出最后一根屋梁上的八个人', effects: ['flag flood_eight_saved', 'rep commons +1'], goto: 'a3_14' },
      // 失败另有主角轻伤，hp 由正文作者补。
      { text: '（待写·检定失败）援船带出抓住绳子的人', goto: 'a3_14' },
    ],
  },

  a3_14: {
    id: 'a3_14',
    title: '名字回到岸上',
    loc: '东堤灾民安置处', date: '1760年',
    text: ['（待写）一句话提要：回乡人把村名写在帐棚外。读 gd_local_harvest、liubu_evacuated、flood_dongdi_saved、flood_qingpu_saved、flood_eight_saved 写安置资源和来登记的人。主角先修住处还是先修通往各庙的路，是否把亲历的套灵过程封存为私人记录。'],
    first: ['flag famine_recorded'],
    choices: [
      // 不封存就直接走，不另建选项。起因始终只有主角和庙祝知道。
      { text: '（待写）把亲历的套灵过程封存为私人记录', if: '!flag.flood_testimony_kept', once: true, effects: ['flag flood_testimony_kept'] },
      // 两项互斥。
      { text: '（待写）让能工作的人先修住处', effects: ['world folk +1'], goto: 'a3_15' },
      { text: '（待写）先修通往各庙的路，换下季粮食稳定送入', effects: ['world truce +1'], goto: 'a3_15' },
    ],
  },

  a3_15: {
    id: 'a3_15',
    title: '别让活人替旗子死',
    loc: '天楼外安置道路', date: '1760年',
    text: ['（待写）一句话提要：灵域的四具起兵亡灵守着弃置军旗，把过路者都当成截粮的人。主角先把难民引到挡矢的土坎，或把亡灵引离运粮车，再割断引灵旗绳。韩肃在队连起旧日伤俘交接，白苇在队指出旗上附着的小灵。'],
    choices: [
      // 战斗：7级，s1751_risen×4（§16.3），special 割断引灵旗绳，sleight DC15，成功 end:win。
      { text: '（待写·战斗胜）割断旗绳，队伍通行', effects: ['rep commons +1'], goto: 'a3_16' },
      // 败或逃：另有主角 hp -5 且保1，由正文作者补。一车个人补给留在路上。
      { text: '（待写·战斗败）掩护难民沿土沟撤开', goto: 'a3_16' },
    ],
  },

  a3_16: {
    id: 'a3_16',
    title: '最后一列人',
    loc: '龙令退路上的民道', date: '1761年',
    text: ['（待写）一句话提要：龙令又要缩短防线，军官提议把难民留在主路挡追兵。韩肃在队拒绝拿没有武器的人当路障。主角放伤兵和难民先走、自己顶住追兵的箭压后，一车救济粮留在路上，或把难民留在主路先让军队越过隘口，两军后卫因此按约撤过下一处狭口。最后一辆车分给药材还是粮种。两种决定都不改变城债。'],
    choices: [
      // 检定：medicine DC14，party:true，有 hansu_prisoners_returned +2“曾共同交接过伤员”。失败改用担架。
      { text: '（待写·检定成功）判断哪些伤员不能坐大车，安排两辆平车', once: true, effects: ['world folk +1'] },
      { text: '（待写·检定失败）改用担架，队伍走得更慢', once: true },
      // 写正文时：压后或留在主路是一个决定，车给药材或粮种是另一个决定，两两组合。
      // 压后：主角 hp -4 且保住至少1点（骨架不写 hp），一车救济粮丢在路上 folk -1。韩肃实际在队且任务未失败才设 hansu_task_done。
      { text: '（待写）放伤兵和难民先走，自己带人压后，车给药材', effects: ['world folk -1', 'rep commons +1', 'world truce +1', 'world folk +1',
        { if: 'party.hansu', then: ['flag hansu_task_done', 'quest q_hansu done'] }], goto: 'a3_17' },
      { text: '（待写）放伤兵和难民先走，自己带人压后，车给粮种', effects: ['world folk -1', 'rep commons +1', 'world truce +1', 'rep commons +1',
        { if: 'party.hansu', then: ['flag hansu_task_done', 'quest q_hansu done'] }], goto: 'a3_17' },
      // 留在主路：不扣血、不丢粮，truce +2，军官把这项合作记在主角名下。韩肃在队时带愿意留下的护卫转身护人，不写成向追兵投降。
      { text: '（待写）把难民留在主路，先让军队越过隘口，车给药材', effects: ['world truce +2', 'world folk +1',
        { if: 'party.hansu', then: ['flag hansu_left', 'companion -hansu', 'quest q_hansu fail'] }], goto: 'a3_17' },
      { text: '（待写）把难民留在主路，先让军队越过隘口，车给粮种', effects: ['world truce +2', 'rep commons +1',
        { if: 'party.hansu', then: ['flag hansu_left', 'companion -hansu', 'quest q_hansu fail'] }], goto: 'a3_17' },
    ],
  },

  a3_17: {
    id: 'a3_17',
    title: '往汊津的三条路',
    loc: '烟河西段道路', date: '1762年秋',
    text: ['（待写）一句话提要：又过一年，按 faction 互斥交代来汊津的理由：铁律随龙令退队或持天楼城防联络委任，护庙追希纳加的补给痕迹，共约随灵域大军处理军队与祠民的冲突。同行同伴通过职责表现变化，离队者只写去向。'],
    choices: [
      // 两项互斥，只决定到营时谁先来道谢。本场只到汊津，不提前说庙祝要回天楼空座（推断留给 f_01）。
      { text: '（待写）先送本方的伤者进营', effects: ['world folk +1'], goto: 'a3_18' },
      { text: '（待写）把庙祝锁链补给在附近出现的消息交给另外两边', effects: ['world truce +1'], goto: 'a3_18' },
    ],
  },

  a3_18: {
    id: 'a3_18',
    title: '退到这里',
    loc: '汊津军营外', date: '1762年秋',
    text: ['（待写）一句话提要：龙令退到汊津，诺里科在帐外重排防线。主角把血锁与补给路线摊给诺里科：1759年希纳加只在沿岸高庙接索，少了天楼原座作锁桩，最新一批货到过汊津附近，之后去向未核实。不提前说他将返回天楼空座，留给 f_01 船工。收束读债务与保护区：东堤县城有人住，青浦是否有完整校舍，柳埠是否先撤，天楼尚欠多少，已减三项按事实列出。在队同伴各一句为什么继续追查血锁。'],
    first: ['level 8', 'flag dragon_at_chatzin', 'codex chatzin'],
    choices: [
      // 唯一出口 f_01，仍在汊津同一阵前。
      { text: '（待写）先把庙祝的线索呈给元帅', effects: ['rep dragon +1'], goto: 'f_01' },
      { text: '（待写）先把不让平民卷进去的条件交给灵域', effects: ['rep spirits +1'], goto: 'f_01' },
    ],
  },
};
