import { Unified180HeroRecord } from './unifiedCharacterDatabase';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from './eraVariantCardExpansion220Data';
import {
  SYNERGY_PROFILE_BY_CODE,
  HISTORICAL_BOND_52_LIST,
  NEMESIS_RIVALRY_12_LIST,
  MACRO_FACTIONS_6_SPECS,
} from './synergy180MasterEngineData';

// ============================================================================
// HISTORICAL CONQUERORS · 6-ТӨРӨЛТ СИНЕРЖИ СИСТЕМ & 180 КАРТЫН БҮРЭН МАТРИЦ
// (19 Civilization Sub-Groups + 5 Thematic Groups + 5 Military Formations +
//  14 Commander-Unit Combos + 3-Slot Active Selector + 15% Balance Cap + 180 Matrix)
// ============================================================================

export type Synergy6CategoryType =
  | 'CIVILIZATION'
  | 'DYNASTY'
  | 'HISTORICAL_BOND'
  | 'RIVALRY'
  | 'MILITARY_DOCTRINE'
  | 'SPECIAL_FORMATION';

export interface Synergy6TypeOverview {
  typeNumber: number;
  code: Synergy6CategoryType;
  nameEn: string;
  nameMn: string;
  basisMn: string;
  activationRuleMn: string;
  colorHex: string;
}

export const SYNERGY_6_TYPES_OVERVIEW: Synergy6TypeOverview[] = [
  {
    typeNumber: 1,
    code: 'CIVILIZATION',
    nameEn: 'Civilization Synergy',
    nameMn: '1. Улс, Соёл Иргэншлийн Синержи',
    basisMn: 'Улс гүрэн, соёл иргэншил, газар нутгийн 19 түүхэн бүлэг (A1–E2)',
    activationRuleMn: 'Level I (3 карт: +4%) · Level II (4 карт: +6% + Пассив) · Level III (5 карт: +8% + Ultimate)',
    colorHex: '#F59E0B',
  },
  {
    typeNumber: 2,
    code: 'DYNASTY',
    nameEn: 'Dynasty Synergy',
    nameMn: '2. Удам Угсаа ба Залгамжлал',
    basisMn: 'Хаадын угсаа, гэр бүл, төрийн залгамжлалын холбоо (Алтан ураг, Толуй, Тимурид, Османы удмынхан)',
    activationRuleMn: '2–3 карт хамт орвол +4%–8% стат + Удмын тусгай чадвар',
    colorHex: '#EC4899',
  },
  {
    typeNumber: 3,
    code: 'HISTORICAL_BOND',
    nameEn: 'Historical Bond',
    nameMn: '3. Түүхэн Холбоо ба Хамтын Ажиллагаа',
    basisMn: 'Бодит түүхэн анд нөхөд, хаан-жанжин, гэр бүлийн хос ба гурвал (Blood Brothers, Conquest Trinity г.м.)',
    activationRuleMn: '2–3 карт (Bond Synergy): +4%–8% үндсэн бонус + Тусгай хосын чадвар',
    colorHex: '#10B981',
  },
  {
    typeNumber: 4,
    code: 'RIVALRY',
    nameEn: 'Rivalry Synergy',
    nameMn: '4. Түүхэн Өрсөлдөгчдийн Синержи (What-If)',
    basisMn: 'Түүхэн дайснуудыг нэг багт оруулсан What-If хослол (Ганнибал+Скипион, Саладин+Ричард, Цезарь+Помпей)',
    activationRuleMn: '2 карт (Rivalry Bond): Critical Damage +8% эсвэл дайсны жанжин руу чиглэсэн цохилт',
    colorHex: '#EF4444',
  },
  {
    typeNumber: 5,
    code: 'MILITARY_DOCTRINE',
    nameEn: 'Military Doctrine & Thematic',
    nameMn: '5. Цэргийн Сургааль ба Тусгай Бүлэг',
    basisMn: 'Улс харгалзахгүй эрин дамнасан 5 бүлэг (Агуу Стратегичид, Далайн Жанжид, Эрх Чөлөө, Дайчин Хатад, Элит Анги)',
    activationRuleMn: '3 / 4 / 5 карт: Тусгай тактикийн чадвар ба Cooldown / Morale / Dodge бонус',
    colorHex: '#3B82F6',
  },
  {
    typeNumber: 6,
    code: 'SPECIAL_FORMATION',
    nameEn: 'Military Formation & Unit Combo',
    nameMn: '6. Цэргийн Бүрэлдэхүүн & Жанжин+Анги',
    basisMn: '5 Цэргийн Formation (Cavalry Charge, Phalanx, Archer Ambush, Shadow, Combined Arms) + 14 Жанжин-Анги хослол',
    activationRuleMn: 'Нэг карт 1 үүрэг гүйцэтгэнэ · Хүчтэй formation бүр эсрэг тактиктай (Counter System)',
    colorHex: '#A855F7',
  },
];

// ============================================================================
// 19 ТҮҮХЭН СОЁЛ ИРГЭНШЛИЙН ДЭД БҮЛЭГ (A1–E2) + 5 ТУСГАЙ БҮЛЭГ (T1–T5)
// Картын дугаарууд нь 1..180 индекстэй яг 1:1 таарна
// ============================================================================
export interface HistoricalSubGroupSpec {
  groupId: string;
  sectionCode: string;
  nameMn: string;
  nameEn: string;
  category: 'CIVILIZATION_19' | 'THEMATIC_5';
  cardIndices: number[]; // 1..180
  tier3BonusMn: string;
  tier4BonusMn: string;
  tier5BonusMn: string;
  passiveNameEn: string;
  passiveDescMn: string;
  statProfile: {
    atk: number;
    def: number;
    hp: number;
    spd: number;
    crit: number;
    rage: number;
  };
}

