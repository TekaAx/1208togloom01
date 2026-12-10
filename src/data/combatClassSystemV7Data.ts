import { FactionGroupCode, RarityTier } from './heroesMasterDatabase';

export type CombatClassId9 =
  | 'guardian'
  | 'siege_artillery'
  | 'archer'
  | 'spear_phalanx'
  | 'cavalry'
  | 'swordsman'
  | 'assassin'
  | 'healer_support'
  | 'strategist';

export type PreferredLaneType =
  | 'frontline'
  | 'front_flank'
  | 'mid_backline'
  | 'backline'
  | 'backline_flank';

export type PreferredRowType = 'front' | 'back';

export interface StatBudgetPoints {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
  utility: number;
}

export interface CombatClassDefinition9 {
  class_id: CombatClassId9;
  class_name_mn: string;
  class_name_en: string;
  icon_asset: string;
  icon_filename: string;
  web_icon_url: string;
  badge_color_hex: string;
  badge_accent_hex: string;
  symbol: string;
  battle_role_mn: string;
  core_mechanic_mn: string;
  strength_mn: string;
  weakness_mn: string;
  preferred_lane: PreferredLaneType;
  preferred_row: PreferredRowType;
  stat_budget_points: StatBudgetPoints;
  design_assignment_note: string;
  target_min_pct: number;
  target_max_pct: number;
  card_count: number;
  share_pct: number;
  balance_status: 'ON_TARGET' | 'NEEDS_TUNING';
}

export const CLASS_ICON_WEB_ASSET_MAP: Record<CombatClassId9, string> = {
  guardian: '/assets/aistudio/class_guardian_shield_44fbb9e5.png',
  siege_artillery: '/assets/aistudio/class_siege_artillery_cannon_95355fcd.png',
  archer: '/assets/aistudio/class_archer_bow_34e0df44.png',
  spear_phalanx: '/assets/aistudio/class_spear_phalanx_313b387e.png',
  cavalry: '/assets/aistudio/class_cavalry_horse_96dab80b.png',
  swordsman: '/assets/aistudio/class_swordsman_blades_09c58592.png',
  assassin: '/assets/aistudio/class_assassin_dagger_e94a29d6.png',
  healer_support: '/assets/aistudio/class_healer_chalice_acf7f009.png',
  strategist: '/assets/aistudio/class_strategist_scroll_912872f0.png',
};

export const CLASS_9_PREVIEW_BANNER_URL =
  '/assets/aistudio/Historical_Conquerors_Class_Icons_v1_preview_97432771.png';

