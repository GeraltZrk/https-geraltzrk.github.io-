export const SCENES = {
  a2h_01: {
    id: 'a2h_01',
    title: '三百个人看着你头上的光',
    chapter: '第二幕 · 守 · 三百个人',
    art: 'ev_war_elephant',
    loc: '山剌关上',
    date: '1559年4月，将近正午',
    text: ['（待写）'],
    first: ['quest q_home start', { if: 'party.sahrek', then: ['companion -sahrek'] }, 'world peril -2', 'codex s1551_raj'],
    choices: [
      { text: '吹响老将的哨子，叫三百人离你二十步', effects: ['flag whistle', 'hp -4'], result: ['（待写）'], goto: 'a2h_02' },
      { text: '把哨子挂到毗罗阇脖子上：我给你们当靶子', effects: ['approval viraj +1'], result: ['（待写）'], goto: 'a2h_02' },
      { text: '攥紧指骨站上垛口：抬头看看你们先知的脸', effects: ['world host +1', 'rep raj -1'], result: ['（待写）'], goto: 'a2h_02' },
      {
        text: '告诉守军：光照的是这根死人手指，先知是假的',
        check: { skill: 'persuasion', dc: 13 },
        ok: { text: ['（待写）'], effects: ['rep raj +1'], goto: 'a2h_02' },
        fail: { text: ['（待写）'], effects: ['hp -5'], goto: 'a2h_02' }
      }
    ]
  },

  a2h_02: {
    id: 'a2h_02',
    title: '你床底下有人咳嗽',
    loc: '山剌关城营房',
    date: '1559年5月，半夜',
    text: ['（待写）'],
    choices: [
      { text: '撬开石板跳下去，迎着他们打', if: '!flag.a2h_02_in', effects: ['flag a2h_02_in', 'hp -5'], result: ['（待写）'], goto: 'a2h_02' },
      {
        text: '躺回床上装睡，让他们把你拖走',
        if: '!flag.a2h_02_in',
        check: { skill: 'deception', dc: 13 },
        ok: { text: ['（待写）'], effects: ['flag a2h_02_in'], goto: 'a2h_02' },
        fail: { text: ['（待写）'], effects: ['flag a2h_02_in', 'flag a2h_02_alert'], goto: 'a2h_02' }
      },
      {
        text: '敲三下石板，小声问：下面是谁？',
        if: '!flag.a2h_02_in && flag.vanguard_saved',
        effects: ['flag a2h_02_in', 'rep legion +1'],
        result: ['（待写）'],
        goto: 'a2h_02'
      },
      {
        text: '往地道里灌烟，把人熏出来再下去',
        if: '!flag.a2h_02_in',
        effects: ['flag a2h_02_in', 'rep legion -1', 'flag a2h_02_smoke'],
        result: ['（待写）'],
        goto: 'a2h_02'
      },
      {
        text: '掀开石板，把整条地道的顶一起掀开',
        tag: '神',
        if: '!flag.a2h_02_in && is.god',
        effects: ['flag a2h_02_in', 'world realm +2'],
        result: ['（待写）'],
        goto: 'a2h_03'
      },
      {
        text: '吹灭贾希德的灯，让毗罗阇冲出去放火',
        if: 'flag.a2h_02_in && flag.a2h_02_alert',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 4, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8 fire', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '吹灭贾希德的灯，让毗罗阇冲出去放火',
        if: 'flag.a2h_02_in && flag.a2h_02_smoke',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 2, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8 fire', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '吹灭贾希德的灯，让毗罗阇冲出去放火',
        if: 'flag.a2h_02_in && !flag.a2h_02_alert && !flag.a2h_02_smoke',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 3, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8 fire', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '坐到他对面，把指骨放在地图上：自己来拿',
        if: 'flag.a2h_02_in && flag.a2h_02_alert',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 4, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '坐到他对面，把指骨放在地图上：自己来拿',
        if: 'flag.a2h_02_in && flag.a2h_02_smoke',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 2, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '坐到他对面，把指骨放在地图上：自己来拿',
        if: 'flag.a2h_02_in && !flag.a2h_02_alert && !flag.a2h_02_smoke',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 3, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '攥死他伸向铃的那只手腕',
        if: 'flag.a2h_02_in && flag.a2h_02_alert',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 5, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8 fire', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '攥死他伸向铃的那只手腕',
        if: 'flag.a2h_02_in && flag.a2h_02_smoke',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 3, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8 fire', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      },
      {
        text: '攥死他伸向铃的那只手腕',
        if: 'flag.a2h_02_in && !flag.a2h_02_alert && !flag.a2h_02_smoke',
        result: ['（待写）'],
        combat: {
          title: '投石机下面',
          intro: ['（待写）'],
          enemies: [{ id: 'jaddari_lightbringer', name: '炮队校尉' }, { id: 'man_at_arms', n: 4, name: '军团炮兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'oil',
              name: '踢翻油桶',
              desc: '踢翻投石机旁边的油桶，扔下火把',
              check: { skill: 'athletics', dc: 12 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'rope',
              name: '砍断绞索',
              desc: '让配重砸下来',
              check: { skill: 'sleight', dc: 13 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning' },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', dmgParty: '1d8 fire', text: ['（待写）'] }],
          fleeable: false,
          win: { effects: ['world realm +1'], text: ['（待写）'], goto: 'a2h_03' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_03' }
        }
      }
    ]
  },

  a2h_03: {
    id: 'a2h_03',
    title: '塞利姆坐在你床边',
    loc: '山剌关城营房',
    date: '1559年夏，夜',
    text: ['（待写）'],
    first: ['flag selim_visit', 'quest q_layena start'],
    choices: [
      { text: '攥紧骨头问她：许愿的是谁？', result: ['（待写）'], goto: 'a2h_04' },
      { text: '攥紧骨头问她：你疼不疼？', if: '!flag.asked_pain', effects: ['flag asked_pain'], result: ['（待写）'], goto: 'a2h_04' },
      {
        text: '松开手，等她扑过来抓骨头再攥紧',
        check: { skill: 'deception', dc: 14 },
        ok: { text: ['（待写）'], effects: ['world host +1'], goto: 'a2h_04' },
        fail: { text: ['（待写）'], effects: ['hp -8'], goto: 'a2h_04' }
      },
      { text: '把塞利姆的骰子扔进火盆', if: 'flag.selim_dice', effects: ['item -s1551_dice', 'unflag selim_dice'], result: ['（待写）'], goto: 'a2h_04' }
    ]
  },

  a2h_04: {
    id: 'a2h_04',
    title: '白旗下的教士',
    art: 'ev_piety',
    loc: '山剌关墙上',
    date: '1559年秋末',
    text: ['（待写）'],
    first: ['quest q_sahrek start', 'quest q_sahrek stage 2'],
    choices: [
      { text: '亲手把沙雷克推下关墙', effects: ['flag sahrek_dead', 'rep raj +1', 'quest q_sahrek fail'], result: ['（待写）'], goto: 'a2h_05' },
      { text: '叫他对着五万人喊：塞利姆是我捂死的', effects: ['flag sahrek_spy', 'rep raj -1'], result: ['（待写）'], goto: 'a2h_05' },
      { text: '拿他换五十个俘虏', effects: ['flag granny_home', 'rep raj +1', 'rep legion +1'], result: ['（待写）'], goto: 'a2h_05' }
    ]
  },

  a2h_05: {
    id: 'a2h_05',
    title: '先还账，再吃饭',
    loc: '山剌关城校场',
    date: '1560年春',
    text: ['（待写）'],
    first: ['rest long'],
    choices: [
      {
        text: '命泽隆达尔现在就还账',
        tag: '出身',
        if: 'origin == \'book\'',
        result: ['（待写）'],
        combat: {
          title: '泽隆达尔拔刀了',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_zelondar' }, { id: 'man_at_arms', n: 2, name: '泽隆达尔的亲兵' }],
          specials: [],
          beats: [{ when: 'foe:s1551_zelondar 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2h_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2h_06'
          }
        }
      },
      {
        text: '命那罗延现在就还账',
        tag: '出身',
        if: 'origin == \'clerk\'',
        result: ['（待写）'],
        combat: {
          title: '那罗延叫来了家丁',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_narayana' }, { id: 'thug', n: 3, name: '那罗延的家丁' }],
          specials: [],
          beats: [{ when: 'foe:s1551_narayana 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2h_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2h_06'
          }
        }
      },
      {
        text: '命卡尔宗现在就还账',
        tag: '出身',
        if: 'origin == \'convert\'',
        result: ['（待写）'],
        combat: {
          title: '卡尔宗抡起了铁钳',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_karzon' }, { id: 'thug', n: 2, name: '卡尔宗的帮手' }],
          specials: [],
          beats: [{ when: 'foe:s1551_karzon 40%', text: ['（待写）'] }],
          fleeable: false,
          win: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2h_06'
          },
          lose: {
            effects: [
              { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
              { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
              { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] },
              'flag bully_paid'
            ],
            text: ['（待写）'],
            goto: 'a2h_06'
          }
        }
      },
      {
        text: '先收粮，亲手给他松绑，送他出门',
        effects: [
          'hp -4',
          'rep raj +1',
          'flag bully_paid',
          { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] }
        ],
        result: ['（待写）'],
        goto: 'a2h_06'
      },
      {
        text: '扔给他一副空碗：那就跟我们一起饿',
        effects: [
          'rep raj -1',
          'flag bully_paid',
          { if: 'origin == \'book\'', then: ['quest q_book stage 3'] },
          { if: 'origin == \'clerk\'', then: ['quest q_clerk stage 3'] },
          { if: 'origin == \'convert\'', then: ['quest q_convert stage 3'] }
        ],
        result: ['（待写）'],
        goto: 'a2h_06'
      }
    ]
  },

  a2h_06: {
    id: 'a2h_06',
    title: '叫你撤',
    art: 'ev_undead_army',
    loc: '山剌关上',
    date: '1560年12月，夜',
    text: ['（待写）'],
    first: ['rest long'],
    choices: [
      {
        text: '撕了命令，对三百人说：要走的现在走',
        if: 'flag.whistle',
        effects: ['rep raj -1'],
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', n: 2, name: '三千老兵' }],
          specials: [
            { id: 'whistle', name: '吹哨子', desc: '吹响守关老将的哨子，三百人都不退', success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 1 } } },
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '撕了命令，对三百人说：要走的现在走',
        if: '!flag.whistle',
        effects: ['rep raj -1'],
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', n: 2, name: '三千老兵' }],
          specials: [
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '让伤兵和当了爹的先走山羊道',
        if: 'flag.whistle',
        effects: ['flag pass_half'],
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', n: 3, name: '三千老兵' }],
          specials: [
            { id: 'whistle', name: '吹哨子', desc: '吹响守关老将的哨子，三百人都不退', success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 1 } } },
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '让伤兵和当了爹的先走山羊道',
        if: '!flag.whistle',
        effects: ['flag pass_half'],
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', n: 3, name: '三千老兵' }],
          specials: [
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '扣住信使，扒开他的靴筒',
        if: 'flag.whistle',
        effects: ['hp -4'],
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', n: 2, name: '三千老兵' }],
          specials: [
            { id: 'whistle', name: '吹哨子', desc: '吹响守关老将的哨子，三百人都不退', success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 1 } } },
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '扣住信使，扒开他的靴筒',
        if: '!flag.whistle',
        effects: ['hp -4'],
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', n: 2, name: '三千老兵' }],
          specials: [
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '站上墙头，对着豺狼人兵唱祖母那支歌',
        tag: '出身',
        if: 'flag.whistle && origin == \'convert\'',
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', name: '三千老兵' }],
          specials: [
            { id: 'whistle', name: '吹哨子', desc: '吹响守关老将的哨子，三百人都不退', success: { text: '（待写）', applyAll: { cond: 'slowed', turns: 1 } } },
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      {
        text: '站上墙头，对着豺狼人兵唱祖母那支歌',
        tag: '出身',
        if: '!flag.whistle && origin == \'convert\'',
        result: ['（待写）'],
        combat: {
          title: '死人攻关',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_elando' }, { id: 's1551_veteran', name: '三千老兵' }],
          specials: [
            {
              id: 'logs',
              name: '推下滚木',
              desc: '把垛口边的滚木推下去',
              check: { skill: 'athletics', dc: 14 },
              success: { text: '（待写）', dmgAll: '3d6', type: 'bludgeoning', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'foe:s1551_elando 50%', text: ['（待写）'] },
            { when: 'foe:s1551_elando 0%', healFoe: '30', text: ['（待写）'], even_if_dead: true },
            { when: 'round 5', end: 'win', text: ['（待写）'] }
          ],
          fleeable: false,
          win: { effects: ['flag pass_held', 'world host +1'], text: ['（待写）'], goto: 'a2h_07' },
          lose: { effects: ['flag pass_held', 'hp -8'], text: ['（待写）'], goto: 'a2h_07' }
        }
      },
      { text: '搬一张凳子坐到关门外面：我不让', tag: '神', if: 'is.god', effects: ['flag pass_held', 'world realm +1'], result: ['（待写）'], goto: 'a2h_07' }
    ]
  },

  a2h_07: {
    id: 'a2h_07',
    title: '先动手的是你们',
    art: 'ev_genie_ruins',
    loc: '山剌关墙上',
    date: '1560年12月，第二天清早',
    text: ['（待写）'],
    choices: [
      {
        text: '比对撤军令的笔迹：国王自己签的，手在抖',
        tag: '出身',
        if: "origin == 'book'",
        once: true,
        effects: ['approval viraj +1'],
        result: ['（待写）']
      },
      {
        text: '当着三千个血爪兵把契约大声念出来',
        effects: [
          'flag contract_kept',
          'flag contract_read',
          'item +s1551_contract',
          'world realm -1',
          'quest q_home stage 2',
          'quest q_main stage 3',
          'codex s1551_manava',
          'codex s1551_three_thousand'
        ],
        result: ['（待写）'],
        goto: 'a2h_08'
      },
      {
        text: '把契约塞给毗罗阇：你自己看',
        effects: [
          'flag contract_kept',
          'flag contract_viraj',
          'approval viraj +1',
          'item +s1551_contract',
          'world realm -1',
          'quest q_home stage 2',
          'quest q_main stage 3',
          'codex s1551_manava',
          'codex s1551_three_thousand'
        ],
        result: ['（待写）'],
        goto: 'a2h_08'
      },
      {
        text: '揣进怀里威胁阇耶僧：让路，不然现在就念',
        effects: [
          'flag contract_kept',
          'approval viraj -1',
          'item +s1551_contract',
          'world realm -1',
          'quest q_home stage 2',
          'quest q_main stage 3',
          'codex s1551_manava',
          'codex s1551_three_thousand'
        ],
        result: ['（待写）'],
        goto: 'a2h_08'
      },
      {
        text: '塞进嘴里，嚼烂，吞下去',
        effects: ['hp -4', 'world realm -1', 'quest q_home stage 2', 'quest q_main stage 3', 'codex s1551_manava', 'codex s1551_three_thousand'],
        result: ['（待写）'],
        goto: 'a2h_08'
      }
    ]
  },

  a2h_08: {
    id: 'a2h_08',
    title: '两万把锄头',
    art: 'ev_elephants_and_peasants',
    loc: '三岛城外的农民营地',
    date: '1561年春',
    text: ['（待写）'],
    first: ['rest long'],
    choices: [
      { text: '把信塞给须摩提：找个你信得过的人念', if: '!flag.a2h_08_out', effects: ['flag a2h_08_out', 'hp -6', 'flag farmers'], result: ['（待写）'], goto: 'a2h_08' },
      { text: '搂住那罗延的肩膀：既然是领米，您走第一个', if: '!flag.a2h_08_out', effects: ['flag a2h_08_out', 'rep commons +1'], result: ['（待写）'], goto: 'a2h_08' },
      {
        text: '跟须摩提做买卖：我救你们，你们替我守右翼',
        if: '!flag.a2h_08_out',
        check: { skill: 'persuasion', dc: 15 },
        ok: { text: ['（待写）'], effects: ['flag a2h_08_out', 'flag farmers'], goto: 'a2h_08' },
        fail: { text: ['（待写）'], effects: ['flag a2h_08_out'], goto: 'a2h_08' }
      },
      {
        text: '拿过账本，一家一家认出那罗延盖过的手印',
        tag: '出身',
        if: '!flag.a2h_08_out && origin == \'clerk\'',
        effects: ['flag a2h_08_out', 'flag farmers'],
        result: ['（待写）'],
        goto: 'a2h_08'
      },
      { text: '把那罗延推给两万农民', if: 'flag.a2h_08_out', effects: ['flag nara_dead', 'rep commons +1'], result: ['（待写）'], goto: 'a2h_09' },
      { text: '把账本挂在他脖子上，让他挨家去认账', if: 'flag.a2h_08_out', effects: ['flag nara_list'], result: ['（待写）'], goto: 'a2h_09' },
      { text: '放他走，换他三座仓库的钥匙', if: 'flag.a2h_08_out', effects: ['flag nara_freed', 'rep commons -1'], result: ['（待写）'], goto: 'a2h_09' }
    ]
  },

  a2h_09: {
    id: 'a2h_09',
    title: '偷圣骨车',
    art: 'ev_centaur_campfire',
    loc: '贾达尔军团大营',
    date: '1561年夏，傍晚',
    text: ['（待写）'],
    choices: [
      {
        text: '把骑兵推下凳子，拉莱耶娜坐到你旁边',
        if: '!flag.a2h_09_fed',
        effects: ['flag a2h_09_fed', 'flag layena_table', 'approval layena +1', 'flag a2h_09_seat', 'quest q_layena stage 2'],
        result: ['（待写）'],
        goto: 'a2h_09'
      },
      { text: '赔着笑给骑兵添肉，让莱耶娜蹲着', if: '!flag.a2h_09_fed', effects: ['flag a2h_09_fed'], result: ['（待写）'], goto: 'a2h_09' },
      {
        text: '亲手替贾希德割一块羊肉',
        if: 'flag.a2h_09_fed && flag.a2h_09_seat',
        check: { skill: 'sleight', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '悬崖路',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_rider', name: '军团追兵' }, { id: 'archer', name: '军团弓手' }],
            specials: [
              {
                id: 'cut_rope',
                name: '砍断拉绳',
                desc: '砍断两辆车咬在一起的拉绳',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', end: 'win' },
                fail: { text: '（待写）' }
              },
              {
                id: 'stew',
                name: '掀卤羊肉',
                desc: '把整锅卤羊肉掀到路上',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_10' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '悬崖路',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_rider', n: 2, name: '军团追兵' }, { id: 'archer', name: '军团弓手' }],
            specials: [
              {
                id: 'cut_rope',
                name: '砍断拉绳',
                desc: '砍断两辆车咬在一起的拉绳',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', end: 'win' },
                fail: { text: '（待写）' }
              },
              {
                id: 'stew',
                name: '掀卤羊肉',
                desc: '把整锅卤羊肉掀到路上',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_10' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
          }
        }
      },
      {
        text: '亲手替贾希德割一块羊肉',
        if: 'flag.a2h_09_fed && !flag.a2h_09_seat',
        check: { skill: 'sleight', dc: 14, mods: [{ if: 'world.peril >= 3', n: -2, why: '盯着你的人太多' }] },
        ok: {
          text: ['（待写）'],
          combat: {
            title: '悬崖路',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_rider', name: '军团追兵' }],
            specials: [
              {
                id: 'cut_rope',
                name: '砍断拉绳',
                desc: '砍断两辆车咬在一起的拉绳',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', end: 'win' },
                fail: { text: '（待写）' }
              },
              {
                id: 'stew',
                name: '掀卤羊肉',
                desc: '把整锅卤羊肉掀到路上',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_10' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
          }
        },
        fail: {
          text: ['（待写）'],
          combat: {
            title: '悬崖路',
            intro: ['（待写）'],
            enemies: [{ id: 's1551_rider', n: 2, name: '军团追兵' }],
            specials: [
              {
                id: 'cut_rope',
                name: '砍断拉绳',
                desc: '砍断两辆车咬在一起的拉绳',
                check: { skill: 'athletics', dc: 13 },
                success: { text: '（待写）', end: 'win' },
                fail: { text: '（待写）' }
              },
              {
                id: 'stew',
                name: '掀卤羊肉',
                desc: '把整锅卤羊肉掀到路上',
                check: { skill: 'sleight', dc: 12 },
                success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
                fail: { text: '（待写）' }
              }
            ],
            beats: [{ when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }],
            fleeable: false,
            win: { text: ['（待写）'], goto: 'a2h_10' },
            lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
          }
        }
      },
      {
        text: '掀开篷布请他自己挑：大人，挑肥的',
        if: 'flag.a2h_09_fed && flag.a2h_09_seat',
        result: ['（待写）'],
        combat: {
          title: '悬崖路',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '军团追兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'cut_rope',
              name: '砍断拉绳',
              desc: '砍断两辆车咬在一起的拉绳',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'stew',
              name: '掀卤羊肉',
              desc: '把整锅卤羊肉掀到路上',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_10' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
        }
      },
      {
        text: '掀开篷布请他自己挑：大人，挑肥的',
        if: 'flag.a2h_09_fed && !flag.a2h_09_seat',
        result: ['（待写）'],
        combat: {
          title: '悬崖路',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', n: 2, name: '军团追兵' }],
          specials: [
            {
              id: 'cut_rope',
              name: '砍断拉绳',
              desc: '砍断两辆车咬在一起的拉绳',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'stew',
              name: '掀卤羊肉',
              desc: '把整锅卤羊肉掀到路上',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [
            { when: 'round 1', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] },
            { when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }
          ],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_10' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
        }
      },
      {
        text: '让圣羊去啃他的披风',
        if: 'flag.a2h_09_fed && flag.a2h_09_seat',
        result: ['（待写）'],
        combat: {
          title: '悬崖路',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', name: '军团追兵' }, { id: 'archer', name: '军团弓手' }],
          specials: [
            {
              id: 'cut_rope',
              name: '砍断拉绳',
              desc: '砍断两辆车咬在一起的拉绳',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'stew',
              name: '掀卤羊肉',
              desc: '把整锅卤羊肉掀到路上',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_10' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
        }
      },
      {
        text: '让圣羊去啃他的披风',
        if: 'flag.a2h_09_fed && !flag.a2h_09_seat',
        result: ['（待写）'],
        combat: {
          title: '悬崖路',
          intro: ['（待写）'],
          enemies: [{ id: 's1551_rider', name: '军团追兵' }],
          specials: [
            {
              id: 'cut_rope',
              name: '砍断拉绳',
              desc: '砍断两辆车咬在一起的拉绳',
              check: { skill: 'athletics', dc: 13 },
              success: { text: '（待写）', end: 'win' },
              fail: { text: '（待写）' }
            },
            {
              id: 'stew',
              name: '掀卤羊肉',
              desc: '把整锅卤羊肉掀到路上',
              check: { skill: 'sleight', dc: 12 },
              success: { text: '（待写）', applyAll: { cond: 'prone', turns: 1 } },
              fail: { text: '（待写）' }
            }
          ],
          beats: [{ when: 'round 2', applyParty: { cond: 'prone', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_10' },
          lose: { effects: ['hp -6'], text: ['（待写）'], goto: 'a2h_10' }
        }
      },
      { text: '把车扛上肩，从大营正门走出去', tag: '神', if: 'flag.a2h_09_fed && is.god', result: ['（待写）'], goto: 'a2h_10' },
      {
        text: '不偷了，掀开篷布走向先知的大帐',
        tag: '神',
        if: 'flag.a2h_09_fed && is.god',
        effects: ['unflag gd_from_a1', 'unflag gd_from_a2', 'unflag gd_from_a3', 'unflag gd_from_f', 'flag gd_from_a2'],
        result: ['（待写）'],
        goto: 'gd_h_01'
      }
    ]
  },

  a2h_10: {
    id: 'a2h_10',
    title: '盖回去',
    art: 'ev_piety',
    loc: '雄流城，河埠头',
    date: '1561年秋，黄昏',
    text: ['（待写）'],
    first: [
      'quest q_kamala start',
      'quest q_kamala stage 2',
      { if: 'flag.kamala_left && !party.kamala', then: ['companion +kamala', 'unflag kamala_left', 'flag kamala_back', 'item +s1551_autopsy'] }
    ],
    shop: {
      name: '河埠头的杂货铺',
      blurb: '出城的人在这里买最后一样东西。',
      stock: [
        'healing_potion',
        'greater_healing_potion',
        'antidote',
        'strong_antitoxin',
        'bandage',
        'holy_water',
        'alchemist_fire',
        'flash_powder',
        'heroism_draught',
        'longbow',
        'scimitar',
        'greatsword',
        'halberd',
        'scale',
        'breastplate',
        'half_plate',
        'chain_mail',
        'shield',
        'elven_cloak'
      ]
    },
    choices: [
      {
        text: '跳进河里，抓住船尾往回拖',
        if: '!flag.a2h_10_out',
        check: { skill: 'athletics', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag a2h_10_out'], goto: 'a2h_10' },
        fail: { text: ['（待写）'], effects: ['flag a2h_10_out', 'hp -5'], goto: 'a2h_10' }
      },
      { text: '跨上灵船坐到王后旁边：要沉，连我一起沉', if: '!flag.a2h_10_out', effects: ['flag a2h_10_out', 'rep commons +1'], result: ['（待写）'], goto: 'a2h_10' },
      { text: '朝岸上喊：王后还光着脚呢！', if: '!flag.a2h_10_out', effects: ['flag a2h_10_out', 'rep commons +1'], result: ['（待写）'], goto: 'a2h_10' },
      {
        text: '问毗罗阇：你一路都不敢看她，为什么？',
        if: 'flag.a2h_10_out && (!flag.viraj_told && (flag.contract_viraj || flag.viraj_letter))',
        once: true,
        effects: ['flag viraj_told', 'quest q_viraj stage 2'],
        result: ['（待写）']
      },
      {
        text: '问毗罗阇：你一路都不敢看她，为什么？',
        if: 'flag.a2h_10_out && !flag.viraj_told && !flag.contract_viraj && !flag.viraj_letter',
        once: true,
        check: { skill: 'insight', dc: 14 },
        ok: { text: ['（待写）'], effects: ['flag viraj_told', 'quest q_viraj stage 2'] },
        fail: { text: ['（待写）'] }
      },
      { text: '让迦摩罗去坐牢，换两百个守城门的兵', if: 'flag.a2h_10_out', effects: ['flag kamala_jailed', 'companion -kamala'], result: ['（待写）'], goto: 'a2h_11' },
      { text: '替迦摩罗挨二十棍', if: 'flag.a2h_10_out', effects: ['hp -10', 'approval kamala +1'], result: ['（待写）'], goto: 'a2h_11' },
      { text: '扯住迦摩罗，从卫兵中间走出去', if: 'flag.a2h_10_out', effects: ['rep raj -2'], result: ['（待写）'], goto: 'a2h_11' }
    ]
  },

  a2h_11: {
    id: 'a2h_11',
    title: '两个音',
    art: 'ev_harpy_town',
    loc: '罗耶瓦沙帕尔，钟楼下',
    date: '1561年秋，开箱前一夜',
    text: ['（待写）'],
    first: [{ if: 'flag.layena_table', then: ['flag leak_claw'], else: ['flag leak_layena'] }],
    choices: [
      {
        text: '顺着钟楼外墙爬上去抢人',
        if: '!flag.a2h_11_out',
        effects: ['flag layena_even'],
        result: ['（待写）'],
        combat: {
          title: '钟楼上的刀',
          intro: ['（待写）'],
          enemies: [{ id: 'assassin', n: 2, name: '血爪家的刺客' }, { id: 'archer', name: '血爪家的弓手' }],
          beats: [{ when: 'round 2', applyFoes: { cond: 'dazed', turns: 1 }, text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_11', effects: ['flag a2h_11_out'] },
          lose: { effects: ['flag a2h_11_out', 'hp -5'], text: ['（待写）'], goto: 'a2h_11' }
        }
      },
      {
        text: '听莱耶娜的，抱起箱子就跑',
        if: '!flag.a2h_11_out',
        effects: ['flag a2h_11_out', 'approval layena -1', 'flag layena_even'],
        result: ['（待写）'],
        goto: 'a2h_11'
      },
      {
        text: '敲响火钟，把全城喊醒',
        if: '!flag.a2h_11_out',
        effects: ['flag a2h_11_out', 'rep commons +1', 'flag layena_even'],
        result: ['（待写）'],
        goto: 'a2h_11'
      },
      {
        text: '顺着她的话去东门，和毗罗阇一起等着',
        if: '!flag.a2h_11_out && flag.layena_table',
        effects: ['flag a2h_11_out', 'rep raj +1', 'flag layena_even'],
        result: ['（待写）'],
        goto: 'a2h_11'
      },
      { text: '照原来的打法，明天正午上城头', if: 'flag.a2h_11_out', result: ['（待写）'], goto: 'a2h_12' },
      { text: '今晚就开箱，点上火把让城里人先看', if: 'flag.a2h_11_out', effects: ['flag wall_night'], result: ['（待写）'], goto: 'a2h_12' },
      { text: '把箱子旁边的人全调去守城门', if: 'flag.a2h_11_out', effects: ['flag wall_gate'], result: ['（待写）'], goto: 'a2h_12' },
      { text: '让莱耶娜送一份假的过去：改在日出开箱', if: 'flag.a2h_11_out && flag.layena_table', effects: ['flag wall_false'], result: ['（待写）'], goto: 'a2h_12' }
    ]
  },

  a2h_12: {
    id: 'a2h_12',
    title: '城头一问',
    art: 'ev_surakes_sun_garden',
    loc: '罗耶瓦沙帕尔城头',
    date: '1561年秋，正午',
    text: ['（待写）'],
    choices: [
      { text: '攥紧骨头喊：这副骨头是不是你的？', effects: ['flag wall_bones'], result: ['（待写）'], goto: 'a2h_12b' },
      { text: '攥紧骨头喊：你是谁？', effects: ['flag wall_who'], result: ['（待写）'], goto: 'a2h_12b' },
      { text: '攥紧骨头喊：把你的右手伸出来！', effects: ['flag wall_hand'], result: ['（待写）'], goto: 'a2h_12b' },
      { text: '松开手，对阿莉亚斯拉喊：你爹的事，你自己问他', effects: ['flag wall_ari', 'rep faithful +1'], result: ['（待写）'], goto: 'a2h_12b' }
    ]
  },

  a2h_12b: {
    id: 'a2h_12b',
    title: '你的狗',
    art: 'ev_looming_death',
    loc: '罗耶瓦沙帕尔城头',
    date: '1561年秋，正午过后',
    text: ['（待写）'],
    choices: [
      {
        text: '抱住头骨死守',
        if: 'flag.wall_gate',
        result: ['（待写）'],
        combat: {
          title: '城头抢骨头',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 5, name: '哭着来抢的百姓' }, { id: 'jaddari_lightbringer', name: '贾德教士' }],
          rounds: 3,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_13' },
          lose: { text: ['（待写）'], goto: 'a2h_13' }
        }
      },
      {
        text: '抱住头骨死守',
        if: 'flag.wall_night && !flag.wall_gate',
        result: ['（待写）'],
        combat: {
          title: '城头抢骨头',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 2, name: '哭着来抢的百姓' }, { id: 'jaddari_lightbringer', name: '贾德教士' }],
          rounds: 3,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_13' },
          lose: { text: ['（待写）'], goto: 'a2h_13' }
        }
      },
      {
        text: '抱住头骨死守',
        if: '!flag.wall_gate && !flag.wall_night',
        result: ['（待写）'],
        combat: {
          title: '城头抢骨头',
          intro: ['（待写）'],
          enemies: [{ id: 'village_militia', n: 3, name: '哭着来抢的百姓' }, { id: 'jaddari_lightbringer', name: '贾德教士' }],
          rounds: 3,
          roundsOutcome: 'win',
          beats: [{ when: 'round 2', text: ['（待写）'] }],
          fleeable: false,
          win: { text: ['（待写）'], goto: 'a2h_13' },
          lose: { text: ['（待写）'], goto: 'a2h_13' }
        }
      },
      { text: '扔下骨头，去关内城的门', effects: ['flag gate_held', 'hp -3'], result: ['（待写）'], goto: 'a2h_13' },
      { text: '扯下枯手上的戒指，扔给阿莉亚斯拉', effects: ['flag ring_thrown'], result: ['（待写）'], goto: 'a2h_13' },
      { text: '跳下城墙，把拳头举到先知眼前：还有一根', effects: ['hp -8', 'world host +1'], result: ['（待写）'], goto: 'a2h_13' }
    ]
  },

  a2h_13: {
    id: 'a2h_13',
    title: '镣铐',
    loc: '罗耶瓦沙帕尔内城',
    date: '1561年秋，当天夜里',
    text: ['（待写）'],
    first: ['level 6', 'rest short', 'world shadow 2', 'world realm -1'],
    choices: [
      { text: '伸出双手，让国王锁', result: ['（待写）'], goto: 'a3h_01' },
      { text: '先求他一件事：让我把门洞里的死人抬完再锁', effects: ['hp -4', 'flag a2h_13_carry'], result: ['（待写）'], goto: 'a3h_01' },
      { text: '砸开镣铐去钟楼找阿莉亚斯拉：你爹真的死了', effects: ['flag crossed', 'rep faithful +1', 'rep raj -1'], result: ['（待写）'], goto: 'a3l_01' },
      { text: '抓住城壕里埃兰多伸上来的那只手', effects: ['flag crossed', 'rep legion +1', 'rep raj -1'], result: ['（待写）'], goto: 'a3d_01' },
      { text: '把指骨举给贾希德看：三车金子，还有塞利姆', effects: ['flag walked_away'], result: ['（待写）'], goto: 'end_away' },
      { text: '自己走进囚车坐下：明天正午看光落在哪里', tag: '神', if: 'is.god', effects: ['flag gd_night'], result: ['（待写）'], goto: 'a3h_01' }
    ]
  }
};
