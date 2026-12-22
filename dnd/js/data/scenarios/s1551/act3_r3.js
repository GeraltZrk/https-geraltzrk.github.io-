export const SCENES = {
  a3d_01: {
    id: 'a3d_01',
    title: '一万袋土',
    chapter: '第三幕 · 军 · 一万袋土',
    art: 'ev_undead_army',
    loc: '罗耶瓦沙帕尔内城，沟边',
    date: '1561年秋，天亮到正午',
    text: [
      { if: '!flag.a3d_01_judged && flag.crossed && !flag.gd_night && !is.god', text: '督战队把你拖到中军帐前，按在一张桌子前面。' },
      { if: '!flag.a3d_01_judged && flag.crossed && (flag.gd_night || is.god)', text: '督战队八个人推你，推不动。你自己走到中军帐前，在一张桌子前面站住了。' },
      { if: '!flag.a3d_01_judged && flag.crossed', text: '桌子后面坐着统帅贾希德，正在写今天的阵亡名册。天还没有亮，他已经写到第三页了。' },
      { if: '!flag.a3d_01_judged && flag.crossed', text: '老营长埃兰多一路跟在后面，把你的破毡帽攥在手里。' },
      { if: '!flag.a3d_01_judged && flag.crossed', speaker: '埃兰多', text: '统帅，人是我领回来的。{ta}会吹号，会数人。给{ta}留碗饭，别的我担着。' },
      { if: '!flag.a3d_01_judged && flag.crossed', text: '围过来的人越来越多。有个枪兵从里面挤了出来，把一样东西咣的一声扣在桌上。' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_h', text: '是一顶砸瘪了的头盔，瘪进去的地方能放下一个拳头。' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_h', speaker: '枪兵', text: '去年山剌关下面，我哥戴的就是这个。墙上有人喊放，石头就下来了。喊放的是不是你？' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_h', speaker: '督战的军官', text: '就是{ta}。{ta}在上面守了二十个月，我在下面听了二十个月。' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_h', text: '桌子周围站着的，一半都有弟兄埋在那道墙下面。' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_l', text: '是一把汤勺，勺柄上全是干了的血。他是个豺狼人，两只眼睛肿得只剩一条缝。' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_l', speaker: '枪兵', text: '昨天进城，你起过誓，说城里一个人都不死。我信了。我叫我老婆去给精灵盛汤，她就死在锅旁边。' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_l', text: '那一夜死了四千人。桌子周围站着的，一半还在找自己家里的人。' },
      { if: '!flag.a3d_01_judged && flag.crossed', text: '贾希德搁下了笔。{?flag.throat_cut:他手背上有一圈新牙印，是你昨夜咬的。|}' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_h', speaker: '贾希德', text: '国王不要你了，你才想起我们？' },
      { if: '!flag.a3d_01_judged && flag.crossed && flag.rt_l', speaker: '贾希德', text: '先知的车烧了，你护的那句话也没有用了，你才想起我们？' },
      { if: '!flag.a3d_01_judged && flag.crossed', text: '没有人替你说话。埃兰多张了张嘴，看看桌上那样东西，又闭上了。' },
      { if: '!flag.a3d_01_judged && flag.crossed', text: '几百双眼睛等着你开口。', cls: 'blow' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', text: '贾希德把你的名字写进名册，搁下了笔。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', speaker: '贾希德', text: '今天攻内城。{ta}不带刀，背一袋土，走在第一排，去填沟。退一步就砍。埃兰多，刀你拿着，跟在{ta}后面。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', text: '他绕过桌子，亲手把土袋搁在你肩上，凑到你耳边，声音压得只有你听得见。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', speaker: '贾希德', text: '你嘴里那根骨头在，先知就走不了，我那三千老兵就能活。你带着它埋进沟里，谁也挖不出来。别告诉埃兰多。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_h', text: '你一个人走到了内城的沟边。墙头上趴着缺耳什长，跟你守了二十个月关的那一个。他认出了你，没有放箭，扔下来半块饼，砸在你脚前。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_h', speaker: '缺耳什长', text: '昨天给你留的！吃完了滚！老子没有你这个兵！' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_l', text: '你一个人走到了内城的沟边。一支箭扎进了你的土袋。墙头上站着昨天给你开门的那个副将，他带着剩下的人退进了内城。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_l', speaker: '副将', text: '我说过，死一个，我第一个来找你！昨天死了四千！' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_l', text: '他搭上了第二支箭，拉满了，手抖得厉害，没有放。{?flag.a3d_01_name:他看见了你土袋上写的那些名字。|你没有躲，也没有话回他。}' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '你身后的脚步声，走三步，停一步，再走三步。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && !flag.crossed && !flag.gd_night && !is.god', text: '陪你来的五十个弟兄昨夜全倒在这三百步里。后面不该还有人。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && !flag.crossed && (flag.gd_night || is.god)', text: '昨夜城上的箭全扎在你脚边，陪你来的五十个弟兄一个没少，正坐在沟沿上拍土。他们先看见了，张着嘴，忘了合上。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '你回过头。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '一万个人，一人背着一袋土。', cls: 'blow' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', text: '他们的枪全插在营门口的地上。走在最前面的是埃兰多。贾希德派他督战，要他拿刀跟着你。现在刀没了，他肩上也扛着一袋。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && !flag.crossed', text: '他们的枪全插在营门口的地上。埃兰多就站在你旁边，举着督战的刀，跟着你走了一夜。他看了一眼那些人，把刀往地上一插，从第一个人肩上接过一袋土，排进了队里。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', speaker: '埃兰多', text: '让让，孩子，挡路了。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', speaker: '你', text: '军令是叫我一个人填。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', speaker: '埃兰多', text: '军令说退一步就砍，没说不许跟。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && !flag.crossed', text: '人是小兵拉津叫来的。这个只会写自己名字的豺狼人抱着你的号，跑了一夜，二十个营，嗓子已经哑了。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && !flag.crossed', speaker: '拉津', text: '我到每个营就说一句。我说，{ta}一个人替你们填沟去了。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', text: '人是小兵拉津叫来的，就是那个只会写自己名字的豺狼人。他抱着贾希德换下来的旧号，一夜跑了二十个营，嗓子已经哑了。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', speaker: '拉津', text: '我就讲渡口那天。统帅说光照着谁就砍谁，光照了{ta}十年，{ta}还活着。我说，这样的人叫人拿去填沟，你们睡得着？' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed', text: '那个枪兵也在，背着一袋土，走到你旁边，跟你并排站着。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.a3d_01_name', speaker: '枪兵', text: '你袋子上第一个名字是我家的。往左边挪挪，我替你托一把。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.a3d_01_neck', speaker: '枪兵', text: '我没有打够。你先别死，填完了沟，我接着打。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.a3d_01_why', speaker: '枪兵', text: '第三页第一个是我。我自己的坑，我自己来填。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_h && !flag.a3d_01_kam', text: '女医迦摩罗天亮前从内城的水门溜了出来，背着药箱，挨个给人扎伤口，挨个骂。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.a3d_01_kam', text: '女医迦摩罗背着药箱，挨个给人扎伤口，挨个骂。她手腕上还挂着半截囚车上的链子。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.a3d_01_layena', text: '鹰身女妖莱耶娜从天上落下来，爪子里也拎着一袋土。“教士沙雷克死了，他那一袋我替他背，”她说，“不收钱。”' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.a3d_01_sahrek', text: '队伍最后面站着教士沙雷克，背着一袋土，离你远远的，不敢过来。塞利姆是他捂死的，这件事你早就知道了。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.a3d_01_sahrek', speaker: '沙雷克', text: '我倒完这袋就走。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.a3d_01_sahrek', speaker: '你', text: '别走。你欠塞利姆的，走了谁还？' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.crossed && flag.rt_l && !flag.gd_night', text: '迦摩罗昨夜给你的喉咙缝了十七针。你说一个字，漏半个字的气。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.carpenter_alive && !flag.gd_night && !is.god', text: '死人堆里伸出一只手，抓住了你的脚脖子。欠东家三十个金币的木匠抬起头来。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.carpenter_alive && !flag.gd_night && !is.god', speaker: '木匠', text: '谁踩我手？……哦，是你。那没事。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '一万袋土倒下去，沟平了。城头上的弓手看得忘了放箭。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '然后你听见了马蹄声。贾希德骑在马上，背后是八千亲兵，前面站着三千老兵，全军最忠心的三千人，一百年没有退过一步。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', speaker: '贾希德', text: '老兵营，拔刀。从背后砍。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '三千把刀一起出鞘。背土的一万个人手里，只有空口袋。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged && flag.told_ari', text: '一支箭钉在最前面的亲兵脚前。先知的女儿阿莉亚斯拉站在城墙缺口上，又抽了一支：再走一步试试。她只有一个人，挡得住十个，挡不住三千。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '正午到了。光落在你头上，嘴里那根指骨烫得像一块炭。你又听见了那个孩子的声音，十年里每天正午你都听见他，你找遍全营，从来没找到这个孩子。{?flag.crossed && flag.rt_l:昨天进城的时候你回过头，贾希德的嘴唇正跟着那声音在动，你没有来得及问他。|}' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', speaker: '孩子的声音', text: '让他们站起来，带我们回家。' },
      { if: '!flag.a3d_01_turned && flag.a3d_01_judged', text: '老兵的刀已经举过了头顶。' },
      { if: 'flag.a3d_01_turned', text: '三千把刀停在半空。', cls: 'blow' },
      { if: 'flag.a3d_01_turned', text: '三千双靴子自己转了过去。老兵们把背朝着你，刀尖朝着贾希德，把你和一万个背土的人护在中间。他们脸上的表情，比谁都吃惊。' },
      { if: 'flag.a3d_01_turned', text: '贾希德的刀掉在地上。' },
      { if: 'flag.a3d_01_turned', text: '他没有捡。他看着你，嘴唇在动。你看清楚了，他在跟着你念那句话，一个字都没有错。' },
      { if: 'flag.a3d_01_turned', text: '你想起他铺盖下面压着的那件小孩的皮甲，肚子上豁开一道大口子。他说那是他九岁那年穿的。' },
      { if: 'flag.a3d_01_turned', text: '你找了十年的那个孩子就是贾希德。这句话，是他九岁那年喊的。', cls: 'reveal' },
      { if: 'flag.a3d_01_turned', speaker: '贾希德', text: '谁教你的？' },
      { if: 'flag.a3d_01_turned', speaker: '你', text: '你教的。每天正午，教了我十年。' },
      { if: 'flag.a3d_01_turned', speaker: '贾希德', text: '那天我爷爷就剩一截胳膊，我抱着它，求一只沙暴巨灵。她问我家在哪里，我背了一句爷爷的话：凤凰旗插过的地方，都是家。' },
      { if: 'flag.a3d_01_turned', text: '他弯腰去捡刀，第一次没有捡起来。可是八千亲兵还在他背后，等他下一道令。你得抢在他前面。' }
    ],
    first: [
      { if: '!flag.crossed', then: ['flag a3d_01_judged'] },
      { if: 'flag.crossed && flag.rt_l', then: ['quest q_light fail'] },
      { if: 'flag.crossed && flag.rt_h', then: ['quest q_home fail'] },
      { if: 'flag.kamala_jailed', then: ['flag a3d_01_kam', 'unflag kamala_jailed'] },
      { if: 'party.viraj', then: ['companion -viraj', 'flag viraj_foe'] },
      { if: '!party.kamala', then: ['companion +kamala'] },
      { if: '!party.sahrek && !flag.sahrek_dead', then: ['flag a3d_01_sahrek', 'companion +sahrek', 'unflag sahrek_gone'] },
      { if: 'flag.sahrek_dead && !party.layena', then: ['flag a3d_01_layena', 'companion +layena', 'unflag layena_gone'] },
      { if: 'is.god', then: ['flag gd_night'] },
      'world host +2',
      'item +s1551_soil_bag',
      'quest q_duty stage 3'
    ],
    choices: [
      {
        text: '认：是我。{?flag.rt_h:你哥|你老婆}叫什么？我背着名字去',
        if: '!flag.a3d_01_judged',
        effects: ['flag a3d_01_judged', 'flag a3d_01_name'],
        result: [
          { if: 'flag.rt_h', speaker: '你', text: '是我喊的。二十个月，每一次都是我喊的。你哥叫什么？' },
          { if: 'flag.rt_l', speaker: '你', text: '誓是我起的，门是我叫开的。她叫什么？' },
          { speaker: '枪兵', text: '……{?flag.rt_h:阿鲁。会补锅|达雅。会唱歌}。' },
          '你从贾希德手里拿过那支笔，在自己的土袋上写下{?flag.rt_h:阿鲁|达雅}两个字。',
          '枪兵盯着那两个字看了半天，把笔抢过去，递给了身后的人。那个人在下面又写了一个。笔从一只手传到另一只手，转了一圈才回来。',
          '土袋上没有空的地方了。埃兰多数了数，两百一十六个。',
        ],
        goto: 'a3d_01'
      },
      {
        text: '把脖子伸给枪兵：这一刀，你来',
        if: '!flag.a3d_01_judged',
        effects: ['flag a3d_01_judged', 'flag a3d_01_neck', { if: '!is.god', then: ['hp -5'] }],
        result: [
          '你拔出督战官腰上的刀，塞进枪兵手里，自己把领子扯开了。',
          { speaker: '你', text: '是我干的。你来。' },
          { if: '!is.god', text: '他举了三次，没有砍下来。他把刀一扔，一拳砸在你脸上，接着又是一拳。你没有躲。他打到自己蹲在地上，抱着{?flag.rt_h:那顶头盔|那把汤勺}哭出了声。' },
          { if: 'is.god', text: '他一刀砍下来，刀断成了两截。你把另一个军官的刀也抽出来递给他。他砍断了四把，蹲在地上，抱着{?flag.rt_h:那顶头盔|那把汤勺}哭出了声。' },
          '你在他旁边坐了下来。周围的人本来都往前挤，这时候一个一个停住了。',
          { speaker: '枪兵', text: '你欠着。记住，你欠着。' },
        ],
        goto: 'a3d_01'
      },
      {
        text: '冲贾希德说：我来拦你。那三页名册，你念',
        if: '!flag.a3d_01_judged',
        effects: ['flag a3d_01_judged', 'flag a3d_01_why', 'world host +1'],
        result: [
          { speaker: '你', text: '我来拦你填沟。仗还没有打，三页死人已经写好了。你念给他们听。' },
          '贾希德拿手按住了名册。你抢先抽出第三页，举到了火把下面。',
          '枪兵识字不多，自己的名字他认得。他凑过来看了一眼，脸上的血色全没有了。',
          { speaker: '枪兵', text: '第一个是我。我还没死呢。' },
          '人堆里炸开了锅，后面的人都往前挤，要看自己在不在上面。督战队横过枪杆，才把他们顶住。',
          { speaker: '贾希德', text: '第一排总得有人。你要保他，你替他。' },
          { speaker: '你', text: '行。' },
        ],
        goto: 'a3d_01'
      },
      {
        text: '举起指骨，对着三千把刀喊出那句话',
        if: '!flag.a3d_01_turned && flag.a3d_01_judged',
        effects: ['flag a3d_01_turned'],
        result: [
          '你把指骨吐在手心，举过头顶，迎着刀走过去。',
          { speaker: '你', text: '让他们站起来，带我们回家！' },
          { if: 'flag.crossed && flag.rt_l && !flag.gd_night', text: '缝好的喉咙崩开了两针，喊出来的声音是破的，血沫子喷在最前面那个老兵脸上。他照样听懂了。' },
          '第一排的刀尖已经划破了你的衣服。再往前一寸，就是肉。'
        ],
        goto: 'a3d_01'
      },
      {
        text: '不回头，接着倒土，跟着那孩子一遍一遍念',
        if: '!flag.a3d_01_turned && flag.a3d_01_judged',
        effects: ['flag a3d_01_turned'],
        result: [
          '你背对着三千把刀，弯腰，倒土，嘴里跟着那个孩子念。让他们站起来，带我们回家。',
          '一把刀贴上了你的后颈。拿刀的老兵没有砍，手在抖。',
          { speaker: '老兵', text: '你念的什么？再念一遍。' },
          '你又念了一遍。你听见背后响起一片脚步声，三千个人一起转身的声音。'
        ],
        goto: 'a3d_01'
      },
      {
        text: '唱起祖母哄你睡觉的那支歌',
        tag: '出身',
        if: '!flag.a3d_01_turned && flag.a3d_01_judged && origin == \'convert\'',
        effects: ['flag a3d_01_turned', 'rep faithful +1'],
        result: [
          '你张嘴就唱：他咽下太阳，太阳在肚子里喊疼。',
          '一万个背土的人里有两千豺狼人。他们愣了一下，跟着唱了起来，原来家家的奶奶都唱这一支。歌声一响，老兵们的步子乱了，一四四六年那天，他们也听过豺狼人唱这个。',
          '你趁着这一乱，喊出那孩子的话：让他们站起来，带我们回家！'
        ],
        goto: 'a3d_01'
      },
      {
        text: '叫一万个人先把土放下，这条沟你一袋就填平',
        tag: '神',
        if: '!flag.a3d_01_turned && flag.a3d_01_judged && is.god',
        effects: ['flag a3d_01_turned'],
        result: [
          '你把自己那一袋土倒了下去。沟从左到右合拢，像合上一本书，平得能跑马。',
          '一万个人抱着土袋站在后面，没有地方倒。有人笑出了声，接着笑成一片。城头上的弓手把弓挂在墙上，跪了下去。',
          '老兵的刀还举着，等你说话。你看着他们，把那句话说了出来：让他们站起来，带我们回家。'
        ],
        goto: 'a3d_01'
      },
      {
        text: '指着贾希德告诉全军：喊这句话的孩子就是他',
        if: 'flag.a3d_01_turned',
        effects: ['flag jahid_child_known'],
        result: [
          '他刚把刀捡起来，你的手指头已经指到了他脸上。',
          { speaker: '你', text: '你们打了一百年仗，是因为一个九岁的孩子喊了一句话。那个孩子现在骑在马上，就是他！' },
          '八千亲兵全扭过头，看着自己的统帅。',
          { speaker: '亲兵队长', text: '统帅，您说一句不是，我现在就砍了{ta}。' },
          '当面问贾希德的话，他从来不说假话。他没有说不是。刀又从他手里掉了下去，他拨转马头，走了。',
          '没有人欢呼。三千个老兵站在原地，你看我，我看你。',
          '埃兰多低头看着自己的两条腿。',
          { speaker: '埃兰多', text: '孩子，它们怎么不听我的？' }
        ],
        goto: 'a3d_02'
      },
      {
        text: '把杀塞利姆的军令举到贾希德面前：现在就念',
        if: 'flag.a3d_01_turned && flag.kill_order',
        effects: ['rep legion +1'],
        result: [
          '十年前他下令捂死你的搭档塞利姆，签字的那张纸，你一直贴身带着。你把它举到他的马头前面。',
          { speaker: '你', text: '下令的人，自己来念。' },
          '他看了第一行。他的嘴张开了，圣骨车三个字已经到了嘴边，又咽了回去。他拨转马头就走。',
          '一万个人全看见了：贾希德不怕城上的箭，他怕一张纸。',
          '没有人欢呼。三千个老兵站在原地，你看我，我看你。',
          '埃兰多低头看着自己的两条腿。',
          { speaker: '埃兰多', text: '孩子，它们怎么不听我的？' }
        ],
        goto: 'a3d_02'
      },
      {
        text: '带一万人走过填平的沟，空着手去敲内城的门',
        if: 'flag.a3d_01_turned',
        effects: ['rep raj +1', 'rep commons +1'],
        result: [
          '你走到内城门前，抬手敲了三下。{?flag.crossed && flag.rt_h:出来开门的是国王的卫队长。他弟弟阿周昨天就死在这扇门后面。|}{?flag.crossed && flag.rt_l:门后面是早上朝你射箭的那个副将。|}{?!flag.crossed:门里面连脚步声都没有。|}',
          { speaker: '{?flag.crossed && flag.rt_h:卫队长|}{?flag.crossed && flag.rt_l:副将|}{?!flag.crossed:守将|}', text: '你们的刀呢？' },
          { speaker: '你', text: '插在后面了。开门，今天谁都不用死。' },
          { if: 'flag.crossed && flag.rt_l', text: '门开了一条缝。副将手里还攥着那张弓，数了数一万双空手。“别跟我起誓，”他说，“手举着，一个一个进来。”他站在门边看到最后一个人，才把弓放下。今天内城没有死人。贾希德远远看着，拨马走了。' },
          { if: '!flag.crossed', text: '门开了一条缝，守将探出半个脑袋，数了数一万双空手。他把剑解下来，靠在了墙上。内城破了，一个人没死。贾希德远远看着，拨马走了。' },
          { if: 'flag.crossed && flag.rt_h', text: '他看着你，又数了数你背后一万双空手。昨夜没有锁到你手上的那半副镣铐还在他手里，他扔在你脚边，让开了门。今天内城没有死人。贾希德远远看着，拨马走了。' },
          '没有人欢呼。三千个老兵站在原地，你看我，我看你。',
          '埃兰多低头看着自己的两条腿。',
          { speaker: '埃兰多', text: '孩子，它们怎么不听我的？' }
        ],
        goto: 'a3d_02'
      }
    ]
  },

  a3d_02: {
    id: 'a3d_02',
    title: '谁死在一四四六年',
    loc: '死人营，你的帐篷',
    date: '1561年秋，当天夜里',
    text: [
      { if: '!flag.a3d_02_told', text: '埃兰多把你堵在帐篷角上，刀尖顶着他自己的胸口。' },
      { if: '!flag.a3d_02_told', speaker: '埃兰多', text: '你说。你不说，我就捅下去。' },
      { if: '!flag.a3d_02_told', text: '内城傍晚就空了，守军顺着水道撤走，全营都在喝酒。只有这个待你像亲生孩子的老营长没有喝，坐在你的铺上等了你两个时辰。' },
      { if: '!flag.a3d_02_told && flag.crossed', text: '你现在有五百个弟兄，就是早上最先跟上来的那一批。拉津给起了个名字叫死人营：你的军册上写着死，他们早上也该死在沟里，凑在一起正好。' },
      { if: '!flag.a3d_02_told', speaker: '埃兰多', text: '你今天喊的那句话，我的腿听见，自己就转过去了。三千个人，六千条腿，一起转的。我没有下令。它们听的是谁的令？' },
      { if: '!flag.a3d_02_told', text: '你知道答案。你听了十年正午的喊声，听过先知发火时说漏嘴的话，拼在一起，就是一件事。你宁可再去填一条沟，也不想当着他的面说出来。' },
      { if: '!flag.a3d_02_told', speaker: '你', text: '你先把刀放下。' },
      { if: '!flag.a3d_02_told && flag.elando_heart', speaker: '埃兰多', text: '怕我死？去年骑枪从我胸口穿过去，迦摩罗换了三个地方，都没听见我的心跳。你再说一遍，你怕我什么？' },
      { if: '!flag.a3d_02_told && !flag.elando_heart && flag.pass_held', speaker: '埃兰多', text: '怕我死？去年冬天在山剌关上，一杆枪从我身上捅过去，我自己拔出来一看，枪头是干的。你就在旁边站着，你也看见了。你怕我什么？' },
      { if: '!flag.a3d_02_told && !flag.elando_heart && !flag.pass_held', speaker: '埃兰多', text: '怕我死？我打了一百多年仗，中过四十几支箭，没有躺下过一天。我早就觉得不对了，我就是不敢问。' },
      { if: '!flag.a3d_02_told', text: '他一只手抓着你的领子，另一只手往里用劲。' },
      { if: '!flag.a3d_02_told', text: '刀尖扎破了衣服。', cls: 'blow' },
      { if: 'flag.a3d_02_told', text: '埃兰多坐下去，又站起来，又坐下去。帐篷就这么大，他没有地方可去。' },
      { if: 'flag.a3d_02_told', speaker: '埃兰多', text: '那我是怎么站起来的？' },
      { if: 'flag.a3d_02_told', speaker: '你', text: '贾希德那年九岁。他爷爷让怪物佐迦吃了，他抱着爷爷剩下的那截胳膊，求一只沙暴巨灵：让他们站起来，带我们回家。她把你们全叫了起来，自己变成了先知。' },
      { if: 'flag.a3d_02_told', speaker: '埃兰多', text: '孩子想回家，有什么错？' },
      { if: 'flag.a3d_02_told', speaker: '你', text: '她问家在哪里。他背了一句爷爷的话，凤凰旗插过的地方，都是家。' },
      { if: 'flag.a3d_02_told', text: '所以你们一百年停不下来。每打下一座城，愿望就做完一截。全做完那天，巨灵走，你们三千人一起倒下。', cls: 'reveal' },
      { if: 'flag.a3d_02_told', speaker: '你', text: '贾希德怕的就是这个。每次快打赢了，他就把军情卖给对岸。他前后卖掉了五千个弟兄，好让你们接着活。' },
      { if: 'flag.a3d_02_told && visited.a1_19 && flag.a1_19_vow', text: '你从靴筒里抽出一张带血的字条，放在他手心里。“今晚第三次换岗，东墙，骑兵从天上来。”夜袭山剌的第二天早上你发过誓，要找出写它的人。' },
      { if: 'flag.a3d_02_told && visited.a1_19 && !flag.a1_19_vow', text: '夜袭山剌的第二天早上，你们从死人身上翻出过一张字条：“今晚第三次换岗，东墙，骑兵从天上来。”你一个字都没有忘，背给他听。' },
      { if: 'flag.a3d_02_told && visited.a1_19', speaker: '埃兰多', text: '那天吊过墙去的三十个人，也是他卖的？' },
      { if: 'flag.a3d_02_told && visited.a1_19', speaker: '你', text: '也是他。' },
      { if: 'flag.a3d_02_told && flag.crossed && flag.rt_h', text: '在对岸你见过那些递过来的条子。今天早上把你写进阵亡名册的，也是同一个人的字。' },
      { if: 'flag.a3d_02_told && flag.crossed && flag.rt_l', text: '进城那天他当着你的面认过，连着三夜往城里射信、叫守军死守的，就是他。' },
      { if: 'flag.a3d_02_told && flag.crossed', text: '今天早上贾希德往你肩上搁土袋的时候，叫你别告诉埃兰多。你还是告诉了。' },
      { if: 'flag.a3d_02_told', text: '埃兰多不动了。再开口的时候，他的声音小得像怕吵醒谁。' },
      { if: 'flag.a3d_02_told', speaker: '埃兰多', text: '五千个孩子，换我们三千个老东西？' },
      { if: 'flag.a3d_02_told', text: '他从怀里摸出一面小铜镜，凑到灯下面，照自己左边那半条眉毛。{?flag.elando_mirror:山口开打的前一夜，你陪他照过一次。|}一百年了，缺的那半条没有长出来。' },
      { if: 'flag.a3d_02_told', speaker: '埃兰多', text: '你看看。五千条命，他就换回来这个。' },
      { if: 'flag.a3d_02_told', text: '他把镜子扣在了铺上。' },
      { if: 'flag.a3d_02_told', text: '帐篷外面安静得很，喝酒的声音不知道什么时候停了。' },
      { if: 'flag.a3d_02_told', speaker: '埃兰多', text: '外面那三千个，有一半是我亲手招来的。他们要是知道了，今晚就有人去砍贾希德，也有人去跳河。你说，告不告诉他们？' }
    ],
    first: ['codex s1551_1446', 'codex s1551_zokka'],
    choices: [
      {
        text: '直说：你死了，一四四六年就死了，三千人都是',
        if: '!flag.a3d_02_told',
        effects: ['flag a3d_02_told'],
        result: [
          { speaker: '你', text: '你死了。一四四六年，明见山下，正午。你们三千人，死在同一天。' },
          { speaker: '埃兰多', text: '{?flag.elando_heart:我知道我没有心跳。可是一四四六年？|胡说！}那天先知打赢了佐迦，我亲眼……' },
          '他停住了。抓着你领子的手慢慢松开。',
          { speaker: '埃兰多', text: '我没看见。有匹马压在我身上，我听见自己骨头断了。后来我站起来了，马没有。' },
          '刀从他手里掉下来，扎在地上，晃了很久。'
        ],
        goto: 'a3d_02'
      },
      {
        text: '一把攥住刀刃：要捅，先捅我的手',
        if: '!flag.a3d_02_told',
        effects: ['flag a3d_02_told', { if: '!is.god', then: ['hp -4'] }],
        result: [
          { if: '!is.god', text: '刀刃割进你的手心，血顺着刀身往下淌，淌了他一手背。' },
          { if: 'is.god', text: '刀刃在你手心里卷了起来，像一张纸。' },
          { speaker: '埃兰多', text: '你疯了！松手！松手！' },
          { if: '!is.god', text: '他先扔了刀，扯下袖子来堵你的伤口，堵着堵着，不动了。他看看你的血，又看看自己的虎口。白天扛土袋，麻绳在那里勒开了一道大口子。里面是干的。' },
          { if: 'is.god', text: '他扔了刀，掰开你的手找伤口，一道印子都没有找着。他又看看自己的虎口。白天扛土袋，麻绳在那里勒开了一道大口子。里面是干的。' },
          { if: '!is.god', speaker: '埃兰多', text: '{?flag.elando_heart:没有心跳，我认了。可我的血呢？|我的呢？}孩子，我的血呢？' },
          { if: 'is.god', speaker: '埃兰多', text: '你是神，刀割不动你。可我这一道割开了啊。孩子，我的血呢？' },
          { speaker: '你', text: '一四四六年就流完了。你们三千人，全死在明见山下。' },
          '他坐在那里想了很久。他说他想起来了，那天有匹马压在他身上，他听见自己骨头断了，后来他站起来了，马没有。'
        ],
        goto: 'a3d_02'
      },
      {
        text: '撕开经书的封皮，给他看你爹因为哪句话被砍的头',
        tag: '出身',
        if: '!flag.a3d_02_told && origin == \'book\'',
        effects: ['flag a3d_02_told'],
        result: [
          '封皮里缝着一张你自己描下来的纸，上面是你爹达里安抄的最后一句话。你递过去，埃兰多凑着灯，一个字一个字地念。',
          { speaker: '埃兰多', text: '他没有从肚子里出来。谁没有出来？' },
          { speaker: '你', text: '贾达尔。佐迦把他吞了，他就死在里面。你们三千人跟着他，死在同一天。我爹把这件事抄了下来，贾希德就砍了他的头。' },
          '埃兰多的嘴张了几次。',
          { speaker: '埃兰多', text: '那天有匹马压在我身上，我听见自己骨头断了。后来我站起来了，马没有。我跟人说过，都说我记错了。' },
          '他把那张纸叠好，双手还给你：“你爹没有抄错。”'
        ],
        goto: 'a3d_02'
      },
      {
        text: '翻开他握刀的手，给他看自己的掌纹',
        tag: '出身',
        if: '!flag.a3d_02_told && origin == \'clerk\'',
        effects: ['flag a3d_02_told'],
        result: [
          '你是靠认掌印吃饭的。你掰开他的手，按在灯下面，又把自己的手放在旁边。',
          { speaker: '你', text: '活人的掌纹年年都在变。我看过三万只手，没有一只例外。你这一只，断在哪里就停在哪里，一百年没有长过一丝。' },
          { speaker: '埃兰多', text: '什么人的手才这样？' },
          { speaker: '你', text: '死人的。一四四六年，明见山下，你们三千人全死了。' },
          '他盯着自己的手看，好像那是别人落在他身上的东西。',
          { speaker: '埃兰多', text: '那天有匹马压在我身上，我听见自己骨头断了。后来我站起来了，马没有。' }
        ],
        goto: 'a3d_02'
      },
      {
        text: '把祖母那支歌的意思，一句一句讲给他听',
        tag: '出身',
        if: '!flag.a3d_02_told && origin == \'convert\'',
        effects: ['flag a3d_02_told'],
        result: [
          { speaker: '你', text: '他咽下太阳，太阳在肚子里喊疼。这是我奶奶唱的。咽的是佐迦，太阳就是先知贾达尔。那天先知死了，你们三千人也死了。' },
          { speaker: '埃兰多', text: '后面那句，你奶奶怎么唱的？' },
          '你唱给他听：压在马下的人，听见自己的骨头响。',
          '埃兰多的脸一下子垮了。他慢慢撩起裤腿，小腿上一道歪着长拢的疤，正是马鞍压出来的形状。',
          { speaker: '埃兰多', text: '是我。那匹马，是我的马。它没有站起来。' }
        ],
        goto: 'a3d_02'
      },
      {
        text: '掀开帐帘，说给三千人听',
        if: 'flag.a3d_02_told',
        effects: ['flag vets_know', 'world host +1'],
        result: [
          '你掀开帐帘，吓得退了一步。',
          { text: '三千人就站在外面。', cls: 'blow' },
          '他们已经站了大半夜，你一点声音都没有听见，因为他们从来不用喘气。你从头说到尾，说到太阳晃眼，说到九岁的孩子，说到那五千个被卖掉的人。没有一个人打断你。',
          { speaker: '老兵', text: '怪不得，我的脚气一百年没好。' },
          '他旁边的人笑了，接着三千人都笑了，笑着笑着，十几个人抽出刀，转身就往中军帐走。埃兰多两步跨过去，张开胳膊挡在路中间。',
          { speaker: '埃兰多', text: '我答应过他爷爷，看着他长大。要砍他，先砍我。反正我也死不了。' },
          '刀举着，没有一把落下来。人群里有个老兵举起了手，像学堂里的孩子。',
          { speaker: '老兵', text: '那我们往后，还听贾希德的吗？' },
          '三千张脸一起转过来，看着你。统帅只能有一个，全军的号都挂在号塔上，谁拿到号，谁说了算。'
        ],
        goto: 'a3d_03'
      },
      {
        text: '让埃兰多自己去跟弟兄们说',
        if: 'flag.a3d_02_told',
        effects: ['flag vets_know', 'approval kamala +1'],
        result: [
          '埃兰多整了整衣领，走出帐篷。三千人早就站在外面了，谁也没有出声。他张了三次嘴。',
          { speaker: '埃兰多', text: '弟兄们，我们死了。一四四六年死的。{?flag.elando_heart:我去年就知道自己没有心跳，没敢告诉你们|我也是今晚才知道}。' },
          '很久以后，有个声音从后排传过来：“那我欠你的那顿酒，还算不算？”',
          { speaker: '埃兰多', text: '算！死了也得还！' },
          '三千个人哄地笑了，笑声里有人在干嚎，一滴眼泪都没有，死人流不出来。',
          '迦摩罗站在你旁边，难得没有骂人。她说：“开了三十年方子，没见过这么像样的病人。”说完转过身去，背对着你，把胸前的扣子一颗一颗扣到了最上面。',
          '人群里有个老兵举起了手，像学堂里的孩子。',
          { speaker: '老兵', text: '那我们往后，还听贾希德的吗？' },
          '三千张脸一起转过来，看着你。统帅只能有一个，全军的号都挂在号塔上，谁拿到号，谁说了算。'
        ],
        goto: 'a3d_03'
      },
      {
        text: '只让埃兰多一个人知道，叫他烂在肚子里',
        if: 'flag.a3d_02_told',
        result: [
          { speaker: '埃兰多', text: '行。这种事，一个人难受就够了。' },
          '他掀开帐帘出去。外面不知道什么时候站了一地的老兵，都是听见他嚷嚷找过来的。',
          { speaker: '老兵', text: '营长，出什么事了？' },
          { speaker: '埃兰多', text: '没事。跟孩子拌了两句嘴。都回去睡。' },
          '第二天早上点名，三千个名字，他念得比哪一天都慢。每念一个，他都抬头看一眼那张脸。有个老兵被他看得发毛：“营长，我脸上有字？”',
          '点完名，他走到你面前，眼睛红都红不起来。',
          { speaker: '埃兰多', text: '他们只问我一件事，往后还听不听贾希德的。我怎么说？' },
          '统帅只能有一个。全军的号都挂在号塔上，谁拿到号，谁说了算。'
        ],
        goto: 'a3d_03'
      },
      {
        text: '走出去撒个谎：是圣光叫你们转身的',
        if: 'flag.a3d_02_told',
        check: { skill: 'deception', dc: 16 },
        ok: {
          text: [
            '三千人已经站在外面了。你说得有鼻子有眼，说苏雷尔昨夜托梦给你。老兵们当场跪了一地，有人摸着自己的腿，说怪不得今天这么有劲。',
            '只有埃兰多没有跪。',
            { speaker: '埃兰多', text: '你撒谎的样子，跟贾希德一模一样。' },
            '你脸上像挨了一巴掌。他替你把帐帘放了下来，隔着帘子又说了一句：“圣光有没有说，我们往后听谁的？”全军的号都挂在号塔上，谁拿到号，谁说了算。'
          ],
          goto: 'a3d_03'
        },
        fail: {
          text: [
            { speaker: '老兵', text: '圣光？圣光认得我是左撇子吗？它叫我转的是右脚。' },
            '三千个人看着你，没有一个跪。埃兰多把刀收回鞘里，转身就走，把你一个人晾在三千张脸前面。',
            '天快亮的时候，他托拉津带来一句话：“他们不信你，也不信贾希德了。号塔上那套号，谁先拿到，他们就听谁的。”'
          ],
          effects: ['world host -1'],
          goto: 'a3d_03'
        }
      }
    ]
  },

  a3d_03: {
    id: 'a3d_03',
    title: '第一声号',
    art: 'ev_multi_racial_merc',
    loc: '军团大营，号塔',
    date: '1561年秋，次日',
    text: [
      { if: '!flag.a3d_03_top', text: '你爬上塔顶，贾希德把塔顶那支军号扔给你，反手把刀架在了{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}的脖子上。' },
      { if: '!flag.a3d_03_top', speaker: '贾希德', text: '你吹第一声。谁不听，我当场砍谁。从他砍起。' },
      { if: '!flag.a3d_03_top && origin == \'book\'', text: '泽隆达尔就是那个骑兵校尉，两年里每天早上逼你当着全队喊十遍：我爹是渎神贼。贾希德今早刚封他当副统帅，新肩章还没有缝牢。' },
      { if: '!flag.a3d_03_top && origin == \'clerk\' && !flag.nara_dead', text: '那罗延就是那个倒卖官粮的胖管事，当年反咬你是贼，把铁项圈锁在你脖子上。贾希德今早刚封他当副统帅，新肩章还没有缝牢。' },
      { if: '!flag.a3d_03_top && origin == \'clerk\' && flag.nara_dead', text: '他叔叔就是那个倒卖官粮的胖管事，当年反咬你是贼，把铁项圈锁在你脖子上。叔叔死了，贾希德今早封他当了副统帅，新肩章还没有缝牢。' },
      { if: '!flag.a3d_03_top && origin == \'convert\'', text: '卡尔宗就是那个量牙官，拔归信者的牙，串成珠子卖钱。贾希德今早刚封他当副统帅，他把那串牙挂在了肩章上。' },
      { if: '!flag.a3d_03_top', text: '贾希德专门挑的他。满营五万人，最恨你的就是他，叫他听你的号，比叫他死还难。' },
      { if: '!flag.a3d_03_top && flag.bully_paid && !(flag.crossed && flag.rt_h)', text: '{?flag.crossed:去年|前年}你当着全营叫他还过账，他弯下腰的样子人人都见过。' },
      { if: '!flag.a3d_03_top && flag.bully_paid && flag.crossed && flag.rt_h', text: '去年在山剌，你当着三百个守军叫他还过账，他弯着腰哭的样子，他这辈子都忘不了。' },
      { if: '!flag.a3d_03_top', speaker: '{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}', text: '你吹！你吹什么我都不动！我动一下，我是你养的！' },
      { if: '!flag.a3d_03_top', text: '他喊得全场都听见了，腿抖得像筛子。刀刃下面已经压出了一道红印。' },
      { if: '!flag.a3d_03_top', text: '塔下站着五万人，正午早就过了，今天还没有开饭。昨天三千把刀一转身，军团裂成了两半，一半跟你，一半跟他。他不想让自己人杀自己人，就定了这个赌法：这一声五万人全听了，军团归你。有一个不听，他就砍一个，砍到没有人敢不听，军团还是他的。' },
      { if: '!flag.a3d_03_top && visited.a2d_01', text: '他教过你：第一声他们听，是吓着了。可是今天这第一声，他要叫你看着人头落地。' },
      { if: '!flag.a3d_03_top && flag.d_vanguard', text: '你从油院子里救出来的四千前锋站在最前面，你吹什么他们都肯听。后面还有四万六。' },
      { if: '!flag.a3d_03_top && flag.crossed && flag.rt_h', text: '人群里有人喊：“你前几天还在对岸！”你说对，所以我知道对岸也吃不饱。有几个人笑了。' },
      { if: '!flag.a3d_03_top && flag.crossed && flag.rt_l', text: '人群里有人喊：“你前几天还站在先知的车上！”你说对，所以我知道那车上也没有粮。有几个人笑了。' },
      { if: '!flag.a3d_03_top && rep.legion >= 4', text: '几个跟你打过仗的百夫长站在队伍里，冲你抬了抬下巴，手按着自己手下的肩膀。' },
      { if: '!flag.a3d_03_top && race == \'gnoll\'', text: '豺狼人营好几千张长脸仰着。他们填了一百年的沟，从来没有一个自己人站到过这上面。' },
      { if: '!flag.a3d_03_top && flag.vets_know', speaker: '埃兰多', text: '随便吹！我们又不怕死，让他砍！' },
      { if: '!flag.a3d_03_top', text: '你得想出一声号，连恨你的人都没法不听。', cls: 'blow' },
      { if: 'flag.a3d_03_top', text: '五万人全听了。只有一个人没有听：贾希德自己。' },
      { if: 'flag.a3d_03_top && flag.a3d_03_corpse', text: '你吹的是谁都不许动。他的刀还举着，刀尖往下压了一寸。全场就他一个人动了。' },
      { if: 'flag.a3d_03_top && !flag.a3d_03_corpse', text: '你吹的是开饭。五万人都在往锅那边走，他一个人站在塔顶，提着刀，一步都没有挪。' },
      { if: 'flag.a3d_03_top', text: '规矩是他自己定的，五万人都听见了：谁不听第一声，当场砍谁。广场上慢慢静了，端着碗的人也停住了脚，全仰着头。' },
      { if: 'flag.a3d_03_top', speaker: '新兵', text: '那……统帅自己，算不算？' },
      { if: 'flag.a3d_03_top', text: '贾希德低头看看自己的刀。你认识他这么多年，第一次看见他愣住。' },
      { if: 'flag.a3d_03_top', text: '他把刀掉过头，刀柄朝着你，把自己的后领往下拉了拉。' },
      { if: 'flag.a3d_03_top', speaker: '贾希德', text: '算。规矩是我定的。你来。' },
      { if: 'flag.a3d_03_top', text: '塔下，八千亲兵的刀一起拔了出来。' }
    ],
    choices: [
      {
        text: '吹开饭号：三长一短',
        if: '!flag.a3d_03_top',
        effects: ['flag a3d_03_top', 'world host +1'],
        result: [
          { if: 'visited.a2d_07', text: '是厨子巴卢教你的那一个。他死在漏了风声的夜袭里，死人营把他的锅留了下来，锅里正煮着粥。' },
          '五万人先是一愣，以为又要去收尸。等听明白了，不知道谁先笑的，笑声从前排一直滚到后排。八千亲兵的刀举在半空，肚子先叫了。人全往锅那边跑。',
          '只有刀下面那一个没有动。他憋着气，脸憋得发紫。他的肚子叫了一声，塔下都听得见。',
          '他又忍了三口气，一低头，从刀刃下面钻了出去，连滚带爬下了楼梯。',
          { speaker: '{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}', text: '我不是听{ta}的！我是饿了！' }
        ],
        goto: 'a3d_03'
      },
      {
        text: '吹收尸号：两岸的规矩，号一响谁都不许动',
        if: '!flag.a3d_03_top && flag.truce_call',
        effects: ['flag a3d_03_top', 'flag a3d_03_corpse', 'rep raj +1'],
        result: [
          '号声又慢又长。广场上五万人当场站住，抬到一半的脚都不敢放下来。连塔檐上的鸽子都不叫了。',
          { speaker: '{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}', text: '看见没有！我就不听！我一动都不……' },
          '他喊到一半，自己停住了。他发过誓一动不动。这个号的规矩，就是谁都不许动。',
          { text: '满营最恨你的人，听得最标准。', cls: 'blow' },
          '塔下有人憋笑，憋得直抖。他站在刀下面，动也不是，不动也不是，急得眼泪都要下来了。'
        ],
        goto: 'a3d_03'
      },
      {
        text: '吹集合号：现在就选边，站到我这边来',
        if: '!flag.a3d_03_top',
        effects: ['flag a3d_03_top', 'rep legion +1', { if: '!is.god', then: ['hp -8', 'flag a3d_03_arm'] }],
        result: [
          '三万人跑到了塔下。两万人没有动。有一对兄弟拽着彼此的袖子，走到路中间，撒了手。',
          { speaker: '贾希德', text: '两万个。先从这一个砍起。' },
          '他的刀真的落了下去。你想都没有想，把胳膊伸到了刀下面。',
          { if: '!is.god', text: '刀刃砍进你的小臂，停在骨头上。血喷了{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}一脸。' },
          { if: 'is.god', text: '刀刃在你小臂上崩成两截，断的那一截钉进柱子里，嗡嗡地响。{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}从刀下面抬起头，看看你的胳膊，又看看那截刀。' },
          { speaker: '{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}', text: '你有病啊？我又没有听你的！' },
          { speaker: '你', text: '你不听，也轮不到他砍。' },
          '两万个没有动的人全看见了。你{?is.god:|拿那只没受伤的手}举起号，又吹了一声，三长一短。开饭。这次没有一个人站着不走。'
        ],
        goto: 'a3d_03'
      },
      {
        text: '把号塞给拉津：你来吹第一声',
        if: '!flag.a3d_03_top',
        effects: ['flag a3d_03_top', 'flag lajin_blew', 'approval sahrek +1'],
        result: [
          { speaker: '拉津', text: '我？我只会写两个字，我不会吹这个！' },
          '他鼓起腮帮子，眼睛都瞪圆了。',
          { text: '像一头驴在叫。', cls: 'blow' },
          '五万人笑得直不起腰，刀都丢了。贾希德举着刀，不知道该砍谁。没有人听得出这是什么号，也就没有一个人算不听。',
          { speaker: '贾希德', text: '……你吹的什么？' },
          { speaker: '拉津', text: '开、开饭！' },
          '五万人哄的一声，一边学驴叫一边往锅那边跑。刀下面那个也在笑，笑得没了力气，坐在地上，自己从刀旁边滚走了。'
        ],
        goto: 'a3d_03'
      },
      {
        text: '抡起号砸开他的刀，先把人抢下来',
        if: '!flag.a3d_03_top',
        result: ['你一号砸在刀背上，火星溅了三个人一脸。{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}趴在地上，吓得忘了爬。', { speaker: '贾希德', text: '你救他？行。你们几个，教教{ta}。' }],
        combat: {
          title: '号塔',
          intro: ['三个亲兵从楼梯口冲了上来，把你堵在塔沿上。', { speaker: '亲兵', text: '号放下！统帅叫你吹，没有叫你砸！' }],
          enemies: [{ id: 's1551_provost', n: 3, name: '亲兵' }],
          specials: [
            {
              id: 'stairs',
              name: '踹翻楼梯',
              desc: '把号塔的木楼梯踹翻，让上来的人滚下去',
              check: { skill: 'athletics', dc: 14 },
              success: {
                text: '你一脚踹断楼梯的立柱，冲上来的人连着木板一起滚了下去，摔成一堆。',
                dmgAll: '3d6',
                type: 'bludgeoning',
                applyAll: { cond: 'prone', turns: 1 }
              },
              fail: { text: '楼梯晃了晃，没有断。下面的人抬头看你，吐了口唾沫。' }
            }
          ],
          beats: [
            {
              when: 'round 3',
              effects: ['heal 2d8'],
              text: [
                '塔下有人喊：“接着！”一口铁锅打着转飞上来，正拍在最前面那个亲兵的脸上。',
                { if: 'visited.a2d_07', text: '你认得这口锅。背锅的厨子巴卢死在漏了风声的夜袭里，死人营把他的锅留了下来。他要是还在，准会骂你：我的锅。' },
                { if: '!visited.a2d_07', text: '填沟队的人在塔下敲着碗喊：“快吹！快吹！晚饭还没着落呢！”' }
              ]
            }
          ],
          fleeable: false,
          win: {
            effects: ['flag a3d_03_top', 'rep legion +1'],
            text: [
              '最后一个亲兵把刀放下了。贾希德站在一边看完了，一步都没有动。',
              { speaker: '贾希德', text: '打赢三个。下面还有五万个，你也一个一个打？' },
              '你喘着气，把砸瘪了的号举到嘴边，吹了三长一短。号破了音，可是谁都听得懂。五万人饿了大半天，扔下刀就往锅那边跑。{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑在最前面，头都没有回。'
            ],
            goto: 'a3d_03'
          },
          lose: {
            effects: ['flag a3d_03_top', 'hp -6'],
            text: [
              '一记刀柄砸在你后脑勺上，你从塔沿翻了下去，等着骨头断。你掉在一块篷布上，死人营四十个人扯着四个角，把你接住了。',
              '号还攥在你手里。你躺在篷布上，吹了三长一短。五万人饿了大半天，扔下刀就往锅那边跑。',
              '死人营抬着篷布，连你一起，又把你送回了塔顶。{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}正好从楼梯上往下跑，跟你擦肩过去，手里已经拿着碗了。'
            ],
            goto: 'a3d_03'
          }
        }
      },
      {
        text: '把号放下，开口说一句：都去吃饭',
        tag: '神',
        if: '!flag.a3d_03_top && is.god',
        effects: ['flag a3d_03_top', 'flag tower_won', 'world host +2'],
        result: [
          '你没有喊。五万人每一个都听见了，像是有人在自己耳边说的。',
          '五万人转过身，往锅那边走。刀下面那个也走了，走出十几步才想起来自己发过誓，抱着碗愣在那里。',
          '贾希德低下头，看见自己的脚也在往楼梯那边迈。一步，又一步。他拿刀撑住地，撑不住。',
          { speaker: '贾希德', text: '……我也算？' },
          { speaker: '你', text: '你也算。去排队。' },
          '全军的统帅端着碗，排在队伍最后一个。前面的小兵回头看见是他，吓得把勺子掉进了锅里。',
          '他打到了一碗粥，端着走到你面前。',
          { speaker: '贾希德', text: '今天你抢东西，赢了。下次我跟你抢人。' },
          '他把粥放在台阶上，走了。粥已经结了一层皮，他一口都没有动过。',
          { if: 'origin == \'convert\' && !flag.granny_home', text: '喝完粥，你提着锤子去砸了囚棚的锁。祖母黛瓦骂你来得太慢，问的还是十年前那一句：“车里躺的是谁，看清楚了没有？”你说是真先知，让祖宗吃掉的那一个。她扶着你的肩膀走了出来：“我就说我没有唱错。”' },
          '入冬那天夜里，拉津出去领炭，没有回来。'
        ],
        goto: 'a3d_04'
      },
      {
        text: '接过刀，塞给他一只碗：去排队，排最后一个',
        if: 'flag.a3d_03_top',
        effects: ['flag tower_won', 'world host +1'],
        result: [
          { speaker: '你', text: '第一声号是吃饭，不是砍头。去，排最后一个。' },
          '他看着手里那只空碗。那是死人营的碗，碗边豁了个口子。八千亲兵举着刀，等他下令。',
          '他端着碗，一级一级走下塔，站到了队伍最后面。前面的小兵回头看见是他，吓得把勺子掉进了锅里。',
          '八千亲兵你看我，我看你，把刀插回鞘里，排到了他后面。五万人一条队，谁也分不出谁是谁的人。有个亲兵队长端着碗挤到塔下喊：“大人，明天还有吗？”你说有。',
          '从这天起，开饭听你的，开仗也就听你的了。贾希德端着一碗粥，走到你面前。',
          { speaker: '贾希德', text: '今天你抢东西，赢了。下次我跟你抢人。' },
          '他把粥放在台阶上，走了。粥已经结了一层皮，他一口都没有动过。',
          { if: 'origin == \'convert\' && !flag.granny_home', text: '喝完粥，你提着锤子去砸了囚棚的锁。祖母黛瓦骂你来得太慢，问的还是十年前那一句：“车里躺的是谁，看清楚了没有？”你说是真先知，让祖宗吃掉的那一个。她扶着你的肩膀走了出来：“我就说我没有唱错。”' },
          '入冬那天夜里，拉津出去领炭，没有回来。'
        ],
        goto: 'a3d_04'
      },
      {
        text: '接过刀，照他自己的规矩砍下去',
        if: 'flag.a3d_03_top',
        effects: ['flag a3d_03_cut', 'rep legion +1', 'rep faithful -1'],
        result: [
          '贾希德在你前面跪了下来。{?flag.a3d_03_arm:你伤了一只胳膊，拿另一只手举起了刀|你两只手举起了刀}。塔下五万人一起吸了口气。',
          '刀砍进贾希德的脖子，卡在骨头上。你把刀拔出来，刀上没有血。他拿手把歪掉的脑袋扶正，又把后颈朝你伸了过来。',
          { speaker: '贾希德', text: '没砍断。再来一刀。' },
          '塔下的人离得远，只看见他的头没有掉。亲兵队长已经冲到你背后，一刀朝你后心捅过来。你来不及回头。',
          { text: '有人撞进来，替你挨了这一刀。', cls: 'blow' },
          '是{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}。他肩膀上开了一道大口子，手里还攥着一只空碗，自己都傻了。',
          { speaker: '{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}', text: '谁救你了！我的肩章落在塔上了！我回来拿的！' }
        ],
        combat: {
          title: '八千个不服的',
          intro: [{ speaker: '亲兵队长', text: '统帅跪谁都行，不能跪在{ta}刀下面！上！' }, '{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}抱着肩膀滚到墙角，扯着嗓子喊：“别打我！我是他封的！”'],
          enemies: [{ id: 's1551_provost', name: '亲兵队长', hpMult: 1.4 }, { id: 's1551_provost', n: 2, name: '亲兵' }],
          specials: [
            {
              id: 'horn',
              name: '再吹一声',
              desc: '把号举起来，朝塔下再吹一声开饭',
              check: { skill: 'performance', dc: 14, alt: ['intimidation'] },
              success: {
                text: '三长一短。塔下五万人敲着碗，一起吼：“开饭！开饭！”冲上来的亲兵脚下一乱，撞成了一堆。',
                applyAll: { cond: 'dazed', turns: 1 }
              },
              fail: { text: '你刚吹出半声，队长一把打掉了你的号。' }
            }
          ],
          fleeable: false,
          win: {
            effects: ['flag tower_won'],
            text: [
              { speaker: '贾希德', text: '都住手。{ta}照规矩办的，你们坏了规矩。' },
              '亲兵全停住了。贾希德还跪在你前面，后颈上敞着一道干干的口子。他在等第二刀，连眼睛都没有闭。',
              '你没有砍。你拿刀尖挑下了他后领上那块统帅的金牌。',
              { speaker: '你', text: '砍过了。这个归我。你，下去吃饭。' },
              '五万人看着那块金牌叮叮当当滚下楼梯，过了一会儿，敲碗的声音才响起来，越敲越响。贾希德下了塔，端了一碗粥，又走了回来。',
              { speaker: '贾希德', text: '今天你抢东西，赢了。下次我跟你抢人。' },
              '他把粥放在台阶上，走了。粥已经结了一层皮，他一口都没有动过。',
              { if: 'origin == \'convert\' && !flag.granny_home', text: '喝完粥，你提着锤子去砸了囚棚的锁。祖母黛瓦骂你来得太慢，问的还是十年前那一句：“车里躺的是谁，看清楚了没有？”你说是真先知，让祖宗吃掉的那一个。她扶着你的肩膀走了出来：“我就说我没有唱错。”' },
          '入冬那天夜里，拉津出去领炭，没有回来。'
            ],
            goto: 'a3d_04'
          },
          lose: {
            effects: ['flag tower_won', 'hp -6'],
            text: [
              '你让两个亲兵压在地上，刀尖顶着你的喉咙。',
              { speaker: '贾希德', text: '都住手。{ta}照规矩办的，你们坏了规矩。' },
              '他自己把后领上那块统帅的金牌扯下来，塞进了你手里。',
              { speaker: '贾希德', text: '第一声号，我没有听。该砍，你也砍了。这个归你。' },
              '五万人全看见了。敲碗的声音响了起来，越敲越响。贾希德下了塔，端了一碗粥，又走了回来。',
              { speaker: '贾希德', text: '今天你抢东西，赢了。下次我跟你抢人。' },
              '他把粥放在台阶上，走了。粥已经结了一层皮，他一口都没有动过。',
              { if: 'origin == \'convert\' && !flag.granny_home', text: '喝完粥，你提着锤子去砸了囚棚的锁。祖母黛瓦骂你来得太慢，问的还是十年前那一句：“车里躺的是谁，看清楚了没有？”你说是真先知，让祖宗吃掉的那一个。她扶着你的肩膀走了出来：“我就说我没有唱错。”' },
          '入冬那天夜里，拉津出去领炭，没有回来。'
            ],
            goto: 'a3d_04'
          }
        }
      },
      {
        text: '把号递给他：你也吹一声，看看谁听',
        if: 'flag.a3d_03_top',
        effects: ['flag tower_won', 'rep commons +1'],
        result: [
          '贾希德接过号，吹了集合。这个号他吹了十五年，一个音都没有错。',
          '八千亲兵放下了碗，跑过来，站得笔直。',
          '四万两千人蹲在锅旁边，接着喝粥。',
          { text: '满营只听见喝粥的声音。', cls: 'blow' },
          '过了一会儿，亲兵最后一排有个兵悄悄蹲了下去，把自己的碗又端了起来。他旁边的人看见了，也蹲了下去。',
          '贾希德没有再吹。他把号挂回你脖子上，还替你把绳子理了理。他下了塔，端了一碗粥，又走了回来。',
          { speaker: '贾希德', text: '今天你抢东西，赢了。下次我跟你抢人。' },
          '他把粥放在台阶上，走了。粥已经结了一层皮，他一口都没有动过。',
          { if: 'origin == \'convert\' && !flag.granny_home', text: '喝完粥，你提着锤子去砸了囚棚的锁。祖母黛瓦骂你来得太慢，问的还是十年前那一句：“车里躺的是谁，看清楚了没有？”你说是真先知，让祖宗吃掉的那一个。她扶着你的肩膀走了出来：“我就说我没有唱错。”' },
          '入冬那天夜里，拉津出去领炭，没有回来。'
        ],
        goto: 'a3d_04'
      }
    ]
  },

  a3d_04: {
    id: 'a3d_04',
    title: '每个时辰砍一个',
    art: 'ev_looming_death',
    loc: '亲兵营，刑场',
    date: '1561年冬',
    text: [
      '拉津趴在死亡名册上写自己的名字。写完最后一笔，行刑官就砍。',
      '贾希德抢了你三个人，每个时辰砍一个，等你自己来换。规矩是他定的：死的人要自己在名册上签字，他怕别人把名字记错。',
      '前两个弟兄不识字，按个手印就没了。两张草席盖着，放在木桩旁边，席子下面露出来的脚还穿着你发的新靴子。',
      '拉津识字。今天绑来的三个人里，就他一个会写自己的名字。两个字，他写了半个时辰。',
      { speaker: '行刑官', text: '写快点！' },
      { speaker: '拉津', text: '大人，这个字难写，它有三点水。' },
      { speaker: '行刑官', text: '你半个时辰以前就在写三点水！' },
      { speaker: '拉津', text: '第一次有人要我的名字，我想写得好看一点。' },
      { if: 'flag.groom_drawing && !flag.groom_dead', text: '哑巴马夫阿班赶着粪车把你送进了亲兵营。他就是当年给塞利姆收尸的那个人，舌头让贾希德割了。他拿马粪给你抹了一脸，朝刑场抬了抬下巴。' },
      { if: '!(flag.groom_drawing && !flag.groom_dead)', text: '你混在送炭的人里进了亲兵营，一直走到草料垛后面。再往前，就是八十步空地，一棵草都没有。' },
      { if: 'flag.lajin_school', text: '当年是你送他去沙雷克的学堂念的书。他学会写的第一个字，就是现在要他命的这个字。' },
      { if: 'flag.vanguard_saved', text: '炭车后面还跟着十几个人，全是你从山剌山口的箭下面救回来的填沟老弟兄。他们把扁担攥得死紧，等你点头。' },
      '贾希德坐在雪地里的一把椅子上，没有披斗篷。满场的人都在哈白气，只有他嘴边什么都没有。他不看拉津，他在看营门，他在等你。',
      { if: '(flag.gd_night || is.god) && !flag.crossed', text: '行刑官举刀的手抖个不停。城沟边那一夜他也在，他亲眼看见满天的箭全绕着你扎在土里。' },
      { if: '(flag.gd_night || is.god) && flag.crossed', text: '行刑官举刀的手抖个不停。满营都在传，没有一支箭扎得进你的皮，他也听说了。' },
      '“津”字还差最后一笔，从上往下，一竖。拉津抬起头，看见了你。',
      '他赶紧把头低下去，笔尖悬在纸上，不敢往下落。',
      { text: '他的手抖得厉害，墨快滴下来了。', cls: 'blow' }
    ],
    choices: [
      {
        text: '拔刀冲进去，劫刑场',
        result: ['你从草料垛后面冲了出来。八十步，你跑到第六十步，行刑官才想起来回头。'],
        combat: {
          title: '劫刑场',
          intro: [
            '行刑官一脚踩住拉津的背，刀横了过来。',
            { speaker: '行刑官', text: '统帅说得没错，你真的会自己来。' },
            { if: 'party.sahrek', text: '沙雷克喊了一声“那是我学生”，拿自己的胳膊替拉津挡了第一刀。那条胳膊后来吊到了年底。' }
          ],
          enemies: [{ id: 's1551_provost', name: '行刑官' }, { id: 's1551_provost', n: 2, name: '督战队' }],
          specials: [
            {
              id: 'stake',
              name: '砍断铁链',
              desc: '砍断木桩上锁着拉津的铁链',
              check: { skill: 'athletics', dc: 15 },
              success: { text: '铁链断了。拉津抱着名册滚到你脚边，笔还叼在嘴里。', end: 'win' },
              fail: { text: '火星溅了拉津一脸，铁链只断了一半。拉津喊：“偏了！左边一点！”' }
            }
          ],
          fleeable: false,
          win: {
            effects: ['flag kill_order', { if: '!item.s1551_kill_order', then: ['item +s1551_kill_order'] }],
            text: [
              '行刑官的刀飞了出去，公文匣翻在雪里，纸撒了一地。最下面压着一张发黄的底档：圣骨车两名车夫，塞利姆，{pc}，即刻处死。签字的地方写着贾希德。',
              '你把它捡起来，揣进怀里。剩下的督战队把刀全扔了，没有人想替一张椅子拼命。',
              '贾希德自己走了过来，掏出钥匙，替拉津开了手上的镣铐。',
              { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
              { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
              '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
              '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
              '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
              { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
            ],
            goto: 'a3d_05'
          },
          lose: {
            effects: ['flag lajin_dead'],
            text: [
              '两个督战队把你按在雪里，刀举到了你的脖子上面。',
              '拉津看看你，又看看名册。他忽然不抖了，一笔拉了下来，又直又稳。',
              { speaker: '拉津', text: '我写完了。你快走。' },
              { text: '刀落在了他身上。', cls: 'blow' },
              '贾希德站在木桩旁边，手里捏着开锁的钥匙。他晚了一步。',
              { speaker: '贾希德', text: '我本来是要放他的。他平时写字，没有这么快。' },
              '他叫人松开你。没有一个人敢看你的脸。你把那一页名册撕了下来，拉，津，两个字，一笔都不少。',
              '死人营在河边给他挖了坑。你照着那一页，把两个字描到木牌上，描了半个时辰。五百个人排着队从木牌前面走过去，每人念一遍。',
              '过了半个月，河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
              { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
            ],
            goto: 'a3d_05'
          }
        }
      },
      {
        text: '冲拉津喊：写错了，划掉重写！',
        check: { skill: 'deception', dc: 13 },
        ok: {
          text: [
            '行刑官真的弯下腰去看字。',
            { speaker: '行刑官', text: '哪里错了？' },
            { speaker: '拉津', text: '对啊，哪里错了？' },
            '他把名字划掉，另起一行，从三点水重新写起。满场的督战队伸着脖子等，有人憋不住笑了一声，接着全笑了，连贾希德的肩膀都动了一下。刀还举着，可是谁也砍不下去了。',
            '贾希德自己走了过来，掏出钥匙，替拉津开了手上的镣铐。',
            { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
            { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
            '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
            '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
            '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
            { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
          ],
          effects: ['world host +1'],
          goto: 'a3d_05'
        },
        fail: {
          text: [
            { speaker: '行刑官', text: '没错。我也念过书，就是这么写。' },
            '你一边喊一边已经跑过了那八十步。刀照着拉津的后颈落下去，你扑过去，拿胳膊挡在了中间。刀口卡在你的骨头上，血浇了一名册，把那个“津”字盖住了。',
            { speaker: '拉津', text: '这下真得重写了……' },
            { speaker: '贾希德', text: '停。' },
            '行刑官的第二刀停在了半空。贾希德走过来，掏出钥匙，替拉津开了手上的镣铐。',
            { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
            { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
            '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
            '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
            '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
            { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
          ],
          effects: ['hp -6', 'world host +1'],
          goto: 'a3d_05'
        }
      },
      {
        text: '走过去，把自己的脖子放到木桩上：换他',
        effects: ['world host +1', 'rep legion +1'],
        result: [
          '你走过八十步空地，没有一个人拦。你把拉津的脑袋推开，自己趴了上去。',
          { if: 'flag.a1_07_neck', text: '十年前你替哑巴马夫阿班也这么趴过一次。那次是他拿脑袋把你撞下去的。' },
          { speaker: '你', text: '名册给我，我来签。我写得快。' },
          '行刑官看看贾希德，又看看自己的刀。他把刀递给左边的督战队，左边的没有接。他递给右边的，右边的退了一步。一把刀在十二个人手里传了一圈，又回到他自己手上。',
          { speaker: '行刑官', text: '统帅，要砍您自己砍。我弟弟也背过土。' },
          '贾希德自己走了过来，掏出钥匙，替拉津开了手上的镣铐。',
          { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
          { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
          '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
          '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
          '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
          { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
        ],
        goto: 'a3d_05'
      },
      {
        text: '叫行刑官照军规办：先把军令从头念一遍',
        effects: ['flag kill_order', { if: '!item.s1551_kill_order', then: ['item +s1551_kill_order'] }],
        result: [
          { speaker: '你', text: '军规写着，砍人以前要念军令。从头念，落款也念。' },
          '行刑官打开公文匣，抽出一张就念。他念到签字，念不下去了，他抽错了。那是一张发黄的底档：圣骨车两名车夫，塞利姆，{pc}，即刻处死。落款跟今天这一张一模一样，都是贾希德。',
          { speaker: '行刑官', text: '您……十年前就死了？' },
          { speaker: '你', text: '死了。接着念。' },
          { if: 'origin == \'book\'', text: '你叫他再往下翻一张。那一张更旧：抄经人达里安，渎神，斩首。落款还是贾希德。行刑官念到你爹的名字，声音越来越小，他也有个爹。' },
          '他把整个匣子推到你怀里，扔下刀，自己走了。砍头的走了，刑场也就散了。',
          '贾希德自己走了过来，掏出钥匙，替拉津开了手上的镣铐。',
          { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
          { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
          '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
          '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
          '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
          { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
        ],
        goto: 'a3d_05'
      },
      {
        text: '从背后摸走行刑官的刀，换一把扫帚给他',
        tag: '游荡者',
        if: 'class == \'rogue\'',
        check: { skill: 'sleight', dc: 15 },
        ok: {
          text: [
            '行刑官的手一直背在身后，手指头都冻僵了。你抽走他的刀，塞给他一根差不多粗的木把。',
            '拉津把那一竖拉到了底，闭上了眼睛。行刑官大喝一声，抡圆了胳膊。',
            { text: '一把扫帚拍在拉津后脖子上。', cls: 'blow' },
            '满场没有一点声音。拉津睁开一只眼睛：“我死了吗？”连贾希德都站了起来，过了好一会儿，你才看出来他在笑。',
            '贾希德自己走了过来，掏出钥匙，替拉津开了手上的镣铐。',
            { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
            { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
            '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
            '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
            '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
            { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
          ],
          effects: ['world host +1'],
          goto: 'a3d_05'
        },
        fail: {
          text: [
            '刀抽到一半，一只冰凉的手按住了你的手腕。贾希德不知道什么时候离开了椅子。',
            { speaker: '贾希德', text: '偷刀要先挠他另一只手。他一缩，这只手自己就松了。' },
            '行刑官吓得刀口一偏，在你手背上拉了一道口子。贾希德拿走他的刀，折成两截，扔在雪里，又掏出钥匙，替拉津开了手上的镣铐。',
            { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
            { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
            '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
            '拉津把名册上那一页撕下来，叠好，揣进怀里：“这是我写得最好的一次。”',
            '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
            { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
          ],
          effects: ['hp -4'],
          goto: 'a3d_05'
        }
      },
      {
        text: '对着名册吹一口气，把今天写的字全吹走',
        tag: '神',
        if: 'is.god',
        effects: ['world host +2'],
        result: [
          '你隔着八十步，吹了一口气。',
          '名册摊开的那一页上，今天刚写的字一个个飞起来，像一群受了惊的蚊子，飞过刑场，散了。最后飞走的是拉津那两个字，拉津伸手去抓：“哎，我写了半个时辰！”',
          { speaker: '行刑官', text: '没有名字，我砍谁？' },
          '他把空了的那一页翻来覆去地看，越看手越抖，扔下刀就跑，跑得连鞋都掉了。督战队跪了一地。',
          '草席下面那两个弟兄没有醒。你来晚了两个时辰。你能把字吹走，还不会把死人叫回来。',
          '贾希德自己走了过来，掏出钥匙，替拉津开了手上的镣铐。',
          { speaker: '贾希德', text: '我就是想看看，你会不会来。记着，统帅不该来。你来了，他们就都知道拿谁能换你。' },
          { speaker: '你', text: '绑在这里的要是埃兰多，你来不来？' },
          '他拿钥匙的手停了一下。他答不上来，把钥匙扔在雪里，走了。',
          '河对岸忽然有人扯着嗓子骂了起来。骂声顺着水飘过来，满营都听得清清楚楚：',
          { speaker: '对岸的声音', text: '北岸的听着！你们的圣骨看守，是个贼！' }
        ],
        goto: 'a3d_05'
      }
    ]
  },

  a3d_05: {
    id: 'a3d_05',
    title: '隔着河骂人',
    loc: '雄流河边',
    date: '1562年1月',
    text: [
      { if: '!flag.a3d_05_said', text: '毗罗阇站在南岸的大石头上，举着一根羊骨头，把你干过的好事喊给两岸几万人听。' },
      { if: '!flag.a3d_05_said && (!flag.crossed || !flag.rt_h)', text: '这个虎人军官跟你一起守过圣骨车，又一起在破庙里躲了四年。你拿羊骨头冒充圣骨那天，他就站在你旁边，憋着笑，一声没出。现在他是对岸的主将。' },
      { if: '!flag.a3d_05_said && flag.crossed && flag.rt_h', text: '去年秋天以前，你们俩还在同一堵盾墙后面吃饭。你跳进城壕投了军团，他替你挨了国王二十鞭子。' },
      { if: '!flag.a3d_05_said', speaker: '毗罗阇', text: '一五五一年，圣骨丢了一根手指头！你们的圣骨看守磨了根羊骨头顶上，当着三万人亲了它，发了誓！' },
      { if: '!flag.a3d_05_said', speaker: '毗罗阇', text: '后来狗把它叼走了！真的那根，就是{ta}偷的！' },
      { if: '!flag.a3d_05_said && flag.crossed && flag.rt_h', speaker: '毗罗阇', text: '我还跟{ta}在一堵墙后面守了两年！结果{ta}跑了！' },
      { if: '!flag.a3d_05_said && flag.a2d_04_vow', speaker: '毗罗阇', text: '{ta}在山剌屋顶上亲口说的，哪天自己当着全军认！我等了快三年！今天人齐，认吧！' },
      { if: '!flag.a3d_05_said && race == \'harimari\'', speaker: '毗罗阇', text: '一个虎人，拿羊骨头骗人！我都替你脸红！' },
      { if: '!flag.a3d_05_said', text: '一块泥巴飞过来，正拍在你后脑勺上。你背后五万人刚认你当统帅，现在一个个都在看你的脸。有三个百人队蹲下去，开始卷铺盖。' },
      { if: '!flag.a3d_05_said && is.god', text: '第二块泥巴飞到一半，在半空里停住，想了想，又飞了回去，糊在扔它的人脸上。人群往后退了三步。可是退了三步，他们还是在等你回话。' },
      { if: '!flag.a3d_05_said', speaker: '埃兰多', text: '是真的？' },
      { if: '!flag.a3d_05_said', speaker: '你', text: '真的。' },
      { if: '!flag.a3d_05_said', speaker: '埃兰多', text: '狗也是真的？' },
      { if: '!flag.a3d_05_said', speaker: '你', text: '狗最真。' },
      { if: '!flag.a3d_05_said', text: '有个枪兵营的百夫长推开埃兰多，走到你面前。他手心里托着一小块发黄的碎骨头，上面还穿着线。' },
      { if: '!flag.a3d_05_said', speaker: '百夫长', text: '这是那天狗啃下来的渣。我弟弟捡了一块，缝在胸口，说有圣骨保佑，箭射不着他。打山剌山口，他第一个冲上去的。' },
      { if: '!flag.a3d_05_said && flag.crossed && flag.rt_h', speaker: '百夫长', text: '中军帐前审你那天，我就站在旁边听着。山剌墙上喊放的，是你。' },
      { if: '!flag.a3d_05_said && flag.crossed && flag.rt_h', speaker: '你', text: '是我。' },
      { if: '!flag.a3d_05_said', text: '他弟弟没有回来。他把骨头举到你眼前，另一只手拔出了刀。偷圣骨，军法是砍头。' },
      { if: '!flag.a3d_05_said', speaker: '百夫长', text: '你告诉我，他胸口缝的是什么？', cls: 'blow' },
      { if: '!flag.a3d_05_said && flag.crossed && flag.rt_l && !flag.gd_night', text: '你喉咙上的疤还没长牢，喊出来是破的。可是河面上没有风，一个字都丢不了。' },
      { if: 'flag.a3d_05_said', text: '毗罗阇蹚水过来，站到你旁边，假装在拧袖子上的水。他脸上的笑没有了。' },
      { if: 'flag.a3d_05_said', speaker: '毗罗阇', text: '别回头。你们统帅又派人过来递消息了。这次他卖的是自己的八千亲兵。' },
      { if: 'flag.a3d_05_said', speaker: '你', text: '他自己的亲兵？' },
      { if: 'flag.a3d_05_said', speaker: '毗罗阇', text: '下个月，夜里过河，走哪座桥，写得清清楚楚。我没收。血爪家的阇耶僧收了，连价都没还，火船已经在扎了。' },
      { if: 'flag.a3d_05_said', text: '阇耶僧是毗罗阇的叔父，罗阇的右翼主将，毒死王后的就是他。你抬头往北看，八千亲兵正在营门口操练，喊着贾希德的名字，喊得震天响。' },
      { if: 'flag.a3d_05_said', speaker: '毗罗阇', text: '{?flag.a2d_04_let:那年在屋顶上，你数到一百才动手，我的人全走脱了。这个消息算我还你的。|}{pc}，那是八千条命。你想怎么办，快说，我不能在你这边站太久。' }
    ],
    choices: [
      {
        text: '举起那块碎骨头喊：是羊！全是我磨的！',
        if: '!flag.a3d_05_said',
        effects: ['flag owned_theft', 'flag a3d_05_said', 'world host +1'],
        result: [
          { speaker: '你', text: '是羊！真的那根是我偷的，这根是我躲在茅房里磨的，磨了一下午！狗叼走它的时候，我差点尿了裤子！' },
          '两岸一点声音都没有。百夫长的刀架上了你的脖子。',
          '后排有个老豺狼人踮起脚来，扯着嗓子喊。',
          { speaker: '老豺狼人', text: '那条狗我认识！是我喂的！它吃完拉了三天！' },
          '北岸先笑，南岸跟着笑，毗罗阇蹲在石头上，笑得把羊骨头掉进了河里，又跳下去捞。',
          '百夫长没有笑。他硬憋着，憋得脸通红，忽然扑哧一声。',
          { speaker: '百夫长', text: '我弟弟最怕羊。他小时候让羊顶进过河里……他把羊，缝在了胸口……' },
          '他笑得蹲了下去，刀也丢了，笑着笑着，拿两只手捂住了脸。你蹲下去陪着他。卷铺盖的三个百人队看了一会儿，把铺盖又铺开了。',
          { if: 'origin == \'convert\'', text: '你冲对岸龇出一口牙：“那天我当着统帅的面，嚼的也是羊骨头！你要不要过来看看牙印？”' }
        ],
        goto: 'a3d_05'
      },
      {
        text: '把刀插在河滩上，空着手走到河中间，吹收尸号',
        if: '!flag.a3d_05_said && flag.truce_call',
        effects: ['flag truce_call', 'flag owned_theft', 'flag a3d_05_said'],
        result: [
          { speaker: '你', text: '羊骨头。你要砍，等我回来再砍。' },
          '你把刀往沙子里一插，举着两只空手，蹚进了齐腰深的水里。对岸三千张弩跟着你的胸口走。',
          '你走到河心才吹号。这个号两边都听过，去年春天休战收尸，你就是这么空着手走在最前面的：号一响，放下枪，谁也不许动手。',
          '两岸静了下来。毗罗阇骂了一声，把刀往对岸一插，也蹚水过来了。两边的兵看着他插刀，稀稀拉拉的，都跟着把枪插进了地里。',
          { speaker: '毗罗阇', text: '当着大家的面，是不是你偷的？' },
          { speaker: '你', text: '是。羊骨头也是我磨的。' },
          { speaker: '毗罗阇', text: '痛快。那年我就等你说这一句，等得我都快憋死了。' },
          '他先笑，两岸跟着笑。你走回来，把脖子伸给那个百夫长。他看看你空着的两只手，把刀插回了鞘里。',
          { speaker: '百夫长', text: '你空着手走过去的时候，怕不怕？' },
          { speaker: '你', text: '怕得要死。' },
          { speaker: '百夫长', text: '我弟弟不怕。他以为有圣骨。行，你比他胆子大。' }
        ],
        goto: 'a3d_05'
      },
      {
        text: '把刀插在河滩上，空着手走到河中间，吹收尸号',
        if: '!flag.a3d_05_said && !flag.truce_call',
        effects: ['flag truce_call', 'flag owned_theft', 'flag a3d_05_said'],
        result: [
          { speaker: '你', text: '羊骨头。你要砍，等我回来再砍。' },
          '你把刀往沙子里一插，举着两只空手，蹚进了齐腰深的水里。对岸三千张弩跟着你的胸口走。',
          '你把开饭号吹慢了一倍，像在喊还没回家的人。你朝两岸喊：“听好了！这个号一响，两边都放下枪，去抬自己家的死人，谁也不许动手！真吹号的那个，自己空着手走在最前面！”',
          '两岸静了下来。毗罗阇骂了一声，把刀往对岸一插，也蹚水过来了。两边的兵看着他插刀，稀稀拉拉的，都跟着把枪插进了地里。',
          { speaker: '毗罗阇', text: '当着大家的面，是不是你偷的？' },
          { speaker: '你', text: '是。羊骨头也是我磨的。' },
          { speaker: '毗罗阇', text: '痛快。那年我就等你说这一句，等得我都快憋死了。' },
          '他先笑，两岸跟着笑。从这天起，两岸的兵都听得懂这个号了，叫它收尸号。',
          '你走回来，把脖子伸给那个百夫长。他看看你空着的两只手，把刀插回了鞘里。',
          { speaker: '百夫长', text: '早有这个号，我就能把我弟弟抬回来了。' }
        ],
        goto: 'a3d_05'
      },
      {
        text: '过河去跟毗罗阇打一场，打完再说',
        if: '!flag.a3d_05_said',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: [
          { speaker: '你', text: '是羊骨头。刀先借我用用，回来还你一颗头。' },
          '你从百夫长手里抽走了刀，解下斗篷扔给埃兰多，一个人蹚过了河。同伴们站在北岸看着，南岸让出一圈空地。',
          { speaker: '毗罗阇', text: '规矩还是老样子，谁先坐下，谁请喝酒。' }
        ],
        combat: {
          title: '河滩上的单挑',
          intro: ['毗罗阇把羊骨头别在耳朵后面，抬起了盾。', { speaker: '毗罗阇', text: '左脚。我说过你多少次了，左脚！' }],
          enemies: [{ id: 's1551_viraj_foe', hpMult: 0.5 }],
          beats: [
            {
              when: 'foe 50%',
              text: [
                '羊骨头从他耳朵后面掉了下来。两个人同时伸脚去踩，谁都没有踩着，南岸笑倒了一片。',
                { speaker: '毗罗阇', text: '别踩！那是我的圣物！' }
              ]
            }
          ],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag owned_theft',
              'flag a3d_05_said',
              'rep raj +1'
            ],
            text: [
              '毗罗阇一屁股坐进了河里，水没到胸口。他把羊骨头举起来递给你。',
              { speaker: '毗罗阇', text: '拿着。磨得不错。先知知道自己长了羊蹄吗？' },
              '你当着两岸把它举过头顶：“真的是我偷的！这根是我磨的！还有谁要问？”没有人问，北岸有人学起了狗叫，叫成一片。',
              '你蹚水回来，把刀还给那个百夫长，又把整根羊骨头放在他手里。他拿自己那块碎渣对了对断口，正好对上。',
              { speaker: '百夫长', text: '头先留着。{?flag.crossed && flag.rt_h:我弟弟死在你墙下面，输得不冤|我弟弟跟的人，打架还行}。' }
            ],
            goto: 'a3d_05'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag owned_theft',
              'flag a3d_05_said',
              'rep raj +1'
            ],
            text: [
              '毗罗阇拿盾把你拍进了水里，又一脚把你踢回北岸那边。',
              { speaker: '毗罗阇', text: '回去换条干裤子再说！' },
              '你从水里站起来，浑身滴着水：“是我偷的！我打不过他，可是我偷得着！”北岸愣了一下，笑得比赢了还响。输了还敢认账的统帅，他们第一次见。',
              '百夫长下到水里来接你。你以为他来砍头，他把你一把拽上了岸。',
              { speaker: '百夫长', text: '站直了。{?flag.crossed && flag.rt_h:我弟弟都没能打倒你，你|我弟弟跟的人，}不许趴在水里。' }
            ],
            goto: 'a3d_05'
          }
        }
      },
      {
        text: '不认也不赖，牵圣羊出来作证',
        if: '!flag.a3d_05_said',
        effects: ['flag a3d_05_said', 'rep faithful +1', 'world peril +1'],
        result: [
          '你当年给一只羊封了圣，给它起名叫塞利姆。羊不想作证，羊看见了对岸的草。',
          '它扑通跳进河里，游了过去，抬头一口咬住毗罗阇手里那根羊骨头，嘎嘣，啃掉一个尖，嚼了。',
          { speaker: '毗罗阇', text: '它吃圣物！你们看见没有？它吃圣物！' },
          '两岸笑得比吵架还响。毗罗阇抢不过羊，抱着羊脖子一起摔进了泥里。',
          '你也在笑，笑到一半，看见那个百夫长还站在原地，手里还托着那块碎骨头。',
          { speaker: '百夫长', text: '我问了你一句话。你给我看了一只羊。' },
          '他把碎骨头放在你脚边，招了招手。一百个枪兵扛起铺盖，跟着他走进了贾希德的营门。整条河岸都看见了。'
        ],
        goto: 'a3d_05'
      },
      {
        text: '把整件事编成四句唱词，唱给两岸听',
        tag: '吟游诗人',
        if: '!flag.a3d_05_said && class == \'bard\'',
        effects: ['flag owned_theft', 'flag a3d_05_said', 'world host +1'],
        result: [
          '你跳上一只空酒桶，拿刀背敲着桶沿，开口就唱：圣骨少一截，羊骨来补缺。三万人磕头，一狗拉三夜。',
          '对岸先学会的。等北岸反应过来，南岸两万人已经唱到了第三遍，毗罗阇在石头上打拍子。',
          '百夫长一刀劈在酒桶上，桶裂了，你跳下来，两岸的笑声一下子断了。',
          { speaker: '百夫长', text: '还差两句，我弟弟的。他最怕羊，他到死都不知道自己缝的是羊。' },
          '你看着他手里那块碎骨头，过了一会儿，轻轻地唱：阿弟怕羊顶，偏把羊贴心。三千支箭来，他跑第一名。',
          '没有人笑。百夫长把刀收了。那天夜里两岸隔着河对唱，唱到最后，剩下的都是这两句。'
        ],
        goto: 'a3d_05'
      },
      {
        text: '求毗罗阇：把那张条子从你叔父手里偷出来给我',
        if: 'flag.a3d_05_said',
        effects: ['flag a3d_05_note'],
        result: [
          { speaker: '毗罗阇', text: '偷我叔父的东西？你当我是你啊？' },
          '五天以后，圣羊从河边回来，铃铛里塞着一张折得很小的字条。是贾希德的字，写着浮桥，写着八千人，日子那一角让血泡烂了，看不清。',
          '跟字条裹在一起的，还有半截虎人的指甲。对岸的哨兵说，毗罗阇偷东西让人抓住，挨了四十棍，一个字都没有招。',
          '你把字条贴身收好。哪天夜里你不知道，可是到了那天夜里，贾希德赖不掉。'
        ],
        goto: 'a3d_06'
      },
      {
        text: '当场去告诉亲兵队长：你们被统帅卖了',
        if: 'flag.a3d_05_said',
        effects: ['flag a3d_05_warned', { if: '!is.god', then: ['hp -2'] }],
        result: [
          '你一路跑到营门口，拽住亲兵队长的马缰绳，把话全说了。',
          { if: 'flag.owned_theft', speaker: '亲兵队长', text: '统帅骗敌人，从来不骗自己人。你呢？你刚当着两岸的人说，你是个骗子。' },
          { if: '!flag.owned_theft', speaker: '亲兵队长', text: '统帅骗敌人，从来不骗自己人。你呢？人家问你偷没偷圣骨，你牵出来一只羊。' },
          '他一鞭子抽在你脸上，{?is.god:鞭梢断了，你脸上连道印子都没有|血流进了你的眼睛}。八千人继续操练，喊得比刚才还响。',
          { speaker: '你', text: '你去问他！你当面问他一句，他会说是！' },
          '队长的鞭子又举了起来，没有抽下来。他拨转马头走了，走得很慢。他没有去问，他不敢问。'
        ],
        goto: 'a3d_06'
      },
      {
        text: '谁都不惊动，叫死人营日夜守在河边，备好竹竿',
        if: 'flag.a3d_05_said',
        effects: ['flag a3d_05_poles'],
        result: [
          { speaker: '你', text: '他要过河，你拦不住。桥一烧，人全在水里。我要五百根竹竿，一根捞一个。' },
          { speaker: '毗罗阇', text: '那可是他的亲兵。落在你手里，你不趁机收拾他们？' },
          { speaker: '你', text: '捞上来，就是我的兵了。' },
          '毗罗阇看了你很久，抬手替你把后脑勺上那块泥巴抠了下来。',
          '死人营从那天起睡在河滩上，冻得直骂。骂归骂，竹竿没有离过手。'
        ],
        goto: 'a3d_06'
      }
    ]
  },

  a3d_06: {
    id: 'a3d_06',
    title: '她教你怎么杀他',
    art: 'ev_genie_ruins',
    loc: '老兵营',
    date: '1562年2月，夜',
    text: [
      '有人半夜摸进老兵营，一口气捅了二十七个人。一个都没死，全爬起来骂街。',
      { if: 'flag.vets_know', text: '你提着灯跑进去，满帐篷的人掀着衣服，互相看身上的窟窿。看见你，骂声停了，二十七张脸一起沉了下来。' },
      { if: '!flag.vets_know', text: '你提着灯跑进去，骂声已经停了。二十七个人低着头，看自己身上的窟窿，没有一个窟窿在流血。看见你，他们一起抬起了头。' },
      { speaker: '老兵', text: '大人，捅我们的那把刀，是你的。' },
      '你伸手一摸腰上，刀鞘是空的。',
      { if: 'flag.vets_know', speaker: '老兵', text: '我们是死了，可也不能拿我们练手啊！' },
      { if: '!flag.vets_know', speaker: '老兵', text: '你先告诉我，我的血呢？' },
      { speaker: '屁股上挨了一刀的老兵', text: '别的我不管。这条裤子谁赔？' },
      '帐篷最里面，有个女人笑了一声。',
      '她坐在第二十八个人的胸口上，手里转着你的刀，头发是沙子，一边动一边往下掉。是先知。她没有披贾达尔那张脸，这才是她本来的样子，沙暴巨灵卡蕾什塔拉尔。',
      '让她坐在下面的，是埃兰多。',
      { speaker: '埃兰多', text: '孩子，叫她下去。这姑娘看着瘦，沉得像一车沙子。' },
      { if: 'class == \'cleric\' || class == \'paladin\'', text: '你叫圣光去合埃兰多胸口上那个窟窿。圣光从窟窿里穿了过去，照在帐篷布上，像照一扇开着的窗户。' },
      { if: 'flag.crossed && flag.rt_h', text: '她上下打量你一眼：“从对岸游回来的那个。你身上还有护城河的味。”' },
      { if: 'flag.crossed && flag.rt_l', text: '{?flag.gd_night:她上下打量你一眼|她看了一眼你喉咙上的疤}：“从前你替我把脸扶稳。现在你换了主顾，手艺没丢吧？”' },
      { speaker: '卡蕾什塔拉尔', text: '你数数，我捅了二十八个，死了几个？' },
      { speaker: '你', text: '一个都没有。' },
      { speaker: '卡蕾什塔拉尔', text: '贾希德也一样。九岁那天他也死了，肚子豁开的。你捅他一百刀，他也会站起来，还要夸你有长进。' },
      { speaker: '卡蕾什塔拉尔', text: '他是求我的那个人，我得让他长到能带兵。长到三十岁，我就停了手。' },
      { if: 'flag.a3d_03_cut', text: '你想起号塔上那一刀。砍进去了，他扶正脑袋，叫你再来一刀。' },
      { if: 'flag.jahid_stabbed && !flag.a3d_03_cut', text: '你想起你捅进他身上的那一刀。他低头看看，自己拔出来还给你，刀上干干净净。' },
      { text: '贾希德捅不死。得他自己愿意倒下，他才会倒。', cls: 'reveal' },
      { speaker: '卡蕾什塔拉尔', text: '他不倒，你的仗打不完，我也走不了。他谁都不心疼，就心疼这三千个。所以我天天夜里来捅，捅到他受不了，自己来求我。' },
      { speaker: '埃兰多', text: '天天？' },
      { if: 'flag.a2d_10b_asked', text: '你说：“他答应过我。我想出三千人不用死的办法，他第二天就停。”她冷笑：“那你想出来没有？没有就让开。”' },
      '她把刀尖又抵回埃兰多胸口上，抬头看着你。那根指骨在你手里，攥紧它，她就只能说真话，可是见一次面，只能问一句。',
      { speaker: '卡蕾什塔拉尔', text: '嫌我的办法不好，你就拿个更好的出来。我数到三。', cls: 'blow' }
    ],
    choices: [
      {
        text: '答应联手：刀放下，把真话讲给三千人听，剩下的归我',
        effects: ['flag kalesh_ally', 'flag vets_know', 'world radiance -1'],
        result: [
          { speaker: '你', text: '贾希德我来对付，我让他自己跪下。可是你欠他们一句话，你自己去讲，用你自己的嘴。' },
          '她把刀扔给了你，像扔一块烫手的炭。她一个营一个营讲过去，讲得很难听，没有一句假话。',
          { speaker: '卡蕾什塔拉尔', text: '你们死了，一四四六年死的。求我的是贾希德，他九岁。我不是贾达尔，贾达尔在佐迦肚子里。' },
          '有人问她，那这些年替我们祈福的是谁？',
          { speaker: '卡蕾什塔拉尔', text: '我。应付你们的。' },
          '那人想了想，说：“那也祈了一百年了，谢谢啊。”她张着嘴站在那里，第一次没有骂回去。',
          '她掉头就走，走到帐门口又停住了。',
          { speaker: '卡蕾什塔拉尔', text: '再送你一句。他每天夜里都来我帐里，叫我用他爷爷的脸，对他说：早点睡，明天有仗。一百年，一夜都没断过。' },
          { if: 'visited.a2d_10b', text: '你后背一凉。去年秋天贾希德掀帘子进来，一口没喝那碗水，临走对你说的就是这一句。' },
          { speaker: '卡蕾什塔拉尔', text: '今晚他没有来。' },
          '你回过头。河边亮起一长串火把，贾希德的八千亲兵正在上浮桥。'
        ],
        goto: 'a3d_07'
      },
      {
        text: '攥紧骨头，照王后的字条问她：一四四六年，是谁吃了谁？',
        effects: ['world radiance -1'],
        result: [
          { if: '!(flag.crossed && flag.rt_h)', text: '罗阇王后当年亲手把这句话缝进了你的衣领。{?flag.crossed:入冬补衣服，你拆开领子才看见。|}她查出来了，先知最怕有人这么问。你一个字一个字念了出来。' },
          { if: 'flag.crossed && flag.rt_h', text: '罗阇王后当年亲手把这句话缝进了你的衣领。去年秋天在城头上，那件外衣不在你身上，你只好自己瞎编了一句，输了。上个月，有人把那件外衣扔在你的帐篷顶上，衣褶里夹着一根羽毛。你拆开了领子，现在一个字一个字念了出来。' },
          '刀从她手里掉了。她的牙咬得咯吱响，每个字都是挤出来的。',
          { speaker: '卡蕾什塔拉尔', text: '佐迦吃了贾达尔。真先知早就死了。我钻进佐迦的喉咙，把它憋死，然后换上了贾达尔的脸。', cls: 'reveal' },
          '二十七个老兵全听见了。屁股上挨刀的那个慢慢坐下去，坐到一半想起了窟窿，又站了起来。“先知……让狗给吃了？”',
          '她从埃兰多身上滚下来，一头栽在沙堆里，喘得像跑了一百里路。',
          { speaker: '卡蕾什塔拉尔', text: '往后两天，我一道大令都下不了，也捅不动人了。你满意了？' },
          { speaker: '埃兰多', text: '我满意。' },
          '她爬起来，扶着帐篷柱子往外走，走到门口又停住了。',
          { speaker: '卡蕾什塔拉尔', text: '贾希德每天夜里都来我帐里，叫我用他爷爷的脸，对他说一句：早点睡，明天有仗。一百年，一夜都没断过。' },
          { if: 'visited.a2d_10b', text: '你后背一凉。去年秋天贾希德掀帘子进来，一口没喝那碗水，临走对你说的就是这一句。' },
          { speaker: '卡蕾什塔拉尔', text: '今晚他没有来。' },
          '你回过头。河边亮起一长串火把，贾希德的八千亲兵正在上浮桥。'
        ],
        goto: 'a3d_07'
      },
      {
        text: '攥紧骨头，问她：你疼不疼？',
        if: '!flag.asked_pain',
        effects: ['flag asked_pain'],
        result: [
          '二十七个老兵一起看你，觉得你疯了。这一句能问出军情，能问出她的死穴，你拿来问这个。',
          '她数到二，停住了。',
          { speaker: '卡蕾什塔拉尔', text: '疼。一百年了，你是第一个问的。' },
          '埃兰多躺在她下面，伸手在她膝盖上拍了两下，像拍一个摔了跤的孩子。',
          { speaker: '埃兰多', text: '那你坐着吧。不沉。' },
          '她像让火烫着一样跳了起来，把刀倒过来塞给你。她还替那条裤子赔了一枚金币，扔得很用力。明天夜里来不来，她没有再提。',
          '她走到帐门口，背对着你们站住了。',
          { speaker: '卡蕾什塔拉尔', text: '贾希德每天夜里都来我帐里，叫我用他爷爷的脸，对他说一句：早点睡，明天有仗。一百年，一夜都没断过。' },
          { if: 'visited.a2d_10b', text: '你后背一凉。去年秋天贾希德掀帘子进来，一口没喝那碗水，临走对你说的就是这一句。' },
          { speaker: '卡蕾什塔拉尔', text: '今晚他没有来。' },
          '你回过头。河边亮起一长串火把，贾希德的八千亲兵正在上浮桥。'
        ],
        goto: 'a3d_07'
      },
      {
        text: '攥紧骨头，再问她一次：现在还疼吗？',
        if: 'flag.asked_pain',
        result: [
          { speaker: '卡蕾什塔拉尔', text: '你问过了。还是疼。' },
          '她从埃兰多胸口上下来，坐到地上，看着满帐篷的窟窿。',
          { speaker: '卡蕾什塔拉尔', text: '你们活人真麻烦。问一句疼不疼，后面几年我都得惦记着有人问过。' },
          { speaker: '你', text: '那就别捅了。他们没得罪你。' },
          { speaker: '卡蕾什塔拉尔', text: '那你快一点。我想走，想了一百年了。' },
          '她把刀倒过来，刀柄朝着你递了回来，起身走到帐门口，又停住了。',
          { speaker: '卡蕾什塔拉尔', text: '贾希德每天夜里都来我帐里，叫我用他爷爷的脸，对他说一句：早点睡，明天有仗。一百年，一夜都没断过。' },
          { if: 'visited.a2d_10b', text: '你后背一凉。去年秋天贾希德掀帘子进来，一口没喝那碗水，临走对你说的就是这一句。' },
          { speaker: '卡蕾什塔拉尔', text: '今晚他没有来。' },
          '你回过头。河边亮起一长串火把，贾希德的八千亲兵正在上浮桥。'
        ],
        goto: 'a3d_07'
      },
      {
        text: '空手抓住刀刃：他们是我的人，你再捅一个试试',
        effects: ['world host +1', 'world peril +1', { if: '!is.god', then: ['hp -4'] }],
        result: [
          { if: '!is.god', text: '你一把攥住刀刃，血从指缝里流下来，滴在埃兰多脸上。满帐篷只有你一个人会流血。你没有松手。' },
          { if: 'is.god', text: '你一把攥住刀刃，攥得刀咯吱响，手心里没有血。她要捅的二十八个人也没有血，可是他们挨了刀，都会低头去找。你没有松手。' },
          { speaker: '你', text: '他们死过一次了，不欠你第二次。给我从他身上下来！' },
          '她吹了你一脸沙子，沙子打在脸上像针。你眯着眼睛，往前又走了一步。二十七个老兵站到了你背后，一个个光着脚，手里抄着凳子腿。',
          '她看看凳子腿，又看看你，把刀松开了。她活了几千年，没有人拿凳子腿吓唬过她。',
          { speaker: '卡蕾什塔拉尔', text: '行，我不捅了。你拿什么让他倒？你最好快点想。' },
          '她走到帐门口，又停住了。',
          { speaker: '卡蕾什塔拉尔', text: '他每天夜里都来我帐里，叫我用他爷爷的脸，对他说一句：早点睡，明天有仗。一百年，一夜都没断过。' },
          { if: 'visited.a2d_10b', text: '你后背一凉。去年秋天贾希德掀帘子进来，一口没喝那碗水，临走对你说的就是这一句。' },
          { speaker: '卡蕾什塔拉尔', text: '今晚他没有来。' },
          '你回过头。河边亮起一长串火把，贾希德的八千亲兵正在上浮桥。'
        ],
        goto: 'a3d_07'
      }
    ]
  },

  a3d_07: {
    id: 'a3d_07',
    title: '浮桥上的火船',
    art: 'ev_fireball',
    loc: '雄流河，浮桥',
    date: '1562年2月，同一夜',
    text: [
      '上游亮起三团火，顺着水直冲浮桥。桥上站着八千个人。',
      '火船不到一百息就到。你冲上桥，迎面全是人，挤成一条，还在往南岸走。贾希德一个人横在桥中间，背对着火船，刀已经拔出来了。',
      { speaker: '贾希德', text: '接着走。谁停下，我砍谁。' },
      { speaker: '你', text: '火船是你叫来的！' },
      '你这一嗓子，前后两百步的人全停了。',
      { speaker: '你', text: '哪天夜里，走哪座桥，你自己写了条子，卖给了对岸血爪家的阇耶僧！' },
      '八千亲兵一个接一个地扭过头，看着自己的统帅。火光照在水面上，每一张脸都看得清清楚楚。',
      { if: 'flag.a3d_05_note', text: '你把那张字条举到火光里，铃铛里带回来的那一张，毗罗阇为它挨了四十棍。上面是贾希德的字，前排的亲兵人人都认得。' },
      { if: 'flag.a3d_05_warned', speaker: '亲兵队长', text: '统帅，{ta}上个月就跟我说过，我抽了{ta}一鞭子。{ta}胡说的，对吧？' },
      { if: '!flag.a3d_05_warned', speaker: '亲兵队长', text: '统帅，{ta}胡说的，对吧？' },
      { speaker: '贾希德', text: '不是胡说。条子是我写的。' },
      { speaker: '贾希德', text: '今晚死八千人，这仗就能再打十年。埃兰多他们三千人，就能再活十年。' },
      { speaker: '亲兵队长', text: '那我们呢？' },
      '贾希德没有回答。队长摘下头盔，扔进了河里。',
      { if: 'flag.a3d_05_poles', text: '北岸的黑地里站起来五百个人，一人一根竹竿，竿头已经伸到了水面上。死人营在那里守了一个月，等的就是今晚。' },
      '最前面那条火船已经近得能听见木头噼啪响了。',
      { if: 'flag.truce_call', text: '你把号举到嘴边，吹了一声收尸号。桥尾的人听惯了，先站住了脚，前面的还在往前挤。' },
      { if: 'flag.gd_night || is.god', text: '最前面那条火船漂到你脚下，火苗矮了下去，自己灭了。后面还有两条，冲着桥中间那些看不见你的人去了。' },
      { if: 'flag.layena_even', text: '一片烧着的帆布朝你头上落下来。一双爪子抓住它，甩进了河里。是鹰身女妖莱耶娜{?flag.crossed:|，去年去向贾希德报信，说你们夜里要动手的人就是她}。' },
      { if: 'flag.layena_even && !flag.crossed', speaker: '莱耶娜', text: '三条船，九十息。{?flag.a1_16_arrows:在王宫屋顶上，你替我挡过一次箭|上次是我卖的你}，这次不收钱。' },
      { if: 'flag.layena_even && flag.crossed && flag.rt_l', speaker: '莱耶娜', text: '三条船，九十息。峡谷里那二十几个老弓手你都没有扔下，我猜你今天也不会跑。' },
      { if: 'flag.layena_even && flag.crossed && flag.rt_h', speaker: '莱耶娜', text: '三条船，九十息。钟楼那一夜，你抱着箱子，我替你喊东门。今天你往哪边喊，我跟着喊。' },
      { speaker: '亲兵队长', text: '大人，您倒是说句话！往前还是往后？' },
      { if: 'race == \'harpy\'', text: '你自己有翅膀，拍两下就走得掉。八千个人没有。' },
      { text: '八千个人，都在等你。', cls: 'blow' }
    ],
    first: [
      { if: 'flag.layena_gone && !party.layena', then: ['companion +layena', 'unflag layena_gone', 'flag layena_even'] },
      'flag jahid_wound_seen',
      'quest q_layena start',
      'quest q_layena stage 2'
    ],
    choices: [
      {
        text: '砍断浮桥中间的缆绳，跟他一起掉下去',
        check: { skill: 'athletics', dc: 15, adv: 'flag.carpenter_alive' },
        ok: {
          text: [
            '你跳过去，一刀剁在桥中间的缆绳上。',
            { if: 'flag.carpenter_alive', speaker: '欠债的木匠', text: '砍第三根！第三根吃着劲呢！' },
            '缆绳崩断，桥从正中间裂开。火船从裂口冲了过去，烧了个空。桥尾那一大半人连滚带爬地退回了北岸，桥头的抱着木板漂了下去，让死人营拿竹竿一个个捞上来。',
            '你跟贾希德一起掉进水里，头发上都冒着烟。他从你旁边浮起来，像在操场上看你练刀。',
            { speaker: '贾希德', text: '对。桥要从中间砍。从头上砍，要砍两刀。' },
            '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
            '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
            { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
            { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
            { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
            { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
          ],
          goto: 'a3d_08'
        },
        fail: {
          text: [
            '缆绳断了，绷着的那一头弹回来，正抽在你脸上。你眼前一黑，栽进了水里。',
            '桥歪着断开，第一条火船还是擦上了桥尾。四百个人带着火跳下去，有一半没有再上来。',
            '有人抓着你的头发把你拖出水面，扔在一块桥板上。是贾希德。',
            { speaker: '贾希德', text: '砍缆绳要站在上游那一边。再来一次，你就会了。' },
            { speaker: '你', text: '没有再来一次了！你看看水里！' },
            '他看了。漂过去的头盔里有一顶是亲兵队里最小的那个兵的，他叫得出名字。他把刀放了下来。',
            '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
            '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
            { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
            { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
            { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
            { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
          ],
          effects: ['hp -8', 'world host -1'],
          goto: 'a3d_08'
        }
      },
      {
        text: '堵在桥上跟他打，把他逼下桥',
        result: ['你迎着他走过去，冲背后的八千人喊了一声：“往回跑！他只有一把刀，我来接！”'],
        combat: {
          title: '浮桥',
          intro: [
            '桥只有五步宽。贾希德往后退了半步，给你让出站脚的地方，跟教你练刀那几年一样。',
            { speaker: '贾希德', text: '脚踩桥缝，别踩板心，板心滑。来。' }
          ],
          enemies: [{ id: 's1551_jahid_1' }],
          noAwe: true,
          rounds: 4,
          roundsOutcome: 'win',
          specials: [
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '有人捂住你的嘴，就掰他的小指头。这一招是他教你的',
              check: { skill: 'sleight', dc: 15 },
              success: {
                text: '你掰住他的小指头往外一拧，他的刀歪了下去。贾希德甩甩手：“学得不错。”',
                applyAll: { cond: 'sundered', turns: 2 }
              },
              fail: { text: '他早把小指头收进了拳头里。“这一招是我教你的，”他说，“我能不防着？”' }
            }
          ],
          beats: [
            {
              when: 'round 2',
              dmgParty: '2d6 fire',
              text: [
                '第一条火船撞上了浮桥，整座桥跳了起来，火星劈头盖脸地泼在你们身上。',
                { speaker: '贾希德', text: '别闭眼。闭眼就输了。' }
              ]
            },
            { when: 'round 4', end: 'win', text: ['脚下一声巨响，浮桥从中间断了。你和他同时往下掉，两把刀还架在一起。'] }
          ],
          fleeable: false,
          win: {
            text: [
              '你从水里冒出头，北岸已经站满了人。你跟他在桥中间打的这一阵，八千人退回来了一大半，剩下的全下了水。',
              '落水的那些，死人营举着竹竿一个个往上捞。有个亲兵抱着竹竿不撒手，哭着问：“我们跟了他十五年，他真的卖了我们？”',
              '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
              '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
              { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
              { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
              { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
              { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
            ],
            goto: 'a3d_08'
          },
          lose: {
            effects: ['hp -6'],
            text: [
              '他一刀背把你拍进了河里，桥跟着断了。水把你冲出去两里地，拉你上岸的是死人营的一根晾衣竿。',
              '你趴在泥里往回看。八千人退回来了一大半，他们是趁贾希德忙着打你的时候跑的。',
              '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
              '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
              { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
              { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
              { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
              { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
            ],
            goto: 'a3d_08'
          }
        }
      },
      {
        text: '把上游的河面冻住，拿冰卡死火船',
        tag: '奥术',
        if: 'is.arcane',
        check: { skill: 'arcana', dc: 15 },
        ok: {
          text: [
            '你把两只手插进河里，水从你手指头旁边开始发白。白色一路往上游跑，咔咔地响，三条火船一头撞进冰里，卡住了，歪着烧。',
            '八千个人看着二月的河在自己眼前冻上，忘了往哪边走。你扯着嗓子喊：“看什么！往北跑！冻不了多久！”',
            '他们跑过去大半，冰裂了，浮桥让冰块撞成了两截。三条火船顺着裂开的冰压了过来，把贾希德撞进了水里。他掉下去的时候，还在看你的手。',
            { speaker: '贾希德', text: '这个我没教过你。' },
            '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
            '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
            { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
            { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
            { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
            { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
          ],
          goto: 'a3d_08'
        },
        fail: {
          text: [
            '冰只结了一半。第一条船卡住了，后面两条撞上来，把它顶碎，烧着的油漂在冰碴子上，一直漂到桥下面。',
            '桥着了。你把手从冰里拔出来，撕掉了一层皮，拿两只血手把挤在桥尾的人一个一个往北岸推，推到桥断为止。',
            '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
            '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
            { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
            { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
            { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
            { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
          ],
          effects: ['hp -8', 'world host -1'],
          goto: 'a3d_08'
        }
      },
      {
        text: '喊他一起推火船：先把人放走，你我再打',
        effects: [{ if: '!is.god', then: ['hp -8'] }, 'world host +1'],
        result: [
          { speaker: '你', text: '你九岁那年，求人救三千个死人！这里有八千个活的！' },
          '贾希德看了你一会儿，把刀往桥板上一扔，跳下了水。',
          '你们俩肩膀挨着肩膀，拿手顶住烧红的船头，往下游推。{?is.god:水溅在船头上滋滋地响。|你听见自己的手在滋滋响。}八千亲兵从你们背后往北岸跑，跑过去的每一个人都回头看了一眼。',
          '三条船全推开了。{?is.god:你的两只手连皮都没有红。|你的两只手上全是泡。}他的手烧掉了一层皮，一个泡都没有起。',
          { speaker: '贾希德', text: '你怎么总是自己来？' },
          { speaker: '你', text: '跟你学的。你不是也下来了吗？' },
          '火船上的油漂了一河，水面都在烧。贾希德从那片火里走上了北岸，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
          '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
          { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
          { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
          { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
          { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '踩着水面走过去，把三条火船推回上游',
        tag: '神',
        if: 'is.god',
        effects: ['world host +2'],
        result: [
          '你从桥上跨了下去，踩着水面往上游走，鞋底都没有湿。你伸手抵住火船，一条一条往回推，像推三只澡盆。',
          '南岸埋伏着放箭的人看见火船自己掉头回来，喊了一声娘，全跑光了。八千人在桥上跪了下去，桥让他们压得差点散架。',
          { speaker: '你', text: '都起来，回家睡觉！桥要塌了！' },
          '贾希德一个人还站着。他从桥上跳进最后那条火船，好像这样这一仗就还能打下去。你把他连船一起推上了北岸。',
          '贾希德从烧着的船上走了下来，浑身是火。他没有扑，也没有喊，就那么走着，走到火自己灭了，衣服也烧没了。',
          '他肚子上敞着一道口子，从左肋一直开到右胯。里面是干的，没有血。',
          { speaker: '亲兵队长', text: '统帅……{?flag.a3d_03_cut:号塔上那一刀砍进去了，我还当是我看花了眼。|}您这是什么时候伤的？' },
          { speaker: '贾希德', text: '一四四六年。那年我九岁。' },
          { text: '八千亲兵护了他半辈子，今天才知道，护的是个死人。', cls: 'reveal' },
          { if: 'flag.a3d_05_warned', text: '亲兵队长走到你面前，把马鞭递过来，转过去，露出后背：“上个月我抽了你一鞭子，还我。”你把马鞭折断了。' },
            '当天夜里，六千亲兵扛着铺盖搬进了死人营。贾希德身边只剩两千。'
        ],
        goto: 'a3d_08'
      }
    ]
  },

  a3d_08: {
    id: 'a3d_08',
    title: '只放一个人过去',
    art: 'ev_genie_ruins',
    loc: '老兵营外的河滩',
    date: '1562年3月，决战前两夜',
    text: [
      { if: '!flag.a3d_08_gate', text: '半夜，一个亲兵把死人营的弟兄按在沟边，刀架上了他的脖子。' },
      { if: '!flag.a3d_08_gate', text: '沟是贾希德叫他最后两千亲兵挖的，又宽又深，从河边往山脚挖，横在全军背后。天亮就能挖通，后天谁都没有退路，只能往前打。' },
      { if: '!flag.a3d_08_gate', text: '你手下有五万人，可是一个都抽不出来。他们全列在河边，脸朝着对岸。国王的五万人就等着你们掉头。' },
      { if: '!flag.a3d_08_gate', speaker: '领头的亲兵', text: '沟上还留着一条土埂。统帅说了，今晚放一个人从这里回家，放谁你来定。他说你要当统帅，先学会只能救一个。' },
      { if: '!flag.a3d_08_gate', speaker: '你', text: '那你按着他干什么？' },
      { if: '!flag.a3d_08_gate', speaker: '领头的亲兵', text: '已经有人偷着跑过去了，是你们老兵营的鼓手。这个人看见了，不喊，还替他挡着我们。天亮以前那小子不回来，就砍他。' },
      { if: '!flag.a3d_08_gate', text: '鼓手没有跑远，就站在沟对面的黑地里。他死的时候才十六岁，嘴唇上那点绒毛，一百多年没有长过。' },
      { if: '!flag.a3d_08_gate && flag.vets_know', text: '河滩上三千个老兵都在给自己挖坟。仗打完就在这几天，仗一打完，先知走人，他们全得倒下。' },
      { if: '!flag.a3d_08_gate && !flag.vets_know', text: '河滩上还有二十八个坑，是埃兰多和二十七个挨过先知一刀的老兵给自己挖的坟。对营里只说是挖茅坑。仗打完就在这几天，仗一打完，先知走人，他们全得倒下。' },
      { if: '!flag.a3d_08_gate', speaker: '鼓手', text: '大人，后天你能不能别赢？' },
      { if: '!flag.a3d_08_gate', speaker: '{?flag.sahrek_dead:迦摩罗|沙雷克}', text: '不赢，贾希德接着卖人。明年又是五千个，都跟你一样大。' },
      { if: '!flag.a3d_08_gate', speaker: '鼓手', text: '我知道。那你别叫我回去。我活不了，可是我能有两天。我没有喝醉过，没有亲过姑娘，没有长过胡子。' },
      { if: '!flag.a3d_08_gate', text: '刀下面那个弟兄是活人，家里有个三岁的儿子，他一面都没有见过。他跪在那里，把帽子攥成了一团。' },
      { if: '!flag.a3d_08_gate', speaker: '当爹的弟兄', text: '我不跟孩子抢。是我叫他快跑的。大人，我就是……说一声。' },
      { if: '!flag.a3d_08_gate', text: '一个死人的两天，一个活人的一辈子。', cls: 'blow' },
      { if: 'flag.a3d_08_gate && var.eve_n == 1', text: '亲兵又抡起了锹，开始挖最后那条土埂。离天亮还剩一个时辰，你只来得及再做一件事。' },
      { if: 'flag.a3d_08_gate && var.eve_n == 1', text: '埃兰多说，死了一百多年，没有人给他们办过一场丧事，今晚自己补上。货郎赶着酒车过来，张口要的是喜酒的价钱。老兵问他凭什么，他说：“你们又不哭，我看着像办喜事。”' },
      { if: 'flag.a3d_08_gate && var.eve_n == 1', text: '埃兰多塞给你一件旧麻衣，叠了一百年，一滴血都没有沾过。他说，后天穿在里面。' },
      { if: 'flag.a3d_08_gate && var.eve_n == 1 && origin == \'convert\' && !flag.granny_home', text: '你祖母黛瓦坐在坑沿上，一边剥蒜，一边替这些死人唱送葬的歌。' },
      { if: 'flag.a3d_08_gate && var.eve_n == 1 && origin == \'clerk\'', text: '你姐姐苏尼塔塞给你一只手套，右手的，手心磨得发亮。塞利姆活着的时候跟她定过亲，这是他赶车戴的。“你替他拿着缰绳，”她说，“拿稳一点。”' },
      { if: 'flag.a3d_08_gate && var.eve_n == 1 && origin == \'book\'', text: '有个老兵在坑边叫住你，说三十一年前他在刑场站过岗，看着你爹达里安跪下去的。他多挖了一个浅坑，里面放了一支笔。“你爹的丧事也没有人办过。今晚顺带一起办了。”' },
      { if: 'flag.a3d_08_gate && var.eve_n >= 2', text: '天快亮了。老兵把坑沿一个一个拍平，酒底子倒进坑里。沟那边，两千把锹同时停了。' },
      { if: 'flag.a3d_08_gate && var.eve_n >= 2', speaker: '埃兰多', text: '封上了。' }
    ],
    first: ['rest long', 'var eve_n =0', 'quest q_kamala stage 3'],
    shop: {
      name: '货郎的酒车',
      blurb: '办丧事的酒，按喜酒的价钱卖。',
      stock: [
        'greater_healing_potion',
        'healing_potion',
        'strong_antitoxin',
        'heroism_draught',
        'healers_satchel',
        'haste_potion',
        'flash_powder',
        'alchemist_fire',
        'half_plate',
        'splint',
        'shield',
        'elven_cloak'
      ],
      markup: 1.2
    },
    choices: [
      {
        text: '让鼓手走，跪着的弟兄由你来保',
        if: '!flag.a3d_08_gate',
        effects: ['flag a3d_08_gate', 'flag a3d_08_sent', 'var eve_n =1', 'item +s1551_no_belly', 'approval kamala +1'],
        result: [
          '你弯下腰，把自己的脖子伸到了那把刀旁边。',
          { speaker: '你', text: '人是我放的，今晚这一个算他。替他瞒着的也是我。要砍先砍我。' },
          '领头的亲兵看看你，把刀收了。砍全军的统帅，他没有这个胆子。',
          '鼓手在对面愣住了，好像没有想到你真的会答应。',
          { speaker: '埃兰多', text: '还站着干什么？滚！喝醉了再回来！' },
          '鼓手倒着走了好几步，一直看着你们。他忽然扯着嗓子喊。',
          { speaker: '鼓手', text: '大人！后天你赢吧！我不恨你了！' },
          '他转过身，撒开腿跑进了黑地里，跑得像是有人在后面喊他吃饭。',
          '当爹的弟兄从地上爬起来，把攥皱的帽子戴了回去，跟你说，应该的。他说完走到河边，蹲了很久。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '喊鼓手回来，放当爹的过去：活人先走',
        if: '!flag.a3d_08_gate',
        effects: ['flag a3d_08_gate', 'flag a3d_08_drummer', 'var eve_n =1', 'item +s1551_no_belly', 'world host +1'],
        result: [
          '你喊了他三声。鼓手在黑地里站了很久，自己踩着土埂走了回来。亲兵把刀收了。',
          '当爹的弟兄走到沟边，又转回来，给大家鞠了一躬。没有人骂他，有人把自己的酒囊扔了过去。他过了沟，头也没敢回。',
          '鼓手抡起鼓槌砸在你肩膀上，砸了一下，又砸一下，后来没有力气了，把额头抵在你胸口上，干嚎，一滴眼泪都没有。',
          { speaker: '鼓手', text: '那你赔我！' },
          '你从货郎车上搬了一坛最贵的酒给他。他一口气灌下去，等了半天，没有醉。死人喝不醉。',
          '迦摩罗走过来，抱住他的脑袋，在他脑门上响亮地亲了一口。',
          { speaker: '迦摩罗', text: '行了，姑娘亲过了。' },
          { speaker: '鼓手', text: '大夫，你都能当我娘了。' },
          { speaker: '迦摩罗', text: '你一百三十二了，小兔崽子，我该管你叫太爷爷！' },
          '老兵笑得坐进了坑里。鼓手也笑了，拿袖子抹了一把脸，坐到埃兰多旁边，挖自己的坑去了。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '跟亲兵争：死人不算人头，两个都放',
        if: '!flag.a3d_08_gate',
        check: { skill: 'persuasion', dc: 15, alt: ['deception'], mods: [{ if: 'flag.a3d_05_warned', n: 2, why: '你提前跟亲兵说过统帅会卖他们，他们记得' }] },
        ok: {
          text: [
            { speaker: '你', text: '他一百年前就死了，名册上划掉了。统帅说放一个人。他算人吗？' },
            '领头的亲兵张着嘴，看看对面的鼓手，又看看刀下面这个人。他把刀往地上一插，转过身去，背对着沟。',
            { speaker: '领头的亲兵', text: '我就看见过去了一个。你们谁看见两个了？' },
            '两千个亲兵一起转过身去。',
            '当爹的弟兄踩着土埂跑了过去。鼓手在对面等着他，一下跳到他背上，举着鼓槌冲你挥。',
            { speaker: '鼓手', text: '大人！后天你赢吧！我不恨你了！' }
          ],
          effects: ['flag a3d_08_gate', 'flag a3d_08_sent', 'var eve_n =1', 'item +s1551_no_belly', 'rep legion +1'],
          goto: 'a3d_08'
        },
        fail: {
          text: [
            { speaker: '你', text: '他一百年前就死了。死人不算人头。' },
            { speaker: '领头的亲兵', text: '我们统帅也是死的。你敢说他不算人？' },
            '鼓手在对面听见了，脸一下子垮了下来。',
            { speaker: '鼓手', text: '原来我不算啊。' },
            '他踩着土埂走了回来，把鼓槌扔进了河里，谁也不看。你把那个当爹的推过了沟，再回头去找他，找到天快亮，才在他自己的坟坑里找着。你在坑边坐了很久，他才肯伸出手，让你把捞回来的鼓槌塞给他。'
          ],
          effects: ['flag a3d_08_gate', 'flag a3d_08_drummer', 'var eve_n =1', 'item +s1551_no_belly', 'approval kamala -1'],
          goto: 'a3d_08'
        }
      },
      {
        text: '一个都不挑：给死人营每人写张路条，打完仗走',
        if: '!flag.a3d_08_gate',
        effects: ['flag a3d_08_gate', 'flag a3d_08_drummer', 'flag passes_given', 'var eve_n =1', 'item +s1551_no_belly', 'world host +1'],
        result: [
          '你把刀从那个弟兄的脖子上推开了。',
          { speaker: '你', text: '鼓手会回来的，用不着你们砍人。回去告诉统帅，他这一课我不学。要走，打完仗我们一起走。' },
          '你蹲在沟边写了一夜的路条，手都写僵了。四百多个弟兄排着队领，领完折起来塞进靴子里。有个兵让人当死人抬走，半路自己坐了起来，全营都管他叫睡着的兵。他领了两张。',
          { speaker: '睡着的兵', text: '一张垫鞋，一张留着做梦用。' },
          '当爹的弟兄领了一张，又把帽子戴上了。他说，那我就再多活两天，活着走过去。',
          '鼓手听见了，自己踩着土埂走了回来，排在最后一个。他没有打完仗的那天了，他自己也知道。你还是给他写了一张。',
          { speaker: '鼓手', text: '上面写我多少岁？' },
          { speaker: '你', text: '十七。' },
          '他把那张纸看了很久，折得方方正正，揣在胸口上。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '往沟上铺一条路：今晚谁想走，都走',
        tag: '神',
        if: '!flag.a3d_08_gate && is.god',
        effects: ['flag a3d_08_gate', 'flag a3d_08_drummer', 'var eve_n =1', 'item +s1551_no_belly', 'world host +2'],
        result: [
          '你往沟沿上踩了一脚。土自己从沟底升起来，铺成一条大路，宽得能并排走八匹马。两千个亲兵提着锹，眼睁睁看着它从脚边铺过去。',
          { speaker: '你', text: '天亮以前都通。谁想走，不用问我，也不用问他。' },
          '当爹的弟兄爬起来，第一个跑过去，跑到对面，蹲在地上哭出了声。后面又走了两百多个。没有人拦，也没有人骂。',
          '鼓手在对面站了很久。没有人追他，也没有人喊他。他自己走了回来。',
          { speaker: '鼓手', text: '你不拦我，我倒想看看你怎么赢了。看完我再死，不亏。' },
          '五万人里，四万九千多个没有走。领头的亲兵把锹往地上一扔，小声问你，这条路他能不能也走一趟，他家里有个娘。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '跳进坑里，替埃兰多量长短',
        if: 'flag.a3d_08_gate && var.eve_n < 2',
        effects: ['var eve_n =2', 'flag elando_brow'],
        result: [
          { speaker: '埃兰多', text: '短了！脚伸不直！你下来帮我量量！' },
          '你跳下去，挨着他躺平。坑里很凉，天上的星星只剩窄窄的一条。',
          { speaker: '埃兰多', text: '这半条眉毛，是我女儿燎的。四岁，拿着蜡烛，非要看看我睡着了没有。就在我出门打仗那天早上。' },
          { speaker: '埃兰多', text: '她追着我的马哭了一路，说，爹，我赔你一条。我说行，等我回来你赔。' },
          '他从来没有跟别人讲过这件事。你想说点什么，嗓子堵住了。',
          { speaker: '埃兰多', text: '后天你要是看见我倒下去，不许停手，不许回头。答应我。' },
          { speaker: '你', text: '我不答应。' },
          '他拿胳膊肘狠狠捅了你一下：“兔崽子。”过了一会儿，又捅了一下，轻的，“起来吧。再挖长一拃，你也躺得下。”'
        ],
        goto: 'a3d_08'
      },
      {
        text: '帮沙雷克给坟坑抹没药，听他说塞利姆',
        if: 'flag.a3d_08_gate && var.eve_n < 2 && !flag.sahrek_dead',
        effects: ['var eve_n =2', 'approval sahrek +2', 'quest q_sahrek stage 3'],
        result: [
          '沙雷克提着一桶没药，挨个坑抹过去。这是给死人抹的油，捂死塞利姆的那块布上，也是这个味。',
          { speaker: '沙雷克', text: '今天总算用对了地方。' },
          '抹到最后一个，他从怀里掏出一副新刻的羊骨骰子，要放到塞利姆的坟上。塞利姆活着的时候见人就赌这个，一把都没有赢过。',
          { speaker: '沙雷克', text: '我爪子笨，六刻得像个五。他会不会嫌弃？' },
          { if: 'origin == \'book\'', speaker: '你', text: '他自己刻的也这样。他拿那副破骰子，输了我三年的饼。' },
          { if: 'origin == \'clerk\'', speaker: '你', text: '他自己刻的也这样。{?flag.p_clerk_06_dragged:他最后跟我掷的那一把也输了，半夜还是把我拖到里面去睡，自己守着门口。|他就赢过我一把，还是骗我的，为了抢那张漏风的铺。}' },
          { if: 'origin == \'convert\'', speaker: '你', text: '他自己刻的也这样。就一颗刻得好，六面全是六，是给我弟弟的，怕我弟弟跟他一样老是输。' },
          '沙雷克哈哈大笑，笑到一半，拿胳膊挡住了脸。',
          { speaker: '沙雷克', text: '你怎么从来不问我，那天夜里他挣了多久？' },
          { speaker: '你', text: '因为我就躺在旁边。我知道。' },
          '他蹲在坑边，把脸埋进了膝盖里。你把剩下的半桶没药提过来，跟他一起抹完了。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '叫迦摩罗和莱耶娜来哭丧，再吻莱耶娜',
        if: 'flag.a3d_08_gate && var.eve_n < 2 && party.layena && flag.layena_table && !flag.layena_love',
        effects: ['var eve_n =2', 'flag layena_love', 'approval layena +1'],
        result: [
          '迦摩罗不会哭。她在坑前面蹲下来，抓了一把土，攥在手里不放。',
          { speaker: '迦摩罗', text: '{?flag.crossed:火船那天夜里，我追上去给贾希德上药。他就问了我一句|我给贾希德换了一年的药。他每次都问我一样的话}，疼是什么感觉，他忘了。' },
          '说完她真的哭了。莱耶娜接着哭，鹰身女妖一张嘴就是两个音，一高一低，像两只猫在吵架。满河滩的老兵笑得从坑里爬出来。',
          '莱耶娜把一袋银币倒进坑里，那是贾希德付给她的赏钱。“份子钱。我向他报过你四十一次。”',
          { speaker: '你', text: '第四十二次报什么？' },
          '你没有等她回答，低头吻了她。她的翅膀一下子全张开了，扇灭了三盏灯。',
          { speaker: '莱耶娜', text: '第四十二次。这个不报。' }
        ],
        goto: 'a3d_08'
      },
      {
        text: '叫迦摩罗带头哭丧',
        if: 'flag.a3d_08_gate && var.eve_n < 2 && (!party.layena || !flag.layena_table || flag.layena_love)',
        effects: ['var eve_n =2', 'approval kamala +1'],
        result: [
          '迦摩罗不会哭。她站在坑前面一动不动，老兵们都不好意思再等了。',
          { speaker: '迦摩罗', text: '{?flag.crossed:火船那天夜里，我追上去给贾希德上药。他就问了我一句|我给贾希德换了一年的药。他每次都问我一样的话}，疼是什么感觉，他忘了。' },
          '说完她真的哭了。她拿袖子狠狠擦了一把，骂旁边的老兵看什么看。',
          { if: 'party.layena', text: '莱耶娜接着哭，鹰身女妖一张嘴就是两个音，一高一低，像两只猫在吵架，满河滩的人笑得从坑里爬出来。哭完她把一袋银币倒进坑里：“份子钱。我向贾希德报过你四十一次。”' },
          { if: '!party.layena', text: '老兵们没有笑。有个最老的爬出坑来，把自己那碗酒端给她：“大夫，你哭得真好。就冲这一声，死得值。”' }
        ],
        goto: 'a3d_08'
      },
      {
        text: '去那个小坟坑：贾希德一个人站在那里',
        if: 'flag.a3d_08_gate && var.eve_n < 2',
        effects: ['var eve_n =2', 'flag jahid_wound_seen', 'flag a3d_08_pit'],
        result: [
          '坑很短，只到你的腰。贾希德站在坑边，没有带卫兵。你的手按在了刀上。',
          { speaker: '贾希德', text: '你现在动手也行。捅不死我，白费一把好刀。' },
          { speaker: '贾希德', text: '这是给谁挖的？' },
          { speaker: '你', text: '给一个九岁的孩子。埃兰多挖的。他说那孩子也死在明见山，也没有办过丧事。' },
          '贾希德绕着那个小坑走了一圈。然后他弯腰跳下去，躺平了试了试，两条小腿搭在坑沿外面。',
          { speaker: '贾希德', text: '短了。' },
          '他坐起来，解开布，给你看肚子上那道没有血的口子，跟让你看一处旧刀伤没有两样。',
          { speaker: '贾希德', text: '后天我要是赢了，你接我的班。你要是赢了，也是你接。所以早点睡。' },
          '他拍掉身上的土走了。坑沿让他踩塌了一角，他走出几步，又回来，用手一点一点拍平了。'
        ],
        goto: 'a3d_08'
      },
      {
        text: '去看封沟',
        if: 'flag.a3d_08_gate',
        result: [
          '最后那条土埂在太阳出来以前挖断了。领头的亲兵把锹扛上肩，回头招呼弟兄们收工，走了两步，停住了。',
          '沟在他西边。他的两千个弟兄，也全站在东边。',
          { speaker: '领头的亲兵', text: '统帅的帐篷……在哪一边？' },
          '你抬手指了指。东边，离河最近的那一顶，比谁都靠前。',
          { speaker: '领头的亲兵', text: '他把自己也关在里面了。' },
          '前面是河，对岸是罗阇国王的五万人。背后是沟。五万人，两千亲兵，一个统帅，谁都没有退路了。'
        ],
        goto: 'a3d_09'
      }
    ]
  },

  a3d_09: {
    id: 'a3d_09',
    title: '左肩是旧伤',
    art: 'ev_the_heroine',
    loc: '加马克里特，北岸',
    date: '1562年3月，决战前夜',
    text: [
      { if: '!flag.a3d_09_ari', text: '阿莉亚斯拉把贾希德的刀插在你脚前，一支箭跟着顶住了你的牙。' },
      { if: '!flag.a3d_09_ari', speaker: '阿莉亚斯拉', text: '他的刀给你。我爹的手指给我。' },
      { if: '!flag.a3d_09_ari', text: '她是先知贾达尔的女儿，外城精灵的头领。去年秋天她爹的尸骨烧光了，这世上就剩一根食指，在你嘴里。' },
      { if: '!flag.a3d_09_ari && flag.told_ari', speaker: '阿莉亚斯拉', text: '你告诉过我，我爹一四四六年就死了。我谢过你了，掐着你脖子谢的。' },
      { if: '!flag.a3d_09_ari && flag.crossed && flag.rt_h', speaker: '阿莉亚斯拉', text: '你把我爹的头骨摆在城头上，{?flag.wall_ari:叫我自己去问。他答错了，我埋的是猫，我撒谎说了个对字|我朝你崩了一箭}。{?flag.wall_ari:我一说对，他们就把骨头烧了。|他们烧完了，我才信。}{?flag.ring_thrown:你扔给我的那枚戒指，里圈的字是我七岁刻的。|我去灰里扒了一夜，扒到了他的戒指，烧得都变了形。}' },
      { if: '!flag.a3d_09_ari && !flag.told_ari && !flag.crossed', speaker: '阿莉亚斯拉', text: '你们谁都不告诉我。我自己去灰里扒的，扒到了我爹的戒指，烧得都变了形。' },
      { if: '!flag.a3d_09_ari && !(flag.crossed && flag.rt_l)', speaker: '阿莉亚斯拉', text: '他还留给我一封信，叫我等他死了再拆。我拆了。上面写的是，豺狼人，一个不留。' },
      { if: '!flag.a3d_09_ari && !(flag.crossed && flag.rt_l)', text: '军团里一多半是豺狼人。这封信要是念出去，今晚就会有人拿刀砍自己的同帐弟兄。' },
      { if: '!flag.a3d_09_ari && !(flag.crossed && flag.rt_l)', speaker: '阿莉亚斯拉', text: '我当场烧了，谁都没告诉。我爹不是好人。可他是我爹，手指头你得还我。' },
      { if: '!flag.a3d_09_ari && flag.crossed && flag.rt_l', speaker: '阿莉亚斯拉', text: '那封信我念过一回，死了四千人。我不念第二回了。我就要他的骨头。' },
      { if: '!flag.a3d_09_ari', speaker: '阿莉亚斯拉', text: '那个假的我也去杀过。箭从她身上穿过去，带出来一把沙子。' },
      { if: '!flag.a3d_09_ari', text: '你说不出话，箭头磕着你的门牙，咯咯地响。你明天还用得着这根骨头。没有它，那只冒充先知的巨灵一翻脸，谁都拦不住。' },
      { if: '!flag.a3d_09_ari', text: '对岸亮着五万堆火。赫曼特森国王按兵不动，他在等你们自己先打完，再过河来收拾剩下的。' },
      { if: '!flag.a3d_09_ari', speaker: '阿莉亚斯拉', text: '张嘴。我数到三。一。' },
      { if: '!flag.a3d_09_ari', text: '她的手很稳。弓已经拉满了。', cls: 'blow' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', text: '箭拿开了。阿莉亚斯拉骂到嗓子都哑了，骂完才想起来，她是替贾希德带话来的。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '阿莉亚斯拉', text: '贾希德说，明天正午，河心沙洲，你跟他两个人打。谁站着，统帅大印归谁。没有这颗印，你下令停战，他的亲兵不认，对岸也不认。他已经喊给两岸听了。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '阿莉亚斯拉', text: '还有一句。他左肩是旧伤，叫你别打左肩。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', text: '她说到这里，一脚踢翻了你的凳子。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '阿莉亚斯拉', text: '他是我侄子！我看着他长大的！哪有打架以前告诉别人自己哪里有伤的？' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', text: '她还没骂完，一个人从帐帘下面爬了进来。他脖子上套着绞索，绳子的另一头拖在帐外。阿莉亚斯拉的箭一下子转过去，对准了他的眼睛。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', text: '是贾希德的行刑官。{?flag.lajin_dead:去年冬天在刑场上砍了拉津的，就是这个人。}{?visited.a3d_04 && !flag.lajin_dead:去年冬天在刑场上逼拉津写名字，写完就要砍他的，就是这个人。}{?!visited.a3d_04:军团里砍头的活都归他。}他跪在你面前，牙齿抖得咯咯响。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.kill_order', speaker: '行刑官', text: '十一年前杀塞利姆的那张军令在您手里。统帅叫您现在交出来。外面两个亲兵牵着绳子，数到一百，我拿不出去，他们就勒死我。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.kill_order', text: '他说完，把头磕在了地上。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.kill_order', speaker: '行刑官', text: '大人，我求您，千万别给我。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && !flag.kill_order', text: '他怀里抱着一只公文匣。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && !flag.kill_order', speaker: '行刑官', text: '十一年前杀塞利姆的那张军令就在这只匣子里。统帅叫我今晚烧了它。他怕我来找您，叫两个亲兵牵着绳子，我骗他们说进来借火。数到一百我不出去，他们就勒死我。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && !flag.kill_order', speaker: '行刑官', text: '大人，您说一句话。我烧，还是不烧？' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.lajin_dead', speaker: '行刑官', text: '拉津是我砍的。大人要是想让他们拉这根绳子，我不怨。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '你', text: '你不要命了？' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '行刑官', text: '我砍了十一年的头，没有一个下令的人敢当面把军令念出来。我弟弟就是让一张军令派去填沟的，死在沟里。我到今天都不知道，那张纸上写他犯了什么。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '行刑官', text: '统帅亲口说的，军团可以给您，这张纸不行。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', text: '绳子猛地绷直了。行刑官的脑袋往后一仰，两只手抓住了自己的脖子。' },
      { if: 'flag.a3d_09_ari && !flag.a3d_09_exec', speaker: '帐外的亲兵', text: '七十！七十一！' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', text: '帘子又掀开了。进来的是贾希德。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', text: '他一直站在外面，全听见了。阿莉亚斯拉抬腿就踢在他小腿上：“你还有脸进来！”' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face && visited.a2d_10b', speaker: '贾希德', text: '你营里今晚太安静，一听就是在商量事。我教过你，留个人在外面讲笑话。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face && !flag.kill_order', text: '行刑官抱着匣子，刚从他身边跑过去。他看见了，没有叫人追。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', speaker: '你', text: '左肩有伤，叫我别打左肩。你怕我赢不了你。你明天想故意输给我。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', speaker: '贾希德', text: '对。五万人归你。你会数人，会给他们做饭。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', speaker: '你', text: '军团我不要你让。你把杀塞利姆的军令当着他们念了。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', text: '他张了两次嘴。他能把五万人白送给你，就是念不出那三个字。', cls: 'reveal' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', speaker: '贾希德', text: '别的都给你。这张不行。明天正午你要是不上沙洲，北岸的鼓就响，前三万人先下水。第一排还是豺狼人。' },
      { if: 'flag.a3d_09_exec && !flag.a3d_09_face', text: '他不是吓唬你。他把帘子放下来，走了。' },
      { if: 'flag.a3d_09_exec && flag.a3d_09_face', text: '他能把五万人白送给你，就是不敢当着他们念三个字，塞利姆。', cls: 'reveal' },
      { if: 'flag.a3d_09_exec && flag.a3d_09_face', speaker: '阿莉亚斯拉', text: '明天你不去也不行。他下过令了，正午你不上沙洲，北岸的鼓就响，前三万人先下水。第一排还是豺狼人。' },
      { if: 'flag.a3d_09_exec', text: '过了一会儿，风从河上送来一个人念字的声音。圣骨车，两名车夫，念到这里就停住，又从头念起。他一个人坐在沙洲上练。' },
      { if: 'flag.a3d_09_exec && (class == \'fighter\' || class == \'monk\')', text: '他的刀还插在地上。你掂了掂。他把刀重新磨过了，磨的是你惯用的那一边。' },
      { if: 'flag.a3d_09_exec', speaker: '阿莉亚斯拉', text: '两岸十万人都绷着弦，谁手一抖放了箭，你们俩谁输谁赢都没有用。' },
      { if: 'flag.a3d_09_exec && flag.truce_call && flag.vets_know && flag.kill_order', speaker: '阿莉亚斯拉', text: '你要是有办法拦住这十万人，就得今晚动手。你说，明天打，还是不打？' },
      { if: 'flag.a3d_09_exec && !(flag.truce_call && flag.vets_know && flag.kill_order)', speaker: '阿莉亚斯拉', text: '你跟他上沙洲，赶在别人动手以前打完。你去不去？' },
    ],
    first: ['level 8', 'world shadow 1', 'codex s1551_ghamakrit'],
    choices: [
      {
        text: '答应她：明天打完，手指和骨灰全归你',
        if: '!flag.a3d_09_ari',
        effects: ['flag a3d_09_ari', 'flag ari_promised'],
        result: [
          '你把箭头从牙上推开半寸，好让自己说得清楚。',
          { speaker: '你', text: '明天打完，手指还你，骨灰也还你。我亲手挖坑。' },
          '她闭着眼睛听你的声音，听了很久。她射箭从来不睁眼，听人撒谎也从来没有听错过。',
          '她松了弓弦，把箭壶解下来，放在你脚边。',
          { speaker: '阿莉亚斯拉', text: '那我今晚睡你这边。有人来杀你，我先射他。你明天得给我活着。' }
        ],
        goto: 'a3d_09'
      },
      {
        text: '咬紧了不给：你射吧，射碎了你爹就少一块',
        if: '!flag.a3d_09_ari',
        effects: ['flag a3d_09_ari', 'rep legion +1'],
        result: [
          '你咬住箭头，从牙缝里往外挤字。',
          { speaker: '你', text: '射啊。射碎了，你爹就再少一块。' },
          { text: '箭擦着你的耳朵，钉进了帐篷柱子。', cls: 'blow' },
          { if: 'visited.a1_08b', text: '箭杆上刻着你的名字。十一年前她刻好了给你看，说你敢跑就拿它射你。笔画已经让她摸平了。' },
          '她把弓往地上一扔，在你对面盘腿坐下，不走了。',
          { speaker: '阿莉亚斯拉', text: '我就在这里盯着你。明天你敢把它咽下去，我就剖开你。' },
          { speaker: '你', text: '行。先说正事，他的刀为什么给我？' }
        ],
        goto: 'a3d_09'
      },
      {
        text: '展开军令，大声念给行刑官和帐外的亲兵听',
        if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.kill_order',
        effects: ['flag a3d_09_exec', 'flag a3d_09_face', 'rep legion +1'],
        result: [
          '你把那张发黄的纸凑到灯下，念得帐外也听得见。',
          { speaker: '你', text: '圣骨车两名车夫，塞利姆，{pc}，渎神，即刻处死。下令的人，贾希德。' },
          '外面数到八十六，停住了。你走过去，一把掀开了帘子。',
          { text: '牵着绳子的人是贾希德。', cls: 'blow' },
          { speaker: '你', text: '军团你都肯给我，一张纸你怕什么？'},
          '他张了两次嘴，没有答上来。绳子从他手里掉在地上。他转过身，一个人往河边走了，两个亲兵低着头跟在后面。',
          '行刑官把绞索从脖子上摘下来，看了看，忽然抱住离他最近的一条腿，放声大哭。那是阿莉亚斯拉的腿。她举着弓，两只手不知道该往哪里放。'
        ],
        goto: 'a3d_09'
      },
      {
        text: '把军令给他保命（交了，今晚就拦不住明天的仗）',
        if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.kill_order',
        effects: ['flag a3d_09_exec', 'unflag kill_order', { if: 'item.s1551_kill_order', then: ['item -s1551_kill_order'] }, 'world host +1'],
        result: [
          { speaker: '你', text: '拿着，走。塞利姆要是坐在这里，也会叫我给你。' },
          '行刑官接过那张纸，抖得比刚才还厉害。他冲外面喊了一声拿到了，绳子立刻松了，接着开始把他往外拖。',
          { speaker: '行刑官', text: '我跟他说烧了，我不烧！我锁在匣子里，明天当着十万人，我自己给您送回来！您信不信我？' },
          { speaker: '你', text: '我信。' },
          '帘子落了下来。阿莉亚斯拉骂你是全天下最蠢的人，说这张纸你再也别想见到了。骂完，她把自己的水壶扔进了你怀里。'
        ],
        goto: 'a3d_09'
      },
      {
        text: '一刀砍断绳子：报他吊死了，这个人归死人营',
        if: 'flag.a3d_09_ari && !flag.a3d_09_exec && flag.kill_order',
        check: { skill: 'athletics', dc: 14, alt: ['sleight'] },
        ok: {
          text: [
            '绳子断了。外面两个亲兵一屁股坐在地上，爬起来就提着刀往里冲。阿莉亚斯拉只放了一箭，把两个人的袖子钉在了同一根柱子上。',
            { speaker: '你', text: '回去就报，行刑官已经吊死了。军册上死了的人，都归我的死人营。' },
            '两个亲兵你看看我，我看看你。空着手回去，下一个套绞索的就是他们。',
            { speaker: '帐外的亲兵', text: '大人……死人营还缺不缺人？' },
            { speaker: '你', text: '缺两个。' }
          ],
          effects: ['flag a3d_09_exec', 'world host +1'],
          goto: 'a3d_09'
        },
        fail: {
          text: [
            '你的刀砍下去以前，绳子先收紧了，把行刑官拖倒在地，一路拖到帘子边。你扑上去，把左手塞进绞索和他脖子中间。',
            '绳子勒进了你的手背，你听见自己的指头响了一声。',
            { speaker: '阿莉亚斯拉', text: '低头！' },
            '一箭从你头顶飞过去，射断了绳子。行刑官趴在地上咳了半天，先去看你那只手。',
            { speaker: '你', text: '军册上你今晚已经吊死了。死了的人，都归我的死人营。去，找迦摩罗大夫，叫她来骂我。' }
          ],
          effects: ['flag a3d_09_exec', 'world host +1', 'hp -5'],
          goto: 'a3d_09'
        }
      },
      {
        text: '给他一张旧粮单去烧：真的你藏好，明天送来',
        if: 'flag.a3d_09_ari && !flag.a3d_09_exec && !flag.kill_order',
        effects: ['flag a3d_09_exec', 'rep legion +1'],
        result: [
          '你从桌上抓起一张旧粮单，折成一样大小，塞进他手里。',
          { speaker: '你', text: '烧这张，烧成灰给他看。真的你锁在匣子里，明天当着十万人，你亲手送到沙洲上来。' },
          { speaker: '行刑官', text: '您不自己留着？' },
          { speaker: '你', text: '他不放心，今晚准来搜我的帐篷。他想不到你敢骗他。' },
          '行刑官自己都没有想到。他愣了一下，挺直了腰。绳子把他往后一拽，他倒着爬了出去，一边爬一边冲外面喊：“借到火了！别拉！别拉了！”'
        ],
        goto: 'a3d_09'
      },
      {
        text: '叫他现在就打开匣子，把军令念给我听',
        if: 'flag.a3d_09_ari && !flag.a3d_09_exec && !flag.kill_order',
        effects: ['flag a3d_09_exec', 'world host +1'],
        result: [
          '行刑官打开匣子。他砍了十一年的头，第一次自己开口念军令。',
          { speaker: '行刑官', text: '圣骨车两名车夫，塞利姆……{pc}。渎神。即刻处死。' },
          '他念到第二个名字，抬起了头。这张纸上写着该死的人，就坐在他面前。',
          { speaker: '帐外的亲兵', text: '八十九！九十！' },
          { speaker: '行刑官', text: '我不烧了。今晚放在您这里不行，他睡不着，准来搜。明天当着十万人，我给您送到沙洲上去。' },
          '他把军令锁回匣子，抓了一把灯灰抹在手上，倒着爬了出去：“烧完了！别拉了！你们看，手都烧黑了！”'
        ],
        goto: 'a3d_09'
      },
      {
        text: '看那根绳子一眼，叫它去捆外面两个亲兵',
        tag: '神',
        if: 'flag.a3d_09_ari && !flag.a3d_09_exec && is.god',
        effects: ['flag a3d_09_exec', 'world host +1'],
        result: [
          '绞索自己松开了，像一条蛇，从行刑官脖子上滑下来，顺着来路爬了出去。外面数到八十八，变成了两声惨叫。',
          '帘子掀开一看，两个亲兵背靠背捆在一起，绳头还打了一个很漂亮的结。',
          { speaker: '行刑官', text: '大……大人，那我还用回去吗？' },
          { if: 'flag.kill_order', speaker: '你', text: '不用。军令在我这里，明天我自己交到他手上。' },
          { if: '!flag.kill_order', speaker: '你', text: '匣子抱紧了，别烧。明天当着十万人，你给我送到沙洲上去。' },
          '阿莉亚斯拉绕着那个结走了一圈，把弓放下了：“早知道你会这个，我还拿箭顶你的牙干什么。”'
        ],
        goto: 'a3d_09'
      },
      {
        text: '不打。今晚就动手，叫十万人明天打不起来',
        if: 'flag.a3d_09_exec',
        req: 'is.god || (flag.truce_call && flag.vets_know && flag.kill_order)',
        reqText: '眼下拦不住：要对岸肯听你的收尸号，要三千老兵知道自己早就死了还肯跟你，还要杀塞利姆的那张军令在你手里',
        result: [
          '你把贾希德的刀拔出来，扔在了一边。',
          { speaker: '你', text: '不打。他想输，那是他一个人的事，十万人凭什么陪他死？' },
          { if: 'flag.truce_call', text: '你走到河边，把收尸号举到嘴边，只吹了一声。对岸有个人蹚着水站了出来，两只手空着。是对岸的主将毗罗阇。' },
          { if: 'flag.truce_call', speaker: '毗罗阇', text: '大半夜的，你收谁！' },
          { if: 'flag.truce_call', speaker: '你', text: '明天正午我还吹！你们的人还认不认？' },
          { if: 'flag.truce_call', speaker: '毗罗阇', text: '你自己空着手站在最前面，我们就认！滚回去睡觉！' },
          { if: 'flag.vets_know', text: '你转过身，吓了一跳。埃兰多带着三千老兵站在你背后，明天的第一排，他们今晚就排好了，脸朝着自己人。' },
          { if: 'flag.vets_know', speaker: '埃兰多', text: '孩子，我们死过了，不怕挤。你说不冲，后面五万人谁也别想从我们身上踩过去。' },
          { speaker: '阿莉亚斯拉', text: '他们听你的，鼓不听你的。军规是听见鼓就往前冲，不冲的砍头。你明天不去，那四十面鼓就得响。' },
          { speaker: '你', text: '全军的战鼓放在哪里？' },
          '她睁开了眼睛，看着你，慢慢把箭壶又背了回去。',
          { speaker: '阿莉亚斯拉', text: '你要几个人？' }
        ],
        goto: 'rw_d_01'
      },
      {
        text: '拔起刀：回去告诉他，明天正午，我来',
        if: 'flag.a3d_09_exec',
        result: [
          '你把刀从土里拔出来，挥了一下。刀很轻，像是给你配的。',
          { speaker: '你', text: '你告诉他，左肩我偏要打。他想输，也得输得像样一点。' },
          '阿莉亚斯拉哼了一声，嘴角动了一下，又骂了一句很难听的。',
          '她走出几步，又回过头。',
          { speaker: '阿莉亚斯拉', text: '你听，他还在念。念不过去那三个字。你明天……帮他念过去。' }
        ],
        goto: 'f_d_01'
      },
      {
        text: '把刀还给她：我用自己的',
        if: 'flag.a3d_09_exec',
        effects: ['flag a3d_09_own_blade'],
        result: [
          '你把刀拔出来，倒过来，刀柄朝着她递了回去。',
          { speaker: '你', text: '我拿他的刀打赢他，他会说是刀好。我用自己的。' },
          '她睁开了眼睛，第一次正眼看你。',
          { speaker: '阿莉亚斯拉', text: '难怪他老说起你。他说起别人，从来只说死了多少个。' },
          '她走出几步，又回过头。',
          { speaker: '阿莉亚斯拉', text: '你听，他还在念。念不过去那三个字。你明天……帮他念过去。' }
        ],
        goto: 'f_d_01'
      },
      {
        text: '告诉她：我现在就去，用不着刀',
        tag: '神',
        if: 'flag.a3d_09_exec && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a3'],
        result: [
          { speaker: '你', text: '等什么正午。我现在去他帐里等他。' },
          '你站起来往外走。河上的风停了，两岸的火堆同时矮了一截，火苗全朝着你的方向弯了过来。',
          '阿莉亚斯拉跟出来两步，站住了。她把弓背到背上，两只手空着，不知道往哪里放。',
          { speaker: '阿莉亚斯拉', text: '他是我侄子。你……别弄疼他。' },
          '河对岸的狗一起叫了起来，又一起闭了嘴。你朝贾希德的大营走了过去。'
        ],
        goto: 'gd_d_01'
      }
    ]
  },

  f_d_01: {
    id: 'f_d_01',
    title: '两岸看着',
    chapter: '终章 · 军 · 两岸看着',
    art: 'ev_undead_army',
    loc: '加马克里特，河心沙洲',
    date: '1562年3月，正午',
    text: [
      '贾希德没有拔刀，先把统帅大印扔在了你脚前的水里。',
      { speaker: '贾希德', text: '捡起来。今天谁都不用死。' },
      '没有这颗印，谁下令停战都不算数，他的亲兵不认，对岸也不认。',
      '沙洲只有三十步宽，水刚没过脚脖子。北岸五万人，南岸五万人，全伸着脖子看着你们俩。谁手一抖放了箭，十万人就在水里杀成一团。',
      { speaker: '贾希德', text: '你坐我的位子，我给你牵马。仗接着打，打得小一点。埃兰多他们就能一直活着。' },
      { speaker: '你', text: '一年得死多少人？' },
      { speaker: '贾希德', text: '看手艺。我最好的一年，只死了四千。' },
      '他说得很认真，像在教你怎么省粮食。北岸第一排站着埃兰多，正使劲踮着脚，想听清楚你们在说什么。',
      { if: 'flag.kill_order', text: '你从怀里抽出那张发黄的军令，十一年前他下令捂死塞利姆的那一张。' },
      { if: '!flag.kill_order', text: '你还没有开口，行刑官自己蹚着水过来了，把一只公文匣塞进你怀里：“我替他保管十一年了，夜里老觉得它在响。您拿走吧。”最上面那一张，就是杀塞利姆的军令。' },
      { speaker: '你', text: '印我不要。你把这个念了，当着他们的面念。' },
      '贾希德看着那张纸，就像看着一条蛇。',
      { speaker: '贾希德', text: '打赢我再说。' },
      { if: 'flag.viraj_foe', text: '毗罗阇站在南岸水边，端着弩，弩口对着自己人：“谁敢放箭，我先射谁！”' },
      { if: 'flag.a1_11_river', text: '南岸有个女伙夫使劲踮着脚看你。十一年前，六百个俘虏跟着你从圣骨车下面爬出了营，最后抱着娃娃上船的那个就是她。' },
      { if: 'flag.owned_theft', text: '南岸有人学起了狗叫，给你助威。自从你隔着河认了那根骨头是你偷的，对岸不少人都挺喜欢你。' },
      { if: 'flag.owned_theft', text: '北岸第一排站着枪兵营的那个百夫长。他弟弟胸口缝过的那块羊骨头，他缝在了自己胸口，朝你拍了拍。' },
      { if: 'flag.crossed && flag.rt_h', text: '南岸还有人喊你的名字，喊到一半，想不起来该帮哪一边，又咽了回去。' },
      { if: 'flag.kalesh_ally', text: '先知站在北岸的车顶上，抬手按住了风。河面平得像一块铁，一粒沙子都没有飞。' },
      { if: 'flag.a3d_09_own_blade', text: '贾希德今天没有带盾。昨晚你把刀退还给他，他大概觉得这样才公平。' }
    ],
    first: ['level 10', 'quest q_main stage 4', 'quest q_duty stage 4'],
    choices: [
      {
        text: '捡起大印，当场下令：贾希德，出列，念军令！',
        effects: [
          'rep legion +1',
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: [
          '你把大印捞起来，往胳膊下面一夹，朝着北岸喊。',
          { speaker: '你', text: '我下第一道令！贾希德，出列！念军令！' },
          '北岸轰地笑了。贾希德的嘴角也动了一下，他差一点就迈了那一步。',
          { speaker: '贾希德', text: '打赢我，我就是你的兵。你叫我念什么，我念什么。' },
          '同伴们退到了北岸水边。沙洲上只剩你们两个。'
        ],
        combat: {
          title: '两岸看着',
          intro: ['贾希德拔出刀，照着操场上的规矩，先朝你行了一个礼。', { speaker: '贾希德', text: '新统帅，请。' }],
          enemies: [{ id: 's1551_jahid_duel', hpMult: 0.6 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '他自己托人带话，说左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '你一刀砍在他左肩上，旧伤整个裂开了。他点了点头：“对，就打这里。我不是告诉过你了吗？”', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '他把左肩往后一撤，你砍空了。“告诉你在哪里，没说让你白砍。”' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: {
                text: '你扣住他的小指头往外一掰，刀掉进了水里。他弯腰去捡，嘴里还在说：“快了，再快一点，敌人就捡不起来了。”',
                applyAll: { cond: 'sundered', turns: 2 }
              },
              fail: { text: '你刚碰到他的手，他就把刀换了个握法，拿刀柄敲了一下你的手背，像先生敲学生。' }
            },
            {
              id: 'nine',
              name: '喊出那句话',
              desc: '他九岁那年喊过的那一句',
              success: {
                text: '“让他们站起来，带我们回家！”你喊了出来。贾希德的刀停在半空，他扭头去看北岸的三千老兵，像是有人在那边叫他。',
                applyAll: { cond: 'dazed', turns: 1 }
              },
              once: true
            }
          ],
          beats: [
            {
              when: 'foe 60%',
              text: [
                '贾希德往后退了一步，解开领口，把衣服扯到了腰上。肚子上那道口子敞着，两岸十万人都看得见，里面没有血。',
                '他把手伸进口子里，抠出一截发黄的断牙，扔在你脚边的水里。牙有你的手指头那么长。',
                { cls: 'reveal', text: '“佐迦的。”他朝两岸喊，“它吃我爷爷那天，也咬了我。我九岁就死了！你们跟了一百年的统帅，是个死人！”' },
                { if: 'flag.vets_know', text: '北岸炸开了锅。三千老兵没有出声，他们把刀收进鞘里，朝他立正。他跟他们是同一天死的。' },
                { if: '!flag.vets_know', text: '北岸炸开了锅。三千老兵你看我，我看你，有人低头摸了摸自己身上那道从来没有流过血的旧伤。' },
                '他把衣服系在腰上，又举起了刀。“硌了我一百多年，轻快多了。现在不用让着你了。”'
              ]
            },
            {
              when: 'foe 30%',
              text: [
                '他的右胳膊垂了下来，抬不起来了。他把刀换到左手，掂了掂，朝你招手。',
                { speaker: '贾希德', text: '这只手没教过你。你自己看着学。' }
              ]
            },
            {
              when: 'hero 20%',
              end: 'win',
              text: [
                '{?is.god:你脚下的沙子塌了一块，你坐进了水里|你膝盖一软，跪在了水里}。他的刀举了起来。',
                '圣羊从北岸游了过来，水淋淋地冲上沙洲，低头，一犄角顶在贾希德的后腰上。十万人看着统帅让一只羊顶趴下了。你撑着刀站起来，扑了过去。'
              ]
            }
          ],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
            ],
            text: [
              '你一刀捅穿了他的肚子。两岸十万人一起喊了一声，喊到一半停了。他没有倒。',
              { if: 'flag.jahid_stabbed', speaker: '贾希德', text: '这次拧了。比上次好。' },
              { if: '!flag.jahid_stabbed', speaker: '贾希德', text: '这一刀不错。没有白教。' },
              '他往后退了一步，让刀从身上滑出来，把刀柄递还到你手里，又站直了。'
            ],
            goto: 'f_d_02'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag f_lost'
            ],
            text: [
              '你趴在水里，刀不知道掉到了哪里，嘴里全是沙子。你等着最后那一刀。',
              '那一刀没有来。贾希德在你旁边蹲了下来，替你把脸从水里托起来，好让你喘得上气。',
              { speaker: '贾希德', text: '不急。喘匀了再起来。我等你。' },
              '两岸十万人看着他等。他把你的刀捞起来，放在你手边，自己又站直了。'
            ],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '一脚把大印踢进河里',
        effects: [
          'world host +1',
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: [
          '大印在水面上弹了两下，沉了。南岸先叫起好来，叫得比北岸还响。',
          '一百年里有四个王国为这块东西打过仗。北岸有个书记官当场坐在了地上。',
          { speaker: '贾希德', text: '好。我也嫌它沉。' },
          '他解下斗篷，叠好，放在一块干石头上。同伴们退到北岸水边，沙洲上只剩你们两个。'
        ],
        combat: {
          title: '两岸看着',
          intro: ['贾希德活动了一下手腕。他看起来比刚才轻松。', { speaker: '贾希德', text: '没有印了。今天谁站着，就听谁的。' }],
          enemies: [{ id: 's1551_jahid_duel', hpMult: 0.6 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '他自己托人带话，说左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '你一刀砍在他左肩上，旧伤整个裂开了。他点了点头：“对，就打这里。我不是告诉过你了吗？”', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '他把左肩往后一撤，你砍空了。“告诉你在哪里，没说让你白砍。”' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: {
                text: '你扣住他的小指头往外一掰，刀掉进了水里。他弯腰去捡，嘴里还在说：“快了，再快一点，敌人就捡不起来了。”',
                applyAll: { cond: 'sundered', turns: 2 }
              },
              fail: { text: '你刚碰到他的手，他就把刀换了个握法，拿刀柄敲了一下你的手背，像先生敲学生。' }
            },
            {
              id: 'nine',
              name: '喊出那句话',
              desc: '他九岁那年喊过的那一句',
              success: {
                text: '“让他们站起来，带我们回家！”你喊了出来。贾希德的刀停在半空，他扭头去看北岸的三千老兵，像是有人在那边叫他。',
                applyAll: { cond: 'dazed', turns: 1 }
              },
              once: true
            }
          ],
          beats: [
            {
              when: 'foe 60%',
              text: [
                '贾希德往后退了一步，解开领口，把衣服扯到了腰上。肚子上那道口子敞着，两岸十万人都看得见，里面没有血。',
                '他把手伸进口子里，抠出一截发黄的断牙，扔在你脚边的水里。牙有你的手指头那么长。',
                { cls: 'reveal', text: '“佐迦的。”他朝两岸喊，“它吃我爷爷那天，也咬了我。我九岁就死了！你们跟了一百年的统帅，是个死人！”' },
                { if: 'flag.vets_know', text: '北岸炸开了锅。三千老兵没有出声，他们把刀收进鞘里，朝他立正。他跟他们是同一天死的。' },
                { if: '!flag.vets_know', text: '北岸炸开了锅。三千老兵你看我，我看你，有人低头摸了摸自己身上那道从来没有流过血的旧伤。' },
                '他把衣服系在腰上，又举起了刀。“硌了我一百多年，轻快多了。现在不用让着你了。”'
              ]
            },
            {
              when: 'foe 30%',
              text: [
                '他的右胳膊垂了下来，抬不起来了。他把刀换到左手，掂了掂，朝你招手。',
                { speaker: '贾希德', text: '这只手没教过你。你自己看着学。' }
              ]
            },
            {
              when: 'hero 20%',
              end: 'win',
              text: [
                '{?is.god:你脚下的沙子塌了一块，你坐进了水里|你膝盖一软，跪在了水里}。他的刀举了起来。',
                '圣羊从北岸游了过来，水淋淋地冲上沙洲，低头，一犄角顶在贾希德的后腰上。十万人看着统帅让一只羊顶趴下了。你撑着刀站起来，扑了过去。'
              ]
            }
          ],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
            ],
            text: [
              '你一刀捅穿了他的肚子。两岸十万人一起喊了一声，喊到一半停了。他没有倒。',
              { if: 'flag.jahid_stabbed', speaker: '贾希德', text: '这次拧了。比上次好。' },
              { if: '!flag.jahid_stabbed', speaker: '贾希德', text: '这一刀不错。没有白教。' },
              '他往后退了一步，让刀从身上滑出来，把刀柄递还到你手里，又站直了。'
            ],
            goto: 'f_d_02'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag f_lost'
            ],
            text: [
              '你趴在水里，刀不知道掉到了哪里，嘴里全是沙子。你等着最后那一刀。',
              '那一刀没有来。贾希德在你旁边蹲了下来，替你把脸从水里托起来，好让你喘得上气。',
              { speaker: '贾希德', text: '不急。喘匀了再起来。我等你。' },
              '两岸十万人看着他等。他把你的刀捞起来，放在你手边，自己又站直了。'
            ],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '问他：塞利姆那双份的钱，寄到谁手里了？',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: [
          '贾希德的手停在刀柄上。塞利姆死后，他每年都往外寄双份抚恤，一年都没有断过。',
          { speaker: '贾希德', text: '{?origin == \'clerk\':头八年寄给他娘，全退了回来。后来改寄给你姐姐苏尼塔，她收了，一个铜板都没有动|寄给他娘，年年退回来}。' },
          { speaker: '你', text: '几年了？' },
          { speaker: '贾希德', text: '十一年。没有一个人肯花。' },
          { speaker: '你', text: '你就没想过，他们要的是你说一句话？' },
          '他没有答上来。他拔刀，比平常慢了半拍。同伴们退到北岸水边，沙洲上只剩你们两个。'
        ],
        combat: {
          title: '两岸看着',
          intro: ['贾希德举着刀，眼睛却看着你手里那张纸。'],
          enemies: [{ id: 's1551_jahid_duel', hpMult: 0.6 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '他自己托人带话，说左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '你一刀砍在他左肩上，旧伤整个裂开了。他点了点头：“对，就打这里。我不是告诉过你了吗？”', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '他把左肩往后一撤，你砍空了。“告诉你在哪里，没说让你白砍。”' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: {
                text: '你扣住他的小指头往外一掰，刀掉进了水里。他弯腰去捡，嘴里还在说：“快了，再快一点，敌人就捡不起来了。”',
                applyAll: { cond: 'sundered', turns: 2 }
              },
              fail: { text: '你刚碰到他的手，他就把刀换了个握法，拿刀柄敲了一下你的手背，像先生敲学生。' }
            },
            {
              id: 'nine',
              name: '喊出那句话',
              desc: '他九岁那年喊过的那一句',
              success: {
                text: '“让他们站起来，带我们回家！”你喊了出来。贾希德的刀停在半空，他扭头去看北岸的三千老兵，像是有人在那边叫他。',
                applyAll: { cond: 'dazed', turns: 1 }
              },
              once: true
            }
          ],
          beats: [
            {
              when: 'round 1',
              applyFoes: { cond: 'dazed', turns: 1 },
              text: ['他还在想你刚才那句话。你认识他十年，第一次看见他的刀尖对错了地方。']
            },
            {
              when: 'foe 60%',
              text: [
                '贾希德往后退了一步，解开领口，把衣服扯到了腰上。肚子上那道口子敞着，两岸十万人都看得见，里面没有血。',
                '他把手伸进口子里，抠出一截发黄的断牙，扔在你脚边的水里。牙有你的手指头那么长。',
                { cls: 'reveal', text: '“佐迦的。”他朝两岸喊，“它吃我爷爷那天，也咬了我。我九岁就死了！你们跟了一百年的统帅，是个死人！”' },
                { if: 'flag.vets_know', text: '北岸炸开了锅。三千老兵没有出声，他们把刀收进鞘里，朝他立正。他跟他们是同一天死的。' },
                { if: '!flag.vets_know', text: '北岸炸开了锅。三千老兵你看我，我看你，有人低头摸了摸自己身上那道从来没有流过血的旧伤。' },
                '他把衣服系在腰上，又举起了刀。“硌了我一百多年，轻快多了。现在不用让着你了。”'
              ]
            },
            {
              when: 'foe 30%',
              text: [
                '他的右胳膊垂了下来，抬不起来了。他把刀换到左手，掂了掂，朝你招手。',
                { speaker: '贾希德', text: '这只手没教过你。你自己看着学。' }
              ]
            },
            {
              when: 'hero 20%',
              end: 'win',
              text: [
                '{?is.god:你脚下的沙子塌了一块，你坐进了水里|你膝盖一软，跪在了水里}。他的刀举了起来。',
                '圣羊从北岸游了过来，水淋淋地冲上沙洲，低头，一犄角顶在贾希德的后腰上。十万人看着统帅让一只羊顶趴下了。你撑着刀站起来，扑了过去。'
              ]
            }
          ],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
            ],
            text: [
              '你一刀捅穿了他的肚子。两岸十万人一起喊了一声，喊到一半停了。他没有倒。',
              { if: 'flag.jahid_stabbed', speaker: '贾希德', text: '这次拧了。比上次好。' },
              { if: '!flag.jahid_stabbed', speaker: '贾希德', text: '这一刀不错。没有白教。' },
              '他往后退了一步，让刀从身上滑出来，把刀柄递还到你手里，又站直了。'
            ],
            goto: 'f_d_02'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag f_lost'
            ],
            text: [
              '你趴在水里，刀不知道掉到了哪里，嘴里全是沙子。你等着最后那一刀。',
              '那一刀没有来。贾希德在你旁边蹲了下来，替你把脸从水里托起来，好让你喘得上气。',
              { speaker: '贾希德', text: '不急。喘匀了再起来。我等你。' },
              '两岸十万人看着他等。他把你的刀捞起来，放在你手边，自己又站直了。'
            ],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '站着不动，让他先砍',
        tag: '神',
        if: 'is.god',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: [
          '你把两只手背到身后，抬了抬下巴。',
          '贾希德一刀砍在你肩膀上。刀断了。亲兵从岸上扔给他一把，他又砍，又断了。',
          '一把接一把往沙洲上扔。南岸有人开始数数，数到第五把，两岸十万人一起数。',
          { speaker: '贾希德', text: '再来。' },
          '他扔掉刀把，抡起了拳头。同伴们早就退到了水边，迦摩罗捂着眼睛，从指缝里看。'
        ],
        combat: {
          title: '两岸看着',
          intro: [
            '贾希德的指关节砸在你胸口上，裂开了，没有血。他甩甩手，又来了一拳。',
            { speaker: '贾希德', text: '你倒是还手！看不起我？' }
          ],
          enemies: [{ id: 's1551_jahid_duel', hpMult: 0.3 }],
          noAwe: true,
          specials: [
            {
              id: 'shoulder',
              name: '打左肩',
              desc: '他自己托人带话，说左肩是旧伤',
              check: { skill: 'athletics', dc: 16 },
              success: { text: '你一刀砍在他左肩上，旧伤整个裂开了。他点了点头：“对，就打这里。我不是告诉过你了吗？”', dmgAll: '4d6', type: 'slashing' },
              fail: { text: '他把左肩往后一撤，你砍空了。“告诉你在哪里，没说让你白砍。”' }
            },
            {
              id: 'finger',
              name: '掰他的小指头',
              desc: '夺下他手里的刀，这一招是他教你的',
              check: { skill: 'sleight', dc: 16 },
              success: {
                text: '你扣住他的小指头往外一掰，刀掉进了水里。他弯腰去捡，嘴里还在说：“快了，再快一点，敌人就捡不起来了。”',
                applyAll: { cond: 'sundered', turns: 2 }
              },
              fail: { text: '你刚碰到他的手，他就把刀换了个握法，拿刀柄敲了一下你的手背，像先生敲学生。' }
            },
            {
              id: 'nine',
              name: '喊出那句话',
              desc: '他九岁那年喊过的那一句',
              success: {
                text: '“让他们站起来，带我们回家！”你喊了出来。贾希德的刀停在半空，他扭头去看北岸的三千老兵，像是有人在那边叫他。',
                applyAll: { cond: 'dazed', turns: 1 }
              },
              once: true
            }
          ],
          beats: [
            {
              when: 'foe 60%',
              text: [
                '贾希德往后退了一步，解开领口，把衣服扯到了腰上。肚子上那道口子敞着，两岸十万人都看得见，里面没有血。',
                '他把手伸进口子里，抠出一截发黄的断牙，扔在你脚边的水里。牙有你的手指头那么长。',
                { cls: 'reveal', text: '“佐迦的。”他朝两岸喊，“它吃我爷爷那天，也咬了我。我九岁就死了！你们跟了一百年的统帅，是个死人！”' },
                { if: 'flag.vets_know', text: '北岸炸开了锅。三千老兵没有出声，他们把刀收进鞘里，朝他立正。他跟他们是同一天死的。' },
                { if: '!flag.vets_know', text: '北岸炸开了锅。三千老兵你看我，我看你，有人低头摸了摸自己身上那道从来没有流过血的旧伤。' },
                '他把衣服系在腰上，又举起了刀。“硌了我一百多年，轻快多了。现在不用让着你了。”'
              ]
            },
            {
              when: 'foe 30%',
              text: [
                '他的右胳膊垂了下来，抬不起来了。他把刀换到左手，掂了掂，朝你招手。',
                { speaker: '贾希德', text: '这只手没教过你。你自己看着学。' }
              ]
            },
            {
              when: 'hero 20%',
              end: 'win',
              text: [
                '{?is.god:你脚下的沙子塌了一块，你坐进了水里|你膝盖一软，跪在了水里}。他的刀举了起来。',
                '圣羊从北岸游了过来，水淋淋地冲上沙洲，低头，一犄角顶在贾希德的后腰上。十万人看着统帅让一只羊顶趴下了。你撑着刀站起来，扑了过去。'
              ]
            }
          ],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] }
            ],
            text: [
              '你一刀捅穿了他的肚子。两岸十万人一起喊了一声，喊到一半停了。他没有倒。',
              { if: 'flag.jahid_stabbed', speaker: '贾希德', text: '这次拧了。比上次好。' },
              { if: '!flag.jahid_stabbed', speaker: '贾希德', text: '这一刀不错。没有白教。' },
              '他往后退了一步，让刀从身上滑出来，把刀柄递还到你手里，又站直了。'
            ],
            goto: 'f_d_02'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag f_lost'
            ],
            text: [
              '你趴在水里，刀不知道掉到了哪里，嘴里全是沙子。你等着最后那一刀。',
              '那一刀没有来。贾希德在你旁边蹲了下来，替你把脸从水里托起来，好让你喘得上气。',
              { speaker: '贾希德', text: '不急。喘匀了再起来。我等你。' },
              '两岸十万人看着他等。他把你的刀捞起来，放在你手边，自己又站直了。'
            ],
            goto: 'f_d_02'
          }
        }
      },
      {
        text: '不打了，往他的大营走',
        tag: '神',
        if: 'is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_f'],
        result: [
          '你从他身边走了过去。他的刀砍在你背上，你听见刀断的声音，没有回头。',
          { speaker: '贾希德', text: '回来！还没有打！' },
          { speaker: '你', text: '跟你打没有用。得换个法子。' },
          '你踩着水面上了北岸，五万人哗地让开一条路，一直让到他的大营门口。守门的亲兵看看你，看看自己的枪，把枪靠在了墙上。'
        ],
        goto: 'gd_d_01'
      }
    ]
  },

  f_d_02: {
    id: 'f_d_02',
    title: '小指头',
    art: 'ev_looming_death',
    loc: '河心沙洲',
    date: '1562年3月，正午刚过',
    text: [
      { if: '!flag.f_d_02_kneel && !flag.f_lost', text: '他挨了你三刀，站在齐腰的水里，问你：“还有吗？”' },
      { if: '!flag.f_d_02_kneel && flag.f_lost', text: '你趴在水里喘气。贾希德蹲在旁边，等着你。“起来，”他说，“还没有完。”' },
      { if: '!flag.f_d_02_kneel && !flag.f_lost && !is.god', text: '你的胳膊抬不起来了，他说话的气都没有乱。' },
      { if: '!flag.f_d_02_kneel && !flag.f_lost && is.god', text: '你能再砍他一万刀，他也能再站起来一万次。' },
      { if: '!flag.f_d_02_kneel && flag.f_lost', text: '你爬起来，又砍了他两刀，他站着没有躲。你的胳膊抬不起来了，他说话的气都没有乱。' },
      { if: '!flag.f_d_02_kneel', text: '南岸有人开始往后退，喊他是鬼。北岸也静了。十万人都看明白了，这个人是打不死的。' },
      { if: '!flag.f_d_02_kneel && !is.god', speaker: '贾希德', text: '天黑以前我还站着，两边就得接着打。你会累，我不会。' },
      { if: '!flag.f_d_02_kneel && is.god', speaker: '贾希德', text: '天黑以前我还站着，两边就得接着打。你不会累，我也不会。他们会。' },
      { if: '!flag.f_d_02_kneel', speaker: '你', text: '你托人告诉我左肩有伤。你自己就想输。' },
      { if: '!flag.f_d_02_kneel', speaker: '贾希德', text: '想。可我一倒，仗就打完了，埃兰多他们三千人跟着就没了。我不敢倒。' },
      { if: '!flag.f_d_02_kneel && flag.a2d_10b_asked', speaker: '贾希德', text: '你说过你会想。三千人不用死的办法，想出来了吗？' },
      { if: '!flag.f_d_02_kneel && flag.a2d_10b_asked', speaker: '你', text: '没有。' },
      { if: '!flag.f_d_02_kneel && flag.a2d_10b_asked', speaker: '贾希德', text: '我也没有。我想了一百年。' },
      { if: '!flag.f_d_02_kneel && party.kamala', text: '迦摩罗在北岸喊了起来：“他肚子上那个口子在往外流东西！不是血！是水！”' },
      { if: '!flag.f_d_02_kneel', text: '你看了一眼。他脸上是干的，那道口子周围湿了一大片，正一滴一滴地往河里掉。死人流不出眼泪，一百年的眼泪全从那里出来了，他自己没有发现。' },
      { if: '!flag.f_d_02_kneel', text: '先知早就说过，刀没有用，得他自己愿意倒下。你看着手里的刀。使刀摔跤全是他教你的，他当然不怕。' },
      { if: '!flag.f_d_02_kneel', text: '你得拿别的东西来打他。', cls: 'blow' },
      { if: 'flag.f_d_02_kneel', text: '亲兵队长蹚着水冲上沙洲，刀尖顶住了你的胸口。他背后，贾希德剩下的两千亲兵全下了水。' },
      { if: 'flag.f_d_02_kneel', speaker: '亲兵队长', text: '统帅，您起来！这张纸不许念！' },
      { if: 'flag.f_d_02_kneel', text: '上个月在浮桥上，贾希德差点把这些人全卖给对岸。六千个弟兄走了，这两千个没有走。' },
      { if: 'flag.f_d_02_kneel', speaker: '亲兵队长', text: '他卖过我们，我认了。可我护了他十五年。谁也别想叫他跪在水里，当着敌人的面丢这个人！' },
      { if: 'flag.f_d_02_kneel', text: '南岸右翼的鼓也响了。买贾希德军情的阇耶僧，那只胖老虎，看见沙洲上乱了，叫前排端着枪下了水。再拖一会儿，十万人就要杀在一起。' },
      { if: 'flag.f_d_02_kneel', text: '贾希德的手还朝你伸着。你手里只有一张纸，中间隔着队长的刀。' }
    ],
    choices: [
      {
        text: '扔了刀，从背后捂住他的嘴',
        if: '!flag.f_d_02_kneel',
        effects: ['flag f_d_02_kneel'],
        result: [
          '你扔了刀，绕到他背后，一只手捂了上去，死死压住。你下巴上那四道旧疤，正贴着他的后脑勺。',
          { speaker: '你', text: '塞利姆就是这么死的。你叫人捂的。他在我旁边蹬床板，蹬得整个帐篷都响，后来就不响了。' },
          '贾希德没有挣。',
          { speaker: '你', text: '你教过我怎么脱身。掰小指头。你掰啊。' },
          '他的手抬起来，握住了你的小指头。两岸十万人，连一声咳嗽都没有。你等着骨头响的那一声。',
          '他握着你的小指头，一直没有往外掰。后来他松开了。他在你掌心里说了一句话，闷闷的，只有你听得见。',
          { speaker: '贾希德', text: '我教了你。没有教他。' },
          { text: '他的膝盖弯了下去，跪进了水里。', cls: 'blow' },
          '水淹到他的胸口。他抬起头，朝你伸出一只手。',
          { speaker: '贾希德', text: '拿来吧。我念。' }
        ],
        goto: 'f_d_02'
      },
      {
        text: '对着北岸说出那句话：让他们站起来，带我们回家',
        if: '!flag.f_d_02_kneel',
        effects: ['flag f_d_02_kneel'],
        result: [
          '你没有看他，转过身，对着北岸说：“让他们站起来，带我们回家。”',
          { text: '北岸三千个老兵一起答：“在。”', cls: 'blow' },
          '贾希德的后背抖了一下。他慢慢回过头去看他们。三千张脸，一百年没有老过一岁，有的缺眉毛，有的缺牙，全等着他下令。',
          { speaker: '贾希德', text: '营长。那天我说家在哪里来着？' },
          { speaker: '埃兰多', text: '你说，旗插过的地方都是家。孩子，那是你爷爷喝多了说的。' },
          '贾希德从第一排看到最后一排，一张脸都没有漏。',
          { speaker: '贾希德', text: '我带你们走反了。' },
          { text: '他的膝盖弯了下去，跪进了水里。', cls: 'blow' },
          '水淹到他的胸口。他抬起头，朝你伸出一只手。',
          { speaker: '贾希德', text: '拿来吧。我念。' }
        ],
        goto: 'f_d_02'
      },
      {
        text: '把刀扔进河里，转身往回走',
        if: '!flag.f_d_02_kneel',
        effects: ['flag f_d_02_kneel'],
        result: [
          '刀打着转沉了下去。你转过身，把后背露给他，朝北岸走。',
          { speaker: '贾希德', text: '回来！还没有打完！' },
          '你没有停。毗罗阇在南岸看了一会儿，把弩也放下了。前排的虎人兵坐了下来，揉脚脖子。北岸有人掏出了饼。',
          { speaker: '贾希德', text: '你们坐下干什么？站起来！两边都站起来！' },
          '没有人理他。十万人看着他一个人举着刀，站在水里，转过来，转过去，不知道该砍谁。',
          { speaker: '贾希德', text: '……塞利姆那天晚上，也喊人了吗？' },
          { speaker: '你', text: '喊不出来。你叫人捂着他的嘴呢。' },
          { text: '他的膝盖弯了下去，跪进了水里。', cls: 'blow' },
          '水淹到他的胸口。他抬起头，朝你伸出一只手。',
          { speaker: '贾希德', text: '拿来吧。我念。' }
        ],
        goto: 'f_d_02'
      },
      {
        text: '叫埃兰多来，把他手里的刀拿走',
        if: '!flag.f_d_02_kneel && flag.vets_know',
        effects: ['flag f_d_02_kneel'],
        result: [
          '老营长蹚着水走过来，靴子里灌得咕叽咕叽响。他没有拔刀，走到贾希德跟前，伸出手，把刀从他手里拿了过去，像拿走小孩手里的石头。',
          { speaker: '埃兰多', text: '孩子，够了。' },
          { speaker: '贾希德', text: '营长，再打下去你们就能……' },
          { speaker: '埃兰多', text: '我知道。弟兄们都知道了。这一百多年，算你给的，我们领情。' },
          '他把刀夹在胳膊下面，拿袖子替贾希德擦了擦脸。脸上什么都没有，他还是擦了。',
          { speaker: '埃兰多', text: '我答应过你爷爷，把你带大。你都一百二十五了。我今天算办完了。' },
          { text: '他的膝盖弯了下去，跪进了水里。', cls: 'blow' },
          '水淹到他的胸口。他抬起头，朝你伸出一只手。',
          { speaker: '贾希德', text: '拿来吧。我念。' }
        ],
        goto: 'f_d_02'
      },
      {
        text: '顶着队长的刀，一步一步走到贾希德跟前',
        if: 'flag.f_d_02_kneel && !is.god',
        effects: ['hp -4'],
        result: [
          '你往前走了一步，刀尖扎破了衣服。队长往后退了一步。你又走一步，他又退一步。',
          { speaker: '亲兵队长', text: '你别过来！我真捅了！' },
          { if: 'flag.jahid_stabbed', speaker: '你', text: '捅吧。他教过我，捅进去要拧一下。他肯定也教过你。' },
          { if: '!flag.jahid_stabbed', speaker: '你', text: '捅吧。我手里没有刀，就这一张纸。捅完了，你替我递给他。' },
          '队长退到第五步，后背碰着了贾希德。刀尖上沾着你的血，他的手抖得比你厉害。贾希德从后面伸过手来，两根手指按下了他的刀。',
          { speaker: '贾希德', text: '让开。' },
          { speaker: '亲兵队长', text: '统帅……' },
          { speaker: '贾希德', text: '这是我下的最后一道军令。站好，听着。' },
          '你把那张纸放进了他伸着的手里。',
          '队长的眼泪掉了下来。他收起刀，转过身，冲着两千人喊了一声立正。他们在水里站成一堵墙，正好挡在沙洲和南岸的枪尖中间。右翼的鼓又敲了几下，没有人敢再往前走。'
        ],
        goto: 'f_d_03'
      },
      {
        text: '让队长捅，捅到他自己肯停手',
        tag: '神',
        if: 'flag.f_d_02_kneel && is.god',
        result: [
          '队长真的捅了。刀尖卷了，他换了一把，又卷了。你站着没有动，手里那张纸连个角都没有湿。',
          { speaker: '你', text: '我抬抬手，你们两千人就都睡着了。我不抬。我要你们醒着，听他念完。' },
          '队长举着第三把刀，捅不下去了。贾希德从后面伸过手来，两根手指按下了他的刀。',
          { speaker: '贾希德', text: '让开。' },
          { speaker: '亲兵队长', text: '统帅……' },
          { speaker: '贾希德', text: '这是我下的最后一道军令。站好，听着。' },
          '你把那张纸放进了他伸着的手里。',
          '队长的眼泪掉了下来。他收起刀，转过身，冲着两千人喊了一声立正。他们在水里站成一堵墙，正好挡在沙洲和南岸的枪尖中间。右翼的鼓又敲了几下，没有人敢再往前走。'
        ],
        goto: 'f_d_03'
      },
      {
        text: '问队长：浮桥上你问他“那我们呢”，他答了吗？',
        if: 'flag.f_d_02_kneel',
        result: [
          '队长的刀停住了。火船冲过来那天夜里，他问过这一句，问完就把头盔扔进了河里。到今天也没有人答他。',
          { speaker: '你', text: '塞利姆也问过他一句，他叫人把塞利姆的嘴捂上了。今天他肯开口了，你又要来捂他的嘴？' },
          '队长低下头，看见自己的左手正伸向贾希德，真的是要去捂他的嘴。他像让火烫着一样，把手缩了回来。',
          { speaker: '贾希德', text: '让开。' },
          { speaker: '亲兵队长', text: '统帅……' },
          { speaker: '贾希德', text: '这是我下的最后一道军令。站好，听着。' },
          '你把那张纸放进了他伸着的手里。',
          '队长的眼泪掉了下来。他收起刀，转过身，冲着两千人喊了一声立正。他们在水里站成一堵墙，正好挡在沙洲和南岸的枪尖中间。右翼的鼓又敲了几下，没有人敢再往前走。'
        ],
        goto: 'f_d_03'
      },
      {
        text: '冲北岸喊：浮桥上活着回来的，都过来！',
        if: 'flag.f_d_02_kneel',
        result: [
          '北岸站起来六千个人。他们从前也是亲兵，铺盖搬进死人营才一个月。六千人蹚进水里，谁都没有拔刀，一直走到那两千人跟前，找到自己从前的同铺，一人扯住一个。',
          { speaker: '搬走的亲兵', text: '老哥，让他念。我跟了他十五年，就想听他当着大家认一回错。' },
          '两千把刀一把一把垂进了水里。队长还举着刀，回头一看，只剩他一个人了。',
          { speaker: '贾希德', text: '让开。' },
          { speaker: '亲兵队长', text: '统帅……' },
          { speaker: '贾希德', text: '这是我下的最后一道军令。站好，听着。' },
          '你把那张纸放进了他伸着的手里。',
          '队长的眼泪掉了下来。他收起刀，转过身，冲着两千人喊了一声立正。他们在水里站成一堵墙，正好挡在沙洲和南岸的枪尖中间。右翼的鼓又敲了几下，没有人敢再往前走。'
        ],
        goto: 'f_d_03'
      }
    ]
  },

  f_d_03: {
    id: 'f_d_03',
    title: '念',
    art: 'ev_ravelian_war',
    loc: '河心沙洲',
    date: '1562年3月，午后',
    text: [
      { if: '!flag.f_d_03_read', text: '贾希德把军令举到眼前，第一个字念得太轻。' },
      { if: '!flag.f_d_03_read', speaker: '北岸有人喊', text: '听不见！' },
      { if: '!flag.f_d_03_read', text: '他清了清嗓子，从头再念。' },
      { if: '!flag.f_d_03_read', speaker: '贾希德', text: '一五五一年三月。圣骨车两名车夫，塞利姆……' },
      { if: '!flag.f_d_03_read', text: '他停住了。他一个人在沙洲上练了好几夜，每次都停在这里。{?flag.a1_01_salute:下葬那天，你要他给塞利姆敬礼，他也是这样，手举起来就放不下去。|}' },
      { if: '!flag.f_d_03_read', speaker: '贾希德', text: '塞利姆。渎神。即刻处死。' },
      { if: '!flag.f_d_03_read', text: '北岸一片一片地摘下了头盔。塞利姆是你的搭档，跟你赶过同一辆车，睡过同一张铺，死了十一年。这是第一次有人当着大家的面说，他是被下令杀死的。' },
      { if: '!flag.f_d_03_read && !flag.sahrek_dead', text: '沙雷克在岸上跪了下来，把两只爪子按进泥里。那天夜里动手捂的人是他。{?flag.a1_10_knife:你拿刀逼问过贾希德，他只肯告诉你，那个人回来哭到了天亮。|}' },
      { if: '!flag.f_d_03_read && flag.light_on_jahid', text: '太阳从云缝里照下来，正落在贾希德脸上，跟当年在渡船上，你把指骨塞进他鞍袋的那天一模一样。那天他在两百个人面前跪了下去，拿自己的规矩没有办法。今天他又跪着，当着十万人。' },
      { if: '!flag.f_d_03_read', text: '军令上还有第二个名字。' },
      { if: '!flag.f_d_03_read', speaker: '贾希德', text: '{pc}。' },
      { if: '!flag.f_d_03_read', text: '他抬起头，看着你，等着。' },
      { if: 'flag.f_d_03_read', speaker: '贾希德', text: '下令的人，贾希德。' },
      { if: 'flag.f_d_03_read', text: '念完了。他把那张纸叠好，又打开，好像怕还漏了一行。' },
      { if: 'flag.f_d_03_read', speaker: '贾希德', text: '我那时候只是想回家。' },
      { if: 'flag.f_d_03_read', text: '你替他想过一百种理由。为了保密，为了军心，为了骗住对岸。十一年里，你一次都没有想到过这一种。' },
      { if: 'flag.f_d_03_read && flag.names_recited', text: '他没有停，接着往下背，背的是他卖掉的那五千个人。背锅的厨子巴卢，三个女儿，最小的刚会走路。他背了快一个时辰，你叫他停，他才停。' },
      { if: 'flag.f_d_03_read && origin == \'book\'', text: '{?flag.kill_order:行刑官抱着他的公文匣蹚了过来，里面|匣子里}还有一张，更旧，杀的是抄经人达里安。那是你爹。贾希德也念了。' },
      { if: 'flag.f_d_03_read && origin == \'book\'', speaker: '你', text: '我爹临死前，说了什么？' },
      { if: 'flag.f_d_03_read && origin == \'book\'', text: '他想都没有想，他一个字都没有忘过。' },
      { if: 'flag.f_d_03_read && origin == \'book\'', speaker: '贾希德', text: '他问，我{m:儿子|f:女儿}吃饭了没有。' },
      { if: 'flag.f_d_03_read && origin == \'book\'', text: '你张着嘴，发不出声音。三十一年了，你一直以为他最后说的会是经书。' },
      { if: 'flag.f_d_03_read && origin == \'book\'', speaker: '贾希德', text: '还有。他没有抄错。先知是没有从肚子里出来。我杀他，是因为他抄对了。' },
      { if: 'flag.f_d_03_read && origin == \'book\' && flag.bully_paid', text: '北岸有人扯着嗓子跟着喊：“达里安没有抄错！”是泽隆达尔，这次没有人逼他。' },
      { if: 'flag.f_d_03_read && origin == \'clerk\'', text: '{?flag.kill_order:行刑官抱着他的公文匣蹚了过来，里面|匣子里}还有一张，砸手的令。砸的是书记官苏尼塔的右手，那是你姐姐。贾希德也念了。' },
      { if: 'flag.f_d_03_read && origin == \'clerk\'', text: '苏尼塔从人群里走出来，蹚着水，走到他面前。她伸出左手，接过那张军令，又从你的耳朵后面拿走了笔。' },
      { if: 'flag.f_d_03_read && origin == \'clerk\'', text: '她拿左手在下面批了两个字：已阅。' },
      { if: 'flag.f_d_03_read && origin == \'clerk\'', speaker: '苏尼塔', text: '字比右手写的还好看些。请您过目。' },
      { if: 'flag.f_d_03_read && origin == \'clerk\'', text: '她又解下一只布袋，放在他跟前。头八年塞利姆的双份抚恤寄给他娘，老太太不肯要，全退了。后三年改寄给苏尼塔，她一个铜板都没有动，连扎口的绳子都没有解。' },
      { if: 'flag.f_d_03_read && origin == \'clerk\'', speaker: '你', text: '数目不会错。我替她核过。' },
      { if: 'flag.f_d_03_read && origin == \'convert\'', text: '{?flag.kill_order:行刑官抱着他的公文匣蹚了过来，里面|匣子里}还有一张，关押令，关的是你祖母黛瓦，罪名是唱歌。贾希德也念了。' },
      { if: 'flag.f_d_03_read && origin == \'convert\'', text: '黛瓦{?flag.granny_home:从南岸|}蹚着水过来，一把拽住他的袖子，把他拉得坐了下去。' },
      { if: 'flag.f_d_03_read && origin == \'convert\'', speaker: '黛瓦', text: '坐好。跟着我唱。唱错一个字，从头再来。' },
      { if: 'flag.f_d_03_read && origin == \'convert\'', text: '她唱一句，他跟一句。他咽下太阳，太阳在肚子里喊疼。佐迦是黛瓦家的祖宗，他吞下去的太阳，是贾希德的爷爷。' },
      { if: 'flag.f_d_03_read && origin == \'convert\'', text: '他一个字都没有唱错。那天他就在旁边。' },
      { if: 'flag.f_d_03_read && origin == \'convert\'', speaker: '黛瓦', text: '嗓子不行。词倒是对的。' },
      { if: 'flag.f_d_03_read', text: '贾希德跪在水里，把两只手放在膝盖上。十万人都在看着你。' },
      { if: 'flag.f_d_03_read', speaker: '贾希德', text: '军团是你的了。我怎么办，你说。' }
    ],
    choices: [
      {
        text: '答：到',
        if: '!flag.f_d_03_read',
        effects: [
          'flag f_d_03_read',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: [
          { speaker: '你', text: '到。' },
          '你的嗓子是哑的，可是两岸都听见了。十一年前点名，你也是这样答的。那天三万人回过头来看你，没有一个人跟着喊。',
          '北岸有人跟着喊了一声到。然后是死人营五百人，然后是五万人，一片一片地滚过来。',
          '南岸有个虎人小兵也喊了一声，喊完才想起自己是哪边的，赶紧捂住了嘴。'
        ],
        goto: 'f_d_03'
      },
      {
        text: '不出声，看他怎么念下去',
        if: '!flag.f_d_03_read',
        effects: [
          'flag f_d_03_read',
          { if: 'origin == \'book\'', then: ['quest q_book done'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk done'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert done'] }
        ],
        result: [
          '你没有出声。你要看看，没有人替他接着，他一个人念不念得下去。',
          '太阳钻进云里，又钻了出来。他等不到你开口，把头低了下去。',
          { speaker: '贾希德', text: '{pc}。渎神。即刻处死。' },
          '他停了一下，自己又添了一句，军令上没有的。',
          { speaker: '贾希德', text: '这一个没有死。现在站在我面前。' }
        ],
        goto: 'f_d_03'
      },
      {
        text: '砍下去',
        if: 'flag.f_d_03_read',
        effects: ['flag jahid_struck'],
        result: [
          '他把头低了下去，还伸手把后领往下拉了拉，好让你看得清楚。',
          { speaker: '贾希德', text: '手别抖。一刀的事。' },
          '你的手没有抖。刀落下去，第一次有了血，很少，是黑的。他伸手摸了一下，看了看自己的手指头。',
          { speaker: '贾希德', text: '哦。还有。' },
          '说完他才倒下去。这次是他自己愿意的，他没有再站起来。埃兰多走过来，脱下斗篷，把他盖上，顺手把他的靴子摆正了。',
          '大印让水冲了过来，刚滚到你脚边，被圣羊一蹄子踩住了。',
          '有人蹚着水走上沙洲。是罗阇的国王赫曼特森。他在南岸的水里站了一下午，从第一个字听到最后一个字，背上插着四支箭，手里拖着一把双手剑。',
          { speaker: '赫曼特森', text: '念得好。这里还有一个人没有念。' }
        ],
        goto: 'f_d_04'
      },
      {
        text: '等三千人的事办完，你跟他们一起走',
        if: 'flag.f_d_03_read',
        effects: ['flag jahid_waits'],
        result: [
          { speaker: '你', text: '你叫起来的人，你自己送完。他们哪天走，你哪天走。' },
          '贾希德想了想，点了点头，像是接了一道很普通的军令。',
          { speaker: '贾希德', text: '那就是最后那面旗升上去的那天。' },
          '埃兰多往旁边挪了挪，给他让出站的地方。一百年里，他第一次站进了老兵的队里，站在最后一排。',
          '大印让水冲了过来，刚滚到你脚边，被圣羊一蹄子踩住了。',
          '有人蹚着水走上沙洲。是罗阇的国王赫曼特森。他在南岸的水里站了一下午，从第一个字听到最后一个字，背上插着四支箭，手里拖着一把双手剑。',
          { speaker: '赫曼特森', text: '念得好。这里还有一个人没有念。' }
        ],
        goto: 'f_d_04'
      },
      {
        text: '叫三千老兵来判',
        if: 'flag.f_d_03_read',
        effects: ['flag jahid_judged'],
        result: [
          '三千人在岸上凑成一堆，吵了小半个时辰，有人主张砍头，有人主张打二十棍，有人问能不能叫他把脚气也治好。',
          { speaker: '埃兰多', text: '判完了。判他当书记官。每天早上点三千个名字，一个都不许念错。念错一个，从头再来。' },
          { speaker: '贾希德', text: '点到什么时候？' },
          { speaker: '埃兰多', text: '点到没有人应。' },
          '贾希德张了张嘴，把头低了下去。这是他这辈子听过的最重的判词。',
          '大印让水冲了过来，刚滚到你脚边，被圣羊一蹄子踩住了。',
          '有人蹚着水走上沙洲。是罗阇的国王赫曼特森。他在南岸的水里站了一下午，从第一个字听到最后一个字，背上插着四支箭，手里拖着一把双手剑。',
          { speaker: '赫曼特森', text: '念得好。这里还有一个人没有念。' }
        ],
        goto: 'f_d_04'
      },
      {
        text: '把刀还给他：你回家吧，走反了就走回去',
        if: 'flag.f_d_03_read',
        effects: ['flag jahid_loosed'],
        result: [
          '你把他的刀从水里捞出来，递到他手上。',
          { speaker: '你', text: '走反了，就走回去。明见山在西边。' },
          '他站了起来，看看刀，把刀插在沙洲上，没有拿。他蹚过水，一个人往西走，两岸没有人拦他，也没有人送他。',
          '走到老兵跟前，他停了一下。埃兰多把自己的水囊挂在了他脖子上。他不用喝水，他还是接了。',
          '大印让水冲了过来，刚滚到你脚边，被圣羊一蹄子踩住了。',
          '有人蹚着水走上沙洲。是罗阇的国王赫曼特森。他在南岸的水里站了一下午，从第一个字听到最后一个字，背上插着四支箭，手里拖着一把双手剑。',
          { speaker: '赫曼特森', text: '念得好。这里还有一个人没有念。' }
        ],
        goto: 'f_d_04'
      },
      {
        text: '把骨头卖给贾希德，拿钱回家（故事到此结束）',
        if: 'flag.f_d_03_read && flag.f_lost',
        effects: ['flag walked_away'],
        result: [
          '你把嘴里那根指骨吐出来，托在手心，伸到他面前。',
          { speaker: '你', text: '你怎么办我不管。我打也打输了，念也听完了。这个，你出多少？' },
          '跪在水里的人抬起头，看着那根骨头。骨头在他手里，先知就走不了，埃兰多他们就能活下去。他不用再念，也不用倒下了。',
          { speaker: '贾希德', text: '三车金子。还有塞利姆的尸骨，裹在草席里，我替你收了十一年。你都带走。' },
          '埃兰多在岸上喊你，喊了两声孩子。你把大印从羊蹄子下面抽出来，扔给了他。'
        ],
        goto: 'end_away'
      }
    ]
  },

  f_d_04: {
    id: 'f_d_04',
    title: '念你的',
    art: 'ev_elephant_king',
    loc: '河心沙洲',
    date: '1562年3月，黄昏',
    text: [
      '国王拿剑尖把水里那张军令挑起来，递回到你面前：“他念完了。轮到你了。”',
      '他是罗阇的国王赫曼特森。贾希德念军令的时候，他就站在南岸的水里听，听到一半，背上中了四支箭。箭是他自己的右翼放的。阇耶僧听出来往后没有人卖军情给他了，带着八千人撤走，走以前叫人朝国王背后放了箭。',
      { speaker: '赫曼特森', text: '谁下的令，谁自己念。刚才你就是这么逼他的。' },
      { speaker: '赫曼特森', text: '七年前，我太太吉拉喝的那杯毒酒，是谁端给她的？' },
      '是你端的。毒是阇耶僧下的，你当时不知道。王后就倒在你怀里。',
      { if: '!flag.crossed', speaker: '赫曼特森', text: '三年前，山剌的关门是谁从背后打开的？关里三千具尸首，我的人抬了三天。' },
      { if: '!flag.crossed', text: '也是你。你带着五百个填沟的，从厨房的泔水洞里爬了进去。' },
      { if: 'flag.crossed && flag.rt_h', speaker: '赫曼特森', text: '去年秋天，谁从我这一边跳过去，投了军团？那天夜里我城头上死的人，谁替他们念？' },
      { if: 'flag.crossed && flag.rt_h', text: '也是你。你换了边，城头上死的那些人，前一天还跟你说过话。' },
      { if: 'flag.crossed && flag.rt_l', speaker: '赫曼特森', text: '去年秋天，罗耶瓦沙帕尔的城门，是谁一句话叫开的？那一夜死的四千人，谁替他们念？' },
      { if: 'flag.crossed && flag.rt_l', text: '也是你。你站在城门口起了誓，他们信了你，开了门。' },
      '他脖子上挂着一把大钥匙，雄流城的。钥匙不到，城里一万守军就得守到死。',
      { speaker: '北岸的军官', text: '他就一个人！放箭！' },
      { speaker: '你', text: '谁敢放！' },
      { if: 'flag.jahid_judged || flag.jahid_waits', text: '贾希德站在你背后的水里，看着你手里那张纸。“跟我刚才一样，”他说，“手在抖。”' },
      { if: 'flag.prince_saved', text: '北岸有人推开人群往前跑。是王子提婆佉伽，你在峡谷里从埋伏中救出来的那一个。“父王！”他喊，“{ta}救过我的命！”' },
      '血顺着国王的腿往下流，把水染红了一片。他撑不了多久，他自己也知道。',
      { text: '十万人看着你，等你开口。', cls: 'blow' }
    ],
    first: ['rest short'],
    choices: [
      {
        text: '念自己的：酒是我端的，那些人是我害死的',
        effects: ['flag prince_alive', 'flag f_d_04_tenbreaths', 'world host +1', 'rep raj +1'],
        result: [
          { speaker: '你', text: '端酒的人，{pc}。' },
          { if: '!flag.crossed', speaker: '你', text: '山剌，从背后开门的人，{pc}。三千个。' },
          { if: 'flag.crossed && flag.rt_h', speaker: '你', text: '吃着你的粮，夜里投了军团的人，{pc}。城头上那些人，是我害死的。' },
          { if: 'flag.crossed && flag.rt_l', speaker: '你', text: '罗耶瓦沙帕尔，起誓叫开城门的人，{pc}。四千个。' },
          '你念得不响，两岸都听见了。没有人教过你这句话后面该说什么，你就站在那里等着，等他的剑下来。',
          '剑没有下来。国王点点头，把那张纸从你手里抽了过去。',
          { speaker: '赫曼特森', text: '还有一张，该我念。王后是阇耶僧毒死的。我当天夜里就知道了，他手里有八千兵，我没敢说。{?flag.a1_17_king:你抄给我的验尸稿，我连信封都没敢拆。|}{?visited.a2h_10:去年在河埠头，大夫举着她的黑指甲给我看，我说她是病死的。|}知情不报的人，赫曼特森。' },
          { text: '他等了七年，才等到一个能说这句话的地方。', cls: 'blow' },
          { speaker: '赫曼特森', text: '贾希德定的规矩，谁站着，军团归谁。我还站着。让我当十口气的统帅。' },
          '他转过身，面对着北岸五万人，吸足了一口气。五万人不由自主地站直了。',
          { speaker: '赫曼特森', text: '贾达尔军团听令！进我的城，一个人都不许杀！' },
          '他当了十口气的统帅，只下了这一道令。他把钥匙摘下来，挂在你脖子上，拄着剑，站着死了。五万人摘下头盔，喊了一声：“是！”',
          '第二天，雄流城派来一个发抖的老文官，问新统帅，进城杀不杀人。',
          { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
          { speaker: '老文官', text: '那要是没有人肯念呢？' },
          { speaker: '你', text: '那就没有人死。' },
          '城门当天就开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死了几个，再报缴了多少。这是他第一次把死人放在前面。',
          '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
          { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
        ],
        goto: 'f_d_05'
      },
      {
        text: '答：下毒的是阇耶僧，下令的是贾希德，不是我',
        effects: ['rep legion -1', 'rep raj -2', 'world host -1', { if: 'flag.prince_saved', then: ['flag prince_alive'] }],
        result: [
          '你说的每一个字都是真的。',
          { speaker: '赫曼特森', text: '他刚才也能这么说。他可以说，是先知叫他干的。' },
          '国王看了你一会儿，把手里的剑松开了，剑沉进了水里。他好像忽然觉得你不值得他打。',
          '他把脖子上的钥匙扯下来，攥进拳头，往水里一坐，背对着你，看着自己的城。太阳落下去的时候，他死了，拳头还攥着。',
          '北岸有人把刚摘下来的头盔又戴了回去。一个，十个，一大片。你去掰国王的手指头，当着五万人的面，掰了很久才掰开。',
          '守城的将军在城头上看得清清楚楚。他说，这把钥匙是从死人手里抠出来的，他不认。城关了三天，城上城下又死了六百二十个人。',
          '第四天，城里派来一个发抖的老文官，问新统帅，进城杀不杀人。',
          { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
          { speaker: '老文官', text: '那要是没有人肯念呢？' },
          { speaker: '你', text: '那就没有人死。' },
          '城门这才开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死的，六百二十个，再报缴了多少。这是他第一次把死人放在前面。',
          '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
          { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
        ],
        goto: 'f_d_05'
      },
      {
        text: '把纸揉了：我不念，按规矩打一场',
        effects: [
          { if: 'party.layena', then: ['flag duel_layena', 'companion -layena'] },
          { if: 'party.kamala', then: ['flag duel_kamala', 'companion -kamala'] },
          { if: 'party.sahrek', then: ['flag duel_sahrek', 'companion -sahrek'] },
          { if: 'party.viraj', then: ['flag duel_viraj', 'companion -viraj'] }
        ],
        result: ['同伴们往后退开，让出整个沙洲。国王把剑从水里提了起来，四支箭在他背上一颤一颤。', { speaker: '赫曼特森', text: '行。打赢你，我叫这五万人滚出罗阇。打输了，你自己去撞我的城门。' }],
        combat: {
          title: '国王来抢军团',
          intro: [
            { if: '!is.god', text: '他一剑，两剑，三剑，把你从沙洲正中逼进了齐腰深的水里。你以为他是来找死的。' },
            { if: 'is.god', text: '他一剑，两剑，三剑，剑刃在你身上崩了三个口子，他还在砍。你以为他是来找死的。' },
            { speaker: '赫曼特森', text: '别让着我。让着我，我死了也要骂你。' }
          ],
          enemies: [{ id: 's1551_hemantsen_shot' }],
          noAwe: true,
          beats: [
            {
              when: 'foe 40%',
              text: ['他反手到背后，把一支箭撅断了，箭杆扔在你脚下。', { speaker: '赫曼特森', text: '碍事。接着来。你一边打，一边想想那张纸上该写谁。' }]
            }
          ],
          fleeable: false,
          win: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              { if: 'flag.prince_saved', then: ['flag prince_alive'] },
              'rep raj -1',
              'rep legion +1'
            ],
            text: [
              '他坐倒在水里，剑还握着，举不起来了。你把自己的刀插在一边，也在他旁边坐了下来。',
              { speaker: '赫曼特森', text: '你怎么没有早十年来当我的将军？' },
              { if: '!flag.crossed', speaker: '你', text: '十年前我在给他们赶骨头车。没有人问过我。' },
              { if: 'flag.crossed && flag.rt_h', speaker: '你', text: '我来过。您把我锁进囚车了。' },
              { if: 'flag.crossed && flag.rt_l', speaker: '你', text: '前年在您船上，您光顾着拿剑顶我的喉咙，没有问过我。' },
              '他笑了一声，笑出一口血。他把脖子上的钥匙扯下来，一扬手，扔进了河心最深的地方。',
              { speaker: '赫曼特森', text: '你不念，我不给。自己撞去吧。' },
              '说完他就死了，脸上还带着笑。',
              '没有钥匙，城门关了三天。守城的将军一步都不肯退，城上城下又死了六百二十个人。',
              '第四天，城里派来一个发抖的老文官，问新统帅，进城杀不杀人。',
              { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
              { speaker: '老文官', text: '那要是没有人肯念呢？' },
              { speaker: '你', text: '那就没有人死。' },
              '城门这才开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死的，六百二十个，再报缴了多少。这是他第一次把死人放在前面。',
              '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
              { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
            ],
            goto: 'f_d_05'
          },
          lose: {
            effects: [
              { if: 'flag.duel_layena', then: ['companion +layena', 'unflag duel_layena'] },
              { if: 'flag.duel_kamala', then: ['companion +kamala', 'unflag duel_kamala'] },
              { if: 'flag.duel_sahrek', then: ['companion +sahrek', 'unflag duel_sahrek'] },
              { if: 'flag.duel_viraj', then: ['companion +viraj', 'unflag duel_viraj'] },
              'flag f_d_04_tenbreaths',
              { if: 'flag.prince_saved', then: ['flag prince_alive'] }
            ],
            text: [
              '你仰面倒在水里，他的剑尖顶在你胸口上。你躺着，他站着。五万人全看见了，按规矩，军团归他。',
              '国王转过身，面对着北岸，吸足了一口气。五万人站直了，等他下令。',
              { speaker: '赫曼特森', text: '贾达尔军团听令！进我的城，一个人都不许杀！' },
              '他没有叫他们滚。他算得清楚，他一死，谁也拦不住这五万人，他只来得及下一道令。',
              '过了十口气，你爬起来走过去看，他已经死了，拄着剑，还站着。脖子上那把钥匙让风吹得轻轻晃。五万人摘下了头盔。',
              '第二天，雄流城派来一个发抖的老文官，问新统帅，进城杀不杀人。',
              { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
              { speaker: '老文官', text: '那要是没有人肯念呢？' },
              { speaker: '你', text: '那就没有人死。' },
              '城门当天就开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死了几个，再报缴了多少。这是他第一次把死人放在前面。',
              '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
              { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
            ],
            goto: 'f_d_05'
          }
        }
      },
      {
        text: '吹收尸号：先抬人，抬完了我一个一个念',
        if: 'flag.truce_call',
        effects: ['flag prince_alive', 'rep raj +1'],
        result: [
          '你把刀插进沙子里，吹了那个两岸都听得懂的号。放下枪，来抬自己家的人。',
          '北岸五万杆枪插下去了，南岸剩下的那些也插下去了。国王没有插。他拖着剑，走到你面前，几乎贴着你的脸。',
          { speaker: '赫曼特森', text: '我是来听你念的，不是来收尸的。' },
          '说完他倒在了你肩膀上，剑从手里滑下来，沉了。他比看上去轻得多。你把他背上了南岸，他的儿子提婆佉伽跑过来接，接住了，才哭出声。',
          '那天晚上两岸没有分开坐。你坐在国王的尸首旁边，把该念的念了。端酒的人，你。{?flag.crossed && flag.rt_h:换了边，害死城头那些人的，你。}{?flag.crossed && flag.rt_l:起誓叫开罗耶瓦沙帕尔城门的，你。}{?!flag.crossed:从背后打开山剌关门的人，你。}有个虎人兵的爹就死在那里，他听完站起来，照着你的脸打了一拳，打完又坐了回去。',
          '王子把钥匙从父亲脖子上解下来，放在了你手边。',
          { speaker: '提婆佉伽', text: '他要是还听得见，会给你的。' },
          '第二天，雄流城派来一个发抖的老文官，问新统帅，进城杀不杀人。',
          { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
          { speaker: '老文官', text: '那要是没有人肯念呢？' },
          { speaker: '你', text: '那就没有人死。' },
          '城门当天就开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死了几个，再报缴了多少。这是他第一次把死人放在前面。',
          '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
          { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
        ],
        goto: 'f_d_05'
      },
      {
        text: '叫王子过来：你爹要的话，你替我说',
        if: 'flag.prince_saved',
        effects: ['flag prince_alive', 'rep raj +1'],
        result: [
          '王子扑进水里，从后面一把抱住了国王，躲开了那四支箭。国王挣了两下，没有挣开。',
          { speaker: '赫曼特森', text: '放手！{ta}端的酒毒死了你娘！' },
          { speaker: '提婆佉伽', text: '{ta}不知道酒里有毒。{ta}要是想杀我们家的人，峡谷里那天站着不动就行了。' },
          '国王不挣了。水从他们俩中间流过去，是红的。',
          { speaker: '提婆佉伽', text: '父王，您输了。这次算。' },
          '王子见人就要比剑，输了从来都说这次不算，今天是他第一次说算。国王愣了一下，把钥匙摘下来，套在了儿子脖子上。',
          { speaker: '赫曼特森', text: '城归你。开不开门，你自己定。……别学我，知道是谁干的，还装了七年不知道。' },
          '他靠在儿子怀里，接着骂你，骂你的骨头，骂你的羊，骂着骂着，没有声音了。王子又抱了他很久，才敢低头去看。他站起来的时候，把钥匙扔给了你。',
          '第二天，雄流城派来一个发抖的老文官，问新统帅，进城杀不杀人。',
          { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
          { speaker: '老文官', text: '那要是没有人肯念呢？' },
          { speaker: '你', text: '那就没有人死。' },
          '城门当天就开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死了几个，再报缴了多少。这是他第一次把死人放在前面。',
          '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
          { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
        ],
        goto: 'f_d_05'
      },
      {
        text: '先把他背上四支箭拔出来，再念给他听',
        tag: '神',
        if: 'is.god',
        effects: ['flag prince_alive', 'world host +1', 'rep raj +2'],
        result: [
          '你绕到他背后，一支一支拔。拔一支，伤口合上一个。拔到第四支，他站得笔直，比上阵以前还精神。',
          { speaker: '你', text: '好了，您死不了了。现在听我念。端酒的人，{pc}。' },
          '你把该认的全认了，一条都没有漏。国王听完，拿剑背在你肩膀上敲了一下，敲得很重。',
          { speaker: '赫曼特森', text: '这一下是替吉拉打的。完了。军团归你，我不要，养不起。' },
          '北岸有人的肚子叫了一声，隔着河都听得见。国王把剑插进沙洲里，把钥匙扔给了你。',
          { speaker: '赫曼特森', text: '城门不锁，你们进来，不许杀人。史书上就写我死在这里，站着死的。我要回去种瓜。' },
          '那年的史书真是这么写的。瓜也真的种出来了，很酸。',
          '第二天，雄流城派来一个发抖的老文官，问新统帅，进城杀不杀人。',
          { speaker: '你', text: '谁要杀人，谁自己站出来，当着全军把军令念一遍。' },
          { speaker: '老文官', text: '那要是没有人肯念呢？' },
          { speaker: '你', text: '那就没有人死。' },
          '城门当天就开了。你的老仇人{?origin == \'book\':泽隆达尔}{?origin == \'clerk\' && !flag.nara_dead:那罗延}{?origin == \'clerk\' && flag.nara_dead:那罗延的侄子}{?origin == \'convert\':卡尔宗}跑来报数，先报死了几个，再报缴了多少。这是他第一次把死人放在前面。',
          '进城那天，满城的人都宣了誓，只差把凤凰旗升上黄金宫的屋顶。埃兰多扛着旗走到台阶下，忽然站住，把旗塞进了你怀里。',
          { speaker: '埃兰多', text: '孩子，这面旗先别升。升上去，我们三千人就没了。' }
        ],
        goto: 'f_d_05'
      }
    ]
  },

  f_d_05: {
    id: 'f_d_05',
    title: '床板下的那面旗',
    art: 'ev_sarhel_mengi_temple',
    loc: '雄流城，黄金宫',
    date: '1562年夏到1563年',
    text: [
      { if: 'var.eve_n == 0', text: '先知半夜钻到你床下偷旗，被圣羊顶着后腰拱了出来。' },
      { if: 'var.eve_n == 0', speaker: '卡蕾什塔拉尔', text: '第四次了！你就不能换只不咬人的羊？' },
      { if: 'var.eve_n == 0', text: '她偷的是凤凰旗。一百年前贾希德许的愿是，凤凰旗插过的地方都是家。雄流城是最后一座。旗一升上黄金宫，愿望就做完，她能走，埃兰多和三千老兵第二天就得死。' },
      { if: 'var.eve_n == 0', text: '所以你把旗压在床板下面，谁来都不给。' },
      { if: 'var.eve_n == 0', speaker: '卡蕾什塔拉尔', text: '贾希德扣了我一百年，现在轮到你扣我。你跟他有什么两样？' },
      { if: 'var.eve_n == 0', speaker: '你', text: '他拿五千个活人去换。我一个人都没有换。' },
      { if: 'var.eve_n == 0', speaker: '卡蕾什塔拉尔', text: '换了。换的是我。', cls: 'blow' },
      { if: 'var.eve_n == 0', text: '她拍拍身上的羊毛走了。第二天一早，新封的城主们又堵在了门口。旗不升，帝国就不算立，他们的封地就不算数。' },
      { if: 'var.eve_n == 0', speaker: '城主', text: '大人，为了三千个死人，叫天下等着？' },
      { if: 'var.eve_n == 0', speaker: '你', text: '等着。' },
      { if: 'var.eve_n == 0', speaker: '城主', text: '那您夜里睡觉，可得把门窗关好。' },
      { if: 'var.eve_n == 0', text: '他说这话的时候在笑。你知道压不了多久。压得住一天，你就得替埃兰多他们办好一天的事。' },
      { if: 'var.eve_n == 0 && flag.jahid_judged', text: '每天早上点名的是贾希德。他一次都没有念错过。念到埃兰多，他总要停一下，等那一声到。' },
      { if: 'var.eve_n == 0 && flag.jahid_waits', text: '贾希德每天坐在宫门口的石头上，抬头看屋顶那根空旗杆。有小孩问他等什么，他说，等换岗。' },
      { if: 'var.eve_n == 0 && flag.carpenter_alive', text: '欠债的木匠给老兵们打了三千块床头牌，一块一块刻上名字。工钱他只收了三十个金币，正好还债。东家收到钱，难过了好几天。' },
      { if: 'var.eve_n == 1', text: '入冬那天夜里，城主们放火烧了你的屋子。' },
      { if: 'var.eve_n == 1', text: '他们算准了，房子一着火，你第一件事就是把旗抱出来。门外埋伏了二十个人，等着抢。' },
      { if: 'var.eve_n == 1 && !is.god', text: '你没有抱旗。你扛着两个熏晕了的卫兵撞出门来，头发都着了。你巴不得那面旗烧光。' },
      { if: 'var.eve_n == 1 && is.god', text: '你一只手拎一个熏晕了的卫兵，走了出来。你吹一口气就能把火灭了。你没有吹，你巴不得那面旗烧光。' },
      { if: 'var.eve_n == 1', text: '有个人跟你擦着肩膀冲进了火里。是埃兰多。' },
      { if: 'var.eve_n == 1', text: '屋顶塌了一半，他才走出来，靴子烧没了，满头冒着烟，怀里抱着那面旗，一个角都没有焦。' },
      { if: 'var.eve_n == 1', speaker: '你', text: '你疯了！它会要你的命！' },
      { if: 'var.eve_n == 1', speaker: '埃兰多', text: '我知道。扛着它死的那些人，我一个个都认识。烧了，他们就白死了。' },
      { if: 'var.eve_n == 1', text: '埋伏的二十个人想跑，一回头，三千个老兵站在他们背后，一声不响，不喘气，也不眨眼。二十个人当场把三个城主的名字全喊了出来。那三个城主第二天自己提着水桶，来给你刷了半个月的墙。' },
      { if: 'var.eve_n == 1', text: '新床搬进来，旗又压回了床板下面。埃兰多坐在上面颠了颠。' },
      { if: 'var.eve_n == 1', speaker: '埃兰多', text: '你这床，睡着硌不硌？' },
      { if: 'var.eve_n == 1', text: '你说不硌。冬天还长，还来得及再替他们办一件事。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', text: '一五六三年开春，你早上醒来，床板是翻开的。圣羊趴在旁边，嘴里嚼着一块糖，没有叫。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', text: '埃兰多站在床前，靴子擦得发亮。旗扛在他肩膀上，手里捏着一本薄薄的名册。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', text: '你防了先知一年，防了城主一年，没有防他。', cls: 'blow' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', speaker: '埃兰多', text: '前天渡口打起来了。两个城主抢一块地，旗没有升，谁也说不清那块地归谁。死了二百一十四个。最小的十五。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', speaker: '你', text: '城主的仗，跟你们有什么关系？' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', speaker: '埃兰多', text: '贾希德拿五千个孩子换我们活着，那时候我不知道，没有拦。这次我知道了。这面旗我扛了一百多年，最后一趟，也该我扛。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', speaker: '埃兰多', text: '弟兄们商量过了，举手，三千只手，一只没少。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held && flag.a3d_08_drummer', text: '老兵营的鼓手站在他背后，就是站在沟边求你别赢的那个十六岁的孩子。他拿炭给自己画了两撇胡子。“最后一只手是我的，”他说，“我想了一冬天。这一年我赚了。”' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held && flag.a3d_08_sent', text: '老兵营的鼓手也站在后面，就是决战前两夜你放过沟的那个十六岁的孩子。他在外面过了两天，家没有了，酒也喝不醉，自己又走了回来。他说，还是跟你们挤着暖和。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held && !flag.vets_know', text: '你没有告诉过那三千人的事，这一年里，他一个铺位一个铺位坐过去，自己说完了。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held && flag.crossed && flag.rt_h', text: '对岸的老兵也来了几个，拄着拐。领头的说，从前隔着河对射了三十年，今天来送送。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held && flag.vets_know', speaker: '埃兰多', text: '坟就用河滩上那些坑。我们自己挖的，自己躺进去试过，不硌人。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held && !flag.vets_know', speaker: '埃兰多', text: '坟就埋在河滩上。那天夜里挖的二十八个茅坑，再往旁边添一添，添够三千个。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', text: '旗升上去，他们三千人活不过今晚。旗留下来，他们都活着，渡口那样的仗就还得打。' },
      { if: 'var.eve_n >= 2 && !flag.f_d_05_held', speaker: '埃兰多', text: '你是统帅。你说放下，我就放下。' },
      { if: 'flag.f_d_05_held', text: '一五六三年秋天，你床头的名册有四本了。' },
      { if: 'flag.f_d_05_held', text: '粮道上打了一仗，死了六百零三个。收麦的时候又打了一仗，死了一千一百八十三个。加上渡口那一本，整整两千。' },
      { if: 'flag.f_d_05_held', text: '最后一本是今天送来的，还没有写完，第一页的墨是湿的。' },
      { if: 'flag.f_d_05_held', text: '每天晚上，埃兰多把新来的名册念给你听。他念得很慢，一个字都不错，念完就把名册合上，摆整齐，一句多的话都没有说。' },
      { if: 'flag.f_d_05_held && flag.jahid_waits', text: '贾希德还坐在宫门口那块石头上。今天你从他面前走过，他往旁边挪了挪，给你让出半块石头。' },
      { if: 'flag.f_d_05_held && flag.jahid_judged', text: '管点名的贾希德把四本名册搬到你桌上。每一本的封皮，下令的人那一栏，他都写了你的名字。他没有写错。' },
      { if: 'flag.f_d_05_held', text: '先知坐在你的窗台上，拿两只手拢着灯。' },
      { if: 'flag.f_d_05_held', speaker: '卡蕾什塔拉尔', text: '贾希德第一次把自己人卖给对岸，那天晚上他也睡不着。你猜他跟我说什么？' },
      { if: 'flag.f_d_05_held', speaker: '你', text: '说什么？' },
      { if: 'flag.f_d_05_held', speaker: '卡蕾什塔拉尔', text: '他说，就这一年。' },
      { if: 'flag.f_d_05_held', text: '她跳下窗台走了。铁箱就在你床边，钥匙在你脖子上。埃兰多还站在门口，等你说今晚没有事了，他好去给你打洗脚水。' },
    ],
    first: ['var eve_n =0', 'codex s1551_empire'],
    choices: [
      {
        text: '发路费，叫三千人轮流回家看一眼',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1'],
        result: [
          '你开了库房，一人发一袋路费，一次走三百。城主们都说，这些人出了城门就不会再回来了。你盼着他们说对。',
          '走了三千，回来三千，一个都没有少。',
          { speaker: '你', text: '你们回来干什么？跑啊！' },
          { speaker: '老兵', text: '跑哪里去？我家现在是个磨坊。磨坊主问我找谁，我说走错了。他给了我一筐鸡蛋。' },
          '鸡蛋一路颠回来，碎了一半。三千个不用吃饭的人围着一口锅，把剩下的炒了，非说盐放多了。你蹲在他们中间吃，吃着吃着，把脸埋进了碗里。'
        ]
      },
      {
        text: '{?flag.lajin_dead:叫睡着的兵教他们写信|叫拉津教他们写信}',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1'],
        result: [
          { if: '!flag.lajin_dead', text: '拉津当了先生。他自己没学几年字，现在拿着根树枝，站在三千个一百多岁的学生前面，嗓子都是抖的。' },
          { if: 'flag.lajin_dead', text: '收尸那年自己坐起来的那个睡着的兵当了先生。黑板上挂着从死亡名册上撕下来的那一页，拉津，两个字，一笔都不少。第一课就教这两个字。' },
          '先生问，信写给谁。有人说写给孙子，有人说写给孙子的孙子，有人想了很久，说写给那匹压死他的马。',
          { speaker: '老兵', text: '先生，“对不起”三个字，怎么写才能好看一点？' },
          { speaker: '先生', text: '你对不起谁？' },
          { speaker: '老兵', text: '我娘。我说去打一仗就回来。' },
          '先生扔下树枝跑了出去，粥都凉了才回来，眼睛是肿的。三千封信写好了，全压在枕头下面，谁也不许别人看。'
        ]
      },
      {
        text: '陪埃兰多去看他女儿',
        if: 'var.eve_n < 2',
        once: true,
        effects: ['var eve_n +1'],
        result: [
          '他女儿一百二十岁了，半精灵的命长，头发全白，坐在门口剥豆子。埃兰多在篱笆外面站了半个时辰，不敢推门。',
          { speaker: '埃兰多', text: '我说我是谁好？说我是她孙子，像不像？' },
          '老太太抬起头，眯着眼睛看了他一会儿，招招手叫他过来，伸手去摸他左边那半条眉毛。',
          { speaker: '埃兰多的女儿', text: '爹，还没有长好啊？' },
          { if: 'flag.elando_brow', text: '你在坑里听他讲过这件事，她四岁，拿蜡烛燎的，追着马喊要赔他一条。她还真的赔了。她从灶里捡了一截炭，把那半条眉毛给他画上了。' },
          { if: '!flag.elando_brow', text: '“我四岁那年拿蜡烛燎的，”她对你说，“我说过要赔他一条。”她从灶里捡了一截炭，把那半条眉毛给他画上了。' },
          '回来的路上下雨，埃兰多拿两只手捂着那条眉毛，走了四十里。'
        ]
      },
      {
        text: '定骆驼商瑟拉迪来管这个国家',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir',
        once: true,
        effects: ['var eve_n +1', 'flag heir_theladi', 'flag f_d_05_heir'],
        result: [
          '瑟拉迪是贩骆驼发家的鹰身女妖贵族，她奶奶嫁给过先知。她落在你窗台上，一开口就是报价。',
          { speaker: '瑟拉迪', text: '这个国家，你想要多少？' },
          { speaker: '你', text: '不卖。你替我管。每年亏多少，你自己贴。' },
          '她的脸白了。她算了一夜，第二天早上回来，先裁掉了一半城主。',
          { speaker: '城主', text: '您凭什么裁我？' },
          { speaker: '瑟拉迪', text: '你一年吃掉我六头骆驼。你值六头骆驼吗？' }
        ]
      },
      {
        text: '定苏尼塔来管这个国家',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir',
        once: true,
        effects: ['var eve_n +1', 'flag heir_suneta', 'flag f_d_05_heir'],
        result: [
          '苏尼塔是右手让贾希德下令砸烂的那个书记官{?origin == \'clerk\':，你的亲姐姐}。她用左手把印接了过去。',
          { speaker: '苏尼塔', text: '第一条。往后的军令要两个人签字，下令的一个，看过的一个。少一个，就是废纸。' },
          '城主们嫌麻烦。她把那只砸烂的右手放在桌上，五根手指头朝五个方向。',
          { speaker: '苏尼塔', text: '砸它的那道令，只有一个人签字。还有谁嫌麻烦？' },
          '桌边一圈人全低头找笔。'
        ]
      },
      {
        text: '定沙雷克来管这个国家',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir && !flag.sahrek_dead',
        once: true,
        effects: ['var eve_n +1', 'flag heir_sahrek', 'flag f_d_05_heir'],
        result: [
          '沙雷克听完，转身就跑，一直跑到城外，让死人营拿渔网兜了回来。',
          { speaker: '沙雷克', text: '我杀过人！我捂死过你的搭档！你叫我管一个国家？' },
          { speaker: '你', text: '对。你夜里睡不着，你做事就会小心。' },
          '他抱着脑袋蹲了一天。第二天他开了十二所学堂，精灵和豺狼人的孩子坐同一条凳子，第一天就打了九场架。他拉完架回来，一只耳朵上还挂着牙印，乐得不行。'
        ]
      },
      {
        text: '定下来：先知的位子空着，谁也不坐',
        if: 'var.eve_n < 2 && !flag.f_d_05_heir',
        once: true,
        effects: ['var eve_n +1', 'flag heir_none', 'flag f_d_05_heir'],
        result: [
          '你把先知的椅子搬到了大殿外面，倒扣过来，让圣羊拿它磨犄角。',
          { speaker: '城主', text: '那我们以后听谁的？' },
          { speaker: '你', text: '你们自己商量。商量不出来就饿着，饿到商量出来。' },
          '他们在殿里关了三天。第三天夜里，一个精灵城主和一个豺狼人城主合伙，把门撬了，去厨房偷了一只羊腿，路上顺便把税定了。'
        ]
      },
      {
        text: '抓住旗杆另一头：走，今天就升',
        if: 'var.eve_n >= 2 && !flag.f_d_05_held',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: [
          '你抓住旗杆的另一头，跟他一起往上走。你没有再说等。',
          '黄金宫的台阶上站满了老兵，一级一个。旗杆从一双手递到下一双手，每个人都要扛一下。有人说，沉。有人说，轻多了。',
          '到了屋顶，埃兰多把旗插进石座里，退后一步，仰着头看。旗子哗啦一声，让风扯开了。',
          { speaker: '埃兰多', text: '歪了。' },
          '你去扶正。他按住你的手：“歪着吧，看得出是人插的。”',
          '广场上，抢渡口的那两个城主仰着头，看着旗，把手从刀柄上拿开了。从今天起，地归谁有处可问，不用再拿人命去量。',
          '先知站在太阳下面。屋顶上的老兵从前都喊她先知，今天埃兰多立正，朝她敬了个礼。',
          { speaker: '埃兰多', text: '卡蕾什塔拉尔！换岗了！' },
          '她替一个九岁的孩子站了一百多年，第一次有个兵喊对了她的名字。她低头看看，脚边一点影子都没有了。',
          { speaker: '卡蕾什塔拉尔', text: '那我走了。你们还能过完今晚，算我送的。' },
          '她散成一把沙子，风一吹，往西边去了。',
          '那天夜里，埃兰多来给你掖被子，替你吹了灯。他在门口站了一会儿。',
          { speaker: '埃兰多', text: '早点睡。明天没有仗。' }
        ],
        goto: 'f_d_06'
      },
      {
        text: '让开路，朝他喊：往前走，别回头！',
        if: 'var.eve_n >= 2 && !flag.f_d_05_held',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: [
          { speaker: '你', text: '往前走，别回头！' },
          '埃兰多的脚停在第一级台阶上，肩膀抖了起来。他听出来了，{?flag.crossed:这是老兵营送人上路时喊的话，他喊了一百年，从来没有人对他喊过|那天夜里你背着土去填沟，他举着刀跟在你后面，喊的就是这一句}。',
          '他没有回头。他一边笑，一边往上走，走得比哪天都快。台阶两边的老兵一个跟一个，全跟了上去。',
          '旗升起来的时候，你看见最高的地方有个人冲你挥手。他到底还是回了头。',
          '广场上，抢渡口的那两个城主仰着头，看着旗，把手从刀柄上拿开了。从今天起，地归谁有处可问，不用再拿人命去量。',
          '先知站在太阳下面。屋顶上的老兵从前都喊她先知，今天埃兰多立正，朝她敬了个礼。',
          { speaker: '埃兰多', text: '卡蕾什塔拉尔！换岗了！' },
          '她替一个九岁的孩子站了一百多年，第一次有个兵喊对了她的名字。她低头看看，脚边一点影子都没有了。',
          { speaker: '卡蕾什塔拉尔', text: '那我走了。你们还能过完今晚，算我送的。' },
          '她散成一把沙子，风一吹，往西边去了。',
          '那天夜里，埃兰多来给你掖被子，替你吹了灯。他在门口站了一会儿。',
          { speaker: '埃兰多', text: '早点睡。明天没有仗。' }
        ],
        goto: 'f_d_06'
      },
      {
        text: '下军令：放下。旗锁进铁箱，你们都得活着',
        if: 'var.eve_n >= 2 && !flag.f_d_05_held',
        effects: ['flag f_d_05_held', 'date 1563年秋'],
        result: [
          { speaker: '你', text: '放下。这是军令。' },
          '埃兰多看了你很久，把旗放下了。他立正，应了一声。',
          { speaker: '埃兰多', text: '是。' },
          '他当了一百多年的兵，没有抗过一次令，今天也没有。你把旗锁进铁箱，钥匙挂在了自己脖子上。',
          '那天中午，三千个老兵照样围着锅坐成一圈。看见你走过来，他们往两边挤了挤，给你让了个位子，还盛了一碗。谁都没有提早上的事。',
          '你又留住了他们一个夏天。埃兰多把他一百二十岁的女儿接进了城，老太太天天骂他不擦靴子，他天天答应。'
        ],
        goto: 'f_d_05'
      },
      {
        text: '打开铁箱，把旗交给他：我不该锁它',
        if: 'flag.f_d_05_held',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: [
          '你从脖子上摘下钥匙，开了箱子，把旗捧出来，放在埃兰多手里。',
          { speaker: '你', text: '两千个人。我不该锁它。' },
          '他没有说该，也没有说不该。他伸手摸了摸你的头，像摸一个刚学会写字的孩子。',
          { speaker: '埃兰多', text: '这一夏天，我女儿骂了我九十多顿。我都记着呢。走吧，搭把手。' },
          '三千个老兵早就站在台阶上了，靴子擦得发亮。旗杆从一双手递到下一双手，一直递到屋顶。旗子哗啦一声，让风扯开了。',
          '广场上，那几个打了一夏天仗的城主仰着头，看着旗，把手从刀柄上拿开了。最后那本名册，今天没有再添一个名字。',
          '先知站在太阳下面。屋顶上的老兵从前都喊她先知，今天埃兰多立正，朝她敬了个礼。',
          { speaker: '埃兰多', text: '卡蕾什塔拉尔！换岗了！' },
          '她替一个九岁的孩子站了一百多年，第一次有个兵喊对了她的名字。她低头看看，脚边一点影子都没有了。',
          { speaker: '卡蕾什塔拉尔', text: '那我走了。你们还能过完今晚，算我送的。' },
          '她散成一把沙子，风一吹，往西边去了。',
          '那天夜里，埃兰多来给你掖被子，替你吹了灯。他在门口站了一会儿。',
          { speaker: '埃兰多', text: '早点睡。明天没有仗。' }
        ],
        goto: 'f_d_06'
      },
      {
        text: '不惊动他们，自己把旗扛上屋顶',
        if: 'flag.f_d_05_held',
        effects: [
          { if: '!flag.f_d_05_heir', then: ['flag heir_none'] },
          'world shadow 0',
          'quest q_main done',
          'quest q_duty done',
          'quest q_layena done',
          'quest q_kamala done',
          'quest q_sahrek done',
          'quest q_viraj done'
        ],
        result: [
          '你等埃兰多端着水盆走远，开了箱子，把旗扛上了肩。旗杆比你想的沉得多，你爬到一半，两条腿都在抖。',
          '肩膀上忽然一轻。埃兰多在后面托住了旗杆的另一头，袖子上还滴着洗脚水。',
          { speaker: '埃兰多', text: '锁是你上的，你自己开了，就行了。剩下这几步，让我们走。' },
          '你回过头。台阶上站满了老兵，三千双靴子，一点声音都没有出。他们早就跟在你后面了。',
          '天亮的时候，旗插进了石座，哗啦一声，让风扯开了。',
          '广场上，那几个打了一夏天仗的城主仰着头，看着旗，把手从刀柄上拿开了。最后那本名册，今天没有再添一个名字。',
          '先知站在太阳下面。屋顶上的老兵从前都喊她先知，今天埃兰多立正，朝她敬了个礼。',
          { speaker: '埃兰多', text: '卡蕾什塔拉尔！换岗了！' },
          '她替一个九岁的孩子站了一百多年，第一次有个兵喊对了她的名字。她低头看看，脚边一点影子都没有了。',
          { speaker: '卡蕾什塔拉尔', text: '那我走了。你们还能过完今晚，算我送的。' },
          '她散成一把沙子，风一吹，往西边去了。',
          '那天夜里，埃兰多来给你掖被子，替你吹了灯。他在门口站了一会儿。',
          { speaker: '埃兰多', text: '早点睡。明天没有仗。' }
        ],
        goto: 'f_d_06'
      }
    ]
  },

  f_d_06: {
    id: 'f_d_06',
    title: '第一张军令',
    art: 'ev_high_temple_in_distance',
    loc: '雄流城，校场',
    date: '1563年，从春天到冬天',
    text: [
      { if: '!flag.f_d_06_called', text: '第二天早上照例点名。天很好，屋顶上的旗飘得很高。' },
      { if: '!flag.f_d_06_called && !flag.jahid_judged', text: '书记官念了三千个名字，没有一个人应。' },
      { if: '!flag.f_d_06_called && flag.jahid_judged', text: '点名的是贾希德。三千个名字，他一个都没有念错，也一声都没有等到。他合上名册，站得笔直，说：“点完了。”说完才倒下去。' },
      { if: '!flag.f_d_06_called', text: '他们躺在自己的铺位上，靴子摆得整整齐齐。埃兰多手里攥着一面小镜子，镜面朝着他自己。' },
      { if: '!flag.f_d_06_called', text: '你掰开他的手看了一眼。左边那半条眉毛，长出了一层短短的茬。', cls: 'reveal' },
      { if: '!flag.f_d_06_called && flag.jahid_waits', text: '最后一张铺上躺着贾希德。他也没有醒。他的靴子摆反了，左脚的放在右边，九岁的孩子都这么放。你看了一会儿，没有替他换过来。' },
      { if: '!flag.f_d_06_called && flag.a3d_08_drummer', text: '鼓手的铺位在最靠门的地方。他嘴唇上拿炭画着两撇胡子，画得一边高一边低，嘴是咧着的。他枕头下面压着一只空酒坛的封泥，上面刻着：这坛是我的。' },
      { if: '!flag.f_d_06_called && flag.vets_know', text: '每张床头都压着东西，有的是一封信，有的是一个地址，有的只有一句话：我的酒给三排的新兵。' },
      { if: '!flag.f_d_06_called && !flag.vets_know', text: '每张床头都压着一张条子，全是同一种歪歪扭扭的字，是埃兰多挨个替他们写的：今天没有仗，不用叫我。' },
      { if: '!flag.f_d_06_called && flag.f_d_05_held', text: '埃兰多那个一百二十岁的女儿坐在他铺边，拿袖子一下一下擦他的靴子。“他昨天晚上自己擦过了，”她说，“没有擦干净。”' },
      { if: '!flag.f_d_06_called', text: '五万人站在操场上，看着那三千个空着的位置，又看着你。' },
      { if: 'flag.f_d_06_called && flag.jahid_struck', text: '贾希德的坟在明见山，佐迦的骨头旁边。墓碑是你写的，写了他的名字，写了他下过的令，没有写他是谁的孙子。' },
      { if: 'flag.f_d_06_called && flag.jahid_loosed', text: '前些日子，有人在明见山脚下看见一顶旧帐篷，门朝着东边。里面没有人，被褥叠得好好的，枕头旁边放着一件小孩的皮甲。' },
      { if: 'flag.f_d_06_called && (flag.a3d_08_pit && (flag.jahid_waits || flag.jahid_judged))', text: '你把他们埋在河滩上。给九岁孩子挖的那个短坑，你叫人往下又挖长了三尺，贾希德躺进去，脚伸得直了。' },
      { if: 'flag.f_d_06_called && (flag.a3d_08_pit && (flag.jahid_struck || flag.jahid_loosed))', text: '你把他们埋在河滩上。给九岁孩子挖的那个短坑还空着，你叫人往下又挖长了三尺。埃兰多说过的，脚伸不直，睡不踏实。' },
      { if: 'flag.f_d_06_called && !flag.a3d_08_pit', text: '你把他们埋在河滩上，一人一个坑，坑沿拍得平平的。全军的人都来填土，走三步，停一步，袋口朝前。' },
      { if: 'flag.f_d_06_called && flag.f_d_05_held', text: '旁边另外挖了两千个坑，给今年夏天死的那些人。那四本名册你留在帅案上，封皮朝上，进来的人都看得见。' },
      { if: 'flag.f_d_06_called && flag.ari_promised', text: '先知走了，那根指骨再也没有用处。你照着答应过的，把它还给了阿莉亚斯拉，坑是你亲手挖的。她把父亲的手指和骨灰放在一起，填完土，拍了拍坟头：“爹，你那封信上说的事，办不成了。这里到处都是豺狼人。”' },
      { if: 'flag.f_d_06_called && !flag.ari_promised', text: '先知走了，那根指骨再也没有用处。你自己去找阿莉亚斯拉，把它放进了她手里。她捏着看了半天，骂了一句，都是你的牙印。骂完她背过身去，把父亲的手指贴在脸上，站到了天黑。' },
      { if: 'flag.f_d_06_called', text: '贾达尔留给女儿的那封信上，要把三万豺狼人杀得一个不留。如今他们的村子就在河边，烟囱一早一起冒烟，军团给每个豺狼兵发了一双靴子。从前没有人给他们发过。' },
      { if: 'flag.f_d_06_called && flag.a3d_01_name', text: '你把那只写满名字的土袋挂在了校场的旗杆下面。那个枪兵每天早上路过，都伸手把它摆正。' },
      { if: 'flag.f_d_06_called && (is.god || is.immortal)', text: '三千个人不会老，都走了。你也不会老，你留下了。往后的每一年，你都要一个人去河滩上点一次名。' },
      { if: 'flag.f_d_06_called', text: '你坐上贾希德的位子，只改了一条军规：往后要杀人，下令的人自己站到校场上，当着全军把军令念一遍，再找一个人签字，才作数。' },
      { if: 'flag.f_d_06_called', text: '那年冬天，军法官把第一张军令递到了你手上。' },
      { if: 'flag.f_d_06_called', speaker: '军法官', text: '新兵一名，操练的时候走反了，撞翻了一整排人。老军规写着，临阵反走，斩。请统帅念令。' },
      { if: 'flag.f_d_06_called', text: '新兵跪在木桩前面，是个豺狼人，十六七岁，冻得直抖，脚上的靴子大了一圈。五万人站在雪地里，全看着你的嘴。' },
      { if: 'flag.f_d_06_called && flag.f_lost', speaker: '新兵', text: '大人，他们说您在沙洲上跟贾希德打，也打输过。' },
      { if: 'flag.f_d_06_called && flag.f_lost', speaker: '你', text: '输过。' },
      { if: 'flag.f_d_06_called && flag.a3d_01_neck', text: '叫你欠着他一条命的那个枪兵站在第一排，两只拳头攥着。' },
      { if: 'flag.f_d_06_called && flag.a3d_01_why', text: '第三页第一个名字的那个枪兵还活着，站在第一排。他想听听，这次你怎么念。' },
      { if: 'flag.f_d_06_called', text: '你展开军令，从第一行念起。' },
      { if: 'flag.f_d_06_called', speaker: '你', text: '新兵一名，临阵反走，即刻处死。' },
      { if: 'flag.f_d_06_called && party.kamala', speaker: '迦摩罗', text: '砍下来我可缝不回去！你们谁先让我看看他的脚！' },
      { if: 'flag.f_d_06_called && (flag.layena_table || flag.layena_love)', speaker: '莱耶娜', text: '你念慢一点。我一次带得动一个。' },
      { if: 'flag.f_d_06_called && (flag.layena_table || flag.layena_love)', text: '鹰身女妖蹲在木桩顶上，翅膀已经张开了一半。你要是真念完，她抓起新兵就飞。' },
      { if: 'flag.f_d_06_called && !flag.layena_table && !flag.layena_love && flag.layena_even', text: '军令背面不知道什么时候夹进来一张账单，是鹰身女妖莱耶娜的字：救人一次，免费。' },
      { if: 'flag.f_d_06_called && flag.carpenter_alive', speaker: '欠债的木匠', text: '他这条命记在我账上！我好不容易才还清了债，不欠点什么睡不着！' },
      { if: 'flag.f_d_06_called && flag.prince_alive', text: '罗阇的王子提婆佉伽来找你比剑，刚输了一场，正挤在人堆里，扯着嗓子喊：“这次不算！叫他重走一遍！”' },
      { if: 'flag.f_d_06_called && flag.heir_theladi', text: '管国库的骆驼商瑟拉迪把算盘拨得噼啪响：“砍了他，要赔他娘六头骆驼！你出还是我出？”' },
      { if: 'flag.f_d_06_called && flag.heir_none', text: '先知的椅子倒扣在台子旁边，一直空着。从前军团砍谁，都说是先知的意思。今天只能是你的意思。' },
      { if: 'flag.f_d_06_called && flag.f_d_04_tenbreaths', text: '后排有个老兵小声说，罗阇国王当十口气统帅的时候下过一道令，一个人都不许杀，那道令没有人废过。' },
      { if: 'flag.f_d_06_called && !flag.lajin_dead', text: '管名册的拉津把笔提在半空，就是不往下写。“大人，他这个名字难写，”他说，“我得写半个时辰。”' },
      { if: 'flag.f_d_06_called && flag.lajin_dead', text: '你从怀里掏出一张叠软了的纸，放在名册上。上面两个字是拉津自己写的，写完他就让人砍了头。管名册的兵看了一眼，把笔放下了。' },
      { if: 'flag.f_d_06_called', text: '你念到最后一行。最后一行是他的名字。' },
      { if: 'flag.f_d_06_called', text: '塞利姆。', cls: 'blow' },
      { if: 'flag.f_d_06_called', text: '全天下叫塞利姆的人多得很，连你那只羊都叫塞利姆。可是你的嗓子堵住了。决战那天，贾希德也是停在这三个字上。' },
      { if: 'flag.f_d_06_called && origin == \'book\'', text: '校场旁边立着你爹达里安的碑。他的坟今年迁进了城，碑上刻着贾希德当众念的那一句：他没有抄错。几个来拓碑的学童停了手，扭过头看着你。' },
      { if: 'flag.f_d_06_called && origin == \'clerk\'', text: '等着签第二个名字的，是你姐姐苏尼塔{?flag.heir_suneta:，这个国家现在归她管|}。她听见这三个字，把笔折成了两截。她从前要嫁的那个人，就叫塞利姆。' },
      { if: 'flag.f_d_06_called && origin != \'clerk\' && flag.heir_suneta', text: '等着签第二个名字的，是如今管着这个国家的苏尼塔。她拿那只没有残废的左手把笔折成两截，扔在了你脚边。' },
      { if: 'flag.f_d_06_called && origin == \'convert\'', text: '你祖母黛瓦坐在第一排，正哼着她新编的歌，唱的是你当年当着统帅啃羊骨头。唱到这里，她停住了：“往下怎么唱，你说。”' },
      { if: 'flag.f_d_06_called && !flag.sahrek_dead', text: '沙雷克从人堆里走出来{?flag.heir_sahrek:，他现在管着这个国家|}，挨着新兵跪下，把自己的脖子也放到了木桩上。' },
      { if: 'flag.f_d_06_called && !flag.sahrek_dead', speaker: '沙雷克', text: '上一个塞利姆是我捂死的。今天要砍，先砍我。' },
      { if: 'flag.f_d_06_called', text: '军法官在旁边小声提醒你：“统帅，这条老规矩护了军团一百年。今天开了口子，明天上阵，人人都敢往回跑。”' },
      { if: 'flag.f_d_06_called', text: '他说的也是真的。纸在你手里，风吹得它直响。' }
    ],
    first: [{ if: 'flag.f_d_05_held', then: ['date 1563年，从秋天到冬天'] }],
    choices: [
      {
        text: '自己从头再念一遍，念一个，替他答一声到',
        if: '!flag.f_d_06_called',
        effects: ['flag f_d_06_called'],
        result: [
          '你把名册接过来，从第一个名字重新念。',
          { speaker: '你', text: '埃兰多。……到。' },
          '死人营跟着喊了一声到，接着是全营。三千个名字，三千声，一直喊到太阳升过屋顶。你念到最后一个，嗓子里只剩气了，有五万个人替你把那一声喊完。'
        ],
        goto: 'f_d_06'
      },
      {
        text: '不点了。吹开饭号，给他们一人盛一碗粥',
        if: '!flag.f_d_06_called',
        effects: ['flag f_d_06_called'],
        result: [
          { speaker: '你', text: '吹开饭号。先给他们盛。' },
          '三长一短。三千碗粥摆在三千个铺位前面，冒着热气。五万人端着自己的碗站在门外，谁都没有先动筷子。',
          '圣羊挤进去，把埃兰多那碗舔了个干净。有个新兵没忍住，笑了一声，接着就哭了。你端起碗，站在门口，喝了第一口。'
        ],
        goto: 'f_d_06'
      },
      {
        text: '把军令撕了：这一张作废，下令的人是我',
        if: 'flag.f_d_06_called',
        effects: ['flag f_d_06_tore'],
        result: [
          { if: 'is.god', text: '你动一下手指头，这张纸就能烧成灰。你没有动。你要让五万人都看见，是谁拿手把它撕了的。' },
          '你把军令撕成了两半。',
          { speaker: '你', text: '军令作废。下令的人，{pc}。明天上阵，谁要是往回跑，跑到我这里来，我问问他为什么。' },
          '军法官张着嘴，手里的笔掉在了雪里。五万人愣了一下，有人先敲了一下盾牌，接着敲成一片。'
        ],
        goto: 'end_duty'
      },
      {
        text: '念完它。再问全军：谁来签第二个名字？',
        if: 'flag.f_d_06_called',
        effects: ['flag f_d_06_read', 'rep legion +1'],
        result: [
          { speaker: '你', text: '塞利姆。即刻处死。下令的人，{pc}。' },
          '新兵闭上了眼睛。你把每一个字都念完了，把笔举了起来。',
          { if: 'flag.layena_table || flag.layena_love', text: '莱耶娜的爪子已经扣住了新兵的肩膀。她看见你手里的笔，没有飞。' },
          { speaker: '你', text: '军规改过了，还要一个人签字。谁觉得他该死，上来签。' },
          '笔在你手里举了很久，雪落了一层。五万人里没有一个往前走。军法官看看左边，看看右边，把两只手背到了身后。',
          { speaker: '军法官', text: '……没有人签。这张纸，不作数。' }
        ],
        goto: 'end_duty'
      },
      {
        text: '不念了，走下去问新兵：你为什么往回走？',
        if: 'flag.f_d_06_called',
        effects: ['flag f_d_06_asked', 'rep commons +1'],
        result: [
          '你走下台子，在他面前蹲了下来。五万人伸长了脖子。',
          { speaker: '你', text: '全营往东，你往西。你想跑？' },
          { speaker: '新兵', text: '没有！我听见喊右，我就往右了……大人，哪边是右？' },
          '第一排有人笑出了声。你站起来，把军令递给军法官，叫他当着五万人把罪名念完，再自己把它撕了。军法官撕得很小心，撕完了，把碎纸揣进怀里。'
        ],
        goto: 'end_duty'
      }
    ]
  },

  end_duty: {
    id: 'end_duty',
    title: '没有醒来的三千人',
    art: 'ev_high_temple_in_distance',
    loc: '雄流城，校场',
    date: '1563年冬',
    text: [
      { if: 'flag.f_d_06_read', text: '军令上只有你一个人的名字，风一吹，掉在了雪里。圣羊塞利姆听见有人叫它，挤过来，把那张纸嚼着吃了。' },
      { if: '!flag.f_d_06_read', text: '碎纸片落在雪里。圣羊塞利姆听见有人叫它，挤过来，捡了一片，嚼着吃了。' },
      '笑声从第一排一直滚到最后一排。行刑官把刀往雪里一插，笑着笑着，拿袖子去擦眼睛。',
      '新兵还跪在那里，不知道自己能不能起来。你低下头，看见了他的靴子。左脚的穿在右脚上，右脚的穿在左脚上。',
      { if: 'flag.jahid_waits', text: '贾希德铺位前面那双靴子，也是这么摆反的。' },
      { speaker: '你', text: '靴子谁教你穿的？' },
      { speaker: '新兵', text: '没有人教。我第一次穿靴子。' },
      { if: 'flag.f_d_06_read', text: '你伸手去拽他的靴子，他吓得往后一缩。刚才念他该死的，就是你。你把手停在半空，等他自己把脚伸过来。等了很久，他伸过来了。' },
      '你蹲在雪地里，把他的两只靴子拽下来，左右换过来，再一只一只替他穿上。{?race == \'centaur\':你四条腿跪在雪里，比他还高一头，全营都看着。|}',
      { if: 'origin == \'book\'', text: '你一边穿一边问他，吃饭了没有。你爹临死以前，问的就是你这一句。' },
      '第二天一早，书记官照例点名。{?flag.f_d_05_held:秋天|春天}那三千个名字，没有一个人应。今天他念到塞利姆，雪地里有人扯着嗓子喊了一声。',
      { speaker: '新兵', text: '到！' }
    ],
    enter: ['flag fin_never_woke'],
    ending: 'never_woke'
  }
};
