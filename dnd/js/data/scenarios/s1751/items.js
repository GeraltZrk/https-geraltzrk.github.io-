// s1751《庙心》/ items.js：本剧本专用的十三项剧情物品（大纲第 16.4 节）。格式见 docs/DATA_GUIDE.md。
// 全部 value 0、quest true（卖不掉），不设 weapon、armor、passives 和 use。作用靠标记、选项、检定修正和叙述。
// 交出或拆毁时用 item -id 移除，历史标记照旧保留。补给店和中段装备用通用物品（大纲第 16.5 节）。
export const ITEMS = {
  blood_chain_piece: {
    id: 'blood_chain_piece', name: '血锁残段', en: 'Blood-Chain Fragment', value: 0, quest: true,
    desc: '一截断下来的锁链，锁节里嵌着黑魔晶，断口上还留着猩红的痕迹。',
  },
  raider_name_note: {
    id: 'raider_name_note', name: '盗庙人的名字', en: "A Raider's Name", value: 0, quest: true,
    desc: '一张纸条，记着盗庙团里一个人的名字。凭它可以去找证人核对，进不了别处的门。',
  },
  debt_transfer: {
    id: 'debt_transfer', name: '债权转让书', en: 'Deed of Debt Transfer', value: 0, quest: true,
    desc: '富家子那笔赌债的转让凭证。买下债的人没有露面，是托代理付的钱。',
  },
  guild_key: {
    id: 'guild_key', name: '行会便门钥匙', en: 'Guild Side-Gate Key', value: 0, quest: true,
    desc: '从行会登记借出的一把钥匙，只开城里高庙的便门，开不了石龙门。用完要还。',
  },
  chamberlain_writ: {
    id: 'chamberlain_writ', name: '大宦官手令', en: "Grand Chamberlain's Writ", value: 0, quest: true,
    desc: '陆承礼以天楼首席代表的身份签发的手令，准你进高庙的检修廊。它管不到龙令。',
  },
  noriko_writ: {
    id: 'noriko_writ', name: '诺里科手令', en: "Noriko's Writ", value: 0, quest: true,
    desc: '诺里科签了名的手令，要鬼居的随员配合核查。庙祝得听它，天楼的便门却不认它。',
  },
  tunnel_sketch: {
    id: 'tunnel_sketch', name: '旧钻道草图', en: 'Old Drill-Tunnel Sketch', value: 0, quest: true,
    desc: '贝兰凭记忆画的草图，标着城里的洞口和它通到侧洞的位置。只看图找不到路，得贝兰带着走。',
  },
  dead_heart: {
    id: 'dead_heart', name: '死庙心', en: 'Dead Temple Heart', value: 0, quest: true,
    desc: '从庙祝手里夺回来的天楼庙心，已经染成猩红，不再跳了。',
  },
  sealed_drill: {
    id: 'sealed_drill', name: '缴获的寇拉希钻', en: 'Seized Korashi Drill', value: 0, quest: true,
    desc: '那一夜缴下的手持钻机，要紧的部件贴了封签。它要拿到圣岛当众展示。',
  },
  genchu_ledger: {
    id: 'genchu_ledger', name: '庙祝账册', en: "Shinaga's Ledger", value: 0, quest: true,
    desc: '庙祝随身的账册，记着他看管哪几座庙，在哪里用过锁。',
  },
  yanhe_token: {
    id: 'yanhe_token', name: '烟河的衣钵凭信', en: "Yanhe's Token", value: 0, quest: true,
    desc: '烟河给你的名分凭据，是一道不再勒人的水纹。它证明烟河认了你，不是兵器。',
  },
  pact_copy: {
    id: 'pact_copy', name: '圣岛和约副本', en: 'Copy of the Shengdao Accord', value: 0, quest: true,
    desc: '圣岛和约的一份副本，六条条件都签上了。拿给巡庙队、守门兵和河岸居民读，不给你征税征兵的权力。',
  },
  hunter_lamp: {
    id: 'hunter_lamp', name: '猎灵灯', en: "Spirit Hunter's Lamp", value: 0, quest: true,
    desc: '死庙心敲分以后做成的灯，你和六个徒弟各持一盏，这是你那一盏。它能示警，能照出灵。',
  },
};
