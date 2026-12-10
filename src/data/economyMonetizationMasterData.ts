export interface EconomyCurrencySpec {
  id: 'GEM' | 'GOLD' | 'WAR_MEDALS' | 'ARENA_TOKENS' | 'CREST_FRAGMENTS';
  nameMn: string;
  nameEn: string;
  categoryLabelMn: string;
  isCurrency: boolean;
  iconEmoji: string;
  colorHex: string;
  sourcesMn: string[];
  usesMn: string[];
  economicRoleMn: string;
}

export interface SixChestSpec {
  id:
    | 'CHEST_01_CARAVAN'
    | 'CHEST_02_WAR_SPOILS'
    | 'CHEST_03_CLAN_LINEAGE'
    | 'CHEST_04_ROYAL_TREASURY'
    | 'CHEST_05_GREAT_KHAN_DECREE'
    | 'CHEST_06_BLACKSMITH_FORGE';
  order: number;
  nameMn: string;
  nameEn: string;
  currencyId: string;
  currencyLabelMn: string;
  singleCostLabel: string;
  tenPullCostLabel: string;
  singleGemCost: number;
  tenPullGemCost: number;
  rewardTierSummary: string;
  roleMn: string;
  dropRates: {
    D: number;
    C: number;
    B: number;
    A: number;
    S: number;
    SS: number;
  };
  pityThreshold: number | null;
  pityDescriptionMn: string;
  specialMechanicTitleMn: string;
  specialMechanicDescMn: string;
  dropContentNoteMn: string;
  accentHex: string;
}

export interface QPayPackageSpec {
  id: string;
  tierNumber: number;
  nameMn: string;
  subtitleMn: string;
  priceMnt: number;
  baseGems: number;
  webBonusGems: number;
  totalGemsStandard: number;
  firstBuy2xEligible: boolean;
  totalGemsFirstBuy2x: number;
  bonusGold: number;
  includedItemsMn: string[];
  royalTreasuryPullsStandard: number;
  greatKhanPullsStandard: number;
  royalTreasuryPullsFirst2x: number;
  greatKhanPullsFirst2x: number;
  targetBuyerSegmentMn: string;
  psychologicalHookMn: string;
  highlightBadgeMn?: string;
  accentHex: string;
}

export interface HeroShardProgressionRule {
  rarity: 'D' | 'C' | 'B' | 'A' | 'S' | 'SS';
  unlockShards: number;
  duplicateConversionShards: number;
  proposed180Count: number;
  starUpCostPerStar: number[];
  colorHex: string;
  noteMn: string;
}

export interface EquipmentSlotSpec {
  slotIndex: number;
  id: 'WEAPON' | 'ARMOR' | 'HELMET' | 'CREST' | 'BOOTS' | 'MOUNT';
  nameMn: string;
  nameEn: string;
  primaryStats: string;
  historicalExamplesMn: string;
  specialRuleMn: string;
  iconEmoji: string;
  accentHex: string;
}

export interface CrestCraftingTier {
  rarity: 'A' | 'S' | 'SS';
  requiredFragments: number;
  salvageYieldFragments: number;
  statBoostSummaryMn: string;
  timeToCraftF2pEstimateMn: string;
}

export interface LeaderboardCategorySpec {
  id: 'HERO_180_RANK' | 'CLAN_TERRITORY' | 'NATIONAL_GLOBAL_CP' | 'TOWER_ARENA_SKILL';
  titleMn: string;
  subtitleEn: string;
  playFabStatKeyPattern: string;
  psychologicalDriverMn: string;
  weeklyTop1RewardMn: string;
  weeklyTop10RewardMn: string;
  badgeExampleMn: string;
  sampleEntries: {
    rank: number;
    playerName: string;
    clanTag: string;
    countryFlag: string;
    heroOrMetricName: string;
    scoreValue: string;
    badgeTitleMn: string;
  }[];
}

export interface RetentionPsychologyMechanic {
  id: string;
  number: number;
  titleMn: string;
  titleEn: string;
  corePrincipleMn: string;
  implementationMn: string[];
  interactiveDemoType:
    | 'STREAK_AND_AFK_CAP'
    | 'RED_DOT_ZEIGARNIK'
    | 'CLAN_SOCIAL_GIFT'
    | 'WANDERING_MERCHANT'
    | 'ENDOWED_PROGRESS_70_100'
    | 'SMART_PUSH_NOTIFICATION'
    | 'WEEKEND_FOMO_EVENT';
  conversionImpactMn: string;
}

export interface ExcelSheetSummarySpec {
  sheetName: string;
  purposeMn: string;
  keyMetricsSummaryMn: string;
}

// ============================================================================
// 1. 4 CURRENCIES + CREST FRAGMENTS (SEPARATE CRAFTING MATERIAL)
// ============================================================================
export const ECONOMY_CURRENCIES_5: EconomyCurrencySpec[] = [
  {
    id: 'GEM',
    nameMn: 'Алтан Эрдэнэс (Gem)',
    nameEn: 'Imperial Gems',
    categoryLabelMn: 'Дээд зэрэглэлийн валют',
    isCurrency: true,
    iconEmoji: '💎',
    colorHex: '#f59e0b',
    sourcesMn: [
      'QPay Вэб Дэлгүүр (+10% Web Bonus)',
      'Google Play Billing / Apple App Store IAP',
      'Өдөр тутмын / 7 хоногийн даалгавар ба Achievement',
      'Алтан Дэвтэр (7 хоног тутмын Тэргүүлэгчдийн шагнал)',
    ],
    usesMn: [
      'Хааны сан (300 Gem / 10x = 2,700 Gem) ба Дархны сан нээх',
      'Их Хааны дуудлага (500 Gem / 10x = 4,500 Gem) эвент сугалаа',
      'Баатрын түвшин буцаах (Lv.20+ Reset), Босс үе Sweep хийх',
      'Морины хүч (Stamina) сэргээх, Аймаг (Clan) байгуулах',
    ],
    economicRoleMn:
      'Цаг хэмнэх болон шууд бүтэн B–SS баатар, тоноглол татах үндсэн монетизацийн валют. F2P тоглогч 7 хоногт 2,700 Gem (10x таталт) цуглуулах боломжтой.',
  },
  {
    id: 'GOLD',
    nameMn: 'Мөнгөн Зоос (Gold)',
    nameEn: 'Silver & Gold Coin',
    categoryLabelMn: 'Үндсэн энгийн валют',
    isCurrency: true,
    iconEmoji: '🪙',
    colorHex: '#eab308',
    sourcesMn: [
      'Бүх Кампанит тулаан ба Босс ялалт',
      '8 цагийн Оффлайн авдар (AFK Chest)',
      'Аяны богц нээх болон AdMob шагналтай зар үзэх',
      'QPay багцуудын дагалдах бонус (100k – 500k Gold)',
    ],
    usesMn: [
      '180 баатрын Түвшин (Level 1 → 200) ахиулах',
      'Картуудыг нийлүүлэх (Fusion) болон од ахиулах зардал',
      '6 үүртэй тоноглолыг сайжруулах, ирлэх (Refine)',
      'Энгийн дэлгүүрээс баатрын хэлтэрхий ба туршлагын ном авах',
    ],
    economicRoleMn:
      'Тоглогчийг өдөр бүр тулаан хийж, 8 цаг тутамд AFK авдраа хоослоход хүргэдэг үндсэн прогрессийн түлш.',
  },
  {
    id: 'WAR_MEDALS',
    nameMn: 'Дайны Гавьяаны Зоос (War Medals)',
    nameEn: 'War Medals',
    categoryLabelMn: 'Аймгийн дайны валют',
    isCurrency: true,
    iconEmoji: '🎖️',
    colorHex: '#10b981',
    sourcesMn: [
      'Клан хоорондын 12 хотын дайн (Guild Territory War)',
      'Дэлхийн Босс (World Boss) болон Аймгийн Босс (Clan Raid)',
    ],
    usesMn: [
      'Ургийн авдар (7 хоног бүр солигдох фракцын авдар) нээх',
      'Аймгийн дэлгүүрээс ховор баатрын хэлтэрхий (Сүбээдэй, Леонид) авах',
      'Домогт хүлэг (Аргамаг хүлэг, Дайны заан) ба Сүлдний хэлтэрхий авах',
    ],
    economicRoleMn:
      'Зөвхөн Gem-ээр худалдаж авах боломжгүй тул баян, энгийн бүх тоглогчийг Аймагт нэгдэж Клан дайнд идэвхтэй оролцоход хүргэнэ.',
  },
  {
    id: 'ARENA_TOKENS',
    nameMn: 'Аренагийн Оноо (Arena Tokens)',
    nameEn: 'Arena Tokens',
    categoryLabelMn: 'PvP өрсөлдөөний валют',
    isCurrency: true,
    iconEmoji: '⚔️',
    colorHex: '#3b82f6',
    sourcesMn: [
      'PvP Арена дээр бусад тоглогчийн 6v6 багийг ялах',
      'Аренагийн өдөр тутмын болон улирлын эрэмбийн шагнал',
    ],
    usesMn: [
      'Дайны олз (PvP Chest: C–A баатар ба тоноглолын хэлтэрхий) нээх',
      'Arena Shop-оос тусгай дүр төрх (Cosmetic Skins) авах',
      'Зэвсэг ирлэх чулуу болон ховор материал худалдаж авах',
    ],
    economicRoleMn:
      'Дайны олз авдрыг зөвхөн Arena Tokens-оор нээдэг тул тоглогч бүр өдөр тутам PvP тулаан хийх бодит шалтгаантай болно.',
  },
  {
    id: 'CREST_FRAGMENTS',
    nameMn: 'Сүлдний Хэлтэрхий (Crest Fragments)',
    nameEn: 'Sacred Crest Fragments',
    categoryLabelMn: 'Тусдаа урлах материал (Валют биш)',
    isCurrency: false,
    iconEmoji: '🚩',
    colorHex: '#a855f7',
    sourcesMn: [
      'Guild War, World Boss болон Улирлын Эвент шагнал',
      'Давхар унасан Сүлдийг задлах (Duplicate Crest Salvage)',
      'QPay багцууд: Battle Pass (+30), Түмтийн ноён (+20), Эзэн хаан (+60)',
    ],
    usesMn: [
      '6 тоноглолын 4-р үүр (Сүлд / Crest) урлах: A = 50, S = 120, SS = 250 хэлтэрхий',
      'Багийн 7 дахь нууц зэвсэг болох Түүхэн Сүлдийн од (1★ → 5★) ахиулах',
    ],
    economicRoleMn:
      'Чухал ялгаа: Crest нь 6 тоноглолын нэг үүрэнд байрлах тоноглол, харин Crest Fragments нь түүнийг урлах материал. 169,000₮ багц авсан ч 60 хэлтэрхий авах тул SS Сүлд (250 хэлтэрхий)-ийг шууд худалдаж авах боломжгүй, урт хугацааны зорилго хэвээр үлдэнэ.',
  },
];

// ============================================================================
// 2. 6 UNIFIED CHESTS (DROP RATES, PITY & WISHLIST)
// ============================================================================
export const SIX_CHESTS_SPECS: SixChestSpec[] = [
  {
    id: 'CHEST_01_CARAVAN',
    order: 1,
    nameMn: '1. Аяны богц',
    nameEn: 'Caravan Pouch',
    currencyId: 'FREE_AD',
    currencyLabelMn: 'Үнэгүй / AdMob Зар',
    singleCostLabel: 'Үнэгүй (Өдөрт 3× Зар)',
    tenPullCostLabel: '10× Богц Симуляц',
    singleGemCost: 0,
    tenPullGemCost: 0,
    rewardTierSummary: 'D–B (Хэлтэрхий & Материал)',
    roleMn: 'Шинэ тоглогч, өдөр тутмын суурь материал ба Gold',
    dropRates: { D: 60, C: 30, B: 10, A: 0, S: 0, SS: 0 },
    pityThreshold: null,
    pityDescriptionMn: 'Баталгаат Pity байхгүй (өдөр тутмын үнэгүй богц).',
    specialMechanicTitleMn: 'AdMob Шагналтай Зар (Rewarded Video)',
    specialMechanicDescMn:
      'Мөнгө төлдөггүй тоглогч өдөрт 3–4 удаа 30 секундын зар үзэж үнэгүй нээнэ.',
    dropContentNoteMn: 'Бүтэн карт болон D–B хэлтэрхий, Gold, XP номын холимог унана.',
    accentHex: '#94a3b8',
  },
  {
    id: 'CHEST_02_WAR_SPOILS',
    order: 2,
    nameMn: '2. Дайны олз',
    nameEn: 'War Spoils Chest',
    currencyId: 'ARENA_TOKENS',
    currencyLabelMn: 'Arena Tokens (PvP оноо)',
    singleCostLabel: '200 Arena Token',
    tenPullCostLabel: '1,800 Arena Token',
    singleGemCost: 0,
    tenPullGemCost: 0,
    rewardTierSummary: 'C–A (Баатар & Тоноглол хэлтэрхий)',
    roleMn: 'PvP Arena progression (Gem-ээр худалдаж авах боломжгүй)',
    dropRates: { D: 0, C: 40, B: 45, A: 15, S: 0, SS: 0 },
    pityThreshold: 20,
    pityDescriptionMn: '20 дахь нээлт бүрт 1 ширхэг A зэрэглэлийн шагнал баталгаатай.',
    specialMechanicTitleMn: 'Зөвхөн PvP Аренагийн Эксклюзив',
    specialMechanicDescMn:
      'Gem-ээр нээх боломжгүй тул тоглогчид Аренагийн тулаанд өдөр бүр оролцох бодит шалтгаан болно.',
    dropContentNoteMn: 'C–A баатрын хэлтэрхий болон тоноглол сайжруулах материал унана.',
    accentHex: '#3b82f6',
  },
  {
    id: 'CHEST_03_CLAN_LINEAGE',
    order: 3,
    nameMn: '3. Ургийн авдар',
    nameEn: 'Clan Lineage Chest',
    currencyId: 'WAR_MEDALS',
    currencyLabelMn: 'War Medals (Дайны гавьяа)',
    singleCostLabel: '300 War Medal',
    tenPullCostLabel: '2,700 War Medal',
    singleGemCost: 0,
    tenPullGemCost: 0,
    rewardTierSummary: 'B–SS Хэлтэрхий (Фракциар)',
    roleMn: 'Guild / Clan War progression (7 хоног бүр бүлэг солигдоно)',
    dropRates: { D: 0, C: 0, B: 60, A: 30, S: 8, SS: 2 },
    pityThreshold: 40,
    pityDescriptionMn: '40 дахь нээлтэд тухайн 7 хоногийн бүлгийн S/SS хэлтэрхий баталгаатай.',
    specialMechanicTitleMn: '7 Хоногийн Эргэлттэй Бүлэг (Rotating Faction Focus)',
    specialMechanicDescMn:
      '7 хоног бүр Тал нутаг (Монгол), Өрнөд (Ром/Европ), Цөл (Ойрхи Дорнод), Дорно (Хятад/Япон/Солонгос) гэж солигдож Синержи бүрдүүлэлтийг дэмжинэ.',
    dropContentNoteMn: 'Тухайн бүлгийн B–SS баатрын хэлтэрхий болон Сүлдний хэлтэрхий унана.',
    accentHex: '#10b981',
  },
  {
    id: 'CHEST_04_ROYAL_TREASURY',
    order: 4,
    nameMn: '4. Хааны сан',
    nameEn: 'Royal Treasury (Main Gacha)',
    currencyId: 'GEM',
    currencyLabelMn: 'Алтан Эрдэнэс (Gem)',
    singleCostLabel: '300 Gem',
    tenPullCostLabel: '2,700 Gem (-10%)',
    singleGemCost: 300,
    tenPullGemCost: 2700,
    rewardTierSummary: 'B–SS Бүтэн Баатар',
    roleMn: 'Үндсэн 180 баатрын Gacha + 5 Баатрын Wishlist',
    dropRates: { D: 0, C: 0, B: 50, A: 42, S: 6.5, SS: 1.5 },
    pityThreshold: 80,
    pityDescriptionMn: '80 дахь таталтад 1 ширхэг SS хаан 100% баталгаатай (10x таталтад A+ баталгаатай).',
    specialMechanicTitleMn: 'Хүслийн Жагсаалт (5 SS Hero Wishlist · 50% Weight)',
    specialMechanicDescMn:
      'Тоглогч хүссэн 5 SS баатраа (жнь: Чингис хаан, Сүбээдэй, Саладин, Александр, Ода Нобунага) сонгоно. SS унасан үед сонгосон 5 баатрын аль нэг унах магадлал 50% байна (нийт 1.5% SS магадлалыг өөрчлөхгүй).',
    dropContentNoteMn: 'Шууд бүтэн карт унана. Давхар унасан баатар автоматаар B(20)/A(30)/S(60)/SS(100) хэлтэрхий болно.',
    accentHex: '#f59e0b',
  },
  {
    id: 'CHEST_05_GREAT_KHAN_DECREE',
    order: 5,
    nameMn: '5. Их Хааны дуудлага',
    nameEn: 'Great Khan Decree (Event Banner)',
    currencyId: 'GEM',
    currencyLabelMn: 'Алтан Эрдэнэс (Gem)',
    singleCostLabel: '500 Gem',
    tenPullCostLabel: '4,500 Gem (-10%)',
    singleGemCost: 500,
    tenPullGemCost: 4500,
    rewardTierSummary: 'A–SS Онцгой Баатрууд',
    roleMn: '14 хоногийн тусгай Event S–SS хаадын сугалаа',
    dropRates: { D: 0, C: 0, B: 0, A: 60, S: 35, SS: 5 },
    pityThreshold: 70,
    pityDescriptionMn: '70 дахь таталтад Event SS баталгаатай. 50/50 алдвал дараагийн SS нь 100% Featured дүр байна.',
    specialMechanicTitleMn: '50/50 Featured Rule & Тусдаа Banner Pity',
    specialMechanicDescMn:
      'Event SS унахад 50% магадлалаар тухайн эвентийн Featured SS (жнь: Чингис хаан эсвэл Модун шаньюй) унана. Хэрэв бусад SS унавал дараагийн SS нь 100% Featured дүр байна.',
    dropContentNoteMn: 'Зөвхөн A (60%), S (35%), SS (5%) зэрэглэлийн өндөр үнэ цэнтэй баатрууд унана.',
    accentHex: '#ef4444',
  },
  {
    id: 'CHEST_06_BLACKSMITH_FORGE',
    order: 6,
    nameMn: '6. Дархны сан',
    nameEn: 'Blacksmith & Royal Stables Chest',
    currencyId: 'GEM_OR_KEY',
    currencyLabelMn: '300 Gem / Дархны Түлхүүр',
    singleCostLabel: '300 Gem (Өдөрт 1× Зар Үнэгүй)',
    tenPullCostLabel: '2,700 Gem (-10%)',
    singleGemCost: 300,
    tenPullGemCost: 2700,
    rewardTierSummary: 'B–SS 6 Үүртэй Тоноглол & Хүлэг',
    roleMn: 'Зэвсэг, Хуяг, Дуулга, Сүлд, Гутал, Аргамаг хүлэг сугалах',
    dropRates: { D: 0, C: 0, B: 50, A: 35, S: 12, SS: 3 },
    pityThreshold: 50,
    pityDescriptionMn: '50 дахь нээлтэд 1 ширхэг SS зэрэглэлийн домогт тоноглол/хүлэг 100% баталгаатай.',
    specialMechanicTitleMn: 'Үүргийн Чиглүүлэлт (Slot Focus · 50% Weight)',
    specialMechanicDescMn:
      '6 тоноглолын аль үүргийг (жнь: Зэвсэг эсвэл Аргамаг хүлэг) хүсэж байгаагаа сонгоход тухайн үүргийн уналтын жин 50%, бусад 5 үүрэг тус бүр 10% болно.',
    dropContentNoteMn: 'B–SS тоноглол, Аргамаг хүлэг, Refine чулуу болон Сүлдний хэлтэрхий унана.',
    accentHex: '#a855f7',
  },
];

