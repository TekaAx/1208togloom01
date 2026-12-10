import { Unified180HeroRecord } from './unifiedCharacterDatabase';
import {
  UNIFIED_220_FULL_HERO_CARDS_DATABASE,
  BALANCE_EXPANSION_40_HEROES_V8,
} from './eraVariantCardExpansion220Data';
import { FactionGroupCode, RarityTier } from './heroesMasterDatabase';
import { BESPOKE_VOICE_ULTIMATE_PART1_SEEDS } from './bespokeVoiceUltimatePart1Data';
import { BESPOKE_VOICE_ULTIMATE_PART2_SEEDS } from './bespokeVoiceUltimatePart2Data';

// ============================================================================
// HISTORICAL CONQUERORS · VOICE & ULTIMATE MASTER WORKBOOK v2 (HC001–HC180)
// Matches "Synergy Matrix Developer Workbook v2" specification:
// - Voice_Ultimate_Master: 180 Mongolian voice scripts, historical identity labels,
//   ultimate target logic, lore origin, and balanced damage/effect numbers.
// - Ultimate_Target_Templates & Ultimate_Balance_Rules: Strict 2x3 (6v6) target
//   coefficients ensuring full-board (ALL_6) attacks have low per-target multipliers
//   while row/column/single-target attacks scale inversely with target count.
// - Historical Quote Policy: Only HC041 Modu Chanyu and HC012 Julius Caesar are
//   labeled as translated historical quotations (TRANSLATED_HISTORICAL_QUOTE);
//   all other named heroes are ORIGINAL_HISTORICAL_INSPIRED, and composite troops
//   are COLLECTIVE_UNIT_BARK.
// ============================================================================

export type UltimateTargetPatternCode =
  | 'SINGLE_FRONT'         // 1 бай (Урд эгнээний 1 дайсан) · 240%–275% ATK
  | 'BACKLINE_SNIPE_1'     // 1 бай (Арын эгнээний хамгийн өндөр ATK / бага HP) · 230%–260% ATK
  | 'FRONT_ROW_3'          // 3 бай (Урд эгнээний 3 нүд: Slot 1,2,3) · 135%–155% ATK
  | 'BACK_ROW_3'           // 3 бай (Арын эгнээний 3 нүд: Slot 4,5,6) · 130%–148% ATK
  | 'PIERCE_COLUMN_2'      // 2 бай (Урд + Арын 1 багана нэвт сүлбэх) · 175%–195% ATK
  | 'CLEAVE_ADJACENT_3'    // 3 бай (Үндсэн бай + зэргэлдээ 2 дайсан) · 140%–155% ATK
  | 'RANDOM_VOLLEY_3'      // 3 санамсаргүй бай (Олон мянган сумны мөндөр) · 3 × 135% ATK
  | 'ALL_ENEMIES_6_LOW'    // 6 бай (Бүх 6 дайсан · Баланс барих бага коэффициент!) · 75%–92% ATK
  | 'ALLY_FRONT_ROW_3'     // Өөрийн урд эгнээний 3 баатар (Бамбай / DEF Бафф)
  | 'ALLY_TEAM_6_SUPPORT'; // Өөрийн бүх 6 баатар (Эдгээлт / Мораль / Хамгаалалт)

export type QuoteAuthenticityPolicy =
  | 'TRANSLATED_HISTORICAL_QUOTE'  // Зөвхөн HC041 Модун ("Газар бол улсын үндэс") & HC012 Цезарь ("Ирлээ, үзлээ, яллаа")
  | 'ORIGINAL_HISTORICAL_INSPIRED' // Түүхэн намтар, домог, тулааны уриа дээр сэдэвлэсэн уран сайхны эх зохиол
  | 'COLLECTIVE_UNIT_BARK';        // Нийлмэл цэргийн ангийн (Composite Unit) хамтын уухай, тушаалын үг

export interface UltimateTargetTemplateSpec {
  patternCode: UltimateTargetPatternCode;
  nameMn: string;
  nameEn: string;
  maxTargets: number;
  gridVisualSlots: number[]; // Enemy 1..6 or Ally 1..6
  isAllyTarget: boolean;
  allowedCoeffMinPct: number; // % of ATK per target
  allowedCoeffMaxPct: number;
  totalBoardDamageCapPct: number; // Max total % across all targets combined
  balanceRationaleMn: string;
  tacticalCounterMn: string;
}

export const ULTIMATE_TARGET_TEMPLATES: Record<UltimateTargetPatternCode, UltimateTargetTemplateSpec> = {
  SINGLE_FRONT: {
    patternCode: 'SINGLE_FRONT',
    nameMn: 'Урд эгнээний 1 бай (Танк цөмлөгч)',
    nameEn: 'Single Frontline Breaker',
    maxTargets: 1,
    gridVisualSlots: [2],
    isAllyTarget: false,
    allowedCoeffMinPct: 240,
    allowedCoeffMaxPct: 275,
    totalBoardDamageCapPct: 275,
    balanceRationaleMn: 'Зөвхөн 1 бай руу чиглэх тул нэгж цохилтын хүч хамгийн өндөр (240%–275% ATK) байж урд эгнээний Танкийг сэтэлнэ.',
    tacticalCounterMn: 'Хүнд бамбайт Танк эсвэл Сэлгээний Тасалбараар (Tactical Swap) байр сольж хамгаална.',
  },
  BACKLINE_SNIPE_1: {
    patternCode: 'BACKLINE_SNIPE_1',
    nameMn: 'Арын эгнээний 1 бай (Мэргэн ангуучлал)',
    nameEn: 'Backline Precision Snipe',
    maxTargets: 1,
    gridVisualSlots: [5],
    isAllyTarget: false,
    allowedCoeffMinPct: 225,
    allowedCoeffMaxPct: 260,
    totalBoardDamageCapPct: 260,
    balanceRationaleMn: 'Урд эгнээний Танкийг алгасаж арын эмзэг Харваач/Эмчийг онох тул 225%–260% ATK-аар хязгаарлагдана.',
    tacticalCounterMn: 'Арын баатарт DEF/HP тоноглол зүүх эсвэл урд эгнээ рүү сэлгэж хамгаалах.',
  },
  PIERCE_COLUMN_2: {
    patternCode: 'PIERCE_COLUMN_2',
    nameMn: '1 Багана нэвт сүлбэх (Урд + Ар 2 бай)',
    nameEn: 'Column Line Pierce (2 Targets)',
    maxTargets: 2,
    gridVisualSlots: [2, 5],
    isAllyTarget: false,
    allowedCoeffMinPct: 170,
    allowedCoeffMaxPct: 195,
    totalBoardDamageCapPct: 390,
    balanceRationaleMn: 'Нэг эгнээний урд болон арын 2 баатрыг зэрэг нэвт цохих тул бай тус бүрт 170%–195% ATK (Нийт 340%–390%).',
    tacticalCounterMn: 'Гол DPS баатраа дайсны жадчин/их буучны эсрэг баганад байрлуулахгүй байх.',
  },
  FRONT_ROW_3: {
    patternCode: 'FRONT_ROW_3',
    nameMn: 'Урд эгнээний 3 бай (Урд шугам шүүрдэх)',
    nameEn: 'Front Row Sweep (Slots 1, 2, 3)',
    maxTargets: 3,
    gridVisualSlots: [1, 2, 3],
    isAllyTarget: false,
    allowedCoeffMinPct: 135,
    allowedCoeffMaxPct: 155,
    totalBoardDamageCapPct: 465,
    balanceRationaleMn: 'Айлын бүх 6 хүнийг бус зөвхөн урд эгнээний 3 баатрыг дайрах тул бай тус бүрт 135%–155% ATK + хуяг бууруулах дебафф орно.',
    tacticalCounterMn: 'Урд эгнээнд 1–2 бат бөх Танк тавьж, эмзэг довтлогчдыг арын эгнээнд (Slot 4–6) байрлуулах.',
  },
  BACK_ROW_3: {
    patternCode: 'BACK_ROW_3',
    nameMn: 'Арын эгнээний 3 бай (Арын шугамын сумны мөндөр)',
    nameEn: 'Back Row Volley (Slots 4, 5, 6)',
    maxTargets: 3,
    gridVisualSlots: [4, 5, 6],
    isAllyTarget: false,
    allowedCoeffMinPct: 128,
    allowedCoeffMaxPct: 148,
    totalBoardDamageCapPct: 444,
    balanceRationaleMn: 'Арын эгнээний 3 DPS/Support баатар луу чиглэх тул урд эгнээний дайралтаас бага буюу 128%–148% ATK байна (Арын эгнээг нэг цохилтоор арчихаас сэргийлнэ).',
    tacticalCounterMn: 'Эмч болон бамбай өгдөг баатраар арын эгнээг хамгаалах.',
  },
  CLEAVE_ADJACENT_3: {
    patternCode: 'CLEAVE_ADJACENT_3',
    nameMn: 'Гол бай + Зэргэлдээ 2 дайсан (3 бай)',
    nameEn: 'Tactical Cleave (3 Targets)',
    maxTargets: 3,
    gridVisualSlots: [1, 2, 5],
    isAllyTarget: false,
    allowedCoeffMinPct: 135,
    allowedCoeffMaxPct: 150,
    totalBoardDamageCapPct: 450,
    balanceRationaleMn: 'Гол байнд 150% ATK, хажуугийн 2 зэргэлдээ байнд 135% ATK учруулж бөөгнөрсөн байрлалыг задлана.',
    tacticalCounterMn: 'Төв нүдэнд (Slot 2) хамгийн өндөр DEF-тэй Танкийг байрлуулах.',
  },
  RANDOM_VOLLEY_3: {
    patternCode: 'RANDOM_VOLLEY_3',
    nameMn: 'Санамсаргүй 3 бай (Мянган сумны мөндөр)',
    nameEn: 'Focused Multi-Arrow Volley (3 Targets)',
    maxTargets: 3,
    gridVisualSlots: [1, 4, 6],
    isAllyTarget: false,
    allowedCoeffMinPct: 132,
    allowedCoeffMaxPct: 148,
    totalBoardDamageCapPct: 444,
    balanceRationaleMn: 'Талбайг бүхэлд нь бус 3 баатар луу төвлөрч харвах тул бай тус бүрт 132%–148% ATK + Цус алдалт/Марк өгнө.',
    tacticalCounterMn: 'Урд эгнээний Танк «Провокаци / Taunt» идэвхжүүлж сумны чиглэлийг өөр дээрээ татах.',
  },
  ALL_ENEMIES_6_LOW: {
    patternCode: 'ALL_ENEMIES_6_LOW',
    nameMn: 'Бүх 6 дайсан (Талбайн дарамт · Бага Damage!)',
    nameEn: 'Full Battlefield Suppression (All 6 · Low Coeff)',
    maxTargets: 6,
    gridVisualSlots: [1, 2, 3, 4, 5, 6],
    isAllyTarget: false,
    allowedCoeffMinPct: 75,
    allowedCoeffMaxPct: 92,
    totalBoardDamageCapPct: 540,
    balanceRationaleMn: 'БАЛАНСЫН ХАТУУ ДҮРЭМ: Айлын бүх 6 хүн рүү дайрдаг Ultimate хэзээ ч өндөр damage-тэй байж болохгүй! Нэг баатарт ердөө 75%–92% ATK орно; гол зорилго нь нийт цус хасах болон Мораль/Хурд унагах дебафф өгөх юм.',
    tacticalCounterMn: 'Нийт багийн эдгээлт (AoE Heal) эсвэл Бүлгийн Сүлдийн бамбайгаар бүрэн хаах боломжтой.',
  },
  ALLY_FRONT_ROW_3: {
    patternCode: 'ALLY_FRONT_ROW_3',
    nameMn: 'Өөрийн урд эгнээний 3 баатар (Хуяг & Бамбай)',
    nameEn: 'Frontline Phalanx Shield (3 Allies)',
    maxTargets: 3,
    gridVisualSlots: [1, 2, 3],
    isAllyTarget: true,
    allowedCoeffMinPct: 110,
    allowedCoeffMaxPct: 135,
    totalBoardDamageCapPct: 360,
    balanceRationaleMn: 'Урд эгнээний 3 баатарт Max HP-ийн 22%–28%-тай тэнцэх бамбай + DEF +25% өгч дайсны урд шугамын дайралтыг тогтооно.',
    tacticalCounterMn: 'Арын эгнээ рүү шууд харвадаг (BACK_ROW_3 / BACKLINE_SNIPE_1) баатруудаар тойрч цохих.',
  },
  ALLY_TEAM_6_SUPPORT: {
    patternCode: 'ALLY_TEAM_6_SUPPORT',
    nameMn: 'Өөрийн бүх 6 баатар (Эдгээлт & Стратеги Бафф)',
    nameEn: 'Grand Imperial Command / Heal (All 6 Allies)',
    maxTargets: 6,
    gridVisualSlots: [1, 2, 3, 4, 5, 6],
    isAllyTarget: true,
    allowedCoeffMinPct: 80,
    allowedCoeffMaxPct: 105,
    totalBoardDamageCapPct: 540,
    balanceRationaleMn: 'Бүх 6 холбоотонг эдгээх эсвэл бафф өгөх тул нэг баатарт 80%–105% ATK эдгээлт эсвэл +15% ATK/SPD бафф (15% Cap дотор) өгнө.',
    tacticalCounterMn: 'Эдгээлт бууруулах (Grievous Wounds) дебафф эсвэл Эмчийг нь түрүүлж устгах.',
  },
};

export interface UltimateBalanceRuleRow {
  ruleId: string;
  ruleTitleMn: string;
  formulaOrBoundMn: string;
  designReasonMn: string;
}

export const ULTIMATE_BALANCE_RULES_WORKBOOK: UltimateBalanceRuleRow[] = [
  {
    ruleId: 'BAL_01',
    ruleTitleMn: 'Байны тоо ба Коэффициентийн Урвуу Хамаарал (Inverse Target Scaling)',
    formulaOrBoundMn: '1 бай: 240%–275% · 2 бай: 170%–195% · 3 бай (Урд/Ар): 128%–155% · 6 бай (Бүгд): 75%–92% ATK',
    designReasonMn: 'Хэрэв 6 хүн рүү дайрдаг баатар 150%+ damage хийвэл 2–3 AoE баатар нийлээд 1 ээлжинд тоглоомыг дуусгана. Тиймээс 6 байны дайралт зөвхөн 75%–92% ATK байна.',
  },
  {
    ruleId: 'BAL_02',
    ruleTitleMn: 'Урд эгнээ vs Арын эгнээний Хуваарилалт (2x3 Grid Row Discipline)',
    formulaOrBoundMn: 'Довтлогч баатруудын 82% нь зөвхөн 1–3 бай (Урд эгнээ, Арын эгнээ, эсвэл Багана) ононо. Зөвхөн 18% нь бүх 6 байг бага хүчээр хамарна.',
    designReasonMn: 'Тоглогч 2x3 талбай дээр баатраа урд тавих уу, ард нуух уу, Сэлгээний Тасалбар (Tactical Swap) хэзээ ашиглах вэ гэдэг жинхэнэ шатар шиг стратеги үүсгэнэ.',
  },
  {
    ruleId: 'BAL_03',
    ruleTitleMn: 'Зэрэглэлээс хамаарах Ультимейт Коэффициентийн Шаталбар (Rarity Multiplier)',
    formulaOrBoundMn: 'D: 0.85x · C: 0.90x · B: 0.95x · A: 1.00x · S: 1.05x · SS: 1.10x (Үндсэн загварын хязгаар дотор)',
    designReasonMn: 'SS баатар D цэргээс илүү хүчтэй боловч коэффициентийн зөрүү +25%-иас хэтрэхгүй тул F2P тоглогч зөв байрлал, синержигээр SS багийг ялах боломжтой.',
  },
  {
    ruleId: 'BAL_04',
    ruleTitleMn: 'Контрол (Stun/Freeze/Silence) болон Дебаффын Хязгаар',
    formulaOrBoundMn: '6 бай руу дайрдаг Ultimate хэзээ ч 100% Stun хийхгүй (Дээд тал нь 25% магадлал эсвэл -15% SPD/ATK).',
    designReasonMn: 'Бүх багийг гацааж (Perma-stun) тоглогчийг юу ч хийлгэхгүй хожих шударга бус механикаас бүрэн сэргийлнэ.',
  },
  {
    ruleId: 'BAL_05',
    ruleTitleMn: 'Түүхэн Үгсийн Бодлого (Historical Quote Policy · Workbook v2)',
    formulaOrBoundMn: 'Зөвхөн HC041 Модун Шаньюй & HC012 Юлий Цезарь нар TRANSLATED_HISTORICAL_QUOTE шошготой.',
    designReasonMn: 'Түүхэн эх сурвалжид үгчлэн тэмдэглэгдсэн эшлэлийг зохиомол уриа үгтэй холихгүй; бусад 178 картыг түүхэн намтраас сэдэвлэсэн уран сайхны үг (ORIGINAL_HISTORICAL_INSPIRED) болон цэргийн ангийн уухай (COLLECTIVE_UNIT_BARK) гэж ангилна.',
  },
];

export interface HeroVoiceAndUltimateRecord {
  cardId: string;               // HC001..HC180 (1:1 with roster_no)
  bibleCode: string;            // HC_001..HC_040, CAND_001..CAND_140
  rosterNo: number;             // 1..180
  nameMn: string;
  nameEn: string;
  factionCode: FactionGroupCode;
  factionNameMn: string;
  civilizationTagMn: string;
  eraNameMn: string;
  historicalPeriod: string;
  rarity: RarityTier;
  roleClassMn: string;
  portraitUrl: string;
  hasDedicatedAiPainting: boolean;

  // Voice Layer (Voice_Ultimate_Master)
  quoteAuthenticity: QuoteAuthenticityPolicy;
  quoteAuthenticityLabelMn: string;
  voiceSummonLineMn: string;       // Карт сугалах / Тулаанд гарах үеийн алдартай үг
  voiceUltimateLineMn: string;     // Ultimate чадвар идэвхжих үеийн уухай / тушаал
  voiceVictoryLineMn: string;      // Ялалтын үг
  historicalQuoteOriginMn: string; // Түүхэн эх сурвалж эсвэл намтрын тайлбар
  audioAssetPlaceholderId: string; // VO_HC001_ULT_MN (WAV/OGG placeholder)

  // Ultimate & Balance Layer
  ultimateNameMn: string;
  ultimateNameEn: string;
  historicalLoreToSkillLogicMn: string; // Түүхэн үйл явдлаас Ultimate чадварын логик хэрхэн ургасан тайлбар
  targetPatternCode: UltimateTargetPatternCode;
  targetPatternSpec: UltimateTargetTemplateSpec;
  perTargetCoeffPct: number;       // Нэгж байнд учруулах % ATK
  totalBoardDamagePct: number;     // Нийт талбайд гарах дээд % ATK
  secondaryEffectMn: string;       // Нэмэлт бафф/дебафф (+15% cap-тай нийцсэн)
  rageCost: number;                // 1000 Rage standard
  cooldownTurns: number;           // 3 or 4 turns
}

interface BespokeHeroVoiceUltSeed {
  quoteAuthenticity?: QuoteAuthenticityPolicy;
  voiceSummonLineMn: string;
  voiceUltimateLineMn: string;
  voiceVictoryLineMn: string;
  historicalQuoteOriginMn: string;
  ultimateNameMn: string;
  ultimateNameEn: string;
  historicalLoreToSkillLogicMn: string;
  targetPatternCode: UltimateTargetPatternCode;
  perTargetCoeffPct: number;
  secondaryEffectMn: string;
}

