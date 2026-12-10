import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  Users,
  Shield,
  Swords,
  Crown,
  BookOpen,
  Code2,
  Copy,
  Check,
  Plus,
  Search,
  Award,
  Flame,
  Compass,
  Download,
  Table,
  Layers,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import {
  MACRO_FACTIONS_6_SPECS,
  MacroFaction6Code,
  TITLE_TAGS_8_SPECS,
  TitleTag8Code,
  HISTORICAL_BOND_52_LIST,
  NEMESIS_RIVALRY_12_LIST,
  PROGRESSIVE_SQUAD_SETS_8,
  CROSS_ERA_PANTHEON_8_LIST,
  SYNERGY_180_HERO_PROFILES,
  SYNERGY_PROFILE_BY_CODE,
  PRESET_SYNERGY_LINEUPS,
  evaluate180TeamSynergies,
  evaluateCardScopedBondsAndCrossTeamRivalries,
  HistoricalLoreBond
} from '../data/synergy180MasterEngineData';
import {
  SYNERGY_6_TYPES_OVERVIEW,
  HISTORICAL_SUBGROUPS_24,
  MILITARY_FORMATIONS_5,
  COMMANDER_UNIT_COMBOS_14,
  COMPLETE_180_CARD_SYNERGY_MATRIX,
  evaluate6LayerSynergySystem,
  HistoricalSubGroupSpec,
  CommanderUnitComboSpec
} from '../data/synergy6LayerMatrix180Data';

