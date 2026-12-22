export const SCENES = {
  p_wuhyun_01: {
    id: 'p_wuhyun_01',
    title: '名单第一行',
    chapter: '序章 · 阵亡告示',
    art: 'ev_wex_precipice',
    loc: '鳝鱼田停火桥',
    date: '1750年12月12日夜',
    first: ['item +s1751_harness', 'codex s1751_wards', 'codex s1751_dragon_command', 'codex s1751_wuhyun', 'quest q_wuhyun start'],
    text: ['（待写）'],
    choices: [
      { text: '对两边喊：我就是{pc}，我在这里', result: ['（待写）'], goto: 'p_wuhyun_02' },
      { text: '把名单撕了，扔进河里', result: ['（待写）'], goto: 'p_wuhyun_02' },
      {
        text: '顺着师父的话说：我是阿照',
        check: { skill: 'deception', dc: 11 },
        ok: { text: ['（待写）'], effects: ['flag p_said_azhao'], goto: 'p_wuhyun_02' },
        fail: { text: ['（待写）'], effects: ['flag p_said_azhao'], goto: 'p_wuhyun_02' }
      },
      {
        text: '掉转车头，抽骡子，往回赶',
        check: { skill: 'animal', dc: 12, alt: ['athletics'] },
        ok: { text: ['（待写）'], goto: 'p_wuhyun_02' },
        fail: { text: ['（待写）'], goto: 'p_wuhyun_02' }
      }
    ]
  },

  p_wuhyun_02: {
    id: 'p_wuhyun_02',
    title: '押车的也算货',
    art: 'ev_goblin_ambush',
    loc: '桥上',
    date: '1750年12月12日夜',
    text: ['（待写）'],
    choices: [
      {
        text: '抢在宪兵动手以前割绳子',
        effects: ['flag p_cut_ropes', 'hp -2'],
        result: ['（待写）'],
        combat: {
          title: '桥上的宪兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '宪兵', hpMult: 0.6 }],
          allies: [{ id: 'village_militia', name: '老葛' }],
          specials: [
            {
              id: 'cart',
              name: '把车推进栏杆',
              desc: '推着空车撞过去，桥板受不住',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_wuhyun_03' },
          lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_03' }
        }
      },
      {
        text: '先一头撞翻旗官',
        check: { skill: 'athletics', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '桥上的宪兵',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', name: '宪兵', hpMult: 0.6 }],
            specials: [
              {
                id: 'cart',
                name: '把车推进栏杆',
                desc: '推着空车撞过去，桥板受不住',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_03' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_03' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '桥上的宪兵',
            intro: ['（待写）'],
            enemies: [{ id: 'man_at_arms', n: 2, name: '宪兵', hpMult: 0.6 }],
            specials: [
              {
                id: 'cart',
                name: '把车推进栏杆',
                desc: '推着空车撞过去，桥板受不住',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', dmgAll: '2d6' },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'foe 50%', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_03' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_03' }
          }
        }
      },
      {
        text: '夺过命令，念给六个弟兄听',
        result: ['（待写）'],
        combat: {
          title: '桥上的宪兵',
          intro: ['（待写）'],
          enemies: [{ id: 'man_at_arms', n: 2, name: '宪兵', hpMult: 0.6 }],
          specials: [
            {
              id: 'cart',
              name: '把车推进栏杆',
              desc: '推着空车撞过去，桥板受不住',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', dmgAll: '2d6' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 1', applyFoes: { cond: 'weakened', turns: 3 }, text: ['（待写）'] }, { when: 'foe 50%', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_wuhyun_03' },
          lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_03' }
        }
      },
      { text: '把刀扔了：放他们六个，我一个人顶七个', result: ['（待写）'], goto: 'p_wuhyun_03' }
    ]
  },

  p_wuhyun_03: {
    id: 'p_wuhyun_03',
    title: '倒提在河面上',
    art: 'load_12',
    loc: '桥中央',
    date: '1750年12月12日夜',
    first: ['flag p_glove', 'codex s1751_horned_ogres'],
    text: ['（待写）'],
    choices: [
      { text: '喊：帐子不是我掀的，掀帐子的人还活着！', result: ['（待写）'], goto: 'p_wuhyun_04' },
      { text: '认罪：是我掀的，放他们六个走', result: ['（待写）'], goto: 'p_wuhyun_04' },
      { text: '跟希纳加说：松手吧，淹死干净', result: ['（待写）'], goto: 'p_wuhyun_04' },
      {
        text: '荡起来，抓住旗官的靴子往下拽',
        check: { skill: 'acrobatics', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_wuhyun_04' },
        fail: { text: ['（待写）'], effects: ['hp -3'], goto: 'p_wuhyun_04' }
      },
      { text: '叫希纳加松手', tag: '神', if: 'is.god', result: ['（待写）'], goto: 'p_wuhyun_04' }
    ]
  },

  p_wuhyun_04: {
    id: 'p_wuhyun_04',
    title: '绑在炮口上',
    art: 'ev_goblin_gunner',
    loc: '桥头',
    date: '1750年12月12日夜',
    text: ['（待写）'],
    choices: [
      { text: '自己喊口令：装药，填弹，点火！', effects: ['flag p_gave_order'], result: ['（待写）'], goto: 'p_wuhyun_05' },
      {
        text: '跟哭的那个说：药只装一半，我教过你',
        check: { skill: 'persuasion', dc: 11 },
        ok: { text: ['（待写）'], goto: 'p_wuhyun_05' },
        fail: { text: ['（待写）'], goto: 'p_wuhyun_05' }
      },
      {
        text: '骂旗官：你连自己写的字都念不对！',
        check: { skill: 'performance', dc: 12 },
        ok: { text: ['（待写）'], goto: 'p_wuhyun_05' },
        fail: { text: ['（待写）'], goto: 'p_wuhyun_05' }
      },
      { text: '问陆承礼：账上我早死了，今晚死的算谁', result: ['（待写）'], goto: 'p_wuhyun_05' }
    ]
  },

  p_wuhyun_05: {
    id: 'p_wuhyun_05',
    title: '跟庙门抢一辆车',
    art: 'ev_high_temple_in_distance',
    loc: '桥下芦苇荡',
    date: '1750年12月13日凌晨',
    first: ['rest short', 'codex s1751_blue_mist'],
    text: ['（待写）'],
    choices: [
      {
        text: '把骡子挽具套上肩膀，挂住车尾，往外拉！',
        check: { skill: 'athletics', dc: 11, adv: true },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '庙门口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -2'],
          combat: {
            title: '庙门口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
          }
        }
      },
      {
        text: '从车轮中间钻进门去，砍断绞盘的绳子',
        check: { skill: 'stealth', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '庙门口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
          }
        },
        fail: {
          text: ['（待写）'],
          effects: ['hp -3'],
          combat: {
            title: '庙门口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
          }
        }
      },
      {
        text: '冲车里喊：骡子营，报数！',
        result: ['（待写）'],
        combat: {
          title: '庙门口',
          intro: ['（待写）'],
          enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
          allies: [{ id: 's1751_cen_ally', name: '岑九' }],
          beats: [{ when: 'round 1', dmgParty: '1d4', text: ['（待写）'] }, { when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
          lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
        }
      },
      {
        text: '换上死庙丁的号衣，过去帮他们推车',
        check: { skill: 'deception', dc: 12 },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '庙门口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 1', applyFoes: { cond: 'stunned', turns: 1 }, text: ['（待写）'] }, { when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '庙门口',
            intro: ['（待写）'],
            enemies: [{ id: 's1751_temple_guard', n: 2, name: '庙丁' }],
            allies: [{ id: 's1751_cen_ally', name: '岑九' }],
            beats: [{ when: 'round 2', text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'p_wuhyun_06' },
            lose: { effects: ['hp -3'], text: ['（待写）'], goto: 'p_wuhyun_06' }
          }
        }
      }
    ]
  },

  p_wuhyun_06: {
    id: 'p_wuhyun_06',
    title: '买鞋吗',
    art: 'ev_treasure_fleet_ship',
    loc: '车场',
    date: '1750年12月13日天亮前',
    first: ['flag p_shoes', 'item +s1751_azhao_shoe', 'codex s1751_seven_shoes'],
    text: ['（待写）'],
    choices: [
      {
        text: '把骡子挽具甩出去，套住他的脖子',
        check: { skill: 'athletics', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_carter_spared'], goto: 'p_wuhyun_07' },
        fail: { text: ['（待写）'], effects: ['flag p_carter_spared'], goto: 'p_wuhyun_07' }
      },
      { text: '身上的钱全给他，买他一句谎话', effects: ['gold -5', 'flag p_carter_spared'], result: ['（待写）'], goto: 'p_wuhyun_07' },
      { text: '一刀杀了他', result: ['（待写）'], goto: 'p_wuhyun_07' },
      { text: '叫他把那双鞋擦干净，双手递给我', effects: ['flag p_carter_spared'], result: ['（待写）'], goto: 'p_wuhyun_07' }
    ]
  },

  p_wuhyun_07: {
    id: 'p_wuhyun_07',
    title: '吐自己一口',
    art: 'load_14',
    loc: '桥南酒铺门口',
    date: '1750年12月13日傍晚',
    first: ['level 2', 'rest long', 'item +s1751_azhao_letter'],
    text: ['（待写）'],
    choices: [
      { text: '冲自己的尸首狠狠吐一口：通敌的狗！', effects: ['flag p_seen_by_men'], result: ['（待写）'], goto: 'a1_01' },
      {
        text: '扑到尸首上大哭：家里老小怎么办！',
        check: { skill: 'deception', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_took_pension', 'gold +40'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag p_took_pension', 'flag p_seen_by_men', 'gold +20'], goto: 'a1_01' }
      },
      {
        text: '绕到旗官背后，把他枪里的火药倒掉',
        check: { skill: 'sleight', dc: 12 },
        ok: { text: ['（待写）'], effects: ['flag p_seen_by_men'], goto: 'a1_01' },
        fail: { text: ['（待写）'], effects: ['flag p_seen_by_men', 'hp -2'], goto: 'a1_01' }
      },
      { text: '掀开斗笠：我在这里，你们要吐谁？', effects: ['flag p_seen_by_men'], result: ['（待写）'], goto: 'a1_01' }
    ]
  }
};
