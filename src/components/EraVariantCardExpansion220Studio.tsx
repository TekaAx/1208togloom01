import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Layers,
  ShieldAlert,
  CheckCircle2,
  GitBranch,
  Users,
  Code2,
  Copy,
  Check,
  Download,
  Search,
  Swords,
  Shield,
  Zap,
  Heart,
  Lock,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import { FactionGroupCode, RarityTier, FACTION_GROUP_LABELS } from '../data/heroesMasterDatabase';
import {
  BALANCE_EXPANSION_40_AS_UNIFIED_RECORDS,
  BALANCE_EXPANSION_40_HEROES_V8,
  ERA_VARIANT_CARDS_40,
  HC_ERA_VARIANT_EXPANSION_PATCH_META,
  PERSON_MULTI_ERA_CHAINS,
  UNIFIED_220_EXPANDED_CARDS_DATABASE,
  UNIFIED_220_FULL_HERO_CARDS_DATABASE,
  Unified220CardRecord,
  VariantRarityStatus,
  findBaseHero180ByCanonicalHcId,
} from '../data/eraVariantCardExpansion220Data';
import { useLanguage } from '../i18n/LanguageContext';
import {
  localizeUnified272Card,
  localizeHeroName272,
  FACTION_4LANG,
} from '../i18n/heroLocalization272';

const RARITY_BADGE_STYLES: Record<RarityTier, string> = {
  SS: 'bg-[#f22e2e]/20 text-[#fca5a5] border-[#f22e2e]/60',
  S: 'bg-[#ffc726]/20 text-[#fde047] border-[#ffc726]/60',
  A: 'bg-[#a640e6]/20 text-[#d8b4fe] border-[#a640e6]/60',
  B: 'bg-[#338cf2]/20 text-[#93c5fd] border-[#338cf2]/60',
  C: 'bg-[#40bf59]/20 text-[#86efac] border-[#40bf59]/60',
  D: 'bg-[#8c8c8c]/20 text-[#cbd5e1] border-[#8c8c8c]/60',
};

const STATUS_BADGE_STYLES: Record<string, { label: string; style: string }> = {
  canonical_base_180: {
    label: 'Үндсэн 272 Каноник Карт (Canonical Roster)',
    style: 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40',
  },
  balance_expansion_40_v8: {
    label: 'Баланс & Орос/Европ v8.0 (HC221–HC272)',
    style: 'bg-[#38bdf8]/15 text-[#7dd3fc] border-[#38bdf8]/40',
  },
  existing_variant_spec: {
    label: 'Батлагдсан Хувилбар (Existing Spec)',
    style: 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40',
  },
  pending_roster_approval: {
    label: 'Суурь Дүр Зөвшөөрөл Хүлээгдэж Буй (Pending Roster)',
    style: 'bg-[#f59e0b]/15 text-[#fbbf24] border-[#f59e0b]/40',
  },
  proposed_design_only: {
    label: 'Санал Болгосон Дизайн (Proposed Design)',
    style: 'bg-[#3b82f6]/15 text-[#60a5fa] border-[#3b82f6]/40',
  },
};

type Roster272GroupFilter =
  | 'ALL_272'
  | 'BASE_180'
  | 'ERA_40'
  | 'V8_52'
  | 'NEW_12_RUS_EUR';

type Roster272SubFilter =
  | 'ALL'
  | 'PHASE_1_ERA_14'
  | 'PHASE_2_LIFESTAGE_26'
  | 'CAVALRY'
  | 'SWORDSMAN'
  | 'SPEARMAN'
  | 'TANK'
  | 'ARCHER'
  | 'STRATEGIST'
  | 'HEALER'
  | 'ASSASSIN'
  | 'ARTILLERY';

