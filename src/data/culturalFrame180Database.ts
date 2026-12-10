import framePainterlyWestBronzeUrl from '../assets/images/frame_painterly_west_bronze_1794974365099.jpg';
import framePainterlySteppeLamellarUrl from '../assets/images/frame_painterly_steppe_lamellar_1794974365909.jpg';
import framePainterlyDesertBrassUrl from '../assets/images/frame_painterly_desert_brass_1794974365663.jpg';
import framePainterlyEastLacquerUrl from '../assets/images/frame_painterly_east_lacquer_1794974369055.jpg';

import frameMongolSteppeGemUrl from '../assets/images/frame_mongol_steppe_1794973495742.jpg';
import frameGrecoRomanGemUrl from '../assets/images/frame_greco_roman_clean_1794973555233.jpg';
import frameIslamicPersianGemUrl from '../assets/images/frame_islamic_persian_1794973497878.jpg';
import frameEastAsianGemUrl from '../assets/images/frame_east_asian_imperial_1794973498319.jpg';
import frameEgyptianGemUrl from '../assets/images/frame_egyptian_ancient_1794973521358.jpg';
import frameEuropeanGothicGemUrl from '../assets/images/frame_european_gothic_1794973521821.jpg';

import { COMPLETE_180_CARD_SYNERGY_MATRIX, HISTORICAL_SUBGROUPS_24 } from './synergy6LayerMatrix180Data';
import { Unified180HeroRecord } from './unifiedCharacterDatabase';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from './eraVariantCardExpansion220Data';

// ============================================================================
// 1. "POLISHED PAINTERLY SEMI-REALISTIC" 4 ҮНДСЭН МАТЕРИАЛТ ХҮРЭЭНИЙ ЗАГВАР
// (No Anime, No 3D Plastic · Хуучирсан хүрэл, сийлбэртэй гантиг, хөө хуяг,
//  элэгдсэн төмөр, сийлбэртэй гууль, улаан лакан мод ба хуучирсан шижир алт)
// ============================================================================

export type PainterlyMaterialFrameKey =
  | 'CARVED_BRONZE_STONE'
  | 'LAMELLAR_TARNISHED_GOLD'
  | 'ENGRAVED_BRASS_LAPIS'
  | 'CRIMSON_LACQUER_GOLD';

export interface Painterly4ArchetypeSpec {
  id: PainterlyMaterialFrameKey;
  number: number;
  titleMn: string;
  titleEn: string;
  materialDescMn: string;
  matchingHeroesDescMn: string;
  whyItFitsMn: string;
  exampleHeroCodes: string[];
  painterlyFrameUrl: string;
  gemFrameVariantUrl: string;
  exactAiPromptEn: string;
  primaryAccentHex: string;
  stoneAccentHex: string;
}

export const PAINTERLY_4_MATERIAL_FRAMES: Record<
  PainterlyMaterialFrameKey,
  Painterly4ArchetypeSpec
> = {
  CARVED_BRONZE_STONE: {
    id: 'CARVED_BRONZE_STONE',
    number: 1,
    titleMn: '1. Сийлбэртэй Хүрэл ба Гантиг',
    titleEn: 'Carved Bronze & Stone',
    materialDescMn:
      'Эртний Ром, Грекийн сүмийн багана шиг сийлбэртэй хуучирсан хүрэл ба Газрын дундад тэнгисийн гантиг чулуу, булангууддаа лаврын навч ба төмөр бамбайтай.',
    matchingHeroesDescMn:
      'Өрнөдийн Эзэнт Гүрнүүд (Scipio Africanus #57, Юлий Цезарь #12, Александр #11, Леонид #14, Наполеон #13).',
    whyItFitsMn:
      'Таны промпт дээрх antique bronze, iron, Mediterranean stone өнгөтэй яг ижил өнгө аястай тул зураг, хүрээ хоёр нэг цул уран зургийн бүтээл шиг харагдана.',
    exampleHeroCodes: ['CAND_017', 'HC_012', 'HC_011', 'HC_014', 'HC_013'],
    painterlyFrameUrl: framePainterlyWestBronzeUrl,
    gemFrameVariantUrl: frameGrecoRomanGemUrl,
    exactAiPromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered antique bronze and carved Mediterranean limestone filigree, subtle Roman laurel wreath and iron shield motifs, muted crimson and ivory accents, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
    primaryAccentHex: '#C29B61',
    stoneAccentHex: '#991B1B',
  },
  LAMELLAR_TARNISHED_GOLD: {
    id: 'LAMELLAR_TARNISHED_GOLD',
    number: 2,
    titleMn: '2. Эртний Хөө Хуяг ба Алтан Өлзий',
    titleEn: 'Lamellar & Tarnished Gold',
    materialDescMn:
      'Хар төмөр хөө хуягны ялтас (weathered dark iron lamellar), хуучирсан алтан өлзий хээ, жижиг оюу ба даруухан улаан бадмаараг шигтгээтэй.',
    matchingHeroesDescMn:
      'Тал Нутгийн Эзэд (Чингис хаан #1, Хубилай #2, Сүбээдэй #3, Модун шаньюй #41, Билгэ хаган #42, Күл-тегин #167).',
    whyItFitsMn:
      'Монгол болон нүүдэлчин дүрүүдийн төмөр ялтаст хөө хуяг, дуулга, арьс ширэн хувцастай байгалийн мэт уусна.',
    exampleHeroCodes: ['HC_001', 'HC_002', 'HC_003', 'CAND_001', 'CAND_002'],
    painterlyFrameUrl: framePainterlySteppeLamellarUrl,
    gemFrameVariantUrl: frameMongolSteppeGemUrl,
    exactAiPromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered dark iron lamellar and tarnished antique gold filigree, subtle traditional Mongolian Ulzii knot motifs, small inlaid turquoise and muted ruby stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
    primaryAccentHex: '#D4AF37',
    stoneAccentHex: '#2DD4BF',
  },
  ENGRAVED_BRASS_LAPIS: {
    id: 'ENGRAVED_BRASS_LAPIS',
    number: 3,
    titleMn: '3. Арабеск Сийлбэртэй Гууль',
    titleEn: 'Engraved Brass & Lapis',
    materialDescMn:
      'Исламын болон Персийн геометр арабеск хээтэй хуучирсан гууль ба хар хүрэл, номин цэнхэр лапис лазули ба маргад чулуун шигтгээтэй.',
    matchingHeroesDescMn:
      'Цөл ба Эртний Иргэншил (Саладин #21, Доголон Төмөр #23, Кир Агуу #76, Рамсес II #122, Сулейман #84).',
    whyItFitsMn:
      'Цөлийн дулаан алтлаг элс, Дамаск ган болон эртний чулуун архитектурын өнгөтэй төгс зохицно.',
    exampleHeroCodes: ['HC_021', 'HC_023', 'CAND_036', 'CAND_082', 'CAND_044'],
    painterlyFrameUrl: framePainterlyDesertBrassUrl,
    gemFrameVariantUrl: frameIslamicPersianGemUrl,
    exactAiPromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered engraved brass and dark bronze arabesque geometric filigree, subtle inlaid emerald and lapis lazuli stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
    primaryAccentHex: '#CA8A04',
    stoneAccentHex: '#10B981',
  },
  CRIMSON_LACQUER_GOLD: {
    id: 'CRIMSON_LACQUER_GOLD',
    number: 4,
    titleMn: '4. Улаан Лакан Мод ба Алтан Луу',
    titleEn: 'Crimson Lacquer & Gold',
    materialDescMn:
      'Хуучирсан гүн улаан лактай модон хүрээ (aged crimson lacquer), сийлбэртэй хуучирсан алтан луу ба үүлэн хээ, ногоон хаш чулуун шигтгээтэй.',
    matchingHeroesDescMn:
      'Дорнын Гүрнүүд (Ода Нобунага #31, Сүн Цзы #33, Гуань Юй #34, Жугэ Лян #37, Тан Тайцзун Ли Шиминь #101).',
    whyItFitsMn:
      'Самурай болон Хятад жанждын уруши лактай хуяг, торгон өмсгөл, хүрэл зэвсгийн өнгөтэй яг таарна.',
    exampleHeroCodes: ['HC_031', 'HC_033', 'HC_034', 'HC_037', 'CAND_061'],
    painterlyFrameUrl: framePainterlyEastLacquerUrl,
    gemFrameVariantUrl: frameEastAsianGemUrl,
    exactAiPromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, aged crimson lacquer and tarnished gold filigree, subtle carved dragon and cloud scroll motifs, small inlaid jade stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
    primaryAccentHex: '#DC2626',
    stoneAccentHex: '#10B981',
  },
};

