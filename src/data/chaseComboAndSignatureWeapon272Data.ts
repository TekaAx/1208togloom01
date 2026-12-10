import { FactionGroupCode, RarityTier } from './heroesMasterDatabase';
import {
  UNIFIED_220_FULL_HERO_CARDS_DATABASE,
} from './eraVariantCardExpansion220Data';
import { Unified180HeroRecord } from './unifiedCharacterDatabase';

// ============================================================================
// 1. ГИНЖИН УГСРАА ЦОХИЛТЫН МЕХАНИК (CHASE / COMBO CHAIN SYSTEM · 6 STATES)
// ============================================================================
export type CombatChainStateId =
  | 'KNOCKDOWN'     // Дэнслүүлэх / Унагаах
  | 'ARMOR_BREAK'   // Хуяг Хагалах (-30% DEF)
  | 'HIGH_FLOAT'    // Хөөргөх / Цочроох
  | 'BLEED'         // Цус Алдалт (-8% HP/ээлж)
  | 'BURN'          // Шаталт (-10% HP/ээлж)
  | 'SUPPRESSED';   // Дарамтлах / Rage Түгжих

export type ChaseChainRoleId =
  | 'INITIATOR'     // 1. Эхлүүлэгч (Анхны цохилтоор дайсанд Төлөв үүсгэнэ)
  | 'CHASER_1'      // 2. Залгагч I (Төлөвийг мэдэрч ээлж хүлээлгүй Дагавар Цохилт хийж шинэ төлөв дамжуулна)
  | 'CHASER_2'      // 3. Залгагч II (2 дахь төлөвийг авч гүнзгийрүүлсэн цохилт хийж 3+ комбо босгонд хүргэнэ)
  | 'FINISHER';     // 4. Төгсгөгч (3+ комбоны дараа Домогт Сүлдийн +20% энергитэй хавсарч төгсгөлийн цохилт хийнэ)

export interface CombatChainStateMeta {
  id: CombatChainStateId;
  nameMn: string;
  nameEn: string;
  iconEmoji: string;
  colorHex: string;
  badgeClass: string;
  debuffEffectMn: string;
  typicalNextState: CombatChainStateId;
}

export const COMBAT_CHAIN_STATES_6: Record<CombatChainStateId, CombatChainStateMeta> = {
  KNOCKDOWN: {
    id: 'KNOCKDOWN',
    nameMn: 'Дэнслүүлэх (Knockdown)',
    nameEn: 'Knockdown',
    iconEmoji: '💥',
    colorHex: '#f59e0b',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/50',
    debuffEffectMn: 'Дайсныг газарт унагааж бултах чадварыг 0% болгоно; Залгагч баатрын дагавар цохилтыг өдөөнө.',
    typicalNextState: 'ARMOR_BREAK',
  },
  ARMOR_BREAK: {
    id: 'ARMOR_BREAK',
    nameMn: 'Хуяг Хагалах (Armor Break)',
    nameEn: 'Armor Break',
    iconEmoji: '🛡️',
    colorHex: '#38bdf8',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/50',
    debuffEffectMn: 'Дайсны Хамгаалалт (DEF) -30% буурч, дараагийн Залгагч баатрын цохилт +25% илүү орно.',
    typicalNextState: 'BLEED',
  },
  HIGH_FLOAT: {
    id: 'HIGH_FLOAT',
    nameMn: 'Цочроон Өргөх (High Float)',
    nameEn: 'High Float',
    iconEmoji: '🌪️',
    colorHex: '#a855f7',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
    debuffEffectMn: 'Морьт болон хүнд дайралтаар дайсныг агаарт өргөж сөрөг довтолгоо хийх боломжгүй болгоно.',
    typicalNextState: 'BURN',
  },
  BLEED: {
    id: 'BLEED',
    nameMn: 'Цус Алдалт (Bleed)',
    nameEn: 'Bleed',
    iconEmoji: '🩸',
    colorHex: '#ef4444',
    badgeClass: 'bg-red-500/20 text-red-300 border-red-500/50',
    debuffEffectMn: 'Ээлж бүрт дайсны Max HP-ийн -8% цус алдуулж, эмчилгээг (Heal) -40% бууруулна.',
    typicalNextState: 'BURN',
  },
  BURN: {
    id: 'BURN',
    nameMn: 'Галт Шаталт (Burn)',
    nameEn: 'Scorching Burn',
    iconEmoji: '🔥',
    colorHex: '#f97316',
    badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/50',
    debuffEffectMn: 'Их буу болон галт сумаар дайсныг шатааж ээлж бүрт -10% HP хохирол + Төгсгөгч цохилтыг дуудна.',
    typicalNextState: 'SUPPRESSED',
  },
  SUPPRESSED: {
    id: 'SUPPRESSED',
    nameMn: 'Дарамтлах (Suppressed)',
    nameEn: 'Tactical Suppression',
    iconEmoji: '⛓️',
    colorHex: '#10b981',
    badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50',
    debuffEffectMn: 'Дайсны Rage цуглуулалтыг 1 ээлж царцааж, Домогт Сүлдтэй хавсарсан Төгсгөлийн Цохилтод бэлтгэнэ.',
    typicalNextState: 'KNOCKDOWN',
  },
};

export const CHASE_ROLE_META: Record<
  ChaseChainRoleId,
  {
    id: ChaseChainRoleId;
    titleMn: string;
    shortBadgeMn: string;
    descMn: string;
    colorHex: string;
    badgeClass: string;
  }
