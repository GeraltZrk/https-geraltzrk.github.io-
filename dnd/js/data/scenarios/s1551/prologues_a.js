export const SCENES = {
  p_book_01: {
    id: 'p_book_01',
    title: '肚子里有个人',
    chapter: '序章 · 肚子里有个人',
    art: 'ev_genie_ruins',
    loc: '共市东边的山沟',
    date: '1551年3月，夜',
    text: ['（待写）'],
    first: ['quest q_book start'],
    choices: [
      { text: '掰下死人的食指含进嘴里，抬头喊：空的，就是骨头！', effects: ['flag has_finger', 'item +s1551_finger'], result: ['（待写）'], goto: 'p_book_02' },
      { text: '推塞利姆一把：跑！', effects: ['flag has_finger', 'item +s1551_finger', 'flag p_book_01_lash'], result: ['（待写）'], goto: 'p_book_02' },
      {
        text: '抢过油灯，把车点着',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag has_finger', 'item +s1551_finger'], goto: 'p_book_02' },
        fail: { text: ['（待写）'], effects: ['flag has_finger', 'item +s1551_finger', 'hp -3'], goto: 'p_book_02' }
      },
      { text: '冲着沟沿喊：车里有个死人，戴着先知的戒指！', effects: ['flag has_finger', 'item +s1551_finger', 'rep legion -1'], result: ['（待写）'], goto: 'p_book_02' }
    ]
  },

  p_book_02: {
    id: 'p_book_02',
    title: '把手张开',
    loc: '沟底',
    date: '1551年3月，夜',
    text: ['（待写）'],
    choices: [
      { text: '偏过头张开嘴，只让先知看见那根骨头', result: ['（待写）'], goto: 'p_book_03' },
      {
        text: '把骨头顶到牙床后面，张嘴让贾希德摸',
        check: { abil: 'con', save: true, dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_book_03' },
        fail: { text: ['（待写）'], goto: 'p_book_03' }
      },
      { text: '咬破舌头喷贾希德一脸血，扑过去抱住先知的腿', effects: ['hp -3'], result: ['（待写）'], goto: 'p_book_03' },
      { text: '合上嘴，指着先知：要搜，先搜他的手！', result: ['（待写）'], goto: 'p_book_03' },
      { text: '张大嘴，把骨头托在舌头上给贾希德看', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'p_book_03' }
    ]
  },

  p_book_03: {
    id: 'p_book_03',
    title: '父亲缝进封皮的那句话',
    loc: '你和塞利姆的帐篷',
    date: '1551年3月，后半夜',
    text: ['（待写）'],
    choices: [
      { text: '拆开经书封皮，把父亲写的那句话念给塞利姆听', result: ['（待写）'], goto: 'p_book_04' },
      {
        text: '一拳把他打倒，抢下那枚戒指',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_book_04' },
        fail: { text: ['（待写）'], effects: ['gold -10'], goto: 'p_book_04' }
      },
      { text: '掏出三十个金币：戒指我买', effects: ['gold -10'], result: ['（待写）'], goto: 'p_book_04' },
      { text: '骗他说戒指是铜的，外面镀了一层', effects: ['flag selim_lied'], result: ['（待写）'], goto: 'p_book_04' }
    ]
  },

  p_book_04: {
    id: 'p_book_04',
    title: '喊十遍',
    loc: '军团营场',
    date: '1551年3月，清早',
    text: ['（待写）'],
    choices: [
      {
        text: '说书皮上的血是我弟弟的，难产，我娘那天也走了',
        check: { skill: 'deception', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_book_05' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '把父亲的书抢回来',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_street_thug', n: 2, name: '泽隆达尔的亲兵' }],
            specials: [
              {
                id: 'kick_pot',
                name: '踢翻粥锅',
                desc: '把滚烫的粥锅踢到亲兵脚下',
                check: { skill: 'athletics', dc: 12 },
                success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { effects: ['flag p_book_04_won'], text: ['（待写）'], goto: 'p_book_05' },
            lose: { text: ['（待写）'], goto: 'p_book_05' }
          }
        }
      },
      { text: '把剩下七遍喊完，换回封皮', effects: ['hp -2'], result: ['（待写）'], goto: 'p_book_05' },
      {
        text: '喊到第九遍改口：达里安没有抄错！',
        result: ['（待写）'],
        combat: {
          title: '把父亲的书抢回来',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', n: 2, name: '泽隆达尔的亲兵' }],
          specials: [
            {
              id: 'kick_pot',
              name: '踢翻粥锅',
              desc: '把滚烫的粥锅踢到亲兵脚下',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag p_book_04_won'], text: ['（待写）'], goto: 'p_book_05' },
          lose: { text: ['（待写）'], goto: 'p_book_05' }
        }
      },
      {
        text: '一声不喊，动手抢书',
        result: ['（待写）'],
        combat: {
          title: '把父亲的书抢回来',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', n: 2, name: '泽隆达尔的亲兵' }],
          specials: [
            {
              id: 'kick_pot',
              name: '踢翻粥锅',
              desc: '把滚烫的粥锅踢到亲兵脚下',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['flag p_book_04_won'], text: ['（待写）'], goto: 'p_book_05' },
          lose: { text: ['（待写）'], goto: 'p_book_05' }
        }
      }
    ]
  },

  p_book_05: {
    id: 'p_book_05',
    title: '从来没赢过的骰子',
    loc: '营门口',
    date: '1551年3月，夜',
    text: ['（待写）'],
    choices: [
      { text: '拽住塞利姆的腰带往回拖：没有人会输给你！', result: ['（待写）'], goto: 'p_book_06' },
      {
        text: '掰开什长的手，把骰子亮给他手下看',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_book_06' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'p_book_06' }
      },
      { text: '搂着什长的脖子往外走：您送送我们！', result: ['（待写）'], goto: 'p_book_06' },
      { text: '站到火把下面引开弓手，叫塞利姆去钻狗洞', effects: ['flag p_book_05_stayed'], result: ['（待写）'], goto: 'p_book_06' }
    ]
  },

  p_book_06: {
    id: 'p_book_06',
    title: '没药味',
    loc: '你和塞利姆的帐篷',
    date: '1551年3月，后半夜',
    text: ['（待写）'],
    choices: [
      {
        text: '憋住气，装死',
        check: { abil: 'con', save: true, dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_book_07' },
        fail: { text: ['（待写）'], goto: 'p_book_07' }
      },
      { text: '抓住他的手，往死里抓', effects: ['hp -4'], result: ['（待写）'], goto: 'p_book_07' },
      { text: '隔着布喊救命', effects: ['flag p_06_guards'], result: ['（待写）'], goto: 'p_book_07' },
      { text: '睁开眼看着他', tag: '神', if: 'is.god', effects: ['flag selim_promise'], result: ['（待写）'], goto: 'p_book_07' }
    ]
  },

  p_book_07: {
    id: 'p_book_07',
    title: '两个坑',
    loc: '营外的坟地',
    date: '1551年3月，天亮前',
    text: ['（待写）'],
    first: ['level 2', 'quest q_book stage 2'],
    choices: [
      { text: '亲手埋了塞利姆，拿走他的骰子，走回营场去', effects: ['flag selim_dice', 'item +s1551_dice'], result: ['（待写）'], goto: 'a1_01' },
      {
        text: '往山上跑',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag selim_dice', 'item +s1551_dice'], goto: 'a1_01' }
      },
      { text: '躺进自己那个坑：埋吧，天黑我再爬出来', effects: ['flag selim_dice', 'item +s1551_dice'], result: ['（待写）'], goto: 'a1_01' },
      { text: '在坟前发誓：我找到是谁，让他自己说出来', effects: ['flag selim_dice', 'item +s1551_dice', 'rep commons +1'], result: ['（待写）'], goto: 'a1_01' }
    ]
  },

  p_clerk_01: {
    id: 'p_clerk_01',
    title: '贼',
    chapter: '序章 · 一只没有纹路的手',
    art: 'ev_raj_settings',
    loc: '雄流城西市',
    date: '1551年2月',
    text: ['（待写）'],
    first: ['quest q_clerk start'],
    choices: [
      { text: '把收据举过头顶给全街看：三百个饿死鬼，一只手！', effects: ['rep commons +1'], result: ['（待写）'], goto: 'p_clerk_02' },
      { text: '一口咬住那罗延的手', effects: ['hp -4'], result: ['（待写）'], goto: 'p_clerk_02' },
      {
        text: '装作求饶，哄他说出项圈钥匙在哪里',
        check: { skill: 'deception', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_clerk_01_sold'], goto: 'p_clerk_02' },
        fail: { text: ['（待写）'], goto: 'p_clerk_02' }
      },
      {
        text: '夺过锁头砸他的脸',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], goto: 'p_clerk_02' },
        fail: { text: ['（待写）'], goto: 'p_clerk_02' }
      }
    ]
  },

  p_clerk_02: {
    id: 'p_clerk_02',
    title: '左手写的信',
    loc: '西境驿道',
    date: '1551年2月',
    text: ['（待写）'],
    choices: [
      {
        text: '跳下车，跟他们打',
        result: ['（待写）'],
        combat: {
          title: '驿道上的棍子',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', n: 2, name: '那罗延雇的打手' }],
          specials: [
            {
              id: 'kamala_says',
              name: '听女医的',
              desc: '车顶上的女医喊：打他左边肋骨，断过的！',
              check: { skill: 'medicine', dc: 11 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_clerk_03' },
          lose: { text: ['（待写）'], goto: 'p_clerk_03' }
        }
      },
      {
        text: '拿脖子上的铁项圈接他的棍子',
        effects: ['hp -2'],
        result: ['（待写）'],
        combat: {
          title: '驿道上的棍子',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_street_thug', name: '那罗延雇的打手' }],
          specials: [
            {
              id: 'kamala_says',
              name: '听女医的',
              desc: '车顶上的女医喊：打他左边肋骨，断过的！',
              check: { skill: 'medicine', dc: 11 },
              success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_clerk_03' },
          lose: { text: ['（待写）'], goto: 'p_clerk_03' }
        }
      },
      { text: '把收据抛进风里，让他们去追', effects: ['rep commons -1'], result: ['（待写）'], goto: 'p_clerk_03' },
      {
        text: '抓住棍子问他：你手上这个疤是那罗延烫的吧',
        check: { skill: 'insight', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_clerk_03' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '驿道上的棍子',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_street_thug', n: 2, name: '那罗延雇的打手' }],
            specials: [
              {
                id: 'kamala_says',
                name: '听女医的',
                desc: '车顶上的女医喊：打他左边肋骨，断过的！',
                check: { skill: 'medicine', dc: 11 },
                success: { text: '（待写）', dmgAll: '2d6', type: 'bludgeoning' },
                fail: { text: '（待写）' }
              }
            ],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_clerk_03' },
            lose: { text: ['（待写）'], goto: 'p_clerk_03' }
          }
        }
      }
    ]
  },

  p_clerk_03: {
    id: 'p_clerk_03',
    title: '姐夫',
    loc: '贾达尔军营，伙房',
    date: '1551年3月',
    text: ['（待写）'],
    choices: [
      {
        text: '掀开帘子闯进去看姐姐的手',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_clerk_04' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'p_clerk_04' }
      },
      { text: '把带血的手套从帘子下面塞进去：谁砸的？', result: ['（待写）'], goto: 'p_clerk_04' },
      { text: '让塞利姆当场求婚', result: ['（待写）'], goto: 'p_clerk_04' },
      { text: '叫塞利姆背上她，现在就走', effects: ['flag p_clerk_03_fake'], result: ['（待写）'], goto: 'p_clerk_04' }
    ]
  },

  p_clerk_04: {
    id: 'p_clerk_04',
    title: '沟底',
    art: 'ev_genie_ruins',
    loc: '共市东边的山沟',
    date: '1551年3月，夜',
    text: ['（待写）'],
    choices: [
      { text: '掰下食指封进蜡信，收信人写：苏雷尔使者亲启', effects: ['flag has_finger', 'item +s1551_finger'], result: ['（待写）'], goto: 'p_clerk_05' },
      { text: '先按下死人的掌纹，再掰手指', effects: ['flag has_finger', 'item +s1551_finger', 'flag p_clerk_04_prints'], result: ['（待写）'], goto: 'p_clerk_05' },
      { text: '推塞利姆快跑', effects: ['flag has_finger', 'item +s1551_finger'], result: ['（待写）'], goto: 'p_clerk_05' },
      { text: '举起死人的手喊：大人，您认哪一只右手？', effects: ['flag has_finger', 'item +s1551_finger', 'rep legion -1'], result: ['（待写）'], goto: 'p_clerk_05' }
    ]
  }
};