export const COMBAT_CLASS_DEFINITIONS_9: CombatClassDefinition9[] = [
  {
    class_id: 'guardian',
    class_name_mn: 'Танк / Хамгаалагч',
    class_name_en: 'Guardian / Tank',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_guardian_shield.png',
    icon_filename: 'class_guardian_shield.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.guardian,
    badge_color_hex: '#2F75B5',
    badge_accent_hex: '#D7E8F8',
    symbol: '🛡',
    battle_role_mn:
      'Урд эгнээнд хохирол шингээж, бамбай болон хамгаалалтын нөлөөгөөр багийн гол дүрүүдийг хамгаална.',
    core_mechanic_mn: 'Shield Block, Damage Intercept, Taunt, Guard Stance',
    strength_mn:
      'Илдчин, ассасины довтолгоог бамбайгаар хариу цохиж (+15% outgoing / -20% incoming), харваач (-20%) ба морьт цэргийн (-15%) дайралтыг сулруулна.',
    weakness_mn:
      'Их буу хуяг нэвтэлнэ (+25% incoming / -15% outgoing); стратегич хамгаалалтын байрлалыг control/debuff-аар эвдэнэ (+25% control / +15% incoming / -15% outgoing).',
    preferred_lane: 'frontline',
    preferred_row: 'front',
    stat_budget_points: { hp: 30, attack: 10, defense: 35, speed: 10, utility: 15 },
    design_assignment_note:
      'Түүхэн дүрийг тоглоомын хамгаалагч архетипээр дүрсэлсэн; заавал түүхэн нэртэй цэргийн анги байсан гэсэн утга биш.',
    target_min_pct: 8,
    target_max_pct: 16,
    card_count: 30,
    share_pct: 11.54,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'siege_artillery',
    class_name_mn: 'Их буу / Бүслэлтийн зэвсэг',
    class_name_en: 'Siege / Artillery',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_siege_artillery_cannon.png',
    icon_filename: 'class_siege_artillery_cannon.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.siege_artillery,
    badge_color_hex: '#B94742',
    badge_accent_hex: '#F5D8D5',
    symbol: '💣',
    battle_role_mn:
      'Алсын тусгалтай их буу, галт зэвсэг, бүслэлтийн болон хуяг нэвтлэх довтолгоо.',
    core_mechanic_mn: 'Armor Pierce, Siege Burst, Area Damage, Charge Time',
    strength_mn:
      'Танк/Хамгаалагчийн хуяг, бамбайг сэтэлж +25% (1.25×), удаан хөдөлгөөнтэй нягт жагсаал болох Жадчин/Фаланга дээр +15% (1.15×) их хохирол өгнө.',
    weakness_mn:
      'Морьт цэрэг хурдан ойртож (+25% incoming / -15% outgoing), ассасин арын эгнээнд нэвтэрвэл (+15% incoming / -15% outgoing) цохилт ба хамгаалалт сул.',
    preferred_lane: 'backline',
    preferred_row: 'back',
    stat_budget_points: { hp: 15, attack: 30, defense: 10, speed: 10, utility: 35 },
    design_assignment_note:
      'Их буу, gunpowder болон siege чиглэлийн gameplay; эрин үеийн тохиромжгүй firearm-ийг дүр бүрт хүчээр оноохгүй.',
    target_min_pct: 4,
    target_max_pct: 10,
    card_count: 20,
    share_pct: 7.69,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'archer',
    class_name_mn: 'Харваач / Алсын зайн',
    class_name_en: 'Archer / Ranged',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_archer_bow.png',
    icon_filename: 'class_archer_bow.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.archer,
    badge_color_hex: '#75A843',
    badge_accent_hex: '#E3F0D4',
    symbol: '🏹',
    battle_role_mn:
      'Алсын зайнаас нэг эсвэл олон байг онилж, арын эгнээг дарамтална.',
    core_mechanic_mn: 'Mark Target, Volley, Pierce Shot, Range Advantage',
    strength_mn: 'Хуяг нимгэн ассасин (+25%), эмч/дэмжигчийг (+25%) холоос онилно.',
    weakness_mn:
      'Морьт цэрэг хурдан хүрч ирнэ (-20% outgoing / +25% incoming); хамгаалагчийн бамбай суман довтолгоог бууруулна (-20%).',
    preferred_lane: 'backline',
    preferred_row: 'back',
    stat_budget_points: { hp: 15, attack: 25, defense: 10, speed: 20, utility: 30 },
    design_assignment_note:
      'Морьт харваач primary нь archer; mounted/scout нь secondary tag байна.',
    target_min_pct: 6,
    target_max_pct: 15,
    card_count: 22,
    share_pct: 8.46,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'spear_phalanx',
    class_name_mn: 'Жадчин / Фаланга',
    class_name_en: 'Spear / Phalanx',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_spear_phalanx.png',
    icon_filename: 'class_spear_phalanx.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.spear_phalanx,
    badge_color_hex: '#D88A2E',
    badge_accent_hex: '#F6E6CE',
    symbol: '🔱',
    battle_role_mn:
      'Урд шугам барьж, дайсны цэнэглэлт болон морьт/том биет нэгжийг зогсооно.',
    core_mechanic_mn: 'Brace, Anti-Charge, Formation Wall, Reach',
    strength_mn:
      'Морьт цэрэг (+25% outgoing / -20% incoming) болон дайны заан зэрэг large_unit tag-тэй байг (+15% bonus) барьж их хохирол өгнө.',
    weakness_mn:
      'Илдчин ойрын зайд formation-ийг эвдэнэ (+25% incoming / -15% outgoing); их буу нягт жагсаалыг сэтэлнэ (+15% incoming); харваач алсаас дарамтална (-20% outgoing).',
    preferred_lane: 'frontline',
    preferred_row: 'front',
    stat_budget_points: { hp: 25, attack: 25, defense: 20, speed: 10, utility: 20 },
    design_assignment_note:
      'Жад, сарисса, фаланга, polearm суурьтай эсвэл gameplay-аар анти-charge үүрэгтэй.',
    target_min_pct: 5,
    target_max_pct: 12,
    card_count: 20,
    share_pct: 7.69,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'cavalry',
    class_name_mn: 'Морьт цэрэг / Цэнэглэгч',
    class_name_en: 'Cavalry / Charger',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_cavalry_horse.png',
    icon_filename: 'class_cavalry_horse.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.cavalry,
    badge_color_hex: '#C49A3A',
    badge_accent_hex: '#F7EBCB',
    symbol: '🐎',
    battle_role_mn:
      'Хурд, flank, charge ашиглан алсын зайн болон арын эгнээний байг шахна.',
    core_mechanic_mn: 'Charge, Flank, Pursuit, Mobility',
    strength_mn:
      'Их буу (+25% outgoing / -15% incoming), харваач (+25% outgoing / -20% incoming), стратегичийн (+15% outgoing / -15% incoming) байрлалыг эвдэж хурдан дайрна.',
    weakness_mn:
      'Жадчин anti-charge (-20% outgoing / +25% incoming), хамгаалагч shield wall-аар (-15% outgoing) цэнэглэлтийг сааруулна.',
    preferred_lane: 'front_flank',
    preferred_row: 'front',
    stat_budget_points: { hp: 20, attack: 25, defense: 15, speed: 25, utility: 15 },
    design_assignment_note:
      'Морьт, тэмээт, тэрэгт болон mounted shock units; морьт харваач бол archer primary байж болно.',
    target_min_pct: 15,
    target_max_pct: 26,
    card_count: 53,
    share_pct: 20.38,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'swordsman',
    class_name_mn: 'Илдчин / Дайчин',
    class_name_en: 'Swordsman / Melee',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_swordsman_blades.png',
    icon_filename: 'class_swordsman_blades.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.swordsman,
    badge_color_hex: '#C74343',
    badge_accent_hex: '#F5D6D6',
    symbol: '⚔',
    battle_role_mn:
      'Ойрын зайн дайралт, combo, frontline breakthrough болон control таслах.',
    core_mechanic_mn: 'Combo, Break Guard, Execute, Interrupt',
    strength_mn:
      'Жадчны formation-ийг ойрын зайд эвдэж (+25% outgoing / -15% incoming), стратегичийн cast/control-ийг (+15%) тасалдуулна.',
    weakness_mn:
      'Хамгаалагчийн бамбай (-20% outgoing / +15% incoming), морьт цэргийн хурд ба цэнэглэлтийн (-20% outgoing) эсрэг сул.',
    preferred_lane: 'frontline',
    preferred_row: 'front',
    stat_budget_points: { hp: 20, attack: 30, defense: 15, speed: 15, utility: 20 },
    design_assignment_note:
      'Илд, сэлэм, ойрын тулаан, shock infantry болон хүчний melee хэв маяг.',
    target_min_pct: 14,
    target_max_pct: 24,
    card_count: 42,
    share_pct: 16.15,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'assassin',
    class_name_mn: 'Ассасин / Туршуул',
    class_name_en: 'Assassin / Infiltrator',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_assassin_dagger.png',
    icon_filename: 'class_assassin_dagger.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.assassin,
    badge_color_hex: '#525967',
    badge_accent_hex: '#DDE0E7',
    symbol: '🗡',
    battle_role_mn:
      'Stealth, flank, backline dive ашиглан эмч, их буу, стратегичийг онилно.',
    core_mechanic_mn: 'Stealth, Backline Dive, Execute, Disrupt',
    strength_mn:
      'Эмч/дэмжигч (+25%), стратегич (+20% outgoing / -15% incoming), их буу (+15% outgoing / -15% incoming) зэрэг хамгаалалт багатай арын байг устгана.',
    weakness_mn:
      'Хамгаалагчийн хамгаалалт (-20% outgoing / +15% incoming) болон харваачийн илрүүлэлт/mark-д (-20% outgoing / +25% incoming) өртөмтгий.',
    preferred_lane: 'backline_flank',
    preferred_row: 'back',
    stat_budget_points: { hp: 10, attack: 30, defense: 5, speed: 30, utility: 25 },
    design_assignment_note:
      'Туршуул/нинжа/ассасин болон stealth-infiltration gameplay; ердийн хөнгөн морьт харваачийг шууд ассасин болгохгүй.',
    target_min_pct: 3,
    target_max_pct: 8,
    card_count: 15,
    share_pct: 5.77,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'healer_support',
    class_name_mn: 'Эмч / Домч / Дэмжигч',
    class_name_en: 'Healer / Support',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_healer_chalice.png',
    icon_filename: 'class_healer_chalice.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.healer_support,
    badge_color_hex: '#279B78',
    badge_accent_hex: '#D6F0E8',
    symbol: '✚',
    battle_role_mn:
      'HP нөхөх, shield, cleanse, revive эсвэл багийн хамгаалалт/тогтвортой байдлыг сайжруулна.',
    core_mechanic_mn: 'Heal, Cleanse, Shield, Rally',
    strength_mn:
      'Урт тулаанд багийн амьд үлдэх чадварыг өсгөнө; танкад +15%, илдчинд +10% heal/shield bonus өгнө.',
    weakness_mn:
      'Ассасин (+25% incoming) болон харваач (+25% incoming) арын эгнээнд нэвтэрч дарамтална.',
    preferred_lane: 'backline',
    preferred_row: 'back',
    stat_budget_points: { hp: 20, attack: 5, defense: 15, speed: 15, utility: 45 },
    design_assignment_note:
      'Эмч, домч, healer, эсвэл бодит support kit-тэй дүр. Цэвэр улс төрч/эрдэмтнийг зөвхөн нэрээр нь healer болгохгүй.',
    target_min_pct: 5,
    target_max_pct: 12,
    card_count: 20,
    share_pct: 7.69,
    balance_status: 'ON_TARGET',
  },
  {
    class_id: 'strategist',
    class_name_mn: 'Стратегич / Тактикч',
    class_name_en: 'Strategist / Tactician',
    icon_asset: 'Assets/Addressables/UI/ClassIcons/class_strategist_scroll.png',
    icon_filename: 'class_strategist_scroll.png',
    web_icon_url: CLASS_ICON_WEB_ASSET_MAP.strategist,
    badge_color_hex: '#875DB7',
    badge_accent_hex: '#E8DDF5',
    symbol: '📜',
    battle_role_mn:
      'Control, debuff, командын aura, formation manipulation болон дайсны чадварыг тасалдуулна.',
    core_mechanic_mn: 'Control, Silence, Armor Break, Command Aura, Formation Shift',
    strength_mn:
      'Хамгаалагч (+25% control / +15% damage), жадчны (+15% damage) хамгаалалтын жагсаал болон эмч/дэмжигчийн (+20% control) defensive engine-ийг эвдэнэ.',
    weakness_mn:
      'Ассасин (+20% incoming / -15% outgoing), морьт цэрэг (+15% incoming / -15% outgoing), илдчний (+15% incoming) шууд дарамтанд өртөмтгий.',
    preferred_lane: 'mid_backline',
    preferred_row: 'back',
    stat_budget_points: { hp: 15, attack: 5, defense: 10, speed: 15, utility: 55 },
    design_assignment_note:
      'Түүхэн жанжин/хаан гэх бүх дүрийг автоматаар strategist болгохгүй; гол combat kit нь control/command байх үед primary болгоно.',
    target_min_pct: 10,
    target_max_pct: 22,
    card_count: 38,
    share_pct: 14.62,
    balance_status: 'ON_TARGET',
  },
];