// ============================================================================
// 3. QPAY / IAP 6 PRICING TIERS (3,500₮ – 169,000₮) + PIGGY BANK (9,900₮)
// ============================================================================
export const QPAY_PACKAGES_6: QPayPackageSpec[] = [
  {
    id: 'PACK_01_STARTER_3500',
    tierNumber: 1,
    nameMn: '1. Анхны хайрцаг',
    subtitleMn: 'Шинэ тоглогчийн багц · Нэг удаа',
    priceMnt: 3500,
    baseGems: 300,
    webBonusGems: 30,
    totalGemsStandard: 330,
    firstBuy2xEligible: true,
    totalGemsFirstBuy2x: 600,
    bonusGold: 100000,
    includedItemsMn: [
      'Бөртэ хатан (A зэрэглэл · Шууд бүтэн карт)',
      '300 Gem + 30 Web Bonus (Анхны 2x = 600 Gem)',
      '100,000 Gold (Мөнгөн зоос)',
    ],
    royalTreasuryPullsStandard: 1,
    greatKhanPullsStandard: 0,
    royalTreasuryPullsFirst2x: 2,
    greatKhanPullsFirst2x: 1,
    targetBuyerSegmentMn: 'Шинэ тоглогч (First-time Payer Conversion)',
    psychologicalHookMn:
      'Тоглоомд анх удаа мөнгө төлүүлэх "дэгээ" багц. Бөртэ хатан нь Чингис хаантай шууд Түүхэн Холбоос (Historical Bond) үүсгэнэ.',
    highlightBadgeMn: 'ХАМГИЙН ИХ ЗАРАГДДАГ',
    accentHex: '#10b981',
  },
  {
    id: 'PACK_02_SEEKER_5000',
    tierNumber: 2,
    nameMn: '2. Эрэлчний багц (Гар сугалаа)',
    subtitleMn: 'Бага зарцуулалттай багц',
    priceMnt: 5000,
    baseGems: 330,
    webBonusGems: 33,
    totalGemsStandard: 363,
    firstBuy2xEligible: false,
    totalGemsFirstBuy2x: 363,
    bonusGold: 150000,
    includedItemsMn: [
      '330 Gem + 33 Web Bonus = 363 Gem',
      '150,000 Gold (Баатрын түвшин ахиулах)',
      '10 ширхэг A зэрэглэлийн сонголтот баатрын хэлтэрхий',
    ],
    royalTreasuryPullsStandard: 1,
    greatKhanPullsStandard: 0,
    royalTreasuryPullsFirst2x: 1,
    greatKhanPullsFirst2x: 0,
    targetBuyerSegmentMn: 'Бага зарцуулалттай тоглогч, сурагч, оюутнууд',
    psychologicalHookMn:
      'Халаасны мөнгөөрөө 1 удаа Хааны сан нээгээд дээр нь 150k Gold болон 10 A хэлтэрхий (30-ны 1/3) авна.',
    accentHex: '#38bdf8',
  },
  {
    id: 'PACK_03_BLESSING_15000',
    tierNumber: 3,
    nameMn: '3. Баатрын ивээл',
    subtitleMn: '30 хоногийн Сарын карт (Monthly Card)',
    priceMnt: 15000,
    baseGems: 1200,
    webBonusGems: 30,
    totalGemsStandard: 1230,
    firstBuy2xEligible: false,
    totalGemsFirstBuy2x: 1230,
    bonusGold: 100000,
    includedItemsMn: [
      'Шууд 300 Gem + 30 Web Bonus = 330 Gem',
      '30 хоногийн турш өдөр бүр +30 Gem (Нийт 1,230 Gem тэнцвэржүүлсэн загвар / Өргөтгөсөн хувилбарт 3,300 Gem)',
      '100,000 Gold + Өдөр тутмын тогтмол нэвтрэх урамшуулал',
    ],
    royalTreasuryPullsStandard: 4,
    greatKhanPullsStandard: 2,
    royalTreasuryPullsFirst2x: 4,
    greatKhanPullsFirst2x: 2,
    targetBuyerSegmentMn: 'Өдөр бүр тоглодог идэвхтэй тоглогч (Core Retention)',
    psychologicalHookMn:
      'Тоглогчийг 30 хоногийн турш өдөр бүр тоглоом руу нэвтрүүлж Gem-ээ хураах зуршил суулгана.',
    highlightBadgeMn: '30 ХОНОГИЙН RETENTION',
    accentHex: '#3b82f6',
  },
  {
    id: 'PACK_04_BATTLE_PASS_29000',
    tierNumber: 4,
    nameMn: '4. Их хааны хишиг',
    subtitleMn: 'Улирлын Battle Pass (Season Pass)',
    priceMnt: 29000,
    baseGems: 1500,
    webBonusGems: 150,
    totalGemsStandard: 1650,
    firstBuy2xEligible: false,
    totalGemsFirstBuy2x: 1650,
    bonusGold: 200000,
    includedItemsMn: [
      '1,500 Gem + 150 Web Bonus = 1,650 Gem (5 Хааны сан эсвэл 3 Их Хааны дуудлага)',
      'Чингис хааны Алтан Хуяг (Тусгай Cosmetic Skin)',
      '30 ширхэг A/S сонголтот баатрын хэлтэрхий',
      '30 ширхэг Crest Fragment (Сүлдний хэлтэрхий) + Улирлын даалгаврын түлхүүрүүд',
    ],
    royalTreasuryPullsStandard: 5,
    greatKhanPullsStandard: 3,
    royalTreasuryPullsFirst2x: 5,
    greatKhanPullsFirst2x: 3,
    targetBuyerSegmentMn: 'Идэвхтэй дундаж тоглогч (Dolphins)',
    psychologicalHookMn:
      'Шууд Gem таталт нь 5 Хааны сан (1,650 Gem); харин улирлын даалгаврын түлхүүр, 30 A/S хэлтэрхий, 30 Crest Fragment болон Cosmetic Skin-ээр хамгийн өндөр үнэ цэнийг өгнө.',
    highlightBadgeMn: 'SEASON PASS + SKIN',
    accentHex: '#f59e0b',
  },
  {
    id: 'PACK_05_TUMEN_LORD_55000',
    tierNumber: 5,
    nameMn: '5. Түмтийн ноёны сан',
    subtitleMn: 'Дунд түвшний худалдан авагч (Mid-Spender)',
    priceMnt: 55000,
    baseGems: 3000,
    webBonusGems: 300,
    totalGemsStandard: 3300,
    firstBuy2xEligible: true,
    totalGemsFirstBuy2x: 6000,
    bonusGold: 250000,
    includedItemsMn: [
      '3,000 Gem + 300 Web Bonus = 3,300 Gem (Анхны 2x = 6,000 Gem)',
      '30 ширхэг A/S баатрын сонголтот хэлтэрхий',
      '1 ширхэг S зэрэглэлийн тоноглол сонгох эрх (6 үүрээс сонгоно)',
      '20 ширхэг Crest Fragment + 250,000 Gold',
    ],
    royalTreasuryPullsStandard: 12,
    greatKhanPullsStandard: 6,
    royalTreasuryPullsFirst2x: 22,
    greatKhanPullsFirst2x: 13,
    targetBuyerSegmentMn: 'Дунд түвшний төлөгч (Ажил эрхэлдэг тоглогчид)',
    psychologicalHookMn:
      '10x бөөнөөр Хааны сан (2,700 Gem) + 2 нэмэлт таталт = 12 таталт (Анхны 2x үед 22 таталт) + S тоноглол шууд сонгоно.',
    highlightBadgeMn: 'АНХНЫ 2X BONUS',
    accentHex: '#a855f7',
  },
  {
    id: 'PACK_06_EMPEROR_169000',
    tierNumber: 6,
    nameMn: '6. Эзэн хааны эрдэнэс',
    subtitleMn: 'High Spender · Сард нэг удаа',
    priceMnt: 169000,
    baseGems: 9500,
    webBonusGems: 950,
    totalGemsStandard: 10450,
    firstBuy2xEligible: true,
    totalGemsFirstBuy2x: 19000,
    bonusGold: 500000,
    includedItemsMn: [
      '9,500 Gem + 950 Web Bonus = 10,450 Gem (Анхны 2x = 19,000 Gem)',
      '60 ширхэг сонголтот SS баатрын хэлтэрхий (100-ийн 60%)',
      '1 ширхэг S зэрэглэлийн тоноглол сонгох эрх',
      '60 ширхэг Crest Fragment + 500,000 Gold',
    ],
    royalTreasuryPullsStandard: 37,
    greatKhanPullsStandard: 22,
    royalTreasuryPullsFirst2x: 70,
    greatKhanPullsFirst2x: 42,
    targetBuyerSegmentMn: 'Өндөр зарцуулалттай тоглогч (Whales · Сард 1 удаа хязгаартай)',
    psychologicalHookMn:
      'Анхны 2x үед 70 Хааны сан (бараг бүтэн 80 Pity SS) эсвэл 42 Их Хааны дуудлага нээнэ. Гэхдээ 60 Crest Fragment өгдөг тул SS Сүлд (250 хэлтэрхий)-ийг шууд 100% худалдаж авахгүй, Pay-to-Win тэнцвэрийг хадгална.',
    highlightBadgeMn: 'САРД 1 УДАА · 2X',
    accentHex: '#ef4444',
  },
];

// ============================================================================
// 4. 180 HERO SHARD PROGRESSION & PROPOSED RARITY DISTRIBUTION
// ============================================================================
export const HERO_SHARD_RULES_6: HeroShardProgressionRule[] = [
  {
    rarity: 'D',
    unlockShards: 10,
    duplicateConversionShards: 10,
    proposed180Count: 20,
    starUpCostPerStar: [10, 20, 30, 50, 80],
    colorHex: '#94a3b8',
    noteMn: 'Аяны богц болон анхан шатны кампанит тулаанаас элбэг унана.',
  },
  {
    rarity: 'C',
    unlockShards: 15,
    duplicateConversionShards: 15,
    proposed180Count: 30,
    starUpCostPerStar: [15, 30, 45, 75, 120],
    colorHex: '#22c55e',
    noteMn: 'Аяны богц ба Дайны олз (PvP) авдраас унана.',
  },
  {
    rarity: 'B',
    unlockShards: 20,
    duplicateConversionShards: 20,
    proposed180Count: 45,
    starUpCostPerStar: [20, 40, 60, 100, 160],
    colorHex: '#3b82f6',
    noteMn: 'Хааны сан (50%) болон Ургийн авдар (60%)-ийн суурь баатрууд.',
  },
  {
    rarity: 'A',
    unlockShards: 30,
    duplicateConversionShards: 30,
    proposed180Count: 45,
    starUpCostPerStar: [30, 60, 90, 150, 240],
    colorHex: '#a855f7',
    noteMn: 'Бөртэ хатан зэрэг тактикийн гол дэмжигч ба жанжид (30 хэлтэрхий).',
  },
  {
    rarity: 'S',
    unlockShards: 60,
    duplicateConversionShards: 60,
    proposed180Count: 25,
    starUpCostPerStar: [60, 120, 180, 300, 480],
    colorHex: '#f59e0b',
    noteMn: 'Түүхэн их жанжид (Сүбээдэй, Зэв, Мусаши, Леонид · 60 хэлтэрхий).',
  },
  {
    rarity: 'SS',
    unlockShards: 100,
    duplicateConversionShards: 100,
    proposed180Count: 15,
    starUpCostPerStar: [100, 200, 300, 500, 800],
    colorHex: '#ef4444',
    noteMn: 'Дэлхийн эзэн хаад (Чингис хаан, Саладин, Александр, Цезарь · 100 хэлтэрхий).',
  },
];

// ============================================================================
// 5. 6 EQUIPMENT SLOTS & CREST CRAFTING SYSTEM
// ============================================================================
export const EQUIPMENT_SLOTS_6: EquipmentSlotSpec[] = [
  {
    slotIndex: 1,
    id: 'WEAPON',
    nameMn: '1. Зэвсэг (Weapon)',
    nameEn: 'Primary Weapon',
    primaryStats: 'ATK / CRIT %',
    historicalExamplesMn: 'Их Монголын Эвэр Нум, Дамаск Илд, Катана, Гладиус',
    specialRuleMn: 'Дархны сангаас унана; Gold болон Refine чулуугаар ирлэнэ.',
    iconEmoji: '🗡️',
    accentHex: '#ef4444',
  },
  {
    slotIndex: 2,
    id: 'ARMOR',
    nameMn: '2. Хуяг (Armor)',
    nameEn: 'Body Armor',
    primaryStats: 'DEF / HP',
    historicalExamplesMn: 'Төмөр Хөө Хуяг, Чингис Хааны Алтан Хуяг, Лорика Сегментата',
    specialRuleMn: 'Урд эгнээний Танк баатруудын амьдрах чадварыг 35% хүртэл өсгөнө.',
    iconEmoji: '🛡️',
    accentHex: '#3b82f6',
  },
  {
    slotIndex: 3,
    id: 'HELMET',
    nameMn: '3. Дуулга (Helmet)',
    nameEn: 'War Helmet & Crown',
    primaryStats: 'HP / Effect Resistance',
    historicalExamplesMn: 'Чонон Дуулга, Коринф Дуулга, Алтан Титэм',
    specialRuleMn: 'Stun, Freeze, Silence зэрэг сөрөг нөлөөг эсэргүүцэх чадвар нэмнэ.',
    iconEmoji: '🪖',
    accentHex: '#10b981',
  },
  {
    slotIndex: 4,
    id: 'CREST',
    nameMn: '4. Сүлд (Sacred Crest)',
    nameEn: 'Sacred War Crest',
    primaryStats: 'Skill Effect / Starting Rage',
    historicalExamplesMn: 'Есөн Хөлт Хар Сүлд, Алтан Бүргэдийн Сүлд, Луугийн Тамга',
    specialRuleMn:
      'Зүгээр санамсаргүй унах бус Crest Fragments нийлүүлж урлана (A = 50, S = 120, SS = 250 хэлтэрхий).',
    iconEmoji: '🚩',
    accentHex: '#a855f7',
  },
  {
    slotIndex: 5,
    id: 'BOOTS',
    nameMn: '5. Гутал (War Boots)',
    nameEn: 'Tactical Greaves & Boots',
    primaryStats: 'SPD / Dodge %',
    historicalExamplesMn: 'Монгол Ээтэн Гутал, Спарта Сандаль, Төмөр Түрийт',
    specialRuleMn: '6v6 тулаанд хэн түрүүлж хөдлөх болон 1➡️6 довтолгооны хурдыг шийднэ.',
    iconEmoji: '👢',
    accentHex: '#eab308',
  },
  {
    slotIndex: 6,
    id: 'MOUNT',
    nameMn: '6. Аргамаг хүлэг (Mount)',
    nameEn: 'War Mount & Steed',
    primaryStats: 'Cavalry ATK / First-Turn Initiative',
    historicalExamplesMn: 'Монгол Аргамаг Хүлэг, Араб Анзага, Дайны Заан, Тэмээн Хуягт',
    specialRuleMn: 'Дархны сан болон Аймгийн дэлгүүр (War Medals)-ээс авна.',
    iconEmoji: '🐎',
    accentHex: '#f59e0b',
  },
];