// ============================================================================
// 2. ХҮРЭЭГ ЗЭРЭГЛЭЛЭЭР (D – SS) ЯЛГАХ БОДИТ МАТЕРИАЛЫН ШАТЛАЛ (SECTION 3)
// Хүрээг хэт тод хуванцар өнгөөр будахгүйгээр Nameplate, Rank Crest болон
// металлын бодит боловсруулалтаар ялгах систем.
// ============================================================================
export type RarityMaterialBracket = 'DC_WEATHERED_IRON' | 'BA_SILVER_BRONZE' | 'SSS_TARNISHED_GOLD';

export interface RarityMaterialTierSpec {
  bracket: RarityMaterialBracket;
  ranksLabel: string;
  titleMn: string;
  materialFinishMn: string;
  nameplateStyleMn: string;
  rankCrestStyleMn: string;
  shimmerEffectMn: string;
  promptFinishModifierEn: string;
  cssFilter: string;
  borderTintHex: string;
  nameplateBgCss: string;
  nameplateBorderHex: string;
  enableGoldShimmer: boolean;
}

export const RARITY_MATERIAL_TIER_SPECS: Record<RarityMaterialBracket, RarityMaterialTierSpec> = {
  DC_WEATHERED_IRON: {
    bracket: 'DC_WEATHERED_IRON',
    ranksLabel: 'D – C Зэрэглэл',
    titleMn: 'Элэгдсэн Төмөр ба Чулуун Хүрээ (Weathered Iron & Stone)',
    materialFinishMn:
      'Энгийн элэгдсэн төмөр болон чулуун хүрээтэй, чимэглэл багатай, гялбаагүй матт гадаргуутай.',
    nameplateStyleMn: 'Харанхуй ширүүн төмөр хавтан, энгийн хадаастай булан.',
    rankCrestStyleMn: 'Зүүн дээд буланд элэгдсэн төмөр/чулуун бамбай (D/C).',
    shimmerEffectMn: 'Гэрлийн гүйдэлгүй (Static Matte Historical Finish).',
    promptFinishModifierEn:
      'simple weathered forged iron and rough carved stone border with minimal ornament and matte finish',
    cssFilter: 'saturate(0.42) brightness(0.82) contrast(1.08)',
    borderTintHex: '#788292',
    nameplateBgCss: 'linear-gradient(180deg, rgba(28,32,40,0.96) 0%, rgba(15,18,24,0.98) 100%)',
    nameplateBorderHex: '#64748B',
    enableGoldShimmer: false,
  },
  BA_SILVER_BRONZE: {
    bracket: 'BA_SILVER_BRONZE',
    ranksLabel: 'B – A Зэрэглэл',
    titleMn: 'Мөнгөлөг ба Хүрэл Сийлбэр (Silvered Bronze & Glowing Stones)',
    materialFinishMn:
      'Мөнгөлөг болон эртний хүрэл сийлбэр нэмэгдэж, булангийн шигтгээ чулуунууд зөөлөн гэрэлтэнэ.',
    nameplateStyleMn: 'Сийлбэртэй хүрэл ба мөнгөлөг эмжээртэй нэрийн хавтан.',
    rankCrestStyleMn: 'Мөнгөлөг/хүрэл лаврын эсвэл өлзий хүрээтэй бамбай (B/A).',
    shimmerEffectMn: 'Зөвхөн булангийн чулуун дээр зөөлөн туяа асна.',
    promptFinishModifierEn:
      'burnished silvered bronze and carved stone filigree with softly glowing corner cabochon gemstones',
    cssFilter: 'saturate(0.85) brightness(0.95) contrast(1.05)',
    borderTintHex: '#C29B61',
    nameplateBgCss: 'linear-gradient(180deg, rgba(36,30,24,0.95) 0%, rgba(18,15,12,0.98) 100%)',
    nameplateBorderHex: '#B48A4E',
    enableGoldShimmer: false,
  },
  SSS_TARNISHED_GOLD: {
    bracket: 'SSS_TARNISHED_GOLD',
    ranksLabel: 'S – SS Зэрэглэл',
    titleMn: 'Хуучирсан Шижир Алт ба Эрдэнийн Шигтгээ (Tarnished Sovereign Gold)',
    materialFinishMn:
      'Хуучирсан шижир алтан хүрээтэй, булангууддаа бадмаараг/маргад/оюу/хаш шигтгээтэй.',
    nameplateStyleMn: 'Хааны хуучирсан алтан сийлбэртэй, давхар хүрээтэй сүрлэг нэрийн хавтан.',
    rankCrestStyleMn: 'Алтан титэм/бүргэд/өлзий сүлдтэй домогт бамбай (S/SS).',
    shimmerEffectMn: 'Unity URP_UI_CardShine шейдерээр дээгүүр нь зөөлөн алтан гэрэл (Subtle Gold Shimmer) гүйнэ.',
    promptFinishModifierEn:
      'tarnished antique sovereign gold filigree, inlaid ruby, emerald, turquoise or jade gemstones in corners, subtle warm gold shimmer',
    cssFilter: 'saturate(1.08) brightness(1.04) contrast(1.06)',
    borderTintHex: '#EAB308',
    nameplateBgCss: 'linear-gradient(180deg, rgba(48,32,14,0.96) 0%, rgba(22,14,6,0.98) 100%)',
    nameplateBorderHex: '#F59E0B',
    enableGoldShimmer: true,
  },
};

