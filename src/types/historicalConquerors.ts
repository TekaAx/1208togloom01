export type HeroRarity = 'D' | 'C' | 'B' | 'A' | 'S' | 'SS';

export type FactionId =
  | 'STEPPE_EMPIRE'
  | 'CLASSICAL_LEGION'
  | 'EASTERN_SHOGUNATE'
  | 'DESERT_SULTANATE';

export type HeroClassId =
  | 'VANGUARD'
  | 'STRIKER'
  | 'WARLORD'
  | 'MARKSMAN'
  | 'TACTICIAN';

export type HistoricalEraId =
  | 'ERA_1_ANTIQUITY'
  | 'ERA_2_CLASSICAL'
  | 'ERA_3_MEDIEVAL'
  | 'ERA_4_IMPERIAL';

export type TargetPatternType =
  | 'SINGLE_FRONT'
  | 'ROW_FRONT'
  | 'COLUMN_PIERCE'
  | 'CROSS_5_TILE'
  | 'ALL_3X3';

export interface HeroSkillSpec {
  skillId: string;
  nameMn: string;
  type: 'BASIC' | 'ULTIMATE' | 'PASSIVE';
  rageCost: number;
  cooldownTurns: number;
  multiplierPercent: number;
  targetPattern: TargetPatternType;
  targetGridMask: boolean[]; // 9 cells (3x3 Enemy Grid)
  descriptionMn: string;
}

export interface HeroCardData {
  heroId: string;
  nameMn: string;
  nameEn: string;
  titleMn: string;
  faction: FactionId;
  rarity: HeroRarity;
  heroClass: HeroClassId;
  era: HistoricalEraId;
  level: number;
  maxLevel: number;
  starLevel: number; // 1..6
  awakeningTier: number; // 0..5
  portraitUrl: string;
  preferredGridSlot: number; // 0..8 on 3x3 Player Grid
  baseStats: {
    hp: number;
    atk: number;
    def: number;
    spd: number;
    critRate: number; // 0..100%
    critDmg: number; // e.g., 150%
  };
  basicSkill: HeroSkillSpec;
  ultimateSkill: HeroSkillSpec;
}

export interface RarityVisualSpec {
  rarity: HeroRarity;
  labelMn: string;
  framePrimaryHex: string;
  frameSecondaryHex: string;
  frameDarkHex: string;
  shineColorHex: string;
  shineIntensity: number;
  shineInterval: number;
  shineSpeed: number;
  cornerGemHex: string;
  pullProbabilityPercent: number;
}

export const RARITY_VISUAL_SPECS: Record<HeroRarity, RarityVisualSpec> = {
  SS: {
    rarity: 'SS',
    labelMn: 'SS · Домогт Эзэн',
    framePrimaryHex: '#FFD54F',
    frameSecondaryHex: '#FFF8E1',
    frameDarkHex: '#6D4C0D',
    shineColorHex: '#FFD54F',
    shineIntensity: 2.8,
    shineInterval: 2.0,
    shineSpeed: 2.6,
    cornerGemHex: '#EF4444',
    pullProbabilityPercent: 0.8,
  },
  S: {
    rarity: 'S',
    labelMn: 'S · Их Жанжин',
    framePrimaryHex: '#F59E0B',
    frameSecondaryHex: '#FDE68A',
    frameDarkHex: '#5B3708',
    shineColorHex: '#FBBF24',
    shineIntensity: 2.3,
    shineInterval: 2.0,
    shineSpeed: 2.4,
    cornerGemHex: '#3B82F6',
    pullProbabilityPercent: 3.2,
  },
  A: {
    rarity: 'A',
    labelMn: 'A · Баатарлаг Цэрэг',
    framePrimaryHex: '#A855F7',
    frameSecondaryHex: '#E9D5FF',
    frameDarkHex: '#3B0764',
    shineColorHex: '#E879F9',
    shineIntensity: 2.0,
    shineInterval: 2.2,
    shineSpeed: 2.2,
    cornerGemHex: '#A855F7',
    pullProbabilityPercent: 12.0,
  },
  B: {
    rarity: 'B',
    labelMn: 'B · Шилдэг Дайчин',
    framePrimaryHex: '#38BDF8',
    frameSecondaryHex: '#BAE6FD',
    frameDarkHex: '#0C4A6E',
    shineColorHex: '#7DD3FC',
    shineIntensity: 1.7,
    shineInterval: 2.5,
    shineSpeed: 2.0,
    cornerGemHex: '#0284C7',
    pullProbabilityPercent: 24.0,
  },
  C: {
    rarity: 'C',
    labelMn: 'C · Туршлагатай Цэрэг',
    framePrimaryHex: '#34D399',
    frameSecondaryHex: '#A7F3D0',
    frameDarkHex: '#064E3B',
    shineColorHex: '#6EE7B7',
    shineIntensity: 1.4,
    shineInterval: 3.0,
    shineSpeed: 1.8,
    cornerGemHex: '#10B981',
    pullProbabilityPercent: 30.0,
  },
  D: {
    rarity: 'D',
    labelMn: 'D · Шинэ Цэрэг',
    framePrimaryHex: '#94A3B8',
    frameSecondaryHex: '#E2E8F0',
    frameDarkHex: '#1E293B',
    shineColorHex: '#CBD5E1',
    shineIntensity: 1.1,
    shineInterval: 3.5,
    shineSpeed: 1.6,
    cornerGemHex: '#64748B',
    pullProbabilityPercent: 30.0,
  },
};

