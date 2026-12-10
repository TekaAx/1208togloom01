import rawExpansionJson from './hcExpansion40HeroesV8.json';
import { FactionGroupCode, RarityTier } from './heroesMasterDatabase';
import { Unified180HeroRecord } from './unifiedCharacterDatabase';
import { CombatClassId9, PreferredLaneType, PreferredRowType } from './combatClassSystemV7Data';
import type { HeroCombatClassAssignmentV7 } from './heroClassAssignments180V7';
import { BALANCE_EXPANSION_40_PORTRAITS } from '../utils/heroPortrait180Generator';

export interface BalanceExpansionV8HeroSpec {
  card_id: string;
  roster_no: number;
  source_record_id: string;
  roster_segment: 'expansion_40_balance_wave';
  roster_approval_status: string;
  name_mn: string;
  name_en: string;
  historical_status_mn: string;
  historical_era_mn: string;
  faction_id: 'steppe_lords' | 'western_conquerors' | 'desert_lions' | 'eastern_generals';
  faction_name_mn: string;
  source_rarity: RarityTier;
  design_rarity: RarityTier;
  primary_class_id: CombatClassId9;
  primary_class_name_mn: string;
  primary_class_name_en: string;
  class_icon_asset: string;
  badge_color_hex: string;
  preferred_lane: PreferredLaneType;
  preferred_row: PreferredRowType;
  terrain_primary: string;
  terrain_secondary: string;
  specialization_tags: string[];
  cultural_historical_motif_mn: string;
  stats_lv1_1star: {
    hp: number;
    atk: number;
    def: number;
    spd: number;
    crit_rate_pct: number;
    crit_dmg_pct: number;
    effect_hit_pct: number;
    effect_res_pct: number;
    starting_rage: number;
    max_rage: number;
  };
  stats_lv100_5star_projected: {
    hp: number;
    atk: number;
    def: number;
    spd: number;
  };
  stat_budget_100pt: {
    hp: number;
    atk: number;
    def: number;
    spd: number;
    util: number;
  };
  voice: {
    voice_line_mn: string;
    voice_line_type: string;
    historical_fact_claim: boolean;
    original_quote_or_basis: string;
    historical_source: string;
    delivery_direction_mn: string;
  };
  skills: {
    basic_attack: {
      skill_id: string;
      name_mn: string;
      target_pattern: string;
      damage_pct_atk: number;
      rage_gain: number;
      effect_mn: string;
    };
    active_skill: {
      skill_id: string;
      name_mn: string;
      cooldown_turns: number;
      target_pattern: string;
      damage_pct_atk: number;
      rage_gain: number;
      effect_mn: string;
    };
    passive_skill: {
      skill_id: string;
      name_mn: string;
      trigger: string;
      effect_mn: string;
    };
    ultimate: {
      ultimate_id: string;
      ultimate_name_mn: string;
      rage_cost: number;
      cooldown_turns: number;
      target_pattern: string;
      target_count_max: number;
      base_damage_pct_per_target: number;
      rarity_multiplier: number;
      final_primary_damage_pct: number;
      splash_damage_pct: number;
      secondary_effect: {
        effect_type: string;
        value_pct?: number;
        duration_turns?: number;
        chance_pct?: number;
        description_mn: string;
      };
      ultimate_description_mn: string;
      ultimate_animation_direction_mn: string;
      counterplay_mn: string;
    };
  };
}

export const HC_BALANCE_EXPANSION_40_V8_META = {
  schema_version: rawExpansionJson.schema_version,
  generated_date: rawExpansionJson.generated_date,
  game: rawExpansionJson.game,
  stat_calibration_formula: rawExpansionJson.stat_calibration_formula,
  overlap_check: rawExpansionJson.overlap_check,
  summary: rawExpansionJson.summary,
};

const CLASS_DEFAULT_META: Record<
  CombatClassId9,
  { name_en: string; lane: PreferredLaneType; row: PreferredRowType; color: string; budget: { hp: number; atk: number; def: number; spd: number; util: number } }
