import { Unified180HeroRecord } from './unifiedCharacterDatabase';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from './eraVariantCardExpansion220Data';

// ============================================================================
// 1-Р ТЭНХЛЭГ: СОЁЛ ИРГЭНШИЛ БА БҮС НУТГИЙН 6 ИХ БҮЛЭГ (6 MACRO-FACTIONS)
// ============================================================================
export type MacroFaction6Code =
  | 'STEPPE'
  | 'WEST'
  | 'DESERT'
  | 'EAST'
  | 'ANCIENT'
  | 'REBELS';

export interface MacroFaction6Spec {
  code: MacroFaction6Code;
  nameMn: string;
  nameEn: string;
  colorHex: string;
  badgeClass: string;
  summaryMn: string;
  tier2BonusMn: string; // 2 карт (30%)
  tier3BonusMn: string; // 3 карт (60%)
  tier4BonusMn: string; // 4 карт (80%)
  tier5UltimateNameMn: string;
  tier5BonusMn: string; // 5 карт (100% Бүрэн хүч)
  tierStats: {
    2: { atk: number; def: number; hp: number; spd: number; crit: number; rage: number };
    3: { atk: number; def: number; hp: number; spd: number; crit: number; rage: number };
    4: { atk: number; def: number; hp: number; spd: number; crit: number; rage: number };
    5: { atk: number; def: number; hp: number; spd: number; crit: number; rage: number };
  };
}

export const MACRO_FACTIONS_6_SPECS: Record<MacroFaction6Code, MacroFaction6Spec> = {
  STEPPE: {
    code: 'STEPPE',
    nameMn: '1. Тал Нутгийн Эзэд',
    nameEn: 'Lords of the Steppe',
    colorHex: '#F59E0B',
    badgeClass: 'bg-[#f59e0b]/15 text-[#fbbf24] border-[#f59e0b]/40',
    summaryMn: 'Их Монгол, Хүннү, Хөх Түрэг, Кидан, Алтан Орд, Ил Хаант улс ба Төв Азийн нүүдэлчин морьт гүрнүүд.',
    tier2BonusMn: 'SPD +10%, Морьт цэргийн довтолгоо +8%',
    tier3BonusMn: 'ATK +15%, SPD +15%',
    tier4BonusMn: 'ATK +25%, SPD +20%, CRIT +12%',
    tier5UltimateNameMn: 'Аянгат Довтолгоо (Steppe Blitz)',
    tier5BonusMn: 'Бүх баг 1-р ээлжинд түрүүлж довтолно, ATK +35%, SPD +25%, дайсны хамгаалалтын 20%-ийг нэвтэлнэ.',
    tierStats: {
      2: { atk: 8, def: 0, hp: 0, spd: 10, crit: 0, rage: 0 },
      3: { atk: 15, def: 5, hp: 10, spd: 15, crit: 5, rage: 0 },
      4: { atk: 25, def: 10, hp: 15, spd: 20, crit: 12, rage: 10 },
      5: { atk: 35, def: 15, hp: 20, spd: 25, crit: 18, rage: 20 },
    },
  },
  WEST: {
    code: 'WEST',
    nameMn: '2. Өрнөдийн Эзэнт Гүрнүүд',
    nameEn: 'Western Empires',
    colorHex: '#3B82F6',
    badgeClass: 'bg-[#3b82f6]/15 text-[#60a5fa] border-[#3b82f6]/40',
    summaryMn: 'Македон, Ромын эзэнт гүрэн, Византи, Фaranк, Викинг, Англи, Орос болон Наполеоны үеийн Европын их гүрнүүд.',
    tier2BonusMn: 'DEF +10%, Бамбай +10%',
    tier3BonusMn: 'HP +15%, DEF +15%',
    tier4BonusMn: 'HP +25%, DEF +25%, ATK +12%',
    tier5UltimateNameMn: 'Төмөр Легион (Iron Phalanx)',
    tier5BonusMn: 'Урд эгнээний бамбай +50%, сөрөг довтолгоо (Counter-Attack) +30%, DEF +35%, HP +30%.',
    tierStats: {
      2: { atk: 0, def: 10, hp: 8, spd: 0, crit: 0, rage: 0 },
      3: { atk: 8, def: 15, hp: 15, spd: 0, crit: 0, rage: 0 },
      4: { atk: 15, def: 25, hp: 25, spd: 5, crit: 5, rage: 10 },
      5: { atk: 22, def: 35, hp: 30, spd: 10, crit: 10, rage: 15 },
    },
  },
  DESERT: {
    code: 'DESERT',
    nameMn: '3. Цөл ба Ойрх Дорнод',
    nameEn: 'Desert & Middle East',
    colorHex: '#10B981',
    badgeClass: 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40',
    summaryMn: 'Аюубид, Мамлюк, Османы эзэнт гүрэн, Ахеменидийн Перс, Арабын Халифат, Төмөрийн болон Могулын гүрэн.',
    tier2BonusMn: 'DoT (Цус алдалт/Шаталт) +15%, CRIT +8%',
    tier3BonusMn: 'CRIT +15%, ATK +15%',
    tier4BonusMn: 'CRIT +25%, ATK +25%, DEF +12%',
    tier5UltimateNameMn: 'Элсэн Шуурга (Sandstorm Mirage)',
    tier5BonusMn: 'Дайсны онох магадлал -30%, манай багийн CRIT +40%, ATK +32%.',
    tierStats: {
      2: { atk: 8, def: 0, hp: 0, spd: 5, crit: 8, rage: 0 },
      3: { atk: 15, def: 5, hp: 8, spd: 8, crit: 15, rage: 0 },
      4: { atk: 25, def: 12, hp: 15, spd: 12, crit: 25, rage: 10 },
      5: { atk: 32, def: 18, hp: 20, spd: 16, crit: 40, rage: 20 },
    },
  },
  EAST: {
    code: 'EAST',
    nameMn: '4. Дорнын Гүрнүүд',
    nameEn: 'Eastern Dynasties',
    colorHex: '#EC4899',
    badgeClass: 'bg-[#ec4899]/15 text-[#f472b6] border-[#ec4899]/40',
    summaryMn: 'Цинь, Хань, Гурван Улс, Тан, Мин гүрэн, Сэнгокү ба Эдо Япон, Гурван улс ба Чусоны Солонгос.',
    tier2BonusMn: 'Ур чадварын хүч (Skill DMG) +10%',
    tier3BonusMn: 'Эхлэх Rage +15, Skill DMG +20%',
    tier4BonusMn: 'Эхлэх Rage +25, ATK +22%, SPD +12%',
    tier5UltimateNameMn: 'Дорнын Ухаан (Art of War Mastery)',
    tier5BonusMn: 'Ultimate ур чадварын хүч +45%, Rage 2 дахин хурдан дүүрнэ (Start Rage +40).',
    tierStats: {
      2: { atk: 10, def: 0, hp: 0, spd: 5, crit: 5, rage: 10 },
      3: { atk: 18, def: 8, hp: 8, spd: 8, crit: 10, rage: 15 },
      4: { atk: 25, def: 14, hp: 14, spd: 12, crit: 15, rage: 25 },
      5: { atk: 35, def: 20, hp: 20, spd: 18, crit: 22, rage: 40 },
    },
  },
  ANCIENT: {
    code: 'ANCIENT',
    nameMn: '5. Эртний Домогт Иргэншил',
    nameEn: 'Ancient Civilizations',
    colorHex: '#A855F7',
    badgeClass: 'bg-[#a855f7]/15 text-[#c084fc] border-[#a855f7]/40',
    summaryMn: 'Эртний Египетийн Фараонууд, Энэтхэгийн Маурья/Гупта гүрэн, Африкийн Мали, Зулу, Заззау хаант улсууд.',
    tier2BonusMn: 'HP +12%, Эмчилгээ +10%',
    tier3BonusMn: 'Эмчилгээ (Heal) +20%, DEF +15%, HP +15%',
    tier4BonusMn: 'HP +28%, DEF +22%, ATK +18%',
    tier5UltimateNameMn: 'Мөнхийн Сүнс (Ankh of Rebirth)',
    tier5BonusMn: 'Баатар бүр тулаанд 1 удаа үхэхдээ 40% амьтай дахин сэргэнэ, HP +35%, DEF +30%.',
    tierStats: {
      2: { atk: 5, def: 8, hp: 12, spd: 0, crit: 0, rage: 0 },
      3: { atk: 12, def: 15, hp: 18, spd: 5, crit: 5, rage: 10 },
      4: { atk: 20, def: 22, hp: 28, spd: 10, crit: 10, rage: 15 },
      5: { atk: 28, def: 30, hp: 35, spd: 14, crit: 15, rage: 25 },
    },
  },
  REBELS: {
    code: 'REBELS',
    nameMn: '6. Эрх Чөлөөний Тэмцэгчид',
    nameEn: 'Freedom Fighters & Vanguard',
    colorHex: '#EF4444',
    badgeClass: 'bg-[#ef4444]/15 text-[#fca5a5] border-[#ef4444]/40',
    summaryMn: 'Босогчид, тусгаар тогтнолын баатрууд, партизан удирдагчид (Спартак, Боудикка, Жанна д’Арк, Боливар, Вашингтон, Скандербег, Влад Цепеш, Трүнг эгч дүүс).',
    tier2BonusMn: 'CRIT +12%, ATK +8%',
    tier3BonusMn: 'Цус соролт (Lifesteal) +15%, ATK +18%',
    tier4BonusMn: 'ATK +28%, CRIT +24%, SPD +15%',
    tier5UltimateNameMn: 'Эцсийн Амьсгал (Unbreakable Uprising)',
    tier5BonusMn: 'Амь 30%-иас доош ороход ATK ба SPD 2 дахин өсөж, 1 ээлж үхэшгүй төлөвт орно (ATK +38%, CRIT +30%).',
    tierStats: {
      2: { atk: 8, def: 0, hp: 5, spd: 6, crit: 12, rage: 0 },
      3: { atk: 18, def: 8, hp: 12, spd: 12, crit: 18, rage: 10 },
      4: { atk: 28, def: 14, hp: 18, spd: 16, crit: 24, rage: 15 },
      5: { atk: 38, def: 20, hp: 25, spd: 24, crit: 30, rage: 25 },
    },
  },
};

// ============================================================================
// 2-Р ТЭНХЛЭГ: УГСАА ГАРВАЛ БА ТҮҮХЭН ЦОЛНЫ 8 БҮЛЭГ (8 ARCHETYPE TITLE TAGS)
// ============================================================================
export type TitleTag8Code =
  | 'GreatKhan'
  | 'Tactician'
  | 'WarriorQueen'
  | 'Naval'
  | 'Assassin'
  | 'Scholar'
  | 'Rebel'
  | 'Rival';

export interface TitleTag8Spec {
  code: TitleTag8Code;
  nameMn: string;
  nameEn: string;
  minCount: number;
  colorHex: string;
  bonusDescMn: string;
  statBonuses: {
    atk: number;
    def: number;
    hp: number;
    spd: number;
    crit: number;
    rage: number;
  };
}

export const TITLE_TAGS_8_SPECS: Record<TitleTag8Code, TitleTag8Spec> = {
  GreatKhan: {
    code: 'GreatKhan',
    nameMn: '1. Их Хаад ба Эзэн Хаад',
    nameEn: 'Emperors & Great Khans',
    minCount: 3,
    colorHex: '#FBBF24',
    bonusDescMn: '3+ Их Хаан: Тулаан эхлэхэд багийн Rage +35 дүүрч, бүх холбоотны ATK +18%, HP +15% өснө.',
    statBonuses: { atk: 18, def: 12, hp: 15, spd: 5, crit: 8, rage: 35 },
  },
  Tactician: {
    code: 'Tactician',
    nameMn: '2. Суут Жанжид ба Стратегичид',
    nameEn: 'Master Tacticians',
    minCount: 2,
    colorHex: '#38BDF8',
    bonusDescMn: '2+ Стратегич: 3×3 байрлалын бонус 2x үржигдэж, дайсны Манан (Fog of War) бүрэн нээгдэнэ (ATK +20%, SPD +12%).',
    statBonuses: { atk: 20, def: 10, hp: 8, spd: 12, crit: 10, rage: 15 },
  },
  WarriorQueen: {
    code: 'WarriorQueen',
    nameMn: '3. Хатад ба Дайчин Эмэгтэйчүүд',
    nameEn: 'Warrior Queens & Empresses',
    minCount: 2,
    colorHex: '#F472B6',
    bonusDescMn: '2+ Хатан/Дайчин бүсгүй: Багийн эмчилгээ +40% өсөж, эхний 3 ээлж Stun/Silence дархлаатай (DEF +25%, HP +20%).',
    statBonuses: { atk: 14, def: 25, hp: 20, spd: 10, crit: 8, rage: 15 },
  },
  Naval: {
    code: 'Naval',
    nameMn: '4. Далай Тэнгисийн Эзэд',
    nameEn: 'Naval Admirals & Explorers',
    minCount: 2,
    colorHex: '#06B6D4',
    bonusDescMn: '2+ Далайчин: Тулааны талбарт «Далайн Шуурга» дуудаж дайсны хурдыг -25% бууруулан багийн SPD +25% өсгөнө.',
    statBonuses: { atk: 15, def: 10, hp: 10, spd: 25, crit: 12, rage: 10 },
  },
  Assassin: {
    code: 'Assassin',
    nameMn: '5. Ассасин ба Сүүдрийн Дайчид',
    nameEn: 'Shadows, Marksmen & Assassins',
    minCount: 2,
    colorHex: '#A855F7',
    bonusDescMn: '2+ Ассасин/Мэргэн: Тулаан эхэлмэгц дайсны хамгийн арын эгнээний эмч/харваач руу шууд цохино (CRIT +28%, ATK +18%).',
    statBonuses: { atk: 18, def: 0, hp: 5, spd: 18, crit: 28, rage: 10 },
  },
  Scholar: {
    code: 'Scholar',
    nameMn: '6. Эрдэмтэн ба Соён Гэгээрүүлэгчид',
    nameEn: 'Scholars, Lawgivers & Builders',
    minCount: 2,
    colorHex: '#34D399',
    bonusDescMn: '2+ Эрдэмтэн/Домч: Бүх багийн Ultimate цэнэглэгдэх хурд +30% нэмэгдэж, Rage +25, DEF +18% өснө.',
    statBonuses: { atk: 10, def: 18, hp: 18, spd: 8, crit: 5, rage: 25 },
  },
  Rebel: {
    code: 'Rebel',
    nameMn: '7. Босогчид ба Ардын Цэрэг',
    nameEn: 'Rebels, Outlaws & Common Troops',
    minCount: 3,
    colorHex: '#F87171',
    bonusDescMn: '3+ Босогч эсвэл B/C/D ангийн цэрэг: Нийт HP +35%, DEF +35%, SS/S зэрэглэлийн хаадын эсрэг +25% нэмэлт хохирол өгнө.',
    statBonuses: { atk: 22, def: 35, hp: 35, spd: 12, crit: 15, rage: 10 },
  },
  Rival: {
    code: 'Rival',
    nameMn: '8. Түүхэн Өрсөлдөгчид',
    nameEn: 'Historical Rivals & Nemeses',
    minCount: 2,
    colorHex: '#FB923C',
    bonusDescMn: '2+ Түүхэн Өрсөлдөгч нэг багт эсвэл эсрэг багт таарвал «Түүхэн Тэмцэл» идэвхжиж ATK +22%, CRIT +18% хурцлагдана.',
    statBonuses: { atk: 22, def: 10, hp: 10, spd: 12, crit: 18, rage: 15 },
  },
};

export type UnitClass6Code =
  | 'Cavalry'
  | 'Tank'
  | 'Archer'
  | 'Swordsman'
  | 'Spearman'
  | 'Healer';

// Helper to classify each of the 180 heroes into the 6 Macro-Factions, 6 Unit Classes, and 8 Title Tags
const ANCIENT_CIV_CODES = new Set([
  'HC_015',   // Клеопатра
  'CAND_039', // Зенобия
  'CAND_081', // Фу Хао (Шан гүрэн)
  'CAND_082', // Рамсес II
  'CAND_083', // Тутмос III
  'CAND_084', // Хатшепсут
  'CAND_085', // Ахмос I
  'CAND_102', // Чандрагупта Маурья
  'CAND_103', // Ашока
  'CAND_104', // Самудрагупта
  'CAND_106', // Манса Муса
  'CAND_107', // Шака Зулу
  'CAND_108', // Амина (Заззау)
  'CAND_109', // Нзинга
]);

const REBEL_FREEDOM_CODES = new Set([
  'HC_009',   // Жамуха
  'HC_017',   // Жанна д'Арк
  'CAND_013', // Галдан Бошигт
  'CAND_022', // Спартак
  'CAND_023', // Боудикка
  'CAND_025', // Ян Жижка
  'CAND_105', // Рани Лакшмибай
  'CAND_116', // Ким Док-рён
  'CAND_117', // Сакамото Рёма
  'CAND_118', // Трүнг эгч дүүс
  'CAND_119', // Чан Хынг Дао
  'CAND_120', // Ле Лой
  'CAND_121', // Жорж Вашингтон
  'CAND_122', // Симон Боливар
  'CAND_123', // Жеронимо
  'CAND_124', // Текумсе
  'CAND_132', // Влад Цепеш
  'CAND_133', // Скандербег
  'CAND_138', // Сайго Такамори
]);

const WARRIOR_QUEEN_CODES = new Set([
  'HC_007',   // Бөртэ Үжин
  'HC_008',   // Мандухай Хатан
  'HC_015',   // Клеопатра
  'HC_017',   // Жанна д'Арк
  'HC_035',   // Хуа Мулан
  'CAND_006', // Хөөлөн эх
  'CAND_023', // Боудикка
  'CAND_038', // Артемисия I
  'CAND_039', // Зенобия
  'CAND_047', // Шаджар ад-Дурр
  'CAND_055', // Томоэ Годзэн
  'CAND_063', // У Цзэтянь
  'CAND_071', // Сорхагтани бэхи
  'CAND_072', // Хутулун
  'CAND_077', // Томирис
  'CAND_081', // Фу Хао
  'CAND_084', // Хатшепсут
  'CAND_093', // Этельфлед
  'CAND_105', // Рани Лакшмибай
  'CAND_108', // Амина
  'CAND_109', // Нзинга
  'CAND_118', // Трүнг эгч дүүс
]);

const NAVAL_CODES = new Set([
  'CAND_021', // Харальд Хардрада
  'CAND_029', // Фемистокл
  'CAND_031', // Викинг Берсерк
  'CAND_038', // Артемисия I
  'CAND_064', // Ли Сунсин
  'CAND_066', // Чжэн Хэ
  'CAND_097', // Рагнар Лодброк
  'CAND_098', // Кнут Агуу
  'CAND_113', // Хайреддин Барбаросса
  'CAND_117', // Сакамото Рёма
  'CAND_140', // Сунь Цюань (Угийн усан флот)
]);

const ASSASSIN_SHADOW_CODES = new Set([
  'HC_005',   // Зэв Ноён
  'HC_020',   // Галл Туршуул
  'HC_030',   // Цөлийн Тэмээт Туршуул
  'HC_036',   // Миямото Мусаси
  'CAND_048', // Хашашин (Ассасин)
  'CAND_056', // Хаттори Ханзо
  'CAND_068', // Ниндзя
  'CAND_069', // Жэлмэ
  'CAND_123', // Жеронимо
  'CAND_132', // Влад Цепеш
]);

const RIVAL_CODES = new Set([
  'HC_001', 'HC_009', // Чингис vs Жамуха
  'HC_002', 'CAND_125', // Хубилай vs Хайду
  'HC_003', 'CAND_042', // Сүбээдэй vs Жалал ад-Дин
  'HC_011', 'CAND_037', // Александр vs Дарий
  'HC_012', 'CAND_075', // Цезарь vs Помпей
  'HC_013', 'CAND_028', 'CAND_130', // Наполеон vs Веллингтон / Кутузов
  'HC_016', 'CAND_017', // Ганнибал vs Скипион
  'HC_021', 'HC_022', // Саладин vs Ричард
  'HC_031', 'CAND_052', 'CAND_053', // Нобунага / Шинген / Кэнсин
  'HC_037', 'CAND_139', // Жугэ Лян vs Сыма И
  'CAND_059', 'CAND_060', 'CAND_140', // Цао Цао vs Лю Бэй vs Сунь Цюань
  'CAND_057', 'CAND_058', // Сян Юй vs Лю Бан
  'CAND_077', 'CAND_036', // Томирис vs Кир Агуу
]);

export interface SynergyHeroProfile {
  hero: Unified180HeroRecord;
  macroFaction6: MacroFaction6Code;
  unitClass6: UnitClass6Code;
  titleTags: TitleTag8Code[];
}

