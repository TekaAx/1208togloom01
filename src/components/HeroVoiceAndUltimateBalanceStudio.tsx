import React, { useState, useMemo, useEffect } from 'react';
import {
  Volume2,
  Search,
  ShieldAlert,
  Sparkles,
  Crosshair,
  Download,
  Copy,
  Check,
  Filter,
  Scale,
  BookOpen,
  Swords,
  Shield,
  FileSpreadsheet,
  Code2,
  X,
  CheckCircle2,
  Quote,
  Play,
  Square,
  Mic,
  Loader2,
} from 'lucide-react';
import {
  VOICE_ULTIMATE_180_MASTER_DB,
  ULTIMATE_TARGET_TEMPLATES,
  ULTIMATE_BALANCE_RULES_WORKBOOK,
  HeroVoiceAndUltimateRecord,
  UltimateTargetPatternCode,
  QuoteAuthenticityPolicy
} from '../data/voiceAndUltimate180Database';
import {
  FactionGroupCode,
  RarityTier,
  FACTION_GROUP_LABELS
} from '../data/heroesMasterDatabase';
import {
  PERSON_MULTI_ERA_CHAINS,
  UNIFIED_220_EXPANDED_CARDS_DATABASE
} from '../data/eraVariantCardExpansion220Data';
import {
  VoiceLineCategory,
  VoicePlaybackEngineMode,
  VoiceActingMode,
  SavedVoiceManifestResponse,
  deriveHeroVocalPersona,
  fetchSavedVoiceManifest,
  localizeVocalPersona,
  playHeroVoiceLine,
  stopAllHeroVoicePlayback,
} from '../utils/heroVoiceAudioEngine';
import { HeroVoiceBatchVaultPanel } from './HeroVoiceBatchVaultPanel';
import { useLanguage } from '../i18n/LanguageContext';
import {
  SupportedLanguage,
  localizeVoiceUltimateRecord,
  localizeHeroName272,
  localizeCivilizationTag,
  QUOTE_POLICY_4LANG,
  TARGET_PATTERN_4LANG,
  FACTION_4LANG,
} from '../i18n/heroLocalization272';

const RARITY_BADGE_COLORS: Record<RarityTier, string> = {
  SS: 'bg-[#f22e2e]/20 text-[#fca5a5] border-[#f22e2e]/60',
  S: 'bg-[#ffc726]/20 text-[#fde047] border-[#ffc726]/60',
  A: 'bg-[#a640e6]/20 text-[#d8b4fe] border-[#a640e6]/60',
  B: 'bg-[#338cf2]/20 text-[#93c5fd] border-[#338cf2]/60',
  C: 'bg-[#40bf59]/20 text-[#86efac] border-[#40bf59]/60',
  D: 'bg-[#8c8c8c]/20 text-[#cbd5e1] border-[#8c8c8c]/60',
};

const QUOTE_POLICY_BADGES: Record<QuoteAuthenticityPolicy, { label: string; style: string }> = {
  TRANSLATED_HISTORICAL_QUOTE: {
    label: '📜 Түүхэн Орчуулгын Эшлэл (HC012 & HC041)',
    style: 'bg-[#f59e0b]/20 text-[#fbbf24] border-[#f59e0b]/60',
  },
  ORIGINAL_HISTORICAL_INSPIRED: {
    label: '✒️ Түүхэн Намтраас Сэдэвлэсэн Үг',
    style: 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40',
  },
  COLLECTIVE_UNIT_BARK: {
    label: '🛡️ Цэргийн Нэгжийн Хамтын Уухай',
    style: 'bg-[#3b82f6]/15 text-[#60a5fa] border-[#3b82f6]/40',
  },
};