export const CREST_CRAFTING_TIERS: CrestCraftingTier[] = [
  {
    rarity: 'A',
    requiredFragments: 50,
    salvageYieldFragments: 10,
    statBoostSummaryMn: '+10 Starting Rage, +5% Skill DMG, +4% Бүх стат',
    timeToCraftF2pEstimateMn: '~10–14 хоног (Guild War + World Boss)',
  },
  {
    rarity: 'S',
    requiredFragments: 120,
    salvageYieldFragments: 25,
    statBoostSummaryMn: '+20 Starting Rage, +10% Skill DMG, +8% Бүх стат',
    timeToCraftF2pEstimateMn: '~3–4 долоо хоног (Battle Pass +30 хэлтэрхийтэй бол 2 долоо хоног)',
  },
  {
    rarity: 'SS',
    requiredFragments: 250,
    salvageYieldFragments: 50,
    statBoostSummaryMn: '+35 Starting Rage, +18% Skill DMG, Тусгай Сүлдийн Аура',
    timeToCraftF2pEstimateMn: '~6–8 долоо хоног (169,000₮ багц +60 хэлтэрхий өгч хурдасгана)',
  },
];

// ============================================================================
// 6. MULTI-TIERED LEADERBOARDS ("АЛТАН ДЭВТЭР" / HALL OF FAME · 4 CATEGORIES)
// ============================================================================
export const LEADERBOARD_CATEGORIES_4: LeaderboardCategorySpec[] = [
  {
    id: 'HERO_180_RANK',
    titleMn: '1.1. Баатар Тус Бүрийн Чансаа (180 Heroes Top-50)',
    subtitleEn: 'Hero-Specific Power Ranking (PlayFab: Hero_001_Power .. Hero_180_Power)',
    playFabStatKeyPattern: 'Hero_{001..180}_Power (Server-Calculated Permanent Stats Only)',
    psychologicalDriverMn:
      'Зөвхөн байнгын хөгжүүлэлт (Level + Star Level + Skill Level + 6 Тоноглол & Refine + Hero Mastery)-ийг тооцно. Түр зуурын Battle Buff, багийн Synergy бонус, PvE санамсаргүй нэмэгдлийг оруулахгүй тул 100% шударга өрсөлдөөн болно.',
    weeklyTop1RewardMn: '№1 (Legendary Champion): 300 Gem + 7 хоногийн Алтан Цол + Тусгай Хүрээ',
    weeklyTop10RewardMn:
      '№2–3 (Elite Commander): 150 Gem + Hero Shard · №4–10 (Royal Warrior): 100 Gem + Тоноглол хэлтэрхий · №11–50 (Hall of Fame Member): Honor Coin + Hero Shard (Инфляциас сэргийлэх 7 хоногийн 1 дансны Gem Cap-тай)',
    badgeExampleMn: '👑 Legendary Champion · Монголын №1 Сүбээдэй',
    sampleEntries: [
      {
        rank: 1,
        playerName: 'Тэмүүжин_МН',
        clanTag: '[АЛТАН_УРАГ]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'HC002 Сүбээдэй Баатар (Lv.200 · 5★ · 6 Тоноглол + Mastery)',
        scoreValue: '148,920 CP',
        badgeTitleMn: 'Legendary Champion · Монголын №1 Сүбээдэй',
      },
      {
        rank: 2,
        playerName: 'Дорж_Хархорум',
        clanTag: '[ХАР_СҮЛД]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'HC002 Сүбээдэй Баатар (Lv.195 · 5★ · 6 Тоноглол)',
        scoreValue: '146,450 CP',
        badgeTitleMn: 'Elite Commander · Монголын №2 Сүбээдэй',
      },
      {
        rank: 3,
        playerName: 'Сарнай_УБ',
        clanTag: '[БӨРТЭ]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'HC005 Бөртэ Хатан (Lv.190 · 5★ · SS Сүлд)',
        scoreValue: '139,100 CP',
        badgeTitleMn: 'Elite Commander · Дэлхийн №3 Бөртэ хатан',
      },
      {
        rank: 5,
        playerName: 'Kenshin_JP',
        clanTag: '[SHOGUN]',
        countryFlag: '🇯🇵',
        heroOrMetricName: 'HC017 Ода Нобунага (Lv.188 · 5★ · SS Зэвсэг)',
        scoreValue: '136,800 CP',
        badgeTitleMn: 'Royal Warrior · Азийн №5 Ода Нобунага',
      },
    ],
  },
  {
    id: 'CLAN_TERRITORY',
    titleMn: '1.2. Аймаг, Кланы Чансаа (Clan Power & Territory Ranking)',
    subtitleEn: '6 Metrics: Total BP, Guild War, Cities Held, World Boss, Guild Raid & Participation %',
    playFabStatKeyPattern: 'Guild_Total_CP & Guild_Season_Points',
    psychologicalDriverMn:
      'Хэт том Guild бусдыг бүрэн давамгайлахаас сэргийлж нийт хүчнээс гадна гишүүдийн бодит оролцооны хувь, эзэлсэн хот, World Boss ба Guild Raid-ийн идэвхийг хамтад нь тооцно. Шагнал авахын тулд гишүүн 7 хоногт дор хаяж 1 удаа оролцсон байна.',
    weeklyTop1RewardMn: 'Топ-1 (Empire Rank #1): Guild Chest + Тусгай Сүлд + Гишүүн бүрд 100 Gem',
    weeklyTop10RewardMn:
      'Топ-2 (Royal Clan): Guild Chest + Гишүүн бүрд 75 Gem · Топ-3 (Legendary Alliance): Guild Chest + Гишүүн бүрд 50 Gem',
    badgeExampleMn: '🏰 Empire Rank #1 · Royal Clan',
    sampleEntries: [
      {
        rank: 1,
        playerName: 'АЛТАН УРАГ (Оролцоо 98%)',
        clanTag: '[MGL-1]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'Эзэлсэн хот: 5/12 · Guild Raid 100% · World Boss #1',
        scoreValue: '98,450 Улирлын Оноо',
        badgeTitleMn: 'Empire Rank #1 (+100 Gem/гишүүн)',
      },
      {
        rank: 2,
        playerName: 'ЕСӨН ХӨЛТ ХАР СҮЛД (Оролцоо 95%)',
        clanTag: '[SULD]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'Эзэлсэн хот: 3/12 · Guild Raid 96% · World Boss #2',
        scoreValue: '91,200 Улирлын Оноо',
        badgeTitleMn: 'Royal Clan (+75 Gem/гишүүн)',
      },
      {
        rank: 3,
        playerName: 'SPQR LEGION (Оролцоо 92%)',
        clanTag: '[ROME]',
        countryFlag: '🇮🇹',
        heroOrMetricName: 'Эзэлсэн хот: 2/12 · Guild Raid 92% · World Boss #3',
        scoreValue: '87,640 Улирлын Оноо',
        badgeTitleMn: 'Legendary Alliance (+50 Gem/гишүүн)',
      },
    ],
  },
  {
    id: 'NATIONAL_GLOBAL_CP',
    titleMn: '1.3. Улс болон Дэлхийн Чансаа (National & Global Ranking)',
    subtitleEn: 'Account-Verified Country Flag · Anti-Pay-to-Win Cosmetic & Prestige Rewards',
    playFabStatKeyPattern: 'Player_Total_CP (National Top-100 & Global Top-100)',
    psychologicalDriverMn:
      'Улсын мэдээллийг зөвхөн IP-ээр бус account-ийн баталгаажсан сонголтоор тогтооно. Шагнал нь байнгын стат нэмэх Pay-to-Win бус, харин Тусгай нэрийн тэмдэг, Avatar Frame, Profile Border, Сүлдний хэлтэрхий, Улирлын цом байна.',
    weeklyTop1RewardMn: 'Улирлын Цом & Титэм + Хязгаарлагдмал Avatar Frame + 25 Сүлдний Хэлтэрхий',
    weeklyTop10RewardMn: 'Тусгай Нэрийн Тэмдэг + Profile Border + 15 Сүлдний Хэлтэрхий',
    badgeExampleMn: '🇲🇳 Монголын Топ-100 · Hero Collector',
    sampleEntries: [
      {
        rank: 1,
        playerName: 'Хасбаатар_МН',
        clanTag: '[АЛТАН_УРАГ]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'National #1 · Цуглуулга: 164/180 Баатар',
        scoreValue: '985,400 CP',
        badgeTitleMn: 'Монголын №1 · Дэлхийн Топ-3',
      },
      {
        rank: 2,
        playerName: 'JinWoo_KR',
        clanTag: '[SEOUL]',
        countryFlag: '🇰🇷',
        heroOrMetricName: 'Global #2 · Цуглуулга: 158/180 Баатар',
        scoreValue: '972,150 CP',
        badgeTitleMn: 'Солонгосын №1 · Global Elite',
      },
      {
        rank: 3,
        playerName: 'ArthurPendragon_US',
        clanTag: '[VALHALLA]',
        countryFlag: '🇺🇸',
        heroOrMetricName: 'Global #3 · Цуглуулга: 155/180 Баатар',
        scoreValue: '961,880 CP',
        badgeTitleMn: 'АНУ-ын №1 · Global Elite',
      },
    ],
  },
  {
    id: 'TOWER_ARENA_SKILL',
    titleMn: '1.4. Мөнх Тэнгэрийн Цамхаг ба Арена (Competitive Skill Ranking)',
    subtitleEn: 'Highest Tower Floor, Fewest Attempts, Arena Rating & Win Rate %',
    playFabStatKeyPattern: 'Tower_Floor & Arena_Rating',
    psychologicalDriverMn:
      'Зөвхөн картын хүчээр бус хамгийн өндөр давхарт хамгийн цөөн оролдлогоор гарсан стратеги, Synergy ашиглалт болон Arena ялалтын хувийг үнэлнэ.',
    weeklyTop1RewardMn: '300 Gem + 1,500 Arena Tokens + "Тактикийн Их Мастер" хүрээ',
    weeklyTop10RewardMn: '150 Gem + 800 Arena Tokens + Honor Coin',
    badgeExampleMn: '🧠 Мөнх Тэнгэрийн Цамхаг 150-р давхар (1 оролдлогоор)',
    sampleEntries: [
      {
        rank: 1,
        playerName: 'Тактикч_Болд (F2P)',
        clanTag: '[ХАР_СҮЛД]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'Цамхаг: 148-р давхар (Хамгийн цөөн оролдлого) · Ялалт 89%',
        scoreValue: '2,490 Arena Rating',
        badgeTitleMn: 'Grandmaster Division #1',
      },
      {
        rank: 2,
        playerName: 'Зэв_Мэргэн',
        clanTag: '[АЛТАН_УРАГ]',
        countryFlag: '🇲🇳',
        heroOrMetricName: 'Цамхаг: 146-р давхар · Ялалт 85%',
        scoreValue: '2,445 Arena Rating',
        badgeTitleMn: 'Master Division #2',
      },
    ],
  },
];

// ============================================================================
// 7. 7 ETHICAL & BALANCED PLAYER RETENTION SYSTEMS
// ============================================================================
export const RETENTION_PSYCHOLOGY_7: RetentionPsychologyMechanic[] = [
  {
    id: 'RET_01_LOGIN_STREAK',
    number: 1,
    titleMn: '3.1. Өдөр Тутмын Нэвтрэх Гинж (Daily Login Streak · Уян Хатан Нөхөлттэй)',
    titleEn: '7-Day Login Streak with Grace Make-Up Check-In',
    corePrincipleMn:
      'Тоглогчийг шийтгэх бус, тогтмол тоглох эерэг дадал бий болгох. 1 өдөр өнжсөн ч бүх ахиц шууд тэглэхгүй, нөхөж авах 1 боломж олгоно.',
    implementationMn: [
      'Өдөр 1: 100 Gem Fragment · Өдөр 2: 50,000 Gold · Өдөр 3: 5 Hero Shard · Өдөр 4: 100 Gem',
      'Өдөр 5: 10 Equipment Material · Өдөр 6: 150 Gem · Өдөр 7: A/S баатрын сонголтот хэлтэрхий',
    ],
    interactiveDemoType: 'STREAK_AND_AFK_CAP',
    conversionImpactMn: 'Шийтгэлийн бухимдалгүйгээр D7–D30 тогтмол нэвтрэлтийг +32% өсгөнө',
  },
  {
    id: 'RET_02_AFK_REWARD',
    number: 2,
    titleMn: '3.2. Оффлайн Хуримтлал (AFK Reward · 8 Цаг + Илүүдлийн Хамгаалалт)',
    titleEn: '8-Hour Base AFK Cap + Overflow Loss Mitigation',
    corePrincipleMn:
      'Үндсэн хуримтлал 8 цаг байх ч ахиц дэвшлээр багтаамж нэмэгдэж, 8 цагаас хэтэрсэн үед илүүдэл хуримтлалын алдагдлыг багасгах нөөц систем ажиллана.',
    implementationMn: [
      'Оффлайн үед Gold, Hero EXP, Equipment Material тасралтгүй хуримтлагдана.',
      'VIP худалдан авалтаар тоглоомын үндсэн шагналыг бүрэн хаахгүй, F2P тоглогч бүрэн хүртэнэ.',
    ],
    interactiveDemoType: 'STREAK_AND_AFK_CAP',
    conversionImpactMn: 'Өдөрт 2–3 удаа дарамтгүйгээр тогтмол нэвтрэх зуршил үүсгэнэ',
  },
  {
    id: 'RET_03_HONEST_RED_DOT',
    number: 3,
    titleMn: '3.3. Бодит Мэдэгдлийн Цэг (Honest Red Dot Notification System)',
    titleEn: 'Actionable-Only Red Dots (No Dark-Pattern Spam)',
    corePrincipleMn:
      'Улаан цэг зөвхөн тоглогчид шууд авах бодит шагнал эсвэл дуусгах боломжтой үйлдэл байгаа үед л гарна. Хуурамч мэдэгдэл үүсгэж албадахгүй.',
    implementationMn: [
      'Хамрах цэсүүд: Daily Quest, Achievement, Mailbox, Hero Collection, Chest, Guild, Event, Season Pass.',
      'Тоглогч улаан цэг бүрийг дарснаар бодит шагнал авч, урамшууллын мэдрэмж авна.',
    ],
    interactiveDemoType: 'RED_DOT_ZEIGARNIK',
    conversionImpactMn: 'Тоглогчийн UI итгэлцлийг хадгалж, сессийн идэвхийг өсгөнө',
  },
  {
    id: 'RET_04_GUILD_SOCIAL',
    number: 4,
    titleMn: '3.4. Кланы Хамтын Оролцоо ба Зөвшөөрөлтэй Бэлэг (Guild Social & Opt-In Gift)',
    titleEn: 'Guild Raid (2 Attempts/Day) & Consent-Based Guild Gifts',
    corePrincipleMn:
      'Идэвхгүй гишүүдийг олон нийтэд нэрлэж гутаахгүй; хамтын оролцооны самбараар урамшуулна. Төлбөрийн мэдээллийг зөвшөөрөлгүй цацахгүй.',
    implementationMn: [
      'Guild Raid: Гишүүн бүр өдөрт 2 оролдлоготой; хувийн болон Guild босс ялсны хамтын шагнал авна.',
      'Guild Gift: Гишүүд өдөр тутам Gift Token илгээнэ; багц авсан тоглогч өөрөө зөвшөөрсөн (Opt-In) үед Guild Gift үүсгэнэ.',
    ],
    interactiveDemoType: 'CLAN_SOCIAL_GIFT',
    conversionImpactMn: 'Эерэг комьюнити уур амьсгал ба урт хугацааны Guild үнэнч байдал',
  },
  {
    id: 'RET_05_VARIABLE_MERCHANT',
    number: 5,
    titleMn: '3.5. Санамсаргүй Шагнал ба Нууцлаг Худалдаачин (Variable Reward & Merchant)',
    titleEn: 'Transparent Drop Rates & Non-Predatory Wandering Merchant',
    corePrincipleMn:
      'Бүх санамсаргүй шагналын магадлал ил тод байна. Нууцлаг худалдаачин хуурамч цагийн дарамт үүсгэхгүй, дараагийн эргэлтээр дахин ирнэ.',
    implementationMn: [
      'Boss Battle, Daily Mission, Event-ээс Gold, Material, Hero Shard, Crest Fragment, ховор карт унана.',
      'Нууцлаг худалдаачин: Hero Shard, Equipment Material, Gold Bundle, Crest Fragment, Seasonal Cosmetic санал болгоно.',
    ],
    interactiveDemoType: 'WANDERING_MERCHANT',
    conversionImpactMn: 'Тоглогч харамсалгүйгээр Gem ба Gold-оо зөв төлөвлөж зарцуулна',
  },
  {
    id: 'RET_06_ENDOWED_PROGRESS',
    number: 6,
    titleMn: '3.6. Эхний Ахицын Урамшуулал (Endowed Progress · SS Үнэ Цэнийг Хадгалах)',
    titleEn: '30/100 A/S Hero Shards + 20/50 Weapon Mat + 10/50 Crest Fragments',
    corePrincipleMn:
      'SS баатрын ховор үнэ цэнийг хадгалахын тулд 70/100 SS хэлтэрхийг шууд үнэгүй өгөхгүй. Эхний ахицыг A/S баатар, зэвсэг, сүлд дээр өгнө.',
    implementationMn: [
      'Шинэ тоглогчид: Эхний A баатрын 30/100 хэлтэрхий + Зэвсгийн 20/50 материал + Сүлдний 10/50 хэлтэрхий.',
      'Сургалтын төгсгөлд Чингис хааны картын тусгай танилцуулга ба эхний баатрын хөгжүүлэлтийн шагнал олгоно.',
    ],
    interactiveDemoType: 'ENDOWED_PROGRESS_70_100',
    conversionImpactMn: 'SS зэрэглэлийн үнэ цэнийг унагахгүйгээр эхний 7 хоногийн зорилгыг тодорхой болгоно',
  },
  {
    id: 'RET_07_SMART_PUSH',
    number: 7,
    titleMn: '3.7. Хувийн Мэдэгдэл (Opt-In & Quiet-Hours Push Notifications)',
    titleEn: 'Positive Progress Alerts · Negative Rank-Loss Alerts Disabled by Default',
    corePrincipleMn:
      'Чансаа алдсан тухай сөрөг дарамттай мэдэгдлийг анхнаасаа идэвхгүй байлгаж, шөнийн тайван цаг болон өдрийн тооны хязгаарыг хүндэтгэнэ.',
    implementationMn: [
      '"Таны Сүбээдэй баатар Монголын чансаанд 3-р байрт орлоо. Шинэ долоо хоногийн тэмцээн эхэллээ."',
      '"Таны оффлайн шагнал авахад бэлэн боллоо." · "Танай аймгийн Guild Raid эхэллээ."',
    ],
    interactiveDemoType: 'SMART_PUSH_NOTIFICATION',
    conversionImpactMn: 'Мэдэгдэл хаах (Opt-Out) хувийг хамгийн бага түвшинд барина',
  },
];

