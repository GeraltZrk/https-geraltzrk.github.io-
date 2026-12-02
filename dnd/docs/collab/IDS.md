# 数据 id 速查

这份清单由 `node tools/list-ids.mjs` 生成，列出剧本里可以引用的现成 id。字段的含义见 `dnd/docs/DATA_GUIDE.md`，插图的 key 见 `dnd/docs/ART_GUIDE.md`。剧本自己新加的敌人和物品写在大纲第 16 节，由主控放进该剧本的 `enemies.js` 和 `items.js`。

条件里这样用：`race == 'elf'`、`subrace == 'sun_elf'`、`class in ['wizard','sorcerer']`、`bg == 'noble'`、`is.caster`。

## 种族（19 个）

| id | 名字 | 亚种（id 名字） | 标签 |
|---|---|---|---|
| `human` | 人类 | `damerian` 达梅里亚人，`lorentish` 洛伦特人，`alenic` 艾伦人，`escanni` 东坎诺人，`gerudian` 格鲁迪亚人，`bulwari` 布勒瓦尔人，`raheni` 罗祆人，`yan` 烟州人 | `is.human` |
| `elf` | 精灵 | `moon_elf` 月精灵，`sun_elf` 太阳精灵，`wood_elf` 木精灵，`sea_elf` 海精灵 | `is.elf` `is.longlived` `is.elfblood` |
| `half_elf` | 半精灵 | 无 | `is.halfelf` `is.elfblood` `is.longlived` |
| `dwarf` | 矮人 | `ruby_dwarf` 红宝石矮人，`silver_dwarf` 白银矮人，`stone_dwarf` 岩石矮人，`remnant_dwarf` 残堡矮人 | `is.dwarf` `is.longlived` `is.darkvision` |
| `halfling` | 半身人 | 无 | `is.halfling` `is.small` |
| `gnome` | 侏儒 | `cliff_gnome` 山崖侏儒，`creek_gnome` 河流侏儒 | `is.gnome` `is.small` `is.longlived` |
| `half_orc` | 半兽人 | 无 | `is.halforc` `is.greenskin` `is.monstrous` `is.darkvision` |
| `orc` | 兽人 | `green_orc` 绿皮兽人，`gray_orc` 灰皮兽人，`brown_orc` 棕皮兽人，`black_orc` 黑皮兽人 | `is.orc` `is.greenskin` `is.monstrous` `is.darkvision` |
| `goblin` | 地精 | 无 | `is.goblin` `is.greenskin` `is.small` `is.monstrous` `is.darkvision` |
| `hobgoblin` | 大地精 | 无 | `is.hobgoblin` `is.greenskin` `is.monstrous` `is.darkvision` |
| `kobold` | 狗头人 | `redscale` 红鳞，`bluescale` 蓝鳞，`greenscale` 绿鳞，`goldscale` 金鳞 | `is.kobold` `is.small` `is.monstrous` `is.beastfolk` `is.darkvision` |
| `gnoll` | 豺狼人 | 无 | `is.gnoll` `is.monstrous` `is.beastfolk` |
| `harpy` | 鹰身女妖 | 无 | `is.harpy` `is.monstrous` `is.beastfolk` `is.flyer` |
| `ogre` | 食人魔 | `fathide_ogre` 厚皮食人魔，`horned_ogre` 有角食人魔 | `is.ogre` `is.big` `is.monstrous` |
| `centaur` | 半人马 | 无 | `is.centaur` `is.big` `is.beastfolk` `is.monstrous` |
| `harimari` | 虎人 | `royal_harimari` 帝虎人，`primal_harimari` 初虎人，`serene_harimari` 宁虎人 | `is.harimari` `is.beastfolk` `is.darkvision` |
| `lizardfolk` | 蜥蜴人 | 无 | `is.lizardfolk` `is.monstrous` `is.beastfolk` `is.darkvision` |
| `ruinborn` | 遗迹精灵 | `taychendi` 泰琴德人，`kheionai` 刻伊俄奈人，`eordan` 奥尔丹德人，`ynnic` 洇河人 | `is.ruinborn` `is.elfblood` |
| `mechanim` | 机械人 | `insyaan_mechanim` 隐厦机械人，`wrought_mechanim` 仿造机械人 | `is.mechanim` `is.construct` |

## 职业（13 个）