export const SYNERGY_180_HERO_PROFILES: SynergyHeroProfile[] = UNIFIED_220_FULL_HERO_CARDS_DATABASE.map((hero) => {
  // 1. Determine 6-Macro Faction
  let macroFaction6: MacroFaction6Code = 'STEPPE';
  if (ANCIENT_CIV_CODES.has(hero.bibleCode)) {
    macroFaction6 = 'ANCIENT';
  } else if (REBEL_FREEDOM_CODES.has(hero.bibleCode)) {
    macroFaction6 = 'REBELS';
  } else if (hero.factionCode === 'STEPPE_LORDS') {
    macroFaction6 = 'STEPPE';
  } else if (hero.factionCode === 'WESTERN_CONQUERORS') {
    macroFaction6 = 'WEST';
  } else if (hero.factionCode === 'DESERT_LIONS') {
    macroFaction6 = 'DESERT';
  } else {
    macroFaction6 = 'EAST';
  }

  // 2. Determine 6 Unit Class
  const rLow = hero.roleClassMn.toLowerCase();
  let unitClass6: UnitClass6Code = 'Swordsman';
  if (rLow.includes('морьт') || rLow.includes('тэмээт') || rLow.includes('тэрэг') || rLow.includes('заан')) {
    unitClass6 = 'Cavalry';
  } else if (rLow.includes('танк') || rLow.includes('хамгаалагч') || rLow.includes('хүлэг') || rLow.includes('бөх')) {
    unitClass6 = 'Tank';
  } else if (rLow.includes('харваач') || rLow.includes('буу') || rLow.includes('галт')) {
    unitClass6 = 'Archer';
  } else if (rLow.includes('жад')) {
    unitClass6 = 'Spearman';
  } else if (rLow.includes('эмч') || rLow.includes('домч') || rLow.includes('стратегич') || rLow.includes('тактикч')) {
    unitClass6 = 'Healer';
  }

  // 3. Determine 8 Archetype Title Tags
  const tags = new Set<TitleTag8Code>();
  const nameLow = hero.nameMn.toLowerCase();
  const briefLow = hero.designBriefEn.toLowerCase();

  if (
    rLow.includes('хаан') ||
    nameLow.includes('хаан') ||
    nameLow.includes('хаган') ||
    nameLow.includes('шаньюй') ||
    nameLow.includes('султан') ||
    nameLow.includes('шах') ||
    nameLow.includes('цезарь') ||
    nameLow.includes('август') ||
    nameLow.includes('хуанди') ||
    briefLow.includes('emperor') ||
    briefLow.includes('great khan') ||
    briefLow.includes('pharaoh') ||
    hero.rarity === 'SS'
  ) {
    tags.add('GreatKhan');
  }

  if (
    rLow.includes('стратегич') ||
    rLow.includes('тактикч') ||
    rLow.includes('жанжин') ||
    briefLow.includes('strategist') ||
    briefLow.includes('tactician')
  ) {
    tags.add('Tactician');
  }

  if (WARRIOR_QUEEN_CODES.has(hero.bibleCode)) {
    tags.add('WarriorQueen');
  }

  if (NAVAL_CODES.has(hero.bibleCode)) {
    tags.add('Naval');
  }

  if (ASSASSIN_SHADOW_CODES.has(hero.bibleCode) || rLow.includes('туршуул') || rLow.includes('алуурчин')) {
    tags.add('Assassin');
  }

  if (
    rLow.includes('эмч') ||
    rLow.includes('домч') ||
    rLow.includes('стратегич') ||
    briefLow.includes('scholar') ||
    briefLow.includes('philosopher') ||
    briefLow.includes('astronome') ||
    briefLow.includes('physician')
  ) {
    tags.add('Scholar');
  }

  if (
    REBEL_FREEDOM_CODES.has(hero.bibleCode) ||
    hero.rarity === 'B' ||
    hero.rarity === 'C' ||
    hero.rarity === 'D'
  ) {
    tags.add('Rebel');
  }

  if (RIVAL_CODES.has(hero.bibleCode)) {
    tags.add('Rival');
  }

  return {
    hero,
    macroFaction6,
    unitClass6,
    titleTags: Array.from(tags),
  };
});

export const SYNERGY_PROFILE_BY_CODE: Record<string, SynergyHeroProfile> = Object.fromEntries(
  SYNERGY_180_HERO_PROFILES.flatMap((p) => [
    [p.hero.bibleCode, p],
    [p.hero.heroCode, p],
  ])
);

// ============================================================================
// 3-Р ТЭНХЛЭГ: 52 ТУСГАЙ ТҮҮХЭН ХОЛБООСНЫ СҮЛЖЭЭ (SPECIFIC LORE BONDS)
// ============================================================================
export interface HistoricalLoreBond {
  bondId: string;
  bondNameMn: string;
  bondNameEn: string;
  categoryFaction: MacroFaction6Code;
  requiredCodes: string[]; // Exact bibleCode list (e.g., ['HC_001', 'CAND_006', 'HC_007'])
  atkBonusPct: number;
  defBonusPct: number;
  hpBonusPct: number;
  spdBonusPct: number;
  critBonusPct: number;
  extraStartRage: number;
  specialEffectMn: string;
  historicalContextMn: string;
}