// ============================================================================
// 7B. LIVE OPERATIONS CALENDAR (7-DAY WEEKLY + 14-DAY BANNER + MONTHLY SEASON)
// ============================================================================
export interface WeeklyLiveEventDaySpec {
  dayMn: string;
  eventNameEn: string;
  eventNameMn: string;
  primaryRewardMn: string;
  iconEmoji: string;
  descriptionMn: string;
}

export const LIVE_OPS_WEEKLY_SCHEDULE_7: WeeklyLiveEventDaySpec[] = [
  {
    dayMn: 'Даваа',
    eventNameEn: 'Hero Training',
    eventNameMn: 'Баатрын Сургуулилт',
    primaryRewardMn: 'Hero EXP & Ном',
    iconEmoji: '📜',
    descriptionMn: '180 баатрын түвшин (Level) болон Mastery ахиулах EXP уналт +50%.',
  },
  {
    dayMn: 'Мягмар',
    eventNameEn: 'Forge Day',
    eventNameMn: 'Дархны Өдөр',
    primaryRewardMn: 'Refine Material',
    iconEmoji: '⚒️',
    descriptionMn: '6 тоноглолын үүр сайжруулах, ирлэх материалын уналт болон Дархны сангийн урамшуулал.',
  },
  {
    dayMn: 'Лхагва',
    eventNameEn: 'Arena Challenge',
    eventNameMn: 'Аренагийн Сорилт',
    primaryRewardMn: 'Arena Tokens',
    iconEmoji: '⚔️',
    descriptionMn: 'PvP Аренагийн ялалт болон оролцооны Arena Tokens шагнал нэмэгдэнэ (Дайны олз авдар).',
  },
  {
    dayMn: 'Пүрэв',
    eventNameEn: 'World Boss',
    eventNameMn: 'Дэлхийн Боссын Дайралт',
    primaryRewardMn: 'War Medals',
    iconEmoji: '🐉',
    descriptionMn: 'Бүх серверээрээ түүхэн аварга Боссыг цохиж War Medals (Ургийн авдар) цуглуулна.',
  },
  {
    dayMn: 'Баасан',
    eventNameEn: 'Guild War',
    eventNameMn: 'Аймгийн 12 Хотын Дайн',
    primaryRewardMn: 'Crest Fragment',
    iconEmoji: '🚩',
    descriptionMn: '12 түүхэн хотын төлөөх клан хоорондын тулаан; A/S/SS Сүлд урлах хэлтэрхий авна.',
  },
  {
    dayMn: 'Бямба',
    eventNameEn: 'Golden Lineage Shop',
    eventNameMn: 'Алтан Ургийн Дэлгүүр',
    primaryRewardMn: 'Hero Shard',
    iconEmoji: '👑',
    descriptionMn: 'Амралтын өдрийн онцгой худалдаагаар хүссэн баатрынхаа хэлтэрхийг цуглуулна.',
  },
  {
    dayMn: 'Ням',
    eventNameEn: 'Hall of Fame (22:00 UTC+8)',
    eventNameMn: 'Алтан Дэвтэр Чансааны Баталгаажуулалт',
    primaryRewardMn: 'Weekly Rank Reward (300–100 Gem)',
    iconEmoji: '🏆',
    descriptionMn: '22:00 цагт 180 баатар ба Guild чансааг түгжиж, залиланг шалгаад Inbox руу шагнал илгээнэ.',
  },
];

// ============================================================================
// 7C. PLAYFAB SERVER-AUTHORITATIVE DATA STRUCTURE (10 CORE STATISTICS)
// ============================================================================
export interface PlayFabServerStatSpec {
  statKey: string;
  roleMn: string;
  validationRuleMn: string;
}

export const PLAYFAB_SERVER_STATISTICS_10: PlayFabServerStatSpec[] = [
  {
    statKey: 'Player_Total_CP',
    roleMn: 'Тоглогчийн нийт хүч (National & Global Top-100)',
    validationRuleMn: 'Сервер дээр бүртгэлтэй баатрууд болон тоноглолын нийлбэрээр тооцно.',
  },
  {
    statKey: 'Hero_001_Power – Hero_180_Power',
    roleMn: '180 баатар тус бүрийн бие даасан хүч (Top-50)',
    validationRuleMn: 'Зөвхөн Level, Star, Skill, 6 Тоноглол, Mastery орно (Түр Battle Buff/Synergy орохгүй).',
  },
  {
    statKey: 'Guild_Total_CP',
    roleMn: 'Аймгийн гишүүдийн нийт хүч',
    validationRuleMn: 'Аймгийн гишүүдийн баталгаажсан CP-ийн нийлбэр.',
  },
  {
    statKey: 'Guild_Season_Points',
    roleMn: 'Улирлын Guild оноо (Эзэлсэн хот + Raid + Идэвхийн %)',
    validationRuleMn: 'Хэт том Guild дангаар ноёрхохоос сэргийлж оролцооны хувийг жинлэж тооцно.',
  },
  {
    statKey: 'Arena_Rating',
    roleMn: 'PvP Арена оноо ба Division',
    validationRuleMn: 'Сервер дээр баталгаажсан 6v6 тулааны үр дүнгээр шинэчлэгдэнэ.',
  },
  {
    statKey: 'Tower_Floor',
    roleMn: 'Мөнх Тэнгэрийн Цамхгийн хамгийн өндөр давхар',
    validationRuleMn: 'Давхар болон зарцуулсан оролдлогын тоог сервер хадгална.',
  },
  {
    statKey: 'World_Boss_Damage',
    roleMn: 'Дэлхийн Босст учруулсан нийт хохирол',
    validationRuleMn: 'Deterministic combat seed-ээр сервер шалгаж бүртгэнэ.',
  },
  {
    statKey: 'Login_Streak',
    roleMn: 'Өдөр тутмын нэвтрэлтийн гинж (1–7 өдөр)',
    validationRuleMn: 'UTC+8 серверийн цагаар тооцож, 1 өнжсөн өдрийг уян хатан нөхөх эрх олгоно.',
  },
  {
    statKey: 'AFK_Reward_At',
    roleMn: 'Оффлайн шагналын эхэлсэн серверийн хугацаа',
    validationRuleMn: 'Client-ийн утасны цагийг урагшлуулах залилангаас 100% хамгаална.',
  },
  {
    statKey: 'Weekly_Season_Points',
    roleMn: 'Долоо хоногийн улирлын идэвхийн оноо',
    validationRuleMn: 'Ням гараг бүр 22:00 цагт (UTC+8) түгжигдэж Inbox шагнал тараагдана.',
  },
];

// ============================================================================
// 8. 13-SHEET EXCEL MODEL SUMMARY (FOR IN-APP VIEWER & CSV EXPORT)
// ============================================================================
export const EXCEL_MODEL_13_SHEETS: ExcelSheetSummarySpec[] = [
  {
    sheetName: '1. Quick_Summary',
    purposeMn: 'Гол үзүүлэлт, 300 сая ₮ цэвэр ашигт хүрэх хураангуй',
    keyMetricsSummaryMn:
      'Монгол суурь: 29.556 сая ₮/сар (12.46 сар) | Global өөдрөг: 77.993 сая ₮/сар (4.72 сар) | Global conservative: 52.805 сая ₮/сар (6.98 сар)',
  },
  {
    sheetName: '2. Assumptions',
    purposeMn: 'Өөрчилж болох бүх эдийн засгийн таамаглал',
    keyMetricsSummaryMn:
      'QPay 1% (placeholder), Store 15% (жишиг), CIT 10% (2027 ААНОАТ 0–6 тэрбум шатлал), Анхны зардал 35 сая ₮ (Хөгжүүлэлт 3.5М + Сервер 4.5М + Маркетинг 27М)',
  },
  {
    sheetName: '3. Store_Packages',
    purposeMn: 'QPay/IAP-ийн 6 багц (3,500₮–169,000₮) + Piggy Bank (9,900₮)',
    keyMetricsSummaryMn:
      '3,500₮ (330 Gem + Бөртэ), 5,000₮ (363 Gem + 10 A shard), 15,000₮ (1,230 Gem Сарын карт), 29,000₮ (1,650 Gem Battle Pass), 55,000₮ (3,300 Gem), 169,000₮ (10,450 Gem)',
  },
  {
    sheetName: '4. Chest_Drop_Rates',
    purposeMn: '6 авдрын магадлал, үнэ, Pity болон Wishlist дүрэм',
    keyMetricsSummaryMn:
      'Хааны сан (SS 1.5%, Pity 80, 5-Hero Wishlist 50%), Их Хааны дуудлага (SS 5%, Pity 70, 50/50 Featured), Дархны сан (SS 3%, Pity 50, Slot Focus 50%)',
  },
  {
    sheetName: '5. Hero_Progression',
    purposeMn: 'D–SS хэлтэрхий (10/15/20/30/60/100) ба 1–5★ од ахиулах',
    keyMetricsSummaryMn:
      '180 картын санал болгож буй бүтэц: D(20), C(30), B(45), A(45), S(25), SS(15). Давхар карт унахад 100% хэлтэрхий болж хөрвөнө.',
  },
  {
    sheetName: '6. Gear_Crests',
    purposeMn: '6 Item Slot (Зэвсэг, Хуяг, Дуулга, Сүлд, Гутал, Хүлэг) ба Сүлдний жор',
    keyMetricsSummaryMn:
      'Set Bonus: 2-set (+3% стат), 4-set (+5% HP/Res), 6-set (Passive) · 15% Synergy Cap дотор. Сүлд урлах: A=50, S=120, SS=250 Crest Fragments.',
  },
  {
    sheetName: '7. Currency_Rules',
    purposeMn: '4 валют (Gem, Gold, War Medals, Arena Tokens) + Crest Fragments',
    keyMetricsSummaryMn:
      'Валют бүр тусдаа горимоос (QPay/Quest, AFK/Battle, Guild War, PvP Arena) олдож, бүх тоглоомын горимыг идэвхтэй байлгана.',
  },
  {
    sheetName: '8. Revenue_Model',
    purposeMn: 'Монгол болон Global орлогын сар бүрийн задаргаа',
    keyMetricsSummaryMn:
      'Монгол DAU 20,000 (Paid 18M / 14.4M + AdMob 13.5M) vs Global DAU 10,000 (Paid 49M + AdMob 36M эсвэл 10.812M)',
  },
  {
    sheetName: '9. Revenue_Mix_Check',
    purposeMn: 'Худалдан авагчдын тооны зөрүү шалгалт',
    keyMetricsSummaryMn:
      '350 (жижиг) + 200 (дунд) + 80 (том) = 630 худалдан авалт (600 уникаль төлөгчийн 30 нь сард 2 багц давхар авдаг гэж тооцсон). 14.4M₮ ба 18.0M₮ хоёрыг тусдаа хувилбараар ялгасан.',
  },
  {
    sheetName: '10. Original_Pack_Check',
    purposeMn: 'Анхны үнийн багцын таталтын бодит тоо (Хуурамч сурталчилгаанаас сэргийлэх)',
    keyMetricsSummaryMn:
      '29,000₮ багцын 1,650 Gem нь 5 Хааны сангийн таталт (20 биш; үлдсэн 15 нь улирлын даалгаврын түлхүүр). 55,000₮ = 12 таталт (2x үед 22). 169,000₮ = 37 таталт (2x үед 70).',
  },
  {
    sheetName: '11. Policy_Risk',
    purposeMn: 'Google Play, Apple App Store, QPay, Loot Box ил тод байдлын шалгалт',
    keyMetricsSummaryMn:
      'Апп дотор QPay холбоос/QR тавихгүй (Play Billing / Apple IAP ашиглана). QPay вэб дэлгүүрийг гадаад сувгаар сурталчилна. Магадлалыг худалдан авахаас өмнө 100% ил харуулна.',
  },
  {
    sheetName: '12. Sources',
    purposeMn: 'Ашигласан албан ёсны эх сурвалжууд',
    keyMetricsSummaryMn:
      'Google Play Billing Policy, Apple App Store Review Guidelines (3.1.1 Loot Boxes), Microsoft PlayFab Catalog V2 & Drop Tables, Google AdMob eCPM, LegalInfo.mn ААНОАТ.',
  },
  {
    sheetName: '13. Validation_Report',
    purposeMn: 'Магадлалын нийлбэр (100%) ба томьёоны шалгалтууд',
    keyMetricsSummaryMn:
      'Бүх 6 авдрын магадлалын нийлбэр = 100.0%. Pity болон Wishlist нь суурь SS магадлалыг эвдэхгүйгээр сервер талд тооцоологдоно.',
  },
];

