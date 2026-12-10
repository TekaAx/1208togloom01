import { HEROES_MASTER_DATABASE, RarityTier } from './heroesMasterDatabase';
import { OFFICIAL_EXPANSION_HEROES_32_PLUS, MasterHeroFullRecord } from './expanded72HeroesSupplement';
import { BESPOKE_VOICE_ULTIMATE_PART1_SEEDS } from './bespokeVoiceUltimatePart1Data';
import { BESPOKE_VOICE_ULTIMATE_PART2_SEEDS } from './bespokeVoiceUltimatePart2Data';
import {
  RAW_PROMPT_BIBLE_180,
  CHATGPT_MASTER_PROMPT_V2,
  GEMINI_MASTER_PROMPT_V2,
  FULL_BODY_OUTPUT_SUFFIX_V2,
  HERO_PORTRAIT_OUTPUT_SUFFIX_V2,
  NEGATIVE_CONSTRAINTS_V2,
  PromptBibleRosterTier,
} from './promptBible180Database';
import { resolveHeroPortraitAssets } from '../utils/heroPortrait180Generator';

export interface Unified180HeroRecord extends MasterHeroFullRecord {
  bibleCode: string; // HC_001..HC_040, CAND_001..CAND_140
  bibleRosterTier: PromptBibleRosterTier; // CORE_40 | CANDIDATE_140
  sourceHistoricalStatusMn: string; // Бодит | Домог | Нэгж (нийлмэл цэргийн дүр) ...
  cultureOrCandidateNoteMn: string;
  visualSeedMn: string;
  designBriefEn: string;
  bespokeSvgPortraitUrl: string;
  factionPaintedPortraitUrl: string;
  dedicatedAiPortraitUrl?: string;
  hasDedicatedAiPainting: boolean;
}

const existingPool = [
  ...HEROES_MASTER_DATABASE.filter((h) => h.rosterCategory === 'CORE_40'),
  ...OFFICIAL_EXPANSION_HEROES_32_PLUS,
];

function splitClasses(roleClassMn: string): { primary: string; secondary: string } {
  const parts = roleClassMn.split('/').map((s) => s.trim());
  return {
    primary: parts[0] || 'Жанжин',
    secondary: parts[1] || parts[0] || 'Дайчин',
  };
}

function computeStatsForHero(rarity: RarityTier, roleClassMn: string, index: number) {
  const rarityMult: Record<RarityTier, number> = {
    SS: 1.36,
    S: 1.22,
    A: 1.08,
    B: 0.94,
    C: 0.84,
    D: 0.75,
  };
  const m = rarityMult[rarity] || 1.0;
  const roleLower = roleClassMn.toLowerCase();
  const isTank = roleLower.includes('танк') || roleLower.includes('бамбай') || roleLower.includes('хүнд');
  const isDps = roleLower.includes('харваач') || roleLower.includes('алуурчин') || roleLower.includes('илдчин');
  const isCav = roleLower.includes('морьт') || roleLower.includes('хүлэг');

  const baseHp = isTank ? 16200 : isCav ? 14800 : 13600;
  const baseAtk = isDps ? 2180 : isCav ? 2050 : 1890;
  const baseDef = isTank ? 1520 : 1240;
  const baseSpd = isCav ? 148 : isDps ? 142 : 128;
  const critPct = rarity === 'SS' ? 28 : rarity === 'S' ? 24 : rarity === 'A' ? 20 : 15;

  const jitter = (index * 17) % 190;
  return {
    hp: Math.round((baseHp + jitter * 12) * m),
    atk: Math.round((baseAtk + jitter * 2) * m),
    def: Math.round((baseDef + jitter) * m),
    spd: Math.round(baseSpd + (index % 14)),
    critPct,
  };
}

