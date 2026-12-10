import { CombatClassId9 } from './combatClassSystemV7Data';
import { HERO_CLASS_ASSIGNMENTS_180_V7 } from './heroClassAssignments180V7';

export type DynamicBattlefield12Id =
  | 'ENV_01_MONGOL_STEPPE'
  | 'ENV_02_DESERT_GOBI'
  | 'ENV_03_GREAT_WALL_FORTRESS'
  | 'ENV_04_HIGH_MOUNTAIN_GORGE'
  | 'ENV_05_NAVAL_COAST_DECK'
  | 'ENV_06_NIGHT_FOREST_FOG'
  | 'ENV_07_FROZEN_STEPPE_LAKE'
  | 'ENV_08_TROPICAL_JUNGLE_TEMPLE'
  | 'ENV_09_AFRICAN_SAVANNA_BAOBAB'
  | 'ENV_10_ROMAN_COLOSSEUM_PALACE'
  | 'ENV_11_DARK_CASTLE_THUNDER'
  | 'ENV_12_NEW_WORLD_CANYON_SMOKE';

export type WeatherFxType =
  | 'STEPPE_WIND_POLLEN'
  | 'SANDSTORM_DRIFT'
  | 'TORCH_EMBERS'
  | 'MOUNTAIN_MIST'
  | 'SEA_SPRAY'
  | 'NIGHT_HEAVY_FOG'
  | 'BLIZZARD_SNOW'
  | 'JUNGLE_SPORES'
  | 'SAVANNA_HEAT_DUST'
  | 'COLOSSEUM_PETALS'
  | 'THUNDER_RAIN'
  | 'CANNON_SMOKE_SPARKS';

export interface DynamicBattlefield12Spec {
  id: DynamicBattlefield12Id;
  number: number;
  categoryGroup: 'CORE_6' | 'EXPANSION_6';
  nameMn: string;
  nameEn: string;
  clanWarCityMn: string;
  weatherNameMn: string;
  weatherFxType: WeatherFxType;
  bossesAndFeaturedHeroesMn: string;
  recommendedHeroCodes: string[]; // 6 optimal heroes from the 272 database for this Clan War city!
  enemyBossHeroCodes: string[]; // 6 thematic enemy defenders for this terrain
  favoredCombatClasses: CombatClassId9[]; // 9 Combat Class system favored classes
  penalizedCombatClasses: CombatClassId9[]; // 9 Combat Class system penalized classes
  buffTitleMn: string;
  buffBonusPct: number;
  buffDescriptionMn: string;
  debuffTitleMn: string;
  debuffPenaltyPct: number;
  debuffDescriptionMn: string;
  preBattleTopBannerTextMn: string;
  roadGradientCss: string;
  leftWallGradientCss: string;
  rightWallGradientCss: string;
  weatherTintCss: string;
  accentHex: string;
  paintedBgUrl: string;
  painterlyAiPromptEn: string;
}

export const DYNAMIC_BATTLEFIELDS_12: Record<
  DynamicBattlefield12Id,
  DynamicBattlefield12Spec
