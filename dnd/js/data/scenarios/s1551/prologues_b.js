export const SCENES = {
  p_clerk_05: {
    id: 'p_clerk_05',
    title: '亲启',
    loc: '军团大营，书信房',
    date: '1551年3月，第二天将近正午',
    text: ['（待写）'],
    choices: [
      {
        text: '大声说：这是告状信，告的就是贾希德',
        check: { skill: 'deception', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_clerk_06' },
        fail: { text: ['（待写）'], goto: 'p_clerk_06' }
      },
      {
        text: '背出他自己立的军法：私拆先知的信，斩',
        check: { skill: 'religion', dc: 12, alt: ['history'] },
        ok: { text: ['（待写）'], goto: 'p_clerk_06' },
        fail: { text: ['（待写）'], goto: 'p_clerk_06' }
      },
      { text: '不看信，只盯着先知藏在袖子里的右手', result: ['（待写）'], goto: 'p_clerk_06' },
      { text: '说：拆吧', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'p_clerk_06' }
    ]
  },

  p_clerk_06: {
    id: 'p_clerk_06',
    title: '没药味',
    loc: '塞利姆的帐篷',
    date: '1551年3月，后半夜',
    text: ['（待写）'],
    choices: [
      { text: '塞利姆问手指藏在哪里，骗他说扔了', once: true, effects: ['flag selim_lied'], result: ['（待写）'] },
      {
        text: '憋住气，装死',
        check: { abil: 'con', save: true, dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_clerk_07' },
        fail: { text: ['（待写）'], goto: 'p_clerk_07' }
      },
      {
        text: '不挣扎，摸清这只手长什么样',
        tag: '出身',
        if: 'origin == \'clerk\'',
        check: { skill: 'investigation', dc: 11 },
        ok: { text: ['（待写）'], effects: ['flag p_clerk_06_pen'], goto: 'p_clerk_07' },
        fail: { text: ['（待写）'], goto: 'p_clerk_07' }
      },
      { text: '掰他的手，咬他，踢翻铺板', effects: ['hp -4', 'flag p_06_guards'], result: ['（待写）'], goto: 'p_clerk_07' },
      { text: '睁开眼看着他', tag: '神', if: 'is.god', effects: ['flag selim_promise'], result: ['（待写）'], goto: 'p_clerk_07' }
    ]
  },

  p_clerk_07: {
    id: 'p_clerk_07',
    title: '两个坑',
    loc: '营外的坟地',
    date: '1551年3月，天亮前',
    text: ['（待写）'],
    first: ['level 2', 'quest q_clerk stage 2'],
    choices: [
      {
        text: '憋住，一动不动',
        check: { abil: 'con', save: true, dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' }
      },
      { text: '裹着白布直挺挺地坐起来', effects: ['flag selim_dice', 'item +s1551_dice', 'flag p_clerk_07_ghost'], result: ['（待写）'], goto: 'a1_01' },
      {
        text: '抽出塞利姆手里那张单子，塞进姐姐袖子',
        effects: ['flag selim_dice', 'item +s1551_dice', 'rep commons +1', 'flag p_clerk_07_list'],
        result: ['（待写）'],
        goto: 'a1_01'
      },
      {
        text: '掀开布，抓起姐姐的手往山上跑',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' }
      }
    ]
  },

  p_convert_01: {
    id: 'p_convert_01',
    title: '量牙',
    chapter: '序章 · 他咽下太阳',
    art: 'ev_centaur_campfire',
    loc: '西境归信者聚落',
    date: '1551年2月底',
    text: ['（待写）'],
    first: ['quest q_convert start'],
    choices: [
      { text: '张开嘴让他拔，眼睛盯着他，一声不出', effects: ['hp -3'], result: ['（待写）'], goto: 'p_convert_02' },
      {
        text: '一口咬断他的铁钳',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'p_convert_02' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'p_convert_02' }
      },
      { text: '把弟弟推回去：他那颗算我的，拔两颗', effects: ['hp -5', 'flag p_convert_01_brother'], result: ['（待写）'], goto: 'p_convert_02' },
      { text: '夺过铁钳夹住他的鼻子：一指零两分，超了', effects: ['rep faithful -1'], result: ['（待写）'], goto: 'p_convert_02' }
    ]
  },

  p_convert_02: {
    id: 'p_convert_02',
    title: '太阳在肚子里喊疼',
    loc: '你家里',
    date: '1551年2月底，夜',
    text: ['（待写）'],
    choices: [
      {
        text: '顶住门，让祖母把这一句教完',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_convert_03' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'p_convert_03' }
      },
      { text: '冲到门口：歌是我唱的，抓我！', effects: ['hp -3'], result: ['（待写）'], goto: 'p_convert_03' },
      { text: '问祖母：为了一支歌，值得吗？', result: ['（待写）'], goto: 'p_convert_03' },
      { text: '当着兵的面，接着往下唱第二句', effects: ['rep faithful -1', 'rep commons +1'], result: ['（待写）'], goto: 'p_convert_03' }
    ]
  },

  p_convert_03: {
    id: 'p_convert_03',
    title: '劫囚车',
    loc: '聚落外的夜路',
    date: '1551年2月底，夜',
    text: ['（待写）'],
    choices: [
      {
        text: '跳起来砍押车兵',
        result: ['（待写）'],
        combat: {
          title: '劫囚车',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', n: 2, name: '押车兵' }],
          specials: [
            {
              id: 'loose_mule',
              name: '叫塞利姆松开骡子',
              desc: '让赶车的塞利姆放开那头踢人的骡子',
              check: { skill: 'animal', alt: ['persuasion'], dc: 11 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_convert_04' },
          lose: { text: ['（待写）'], goto: 'p_convert_04' }
        }
      },
      {
        text: '装死，等两个兵弯腰来抬你',
        check: { skill: 'deception', dc: 11 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '劫囚车',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_street_thug', name: '押车兵' }],
            specials: [
              {
                id: 'loose_mule',
                name: '叫塞利姆松开骡子',
                desc: '让赶车的塞利姆放开那头踢人的骡子',
                check: { skill: 'animal', alt: ['persuasion'], dc: 11 },
                success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning' },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_convert_04' },
            lose: { text: ['（待写）'], goto: 'p_convert_04' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '劫囚车',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_street_thug', n: 2, name: '押车兵' }],
            specials: [
              {
                id: 'loose_mule',
                name: '叫塞利姆松开骡子',
                desc: '让赶车的塞利姆放开那头踢人的骡子',
                check: { skill: 'animal', alt: ['persuasion'], dc: 11 },
                success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning' },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_convert_04' },
            lose: { text: ['（待写）'], goto: 'p_convert_04' }
          }
        }
      },
      { text: '把身上的钱全撒在路上，趁他们捡钱跟祖母说话', effects: ['gold -20'], result: ['（待写）'], goto: 'p_convert_04' },
      { text: '钻进囚车把自己锁在里面：要去一起去', result: ['（待写）'], goto: 'p_convert_04' }
    ]
  },

  p_convert_04: {
    id: 'p_convert_04',
    title: '祖宗的肚子',
    art: 'ev_genie_ruins',
    loc: '共市东边的山沟',
    date: '1551年3月，夜',
    text: ['（待写）'],
    choices: [
      { text: '掰下死人的食指，塞进啃了一半的羊腿骨里', effects: ['flag has_finger', 'item +s1551_finger'], result: ['（待写）'], goto: 'p_convert_05' },
      { text: '先给祖宗磕一个头，再动手', effects: ['flag has_finger', 'item +s1551_finger', 'flag p_convert_04_lash'], result: ['（待写）'], goto: 'p_convert_05' },
      { text: '推塞利姆快跑', effects: ['flag has_finger', 'item +s1551_finger'], result: ['（待写）'], goto: 'p_convert_05' },
      {
        text: '冲着沟沿喊：他没有输！',
        effects: ['flag has_finger', 'item +s1551_finger', 'rep faithful -1', 'rep commons +1'],
        result: ['（待写）'],
        goto: 'p_convert_05'
      }
    ]
  },

  p_convert_05: {
    id: 'p_convert_05',
    title: '当着他的面嚼骨头',
    loc: '沟底',
    date: '1551年3月，夜',
    text: ['（待写）'],
    choices: [
      { text: '塞利姆问真嚼了吗，骗他说嚼了', once: true, effects: ['flag selim_lied'], result: ['（待写）'] },
      { text: '递给贾希德一根羊骨：吃饭要让客', result: ['（待写）'], goto: 'p_convert_06' },
      { text: '呸一口碎骨在他靴子上', effects: ['rep legion -1'], result: ['（待写）'], goto: 'p_convert_06' },
      {
        text: '张大嘴让他看：您慢慢找',
        check: { skill: 'deception', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_convert_06' },
        fail: { text: ['（待写）'], goto: 'p_convert_06' }
      },
      { text: '嚼碎手指咽下去，再从贾希德耳朵后面摸出来', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'p_convert_06' }
    ]
  },

  p_convert_06: {
    id: 'p_convert_06',
    title: '没药味',
    loc: '塞利姆的帐篷',
    date: '1551年3月，第二天后半夜',
    text: ['（待写）'],
    choices: [
      { text: '用豺狼话答他：我还没吃饱', result: ['（待写）'], goto: 'p_convert_07' },
      {
        text: '装死，听他把词念完',
        check: { abil: 'con', save: true, dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_convert_07' },
        fail: { text: ['（待写）'], goto: 'p_convert_07' }
      },
      { text: '咬住他的手不放', effects: ['hp -4', 'flag p_convert_06_bite'], result: ['（待写）'], goto: 'p_convert_07' },
      { text: '睁开眼看着他', tag: '神', if: 'is.god', effects: ['flag selim_promise'], result: ['（待写）'], goto: 'p_convert_07' }
    ]
  },

  p_convert_07: {
    id: 'p_convert_07',
    title: '两个坑',
    loc: '营外的坟地',
    date: '1551年3月，天亮前',
    text: ['（待写）'],
    first: ['level 2', 'quest q_convert stage 2'],
    choices: [
      { text: '自己挖土，把塞利姆埋了，走回营场', effects: ['flag selim_dice', 'item +s1551_dice'], result: ['（待写）'], goto: 'a1_01' },
      { text: '在坟前用豺狼话替他念送葬的词', effects: ['flag selim_dice', 'item +s1551_dice', 'rep commons +1'], result: ['（待写）'], goto: 'a1_01' },
      {
        text: '冲进大营去抢祖母',
        check: { skill: 'stealth', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice', 'flag p_convert_07_heard'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' }
      },
      { text: '往山上跑', effects: ['flag selim_dice', 'item +s1551_dice'], result: ['（待写）'], goto: 'a1_01' }
    ]
  }
};
