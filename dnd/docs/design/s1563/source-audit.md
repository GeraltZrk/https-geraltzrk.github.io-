# 埃纳尔资料来源核查

访问日期2026-12-03。官方模组为A层，Fandom为B层，项目中文词表为译名权威，Reddit为C层社区线索。没有把玩家攻略或二创当作正史。网页正文直接访问曾被robots限制，之后由根代理通过Fandom公开API取得wikitext。本剧来源URL、revision与SHA摘要见同目录`source-manifest.json`。完整下载档案仍保存在工作区`work/new-campaigns/`，不将完整网页正文复制进游戏。

| 等级 | 来源 | 本轮用途与限制 |
|---|---|---|
| A | [Aelnar事件](https://gitlab.com/anbennar/anbennar-eu4-dev/-/raw/new-master/events/Flavour_Aelnar_Z43.txt) | 全文件下载核读，aelnar.1文化变更、5王族死亡、6继位、26—33莉希尔后期、44—50各派、52/54/56/58姓氏版本 |
| A | [Aelnar本地化](https://gitlab.com/anbennar/anbennar-eu4-dev/-/raw/new-master/localisation/Flavour_Aelnar_Z43_l_english.yml) | 事件政治主张、人物表达、可玩分支；统治者口吻不当中立叙述 |
| A | [Aelnar任务](https://gitlab.com/anbennar/anbennar-eu4-dev/-/raw/new-master/missions/Aelnar_Missions.txt) | Z43_arca_ore后触发文化变更，战后路线条件 |
| A | [Rianvisa灾难](https://gitlab.com/anbennar/anbennar-eu4-dev/-/raw/new-master/common/disasters/aelnar_civil_war.txt) | 年份条件可变，不是固定1564必触发；可避免；star_elf参与灾难进度 |
| B | [Empire of Aelnar](https://anbennar.fandom.com/wiki/Empire_of_Aelnar) | API文件714.wiki，rev17057。1550年代建国、1567洛伦特干涉、1615泄密、1630灭国；明确否定幽灵附身理论 |
| B | [Modern Lorentish Timeline](https://anbennar.fandom.com/wiki/Modern_Lorentish_Timeline) | API6022.wiki，rev32724。1553建国、1564继承危机、1564—1570岛上起义、1564—1574血林主战阶段 |
| B | [Aldarian Seawatcher](https://anbennar.fandom.com/wiki/Aldarian_Seawatcher) | API6191.wiki，rev32744。1244生年、海精灵家族、1304弟弟生年、新增迁移细节；给1535年Bloomsdawn15日建国，和年表冲突。仍有未写完章节和占位，不照抄全部精确数字 |
| B | [Lithiel Oathkeeper](https://anbennar.fandom.com/wiki/Lithiel_Oathkeeper) | API4954.wiki，rev28010。月精灵出身后成星精灵、早期冒险者、别名Elissa；页面很短 |
| B | [Rianvisa](https://anbennar.fandom.com/wiki/Rianvisa) | API6195.wiki，rev32751。只有简介和人物名单，不提供战役详情 |
| B | [Calasandur Seawatcher](https://anbennar.fandom.com/wiki/Calasandur_Seawatcher) | API6192.wiki，rev33286，仅172字符，不足以证实弑亲阴谋 |
| B | [Kayd Obaith](https://anbennar.fandom.com/wiki/Kayd_Obaith) | API6193.wiki，rev33296，仅151字符 |
| B | [Dahvar Siltar](https://anbennar.fandom.com/wiki/Dahvar_Siltar) | API6194.wiki，rev33297，仅135字符 |
| B | [Aelthanas Freeman](https://anbennar.fandom.com/wiki/Aelthanas_Freeman) | API6196.wiki，rev33285，仅168字符 |
| B | [Sicrheior Rainsquall](https://anbennar.fandom.com/wiki/Sicrheior_Rainsquall) | API6197.wiki，rev33298，仅160字符 |
| B | [Elfrealm of Venáil](https://anbennar.fandom.com/wiki/Elfrealm_of_Ven%C3%A1il) | API683.wiki，rev32093，迁移前史 |
| B | [Soise Vió](https://anbennar.fandom.com/wiki/Soise_Vi%C3%B3) | API3271.wiki，rev16830。六道是战后思想整编，不写作1563既存统一宗教 |
| B | [Núr Dahvaraesa](https://anbennar.fandom.com/wiki/N%C3%BAr_Dahvaraesa) | API3375.wiki，rev16829。达瓦尔死亡使其未成固定正式宗教，与游戏可选胜利不混 |
| B | [Bloodgroves](https://anbennar.fandom.com/wiki/Bloodgroves) | API文件2610.wiki，rev30759，全文已取得；独立验收复读血律三原则、中介条件、奎内赫与饮血者区别及冬季红汁。 |
| B | [Sornicande](https://anbennar.fandom.com/wiki/Sornicande) | 索引读迁入群体、与洛伦特关系；不可当血林全体族群名 |
| 译名 | [Anbennar Chinese ver](https://steamcommunity.com/sharedfiles/filedetails/?id=2818493730) | 标准汉化公开说明；本项目词表已按其解码键值整理。没有伪称得到全部中文YML |
| C | [2026年Rianvisa路线讨论](https://www.reddit.com/r/Anbennar/comments/1ro9s4z/which_rianvisa_path_do_people_like_the_most/) | 有卡拉桑杜尔幕后杀人说法，未由已读原始证据证实，故不写为定论 |
| C | [2026年机制问答](https://www.reddit.com/r/Anbennar/comments/1ug42zv/how_does_aelnar_works/) | 引出可绕过内战的路线，已回查灾难和任务文件；玩家回答互相纠错，不直接当规则 |
| C | [2025年温和莉希尔讨论](https://www.reddit.com/r/Anbennar/comments/1m3ta19) | “good Lithiel”只是玩家简称，原文仍保留精灵等级地位，不译成种族平权乌托邦 |

限量原文锚点：官方事件给星精灵身份选择为“We are... Star Elves”；维基内战意译为“Enlightenment”；埃纳尔页形容附身解释为“now-disproved theories”。全文均以中文概述，未复制长段。

## 已发现且必须交付的差异

1. 建国1553／1550年代／新人物页1535年，不能虚构调和。
2. 内战主战段1564—1574与总页“数十年”并存，1574只作本剧终点。
3. 星精灵在模组中由建宫任务触发，不必等内战结束；项目仍要求内战正文称月精灵。
4. 四派首领的流亡招募姓氏与Wiki条目不同，不混成八个人。
5. 宫廷死亡与卡拉桑杜尔情报计划有证据，但“他杀了全家”尚无本轮一级证据。
6. 最新人物页仍未完稿，具体航船人数不是本剧战役兵数。

## 未覆盖项目

Venáil全部任务与中文全文、CK3中远期不相关细节、所有Fandom页面。不能把本研究包装成已穷尽整个安本纳尔世界。


## 独立验收复读（2026-12-03）

复读Bloodgroves全文（2610.wiki rev30759）、Bloodfeeder全文（2161.wiki rev24031）、Empire of Aelnar（714.wiki rev17057）与Modern Lorentish Timeline（6022.wiki rev32724）相关段。另回查官方aelnar.5.d、aelnar.6.d、aelnar.1文化变更及灾难年份条件。未发现本剧把卡拉桑杜尔弑亲、幽灵附身、奎内赫与饮血者同族同阵营写成事实。发现并修正的是两处场景动作时点、图鉴后世视角和正史后日谈互斥，详见独立审查audit-s1563.md。