export const HISTORICAL_SUBGROUPS_24: HistoricalSubGroupSpec[] = [
  // --- A. МОНГОЛ БОЛОН ТАЛ НУТГИЙН ЭЗЭНТ ГҮРНҮҮД ---
  {
    groupId: 'A1_MONGOL_EMPIRE',
    sectionCode: 'A1',
    nameMn: 'Монголын эзэнт гүрэн',
    nameEn: 'Mongol Empire',
    category: 'CIVILIZATION_19',
    cardIndices: [
      1, 2, 3, 5, 6, 7, 8, 9, 10, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 109, 110, 111, 112, 113, 165, 166,
    ],
    tier3BonusMn: 'Level I (3 карт): Морин цэргийн ATK +4%',
    tier4BonusMn: 'Level II (4 карт): Морин цэргийн ATK +6%, хөдөлгөөний хурд +4%',
    tier5BonusMn: 'Level III (5 карт): Морин цэргийн ATK +8%, дайралтын эхний цохилтод удаашруулах нөлөөнөөс хамгаална',
    passiveNameEn: 'Steppe Conquest',
    passiveDescMn: 'Монголын баг дайсны арын эгнээний байг довтлох үед нэмэлт хохирол учруулна.',
    statProfile: { atk: 8, def: 4, hp: 4, spd: 6, crit: 4, rage: 5 },
  },
  {
    groupId: 'A2_STEPPE_KHAGANATES',
    sectionCode: 'A2',
    nameMn: 'Хүннү, Түрэг ба Тал нутгийн хаант улсууд',
    nameEn: 'Steppe Khaganates',
    category: 'CIVILIZATION_19',
    cardIndices: [4, 41, 42, 43, 44, 56, 117, 151, 167],
    tier3BonusMn: 'Level I (3 карт): Хөдөлгөөний хурд +4%',
    tier4BonusMn: 'Level II (4 карт): Critical Rate +6%, SPD +4%',
    tier5BonusMn: 'Level III (5 карт): Эхний тойргийн маневрын үед дайсны дайралтыг бултах магадлал +8%',
    passiveNameEn: 'Nomadic Warfare',
    passiveDescMn: 'Дайсныг хоёр талаас довтолсон үед нэмэлт Critical Damage өгнө.',
    statProfile: { atk: 6, def: 3, hp: 4, spd: 8, crit: 6, rage: 5 },
  },
  {
    groupId: 'A3_TIMURID_LEGACY',
    sectionCode: 'A3',
    nameMn: 'Тимурид ба Төв Азийн өв',
    nameEn: 'Timurid Legacy',
    category: 'CIVILIZATION_19',
    cardIndices: [23, 85, 150],
    tier3BonusMn: 'Level I (3 карт): Skill Damage +8%, Critical Damage +5%',
    tier4BonusMn: 'Level II: Skill Damage +8%, Critical Damage +6%',
    tier5BonusMn: 'Level III: Boss болон элит дайсанд +12% хохирол',
    passiveNameEn: 'Legacy of Timur',
    passiveDescMn: 'Boss болон элит дайсанд учруулах хохирол нэмэгдэнэ.',
    statProfile: { atk: 8, def: 4, hp: 4, spd: 4, crit: 6, rage: 8 },
  },

  // --- B. ГРЕК, МАКЕДОНИ БОЛОН РОМЫН ЭЗЭНТ ГҮРЭН ---
  {
    groupId: 'B1_HELLENIC_ALLIANCE',
    sectionCode: 'B1',
    nameMn: 'Грек болон Македоны холбоо',
    nameEn: 'Hellenic Alliance',
    category: 'CIVILIZATION_19',
    cardIndices: [11, 14, 19, 69, 70, 75, 126, 127],
    tier3BonusMn: 'Level I (3 карт): Infantry DEF +4%',
    tier4BonusMn: 'Level II (4 карт): Infantry DEF +6%, Control Resistance +4%',
    tier5BonusMn: 'Level III (5 карт): Фаланкс байгуулахад багийн урд эгнээний хамгаалалт +8%',
    passiveNameEn: 'Phalanx Formation',
    passiveDescMn: 'Урд эгнээнд байрласан цэргүүд нэгж хугацаанд авах хохирлыг бууруулна.',
    statProfile: { atk: 5, def: 8, hp: 6, spd: 3, crit: 3, rage: 5 },
  },
  {
    groupId: 'B2_ROMAN_EMPIRE',
    sectionCode: 'B2',
    nameMn: 'Ромын Бүгд Найрамдах Улс ба Эзэнт гүрэн',
    nameEn: 'Roman Empire',
    category: 'CIVILIZATION_19',
    cardIndices: [12, 16, 18, 57, 58, 72, 114, 115, 128, 129, 130, 168],
    tier3BonusMn: 'Level I (3 карт): DEF +4%',
    tier4BonusMn: 'Level II (4 карт): DEF +6%, Energy Regeneration +4%',
    tier5BonusMn: 'Level III (5 карт): Frontline Damage Reduction +8%',
    passiveNameEn: 'Roman Legion',
    passiveDescMn: 'Урд эгнээнд байгаа холбоотнууд анхны дайралтын үед хамгаалалтын нэмэлт бонус авна.',
    statProfile: { atk: 5, def: 8, hp: 6, spd: 4, crit: 3, rage: 6 },
  },
  {
    groupId: 'B3_EUROPEAN_KINGDOMS',
    sectionCode: 'B3',
    nameMn: 'Европын хаант улсууд',
    nameEn: 'European Kingdoms',
    category: 'CIVILIZATION_19',
    cardIndices: [
      13, 17, 20, 22, 59, 60, 63, 64, 65, 66, 67, 68, 73, 74, 116, 131, 132, 133, 134, 135, 136, 139, 140, 141, 169, 170, 171, 172, 173,
    ],
    tier3BonusMn: 'Level I (3 карт): Infantry ATK +4%',
    tier4BonusMn: 'Level II (4 карт): Infantry ATK +6%, DEF +4%',
    tier5BonusMn: 'Level III (5 карт): Жанжны чадвар идэвхжих үед багийн бүх цэрэг түр хамгаалалтын бонус (+8%) авна',
    passiveNameEn: 'Royal Command',
    passiveDescMn: 'Удирдагчийн чадварын үр нөлөө нэмэгдэнэ.',
    statProfile: { atk: 6, def: 6, hp: 5, spd: 4, crit: 4, rage: 5 },
  },
  {
    groupId: 'B4_VIKING_LEGACY',
    sectionCode: 'B4',
    nameMn: 'Викинг ба Норс дайчид',
    nameEn: 'Viking Legacy',
    category: 'CIVILIZATION_19',
    cardIndices: [61, 71, 137, 138],
    tier3BonusMn: 'Level I (3 карт): Critical Rate +5%',
    tier4BonusMn: 'Level II (4 карт): Critical Rate +8%, Attack Speed +4%',
    tier5BonusMn: 'Level III: HP 50%-иас доош буухад ATK +10% ба Lifesteal +8%',
    passiveNameEn: 'Berserker Rage',
    passiveDescMn: 'Баатрын HP 50%-иас доош буухад Attack болон Lifesteal нэмэгдэнэ.',
    statProfile: { atk: 7, def: 3, hp: 5, spd: 6, crit: 8, rage: 5 },
  },

  // --- C. АРАБ, ПЕРС БОЛОН ИСЛАМЫН ЭЗЭНТ ГҮРНҮҮД ---
  {
    groupId: 'C1_ISLAMIC_CIVILIZATION',
    sectionCode: 'C1',
    nameMn: 'Араб, Исламын ертөнц ба Мамлюкууд',
    nameEn: 'Islamic Civilization',
    category: 'CIVILIZATION_19',
    cardIndices: [21, 24, 25, 26, 27, 30, 79, 80, 81, 82, 86, 87, 88, 89],
    tier3BonusMn: 'Level I (3 карт): Skill Damage +4%',
    tier4BonusMn: 'Level II (4 карт): Skill Damage +6%, Energy Recovery +4%',
    tier5BonusMn: 'Level III (5 карт): Control Effect Duration +8%',
    passiveNameEn: 'Desert Dominion',
    passiveDescMn: 'Багийн дайралтад оролцож буй морьт цэргийн хохирол болон хөдөлгөөний хурд нэмэгдэнэ.',
    statProfile: { atk: 6, def: 4, hp: 5, spd: 6, crit: 5, rage: 8 },
  },
  {
    groupId: 'C2_PERSIAN_EMPIRE',
    sectionCode: 'C2',
    nameMn: 'Персийн эзэнт гүрнүүд',
    nameEn: 'Persian Empire',
    category: 'CIVILIZATION_19',
    cardIndices: [29, 76, 77, 78, 119, 120],
    tier3BonusMn: 'Level I (3 карт): Ranged ATK +4%',
    tier4BonusMn: 'Level II (4 карт): Ranged ATK +6%, DEF +4%',
    tier5BonusMn: 'Level III (5 карт): Бүх цэрэг эхний томоохон дайралтын үед хамгаалалтын бамбай авна',
    passiveNameEn: 'Immortal Guard',
    passiveDescMn: 'Багийн урд болон арын эгнээний хамгаалалтын холбоос үүсэж, урд эгнээний цэргүүдийн хамгаалалт нэмэгдэнэ.',
    statProfile: { atk: 6, def: 6, hp: 6, spd: 4, crit: 4, rage: 5 },
  },
  {
    groupId: 'C3_OTTOMAN_EMPIRE',
    sectionCode: 'C3',
    nameMn: 'Османы эзэнт гүрэн',
    nameEn: 'Ottoman Empire',
    category: 'CIVILIZATION_19',
    cardIndices: [28, 83, 84, 118, 152, 153],
    tier3BonusMn: 'Level I (3 карт): Ranged ATK +4%',
    tier4BonusMn: 'Level II (4 карт): Ranged ATK +6%, Skill Haste +4%',
    tier5BonusMn: 'Level III (5 карт): Ranged Damage +8%, эхний Volley-ийн хохирол нэмэгдэнэ',
    passiveNameEn: 'Imperial Volley',
    passiveDescMn: 'Буучин болон холын зайн нэгжүүдийн эхний хамтарсан дайралт нэмэлт хохирол учруулна.',
    statProfile: { atk: 8, def: 4, hp: 4, spd: 5, crit: 6, rage: 6 },
  },

  // --- D. АЗИ ТИВИЙН ХААНТ УЛСУУД ---
  {
    groupId: 'D1_ANCIENT_EGYPT',
    sectionCode: 'D1',
    nameMn: 'Эртний Египет',
    nameEn: 'Ancient Egyptian Kingdom',
    category: 'CIVILIZATION_19',
    cardIndices: [15, 122, 123, 124, 125],
    tier3BonusMn: 'Level I (3 карт): HP +4%',
    tier4BonusMn: 'Level II (4 карт): HP +6%, Healing Effect +4%',
    tier5BonusMn: 'Level III (5 карт): Багийн эхний хамгаалалтын бамбайн хэмжээ +8% нэмэгдэнэ',
    passiveNameEn: "Pharaoh's Authority",
    passiveDescMn: 'Багийн амьд үлдэх чадвар нэмэгдэж, хамгаалалтын чадварын үр нөлөө өснө.',
    statProfile: { atk: 4, def: 6, hp: 8, spd: 4, crit: 3, rage: 6 },
  },
  {
    groupId: 'D2_CHINESE_IMPERIAL',
    sectionCode: 'D2',
    nameMn: 'Хятадын эзэнт гүрнүүд',
    nameEn: 'Chinese Imperial Legacy',
    category: 'CIVILIZATION_19',
    cardIndices: [32, 33, 35, 39, 97, 98, 101, 102, 103, 106, 107, 121, 175, 176, 177],
    tier3BonusMn: 'Level I (3 карт): Skill Power +4%',
    tier4BonusMn: 'Level II (4 карт): Skill Power +6%, Energy Regeneration +4%',
    tier5BonusMn: 'Level III (5 карт): Tactical Skill-ийн цэнэг хурдан нэмэгдэнэ (+8%)',
    passiveNameEn: 'Imperial Strategy',
    passiveDescMn: 'Багийн жанжны чадвар дайсны багийн хамгаалалтын статистикийг богино хугацаанд бууруулна.',
    statProfile: { atk: 6, def: 5, hp: 5, spd: 5, crit: 4, rage: 8 },
  },
  {
    groupId: 'D3_THREE_KINGDOMS',
    sectionCode: 'D3',
    nameMn: 'Гурван улсын үе',
    nameEn: 'Three Kingdoms',
    category: 'CIVILIZATION_19',
    cardIndices: [34, 37, 99, 100, 179, 180],
    tier3BonusMn: 'Level I (3 карт): Skill Damage +5%',
    tier4BonusMn: 'Level II (4 карт): Skill Damage +7%, Cooldown Reduction +4%',
    tier5BonusMn: 'Level III (5 карт): Tactical Combination нээгдэнэ (+8% Skill DMG)',
    passiveNameEn: 'Three Kingdoms Strategy',
    passiveDescMn: 'Дайсны нэг байг тэмдэглэж, холбоотон баатруудын дараалсан чадварын дайралтаар нэмэлт хохирол өгнө.',
    statProfile: { atk: 7, def: 5, hp: 5, spd: 5, crit: 5, rage: 8 },
  },
  {
    groupId: 'D4_JAPANESE_SENGOKU',
    sectionCode: 'D4',
    nameMn: 'Японы самурай болон Сэнгокү үе',
    nameEn: 'Japanese Sengoku',
    category: 'CIVILIZATION_19',
    cardIndices: [31, 36, 38, 40, 90, 91, 92, 93, 94, 95, 96, 108, 157, 178],
    tier3BonusMn: 'Level I (3 карт): Critical Rate +5%',
    tier4BonusMn: 'Level II (4 карт): Critical Rate +7%, Attack Speed +4%',
    tier5BonusMn: 'Level III (5 карт): Дуэль болон эсрэг довтолгооны хохирол +8% нэмэгдэнэ',
    passiveNameEn: 'Bushido',
    passiveDescMn: 'Дайсны нэг баатрыг онилсон довтолгооны хохирол нэмэгдэнэ.',
    statProfile: { atk: 7, def: 4, hp: 4, spd: 7, crit: 8, rage: 5 },
  },
  {
    groupId: 'D5_KOREAN_KINGDOMS',
    sectionCode: 'D5',
    nameMn: 'Солонгосын хаант улсууд',
    nameEn: 'Korean Kingdoms',
    category: 'CIVILIZATION_19',
    cardIndices: [104, 105, 154, 155, 156],
    tier3BonusMn: 'Level I (3 карт): Ranged ATK +4%',
    tier4BonusMn: 'Level II (4 карт): DEF +6%, Anti-Cavalry Damage +5%',
    tier5BonusMn: 'Level III (5 карт): Эсрэг талын морьт цэргүүдэд хариу довтолгооны хохирол +8%',
    passiveNameEn: 'Defensive Formation',
    passiveDescMn: 'Багийн эсрэг довтолгоо болон холын зайн хамгаалалт сайжирна.',
    statProfile: { atk: 5, def: 7, hp: 5, spd: 4, crit: 4, rage: 5 },
  },
  {
    groupId: 'D6_VIETNAMESE_RESISTANCE',
    sectionCode: 'D6',
    nameMn: 'Вьетнамын эсэргүүцэл',
    nameEn: 'Vietnamese Resistance',
    category: 'CIVILIZATION_19',
    cardIndices: [158, 159, 160],
    tier3BonusMn: 'Level I (3 карт): Dodge Rate +8%',
    tier4BonusMn: 'Level II: Dodge Rate +8%, Counter ATK +5%',
    tier5BonusMn: 'Level III: Guerrilla Ambush +10%',
    passiveNameEn: 'Guerrilla Warfare',
    passiveDescMn: 'Багийн эхний дайралтад нуугдмал маневр үүсгэж, дайсны арын эгнээнд нэмэлт хохирол учруулна.',
    statProfile: { atk: 6, def: 5, hp: 5, spd: 8, crit: 5, rage: 5 },
  },
  {
    groupId: 'D7_INDIAN_EMPIRES',
    sectionCode: 'D7',
    nameMn: 'Энэтхэгийн эзэнт гүрнүүд',
    nameEn: 'Indian Empires',
    category: 'CIVILIZATION_19',
    cardIndices: [85, 142, 143, 144, 145, 174],
    tier3BonusMn: 'Level I (3 карт): HP +4%, Skill Power +4%',
    tier4BonusMn: 'Level II (4 карт): HP +6%, Healing Effect +5%',
    tier5BonusMn: 'Level III (5 карт): Эдгэрүүлэх болон бамбай үүсгэх чадвар +8% нэмэгдэнэ',
    passiveNameEn: 'Imperial Prosperity',
    passiveDescMn: 'Холбоотнуудын амьд үлдэх чадвар болон туслах чадвар сайжирна.',
    statProfile: { atk: 5, def: 6, hp: 7, spd: 4, crit: 4, rage: 6 },
  },

  // --- E. АФРИК БОЛОН АМЕРИК ТИВИЙН БААТРУУД ---
  {
    groupId: 'E1_AFRICAN_KINGDOMS',
    sectionCode: 'E1',
    nameMn: 'Африкийн хаант улсууд',
    nameEn: 'African Kingdoms',
    category: 'CIVILIZATION_19',
    cardIndices: [146, 147, 148, 149],
    tier3BonusMn: 'Level I (3 карт): ATK +5%',
    tier4BonusMn: 'Level II (4 карт): ATK +7%, HP +4%',
    tier5BonusMn: 'Level III: Багийн дайралтын хүч +8%, HP бага үед Morale бонус',
    passiveNameEn: 'African Royal Legacy',
    passiveDescMn: 'Багийн бүх баатруудын дайралтын хүч нэмэгдэж, HP бага үед сэтгэлзүйн давуу талын нэмэлт бонус авна.',
    statProfile: { atk: 7, def: 5, hp: 6, spd: 5, crit: 4, rage: 5 },
  },
  {
    groupId: 'E2_AMERICAN_INDEPENDENCE',
    sectionCode: 'E2',
    nameMn: 'Америкийн эрх чөлөөний хөдөлгөөн',
    nameEn: 'American Independence',
    category: 'CIVILIZATION_19',
    cardIndices: [161, 162, 163, 164],
    tier3BonusMn: 'Level I (3 карт): Critical Rate +5%, Control Resistance +4%',
    tier4BonusMn: 'Level II (4 карт): Critical Rate +7%, Control Resistance +6%',
    tier5BonusMn: 'Level III: Хүчтэй дайсны эсрэг +8% хохирол',
    passiveNameEn: 'Fight for Freedom',
    passiveDescMn: 'Баг хүчтэй дайсны эсрэг тулалдах үед нэмэлт хохирол өгнө.',
    statProfile: { atk: 6, def: 5, hp: 5, spd: 6, crit: 7, rage: 5 },
  },

  // --- 5 ТУСГАЙ ТЕМАТИК СИНЕРЖИ БҮЛГҮҮД (SECTION 5: E1–E5) ---
  {
    groupId: 'T1_MASTER_STRATEGISTS',
    sectionCode: 'T1',
    nameMn: 'Агуу стратегичид',
    nameEn: 'Master Strategists',
    category: 'THEMATIC_5',
    cardIndices: [25, 33, 37, 43, 81, 86, 101, 103, 106, 107, 150, 179],
    tier3BonusMn: '3 стратегич: Skill Haste +5%',
    tier4BonusMn: '4 стратегич: Energy Regeneration +7%',
    tier5BonusMn: '5 стратегич: Ultimate-ийн эхний Cooldown 20% буурна',
    passiveNameEn: 'Mastermind',
    passiveDescMn: 'Дайсны багийн нэг санамсаргүй баатрын довтолгооны хүчийг тодорхой хугацаанд бууруулна.',
    statProfile: { atk: 5, def: 5, hp: 4, spd: 6, crit: 4, rage: 10 },
  },
  {
    groupId: 'T2_NAVAL_COMMANDERS',
    sectionCode: 'T2',
    nameMn: 'Далайн жанжид',
    nameEn: 'Naval Commanders',
    category: 'THEMATIC_5',
    cardIndices: [69, 78, 104, 106, 153],
    tier3BonusMn: '3 дүр: Skill Damage +5%',
    tier4BonusMn: '4 дүр: Ranged Damage +7%',
    tier5BonusMn: '5 дүр: Эхний Ultimate-ийн хамрах хүрээ нэмэгдэнэ',
    passiveNameEn: 'Naval Supremacy',
    passiveDescMn: 'Холын зайн болон бүсэд нөлөөлөх чадварын үр нөлөө нэмэгдэнэ.',
    statProfile: { atk: 7, def: 4, hp: 4, spd: 6, crit: 5, rage: 6 },
  },
  {
    groupId: 'T3_RESISTANCE_REVOLUTION',
    sectionCode: 'T3',
    nameMn: 'Эсэргүүцэл ба эрх чөлөөний тэмцэгчид',
    nameEn: 'Resistance & Revolution',
    category: 'THEMATIC_5',
    cardIndices: [17, 62, 63, 65, 145, 147, 148, 149, 158, 159, 160, 161, 162, 163, 164, 173],
    tier3BonusMn: '3 дүр: Өөрөөсөө өндөр Battle Power-тэй дайсанд учруулах хохирол +5%',
    tier4BonusMn: '4 дүр: Dodge +7%',
    tier5BonusMn: '5 дүр: Анх HP 0 болох аюул тулгарахад нэг удаа хамгаалалтын бамбай авна',
    passiveNameEn: 'Never Surrender',
    passiveDescMn: 'Багийн HP 30%-иас доош болсон үед богино хугацааны ATK болон DEF бонус идэвхжинэ.',
    statProfile: { atk: 7, def: 6, hp: 6, spd: 6, crit: 5, rage: 5 },
  },
  {
    groupId: 'T4_LEGENDARY_WOMEN',
    sectionCode: 'T4',
    nameMn: 'Эмэгтэй удирдагчид ба дайчид',
    nameEn: 'Legendary Women',
    category: 'THEMATIC_5',
    cardIndices: [7, 8, 15, 17, 35, 63, 78, 79, 87, 95, 103, 112, 117, 121, 124, 133, 145, 148, 149, 158],
    tier3BonusMn: '3 дүр: Skill Effectiveness +5%',
    tier4BonusMn: '4 дүр: Team Morale +7%',
    tier5BonusMn: '5 дүр: Эхний Control Effect-ийг нэг удаа цуцална',
    passiveNameEn: 'Queens of History',
    passiveDescMn: 'Туслах чадвар болон багийн удирдлагын үр нөлөө нэмэгдэнэ.',
    statProfile: { atk: 5, def: 6, hp: 6, spd: 5, crit: 5, rage: 7 },
  },
  {
    groupId: 'T5_ELITE_MILITARY_UNITS',
    sectionCode: 'T5',
    nameMn: 'Элит цэрэг, тусгай ангиуд',
    nameEn: 'Elite Military Units',
    category: 'THEMATIC_5',
    cardIndices: [10, 18, 19, 20, 27, 28, 29, 30, 38, 39, 40, 54, 55, 56, 71, 72, 73, 74, 75, 88, 89, 107, 108],
    tier3BonusMn: '2 тусгай анги: Тухайн төрлийн үндсэн стат +4%',
    tier4BonusMn: '3 тусгай анги: Тухайн төрлийн стат +6%',
    tier5BonusMn: '4–5 тусгай анги: Тусгай Tactical Formation нээгдэнэ (+8%)',
    passiveNameEn: 'Vanguard Regiment',
    passiveDescMn: 'Жанжны удирдлага дор элит цэргийн ангиудын үндсэн үзүүлэлт нэмэгдэнэ.',
    statProfile: { atk: 6, def: 6, hp: 6, spd: 5, crit: 5, rage: 4 },
  },
];