> = {
  INITIATOR: {
    id: 'INITIATOR',
    titleMn: '1. Эхлүүлэгч (Initiator)',
    shortBadgeMn: '1️⃣ ЭХЛҮҮЛЭГЧ',
    descMn: 'Тулааны эхний цохилтоор дайсныг Дэнслүүлэх (Knockdown), Хуяг Хагалах (Armor Break) эсвэл Цочроон Өргөх (High Float) төлөвт оруулж гинжин комбог асаана.',
    colorHex: '#f59e0b',
    badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/50',
  },
  CHASER_1: {
    id: 'CHASER_1',
    titleMn: '2. Залгагч I (Chaser 1)',
    shortBadgeMn: '2️⃣ ЗАЛГАГЧ I',
    descMn: 'Эхлүүлэгчийн үүсгэсэн төлөвийг шууд мэдэрч ээлж хүлээлгүйгээр Дагавар Цохилт (Chase Attack) хийгээд дайсныг Цус Алдалт (Bleed) эсвэл Хуяг Хагалах төлөвт шилжүүлнэ.',
    colorHex: '#38bdf8',
    badgeClass: 'bg-sky-500/20 text-sky-300 border-sky-500/50',
  },
  CHASER_2: {
    id: 'CHASER_2',
    titleMn: '3. Залгагч II (Chaser 2)',
    shortBadgeMn: '3️⃣ ЗАЛГАГЧ II (+20% Сүлд)',
    descMn: 'Chaser 1-ийн төлөвийг тосож авч 3 дахь угсраа цохилтыг хийнэ. Комбо 3+ хүрмэгц Домогт Сүлдийн Энерги шууд +20% нэмэлтээр цэнэглэгдэнэ.',
    colorHex: '#a855f7',
    badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
  },
  FINISHER: {
    id: 'FINISHER',
    titleMn: '4. Төгсгөгч (Finisher + Домогт Сүлд)',
    shortBadgeMn: '6️⃣ ТӨГСГӨГЧ + СҮЛД',
    descMn: 'Гинжин комбоны төгсгөлд дайсны бүх суларсан төлөвийг дэлбэлж, Домогт Сүлдтэй (Хар Сүлд, Алтан Бүргэд, Алтан Луу г.м.) хавсарсан 220%–260% ATK төгсгөлийн цохилт хийнэ.',
    colorHex: '#ef4444',
    badgeClass: 'bg-red-500/20 text-red-300 border-red-500/50',
  },
};

// ============================================================================
// 2. БААТАР ТУС БҮРИЙН 7 ДАХЬ ҮҮР: «НЭРИЙН ЗЭВСЭГ» (EXCLUSIVE SIGNATURE WEAPON +10/+20/+30)
// ============================================================================
export interface ExclusiveSignatureWeaponSpec {
  weaponId: string;
  heroCanonicalHcId: string; // HC001 .. HC272
  weaponNameMn: string;
  weaponNameEn: string;
  historicalArtifactTypeMn: string;
  unlockRequirementMn: string; // 6★ (6 Одтой болоход 7 дахь тусгай үүр нээгдэнэ)
  baseBonusStats: {
    atkPct: number;
    hpPct: number;
    defPct: number;
    critOrSpdBonusMn: string;
  };
  tier0UnlockEffectMn: string;
  tier10RageEffectMn: string;      // +10 түвшинд: Тулаан эхлэхэд өөрийн Rage +50% бэлэн орно + ...
  tier20UltimateEffectMn: string;  // +20 түвшинд: Ultimate чадварын хохирол болон хамрах хүрээ тэлнэ
  tier30SynergyPassiveMn: string;  // +30 түвшинд: Түүхэн Холбоо (Synergy/Rivalry) багт идэвхэжсэн үед цоо шинэ пассив нээгдэнэ
}

export interface HeroChaseAndWeaponProfile272 {
  canonicalHcId: string; // HC001 .. HC272
  cardNumber: number;    // 1 .. 272
  bibleCode: string;
  nameMn: string;
  nameEn: string;
  rarity: RarityTier;
  factionCode: FactionGroupCode;
  factionNameMn: string;
  roleClassMn: string;
  historicalPeriod: string;
  portraitUrl: string;
  // Chase / Combo Chain Properties
  chainRole: ChaseChainRoleId;
  triggersOnState: CombatChainStateId | null; // null if INITIATOR starts on normal/active attack
  inflictsState: CombatChainStateId;
  chaseSkillNameMn: string;
  chaseSkillDescMn: string;
  chaseDamagePct: number;
  maxChaseTriggersPerTurn: number;
  suldGaugeChargeOnChasePct: number;
  // 7th Slot Exclusive Signature Weapon (+0 / +10 / +20 / +30)
  signatureWeapon: ExclusiveSignatureWeaponSpec;
}

// Curated Signature Weapons & Chase Profiles for Iconic & New Russian/European Heroes
const CURATED_HERO_WEAPONS_AND_CHASE: Record<
  string,
  {
    chainRole: ChaseChainRoleId;
    triggersOnState: CombatChainStateId | null;
    inflictsState: CombatChainStateId;
    chaseSkillNameMn: string;
    weaponNameMn: string;
    weaponNameEn: string;
    artifactTypeMn: string;
    tier20DetailMn: string;
    tier30SynergyDetailMn: string;
  }