function getSynergyForHero(nameMn: string, factionNameMn: string): string {
  if (nameMn.includes('Чингис'))
    return 'Сүбээдэй («Их Аян Дайны Тактик»), Зэв («Монголын Харваачид»), Боорчи («Андын Тангараг»)';
  if (nameMn.includes('Хубилай'))
    return 'Чингис хаан + Баян жанжин («Их Юанийн Манлайлал» · Бүх холбоотны ATK +20%, DEF +15%)';
  if (nameMn.includes('Сүбээдэй'))
    return 'Чингис хаан («Их Аян Дайны Тактик» · Морьт цэргийн ATK +22%), Зэв («Төмөр Тэрэгний Хошуу»)';
  if (nameMn.includes('Зэв'))
    return 'Чингис хаан («Монголын Харваачид» · Archer CRIT +25%)';
  if (nameMn.includes('Боорчи') || nameMn.includes('Мухулай'))
    return 'Чингис хаан («Есөн Өрлөгийн Тангараг» · Бамбай ба DEF +20%)';
  if (nameMn.includes('Александр'))
    return 'Ганнибал Барка («Эртний Их Жанжид» · Commander ATK +20%)';
  if (nameMn.includes('Цезарь') || nameMn.includes('Сципион'))
    return 'Цезарь + Сципион («Ромын Легион» · Tank DEF +28%)';
  if (nameMn.includes('Саладин') || nameMn.includes('Бейбарс'))
    return 'Саладин + Бейбарс («Аюубид ба Мамлюкийн Хана» · Cavalry ATK +24%)';
  if (nameMn.includes('Төмөр') || nameMn.includes('Бабур'))
    return 'Доголон Төмөр + Бабур («Төмөрийн Удмын Довтолгоо» · CRIT DMG +30%)';
  if (nameMn.includes('Сүн Цзы') || nameMn.includes('Жугэ Лян') || nameMn.includes('Сыма И'))
    return 'Сүн Цзы + Жугэ Лян («Дорнын Стратегичид» · Дайсны SPD -20%)';
  if (nameMn.includes('Нобунага') || nameMn.includes('Хидэёши') || nameMn.includes('Токугава'))
    return 'Нобунага + Хидэёши + Иэясү («Сэнгокүгийн Гурван Их Нэгтгэгч» · ATK +25%)';
  if (nameMn.includes('Мусаши') || nameMn.includes('Гуань Юй') || nameMn.includes('Томоэ'))
    return 'Мусаши + Гуань Юй («Домогт Зэвсгийн Эзэд» · Warrior CRIT +28%)';
  return `${factionNameMn} бүлгийн 3+ дүр ороход Faction Aura (+15% ATK, +15% HP) идэвхжинэ.`;
}