export const DAMAGE_MATCHUP_MATRIX_9X9: Record<
  CombatClassId9,
  Record<CombatClassId9, number>
> = {
  guardian: {
    guardian: 1.0,
    siege_artillery: 0.85,
    archer: 1.0,
    spear_phalanx: 1.0,
    cavalry: 1.0,
    swordsman: 1.15,
    assassin: 1.15,
    healer_support: 1.0,
    strategist: 0.85,
  },
  siege_artillery: {
    guardian: 1.25,
    siege_artillery: 1.0,
    archer: 1.0,
    spear_phalanx: 1.15,
    cavalry: 0.85,
    swordsman: 1.0,
    assassin: 0.85,
    healer_support: 1.0,
    strategist: 1.0,
  },
  archer: {
    guardian: 0.8,
    siege_artillery: 1.0,
    archer: 1.0,
    spear_phalanx: 1.0,
    cavalry: 0.8,
    swordsman: 1.0,
    assassin: 1.25,
    healer_support: 1.25,
    strategist: 1.0,
  },
  spear_phalanx: {
    guardian: 1.0,
    siege_artillery: 1.0,
    archer: 0.8,
    spear_phalanx: 1.0,
    cavalry: 1.25,
    swordsman: 0.85,
    assassin: 1.0,
    healer_support: 1.0,
    strategist: 1.0,
  },
  cavalry: {
    guardian: 0.85,
    siege_artillery: 1.25,
    archer: 1.25,
    spear_phalanx: 0.8,
    cavalry: 1.0,
    swordsman: 1.0,
    assassin: 1.0,
    healer_support: 1.0,
    strategist: 1.15,
  },
  swordsman: {
    guardian: 0.8,
    siege_artillery: 1.0,
    archer: 1.0,
    spear_phalanx: 1.25,
    cavalry: 0.8,
    swordsman: 1.0,
    assassin: 1.0,
    healer_support: 1.0,
    strategist: 1.15,
  },
  assassin: {
    guardian: 0.8,
    siege_artillery: 1.15,
    archer: 0.8,
    spear_phalanx: 1.0,
    cavalry: 1.0,
    swordsman: 1.0,
    assassin: 1.0,
    healer_support: 1.25,
    strategist: 1.2,
  },
  healer_support: {
    guardian: 1.0,
    siege_artillery: 1.0,
    archer: 1.0,
    spear_phalanx: 1.0,
    cavalry: 1.0,
    swordsman: 1.0,
    assassin: 1.0,
    healer_support: 1.0,
    strategist: 1.0,
  },
  strategist: {
    guardian: 1.15,
    siege_artillery: 1.0,
    archer: 1.0,
    spear_phalanx: 1.15,
    cavalry: 0.85,
    swordsman: 1.0,
    assassin: 0.85,
    healer_support: 1.0,
    strategist: 1.0,
  },
};