export const HISTORICAL_BOND_52_LIST: HistoricalLoreBond[] = [
  // --- I. ТАЛ НУТГИЙН ЭЗЭД (STEPPE) ---
  {
    bondId: 'BOND_01',
    bondNameMn: 'Их Монголын Гурван Тулгуур',
    bondNameEn: 'Three Pillars of Great Mongolia',
    categoryFaction: 'STEPPE',
    requiredCodes: ['HC_001', 'CAND_006', 'HC_007'], // Чингис + Хөөлөн эх + Бөртэ Үжин
    atkBonusPct: 20,
    defBonusPct: 25,
    hpBonusPct: 30,
    spdBonusPct: 10,
    critBonusPct: 0,
    extraStartRage: 25,
    specialEffectMn: 'Чингис хааны HP +30%, үхлийн цохилт ирэхэд Хөөлөн эх ба Бөртэ 1 удаа үхлээс аварч 45% амь нөхнө.',
    historicalContextMn: 'Тэмүжинийг өсгөж хүмүүжүүлсэн Хөөлөн эх болон төрийн түшиг Бөртэ хатан хоёр Их Монгол Улсын голомтыг бадраасан.',
  },
  {
    bondId: 'BOND_02',
    bondNameMn: 'Чингисийн Дөрвөн Нохой',
    bondNameEn: 'Four Hounds of Genghis Khan',
    categoryFaction: 'STEPPE',
    requiredCodes: ['HC_003', 'HC_005', 'CAND_069'], // Сүбээдэй + Зэв + Жэлмэ
    atkBonusPct: 35,
    defBonusPct: 10,
    hpBonusPct: 15,
    spdBonusPct: 25,
    critBonusPct: 20,
    extraStartRage: 20,
    specialEffectMn: 'Багийн бүх морьт ба харваач цэргийн ATK +35%, эсрэг талын бамбайг (Shield) 100% үл тооцон шууд цохино.',
    historicalContextMn: 'Монголын нууц товчоонд дурдсан Чингис хааны тэргүүн эгнээний цохилтын «Дөрвөн нохой» жанжид.',
  },
  {
    bondId: 'BOND_03',
    bondNameMn: 'Дөрвөн Хүлэг Баатар',
    bondNameEn: 'Four Steeds of the Great Khan',
    categoryFaction: 'STEPPE',
    requiredCodes: ['HC_001', 'HC_006', 'CAND_011'], // Чингис Хаан + Боорчи + Мухулай
    atkBonusPct: 28,
    defBonusPct: 30,
    hpBonusPct: 25,
    spdBonusPct: 15,
    critBonusPct: 10,
    extraStartRage: 25,
    specialEffectMn: 'Багийн баруун ба зүүн жигүүрийн DEF +30%, Чингис хааны Ultimate дараа Боорчи, Мухулай нар дагалдах цохилт хийнэ.',
    historicalContextMn: 'Хөлөг Боорчи (Баруун гар) ба Гоо ван Мухулай (Зүүн гар) нар Их Монгол Улсын хоёр жигүүрийг захирч байв.',
  },
  {
    bondId: 'BOND_04',
    bondNameMn: 'Их Хааны Алтан Ураг',
    bondNameEn: 'Golden Lineage of the Khagans',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_007', 'CAND_008', 'CAND_009', 'CAND_010'], // Өгэдэй + Бат + Мөнх + Хүлэгү
    atkBonusPct: 30,
    defBonusPct: 25,
    hpBonusPct: 25,
    spdBonusPct: 20,
    critBonusPct: 15,
    extraStartRage: 30,
    specialEffectMn: 'Бүх үзүүлэлт +25% өсөж, 4 зүгт зэрэг довтлох «Тив Дэлхийн Аян Дайн» талбайн комбо Ultimate нээгдэнэ.',
    historicalContextMn: 'Евразийн дөрвөн зүгт Монголын эзэнт гүрний хилийг тэлсэн Алтан ургийн их хаад.',
  },
  {
    bondId: 'BOND_05',
    bondNameMn: 'Сорхагтани ба Тولوйн Удмын Хаад',
    bondNameEn: 'Sorghaghtani & The Toluid Emperors',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_071', 'HC_002', 'CAND_009', 'CAND_010'], // Сорхагтани + Хубилай + Мөнх + Хүлэгү
    atkBonusPct: 25,
    defBonusPct: 25,
    hpBonusPct: 30,
    spdBonusPct: 15,
    critBonusPct: 10,
    extraStartRage: 35,
    specialEffectMn: 'Тulуйн удмын 3 хүүгийн Rage дүүрэлт +40% хурдсаж, Сорхагтани бэхи ээлж бүрт багийн сөрөг нөлөөг арилгана.',
    historicalContextMn: 'Мөнх, Хубилай, Хүлэгү, Аригбөх дөрвөн хүүгээ хаан ширээ, эрдэм ухаанд бэлтгэсэн Сорхагтани бэхи.',
  },
  {
    bondId: 'BOND_06',
    bondNameMn: 'Хөх Түрэгийн Гурван Багана',
    bondNameEn: 'Three Pillars of Göktürk Empire',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_002', 'CAND_127', 'CAND_003'], // Билгэ хаган + Күл-тегин + Тонюкук
    atkBonusPct: 25,
    defBonusPct: 40,
    hpBonusPct: 20,
    spdBonusPct: 30,
    critBonusPct: 12,
    extraStartRage: 20,
    specialEffectMn: 'Орхоны Бичээсийн Ивээл: Хурд (SPD) +30%, урд эгнээний хамгаалалт (DEF) +40% өснө.',
    historicalContextMn: 'Түрэгийн хоёрдугаар хаант улсыг сэргээн мандуулсан Билгэ хаан, баатар дүү Күл-тегин, мэргэн зөвлөх Тонюкук.',
  },
  {
    bondId: 'BOND_07',
    bondNameMn: 'Тал Нутгийн Эртний Эзэн Хаад',
    bondNameEn: 'Ancient Steppe Sovereigns',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_001', 'HC_004', 'CAND_077'], // Модун шаньюй + Аттила Хаан + Томирис
    atkBonusPct: 32,
    defBonusPct: 15,
    hpBonusPct: 20,
    spdBonusPct: 25,
    critBonusPct: 22,
    extraStartRage: 20,
    specialEffectMn: 'Модуны «Шүгэлт Сум» ба Аттилагийн довтолгоо нэгдэж, дайсны тэргүүн баатар руу бүх харваач төвлөрч цохино.',
    historicalContextMn: 'Хүннү, Хүн болон Массагет нүүдэлчдийн эртний их удирдагчид.',
  },
  {
    bondId: 'BOND_08',
    bondNameMn: 'Их Юань Гүрний Манлайлал',
    bondNameEn: 'Vanguard of Great Yuan',
    categoryFaction: 'STEPPE',
    requiredCodes: ['HC_002', 'CAND_126'], // Хубилай Хаан + Баян (Баарины)
    atkBonusPct: 26,
    defBonusPct: 24,
    hpBonusPct: 22,
    spdBonusPct: 12,
    critBonusPct: 10,
    extraStartRage: 20,
    specialEffectMn: 'Бүслэлт ба талбайн довтолгоо +30% өсөж, Алтан Гэрэгэ багийн бүх гишүүнд +20% DMG Reduction олгоно.',
    historicalContextMn: 'Хубилай хаан болон Өмнөд Сүн улсыг нэгтгэсэн их жанжин Баарины Баян.',
  },
  {
    bondId: 'BOND_09',
    bondNameMn: 'Бага Хаадын Дахин Нэгдэл',
    bondNameEn: 'Reunification of the Northern Yuan',
    categoryFaction: 'STEPPE',
    requiredCodes: ['HC_008', 'CAND_012', 'CAND_073'], // Мандухай Хатан + Даян хаан + Алтан хан
    atkBonusPct: 28,
    defBonusPct: 25,
    hpBonusPct: 25,
    spdBonusPct: 18,
    critBonusPct: 15,
    extraStartRage: 20,
    specialEffectMn: 'Мандухай Сэцэн хатны нум сум ба Даян хааны морьт цэрэг хавсран довтолж, багийн CRIT +25% өснө.',
    historicalContextMn: 'Зургаан түмэн Монголыг дахин нэгтгэж Алтан ургийн төрийг батжуулсан Мандухай хатан ба Батмөнх Даян хаан.',
  },
  {
    bondId: 'BOND_10',
    bondNameMn: 'Зүүнгарын Цэргийн Хувьсгал ба Талын Бамбай',
    bondNameEn: 'Dzungar Military Revolution & Shields of the Steppe',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_013', 'CAND_111'], // Галдан Бошигт хаан + Аблай хаан
    atkBonusPct: 26,
    defBonusPct: 22,
    hpBonusPct: 20,
    spdBonusPct: 20,
    critBonusPct: 15,
    extraStartRage: 15,
    specialEffectMn:
      '«Миний нутгийн газар шорооноос бурхан гуйсан ч бүү өг!» · Зүүнгарын Буучин отог ба тэмээн их бууны хосолсон довтолгоо +28%, амь багасах тусам DEF өснө.',
    historicalContextMn:
      'Зүүнгарын Хаант Улсын анхны хаан Эрдэнийн Галдан бошигт (1644–1697, «Хаан үгүй бол улсын төр самтарна, Халх үгүй бол Монгол минь хагасарна») болон XVII–XVIII зууны Төв Азийн тусгаар тогтнолын тэмцэл.',
  },
  {
    bondId: 'BOND_11',
    bondNameMn: 'Хайду ба Хутулуны Тал Нутгийн Зориг',
    bondNameEn: 'Kaidu & Princess Khutulun',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_125', 'CAND_072'], // Хайду + Хутулун
    atkBonusPct: 25,
    defBonusPct: 25,
    hpBonusPct: 22,
    spdBonusPct: 20,
    critBonusPct: 18,
    extraStartRage: 15,
    specialEffectMn: 'Хутулуны бөхийн барьц дайсны урд эгнээний Танкийг 2 ээлж хөдөлгөөнгүй (Grapple/Stun) болгоно.',
    historicalContextMn: 'Өгэдэйн угсааны Хайду хан болон бөхийн барилдаанд ялагдаж үзээгүй гүнж Хутулун.',
  },
  {
    bondId: 'BOND_12',
    bondNameMn: 'Андын Тангараг ба Хагарал',
    bondNameEn: 'Blood Brothers & Rivals',
    categoryFaction: 'STEPPE',
    requiredCodes: ['HC_001', 'HC_009'], // Чингис Хаан + Жамуха
    atkBonusPct: 30,
    defBonusPct: 15,
    hpBonusPct: 18,
    spdBonusPct: 22,
    critBonusPct: 25,
    extraStartRage: 20,
    specialEffectMn: 'Тэмүжин, Жамуха хоёр нэг багт гарвал «Гурван Мөрний Холбоо» идэвхжиж хоёулангийн CRIT DMG +45% өснө.',
    historicalContextMn: 'Бага наснаас шагай солилцон анд бололцсон Тэмүжин ба Гүр хаан Жамуха.',
  },
  {
    bondId: 'BOND_13',
    bondNameMn: 'Ахмад Хөвгүүдийн Баруун Аян',
    bondNameEn: 'Western Campaign of the Eldest Sons',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_070', 'CAND_008', 'HC_003'], // Зүчи + Бат хаан + Сүбээдэй
    atkBonusPct: 30,
    defBonusPct: 22,
    hpBonusPct: 25,
    spdBonusPct: 24,
    critBonusPct: 15,
    extraStartRage: 20,
    specialEffectMn: 'Зүүн Европын талд хийсэн морьт маневр: Багийн SPD +24%, дайсны арын эгнээнд 180% AoE хохирол өгнө.',
    historicalContextMn: 'Зүчийн удмын Алтан Ордын үүсэл болон Сүбээдэй, Бат нарын өрнөд аян дайн.',
  },
  {
    bondId: 'BOND_14',
    bondNameMn: 'Мэргэн Хасар ба Монгол Нумчид',
    bondNameEn: 'Khasar & Master Steppe Bowmen',
    categoryFaction: 'STEPPE',
    requiredCodes: ['CAND_005', 'HC_005', 'HC_010'], // Хасар + Зэв + Монгол Хөнгөн Харваач
    atkBonusPct: 28,
    defBonusPct: 12,
    hpBonusPct: 15,
    spdBonusPct: 22,
    critBonusPct: 30,
    extraStartRage: 15,
    specialEffectMn: 'Харваачдын сумын зай болон CRIT магадлал +30% өсөж, 2 сум зэрэг харвана.',
    historicalContextMn: 'Чингисийн дүү Хасарын домогт харвалт ба Монголын морьт харваачид.',
  },

  // --- II. ӨРНӨДИЙН ЭЗЭНТ ГҮРНҮҮД (WEST) ---
  {
    bondId: 'BOND_15',
    bondNameMn: 'Ромын Эзэнт Гүрний Үндэслэгчид',
    bondNameEn: 'Founders of Imperial Rome',
    categoryFaction: 'WEST',
    requiredCodes: ['HC_012', 'CAND_074', 'CAND_075'], // Юлий Цезарь + Октавиан Август + Помпей
    atkBonusPct: 28,
    defBonusPct: 35,
    hpBonusPct: 28,
    spdBonusPct: 15,
    critBonusPct: 15,
    extraStartRage: 30,
    specialEffectMn: 'Багийн хамгаалалт +35%, урд эгнээний цэргүүд цохилт авах бүрт 100% сөрөг довтолгоо хийнэ.',
    historicalContextMn: 'Бүгд Найрамдах Ром улсаас Ромын Эзэнт Гүрэн рүү шилжих үеийн гурван их удирдагч.',
  },
  {
    bondId: 'BOND_16',
    bondNameMn: 'Эртний Дэлхийн Гурван Их Жанжин',
    bondNameEn: 'Supreme Commanders of Antiquity',
    categoryFaction: 'WEST',
    requiredCodes: ['HC_011', 'HC_016', 'CAND_017'], // Александр + Ганнибал + Скипион
    atkBonusPct: 35,
    defBonusPct: 25,
    hpBonusPct: 25,
    spdBonusPct: 22,
    critBonusPct: 20,
    extraStartRage: 25,
    specialEffectMn: 'Тактикийн Төгс Хувилбар: Бүх багийн ATK +35%, дайсны байрлалын хамгаалалтын бонусыг хүчингүй болгоно.',
    historicalContextMn: 'Түүхэн дэх цэргийн урлагийн хамгийн суут гурван жанжин.',
  },
  {
    bondId: 'BOND_17',
    bondNameMn: 'Эллиний Хотын Бамбай ба Далай',
    bondNameEn: 'Shield & Fleet of Classical Hellas',
    categoryFaction: 'WEST',
    requiredCodes: ['HC_014', 'CAND_029', 'CAND_086'], // Леонид + Фемистокл + Перикл
    atkBonusPct: 24,
    defBonusPct: 38,
    hpBonusPct: 30,
    spdBonusPct: 16,
    critBonusPct: 10,
    extraStartRage: 20,
    specialEffectMn: 'Фермопилийн Хаалт: Леонидын HP 1%-иас доош орохгүйгээр 2 ээлж бүх цохилтыг өөр дээрээ татна.',
    historicalContextMn: 'Грек-Персийн дайнд хуурай зам ба тэнгист Эллиний хот улсуудыг хамгаалсан удирдагчид.',
  },
  {
    bondId: 'BOND_18',
    bondNameMn: 'Ромын Таван Сайн Хаан ба Оргил Үе',
    bondNameEn: 'Pax Romana Emperors',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_088', 'CAND_090', 'CAND_089'], // Траян + Марк Аврелий + Аурелиан
    atkBonusPct: 26,
    defBonusPct: 32,
    hpBonusPct: 30,
    spdBonusPct: 14,
    critBonusPct: 12,
    extraStartRage: 25,
    specialEffectMn: 'Ромын Легионы сахилга бат: Ээлж бүрийн эхэнд бүх багийн HP 12%-иар нөхөгдөж, Rage +15 нэмэгдэнэ.',
    historicalContextMn: 'Ромын эзэнт гүрний газар нутгийг хамгийн том хэмжээнд хүргэж, гүн ухаан ба цэргийн хүчээр удирдсан хаад.',
  },
  {
    bondId: 'BOND_19',
    bondNameMn: 'Византийн Сэргэн Мандалт',
    bondNameEn: 'Glory of Constantinople',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_128', 'CAND_018'], // Константин I + Велисарий
    atkBonusPct: 25,
    defBonusPct: 30,
    hpBonusPct: 25,
    spdBonusPct: 15,
    critBonusPct: 10,
    extraStartRage: 20,
    specialEffectMn: 'Константинополийн Хэрэм: Багийн урд эгнээ 35% HP-тэй тэнцэх бамбайтай тулааныг эхлүүлнэ.',
    historicalContextMn: 'Зүүн Ром буюу Византийн эзэнт гүрний үндэслэгч Константин болон их жанжин Велисарий.',
  },
  {
    bondId: 'BOND_20',
    bondNameMn: 'Каролингийн Илд ба Ариун Ром',
    bondNameEn: 'Sword of the Franks & Holy Roman Empire',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_094', 'CAND_019', 'CAND_076'], // Шарль Мартел + Шарлемань + Фридрих Барбаросса
    atkBonusPct: 28,
    defBonusPct: 32,
    hpBonusPct: 28,
    spdBonusPct: 12,
    critBonusPct: 12,
    extraStartRage: 20,
    specialEffectMn: 'Хүнд хуягт рыцариудын дайралт: Жадчин ба Морьт ангиллын DEF +32%, ATK +28%.',
    historicalContextMn: 'Дундад зууны Баруун Европын эзэнт гүрний суурийг тавьсан Франк ба Германы хаад.',
  },
  {
    bondId: 'BOND_21',
    bondNameMn: 'Умардын Тэнгисийн Викинг Хаад',
    bondNameEn: 'Kings of the North Sea',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_097', 'CAND_098', 'CAND_021'], // Рагнар Лодброк + Кнут Агуу + Харальд Хардрада
    atkBonusPct: 34,
    defBonusPct: 18,
    hpBonusPct: 25,
    spdBonusPct: 22,
    critBonusPct: 25,
    extraStartRage: 15,
    specialEffectMn: 'Драккар Хөлгийн Довтолгоо: Цохилт өгөх бүрт 20% цус сорох (Lifesteal) ба дайсны DEF-ийг -20% бууруулна.',
    historicalContextMn: 'Скандинав ба Хойд тэнгисийг эрхшээсэн Викингийн домогт удирдагчид.',
  },
  {
    bondId: 'BOND_22',
    bondNameMn: 'Британи Арлын Титэм ба Домог',
    bondNameEn: 'Crown of Albion',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_091', 'CAND_092', 'CAND_093'], // Артур хаан + Альфред Агуу + Этельфлед
    atkBonusPct: 25,
    defBonusPct: 30,
    hpBonusPct: 28,
    spdBonusPct: 15,
    critBonusPct: 15,
    extraStartRage: 20,
    specialEffectMn: 'Экскалибур ба Уэссексийн Бамбай: Багийн бүх Илдчин ба Танкуудын DEF +30%, сөрөг нөлөөнөөс хамгаална.',
    historicalContextMn: 'Британийн домогт Артур хаан болон Англо-Саксоныг нэгтгэсэн Альфред хаан, охин Этельфлед.',
  },
  {
    bondId: 'BOND_23',
    bondNameMn: 'Оросын Цэрэг Удирдагчид',
    bondNameEn: 'Defenders of Rus & Imperial Russia',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_099', 'CAND_129', 'CAND_130'], // Александр Невский + Суворов + Кутузов
    atkBonusPct: 28,
    defBonusPct: 35,
    hpBonusPct: 30,
    spdBonusPct: 15,
    critBonusPct: 12,
    extraStartRage: 20,
    specialEffectMn: 'Өвлийн Кампанит Тактик: Дайсны SPD -25% буурч, манай багийн DEF +35% өснө.',
    historicalContextMn: 'Невийн тулаанаас Альпийн даваа, Бородино хүртэл ялалт байгуулсан Оросын жанжид.',
  },
  {
    bondId: 'BOND_24',
    bondNameMn: 'Наполеоны Эрин ба Их Бууны Тактик',
    bondNameEn: 'Age of Gunpowder & Grand Strategy',
    categoryFaction: 'WEST',
    requiredCodes: ['HC_013', 'CAND_026', 'CAND_027'], // Наполеон + Фридрих II Агуу + Густав II Адольф
    atkBonusPct: 35,
    defBonusPct: 20,
    hpBonusPct: 20,
    spdBonusPct: 20,
    critBonusPct: 25,
    extraStartRage: 25,
    specialEffectMn: 'Их Бууны Батарей: Арын эгнээний галт зэвсэг ба их бууны талбайн хохирол +40% өснө.',
    historicalContextMn: 'Орчин үеийн Европын шугаман тактик ба их бууны цэргийн урлагийг үндэслэгчид.',
  },

  // --- III. ЦӨЛ БА ОЙРХ ДОРНОД (DESERT) ---
  {
    bondId: 'BOND_25',
    bondNameMn: 'Загалмайтны Дайны Домогт Тулгаралт',
    bondNameEn: 'Chivalry of the Third Crusade',
    categoryFaction: 'DESERT',
    requiredCodes: ['HC_021', 'HC_022'], // Саладин + Ричард Арслан Зүрхт
    atkBonusPct: 30,
    defBonusPct: 28,
    hpBonusPct: 25,
    spdBonusPct: 18,
    critBonusPct: 20,
    extraStartRage: 25,
    specialEffectMn: 'Хүндэтгэлийн Дуэль: Саладин ба Ричард нэг багт гарвал хоёулангийн ATK +30%, DEF +28% өсөж багийг эмчилнэ.',
    historicalContextMn: 'Гуравдугаар загалмайтны дайны үед бие биенийхээ эр зоригийг хүндэтгэсэн хоёр их хаан.',
  },
  {
    bondId: 'BOND_26',
    bondNameMn: 'Аюубид ба Мамлюкийн Илд',
    bondNameEn: 'Shield of Cairo & Damascus',
    categoryFaction: 'DESERT',
    requiredCodes: ['HC_021', 'HC_024', 'CAND_047'], // Саладин + Султан Бейбарс + Шаджар ад-Дурр
    atkBonusPct: 28,
    defBonusPct: 28,
    hpBonusPct: 25,
    spdBonusPct: 22,
    critBonusPct: 18,
    extraStartRage: 20,
    specialEffectMn: 'Мамлюкийн Хүнд Морьт Дайралт: Морьт ангиллын ATK +28%, ээлж бүрт багийн HP 10% нөхөгдөнө.',
    historicalContextMn: 'Египет ба Левантыг хамгаалсан Аюубид, Мамлюкийн удирдагчид.',
  },
  {
    bondId: 'BOND_27',
    bondNameMn: 'Османы Эзэнт Гүрний Дөрвөн Багана',
    bondNameEn: 'Four Sultans of the Sublime Porte',
    categoryFaction: 'DESERT',
    requiredCodes: ['CAND_078', 'CAND_043', 'CAND_112', 'CAND_044'], // Осман I + Мехмед II + Селим I + Сулейман Агуу
    atkBonusPct: 36,
    defBonusPct: 28,
    hpBonusPct: 28,
    spdBonusPct: 18,
    critBonusPct: 25,
    extraStartRage: 30,
    specialEffectMn: 'Дарданеллын Их Буу ба Янычар: Дайсны хуягийг 45% сэтэлж, бүслэлтийн хохирол +45% өснө.',
    historicalContextMn: 'Османы улсыг үүсгэн байгуулж, Константинополийг эзлэн, гурван тивд мандуулсан султанууд.',
  },
  {
    bondId: 'BOND_28',
    bondNameMn: 'Төмөрийн Удмын Сэргэн Мандалт',
    bondNameEn: 'Timurid & Mughal Dynasty',
    categoryFaction: 'DESERT',
    requiredCodes: ['HC_023', 'CAND_110', 'CAND_045', 'CAND_134'], // Доголон Төмөр + Улугбек + Бабур + Акбар Агуу
    atkBonusPct: 32,
    defBonusPct: 25,
    hpBonusPct: 25,
    spdBonusPct: 20,
    critBonusPct: 24,
    extraStartRage: 30,
    specialEffectMn: 'Самаркандаас Дели Хүртэл: Морьт харваач ба Галт зэвсгийн хохирол +35%, эхлэх Rage +30.',
    historicalContextMn: 'Доголон Төмөрөөс эхлэн одон оронч хаан Улугбек болон Их Могулын гүрнийг байгуулсан Бабур, Акбар.',
  },
  {
    bondId: 'BOND_29',
    bondNameMn: 'Ахеменидийн Персийн Эзэн Хаад',
    bondNameEn: 'King of Kings of Persia',
    categoryFaction: 'DESERT',
    requiredCodes: ['CAND_036', 'CAND_037', 'HC_029'], // Кир Агуу + Дарий I + Персийн Үхэшгүй Цэрэг
    atkBonusPct: 26,
    defBonusPct: 30,
    hpBonusPct: 30,
    spdBonusPct: 15,
    critBonusPct: 12,
    extraStartRage: 20,
    specialEffectMn: '10,000 Үхэшгүй Цэрэг: Багийн жадчин ба хаадын HP +30%, ээлж бүрт 15% амь нөхнө.',
    historicalContextMn: 'Эртний Персийн Ахеменидийн эзэнт гүрнийг байгуулсан Кир ба Дарий хаад.',
  },
  {
    bondId: 'BOND_30',
    bondNameMn: 'Исламын Алтан Үеийн Мэргэд',
    bondNameEn: 'Scholars of the Islamic Golden Age',
    categoryFaction: 'DESERT',
    requiredCodes: ['HC_025', 'CAND_041', 'CAND_046'], // Авиценна + Харун ар-Рашид + Ибн Халдун
    atkBonusPct: 18,
    defBonusPct: 30,
    hpBonusPct: 32,
    spdBonusPct: 16,
    critBonusPct: 10,
    extraStartRage: 35,
    specialEffectMn: 'Мэргэн Ухааны Өргөө: Багийн эмчилгээ +45%, бүх баатрын Ultimate Rage зарцуулалт -20% багасна.',
    historicalContextMn: 'Багдадын Мэргэн ухааны өргөө, анагаах ухааны эцэг Ибн Сина ба түүхч Ибн Халдун.',
  },
  {
    bondId: 'BOND_31',
    bondNameMn: 'Арабын Аян Дайны Илд',
    bondNameEn: 'Drawn Swords of the Desert',
    categoryFaction: 'DESERT',
    requiredCodes: ['HC_026', 'CAND_040'], // Халид ибн аль-Валид + Тарик ибн Зияд
    atkBonusPct: 32,
    defBonusPct: 18,
    hpBonusPct: 20,
    spdBonusPct: 26,
    critBonusPct: 24,
    extraStartRage: 15,
    specialEffectMn: 'Гибралтараас Ярмук Хүртэл: Ухрахгүй довтолгоо идэвхжиж ATK +32%, SPD +26% өснө.',
    historicalContextMn: 'Ялагдашгүй жанжин Халид ибн аль-Валид болон Иберийн хойгийг эзэлсэн Тарик ибн Зияд.',
  },
  {
    bondId: 'BOND_32',
    bondNameMn: 'Ираны Сэргэн Мандалтын Шахууд',
    bondNameEn: 'Shahs of Safavid & Afsharid Persia',
    categoryFaction: 'DESERT',
    requiredCodes: ['CAND_079', 'CAND_080'], // Шах Исмаил I + Надир шах
    atkBonusPct: 30,
    defBonusPct: 22,
    hpBonusPct: 22,
    spdBonusPct: 20,
    critBonusPct: 20,
    extraStartRage: 20,
    specialEffectMn: 'Кызылбаш Морьт ба Галт Зэвсэг: CRIT магадлал +20%, ATK +30%.',
    historicalContextMn: 'Сафавидын гүрний үндэслэгч Исмаил I ба «Персийн Наполеон» гэгдсэн Надир шах.',
  },

  // --- IV. ДОРНЫН ГҮРНҮҮД (EAST) ---
  {
    bondId: 'BOND_33',
    bondNameMn: 'Японы Гурван Их Нэгтгэгч',
    bondNameEn: 'Three Great Unifiers of Japan',
    categoryFaction: 'EAST',
    requiredCodes: ['HC_031', 'CAND_050', 'CAND_051'], // Ода Нобунага + Тоётоми Хидэёси + Токугава Иэясу
    atkBonusPct: 38,
    defBonusPct: 28,
    hpBonusPct: 25,
    spdBonusPct: 20,
    critBonusPct: 22,
    extraStartRage: 30,
    specialEffectMn: 'Нагашиногаас Сэкигахара Хүртэл: Галт зэвсэг, Харваач ба Самурай ангиллын довтолгоо +40% өснө.',
    historicalContextMn: 'Сэнгокү эриний дайныг дуусгаж Японыг нэгтгэсэн гурван их даймё.',
  },
  {
    bondId: 'BOND_34',
    bondNameMn: 'Гурван Улсын Тоорын Цэцэрлэгийн Тангараг (Шу Хань)',
    bondNameEn: 'Oath of the Peach Garden & Sleeping Dragon',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_060', 'HC_034', 'HC_037'], // Лю Бэй + Гуань Юй + Жугэ Лян
    atkBonusPct: 34,
    defBonusPct: 26,
    hpBonusPct: 28,
    spdBonusPct: 18,
    critBonusPct: 22,
    extraStartRage: 30,
    specialEffectMn: 'Хөх Луу ба Нойрсож буй Луу: 3-р ээлжийн Ultimate хүч +50%, Гуань Юй дайсны тэргүүнийг шууд цавчина.',
    historicalContextMn: 'Шу Хань улсыг байгуулсан Лю Бэй, үнэнч баатар Гуань Юй, суут стратегич Жугэ Лян.',
  },
  {
    bondId: 'BOND_35',
    bondNameMn: 'Улаан Хавцлын Гурван Эзэн (Вэй, Шу, У)',
    bondNameEn: 'Lords of the Three Kingdoms',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_059', 'CAND_060', 'CAND_140'], // Цао Цао + Лю Бэй + Сунь Цюань
    atkBonusPct: 32,
    defBonusPct: 30,
    hpBonusPct: 30,
    spdBonusPct: 18,
    critBonusPct: 18,
    extraStartRage: 35,
    specialEffectMn: 'Тэнгэрийн Гурван Хуваагдал: Тулаан эхлэхэд бүх багийн Rage +35, бүх үзүүлэлт +30%.',
    historicalContextMn: 'Хятадын Гурван Улсын үеийн Вэй, Шу, У гурван гүрний удирдагчид.',
  },
  {
    bondId: 'BOND_36',
    bondNameMn: 'Дорнын Цэргийн Урлагийн Орой',
    bondNameEn: 'Grandmasters of the Art of War',
    categoryFaction: 'EAST',
    requiredCodes: ['HC_033', 'HC_037', 'CAND_139'], // Сүн Цзы + Жугэ Лян + Сыма И
    atkBonusPct: 25,
    defBonusPct: 30,
    hpBonusPct: 25,
    spdBonusPct: 28,
    critBonusPct: 15,
    extraStartRage: 40,
    specialEffectMn: '«Дайны Урлаг»-ийн Төгс Стратеги: Дайсны бүх баатрын эхлэх Rage -30 хасагдаж, манай багийн Rage +40 нэмэгдэнэ.',
    historicalContextMn: 'Хятадын цэргийн стратеги ба тактикийн сэтгэлгээний гурван оргил.',
  },
  {
    bondId: 'BOND_37',
    bondNameMn: 'Сэнгокүгийн Бар ба Луу',
    bondNameEn: 'Tiger of Kai & Dragon of Echigo',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_052', 'CAND_053'], // Такеда Шинген + Уэсүги Кэнсин
    atkBonusPct: 32,
    defBonusPct: 24,
    hpBonusPct: 22,
    spdBonusPct: 25,
    critBonusPct: 22,
    extraStartRage: 20,
    specialEffectMn: 'Каванакажимагийн Тулаан: Салхи, Ой, Гал, Уул (Фүүринказан) тактик идэвхжиж SPD +25%, ATK +32% өснө.',
    historicalContextMn: 'Сэнгокү үеийн хамгийн алдартай өрсөлдөгчид болох Такеда Шинген ба Уэсүги Кэнсин.',
  },
  {
    bondId: 'BOND_38',
    bondNameMn: 'Гэнпэйн Дайны Домогт Хос',
    bondNameEn: 'Legends of the Genpei War',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_054', 'CAND_055'], // Минамото Ёситсунэ + Томоэ Годзэн
    atkBonusPct: 28,
    defBonusPct: 20,
    hpBonusPct: 20,
    spdBonusPct: 26,
    critBonusPct: 28,
    extraStartRage: 15,
    specialEffectMn: 'Нагината ба Катанагийн Хурд: Эхний 2 ээлжинд зайлсхийлт (Evasion) +30%, CRIT +28%.',
    historicalContextMn: 'XII зууны Японы Гэнпэйн дайны суут жанжин Ёситсунэ ба онцгой дайчин бүсгүй Томоэ Годзэн.',
  },
  {
    bondId: 'BOND_39',
    bondNameMn: 'Сүүдрийн Шиноби ба Илдний Мастер',
    bondNameEn: 'Blades in the Mist',
    categoryFaction: 'EAST',
    requiredCodes: ['HC_036', 'CAND_056', 'CAND_068'], // Миямото Мусаси + Хаттори Ханзо + Ниндзя
    atkBonusPct: 35,
    defBonusPct: 12,
    hpBonusPct: 15,
    spdBonusPct: 30,
    critBonusPct: 35,
    extraStartRage: 20,
    specialEffectMn: 'Нитэн-Ичи ба Ига Шиноби: Арын эгнээний байг шууд онилж CRIT DMG +50%-иар цохино.',
    historicalContextMn: 'Хос сэлмийн мастер Миямото Мусаси болон Игагийн шиноби удирдагч Хаттори Ханзо.',
  },
  {
    bondId: 'BOND_40',
    bondNameMn: 'Цинь ба Хань Гүрний Үүсэл',
    bondNameEn: 'Dawn of Imperial China',
    categoryFaction: 'EAST',
    requiredCodes: ['HC_032', 'CAND_057', 'CAND_058'], // Цинь Ши Хуанди + Сян Юй + Лю Бан
    atkBonusPct: 34,
    defBonusPct: 28,
    hpBonusPct: 30,
    spdBonusPct: 16,
    critBonusPct: 20,
    extraStartRage: 25,
    specialEffectMn: 'Терракотта Легион ба Чу-Хань Тэмцэл: Урд эгнээний цэргүүд үхэхэд чулуун бамбай үлдээнэ.',
    historicalContextMn: 'Хятадыг анх нэгтгэсэн Цинь Ши Хуанди болон Хань гүрний төлөө тулалдсан Сян Юй, Лю Бан.',
  },
  {
    bondId: 'BOND_41',
    bondNameMn: 'Тан Гүрний Алтан Зуун',
    bondNameEn: 'Golden Age of the Tang Dynasty',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_061', 'CAND_063'], // Ли Шиминь (Тайцзун) + У Цзэтянь
    atkBonusPct: 28,
    defBonusPct: 28,
    hpBonusPct: 28,
    spdBonusPct: 18,
    critBonusPct: 15,
    extraStartRage: 30,
    specialEffectMn: 'Чанъанийн Сүр Хүч: Багийн бүх ур чадварын хохирол +28%, эхлэх Rage +30.',
    historicalContextMn: 'Тан гүрнийг цэцэглүүлсэн Тайцзун хаан Ли Шиминь ба Хятадын цорын ганц эмэгтэй эзэн хаан У Цзэтянь.',
  },
  {
    bondId: 'BOND_42',
    bondNameMn: 'Мин Гүрний Далай ба Эргийн Хамгаалалт',
    bondNameEn: 'Dragon Throne & Treasure Fleet of Ming',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_135', 'CAND_066', 'CAND_136'], // Чжу Юаньчжан + Чжэн Хэ + Ци Цзигуан
    atkBonusPct: 28,
    defBonusPct: 30,
    hpBonusPct: 28,
    spdBonusPct: 20,
    critBonusPct: 15,
    extraStartRage: 25,
    specialEffectMn: 'Эрдэнэсийн Флот ба Мандарин Цэрэг: Багийн DEF +30%, Харваач ба Тэнгисийн цэргийн ATK +28%.',
    historicalContextMn: 'Мин гүрний үндэслэгч Чжу Юаньчжан, далайчин адмирал Чжэн Хэ, эргийн хамгаалагч жанжин Ци Цзигуан.',
  },
  {
    bondId: 'BOND_43',
    bondNameMn: 'Солонгосын Хойгийн Гурван Баатар',
    bondNameEn: 'Guardians of Korea',
    categoryFaction: 'EAST',
    requiredCodes: ['CAND_064', 'CAND_115', 'CAND_114'], // Ли Сунсин + Гвангэтхо Агуу + Ким Ю Шин
    atkBonusPct: 30,
    defBonusPct: 32,
    hpBonusPct: 28,
    spdBonusPct: 20,
    critBonusPct: 18,
    extraStartRage: 25,
    specialEffectMn: 'Яст Мэлхий Хөлөг (Кобуксон): Багийн урд эгнээ галын ба сумны хохирлыг 40% бууруулж, сөрөг их буугаар буудна.',
    historicalContextMn: 'Когурёгийн Гвангэтхо хаан, Силлагийн жанжин Ким Ю Шин, Чусоны адмирал Ли Сунсин.',
  },

  // --- V. ЭРТНИЙ ДОМОГТ ИРГЭНШИЛ (ANCIENT) ---
  {
    bondId: 'BOND_44',
    bondNameMn: 'Фараоны Алтан Ураг (Шинэ Хаант Улс)',
    bondNameEn: 'Golden Pharaohs of the New Kingdom',
    categoryFaction: 'ANCIENT',
    requiredCodes: ['CAND_082', 'CAND_083', 'CAND_084', 'CAND_085'], // Рамсес II + Тутмос III + Хатшеpsут + Ахмос I
    atkBonusPct: 32,
    defBonusPct: 30,
    hpBonusPct: 35,
    spdBonusPct: 18,
    critBonusPct: 15,
    extraStartRage: 30,
    specialEffectMn: 'Амон-Рагийн Ивээл: Элсэн цөл болон бүх талбарт багийн амь нөхөлт +35%, тэрэгт цэргийн дайралт +32%.',
    historicalContextMn: 'Эртний Египетийн Шинэ хаант улсыг байгуулж, Кадеш ба Мегиддод ялалт байгуулсан фараонууд.',
  },
  {
    bondId: 'BOND_45',
    bondNameMn: 'Эртний Дорнын Хатад (Нил ба Пальмира)',
    bondNameEn: 'Queens of the Nile & Oasis',
    categoryFaction: 'ANCIENT',
    requiredCodes: ['HC_015', 'CAND_039', 'CAND_084'], // Клеопатра + Зенобия + Хатшепсут
    atkBonusPct: 24,
    defBonusPct: 28,
    hpBonusPct: 32,
    spdBonusPct: 20,
    critBonusPct: 15,
    extraStartRage: 35,
    specialEffectMn: 'Хатан Хааны Дипломат Ухаан: Дайсны хамгийн өндөр ATK-тай баатрын довтолгоог 2 ээлж -35% бууруулна.',
    historicalContextMn: 'Египет болон Пальмирын эзэнт улсыг удирдсан эртний ертөнцийн гурван алдарт хатан.',
  },
  {
    bondId: 'BOND_46',
    bondNameMn: 'Маурья ба Гуптагийн Энэтхэгийн Эзэн Хаад',
    bondNameEn: 'Emperors of Ancient Bharat',
    categoryFaction: 'ANCIENT',
    requiredCodes: ['CAND_102', 'CAND_103', 'CAND_104'], // Чандрагупта Маурья + Ашока + Самудрагупта
    atkBonusPct: 28,
    defBonusPct: 32,
    hpBonusPct: 32,
    spdBonusPct: 14,
    critBonusPct: 15,
    extraStartRage: 25,
    specialEffectMn: 'Ашокагийн Багана ба Дайны Заан: Багийн DEF +32%, ээлж бүрт багийн нийт HP 12%-иар сэргэнэ.',
    historicalContextMn: 'Эртний Энэтхэгийн Маурья болон Гуптагийн эзэнт гүрний гурван их хаан.',
  },
  {
    bondId: 'BOND_47',
    bondNameMn: 'Африкийн Алтан Титэм ба Бамбай',
    bondNameEn: 'Sovereigns of Africa',
    categoryFaction: 'ANCIENT',
    requiredCodes: ['CAND_106', 'CAND_107', 'CAND_108', 'CAND_109'], // Манса Муса + Шака Зулу + Амина + Нзинга
    atkBonusPct: 32,
    defBonusPct: 28,
    hpBonusPct: 30,
    spdBonusPct: 24,
    critBonusPct: 20,
    extraStartRage: 25,
    specialEffectMn: 'Тимбуктугийн Алт ба Зулугийн Эвэр Тактик: Багийн SPD +24%, ATK +32%, ялалтын дараах Алт шагнал +25%.',
    historicalContextMn: 'Мали, Зулу, Заззау болон Ндонго/Матамба улсуудыг удирдсан Африкийн түүхэн хаад, хатад.',
  },

  // --- VI. ЭРХ ЧӨЛӨӨНИЙ ТЭМЦЭГЧИД (REBELS) ---
  {
    bondId: 'BOND_48',
    bondNameMn: 'Ромын Эсрэг Босогчид',
    bondNameEn: 'Defiance Against Rome',
    categoryFaction: 'REBELS',
    requiredCodes: ['CAND_022', 'CAND_023'], // Спартак + Боудикка
    atkBonusPct: 35,
    defBonusPct: 18,
    hpBonusPct: 25,
    spdBonusPct: 24,
    critBonusPct: 28,
    extraStartRage: 20,
    specialEffectMn: 'Гинжийг Таслагчид: Багийн амь багасах тусам ATK болон CRIT магадлал +40% хүртэл өснө.',
    historicalContextMn: 'Ромын эзэнт гүрний ноёрхлын эсрэг боссон Спартак болон Британийн хатан Боудикка.',
  },
  {
    bondId: 'BOND_49',
    bondNameMn: 'Зүүн Европын Төмөр Бамбай',
    bondNameEn: 'Balkan & Carpathian Bulwark',
    categoryFaction: 'REBELS',
    requiredCodes: ['CAND_132', 'CAND_133', 'CAND_025'], // Влад Цепеш + Скандербег + Ян Жижка
    atkBonusPct: 32,
    defBonusPct: 30,
    hpBonusPct: 25,
    spdBonusPct: 20,
    critBonusPct: 22,
    extraStartRage: 20,
    specialEffectMn: 'Уулын Партизан ба Вагон Цайз: Дайсны морьт цэргийн довтолгоог -30% бууруулж, шөнийн дайралт +32% өснө.',
    historicalContextMn: 'XV зууны Валахи, Албани болон Боhemiйн тусгаар тогтнолын удирдагчид.',
  },
  {
    bondId: 'BOND_50',
    bondNameMn: 'Вьетнамын Тусгаар Тогтнолын Баатрууд',
    bondNameEn: 'Indomitable Spirit of Dai Viet',
    categoryFaction: 'REBELS',
    requiredCodes: ['CAND_118', 'CAND_119', 'CAND_120'], // Трүнг эгч дүүс + Чан Хынг Дао + Ле Лой
    atkBonusPct: 30,
    defBonusPct: 28,
    hpBonusPct: 28,
    spdBonusPct: 22,
    critBonusPct: 20,
    extraStartRage: 25,
    specialEffectMn: 'Батьданг Голын Тактик: Дайсны урд эгнээнд 220% ATK гадас/урхины хохирол өгч хурдыг сааруулна.',
    historicalContextMn: 'Вьетнамын тусгаар тогтнолыг хамгаалсан Трүнг эгч дүүс, Чан Хынг Дао болон Ле Лой.',
  },
  {
    bondId: 'BOND_51',
    bondNameMn: 'Шинэ Тивийн Эрх Чөлөөний Удирдагчид',
    bondNameEn: 'Liberators of the Americas',
    categoryFaction: 'REBELS',
    requiredCodes: ['CAND_121', 'CAND_122'], // Жорж Вашингтон + Симон Боливар
    atkBonusPct: 28,
    defBonusPct: 26,
    hpBonusPct: 25,
    spdBonusPct: 20,
    critBonusPct: 18,
    extraStartRage: 25,
    specialEffectMn: 'Тусгаар Тогтнолын Тунхаг: Багийн бүх холбоотны Morale сэргэж ATK +28%, DEF +26% өснө.',
    historicalContextMn: 'Хойд болон Өмнөд Америкийн тусгаар тогтнолын дайныг удирдсан Вашингтон ба Боливар.',
  },
  {
    bondId: 'BOND_52',
    bondNameMn: 'Уугуул Америкийн Салхи ба Ой',
    bondNameEn: 'Guardians of Canyons & Great Lakes',
    categoryFaction: 'REBELS',
    requiredCodes: ['CAND_123', 'CAND_124'], // Жеронимо + Текумсе
    atkBonusPct: 28,
    defBonusPct: 20,
    hpBonusPct: 22,
    spdBonusPct: 28,
    critBonusPct: 25,
    extraStartRage: 15,
    specialEffectMn: 'Ойн Отолт: Тулааны эхний 2 ээлжинд багийн Evasion +25%, харваачдын CRIT +25%.',
    historicalContextMn: 'Уугуул Америкийн овгуудын эвсэл ба эсэргүүцлийг удирдсан Текумсе ба Жеронимо.',
  },
  {
    bondId: 'BOND_53',
    bondNameMn: 'Хаант Оросын Алтан Зуун (Санкт-Петербург)',
    bondNameEn: 'Golden Age of the Russian Empire',
    categoryFaction: 'WEST',
    requiredCodes: ['EXP_041', 'EXP_042', 'CAND_129', 'CAND_130'], // Их Пётр + Их Екатерина + Суворов + Кутузов
    atkBonusPct: 36,
    defBonusPct: 32,
    hpBonusPct: 30,
    spdBonusPct: 20,
    critBonusPct: 22,
    extraStartRage: 35,
    specialEffectMn: 'Полтаваас Бородино Хүртэл: Их буу ба Стратегичийн талбайн хохирол +38%, эхлэх Rage +35.',
    historicalContextMn: 'Оросын Эзэнт Гүрнийг байгуулсан Их Пётр, Алтан үеийг мандуулсан Их Екатерина болон ялагдашгүй жанжид Суворов, Кутузов.',
  },
  {
    bondId: 'BOND_54',
    bondNameMn: 'Эртний Русийн Богатырь ба Дружина',
    bondNameEn: 'Bogatyrs & Princes of Kievan Rus',
    categoryFaction: 'WEST',
    requiredCodes: ['EXP_044', 'EXP_045', 'CAND_099', 'CAND_100'], // Илья Муромец + Святослав I + Александр Невский + Дмитрий Донской
    atkBonusPct: 32,
    defBonusPct: 38,
    hpBonusPct: 34,
    spdBonusPct: 18,
    critBonusPct: 18,
    extraStartRage: 25,
    specialEffectMn: 'Богатырийн Хилийн Харуул: Урд эгнээний 3 баатар 30% Max HP бамбайтай эхэлж, сөрөг довтолгоо +35% өснө.',
    historicalContextMn: 'Киевийн Русийн дайчин ван Святослав, туульсын баатар Илья Муромец, Нева ба Куликовын ялагчид Александр Невский, Дмитрий Донской.',
  },
  {
    bondId: 'BOND_55',
    bondNameMn: 'Сибирийн Казак ба Хаант Оросын Галт Зэвсэг',
    bondNameEn: 'Vanguard of Tsardom & Siberia',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_101', 'EXP_043', 'EXP_046'], // Иван III + Ермак Тимофеевич + Оросын Стрелец
    atkBonusPct: 30,
    defBonusPct: 26,
    hpBonusPct: 25,
    spdBonusPct: 18,
    critBonusPct: 24,
    extraStartRage: 20,
    specialEffectMn: 'Бердыш ба Пищалийн Залп: Дайсны урд эгнээний бамбайг 45% эвдэж, CRIT +24% өсгөнө.',
    historicalContextMn: 'Москвагийн Их Ван Иван III, Сибирийг нээсэн Казак атаман Ермак болон Хаант Оросын Стрелец буучид.',
  },
  {
    bondId: 'BOND_56',
    bondNameMn: 'Пруссийн Төмөр ба Цус (Германы Нэгдэл)',
    bondNameEn: 'Prussian Iron & Blood',
    categoryFaction: 'WEST',
    requiredCodes: ['EXP_047', 'CAND_026', 'EXP_052'], // Отто фон Бисмарк + Фридрих II Агуу + Тевтоны Хөлөг Баатар
    atkBonusPct: 34,
    defBonusPct: 34,
    hpBonusPct: 28,
    spdBonusPct: 18,
    critBonusPct: 22,
    extraStartRage: 30,
    specialEffectMn: 'Төмөр Канцлерийн Реалполитик: Багийн DEF +34%, ATK +34%, эхний ээлжинд дайсны гол Стратегичийг 1 ээлж Silence болгоно.',
    historicalContextMn: 'Тевтоны орденоос Пруссийн Фридрих Их хаан ба Германыг нэгтгэсэн Төмөр Канцлер Отто фон Бисмарк хүртэлх Германы цэргийн уламжлал.',
  },
  {
    bondId: 'BOND_57',
    bondNameMn: 'Венийн Бүслэлтийг Сэтэлсэн Далавчит Гусарууд (1683)',
    bondNameEn: 'Winged Hussars of Kahlenberg (1683)',
    categoryFaction: 'WEST',
    requiredCodes: ['CAND_131', 'EXP_051'], // Ян III Собеский + Польшийн Далавчит Гусар
    atkBonusPct: 36,
    defBonusPct: 24,
    hpBonusPct: 25,
    spdBonusPct: 28,
    critBonusPct: 26,
    extraStartRage: 25,
    specialEffectMn: 'Каленбергийн 18,000 Морьтны Дайралт: Тулаан эхлэхэд Морьт цэргүүд түрүүлж дайрч, дайсны урд эгнээний DEF-ийг -30% сэтэлнэ.',
    historicalContextMn: '1683 оны 9-р сарын 12-ны Венийн тулалдаанд Ян Собеский хааны удирдсан Польшийн Далавчит Гусарын түүхэн дэх хамгийн том морин дайралт.',
  },
  {
    bondId: 'BOND_58',
    bondNameMn: 'Испанийн Алтан Эрин ба Реконкиста',
    bondNameEn: 'Golden Crown of Castile & Conquistadors',
    categoryFaction: 'WEST',
    requiredCodes: ['EXP_050', 'EXP_049', 'CAND_024'], // Кастилийн Изабелла I + Эрнан Кортес + Эль Сид
    atkBonusPct: 32,
    defBonusPct: 28,
    hpBonusPct: 28,
    spdBonusPct: 22,
    critBonusPct: 22,
    extraStartRage: 25,
    specialEffectMn: 'Кастилийн Титэм ба Конкистадор: Багийн эмчилгээ +30%, морьт болон илдчин баатруудын Lifesteal +20%, ATK +32%.',
    historicalContextMn: 'Реконкистагийн баатар Эль Сид, Испанийг нэгтгэсэн Изабелла хатан хаан болон Шинэ Ертөнцийг байлдан дагуулсан Эрнан Кортес.',
  },
  {
    bondId: 'BOND_59',
    bondNameMn: 'Английн Титэм ба Арслан Зүрх',
    bondNameEn: 'Golden Lion & Tudor Armada of England',
    categoryFaction: 'WEST',
    requiredCodes: ['EXP_048', 'HC_022', 'CAND_028'], // Хатан Хаан Елизавета I + Ричард Арслан Зүрхт + Веллингтон гүн
    atkBonusPct: 34,
    defBonusPct: 30,
    hpBonusPct: 28,
    spdBonusPct: 22,
    critBonusPct: 20,
    extraStartRage: 30,
    specialEffectMn: 'Английн Ялагдашгүй Флот ба Улаан Цамцтан: Багийн ATK +34%, DEF +30%, далай ба хуурай замын бүх талбарт SPD +22%.',
    historicalContextMn: 'Испанийн Армадаг ялсан Елизавета I хатан хаан, загалмайтны баатар Ричард I болон Ватерлоогийн ялагч Веллингтон гүн.',
  },
];