// ============================================================================
// BESPOKE VOICE & ULTIMATE SEEDS FOR ICONIC HISTORICAL CONQUERORS
// Every entry links a real historical event/legend -> voice lines -> balanced 2x3 target rule
// ============================================================================
const BESPOKE_VOICE_ULTIMATE_SEEDS: Record<number, BespokeHeroVoiceUltSeed> = {
  1: { // HC001 Чингис Хаан
    voiceSummonLineMn: '«Мөнх тэнгэрийн хүчин дор тал нутгийн түмэн морьтон нэгэн тугийн дор хуран чуулагтун!»',
    voiceUltimateLineMn: '«Есөн хөлт цагаан тугаа мандуул! Дайсны тэргүүн эгнээг сэтлэн давшигтун!»',
    voiceVictoryLineMn: '«Хүлэг морьдын минь туурай хүрсэн газар бүхэнд Их Засаг хууль минь тогтлоо.»',
    historicalQuoteOriginMn: '1206 оны Их Хуралдай болон Монголын Нууц Товчооны сэдэвт уран сайхны эх зохиол.',
    ultimateNameMn: 'Тэнгэрийн Их Засаг: Урд Шугамын Цөмрөлт',
    ultimateNameEn: 'Mandate of Eternal Heaven: Vanguard Crush',
    historicalLoreToSkillLogicMn: 'Чингис хаан дайсны бүх армийг тархай бутархай дайрахын оронд тэргүүн эгнээний удирдлагын жигүүрийг морин цэргийн цохилтоор цөмлөн задалдаг байснаас сэдэвлэж: Бүх 6 дайсан руу бус, дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 150% ATK цохилт өгч, өөрийн багийн Моралийг +12% өсгөнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 150,
    secondaryEffectMn: 'Урд эгнээний 3 дайсны DEF -15% (2 ээлж) · Өөрийн багийн ATK +12% (Cap +15% дотор)',
  },
  2: { // HC002 Хубилай Хаан
    voiceSummonLineMn: '«Дорноос Өрнө хүртэлх их далай, хуурай газрыг нэгэн тамгын дор зангиднам!»',
    voiceUltimateLineMn: '«Харьяат түмэн цэрэг, галт оньсон зэвсгүүд ээ · бүх талбайг дарж гал нээ!»',
    voiceVictoryLineMn: '«Дайду хотын алтан ордноос дэлхийн худалдаа, төрийн жолоог бид атгалаа.»',
    historicalQuoteOriginMn: '1271 онд Юань гүрнийг тунхаглаж Сүн улсын цайзуудыг оньсон их буугаар бүсэлсэн түүхээс сэдэвлэв.',
    ultimateNameMn: 'Их Гүрний Зарлиг: Талбайн Дарамт',
    ultimateNameEn: 'Imperial Yuan Decree: Field Suppression',
    historicalLoreToSkillLogicMn: 'Хубилай хаан Сянъян цайзыг бүслэхдээ Ил Хаант улсаас авчирсан аварга чулуу шидэгч оньсоор бүх бэхлэлтийг зэрэг доргиосон түүхээс сэдэвлэв. БАЛАНС: Бүх 6 дайсныг хамрах тул damage нь бага (88% ATK) байж, гол нь дайсны бүх багийн SPD болон DEF-ийг -12% бууруулна.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 88,
    secondaryEffectMn: 'Бүх 6 дайсанд 88% ATK (Бага AoE коэффициент) + SPD -12%, DEF -10% (2 ээлж)',
  },
  3: { // HC003 Сүбээдэй Баатар
    voiceSummonLineMn: '«Холын аянд хүлэг морь шалгагдаж, хүнд тулаанд баатар эр танигдана.»',
    voiceUltimateLineMn: '«Ухарч буй мэт хуурч занганд оруул! Арын эгнээний жанжныг нь бүслэн цохь!»',
    voiceVictoryLineMn: '«Калка голын эргээс Дунайн хөндий хүртэл бидний занганаас мултарсан дайсан үгүй.»',
    historicalQuoteOriginMn: '1223 оны Калка голын тулааны 9 өдрийн хуурамч ухрах тактикаас сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Калка Голын Ухрах Мэх: Арын Шугамын Отолт',
    ultimateNameEn: 'Feigned Retreat of Kalka: Backline Ambush',
    historicalLoreToSkillLogicMn: 'Сүбээдэй баатар дайсны урд эгнээний хүнд хуягтнуудыг 9 өдөр дагуулан сунжруулж, хамгаалалтгүй хоцорсон арын штаб болон харваачдыг нь гэнэдүүлэн бүсэлж устгасан түүхээс санаа авч: Урд эгнээг алгасан зөвхөн АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 145% ATK цохилт хийнэ.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 145,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 145% ATK + Rage сэргэлтийг 1 ээлж -20% сааруулна',
  },
  4: { // HC004 Аттила Хаан
    voiceSummonLineMn: '«Тэнгэрийн ташуур буух цагт алтан титэмт хаад ч өвдөг сөхөрмүй!»',
    voiceUltimateLineMn: '«Ангарагийн илдийг далай! Урд хэрмийг нь хэмх цохин айдас түгээ!»',
    voiceVictoryLineMn: '«Дунай мөрний цаана ч, Ромын хананы өмнө ч Хүн гүрний сүр хүч дуурслаа.»',
    historicalQuoteOriginMn: 'Йорданесын «Гетика» дахь Ангарагийн Илд (Sword of Mars)-ийн домгоос сэдэвлэв.',
    ultimateNameMn: 'Тэнгэрийн Ташуур: Урд Шугамын Айдас',
    ultimateNameEn: 'Scourge of God: Frontline Terror',
    historicalLoreToSkillLogicMn: 'Аттила хаан Зүүн болон Баруун Ромын хилийн цайзуудын урд шугамыг морин цэргийн дайралтаар сэтэлж сэтгэлзүйн айдас төрүүлдэг байснаас сэдэвлэн: УРД ЭГНЭЭНИЙ 3 ДАЙСАН руу 148% ATK цохилт өгч, Lifesteal (цус соролт) хийнэ.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 148,
    secondaryEffectMn: 'Урд эгнээний 3 байнд 148% ATK + Учруулсан хохирлын 20%-иар өөрийн HP-г нөхнө',
  },
  5: { // HC005 Зэв Ноён
    voiceSummonLineMn: '«Харвасан сум минь салхи зүсэж, онилсон бай минь хуяг нэвтэлнэ!»',
    voiceUltimateLineMn: '«Цагаан шонхрын хараагаар арын эгнээний тэргүүн жанжны хүзүүвчийг онцлон харва!»',
    voiceVictoryLineMn: '«Их Хаан надад Зэв хэмээх нэрийг хайрласан нь учиртай буюу.»',
    historicalQuoteOriginMn: '1201 оны Хүйтэний тулаанд Чингис хааны хүлгийн хүзүүг харваж, үнэнээ өчөөд Зэв нэр хүртсэн түүхээс.',
    ultimateNameMn: 'Хүзүүвч Нэвтлэх Ганц Зэв',
    ultimateNameEn: 'Armor-Piercing Falcon Arrow',
    historicalLoreToSkillLogicMn: 'Зэв ноён тулааны үймээн дунд дайсны хамгийн чухал жанжныг алсаас нэгэн мэргэн сумаар онодог түүхээс сэдэвлэж: Бүх баг руу бус, дайсны АРЫН ЭГНЭЭНИЙ ХАМГИЙН ӨНДӨР ATK-ТАЙ 1 БААТАР луу 255% ATK-ийн үхлийн мэргэн харвалт хийнэ.',
    targetPatternCode: 'BACKLINE_SNIPE_1',
    perTargetCoeffPct: 255,
    secondaryEffectMn: 'Арын 1 байнд 255% ATK + Дайсны DEF-ийн 30%-ийг үл тооцно (Armor Pierce)',
  },
  6: { // HC006 Боорчи
    voiceSummonLineMn: '«Найман шарга морийг чинь нэхэлцсэн тэр өдрөөс хойш анд минь чиний бамбай би билээ!»',
    voiceUltimateLineMn: '«Урд эгнээнийхэн бамбайгаа залга! Анд нөхдийнхөө өмнө төмөр хэрэм болон зогс!»',
    voiceVictoryLineMn: '«Сүүдэр мэт дагаж, сүлд мэт хамгаалах андгайгаа би биелүүллээ.»',
    historicalQuoteOriginMn: 'Монголын Нууц Товчоо: Тэмүжинтэй найман шарга адууг эргүүлэн авч, насан турш үнэнч явсан түүхээс.',
    ultimateNameMn: 'Хүлэг Андын Төмөр Халхавч',
    ultimateNameEn: 'Iron Bulwark of the Four Steeds',
    historicalLoreToSkillLogicMn: 'Боорчи тулааны хамгийн хүнд мөчид Их Хааны болон тэргүүн эгнээний бамбай болж зогсдог байснаас сэдэвлэн: Өөрийн УРД ЭГНЭЭНИЙ 3 БААТАРТ Max HP-ийн 25%-тай тэнцэх бамбай болон DEF +20% өгнө.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 125,
    secondaryEffectMn: 'Өөрийн урд эгнээний 3 баатарт 25% Max HP Бамбай + DEF +20% (2 ээлж)',
  },
  7: { // HC007 Бөртэ Үжин
    voiceSummonLineMn: '«Төрийн голомтыг түвшин сахиж, түмэн цэргийн сэтгэлийг нэгтгэх нь хатны эрдэм буюу.»',
    voiceUltimateLineMn: '«Их Ордын ерөөлөөр шархадсан дайчдаа анагааж, сүлд хийморийг нь сэргээ!»',
    voiceVictoryLineMn: '«Эв нэгдэлтэй улс гүрнийг ямар ч дайсан дийлэхгүй.»',
    historicalQuoteOriginMn: 'Их Монгол Улсын Тэргүүн Их Хатан Бөртэ Үжиний төрийн мэргэн зөвлөгөө, ордын түүхээс.',
    ultimateNameMn: 'Их Ордын Алтан Тамганы Ивээл',
    ultimateNameEn: 'Blessing of the Grand Khatun’s Seal',
    historicalLoreToSkillLogicMn: 'Бөртэ хатан Их Ордын ар талыг батлан дааж, дайчдын сэтгэл санааг сэргээдэг байснаас сэдэвлэн: Өөрийн БҮХ 6 БААТРЫН HP-г 95% ATK-аар эдгээж, 1 сөрөг дебаффыг арилгана.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 95,
    secondaryEffectMn: 'Өөрийн бүх 6 баатрыг 95% ATK-аар эдгээж, шаталт/хордлого дебаффыг цэвэрлэнэ',
  },
  8: { // HC008 Мандухай Сэцэн Хатан
    quoteAuthenticity: 'TRANSLATED_HISTORICAL_QUOTE',
    voiceSummonLineMn:
      '«Хасарын үрд очвол\nХар мөр татаж\nХамаг улсаасаа хагацаж\nХатан нэрээ алдана.\nХааны үрд очвол\nХаан тэнгэрт автагдаж\nХамаг улсаа эзэлж\nХатан нэрээ алдаршуулна.\nЦагаан хөвүүнд очвол\nЦагаан мөр татаж\nЦахар түмнийг эзэлж\nЦаглашгүй нэр алдаршина.»',
    voiceUltimateLineMn: '«Үйсэн саадагнаас сумны мөндөр буулгаж дайсны арын эгнээг сарниул!»',
    voiceVictoryLineMn: '«Батмөнх Даян хааны төр батжиж, тал нутагт амгалан тогтлоо.»',
    historicalQuoteOriginMn:
      'ТҮҮХЭН ЭШЛЭЛ (Эрдэнийн Товч / Алтан Товч, XV зуун): Мандухай сэцэн хатан Хасарын удам Өнөболдын гуйлтаас татгалзаж, Чингисийн алтан ургийн балчир Батмөнх Даян хааныг түшихээ тангарагласан алдарт түүхэн шүлэглэл.',
    ultimateNameMn: 'Сэцэн Хатны Морин Харвалт',
    ultimateNameEn: 'Mounted Volley of Queen Mandukhai',
    historicalLoreToSkillLogicMn: 'Мандухай хатан өөрөө хуяг дуулга өмсөн морин цэргээ тэргүүлж дайсны арын харваачдыг нумаар буулган авч байсан түүхээс сэдэвлэн: Дайсны АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 142% ATK харвалт хийнэ.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 142,
    secondaryEffectMn: 'Арын эгнээний 3 байнд 142% ATK + Өөрийн арын эгнээний CRIT +10% (2 ээлж)',
  },
  9: { // HC009 Жамуха
    voiceSummonLineMn: '«Адуучин, хоньчин хоёр нэгэн майханд багтдаггүй ч андгай тангараг хэзээ ч мартагдахгүй!»',
    voiceUltimateLineMn: '«Жадараны хос сэлмээр урд ба арын шугамыг нь нэвт зүсэн гар!»',
    voiceVictoryLineMn: '«Гүр Ханы нэр талын салхитай хамт мөнхөд дуурсагдах болно.»',
    historicalQuoteOriginMn: 'Монголын Нууц Товчоо дахь Тэмүжин, Жамуха хоёрын гурав дахь андын тангаргаас сэдэвлэв.',
    ultimateNameMn: 'Гүр Ханы Хос Илдний Зүсэлт',
    ultimateNameEn: 'Twin Saber Cleave of the Gur-Khan',
    historicalLoreToSkillLogicMn: 'Жамуха дайсны жагсаалын хамгийн сул нэг баганыг онилж урд болон арын баатрыг зэрэг сэтэлдэг тактикаас сэдэвлэн: Дайсны 1 БАГАНЫН (Урд + Ар 2 бай) баатруудад 188% ATK хохирол учруулна.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 188,
    secondaryEffectMn: '1 баганын 2 дайсанд 188% ATK + Цус алдалт (Bleed: ээлж бүрт 25% ATK, 2 ээлж)',
  },
  11: { // HC011 Александр Македонский
    voiceSummonLineMn: '«Ертөнцийн хязгаар хүртэл давших замд давшгүй уул, гаталшгүй мөрөн гэж үгүй!»',
    voiceUltimateLineMn: '«Гетайрын хүнд морин цэргүүд ээ · шаантаг жагсаалаар төв баганыг нь нэвт цөмөл!»',
    voiceVictoryLineMn: '«Гавгамелын талд Персийн их арми бидний жадны үзүүрт сөхөрлөө.»',
    historicalQuoteOriginMn: 'МЭӨ 331 оны Гавгамелын тулаанд Александрын хэрэглэсэн Шаантаг (Wedge) цөмрөлтөөс сэдэвлэв.',
    ultimateNameMn: 'Гавгамелын Шаантаг Цөмрөлт',
    ultimateNameEn: 'Companion Cavalry Wedge Pierce',
    historicalLoreToSkillLogicMn: 'Александр Гавгамелын тулаанд Персийн бүх армийг дайралгүй, яг Дарий хааны зогсож буй төв баганыг шаантаг жагсаалаар урдаас нь ар хүртэл нэвт сэтэлсэн түүхээс сэдэвлэн: 1 БАГАНЫН УРД БА АРЫН 2 БААТАР луу 195% ATK хүчтэй цөмрөлт хийнэ.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 195,
    secondaryEffectMn: 'Урд + Арын 2 байнд 195% ATK + CRIT Rate +15% · Арын байнд Stun (35% магадлал)',
  },
  12: { // HC012 Юлий Цезарь · TRANSLATED HISTORICAL QUOTE (#1 of 2 in Workbook v2!)
    quoteAuthenticity: 'TRANSLATED_HISTORICAL_QUOTE',
    voiceSummonLineMn: '«Шоо орхигдлоо! Рубикон голыг гаталсан цагт ухрах зам үгүй!»',
    voiceUltimateLineMn: '«Ирлээ, үзлээ, яллаа! (Veni, vidi, vici!) Легионууд аа, тэргүүн эгнээг нь бут цохь!»',
    voiceVictoryLineMn: '«Ирлээ, үзлээ, яллаа · Ромын бүргэд сүлд ялалтын оргилд мандлаа.»',
    historicalQuoteOriginMn: 'ТҮҮХЭН ОРЧУУЛГЫН ЭШЛЭЛ (Plutarch, Suetonius): МЭӨ 47 оны Зелагийн тулааны дараа Сенатад илгээсэн «Veni, vidi, vici» ба МЭӨ 49 оны «Alea iacta est».',
    ultimateNameMn: 'Рубиконы Шийдвэр: X Легионы Дайралт',
    ultimateNameEn: 'Veni Vidi Vici: Tenth Legion Assault',
    historicalLoreToSkillLogicMn: 'Цезарь Алези болон Фарсалын тулаанд нөөц X Легионоороо дайсны урд шугамыг сэтэлж, нэгэн зэрэг бүх легионыхоо байлдах урам зоригийг бадраадаг байснаас сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 152% ATK цохилт өгч, өөрийн багийн ATK-ийг +12% нэмнэ.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 152,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 152% ATK + Өөрийн багийн бүх гишүүнд ATK +12% (2 ээлж)',
  },
  13: { // HC013 Наполеон Бонапарт
    voiceSummonLineMn: '«Их буу бол тулааны талбайн хувь заяаг шийдвэрлэдэг жинхэнэ хаан мөн!»',
    voiceUltimateLineMn: '«Аустерлицийн нар мандлаа! Их бууны их батарейгаар дайсны арын шугамыг бөмбөгд!»',
    voiceVictoryLineMn: '«Цэрэг бүрийн минь үүргэвчинд маршалын очирт таяг бий.»',
    historicalQuoteOriginMn: '1805 оны Аустерлицийн тулааны Их Батарей (Grande Batterie)-н тактикаас сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Аустерлицийн Их Батарейн Бөмбөгдөлт',
    ultimateNameEn: 'Grand Battery of Austerlitz',
    historicalLoreToSkillLogicMn: 'Наполеон их бууны батарейгаа дайсны урд эгнээний дээгүүр давуулан арын нөөц болон командлалын шугам руу чиглүүлж бусниулдаг байснаас сэдэвлэн: Айлын бүх хүн рүү бус, АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 146% ATK бөмбөгдөлт хийнэ.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 146,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 146% ATK + Шаталт ба DEF -15% (2 ээлж)',
  },
  14: { // HC014 Леонид Хаан
    voiceSummonLineMn: '«Спартын дайчин бамбайгаа бариад ирнэ, эсвэл бамбай дээрээ өргүүлээд ирнэ!»',
    voiceUltimateLineMn: '«Хүрэл бамбайгаа залга! Фермопилийн хавцлаар нэг ч дайсныг бүү нэвтрүүл!»',
    voiceVictoryLineMn: '«Гурван зуун баатрын минь алдар мянган жил дуурсагдах болно.»',
    historicalQuoteOriginMn: 'МЭӨ 480 оны Фермопилийн тулаан болон Плутархын «Лаконик хэлц»-ээс сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Фермопилийн Хүрэл Хана',
    ultimateNameEn: 'Bronze Phalanx of Thermopylae',
    historicalLoreToSkillLogicMn: 'Леонид хаан нарийн хавцалд 300 дайчны бамбайг залган урд эгнээндээ нэвтэршгүй хана босгож, урд тулж ирсэн дайсныг жадаар сөрөн цохиж байснаас сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАРТ 140% ATK хохирол учруулж, өөртөө Taunt + 30% Бамбай авна.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 140,
    secondaryEffectMn: 'Урд 3 дайсанд 140% ATK + Леонид өөртөө Taunt (Дайралт татах) & DEF +25% авна',
  },
  15: { // HC015 Клеопатра
    voiceSummonLineMn: '«Илдээр дийлж үл чадах эзэнт гүрнийг ухаан, дипломат бодлогоор эрхшээлдээ оруулдаг юм.»',
    voiceUltimateLineMn: '«Исис бурхны алтан Анхын гэрлээр холбоотон дайчдаа сэргээж, дайсны хүчийг сульдаа!»',
    voiceVictoryLineMn: '«Нил мөрний давалгаа, Александрийн гэрэлт цамхаг мөнхөд гэрэлтэх болтугай.»',
    historicalQuoteOriginMn: 'Птолемейн Египетийн сүүлчийн хатан Клеопатра VII-ийн дипломат ур ухаанаас сэдэвлэв.',
    ultimateNameMn: 'Александрийн Алтан Титмийн Увдис',
    ultimateNameEn: 'Sovereign Grace of Alexandria',
    historicalLoreToSkillLogicMn: 'Клеопатра шууд зэвсгийн хүчээр бус холбоотнуудаа тэтгэж, эсрэг талын жанждын эрчийг сааруулдаг байснаас сэдэвлэн: Өөрийн БҮХ 6 БААТАРТ 90% ATK эдгээлт + ATK +12% өгч, дайсны урд эгнээний ATK-ийг -10% бууруулна.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 90,
    secondaryEffectMn: 'Бүх 6 холбоотонд 90% ATK Эдгээлт + ATK +12% (Cap +15% дотор)',
  },
  16: { // HC016 Ганнибал Барка
    voiceSummonLineMn: '«Бид зам олох болно, зам байхгүй бол шинээр зам гаргах болно!»',
    voiceUltimateLineMn: '«Альпийн цасан шуургыг сөрсөн байлдааны заанууд аа · урд эгнээг нь гишгэлэн хавчиж бүсэл!»',
    voiceVictoryLineMn: '«Каннын талд Ромын легионууд Карфагены хавчуурганд бүрэн орлоо.»',
    historicalQuoteOriginMn: 'МЭӨ 218 онд Альпийн нурууг давсан болон МЭӨ 216 оны Каннын давхар бүслэлтээс сэдэвлэв.',
    ultimateNameMn: 'Каннын Хавчуурга & Заант Дайралт',
    ultimateNameEn: 'Cannae Double Envelopment',
    historicalLoreToSkillLogicMn: 'Ганнибал байлдааны заанаар дайсны урд эгнээг цөмлөж, хоёр жигүүрээс нь хавчин бүсэлдэг байснаас сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 148% ATK цохилт өгч, тэдний DEF-ийг -15% унагана.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 148,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 148% ATK + DEF -15% ба Хурд -10% (2 ээлж)',
  },
  17: { // HC017 Жанна д'Арк
    voiceSummonLineMn: '«Айдасгүйгээр урагш давшигтун! Тэнгэрийн гэрэл бидний тугийг ивээж байна!»',
    voiceUltimateLineMn: '«Орлеаны цагаан тугийг өндөрт өргө! Шархадсан баатруудаа босгож, бамбайгаар халхал!»',
    voiceVictoryLineMn: '«Орлеан чөлөөлөгдөж, Франц орны итгэл найдвар дахин сэргэлээ.»',
    historicalQuoteOriginMn: '1429 оны Орлеаны бүслэлтийг сэтэлсэн Жанна д’Аркийн түүхэн урианаас сэдэвлэв.',
    ultimateNameMn: 'Орлеаны Гэрэлт Тугийн Ивээл',
    ultimateNameEn: 'Sacred Banner of Orléans',
    historicalLoreToSkillLogicMn: 'Жанна д’Арк тулаанд хүн хороохоосоо илүү цагаан тугаа барин тэргүүн эгнээнд зогсож цэргүүдийнхээ айдас, шархыг анагаадаг байснаас сэдэвлэн: Өөрийн БҮХ 6 БААТАРТ 15% Max HP Бамбай + Мораль/ATK +12% олгоно.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 95,
    secondaryEffectMn: 'Бүх 6 холбоотонд 15% Max HP Бамбай + ATK +12% ба Контрол эсэргүүцэл +20%',
  },
  21: { // HC021 Саладин
    voiceSummonLineMn: '«Жинхэнэ ялалт илдний хурцаар бус, шударга ёс ба цөлх ухаанаар олддог.»',
    voiceUltimateLineMn: '«Хаттины элсэн шуурга босог! Дайсны урд ба арын жагсаалын цангааг төрүүлэн сульдаа!»',
    voiceVictoryLineMn: '«Иерусалимын хаалга нээгдлээ · бууж өгсөн хүмүүст энэрэл үзүүлэгтүн.»',
    historicalQuoteOriginMn: '1187 оны Хаттины эврийн тулаанд Загалмайтны армийг усгүй цөлд бүсэлж ялсан түүхээс.',
    ultimateNameMn: 'Хаттины Эврийн Элсэн Бүслэлт',
    ultimateNameEn: 'Desert Mirage of Hattin',
    historicalLoreToSkillLogicMn: 'Саладин Хаттины тулаанд Загалмайтны бүх армийг усны эх үүсвэрээс тасалж, утаа болон элсэн шуургаар нийт бүрэлдэхүүнийг нь сульдаасан түүхээс сэдэвлэв. БАЛАНС: Бүх 6 дайсныг хамрах тул damage нь бага (86% ATK) байж, дайсны Эдгээлтийг -30%, ATK-ийг -12% бууруулна.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 86,
    secondaryEffectMn: 'Бүх 6 дайсанд 86% ATK (Бага AoE коэффициент) + Эдгээлт хүлээн авах чадвар -30% (2 ээлж)',
  },
  22: { // HC022 Ричард Арслан Зүрхт
    voiceSummonLineMn: '«Гурван алтан арслант тугийн дор Английн рыцариуд хэзээ ч ухрахгүй!»',
    voiceUltimateLineMn: '«Арсуфын хүнд морин цэргийн цохилт! Өмнөх дайсныг нь бамбайтай нь хамт хэмх цохь!»',
    voiceVictoryLineMn: '«Эр зоригт өрсөлдөгчдөө хүндэтгэл үзүүлэх нь рыцарь хааны ёс буюу.»',
    historicalQuoteOriginMn: '1191 оны Арсуфын тулаанд Ричард хаан өөрөө тэргүүн эгнээнд илд барин орсон түүхээс.',
    ultimateNameMn: 'Арслан Зүрхтийн Хаан Илдний Цохилт',
    ultimateNameEn: 'Lionheart’s Royal Broadsword Smash',
    historicalLoreToSkillLogicMn: 'Ричард хаан Арсуфын тулаанд хоёр гарын хүнд илдээр дайсны урд эгнээний тэргүүн баатрыг шууд халз тулан буулгаж авснаас сэдэвлэн: УРД ЭГНЭЭНИЙ 1 БАЙ руу маш өндөр 265% ATK цохилт хийж, өөрийн DEF-ийг +20% өсгөнө.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 265,
    secondaryEffectMn: 'Урд 1 байнд 265% ATK + Бамбай эвдэлт (Shield Break) · Өөртөө DEF +20%',
  },
  23: { // HC023 Доголон Төмөр (Timur)
    voiceSummonLineMn: '«Тэнгэрт ганц нар байдгийн адил газар дэлхийд нэг л эзэн суух учиртай!»',
    voiceUltimateLineMn: '«Самаркандын хүнд морин цэрэг, хуягт заанууд аа · төв жигүүрийг нь гурвалжин цохилтоор ниргэ!»',
    voiceVictoryLineMn: '«Делигээс Анкара хүртэл Төмөрийн сэлмийн өмнө тэсэж үлдсэн цайз үгүй.»',
    historicalQuoteOriginMn: '1402 оны Анкарагийн тулаан болон Самаркандын Төмөр хааны цэргийн шатрын тактикаас.',
    ultimateNameMn: 'Самаркандын Төмөр Нударга: Гурвалсан Цохилт',
    ultimateNameEn: 'Iron Fist of Samarkand: Tactical Cleave',
    historicalLoreToSkillLogicMn: 'Доголон Төмөр тулааныг шатар мэт тооцоолж, дайсны гол зангилаа цэг болон түүний хоёр хажуугийн жигүүрийг нэгэн зэрэг цохидог байснаас сэдэвлэн: Бүх 6 хүн рүү бус, ГОЛ БАЙ + ЗЭРГЭЛДЭЭ 2 ДАЙСАН (3 бай) руу 150% ATK цохилт хийнэ.',
    targetPatternCode: 'CLEAVE_ADJACENT_3',
    perTargetCoeffPct: 150,
    secondaryEffectMn: 'Гол бай ба зэргэлдээ 2 дайсанд (3 бай) 150% ATK + Шархтай байнд +15% нэмэлт хохирол',
  },
  24: { // HC024 Султан Бейбарс
    voiceSummonLineMn: '«Айн-Жалутын хөндийд Мамлюкийн ирвэс отолтоосоо үсрэх цаг ирлээ!»',
    voiceUltimateLineMn: '«Ирвэсний үсрэлт! Урд эгнээний дайсныг сэтэлж, арын баатрыг нь давхар сүлбэ!»',
    voiceVictoryLineMn: '«Каироос Дамаск хүртэл Мамлюкийн илд нутгаа хамгааллаа.»',
    historicalQuoteOriginMn: '1260 оны Айн-Жалутын тулаанд Бейбарсын хэрэглэсэн отолт ба сөрөг довтолгооноос.',
    ultimateNameMn: 'Айн-Жалутын Ирвэсний Сүлбэлт',
    ultimateNameEn: 'Panther’s Pounce of Ain Jalut',
    historicalLoreToSkillLogicMn: 'Султан Бейбарс («Ирвэс») дайсны тэргүүн ангийг хавцалд оруулан урдаас нь ар хүртэл нь нэг шугамаар сэтэлсэн түүхээс сэдэвлэн: 1 БАГАНЫН УРД + АР 2 БАЙ руу 185% ATK цохилт хийнэ.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 185,
    secondaryEffectMn: '1 баганын 2 дайсанд 185% ATK + Өөрийн Dodge (Бултана) +15% (2 ээлж)',
  },
  25: { // HC025 Авиценна (Ибн Сина)
    voiceSummonLineMn: '«Өвчний шалтгааныг таньсан цагт анагаах эм нь байгаль дэлхийд хэдийн бэлэн буй.»',
    voiceUltimateLineMn: '«Анагаах Ухааны Каноны эрдмээр бүх багийн шархыг эдгээж, хорыг тайлагтун!»',
    voiceVictoryLineMn: '«Эрдэм мэдлэг бол илд бамбайнаас ч илүү амь насыг аврагч хүч юм.»',
    historicalQuoteOriginMn: '1025 онд бичигдсэн Ибн Синагийн «Анагаах Ухааны Канон» (Al-Qanun fi al-Tibb) бүтээлээс.',
    ultimateNameMn: 'Анагаах Ухааны Канон: Амьдралын Охь',
    ultimateNameEn: 'Canon of Medicine: Elixir of Life',
    historicalLoreToSkillLogicMn: 'Ибн Синагийн «Анагаах Ухааны Канон» нь олон зуун жил цэргийн шарх, халдварыг эмчлэх гол судар байснаас сэдэвлэн: Өөрийн БҮХ 6 БААТРЫГ 100% ATK-аар эдгээж, 2 ээлжийн турш ээлж бүрийн эхэнд +5% HP нөхөн сэргэлт (Regen) өгнө.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 100,
    secondaryEffectMn: 'Бүх 6 холбоотонд 100% ATK Эдгээлт + 2 ээлжийн турш Regen (Ээлж бүрт 5% HP)',
  },
  26: { // HC026 Халид ибн аль-Валид
    voiceSummonLineMn: '«Зуун тулаанд есөн илд хугарсан ч ялалтын зам минь нэг ч удаа тасраагүй!»',
    voiceUltimateLineMn: '«Ярмукийн морин цэргийн тойролт! Дайсны арын эгнээний гол зангилааг цавч!»',
    voiceVictoryLineMn: '«Элсэн цөлийн салхи бидний хурдыг гүйцэхгүй.»',
    historicalQuoteOriginMn: '636 оны Ярмукийн тулаанд Халид ибн аль-Валидын морин цэргээрээ дайсны ар талыг бүсэлсэн түүхээс.',
    ultimateNameMn: 'Ярмукийн Хос Илдний Гэнэтийн Дайралт',
    ultimateNameEn: 'Sword of God: Yarmouk Flank Strike',
    historicalLoreToSkillLogicMn: 'Халид ибн аль-Валид Ярмукийн тулаанд хөдөлгөөнт морин цэргээрээ дайсны урд шугамыг тойрон гарч, арын эгнээний хамгийн аюултай жанжныг устгасан тактикаас сэдэвлэн: АРЫН ЭГНЭЭНИЙ 1 БАЙ руу 250% ATK цохилт хийнэ.',
    targetPatternCode: 'BACKLINE_SNIPE_1',
    perTargetCoeffPct: 250,
    secondaryEffectMn: 'Арын 1 байнд 250% ATK + Байг устгавал өөрийн Rage +300 нөхөгдөнө',
  },
  31: { // HC031 Ода Нобунага
    voiceSummonLineMn: '«Хуучин ёс журам шатан замхарч, шинэ эрин галт бууны нүргээнээр эхэлнэ!»',
    voiceUltimateLineMn: '«Нагашиногийн гурван эгнээт буучид аа · хулсан хаалтны ардаас урд эгнээг нь ээлжлэн шүрш!»',
    voiceVictoryLineMn: '«Тэнгэрийн доорх бүхнийг нэгэн илд, нэгэн тамгаар захирах цаг ирлээ.»',
    historicalQuoteOriginMn: '1575 оны Нагашиногийн тулаанд Такедагийн морин цэргийн эсрэг 3 эгнээ галт буу ашигласан түүхээс.',
    ultimateNameMn: 'Нагашиногийн Гурван Эгнээт Галт Шуурга',
    ultimateNameEn: 'Three-Rank Volley of Nagashino',
    historicalLoreToSkillLogicMn: 'Ода Нобунага Нагашиногийн тулаанд хулсан хашааны ардаас 3 эгнээ Танегашима буучдаар дайсны тэргүүн эгнээнд довтлон ирж буй морин цэргийг шууд буудан зогсоосон түүхээс сэдэвлэн: Дайсны бүх багийг бус, УРД ЭГНЭЭНИЙ 3 БААТАР луу 154% ATK галт сумаар шүршинэ.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 154,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 154% ATK + Шаталт (Burn) ба Морин цэргийн эсрэг +15% бонус',
  },
  32: { // HC032 Цинь Ши Хуанди
    voiceSummonLineMn: '«Зургаан улсыг нэгтгэж, түмэн газрын их хэрмийг босгосон Анхны Эзэн Хаан би байна!»',
    voiceUltimateLineMn: '«Терракотта шавар арми болон Цагаан хэрмийн жагсаал аа · урд шугамаа хуяглан сөрөг давшилтад ор!»',
    voiceVictoryLineMn: '«Нэг хууль, нэг бичиг үсэг, нэгэн эзэнт гүрэн мөнхөд орштугай.»',
    historicalQuoteOriginMn: 'МЭӨ 221 онд Хятадыг нэгтгэж Их Хэрэм болон Терракотта армийг байгуулсан түүхээс.',
    ultimateNameMn: 'Терракотта Легион & Төрийн Хаш Тамга',
    ultimateNameEn: 'Terracotta Phalanx & Imperial Seal',
    historicalLoreToSkillLogicMn: 'Цинь Ши Хуанди Цагаан хэрэм болон Терракотта армийн тэргүүн эгнээний жагсаалаар улсынхаа хилийг хамгаалдаг байснаас сэдэвлэн: Өөрийн УРД ЭГНЭЭНИЙ 3 БААТАРТ 26% Max HP Бамбай + DEF +20% өгч, дайсны урд эгнээнд сөрөг цохилт өгнө.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 130,
    secondaryEffectMn: 'Өөрийн урд эгнээний 3 баатарт 26% Max HP Бамбай + DEF +20% ба Сөрөг цохилт (Counter)',
  },
  33: { // HC033 Сүн Цзы
    voiceSummonLineMn: '«Дайсныг ч, өөрийгөө ч бүрэн таньсан жанжин зуун тулаанд ч эрсдэл хүлээхгүй.»',
    voiceUltimateLineMn: '«Дайтах Урлагийн есөн хувилбар: Холбоотон цэргүүдийн хурд, цохилтыг нэгэн зэрэг хурцал!»',
    voiceVictoryLineMn: '«Тулалдалгүйгээр дайсны сэтгэлийг буулган авах нь хамгийн дээд урлаг мөн.»',
    historicalQuoteOriginMn: 'Сүн Цзыгийн «Дайтах Урлаг» (Sunzi Bingfa) судрын сэдэвт уран сайхны эх зохиол.',
    ultimateNameMn: 'Дайтах Урлаг: Хуурмаг ба Бодитын Тэнцвэр',
    ultimateNameEn: 'The Art of War: Supreme Grand Strategy',
    historicalLoreToSkillLogicMn: 'Сүн Цзы өөрөө илд барин дайрахаас илүүтэй бүх армийнхаа байрлал, хурд, сэтгэлзүйг удирддаг байснаас сэдэвлэн: Өөрийн БҮХ 6 БААТРЫН ATK +12%, SPD +12% өсгөж, Rage +150 нэмнэ.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 90,
    secondaryEffectMn: 'Бүх 6 холбоотонд ATK +12%, SPD +12% (Cap +15% дотор) + Rage +150',
  },
  34: { // HC034 Гуань Юй
    voiceSummonLineMn: '«Тоорын цэцэрлэгт өргөсөн тангараг минь Хөх Лууны илдний ир мэт хувирашгүй!»',
    voiceUltimateLineMn: '«Хөх Луу Хавирган Сар жадны далайлт! Урд эгнээний гурван жанжныг нэгэн далайлтаар сөхрүүл!»',
    voiceVictoryLineMn: '«Хөнгөн дарс хөрөхөөс өмнө дайсны жанжныг буулган авлаа.»',
    historicalQuoteOriginMn: 'Гурван Улсын түүх болон «Гурван Улсын Тууж» дахь Гуань Юйн таван боомтыг нэвтэлсэн домгоос.',
    ultimateNameMn: 'Хөх Луу Хавирган Сарны Хөндлөн Цавчилт',
    ultimateNameEn: 'Green Dragon Crescent Frontline Sweep',
    historicalLoreToSkillLogicMn: 'Гуань Юй урт хүнд Гуаньдао жадаараа урд тулж ирсэн дайсны эгнээг хөндлөн шүүрдэн цавчдаг байснаас сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 152% ATK хүчтэй хөндлөн цавчилт хийнэ.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 152,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 152% ATK + CRIT Damage +20% (Бамбайтай байнд +15% бонус)',
  },
  35: { // HC035 Хуа Мулан
    voiceSummonLineMn: '«Аавынхаа хуягийг өмсөж, эх орныхоо хилийг манахад эр эм ялгаа юун!»',
    voiceUltimateLineMn: '«Умард хилийн салхи мэт довтол! Урд ба арын харуулыг нь нэгэн шугамаар нэвт сүлбэ!»',
    voiceVictoryLineMn: '«Арван хоёр жилийн аян дайн дуусаж, төрөлх гэртээ буцах өдөр ирлээ.»',
    historicalQuoteOriginMn: 'Умард Вэй улсын үеийн «Муланы Дуулал» (Mulan Ci) найраглалаас сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Хилийн Цэргийн Салхин Сүлбэлт',
    ultimateNameEn: 'Northern Frontier Wind Pierce',
    historicalLoreToSkillLogicMn: 'Мулан нум сум болон Цзянь илдийг хослуулан дайсны урд харуулыг харваж, улмаар арын эгнээ рүү шурган ордог хурдан тактикаас сэдэвлэн: 1 БАГАНЫН УРД + АР 2 БАЙ руу 186% ATK хохирол учруулна.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 186,
    secondaryEffectMn: '1 баганын 2 дайсанд 186% ATK + Өөрийн SPD ба Dodge +15% (2 ээлж)',
  },
  36: { // HC036 Миямото Мусаши
    voiceSummonLineMn: '«Хоёр тэнгэр нэгэн замд нийлэхүй · урт ба богино хос илд минь хоосон чанарыг огтолно.»',
    voiceUltimateLineMn: '«Нитен Ичи-рю: Хос Катанагийн хэрээсэн цавчилт! Өмнөх өрсөлдөгчийг ганцхан агшинд буулга!»',
    voiceVictoryLineMn: '«Жар гаруй халз тулаанд илд минь эргэлзээгүй байсан нь ялалтын нууц билээ.»',
    historicalQuoteOriginMn: '1645 онд Миямото Мусашигийн туурвисан «Таван Цагаригийн Судар» (Go Rin no Sho)-аас сэдэвлэв.',
    ultimateNameMn: 'Нитен Ичи-рю: Ганрюжимагийн Халз Цавчилт',
    ultimateNameEn: 'Niten Ichi-ryu: Dual Blade Execution',
    historicalLoreToSkillLogicMn: 'Мусаши бол арми удирдагч бус, 60 гаруй халз тулаанд (1v1 duel) өрсөлдөгчөө ганцхан шийдвэрлэх цохилтоор ялсан мастер тул: Зөвхөн УРД ЭГНЭЭНИЙ 1 БАЙ руу тоглоомын хамгийн өндөр 272% ATK цохилт хийнэ.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 272,
    secondaryEffectMn: 'Урд 1 байнд 272% ATK + Зайлшгүй Критикал цохилт (Guaranteed Crit if target HP < 50%)',
  },
  37: { // HC037 Жугэ Лян
    voiceSummonLineMn: '«Тэнгэрийн од эрхэс, газрын салхины чигийг уншсан жанжин түмэн хөлгийг ч үнс болгоно.»',
    voiceUltimateLineMn: '«Зүүн өмнөдийн салхи бослоо! Улаан хадны галт сумнаар дайсны арын флотыг шатаа!»',
    voiceVictoryLineMn: '«Хэвтээ Луугийн өдөн дэвүүр нэгэнт хөдөлсөн бол дайсны төлөвлөгөө нуран унадаг.»',
    historicalQuoteOriginMn: '208 оны Улаан Хадны тулаан (Battle of Red Cliffs)-ы галт хөлгийн тактикаас сэдэвлэв.',
    ultimateNameMn: 'Улаан Хадны Зүүн Салхины Галт Шуурга',
    ultimateNameEn: 'East Wind Firestorm of Red Cliffs',
    historicalLoreToSkillLogicMn: 'Жугэ Лян Улаан хадны тулаанд салхины чигийг ашиглан дайсны ар талд гинжээр холбосон хөлгүүдийг шатааснаас сэдэвлэн: Дайсны АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 146% ATK галт цохилт өгч, Шаталт (Burn) үүсгэнэ.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 146,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 146% ATK + Шаталт (Ээлж бүрт 30% ATK, 2 ээлж)',
  },
  41: { // HC041 / CAND_001 Модун Шаньюй · TRANSLATED HISTORICAL QUOTE (#2 of 2 in Workbook v2!)
    quoteAuthenticity: 'TRANSLATED_HISTORICAL_QUOTE',
    voiceSummonLineMn: '«Газар бол улсын үндэс мөн · түүнийг бусдад хэрхэн өгч болох билээ!»',
    voiceUltimateLineMn: '«Миний дуут сум хаашаа шунгинан тусна, түмэн нумчин тийшээ зүү орох зайгүй харвагтун!»',
    voiceVictoryLineMn: '«Нум сум татдаг бүх нүүдэлчин овог Хүннү гүрний нэгэн дээвэр дор нэгдлээ.»',
    historicalQuoteOriginMn: 'ТҮҮХЭН ОРЧУУЛГЫН ЭШЛЭЛ (Сыма Цянь, «Ши цзи» / Түүхийн тэмдэглэл, 110-р бүлэг): Модун Шаньюйн «Газар бол улсын үндэс» эшлэл болон эцэг Түмэн шаньюй, аргамаг морь руугаа Дуут сум (Маньчу сум) харваж түмэн цэргээ зүү орох зайгүй дагуулж сургасан түүх.',
    ultimateNameMn: 'Дуут Сумны Зарлиг: Түмэн Сумны Мөндөр',
    ultimateNameEn: 'Whistling Arrow Decree: Ten-Thousand Arrow Storm',
    historicalLoreToSkillLogicMn: 'ТАНЫ ХЭЛСЭН ТҮҮХЭН ЛОГИК & БАЛАНС: Модун Шаньюй «Дуут сум»-аа харвасан зүг рүү түмэн цэрэг нь нэгэн зэрэг харвахгүй бол цаазалдаг хатуу сахилга тогтоож, эцэг Түмэн шаньюйг зүү орох зайгүй олон мянган сумаар харваж хороосон түүхээс санаа авав! БАЛАНС: Бүх 6 хүн рүү тарааж харвах бус, Модуны Дуут сум туссан САНАМСАРГҮЙ 3 БАЙ (эсвэл Арын эгнээний 3 бай) руу бүх мянган сум төвлөрч буух тул бай тус бүрт 146% ATK + «Дуут сумны тэмдэг» (DEF -15%) учруулна!',
    targetPatternCode: 'RANDOM_VOLLEY_3',
    perTargetCoeffPct: 146,
    secondaryEffectMn: 'Дуут сум туссан 3 дайсан руу төвлөрсөн мянган сум (3 × 146% ATK) + DEF -15% ба Цус алдалт',
  },
  42: { // HC042 / CAND_002 Билгэ Хаган
    voiceSummonLineMn: '«Дээр хөх тэнгэр, доор бор дэлхий үүсэхэд төр улсаа бид Орхоны хөндийд мандуулсан!»',
    voiceUltimateLineMn: '«Орхоны гэрэлт хөшөөний зарлигаар тэргүүн эгнээний дайчдынхаа хуяг, зоригийг бадраа!»',
    voiceVictoryLineMn: '«Түрэг түмний нэр алдар чулуун бичээст мөнхөд сийлэгдэн үлдлээ.»',
    historicalQuoteOriginMn: '735 оны Билгэ хааны Орхоны руни бичээсийн сэдэвт уран сайхны эх зохиол.',
    ultimateNameMn: 'Орхон Бичээсийн Төрийн Сүлд',
    ultimateNameEn: 'Stele of the Orkhon Khaganate',
    historicalLoreToSkillLogicMn: 'Билгэ хаган тархай бутархай Түрэг аймгуудыг дахин нэгтгэж бат бөх хамгаалалт байгуулснаас сэдэвлэн: Өөрийн УРД ЭГНЭЭНИЙ 3 БААТАРТ 22% Max HP бамбай болон ATK/DEF +12% олгоно.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 120,
    secondaryEffectMn: 'Урд эгнээний 3 холбоотонд 22% Max HP Бамбай + ATK/DEF +12% (2 ээлж)',
  },
  43: { // HC043 / CAND_003 Тоньюкук
    voiceSummonLineMn: '«Нимгэн төмрийг нугалахад амар, нарийн модыг хугалахад хялбар · нэгдвэл дийлдэшгүй!»',
    voiceUltimateLineMn: '«Гурван хааны мэргэн зөвлөхийн тактик: Холбоотон бүх баатрын ээлж ба эрчийг сэргээ!»',
    voiceVictoryLineMn: '«Мэргэн бодлого арван түмэн цэргээс ч илүү үнэтэй.»',
    historicalQuoteOriginMn: '716 оны Мэргэн Тоньюкукийн гэрэлт хөшөөний бичээсээс сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Мэргэн Тоньюкукийн Алсын Хараа',
    ultimateNameEn: 'Grand Vizier Tonyukuk’s Foresight',
    historicalLoreToSkillLogicMn: 'Тоньюкук гурван хааны төрийн зөвлөх байж, дайсны нүүдлийг урьдчилан харж армиа сэргээдэг байснаас сэдэвлэн: Өөрийн БҮХ 6 БААТРЫГ 92% ATK-аар эдгээж, SPD +12% өгнө.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 92,
    secondaryEffectMn: 'Бүх 6 холбоотонд 92% ATK Эдгээлт + SPD +12% (2 ээлж)',
  },
  45: { // HC045 / CAND_005 Хавт Хасар
    voiceSummonLineMn: '«Есөн зуун алдын цаанаас ч Хавт Хасарын татсан нумын сум алдахыг үл мэднэ!»',
    voiceUltimateLineMn: '«Төмөр нумаа тултал тат! Урд ба арын дайсныг нь хуягтай нь хамт нэвт сүлбэн харва!»',
    voiceVictoryLineMn: '«Чингис ахын минь төр мандахад Хасарын нум хэзээд бэлэн!»',
    historicalQuoteOriginMn: 'Монголын Нууц Товчоо болон Бугу Хатагийн Есөнхэй мэргэн, Хавт Хасарын харвалтын домог.',
    ultimateNameMn: 'Хавт Хасарын Хуяг Нэвтлэгч Сум',
    ultimateNameEn: 'Khasar’s Armor-Splitting Heavy Arrow',
    historicalLoreToSkillLogicMn: 'Хавт Хасар жирийн хүн дийлшгүй хүнд нумаар дайсны урд хуягийг нэвт цохин ард нь зогссон дайсныг давхар онодог домогтой тул: 1 БАГАНЫН УРД БА АРЫН 2 БААТРЫГ 192% ATK-аар нэвт сүлбэн харвана.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 192,
    secondaryEffectMn: '1 баганын 2 дайсанд 192% ATK + DEF-ийн 25%-ийг үл тооцно',
  },
  48: { // HC048 / CAND_008 Бат Хаан
    voiceSummonLineMn: '«Ижил мөрний хөвөөнд Алтан Ордны сэнтий сүндэрлэж, Өрнөдийн хаад элчээ илгээнэ!»',
    voiceUltimateLineMn: '«Сайн Хааны морин арми · дайсны урд эгнээний гурван жигүүрийг нэгэн зэрэг дайран сэтэл!»',
    voiceVictoryLineMn: '«Сарай Бат хотын алтан дээвэр дор тал нутгийн амар амгалан тогтлоо.»',
    historicalQuoteOriginMn: '1236–1242 оны Бат хааны Өрнөдийн аян дайн болон Алтан Ордны улсын түүхээс.',
    ultimateNameMn: 'Алтан Ордны Тэргүүн Шугамын Давалгаа',
    ultimateNameEn: 'Golden Horde Vanguard Surge',
    historicalLoreToSkillLogicMn: 'Бат хаан Мохи болон Легницийн тулаанд Европын хүнд рыцариудын урд шугамыг морин цэргийн давалгаагаар сэтэлснээс сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 150% ATK цохилт өгнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 150,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 150% ATK + Өөрийн урд эгнээнд Lifesteal +15%',
  },
  50: { // HC050 / CAND_010 Хүлэгү Хаан
    voiceSummonLineMn: '«Аламутын уулын бэхлэлт ч, Багдадын өндөр хэрэм ч миний оньсон зэвсгийн өмнө нурна!»',
    voiceUltimateLineMn: '«Ил Хааны мянган галт чулуу шидэгч оньс · дайсны арын цайзыг галд!»',
    voiceVictoryLineMn: '«Персийн тэгш өндөрлөгт Ил Хаант улсын туг мандлаа.»',
    historicalQuoteOriginMn: '1256–1258 онд Хүлэгү хааны Аламут болон Багдадыг эзэлсэн бүслэлтийн тактикаас.',
    ultimateNameMn: 'Багдадын Бүслэлтийн Оньсон Гал',
    ultimateNameEn: 'Ilkhanate Siege Trebuchet Volley',
    historicalLoreToSkillLogicMn: 'Хүлэгү хаан цайзын хэрмийн ард нуугдсан дайсны гол хүчийг оньсон чулуу ба галт бөмбөгөөр устгадаг байснаас сэдэвлэн: Дайсны АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 148% ATK бөмбөгдөлт хийнэ.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 148,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 148% ATK + Бамбай болон DEF баффыг нь хуулна',
  },
  53: { // HC053 / CAND_013 Галдан Бошигт хаан · ТҮҮХЭН БАТАЛГААТ ЭШЛЭЛ & ВИКИПЕДИА БАРИМТ
    quoteAuthenticity: 'TRANSLATED_HISTORICAL_QUOTE',
    voiceSummonLineMn:
      '«Миний нутгийн газар шорооноос бурхан гуйсан ч бүү өг! Хаан үгүй бол улсын төр самтарна, Халх үгүй бол Монгол минь хагасарна!»',
    voiceUltimateLineMn:
      '«Зүүнгарын буучин отог, тэмээн их бууны жагсаал аа · эхлээд галт зэвсгээр бөөнөөр гал нээж, сумаар харван жадаар дайр!»',
    voiceVictoryLineMn:
      '«Хар Эрчис, Или, Ховдоос Алтишахр хүртэл Дөрвөн Ойрад · Зүүнгарын Хаант Улсын төр мандлаа!»',
    historicalQuoteOriginMn:
      'ТҮҮХЭН ЭХ СУРВАЛЖИЙН БАТАЛГААТ ЭШЛЭЛ: «Миний нутгийн газар шорооноос бурхан гуйсан ч бүү өг. Хаан үгүй бол улсын төр самтарна, Халх үгүй бол Монгол минь хагасарна.» · Зүүнгарын Хаант Улсын анхны хаан Эрдэнийн Галдан бошигт хаан (1644–1697, Цорос овог, Эрдэнэбаатар хунтайжийн хүү, Эсэн тайшийн удам, 1678 онд V Далай ламаас «Бошигт хаан» цол хүртсэн).',
    ultimateNameMn: 'Зүүнгарын Цэргийн Хувьсгал: Тэмээн Их Буу ба Буучин Отог',
    ultimateNameEn: 'Dzungar Military Revolution: Camel Cannon & Musket Volley',
    historicalLoreToSkillLogicMn:
      'Түүхч Спенсер Хайнес, Лян Фэн («Циньбянь Жилуэ»), Адишаа нарын судалгаагаар Галдан бошигт хаан Төв Евразийн тал нутагт анхны жинхэнэ «Цэргийн хувьсгал» хийж, Эрчис, Или, Ховд, Улаангомд төмөрлөг, дарь, цахиур бууны үйлдвэр болон 12 отог (Буучин, Тариачин, Захчин, Гөрөөчин) байгуулж, тэмээн дээр жижиг их буу суурилуулан эхлээд галт зэвсгээр бөөнөөр гал нээж, дараа нь нум сум, жадаар довтолдог тактикаар Олгой нуурын тулалдаанд (1690) Чингийн армийг ялсан түүхээс сэдэвлэв: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 152% ATK галт буу ба тэмээн их бууны цохилт өгч, DEF -15% ба Шаталт (Burn) үүсгэнэ.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 152,
    secondaryEffectMn:
      'Урд эгнээний 3 дайсанд 152% ATK + Тэмээн их бууны хуяг сэтлэлт (DEF -15%) ба Шаталт (2 ээлж)',
  },
  57: { // HC057 / CAND_017 Скипион Африкан
    voiceSummonLineMn: '«Замагийн талд Ганнибалын заануудыг гаргаж өнгөрөөх гудам нээ · тэгээд ар талаас нь цохь!»',
    voiceUltimateLineMn: '«Ромын манипуль жагсаал хуваагд! Дайсны төв ба зэргэлдээ жигүүрийг сөрөг цохилтоор буулга!»',
    voiceVictoryLineMn: '«Карфаген бууж өгч, Газрын дундад тэнгист Ромын ялалт баталгаажлаа.»',
    historicalQuoteOriginMn: 'МЭӨ 202 оны Замагийн тулаанд Скипион Африканы Ганнибалыг ялсан тактикаас.',
    ultimateNameMn: 'Замагийн Манипуль Сөрөг Цохилт',
    ultimateNameEn: 'Manipular Counter-Strike of Zama',
    historicalLoreToSkillLogicMn: 'Скипион Замагийн тулаанд легионыхоо эгнээг нээж дайсны довтолгоог сарниулаад, гол бай болон хажуугийн 2 жигүүрийг нь сөрөн цохисноос сэдэвлэн: ГОЛ БАЙ + ЗЭРГЭЛДЭЭ 2 ДАЙСАН (3 бай) руу 148% ATK цохилт хийнэ.',
    targetPatternCode: 'CLEAVE_ADJACENT_3',
    perTargetCoeffPct: 148,
    secondaryEffectMn: '3 байнд 148% ATK + Өөрийн багийн урд эгнээний DEF +15% (2 ээлж)',
  },
  76: { // HC076 / CAND_036 Кир II Агуу
    voiceSummonLineMn: '«Би бол дөрвөн зүгийн эзэн, Хаадын Хаан Кир · эзлэгдсэн ард түмний эрх, шүтлэгийг хүндэтгэнэ!»',
    voiceUltimateLineMn: '«Персеполийн Үхэшгүй Мянгатын жагсаал аа · урд эгнээний дайсныг нэгэн зэрэг түрэн цохь!»',
    voiceVictoryLineMn: '«Вавилоны Иштар хаалга тулаангүйгээр нээгдэж, Кирийн бортого түүхэнд үлдлээ.»',
    historicalQuoteOriginMn: 'МЭӨ 539 оны «Кирийн Бортого» (Cyrus Cylinder) тунхаг бичээсээс сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Хаадын Хааны Тэргүүн Давшилт',
    ultimateNameEn: 'King of Kings: Achaemenid Vanguard',
    historicalLoreToSkillLogicMn: 'Кир хаан Үхэшгүй Мянгат цэргээрээ дайсны урд шугамыг түрэн цохиж, өөрийн армийн моралийг өргөдөг байснаас сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 148% ATK цохилт өгнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 148,
    secondaryEffectMn: 'Урд 3 дайсанд 148% ATK + Өөрийн багийн бүх баатарт HP +10% Бамбай',
  },
  84: { // HC084 / CAND_044 Сулейман Агуу
    voiceSummonLineMn: '«Илдээр эзэлсэн газар нутгийг зөвхөн шударга хууль, төрийн цаазаар л тогтоон барьдаг юм!»',
    voiceUltimateLineMn: '«Османы эзэнт гүрний их буучид, Янычарууд аа · дайсны бүх бэхлэлтэд гал нээ!»',
    voiceVictoryLineMn: '«Алтан эвэрт булангаас Дунай мөрөн хүртэл Кануни Сулейманы хууль хэрэгжлээ.»',
    historicalQuoteOriginMn: 'XVI зууны Османы Султан I Сулейман («Кануни» буюу Хууль тогтоогч)-ы түүхээс.',
    ultimateNameMn: 'Кануни Султаны Эзэнт Гүрний Их Бууны Зарлиг',
    ultimateNameEn: 'Imperial Firman of Suleiman the Magnificent',
    historicalLoreToSkillLogicMn: 'Сулейман хаан Родос, Белград, Мохачийн тулаанд их буу болон Янычарын нэгдсэн галаар дайсны бүх талбайг дарж авснаас сэдэвлэв. БАЛАНС: Бүх 6 дайсныг хамрах тул нэгж байнд бага (86% ATK) хохирол өгч, дайсны DEF-ийг -12% бууруулна.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 86,
    secondaryEffectMn: 'Бүх 6 дайсанд 86% ATK (Бага AoE коэффициент) + DEF -12% ба CRIT Resist -10%',
  },
  95: { // HC095 / CAND_055 Томоэ Годзэн
    voiceSummonLineMn: '«Сакура цэцэг салхинд хийсэх мэт миний Нагината жад дайсны хуягийг зүснэ!»',
    voiceUltimateLineMn: '«Авазугийн сүүлчийн дайралт! Өмнөх дайсны жанжныг эмээл дээрээс нь цавчин унага!»',
    voiceVictoryLineMn: '«Мянган самурайтай дүйцэх нэр төрөө би тулааны талбарт баталлаа.»',
    historicalQuoteOriginMn: '«Хэйкэ Моногатари» тууль дахь Томоэ Годзэний 1184 оны Авазугийн тулааны домгоос.',
    ultimateNameMn: 'Сакура Шуурганы Нагината Цавчилт',
    ultimateNameEn: 'Cherry Blossom Naginata Sever',
    historicalLoreToSkillLogicMn: 'Томоэ Годзэн Авазугийн тулаанд дайсны хамгийн хүчирхэг самурай Онда но Морошигэг халз дайрч эмээл дээрээс нь буулгаж авсан домогтой тул: УРД ЭГНЭЭНИЙ 1 БАЙ руу 260% ATK хүчтэй цохилт хийнэ.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 260,
    secondaryEffectMn: 'Урд 1 байнд 260% ATK + Өөрийн CRIT Rate +15% ба SPD +12%',
  },
  104: { // HC104 / CAND_064 Адмирал Ли Сунсин
    voiceSummonLineMn: '«Надад арван хоёр хөлөг онгоц байгаа цагт дайсны флот энэ хоолойгоор хэзээ ч нэвтрэхгүй!»',
    voiceUltimateLineMn: '«Яст мэлхий онгоцны луун амнаас галт их буугаар дайсны урд эгнээг утаан дунд бөмбөгд!»',
    voiceVictoryLineMn: '«Үхье гэвэл амьдарна, амьдаръя гэвэл үхнэ · Чосоны тэнгис амгалан боллоо.»',
    historicalQuoteOriginMn: '1597 оны Мёнряны далайн тулааны өмнө Ли Сунсины бичсэн өдрийн тэмдэглэлээс сэдэвлэв.',
    ultimateNameMn: 'Кобуксон Яст Мэлхий Онгоцны Галт Хана',
    ultimateNameEn: 'Geobukseon Turtle Ship Broadside',
    historicalLoreToSkillLogicMn: 'Адмирал Ли Сунсин төмөр хуягт Яст мэлхий онгоцоороо дайсны флотын тэргүүн эгнээ рүү орж хоёр бөөрний их буугаар урд шугамыг нь бут цохидог байснаас сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 152% ATK цохилт өгч, өөрийн урд эгнээнд DEF +15% өгнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 152,
    secondaryEffectMn: 'Урд 3 дайсанд 152% ATK + Шаталт · Өөрийн урд эгнээний DEF +15% (2 ээлж)',
  },
  114: { // HC114 / CAND_074 Октавиан Август
    voiceSummonLineMn: '«Тоосгоор баригдсан Ромыг хүлээн аваад, гантиг чулуун эзэнт гүрэн болгон үлдээнэ!»',
    voiceUltimateLineMn: '«Пакс Романа · Ромын Энх Амгалангийн зарлигаар бүх легионы хамгаалалт ба хүчийг бататга!»',
    voiceVictoryLineMn: '«Акциумын тэнгисээс Дунай хүртэл Ромын Эзэнт Гүрний алтан үе эхэллээ.»',
    historicalQuoteOriginMn: 'Ромын анхны эзэн хаан Октавиан Августын «Res Gestae» болон Светонийн тэмдэглэлээс сэдэвлэв.',
    ultimateNameMn: 'Пакс Романа: Эзэнт Гүрний Алтан Зарлиг',
    ultimateNameEn: 'Pax Romana: Imperial Golden Decree',
    historicalLoreToSkillLogicMn: 'Август хаан эзэнт гүрнийхээ бүх легионы хангамж, сахилга батыг жигд чангатгаснаас сэдэвлэн: Өөрийн БҮХ 6 БААТАРТ 18% Max HP Бамбай + ATK/DEF +12% олгоно.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 95,
    secondaryEffectMn: 'Бүх 6 холбоотонд 18% Max HP Бамбай + ATK +12%, DEF +12% (Cap +15% дотор)',
  },
  117: { // HC117 / CAND_077 Томирис Хатан
    voiceSummonLineMn: '«Тал нутгийн эрх чөлөөнд халдсан эзэн хаанд би цуснаас нь ханатал уулгах болно!»',
    voiceUltimateLineMn: '«Массагетын морьт дайчид аа · Сырдарья мөрний эрэг дээр дайсны тэргүүн эгнээг цавчин унага!»',
    voiceVictoryLineMn: '«Сака түмний нутаг хэзээ ч харийн боол болохгүй.»',
    historicalQuoteOriginMn: 'Геродотын «Түүх» (I боть) дахь Массагетын хатан Томирисын домгоос сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Массагетын Хатны Өшөө Авалт',
    ultimateNameEn: 'Vengeance of Queen Tomyris',
    historicalLoreToSkillLogicMn: 'Томирис хатан дайсны тэргүүн жанжин болон урд эгнээг отолтод оруулан бут цохисон домогтой тул: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 150% ATK цохилт өгч, цус алдалт үүсгэнэ.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 150,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 150% ATK + Цус алдалттай байнд +20% CRIT Damage',
  },
  118: { // HC118 / CAND_078 Осман I
    voiceSummonLineMn: '«Зүүдэлсэн агуу мод минь гурван тивийг бүрхэх эзэнт гүрний үндэс болно!»',
    voiceUltimateLineMn: '«Гази морьтон дайчид аа · тэргүүн эгнээний бэхлэлтийг сэтлэн давшигтун!»',
    voiceVictoryLineMn: '«Анатолийн уулсаас Османы удмын сүлд мандан бадарлаа.»',
    historicalQuoteOriginMn: 'Османы эзэнт гүрнийг үндэслэгч I Османы «Османы зүүд» түүхэн уламжлалаас.',
    ultimateNameMn: 'Гази Дайчдын Эзэнт Гүрний Давшилт',
    ultimateNameEn: 'Founder’s Ghazi Vanguard Charge',
    historicalLoreToSkillLogicMn: 'I Осман хилийн Гази морьт дайчдаараа дайсны урд шугамын цайзуудыг ээлж дараалан сэтэлснээс сэдэвлэн: Дайсны УРД ЭГНЭЭНИЙ 3 БААТАРТ 152% ATK хохирол учруулна.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 152,
    secondaryEffectMn: 'Урд 3 дайсанд 152% ATK + Өөрийн багийн урд эгнээнд ATK +12% (2 ээлж)',
  },
  122: { // HC122 / CAND_082 Рамзес II
    voiceSummonLineMn: '«Кадешийн талд Амон-Ра бурхны ивээл дор Фараоны алтан тэрэг гялалзан давхина!»',
    voiceUltimateLineMn: '«Египетийн хоёр мянган байлдааны тэрэг ээ · дайсны арын эгнээг сумны бороогоор шүрш!»',
    voiceVictoryLineMn: '«Абу-Симбелийн хадан сүмд миний ялалт мянган жил хадгалагдана.»',
    historicalQuoteOriginMn: 'МЭӨ 1274 оны Кадешийн тулааны бичээсээс сэдэвлэсэн эх зохиол.',
    ultimateNameMn: 'Кадешийн Алтан Тэрэгний Харвалт',
    ultimateNameEn: 'Golden Chariot Volley of Kadesh',
    historicalLoreToSkillLogicMn: 'Рамзес II хурдан байлдааны тэргэн дээрээс нум сумаар дайсны арын шугамыг бүслэн харвадаг байснаас сэдэвлэн: Дайсны АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 146% ATK харвалт хийнэ.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 146,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 146% ATK + SPD -12% (2 ээлж)',
  },
  143: { // HC143 / CAND_103 Ашока Хаан
    voiceSummonLineMn: '«Илдний ялалтаас илүү Дхарма буюу энэрэнгүй хуулийн ялалт өнө удаан оршино!»',
    voiceUltimateLineMn: '«Арслант баганын сүр хүчээр урд эгнээний дайчдаа алтан бамбайгаар халхал!»',
    voiceVictoryLineMn: '«Маурийн эзэнт гүрэн даяар энх амгалангийн чулуун баганууд сүндэрлэлээ.»',
    historicalQuoteOriginMn: 'МЭӨ III зууны Энэтхэгийн Маурийн эзэн хаан Ашокагийн чулуун баганын зарлигуудаас.',
    ultimateNameMn: 'Ашокагийн Дхарма Хүрдийн Хамгаалалт',
    ultimateNameEn: 'Dharma Chakra Imperial Aegis',
    historicalLoreToSkillLogicMn: 'Ашока хаан Калингагийн дайны дараа улс орноо хамгаалах энэрэнгүй засаглал тогтоосноос сэдэвлэн: Өөрийн БҮХ 6 БААТАРТ 92% ATK эдгээлт + DEF +15% олгоно.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 92,
    secondaryEffectMn: 'Бүх 6 холбоотонд 92% ATK Эдгээлт + DEF +15% (2 ээлж)',
  },

  // ==========================================================================
  // NEW 40 ERA & LIFE-STAGE VARIANT CARDS (HC181 – HC220)
  // Every variant card has distinct voice lines, distinct 2x3 target pattern,
  // and distinct attack multiplier from its canonical base card (HC001–HC180).
  // ==========================================================================
  181: { // HC181 Залуу Тэмүжин (vs Base HC001 Чингис Хаан: FRONT_ROW_3 150% ATK)
    voiceSummonLineMn: '«Онон мөрний хөвөөнөөс Бурхан Халдуны нөмөрт тархай бутархай овог аймгийг нэгтгэхээр би мордлоо!»',
    voiceUltimateLineMn: '«Анд нөхөд, хүлэг морьтон залуус аа · салхи мэт хурдалж дайсны жигүүрийг гурвалжин дайралтаар сэтэл!»',
    voiceVictoryLineMn: '«Зовох цагт нөхөрлөсөн андуудтайгаа байхад Хөх Монголын төр мандах цаг ойрхон байна.»',
    historicalQuoteOriginMn: '1180–1205 онд Залуу Тэмүжин Боорчи, Зэлмэ нарын анхны нөхөдтэйгөө овог аймгуудыг нэгтгэж эхэлсэн үеийн эх зохиол.',
    ultimateNameMn: 'Хөх Монголын Эхлэл: Залуу Чонын Дайралт',
    ultimateNameEn: 'Dawn of Blue Mongol: Young Wolf Flank Charge',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC001 Чингис хаан (SS, Урд эгнээний 3 бай × 150% ATK)-аас ялгаатай нь Залуу Тэмүжин (A зэрэглэл, хурдан Морин командлагч) нь цөөн тооны шаламгай нөхдөөрөө дайсны гол бай болон хажуугийн жигүүрийг гэнэдүүлэн цохиж (CLEAVE_ADJACENT_3: 3 бай × 140% ATK), багийн бүх гишүүний SPD +10%, өөрийн ATK +15% өсгөнө.',
    targetPatternCode: 'CLEAVE_ADJACENT_3',
    perTargetCoeffPct: 140,
    secondaryEffectMn: 'Гол бай + зэргэлдээ 2 дайсанд 140% ATK · Багийн бүх гишүүний SPD +10%, өөрийн ATK +15% (2 ээлж)',
  },
  182: { // HC182 Юань гүрний Их хаан Хубилай (vs Base HC002 Хубилай Хаан: ALL_ENEMIES_6_LOW 88% ATK)
    voiceSummonLineMn: '«Даду хотын Алтан Ордноос Тэнгэрийн доорх Их Юань гүрний хууль цаазыг би соёрхож байна!»',
    voiceUltimateLineMn: '«Луугийн эзэнт сүлдэт бамбайг өргө! Тэргүүн эгнээний баатруудыг эзэнт гүрний хуягаар бүрх!»',
    voiceVictoryLineMn: '«Шар тэнгисээс Төв Азийн тал хүртэл Их Юань гүрний энх амгалан бат оршлоо.»',
    historicalQuoteOriginMn: '1271–1294 онд Хубилай хаан Даду нийслэлд Юань гүрний эзэн хаанаар заларсан оргил үеийн эх зохиол.',
    ultimateNameMn: 'Луугийн Эзэнт Бамбай: Даду Ордны Хамгаалалт',
    ultimateNameEn: 'Imperial Dragon Bulwark of Dadu',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC002 Хубилай хаан (6 дайсанд 88% ATK оньсон их бууны дайралт хийдэг)-аас эрс ялгаатай нь HC182 Юань гүрний Их хаан Хубилай нь Хамгаалагч/Стратегич (DEF 176, HP 1680) үүрэгтэй бөгөөд ӨӨРИЙН УРД ЭГНЭЭНИЙ 3 БААТАРТ 132% масштабтай Луугийн бамбай (20% Max HP Shield) + багийн DEF +25% олгоно.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 132,
    secondaryEffectMn: 'Өөрийн урд 3 баатарт 20% Max HP Бамбай + Багийн DEF +25% (2 ээлж)',
  },
  183: { // HC183 Өрнөдийг доргиосон Сүбээдэй (vs Base HC003 Сүбээдэй: BACK_ROW_3 145% ATK)
    voiceSummonLineMn: '«Ижил мөрнөөс Карпатын цаст даваа, Дунайн хөндий хүртэл миний морин армид саад болох цайз үгүй!»',
    voiceUltimateLineMn: '«Талын хоёр жигүүрээр зэрэг ороож дайсны урд ба арын гол баганыг чулуун оньсоор нэвт ниргэ!»',
    voiceVictoryLineMn: '«Мохи болон Легницийн талд Европын хүнд хуягт рыцариуд Монголын тактикийн өмнө сөхөрлөө.»',
    historicalQuoteOriginMn: '1236–1242 оны Өрнөдийн их аян дайнд Сүбээдэй баатар Унгар, Польшийн армийг бут цохисон түүхээс.',
    ultimateNameMn: 'Талын Хоёр Жигүүр: Өрнөдийн Аян Дайны Цөмрөлт',
    ultimateNameEn: 'Dual Wings of the Steppe: European Blitz',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC003 Сүбээдэй (S зэрэглэл, Арын 3 бай × 145% ATK)-аас ялгаатай нь HC183 Өрнөдийг доргиосон Сүбээдэй (SS зэрэглэл, SPD 154, ATK 184) нь Мохи голын гүүрэн дээр чулуу шидэгч оньс ба морин жигүүрээр дайсны төв баганыг нэвт цөмөлсөн тактикаар 1 БАГАНЫН 2 ДАЙСНЫГ 195% ATK-аар сүлбэж, багийн SPD +15% өсгөнө.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 195,
    secondaryEffectMn: '1 баганын урд ба арын 2 дайсанд 195% ATK + Багийн SPD +15% (2 ээлж)',
  },
  184: { // HC184 Диктатор Юлий Цезарь (vs Base HC012 Цезарь: PIERCE_COLUMN_2 188% ATK)
    voiceSummonLineMn: '«Рубикон голыг гаталж Ромын хувь заяаг гартаа авсан цагаас хойш Сенат ч, Легион ч миний зарлигийг дагана!»',
    voiceUltimateLineMn: '«Диктаторын дээд зарлиг! Арвандугаар легион урд эгнээг хуягт бамбайгаар дарж цөмөл!»',
    voiceVictoryLineMn: '«Фарсалаас Ромын Форум хүртэл мөнхийн Диктаторын титэм бат тогтлоо.»',
    historicalQuoteOriginMn: 'МЭӨ 49–44 онд Юлий Цезарь Рубиконыг гаталж Ромын Бүгд Найрамдах Улсын Диктатор болсон үеийн эх зохиол.',
    ultimateNameMn: 'Легионы Дээд Зарлиг: Диктаторын Цохилт',
    ultimateNameEn: 'Supreme Dictator Decree: Legion Vanguard Smash',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC012 Юлий Цезарь (1 баганын 2 бай × 188% ATK)-аас ялгаатай нь HC184 Диктатор Юлий Цезарь нь дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 154% ATK цохилт өгөхийн зэрэгцээ бүх холбоотны ATK ба DEF-ийг өсгөдөг.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 154,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 154% ATK · Бүх холбоотны ATK +15%, DEF +15% (2 ээлж)',
  },
  185: { // HC185 Эзэн хаан Наполеон (vs Base HC013 Наполеон Бонапарт: BACK_ROW_3 148% ATK)
    voiceSummonLineMn: '«Аустерлицийн алтан нар мандлаа! Францын Эзэн хааны Их Армийн өмнө гурван эзэн хаан сөгдөх болно!»',
    voiceUltimateLineMn: '«Эзэн хааны Их Батарей · Працены өндөрлөгөөс дайсны бүх зургаан байрлалыг их бууны шуургаар бөмбөгд!»',
    voiceVictoryLineMn: '«Нотр-Дамын титмээс Европын төв хүртэл миний их бууны дуу ялалтыг тунхаглалаа.»',
    historicalQuoteOriginMn: '1805 оны 12-р сарын 2-ны Аустерлицийн «Гурван эзэн хааны тулалдаан»-ы оргил үеэс сэдэвлэв.',
    ultimateNameMn: 'Аустерлицийн Их Бууны Шуурга',
    ultimateNameEn: 'Grand Battery Barrage of Austerlitz',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC013 Наполеон (Арын эгнээний 3 бай × 148% ATK)-аас ялгаатай нь HC185 Эзэн хаан Наполеон нь Аустерлицийн бүх талбайг их буугаар бүрхэж БҮХ 6 ДАЙСАН руу 92% ATK (6-байны дээд баланс лимит) хохирол өгч, бүх дайсны DEF -20% унагана.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 92,
    secondaryEffectMn: 'Бүх 6 дайсанд 92% ATK их бууны AoE хохирол + Дайсны DEF -20% (2 ээлж)',
  },
  186: { // HC186 Чөтгөр хаан Ода Нобунага (vs Base HC031 Ода Нобунага: FRONT_ROW_3 150% ATK)
    voiceSummonLineMn: '«Зургаа дахь Тэнгэрийн Чөтгөр Хаан би эртний хуучин ёсыг галт сумаар үнс нурам болгохоор ирлээ!»',
    voiceUltimateLineMn: '«Нагашиногийн гурван мянган галт буучид аа · модон хаалтны араас дайсны арын шугамыг галаар хуйхал!»',
    voiceVictoryLineMn: '«Тэнка Фүбү · Зэвсгийн хүчээр Японыг нэгэн тамган дор нэгтгэх зам нээгдлээ.»',
    historicalQuoteOriginMn: '1575 оны Нагашиногийн тулалдаанд Ода Нобунага 3 эгнээ галт бууны ээлжит галаар Такэдагийн морин цэргийг бут цохисон түүхээс.',
    ultimateNameMn: 'Нагашиногийн Галт Шугам: Чөтгөр Хааны Буудлага',
    ultimateNameEn: 'Demon King’s Nagashino Three-Rank Volley',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC031 Ода Нобунага (Урд эгнээний 3 бай × 150% ATK)-аас ялгаатай нь HC186 Чөтгөр хаан Ода Нобунага (ATK 196) нь RANDOM_VOLLEY_3 загвараар 3 бай руу 148% ATK галт бууны мөндөр буулгаж, 2 ээлжийн хүчтэй Түлэгдэлт (Burn) үүсгэнэ.',
    targetPatternCode: 'RANDOM_VOLLEY_3',
    perTargetCoeffPct: 148,
    secondaryEffectMn: '3 байнд 148% ATK галт буудлага + 2 ээлжийн Түлэгдэлт (Burn: ээлж бүрт 30% ATK)',
  },
  187: { // HC187 Модун шаньюй · Хүннүгийн их хаан (vs Base HC041 Модун: RANDOM_VOLLEY_3 146% ATK)
    voiceSummonLineMn: '«Байдэн ууланд Хань улсын их хааныг бүсэлсэн Хүннүгийн хорин дөрвөн түмэн морьтон миний дуут сумыг ширтэж байна!»',
    voiceUltimateLineMn: '«Хаш гилбэрт Дуут сумаа дайсны тэргүүн жанжин руу ониллоо · нэгэн цэгт бүх сумаа зангидан харва!»',
    voiceVictoryLineMn: '«Тэнгэрээс заяат Хүннү гүрний хил хязгаар Цагаан хэрмээс Байгаль далай хүртэл дархлагдлаа.»',
    historicalQuoteOriginMn: 'МЭӨ 200 оны Байдэн уулын бүслэлт болон Хүннү гүрний оргил үеийн Их Шаньюйн түүхээс.',
    ultimateNameMn: 'Дуут Суман Давалгаа: Их Шаньюйн Цэгэн Харвалт',
    ultimateNameEn: 'Whistling Arrow Tsunami: Supreme Shanyu Snipe',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC041 Модун шаньюй (3 бай × 146% ATK)-аас ялгаатай нь HC187 Хүннүгийн их хаан Модун нь дайсны хамгийн аюултай 1 БАЙ руу бүх морин харваачдынхаа сумыг нэгтгэн 258% ATK цохилт өгч, Тал нутгийн холбоотнуудын CRIT +20% өсгөнө.',
    targetPatternCode: 'BACKLINE_SNIPE_1',
    perTargetCoeffPct: 258,
    secondaryEffectMn: '1 байнд 258% ATK цэгэн харвалт + Тал нутгийн холбоотнуудын CRIT +20% (2 ээлж)',
  },
  188: { // HC188 Билгэ хаган · Хөх Түрэгийн оргил үе (vs Base HC042 Билгэ хаган A-tier)
    voiceSummonLineMn: '«Дээр Хөх Тэнгэр, доор Бор Дэлхий үүсэхэд хүний хөвгүүдийн дээр Хөх Түрэгийн төр мандсан билээ!»',
    voiceUltimateLineMn: '«Орхоны мөнх чулуун бичээсийн зарлигаар бүх зургаан баатрынхаа хуягийг бэхэлж, шархыг анагаа!»',
    voiceVictoryLineMn: '«Өтүкэний их ой хөвчид суусан Хөх Түрэг түмэн минь мөнхөд мандан бадраг!»',
    historicalQuoteOriginMn: '732–735 оны Орхоны хөндийн Билгэ хаган, Культегиний гэрэлт хөшөөний руни бичээсээс сэдэвлэв.',
    ultimateNameMn: 'Орхон Зарлиг: Мөнх Чулууны Ивээл',
    ultimateNameEn: 'Decree of the Orkhon Stele',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC042 Билгэ хаган (A зэрэглэл)-аас дэвшсэн HC188 Хөх Түрэгийн оргил үеийн Билгэ хаган (SS зэрэглэл, DEF 178) нь ӨӨРИЙН БҮХ 6 БААТРЫН дебаффыг арилган 102% ATK эдгээлт болон DEF +25% олгоно.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 102,
    secondaryEffectMn: 'Бүх 6 холбоотонд 102% ATK Эдгээлт + Дебафф цэвэрлэлт + Багийн DEF +25% (2 ээлж)',
  },
  189: { // HC189 Аттила хаан · Өрнөдийн аян дайн (vs Base HC004 Аттила S-tier: FRONT_ROW_3 148% ATK)
    voiceSummonLineMn: '«Галлиас Аквилея хүртэл Ромын цамхгууд шатаж, Тэнгэрийн ташуурын өмнө Өрнөд тэр аяараа чичирч байна!»',
    voiceUltimateLineMn: '«Хүннүгийн түмэн морьтон · талын хар салхи мэт дайсны бүх зургаан эгнээг нөмрөн дайр!»',
    voiceVictoryLineMn: '«Пап лам ч, Ромын консул ч миний морины жолооны өмнө мэхийн гуйлаа.»',
    historicalQuoteOriginMn: '451–452 оны Аттила хааны Галли (Каталауны тал) болон Умард Италийн их аян дайнаас сэдэвлэв.',
    ultimateNameMn: 'Талын Шуурга: Өрнөдийн Тэнгэрийн Ташуур',
    ultimateNameEn: 'Steppe Tempest of the Western Invasion',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC004 Аттила (S зэрэглэл, Урд эгнээний 3 бай × 148% ATK)-аас ялгаатай нь HC189 Өрнөдийн аян дайны Аттила (SS зэрэглэл, ATK 194, SPD 150) нь БҮХ 6 ДАЙСНЫГ 90% ATK-аар дайрч, бүх дайсны ATK -15% бууруулна.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 90,
    secondaryEffectMn: 'Бүх 6 дайсанд 90% ATK морин шуурга + Бүх дайсны ATK -15% (2 ээлж)',
  },
  190: { // HC190 Доголон Төмөр · Анкарагийн ялалтын үе (vs Base HC023 Доголон Төмөр)
    voiceSummonLineMn: '«Анкарагийн талд Османы султан Баязидын аянга мэт армийг би хоёр жигүүрийн хавчилтаар бүслэн авлаа!»',
    voiceUltimateLineMn: '«Хуягт заанууд төвийг нь дарж, Самаркандын морин жигүүр дайсны хоёр жигүүрийг тас хавчин цохь!»',
    voiceVictoryLineMn: '«Делигээс Анкара хүртэл Төмөрийн эзэнт гүрний оюу номин туг ялалтаар намирав.»',
    historicalQuoteOriginMn: '1402 оны Анкарагийн тулалдаанд Доголон Төмөр Османы султан I Баязидыг ялсан түүхэн оргил үеэс.',
    ultimateNameMn: 'Хоёр Жигүүрийн Хавчилт: Анкарагийн Ялалт',
    ultimateNameEn: 'Double Wing Pincer of Ankara',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC023 Доголон Төмөрөөс ялгаатай нь HC190 Анкарагийн ялалтын Төмөр нь CLEAVE_ADJACENT_3 загвараар дайсны жигүүрийн 3 байнд 150% ATK хохирол өгч, дайсны SPD -20% унагана.',
    targetPatternCode: 'CLEAVE_ADJACENT_3',
    perTargetCoeffPct: 150,
    secondaryEffectMn: 'Гол бай ба хоёр жигүүрийн 3 дайсанд 150% ATK + SPD -20% (2 ээлж)',
  },
  191: { // HC191 Рамсес II · Кадешийн Фараон (vs Base HC122 Рамзес II: BACK_ROW_3 146% ATK)
    voiceSummonLineMn: '«Хеттийн хоёр мянган тэрэг намайг бүсэлсэн ч Амон бурхны хүчээр Фараон би ганцаар сэтлэн гарна!»',
    voiceUltimateLineMn: '«Амон корпусын алтан тэрэгнүүд ээ · дайсны урд эгнээг дайран унагаж, өөрийн урд шугамаа бамбайгаар хуч!»',
    voiceVictoryLineMn: '«Оронтес голын эрэг дээрх Кадешийн ялалт Карнакийн сүмийн хананд мөнхөд сийлэгдлээ.»',
    historicalQuoteOriginMn: 'МЭӨ 1274 оны Кадешийн тулалдаанд Рамсес II Хеттийн бүслэлтийг өөрийн биеэр сэтэлсэн түүхээс.',
    ultimateNameMn: 'Фараоны Тэрэгт Давшилт: Кадешийн Сэтлэлт',
    ultimateNameEn: 'Pharaoh’s Golden Chariot Vanguard Smash',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC122 Рамзес II (Арын эгнээний 3 бай × 146% ATK харваач)-аас ялгаатай нь HC191 Кадешийн Фараон Рамсес II нь Хамгаалагч/Тэрэгт командлагч (HP 1760, DEF 184) бөгөөд дайсны УРД ЭГНЭЭНИЙ 3 БАЙ руу 152% ATK цохилт өгч, өөрийн урд эгнээний DEF +30% өсгөнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 152,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 152% ATK + Өөрийн болон урд эгнээний DEF +30% (2 ээлж)',
  },
  192: { // HC192 Цинь Ши Хуанди · Нэгдлийн эзэн хаан (vs Base HC032 Цинь Ши Хуанди)
    voiceSummonLineMn: '«Зургаан улсыг нэгтгэж, бичиг үсэг, жин хэмжүүр, Түмэн газрын Цагаан хэрмийг нэгэн зарлигаар цогцлоолоо!»',
    voiceUltimateLineMn: '«Эзэн хааны хаш тамганы зарлиг! Бүх армиа Цагаан хэрмийн бамбайгаар халхалж дайсны эрчийг боомил!»',
    voiceVictoryLineMn: '«Анхны Эзэн Хааны суу алдар мянган үед Терракотта армийн хамт мөнхрөх болно.»',
    historicalQuoteOriginMn: 'МЭӨ 221 онд Цинь Ши Хуанди Бүх Хятадыг нэгтгэж «Хуанди» цолыг анх тунхагласан түүхээс.',
    ultimateNameMn: 'Нэгдлийн Зарлиг: Түмэн Газрын Хэрмийн Бамбай',
    ultimateNameEn: 'Imperial Unification Edict: Great Wall Aegis',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC032 Цинь Ши Хуандигаас ялгаатай нь HC192 Нэгдлийн эзэн хаан Цинь Ши Хуанди нь Стратегич/Хамгаалагч (DEF 180) үүргээр ӨӨРИЙН БҮХ 6 БААТАРТ 22% Max HP бамбай үүсгэж, дайсны энерги (Rage) сэргэлтийг 1 ээлж сааруулна.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 100,
    secondaryEffectMn: 'Бүх 6 холбоотонд 22% Max HP Бамбай + Дайсны Rage сэргэлтийг 1 ээлж сааруулна',
  },
  193: { // HC193 Сулейман Агуу · Османы оргил үе (vs Base HC084 Сулейман Агуу)
    voiceSummonLineMn: '«Кануни буюу Хууль тогтоогч Султан би Белградаас Родос, Мохач хүртэл Османы алтан эринийг мандууллаа!»',
    voiceUltimateLineMn: '«Топкапы ордны зарлигаар армийнхаа хүчийг зузаатгаж, бүслэлтийн их буугаар дайсны бүх талбайг ниргэ!»',
    voiceVictoryLineMn: '«Газар дундын тэнгисээс Дунай мөрөн хүртэл Османы их буу, хууль хоёр зэрэг ноёрхлоо.»',
    historicalQuoteOriginMn: '1526 оны Мохачийн тулалдаан болон Сулейман Агуугийн хууль цааз, их бууны армийн оргил үеэс.',
    ultimateNameMn: 'Эзэнт Гүрний Зохион Байгуулалт: Мохачийн Их Буу',
    ultimateNameEn: 'Kanuni Imperial Order: Artillery Bombardment',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC084 Сулейманаас ялгаатай нь HC193 Османы оргил үеийн Сулейман Агуу нь БҮХ 6 ДАЙСАНД 89% ATK бүслэлтийн их бууны хохирол өгөхийн зэрэгцээ өөрийн багийн ATK ба DEF-ийг зэрэг өсгөнө.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 89,
    secondaryEffectMn: 'Бүх 6 дайсанд 89% ATK их бууны цохилт + Өөрийн багийн ATK +15%, DEF +15% (2 ээлж)',
  },
  194: { // HC194 Ашока · Дхаммагийн хаан (vs Base HC143 Ашока A-tier: 92% ATK)
    voiceSummonLineMn: '«Калингагийн цуст дайныг ардаа орхиж, Сарнатхын дөрвөн арслант баганаар энэрэнгүй Дхаммагийн засаглалыг тунхагланам!»',
    voiceUltimateLineMn: '« хорин дөрвөн хигээст Дхамма хүрдийн гэрлээр бүх зургаан баатрынхаа амийг тэтгэж, ирэх цохилтыг зөөлрүүл!»',
    voiceVictoryLineMn: '«Хүчирхийллийг энэрлээр ялсан Дхаммагийн ялалт бол жинхэнэ эзэн хааны ялалт мөн.»',
    historicalQuoteOriginMn: 'МЭӨ 261 оны Калингагийн дайны дараа Ашока хаан Буддын Дхаммаг төрийн бодлого болгосон XIII хадны бичээсээс.',
    ultimateNameMn: 'Дхаммагийн Зарлиг: Арслант Баганын Энэрэл',
    ultimateNameEn: 'Imperial Edict of Dhamma: Lion Capital Sanctuary',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC143 Ашока (A зэрэглэл, 92% ATK)-аас дэвшсэн HC194 Дхаммагийн хаан Ашока (SS зэрэглэл, DEF 188, HP 1720) нь Эмч/Хамгаалагчийн дээд 105% ATK коэффициентоор БҮХ 6 ХОЛБООТОНГ эдгээж (25% HP сэргээлт), ирэх хохирлыг 20% бууруулна.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 105,
    secondaryEffectMn: 'Бүх 6 холбоотны HP-г 25% сэргээж, ирэх бүх хохирлыг 20% бууруулна (2 ээлж)',
  },
  195: { // HC195 Жамуха · Залуу анд (B-tier) vs Base HC009 Жамуха (A-tier: PIERCE_COLUMN_2 188% ATK) vs HC196 Гүр хаан (S-tier)
    voiceSummonLineMn: '«Хорхонаг Жубурын хөндийд Тэмүжин андтайгаа цутгамал шагай, дуут сум солилцон андгайлсан залуу Жамуха би байна!»',
    voiceUltimateLineMn: '«Андын тангараг няцашгүй! Тэргүүн довтлогч андтайгаа хүч хавсран дайсны урд байг цохь!»',
    voiceVictoryLineMn: '«Эвтэй хоёр анд мөр зэрэгцэн давхихад тал нутагт биднийг дийлэх дайсан үгүй!»',
    historicalQuoteOriginMn: '1178–1185 онд Залуу Жамуха Тэмүжинтэй гурав дахь удаагаа анд бололцож Мэргидийг хамт дарсан үеийн түүхээс.',
    ultimateNameMn: 'Андын Тангараг: Хорхонаг Жубурын Нөхөрлөл',
    ultimateNameEn: 'Oath of Sworn Brothers: Khoronag Valley Strike',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC009 Жамуха сэцэн (A зэрэглэл, 1 баганын 2 бай × 188% ATK)-аас ялгаатай нь HC195 Залуу анд Жамуха (B зэрэглэл, 1178–1185 оны эвслийн үе) нь дайсны УРД 1 БАЙ руу 240% ATK цохилт өгөхийн зэрэгцээ өөрийн болон хамгийн өндөр ATK-тай холбоотны ATK +15%, SPD +10% өсгөдөг.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 240,
    secondaryEffectMn: 'Урд 1 байнд 240% ATK · Өөрийн болон хамгийн өндөр ATK-тай холбоотны ATK +15%, SPD +10% (2 ээлж)',
  },
  196: { // HC196 Жамуха · Гүр хаан (S-tier) vs Base HC009 Жамуха (A-tier) & HC195 Залуу анд (B-tier)
    voiceSummonLineMn: '«Эргүнэ мөрний хөвөөнд арван нэгэн аймгийн ноёд цагаан эсгий дээр намайг Гүр Хаанд өргөмжиллөө!»',
    voiceUltimateLineMn: '«Гүр хааны эвслийн морьтон цэргүүд ээ · дайсны хамгийн хүчирхэг хоёр жанжныг зэрэг бүслэн ниргэ!»',
    voiceVictoryLineMn: '«Талын тэнгэрт хоёр нар манддаггүй · Гүр хааны туг Эргүнэ мөрнөөс Хүйтэний тал хүртэл мандлаа.»',
    historicalQuoteOriginMn: '1201 онд Жамуха Эргүнэ мөрөнд Гүр хаанд өргөмжлөгдөж Хүйтэний тулалдаанд эвслийг удирдсан оргил үеэс.',
    ultimateNameMn: 'Гүр Хааны Эвсэл: Арван Нэгэн Аймгийн Довтолгоо',
    ultimateNameEn: 'Coalition of the Gur-Khan: Dual Apex Strike',
    historicalLoreToSkillLogicMn: 'HC195 Залуу анд Жамуха (B, 1 бай) болон HC009 Жамуха сэцэн (A, 188% ATK)-аас илүү өндөр зэрэглэлийн HC196 Гүр хаан Жамуха (S зэрэглэл, ATK 168, SPD 138) нь дайсны хамгийн өндөр ATK-тай 2 байг (PIERCE_COLUMN_2: 194% ATK) цохиж, бүх багийн CRIT +18% өсгөнө.',
    targetPatternCode: 'PIERCE_COLUMN_2',
    perTargetCoeffPct: 194,
    secondaryEffectMn: 'Дайсны 2 байнд 194% ATK хүчит цохилт + Өөрийн багийн CRIT +18% (2 ээлж)',
  },
  197: { // HC197 Боорчи · Анхны нөхөр (B-tier) vs HC198 (A-tier) vs Base HC006 Боорчи (S-tier)
    voiceSummonLineMn: '«Хөхүүр саваа хээр орхин, Тэмүжин андынхаа алдагдсан найман шарга адууг нэхэлцэхээр би эргэлтгүй мордлоо!»',
    voiceUltimateLineMn: '«Хурдан хүлгийн эрчээр дайсны урд шугамыг сөрөн зогсож, урд эгнээний андуудынхаа хамгаалалтыг чангал!»',
    voiceVictoryLineMn: '«Эрийн мөс, андын сэтгэлээр найман шарга морио бүрэн бүтэн эргүүлэн авчирлаа!»',
    historicalQuoteOriginMn: '1177 онд залуу Боорчи зам зуур таарсан Тэмүжинд туслан 3 хоног нэхэж найман шарга адууг авчирсан түүхээс.',
    ultimateNameMn: 'Шарга Адууны Нэхэлт: Анхны Нөхрийн Зориг',
    ultimateNameEn: 'Pursuit of the Eight Tawny Steeds',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC006 Боорчи (S зэрэглэл, 125% бамбай)-аас өмнөх залуу үеийн HC197 Анхны нөхөр Боорчи (B зэрэглэл, 1177 он) нь ALLY_FRONT_ROW_3 загвараар урд эгнээний 3 баатрын DEF +18% өсгөж, өөрийн SPD +12% нэмнэ.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 112,
    secondaryEffectMn: 'Өөрийн урд эгнээний 3 баатрын DEF +18% + Өөрийн SPD +12% (2 ээлж)',
  },
  198: { // HC198 Боорчи · Дөрвөн хүлгийн тэргүүн (A-tier)
    voiceSummonLineMn: '«Хүлэг Боорчи би баруун гарын түмнийг захирч, Их Хааны дөрвөн хүлгийн тэргүүнд зогсоно!»',
    voiceUltimateLineMn: '«Шархадсан андынхаа өмнө бамбайгаа хөндлөн тавь! Түүнд ирэх цохилтыг би өөрийн хуягаар тосъё!»',
    voiceVictoryLineMn: '«Бороотой шөнө цуваа нөмрүүлэн зогссон тэр үнэнч сэтгэл минь ялалтад хүргэлээ.»',
    historicalQuoteOriginMn: '1189–1206 онд Боорчи Дөрвөн хүлгийн тэргүүн болон Баруун гарын түмний ноён болсон үеийн түүхээс.',
    ultimateNameMn: 'Үнэнч Бамбай: Дөрвөн Хүлгийн Хамгаалалт',
    ultimateNameEn: 'Loyal Shield of the Four Steeds',
    historicalLoreToSkillLogicMn: 'HC197 Анхны нөхөр Боорчи (B) болон HC006 Боорчи баатар (S) хоёрын дундах HC198 Дөрвөн хүлгийн тэргүүн Боорчи (A зэрэглэл) нь урд эгнээний 3 холбоотонд 120% хамгаалалт өгч, хамгийн бага HP-тэй холбоотны хохирлын 35%-ийг өөрт шингээн DEF +22% авна.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 120,
    secondaryEffectMn: 'Хамгийн бага HP-тэй холбоотны хохирлын 35%-ийг өөрт шингээж, DEF +22% (2 ээлж)',
  },
  199: { // HC199 Зэв · Зургаадай мэргэн (B-tier) vs Base HC005 Зэв (A-tier: 255% ATK) vs HC200 Кавказын Зэв (S-tier)
    voiceSummonLineMn: '«Хүйтэний тулалдаанд уулын оройгоос хааны ам цагаан хул морины хүзүүг харвасан Бэсүдийн Зургаадай би үнэнээ өчье!»',
    voiceUltimateLineMn: '«Бэсүдийн нумаа тултал татаж дайсны урд эгнээний тэргүүн байны хүзүүвчийг онцлон харва!»',
    voiceVictoryLineMn: '«Үнэн үгийг минь үнэлж Чингис хаан надад “Зэв” хэмээх алдрыг хайрлалаа!»',
    historicalQuoteOriginMn: '1201 оны Хүйтэний тулалдааны дараа Тэмүжиний морийг харваснаа нуулгүй хэлж Зэв нэр авсан залуу Зургаадайн түүхээс.',
    ultimateNameMn: 'Хүзүүвчийн Мэргэн Сум: Зургаадайн Харвалт',
    ultimateNameEn: 'Jirgoadai’s Neck-Guard Shot',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC005 Зэв жанжин (A зэрэглэл, Арын 1 бай × 255% ATK)-аас өмнөх залуу үеийн HC199 Зургаадай мэргэн (B зэрэглэл, 1201 он) нь SINGLE_FRONT загвараар урд эгнээний 1 бай руу 240% ATK харвалт хийж, CRIT магадлал +20% өсгөнө.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 240,
    secondaryEffectMn: 'Урд эгнээний 1 байнд 240% ATK мэргэн харвалт + Өөрийн CRIT Rate +20% (1 ээлж)',
  },
  200: { // HC200 Зэв · Кавказын давшин дайрагч (S-tier)
    voiceSummonLineMn: '«Амударья мөрнөөс Кавказын Дербентийн хавцал хүртэл хоёр түмэн морьтноор тивийг тойрон довтолгоном!»',
    voiceUltimateLineMn: '«Цаст Кавказын салхин сумаар урд хамгаалалтыг нь алгасаж, арын эгнээний гол командлагчийг хуяг нэвтлэн устга!»',
    voiceVictoryLineMn: '«Гүрж, Кипчак, Оросын вангуудын арми Кавказын давшин дайрагчдын хурдыг гүйцсэнгүй.»',
    historicalQuoteOriginMn: '1219–1223 онд Зэв жанжин Сүбээдэйн хамт Хорезм, Кавказ, Калка голын алсын тагнуулын аян дайныг тэргүүлсэн оргил үеэс.',
    ultimateNameMn: 'Салхин Сумны Нэвтрэлт: Кавказын Аянга',
    ultimateNameEn: 'Caucasus Gale Arrow Assassination',
    historicalLoreToSkillLogicMn: 'HC199 Зургаадай (B, Урд 1 бай 240%) болон HC005 Зэв (A, Арын 1 бай 255%)-ээс дэвшсэн оргил үеийн HC200 Кавказын давшин дайрагч Зэв (S зэрэглэл, ATK 180, SPD 148) нь BACKLINE_SNIPE_1 дээд 260% ATK коэффициентоор дайсны арын хамгийн өндөр ATK-тай байг DEF-ийн 25% үл тооцон харвана.',
    targetPatternCode: 'BACKLINE_SNIPE_1',
    perTargetCoeffPct: 260,
    secondaryEffectMn: 'Арын хамгийн өндөр ATK-тай 1 байнд 260% ATK + Дайсны DEF 25% үл тооцно + SPD +15%',
  },
  201: { // HC201 Бөртэ үжин · Их Монголын Тэргүүн хатан (S-tier vs Base HC007 A-tier)
    voiceSummonLineMn: '«Дөрвөн хөлгийн эх, Их Монгол улсын голомтыг түшигч Тэргүүн Их Хатан Бөртэ би Их Ордноос зарлиг буулганам!»',
    voiceUltimateLineMn: '«Аугаа Их Ордны алтан тамганы ивээлээр бүх зургаан баатрынхаа амийг сэргээж, довтолгоо ба хуягийг зэрэг өргө!»',
    voiceVictoryLineMn: '«Алтан ургийн эв нэгдэл бат байхад Их Монгол улсын сүр хүч мөнхөд оршино.»',
    historicalQuoteOriginMn: '1206–1227 онд Бөртэ үжин Их Монгол Улсын Тэргүүн Их Хатан болж төрийн хэрэгт мэргэн зөвлөгөө өгч байсан оргил үеэс.',
    ultimateNameMn: 'Аугаа Ордны Ивээл: Тэргүүн Хатны Зарлиг',
    ultimateNameEn: 'Grand Ordo Benediction of Empress Borte',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC007 Бөртэ үжин (A зэрэглэл, 95% ATK эдгээлт)-ээс дэвшсэн HC201 Их Монголын Тэргүүн хатан Бөртэ (S зэрэглэл, HP 1460, DEF 152) нь БҮХ 6 ХОЛБООТНЫ HP-г 104% ATK-аар сэргээж, ATK +15%, DEF +15% зэрэг өсгөнө.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 104,
    secondaryEffectMn: 'Бүх 6 холбоотны HP-г 104% ATK-аар сэргээж, ATK +15%, DEF +15% (2 ээлж)',
  },
  202: { // HC202 Леонид · Спартын Агогэ дайчин (A-tier vs Base HC014 Леонид хаан S-tier)
    voiceSummonLineMn: '«Агогэгийн хатуу сорилтыг давсан Спартын залуу гоплит Леонид би бамбайтайгаа, эсвэл бамбай дээрээ буцна!»',
    voiceUltimateLineMn: '«Лаконы хүрэл бамбайг тулга! Урд эгнээний дайсныг жадаар сөрөн цохиж эсрэг довтолгоонд бэлд!»',
    voiceVictoryLineMn: '«Спартын дайчин ухрахыг мэдэхгүй · Агогэгийн сахилга бат намайг хаан ширээнд бэлтгэлээ.»',
    historicalQuoteOriginMn: 'МЭӨ 500–490 онд Леонид хаан ширээнд суухаасаа өмнө Спартын Агогэ цэргийн сургуулийг дүүргэсэн залуу гоплит үеэс.',
    ultimateNameMn: 'Лаконы Бамбай: Агогэ Дайчны Сөрөг Цохилт',
    ultimateNameEn: 'Laconian Shield: Agoge Hoplite Counter',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC014 Леонид хаан (S зэрэглэл, Халуун хаалганы 300 Спартын хамгаалалт)-аас ялгаатай нь залуу үеийн HC202 Агогэ дайчин Леонид (A зэрэглэл) нь SINGLE_FRONT загвараар урд 1 дайсанд 248% ATK жадны цохилт өгч, өөрийн DEF +28% болон эсрэг довтолгоог +20% өсгөнө.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 248,
    secondaryEffectMn: 'Урд 1 байнд 248% ATK цохилт · Өөрийн DEF +28%, Эсрэг довтолгоо +20% (2 ээлж)',
  },
  203: { // HC203 Ганнибал · Сагунтумын залуу жанжин (B-tier) vs Base HC016 (A-tier) vs HC204 Каннын ялагч (S-tier)
    voiceSummonLineMn: '«Есөн настайдаа Баал бурхны тахилын ширээний өмнө Ромын эсрэг өргөсөн тангаргаа Сагунтумын хэрмийн өмнө биелүүлж эхэллээ!»',
    voiceUltimateLineMn: '«Иберийн морьт цэргүүд ээ · Сагунтумын урд шугамыг нэгэн эгнээгээр дайран сэтэл!»',
    voiceVictoryLineMn: '«Сагунтум уналаа! Одоо Альпийн нурууг давж Ромын зүрх рүү давших зам нээгдлээ!»',
    historicalQuoteOriginMn: 'МЭӨ 219 онд 26 настай залуу жанжин Ганнибал Барка Иберийн Сагунтум хотыг бүслэн эзэлж Пунийн II дайныг эхлүүлсэн түүхээс.',
    ultimateNameMn: 'Баркагийн Тангараг: Сагунтумын Давшилт',
    ultimateNameEn: 'Oath of Barca: Siege of Saguntum',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC016 Ганнибал Барка (A зэрэглэл)-аас өмнөх залуу үеийн HC203 Сагунтумын залуу жанжин Ганнибал (B зэрэглэл) нь FRONT_ROW_3 загвараар дайсны урд эгнээний 3 байнд 138% ATK цохилт өгч, өөрийн ATK +15% өсгөнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 138,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 138% ATK + Өөрийн ATK +15% (2 ээлж)',
  },
  204: { // HC204 Ганнибал · Каннын ялагч (S-tier)
    voiceSummonLineMn: '«Каннын талд Ромын наман мянган легионыг миний хавирган саран жагсаал давхар бүслэлтэд орууллаа!»',
    voiceUltimateLineMn: '«Төвөө алгуур ухрааж, Нумидийн морин жигүүрээр дайсны бүх зургаан эгнээг гаднаас нь битүү бүслэн устга!»',
    voiceVictoryLineMn: '«Цэргийн түүхэнд Каннын давхар бүслэлт шиг төгс тактикийн ялалт дахин давтагдахгүй!»',
    historicalQuoteOriginMn: 'МЭӨ 216 оны 8-р сарын 2-ны Каннын тулалдаанд Ганнибал өөрөөсөө хоёр дахин олон Ромын армийг бүслэн устгасан оргил үеэс.',
    ultimateNameMn: 'Каннын Хавирган Саран Хавчилт',
    ultimateNameEn: 'Crescent Double Envelopment of Cannae',
    historicalLoreToSkillLogicMn: 'HC203 Сагунтумын Ганнибал (B, Урд 3 бай 138%) болон HC016 Ганнибал (A)-аас дэвшсэн оргил үеийн HC204 Каннын ялагч Ганнибал (S зэрэглэл, ATK 176) нь БҮХ 6 ДАЙСНЫГ хавирган саран бүслэлтэд оруулж 90% ATK хохирол өгөөд DEF -22%, SPD -15% унагана.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 90,
    secondaryEffectMn: 'Бүх 6 дайсанд 90% ATK бүслэлтийн хохирол + Дайсны DEF -22%, SPD -15% (2 ээлж)',
  },
  205: { // HC205 Жанна д’Арк · Домремийн дуудлага (A-tier) vs HC206 Орлеаны чөлөөлөгч (S-tier)
    voiceSummonLineMn: '«Домреми тосгонд сонссон тэнгэрийн дуу хоолой намайг Шиноны шилтгээнд Францыг аврахаар хөтөлж ирлээ!»',
    voiceUltimateLineMn: '«Цагаан тугаа өндөрт өргө! Цөхөрсөн цэргүүдийнхээ айдсыг арилгаж итгэл зоригийг нь бадраа!»',
    voiceVictoryLineMn: '«Тэнгэрийн ивээл бидэнтэй хамт байна · одоо Орлеаныг чөлөөлөхөөр урагшаа!»',
    historicalQuoteOriginMn: '1428–1429 оны эхээр 17 настай Жанна д’Арк Шинонд Дофин Карлтай уулзаж цэргийн туг гардан авсан эхэн үеэс.',
    ultimateNameMn: 'Ариун Тугийн Итгэл: Домремийн Дуудлага',
    ultimateNameEn: 'Faith of the White Banner: Calling of Domremy',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC017 Жанна д’Арк-ийн эхэн үеийн HC205 Домремийн дуудлага (A зэрэглэл) нь ALLY_TEAM_6_SUPPORT загвараар бүх 6 холбоотны 1 дебаффыг цэвэрлэж, 88% ATK эдгээлт болон ATK +14% олгоно.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 88,
    secondaryEffectMn: 'Бүх 6 холбоотны 1 дебаффыг цэвэрлэж, 88% ATK сэргээлт + ATK +14% (2 ээлж)',
  },
  206: { // HC206 Жанна д’Арк · Орлеаны чөлөөлөгч (S-tier)
    voiceSummonLineMn: '«Турели цайзын хэрэм дээр шархадсан ч тугаа гараас алдалгүй Орлеаны бүслэлтийг би сэтэллээ!»',
    voiceUltimateLineMn: '«Намайг хайрладаг бүхэн миний араас дагагтун! Орлеаны гэрэлт бамбайгаар багтаа хүч ба ялалт хайрла!»',
    voiceVictoryLineMn: '«Орлеан чөлөөлөгдөж, Реймсийн цогчин дуганд Францын титэм сэргэн мандлаа!»',
    historicalQuoteOriginMn: '1429 оны 5-р сарын 8-нд Жанна д’Арк Орлеаны бүслэлтийг сэтэлж, Патэгийн тулалдаанд ялалт байгуулсан оргил үеэс.',
    ultimateNameMn: 'Орлеаны Гэрэлт Давшилт: Чөлөөлөгчийн Туг',
    ultimateNameEn: 'Radiant Charge of the Maid of Orleans',
    historicalLoreToSkillLogicMn: 'HC205 Домремийн Жанна (A, 88% ATK)-аас дэвшсэн оргил үеийн HC206 Орлеаны чөлөөлөгч Жанна д’Арк (S зэрэглэл, HP 1520, DEF 158) нь БҮХ 6 ХОЛБООТОНД 18% Max HP бамбай өгч, ATK +15%, CRIT +15% зэрэг өсгөнө.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 102,
    secondaryEffectMn: 'Бүх 6 холбоотонд 18% Max HP Бамбай + ATK +15%, CRIT +15% (2 ээлж)',
  },
  207: { // HC207 Ричард Арслан зүрхт · Арсуфын командлагч (S-tier vs Base HC022 A-tier)
    voiceSummonLineMn: '«Арсуфын далайн эрэг дээр загалмайтны жагсаалыг төмөр мэт барьж, яг шийдвэрлэх мөчид би өөрөө тэргүүнд нь давхина!»',
    voiceUltimateLineMn: '«Хоспиталлер ба Тамплиер рыцариуд аа · бүрээ дуугарлаа! Дайсны урд эгнээг сөрөг давшилтаар бут ниргэ!»',
    voiceVictoryLineMn: '«Акрагийн цайзаас Арсуфын тал хүртэл Арслан зүрхт хааны илд ялалт байгууллаа.»',
    historicalQuoteOriginMn: '1191 оны 9-р сарын 7-ны Арсуфын тулалдаанд I Ричард хаан сахилга баттай хамгаалалтаас гэнэтийн сөрөг давшилтад шилжиж ялсан түүхээс.',
    ultimateNameMn: 'Арслан Зүрхтийн Сөрөг Давшилт: Арсуфын Ялалт',
    ultimateNameEn: 'Lionheart Counter-Charge of Arsuf',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC022 Ричард Арслан зүрхт (A зэрэглэл)-ээс дэвшсэн HC207 Арсуфын командлагч Ричард (S зэрэглэл, ATK 174, DEF 156) нь дайсны УРД ЭГНЭЭНИЙ 3 БААТАР луу 154% ATK хүчит цохилт өгч, өөрийн урд эгнээний DEF +25%, ATK +15% өсгөнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 154,
    secondaryEffectMn: 'Урд эгнээний 3 дайсанд 154% ATK + Өөрийн урд эгнээний DEF +25%, ATK +15% (2 ээлж)',
  },
  208: { // HC208 Саладин · Египетийн залуу визирь (A-tier) vs Base HC021 Саладин (SS) vs HC209 Хаттины Султан (SS)
    voiceSummonLineMn: '«Нил мөрний эрэг дэх Каирын цайзаас Египетийн залуу визирь Юсуф ибн Айюб би шинэ эрин үеийг эхлүүлж байна!»',
    voiceUltimateLineMn: '«Каирын морьтон харуулууд аа · жигүүрээ нэгтгэн дайсны урд шугамыг цохиж, багийнхаа хамгаалалтыг бататга!»',
    voiceVictoryLineMn: '«Египет ба Сири нэгэн тугийн дор нэгдэх Айюбидын суурь Каирт тавигдлаа.»',
    historicalQuoteOriginMn: '1169–1174 онд залуу Саладин Египетийн визирь болж Айюбидын улсын суурийг тавьсан эхэн үеэс.',
    ultimateNameMn: 'Каирын Нэгдэл: Залуу Визирийн Тактик',
    ultimateNameEn: 'Unification of Cairo: Young Vizier’s Maneuver',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC021 Саладин (SS зэрэглэл)-аас өмнөх залуу үеийн HC208 Египетийн залуу визирь Саладин (A зэрэглэл) нь CLEAVE_ADJACENT_3 загвараар 3 дайсанд 140% ATK цохилт өгч, Цөлийн арслангууд бүлгийн ATK +15%, DEF +15% өсгөнө.',
    targetPatternCode: 'CLEAVE_ADJACENT_3',
    perTargetCoeffPct: 140,
    secondaryEffectMn: '3 байнд 140% ATK + Цөлийн арслангууд фракцын ATK +15%, DEF +15% (2 ээлж)',
  },
  209: { // HC209 Саладин · Хаттины ялагч Султан (SS-tier)
    voiceSummonLineMn: '«Хаттины эвэр уулын дор усны эх булаг бүрийг бид эзэллээ · өнөөдөр Иерусалимын хувь заяа шийдэгдэнэ!»',
    voiceUltimateLineMn: '«Цөлийн утаа ба элсэн бүслэлтээр дайсны бүх зургаан эгнээг хааж, өөрийн армийн хүчийг сэргээ!»',
    voiceVictoryLineMn: '«Хаттины талд ялалт байгуулж, Иерусалимын хаалгыг өшөө хорслоор бус өршөөл нигүүлслээр нээлээ.»',
    historicalQuoteOriginMn: '1187 оны 7-р сарын 4-ний Хаттины тулалдаанд Саладин загалмайтны армийг бүслэн ялж Иерусалимыг эргүүлэн авсан оргил үеэс.',
    ultimateNameMn: 'Хаттины Элсэн Бүслэлт: Султаны Ялалт',
    ultimateNameEn: 'Sandstorm Encirclement of Horns of Hattin',
    historicalLoreToSkillLogicMn: 'HC208 Залуу визирь Саладин (A, 3 бай 140%) болон суурь HC021 Саладинаас ялгаатай нь HC209 Хаттины ялагч Султан Саладин (SS зэрэглэл, ATK 178, DEF 158) нь БҮХ 6 ДАЙСНЫГ бүслэн 90% ATK хохирол өгөөд өөрийн багийн HP-г 15% сэргээж, SPD +15% өсгөнө.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 90,
    secondaryEffectMn: 'Бүх 6 дайсанд 90% ATK бүслэлтийн хохирол + Өөрийн багийн HP 15% сэргээлт & SPD +15%',
  },
  210: { // HC210 Халид ибн аль-Валид · Ухудын морин цэргийн дарга (A-tier) vs HC211 Ярмукийн илд (S-tier)
    voiceSummonLineMn: '«Ухуд уулын энгэрийг тойрон жигүүрийн хөнгөн морин цэргээр гэнэтийн эргэлт хийх мөчийг би хүлээж байлаа!»',
    voiceUltimateLineMn: '«Уулын хөтлөөр тойрон гар! Урд хамгаалалтыг нь алгасаж дайсны арын гурван харваачийг морин дайралтаар шүүрд!»',
    voiceVictoryLineMn: '«Хурд ба жигүүрийн маневр бол тулааны хувь заяаг ганц агшинд эргүүлдэг зэвсэг мөн.»',
    historicalQuoteOriginMn: '625 оны Ухудын тулалдаанд залуу морин цэргийн дарга Халид ибн аль-Валид уулын жигүүрээр тойрч арын шугамыг цохисон түүхээс.',
    ultimateNameMn: 'Уулын Жигүүрийн Эргэлт: Ухудын Маневр',
    ultimateNameEn: 'Flanking Cavalry Sweep of Mount Uhud',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC026 Халид ибн аль-Валид (S зэрэглэл)-аас өмнөх залуу үеийн HC210 Ухудын морин цэргийн дарга Халид (A зэрэглэл) нь дайсны урд эгнээг тойрон АРЫН ЭГНЭЭНИЙ 3 БААТАР луу (BACK_ROW_3) 144% ATK цохилт өгч, өөрийн SPD +15% өсгөнө.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 144,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 144% ATK жигүүрийн дайралт + Өөрийн SPD +15% (2 ээлж)',
  },
  211: { // HC211 Халид ибн аль-Валид · Ярмукийн ялагдашгүй илд (S-tier)
    voiceSummonLineMn: '«Зуун тулаанд ороод ганц ч ялагдаагүй “Аллахын Илд” Халид би Ярмукийн хөндийд Византийн их армийг угтлаа!»',
    voiceUltimateLineMn: '«Хөдөлгөөнт морин гварди урагшаа! Хос сэлмээр дайсны гол байг цавчин унагаж, дараагийн дайсан руу зогсолтгүй давш!»',
    voiceVictoryLineMn: '«Ярмук голын хавцалд миний есөн илд хугарсан ч ялалтын туг хэзээ ч бөхийсөнгүй.»',
    historicalQuoteOriginMn: '636 оны 8-р сарын Ярмукийн 6 өдрийн тулалдаанд Халид ибн аль-Валид хөдөлгөөнт морин нөөцөөр шийдвэрлэх ялалт байгуулсан оргил үеэс.',
    ultimateNameMn: 'Цөлийн Шуурган Довтолгоо: Ярмукийн Хос Илд',
    ultimateNameEn: 'Desert Storm Dual-Saber Execution of Yarmouk',
    historicalLoreToSkillLogicMn: 'HC210 Ухудын Халид (A, Арын 3 бай 144%)-аас ялгаатай нь оргил үеийн HC211 Ярмукийн ялагдашгүй илд Халид (S зэрэглэл, ATK 182, SPD 144) нь SINGLE_FRONT дээд 268% ATK цохилтоор 1 байг цавчиж, бай унавал дахин 120% нэмэлт дайралт хийнэ.',
    targetPatternCode: 'SINGLE_FRONT',
    perTargetCoeffPct: 268,
    secondaryEffectMn: '1 байнд 268% ATK хүчит цавчилт + Бай унавал дахин 1 удаа 120% нэмэлт дайралт хийнэ',
  },
  212: { // HC212 Кир · Аншаны залуу ханхүү (B-tier) vs HC213 Вавилоны чөлөөлөгч (S-tier) vs Base HC076 Кир Агуу (SS)
    voiceSummonLineMn: '«Пасаргадын уулсаас Аншаны залуу ханхүү Кир би Персийн овог аймгуудыг эрх чөлөөний төлөө босголоо!»',
    voiceUltimateLineMn: '«Аншаны бамбайт дайчид аа · мөр зэрэгцэн урагшилж дайсны урд шугамыг түрэн багийнхаа хүчийг нэм!»',
    voiceVictoryLineMn: '«Мидийн ноёрхлыг сөрөн зогссон Аншаны оч удахгүй Ахеменидийн их эзэнт гүрэн болно.»',
    historicalQuoteOriginMn: 'МЭӨ 559–553 онд залуу Кир Аншаны хаан ширээнд сууж Перс аймгуудыг нэгтгэн бослого эхлүүлсэн эхэн үеэс.',
    ultimateNameMn: 'Аншаны Бослого: Залуу Ханхүүгийн Уриа',
    ultimateNameEn: 'Uprising of Anshan: Young Prince’s Rally',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC076 Кир Агуу (SS)-гаас өмнөх залуу үеийн HC212 Аншаны залуу ханхүү Кир (B зэрэглэл) нь FRONT_ROW_3 загвараар дайсны урд 3 байнд 136% ATK цохилт өгч, багийн ATK +12%, DEF +12% өсгөнө.',
    targetPatternCode: 'FRONT_ROW_3',
    perTargetCoeffPct: 136,
    secondaryEffectMn: 'Урд 3 дайсанд 136% ATK + Өөрийн багийн ATK +12%, DEF +12% (2 ээлж)',
  },
  213: { // HC213 Кир Агуу · Вавилоны чөлөөлөгч (S-tier)
    voiceSummonLineMn: '«Евфрат мөрний гольдролыг өөрчилж, Вавилоны хөх паалантай Иштар хаалгаар би цус урсгалгүй ялгууснаар орж ирлээ!»',
    voiceUltimateLineMn: '«Кирийн бортогон бичээсийн тунхгаар бүх зургаан баатрынхаа эрх чөлөө, хүч чадал, амийг сэргээн бадраа!»',
    voiceVictoryLineMn: '«Ард түмний шашин шүтлэг, эрх чөлөөг хүндэтгэсэн Вавилоны тунхаг минь мянган жил дуурсагдана.»',
    historicalQuoteOriginMn: 'МЭӨ 539 онд Кир Агуу Вавилоныг эзэлж алдарт «Кирийн бортого» (Cyrus Cylinder) тунхгийг гаргасан үеэс.',
    ultimateNameMn: 'Кирийн Тунхаг: Иштар Хаалганы Ивээл',
    ultimateNameEn: 'Proclamation of the Cyrus Cylinder',
    historicalLoreToSkillLogicMn: 'HC212 Аншаны залуу Кир (B, Урд 3 бай 136%)-ээс дэвшсэн HC213 Вавилоны чөлөөлөгч Кир Агуу (S зэрэглэл, HP 1510, ATK 164) нь ALLY_TEAM_6_SUPPORT загвараар БҮХ 6 ХОЛБООТНЫ ATK +15%, DEF +15% өсгөж, HP-г 12% сэргээнэ.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 98,
    secondaryEffectMn: 'Бүх 6 холбоотны HP-г 12% сэргээж, ATK +15%, DEF +15% (2 ээлж)',
  },
  214: { // HC214 Дариус I · Арван мянган үхэшгүйчүүдийн жадчин (A-tier) vs HC215 Хаадын хаан (S-tier)
    voiceSummonLineMn: '«Алтан анар жимст жадаа атгаж, Египетийн аян дайнд хааны торгон гвардийн тэргүүн эгнээнд залуу Дариус би зогсож байна!»',
    voiceUltimateLineMn: '«Арван мянган Үхэшгүйчүүдийн жагсаал · нэг ч алхам бүү ухар! Урд эгнээний бамбайгаа залгаж хуягаа бэхэл!»',
    voiceVictoryLineMn: '«Торгон цэргийн жадчны тэвчээр, эр зориг намайг Бехистуны хадан дээр Хаадын хаан болгох болно.»',
    historicalQuoteOriginMn: 'МЭӨ 525–522 онд Дариус хаан ширээнд суухаасаа өмнө Камбиз II хааны дэргэд Арван мянган үхэшгүйчүүдийн жадчин (Doruphoros) байсан үеэс.',
    ultimateNameMn: 'Үхэшгүй Жагсаал: Алтан Анарт Жадны Халхавч',
    ultimateNameEn: 'Immortal Phalanx: Pomegranate Spear Bulwark',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC077 Дариус I-ийн залуу цэргийн үеийн HC214 Үхэшгүйчүүдийн жадчин Дариус (A зэрэглэл) нь ALLY_FRONT_ROW_3 загвараар өөрийн болон урд эгнээний 3 баатрын DEF +20% өсгөж, HP-г 10% сэргээнэ.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 118,
    secondaryEffectMn: 'Өөрийн болон урд эгнээний 3 баатрын DEF +20% + HP 10% сэргээлт (2 ээлж)',
  },
  215: { // HC215 Дариус I · Хаадын хаан ба Хааны замыг үндэслэгч (S-tier)
    voiceSummonLineMn: '«Персеполийн Apadana ордноос Сардис хүртэл хоёр мянга долоон зуун километр Хааны Замыг би тавьж, хорин сатрапыг захирлаа!»',
    voiceUltimateLineMn: '«Хааны Замын буухиа элч нар аа · бүх зургаан баатарт хангамж, хурд, эрч хүчийг нэгэн агшинд хүргэ!»',
    voiceVictoryLineMn: '«Алтан Дарик зоос, Хааны Зам, Бехистуны бичээс гурваар Персийн эзэнт гүрэн оргилдоо хүрлээ.»',
    historicalQuoteOriginMn: 'МЭӨ 518–490 онд I Дариус Персеполийг бариулж, Хааны зам (Royal Road) болон Дарик алтан зоосыг нэвтрүүлсэн оргил үеэс.',
    ultimateNameMn: 'Хааны Замын Хангамж: Персеполийн Зарлиг',
    ultimateNameEn: 'Royal Road Logistics of Persepolis',
    historicalLoreToSkillLogicMn: 'HC214 Жадчин Дариус (A, Урд эгнээний бамбай)-аас дэвшсэн оргил үеийн HC215 Хаадын хаан Дариус I (S зэрэглэл, HP 1530, DEF 156) нь ALLY_TEAM_6_SUPPORT загвараар БҮХ 6 ХОЛБООТНЫ SPD +15%, DEF +20% өсгөж, Rage энергийг +150 нэмнэ.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 100,
    secondaryEffectMn: 'Бүх 6 холбоотны SPD +15%, DEF +20% (2 ээлж) + Бүх гишүүний Rage энерги +15%',
  },
  216: { // HC216 Токугава Иэясу · Мацудайра Мотоясу (B-tier) vs HC217 Сэкигахарагийн Шогун (S-tier)
    voiceSummonLineMn: '«Имагавагийн барьцаанаас чөлөөлөгдөж, эцэг өвгөдийн Оказаки цайздаа залуу Мацудайра Мотоясу би эргэн ирлээ!»',
    voiceUltimateLineMn: '«Микавагийн үнэнч самурай нар аа · бамбай хуягаа бэхэлж дайсны довтолгоог тэвчээртэйгээр тогтоо!»',
    voiceVictoryLineMn: '«Хөхөө шувуу донгодох хүртэл тэвчиж хүлээж чаддаг хүн л эцэст нь ялагч болдог.»',
    historicalQuoteOriginMn: '1560 оны Окэхазамагийн тулалдааны дараа 18 настай залуу Мацудайра Мотоясу (Токугава Иэясу) Микава нутгаа эргүүлэн авсан үеэс.',
    ultimateNameMn: 'Микавагийн Тэвчээр: Залуу Мотоясугийн Хамгаалалт',
    ultimateNameEn: 'Patience of Mikawa: Young Motoyasu’s Guard',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC091 Токугава Иэясу (S)-гаас өмнөх залуу үеийн HC216 Мацудайра Мотоясу (B зэрэглэл) нь ALLY_FRONT_ROW_3 загвараар урд эгнээнд 115% хамгаалалт өгч, өөрийн DEF +22% болон 12% Max HP бамбай үүсгэнэ.',
    targetPatternCode: 'ALLY_FRONT_ROW_3',
    perTargetCoeffPct: 115,
    secondaryEffectMn: 'Өөрийн DEF +22% (2 ээлж) + 12% Max HP Бамбай · Урд эгнээний тогтвортой байдлыг хангана',
  },
  217: { // HC217 Токугава Иэясу · Сэкигахарагийн Шогун (S-tier)
    voiceSummonLineMn: '«Сэкигахарагийн манан дунд Зүүн армийн туг мандлаа · зуун жилийн дайныг эцэслэж Эдогийн Шогунт улсыг би байгуулна!»',
    voiceUltimateLineMn: '«Гурван хошоонгорт сүлдэт тугийн дор бүх зургаан эгнээг бат цайз мэт бамбайлж, сөрөг цохилтоор дайсныг буулга!»',
    voiceVictoryLineMn: '«Ялалтын дараа дуулганыхаа уяаг улам чангал · Токугавагийн хоёр зуун тавин жилийн энх амгалан эхэллээ.»',
    historicalQuoteOriginMn: '1600 оны Сэкигахарагийн тулалдаанд ялж, 1603 онд Эдогийн Шогун болсон Токугава Иэясугийн оргил үеэс.',
    ultimateNameMn: 'Эдогийн Бат Цайз: Сэкигахарагийн Шогуны Зарлиг',
    ultimateNameEn: 'Fortress of Edo: Shogun of Sekigahara',
    historicalLoreToSkillLogicMn: 'HC216 Залуу Мотоясу (B, 12% бамбай)-аас дэвшсэн оргил үеийн HC217 Сэкигахарагийн Шогун Токугава Иэясу (S зэрэглэл, HP 1540, DEF 162) нь БҮХ 6 ХОЛБООТОНД 20% Max HP бамбай өгч, DEF +25%, сөрөг довтолгоо +15% өсгөнө.',
    targetPatternCode: 'ALLY_TEAM_6_SUPPORT',
    perTargetCoeffPct: 102,
    secondaryEffectMn: 'Бүх 6 холбоотонд 20% Max HP Бамбай + DEF +25%, Сөрөг довтолгоо +15% (2 ээлж)',
  },
  218: { // HC218 И Сүн Шин · Хилийн залуу офицер (B-tier) vs HC219 Хансан арлын адмирал (S-tier) vs Base HC104
    voiceSummonLineMn: '«Түмэн голын умард хилийн цаст бэхлэлтийг Чосоны залуу офицер И Сүн Шин би нум сумаараа сэрэмжлэн манаж байна!»',
    voiceUltimateLineMn: '«Хилийн харуулын цамхгаас дайсны тэргүүн довтлогчийг мэргэн сумаар онож, урд хэрмийнхээ хамгаалалтыг бэхэл!»',
    voiceVictoryLineMn: '«Албан тушаал бага гэж гололгүй хилийн цайзаа бат сахисан минь ирээдүйн их далайн тулааны суурь боллоо.»',
    historicalQuoteOriginMn: '1576–1586 онд И Сүн Шин тэнгисийн адмирал болохоосоо өмнө Умард хилийн морин ба харваач харуулын залуу офицер байсан үеэс.',
    ultimateNameMn: 'Хилийн Харуулын Харвалт: Залуу Офицерын Сум',
    ultimateNameEn: 'Northern Frontier Watchtower Shot',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC104 Адмирал И Сүн Шин (S зэрэглэл, Урд 3 бай × 152% ATK Яст мэлхий онгоц)-оос эрс ялгаатай нь залуу хуурай газрын офицер үеийн HC218 И Сүн Шин (B зэрэглэл) нь BACKLINE_SNIPE_1 загвараар 1 бай руу 228% ATK нум сумын харвалт хийж, урд эгнээний DEF +15% өсгөнө.',
    targetPatternCode: 'BACKLINE_SNIPE_1',
    perTargetCoeffPct: 228,
    secondaryEffectMn: '1 байнд 228% ATK мэргэн харвалт + Өөрийн урд эгнээний DEF +15% (2 ээлж)',
  },
  219: { // HC219 И Сүн Шин · Хансан арлын адмирал (S-tier)
    voiceSummonLineMn: '«Хансан арлын задгай тэнгист дайсны далан гурван хөлгийг “Тогорууны жигүүр” жагсаалаар бүслэн авлаа!»',
    voiceUltimateLineMn: '«Тогорууны жигүүрийг дэлгэж, Яст мэлхий онгоцны бүх их буугаар дайсны зургаан эгнээг галт сумаар бүрх!»',
    voiceVictoryLineMn: '«Хансан арлын ялалтаар дайсны далайн хангамжийн зам бүрэн тасарч, Чосон улс аврагдлаа!»',
    historicalQuoteOriginMn: '1592 оны 8-р сарын 14-ний Хансан арлын тулалдаанд Адмирал И Сүн Шин «Тогорууны жигүүр» (Crane Wing) тактикаар Японы флотыг бут цохисон оргил үеэс.',
    ultimateNameMn: 'Тогорууны Жигүүр ба Яст Мэлхий Онгоц',
    ultimateNameEn: 'Crane Wing Formation of Hansan Island',
    historicalLoreToSkillLogicMn: 'HC218 Хилийн залуу офицер И Сүн Шин (B, 1 бай 228% нум сум) болон HC104 (Урд 3 бай 152%)-аас ялгаатай нь HC219 Хансан арлын адмирал И Сүн Шин (S зэрэглэл, ATK 174) нь Тогорууны жигүүр бүслэлтээр БҮХ 6 ДАЙСАНД 90% ATK галт их бууны хохирол өгч, багийн DEF +22% өсгөнө.',
    targetPatternCode: 'ALL_ENEMIES_6_LOW',
    perTargetCoeffPct: 90,
    secondaryEffectMn: 'Бүх 6 дайсанд 90% ATK флотын их бууны хохирол + Өөрийн багийн DEF +22% (2 ээлж)',
  },
  220: { // HC220 Жугэ Лян · Улаан хадны элч стратегич (A-tier vs Base HC037 Жугэ Лян S-tier)
    voiceSummonLineMn: '«Өдөн дэвүүрээ барин Хөх мөрний манан дундуур зүүн өмнөдийн салхийг дуудахаар залуу стратегич Кунмин би тахилын тавцанд гарлаа!»',
    voiceUltimateLineMn: '«Долоон одны тахилын тавцангаас Зүүн өмнөдийн салхийг үлээлгэ! Дайсны арын эгнээний хөлгүүдийг галт салхиар хуйхал!»',
    voiceVictoryLineMn: '«Тэнгэрийн од эрхэс, газрын салхи чигийг шинжсэн хүнд Улаан хадны сая цэрэг ч үнс болох тавилантай.»',
    historicalQuoteOriginMn: '207–208 онд 27 настай залуу Жугэ Лян Лю Бэй, Сүн Цюань хоёрын эвслийг байгуулж Улаан хадны тулалдаанд галт салхины тактик хэрэглэсэн үеэс.',
    ultimateNameMn: 'Зүүн Өмнөдийн Салхины Дуудлага: Улаан Хадны Гал',
    ultimateNameEn: 'Summoning the Southeast Wind of Red Cliffs',
    historicalLoreToSkillLogicMn: 'СУУРЬ КАРТ HC037 Жугэ Лян (S зэрэглэл, Шу Хань улсын Тэргүүн сайд үе)-аас ялгаатай нь залуу элч үеийн HC220 Улаан хадны стратегич Жугэ Лян (A зэрэглэл) нь BACK_ROW_3 загвараар дайсны АРЫН ЭГНЭЭНИЙ 3 БАЙ руу 142% ATK галт салхины цохилт өгч, өөрийн багийн SPD +14% ба тактикийн хохирлыг +20% өсгөнө.',
    targetPatternCode: 'BACK_ROW_3',
    perTargetCoeffPct: 142,
    secondaryEffectMn: 'Арын эгнээний 3 дайсанд 142% ATK галт салхи + Өөрийн багийн SPD +14%, Тактикийн хохирол +20%',
  },
  ...BESPOKE_VOICE_ULTIMATE_PART1_SEEDS,
  ...BESPOKE_VOICE_ULTIMATE_PART2_SEEDS,
};