export const HeroVoiceAndUltimateBalanceStudio: React.FC = () => {
  const { lang, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [cardScopeFilter, setCardScopeFilter] = useState<'ALL_220' | 'BALANCE_40' | 'BASE_180' | 'ERA_40'>('ALL_220');
  const [factionFilter, setFactionFilter] = useState<'ALL' | FactionGroupCode>('ALL');
  const [civilizationFilter, setCivilizationFilter] = useState<string>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | RarityTier>('ALL');
  const [targetPatternFilter, setTargetPatternFilter] = useState<'ALL' | UltimateTargetPatternCode>('ALL');
  const [quotePolicyFilter, setQuotePolicyFilter] = useState<'ALL' | QuoteAuthenticityPolicy>('ALL');

  // Default selected hero: HC002 Khubilai Khan (matching VO_HC002_SUMMON / VO_HC002_ULT_MN / VO_HC002_VICTORY)
  const [selectedRecord, setSelectedRecord] = useState<HeroVoiceAndUltimateRecord>(() => {
    return (
      VOICE_ULTIMATE_180_MASTER_DB.find((r) => r.cardId === 'HC002') ||
      VOICE_ULTIMATE_180_MASTER_DB[0]
    );
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showWorkbookRules, setShowWorkbookRules] = useState<boolean>(true);
  const [showCSharpModal, setShowCSharpModal] = useState<boolean>(false);
  const [copiedCSharp, setCopiedCSharp] = useState<boolean>(false);

  // Voice Playback State (cardId + lineType)
  const [playingVoiceKey, setPlayingVoiceKey] = useState<string | null>(null);
  const [loadingVoiceKey, setLoadingVoiceKey] = useState<string | null>(null);
  const [voiceEngineMode, setVoiceEngineMode] = useState<VoicePlaybackEngineMode>('GEMINI_NEURAL_TTS');
  const [voiceActingMode, setVoiceActingMode] = useState<VoiceActingMode>('AUTO');
  const [voiceStatusNote, setVoiceStatusNote] = useState<string | null>(null);
  const [savedManifest, setSavedManifest] = useState<SavedVoiceManifestResponse | null>(null);

  const refreshSavedManifest = async () => {
    try {
      const m = await fetchSavedVoiceManifest();
      setSavedManifest(m);
    } catch {
      // ignore initial offline manifest errors
    }
  };

  useEffect(() => {
    refreshSavedManifest();
    return () => {
      stopAllHeroVoicePlayback();
    };
  }, []);

  const handleClipSaved = (entry: {
    cardId: string;
    lineType: VoiceLineCategory;
    lang: SupportedLanguage;
    actingMode: VoiceActingMode;
    audioUrl: string;
    bytes: number;
  }) => {
    setSavedManifest((prev) => {
      const base: SavedVoiceManifestResponse = prev
        ? {
            ...prev,
            byLang: { ...prev.byLang },
            entries: { ...prev.entries },
          }
        : {
            totalSavedClips: 0,
            totalBytes: 0,
            byLang: { MN: 0, EN: 0, JA: 0, RU: 0 },
            entries: {},
          };
      const key = `${entry.cardId}_${entry.lineType}_${entry.lang}_${entry.actingMode}`;
      if (!base.entries[key]) {
        base.totalSavedClips += 1;
        base.totalBytes += entry.bytes;
        base.byLang[entry.lang] = (base.byLang[entry.lang] || 0) + 1;
      }
      base.entries[key] = {
        ...entry,
        updatedAt: new Date().toISOString(),
      };
      return base;
    });
  };

  const selectedLocalized = useMemo(
    () => localizeVoiceUltimateRecord(selectedRecord, lang),
    [selectedRecord, lang]
  );

  const selectedVocalPersona = useMemo(
    () => deriveHeroVocalPersona(selectedRecord),
    [selectedRecord]
  );

  const selectedPersonaLoc = useMemo(
    () => localizeVocalPersona(selectedVocalPersona, selectedRecord.factionCode, lang),
    [selectedVocalPersona, selectedRecord.factionCode, lang]
  );

  const handleTriggerVoiceLine = async (
    rec: HeroVoiceAndUltimateRecord,
    lineType: VoiceLineCategory,
    e?: React.MouseEvent
  ) => {
    if (e) {
      e.stopPropagation();
    }
    const key = `${rec.cardId}_${lineType}`;
    if (playingVoiceKey === key || loadingVoiceKey === key) {
      stopAllHeroVoicePlayback();
      setPlayingVoiceKey(null);
      setLoadingVoiceKey(null);
      return;
    }

    const loc = localizeVoiceUltimateRecord(rec, lang);
    const lineText =
      lineType === 'SUMMON'
        ? loc.displaySummonLine
        : lineType === 'ULTIMATE'
        ? loc.displayUltimateLine
        : loc.displayVictoryLine;

    const manifestKey = `${rec.cardId}_${lineType}_${lang}_${voiceActingMode}`;
    const savedAudioUrl = savedManifest?.entries?.[manifestKey]?.audioUrl;

    setVoiceStatusNote(null);
    await playHeroVoiceLine({
      record: rec,
      lineType,
      engineMode: voiceEngineMode,
      actingMode: voiceActingMode,
      lang,
      localizedText: lineText,
      savedAudioUrl,
      onLoadingChange: (loading) => {
        setLoadingVoiceKey(loading ? key : null);
      },
      onStart: () => {
        setLoadingVoiceKey(null);
        setPlayingVoiceKey(key);
      },
      onEnd: () => {
        setLoadingVoiceKey((prev) => (prev === key ? null : prev));
        setPlayingVoiceKey((prev) => (prev === key ? null : prev));
      },
      onFallbackNotice: (msg) => setVoiceStatusNote(msg),
      onClipSaved: handleClipSaved,
    });
  };

  const handlePlayAllThreeLines = async (rec: HeroVoiceAndUltimateRecord) => {
    const loc = localizeVoiceUltimateRecord(rec, lang);
    const sequence: VoiceLineCategory[] = ['SUMMON', 'ULTIMATE', 'VICTORY'];
    setVoiceStatusNote(null);
    for (const lineType of sequence) {
      const key = `${rec.cardId}_${lineType}`;
      const lineText =
        lineType === 'SUMMON'
          ? loc.displaySummonLine
          : lineType === 'ULTIMATE'
          ? loc.displayUltimateLine
          : loc.displayVictoryLine;
      const manifestKey = `${rec.cardId}_${lineType}_${lang}_${voiceActingMode}`;
      const savedAudioUrl = savedManifest?.entries?.[manifestKey]?.audioUrl;
      await new Promise<void>((resolve) => {
        playHeroVoiceLine({
          record: rec,
          lineType,
          engineMode: voiceEngineMode,
          actingMode: voiceActingMode,
          lang,
          localizedText: lineText,
          savedAudioUrl,
          onLoadingChange: (loading) => {
            setLoadingVoiceKey(loading ? key : null);
          },
          onStart: () => {
            setLoadingVoiceKey(null);
            setPlayingVoiceKey(key);
          },
          onEnd: () => resolve(),
          onFallbackNotice: (msg) => setVoiceStatusNote(msg),
          onClipSaved: handleClipSaved,
        });
      });
    }
    setLoadingVoiceKey(null);
    setPlayingVoiceKey(null);
  };

  // Unique list of civilizations for the Civilization dropdown filter
  const allCivilizations = useMemo(() => {
    const set = new Set<string>();
    VOICE_ULTIMATE_180_MASTER_DB.forEach((r) => {
      if (r.civilizationTagMn) set.add(r.civilizationTagMn);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, []);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VOICE_ULTIMATE_180_MASTER_DB.filter((r) => {
      if (cardScopeFilter === 'BASE_180' && r.rosterNo > 180) return false;
      if (cardScopeFilter === 'ERA_40' && (r.rosterNo <= 180 || r.rosterNo > 220)) return false;
      if (cardScopeFilter === 'BALANCE_40' && r.rosterNo <= 220) return false;
      if (factionFilter !== 'ALL' && r.factionCode !== factionFilter) return false;
      if (civilizationFilter !== 'ALL' && r.civilizationTagMn !== civilizationFilter) return false;
      if (rarityFilter !== 'ALL' && r.rarity !== rarityFilter) return false;
      if (targetPatternFilter !== 'ALL' && r.targetPatternCode !== targetPatternFilter) return false;
      if (quotePolicyFilter !== 'ALL' && r.quoteAuthenticity !== quotePolicyFilter) return false;

      if (q) {
        const loc = localizeVoiceUltimateRecord(r, lang);
        const haystack = [
          r.cardId,
          r.bibleCode,
          r.nameMn,
          r.nameEn,
          loc.displayName,
          r.factionNameMn,
          loc.displayFaction,
          r.civilizationTagMn,
          loc.displayCivilization,
          r.rarity,
          r.roleClassMn,
          loc.displayRole,
          r.voiceSummonLineMn,
          r.voiceUltimateLineMn,
          r.voiceVictoryLineMn,
          loc.displaySummonLine,
          loc.displayUltimateLine,
          loc.displayVictoryLine,
          r.ultimateNameMn,
          r.ultimateNameEn,
          loc.displayUltimateName,
          r.historicalLoreToSkillLogicMn,
          loc.displayLoreLogic,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [
    searchQuery,
    cardScopeFilter,
    factionFilter,
    civilizationFilter,
    rarityFilter,
    targetPatternFilter,
    quotePolicyFilter,
    lang,
  ]);

  // Find multi-era progression chain if the currently selected card has base/variant siblings
  const selectedPersonChain = useMemo(() => {
    return PERSON_MULTI_ERA_CHAINS.find((chain) =>
      chain.cardsInChain.some((c) => c.canonicalHcId === selectedRecord.cardId)
    );
  }, [selectedRecord]);

  // Distribution stats for Validation summary
  const patternCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    VOICE_ULTIMATE_180_MASTER_DB.forEach((r) => {
      counts[r.targetPatternCode] = (counts[r.targetPatternCode] || 0) + 1;
    });
    return counts;
  }, []);

  const quotePolicyCounts = useMemo(() => {
    const counts: Record<QuoteAuthenticityPolicy, number> = {
      TRANSLATED_HISTORICAL_QUOTE: 0,
      ORIGINAL_HISTORICAL_INSPIRED: 0,
      COLLECTIVE_UNIT_BARK: 0,
    };
    VOICE_ULTIMATE_180_MASTER_DB.forEach((r) => {
      counts[r.quoteAuthenticity] = (counts[r.quoteAuthenticity] || 0) + 1;
    });
    return counts;
  }, []);

  const handleCopySingleHeroVoice = (rec: HeroVoiceAndUltimateRecord) => {
    const loc = localizeVoiceUltimateRecord(rec, lang);
    const text = [
      `[${rec.cardId} / ${rec.bibleCode}] ${loc.displayName} (${rec.nameEn}) · ${rec.rarity} · ${loc.displayFaction} · ${loc.displayCivilization}`,
      `${loc.displayQuotePolicy}`,
      `1. Summon: ${loc.displaySummonLine}`,
      `2. Ultimate: ${loc.displayUltimateLine}`,
      `3. Victory: ${loc.displayVictoryLine}`,
      `Ultimate: ${loc.displayUltimateName} (${rec.ultimateNameEn})`,
      `Target & Balance: ${loc.displayTargetPatternName} · ${rec.targetPatternSpec.maxTargets} × ${rec.perTargetCoeffPct}% ATK (${rec.totalBoardDamagePct}% ATK)`,
      `Effect: ${loc.displaySecondaryEffect}`,
      `Lore Logic: ${loc.displayLoreLogic}`,
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopiedId(rec.cardId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadVoiceUltimateCsv = () => {
    const headers = [
      'card_id',
      'bible_code',
      'roster_no',
      'name_mn',
      'name_en',
      'faction_mn',
      'civilization_tag_mn',
      'rarity',
      'role_class_mn',
      'quote_authenticity_policy',
      'voice_summon_line_mn',
      'voice_ultimate_line_mn',
      'voice_victory_line_mn',
      'historical_quote_origin_mn',
      'audio_asset_placeholder_id',
      'ultimate_name_mn',
      'ultimate_target_pattern',
      'max_targets_2x3',
      'per_target_coeff_pct',
      'total_board_damage_pct',
      'secondary_effect_mn',
      'historical_lore_to_skill_logic_mn',
    ];

    const escapeCsv = (val: string | number) => {
      const s = String(val ?? '');
      if (s.includes(',') || s.includes('"') || s.includes('\n')) {
        return `"${s.replace(/"/g, '""')}"`;
      }
      return s;
    };

    const rows = filteredRecords.map((r) =>
      [
        r.cardId,
        r.bibleCode,
        r.rosterNo,
        r.nameMn,
        r.nameEn,
        r.factionNameMn,
        r.civilizationTagMn,
        r.rarity,
        r.roleClassMn,
        r.quoteAuthenticity,
        r.voiceSummonLineMn,
        r.voiceUltimateLineMn,
        r.voiceVictoryLineMn,
        r.historicalQuoteOriginMn,
        r.audioAssetPlaceholderId,
        r.ultimateNameMn,
        r.targetPatternCode,
        r.targetPatternSpec.maxTargets,
        r.perTargetCoeffPct,
        r.totalBoardDamagePct,
        r.secondaryEffectMn,
        r.historicalLoreToSkillLogicMn,
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Voice_Ultimate_Master_Workbook_v2_${filteredRecords.length}_cards.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const unityCSharpEvaluatorCode = `// ============================================================================
// Historical Conquerors · Server-Authoritative 2x3 Ultimate Target & Balance Evaluator
// Matches Synergy Matrix Developer Workbook v2 (Voice_Ultimate_Master & Target_Templates)
// ============================================================================
using System;
using System.Collections.Generic;
using System.Linq;

namespace HistoricalConquerors.Combat
{
    public enum UltimateTargetPattern
    {
        SINGLE_FRONT,         // 1 target (240% - 275% ATK)
        BACKLINE_SNIPE_1,     // 1 backline target (225% - 260% ATK)
        PIERCE_COLUMN_2,      // 2 targets: Front + Back in same column (170% - 195% ATK)
        FRONT_ROW_3,          // 3 targets: Slots 1, 2, 3 (135% - 155% ATK)
        BACK_ROW_3,           // 3 targets: Slots 4, 5, 6 (128% - 148% ATK)
        CLEAVE_ADJACENT_3,    // 3 targets: Primary + 2 adjacent (135% - 150% ATK)
        RANDOM_VOLLEY_3,      // 3 focused targets: Whistling Arrow Volley (132% - 148% ATK)
        ALL_ENEMIES_6_LOW,    // 6 targets: Full board suppression (STRICT CAP: 75% - 92% ATK!)
        ALLY_FRONT_ROW_3,     // 3 frontline allies shield/buff
        ALLY_TEAM_6_SUPPORT   // 6 allies heal/morale buff
    }

    public static class UltimateBalanceValidator
    {
        // Enforces Workbook v2 inverse target scaling so 6-target AoE never breaks 6v6 balance
        public static float ClampCoefficientByTargetCount(UltimateTargetPattern pattern, float rawCoeffPct)
        {
            switch (pattern)
            {
                case UltimateTargetPattern.SINGLE_FRONT:
                    return Math.Clamp(rawCoeffPct, 240f, 275f);
                case UltimateTargetPattern.BACKLINE_SNIPE_1:
                    return Math.Clamp(rawCoeffPct, 225f, 260f);
                case UltimateTargetPattern.PIERCE_COLUMN_2:
                    return Math.Clamp(rawCoeffPct, 170f, 195f);
                case UltimateTargetPattern.FRONT_ROW_3:
                    return Math.Clamp(rawCoeffPct, 135f, 155f);
                case UltimateTargetPattern.BACK_ROW_3:
                case UltimateTargetPattern.RANDOM_VOLLEY_3:
                    return Math.Clamp(rawCoeffPct, 128f, 148f);
                case UltimateTargetPattern.CLEAVE_ADJACENT_3:
                    return Math.Clamp(rawCoeffPct, 135f, 150f);
                case UltimateTargetPattern.ALL_ENEMIES_6_LOW:
                    // CRITICAL RULE: Full-team attacks must deal low per-target damage (75%-92%)
                    return Math.Clamp(rawCoeffPct, 75f, 92f);
                default:
                    return Math.Clamp(rawCoeffPct, 80f, 135f);
            }
        }
    }
}`;

  return (
    <section
      id="voice-ultimate-balance-studio"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 my-8"
    >
      <div className="rounded-2xl bg-[#111520] border border-[#26304a] shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#141a29] via-[#1c253b] to-[#141a29] border-b border-[#26304a] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-[#f59e0b]/20 text-[#fbbf24] border border-[#f59e0b]/40">
                <Volume2 className="w-3.5 h-3.5" />
                {t(
                  `WORKBOOK v2 · VOICE_ULTIMATE_MASTER (HC001–HC272 · ҮНДСЭН ${VOICE_ULTIMATE_180_MASTER_DB.length} КАРТ)`,
                  `WORKBOOK v2 · VOICE_ULTIMATE_MASTER (HC001–HC272 · MAIN ${VOICE_ULTIMATE_180_MASTER_DB.length} CARDS)`,
                  `WORKBOOK v2 · ボイス＆奥義マスター（HC001–HC272・基本${VOICE_ULTIMATE_180_MASTER_DB.length}枚）`,
                  `WORKBOOK v2 · ОЗВУЧКА И УЛЬТИМЕЙТЫ (HC001–HC272 · ${VOICE_ULTIMATE_180_MASTER_DB.length} КАРТ)`
                )}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-mono bg-[#10b981]/15 text-[#34d399] border border-[#10b981]/30">
                <Scale className="w-3 h-3" />
                {t(
                  `2×3 Target Balance Engine · ${VOICE_ULTIMATE_180_MASTER_DB.length}/272 Дүр`,
                  `2×3 Target Balance Engine · ${VOICE_ULTIMATE_180_MASTER_DB.length}/272 Heroes`,
                  `2×3ターゲット・バランスエンジン · ${VOICE_ULTIMATE_180_MASTER_DB.length}/272英雄`,
                  `Баланс целей 2×3 · ${VOICE_ULTIMATE_180_MASTER_DB.length}/272 Героев`
                )}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#f8fafc] tracking-tight">
              {t(
                `Үндсэн ${VOICE_ULTIMATE_180_MASTER_DB.length} Картын Алдартай Үгс (HC001–HC272 Бүх Дүрүүд), Түүхэн Логик & 2×3 Ultimate Хүчний Балансын Систем`,
                `Main ${VOICE_ULTIMATE_180_MASTER_DB.length} Hero Voice Lines (HC001–HC272), Historical Lore Logic & 2×3 Ultimate Balance System`,
                `全${VOICE_ULTIMATE_180_MASTER_DB.length}英雄（HC001–HC272）の名台詞ボイス・歴史考証ロジック＆2×3奥義バランスシステム`,
                `Знаменитые Реплики ${VOICE_ULTIMATE_180_MASTER_DB.length} Героев (HC001–HC272), Историческая Логика и Баланс Ультимейтов 2×3`
              )}
            </h2>
            <p className="text-xs text-[#94a3b8] max-w-4xl">
              {t(
                `«Synergy Matrix Developer Workbook v2» стандартын дагуу нэгтгэсэн Үндсэн ${VOICE_ULTIMATE_180_MASTER_DB.length} Картын (HC001–HC272) 3 төрлийн дуу оруулалтын үг (Summon / Ultimate / Victory), түүхэн эшлэлийн бодлого болон түүхэн үйл явдлаас ургасан 2×3 талбайн шударга баланстай Ultimate чадварууд.`,
                `Unified across all ${VOICE_ULTIMATE_180_MASTER_DB.length} main hero cards (HC001–HC272) per Synergy Matrix Developer Workbook v2: 3 playable voice lines (Summon / Ultimate / Victory), historical quote authenticity policies, and lore-derived 2×3 grid Ultimate skills.`,
                `『Synergy Matrix Developer Workbook v2』基準に基づき統合された全${VOICE_ULTIMATE_180_MASTER_DB.length}カード（HC001–HC272）の3種ボイス（召喚／奥義／勝利）、史実引用ポリシー、および歴史的戦術に基づく2×3盤面奥義バランス。`,
                `Единая база всех ${VOICE_ULTIMATE_180_MASTER_DB.length} карт героев (HC001–HC272) по стандарту «Synergy Matrix Developer Workbook v2»: 3 озвученные реплики (Призыв / Ультимейт / Победа), политика исторических цитат и сбалансированные Ультимейты для поля 2×3.`
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowWorkbookRules(!showWorkbookRules)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#1e2638] hover:bg-[#283249] text-[#e2e8f0] border border-[#334155] transition-colors cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5 text-[#fbbf24]" />
              <span>
                {showWorkbookRules
                  ? t('Балансын Дүрэм Хураах', 'Hide Balance Rules', 'バランス規則を閉じる', 'Скрыть правила баланса')
                  : t('Балансын Дүрэм Харах', 'Show Balance Rules', 'バランス規則を表示', 'Показать правила баланса')}
              </span>
            </button>

            <button
              onClick={handleDownloadVoiceUltimateCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Voice_Ultimate_Master.CSV ({filteredRecords.length})</span>
            </button>

            <button
              onClick={() => setShowCSharpModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#06130e] transition-colors cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Unity C# Balance Validator</span>
            </button>
          </div>
        </div>

        {/* Workbook v2 Balance Rules & 2x3 Target Templates Collapsible Panel (div:nth-of-type(2) - CSS selectors 5-14) */}
        {showWorkbookRules && (
          <div className="p-5 bg-[#0d111a] border-b border-[#1e2638] space-y-4">
            {/* Highlighted User Example Banner: HC041 Modu Chanyu & AoE Balance Rule */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              <div className="lg:col-span-7 rounded-xl bg-gradient-to-r from-[#1c1917] via-[#27201c] to-[#1c1917] border border-[#f59e0b]/50 p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#f59e0b] text-[#090d16] font-mono text-[10px] font-bold">
                      {t(
                        'ЖИШЭЭ ЛОГИК · HC041 МОДУН ШАНЬЮЙ',
                        'EXAMPLE LOGIC · HC041 MODU CHANYU',
                        '考証ロジック例 · HC041 冒頓単于',
                        'ПРИМЕР ЛОГИКИ · HC041 МОДЭ ШАНЬЮЙ'
                      )}
                    </span>
                    <span className="text-xs font-bold text-[#fbbf24]">
                      {t(
                        '📜 «Газар бол улсын үндэс мөн!» (Түүхэн орчуулгын эшлэл)',
                        '📜 "Land is the foundation of the State!" (Translated Historical Quote)',
                        '📜「土地とは国家の根本なり！」（史実翻訳引用）',
                        '📜 «Земля · вот основа государства!» (Историческая цитата)'
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-[#e2e8f0] leading-relaxed">
                    {t(
                      'Түүхээс Ultimate чадвар руу: Аав Түмэн шаньюй руугаа «Дуут сум» харваж, түмэн цэргээрээ зүү орох зайгүй харвуулсан түүхээс сэдэвлэн «Дуут Сумны Зарлиг: Түмэн Сумны Мөндөр» чадвар нь айлын бүх 6 хүнийг бус, Дуут сум туссан 3 дайсан руу төвлөрч (3 × 146% ATK + DEF -15%) буудаг.',
                      'From History to Ultimate Skill: Inspired by Modu Chanyu firing his whistling arrow so 10,000 horsemen shot the exact targets without hesitation, "Decree of the Whistling Arrow" focuses on 3 marked enemies (3 × 146% ATK + DEF -15%) instead of an overpowered 6-target wipe.',
                      '史実から奥義設計へ：冒頓単于が鳴鏑（めいてき）を放ち一万の騎兵に一斉射撃させた故事に基づき、奥義『鳴鏑の勅令・万矢の豪雨』は敵全体6名ではなく、鳴鏑が標示した3体の敵へ集中射撃（3体 × 146% ATK + DEF -15%）を行います。',
                      'От истории к Ультимейту: Вдохновлено приказом Модэ стрелять без колебаний туда, куда летит его свистящая стрела. Ультимейт «Указ Свистящей Стрелы» бьёт не по всем 6 врагам, а фокусирует ливень стрел на 3 помеченных целях (3 × 146% ATK + DEF -15%).'
                    )}
                  </p>
                </div>
                <button
                  onClick={() => {
                    const modu = VOICE_ULTIMATE_180_MASTER_DB.find((r) => r.cardId === 'HC041');
                    if (modu) setSelectedRecord(modu);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#f59e0b]/20 hover:bg-[#f59e0b]/30 border border-[#f59e0b] text-[#fbbf24] text-xs font-bold shrink-0 cursor-pointer"
                >
                  {t('HC041 Шалгах ->', 'Inspect HC041 ->', 'HC041を確認 ->', 'Открыть HC041 ->')}
                </button>
              </div>

              <div className="lg:col-span-5 rounded-xl bg-[#141a29] border border-[#ef4444]/40 p-3.5 space-y-1">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#f87171]" />
                  <span className="text-xs font-bold text-[#fca5a5]">
                    {t(
                      'БАЛАНСЫН АЛТАН ДҮРЭМ (Урд эгнээ vs Арын эгнээ vs Бүх 6 бай)',
                      'GOLDEN RULE OF BALANCE (Front Row vs Back Row vs All 6 Targets)',
                      'バランスの黄金律（前衛3体 vs 後衛3体 vs 全体6体）',
                      'ЗОЛОТОЕ ПРАВИЛО БАЛАНСА (Передний ряд vs Задний ряд vs Все 6 целей)'
                    )}
                  </span>
                </div>
                <p className="text-[11px] text-[#cbd5e1] leading-relaxed">
                  {t(
                    'Айлын бүх 6 хүн рүү өндөр damage-ээр дайрвал тоглоом шударга бус болно. Тиймээс ихэнх баатар зөвхөн Урд эгнээ (3 бай: 135%–155%), Арын эгнээ (3 бай: 128%–148%), эсвэл 1 бай (240%–275%) руу дайрна. Харин Бүх 6 хүн рүү дайрдаг баатрууд ердөө 75%–92% ATK бага damage үзүүлнэ!',
                    'Hitting all 6 enemies with high damage breaks 6v6 tactical fairness. Therefore most heroes strike Front Row (3 targets: 135%–155%), Back Row (3 targets: 128%–148%), or 1 target (240%–275%), while full 6-target AoE attacks are strictly capped at 75%–92% ATK!',
                    '敵6体全員に高倍率ダメージを与えると6v6の戦術性が崩壊します。そのため大半の英雄は前衛（3体：135%〜155%）、後衛（3体：128%〜148%）、または単体（240%〜275%）を狙い、全体6体攻撃は75%〜92% ATKに厳格制限されています！',
                    'Высокий урон сразу по всем 6 врагам разрушил бы баланс 6v6. Поэтому большинство героев бьют по Переднему ряду (3 цели: 135%–155%), Заднему ряду (3 цели: 128%–148%) или 1 цели (240%–275%), а урон по всем 6 врагам строго ограничен 75%–92% ATK!'
                  )}
                </p>
              </div>
            </div>

            {/* Target Templates Quick Filter Cards (CSS selectors 5-14) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#94a3b8] uppercase tracking-wider">
                  {t(
                    'Ultimate_Target_Templates · 2×3 Талбайн 10 Байны Загвар ба Хүчний Коэффициент (Дарж шүүж үзнэ үү):',
                    'Ultimate_Target_Templates · 10 Target Patterns & ATK Coefficients on 2×3 Grid (Click to filter):',
                    'Ultimate_Target_Templates · 2×3盤面の10種ターゲット型と威力係数（クリックで絞り込み）：',
                    'Ultimate_Target_Templates · 10 Шаблонов целей на поле 2×3 и коэффициенты ATK (Нажмите для фильтра):'
                  )}
                </span>
                {targetPatternFilter !== 'ALL' && (
                  <button
                    onClick={() => setTargetPatternFilter('ALL')}
                    className="text-[11px] text-[#fbbf24] hover:underline cursor-pointer"
                  >
                    {t(
                      `Бүх ${VOICE_ULTIMATE_180_MASTER_DB.length} картыг харуулах ✕`,
                      `Show all ${VOICE_ULTIMATE_180_MASTER_DB.length} cards ✕`,
                      `全${VOICE_ULTIMATE_180_MASTER_DB.length}カードを表示 ✕`,
                      `Показать все ${VOICE_ULTIMATE_180_MASTER_DB.length} карт ✕`
                    )}
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                {(Object.values(ULTIMATE_TARGET_TEMPLATES) as typeof ULTIMATE_TARGET_TEMPLATES[UltimateTargetPatternCode][]).map((tpl) => {
                  const isActive = targetPatternFilter === tpl.patternCode;
                  const count = patternCounts[tpl.patternCode] || 0;
                  return (
                    <button
                      key={tpl.patternCode}
                      onClick={() =>
                        setTargetPatternFilter(isActive ? 'ALL' : tpl.patternCode)
                      }
                      className={`text-left p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? 'bg-[#f59e0b]/20 border-[#f59e0b] ring-1 ring-[#f59e0b]'
                          : 'bg-[#131824] border-[#232c42] hover:border-[#3b4a6b]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-mono text-[10px] font-bold text-[#fbbf24]">
                            {tpl.maxTargets} {t('БАЙ', 'TARGETS', 'ターゲット', 'ЦЕЛ.')}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-[#0b0e14] font-mono text-[10px] text-[#94a3b8]">
                            {count} {t('дүр', 'heroes', '名', 'героев')}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[#f8fafc] leading-snug">
                          {TARGET_PATTERN_4LANG[tpl.patternCode]?.[lang]?.name || tpl.nameMn}
                        </div>
                      </div>
                      <div className="mt-2 pt-1.5 border-t border-[#1e2638] flex items-center justify-between font-mono text-[11px]">
                        <span className="text-[#34d399] font-bold">
                          {tpl.allowedCoeffMinPct}%–{tpl.allowedCoeffMaxPct}% ATK
                        </span>
                        <span className="text-[10px] text-[#64748b]">
                          Σ≤{tpl.totalBoardDamageCapPct}%
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Selected Hero Voice & 2x3 Target Visualizer Spotlight (div:nth-of-type(3) - CSS selectors 1-4) */}
        {selectedRecord && (
          <div className="p-5 bg-[#131926] border-b border-[#26304a]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 3 Cols: Hero Card Portrait & Identity */}
              <div className="lg:col-span-3 flex sm:flex-row lg:flex-col gap-3.5 bg-[#0b0e14] p-3.5 rounded-xl border border-[#232c42]">
                <div className="relative w-28 sm:w-36 lg:w-full aspect-[2/3] rounded-lg overflow-hidden border-2 border-[#f59e0b]/60 shrink-0 mx-auto">
                  <img
                    src={selectedRecord.portraitUrl}
                    alt={selectedLocalized.displayName}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-xs font-bold text-[#fbbf24]">
                    {selectedRecord.cardId}
                  </div>
                  <div className="absolute top-2 right-2">
                    <span
                      className={`px-2 py-0.5 rounded border font-mono text-xs font-bold ${
                        RARITY_BADGE_COLORS[selectedRecord.rarity]
                      }`}
                    >
                      {selectedRecord.rarity}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black via-black/85 to-transparent">
                    <div className="text-sm font-bold text-white leading-tight">
                      {selectedLocalized.displayName}
                    </div>
                    <div className="text-[11px] text-[#cbd5e1] truncate">
                      {selectedRecord.nameEn}
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#94a3b8]">
                      {t('Бүлэг:', 'Faction:', '陣営：', 'Фракция:')}
                    </span>
                    <span className="font-semibold text-[#fbbf24] text-right">
                      {selectedLocalized.displayFaction}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#94a3b8]">
                      {t('Соёл иргэншил:', 'Civilization:', '文明・地域：', 'Цивилизация:')}
                    </span>
                    <span className="font-semibold text-[#38bdf8] text-right">
                      {selectedLocalized.displayCivilization}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#94a3b8]">
                      {t('Үүрэг / Ангилал:', 'Role / Class:', '兵種・役職：', 'Роль / Класс:')}
                    </span>
                    <span className="font-semibold text-[#e2e8f0] text-right">
                      {selectedLocalized.displayRole}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#94a3b8]">Audio Asset ID:</span>
                    <span className="font-mono text-[11px] text-[#34d399]">
                      {selectedRecord.audioAssetPlaceholderId}
                    </span>
                  </div>
                </div>
              </div>

              {/* Center 5 Cols: 3 Voice Scripts & Historical Quote Policy + Playable Voice Engine (CSS selectors 1-3) */}
              <div className="lg:col-span-5 bg-[#0b0e14] p-4 rounded-xl border border-[#232c42] flex flex-col justify-between space-y-3">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Quote className="w-4 h-4 text-[#f59e0b]" />
                      <h3 className="text-sm font-bold text-[#f8fafc] uppercase tracking-wider">
                        {t(
                          'Дүрийн Хэлэх Алдартай Үгс (Voice_Ultimate_Master)',
                          'Hero Famous Voice Lines (Voice_Ultimate_Master)',
                          '英雄の名台詞ボイス（Voice_Ultimate_Master）',
                          'Знаменитые Реплики Героя (Voice_Ultimate_Master)'
                        )}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handlePlayAllThreeLines(selectedRecord)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] text-[11px] font-extrabold transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {t(
                            'Бүх 3 Үгийг Дараалж Сонсох',
                            'Play All 3 Voice Lines',
                            '全3ボイスを連続再生',
                            'Прослушать все 3 реплики'
                          )}
                        </span>
                      </button>
                      <span
                        className={`px-2 py-0.5 rounded border text-[10px] font-bold ${
                          QUOTE_POLICY_BADGES[selectedRecord.quoteAuthenticity].style
                        }`}
                      >
                        {selectedLocalized.displayQuotePolicy}
                      </span>
                    </div>
                  </div>

                  {/* Line 1: Summon / Intro (CSS selector 3) */}
                  <div
                    className={`p-3 rounded-lg border space-y-1.5 transition-all ${
                      playingVoiceKey === `${selectedRecord.cardId}_SUMMON`
                        ? 'bg-[#17233a] border-[#38bdf8] ring-1 ring-[#38bdf8]/60 shadow-lg'
                        : 'bg-[#131926] border-[#232c42]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#94a3b8]">
                      <span>
                        {t(
                          '1. КАРТ СУГАЛАХ / ТУЛААНД ОРОХ ҮГ (SUMMON LINE):',
                          '1. CARD SUMMON / BATTLE ENTRY LINE (SUMMON LINE):',
                          '1. カード召喚／参戦ボイス（SUMMON LINE）：',
                          '1. РЕПЛИКА ПРИЗЫВА / ВСТУПЛЕНИЯ В БОЙ (SUMMON LINE):'
                        )}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[#38bdf8]">VO_{selectedRecord.cardId}_SUMMON</span>
                        <button
                          type="button"
                          onClick={(e) => handleTriggerVoiceLine(selectedRecord, 'SUMMON', e)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-sans text-[11px] font-bold transition-all cursor-pointer ${
                            playingVoiceKey === `${selectedRecord.cardId}_SUMMON`
                              ? 'bg-[#ef4444] text-white shadow-md'
                              : loadingVoiceKey === `${selectedRecord.cardId}_SUMMON`
                              ? 'bg-[#38bdf8]/40 text-white border border-[#38bdf8]'
                              : 'bg-[#38bdf8]/20 hover:bg-[#38bdf8]/35 text-[#7dd3fc] border border-[#38bdf8]/50'
                          }`}
                        >
                          {loadingVoiceKey === `${selectedRecord.cardId}_SUMMON` ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              <span>{t('Бэлдэж байна...', 'Voicing...', '音声生成中...', 'Озвучка...')}</span>
                            </>
                          ) : playingVoiceKey === `${selectedRecord.cardId}_SUMMON` ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>{t('Зогсоох', 'Stop', '停止', 'Стоп')}</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-current" />
                              <span>{t('Сонсох', 'Listen', '再生', 'Слушать')}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-[#f8fafc] italic leading-relaxed whitespace-pre-line">
                      {selectedLocalized.displaySummonLine}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-[#1e2638]/80 text-[10px]">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border bg-[#38bdf8]/10 text-[#7dd3fc] border-[#38bdf8]/30 font-semibold">
                        <Mic className="w-2.5 h-2.5" />
                        {t('Сэтгэл хөдлөл:', 'Emotion:', '感情表現：', 'Эмоция:')}{' '}
                        {selectedPersonaLoc.summonEmotion}
                      </span>
                      <span className="text-[#94a3b8] font-mono">
                        {selectedPersonaLoc.archetypeTitle} (Pitch {selectedVocalPersona.basePitch}x)
                      </span>
                    </div>
                  </div>

                  {/* Line 2: Ultimate Trigger (CSS selector 2) */}
                  <div
                    className={`p-3 rounded-lg border space-y-1.5 transition-all ${
                      playingVoiceKey === `${selectedRecord.cardId}_ULTIMATE`
                        ? 'bg-gradient-to-r from-[#2b1e16] to-[#1d2338] border-[#fbbf24] ring-1 ring-[#fbbf24] shadow-lg'
                        : 'bg-gradient-to-r from-[#1f1918] to-[#171c2b] border-[#f59e0b]/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#fbbf24]">
                      <span>
                        {t(
                          '2. ULTIMATE ЧАДВАР ИДЭВХЖИХ УУХАЙ (ULTIMATE LINE):',
                          '2. ULTIMATE SKILL BATTLE CRY (ULTIMATE LINE):',
                          '2. 奥義（ULTIMATE）発動ボイス：',
                          '2. БОЕВОЙ КЛИЧ УЛЬТИМЕЙТА (ULTIMATE LINE):'
                        )}
                      </span>
                      <div className="flex items-center gap-2">
                        <span>{selectedRecord.audioAssetPlaceholderId}</span>
                        <button
                          type="button"
                          onClick={(e) => handleTriggerVoiceLine(selectedRecord, 'ULTIMATE', e)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-sans text-[11px] font-bold transition-all cursor-pointer ${
                            playingVoiceKey === `${selectedRecord.cardId}_ULTIMATE`
                              ? 'bg-[#ef4444] text-white shadow-md'
                              : loadingVoiceKey === `${selectedRecord.cardId}_ULTIMATE`
                              ? 'bg-[#fbbf24] text-[#090d16]'
                              : 'bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16]'
                          }`}
                        >
                          {loadingVoiceKey === `${selectedRecord.cardId}_ULTIMATE` ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              <span>{t('Бэлдэж байна...', 'Voicing...', '音声生成中...', 'Озвучка...')}</span>
                            </>
                          ) : playingVoiceKey === `${selectedRecord.cardId}_ULTIMATE` ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>{t('Зогсоох', 'Stop', '停止', 'Стоп')}</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-current" />
                              <span>
                                {t('Уухай Сонсох', 'Play War Cry', '奥義ボイス再生', 'Слушать клич')}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-sm sm:text-base font-bold text-[#fef08a] leading-relaxed">
                      {selectedLocalized.displayUltimateLine}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-[#f59e0b]/25 text-[10px]">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border bg-[#f59e0b]/20 text-[#fde047] border-[#f59e0b]/40 font-semibold">
                        <Mic className="w-2.5 h-2.5" />
                        {t('Сэтгэл хөдлөл:', 'Emotion:', '感情表現：', 'Эмоция:')}{' '}
                        {selectedPersonaLoc.ultimateEmotion}
                      </span>
                      <span className="text-[#fbbf24] font-mono">
                        {selectedPersonaLoc.acousticInstrument}
                      </span>
                    </div>
                  </div>

                  {/* Line 3: Victory Line (CSS selector 1) */}
                  <div
                    className={`p-3 rounded-lg border space-y-1.5 transition-all ${
                      playingVoiceKey === `${selectedRecord.cardId}_VICTORY`
                        ? 'bg-[#132620] border-[#10b981] ring-1 ring-[#10b981]/60 shadow-lg'
                        : 'bg-[#131926] border-[#232c42]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#94a3b8]">
                      <span>
                        {t(
                          '3. ЯЛАЛТЫН ҮГ (VICTORY LINE):',
                          '3. VICTORY DECLARATION (VICTORY LINE):',
                          '3. 勝利宣言ボイス（VICTORY LINE）：',
                          '3. РЕПЛИКА ПОБЕДЫ (VICTORY LINE):'
                        )}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[#34d399]">VO_{selectedRecord.cardId}_VICTORY</span>
                        <button
                          type="button"
                          onClick={(e) => handleTriggerVoiceLine(selectedRecord, 'VICTORY', e)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-sans text-[11px] font-bold transition-all cursor-pointer ${
                            playingVoiceKey === `${selectedRecord.cardId}_VICTORY`
                              ? 'bg-[#ef4444] text-white shadow-md'
                              : loadingVoiceKey === `${selectedRecord.cardId}_VICTORY`
                              ? 'bg-[#10b981]/40 text-white border border-[#10b981]'
                              : 'bg-[#10b981]/20 hover:bg-[#10b981]/35 text-[#34d399] border border-[#10b981]/50'
                          }`}
                        >
                          {loadingVoiceKey === `${selectedRecord.cardId}_VICTORY` ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              <span>{t('Бэлдэж байна...', 'Voicing...', '音声生成中...', 'Озвучка...')}</span>
                            </>
                          ) : playingVoiceKey === `${selectedRecord.cardId}_VICTORY` ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>{t('Зогсоох', 'Stop', '停止', 'Стоп')}</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-3 h-3 fill-current" />
                              <span>{t('Сонсох', 'Listen', '再生', 'Слушать')}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#cbd5e1] italic leading-relaxed">
                      {selectedLocalized.displayVictoryLine}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-[#1e2638]/80 text-[10px]">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border bg-[#10b981]/15 text-[#34d399] border-[#10b981]/30 font-semibold">
                        <Mic className="w-2.5 h-2.5" />
                        {t('Сэтгэл хөдлөл:', 'Emotion:', '感情表現：', 'Эмоция:')}{' '}
                        {selectedPersonaLoc.victoryEmotion}
                      </span>
                      <span className="text-[#94a3b8] font-mono">
                        {t('Хоолой:', 'Voice:', 'ボイス：', 'Голос:')} {selectedVocalPersona.geminiVoiceName} ({selectedPersonaLoc.genderLabel})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Character Vocal Timbre, Acting Direction & Voice Engine Mode Footer */}
                <div className="pt-2 border-t border-[#1e2638] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111622] px-3 py-2 rounded-lg border border-[#232c42]">
                    <div className="text-[11px] text-[#cbd5e1]">
                      <strong className="text-[#38bdf8]">
                        {t('Дүрийн Хоолойн Өнгө:', 'Vocal Timbre:', '声色・音色特性：', 'Тембр голоса:')}
                      </strong>{' '}
                      {selectedPersonaLoc.timbreSummary}
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {/* Acting Emotion Intensity Selector */}
                      <select
                        value={voiceActingMode}
                        onChange={(e) => setVoiceActingMode(e.target.value as VoiceActingMode)}
                        aria-label={t('Жүжиглэлтийн өнгө', 'Voice Acting Style', '演技トーン', 'Стиль озвучки')}
                        className="bg-[#0b0e14] border border-[#232c42] rounded-md px-2 py-0.5 text-[10px] font-semibold text-[#e2e8f0] focus:outline-none focus:border-[#f59e0b]"
                      >
                        <option value="AUTO">
                          {t('🎭 Автомат Дүрийн Сэтгэл Хөдлөл', '🎭 Auto Hero Persona', '🎭 自動・英雄演技', '🎭 Авто (Характер героя)')}
                        </option>
                        <option value="FIERCE">
                          {t('🔥 Хилэнт Догшин Уухай', '🔥 Fierce Battle Cry', '🔥 烈火の咆哮', '🔥 Яростный боевой клич')}
                        </option>
                        <option value="IMPERIAL">
                          {t('👑 Ихэмсэг Эзэн Хаан', '👑 Imperial Sovereign', '👑 威厳ある皇帝', '👑 Державный Император')}
                        </option>
                        <option value="CALM">
                          {t('📜 Ухаалаг Тайван Стратегич', '📜 Calm Strategist', '📜 沈着冷静な軍師', '📜 Хладнокровный Стратег')}
                        </option>
                      </select>

                      <div className="flex items-center gap-1 bg-[#0b0e14] p-0.5 rounded-md border border-[#232c42]">
                        <button
                          type="button"
                          onClick={() => {
                            setVoiceEngineMode('GEMINI_NEURAL_TTS');
                            setVoiceStatusNote(null);
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                            voiceEngineMode === 'GEMINI_NEURAL_TTS'
                              ? 'bg-[#f59e0b] text-[#090d16]'
                              : 'text-[#94a3b8] hover:text-white'
                          }`}
                        >
                          ✨ Gemini AI Voice ({selectedVocalPersona.geminiVoiceName})
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setVoiceEngineMode('INSTANT_BROWSER_SYNTH');
                            setVoiceStatusNote(null);
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-bold transition-colors cursor-pointer ${
                            voiceEngineMode === 'INSTANT_BROWSER_SYNTH'
                              ? 'bg-[#38bdf8] text-[#090d16]'
                              : 'text-[#94a3b8] hover:text-white'
                          }`}
                        >
                          {t(
                            '⚡ Браузер Синтез',
                            '⚡ Browser Synth',
                            '⚡ ブラウザ合成',
                            '⚡ Синтез браузера'
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {voiceStatusNote && (
                    <div className="px-3 py-1.5 rounded-md bg-[#ef4444]/10 border border-[#ef4444]/40 text-[11px] text-[#fca5a5] font-mono">
                      ⚠️ {voiceStatusNote}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[11px] text-[#94a3b8]">
                      <strong className="text-[#fbbf24]">
                        {t('Түүхэн эх сурвалж:', 'Historical Source:', '歴史的出典：', 'Исторический источник:')}
                      </strong>{' '}
                      {selectedLocalized.displayQuoteOrigin}
                    </div>
                    <button
                      onClick={() => handleCopySingleHeroVoice(selectedRecord)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e2638] hover:bg-[#2c3752] text-xs font-semibold text-[#f8fafc] shrink-0 cursor-pointer"
                    >
                      {copiedId === selectedRecord.cardId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#34d399]" />
                          <span>{t('Хууллаа!', 'Copied!', 'コピー完了！', 'Скопировано!')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>
                            {t(
                              'Үг & Баланс Хуулах',
                              'Copy Voice & Balance',
                              '台詞＆バランスをコピー',
                              'Копировать реплики и баланс'
                            )}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 4 Cols: 2x3 Grid Target Visualizer & Historical Lore-to-Balance Logic */}
              <div className="lg:col-span-4 bg-[#0b0e14] p-4 rounded-xl border border-[#232c42] flex flex-col justify-between space-y-3">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#fbbf24] uppercase tracking-wider flex items-center gap-1.5">
                      <Crosshair className="w-4 h-4" />
                      {t(
                        '2×3 Тулааны Талбайн Бай & Баланс',
                        '2×3 Battlefield Target & Balance',
                        '2×3戦場ターゲット＆威力バランス',
                        'Цели на поле 2×3 и Баланс'
                      )}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#1e2638] font-mono text-[11px] text-[#34d399] font-bold">
                      Rage: {selectedRecord.rageCost} · CD: {selectedRecord.cooldownTurns}{' '}
                      {t('ээлж', 'turns', 'ターン', 'ход.')}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#131926] border border-[#26304a]">
                    <div className="text-xs font-bold text-[#f8fafc]">
                      {selectedLocalized.displayUltimateName}
                    </div>
                    <div className="text-[11px] text-[#94a3b8] font-mono">
                      {selectedRecord.ultimateNameEn}
                    </div>
                  </div>

                  {/* Interactive 2x3 Target Grid Preview */}
                  <div className="p-3 rounded-xl bg-[#111622] border border-[#232c42]">
                    <div className="flex items-center justify-between text-[11px] mb-2">
                      <span className="font-semibold text-[#cbd5e1]">
                        {selectedRecord.targetPatternSpec.isAllyTarget
                          ? t(
                              '🛡️ Өөрийн 2×3 Баг (Холбоотон Бафф/Эдгээлт)',
                              '🛡️ Allied 2×3 Squad (Team Buff / Heal)',
                              '🛡️ 味方2×3部隊（バフ／回復）',
                              '🛡️ Свой отряд 2×3 (Бафф / Исцеление)'
                            )
                          : t(
                              '⚔️ Эсрэг 2×3 Баг (Дайсны Байрлал)',
                              '⚔️ Enemy 2×3 Formation (Target Slots)',
                              '⚔️ 敵軍2×3陣形（攻撃対象スロット）',
                              '⚔️ Строй врага 2×3 (Слоты атаки)'
                            )}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#fbbf24]">
                        {selectedRecord.targetPatternSpec.maxTargets}{' '}
                        {t('Бай', 'Targets', '体', 'Цел.')} × {selectedRecord.perTargetCoeffPct}% ATK
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {/* Front Row (Slots 1, 2, 3) */}
                      <div className="flex items-center gap-1.5">
                        <span className="w-16 text-[10px] font-mono text-[#94a3b8] shrink-0">
                          {t('УРД ЭГНЭЭ:', 'FRONT ROW:', '前衛列：', 'ПЕРЕДНИЙ:')}
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 flex-1">
                          {[1, 2, 3].map((slot) => {
                            const isHit = selectedRecord.targetPatternSpec.gridVisualSlots.includes(slot);
                            return (
                              <div
                                key={slot}
                                className={`py-2 px-1 rounded-lg border text-center font-mono text-xs transition-all ${
                                  isHit
                                    ? selectedRecord.targetPatternSpec.isAllyTarget
                                      ? 'bg-[#10b981]/25 border-[#10b981] text-[#6ee7b7] font-bold shadow-sm'
                                      : 'bg-[#ef4444]/25 border-[#ef4444] text-[#fca5a5] font-bold shadow-sm'
                                    : 'bg-[#0b0e14] border-[#1e2638] text-[#475569]'
                                }`}
                              >
                                <div className="text-[10px]">Slot {slot}</div>
                                <div>
                                  {isHit ? `${selectedRecord.perTargetCoeffPct}%` : '-'}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Back Row (Slots 4, 5, 6) */}
                      <div className="flex items-center gap-1.5">
                        <span className="w-16 text-[10px] font-mono text-[#94a3b8] shrink-0">
                          {t('АРЫН ЭГНЭЭ:', 'BACK ROW:', '後衛列：', 'ЗАДНИЙ:')}
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 flex-1">
                          {[4, 5, 6].map((slot) => {
                            const isHit = selectedRecord.targetPatternSpec.gridVisualSlots.includes(slot);
                            return (
                              <div
                                key={slot}
                                className={`py-2 px-1 rounded-lg border text-center font-mono text-xs transition-all ${
                                  isHit
                                    ? selectedRecord.targetPatternSpec.isAllyTarget
                                      ? 'bg-[#10b981]/25 border-[#10b981] text-[#6ee7b7] font-bold shadow-sm'
                                      : 'bg-[#f59e0b]/25 border-[#f59e0b] text-[#fde047] font-bold shadow-sm'
                                    : 'bg-[#0b0e14] border-[#1e2638] text-[#475569]'
                                }`}
                              >
                                <div className="text-[10px]">Slot {slot}</div>
                                <div>
                                  {isHit ? `${selectedRecord.perTargetCoeffPct}%` : '-'}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Historical Lore -> Ultimate Logic Explanation */}
                  <div className="p-2.5 rounded-lg bg-[#141a29] border border-[#2c3752] space-y-1">
                    <div className="text-[10px] font-mono uppercase text-[#fbbf24] font-bold">
                      {t(
                        'Түүхэн Домгоос Ургасан Логик & Хүчний Баланс:',
                        'Historical Lore Logic & Power Balance:',
                        '歴史的考証に基づく奥義ロジック＆威力バランス：',
                        'Историческая логика навыка и баланс урона:'
                      )}
                    </div>
                    <p className="text-[11px] text-[#e2e8f0] leading-relaxed">
                      {selectedLocalized.displayLoreLogic}
                    </p>
                    <p className="text-[11px] text-[#34d399] font-medium pt-1 border-t border-[#1e2638]">
                      ✦ {t('Нэмэлт нөлөө:', 'Secondary Effect:', '追加効果：', 'Доп. эффект:')}{' '}
                      {selectedLocalized.displaySecondaryEffect}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side-by-Side Comparison: Old Base Card vs New Era / Life-Stage Variant Card(s) */}
            {selectedPersonChain && (
              <div className="mt-4 pt-4 border-t border-[#26304a]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[#a855f7]/20 text-[#d8b4fe] border border-[#a855f7]/40 font-mono text-[11px] font-bold">
                      {t(
                        'ХУУЧИН КАРТ vs ШИНЭ ЭРИН КАРТ · ШУУД ХАРЬЦУУЛАЛТ',
                        'BASE CARD vs ERA-AWAKENED VARIANT · DIRECT COMPARISON',
                        '基本カード vs 時代覚醒カード・直接比較',
                        'БАЗОВАЯ КАРТА vs ЭПОХАЛЬНЫЙ ВАРИАНТ · СРАВНЕНИЕ'
                      )}
                    </span>
                    <span className="text-xs font-bold text-[#f8fafc]">
                      {localizeHeroName272(
                        selectedPersonChain.cardsInChain[0]?.canonicalHcId || selectedRecord.cardId,
                        selectedPersonChain.baseHeroNameMn,
                        selectedPersonChain.baseHeroNameEn,
                        lang
                      )}{' '}
                      ({selectedPersonChain.cardsInChain.length}{' '}
                      {t(
                        'өөр цаг үеийн тусдаа карт) · Цохилтын хүч, Ultimate чадвар & Хэлэх үгсийн ялгаа:',
                        'distinct era cards) · Differences in Stats, Ultimate Skill & Voice Lines:',
                        'つの時代別独立カード）· ステータス・奥義・名台詞ボイスの比較：',
                        'отдельные карты разных эпох) · Различия параметров, Ультимейта и реплик:'
                      )}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#94a3b8] font-mono">
                    {t(
                      'Карт дээр дарж дэлгэрэнгүй шалгана уу',
                      'Click any card to inspect details',
                      'カードをクリックして詳細を確認',
                      'Нажмите на карту для просмотра деталей'
                    )}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                  {selectedPersonChain.cardsInChain.map((chainCard) => {
                    const voiceRec = VOICE_ULTIMATE_180_MASTER_DB.find(
                      (r) => r.cardId === chainCard.canonicalHcId
                    );
                    const statRec = UNIFIED_220_EXPANDED_CARDS_DATABASE.find(
                      (c) => c.canonicalHcId === chainCard.canonicalHcId
                    );
                    if (!voiceRec || !statRec) return null;
                    const locVoice = localizeVoiceUltimateRecord(voiceRec, lang);
                    const isCurrent = voiceRec.cardId === selectedRecord.cardId;
                    return (
                      <div
                        key={chainCard.canonicalHcId}
                        onClick={() => setSelectedRecord(voiceRec)}
                        className={`rounded-xl p-3.5 border transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                          isCurrent
                            ? 'bg-[#1a162b] border-[#a855f7] ring-1 ring-[#a855f7]'
                            : 'bg-[#0b0e14] border-[#232c42] hover:border-[#a855f7]/60'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <img
                            src={voiceRec.portraitUrl}
                            alt={locVoice.displayName}
                            className="w-16 h-24 rounded-lg object-cover object-top border border-[#334155] shrink-0"
                          />
                          <div className="space-y-1 flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold ${
                                  chainCard.isEraVariant
                                    ? 'bg-[#a855f7] text-white'
                                    : 'bg-[#1e2638] text-[#fbbf24] border border-[#f59e0b]/40'
                                }`}
                              >
                                {voiceRec.cardId} ·{' '}
                                {chainCard.isEraVariant
                                  ? t('ШИНЭ ЭРИН КАРТ', 'ERA VARIANT CARD', '時代覚醒カード', 'ЭПОХАЛЬНАЯ КАРТА')
                                  : t('СУУРЬ КАРТ', 'BASE CARD', '基本カード', 'БАЗОВАЯ КАРТА')}
                              </span>
                              <span
                                className={`px-1.5 py-0.5 rounded border font-mono text-[10px] font-bold ${
                                  RARITY_BADGE_COLORS[voiceRec.rarity]
                                }`}
                              >
                                {voiceRec.rarity}
                              </span>
                            </div>
                            <div className="text-xs font-bold text-[#f8fafc] leading-snug">
                              {locVoice.displayName}
                            </div>
                            <div className="text-[10px] text-[#94a3b8]">
                              {locVoice.displayRole} · {locVoice.displayPeriod}
                            </div>
                            {/* Combat Stats Comparison */}
                            <div className="pt-1 flex flex-wrap items-center gap-2 font-mono text-[10px]">
                              <span className="text-[#f87171] font-bold">ATK: {statRec.atk}</span>
                              <span className="text-[#34d399]">HP: {statRec.hp}</span>
                              <span className="text-[#60a5fa]">DEF: {statRec.def}</span>
                              <span className="text-[#fbbf24]">SPD: {statRec.spd}</span>
                            </div>
                          </div>
                        </div>

                        {/* Distinct Ultimate Skill & 2x3 Attack Multiplier */}
                        <div className="p-2.5 rounded-lg bg-[#121723] border border-[#232c42] space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold text-[#fbbf24] truncate">
                              ⚡ {locVoice.displayUltimateName}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-[#0b0e14] border border-[#10b981]/40 font-mono text-[10px] font-bold text-[#34d399] shrink-0">
                              {voiceRec.targetPatternSpec.maxTargets}{' '}
                              {t('бай', 'targets', '体', 'цел.')} × {voiceRec.perTargetCoeffPct}% ATK
                            </span>
                          </div>
                          <div className="text-[10px] text-[#38bdf8] font-mono">
                            {t('Байны загвар:', 'Target Pattern:', 'ターゲット型：', 'Шаблон целей:')}{' '}
                            {locVoice.displayTargetPatternName}
                          </div>
                          <div className="text-[10px] text-[#cbd5e1]">
                            {locVoice.displaySecondaryEffect}
                          </div>
                        </div>

                        {/* Distinct Voice Lines with Play buttons */}
                        <div className="space-y-1.5 text-[11px]">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[#e2e8f0] italic leading-snug">
                              <strong className="text-[#94a3b8] not-italic">
                                {t('Оршил үг:', 'Summon:', '召喚：', 'Призыв:')}
                              </strong>{' '}
                              {locVoice.displaySummonLine}
                            </p>
                            <button
                              type="button"
                              onClick={(e) => handleTriggerVoiceLine(voiceRec, 'SUMMON', e)}
                              className="px-1.5 py-0.5 rounded bg-[#38bdf8]/20 hover:bg-[#38bdf8]/35 text-[#7dd3fc] border border-[#38bdf8]/40 text-[10px] font-bold shrink-0 cursor-pointer"
                            >
                              {playingVoiceKey === `${voiceRec.cardId}_SUMMON` ? '⏹' : '▶'}
                            </button>
                          </div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[#fef08a] leading-snug">
                              <strong className="text-[#f59e0b]">
                                {t('Ultimate үг:', 'Ultimate:', '奥義：', 'Ультимейт:')}
                              </strong>{' '}
                              {locVoice.displayUltimateLine}
                            </p>
                            <button
                              type="button"
                              onClick={(e) => handleTriggerVoiceLine(voiceRec, 'ULTIMATE', e)}
                              className="px-1.5 py-0.5 rounded bg-[#f59e0b] text-[#090d16] text-[10px] font-bold shrink-0 cursor-pointer"
                            >
                              {playingVoiceKey === `${voiceRec.cardId}_ULTIMATE` ? '⏹' : '▶'}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 272 Heroes x 4 Languages Persistent Batch Voice Archive Studio (14 Batches) */}
        <div className="p-4 sm:p-5 bg-[#0a0d14] border-b border-[#1e2638]">
          <HeroVoiceBatchVaultPanel
            allRecords={VOICE_ULTIMATE_180_MASTER_DB}
            selectedRecord={selectedRecord}
            savedManifest={savedManifest}
            voiceActingMode={voiceActingMode}
            onSelectHero={(rec) => setSelectedRecord(rec)}
            onRefreshManifest={refreshSavedManifest}
            onClipSaved={handleClipSaved}
          />
        </div>

        {/* Search & Multi-Filter Bar */}
        <div className="p-4 bg-[#0d111a] border-b border-[#1e2638] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center">
            {/* Search by Name / Code / Voice Line */}
            <div className="lg:col-span-4 relative">
              <Search className="w-4 h-4 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  'Дүрийн нэр (Чингис, Модун, Цезарь), код, үгээр хайх...',
                  'Search by hero name (Chinggis, Modu, Caesar), code, or quote...',
                  '英雄名（チンギス、冒頓、カエサル）、コード、台詞で検索...',
                  'Поиск по имени героя (Чингисхан, Модэ, Цезарь), коду или реплике...'
                )}
                className="w-full bg-[#141926] border border-[#26304a] rounded-lg pl-9 pr-8 py-2 text-xs text-[#f8fafc] placeholder-[#64748b] focus:outline-none focus:border-[#f59e0b]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#f8fafc] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Filter by Faction (Бүлэг) */}
            <div className="lg:col-span-2">
              <select
                value={factionFilter}
                onChange={(e) => setFactionFilter(e.target.value as 'ALL' | FactionGroupCode)}
                className="w-full bg-[#141926] border border-[#26304a] rounded-lg px-2.5 py-2 text-xs text-[#e2e8f0] focus:outline-none focus:border-[#f59e0b]"
              >
                <option value="ALL">
                  {t(
                    `Бүх 4 Бүлэг (${VOICE_ULTIMATE_180_MASTER_DB.length})`,
                    `All 4 Factions (${VOICE_ULTIMATE_180_MASTER_DB.length})`,
                    `全4陣営 (${VOICE_ULTIMATE_180_MASTER_DB.length})`,
                    `Все 4 Фракции (${VOICE_ULTIMATE_180_MASTER_DB.length})`
                  )}
                </option>
                {(Object.keys(FACTION_GROUP_LABELS) as FactionGroupCode[]).map((code, idx) => (
                  <option key={code} value={code}>
                    {idx + 1}. {FACTION_4LANG[code][lang].title}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Civilization (Соёл иргэншил) */}
            <div className="lg:col-span-2">
              <select
                value={civilizationFilter}
                onChange={(e) => setCivilizationFilter(e.target.value)}
                className="w-full bg-[#141926] border border-[#26304a] rounded-lg px-2.5 py-2 text-xs text-[#38bdf8] focus:outline-none focus:border-[#f59e0b]"
              >
                <option value="ALL">
                  {t(
                    `Бүх Соёл Иргэншил (${allCivilizations.length})`,
                    `All Civilizations (${allCivilizations.length})`,
                    `全文明・地域 (${allCivilizations.length})`,
                    `Все Цивилизации (${allCivilizations.length})`
                  )}
                </option>
                {allCivilizations.map((civ) => (
                  <option key={civ} value={civ}>
                    {localizeCivilizationTag(civ, lang)}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Target Pattern */}
            <div className="lg:col-span-2">
              <select
                value={targetPatternFilter}
                onChange={(e) =>
                  setTargetPatternFilter(e.target.value as 'ALL' | UltimateTargetPatternCode)
                }
                className="w-full bg-[#141926] border border-[#26304a] rounded-lg px-2.5 py-2 text-xs text-[#fbbf24] focus:outline-none focus:border-[#f59e0b]"
              >
                <option value="ALL">
                  {t(
                    'Бүх Байны Загвар (2×3)',
                    'All Target Patterns (2×3)',
                    '全ターゲット型 (2×3)',
                    'Все шаблоны целей (2×3)'
                  )}
                </option>
                {(Object.values(ULTIMATE_TARGET_TEMPLATES) as typeof ULTIMATE_TARGET_TEMPLATES[UltimateTargetPatternCode][]).map((tpl) => (
                  <option key={tpl.patternCode} value={tpl.patternCode}>
                    {TARGET_PATTERN_4LANG[tpl.patternCode]?.[lang]?.name || tpl.nameMn} ({tpl.allowedCoeffMinPct}%-{tpl.allowedCoeffMaxPct}%)
                  </option>
                ))}
              </select>
            </div>

            {/* Filter by Quote Authenticity Policy */}
            <div className="lg:col-span-2">
              <select
                value={quotePolicyFilter}
                onChange={(e) =>
                  setQuotePolicyFilter(e.target.value as 'ALL' | QuoteAuthenticityPolicy)
                }
                className="w-full bg-[#141926] border border-[#26304a] rounded-lg px-2.5 py-2 text-xs text-[#34d399] focus:outline-none focus:border-[#f59e0b]"
              >
                <option value="ALL">
                  {t(
                    `Бүх Эшлэлийн Төрөл (${VOICE_ULTIMATE_180_MASTER_DB.length})`,
                    `All Quote Policies (${VOICE_ULTIMATE_180_MASTER_DB.length})`,
                    `全引用ポリシー (${VOICE_ULTIMATE_180_MASTER_DB.length})`,
                    `Все типы реплик (${VOICE_ULTIMATE_180_MASTER_DB.length})`
                  )}
                </option>
                <option value="TRANSLATED_HISTORICAL_QUOTE">
                  {QUOTE_POLICY_4LANG.TRANSLATED_HISTORICAL_QUOTE[lang]} ({quotePolicyCounts.TRANSLATED_HISTORICAL_QUOTE})
                </option>
                <option value="ORIGINAL_HISTORICAL_INSPIRED">
                  {QUOTE_POLICY_4LANG.ORIGINAL_HISTORICAL_INSPIRED[lang]} ({quotePolicyCounts.ORIGINAL_HISTORICAL_INSPIRED})
                </option>
                <option value="COLLECTIVE_UNIT_BARK">
                  {QUOTE_POLICY_4LANG.COLLECTIVE_UNIT_BARK[lang]} ({quotePolicyCounts.COLLECTIVE_UNIT_BARK})
                </option>
              </select>
            </div>
          </div>

          {/* Rarity Pills & Result Counter (Unified 272 Main Cards) */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <div className="inline-flex items-center bg-[#141926] p-0.5 rounded-lg border border-[#26304a] mr-2">
                <button
                  onClick={() => setCardScopeFilter('ALL_220')}
                  className="px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer bg-[#f59e0b] text-[#090d16]"
                >
                  {t(
                    'Үндсэн 272 Карт (HC001–HC272)',
                    'Main 272 Cards (HC001–HC272)',
                    '基本272カード（HC001–HC272）',
                    '272 Основных карты (HC001–HC272)'
                  )}
                </button>
              </div>

              <span className="text-[11px] text-[#94a3b8] mr-1">
                {t('Зэрэглэл (Rarity):', 'Rarity Tier:', 'ランク：', 'Ранг редкости:')}
              </span>
              {(['ALL', 'SS', 'S', 'A', 'B', 'C', 'D'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRarityFilter(r)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    rarityFilter === r
                      ? 'bg-[#f59e0b] text-[#090d16] border-[#f59e0b]'
                      : 'bg-[#141926] text-[#94a3b8] border-[#232c42] hover:text-[#f8fafc]'
                  }`}
                >
                  {r === 'ALL'
                    ? `${t('Бүгд', 'All', '全て', 'Все')} (${VOICE_ULTIMATE_180_MASTER_DB.length})`
                    : r}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#94a3b8] font-mono">
              {t('Илэрц:', 'Showing:', '表示件数：', 'Найдено:')}{' '}
              <strong className="text-[#fbbf24]">{filteredRecords.length}</strong> /{' '}
              {VOICE_ULTIMATE_180_MASTER_DB.length} {t('карт', 'cards', '枚', 'карт')}
            </div>
          </div>
        </div>

        {/* 272 Cards Voice & Ultimate Master Table */}
        <div className="overflow-x-auto max-h-[680px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#0b0e14] sticky top-0 z-10 border-b border-[#26304a] text-[11px] font-mono uppercase text-[#94a3b8]">
              <tr>
                <th className="py-3 px-3">
                  {t('Карт & Дүр', 'Card & Hero', 'カード＆英雄', 'Карта и Герой')}
                </th>
                <th className="py-3 px-3">
                  {t('Бүлэг & Соёл Иргэншил', 'Faction & Civilization', '陣営＆文明・地域', 'Фракция и Цивилизация')}
                </th>
                <th className="py-3 px-3">
                  {t(
                    'Хэлэх Алдартай Үгс & Дуу Тоглуулагч (Summon / Ultimate / Victory)',
                    'Famous Voice Lines & Audio Player (Summon / Ultimate / Victory)',
                    '名台詞ボイス＆音声プレーヤー（召喚／奥義／勝利）',
                    'Знаменитые Реплики и Аудиоплеер (Summon / Ultimate / Victory)'
                  )}
                </th>
                <th className="py-3 px-3">
                  {t('2×3 Ultimate Бай & Баланс', '2×3 Ultimate Target & Balance', '2×3奥義ターゲット＆威力', 'Цель 2×3 и Баланс Ультимейта')}
                </th>
                <th className="py-3 px-3">
                  {t('Түүхэн Домгоос Ургасан Логик', 'Historical Lore-to-Skill Logic', '歴史考証に基づく奥義ロジック', 'Историческая логика навыка')}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1e2638] text-xs">
              {filteredRecords.map((rec) => {
                const isSelected = selectedRecord.cardId === rec.cardId;
                const loc = localizeVoiceUltimateRecord(rec, lang);
                return (
                  <tr
                    key={rec.cardId}
                    onClick={() => setSelectedRecord(rec)}
                    className={`transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#f59e0b]/12'
                        : 'hover:bg-[#161d2e]'
                    }`}
                  >
                    {/* Col 1: Portrait, ID, Name, Rarity */}
                    <td className="py-3 px-3 align-top w-56">
                      <div className="flex items-start gap-2.5">
                        <img
                          src={rec.portraitUrl}
                          alt={loc.displayName}
                          className="w-11 h-14 rounded-md object-cover object-top border border-[#334155] shrink-0"
                        />
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[11px] font-bold text-[#fbbf24]">
                              {rec.cardId}
                            </span>
                            <span
                              className={`px-1.5 py-0.2 rounded border font-mono text-[10px] font-bold ${
                                RARITY_BADGE_COLORS[rec.rarity]
                              }`}
                            >
                              {rec.rarity}
                            </span>
                          </div>
                          <div className="font-bold text-[#f8fafc] leading-tight">
                            {loc.displayName}
                          </div>
                          <div className="text-[11px] text-[#94a3b8]">
                            {rec.nameEn}
                          </div>
                          <div className="flex flex-wrap items-center gap-1 pt-0.5">
                            {(['MN', 'EN', 'JA', 'RU'] as const).map((lCode) => {
                              const savedLines = (['SUMMON', 'ULTIMATE', 'VICTORY'] as const).filter(
                                (lt) =>
                                  Boolean(
                                    savedManifest?.entries?.[
                                      `${rec.cardId}_${lt}_${lCode}_${voiceActingMode}`
                                    ]
                                  )
                              ).length;
                              return (
                                <span
                                  key={lCode}
                                  className={`px-1 py-0.2 rounded text-[9px] font-mono font-bold border ${
                                    savedLines === 3
                                      ? 'bg-[#10b981]/20 text-[#34d399] border-[#10b981]/50'
                                      : savedLines > 0
                                      ? 'bg-[#f59e0b]/15 text-[#fbbf24] border-[#f59e0b]/40'
                                      : 'bg-[#0b0e14] text-[#475569] border-[#1e2638]'
                                  }`}
                                >
                                  {lCode}
                                  {savedLines === 3 ? '✓' : savedLines > 0 ? savedLines : ''}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Col 2: Faction & Civilization */}
                    <td className="py-3 px-3 align-top w-48 space-y-1">
                      <div className="text-[11px] font-semibold text-[#fbbf24]">
                        {loc.displayFaction}
                      </div>
                      <div className="inline-block px-2 py-0.5 rounded bg-[#141c2e] border border-[#293552] text-[11px] text-[#38bdf8]">
                        {loc.displayCivilization}
                      </div>
                      <div className="text-[11px] text-[#94a3b8]">
                        {loc.displayRole} · {loc.displayPeriod}
                      </div>
                    </td>

                    {/* Col 3: Voice Lines + Play Buttons */}
                    <td className="py-3 px-3 align-top max-w-md space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${
                            QUOTE_POLICY_BADGES[rec.quoteAuthenticity].style
                          }`}
                        >
                          {loc.displayQuotePolicy}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => handleTriggerVoiceLine(rec, 'SUMMON', e)}
                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                              playingVoiceKey === `${rec.cardId}_SUMMON`
                                ? 'bg-[#ef4444] text-white border-[#ef4444]'
                                : loadingVoiceKey === `${rec.cardId}_SUMMON`
                                ? 'bg-[#38bdf8]/40 text-white border-[#38bdf8]'
                                : 'bg-[#38bdf8]/15 text-[#7dd3fc] border-[#38bdf8]/40 hover:bg-[#38bdf8]/30'
                            }`}
                          >
                            {loadingVoiceKey === `${rec.cardId}_SUMMON`
                              ? '⏳'
                              : playingVoiceKey === `${rec.cardId}_SUMMON`
                              ? '⏹'
                              : '▶'}{' '}
                            {t('Оршил', 'Summon', '召喚', 'Призыв')}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleTriggerVoiceLine(rec, 'ULTIMATE', e)}
                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                              playingVoiceKey === `${rec.cardId}_ULTIMATE`
                                ? 'bg-[#ef4444] text-white border-[#ef4444]'
                                : loadingVoiceKey === `${rec.cardId}_ULTIMATE`
                                ? 'bg-[#fbbf24] text-[#090d16] border-[#fbbf24]'
                                : 'bg-[#f59e0b]/25 text-[#fde047] border-[#f59e0b]/50 hover:bg-[#f59e0b]/40'
                            }`}
                          >
                            {loadingVoiceKey === `${rec.cardId}_ULTIMATE`
                              ? '⏳'
                              : playingVoiceKey === `${rec.cardId}_ULTIMATE`
                              ? '⏹'
                              : '▶'}{' '}
                            Ultimate
                          </button>
                          <button
                            type="button"
                            onClick={(e) => handleTriggerVoiceLine(rec, 'VICTORY', e)}
                            className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                              playingVoiceKey === `${rec.cardId}_VICTORY`
                                ? 'bg-[#ef4444] text-white border-[#ef4444]'
                                : loadingVoiceKey === `${rec.cardId}_VICTORY`
                                ? 'bg-[#10b981]/40 text-white border-[#10b981]'
                                : 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40 hover:bg-[#10b981]/30'
                            }`}
                          >
                            {loadingVoiceKey === `${rec.cardId}_VICTORY`
                              ? '⏳'
                              : playingVoiceKey === `${rec.cardId}_VICTORY`
                              ? '⏹'
                              : '▶'}{' '}
                            {t('Ялалт', 'Victory', '勝利', 'Победа')}
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-[#e2e8f0] italic">
                        <strong className="text-[#94a3b8] not-italic">
                          {t('Оршил:', 'Summon:', '召喚：', 'Призыв:')}
                        </strong>{' '}
                        {loc.displaySummonLine}
                      </p>
                      <p className="text-xs font-semibold text-[#fef08a]">
                        <strong className="text-[#f59e0b]">Ultimate:</strong>{' '}
                        {loc.displayUltimateLine}
                      </p>
                      <p className="text-[11px] text-[#cbd5e1] italic">
                        <strong className="text-[#34d399] not-italic">
                          {t('Ялалт:', 'Victory:', '勝利：', 'Победа:')}
                        </strong>{' '}
                        {loc.displayVictoryLine}
                      </p>
                    </td>

                    {/* Col 4: 2x3 Target Pattern & Damage Multiplier */}
                    <td className="py-3 px-3 align-top w-56 space-y-1.5">
                      <div className="font-bold text-[#f8fafc]">
                        {loc.displayUltimateName}
                      </div>
                      <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#0b0e14] border border-[#26304a] font-mono text-[11px]">
                        <span className="text-[#fbbf24] font-bold">
                          {rec.targetPatternSpec.maxTargets} {t('бай', 'targets', '体', 'цел.')}
                        </span>
                        <span className="text-[#64748b]">|</span>
                        <span className="text-[#34d399] font-bold">
                          {rec.perTargetCoeffPct}% ATK
                        </span>
                      </div>
                      <div className="text-[11px] text-[#cbd5e1]">
                        {loc.displayTargetPatternName}
                      </div>
                      <div className="text-[10px] text-[#34d399]">
                        {loc.displaySecondaryEffect}
                      </div>
                    </td>

                    {/* Col 5: Historical Lore-to-Skill Logic */}
                    <td className="py-3 px-3 align-top max-w-xs text-[11px] text-[#cbd5e1] leading-relaxed">
                      {loc.displayLoreLogic}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Unity C# Balance Validator Modal */}
      {showCSharpModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111520] border border-[#2c3752] rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl">
            <div className="px-5 py-3.5 bg-[#161c2a] border-b border-[#26304a] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#34d399]" />
                <h3 className="text-sm font-bold text-[#f8fafc]">
                  UltimateBalanceValidator.cs · Server-Authoritative 2×3 Target Scaling
                </h3>
              </div>
              <button
                onClick={() => setShowCSharpModal(false)}
                className="text-[#94a3b8] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-3">
              <pre className="p-3.5 rounded-xl bg-[#0b0e14] border border-[#1e2638] text-[11px] font-mono text-[#a7f3d0] overflow-x-auto max-h-[420px]">
                {unityCSharpEvaluatorCode}
              </pre>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(unityCSharpEvaluatorCode);
                    setCopiedCSharp(true);
                    setTimeout(() => setCopiedCSharp(false), 2000);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#10b981] text-[#06130e] text-xs font-bold cursor-pointer"
                >
                  {copiedCSharp ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copiedCSharp
                      ? t('C# Код Хууллаа!', 'C# Code Copied!', 'C#コードをコピー完了！', 'C# код скопирован!')
                      : t('C# Код Хуулах', 'Copy C# Code', 'C#コードをコピー', 'Копировать C# код')}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

