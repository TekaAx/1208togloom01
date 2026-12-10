import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpDown,
  Bot,
  Check,
  CloudSnow,
  Coins,
  Copy,
  Crown,
  Download,
  Eye,
  Flame,
  Hand,
  ListOrdered,
  Lock,
  MapPin,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Star,
  Swords,
  Ticket,
  Wand2,
  Zap,
} from 'lucide-react';
import {
  DYNAMIC_BATTLEFIELDS_12,
  DYNAMIC_BATTLEFIELDS_12_LIST,
  DynamicBattlefield12Id,
  DynamicBattlefield12Spec,
  evaluateHeroTerrainModifier,
  resolveHeroPrimaryClassId9,
} from '../data/dynamicBattlefield12Data';
import {
  COMBAT_CLASS_DEFINITIONS_9,
  CombatClassId9,
} from '../data/combatClassSystemV7Data';
import {
  UNIFIED_220_FULL_HERO_CARDS_DATABASE,
} from '../data/eraVariantCardExpansion220Data';
import { Unified180HeroRecord } from '../data/unifiedCharacterDatabase';

const NINJA_AWAKENS_REF_IMAGE =
  '/assets/aistudio/ninja_awakens_naruto_card_game_babacdcc.webp';

export type BattleOrbElement = 'FIRE_RED' | 'EARTH_GOLD' | 'WIND_GREEN' | 'SKY_BLUE';
export type ColumnIndex = 0 | 1 | 2; // 0: Зүүн багана, 1: Төв багана, 2: Баруун багана
export type TileBuffType =
  | 'VANGUARD_CENTER_DEF_25' // Урд талын голын нүд (Тэргүүн шугам): DEF +25%
  | 'IMPERIAL_THRONE_RAGE_2X' // Хойд талын голын нүд (Хааны Орд): Rage 2x хурдан дүүрнэ
  | 'CAVALRY_FLANK_SPD_20' // Хоёр захын нүд (Жигүүр): Морьт цэргийн Хурд +20%
  | 'FIRE_TRAP_HAZARD'; // Урхитай нүд

export type CombatSkillArchetype =
  | 'DEF_BREAKER'
  | 'COLUMN_PIERCER'
  | 'HP_WHITTLER'
  | 'AOE_FINISHER'
  | 'FRONTLINE_GUARD';

// ============================================================================
// 6 ДОМОГТ СҮЛД БА ХҮЛЭГ ("7 ДАХЬ НУУЦ ЗЭВСЭГ" · REPLACING TAILED BEASTS)
// ============================================================================
export type SacredBannerId =
  | 'NINE_BLACK_SULD'
  | 'NINE_WHITE_SULD'
  | 'ROMAN_GOLDEN_AQUILA'
  | 'EASTERN_IMPERIAL_DRAGON'
  | 'ANUBIS_BLACK_JACKAL'
  | 'DESERT_FIRE_LION';

export interface SacredBannerSpec {
  id: SacredBannerId;
  number: number;
  nameMn: string;
  subtitleMn: string;
  iconEmoji: string;
  shortHudTag: string;
  teamAuraMn: string;
  favoredCombatClasses: CombatClassId9[];
  counteredEnemyClasses: CombatClassId9[];
  weakAgainstEnemyClasses: CombatClassId9[];
  classSynergyBonusMn: string;
  weaknessOrCounterMn: string;
  activeSkillNameMn: string;
  activeSkillDescMn: string;
  sourceMn: string;
  accentHex: string;
  cutsceneGradientCss: string;
  paintedImageUrl: string;
  aiIconPromptEn: string;
  aiCutscenePromptEn: string;
}

export const MYTHIC_BEASTS_COLLECTOR_SHEET_URL =
  '/src/assets/images/suld_imperial_beasts_trio_1794995840192.jpg';

const COMBAT_CLASS_BADGE_MAP: Record<
  CombatClassId9,
  { nameMn: string; iconEmoji: string }
> = COMBAT_CLASS_DEFINITIONS_9.reduce(
  (acc, c) => {
    acc[c.class_id] = {
      nameMn: c.class_name_mn.split(' / ')[0],
      iconEmoji: c.symbol,
    };
    return acc;
  },
  {} as Record<CombatClassId9, { nameMn: string; iconEmoji: string }>
);

export const SACRED_BANNERS_6: Record<SacredBannerId, SacredBannerSpec> = {
  NINE_BLACK_SULD: {
    id: 'NINE_BLACK_SULD',
    number: 1,
    nameMn: '1. Есөн Хөлт Хар Сүлд',
    subtitleMn: 'Монголын дайны догшин сүлд',
    iconEmoji: '⚡',
    shortHudTag: 'ХАР СҮЛД',
    teamAuraMn: 'Бүх баатруудын Довтолгоо (ATK) +15%',
    favoredCombatClasses: ['cavalry', 'archer'],
    counteredEnemyClasses: ['archer', 'siege_artillery', 'strategist'],
    weakAgainstEnemyClasses: ['guardian', 'spear_phalanx'],
    classSynergyBonusMn:
      '🐎 Морьт цэрэг & 🏹 Харваач бүрт Сүлдний цохилт +5% (Дээд тал +20%) • Арын эгнээний Харваач/Их буу/Стратегичид +25% аянгын хохирол',
    weaknessOrCounterMn:
      '🛡️ Танк болон 🔱 Жадчны бамбайт хана аянгын цохилтыг -20% бууруулж тогтооно',
    activeSkillNameMn: 'Хөх Тэнгэрийн Аянга',
    activeSkillDescMn:
      'Тэнгэрээс догшин аянга буулгаж дайсны бүх 6 картад хүчтэй цохилт (-30% HP) хийнэ.',
    sourceMn: 'Тал Нутгийн Аян Дайн (Expedition) & QPay Сүлдний Авдар',
    accentHex: '#38bdf8',
    cutsceneGradientCss:
      'radial-gradient(circle, rgba(14,165,233,0.92) 0%, rgba(30,58,138,0.95) 60%, rgba(2,6,23,0.98) 100%)',
    paintedImageUrl: '/src/assets/images/suld_nine_black_banner_1794995837809.jpg',
    aiIconPromptEn:
      'Mobile game bottom-right HUD skill button icon, Mongolian Nine-Legged Black Suld war standard with black horsehair, forged dark iron spearhead crackling with blue sky lightning, polished painterly semi-realistic style, square rounded frame, isolated on black background',
    aiCutscenePromptEn:
      'Vertical 9:16 mobile game ultimate summon cutscene illustration, colossal Mongolian Nine-Legged Black Suld war banner descending from storm clouds, massive blue sky lightning striking the battlefield, polished painterly semi-realistic digital painting',
  },
  NINE_WHITE_SULD: {
    id: 'NINE_WHITE_SULD',
    number: 2,
    nameMn: '2. Есөн Хөлт Цагаан Сүлд',
    subtitleMn: 'Монголын энх тайван, төрийн сүлд',
    iconEmoji: '☀️',
    shortHudTag: 'ЦАГААН СҮЛД',
    teamAuraMn: 'Бүх баатруудын Амь (HP) ба Хамгаалалт (DEF) +15%',
    favoredCombatClasses: ['guardian', 'healer_support'],
    counteredEnemyClasses: ['swordsman', 'cavalry'],
    weakAgainstEnemyClasses: ['strategist', 'assassin'],
    classSynergyBonusMn:
      '🛡️ Танк & 💚 Эмч/Дэмжигч бүрт эмчилгээ ба бамбай +6% • ⚔️ Илдчин/Морьт цэргийн цус алдалт ба довтолгоог 100% арилгана',
    weaknessOrCounterMn:
      '📜 Стратегичийн хараал болон 🗡️ Ассасины хордлого (Anti-Heal) эмчилгээг -20% сулруулна',
    activeSkillNameMn: 'Мөнх Тэнгэрийн Ивээл',
    activeSkillDescMn:
      'Өөрийн багийн амь багассан бүх баатрыг их хэмжээгээр эмчилж (+45% HP), алтан бамбай үүсгэнэ.',
    sourceMn: 'Их Хуралдай Аян Дайн & QPay Төрийн Сүлд Багц',
    accentHex: '#fde047',
    cutsceneGradientCss:
      'radial-gradient(circle, rgba(250,204,21,0.92) 0%, rgba(161,98,7,0.95) 60%, rgba(28,25,23,0.98) 100%)',
    paintedImageUrl: '/src/assets/images/suld_nine_white_banner_1794995839352.jpg',
    aiIconPromptEn:
      'Mobile game bottom-right HUD skill button icon, Mongolian Nine-Legged White Suld imperial standard with white horsehair and golden flame trident crown, warm divine golden aura, polished painterly semi-realistic style, square rounded frame',
    aiCutscenePromptEn:
      'Vertical 9:16 mobile game ultimate summon cutscene illustration, sacred Mongolian Nine-Legged White Suld banner radiating warm golden sunlight and protective shields over the army, polished painterly semi-realistic digital painting',
  },
  ROMAN_GOLDEN_AQUILA: {
    id: 'ROMAN_GOLDEN_AQUILA',
    number: 3,
    nameMn: '3. Ромын Алтан Бүргэд',
    subtitleMn: 'Aquila · Өрнөдийн легионы сүлд',
    iconEmoji: '🦅',
    shortHudTag: 'БҮРГЭД',
    teamAuraMn: 'Сөрөг довтолгоо болон Хамгаалалт (DEF) +20%',
    favoredCombatClasses: ['spear_phalanx', 'guardian'],
    counteredEnemyClasses: ['cavalry', 'swordsman'],
    weakAgainstEnemyClasses: ['siege_artillery', 'archer'],
    classSynergyBonusMn:
      '🔱 Жадчин & 🛡️ Танктай багт Сөрөг цохилт +20% • Урд эгнээний 🐎 Морьт цэрэг & ⚔️ Илдчний хуягийг хагалж +25% илүү цохино',
    weaknessOrCounterMn:
      '💣 Их буу болон 🏹 Харваач нар арын эгнээнд байрладгаас Бүргэдийн урд эгнээний шүүрэлтэд -20% бага өртөнө',
    activeSkillNameMn: 'Легионы Шүүрэлт',
    activeSkillDescMn:
      'Алтан бүргэд шүүрч орж ирэн дайсны урд эгнээний 3 картын бамбайг хагалж (DEF -30%, -28% HP) цохино.',
    sourceMn: 'Ромын Коллизей Аян Дайн & Дэлгүүр',
    accentHex: '#f59e0b',
    cutsceneGradientCss:
      'radial-gradient(circle, rgba(245,158,11,0.92) 0%, rgba(153,27,27,0.95) 60%, rgba(23,23,23,0.98) 100%)',
    paintedImageUrl: '/src/assets/images/suld_roman_golden_aquila_1794996059479.jpg',
    aiIconPromptEn:
      'Mobile game bottom-right HUD skill button icon, Roman Imperial Golden Aquila eagle standard with spread wings holding lightning bolts, antique bronze and crimson laurel frame, polished painterly semi-realistic style',
    aiCutscenePromptEn:
      'Vertical 9:16 mobile game ultimate summon cutscene illustration, giant majestic Roman Golden Aquila eagle diving from the sun to shatter enemy shields, antique bronze and crimson energy, polished painterly semi-realistic style',
  },
  EASTERN_IMPERIAL_DRAGON: {
    id: 'EASTERN_IMPERIAL_DRAGON',
    number: 4,
    nameMn: '4. Дорнын Алтан Луу',
    subtitleMn: 'Imperial Dragon · Зүүн Азийн сүлд',
    iconEmoji: '🐉',
    shortHudTag: 'АЛТАН ЛУУ',
    teamAuraMn: 'Ур чадварын хүч (Skill Damage) +20%',
    favoredCombatClasses: ['siege_artillery', 'strategist'],
    counteredEnemyClasses: ['healer_support', 'archer', 'strategist'],
    weakAgainstEnemyClasses: ['cavalry', 'assassin'],
    classSynergyBonusMn:
      '💣 Их буу & 📜 Стратегич бүрт Skill DMG +6% • Дайсны арын эгнээний 💚 Эмч, 🏹 Харваач, 📜 Стратегичийг +25% илүү шатаана',
    weaknessOrCounterMn:
      '🐎 Морьт цэрэг болон 🗡️ Ассасин урд эгнээнд дайрч орсон үед Луугийн арын эгнээний гал -20% сарнина',
    activeSkillNameMn: 'Эзэн Хааны Галт Луу',
    activeSkillDescMn:
      'Галт луу нисэн гарч ирж урд халхавчийг давж дайсны арын эгнээний 3 картыг (-36% HP) шатаана.',
    sourceMn: 'Дорнын Цайз Аян Дайн & QPay Луугийн Авдар',
    accentHex: '#ef4444',
    cutsceneGradientCss:
      'radial-gradient(circle, rgba(239,68,68,0.92) 0%, rgba(180,83,9,0.95) 60%, rgba(24,16,16,0.98) 100%)',
    paintedImageUrl: '/src/assets/images/suld_eastern_imperial_dragon_1794996060295.jpg',
    aiIconPromptEn:
      'Mobile game bottom-right HUD skill button icon, Eastern Imperial Golden Dragon head roaring amidst crimson fire clouds and jade pearls, aged crimson lacquer frame, polished painterly semi-realistic style',
    aiCutscenePromptEn:
      'Vertical 9:16 mobile game ultimate summon cutscene illustration, colossal Eastern Golden Fire Dragon coiling through the sky and breathing crimson fire onto the enemy backline, polished painterly semi-realistic style',
  },
  ANUBIS_BLACK_JACKAL: {
    id: 'ANUBIS_BLACK_JACKAL',
    number: 5,
    nameMn: '5. Анубисын Хар Чоно',
    subtitleMn: 'Эртний Египетийн үхлийн сүлд',
    iconEmoji: '🐺',
    shortHudTag: 'АНУБИС',
    teamAuraMn: 'Критикал цохилт (CRIT Rate) +18%',
    favoredCombatClasses: ['assassin', 'swordsman'],
    counteredEnemyClasses: ['healer_support', 'strategist', 'siege_artillery'],
    weakAgainstEnemyClasses: ['guardian', 'archer'],
    classSynergyBonusMn:
      '🗡️ Ассасин & ⚔️ Илдчин бүрт CRIT DMG +6% • Амь багассан 💚 Эмч, 📜 Стратегич, 💣 Их бууг +25% бонустай шууд устгана',
    weaknessOrCounterMn:
      '🛡️ Танкийн Taunt/Бамбай болон 🏹 Харваачийн Илрүүлэх Сум Анубисын үхлийн цохилтыг -20% бууруулна',
    activeSkillNameMn: 'Үхлийн Жинлүүр (Execute)',
    activeSkillDescMn:
      'Дайсны хамгийн бага амьтай баатрыг онилж шууд устгах үхлийн цохилт (-65% HP Execute) хийнэ.',
    sourceMn: 'Пирамидын Нууц Аян Дайн & Дэлгүүр',
    accentHex: '#a855f7',
    cutsceneGradientCss:
      'radial-gradient(circle, rgba(168,85,247,0.92) 0%, rgba(49,46,129,0.95) 60%, rgba(9,9,11,0.98) 100%)',
    paintedImageUrl: '/src/assets/images/suld_anubis_black_jackal_1794996063179.jpg',
    aiIconPromptEn:
      'Mobile game bottom-right HUD skill button icon, Ancient Egyptian Anubis black jackal guardian head with weathered gold collar and glowing lapis lazuli eyes, polished painterly semi-realistic style',
    aiCutscenePromptEn:
      'Vertical 9:16 mobile game ultimate summon cutscene illustration, giant spectral Anubis Black Jackal emerging from golden desert shadows to deliver a lethal execution strike, polished painterly semi-realistic style',
  },
  DESERT_FIRE_LION: {
    id: 'DESERT_FIRE_LION',
    number: 6,
    nameMn: '6. Цөлийн Галт Арслан',
    subtitleMn: 'Ойрх Дорнодын элсэн шуурганы сүлд',
    iconEmoji: '🦁',
    shortHudTag: 'АРСЛАН',
    teamAuraMn: 'Бүх баатруудын Хурд (SPD) +15%',
    favoredCombatClasses: ['cavalry', 'swordsman', 'spear_phalanx'],
    counteredEnemyClasses: ['archer', 'siege_artillery'],
    weakAgainstEnemyClasses: ['healer_support', 'strategist'],
    classSynergyBonusMn:
      '🐎 Морьт, ⚔️ Илдчин, 🔱 Жадчинд SPD +15% • 🏹 Харваач & 💣 Их бууны харааг элсэн шуургаар сохолж +25% хохирол + 100% Stun хийнэ',
    weaknessOrCounterMn:
      '💚 Эмч/Дэмжигчийн Ариусгал (Cleanse) ба 📜 Стратегичийн Дархлаа элсэн шуурганы хохирлыг -20% бууруулна',
    activeSkillNameMn: 'Цөлийн Элсэн Шуурга (Stun)',
    activeSkillDescMn:
      'Элсэн шуурга дэгдээж дайсны бүх багийг 1 ээлж алгасуулна (Mass Stun 1 Turn + -18% HP).',
    sourceMn: 'Торгоны Зам Аян Дайн & QPay Сүлдний Дэлгүүр',
    accentHex: '#f97316',
    cutsceneGradientCss:
      'radial-gradient(circle, rgba(249,115,22,0.92) 0%, rgba(120,53,15,0.95) 60%, rgba(23,18,14,0.98) 100%)',
    paintedImageUrl: '/src/assets/images/suld_desert_fire_lion_1794996063445.jpg',
    aiIconPromptEn:
      'Mobile game bottom-right HUD skill button icon, Middle Eastern mythic Desert Fire Lion roaring with swirling golden sandstorm and engraved brass arabesque frame, polished painterly semi-realistic style',
    aiCutscenePromptEn:
      'Vertical 9:16 mobile game ultimate summon cutscene illustration, colossal Desert Fire Lion leaping out of a raging golden sandstorm to stun the entire enemy army, polished painterly semi-realistic style',
  },
};