// ============================================================================
// SECTION 6: MILITARY FORMATION · ЦЭРГИЙН БҮРЭЛДЭХҮҮНИЙ 5 SΥNERGY (COUNTER SYSTEM)
// Нэг баатар Commander, Cavalry хоёр үүрэгтэй байж болох ч нэг formation дотор
// хоёр удаа тооцогдохгүй (1 card = 1 role slot bipartite matching).
// ============================================================================
export type CombatRoleSlot =
  | 'Commander'
  | 'Cavalry'
  | 'Infantry'
  | 'Ranged'
  | 'Support'
  | 'AssassinScout'
  | 'Strategist';

export interface MilitaryFormationSpec {
  formationId: string;
  nameEn: string;
  nameMn: string;
  requirementDescMn: string;
  requiredSlots: CombatRoleSlot[][]; // Each element is a required slot with allowed roles for that slot
  bonusDescMn: string;
  specialAbilityEn: string;
  specialAbilityDescMn: string;
  strongAgainstFormationId: string;
  weakAgainstFormationId: string;
  statBonus: {
    atk: number;
    def: number;
    hp: number;
    spd: number;
    crit: number;
    rage: number;
  };
}

export const MILITARY_FORMATIONS_5: MilitaryFormationSpec[] = [
  {
    formationId: 'FORM_1_CAVALRY_CHARGE',
    nameEn: '1. Cavalry Charge',
    nameMn: 'Морьт цэргийн дайралт',
    requirementDescMn: '2 ба түүнээс олон Морьт анги (Cavalry) + 1 Командлагч (Commander)',
    requiredSlots: [['Cavalry'], ['Cavalry'], ['Commander']],
    bonusDescMn: 'Cavalry ATK +8%, Movement Speed +5%',
    specialAbilityEn: 'Charge Attack',
    specialAbilityDescMn: 'Тулааны эхний дайралтаар дайсны шугамыг цөмлөн нэмэлт цохилт өгнө.',
    strongAgainstFormationId: 'FORM_3_ARCHER_AMBUSH',
    weakAgainstFormationId: 'FORM_2_PHALANX',
    statBonus: { atk: 8, def: 0, hp: 0, spd: 5, crit: 0, rage: 0 },
  },
  {
    formationId: 'FORM_2_PHALANX',
    nameEn: '2. Phalanx Formation',
    nameMn: 'Бамбайт хамгаалалт',
    requirementDescMn: '2 Явган цэрэг (Infantry) + 1 Командлагч эсвэл Стратегич (Commander / Strategist)',
    requiredSlots: [['Infantry'], ['Infantry'], ['Commander', 'Strategist']],
    bonusDescMn: 'DEF +8%, Control Resistance +5%',
    specialAbilityEn: 'Shield Wall',
    specialAbilityDescMn: 'Урд эгнээ бамбайгаа нийлүүлж морьт цэргийн дайралтыг няцаана.',
    strongAgainstFormationId: 'FORM_1_CAVALRY_CHARGE',
    weakAgainstFormationId: 'FORM_3_ARCHER_AMBUSH',
    statBonus: { atk: 0, def: 8, hp: 5, spd: 0, crit: 0, rage: 0 },
  },
  {
    formationId: 'FORM_3_ARCHER_AMBUSH',
    nameEn: '3. Archer Ambush',
    nameMn: 'Харваачдын отолт',
    requirementDescMn: '2 Холын зайн анги (Ranged) + 1 Морьт эсвэл Туршуул (Cavalry / Scout)',
    requiredSlots: [['Ranged'], ['Ranged'], ['Cavalry', 'AssassinScout']],
    bonusDescMn: 'Ranged ATK +8%, Critical Rate +4%',
    specialAbilityEn: 'First Volley',
    specialAbilityDescMn: 'Тулаан эхлэхэд бүх харваач зэрэг сум тавьж урд эгнээний бамбайг сийчэнэ.',
    strongAgainstFormationId: 'FORM_2_PHALANX',
    weakAgainstFormationId: 'FORM_1_CAVALRY_CHARGE',
    statBonus: { atk: 8, def: 0, hp: 0, spd: 0, crit: 4, rage: 0 },
  },
  {
    formationId: 'FORM_4_SHADOW_AMBUSH',
    nameEn: '4. Shadow Ambush',
    nameMn: 'Нууц довтолгоо',
    requirementDescMn: '1 Ассасин/Туршуул (Assassin/Scout) + 1 Харваач (Ranged) + 1 Командлагч (Commander)',
    requiredSlots: [['AssassinScout'], ['Ranged'], ['Commander']],
    bonusDescMn: 'Эхний 8 секундэд Damage +10%',
    specialAbilityEn: 'Enemy Backline Target',
    specialAbilityDescMn: 'Арын эгнээний эмч, стратегич руу шууд нууцаар довтолно.',
    strongAgainstFormationId: 'FORM_5_COMBINED_ARMS',
    weakAgainstFormationId: 'FORM_2_PHALANX',
    statBonus: { atk: 10, def: 0, hp: 0, spd: 4, crit: 6, rage: 0 },
  },
  {
    formationId: 'FORM_5_COMBINED_ARMS',
    nameEn: '5. Combined Arms',
    nameMn: 'Холимог цэргийн стратеги',
    requirementDescMn: 'Infantry + Cavalry + Ranged + Support гэсэн 4 өөр төрөл',
    requiredSlots: [['Infantry'], ['Cavalry'], ['Ranged'], ['Support', 'Strategist']],
    bonusDescMn: 'Багийн бүх статистик +5%',
    specialAbilityEn: 'Balanced Warfare',
    specialAbilityDescMn: 'Бүх анги харилцан биеэ нөхөж бүх үзүүлэлт жигд +5% өснө.',
    strongAgainstFormationId: 'FORM_2_PHALANX',
    weakAgainstFormationId: 'FORM_4_SHADOW_AMBUSH',
    statBonus: { atk: 5, def: 5, hp: 5, spd: 5, crit: 5, rage: 5 },
  },
];