> = {
  ENV_01_MONGOL_STEPPE: {
    id: 'ENV_01_MONGOL_STEPPE',
    number: 1,
    categoryGroup: 'CORE_6',
    nameMn: '1. Монголын Өргөн Тал',
    nameEn: 'Mongolian Wide Steppe',
    clanWarCityMn: 'Хархорум Хот (Karakorum)',
    weatherNameMn: 'Тал нутгийн салхи ба нарны туяа',
    weatherFxType: 'STEPPE_WIND_POLLEN',
    bossesAndFeaturedHeroesMn: 'Чингис Хаан, Модун Шаньюй, Сүбээдэй, Билгэ Хаган, Аттила',
    recommendedHeroCodes: ['HC_001', 'HC_003', 'HC_004', 'HC_005', 'CAND_001', 'CAND_002'],
    enemyBossHeroCodes: ['HC_012', 'HC_014', 'HC_034', 'HC_031', 'HC_037', 'HC_023'],
    favoredCombatClasses: ['cavalry', 'archer'],
    penalizedCombatClasses: ['guardian', 'siege_artillery'],
    buffTitleMn: 'Морьт Цэрэг (cavalry) & Харваач (archer) +25%',
    buffBonusPct: 25,
    buffDescriptionMn:
      'Морьт цэрэг (cavalry), Морьт харваач (archer) болон Тал Нутгийн Эзэд бүлгийн баатруудын хурд (SPD) ба довтолгоо (ATK) +25% өснө.',
    debuffTitleMn: 'Танк (guardian) & Их Буу (siege_artillery) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Хүнд хуягт Танк (guardian) болон Бүслэлтийн их буу (siege_artillery) задгай өргөн талд маневр дутаж удааширна (SPD/DEF -15%).',
    preBattleTopBannerTextMn:
      'Газар орон: Монголын Өргөн Тал (Морьт цэрэг & Харваач +25% | Танк & Их буу -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #98a856 0%, #c8c170 35%, #b8a458 70%, #7d7336 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #212916 0%, #3d4a28 75%, #58693b 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #212916 0%, #3d4a28 75%, #58693b 100%)',
    weatherTintCss: 'rgba(250, 204, 21, 0.14)',
    accentHex: '#eab308',
    paintedBgUrl: '/src/assets/images/battlefield_mongol_steppe_1794995829528.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, wide Mongolian steppe dirt trail flanked by golden feather grass, traditional white ger tents and Nine White Banners on left and right margins, clean uncluttered center composition for 6v6 card placement, polished painterly semi-realistic digital painting, no 3D render, no photo, no text',
  },
  ENV_02_DESERT_GOBI: {
    id: 'ENV_02_DESERT_GOBI',
    number: 2,
    categoryGroup: 'CORE_6',
    nameMn: '2. Элсэн Цөл ба Говь',
    nameEn: 'Desert & Gobi Dunes',
    clanWarCityMn: 'Багдад / Каир Хот (Baghdad & Cairo)',
    weatherNameMn: 'Элсэн шуурга хийсэх (Sandstorm)',
    weatherFxType: 'SANDSTORM_DRIFT',
    bossesAndFeaturedHeroesMn: 'Саладин, Рамсес II, Доголон Төмөр, Сулейман, Бейбарс',
    recommendedHeroCodes: ['HC_021', 'HC_023', 'CAND_082', 'CAND_044', 'HC_024', 'HC_022'],
    enemyBossHeroCodes: ['HC_015', 'HC_011', 'HC_014', 'HC_034', 'HC_033', 'HC_005'],
    favoredCombatClasses: ['cavalry', 'assassin'],
    penalizedCombatClasses: ['archer', 'healer_support'],
    buffTitleMn: 'Морьт/Тэмээт (cavalry) & Ассасин (assassin) CRIT +30%',
    buffBonusPct: 30,
    buffDescriptionMn:
      'Морьт/Тэмээт цэрэг (cavalry), элсэн манхны Ассасин (assassin) болон Цөлийн Арслангууд бүлгийн критикал цохилт (CRIT) +30% өснө.',
    debuffTitleMn: 'Харваач (archer) & Эмч (healer_support) -20%',
    debuffPenaltyPct: 20,
    debuffDescriptionMn:
      'Элсэн шуурганаас болж Харваачдын (archer) онох магадлал болон Эмч нарын (healer_support) алсын дэмжлэг -20% буурна.',
    preBattleTopBannerTextMn:
      'Газар орон: Элсэн Цөл ба Говь (Морьт & Ассасин +30% CRIT | Харваач & Эмч -20%)',
    roadGradientCss:
      'linear-gradient(180deg, #c98a3e 0%, #e6b86e 35%, #d99f4e 70%, #9e6825 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #3b2310 0%, #663d1b 75%, #8f5829 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #3b2310 0%, #663d1b 75%, #8f5829 100%)',
    weatherTintCss: 'rgba(245, 158, 11, 0.22)',
    accentHex: '#f59e0b',
    paintedBgUrl: '/src/assets/images/battlefield_desert_gobi_dunes_1794996094278.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, sunlit desert sand road between weathered sandstone ruins, oasis palms and brass lanterns on left and right borders, light drifting sand haze, clean uncluttered center composition for 6v6 card placement, polished painterly semi-realistic digital painting, no 3D render, no photo',
  },
  ENV_03_GREAT_WALL_FORTRESS: {
    id: 'ENV_03_GREAT_WALL_FORTRESS',
    number: 3,
    categoryGroup: 'CORE_6',
    nameMn: '3. Хятадын Цагаан Хэрэм / Цайз',
    nameEn: 'Great Wall & Fortress Ramparts',
    clanWarCityMn: 'Бээжин / Чанъань Хот (Beijing)',
    weatherNameMn: 'Цайзын галт бамбар ба утаа',
    weatherFxType: 'TORCH_EMBERS',
    bossesAndFeaturedHeroesMn: 'Хубилай Хаан, Цинь Ши Хуанди, Гуань Юй, Сүн Цзы, Жугэ Лян',
    recommendedHeroCodes: ['HC_002', 'HC_032', 'HC_034', 'HC_033', 'HC_037', 'CAND_061'],
    enemyBossHeroCodes: ['HC_001', 'HC_003', 'HC_005', 'HC_006', 'CAND_001', 'HC_004'],
    favoredCombatClasses: ['archer', 'spear_phalanx', 'strategist'],
    penalizedCombatClasses: ['cavalry'],
    buffTitleMn: 'Харваач (archer), Жадчин (spear) & Стратегич +25%',
    buffBonusPct: 25,
    buffDescriptionMn:
      'Хэрэм цайз дээр Харваач (archer), Жадчин (spear_phalanx) болон Стратегич (strategist) ангиллын хамгаалалт, тусгал +25% нэмэгдэнэ.',
    debuffTitleMn: 'Морьт Цэргийн (cavalry) Дайралт -20%',
    debuffPenaltyPct: 20,
    debuffDescriptionMn: 'Чулуун хэрэм цайз дээр Морьт цэргийн (cavalry) цэнэглэлт ба хурд -20% буурна.',
    preBattleTopBannerTextMn:
      'Газар орон: Цагаан Хэрэм / Цайз (Харваач, Жадчин, Стратегич +25% | Морьт -20%)',
    roadGradientCss:
      'linear-gradient(180deg, #78716c 0%, #a8a29e 35%, #8a837e 70%, #57534e 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #1c1917 0%, #383330 75%, #524b47 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #1c1917 0%, #383330 75%, #524b47 100%)',
    weatherTintCss: 'rgba(239, 68, 68, 0.14)',
    accentHex: '#ef4444',
    paintedBgUrl: '/src/assets/images/battlefield_great_wall_fortress_1794995832678.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, wide stone brick walkway atop the ancient Great Wall fortress, crenellated stone battlements, bronze braziers and crimson war banners on left and right sides, clean uncluttered center composition for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_04_HIGH_MOUNTAIN_GORGE: {
    id: 'ENV_04_HIGH_MOUNTAIN_GORGE',
    number: 4,
    categoryGroup: 'CORE_6',
    nameMn: '4. Өндөр Уулс ба Хавцал',
    nameEn: 'High Mountain Gorge & Pass',
    clanWarCityMn: 'Фермопил / Альпийн Даваа (Thermopylae)',
    weatherNameMn: 'Уулын хүйтэн манан ба салхи',
    weatherFxType: 'MOUNTAIN_MIST',
    bossesAndFeaturedHeroesMn: 'Леонид Хаан, Ганнибал, Александр, Скандербег',
    recommendedHeroCodes: ['HC_014', 'HC_016', 'HC_011', 'CAND_017', 'HC_004', 'HC_015'],
    enemyBossHeroCodes: ['CAND_036', 'CAND_037', 'HC_012', 'HC_013', 'HC_031', 'HC_005'],
    favoredCombatClasses: ['guardian', 'spear_phalanx', 'swordsman'],
    penalizedCombatClasses: ['siege_artillery', 'archer'],
    buffTitleMn: 'Танк (guardian), Жадчин (spear) & Илдчин DEF +25%',
    buffBonusPct: 25,
    buffDescriptionMn:
      'Нарийн хавцалд Танк (guardian), Жадчин/Фаланга (spear_phalanx) ба Илдчин (swordsman) ангиллын хамгаалалт үл эвдрэх бат бөх (+25% DEF) болно.',
    debuffTitleMn: 'Их Буу (siege_artillery) & Харваач (archer) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Уулын манан ба хавцал дотор алсын зайн Их буу (siege_artillery) болон Харваачдын (archer) тусгал хязгаарлагдана (-15%).',
    preBattleTopBannerTextMn:
      'Газар орон: Өндөр Уулс ба Хавцал (Танк, Жадчин, Илдчин +25% DEF | Их буу & Харваач -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #64748b 0%, #94a3b8 35%, #76879e 70%, #475569 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #0f172a 0%, #1e293b 75%, #334155 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #0f172a 0%, #1e293b 75%, #334155 100%)',
    weatherTintCss: 'rgba(148, 163, 184, 0.2)',
    accentHex: '#38bdf8',
    paintedBgUrl: '/src/assets/images/battlefield_mountain_gorge_pass_1794996096733.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, narrow rocky mountain gorge pass with steep granite cliffs on left and right margins, light mountain mist, clean flat stone road in center for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_05_NAVAL_COAST_DECK: {
    id: 'ENV_05_NAVAL_COAST_DECK',
    number: 5,
    categoryGroup: 'CORE_6',
    nameMn: '5. Далайн Эрэг ба Усан Онгоц',
    nameEn: 'Naval Warship Deck & Coast',
    clanWarCityMn: 'Хансан Булан / Константинополь (Hansan & Bosporus)',
    weatherNameMn: 'Далайн давлагаа ба усны цацраг',
    weatherFxType: 'SEA_SPRAY',
    bossesAndFeaturedHeroesMn: 'Ли Сунсин, Чжэн Хэ, Рагнар Лодброк, Хайреддин Барбаросса',
    recommendedHeroCodes: ['HC_036', 'HC_018', 'CAND_073', 'CAND_045', 'CAND_025', 'HC_031'],
    enemyBossHeroCodes: ['HC_001', 'HC_003', 'HC_014', 'HC_023', 'HC_034', 'HC_012'],
    favoredCombatClasses: ['siege_artillery', 'strategist', 'archer'],
    penalizedCombatClasses: ['cavalry', 'spear_phalanx'],
    buffTitleMn: 'Их Буу (siege), Стратегич & Харваач +30%',
    buffBonusPct: 30,
    buffDescriptionMn:
      'Хөлөг онгоцны тавцан дээр Их буу/Галт зэвсэг (siege_artillery), Стратегич (strategist) болон Харваач (archer) +30% хүчирхэгжинэ.',
    debuffTitleMn: 'Морьт Цэрэг (cavalry) & Жадчин (spear) -20%',
    debuffPenaltyPct: 20,
    debuffDescriptionMn:
      'Хөлөг онгоцны тавцан дээр Морьт цэрэг (cavalry) болон урт жадны Фаланга (spear_phalanx) байрлал барихад тохиромжгүй (-20%).',
    preBattleTopBannerTextMn:
      'Газар орон: Далайн Эрэг ба Усан Онгоц (Их буу, Стратегич, Харваач +30% | Морьт & Жадчин -20%)',
    roadGradientCss:
      'linear-gradient(180deg, #7c5836 0%, #9e734b 35%, #8a623d 70%, #5c3f24 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #082f49 0%, #0369a1 65%, #38bdf8 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #082f49 0%, #0369a1 65%, #38bdf8 100%)',
    weatherTintCss: 'rgba(56, 189, 248, 0.18)',
    accentHex: '#0ea5e9',
    paintedBgUrl: '/src/assets/images/battlefield_naval_deck_1794996056253.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, wide weathered wooden warship deck in the center flanked by crashing turquoise ocean waves, ship railings and bronze cannons on left and right edges, clean center deck for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_06_NIGHT_FOREST_FOG: {
    id: 'ENV_06_NIGHT_FOREST_FOG',
    number: 6,
    categoryGroup: 'CORE_6',
    nameMn: '6. Шөнийн Ой ба Манан',
    nameEn: 'Night Bamboo Forest & Fog',
    clanWarCityMn: 'Кёото / Ига Ой (Kyoto Night Forest)',
    weatherNameMn: 'Шөнийн өтгөн манан татах',
    weatherFxType: 'NIGHT_HEAVY_FOG',
    bossesAndFeaturedHeroesMn: 'Ода Нобунага, Хаттори Ханзо, Жеронимо, Томоэ Годзэн, Миямото Мусаши',
    recommendedHeroCodes: ['HC_031', 'CAND_096', 'CAND_055', 'HC_035', 'CAND_138', 'HC_005'],
    enemyBossHeroCodes: ['HC_014', 'HC_012', 'HC_034', 'HC_002', 'HC_021', 'HC_037'],
    favoredCombatClasses: ['assassin', 'swordsman'],
    penalizedCombatClasses: ['healer_support', 'siege_artillery'],
    buffTitleMn: 'Ассасин (assassin) & Илдчин (swordsman) +35%',
    buffBonusPct: 35,
    buffDescriptionMn:
      'Шөнийн мананд Ассасин (assassin) болон Отолтын Илдчин (swordsman) нарын эхний дайралт ба CRIT +35% хүчтэй болно.',
    debuffTitleMn: 'Эмч (healer_support) & Их Буу (siege) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Харанхуй манан дотор Эмч нарын (healer_support) амь нөхөх хүрээ болон Их бууны (siege_artillery) онилгоо -15% багасна.',
    preBattleTopBannerTextMn:
      'Газар орон: Шөнийн Ой ба Манан (Ассасин & Илдчин +35% | Эмч & Их буу -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #1e293b 0%, #334155 35%, #273549 70%, #0f172a 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #020617 0%, #0f172a 75%, #1e293b 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #020617 0%, #0f172a 75%, #1e293b 100%)',
    weatherTintCss: 'rgba(167, 139, 250, 0.2)',
    accentHex: '#a78bfa',
    paintedBgUrl: '/src/assets/images/battlefield_night_forest_mist_1794996053967.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, moonlit forest dirt path flanked by dark pine and bamboo trees, stone lanterns and drifting silver night fog on left and right margins, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_07_FROZEN_STEPPE_LAKE: {
    id: 'ENV_07_FROZEN_STEPPE_LAKE',
    number: 7,
    categoryGroup: 'EXPANSION_6',
    nameMn: '7. Цаст Талын Өвөл ба Мөсөн Нуур',
    nameEn: 'Frozen Steppe & Ice Lake',
    clanWarCityMn: 'Новгород / Чуд Нуур (Novgorod Ice Lake)',
    weatherNameMn: 'Хөлдсөн гол ба цасан шуурга (Blizzard)',
    weatherFxType: 'BLIZZARD_SNOW',
    bossesAndFeaturedHeroesMn: 'Бат хаан, Александр Невский, Дмитрий Донской, Кутузов, Суворов',
    recommendedHeroCodes: ['HC_007', 'CAND_029', 'CAND_030', 'CAND_033', 'CAND_034', 'HC_003'],
    enemyBossHeroCodes: ['HC_013', 'HC_012', 'HC_015', 'CAND_021', 'CAND_022', 'HC_014'],
    favoredCombatClasses: ['guardian', 'healer_support', 'strategist'],
    penalizedCombatClasses: ['cavalry', 'assassin'],
    buffTitleMn: 'Танк (guardian), Эмч (healer) & Стратегич +20%',
    buffBonusPct: 20,
    buffDescriptionMn:
      'Цасан шуурганд Танк (guardian), Эмч/Дэмжигч (healer_support), Стратегич (strategist) болон Тал нутгийн баатруудын тэсвэр, хамгаалалт +20% өснө.',
    debuffTitleMn: 'Хүнд Морьт (cavalry) & Ассасин (assassin) -20%',
    debuffPenaltyPct: 20,
    debuffDescriptionMn:
      'Хөлдсөн мөсөн дээр Морьт цэрэг (cavalry) болон Ассасин (assassin) хальтирч хурд нь -20% буурна.',
    preBattleTopBannerTextMn:
      'Газар орон: Цаст Талын Өвөл ба Мөсөн Нуур (Танк, Эмч, Стратегич +20% | Морьт & Ассасин -20%)',
    roadGradientCss:
      'linear-gradient(180deg, #93c5fd 0%, #dbeafe 35%, #bfdbfe 70%, #60a5fa 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #1e3a8a 0%, #2563eb 75%, #93c5fd 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #1e3a8a 0%, #2563eb 75%, #93c5fd 100%)',
    weatherTintCss: 'rgba(224, 242, 254, 0.28)',
    accentHex: '#60a5fa',
    paintedBgUrl: '/src/assets/images/battlefield_frozen_lake_glacier_1794995835963.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, cracked frozen ice lake road in the center flanked by snow-covered banks, pine trees and winter blizzard snow flurries on left and right edges, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_08_TROPICAL_JUNGLE_TEMPLE: {
    id: 'ENV_08_TROPICAL_JUNGLE_TEMPLE',
    number: 8,
    categoryGroup: 'EXPANSION_6',
    nameMn: '8. Халуун Ширэнгэн Ой ба Бадамлянхуа Сүм',
    nameEn: 'Tropical Jungle & Lotus Temple',
    clanWarCityMn: 'Дели / Тханг Лонг Хот (Delhi & Thang Long)',
    weatherNameMn: 'Ширэнгэн ойн чийг ба бадамлянхуа тоос',
    weatherFxType: 'JUNGLE_SPORES',
    bossesAndFeaturedHeroesMn:
      'Ашока, Чандрагупта, Рани Лакшмибай, Чан Хынг Дао, Трүнг эгч дүүс, Ле Лой',
    recommendedHeroCodes: ['HC_039', 'CAND_101', 'CAND_105', 'CAND_080', 'CAND_115', 'CAND_116'],
    enemyBossHeroCodes: ['HC_002', 'HC_011', 'HC_012', 'HC_003', 'HC_014', 'HC_023'],
    favoredCombatClasses: ['spear_phalanx', 'healer_support', 'assassin'],
    penalizedCombatClasses: ['cavalry', 'siege_artillery'],
    buffTitleMn: 'Жадчин (spear), Эмч (healer) & Ассасин +25%',
    buffBonusPct: 25,
    buffDescriptionMn:
      'Ширэнгэн ойд Жадчин/Заан ангилал (spear_phalanx), Эмч/Домч (healer_support) болон Отолтын Ассасин (assassin) нарын хүч +25% нэмэгдэнэ.',
    debuffTitleMn: 'Морьт Цэрэг (cavalry) & Их Буу (siege) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Шигүү ширэнгэн ойд Морьт цэрэг (cavalry) болон Бүслэлтийн их буу (siege_artillery) явахад хүндрэлтэй тул цохилт ба хурд -15% буурна.',
    preBattleTopBannerTextMn:
      'Газар орон: Халуун Ширэнгэн Ой ба Сүм (Жадчин, Эмч, Ассасин +25% | Морьт & Их буу -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #4d7c0f 0%, #84cc16 35%, #65a30d 70%, #3f6212 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #052e16 0%, #14532d 75%, #166534 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #052e16 0%, #14532d 75%, #166534 100%)',
    weatherTintCss: 'rgba(74, 222, 128, 0.18)',
    accentHex: '#22c55e',
    paintedBgUrl: '/src/assets/images/battlefield_jungle_temple_savanna_1794996055986.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, ancient moss-covered stone temple courtyard road in South and Southeast Asia, carved stone lotus pillars, banyan vines and jungle foliage on left and right margins, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_09_AFRICAN_SAVANNA_BAOBAB: {
    id: 'ENV_09_AFRICAN_SAVANNA_BAOBAB',
    number: 9,
    categoryGroup: 'EXPANSION_6',
    nameMn: '9. Африкийн Саванна ба Нарлаг Тал',
    nameEn: 'African Savanna & Golden Baobab',
    clanWarCityMn: 'Тимбукту / КваЗулу Хот (Timbuktu)',
    weatherNameMn: 'Алтан нарны илч ба улаан элс',
    weatherFxType: 'SAVANNA_HEAT_DUST',
    bossesAndFeaturedHeroesMn: 'Шака Зулу, Манса Муса, Амина, Нзинга, Рамсес II, Ганнибал',
    recommendedHeroCodes: ['HC_030', 'HC_029', 'CAND_124', 'CAND_125', 'CAND_082', 'HC_016'],
    enemyBossHeroCodes: ['HC_012', 'HC_013', 'HC_014', 'HC_031', 'HC_034', 'HC_037'],
    favoredCombatClasses: ['swordsman', 'spear_phalanx'],
    penalizedCombatClasses: ['siege_artillery', 'guardian'],
    buffTitleMn: 'Илдчин (swordsman) & Жадчин (spear) SPD/CRIT +25%',
    buffBonusPct: 25,
    buffDescriptionMn:
      'Ойрын зайн хөнгөн Илдчин (swordsman) болон Жадчин (spear_phalanx) нарын хурд (SPD) болон критикал цохилт (CRIT) +25% өснө.',
    debuffTitleMn: 'Их Буу (siege_artillery) & Хүнд Танк (guardian) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Аагим халуун саваннад хүнд хуягт Танк (guardian) болон Бүслэлтийн зэвсэг (siege_artillery) хэт халалтаас болж -15% удааширна.',
    preBattleTopBannerTextMn:
      'Газар орон: Африкийн Саванна (Илдчин & Жадчин +25% | Их буу & Хүнд Танк -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #b45309 0%, #d97706 35%, #c2410c 70%, #7c2d12 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #271206 0%, #431407 75%, #7c2d12 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #271206 0%, #431407 75%, #7c2d12 100%)',
    weatherTintCss: 'rgba(251, 146, 60, 0.2)',
    accentHex: '#f97316',
    paintedBgUrl: '/src/assets/images/battlefield_african_savanna_baobab_1794996097409.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, warm terracotta earth trail across the African savanna, ancient baobab trees, tribal shields and golden sunbeams on left and right margins, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_10_ROMAN_COLOSSEUM_PALACE: {
    id: 'ENV_10_ROMAN_COLOSSEUM_PALACE',
    number: 10,
    categoryGroup: 'EXPANSION_6',
    nameMn: '10. Ромын Колизей ба Эзэнт Гүрний Ордон',
    nameEn: 'Roman Colosseum & Imperial Forum',
    clanWarCityMn: 'Ром Хот (Rome Colosseum)',
    weatherNameMn: 'Ялалтын улаан туг ба нарны туяа',
    weatherFxType: 'COLOSSEUM_PETALS',
    bossesAndFeaturedHeroesMn:
      'Юлий Цезарь, Скипион Африкан, Октавиан Август, Траян, Марк Аврелий, Спартак',
    recommendedHeroCodes: ['HC_012', 'CAND_017', 'CAND_016', 'CAND_018', 'CAND_019', 'CAND_020'],
    enemyBossHeroCodes: ['HC_016', 'HC_006', 'HC_021', 'HC_023', 'HC_001', 'HC_034'],
    favoredCombatClasses: ['swordsman', 'guardian', 'spear_phalanx'],
    penalizedCombatClasses: ['assassin', 'archer'],
    buffTitleMn: 'Илдчин (swordsman), Танк (guardian) & Жадчин +30%',
    buffBonusPct: 30,
    buffDescriptionMn:
      'Колизейн тулааны талбайд Илдчин (swordsman), Танк (guardian) болон Жадчин (spear_phalanx) ангиллын уур хилэн (Rage) ба сөрөг довтолгоо +30% өснө.',
    debuffTitleMn: 'Ассасин (assassin) & Харваач (archer) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Колизейн ил задгай дугуй талбайд Ассасины (assassin) нууц отолт болон Харваачийн (archer) зайн давуу тал -15% хязгаарлагдана.',
    preBattleTopBannerTextMn:
      'Газар орон: Ромын Колизей (Илдчин, Танк, Жадчин +30% | Ассасин & Харваач -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #b89f7d 0%, #dfd1b8 35%, #cbb898 70%, #947e61 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #450a0a 0%, #7f1d1d 75%, #991b1b 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #450a0a 0%, #7f1d1d 75%, #991b1b 100%)',
    weatherTintCss: 'rgba(248, 113, 113, 0.16)',
    accentHex: '#ef4444',
    paintedBgUrl: '/src/assets/images/battlefield_desert_colosseum_1794995831561.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, sandy Roman Colosseum arena floor in the center flanked by carved Mediterranean marble columns, crimson imperial banners and bronze eagles on left and right edges, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_11_DARK_CASTLE_THUNDER: {
    id: 'ENV_11_DARK_CASTLE_THUNDER',
    number: 11,
    categoryGroup: 'EXPANSION_6',
    nameMn: '11. Харанхуй Цайз ба Аянгат Шөнө',
    nameEn: 'Dark Gothic Castle & Thunderstorm',
    clanWarCityMn: 'Брашов / Трансильвани (Brasov Dark Castle)',
    weatherNameMn: 'Аянга цахилах ба шөнийн бороо',
    weatherFxType: 'THUNDER_RAIN',
    bossesAndFeaturedHeroesMn:
      'Влад Цепеш, Шарлемань, Вильгельм, Артур хаан, Скандербег, Жанна д’Арк',
    recommendedHeroCodes: ['CAND_035', 'CAND_021', 'CAND_022', 'CAND_028', 'CAND_032', 'HC_017'],
    enemyBossHeroCodes: ['CAND_044', 'HC_023', 'HC_012', 'HC_031', 'HC_034', 'HC_007'],
    favoredCombatClasses: ['assassin', 'strategist', 'swordsman'],
    penalizedCombatClasses: ['healer_support', 'archer'],
    buffTitleMn: 'Ассасин (assassin), Стратегич & Илдчин +25%',
    buffBonusPct: 25,
    buffDescriptionMn:
      'Аянгат харанхуй шөнө Ассасин (assassin), Стратегич (strategist · айдас/debuff) болон Илдчин (swordsman · цус сорох) ангиллын хүч +25% нэмэгдэнэ.',
    debuffTitleMn: 'Эмч (healer_support) & Харваач (archer) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Аянгат бороо ба харанхуйд Эмч нарын (healer_support) энгийн амь нөхөлт болон Харваачдын (archer) нумын хөвч -15% суларна.',
    preBattleTopBannerTextMn:
      'Газар орон: Харанхуй Цайз ба Аянгат Шөнө (Ассасин, Стратегич, Илдчин +25% | Эмч & Харваач -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #312e81 0%, #475569 35%, #334155 70%, #1e1b4b 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #090d16 0%, #1e1b4b 75%, #312e81 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #090d16 0%, #1e1b4b 75%, #312e81 100%)',
    weatherTintCss: 'rgba(129, 140, 248, 0.22)',
    accentHex: '#818cf8',
    paintedBgUrl: '/src/assets/images/battlefield_dark_castle_canyon_1794996058205.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, wet cobblestone bridge road through a medieval Gothic dark castle, iron gargoyles, rain puddles and purple lightning flashes on left and right margins, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
  ENV_12_NEW_WORLD_CANYON_SMOKE: {
    id: 'ENV_12_NEW_WORLD_CANYON_SMOKE',
    number: 12,
    categoryGroup: 'EXPANSION_6',
    nameMn: '12. Шинэ Тивийн Хавцал ба Хувьсгалын Талбай',
    nameEn: 'New World Canyon & Cannon Smoke',
    clanWarCityMn: 'Йорктаун / Андын Хавцал (Yorktown & Andes)',
    weatherNameMn: 'Их бууны утаа ба галт оч',
    weatherFxType: 'CANNON_SMOKE_SPARKS',
    bossesAndFeaturedHeroesMn:
      'Жорж Вашингтон, Симон Боливар, Жеронимо, Текумсе, Наполеон Бонапарт',
    recommendedHeroCodes: ['CAND_131', 'CAND_133', 'CAND_138', 'CAND_137', 'HC_013', 'HC_031'],
    enemyBossHeroCodes: ['HC_014', 'HC_012', 'HC_034', 'HC_004', 'HC_021', 'HC_037'],
    favoredCombatClasses: ['siege_artillery', 'archer', 'strategist'],
    penalizedCombatClasses: ['guardian', 'swordsman'],
    buffTitleMn: 'Их Буу (siege_artillery), Харваач & Стратегич +30%',
    buffBonusPct: 30,
    buffDescriptionMn:
      'Хувьсгалын бэхлэлт дээр Их буу/Галт зэвсэг (siege_artillery), Харваач (archer) болон Стратегич (strategist) нарын хуяг нэвтлэх чадвар +30% өснө.',
    debuffTitleMn: 'Танк (guardian) & Ойрын Илдчин (swordsman) -15%',
    debuffPenaltyPct: 15,
    debuffDescriptionMn:
      'Их буу, галт зэвсгийн шуурган галын өмнө урд шугамын Танк (guardian) болон Илдчин (swordsman) нарын бамбай -15% суларна.',
    preBattleTopBannerTextMn:
      'Газар орон: Шинэ Тивийн Талбай (Их буу, Харваач, Стратегич +30% | Танк & Илдчин -15%)',
    roadGradientCss:
      'linear-gradient(180deg, #85583f 0%, #b07d5b 35%, #9c6b49 70%, #633e29 100%)',
    leftWallGradientCss:
      'linear-gradient(90deg, #291811 0%, #4a2c1d 75%, #6e422c 100%)',
    rightWallGradientCss:
      'linear-gradient(270deg, #291811 0%, #4a2c1d 75%, #6e422c 100%)',
    weatherTintCss: 'rgba(249, 115, 22, 0.18)',
    accentHex: '#fb923c',
    paintedBgUrl: '/src/assets/images/battlefield_new_world_canyon_smoke_1794996098337.jpg',
    painterlyAiPromptEn:
      'Top-down vertical 9:16 mobile game battlefield background, red rock canyon road and revolutionary fortification earthworks, wooden barricades, bronze field cannons and drifting gunsmoke on left and right margins, clean center lane for 6v6 card placement, polished painterly semi-realistic style, no 3D render, no photo',
  },
};

export const DYNAMIC_BATTLEFIELDS_12_LIST: DynamicBattlefield12Spec[] = Object.values(
  DYNAMIC_BATTLEFIELDS_12
);

/**
 * Resolves the canonical 9 Combat Class ID for any hero code (HC001..HC272, HC_001..HC_040, CAND_001..CAND_140).
 */
export function resolveHeroPrimaryClassId9(
  heroCode: string,
  roleClassMn?: string
): CombatClassId9 {
  const found = HERO_CLASS_ASSIGNMENTS_180_V7.find(
    (a) => a.card_id === heroCode || a.source_record_id === heroCode
  );
  if (found) {
    return found.primary_class_id;
  }

  const r = (roleClassMn || '').toLowerCase();
  if (r.includes('их буу') || r.includes('бүслэлт') || r.includes('буучин')) return 'siege_artillery';
  if (r.includes('ассасин') || r.includes('тагнуул') || r.includes('туршуул')) return 'assassin';
  if (r.includes('эмч') || r.includes('домч') || r.includes('дэмжигч')) return 'healer_support';
  if (r.includes('стратег') || r.includes('тактик')) return 'strategist';
  if (r.includes('харваач')) return 'archer';
  if (r.includes('жад') || r.includes('фаланга')) return 'spear_phalanx';
  if (r.includes('танк') || r.includes('хамгаалагч')) return 'guardian';
  if (r.includes('морьт')) return 'cavalry';
  return 'swordsman';
}

/**
 * Evaluates whether a given hero from the 272 database receives the Terrain Buff (+20%..+35%)
 * or Terrain Penalty (-15%..-20%) on the active Dynamic Battlefield based on their
 * 9 Combat Class (primary_class_id), Faction, and City Featured status.
 */
export function evaluateHeroTerrainModifier(
  heroCode: string,
  roleClassMn: string,
  factionCode: string,
  env: DynamicBattlefield12Spec
): {
  status: 'BUFFED' | 'PENALIZED' | 'NEUTRAL';
  deltaPct: number;
  shortTagMn: string;
  combatClassId: CombatClassId9;
  reasonMn: string;
} {
  const combatClassId = resolveHeroPrimaryClassId9(heroCode, roleClassMn);

  // 1. Check featured city commanders first
  if (env.recommendedHeroCodes.includes(heroCode)) {
    return {
      status: 'BUFFED',
      deltaPct: env.buffBonusPct,
      shortTagMn: `🔼 +${env.buffBonusPct}%`,
      combatClassId,
      reasonMn: `${env.clanWarCityMn} хотын онцлох баатар (+${env.buffBonusPct}%)`,
    };
  }

  // 2. Check canonical 9 Combat Class favored list on this battlefield
  if (env.favoredCombatClasses.includes(combatClassId)) {
    return {
      status: 'BUFFED',
      deltaPct: env.buffBonusPct,
      shortTagMn: `🔼 +${env.buffBonusPct}%`,
      combatClassId,
      reasonMn: `${env.nameMn}: ${combatClassId} тулааны төрөл давуу талтай (+${env.buffBonusPct}%)`,
    };
  }

  // 3. Check canonical 9 Combat Class penalized list on this battlefield
  if (env.penalizedCombatClasses.includes(combatClassId)) {
    return {
      status: 'PENALIZED',
      deltaPct: -env.debuffPenaltyPct,
      shortTagMn: `🔽 -${env.debuffPenaltyPct}%`,
      combatClassId,
      reasonMn: `${env.nameMn}: ${combatClassId} тулааны төрөл сул талтай (-${env.debuffPenaltyPct}%)`,
    };
  }

  // 4. Secondary cultural/faction homeland synergy
  if (
    (env.id === 'ENV_01_MONGOL_STEPPE' || env.id === 'ENV_07_FROZEN_STEPPE_LAKE') &&
    factionCode === 'STEPPE_LORDS'
  ) {
    return {
      status: 'BUFFED',
      deltaPct: env.buffBonusPct,
      shortTagMn: `🔼 +${env.buffBonusPct}%`,
      combatClassId,
      reasonMn: `Тал Нутгийн Эзэд нутгийн давуу тал (+${env.buffBonusPct}%)`,
    };
  }
  if (
    (env.id === 'ENV_02_DESERT_GOBI' || env.id === 'ENV_09_AFRICAN_SAVANNA_BAOBAB') &&
    factionCode === 'DESERT_LIONS'
  ) {
    return {
      status: 'BUFFED',
      deltaPct: env.buffBonusPct,
      shortTagMn: `🔼 +${env.buffBonusPct}%`,
      combatClassId,
      reasonMn: `Цөлийн Арслангууд нутгийн давуу тал (+${env.buffBonusPct}%)`,
    };
  }

  return {
    status: 'NEUTRAL',
    deltaPct: 0,
    shortTagMn: '',
    combatClassId,
    reasonMn: 'Газар орны нөлөө энгийн (1.00×)',
  };
}