| id | 名字 | 子职（id 名字） | 标签 |
|---|---|---|---|
| `fighter` | 战士 | `fighter_knight` 誓约骑士，`fighter_company` 兵团老兵 | `is.martial` |
| `barbarian` | 野蛮人 | `barbarian_reaver` 掠夺者，`barbarian_warband` 战帮斗士 | `is.martial` |
| `rogue` | 游荡者 | `rogue_shadowhand` 影手，`rogue_shadowdancer` 影舞者 | `is.martial` |
| `monk` | 武僧 | `monk_steward` 守刃僧，`monk_xia` 仙界侠客 | `is.martial` |
| `wizard` | 法师 | `wizard_council` 贤者会传人，`wizard_forbidden` 禁术师 | `is.caster` `is.arcane` |
| `sorcerer` | 术士 | `sorcerer_dragon` 龙血，`sorcerer_augur` 卜者之血 | `is.caster` `is.arcane` |
| `warlock` | 邪术师 | `warlock_archfey` 妖精之契，`warlock_infernal` 炼狱之契 | `is.caster` `is.arcane` `is.pact` |
| `cleric` | 牧师 | `cleric_regent` 王庭祭司，`cleric_sun` 太阳教祭司 | `is.caster` `is.divine` |
| `druid` | 德鲁伊 | `druid_veil` 帷幕之环，`druid_shifter` 换形之环 | `is.caster` `is.nature` |
| `bard` | 吟游诗人 | `bard_troubadour` 歌者堡诗人，`bard_skald` 斯卡尔德 | `is.caster` `is.arcane` `is.performer` |
| `paladin` | 圣武士 | `paladin_aldresia` 阿德蕾西娅骑士，`paladin_righteous` 正直之誓 | `is.martial` `is.caster` `is.divine` |
| `ranger` | 游侠 | `ranger_falah` 法拉赫猎手，`ranger_griffon` 狮鹫骑手 | `is.martial` `is.caster` `is.nature` |
| `artificer` | 奇械师 | `artificer_runesmith` 符文匠，`artificer_inventor` 侏儒机巧师 | `is.caster` `is.arcane` `is.artificer` |

## 背景（19 个）

`noble` 贵族（`is.noble`），`squire` 骑士扈从（`is.noble` `is.soldier`），`soldier` 老兵（`is.soldier`），`sellsword` 冒险团佣兵（`is.sellsword` `is.wanderer`），`scholar` 学者（`is.scholar`），`acolyte` 神殿侍祭（`is.faithful`），`criminal` 黑道（`is.criminal`），`sailor` 水手（`is.sailor` `is.commoner`），`merchant` 行商（`is.merchant`），`artisan` 行会匠人（`is.worker` `is.commoner`），`farmer` 庄户人（`is.commoner` `is.worker`），`hunter` 猎户（`is.wanderer` `is.commoner`），`entertainer` 卖艺人（`is.performer` `is.wanderer`），`urchin` 街头孤儿（`is.commoner` `is.criminal`），`pilgrim` 朝圣者（`is.faithful` `is.wanderer`），`apprentice` 法师学徒（`is.mage_trained` `is.scholar`），`miner` 矿工（`is.worker` `is.commoner`），`laborer` 做工的（`is.worker` `is.commoner`），`scribe` 笔杆子（`is.scholar` `is.commoner`）

## 通用敌人（138 个，按等级）

战斗里的敌人等级要和队伍相当。队伍等级见该剧本 `plan.json` 的 `levels`。