// ============================================================================
// 4-Р ТЭНХЛЭГ: ХОЁР ГОРИМТ ТҮҮХЭН ӨРСӨЛДӨӨН БА АНДЫН ХОЛБОО (DUAL-MODE RIVALRY & ALLY PACT)
// Горим А (ALLY_PACT): Нэг багт хамт гарвал "Анд / Эвслийн Холбоо" · ЗӨВХӨН тухайн 2 картад бонус өгнө
// Горим Б (CROSS_TEAM_RIVALRY): Хоёр өөр талд (Тоглогч vs Дайсан) гарвал "Түүхэн Өрсөлдөгч" · Бие биенийхээ эсрэг Дуэль бонус авна
// ============================================================================
export interface NemesisRivalrySpec {
  rivalryId: string;
  titleMn: string;
  sideACode: string;
  sideBCode: string;
  sideAAltCodes?: string[]; // Era variants (e.g. HC181 Залуу Тэмүжин)
  sideBAltCodes?: string[]; // Era variants (e.g. HC195 Жамуха Залуу анд, HC196 Гүр хаан)
  historicalBattleMn: string;
  clashBonusMn: string;
  targetScopeLabelMn: string; // "Зөвхөн тухайн 2 карт"
  allyPactMode: {
    pactNameMn: string;
    pactNameEn: string;
    atkPct: number;
    defPct: number;
    spdPct: number;
    critPct: number;
    startRage: number;
    jointSkillMn: string;
  };
  enemyRivalryMode: {
    rivalryNameMn: string;
    rivalryNameEn: string;
    duelDmgVsRivalPct: number;
    spdPct: number;
    critPct: number;
    armorPenPct: number;
    clashMechanicMn: string;
  };
}