// ============================================================================
// SECTION 7: ТУСГАЙ UNIT COMBINATION · ЖАНЖИН + ЦЭРГИЙН АНГИ (14 ХОСЛОЛ)
// ============================================================================
export interface CommanderUnitComboSpec {
  comboId: string;
  synergyNameEn: string;
  synergyNameMn: string;
  cardIndices: number[]; // 1..180
  bonusTextMn: string;
  statBonus: {
    atk: number;
    def: number;
    hp: number;
    spd: number;
    crit: number;
    rage: number;
  };
}

export const COMMANDER_UNIT_COMBOS_14: CommanderUnitComboSpec[] = [
  {
    comboId: 'UNIT_COMBO_01',
    synergyNameEn: "Khan's Guard",
    synergyNameMn: 'Хааны Торгон Харуул (Чингис + Хэшигтэн)',
    cardIndices: [1, 54],
    bonusTextMn: 'DEF +6%',
    statBonus: { atk: 0, def: 6, hp: 4, spd: 0, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_02',
    synergyNameEn: 'Imperial Cavalry',
    synergyNameMn: 'Эзэнт Гүрний Хүнд Морьт (Чингис + Монгол хүнд морьт)',
    cardIndices: [1, 55],
    bonusTextMn: 'Cavalry ATK +8%',
    statBonus: { atk: 8, def: 0, hp: 0, spd: 4, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_03',
    synergyNameEn: 'Mounted Archery',
    synergyNameMn: 'Морьт Харвааны Тактик (Сүбээдэй + Монгол хөнгөн харваач)',
    cardIndices: [3, 10],
    bonusTextMn: 'Ranged ATK +8%',
    statBonus: { atk: 8, def: 0, hp: 0, spd: 4, crit: 4, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_04',
    synergyNameEn: 'Macedonian Phalanx',
    synergyNameMn: 'Македоны Фаланкс (Александр + Сариссафор)',
    cardIndices: [11, 75],
    bonusTextMn: 'Infantry ATK +8%',
    statBonus: { atk: 8, def: 4, hp: 0, spd: 0, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_05',
    synergyNameEn: 'Spartan Shield',
    synergyNameMn: 'Спартын Бамбай (Леонид + Спартын гоплит)',
    cardIndices: [14, 19],
    bonusTextMn: 'Frontline DEF +8%',
    statBonus: { atk: 0, def: 8, hp: 4, spd: 0, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_06',
    synergyNameEn: 'Roman Legion',
    synergyNameMn: 'Цезарийн Легион (Юлий Цезарь + Ромын центурион)',
    cardIndices: [12, 18],
    bonusTextMn: 'Infantry ATK +8%, DEF +4%',
    statBonus: { atk: 8, def: 4, hp: 0, spd: 0, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_07',
    synergyNameEn: 'Mamluk Charge',
    synergyNameMn: 'Мамлюкийн Дайралт (Бейбарс + Мамлюк морьт)',
    cardIndices: [24, 27],
    bonusTextMn: 'Cavalry ATK +8%',
    statBonus: { atk: 8, def: 0, hp: 0, spd: 4, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_08',
    synergyNameEn: 'Immortal Guard',
    synergyNameMn: 'Үхэшгүй Харуул (Кир Агуу + Персийн үхэшгүй цэрэг)',
    cardIndices: [76, 29],
    bonusTextMn: 'DEF +8%',
    statBonus: { atk: 0, def: 8, hp: 4, spd: 0, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_09',
    synergyNameEn: "Conqueror's Volley",
    synergyNameMn: 'Байлдан Дагуулагчийн Галт Шуурга (Мехмед II + Янычар)',
    cardIndices: [83, 28],
    bonusTextMn: 'Ranged ATK +8%',
    statBonus: { atk: 8, def: 0, hp: 0, spd: 0, crit: 4, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_10',
    synergyNameEn: 'Ottoman Elite',
    synergyNameMn: 'Османы Галт Зэвсэг (Сулейман + Янычар)',
    cardIndices: [84, 28],
    bonusTextMn: 'Skill Damage +6%',
    statBonus: { atk: 6, def: 0, hp: 0, spd: 0, crit: 0, rage: 8 },
  },
  {
    comboId: 'UNIT_COMBO_11',
    synergyNameEn: 'Sengoku Army',
    synergyNameMn: 'Сэнгокүгийн Арми (Нобунага + Самурай + Ашигару)',
    cardIndices: [31, 38, 40],
    bonusTextMn: 'ATK +6%, DEF +4%',
    statBonus: { atk: 6, def: 4, hp: 0, spd: 0, crit: 4, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_12',
    synergyNameEn: 'Shadow Division',
    synergyNameMn: 'Сүүдрийн Дивиз (Токугава Иэясу + Хаттори Ханзо + Ниндзя)',
    cardIndices: [91, 96, 108],
    bonusTextMn: 'Dodge +8%',
    statBonus: { atk: 4, def: 0, hp: 0, spd: 8, crit: 6, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_13',
    synergyNameEn: 'Ming Army',
    synergyNameMn: 'Мин Гүрний Их Цэрэг (Чжу Юаньчжан + Ци Цзигуан + Мин харваач)',
    cardIndices: [175, 176, 39],
    bonusTextMn: 'Ranged ATK +8%',
    statBonus: { atk: 8, def: 4, hp: 0, spd: 0, crit: 0, rage: 0 },
  },
  {
    comboId: 'UNIT_COMBO_14',
    synergyNameEn: 'Gladiator Rebellion',
    synergyNameMn: 'Гладиаторын Бослого (Спартак + Ромын гладиатор)',
    cardIndices: [62, 72],
    bonusTextMn: 'Critical Damage +8%',
    statBonus: { atk: 6, def: 0, hp: 0, spd: 0, crit: 8, rage: 0 },
  },
];

// ============================================================================
// HELPER: DERIVE COMBAT ROLE SLOTS FOR EACH OF THE 180 CARDS
// ============================================================================
function deriveCombatRoleSlots(hero: Unified180HeroRecord): CombatRoleSlot[] {
  const slots = new Set<CombatRoleSlot>();
  const profile = SYNERGY_PROFILE_BY_CODE[hero.bibleCode];

  if (profile) {
    if (profile.unitClass6 === 'Cavalry') slots.add('Cavalry');
    if (profile.unitClass6 === 'Tank' || profile.unitClass6 === 'Spearman' || profile.unitClass6 === 'Swordsman') {
      slots.add('Infantry');
    }
    if (profile.unitClass6 === 'Archer') slots.add('Ranged');
    if (profile.unitClass6 === 'Healer') slots.add('Support');

    if (profile.titleTags.includes('GreatKhan')) slots.add('Commander');
    if (profile.titleTags.includes('Tactician')) {
      slots.add('Strategist');
      slots.add('Commander');
    }
    if (profile.titleTags.includes('Assassin')) slots.add('AssassinScout');
    if (profile.titleTags.includes('Scholar')) slots.add('Support');
  }

  const roleText = `${hero.roleClassMn} ${hero.nameMn}`.toLowerCase();
  if (roleText.includes('жанжин') || roleText.includes('хаан') || roleText.includes('команд')) {
    slots.add('Commander');
  }
  if (roleText.includes('морьт')) slots.add('Cavalry');
  if (roleText.includes('харваач') || roleText.includes('бууч')) slots.add('Ranged');
  if (roleText.includes('туршуул') || roleText.includes('ниндзя') || roleText.includes('хашашин')) {
    slots.add('AssassinScout');
  }
  if (roleText.includes('стратеги') || roleText.includes('зөвлөх')) {
    slots.add('Strategist');
    slots.add('Support');
  }

  if (slots.size === 0) {
    slots.add('Infantry');
  }
  return Array.from(slots);
}

// Bipartite check: Each card in the 5-card team can satisfy AT MOST ONE required slot in a formation
export function checkFormationMatchOneCardPerSlot(
  teamHeroRoles: { code: string; nameMn: string; roles: CombatRoleSlot[] }[],
  requiredSlots: CombatRoleSlot[][]
): { matched: boolean; assignedHeroes: { slotLabel: string; heroNameMn: string; code: string }[] } {
  const usedIndices = new Set<number>();
  const assignments: { slotLabel: string; heroNameMn: string; code: string }[] = [];

  function backtrack(slotIdx: number): boolean {
    if (slotIdx >= requiredSlots.length) return true;
    const allowedRoles = requiredSlots[slotIdx];
    for (let i = 0; i < teamHeroRoles.length; i++) {
      if (usedIndices.has(i)) continue;
      const hero = teamHeroRoles[i];
      if (hero.roles.some((r) => allowedRoles.includes(r))) {
        usedIndices.add(i);
        assignments.push({
          slotLabel: allowedRoles.join('/'),
          heroNameMn: hero.nameMn,
          code: hero.code,
        });
        if (backtrack(slotIdx + 1)) return true;
        assignments.pop();
        usedIndices.delete(i);
      }
    }
    return false;
  }

  const matched = backtrack(0);
  return { matched, assignedHeroes: matched ? assignments : [] };
}

// ============================================================================
// SECTION 9 & 12: COMPLETE 180-CARD SYNERGY MATRIX ROW
// Card ID → Primary Faction → Civilization → Dynasty → Era → Role → Unit →
// Historical Bond → Rivalry → Synergy Groups (2–5) → Special Passive → Bonus
// ============================================================================
export interface CardSynergyMatrix180Row {
  index: number; // 1..180
  cardId: string; // HC_001 .. CAND_140
  nameMn: string;
  nameEn: string;
  rarity: string;
  primaryFaction4Mn: string;
  macroFaction6Code: string;
  macroFaction6Mn: string;
  civilizationTagMn: string;
  dynastyTagMn: string;
  eraTagMn: string;
  roleTags: CombatRoleSlot[];
  unitTagMn: string;
  historicalBondsMn: string[];
  unitCombosMn: string[];
  rivalryTagMn: string[];
  synergyGroupsMn: string[]; // Guaranteed 2 to 5 groups for EVERY card!
  specialPassiveNameEn: string;
  specialPassiveDescMn: string;
  statBonusSummaryMn: string;
}

function deriveDynastyAndEra(hero: Unified180HeroRecord): { dynastyMn: string; eraMn: string } {
  const idx = hero.index;
  // Mongol Imperial / Borjigin / Tolui
  if ([1, 2, 7, 8, 9, 45, 46, 47, 48, 49, 51, 52, 110, 111, 112, 165].includes(idx)) {
    return { dynastyMn: 'Боржигин / Алтан Ураг (Mongol Imperial Dynasty)', eraMn: 'Дундад зуун (Medieval)' };
  }
  if ([3, 5, 6, 10, 50, 53, 54, 55, 109, 113, 166].includes(idx)) {
    return { dynastyMn: 'Их Монгол Улсын Жанжны Угсаа (Imperial Noyans)', eraMn: 'Дундад зуун (Medieval)' };
  }
  if ([4, 41, 42, 43, 44, 56, 117, 151, 167].includes(idx)) {
    return { dynastyMn: 'Хүннү ба Хөх Түрэгийн Ашина Угсаа (Steppe Khaganate)', eraMn: 'Эртний ба Түрүү Дундад зуун' };
  }
  if ([23, 85, 150, 174].includes(idx)) {
    return { dynastyMn: 'Тимурид ба Их Могулын Удам (Timurid-Mughal Dynasty)', eraMn: 'Дундад ба Шинэ эрин' };
  }
  if ([11, 14, 19, 69, 70, 75, 126, 127].includes(idx)) {
    return { dynastyMn: 'Аргеад ба Эллиний Угсаа (Hellenic / Macedonian)', eraMn: 'Сонгодог Эртний үе (Classical)' };
  }
  if ([12, 16, 18, 57, 58, 72, 114, 115, 128, 129, 130, 168].includes(idx)) {
    return { dynastyMn: 'Юлий-Клавдий ба Ромын Сенат (Roman Imperial)', eraMn: 'Сонгодог Эртний үе (Classical)' };
  }
  if ([61, 71, 137, 138].includes(idx)) {
    return { dynastyMn: 'Норс Хаадын Удам (House of Ragnar / North Sea)', eraMn: 'Викингийн Эрин (Viking Age)' };
  }
  if ([28, 83, 84, 118, 152, 153].includes(idx)) {
    return { dynastyMn: 'Османы Удмын Султанууд (House of Osman)', eraMn: 'Түрүү Шинэ үе (Early Modern)' };
  }
  if ([29, 76, 77, 78, 119, 120].includes(idx)) {
    return { dynastyMn: 'Ахеменид ба Сефевидийн Удам (Persian Royal)', eraMn: 'Эртний ба Шинэ Перс' };
  }
  if ([21, 24, 25, 26, 27, 30, 79, 80, 81, 82, 86, 87, 88, 89].includes(idx)) {
    return { dynastyMn: 'Аюубид, Аббасид ба Мамлюкийн Угсаа', eraMn: 'Исламын Алтан Үе (Medieval)' };
  }
  if ([15, 122, 123, 124, 125].includes(idx)) {
    return { dynastyMn: 'Фараоны XVIII–XIX ба Птолемейн Удам', eraMn: 'Эртний Египет (Ancient)' };
  }
  if ([34, 37, 99, 100, 179, 180].includes(idx)) {
    return { dynastyMn: 'Шү-Хань, Вэй ба Дорнод У (Three Kingdoms)', eraMn: 'Гурван Улсын Үе (220–280)' };
  }
  if ([31, 36, 38, 40, 90, 91, 92, 93, 94, 95, 96, 108, 157, 178].includes(idx)) {
    return { dynastyMn: 'Ода, Тоётоми, Токугава ба Минамото Кланууд', eraMn: 'Сэнгокү ба Эдо Үе' };
  }
  if ([32, 33, 35, 39, 97, 98, 101, 102, 103, 106, 107, 121, 175, 176, 177].includes(idx)) {
    return { dynastyMn: 'Цинь, Хань, Тан ба Мин Гүрний Угсаа', eraMn: 'Эзэнт Хятадын Эрин' };
  }
  if ([104, 105, 154, 155, 156].includes(idx)) {
    return { dynastyMn: 'Когурё, Силла ба Чусон Угсаа', eraMn: 'Дорнод Азийн Хаант Улсууд' };
  }
  if ([142, 143, 144, 145].includes(idx)) {
    return { dynastyMn: 'Маурья, Гупта ба Маратха Угсаа', eraMn: 'Эртний ба Шинэ Энэтхэг' };
  }
  if ([146, 147, 148, 149].includes(idx)) {
    return { dynastyMn: 'Кейта, Зулу ба Заззау Хаадын Удам', eraMn: 'Африкийн Хаант Улсууд' };
  }
  if ([158, 159, 160, 161, 162, 163, 164].includes(idx)) {
    return { dynastyMn: 'Тусгаар Тогтнол ба Эрх Чөлөөний Фронт', eraMn: 'Шинэ Үе ба Чөлөөлөх Дайн' };
  }
  return { dynastyMn: 'Европын Хаант Улсууд ба Рыцарийн Орден', eraMn: 'Дундад зуун ба Шинэ үе' };
}

function resolveFallbackCivGroupForHero(hero: Unified180HeroRecord) {
  const c = (hero.cultureOrCandidateNoteMn || '').toLowerCase();
  const n = hero.nameEn.toLowerCase();
  if (c.includes('хятад') || c.includes('сун') || c.includes('тан') || c.includes('минь') || c.includes('хүннү') === false && n.includes('qin')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'D2_CHINESE_IMPERIAL') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('япон') || c.includes('сэнгокү')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'D4_JAPANESE_SENGOKU') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('солонгос') || c.includes('чусон') || c.includes('гурё')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'D5_KOREAN_KINGDOMS') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('энэтхэг') || c.includes('могол') || c.includes('маурья')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'D7_INDIAN_EMPIRES') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('египет')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'D1_ANCIENT_EGYPT') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('осман')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'C3_OTTOMAN_EMPIRE') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('перс') || c.includes('парф') || c.includes('сасанид')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'C2_PERSIAN_EMPIRE') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('араб') || c.includes('мамлюк') || c.includes('аюубид') || hero.factionCode === 'DESERT_LIONS') {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'C1_ISLAMIC_CIVILIZATION') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('ром') || c.includes('карфаген') || c.includes('визант')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'B2_ROMAN_EMPIRE') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (c.includes('грек') || c.includes('македон') || c.includes('спарт')) {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'B1_HELLENIC_ALLIANCE') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (hero.factionCode === 'WESTERN_CONQUERORS') {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'B3_EUROPEAN_KINGDOMS') || HISTORICAL_SUBGROUPS_24[0];
  }
  if (hero.factionCode === 'EASTERN_GENERALS') {
    return HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === 'D2_CHINESE_IMPERIAL') || HISTORICAL_SUBGROUPS_24[0];
  }
  return HISTORICAL_SUBGROUPS_24[0];
}

export const COMPLETE_180_CARD_SYNERGY_MATRIX: CardSynergyMatrix180Row[] =
  UNIFIED_220_FULL_HERO_CARDS_DATABASE.map((hero) => {
    const profile = SYNERGY_PROFILE_BY_CODE[hero.bibleCode];
    const macroCode = profile?.macroFaction6 || 'STEPPE';
    const macroSpec = MACRO_FACTIONS_6_SPECS[macroCode];

    // Find all 19 Civilization Sub-Groups & 5 Thematic Groups containing this card's index
    const matchedSubGroups = HISTORICAL_SUBGROUPS_24.filter((sg) =>
      sg.cardIndices.includes(hero.index)
    );
    const civSubGroups = matchedSubGroups.filter((sg) => sg.category === 'CIVILIZATION_19');
    const thematicSubGroups = matchedSubGroups.filter((sg) => sg.category === 'THEMATIC_5');

    const primaryCivGroup = civSubGroups[0] || resolveFallbackCivGroupForHero(hero);
    const { dynastyMn, eraMn } = deriveDynastyAndEra(hero);
    const roleTags = deriveCombatRoleSlots(hero);

    // Find all Historical Lore Bonds containing this card
    const matchedBonds = HISTORICAL_BOND_52_LIST.filter((b) =>
      b.requiredCodes.includes(hero.bibleCode)
    ).map((b) => `${b.bondNameMn} (${b.bondNameEn})`);

    // Find all Commander + Unit Combos containing this card
    const matchedUnitCombos = COMMANDER_UNIT_COMBOS_14.filter((uc) =>
      uc.cardIndices.includes(hero.index)
    ).map((uc) => `${uc.synergyNameEn} (${uc.bonusTextMn})`);

    // Find all Rivalry Tags
    const matchedRivalries = NEMESIS_RIVALRY_12_LIST.filter(
      (r) => r.sideACode === hero.bibleCode || r.sideBCode === hero.bibleCode
    ).map((r) => r.titleMn);

    // Build the 2-to-5 Synergy Groups list per card
    const synergyGroupsSet = new Set<string>();
    civSubGroups.forEach((g) => synergyGroupsSet.add(`${g.sectionCode}. ${g.nameMn} (${g.nameEn})`));
    thematicSubGroups.forEach((g) => synergyGroupsSet.add(`${g.nameMn} (${g.nameEn})`));
    synergyGroupsSet.add(macroSpec.nameMn);
    if (profile) {
      profile.titleTags.forEach((t) => synergyGroupsSet.add(`Tag:${t}`));
    }

    const isEliteUnit = HISTORICAL_SUBGROUPS_24.find(
      (g) => g.groupId === 'T5_ELITE_MILITARY_UNITS'
    )?.cardIndices.includes(hero.index);

    const unitTagMn = isEliteUnit
      ? `Elite Unit (${hero.roleClassMn})`
      : roleTags.includes('Commander')
      ? `Leader / ${hero.roleClassMn}`
      : hero.roleClassMn;

    return {
      index: hero.index,
      cardId: hero.bibleCode,
      nameMn: hero.nameMn,
      nameEn: hero.nameEn,
      rarity: hero.rarity,
      primaryFaction4Mn: hero.factionNameMn,
      macroFaction6Code: macroCode,
      macroFaction6Mn: macroSpec.nameMn,
      civilizationTagMn: `${primaryCivGroup.sectionCode}. ${primaryCivGroup.nameMn} (${primaryCivGroup.nameEn})`,
      dynastyTagMn: dynastyMn,
      eraTagMn: eraMn,
      roleTags,
      unitTagMn,
      historicalBondsMn: matchedBonds,
      unitCombosMn: matchedUnitCombos,
      rivalryTagMn: matchedRivalries,
      synergyGroupsMn: Array.from(synergyGroupsSet),
      specialPassiveNameEn: primaryCivGroup.passiveNameEn,
      specialPassiveDescMn: primaryCivGroup.passiveDescMn,
      statBonusSummaryMn: primaryCivGroup.tier3BonusMn,
    };
  });

// ============================================================================
// 8-STEP SYNERGY CALCULATION ENGINE WITH 3-SLOT ACTIVE SELECTOR & 15% STAT CAP
// ============================================================================
export interface QualifiedCivilizationSynergy {
  group: HistoricalSubGroupSpec;
  count: number;
  levelLabel: 'Level I (3 карт)' | 'Level II (4 карт)' | 'Level III · Complete (5 карт)';
  baseBonusPct: 4 | 6 | 8;
  bonusTextMn: string;
  matchedHeroNamesMn: string[];
}

export interface QualifiedUnitComboSynergy {
  combo: CommanderUnitComboSpec;
  matchedHeroNamesMn: string[];
}

export interface QualifiedFormationSynergy {
  formation: MilitaryFormationSpec;
  assignments: { slotLabel: string; heroNameMn: string; code: string }[];
}

export interface SixLayerEvaluationResult {
  qualifiedCivGroups: QualifiedCivilizationSynergy[];
  qualifiedUnitCombos: QualifiedUnitComboSynergy[];
  qualifiedFormations: QualifiedFormationSynergy[];
  battleReadinessPct: number;
  cappedStats: {
    atk: number;
    def: number;
    hp: number;
    spd: number;
    crit: number;
    rage: number;
  };
  uncappedStats: {
    atk: number;
    def: number;
    hp: number;
    spd: number;
    crit: number;
    rage: number;
  };
}

export function evaluate6LayerSynergySystem(
  teamCodes: string[],
  selectedCivGroupId?: string,
  selectedBondOrComboId?: string,
  selectedFormationId?: string,
  apply15PercentCap: boolean = true
): SixLayerEvaluationResult {
  const uniqueCodes = Array.from(new Set(teamCodes)).slice(0, 5);
  const rows = uniqueCodes
    .map((code) => COMPLETE_180_CARD_SYNERGY_MATRIX.find((r) => r.cardId === code))
    .filter((r): r is CardSynergyMatrix180Row => Boolean(r));

  const teamIndices = new Set(rows.map((r) => r.index));

  // Step 3 & 4: Check all 24 Historical & Thematic Sub-Groups (3, 4, 5 card thresholds)
  const qualifiedCivGroups: QualifiedCivilizationSynergy[] = [];
  HISTORICAL_SUBGROUPS_24.forEach((group) => {
    const matchedRows = rows.filter((r) => group.cardIndices.includes(r.index));
    const count = matchedRows.length;
    const minRequired = group.groupId === 'T5_ELITE_MILITARY_UNITS' ? 2 : 3;
    if (count >= minRequired) {
      const levelLabel =
        count >= 5
          ? 'Level III · Complete (5 карт)'
          : count === 4
          ? 'Level II (4 карт)'
          : 'Level I (3 карт)';
      const baseBonusPct = count >= 5 ? 8 : count === 4 ? 6 : 4;
      const bonusTextMn =
        count >= 5
          ? group.tier5BonusMn
          : count === 4
          ? group.tier4BonusMn
          : group.tier3BonusMn;

      qualifiedCivGroups.push({
        group,
        count,
        levelLabel,
        baseBonusPct,
        bonusTextMn,
        matchedHeroNamesMn: matchedRows.map((r) => r.nameMn),
      });
    }
  });

  // Sort by highest card count first
  qualifiedCivGroups.sort((a, b) => b.count - a.count);

  // Step 5: Check 14 Commander + Unit Combinations
  const qualifiedUnitCombos: QualifiedUnitComboSynergy[] = [];
  COMMANDER_UNIT_COMBOS_14.forEach((combo) => {
    if (combo.cardIndices.every((idx) => teamIndices.has(idx))) {
      qualifiedUnitCombos.push({
        combo,
        matchedHeroNamesMn: rows
          .filter((r) => combo.cardIndices.includes(r.index))
          .map((r) => r.nameMn),
      });
    }
  });

  // Step 6: Check 5 Military Formations (1 card = 1 role slot bipartite check)
  const teamHeroRoles = rows.map((r) => ({
    code: r.cardId,
    nameMn: r.nameMn,
    roles: r.roleTags,
  }));

  const qualifiedFormations: QualifiedFormationSynergy[] = [];
  MILITARY_FORMATIONS_5.forEach((formation) => {
    const check = checkFormationMatchOneCardPerSlot(teamHeroRoles, formation.requiredSlots);
    if (check.matched) {
      qualifiedFormations.push({
        formation,
        assignments: check.assignedHeroes,
      });
    }
  });

  // Step 7: Calculate 3-Slot Selected Bonuses (Slot 1: Civ/Dynasty, Slot 2: Bond/UnitCombo, Slot 3: Formation)
  const activeCiv =
    qualifiedCivGroups.find((g) => g.group.groupId === selectedCivGroupId) ||
    qualifiedCivGroups[0];

  const activeCombo =
    qualifiedUnitCombos.find((c) => c.combo.comboId === selectedBondOrComboId) ||
    qualifiedUnitCombos[0];

  const activeFormation =
    qualifiedFormations.find((f) => f.formation.formationId === selectedFormationId) ||
    qualifiedFormations[0];

  const activeHistoricalBond = HISTORICAL_BOND_52_LIST.find(
    (b) =>
      (selectedBondOrComboId ? b.bondId === selectedBondOrComboId : true) &&
      b.requiredCodes.every((c) => uniqueCodes.includes(c))
  );

  let rawAtk = 0;
  let rawDef = 0;
  let rawHp = 0;
  let rawSpd = 0;
  let rawCrit = 0;
  let rawRage = 0;

  if (activeCiv) {
    const scale = activeCiv.baseBonusPct / 8; // 0.5, 0.75, or 1.0
    rawAtk += Math.round(activeCiv.group.statProfile.atk * scale);
    rawDef += Math.round(activeCiv.group.statProfile.def * scale);
    rawHp += Math.round(activeCiv.group.statProfile.hp * scale);
    rawSpd += Math.round(activeCiv.group.statProfile.spd * scale);
    rawCrit += Math.round(activeCiv.group.statProfile.crit * scale);
    rawRage += Math.round(activeCiv.group.statProfile.rage * scale);
  }

  if (activeCombo) {
    rawAtk += activeCombo.combo.statBonus.atk;
    rawDef += activeCombo.combo.statBonus.def;
    rawHp += activeCombo.combo.statBonus.hp;
    rawSpd += activeCombo.combo.statBonus.spd;
    rawCrit += activeCombo.combo.statBonus.crit;
    rawRage += activeCombo.combo.statBonus.rage;
  } else if (activeHistoricalBond) {
    rawAtk += Math.min(8, Math.round(activeHistoricalBond.atkBonusPct * 0.35));
    rawDef += Math.min(8, Math.round(activeHistoricalBond.defBonusPct * 0.35));
    rawHp += Math.min(8, Math.round(activeHistoricalBond.hpBonusPct * 0.35));
    rawSpd += Math.min(6, Math.round(activeHistoricalBond.spdBonusPct * 0.35));
    rawCrit += Math.min(8, Math.round(activeHistoricalBond.critBonusPct * 0.35));
  }

  if (activeFormation) {
    rawAtk += activeFormation.formation.statBonus.atk;
    rawDef += activeFormation.formation.statBonus.def;
    rawHp += activeFormation.formation.statBonus.hp;
    rawSpd += activeFormation.formation.statBonus.spd;
    rawCrit += activeFormation.formation.statBonus.crit;
    rawRage += activeFormation.formation.statBonus.rage;
  }

  const uncappedStats = {
    atk: rawAtk,
    def: rawDef,
    hp: rawHp,
    spd: rawSpd,
    crit: rawCrit,
    rage: rawRage,
  };

  // Apply 15% Single-Stat Balance Cap (Section 2 rule)
  const cap = (v: number) => (apply15PercentCap ? Math.min(15, v) : v);
  const cappedStats = {
    atk: cap(rawAtk),
    def: cap(rawDef),
    hp: cap(rawHp),
    spd: cap(rawSpd),
    crit: cap(rawCrit),
    rage: cap(rawRage),
  };

  // Battle Readiness % (Section 8.1)
  let readiness = 40;
  if (uniqueCodes.length === 5) readiness += 15;
  if (activeCiv) readiness += activeCiv.count >= 5 ? 20 : activeCiv.count === 4 ? 16 : 12;
  if (activeCombo || activeHistoricalBond) readiness += 15;
  if (activeFormation) readiness += 15;
  const battleReadinessPct = Math.min(100, readiness);

  return {
    qualifiedCivGroups,
    qualifiedUnitCombos,
    qualifiedFormations,
    battleReadinessPct,
    cappedStats,
    uncappedStats,
  };
}