> = {
  HC001: {
    chainRole: 'FINISHER',
    triggersOnState: 'BURN',
    inflictsState: 'SUPPRESSED',
    chaseSkillNameMn: 'Мөнх Тэнгэрийн Зарлиг · Сүлдэт Буулт',
    weaponNameMn: 'Чингисийн Алтан Ташуур ба Есөн Хөлт Хар Сүлд',
    weaponNameEn: 'Golden Whip of Heaven & Nine-Legged Black Suld',
    artifactTypeMn: 'Хааны Очирт Ташуур & Төрийн Туг',
    tier20DetailMn: 'Ultimate («Тэнгэрийн Ташуур») хохирол +40% өсөж, дайсны бүх 6 картыг хамарч DEF -25% бууруулна.',
    tier30SynergyDetailMn: '«Дөрвөн Хүлэг Боорчи, Мухулай, Борохул, Чулуун» эсвэл «Жамуха Анд/Өрсөлдөгч» багт байхад Гинжин Комбо бүр Есөн Хөлт Хар Сүлдийн энергийг давхар +25% дүүргэж, багийн бүх гишүүн Критикал цохилтын дараа +15% HP нөхнө.',
  },
  HC002: {
    chainRole: 'FINISHER',
    triggersOnState: 'SUPPRESSED',
    inflictsState: 'BURN',
    chaseSkillNameMn: 'Юань Гүрний Их Их Бууны Ниргэлт',
    weaponNameMn: 'Хубилай Хааны Хаш Тамга ба Алтан Очир',
    weaponNameEn: 'Imperial Jade Seal of Great Yuan',
    artifactTypeMn: 'Эзэн Хааны Хаш Тамга',
    tier20DetailMn: 'Ultimate («Их Юанийн Сүр Хүч») хамрах хүрээ бүх 6 нүд болж тэлэн дайсны бамбайг 100% нэвтэлнэ.',
    tier30SynergyDetailMn: '«Марко Поло / Чингисийн Алтан Ураг» холбоос идэвхэжсэн үед ээлж бүрийн эхэнд багийн бүх Стратегич ба Их буучинд +25% Skill DMG бамбай үүсгэнэ.',
  },
  HC003: {
    chainRole: 'CHASER_2',
    triggersOnState: 'BLEED',
    inflictsState: 'ARMOR_BREAK',
    chaseSkillNameMn: 'Калка Голын Бүслэлтийн Сэтлэлт',
    weaponNameMn: 'Сүбээдэйн Төмөр Гинжит Туг ба Алсын Дуран',
    weaponNameEn: 'Subutai Iron Command Standard',
    artifactTypeMn: 'Жанжны Туг ба Байлдааны Зураг',
    tier20DetailMn: 'Ultimate («Түмэн Газрын Бүслэлт») хохирол +35% өсөж, дайсны урд ба арын эгнээний байрлалыг хүчээр солино.',
    tier30SynergyDetailMn: '«Чингисийн Дөрвөн Нохой (Зэв, Зэлмэ, Хубилай, Сүбээдэй)» багт байхад Зэвийн Цус Алдалтын араас Сүбээдэй 100% магадлалтай давхар Хуяг Хагалах цохилт хийж Сүлдийн энергийг +20% дүүргэнэ.',
  },
  HC005: {
    chainRole: 'CHASER_1',
    triggersOnState: 'KNOCKDOWN',
    inflictsState: 'BLEED',
    chaseSkillNameMn: 'Зургаан АлдХарвах Зэвийн Мөндөр',
    weaponNameMn: 'Зэв Жанжны Эвэр Элэгт Хүчит Нум',
    weaponNameEn: 'Jebe Horn-Reinforced Steppe Bow',
    artifactTypeMn: 'Тал Нутгийн Хүнд Эвэр Нум',
    tier20DetailMn: 'Ultimate («Хар Салхины Зэв») 1 бай биш дайсны бүтэн багана + арын эгнээний 3 байг нэвт харваж 100% Цус Алдалт (Bleed) үүсгэнэ.',
    tier30SynergyDetailMn: '«Боорчи / Сүбээдэй / Чингис Хаан»-тай хамт гарахад Боорчи эсвэл Илья Муромец дайсныг Дэнслүүлмэгц Зэв ээлж алгасахгүй 2 удаа дараалсан Chase сум харвана.',
  },
  HC006: {
    chainRole: 'INITIATOR',
    triggersOnState: null,
    inflictsState: 'KNOCKDOWN',
    chaseSkillNameMn: 'Хүлэг Боорчийн Мөрлөх Дайралт',
    weaponNameMn: 'Боорчийн Найман Шарын Алтан Хазаар ба Хүнд Бамбай',
    weaponNameEn: 'Boorchu Heavy Steppe Iron Shield',
    artifactTypeMn: 'Хүлэг Баатрын Төмөр Бамбай',
    tier20DetailMn: 'Ultimate («Үнэнч Андын Хэрэм») багийн бүх гишүүнд 35% Max HP бамбай өгч, урд эгнээний дайсныг 100% Дэнслүүлж (Knockdown) унагаана.',
    tier30SynergyDetailMn: '«Чингис Хаан / Дөрвөн Хүлэг» холбоо идэвхэжсэн үед Боорчи цохилт авах бүртээ эсрэг дайсныг 50% магадлалтай Knockdown хийж Зэвийн Chase цохилтыг автоматаар дуудна.',
  },
  HC009: {
    chainRole: 'CHASER_1',
    triggersOnState: 'ARMOR_BREAK',
    inflictsState: 'HIGH_FLOAT',
    chaseSkillNameMn: 'Гүр Хаан Жамухын Хоёр Жигүүрийн Хавчилт',
    weaponNameMn: 'Жамухын Андын Алтан Бүс ба Хурц Илд',
    weaponNameEn: 'Jamukha Golden Belt of Anda & Sabre',
    artifactTypeMn: 'Гүр Хааны Алтан Бүс ба Илд',
    tier20DetailMn: 'Ultimate («Далан Балжудын Довтолгоо») хохирол +38% өсөж, дайсны 4 картыг Цочроон Өргөх (High Float) төлөвт оруулна.',
    tier30SynergyDetailMn: '«Тэмүжин Анд / Өрсөлдөгч» холбоос идэвхэжсэн үед Жамуха болон Чингис хаан хоёул бие биенийхээ цохилтын араас 100% Chase Attack залгадаг болно.',
  },
  HC011: {
    chainRole: 'CHASER_1',
    triggersOnState: 'ARMOR_BREAK',
    inflictsState: 'HIGH_FLOAT',
    chaseSkillNameMn: 'Македоны Гетайрой Морин Цэргийн Цөмлөлт',
    weaponNameMn: 'Александр Македонскийн Буцефал Хүлгийн Жад ба Копис Илд',
    weaponNameEn: 'Alexander Kopis Blade & Companion Lance',
    artifactTypeMn: 'Македоны Хааны Илд ба Жад',
    tier20DetailMn: 'Ultimate («Гавгамелын Хуй салхи») дайсны бүх урд ба дунд эгнээг нэвт цөмлөж +40% CRIT DMG үзүүлнэ.',
    tier30SynergyDetailMn: '«Барууны Соёл Иргэншлийн Агуу Жанжин (Цезарь, Наполеон)» эсвэл «Дарий III Өрсөлдөгч» идэвхэжсэн үед морьт дайралт бүр дайсны бамбайг устгаж Сүлдийн энергийг +15% нэмнэ.',
  },
  HC012: {
    chainRole: 'FINISHER',
    triggersOnState: 'SUPPRESSED',
    inflictsState: 'ARMOR_BREAK',
    chaseSkillNameMn: 'Рубиконыг Гэтлэгч Легионы Төгсгөл',
    weaponNameMn: 'Юлий Цезарийн Алтан Лаврын Титэм ба Кроциа Морс Гладиус',
    weaponNameEn: 'Julius Caesar Crocea Mors Gladius & Laurel',
    artifactTypeMn: 'Ромын Диктаторын Алтан Гладиус',
    tier20DetailMn: 'Ultimate («Veni, Vidi, Vici») бүх дайсанд +35% хохирол өгч, багийн бүх гишүүний ATK +25% өсгөнө.',
    tier30SynergyDetailMn: '«Ромын Эзэнт Гүрэн / Барууны Агуу Жанжид» холбоос идэвхэжсэн үед Ромын Алтан Бүргэд сүлдийн цохилт 2 дахин хүчтэй бууна.',
  },
  HC013: {
    chainRole: 'FINISHER',
    triggersOnState: 'BURN',
    inflictsState: 'KNOCKDOWN',
    chaseSkillNameMn: 'Аустерлицийн Их Бууны Батарейн Ниргэлт',
    weaponNameMn: 'Наполеон Бонапартын Их Армийн Алтан Дуран ба 12-Фунтын Их Буу',
    weaponNameEn: 'Napoleon Grand Battery Cannon & Spyglass',
    artifactTypeMn: 'Эзэн Хааны Их Буу ба Дуран',
    tier20DetailMn: 'Ultimate («Аустерлицийн Нар») дайсны бүх 6 нүдийг бөмбөгдөж 100% Шаталт (Burn) + Хуяг Хагарал үүсгэнэ.',
    tier30SynergyDetailMn: '«Их Бууны Эзэн Хаад (Их Пётр, Наполеон)» эсвэл «Кутузов/Веллингтон Өрсөлдөгч» багт байхад Burn төлөвтэй дайсанд Наполеон ээлж бүрт үнэгүй их бууны залгамж цохилт өгнө.',
  },
  HC261: {
    chainRole: 'FINISHER',
    triggersOnState: 'BURN',
    inflictsState: 'ARMOR_BREAK',
    chaseSkillNameMn: 'Полтавын Ялалт · Балтийн Флотын Залп',
    weaponNameMn: 'Их Пётрын Тэнгисийн Их Буу ба Адмиралтейский Илд',
    weaponNameEn: 'Peter the Great Naval Cannon & Imperial Cutlass',
    artifactTypeMn: 'Хаант Оросын Флотын Их Буу & Илд',
    tier20DetailMn: 'Ultimate («Балтийн Тэнгисийн Флотын Шуурга») хохирол +40% өсөж, дайсны бүх 6 картыг хамарсан их бууны мөндөр буулган 2 ээлж DEF -35% бууруулна.',
    tier30SynergyDetailMn: '«Оросын Эзэнт Гүрний Сэргэн Мандалт (Их Екатерина, Суворов, Кутузов, Стрелец)» холбоос идэвхэжсэн үед комбо 3+ хүрэх бүрт Их Пётр дайсны бүх багт нэмэлт усан онгоцны их бууны залп (140% ATK AoE) буулгана.',
  },
  HC262: {
    chainRole: 'CHASER_2',
    triggersOnState: 'ARMOR_BREAK',
    inflictsState: 'SUPPRESSED',
    chaseSkillNameMn: 'Оросын Алтан Зууны Хааны Зарлиг',
    weaponNameMn: 'Их Екатеринагийн Алмаазан Очирт Таяг ба Эзэн Хааны Титэм',
    weaponNameEn: 'Catherine the Great Orlov Diamond Scepter',
    artifactTypeMn: 'Орловын Алмаазан Очирт Таяг',
    tier20DetailMn: 'Ultimate («Эрмитажийн Алтан Тунхаг») бүх холбоотны ATK +30%, CRIT +20% өсгөж, дайсны бүх багийг 100% Дарамтлах (Suppressed) төлөвт оруулна.',
    tier30SynergyDetailMn: '«Их Пётр / Суворов / Европын Хатан Хаад (Елизавета I, Изабелла I)» багт байхад багийн Төгсгөгч (Finisher) баатрын Ultimate-ийн дараа түүний Rage-ийг шууд +50% буцаан дүүргэнэ.',
  },
  HC263: {
    chainRole: 'CHASER_2',
    triggersOnState: 'BLEED',
    inflictsState: 'BURN',
    chaseSkillNameMn: 'Иртыш Голын Казак Галт Залп',
    weaponNameMn: 'Ермак Тимофеевичийн Хааны Бэлэглэсэн Хос Хуяг ба Цахиур Буу',
    weaponNameEn: 'Yermak Tsar-Gifted Mail & Cossack Arquebus',
    artifactTypeMn: 'Казак Атаманы Цахиур Буу & Хуяг',
    tier20DetailMn: 'Ultimate («Сибирийн Аянга») урд болон дунд эгнээний 4 дайсныг нэвт буудаж 100% Шаталт (Burn) ба Цус Алдалт үүсгэнэ.',
    tier30SynergyDetailMn: '«Сибирийн Төлөөх Тулаан (Кучум Хан Өрсөлдөгч)» эсвэл «Хаант Оросын Дайчид» идэвхэжсэн үед морьт дайсны эсрэг +35% нэвтлэх хохирол өгч, Стрелецтэй хамт давхар буудлага хийнэ.',
  },
  HC264: {
    chainRole: 'INITIATOR',
    triggersOnState: null,
    inflictsState: 'KNOCKDOWN',
    chaseSkillNameMn: 'Киевийн Богатырийн Дэлхий Доргиох Булава',
    weaponNameMn: 'Илья Муромецийн Дөчин Пүүний Төмөр Булава ба Нарны Бамбай',
    weaponNameEn: 'Ilya Muromets Forty-Pood Iron Bulava Mace',
    artifactTypeMn: 'Домогт Богатырийн Хүнд Булава Гулдам',
    tier20DetailMn: 'Ultimate («Гучин Гурван Жилийн Хүч») дайсны урд эгнээний бүх 3 картыг 100% Дэнслүүлэн унагааж (Knockdown), өөртөө 40% HP үл нэвтрэх бамбай үүсгэнэ.',
    tier30SynergyDetailMn: '«Эртний Русийн Баатрууд (Святослав I, Александр Невский, Дмитрий Донской)» багт байхад Илья Муромец 1-р цохилтоор дайсныг унагаамагц багийн Chaser баатруудын дагавар цохилтын хүч +30% өснө.',
  },
  HC265: {
    chainRole: 'CHASER_1',
    triggersOnState: 'KNOCKDOWN',
    inflictsState: 'BLEED',
    chaseSkillNameMn: '«Би Та Нар Руу Айсуй!» · Днеприйн Шуурга',
    weaponNameMn: 'Святослав I-ийн Варяг Өргөн Илд ба Рюрикийн Шонхор Тамга',
    weaponNameEn: 'Sviatoslav I Varangian Broadsword & Falcon Seal',
    artifactTypeMn: 'Киевийн Их Вангийн Варяг Илд',
    tier20DetailMn: 'Ultimate («Иду на Вы! / Би Та Нар Руу Довтолно!») дайсны урд ба дунд эгнээг сэтлэн цохиж 100% Цус Алдалт (Bleed) ба Хуяг Хагарал үүсгэнэ.',
    tier30SynergyDetailMn: '«Илья Муромец / Бат Хаан / Сүбээдэй»-тэй хамт эсвэл эсрэг гарахад Knockdown болсон дайсанд 100% Критикал Chase цохилт хийж өөрийн SPD-г +25% нэмнэ.',
  },
  HC266: {
    chainRole: 'CHASER_2',
    triggersOnState: 'ARMOR_BREAK',
    inflictsState: 'BURN',
    chaseSkillNameMn: 'Кремлийн Бардиш Сүх ба Пищаль Бууны Давхар Залп',
    weaponNameMn: 'Оросын Стрелецийн Саран Ирт Бардиш Сүх ба Цахиур Пищаль',
    weaponNameEn: 'Muscovite Streltsy Crescent Bardiche & Pishchal Musket',
    artifactTypeMn: 'Саран Ирт Тулах Сүх & Цахиур Буу',
    tier20DetailMn: 'Ultimate («Улаан Талбайн Галт Хана») дайсны бүтэн эгнээг шатааж (Burn), морьт дайсны дайралтыг Бардиш сүхээр тогтооно.',
    tier30SynergyDetailMn: '«Их Пётр / Иван III / Ермак» багт байхад Их Пётрын их бууны цохилт бүрийн өмнө Стрелец автоматаар урьдчилсан галт залп хийж дайсныг Burn төлөвт оруулна.',
  },
  HC267: {
    chainRole: 'FINISHER',
    triggersOnState: 'SUPPRESSED',
    inflictsState: 'ARMOR_BREAK',
    chaseSkillNameMn: '«Цус ба Төмөр» · Пруссийн Нэгдлийн Цохилт',
    weaponNameMn: 'Отто фон Бисмаркийн Төмөр Канцлерын Пикельхаубе Дуулга ба Прусс Илд',
    weaponNameEn: 'Bismarck Iron Chancellor Pickelhaube & Prussian Sabre',
    artifactTypeMn: 'Пруссийн Алтан Бүргэдэт Төмөр Дуулга',
    tier20DetailMn: 'Ultimate («Цус ба Төмрийн Стратеги») дайсны бүх багийн хамгаалалтыг -35% сэтэлж, багийн бүх Өрнөдийн баатруудын ATK ба DEF-ийг +25% өсгөнө.',
    tier30SynergyDetailMn: '«Германы Эзэнт Гүрний Төмөр Нударга (Фридрих Их, Барбаросса, Тевтон)» идэвхэжсэн үед комбо 3+ хүрмэгц Домогт Сүлдийн энерги +25% дүүрч, дайсны бүх Buff устана.',
  },
  HC268: {
    chainRole: 'FINISHER',
    triggersOnState: 'BURN',
    inflictsState: 'SUPPRESSED',
    chaseSkillNameMn: 'Английн Алтан Зууны Галт Хөлгийн Бүслэлт',
    weaponNameMn: 'Хатан Хаан Елизавета I-ийн Тюдорын Алтан Очир ба Далайн Титэм',
    weaponNameEn: 'Queen Elizabeth I Tudor Golden Orb & Armada Scepter',
    artifactTypeMn: 'Английн Хатан Хааны Алтан Очир & Таяг',
    tier20DetailMn: 'Ultimate («Ялагдашгүй Армадаг Сөнөөгч Шуурга») дайсны бүх 6 картыг галт хөлгөөр шатааж, багийн бүх гишүүнд +30% SPD ба CRIT олгоно.',
    tier30SynergyDetailMn: '«Английн Титэм (Ричард Арслан Зүрхт, Альфред Их, Веллингтон)» эсвэл «Европын Хатан Хаад» багт байхад тулааны эхний 2 ээлжид багийн бүх гишүүн хяналтын (Stun/Silence) дархлаатай болно.',
  },
  HC269: {
    chainRole: 'CHASER_1',
    triggersOnState: 'ARMOR_BREAK',
    inflictsState: 'BLEED',
    chaseSkillNameMn: 'Теночтитланы Конкистадор Рапир Хатгалт',
    weaponNameMn: 'Эрнан Кортесийн Толедогийн Алтан Сийлбэрт Рапир ба Морион Дуулга',
    weaponNameEn: 'Hernan Cortes Damascened Toledo Rapier & Morion',
    artifactTypeMn: 'Толедогийн Ган Рапир Сэлэм & Дуулга',
    tier20DetailMn: 'Ultimate («Шинэ Тивийн Байлдан Дагуулалт») дайсны хамгийн өндөр ATK-тай 3 баатрыг нэвт хатгаж 100% Цус Алдалт (Bleed) үүсгээд тэдний Алт/Rage-ийг булаана.',
    tier30SynergyDetailMn: '«Испанийн Алтан Эзэнт Гүрэн (Кастилийн Изабелла I, Эль Сид)» багт байхад Изабеллагийн зарлиг бүрийн араас Кортес 100% Критикал Chase довтолгоо хийнэ.',
  },
  HC270: {
    chainRole: 'CHASER_2',
    triggersOnState: 'BLEED',
    inflictsState: 'SUPPRESSED',
    chaseSkillNameMn: 'Кастиль-Арагоны Далайн Армадын Ивээл',
    weaponNameMn: 'Кастилийн Изабелла I-ийн Альхамбрагийн Эрдэнийн Титэм ба Далайн Зарлиг',
    weaponNameEn: 'Isabella I Crown of Castile & Royal Navigation Charter',
    artifactTypeMn: 'Кастилийн Алтан Титэм & Далайн Зарлиг',
    tier20DetailMn: 'Ultimate («Шинэ Дэлхийн Нээлт») багийн бүх гишүүний HP-ийг +35% сэргээж, ATK +25% өсгөөд дайсны арын эгнээг 100% Дарамтлах (Suppressed) төлөвт оруулна.',
    tier30SynergyDetailMn: '«Испанийн Титэм (Эрнан Кортес, Эль Сид)» болон «Европын Хатан Хаад» идэвхэжсэн үед Гинжин Комбо бүрийн дараа багийн хамгийн бага амьтай баатрыг автоматаар +20% HP эмчилнэ.',
  },
  HC271: {
    chainRole: 'CHASER_1',
    triggersOnState: 'KNOCKDOWN',
    inflictsState: 'HIGH_FLOAT',
    chaseSkillNameMn: 'Венийн Довтолгоо · Бүргэд Далавчит Гусарын Цөмлөлт',
    weaponNameMn: 'Польшийн Далавчит Гусарын Бүргэд Өдөт Хуяг ба 5 Метрийн Копия Жад',
    weaponNameEn: 'Polish Winged Hussar Eagle Frame & Kopia Lance',
    artifactTypeMn: 'Бүргэд Далавчит Хүнд Хуяг & Копия Жад',
    tier20DetailMn: 'Ultimate («Венийн Авралын Ниргэлт») дайсны бүтэн баганыг урд эгнээнээс арын эгнээ хүртэл нэвт сүлбэж 100% Цочроон Өргөх (High Float) + DEF -30% үүсгэнэ.',
    tier30SynergyDetailMn: '«Ян III Собески» багт байхад Гусарын морьт дайралт дайсны бамбайг 100% үл тоомсорлож, Knockdown болсон дайсан бүрт давхар Chase цохилт хийнэ.',
  },
  HC272: {
    chainRole: 'INITIATOR',
    triggersOnState: null,
    inflictsState: 'ARMOR_BREAK',
    chaseSkillNameMn: 'Мариенбургийн Хар Загалмайт Хүнд Цавчилт',
    weaponNameMn: 'Тевтоны Хөлөг Баатрын Эвэрт Их Дуулга (Topfhelm) ба Загалмайтны Хоёр Гарт Илд',
    weaponNameEn: 'Teutonic Winged Great Helm & Crusader Greatsword',
    artifactTypeMn: 'Тевтоны Далавчит Их Дуулга & Хүнд Илд',
    tier20DetailMn: 'Ultimate («Төмөр Загалмайн Хана») өөрийн багийн урд эгнээний DEF +40% өсгөж, дайсны урд эгнээний 3 баатрын хуягийг 100% Хагална (Armor Break).',
    tier30SynergyDetailMn: '«Умард Загалмайтны Орден (Отто фон Бисмарк, Барбаросса)» эсвэл «Александр Невский Өрсөлдөгч (Чуд Нуурын Мөсөн Тулаан)» идэвхэжсэн үед тулааны эхэнд дайсны урд эгнээнд автоматаар Armor Break тавина.',
  },
};