export const NEMESIS_RIVALRY_12_LIST: NemesisRivalrySpec[] = [
  {
    rivalryId: 'NEM_01',
    titleMn: 'Тэмүжин (Чингис Хаан) & Жамуха · Анд Хоёр ба Талын Өрсөлдөгч',
    sideACode: 'HC_001',   // Чингис Хаан
    sideBCode: 'HC_009',   // Жамуха
    sideAAltCodes: ['HC181'], // Залуу Тэмүжин
    sideBAltCodes: ['HC195', 'HC196'], // Жамуха · Залуу анд, Жамуха · Гүр хаан
    historicalBattleMn: 'Хорхонаг Жубурын андын тангараг (1180) ба Арван гурван хүрээ, Хүйтэний тулалдаан (1201)',
    clashBonusMn: 'Нэг багт: «Анд Хоёрын Холбоо» (Зөвхөн энэ 2 карт +25% ATK, +35% CRIT DMG) · Эсрэг талд: «Талын Өрсөлдөгч» (Бие биедээ +30% Duel DMG, +20% SPD)',
    targetScopeLabelMn: 'Зөвхөн Тэмүжин, Жамуха 2 картад үйлчилнэ (Бусад 3 картад нөлөөлөхгүй)',
    allyPactMode: {
      pactNameMn: 'Анд Хоёрын Холбоо (Шагай ба Дээлийн Тангараг)',
      pactNameEn: 'Oath of Blood Brothers (Anda Pact)',
      atkPct: 25,
      defPct: 15,
      spdPct: 20,
      critPct: 35,
      startRage: 25,
      jointSkillMn: '«Гурван Мөрний Хавсралт»: Тэмүжин довтлох бүрт Жамуха 50% магадлалаар ижил бай руу 140% ATK нэмэлт харвалт хийж, хоёр карт тус бүр +15% Lifesteal авна.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Нэг Тэнгэрт Хоёр Нар Мандахгүй (Өрсөлдөгчийн Шаталт)',
      rivalryNameEn: 'Two Suns Cannot Share One Sky (Nemesis Clash)',
      duelDmgVsRivalPct: 30,
      spdPct: 25,
      critPct: 25,
      armorPenPct: 25,
      clashMechanicMn: 'Хоёр өөр талд таарахад Тэмүжин, Жамуха хоёр бие биенийгээ тэргүүн бай болгон цоожилж +30% Duel Damage өгнө. Түрүүлж өрсөлдөгчөө буулгаж авсан нь +60 Rage ба +25% ATK авна.',
    },
  },
  {
    rivalryId: 'NEM_02',
    titleMn: 'Сүбээдэй Баатар & Жалал ад-Дин',
    sideACode: 'HC_003',   // Сүбээдэй
    sideBCode: 'CAND_042', // Жалал ад-Дин Мингбурну
    sideAAltCodes: ['HC183'],
    historicalBattleMn: 'Парваны тулаан ба Инд мөрний эргийн тулалдаан (1221)',
    clashBonusMn: 'Нэг багт: Хоёр морьт жанжны SPD +24%, ATK +22% · Эсрэг талд: Бие биенийхээ эсрэг +28% Duel DMG, Evasion +20%',
    targetScopeLabelMn: 'Зөвхөн Сүбээдэй, Жалал ад-Дин 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Инд Мөрний Хоёр Бүргэд (What-If Эвсэл)',
      pactNameEn: 'Wolves of the Indus',
      atkPct: 24,
      defPct: 14,
      spdPct: 25,
      critPct: 20,
      startRage: 20,
      jointSkillMn: 'Зөвхөн энэ 2 морьт жанжин дайсны жигүүрийг сэтлэхэд бамбайг 40% нэвтэлнэ.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Хорезмын Сүүлчийн Тулаан (Өрсөлдөгч)',
      rivalryNameEn: 'Pursuit Across Khwarazm',
      duelDmgVsRivalPct: 28,
      spdPct: 24,
      critPct: 20,
      armorPenPct: 20,
      clashMechanicMn: 'Хоёр өөр талд таарахад хоёулангийн морьт маневр +24% хурдсаж, бие биедээ +28% хохирол учруулна.',
    },
  },
  {
    rivalryId: 'NEM_03',
    titleMn: 'Хубилай Хаан & Хайду Хан',
    sideACode: 'HC_002',   // Хубилай Хаан
    sideBCode: 'CAND_125', // Хайду
    sideAAltCodes: ['HC182'],
    historicalBattleMn: 'Төв Ази ба Хархорумын төлөөх 30 жилийн дайн (1268–1301)',
    clashBonusMn: 'Нэг багт: Алтан ургийн хоёр хааны Rage +30, ATK +24% · Эсрэг талд: Бие биедээ +28% Duel DMG',
    targetScopeLabelMn: 'Зөвхөн Хубилай, Хайду 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Их Хуралдайн Эвлэрэл (Алтан Ураг)',
      pactNameEn: 'Pax Mongolica Reconciliation',
      atkPct: 24,
      defPct: 22,
      spdPct: 16,
      critPct: 18,
      startRage: 30,
      jointSkillMn: 'Хоёр хаан нэг багт орвол тулаан эхлэхэд хоёулаа +30 Rage-тэй эхэлж, Ultimate хүч +25% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Хаан Ширээний Өрсөлдөөн (Юань vs Өгэдэйн Улс)',
      rivalryNameEn: 'War of the Khaganate Succession',
      duelDmgVsRivalPct: 28,
      spdPct: 18,
      critPct: 22,
      armorPenPct: 20,
      clashMechanicMn: 'Эсрэг талд таарахад хоёр хааны Rage дүүрэх хурд +35% өсөж, бие биенийхээ эсрэг +28% хохирол өгнө.',
    },
  },
  {
    rivalryId: 'NEM_04',
    titleMn: 'Александр Македонский & Дарий III',
    sideACode: 'HC_011',   // Александр
    sideBCode: 'CAND_037', // Дарий
    historicalBattleMn: 'Исс болон Гавгамелийн тулалдаан (331 BC)',
    clashBonusMn: 'Нэг багт: Баруун-Зүүний Эзэн Хаад (+26% ATK, +20% DEF) · Эсрэг талд: Гавгамелийн Дуэль (+30% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Александр, Дарий 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Вавилоны Алтан Титэм (Өрнө-Дорнын Нэгдэл)',
      pactNameEn: 'Synthesis of Hellas & Persia',
      atkPct: 26,
      defPct: 20,
      spdPct: 18,
      critPct: 20,
      startRage: 25,
      jointSkillMn: 'Зөвхөн Александр, Дарий хоёрын ATK +26%, DEF +20% өсөж, цохилт бүр +15 Rage нэмж цэнэглэнэ.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Гавгамелийн Шийдвэрлэх Тулаан (Өрсөлдөгч)',
      rivalryNameEn: 'Clash at Gaugamela',
      duelDmgVsRivalPct: 30,
      spdPct: 22,
      critPct: 24,
      armorPenPct: 25,
      clashMechanicMn: 'Хоёр өөр талд гарахад Александр, Дарий хоёр бие биенийхээ хамгаалалтын 25%-ийг үл тооцно.',
    },
  },
  {
    rivalryId: 'NEM_05',
    titleMn: 'Ганнибал Барка & Скипион Африкан',
    sideACode: 'HC_016',   // Ганнибал Барка
    sideBCode: 'CAND_017', // Скипион Африкан
    historicalBattleMn: 'Канны тулаан ба Замагийн тулалдаан (202 BC)',
    clashBonusMn: 'Нэг багт: Газар Дундын Хоёр Суут Жанжин (+28% ATK, +25% CRIT) · Эсрэг талд: Замагийн Тактикийн Өрсөлдөөн (+30% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Ганнибал, Скипион 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Эртний Ертөнцийн Хоёр Суут Тактикч',
      pactNameEn: 'Twin Grandmasters of Mediterranean Warfare',
      atkPct: 28,
      defPct: 20,
      spdPct: 22,
      critPct: 25,
      startRage: 25,
      jointSkillMn: 'Ганнибал, Скипион хоёр нэг багт байвал дайсны байрлалын хамгаалалтыг 100% задалж, хоёулангийн ATK +28% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Карфаген vs Ромын Замагийн Өрсөлдөөн',
      rivalryNameEn: 'Showdown at Zama',
      duelDmgVsRivalPct: 30,
      spdPct: 22,
      critPct: 25,
      armorPenPct: 25,
      clashMechanicMn: 'Эсрэг багт таарахад хоёр жанжин бие биенийхээ тактикийг сөрж +30% Duel Damage ба +25% CRIT авна.',
    },
  },
  {
    rivalryId: 'NEM_06',
    titleMn: 'Юлий Цезарь & Помпей Агуу',
    sideACode: 'HC_012',   // Юлий Цезарь
    sideBCode: 'CAND_075', // Помпей
    sideAAltCodes: ['HC184'],
    historicalBattleMn: 'Анхны Гурвалсан Холбоо (60 BC) ба Фарсалын тулалдаан (48 BC)',
    clashBonusMn: 'Нэг багт: «Ромын Триумвират Холбоо» (+25% ATK, +25% DEF) · Эсрэг талд: «Фарсалын Иргэний Дайн» (+30% Counter & Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Цезарь, Помпей 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Ромын Триумвиратын Холбоо (Анд Хоёр)',
      pactNameEn: 'First Triumvirate Pact',
      atkPct: 25,
      defPct: 25,
      spdPct: 16,
      critPct: 20,
      startRage: 25,
      jointSkillMn: 'Нэг багт гарахад Цезарь, Помпей хоёр хоёулаа эхний 2 ээлжинд 30% HP бамбай авч, ATK +25% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Рубиконыг Гэтэлсэн Өрсөлдөөн (Фарсал)',
      rivalryNameEn: 'Crossing the Rubicon Clash',
      duelDmgVsRivalPct: 30,
      spdPct: 20,
      critPct: 22,
      armorPenPct: 20,
      clashMechanicMn: 'Хоёр өөр талд гарахад Цезарь, Помпей хоёр бие биенийхээ цохилтод 100% магадлалаар сөрөг цохилт (Counter) хийнэ.',
    },
  },
  {
    rivalryId: 'NEM_07',
    titleMn: 'Саладин Султан & Ричард Арслан Зүрхт',
    sideACode: 'HC_021',   // Саладин
    sideBCode: 'HC_022',   // Ричард I
    historicalBattleMn: 'Арсуф болон Яффагийн тулалдаан, Рамлагийн гэрээ (1191–1192)',
    clashBonusMn: 'Нэг багт: «Хүндэтгэлийн Эвсэл» (+26% ATK, +26% DEF) · Эсрэг талд: «Ариун Газрын Дуэль» (+30% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Саладин, Ричард 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Хүндэтгэлт Хоёр Хааны Гэрээ',
      pactNameEn: 'Chivalric Pact of Jaffa',
      atkPct: 26,
      defPct: 26,
      spdPct: 18,
      critPct: 20,
      startRage: 25,
      jointSkillMn: 'Нэг багт гарвал Саладин Ричардад хүлэг бэлэглэсэн түүхэн домог идэвхжиж, хоёулангийн SPD +18%, ATK/DEF +26% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Гуравдугаар Загалмайтны Их Тулгаралт',
      rivalryNameEn: 'Lions of the Third Crusade',
      duelDmgVsRivalPct: 30,
      spdPct: 20,
      critPct: 25,
      armorPenPct: 22,
      clashMechanicMn: 'Хоёр өөр талд таарахад хоёулангийн CRIT +25%, бие биедээ учруулах хохирол +30% өснө.',
    },
  },
  {
    rivalryId: 'NEM_08',
    titleMn: 'Наполеон Бонапарт & Веллингтон',
    sideACode: 'HC_013',   // Наполеон
    sideBCode: 'CAND_028', // Веллингтон
    sideAAltCodes: ['HC185'],
    historicalBattleMn: 'Ватерлоогийн тулалдаан (1815)',
    clashBonusMn: 'Нэг багт: Европын Их Буу ба Шугаман Тактик (+28% ATK) · Эсрэг талд: Ватерлоогийн Өрсөлдөөн (+30% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Наполеон, Веллингтон 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Европын Хоёр Маршалын Коалиц',
      pactNameEn: 'Grand Coalition of Marshals',
      atkPct: 28,
      defPct: 24,
      spdPct: 18,
      critPct: 22,
      startRage: 25,
      jointSkillMn: 'Наполеоны их буу ба Веллингтоны хамгаалалт хосолж, хоёулангийн ATK +28%, DEF +24% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Ватерлоогийн Шийдвэрлэх Мөргөлдөөн',
      rivalryNameEn: 'Final Duel at Waterloo',
      duelDmgVsRivalPct: 30,
      spdPct: 20,
      critPct: 25,
      armorPenPct: 25,
      clashMechanicMn: 'Эсрэг багт таарахад Наполеон, Веллингтон хоёр бие биенийхээ эсрэг +30% хохирол өгнө.',
    },
  },
  {
    rivalryId: 'NEM_09',
    titleMn: 'Жугэ Лян & Сыма И',
    sideACode: 'HC_037',   // Жугэ Лян
    sideBCode: 'CAND_139', // Сыма И
    historicalBattleMn: 'Учжан талын кампанит ажиллагаа (234)',
    clashBonusMn: 'Нэг багт: Луу ба Бар Стратеги (+35% Skill DMG, +35 Rage) · Эсрэг талд: Оюун Ухааны Өрсөлдөөн (+32% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Жугэ Лян, Сыма И 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Нойрсож Буй Луу ба Зальт Бар (Хос Стратегич)',
      pactNameEn: 'Sleeping Dragon & Cunning Tiger',
      atkPct: 30,
      defPct: 22,
      spdPct: 24,
      critPct: 20,
      startRage: 35,
      jointSkillMn: 'Нэг багт гарвал хоёр стратегич 1-р ээлжинд шууд Ultimate-аа дарааллан хийх хэмжээний +35 Rage авна.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Учжан Талын Оюуны Тулаан',
      rivalryNameEn: 'Mind Games of Wuzhang Plains',
      duelDmgVsRivalPct: 32,
      spdPct: 25,
      critPct: 22,
      armorPenPct: 25,
      clashMechanicMn: 'Эсрэг талд таарахад түрүүлж Ultimate хийсэн стратегич нөгөөгийнхөө Rage-ийг -25 сорж авна.',
    },
  },
  {
    rivalryId: 'NEM_10',
    titleMn: 'Такеда Шинген & Уэсүги Кэнсин',
    sideACode: 'CAND_052', // Такеда Шинген
    sideBCode: 'CAND_053', // Уэсүги Кэнсин
    historicalBattleMn: 'Каванакажимагийн 5 удаагийн тулалдаан (1553–1564)',
    clashBonusMn: 'Нэг багт: «Давс Илгээсэн Хүндэтгэл» (+28% ATK, +25% SPD) · Эсрэг талд: «Каванакажимагийн Дуэль» (+32% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Шинген, Кэнсин 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Кайн Бар ба Эчигогийн Луугийн Тангараг',
      pactNameEn: 'Honor of Salt & Blade',
      atkPct: 28,
      defPct: 22,
      spdPct: 25,
      critPct: 25,
      startRage: 20,
      jointSkillMn: 'Дайсандаа давс илгээж тусалсан самурайн ёс зүйгээр хоёулангийн ATK +28%, SPD +25% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Каванакажимагийн Манан Дундах Халз Тулаан',
      rivalryNameEn: 'Single Combat at Kawanakajima',
      duelDmgVsRivalPct: 32,
      spdPct: 26,
      critPct: 28,
      armorPenPct: 25,
      clashMechanicMn: 'Эсрэг талд таарахад Кэнсин, Шинген хоёрын CRIT +28%, бие биедээ өгөх цохилт +32% өснө.',
    },
  },
  {
    rivalryId: 'NEM_11',
    titleMn: 'Сян Юй & Лю Бан',
    sideACode: 'CAND_057', // Сян Юй
    sideBCode: 'CAND_058', // Лю Бан
    historicalBattleMn: 'Хунмэний найр ба Гайсягийн тулалдаан (206–202 BC)',
    clashBonusMn: 'Нэг багт: «Цинь Гүрнийг Унагасан Ах Дүүс» (+30% ATK) · Эсрэг талд: «Чу-Хань Тэмцэл» (+32% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Сян Юй, Лю Бан 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Цинь Гүрнийг Түлхэн Унагасан Тангараг',
      pactNameEn: 'Sworn Brothers Against Qin',
      atkPct: 30,
      defPct: 24,
      spdPct: 20,
      critPct: 24,
      startRage: 25,
      jointSkillMn: 'Нэг багт гарвал Сян Юйн довтолгоо +30%, Лю Баны хамгаалалт ба дэмжлэг +30% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Чу ба Ханийн Тэнгэрийн Төлөөх Дайн',
      rivalryNameEn: 'Chu-Han Contention',
      duelDmgVsRivalPct: 32,
      spdPct: 22,
      critPct: 26,
      armorPenPct: 25,
      clashMechanicMn: 'Хоёр өөр талд гарахад бие биенийхээ эсрэг +32% Duel Damage өгнө.',
    },
  },
  {
    rivalryId: 'NEM_12',
    titleMn: 'Томирис Хатан & Кир Агуу',
    sideACode: 'CAND_077', // Томирис
    sideBCode: 'CAND_036', // Кир Агуу
    historicalBattleMn: 'Сырдарья мөрний тулалдаан (530 BC)',
    clashBonusMn: 'Нэг багт: Талын Хатан ба Персийн Хаан (+28% ATK, +22% SPD) · Эсрэг талд: Сырдарьягийн Өрсөлдөөн (+30% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Томирис, Кир 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Азийн Хоёр Эртний Эзэн',
      pactNameEn: 'Sovereigns of Steppe & Persia',
      atkPct: 28,
      defPct: 20,
      spdPct: 22,
      critPct: 24,
      startRage: 20,
      jointSkillMn: 'Нэг багт гарвал Томирис, Кир хоёрын ATK +28%, Lifesteal +20% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Эрх Чөлөө ба Эзэнт Гүрний Мөргөлдөөн',
      rivalryNameEn: 'Blood of the Jaxartes',
      duelDmgVsRivalPct: 30,
      spdPct: 24,
      critPct: 26,
      armorPenPct: 25,
      clashMechanicMn: 'Хоёр өөр талд таарахад бие биенийхээ эсрэг +30% Duel Damage ба +26% CRIT өгнө.',
    },
  },
  {
    rivalryId: 'NEM_13',
    titleMn: 'Мөсөн Нуурын Тулаан (1242) · Александр Невский & Тевтоны Хөлөг Баатар',
    sideACode: 'CAND_099', // Александр Невский
    sideBCode: 'EXP_052',  // Тевтоны Хөлөг Баатар
    sideBAltCodes: ['HC272'],
    historicalBattleMn: 'Чудын нуурын «Мөсөн тулалдаан» (Battle on the Ice, 1242 оны 4-р сарын 5)',
    clashBonusMn: 'Нэг багт: «Умардын Төмөр Хэрэм» (+28% DEF, +24% ATK) · Эсрэг талд: «Мөсөн Нуурын Тулаан» (+32% Duel DMG, +25% Armor Pierce)',
    targetScopeLabelMn: 'Зөвхөн Александр Невский, Тевтоны Хөлөг Баатар 2 картад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Балтийн Төмөр Бамбай (What-If Эвсэл)',
      pactNameEn: 'Northern Bulwark of Iron & Ice',
      atkPct: 24,
      defPct: 30,
      spdPct: 15,
      critPct: 18,
      startRage: 25,
      jointSkillMn: 'Нэг багт гарвал Александр Невский ба Тевтоны рыцарь хоёулаа 30% Max HP мөсөн бамбай авч, сөрөг довтолгоо +30% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Чудын Нуурын Мөсөн Тулаан (1242)',
      rivalryNameEn: 'Clash on the Frozen Lake Peipus (1242)',
      duelDmgVsRivalPct: 32,
      spdPct: 20,
      critPct: 24,
      armorPenPct: 25,
      clashMechanicMn: 'Эсрэг талд таарахад Чудын нуурын мөс цөмөрч хүнд хуягийг хүндрүүлэх эффектийн дагуу бие биенийхээ DEF-ийг 25% нэвтэлж +32% Duel Damage өгнө.',
    },
  },
  {
    rivalryId: 'NEM_14',
    titleMn: 'Венийн Бүслэлт (1683) · Ян Собеский / Далавчит Гусар & Османы Эзэнт Гүрэн',
    sideACode: 'EXP_051',  // Польшийн Далавчит Гусар
    sideBCode: 'CAND_044', // Сулейман Агуу / Османы арми
    sideAAltCodes: ['CAND_131', 'HC271'], // Ян Собеский
    sideBAltCodes: ['HC193', 'HC_028'],   // Сулейман Оргил үе / Янычар Буучин
    historicalBattleMn: 'Венийн тулалдаан ба Каленбергийн морин дайралт (1683 оны 9-р сарын 12)',
    clashBonusMn: 'Нэг багт: «Зүүн Европ ба Османы Их Эвсэл» (+28% ATK, +24% SPD) · Эсрэг талд: «Венийн Бүслэлт» (+34% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Далавчит Гусар/Собеский ба Сулейман/Янычар картуудад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Дунайн Хоёр Их Хүчний Гэрээ',
      pactNameEn: 'Pact of the Danube & Crescent',
      atkPct: 28,
      defPct: 22,
      spdPct: 24,
      critPct: 22,
      startRage: 25,
      jointSkillMn: 'Далавчит Гусарын морин дайралт ба Османы галт зэвсэг хавсран хоёр картын ATK +28%, SPD +24% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Венийн Хэрмийн Доорх Шийдвэрлэх Тулаан (1683)',
      rivalryNameEn: 'Relief of Vienna Showdown (1683)',
      duelDmgVsRivalPct: 34,
      spdPct: 26,
      critPct: 25,
      armorPenPct: 25,
      clashMechanicMn: 'Хоёр өөр талд таарахад Каленбергийн уулнаас буух Далавчит Гусар болон Османы арми бие биедээ +34% Duel Damage өгнө.',
    },
  },
  {
    rivalryId: 'NEM_15',
    titleMn: 'Наполеоны Аян Дайн (1799–1812) · Кутузов / Суворов & Наполеон Бонапарт',
    sideACode: 'CAND_130', // Михаил Кутузов
    sideBCode: 'HC_013',   // Наполеон Бонапарт
    sideAAltCodes: ['CAND_129'], // Александр Суворов
    sideBAltCodes: ['HC185'],    // Наполеон (Эзэн хаан)
    historicalBattleMn: 'Бородиногийн тулалдаан ба 1812 оны Эх орны дайн (1812)',
    clashBonusMn: 'Нэг багт: «Тильзитийн Хоёр Эзэнт Гүрний Эвсэл» (+30% ATK, +25% DEF) · Эсрэг талд: «Бородиногийн Их Бууны Нүргээн» (+32% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Кутузов/Суворов ба Наполеон картуудад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Тильзитийн Эзэнт Гүрний Холбоо (Орос-Франц)',
      pactNameEn: 'Grand Alliance of Tilsit',
      atkPct: 30,
      defPct: 25,
      spdPct: 18,
      critPct: 22,
      startRage: 25,
      jointSkillMn: 'Оросын явган цэргийн тэсвэр ба Наполеоны их буу нэгдэж хоёр картын ATK +30%, DEF +25% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: '1812 Оны Бородино ба Оросын Өвлийн Тулаан',
      rivalryNameEn: 'Clash of Borodino & 1812 Campaign',
      duelDmgVsRivalPct: 32,
      spdPct: 20,
      critPct: 25,
      armorPenPct: 25,
      clashMechanicMn: 'Эсрэг талд таарахад Кутузовын өвлийн ухрах тактик ба Наполеоны их буу мөргөлдөж бие биедээ +32% Duel Damage өгнө.',
    },
  },
  {
    rivalryId: 'NEM_16',
    titleMn: 'Сибирийн Тулаан ба Зүүн Европ · Ермак / Святослав & Бат Хаан / Сүбээдэй',
    sideACode: 'EXP_043',  // Ермак Тимофеевич
    sideBCode: 'CAND_008', // Бат Хаан (Алтан Орд / Сибирийн Ханлиг)
    sideAAltCodes: ['EXP_045', 'HC263', 'HC265'], // Святослав I
    sideBAltCodes: ['HC_003', 'HC183'],           // Сүбээдэй Баатар
    historicalBattleMn: 'Иртыш мөрний Чуваш хошууны тулаан (1582) ба Русь-Талын их тулгаралт',
    clashBonusMn: 'Нэг багт: «Евразийн Тайга ба Талын Холбоо» (+28% ATK, +22% SPD) · Эсрэг талд: «Сибирь ба Талын Мөргөлдөөн» (+30% Duel DMG)',
    targetScopeLabelMn: 'Зөвхөн Ермак/Святослав ба Бат хаан/Сүбээдэй картуудад үйлчилнэ',
    allyPactMode: {
      pactNameMn: 'Ижил Мөрнөөс Иртыш Хүртэлх Дайчдын Тангараг',
      pactNameEn: 'Warriors of the Steppe & Taiga',
      atkPct: 28,
      defPct: 20,
      spdPct: 22,
      critPct: 24,
      startRage: 20,
      jointSkillMn: 'Казак буучид, Русийн дружина ба Талын морьт цэрэг нэгдэж ATK +28%, CRIT +24% өснө.',
    },
    enemyRivalryMode: {
      rivalryNameMn: 'Чуваш Хошуу ба Талын Хилийн Тулаан',
      rivalryNameEn: 'Conquest of Sibir & Steppe Clash',
      duelDmgVsRivalPct: 30,
      spdPct: 24,
      critPct: 25,
      armorPenPct: 22,
      clashMechanicMn: 'Хоёр өөр талд таарахад бие биенийхээ эсрэг +30% Duel Damage ба +24% SPD авна.',
    },
  },
];

// ============================================================================
// 4.5-Р ТЭНХЛЭГ: ШАТАЛСАН ЦУГЛУУЛГЫН БАГЦУУД (PROGRESSIVE MULTI-CARD SQUAD SETS)
// Жишээ нь: "Чингисийн Дөрвөн Нохой" (2/4 ➔ 3/4 ➔ 4/4 карт цуглуулж хамт гаргах тусам
// ЗӨВХӨН тухайн багцын картуудын бонус шаталж өсөх бөгөөд 4/4 бүтэн болоход Ultimate нээгдэнэ)
// ============================================================================
export interface ProgressiveSquadSetSpec {
  setId: string;
  setNameMn: string;
  setNameEn: string;
  factionCode: MacroFaction6Code;
  historicalLoreMn: string;
  collectionMotivationMn: string;
  members: {
    slotTitleMn: string;
    primaryCode: string;
    altCodes?: string[];
  }[];
  tiers: {
    requiredCount: number; // 2, 3, or 4
    tierLabelMn: string;
    atkPct: number;
    defPct: number;
    spdPct: number;
    critPct: number;
    startRage: number;
    effectDescMn: string;
  }[];
}