export const FACTION_META: Record<
  FactionId,
  {
    id: FactionId;
    nameMn: string;
    nameEn: string;
    colorHex: string;
    emblemCode: string;
    bonusDescMn: string;
  }
> = {
  STEPPE_EMPIRE: {
    id: 'STEPPE_EMPIRE',
    nameMn: 'Талын Морин Арми',
    nameEn: 'Steppe Khaganate',
    colorHex: '#F59E0B',
    emblemCode: 'TUG',
    bonusDescMn: 'Хурд (SPD) +12%, Эхний ээлжийн Rage +25',
  },
  CLASSICAL_LEGION: {
    id: 'CLASSICAL_LEGION',
    nameMn: 'Эртний Легион',
    nameEn: 'Classical Empire',
    colorHex: '#EF4444',
    emblemCode: 'SHIELD',
    bonusDescMn: 'Хамгаалалт (DEF) +15%, Бамбайн бат бөх +20%',
  },
  EASTERN_SHOGUNATE: {
    id: 'EASTERN_SHOGUNATE',
    nameMn: 'Дорнын Династи',
    nameEn: 'Eastern Dynasty',
    colorHex: '#EC4899',
    emblemCode: 'BLADE',
    bonusDescMn: 'Крит магадлал (CRIT) +10%, Крит хохирол +25%',
  },
  DESERT_SULTANATE: {
    id: 'DESERT_SULTANATE',
    nameMn: 'Элсэн Цөлийн Султант',
    nameEn: 'Crescent Sultanate',
    colorHex: '#38BDF8',
    emblemCode: 'CRESCENT',
    bonusDescMn: 'Довтолгоо (ATK) +12%, Дебафф эсэргүүцэл +15%',
  },
};

export const HERO_CLASS_META: Record<
  HeroClassId,
  {
    id: HeroClassId;
    nameMn: string;
    rowHintMn: string;
  }
> = {
  VANGUARD: {
    id: 'VANGUARD',
    nameMn: 'Тэргүүн Хуягт (Tank)',
    rowHintMn: '1-р эгнээ (Front Row)',
  },
  STRIKER: {
    id: 'STRIKER',
    nameMn: 'Гардан Довтлогч (DPS)',
    rowHintMn: '1–2-р эгнээ (Front/Mid)',
  },
  WARLORD: {
    id: 'WARLORD',
    nameMn: 'Жанжин Удирдагч (Bruiser)',
    rowHintMn: '2-р эгнээ (Center Row)',
  },
  MARKSMAN: {
    id: 'MARKSMAN',
    nameMn: 'Мэргэн Харваач (Ranged)',
    rowHintMn: '3-р эгнээ (Back Row)',
  },
  TACTICIAN: {
    id: 'TACTICIAN',
    nameMn: 'Стратегич Тактикч (Support)',
    rowHintMn: '3-р эгнээ (Back Row)',
  },
};

