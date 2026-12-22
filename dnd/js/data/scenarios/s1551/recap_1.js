export const RECAP = {
  // 光路线 · 第二幕
  a2l_01: [
    '真先知的女儿阿莉亚斯拉起了疑心，拿刀逼你打开圣骨车，你没让她看清，',
    { if: 'flag.ari_believed', text: '她先信了你编的话。' },
    { if: '!flag.ari_believed', text: '她说会自己去查车里的骨头是谁的。' },
  ],
  // sahrek_dead 也可能是 a3l_03 里才死的，那时 sahrek_kept 或 a3l_01_ran 还在
  a2l_02: [
    '贾希德当众交出捂死塞利姆的凶手，是跟你同吃同住八年的豺狼人教士沙雷克，',
    { if: 'flag.sahrek_kept', text: '你留了他一条命。' },
    { if: '!flag.sahrek_kept && (!flag.sahrek_dead || flag.a3l_01_ran)', text: '你把他赶走了。' },
    { if: '!flag.sahrek_kept && flag.sahrek_dead && !flag.a3l_01_ran', text: '他当晚死了。' },
  ],
  a2l_03: [
    '你混进帕西拉加城，让正午的光照到了最恨军团的',
    { if: 'flag.teacher_light', text: '老塾师' },
    { if: '!flag.teacher_light', text: '寡妇' },
    '头上，城门开了，两边没有打起来。',
  ],
  a2l_04: [
    '骆驼商瑟拉迪假扮新娘，把一个想出卖圣骨车秘密的守车兵锁在喜箱里送来，',
    { if: '!flag.a2l_04_blind', text: '{?flag.a2l_04_asked:阿莉亚斯拉亲口告诉你，她花钱买他留车门|他招出阿莉亚斯拉花钱买他留车门}。' },
    { if: 'flag.a2l_04_blind', text: '你抢先喊抓贼，没问出他要说什么。' },
  ],
  a2l_05: [
    { if: "origin == 'book'", text: '你当主审，叫泽隆达尔当众喊了十遍达里安没有抄错，他认了当年是他告发你父亲，' },
    { if: "origin == 'clerk'", text: '你当主审，审了害过你的那罗延，把你戴了九年的“贼”字铁圈锁到了他脖子上，' },
    { if: "origin == 'convert'", text: '你当主审，审了拔你家人牙的卡尔宗，夺回了祖母的两颗牙，' },
    '罚他去营里喂马。',
  ],
  a2l_06: '你钻进圣骨车偷真先知的右臂，撞上早等在里面的阿莉亚斯拉，你们摸黑打了一场，她摸到了父亲的戒指。',
  a2l_06b: '阿莉亚斯拉认出尸骨是她父亲，拆开他留下的信，信上写豺狼人一个不留，她要照着办。',
  a2l_07: [
    '你逼假先知说实话，“万族皆可承光”是她编的，三千老兵也早就死了，',
    { if: 'flag.gnolls_warned', text: '你把灭族信告诉了三万豺狼人。' },
    { if: '!flag.gnolls_warned && flag.a2l_07_one', text: '灭族信你只告诉了一个豺狼人。' },
    { if: '!flag.gnolls_warned && !flag.a2l_07_one', text: '你没把灭族信告诉豺狼人。' },
  ],
  a2l_08: [
    '你拿指骨跟阿莉亚斯拉比箭赌那封灭族信，贾希德带骑兵冲进来搅了局，',
    { if: 'flag.ari_men_killed', text: '踩死了二十三个老弓手，' },
    '她说明年得胜节要当着全军念信。',
  ],
  a2l_09: '罗阇国王在河心的船上见你，他早知道是阇耶僧毒死了王后，血爪家的水鬼来凿船，国王拖着你游回了岸。',
  a2l_10: '假先知讲经时脸变成了死人，三岛城外的人没有喊妖怪，反而排队求她变成自己死去的亲人，她变了一整天。',
  a2l_11: '你们起誓不杀城里一个人，罗耶瓦沙帕尔开了城，豺狼人跟城里人坐到一桌，天一黑，阿莉亚斯拉敲响了钟。',
  a2l_12: '阿莉亚斯拉在钟楼上当众念了灭族信，精灵和豺狼人在城里互相残杀，圣骨车也烧了。',
  a2l_13: [
    '那一夜死了四千人，你上钟楼拦阿莉亚斯拉，',
    { if: 'flag.gd_night || (is.god && !flag.throat_cut)', text: '接住她的箭，吹灭了满城的火，' },
    { if: '!flag.gd_night && (!is.god || flag.throat_cut)', text: '她一箭射穿了你的喉咙，' },
    { if: 'visited.a3l_01', text: '你留在了军团。' },
    { if: '!visited.a3l_01 && visited.a3h_01', text: '你坐船投了罗阇。' },
    { if: '!visited.a3l_01 && !visited.a3h_01 && visited.a3d_01', text: '你混进了填城壕的队伍。' },
    { if: '!visited.a3l_01 && !visited.a3h_01 && !visited.a3d_01', text: '你把指骨给了贾希德，带塞利姆的尸骨回家。' },
  ],

  // 光路线 · 第三幕
  a3l_01: [
    { if: 'flag.a3l_01_tower', text: '钟楼下，你挡在一个豺狼人少年前面，还是没有护住他。' },
    { if: '!flag.gd_night', text: '你喉咙中箭，只剩气声，' },
    { if: 'flag.gd_night', text: '你一开口就塌房子，不敢说话，' },
    '要靠一个豺狼人替你喊话，死了儿子的豺狼老兵拿刀要杀他，你把他救了下来。',
  ],
  a3l_02: '你站到两军中间，让那个豺狼人替你喊了三句话。精灵百夫长当众认了，钟楼那夜砍死老兵儿子的是他。老兵没有要他的命，两边没有打起来。',
  a3l_03: [
    { if: '!flag.sahrek_dead || flag.sahrek_kept || flag.a3l_01_ran', text: '阿莉亚斯拉要你交出沙雷克的头，才放三万豺狼人走，山口却埋了弓手，' },
    { if: 'flag.sahrek_dead && !flag.sahrek_kept && !flag.a3l_01_ran', text: '阿莉亚斯拉要你交出一个豺狼人的头，才放三万豺狼人走，山口却埋了弓手，' },
    { if: '!flag.sahrek_dead', text: '你保住了沙雷克。' },
    { if: 'flag.sahrek_dead && (flag.sahrek_kept || flag.a3l_01_ran)', text: '你点了头，沙雷克死了。' },
    { if: 'flag.sahrek_dead && !flag.sahrek_kept && !flag.a3l_01_ran && !flag.crossed', text: '小兵拉津差点挨了那一刀。' },
    { if: 'flag.sahrek_dead && !flag.sahrek_kept && !flag.a3l_01_ran && flag.crossed', text: '三万人最后都没走。' },
  ],
  // 真的答应阇耶僧以后，杯子和 king_proof 都会收走，那时不提杯子
  a3l_04: [
    '你混进阇耶僧的寿宴端酒，他拿你当哑巴，亲口说王后是他毒死的，解药就抹在他自己的杯沿上',
    { if: 'visited.a3l_04b || item.s1551_claw_cup', text: '，你偷到了那只杯子。' },
    { if: '!visited.a3l_04b && !item.s1551_claw_cup && !flag.claw_deal', text: '，杯子你没偷到。' },
    { if: '!visited.a3l_04b && !item.s1551_claw_cup && flag.claw_deal', text: '。' },
  ],
  a3l_04b: '老朋友毗罗阇在后门拦住你，他也是血爪家的人，交出杯子他全家要死，他还是放你走了。',
  a3l_05: '贾希德在一份老名单上看见自己的名字，想碾碎指骨，你拦住他，他说九岁那年是他许愿让三千死人站起来的。',
  a3l_06: '假先知想上台告诉大家贾达尔早死了，她是个女人，这句话最后没有说成，散场后阿莉亚斯拉提着刀找上了门。',
  a3l_06b: [
    '阿莉亚斯拉问假先知为什么从没叫错她的名字，',
    { if: 'flag.ari_called', text: '听完叫了一声爹，' },
    '左手的刀捅向假先知，右手又把它挡住了，可她说开战那天照样要办完那封信。',
  ],
  a3l_07: '老营长埃兰多偷走指骨，想砸碎它让大家不用打仗，骨头裂了一道缝，你抢了回来，又拦住了两边的兵动手。',
  a3l_08: '你带两百只木筏过河，毗罗阇守在对岸，头三箭都射你，第三箭上拴着拉你过河的绳子，你们上了南岸。',
  a3l_08b: '督战队长逼罗阇弓手射你们，一个小弓手射伤了毗罗阇，你把两边拦了下来，督战队长倒了，八百个弓手跟了你们。',
  a3l_09: [
    '决战前夜，阇耶僧拿小王子的命逼你别提王后的事，说明天会撤走右翼，',
    { if: 'visited.rw_l_01', text: '你假装点头换回王子，打算天亮去劝国王收兵。' },
    { if: '!visited.rw_l_01 && flag.claw_deal', text: '你答应了他。' },
    { if: '!visited.rw_l_01 && !flag.claw_deal && flag.prince_dead', text: '你没救成，王子淹死在河里。' },
    { if: '!visited.rw_l_01 && !flag.claw_deal && !flag.prince_dead && visited.gd_l_01 && !visited.f_l_01', text: '你救下王子，叫两军第二天正午来见你。' },
    { if: '!visited.rw_l_01 && !flag.claw_deal && !flag.prince_dead && (!visited.gd_l_01 || visited.f_l_01)', text: '你没有真答应，王子活着回了家。' },
  ],

  // 光路线 · 决战
  f_l_01: '决战那天右翼逃走了，假先知刮起沙暴，十万人都看不见，蒙眼练箭的阿莉亚斯拉一箭一个，射死了八个豺狼人。',
  f_l_02: [
    '你在沙暴里跟阿莉亚斯拉交手，',
    { if: 'flag.f_lost', text: '你被打倒了，她三次都没射下去，把弓扔给了你。' },
    { if: '!flag.f_lost', text: '你夺下了她的弓，' },
    { if: '!flag.f_lost && flag.ari_dead', text: '杀了她。' },
    { if: '!flag.f_lost && !flag.ari_dead && flag.ari_buried_father', text: '答应以后把指骨给她，跟她爹埋在一起。' },
    { if: '!flag.f_lost && !flag.ari_dead && !flag.ari_buried_father', text: '没有杀她。' },
  ],
  f_l_03: [
    '国王带伤杀到圣骨车前，看见先知是个女人，没有喊破，',
    { if: 'flag.king_hidden', text: '你救活了他，他把王冠给了小儿子，去给王后守坟。' },
    { if: '!flag.king_hidden && flag.walked_away', text: '你不想打了，把指骨卖给贾希德，骑马走了。' },
    { if: '!flag.king_hidden && !flag.walked_away', text: '最后死在车轮旁边。' },
  ],
  f_l_04: [
    '阇耶僧带着三个精灵城主摸进宫，拿刀架着拉津，逼先知在经上加“豺狼除外”，没有得逞，让毗罗阇捆走了。',
    { if: 'flag.heir_theladi', text: '你挑了瑟拉迪当下一位使者。' },
    { if: 'flag.heir_suneta', text: '你挑了苏尼塔当下一位使者。' },
    { if: 'flag.heir_sahrek', text: '你挑了沙雷克当下一位使者。' },
    { if: 'flag.heir_none', text: '你把原话刻在石头上，不立使者。' },
  ],
  f_l_05: [
    '最后一条街一宣誓，贾希德和三千老兵就得死，你拖了一年，让老兵们都回了趟家，',
    { if: '!flag.f_l_05_day', text: '最后松了手，埃兰多没有等到女儿。' },
    { if: 'flag.f_l_05_day', text: '又多留了一天等埃兰多的女儿，先知为这一天散成了沙子。' },
  ],
  end_light: [
    '你合上了贾希德的眼，三千老兵都走了，一年后你们围着桌子掷骰子，',
    { if: '!flag.f_l_05_day', text: '她从窗口翻进来，坐下喝粥。' },
    { if: 'flag.f_l_05_day', text: '一阵风进来，把那碗粥喝了。' },
  ],

  // 光路线 · 神改写历史
  gd_l_01: [
    { if: 'visited.gd_l_02 && !flag.gd_from_f', text: '你叫两军正午来见你，停住了太阳，' },
    { if: 'visited.gd_l_02 && flag.gd_from_f', text: '你掐灭沙暴，停住了太阳，' },
    { if: 'visited.gd_l_02', text: '接住阿莉亚斯拉射来的箭，又拦下了要为她打起来的豺狼人和精灵。' },
    { if: '!visited.gd_l_02', text: '你想停住太阳，叫两军别打，后来收了手，退回去照凡人的办法接着走。' },
  ],
  gd_l_02: '阇耶僧骑着大象带三百头战象来踩你，你踩住影子，象和人都动不了，国王认定了毒死王后的就是他。',
  gd_l_03: '影子断了人就会死，十万人排队求你断仇人的影子，你没有替他们杀一个人，阿莉亚斯拉把她爹的信交给了你。',
  gd_l_04: '你把十万人的影子系在一起，从此谁砍人谁自己流血，仗不用打了，信上只留了前面六个字，后面的都烧了。',
  gd_l_05: [
    '卡蕾什塔拉尔揭下贾达尔的脸，答了王后那句话，你把影子还给死了一百多年的老兵，他们和贾希德又成了活人。',
    { if: 'flag.gd_elando_rests', text: '只有埃兰多不要，你替他合上了眼。' },
    { if: 'flag.gd_l_05_d', text: '拴着她的那截指骨断了，三千人全跪倒了，又一个一个站了起来。' },
  ],
  gd_l_06: [
    '第十天，没有系影子的阇耶僧拿刀抵住拉津的影子，要一刀杀光十万人，',
    { if: 'flag.gd_l_06_viraj', text: '你按低太阳，毗罗阇把叔父系在了自己脚上。' },
    { if: '!flag.gd_l_06_viraj', text: '你引他露出自己的影子，一脚踩住了他。' },
    { if: 'visited.gd_l_end && flag.gd_l_untied', text: '第三十一天，你把结全解开，让天黑了。' },
    { if: 'visited.gd_l_end && !flag.gd_l_untied', text: '第三十一天，你留着结，让天黑了，迦摩罗再也不能给人开刀。' },
  ],
  gd_l_end: '仗没有打，国王活着，太阳落了山，{?flag.gd_l_untied:结解开了，刀还在地上，没有人再拿它打仗|影子上的结还在}，贾希德和三千老兵一年比一年老。',

  // 光路线 · 凡人改写历史
  rw_l_01: '你叫自己这边五万人放下刀，三百个精灵骑兵不肯，朝你冲来，你拦住他们，又劝先知等半天，过河去找国王。',
  rw_l_02: '你把国王和阇耶僧的酒杯换了位置，阇耶僧不敢喝，毒死王后的事露了馅，他逃回右翼，带八千人反了。',
  rw_l_03: '阇耶僧骗八千人说国王死了，你带精灵和豺狼人过河护住国王，抓住了他，他当众招认是他下毒嫁祸你。',
  rw_l_04: '先知怕弓手动手，刮起沙暴，阿莉亚斯拉在黑里射死十一个豺狼人，你跟她打到弓弦断了，又没让人杀她。',
  rw_l_05: [
    '卡蕾什塔拉尔当着十万人揭下贾达尔的脸，问“万族皆可承光”算不算她，豺狼人先喊了算。',
    { if: 'flag.rw_l_05_d', text: '阇耶僧喊出当年是罗阇人花钱买的凶，两边差点又打起来，你拦住了，账页和灭族信一起烧了。' },
    { if: 'visited.rw_l_06 && flag.rw_l_kept', text: '国王只要念完那句话，老兵就得死，你按住了他的手，她也就走不了。' },
    { if: 'visited.rw_l_06 && !flag.rw_l_kept', text: '你点头让国王念完了那句话，她自由了，贾希德和三千老兵只能活到日落。' },
  ],
  rw_l_06: [
    { if: '!flag.rw_l_kept', text: '贾希德和三千老兵变回会醉会疼的活人，喝了最后一场酒，太阳落山时都死了，你合上了贾希德的眼睛。' },
    { if: 'flag.rw_l_kept && !flag.rw_l_kept_long', text: '三千老兵喝了四十坛酒，没有一个人醉，你答应国王，明年今天让他把话说完。' },
    { if: 'flag.rw_l_kept_long', text: '三千老兵喝了四十坛酒，没有一个人醉，你叫国王等着，等他们自己来跟你说。' },
  ],
  rw_l_end: '仗没有打，国王和小王子都活着，烧掉的村子盖回了两百九十座，有人再想往经上加字，满场的人喊断了他。',
};