export const EraVariantCardExpansion220Studio: React.FC = () => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<
    'variants_40' | 'person_chains_28' | 'squad_validator_6v6' | 'gates_and_unity_export'
  >('variants_40');

  const [rosterNameGroupFilter, setRosterNameGroupFilter] = useState<
    'ALL_260' | FactionGroupCode
  >('ALL_260');
  const [phaseFilter, setPhaseFilter] = useState<Roster272GroupFilter>('ALL_272');
  const [factionFilter, setFactionFilter] = useState<'ALL' | FactionGroupCode>('ALL');
  const [rarityFilter, setRarityFilter] = useState<'ALL' | RarityTier>('ALL');
  const [statusFilter, setStatusFilter] = useState<Roster272SubFilter>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard272, setSelectedCard272] = useState<Unified220CardRecord>(
    () =>
      UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC261') ||
      UNIFIED_220_EXPANDED_CARDS_DATABASE[0]
  );
  const [v8GalleryFilter, setV8GalleryFilter] = useState<'NEW_12_RUS_EUR' | 'ALL_52_V8'>('NEW_12_RUS_EUR');
  const [selectedV8Card, setSelectedV8Card] = useState(
    () =>
      BALANCE_EXPANSION_40_AS_UNIFIED_RECORDS.find((c) => c.heroCode === 'HC261') ||
      BALANCE_EXPANSION_40_AS_UNIFIED_RECORDS[0]
  );

  // 6v6 Squad Duplicate Person Rule Simulator State
  const [squadSlots, setSquadSlots] = useState<Unified220CardRecord[]>(() => {
    const c1 = UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC001')!;
    const c2 = UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC183')!;
    const c3 = UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC196')!;
    const c4 = UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC204')!;
    const c5 = UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC209')!;
    const c6 = UNIFIED_220_EXPANDED_CARDS_DATABASE.find((c) => c.canonicalHcId === 'HC186')!;
    return [c1, c2, c3, c4, c5, c6];
  });
  const [squadConflictAlert, setSquadConflictAlert] = useState<string | null>(null);

  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedCSharp, setCopiedCSharp] = useState(false);

  const fullHeroMapByHcId = useMemo(() => {
    const map = new Map<string, (typeof UNIFIED_220_FULL_HERO_CARDS_DATABASE)[number]>();
    for (const h of UNIFIED_220_FULL_HERO_CARDS_DATABASE) {
      map.set(`HC${String(h.index).padStart(3, '0')}`, h);
    }
    return map;
  }, []);

  const eraVariantMapByHcId = useMemo(() => {
    const map = new Map<string, (typeof ERA_VARIANT_CARDS_40)[number]>();
    for (const v of ERA_VARIANT_CARDS_40) {
      map.set(v.id, v);
    }
    return map;
  }, []);

  const filtered272Cards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return UNIFIED_220_EXPANDED_CARDS_DATABASE.filter((card) => {
      if (phaseFilter === 'BASE_180' && card.cardNumber > 180) return false;
      if (phaseFilter === 'ERA_40' && (card.cardNumber < 181 || card.cardNumber > 220)) return false;
      if (phaseFilter === 'V8_52' && card.cardNumber < 221) return false;
      if (phaseFilter === 'NEW_12_RUS_EUR' && card.cardNumber < 261) return false;

      if (factionFilter !== 'ALL' && card.factionCode !== factionFilter) return false;
      if (rarityFilter !== 'ALL' && card.rarity !== rarityFilter) return false;

      if (statusFilter !== 'ALL') {
        if (statusFilter === 'PHASE_1_ERA_14' && card.variantPhase !== 'PHASE_1_ERA_14') return false;
        if (statusFilter === 'PHASE_2_LIFESTAGE_26' && card.variantPhase !== 'PHASE_2_LIFESTAGE_26') return false;
        const roleMn = card.roleNameMn.toLowerCase();
        if (statusFilter === 'CAVALRY' && !roleMn.includes('морь') && !roleMn.includes('морин')) return false;
        if (statusFilter === 'SWORDSMAN' && !roleMn.includes('илд') && !roleMn.includes('тулаанч') && !roleMn.includes('дайчин')) return false;
        if (statusFilter === 'SPEARMAN' && !roleMn.includes('жад')) return false;
        if (statusFilter === 'TANK' && !roleMn.includes('танк') && !roleMn.includes('хамгаалагч') && !roleMn.includes('бамбай')) return false;
        if (statusFilter === 'ARCHER' && !roleMn.includes('харваач') && !roleMn.includes('нум')) return false;
        if (statusFilter === 'STRATEGIST' && !roleMn.includes('стратеги') && !roleMn.includes('тактик') && !roleMn.includes('жанжин') && !roleMn.includes('командлагч')) return false;
        if (statusFilter === 'HEALER' && !roleMn.includes('эмч') && !roleMn.includes('домч') && !roleMn.includes('дэмжигч')) return false;
        if (statusFilter === 'ASSASSIN' && !roleMn.includes('ассасин') && !roleMn.includes('туршуул') && !roleMn.includes('тагнуул')) return false;
        if (statusFilter === 'ARTILLERY' && !roleMn.includes('их буу') && !roleMn.includes('инженер') && !roleMn.includes('буучин') && !roleMn.includes('бүслэлт')) return false;
      }

      if (q) {
        const fullRec = fullHeroMapByHcId.get(card.canonicalHcId);
        const loc = localizeUnified272Card(
          card,
          lang,
          fullRec?.shortHistoryMn,
          fullRec?.cultureOrCandidateNoteMn
        );
        const hay = [
          card.canonicalHcId,
          `#${card.cardNumber}`,
          String(card.cardNumber),
          card.bibleCode,
          card.nameMn,
          card.nameEn,
          loc.displayName,
          card.baseCardId,
          card.baseCardNameMn,
          card.uniquePersonGroupId,
          card.factionNameMn,
          loc.displayFaction,
          card.historicalPeriod,
          loc.displayPeriod,
          card.roleId,
          card.roleNameMn,
          loc.displayRole,
          card.ultimateNameMn,
          loc.displayUltimateName,
          card.ultimateEffectMn,
          loc.displayUltimateEffect,
          card.lifeStage,
          fullRec?.shortHistoryMn || '',
          fullRec?.cultureOrCandidateNoteMn || '',
          loc.displayShortHistory,
          loc.displayCultureNote,
          fullRec?.triviaMn || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [phaseFilter, factionFilter, rarityFilter, statusFilter, searchQuery, fullHeroMapByHcId, lang]);

  const scoped260NameCards = useMemo(() => {
    return UNIFIED_220_EXPANDED_CARDS_DATABASE.filter((c) => {
      if (rosterNameGroupFilter !== 'ALL_260') return c.factionCode === rosterNameGroupFilter;
      return true;
    });
  }, [rosterNameGroupFilter]);

  const selectedBaseHero = useMemo(
    () => findBaseHero180ByCanonicalHcId(selectedCard272.baseCardId),
    [selectedCard272]
  );

  const selectedFullHeroRecord = useMemo(
    () => fullHeroMapByHcId.get(selectedCard272.canonicalHcId),
    [selectedCard272, fullHeroMapByHcId]
  );

  const selectedLocalizedCard272 = useMemo(
    () =>
      localizeUnified272Card(
        selectedCard272,
        lang,
        selectedFullHeroRecord?.shortHistoryMn,
        selectedFullHeroRecord?.cultureOrCandidateNoteMn
      ),
    [selectedCard272, selectedFullHeroRecord, lang]
  );

  const selectedEraVariantSpec = useMemo(
    () => eraVariantMapByHcId.get(selectedCard272.canonicalHcId),
    [selectedCard272, eraVariantMapByHcId]
  );

  const handleTryAddCardToSquad = (card: Unified220CardRecord) => {
    // Check if exact card is already in squad
    if (squadSlots.some((s) => s.canonicalHcId === card.canonicalHcId)) {
      setSquadConflictAlert(
        `[${card.canonicalHcId}] ${card.nameMn} аль хэдийн 6v6 багт орсон байна.`
      );
      return;
    }

    // Check PERSON_HC### duplicate person rule!
    const existingSamePerson = squadSlots.find(
      (s) => s.uniquePersonGroupId === card.uniquePersonGroupId
    );
    if (existingSamePerson) {
      setSquadConflictAlert(
        `⛔ ХОРИГЛОГДСОН (unique_person_group_id: ${card.uniquePersonGroupId}): Багт «${existingSamePerson.nameMn} (${existingSamePerson.canonicalHcId} • ${existingSamePerson.rarity})» байгаа тул ижил түүхэн хүний өөр эрин/амьдралын үеийн карт болох «${card.nameMn} (${card.canonicalHcId} • ${card.rarity})»-ийг хамт гаргах боломжгүй! (same_person_multi_form_team_allowed: false)`
      );
      return;
    }

    setSquadConflictAlert(null);
    if (squadSlots.length >= 6) {
      setSquadSlots([...squadSlots.slice(1), card]);
    } else {
      setSquadSlots([...squadSlots, card]);
    }
  };

  const handleReplaceSamePersonInSquad = (card: Unified220CardRecord) => {
    const idx = squadSlots.findIndex((s) => s.uniquePersonGroupId === card.uniquePersonGroupId);
    if (idx !== -1) {
      const next = [...squadSlots];
      next[idx] = card;
      setSquadSlots(next);
      setSquadConflictAlert(
        `✅ Солигдлоо (${card.uniquePersonGroupId}): «${card.nameMn} (${card.canonicalHcId} • ${card.rarity})» багийн ${idx + 1}-р үүрэнд орлоо.`
      );
    } else {
      handleTryAddCardToSquad(card);
    }
  };

  const fullPatchJsonString = useMemo(() => {
    const phase1Cards = ERA_VARIANT_CARDS_40.filter((c) => c.phase === 'PHASE_1_ERA_14');
    const phase2Cards = ERA_VARIANT_CARDS_40.filter((c) => c.phase === 'PHASE_2_LIFESTAGE_26');
    const payload = {
      schema_version: HC_ERA_VARIANT_EXPANSION_PATCH_META.schema_version,
      patch_id: HC_ERA_VARIANT_EXPANSION_PATCH_META.patch_id,
      description: HC_ERA_VARIANT_EXPANSION_PATCH_META.description,
      compatibility: HC_ERA_VARIANT_EXPANSION_PATCH_META.compatibility,
      stat_model: HC_ERA_VARIANT_EXPANSION_PATCH_META.stat_model,
      cards: phase1Cards,
      duplicate_person_policy: HC_ERA_VARIANT_EXPANSION_PATCH_META.duplicate_person_policy,
      implementation_gates: HC_ERA_VARIANT_EXPANSION_PATCH_META.implementation_gates,
      validation: HC_ERA_VARIANT_EXPANSION_PATCH_META.validation,
      expansion_v2: {
        patch_id: 'HC_ERA_VARIANT_CARD_EXPANSION_V2_2026_11_20',
        summary: {
          previously_added_variant_cards: 14,
          newly_added_variant_cards: 26,
          total_variant_cards: 40,
          total_card_instances_with_base_180: 220,
          balance_expansion_v8_added_cards: 52,
          total_card_instances_full_272: 272,
          canonical_unique_historical_identities_preserved: 180,
          rarity_distribution_new_cards: {
            B: 7,
            A: 7,
            S: 11,
            SS: 1,
          },
        },
        cards: phase2Cards,
      },
      balance_expansion_v8_40_heroes: BALANCE_EXPANSION_40_HEROES_V8,
    };
    return JSON.stringify(payload, null, 2);
  }, []);

  const unityCSharpEraVariantCode = useMemo(() => {
    const rows = ERA_VARIANT_CARDS_40.map(
      (v) =>
        `            new EraVariantSeed("${v.id}", "${v.base_card_id}", "${v.unique_person_group_id}", "${v.name_mn.replace(/"/g, '\\"')}", "${v.name_en.replace(/"/g, '\\"')}", "${v.faction}", HeroRarity.${v.rarity}, "${v.rarity_status}", "${v.life_stage || 'era_variant'}", "${v.historical_period.replace(/"/g, '\\"')}", "${v.role}", ${v.stats.hp}, ${v.stats.atk}, ${v.stats.def}, ${v.stats.spd}, "${v.ultimate.replace(/"/g, '\\"')}", "${v.ultimate_effect.replace(/"/g, '\\"')}", ${v.awakening_link.can_awaken_to_card_id ? `"${v.awakening_link.can_awaken_to_card_id}"` : 'null'}, ${v.awakening_link.requires_stars || 0}, ${v.awakening_link.requires_item ? `"${v.awakening_link.requires_item}"` : 'null'})`
    ).join(',\n');

    return `// Файлын байршил: Assets/_Project/Scripts/Data/EraVariantExpansion220Registry.cs
// Patch ID: HC_ERA_VARIANT_CARD_EXPANSION_2026_11_30 (180 Canonical Base + 40 Era/Life-Stage Variants + 52 Balance & Russian/European v8.0 = 272 Cards)
using System;
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

namespace HistoricalConquerors.Data
{
    [Serializable]
    public class EraVariantSeed
    {
        public string CardId;                 // HC181 .. HC220
        public string BaseCardId;             // HC001 .. HC180
        public string UniquePersonGroupId;    // PERSON_HC###
        public string NameMn;
        public string NameEn;
        public string Faction;
        public HeroRarity Rarity;
        public string RarityStatus;
        public string LifeStage;
        public string HistoricalPeriod;
        public string Role;
        public int Hp;
        public int Atk;
        public int Def;
        public int Spd;
        public string UltimateName;
        public string UltimateEffect;
        public string CanAwakenToCardId;
        public int RequiresStars;
        public string RequiresItem;

        public EraVariantSeed(
            string cardId, string baseCardId, string personGroupId,
            string nameMn, string nameEn, string faction, HeroRarity rarity,
            string rarityStatus, string lifeStage, string period, string role,
            int hp, int atk, int def, int spd,
            string ultimateName, string ultimateEffect,
            string awakenTo, int reqStars, string reqItem)
        {
            CardId = cardId; BaseCardId = baseCardId; UniquePersonGroupId = personGroupId;
            NameMn = nameMn; NameEn = nameEn; Faction = faction; Rarity = rarity;
            RarityStatus = rarityStatus; LifeStage = lifeStage; HistoricalPeriod = period; Role = role;
            Hp = hp; Atk = atk; Def = def; Spd = spd;
            UltimateName = ultimateName; UltimateEffect = ultimateEffect;
            CanAwakenToCardId = awakenTo; RequiresStars = reqStars; RequiresItem = reqItem;
        }
    }

    public static class EraVariantExpansion220Registry
    {
        public const int BaseCanonicalRosterCount = 180;
        public const int EraVariantAddedCount = 40;
        public const int BalanceExpansionV8AddedCount = 52;
        public const int TotalExpandedCardInstances = 272;
        public const int LockedSSIdentityCap = 20;
        public const bool SamePersonMultiFormTeamAllowed = false;

        public static readonly EraVariantSeed[] All40EraVariantCards = new EraVariantSeed[]
        {
${rows}
        };

        /// <summary>
        /// Validates that a 6v6 squad contains at most 1 card per unique_person_group_id (PERSON_HC###).
        /// Prevents deploying Young Temujin (HC181) together with Genghis Khan (HC001), or Young Jamukha (HC195) with Gur Khan Jamukha (HC196).
        /// </summary>
        public static bool ValidateSquadUniquePersonPolicy(IReadOnlyList<string> deployedPersonGroupIds, out string conflictPersonGroupId)
        {
            var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            foreach (var groupId in deployedPersonGroupIds)
            {
                if (string.IsNullOrEmpty(groupId)) continue;
                if (!seen.Add(groupId))
                {
                    conflictPersonGroupId = groupId;
                    return false;
                }
            }
            conflictPersonGroupId = null;
            return true;
        }
    }
}`;
  }, []);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(fullPatchJsonString);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2500);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([fullPatchJsonString], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HC_FULL_272_CARDS_EXPANSION_2026_11_30.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyCSharp = () => {
    navigator.clipboard.writeText(unityCSharpEraVariantCode);
    setCopiedCSharp(true);
    setTimeout(() => setCopiedCSharp(false), 2500);
  };

  return (
    <section id="era-variant-220-expansion-studio" className="w-full">
      <div className="rounded-xl border border-[#2a334a] bg-[#0c1018] shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 border-b border-[#1e2638] bg-gradient-to-r from-[#131928] via-[#182034] to-[#131928] flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#f59e0b]/15 text-[#fbbf24] border border-[#f59e0b]/40">
                <Sparkles className="w-3.5 h-3.5" />
                CANONICAL ROSTER: ҮНДСЭН 272 КАРТ (HC001–HC272)
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#10b981]/15 text-[#34d399] border border-[#10b981]/40">
                4 Соёл Иргэншлийн Бүлэг • 9 Тулааны Төрөл • 272/272 Оригинал Хөрөг Зураг (100%)
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#ef4444]/15 text-[#fca5a5] border border-[#ef4444]/40">
                <Lock className="w-3 h-3" />
                PERSON_HC### Давхардал Хориглосон • Бүх 272 Үндсэн Картын Нэрс
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#f8fafc] tracking-wide">
              HISTORICAL CONQUERORS · ҮНДСЭН 272 БААТРЫН НЭГДСЭН КАРТЫН САН (HC001–HC272)
            </h2>
            <p className="text-xs text-[#94a3b8]">
              Бүх <strong>272 баатрын карт (`HC001`–`HC272`)</strong>-ыг багцаар хуваахгүйгээр нэгдсэн <strong>Үндсэн Картын Сан</strong> болгон нэгтгэж, үндсэн <strong>4 соёл иргэншлийн бүлэг (Faction)</strong> болон <strong>9 тулааны төрөлд (Combat Class)</strong> бүрэн хуваариллаа.
            </p>
          </div>

          {/* Export Buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#06130e] transition-colors cursor-pointer"
            >
              {copiedJson ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedJson ? '272-Card JSON Хуулагдлаа!' : 'Copy Master JSON (272 Карт)'}</span>
            </button>
            <button
              onClick={handleDownloadJson}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>.JSON Татах (272 Үндсэн Карт)</span>
            </button>
            <button
              onClick={handleCopyCSharp}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#1e2638] hover:bg-[#2a354d] text-[#e2e8f0] border border-[#334155] transition-colors cursor-pointer"
            >
              {copiedCSharp ? (
                <Check className="w-3.5 h-3.5 text-[#34d399]" />
              ) : (
                <Code2 className="w-3.5 h-3.5 text-[#fbbf24]" />
              )}
              <span>{copiedCSharp ? 'C# Registry Хуулагдлаа!' : 'Copy Unity C# 272-Registry'}</span>
            </button>
          </div>
        </div>

        {/* Summary KPI Bar + Full 272 Card Names Directory */}
        <div className="px-5 py-3 bg-[#101521] border-b border-[#1e2638] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
          <div className="rounded-lg bg-[#0b0e14] border border-[#1e2638] p-2.5">
            <div className="text-[10px] font-mono uppercase text-[#94a3b8]">Нийт Үндсэн Карт</div>
            <div className="text-base font-bold text-[#34d399] font-mono mt-0.5">272 (HC001–HC272)</div>
            <div className="text-[10px] text-[#64748b]">272/272 Оригинал Зураг • 100% Үндсэн Сан</div>
          </div>
          <div className="rounded-lg bg-[#0b0e14] border border-[#1e2638] p-2.5">
            <div className="text-[10px] font-mono uppercase text-[#94a3b8]">Үндсэн 4 Бүлэг (Faction)</div>
            <div className="text-base font-bold text-[#fbbf24] font-mono mt-0.5">
              90 • 65 • 64 • 53
            </div>
            <div className="text-[10px] text-[#64748b]">Өрнөд 90 | Дорно 65 | Цөл 64 | Тал нутаг 53</div>
          </div>
          <div className="rounded-lg bg-[#0b0e14] border border-[#1e2638] p-2.5">
            <div className="text-[10px] font-mono uppercase text-[#94a3b8]">Тулааны 9 Төрөл &amp; Зэрэглэл</div>
            <div className="text-base font-bold text-[#38bdf8] font-mono mt-0.5">
              9 Class • 6 Rarity
            </div>
            <div className="text-[10px] text-[#64748b]">SS:44 | S:63 | A:114 | B:37 | C:9 | D:5</div>
          </div>
          <div className="rounded-lg bg-[#0b0e14] border border-[#f59e0b]/60 p-2.5 sm:col-span-2 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[10px] font-mono uppercase text-[#fbbf24] font-bold">
                Үндсэн 272 Картын Сан · Бүх Картын Нэрс (HC001–HC272)
              </div>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setRosterNameGroupFilter('ALL_260')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    rosterNameGroupFilter === 'ALL_260'
                      ? 'bg-[#f59e0b] text-[#090d16]'
                      : 'bg-[#121724] text-[#94a3b8] border border-[#232b3e]'
                  }`}
                >
                  Бүх 272 Үндсэн Карт
                </button>
                <button
                  type="button"
                  onClick={() => setRosterNameGroupFilter('STEPPE_LORDS')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    rosterNameGroupFilter === 'STEPPE_LORDS'
                      ? 'bg-[#f59e0b] text-[#090d16]'
                      : 'bg-[#121724] text-[#fbbf24] border border-[#232b3e]'
                  }`}
                >
                  1. Тал Нутаг (53)
                </button>
                <button
                  type="button"
                  onClick={() => setRosterNameGroupFilter('WESTERN_CONQUERORS')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    rosterNameGroupFilter === 'WESTERN_CONQUERORS'
                      ? 'bg-[#3b82f6] text-white'
                      : 'bg-[#121724] text-[#60a5fa] border border-[#232b3e]'
                  }`}
                >
                  2. Өрнөд (90)
                </button>
                <button
                  type="button"
                  onClick={() => setRosterNameGroupFilter('DESERT_LIONS')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    rosterNameGroupFilter === 'DESERT_LIONS'
                      ? 'bg-[#10b981] text-[#06130e]'
                      : 'bg-[#121724] text-[#34d399] border border-[#232b3e]'
                  }`}
                >
                  3. Цөл (64)
                </button>
                <button
                  type="button"
                  onClick={() => setRosterNameGroupFilter('EASTERN_GENERALS')}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold cursor-pointer ${
                    rosterNameGroupFilter === 'EASTERN_GENERALS'
                      ? 'bg-[#ec4899] text-white'
                      : 'bg-[#121724] text-[#f472b6] border border-[#232b3e]'
                  }`}
                >
                  4. Дорно (65)
                </button>
              </div>
            </div>
            <div className="mt-1.5">
              <div className="text-sm font-bold text-[#f8fafc] font-mono">
                Үндсэн 272 Карт (HC001–HC272) · Одоо харагдаж буй: {scoped260NameCards.length} картын нэр (Дарж дэлгэрэнгүй үзэх)
              </div>
              <div className="mt-1.5 max-h-40 overflow-y-auto rounded-lg bg-[#070a10] border border-[#1e2638] p-2 flex flex-wrap gap-1">
                {scoped260NameCards.map((card) => {
                  const isActive = selectedCard272.canonicalHcId === card.canonicalHcId;
                  const dispName = localizeHeroName272(
                    card.canonicalHcId,
                    card.nameMn,
                    card.nameEn,
                    lang
                  );
                  return (
                    <button
                      type="button"
                      key={card.canonicalHcId}
                      onClick={() => {
                        setSelectedCard272(card);
                        setActiveTab('variants_40');
                      }}
                      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#f59e0b] text-[#090d16] border-[#fbbf24] font-bold'
                          : 'bg-[#10b981]/10 text-[#cbd5e1] border-[#1e2638] hover:border-[#f59e0b]/60'
                      }`}
                    >
                      <strong className={isActive ? 'text-[#090d16]' : 'text-[#fbbf24]'}>
                        {card.canonicalHcId}
                      </strong>
                      <span className={`font-sans font-semibold ${isActive ? 'text-[#090d16]' : 'text-white'}`}>
                        {dispName}
                      </span>
                      <span className="opacity-75">[{card.rarity}]</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 py-2.5 bg-[#121724] border-b border-[#1e2638] flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('variants_40')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'variants_40'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#cbd5e1] border border-[#232b3e] hover:border-[#f59e0b]/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>1. Бүх 272 Дүрийн Хайлт (HC001–HC272) • Шинэ 12 Орос/Европ, 52 Баланс v8.0 &amp; 40 Эрин</span>
          </button>

          <button
            onClick={() => setActiveTab('person_chains_28')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'person_chains_28'
                ? 'bg-[#a855f7] text-white'
                : 'bg-[#0b0e14] text-[#cbd5e1] border border-[#232b3e] hover:border-[#a855f7]/50'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>2. Амьдралын Үеийн Хэлхээ &amp; Awakening ({PERSON_MULTI_ERA_CHAINS.length} Түүхэн Хүн)</span>
          </button>

          <button
            onClick={() => setActiveTab('squad_validator_6v6')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'squad_validator_6v6'
                ? 'bg-[#10b981] text-[#06130e]'
                : 'bg-[#0b0e14] text-[#cbd5e1] border border-[#232b3e] hover:border-[#10b981]/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>3. 6v6 Багийн PERSON_HC### Давхардал Шалгагч Симулятор</span>
          </button>

          <button
            onClick={() => setActiveTab('gates_and_unity_export')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              activeTab === 'gates_and_unity_export'
                ? 'bg-[#3b82f6] text-white'
                : 'bg-[#0b0e14] text-[#cbd5e1] border border-[#232b3e] hover:border-[#3b82f6]/50'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>4. Implementation Gates, 5 Хориг (Blockers) &amp; Unity C# / JSON</span>
          </button>
        </div>

        {/* TAB 1: ALL 272 HEROES SEARCH & GALLERY */}
        {activeTab === 'variants_40' && (
          <div className="p-5 space-y-5">
            {/* 272-Hero Unified Direct Search & Filter Bar */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-3 items-center bg-[#121724] p-3.5 rounded-xl border border-[#f59e0b]/40">
              {/* Group / Phase Filter across all 272 heroes */}
              <div className="xl:col-span-4 flex flex-wrap items-center gap-1 bg-[#0b0e14] p-1 rounded-lg border border-[#232b3e]">
                <button
                  onClick={() => setPhaseFilter('ALL_272')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    phaseFilter === 'ALL_272'
                      ? 'bg-[#f59e0b] text-[#090d16]'
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                >
                  Бүх 272 Дүр (HC001–272)
                </button>
                <button
                  onClick={() => setPhaseFilter('BASE_180')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    phaseFilter === 'BASE_180'
                      ? 'bg-[#10b981] text-[#06130e]'
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                >
                  Суурь 180 (HC001–180)
                </button>
                <button
                  onClick={() => setPhaseFilter('ERA_40')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    phaseFilter === 'ERA_40'
                      ? 'bg-[#ef4444] text-white'
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                >
                  40 Эрин (HC181–220)
                </button>
                <button
                  onClick={() => setPhaseFilter('V8_52')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    phaseFilter === 'V8_52'
                      ? 'bg-[#3b82f6] text-white'
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                >
                  52 Баланс v8 (HC221–272)
                </button>
                <button
                  onClick={() => setPhaseFilter('NEW_12_RUS_EUR')}
                  className={`flex-1 py-1.5 px-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    phaseFilter === 'NEW_12_RUS_EUR'
                      ? 'bg-[#38bdf8] text-[#090d16]'
                      : 'text-[#94a3b8] hover:text-white'
                  }`}
                >
                  Шинэ 12 (HC261–272)
                </button>
              </div>

              {/* Faction Filter (272) */}
              <div className="xl:col-span-2">
                <select
                  value={factionFilter}
                  onChange={(e) => setFactionFilter(e.target.value as 'ALL' | FactionGroupCode)}
                  className="w-full bg-[#0b0e14] border border-[#232b3e] rounded-lg px-3 py-2 text-xs text-[#e2e8f0]"
                >
                  <option value="ALL">Бүх 4 Фракц (272 Дүр)</option>
                  <option value="STEPPE_LORDS">1. Тал нутгийн эзэд (53)</option>
                  <option value="WESTERN_CONQUERORS">2. Өрнөдийн байлдан дагуулагчид (90)</option>
                  <option value="DESERT_LIONS">3. Цөлийн арслангууд (64)</option>
                  <option value="EASTERN_GENERALS">4. Дорнын жанжид (65)</option>
                </select>
              </div>

              {/* Rarity Filter (All 6 Rarities across 272 cards) */}
              <div className="xl:col-span-2 flex items-center gap-1">
                {(['ALL', 'SS', 'S', 'A', 'B', 'C', 'D'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRarityFilter(r)}
                    className={`flex-1 py-1.5 px-1.5 rounded-md text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
                      rarityFilter === r
                        ? 'bg-[#f59e0b] text-[#090d16] border-[#f59e0b]'
                        : 'bg-[#0b0e14] text-[#94a3b8] border-[#232b3e] hover:text-white'
                    }`}
                  >
                    {r === 'ALL' ? 'Бүгд' : r}
                  </button>
                ))}
              </div>

              {/* Combat Role / Phase Sub-Filter */}
              <div className="xl:col-span-2">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as Roster272SubFilter)}
                  className="w-full bg-[#0b0e14] border border-[#232b3e] rounded-lg px-3 py-2 text-xs text-[#e2e8f0]"
                >
                  <option value="ALL">Бүх 9 Ангилал / Үе шат (272)</option>
                  <option value="CAVALRY">Морьт цэрэг (Cavalry)</option>
                  <option value="SWORDSMAN">Илдчин (Swordsman)</option>
                  <option value="SPEARMAN">Жадчин (Spearman)</option>
                  <option value="TANK">Танк / Хамгаалагч (Tank)</option>
                  <option value="ARCHER">Харваач (Archer)</option>
                  <option value="STRATEGIST">Стратегич / Командлагч</option>
                  <option value="HEALER">Эмч / Домч (Healer)</option>
                  <option value="ASSASSIN">Ассасин / Тагнуул (Assassin)</option>
                  <option value="ARTILLERY">Их буу / Буучин / Инженер</option>
                  <option value="PHASE_1_ERA_14">Phase 1: 14 Эрин (HC181–194)</option>
                  <option value="PHASE_2_LIFESTAGE_26">Phase 2: 26 Үе шат (HC195–220)</option>
                </select>
              </div>

              {/* Direct Search across all 272 Heroes */}
              <div className="xl:col-span-2 flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-[#fbbf24] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="272 дүрээс хайх (HC001..272, Чингис, Пётр, Бисмарк)..."
                    className="w-full bg-[#0b0e14] border border-[#f59e0b]/50 focus:border-[#f59e0b] rounded-lg pl-8 pr-6 py-2 text-xs text-[#f8fafc] placeholder-[#64748b] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-[#94a3b8] hover:text-white cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>
                <span className="px-2 py-1.5 rounded-lg bg-[#0b0e14] border border-[#232b3e] font-mono text-[11px] font-bold text-[#34d399] whitespace-nowrap">
                  {filtered272Cards.length}/272
                </span>
              </div>
            </div>

            {/* Selected Hero from 272-Card Roster Detailed Preview & Base Comparison */}
            <div className="rounded-xl bg-gradient-to-r from-[#111726] via-[#151d30] to-[#111726] border border-[#f59e0b]/40 p-4">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                {/* Left: Selected Hero Card from 272 Roster */}
                <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <div className="relative w-28 sm:w-32 aspect-[2/3] rounded-xl overflow-hidden border-2 border-[#f59e0b] shadow-xl shrink-0">
                    <img
                      src={selectedCard272.portraitUrl}
                      alt={selectedCard272.nameMn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-[#fbbf24] border border-[#f59e0b]/50">
                      {selectedCard272.canonicalHcId}
                    </div>
                    <div
                      className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${RARITY_BADGE_STYLES[selectedCard272.rarity]}`}
                    >
                      {selectedCard272.rarity}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-2">
                      <div className="text-[11px] font-bold text-white leading-tight">
                        {selectedLocalizedCard272.displayName}
                      </div>
                      <div className="text-[9px] text-[#fbbf24] font-mono truncate">
                        {selectedCard272.uniquePersonGroupId}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#f59e0b]/20 text-[#fbbf24] font-mono text-xs font-bold border border-[#f59e0b]/40">
                        {selectedCard272.canonicalHcId} ({selectedCard272.bibleCode}) • {selectedCard272.rarity}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-medium border ${
                          (STATUS_BADGE_STYLES[selectedCard272.rarityStatus] || STATUS_BADGE_STYLES.canonical_base_180).style
                        }`}
                      >
                        {(STATUS_BADGE_STYLES[selectedCard272.rarityStatus] || STATUS_BADGE_STYLES.canonical_base_180).label}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#1e2638] text-[#93c5fd] font-mono text-[11px]">
                        {selectedLocalizedCard272.displayFaction}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {selectedLocalizedCard272.displayName}{' '}
                        <span className="text-xs font-normal text-[#94a3b8]">
                          ({selectedCard272.nameEn})
                        </span>
                      </h3>
                      <p className="text-xs text-[#fbbf24] font-medium">
                        Түүхэн Үе: {selectedLocalizedCard272.displayPeriod} • Үүрэг: {selectedLocalizedCard272.displayRole}
                      </p>
                    </div>

                    {/* Normalized Stats Bar */}
                    <div className="grid grid-cols-4 gap-2 pt-1">
                      <div className="rounded-lg bg-[#0b0e14] border border-[#232b3e] px-2.5 py-1.5">
                        <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                          <Heart className="w-3 h-3 text-[#f87171]" /> HP
                        </div>
                        <div className="text-sm font-bold font-mono text-white">
                          {selectedCard272.hp}
                        </div>
                      </div>
                      <div className="rounded-lg bg-[#0b0e14] border border-[#232b3e] px-2.5 py-1.5">
                        <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                          <Swords className="w-3 h-3 text-[#fbbf24]" /> ATK
                        </div>
                        <div className="text-sm font-bold font-mono text-white">
                          {selectedCard272.atk}
                        </div>
                      </div>
                      <div className="rounded-lg bg-[#0b0e14] border border-[#232b3e] px-2.5 py-1.5">
                        <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                          <Shield className="w-3 h-3 text-[#60a5fa]" /> DEF
                        </div>
                        <div className="text-sm font-bold font-mono text-white">
                          {selectedCard272.def}
                        </div>
                      </div>
                      <div className="rounded-lg bg-[#0b0e14] border border-[#232b3e] px-2.5 py-1.5">
                        <div className="text-[10px] text-[#94a3b8] flex items-center gap-1">
                          <Zap className="w-3 h-3 text-[#34d399]" /> SPD
                        </div>
                        <div className="text-sm font-bold font-mono text-white">
                          {selectedCard272.spd}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#0b0e14]/90 border border-[#232b3e] p-2.5 space-y-1">
                      <div className="text-xs text-[#f8fafc]">
                        <strong className="text-[#fbbf24]">Ultimate («{selectedLocalizedCard272.displayUltimateName}»):</strong>{' '}
                        {selectedLocalizedCard272.displayUltimateEffect}
                      </div>
                      {selectedFullHeroRecord && (
                        <div className="text-[11px] text-[#cbd5e1]">
                          <strong className="text-[#38bdf8]">Түүхэн Намтар &amp; Хувцаслалт:</strong>{' '}
                          {selectedLocalizedCard272.displayCultureNote || selectedLocalizedCard272.displayShortHistory}
                        </div>
                      )}
                      <div className="text-[11px] text-[#94a3b8]">
                        <strong className="text-[#34d399]">Картын Тэмдэглэл:</strong>{' '}
                        {selectedLocalizedCard272.displayAwakeningNote}
                        {selectedEraVariantSpec?.awakening_link.can_awaken_to_card_id && (
                          <span className="ml-1.5 px-1.5 py-0.5 rounded bg-[#10b981]/20 text-[#34d399] font-mono text-[10px]">
                            → {selectedEraVariantSpec.awakening_link.can_awaken_to_card_id} (
                            {selectedEraVariantSpec.awakening_link.requires_stars}★ +{' '}
                            {selectedEraVariantSpec.awakening_link.requires_item})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Linked Canonical Base Card or Same-Person Group Details */}
                <div className="lg:col-span-5 rounded-xl bg-[#0b0e14] border border-[#26314a] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#94a3b8]">
                      Холбоотой Каноник Суурь Карт ({selectedCard272.baseCardId})
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#1e2638] text-[#38bdf8] font-mono text-xs font-bold">
                      {selectedCard272.uniquePersonGroupId}
                    </span>
                  </div>

                  {selectedBaseHero ? (
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedBaseHero.dedicatedAiPortraitUrl || selectedBaseHero.bespokeSvgPortraitUrl}
                        alt={selectedBaseHero.nameMn}
                        referrerPolicy="no-referrer"
                        className="w-14 h-20 rounded-lg object-cover object-top border border-[#38bdf8]/50 shrink-0"
                      />
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-[#34d399]">
                            {selectedCard272.baseCardId} ({selectedBaseHero.bibleCode})
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${RARITY_BADGE_STYLES[selectedBaseHero.rarity]}`}
                          >
                            Суурь: {selectedBaseHero.rarity}
                          </span>
                        </div>
                        <div className="font-bold text-white">
                          {localizeHeroName272(
                            selectedCard272.baseCardId,
                            selectedBaseHero.nameMn,
                            selectedBaseHero.nameEn,
                            lang
                          )}{' '}
                          ({selectedBaseHero.nameEn})
                        </div>
                        <div className="text-[11px] text-[#94a3b8]">
                          Суурь Үзүүлэлт: HP {selectedBaseHero.baseStats.hp} • ATK{' '}
                          {selectedBaseHero.baseStats.atk} • DEF {selectedBaseHero.baseStats.def} • SPD{' '}
                          {selectedBaseHero.baseStats.spd}
                        </div>
                        <div className="text-[10px] text-[#fca5a5]">
                          {selectedCard272.isEraVariant ? (
                            <>
                              ⚠️ Дүрэм: {selectedCard272.canonicalHcId} ба {selectedCard272.baseCardId} хоёулаа{' '}
                              <strong>{selectedCard272.uniquePersonGroupId}</strong> бүлэгт хамаарах тул 6v6 багт зэрэг гарахгүй.
                            </>
                          ) : (
                            <>
                              ✓ Энэ баатар нь 272 картын үндсэн каноник дүр ({selectedCard272.canonicalHcId}) бөгөөд 6v6 багт шууд гарах боломжтой.
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedCard272.portraitUrl}
                        alt={selectedLocalizedCard272.displayName}
                        referrerPolicy="no-referrer"
                        className="w-14 h-20 rounded-lg object-cover object-top border border-[#38bdf8]/50 shrink-0"
                      />
                      <div className="space-y-1 text-xs">
                        <div className="font-mono font-bold text-[#34d399]">
                          {selectedCard272.canonicalHcId} ({selectedCard272.bibleCode})
                        </div>
                        <div className="font-bold text-white">
                          {selectedLocalizedCard272.displayName} ({selectedCard272.nameEn})
                        </div>
                        <div className="text-[11px] text-[#94a3b8]">
                          Бие даасан түүхэн баатар • {selectedLocalizedCard272.displayFaction} ({selectedLocalizedCard272.displayRole})
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Grid of Filtered Heroes from All 272 Cards (HC001-HC272) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filtered272Cards.map((card) => {
                const isSelected = selectedCard272.canonicalHcId === card.canonicalHcId;
                const loc = localizeUnified272Card(card, lang);
                const categoryBadge =
                  card.cardNumber >= 261
                    ? 'Шинэ 12 Орос/Европ'
                    : card.cardNumber >= 221
                    ? 'Баланс v8.0'
                    : card.cardNumber >= 181
                    ? card.variantPhase === 'PHASE_1_ERA_14'
                      ? 'Phase 1 Эрин'
                      : 'Phase 2 Үе шат'
                    : 'Суурь 180';
                return (
                  <div
                    key={card.canonicalHcId}
                    onClick={() => setSelectedCard272(card)}
                    className={`group rounded-xl bg-[#111623] border transition-all cursor-pointer overflow-hidden flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#f59e0b] ring-2 ring-[#f59e0b]/50 shadow-xl'
                        : 'border-[#1e2638] hover:border-[#f59e0b]/60'
                    }`}
                  >
                    <div>
                      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#090c12]">
                        <img
                          src={card.portraitUrl}
                          alt={loc.displayName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111623] via-transparent to-black/40" />
                        <div className="absolute top-2 left-2 flex items-center gap-1">
                          <span className="px-2 py-0.5 rounded bg-black/80 text-[#fbbf24] font-mono text-[11px] font-bold border border-[#f59e0b]/40">
                            {card.canonicalHcId}
                          </span>
                          {card.isEraVariant && (
                            <span className="px-1.5 py-0.5 rounded bg-black/75 text-[#93c5fd] font-mono text-[10px]">
                              ← {card.baseCardId}
                            </span>
                          )}
                        </div>
                        <div
                          className={`absolute top-2 right-2 px-2 py-0.5 rounded text-xs font-mono font-bold border ${RARITY_BADGE_STYLES[card.rarity]}`}
                        >
                          {card.rarity}
                        </div>
                        <div className="absolute bottom-1.5 left-2 right-2 flex items-center justify-between gap-1">
                          <span className="text-[10px] font-mono text-[#cbd5e1] bg-black/70 px-1.5 py-0.5 rounded truncate">
                            {loc.displayRole}
                          </span>
                          <span className="text-[10px] font-mono text-[#34d399] bg-black/70 px-1.5 py-0.5 rounded shrink-0">
                            {categoryBadge}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 space-y-1.5">
                        <div className="text-xs font-bold text-[#f8fafc] line-clamp-1">
                          {loc.displayName}
                        </div>
                        <div className="text-[10px] text-[#94a3b8] line-clamp-1">
                          {card.nameEn}
                        </div>
                        <div className="text-[10px] text-[#fbbf24] line-clamp-1">
                          {loc.displayPeriod}
                        </div>

                        <div className="grid grid-cols-4 gap-1 pt-1 text-center font-mono text-[10px]">
                          <div className="rounded bg-[#0b0e14] py-1 border border-[#1e2638]">
                            <span className="text-[#f87171] block text-[9px]">HP</span>
                            <span className="text-white font-bold">{card.hp}</span>
                          </div>
                          <div className="rounded bg-[#0b0e14] py-1 border border-[#1e2638]">
                            <span className="text-[#fbbf24] block text-[9px]">ATK</span>
                            <span className="text-white font-bold">{card.atk}</span>
                          </div>
                          <div className="rounded bg-[#0b0e14] py-1 border border-[#1e2638]">
                            <span className="text-[#60a5fa] block text-[9px]">DEF</span>
                            <span className="text-white font-bold">{card.def}</span>
                          </div>
                          <div className="rounded bg-[#0b0e14] py-1 border border-[#1e2638]">
                            <span className="text-[#34d399] block text-[9px]">SPD</span>
                            <span className="text-white font-bold">{card.spd}</span>
                          </div>
                        </div>

                        <div className="pt-1 text-[10px] text-[#cbd5e1] line-clamp-2">
                          <strong className="text-[#fbbf24]">{loc.displayUltimateName}:</strong>{' '}
                          {loc.displayUltimateEffect}
                        </div>
                      </div>
                    </div>

                    <div className="px-3 py-2 bg-[#0b0e14] border-t border-[#1e2638] flex items-center justify-between text-[10px]">
                      <span className="text-[#94a3b8] font-mono truncate">{loc.displayFaction}</span>
                      <span className="text-[#38bdf8] font-mono font-bold shrink-0">
                        #{card.cardNumber} / 272
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: MULTI-ERA LIFE-STAGE & AWAKENING CHAINS (28 HISTORICAL PERSONS) */}
        {activeTab === 'person_chains_28' && (
          <div className="p-5 space-y-4">
            <div className="rounded-xl bg-[#121724] border border-[#1e2638] p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <GitBranch className="w-4 h-4 text-[#a855f7]" />
                  <span>
                    Түүхэн Баатруудын Амьдралын Үе Шат ба Эрин Үеийн Дэвшил ({PERSON_MULTI_ERA_CHAINS.length} Түүхэн Хүн • B → A → S → SS)
                  </span>
                </h3>
                <p className="text-xs text-[#94a3b8] mt-0.5">
                  Тоглогч нэг түүхэн баатрын залуу үе, цэргийн жанжин үе, эзэнт гүрний оргил үеийн картуудыг цуглуулж хөгжүүлэх боломжтой. Харин тулааны 6v6 багт нэг <code className="text-[#fbbf24]">PERSON_HC###</code> бүлгээс зөвхөн 1 картыг сонгож гаргана.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
              {PERSON_MULTI_ERA_CHAINS.map((chain) => (
                <div
                  key={chain.uniquePersonGroupId}
                  className="rounded-xl bg-[#111623] border border-[#232b3e] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-[#1e2638] pb-2.5">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={chain.portraitUrl}
                        alt={chain.baseHeroNameMn}
                        className="w-10 h-12 rounded-lg object-cover object-top border border-[#f59e0b]/50"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">
                            {chain.baseHeroNameMn}
                          </span>
                          <span className="text-xs text-[#94a3b8]">({chain.baseHeroNameEn})</span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono">
                          <span className="text-[#fbbf24]">{chain.uniquePersonGroupId}</span>
                          <span className="text-[#64748b]">•</span>
                          <span className="text-[#93c5fd]">{chain.factionNameMn}</span>
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#0b0e14] border border-[#232b3e] text-xs font-mono text-[#34d399]">
                      {chain.cardsInChain.length} Карт (Эрин/Үе)
                    </span>
                  </div>

                  {/* Progression Cards Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {chain.cardsInChain.map((card, idx) => (
                      <div
                        key={card.canonicalHcId}
                        className={`rounded-lg p-2.5 border flex flex-col justify-between relative ${
                          card.isEraVariant
                            ? 'bg-[#0b0e14] border-[#f59e0b]/40'
                            : 'bg-[#141c2e] border-[#38bdf8]/50'
                        }`}
                      >
                        <div className="space-y-1.5">
                          <div className="relative aspect-[2/3] w-full rounded-md overflow-hidden border border-[#232b3e] bg-[#090c12]">
                            <img
                              src={card.portraitUrl}
                              alt={card.nameMn}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                            <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 font-mono text-[10px] font-bold text-[#fbbf24]">
                              {card.canonicalHcId}
                            </div>
                            <span
                              className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${RARITY_BADGE_STYLES[card.rarity]}`}
                            >
                              {card.rarity}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-white leading-snug pt-0.5">
                            {card.nameMn}
                          </div>
                          <div className="text-[10px] font-mono text-[#38bdf8]">
                            {card.isEraVariant ? `Шинэ Эрин: ${card.lifeStage}` : '★ Суурь Каноник (180)'}
                          </div>
                          <div className="text-[10px] text-[#94a3b8] line-clamp-2">
                            {card.historicalPeriod}
                          </div>
                        </div>

                        <div className="mt-2 pt-1.5 border-t border-[#1e2638] space-y-1">
                          <div className="text-[10px] font-mono text-[#cbd5e1]">
                            HP {card.hp} • ATK {card.atk} • DEF {card.def} • SPD {card.spd}
                          </div>
                          <div className="text-[10px] text-[#34d399] truncate">
                            Ult: {card.ultimateNameMn}
                          </div>
                        </div>

                        {idx < chain.cardsInChain.length - 1 && (
                          <div className="hidden sm:flex absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-[#f59e0b] text-[#090d16] items-center justify-center shadow">
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: 6v6 SQUAD DUPLICATE-PERSON RULE SIMULATOR */}
        {activeTab === 'squad_validator_6v6' && (
          <div className="p-5 space-y-5">
            <div className="rounded-xl bg-[#121724] border border-[#1e2638] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#10b981]" />
                  <span>
                    6v6 Тулааны Багийн «PERSON_HC###» Давхардал Шалгагч (Duplicate Person Policy Simulator)
                  </span>
                </h3>
                <span className="px-2.5 py-0.5 rounded bg-[#ef4444]/15 text-[#fca5a5] border border-[#ef4444]/40 font-mono text-xs">
                  same_person_multi_form_team_allowed: false
                </span>
              </div>
              <p className="text-xs text-[#94a3b8]">
                Дүрэм: <strong>«A 6-card battle squad may contain at most 1 card per unique_person_group_id.»</strong> Доорх туршилтын товчнууд дээр дарж ижил түүхэн хүний өөр эрин үеийн картыг (жишээ нь <strong>Чингис хаан HC001</strong> багт байхад <strong>Залуу Тэмүжин HC181</strong>-ийг) нэмж шалгана уу.
              </p>

              {squadConflictAlert && (
                <div
                  className={`mt-2 p-3 rounded-lg border text-xs font-medium flex items-start gap-2 ${
                    squadConflictAlert.startsWith('⛔')
                      ? 'bg-[#ef4444]/15 border-[#ef4444]/50 text-[#fca5a5]'
                      : 'bg-[#10b981]/15 border-[#10b981]/50 text-[#6ee7b7]'
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{squadConflictAlert}</span>
                </div>
              )}
            </div>

            {/* Active 6-Card Battle Squad */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {squadSlots.map((slot, i) => (
                <div
                  key={slot.canonicalHcId}
                  className="rounded-xl bg-[#111623] border-2 border-[#10b981]/50 overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[3/2] bg-[#090c12]">
                    <img
                      src={slot.portraitUrl}
                      alt={slot.nameMn}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono font-bold text-[#34d399]">
                      Үүр #{i + 1} • {slot.canonicalHcId}
                    </div>
                    <div
                      className={`absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${RARITY_BADGE_STYLES[slot.rarity]}`}
                    >
                      {slot.rarity}
                    </div>
                  </div>
                  <div className="p-2.5 space-y-1">
                    <div className="text-xs font-bold text-white truncate">{slot.nameMn}</div>
                    <div className="text-[10px] font-mono text-[#fbbf24]">
                      {slot.uniquePersonGroupId}
                    </div>
                    <div className="text-[10px] font-mono text-[#94a3b8]">
                      HP {slot.hp} • ATK {slot.atk} • SPD {slot.spd}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Conflict & Swap Test Matrix */}
            <div className="rounded-xl bg-[#111623] border border-[#1e2638] p-4 space-y-3">
              <div className="text-xs font-bold text-[#f8fafc]">
                Ижил Түүхэн Хүний Олон Эрин Картуудыг Багт Нэмэх / Солих Туршилт:
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {PERSON_MULTI_ERA_CHAINS.slice(0, 9).map((chain) => {
                  const activeInSquad = squadSlots.find(
                    (s) => s.uniquePersonGroupId === chain.uniquePersonGroupId
                  );
                  return (
                    <div
                      key={chain.uniquePersonGroupId}
                      className="rounded-lg bg-[#0b0e14] border border-[#232b3e] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">
                          {chain.baseHeroNameMn} ({chain.uniquePersonGroupId})
                        </span>
                        {activeInSquad ? (
                          <span className="px-2 py-0.5 rounded bg-[#10b981]/20 text-[#34d399] font-mono text-[10px]">
                            Багт: {activeInSquad.canonicalHcId} ({activeInSquad.rarity})
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-[#1e2638] text-[#94a3b8] font-mono text-[10px]">
                            Багт байхгүй
                          </span>
                        )}
                      </div>
                      <div className="space-y-1.5">
                        {chain.cardsInChain.map((c) => (
                          <div
                            key={c.canonicalHcId}
                            className="flex items-center justify-between gap-2 bg-[#121724] px-2.5 py-1.5 rounded border border-[#1e2638]"
                          >
                            <div className="text-[11px] truncate">
                              <span className="font-mono font-bold text-[#fbbf24]">
                                {c.canonicalHcId}
                              </span>{' '}
                              <span className="text-white">{c.nameMn}</span>{' '}
                              <span className="font-mono text-[#93c5fd]">[{c.rarity}]</span>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => handleTryAddCardToSquad(c)}
                                className="px-2 py-0.5 rounded bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-[#fca5a5] border border-[#ef4444]/40 text-[10px] font-semibold cursor-pointer"
                              >
                                + Нэмж Шалгах
                              </button>
                              <button
                                onClick={() => handleReplaceSamePersonInSquad(c)}
                                className="px-2 py-0.5 rounded bg-[#3b82f6]/20 hover:bg-[#3b82f6]/30 text-[#93c5fd] border border-[#3b82f6]/40 text-[10px] font-semibold cursor-pointer"
                              >
                                ⇄ Эрин Солих
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: IMPLEMENTATION GATES, VALIDATION BLOCKERS & UNITY C# / JSON */}
        {activeTab === 'gates_and_unity_export' && (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Implementation Gates */}
              <div className="rounded-xl bg-[#111623] border border-[#232b3e] p-4 space-y-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#fbbf24]" />
                  <span>Implementation Gates (Бүтцийн 5 Зөвшөөрлийн Хаалт)</span>
                </h3>
                <div className="space-y-2.5">
                  {HC_ERA_VARIANT_EXPANSION_PATCH_META.implementation_gates.map((gate) => (
                    <div
                      key={gate.gate_id}
                      className="rounded-lg bg-[#0b0e14] border border-[#1e2638] p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-[#fbbf24]">
                          {gate.gate_id}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#f59e0b]/15 text-[#fbbf24] font-mono text-[10px]">
                          required: true
                        </span>
                      </div>
                      <p className="text-xs text-[#cbd5e1]">{gate.description}</p>
                      {gate.affected_cards && (
                        <div className="text-[10px] font-mono text-[#93c5fd]">
                          Хамаарах картууд: {gate.affected_cards.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Validation & Production Merge Blockers */}
              <div className="rounded-xl bg-[#111623] border border-[#232b3e] p-4 space-y-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#ef4444]" />
                  <span>Validation Status &amp; 5 Production Blockers</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-[11px]">
                  <div className="p-2 rounded bg-[#0b0e14] border border-[#10b981]/40 text-[#34d399]">
                    ✓ id_format_valid: true
                  </div>
                  <div className="p-2 rounded bg-[#0b0e14] border border-[#10b981]/40 text-[#34d399]">
                    ✓ no_existing_id_overwritten
                  </div>
                  <div className="p-2 rounded bg-[#0b0e14] border border-[#10b981]/40 text-[#34d399]">
                    ✓ base_ids_in_180_roster
                  </div>
                  <div className="p-2 rounded bg-[#0b0e14] border border-[#10b981]/40 text-[#34d399]">
                    ✓ factions_valid: true
                  </div>
                  <div className="p-2 rounded bg-[#0b0e14] border border-[#10b981]/40 text-[#34d399]">
                    ✓ normalized_stats_applied
                  </div>
                  <div className="p-2 rounded bg-[#0b0e14] border border-[#f59e0b]/40 text-[#fbbf24]">
                    ⏳ prod_merge: pending_gates
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  {HC_ERA_VARIANT_EXPANSION_PATCH_META.validation.blockers.map((blocker, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-[#0b0e14] border border-[#ef4444]/30 p-2.5 text-xs text-[#fca5a5] flex items-start gap-2"
                    >
                      <span className="font-mono font-bold text-[#ef4444]">#{idx + 1}</span>
                      <span>{blocker}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Code Preview: Unity C# 220-Card EraVariantExpansion220Registry.cs */}
            <div className="rounded-xl bg-[#090c12] border border-[#1e2638] overflow-hidden">
              <div className="px-4 py-2.5 bg-[#121724] border-b border-[#1e2638] flex items-center justify-between">
                <span className="font-mono text-xs text-[#fbbf24] font-bold">
                  Assets/_Project/Scripts/Data/EraVariantExpansion220Registry.cs (40 Era Variants + PERSON_HC### Squad Validator)
                </span>
                <button
                  onClick={handleCopyCSharp}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#f59e0b] text-[#090d16] text-xs font-bold cursor-pointer"
                >
                  {copiedCSharp ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCSharp ? 'Хуулагдлаа!' : 'C# Код Хуулах'}</span>
                </button>
              </div>
              <pre className="p-4 text-[11px] font-mono text-[#cbd5e1] overflow-x-auto max-h-80">
                {unityCSharpEraVariantCode}
              </pre>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