> = {
  guardian: { name_en: 'Guardian / Tank', lane: 'frontline', row: 'front', color: '#2F75B5', budget: { hp: 30, atk: 10, def: 35, spd: 10, util: 15 } },
  siege_artillery: { name_en: 'Siege / Artillery', lane: 'backline', row: 'back', color: '#B94742', budget: { hp: 15, atk: 30, def: 10, spd: 10, util: 35 } },
  archer: { name_en: 'Archer / Ranged', lane: 'backline', row: 'back', color: '#75A843', budget: { hp: 15, atk: 25, def: 10, spd: 20, util: 30 } },
  spear_phalanx: { name_en: 'Spear / Phalanx', lane: 'frontline', row: 'front', color: '#D88A2E', budget: { hp: 25, atk: 25, def: 20, spd: 10, util: 20 } },
  cavalry: { name_en: 'Cavalry / Charger', lane: 'front_flank', row: 'front', color: '#C49A3A', budget: { hp: 20, atk: 25, def: 15, spd: 25, util: 15 } },
  swordsman: { name_en: 'Swordsman / Melee', lane: 'frontline', row: 'front', color: '#C74343', budget: { hp: 20, atk: 30, def: 15, spd: 15, util: 20 } },
  assassin: { name_en: 'Assassin / Infiltrator', lane: 'backline_flank', row: 'back', color: '#525967', budget: { hp: 10, atk: 30, def: 5, spd: 30, util: 25 } },
  healer_support: { name_en: 'Healer / Support', lane: 'mid_backline', row: 'back', color: '#279B78', budget: { hp: 20, atk: 10, def: 15, spd: 15, util: 40 } },
  strategist: { name_en: 'Strategist / Tactician', lane: 'mid_backline', row: 'back', color: '#875DB7', budget: { hp: 15, atk: 20, def: 10, spd: 15, util: 40 } },
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function normalizeRawExpansionHero(raw: any): BalanceExpansionV8HeroSpec {
  const rosterNo: number = raw.roster_no;
  const expIdx = rosterNo - 220;
  const sourceRecordId: string =
    raw.source_record_id || `EXP_${String(expIdx).padStart(3, '0')}`;

  const factionId = (raw.faction_id || raw.faction?.faction_id || 'western_conquerors') as BalanceExpansionV8HeroSpec['faction_id'];
  const factionNameMn: string =
    raw.faction_name_mn || raw.faction?.name_mn || 'Өрнөдийн Байлдан Дагуулагчид';

  const primaryClassId = (raw.primary_class_id || raw.combat_class?.primary_class_id || 'swordsman') as CombatClassId9;
  const classMeta = CLASS_DEFAULT_META[primaryClassId] || CLASS_DEFAULT_META.swordsman;

  const primaryClassNameMn: string =
    raw.primary_class_name_mn || raw.combat_class?.primary_class_name_mn || 'Илдчин / Дайчин';
  const primaryClassNameEn: string = raw.primary_class_name_en || classMeta.name_en;
  const classIconAsset: string =
    raw.class_icon_asset || raw.combat_class?.class_icon_asset || 'Assets/Addressables/UI/ClassIcons/class_swordsman_blades.png';
  const badgeColorHex: string =
    raw.badge_color_hex || raw.combat_class?.class_badge_color_hex || classMeta.color;
  const preferredLane: PreferredLaneType =
    (raw.preferred_lane as PreferredLaneType) || classMeta.lane;
  const preferredRow: PreferredRowType =
    (raw.preferred_row || raw.combat_class?.preferred_row || classMeta.row) as PreferredRowType;

  const historicalStatusMn: string =
    raw.historical_status_mn ||
    (raw.identity?.historical_status === 'Бодит' ? 'Бодит түүхэн' : raw.identity?.historical_status) ||
    'Бодит түүхэн';
  const historicalEraMn: string =
    raw.historical_era_mn ||
    (raw.identity ? `${raw.identity.era_label} • ${raw.identity.civilization_tag}` : 'Түүхэн эрин');

  const rawUlt = raw.skills?.ultimate || {};
  const culturalMotifMn: string =
    raw.cultural_historical_motif_mn ||
    rawUlt.cultural_historical_motif_mn ||
    `${raw.name_mn} (${historicalEraMn})`;

  const hp = raw.stats_lv1_1star?.hp ?? raw.stats?.hp ?? 3000;
  const atk = raw.stats_lv1_1star?.atk ?? raw.stats?.atk ?? 450;
  const def = raw.stats_lv1_1star?.def ?? raw.stats?.def ?? 320;
  const spd = raw.stats_lv1_1star?.spd ?? raw.stats?.spd ?? 125;

  const secEff = rawUlt.secondary_effect || {};
  const secEffectDescMn: string =
    secEff.description_mn ||
    (secEff.type
      ? `${secEff.type} (${secEff.value ?? ''}${secEff.unit === 'percent' ? '%' : ''} • ${secEff.scope ?? ''})`
      : rawUlt.ultimate_description_mn || 'Тактикийн нэмэлт нөлөө');

  return {
    card_id: raw.card_id,
    roster_no: rosterNo,
    source_record_id: sourceRecordId,
    roster_segment: 'expansion_40_balance_wave',
    roster_approval_status: raw.roster_approval_status || raw.roster_status || 'proposed_balance_expansion_v8',
    name_mn: raw.name_mn,
    name_en: raw.name_en,
    historical_status_mn: historicalStatusMn,
    historical_era_mn: historicalEraMn,
    faction_id: factionId,
    faction_name_mn: factionNameMn,
    source_rarity: (raw.source_rarity || raw.rarity || 'A') as RarityTier,
    design_rarity: (raw.design_rarity || raw.rarity || 'A') as RarityTier,
    primary_class_id: primaryClassId,
    primary_class_name_mn: primaryClassNameMn,
    primary_class_name_en: primaryClassNameEn,
    class_icon_asset: classIconAsset,
    badge_color_hex: badgeColorHex,
    preferred_lane: preferredLane,
    preferred_row: preferredRow,
    terrain_primary: raw.terrain_primary || raw.identity?.region_tag || 'open_steppe',
    terrain_secondary: raw.terrain_secondary || raw.identity?.civilization_tag || 'fortress_city',
    specialization_tags: raw.specialization_tags || [primaryClassId, preferredLane, factionId],
    cultural_historical_motif_mn: culturalMotifMn,
    stats_lv1_1star: {
      hp,
      atk,
      def,
      spd,
      crit_rate_pct: raw.stats_lv1_1star?.crit_rate_pct ?? 18,
      crit_dmg_pct: raw.stats_lv1_1star?.crit_dmg_pct ?? 150,
      effect_hit_pct: raw.stats_lv1_1star?.effect_hit_pct ?? 15,
      effect_res_pct: raw.stats_lv1_1star?.effect_res_pct ?? 15,
      starting_rage: raw.stats_lv1_1star?.starting_rage ?? 30,
      max_rage: raw.stats_lv1_1star?.max_rage ?? 100,
    },
    stats_lv100_5star_projected: raw.stats_lv100_5star_projected || {
      hp: Math.round(hp * 5.2),
      atk: Math.round(atk * 5.2),
      def: Math.round(def * 5.2),
      spd: Math.round(spd * 1.15),
    },
    stat_budget_100pt: raw.stat_budget_100pt || classMeta.budget,
    voice: {
      voice_line_mn: raw.voice?.voice_line_mn || `${raw.name_mn} тулааны талбарт ирлээ!`,
      voice_line_type: raw.voice?.voice_line_type || 'historical_paraphrase',
      historical_fact_claim: Boolean(raw.voice?.historical_fact_claim),
      original_quote_or_basis: raw.voice?.original_quote_or_basis || culturalMotifMn,
      historical_source: raw.voice?.historical_source || historicalEraMn,
      delivery_direction_mn: raw.voice?.delivery_direction_mn || raw.voice?.voice_tone || 'Эрэмгий тушаалын өнгөөр',
    },
    skills: {
      basic_attack: raw.skills?.basic_attack || {
        skill_id: `${raw.card_id}_BASIC`,
        name_mn: `${raw.name_mn}-ийн Үндсэн Довтолгоо`,
        target_pattern: 'single_target',
        damage_pct_atk: 105,
        rage_gain: 20,
        effect_mn: `${primaryClassNameMn} үндсэн цохилт (105% ATK).`,
      },
      active_skill: raw.skills?.active_skill || {
        skill_id: `${raw.card_id}_ACTIVE`,
        name_mn: `${raw.name_mn}-ийн Тактикийн Маневр`,
        cooldown_turns: 2,
        target_pattern: 'single_target',
        damage_pct_atk: 155,
        rage_gain: 30,
        effect_mn: rawUlt.target_selection_rule_mn || `${primaryClassNameMn} идэвхтэй ур чадвар.`,
      },
      passive_skill: raw.skills?.passive_skill || {
        skill_id: `${raw.card_id}_PASSIVE`,
        name_mn: `${raw.name_mn}-ийн Өв Бодлого`,
        trigger: 'on_battle_start',
        effect_mn: culturalMotifMn,
      },
      ultimate: {
        ultimate_id: rawUlt.ultimate_id || `${raw.card_id}_ULT`,
        ultimate_name_mn: rawUlt.ultimate_name_mn || `${raw.name_mn}-ийн Дээд Ур Чадвар`,
        rage_cost: rawUlt.rage_cost ?? 100,
        cooldown_turns: rawUlt.cooldown_turns ?? 3,
        target_pattern: rawUlt.target_pattern || 'row_3',
        target_count_max: rawUlt.target_count_max ?? rawUlt.max_targets ?? 3,
        base_damage_pct_per_target: rawUlt.base_damage_pct_per_target ?? 150,
        rarity_multiplier: rawUlt.rarity_multiplier ?? 1.0,
        final_primary_damage_pct: rawUlt.final_primary_damage_pct ?? 150,
        splash_damage_pct: rawUlt.splash_damage_pct ?? rawUlt.final_secondary_damage_pct ?? 0,
        secondary_effect: {
          effect_type: secEff.effect_type || secEff.type || 'tactical_effect',
          value_pct: secEff.value_pct ?? secEff.value ?? 20,
          duration_turns: secEff.duration_turns ?? secEff.duration ?? 2,
          chance_pct: secEff.chance_pct ?? 100,
          description_mn: secEffectDescMn,
        },
        ultimate_description_mn: rawUlt.ultimate_description_mn || secEffectDescMn,
        ultimate_animation_direction_mn: rawUlt.ultimate_animation_direction_mn || culturalMotifMn,
        counterplay_mn: rawUlt.counterplay_mn || '9 бүлгийн сөрөг давуу тал (+25%) ашиглан сөрнө.',
      },
    },
  };
}

export const BALANCE_EXPANSION_40_HEROES_V8: BalanceExpansionV8HeroSpec[] =
  rawExpansionJson.heroes.map(normalizeRawExpansionHero);

const FACTION_ID_TO_CODE: Record<BalanceExpansionV8HeroSpec['faction_id'], FactionGroupCode> = {
  steppe_lords: 'STEPPE_LORDS',
  western_conquerors: 'WESTERN_CONQUERORS',
  desert_lions: 'DESERT_LIONS',
  eastern_generals: 'EASTERN_GENERALS',
};

const CLASS_CANONICAL_ICON_ASSET: Record<CombatClassId9, { asset: string; filename: string }> = {
  guardian: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_guardian_shield.png',
    filename: 'class_guardian_shield.png',
  },
  siege_artillery: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_siege_artillery_cannon.png',
    filename: 'class_siege_artillery_cannon.png',
  },
  archer: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_archer_bow.png',
    filename: 'class_archer_bow.png',
  },
  spear_phalanx: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_spear_phalanx.png',
    filename: 'class_spear_phalanx.png',
  },
  cavalry: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_cavalry_horse.png',
    filename: 'class_cavalry_horse.png',
  },
  swordsman: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_swordsman_blades.png',
    filename: 'class_swordsman_blades.png',
  },
  assassin: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_assassin_dagger.png',
    filename: 'class_assassin_dagger.png',
  },
  healer_support: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_healer_support_staff.png',
    filename: 'class_healer_support_staff.png',
  },
  strategist: {
    asset: 'Assets/Addressables/UI/ClassIcons/class_strategist_scroll.png',
    filename: 'class_strategist_scroll.png',
  },
};

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Generates a historically styled 2:3 SVG portrait for HC221..HC272
 * with period architecture/cultural motif background, class weapon silhouette, and faction palette.
 */