export const UNIFIED_180_HEROES_DATABASE: Unified180HeroRecord[] = RAW_PROMPT_BIBLE_180.map((entry) => {
  // Match core 40 by index (1..40) or candidate by exact normalized Mongolian/English name
  const matchedExisting =
    entry.index <= 40
      ? existingPool.find((h) => h.index === entry.index)
      : existingPool.find(
          (h) =>
            h.nameEn.toLowerCase() === entry.nameEn.toLowerCase() ||
            h.nameMn.toLowerCase() === entry.nameMn.toLowerCase()
        );

  const bespokeSeed =
    BESPOKE_VOICE_ULTIMATE_PART1_SEEDS[entry.index] ||
    BESPOKE_VOICE_ULTIMATE_PART2_SEEDS[entry.index];

  const cls = splitClasses(entry.roleClassMn);
  const stats = matchedExisting?.baseStats || computeStatsForHero(entry.rarity, entry.roleClassMn, entry.index);

  const roleLower = entry.roleClassMn.toLowerCase();
  const gridRowHintMn =
    matchedExisting?.gridRowHintMn ||
    (roleLower.includes('танк') || roleLower.includes('бамбай') || roleLower.includes('жад')
      ? '1-р эгнээ (Frontline Vanguard)'
      : roleLower.includes('харваач') || roleLower.includes('эмч') || roleLower.includes('стратегич') || roleLower.includes('буу')
      ? '3-р эгнээ (Backline Support / Ranged)'
      : '2-р эгнээ (Midline Tactical)');

  const portraitAssets = resolveHeroPortraitAssets({
    bibleCode: entry.bibleCode,
    nameMn: entry.nameMn,
    nameEn: entry.nameEn,
    factionCode: entry.factionCode,
    rarity: entry.rarity,
    roleClassMn: entry.roleClassMn,
    designBriefEn: entry.designBriefEn,
  });

  const aiPromptMn =
    entry.visualSeedMn ||
    matchedExisting?.aiPromptMn ||
    `${entry.nameMn} (${entry.nameEn}, ${entry.historicalPeriod}) · ${entry.roleClassMn}. ${entry.shortHistoryMn}`;

  return {
    index: entry.index,
    heroCode: entry.bibleCode,
    bibleCode: entry.bibleCode,
    bibleRosterTier: 'CORE_40',
    rosterCategory: 'CORE_40',
    nameMn: entry.nameMn,
    nameEn: entry.nameEn,
    factionCode: entry.factionCode,
    factionNameMn: entry.factionNameMn,
    rarity: entry.rarity,
    roleClassMn: entry.roleClassMn,
    eraNameMn: entry.eraNameMn,
    historicalPeriod: entry.historicalPeriod,
    gridRowHintMn,
    baseStats: stats,
    shortHistoryMn: entry.shortHistoryMn || matchedExisting?.shortHistoryMn || '',
    basicSkillMn:
      matchedExisting?.basicSkillMn ||
      `${entry.nameMn}-ийн Үндсэн Цохилт (115% ATK, ${entry.roleClassMn})`,
    activeSkillMn: `${entry.nameMn}-ийн Тактикийн Маневр: 165% ATK хохирол өгч, ${entry.roleClassMn} үүргийн дагуу багийн эгнээг дэмжинэ (Cooldown: 2 ээлж).`,
    ultimateSkillNameMn:
      bespokeSeed?.ultimateNameMn ||
      matchedExisting?.ultimateSkillNameMn ||
      `${entry.nameMn}-ийн Түүхэн Сүр Хүч`,
    ultimateSkillDescMn:
      (bespokeSeed
        ? `${bespokeSeed.ultimateNameMn}: Дайсанд ${bespokeSeed.perTargetCoeffPct}% ATK хохирол өгч, ${bespokeSeed.secondaryEffectMn}`
        : undefined) ||
      matchedExisting?.ultimateSkillDescMn ||
      `${entry.eraNameMn} үеийн тактикаар дайсны эгнээнд 240% ATK хохирол учруулж, холбоотнуудын ATK ба DEF-ийг 2 ээлжийн турш +20% нэмэгдүүлнэ.`,
    passiveSkillMn:
      matchedExisting?.passiveSkillMn ||
      `${entry.cultureOrCandidateNoteMn || entry.factionNameMn}-ийн Уламжлал: Өөрийн ${cls.primary} үзүүлэлтийг +16% өсгөж, эхний ээлжинд хамгаалалтын бамбай үүсгэнэ.`,
    leaderSkillMn:
      entry.rarity === 'SS' || entry.rarity === 'S'
        ? `${entry.factionNameMn}-ийн Манлайлал: Багт ижил бүлгийн 2+ дүр байвал бүх холбоотны ATK +18%, HP +15%, SPD +10%.`
        : `${entry.roleClassMn} Бэлэн Байдал: Ижил ангиллын дүрүүдийн үндсэн үзүүлэлт +12%.`,
    targetPatternMn: matchedExisting?.targetPatternMn || 'Area / Tactical Formation',
    aiPromptMn,
    primaryClassEn: cls.primary,
    secondaryClassEn: cls.secondary,
    historicalStatus: entry.historicalStatus,
    historicalStatusMn: entry.sourceHistoricalStatusMn,
    sourceHistoricalStatusMn: entry.sourceHistoricalStatusMn,
    cultureOrCandidateNoteMn: entry.cultureOrCandidateNoteMn,
    visualSeedMn: entry.visualSeedMn,
    designBriefEn: entry.designBriefEn,
    synergyPartnersMn: getSynergyForHero(entry.nameMn, entry.factionNameMn),
    campaignRegionMn:
      entry.factionCode === 'STEPPE_LORDS'
        ? 'Монголын тал нутаг, Хархорум ба Төв Ази'
        : entry.factionCode === 'WESTERN_CONQUERORS'
        ? 'Ром, Грек, Галли ба Баруун Европ'
        : entry.factionCode === 'DESERT_LIONS'
        ? 'Иерусалим, Кадеш, Самарканд ба Персеполь'
        : 'Сэнгокү Япон, Цагаан хэрэм ба Улаан хад',
    bossOpponentMn:
      entry.factionCode === 'STEPPE_LORDS'
        ? 'Жамуха / Хорезмын Мухаммед II'
        : entry.factionCode === 'WESTERN_CONQUERORS'
        ? 'Ксеркс I / Сципион / Ганнибал'
        : entry.factionCode === 'DESERT_LIONS'
        ? 'Саладин / Ричард / Доголон Төмөр'
        : 'Цинь Ши Хуанди / Такэда Шингэн',
    triviaMn: `${entry.nameMn} (${entry.historicalPeriod}) · ${entry.shortHistoryMn}`,
    weaponArmorMn: `${entry.roleClassMn}-ийн түүхэн зэвсэг, ${entry.eraNameMn} үеийн хуяг дуулга.`,
    bespokeSvgPortraitUrl: portraitAssets.bespokeSvgUrl,
    factionPaintedPortraitUrl: portraitAssets.factionPaintedRefUrl,
    dedicatedAiPortraitUrl: portraitAssets.dedicatedAiPortraitUrl,
    hasDedicatedAiPainting: portraitAssets.hasDedicatedAiPainting,
  };
});