// ============================================================================
// DETERMINISTIC GENERATOR FOR ALL 272 HEROES (HC001–HC272)
// Ensures every single one of the 272 cards has a historically grounded voice
// script, lore-to-ultimate explanation, and strict 2x3 target balance numbers.
// ============================================================================
function deriveBalancedVoiceAndUltimate(hero: Unified180HeroRecord): HeroVoiceAndUltimateRecord {
  const idx = hero.index; // 1..272
  const cardId = `HC${String(idx).padStart(3, '0')}`;
  const portraitUrl =
    hero.hasDedicatedAiPainting && hero.dedicatedAiPortraitUrl
      ? hero.dedicatedAiPortraitUrl
      : hero.bespokeSvgPortraitUrl;

  // Check if this card is part of the v8.0 40 Balance Expansion Wave (HC221..HC272)
  const v8Hero = BALANCE_EXPANSION_40_HEROES_V8.find((h) => h.roster_no === idx || h.card_id === cardId);
  if (v8Hero) {
    const rawPattern = v8Hero.skills.ultimate.target_pattern;
    const patternMap: Record<string, UltimateTargetPatternCode> = {
      single_front: 'SINGLE_FRONT',
      single_target: v8Hero.primary_class_id === 'assassin' || v8Hero.primary_class_id === 'archer' ? 'BACKLINE_SNIPE_1' : 'SINGLE_FRONT',
      single_highest_atk: 'BACKLINE_SNIPE_1',
      single_backline: 'BACKLINE_SNIPE_1',
      column_pierce: 'PIERCE_COLUMN_2',
      column_2: 'PIERCE_COLUMN_2',
      two_front_columns: 'CLEAVE_ADJACENT_3',
      cleave_3: 'CLEAVE_ADJACENT_3',
      front_row: 'FRONT_ROW_3',
      enemy_cavalry_3: 'FRONT_ROW_3',
      back_row: 'BACK_ROW_3',
      row_3: v8Hero.primary_class_id === 'archer' || v8Hero.primary_class_id === 'siege_artillery' ? 'BACK_ROW_3' : 'FRONT_ROW_3',
      splash_3: 'CLEAVE_ADJACENT_3',
      random_2: 'RANDOM_VOLLEY_3',
      random_4: 'RANDOM_VOLLEY_3',
      all_enemies: 'ALL_ENEMIES_6_LOW',
      all_allies: 'ALLY_TEAM_6_SUPPORT',
      three_lowest_hp_allies: 'ALLY_TEAM_6_SUPPORT',
      two_lowest_hp_allies: 'ALLY_FRONT_ROW_3',
      front_allies: 'ALLY_FRONT_ROW_3',
      own_front_row: 'ALLY_FRONT_ROW_3',
      single_ally: 'ALLY_FRONT_ROW_3',
      all_6: v8Hero.primary_class_id === 'healer_support' || (v8Hero.primary_class_id === 'strategist' && v8Hero.skills.ultimate.final_primary_damage_pct === 0)
        ? 'ALLY_TEAM_6_SUPPORT'
        : 'ALL_ENEMIES_6_LOW',
    };
    const patternCode: UltimateTargetPatternCode = patternMap[rawPattern] || 'FRONT_ROW_3';
    const tpl = ULTIMATE_TARGET_TEMPLATES[patternCode];
    const isCompositeV8 = v8Hero.historical_status_mn.includes('Нэгж');
    const quoteAuth: QuoteAuthenticityPolicy = isCompositeV8
      ? 'COLLECTIVE_UNIT_BARK'
      : v8Hero.voice.historical_fact_claim || v8Hero.voice.voice_line_type === 'historical_quote_translation'
      ? 'TRANSLATED_HISTORICAL_QUOTE'
      : 'ORIGINAL_HISTORICAL_INSPIRED';
    const quoteLabelMn =
      quoteAuth === 'COLLECTIVE_UNIT_BARK'
        ? `Цэргийн нэгжийн хамтын тушаал / уухай (${v8Hero.voice.historical_source})`
        : quoteAuth === 'TRANSLATED_HISTORICAL_QUOTE'
        ? `Баталгаат түүхэн эшлэл (${v8Hero.voice.historical_source})`
        : `Түүхэн сурвалжаас сэдэвлэсэн уриа (${v8Hero.voice.historical_source})`;
    const coeffPct =
      v8Hero.skills.ultimate.final_primary_damage_pct > 0
        ? v8Hero.skills.ultimate.final_primary_damage_pct
        : v8Hero.skills.ultimate.secondary_effect.value_pct || 95;

    return {
      cardId,
      bibleCode: v8Hero.source_record_id,
      rosterNo: idx,
      nameMn: v8Hero.name_mn,
      nameEn: v8Hero.name_en,
      factionCode: hero.factionCode,
      factionNameMn: v8Hero.faction_name_mn,
      civilizationTagMn: v8Hero.historical_era_mn,
      eraNameMn: v8Hero.historical_era_mn,
      historicalPeriod: v8Hero.historical_era_mn,
      rarity: v8Hero.design_rarity,
      roleClassMn: v8Hero.primary_class_name_mn,
      portraitUrl,
      hasDedicatedAiPainting: hero.hasDedicatedAiPainting,
      quoteAuthenticity: quoteAuth,
      quoteAuthenticityLabelMn: quoteLabelMn,
      voiceSummonLineMn: `«${v8Hero.voice.voice_line_mn}»`,
      voiceUltimateLineMn: `«${v8Hero.skills.ultimate.ultimate_name_mn}! ${v8Hero.skills.active_skill.name_mn}: ${v8Hero.skills.ultimate.ultimate_description_mn}»`,
      voiceVictoryLineMn: `«${v8Hero.name_mn} (${v8Hero.cultural_historical_motif_mn}): Түүхэн гавьяа маань тулааны талбарт ялалтаар батлагдлаа!»`,
      historicalQuoteOriginMn: `${v8Hero.voice.original_quote_or_basis} · Эх сурвалж: ${v8Hero.voice.historical_source}`,
      audioAssetPlaceholderId: `VO_${cardId}_ULT_MN`,
      ultimateNameMn: `${v8Hero.name_mn}: ${v8Hero.skills.ultimate.ultimate_name_mn}`,
      ultimateNameEn: `${v8Hero.name_en}: ${v8Hero.skills.ultimate.ultimate_id}`,
      historicalLoreToSkillLogicMn: `Түүхэн үндэслэл (${v8Hero.historical_era_mn}, ${v8Hero.voice.historical_source}): ${v8Hero.voice.original_quote_or_basis}. Үүнээс ургуулан «${v8Hero.skills.ultimate.ultimate_name_mn}» чадвараар ${v8Hero.skills.ultimate.ultimate_description_mn} (${v8Hero.skills.ultimate.counterplay_mn})`,
      targetPatternCode: patternCode,
      targetPatternSpec: tpl,
      perTargetCoeffPct: coeffPct,
      totalBoardDamagePct: coeffPct * v8Hero.skills.ultimate.target_count_max,
      secondaryEffectMn: v8Hero.skills.ultimate.secondary_effect.description_mn,
      rageCost: v8Hero.skills.ultimate.rage_cost,
      cooldownTurns: v8Hero.skills.ultimate.cooldown_turns,
    };
  }

  const bespoke = BESPOKE_VOICE_ULTIMATE_SEEDS[idx];
  if (bespoke) {
    const quoteAuth: QuoteAuthenticityPolicy =
      bespoke.quoteAuthenticity || 'ORIGINAL_HISTORICAL_INSPIRED';
    const quoteLabelMn =
      quoteAuth === 'TRANSLATED_HISTORICAL_QUOTE'
        ? 'Түүхэн эх сурвалжийн баталгаат орчуулгын эшлэл (Workbook v2 Verified Quote)'
        : quoteAuth === 'COLLECTIVE_UNIT_BARK'
        ? 'Цэргийн нэгжийн хамтын тушаал / уухай (Collective Unit Bark)'
        : 'Түүхэн намтар, домгоос сэдэвлэсэн уран сайхны эх зохиол';
    const tpl = ULTIMATE_TARGET_TEMPLATES[bespoke.targetPatternCode];

    return {
      cardId,
      bibleCode: hero.bibleCode,
      rosterNo: idx,
      nameMn: hero.nameMn,
      nameEn: hero.nameEn,
      factionCode: hero.factionCode,
      factionNameMn: hero.factionNameMn,
      civilizationTagMn: hero.cultureOrCandidateNoteMn || hero.eraNameMn,
      eraNameMn: hero.eraNameMn,
      historicalPeriod: hero.historicalPeriod,
      rarity: hero.rarity,
      roleClassMn: hero.roleClassMn,
      portraitUrl,
      hasDedicatedAiPainting: hero.hasDedicatedAiPainting,
      quoteAuthenticity: quoteAuth,
      quoteAuthenticityLabelMn: quoteLabelMn,
      voiceSummonLineMn: bespoke.voiceSummonLineMn,
      voiceUltimateLineMn: bespoke.voiceUltimateLineMn,
      voiceVictoryLineMn: bespoke.voiceVictoryLineMn,
      historicalQuoteOriginMn: bespoke.historicalQuoteOriginMn,
      audioAssetPlaceholderId: `VO_${cardId}_ULT_MN`,
      ultimateNameMn: bespoke.ultimateNameMn,
      ultimateNameEn: bespoke.ultimateNameEn,
      historicalLoreToSkillLogicMn: bespoke.historicalLoreToSkillLogicMn,
      targetPatternCode: bespoke.targetPatternCode,
      targetPatternSpec: tpl,
      perTargetCoeffPct: bespoke.perTargetCoeffPct,
      totalBoardDamagePct: bespoke.perTargetCoeffPct * tpl.maxTargets,
      secondaryEffectMn: bespoke.secondaryEffectMn,
      rageCost: 1000,
      cooldownTurns: tpl.maxTargets === 6 ? 4 : 3,
    };
  }

  // Determine Quote Policy (Composite Units vs Named Historical/Legendary)
  const isCompositeUnit = hero.historicalStatus === 'COMPOSITE_UNIT';
  const quoteAuthenticity: QuoteAuthenticityPolicy = isCompositeUnit
    ? 'COLLECTIVE_UNIT_BARK'
    : 'ORIGINAL_HISTORICAL_INSPIRED';
  const quoteAuthenticityLabelMn = isCompositeUnit
    ? 'Цэргийн нэгжийн хамтын тушаал / уухай (Collective Unit Bark)'
    : 'Түүхэн намтар, домгоос сэдэвлэсэн уран сайхны эх зохиол';

  // Rarity multiplier within strict balance bounds
  const rarityFactor: Record<RarityTier, number> = {
    SS: 1.06,
    S: 1.03,
    A: 1.0,
    B: 0.94,
    C: 0.90,
    D: 0.86,
  };
  const rMult = rarityFactor[hero.rarity];

  const roleLower = hero.roleClassMn.toLowerCase();
  const isHealerOrStrategist =
    roleLower.includes('эмч') ||
    roleLower.includes('домч') ||
    roleLower.includes('стратегич') ||
    roleLower.includes('зөвлөх');
  const isArcherOrGun =
    roleLower.includes('харваач') ||
    roleLower.includes('бууч') ||
    roleLower.includes('тэмээт');
  const isTankOrGuard =
    roleLower.includes('танк') ||
    roleLower.includes('харуул') ||
    roleLower.includes('бамбай');
  const isAssassinOrScout =
    roleLower.includes('туршуул') ||
    roleLower.includes('алуурчин') ||
    roleLower.includes('тагнуул') ||
    hero.nameMn.includes('Ниндзя') ||
    hero.nameMn.includes('Хашашин');
  const isSpearOrCavalry =
    roleLower.includes('жадчин') ||
    roleLower.includes('морьт') ||
    roleLower.includes('хүлэг');

  let patternCode: UltimateTargetPatternCode = 'FRONT_ROW_3';
  let baseCoeff = 142;
  let secondaryEffectMn = 'Урд эгнээний 3 дайсны DEF -12% (2 ээлж)';

  if (isHealerOrStrategist) {
    patternCode = 'ALLY_TEAM_6_SUPPORT';
    baseCoeff = Math.round(92 * rMult);
    secondaryEffectMn = 'Өөрийн бүх 6 баатарт Эдгээлт + ATK/DEF +10% (Cap +15% дотор, 2 ээлж)';
  } else if (isTankOrGuard) {
    patternCode = idx % 2 === 0 ? 'ALLY_FRONT_ROW_3' : 'FRONT_ROW_3';
    baseCoeff = patternCode === 'ALLY_FRONT_ROW_3' ? Math.round(122 * rMult) : Math.round(138 * rMult);
    secondaryEffectMn =
      patternCode === 'ALLY_FRONT_ROW_3'
        ? 'Өөрийн урд эгнээний 3 баатарт 22% Max HP Бамбай + DEF +18% (2 ээлж)'
        : 'Урд 3 дайсанд цохилт өгч, өөртөө Taunt ба DEF +20% авна';
  } else if (isAssassinOrScout) {
    patternCode = 'BACKLINE_SNIPE_1';
    baseCoeff = Math.round(245 * rMult);
    secondaryEffectMn = 'Арын эгнээний хамгийн эмзэг 1 байнд +20% CRIT Rate ба Цус алдалт';
  } else if (isArcherOrGun) {
    const archerMode = idx % 3;
    if (archerMode === 0) {
      patternCode = 'BACK_ROW_3';
      baseCoeff = Math.round(138 * rMult);
      secondaryEffectMn = 'Арын эгнээний 3 дайсанд сумны мөндөр буулгаж SPD -12% сааруулна';
    } else if (archerMode === 1) {
      patternCode = 'RANDOM_VOLLEY_3';
      baseCoeff = Math.round(140 * rMult);
      secondaryEffectMn = '3 бай руу төвлөрсөн олон сум харваж DEF -12% бууруулна';
    } else {
      patternCode = 'BACKLINE_SNIPE_1';
      baseCoeff = Math.round(242 * rMult);
      secondaryEffectMn = 'Арын эгнээний 1 байны хуягийг 25% нэвтлэн мэргэн харвана';
    }
  } else if (isSpearOrCavalry) {
    const cavMode = idx % 3;
    if (cavMode === 0) {
      patternCode = 'PIERCE_COLUMN_2';
      baseCoeff = Math.round(182 * rMult);
      secondaryEffectMn = '1 баганын урд ба арын 2 дайсныг нэвт сүлбэж DEF -15% унагана';
    } else if (cavMode === 1) {
      patternCode = 'FRONT_ROW_3';
      baseCoeff = Math.round(144 * rMult);
      secondaryEffectMn = 'Урд эгнээний 3 дайсныг морин цэргээр дайрч ATK -10% бууруулна';
    } else {
      patternCode = 'CLEAVE_ADJACENT_3';
      baseCoeff = Math.round(142 * rMult);
      secondaryEffectMn = 'Гол бай ба зэргэлдээ 2 дайсныг хавчин цохино';
    }
  } else {
    // Swordsman / General / Ruler
    const genMode = idx % 4;
    if (genMode === 0) {
      patternCode = 'SINGLE_FRONT';
      baseCoeff = Math.round(252 * rMult);
      secondaryEffectMn = 'Урд эгнээний 1 Танк руу хүчит цохилт өгч бамбайг нь эвдэнэ';
    } else if (genMode === 1) {
      patternCode = 'FRONT_ROW_3';
      baseCoeff = Math.round(145 * rMult);
      secondaryEffectMn = 'Урд эгнээний 3 дайсныг цавчиж өөрийн багийн Мораль +10% өсгөнө';
    } else if (genMode === 2) {
      patternCode = 'CLEAVE_ADJACENT_3';
      baseCoeff = Math.round(144 * rMult);
      secondaryEffectMn = 'Гол бай ба хажуугийн 2 дайсанд цохилт өгч DEF -12% бууруулна';
    } else {
      // Controlled low-damage 6-target suppression for select high commanders
      patternCode = 'ALL_ENEMIES_6_LOW';
      baseCoeff = Math.min(90, Math.round(82 * rMult));
      secondaryEffectMn = 'Бүх 6 дайсанд бага коэффициентоор (Баланс лимит ≤92% ATK) дарамт үзүүлж SPD -10% унагана';
    }
  }

  const tpl = ULTIMATE_TARGET_TEMPLATES[patternCode];
  const clampedCoeff = Math.max(
    tpl.allowedCoeffMinPct,
    Math.min(tpl.allowedCoeffMaxPct, baseCoeff)
  );

  const civLabel = hero.cultureOrCandidateNoteMn && hero.cultureOrCandidateNoteMn !== 'жагсаалтад баталгаажаагүй'
    ? hero.cultureOrCandidateNoteMn
    : hero.factionNameMn.replace(/^\d+\.\s*/, '');

  const voiceSummonLineMn = isCompositeUnit
    ? `«${civLabel}-ийн ${hero.nameMn} жагсаалдаа бэлэн! Тушаал өгөгтүн!»`
    : `«${hero.shortHistoryMn.replace(/\.$/, '')} · ${hero.nameMn} би тулааны талбарт ирлээ!»`;

  const targetActionTextMn: Record<UltimateTargetPatternCode, string> = {
    SINGLE_FRONT: 'урд эгнээний тэргүүн дайсныг ганцхан шийдвэрлэх цохилтоор буулга',
    BACKLINE_SNIPE_1: 'урд хамгаалалтыг нь алгасан арын эгнээний гол дайсныг онилон цохь',
    FRONT_ROW_3: 'дайсны урд эгнээний гурван баатрыг нэгэн зэрэг сэтлэн түр',
    BACK_ROW_3: 'дайсны арын эгнээний гурван баатар луу сум, галын мөндөр буулга',
    PIERCE_COLUMN_2: 'дайсны урд болон арын шугамыг нэгэн баганаар нэвт сүлбэ',
    CLEAVE_ADJACENT_3: 'гол бай болон хоёр хажуугийн жигүүрийг нь гурвалжин цохилтоор ниргэ',
    RANDOM_VOLLEY_3: 'онилсон гурван дайсан руу зүү орох зайгүй сумны мөндөр буулга',
    ALL_ENEMIES_6_LOW: 'бүх талбайг доргион дайсны зургаан баатрын эрчийг сульдаа',
    ALLY_FRONT_ROW_3: 'өөрийн урд эгнээний гурван баатрын бамбай, хуягийг төмөр хэрэм мэт бэхэл',
    ALLY_TEAM_6_SUPPORT: 'бүх зургаан баатрынхаа шархыг анагааж, ялалтын сүлд хийморийг бадраа',
  };

  const voiceUltimateLineMn = isCompositeUnit
    ? `«Жагсаалаа барь! ${hero.nameMn}-ийн нэгдсэн хүчээр ${targetActionTextMn[patternCode]}!»`
    : `«${civLabel}-ийн нэр төрийн төлөө · ${targetActionTextMn[patternCode]}!»`;

  const voiceVictoryLineMn = isCompositeUnit
    ? `«${hero.nameMn} үүргээ нэр төртэй биелүүлж талбайг эзэллээ!»`
    : `«${hero.nameMn}-ийн түүхэн гавьяа энэ тулааны талбарт дахин батлагдлаа.»`;

  const historicalLoreToSkillLogicMn =
    `Түүхэн үндэслэл (${hero.historicalPeriod}): ${hero.shortHistoryMn} ` +
    `Энэхүү түүхэн онцлогоос ургуулан айлын бүх 6 хүнийг шударга бусаар арчих бус, ` +
    `«${tpl.nameMn}» (${tpl.maxTargets} бай × ${clampedCoeff}% ATK) логикоор ажиллаж 2×3 талбайн балансыг хадгална.`;

  return {
    cardId,
    bibleCode: hero.bibleCode,
    rosterNo: idx,
    nameMn: hero.nameMn,
    nameEn: hero.nameEn,
    factionCode: hero.factionCode,
    factionNameMn: hero.factionNameMn,
    civilizationTagMn: civLabel,
    eraNameMn: hero.eraNameMn,
    historicalPeriod: hero.historicalPeriod,
    rarity: hero.rarity,
    roleClassMn: hero.roleClassMn,
    portraitUrl,
    hasDedicatedAiPainting: hero.hasDedicatedAiPainting,
    quoteAuthenticity,
    quoteAuthenticityLabelMn,
    voiceSummonLineMn,
    voiceUltimateLineMn,
    voiceVictoryLineMn,
    historicalQuoteOriginMn: `${hero.sourceHistoricalStatusMn} · ${hero.shortHistoryMn}`,
    audioAssetPlaceholderId: `VO_${cardId}_ULT_MN`,
    ultimateNameMn:
      idx >= 181 && hero.ultimateSkillNameMn
        ? `${hero.nameMn}: ${hero.ultimateSkillNameMn}`
        : `${hero.nameMn}: ${tpl.nameMn.split(' (')[0]}`,
    ultimateNameEn: `${hero.nameEn}: ${tpl.nameEn}`,
    historicalLoreToSkillLogicMn:
      idx >= 181 && hero.ultimateSkillDescMn
        ? `${hero.ultimateSkillDescMn} · ${historicalLoreToSkillLogicMn}`
        : historicalLoreToSkillLogicMn,
    targetPatternCode: patternCode,
    targetPatternSpec: tpl,
    perTargetCoeffPct: clampedCoeff,
    totalBoardDamagePct: clampedCoeff * tpl.maxTargets,
    secondaryEffectMn:
      idx >= 181 && hero.ultimateSkillDescMn ? hero.ultimateSkillDescMn : secondaryEffectMn,
    rageCost: 1000,
    cooldownTurns: tpl.maxTargets === 6 ? 4 : 3,
  };
}

export const VOICE_ULTIMATE_180_MASTER_DB: HeroVoiceAndUltimateRecord[] =
  UNIFIED_220_FULL_HERO_CARDS_DATABASE.map(deriveBalancedVoiceAndUltimate);