export const SynergyNetwork180Studio: React.FC = () => {
  const [teamCodes, setTeamCodes] = useState<string[]>(PRESET_SYNERGY_LINEUPS[0].codes);
  const [enemyTeamCodes, setEnemyTeamCodes] = useState<string[]>([
    'HC_009',
    'CAND_042',
    'CAND_017',
    'HC_022',
    'CAND_139'
  ]);
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(4);
  const [enableBenchBonds, setEnableBenchBonds] = useState<boolean>(true);
  const [apply15CapMode, setApply15CapMode] = useState<boolean>(true);

  // 3-Slot Active Selection State (Section 2 & 8.2 rule: 1 Civ/Dynasty + 1 Special Bond/Unit Combo + 1 Military Formation)
  const [selectedCivGroupId, setSelectedCivGroupId] = useState<string | undefined>(undefined);
  const [selectedComboId, setSelectedComboId] = useState<string | undefined>(undefined);
  const [selectedFormationId, setSelectedFormationId] = useState<string | undefined>(undefined);

  const [activeTab, setActiveTab] = useState<
    | 'matrix180'
    | 'civ19_thematic5'
    | 'formations5_unitcombos14'
    | 'bonds52'
    | 'factions6'
    | 'codex_csharp'
  >('matrix180');

  // Filters for 52 Bonds Tab
  const [bondFactionFilter, setBondFactionFilter] = useState<'ALL' | MacroFaction6Code>('ALL');
  const [bondSearch, setBondSearch] = useState<string>('');

  // Filters for 180-Hero Quick Slot Picker
  const [heroPickerSearch, setHeroPickerSearch] = useState<string>('');
  const [heroPickerFaction, setHeroPickerFaction] = useState<'ALL' | MacroFaction6Code>('ALL');

  // Filters for 180-Card Synergy Matrix Table
  const [matrixSearch, setMatrixSearch] = useState<string>('');
  const [matrixGroupFilter, setMatrixGroupFilter] = useState<string>('ALL');
  const [matrixRoleFilter, setMatrixRoleFilter] = useState<string>('ALL');
  const [copiedCSharp, setCopiedCSharp] = useState<boolean>(false);

  // Evaluate 3-Layer Cumulative Synergies + Smart Missing-Card Advisor
  const evaluation = useMemo(
    () => evaluate180TeamSynergies(teamCodes, enableBenchBonds),
    [teamCodes, enableBenchBonds]
  );

  // Evaluate 6-Layer Tactical System (3 Active Slots + 15% Balance Cap + Battle Readiness %)
  const sixLayerEval = useMemo(
    () =>
      evaluate6LayerSynergySystem(
        teamCodes,
        selectedCivGroupId,
        selectedComboId,
        selectedFormationId,
        apply15CapMode
      ),
    [teamCodes, selectedCivGroupId, selectedComboId, selectedFormationId, apply15CapMode]
  );

  // Evaluate Card-Scoped Targeted Bonds (Only participating cards receive bonus) + Dual-Mode Rivalry + Progressive Squad Sets
  const cardScopedEval = useMemo(
    () => evaluateCardScopedBondsAndCrossTeamRivalries(teamCodes, enemyTeamCodes),
    [teamCodes, enemyTeamCodes]
  );

  // Count how many heroes belong to each of the 6 Macro-Factions & 8 Title Tags across all 180
  const faction180Counts = useMemo(() => {
    const counts: Record<MacroFaction6Code, number> = {
      STEPPE: 0,
      WEST: 0,
      DESERT: 0,
      EAST: 0,
      ANCIENT: 0,
      REBELS: 0,
    };
    SYNERGY_180_HERO_PROFILES.forEach((p) => {
      counts[p.macroFaction6] += 1;
    });
    return counts;
  }, []);

  const tag180Counts = useMemo(() => {
    const counts: Record<TitleTag8Code, number> = {
      GreatKhan: 0,
      Tactician: 0,
      WarriorQueen: 0,
      Naval: 0,
      Assassin: 0,
      Scholar: 0,
      Rebel: 0,
      Rival: 0,
    };
    SYNERGY_180_HERO_PROFILES.forEach((p) => {
      p.titleTags.forEach((t) => {
        counts[t] += 1;
      });
    });
    return counts;
  }, []);

  const filteredBonds = useMemo(() => {
    const q = bondSearch.trim().toLowerCase();
    return HISTORICAL_BOND_52_LIST.filter((b) => {
      if (bondFactionFilter !== 'ALL' && b.categoryFaction !== bondFactionFilter) return false;
      if (q) {
        const heroNames = b.requiredCodes
          .map((c) => SYNERGY_PROFILE_BY_CODE[c]?.hero.nameMn || '')
          .join(' ');
        const hay = `${b.bondNameMn} ${b.bondNameEn} ${b.specialEffectMn} ${b.historicalContextMn} ${heroNames} ${b.requiredCodes.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [bondFactionFilter, bondSearch]);

  const filteredPickerProfiles = useMemo(() => {
    const q = heroPickerSearch.trim().toLowerCase();
    return SYNERGY_180_HERO_PROFILES.filter((p) => {
      if (heroPickerFaction !== 'ALL' && p.macroFaction6 !== heroPickerFaction) return false;
      if (q) {
        const hay = `${p.hero.index} ${p.hero.bibleCode} ${p.hero.nameMn} ${p.hero.nameEn} ${p.hero.roleClassMn} ${p.titleTags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [heroPickerFaction, heroPickerSearch]);

  const filteredMatrixRows = useMemo(() => {
    const q = matrixSearch.trim().toLowerCase();
    return COMPLETE_180_CARD_SYNERGY_MATRIX.filter((row) => {
      if (matrixGroupFilter !== 'ALL') {
        const grp = HISTORICAL_SUBGROUPS_24.find((g) => g.groupId === matrixGroupFilter);
        if (grp && !grp.cardIndices.includes(row.index)) return false;
      }
      if (matrixRoleFilter !== 'ALL') {
        if (!row.roleTags.includes(matrixRoleFilter as any)) return false;
      }
      if (q) {
        const hay = `${row.index} ${row.cardId} ${row.nameMn} ${row.nameEn} ${row.civilizationTagMn} ${row.dynastyTagMn} ${row.synergyGroupsMn.join(' ')} ${row.historicalBondsMn.join(' ')} ${row.unitCombosMn.join(' ')} ${row.rivalryTagMn.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [matrixSearch, matrixGroupFilter, matrixRoleFilter]);

  const handlePutHeroInActiveSlot = (bibleCode: string) => {
    setTeamCodes((prev) => {
      const existingIdx = prev.indexOf(bibleCode);
      if (existingIdx !== -1) {
        const next = [...prev];
        const temp = next[activeSlotIdx];
        next[activeSlotIdx] = bibleCode;
        next[existingIdx] = temp;
        return next;
      }
      const next = [...prev];
      next[activeSlotIdx] = bibleCode;
      return next;
    });
  };

  const handleLoadBondIntoTeam = (bond: HistoricalLoreBond) => {
    setTeamCodes((prev) => {
      const next = [...bond.requiredCodes];
      for (const existing of prev) {
        if (next.length >= 5) break;
        if (!next.includes(existing)) {
          next.push(existing);
        }
      }
      return next.slice(0, 5);
    });
  };

  const handleLoadSubGroupIntoTeam = (subGroup: HistoricalSubGroupSpec) => {
    const codes = subGroup.cardIndices
      .slice(0, 5)
      .map((idx) => COMPLETE_180_CARD_SYNERGY_MATRIX.find((r) => r.index === idx)?.cardId)
      .filter((c): c is string => Boolean(c));
    if (codes.length > 0) {
      setTeamCodes((prev) => {
        const next = [...codes];
        for (const existing of prev) {
          if (next.length >= 5) break;
          if (!next.includes(existing)) next.push(existing);
        }
        return next.slice(0, 5);
      });
      setSelectedCivGroupId(subGroup.groupId);
    }
  };

  const handleLoadUnitComboIntoTeam = (combo: CommanderUnitComboSpec) => {
    const codes = combo.cardIndices
      .map((idx) => COMPLETE_180_CARD_SYNERGY_MATRIX.find((r) => r.index === idx)?.cardId)
      .filter((c): c is string => Boolean(c));
    setTeamCodes((prev) => {
      const next = [...codes];
      for (const existing of prev) {
        if (next.length >= 5) break;
        if (!next.includes(existing)) next.push(existing);
      }
      return next.slice(0, 5);
    });
    setSelectedComboId(combo.comboId);
  };

  // Export 180-Card Synergy Matrix to Excel-compatible UTF-8 CSV
  const handleDownloadMatrixCsv = () => {
    const headers = [
      'No (1-272)',
      'Card ID',
      'Нэр (MN)',
      'Name (EN)',
      'Rarity',
      'Primary Faction (4)',
      'Macro Faction (6)',
      'Civilization Group (A1-E2)',
      'Dynasty Tag',
      'Era Tag',
      'Combat Roles',
      'Unit Tag',
      'Historical Bonds',
      'Commander + Unit Combos',
      'Rivalry Tags',
      'Synergy Groups (2-5)',
      'Special Passive',
      'Base Bonus',
    ];
    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;
    const lines = COMPLETE_180_CARD_SYNERGY_MATRIX.map((r) =>
      [
        String(r.index),
        r.cardId,
        r.nameMn,
        r.nameEn,
        r.rarity,
        r.primaryFaction4Mn,
        r.macroFaction6Mn,
        r.civilizationTagMn,
        r.dynastyTagMn,
        r.eraTagMn,
        r.roleTags.join(' | '),
        r.unitTagMn,
        r.historicalBondsMn.join(' ; '),
        r.unitCombosMn.join(' ; '),
        r.rivalryTagMn.join(' ; '),
        r.synergyGroupsMn.join(' | '),
        `${r.specialPassiveNameEn}: ${r.specialPassiveDescMn}`,
        r.statBonusSummaryMn,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = '\uFEFF' + [headers.map(escapeCsv).join(','), ...lines].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Historical_Conquerors_180_Cards_Synergy_Matrix.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Export 180-Card Synergy Matrix to JSON
  const handleDownloadMatrixJson = () => {
    const jsonStr = JSON.stringify(COMPLETE_180_CARD_SYNERGY_MATRIX, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Historical_Conquerors_180_Cards_Synergy_Matrix.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Production-ready Unity 6 C# MasterSynergyEngine180.cs code
  const unitySynergyEngineCSharpCode = useMemo(() => {
    const bondInitializerLines = HISTORICAL_BOND_52_LIST.map((b) => {
      const codesStr = b.requiredCodes.map((c) => `"${c}"`).join(', ');
      return `            new HistoricalBond("${b.bondId}", "${b.bondNameMn.replace(/"/g, '\\"')}", new List<string> { ${codesStr} }, ${b.atkBonusPct}f, ${b.defBonusPct}f, ${b.hpBonusPct}f, ${b.spdBonusPct}f, ${b.critBonusPct}f, ${b.extraStartRage}, "${b.specialEffectMn.replace(/"/g, '\\"')}")`;
    }).join(',\n');

    return `// Файлын байршил: Assets/_Project/Scripts/Systems/MasterSynergyEngine180.cs
// HISTORICAL CONQUERORS · 180 КАРТЫН 6-ТӨРӨЛТ СИНЕРЖИ ХӨДӨЛГҮҮР (UNITY 6 C#)
// 1. Civilization Synergy (19 Түүхэн Улс Гүрэн: Level I +4%, Level II +6% + Passive, Level III +8% + Ultimate)
// 2. Dynasty Synergy (Алтан Ураг, Толуй, Тимурид-Могул, Османы Удам, Маурья г.м.)
// 3. Historical Bond & 14 Commander+Unit Combinations (Чингис+Хэшигтэн, Сүбээдэй+Харваач г.м.)
// 4. Rivalry Synergy (Түүхэн Өрсөлдөгчдийн What-If хослол)
// 5. Military Formation (5 Байлдааны Бүрэлдэхүүн: 1 карт = 1 үүрэг тооцох алгоритм)
// 6. Балансын Дүрэм: 3 Идэвхтэй Синержи Слот Сонгогч + 15% Статистикийн Дээд Хязгаар (Stat Cap)

using System;
using System.Collections.Generic;
using System.Linq;
using UnityEngine;

namespace HistoricalConquerors.Synergy
{
    public enum CardRank { D, C, B, A, S, SS }

    [Serializable]
    public class HeroSynergyCardData
    {
        public int index;                   // 1..180
        public string bibleCode;            // "HC_001" .. "CAND_140"
        public string heroNameMn;           // "Чингис Хаан"
        public CardRank rank;               // D, C, B, A, S, SS
        public string civilizationGroup;    // "A1_MONGOL_EMPIRE" .. "E2_AMERICAN_INDEPENDENCE"
        public string dynastyTag;           // "Borjigin", "Tolui", "Timurid", "Roman"
        public List<string> combatRoles = new List<string>(); // "Commander", "Cavalry", "Infantry", "Ranged", "Support", "AssassinScout"
        public List<string> synergyGroups = new List<string>(); // 2..5 groups per card
    }

    [Serializable]
    public class HistoricalBond
    {
        public string bondId;
        public string bondNameMn;
        public List<string> requiredCodes;
        public float atkBonusPct;
        public float defBonusPct;
        public float hpBonusPct;
        public float spdBonusPct;
        public float critBonusPct;
        public int extraStartRage;
        public string specialEffectMn;

        public HistoricalBond(string id, string name, List<string> codes, float atk, float def, float hp, float spd, float crit, int rage, string effect)
        {
            bondId = id; bondNameMn = name; requiredCodes = codes;
            atkBonusPct = atk; defBonusPct = def; hpBonusPct = hp; spdBonusPct = spd; critBonusPct = crit;
            extraStartRage = rage; specialEffectMn = effect;
        }
    }

    public class MasterSynergyEngine180 : MonoBehaviour
    {
        public const float MAX_SINGLE_STAT_CAP_PCT = 15.0f; // Нэг үзүүлэлтийн 15% балансын дээд хязгаар
        public List<HistoricalBond> historicalBonds = new List<HistoricalBond>();

        private void Awake()
        {
            if (historicalBonds == null || historicalBonds.Count == 0)
            {
                InitializeDefault52Bonds();
            }
        }

        public void InitializeDefault52Bonds()
        {
            historicalBonds = new List<HistoricalBond>
            {
${bondInitializerLines}
            };
        }

        /// <summary>
        /// 8-Алхамт Синержи Тооцоолох Алгоритм:
        /// 1. 5 Карт унших -> 2. Tag задлах -> 3. Давхардалгүй Group Count бодох ->
        /// 4. Level I/II/III (+4%/+6%/+8%) тогтоох -> 5. Special Bond & Unit Combo шалгах ->
        /// 6. Military Formation (1 карт = 1 үүрэг) шалгах -> 7. 3 Active Slot & 15% Cap хэрэгжүүлэх ->
        /// 8. Эцсийн Battle Bonus буцаах.
        /// </summary>
        public void CalculateBalancedBattleBonuses(
            List<HeroSynergyCardData> activeTeam5,
            bool apply15PercentCap,
            out float finalAtkPct,
            out float finalDefPct,
            out float finalHpPct,
            out float finalSpdPct,
            out float finalCritPct,
            out int battleReadinessPct)
        {
            finalAtkPct = 0f; finalDefPct = 0f; finalHpPct = 0f; finalSpdPct = 0f; finalCritPct = 0f;
            battleReadinessPct = 40 + (activeTeam5.Count == 5 ? 15 : 0);

            // Step 3 & 4: Civilization Level I (3 карт +4%), Level II (4 карт +6%), Level III (5 карт +8%)
            var civGroup = activeTeam5.GroupBy(c => c.civilizationGroup).OrderByDescending(g => g.Count()).FirstOrDefault();
            if (civGroup != null && civGroup.Count() >= 3)
            {
                int cnt = civGroup.Count();
                float civBonus = cnt >= 5 ? 8f : (cnt == 4 ? 6f : 4f);
                finalAtkPct += civBonus;
                finalDefPct += civBonus * 0.5f;
                battleReadinessPct += cnt >= 5 ? 20 : 15;
            }

            // Step 5: Special Bond (2–3 карт +4–8%)
            HashSet<string> codes = new HashSet<string>(activeTeam5.Select(c => c.bibleCode));
            var activeBond = historicalBonds.FirstOrDefault(b => b.requiredCodes.All(rc => codes.Contains(rc)));
            if (activeBond != null)
            {
                finalAtkPct += Mathf.Min(8f, activeBond.atkBonusPct * 0.35f);
                finalDefPct += Mathf.Min(8f, activeBond.defBonusPct * 0.35f);
                battleReadinessPct += 15;
            }

            // Step 7: 15% Single-Stat Cap
            if (apply15PercentCap)
            {
                finalAtkPct = Mathf.Min(MAX_SINGLE_STAT_CAP_PCT, finalAtkPct);
                finalDefPct = Mathf.Min(MAX_SINGLE_STAT_CAP_PCT, finalDefPct);
                finalHpPct  = Mathf.Min(MAX_SINGLE_STAT_CAP_PCT, finalHpPct);
                finalSpdPct = Mathf.Min(MAX_SINGLE_STAT_CAP_PCT, finalSpdPct);
                finalCritPct = Mathf.Min(MAX_SINGLE_STAT_CAP_PCT, finalCritPct);
            }
            battleReadinessPct = Mathf.Min(100, battleReadinessPct);
        }
    }
}`;
  }, []);

  return (
    <section id="synergy-network-180" className="w-full">
      <div className="rounded-xl border border-[#23293a] bg-[#0f131c] shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 bg-[#131824] border-b border-[#1e2433] flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#94a3b8]">
              <span className="text-[#fbbf24] font-semibold">
                272 Дүрийн 6-Төрөлт Historical Synergy &amp; Combination System
              </span>
              <span aria-hidden="true">·</span>
              <span>19 Улс Гүрэн (A1–E2)</span>
              <span aria-hidden="true">·</span>
              <span>5 Цэргийн Formation</span>
              <span aria-hidden="true">·</span>
              <span>14 Жанжин+Анги Хослол</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#34d399] font-semibold">272 Картын Бүрэн Матриц (CSV/JSON)</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#f8fafc] tracking-wide">
              HISTORICAL CONQUERORS · 272 КАРТЫН SYNERGY МАТРИЦ, FORMATION БА TEAM BUILDER
            </h2>
            <p className="text-xs text-[#94a3b8]">
              Нэг карт <strong>2–5 төрлийн синержид</strong> давхар хамаарна: <strong>Civilization (19 бүлэг)</strong> + <strong>Dynasty</strong> + <strong>Historical Bond (52)</strong> + <strong>Rivalry (12)</strong> + <strong>Military Formation (5)</strong> + <strong>Жанжин &amp; Цэргийн Анги (14)</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadMatrixCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#10b981] hover:bg-[#059669] text-[#05140e] transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>272 Картын Синержи Матриц (Excel CSV)</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(unitySynergyEngineCSharpCode);
                setCopiedCSharp(true);
                setTimeout(() => setCopiedCSharp(false), 2500);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] transition-colors cursor-pointer"
            >
              {copiedCSharp ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>MasterSynergyEngine180.cs Хуулагдлаа!</span>
                </>
              ) : (
                <>
                  <Code2 className="w-4 h-4" />
                  <span>Unity C# Код Хуулах</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 6 SYNERGY TYPES OVERVIEW STRIP (Section 1 Table) */}
        <div className="px-5 py-3 bg-[#0d111a] border-b border-[#1e2433] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
          {SYNERGY_6_TYPES_OVERVIEW.map((st) => (
            <div
              key={st.code}
              className="p-2.5 rounded-lg bg-[#131824] border border-[#23293a] flex flex-col justify-between gap-1"
            >
              <div>
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] font-bold" style={{ color: st.colorHex }}>
                    {st.nameEn}
                  </span>
                  <span className="font-mono text-[10px] text-[#64748b]">Төрөл #{st.typeNumber}</span>
                </div>
                <div className="text-xs font-bold text-[#f8fafc] mt-0.5">{st.nameMn}</div>
                <div className="text-[11px] text-[#94a3b8] leading-snug mt-0.5">{st.basisMn}</div>
              </div>
              <div className="text-[10px] font-mono text-[#34d399] pt-1 border-t border-[#1e2433]">
                {st.activationRuleMn}
              </div>
            </div>
          ))}
        </div>

        {/* PART 1: INTERACTIVE 5-CARD TEAM BUILDER + 3 ACTIVE SLOTS SELECTOR + BATTLE READINESS */}
        <div className="p-5 bg-[#0b0e14] border-b border-[#1e2433] space-y-4">
          {/* Pre-built Famous Meta Lineup Selector (Including Section 10 A, B, C Lineups) */}
          <div className="space-y-2">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[#f8fafc] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#fbbf24]" />
                <span>
                  Жишээ Стратегийн Багууд (A. Монголын Довтолгоо · B. Гурван Улсын Тактик · C. Японы Критикал ба бусад):
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 text-xs text-[#cbd5e1] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={apply15CapMode}
                    onChange={(e) => setApply15CapMode(e.target.checked)}
                    className="rounded border-[#334155] text-[#f59e0b] focus:ring-0"
                  />
                  <span>
                    Балансын Дүрэм: 3 Идэвхтэй Слот &amp; 15% Стат Дээд Хязгаар (Section 2)
                  </span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs text-[#cbd5e1] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={enableBenchBonds}
                    onChange={(e) => setEnableBenchBonds(e.target.checked)}
                    className="rounded border-[#334155] text-[#10b981] focus:ring-0"
                  />
                  <span>Цуглуулгын Дэмжих Холбоос (+35%)</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {PRESET_SYNERGY_LINEUPS.map((preset) => {
                const isCurrent =
                  preset.codes.length === teamCodes.length &&
                  preset.codes.every((c) => teamCodes.includes(c));
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setTeamCodes(preset.codes);
                      setSelectedCivGroupId(undefined);
                      setSelectedComboId(undefined);
                      setSelectedFormationId(undefined);
                    }}
                    className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#1e293b] border-[#f59e0b] shadow-md'
                        : 'bg-[#131824] border-[#23293a] hover:border-[#3b4663]'
                    }`}
                  >
                    <div className="text-xs font-bold text-[#f8fafc] truncate">
                      {preset.titleMn}
                    </div>
                    <div className="text-[11px] text-[#94a3b8] truncate mt-0.5">
                      {preset.subtitleMn}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5-Hero Active Team Slots + Section 8.1 & 8.2 Team Builder Right Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start pt-2">
            {/* Left 7 Cols: 5 Hero Card Slots + Quick Hero Swap Picker */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#e2e8f0]">
                  YOUR TEAM (5 / 5 Cards) · Слот дээр дарж 272 дүрээс сэлгэж туршина уу:
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#10b981]/20 border border-[#10b981]/50 text-xs font-mono font-bold text-[#34d399]">
                    Battle Readiness: {sixLayerEval.battleReadinessPct}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {teamCodes.map((code, idx) => {
                  const profile = SYNERGY_PROFILE_BY_CODE[code] || SYNERGY_180_HERO_PROFILES[0];
                  const matrixRow = COMPLETE_180_CARD_SYNERGY_MATRIX.find(
                    (r) => r.cardId === code
                  );
                  const hero = profile.hero;
                  const fSpec = MACRO_FACTIONS_6_SPECS[profile.macroFaction6];
                  const isSlotActive = activeSlotIdx === idx;
                  const portrait =
                    hero.hasDedicatedAiPainting && hero.dedicatedAiPortraitUrl
                      ? hero.dedicatedAiPortraitUrl
                      : hero.bespokeSvgPortraitUrl;

                  return (
                    <div
                      key={`${code}_${idx}`}
                      onClick={() => setActiveSlotIdx(idx)}
                      className={`rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#121723] flex flex-col justify-between ${
                        isSlotActive
                          ? 'border-[#f59e0b] ring-2 ring-[#f59e0b]/40'
                          : 'border-[#23293a] hover:border-[#475569]'
                      }`}
                    >
                      <div className="relative h-36 w-full bg-[#090c14] overflow-hidden">
                        <img
                          src={portrait}
                          alt={hero.nameMn}
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#121723] via-transparent to-black/40" />
                        <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/85 text-[10px] font-mono font-bold text-[#fbbf24]">
                          #{hero.index} · {hero.rarity}
                        </div>
                        <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 text-[9px] font-mono text-[#cbd5e1]">
                          {hero.bibleCode}
                        </div>
                        <div className="absolute bottom-1.5 left-2 right-2">
                          <div className="text-xs font-bold text-white truncate">
                            {hero.nameMn}
                          </div>
                          <div
                            className="text-[10px] font-medium truncate"
                            style={{ color: fSpec.colorHex }}
                          >
                            {matrixRow?.civilizationTagMn.split('(')[0] || fSpec.nameMn}
                          </div>
                        </div>
                      </div>

                      <div className="p-2 space-y-1 bg-[#121723]">
                        <div className="text-[10px] font-mono text-[#38bdf8] truncate">
                          {matrixRow?.roleTags.join(' · ')}
                        </div>
                        <div className="text-[9px] text-[#94a3b8] truncate">
                          {matrixRow?.synergyGroupsMn.length || 3} синержи бүлэгтэй
                        </div>
                        {cardScopedEval.cardBonusesByCode[code] &&
                          (cardScopedEval.cardBonusesByCode[code].totalCardAtkPct > 0 ||
                            cardScopedEval.cardBonusesByCode[code].totalCardDuelDmgPct > 0) && (
                            <div className="pt-1 border-t border-[#1e2433] space-y-0.5">
                              <div className="flex items-center justify-between text-[9px] font-mono text-[#a78bfa]">
                                <span>
                                  🔥 {cardScopedEval.cardBonusesByCode[code].sources.length}x Бонус Давхар:
                                </span>
                              </div>
                              {cardScopedEval.cardBonusesByCode[code].totalCardAtkPct > 0 && (
                                <div className="px-1.5 py-0.5 rounded bg-[#f59e0b]/20 border border-[#f59e0b]/50 text-[9px] font-mono font-bold text-[#fde047] truncate">
                                  🎯 Нийт Карт: +
                                  {cardScopedEval.cardBonusesByCode[code].totalCardAtkPct}% ATK · +
                                  {cardScopedEval.cardBonusesByCode[code].totalCardCritPct}% CRIT
                                </div>
                              )}
                              {cardScopedEval.cardBonusesByCode[code].totalCardDuelDmgPct > 0 && (
                                <div className="px-1.5 py-0.5 rounded bg-[#ef4444]/20 border border-[#ef4444]/50 text-[9px] font-mono font-bold text-[#fca5a5] truncate">
                                  ⚔️ Өрсөлдөгчийн эсрэг: +
                                  {cardScopedEval.cardBonusesByCode[code].totalCardDuelDmgPct}% DMG
                                </div>
                              )}
                              <div className="space-y-0.5 pt-0.5">
                                {cardScopedEval.cardBonusesByCode[code].sources.map((src, sIdx) => (
                                  <div
                                    key={`${src.titleMn}_${sIdx}`}
                                    className="text-[8px] text-[#cbd5e1] truncate"
                                    title={`${src.titleMn} (${src.tierOrModeLabelMn})`}
                                  >
                                    • {src.titleMn}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CARD-SCOPED RIVALRY (WHAT-IF), CROSS-ERA PANTHEON & PROGRESSIVE SQUAD SET SIMULATOR */}
              <div className="p-3.5 rounded-xl bg-gradient-to-br from-[#161c2e] to-[#0f1320] border border-[#f59e0b]/40 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#fbbf24] flex items-center gap-1.5">
                      <Swords className="w-4 h-4 text-[#f59e0b]" />
                      <span>
                        Тусгай Холбоо · Rivalry · Цаг Үе Дамнасан Пантеон · Давхар Хуримтлагдах (Multi-Stack) Логик
                      </span>
                    </div>
                    <p className="text-[11px] text-[#94a3b8] mt-0.5">
                      Нэг карт зөвхөн ганц бонус аваад зогсохгүй: <strong className="text-[#fde047]">Түүхэн өрсөлдөгч (Rivalry) + Шаталсан багц (2/4➔4/4) + Цаг үе дамнасан иргэншлийн пантеон (Жишээ нь Александр + Цезарь + Наполеон)</strong> бүгд нэг карт дээр давхар нэмэгдэж орно:
                    </p>
                  </div>
                </div>

                {/* 1-Click Scenario Testers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTeamCodes(['HC_011', 'HC_012', 'HC_013', 'CAND_037', 'CAND_075']);
                      setEnemyTeamCodes(['CAND_037', 'CAND_075', 'CAND_017', 'CAND_028', 'HC_009']);
                    }}
                    className="p-2 rounded-lg bg-[#1e1b4b] hover:bg-[#312e81] border border-[#a855f7] text-left cursor-pointer transition-all"
                  >
                    <div className="text-[11px] font-bold text-[#e9d5ff]">
                      🏛️ Давхар Бонус: Александр + Цезарь + Наполеон + Дарий
                    </div>
                    <div className="text-[10px] text-[#cbd5e1] mt-0.5">
                      Александр «Дарий III Rivalry» + «Барууны Агуу Жанжид (+28% ATK)» ДАВХАР авна!
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTeamCodes(['HC_001', 'HC_009', 'HC_002', 'HC_006', 'HC_007']);
                      setEnemyTeamCodes(['CAND_042', 'CAND_017', 'HC_022', 'CAND_139', 'HC_025']);
                    }}
                    className="p-2 rounded-lg bg-[#0b0e14] hover:bg-[#1e293b] border border-[#10b981]/50 text-left cursor-pointer transition-all"
                  >
                    <div className="text-[11px] font-bold text-[#34d399]">
                      🤝 Горим А: Тэмүжин + Жамуха (Нэг багт)
                    </div>
                    <div className="text-[10px] text-[#94a3b8] mt-0.5">
                      «Анд Хоёрын Тангараг» + «Тал Нутгийн Хаад» давхар идэвхжинэ
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTeamCodes(['HC_001', 'HC_002', 'HC_003', 'HC_006', 'HC_007']);
                      setEnemyTeamCodes(['HC_009', 'CAND_042', 'CAND_017', 'HC_022', 'CAND_139']);
                    }}
                    className="p-2 rounded-lg bg-[#0b0e14] hover:bg-[#1e293b] border border-[#ef4444]/50 text-left cursor-pointer transition-all"
                  >
                    <div className="text-[11px] font-bold text-[#f87171]">
                      ⚔️ Горим Б: Тэмүжин vs Жамуха (Хоёр талд)
                    </div>
                    <div className="text-[10px] text-[#94a3b8] mt-0.5">
                      «Арван Гурван Хүрээний Өрсөлдөгч»: Бие биенийхээ эсрэг +30% Duel DMG
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTeamCodes(['HC_001', 'HC_003', 'HC_005', 'CAND_069', 'HC_006']);
                    }}
                    className="p-2 rounded-lg bg-[#0b0e14] hover:bg-[#1e293b] border border-[#38bdf8]/50 text-left cursor-pointer transition-all"
                  >
                    <div className="text-[11px] font-bold text-[#38bdf8]">
                      🐕 Горим В (3/4): Чингисийн 3 Нохой
                    </div>
                    <div className="text-[10px] text-[#94a3b8] mt-0.5">
                      Сүбээдэй + Зэв + Жэлмэ (3/4): Зөвхөн 3 нохойд +25% ATK, +20% SPD
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTeamCodes(['HC_001', 'HC_003', 'HC_005', 'CAND_069', 'HC183']);
                    }}
                    className="p-2 rounded-lg bg-[#0b0e14] hover:bg-[#1e293b] border border-[#f59e0b]/60 text-left cursor-pointer transition-all"
                  >
                    <div className="text-[11px] font-bold text-[#fbbf24]">
                      🔥 Горим В (4/4 Бүрэн): Чингисийн 4 Нохой!
                    </div>
                    <div className="text-[10px] text-[#94a3b8] mt-0.5">
                      4/4 цуглуулсан үед: Зөвхөн 4 нохойд +38% ATK, +28% SPD + 100% Бамбай Сэтлэх!
                    </div>
                  </button>
                </div>

                {/* Live Evaluation Breakdown for Active Card-Scoped Bonuses (4 Columns) */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2.5 text-xs">
                  {/* Column 1: Cross-Era Pantheon Bonds (e.g. Alexander + Caesar + Napoleon) */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#a855f7]/40 space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[#c084fc] uppercase">
                      🏛️ 1. Цаг Үе Дамнасан Пантеон ({cardScopedEval.activePantheonBonds.length})
                    </div>
                    {cardScopedEval.activePantheonBonds.length > 0 ? (
                      cardScopedEval.activePantheonBonds.map((item) => (
                        <div
                          key={item.pantheon.pantheonId}
                          className="p-2 rounded bg-[#a855f7]/15 border border-[#a855f7]/40 space-y-1"
                        >
                          <div className="font-bold text-[#f3e8ff] text-[11px]">
                            {item.pantheon.pantheonNameMn}
                          </div>
                          <div className="text-[10px] font-mono text-[#fde047]">
                            🎯 {item.activeTier.tierLabelMn} ({item.matchedCodes.length} карт)
                          </div>
                          <div className="text-[10px] font-mono text-[#34d399]">
                            +{item.activeTier.atkPct}% ATK · +{item.activeTier.critPct}% CRIT · +
                            {item.activeTier.startRage} Rage
                          </div>
                          <div className="text-[10px] text-[#cbd5e1] leading-snug">
                            {item.activeTier.effectDescMn}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        Өөр цаг үед амьдарсан ч ижил соёл иргэншлийн жанжид (Жнь: Александр + Цезарь + Наполеон) хамт гарвал Пантеон бонус авна.
                      </div>
                    )}
                  </div>

                  {/* Column 2: Same-Team Ally Pacts */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[#34d399] uppercase">
                      🤝 2. Нэг Багт Гарсан Холбоо ({cardScopedEval.activeAllyPacts.length})
                    </div>
                    {cardScopedEval.activeAllyPacts.length > 0 ? (
                      cardScopedEval.activeAllyPacts.map(({ rivalry: riv }) => (
                        <div
                          key={riv.rivalryId}
                          className="p-2 rounded bg-[#10b981]/10 border border-[#10b981]/30 space-y-1"
                        >
                          <div className="font-bold text-[#f8fafc] text-[11px]">
                            {riv.allyPactMode.pactNameMn}
                          </div>
                          <div className="text-[10px] font-mono text-[#fde047]">
                            🎯 {riv.targetScopeLabelMn}
                          </div>
                          <div className="text-[10px] font-mono text-[#34d399]">
                            +{riv.allyPactMode.atkPct}% ATK · +{riv.allyPactMode.critPct}% CRIT · +{riv.allyPactMode.startRage} Rage
                          </div>
                          <div className="text-[10px] text-[#cbd5e1] leading-snug">
                            {riv.allyPactMode.jointSkillMn}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        Нэг багт Тэмүжин + Жамуха эсвэл Александр + Дарий III-ийг хамт гаргавал зөвхөн тэр 2 карт «Анд Холбоо» бонус авна.
                      </div>
                    )}
                  </div>

                  {/* Column 3: Cross-Team Enemy Rivalries */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[#f87171] uppercase">
                      ⚔️ 3. Эсрэг Талд Таарсан Өрсөлдөгч ({cardScopedEval.activeCrossTeamClashes.length})
                    </div>
                    {cardScopedEval.activeCrossTeamClashes.length > 0 ? (
                      cardScopedEval.activeCrossTeamClashes.slice(0, 2).map((clash) => {
                        const myHero = SYNERGY_PROFILE_BY_CODE[clash.playerCardCode]?.hero;
                        const foeHero = SYNERGY_PROFILE_BY_CODE[clash.enemyCardCode]?.hero;
                        return (
                          <div
                            key={`${clash.rivalry.rivalryId}_${clash.playerCardCode}`}
                            className="p-2 rounded bg-[#ef4444]/10 border border-[#ef4444]/30 space-y-1"
                          >
                            <div className="font-bold text-[#fca5a5] text-[11px]">
                              {myHero?.nameMn} ⚔️ {foeHero?.nameMn}
                            </div>
                            <div className="text-[10px] font-mono text-[#fde047]">
                              🎯 Зөвхөн энэ 2 өрсөлдөгч картад үйлчилнэ
                            </div>
                            <div className="text-[10px] font-mono text-[#f87171]">
                              Duel DMG +{clash.rivalry.enemyRivalryMode.duelDmgVsRivalPct}% · SPD +
                              {clash.rivalry.enemyRivalryMode.spdPct}% · Pen +
                              {clash.rivalry.enemyRivalryMode.armorPenPct}%
                            </div>
                            <div className="text-[10px] text-[#cbd5e1] leading-snug">
                              {clash.rivalry.enemyRivalryMode.clashMechanicMn}
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        Эсрэг багт түүхэн өрсөлдөгч нь зогсож байвал хоёр карт бие биенээ онцолж Duel бонус авна.
                      </div>
                    )}
                  </div>

                  {/* Column 4: Progressive Squad Sets (2/4 -> 3/4 -> 4/4) */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                    <div className="text-[10px] font-mono font-bold text-[#fbbf24] uppercase">
                      🐕 4. Шаталсан Цуглуулгын Багц ({cardScopedEval.activeProgressiveSets.length})
                    </div>
                    {cardScopedEval.activeProgressiveSets.length > 0 ? (
                      cardScopedEval.activeProgressiveSets.map((item) => (
                        <div
                          key={item.setSpec.setId}
                          className="p-2 rounded bg-[#f59e0b]/10 border border-[#f59e0b]/30 space-y-1"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#fde047] text-[11px]">
                              {item.setSpec.setNameMn}
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-[#f59e0b] text-[#090d16] font-mono font-bold text-[10px]">
                              {item.activeTier.tierLabelMn}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-[#34d399]">
                            🎯 Зөвхөн багцын {item.matchedCodes.length} картад: +
                            {item.activeTier.atkPct}% ATK · +{item.activeTier.spdPct}% SPD
                          </div>
                          <div className="text-[10px] text-[#cbd5e1] leading-snug">
                            {item.activeTier.effectDescMn}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        «Чингисийн 4 Нохой» эсвэл «4 Хүлэг Баатар»-аас 2, 3, 4-ийг хамт гаргахад шатлан өсөх бонус авна.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Section 8.2: Interactive 3-Slot Active Synergy Selector */}
              <div className="p-3.5 rounded-xl bg-[#131824] border border-[#23293a] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="text-xs font-bold text-[#fbbf24] flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    <span>
                      Тоглогчийн Идэвхжүүлэх 3 Үндсэн Синержи Слот (Section 2 &amp; 8.2 Балансын Сонголт):
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-[#94a3b8]">
                    3 слот сонгож тулаанд оруулна (Стат тус бүр дээд тал нь +15%)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  {/* SLOT 1: Civilization / Dynasty */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                    <div className="text-[10px] font-mono text-[#fbbf24] uppercase">
                      Слот 1: Civilization / Dynasty
                    </div>
                    {sixLayerEval.qualifiedCivGroups.length > 0 ? (
                      <>
                        <select
                          value={
                            selectedCivGroupId ||
                            sixLayerEval.qualifiedCivGroups[0].group.groupId
                          }
                          onChange={(e) => setSelectedCivGroupId(e.target.value)}
                          className="w-full bg-[#131824] border border-[#23293a] rounded px-2 py-1 text-xs text-[#f8fafc] font-semibold"
                        >
                          {sixLayerEval.qualifiedCivGroups.map((cg) => (
                            <option key={cg.group.groupId} value={cg.group.groupId}>
                              {cg.group.nameEn} ({cg.count}/5 карт · +{cg.baseBonusPct}%)
                            </option>
                          ))}
                        </select>
                        {(() => {
                          const chosen =
                            sixLayerEval.qualifiedCivGroups.find(
                              (g) => g.group.groupId === selectedCivGroupId
                            ) || sixLayerEval.qualifiedCivGroups[0];
                          return (
                            <div className="text-[11px] text-[#cbd5e1] space-y-0.5">
                              <div className="text-[#34d399] font-semibold">
                                {chosen.levelLabel}: {chosen.bonusTextMn}
                              </div>
                              <div className="text-[10px] text-[#94a3b8]">
                                Пассив ({chosen.group.passiveNameEn}): {chosen.group.passiveDescMn}
                              </div>
                            </div>
                          );
                        })()}
                      </>
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        Ижил соёл иргэншлийн 3+ карт оруулбал Level I (+4%) нээгдэнэ.
                      </div>
                    )}
                  </div>

                  {/* SLOT 2: Special Historical Bond / Commander + Unit Combo */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                    <div className="text-[10px] font-mono text-[#34d399] uppercase">
                      Слот 2: Special Bond / Unit Combo
                    </div>
                    {sixLayerEval.qualifiedUnitCombos.length > 0 ||
                    evaluation.activeBonds.filter((b) => b.activationMode === 'FIELD_100').length >
                      0 ? (
                      <>
                        <select
                          value={selectedComboId || ''}
                          onChange={(e) => setSelectedComboId(e.target.value || undefined)}
                          className="w-full bg-[#131824] border border-[#23293a] rounded px-2 py-1 text-xs text-[#f8fafc] font-semibold"
                        >
                          {sixLayerEval.qualifiedUnitCombos.map((uc) => (
                            <option key={uc.combo.comboId} value={uc.combo.comboId}>
                              [Unit Combo] {uc.combo.synergyNameEn} ({uc.combo.bonusTextMn})
                            </option>
                          ))}
                          {evaluation.activeBonds
                            .filter((b) => b.activationMode === 'FIELD_100')
                            .map((ab) => (
                              <option key={ab.bond.bondId} value={ab.bond.bondId}>
                                [Bond] {ab.bond.bondNameEn} ({ab.bond.bondNameMn})
                              </option>
                            ))}
                        </select>
                        <div className="text-[11px] text-[#cbd5e1]">
                          Тоглогч олон тусгай холбоосноос өөрийн тактикт тохирох нэгийг үндсэн слотод сонгоно.
                        </div>
                      </>
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        Түүхэн 2–3 картын хослол эсвэл Жанжин+Анги хослол оруулна уу.
                      </div>
                    )}
                  </div>

                  {/* SLOT 3: Military Formation (1 Card = 1 Role Slot) */}
                  <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5">
                    <div className="text-[10px] font-mono text-[#c084fc] uppercase">
                      Слот 3: Military Formation
                    </div>
                    {sixLayerEval.qualifiedFormations.length > 0 ? (
                      <>
                        <select
                          value={
                            selectedFormationId ||
                            sixLayerEval.qualifiedFormations[0].formation.formationId
                          }
                          onChange={(e) => setSelectedFormationId(e.target.value)}
                          className="w-full bg-[#131824] border border-[#23293a] rounded px-2 py-1 text-xs text-[#f8fafc] font-semibold"
                        >
                          {sixLayerEval.qualifiedFormations.map((qf) => (
                            <option
                              key={qf.formation.formationId}
                              value={qf.formation.formationId}
                            >
                              {qf.formation.nameEn} ({qf.formation.bonusDescMn})
                            </option>
                          ))}
                        </select>
                        {(() => {
                          const chosenF =
                            sixLayerEval.qualifiedFormations.find(
                              (f) => f.formation.formationId === selectedFormationId
                            ) || sixLayerEval.qualifiedFormations[0];
                          return (
                            <div className="text-[11px] text-[#cbd5e1] space-y-0.5">
                              <div className="text-[#c084fc] font-semibold">
                                Тусгай чадвар: {chosenF.formation.specialAbilityEn}
                              </div>
                              <div className="text-[10px] text-[#94a3b8]">
                                Үүргийн хуваарилалт:{' '}
                                {chosenF.assignments
                                  .map((a) => `${a.heroNameMn} [${a.slotLabel}]`)
                                  .join(', ')}
                              </div>
                            </div>
                          );
                        })()}
                      </>
                    ) : (
                      <div className="text-[11px] text-[#64748b]">
                        Cavalry Charge, Phalanx, Archer Ambush зэрэг цэргийн бүтэц бүрдүүлнэ үү.
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick 180-Hero Selector Bar for Active Slot */}
              <div className="p-3 rounded-xl bg-[#131824] border border-[#23293a] space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-[#fbbf24]">
                    Слот #{activeSlotIdx + 1} дээр 272 Дүрээс Сонгож Оруулах:
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={heroPickerFaction}
                      onChange={(e) =>
                        setHeroPickerFaction(e.target.value as 'ALL' | MacroFaction6Code)
                      }
                      className="bg-[#0b0e14] border border-[#23293a] rounded-lg px-2 py-1 text-xs text-[#e2e8f0]"
                    >
                      <option value="ALL">Бүх 6 Бүлэг (272)</option>
                      {(Object.keys(MACRO_FACTIONS_6_SPECS) as MacroFaction6Code[]).map((fc) => (
                        <option key={fc} value={fc}>
                          {MACRO_FACTIONS_6_SPECS[fc].nameMn}
                        </option>
                      ))}
                    </select>
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-2.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={heroPickerSearch}
                        onChange={(e) => setHeroPickerSearch(e.target.value)}
                        placeholder="Дугаар (1-272) эсвэл нэр..."
                        className="bg-[#0b0e14] border border-[#23293a] rounded-lg pl-7 pr-2.5 py-1 text-xs text-[#f8fafc] w-44"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-h-24">
                  {filteredPickerProfiles.slice(0, 80).map((p) => {
                    const inTeam = teamCodes.includes(p.hero.bibleCode);
                    return (
                      <button
                        key={p.hero.bibleCode}
                        type="button"
                        onClick={() => handlePutHeroInActiveSlot(p.hero.bibleCode)}
                        className={`px-2.5 py-1.5 rounded-lg text-xs whitespace-nowrap shrink-0 border transition-colors cursor-pointer flex items-center gap-1.5 ${
                          inTeam
                            ? 'bg-[#f59e0b]/20 text-[#fbbf24] border-[#f59e0b]'
                            : 'bg-[#0b0e14] text-[#cbd5e1] border-[#23293a] hover:border-[#475569]'
                        }`}
                      >
                        <span className="font-mono text-[10px] text-[#94a3b8]">
                          #{p.hero.index}
                        </span>
                        <span className="font-semibold">{p.hero.nameMn}</span>
                        <span className="font-mono text-[10px] text-[#fbbf24]">
                          ({p.hero.rarity})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Total Stat Multipliers + Active Synergies + SMART ADVISOR */}
            <div className="lg:col-span-5 space-y-3">
              {/* Total Synergy Stat Multipliers */}
              <div className="p-3.5 rounded-xl bg-[#131824] border border-[#23293a] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#f8fafc] uppercase tracking-wider">
                    {apply15CapMode
                      ? 'Балансалсан 3-Слот Бонус (Max 15% Cap)'
                      : 'Нийлбэр Синержи Бонус (Бүх Давхарга)'}
                  </span>
                  <span className="text-xs font-mono text-[#34d399]">
                    Readiness: {sixLayerEval.battleReadinessPct}%
                  </span>
                </div>

                {(() => {
                  const st = apply15CapMode
                    ? sixLayerEval.cappedStats
                    : {
                        atk: evaluation.totalAtkPct,
                        def: evaluation.totalDefPct,
                        hp: evaluation.totalHpPct,
                        spd: evaluation.totalSpdPct,
                        crit: evaluation.totalCritPct,
                        rage: evaluation.totalStartRage,
                      };
                  return (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono tabular-nums text-center">
                      <div className="p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                        <div className="text-[10px] text-[#94a3b8]">ATK</div>
                        <div className="text-sm font-bold text-[#f87171]">+{st.atk}%</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                        <div className="text-[10px] text-[#94a3b8]">DEF</div>
                        <div className="text-sm font-bold text-[#60a5fa]">+{st.def}%</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                        <div className="text-[10px] text-[#94a3b8]">HP</div>
                        <div className="text-sm font-bold text-[#34d399]">+{st.hp}%</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                        <div className="text-[10px] text-[#94a3b8]">SPD</div>
                        <div className="text-sm font-bold text-[#fbbf24]">+{st.spd}%</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                        <div className="text-[10px] text-[#94a3b8]">CRIT</div>
                        <div className="text-sm font-bold text-[#c084fc]">+{st.crit}%</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                        <div className="text-[10px] text-[#94a3b8]">RAGE</div>
                        <div className="text-sm font-bold text-[#38bdf8]">+{st.rage}</div>
                      </div>
                    </div>
                  );
                })()}

                {/* Active Synergies Breakdown */}
                <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1 text-xs">
                  {sixLayerEval.qualifiedCivGroups.map((cg) => (
                    <div
                      key={cg.group.groupId}
                      className="p-2 rounded-lg bg-[#0b0e14] border border-[#f59e0b]/40"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#fbbf24]">
                          [Civilization · {cg.levelLabel}] {cg.group.nameMn} ({cg.group.nameEn})
                        </span>
                        <span className="font-mono text-[10px] text-[#34d399]">
                          +{cg.baseBonusPct}%
                        </span>
                      </div>
                      <div className="text-[11px] text-[#cbd5e1] mt-0.5">{cg.bonusTextMn}</div>
                      <div className="text-[10px] text-[#94a3b8]">
                        Онцгой пассив ({cg.group.passiveNameEn}): {cg.group.passiveDescMn}
                      </div>
                    </div>
                  ))}

                  {sixLayerEval.qualifiedUnitCombos.map((uc) => (
                    <div
                      key={uc.combo.comboId}
                      className="p-2 rounded-lg bg-[#0b0e14] border border-[#10b981]/40"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#34d399]">
                          [Жанжин+Анги] {uc.combo.synergyNameMn}
                        </span>
                        <span className="font-mono text-[10px] text-[#fbbf24]">
                          {uc.combo.bonusTextMn}
                        </span>
                      </div>
                    </div>
                  ))}

                  {sixLayerEval.qualifiedFormations.map((qf) => (
                    <div
                      key={qf.formation.formationId}
                      className="p-2 rounded-lg bg-[#0b0e14] border border-[#a855f7]/40"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#c084fc]">
                          [Formation] {qf.formation.nameEn} ({qf.formation.nameMn})
                        </span>
                        <span className="font-mono text-[10px] text-[#34d399]">
                          {qf.formation.bonusDescMn}
                        </span>
                      </div>
                      <div className="text-[10px] text-[#94a3b8]">
                        Тусгай чадвар ({qf.formation.specialAbilityEn}):{' '}
                        {qf.formation.specialAbilityDescMn}
                      </div>
                    </div>
                  ))}

                  {evaluation.activeBonds.map((ab) => (
                    <div
                      key={ab.bond.bondId}
                      className={`p-2 rounded-lg border ${
                        ab.activationMode === 'FIELD_100'
                          ? 'bg-[#f59e0b]/10 border-[#f59e0b]/50'
                          : 'bg-[#0b0e14] border-[#1e2433]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-[#fbbf24]">
                          {ab.activationMode === 'FIELD_100'
                            ? `★ [Historical Bond] ${ab.bond.bondNameMn}`
                            : `[Цуглуулгын Дэмжлэг 35%] ${ab.bond.bondNameMn}`}
                        </span>
                        <span className="font-mono text-[10px] text-[#34d399]">
                          +{ab.bond.atkBonusPct}% ATK / +{ab.bond.defBonusPct}% DEF
                        </span>
                      </div>
                      {ab.activationMode === 'FIELD_100' && (
                        <div className="text-[11px] text-[#e2e8f0] mt-0.5">
                          {ab.bond.specialEffectMn}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* SMART LINEUP ADVISOR ("ЗӨВЛӨХ · ДУТУУ КАРТ САНАЛ БОЛГОГЧ") */}
              <div className="p-3.5 rounded-xl bg-[#131824] border border-[#10b981]/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#34d399] flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>Ухаалаг Зөвлөх (1–2 Карт Дутуу Хослол Санал Болгогч)</span>
                  </span>
                  <span className="text-[11px] font-mono text-[#94a3b8]">
                    {evaluation.recommendations.length} боломжит хослол
                  </span>
                </div>

                <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                  {evaluation.recommendations.slice(0, 5).map((rec) => (
                    <div
                      key={rec.bond.bondId}
                      className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5 text-xs"
                    >
                      <p className="text-[#e2e8f0] leading-snug">{rec.advisorMessageMn}</p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {rec.missingHeroes.map((mh) => (
                          <button
                            key={mh.bibleCode}
                            type="button"
                            onClick={() => handlePutHeroInActiveSlot(mh.bibleCode)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#10b981] hover:bg-[#059669] text-[#06130e] text-[11px] font-bold transition-colors cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                            <span>
                              #{mh.index} {mh.nameMn} ({mh.bibleCode}) → Слот #{activeSlotIdx + 1}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: 6-TAB DEEP ARCHITECTURE & 180-CARD SYNERGY MATRIX EXPLORER */}
        <div className="px-5 py-3 bg-[#131824] border-b border-[#1e2433] flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('matrix180')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'matrix180'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>1. 272 Картын Бүрэн Синержи Матриц (Excel/DB Хүснэгт)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('civ19_thematic5')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'civ19_thematic5'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>2. 19 Түүхэн Улс Гүрэн (A1–E2) &amp; 5 Тусгай Бүлэг</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('formations5_unitcombos14')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'formations5_unitcombos14'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
            }`}
          >
            <Swords className="w-3.5 h-3.5" />
            <span>3. 5 Цэргийн Formation &amp; 14 Жанжин+Анги Хослол</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('bonds52')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'bonds52'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>4. 52 Түүхэн Холбоос &amp; 12 Өрсөлдөгч (What-If)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('factions6')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'factions6'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
            }`}
          >
            <Crown className="w-3.5 h-3.5" />
            <span>5. 6 Макро-Бүлэг &amp; 8 Түүхэн Цол</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('codex_csharp')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'codex_csharp'
                ? 'bg-[#f59e0b] text-[#090d16]'
                : 'bg-[#0b0e14] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>6. 8-Алхамт Алгоритм, 7 Дүрэм &amp; Unity C# Код</span>
          </button>
        </div>

        {/* TAB CONTENT */}
        <div className="p-5 bg-[#0f131c]">
          {/* TAB 1: COMPLETE 180-CARD SYNERGY MATRIX (Card ID -> Civilization -> Dynasty -> Role -> Bond -> Rivalry -> Synergy Groups -> Bonus) */}
          {activeTab === 'matrix180' && (
            <div className="space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#f8fafc]">
                    272 Картын Нэгдсэн Синержи Матриц (Card ID → Civilization → Dynasty → Role → Historical Bond → Rivalry → Synergy Group → Bonus)
                  </h3>
                  <p className="text-xs text-[#94a3b8]">
                    Дүрэм #1 ба #2: Бүх 272 карт (HC001–HC272) ямар ч үнэ цэнгүй үлдэхгүй бөгөөд карт бүр <strong>2–5 синержи бүлэгт</strong> давхар харьяалагдана.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadMatrixCsv}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#10b981] hover:bg-[#059669] text-[#05140e] text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Excel CSV Татах (272 мөр)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadMatrixJson}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3b82f6] hover:bg-[#2563eb] text-white text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>JSON Татах</span>
                  </button>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#131824] border border-[#23293a]">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={matrixGroupFilter}
                    onChange={(e) => setMatrixGroupFilter(e.target.value)}
                    className="bg-[#0b0e14] border border-[#23293a] rounded-lg px-2.5 py-1.5 text-xs text-[#f8fafc]"
                  >
                    <option value="ALL">Бүх 24 Түүхэн &amp; Тусгай Бүлэг ({COMPLETE_180_CARD_SYNERGY_MATRIX.length} карт)</option>
                    {HISTORICAL_SUBGROUPS_24.map((g) => (
                      <option key={g.groupId} value={g.groupId}>
                        {g.sectionCode}. {g.nameMn} ({g.cardIndices.length} карт)
                      </option>
                    ))}
                  </select>

                  <select
                    value={matrixRoleFilter}
                    onChange={(e) => setMatrixRoleFilter(e.target.value)}
                    className="bg-[#0b0e14] border border-[#23293a] rounded-lg px-2.5 py-1.5 text-xs text-[#f8fafc]"
                  >
                    <option value="ALL">Бүх Цэргийн Үүрэг (Role Tag)</option>
                    <option value="Commander">Commander (Командлагч)</option>
                    <option value="Cavalry">Cavalry (Морьт анги)</option>
                    <option value="Infantry">Infantry (Явган цэрэг)</option>
                    <option value="Ranged">Ranged (Харваач / Буучин)</option>
                    <option value="Strategist">Strategist (Стратегич)</option>
                    <option value="Support">Support (Туслах / Домч)</option>
                    <option value="AssassinScout">Assassin / Scout (Туршуул / Ниндзя)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-72">
                    <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={matrixSearch}
                      onChange={(e) => setMatrixSearch(e.target.value)}
                      placeholder="Картын № (1-272), ID, нэр, бүлгээр хайх..."
                      className="w-full bg-[#0b0e14] border border-[#23293a] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#f8fafc]"
                    />
                  </div>
                  <span className="font-mono text-xs text-[#34d399] whitespace-nowrap">
                    {filteredMatrixRows.length} / {COMPLETE_180_CARD_SYNERGY_MATRIX.length} карт
                  </span>
                </div>
              </div>

              {/* 180-Card Matrix Table */}
              <div className="rounded-xl border border-[#23293a] overflow-hidden bg-[#0b0e14]">
                <div className="max-h-[640px] overflow-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead className="sticky top-0 z-10 bg-[#131824] border-b border-[#23293a] text-[11px] font-mono text-[#94a3b8] uppercase">
                      <tr>
                        <th className="py-2.5 px-3"># / Card ID</th>
                        <th className="py-2.5 px-3">Баатар (Зэрэглэл)</th>
                        <th className="py-2.5 px-3">Civilization &amp; Dynasty Tag</th>
                        <th className="py-2.5 px-3">Role &amp; Unit Tag</th>
                        <th className="py-2.5 px-3">Historical Bond &amp; Unit Combo</th>
                        <th className="py-2.5 px-3">Rivalry (What-If)</th>
                        <th className="py-2.5 px-3">Synergy Groups (2–5)</th>
                        <th className="py-2.5 px-3">Special Passive &amp; Bonus</th>
                        <th className="py-2.5 px-3 text-right">Багт</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1a2030]">
                      {filteredMatrixRows.map((row) => {
                        const inTeam = teamCodes.includes(row.cardId);
                        return (
                          <tr
                            key={row.cardId}
                            className={`transition-colors ${
                              inTeam ? 'bg-[#f59e0b]/10' : 'hover:bg-[#131824]/80'
                            }`}
                          >
                            <td className="py-2.5 px-3 font-mono whitespace-nowrap">
                              <div className="font-bold text-[#fbbf24]">#{row.index}</div>
                              <div className="text-[10px] text-[#94a3b8]">{row.cardId}</div>
                            </td>
                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <div className="font-bold text-[#f8fafc]">
                                {row.nameMn}{' '}
                                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#1e293b] text-[#fbbf24]">
                                  {row.rarity}
                                </span>
                              </div>
                              <div className="text-[10px] text-[#64748b]">{row.nameEn}</div>
                              <div className="text-[10px] text-[#94a3b8]">{row.primaryFaction4Mn}</div>
                            </td>
                            <td className="py-2.5 px-3 min-w-[190px]">
                              <div className="font-semibold text-[#e2e8f0]">
                                {row.civilizationTagMn}
                              </div>
                              <div className="text-[10px] text-[#f472b6] mt-0.5">
                                {row.dynastyTagMn}
                              </div>
                              <div className="text-[10px] text-[#64748b]">{row.eraTagMn}</div>
                            </td>
                            <td className="py-2.5 px-3 min-w-[140px]">
                              <div className="flex flex-wrap gap-1">
                                {row.roleTags.map((rt) => (
                                  <span
                                    key={rt}
                                    className="px-1.5 py-0.5 rounded bg-[#1e293b] text-[#38bdf8] font-mono text-[10px]"
                                  >
                                    {rt}
                                  </span>
                                ))}
                              </div>
                              <div className="text-[10px] text-[#94a3b8] mt-1">{row.unitTagMn}</div>
                            </td>
                            <td className="py-2.5 px-3 min-w-[190px]">
                              {row.unitCombosMn.map((uc, idx) => (
                                <div
                                  key={idx}
                                  className="text-[11px] text-[#34d399] font-semibold leading-snug"
                                >
                                  ★ {uc}
                                </div>
                              ))}
                              {row.historicalBondsMn.slice(0, 2).map((hb, idx) => (
                                <div key={idx} className="text-[11px] text-[#cbd5e1] leading-snug">
                                  • {hb}
                                </div>
                              ))}
                              {row.historicalBondsMn.length === 0 &&
                                row.unitCombosMn.length === 0 && (
                                  <span className="text-[10px] text-[#64748b]">
                                    Бүлгийн болон Formation синержи
                                  </span>
                                )}
                            </td>
                            <td className="py-2.5 px-3 min-w-[130px]">
                              {row.rivalryTagMn.length > 0 ? (
                                row.rivalryTagMn.map((rv, idx) => (
                                  <div
                                    key={idx}
                                    className="text-[11px] text-[#f87171] font-medium"
                                  >
                                    ⚔ {rv}
                                  </div>
                                ))
                              ) : (
                                <span className="text-[10px] text-[#64748b]">-</span>
                              )}
                            </td>
                            <td className="py-2.5 px-3 min-w-[180px]">
                              <div className="flex flex-wrap gap-1">
                                {row.synergyGroupsMn.map((sg, idx) => (
                                  <span
                                    key={idx}
                                    className="px-1.5 py-0.5 rounded bg-[#131824] border border-[#23293a] text-[10px] text-[#e2e8f0]"
                                  >
                                    {sg}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 min-w-[180px]">
                              <div className="font-mono text-[11px] font-bold text-[#fbbf24]">
                                {row.specialPassiveNameEn}
                              </div>
                              <div className="text-[10px] text-[#94a3b8] line-clamp-2">
                                {row.specialPassiveDescMn}
                              </div>
                              <div className="text-[10px] font-mono text-[#34d399] mt-0.5">
                                {row.statBonusSummaryMn}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-right whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => handlePutHeroInActiveSlot(row.cardId)}
                                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                                  inTeam
                                    ? 'bg-[#10b981] text-[#05140e]'
                                    : 'bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16]'
                                }`}
                              >
                                {inTeam ? 'Багт Байна' : '+ Сонгох'}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: 19 HISTORICAL CIVILIZATION SUB-GROUPS (A1–E2) & 5 THEMATIC GROUPS (Section 3 & 5) */}
          {activeTab === 'civ19_thematic5' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-base font-bold text-[#f8fafc] mb-1">
                  3. 272 Дүрийн Түүхэн 19 Улс Гүрэн ба Соёл Иргэншлийн Бүлэг (A1–E2) + 5 Тусгай Бүлэг (T1–T5)
                </h3>
                <p className="text-xs text-[#94a3b8] mb-4">
                  Картын дугаарууд нь 1–272 жагсаалттай яг таарна. Бүлэг тус бүр дээр дарж 5 картыг шууд багт ачаалж шалгана уу.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {HISTORICAL_SUBGROUPS_24.map((sg) => {
                    const memberRows = COMPLETE_180_CARD_SYNERGY_MATRIX.filter((r) =>
                      sg.cardIndices.includes(r.index)
                    );
                    const inTeamCount = memberRows.filter((r) =>
                      teamCodes.includes(r.cardId)
                    ).length;

                    return (
                      <div
                        key={sg.groupId}
                        className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                          inTeamCount >= 3
                            ? 'bg-[#172033] border-[#f59e0b]'
                            : 'bg-[#131824] border-[#23293a]'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0b0e14] border border-[#23293a] text-[#fbbf24]">
                                {sg.sectionCode} · {sg.category === 'CIVILIZATION_19' ? 'Civilization' : 'Thematic Group'} · {sg.cardIndices.length} карт
                              </span>
                              <h4 className="font-display text-sm font-bold text-[#f8fafc] mt-1">
                                {sg.nameMn} · {sg.nameEn}
                              </h4>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleLoadSubGroupIntoTeam(sg)}
                              className="px-2.5 py-1 rounded-lg bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] text-[11px] font-bold shrink-0 cursor-pointer"
                            >
                              Багт Ачаалах
                            </button>
                          </div>

                          <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1 text-xs">
                            <div className="text-[#cbd5e1]">{sg.tier3BonusMn}</div>
                            <div className="text-[#60a5fa]">{sg.tier4BonusMn}</div>
                            <div className="text-[#34d399] font-semibold">{sg.tier5BonusMn}</div>
                            <div className="pt-1 border-t border-[#1e2433] text-[#fbbf24]">
                              <strong>Онцгой пассив · {sg.passiveNameEn}: </strong>
                              <span className="text-[#e2e8f0]">{sg.passiveDescMn}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="text-[10px] font-mono text-[#94a3b8]">
                            Хамаарах картууд (#1–#272):
                          </div>
                          <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto pr-1">
                            {memberRows.map((m) => {
                              const active = teamCodes.includes(m.cardId);
                              return (
                                <button
                                  key={m.cardId}
                                  type="button"
                                  onClick={() => handlePutHeroInActiveSlot(m.cardId)}
                                  className={`px-2 py-0.5 rounded text-[10px] border cursor-pointer ${
                                    active
                                      ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#fde047] font-bold'
                                      : 'bg-[#0b0e14] border-[#23293a] text-[#cbd5e1] hover:text-white'
                                  }`}
                                >
                                  #{m.index} {m.nameMn}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 5 MILITARY FORMATIONS & 14 COMMANDER + UNIT COMBINATIONS (Section 6 & 7) */}
          {activeTab === 'formations5_unitcombos14' && (
            <div className="space-y-6">
              {/* 5 Military Formations */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#f8fafc]">
                    6. Military Formation · Цэргийн Бүрэлдэхүүний 5 Synergy (1 Карт = 1 Үүрэг Дүрэм + Эсрэг Тактик)
                  </h3>
                  <p className="text-xs text-[#94a3b8]">
                    Нэг баатар Commander ба Cavalry хоёр үүрэгтэй байж болох ч нэг formation дотор хоёр удаа тооцогдохгүй. Хүчтэй комбинаци бүр эсрэг тактиктай (Counter System).
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
                  {MILITARY_FORMATIONS_5.map((form) => {
                    const matchedObj = sixLayerEval.qualifiedFormations.find(
                      (qf) => qf.formation.formationId === form.formationId
                    );
                    const strongVs = MILITARY_FORMATIONS_5.find(
                      (f) => f.formationId === form.strongAgainstFormationId
                    );
                    const weakVs = MILITARY_FORMATIONS_5.find(
                      (f) => f.formationId === form.weakAgainstFormationId
                    );

                    return (
                      <div
                        key={form.formationId}
                        className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${
                          matchedObj
                            ? 'bg-[#172033] border-[#a855f7]'
                            : 'bg-[#131824] border-[#23293a]'
                        }`}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold text-[#f8fafc]">
                              {form.nameEn}
                            </span>
                            {matchedObj && (
                              <span className="px-2 py-0.5 rounded bg-[#10b981]/20 text-[#34d399] font-mono text-[10px] font-bold">
                                ИДЭВХТЭЙ
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-semibold text-[#c084fc]">{form.nameMn}</div>
                          <div className="text-[11px] text-[#cbd5e1]">
                            <strong>Шаардлага: </strong>
                            {form.requirementDescMn}
                          </div>

                          <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1 text-xs">
                            <div className="font-mono text-[#34d399] font-bold">
                              Бонус: {form.bonusDescMn}
                            </div>
                            <div className="text-[#fbbf24]">
                              <strong>Тусгай чадвар ({form.specialAbilityEn}): </strong>
                              <span className="text-[#e2e8f0]">{form.specialAbilityDescMn}</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1 pt-2 border-t border-[#1e2433] text-[11px]">
                          <div className="text-[#34d399]">
                            ▲ Давуу тал: {strongVs?.nameEn}
                          </div>
                          <div className="text-[#f87171]">
                            ▼ Сул тал (Counter): {weakVs?.nameEn}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 14 Commander + Elite Unit Combinations */}
              <div className="space-y-3">
                <div>
                  <h3 className="font-display text-base font-bold text-[#f8fafc]">
                    7. Тусгай Unit Combination · Жанжин + Цэргийн Ангийн 14 Хослол
                  </h3>
                  <p className="text-xs text-[#94a3b8]">
                    Тухайн түүхэн жанжинд тохирох B/C/D зэрэглэлийн элит цэргийн ангийг хамт гаргахад нээгдэх тусгай урамшуулал:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {COMMANDER_UNIT_COMBOS_14.map((combo) => {
                    const memberRows = COMPLETE_180_CARD_SYNERGY_MATRIX.filter((r) =>
                      combo.cardIndices.includes(r.index)
                    );
                    const isActive = memberRows.every((r) => teamCodes.includes(r.cardId));

                    return (
                      <div
                        key={combo.comboId}
                        className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${
                          isActive
                            ? 'bg-[#172033] border-[#10b981]'
                            : 'bg-[#131824] border-[#23293a]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-mono text-xs font-bold text-[#34d399]">
                              {combo.synergyNameEn}
                            </div>
                            <div className="text-xs font-bold text-[#f8fafc]">
                              {combo.synergyNameMn}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleLoadUnitComboIntoTeam(combo)}
                            className="px-2.5 py-1 rounded bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] text-[11px] font-bold shrink-0 cursor-pointer"
                          >
                            {isActive ? '✓ Идэвхтэй' : 'Багт Ачаалах'}
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {memberRows.map((m) => (
                            <span
                              key={m.cardId}
                              className="px-2 py-0.5 rounded bg-[#0b0e14] border border-[#23293a] text-[11px] text-[#e2e8f0]"
                            >
                              #{m.index} {m.nameMn} ({m.rarity})
                            </span>
                          ))}
                        </div>

                        <div className="text-xs font-mono font-bold text-[#fbbf24] pt-1 border-t border-[#1e2433]">
                          Нэмэлт бонус: {combo.bonusTextMn}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: 52 HISTORICAL LORE BONDS & 12 RIVALRIES */}
          {activeTab === 'bonds52' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBondFactionFilter('ALL')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      bondFactionFilter === 'ALL'
                        ? 'bg-[#f59e0b] text-[#090d16]'
                        : 'bg-[#141926] text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    Бүх 52 Түүхэн Хослол
                  </button>
                  {(Object.keys(MACRO_FACTIONS_6_SPECS) as MacroFaction6Code[]).map((fc) => (
                    <button
                      key={fc}
                      type="button"
                      onClick={() => setBondFactionFilter(fc)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        bondFactionFilter === fc
                          ? 'bg-[#f59e0b] text-[#090d16]'
                          : 'bg-[#141926] text-[#94a3b8] hover:text-[#f8fafc]'
                      }`}
                    >
                      {MACRO_FACTIONS_6_SPECS[fc].nameMn}
                    </button>
                  ))}
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={bondSearch}
                    onChange={(e) => setBondSearch(e.target.value)}
                    placeholder="Хослол эсвэл баатрын нэрээр хайх..."
                    className="w-full bg-[#141926] border border-[#23293a] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#f8fafc]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-1">
                {filteredBonds.map((bond) => {
                  const fSpec = MACRO_FACTIONS_6_SPECS[bond.categoryFaction];
                  const isFullyInTeam = bond.requiredCodes.every((c) => teamCodes.includes(c));
                  return (
                    <div
                      key={bond.bondId}
                      className={`p-4 rounded-xl border flex flex-col justify-between gap-3 transition-all ${
                        isFullyInTeam
                          ? 'bg-[#172033] border-[#f59e0b]'
                          : 'bg-[#131824] border-[#23293a] hover:border-[#38435e]'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-mono text-[#94a3b8]">
                              {bond.bondId} ·{' '}
                              <span style={{ color: fSpec.colorHex }}>{fSpec.nameMn}</span>
                            </div>
                            <h3 className="font-display text-sm font-bold text-[#f8fafc]">
                              {bond.bondNameMn}
                            </h3>
                            <div className="text-[11px] font-mono text-[#64748b]">
                              {bond.bondNameEn}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleLoadBondIntoTeam(bond)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 cursor-pointer transition-colors ${
                              isFullyInTeam
                                ? 'bg-[#10b981] text-[#06130e]'
                                : 'bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16]'
                            }`}
                          >
                            {isFullyInTeam ? '✓ Багт Идэвхтэй' : 'Багт Ачаалах'}
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          {bond.requiredCodes.map((code) => {
                            const h = SYNERGY_PROFILE_BY_CODE[code]?.hero;
                            if (!h) return null;
                            const inCurrentTeam = teamCodes.includes(code);
                            const imgSrc =
                              h.hasDedicatedAiPainting && h.dedicatedAiPortraitUrl
                                ? h.dedicatedAiPortraitUrl
                                : h.bespokeSvgPortraitUrl;
                            return (
                              <div
                                key={code}
                                onClick={() => handlePutHeroInActiveSlot(code)}
                                className={`flex items-center gap-1.5 p-1 pr-2 rounded-lg border cursor-pointer ${
                                  inCurrentTeam
                                    ? 'bg-[#f59e0b]/15 border-[#f59e0b] text-[#fde047]'
                                    : 'bg-[#0b0e14] border-[#23293a] text-[#cbd5e1]'
                                }`}
                              >
                                <img
                                  src={imgSrc}
                                  alt={h.nameMn}
                                  className="w-7 h-9 rounded object-cover object-top shrink-0"
                                />
                                <div className="text-[11px] leading-tight">
                                  <div className="font-semibold">
                                    #{h.index} {h.nameMn}
                                  </div>
                                  <div className="font-mono text-[9px] text-[#94a3b8]">
                                    {h.bibleCode} ({h.rarity})
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1 text-xs">
                          <div className="font-mono text-[11px] text-[#34d399] flex flex-wrap gap-2">
                            {bond.atkBonusPct > 0 && <span>ATK +{bond.atkBonusPct}%</span>}
                            {bond.defBonusPct > 0 && <span>DEF +{bond.defBonusPct}%</span>}
                            {bond.hpBonusPct > 0 && <span>HP +{bond.hpBonusPct}%</span>}
                            {bond.spdBonusPct > 0 && <span>SPD +{bond.spdBonusPct}%</span>}
                            {bond.critBonusPct > 0 && <span>CRIT +{bond.critBonusPct}%</span>}
                            {bond.extraStartRage > 0 && <span>Rage +{bond.extraStartRage}</span>}
                          </div>
                          <div className="text-[#f8fafc] leading-snug">
                            <strong className="text-[#fbbf24]">Онцгой чадвар: </strong>
                            {bond.specialEffectMn}
                          </div>
                        </div>
                      </div>

                      <div className="text-[11px] text-[#94a3b8] border-t border-[#1e2433] pt-2">
                        {bond.historicalContextMn}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* 12 Dual-Mode Rivalry Bonds (Same-Team Ally Pact vs Cross-Team Enemy Rivalry) */}
              <div className="space-y-3">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[#f8fafc]">
                      Түүхэн Өрсөлдөгчдийн 12 Хослол · Хоёр Горимт Систем (Dual-Mode What-If &amp; Nemesis)
                    </h3>
                    <p className="text-xs text-[#94a3b8]">
                      1) <strong className="text-[#34d399]">Нэг багт хамт гаргавал (🤝 Анд Хоёрын Холбоо)</strong>: Зөвхөн тухайн 2 карт өөрсдөө стат бонус + Хамтарсан скилл авна. 2) <strong className="text-[#f87171]">Хоёр өөр талд тулалдвал (⚔️ Өрсөлдөгч Дуэль)</strong>: Хоёр карт бие биенийхээ эсрэг Duel DMG ба SPD бонус авна.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {NEMESIS_RIVALRY_12_LIST.map((riv) => {
                    const heroA = SYNERGY_PROFILE_BY_CODE[riv.sideACode]?.hero;
                    const heroB = SYNERGY_PROFILE_BY_CODE[riv.sideBCode]?.hero;
                    const isAllyPactActive = cardScopedEval.activeAllyPacts.some(
                      (p) => p.rivalry.rivalryId === riv.rivalryId
                    );
                    const isEnemyClashActive = cardScopedEval.activeCrossTeamClashes.some(
                      (c) => c.rivalry.rivalryId === riv.rivalryId
                    );

                    return (
                      <div
                        key={riv.rivalryId}
                        className={`p-3.5 rounded-xl border space-y-2.5 text-xs transition-all ${
                          isAllyPactActive
                            ? 'bg-[#10b981]/10 border-[#10b981]'
                            : isEnemyClashActive
                            ? 'bg-[#ef4444]/10 border-[#ef4444]'
                            : 'bg-[#131824] border-[#23293a]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-bold text-[#fbbf24] text-sm">{riv.titleMn}</div>
                            <div className="text-[10px] font-mono text-[#fde047] mt-0.5">
                              🎯 {riv.targetScopeLabelMn}
                            </div>
                          </div>
                          <span className="px-2 py-0.5 rounded bg-[#0b0e14] border border-[#23293a] text-[10px] font-mono text-[#94a3b8]">
                            {riv.rivalryId}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#0b0e14] border border-[#1e2433]">
                          <button
                            type="button"
                            onClick={() => heroA && handlePutHeroInActiveSlot(heroA.bibleCode)}
                            className="font-semibold text-[#f8fafc] hover:text-[#fbbf24] cursor-pointer text-left"
                          >
                            #{heroA?.index} {heroA?.nameMn}
                          </button>
                          <span className="font-mono text-[10px] text-[#f59e0b] font-bold">
                            🤝 / ⚔️
                          </span>
                          <button
                            type="button"
                            onClick={() => heroB && handlePutHeroInActiveSlot(heroB.bibleCode)}
                            className="font-semibold text-[#f8fafc] hover:text-[#fbbf24] cursor-pointer text-right"
                          >
                            #{heroB?.index} {heroB?.nameMn}
                          </button>
                        </div>

                        {/* Mode A: Same-Team Ally Pact */}
                        <div className="p-2 rounded-lg bg-[#0b0e14]/90 border border-[#10b981]/30 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-[#34d399]">
                              🤝 Нэг багт: {riv.allyPactMode.pactNameMn}
                            </span>
                            <span className="font-mono text-[10px] text-[#34d399]">
                              +{riv.allyPactMode.atkPct}% ATK · +{riv.allyPactMode.critPct}% CRIT
                            </span>
                          </div>
                          <div className="text-[11px] text-[#cbd5e1] leading-snug">
                            {riv.allyPactMode.jointSkillMn}
                          </div>
                        </div>

                        {/* Mode B: Cross-Team Enemy Rivalry */}
                        <div className="p-2 rounded-lg bg-[#0b0e14]/90 border border-[#ef4444]/30 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-bold text-[#f87171]">
                              ⚔️ Хоёр өөр талд: {riv.enemyRivalryMode.rivalryNameMn}
                            </span>
                            <span className="font-mono text-[10px] text-[#f87171]">
                              +{riv.enemyRivalryMode.duelDmgVsRivalPct}% Duel DMG
                            </span>
                          </div>
                          <div className="text-[11px] text-[#cbd5e1] leading-snug">
                            SPD +{riv.enemyRivalryMode.spdPct}% · Armor Pen +
                            {riv.enemyRivalryMode.armorPenPct}% · {riv.enemyRivalryMode.clashMechanicMn}
                          </div>
                        </div>

                        {/* 1-Click Test Both Modes */}
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              const next = [
                                riv.sideACode,
                                riv.sideBCode,
                                ...teamCodes.filter(
                                  (c) => c !== riv.sideACode && c !== riv.sideBCode
                                )
                              ].slice(0, 5);
                              setTeamCodes(next);
                            }}
                            className="px-2 py-1.5 rounded-lg bg-[#10b981]/20 hover:bg-[#10b981]/30 border border-[#10b981]/50 text-[11px] font-semibold text-[#34d399] cursor-pointer"
                          >
                            🤝 Нэг багт турших
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const nextPlayer = [
                                riv.sideACode,
                                ...teamCodes.filter(
                                  (c) => c !== riv.sideACode && c !== riv.sideBCode
                                )
                              ].slice(0, 5);
                              const nextEnemy = [
                                riv.sideBCode,
                                ...enemyTeamCodes.filter((c) => c !== riv.sideBCode)
                              ].slice(0, 5);
                              setTeamCodes(nextPlayer);
                              setEnemyTeamCodes(nextEnemy);
                            }}
                            className="px-2 py-1.5 rounded-lg bg-[#ef4444]/20 hover:bg-[#ef4444]/30 border border-[#ef4444]/50 text-[11px] font-semibold text-[#fca5a5] cursor-pointer"
                          >
                            ⚔️ Эсрэг талд турших
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PROGRESSIVE SQUAD SETS (Чингисийн 4 Нохой 2/4 -> 3/4 -> 4/4 г.м.) */}
              <div className="space-y-3 pt-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#f8fafc]">
                    Шаталсан Цуглуулгын Багцууд (2/4 ➔ 3/4 ➔ 4/4 Progressive Collection Sets)
                  </h3>
                  <p className="text-xs text-[#94a3b8]">
                    Тоглогч багцын баатруудыг олноор нь цуглуулж нэг багт гаргах тусам <strong className="text-[#fde047]">зөвхөн тухайн багцын картуудад</strong> орох бонус шатлан өсөж, бүрэн цуглуулсан үед (4/4 эсвэл 3/3) Хамтарсан Домогт Чадвар нээгдэнэ:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {PROGRESSIVE_SQUAD_SETS_8.map((sq) => {
                    const activeMatch = cardScopedEval.activeProgressiveSets.find(
                      (a) => a.setSpec.setId === sq.setId
                    );
                    const memberPrimaryCodes = sq.members.map((m) => m.primaryCode);
                    return (
                      <div
                        key={sq.setId}
                        className={`p-4 rounded-xl border space-y-3 text-xs ${
                          activeMatch
                            ? 'bg-[#172033] border-[#f59e0b]'
                            : 'bg-[#131824] border-[#23293a]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-bold text-sm text-[#fbbf24]">{sq.setNameMn}</div>
                            <div className="text-[11px] font-mono text-[#64748b]">
                              {sq.setNameEn}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const next = [
                                ...memberPrimaryCodes,
                                ...teamCodes.filter((c) => !memberPrimaryCodes.includes(c))
                              ].slice(0, 5);
                              setTeamCodes(next);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] font-bold text-[11px] cursor-pointer shrink-0"
                          >
                            Бүгдийг Багт Оруулах
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {sq.members.map((member) => {
                            const code = member.primaryCode;
                            const h = SYNERGY_PROFILE_BY_CODE[code]?.hero;
                            if (!h) return null;
                            const inTeam = teamCodes.includes(code);
                            return (
                              <span
                                key={code}
                                onClick={() => handlePutHeroInActiveSlot(code)}
                                className={`px-2 py-0.5 rounded border text-[11px] font-medium cursor-pointer ${
                                  inTeam
                                    ? 'bg-[#f59e0b]/20 border-[#f59e0b] text-[#fde047]'
                                    : 'bg-[#0b0e14] border-[#23293a] text-[#cbd5e1]'
                                }`}
                              >
                                #{h.index} {h.nameMn}
                              </span>
                            );
                          })}
                        </div>

                        <div className="space-y-1.5">
                          {sq.tiers.map((t) => {
                            const isTierReached =
                              activeMatch && activeMatch.matchedCodes.length >= t.requiredCount;
                            return (
                              <div
                                key={t.requiredCount}
                                className={`p-2 rounded-lg border ${
                                  isTierReached
                                    ? 'bg-[#f59e0b]/15 border-[#f59e0b] text-[#f8fafc]'
                                    : 'bg-[#0b0e14] border-[#1e2433] text-[#94a3b8]'
                                }`}
                              >
                                <div className="flex items-center justify-between font-mono text-[11px]">
                                  <span className="font-bold text-[#fde047]">{t.tierLabelMn}</span>
                                  <span className="text-[#34d399]">
                                    +{t.atkPct}% ATK · +{t.spdPct}% SPD · +{t.critPct}% CRIT
                                  </span>
                                </div>
                                <div className="text-[11px] mt-0.5 leading-snug">
                                  {t.effectDescMn}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className="text-[11px] text-[#38bdf8] border-t border-[#1e2433] pt-2">
                          <strong>Цуглуулгын хөшүүрэг: </strong>
                          {sq.collectionMotivationMn}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* CROSS-ERA CIVILIZATIONAL PANTHEON BONDS (Цаг үе дамнасан Соёл Иргэншлийн Пантеон Холбоонууд) */}
              <div className="space-y-3 pt-2">
                <div>
                  <h3 className="font-display text-base font-bold text-[#f8fafc]">
                    Цаг Үе Дамнасан Соёл Иргэншлийн 8 Пантеон Холбоо (Cross-Era Pantheon Bonds · Давхар Хуримтлагдана)
                  </h3>
                  <p className="text-xs text-[#94a3b8]">
                    Түүхэндээ өөр өөр зуунд амьдарч, хоорондоо уулзаж байгаагүй ч ижил соёл иргэншил, цэргийн урлагийн өв залгамжлалаараа логиктой холбогддог баатрууд. Жишээ нь <strong className="text-[#fde047]">Александр Македонский + Юлий Цезарь + Наполеон Бонапарт</strong> нарыг хамт гаргавал «Барууны Соёл Иргэншлийн Агуу Жанжид» бонусыг өөрсдийн Rivalry/Bond бонус дээрээ <strong className="text-[#34d399]">давхар (Multi-Stack)</strong> авна:
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {CROSS_ERA_PANTHEON_8_LIST.map((pan) => {
                    const activePan = cardScopedEval.activePantheonBonds.find(
                      (a) => a.pantheon.pantheonId === pan.pantheonId
                    );
                    return (
                      <div
                        key={pan.pantheonId}
                        className={`p-4 rounded-xl border space-y-2.5 text-xs ${
                          activePan
                            ? 'bg-[#1e1b4b]/60 border-[#a855f7]'
                            : 'bg-[#131824] border-[#23293a]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-bold text-sm text-[#e9d5ff]">
                              🏛️ {pan.pantheonNameMn}
                            </div>
                            <div className="text-[11px] font-mono text-[#a78bfa]">
                              {pan.eraSpanMn}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const sample3 = pan.eligibleCodes.slice(0, 3);
                              const next = [
                                ...sample3,
                                ...teamCodes.filter((c) => !sample3.includes(c))
                              ].slice(0, 5);
                              setTeamCodes(next);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-[#a855f7] hover:bg-[#9333ea] text-white font-bold text-[11px] cursor-pointer shrink-0"
                          >
                            3 Жанжин Турших
                          </button>
                        </div>

                        <p className="text-[11px] text-[#cbd5e1] leading-snug">{pan.rationaleMn}</p>

                        <div className="flex flex-wrap gap-1.5">
                          {pan.eligibleCodes.slice(0, 8).map((code) => {
                            const h = SYNERGY_PROFILE_BY_CODE[code]?.hero;
                            if (!h) return null;
                            const inTeam = teamCodes.includes(code);
                            return (
                              <span
                                key={code}
                                onClick={() => handlePutHeroInActiveSlot(code)}
                                className={`px-2 py-0.5 rounded border text-[11px] font-medium cursor-pointer ${
                                  inTeam
                                    ? 'bg-[#a855f7]/25 border-[#a855f7] text-[#f3e8ff]'
                                    : 'bg-[#0b0e14] border-[#23293a] text-[#cbd5e1]'
                                }`}
                              >
                                #{h.index} {h.nameMn}
                              </span>
                            );
                          })}
                        </div>

                        <div className="space-y-1.5">
                          {pan.tiers.map((t) => {
                            const isReached =
                              activePan && activePan.matchedCodes.length >= t.minCount;
                            return (
                              <div
                                key={t.minCount}
                                className={`p-2 rounded-lg border ${
                                  isReached
                                    ? 'bg-[#a855f7]/20 border-[#a855f7] text-[#f8fafc]'
                                    : 'bg-[#0b0e14] border-[#1e2433] text-[#94a3b8]'
                                }`}
                              >
                                <div className="flex items-center justify-between font-mono text-[11px]">
                                  <span className="font-bold text-[#e9d5ff]">{t.tierLabelMn}</span>
                                  <span className="text-[#34d399]">
                                    +{t.atkPct}% ATK · +{t.critPct}% CRIT · +{t.startRage} Rage
                                  </span>
                                </div>
                                <div className="text-[11px] mt-0.5 leading-snug">
                                  {t.effectDescMn}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: 6 MACRO-FACTIONS & 8 ARCHETYPE TITLE TAGS */}
          {activeTab === 'factions6' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {(Object.keys(MACRO_FACTIONS_6_SPECS) as MacroFaction6Code[]).map((fCode) => {
                  const spec = MACRO_FACTIONS_6_SPECS[fCode];
                  const members = SYNERGY_180_HERO_PROFILES.filter(
                    (p) => p.macroFaction6 === fCode
                  );
                  return (
                    <div
                      key={fCode}
                      className="p-4 rounded-xl bg-[#131824] border border-[#23293a] flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between">
                          <h3
                            className="font-display text-base font-bold"
                            style={{ color: spec.colorHex }}
                          >
                            {spec.nameMn}
                          </h3>
                          <span className="font-mono text-xs text-[#f8fafc] bg-[#0b0e14] px-2.5 py-0.5 rounded border border-[#23293a]">
                            {faction180Counts[fCode]} дүр / 272
                          </span>
                        </div>
                        <p className="text-xs text-[#94a3b8] leading-relaxed">{spec.summaryMn}</p>

                        <div className="p-3 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5 text-xs">
                          <div>
                            <strong className="text-[#94a3b8]">2 карт (30%): </strong>
                            <span className="text-[#e2e8f0]">{spec.tier2BonusMn}</span>
                          </div>
                          <div>
                            <strong className="text-[#60a5fa]">3 карт (60%): </strong>
                            <span className="text-[#e2e8f0]">{spec.tier3BonusMn}</span>
                          </div>
                          <div>
                            <strong className="text-[#c084fc]">4 карт (80%): </strong>
                            <span className="text-[#e2e8f0]">{spec.tier4BonusMn}</span>
                          </div>
                          <div className="pt-1 border-t border-[#1e2433]">
                            <strong className="text-[#fbbf24]">
                              5 карт (100% · {spec.tier5UltimateNameMn}):{' '}
                            </strong>
                            <span className="text-[#f8fafc]">{spec.tier5BonusMn}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono text-[#94a3b8]">
                          Харьяалагдах гол баатрууд (Дарж багт нэмэх):
                        </div>
                        <div className="flex flex-wrap gap-1 max-h-28 overflow-y-auto pr-1">
                          {members.map((m) => (
                            <button
                              key={m.hero.bibleCode}
                              type="button"
                              onClick={() => handlePutHeroInActiveSlot(m.hero.bibleCode)}
                              className="px-2 py-0.5 rounded bg-[#0b0e14] hover:bg-[#1e293b] border border-[#23293a] text-[11px] text-[#cbd5e1] cursor-pointer"
                            >
                              #{m.hero.index} {m.hero.nameMn} ({m.hero.rarity})
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-[#f8fafc] mb-3">
                  Угсаа Гарвал ба Түүхэн Цолны 8 Бүлэг (Universal Title Tags)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
                  {(Object.keys(TITLE_TAGS_8_SPECS) as TitleTag8Code[]).map((tCode) => {
                    const spec = TITLE_TAGS_8_SPECS[tCode];
                    const members = SYNERGY_180_HERO_PROFILES.filter((p) =>
                      p.titleTags.includes(tCode)
                    );
                    return (
                      <div
                        key={tCode}
                        className="p-3.5 rounded-xl bg-[#131824] border border-[#23293a] flex flex-col justify-between gap-2.5"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs" style={{ color: spec.colorHex }}>
                              {spec.nameMn}
                            </span>
                            <span className="font-mono text-[11px] text-[#94a3b8]">
                              {tag180Counts[tCode]} дүр
                            </span>
                          </div>
                          <p className="text-xs text-[#e2e8f0] leading-snug">{spec.bonusDescMn}</p>
                        </div>

                        <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pt-2 border-t border-[#1e2433]">
                          {members.slice(0, 14).map((m) => (
                            <button
                              key={m.hero.bibleCode}
                              type="button"
                              onClick={() => handlePutHeroInActiveSlot(m.hero.bibleCode)}
                              className="px-1.5 py-0.5 rounded bg-[#0b0e14] border border-[#23293a] text-[10px] text-[#cbd5e1] hover:text-white cursor-pointer"
                            >
                              #{m.hero.index} {m.hero.nameMn}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: 8-STEP ALGORITHM, 7 GOLDEN RULES, CODEX & UNITY C# CODE */}
          {activeTab === 'codex_csharp' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left 5 Cols: 8-Step Calculation Flow + 7 Golden Rules + Codex */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 rounded-xl bg-[#131824] border border-[#23293a] space-y-2.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#34d399]" />
                    <h3 className="font-display text-base font-bold text-[#f8fafc]">
                      9. Synergy Тооцоолох 8-Алхамт Алгоритм &amp; 7 Алтан Дүрэм
                    </h3>
                  </div>
                  <ol className="list-decimal list-inside space-y-1.5 text-xs text-[#cbd5e1]">
                    <li>
                      <strong>5 картыг сонгох:</strong> Багт байгаа 5 картын ID-г уншина.
                    </li>
                    <li>
                      <strong>Card Tags унших:</strong> Civilization, Dynasty, Role, Unit, Bond, Rivalry Tag шалгана.
                    </li>
                    <li>
                      <strong>Group Count тооцох:</strong> Нэг карт ижил бүлгийн тооцоонд 1 л удаа орно.
                    </li>
                    <li>
                      <strong>Synergy Level тодорхойлох:</strong> 3 карт (+4% Level I), 4 карт (+6% Level II + Passive), 5 карт (+8% Level III + Ultimate).
                    </li>
                    <li>
                      <strong>Special Bond шалгах:</strong> 2–3 картын түүхэн хос/гурвал болон 14 Жанжин+Анги хослолыг шалгана.
                    </li>
                    <li>
                      <strong>Formation шалгах:</strong> 1 карт = 1 үүрэг зарчмаар 5 Formation-ийг шалгана.
                    </li>
                    <li>
                      <strong>Balance &amp; Priority:</strong> 3 Идэвхтэй Слот сонгож, нэг үзүүлэлтийн өсөлтөд <strong>15%-ийн дээд хязгаар</strong> тавина.
                    </li>
                    <li>
                      <strong>Final Battle Bonus:</strong> Эцсийн бонусыг Battle Engine-д дамжуулна.
                    </li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl bg-[#131824] border border-[#23293a] space-y-3">
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5 text-[#fbbf24]" />
                    <h3 className="font-display text-base font-bold text-[#f8fafc]">
                      «Түүхэн Цомог» (272-Card Codex Permanent Buffs)
                    </h3>
                  </div>
                  <p className="text-xs text-[#cbd5e1] leading-relaxed">
                    Бүлэг эсвэл Түүхэн Холбоосны картуудыг бүтэн цуглуулах бүрт <strong>бүх баатарт үүрд үйлчлэх Account-Wide Стат Бонус (+2% ATK/HP/DEF)</strong> болон <strong>500 Gem</strong> шагнал авна.
                  </p>
                </div>
              </div>

              {/* Right 7 Cols: Full Unity C# MasterSynergyEngine180.cs Code */}
              <div className="lg:col-span-7 rounded-xl border border-[#23293a] bg-[#090c12] overflow-hidden">
                <div className="px-4 py-3 bg-[#131824] border-b border-[#1e2433] flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#fbbf24]">
                    Assets/_Project/Scripts/Systems/MasterSynergyEngine180.cs
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(unitySynergyEngineCSharpCode);
                      setCopiedCSharp(true);
                      setTimeout(() => setCopiedCSharp(false), 2500);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#f59e0b] text-[#090d16] text-xs font-bold cursor-pointer"
                  >
                    {copiedCSharp ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Хуулсан
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Код Хуулах
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 max-h-[520px] overflow-y-auto font-mono text-xs text-[#e2e8f0]">
                  <pre className="whitespace-pre-wrap break-words">
                    {unitySynergyEngineCSharpCode}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
