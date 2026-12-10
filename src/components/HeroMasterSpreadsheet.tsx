import React, { useState, useMemo } from 'react';
import {
  FileSpreadsheet,
  Download,
  Copy,
  Check,
  Search,
  AlertTriangle,
  Sparkles,
  Shield,
  Swords,
  Zap,
  Code2,
  X,
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Table as TableIcon,
  Crown,
  Link2,
  Star,
  Type,
  Image as ImageIcon,
  BookOpen
} from 'lucide-react';
import {
  FactionGroupCode,
  RarityTier,
  FACTION_GROUP_LABELS
} from '../data/heroesMasterDatabase';
import {
  Unified180HeroRecord,
  buildPromptBibleV2FullPrompt
} from '../data/unifiedCharacterDatabase';
import {
  UNIFIED_220_FULL_HERO_CARDS_DATABASE
} from '../data/eraVariantCardExpansion220Data';
import { HistoricalStatusType } from '../data/characterMasterArchitectureData';
import {
  MONGOLIAN_CYRILLIC_FONTS,
  CyrillicFontKey,
  RANK_COLOR_SPECS
} from './CardTypographyAndVisualStudio';
import {
  HERO_HISTORICAL_COSTUME_NOTES,
  AI_PAINTED_HERO_PORTRAITS,
  ERA_VARIANT_40_PORTRAITS
} from '../utils/heroPortrait180Generator';
import {
  COMBAT_CLASS_DEFINITIONS_9,
  CLASS_ICON_WEB_ASSET_MAP
} from '../data/combatClassSystemV7Data';
import {
  HERO_CLASS_ASSIGNMENTS_180_V7
} from '../data/heroClassAssignments180V7';
import { useLanguage } from '../i18n/LanguageContext';
import {
  FACTION_4LANG,
  localizeMasterHero272,
  localizeCombatClass9,
  COMBAT_CLASS_9_4LANG
} from '../i18n/heroLocalization272';

const RARITY_BADGE_STYLES: Record<RarityTier, string> = {
  SS: 'bg-[#f22e2e]/20 text-[#fca5a5] border-[#f22e2e]/60',
  S: 'bg-[#ffc726]/20 text-[#fde047] border-[#ffc726]/60',
  A: 'bg-[#a640e6]/20 text-[#d8b4fe] border-[#a640e6]/60',
  B: 'bg-[#338cf2]/20 text-[#93c5fd] border-[#338cf2]/60',
  C: 'bg-[#40bf59]/20 text-[#86efac] border-[#40bf59]/60',
  D: 'bg-[#8c8c8c]/20 text-[#cbd5e1] border-[#8c8c8c]/60',
};

const FACTION_BADGE_STYLES: Record<FactionGroupCode, string> = {
  STEPPE_LORDS: 'bg-[#f59e0b]/12 text-[#fbbf24] border-[#f59e0b]/30',
  WESTERN_CONQUERORS: 'bg-[#3b82f6]/12 text-[#60a5fa] border-[#3b82f6]/30',
  DESERT_LIONS: 'bg-[#10b981]/12 text-[#34d399] border-[#10b981]/30',
  EASTERN_GENERALS: 'bg-[#ec4899]/12 text-[#f472b6] border-[#ec4899]/30',
};