- **1 级**：`orc` 兽人战士，`goblin` 地精，`vagrant_bandit` 流民匪，`village_militia` 乡勇，`cutpurse` 扒手，`cult_initiate` 邪教新信徒，`grey_wolf` 灰狼，`goblin_skirmisher` 地精散兵，`kobold_trapper` 狗头人陷阱手，`bnunin` 洞穴巨兔，`pixie` 皮克西，`shrieker` 尖啸菇，`pestilent_zombie` 白疫行尸
- **2 级**：`thug` 打手，`man_at_arms` 武装扈兵，`archer` 弓手，`skeleton_legionary` 骷髅军团兵，`reaver_raider` 格鲁迪亚掠夺者，`enthralled_soldier` 受控士兵，`orc_raider` 兽人劫掠者，`harpy_raider` 鹰身女妖掠袭者，`wild_boar` 野猪，`line_rifleman` 线列步兵，`striker` 罢工工人，`bandit_chief` 土匪头子
- **3 级**：`sellsword` 佣兵，`crossbowman` 弩手，`bc_legionary` 黑卡斯塔诺军团兵，`orc_berserker` 兽人狂战士，`goblin_tinker` 地精工匠，`ghoul` 食尸鬼，`gnoll_corsair` 豺狼人海盗，`gnoll_slaver` 豺狼人奴贩，`kobold_dragon_cultist` 狗头人拜龙教徒，`redcap` 红帽子，`giant_spider` 巨型蜘蛛，`wexonard_footman` 威克斯步兵，`revolutionary` 革命党人，`grenadier` 掷弹兵，`lizardfolk_raider` 蜥蜴人海寇，`reaver_jarl` 掠夺者首领
- **4 级**：`knight` 骑士，`court_mage` 宫廷法师，`war_priest` 随军祭司，`witch_hunter` 猎巫人，`orc_shaman` 兽人萨满，`hobgoblin_legionary` 命令秩序军团兵，`marcher_veteran` 边区派老兵，`gawedi_ranger` 加韦德游侠，`brown_bear` 棕熊，`dryad` 树精，`dragoon` 龙骑兵，`ruinborn_warrior` 遗迹精灵战士，`fleshwrought_beast` 塑肉兽，`makata_ganger` 马卡塔帮众，`centaur_outrider` 半人马骑射手，`orc_warlord` 兽人军阀
- **5 级**：`assassin` 刺客，`noble_duellist` 贵族决斗者，`merc_captain` 佣兵队长，`lorentish_knight` 洛伦特骑士，`jaddari_lightbringer` 贾达尔光明使者，`rival_blade` 对头冒险团剑手，`rival_mage` 对头冒险团法师，`werewolf` 狼人，`green_hag` 绿鬼婆，`ogre` 食人魔，`wight` 尸妖，`hook_horror` 钩爪怪，`secret_police` 秘密警察，`artificer_engineer` 奇械工程师，`seedthrall` 种奴，`harimari_duelist` 虎人武者，`necromancer` 死灵法师
- **6 级**：`war_mage` 战斗法师，`troll` 巨魔，`griffon` 狮鹫，`wyvern` 双足飞龙，`war_mechanim` 战斗机械人，`airship_marine` 飞艇陆战队，`deep_crow` 深渊鸦，`vampire_spawn` 吸血鬼仆从，`challumata` 青铜守像，`hobgoblin_banneret` 命令秩序旗官，`drakon` 岩龙，`fire_elemental` 火元素，`infernal_tormentor` 地狱刑吏，`basilisk` 蛇怪，`hag_mother` 鬼婆之母
- **7 级**：`wyvern_rider` 弗恩双足飞龙骑手，`annis_hag` 安妮丝鬼婆，`steam_construct` 蒸汽魔像，`treant` 树人，`ettin` 双头巨人，`manticore` 蝎尾狮，`gorebeak` 血喙钩爪怪，`air_elemental` 风元素，`hedine_temptress` 赫丁的魅魔，`effelai_strangler` 伊菲莱绞杀藤，`wendigo` 温迪戈，`archmage` 大法师
- **8 级**：`hill_giant` 丘陵巨人，`rune_golem` 符文魔像，`sea_serpent` 海蛇怪，`vampire` 吸血鬼，`night_hag` 夜鬼婆，`bheur_hag` 冬鬼婆，`young_dragon` 年轻的龙，`wroth_knight` 怒王子的骑士，`shaytan` 沙伊坦，`precursor_sentinel` 先驱哨兵，`obsidian_runeguard` 黑曜石符文卫，`witch_king` 巫师王
- **9 级**：`efreet` 伊夫利特，`frost_giant` 霜巨人，`hydra` 多头蛇，`xhazob_demon` 哈佐布恶魔，`blackened_knight` 焦黑王子的骑士，`bellowing_soul` 嚎魂，`purple_worm` 紫虫，`death_knight` 死亡骑士，`great_mechanim` 巨型机械人
- **10 级**：`djinn` 镇尼，`marid` 马立德，`fire_giant` 火巨人，`roc` 大鹏，`mantle_serpent` 地幔蛇，`precursor_warden` 先驱典狱，`demilich` 半巫妖，`infernal_champion` 地狱王庭的勇士
- **11 级**：`kraken` 克拉肯，`vault_golem` 远古守库魔像，`errant_prince` 游荡亲王，`adult_dragon` 成年巨龙，`lich` 巫妖
- **12 级**：`arzakathn_child` 阿扎卡斯之子，`runefather_guard` 符文之父近卫，`precursor_guardian` 先驱守护者

## 通用物品（164 个）