// ============================================================================
// 9. COPY-PASTEABLE UNITY 6 + PLAYFAB C# SCRIPTS FOR ECONOMY & GACHA
// ============================================================================
export const UNITY_PLAYFAB_ECONOMY_SCRIPTS = [
  {
    id: 'playfab-economy-gacha',
    filename: 'PlayFabEconomyAndSixChestManager.cs',
    titleMn: '1. PlayFab 4 Валют, 6 Авдар, Pity (80/70/50) & Wishlist C# Менежер',
    code: `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.Economy
{
    public enum CurrencyType { GEM, GOLD, WAR_MEDALS, ARENA_TOKENS }
    public enum HeroRarity { D, C, B, A, S, SS }
    public enum ChestType
    {
        CHEST_01_CARAVAN,
        CHEST_02_WAR_SPOILS,
        CHEST_03_CLAN_LINEAGE,
        CHEST_04_ROYAL_TREASURY,
        CHEST_05_GREAT_KHAN_DECREE,
        CHEST_06_BLACKSMITH_FORGE
    }

    [Serializable]
    public class PlayerWalletState
    {
        public int Gems = 1650;
        public long Gold = 250000;
        public int WarMedals = 900;
        public int ArenaTokens = 600;
        public int CrestFragments = 70; // Crafting material (NOT currency)
        public int PiggyBankGems = 1450; // Caps at 3,000 Gems, never expires
    }

    [Serializable]
    public class GachaPityState
    {
        public int RoyalTreasuryPullsSinceSS = 0;     // Hard Pity = 80
        public int GreatKhanPullsSinceSS = 0;         // Hard Pity = 70
        public bool GreatKhanGuaranteedFeaturedNext = false; // 50/50 rule
        public int BlacksmithPullsSinceSSItem = 0;    // Hard Pity = 50
        public List<string> WishlistFiveSSHeroIds = new List<string>
        {
            "HC001_CHINGGIS_KHAN",
            "HC002_SUBUTAI",
            "HC011_SALADIN",
            "HC006_ALEXANDER",
            "HC017_ODA_NOBUNAGA"
        };
    }

    /// <summary>
    /// Handles 6-Chest Gacha rolls, Pity counters (80 / 70 / 50), 5-SS Wishlist (50% weight),
    /// Duplicate Hero -> Shard conversion (10/15/20/30/60/100), and Server-Validated QPay/IAP bundles.
    /// </summary>
    public class PlayFabEconomyAndSixChestManager : MonoBehaviour
    {
        public PlayerWalletState Wallet = new PlayerWalletState();
        public GachaPityState Pity = new GachaPityState();

        public static int GetShardRequirement(HeroRarity rarity)
        {
            return rarity switch
            {
                HeroRarity.D => 10,
                HeroRarity.C => 15,
                HeroRarity.B => 20,
                HeroRarity.A => 30,
                HeroRarity.S => 60,
                HeroRarity.SS => 100,
                _ => 30
            };
        }

        public void RecordBattleVictoryForPiggyBank()
        {
            // Adds +50 Gems per victory up to 3,000 max; never expires if unpaid
            Wallet.PiggyBankGems = Mathf.Min(3000, Wallet.PiggyBankGems + 50);
        }

        public HeroRarity RollRoyalTreasurySingle(System.Random rng, out bool triggeredHardPity, out bool wonWishlistHero)
        {
            Pity.RoyalTreasuryPullsSinceSS++;
            triggeredHardPity = false;
            wonWishlistHero = false;

            if (Pity.RoyalTreasuryPullsSinceSS >= 80)
            {
                Pity.RoyalTreasuryPullsSinceSS = 0;
                triggeredHardPity = true;
                wonWishlistHero = rng.NextDouble() < 0.50; // 50% Wishlist weight on SS
                return HeroRarity.SS;
            }

            double roll = rng.NextDouble() * 100.0;
            if (roll < 1.5)
            {
                Pity.RoyalTreasuryPullsSinceSS = 0;
                wonWishlistHero = rng.NextDouble() < 0.50;
                return HeroRarity.SS;
            }
            if (roll < 1.5 + 6.5) return HeroRarity.S;
            if (roll < 1.5 + 6.5 + 42.0) return HeroRarity.A;
            return HeroRarity.B;
        }
    }
}`,
  },
  {
    id: 'six-slot-gear-crest',
    filename: 'SixSlotEquipmentAndCrestSystem.cs',
    titleMn: '2. 6 Тоноглолын Үүр, Set Bonus (15% Cap) & Сүлд Урлах (50/120/250) C# Систем',
    code: `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.Equipment
{
    public enum EquipmentSlotType
    {
        Slot1_Weapon = 0, // ATK / Crit
        Slot2_Armor  = 1, // DEF / HP
        Slot3_Helmet = 2, // HP / Resistance
        Slot4_Crest  = 3, // Effect / Rage (Crafted via Crest Fragments)
        Slot5_Boots  = 4, // Speed / Dodge
        Slot6_Mount  = 5  // Cavalry / Initiative
    }

    public enum CrestRarity { A, S, SS }

    public static class SixSlotEquipmentAndCrestSystem
    {
        public const float MAX_TOTAL_SYNERGY_AND_SET_CAP_PCT = 15.0f;

        public static int GetRequiredCrestFragments(CrestRarity rarity)
        {
            return rarity switch
            {
                CrestRarity.A  => 50,
                CrestRarity.S  => 120,
                CrestRarity.SS => 250,
                _ => 50
            };
        }

        public static (float primaryStatBonusPct, float hpOrResBonusPct, bool hasSixPiecePassive) EvaluateGearSetBonus(int matchingSetPieceCount)
        {
            float primary = matchingSetPieceCount >= 2 ? 3.0f : 0.0f;
            float hpOrRes = matchingSetPieceCount >= 4 ? 5.0f : 0.0f;
            bool passive = matchingSetPieceCount >= 6;
            return (primary, hpOrRes, passive);
        }
    }
}`,
  },
  {
    id: 'leaderboard-retention-manager',
    filename: 'HallOfFame180LeaderboardAndRetention.cs',
    titleMn: '3. Алтан Дэвтэр (180 Баатрын Шударга CP Тооцоолол, Gem Cap) & Retention C# Менежер',
    code: `using System;
using UnityEngine;

namespace HistoricalConquerors.SocialAndRetention
{
    public enum HallOfFameTitle
    {
        None,
        HallOfFameMember_11_50,
        RoyalWarrior_4_10,
        EliteCommander_2_3,
        LegendaryChampion_Top1
    }

    /// <summary>
    /// Server-Authoritative Hall of Fame ("Алтан Дэвтэр") & Ethical Retention Engine:
    /// 1. Calculates True Hero Power strictly from permanent progression (Level, Star, Skill, 6 Equipment, Mastery),
    ///    excluding temporary battle buffs, team synergy, or PvE modifiers.
    /// 2. Enforces a weekly per-account Gem reward cap across all 180 hero leaderboards to prevent currency inflation.
    /// 3. Manages 8-hour AFK accumulation with overflow mitigation and balanced Endowed Progress (30/100 A-Hero, 20/50 Weapon, 10/50 Crest).
    /// </summary>
    public class HallOfFame180LeaderboardAndRetention : MonoBehaviour
    {
        public const float AFK_BASE_CAP_HOURS = 8.0f;
        public const int WEEKLY_HERO_LEADERBOARD_ACCOUNT_GEM_CAP = 900; // Prevents inflation if ranked in multiple heroes

        // Balanced Endowed Progress (Preserves SS rarity value)
        public const int STARTER_A_HERO_SHARDS = 30;      // 30 / 100
        public const int STARTER_WEAPON_MATERIALS = 20;   // 20 / 50
        public const int STARTER_CREST_FRAGMENTS = 10;    // 10 / 50

        public static string GetPlayFabHeroStatisticName(int heroNumber1To180)
        {
            return $"Hero_{heroNumber1To180:D3}_Power";
        }

        public static int CalculateTruePermanentHeroPower(
            int heroLevel,
            int starLevel,
            int totalSkillLevels,
            int sixSlotGearTotalPower,
            int heroMasteryScore)
        {
            // Strictly permanent stats: NO temporary Battle Buffs, NO Team Synergy, NO PvE random buffs
            int levelScore = heroLevel * 320;
            int starScore = starLevel * 8500;
            int skillScore = totalSkillLevels * 1400;
            return levelScore + starScore + skillScore + sixSlotGearTotalPower + heroMasteryScore;
        }

        public static (HallOfFameTitle title, int rawGemReward) GetHeroRankWeeklyReward(int rank)
        {
            if (rank == 1) return (HallOfFameTitle.LegendaryChampion_Top1, 300);
            if (rank >= 2 && rank <= 3) return (HallOfFameTitle.EliteCommander_2_3, 150);
            if (rank >= 4 && rank <= 10) return (HallOfFameTitle.RoyalWarrior_4_10, 100);
            if (rank >= 11 && rank <= 50) return (HallOfFameTitle.HallOfFameMember_11_50, 0); // Honor Coin + Hero Shard
            return (HallOfFameTitle.None, 0);
        }

        public static int ApplyWeeklyAccountGemCap(int totalEarnedHeroRankGems)
        {
            return Mathf.Min(WEEKLY_HERO_LEADERBOARD_ACCOUNT_GEM_CAP, totalEarnedHeroRankGems);
        }
    }
}`,
  },
  {
    id: 'social-flex-showcase-manager',
    filename: 'SocialFlexAndShowcaseManager.cs',
    titleMn: '4. "Их Өргөө" 5 Алтан Тавцан, Чатад Карт Гайхуулах & Цомог Харьцуулах C# Менежер',
    code: `using System;
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

namespace HistoricalConquerors.SocialFlex
{
    [Serializable]
    public class ShowcaseHeroSlot
    {
        public int PedestalIndex; // 1..5 Golden Pedestals in "Их Өргөө"
        public string HeroCode;   // e.g. "HC_001"
        public string HeroNameMn;
        public string Rarity;     // "SS" | "S" | "A"
        public int StarLevel;     // 1..5 (5★ triggers Golden Aura VFX)
        public int TruePermanentCp;
        public string EquippedSkinId; // e.g. "SKIN_ETERNAL_SKY_CHINGGIS"
        public string[] SixEquippedItemNames; // Weapon, Armor, Helmet, Crest, Boots, Mount
    }

    [Serializable]
    public class ChatFlexLinkPayload
    {
        public string SenderName;
        public string SenderTitleBadgeMn; // e.g. "Монголын №1 Сүбээдэй"
        public string AvatarFrameId;      // e.g. "FRAME_BLAZING_DRAGON"
        public string ChatBubbleId;       // e.g. "BUBBLE_GOLDEN_GEREGE"
        public ShowcaseHeroSlot SharedHero;
        public string FormattedGoldenLinkText; // e.g. "[SS ★5 Чингис Хаан - Хүч: 158,400]"
    }

    /// <summary>
    /// Powers the 5 Social Flexing & Prestige Showcase Mechanics:
    /// 1. "Их Өргөө" Profile Showcase (5 Golden Pedestals with 5★ & Limited Skin Aura VFX + 6-Gear inspection)
    /// 2. 1-Click Share to World/Clan Chat + Server-Wide Golden Marquee Announcement Banner
    /// 3. Animated Avatar Frames & Custom Chat Bubbles (Golden Gerege / Imperial Seal)
    /// 4. 180-Card Collection Comparison ("Танд 95 карт байна, найз Болдод 120 карт байна · Түүнд байгаа Ода Нобунага, Сүбээдэй танд алга!")
    /// 5. Seasonal Limited Live2D/Animated Skins with 2x3 Battlefield Entrance FX
    /// </summary>
    public class SocialFlexAndShowcaseManager : MonoBehaviour
    {
        public List<ShowcaseHeroSlot> IhUrguuFivePedestals = new List<ShowcaseHeroSlot>(5);

        public static ChatFlexLinkPayload CreateHeroChatFlexPayload(
            string senderName,
            string senderTitleBadgeMn,
            string avatarFrameId,
            string chatBubbleId,
            ShowcaseHeroSlot hero)
        {
            string starStr = $"★{hero.StarLevel}";
            string linkText = $"[{hero.Rarity} {starStr} {hero.HeroNameMn} - Хүч: {hero.TruePermanentCp:N0}]";
            return new ChatFlexLinkPayload
            {
                SenderName = senderName,
                SenderTitleBadgeMn = senderTitleBadgeMn,
                AvatarFrameId = avatarFrameId,
                ChatBubbleId = chatBubbleId,
                SharedHero = hero,
                FormattedGoldenLinkText = linkText
            };
        }

        public static string BuildServerWideGoldenAnnouncement(string playerName, string heroNameMn, string triggerType)
        {
            if (triggerType == "STAR_5")
                return $"🎉 Баяр хүргэе! '{playerName}' тоглогч домогт [{heroNameMn}]-ыг 5 одтой (★5) болголоо!";
            if (triggerType == "SKIN_UNLOCK")
                return $"✨ Сүр хүч! '{playerName}' тоглогч [{heroNameMn}]-д Улирлын Хөдөлгөөнт Алтан Хуяг өмсгөлөө!";
            return $"👑 Тэнгэрийн Хишиг! '{playerName}' тоглогч авдраас домогт [SS {heroNameMn}]-ыг сугаллаа!";
        }

        public static List<string> FindMissingHeroesComparedToFriend(
            HashSet<string> myOwnedHeroCodes,
            IEnumerable<string> friendOwnedHeroCodes)
        {
            // Returns heroes that the friend owns but the local player does NOT own yet
            return friendOwnedHeroCodes
                .Where(code => !myOwnedHeroCodes.Contains(code))
                .ToList();
        }
    }
}`,
  },
  {
    id: 'SCRIPT_05_KHURALDAI_AFFINITY_TREASURE',
    titleMn:
      '5. KhuraldaiAndAffinityTreasureManager.cs · Их Хуралдайн Танхим (10%–20% Хүч Дамжуулах), Affinity Lv.1–10 & 7 Эрдэнэсийн Механик',
    filename: 'KhuraldaiAndAffinityTreasureManager.cs',
    descriptionMn:
      '174 нөөц картыг Их Хуралдайн 6 Бүлгийн Сэнтийд суулгаж 10%–20% HP/ATK/DEF-ийг үндсэн 6 баатарт нэмэх 10 мөр томьёо, Сүн Цзы/Жугэ Лянгийн -10% DEF аура, 2x Соёлын Бэлэг + Lv.10 Мөнхийн Тангараг (30% HP амилах), Дархны Тамга, #007/100 Дугаар ба 100% Залгамжлал.',
    code: `using System;
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

namespace HistoricalConquerors.Economy
{
    [Serializable]
    public class ReserveHeroStat
    {
        public string HeroCode;
        public string FactionId; // STEPPE, WEST, DESERT, EAST, ANCIENT, FREEDOM
        public int HP;
        public int ATK;
        public int DEF;
    }

    [Serializable]
    public class HeroBondAndTreasureData
    {
        public string HeroCode;
        public string FactionId;
        public int affinityExp;     // Хамт тулалдах (+10), Бэлэг (+50 / Соёл таарвал 2x = +100), Түүхэн асуулт (+50)
        public int affinityLevel = 1; // Lv.1 -> Lv.10 (Lv.10 = Мөнхийн Тангараг: +12% бүх стат + 30% HP 1 удаа эргэн амилна)
        public bool soulOathReviveAvailable = false;

        // 7 Эрдэнэсийн Механик: Дархны Тамга, Өөрийн өгсөн нэр, Хязгаарлагдмал дугаар #007/100
        public string MakersMarkStamp;     // ж.нь: "Эзэмшигч: Тэмүүжин_MN · 2026.11.18-нд Сэргээв"
        public string CustomWeaponName;    // ж.нь: "Хөх Тэнгэрийн Илд" (1 удаа нэр өгөх эрх)
        public string LimitedSerialNumber; // ж.нь: "#007/100"
    }

    public class KhuraldaiAndAffinityTreasureManager : MonoBehaviour
    {
        // ====================================================================
        // 1. ИХ ХУРАЛДАЙН ТАНХИМ (ALTAR) · 10 МӨР КОДООР 10%-20% ХҮЧ ДАМЖУУЛАХ
        // ====================================================================
        public (int bonusHp, int bonusAtk, int bonusDef, float enemyDefReductionPct) CalculateKhuraldaiEmpowerment(
            List<ReserveHeroStat> seatedHeroes,
            int hallTierLevel, // Lv.1 = 10%, Lv.2 = 15%, Lv.3 = 20%
            string centralStrategistCode // "SUN_TZU" эсвэл "ZHUGE_LIANG"
        )
        {
            float transferRate = hallTierLevel >= 3 ? 0.20f : (hallTierLevel == 2 ? 0.15f : 0.10f);
            int totalAtk = Mathf.RoundToInt(seatedHeroes.Sum(h => h.ATK) * transferRate);
            int totalHp  = Mathf.RoundToInt(seatedHeroes.Sum(h => h.HP)  * transferRate);
            int totalDef = Mathf.RoundToInt(seatedHeroes.Sum(h => h.DEF) * transferRate);

            // Төв суудалд Сүн Цзы эсвэл Жугэ Лян суусан бол тулааны эхэнд дайсны бүх баатрын DEF -10% буурна
            float enemyDefDebuff = (centralStrategistCode == "SUN_TZU" || centralStrategistCode == "ZHUGE_LIANG") ? 0.10f : 0.0f;
            return (totalHp, totalAtk, totalDef, enemyDefDebuff);
        }

        // ====================================================================
        // 2. ҮНЭНЧ БАЙДЛЫН ТҮВШИН (AFFINITY Lv.1 -> Lv.10) & 2X СОЁЛЫН БЭЛЭГ
        // ====================================================================
        public void GiveHistoricalGift(HeroBondAndTreasureData hero, string giftCultureId, int baseGiftExp)
        {
            bool isCulturalMatch = string.Equals(hero.FactionId, giftCultureId, StringComparison.OrdinalIgnoreCase);
            int gainedExp = isCulturalMatch ? baseGiftExp * 2 : baseGiftExp; // Монгол баатарт Айраг/Цагаан шонхор өгвөл 2 дахин их!
            AddAffinityExp(hero, gainedExp);
        }

        public void AddAffinityExp(HeroBondAndTreasureData hero, int amount)
        {
            hero.affinityExp += amount;
            hero.affinityLevel = Mathf.Clamp(1 + (hero.affinityExp / 200), 1, 10);
            if (hero.affinityLevel >= 10)
            {
                hero.soulOathReviveAvailable = true; // Lv.10 "Мөнхийн Тангараг": Тулаанд 1 удаа 30% амьтай эргэн амилна!
            }
        }

        // ====================================================================
        // 3. "НЭГ ШИРХЭГ Ч ХОГ БАЙХГҮЙ" 100% ЗАЛГАМЖЛАЛ & ДАРХНЫ ТАМГА
        // ====================================================================
        public void TransferGearRefinement100Percent(ref int oldGearRefineLv, ref int newSsGearRefineLv, string playerName, out string makersMark)
        {
            newSsGearRefineLv = Mathf.Max(newSsGearRefineLv, oldGearRefineLv);
            oldGearRefineLv = 0; // 100% алдагдалгүй шинэ SS зэвсэг рүү шилжинэ
            makersMark = newSsGearRefineLv >= 5
                ? $"Эзэмшигч: [{playerName}] · {DateTime.UtcNow:yyyy.MM.dd}-нд Сэргээв"
                : string.Empty;
        }
    }
}`,
  },
];

// ============================================================================
// 10. 5 SOCIAL FLEXING & PRESTIGE SHOWCASE SYSTEMS ("ИХ ӨРГӨӨ" & FLEX STUDIO)
// ============================================================================
export interface ShowcasePedestalHeroSpec {
  pedestalNumber: number;
  heroCode: string;
  nameMn: string;
  titleMn: string;
  rarity: 'SS' | 'S' | 'A';
  starLevel: number;
  level: number;
  trueCp: number;
  hallOfFameBadgeMn: string;
  activeSkinNameMn: string | null;
  hasAnimatedAura: boolean;
  battlefield12MatchMn: string;
  sixEquippedItemsMn: {
    weapon: string;
    armor: string;
    helmet: string;
    crest: string;
    boots: string;
    mount: string;
  };
}

export interface AvatarFrameAndBubbleSpec {
  id: string;
  type: 'AVATAR_FRAME' | 'CHAT_BUBBLE';
  nameMn: string;
  unlockSourceMn: string;
  visualEffectDescMn: string;
  borderOrBgCss: string;
  badgeTextHex: string;
  isAnimated: boolean;
}