export interface ControlOrSupportMatchupRule {
  source_class_id: CombatClassId9;
  target_class_id: CombatClassId9;
  effect_type: 'control_effectiveness' | 'healing_or_shield_received';
  multiplier: number;
  effect_mn: string;
}

export const CONTROL_AND_SUPPORT_MATCHUPS: ControlOrSupportMatchupRule[] = [
  {
    source_class_id: 'strategist',
    target_class_id: 'guardian',
    effect_type: 'control_effectiveness',
    multiplier: 1.25,
    effect_mn:
      'Taunt/Guard/Shield-д суурилсан хамгаалалтыг эвдэх Control, Silence, Armor Break-ийн үр нөлөө +25%.',
  },
  {
    source_class_id: 'strategist',
    target_class_id: 'healer_support',
    effect_type: 'control_effectiveness',
    multiplier: 1.2,
    effect_mn: 'Heal/Cleanse cast таслах Control/Silence-ийн үр нөлөө +20%.',
  },
  {
    source_class_id: 'healer_support',
    target_class_id: 'guardian',
    effect_type: 'healing_or_shield_received',
    multiplier: 1.15,
    effect_mn: 'Танк/хамгаалагчид өгсөн heal/shield-ийн үр нөлөө +15%.',
  },
  {
    source_class_id: 'healer_support',
    target_class_id: 'swordsman',
    effect_type: 'healing_or_shield_received',
    multiplier: 1.1,
    effect_mn: 'Илдчинд өгсөн heal/shield-ийн үр нөлөө +10%.',
  },
];