export const HISTORICAL_HERO_CARDS: HeroCardData[] = [
  {
    heroId: 'HERO_001_CHINGGIS_KHAN',
    nameMn: 'ЧИНГИС ХААН',
    nameEn: 'Chinggis Khan',
    titleMn: 'Их Монгол Улсын Эзэн Хаан',
    faction: 'STEPPE_EMPIRE',
    rarity: 'SS',
    heroClass: 'WARLORD',
    era: 'ERA_3_MEDIEVAL',
    level: 80,
    maxLevel: 100,
    starLevel: 6,
    awakeningTier: 5,
    portraitUrl: '/src/assets/images/hero_chinggis_khan_ss_1794897044412.jpg',
    preferredGridSlot: 4, // Center tile (Row 1, Col 1)
    baseStats: {
      hp: 18450,
      atk: 2680,
      def: 1420,
      spd: 148,
      critRate: 32,
      critDmg: 185,
    },
    basicSkill: {
      skillId: 'SK_001_BASIC',
      nameMn: 'Хар Сүлдийн Зарлиг',
      type: 'BASIC',
      rageCost: 0,
      cooldownTurns: 0,
      multiplierPercent: 135,
      targetPattern: 'COLUMN_PIERCE',
      targetGridMask: [true, false, false, true, false, false, true, false, false],
      descriptionMn: 'Дайсны 1 баганын 3 нүдийг нэвт цохиж ATK-ийн 135% хохирол учруулан өөртөө +30 Rage цуглуулна.',
    },
    ultimateSkill: {
      skillId: 'SK_001_ULT',
      nameMn: 'Тэнгэрийн Ташуур · Түмтийн Давшилт',
      type: 'ULTIMATE',
      rageCost: 100,
      cooldownTurns: 3,
      multiplierPercent: 260,
      targetPattern: 'ALL_3X3',
      targetGridMask: [true, true, true, true, true, true, true, true, true],
      descriptionMn: 'Дайсны 3×3 бүх нүдэнд ATK-ийн 260% тактикийн цохилт өгч, өөрийн багийн бүх баатрын SPD +20%, ATK +25%-иар 2 ээлж нэмнэ.',
    },
  },
  {
    heroId: 'HERO_002_ALEXANDER',
    nameMn: 'АЛЕКСАНДР МАКЕДОНСКИЙ',
    nameEn: 'Alexander the Great',
    titleMn: 'Македоны Фалангийн Хаан',
    faction: 'CLASSICAL_LEGION',
    rarity: 'S',
    heroClass: 'VANGUARD',
    era: 'ERA_2_CLASSICAL',
    level: 70,
    maxLevel: 90,
    starLevel: 5,
    awakeningTier: 4,
    portraitUrl: '/src/assets/images/hero_alexander_s_1794897045938.jpg',
    preferredGridSlot: 1, // Front-Center (Row 0, Col 1)
    baseStats: {
      hp: 21200,
      atk: 1980,
      def: 1890,
      spd: 126,
      critRate: 22,
      critDmg: 160,
    },
    basicSkill: {
      skillId: 'SK_002_BASIC',
      nameMn: 'Сарисса Жадны Түрэлт',
      type: 'BASIC',
      rageCost: 0,
      cooldownTurns: 0,
      multiplierPercent: 120,
      targetPattern: 'SINGLE_FRONT',
      targetGridMask: [false, true, false, false, false, false, false, false, false],
      descriptionMn: 'Урд эгнээний байнд 120% хохирол учруулж, өөрийн Max HP-ийн 12%-тай тэнцэх Shield авна.',
    },
    ultimateSkill: {
      skillId: 'SK_002_ULT',
      nameMn: 'Гетайройн Хуягт Хана',
      type: 'ULTIMATE',
      rageCost: 100,
      cooldownTurns: 3,
      multiplierPercent: 210,
      targetPattern: 'ROW_FRONT',
      targetGridMask: [true, true, true, false, false, false, false, false, false],
      descriptionMn: 'Дайсны урд эгнээний 3 нүдэнд 210% хохирол өгч, багийн урд эгнээнд DEF +35% бамбай 2 ээлж үүсгэнэ.',
    },
  },
  {
    heroId: 'HERO_003_SALADIN',
    nameMn: 'САЛАДИН СУЛТАН',
    nameEn: 'Sultan Saladin',
    titleMn: 'Дамаскийн Цэцэн Стратегич',
    faction: 'DESERT_SULTANATE',
    rarity: 'S',
    heroClass: 'TACTICIAN',
    era: 'ERA_3_MEDIEVAL',
    level: 75,
    maxLevel: 90,
    starLevel: 5,
    awakeningTier: 4,
    portraitUrl: '/src/assets/images/hero_saladin_s_1794897048724.jpg',
    preferredGridSlot: 7, // Back-Center (Row 2, Col 1)
    baseStats: {
      hp: 15900,
      atk: 2340,
      def: 1380,
      spd: 142,
      critRate: 28,
      critDmg: 170,
    },
    basicSkill: {
      skillId: 'SK_003_BASIC',
      nameMn: 'Дамаск Илдний Зүсэлт',
      type: 'BASIC',
      rageCost: 0,
      cooldownTurns: 0,
      multiplierPercent: 125,
      targetPattern: 'SINGLE_FRONT',
      targetGridMask: [false, true, false, false, false, false, false, false, false],
      descriptionMn: 'Нэг байнд 125% хохирол өгч, ATK-ийг 15%-иар 1 ээлж бууруулна.',
    },
    ultimateSkill: {
      skillId: 'SK_003_ULT',
      nameMn: 'Хаттины Элсэн Шуурга',
      type: 'ULTIMATE',
      rageCost: 100,
      cooldownTurns: 3,
      multiplierPercent: 225,
      targetPattern: 'CROSS_5_TILE',
      targetGridMask: [false, true, false, true, true, true, false, true, false],
      descriptionMn: 'Нэмэх (+) хэлбэрийн 5 нүдэнд 225% хохирол учруулж, дайсны Rage-ийг 25-аар хасна.',
    },
  },
  {
    heroId: 'HERO_004_TOMOE_GOZEN',
    nameMn: 'ТОМОЭ ГОЗЭН',
    nameEn: 'Tomoe Gozen',
    titleMn: 'Нагинатагийн Сүүдэр Жанжин',
    faction: 'EASTERN_SHOGUNATE',
    rarity: 'A',
    heroClass: 'STRIKER',
    era: 'ERA_3_MEDIEVAL',
    level: 65,
    maxLevel: 80,
    starLevel: 4,
    awakeningTier: 3,
    portraitUrl: '/src/assets/images/hero_tomoe_gozen_a_1794897047352.jpg',
    preferredGridSlot: 2, // Front-Right (Row 0, Col 2)
    baseStats: {
      hp: 14200,
      atk: 2490,
      def: 1120,
      spd: 151,
      critRate: 42,
      critDmg: 205,
    },
    basicSkill: {
      skillId: 'SK_004_BASIC',
      nameMn: 'Цахилгаан Нагината',
      type: 'BASIC',
      rageCost: 0,
      cooldownTurns: 0,
      multiplierPercent: 140,
      targetPattern: 'SINGLE_FRONT',
      targetGridMask: [false, false, true, false, false, false, false, false, false],
      descriptionMn: 'Нэг байнд 140% өндөр Крит магадлалтай цохилт өгнө.',
    },
    ultimateSkill: {
      skillId: 'SK_004_ULT',
      nameMn: 'Авазугийн Цуст Эргүүлэг',
      type: 'ULTIMATE',
      rageCost: 100,
      cooldownTurns: 3,
      multiplierPercent: 285,
      targetPattern: 'COLUMN_PIERCE',
      targetGridMask: [false, false, true, false, false, true, false, false, true],
      descriptionMn: 'Баруун баганын 3 нүдийг сэтлэн 285% хохирол учруулж, 2 ээлжийн турш Bleed (цус алдалт) үүсгэнэ.',
    },
  },
];