interface BattleSlot2x3State {
  slotId: string;
  team: 'ENEMY' | 'PLAYER';
  row: 'FRONT' | 'BACK';
  col: ColumnIndex;
  heroCode: string;
  hpPercent: number;
  ragePercent: number;
  attackOrder: number; // 1 ➡️ 6
  hasCyanChargeAura: boolean;
  orbType: BattleOrbElement;
  tileBuff: TileBuffType;
  skillArchetype: CombatSkillArchetype;
  hasDefenseDebuff: boolean;
  isStunned: boolean;
  sacrificedTurnThisRound: boolean;
}

const TILE_BUFF_META: Record<
  TileBuffType,
  {
    nameMn: string;
    shortBadgeMn: string;
    descMn: string;
    colorHex: string;
    borderCss: string;
  }
> = {
  VANGUARD_CENTER_DEF_25: {
    nameMn: 'Тэргүүн Шугам (Урд Гол)',
    shortBadgeMn: '🛡️ DEF +25%',
    descMn: 'Урд талын голын нүд: Энд тавьсан баатрын Хамгаалалт +25% өснө (Танк тавих цэг).',
    colorHex: '#38bdf8',
    borderCss: 'rgba(56, 189, 248, 0.75)',
  },
  IMPERIAL_THRONE_RAGE_2X: {
    nameMn: 'Хааны Орд (Хойд Гол)',
    shortBadgeMn: '👑 RAGE ×2',
    descMn: 'Хойд талын голын нүд: Энд тавьсан баатрын Уур хилэн (Rage) 2 дахин хурдан дүүрнэ.',
    colorHex: '#facc15',
    borderCss: 'rgba(250, 204, 21, 0.85)',
  },
  CAVALRY_FLANK_SPD_20: {
    nameMn: 'Жигүүр (Зүүн/Баруун Зах)',
    shortBadgeMn: '🐎 SPD +20%',
    descMn: 'Хоёр захын нүд: Энд тавьсан Морьт цэрэг болон Харваачийн Хурд +20% нэмэгдэнэ.',
    colorHex: '#4ade80',
    borderCss: 'rgba(74, 222, 128, 0.7)',
  },
  FIRE_TRAP_HAZARD: {
    nameMn: 'Газрын Урхи (Түймэр)',
    shortBadgeMn: '🔥 УРХИ -10%',
    descMn: 'Урхитай нүд: Ээлж бүрийн эхэнд энэ нүдэн дээрх баатар -10% HP хохирол авна.',
    colorHex: '#f97316',
    borderCss: 'rgba(249, 115, 22, 0.85)',
  },
};

const SKILL_ARCHETYPE_META: Record<
  CombatSkillArchetype,
  {
    labelMn: string;
    badgeMn: string;
    colorHex: string;
  }
> = {
  DEF_BREAKER: {
    labelMn: 'Хамгаалалт Эвдэгч (DEF -30%)',
    badgeMn: '📉 DEF Бууруулагч',
    colorHex: '#a78bfa',
  },
  COLUMN_PIERCER: {
    labelMn: 'Баганын Нэвт Зүсэлт (Урд+Хойд)',
    badgeMn: '⚡ Багана Зүсэгч',
    colorHex: '#38bdf8',
  },
  HP_WHITTLER: {
    labelMn: 'Мэргэн Харвалт (Цус Багасгагч)',
    badgeMn: '🏹 Цус Багасгагч',
    colorHex: '#4ade80',
  },
  AOE_FINISHER: {
    labelMn: 'Төгсгөгч Цохилт (Бүгдийг Арчигч)',
    badgeMn: '👑 Төгсгөгч AoE',
    colorHex: '#facc15',
  },
  FRONTLINE_GUARD: {
    labelMn: 'Тэргүүн Халхавч (Танк)',
    badgeMn: '🛡️ Халхавч Танк',
    colorHex: '#60a5fa',
  },
};

const ORB_VISUAL_MAP: Record<
  BattleOrbElement,
  {
    nameMn: string;
    bgGradient: string;
    borderColor: string;
    glowColor: string;
    symbol: string;
  }
> = {
  FIRE_RED: {
    nameMn: 'Гал / Довтолгоо',
    bgGradient: 'radial-gradient(circle at 35% 30%, #fca5a5 0%, #ef4444 45%, #7f1d1d 100%)',
    borderColor: '#f87171',
    glowColor: 'rgba(239, 68, 68, 0.75)',
    symbol: '火',
  },
  EARTH_GOLD: {
    nameMn: 'Алт / Хаанчлал',
    bgGradient: 'radial-gradient(circle at 35% 30%, #fef08a 0%, #eab308 45%, #713f12 100%)',
    borderColor: '#facc15',
    glowColor: 'rgba(234, 179, 8, 0.75)',
    symbol: '王',
  },
  WIND_GREEN: {
    nameMn: 'Салхи / Мэргэн харваач',
    bgGradient: 'radial-gradient(circle at 35% 30%, #86efac 0%, #22c55e 45%, #14532d 100%)',
    borderColor: '#4ade80',
    glowColor: 'rgba(34, 197, 94, 0.75)',
    symbol: '風',
  },
  SKY_BLUE: {
    nameMn: 'Тэнгэр / Хуягт хамгаалагч',
    bgGradient: 'radial-gradient(circle at 35% 30%, #93c5fd 0%, #3b82f6 45%, #1e3a8a 100%)',
    borderColor: '#60a5fa',
    glowColor: 'rgba(59, 130, 246, 0.75)',
    symbol: '天',
  },
};

export type BattlefieldThemeKey =
  | 'KARAKORUM_CITADEL'
  | 'SILK_ROAD_CANYON'
  | 'ROMAN_FORUM_STREET'
  | 'SENGOKU_CASTLE_LANE';

const BATTLEFIELD_THEMES: Record<
  BattlefieldThemeKey,
  {
    nameMn: string;
    roadGradient: string;
    leftWallGradient: string;
    rightWallGradient: string;
  }
> = {
  KARAKORUM_CITADEL: {
    nameMn: 'Хархорум Ордон ба Чулуун Зам',
    roadGradient:
      'linear-gradient(180deg, #b89958 0%, #d4b872 30%, #caa960 70%, #9c7b38 100%)',
    leftWallGradient: 'linear-gradient(90deg, #292018 0%, #4a3b2c 75%, #6b563f 100%)',
    rightWallGradient: 'linear-gradient(270deg, #2d241b 0%, #574634 75%, #826a4f 100%)',
  },
  SILK_ROAD_CANYON: {
    nameMn: 'Торгоны Замын Цайз ба Элсэн Хавцал',
    roadGradient:
      'linear-gradient(180deg, #c29b61 0%, #e0be82 35%, #cfa665 75%, #a1783c 100%)',
    leftWallGradient: 'linear-gradient(90deg, #332215 0%, #5c3e26 75%, #7d5636 100%)',
    rightWallGradient: 'linear-gradient(270deg, #332215 0%, #63442b 75%, #8c6240 100%)',
  },
  ROMAN_FORUM_STREET: {
    nameMn: 'Эртний Ром ба Гантиг Гудамж',
    roadGradient:
      'linear-gradient(180deg, #a8997c 0%, #cfc1a5 35%, #bfb093 75%, #8c7d62 100%)',
    leftWallGradient: 'linear-gradient(90deg, #262320 0%, #47413a 75%, #696056 100%)',
    rightWallGradient: 'linear-gradient(270deg, #262320 0%, #524b42 75%, #756b5e 100%)',
  },
  SENGOKU_CASTLE_LANE: {
    nameMn: 'Дорнын Цайзын Төв Гудамж',
    roadGradient:
      'linear-gradient(180deg, #9e8c6c 0%, #bfa982 35%, #b39b72 75%, #826e4c 100%)',
    leftWallGradient: 'linear-gradient(90deg, #1f1918 0%, #3d2c29 75%, #59403b 100%)',
    rightWallGradient: 'linear-gradient(270deg, #1f1918 0%, #45312d 75%, #664842 100%)',
  },
};