export function getRarityMaterialBracket(rarity: string): RarityMaterialBracket {
  if (rarity === 'SS' || rarity === 'S') return 'SSS_TARNISHED_GOLD';
  if (rarity === 'A' || rarity === 'B') return 'BA_SILVER_BRONZE';
  return 'DC_WEATHERED_IRON';
}

// ============================================================================
// 3. 19 СОЁЛ ИРГЭНШЛИЙН ХҮРЭЭ (A1–E2) -> PAINTERLY SEMI-REALISTIC MAPPING
// ============================================================================
export type CulturalFrameArchetypeKey =
  | 'MONGOL_STEPPE'
  | 'GRECO_ROMAN'
  | 'EUROPEAN_GOTHIC'
  | 'ISLAMIC_PERSIAN'
  | 'EAST_ASIAN_DRAGON'
  | 'EGYPTIAN_ANCIENT';

export interface CivilizationFrameSpec {
  civGroupId: string; // A1_MONGOL_EMPIRE .. E2_AMERICAN_INDEPENDENCE
  sectionCode: string; // A1 .. E2
  civNameMn: string;
  civNameEn: string;
  painterlyArchetypeKey: PainterlyMaterialFrameKey;
  archetypeTextureKey: CulturalFrameArchetypeKey;
  aiFrameImageUrl: string; // Default: Painterly Semi-Realistic 2:3 frame!
  ornateGemFrameImageUrl: string; // High-gem variant
  patternNameMn: string;
  patternMotifsEn: string;
  metalMaterialEn: string;
  cornerGemNameMn: string;
  cornerGemNameEn: string;
  gemColorHex: string;
  secondaryAccentHex: string;
  topCrestSymbolMn: string;
  svgPatternType:
    | 'ULZII_TUMEN_NASAN'
    | 'ORKHON_RUNIC_HORN'
    | 'TIMURID_ISLIMI'
    | 'GREEK_MEANDER'
    | 'ROMAN_LAUREL_EAGLE'
    | 'GOTHIC_FLEUR'
    | 'VIKING_URNES_RUNE'
    | 'ISLAMIC_GIRIH_STAR'
    | 'PERSIAN_FARAVAHAR'
    | 'OTTOMAN_TULIP_RUMI'
    | 'EGYPTIAN_SCARAB_ANKH'
    | 'CHINESE_DRAGON_CLOUD'
    | 'THREE_KINGDOMS_BAGUA'
    | 'JAPANESE_SEIGAIHA_MON'
    | 'KOREAN_DANCHEONG'
    | 'VIETNAMESE_DONGSON'
    | 'INDIAN_CHAKRA_LOTUS'
    | 'AFRICAN_CHEVRON_GOLD'
    | 'AMERICAN_STARS_FEATHER';
  masterFramePromptEn: string;
}