- **武器**：`unarmed` 拳脚，`club` 木棒，`dagger` 匕首，`handaxe` 手斧，`mace` 钉头锤，`quarterstaff` 长棍，`spear` 长矛，`sling` 投石索，`shortbow` 短弓，`light_crossbow` 轻弩，`shortsword` 短剑，`scimitar` 弯刀，`rapier` 刺剑，`longsword` 长剑，`battleaxe` 战斧，`warhammer` 战锤，`greatsword` 双手剑，`greataxe` 巨斧，`maul` 巨锤，`halberd` 长戟，`lance` 骑枪，`longbow` 长弓，`heavy_crossbow` 重弩，`hand_crossbow` 手弩，`wand` 魔杖，`holy_symbol` 圣徽，`arquebus` 火绳枪，`pistol` 手枪，`musket` 燧发步枪，`rifle` 线膛步枪，`revolver` 转轮手枪，`saber` 军刀，`staff` 木杖，`hold_battleaxe` 山堡锻钢战斧，`hold_warhammer` 山堡符文战锤，`precursor_longsword` 先驱钢长剑，`precursor_spellblade` 先驱咒刃，`elven_longbow` 精灵传家长弓，`rosemetal_rapier` 玫瑰钢刺剑，`rose_knight_lance` 玫瑰骑士骑枪，`rosemetal_saber` 玫瑰钢军刀，`legion_shortsword` 卡斯塔诺军团短剑，`ebonsteel_greataxe` 乌钢巨斧，`ebonsteel_greatsword` 乌钢双手剑，`damestear_dagger` 达姆斯塔尔匕首，`damestear_longsword` 达姆斯塔尔刃长剑，`command_halberd` 命令秩序制式长戟，`command_arquebus` 命令秩序火绳枪，`sparkdrive_rifle` 火驱枪，`sparkdrive_mk2` 火驱枪二型，`factory_rifle` 工厂线膛枪，`wandlock_pistol` 魔杖枪，`magister_wand` 魔导院魔杖，`corinite_holy_symbol` 科琳教红剑圣徽，`regent_court_mace` 摄政王庭祝圣钉锤，`calindal` 卡林达尔，`dinatoldir` 迪纳托迪尔，`dinatoldir_spearhead` 迪纳托迪尔矛头，`saerasyar` 塞拉斯亚尔，`humacs_mace` 胡马克的圣锤，`ulrics_lance` 乌尔里克之枪，`bjarnrik_sword` 比亚恩国乌钢剑，`moorsword` 沼地剑
- **护甲**：`padded` 棉甲，`leather` 皮甲，`studded` 镶钉皮甲，`hide` 兽皮甲，`chain_shirt` 链甲衫，`scale` 鳞甲，`breastplate` 胸甲，`half_plate` 半身板甲，`ring_mail` 环甲，`chain_mail` 链甲，`splint` 条板甲，`plate` 全身板甲，`chain` 链甲，`hold_chain` 山堡链甲，`hold_plate` 山堡符文板甲，`rosemetal_breastplate` 玫瑰钢胸甲，`rose_knight_halfplate` 玫瑰骑士半身甲，`elven_mail` 先驱精灵链衫，`legion_splint` 卡斯塔诺军团条板甲，`ebonsteel_plate` 乌钢板甲，`command_scale` 命令秩序鳞甲，`khenak_cuirass` 克纳克胸甲
- **盾**：`shield` 盾牌，`hold_shield` 山堡钢盾，`corintar_shield` 科琳塔尔红盾
- **消耗品**：`healing_potion` 治疗药水，`greater_healing_potion` 强效治疗药水，`superior_healing_potion` 极效治疗药水，`antidote` 解毒剂，`bandage` 绷带与药膏，`holy_water` 圣水，`alchemist_fire` 炼金火，`acid_flask` 强酸瓶，`flash_powder` 闪光粉，`potion` 治疗药水，`heroism_draught` 英雄药剂，`haste_potion` 加速药剂，`stoneskin_potion` 石肤药剂，`troll_blood_tonic` 巨魔血酊，`damestear_dust` 达姆斯塔尔粉，`strong_antitoxin` 矮人解毒烈酒，`corinite_holy_oil` 科琳教圣油，`regent_anointing_oil` 王庭膏油，`blessed_water_jar` 大罐圣水，`magebane_grenade` 破法弹，`goblin_bomb` 地精炸药包，`kobold_storm_jar` 狗头人雷瓶，`gnomish_smoke_bomb` 侏儒烟雾弹，`sulfur_grenade` 炼狱硫磺弹，`scroll_magic_missile` 魔法飞弹卷轴，`scroll_fireball` 火球卷轴，`scroll_hold_person` 定身卷轴，`scroll_banishment` 放逐卷轴，`scroll_mass_healing` 群体治疗卷轴，`scroll_dispel` 解咒卷轴，`rubenaire_red` 鲁本奈尔红酒，`krakzol_ale` 酒匠大厅烈麦酒，`candor_ale` 坎多尔酒，`halfling_pie` 半身人肉派，`yanshen_tea` 烟州大叶茶
- **饰品和杂项装备**：`ruby_crown` 洛伦特红宝石王冠，`iron_crown_gawed` 加韦德铁王冠，`swansong` 天鹅歌，`compass_galsheah` 加尔希亚号的精灵罗盘，`pearl_of_dame` 月神明珠，`ladys_eagle` 夫人之鹰，`book_of_canrec` 坎雷克之书，`blood_of_ryala` 丽雅拉之血，`eye_of_the_dame` 月神之眼，`regent_court_token` 摄政王庭圣牌，`sun_cult_amulet` 太阳崇拜日轮护符，`corinite_red_cloak` 科琳教红披风，`ward_runestone` 矮人守护符文石，`vigor_runestone` 矮人坚韧符文石，`merchant_citrine` 矮人商人的黄水晶，`halfling_luck_knot` 半身人幸运结，`elven_cloak` 月精灵披风，`orc_tusk_string` 兽人獠牙串，`gnomish_spectacles` 侏儒多片眼镜，`gnomish_shock_glove` 侏儒电击手套，`gerudian_mantle` 格鲁迪亚熊皮披肩，`healers_satchel` 医者药囊，`magisterium_signet` 魔导院徽戒，`damestear_ring` 达姆斯塔尔戒指，`pocket_watch` 黄铜怀表，`gas_mask` 奇械防毒面罩
- **其他**：`dame_pennies` 一袋月神银便士，`gold_crowns` 一卷金克朗，`small_country_coins` 一串小人国铜币，`castanorian_gold` 卡斯塔诺古金币，`asra_bank_draft` 阿斯拉银行汇票，`deranne_share` 德冉恩贸易公司股票，`vanbury_bond` 范伯里行会债券，`west_ruby` 红宝石领的红宝石，`rose_brooch` 洛伦特玫瑰胸针，`precursor_fragment` 先驱精灵遗物残件，`calindal_shard` 卡林达尔碎片，`cairn_stone` 试炼山宝石冢的宝石，`gem_of_asra` 阿斯拉宝石，`sapphire_key` 纳斯蓝宝石钥匙，`lunetein_carillon` 卢内泰因号钟琴