export const PROGRESSIVE_SQUAD_SETS_8: ProgressiveSquadSetSpec[] = [
  {
    setId: 'SET_01_FOUR_HOUNDS',
    setNameMn: 'Чингисийн Дөрвөн Нохой (4 Картын Домогт Багц)',
    setNameEn: 'Four Hounds of Genghis Khan (Jebe, Subutai, Jelme, Kublai Noyon)',
    factionCode: 'STEPPE',
    historicalLoreMn: '«Монголын Нууц Товчоо»-ны §195-д дурдсан: Чингис хааны тэргүүн эгнээнд төмөр гинжнээс мултарсан мэт довтолдог Сүбээдэй, Зэв, Жэлмэ, Хубилай ноён (эсвэл Зэв/Сүбээдэйн оргил эрин хувилбар) дөрвөн цохилтын жанжин.',
    collectionMotivationMn: '2 карттай тоглогч +14% ATK авч эхлэх боловч 3 дахь болон 4 дэх нохойг гача/хэлтэрхийгээр цуглуулж 4/4 бүтэн гаргамагц +38% ATK ба «100% Бамбай Сэтлэх Дөрвөн Нохойн Дайралт» нээгдэх тул бүх 4 картыг цуглуулах хүчтэй сэдэл төрүүлнэ!',
    members: [
      { slotTitleMn: '1-р Нохой: Сүбээдэй баатар', primaryCode: 'HC_003', altCodes: ['HC183'] },
      { slotTitleMn: '2-р Нохой: Зэв ноён', primaryCode: 'HC_005', altCodes: ['HC199', 'HC200'] },
      { slotTitleMn: '3-р Нохой: Жэлмэ баатар', primaryCode: 'CAND_069' },
      { slotTitleMn: '4-р Нохой: Хубилай ноён / Өрнөдийн Сүбээдэй', primaryCode: 'HC183', altCodes: ['HC199', 'HC_002'] },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/4 Карт · Хос Соёо (Tier I)',
        atkPct: 14,
        defPct: 5,
        spdPct: 12,
        critPct: 10,
        startRage: 10,
        effectDescMn: 'Зөвхөн талбарт гарсан 2 «Дөрвөн нохой» картын ATK +14%, SPD +12% өснө.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/4 Карт · Гурвалсан Ангуучлал (Tier II)',
        atkPct: 25,
        defPct: 10,
        spdPct: 20,
        critPct: 18,
        startRage: 20,
        effectDescMn: 'Зөвхөн талбарт гарсан 3 картын ATK +25%, SPD +20%, CRIT +18%, дайсны бамбайг 50% үл тооцно.',
      },
      {
        requiredCount: 4,
        tierLabelMn: '4/4 БҮРЭН БАГЦ · Чингисийн Дөрвөн Нохой (MAX Tier III)',
        atkPct: 38,
        defPct: 18,
        spdPct: 28,
        critPct: 28,
        startRage: 30,
        effectDescMn: '🔥 Зөвхөн энэ 4 картын ATK +38%, SPD +28%, CRIT +28%! Тусгай чадвар: Дайсны бамбайг (Shield) 100% үл тооцон цохиж, нэг нь Ultimate хийхэд бусад 3 нохой зэрэг дайрна!',
      },
    ],
  },
  {
    setId: 'SET_02_FOUR_STEEDS',
    setNameMn: 'Их Хааны Дөрвөн Хүлэг Баатар (4 Картын Багц)',
    setNameEn: 'Four Steeds of the Great Khan (Bo’orchu, Mukhali, Borokhul, Chilaun)',
    factionCode: 'STEPPE',
    historicalLoreMn: 'Чингис хааны төрийн хоёр жигүүр, арын алба, хамгаалалтыг даасан Хөлөг Боорчи, Гоо ван Мухулай, Борохул, Чулуун дөрвөн хүлэг баатар.',
    collectionMotivationMn: 'Хамгаалалт ба сөрөг довтолгооны шилдэг 4 картыг бүрдүүлснээр баруун, зүүн жигүүр нуршгүй болно.',
    members: [
      { slotTitleMn: '1-р Хүлэг: Боорчи баатар', primaryCode: 'HC_006', altCodes: ['HC197', 'HC198'] },
      { slotTitleMn: '2-р Хүлэг: Гоо ван Мухулай', primaryCode: 'CAND_011' },
      { slotTitleMn: '3-р Хүлэг: Борохул баатар', primaryCode: 'EXP_040', altCodes: ['HC260', 'HC198'] },
      { slotTitleMn: '4-р Хүлэг: Чулуун баатар', primaryCode: 'EXP_008', altCodes: ['HC228', 'HC_001'] },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/4 Карт · Хоёр Жигүүрийн Түшиг (Tier I)',
        atkPct: 12,
        defPct: 16,
        spdPct: 8,
        critPct: 8,
        startRage: 10,
        effectDescMn: 'Зөвхөн гарсан 2 картын DEF +16%, ATK +12% өснө.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/4 Карт · Есөн Өрлөгийн Бамбай (Tier II)',
        atkPct: 22,
        defPct: 28,
        spdPct: 14,
        critPct: 12,
        startRage: 20,
        effectDescMn: 'Зөвхөн гарсан 3 картын DEF +28%, ATK +22%, сөрөг довтолгоо +25% өснө.',
      },
      {
        requiredCount: 4,
        tierLabelMn: '4/4 БҮРЭН БАГЦ · Дөрвөн Хүлэг Баатар (MAX Tier III)',
        atkPct: 32,
        defPct: 40,
        spdPct: 20,
        critPct: 18,
        startRage: 30,
        effectDescMn: '🔥 Зөвхөн энэ 4 картын DEF +40%, ATK +32%! Нэг хүлэг цохиулахад бусад нь хамгаалж хохирлыг хувааж үүрнэ.',
      },
    ],
  },
  {
    setId: 'SET_03_GOLDEN_KHAGANS_4',
    setNameMn: 'Алтан Ургийн Дөрвөн Зүгийн Хаад (4 Картын Багц)',
    setNameEn: 'Four Directions of the Golden Lineage (Ögedei, Batu, Möngke, Hulagu)',
    factionCode: 'STEPPE',
    historicalLoreMn: 'Евразийн 4 зүгт Монголын эзэнт гүрнийг тэлсэн Өгэдэй, Бат, Мөнх, Хүлэгү дөрвөн их хаан.',
    collectionMotivationMn: '4 хааныг бүтэн цуглуулснаар «Тив Дэлхийн Аян Дайн» 4 зүгийн AoE комбо нээгдэнэ.',
    members: [
      { slotTitleMn: 'Их Ордын Хаан: Өгэдэй хаан', primaryCode: 'CAND_007' },
      { slotTitleMn: 'Алтан Ордын Хаан: Бат хаан', primaryCode: 'CAND_008' },
      { slotTitleMn: 'Их Хаан: Мөнх хаан', primaryCode: 'CAND_009' },
      { slotTitleMn: 'Ил Хаан: Хүлэгү хаан', primaryCode: 'CAND_010' },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/4 Карт · Хоёр Улсын Хаан (Tier I)',
        atkPct: 15,
        defPct: 12,
        spdPct: 10,
        critPct: 8,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан 2 хааны ATK +15%, DEF +12%, Start Rage +15.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/4 Карт · Гурван Тивийн Захирагч (Tier II)',
        atkPct: 24,
        defPct: 20,
        spdPct: 16,
        critPct: 14,
        startRage: 25,
        effectDescMn: 'Зөвхөн гарсан 3 хааны ATK +24%, DEF +20%, Start Rage +25.',
      },
      {
        requiredCount: 4,
        tierLabelMn: '4/4 БҮРЭН БАГЦ · Дөрвөн Зүгийн Эзэн Хаад (MAX Tier III)',
        atkPct: 35,
        defPct: 30,
        spdPct: 22,
        critPct: 20,
        startRage: 35,
        effectDescMn: '🔥 Зөвхөн энэ 4 хааны ATK +35%, DEF +30%, Start Rage +35! «Тив Дэлхийн Аян Дайн» талбайн AoE цохилт идэвхжинэ.',
      },
    ],
  },
  {
    setId: 'SET_04_PEACH_GARDEN_3',
    setNameMn: 'Тоорын Цэцэрлэгийн Анд ба Нойрсож Буй Луу (3 Картын Багц)',
    setNameEn: 'Oath of the Peach Garden & Sleeping Dragon (Liu Bei, Guan Yu, Zhuge Liang)',
    factionCode: 'EAST',
    historicalLoreMn: 'Гурван Улсын Шу Хань гүрнийг босгосон Лю Бэй, Гуань Юй, Жугэ Лян гурвын үхэн үхтлээ үнэнч явах тангараг.',
    collectionMotivationMn: '2 карт нь «Анд ах дүүс», 3 дахь карт болох Жугэ Лянг нэмбэл Ultimate хүч +45% болж тэсэрнэ.',
    members: [
      { slotTitleMn: 'Эзэн Хаан: Лю Бэй', primaryCode: 'CAND_060' },
      { slotTitleMn: 'Дайны Бурхан: Гуань Юй', primaryCode: 'HC_034' },
      { slotTitleMn: 'Их Стратегич: Жугэ Лян', primaryCode: 'HC_037' },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/3 Карт · Тоорын Цэцэрлэгийн Тангараг (Tier I)',
        atkPct: 18,
        defPct: 15,
        spdPct: 10,
        critPct: 12,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан 2 картын ATK +18%, DEF +15%.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/3 БҮРЭН БАГЦ · Шу Ханийн Гурван Эрдэнэ (MAX Tier II)',
        atkPct: 34,
        defPct: 26,
        spdPct: 18,
        critPct: 24,
        startRage: 30,
        effectDescMn: '🔥 Зөвхөн энэ 3 картын ATK +34%, Ultimate хохирол +45%! Гуань Юй дайсны хамгийн бага амьтай баатрыг шууд цавчина.',
      },
    ],
  },
  {
    setId: 'SET_05_JAPAN_3_UNIFIERS',
    setNameMn: 'Японы Гурван Их Нэгтгэгч (3 Картын Багц)',
    setNameEn: 'Three Great Unifiers of Sengoku Japan (Nobunaga, Hideyoshi, Ieyasu)',
    factionCode: 'EAST',
    historicalLoreMn: 'Сэнгокү эриний 100 жилийн дайныг эцэслэж Японыг нэгтгэсэн Ода Нобунага, Тоётоми Хидэёси, Токугава Иэясу.',
    collectionMotivationMn: '3 даймёг бүгдийг нь цуглуулж гаргаснаар галт зэвсэг ба самурайн CRIT +35% болно.',
    members: [
      { slotTitleMn: '1. Эхлүүлэгч: Ода Нобунага', primaryCode: 'HC_031', altCodes: ['HC186'] },
      { slotTitleMn: '2. Нэгтгэгч: Тоётоми Хидэёси', primaryCode: 'CAND_050' },
      { slotTitleMn: '3. Тогтоогч: Токугава Иэясу', primaryCode: 'CAND_051' },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/3 Карт · Сэнгокүгийн Залгамжлал (Tier I)',
        atkPct: 18,
        defPct: 14,
        spdPct: 12,
        critPct: 15,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан 2 картын ATK +18%, CRIT +15%.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/3 БҮРЭН БАГЦ · Тэнгэрийн Доорх Нэгдэл (MAX Tier II)',
        atkPct: 38,
        defPct: 28,
        spdPct: 20,
        critPct: 30,
        startRage: 30,
        effectDescMn: '🔥 Зөвхөн энэ 3 картын ATK +38%, CRIT +30%, Start Rage +30!',
      },
    ],
  },
  {
    setId: 'SET_06_OTTOMAN_4_SULTANS',
    setNameMn: 'Османы Эзэнт Гүрний Дөрвөн Их Султан (4 Картын Багц)',
    setNameEn: 'Four Pillars of the Ottoman Empire (Osman I, Mehmed II, Selim I, Suleiman)',
    factionCode: 'DESERT',
    historicalLoreMn: 'Османы гүрнийг үүсгэж, Константинополийг эзлэн, 3 тивд ноёрхлоо тогтоосон 4 их султан.',
    collectionMotivationMn: '4 султаныг цуглуулснаар Дарданеллын их бууны хуяг сэтлэлт 45%-д хүрнэ.',
    members: [
      { slotTitleMn: 'Үндэслэгч: Осман I', primaryCode: 'CAND_078' },
      { slotTitleMn: 'Байлдан дагуулагч: Мехмед II', primaryCode: 'CAND_043' },
      { slotTitleMn: 'Явуз: Селим I', primaryCode: 'CAND_112' },
      { slotTitleMn: 'Хууль тогтоогч: Сулейман Агуу', primaryCode: 'CAND_044', altCodes: ['HC193'] },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/4 Карт · Османы Илд (Tier I)',
        atkPct: 15,
        defPct: 12,
        spdPct: 10,
        critPct: 10,
        startRage: 10,
        effectDescMn: 'Зөвхөн гарсан 2 султаны ATK +15%, DEF +12%.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/4 Карт · Гурван Тэнгисийн Эзэн (Tier II)',
        atkPct: 25,
        defPct: 20,
        spdPct: 14,
        critPct: 18,
        startRage: 20,
        effectDescMn: 'Зөвхөн гарсан 3 султаны ATK +25%, DEF +20%, хуяг нэвтлэлт +25%.',
      },
      {
        requiredCount: 4,
        tierLabelMn: '4/4 БҮРЭН БАГЦ · Дээд Портын 4 Султан (MAX Tier III)',
        atkPct: 36,
        defPct: 28,
        spdPct: 18,
        critPct: 25,
        startRage: 30,
        effectDescMn: '🔥 Зөвхөн энэ 4 султаны ATK +36%, DEF +28%, дайсны хуягийг 45% сэтэлнэ!',
      },
    ],
  },
  {
    setId: 'SET_07_RUSSIAN_IMPERIAL_4',
    setNameMn: 'Хаант Оросын Дөрвөн Тулгуур (4 Картын Домогт Багц)',
    setNameEn: 'Four Pillars of Imperial Russia (Peter the Great, Catherine the Great, Suvorov, Kutuzov)',
    factionCode: 'WEST',
    historicalLoreMn: 'Оросын Эзэнт Гүрнийг тэнгисийн ба хуурай замын их гүрэн болгосон Их Пётр, Их Екатерина болон ялагдашгүй фельдмаршалууд Суворов, Кутузов.',
    collectionMotivationMn: 'Орос болон CIS бүсийн тоглогчдын хамгийн их цуглуулахыг хүсдэг 4 картыг бүтэн гаргаснаар «Полтав ба Бородиногийн Их Бууны Батарей» +38% ATK комбо нээгдэнэ!',
    members: [
      { slotTitleMn: '1. Эзэн Хаан: Их Пётр (Пётр I)', primaryCode: 'EXP_041', altCodes: ['HC261'] },
      { slotTitleMn: '2. Хатан Хаан: Их Екатерина', primaryCode: 'EXP_042', altCodes: ['HC262'] },
      { slotTitleMn: '3. Генералиссимус: Александр Суворов', primaryCode: 'CAND_129' },
      { slotTitleMn: '4. Фельдмаршал: Михаил Кутузов', primaryCode: 'CAND_130' },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/4 Карт · Санкт-Петербургийн Тунхаг (Tier I)',
        atkPct: 16,
        defPct: 14,
        spdPct: 10,
        critPct: 12,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан 2 картын ATK +16%, DEF +14%, Start Rage +15.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/4 Карт · Хоёр Толгойт Алтан Бүргэд (Tier II)',
        atkPct: 26,
        defPct: 24,
        spdPct: 16,
        critPct: 18,
        startRage: 25,
        effectDescMn: 'Зөвхөн гарсан 3 картын ATK +26%, DEF +24%, их бууны бамбай эвдлэлт +50%.',
      },
      {
        requiredCount: 4,
        tierLabelMn: '4/4 БҮРЭН БАГЦ · Хаант Оросын Алтан Зуун (MAX Tier III)',
        atkPct: 38,
        defPct: 34,
        spdPct: 22,
        critPct: 26,
        startRage: 35,
        effectDescMn: '🔥 Зөвхөн энэ 4 картын ATK +38%, DEF +34%, Start Rage +35! Их Пётр Ultimate хийхэд Суворов, Кутузов нар дагалдах цохилт өгнө!',
      },
    ],
  },
  {
    setId: 'SET_08_EUROPEAN_ROYAL_TITANS_4',
    setNameMn: 'Европын Эзэнт Гүрнүүдийн 4 Төмөр Титэм (Герман, Англи, Испани, Польш)',
    setNameEn: 'Four Iron Crowns of Europe (Bismarck, Elizabeth I, Isabella I, Winged Hussar / Sobieski)',
    factionCode: 'WEST',
    historicalLoreMn: 'Германыг нэгтгэсэн Төмөр Канцлер Бисмарк, Английн Алтан үеийн Елизавета I, Испанийг нэгтгэсэн Изабелла I болон Польш-Литвийн Далавчит Гусар / Ян Собеский.',
    collectionMotivationMn: 'Баруун болон Төв Европын №1 үндэсний баатруудыг нэг багт цуглуулснаар бүх үзүүлэлт +36% өснө!',
    members: [
      { slotTitleMn: '1. Герман: Отто фон Бисмарк', primaryCode: 'EXP_047', altCodes: ['HC267', 'CAND_026'] },
      { slotTitleMn: '2. Англи: Хатан Хаан Елизавета I', primaryCode: 'EXP_048', altCodes: ['HC268', 'HC_022'] },
      { slotTitleMn: '3. Испани: Кастилийн Изабелла I / Кортес', primaryCode: 'EXP_050', altCodes: ['HC270', 'EXP_049', 'HC269'] },
      { slotTitleMn: '4. Польш: Далавчит Гусар / Ян Собеский', primaryCode: 'EXP_051', altCodes: ['HC271', 'CAND_131'] },
    ],
    tiers: [
      {
        requiredCount: 2,
        tierLabelMn: '2/4 Карт · Европын Титмийн Холбоо (Tier I)',
        atkPct: 16,
        defPct: 15,
        spdPct: 12,
        critPct: 14,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан 2 картын ATK +16%, DEF +15%, Start Rage +15.',
      },
      {
        requiredCount: 3,
        tierLabelMn: '3/4 Карт · Тивийн Их Коалиц (Tier II)',
        atkPct: 26,
        defPct: 24,
        spdPct: 18,
        critPct: 20,
        startRage: 25,
        effectDescMn: 'Зөвхөн гарсан 3 картын ATK +26%, DEF +24%, SPD +18%.',
      },
      {
        requiredCount: 4,
        tierLabelMn: '4/4 БҮРЭН БАГЦ · Европын Дөрвөн Их Гүрэн (MAX Tier III)',
        atkPct: 36,
        defPct: 32,
        spdPct: 24,
        critPct: 26,
        startRage: 35,
        effectDescMn: '🔥 Зөвхөн энэ 4 картын ATK +36%, DEF +32%, SPD +24%, Start Rage +35! Европын 4 их гүрний нэгдсэн стратеги идэвхжинэ.',
      },
    ],
  },
];

// ============================================================================
// 4.6-Р ТЭНХЛЭГ: ЦАГ ҮЕ ДАМНАСАН СОЁЛ ИРГЭНШЛИЙН ПАНТЕОН ХОЛБОО (CROSS-ERA PANTHEON BONDS)
// Түүхэндээ өөр өөр зуунд амьдарч, хоорондоо уулзаж байгаагүй ч ижил соёл иргэншил,
// цэргийн урлагийн өв залгамжлал эсвэл түүхэн архетипээрээ логиктой холбогддог баатрууд.
// Жишээ нь: Александр Македонский + Юлий Цезарь + Наполеон Бонапарт = «Барууны Соёл Иргэншлийн Агуу Жанжид».
// Мөн нэг карт Rivalry + Шаталсан багц + Пантеон холбоог ХЯЗГААРГҮЙ ДАВХАР (Multi-Stack) авч чадна!
// ============================================================================
export interface CrossEraPantheonBondSpec {
  pantheonId: string;
  pantheonNameMn: string;
  pantheonNameEn: string;
  eraSpanMn: string;
  rationaleMn: string;
  eligibleCodes: string[];
  autoIncludeRule?: {
    macroFaction?: MacroFaction6Code;
    titleTag?: TitleTag8Code;
  };
  tiers: {
    minCount: number; // 2 or 3
    tierLabelMn: string;
    atkPct: number;
    defPct: number;
    spdPct: number;
    critPct: number;
    startRage: number;
    effectDescMn: string;
  }[];
}