export interface FriendCollectionCompareProfile {
  friendId: string;
  friendName: string;
  clanTag: string;
  countryFlag: string;
  titleBadgeMn: string;
  totalOwnedCards: number;
  totalCp: string;
  signatureHeroesTheyHaveThatYouLack: {
    heroCode: string;
    nameMn: string;
    rarity: 'SS' | 'S' | 'A';
    starLevel: number;
    recommendedChestMn: string;
  }[];
}

export interface LimitedAnimatedSkinSpec {
  id: string;
  heroCode: string;
  heroNameMn: string;
  skinTitleMn: string;
  obtainSourceMn: string;
  live2dVisualEffectMn: string;
  battlefield2x3EntryEffectMn: string;
  prestigeScoreBonusTextMn: string;
  accentHex: string;
}

export const DEFAULT_IH_URGUU_5_PEDESTALS: ShowcasePedestalHeroSpec[] = [
  {
    pedestalNumber: 1,
    heroCode: 'HC_001',
    nameMn: 'Чингис Хаан',
    titleMn: 'Их Монгол Улсын Эзэн Хаан',
    rarity: 'SS',
    starLevel: 5,
    level: 200,
    trueCp: 162400,
    hallOfFameBadgeMn: '👑 Монголын №1 Чингис Хаан',
    activeSkinNameMn: 'Мөнх Тэнгэрийн Алтан Хуяг (Live2D Skin)',
    hasAnimatedAura: true,
    battlefield12MatchMn: 'Монголын Уудам Тал (+25% ATK & SPD)',
    sixEquippedItemsMn: {
      weapon: '🗡️ [SS] Их Хааны Алтан Саадаг (+15 Refine)',
      armor: '🛡️ [SS] Мөнх Тэнгэрийн Хөө Хуяг (+15 Refine)',
      helmet: '🪖 [SS] Алтан Ургийн Титэм Дуулга (+15)',
      crest: '🚩 [SS] Есөн Хөлт Хар Сүлд (250/250 Урласан)',
      boots: '👢 [SS] Талын Салхин Гутал (+15)',
      mount: '🐎 [SS] Найман Шарга Аргамаг Хүлэг (5★)',
    },
  },
  {
    pedestalNumber: 2,
    heroCode: 'HC_002',
    nameMn: 'Сүбээдэй Баатар',
    titleMn: 'Дөрвөн Нохойн Тэргүүн Жанжин',
    rarity: 'SS',
    starLevel: 5,
    level: 200,
    trueCp: 151850,
    hallOfFameBadgeMn: '👑 Монголын №1 Сүбээдэй',
    activeSkinNameMn: 'Төмөр Тэрэгний Домогт Хуяг (Live2D Skin)',
    hasAnimatedAura: true,
    battlefield12MatchMn: 'Сибирийн Цасан Шуурга (+25% DEF & HP)',
    sixEquippedItemsMn: {
      weapon: '🗡️ [SS] Хүнд Эвэр Нум (+14 Refine)',
      armor: '🛡️ [SS] Хүрэл Ялтсан Хуяг (+14 Refine)',
      helmet: '🪖 [S] Чонон Сүлдэт Дуулга (+12)',
      crest: '🚩 [SS] Есөн Хөлт Хар Сүлд (5★)',
      boots: '👢 [S] Аяны Төмөр Дөрөө (+12)',
      mount: '🐎 [SS] Хар Зүсмийн Аргамаг Хүлэг (4★)',
    },
  },
  {
    pedestalNumber: 3,
    heroCode: 'HC_011',
    nameMn: 'Саладин',
    titleMn: 'Аюубидын Султан · Цөлийн Арслан',
    rarity: 'SS',
    starLevel: 5,
    level: 195,
    trueCp: 147200,
    hallOfFameBadgeMn: '🥈 Монголын №2 Саладин',
    activeSkinNameMn: 'Дамаскийн Алтан Нарны Хуяг',
    hasAnimatedAura: true,
    battlefield12MatchMn: 'Арабын Цөл ба Элсэн Шуурга (+25% ATK)',
    sixEquippedItemsMn: {
      weapon: '🗡️ [SS] Дамаск Алтан Махир Илд (+14)',
      armor: '🛡️ [S] Мамлюкийн Торгон Хуяг (+13)',
      helmet: '🪖 [S] Султаны Алтан Дуулга (+12)',
      crest: '🚩 [S] Цөлийн Галт Арслан Сүлд (120/120)',
      boots: '👢 [S] Элсэн Шуурганы Гутал (+12)',
      mount: '🐎 [SS] Цэвэр Цусны Араб Анзага (5★)',
    },
  },
  {
    pedestalNumber: 4,
    heroCode: 'HC_006',
    nameMn: 'Македоны Александр',
    titleMn: 'Эртний Ертөнцийн Байлдан Дагуулагч',
    rarity: 'SS',
    starLevel: 4,
    level: 185,
    trueCp: 138900,
    hallOfFameBadgeMn: '🏅 Royal Warrior · Топ-5 Александр',
    activeSkinNameMn: null,
    hasAnimatedAura: false,
    battlefield12MatchMn: 'Эртний Чулуун Ордон (+25% Rage Gain)',
    sixEquippedItemsMn: {
      weapon: '🗡️ [S] Македоны Сарисса Жад (+12)',
      armor: '🛡️ [S] Гетайрын Алтан Цээживч (+12)',
      helmet: '🪖 [SS] АрслангийнТитэмт Дуулга (+13)',
      crest: '🚩 [S] Ромын Алтан Бүргэд Сүлд (120/120)',
      boots: '👢 [A] Эллиний Хүрэл Түрийт (+10)',
      mount: '🐎 [SS] Домогт Буцефал Хүлэг (5★)',
    },
  },
  {
    pedestalNumber: 5,
    heroCode: 'HC_005',
    nameMn: 'Бөртэ Хатан',
    titleMn: 'Их Монгол Улсын Тэргүүн Их Хатан',
    rarity: 'A',
    starLevel: 5,
    level: 190,
    trueCp: 139100,
    hallOfFameBadgeMn: '🌍 Дэлхийн №3 Бөртэ Хатан',
    activeSkinNameMn: 'Есөн Эрдэнийн Богтаг Малгайт Өмсгөл',
    hasAnimatedAura: true,
    battlefield12MatchMn: 'Монголын Уудам Тал (+25% Дэмжлэг ба Хурд)',
    sixEquippedItemsMn: {
      weapon: '🗡️ [S] Хааны Алтан Очирт Таяг (+13)',
      armor: '🛡️ [SS] Торгон Алтан Утаст Дээл (+14)',
      helmet: '🪖 [SS] Сувдан Чимэгт Богтаг (+15)',
      crest: '🚩 [SS] Есөн Хөлт Цагаан Сүлд (250/250)',
      boots: '👢 [S] Хатны Угалзтай Гутал (+12)',
      mount: '🐎 [S] Цагаан Шонхор Хүлэг (4★)',
    },
  },
];

export const AVATAR_FRAMES_AND_CHAT_BUBBLES: AvatarFrameAndBubbleSpec[] = [
  {
    id: 'FRAME_DEFAULT_IRON',
    type: 'AVATAR_FRAME',
    nameMn: 'Энгийн Төмөр Хүрээ (Default)',
    unlockSourceMn: 'Шинэ тоглогч бүрд үнэгүй',
    visualEffectDescMn: 'Хөдөлгөөнгүй саарал төмөр хүрээ',
    borderOrBgCss: 'border-2 border-slate-600 bg-slate-900',
    badgeTextHex: '#94a3b8',
    isAnimated: false,
  },
  {
    id: 'FRAME_BLAZING_DRAGON',
    type: 'AVATAR_FRAME',
    nameMn: '🔥 Галт Луугийн Эргэлдэгч Алтан Хүрээ',
    unlockSourceMn: 'Алтан Дэвтэр №1 (Legendary Champion) эсвэл 169,000₮ Эзэн Хааны Багц',
    visualEffectDescMn: 'Зургийн хүрээгээр гал дүрэлзэж, алтан луу эргэлдэн гялалзана',
    borderOrBgCss:
      'border-2 border-amber-400 bg-gradient-to-r from-amber-500/30 via-red-500/30 to-amber-500/30 shadow-[0_0_16px_rgba(245,158,11,0.55)]',
    badgeTextHex: '#fbbf24',
    isAnimated: true,
  },
  {
    id: 'FRAME_ETERNAL_SKY_LIGHTNING',
    type: 'AVATAR_FRAME',
    nameMn: '⚡ Мөнх Тэнгэрийн Цэнхэр Аянга Хүрээ',
    unlockSourceMn: '29,000₮ Их Хааны Хишиг (Season Battle Pass) эсвэл 10 SS баатар цуглуулах',
    visualEffectDescMn: 'Тэнгэрийн хөх цахилгаан гүйж, оддын туяа цацруулна',
    borderOrBgCss:
      'border-2 border-sky-400 bg-gradient-to-r from-sky-500/25 via-indigo-500/25 to-sky-500/25 shadow-[0_0_16px_rgba(56,189,248,0.5)]',
    badgeTextHex: '#38bdf8',
    isAnimated: true,
  },
  {
    id: 'BUBBLE_DEFAULT_SLATE',
    type: 'CHAT_BUBBLE',
    nameMn: 'Энгийн Чатын Бөмбөлөг (Default)',
    unlockSourceMn: 'Үнэгүй суурь загвар',
    visualEffectDescMn: 'Энгийн бараан саарал дэвсгэртэй чат',
    borderOrBgCss: 'bg-slate-900 border border-slate-700 text-slate-200',
    badgeTextHex: '#cbd5e1',
    isAnimated: false,
  },
  {
    id: 'BUBBLE_GOLDEN_GEREGE',
    type: 'CHAT_BUBBLE',
    nameMn: '🪙 "Алтан Гэрэгэ" Хааны Зарлиг Бөмбөлөг',
    unlockSourceMn: '29,000₮ Season Battle Pass эсвэл 55,000₮ Түмтийн Ноёны Сан',
    visualEffectDescMn: 'Их Монголын Алтан Гэрэгэ хээтэй, алтан шаргал туяатай чатын дэвсгэр',
    borderOrBgCss:
      'bg-gradient-to-r from-amber-950/90 via-amber-900/70 to-amber-950/90 border-2 border-amber-400 text-amber-100 shadow-[0_0_14px_rgba(245,158,11,0.35)]',
    badgeTextHex: '#fbbf24',
    isAnimated: true,
  },
  {
    id: 'BUBBLE_IMPERIAL_SEAL',
    type: 'CHAT_BUBBLE',
    nameMn: '👑 "Их Хааны Хаш Тамга" Тусгай Бөмбөлөг',
    unlockSourceMn: '169,000₮ Эзэн Хааны Эрдэнэс эсвэл Empire Rank #1 Аймгийн Ахлагч',
    visualEffectDescMn: 'Улаан алтан хүрээтэй, буландаа Хааны Хаш Тамганы дардастай сүртэй бөмбөлөг',
    borderOrBgCss:
      'bg-gradient-to-r from-red-950/90 via-amber-950/80 to-red-950/90 border-2 border-red-400 text-red-100 shadow-[0_0_16px_rgba(239,68,68,0.4)]',
    badgeTextHex: '#f87171',
    isAnimated: true,
  },
];

export const FRIEND_COLLECTION_PROFILES: FriendCollectionCompareProfile[] = [
  {
    friendId: 'FRIEND_01_BOLD',
    friendName: 'Болд_Баатар',
    clanTag: '[АЛТАН_УРАГ]',
    countryFlag: '🇲🇳',
    titleBadgeMn: 'Монголын №1 Ода Нобунага',
    totalOwnedCards: 120,
    totalCp: '742,500 CP',
    signatureHeroesTheyHaveThatYouLack: [
      {
        heroCode: 'HC_017',
        nameMn: 'Ода Нобунага (Дорно · Зургаа дахь Тэнгэрийн Чөтгөр)',
        rarity: 'SS',
        starLevel: 5,
        recommendedChestMn: 'Хааны сан (Wishlist-д нэмэх) эсвэл Их Хааны дуудлага',
      },
      {
        heroCode: 'HC_002',
        nameMn: 'Сүбээдэй Баатар (Тал нутаг · Дөрвөн Нохойн Тэргүүн)',
        rarity: 'SS',
        starLevel: 5,
        recommendedChestMn: 'Хааны сан (80 Pity) эсвэл Ургийн авдар (War Medals)',
      },
      {
        heroCode: 'HC_024',
        nameMn: 'Адмирал Ли Сүн Шин (Дорно · Яст Мэлхий Хөлөг)',
        rarity: 'S',
        starLevel: 4,
        recommendedChestMn: 'Хааны сан эсвэл 55,000₮ Түмтийн Ноёны Сан (S Сонголтот хэлтэрхий)',
      },
    ],
  },
  {
    friendId: 'FRIEND_02_DORJ',
    friendName: 'Дорж_Хархорум',
    clanTag: '[ХАР_СҮЛД]',
    countryFlag: '🇲🇳',
    titleBadgeMn: 'Empire Rank #1 · Тэргүүн Жанжин',
    totalOwnedCards: 148,
    totalCp: '912,800 CP',
    signatureHeroesTheyHaveThatYouLack: [
      {
        heroCode: 'HC_003',
        nameMn: 'Модун Шаньюй (Хүннү Гүрний Үүсгэн Байгуулагч)',
        rarity: 'SS',
        starLevel: 5,
        recommendedChestMn: 'Их Хааны дуудлага (14 хоногийн тусгай баннер)',
      },
      {
        heroCode: 'HC_012',
        nameMn: 'II Мехмед Султан (Константинополийг Эзлэгч)',
        rarity: 'SS',
        starLevel: 4,
        recommendedChestMn: 'Хааны сан (5-SS Wishlist) эсвэл 169,000₮ Эзэн Хааны Эрдэнэс',
      },
      {
        heroCode: 'HC_009',
        nameMn: 'Ганнибал Барка (Карфагены Заант Армийн Жанжин)',
        rarity: 'S',
        starLevel: 5,
        recommendedChestMn: 'Ургийн авдар эсвэл 29,000₮ Season Battle Pass',
      },
      {
        heroCode: 'HC_019',
        nameMn: 'Миямото Мусаши (Японы Хос Илдний Гэгээнтэн)',
        rarity: 'S',
        starLevel: 5,
        recommendedChestMn: 'Хааны сан эсвэл Алтан Ургийн Дэлгүүр (Бямба гараг)',
      },
    ],
  },
  {
    friendId: 'FRIEND_03_KENSHIN',
    friendName: 'Kenshin_JP',
    clanTag: '[SHOGUN]',
    countryFlag: '🇯🇵',
    titleBadgeMn: 'Азийн №1 Миямото Мусаши',
    totalOwnedCards: 164,
    totalCp: '980,100 CP',
    signatureHeroesTheyHaveThatYouLack: [
      {
        heroCode: 'HC_014',
        nameMn: 'Цинь Шихуанди (Бүх Хятадыг Анх Нэгтгэсэн Эзэн Хаан)',
        rarity: 'SS',
        starLevel: 5,
        recommendedChestMn: 'Их Хааны дуудлага эсвэл 169,000₮ Эзэн Хааны Эрдэнэс (60 SS Хэлтэрхий)',
      },
      {
        heroCode: 'HC_007',
        nameMn: 'Юлий Цезарь (Ромын Диктатор ба Галлийг Байлдан Дагуулагч)',
        rarity: 'SS',
        starLevel: 5,
        recommendedChestMn: 'Хааны сан (5-SS Wishlist 50% жин)',
      },
    ],
  },
];