export const CLASS_BALANCE_CONFIG_V7 = {
  advantage_multiplier: 1.25,
  disadvantage_multiplier: 0.8,
  minor_advantage_multiplier: 1.15,
  minor_disadvantage_multiplier: 0.85,
  assassin_vs_strategist_multiplier: 1.2, // Documented in damage_matchup_matrix (20%)
  control_effect_cap: 1.25,
  one_damage_class_interaction_per_hit: true,
  class_matchups_do_not_stack: true,
  matchup_applied_after_base_attack_and_defense_before_terrain_and_synergy: true,
  terrain_plus_synergy_combined_cap_pct: 15,
  overall_final_damage_floor_multiplier: 0.35,
  overall_final_damage_ceiling_multiplier: 2.25,
  recommended_max_same_primary_class_per_team: 3,
  same_class_team_buff_diminishing_returns: [1.0, 0.6, 0.3, 0.0],
  healer_basic_attack_multiplier: 0.8,
  assassin_backline_access_requires_skill_or_positioning: true,
  anti_cavalry_spear_bonus_against_large_unit_tag_pct: 15,
  guardian_basic_attack_block_does_not_block_ultimate_or_true_damage: true,
  formula_expression:
    'final_damage = base_damage * attack_scaling * defense_resolution * class_matchup_multiplier * terrain_multiplier * (1 + capped_team_bonus_pct)',
};

export interface SourceAuditAnomalyReportItem {
  anomaly_id: string;
  severity: 'INFO' | 'WARNING' | 'DESIGN_NOTE';
  category_mn: string;
  affected_files: string[];
  affected_cards: string[];
  description_mn: string;
  resolution_policy_mn: string;
}