export const HeroMasterSpreadsheet: React.FC = () => {
  const { lang, t } = useLanguage();
  const [viewMode, setViewMode] = useState<'cards' | 'sheet'>('cards');
  const [cardFontKey, setCardFontKey] = useState<CyrillicFontKey>('oswald');
  const [cardPortraitMode, setCardPortraitMode] = useState<'hybrid_180' | 'faction_ai'>('hybrid_180');
  const [rosterFilter, setRosterFilter] = useState<
    'ALL_220' | 'BALANCE_40' | 'ALL' | 'ERA_VARIANTS_40' | 'CORE_40' | 'CANDIDATE_140' | 'AI_PAINTED_9' | 'UNGENERATED_98'
  >('ALL_220');
  const [factionFilter, setFactionFilter] = useState<'ALL' | FactionGroupCode>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | RarityTier>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | HistoricalStatusType>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedHero, setSelectedHero] = useState<Unified180HeroRecord>(
    UNIFIED_220_FULL_HERO_CARDS_DATABASE[0]
  );

  // Prompt Bible v2.0 Studio state
  const [promptPlatform, setPromptPlatform] = useState<'chatgpt' | 'gemini'>('chatgpt');
  const [promptShotType, setPromptShotType] = useState<'portrait' | 'full_body'>('portrait');
  const [promptFrameMode, setPromptFrameMode] = useState<'FRAME_OFF' | 'FRAME_ON'>('FRAME_OFF');

  const [copiedTsv, setCopiedTsv] = useState(false);
  const [copiedUngeneratedPrompts, setCopiedUngeneratedPrompts] = useState(false);
  const [copiedPromptId, setCopiedPromptId] = useState<number | null>(null);
  const [copiedMasterPromptId, setCopiedMasterPromptId] = useState<number | null>(null);
  const [copiedBriefOnly, setCopiedBriefOnly] = useState(false);
  const [copiedCSharp, setCopiedCSharp] = useState(false);
  const [showCSharpModal, setShowCSharpModal] = useState(false);
  const [sortField, setSortField] = useState<'index' | 'rarity' | 'hp' | 'atk' | 'def' | 'spd'>('index');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  const rarityRankOrder: Record<RarityTier, number> = {
    SS: 6,
    S: 5,
    A: 4,
    B: 3,
    C: 2,
    D: 1,
  };

  const ungeneratedHeroesList = useMemo(
    () => UNIFIED_220_FULL_HERO_CARDS_DATABASE.filter((h) => !h.hasDedicatedAiPainting),
    []
  );

  const filteredHeroes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = UNIFIED_220_FULL_HERO_CARDS_DATABASE.filter((hero) => {
      if (rosterFilter === 'ALL' && hero.index > 180) return false;
      if (rosterFilter === 'ERA_VARIANTS_40' && (hero.index <= 180 || hero.index > 220)) return false;
      if (rosterFilter === 'BALANCE_40' && hero.index <= 220) return false;
      if (rosterFilter === 'CORE_40' && (hero.index > 180 || hero.bibleRosterTier !== 'CORE_40')) return false;
      if (rosterFilter === 'CANDIDATE_140' && (hero.index > 180 || hero.bibleRosterTier !== 'CANDIDATE_140')) return false;
      if (rosterFilter === 'AI_PAINTED_9' && !hero.hasDedicatedAiPainting) return false;
      if (rosterFilter === 'UNGENERATED_98' && hero.hasDedicatedAiPainting) return false;
      if (factionFilter !== 'ALL' && hero.factionCode !== factionFilter) return false;
      if (rarityFilter !== 'ALL' && hero.rarity !== rarityFilter) return false;
      if (statusFilter !== 'ALL' && hero.historicalStatus !== statusFilter) return false;
      if (q) {
        const locEn = localizeMasterHero272(hero, 'EN');
        const locJa = localizeMasterHero272(hero, 'JA');
        const locRu = localizeMasterHero272(hero, 'RU');
        const hay = [
          hero.bibleCode,
          locEn.hcId,
          hero.nameMn,
          hero.nameEn,
          locJa.displayName,
          locRu.displayName,
          hero.roleClassMn,
          locEn.displayRole,
          locJa.displayRole,
          locRu.displayRole,
          hero.factionNameMn,
          locEn.displayFaction,
          locJa.displayFaction,
          locRu.displayFaction,
          hero.eraNameMn,
          locEn.displayEra,
          locJa.displayEra,
          locRu.displayEra,
          hero.historicalPeriod,
          hero.shortHistoryMn,
          locEn.displayShortHistory,
          locJa.displayShortHistory,
          locRu.displayShortHistory,
          hero.sourceHistoricalStatusMn,
          hero.cultureOrCandidateNoteMn,
          hero.designBriefEn,
          hero.aiPromptMn,
          `#${hero.index}`,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      let diff = 0;
      if (sortField === 'index') diff = a.index - b.index;
      else if (sortField === 'rarity') diff = rarityRankOrder[b.rarity] - rarityRankOrder[a.rarity];
      else if (sortField === 'hp') diff = b.baseStats.hp - a.baseStats.hp;
      else if (sortField === 'atk') diff = b.baseStats.atk - a.baseStats.atk;
      else if (sortField === 'def') diff = b.baseStats.def - a.baseStats.def;
      else if (sortField === 'spd') diff = b.baseStats.spd - a.baseStats.spd;
      return sortAsc ? diff : -diff;
    });
  }, [rosterFilter, factionFilter, rarityFilter, statusFilter, searchQuery, sortField, sortAsc]);

  const rosterSummary = useMemo(() => {
    const counts: Record<RarityTier, number> = { SS: 0, S: 0, A: 0, B: 0, C: 0, D: 0 };
    UNIFIED_220_FULL_HERO_CARDS_DATABASE.forEach((h) => {
      counts[h.rarity] += 1;
    });
    return counts;
  }, []);

  const spreadsheetHeaders = [
    '№',
    'Код (Bible ID)',
    'Багц (Roster Tier)',
    'Дүрийн нэр (MN)',
    'Нэр (EN)',
    'Бүлэг / Фракц',
    'Зэрэглэл (Rarity)',
    'Ангилал (Role/Class)',
    'Түүхэн Статус (Файлд)',
    'Соёл / Улс / Нэр дэвшигчийн төлөв',
    'Эрин үе ба Он тоолол',
    'Товч намтар (Historical Story Anchor MN)',
    'HP',
    'ATK',
    'DEF',
    'SPD',
    'CRIT%',
    '3×3 Байрлал',
    'Тусгай чадвар (Ultimate)',
    'Идэвхгүй чадвар (Passive)',
    'Хослол (Synergy)',
    'Анхны Visual Seed (MN)',
    'Character-Specific Design Brief (EN v2.0)',
  ];

  const handleCopyForGoogleSheets = () => {
    const rows = filteredHeroes.map((h) => [
      h.index,
      h.bibleCode,
      'Үндсэн 272 Карт (HC001–HC272)',
      h.nameMn,
      h.nameEn,
      h.factionNameMn,
      h.rarity,
      h.roleClassMn,
      h.sourceHistoricalStatusMn,
      h.cultureOrCandidateNoteMn,
      `${h.eraNameMn} (${h.historicalPeriod})`,
      h.shortHistoryMn,
      h.baseStats.hp,
      h.baseStats.atk,
      h.baseStats.def,
      h.baseStats.spd,
      `${h.baseStats.critPct}%`,
      h.gridRowHintMn,
      `${h.ultimateSkillNameMn}: ${h.ultimateSkillDescMn}`,
      h.passiveSkillMn,
      h.synergyPartnersMn,
      h.aiPromptMn,
      h.designBriefEn,
    ]);

    const tsvContent = [
      spreadsheetHeaders.join('\t'),
      ...rows.map((r) =>
        r
          .map((cell) =>
            String(cell)
              .replace(/\t/g, ' ')
              .replace(/\r?\n/g, ' ')
          )
          .join('\t')
      ),
    ].join('\n');

    navigator.clipboard.writeText(tsvContent);
    setCopiedTsv(true);
    setTimeout(() => setCopiedTsv(false), 3000);
  };

  const handleDownloadCsv = () => {
    const escapeCsv = (val: string | number) => {
      const str = String(val).replace(/"/g, '""');
      return `"${str}"`;
    };

    const rows = filteredHeroes.map((h) => [
      h.index,
      h.bibleCode,
      'Үндсэн 272 Карт (HC001–HC272)',
      h.nameMn,
      h.nameEn,
      h.factionNameMn,
      h.rarity,
      h.roleClassMn,
      h.sourceHistoricalStatusMn,
      h.cultureOrCandidateNoteMn,
      `${h.eraNameMn} (${h.historicalPeriod})`,
      h.shortHistoryMn,
      h.baseStats.hp,
      h.baseStats.atk,
      h.baseStats.def,
      h.baseStats.spd,
      `${h.baseStats.critPct}%`,
      h.gridRowHintMn,
      `${h.ultimateSkillNameMn}: ${h.ultimateSkillDescMn}`,
      h.passiveSkillMn,
      h.synergyPartnersMn,
      h.aiPromptMn,
      h.designBriefEn,
    ]);

    const csvContent =
      '\uFEFF' +
      [
        spreadsheetHeaders.map(escapeCsv).join(','),
        ...rows.map((r) => r.map(escapeCsv).join(',')),
      ].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `HistoricalConquerors_${filteredHeroes.length}Heroes_PromptBibleV2.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyPrompt = (hero: Unified180HeroRecord, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(hero.designBriefEn);
    setCopiedPromptId(hero.index);
    setTimeout(() => setCopiedPromptId(null), 2000);
  };

  const handleCopyMasterPrompt = (hero: Unified180HeroRecord, e: React.MouseEvent) => {
    e.stopPropagation();
    const fullPrompt = buildPromptBibleV2FullPrompt(
      hero,
      promptPlatform,
      promptShotType,
      promptFrameMode
    );
    navigator.clipboard.writeText(fullPrompt);
    setCopiedMasterPromptId(hero.index);
    setTimeout(() => setCopiedMasterPromptId(null), 2500);
  };

  const buildUngeneratedMasterPromptsPackText = () => {
    const targetList =
      ungeneratedHeroesList.length > 0 ? ungeneratedHeroesList : UNIFIED_220_FULL_HERO_CARDS_DATABASE;
    const uniqueJpgCount = new Set(Object.values(AI_PAINTED_HERO_PORTRAITS)).size;
    const header = [
      '====================================================================================',
      ungeneratedHeroesList.length > 0
        ? `HISTORICAL CONQUERORS · ЗУРАГ ҮҮСГЭЭГҮЙ ҮЛДСЭН ${ungeneratedHeroesList.length} БААТРЫН БҮРЭН ПРОМПТ БАГЦ (v7 / Prompt Bible v2.0)`
        : `HISTORICAL CONQUERORS · БҮХ 272 БААТРЫН (HC001–HC272) AI ХӨРӨГ ЗУРАГ 100% БҮРЭН ҮҮССЭН ПРОМПТ БАГЦ (v7 / Prompt Bible v2.0)`,
      `Нийт 272 дүрээс: ${272 - ungeneratedHeroesList.length} / 272 дүр AI зурагтай (${uniqueJpgCount} өвөрмөц .jpg файл) | Үлдсэн: ${ungeneratedHeroesList.length} дүр`,
      'Загвар: 2:3 Vertical Hero Card Portrait • Polished Painterly Semi-Realistic • Түүхэн эрин үеийн хувцас хуяг + Соёл иргэншлийн арын фон • FRAME OFF',
      '====================================================================================',
      '',
    ].join('\n');

    const blocks = targetList.map((h, i) => {
      const hcId = `HC${String(h.index).padStart(3, '0')}`;
      const fullPrompt = buildPromptBibleV2FullPrompt(
        h,
        promptPlatform,
        promptShotType,
        promptFrameMode
      );
      return [
        `------------------------------------------------------------------------------------`,
        `[${i + 1}/${targetList.length}] ${hcId} (${h.bibleCode}) · ${h.nameMn} / ${h.nameEn}`,
        `Бүлэг: ${h.factionNameMn} | Зэрэглэл: ${h.rarity} | Ангилал: ${h.roleClassMn}`,
        `Эрин үе ба Соёл: ${h.eraNameMn} (${h.historicalPeriod}) • ${h.cultureOrCandidateNoteMn || h.sourceHistoricalStatusMn}`,
        `Түүхэн Намтар ба Орчны Фокус: ${h.shortHistoryMn}`,
        `Visual Seed (MN): ${h.aiPromptMn}`,
        `------------------------------------------------------------------------------------`,
        fullPrompt,
        '',
      ].join('\n');
    });

    return header + blocks.join('\n');
  };

  const handleCopyAllUngeneratedPrompts = () => {
    const text = buildUngeneratedMasterPromptsPackText();
    navigator.clipboard.writeText(text);
    setCopiedUngeneratedPrompts(true);
    setTimeout(() => setCopiedUngeneratedPrompts(false), 3000);
  };

  const handleDownloadAllUngeneratedPromptsTxt = () => {
    const text = buildUngeneratedMasterPromptsPackText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      ungeneratedHeroesList.length > 0
        ? `HistoricalConquerors_Ungenerated_${ungeneratedHeroesList.length}_Heroes_Prompts_v7.txt`
        : `HistoricalConquerors_All_272_Heroes_Prompts_v8.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const unityCSharpSeederCode = useMemo(() => {
    const entries = UNIFIED_220_FULL_HERO_CARDS_DATABASE.map(
      (h) =>
        `            new HeroSeedEntry(${h.index}, "${h.bibleCode}", "${h.nameMn.replace(/"/g, '\\"')}", "${h.nameEn.replace(/"/g, '\\"')}", "${h.factionNameMn}", HeroRarity.${h.rarity}, "${h.roleClassMn.replace(/"/g, '\\"')}", "${h.eraNameMn} (${h.historicalPeriod})", "${h.sourceHistoricalStatusMn.replace(/"/g, '\\"')}", "${h.shortHistoryMn.replace(/"/g, '\\"')}", ${h.baseStats.hp}, ${h.baseStats.atk}, ${h.baseStats.def}, ${h.baseStats.spd}, "${h.designBriefEn.replace(/"/g, '\\"')}")`
    ).join(',\n');

    return `// Файлын байршил: Assets/_Project/Scripts/Editor/HeroRoster272GeneratorEditor.cs
// Бүх 272 түүхэн дүрийн (HC001..HC272) нэр, товч намтар, үзүүлэлт ба Art Prompt Bible v2.0-ийг
// Unity 6 ScriptableObject болгон автоматаар үүсгэгч Editor скрипт:
#if UNITY_EDITOR
using UnityEngine;
using UnityEditor;
using System.IO;
using HistoricalConquerors.Data;

namespace HistoricalConquerors.EditorTools
{
    public static class HeroRoster180GeneratorEditor
    {
        private struct HeroSeedEntry
        {
            public int Index;
            public string BibleCode;
            public string NameMn;
            public string NameEn;
            public string Faction;
            public HeroRarity Rarity;
            public string Role;
            public string EraAndPeriod;
            public string HistoricalStatus;
            public string ShortBiographyMn;
            public int Hp;
            public int Atk;
            public int Def;
            public int Spd;
            public string DesignBriefEn;

            public HeroSeedEntry(int index, string code, string nameMn, string nameEn, string faction, HeroRarity rarity, string role, string era, string status, string bio, int hp, int atk, int def, int spd, string brief)
            {
                Index = index; BibleCode = code; NameMn = nameMn; NameEn = nameEn; Faction = faction; Rarity = rarity;
                Role = role; EraAndPeriod = era; HistoricalStatus = status; ShortBiographyMn = bio;
                Hp = hp; Atk = atk; Def = def; Spd = spd; DesignBriefEn = brief;
            }
        }

        [MenuItem("Historical Conquerors/Generate All 180 Character Master ScriptableObjects (v2.0 Bible)")]
        public static void GenerateAll180MasterHeroes()
        {
            const string folderPath = "Assets/Data/Heroes180";
            if (!Directory.Exists(folderPath))
            {
                Directory.CreateDirectory(folderPath);
            }

            HeroSeedEntry[] roster = new HeroSeedEntry[]
            {
${entries}
            };

            int createdCount = 0;
            foreach (var item in roster)
            {
                string safeName = item.NameEn.Replace(" ", "_").Replace("(", "").Replace(")", "").Replace(".", "").Replace("/", "_");
                string assetPath = $"{folderPath}/{item.BibleCode}_{safeName}.asset";

                HeroData asset = AssetDatabase.LoadAssetAtPath<HeroData>(assetPath);
                if (asset == null)
                {
                    asset = ScriptableObject.CreateInstance<HeroData>();
                    AssetDatabase.CreateAsset(asset, assetPath);
                }

                asset.heroId = item.BibleCode;
                asset.heroName = item.NameMn;
                asset.faction = item.Faction;
                asset.role = item.Role;
                asset.rarity = item.Rarity;
                asset.attack = item.Atk;
                asset.defense = item.Def;
                asset.hp = item.Hp;
                EditorUtility.SetDirty(asset);
                createdCount++;
            }

            AssetDatabase.SaveAssets();
            AssetDatabase.Refresh();
            Debug.Log($"[Historical Conquerors] Амжилттай бүх {createdCount} дүрийн (HC_001..CAND_140) HeroData ScriptableObject үүслээ: {folderPath}");
        }
    }
}
#endif`;
  }, []);

  const handleSortClick = (field: 'index' | 'rarity' | 'hp' | 'atk' | 'def' | 'spd') => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(field === 'index');
    }
  };

  const getPortraitForHeroCard = (hero: Unified180HeroRecord) => {
    if (hero.hasDedicatedAiPainting && hero.dedicatedAiPortraitUrl) {
      return hero.dedicatedAiPortraitUrl;
    }
    if (cardPortraitMode === 'faction_ai') {
      return hero.factionPaintedPortraitUrl;
    }
    return hero.bespokeSvgPortraitUrl;
  };

  const selectedHeroLoc = localizeMasterHero272(selectedHero, lang);

  return (
    <section id="heroes-sheet" className="w-full">
      <div className="rounded-xl border border-[#23293a] bg-[#0f131c] shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="px-5 py-4 border-b border-[#1e2433] bg-[#131824] flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#10b981]/15 text-[#34d399] border border-[#10b981]/30">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                {t(
                  '272 Character Art Prompt Bible (v2.0) • 272/272 AI Зураг 100% Бүрэн',
                  '272 Character Art Prompt Bible (v2.0) • 272/272 AI Portraits 100% Complete',
                  '272キャラクター美術プロンプト聖典 (v2.0) • 272/272 AI肖像画 100%完備',
                  'Библия Арт-Промптов 272 Героев (v2.0) • 272/272 AI-портрета (100%)'
                )}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#f59e0b]/15 text-[#fbbf24] border border-[#f59e0b]/30">
                {t(
                  'Үндсэн 272 Карт (HC001–HC272 • Нэгдсэн Каноник Сан)',
                  'Main 272 Cards (HC001–HC272 • Unified Canonical Roster)',
                  '基本272カード（HC001–HC272・統合正史ロスター）',
                  '272 Основных карты (HC001–HC272 • Единый канонический реестр)'
                )}
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#f8fafc] tracking-wide">
              {t(
                'HISTORICAL CONQUERORS · ҮНДСЭН 272 КАРТЫН НЭГДСЭН САН (HC001–HC272)',
                'HISTORICAL CONQUERORS · UNIFIED 272 MAIN HERO CARDS DATABASE (HC001–HC272)',
                'HISTORICAL CONQUERORS · 基本272英雄カード統合データベース（HC001–HC272）',
                'HISTORICAL CONQUERORS · ЕДИНАЯ БАЗА 272 ОСНОВНЫХ КАРТ ГЕРОЕВ (HC001–HC272)'
              )}
            </h2>
            <p className="text-xs text-[#94a3b8]">
              {t(
                'Бүх 272 үндсэн карт (HC001–HC272)-ийг багцаар хуваахгүйгээр нэгдсэн үндсэн картын сан болгож, 4 Үндсэн Бүлэг (Фракц), 9 Тулааны Төрөл (Combat Class) болон 6 Зэрэглэл (SS–D)-ээр бүрэн уялдууллаа.',
                'All 272 main hero cards (HC001–HC272) unified into a single canonical roster across 4 Factions, 9 Combat Classes, and 6 Rarity Tiers (SS–D).',
                '全272枚の英雄カード（HC001–HC272）を単一の正史ロスターに統合し、4大陣営・9戦闘兵種・6ランク（SS〜D）で完全体系化しました。',
                'Все 272 основные карты героев (HC001–HC272) объединены в единый канонический реестр по 4 фракциям, 9 боевым классам и 6 рангам редкости (SS–D).'
              )}
            </p>
          </div>

          {/* View Mode Toggle + Export Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="#combat-class-counter-v7-studio"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 bg-[#06b6d4] hover:bg-[#0891b2] text-[#090d16] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {t(
                  '9 Combat Class & 272 Үндсэн Карт',
                  '9 Combat Classes & 272 Main Cards',
                  '9戦闘兵種＆基本272カード',
                  '9 Боевых классов и 272 Карты'
                )}
              </span>
            </a>
            <div className="inline-flex items-center bg-[#0b0e14] p-1 rounded-lg border border-[#2c354d]">
              <button
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-[#f59e0b] text-[#090d16]'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>
                  {t(
                    '272 Үндсэн Карт & Зураг',
                    '272 Hero Cards & Portraits',
                    '272カード＆肖像グリッド',
                    '272 Карты и Портреты'
                  )}
                </span>
              </button>
              <button
                onClick={() => setViewMode('sheet')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  viewMode === 'sheet'
                    ? 'bg-[#10b981] text-[#06130e]'
                    : 'text-[#94a3b8] hover:text-[#f8fafc]'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>
                  {t(
                    '272 Картын Хүснэгт (Sheet)',
                    '272 Cards Table (Sheet)',
                    '272カード一覧表（Sheet）',
                    'Таблица 272 Карт (Sheet)'
                  )}
                </span>
              </button>
            </div>

            <button
              onClick={handleCopyForGoogleSheets}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#10b981] hover:bg-[#059669] text-[#06130e] transition-colors cursor-pointer"
            >
              {copiedTsv ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {t(
                      'Google Sheets (Ctrl+V) бэлэн!',
                      'Ready for Google Sheets (Ctrl+V)!',
                      'Googleスプレッドシート貼付可！',
                      'Готово для Google Sheets (Ctrl+V)!'
                    )}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>
                    {t(
                      'Copy TSV (272 Карт)',
                      'Copy TSV (272 Cards)',
                      'TSVコピー（272カード）',
                      'Копировать TSV (272 карты)'
                    )}
                  </span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadCsv}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {t(
                  `.CSV Татах (${filteredHeroes.length} карт)`,
                  `Download .CSV (${filteredHeroes.length} cards)`,
                  `.CSVダウンロード（${filteredHeroes.length}枚）`,
                  `Скачать .CSV (${filteredHeroes.length} карт)`
                )}
              </span>
            </button>

            <button
              onClick={handleCopyAllUngeneratedPrompts}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#ec4899] hover:bg-[#db2777] text-white transition-colors cursor-pointer"
            >
              {copiedUngeneratedPrompts ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {t(
                      'Бүх 272 Промпт Хуулагдлаа!',
                      'All 272 Prompts Copied!',
                      '全272プロンプトをコピー完了！',
                      'Все 272 промпта скопированы!'
                    )}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>
                    {t(
                      'Бүх 272 Картын Промпт Хуулах (100%)',
                      'Copy All 272 Card Prompts (100%)',
                      '全272カードのプロンプトをコピー (100%)',
                      'Копировать все 272 промпта (100%)'
                    )}
                  </span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadAllUngeneratedPromptsTxt}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#8b5cf6] hover:bg-[#7c3aed] text-white transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {t(
                  'Бүх 272 Промпт (.TXT)',
                  'All 272 Prompts (.TXT)',
                  '全272プロンプト (.TXT)',
                  'Все 272 промпта (.TXT)'
                )}
              </span>
            </button>

            <button
              onClick={() => setShowCSharpModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#1e2638] hover:bg-[#283249] text-[#e2e8f0] border border-[#334155] transition-colors cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5 text-[#fbbf24]" />
              <span>Unity C# Hero Seeder</span>
            </button>
          </div>
        </div>

        {/* 272-Hero Unified Roster Distribution Banner */}
        <div className="px-5 py-2.5 bg-[#161c2a] border-b border-[#1e2433] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
          <div className="flex items-start sm:items-center gap-2 text-xs text-[#cbd5e1]">
            <BookOpen className="w-4 h-4 text-[#f59e0b] shrink-0" />
            <span>
              <strong className="text-[#fbbf24]">
                {t(
                  'Үндсэн 272 Карт (HC001–HC272 • 4 Фракц):',
                  'Main 272 Cards (HC001–HC272 • 4 Factions):',
                  '基本272カード（HC001–HC272・4大陣営）：',
                  '272 Основных карты (HC001–HC272 • 4 Фракции):'
                )}
              </strong>{' '}
              <span className="font-mono text-[#fbbf24]">
                1. {FACTION_4LANG.STEPPE_LORDS[lang].title} (53)
              </span>{' '}
              •{' '}
              <span className="font-mono text-[#60a5fa]">
                2. {FACTION_4LANG.WESTERN_CONQUERORS[lang].title} (90)
              </span>{' '}
              •{' '}
              <span className="font-mono text-[#34d399]">
                3. {FACTION_4LANG.DESERT_LIONS[lang].title} (64)
              </span>{' '}
              •{' '}
              <span className="font-mono text-[#f472b6]">
                4. {FACTION_4LANG.EASTERN_GENERALS[lang].title} (65)
              </span>{' '}
              ={' '}
              <strong>
                {t(
                  'Нийт 272 үндсэн карт',
                  'Total 272 main cards',
                  '合計272基本カード',
                  'Всего 272 основных карты'
                )}
              </strong>
              .
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0 font-mono text-[11px] tabular-nums">
            <span className="px-2 py-0.5 rounded bg-[#0b0e14] border border-[#23293a] text-[#94a3b8]">
              {t(
                'Нийт 272 Зэрэглэл:',
                'Total 272 Rarity Breakdown:',
                '全272カードのランク内訳：',
                'Распределение 272 карт по рангам:'
              )}
            </span>
            {(['SS', 'S', 'A', 'B', 'C', 'D'] as RarityTier[]).map((r) => (
              <span
                key={r}
                className={`px-2 py-0.5 rounded border font-semibold ${RARITY_BADGE_STYLES[r]}`}
              >
                {r}: {rosterSummary[r]}
              </span>
            ))}
          </div>
        </div>

        {/* Historical Costume & Legend Portrait Showcase (272/272 Portraits) */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#111726] via-[#171f32] to-[#111726] border-b border-[#26314a]">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-3">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f59e0b]" />
                <h3 className="text-xs sm:text-sm font-bold text-[#f8fafc] uppercase tracking-wider">
                  {t(
                    'Бүх 272/272 Түүхэн Хөрөг Зураг · 100% БҮРЭН (Үндсэн 272 Карт • HC001–HC272)',
                    'All 272/272 Historical AI Portraits · 100% COMPLETE (Main 272 Cards • HC001–HC272)',
                    '全272/272 歴史考証AI肖像画 · 100%コンプリート（基本272カード・HC001–HC272）',
                    'Все 272/272 Исторических AI-Портрета · 100% ГОТОВО (272 Карты • HC001–HC272)'
                  )}
                </h3>
              </div>
              <p className="text-[11px] text-[#94a3b8] mt-0.5">
                {t(
                  'Бүх 272 үндсэн карт (HC001–HC272) өөрийн тухайн цаг үеийн хувцас хуяг, соёл иргэншлийн онцлог, түүхэн орчин бүхий тусдаа 2:3 AI уран зурагтай:',
                  'Every one of the 272 main hero cards (HC001–HC272) features a dedicated 2:3 vertical AI portrait depicting era-accurate armor, cultural regalia, and civilization backdrop:',
                  '全272枚の基本カード（HC001–HC272）すべてに、時代考証に基づく甲冑・装束・文明背景を描いた専用2:3 AI肖像画を実装：',
                  'Каждая из 272 основных карт (HC001–HC272) имеет собственный вертикальный AI-портрет (2:3) с историческим доспехом и культурным фоном эпохи:'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <button
                onClick={() => {
                  setRosterFilter('ALL_220');
                  setFactionFilter('ALL');
                }}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                  factionFilter === 'ALL'
                    ? 'bg-[#ec4899] text-white border-[#f472b6]'
                    : 'bg-[#0b0e14] text-[#f472b6] border-[#ec4899]/40 hover:bg-[#ec4899]/20'
                }`}
              >
                {t(
                  '🎨 Бүх 272/272 AI Уран Зургийг Харах (100%)',
                  '🎨 View All 272/272 AI Portraits (100%)',
                  '🎨 全272/272 AI肖像画を表示 (100%)',
                  '🎨 Показать все 272/272 AI-портрета (100%)'
                )}
              </button>
              {(['STEPPE_LORDS', 'WESTERN_CONQUERORS', 'DESERT_LIONS', 'EASTERN_GENERALS'] as FactionGroupCode[]).map((fCode, idx) => (
                <button
                  key={fCode}
                  onClick={() => {
                    setRosterFilter('ALL_220');
                    setFactionFilter(fCode);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                    factionFilter === fCode
                      ? 'bg-[#f59e0b] text-[#090d16] border-[#fbbf24]'
                      : 'bg-[#0b0e14] text-[#cbd5e1] border-[#26314a] hover:border-[#f59e0b]/50'
                  }`}
                >
                  {t(
                    `Бүлэг ${idx + 1}: ${FACTION_4LANG[fCode].MN.title}`,
                    `Faction ${idx + 1}: ${FACTION_4LANG[fCode].EN.title}`,
                    `第${idx + 1}陣営：${FACTION_4LANG[fCode].JA.title.split('（')[0]}`,
                    `Фракция ${idx + 1}: ${FACTION_4LANG[fCode].RU.title}`
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal Scrollable Historical Portrait Gallery with Costume & Legend Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
            {([
              {
                batchTitle: t(
                  'Бүлэг 1 · Тал Нутгийн Эзэд (35/35 Хөрөг · 100% БҮРЭН!)',
                  'Batch 1 · Lords of the Steppe (35/35 Portraits · 100%!)',
                  '第1群 · 草原の覇者（35/35肖像・100%完備！）',
                  'Группа 1 · Владыки Великой Степи (35/35 Портретов · 100%!)'
                ),
                subtitle: t(
                  'Хүннү, Скиф, Түрэг, Кидан, Их Монгол (Чингис, Хубилай, Сүбээдэй, Зэв, Боорчи, Бөртэ, Мандухай, Жамуха, Өүлэн эх, Өгэдэй, Мөнх, Зүчи, Сорхагтани, Мухулай, Жэлмэ, Хутулун, Хайду), Алтан хан, Даян хаан, Галдан Бошигт',
                  'Xiongnu, Scythia, Göktürk, Khitan, Great Mongol Empire (Chinggis, Kublai, Subutai, Jebe, Bo-orchu, Börte, Mandukhai, Jamukha, Hoelun, Ögedei, Möngke, Jochi, Sorghaghtani, Muqali, Jelme, Khutulun, Kaidu), Altan, Dayan, Galdan',
                  '匈奴・スキタイ・突厥・契丹・大モンゴル帝国（チンギス、フビライ、スブタイ、ジェベ、ボオルチュ、ボルテ、マンドフハイ、ジャムカ、ホエルン、オゴデイ、モンケ、ジョチ、ソルコクタニ、ムカリ、ジェルメ、クトルン、カイドゥ）、ガルダン等',
                  'Хунну, Скифы, Тюрки, Кидани, Великая Монгольская империя (Чингисхан, Хубилай, Субэдэй, Джэбэ, Боорчу, Бортэ, Мандухай, Джамуха, Оэлун, Угэдэй, Мунке, Джучи, Сорхахтани, Мухали, Джэлмэ, Хутулун, Хайду), Галдан-Бошогту'
                ),
                faction: 'STEPPE_LORDS' as FactionGroupCode,
                heroIds: ['HC_001', 'HC_002', 'HC_003', 'HC_004', 'HC_005', 'HC_006', 'HC_007', 'HC_008', 'HC_009', 'HC_010', 'CAND_001', 'CAND_002', 'CAND_003', 'CAND_004', 'CAND_005', 'CAND_006', 'CAND_007', 'CAND_008', 'CAND_009', 'CAND_010', 'CAND_011', 'CAND_012', 'CAND_013', 'CAND_014', 'CAND_015', 'CAND_016', 'CAND_069', 'CAND_070', 'CAND_071', 'CAND_072', 'CAND_073', 'CAND_077', 'CAND_125', 'CAND_126', 'CAND_127'],
                borderColor: 'border-[#f59e0b]/40',
                badgeBg: 'bg-[#f59e0b]/15 text-[#fbbf24]',
              },
              {
                batchTitle: t(
                  'Бүлэг 2 · Өрнөдийн Байлдан Дагуулагчид (58/58 Хөрөг · 100% БҮРЭН!)',
                  'Batch 2 · Western Conquerors (58/58 Portraits · 100%!)',
                  '第2群 · 西洋・ロシアの征服者（58/58肖像・100%完備！）',
                  'Группа 2 · Завоеватели Запада и Руси (58/58 Портретов · 100%!)'
                ),
                subtitle: t(
                  'Грек/Македон, Ром, Викинг (Рагнар, Кнут, Харальд, Берсерк), Англи-Франц (Альфред, Этельфлед, Филипп II, Дю Геклен, Мушкетёр), Орос (Невский, Донской, Иван III, Суворов, Кутузов), Скандербег, Жеронимо, Текумсе',
                  'Greece/Macedon, Rome, Vikings (Ragnar, Cnut, Harald, Berserker), Anglo-French (Alfred, Aethelflaed, Philip II, Du Guesclin, Musketeer), Russia (Nevsky, Donskoy, Ivan III, Suvorov, Kutuzov), Skanderbeg, Geronimo, Tecumseh',
                  'ギリシャ／マケドニア、ローマ、ヴァイキング（ラグナル、クヌート、ハーラル）、英仏（アルフレッド大王、ジャンヌ、ナポレオン）、ロシア（ネフスキー、ドンスコイ、スヴォーロフ、クトゥーゾフ）、スカンデルベグ等',
                  'Греция/Македония, Рим, Викинги (Рагнар, Кнуд, Харальд), Англия и Франция (Альфред, Жанна, Наполеон, Мушкетёр), Русь и Россия (Невский, Донской, Иван III, Суворов, Кутузов), Скандербег, Джеронимо, Текумсе'
                ),
                faction: 'WESTERN_CONQUERORS' as FactionGroupCode,
                heroIds: ['HC_011', 'HC_012', 'HC_013', 'HC_014', 'HC_015', 'HC_016', 'HC_017', 'HC_018', 'HC_019', 'HC_020', 'CAND_017', 'CAND_018', 'CAND_019', 'CAND_020', 'CAND_021', 'CAND_022', 'CAND_023', 'CAND_024', 'CAND_025', 'CAND_026', 'CAND_027', 'CAND_028', 'CAND_029', 'CAND_030', 'CAND_031', 'CAND_032', 'CAND_033', 'CAND_034', 'CAND_035', 'CAND_074', 'CAND_075', 'CAND_076', 'CAND_086', 'CAND_087', 'CAND_088', 'CAND_089', 'CAND_090', 'CAND_091', 'CAND_092', 'CAND_093', 'CAND_094', 'CAND_095', 'CAND_096', 'CAND_097', 'CAND_098', 'CAND_099', 'CAND_100', 'CAND_101', 'CAND_121', 'CAND_122', 'CAND_123', 'CAND_124', 'CAND_128', 'CAND_129', 'CAND_130', 'CAND_131', 'CAND_132', 'CAND_133'],
                borderColor: 'border-[#3b82f6]/40',
                badgeBg: 'bg-[#3b82f6]/15 text-[#60a5fa]',
              },
              {
                batchTitle: t(
                  'Бүлэг 3 · Цөлийн Арслангууд (42/42 Хөрөг · 100% БҮРЭН!)',
                  'Batch 3 · Lions of the Desert (42/42 Portraits · 100%!)',
                  '第3群 · 砂漠の獅子（42/42肖像・100%完備！）',
                  'Группа 3 · Львы Пустыни и Востока (42/42 Портрета · 100%!)'
                ),
                subtitle: t(
                  'Египет, Перс, Араб, Мамлюк, Осман (Осман I, Мехмед II, Селим I, Сулейман, Барбаросса), Төмөр/Улугбек, Могол/Энэтхэг (Чандрагупта, Бабур, Акбар, Лакшмибай), Африк (Манса Муса, Шака Зулу, Амина, Нзинга), Хашашин, Гулам',
                  'Egypt, Persia, Arab Caliphate, Mamluks, Ottomans (Osman I, Mehmed II, Selim I, Suleiman, Barbarossa), Timur/Ulugh Beg, Mughals (Chandragupta, Babur, Akbar, Lakshmibai), Africa (Mansa Musa, Shaka Zulu, Amina, Nzinga)',
                  '古代エジプト、ペルシア、アラブ、マムルーク、オスマン帝国（メフメト2世、スレイマン1世、バルバロッサ）、ティムール朝、ムガル帝国（バーブル、アクバル）、アフリカ（マンサ・ムーサ、シャカ・ズールー）等',
                  'Египет, Персия, Арабский халифат, Мамлюки, Османы (Мехмед II, Селим I, Сулейман, Барбаросса), Тимур/Улугбек, Великие Моголы (Бабур, Акбар, Лакшмибаи), Африка (Манса Муса, Чака Зулу, Амина, Нзинга)'
                ),
                faction: 'DESERT_LIONS' as FactionGroupCode,
                heroIds: ['HC_021', 'HC_022', 'HC_023', 'HC_024', 'HC_025', 'HC_026', 'HC_027', 'HC_028', 'HC_029', 'HC_030', 'CAND_036', 'CAND_037', 'CAND_038', 'CAND_039', 'CAND_040', 'CAND_041', 'CAND_042', 'CAND_043', 'CAND_044', 'CAND_045', 'CAND_046', 'CAND_047', 'CAND_048', 'CAND_049', 'CAND_078', 'CAND_079', 'CAND_080', 'CAND_082', 'CAND_083', 'CAND_084', 'CAND_085', 'CAND_102', 'CAND_105', 'CAND_106', 'CAND_107', 'CAND_108', 'CAND_109', 'CAND_110', 'CAND_111', 'CAND_112', 'CAND_113', 'CAND_134'],
                borderColor: 'border-[#10b981]/40',
                badgeBg: 'bg-[#10b981]/15 text-[#34d399]',
              },
              {
                batchTitle: t(
                  'Бүлэг 4 · Дорнын Их Жанжид (45/45 Хөрөг · 100% БҮРЭН!)',
                  'Batch 4 · Eastern Generals (45/45 Portraits · 100%!)',
                  '第4群 · 東方の名将（45/45肖像・100%完備！）',
                  'Группа 4 · Полководцы Восточной Азии (45/45 Портретов · 100%!)'
                ),
                subtitle: t(
                  'Шан/Цинь/Хань, Гурван Улс, Тан/Сүн/Мин (Чжу Юаньчжан, Чжэн Хэ, Ци Цзигуан, Шаолины Лам), Энэтхэг (Ашока, Самудрагупта), Солонгос (Гуангэто, Ён Гэсомун, Ким Ю Шин, И Сүн Шин, Ким Док-рён), Вьетнам (Трүнг эгч дүүс, Чан Хынг Дао, Ле Лой), Япон (Нобунага, Хидэёши, Иэясу, Такеда, Уэсүги, Минамото, Томоэ, Мусаши, Ханзо, Ниндзя, Рёма, Сайго)',
                  'Qin/Han, Three Kingdoms, Tang/Song/Ming (Hongwu, Zheng He, Qi Jiguang, Shaolin Monk), India (Ashoka, Samudragupta), Korea (Gwanggaeto, Yi Sun-sin, Kim Yu-sin), Vietnam (Trung Sisters, Tran Hung Dao), Sengoku Japan (Nobunaga, Hideyoshi, Ieyasu, Takeda, Uesugi, Musashi, Hanzo)',
                  '秦・漢・三国志・唐・明（鄭和、戚継光）、インド（アショーカ王）、朝鮮（広開土王、李舜臣）、ベトナム（徴姉妹、陳興道）、戦国日本（織田信長、豊臣秀吉、徳川家康、武田信玄、上杉謙信、源義経、巴御前、宮本武蔵、服部半蔵）',
                  'Цинь/Хань, Троецарствие, Тан/Мин (Чжэн Хэ, Ци Цзигуан), Индия (Ашока), Корея (Квангэтхо, Ли Сунсин), Вьетнам (Сёстры Чынг, Чан Хынг Дао), Япония (Ода Нобунага, Тоётоми Хидэёси, Токугава Иэясу, Такэда, Уэсуги, Миямото Мусаси, Хаттори Хандзо)'
                ),
                faction: 'EASTERN_GENERALS' as FactionGroupCode,
                heroIds: ['HC_031', 'HC_032', 'HC_033', 'HC_034', 'HC_035', 'HC_036', 'HC_037', 'HC_038', 'HC_039', 'HC_040', 'CAND_050', 'CAND_051', 'CAND_052', 'CAND_053', 'CAND_054', 'CAND_055', 'CAND_056', 'CAND_057', 'CAND_058', 'CAND_059', 'CAND_060', 'CAND_061', 'CAND_062', 'CAND_063', 'CAND_064', 'CAND_065', 'CAND_066', 'CAND_067', 'CAND_068', 'CAND_081', 'CAND_103', 'CAND_104', 'CAND_114', 'CAND_115', 'CAND_116', 'CAND_117', 'CAND_118', 'CAND_119', 'CAND_120', 'CAND_135', 'CAND_136', 'CAND_137', 'CAND_138', 'CAND_139', 'CAND_140'],
                borderColor: 'border-[#ec4899]/40',
                badgeBg: 'bg-[#ec4899]/15 text-[#f472b6]',
              },
              {
                batchTitle: t(
                  'Бүлэг 5 · Шинэ 40 Эрин Карт (HC181–HC220 · 40/40 Хөрөг · 100%!)',
                  'Batch 5 · 40 Era-Awakened Variants (HC181–HC220 · 40/40 · 100%!)',
                  '第5群 · 時代覚醒40カード（HC181–HC220・40/40肖像・100%！）',
                  'Группа 5 · 40 Эпохальных Вариантов (HC181–HC220 · 40/40 · 100%!)'
                ),
                subtitle: t(
                  'Залуу Тэмүжин, Юань Хубилай, Өрнөдийн Сүбээдэй, Диктатор Цезарь, Эзэн хаан Наполеон, Чөтгөр хаан Нобунага, Модун, Билгэ, Аттила, Төмөр, Рамсес, Цинь Ши Хуанди, Сулейман, Ашока, Жамуха (2), Боорчи (2), Зэв (2), Бөртэ, Леонид, Ганнибал (2), Жанна (2), Ричард, Саладин (2), Халид (2), Кир (2), Дариус (2), Токугава (2), И Сүн Шин (2), Жугэ Лян',
                  'Young Temüjin, Yuan Emperor Kublai, Western Campaign Subutai, Dictator Caesar, Emperor Napoleon, Demon King Nobunaga, Modu, Bilge, Attila, Timur, Ramesses, Qin Shi Huang, Suleiman, Ashoka, Jamukha, Bo-orchu, Jebe, Börte, Leonidas, Hannibal, Joan, Richard, Saladin, Khalid, Cyrus, Darius, Tokugawa, Yi Sun-sin, Zhuge Liang',
                  '若きテムジン、大元皇帝フビライ、西方遠征スブタイ、終身独裁官カエサル、皇帝ナポレオン、第六天魔王・信長、冒頓単于、アッティラ、ティムール、ラムセス2世、始皇帝、スレイマン、レオニダス、ハンニバル、ジャンヌ、サラディン、諸葛亮 等',
                  'Юный Тэмуджин, Император Юань Хубилай, Западный поход Субэдэя, Диктатор Цезарь, Император Наполеон, Король демонов Нобунага, Модэ, Бильге, Аттила, Тимур, Рамсес II, Цинь Шихуанди, Сулейман, Леонид, Ганнибал, Жанна, Саладин, Чжугэ Лян'
                ),
                faction: 'STEPPE_LORDS' as FactionGroupCode,
                heroIds: [
                  'HC181', 'HC182', 'HC183', 'HC184', 'HC185', 'HC186', 'HC187', 'HC188', 'HC189', 'HC190',
                  'HC191', 'HC192', 'HC193', 'HC194', 'HC195', 'HC196', 'HC197', 'HC198', 'HC199', 'HC200',
                  'HC201', 'HC202', 'HC203', 'HC204', 'HC205', 'HC206', 'HC207', 'HC208', 'HC209', 'HC210',
                  'HC211', 'HC212', 'HC213', 'HC214', 'HC215', 'HC216', 'HC217', 'HC218', 'HC219', 'HC220',
                ],
                borderColor: 'border-[#a855f7]/50',
                badgeBg: 'bg-[#a855f7]/20 text-[#d8b4fe]',
              },
              {
                batchTitle: t(
                  'Бүлэг 6 · Шинэ 12 Орос/Европ & Баланс v8.0 (HC221–HC272 · 52/52 Хөрөг!)',
                  'Batch 6 · 12 Russia/Europe & Balance v8.0 (HC221–HC272 · 52/52 Portraits!)',
                  '第6群 · ロシア／欧州12名＆バランスv8.0（HC221–HC272・52/52肖像！）',
                  'Группа 6 · 12 Героев Руси/Европы и Баланс v8.0 (HC221–HC272 · 52/52!)'
                ),
                subtitle: t(
                  'Их Пётр, Их Екатерина, Ермак, Илья Муромец, Святослав I, Оросын Стрелец, Отто фон Бисмарк, Хатан хаан Елизавета I, Эрнан Кортес, Кастилийн Изабелла I, Польшийн Далавчит Гусар, Тевтоны Хөлөг Баатар + 40 Баланс v8.0 дүр',
                  'Peter the Great, Catherine the Great, Yermak, Ilya Muromets, Sviatoslav I, Russian Strelets, Otto von Bismarck, Queen Elizabeth I, Hernan Cortes, Isabella I of Castile, Polish Winged Hussar, Teutonic Knight + 40 Balance v8.0 Heroes',
                  'ピョートル大帝、エカテリーナ2世、イェルマーク、イリヤー・ムーロメツ、スヴャトスラフ1世、ロシア銃兵ストレリツィ、ビスマルク、エリザベス1世、エルナン・コルテス、イサベル1世、ポーランド有翼重騎兵、ドイツ騎士団＋バランス40名',
                  'Пётр I Великий, Екатерина II Великая, Ермак Тимофеевич, Илья Муромец, Святослав Игоревич, Русский Стрелец, Отто фон Бисмарк, Королева Елизавета I, Эрнан Кортес, Изабелла Кастильская, Крылатый Гусар, Тевтонский Рыцарь + 40 героев Баланса v8.0'
                ),
                faction: 'WESTERN_CONQUERORS' as FactionGroupCode,
                heroIds: [
                  'EXP_041', 'EXP_042', 'EXP_043', 'EXP_044', 'EXP_045', 'EXP_046',
                  'EXP_047', 'EXP_048', 'EXP_049', 'EXP_050', 'EXP_051', 'EXP_052',
                  'EXP_001', 'EXP_002', 'EXP_003', 'EXP_004', 'EXP_005', 'EXP_006', 'EXP_007', 'EXP_008', 'EXP_009', 'EXP_010',
                  'EXP_011', 'EXP_012', 'EXP_013', 'EXP_014', 'EXP_015', 'EXP_016', 'EXP_017', 'EXP_018', 'EXP_019', 'EXP_020',
                  'EXP_021', 'EXP_022', 'EXP_023', 'EXP_024', 'EXP_025', 'EXP_026', 'EXP_027', 'EXP_028', 'EXP_029', 'EXP_030',
                  'EXP_031', 'EXP_032', 'EXP_033', 'EXP_034', 'EXP_035', 'EXP_036', 'EXP_037', 'EXP_038', 'EXP_039', 'EXP_040',
                ],
                borderColor: 'border-[#38bdf8]/50',
                badgeBg: 'bg-[#38bdf8]/20 text-[#7dd3fc]',
              },
            ]).map((group) => (
              <div
                key={group.batchTitle}
                className={`rounded-xl bg-[#0b0e14]/90 border ${group.borderColor} p-3 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${group.badgeBg}`}>
                      {group.batchTitle}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#94a3b8] mb-2.5">{group.subtitle}</p>
                  <div className="grid grid-cols-6 gap-1.5">
                    {group.heroIds.map((hid) => {
                      const heroObj = UNIFIED_220_FULL_HERO_CARDS_DATABASE.find((h) => h.bibleCode === hid);
                      if (!heroObj) return null;
                      const heroLoc = localizeMasterHero272(heroObj, lang);
                      const isSelected = selectedHero.bibleCode === hid;
                      const heroImgUrl =
                        heroObj.dedicatedAiPortraitUrl || heroObj.bespokeSvgPortraitUrl;
                      return (
                        <button
                          key={hid}
                          onClick={() => setSelectedHero(heroObj)}
                          title={`${heroLoc.displayName} (${heroObj.bibleCode}) · ${heroLoc.displayShortHistory}`}
                          className={`group relative aspect-[2/3] rounded-md overflow-hidden border transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#f59e0b] ring-2 ring-[#f59e0b]/60 scale-105 z-10'
                              : 'border-[#26314a] hover:border-[#fbbf24]'
                          }`}
                        >
                          <img
                            src={heroImgUrl}
                            alt={heroLoc.displayName}
                            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent px-0.5 py-0.5">
                            <div className="text-[8px] font-bold text-white truncate text-center leading-tight">
                              {heroLoc.displayName.split(' ')[0].split('（')[0]}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Selected Hero Historical Costume, Face & Legend Authenticity Bar */}
          <div className="mt-3 rounded-xl bg-[#0b0e14] border border-[#f59e0b]/40 p-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src={selectedHero.dedicatedAiPortraitUrl || selectedHero.bespokeSvgPortraitUrl}
                alt={selectedHeroLoc.displayName}
                className="w-12 h-16 rounded-lg object-cover object-top border border-[#f59e0b]/60 shrink-0"
              />
              <div className="space-y-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-[#fbbf24]">
                    {selectedHeroLoc.displayName} ({selectedHero.nameEn})
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#1e2638] text-[10px] font-mono text-[#38bdf8]">
                    {lang === 'MN'
                      ? HERO_HISTORICAL_COSTUME_NOTES[selectedHero.bibleCode]?.eraAndCiv ||
                        `${selectedHero.eraNameMn} • ${selectedHero.historicalPeriod}`
                      : `${selectedHeroLoc.displayEra} • ${selectedHeroLoc.displayPeriod} • ${selectedHeroLoc.displayPlace}`}
                  </span>
                </div>
                <p className="text-[11px] text-[#e2e8f0]">
                  <strong className="text-[#f59e0b]">
                    {t(
                      'Түүхэн Хувцас & Зэвсэг:',
                      'Historical Armor & Weapons:',
                      '歴史的甲冑・武装考証：',
                      'Исторический доспех и оружие:'
                    )}
                  </strong>{' '}
                  {lang === 'MN'
                    ? HERO_HISTORICAL_COSTUME_NOTES[selectedHero.bibleCode]?.costumeAndArmorDetail ||
                      selectedHero.designBriefEn
                    : selectedHero.designBriefEn}
                </p>
                <p className="text-[11px] text-[#94a3b8]">
                  <strong className="text-[#34d399]">
                    {t(
                      'Түүхэн Царай & Домог:',
                      'Historical Identity & Chronicle:',
                      '歴史的特徴・伝承：',
                      'Исторический облик и хроника:'
                    )}
                  </strong>{' '}
                  {lang === 'MN'
                    ? HERO_HISTORICAL_COSTUME_NOTES[selectedHero.bibleCode]?.facialAndLegendTrait ||
                      selectedHero.shortHistoryMn
                    : selectedHeroLoc.displayShortHistory}
                </p>
              </div>
            </div>
            <a
              href={selectedHero.dedicatedAiPortraitUrl || selectedHero.bespokeSvgPortraitUrl}
              download={`${selectedHero.bibleCode}_${selectedHero.nameEn.replace(/\s+/g, '_')}.jpg`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] text-xs font-bold shrink-0 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>
                {t(
                  'Хөрөг Зураг Татах (2:3)',
                  'Download Portrait (2:3)',
                  '肖像画をダウンロード (2:3)',
                  'Скачать портрет (2:3)'
                )}
              </span>
            </a>
          </div>
        </div>

        {/* Filter & Search Toolbar (div:nth-of-type(4)) */}
        <div className="px-5 py-3.5 bg-[#0d111a] border-b border-[#1e2433] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-3 items-center">
          {/* Unified 272 Main Cards Faction Quick Filter (CSS selectors 1-4) */}
          <div className="xl:col-span-5 flex flex-wrap items-center gap-1 bg-[#141926] p-1 rounded-lg border border-[#23293a]">
            <button
              onClick={() => {
                setRosterFilter('ALL_220');
                setFactionFilter('ALL');
              }}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                factionFilter === 'ALL'
                  ? 'bg-[#f59e0b] text-[#090d16] font-semibold'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              {t('Үндсэн 272 Карт', 'All 272 Cards', '全272カード', 'Все 272 Карты')}
            </button>
            <button
              onClick={() => {
                setRosterFilter('ALL_220');
                setFactionFilter('STEPPE_LORDS');
              }}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                factionFilter === 'STEPPE_LORDS'
                  ? 'bg-[#f59e0b] text-[#090d16] font-semibold'
                  : 'text-[#fbbf24] hover:text-[#f8fafc]'
              }`}
            >
              {t('Тал Нутаг (53)', 'Steppe (53)', '草原の覇者 (53)', 'Степь (53)')}
            </button>
            <button
              onClick={() => {
                setRosterFilter('ALL_220');
                setFactionFilter('WESTERN_CONQUERORS');
              }}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                factionFilter === 'WESTERN_CONQUERORS'
                  ? 'bg-[#3b82f6] text-[#f8fafc] font-semibold'
                  : 'text-[#60a5fa] hover:text-[#f8fafc]'
              }`}
            >
              {t('Өрнөд (90)', 'West & Rus (90)', '西洋・ロシア (90)', 'Запад и Русь (90)')}
            </button>
            <button
              onClick={() => {
                setRosterFilter('ALL_220');
                setFactionFilter('DESERT_LIONS');
              }}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                factionFilter === 'DESERT_LIONS'
                  ? 'bg-[#10b981] text-[#06130e] font-semibold'
                  : 'text-[#34d399] hover:text-[#f8fafc]'
              }`}
            >
              {t('Цөл (64)', 'Desert (64)', '砂漠の獅子 (64)', 'Пустыня (64)')}
            </button>
            <button
              onClick={() => {
                setRosterFilter('ALL_220');
                setFactionFilter('EASTERN_GENERALS');
              }}
              className={`flex-1 py-1.5 px-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                factionFilter === 'EASTERN_GENERALS'
                  ? 'bg-[#ec4899] text-[#f8fafc] font-semibold'
                  : 'text-[#f472b6] hover:text-[#f8fafc]'
              }`}
            >
              {t('Дорно (65)', 'East Asia (65)', '東方の名将 (65)', 'Восток (65)')}
            </button>
          </div>

          {/* Faction Filter Dropdown (CSS selector 5) */}
          <div className="xl:col-span-2">
            <select
              value={factionFilter}
              onChange={(e) => setFactionFilter(e.target.value as 'ALL' | FactionGroupCode)}
              className="w-full bg-[#141926] border border-[#23293a] rounded-lg px-3 py-2 text-xs text-[#e2e8f0] focus:outline-none focus:border-[#f59e0b]"
            >
              <option value="ALL">
                {t(
                  'Бүх 4 Бүлэг (272 Үндсэн Карт)',
                  'All 4 Factions (272 Main Cards)',
                  '全4陣営（基本272カード）',
                  'Все 4 Фракции (272 Карты)'
                )}
              </option>
              {(Object.keys(FACTION_GROUP_LABELS) as FactionGroupCode[]).map((code, idx) => (
                <option key={code} value={code}>
                  {idx + 1}. {FACTION_4LANG[code][lang].title}
                </option>
              ))}
            </select>
          </div>

          {/* Rarity Filter */}
          <div className="xl:col-span-2 flex items-center gap-1 overflow-x-auto">
            {(['ALL', 'SS', 'S', 'A', 'B', 'C', 'D'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRarityFilter(r)}
                className={`px-2 py-1.5 rounded-md text-xs font-mono font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  rarityFilter === r
                    ? 'bg-[#f59e0b] text-[#090d16] border-[#f59e0b]'
                    : 'bg-[#141926] text-[#94a3b8] border-[#23293a] hover:text-[#f8fafc]'
                }`}
              >
                {r === 'ALL' ? t('Бүгд', 'All', '全て', 'Все') : r}
              </button>
            ))}
          </div>

          {/* Historical Status & Search */}
          <div className="xl:col-span-3 flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | HistoricalStatusType)}
              className="w-32 shrink-0 bg-[#141926] border border-[#23293a] rounded-lg px-2 py-2 text-xs text-[#e2e8f0] focus:outline-none focus:border-[#f59e0b]"
            >
              <option value="ALL">
                {t('Бүх статус', 'All Statuses', '全ステータス', 'Все статусы')}
              </option>
              <option value="HISTORICAL">
                {t('Бодит түүхэн', 'Verified Historical', '実在の歴史人物', 'Историческая личность')}
              </option>
              <option value="LEGENDARY_BALLAD">
                {t('Домог / Маргаантай', 'Legendary / Epic', '伝説・叙事詩の英雄', 'Легендарный герой')}
              </option>
              <option value="COMPOSITE_UNIT">
                {t('Цэргийн нэгж', 'Military Unit', '歴史的精鋭兵種', 'Военный отряд')}
              </option>
            </select>

            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  'HC_001, CAND_001, нэр, намтар хайх...',
                  'Search HC_001, hero name, faction, biography...',
                  'HC_001、英雄名、陣営、伝記で検索...',
                  'Поиск по HC_001, имени героя, фракции, биографии...'
                )}
                className="w-full bg-[#141926] border border-[#23293a] rounded-lg pl-8 pr-7 py-2 text-xs text-[#f8fafc] placeholder-[#64748b] focus:outline-none focus:border-[#f59e0b]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748b] hover:text-[#f8fafc] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Selected Hero Inspector + 272 Character Art Prompt Bible v2.0 Studio (div:nth-of-type(5) - CSS selector 6) */}
        {selectedHero && (
          <div className="px-5 py-4 bg-[#121723] border-b border-[#23293a]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left 3 Cols: Selected Hero Dual Portrait Preview */}
              <div className="lg:col-span-3 flex gap-3 items-stretch">
                <div className="relative w-28 sm:w-32 aspect-[2/3] rounded-xl overflow-hidden border-2 border-[#f59e0b]/60 shadow-xl shrink-0 bg-[#0b0e14]">
                  <img
                    src={
                      selectedHero.hasDedicatedAiPainting && selectedHero.dedicatedAiPortraitUrl
                        ? selectedHero.dedicatedAiPortraitUrl
                        : selectedHero.bespokeSvgPortraitUrl
                    }
                    alt={selectedHeroLoc.displayName}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[10px] font-bold text-[#fbbf24]">
                    {selectedHero.bibleCode}
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-1.5 bg-gradient-to-t from-black via-black/80 to-transparent text-center">
                    <div className="text-[10px] font-bold text-white truncate">
                      {selectedHeroLoc.displayName}
                    </div>
                  </div>
                </div>

                {/* Secondary Reference Thumbnail (Faction AI Painted Style Target) */}
                <div className="flex-1 flex flex-col justify-between p-2.5 rounded-xl bg-[#0b0e14] border border-[#1e2433] text-xs">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase text-[#94a3b8]">
                      Reference B Style Target:
                    </div>
                    <div className="flex items-center gap-2">
                      <img
                        src={selectedHero.factionPaintedPortraitUrl}
                        alt={selectedHeroLoc.displayFaction}
                        className="w-11 h-14 rounded object-cover border border-[#334155] shrink-0"
                      />
                      <div className="text-[11px] leading-snug text-[#cbd5e1]">
                        {selectedHero.hasDedicatedAiPainting ? (
                          <span className="text-[#34d399] font-semibold">
                            {t(
                              '✓ Тусгайлан үүсгэсэн AI Уран Зураг бэлэн',
                              '✓ Dedicated Historical AI Portrait Ready',
                              '✓ 専用AI歴史肖像画（2:3）完備',
                              '✓ Индивидуальный AI-портрет готов'
                            )}
                          </span>
                        ) : (
                          <span>
                            {t(
                              '272 Силуэт Хөрөг + Бүлгийн AI Style Reference',
                              '272 Silhouette + Faction AI Style Reference',
                              '272シルエット肖像＋陣営AIスタイル参照',
                              '272 Силуэт + AI-эталон фракции'
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#1e2433] grid grid-cols-2 gap-1 font-mono text-[10px] tabular-nums">
                    <div className="text-[#34d399]">HP: {selectedHero.baseStats.hp}</div>
                    <div className="text-[#f87171]">ATK: {selectedHero.baseStats.atk}</div>
                    <div className="text-[#60a5fa]">DEF: {selectedHero.baseStats.def}</div>
                    <div className="text-[#fbbf24]">SPD: {selectedHero.baseStats.spd}</div>
                  </div>
                </div>
              </div>

              {/* Right 9 Cols: Biography, Metadata & 272 Character Art Prompt Bible v2.0 Builder */}
              <div className="lg:col-span-9 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-[#1e2638] text-[#fbbf24] border border-[#f59e0b]/40 tabular-nums">
                    #{selectedHero.index} • {selectedHero.bibleCode}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-mono font-bold border ${RARITY_BADGE_STYLES[selectedHero.rarity]}`}
                  >
                    {selectedHero.rarity} {t('ЗЭРЭГЛЭЛ', 'TIER', 'ランク', 'РАНГ')}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-medium border ${FACTION_BADGE_STYLES[selectedHero.factionCode]}`}
                  >
                    {selectedHeroLoc.displayFaction}
                  </span>
                  {(() => {
                    const hcId = `HC${String(selectedHero.index).padStart(3, '0')}`;
                    const v7Class = HERO_CLASS_ASSIGNMENTS_180_V7.find((a) => a.card_id === hcId);
                    if (!v7Class) return null;
                    const localizedClassName = localizeCombatClass9(
                      v7Class.primary_class_id,
                      v7Class.primary_class_name_mn,
                      lang
                    );
                    return (
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-bold text-white shadow-sm"
                        style={{
                          backgroundColor: `${v7Class.badge_color_hex}30`,
                          border: `1px solid ${v7Class.badge_color_hex}`,
                        }}
                      >
                        <img
                          src={CLASS_ICON_WEB_ASSET_MAP[v7Class.primary_class_id]}
                          alt={localizedClassName}
                          className="w-3.5 h-3.5 object-contain"
                        />
                        <span>
                          {t('9 Class Бүлэг:', '9 Combat Class:', '9戦闘兵種：', 'Боевой класс:')}{' '}
                          {localizedClassName}
                        </span>
                        <span className="text-[10px] font-mono opacity-80">
                          ({v7Class.preferred_lane})
                        </span>
                      </span>
                    );
                  })()}
                  <span className="px-2.5 py-0.5 rounded text-xs bg-[#1e2433] text-[#cbd5e1] font-medium">
                    {t('Ангилал:', 'Role:', '役職：', 'Роль:')} {selectedHeroLoc.displayRole}
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-xs bg-[#1e2433] text-[#94a3b8] font-mono">
                    {selectedHeroLoc.displayEra} ({selectedHeroLoc.displayPeriod})
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#a855f7]/15 text-[#c084fc] border border-[#a855f7]/30">
                    {t('Статус:', 'Status:', '史実区分：', 'Статус:')} {selectedHeroLoc.displayStatus}
                  </span>
                  {selectedHero.cultureOrCandidateNoteMn && (
                    <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#0b0e14] text-[#94a3b8] border border-[#23293a]">
                      {selectedHeroLoc.displayCultureNote}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-display text-xl font-bold text-[#f8fafc]">
                    {selectedHeroLoc.displayName}
                  </h3>
                  <span className="text-sm font-mono text-[#94a3b8]">/ {selectedHero.nameEn}</span>
                </div>

                {/* Short Historical Biography Box + 9 Combat Class Assignment Reason */}
                <div className="p-3 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                  <div className="text-xs text-[#e2e8f0] leading-relaxed">
                    <strong className="text-[#fbbf24]">
                      {t(
                        'Түүхэн товч намтар (Roster Story Anchor): ',
                        'Historical Biography (Roster Story Anchor): ',
                        '歴史的略伝（ロスター・ストーリー・アンカー）：',
                        'Краткая историческая биография: '
                      )}
                    </strong>
                    {selectedHeroLoc.displayShortHistory}
                  </div>
                  {(() => {
                    const hcId = `HC${String(selectedHero.index).padStart(3, '0')}`;
                    const v7Class = HERO_CLASS_ASSIGNMENTS_180_V7.find((a) => a.card_id === hcId);
                    if (!v7Class) return null;
                    const primaryName = localizeCombatClass9(
                      v7Class.primary_class_id,
                      v7Class.primary_class_name_mn,
                      lang
                    );
                    const secondaryName = v7Class.secondary_class_name_mn
                      ? localizeCombatClass9(
                          undefined,
                          v7Class.secondary_class_name_mn,
                          lang
                        )
                      : '';
                    const classReason =
                      lang === 'MN'
                        ? v7Class.class_assignment_reason_mn
                        : COMBAT_CLASS_9_4LANG[v7Class.primary_class_id]?.[lang]?.desc ||
                          v7Class.class_assignment_reason_mn;
                    return (
                      <div className="text-[11px] text-[#fde047] bg-[#141926] border border-[#26314a] rounded-md px-2.5 py-1.5 flex items-start gap-2">
                        <img
                          src={CLASS_ICON_WEB_ASSET_MAP[v7Class.primary_class_id]}
                          alt=""
                          className="w-4 h-4 object-contain shrink-0 mt-0.5"
                        />
                        <div>
                          <strong>
                            {t('9 Combat Class Бүлэг', '9 Combat Class System', '9戦闘兵種システム', 'Система 9 Боевых Классов')} ({primaryName}
                            {secondaryName
                              ? ` • ${t('Хоёрдогч:', 'Secondary:', '副兵種：', 'Вторичный:')} ${secondaryName}`
                              : ''}
                            ):{' '}
                          </strong>
                          <span className="text-[#cbd5e1]">{classReason}</span>
                        </div>
                      </div>
                    );
                  })()}
                  {selectedHero.visualSeedMn && (
                    <div className="text-[11px] text-[#34d399]">
                      <strong>
                        {t(
                          'Анхны тоглоомын дүрслэл (Visual Seed): ',
                          'Historical Visual & Armor Seed: ',
                          '歴史ビジュアル・装束シード：',
                          'Исторический визуальный образ: '
                        )}
                      </strong>
                      {selectedHeroLoc.displayVisualSeed}
                    </div>
                  )}
                </div>

                {/* Version 2.0 Art Prompt Bible Interactive Builder */}
                <div className="p-3.5 rounded-xl bg-[#0b0e14] border border-[#f59e0b]/40 space-y-2.5">
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#f59e0b]/20 text-[#fbbf24] text-[11px] font-mono font-bold uppercase">
                        <Sparkles className="w-3.5 h-3.5" />
                        272 Character Art Prompt Bible (v2.0)
                      </span>

                      {/* Platform Selector: ChatGPT vs Gemini */}
                      <div className="inline-flex items-center bg-[#141926] p-0.5 rounded-lg border border-[#2c354d]">
                        <button
                          type="button"
                          onClick={() => setPromptPlatform('chatgpt')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold cursor-pointer ${
                            promptPlatform === 'chatgpt'
                              ? 'bg-[#10b981] text-[#06130e]'
                              : 'text-[#94a3b8] hover:text-[#f8fafc]'
                          }`}
                        >
                          ChatGPT Master v2.0
                        </button>
                        <button
                          type="button"
                          onClick={() => setPromptPlatform('gemini')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold cursor-pointer ${
                            promptPlatform === 'gemini'
                              ? 'bg-[#3b82f6] text-[#f8fafc]'
                              : 'text-[#94a3b8] hover:text-[#f8fafc]'
                          }`}
                        >
                          Gemini Master v2.0
                        </button>
                      </div>

                      {/* Shot Type Selector: Hero Portrait (Ref B) vs Full Body (Ref A) */}
                      <div className="inline-flex items-center bg-[#141926] p-0.5 rounded-lg border border-[#2c354d]">
                        <button
                          type="button"
                          onClick={() => setPromptShotType('portrait')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold cursor-pointer ${
                            promptShotType === 'portrait'
                              ? 'bg-[#f59e0b] text-[#090d16]'
                              : 'text-[#94a3b8] hover:text-[#f8fafc]'
                          }`}
                        >
                          Hero Portrait (Ref B)
                        </button>
                        <button
                          type="button"
                          onClick={() => setPromptShotType('full_body')}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold cursor-pointer ${
                            promptShotType === 'full_body'
                              ? 'bg-[#f59e0b] text-[#090d16]'
                              : 'text-[#94a3b8] hover:text-[#f8fafc]'
                          }`}
                        >
                          Full Body (Ref A)
                        </button>
                      </div>

                      {/* Frame Mode Selector */}
                      <button
                        type="button"
                        onClick={() =>
                          setPromptFrameMode((m) => (m === 'FRAME_OFF' ? 'FRAME_ON' : 'FRAME_OFF'))
                        }
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border cursor-pointer ${
                          promptFrameMode === 'FRAME_OFF'
                            ? 'bg-[#141926] text-[#34d399] border-[#10b981]/40'
                            : 'bg-[#f59e0b]/20 text-[#fbbf24] border-[#f59e0b]'
                        }`}
                      >
                        {promptFrameMode}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(selectedHero.designBriefEn);
                          setCopiedBriefOnly(true);
                          setTimeout(() => setCopiedBriefOnly(false), 2000);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1e2638] hover:bg-[#283249] text-[#e2e8f0] border border-[#334155] text-xs font-semibold cursor-pointer"
                      >
                        {copiedBriefOnly ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#34d399]" />
                            <span>
                              {t(
                                'Design Brief Хуулсан!',
                                'Design Brief Copied!',
                                'デザインブリーフをコピー完了！',
                                'Design Brief скопирован!'
                              )}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>
                              {t(
                                'Зөвхөн Character Brief Хуулах',
                                'Copy Character Brief Only',
                                'キャラクターブリーフのみコピー',
                                'Копировать только Character Brief'
                              )}
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleCopyMasterPrompt(selectedHero, e)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] text-xs font-bold cursor-pointer"
                      >
                        {copiedMasterPromptId === selectedHero.index ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>
                              {t(
                                'Бүтэн v2.0 Промпт Хуулагдлаа!',
                                'Full v2.0 Master Prompt Copied!',
                                '完全版v2.0プロンプトをコピー完了！',
                                'Полный промпт v2.0 скопирован!'
                              )}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>
                              {t(
                                'Бүтэн v2.0 Промпт Хуулах (Master + Brief + Suffix)',
                                'Copy Full v2.0 Prompt (Master + Brief + Suffix)',
                                '完全版v2.0プロンプトをコピー（Master + Brief + Suffix）',
                                'Копировать полный промпт v2.0 (Master + Brief + Suffix)'
                              )}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Character-Specific Design Brief Text */}
                  <div className="p-2.5 rounded-lg bg-[#121723] border border-[#1e2433] font-mono text-[11px] text-[#cbd5e1] leading-relaxed max-h-28 overflow-y-auto select-all">
                    <span className="text-[#fbbf24] font-bold">
                      [{selectedHero.bibleCode} CHARACTER-SPECIFIC DESIGN BRIEF]:{' '}
                    </span>
                    {selectedHero.designBriefEn}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW MODE 1: VISUAL 272 CHARACTER CARDS ROSTER GRID WITH PORTRAITS & BIOGRAPHIES (div:nth-of-type(6) - CSS selectors 7-9) */}
        {viewMode === 'cards' ? (
          <div className="p-5 bg-[#0b0e14] space-y-4">
            {/* Font & Portrait Style Bar for All 272 Cards */}
            <div className="p-3 rounded-xl bg-[#131824] border border-[#23293a] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Type className="w-4 h-4 text-[#fbbf24] shrink-0" />
                <span className="text-xs font-semibold text-[#f8fafc]">
                  {t(
                    'Монгол Крилл (Ө, Ү) Фонт:',
                    'Card Title Display Font:',
                    'カードタイトル表示フォント：',
                    'Шрифт заголовков карт (Кириллица):'
                  )}
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {MONGOLIAN_CYRILLIC_FONTS.map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setCardFontKey(f.key)}
                      className={`px-2.5 py-1 rounded-md text-xs font-bold border transition-all cursor-pointer ${
                        cardFontKey === f.key
                          ? 'bg-[#f59e0b] text-[#090d16] border-[#fbbf24]'
                          : 'bg-[#0b0e14] text-[#cbd5e1] border-[#23293a] hover:border-[#475569]'
                      }`}
                      style={{ fontFamily: f.fontFamilyCss }}
                    >
                      {f.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Portrait Mode Switch */}
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-[#34d399] shrink-0" />
                <span className="text-xs text-[#94a3b8]">
                  {t('Картны зураг:', 'Card Portrait Mode:', 'カード肖像モード：', 'Режим портретов карт:')}
                </span>
                <div className="inline-flex items-center bg-[#0b0e14] p-0.5 rounded-lg border border-[#2c354d]">
                  <button
                    type="button"
                    onClick={() => setCardPortraitMode('hybrid_180')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      cardPortraitMode === 'hybrid_180'
                        ? 'bg-[#10b981] text-[#06130e]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    {t(
                      '272 AI Уран Зураг + Тусгай Хөрөг',
                      '272 Dedicated AI Portraits',
                      '272専用AI肖像画（2:3）',
                      '272 Индивидуальных AI-Портрета'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCardPortraitMode('faction_ai')}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                      cardPortraitMode === 'faction_ai'
                        ? 'bg-[#f59e0b] text-[#090d16]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    {t(
                      'Бүлгийн AI Уран Зургаар',
                      'By Faction AI Reference',
                      '陣営AIリファレンス表示',
                      'По AI-эталону фракции'
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* 272-Hero Cards Grid */}
            <div className="max-h-[860px] overflow-y-auto pr-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredHeroes.map((hero) => {
                  const heroLoc = localizeMasterHero272(hero, lang);
                  const isSelected = selectedHero?.index === hero.index;
                  const rankSpec = RANK_COLOR_SPECS[hero.rarity];
                  const isGlow = hero.rarity === 'SS' || hero.rarity === 'S';
                  const activeFontObj =
                    MONGOLIAN_CYRILLIC_FONTS.find((f) => f.key === cardFontKey) ||
                    MONGOLIAN_CYRILLIC_FONTS[0];
                  const starCount =
                    hero.rarity === 'SS' || hero.rarity === 'S'
                      ? 5
                      : hero.rarity === 'A'
                      ? 4
                      : hero.rarity === 'B'
                      ? 3
                      : hero.rarity === 'C'
                      ? 2
                      : 1;
                  const portraitSrc = getPortraitForHeroCard(hero);

                  return (
                    <div
                      key={hero.bibleCode}
                      onClick={() => setSelectedHero(hero)}
                      className="relative rounded-xl p-[2px] transition-all cursor-pointer group"
                      style={{
                        background: rankSpec.borderGradient,
                        boxShadow: isSelected
                          ? `0 0 22px ${rankSpec.hex}88`
                          : isGlow
                          ? `0 0 16px ${rankSpec.glowHex}`
                          : '0 8px 20px rgba(0,0,0,0.5)',
                      }}
                    >
                      <div
                        className={`rounded-[10px] overflow-hidden h-full flex flex-col justify-between transition-colors ${
                          isSelected ? 'bg-[#171f30]' : 'bg-[#0e131f] group-hover:bg-[#131a2a]'
                        }`}
                      >
                        {/* Top Visual Portrait Frame (2:3 Hero Card Header) */}
                        <div className="relative h-52 w-full overflow-hidden bg-[#090c14] border-b border-[#1e2433]">
                          <img
                            src={portraitSrc}
                            alt={heroLoc.displayName}
                            loading="lazy"
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0e131f] via-transparent to-black/40" />

                          {/* Top-Left Rank + Stars Overlay */}
                          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                            <span
                              className="px-2.5 py-0.5 rounded-md font-extrabold text-xs tracking-wider shadow-md border"
                              style={{
                                fontFamily: '"Unbounded", sans-serif',
                                borderColor: rankSpec.hex,
                                color: rankSpec.textGradientTop,
                                backgroundColor: rankSpec.badgeBgRgba,
                              }}
                            >
                              {hero.rarity}
                            </span>
                            <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/70 border border-white/10">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star
                                  key={s}
                                  className={`w-3 h-3 ${
                                    s <= starCount
                                      ? 'text-[#fbbf24] fill-[#fbbf24]'
                                      : 'text-slate-600 fill-slate-800'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          {/* Top-Right V7 Combat Class Badge + Bible Code & AI Badge */}
                          {(() => {
                            const hcId = `HC${String(hero.index).padStart(3, '0')}`;
                            const v7Assign = HERO_CLASS_ASSIGNMENTS_180_V7.find(
                              (a) => a.card_id === hcId
                            );
                            const v7Class = v7Assign
                              ? COMBAT_CLASS_DEFINITIONS_9.find(
                                  (c) => c.class_id === v7Assign.primary_class_id
                                )
                              : null;
                            const v7IconUrl = v7Assign
                              ? CLASS_ICON_WEB_ASSET_MAP[v7Assign.primary_class_id]
                              : null;
                            const localizedClass = v7Class
                              ? localizeCombatClass9(v7Class.class_id, v7Class.class_name_mn, lang)
                              : '';
                            return (
                              <div className="absolute top-2 right-2 flex items-center gap-1.5">
                                {hero.hasDedicatedAiPainting && (
                                  <span className="px-1.5 py-0.5 rounded bg-[#10b981]/90 text-[#06130e] font-mono text-[9px] font-bold uppercase">
                                    {t('AI Зураг', 'AI Art', 'AI肖像', 'AI Арт')}
                                  </span>
                                )}
                                <span className="px-1.5 py-0.5 rounded bg-black/80 border border-white/20 font-mono text-[10px] font-bold text-[#fbbf24]">
                                  {hcId}
                                </span>
                                {v7Class && v7IconUrl && (
                                  <div
                                    title={`${localizedClass} (${v7Class.class_name_en})`}
                                    className="w-8 h-8 rounded-full flex items-center justify-center bg-[#12161E]/95 shadow-lg shrink-0"
                                    style={{
                                      border: `2px solid ${v7Class.badge_color_hex}`,
                                      boxShadow: `0 2px 8px rgba(0,0,0,0.75), 0 0 8px ${v7Class.badge_color_hex}55`,
                                    }}
                                  >
                                    <img
                                      src={v7IconUrl}
                                      alt={localizedClass}
                                      className="w-5 h-5 object-contain"
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })()}

                          {/* Bottom-Left on Portrait: Hero Name in Active Language */}
                          <div className="absolute bottom-2 left-3 right-3">
                            <h4
                              className={`mn-card-hero-name--grid truncate ${
                                isGlow ? 'mn-card-hero-name--legendary' : ''
                              }`}
                              style={{
                                fontFamily: activeFontObj.fontFamilyCss,
                              }}
                            >
                              {heroLoc.displayName}
                            </h4>
                            <div className="text-[11px] font-mono text-[#cbd5e1] truncate">
                              {hero.nameEn} • <span className="text-[#fbbf24]">{heroLoc.displayRole}</span>
                            </div>
                          </div>
                        </div>

                        {/* Card Body: Faction, Era, Status & Short Biography (CSS selectors 7-9) */}
                        <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-medium border ${FACTION_BADGE_STYLES[hero.factionCode]}`}
                              >
                                {heroLoc.displayFaction}
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] bg-[#090c14] text-[#94a3b8] border border-[#1e2433] font-mono">
                                {heroLoc.displayEra} ({heroLoc.displayPeriod})
                              </span>
                              <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#a855f7]/12 text-[#c084fc] border border-[#a855f7]/25 font-mono">
                                {heroLoc.displayStatus}
                              </span>
                            </div>

                            {/* Short Historical Biography */}
                            <div className="p-2.5 rounded-lg bg-[#090c14] border border-[#1e2433] text-xs text-[#e2e8f0] leading-relaxed">
                              <strong className="text-[#fbbf24]">
                                {t('Товч намтар: ', 'Biography: ', '略伝：', 'Биография: ')}
                              </strong>
                              {heroLoc.displayShortHistory}
                            </div>
                          </div>

                          {/* Footer: Stats + Quick Copy v2.0 Prompt Button */}
                          <div className="space-y-2 pt-2 border-t border-[#1e2433]">
                            <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                              <span className="text-[#34d399]">HP {hero.baseStats.hp}</span>
                              <span className="text-[#f87171]">ATK {hero.baseStats.atk}</span>
                              <span className="text-[#60a5fa]">DEF {hero.baseStats.def}</span>
                              <span className="text-[#fbbf24]">SPD {hero.baseStats.spd}</span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleCopyMasterPrompt(hero, e)}
                              className="w-full py-1.5 px-2.5 rounded-lg bg-[#161c2a] hover:bg-[#f59e0b] text-[#cbd5e1] hover:text-[#090d16] border border-[#26304a] text-[11px] font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              {copiedMasterPromptId === hero.index ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>
                                    {t(
                                      'v2.0 Prompt Хуулагдлаа!',
                                      'v2.0 Prompt Copied!',
                                      'v2.0プロンプトをコピー完了！',
                                      'v2.0 Промпт скопирован!'
                                    )}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  <span>
                                    {t(
                                      `v2.0 Art Prompt Хуулах (${hero.bibleCode})`,
                                      `Copy v2.0 Art Prompt (${hero.bibleCode})`,
                                      `v2.0プロンプトをコピー (${hero.bibleCode})`,
                                      `Копировать v2.0 Промпт (${hero.bibleCode})`
                                    )}
                                  </span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* VIEW MODE 2: GOOGLE SHEETS SPREADSHEET TABLE FOR ALL 272 CHARACTERS */
          <div className="overflow-x-auto max-h-[720px] overflow-y-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="sticky top-0 z-20 bg-[#161c2a] text-[#94a3b8] border-b border-[#262f45] select-none">
                <tr className="divide-x divide-[#222a3d]">
                  <th
                    onClick={() => handleSortClick('index')}
                    className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider cursor-pointer hover:text-[#f8fafc] whitespace-nowrap w-14 text-center"
                  >
                    <div className="inline-flex items-center gap-1">
                      <span>№</span>
                      {sortField === 'index' &&
                        (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    </div>
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap">
                    {t('Код / Багц', 'Code / Roster', 'コード／区分', 'Код / Набор')}
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap min-w-[190px]">
                    {t('Зураг & Дүрийн нэр', 'Portrait & Hero Name', '肖像＆英雄名', 'Портрет и Имя героя')}
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap">
                    {t('Бүлэг / Фракц', 'Faction', '陣営', 'Фракция')}
                  </th>
                  <th
                    onClick={() => handleSortClick('rarity')}
                    className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider cursor-pointer hover:text-[#f8fafc] whitespace-nowrap text-center"
                  >
                    <div className="inline-flex items-center gap-1">
                      <span>{t('Зэрэглэл', 'Rarity', 'ランク', 'Ранг')}</span>
                      {sortField === 'rarity' &&
                        (sortAsc ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                    </div>
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap">
                    {t('Ангилал / Түүхэн Статус', 'Role / Historical Status', '兵種／史実区分', 'Роль / Исторический статус')}
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap min-w-[155px]">
                    {t('Эрин үе ба Он', 'Era & Period', '時代・年代', 'Эпоха и Период')}
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider min-w-[290px]">
                    {t('Товч намтар (Historical Story Anchor)', 'Historical Biography (Story Anchor)', '歴史的略伝（ストーリー・アンカー）', 'Краткая биография (Story Anchor)')}
                  </th>
                  <th
                    onClick={() => handleSortClick('hp')}
                    className="py-2.5 px-2.5 font-mono text-[11px] uppercase tracking-wider cursor-pointer hover:text-[#f8fafc] whitespace-nowrap text-right"
                  >
                    HP
                  </th>
                  <th
                    onClick={() => handleSortClick('atk')}
                    className="py-2.5 px-2.5 font-mono text-[11px] uppercase tracking-wider cursor-pointer hover:text-[#f8fafc] whitespace-nowrap text-right"
                  >
                    ATK
                  </th>
                  <th
                    onClick={() => handleSortClick('def')}
                    className="py-2.5 px-2.5 font-mono text-[11px] uppercase tracking-wider cursor-pointer hover:text-[#f8fafc] whitespace-nowrap text-right"
                  >
                    DEF
                  </th>
                  <th
                    onClick={() => handleSortClick('spd')}
                    className="py-2.5 px-2.5 font-mono text-[11px] uppercase tracking-wider cursor-pointer hover:text-[#f8fafc] whitespace-nowrap text-right"
                  >
                    SPD
                  </th>
                  <th className="py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider min-w-[340px]">
                    Character-Specific Design Brief (v2.0)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a2030] bg-[#0b0e14]">
                {filteredHeroes.map((hero) => {
                  const heroLoc = localizeMasterHero272(hero, lang);
                  const isSelected = selectedHero?.index === hero.index;
                  const portraitSrc = getPortraitForHeroCard(hero);
                  return (
                    <tr
                      key={hero.bibleCode}
                      onClick={() => setSelectedHero(hero)}
                      className={`divide-x divide-[#161c2a] transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#1e2638]/90' : 'hover:bg-[#131824]'
                      }`}
                    >
                      <td className="py-2.5 px-3 font-mono text-center font-bold text-[#94a3b8] tabular-nums">
                        {hero.index}
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <div className="font-mono font-bold text-[#fbbf24]">{hero.bibleCode}</div>
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono bg-[#10b981]/12 text-[#34d399]">
                          {t('Үндсэн 272 Карт', 'Main 272 Cards', '基本272カード', '272 Основных карты')}
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={portraitSrc}
                            alt={heroLoc.displayName}
                            loading="lazy"
                            className="w-9 h-12 rounded object-cover object-top border border-[#334155] shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-[#f8fafc] whitespace-nowrap">
                              {heroLoc.displayName}
                            </div>
                            <div className="text-[11px] font-mono text-[#64748b] whitespace-nowrap">
                              {hero.nameEn}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border ${FACTION_BADGE_STYLES[hero.factionCode]}`}
                        >
                          {heroLoc.displayFaction}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-center whitespace-nowrap">
                        <span
                          className={`inline-flex items-center justify-center w-8 py-0.5 rounded font-mono text-xs font-bold border ${RARITY_BADGE_STYLES[hero.rarity]}`}
                        >
                          {hero.rarity}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <div className="text-[#e2e8f0] font-medium">{heroLoc.displayRole}</div>
                        <div className="text-[10px] font-mono text-[#c084fc]">
                          {heroLoc.displayStatus}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <div className="text-[#cbd5e1] font-medium">{heroLoc.displayEra}</div>
                        <div className="text-[11px] font-mono text-[#fbbf24]/90">
                          {heroLoc.displayPeriod}
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-[#e2e8f0] leading-relaxed">
                        {heroLoc.displayShortHistory}
                      </td>
                      <td className="py-2.5 px-2.5 font-mono text-right text-[#34d399] tabular-nums">
                        {hero.baseStats.hp}
                      </td>
                      <td className="py-2.5 px-2.5 font-mono text-right text-[#f87171] tabular-nums">
                        {hero.baseStats.atk}
                      </td>
                      <td className="py-2.5 px-2.5 font-mono text-right text-[#60a5fa] tabular-nums">
                        {hero.baseStats.def}
                      </td>
                      <td className="py-2.5 px-2.5 font-mono text-right text-[#fbbf24] tabular-nums">
                        {hero.baseStats.spd}
                      </td>
                      <td className="py-2.5 px-3 text-[#94a3b8] leading-snug">
                        <div className="flex items-start justify-between gap-2">
                          <span className="line-clamp-2 font-mono text-[11px]">
                            {hero.designBriefEn}
                          </span>
                          <button
                            onClick={(e) => handleCopyPrompt(hero, e)}
                            className="p-1.5 rounded bg-[#161c2a] hover:bg-[#232c42] text-[#cbd5e1] shrink-0 cursor-pointer"
                            title={t(
                              'Character Design Brief хуулах',
                              'Copy Character Design Brief',
                              'デザインブリーフをコピー',
                              'Копировать Character Design Brief'
                            )}
                          >
                            {copiedPromptId === hero.index ? (
                              <Check className="w-3.5 h-3.5 text-[#34d399]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        <div className="px-5 py-3 bg-[#131824] border-t border-[#1e2433] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#94a3b8]">
          <div className="flex flex-wrap items-center gap-4 font-mono tabular-nums">
            <span>
              {t('Нийт шүүгдсэн:', 'Filtered count:', '表示件数：', 'Отфильтровано:')}{' '}
              <strong className="text-[#f8fafc]">{filteredHeroes.length}</strong> /{' '}
              {t('272 үндсэн карт', '272 main cards', '272基本カード', '272 основных карты')}
            </span>
            <span>•</span>
            <span>
              {t('Үндсэн Картын Сан:', 'Canonical Roster:', '正史カードプール：', 'Канонический реестр:')}{' '}
              <strong className="text-[#34d399]">
                {t(
                  'HC001–HC272 (272/272 AI Зураг)',
                  'HC001–HC272 (272/272 AI Portraits)',
                  'HC001–HC272（272/272 AI肖像画）',
                  'HC001–HC272 (272/272 AI-портрета)'
                )}
              </strong>
            </span>
          </div>
          <div className="text-[11px] text-[#64748b]">
            {t(
              'Ямар ч дүр дээр дарж товч намтар, зураг болон ChatGPT/Gemini v2.0 Master Prompt-ийг дээд самбарт харж хуулж авна уу.',
              'Click any hero card to inspect their biography, portrait, and copy the ChatGPT/Gemini v2.0 Master Prompt.',
              '任意の英雄をクリックすると、上部の詳細パネルで伝記・肖像画・ChatGPT/Gemini v2.0マスタープロンプトを確認・コピーできます。',
              'Нажмите на любого героя, чтобы просмотреть его биографию, портрет и скопировать мастер-промпт ChatGPT/Gemini v2.0.'
            )}
          </div>
        </div>
      </div>

      {/* Modal for Unity C# 272-Hero ScriptableObject Generator */}
      {showCSharpModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-4xl rounded-xl border border-[#2e364f] bg-[#0f131c] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-5 py-4 bg-[#141a29] border-b border-[#23293a] flex items-center justify-between">
              <div>
                <h3 className="font-display text-base font-bold text-[#f8fafc]">
                  {t(
                    'Unity 6 Editor Script · Бүх 272 Дүрийн (HC001..HC272) ScriptableObject Үүсгэгч',
                    'Unity 6 Editor Script · All 272 Heroes (HC001..HC272) ScriptableObject Generator',
                    'Unity 6 エディタスクリプト · 全272英雄（HC001..HC272）ScriptableObject自動生成',
                    'Unity 6 Editor Script · Генератор ScriptableObject для всех 272 героев (HC001..HC272)'
                  )}
                </h3>
                <p className="text-xs text-[#94a3b8]">
                  {t(
                    'Unity дээр `Historical Conquerors -> Generate All 272 Character Master ScriptableObjects (v2.0 Bible)` цэсийг дармагц `Assets/Data/Heroes272/` хавтсанд бүх 272 дүрийн `.asset` файлыг үүсгэнэ.',
                    'Run `Historical Conquerors -> Generate All 272 Character Master ScriptableObjects (v2.0 Bible)` in Unity to generate `.asset` files for all 272 heroes under `Assets/Data/Heroes272/`.',
                    'Unityメニューから実行すると `Assets/Data/Heroes272/` フォルダに全272英雄の `.asset` ファイルを一括生成します。',
                    'Запустите меню в Unity для автоматической генерации `.asset` файлов всех 272 героев в папке `Assets/Data/Heroes272/`.'
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(unityCSharpSeederCode);
                    setCopiedCSharp(true);
                    setTimeout(() => setCopiedCSharp(false), 2500);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#f59e0b] text-[#090d16] cursor-pointer"
                >
                  {copiedCSharp ? (
                    <>
                      <Check className="w-3.5 h-3.5" />{' '}
                      {t('Код хуулагдлаа', 'Code Copied', 'コピー完了', 'Код скопирован')}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />{' '}
                      {t('C# Код хуулах', 'Copy C# Code', 'C#コードをコピー', 'Копировать C# код')}
                    </>
                  )}
                </button>
                <button
                  onClick={() => setShowCSharpModal(false)}
                  className="p-1.5 rounded-lg bg-[#1e2638] text-[#94a3b8] hover:text-[#f8fafc] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-4 overflow-y-auto font-mono text-xs text-[#e2e8f0] bg-[#090c12]">
              <pre className="whitespace-pre-wrap break-words">{unityCSharpSeederCode}</pre>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