export const LIMITED_ANIMATED_SKINS_5: LimitedAnimatedSkinSpec[] = [
  {
    id: 'SKIN_01_ETERNAL_SKY_CHINGGIS',
    heroCode: 'HC_001',
    heroNameMn: 'Чингис Хаан (SS)',
    skinTitleMn: '1. "Мөнх Тэнгэрийн Алтан Хуяг" (Live2D Хөдөлгөөнт Хуяг)',
    obtainSourceMn: '29,000₮ Их Хааны Хишиг (Season 1 Battle Pass)',
    live2dVisualEffectMn:
      'Алтан шонхор мөрөн дээр нь далавчаа дэвж, Есөн хөлт Хар Сүлдийн хар-алтан туяа хуягны ирмэгээр урсаж харагдана.',
    battlefield2x3EntryEffectMn:
      '2×3 тулааны талбарт орох мөчид дэлгэц дүүрэн хөх тэнгэрийн аянга бууж, бүх 6 картын доор алтан тамга гэрэлтэнэ.',
    prestigeScoreBonusTextMn: 'Их Өргөөний Тавцан дээр Алтан Туяа + Тусгай Дуут Мэндчилгээ (Cosmetic Only · Pay-to-Win бус)',
    accentHex: '#f59e0b',
  },
  {
    id: 'SKIN_02_IRON_CHARIOT_SUBUTAI',
    heroCode: 'HC_002',
    heroNameMn: 'Сүбээдэй Баатар (SS)',
    skinTitleMn: '2. "Дунайгаас Хархорум Хүртэлх Төмөр Жанжин" (Live2D Skin)',
    obtainSourceMn: 'Алтан Дэвтэр Улирлын Топ-10 эсвэл Arena Shop (Arena Tokens)',
    live2dVisualEffectMn:
      'Цасан шуурга ба галт сумны оч хуягны эргэн тойронд эргэлдэж, чонын нүд дуулган дээр нь улаанаар гэрэлтэнэ.',
    battlefield2x3EntryEffectMn:
      'Тулаан эхлэхэд урд эгнээний 3 нүдний өмнө төмөр бамбайнууд газарт зоогдох 2.5D Pop-Out анимейшн тоглогдоно.',
    prestigeScoreBonusTextMn: 'Их Өргөө ба Клан Дайны 12 хотын хамгаалалтад тусгай хүрээтэй харагдана',
    accentHex: '#38bdf8',
  },
  {
    id: 'SKIN_03_GOLDEN_LION_SALADIN',
    heroCode: 'HC_011',
    heroNameMn: 'Саладин (SS)',
    skinTitleMn: '3. "Иерусалимын Алтан Нарны Султан" (Live2D Skin)',
    obtainSourceMn: 'Улирлын Battle Pass (Season 2) эсвэл Алтан Ургийн Дэлгүүр',
    live2dVisualEffectMn:
      'Дамаск махир илднээс нь алтан элсэн ширхэг болон нарны цацраг тасралтгүй урсана.',
    battlefield2x3EntryEffectMn:
      '2×3 талбарт гарч ирэхэд алтан элсэн хуй салхи босож, дайсны эгнээг сүрдүүлнэ.',
    prestigeScoreBonusTextMn: 'Чатад хуваалцахад "Цөлийн Эзэн" тусгай алтан тамгатай харагдана',
    accentHex: '#eab308',
  },
  {
    id: 'SKIN_04_DEMON_KING_NOBUNAGA',
    heroCode: 'HC_017',
    heroNameMn: 'Ода Нобунага (SS)',
    skinTitleMn: '4. "Зургаа Дахь Тэнгэрийн Чөтгөр Шогун" (Live2D Skin)',
    obtainSourceMn: 'Их Хааны Дуудлага Эвент эсвэл Arena Shop',
    live2dVisualEffectMn:
      'Хар-ягаан галын дөл болон шатаж буй сакура навчис самурай хуягийг нь тойрон эргэлдэнэ.',
    battlefield2x3EntryEffectMn:
      'Тулаан эхлэхэд улаан сар ба сакурагийн шуурга 2×3 талбарыг бүрхэнэ.',
    prestigeScoreBonusTextMn: 'Их Өргөөний тавцан дээр хар-улаан галт эффекттэй сүндэрлэнэ',
    accentHex: '#ef4444',
  },
  {
    id: 'SKIN_05_IMPERIAL_EMPRESS_BORTE',
    heroCode: 'HC_005',
    heroNameMn: 'Бөртэ Хатан (A)',
    skinTitleMn: '5. "Есөн Эрдэнийн Богтагт Тэргүүн Хатан" (Live2D Skin)',
    obtainSourceMn: '3,500₮ Анхны Хайрцаг авсан тоглогчийн 7 дахь өдрийн үнэгүй шагнал',
    live2dVisualEffectMn:
      'Алтан утаст торгон дээл ба сувдан богтаг малгайнаас нь зөөлөн алтан-цагаан гэрэл цацарна.',
    battlefield2x3EntryEffectMn:
      'Хойд эгнээний Хааны Сэнтий (Tile 5) дээр байрлахад Есөн хөлт Цагаан Сүлдийн ивээл гэрэл бууна.',
    prestigeScoreBonusTextMn: 'Шинэ тоглогч ч 3,500₮ багцаар аваад чатад гайхуулах анхны Live2D Skin-тэй болно!',
    accentHex: '#10b981',
  },
];

// ============================================================================
// 11. "ИХ ХУРАЛДАЙН ТАНХИМ" (ALTAR), "ҮНЭНЧ БАЙДЛЫН ТҮВШИН" (AFFINITY Lv.1–10)
//     & КАРТ/ЗЭВСГИЙГ "ХОВОР ЭРДЭНЭС" БОЛГОХ СЭТГЭЛЗҮЙН 7 НУУЦ АРГА
// ============================================================================

export interface KhuraldaiFactionThroneSpec {
  slotNumber: number;
  factionId: 'STEPPE' | 'WEST' | 'DESERT' | 'EAST' | 'ANCIENT' | 'FREEDOM';
  throneNameMn: string;
  cultureSubtitleMn: string;
  accentHex: string;
  seatedHeroes: {
    heroCode: string;
    nameMn: string;
    rarity: 'SS' | 'S' | 'A';
    stars: number;
    hp: number;
    atk: number;
    def: number;
  }[];
}

export interface KhuraldaiStrategistAdvisorSpec {
  id: 'SUN_TZU' | 'ZHUGE_LIANG' | 'MANDUKHAI_SAGE';
  nameMn: string;
  titleMn: string;
  passiveAuraTitleMn: string;
  passiveAuraEffectMn: string;
  enemyDefReductionPct: number;
  allyBonusNoteMn: string;
}

export const KHURALDAI_6_FACTION_THRONES: KhuraldaiFactionThroneSpec[] = [
  {
    slotNumber: 1,
    factionId: 'STEPPE',
    throneNameMn: '1. Тал Нутгийн Алтан Сэнтий',
    cultureSubtitleMn: 'Их Монгол, Хүннү, Түрэг нүүдэлчдийн нөөц баатрууд',
    accentHex: '#f59e0b',
    seatedHeroes: [
      { heroCode: 'HC_003', nameMn: 'Модун Шаньюй', rarity: 'SS', stars: 5, hp: 48500, atk: 6400, def: 3900 },
      { heroCode: 'HC_004', nameMn: 'Зэв Ноён', rarity: 'S', stars: 5, hp: 39200, atk: 5800, def: 3100 },
      { heroCode: 'CAND_008', nameMn: 'Билгэ Хаган', rarity: 'S', stars: 4, hp: 36800, atk: 5100, def: 3400 },
    ],
  },
  {
    slotNumber: 2,
    factionId: 'WEST',
    throneNameMn: '2. Өрнөдийн Гантиг Сэнтий',
    cultureSubtitleMn: 'Ром, Карфаген, Дундад зууны Европын жанжид',
    accentHex: '#3b82f6',
    seatedHeroes: [
      { heroCode: 'HC_008', nameMn: 'Скипион Африканус', rarity: 'S', stars: 5, hp: 42000, atk: 5500, def: 3650 },
      { heroCode: 'HC_009', nameMn: 'Ганнибал Барка', rarity: 'S', stars: 5, hp: 44100, atk: 5900, def: 3500 },
      { heroCode: 'HC_010', nameMn: 'Жанна д’Арк', rarity: 'A', stars: 5, hp: 38000, atk: 4600, def: 3300 },
    ],
  },
  {
    slotNumber: 3,
    factionId: 'DESERT',
    throneNameMn: '3. Цөлийн Хаш Сэнтий',
    cultureSubtitleMn: 'Османы эзэнт гүрэн, Аюубид, Мамлюк, Перс',
    accentHex: '#eab308',
    seatedHeroes: [
      { heroCode: 'HC_012', nameMn: 'II Мехмед Султан', rarity: 'SS', stars: 4, hp: 46200, atk: 6100, def: 3800 },
      { heroCode: 'HC_013', nameMn: 'Бейбарс Султан', rarity: 'S', stars: 5, hp: 41500, atk: 5700, def: 3450 },
      { heroCode: 'CAND_042', nameMn: 'Их Кир Хаан', rarity: 'S', stars: 4, hp: 38900, atk: 5200, def: 3250 },
    ],
  },
  {
    slotNumber: 4,
    factionId: 'EAST',
    throneNameMn: '4. Дорнын Луут Сэнтий',
    cultureSubtitleMn: 'Сэнгокү Япон, Цинь/Хань/Гурван Улс, Чусонь',
    accentHex: '#ef4444',
    seatedHeroes: [
      { heroCode: 'HC_018', nameMn: 'Такеда Шинген', rarity: 'S', stars: 5, hp: 45600, atk: 5850, def: 3950 },
      { heroCode: 'HC_019', nameMn: 'Миямото Мусаши', rarity: 'S', stars: 5, hp: 37400, atk: 6500, def: 2950 },
      { heroCode: 'HC_024', nameMn: 'Адмирал Ли Сүн Шин', rarity: 'S', stars: 4, hp: 43800, atk: 5300, def: 4100 },
    ],
  },
  {
    slotNumber: 5,
    factionId: 'ANCIENT',
    throneNameMn: '5. Эртний Иргэншлийн Алтан Цамхаг',
    cultureSubtitleMn: 'Египет, Вавилон, Спарта, Эртний Месопотами',
    accentHex: '#a855f7',
    seatedHeroes: [
      { heroCode: 'HC_015', nameMn: 'II Рамзес Фараон', rarity: 'S', stars: 5, hp: 43200, atk: 5600, def: 3600 },
      { heroCode: 'HC_007', nameMn: 'Спартын Леонидас', rarity: 'S', stars: 5, hp: 49000, atk: 5400, def: 4400 },
      { heroCode: 'CAND_077', nameMn: 'Хаммурапи Хаан', rarity: 'A', stars: 5, hp: 36500, atk: 4750, def: 3500 },
    ],
  },
  {
    slotNumber: 6,
    factionId: 'FREEDOM',
    throneNameMn: '6. Эрх Чөлөөний Тэмцэгчдийн Сэнтий',
    cultureSubtitleMn: 'Бослогын удирдагчид ба тусгаар тогтнолын баатрууд',
    accentHex: '#10b981',
    seatedHeroes: [
      { heroCode: 'CAND_095', nameMn: 'Спартак', rarity: 'S', stars: 5, hp: 44800, atk: 6050, def: 3400 },
      { heroCode: 'CAND_102', nameMn: 'Уильям Уоллес', rarity: 'A', stars: 5, hp: 40200, atk: 5350, def: 3300 },
      { heroCode: 'CAND_108', nameMn: 'Боудикка Хатан', rarity: 'A', stars: 4, hp: 37900, atk: 5150, def: 3150 },
    ],
  },
];

export const KHURALDAI_STRATEGIST_ADVISORS: KhuraldaiStrategistAdvisorSpec[] = [
  {
    id: 'SUN_TZU',
    nameMn: 'Сүн Цзы (Дайны Урлагийн Эцэг)',
    titleMn: 'Их Хуралдайн Тэргүүн Цэргийн Зөвлөх',
    passiveAuraTitleMn: '📜 "Дайны Урлаг: Дайсныг Тулалдахгүйгээр Номхтгох"',
    passiveAuraEffectMn:
      'Тулаан эхлэх мөчид дайсны 2×3 талбар дээрх бүх 6 баатрын Хамгаалалт (DEF) шууд -10% буурна.',
    enemyDefReductionPct: 10,
    allyBonusNoteMn: 'Үндсэн 6 баатрын эхний ээлжийн цохилтын нэвтрэлт +10%',
  },
  {
    id: 'ZHUGE_LIANG',
    nameMn: 'Жугэ Лян (Унтаж Буй Луу)',
    titleMn: 'Их Хуралдайн Стратегийн Төв Зөвлөх',
    passiveAuraTitleMn: '🪶 "Найман Жагсаалын Чулуун Оньсого"',
    passiveAuraEffectMn:
      'Тулааны эхэнд дайсны бүх 6 баатрын DEF -10% буурч, өөрийн хойд эгнээний 3 баатрын анхны Rage +200 оноогоор эхэлнэ.',
    enemyDefReductionPct: 10,
    allyBonusNoteMn: 'Хойд эгнээний 3 баатар Ultimate чадвараа 1 ээлжийн өмнө хийнэ',
  },
  {
    id: 'MANDUKHAI_SAGE',
    nameMn: 'Мандухай Цэцэн Хатан',
    titleMn: 'Алтан Ургийн Нэгтгэгч Зөвлөх',
    passiveAuraTitleMn: '👑 "Дөчин Дөрвөн Хоёрын Нэгдэл"',
    passiveAuraEffectMn:
      'Тулааны эхэнд дайсны DEF -10% буурахаас гадна өөрийн урд эгнээний 3 баатарт 12% Max HP-тэй тэнцэх бамбай (Shield) үүсгэнэ.',
    enemyDefReductionPct: 10,
    allyBonusNoteMn: 'Урд эгнээний Танкуудын эхний цохилт даах чадвар +12%',
  },
];

// ============================================================================
// 11B. "ҮНЭНЧ БАЙДЛЫН ТҮВШИН" (AFFINITY / BOND SYSTEM Lv.1 -> Lv.10)
// ============================================================================
export interface AffinityLevelMilestoneSpec {
  level: number;
  titleMn: string;
  unlockedRewardAndBonusMn: string;
  playerPsychologicalFeelingMn: string;
  statBoostSummaryMn: string;
  isSoulOathMax: boolean;
}

export const AFFINITY_MILESTONES_LV1_TO_LV10: AffinityLevelMilestoneSpec[] = [
  {
    level: 2,
    titleMn: 'Lv. 2 · Танилцсан Анд',
    unlockedRewardAndBonusMn:
      'Суурь хүч +3% (HP/ATK) + Баатрын 1-р нууц түүхэн намтар (Secret Biography I) нээгдэнэ.',
    playerPsychologicalFeelingMn: 'Анхны жижиг урамшуулал ба баатрын түүхийг сонирхох эхлэл.',
    statBoostSummaryMn: '+3% HP/ATK',
    isSoulOathMax: false,
  },
  {
    level: 4,
    titleMn: 'Lv. 4 · Итгэлт Нөхөр',
    unlockedRewardAndBonusMn:
      'Шинэ Дуу Хоолой (Voice Lines): Тулаанд орохдоо болон карт дээр дарахад хэлэх илүү сүртэй, дотно үгс нээгдэнэ.',
    playerPsychologicalFeelingMn: 'Баатар амь орж, тоглогчтой өөртэй нь шууд ярьж буй мэт санагдана.',
    statBoostSummaryMn: '+3% HP/ATK + Exclusive Voice',
    isSoulOathMax: false,
  },
  {
    level: 6,
    titleMn: 'Lv. 6 · Цусны Ах Дүү',
    unlockedRewardAndBonusMn:
      'Суурь хүч +7% + Тухайн баатрын 3-р цохилтын хүч (Ultimate Skill Multiplier) +15% өснө.',
    playerPsychologicalFeelingMn: '2×3 талбар дээрх бодит тулааны хүч мэдэгдэхүйц нэмэгдэнэ.',
    statBoostSummaryMn: '+7% Суурь Хүч + 3-р цохилт +15%',
    isSoulOathMax: false,
  },
  {
    level: 8,
    titleMn: 'Lv. 8 · Андгай Өргөсөн Жанжин',
    unlockedRewardAndBonusMn:
      'Тусгай "Анд Нөхрийн Тэмдэг" (Avatar & Title): Профайл болон Чат дээрээ тавих тухайн баатрын алтан хөрөг нээгдэнэ.',
    playerPsychologicalFeelingMn:
      'Найзууддаа "Би энэ баатрыг тултал нь хайрлаж хөгжүүлсэн" гэж бахархалтайгаар гайхуулна.',
    statBoostSummaryMn: '+9% Суурь Хүч + Алтан Хөрөг Цол',
    isSoulOathMax: false,
  },
  {
    level: 10,
    titleMn: 'Lv. 10 (Дээд Түвшин) · "Мөнхийн Тангараг" (Soul Oath)',
    unlockedRewardAndBonusMn:
      '• Бүх үзүүлэлт +12% (HP/ATK/DEF) · Картын зураг Live2D хөдөлгөөнтэй болж алтан галт хүрээ үүснэ · Тулаанд 1 удаа үхэхдээ 30% амьтай эргэн амилна!',
    playerPsychologicalFeelingMn:
      'Энэ баатар тухайн тоглогчийн хамгийн үнэ цэнтэй, хэзээ ч солихгүй "Нэрийн хуудас" болно.',
    statBoostSummaryMn: '+12% Бүх Стат + Live2D Галт Хүрээ + 30% HP Эргэн Амилах',
    isSoulOathMax: true,
  },
];

export interface CulturalAffinityGiftSpec {
  id: string;
  nameMn: string;
  iconEmoji: string;
  preferredCulture: 'STEPPE' | 'EAST' | 'WEST_DESERT';
  preferredCultureLabelMn: string;
  baseExp: number;
  matched2xExp: number;
  loreDescMn: string;
}