function deriveDefaultChaseAndWeaponForHero(hero: Unified180HeroRecord): HeroChaseAndWeaponProfile272 {
  const canonicalHcId = `HC${String(hero.index).padStart(3, '0')}`;
  const curated = CURATED_HERO_WEAPONS_AND_CHASE[canonicalHcId];

  const roleLower = (hero.roleClassMn || '').toLowerCase();
  let defaultChainRole: ChaseChainRoleId = 'CHASER_1';
  let defaultTrigger: CombatChainStateId | null = 'KNOCKDOWN';
  let defaultInflict: CombatChainStateId = 'BLEED';
  let defaultArtifactType = 'Түүхэн Байлдааны Илд ба Тамга';

  if (
    roleLower.includes('танк') ||
    roleLower.includes('хамгаалагч') ||
    roleLower.includes('бамбай')
  ) {
    defaultChainRole = 'INITIATOR';
    defaultTrigger = null;
    defaultInflict = 'KNOCKDOWN';
    defaultArtifactType = 'Хүнд Хүрэл Бамбай ба Хуяг Дуулга';
  } else if (roleLower.includes('жад')) {
    defaultChainRole = 'INITIATOR';
    defaultTrigger = null;
    defaultInflict = 'ARMOR_BREAK';
    defaultArtifactType = 'Урт Ган Жад ба Фалангийн Бамбай';
  } else if (roleLower.includes('морь') || roleLower.includes('морин')) {
    defaultChainRole = hero.index % 2 === 0 ? 'INITIATOR' : 'CHASER_1';
    defaultTrigger = defaultChainRole === 'INITIATOR' ? null : 'KNOCKDOWN';
    defaultInflict = 'HIGH_FLOAT';
    defaultArtifactType = 'Ажнай Хүлгийн Алтан Эмээл ба Тахир Сэлэм';
  } else if (roleLower.includes('харваач') || roleLower.includes('ассасин') || roleLower.includes('тагнуул')) {
    defaultChainRole = 'CHASER_1';
    defaultTrigger = 'ARMOR_BREAK';
    defaultInflict = 'BLEED';
    defaultArtifactType = 'Эвэр Элэгт Хүчит Нум ба Хурц Чинжал';
  } else if (roleLower.includes('их буу') || roleLower.includes('инженер') || roleLower.includes('буучин')) {
    defaultChainRole = hero.rarity === 'SS' ? 'FINISHER' : 'CHASER_2';
    defaultTrigger = 'BLEED';
    defaultInflict = 'BURN';
    defaultArtifactType = 'Хүрэл Их Буу ба Бүслэлтийн Механизм';
  } else if (roleLower.includes('стратеги') || roleLower.includes('эмч') || roleLower.includes('дэмжигч')) {
    defaultChainRole = hero.rarity === 'SS' ? 'FINISHER' : 'CHASER_2';
    defaultTrigger = 'HIGH_FLOAT';
    defaultInflict = 'SUPPRESSED';
    defaultArtifactType = 'Цэргийн Эрдмийн Хуйлмал Бичиг ба Алтан Тамга';
  } else {
    // Swordsman / Warrior
    defaultChainRole = hero.rarity === 'SS' ? 'FINISHER' : 'CHASER_1';
    defaultTrigger = hero.rarity === 'SS' ? 'BURN' : 'KNOCKDOWN';
    defaultInflict = 'ARMOR_BREAK';
    defaultArtifactType = 'Хатан Ган Илд ба Баатрын Дуулга';
  }

  const chainRole = curated ? curated.chainRole : defaultChainRole;
  const triggersOnState = curated ? curated.triggersOnState : defaultTrigger;
  const inflictsState = curated ? curated.inflictsState : defaultInflict;

  const baseDamageByRarity: Record<RarityTier, number> = {
    SS: 225,
    S: 195,
    A: 170,
    B: 150,
    C: 135,
    D: 125,
  };
  const chaseDamagePct = baseDamageByRarity[hero.rarity];
  const suldGaugeChargeOnChasePct = chainRole === 'FINISHER' || chainRole === 'CHASER_2' ? 20 : 12;

  const triggerMeta = triggersOnState ? COMBAT_CHAIN_STATES_6[triggersOnState] : null;
  const inflictMeta = COMBAT_CHAIN_STATES_6[inflictsState];

  const chaseSkillNameMn = curated
    ? curated.chaseSkillNameMn
    : `${hero.nameMn} · «${hero.ultimateSkillNameMn}» Дагавар Цохилт`;

  const chaseSkillDescMn =
    chainRole === 'INITIATOR'
      ? `Тулааны 1-р ээлжид дайсан руу довтолж ${chaseDamagePct}% ATK хохирол өгөөд 100% магадлалтай «${inflictMeta.nameMn}» төлөв үүсгэж багийн Залгагч (Chaser) баатруудыг дуудна.`
      : chainRole === 'FINISHER'
      ? `Дайсан «${triggerMeta?.nameMn || 'Шаталт'}» төлөвт ормогц Домогт Сүлдийн энергийг +${suldGaugeChargeOnChasePct}% дүүргэж, Сүлдтэй хавсарсан ${chaseDamagePct}% ATK төгсгөлийн цохилт хийгээд «${inflictMeta.nameMn}» төлөвт оруулна.`
      : `Дайсан «${triggerMeta?.nameMn || 'Дэнслүүлэх'}» төлөвт орох агшинд ээлж хүлээлгүйгээр ${chaseDamagePct}% ATK Дагавар Цохилт хийж, дайсанд «${inflictMeta.nameMn}» төлөв дамжуулан комбог үргэлжлүүлнэ (+${suldGaugeChargeOnChasePct}% Сүлд цэнэг).`;

  const weaponNameMn = curated
    ? curated.weaponNameMn
    : `${hero.nameMn}-ийн Домогт ${hero.weaponArmorMn ? hero.weaponArmorMn.split('.')[0] : defaultArtifactType}`;

  const weaponNameEn = curated
    ? curated.weaponNameEn
    : `${hero.nameEn}'s Exclusive Historical Relic`;

  const statScale =
    hero.rarity === 'SS'
      ? { atkPct: 28, hpPct: 25, defPct: 22, critOrSpdBonusMn: 'CRIT +15% • SPD +18' }
      : hero.rarity === 'S'
      ? { atkPct: 22, hpPct: 20, defPct: 18, critOrSpdBonusMn: 'CRIT +12% • SPD +14' }
      : hero.rarity === 'A'
      ? { atkPct: 18, hpPct: 16, defPct: 15, critOrSpdBonusMn: 'CRIT +10% • SPD +10' }
      : { atkPct: 14, hpPct: 12, defPct: 12, critOrSpdBonusMn: 'CRIT +8% • SPD +8' };

  const tier20UltimateEffectMn = curated
    ? curated.tier20DetailMn
    : `Ultimate («${hero.ultimateSkillNameMn}») чадварын хохирол +35% өсөж, хамрах хүрээ +2 нүдээр тэлэн дайсанд 100% магадлалтай «${inflictMeta.nameMn}» төлөв үүсгэнэ.`;

  const tier30SynergyPassiveMn = curated
    ? curated.tier30SynergyDetailMn
    : `${hero.nameMn}-ийн Түүхэн Холбоо (${hero.factionNameMn} эсвэл Rivalry) багт идэвхэжсэн үед Гинжин Комбоны Дагавар Цохилтын хохирол +40% өсөж, комбо 3+ хүрэх бүрт Домогт Сүлдийн энергийг +20% хурдасгана.`;

  return {
    canonicalHcId,
    cardNumber: hero.index,
    bibleCode: hero.bibleCode,
    nameMn: hero.nameMn,
    nameEn: hero.nameEn,
    rarity: hero.rarity,
    factionCode: hero.factionCode,
    factionNameMn: hero.factionNameMn,
    roleClassMn: hero.roleClassMn,
    historicalPeriod: hero.historicalPeriod,
    portraitUrl: hero.dedicatedAiPortraitUrl || hero.bespokeSvgPortraitUrl,
    chainRole,
    triggersOnState,
    inflictsState,
    chaseSkillNameMn,
    chaseSkillDescMn,
    chaseDamagePct,
    maxChaseTriggersPerTurn: hero.rarity === 'SS' || hero.rarity === 'S' ? 2 : 1,
    suldGaugeChargeOnChasePct,
    signatureWeapon: {
      weaponId: `REL_${canonicalHcId}`,
      heroCanonicalHcId: canonicalHcId,
      weaponNameMn,
      weaponNameEn,
      historicalArtifactTypeMn: curated ? curated.artifactTypeMn : defaultArtifactType,
      unlockRequirementMn: '6★ (6 Одтой болоход 7 дахь тусгай Нэрийн Зэвсгийн үүр нээгдэнэ)',
      baseBonusStats: statScale,
      tier0UnlockEffectMn: `Суурь ATK +${statScale.atkPct}%, HP +${statScale.hpPct}%, DEF +${statScale.defPct}% (${statScale.critOrSpdBonusMn}) нэмэгдэж, Гинжин Комбоны Дагавар Цохилт (Chase) идэвхэжнэ.`,
      tier10RageEffectMn:
        'Тулаан эхлэхэд өөрийн Уур хилэн (Rage) +50% бэлэн орж, 1-р ээлжийн цохилтоор шууд Ultimate болон Гинжин Комбо эхлүүлэх боломжтой болно.',
      tier20UltimateEffectMn,
      tier30SynergyPassiveMn,
    },
  };
}