export function buildBalanceExpansionV8SvgPortrait(hero: BalanceExpansionV8HeroSpec): string {
  const factionPalettes: Record<
    BalanceExpansionV8HeroSpec['faction_id'],
    { bgTop: string; bgMid: string; bgBot: string; accent: string; glow: string }
  > = {
    steppe_lords: {
      bgTop: '#1c1408',
      bgMid: '#3b2810',
      bgBot: '#0f0b05',
      accent: '#f59e0b',
      glow: '#fbbf24',
    },
    western_conquerors: {
      bgTop: '#0c192c',
      bgMid: '#1e3a5f',
      bgBot: '#070d19',
      accent: '#3b82f6',
      glow: '#60a5fa',
    },
    desert_lions: {
      bgTop: '#071f18',
      bgMid: '#114232',
      bgBot: '#04120e',
      accent: '#10b981',
      glow: '#34d399',
    },
    eastern_generals: {
      bgTop: '#260b17',
      bgMid: '#4c162e',
      bgBot: '#13050b',
      accent: '#ec4899',
      glow: '#f472b6',
    },
  };

  const pal = factionPalettes[hero.faction_id];
  const classColor = hero.badge_color_hex || pal.accent;

  const classWeaponPath: Record<CombatClassId9, string> = {
    spear_phalanx: 'M200 110 L215 155 L204 160 L204 420 L196 420 L196 160 L185 155 Z',
    healer_support:
      'M196 140 L204 140 L204 400 L196 400 Z M170 190 C170 160 230 160 230 190 C230 215 170 215 170 240',
    assassin: 'M165 160 L205 250 L185 260 Z M235 160 L195 250 L215 260 Z',
    siege_artillery: 'M135 250 L265 210 L275 240 L145 280 Z M180 280 A30 30 0 1 0 240 280 A30 30 0 1 0 180 280',
    archer: 'M165 135 Q255 240 165 345 M165 135 L165 345 M140 240 L250 240',
    strategist: 'M150 175 L250 175 L240 315 L140 315 Z M165 205 L230 205 M165 235 L225 235 M165 265 L220 265',
    swordsman: 'M195 120 L205 120 L208 330 L192 330 Z M165 330 L235 330 L235 342 L165 342 Z',
    guardian: 'M145 155 L255 155 L255 255 C255 315 200 355 200 355 C200 355 145 315 145 255 Z',
    cavalry: 'M145 280 Q180 180 235 190 Q260 220 245 290 L155 290 Z',
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
    <defs>
      <linearGradient id="bg_${hero.card_id}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.bgTop}" />
        <stop offset="52%" stop-color="${pal.bgMid}" />
        <stop offset="100%" stop-color="${pal.bgBot}" />
      </linearGradient>
      <radialGradient id="aura_${hero.card_id}" cx="50%" cy="38%" r="48%">
        <stop offset="0%" stop-color="${classColor}" stop-opacity="0.48" />
        <stop offset="65%" stop-color="${pal.accent}" stop-opacity="0.16" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <rect width="400" height="600" fill="url(#bg_${hero.card_id})" />
    <circle cx="200" cy="230" r="185" fill="url(#aura_${hero.card_id})" />
    <!-- Cultural horizon & pillars -->
    <path d="M0 430 Q100 395 200 415 T400 400 L400 600 L0 600 Z" fill="#090d16" opacity="0.82" />
    <circle cx="200" cy="225" r="118" fill="none" stroke="${classColor}" stroke-width="2" stroke-dasharray="6 4" opacity="0.55" />
    <circle cx="200" cy="225" r="96" fill="none" stroke="${pal.glow}" stroke-width="1.2" opacity="0.35" />
    <!-- Class Weapon Emblem -->
    <path d="${classWeaponPath[hero.primary_class_id]}" fill="${classColor}" stroke="${pal.glow}" stroke-width="3" opacity="0.38" />
    <!-- Hero Silhouette Bust -->
    <circle cx="200" cy="195" r="42" fill="#1e293b" stroke="${pal.glow}" stroke-width="2.5" />
    <path d="M126 355 C128 272 272 272 274 355 Z" fill="#1e293b" stroke="${classColor}" stroke-width="2.5" />
    <!-- Top Badge -->
    <rect x="20" y="20" width="110" height="30" rx="6" fill="#0f172a" stroke="${classColor}" stroke-width="1.5" opacity="0.9" />
    <text x="75" y="40" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-weight="bold" font-size="14">${escapeXml(hero.card_id)} • ${escapeXml(hero.design_rarity)}</text>
    <!-- Era Pill -->
    <rect x="20" y="445" width="360" height="135" rx="12" fill="#090d16" stroke="${classColor}" stroke-width="1.5" opacity="0.92" />
    <text x="200" y="476" text-anchor="middle" fill="${pal.glow}" font-family="sans-serif" font-weight="bold" font-size="18">${escapeXml(hero.name_mn)}</text>
    <text x="200" y="498" text-anchor="middle" fill="#cbd5e1" font-family="sans-serif" font-size="13">${escapeXml(hero.name_en)}</text>
    <text x="200" y="522" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="12">${escapeXml(hero.primary_class_name_mn)} • ${escapeXml(hero.historical_era_mn)}</text>
    <text x="200" y="546" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="11">${escapeXml(hero.cultural_historical_motif_mn.slice(0, 56))}...</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Converts HC221..HC272 into Unified180HeroRecord so they seamlessly appear in the 272-card Master Spreadsheet & Gallery.
 */
export const BALANCE_EXPANSION_40_AS_UNIFIED_RECORDS: Unified180HeroRecord[] =
  BALANCE_EXPANSION_40_HEROES_V8.map((h): Unified180HeroRecord => {
    const svgPortraitUrl = buildBalanceExpansionV8SvgPortrait(h);
    const dedicatedAiPortrait = BALANCE_EXPANSION_40_PORTRAITS[h.card_id];
    const primaryPortraitUrl = dedicatedAiPortrait || svgPortraitUrl;
    const factionCode = FACTION_ID_TO_CODE[h.faction_id];
    const rowHint =
      h.preferred_row === 'front'
        ? '1-р эгнээ (Frontline Vanguard)'
        : h.preferred_lane === 'mid_backline'
        ? '2-р эгнээ (Midline Tactical)'
        : '3-р эгнээ (Backline Support / Ranged)';

    return {
      index: h.roster_no,
      heroCode: h.card_id,
      bibleCode: h.source_record_id,
      bibleRosterTier: 'CORE_40',
      rosterCategory: 'CORE_40',
      nameMn: h.name_mn,
      nameEn: h.name_en,
      factionCode,
      factionNameMn: h.faction_name_mn,
      rarity: h.design_rarity,
      roleClassMn: h.primary_class_name_mn,
      eraNameMn: h.historical_era_mn,
      historicalPeriod: h.historical_era_mn,
      gridRowHintMn: rowHint,
      baseStats: {
        hp: h.stats_lv1_1star.hp,
        atk: h.stats_lv1_1star.atk,
        def: h.stats_lv1_1star.def,
        spd: h.stats_lv1_1star.spd,
        critPct: h.stats_lv1_1star.crit_rate_pct,
      },
      shortHistoryMn: `${h.cultural_historical_motif_mn}. Эх сурвалж: ${h.voice.historical_source}.`,
      basicSkillMn: `${h.skills.basic_attack.name_mn} (${h.skills.basic_attack.damage_pct_atk}% ATK • ${h.skills.basic_attack.effect_mn})`,
      activeSkillMn: `${h.skills.active_skill.name_mn} (CD ${h.skills.active_skill.cooldown_turns} • ${h.skills.active_skill.effect_mn})`,
      ultimateSkillNameMn: h.skills.ultimate.ultimate_name_mn,
      ultimateSkillDescMn: h.skills.ultimate.ultimate_description_mn,
      passiveSkillMn: `${h.skills.passive_skill.name_mn}: ${h.skills.passive_skill.effect_mn}`,
      leaderSkillMn: `${h.faction_name_mn} · ${h.primary_class_name_mn} Балансын Манлайлал: Бүлгийн синержи +12%.`,
      targetPatternMn: h.skills.ultimate.target_pattern,
      aiPromptMn: `3:4 Polished Painterly Semi-Realistic historical portrait of ${h.name_en} (${h.name_mn}), era: ${h.historical_era_mn}, class: ${h.primary_class_name_en}, motif: ${h.cultural_historical_motif_mn}. Authentic period armor, cultural architecture & battle background.`,
      primaryClassEn: h.primary_class_id,
      secondaryClassEn: h.primary_class_name_en,
      historicalStatus:
        h.historical_status_mn === 'Бодит түүхэн'
          ? 'HISTORICAL'
          : h.historical_status_mn.includes('Нэгж')
          ? 'COMPOSITE_UNIT'
          : 'LEGENDARY_BALLAD',
      historicalStatusMn: h.historical_status_mn,
      sourceHistoricalStatusMn: `${h.historical_status_mn} • Үндсэн 272 Карт (${h.card_id})`,
      cultureOrCandidateNoteMn: h.cultural_historical_motif_mn,
      visualSeedMn: `${h.name_mn} (${h.historical_era_mn}) · ${h.cultural_historical_motif_mn}`,
      designBriefEn: `3:4 historical character portrait of ${h.name_en} (${h.card_id}, ${h.historical_era_mn}). Combat class: ${h.primary_class_name_en}. Cultural & historical motif: ${h.cultural_historical_motif_mn}.`,
      synergyPartnersMn: `${h.faction_name_mn} болон ${h.primary_class_name_mn} бүлгийн тактикийн хослол.`,
      campaignRegionMn: `${h.faction_name_mn} • ${h.terrain_primary}`,
      bossOpponentMn: `${h.historical_era_mn} үеийн түүхэн кампанит тулаан`,
      triviaMn: `${h.voice.original_quote_or_basis} (${h.voice.historical_source})`,
      weaponArmorMn: h.cultural_historical_motif_mn,
      bespokeSvgPortraitUrl: svgPortraitUrl,
      factionPaintedPortraitUrl: primaryPortraitUrl,
      dedicatedAiPortraitUrl: dedicatedAiPortrait,
      hasDedicatedAiPainting: Boolean(dedicatedAiPortrait),
    };
  });

/**
 * Converts HC221..HC272 into HeroCombatClassAssignmentV7 items for the 9 Combat Class Studio.
 */
export const BALANCE_EXPANSION_40_CLASS_ASSIGNMENTS_V7: HeroCombatClassAssignmentV7[] =
  BALANCE_EXPANSION_40_HEROES_V8.map((h): HeroCombatClassAssignmentV7 => {
    const iconMeta = CLASS_CANONICAL_ICON_ASSET[h.primary_class_id];
    return {
      card_id: h.card_id,
      roster_no: h.roster_no,
      source_record_id: h.source_record_id,
      name_mn: h.name_mn,
      name_en: h.name_en,
      faction_id: h.faction_id,
      faction_name_mn: h.faction_name_mn,
      roster_segment: 'expansion_40_balance_wave',
      roster_approval_status: 'Үндсэн 272 Карт (HC001–HC272)',
      source_rarity: h.source_rarity,
      design_rarity: h.design_rarity,
      ss_slot_id: h.design_rarity === 'SS' ? `EXP_SS_${h.card_id}` : null,
      ss_change_type: h.design_rarity === 'SS' ? 'expansion_v8_balance_ss' : null,
      primary_class_id: h.primary_class_id,
      primary_class_name_mn: h.primary_class_name_mn,
      primary_class_name_en: h.primary_class_name_en,
      secondary_class_name_mn: null,
      preferred_lane: h.preferred_lane,
      preferred_row: h.preferred_row,
      icon_asset: iconMeta.asset,
      icon_filename: iconMeta.filename,
      badge_color_hex: h.badge_color_hex,
      historical_role_category: h.primary_class_name_mn,
      source_role_tags: h.specialization_tags.join(';'),
      source_unit_tags: h.terrain_primary,
      class_assignment_method: 'rule_based_from_art_bible_role_tags',
      class_assignment_confidence: 'high',
      class_assignment_reason_mn: `${h.cultural_historical_motif_mn} (${h.historical_era_mn}). Эх сурвалж: ${h.voice.historical_source}. Ультимейт: «${h.skills.ultimate.ultimate_name_mn}» · ${h.skills.ultimate.ultimate_description_mn}`,
      historical_fact_claim: false,
      historical_status_mn: h.historical_status_mn,
      specialization_tags: h.specialization_tags,
      terrain_primary: h.terrain_primary,
    };
  });