export const CROSS_ERA_PANTHEON_8_LIST: CrossEraPantheonBondSpec[] = [
  {
    pantheonId: 'PANTHEON_01_WESTERN_CONQUERORS',
    pantheonNameMn: 'Барууны Соёл Иргэншлийн Агуу Жанжид',
    pantheonNameEn: 'Grand Commanders of Western Civilization',
    eraSpanMn: 'МЭӨ IV зуун (Македон, Карфаген, Ром) ➔ XIX зуун (Наполеон, Суворов, Бисмарк)',
    rationaleMn:
      'Александр Македонский, Юлий Цезарь, Ганнибал, Скипион, Их Пётр, Суворов, Кутузов, Наполеон Бонапарт, Отто фон Бисмарк нар өөр өөр эринд амьдарсан ч Европын цэргийн стратеги, корпусын маневр, тактикийн сэтгэлгээний нэгэн цул өв залгамжлалыг бүтээсэн жанжид.',
    eligibleCodes: [
      'HC_011',   // Александр Македонский
      'HC_012',   // Юлий Цезарь
      'HC184',    // Юлий Цезарь (Диктатор)
      'HC_013',   // Наполеон Бонапарт
      'HC185',    // Наполеон (Эзэн хаан)
      'HC_016',   // Ганнибал Барка
      'CAND_017', // Скипион Африкан
      'CAND_019', // Шарлемань
      'CAND_028', // Веллингтон
      'CAND_018', // Велисарий
      'CAND_075', // Помпей Агуу
      'CAND_088', // Траян
      'CAND_027', // Густав II Адольф
      'CAND_026', // Фридрих II Агуу
      'CAND_129', // Александр Суворов
      'CAND_130', // Михаил Кутузов
      'CAND_131', // Ян III Собеский
      'EXP_041',  // Их Пётр (HC261)
      'HC261',
      'EXP_045',  // Святослав I (HC265)
      'HC265',
      'EXP_047',  // Отто фон Бисмарк (HC267)
      'HC267',
      'EXP_049',  // Эрнан Кортес (HC269)
      'HC269',
    ],
    autoIncludeRule: {
      macroFaction: 'WEST',
      titleTag: 'Tactician',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Жанжин · Өрнөдийн Цэргийн Залгамжлал (Tier I)',
        atkPct: 16,
        defPct: 12,
        spdPct: 10,
        critPct: 14,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан Европын жанжин картуудын ATK +16%, CRIT +14%, Start Rage +15.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Жанжин · Барууны Соёл Иргэншлийн Агуу Жанжид (MAX Tier II)',
        atkPct: 28,
        defPct: 20,
        spdPct: 18,
        critPct: 22,
        startRage: 25,
        effectDescMn:
          '🏛️ Зөвхөн эдгээр жанжин картуудын ATK +28%, CRIT +22%, SPD +18%! Дайсны хамгаалалтын жагсаалыг 35% нэвтэлж, бусад Rivalry/Bond бонустай 100% давхар хуримтлагдана!',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_02_ETERNAL_STEPPE_KHAGANS',
    pantheonNameMn: 'Тал Нутгийн Мөнхийн Эзэн Хаад (Хүннү ➔ Түрэг ➔ Их Монгол ➔ Ойрад)',
    pantheonNameEn: 'Eternal Khagans of the Great Eurasian Steppe',
    eraSpanMn: 'МЭӨ 209 он (Модунь Шаньюй) ➔ XVII зуун (Галдан Бошигт)',
    rationaleMn:
      'Мянга гаруй жилийн зайтай төрсөн ч Хүннү, Түрэг, Их Монгол, Алтан Орд, Зүүнгарын тал нутгийн нүүдэлчин эзэнт гүрний төрийн тамга ба морьт цэргийн уламжлалыг залгамжилсан их хаад.',
    eligibleCodes: [
      'CAND_001', // Модунь Шаньюй
      'HC_004',   // Аттила Хаан
      'CAND_002', // Билгэ Хаан
      'HC_001',   // Чингис Хаан
      'HC181',    // Залуу Тэмүжин
      'HC_002',   // Хубилай Хаан
      'HC182',    // Юанийн Хубилай
      'CAND_007', // Өгэдэй Хаан
      'CAND_008', // Бат Хаан
      'CAND_009', // Мөнх Хаан
      'CAND_010', // Хүлэгү Хаан
      'CAND_011', // Гоо ван Мухулай
      'CAND_012', // Батмөнх Даян Хаан
      'HC_008',   // Мандухай Сэцэн Хатан
      'CAND_013', // Галдан бошигт хаан
      'HC_023',   // Доголон Төмөр
    ],
    autoIncludeRule: {
      macroFaction: 'STEPPE',
      titleTag: 'GreatKhan',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Хаан · Тал Нутгийн Төрийн Залгамжлал (Tier I)',
        atkPct: 16,
        defPct: 12,
        spdPct: 15,
        critPct: 12,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан тал нутгийн хаадын ATK +16%, SPD +15%, Start Rage +15.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Хаан · Мөнх Тэнгэрийн Эзэн Хаад (MAX Tier II)',
        atkPct: 28,
        defPct: 20,
        spdPct: 24,
        critPct: 20,
        startRage: 25,
        effectDescMn:
          '🐺 Зөвхөн гарсан тал нутгийн хаадын ATK +28%, SPD +24%, Start Rage +25! Морьт довтолгоо бүр дайсны Rage-ийг -15 дарна.',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_03_EASTERN_STRATEGISTS',
    pantheonNameMn: 'Дорно Дахины Цэргийн Суут Ухаантнууд',
    pantheonNameEn: 'Grand Strategists of the Eastern Art of War',
    eraSpanMn: 'МЭӨ V зуун (Сүнз) ➔ XVII зуун (Сэнгокү ба Чусон)',
    rationaleMn:
      'Сүнзийн «Дайтах Урлаг»-аас эхлэн Гурван Улсын Жугэ Лян, Сыма И, Тан улсын Ли Шиминь, Японы Нобунага, Солонгосын И Сүн Шин хүртэлх Дорно дахины цэргийн ухааны суутнууд.',
    eligibleCodes: [
      'HC_033',   // Сүн Цзы
      'HC_037',   // Жугэ Лян
      'CAND_139', // Сыма И
      'CAND_059', // Цао Цао
      'CAND_061', // Ли Шиминь
      'HC_031',   // Ода Нобунага
      'HC186',    // Нобунага
      'CAND_051', // Токугава Иэясу
      'CAND_064', // Ли Сунсин
      'HC218',    // Ли Сунсин
      'HC219',    // Ли Сунсин
      'EXP_034',  // Сүн Бинь
    ],
    autoIncludeRule: {
      macroFaction: 'EAST',
      titleTag: 'Tactician',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Ухаантан · Дорнын Тактикийн Сургууль (Tier I)',
        atkPct: 16,
        defPct: 10,
        spdPct: 14,
        critPct: 14,
        startRage: 20,
        effectDescMn: 'Зөвхөн гарсан Дорнын стратегич картуудын ATK +16%, Start Rage +20.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Ухаантан · Дорно Дахины Дайтах Урлагийн Оргил (MAX Tier II)',
        atkPct: 30,
        defPct: 18,
        spdPct: 22,
        critPct: 22,
        startRage: 35,
        effectDescMn:
          '📜 Зөвхөн эдгээр картуудын Skill ATK +30%, Start Rage +35! 1-р ээлжинд шууд Ultimate ур чадвараа идэвхжүүлэх боломжтой.',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_04_CRESCENT_CONQUERORS',
    pantheonNameMn: 'Ойрх Дорнод ба Цөлийн Их Байлдан Дагуулагчид',
    pantheonNameEn: 'Conquerors & Sultans of the Middle East',
    eraSpanMn: 'МЭӨ VI зуун (Ахеменидийн Перс) ➔ XVI зуун (Османы Оргил Үе)',
    rationaleMn:
      'Кир Агуу, Халид ибн аль-Валид, Саладин, Бейбарс, Мехмед II, Сулейман Агуу зэрэг Ойрх Дорнод ба Газар дундын тэнгисийн зүүн эргийг эзэгнэсэн эрин дамнасан их удирдагчид.',
    eligibleCodes: [
      'CAND_036', // Кир Агуу
      'CAND_037', // Дарий
      'HC_026',   // Халид ибн аль-Валид
      'HC_021',   // Саладин
      'HC_024',   // Бейбарс
      'CAND_043', // Мехмед II
      'CAND_044', // Сулейман Агуу
      'HC193',    // Сулейман
      'CAND_112', // Селим I
      'CAND_080', // Надир Шах
      'CAND_134', // Акбар Агуу
    ],
    autoIncludeRule: {
      macroFaction: 'DESERT',
      titleTag: 'GreatKhan',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Жанжин · Цөлийн Илд ба Титэм (Tier I)',
        atkPct: 16,
        defPct: 12,
        spdPct: 12,
        critPct: 16,
        startRage: 15,
        effectDescMn: 'Зөвхөн эдгээр картуудын ATK +16%, CRIT +16%.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Жанжин · Ойрх Дорнодын Домогт Байлдан Дагуулагчид (MAX Tier II)',
        atkPct: 28,
        defPct: 20,
        spdPct: 18,
        critPct: 26,
        startRage: 25,
        effectDescMn:
          '🌙 Зөвхөн эдгээр картуудын ATK +28%, CRIT +26%! Довтолгоо бүр дайсны хуягийг 25% нэвтэлж шаталтын хохирол өгнө.',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_05_IMMORTAL_QUEENS',
    pantheonNameMn: 'Түүхэн Дэх Домогт Хатад ба Дайчин Бүсгүйчүүд',
    pantheonNameEn: 'Immortal Warrior Queens & Empresses Across History',
    eraSpanMn: 'МЭӨ VI зуун (Томирис) ➔ XVIII зуун (Их Екатерина, Елизавета I, Изабелла I)',
    rationaleMn:
      'Томирис хатан, Клеопатра, Боудикка, Бөртэ үжин, Хутулун гүнж, Мандухай сэцэн, Жанна д’Арк, Кастилийн Изабелла I, Английн Елизавета I, Оросын Их Екатерина зэрэг өөр өөр соёл иргэншилд эр зориг, төрийн ухаанаараа мөнхөрсөн эмэгтэй удирдагчид.',
    eligibleCodes: [
      'CAND_077', // Томирис Хатан
      'HC_015',   // Клеопатра
      'CAND_023', // Боудикка
      'CAND_039', // Зенобиа
      'HC_007',   // Бөртэ Үжин
      'CAND_071', // Сорхагтани Бэхи
      'CAND_072', // Хутулун Гүнж
      'HC_008',   // Мандухай Сэцэн
      'HC_017',   // Жанна д'Арк
      'CAND_108', // Амина Хатан
      'CAND_063', // У Цзэтянь
      'CAND_105', // Лакшми Бай
      'CAND_087', // Артемисиа
      'EXP_042',  // Их Екатерина (HC262)
      'HC262',
      'EXP_048',  // Хатан Хаан Елизавета I (HC268)
      'HC268',
      'EXP_050',  // Кастилийн Изабелла I (HC270)
      'HC270',
    ],
    autoIncludeRule: {
      titleTag: 'WarriorQueen',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Хатан · Эрин Дамнасан Хатдын Зориг (Tier I)',
        atkPct: 16,
        defPct: 18,
        spdPct: 15,
        critPct: 14,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан хатан/дайчин бүсгүй картуудын ATK +16%, DEF +18%, SPD +15%.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Хатан · Дэлхийн Түүхийн Домогт Хатад (MAX Tier II)',
        atkPct: 28,
        defPct: 26,
        spdPct: 22,
        critPct: 22,
        startRage: 30,
        effectDescMn:
          '👑 Зөвхөн эдгээр хатан картуудын ATK +28%, DEF +26%, Start Rage +30! Дебафф болон Stun-аас 100% дархлаатай болно.',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_06_SEVEN_SEAS_ADMIRALS',
    pantheonNameMn: 'Долоон Тэнгисийн Ноёд ба Далайн Адмиралууд',
    pantheonNameEn: 'Lords of the Seven Seas & Grand Admirals',
    eraSpanMn: 'МЭӨ 480 он (Саламины Фемистокл) ➔ XVIII зуун (Их Пётр, Елизавета I)',
    rationaleMn:
      'Грекийн трирем, Викингийн урт хөлөг, Мин улсын эрдэнэсийн флот, Солонгосын яст мэлхий онгоц, Английн Елизавета I-ийн флот ба Их Пётрийн Балтийн флотыг удирдсан далайн тулааны домогт удирдагчид.',
    eligibleCodes: [
      'CAND_029', // Фемистокл
      'CAND_097', // Рагнар Лодброк
      'CAND_098', // Кнут Агуу
      'CAND_081', // Хайреддин Барбаросса
      'CAND_066', // Чжэн Хэ
      'CAND_064', // Ли Сунсин
      'HC218',    // Ли Сунсин
      'HC219',    // Ли Сунсин
      'EXP_041',  // Их Пётр (HC261)
      'HC261',
      'EXP_048',  // Хатан Хаан Елизавета I (HC268)
      'HC268',
      'EXP_049',  // Эрнан Кортес (HC269)
      'HC269',
    ],
    autoIncludeRule: {
      titleTag: 'Naval',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Адмирал · Далайн Шуурганы Холбоо (Tier I)',
        atkPct: 16,
        defPct: 14,
        spdPct: 18,
        critPct: 15,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан далайн адмирал картуудын ATK +16%, SPD +18%.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Адмирал · Долоон Тэнгисийн Ялагдашгүй Армада (MAX Tier II)',
        atkPct: 28,
        defPct: 22,
        spdPct: 26,
        critPct: 25,
        startRage: 25,
        effectDescMn:
          '⚓ Зөвхөн эдгээр адмирал картуудын ATK +28%, SPD +26%, CRIT +25%! Их буу ба нум сумын алсын зайн цохилт +30% өснө.',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_07_UNDEFEATED_CHAMPIONS',
    pantheonNameMn: 'Түүхэн Дэх Ялагдашгүй Халз Тулаанч Баатрууд',
    pantheonNameEn: 'Undefeated Vanguard Champions & Peerless Duelists',
    eraSpanMn: 'МЭӨ 480 он (Фермопилийн Леонид) ➔ XVII зуун (Миямото Мусаши, Илья Муромец, Далавчит Гусар)',
    rationaleMn:
      'Леонид, Спартак, Гуань Юй, Люй Бу, Миямото Мусаши, Ричард Арслан Зүрхт, Илья Муромец, Святослав I, Ермак, Далавчит Гусар зэрэг тулааны талбарт өөрийн биеэр тэргүүн эгнээнд орж халз тулаанд ялагдаж үзээгүй баатрууд.',
    eligibleCodes: [
      'HC_014',   // Леонид
      'HC202',    // Леонид
      'CAND_022', // Спартак
      'HC_022',   // Ричард Арслан Зүрхт
      'HC_034',   // Гуань Юй
      'CAND_062', // Люй Бу
      'HC_036',   // Миямото Мусаши
      'EXP_003',  // Хонда Тадакацү
      'CAND_057', // Сян Юй
      'CAND_005', // Хасар
      'HC_005',   // Зэв
      'CAND_107', // Шака Зулу
      'CAND_024', // Эль Сид
      'EXP_043',  // Ермак Тимофеевич (HC263)
      'HC263',
      'EXP_044',  // Илья Муромец (HC264)
      'HC264',
      'EXP_045',  // Святослав I (HC265)
      'HC265',
      'EXP_051',  // Польшийн Далавчит Гусар (HC271)
      'HC271',
      'EXP_052',  // Тевтоны Хөлөг Баатар (HC272)
      'HC272',
    ],
    autoIncludeRule: {
      titleTag: 'Rebel',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Баатар · Халз Тулааны Мастерууд (Tier I)',
        atkPct: 18,
        defPct: 12,
        spdPct: 14,
        critPct: 20,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан халз тулаанч картуудын ATK +18%, CRIT +20%.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Баатар · Мянган Цэргийг Сөрөгч Домогт Баатрууд (MAX Tier II)',
        atkPct: 32,
        defPct: 20,
        spdPct: 20,
        critPct: 30,
        startRage: 25,
        effectDescMn:
          '⚔️ Зөвхөн эдгээр баатар картуудын ATK +32%, CRIT +30%! Дайсныг устгах бүрт 25% HP сэргээж, дараагийн цохилт 100% CRIT орно.',
      },
    ],
  },
  {
    pantheonId: 'PANTHEON_08_ANCIENT_LAWGIVERS_FOUNDERS',
    pantheonNameMn: 'Эртний Дэлхийн Хууль Тогтоогч ба Гүрэн Үндэслэгч Хаад',
    pantheonNameEn: 'Imperial Founders & Lawgivers of World Civilizations',
    eraSpanMn: 'МЭӨ XVIII зуун (Рамзес II) ➔ XIX зуун (Их Пётр, Их Екатерина, Отто фон Бисмарк)',
    rationaleMn:
      'Рамзес II, Кир Агуу, Цинь Ши Хуан, Ашока, Октавиан Август, Манса Муса, Сулейман Хууль Тогтоогч, Их Пётр, Их Екатерина, Изабелла I, Отто фон Бисмарк зэрэг хууль цааз, төрийн тогтолцоог үндэслэсэн эзэн хаад.',
    eligibleCodes: [
      'CAND_082', // Рамзес II
      'HC191',    // Рамзес II
      'CAND_036', // Кир Агуу
      'HC_032',   // Цинь Ши Хуан
      'HC192',    // Цинь Ши Хуан
      'CAND_103', // Ашока Хаан
      'CAND_074', // Октавиан Август
      'CAND_106', // Манса Муса
      'CAND_044', // Сулейман Агуу
      'HC193',    // Сулейман
      'EXP_041',  // Их Пётр (HC261)
      'HC261',
      'EXP_042',  // Их Екатерина (HC262)
      'HC262',
      'EXP_047',  // Отто фон Бисмарк (HC267)
      'HC267',
      'EXP_050',  // Кастилийн Изабелла I (HC270)
      'HC270',
    ],
    autoIncludeRule: {
      titleTag: 'Scholar',
    },
    tiers: [
      {
        minCount: 2,
        tierLabelMn: '2 Үндэслэгч · Төр ба Хуулийн Багана (Tier I)',
        atkPct: 15,
        defPct: 20,
        spdPct: 10,
        critPct: 12,
        startRage: 15,
        effectDescMn: 'Зөвхөн гарсан эзэн хаадын ATK +15%, DEF +20%, Start Rage +15.',
      },
      {
        minCount: 3,
        tierLabelMn: '3+ Үндэслэгч · Иргэншлийг Бүтээгч Эзэн Хаад (MAX Tier II)',
        atkPct: 26,
        defPct: 32,
        spdPct: 16,
        critPct: 18,
        startRage: 30,
        effectDescMn:
          '⚖️ Зөвхөн эдгээр хаан картуудын ATK +26%, DEF +32%, Start Rage +30! Тулаан эхлэхэд өөрсдийн HP-ийн 25%-тай тэнцэх Алтан Бамбай авна.',
      },
    ],
  },
];

export interface CardSpecificActiveBonus {
  cardCode: string;
  heroNameMn: string;
  sources: {
    sourceType:
      | 'ALLY_PACT'
      | 'CROSS_TEAM_RIVALRY'
      | 'PROGRESSIVE_SET'
      | 'CROSS_ERA_PANTHEON'
      | 'HISTORICAL_LORE_BOND';
    titleMn: string;
    tierOrModeLabelMn: string;
    atkPct: number;
    defPct: number;
    spdPct: number;
    critPct: number;
    startRage: number;
    duelDmgPct: number;
    specialTextMn: string;
  }[];
  totalCardAtkPct: number;
  totalCardDefPct: number;
  totalCardSpdPct: number;
  totalCardCritPct: number;
  totalCardStartRage: number;
  totalCardDuelDmgPct: number;
}

export interface CrossTeamClashResult {
  rivalry: NemesisRivalrySpec;
  playerCardCode: string;
  playerHeroNameMn: string;
  enemyCardCode: string;
  enemyHeroNameMn: string;
}

export function isCardEligibleForPantheon(
  code: string,
  pantheon: CrossEraPantheonBondSpec
): boolean {
  if (pantheon.eligibleCodes.includes(code)) return true;
  const profile = SYNERGY_PROFILE_BY_CODE[code];
  if (!profile || !pantheon.autoIncludeRule) return false;
  const { macroFaction, titleTag } = pantheon.autoIncludeRule;
  if (macroFaction && profile.macroFaction6 !== macroFaction) return false;
  if (titleTag && !profile.titleTags.includes(titleTag)) return false;
  return Boolean(macroFaction || titleTag);
}

export function evaluateCardScopedBondsAndCrossTeamRivalries(
  playerTeamCodes: string[],
  enemyTeamCodes: string[] = []
): {
  cardBonusesByCode: Record<string, CardSpecificActiveBonus>;
  activeAllyPacts: { rivalry: NemesisRivalrySpec; matchedCodes: string[] }[];
  activeCrossTeamClashes: CrossTeamClashResult[];
  activeProgressiveSets: {
    setSpec: ProgressiveSquadSetSpec;
    matchedCodes: string[];
    activeTier: ProgressiveSquadSetSpec['tiers'][number];
    missingSlotsMn: string[];
  }[];
  activePantheonBonds: {
    pantheon: CrossEraPantheonBondSpec;
    matchedCodes: string[];
    activeTier: CrossEraPantheonBondSpec['tiers'][number];
  }[];
} {
  const cardBonusesByCode: Record<string, CardSpecificActiveBonus> = {};
  const ensureCardEntry = (code: string) => {
    if (!cardBonusesByCode[code]) {
      const hero = SYNERGY_PROFILE_BY_CODE[code]?.hero;
      cardBonusesByCode[code] = {
        cardCode: code,
        heroNameMn: hero?.nameMn || code,
        sources: [],
        totalCardAtkPct: 0,
        totalCardDefPct: 0,
        totalCardSpdPct: 0,
        totalCardCritPct: 0,
        totalCardStartRage: 0,
        totalCardDuelDmgPct: 0,
      };
    }
    return cardBonusesByCode[code];
  };

  const activeAllyPacts: { rivalry: NemesisRivalrySpec; matchedCodes: string[] }[] = [];
  const activeCrossTeamClashes: CrossTeamClashResult[] = [];

  // 1. Check Dual-Mode Rivalry Pairs (Same Team Ally Pact vs Cross-Team Enemy Rivalry)
  NEMESIS_RIVALRY_12_LIST.forEach((riv) => {
    const sideAOptions = [riv.sideACode, ...(riv.sideAAltCodes || [])];
    const sideBOptions = [riv.sideBCode, ...(riv.sideBAltCodes || [])];

    const playerSideA = playerTeamCodes.find((c) => sideAOptions.includes(c));
    const playerSideB = playerTeamCodes.find((c) => sideBOptions.includes(c));

    // MODE A: Both rivals are in the Player's SAME team -> "Анд Хоёрын Холбоо / What-If Эвсэл" (Card-Only Bonus!)
    if (playerSideA && playerSideB && playerSideA !== playerSideB) {
      activeAllyPacts.push({
        rivalry: riv,
        matchedCodes: [playerSideA, playerSideB],
      });

      [playerSideA, playerSideB].forEach((code) => {
        const entry = ensureCardEntry(code);
        entry.sources.push({
          sourceType: 'ALLY_PACT',
          titleMn: riv.allyPactMode.pactNameMn,
          tierOrModeLabelMn: '🤝 Нэг Багт (Зөвхөн Энэ 2 Карт)',
          atkPct: riv.allyPactMode.atkPct,
          defPct: riv.allyPactMode.defPct,
          spdPct: riv.allyPactMode.spdPct,
          critPct: riv.allyPactMode.critPct,
          startRage: riv.allyPactMode.startRage,
          duelDmgPct: 0,
          specialTextMn: riv.allyPactMode.jointSkillMn,
        });
        entry.totalCardAtkPct += riv.allyPactMode.atkPct;
        entry.totalCardDefPct += riv.allyPactMode.defPct;
        entry.totalCardSpdPct += riv.allyPactMode.spdPct;
        entry.totalCardCritPct += riv.allyPactMode.critPct;
        entry.totalCardStartRage += riv.allyPactMode.startRage;
      });
    }

    // MODE B: One rival is in Player's team, the other is in Enemy's team -> "Түүхэн Өрсөлдөгч (Cross-Team Clash)"
    const enemySideA = enemyTeamCodes.find((c) => sideAOptions.includes(c));
    const enemySideB = enemyTeamCodes.find((c) => sideBOptions.includes(c));

    if (playerSideA && enemySideB) {
      activeCrossTeamClashes.push({
        rivalry: riv,
        playerCardCode: playerSideA,
        playerHeroNameMn: SYNERGY_PROFILE_BY_CODE[playerSideA]?.hero.nameMn || playerSideA,
        enemyCardCode: enemySideB,
        enemyHeroNameMn: SYNERGY_PROFILE_BY_CODE[enemySideB]?.hero.nameMn || enemySideB,
      });
      const entry = ensureCardEntry(playerSideA);
      entry.sources.push({
        sourceType: 'CROSS_TEAM_RIVALRY',
        titleMn: riv.enemyRivalryMode.rivalryNameMn,
        tierOrModeLabelMn: `⚔️ Эсрэг Талд (${SYNERGY_PROFILE_BY_CODE[enemySideB]?.hero.nameMn || enemySideB}-ийн эсрэг)`,
        atkPct: 0,
        defPct: 0,
        spdPct: riv.enemyRivalryMode.spdPct,
        critPct: riv.enemyRivalryMode.critPct,
        startRage: 15,
        duelDmgPct: riv.enemyRivalryMode.duelDmgVsRivalPct,
        specialTextMn: riv.enemyRivalryMode.clashMechanicMn,
      });
      entry.totalCardSpdPct += riv.enemyRivalryMode.spdPct;
      entry.totalCardCritPct += riv.enemyRivalryMode.critPct;
      entry.totalCardStartRage += 15;
      entry.totalCardDuelDmgPct += riv.enemyRivalryMode.duelDmgVsRivalPct;
    } else if (playerSideB && enemySideA) {
      activeCrossTeamClashes.push({
        rivalry: riv,
        playerCardCode: playerSideB,
        playerHeroNameMn: SYNERGY_PROFILE_BY_CODE[playerSideB]?.hero.nameMn || playerSideB,
        enemyCardCode: enemySideA,
        enemyHeroNameMn: SYNERGY_PROFILE_BY_CODE[enemySideA]?.hero.nameMn || enemySideA,
      });
      const entry = ensureCardEntry(playerSideB);
      entry.sources.push({
        sourceType: 'CROSS_TEAM_RIVALRY',
        titleMn: riv.enemyRivalryMode.rivalryNameMn,
        tierOrModeLabelMn: `⚔️ Эсрэг Талд (${SYNERGY_PROFILE_BY_CODE[enemySideA]?.hero.nameMn || enemySideA}-ийн эсрэг)`,
        atkPct: 0,
        defPct: 0,
        spdPct: riv.enemyRivalryMode.spdPct,
        critPct: riv.enemyRivalryMode.critPct,
        startRage: 15,
        duelDmgPct: riv.enemyRivalryMode.duelDmgVsRivalPct,
        specialTextMn: riv.enemyRivalryMode.clashMechanicMn,
      });
      entry.totalCardSpdPct += riv.enemyRivalryMode.spdPct;
      entry.totalCardCritPct += riv.enemyRivalryMode.critPct;
      entry.totalCardStartRage += 15;
      entry.totalCardDuelDmgPct += riv.enemyRivalryMode.duelDmgVsRivalPct;
    }
  });

  // 2. Check Progressive Multi-Card Squad Sets (2/4 ➔ 3/4 ➔ 4/4 "Чингисийн Дөрвөн Нохой" г.м.)
  const activeProgressiveSets: {
    setSpec: ProgressiveSquadSetSpec;
    matchedCodes: string[];
    activeTier: ProgressiveSquadSetSpec['tiers'][number];
    missingSlotsMn: string[];
  }[] = [];

  PROGRESSIVE_SQUAD_SETS_8.forEach((setSpec) => {
    const matchedCodes: string[] = [];
    const missingSlotsMn: string[] = [];

    setSpec.members.forEach((slot) => {
      const candidates = [slot.primaryCode, ...(slot.altCodes || [])];
      const found = playerTeamCodes.find(
        (c) => candidates.includes(c) && !matchedCodes.includes(c)
      );
      if (found) {
        matchedCodes.push(found);
      } else {
        missingSlotsMn.push(slot.slotTitleMn);
      }
    });

    if (matchedCodes.length >= 2) {
      const tiersSorted = [...setSpec.tiers].sort((a, b) => b.requiredCount - a.requiredCount);
      const activeTier =
        tiersSorted.find((t) => matchedCodes.length >= t.requiredCount) || setSpec.tiers[0];

      activeProgressiveSets.push({
        setSpec,
        matchedCodes,
        activeTier,
        missingSlotsMn,
      });

      matchedCodes.forEach((code) => {
        const entry = ensureCardEntry(code);
        entry.sources.push({
          sourceType: 'PROGRESSIVE_SET',
          titleMn: setSpec.setNameMn,
          tierOrModeLabelMn: activeTier.tierLabelMn,
          atkPct: activeTier.atkPct,
          defPct: activeTier.defPct,
          spdPct: activeTier.spdPct,
          critPct: activeTier.critPct,
          startRage: activeTier.startRage,
          duelDmgPct: 0,
          specialTextMn: activeTier.effectDescMn,
        });
        entry.totalCardAtkPct += activeTier.atkPct;
        entry.totalCardDefPct += activeTier.defPct;
        entry.totalCardSpdPct += activeTier.spdPct;
        entry.totalCardCritPct += activeTier.critPct;
        entry.totalCardStartRage += activeTier.startRage;
      });
    }
  });

  // 3. Check Cross-Era Civilizational & Archetype Pantheon Bonds (e.g. Alexander + Caesar + Napoleon)
  // Stacks freely on top of Rivalry and Squad Set bonuses!
  const activePantheonBonds: {
    pantheon: CrossEraPantheonBondSpec;
    matchedCodes: string[];
    activeTier: CrossEraPantheonBondSpec['tiers'][number];
  }[] = [];

  CROSS_ERA_PANTHEON_8_LIST.forEach((pantheon) => {
    const matchedCodes = Array.from(new Set(playerTeamCodes)).filter((code) =>
      isCardEligibleForPantheon(code, pantheon)
    );

    if (matchedCodes.length >= 2) {
      const tiersSorted = [...pantheon.tiers].sort((a, b) => b.minCount - a.minCount);
      const activeTier =
        tiersSorted.find((t) => matchedCodes.length >= t.minCount) || pantheon.tiers[0];

      activePantheonBonds.push({
        pantheon,
        matchedCodes,
        activeTier,
      });

      matchedCodes.forEach((code) => {
        const entry = ensureCardEntry(code);
        entry.sources.push({
          sourceType: 'CROSS_ERA_PANTHEON',
          titleMn: pantheon.pantheonNameMn,
          tierOrModeLabelMn: activeTier.tierLabelMn,
          atkPct: activeTier.atkPct,
          defPct: activeTier.defPct,
          spdPct: activeTier.spdPct,
          critPct: activeTier.critPct,
          startRage: activeTier.startRage,
          duelDmgPct: 0,
          specialTextMn: activeTier.effectDescMn,
        });
        entry.totalCardAtkPct += activeTier.atkPct;
        entry.totalCardDefPct += activeTier.defPct;
        entry.totalCardSpdPct += activeTier.spdPct;
        entry.totalCardCritPct += activeTier.critPct;
        entry.totalCardStartRage += activeTier.startRage;
      });
    }
  });

  // 4. Also stack active 52 Historical Lore Bonds directly onto their participating cards!
  const uniquePlayerCodes = Array.from(new Set(playerTeamCodes));
  HISTORICAL_BOND_52_LIST.forEach((bond) => {
    const allPresent = bond.requiredCodes.every((c) => uniquePlayerCodes.includes(c));
    if (allPresent) {
      bond.requiredCodes.forEach((code) => {
        const entry = ensureCardEntry(code);
        // Avoid duplicating if the exact same bond name was already added
        if (!entry.sources.some((s) => s.titleMn === bond.bondNameMn)) {
          entry.sources.push({
            sourceType: 'HISTORICAL_LORE_BOND',
            titleMn: bond.bondNameMn,
            tierOrModeLabelMn: `📜 Түүхэн Хослол (${bond.requiredCodes.length} Карт)`,
            atkPct: bond.atkBonusPct,
            defPct: bond.defBonusPct,
            spdPct: bond.spdBonusPct,
            critPct: bond.critBonusPct,
            startRage: bond.extraStartRage,
            duelDmgPct: 0,
            specialTextMn: bond.specialEffectMn,
          });
          entry.totalCardAtkPct += bond.atkBonusPct;
          entry.totalCardDefPct += bond.defBonusPct;
          entry.totalCardSpdPct += bond.spdBonusPct;
          entry.totalCardCritPct += bond.critBonusPct;
          entry.totalCardStartRage += bond.extraStartRage;
        }
      });
    }
  });

  return {
    cardBonusesByCode,
    activeAllyPacts,
    activeCrossTeamClashes,
    activeProgressiveSets,
    activePantheonBonds,
  };
}

// ============================================================================
// 5. РЕАЛ-ТАЙМ СИНЕРЖИ ТООЦООЛУУР БА "УХААЛАГ ЗӨВЛӨХ" ХӨДӨЛГҮҮР
// ============================================================================
export interface ActiveFactionSynergyResult {
  faction: MacroFaction6Spec;
  count: number;
  activeTier: 2 | 3 | 4 | 5;
  bonusTextMn: string;
}

export interface ActiveTitleTagSynergyResult {
  tagSpec: TitleTag8Spec;
  count: number;
  matchedHeroNamesMn: string[];
}

export interface ActiveBondSynergyResult {
  bond: HistoricalLoreBond;
  activationMode: 'FIELD_100' | 'BENCH_50'; // 100% if all in 5-hero team; 50% if >=1 in team & rest owned in collection
  matchedInTeamNamesMn: string[];
}

export interface MissingCardRecommendation {
  bond: HistoricalLoreBond;
  presentCodes: string[];
  presentNamesMn: string[];
  missingCodes: string[];
  missingHeroes: Unified180HeroRecord[];
  advisorMessageMn: string;
}

export interface TeamSynergyEvaluation {
  totalAtkPct: number;
  totalDefPct: number;
  totalHpPct: number;
  totalSpdPct: number;
  totalCritPct: number;
  totalStartRage: number;
  isHybrid3Plus2: boolean;
  activeFactions: ActiveFactionSynergyResult[];
  activeTitleTags: ActiveTitleTagSynergyResult[];
  activeBonds: ActiveBondSynergyResult[];
  recommendations: MissingCardRecommendation[];
}

export function evaluate180TeamSynergies(
  teamCodes: string[],
  enableBenchSupportBonds: boolean = true
): TeamSynergyEvaluation {
  const uniqueTeamCodes = Array.from(new Set(teamCodes)).slice(0, 5);
  const profiles = uniqueTeamCodes
    .map((c) => SYNERGY_PROFILE_BY_CODE[c])
    .filter((p): p is SynergyHeroProfile => Boolean(p));

  let totalAtkPct = 0;
  let totalDefPct = 0;
  let totalHpPct = 0;
  let totalSpdPct = 0;
  let totalCritPct = 0;
  let totalStartRage = 0;

  // 1. Evaluate 6-Macro Factions
  const factionCounts: Partial<Record<MacroFaction6Code, number>> = {};
  profiles.forEach((p) => {
    factionCounts[p.macroFaction6] = (factionCounts[p.macroFaction6] || 0) + 1;
  });

  const activeFactions: ActiveFactionSynergyResult[] = [];
  (Object.keys(factionCounts) as MacroFaction6Code[]).forEach((fCode) => {
    const count = factionCounts[fCode] || 0;
    if (count >= 2) {
      const spec = MACRO_FACTIONS_6_SPECS[fCode];
      const tier = (count >= 5 ? 5 : count === 4 ? 4 : count === 3 ? 3 : 2) as 2 | 3 | 4 | 5;
      const st = spec.tierStats[tier];
      totalAtkPct += st.atk;
      totalDefPct += st.def;
      totalHpPct += st.hp;
      totalSpdPct += st.spd;
      totalCritPct += st.crit;
      totalStartRage += st.rage;

      activeFactions.push({
        faction: spec,
        count,
        activeTier: tier,
        bonusTextMn:
          tier === 5
            ? `${spec.tier5UltimateNameMn}: ${spec.tier5BonusMn}`
            : tier === 4
            ? spec.tier4BonusMn
            : tier === 3
            ? spec.tier3BonusMn
            : spec.tier2BonusMn,
      });
    }
  });

  // Check 3+2 Dual-Empire Hybrid Harmony Bonus
  const countsSorted = Object.values(factionCounts).sort((a, b) => (b || 0) - (a || 0));
  const isHybrid3Plus2 = countsSorted[0] === 3 && countsSorted[1] === 2;
  if (isHybrid3Plus2) {
    totalAtkPct += 10;
    totalDefPct += 10;
    totalSpdPct += 8;
  }

  // 2. Evaluate 8 Title Tags
  const tagMap: Partial<Record<TitleTag8Code, string[]>> = {};
  profiles.forEach((p) => {
    p.titleTags.forEach((t) => {
      if (!tagMap[t]) tagMap[t] = [];
      tagMap[t]!.push(p.hero.nameMn);
    });
  });

  const activeTitleTags: ActiveTitleTagSynergyResult[] = [];
  (Object.keys(tagMap) as TitleTag8Code[]).forEach((tCode) => {
    const names = tagMap[tCode] || [];
    const spec = TITLE_TAGS_8_SPECS[tCode];
    if (names.length >= spec.minCount) {
      totalAtkPct += spec.statBonuses.atk;
      totalDefPct += spec.statBonuses.def;
      totalHpPct += spec.statBonuses.hp;
      totalSpdPct += spec.statBonuses.spd;
      totalCritPct += spec.statBonuses.crit;
      totalStartRage += spec.statBonuses.rage;
      activeTitleTags.push({
        tagSpec: spec,
        count: names.length,
        matchedHeroNamesMn: names,
      });
    }
  });

  // 3. Evaluate 52 Historical Lore Bonds + Build Smart Recommendations
  const activeBonds: ActiveBondSynergyResult[] = [];
  const recommendations: MissingCardRecommendation[] = [];

  HISTORICAL_BOND_52_LIST.forEach((bond) => {
    const presentCodes = bond.requiredCodes.filter((c) => uniqueTeamCodes.includes(c));
    const missingCodes = bond.requiredCodes.filter((c) => !uniqueTeamCodes.includes(c));

    if (missingCodes.length === 0) {
      // 100% Field Active Bond!
      totalAtkPct += bond.atkBonusPct;
      totalDefPct += bond.defBonusPct;
      totalHpPct += bond.hpBonusPct;
      totalSpdPct += bond.spdBonusPct;
      totalCritPct += bond.critBonusPct;
      totalStartRage += bond.extraStartRage;

      activeBonds.push({
        bond,
        activationMode: 'FIELD_100',
        matchedInTeamNamesMn: presentCodes.map(
          (c) => SYNERGY_PROFILE_BY_CODE[c]?.hero.nameMn || c
        ),
      });
    } else if (presentCodes.length >= 1) {
      // If only 1 or 2 cards are missing, add to Smart Recommendations!
      if (missingCodes.length <= 2) {
        const presentNamesMn = presentCodes.map(
          (c) => SYNERGY_PROFILE_BY_CODE[c]?.hero.nameMn || c
        );
        const missingHeroes = missingCodes
          .map((c) => SYNERGY_PROFILE_BY_CODE[c]?.hero)
          .filter((h): h is Unified180HeroRecord => Boolean(h));

        const missingNamesStr = missingHeroes.map((h) => `${h.nameMn} (${h.bibleCode})`).join(', ');
        recommendations.push({
          bond,
          presentCodes,
          presentNamesMn,
          missingCodes,
          missingHeroes,
          advisorMessageMn: `Танд одоо багт «${presentNamesMn.join(' + ')}» байна. Хэрэв та «${missingNamesStr}» картыг нэмж оруулбал «${bond.bondNameMn}» (+${bond.atkBonusPct}% ATK, +${bond.defBonusPct}% DEF) бүтэн идэвхжинэ!`,
        });
      }

      // Optional 50% Collection Bench Support Bonus when at least 2 members are present (or 1 of a duo)
      if (enableBenchSupportBonds && presentCodes.length >= Math.ceil(bond.requiredCodes.length / 2)) {
        totalAtkPct += Math.round(bond.atkBonusPct * 0.35);
        totalDefPct += Math.round(bond.defBonusPct * 0.35);
        totalHpPct += Math.round(bond.hpBonusPct * 0.35);
        activeBonds.push({
          bond,
          activationMode: 'BENCH_50',
          matchedInTeamNamesMn: presentCodes.map(
            (c) => SYNERGY_PROFILE_BY_CODE[c]?.hero.nameMn || c
          ),
        });
      }
    }
  });

  // Sort recommendations so 1-missing-card bonds come first
  recommendations.sort((a, b) => a.missingCodes.length - b.missingCodes.length);

  return {
    totalAtkPct,
    totalDefPct,
    totalHpPct,
    totalSpdPct,
    totalCritPct,
    totalStartRage,
    isHybrid3Plus2,
    activeFactions,
    activeTitleTags,
    activeBonds,
    recommendations,
  };
}

// Pre-built Famous Meta Lineups for 1-Click Testing
export interface PresetSynergyLineup {
  id: string;
  titleMn: string;
  subtitleMn: string;
  codes: string[];
}

export const PRESET_SYNERGY_LINEUPS: PresetSynergyLineup[] = [
  {
    id: 'MONGOL_OFFENSIVE_SEC10A',
    titleMn: 'A. Монголын Довтолгооны Баг (#1, #3, #5, #54, #55)',
    subtitleMn: 'Mongol Empire Lv.III + Conquest Trinity + Khan’s Guard + Cavalry Charge (100% Readiness)',
    codes: ['HC_001', 'HC_003', 'HC_005', 'CAND_014', 'CAND_015'], // Чингис, Сүбээдэй, Зэв, Хэшигтэн, Монгол хүнд морьт
  },
  {
    id: 'THREE_KINGDOMS_TACTICAL_SEC10B',
    titleMn: 'B. Гурван Улсын Стратегийн Баг (#100, #34, #37, #99, #179)',
    subtitleMn: 'Three Kingdoms Lv.III + Shu Brotherhood + Wei Strategy + Phalanx Formation',
    codes: ['CAND_060', 'HC_034', 'HC_037', 'CAND_059', 'CAND_139'], // Лю Бэй, Гуань Юй, Жугэ Лян, Цао Цао, Сыма И
  },
  {
    id: 'JAPAN_SENGOKU_CRITICAL_SEC10C',
    titleMn: 'C. Японы Элит Дайчдын Баг (#31, #90, #91, #96, #38)',
    subtitleMn: 'Japanese Sengoku Lv.III + Three Unifiers + Shadow of Tokugawa (Crit & Dodge)',
    codes: ['HC_031', 'CAND_050', 'CAND_051', 'CAND_056', 'HC_038'], // Нобунага, Хидэёси, Иэясу, Хаттори Ханзо, Самурай
  },
  {
    id: 'MONGOL_IMPERIAL_5',
    titleMn: '4. Их Монголын Тулгуур & Алтан Ураг',
    subtitleMn: 'Чингис + Хөөлөн + Бөртэ + Сүбээдэй + Зэв (Eternal Bond + Conquest Trinity)',
    codes: ['HC_001', 'CAND_006', 'HC_007', 'HC_003', 'HC_005'],
  },
  {
    id: 'GOLDEN_LINEAGE_5',
    titleMn: '5. Алтан Ургийн Дөрвөн Зүгийн Хаад',
    subtitleMn: 'Сорхагтани + Өгэдэй + Бат + Мөнх + Хүлэгү (Tolui Dynasty)',
    codes: ['CAND_071', 'CAND_007', 'CAND_008', 'CAND_009', 'CAND_010'],
  },
  {
    id: 'GOKTURK_XIONGNU_5',
    titleMn: '6. Хөх Түрэгийн 3 Багана & Хүннү Шаньюй',
    subtitleMn: 'Билгэ хаган + Күл-тегин + Тонюкук + Модун + Аттила (Turkic Restoration)',
    codes: ['CAND_002', 'CAND_127', 'CAND_003', 'CAND_001', 'HC_004'],
  },
  {
    id: 'ROMAN_ANTIQUE_5',
    titleMn: '7. Ромын Легион & Гладиаторын Бослого',
    subtitleMn: 'Цезарь + Центурион + Август + Спартак + Гладиатор (Caesar’s Legion)',
    codes: ['HC_012', 'HC_018', 'CAND_074', 'CAND_022', 'CAND_032'],
  },
  {
    id: 'OTTOMAN_TIMURID_5',
    titleMn: '8. Османы Галт Зэвсэг & Мамлюк Дайралт',
    subtitleMn: 'Мехмед II + Сулейман + Янычар + Бейбарс + Мамлюк морьт',
    codes: ['CAND_043', 'CAND_044', 'HC_028', 'HC_024', 'HC_027'],
  },
  {
    id: 'WARRIOR_QUEENS_5',
    titleMn: '9. Түүхэн 5 Дайчин Хатад (Legendary Women Lv.III)',
    subtitleMn: 'Бөртэ + Мандухай + Клеопатра + Жанна д’Арк + Томоэ Годзэн',
    codes: ['HC_007', 'HC_008', 'HC_015', 'HC_017', 'CAND_055'],
  },
  {
    id: 'RUSSIAN_IMPERIAL_BOGATYR_5',
    titleMn: '10. Хаант Орос & Эртний Русийн Баатрууд (#261, #262, #169, #170, #264)',
    subtitleMn: 'Их Пётр + Их Екатерина + Суворов + Кутузов + Илья Муромец (Golden Age of Russia + Bogatyr)',
    codes: ['EXP_041', 'EXP_042', 'CAND_129', 'CAND_130', 'EXP_044'],
  },
  {
    id: 'EUROPEAN_CROWNS_HUSSARS_5',
    titleMn: '11. Европын Эзэнт Гүрнүүд & Далавчит Гусар (#267, #268, #270, #171, #271)',
    subtitleMn: 'Отто фон Бисмарк + Елизавета I + Изабелла I + Ян Собеский + Польшийн Далавчит Гусар',
    codes: ['EXP_047', 'EXP_048', 'EXP_050', 'CAND_131', 'EXP_051'],
  },
];