const INITIAL_2X3_SLOTS: BattleSlot2x3State[] = [
  // ENEMY 2x3 FORMATION (6 CARDS)
  {
    slotId: 'E_BACK_0',
    team: 'ENEMY',
    row: 'BACK',
    col: 0,
    heroCode: 'HC_037', // Жугэ Лян
    hpPercent: 95,
    ragePercent: 60,
    attackOrder: 4,
    hasCyanChargeAura: false,
    orbType: 'WIND_GREEN',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'DEF_BREAKER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'E_BACK_1',
    team: 'ENEMY',
    row: 'BACK',
    col: 1,
    heroCode: 'HC_012', // Юлий Цезарь
    hpPercent: 100,
    ragePercent: 90,
    attackOrder: 5,
    hasCyanChargeAura: true,
    orbType: 'EARTH_GOLD',
    tileBuff: 'IMPERIAL_THRONE_RAGE_2X',
    skillArchetype: 'AOE_FINISHER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'E_BACK_2',
    team: 'ENEMY',
    row: 'BACK',
    col: 2,
    heroCode: 'HC_031', // Ода Нобунага
    hpPercent: 92,
    ragePercent: 55,
    attackOrder: 6,
    hasCyanChargeAura: false,
    orbType: 'FIRE_RED',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'HP_WHITTLER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'E_FRONT_0',
    team: 'ENEMY',
    row: 'FRONT',
    col: 0,
    heroCode: 'HC_034', // Гуань Юй
    hpPercent: 84,
    ragePercent: 75,
    attackOrder: 2,
    hasCyanChargeAura: false,
    orbType: 'FIRE_RED',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'COLUMN_PIERCER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'E_FRONT_1',
    team: 'ENEMY',
    row: 'FRONT',
    col: 1,
    heroCode: 'HC_014', // Леонид
    hpPercent: 35, // Бага амьтай дайсан (Анубисын Хар Чоноор шууд устгаж туршихад бэлэн!)
    ragePercent: 85,
    attackOrder: 1,
    hasCyanChargeAura: false,
    orbType: 'SKY_BLUE',
    tileBuff: 'VANGUARD_CENTER_DEF_25',
    skillArchetype: 'FRONTLINE_GUARD',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'E_FRONT_2',
    team: 'ENEMY',
    row: 'FRONT',
    col: 2,
    heroCode: 'HC_023', // Доголон Төмөр
    hpPercent: 88,
    ragePercent: 95,
    attackOrder: 3,
    hasCyanChargeAura: true,
    orbType: 'EARTH_GOLD',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'COLUMN_PIERCER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },

  // PLAYER 2x3 FORMATION (6 CARDS)
  {
    slotId: 'P_FRONT_0',
    team: 'PLAYER',
    row: 'FRONT',
    col: 0,
    heroCode: 'HC_003', // Сүбээдэй
    hpPercent: 92,
    ragePercent: 85,
    attackOrder: 4,
    hasCyanChargeAura: true,
    orbType: 'FIRE_RED',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'COLUMN_PIERCER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'P_FRONT_1',
    team: 'PLAYER',
    row: 'FRONT',
    col: 1,
    heroCode: 'HC_001', // Чингис Хаан (15% HP!)
    hpPercent: 15,
    ragePercent: 100,
    attackOrder: 3,
    hasCyanChargeAura: true,
    orbType: 'EARTH_GOLD',
    tileBuff: 'VANGUARD_CENTER_DEF_25',
    skillArchetype: 'AOE_FINISHER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'P_FRONT_2',
    team: 'PLAYER',
    row: 'FRONT',
    col: 2,
    heroCode: 'CAND_017', // Скипион Африкан
    hpPercent: 96,
    ragePercent: 90,
    attackOrder: 5,
    hasCyanChargeAura: true,
    orbType: 'EARTH_GOLD',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'COLUMN_PIERCER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'P_BACK_0',
    team: 'PLAYER',
    row: 'BACK',
    col: 0,
    heroCode: 'HC_033', // 1-рт: Сүн Цзы
    hpPercent: 100,
    ragePercent: 100,
    attackOrder: 1,
    hasCyanChargeAura: true,
    orbType: 'WIND_GREEN',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'DEF_BREAKER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'P_BACK_1',
    team: 'PLAYER',
    row: 'BACK',
    col: 1,
    heroCode: 'HC_004', // Боорчи (100% HP Танк)
    hpPercent: 100,
    ragePercent: 75,
    attackOrder: 6,
    hasCyanChargeAura: false,
    orbType: 'SKY_BLUE',
    tileBuff: 'IMPERIAL_THRONE_RAGE_2X',
    skillArchetype: 'FRONTLINE_GUARD',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
  {
    slotId: 'P_BACK_2',
    team: 'PLAYER',
    row: 'BACK',
    col: 2,
    heroCode: 'HC_005', // 2-рт: Зэв
    hpPercent: 100,
    ragePercent: 95,
    attackOrder: 2,
    hasCyanChargeAura: false,
    orbType: 'WIND_GREEN',
    tileBuff: 'CAVALRY_FLANK_SPD_20',
    skillArchetype: 'HP_WHITTLER',
    hasDefenseDebuff: false,
    isStunned: false,
    sacrificedTurnThisRound: false,
  },
];

export const NinjaAwakensBattleStyleStudio: React.FC = () => {
  const [popOutMode, setPopOutMode] = useState<boolean>(true);
  const [showTileBuffBadges] = useState<boolean>(true);
  const [showAttackOrderBadges] = useState<boolean>(true);
  const [battleSpeed, setBattleSpeed] = useState<1 | 2 | 3>(2);
  const [isAutoBattle, setIsAutoBattle] = useState<boolean>(false);
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [chestCount, setChestCount] = useState<number>(1);
  const [coinCount, setCoinCount] = useState<number>(350);

  // ===========================================================================
  // 1. 12 DYNAMIC BATTLEFIELDS & CLAN WAR TERRITORIES STATE
  // ===========================================================================
  const [selectedBattlefieldId, setSelectedBattlefieldId] =
    useState<DynamicBattlefield12Id>('ENV_01_MONGOL_STEPPE');
  const [battlefieldTierFilter, setBattlefieldTierFilter] = useState<
    'ALL_12' | 'CORE_6' | 'EXPANSION_6'
  >('ALL_12');
  const [showWeatherFx, setShowWeatherFx] = useState<boolean>(true);
  const [showPaintedArenaBg, setShowPaintedArenaBg] = useState<boolean>(true);
  const [previewLightbox, setPreviewLightbox] = useState<{
    titleMn: string;
    subtitleMn: string;
    imageUrl: string;
    aspect: '9:16' | '1:1';
  } | null>(null);

  const activeBattlefield = useMemo(
    () => DYNAMIC_BATTLEFIELDS_12[selectedBattlefieldId],
    [selectedBattlefieldId]
  );

  const filteredBattlefieldsList = useMemo(() => {
    if (battlefieldTierFilter === 'CORE_6') {
      return DYNAMIC_BATTLEFIELDS_12_LIST.filter((e) => e.categoryGroup === 'CORE_6');
    }
    if (battlefieldTierFilter === 'EXPANSION_6') {
      return DYNAMIC_BATTLEFIELDS_12_LIST.filter((e) => e.categoryGroup === 'EXPANSION_6');
    }
    return DYNAMIC_BATTLEFIELDS_12_LIST;
  }, [battlefieldTierFilter]);

  // ===========================================================================
  // 2. TACTICAL SWAP 4 HARD CONSTRAINTS STATE
  // ===========================================================================
  const [isBossBattleMode, setIsBossBattleMode] = useState<boolean>(false);
  const maxSwapTickets = isBossBattleMode ? 2 : 1;
  const [remainingSwapTickets, setRemainingSwapTickets] = useState<number>(1);

  // ===========================================================================
  // 3. SACRED BANNER & MYTHIC BEAST ("7 ДАХЬ НУУЦ ЗЭВСЭГ") STATE
  // - Default activation mode: MANUAL (Гараар дарж ашиглах · user preference!)
  // - Can also toggle to AUTO (100% хүрмэгц автоматаар дуудах)
  // ===========================================================================
  const [selectedSacredBannerId, setSelectedSacredBannerId] =
    useState<SacredBannerId>('NINE_BLACK_SULD');
  const [bannerCastMode, setBannerCastMode] = useState<'MANUAL' | 'AUTO'>('MANUAL');
  const [bannerStarLevel, setBannerStarLevel] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [sacredBannerGauge, setSacredBannerGauge] = useState<number>(100); // Starts at 100% so user can immediately click and test the Summon Cutscene!
  const [activeSummonCutscene, setActiveSummonCutscene] =
    useState<SacredBannerSpec | null>(null);

  const [selectedTheme, setSelectedTheme] = useState<BattlefieldThemeKey>('KARAKORUM_CITADEL');
  const [selectedSlotId, setSelectedSlotId] = useState<string>('P_FRONT_1');
  const [activeAttackOrderStep, setActiveAttackOrderStep] = useState<number>(1);
  const [highlightedPierceCol, setHighlightedPierceCol] = useState<ColumnIndex | null>(1);
  const [combatLogMn, setCombatLogMn] = useState<string[]>([
    '🏞️ [Амьд Тулааны Талбар #1 · Хархорум]: "Монголын Өргөн Тал" идэвхтэй байна! Морьт цэрэг & Тал нутгийн баатрууд 🔼 +25% Хүч ба Хурд авч, Хүнд явган цэрэг 🔽 -15% удааширлаа!',
    '⚡ [7 Дахь Нууц Зэвсэг Бэлэн · 100%]: Баруун доод буланд "Есөн Хөлт Хар Сүлд" 100% дүүрсэн байна! MANUAL горимд байгаа тул та хэрэгтэй үедээ өөрөө дарж дуудаарай!',
  ]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [slots, setSlots] = useState<BattleSlot2x3State[]>(INITIAL_2X3_SLOTS);

  const sacredBannersList = useMemo(() => Object.values(SACRED_BANNERS_6), []);
  const activeSacredBanner = useMemo(
    () => SACRED_BANNERS_6[selectedSacredBannerId],
    [selectedSacredBannerId]
  );

  const heroMap = useMemo(() => {
    const map: Record<string, Unified180HeroRecord> = {};
    for (const h of UNIFIED_220_FULL_HERO_CARDS_DATABASE) {
      map[h.bibleCode] = h;
      map[h.bibleCode.replace('_', '')] = h;
    }
    return map;
  }, []);

  const selectedSlot = useMemo(() => {
    return slots.find((s) => s.slotId === selectedSlotId) || slots[7];
  }, [slots, selectedSlotId]);

  const selectedHero = useMemo(() => {
    return heroMap[selectedSlot.heroCode] || UNIFIED_220_FULL_HERO_CARDS_DATABASE[0];
  }, [heroMap, selectedSlot]);

  const isSlotProtectedByFrontline = (slot: BattleSlot2x3State): boolean => {
    if (slot.row !== 'BACK') return false;
    const frontAlly = slots.find(
      (s) => s.team === slot.team && s.row === 'FRONT' && s.col === slot.col
    );
    return Boolean(frontAlly && frontAlly.hpPercent > 0);
  };

  // ===========================================================================
  // 1-CLICK CLAN WAR CITY AUTO-LINEUP DEPLOY (SHOWS WHY ALL 180 HEROES MATTER!)
  // ===========================================================================
  const handleDeployClanWarRecommendedLineup = (env: DynamicBattlefield12Spec) => {
    setSelectedBattlefieldId(env.id);
    const lineup = env.recommendedHeroCodes;
    const playerSlotIds = [
      'P_FRONT_0',
      'P_FRONT_1',
      'P_FRONT_2',
      'P_BACK_0',
      'P_BACK_1',
      'P_BACK_2',
    ];
    const orbCycle: BattleOrbElement[] = [
      'FIRE_RED',
      'EARTH_GOLD',
      'SKY_BLUE',
      'WIND_GREEN',
      'EARTH_GOLD',
      'FIRE_RED',
    ];
    const archCycle: CombatSkillArchetype[] = [
      'COLUMN_PIERCER',
      'FRONTLINE_GUARD',
      'COLUMN_PIERCER',
      'DEF_BREAKER',
      'AOE_FINISHER',
      'HP_WHITTLER',
    ];

    setSlots((prev) =>
      prev.map((s) => {
        if (s.team !== 'PLAYER') return s;
        const pIdx = playerSlotIds.indexOf(s.slotId);
        const newHeroCode = lineup[pIdx] || s.heroCode;
        return {
          ...s,
          heroCode: newHeroCode,
          hpPercent: 100,
          ragePercent: 90,
          hasCyanChargeAura: true,
          orbType: orbCycle[pIdx] || s.orbType,
          skillArchetype: archCycle[pIdx] || s.skillArchetype,
          sacrificedTurnThisRound: false,
          isStunned: false,
        };
      })
    );

    const names = lineup
      .map((code: string) => heroMap[code]?.nameMn || code)
      .slice(0, 6)
      .join(', ');

    setCombatLogMn((prev) => [
      `🏰 [Клан Дайны Хот: ${env.clanWarCityMn} · "${env.nameMn}"]: Тус хотын газар оронд 🔼 ${env.buffTitleMn} давуу тал авах шилдэг 6 баатар (${names}) 2×3 талбарт өрөгдлөө!`,
      ...prev.slice(0, 5),
    ]);
  };

  // ===========================================================================
  // SUMMON SACRED BANNER / MYTHIC BEAST (AT 100% GAUGE)
  // WITH 9 COMBAT CLASS SYNERGY (+5% per matching ally) & COUNTER/WEAKNESS (+25% / -20%)
  // ===========================================================================
  const handleSummonSacredBanner = (banner: SacredBannerSpec = activeSacredBanner) => {
    if (sacredBannerGauge < 100) {
      setCombatLogMn((prev) => [
        `⚠️ [Сүлд Дуудахад Энерги Хүрэлцэхгүй]: Сүлдний зураас 100% дүүрсэн байх шаардлагатай (Одоо: ${sacredBannerGauge}%). Баатрууд цохих бүрт +25% цэнэглэгдэнэ!`,
        ...prev.slice(0, 5),
      ]);
      return;
    }

    const starMultiplier = 1 + (bannerStarLevel - 1) * 0.12; // 1★..5★ scales power up to +48%

    // Count how many PLAYER heroes match this Sacred Banner's favoredCombatClasses
    const matchingAllyCount = slots.filter((s) => {
      if (s.team !== 'PLAYER' || s.hpPercent <= 0) return false;
      const h = heroMap[s.heroCode];
      const cls = resolveHeroPrimaryClassId9(s.heroCode, h?.roleClassMn || '');
      return banner.favoredCombatClasses.includes(cls);
    }).length;
    const allySynergyMultiplier = 1 + Math.min(0.2, matchingAllyCount * 0.05);

    const computeEnemyClassMultiplier = (enemySlot: BattleSlot2x3State): number => {
      const eh = heroMap[enemySlot.heroCode];
      const eClass = resolveHeroPrimaryClassId9(enemySlot.heroCode, eh?.roleClassMn || '');
      if (banner.counteredEnemyClasses.includes(eClass)) return 1.25;
      if (banner.weakAgainstEnemyClasses.includes(eClass)) return 0.8;
      return 1.0;
    };

    setSacredBannerGauge(0);
    setActiveSummonCutscene(banner);
    setTimeout(() => {
      setActiveSummonCutscene(null);
    }, 2400);

    const favoredLabels = banner.favoredCombatClasses
      .map((cid) => `${COMBAT_CLASS_BADGE_MAP[cid]?.iconEmoji || ''}${COMBAT_CLASS_BADGE_MAP[cid]?.nameMn || cid}`)
      .join(', ');
    const synergyTag =
      matchingAllyCount > 0
        ? ` [Багийн ${matchingAllyCount} ${favoredLabels} дэмжлэг +${Math.min(20, matchingAllyCount * 5)}%]`
        : '';

    let logMsg = '';

    if (banner.id === 'NINE_BLACK_SULD') {
      const baseDmg = 30 * starMultiplier * allySynergyMultiplier;
      setSlots((prev) =>
        prev.map((s) => {
          if (s.team !== 'ENEMY') return s;
          const mult = computeEnemyClassMultiplier(s);
          return { ...s, hpPercent: Math.max(5, s.hpPercent - Math.round(baseDmg * mult)) };
        })
      );
      logMsg = `⚡ [СҮЛД ДУУДЛАГА · ${banner.nameMn} (${bannerStarLevel}★)]${synergyTag}: "${banner.activeSkillNameMn}" бууж дайсны Харваач/Их буу/Стратегичид 🔼 +25% давуу цохилт, Танк/Жадчинд 🔽 -20% цохилт хийлээ!`;
    } else if (banner.id === 'NINE_WHITE_SULD') {
      const healAmt = Math.round(45 * starMultiplier * allySynergyMultiplier);
      setSlots((prev) =>
        prev.map((s) =>
          s.team === 'PLAYER'
            ? {
                ...s,
                hpPercent: Math.min(100, s.hpPercent + healAmt),
                hasCyanChargeAura: true,
                hasDefenseDebuff: false,
                isStunned: false,
              }
            : s
        )
      );
      logMsg = `☀️ [СҮЛД ДУУДЛАГА · ${banner.nameMn} (${bannerStarLevel}★)]${synergyTag}: "${banner.activeSkillNameMn}" ивээж манай бүх 6 баатрыг +${healAmt}% HP эмчилж, Илдчин/Морьт цэргийн дебаффыг ариусгаж алтан бамбай үүсгэлээ!`;
    } else if (banner.id === 'ROMAN_GOLDEN_AQUILA') {
      const baseDmg = 28 * starMultiplier * allySynergyMultiplier;
      setSlots((prev) =>
        prev.map((s) => {
          if (s.team !== 'ENEMY' || s.row !== 'FRONT') return s;
          const mult = computeEnemyClassMultiplier(s);
          return {
            ...s,
            hpPercent: Math.max(5, s.hpPercent - Math.round(baseDmg * mult)),
            hasDefenseDebuff: true,
          };
        })
      );
      logMsg = `🦅 [СҮЛД ДУУДЛАГА · ${banner.nameMn} (${bannerStarLevel}★)]${synergyTag}: Алтан бүргэд дайсны урд эгнээний Морьт/Илдчний хуягийг 🔼 +25% хүчээр хагалж (DEF -30%) цохилоо!`;
    } else if (banner.id === 'EASTERN_IMPERIAL_DRAGON') {
      const baseDmg = 36 * starMultiplier * allySynergyMultiplier;
      setSlots((prev) =>
        prev.map((s) => {
          if (s.team !== 'ENEMY' || s.row !== 'BACK') return s;
          const mult = computeEnemyClassMultiplier(s);
          return { ...s, hpPercent: Math.max(5, s.hpPercent - Math.round(baseDmg * mult)) };
        })
      );
      logMsg = `🐉 [СҮЛД ДУУДЛАГА · ${banner.nameMn} (${bannerStarLevel}★)]${synergyTag}: Галт луу урд халхавчийг давж дайсны арын эгнээний Эмч/Харваач/Стратегичийг 🔼 +25% давуу галаар шатаалаа!`;
    } else if (banner.id === 'ANUBIS_BLACK_JACKAL') {
      setSlots((prev) => {
        const enemies = prev.filter((s) => s.team === 'ENEMY' && s.hpPercent > 0);
        if (enemies.length === 0) return prev;
        const lowestEnemy = enemies.reduce((min, cur) =>
          cur.hpPercent < min.hpPercent ? cur : min
        );
        const mult = computeEnemyClassMultiplier(lowestEnemy);
        const execDmg = Math.round(65 * allySynergyMultiplier * mult);
        return prev.map((s) =>
          s.slotId === lowestEnemy.slotId
            ? { ...s, hpPercent: Math.max(0, s.hpPercent - execDmg) }
            : s
        );
      });
      logMsg = `🐺 [СҮЛД ДУУДЛАГА · ${banner.nameMn} (${bannerStarLevel}★)]${synergyTag}: Анубисын үхлийн жинлүүр дайсны хамгийн бага амьтай баатрыг (Эмч/Стратегич/Их бууд 🔼 +25% Execute, Танкад 🔽 -20%) онилж цохилоо!`;
    } else if (banner.id === 'DESERT_FIRE_LION') {
      const baseDmg = 18 * starMultiplier * allySynergyMultiplier;
      setSlots((prev) =>
        prev.map((s) => {
          if (s.team !== 'ENEMY') return s;
          const mult = computeEnemyClassMultiplier(s);
          return {
            ...s,
            hpPercent: Math.max(8, s.hpPercent - Math.round(baseDmg * mult)),
            isStunned: true,
          };
        })
      );
      logMsg = `🦁 [СҮЛД ДУУДЛАГА · ${banner.nameMn} (${bannerStarLevel}★)]${synergyTag}: Элсэн шуурга дайсны Харваач/Их бууг 🔼 +25% сохолж, бүх 6 картыг 1 ээлж алгасууллаа (💫 Mass Stun)!`;
    }

    setCombatLogMn((prev) => [logMsg, ...prev.slice(0, 5)]);
  };

  // Switch between Normal Battle (1 Ticket) and Boss Battle (2 Tickets)
  const handleToggleBattleMode = (bossMode: boolean) => {
    setIsBossBattleMode(bossMode);
    setRemainingSwapTickets(bossMode ? 2 : 1);
    setCombatLogMn((prev) => [
      `🎫 [${bossMode ? 'Босс Тулаан' : 'Энгийн Тулаан'}]: Сэлгээний Тасалбар ${bossMode ? '2/2' : '1/1'} болж тохируулагдлаа.`,
      ...prev.slice(0, 5),
    ]);
  };

  // ===========================================================================
  // TACTICAL SWAP (WITH 4 HARD CONSTRAINTS)
  // ===========================================================================
  const handleVerticalColumnTacticalSwap = (col: ColumnIndex) => {
    const colName = col === 0 ? 'Зүүн' : col === 1 ? 'Төв' : 'Баруун';

    if (remainingSwapTickets <= 0) {
      setCombatLogMn((prev) => [
        `⛔ [Сэлгээ Хориглогдлоо · Дүрэм 1]: Сэлгээний Тасалбар дууссан (0/${maxSwapTickets})!`,
        ...prev.slice(0, 5),
      ]);
      return;
    }

    if (sacredBannerGauge < 50) {
      setCombatLogMn((prev) => [
        `⛔ [Сэлгээ Хориглогдлоо · Дүрэм 3]: Их Хааны Зарлиг / Сүлдний Энерги 50%-д хүрээгүй байна (${sacredBannerGauge}% / 50%)!`,
        ...prev.slice(0, 5),
      ]);
      return;
    }

    const frontSlot = slots.find(
      (s) => s.team === 'PLAYER' && s.row === 'FRONT' && s.col === col
    );
    const backSlot = slots.find(
      (s) => s.team === 'PLAYER' && s.row === 'BACK' && s.col === col
    );
    if (!frontSlot || !backSlot) return;

    const frontHero = heroMap[frontSlot.heroCode];
    const backHero = heroMap[backSlot.heroCode];

    setRemainingSwapTickets((t) => Math.max(0, t - 1));
    setSacredBannerGauge((e) => Math.max(0, e - 50));
    setHighlightedPierceCol(col);

    setSlots((prev) =>
      prev.map((s) => {
        if (s.slotId === frontSlot.slotId) {
          return {
            ...s,
            heroCode: backSlot.heroCode,
            hpPercent: backSlot.hpPercent,
            ragePercent: backSlot.ragePercent,
            attackOrder: backSlot.attackOrder,
            orbType: backSlot.orbType,
            skillArchetype: backSlot.skillArchetype,
            sacrificedTurnThisRound: true,
          };
        }
        if (s.slotId === backSlot.slotId) {
          return {
            ...s,
            heroCode: frontSlot.heroCode,
            hpPercent: frontSlot.hpPercent,
            ragePercent: frontSlot.ragePercent,
            attackOrder: frontSlot.attackOrder,
            orbType: frontSlot.orbType,
            skillArchetype: frontSlot.skillArchetype,
            sacrificedTurnThisRound: true,
          };
        }
        return s;
      })
    );

    setCombatLogMn((prev) => [
      `🔄 [${colName} Багана Босоо Сэлгээ]: -1 Тасалбар, -50% Энерги зарцуулав. ${backHero?.nameMn} (${backSlot.hpPercent}% HP) урд Тэргүүн шугаманд бамбай болж, ${frontHero?.nameMn} (${frontSlot.hpPercent}% HP) хойд эгнээнд Халхавчинд орж аврагдлаа! (⏸️ Хоёулаа энэ ээлжинд өнжинө)`,
      ...prev.slice(0, 5),
    ]);
  };

  // ===========================================================================
  // EXECUTE NEXT STEP IN PLAYER'S 1 ➡️ 6 ATTACK ORDER COMBO
  // Charges Sacred Banner Gauge (+25% per attack).
  // If Banner Cast Mode == 'AUTO' and Gauge reaches 100%, auto-summons!
  // If Banner Cast Mode == 'MANUAL', waits for player to click at the best moment!
  // ===========================================================================
  const handleExecuteNextAttackOrderStep = () => {
    const attackerSlot = slots.find(
      (s) => s.team === 'PLAYER' && s.attackOrder === activeAttackOrderStep && s.hpPercent > 0
    );

    const advanceStep = () => {
      const nextStep = activeAttackOrderStep >= 6 ? 1 : activeAttackOrderStep + 1;
      setActiveAttackOrderStep(nextStep);
      if (nextStep === 1) {
        setCurrentRound((r) => (r >= 30 ? 1 : r + 1));
        setSlots((prev) =>
          prev.map((s) => ({
            ...s,
            sacrificedTurnThisRound: false,
            isStunned: false,
          }))
        );
      }
    };

    if (!attackerSlot) {
      advanceStep();
      return;
    }

    const attackerHero =
      heroMap[attackerSlot.heroCode] || UNIFIED_220_FULL_HERO_CARDS_DATABASE[0];

    if (attackerSlot.sacrificedTurnThisRound) {
      setSelectedSlotId(attackerSlot.slotId);
      setCombatLogMn((prev) => [
        `⏸️ [Цохилт #${activeAttackOrderStep} Өнжив · Turn Cost]: ${attackerHero.nameMn} энэ ээлжинд байрлал сольсон тул дайсан руу довтлолгүй ээлжээ өнгөрөөлөө!`,
        ...prev.slice(0, 5),
      ]);
      advanceStep();
      return;
    }

    const terrainMod = evaluateHeroTerrainModifier(
      attackerHero.bibleCode,
      attackerHero.roleClassMn,
      attackerHero.factionCode,
      activeBattlefield
    );
    const terrainMultiplier = 1 + terrainMod.deltaPct / 100;

    let logLine = '';

    setSlots((prev) =>
      prev.map((slot) => {
        if (slot.slotId === attackerSlot.slotId) {
          const rageGain = slot.tileBuff === 'IMPERIAL_THRONE_RAGE_2X' ? 40 : 20;
          return {
            ...slot,
            ragePercent: Math.min(100, slot.ragePercent + rageGain),
          };
        }

        if (slot.team === 'ENEMY' && slot.hpPercent > 0) {
          if (attackerSlot.skillArchetype === 'DEF_BREAKER') {
            const dmg = Math.max(5, Math.round(10 * terrainMultiplier));
            return {
              ...slot,
              hasDefenseDebuff: true,
              hpPercent: Math.max(10, slot.hpPercent - dmg),
            };
          }
          if (attackerSlot.skillArchetype === 'HP_WHITTLER') {
            const baseDmg = slot.hasDefenseDebuff ? 26 : 15;
            const dmg = Math.max(5, Math.round(baseDmg * terrainMultiplier));
            return {
              ...slot,
              hpPercent: Math.max(8, slot.hpPercent - dmg),
            };
          }
          if (attackerSlot.skillArchetype === 'AOE_FINISHER') {
            const baseDmg = slot.hasDefenseDebuff ? 38 : 22;
            const dmg = Math.max(5, Math.round(baseDmg * terrainMultiplier));
            return {
              ...slot,
              hpPercent: Math.max(0, slot.hpPercent - dmg),
              hasDefenseDebuff: false,
            };
          }
          if (attackerSlot.skillArchetype === 'COLUMN_PIERCER') {
            if (slot.col === attackerSlot.col) {
              const dmg = Math.max(8, Math.round(32 * terrainMultiplier));
              return {
                ...slot,
                hpPercent: Math.max(5, slot.hpPercent - dmg),
              };
            }
            return slot;
          }
          if (attackerSlot.skillArchetype === 'FRONTLINE_GUARD') {
            if (slot.col === attackerSlot.col && slot.row === 'FRONT') {
              const dmg = Math.max(5, Math.round(18 * terrainMultiplier));
              return {
                ...slot,
                hpPercent: Math.max(10, slot.hpPercent - dmg),
              };
            }
            return slot;
          }
        }
        return slot;
      })
    );

    const terrainTag =
      terrainMod.status === 'BUFFED'
        ? ` [${terrainMod.shortTagMn} Газар орны бонус!]`
        : terrainMod.status === 'PENALIZED'
          ? ` [${terrainMod.shortTagMn} Газар орны саад]`
          : '';

    if (attackerSlot.skillArchetype === 'DEF_BREAKER') {
      setHighlightedPierceCol(null);
      logLine = `1️⃣ [Цохилт #${activeAttackOrderStep} · ${attackerHero.nameMn}]${terrainTag}: Дайсны Хамгаалалтыг -30% бууруулж, Сүлдний зураасыг +25% цэнэглэлээ!`;
    } else if (attackerSlot.skillArchetype === 'HP_WHITTLER') {
      setHighlightedPierceCol(null);
      logLine = `2️⃣ [Цохилт #${activeAttackOrderStep} · ${attackerHero.nameMn}]${terrainTag}: Сумны мөндөр буулгаж дайсны цусыг багасгалаа (+25% Сүлд цэнэг)!`;
    } else if (attackerSlot.skillArchetype === 'AOE_FINISHER') {
      setHighlightedPierceCol(null);
      logLine = `3️⃣ [Цохилт #${activeAttackOrderStep} · ${attackerHero.nameMn}]${terrainTag}: Тэнгэрийн Ташуур буулгаж дайснуудыг гүйцээлээ (+25% Сүлд цэнэг)!`;
    } else if (attackerSlot.skillArchetype === 'COLUMN_PIERCER') {
      setHighlightedPierceCol(attackerSlot.col);
      const colName =
        attackerSlot.col === 0 ? 'Зүүн' : attackerSlot.col === 1 ? 'Төв' : 'Баруун';
      logLine = `⚡ [Цохилт #${activeAttackOrderStep} · ${attackerHero.nameMn}]${terrainTag}: "${colName} Баганын Нэвт Зүсэлт" хийж урд+хойд 2 картыг зэрэг зүслээ!`;
    } else {
      setHighlightedPierceCol(attackerSlot.col);
      logLine = `🛡️ [Цохилт #${activeAttackOrderStep} · ${attackerHero.nameMn}]${terrainTag}: Тэргүүн шугамнаас дайсны урд халхавчийг мөргөлөө!`;
    }

    const nextGauge = Math.min(100, sacredBannerGauge + 25);
    setSacredBannerGauge(nextGauge);
    setCombatLogMn((prev) => [logLine, ...prev.slice(0, 5)]);
    setSelectedSlotId(attackerSlot.slotId);
    setCoinCount((c) => c + 95);

    // If Banner Cast Mode is AUTO and Gauge hit 100%, auto-trigger the Sacred Banner!
    if (bannerCastMode === 'AUTO' && nextGauge >= 100) {
      setTimeout(() => {
        handleSummonSacredBanner(activeSacredBanner);
      }, 350);
    }

    advanceStep();
  };

  const handleChangeAttackOrder = (slotId: string, newOrder: number) => {
    setSlots((prev) => {
      const targetSlot = prev.find((s) => s.slotId === slotId);
      if (!targetSlot || targetSlot.team !== 'PLAYER') return prev;
      const oldOrder = targetSlot.attackOrder;
      return prev.map((s) => {
        if (s.team !== 'PLAYER') return s;
        if (s.slotId === slotId) return { ...s, attackOrder: newOrder };
        if (s.attackOrder === newOrder) return { ...s, attackOrder: oldOrder };
        return s;
      });
    });
  };

  const handleResetBattle = () => {
    setSlots(INITIAL_2X3_SLOTS);
    setCurrentRound(1);
    setActiveAttackOrderStep(1);
    setHighlightedPierceCol(1);
    setRemainingSwapTickets(isBossBattleMode ? 2 : 1);
    setSacredBannerGauge(100);
    setActiveSummonCutscene(null);
    setCombatLogMn([
      `🏞️ [${activeBattlefield.preBattleTopBannerTextMn}]: Клан дайны "${activeBattlefield.clanWarCityMn}" хотын талбар идэвхтэй байна!`,
      `⚡ [Сүлд 100% Бэлэн · ${activeSacredBanner.nameMn}]: Баруун доод булангийн Сүлдний товч дээр дарж эсвэл 50% энергиэр Босоо Сэлгээ хийгээрэй!`,
    ]);
  };

  useEffect(() => {
    if (!isAutoBattle) return;
    const intervalMs = battleSpeed === 3 ? 1600 : battleSpeed === 2 ? 2400 : 3400;
    const timer = setInterval(() => {
      handleExecuteNextAttackOrderStep();
    }, intervalMs);
    return () => clearInterval(timer);
  });

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Unity 6 C# Script for the 12 Dynamic Battlefields + 6 Sacred Banners
  const unitySacredBannerScript = useMemo(() => {
    return `using System;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// 12 Төрлийн "Амьд Тулааны Талбар" (Dynamic Battlefield) + "6 Домогт Сүлд" (Sacred Banners).
/// Тулаан болон Клан Дайны (Clan War) хот бүрийн газар орны бонус (+25%..+35%) ба
/// цаг агаарын саад (-15%..-20%)-ийг 2x3 талбарын 12 карт дээр шууд тооцоолно.
/// </summary>
public enum DynamicBattlefieldId
{
    Env01_MongolSteppe_Karakorum,       // 1. Монголын Өргөн Тал (+25% Морьт цэрэг | -15% Хүнд явган)
    Env02_DesertGobi_BaghdadCairo,      // 2. Элсэн Цөл ба Говь (+30% CRIT Цөл | -20% Харваач онох)
    Env03_GreatWallFortress_Beijing,    // 3. Цагаан Хэрэм / Цайз (+25% Харваач/Жадчин | -20% Морьт)
    Env04_HighMountainGorge_Thermopylae,// 4. Өндөр Уулс ба Хавцал (+25% Танк/Илдчин DEF | -15% Их буу)
    Env05_NavalDeck_HansanBosporus,     // 5. Далайн Эрэг ба Усан Онгоц (+30% Усан флот/Галт зэвсэг | -20% Морьт)
    Env06_NightForestMist_KyotoIga,     // 6. Шөнийн Ой ба Манан (2x Эхний цохилт Ассасин | -15% Эмч)
    Env07_FrozenSteppeLake_Novgorod,    // 7. Цаст Талын Өвөл (+20% SPD/DEF Монгол & Хойд зүг | -20% Хүнд хуягт)
    Env08_TropicalJungleTemple_Delhi,   // 8. Халуун Ширэнгэн Ой (+25% ATK Заан/Жадчин | -15% Морьт)
    Env09_AfricanSavanna_Timbuktu,      // 9. Африкийн Саванна (+25% SPD/CRIT Илдчин/Жадчин | -15% Бүслэлт)
    Env10_RomanColosseum_Rome,          // 10. Ромын Колизей (+30% Rage Хаад/Илдчин | -15% Отолт)
    Env11_DarkCastleThunder_Bran,       // 11. Харанхуй Цайз (+25% Цус сорох/Босогчид | -15% Энгийн эмчилгээ)
    Env12_NewWorldCanyon_YorktownAndes  // 12. Шинэ Тивийн Хавцал (+30% Буучин/Харваач нэвтлэлт | -15% Модон бамбай)
}

public class DynamicBattlefieldController : MonoBehaviour
{
    [Header("Active Dynamic Battlefield & Clan War City")]
    public DynamicBattlefieldId activeBattlefield = DynamicBattlefieldId.Env01_MongolSteppe_Karakorum;
    public Text topHudTerrainBannerText;
    public ParticleSystem weatherParticleSystem;

    public float GetHeroTerrainMultiplier(string heroCode, string roleClass, string factionCode)
    {
        // Газар оронд тохирсон баатруудад +25%..+35% (1.25f..1.35f),
        // тохироогүй баатруудад -15%..-20% (0.80f..0.85f) үржүүлэгч буцаана.
        return 1.25f;
    }
}`;
  }, []);

  const canSwapNow = remainingSwapTickets > 0 && sacredBannerGauge >= 50;
  const isBannerReady100 = sacredBannerGauge >= 100;

  // Render subtle 2D weather overlay inside the 9:16 screen
  const renderWeatherOverlay = () => {
    if (!showWeatherFx) return null;
    const fx = activeBattlefield.weatherFxType;
    return (
      <div
        className="absolute inset-0 pointer-events-none z-15 overflow-hidden"
        style={{
          background: activeBattlefield.weatherTintCss,
        }}
      >
        <div className="absolute top-14 right-2 px-1.5 py-0.5 rounded bg-black/65 border border-white/15 text-[7.5px] font-mono text-slate-200 flex items-center gap-1">
          <CloudSnow className="w-2.5 h-2.5 text-amber-300" />
          <span>{activeBattlefield.weatherNameMn}</span>
        </div>

        {(fx === 'BLIZZARD_SNOW' ||
          fx === 'SANDSTORM_DRIFT' ||
          fx === 'THUNDER_RAIN') && (
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                fx === 'BLIZZARD_SNOW'
                  ? 'radial-gradient(#ffffff 1px, transparent 1px), radial-gradient(#bae6fd 1px, transparent 1px)'
                  : fx === 'SANDSTORM_DRIFT'
                    ? 'repeating-linear-gradient(-22deg, transparent, transparent 14px, rgba(251,191,36,0.22) 15px, transparent 18px)'
                    : 'repeating-linear-gradient(-65deg, transparent, transparent 22px, rgba(168,85,247,0.25) 23px, transparent 25px)',
              backgroundSize: fx === 'BLIZZARD_SNOW' ? '26px 26px' : '100% 100%',
            }}
          />
        )}
      </div>
    );
  };

  // Render a single 2x3 Pop-Out Battle Card Token
  const render2x3BattleCard = (slot: BattleSlot2x3State) => {
    const hero = heroMap[slot.heroCode] || UNIFIED_220_FULL_HERO_CARDS_DATABASE[0];
    const heroClass9 = resolveHeroPrimaryClassId9(hero.bibleCode, hero.roleClassMn);
    const classBadge9 = COMBAT_CLASS_BADGE_MAP[heroClass9];
    const portraitUrl =
      hero.dedicatedAiPortraitUrl ||
      hero.factionPaintedPortraitUrl ||
      hero.bespokeSvgPortraitUrl;
    const orbSpec = ORB_VISUAL_MAP[slot.orbType];
    const tileSpec = TILE_BUFF_META[slot.tileBuff];
    const isSelected = slot.slotId === selectedSlotId;
    const isProtectedBack = isSlotProtectedByFrontline(slot);
    const isNextAttacker =
      slot.team === 'PLAYER' && slot.attackOrder === activeAttackOrderStep;
    const isColumnHighlighted =
      highlightedPierceCol !== null && slot.col === highlightedPierceCol;
    const isDangerLowHp = slot.hpPercent <= 20;

    const terrainEval = evaluateHeroTerrainModifier(
      hero.bibleCode,
      hero.roleClassMn,
      hero.factionCode,
      activeBattlefield
    );

    return (
      <div
        key={slot.slotId}
        onClick={() => setSelectedSlotId(slot.slotId)}
        className={`relative select-none cursor-pointer transition-all duration-200 ${
          isSelected
            ? 'scale-105 z-30'
            : isNextAttacker
              ? 'scale-103 z-20'
              : 'hover:scale-102 z-10'
        }`}
        style={{
          width: '88px',
          height: '104px',
        }}
      >
        {/* TILE BUFF FLOOR AURA */}
        <div
          className="absolute -inset-x-1 -bottom-1 h-4 rounded-full pointer-events-none opacity-80"
          style={{
            background: `radial-gradient(ellipse at center, ${tileSpec.borderCss} 0%, transparent 75%)`,
          }}
        />

        {/* LOW HP DANGER PULSE */}
        {isDangerLowHp && (
          <div
            className="absolute -inset-2 rounded-2xl pointer-events-none animate-ping opacity-60"
            style={{
              background:
                'radial-gradient(circle, rgba(239,68,68,0.85) 0%, transparent 70%)',
            }}
          />
        )}

        {/* CYAN / GOLD SKILL CHARGE BACKLIGHT AURA */}
        {slot.hasCyanChargeAura && !slot.sacrificedTurnThisRound && (
          <div
            className="absolute -inset-2 rounded-2xl pointer-events-none animate-pulse"
            style={{
              background:
                slot.tileBuff === 'IMPERIAL_THRONE_RAGE_2X'
                  ? 'radial-gradient(circle, rgba(250,204,21,0.85) 0%, rgba(234,179,8,0.45) 50%, transparent 75%)'
                  : 'radial-gradient(circle, rgba(34,211,238,0.85) 0%, rgba(6,182,212,0.5) 48%, transparent 75%)',
              filter: 'blur(4px)',
            }}
          />
        )}

        {/* COLUMN HIGHLIGHT */}
        {isColumnHighlighted && (
          <div
            className="absolute -inset-1 rounded-xl pointer-events-none border border-sky-400/80"
            style={{
              boxShadow: '0 0 12px rgba(56, 189, 248, 0.55)',
            }}
          />
        )}

        {/* Selected Ring */}
        {isSelected && (
          <div className="absolute -inset-1.5 rounded-xl border-2 border-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.85)] pointer-events-none z-30" />
        )}

        {/* ARCH-TOP TOMBSTONE CARD BACKING PLATE */}
        <div
          className="absolute inset-x-0 bottom-3.5 top-2 rounded-t-[15px] rounded-b-[4px] border-2 overflow-hidden shadow-xl"
          style={{
            borderColor: isDangerLowHp
              ? '#ef4444'
              : terrainEval.status === 'BUFFED'
                ? '#4ade80'
                : terrainEval.status === 'PENALIZED'
                  ? '#f87171'
                  : tileSpec.colorHex,
            background:
              slot.tileBuff === 'IMPERIAL_THRONE_RAGE_2X'
                ? 'linear-gradient(135deg, #422006 0%, #a16207 38%, #fde047 52%, #713f12 72%, #1c1917 100%)'
                : slot.tileBuff === 'VANGUARD_CENTER_DEF_25'
                  ? 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 38%, #93c5fd 52%, #1e3a8a 72%, #090d16 100%)'
                  : 'linear-gradient(135deg, #27382b 0%, #7ca352 38%, #d4d977 52%, #4a6b38 72%, #1a261c 100%)',
            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.35), 0 5px 10px rgba(0,0,0,0.8)',
          }}
        >
          <div className="absolute inset-[2px] rounded-t-[12px] rounded-b-[2px] border border-black/70 pointer-events-none" />
        </div>

        {/* POP-OUT / FRAME-BREAK HERO PORTRAIT */}
        <div
          className={`absolute inset-x-0 bottom-4 flex items-end justify-center pointer-events-none ${
            popOutMode
              ? '-top-3 -left-1 -right-1 overflow-visible'
              : 'top-2.5 left-1 right-1 overflow-hidden rounded-t-[12px]'
          }`}
        >
          <img
            src={portraitUrl}
            alt={hero.nameMn}
            className={`object-cover object-top transition-all duration-300 ${
              slot.sacrificedTurnThisRound || slot.isStunned
                ? 'brightness-75 saturate-50'
                : ''
            } ${
              popOutMode
                ? 'w-[92px] h-[100px] rounded-t-[20px] drop-shadow-[0_4px_5px_rgba(0,0,0,0.95)]'
                : 'w-full h-full'
            }`}
            style={
              popOutMode
                ? {
                    clipPath:
                      'polygon(8% 0%, 92% 0%, 100% 25%, 100% 100%, 0% 100%, 0% 25%)',
                  }
                : undefined
            }
          />
        </div>

        {/* ATTACK ORDER BADGE (1 ➡️ 6) AT TOP-LEFT */}
        {showAttackOrderBadges && (
          <div
            className={`absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full border-2 flex items-center justify-center text-[10px] font-black shadow-lg z-30 pointer-events-none ${
              slot.sacrificedTurnThisRound
                ? 'bg-stone-800 text-stone-400 border-stone-500 line-through'
                : isNextAttacker
                  ? 'bg-amber-400 text-slate-950 border-white ring-2 ring-amber-300 animate-bounce'
                  : slot.team === 'PLAYER'
                    ? 'bg-slate-950 text-amber-300 border-amber-400'
                    : 'bg-stone-900 text-rose-300 border-rose-500/70'
            }`}
          >
            {slot.attackOrder}
          </div>
        )}

        {/* DYNAMIC BATTLEFIELD TERRAIN BUFF / PENALTY BADGE (🔼 +25% / 🔽 -15%) */}
        {terrainEval.status !== 'NEUTRAL' && !isDangerLowHp && (
          <div
            className={`absolute -top-1.5 right-0 px-1 py-0.2 rounded border text-[6.5px] font-mono font-black shadow z-30 pointer-events-none ${
              terrainEval.status === 'BUFFED'
                ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                : 'bg-rose-950/95 border-rose-400 text-rose-200'
            }`}
            title={
              terrainEval.status === 'BUFFED'
                ? activeBattlefield.buffDescriptionMn
                : activeBattlefield.debuffDescriptionMn
            }
          >
            {terrainEval.shortTagMn}
          </div>
        )}

        {/* SACRIFICED TURN THIS ROUND OVERLAY */}
        {slot.sacrificedTurnThisRound && (
          <div className="absolute inset-x-1 top-8 py-0.5 rounded bg-amber-950/95 border border-amber-400 text-[7px] font-mono font-bold text-amber-200 text-center shadow-lg z-30 pointer-events-none">
            ⏸️ Сэлгээ: Өнжинө
          </div>
        )}

        {/* SANDSTORM STUNNED OVERLAY (From Desert Fire Lion!) */}
        {slot.isStunned && (
          <div className="absolute inset-x-1 top-8 py-0.5 rounded bg-orange-950/95 border border-orange-400 text-[7px] font-mono font-bold text-orange-200 text-center shadow-lg z-30 pointer-events-none">
            💫 Элсэн Шуурга: Stun!
          </div>
        )}

        {/* DANGER 15% HP WARNING BADGE */}
        {isDangerLowHp && !slot.sacrificedTurnThisRound && (
          <div className="absolute -top-1.5 right-0 px-1 py-0.5 rounded bg-red-950/95 border border-red-400 text-[7px] font-mono font-black text-red-200 flex items-center gap-0.5 shadow z-30 pointer-events-none animate-bounce">
            ⚠️ {slot.hpPercent}% HP!
          </div>
        )}

        {/* FRONTLINE BLOCK SHIELD ICON ON PROTECTED BACK-ROW CARDS */}
        {isProtectedBack && terrainEval.status === 'NEUTRAL' && (
          <div
            className="absolute -top-1.5 right-0 px-1 py-0.5 rounded bg-sky-950/95 border border-sky-400 text-[7px] font-mono font-bold text-sky-200 flex items-center gap-0.5 shadow z-30 pointer-events-none"
            title="Урд эгнээний Танк амьд байгаа тул энгийн цохилтоос халхавчлагдсан"
          >
            🛡️Халхавч
          </div>
        )}

        {/* Defense Broken Debuff Indicator */}
        {slot.hasDefenseDebuff && (
          <div className="absolute top-3 right-0.5 px-1 py-0.2 rounded bg-purple-950/95 border border-purple-400 text-[7px] font-mono font-bold text-purple-200 z-30 pointer-events-none">
            DEF -30%
          </div>
        )}

        {/* TILE BUFF MICRO-BADGE */}
        {showTileBuffBadges && !slot.sacrificedTurnThisRound && !slot.isStunned && (
          <div
            className="absolute top-6 left-0.5 px-1 py-0.2 rounded bg-black/85 border text-[6.5px] font-mono font-bold z-20 pointer-events-none"
            style={{
              color: tileSpec.colorHex,
              borderColor: `${tileSpec.colorHex}88`,
            }}
          >
            {tileSpec.shortBadgeMn}
          </div>
        )}

        {/* LOWER FRAME RIM & HERO NAME */}
        <div
          className="absolute inset-x-0 bottom-3.5 h-5 pointer-events-none border-x-2 border-b border-[#3f3a34]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(12,15,12,0.82) 50%, rgba(8,10,8,0.96) 100%)',
          }}
        />
        <div className="absolute bottom-4 left-1 right-6 pointer-events-none z-20">
          <div className="text-[7.5px] font-extrabold text-white truncate drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
            {classBadge9?.iconEmoji} {hero.nameMn}
          </div>
        </div>

        {/* BOTTOM-RIGHT ELEMENTAL / FACTION ORB */}
        <div className="absolute bottom-4 right-0.5 flex items-center pointer-events-none z-20">
          <div
            className="w-4.5 h-4.5 rounded-full flex items-center justify-center text-[8px] font-black text-white border shadow-lg"
            style={{
              background: orbSpec.bgGradient,
              borderColor: orbSpec.borderColor,
              boxShadow: `0 0 6px ${orbSpec.glowColor}`,
            }}
          >
            {orbSpec.symbol}
          </div>
        </div>

        {/* INTEGRATED BASE DUAL BARS: GREEN HP BAR + GOLD RAGE BAR */}
        <div className="absolute inset-x-0 bottom-0 h-3.5 rounded-xs bg-[#141614] border border-[#4a4e48] p-[1px] flex flex-col gap-[1px] shadow-md z-20">
          <div className="w-full h-1.5 bg-black/80 rounded-[1px] overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${slot.hpPercent}%`,
                background:
                  slot.hpPercent > 50
                    ? 'linear-gradient(180deg, #86efac 0%, #22c55e 55%, #15803d 100%)'
                    : slot.hpPercent > 25
                      ? 'linear-gradient(180deg, #fde047 0%, #eab308 55%, #a16207 100%)'
                      : 'linear-gradient(180deg, #fca5a5 0%, #ef4444 55%, #991b1b 100%)',
              }}
            />
          </div>
          <div className="w-full h-1 bg-black/80 rounded-[1px] overflow-hidden">
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${slot.ragePercent}%`,
                background:
                  'linear-gradient(90deg, #f59e0b 0%, #fde047 65%, #ffffff 100%)',
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  const activeThemeSpec = BATTLEFIELD_THEMES[selectedTheme];
  const playerOrderedSlots = useMemo(() => {
    return slots
      .filter((s) => s.team === 'PLAYER')
      .slice()
      .sort((a, b) => a.attackOrder - b.attackOrder);
  }, [slots]);

  return (
    <section
      id="ninja-awakens-battle-studio"
      className="rounded-2xl border border-amber-500/40 bg-gradient-to-b from-slate-900 via-slate-950 to-stone-950 p-5 sm:p-6 shadow-2xl space-y-6"
    >
      {/* =====================================================================
          TOP HEADER BANNER: 12 ТӨРЛИЙН АМЬД ТУЛААНЫ ТАЛБАР (DYNAMIC BATTLEFIELD)
          + КЛАН ДАЙНЫ ХОТУУД + 6 ДОМОГТ СҮЛД БА ХҮЛЭГ
      ===================================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1.5 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-mono uppercase tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            12 Dynamic Battlefields • Клан Дайны 12 Хот • 6 Домогт Сүлд ба Хүлэг
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            2×3 "Амьд Тулааны Талбар" (12 Газар Орон & Клан Дайны Хотууд) + 6 Домогт Сүлд
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Тулааны арын фон болон цаг агаарын эффект нь зүгээр нэг гоёл бус,{' '}
            <strong className="text-emerald-300">
              тухайн газар оронд зохицсон баатруудад 🔼 +20%..+35% Хүч
            </strong>{' '}
            өгч, тохироогүй цэргүүдэд{' '}
            <strong className="text-rose-300">🔽 -15%..-20% саад</strong> учруулдаг{' '}
            <span className="text-amber-200 font-bold">"Амьд Талбар" (Dynamic Battlefield)</span>{' '}
            боллоо. Ингэснээр тоглогчид Клан дайны 12 хотыг эзлэхийн тулд ганцхан баг бус,{' '}
            <strong>бүх 272 баатрыг цуглуулж сэлгэн тоглох</strong> урт хугацааны зорилготой болно!
          </p>
        </div>

        {/* Top Right Quick Actions */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => handleDeployClanWarRecommendedLineup(activeBattlefield)}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400 text-emerald-200 text-xs font-black shadow-lg transition cursor-pointer"
          >
            <Swords className="w-3.5 h-3.5 text-emerald-300" />
            <span>⚔️ {activeBattlefield.clanWarCityMn} Хотын 6 Баатрыг Өрөх</span>
          </button>

          <button
            onClick={() => handleSummonSacredBanner(activeSacredBanner)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-black border shadow-xl transition cursor-pointer ${
              isBannerReady100
                ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 text-slate-950 border-white animate-pulse'
                : 'bg-slate-900 text-slate-400 border-slate-700'
            }`}
          >
            <span>{activeSacredBanner.iconEmoji}</span>
            <span>
              {isBannerReady100
                ? `СҮЛД ДУУДАХ (100%): ${activeSacredBanner.shortHudTag}`
                : `Сүлд Цэнэглэх (${sacredBannerGauge}% / 100%)`}
            </span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          SECTION 1: 12 DYNAMIC BATTLEFIELDS & CLAN WAR CITIES EXPLORER
          (6 Core + 6 Expansion Environments with 1-Click Lineup & AI Prompts)
      ===================================================================== */}
      <div className="rounded-xl border border-amber-500/35 bg-slate-900/85 p-4 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" />
              1. Үндсэн 272 Картыг (9 Тулааны Төрөл) Бүрэн Хамрах 12 "Амьд Тулааны Талбар" ба Клан Дайны Хотууд
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Талбар бүр 9 Тулааны Төрлөөс тохирсон төрлүүдэд{' '}
              <span className="text-emerald-300 font-semibold">🔼 +20%..+35% Давуу тал</span> өгч, эсрэг төрлүүдэд{' '}
              <span className="text-rose-300 font-semibold">🔽 -15%..-20% Сул тал</span> үүсгэнэ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
              <button
                onClick={() => setBattlefieldTierFilter('ALL_12')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  battlefieldTierFilter === 'ALL_12'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Бүх 12 Талбар
              </button>
              <button
                onClick={() => setBattlefieldTierFilter('CORE_6')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  battlefieldTierFilter === 'CORE_6'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Үндсэн 1–6
              </button>
              <button
                onClick={() => setBattlefieldTierFilter('EXPANSION_6')}
                className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                  battlefieldTierFilter === 'EXPANSION_6'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Шинэ 7–12 (Өргөтгөсөн)
              </button>
            </div>

            <button
              onClick={() => setShowWeatherFx((v) => !v)}
              className={`px-3 py-1 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                showWeatherFx
                  ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                  : 'bg-slate-950 border-slate-800 text-slate-400'
              }`}
            >
              <CloudSnow className="w-3.5 h-3.5" />
              Цаг Агаарын Эффект: {showWeatherFx ? 'АСААЛТТАЙ' : 'УНТРААСАН'}
            </button>
          </div>
        </div>

        {/* 12 Battlefields Grid with Painted 9:16 Thumbnails */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {filteredBattlefieldsList.map((env) => {
            const isSelected = env.id === selectedBattlefieldId;
            return (
              <div
                key={env.id}
                onClick={() => setSelectedBattlefieldId(env.id)}
                className={`rounded-xl border p-3 flex flex-col justify-between cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-amber-950/30 border-amber-400 shadow-lg shadow-amber-950/40 scale-[1.01]'
                    : 'bg-slate-950/85 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="inline-flex items-center gap-1.5 text-sm font-black text-white">
                      <span>🏞️</span>
                      <span>{env.nameMn}</span>
                    </span>
                    <span
                      className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded border shrink-0 ${
                        env.categoryGroup === 'EXPANSION_6'
                          ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300'
                          : 'bg-amber-500/15 border-amber-400/50 text-amber-300'
                      }`}
                    >
                      {env.categoryGroup === 'EXPANSION_6' ? 'ШИНЭ #7–12' : 'ҮНДСЭН #1–6'}
                    </span>
                  </div>

                  {/* Painted 9:16 Battlefield Preview Banner + Info */}
                  <div className="flex gap-2.5 items-stretch">
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreviewLightbox({
                          titleMn: env.nameMn,
                          subtitleMn: `Клан Дайны Хот: ${env.clanWarCityMn} • ${env.buffTitleMn}`,
                          imageUrl: env.paintedBgUrl,
                          aspect: '9:16',
                        });
                      }}
                      className="relative w-20 aspect-[9/16] rounded-lg overflow-hidden border border-amber-500/50 shrink-0 group bg-slate-900 shadow-md"
                      style={{ background: env.roadGradientCss }}
                      title="Томруулж 9:16 бүтэн зургаар харах"
                    >
                      <img
                        src={env.paintedBgUrl}
                        alt={env.nameMn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 flex items-end justify-between p-1">
                        <span className="text-[8px] font-mono font-bold text-amber-300">
                          9:16 ФОН
                        </span>
                        <Eye className="w-3 h-3 text-white opacity-90" />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1 text-[9.5px]">
                        <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-amber-200 font-mono truncate">
                          🏰 {env.clanWarCityMn}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-200 font-mono truncate">
                          {env.weatherNameMn}
                        </span>
                      </div>

                      <div className="p-2 rounded bg-slate-900/95 border border-slate-800 text-[10px] space-y-1.5">
                        <div className="text-slate-300 line-clamp-2">
                          <strong className="text-amber-300">Босс / Түүх:</strong>{' '}
                          {env.bossesAndFeaturedHeroesMn}
                        </div>
                        <div className="text-emerald-300 font-semibold">
                          🔼 {env.buffTitleMn}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {env.favoredCombatClasses.map((cid) => (
                            <span
                              key={`BF_FAV_${env.id}_${cid}`}
                              className="px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/40 text-[9px] font-mono text-emerald-200"
                            >
                              {COMBAT_CLASS_BADGE_MAP[cid]?.iconEmoji}{' '}
                              {COMBAT_CLASS_BADGE_MAP[cid]?.nameMn}
                            </span>
                          ))}
                        </div>
                        <div className="text-rose-300 font-semibold">
                          🔽 {env.debuffTitleMn}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {env.penalizedCombatClasses.map((cid) => (
                            <span
                              key={`BF_PEN_${env.id}_${cid}`}
                              className="px-1.5 py-0.5 rounded bg-rose-950/90 border border-rose-500/40 text-[9px] font-mono text-rose-200"
                            >
                              {COMBAT_CLASS_BADGE_MAP[cid]?.iconEmoji}{' '}
                              {COMBAT_CLASS_BADGE_MAP[cid]?.nameMn}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeployClanWarRecommendedLineup(env);
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-200 text-[10.5px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                  >
                    <Swords className="w-3 h-3" />
                    Хотын 6 Баатар
                  </button>

                  <a
                    href={env.paintedBgUrl}
                    download={`${env.id.toLowerCase()}_9x16.jpg`}
                    onClick={(e) => e.stopPropagation()}
                    className="py-1.5 px-2 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 border border-sky-500/40 text-sky-200 text-[10.5px] font-bold flex items-center justify-center gap-1 transition"
                    title="9:16 Тулааны талбарын уран зургийг татах"
                  >
                    <Download className="w-3 h-3" />
                    Зураг
                  </a>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(env.painterlyAiPromptEn, `BG_PROMPT_${env.id}`);
                    }}
                    className="py-1.5 px-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-[10.5px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                    title="Polished Painterly Semi-Realistic 9:16 Clean-Center AI Prompt хуулах"
                  >
                    {copiedId === `BG_PROMPT_${env.id}` ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Wand2 className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: THE 6 MYTHIC SACRED BANNERS & BEASTS SELECTOR CARDS
      ===================================================================== */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              2. Сүүлт Мангасыг Орлуулах 6 Домогт Сүлд ба Хүлэг (Дарж Сонгоод Баруун Доод Товчоор Дуудаарай)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Сүлд бүр бүх багт <strong>Байнгын Аура (Passive)</strong> өгч, энерги 100% дүүрэхэд дэлгэц дүүрэн <strong>Сүртэй Дуудлага (Active Summon Cutscene)</strong> хийнэ
            </p>
          </div>

          {/* Star Upgrade (1★ -> 5★) & Manual/Auto Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Manual vs Auto Toggle */}
            <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-amber-500/40">
              <button
                onClick={() => setBannerCastMode('MANUAL')}
                className={`px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                  bannerCastMode === 'MANUAL'
                    ? 'bg-emerald-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Hand className="w-3.5 h-3.5" />
                Гараар Дарах (Manual)
              </button>
              <button
                onClick={() => setBannerCastMode('AUTO')}
                className={`px-3 py-1 rounded-md text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                  bannerCastMode === 'AUTO'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                Авто (Auto 100%)
              </button>
            </div>

            {/* 1★ -> 5★ Star Level Selector */}
            <div className="inline-flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              <span className="text-[11px] font-mono text-slate-400 mr-1">Од:</span>
              {([1, 2, 3, 4, 5] as const).map((star) => (
                <button
                  key={star}
                  onClick={() => setBannerStarLevel(star)}
                  className={`text-xs transition cursor-pointer ${
                    star <= bannerStarLevel ? 'text-amber-400 scale-110' : 'text-slate-700'
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="text-[11px] font-mono text-amber-300 font-bold ml-1">
                {bannerStarLevel}★
              </span>
            </div>
          </div>
        </div>

        {/* 6 Sacred Banner Cards with 1:1 Painted Artwork */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3">
          {sacredBannersList.map((banner) => {
            const isEquipped = banner.id === selectedSacredBannerId;
            return (
              <div
                key={banner.id}
                onClick={() => setSelectedSacredBannerId(banner.id)}
                className={`rounded-xl border p-3 flex flex-col justify-between cursor-pointer transition-all ${
                  isEquipped
                    ? 'bg-amber-950/30 border-amber-400 shadow-lg shadow-amber-950/40 scale-[1.01]'
                    : 'bg-slate-950/85 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-2">
                  {/* 1:1 Painted Sacred Banner Artwork */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewLightbox({
                        titleMn: banner.nameMn,
                        subtitleMn: `${banner.subtitleMn} • Идэвхтэй Хүч: ${banner.activeSkillNameMn}`,
                        imageUrl: banner.paintedImageUrl,
                        aspect: '1:1',
                      });
                    }}
                    className="relative w-full aspect-square rounded-lg overflow-hidden border border-amber-500/40 group bg-slate-900 shadow-lg"
                    style={{ background: banner.cutsceneGradientCss }}
                  >
                    <img
                      src={banner.paintedImageUrl}
                      alt={banner.nameMn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between">
                      <span className="w-6 h-6 rounded-md bg-black/75 border border-white/20 flex items-center justify-center text-sm shadow">
                        {banner.iconEmoji}
                      </span>
                      <span
                        className="text-[9.5px] font-mono font-bold px-2 py-0.5 rounded border shadow"
                        style={{
                          color: banner.accentHex,
                          borderColor: `${banner.accentHex}88`,
                          backgroundColor: 'rgba(2, 6, 23, 0.85)',
                        }}
                      >
                        {isEquipped ? '✓ СОНГОСОН' : `СҮЛД #${banner.number}`}
                      </span>
                    </div>
                    <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 border border-white/20 text-[9px] font-mono text-amber-200 flex items-center gap-1">
                      <Eye className="w-2.5 h-2.5" />
                      <span>Томруулах</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-black text-white leading-snug">
                      {banner.nameMn}
                    </h4>
                    <div className="text-[10px] text-slate-400">{banner.subtitleMn}</div>
                  </div>

                  <div className="p-2 rounded bg-slate-900/90 border border-slate-800 text-[10px] space-y-1.5">
                    <div className="text-amber-300 font-bold">
                      Аура: <span className="text-white font-medium">{banner.teamAuraMn}</span>
                    </div>
                    <div className="text-emerald-300 font-bold">
                      Дуудлага (100%):{' '}
                      <span className="text-slate-300 font-normal">
                        {banner.activeSkillDescMn}
                      </span>
                    </div>
                    <div className="pt-1 border-t border-slate-800 space-y-1">
                      <div className="text-[9.5px] font-bold text-sky-300">
                        🤝 Ивээх Төрөл (+5%..+20%):
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {banner.favoredCombatClasses.map((cid) => (
                          <span
                            key={`SB_FAV_${banner.id}_${cid}`}
                            className="px-1.5 py-0.5 rounded bg-sky-950/90 border border-sky-500/40 text-[8.5px] font-mono text-sky-200"
                          >
                            {COMBAT_CLASS_BADGE_MAP[cid]?.iconEmoji}{' '}
                            {COMBAT_CLASS_BADGE_MAP[cid]?.nameMn}
                          </span>
                        ))}
                      </div>
                      <div className="text-[9.5px] font-bold text-emerald-300">
                        🔼 Дайсны Эсрэг Давуу (+25%):
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {banner.counteredEnemyClasses.map((cid) => (
                          <span
                            key={`SB_CNT_${banner.id}_${cid}`}
                            className="px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/40 text-[8.5px] font-mono text-emerald-200"
                          >
                            {COMBAT_CLASS_BADGE_MAP[cid]?.iconEmoji}{' '}
                            {COMBAT_CLASS_BADGE_MAP[cid]?.nameMn}
                          </span>
                        ))}
                      </div>
                      <div className="text-[9.5px] font-bold text-rose-300">
                        🔽 Сул Талын Төрөл (-20%):
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {banner.weakAgainstEnemyClasses.map((cid) => (
                          <span
                            key={`SB_WK_${banner.id}_${cid}`}
                            className="px-1.5 py-0.5 rounded bg-rose-950/90 border border-rose-500/40 text-[8.5px] font-mono text-rose-200"
                          >
                            {COMBAT_CLASS_BADGE_MAP[cid]?.iconEmoji}{' '}
                            {COMBAT_CLASS_BADGE_MAP[cid]?.nameMn}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSacredBannerId(banner.id);
                      setSacredBannerGauge(100);
                      setTimeout(() => handleSummonSacredBanner(banner), 50);
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-[10.5px] font-bold flex items-center justify-center gap-1 transition cursor-pointer"
                  >
                    <Zap className="w-3 h-3" />
                    Шууд Дуудах
                  </button>

                  <a
                    href={banner.paintedImageUrl}
                    download={`${banner.id.toLowerCase()}_1x1.jpg`}
                    onClick={(e) => e.stopPropagation()}
                    className="py-1.5 px-2 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 border border-sky-500/40 text-sky-200 text-[10.5px] font-bold flex items-center justify-center"
                    title="Сүлдний уран зургийг татах"
                  >
                    <Download className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          MAIN 12-COLUMN WORKSPACE:
          - Cols 1-4: Active Battlefield & Sacred Banner Details + Live Combat Log
          - Cols 5-8: Interactive 9:16 2x3 Battlefield with Top Terrain Banner & Weather FX
          - Cols 9-12: Manual/Auto Controls, Tactical Swap, Prompts & Unity C# Script
      ===================================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* -------------------------------------------------------------------
            LEFT 4 COLS: ACTIVE BATTLEFIELD AI PROMPT, SACRED BANNER & COMBAT LOG
        ------------------------------------------------------------------- */}
        <div className="xl:col-span-4 rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-4">
          {/* Active Dynamic Battlefield & Clan War City Card */}
          <div className="rounded-xl p-3.5 border border-emerald-500/40 bg-slate-950/95 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏞️</span>
                <div>
                  <div className="text-[10px] font-mono uppercase text-emerald-400">
                    Клан Дайны Хот: {activeBattlefield.clanWarCityMn}
                  </div>
                  <h4 className="text-sm font-black text-white">
                    {activeBattlefield.nameMn}
                  </h4>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[10px] font-mono font-bold">
                🔼 +{activeBattlefield.buffBonusPct}%
              </span>
            </div>

            <div className="text-xs space-y-1 text-slate-300">
              <div>
                <strong className="text-emerald-300">Давуу тал авах:</strong>{' '}
                {activeBattlefield.buffDescriptionMn}
              </div>
              <div>
                <strong className="text-rose-300">Сул талтай:</strong>{' '}
                {activeBattlefield.debuffDescriptionMn}
              </div>
              <div>
                <strong className="text-amber-300">Босс / Түүхэн дүрүүд:</strong>{' '}
                {activeBattlefield.bossesAndFeaturedHeroesMn}
              </div>
            </div>

            {/* Clean-Center 9:16 Painterly AI Prompt for this Battlefield */}
            <div className="pt-2 border-t border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-amber-300 flex items-center gap-1">
                  <Wand2 className="w-3 h-3" />
                  9:16 Clean-Center Арын Фон AI Промпт
                </span>
                <button
                  onClick={() =>
                    handleCopy(
                      activeBattlefield.painterlyAiPromptEn,
                      'ACTIVE_BG_PROMPT'
                    )
                  }
                  className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[10px] font-bold cursor-pointer"
                >
                  {copiedId === 'ACTIVE_BG_PROMPT'
                    ? '✓ 9:16 Промпт Хуулсан'
                    : 'Промпт Хуулах'}
                </button>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-amber-100/90 line-clamp-3 select-all">
                {activeBattlefield.painterlyAiPromptEn}
              </div>
            </div>
          </div>

          {/* Equipped Sacred Banner Card */}
          <div
            className="rounded-xl p-3.5 border space-y-2.5"
            style={{
              borderColor: `${activeSacredBanner.accentHex}66`,
              background:
                'linear-gradient(145deg, rgba(15,23,42,0.96) 0%, rgba(28,25,23,0.96) 100%)',
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{activeSacredBanner.iconEmoji}</span>
                <div>
                  <div className="text-[10px] font-mono uppercase text-amber-400">
                    7 Дахь Нууц Зэвсэг ({bannerStarLevel}★ Одтой)
                  </div>
                  <h4 className="text-sm font-black text-white">
                    {activeSacredBanner.nameMn}
                  </h4>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[10px] font-mono font-bold">
                {bannerCastMode === 'MANUAL' ? 'ГАРААР ДАРНА' : 'АВТО 100%'}
              </span>
            </div>

            <div className="text-xs space-y-1.5 text-slate-300">
              <div>
                <strong className="text-amber-300">Багийн Аура:</strong>{' '}
                {activeSacredBanner.teamAuraMn}
              </div>
              <div>
                <strong className="text-emerald-300">
                  Идэвхтэй Хүч ({activeSacredBanner.activeSkillNameMn}):
                </strong>{' '}
                {activeSacredBanner.activeSkillDescMn}
              </div>
              <div>
                <strong className="text-sky-300">9 Тулааны Төрлийн Давуу Тал:</strong>{' '}
                {activeSacredBanner.classSynergyBonusMn}
              </div>
              <div>
                <strong className="text-rose-300">Эсрэг Хариулт / Сул Тал:</strong>{' '}
                {activeSacredBanner.weaknessOrCounterMn}
              </div>
              <div>
                <strong className="text-slate-400">Хэлтэрхий Цуглуулах Эх Үүсвэр:</strong>{' '}
                {activeSacredBanner.sourceMn}
              </div>
            </div>

            {/* Copyable AI Prompts for this Sacred Banner */}
            <div className="pt-2 border-t border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-amber-300 flex items-center gap-1">
                  <Wand2 className="w-3 h-3" />
                  Сүлдний HUD Товч & Cutscene AI Промпт
                </span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() =>
                      handleCopy(activeSacredBanner.aiIconPromptEn, 'BANNER_ICON_PROMPT')
                    }
                    className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[10px] font-bold cursor-pointer"
                  >
                    {copiedId === 'BANNER_ICON_PROMPT' ? '✓ Товч Хуулсан' : 'Товч Промпт'}
                  </button>
                  <button
                    onClick={() =>
                      handleCopy(
                        activeSacredBanner.aiCutscenePromptEn,
                        'BANNER_CUTSCENE_PROMPT'
                      )
                    }
                    className="px-2 py-0.5 rounded bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-[10px] font-bold cursor-pointer"
                  >
                    {copiedId === 'BANNER_CUTSCENE_PROMPT'
                      ? '✓ Cutscene Хуулсан'
                      : 'Cutscene Промпт'}
                  </button>
                </div>
              </div>
              <div className="p-2 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-amber-100/90 line-clamp-3 select-all">
                {activeSacredBanner.aiCutscenePromptEn}
              </div>
            </div>
          </div>

          {/* Live Step-by-Step Tactical Combat Log */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-300 font-bold">
                📜 Тулааны Лог (Газар Орон + Сүлд + Босоо Сэлгээ)
              </span>
              <button
                onClick={handleResetBattle}
                className="text-[10px] font-mono text-amber-300 underline cursor-pointer"
              >
                Дахин эхлүүлэх
              </button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {combatLogMn.map((entry, idx) => (
                <div
                  key={idx}
                  className={`p-2 rounded text-[11px] leading-snug border ${
                    idx === 0
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-100 font-medium'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300'
                  }`}
                >
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* -------------------------------------------------------------------
            MIDDLE 4 COLS: INTERACTIVE 9:16 2x3 vs 2x3 (6v6) BATTLEFIELD
            WITH TOP PRE-BATTLE TERRAIN BANNER, WEATHER FX & SACRED BANNER BUTTON
        ------------------------------------------------------------------- */}
        <div className="xl:col-span-4 rounded-xl border border-amber-500/40 bg-slate-900/95 p-4 space-y-3">
          {/* Top Bar: Normal (1 Ticket) vs Boss Battle (2 Tickets) + 12 Battlefield Dropdown */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
              <button
                onClick={() => handleToggleBattleMode(false)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                  !isBossBattleMode
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Энгийн (1 Сэлгээ)
              </button>
              <button
                onClick={() => handleToggleBattleMode(true)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                  isBossBattleMode
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Босс (2 Сэлгээ)
              </button>
            </div>

            <select
              value={selectedBattlefieldId}
              onChange={(e) =>
                setSelectedBattlefieldId(e.target.value as DynamicBattlefield12Id)
              }
              className="px-2 py-1 rounded bg-slate-950 border border-amber-500/50 text-[10px] text-amber-200 font-bold focus:outline-none max-w-[195px]"
            >
              {DYNAMIC_BATTLEFIELDS_12_LIST.map((env) => (
                <option key={env.id} value={env.id}>
                  🏞️ {env.nameMn} ({env.clanWarCityMn})
                </option>
              ))}
            </select>
          </div>

          {/* VERTICAL COLUMN-ONLY SWAP BAR */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-mono font-bold text-emerald-300 flex items-center gap-1">
                <Ticket className="w-3.5 h-3.5" />
                Сэлгээ: {remainingSwapTickets}/{maxSwapTickets}
              </span>
              <span className="font-mono font-bold text-amber-300">
                {activeSacredBanner.iconEmoji} Сүлдний Энерги: {sacredBannerGauge}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center">
              {([0, 1, 2] as ColumnIndex[]).map((col) => {
                const colLabel =
                  col === 0 ? 'Зүүн Багана' : col === 1 ? 'Төв Багана' : 'Баруун Багана';
                const isCenterRescue = col === 1;
                return (
                  <button
                    key={col}
                    onClick={() => handleVerticalColumnTacticalSwap(col)}
                    disabled={!canSwapNow}
                    className={`py-1.5 px-1.5 rounded-lg border text-[10px] font-bold flex flex-col items-center justify-center gap-0.5 transition cursor-pointer ${
                      !canSwapNow
                        ? 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                        : isCenterRescue
                          ? 'bg-emerald-500/25 hover:bg-emerald-500/35 border-emerald-400 text-emerald-200'
                          : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
                    }`}
                  >
                    <span className="text-[9px] font-mono text-slate-400">{colLabel}</span>
                    <span className="inline-flex items-center gap-1">
                      {canSwapNow ? (
                        <ArrowUpDown className="w-3 h-3 text-emerald-400" />
                      ) : (
                        <Lock className="w-3 h-3 text-slate-500" />
                      )}
                      Урд ↔ Хойд (-50%)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 9:16 VERTICAL BATTLEFIELD SCREEN */}
          <div className="flex items-center justify-between text-[11px] px-1">
            <span className="text-slate-300 font-mono">
              🏞️ Идэвхтэй 9:16 Талбар: <strong className="text-amber-300">{activeBattlefield.nameMn}</strong>
            </span>
            <button
              onClick={() => setShowPaintedArenaBg((v) => !v)}
              className="px-2 py-0.5 rounded bg-slate-950 border border-amber-500/40 text-[10px] font-mono text-amber-200 cursor-pointer"
            >
              {showPaintedArenaBg ? '🖼️ Уран Зураг: АСААЛТТАЙ' : '🎨 CSS Градиент'}
            </button>
          </div>

          <div
            className="relative mx-auto w-full max-w-[336px] aspect-[9/16] rounded-xl overflow-hidden border-2 border-amber-500/50 shadow-2xl select-none"
            style={{
              background: activeBattlefield.roadGradientCss,
            }}
          >
            {/* REAL GENERATED 9:16 BATTLEFIELD BACKGROUND PAINTING */}
            {showPaintedArenaBg && (
              <img
                src={activeBattlefield.paintedBgUrl}
                alt={activeBattlefield.nameMn}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0 transition-all duration-500"
              />
            )}

            {/* Left & Right Architectural / Terrain Borders (Subtle framing when painted bg is active) */}
            <div
              className={`absolute inset-y-0 left-0 w-7 border-r-2 border-black/40 pointer-events-none ${
                showPaintedArenaBg ? 'opacity-25' : 'opacity-100'
              }`}
              style={{ background: activeBattlefield.leftWallGradientCss }}
            />
            <div
              className={`absolute inset-y-0 right-0 w-7 border-l-2 border-black/40 pointer-events-none ${
                showPaintedArenaBg ? 'opacity-25' : 'opacity-100'
              }`}
              style={{ background: activeBattlefield.rightWallGradientCss }}
            />

            {/* LIVE 2D WEATHER FX OVERLAY */}
            {renderWeatherOverlay()}

            {/* 3 VERTICAL COLUMN LANE GUIDES */}
            <div className="absolute inset-y-12 left-7 right-7 grid grid-cols-3 gap-1 pointer-events-none z-5">
              {([0, 1, 2] as ColumnIndex[]).map((col) => {
                const isHighlighted = highlightedPierceCol === col;
                return (
                  <div
                    key={col}
                    className={`h-full rounded border transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-sky-400/20 border-sky-300/70 shadow-[inset_0_0_18px_rgba(56,189,248,0.45)]'
                        : 'bg-black/10 border-white/10'
                    }`}
                  />
                );
              })}
            </div>

            {/* TOP PRE-BATTLE TERRAIN ADVISORY BANNER ("Газар орон: [Нэр] ([Давуу тал])") */}
            <div className="absolute top-1.5 inset-x-2 z-30 pointer-events-none">
              <div className="px-2 py-0.5 rounded-md bg-slate-950/90 border border-amber-400/70 shadow-md flex items-center justify-between gap-1">
                <span className="text-[8px] font-mono font-bold text-amber-200 truncate">
                  🏞️ {activeBattlefield.preBattleTopBannerTextMn}
                </span>
                <span className="text-[7.5px] font-mono font-black text-emerald-300 shrink-0">
                  🔼 +{activeBattlefield.buffBonusPct}%
                </span>
              </div>
            </div>

            {/* LOOT & TEAM AURA BAR */}
            <div className="absolute top-7 left-2.5 right-2.5 flex items-center justify-between z-20">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center bg-black/65 rounded-full pr-2 pl-1 py-0.5 border border-amber-300/40">
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-500/30 border border-amber-400 flex items-center justify-center text-[8px] mr-1">
                    📦
                  </span>
                  <span className="text-[9.5px] font-serif italic font-bold text-white">
                    {chestCount}
                  </span>
                </div>

                <div className="flex items-center bg-black/65 rounded-full pr-2 pl-1 py-0.5 border border-slate-300/40">
                  <span className="w-3.5 h-3.5 rounded-full bg-slate-400/30 border border-slate-300 flex items-center justify-center mr-1">
                    <Coins className="w-2.5 h-2.5 text-slate-200" />
                  </span>
                  <span className="text-[9.5px] font-serif italic font-bold text-white">
                    {coinCount}
                  </span>
                </div>
              </div>

              {/* Active Sacred Banner Team Aura Badge */}
              <div
                className="px-2 py-0.5 rounded-full bg-black/80 border text-[8px] font-mono font-bold flex items-center gap-1"
                style={{
                  color: activeSacredBanner.accentHex,
                  borderColor: activeSacredBanner.accentHex,
                }}
              >
                <span>{activeSacredBanner.iconEmoji}</span>
                <span>{activeSacredBanner.shortHudTag} АУРА ИДЭВХТЭЙ</span>
              </div>
            </div>

            {/* TOP HALF: ENEMY 2x3 FORMATION (6 CARDS) */}
            <div className="absolute top-10 inset-x-2 flex flex-col items-center space-y-2.5 z-10">
              <div className="w-full flex items-center justify-center gap-2">
                {slots
                  .filter((s) => s.team === 'ENEMY' && s.row === 'BACK')
                  .sort((a, b) => a.col - b.col)
                  .map((slot) => render2x3BattleCard(slot))}
              </div>

              <div className="w-full flex items-center justify-center gap-2">
                {slots
                  .filter((s) => s.team === 'ENEMY' && s.row === 'FRONT')
                  .sort((a, b) => a.col - b.col)
                  .map((slot) => render2x3BattleCard(slot))}
              </div>
            </div>

            {/* MIDDLE CLASH ZONE */}
            <div className="absolute inset-x-7 top-[45.5%] h-11 pointer-events-none z-20 flex items-center justify-center">
              <div className="px-3 py-1 rounded-full bg-black/80 border border-amber-400/60 shadow-lg flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-amber-300">
                  Цохилт #{activeAttackOrderStep}:
                </span>
                <span className="text-[10px] text-white font-bold">
                  {(() => {
                    const nextSlot = slots.find(
                      (s) => s.team === 'PLAYER' && s.attackOrder === activeAttackOrderStep
                    );
                    if (!nextSlot) return '';
                    const h = heroMap[nextSlot.heroCode];
                    if (nextSlot.sacrificedTurnThisRound) {
                      return `${h?.nameMn} (⏸️ Сэлгээ хийсэн тул өнжинө!)`;
                    }
                    return `${h?.nameMn} (${SKILL_ARCHETYPE_META[nextSlot.skillArchetype].badgeMn})`;
                  })()}
                </span>
              </div>
            </div>

            {/* BOTTOM HALF: PLAYER 2x3 FORMATION (6 CARDS) */}
            <div className="absolute bottom-9 inset-x-2 flex flex-col items-center space-y-3 z-10">
              <div className="w-full flex items-center justify-center gap-2">
                {slots
                  .filter((s) => s.team === 'PLAYER' && s.row === 'FRONT')
                  .sort((a, b) => a.col - b.col)
                  .map((slot) => render2x3BattleCard(slot))}
              </div>

              <div className="w-full flex items-center justify-center gap-2">
                {slots
                  .filter((s) => s.team === 'PLAYER' && s.row === 'BACK')
                  .sort((a, b) => a.col - b.col)
                  .map((slot) => render2x3BattleCard(slot))}
              </div>
            </div>

            {/* LEFT FLOATING 3 CIRCULAR ACTION BUTTONS */}
            <div className="absolute bottom-7 left-1 flex flex-col gap-2 z-30">
              <button
                onClick={handleResetBattle}
                title="Тулааныг эхнээс нь шинэчлэх"
                className="w-9 h-9 rounded-full border-2 border-sky-200 shadow-lg flex items-center justify-center text-white cursor-pointer hover:scale-105 transition"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, #60a5fa 0%, #2563eb 60%, #1e3a8a 100%)',
                }}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsAutoBattle((v) => !v)}
                title="Авто тулаан"
                className={`w-9 h-9 rounded-full border-2 shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 transition ${
                  isAutoBattle ? 'border-yellow-100 ring-2 ring-amber-400' : 'border-stone-400 opacity-80'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, #fef08a 0%, #eab308 60%, #a16207 100%)',
                }}
              >
                <Bot className="w-4 h-4 text-amber-950" />
              </button>

              <button
                onClick={() => setBattleSpeed((s) => (s === 1 ? 2 : s === 2 ? 3 : 1))}
                title="Тулааны хурд солих"
                className="w-9 h-9 rounded-full border-2 border-orange-200 shadow-lg flex items-center justify-center text-white font-serif italic font-black text-xs cursor-pointer hover:scale-105 transition"
                style={{
                  background:
                    'radial-gradient(circle at 35% 30%, #fdba74 0%, #f97316 55%, #9a3412 100%)',
                }}
              >
                x{battleSpeed}
              </button>
            </div>

            {/* ===============================================================
                BOTTOM-RIGHT: 7TH SECRET WEAPON · SACRED BANNER & MYTHIC BEAST
                (With Real Painted 1:1 Sacred Banner Icon!)
            =============================================================== */}
            <div className="absolute bottom-7 right-1 flex flex-col items-center z-30">
              {/* Manual / Auto Mini Mode Pill right above the gauge */}
              <button
                onClick={() =>
                  setBannerCastMode((m) => (m === 'MANUAL' ? 'AUTO' : 'MANUAL'))
                }
                title="Сүлд дуудах горим солих: Гараар (Manual) эсвэл Авто (Auto)"
                className={`mb-1 px-1.5 py-0.5 rounded text-[7px] font-mono font-black border cursor-pointer ${
                  bannerCastMode === 'MANUAL'
                    ? 'bg-emerald-950/95 border-emerald-400 text-emerald-200'
                    : 'bg-amber-950/95 border-amber-400 text-amber-200'
                }`}
              >
                {bannerCastMode === 'MANUAL' ? 'ГАРААР' : 'АВТО'}
              </button>

              {/* Vertical Red Sacred Banner Gauge Bar */}
              <div
                className="relative w-4 h-24 rounded-t-md bg-stone-900/95 border-2 border-stone-300/80 p-0.5 flex flex-col justify-end overflow-hidden shadow-lg"
                title={`Сүлдний Энерги: ${sacredBannerGauge}% (50%: Сэлгээ | 100%: Сүлд Дуудлага)`}
              >
                {/* 50% Swap Threshold Marker Line */}
                <div
                  className="absolute inset-x-0 bottom-1/2 border-t border-dashed border-yellow-300 z-20 pointer-events-none"
                  title="50% Сэлгээний босго"
                />
                <div
                  className="w-full rounded-xs transition-all duration-300"
                  style={{
                    height: `${sacredBannerGauge}%`,
                    background:
                      sacredBannerGauge >= 100
                        ? 'linear-gradient(180deg, #fef08a 0%, #f59e0b 45%, #dc2626 100%)'
                        : sacredBannerGauge >= 50
                          ? 'linear-gradient(180deg, #fca5a5 0%, #ef4444 45%, #991b1b 100%)'
                          : 'linear-gradient(180deg, #9ca3af 0%, #4b5563 100%)',
                    boxShadow:
                      sacredBannerGauge >= 100
                        ? '0 0 12px rgba(250,204,21,0.95)'
                        : 'none',
                  }}
                />
              </div>

              {/* Sacred Banner / Mythic Beast Icon Button with Painted Artwork */}
              <button
                onClick={() => handleSummonSacredBanner(activeSacredBanner)}
                title={
                  isBannerReady100
                    ? `ДАРЖ ДУУДАХ (100%): ${activeSacredBanner.nameMn} · ${activeSacredBanner.activeSkillNameMn}`
                    : `${activeSacredBanner.nameMn} (${sacredBannerGauge}% / 100% дүүрэхэд дуудна)`
                }
                className={`relative -mt-1 w-11 h-11 rounded-xl border-2 shadow-2xl overflow-hidden flex flex-col items-center justify-end cursor-pointer transition ${
                  isBannerReady100
                    ? 'border-yellow-200 ring-2 ring-amber-400 animate-bounce scale-105'
                    : 'border-sky-200/70 opacity-90 hover:scale-105'
                }`}
                style={{
                  background: isBannerReady100
                    ? activeSacredBanner.cutsceneGradientCss
                    : 'linear-gradient(180deg, #0c4a6e 0%, #090d16 100%)',
                }}
              >
                <img
                  src={activeSacredBanner.paintedImageUrl}
                  alt={activeSacredBanner.nameMn}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <span className="relative z-10 w-full bg-black/80 text-[6.5px] font-mono text-amber-200 font-black tracking-tighter text-center py-0.5">
                  {isBannerReady100 ? 'ДАР!' : `${sacredBannerGauge}%`}
                </span>
              </button>
            </div>

            {/* BOTTOM-RIGHT ROUND COUNTER */}
            <div className="absolute bottom-1 right-2.5 z-30 pointer-events-none">
              <span
                className="text-xs font-serif italic font-black text-white tracking-wide"
                style={{
                  textShadow: '0 2px 4px rgba(0,0,0,0.95), 0 0 2px #000',
                }}
              >
                Round: {currentRound}/30
              </span>
            </div>

            {/* ===============================================================
                FULL-SCREEN SUMMON CUTSCENE OVERLAY (WITH REAL PAINTED SULD ART!)
            =============================================================== */}
            {activeSummonCutscene && (
              <div
                onClick={() => setActiveSummonCutscene(null)}
                className="absolute inset-0 z-40 flex flex-col items-center justify-center p-4 text-center animate-fade-in cursor-pointer overflow-hidden"
                style={{
                  background: activeSummonCutscene.cutsceneGradientCss,
                }}
              >
                <img
                  src={activeSummonCutscene.paintedImageUrl}
                  alt={activeSummonCutscene.nameMn}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-45 scale-105"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.9)] mb-2.5">
                    <img
                      src={activeSummonCutscene.paintedImageUrl}
                      alt={activeSummonCutscene.nameMn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-black/80 border border-amber-300 text-[9.5px] font-mono uppercase tracking-widest text-amber-300 mb-1.5">
                    7 ДАХЬ НУУЦ ЗЭВСЭГ • {bannerStarLevel}★ СҮЛД ДУУДЛАГА
                  </div>
                  <h3 className="text-lg font-black text-white uppercase tracking-wide drop-shadow-lg">
                    {activeSummonCutscene.nameMn}
                  </h3>
                  <div className="text-xs font-bold text-amber-300 mt-0.5">
                    «{activeSummonCutscene.activeSkillNameMn}»
                  </div>
                  <p className="text-[11px] text-slate-100 mt-2 max-w-[260px] leading-relaxed bg-black/75 p-2.5 rounded-lg border border-white/20">
                    {activeSummonCutscene.activeSkillDescMn}
                  </p>
                  <span className="mt-2.5 text-[10px] font-mono text-amber-200">
                    (Дэлгэц дээр дарж хаах)
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* -------------------------------------------------------------------
            RIGHT 4 COLS:
            - Manual vs Auto Sacred Banner Control & 50% vs 100% Tactical Choice
            - 1 ➡️ 6 Attack Order Sequencer
            - Unity 6 SacredBannerController.cs
        ------------------------------------------------------------------- */}
        <div className="xl:col-span-4 rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-4">
          {/* MANUAL VS AUTO SACRED BANNER CONTROL & 50% VS 100% CHOICE */}
          <div className="rounded-xl bg-slate-950 border border-amber-500/40 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Hand className="w-4 h-4 text-emerald-400" />
                Сүлд Дуудах Горим: {bannerCastMode === 'MANUAL' ? 'ГАРААР (Manual)' : 'АВТО (Auto)'}
              </span>
              <span className="text-[10px] font-mono text-amber-200 font-bold">
                Энерги: {sacredBannerGauge}% / 100%
              </span>
            </div>

            <p className="text-[11px] text-slate-300 leading-snug">
              <strong>Гараар (Manual)</strong> горимд зураас 100% дүүрэхэд өөрөө буухгүй, тоглогч хамгийн эгзэгтэй мөчид баруун доод булангийн{' '}
              <code className="text-amber-300">{activeSacredBanner.iconEmoji} ДАР!</code> товчийг дарж дуудна.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => handleSummonSacredBanner(activeSacredBanner)}
                className={`p-2.5 rounded-lg border text-left transition cursor-pointer ${
                  isBannerReady100
                    ? 'bg-amber-500/25 hover:bg-amber-500/35 border-amber-400 text-white shadow-lg'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}
              >
                <div className="text-xs font-black flex items-center gap-1 text-amber-300">
                  <span>{activeSacredBanner.iconEmoji}</span>
                  <span>100% Сүлд Дуудах</span>
                </div>
                <div className="text-[10px] text-slate-200 mt-0.5">
                  {activeSacredBanner.activeSkillNameMn} ({bannerStarLevel}★)
                </div>
              </button>

              <button
                onClick={() => handleVerticalColumnTacticalSwap(1)}
                disabled={!canSwapNow}
                className={`p-2.5 rounded-lg border text-left transition cursor-pointer ${
                  canSwapNow
                    ? 'bg-emerald-500/20 hover:bg-emerald-500/30 border-emerald-400 text-emerald-100'
                    : 'bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <div className="text-xs font-black flex items-center gap-1 text-emerald-300">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                  <span>50% Босоо Сэлгээ</span>
                </div>
                <div className="text-[10px] text-slate-300 mt-0.5">
                  -1 Тасалбар, -50% Энерги (Чингис ↔ Боорчи)
                </div>
              </button>
            </div>
          </div>

          {/* ATTACK ORDER 1 ➡️ 6 SEQUENCER */}
          <div className="rounded-xl bg-slate-950 border border-purple-500/30 p-3.5 space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                <ListOrdered className="w-4 h-4" />
                Цохилтын Дараалал (1 ➡️ 6) • Цохих бүрт +25% Сүлд
              </div>
              <button
                onClick={handleExecuteNextAttackOrderStep}
                className="px-2.5 py-1 rounded bg-purple-500/25 hover:bg-purple-500/40 border border-purple-400/50 text-purple-200 text-[11px] font-bold cursor-pointer"
              >
                ▶ Цохилт #{activeAttackOrderStep}
              </button>
            </div>

            <div className="space-y-1.5">
              {playerOrderedSlots.map((slot) => {
                const h =
                  heroMap[slot.heroCode] || UNIFIED_220_FULL_HERO_CARDS_DATABASE[0];
                const archMeta = SKILL_ARCHETYPE_META[slot.skillArchetype];
                const isCurrentStep = slot.attackOrder === activeAttackOrderStep;
                return (
                  <div
                    key={slot.slotId}
                    onClick={() => setSelectedSlotId(slot.slotId)}
                    className={`p-2 rounded-lg border flex items-center justify-between gap-2 text-xs cursor-pointer transition ${
                      slot.sacrificedTurnThisRound
                        ? 'bg-amber-950/25 border-amber-500/40 text-slate-400'
                        : isCurrentStep
                          ? 'bg-amber-500/20 border-amber-400 text-white'
                          : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <select
                        value={slot.attackOrder}
                        onClick={(e) => e.stopPropagation()}
                        onChange={(e) =>
                          handleChangeAttackOrder(slot.slotId, Number(e.target.value))
                        }
                        className="px-1.5 py-0.5 rounded bg-slate-950 border border-amber-400/60 text-amber-300 font-mono font-bold text-xs"
                      >
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            #{n}
                          </option>
                        ))}
                      </select>
                      <div className="truncate">
                        <div className="font-bold text-white truncate">
                          {h.nameMn}{' '}
                          <span className="text-[10px] font-normal text-slate-400">
                            ({slot.row === 'FRONT' ? 'Урд' : 'Хойд'} • HP {slot.hpPercent}%)
                          </span>
                        </div>
                        <div
                          className="text-[10px] font-mono truncate"
                          style={{ color: archMeta.colorHex }}
                        >
                          {slot.sacrificedTurnThisRound
                            ? '⏸️ Сэлгээ хийсэн: Энэ ээлжинд өнжинө!'
                            : archMeta.labelMn}
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/60 border border-slate-700 shrink-0">
                      {TILE_BUFF_META[slot.tileBuff].shortBadgeMn}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* UNITY 6 C# SCRIPT: SacredBannerController.cs */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Unity 6: SacredBannerController.cs (Manual / Auto + 6 Сүлд)
              </span>
              <button
                onClick={() => handleCopy(unitySacredBannerScript, 'UNITY_BANNER_CS')}
                className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedId === 'UNITY_BANNER_CS' ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    Хуулсан
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    C# Код Хуулах
                  </>
                )}
              </button>
            </div>
            <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[10px] font-mono text-slate-300 overflow-x-auto max-h-44">
              {unitySacredBannerScript}
            </pre>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 3: FULL HIGH-RESOLUTION ARTWORK SHOWCASE GALLERY
          (12 Dynamic Battlefields 9:16 + 6 Sacred Banners 1:1 + 2x2 Totem Sheet)
      ===================================================================== */}
      <div className="rounded-2xl border border-amber-500/40 bg-slate-950/90 p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[11px] font-mono uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Шинээр Үүсгэсэн 19 Уран Зураг • Polished Painterly Semi-Realistic
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white mt-1">
              🎨 12 "Амьд Тулааны Талбар" (9:16) ба 6 "Домогт Сүлд" (1:1) · Уран Зургийн Галерей
            </h3>
            <p className="text-xs text-slate-400">
              Зураг бүр дээр дарж 2×3 симулятор дотор шууд турших эсвэл өндөр нягтралтайгаар татаж авна уу.
            </p>
          </div>
        </div>

        {/* 6 Sacred Banners 1:1 Master Showcase + 2x2 Collector Sheet */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-300 font-bold">
            ⚡ А. 6 Домогт Сүлд ба Хүлэг ("7 Дахь Нууц Зэвсэг" · 1:1 Уран Зургууд)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {sacredBannersList.map((banner) => (
              <div
                key={`GAL_${banner.id}`}
                className="rounded-xl border border-slate-800 bg-slate-900/90 p-2 flex flex-col justify-between hover:border-amber-400/60 transition"
              >
                <div
                  onClick={() =>
                    setPreviewLightbox({
                      titleMn: banner.nameMn,
                      subtitleMn: `${banner.subtitleMn} • ${banner.activeSkillNameMn}`,
                      imageUrl: banner.paintedImageUrl,
                      aspect: '1:1',
                    })
                  }
                  className="relative aspect-square rounded-lg overflow-hidden border border-amber-500/30 cursor-pointer group bg-slate-950"
                >
                  <img
                    src={banner.paintedImageUrl}
                    alt={banner.nameMn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-amber-300">
                    1:1 HD
                  </div>
                </div>
                <div className="mt-2">
                  <div className="text-[11px] font-black text-white truncate">
                    {banner.nameMn}
                  </div>
                  <div className="text-[9.5px] text-amber-300 truncate">
                    {banner.activeSkillNameMn}
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1">
                  <button
                    onClick={() => {
                      setSelectedSacredBannerId(banner.id);
                      setSacredBannerGauge(100);
                      handleSummonSacredBanner(banner);
                    }}
                    className="flex-1 py-1 px-1.5 rounded bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-[9.5px] font-bold cursor-pointer"
                  >
                    Дуудах
                  </button>
                  <a
                    href={banner.paintedImageUrl}
                    download={`${banner.id.toLowerCase()}.jpg`}
                    className="py-1 px-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[9.5px] font-bold"
                  >
                    Татах
                  </a>
                </div>
              </div>
            ))}

            {/* 7th Card: 2x2 Four Mythic Beasts Collector Sheet */}
            <div className="rounded-xl border border-amber-500/40 bg-slate-900/90 p-2 flex flex-col justify-between">
              <div
                onClick={() =>
                  setPreviewLightbox({
                    titleMn: '4 Домогт Хүлэг · Цуглуулгын 2×2 Хавтан',
                    subtitleMn: 'Ромын Алтан Бүргэд • Дорнын Алтан Луу • Анубисын Хар Чоно • Цөлийн Галт Арслан',
                    imageUrl: MYTHIC_BEASTS_COLLECTOR_SHEET_URL,
                    aspect: '1:1',
                  })
                }
                className="relative aspect-square rounded-lg overflow-hidden border border-amber-400/50 cursor-pointer group bg-slate-950"
              >
                <img
                  src={MYTHIC_BEASTS_COLLECTOR_SHEET_URL}
                  alt="4 Mythic Beasts Collector Sheet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono text-emerald-300">
                  2×2 SHEET
                </div>
              </div>
              <div className="mt-2">
                <div className="text-[11px] font-black text-amber-300 truncate">
                  4 Хүлэг (2×2 Цуглуулга)
                </div>
                <div className="text-[9.5px] text-slate-400 truncate">
                  Бүргэд • Луу • Анубис • Арслан
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <button
                  onClick={() =>
                    setPreviewLightbox({
                      titleMn: '4 Домогт Хүлэг · Цуглуулгын 2×2 Хавтан',
                      subtitleMn: 'Ромын Алтан Бүргэд • Дорнын Алтан Луу • Анубисын Хар Чоно • Цөлийн Галт Арслан',
                      imageUrl: MYTHIC_BEASTS_COLLECTOR_SHEET_URL,
                      aspect: '1:1',
                    })
                  }
                  className="flex-1 py-1 px-1.5 rounded bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-[9.5px] font-bold cursor-pointer"
                >
                  Томруулах
                </button>
                <a
                  href={MYTHIC_BEASTS_COLLECTOR_SHEET_URL}
                  download="mythic_beasts_2x2_sheet.jpg"
                  className="py-1 px-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[9.5px] font-bold"
                >
                  Татах
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 12 Dynamic Battlefields 9:16 Master Showcase */}
        <div className="space-y-2.5 pt-2 border-t border-slate-800">
          <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-300 font-bold">
            🏞️ Б. 12 "Амьд Тулааны Талбар" ба Клан Дайны Хотууд (9:16 Босоо Талбарын Зургууд)
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {DYNAMIC_BATTLEFIELDS_12_LIST.map((env) => (
              <div
                key={`GAL_BG_${env.id}`}
                className={`rounded-xl border p-2 flex flex-col justify-between transition ${
                  env.id === selectedBattlefieldId
                    ? 'border-amber-400 bg-amber-950/25'
                    : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'
                }`}
              >
                <div
                  onClick={() =>
                    setPreviewLightbox({
                      titleMn: env.nameMn,
                      subtitleMn: `Клан хот: ${env.clanWarCityMn} • 🔼 ${env.buffTitleMn}`,
                      imageUrl: env.paintedBgUrl,
                      aspect: '9:16',
                    })
                  }
                  className="relative aspect-[9/16] rounded-lg overflow-hidden border border-slate-700 cursor-pointer group bg-slate-950"
                >
                  <img
                    src={env.paintedBgUrl}
                    alt={env.nameMn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 border border-amber-400/50 text-[8.5px] font-mono font-bold text-amber-200">
                    #{env.number} • {env.clanWarCityMn.split(' ')[0]}
                  </div>
                  <div className="absolute bottom-1.5 inset-x-1.5 px-1.5 py-1 rounded bg-black/85 border border-emerald-400/40 text-[8.5px] font-mono text-emerald-300 truncate">
                    🔼 +{env.buffBonusPct}% {env.buffTitleMn}
                  </div>
                </div>

                <div className="mt-2">
                  <div className="text-[11px] font-black text-white truncate">
                    {env.nameMn}
                  </div>
                  <div className="text-[9.5px] text-slate-400 truncate">
                    🏰 {env.clanWarCityMn}
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-1">
                  <button
                    onClick={() => handleDeployClanWarRecommendedLineup(env)}
                    className="flex-1 py-1 px-1.5 rounded bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-200 text-[9.5px] font-bold cursor-pointer"
                  >
                    Талбарт Тавих
                  </button>
                  <a
                    href={env.paintedBgUrl}
                    download={`${env.id.toLowerCase()}_9x16.jpg`}
                    className="py-1 px-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[9.5px] font-bold"
                  >
                    Татах
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL FOR HIGH-RES PREVIEW */}
      {previewLightbox && (
        <div
          onClick={() => setPreviewLightbox(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full rounded-2xl border border-amber-400/60 bg-slate-950 p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="text-base font-black text-white">
                  {previewLightbox.titleMn}
                </h4>
                <p className="text-xs text-amber-300">{previewLightbox.subtitleMn}</p>
              </div>
              <button
                onClick={() => setPreviewLightbox(null)}
                className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
              >
                ✕ Хаах
              </button>
            </div>

            <div className="max-h-[70vh] flex items-center justify-center overflow-hidden rounded-xl border border-slate-800 bg-black">
              <img
                src={previewLightbox.imageUrl}
                alt={previewLightbox.titleMn}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <a
                href={previewLightbox.imageUrl}
                download="historical_conquerors_artwork.jpg"
                className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Зургийг Татаж Авах
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