export const SOURCE_DATA_AUDIT_FINDINGS_V7: SourceAuditAnomalyReportItem[] = [
  {
    anomaly_id: 'AUD-01',
    severity: 'INFO',
    category_mn: 'ID форматын уялдаа (HC001..HC180 vs HC_001..CAND_140)',
    affected_files: [
      'hc_class_system_v1.json',
      'heroes_lore_tactics_v7.json',
      'promptBible180Database.ts',
    ],
    affected_cards: ['HC001–HC180 (Нийт 180 карт)'],
    description_mn:
      'v7 JSON болон Excel файлуудад бүх 180 картыг roster_no (1..180)-той 1:1 харьцаагаар HC001–HC180 гэж стандартчилсан ба identity.source_record_id талбарт Art Bible-ийн HC_001..HC_040 болон CAND_001..CAND_140 кодыг хадгалсан байна.',
    resolution_policy_mn:
      'Дүрэм 3-ын дагуу HC001–HC180 ID-г үндсэн immutable card_id болгон хадгалж, хуучин HC_001/CAND_001 кодыг source_record_id холбоосоор 1:1 синхрончлов.',
  },
  {
    anomaly_id: 'AUD-02',
    severity: 'WARNING',
    category_mn: 'Assassin → Strategist үржүүлэгч (1.20 vs 1.25/1.15)',
    affected_files: [
      'hc_class_system_v1.json',
      'HC_Combat_Class_System_Spec_v1.md',
    ],
    affected_cards: ['assassin ангиллын 8 карт -> strategist ангиллын 26 карт'],
    description_mn:
      'Ерөнхий тайлбар дээр Advantage = 1.25, Minor Advantage = 1.15 гэж дурдсан боловч hc_class_system_v1.json-ийн damage_matchup_matrix болон damage_matchups хүснэгтэд assassin -> strategist = 1.20 (+20%) гэж тусгай утга тодорхойлсон.',
    resolution_policy_mn:
      'Дүрэм 2 ба 5-ын дагуу hc_class_system_v1.json-ийн damage_matchup_matrix-ийг эх сурвалж болгон баримталж 1.20 утгыг өөрчлөлгүй шууд матрицаас уншдаг байдлаар хэрэгжүүлэв.',
  },
  {
    anomaly_id: 'AUD-03',
    severity: 'DESIGN_NOTE',
    category_mn: 'Source Rarity vs Design Rarity (SS20 Hybrid Дэвшүүлэлт)',
    affected_files: [
      'hc_class_system_v1.json',
      'hc_ss_progression_layer_v7.json',
      'heroes_lore_tactics_v7.json',
    ],
    affected_cards: [
      'HC004 (Аттила)',
      'HC013 (Наполеон)',
      'HC023 (Доголон Төмөр)',
      'HC032 (Цинь Ши Хуанди)',
      'HC041 (Модун)',
      'HC042 (Билгэ хаган)',
      'HC059 (Шарлемань)',
      'HC084 (Сулейман)',
      'HC101 (Ли Шиминь)',
      'HC104 (Ли Сунсин)',
      'HC122 (Рамсес II)',
      'HC143 (Ашока)',
    ],
    description_mn:
      'Эх Art Bible-д 8 SS дүр байдаг бол v7 SS20 Hybrid Progression давхаргад 10 S дүр болон 2 A дүрийг (HC042 Билгэ хаган, HC143 Ашока) design_rarity="SS" болгон дэвшүүлэхээр санал болгосон. Мөн HC003 Сүбээдэй Баатарын SS хувилбар (HC003_F02) нь зөвхөн progression form_id-аар нээгдэнэ.',
    resolution_policy_mn:
      'Дүрэм 3-ын дагуу source_rarity болон design_rarity хоёрыг тусдаа талбарт ялгаж хадгалсан (эх rarity-г дарж бичээгүй).',
  },
  {
    anomaly_id: 'AUD-04',
    severity: 'DESIGN_NOTE',
    category_mn: 'Түүхэн үүрэг ба Тоглоомын Primary Class-ийн ялгаа (56 Curated Override)',
    affected_files: ['hc_class_system_v1.json', 'hc_complete_reference_data_v7.json'],
    affected_cards: [
      'HC016 Ганнибал (Хүлэг/Заан -> cavalry)',
      "HC017 Жанна д'Арк (Эмч/Хүлэг -> guardian)",
      'HC028 Янычар Буучин (Харваач -> siege_artillery)',
      'HC029 Персийн Үхэшгүй Цэрэг (Жадчин -> archer)',
      'HC030 Цөлийн Тэмээт Туршуул (Тэмээт/Харваач -> assassin)',
      'HC066 Фридрих II Агуу (Жанжин -> siege_artillery)',
      'HC077 Дарий I (Хаан/Жанжин -> spear_phalanx)',
      'HC149 Нзинга (Хатан/Стратегич -> assassin)',
    ],
    description_mn:
      '180 картаас 124 нь Art Bible-ийн role_tags-аас шууд (rule_based_from_art_bible_role_tags), 56 нь 6v6 багийн баланс болон тактикийн үүрэгт тохируулан curated_gameplay_override аргаар ангилагдсан (medium confidence: 61, high confidence: 119).',
    resolution_policy_mn:
      'Эдгээр нь түүхэн ангийн баталгаа биш (gameplay_archetype_not_historical_unit_assertion) гэдгийг карт бүрийн мета өгөгдөлд ил тод тэмдэглэж, хоёрдогч шинжийг specialization_tags-д хадгалав.',
  },
  {
    anomaly_id: 'AUD-05',
    severity: 'WARNING',
    category_mn: 'Түүхэн болон Цаг хугацааны Эрсдэлийн Тэмдэглэгээ (Risk Flags)',
    affected_files: ['hc_complete_reference_data_v7.json (README & Validation_Report)'],
    affected_cards: [
      'HC028 (Janissary Musketeer)',
      'HC072 (Roman Gladiator)',
      'HC107 (Shaolin Monk)',
      'HC108 (Ninja)',
      'HC035 / HC095 / HC117 / HC131 / HC137 / HC148 (Домог / Маргаантай дүрүүд)',
    ],
    description_mn:
      'HC028 Янычар Буучин эрин үеийн галт зэвсгийн зөрүүтэй; HC072 Гладиатор, HC107 Шаолины лам, HC108 Ниндзя нар нь уламжлалт талбайн цэргийн нэгж биш; Артур хаан, Рагнар Лодброк, Хуа Мулан зэрэг нь домог/туулийн дүрүүд.',
    resolution_policy_mn:
      'Түүхэн бодит баримт (Бодит) болон домог/нийлмэл нэгжийг (Домог, Нэгж) тусад нь ангилж, UI болон датанд хольж тайлбарлахгүй байх дүрмийг мөрдөв.',
  },
];