export const ALL_272_CHASE_AND_SIGNATURE_WEAPONS: HeroChaseAndWeaponProfile272[] =
  UNIFIED_220_FULL_HERO_CARDS_DATABASE.map(deriveDefaultChaseAndWeaponForHero);

export interface PresetChaseSquadCombo {
  presetId: string;
  titleMn: string;
  subtitleMn: string;
  sacredBannerNameMn: string;
  sacredBannerEmoji: string;
  heroHcIds: [string, string, string, string, string, string];
  chainFlowSummaryMn: string;
}

export const PRESET_CHASE_SQUAD_COMBOS_4: PresetChaseSquadCombo[] = [
  {
    presetId: 'PRESET_RUS_EUR_IRON_STORM',
    titleMn: '1. Орос & Европын Төмөр Шуурга (HC261–HC272 Шинэ Дүрүүд)',
    subtitleMn: 'Илья Муромец → Польшийн Далавчит Гусар → Святослав I → Ермак → Их Екатерина → Их Пётр',
    sacredBannerNameMn: '3. Ромын Алтан Бүргэд (Aquila)',
    sacredBannerEmoji: '🦅',
    heroHcIds: ['HC264', 'HC271', 'HC265', 'HC263', 'HC262', 'HC261'],
    chainFlowSummaryMn:
      '1️⃣ Илья Муромец (Булава: Дэнслүүлэх) ➔ 2️⃣ Польшийн Гусар (Chase 1: Цочроон Өргөх) ➔ 3️⃣ Святослав I (Chase 2: Цус Алдалт +20% Сүлд) ➔ 4️⃣ Ермак (Chase 3: Шаталт) ➔ 5️⃣ Их Екатерина (Chase 4: Дарамтлах) ➔ 6️⃣ Их Пётр + Алтан Бүргэд Сүлд (260% ATK Флотын Төгсгөл!)',
  },
  {
    presetId: 'PRESET_MONGOL_BLACK_SULD',
    titleMn: '2. Их Монголын Есөн Хөлт Хар Сүлдийн Аянга',
    subtitleMn: 'Боорчи → Зэв → Сүбээдэй → Жамуха → Хубилай → Чингис Хаан',
    sacredBannerNameMn: '1. Есөн Хөлт Хар Сүлд',
    sacredBannerEmoji: '⚡',
    heroHcIds: ['HC006', 'HC005', 'HC003', 'HC009', 'HC002', 'HC001'],
    chainFlowSummaryMn:
      '1️⃣ Хүлэг Боорчи (Бамбайгаар Дэнслүүлэх) ➔ 2️⃣ Зэв Жанжин (Chase 1: Зургаан Алд Цус Алдалт) ➔ 3️⃣ Сүбээдэй Баатар (Chase 2: Хуяг Хагалах +20% Сүлд) ➔ 4️⃣ Жамуха (Chase 3: Цочроон Өргөх) ➔ 5️⃣ Хубилай Хаан (Chase 4: Шаталт) ➔ 6️⃣ Чингис Хаан + Хар Сүлдийн Аянга!',
  },
  {
    presetId: 'PRESET_WESTERN_CRUSADE_ARMADA',
    titleMn: '3. Өрнөдийн Төмөр Канцлер ба Далайн Армада',
    subtitleMn: 'Тевтоны Хөлөг Баатар → Эрнан Кортес → Изабелла I → Наполеон → Елизавета I → Отто фон Бисмарк',
    sacredBannerNameMn: '3. Ромын Алтан Бүргэд',
    sacredBannerEmoji: '🦅',
    heroHcIds: ['HC272', 'HC269', 'HC270', 'HC013', 'HC268', 'HC267'],
    chainFlowSummaryMn:
      '1️⃣ Тевтоны Хөлөг Баатар (Хуяг Хагалах) ➔ 2️⃣ Эрнан Кортес (Chase 1: Толедо Рапир Цус Алдалт) ➔ 3️⃣ Кастилийн Изабелла I (Chase 2: Дарамтлах +20% Сүлд) ➔ 4️⃣ Наполеон (Chase 3: Их Бууны Шаталт) ➔ 5️⃣ Елизавета I (Chase 4: Галт Хөлөг) ➔ 6️⃣ Отто фон Бисмарк («Цус ба Төмөр» Төгсгөл!)',
  },
  {
    presetId: 'PRESET_EAST_DESERT_DRAGON',
    titleMn: '4. Дорно & Цөлийн Галт Луугийн Комбо',
    subtitleMn: 'Гуань Юй → Саладин → Жугэ Лян → Төмөр Хаан → Цинь Ши Хуан → Ода Нобунага',
    sacredBannerNameMn: '4. Дорнын Алтан Луу',
    sacredBannerEmoji: '🐉',
    heroHcIds: ['HC034', 'HC021', 'HC037', 'HC023', 'HC032', 'HC031'],
    chainFlowSummaryMn:
      '1️⃣ Гуань Юй (Дэнслүүлэх) ➔ 2️⃣ Саладин (Chase 1: Цус Алдалт) ➔ 3️⃣ Жугэ Лян (Chase 2: Галт Салхи +20% Сүлд) ➔ 4️⃣ Төмөр Хаан (Chase 3: Хуяг Хагалах) ➔ 5️⃣ Цинь Ши Хуан (Chase 4: Дарамтлах) ➔ 6️⃣ Ода Нобунага + Дорнын Алтан Луу!',
  },
];
