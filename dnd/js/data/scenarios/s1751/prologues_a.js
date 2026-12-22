export const SCENES = {
  p_keeper_01: {
    id: 'p_keeper_01',
    title: '哭丧',
    chapter: '序章 · 账上的死人',
    art: 'ev_priest_phantom',
    loc: '天楼高庙地下，石龙前',
    date: '1750年12月12日夜',
    first: ['codex s1751_wards', 'codex s1751_tianlou'],
    text: ['（待写）'],
    choices: [
      { text: '走到灯下报名字：我叫{pc}，我活着', effects: ['hp -3'], result: ['（待写）'], goto: 'p_keeper_02' },
      {
        text: '扑上去抢他的名册',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_keeper_02' },
        fail: { text: ['（待写）'], effects: ['hp -2'], goto: 'p_keeper_02' }
      },
      {
        text: '顺着师父的话说：对，我是阿照',
        check: { skill: 'deception', dc: 11 },
        ok: { text: ['（待写）'], effects: ['flag p_said_azhao'], goto: 'p_keeper_02' },
        fail: { text: ['（待写）'], effects: ['flag p_said_azhao'], goto: 'p_keeper_02' }
      },
      { text: '抡起灯砸翻火盆，摸黑就跑', result: ['（待写）'], goto: 'p_keeper_02' }
    ]
  },

  p_keeper_02: {
    id: 'p_keeper_02',
    title: '抱缸的大个子',
    art: 'ev_the_covenant',
    loc: '地下庙道',
    date: '1750年12月12日夜',
    first: ['codex s1751_horned_ogres'],
    text: ['（待写）'],
    choices: [
      {
        text: '抄起铁灯架，回头打',
        if: 'flag.p_said_azhao',
        result: ['（待写）'],
        combat: {
          title: '追你的庙丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', name: '庙丁', hpMult: 0.7 }],
          specials: [
            {
              id: 'lamp_rack',
              name: '拽倒灯架',
              desc: '把一排铁灯架拽下来砸他们',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '1d6', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag p_glove'], text: ['（待写）'], goto: 'p_keeper_03' },
          lose: { effects: ['flag p_glove', 'hp -3'], text: ['（待写）'], goto: 'p_keeper_03' }
        }
      },
      {
        text: '抄起铁灯架，回头打',
        if: '!flag.p_said_azhao',
        result: ['（待写）'],
        combat: {
          title: '追你的庙丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁', hpMult: 0.7 }],
          specials: [
            {
              id: 'lamp_rack',
              name: '拽倒灯架',
              desc: '把一排铁灯架拽下来砸他们',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '1d6', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag p_glove'], text: ['（待写）'], goto: 'p_keeper_03' },
          lose: { effects: ['flag p_glove', 'hp -3'], text: ['（待写）'], goto: 'p_keeper_03' }
        }
      },
      {
        text: '拍着门问师弟：你掉进河里那年，谁捞的你',
        check: { skill: 'persuasion', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_glove'], goto: 'p_keeper_03' },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '追你的庙丁',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁', hpMult: 0.7 }],
            specials: [
              {
                id: 'lamp_rack',
                name: '拽倒灯架',
                desc: '把一排铁灯架拽下来砸他们',
                check: { skill: 'athletics', dc: 12 },
                success: { text: '（待写）', dmgAll: '1d6', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag p_glove'], text: ['（待写）'], goto: 'p_keeper_03' },
            lose: { effects: ['flag p_glove', 'hp -3'], text: ['（待写）'], goto: 'p_keeper_03' }
          }
        }
      },
      {
        text: '钻进灶屋，让管灶的许妈妈藏住我',
        result: ['（待写）'],
        combat: {
          title: '追你的庙丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', name: '庙丁', hpMult: 0.7 }],
          specials: [
            {
              id: 'lamp_rack',
              name: '拽倒灯架',
              desc: '把一排铁灯架拽下来砸他们',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', dmgAll: '1d6', type: 'fire' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['flag p_glove'], text: ['（待写）'], goto: 'p_keeper_03' },
          lose: { effects: ['flag p_glove', 'hp -3'], text: ['（待写）'], goto: 'p_keeper_03' }
        }
      },
      {
        text: '踢翻灯油桶，把台阶点着',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_glove'], goto: 'p_keeper_03' },
        fail: {
          text: ['（待写）'],
          effects: ['hp -3'],
          combat: {
            title: '追你的庙丁',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁', hpMult: 0.7 }],
            specials: [
              {
                id: 'lamp_rack',
                name: '拽倒灯架',
                desc: '把一排铁灯架拽下来砸他们',
                check: { skill: 'athletics', dc: 12 },
                success: { text: '（待写）', dmgAll: '1d6', type: 'fire' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { effects: ['flag p_glove'], text: ['（待写）'], goto: 'p_keeper_03' },
            lose: { effects: ['flag p_glove', 'hp -3'], text: ['（待写）'], goto: 'p_keeper_03' }
          }
        }
      }
    ]
  },

  p_keeper_03: {
    id: 'p_keeper_03',
    title: '封缸',
    art: 'load_12',
    loc: '高庙下面的烟河码头',
    date: '1750年12月12日夜',
    text: ['（待写）'],
    choices: [
      { text: '一口咬住师父伸进来的手指', if: '!flag.t_sealed', effects: ['flag t_sealed'], result: ['（待写）'], goto: 'p_keeper_03' },
      { text: '问他：阿照的名字为什么刻在我下面', if: '!flag.t_sealed', effects: ['flag t_sealed'], result: ['（待写）'], goto: 'p_keeper_03' },
      { text: '冲希纳加喊：松手，把我放出去！', if: '!flag.t_sealed', effects: ['flag t_sealed'], result: ['（待写）'], goto: 'p_keeper_03' },
      { text: '骂陆承礼：你算错了账，拿我填！', if: '!flag.t_sealed', effects: ['flag t_sealed'], result: ['（待写）'], goto: 'p_keeper_03' },
      { text: '让他们封', tag: '神', if: '!flag.t_sealed && is.god', effects: ['flag t_sealed'], result: ['（待写）'], goto: 'p_keeper_03' },
      { text: '拿指节敲回去，两长一短', if: 'flag.t_sealed', effects: ['flag p_knocked_back'], result: ['（待写）'], goto: 'p_keeper_04' },
      { text: '捂住嘴，屏住气听', if: 'flag.t_sealed', result: ['（待写）'], goto: 'p_keeper_04' }
    ]
  },

  p_keeper_04: {
    id: 'p_keeper_04',
    title: '河底有人托缸',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '烟河河底',
    date: '1750年12月12日夜',
    first: ['codex s1751_blue_mist'],
    text: ['（待写）'],
    choices: [
      { text: '点着灯油，隔着裂缝烧它', effects: ['hp -3', 'unflag p_spared_mist', 'flag p_shot_mist'], result: ['（待写）'], goto: 'p_keeper_05' },
      { text: '敲两长一短，问它是谁', effects: ['unflag p_shot_mist', 'flag p_spared_mist'], result: ['（待写）'], goto: 'p_keeper_05' },
      {
        text: '拿肩膀撞缸盖，自己出去',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], effects: ['unflag p_shot_mist', 'flag p_spared_mist'], goto: 'p_keeper_05' },
        fail: { text: ['（待写）'], effects: ['hp -3', 'unflag p_shot_mist', 'flag p_spared_mist'], goto: 'p_keeper_05' }
      },
      { text: '抠开封泥，把手伸出去摸它', effects: ['hp -1', 'unflag p_shot_mist', 'flag p_spared_mist'], result: ['（待写）'], goto: 'p_keeper_05' }
    ]
  },

  p_keeper_05: {
    id: 'p_keeper_05',
    title: '一拳',
    art: 'ev_dark_forest',
    loc: '下游河滩',
    date: '1750年12月13日天亮前',
    first: ['rest short'],
    text: ['（待写）'],
    choices: [
      {
        text: '和师父背靠背，守住河滩',
        result: ['（待写）'],
        combat: {
          title: '下游河滩',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
          allies: [{ id: 's1751_cen_ally', name: '岑九' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_keeper_06' },
          lose: { effects: ['hp -2'], text: ['（待写）'], goto: 'p_keeper_06' }
        }
      },
      {
        text: '冲领头的喊：你欠我五十钱，还了再杀！',
        check: { skill: 'persuasion', dc: 11 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '下游河滩',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_keeper_06' },
            lose: { effects: ['hp -2'], text: ['（待写）'], goto: 'p_keeper_06' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -3'],
          combat: {
            title: '下游河滩',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_keeper_06' },
            lose: { effects: ['hp -2'], text: ['（待写）'], goto: 'p_keeper_06' }
          }
        }
      },
      {
        text: '抓住师父的手：你怎么不流血',
        effects: ['hp -2'],
        result: ['（待写）'],
        combat: {
          title: '下游河滩',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
          allies: [{ id: 's1751_cen_ally', name: '岑九' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_keeper_06' },
          lose: { effects: ['hp -2'], text: ['（待写）'], goto: 'p_keeper_06' }
        }
      },
      { text: '朝河里拍两长一短', if: 'flag.p_spared_mist', result: ['（待写）'], goto: 'p_keeper_06' }
    ]
  },

  p_keeper_06: {
    id: 'p_keeper_06',
    title: '三十六封信',
    art: 'ev_adventurers_estate',
    loc: '岑九的屋子',
    date: '1750年12月13日清晨',
    first: ['flag p_wedding_dress', 'quest q_keeper start'],
    text: ['（待写）'],
    choices: [
      { text: '抢信：这是唯一能对质的东西', effects: ['flag p_took_letters'], result: ['（待写）'], goto: 'p_keeper_07' },
      { text: '抢卖身契：我的命得在我自己手里', effects: ['flag p_took_deed', 'item +s1751_deed'], result: ['（待写）'], goto: 'p_keeper_07' },
      { text: '抢师父的刻刀：石头上的字是拿它刻的', effects: ['flag p_took_burin'], result: ['（待写）'], goto: 'p_keeper_07' },
      { text: '信和契都要，多留三下', effects: ['flag p_took_letters', 'flag p_took_deed', 'item +s1751_deed', 'hp -5'], result: ['（待写）'], goto: 'p_keeper_07' }
    ]
  },

  p_keeper_07: {
    id: 'p_keeper_07',
    title: '摸脉',
    art: 'load_14',
    loc: '天楼高庙的码头',
    date: '1750年12月13日中午',
    first: ['level 2', 'rest long', 'item +s1751_azhao_letter'],
    text: ['（待写）'],
    choices: [
      {
        text: '夹紧石头，一动不动，死到底',
        check: { abil: 'con', save: true, dc: 11 },
        ok: { text: ['（待写）'], goto: 'a1_01' },
        fail: { text: ['（待写）'], goto: 'a1_01' }
      },
      {
        text: '闭着眼把手伸进钱匣，拿自己的抚恤银',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_took_pension', 'gold +40'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag p_took_pension', 'gold +15'], goto: 'a1_01' }
      },
      {
        text: '猛地坐起来，睁开眼：陆承礼，还我命来！',
        check: { skill: 'performance', dc: 12 },
        ok: { text: ['（待写）'], effects: ['rep commons +1'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['hp -1'], goto: 'a1_01' }
      },
      { text: '冲许妈妈眨一下眼', result: ['（待写）'], goto: 'a1_01' }
    ]
  },

  p_hunter_01: {
    id: 'p_hunter_01',
    title: '我的坟',
    chapter: '序章 · 我的坟',
    art: 'ev_undead_army',
    loc: '鳝鱼田边的南禾村',
    date: '1750年12月12日夜',
    first: ['codex s1751_wards', 'codex s1751_yanzhou', 'quest q_hunter start'],
    text: ['（待写）'],
    choices: [
      { text: '报名字：我是{pc}，我活着，你们摸', result: ['（待写）'], goto: 'p_hunter_02' },
      { text: '一脚踢翻供饭', effects: ['rep commons -1'], result: ['（待写）'], goto: 'p_hunter_02' },
      {
        text: '顺着师父的话说：对，我是阿照',
        check: { skill: 'deception', dc: 11 },
        ok: { text: ['（待写）'], effects: ['flag p_said_azhao'], goto: 'p_hunter_02' },
        fail: { text: ['（待写）'], effects: ['flag p_said_azhao'], goto: 'p_hunter_02' }
      },
      { text: '夺过锄头：里面有骨头，我就认我是鬼', result: ['（待写）'], goto: 'p_hunter_02' }
    ]
  },

  p_hunter_02: {
    id: 'p_hunter_02',
    title: '刨坟',
    art: 'load_12',
    loc: '村口',
    date: '1750年12月12日夜',
    first: ['item +s1751_death_notice'],
    text: ['（待写）'],
    choices: [
      { text: '把钱袋揣进怀里：船我替她买', effects: ['flag p_money_back', 'gold +60'], result: ['（待写）'], goto: 'p_hunter_03' },
      { text: '把钱摔在村长脸上：谁来问过我一声', effects: ['flag p_money_thrown'], result: ['（待写）'], goto: 'p_hunter_03' },
      {
        text: '把帖子举到陆承礼脸前，让他自己念',
        check: { skill: 'intimidation', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_hunter_03' },
        fail: { text: ['（待写）'], goto: 'p_hunter_03' }
      },
      { text: '问陆承礼：箱子是她的，怎么在我坟里', result: ['（待写）'], goto: 'p_hunter_03' }
    ]
  },

  p_hunter_03: {
    id: 'p_hunter_03',
    title: '娘不敢答应',
    art: 'ev_adventurers_estate',
    loc: '你家门外',
    date: '1750年12月12日夜',
    first: ['codex s1751_horned_ogres'],
    text: ['（待写）'],
    choices: [
      { text: '把手从门缝伸进去，让她摸', effects: ['flag p_mother_held'], result: ['（待写）'], goto: 'p_hunter_04' },
      { text: '隔着门骂她：你连自己的孩子都认不出来', effects: ['flag p_mother_cursed'], result: ['（待写）'], goto: 'p_hunter_04' },
      { text: '说一件只有你们俩知道的事', result: ['（待写）'], goto: 'p_hunter_04' },
      {
        text: '一脚把门踹开',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_hunter_04' },
        fail: { text: ['（待写）'], effects: ['hp -2'], goto: 'p_hunter_04' }
      },
      { text: '把阿照的钱从门缝塞进去：鬼不会还钱', if: 'flag.p_money_back', result: ['（待写）'], goto: 'p_hunter_04' }
    ]
  },

  p_hunter_04: {
    id: 'p_hunter_04',
    title: '谁敢答应',
    art: 'ev_the_covenant',
    loc: '打谷场',
    date: '1750年12月12日夜',
    first: ['flag p_glove'],
    text: ['（待写）'],
    choices: [
      { text: '一个一个喊他们的名字，问谁救过谁', effects: ['flag p_called_debts'], result: ['（待写）'], goto: 'p_hunter_05' },
      { text: '冲希纳加喊：把火把扔了', effects: ['heal 5'], result: ['（待写）'], goto: 'p_hunter_05' },
      {
        text: '让陆承礼念完：我想听听我有多好',
        check: { skill: 'performance', dc: 12, adv: 'class == \'bard\'' },
        ok: { text: ['（待写）'], goto: 'p_hunter_05' },
        fail: { text: ['（待写）'], goto: 'p_hunter_05' }
      },
      { text: '往后一仰，拿后脑勺撞掐你的那个人', effects: ['hp -2'], result: ['（待写）'], goto: 'p_hunter_05' },
      { text: '站在火里，叫陆承礼接着念', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'p_hunter_05' }
    ]
  },

  p_hunter_05: {
    id: 'p_hunter_05',
    title: '火里来的人',
    art: 'ev_fireball',
    loc: '打谷场',
    date: '1750年12月12日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '夺一根火棍，和师父一起冲出去',
        result: ['（待写）'],
        combat: {
          title: '打谷场',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 2, name: '壮丁' }, { id: 's1751_temple_guard', name: '庙丁' }],
          allies: [{ id: 's1751_cen_ally', name: '岑九' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_hunter_06' },
          lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_hunter_06' }
        }
      },
      {
        text: '朝壮丁喊：我不打你们，把路让开',
        check: { skill: 'persuasion', dc: 11, adv: 'flag.p_called_debts' },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '打谷场',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_hunter_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_hunter_06' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '打谷场',
            intro: ['（待写）'],
            enemies: [{ id: 'village_militia', n: 2, name: '壮丁' }, { id: 's1751_temple_guard', name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_hunter_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_hunter_06' }
          }
        }
      },
      {
        text: '先回头，把老宋从火边拖出来',
        effects: ['hp -4', 'rep commons +1'],
        result: ['（待写）'],
        combat: {
          title: '打谷场',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', name: '壮丁' }, { id: 's1751_temple_guard', name: '庙丁' }],
          allies: [{ id: 's1751_cen_ally', name: '岑九' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_hunter_06' },
          lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_hunter_06' }
        }
      },
      {
        text: '让师父先走，自己断后',
        result: ['（待写）'],
        combat: {
          title: '打谷场',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 2, name: '壮丁' }, { id: 's1751_temple_guard', name: '庙丁' }],
          allies: [{ id: 's1751_cen_ally', name: '岑九' }],
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_hunter_06' },
          lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_hunter_06' }
        }
      }
    ]
  },

  p_hunter_06: {
    id: 'p_hunter_06',
    title: '雾来敲船',
    art: 'ev_great_spirit_yanhe_plain',
    loc: '河湾破船',
    date: '1750年12月13日凌晨',
    first: ['codex s1751_blue_mist', 'rest short'],
    text: ['（待写）'],
    choices: [
      { text: '举灯，照老办法打散它', effects: ['hp -3', 'unflag p_spared_mist', 'flag p_shot_mist'], result: ['（待写）'], goto: 'p_hunter_07' },
      { text: '吹灭灯，敲回去，两长一短', effects: ['unflag p_shot_mist', 'flag p_spared_mist'], result: ['（待写）'], goto: 'p_hunter_07' },
      { text: '把手伸出船舷，让它碰', effects: ['hp -1', 'unflag p_shot_mist', 'flag p_spared_mist'], result: ['（待写）'], goto: 'p_hunter_07' },
      { text: '把灯转过来，照师父的脸', effects: ['unflag p_shot_mist', 'flag p_spared_mist'], result: ['（待写）'], goto: 'p_hunter_07' }
    ]
  },

  p_hunter_07: {
    id: 'p_hunter_07',
    title: '吃自己的供饭',
    art: 'load_14',
    loc: '村口',
    date: '1750年12月13日中午',
    first: ['level 2', 'rest long', 'item +s1751_azhao_letter'],
    text: ['（待写）'],
    choices: [
      { text: '喊她一声娘', result: ['（待写）'], goto: 'a1_01' },
      { text: '不喊，剥开一个鸡蛋，分她一半', result: ['（待写）'], goto: 'a1_01' },
      {
        text: '跳下坟头，问村长要那二十两封口钱',
        check: { skill: 'intimidation', dc: 11 },
        ok: { text: ['（待写）'], effects: ['flag p_took_pension', 'gold +30'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag p_took_pension', 'gold +15'], goto: 'a1_01' }
      },
      {
        text: '接过村长的悼词，替他念完',
        check: { skill: 'performance', dc: 12 },
        ok: { text: ['（待写）'], effects: ['rep commons +1'], goto: 'a1_01' },
        fail: { text: ['（待写）'], goto: 'a1_01' }
      }
    ]
  }
};