## 头像（828 张）

多数头像的 key 是 `<图集>_<角色>`，女性在后面加 `_f`，例如 `sun_elf_court_mage` 和 `sun_elf_court_mage_f`。下表每个图集列出有哪些角色，标“有女”的另有 `_f` 版本。有的图集不照这个规则，表里直接给出完整的 key，照抄就行。准确的清单在 `dnd/js/data/art.js` 的 `ART.portraits`。

- `ashhana_lizardfolk`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `black_orc`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `bluescale_kobold`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `brown_orc`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `bulwari`：court_mage（有女）
- `caamas`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `dwarven`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `exodus_goblin`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `human`（不照规则，下面是完整的 key）：`gen_human_knight_f`、`gen_human_knight_m`、`gen_human_mage_f`、`gen_human_mage_m`、`gen_human_rogue_f`、`gen_human_rogue_m`
- `giantkind`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `gnoll`：army_reformer（有女）、artist（有女）、commandant（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `gnome`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `goldscale_kobold`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `gray_orc`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `green_orc`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `greenscale_kobold`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `halessi`：court_mage（有女）
- `harimari`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `harpy`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `hobgoblin`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `insyaan_mainlander`：court_mage（有女）
- `kheionai`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `lizardfolk`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `mechanim`：army_reformer、artist、commandant、court_mage、diplomat、grand_captain、inquisitor、natural_scientist、navigator、philosopher、spymaster、statesman、theologian、trader
- `ogre`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `oni`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `peitar`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `raheni`：court_mage（有女）
- `redscale_kobold`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `sarhali`：court_mage（有女）
- `selphereg`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `snecboth`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `southeast_halessi`：court_mage（有女）
- `sun_elf`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `taychendi`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `tuathak`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
- `vyzemby`：army_reformer（有女）、artist（有女）、commandant（有女）、court_mage（有女）、diplomat（有女）、grand_captain（有女）、inquisitor（有女）、natural_scientist（有女）、navigator（有女）、philosopher（有女）、spymaster（有女）、statesman（有女）、theologian（有女）、trader（有女）