// Alias for backward compatibility with existing components
export const UNIFIED_80_HEROES_DATABASE = UNIFIED_180_HEROES_DATABASE;

/**
 * Builds the exact Version 2.0 Art Prompt Bible prompt for any of the 180 characters:
 * [Platform Master Prompt (ChatGPT v2.0 or Gemini v2.0)]
 * + [CHARACTER-SPECIFIC DESIGN BRIEF]
 * + [SHOT TYPE SUFFIX (Full Body Reference A OR Hero Portrait Reference B)]
 * + [NEGATIVE CONSTRAINTS]
 */
export function buildPromptBibleV2FullPrompt(
  hero: Unified180HeroRecord,
  platform: 'chatgpt' | 'gemini' = 'chatgpt',
  shotType: 'full_body' | 'portrait' = 'portrait',
  frameMode: 'FRAME_OFF' | 'FRAME_ON' = 'FRAME_OFF'
): string {
  const master = platform === 'chatgpt' ? CHATGPT_MASTER_PROMPT_V2 : GEMINI_MASTER_PROMPT_V2;
  const suffix = shotType === 'full_body' ? FULL_BODY_OUTPUT_SUFFIX_V2 : HERO_PORTRAIT_OUTPUT_SUFFIX_V2;
  const frameOverride =
    frameMode === 'FRAME_ON'
      ? '\n\nFRAME MODE OVERRIDE · FRAME ON: Include an ornate historical RPG collectible card border matching the faction and rarity rank (' +
        hero.rarity +
        '), with space for the character title "' +
        hero.nameMn +
        '".'
      : '\n\nFRAME MODE · FRAME OFF (Default): Clean character illustration only. Do NOT render any card frame, border, text, rank letters, stars, or UI overlays.';

  return [
    `=== [1] ${platform === 'chatgpt' ? 'CHATGPT MASTER PROMPT (v2.0)' : 'GEMINI MASTER PROMPT (v2.0)'} ===`,
    master,
    '',
    `=== [2] CHARACTER-SPECIFIC DESIGN BRIEF (${hero.bibleCode} · ${hero.nameMn} / ${hero.nameEn}) ===`,
    hero.designBriefEn,
    '',
    `=== [3] ${shotType === 'full_body' ? 'FULL BODY OUTPUT SUFFIX (Reference A)' : 'HERO PORTRAIT OUTPUT SUFFIX (Reference B)'} ===`,
    suffix + frameOverride,
    '',
    `=== [4] NEGATIVE CONSTRAINTS ===`,
    NEGATIVE_CONSTRAINTS_V2,
  ].join('\n');
}