export interface SixVsSixArchetypeTeamSpec {
  team_id: string;
  name_mn: string;
  name_en: string;
  description_mn: string;
  front_row_cards: string[]; // 3 cards in front row (Slots 1, 2, 3)
  back_row_cards: string[]; // 3 cards in back row (Slots 4, 5, 6)
  primary_classes: CombatClassId9[];
  same_class_penalty_triggered: boolean;
}

export const SEVEN_ARCHETYPE_6V6_TEAMS: SixVsSixArchetypeTeamSpec[] = [
  {
    team_id: 'TEAM_1_BALANCED',
    name_mn: '1. Холимог Class бүхий Balanced Team',
    name_en: 'Balanced Mixed-Class Squad',
    description_mn:
      'Урд эгнээнд Танк + Жадчин + Морьт, арын эгнээнд Харваач + Стратегич + Эмч бүхий ямар ч class-ийн soft cap зөрчөөгүй стандарт тэнцвэртэй баг.',
    front_row_cards: ['HC006', 'HC014', 'HC001'], // Боорчи (guardian), Леонид (spear_phalanx), Чингис Хаан (cavalry)
    back_row_cards: ['HC005', 'HC002', 'HC007'], // Зэв (archer), Хубилай (strategist), Бөртэ (healer_support)
    primary_classes: [
      'guardian',
      'spear_phalanx',
      'cavalry',
      'archer',
      'strategist',
      'healer_support',
    ],
    same_class_penalty_triggered: false,
  },
  {
    team_id: 'TEAM_2_TANK_HEAVY',
    name_mn: '2. Танк төвлөрсөн Team (Guardian Stacking)',
    name_en: 'Tank-Concentrated Fortress Squad',
    description_mn:
      '4 Танк/Хамгаалагч + 1 Эмч + 1 Стратегич. Ижил class-ийн soft cap (>3) хэтэрсэн тул 4 дэх танкийн class aura/buff 0.0x (diminishing returns: 1.0, 0.6, 0.3, 0.0) болж буурна.',
    front_row_cards: ['HC006', 'HC017', 'HC018'], // Боорчи, Жанна д'Арк, Ромын Центурион (3 guardian)
    back_row_cards: ['HC068', 'HC007', 'HC037'], // Веллингтон (guardian #4), Бөртэ (healer), Жугэ Лян (strategist)
    primary_classes: [
      'guardian',
      'guardian',
      'guardian',
      'guardian',
      'healer_support',
      'strategist',
    ],
    same_class_penalty_triggered: true,
  },
  {
    team_id: 'TEAM_3_CAVALRY_RUSH',
    name_mn: '3. Морьт цэрэг төвлөрсөн Team (Cavalry Blitz)',
    name_en: 'Cavalry-Concentrated Shock Squad',
    description_mn:
      '4 Морьт цэрэг + 1 Морьт Харваач + 1 Стратегич. Алсын зайн их буу/харваачийн эсрэг хурдан цөмлөх боловч Жадчин + Танк хамгаалалтын эсрэг -20%/-15% сул талтай.',
    front_row_cards: ['HC001', 'HC003', 'HC004'], // Чингис, Сүбээдэй, Аттила (3 cavalry)
    back_row_cards: ['HC021', 'HC005', 'HC051'], // Саладин (cavalry #4), Зэв (archer), Мухулай (strategist)
    primary_classes: ['cavalry', 'cavalry', 'cavalry', 'cavalry', 'archer', 'strategist'],
    same_class_penalty_triggered: true,
  },
  {
    team_id: 'TEAM_4_SIEGE_ARCHER_BACKLINE',
    name_mn: '4. Их буу + Харваачийн Backline Team',
    name_en: 'Siege Artillery & Archer Firepower Squad',
    description_mn:
      'Урд эгнээнд 2 Танк хамгаалж, ард 2 Их буу + 2 Харваач байрласан алсын зайн галын хүчний баг. Танк төвлөрсөн багийг +25% armor pierce-ээр сэтэлнэ.',
    front_row_cards: ['HC006', 'HC018', 'HC034'], // Боорчи (guardian), Центурион (guardian), Гуань Юй (spear_phalanx)
    back_row_cards: ['HC013', 'HC031', 'HC005'], // Наполеон (siege_artillery), Нобунага (siege_artillery), Зэв (archer)
    primary_classes: [
      'guardian',
      'guardian',
      'spear_phalanx',
      'siege_artillery',
      'siege_artillery',
      'archer',
    ],
    same_class_penalty_triggered: false,
  },
  {
    team_id: 'TEAM_5_CAVALRY_ASSASSIN_DIVE',
    name_mn: '5. Морьт цэрэг + Ассасины Backline Attack Team',
    name_en: 'Cavalry & Assassin Backline Dive Squad',
    description_mn:
      '3 Морьт цэрэг + 2 Ассасин + 1 Илдчин. Эмч, Стратегич, Их буу зэрэг арын эгнээний байг эхний 2 ээлжинд устгах зориулалттай.',
    front_row_cards: ['HC001', 'HC003', 'HC036'], // Чингис (cavalry), Сүбээдэй (cavalry), Мусаши (swordsman)
    back_row_cards: ['HC011', 'HC088', 'HC096'], // Александр (cavalry), Хашашин (assassin), Хаттори Ханзо (assassin)
    primary_classes: ['cavalry', 'cavalry', 'swordsman', 'cavalry', 'assassin', 'assassin'],
    same_class_penalty_triggered: false,
  },
  {
    team_id: 'TEAM_6_SPEAR_TANK_DEFENSE',
    name_mn: '6. Жадчин + Танкийн Defense Team (Anti-Cavalry Wall)',
    name_en: 'Spear Phalanx & Guardian Phalanx Wall',
    description_mn:
      '3 Жадчин + 2 Танк + 1 Эмч. Морьт цэрэг болон Ассасины дайралтыг бүрэн зогсоох (+25% anti-cavalry, +15% anti-large_unit) хамгаалалтын хана.',
    front_row_cards: ['HC014', 'HC019', 'HC006'], // Леонид (spear), Спарта Гоплит (spear), Боорчи (guardian)
    back_row_cards: ['HC034', 'HC017', 'HC025'], // Гуань Юй (spear), Жанна д'Арк (guardian), Ибн Сина (healer)
    primary_classes: [
      'spear_phalanx',
      'spear_phalanx',
      'guardian',
      'spear_phalanx',
      'guardian',
      'healer_support',
    ],
    same_class_penalty_triggered: false,
  },
  {
    team_id: 'TEAM_7_HEALER_STRATEGIST_CONTROL',
    name_mn: '7. Эмч + Стратегичийн Sustain / Control Team',
    name_en: 'Healer & Strategist Attrition Control Squad',
    description_mn:
      '2 Танк + 2 Стратегич + 2 Эмч. Урт хугацааны тулаанд дайсны танкийг control-дож (+25%), өөрийн танкийг өндөр үр ашигтай (+15% heal bonus) сэргээнэ.',
    front_row_cards: ['HC006', 'HC100', 'HC032'], // Боорчи (guardian), Лю Бэй (guardian), Цинь Ши Хуанди (strategist)
    back_row_cards: ['HC033', 'HC007', 'HC025'], // Сүн Цзы (strategist), Бөртэ (healer), Ибн Сина (healer)
    primary_classes: [
      'guardian',
      'guardian',
      'strategist',
      'strategist',
      'healer_support',
      'healer_support',
    ],
    same_class_penalty_triggered: false,
  },
];