export const CIVILIZATION_19_FRAME_SPECS: Record<string, CivilizationFrameSpec> = {
  A1_MONGOL_EMPIRE: {
    civGroupId: 'A1_MONGOL_EMPIRE',
    sectionCode: 'A1',
    civNameMn: 'Монголын эзэнт гүрэн',
    civNameEn: 'Mongol Empire',
    painterlyArchetypeKey: 'LAMELLAR_TARNISHED_GOLD',
    archetypeTextureKey: 'MONGOL_STEPPE',
    aiFrameImageUrl: framePainterlySteppeLamellarUrl,
    ornateGemFrameImageUrl: frameMongolSteppeGemUrl,
    patternNameMn: 'Хөө хуягны ялтас, Хуучирсан алтан Өлзий хээ, Түмэн насан ба Эвэр угалз',
    patternMotifsEn:
      'subtle traditional Mongolian Ulzii eternal knot motifs, Tumen Nasan geometric meander and carved ram horn scrolls over riveted iron lamellar plates',
    metalMaterialEn: 'weathered dark iron lamellar and tarnished antique gold filigree',
    cornerGemNameMn: 'Оюу ба Улаан Бадмаараг (Inlaid Turquoise & Muted Ruby)',
    cornerGemNameEn: 'small inlaid turquoise and muted ruby stones',
    gemColorHex: '#2DD4BF',
    secondaryAccentHex: '#D4AF37',
    topCrestSymbolMn: 'Хуучирсан Алтан Өлзий & Оюу Шигтгээ',
    svgPatternType: 'ULZII_TUMEN_NASAN',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered dark iron lamellar and tarnished antique gold filigree, subtle traditional Mongolian Ulzii knot motifs, small inlaid turquoise and muted ruby stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  A2_STEPPE_KHAGANATES: {
    civGroupId: 'A2_STEPPE_KHAGANATES',
    sectionCode: 'A2',
    civNameMn: 'Хүннү, Түрэг ба Тал нутгийн хаант улсууд',
    civNameEn: 'Steppe Khaganates (Xiongnu & Göktürk)',
    painterlyArchetypeKey: 'LAMELLAR_TARNISHED_GOLD',
    archetypeTextureKey: 'MONGOL_STEPPE',
    aiFrameImageUrl: framePainterlySteppeLamellarUrl,
    ornateGemFrameImageUrl: frameMongolSteppeGemUrl,
    patternNameMn: 'Хүннү Нар-Сар сүлд, Орхон-Енисей чулуун сийлбэр ба Бугын чулуун угалз',
    patternMotifsEn:
      'ancient Xiongnu Sun and Crescent Moon crest, Göktürk wolf head motifs, deer stone antlers and weathered Orkhon runic stone carvings',
    metalMaterialEn: 'weathered steppe bronze, dark iron lamellar and tarnished antique gold filigree',
    cornerGemNameMn: 'Оюу ба Цусан Гарнет (Inlaid Turquoise & Garnet)',
    cornerGemNameEn: 'small inlaid turquoise and muted blood garnet stones',
    gemColorHex: '#14B8A6',
    secondaryAccentHex: '#B45309',
    topCrestSymbolMn: 'Хүннү Наран-Саран & Хөх Чоно Сүлд',
    svgPatternType: 'ORKHON_RUNIC_HORN',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered steppe bronze and dark iron lamellar filigree, subtle Xiongnu Sun-Moon crest, deer stone scrolls and carved Orkhon runes, small inlaid turquoise and muted garnet stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  A3_TIMURID_LEGACY: {
    civGroupId: 'A3_TIMURID_LEGACY',
    sectionCode: 'A3',
    civNameMn: 'Тимурид ба Төв Азийн өв',
    civNameEn: 'Timurid Legacy',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'ISLAMIC_PERSIAN',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameIslamicPersianGemUrl,
    patternNameMn: 'Самаркандын Регистан оюу мозайк ба Сийлбэртэй Гуулин Ислими хээ',
    patternMotifsEn:
      'Samarkand Registan weathered turquoise mosaic tilework, Timurid three-ring tamga and engraved brass Islimi floral arabesque',
    metalMaterialEn: 'weathered engraved brass, dark wootz steel and aged turquoise glaze filigree',
    cornerGemNameMn: 'Самаркандын Номин Лапис ба Оюу (Lapis & Turquoise)',
    cornerGemNameEn: 'subtle inlaid lapis lazuli and turquoise stones',
    gemColorHex: '#0EA5E9',
    secondaryAccentHex: '#CA8A04',
    topCrestSymbolMn: 'Төмөрийн Гурван Цагирагт Тамга & Ислими Од',
    svgPatternType: 'TIMURID_ISLIMI',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered engraved brass and dark wootz steel filigree, subtle Samarkand Islimi arabesque and geometric mosaic motifs, inlaid lapis lazuli and turquoise stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  B1_HELLENIC_ALLIANCE: {
    civGroupId: 'B1_HELLENIC_ALLIANCE',
    sectionCode: 'B1',
    civNameMn: 'Грек болон Македоны холбоо',
    civNameEn: 'Hellenic Alliance',
    painterlyArchetypeKey: 'CARVED_BRONZE_STONE',
    archetypeTextureKey: 'GRECO_ROMAN',
    aiFrameImageUrl: framePainterlyWestBronzeUrl,
    ornateGemFrameImageUrl: frameGrecoRomanGemUrl,
    patternNameMn: 'Эртний Хүрэл Бамбай, Сийлбэртэй Гантиг Меандр ба Вергина Нар',
    patternMotifsEn:
      'classical Greek Key meander carved into Mediterranean limestone, Macedonian 16-ray Vergina Sun bronze emblem, Spartan hoplite shield rim and olive laurel leaves',
    metalMaterialEn: 'weathered antique Corinthian bronze and carved Mediterranean limestone filigree',
    cornerGemNameMn: 'Эгейн Гантиг ба Хүрэл Бамбай (Carved Stone & Lapis)',
    cornerGemNameEn: 'subtle weathered iron shield and muted sapphire accents',
    gemColorHex: '#60A5FA',
    secondaryAccentHex: '#C29B61',
    topCrestSymbolMn: 'Македоны Хүрэл Нар & Лаврын Титэм',
    svgPatternType: 'GREEK_MEANDER',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered antique Corinthian bronze and carved Mediterranean limestone filigree, subtle Greek Key meander, olive laurel wreath and hoplite shield motifs, muted crimson and ivory accents, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  B2_ROMAN_EMPIRE: {
    civGroupId: 'B2_ROMAN_EMPIRE',
    sectionCode: 'B2',
    civNameMn: 'Ромын Бүгд Найрамдах Улс ба Эзэнт гүрэн',
    civNameEn: 'Roman Empire',
    painterlyArchetypeKey: 'CARVED_BRONZE_STONE',
    archetypeTextureKey: 'GRECO_ROMAN',
    aiFrameImageUrl: framePainterlyWestBronzeUrl,
    ornateGemFrameImageUrl: frameGrecoRomanGemUrl,
    patternNameMn: 'Сийлбэртэй Хүрэл ба Гантиг Чулуу, Лаврын Титэм ба Легионы Бүргэд',
    patternMotifsEn:
      'subtle Roman laurel wreath, weathered legionary iron shield and Aquila eagle relief carved over Mediterranean limestone and antique bronze',
    metalMaterialEn: 'weathered antique bronze and carved Mediterranean limestone filigree',
    cornerGemNameMn: 'Хүрэл Бамбай ба Гүн Улаан Порфир (Bronze Shield & Crimson Porphyry)',
    cornerGemNameEn: 'muted crimson porphyry and ivory limestone accents',
    gemColorHex: '#DC2626',
    secondaryAccentHex: '#C29B61',
    topCrestSymbolMn: 'Ромын Легионы Төмөр Бамбай & Лаврын Титэм',
    svgPatternType: 'ROMAN_LAUREL_EAGLE',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered antique bronze and carved Mediterranean limestone filigree, subtle Roman laurel wreath and iron shield motifs, muted crimson and ivory accents, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  B3_EUROPEAN_KINGDOMS: {
    civGroupId: 'B3_EUROPEAN_KINGDOMS',
    sectionCode: 'B3',
    civNameMn: 'Европын хаант улсууд',
    civNameEn: 'European Kingdoms',
    painterlyArchetypeKey: 'CARVED_BRONZE_STONE',
    archetypeTextureKey: 'EUROPEAN_GOTHIC',
    aiFrameImageUrl: framePainterlyWestBronzeUrl,
    ornateGemFrameImageUrl: frameEuropeanGothicGemUrl,
    patternNameMn: 'Элэгдсэн Рыцарь Ган, Готик Чулуун Арк ба Хуучирсан Хүрэл Сараана',
    patternMotifsEn:
      'weathered medieval Gothic limestone arch tracery, tarnished bronze Fleur-de-lis crest, riveted chivalric iron plate trim and heraldic oak leaves',
    metalMaterialEn: 'weathered forged knightly steel, antique bronze and carved cathedral limestone filigree',
    cornerGemNameMn: 'Дундад Зууны Бамбай ба Гүн Сапфир (Heraldic Shield & Muted Sapphire)',
    cornerGemNameEn: 'subtle heraldic iron shields and muted royal sapphire stones',
    gemColorHex: '#3B82F6',
    secondaryAccentHex: '#C29B61',
    topCrestSymbolMn: 'Рыцарийн Төмөр Бамбай & Сараана Сүлд',
    svgPatternType: 'GOTHIC_FLEUR',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered medieval forged iron, antique bronze and carved gothic limestone filigree, subtle fleur-de-lis and heraldic shield motifs, muted crimson and sapphire accents, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  B4_VIKING_LEGACY: {
    civGroupId: 'B4_VIKING_LEGACY',
    sectionCode: 'B4',
    civNameMn: 'Викинг ба Норс дайчид',
    civNameEn: 'Viking Legacy',
    painterlyArchetypeKey: 'LAMELLAR_TARNISHED_GOLD',
    archetypeTextureKey: 'EUROPEAN_GOTHIC',
    aiFrameImageUrl: framePainterlySteppeLamellarUrl,
    ornateGemFrameImageUrl: frameEuropeanGothicGemUrl,
    patternNameMn: 'Давтмал Хар Төмөр, Урнес Луугийн Сийлбэр ба Эртний Футарк Рүн',
    patternMotifsEn:
      'Norse Viking Urnes style dragon serpent knotwork carved into dark bog iron and weathered oak, Odin Valknut and Elder Futhark runes',
    metalMaterialEn: 'weathered dark forged Norse iron and tarnished antique gold filigree',
    cornerGemNameMn: 'Умардын Хув ба Мөсөн Чулуу (Nordic Amber & Frost Stone)',
    cornerGemNameEn: 'small inlaid Baltic amber and muted frost blue stones',
    gemColorHex: '#38BDF8',
    secondaryAccentHex: '#B45309',
    topCrestSymbolMn: 'Норс Луугийн Сүлжээс & Валкнут',
    svgPatternType: 'VIKING_URNES_RUNE',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered dark forged Norse iron and tarnished antique bronze filigree, subtle Viking Urnes serpent knotwork and carved Futhark rune motifs, small inlaid amber stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  C1_ISLAMIC_CIVILIZATION: {
    civGroupId: 'C1_ISLAMIC_CIVILIZATION',
    sectionCode: 'C1',
    civNameMn: 'Араб, Исламын ертөнц ба Мамлюкууд',
    civNameEn: 'Islamic Civilization & Mamluks',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'ISLAMIC_PERSIAN',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameIslamicPersianGemUrl,
    patternNameMn: 'Арабеск Сийлбэртэй Гууль, Дамаск Ган ба Номин Лапис Шигтгээ',
    patternMotifsEn:
      'subtle Islamic geometric star lattice and Mamluk floral arabesque vines engraved into weathered brass and dark Damascus bronze',
    metalMaterialEn: 'weathered engraved brass and dark bronze arabesque geometric filigree',
    cornerGemNameMn: 'Маргад ба Номин Лапис (Inlaid Emerald & Lapis Lazuli)',
    cornerGemNameEn: 'subtle inlaid emerald and lapis lazuli stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#CA8A04',
    topCrestSymbolMn: 'Сийлбэртэй Гуулин Арабеск & Маргад Шигтгээ',
    svgPatternType: 'ISLAMIC_GIRIH_STAR',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered engraved brass and dark bronze arabesque geometric filigree, subtle inlaid emerald and lapis lazuli stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  C2_PERSIAN_EMPIRE: {
    civGroupId: 'C2_PERSIAN_EMPIRE',
    sectionCode: 'C2',
    civNameMn: 'Персийн эзэнт гүрнүүд',
    civNameEn: 'Persian Empire',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'ISLAMIC_PERSIAN',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameIslamicPersianGemUrl,
    patternNameMn: 'Персеполийн Чулуун Рельеф, Сийлбэртэй Гууль ба Номин Шигтгээ',
    patternMotifsEn:
      'Persepolis winged Faravahar relief, Achaemenid lotus rosettes and Persian arabesque scrolls in weathered brass and dark bronze',
    metalMaterialEn: 'weathered engraved Persian brass, dark bronze and glazed lapis stone filigree',
    cornerGemNameMn: 'Персийн Лапис ба Маргад (Lapis Lazuli & Emerald)',
    cornerGemNameEn: 'subtle inlaid lapis lazuli, turquoise and emerald stones',
    gemColorHex: '#059669',
    secondaryAccentHex: '#D97706',
    topCrestSymbolMn: 'Персеполийн Далавчит Сүлд & Лотос',
    svgPatternType: 'PERSIAN_FARAVAHAR',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered engraved Persian brass and dark bronze filigree, subtle Persepolis lotus and winged relief motifs, inlaid lapis lazuli and emerald stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  C3_OTTOMAN_EMPIRE: {
    civGroupId: 'C3_OTTOMAN_EMPIRE',
    sectionCode: 'C3',
    civNameMn: 'Османы эзэнт гүрэн',
    civNameEn: 'Ottoman Empire',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'ISLAMIC_PERSIAN',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameIslamicPersianGemUrl,
    patternNameMn: 'Османы Сийлбэртэй Гууль, Хар Болд ба Изник Алтанзул Хээ',
    patternMotifsEn:
      'Ottoman Imperial Rumî arabesque and Iznik tulip scrolls engraved into weathered brass and dark gunmetal bronze',
    metalMaterialEn: 'weathered Ottoman engraved brass and dark gunmetal bronze filigree',
    cornerGemNameMn: 'Бадмаараг ба Маргад Шигтгээ (Muted Ruby & Emerald)',
    cornerGemNameEn: 'subtle inlaid emerald, lapis and muted crimson ruby stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#E11D48',
    topCrestSymbolMn: 'Османы Гуулин Руми & Хавирган Сар',
    svgPatternType: 'OTTOMAN_TULIP_RUMI',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered Ottoman engraved brass and dark bronze Rumî arabesque filigree, subtle tulip scroll motifs, inlaid emerald and muted ruby stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D1_ANCIENT_EGYPT: {
    civGroupId: 'D1_ANCIENT_EGYPT',
    sectionCode: 'D1',
    civNameMn: 'Эртний Египет',
    civNameEn: 'Ancient Egyptian Kingdom',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'EGYPTIAN_ANCIENT',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameEgyptianGemUrl,
    patternNameMn: 'Элэгдсэн Алтан Хүрэл, Элсэн Чулуу, Скараб ба Номин Лапис Шигтгээ',
    patternMotifsEn:
      'weathered Ancient Egyptian winged scarab, Nile lotus pillars and Ankh reliefs in aged bronze, sandstone and lapis lazuli inlay',
    metalMaterialEn: 'weathered Egyptian antique gold-bronze, carved sandstone and lapis lazuli filigree',
    cornerGemNameMn: 'Лапис Лазули ба Оюу (Inlaid Lapis & Turquoise)',
    cornerGemNameEn: 'subtle inlaid lapis lazuli, carnelian and turquoise stones',
    gemColorHex: '#F59E0B',
    secondaryAccentHex: '#2563EB',
    topCrestSymbolMn: 'Эртний Хүрэл Скараб & Лотос Багана',
    svgPatternType: 'EGYPTIAN_SCARAB_ANKH',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered Egyptian antique bronze, tarnished gold and carved sandstone filigree, subtle winged scarab and lotus column motifs, inlaid lapis lazuli and carnelian stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D2_CHINESE_IMPERIAL: {
    civGroupId: 'D2_CHINESE_IMPERIAL',
    sectionCode: 'D2',
    civNameMn: 'Хятадын эзэнт гүрнүүд',
    civNameEn: 'Chinese Imperial Legacy',
    painterlyArchetypeKey: 'CRIMSON_LACQUER_GOLD',
    archetypeTextureKey: 'EAST_ASIAN_DRAGON',
    aiFrameImageUrl: framePainterlyEastLacquerUrl,
    ornateGemFrameImageUrl: frameEastAsianGemUrl,
    patternNameMn: 'Улаан Лакан Мод, Сийлбэртэй Хуучирсан Алтан Луу ба Ногоон Хаш',
    patternMotifsEn:
      'subtle carved imperial dragon and auspicious cloud scroll motifs over aged crimson lacquer wood and tarnished bronze',
    metalMaterialEn: 'aged crimson lacquer and tarnished gold filigree',
    cornerGemNameMn: 'Сийлбэртэй Ногоон Хаш (Small Inlaid Jade)',
    cornerGemNameEn: 'small inlaid green jade stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#DC2626',
    topCrestSymbolMn: 'Улаан Лакан Мод & Сийлбэртэй Алтан Луу',
    svgPatternType: 'CHINESE_DRAGON_CLOUD',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, aged crimson lacquer and tarnished gold filigree, subtle carved dragon and cloud scroll motifs, small inlaid jade stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D3_THREE_KINGDOMS: {
    civGroupId: 'D3_THREE_KINGDOMS',
    sectionCode: 'D3',
    civNameMn: 'Гурван улсын үе',
    civNameEn: 'Three Kingdoms',
    painterlyArchetypeKey: 'CRIMSON_LACQUER_GOLD',
    archetypeTextureKey: 'EAST_ASIAN_DRAGON',
    aiFrameImageUrl: framePainterlyEastLacquerUrl,
    ornateGemFrameImageUrl: frameEastAsianGemUrl,
    patternNameMn: 'Хань Гүрний Улаан Лак, Хүрэл Аянгат Хээ (Leiwen) ба Алтан Луу',
    patternMotifsEn:
      'Han Dynasty archaic bronze Leiwen thunder meander, twin dragons and Bagua octagon reliefs over aged crimson lacquer',
    metalMaterialEn: 'aged Han Dynasty crimson lacquer, dark archaic bronze and tarnished gold filigree',
    cornerGemNameMn: 'Эртний Селадон Хаш (Inlaid Celadon Jade)',
    cornerGemNameEn: 'small inlaid celadon green jade stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#B91C1C',
    topCrestSymbolMn: 'Хань Гүрний Хос Луу & Хаш Шигтгээ',
    svgPatternType: 'THREE_KINGDOMS_BAGUA',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, aged Han Dynasty crimson lacquer, dark archaic bronze and tarnished gold filigree, subtle carved dragon, cloud scroll and Leiwen meander motifs, small inlaid jade stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D4_JAPANESE_SENGOKU: {
    civGroupId: 'D4_JAPANESE_SENGOKU',
    sectionCode: 'D4',
    civNameMn: 'Японы самурай болон Сэнгокү үе',
    civNameEn: 'Japanese Sengoku',
    painterlyArchetypeKey: 'CRIMSON_LACQUER_GOLD',
    archetypeTextureKey: 'EAST_ASIAN_DRAGON',
    aiFrameImageUrl: framePainterlyEastLacquerUrl,
    ornateGemFrameImageUrl: frameEastAsianGemUrl,
    patternNameMn: 'Уруши Улаан-Хар Лак, Хуучирсан Алтан Луу/Клан Мон ба Цүба Төмөр',
    patternMotifsEn:
      'Sengoku samurai aged crimson and black Urushi lacquer wood, tarnished gold Maki-e dragon and wave scrolls, and forged iron katana tsuba guards',
    metalMaterialEn: 'aged crimson Urushi lacquer, dark tamahagane iron and tarnished gold filigree',
    cornerGemNameMn: 'Хаш ба Хар Сувд (Inlaid Jade & Dark Pearl)',
    cornerGemNameEn: 'small inlaid jade and muted crimson garnet stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#E11D48',
    topCrestSymbolMn: 'Сэнгокү Уруши Лак & Алтан Сийлбэр',
    svgPatternType: 'JAPANESE_SEIGAIHA_MON',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, aged samurai crimson Urushi lacquer, dark iron tsuba and tarnished gold filigree, subtle carved dragon, wave and cloud scroll motifs, small inlaid jade stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D5_KOREAN_KINGDOMS: {
    civGroupId: 'D5_KOREAN_KINGDOMS',
    sectionCode: 'D5',
    civNameMn: 'Солонгосын хаант улсууд',
    civNameEn: 'Korean Kingdoms',
    painterlyArchetypeKey: 'CRIMSON_LACQUER_GOLD',
    archetypeTextureKey: 'EAST_ASIAN_DRAGON',
    aiFrameImageUrl: framePainterlyEastLacquerUrl,
    ornateGemFrameImageUrl: frameEastAsianGemUrl,
    patternNameMn: 'Чусон Улаан Лакан Мод, Хүрэл Луу ба Селадон Хаш Шигтгээ',
    patternMotifsEn:
      'Joseon turtle ship bronze dragon head relief, traditional Dancheong wooden lattice and cloud scrolls',
    metalMaterialEn: 'aged crimson lacquer wood, dark iron armor and tarnished gold filigree',
    cornerGemNameMn: 'Кёнгжү Селадон Хаш (Inlaid Celadon Jade)',
    cornerGemNameEn: 'small inlaid celadon jade stones',
    gemColorHex: '#34D399',
    secondaryAccentHex: '#DC2626',
    topCrestSymbolMn: 'Яст Мэлхий Хөлгийн Хүрэл Луу & Хаш',
    svgPatternType: 'KOREAN_DANCHEONG',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, aged Joseon crimson lacquer wood, dark iron and tarnished gold filigree, subtle turtle ship dragon and lotus lattice motifs, small inlaid celadon jade stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D6_VIETNAMESE_RESISTANCE: {
    civGroupId: 'D6_VIETNAMESE_RESISTANCE',
    sectionCode: 'D6',
    civNameMn: 'Вьетнамын эсэргүүцэл',
    civNameEn: 'Vietnamese Resistance',
    painterlyArchetypeKey: 'CRIMSON_LACQUER_GOLD',
    archetypeTextureKey: 'EAST_ASIAN_DRAGON',
    aiFrameImageUrl: framePainterlyEastLacquerUrl,
    ornateGemFrameImageUrl: frameEastAsianGemUrl,
    patternNameMn: 'Донгшон Эртний Хүрэл Хэнгэрэг, Улаан Лак ба Хаш Шигтгээ',
    patternMotifsEn:
      'weathered Dong Son bronze drum sunburst engravings, Lac bird reliefs and aged crimson lacquer',
    metalMaterialEn: 'weathered antique Dong Son bronze, aged crimson lacquer and tarnished gold filigree',
    cornerGemNameMn: 'Ногоон Хаш (Small Inlaid Jade)',
    cornerGemNameEn: 'small inlaid green jade stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#D97706',
    topCrestSymbolMn: 'Донгшон Хүрэл Нар & Лак Шувуу',
    svgPatternType: 'VIETNAMESE_DONGSON',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered Dong Son bronze, aged crimson lacquer and tarnished gold filigree, subtle sunburst drum and Lac bird motifs, small inlaid jade stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  D7_INDIAN_EMPIRES: {
    civGroupId: 'D7_INDIAN_EMPIRES',
    sectionCode: 'D7',
    civNameMn: 'Энэтхэгийн эзэнт гүрнүүд',
    civNameEn: 'Indian Empires',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'ISLAMIC_PERSIAN',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameIslamicPersianGemUrl,
    patternNameMn: 'Сийлбэртэй Гууль, Вүүтц Ган, Ашока Чакра ба Эрдэнийн Шигтгээ',
    patternMotifsEn:
      'Mauryan Ashoka Chakra wheel, carved sandstone temple lotus arches and engraved brass elephant reliefs',
    metalMaterialEn: 'weathered Indian engraved brass, dark wootz steel and carved red sandstone filigree',
    cornerGemNameMn: 'Маргад ба Номин (Inlaid Emerald & Lapis)',
    cornerGemNameEn: 'subtle inlaid emerald, ruby and lapis stones',
    gemColorHex: '#10B981',
    secondaryAccentHex: '#D97706',
    topCrestSymbolMn: 'Ашокагийн Гуулин Хүрд & Лотос Арк',
    svgPatternType: 'INDIAN_CHAKRA_LOTUS',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered Indian engraved brass, dark wootz steel and carved sandstone filigree, subtle Ashoka wheel and lotus arch motifs, inlaid emerald and lapis stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  E1_AFRICAN_KINGDOMS: {
    civGroupId: 'E1_AFRICAN_KINGDOMS',
    sectionCode: 'E1',
    civNameMn: 'Африкийн хаант улсууд',
    civNameEn: 'African Kingdoms',
    painterlyArchetypeKey: 'ENGRAVED_BRASS_LAPIS',
    archetypeTextureKey: 'EGYPTIAN_ANCIENT',
    aiFrameImageUrl: framePainterlyDesertBrassUrl,
    ornateGemFrameImageUrl: frameEgyptianGemUrl,
    patternNameMn: 'Малигийн Давтмал Хүрэл-Алт, Хар Мод ба Геометр Шеврон Сийлбэр',
    patternMotifsEn:
      'West African Mali hammered gold-bronze chevron geometry, carved ebony wood and royal shield motifs',
    metalMaterialEn: 'weathered Mali hammered bronze-gold and carved dark ebony filigree',
    cornerGemNameMn: 'Хув ба Маргад (Inlaid Amber & Emerald)',
    cornerGemNameEn: 'subtle inlaid amber and emerald stones',
    gemColorHex: '#F59E0B',
    secondaryAccentHex: '#10B981',
    topCrestSymbolMn: 'Малигийн Давтмал Алтан Шеврон & Бамбай',
    svgPatternType: 'AFRICAN_CHEVRON_GOLD',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered African hammered bronze-gold and dark ebony wood filigree, subtle geometric chevron and shield motifs, small inlaid amber stones, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
  E2_AMERICAN_INDEPENDENCE: {
    civGroupId: 'E2_AMERICAN_INDEPENDENCE',
    sectionCode: 'E2',
    civNameMn: 'Америкийн эрх чөлөөний хөдөлгөөн',
    civNameEn: 'American Independence',
    painterlyArchetypeKey: 'CARVED_BRONZE_STONE',
    archetypeTextureKey: 'EUROPEAN_GOTHIC',
    aiFrameImageUrl: framePainterlyWestBronzeUrl,
    ornateGemFrameImageUrl: frameEuropeanGothicGemUrl,
    patternNameMn: 'Элэгдсэн Хүрэл, Чулуун Багана, Бүргэд ба Лаврын Навч',
    patternMotifsEn:
      'weathered bronze eagle relief, classical limestone scrollwork and laurel wreaths',
    metalMaterialEn: 'weathered antique bronze, dark gunmetal iron and carved limestone filigree',
    cornerGemNameMn: 'Төмөр Бамбай ба Гантиг (Iron Shield & Limestone)',
    cornerGemNameEn: 'muted crimson and ivory stone accents',
    gemColorHex: '#3B82F6',
    secondaryAccentHex: '#C29B61',
    topCrestSymbolMn: 'Хүрэл Бүргэд & Чулуун Лаврын Титэм',
    svgPatternType: 'AMERICAN_STARS_FEATHER',
    masterFramePromptEn:
      'Mobile game trading card frame border only, polished painterly semi-realistic style, weathered antique bronze, dark iron and carved limestone filigree, subtle eagle crest and laurel wreath motifs, muted crimson and ivory accents, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background',
  },
};

export interface HeroCulturalFrameRecord {
  index: number; // 1..180
  bibleCode: string; // HC_001..CAND_140
  heroNameMn: string;
  heroNameEn: string;
  rarity: string;
  rarityBracket: RarityMaterialBracket;
  rarityMaterialSpec: RarityMaterialTierSpec;
  civSpec: CivilizationFrameSpec;
  painterlyArchetype: Painterly4ArchetypeSpec;
  heroSpecificMotifEn: string;
  heroSpecificFramePromptEn: string;
}

function buildHeroSpecificMotifEn(hero: Unified180HeroRecord, civSpec: CivilizationFrameSpec): string {
  const n = hero.nameEn.toLowerCase();
  if (n.includes('scipio')) {
    return 'Roman Republican laurel wreath, weathered lorica bronze relief and Zama legionary shield motifs';
  }
  if (n.includes('genghis')) {
    return 'Nine White Banner horsehair standard, weathered dark iron lamellar plates and tarnished gold Ulzii eternal knot';
  }
  if (n.includes('kublai')) {
    return 'Yuan Dynasty imperial dragon relief intertwined with tarnished gold Mongolian Ulzii knot and Golden Gerege tablet';
  }
  if (n.includes('subutai') || n.includes('jebe') || n.includes('boorchu') || n.includes('muqali')) {
    return 'Mongol riveted dark iron lamellar armor plates, composite war bow and tarnished gold Tumen Nasan meander';
  }
  if (n.includes('attila') || n.includes('modu') || n.includes('bilge') || n.includes('kultegin')) {
    return 'Steppe Khaganate Sun-Moon bronze emblem, wolf head scrolls and carved Orkhon runic stone pillars';
  }
  if (n.includes('alexander') || n.includes('leonidas')) {
    return '16-ray Vergina Sun bronze relief, Spartan lambda shield rim and carved Mediterranean limestone Greek Key meander';
  }
  if (n.includes('caesar') || n.includes('augustus') || n.includes('trajan')) {
    return 'Roman Imperial Aquila eagle relief, triumphal bronze laurel wreaths and carved Mediterranean limestone columns';
  }
  if (n.includes('saladin') || n.includes('baibars') || n.includes('khalid')) {
    return 'Ayyubid and Mamluk engraved brass 8-pointed Girih star lattice, Damascus steel scimitar scrolls and lapis inlay';
  }
  if (n.includes('timur') || n.includes('babur')) {
    return 'Samarkand weathered turquoise mosaic arches, Timurid three-ring tamga and engraved brass Islimi vines';
  }
  if (n.includes('mehmed') || n.includes('suleiman') || n.includes('osman')) {
    return 'Ottoman Sultanate engraved brass crescent crest, Iznik tulip scrollwork and dark bronze cannon motifs';
  }
  if (n.includes('nobunaga') || n.includes('musashi') || n.includes('ieyasu') || n.includes('hideyoshi') || n.includes('tomoe')) {
    return 'Japanese Sengoku aged crimson Urushi lacquer, forged iron katana tsuba guard and tarnished gold wave and dragon scrolls';
  }
  if (n.includes('qin shi') || n.includes('guan yu') || n.includes('zhuge') || n.includes('cao cao') || n.includes('sun tzu')) {
    return 'aged crimson lacquer wood, carved tarnished gold dragon crest, Bagua octagon trigrams and archaic bronze Leiwen meander';
  }
  if (n.includes('cleopatra') || n.includes('ramesses') || n.includes('thutmose') || n.includes('hatshepsut')) {
    return 'weathered Egyptian bronze winged scarab solar disc, carved sandstone lotus columns and inlaid lapis lazuli';
  }
  return civSpec.patternMotifsEn;
}

export const HERO_180_CULTURAL_FRAMES: HeroCulturalFrameRecord[] = UNIFIED_220_FULL_HERO_CARDS_DATABASE.map(
  (hero) => {
    const matchedSubGroup =
      HISTORICAL_SUBGROUPS_24.find(
        (sg) => sg.category === 'CIVILIZATION_19' && sg.cardIndices.includes(hero.index)
      ) ||
      (hero.factionCode === 'WESTERN_CONQUERORS'
        ? HISTORICAL_SUBGROUPS_24.find((sg) => sg.groupId === 'B2_ROMAN_EMPIRE')
        : hero.factionCode === 'DESERT_LIONS'
          ? HISTORICAL_SUBGROUPS_24.find((sg) => sg.groupId === 'C1_ISLAMIC_CIVILIZATION')
          : hero.factionCode === 'EASTERN_GENERALS'
            ? HISTORICAL_SUBGROUPS_24.find((sg) => sg.groupId === 'D2_CHINESE_IMPERIAL')
            : HISTORICAL_SUBGROUPS_24[0]) ||
      HISTORICAL_SUBGROUPS_24[0];

    const civSpec =
      CIVILIZATION_19_FRAME_SPECS[matchedSubGroup.groupId] ||
      CIVILIZATION_19_FRAME_SPECS.A1_MONGOL_EMPIRE;

    const painterlyArchetype = PAINTERLY_4_MATERIAL_FRAMES[civSpec.painterlyArchetypeKey];
    const rarityBracket = getRarityMaterialBracket(hero.rarity);
    const rarityMaterialSpec = RARITY_MATERIAL_TIER_SPECS[rarityBracket];
    const heroSpecificMotifEn = buildHeroSpecificMotifEn(hero, civSpec);

    const heroSpecificFramePromptEn = `Mobile game trading card frame border only, polished painterly semi-realistic style, ${civSpec.metalMaterialEn}, ${rarityMaterialSpec.promptFinishModifierEn}, featuring ${heroSpecificMotifEn} (${hero.nameEn} · ${civSpec.civNameEn}), ${civSpec.cornerGemNameEn}, empty solid black center, refined digital painting texture, not 3D render, not anime, vertical 2:3 ratio, symmetrical design, isolated on black background, no text`;

    return {
      index: hero.index,
      bibleCode: hero.bibleCode,
      heroNameMn: hero.nameMn,
      heroNameEn: hero.nameEn,
      rarity: hero.rarity,
      rarityBracket,
      rarityMaterialSpec,
      civSpec,
      painterlyArchetype,
      heroSpecificMotifEn,
      heroSpecificFramePromptEn,
    };
  }
);

export const HERO_CULTURAL_FRAME_BY_CODE: Record<string, HeroCulturalFrameRecord> =
  Object.fromEntries(HERO_180_CULTURAL_FRAMES.map((f) => [f.bibleCode, f]));