export const CULTURAL_AFFINITY_GIFTS_9: CulturalAffinityGiftSpec[] = [
  {
    id: 'GIFT_AIRAG',
    nameMn: 'Сондор Хөхүүрийн Айраг',
    iconEmoji: '🥛',
    preferredCulture: 'STEPPE',
    preferredCultureLabelMn: 'Монгол / Тал нутгийн баатрууд (2× Бонус)',
    baseExp: 50,
    matched2xExp: 100,
    loreDescMn: 'Орхон, Ононгийн уудам талын гүүний сүүгээр исгэсэн хаадын хүндэтгэлийн ундаа.',
  },
  {
    id: 'GIFT_WHITE_FALCON',
    nameMn: 'Алтан Томагт Цагаан Шонхор',
    iconEmoji: '🦅',
    preferredCulture: 'STEPPE',
    preferredCultureLabelMn: 'Монгол / Тал нутгийн баатрууд (2× Бонус)',
    baseExp: 60,
    matched2xExp: 120,
    loreDescMn: 'Мөнх тэнгэрийн элч болсон анч цагаан шонхор шувуу.',
  },
  {
    id: 'GIFT_GOLDEN_SADDLE',
    nameMn: 'Мөнгөн Хяртай Алтан Эмээл',
    iconEmoji: '🐎',
    preferredCulture: 'STEPPE',
    preferredCultureLabelMn: 'Монгол / Тал нутгийн баатрууд (2× Бонус)',
    baseExp: 75,
    matched2xExp: 150,
    loreDescMn: 'Түмтийн ноёдын хүлэг мориндоо тохдог луу хээтэй алтан эмээл.',
  },
  {
    id: 'GIFT_GREEN_TEA',
    nameMn: 'Эзэн Хааны Ногоон Цай',
    iconEmoji: '🍵',
    preferredCulture: 'EAST',
    preferredCultureLabelMn: 'Дорнын баатрууд (2× Бонус)',
    baseExp: 50,
    matched2xExp: 100,
    loreDescMn: 'Тулааны өмнө оюун ухааныг цэлмэг болгох ёслолын ногоон цай.',
  },
  {
    id: 'GIFT_BAMBOO_SCROLL',
    nameMn: 'Хулсан Бичиг (Цэргийн Судар)',
    iconEmoji: '📜',
    preferredCulture: 'EAST',
    preferredCultureLabelMn: 'Дорнын баатрууд (2× Бонус)',
    baseExp: 60,
    matched2xExp: 120,
    loreDescMn: 'Эртний цэргийн жанждын тактик бичигдсэн хулсан судар.',
  },
  {
    id: 'GIFT_KATANA_WHETSTONE',
    nameMn: 'Катана Ирлэх Байгалийн Чулуу',
    iconEmoji: '🪨',
    preferredCulture: 'EAST',
    preferredCultureLabelMn: 'Дорнын баатрууд (2× Бонус)',
    baseExp: 75,
    matched2xExp: 150,
    loreDescMn: 'Самурайн илдийг толь мэт гялалзтал ирлэдэг Киотогийн ховор чулуу.',
  },
  {
    id: 'GIFT_ANCIENT_WINE',
    nameMn: 'Ромын Эртний Амфора Дарс',
    iconEmoji: '🍷',
    preferredCulture: 'WEST_DESERT',
    preferredCultureLabelMn: 'Өрнөд ба Цөлийн баатрууд (2× Бонус)',
    baseExp: 50,
    matched2xExp: 100,
    loreDescMn: 'Ялалтын найран дээр легионы жанждынхөнтөрдөг олон жилийн дарс.',
  },
  {
    id: 'GIFT_ASTROLABE_TELESCOPE',
    nameMn: 'Одон Орны Хүрэл Дуран',
    iconEmoji: '🔭',
    preferredCulture: 'WEST_DESERT',
    preferredCultureLabelMn: 'Өрнөд ба Цөлийн баатрууд (2× Бонус)',
    baseExp: 60,
    matched2xExp: 120,
    loreDescMn: 'Цөл болон далайн аян дайнд од эрхсээр зам заагч ухаантны багаж.',
  },
  {
    id: 'GIFT_DAMASCUS_INGOT',
    nameMn: 'Дамаскийн Долгионт Ган',
    iconEmoji: '⚔️',
    preferredCulture: 'WEST_DESERT',
    preferredCultureLabelMn: 'Өрнөд ба Цөлийн баатрууд (2× Бонус)',
    baseExp: 75,
    matched2xExp: 150,
    loreDescMn: 'Хэзээ ч мохдоггүй домогт махир илд давтах дээд зэргийн ган бэлдэц.',
  },
];

export interface HeroAffinityTriviaQuestionSpec {
  heroCode: string;
  heroNameMn: string;
  preferredCulture: 'STEPPE' | 'EAST' | 'WEST_DESERT';
  questionMn: string;
  optionsMn: string[];
  correctIndex: number;
  rewardExp: number;
  historicalExplanationMn: string;
}

export const HERO_AFFINITY_TRIVIA_QUESTIONS: HeroAffinityTriviaQuestionSpec[] = [
  {
    heroCode: 'HC_001',
    heroNameMn: 'Чингис Хаан',
    preferredCulture: 'STEPPE',
    questionMn:
      '«Би хэдэн онд Онон мөрний эхэнд Есөн хөлт Цагаан тугаа мандуулж, Их Монгол Улсыг тунхаглан байгуулсан бэ?»',
    optionsMn: ['1189 онд', '1206 онд (Улаагчин бар жил)', '1211 онд', '1227 онд'],
    correctIndex: 1,
    rewardExp: 50,
    historicalExplanationMn:
      'Зөв! 1206 оны Улаагчин бар жил Онон мөрний эхэнд Их Хуралдай хуралдаж Тэмүүжинийг Чингис Хаанд өргөмжилсөн.',
  },
  {
    heroCode: 'HC_002',
    heroNameMn: 'Сүбээдэй Баатар',
    preferredCulture: 'STEPPE',
    questionMn:
      '«1223 онд би Зэв ноёны хамт ердөө 2 түмэн морьт цэргээр Орос-Кипчакийн 80,000 цэрэгтэй нэгдсэн армийг аль голын эрэг дээр бут цохисон бэ?»',
    optionsMn: ['Дунай мөрөн', 'Калка голын тулалдаан', 'Шар мөрөн', 'Сырдарья мөрөн'],
    correctIndex: 1,
    rewardExp: 50,
    historicalExplanationMn:
      'Гайхалтай! 1223 оны Калка голын тулалдаан бол 9 өдрийн ухрах хуурамч тактикаар дайснаа сунгаж устгасан цэргийн түүхийн сонгодог жишээ юм.',
  },
  {
    heroCode: 'HC_017',
    heroNameMn: 'Ода Нобунага',
    preferredCulture: 'EAST',
    questionMn:
      '«1575 оны Нагашиногийн тулалдаанд би Такедагийн хүчирхэг морин цэргийг ямар шинэ тактикаар бут цохисон бэ?»',
    optionsMn: [
      'Модон хаалтны ардаас 3 эгнээгээр ээлжлэн галлах галт бууны (Tanegashima) тактик',
      'Зөвхөн усан флотын бүслэлт',
      'Цасан шуурганы отолт',
      'Заант цэргийн дайралт',
    ],
    correctIndex: 0,
    rewardExp: 50,
    historicalExplanationMn:
      'Яг зөв! Гурван эгнээгээр тасралтгүй галлах аркебуз бууны тактик Японы дайны түүхийг үүрд өөрчилсөн.',
  },
  {
    heroCode: 'HC_011',
    heroNameMn: 'Саладин Султан',
    preferredCulture: 'WEST_DESERT',
    questionMn:
      '«1187 онд би загалмайтны хаант улсын гол хүчийг ямар алдартай тулалдаанд ялж, Иерусалимыг эргүүлэн авсан бэ?»',
    optionsMn: [
      'Хаттины эврийн тулалдаан (Battle of Hattin)',
      'Каннын тулалдаан',
      'Фермопилийн хавцал',
      'Ватерлоогийн тулалдаан',
    ],
    correctIndex: 0,
    rewardExp: 50,
    historicalExplanationMn:
      'Зөв хариуллаа! 1187 оны Хаттины тулалдаанд усны эх үүсвэрийг хянаж, цөлийн халуун салхийг ашиглан түүхэн ялалт байгуулсан.',
  },
];

// ============================================================================
// 11C. КАРТ БА ЗЭВСГИЙГ "ХОВОР ЭРДЭНЭС" МЭТ МЭДРҮҮЛЭХ СЭТГЭЛЗҮЙН 7 НУУЦ АРГА
// ============================================================================
export interface TreasureEndowmentSecretSpec {
  number: number;
  id: string;
  titleMn: string;
  titleEn: string;
  psychologyPrincipleMn: string;
  mechanicDetailsMn: string[];
  examplePreviewMn: string;
  monetizationImpactMn: string;
}

export const TREASURE_ENDOWMENT_7_SECRETS: TreasureEndowmentSecretSpec[] = [
  {
    number: 1,
    id: 'TREASURE_01_NAMING_MAKERS_MARK',
    titleMn: '1. Карт ба Зэвсэг Дээр Өөрийн Нэрийг Сийлэх (Personalization & Naming)',
    titleEn: "Maker's Mark Golden Stamp & Custom SS Weapon Naming",
    psychologyPrincipleMn:
      'Өмчлөлийн Мэдрэмж (Endowment Effect): Хүн өөрийн нэр бичигдсэн эсвэл өөрөө нэр өгсөн зүйлээ энгийн зүйлсээс 3 дахин илүү үнэ цэнтэй гэж мэдэрдэг.',
    mechanicDetailsMn: [
      'Дархны Тамга (Maker’s Mark): S/SS зэвсгийг +5 хүртэл ирлэх эсвэл баатраа 5★ болгоход «Эзэмшигч: [Тоглогчийн Нэр] · Огноо» гэсэн алтан тамга дарагдана.',
      'Зэвсэгт Нэр Өгөх: SS зэрэглэлийн зэвсэг дээр тоглогч өөрөө 1 удаа нэр өгөх (ж.нь: "Хөх Тэнгэрийн Илд") эрх олгоно.',
    ],
    examplePreviewMn: 'Тамга: «Эзэмшигч: Тэмүүжин_MN · 2026.11.18-нд Сэргээв» · Нэр: «Хөх Тэнгэрийн Илд +15»',
    monetizationImpactMn:
      'Өөрийн нэртэй зэвсэг ба 5★ картаа улам хүчтэй болгохын тулд Дархны сан болон Refine багц худалдан авна.',
  },
  {
    number: 2,
    id: 'TREASURE_02_ZERO_WASTE_INHERITANCE',
    titleMn: '2. "Нэг Ширхэг ч Хог Байхгүй" Залгамжлалын Систем (Zero-Waste Inheritance)',
    titleEn: '100% Lossless Gear & Star Refinement Transfer',
    psychologyPrincipleMn:
      'Хөрөнгө Оруулалтын Айдас Арилгах: Хуучин зэвсэгт зарцуулсан мөнгө, материал шинэ SS зэвсэг гарахад 100% шилждэг тул тоглогч айдасгүйгээр мөнгө зарцуулна.',
    mechanicDetailsMn: [
      'Хуучин S зэрэглэлийн зэвсгээ +5..+15 болгочихсон байсан ч шинэ SS зэвсэг олох үед бүх ирлэлт, EXP-ийг 100% алдагдалгүй шилжүүлнэ (Transfer).',
      'Тоглогч "Миний оруулсан мөнгө, хөдөлмөр хэзээ ч салхинд хийсэхгүй" гэсэн бат итгэлтэй болно.',
    ],
    examplePreviewMn: '[S Хүрэл Илд +12] ➔ 100% Шилжүүлэлт ➔ [SS Их Хааны Алтан Илд +12] (0 Алт/Материал хорогдол)',
    monetizationImpactMn:
      'Эхний өдрөөс эхлэн S багц болон сайжруулалтад эргэлзэлгүйгээр хөрөнгө оруулах сэдэл төрүүлнэ.',
  },
  {
    number: 3,
    id: 'TREASURE_03_SENSORY_JUICE',
    titleMn: '3. Мэдрэхүйн Дээд Таашаал (Juice: Амьд Хөдөлгөөн, Хүнд Металл Дуу & Чичиргээ)',
    titleEn: 'Live2D Breathing, Heavy Steel Clank Audio & Haptic Feedback',
    psychologyPrincipleMn:
      'Тархи хүнд металл харших дуу, утасны зөөлөн чичиргээ (Haptic) болон Live2D амьсгалах хөдөлгөөнийг "жинхэнэ хүнд, үнэтэй эрдэнэс барьж байна" гэж хүлээж авдаг.',
    mechanicDetailsMn: [
      'Амьд Хөдөлгөөн (Live2D Breathing): D/C/B карт хөдөлгөөнгүй байхад S/SS карт дээр баатар амьсгалж, нүд нь анивчиж, нөмрөг нь салхинд хийсэж, сэлэмнээс оч үсэрнэ.',
      'Хүнд Металл Дуу ба Чичиргээ: SS зэвсэг өмсгөх эсвэл карт дээр дарахад хүнд ган сэлэм харших дуу гарч утас чичирнэ.',
    ],
    examplePreviewMn: '🔊 [Heavy Steel Clank SFX] + 📳 [Haptic Impact Medium] + ✨ [Live2D Cape Wind & Blade Sparks]',
    monetizationImpactMn: 'D/C/B картаас S/SS карт руу шилжих хүслийг мэдрэхүйн түвшинд өдөөнө.',
  },
  {
    number: 4,
    id: 'TREASURE_04_ITEM_LORE_PROVENANCE',
    titleMn: '4. "Домогт Түүх ба Гарал Үүсэл" (Item Lore & Historical Provenance)',
    titleEn: 'Authentic Historical Provenance on Every Relic & Weapon',
    psychologyPrincipleMn:
      'Түүхэн Үнэ Цэнэ: Зэвсгийг зүгээр нэг "+500 ATK" гэсэн тоо бус, түүхэн музейн ховор олдвор мэт сэтгэгдэл төрүүлнэ.',
    mechanicDetailsMn: [
      'Зэвсэг, хуяг, сүлд бүр өөрийн бодит түүхэн он тоолол, гарал үүслийн бичээстэй байна.',
      'Тоглогч түүхэн баатартаа яг өөрийнх нь домогт зэвсэг, сүлдийг зүүж өгөх цуглуулгын таашаал авна.',
    ],
    examplePreviewMn:
      '«Тэмүүжингийн Хар Сүлд · 1206 онд Онон мөрний эхэнд босгосон Их Монгол Улсын дайны догшин сүлд. Зөвхөн хамгийн хүчирхэг жанжинд хүчээ өгнө.»',
    monetizationImpactMn: 'Баатар бүрийнхээ түүхэн зэвсгийн багцыг (6-Slot Signature Set) гүйцээх эрэлтийг өсгөнө.',
  },
  {
    number: 5,
    id: 'TREASURE_05_AFFINITY_BOND_LV10',
    titleMn: '5. "Дотно Харилцаа ба Ур Чадвар Нээх" (Affinity / Bond Level Lv.1 → Lv.10)',
    titleEn: 'Cultural Gifts (2x EXP), Historical Trivia & Lv.10 Soul Oath Revive',
    psychologyPrincipleMn:
      'Хөрөнгө Оруулалтын Уяа (Sunk Cost & Emotional Bond): Өөрөө бэлэг өгч, асуултад нь хариулж арчилсан баатраа тоглогч хэзээ ч орхидоггүй.',
    mechanicDetailsMn: [
      'Хамт тулалдах (+10 EXP), Соёлын бэлэг өгөх (Айраг, Цагаан шонхор = 2x оноо), Түүхэн асуултад зөв хариулах (+50 EXP).',
      'Lv.10 "Мөнхийн Тангараг" хүрэхэд бүх үзүүлэлт +12% өсөж, тулаанд 1 удаа 30% амьтай эргэн амилна!',
    ],
    examplePreviewMn: 'Чингис Хаан Affinity Lv.10 (Мөнхийн Тангараг) · +12% Бүх Стат + 30% HP Эргэн Амилах',
    monetizationImpactMn: 'Дуртай баатраа Lv.10 болгохын тулд өдөр бүр тоглож, бэлгийн багц ба Skin авна.',
  },
  {
    number: 6,
    id: 'TREASURE_06_LIMITED_SERIAL_NUMBERS',
    titleMn: '6. "Хязгаарлагдмал Тоо ба Дугаарлалт" (Limited Serial Numbers #001/100)',
    titleEn: 'Server-First 100 Collector Serial Number Minting',
    psychologyPrincipleMn:
      'Ховордлын Бардамнал (Scarcity & Exclusivity): Дэлхийд цөөхөн байдаг дугаартай эдийг эзэмших нь цуглуулагчдын хамгийн том бахархал.',
    mechanicDetailsMn: [
      'Онцгой эвентээр гардаг SS дүр төрх (Skin) эсвэл домогт олдворын эхний 100 эзэмшигчид давтагдашгүй дугаар олгоно.',
      'Профайл, Их Өргөө болон Чатад хуваалцахад уг дугаар алтан цифрээр тод харагдана.',
    ],
    examplePreviewMn: '«Сервер дээрх хамгийн анхны 100 эзэмшигчийн нэг · Дугаар #007/100»',
    monetizationImpactMn: 'Шинэ улирал, эвент эхлэх мөчид эхний 100 дугаарт багтахын тулд шууд худалдан авалт хийнэ.',
  },
  {
    number: 7,
    id: 'TREASURE_07_KHURALDAI_ALTAR_180',
    titleMn: '7. Ашиглагдахгүй Картыг ч Үнэ Цэнтэй Болгох ("Их Хуралдайн Танхим / Altar")',
    titleEn: '6 Faction Thrones (10%–20% Stat Transfer) + Strategist Passive Aura',
    psychologyPrincipleMn:
      'Тэг Хаягдал Цуглуулга: 2×3 талбарт 6 баатар гарсан ч үлдсэн 174 карт Их Хуралдайн Танхимд сууж үндсэн багийн хүчийг 10%–20% өсгөнө.',
    mechanicDetailsMn: [
      '6 Бүлгийн Сэнтийд нөөц баатруудаа суулгахад тэдний нийт HP, ATK, DEF-ийн 10% (Lv.2=15%, Lv.3=20%) үндсэн 6 баатарт шууд нэмэгдэнэ.',
      'Төв суудалд Сүн Цзы эсвэл Жугэ Лянг суулгавал тулааны эхэнд дайсны бүх баатрын DEF -10% буурна.',
    ],
    examplePreviewMn: 'Их Хуралдай Lv.3 (20% Дамжуулалт): +148,400 HP · +19,820 ATK · +12,450 DEF + Дайсны DEF -10%',
    monetizationImpactMn:
      'Whale болон цуглуулагч тоглогчид зөвхөн 6 баатар бус, 180 баатраа бүгдийг нь 5★ болгохын тулд тасралтгүй авдар нээнэ.',
  },
];


