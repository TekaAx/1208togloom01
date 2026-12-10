import React, { useMemo, useState } from 'react';
import {
  Flame,
  Play,
  RotateCcw,
  Search,
  Shield,
  Sparkles,
  Sword,
  Swords,
  Trophy,
  Zap,
  Check,
  Copy,
  ChevronRight,
  Lock,
  Unlock,
  Star,
} from 'lucide-react';
import {
  ALL_272_CHASE_AND_SIGNATURE_WEAPONS,
  CHASE_ROLE_META,
  COMBAT_CHAIN_STATES_6,
  ChaseChainRoleId,
  CombatChainStateId,
  HeroChaseAndWeaponProfile272,
  PRESET_CHASE_SQUAD_COMBOS_4,
} from '../data/chaseComboAndSignatureWeapon272Data';
import { FactionGroupCode, RarityTier } from '../data/heroesMasterDatabase';
import { useLanguage } from '../i18n/LanguageContext';
import {
  localizeChaseAndWeaponProfile,
  COMBAT_STATE_4LANG,
  CHASE_ROLE_4LANG,
} from '../i18n/heroLocalization272';

type StudioTabId = 'chase_combo_sim' | 'signature_weapon_forge' | 'full_272_matrix_code';
type WeaponEnhanceLevel = 0 | 10 | 20 | 30;

const GENERAL_6_GEAR_SLOTS = [
  { slotNumber: 1, titleMn: '1. Үндсэн Зэвсэг', subMn: 'ATK + CRIT %', icon: '⚔️' },
  { slotNumber: 2, titleMn: '2. Толгойн Дуулга', subMn: 'HP + DEF %', icon: '🪖' },
  { slotNumber: 3, titleMn: '3. Цээжний Хуяг', subMn: 'DEF + DMG Reduction', icon: '🛡️' },
  { slotNumber: 4, titleMn: '4. Байлдааны Гутал', subMn: 'SPD + Булталт', icon: '👢' },
  { slotNumber: 5, titleMn: '5. Хүлгийн Эмээл', subMn: 'ATK + Эхний Хурд', icon: '🐎' },
  { slotNumber: 6, titleMn: '6. Хааны Тамга / Бүс', subMn: 'Rage Сэргэлт + Эсэргүүцэл', icon: '📿' },
];

export const ChaseComboAndSignatureWeaponStudio: React.FC = () => {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<StudioTabId>('chase_combo_sim');

  // ============================================================================
  // TAB 1 STATE: CHASE / COMBO CHAIN 6-HIT SIMULATOR
  // ============================================================================
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    PRESET_CHASE_SQUAD_COMBOS_4[0].presetId
  );
  const [squadHcIds, setSquadHcIds] = useState<string[]>([
    ...PRESET_CHASE_SQUAD_COMBOS_4[0].heroHcIds,
  ]);
  const [activeComboStep, setActiveComboStep] = useState<number>(6); // 0..6 (default 6 so full chain is visible right away)
  const [editingSlotIndex, setEditingSlotIndex] = useState<number | null>(null);
  const [slotSearchQuery, setSlotSearchQuery] = useState<string>('');

  // ============================================================================
  // TAB 2 STATE: 7TH SLOT EXCLUSIVE SIGNATURE WEAPON (+10 / +20 / +30) FORGE
  // ============================================================================
  const [selectedWeaponHeroHcId, setSelectedWeaponHeroHcId] = useState<string>('HC261');
  const [weaponLevel, setWeaponLevel] = useState<WeaponEnhanceLevel>(30);
  const [heroStarLevel, setHeroStarLevel] = useState<5 | 6>(6);
  const [synergyActiveInTeam, setSynergyActiveInTeam] = useState<boolean>(true);
  const [weaponSearchQuery, setWeaponSearchQuery] = useState<string>('');
  const [weaponFactionFilter, setWeaponFactionFilter] = useState<FactionGroupCode | 'ALL'>('ALL');
  const [weaponRarityFilter, setWeaponRarityFilter] = useState<RarityTier | 'ALL'>('ALL');

  // ============================================================================
  // TAB 3 STATE: ALL 272 MATRIX & UNITY C# CODE
  // ============================================================================
  const [matrixSearchQuery, setMatrixSearchQuery] = useState<string>('');
  const [matrixRoleFilter, setMatrixRoleFilter] = useState<ChaseChainRoleId | 'ALL'>('ALL');
  const [matrixStateFilter, setMatrixStateFilter] = useState<CombatChainStateId | 'ALL'>('ALL');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const heroMapByHcId = useMemo(() => {
    const map = new Map<string, HeroChaseAndWeaponProfile272>();
    for (const h of ALL_272_CHASE_AND_SIGNATURE_WEAPONS) {
      map.set(h.canonicalHcId, h);
    }
    return map;
  }, []);

  const currentPreset = useMemo(
    () =>
      PRESET_CHASE_SQUAD_COMBOS_4.find((p) => p.presetId === selectedPresetId) ||
      PRESET_CHASE_SQUAD_COMBOS_4[0],
    [selectedPresetId]
  );

  const squadHeroes = useMemo(
    () =>
      squadHcIds.map(
        (id) => heroMapByHcId.get(id) || ALL_272_CHASE_AND_SIGNATURE_WEAPONS[0]
      ),
    [squadHcIds, heroMapByHcId]
  );

  // Build step-by-step 6-hit combo breakdown
  const comboStepsBreakdown = useMemo(() => {
    let runningSuldEnergy = 40; // Base starting Sacred Banner Energy before combo chain
    let prevState: CombatChainStateId = 'KNOCKDOWN';

    return squadHeroes.map((hero, idx) => {
      const stepNumber = idx + 1;
      const incomingState: CombatChainStateId | null =
        idx === 0 ? null : prevState;
      const outgoingState: CombatChainStateId = hero.inflictsState;
      prevState = outgoingState;

      // At 3+ combo hits, Sacred Banner gets +20% instant bonus charge
      const baseStepCharge = 10;
      const combo3BonusCharge = stepNumber === 3 ? 20 : stepNumber > 3 ? 10 : 0;
      runningSuldEnergy = Math.min(100, runningSuldEnergy + baseStepCharge + combo3BonusCharge);

      const stepRoleLabelMn =
        idx === 0
          ? '1️⃣ ЭХЛҮҮЛЭГЧ (Initiator)'
          : idx === 5
          ? '6️⃣ ТӨГСГӨГЧ + ДОМОГТ СҮЛД (Joint Finisher)'
          : `${stepNumber}️⃣ ЗАЛГАГЧ CHASER #${idx} (Ээлж хүлээлгүй Дагавар Цохилт)`;

      const effectiveDamagePct =
        idx === 5
          ? hero.chaseDamagePct + 120 // Joint Sacred Banner Finisher multiplier
          : hero.chaseDamagePct + idx * 15;

      return {
        stepNumber,
        hero,
        stepRoleLabelMn,
        incomingState,
        outgoingState,
        suldEnergyAfterHit: idx === 5 ? 100 : runningSuldEnergy,
        triggeredCombo3Bonus: stepNumber === 3,
        triggeredJointSuldFinisher: stepNumber === 6,
        effectiveDamagePct,
      };
    });
  }, [squadHeroes]);

  const handleSelectPreset = (presetId: string) => {
    const found = PRESET_CHASE_SQUAD_COMBOS_4.find((p) => p.presetId === presetId);
    if (!found) return;
    setSelectedPresetId(presetId);
    setSquadHcIds([...found.heroHcIds]);
    setActiveComboStep(6);
    setEditingSlotIndex(null);
  };

  const handleAdvanceStep = () => {
    setActiveComboStep((prev) => (prev >= 6 ? 1 : prev + 1));
  };

  const handleReplaceSquadHero = (slotIdx: number, newHcId: string) => {
    setSquadHcIds((prev) => {
      const next = [...prev];
      next[slotIdx] = newHcId;
      return next;
    });
    setEditingSlotIndex(null);
  };

  const slotCandidateHeroes = useMemo(() => {
    const q = slotSearchQuery.trim().toLowerCase();
    return ALL_272_CHASE_AND_SIGNATURE_WEAPONS.filter((h) => {
      if (!q) return true;
      const loc = localizeChaseAndWeaponProfile(h, lang);
      return (
        h.canonicalHcId.toLowerCase().includes(q) ||
        h.nameMn.toLowerCase().includes(q) ||
        h.nameEn.toLowerCase().includes(q) ||
        loc.displayName.toLowerCase().includes(q) ||
        h.signatureWeapon.weaponNameMn.toLowerCase().includes(q) ||
        loc.displayWeaponName.toLowerCase().includes(q)
      );
    }).slice(0, 36);
  }, [slotSearchQuery, lang]);

  // Selected hero for Tab 2 Signature Weapon Forge
  const selectedWeaponHero = useMemo(
    () =>
      heroMapByHcId.get(selectedWeaponHeroHcId) ||
      ALL_272_CHASE_AND_SIGNATURE_WEAPONS[0],
    [selectedWeaponHeroHcId, heroMapByHcId]
  );

  const selectedWeaponLoc = useMemo(
    () => localizeChaseAndWeaponProfile(selectedWeaponHero, lang),
    [selectedWeaponHero, lang]
  );

  const filteredWeaponHeroes = useMemo(() => {
    const q = weaponSearchQuery.trim().toLowerCase();
    return ALL_272_CHASE_AND_SIGNATURE_WEAPONS.filter((h) => {
      if (weaponFactionFilter !== 'ALL' && h.factionCode !== weaponFactionFilter) {
        return false;
      }
      if (weaponRarityFilter !== 'ALL' && h.rarity !== weaponRarityFilter) {
        return false;
      }
      if (!q) return true;
      const loc = localizeChaseAndWeaponProfile(h, lang);
      return (
        h.canonicalHcId.toLowerCase().includes(q) ||
        h.nameMn.toLowerCase().includes(q) ||
        h.nameEn.toLowerCase().includes(q) ||
        loc.displayName.toLowerCase().includes(q) ||
        h.signatureWeapon.weaponNameMn.toLowerCase().includes(q) ||
        loc.displayWeaponName.toLowerCase().includes(q) ||
        h.signatureWeapon.historicalArtifactTypeMn.toLowerCase().includes(q)
      );
    });
  }, [weaponSearchQuery, weaponFactionFilter, weaponRarityFilter, lang]);

  // Dynamic stat calculation based on weaponLevel (0, 10, 20, 30)
  const currentWeaponScaledStats = useMemo(() => {
    const base = selectedWeaponHero.signatureWeapon.baseBonusStats;
    const multiplier =
      weaponLevel === 0
        ? 1.0
        : weaponLevel === 10
        ? 1.45
        : weaponLevel === 20
        ? 2.0
        : 2.75;
    return {
      atkPct: Math.round(base.atkPct * multiplier),
      hpPct: Math.round(base.hpPct * multiplier),
      defPct: Math.round(base.defPct * multiplier),
      startingRagePct: weaponLevel >= 10 ? 50 : 0,
      ultimateAreaExpanded: weaponLevel >= 20,
      synergyPassiveUnlocked: weaponLevel >= 30 && synergyActiveInTeam,
    };
  }, [selectedWeaponHero, weaponLevel, synergyActiveInTeam]);

  // Filtered 272 matrix for Tab 3
  const filteredMatrix272 = useMemo(() => {
    const q = matrixSearchQuery.trim().toLowerCase();
    return ALL_272_CHASE_AND_SIGNATURE_WEAPONS.filter((h) => {
      if (matrixRoleFilter !== 'ALL' && h.chainRole !== matrixRoleFilter) {
        return false;
      }
      if (
        matrixStateFilter !== 'ALL' &&
        h.inflictsState !== matrixStateFilter &&
        h.triggersOnState !== matrixStateFilter
      ) {
        return false;
      }
      if (!q) return true;
      const loc = localizeChaseAndWeaponProfile(h, lang);
      return (
        h.canonicalHcId.toLowerCase().includes(q) ||
        h.nameMn.toLowerCase().includes(q) ||
        h.nameEn.toLowerCase().includes(q) ||
        loc.displayName.toLowerCase().includes(q) ||
        h.chaseSkillNameMn.toLowerCase().includes(q) ||
        loc.displayChaseSkillName.toLowerCase().includes(q) ||
        h.signatureWeapon.weaponNameMn.toLowerCase().includes(q) ||
        loc.displayWeaponName.toLowerCase().includes(q)
      );
    });
  }, [matrixSearchQuery, matrixRoleFilter, matrixStateFilter, lang]);

  const unityCSharpEngineCode = useMemo(() => {
    return `// ============================================================================
// Historical Conquerors · Unity 6 (6000.0+) Combat Engine
// ChaseComboAndSignatureWeaponEngine272.cs
// 1) Гинжин Угсраа Цохилтын Механик (Initiator -> Chaser 1 -> Chaser 2 -> Finisher + Домогт Сүлд)
// 2) Баатар Тус Бүрийн 7 Дахь Үүр: «Нэрийн Зэвсэг» (6★ Unlock + +10 / +20 / +30 Milestones)
// ============================================================================
using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.Combat
{
    public enum CombatChainState
    {
        None = 0,
        Knockdown = 1,   // Дэнслүүлэх (Булталт 0%, Chaser 1 дуудна)
        ArmorBreak = 2,  // Хуяг Хагалах (DEF -30%)
        HighFloat = 3,   // Цочроон Өргөх (Сөрөг цохилт хаана)
        Bleed = 4,       // Цус Алдалт (-8% HP/ээлж)
        Burn = 5,        // Галт Шаталт (-10% HP/ээлж)
        Suppressed = 6   // Дарамтлах (Rage царцааж Төгсгөгч бэлтгэнэ)
    }

    public enum ChaseChainRole
    {
        Initiator = 0,   // 1. Эхлүүлэгч
        Chaser1 = 1,     // 2. Залгагч I
        Chaser2 = 2,     // 3. Залгагч II (3+ Комбо -> Домогт Сүлд +20% Энерги)
        Finisher = 3     // 4. Төгсгөгч (6 дахь цохилт -> Домогт Сүлдтэй хавсарсан цохилт)
    }

    [Serializable]
    public class ExclusiveSignatureWeaponData
    {
        public string weaponId;           // e.g. "REL_HC261"
        public string heroCanonicalHcId;  // "HC001" .. "HC272"
        public string weaponNameMn;       // e.g. "Их Пётрын Тэнгисийн Их Буу ба Адмиралтейский Илд"
        public int starLevel;             // 6★ хүрэхэд 7 дахь тусгай зэвсгийн үүр нээгдэнэ
        [Range(0, 30)] public int enhanceLevel; // +0, +10, +20, +30

        public bool IsSlot7Unlocked => starLevel >= 6;
        public bool HasTier10StartingRage50 => IsSlot7Unlocked && enhanceLevel >= 10;
        public bool HasTier20ExpandedUltimate => IsSlot7Unlocked && enhanceLevel >= 20;
        public bool HasTier30SynergyPassive => IsSlot7Unlocked && enhanceLevel >= 30;
    }

    public class ChaseComboAndSignatureWeaponEngine272 : MonoBehaviour
    {
        [Header("Sacred Banner (Домогт Сүлд) Energy Gauge")]
        [Range(0f, 100f)] public float sacredBannerEnergy = 40f;
        public int currentTurnComboCount = 0;

        // Тулаан эхлэхэд +10 Нэрийн Зэвсэгтэй баатруудад өөрийн Rage +50% бэлэн олгоно
        public void ApplyBattleStartSignatureWeaponBonuses(
            string heroHcId,
            ExclusiveSignatureWeaponData weapon,
            bool hasActiveHistoricalSynergy,
            ref float heroRageGauge,
            ref float ultimateDamageMultiplier,
            ref int ultimateTargetCount)
        {
            if (weapon == null || !weapon.IsSlot7Unlocked) return;

            // +10 түвшинд: Тулаан эхлэхэд өөрийн Rage +50% бэлэн орно
            if (weapon.HasTier10StartingRage50)
            {
                heroRageGauge = Mathf.Clamp(heroRageGauge + 50f, 0f, 100f);
                Debug.Log($"[SignatureWeapon +10] {heroHcId} ({weapon.weaponNameMn}): Эхний Rage +50% идэвхэжлээ!");
            }

            // +20 түвшинд: Ultimate чадварын хохирол болон хамрах хүрээ тэлнэ
            if (weapon.HasTier20ExpandedUltimate)
            {
                ultimateDamageMultiplier += 0.40f;
                ultimateTargetCount = Mathf.Min(6, ultimateTargetCount + 2);
                Debug.Log($"[SignatureWeapon +20] {heroHcId}: Ultimate хүч +40% өсөж, хамрах хүрээ 6 нүд болж тэлэв!");
            }

            // +30 түвшинд: Түүхэн Холбоо (Synergy / Rivalry) багт идэвхэжсэн үед цоо шинэ пассив нээгдэнэ
            if (weapon.HasTier30SynergyPassive && hasActiveHistoricalSynergy)
            {
                sacredBannerEnergy = Mathf.Clamp(sacredBannerEnergy + 15f, 0f, 100f);
                Debug.Log($"[SignatureWeapon +30 Synergy Passive] {heroHcId}: Түүхэн Холбоо идэвхэжсэн тул Тусгай Пассив аслаа!");
            }
        }

        // Гинжин Угсраа Цохилт (Initiator -> Chaser 1 -> Chaser 2 -> Finisher + Домогт Сүлд)
        public void ExecuteChaseChainSequence(
            List<string> squadHcIds,
            List<CombatChainState> inflictedStates)
        {
            currentTurnComboCount = 0;
            CombatChainState activeEnemyState = CombatChainState.None;

            for (int i = 0; i < squadHcIds.Count; i++)
            {
                currentTurnComboCount++;
                activeEnemyState = inflictedStates[i];

                // Угсраа комбо 3+ хүрэхэд Домогт Сүлдийн Энерги нэмэлтээр +20% хурдан дүүрнэ
                if (currentTurnComboCount == 3)
                {
                    sacredBannerEnergy = Mathf.Clamp(sacredBannerEnergy + 20f, 0f, 100f);
                    Debug.Log("[Chase Combo 3+] Домогт Сүлдийн Энерги +20% хурдасгалаар цэнэглэгдлээ!");
                }
                else
                {
                    sacredBannerEnergy = Mathf.Clamp(sacredBannerEnergy + 10f, 0f, 100f);
                }

                // 6 дахь цохилт дээр Домогт Сүлдтэй хавсарсан төгсгөлийн цохилт орно
                if (currentTurnComboCount == 6)
                {
                    Debug.Log($"[6-Hit Finisher + Домогт Сүлд] {squadHcIds[i]} баатар Домогт Сүлдтэй хавсарсан 260% ATK Төгсгөлийн Цохилт буулгалаа!");
                }
            }
        }
    }
}`;
  }, []);

  const handleCopyUnityCode = () => {
    navigator.clipboard.writeText(unityCSharpEngineCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section
      id="chase-combo-signature-weapon-272-studio"
      className="bg-slate-900/95 border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6"
    >
      {/* Top Studio Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-bold tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5" />
            NINJA AWAKENS ADVANCED COMBAT &amp; 7TH RELIC SLOT · БҮХ 272 БААТАР (HC001–HC272)
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            1. Гинжин Угсраа Цохилт (Chase Combo) &amp; 2. Баатар Бүрийн «Нэрийн Зэвсэг» (+10/+20/+30)
          </h2>
          <p className="text-sm text-slate-300 max-w-4xl">
            1-ээс 6 дарааллаар энгийн цохихоос гадна баатрууд хоорондоо <span className="text-amber-300 font-semibold">6 Төлөв (Knockdown ➔ Armor Break ➔ High Float ➔ Bleed ➔ Burn ➔ Suppressed)</span> дамжуулан ээлж хүлээлгүй Дагавар Цохилт (Chase Attack) хийж, 3+ комбонд <span className="text-purple-300 font-semibold">Домогт Сүлдийн Энергийг +20% хурдасган</span> 6 дахь цохилтод Сүлдтэй хавсарсан төгсгөлийн цохилт буулгана. Мөн 6★ болсон баатар бүрийн <span className="text-emerald-300 font-semibold">7 дахь тусгай «Нэрийн Зэвсэг» (+10 / +20 / +30)</span> үүрийг бүрэн томьёоллоо.
          </p>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
          <div className="bg-slate-950/90 border border-amber-500/30 rounded-xl px-3.5 py-2.5">
            <div className="text-[11px] text-slate-400">Нийт Баатар &amp; Зэвсэг</div>
            <div className="text-lg font-extrabold text-amber-300">272 / 272</div>
            <div className="text-[10px] text-emerald-400">HC001–HC272 Бүрэн</div>
          </div>
          <div className="bg-slate-950/90 border border-sky-500/30 rounded-xl px-3.5 py-2.5">
            <div className="text-[11px] text-slate-400">Дамжуулах Төлөв</div>
            <div className="text-lg font-extrabold text-sky-300">6 Төлөв</div>
            <div className="text-[10px] text-slate-300">Эхлүүлэгч ➔ Залгагч ➔ Төгсгөгч</div>
          </div>
          <div className="bg-slate-950/90 border border-purple-500/30 rounded-xl px-3.5 py-2.5">
            <div className="text-[11px] text-slate-400">3+ Комбо Бонус</div>
            <div className="text-lg font-extrabold text-purple-300">+20% Сүлд</div>
            <div className="text-[10px] text-slate-300">6 дахь цохилт Сүлд Хавсарна</div>
          </div>
          <div className="bg-slate-950/90 border border-emerald-500/30 rounded-xl px-3.5 py-2.5">
            <div className="text-[11px] text-slate-400">7 дахь Тусгай Үүр</div>
            <div className="text-lg font-extrabold text-emerald-300">6★ Unlock</div>
            <div className="text-[10px] text-slate-300">+10 Rage • +20 AoE • +30 Пассив</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('chase_combo_sim')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'chase_combo_sim'
              ? 'bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Swords className="w-4 h-4" />
          1. Гинжин Угсраа Цохилтын Механик (1 ➔ 6 Chase &amp; Домогт Сүлд Симулятор)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('signature_weapon_forge')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'signature_weapon_forge'
              ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Sword className="w-4 h-4" />
          2. Баатар Тус Бүрийн «Нэрийн Зэвсэг» (7 Дахь Үүр · 6★ &amp; +10 / +20 / +30 Урлан)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('full_272_matrix_code')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
            activeTab === 'full_272_matrix_code'
              ? 'bg-purple-400 text-slate-950 shadow-lg shadow-purple-500/20'
              : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          3. Бүх 272 Баатрын Chase &amp; Нэрийн Зэвсгийн Хүснэгт + Unity 6 C#
        </button>
      </div>

      {/* ============================================================================ */}
      {/* TAB 1: CHASE / COMBO CHAIN 6-HIT SIMULATOR */}
      {/* ============================================================================ */}
      {activeTab === 'chase_combo_sim' && (
        <div className="space-y-6">
          {/* 6 Combat Chain States Reference Strip */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                <Flame className="w-4 h-4" />
                Баатрууд Хоорондоо Дамжуулах 6 Төлөв (Combat State Chain Pipeline)
              </h3>
              <span className="text-xs text-slate-400">
                Эхлүүлэгч төлөв үүсгэмэгц Залгагч баатар ээлж хүлээлгүй Дагавар Цохилт хийж дараагийн төлөвт шилжүүлнэ
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
              {Object.values(COMBAT_CHAIN_STATES_6).map((st) => (
                <div
                  key={st.id}
                  className={`rounded-xl border p-3 ${st.badgeClass} bg-slate-900/90 flex flex-col justify-between gap-2`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-lg">{st.iconEmoji}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-950/70">
                      ➔ {st.typicalNextState}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-extrabold">{st.nameMn}</div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                      {st.debuffEffectMn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Preset Historical Squad Selector & Step Controls */}
          <div className="bg-slate-950/90 border border-amber-500/30 rounded-xl p-4 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-100">
                  Түүхэн 6 Баатрын Гинжин Угсраа Комбо Туршигч (Preset &amp; 272 Custom Squad)
                </h3>
                <p className="text-xs text-slate-400">
                  Бэлэн 4 түүхэн комбо багаас сонгох эсвэл аль ч үүрэн дээр дарж 272 баатраас сольж угсраа цохилтыг шалгаарай
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleAdvanceStep}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Алхамчилж Цохих (Одоо: {activeComboStep}/6 Цохилт)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveComboStep(6)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/50 text-purple-200 text-xs font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Бүх 6 Комбо + Домогт Сүлд Харах
                </button>
              </div>
            </div>

            {/* 4 Preset Combo Squad Buttons */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2.5">
              {PRESET_CHASE_SQUAD_COMBOS_4.map((preset) => {
                const isSelected = preset.presetId === selectedPresetId;
                return (
                  <button
                    key={preset.presetId}
                    type="button"
                    onClick={() => handleSelectPreset(preset.presetId)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-400 text-slate-100 shadow-lg'
                        : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-amber-300">
                        {preset.titleMn}
                      </span>
                      <span className="text-base">{preset.sacredBannerEmoji}</span>
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                      {preset.subtitleMn}
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-950 text-purple-300 border border-purple-500/30">
                      Домогт Сүлд: {preset.sacredBannerNameMn}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Sacred Banner Gauge & 3+ Combo Threshold Banner */}
            <div className="bg-slate-900 border border-purple-500/40 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{currentPreset.sacredBannerEmoji}</span>
                  <span className="text-sm font-extrabold text-purple-300">
                    Идэвхтэй Домогт Сүлд: {currentPreset.sacredBannerNameMn}
                  </span>
                  {activeComboStep >= 3 && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 text-[11px] font-extrabold">
                      ⚡ 3+ КОМБО БОНУС: +20% СҮЛДИЙН ЭНЕРГИ ИДЭВХЭЖСЭН!
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-300">
                  {currentPreset.chainFlowSummaryMn}
                </p>
              </div>

              <div className="w-full md:w-72 shrink-0 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-300">Домогт Сүлдийн Энерги:</span>
                  <span className="text-amber-300">
                    {comboStepsBreakdown[Math.max(0, activeComboStep - 1)]?.suldEnergyAfterHit ?? 40}% / 100%
                  </span>
                </div>
                <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-700">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 via-purple-500 to-red-500 transition-all duration-300"
                    style={{
                      width: `${
                        comboStepsBreakdown[Math.max(0, activeComboStep - 1)]?.suldEnergyAfterHit ?? 40
                      }%`,
                    }}
                  />
                </div>
                <div className="text-[10px] text-slate-400 text-right">
                  {activeComboStep === 6
                    ? '🔥 100% ДҮҮРСЭН: 6 ДАХЬ ЦОХИЛТ ДОМОГТ СҮЛДТЭЙ ХАВСАРЛАА!'
                    : 'Комбо 3+ хүрэхэд +20% хурдасч, 6 дахь цохилт дээр тэсэрнэ'}
                </div>
              </div>
            </div>

            {/* 6-Hit Chain Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3">
              {comboStepsBreakdown.map((step, idx) => {
                const isReached = step.stepNumber <= activeComboStep;
                const incomingMeta = step.incomingState
                  ? COMBAT_CHAIN_STATES_6[step.incomingState]
                  : null;
                const outgoingMeta = COMBAT_CHAIN_STATES_6[step.outgoingState];

                return (
                  <div
                    key={`${step.hero.canonicalHcId}-${step.stepNumber}`}
                    className={`rounded-xl border p-3.5 flex flex-col justify-between gap-3 transition-all ${
                      step.triggeredJointSuldFinisher && isReached
                        ? 'bg-gradient-to-b from-red-950/70 via-slate-900 to-amber-950/60 border-amber-400 shadow-xl shadow-amber-500/15'
                        : isReached
                        ? 'bg-slate-900/95 border-sky-500/50 shadow-md'
                        : 'bg-slate-950/50 border-slate-800 opacity-50'
                    }`}
                  >
                    <div className="space-y-2.5">
                      {/* Step Header Badge */}
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${
                            idx === 0
                              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                              : idx === 5
                              ? 'bg-red-500/25 text-red-200 border-red-400'
                              : 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                          }`}
                        >
                          {idx === 0
                            ? '1️⃣ ЭХЛҮҮЛЭГЧ'
                            : idx === 5
                            ? '6️⃣ ТӨГСГӨГЧ + СҮЛД'
                            : `${step.stepNumber}️⃣ ЗАЛГАГЧ #${idx}`}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setEditingSlotIndex(editingSlotIndex === idx ? null : idx)
                          }
                          className="text-[10px] font-bold text-slate-300 hover:text-amber-300 underline cursor-pointer"
                        >
                          Солих
                        </button>
                      </div>

                      {/* Hero Portrait & Name */}
                      {(() => {
                        const stepLoc = localizeChaseAndWeaponProfile(step.hero, lang);
                        return (
                          <>
                            <div className="flex items-center gap-2.5">
                              <img
                                src={step.hero.portraitUrl}
                                alt={stepLoc.displayName}
                                className="w-12 h-12 rounded-lg object-cover border border-amber-500/40 shrink-0"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1">
                                  <span className="text-[10px] font-bold text-amber-400">
                                    {step.hero.canonicalHcId}
                                  </span>
                                  <span className="text-[10px] font-extrabold px-1.5 rounded bg-amber-500/20 text-amber-300">
                                    {step.hero.rarity}
                                  </span>
                                </div>
                                <div className="text-xs font-extrabold text-slate-100 truncate">
                                  {stepLoc.displayName}
                                </div>
                                <div className="text-[10px] text-slate-400 truncate">
                                  {stepLoc.displayRole}
                                </div>
                              </div>
                            </div>

                            {/* Incoming -> Outgoing State Conversion */}
                            <div className="bg-slate-950/90 border border-slate-800 rounded-lg p-2 space-y-1.5">
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="text-slate-400">Хүлээн авах:</span>
                                {incomingMeta ? (
                                  <span className="font-bold text-sky-300">
                                    {incomingMeta.iconEmoji} {incomingMeta.nameEn}
                                  </span>
                                ) : (
                                  <span className="font-bold text-amber-300">
                                    ⚡ 1-р Цохилтоор Эхлүүлнэ
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center justify-between text-[10px]">
                                <span className="text-slate-400">Шилжүүлэх төлөв:</span>
                                <span className="font-bold text-amber-300">
                                  {outgoingMeta.iconEmoji}{' '}
                                  {COMBAT_STATE_4LANG[step.outgoingState]?.name[lang]?.split(' ')[0] ||
                                    outgoingMeta.nameMn.split(' ')[0]}
                                </span>
                              </div>
                            </div>

                            {/* Chase Skill Name & Description */}
                            <div className="space-y-1">
                              <div className="text-[11px] font-extrabold text-amber-200">
                                «{stepLoc.displayChaseSkillName}»
                              </div>
                              <p className="text-[11px] text-slate-300 leading-snug">
                                {stepLoc.displayChaseSkillDesc}
                              </p>
                            </div>
                          </>
                        );
                      })()}
                    </div>

                    {/* Step Footer Metrics */}
                    <div className="pt-2 border-t border-slate-800/80 space-y-1">
                      {step.triggeredCombo3Bonus && (
                        <div className="text-[10px] font-extrabold text-purple-300 bg-purple-500/15 border border-purple-500/40 rounded px-2 py-1">
                          ⚡ Комбо 3+ Хүрлээ: Домогт Сүлд +20% Энерги!
                        </div>
                      )}
                      {step.triggeredJointSuldFinisher && (
                        <div className="text-[10px] font-extrabold text-amber-200 bg-red-500/25 border border-amber-400/60 rounded px-2 py-1">
                          {currentPreset.sacredBannerEmoji} Домогт Сүлд Хавсарсан Төгсгөлийн Цохилт!
                        </div>
                      )}
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-slate-400">Хохирол:</span>
                        <span className="text-emerald-300">{step.effectiveDamagePct}% ATK</span>
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-slate-400">
                        <span>7 дахь зэвсэг:</span>
                        <span className="text-amber-300 truncate max-w-[130px]">
                          {localizeChaseAndWeaponProfile(step.hero, lang).displayWeaponName}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optional Slot Hero Picker Drawer */}
            {editingSlotIndex !== null && (
              <div className="bg-slate-900 border border-amber-400/50 rounded-xl p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="text-xs font-extrabold text-amber-300">
                    {editingSlotIndex + 1}-р цохилтын үүрэнд 272 баатраас сонгож тавих:
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                      <input
                        type="text"
                        value={slotSearchQuery}
                        onChange={(e) => setSlotSearchQuery(e.target.value)}
                        placeholder="HC261, Их Пётр, Боорчи..."
                        className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingSlotIndex(null)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-300 hover:bg-slate-700 cursor-pointer"
                    >
                      Хаах
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-60 overflow-y-auto pr-1">
                  {slotCandidateHeroes.map((cand) => (
                    <button
                      key={cand.canonicalHcId}
                      type="button"
                      onClick={() => handleReplaceSquadHero(editingSlotIndex, cand.canonicalHcId)}
                      className="flex items-center gap-2 p-2 rounded-lg bg-slate-950 hover:bg-amber-500/15 border border-slate-800 hover:border-amber-400 text-left transition-colors cursor-pointer"
                    >
                      <img
                        src={cand.portraitUrl}
                        alt={cand.nameMn}
                        className="w-8 h-8 rounded object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold text-amber-300">
                          {cand.canonicalHcId} · {cand.rarity}
                        </div>
                        <div className="text-[11px] font-bold text-slate-100 truncate">
                          {cand.nameMn}
                        </div>
                        <div className="text-[9px] text-sky-300 truncate">
                          ➔ {COMBAT_CHAIN_STATES_6[cand.inflictsState].nameEn}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ============================================================================ */}
      {/* TAB 2: 272 HEROES EXCLUSIVE SIGNATURE WEAPON (+10 / +20 / +30) FORGE */}
      {/* ============================================================================ */}
      {activeTab === 'signature_weapon_forge' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 4 Cols: 272-Hero Searchable Selector */}
          <div className="lg:col-span-4 bg-slate-950/90 border border-slate-800 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-emerald-300 flex items-center gap-1.5">
                <Sword className="w-4 h-4" />
                272 Баатрын «Нэрийн Зэвсэг» Хайх
              </h3>
              <span className="text-xs font-bold text-slate-400">
                {filteredWeaponHeroes.length} / 272 баатар
              </span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={weaponSearchQuery}
                onChange={(e) => setWeaponSearchQuery(e.target.value)}
                placeholder="Нэр, HC код, эсвэл Зэвсгийн нэрээр хайх..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-emerald-400"
              />
            </div>

            {/* Quick Faction & Rarity Filters */}
            <div className="grid grid-cols-2 gap-2">
              <select
                value={weaponFactionFilter}
                onChange={(e) =>
                  setWeaponFactionFilter(e.target.value as FactionGroupCode | 'ALL')
                }
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200"
              >
                <option value="ALL">Бүх Фракц (272)</option>
                <option value="MONGOL">Их Монгол (MONGOL)</option>
                <option value="WESTERN">Баруун &amp; Орос (WESTERN)</option>
                <option value="EAST_ASIA">Дорно Ази (EAST_ASIA)</option>
                <option value="MIDDLE_EAST">Ойрх Дорнод (MIDDLE_EAST)</option>
                <option value="AFRICA">Африк (AFRICA)</option>
                <option value="SOUTH_ASIA">Өмнөд Ази (SOUTH_ASIA)</option>
                <option value="AMERICAS">Америк (AMERICAS)</option>
              </select>

              <select
                value={weaponRarityFilter}
                onChange={(e) =>
                  setWeaponRarityFilter(e.target.value as RarityTier | 'ALL')
                }
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200"
              >
                <option value="ALL">Бүх Зэрэглэл (SS–D)</option>
                <option value="SS">SS Домогт</option>
                <option value="S">S Баатарлаг</option>
                <option value="A">A Шилдэг</option>
                <option value="B">B Туршлагатай</option>
                <option value="C">C Цэрэг</option>
                <option value="D">D Энгийн</option>
              </select>
            </div>

            {/* Quick Featured Iconic Weapon Pills */}
            <div className="flex flex-wrap gap-1.5">
              {['HC261', 'HC264', 'HC265', 'HC267', 'HC271', 'HC001', 'HC005', 'HC006'].map(
                (hcId) => {
                  const h = heroMapByHcId.get(hcId);
                  if (!h) return null;
                  return (
                    <button
                      key={hcId}
                      type="button"
                      onClick={() => setSelectedWeaponHeroHcId(hcId)}
                      className={`px-2 py-1 rounded-md text-[10px] font-bold border transition-colors cursor-pointer ${
                        selectedWeaponHeroHcId === hcId
                          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      {h.canonicalHcId} · {h.nameMn}
                    </button>
                  );
                }
              )}
            </div>

            {/* Scrollable 272 Hero List */}
            <div className="space-y-1.5 max-h-[520px] overflow-y-auto pr-1">
              {filteredWeaponHeroes.map((hero) => {
                const isSelected = hero.canonicalHcId === selectedWeaponHero.canonicalHcId;
                const hLoc = localizeChaseAndWeaponProfile(hero, lang);
                return (
                  <button
                    key={hero.canonicalHcId}
                    type="button"
                    onClick={() => setSelectedWeaponHeroHcId(hero.canonicalHcId)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/15 border-emerald-400 shadow-md'
                        : 'bg-slate-900/70 border-slate-800/90 hover:border-slate-700'
                    }`}
                  >
                    <img
                      src={hero.portraitUrl}
                      alt={hLoc.displayName}
                      className="w-11 h-11 rounded-lg object-cover border border-amber-500/30 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-extrabold text-amber-300">
                          {hero.canonicalHcId} · {hero.rarity}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {CHASE_ROLE_4LANG[hero.chainRole]?.shortBadge[lang] ||
                            CHASE_ROLE_META[hero.chainRole].shortBadgeMn}
                        </span>
                      </div>
                      <div className="text-xs font-extrabold text-slate-100 truncate">
                        {hLoc.displayName}
                      </div>
                      <div className="text-[11px] text-emerald-300 truncate">
                        🗡️ {hLoc.displayWeaponName}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 8 Cols: 6 General Gear Slots + 7th Exclusive Signature Weapon (+10/+20/+30) Forge */}
          <div className="lg:col-span-8 bg-slate-950/90 border border-emerald-500/30 rounded-xl p-5 space-y-5">
            {/* Hero & 7th Slot Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-4">
                <img
                  src={selectedWeaponHero.portraitUrl}
                  alt={selectedWeaponLoc.displayName}
                  className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-lg"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold">
                      {selectedWeaponHero.canonicalHcId} · {selectedWeaponHero.rarity}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs font-bold">
                      7 Дахь Тусгай Зэвсгийн Үүр: {selectedWeaponHero.signatureWeapon.weaponId}
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-100">
                    {selectedWeaponLoc.displayName} ({selectedWeaponHero.nameEn})
                  </h3>
                  <div className="text-sm font-bold text-amber-300">
                    🗡️ Нэрийн Зэвсэг: «{selectedWeaponLoc.displayWeaponName}»
                  </div>
                  <div className="text-xs text-slate-400">
                    Түүхэн ангилал: {selectedWeaponLoc.displayArtifactType} ·{' '}
                    {selectedWeaponLoc.displayFaction}
                  </div>
                </div>
              </div>

              {/* 6★ Star Unlock Toggle & Synergy Toggle */}
              <div className="flex flex-col gap-2 shrink-0">
                <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                  <button
                    type="button"
                    onClick={() => setHeroStarLevel(5)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      heroStarLevel === 5
                        ? 'bg-slate-700 text-slate-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    5★ Одтой (Түгжээтэй)
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroStarLevel(6)}
                    className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                      heroStarLevel === 6
                        ? 'bg-amber-400 text-slate-950'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    6★ Одтой (7 дахь үүр Нээлттэй)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSynergyActiveInTeam((prev) => !prev)}
                  className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                    synergyActiveInTeam
                      ? 'bg-purple-500/20 border-purple-400 text-purple-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Түүхэн Холбоо (Synergy/Rivalry): {synergyActiveInTeam ? 'ИДЭВХТЭЙ' : 'ИДЭВХГҮЙ'}
                </button>
              </div>
            </div>

            {/* 6 General Equipment Slots + 7th Exclusive Signature Weapon Slot Architecture */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-300">
                  Одоогийн 6 Ерөнхий Тоноглол + Шинэ 7 Дахь Тусгай «Нэрийн Зэвсэг» Үүр:
                </span>
                <span className="text-emerald-300 font-bold">
                  Ninja Awakens Exclusive Ninja Tool Архитектур
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-7 gap-2">
                {GENERAL_6_GEAR_SLOTS.map((slot) => (
                  <div
                    key={slot.slotNumber}
                    className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base">{slot.icon}</span>
                      <span className="text-[10px] font-bold text-slate-400">
                        Үүр #{slot.slotNumber}
                      </span>
                    </div>
                    <div className="mt-2">
                      <div className="text-[11px] font-bold text-slate-200">
                        {slot.titleMn}
                      </div>
                      <div className="text-[10px] text-slate-400">{slot.subMn}</div>
                    </div>
                  </div>
                ))}

                {/* 7TH SLOT: EXCLUSIVE SIGNATURE WEAPON */}
                <div
                  className={`rounded-xl p-2.5 border-2 flex flex-col justify-between ${
                    heroStarLevel === 6
                      ? 'bg-gradient-to-b from-amber-500/20 via-emerald-950/60 to-slate-900 border-amber-400 shadow-lg shadow-amber-500/15'
                      : 'bg-slate-900/50 border-slate-700 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base">👑</span>
                    <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-400 text-slate-950">
                      7 ДАХЬ ҮҮР
                    </span>
                  </div>
                  <div className="mt-2">
                    <div className="text-[11px] font-extrabold text-amber-300">
                      7. Нэрийн Зэвсэг
                    </div>
                    <div className="text-[10px] text-emerald-300 font-bold">
                      {heroStarLevel === 6 ? `6★ Нээлттэй (+${weaponLevel})` : '🔒 6★ Шаардлагатай'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhancement Level Selector (+0 / +10 / +20 / +30) */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                    Нэрийн Зэвсгийн Хөгжүүлэлтийн Түвшин Сонгох (+0 ➔ +10 ➔ +20 ➔ +30)
                  </div>
                  <div className="text-xs text-slate-400">
                    Түвшин ахих бүрт үндсэн үзүүлэлтүүд өсөж, +10 / +20 / +30 босгон дээр тусгай чадварууд нээгдэнэ
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {([0, 10, 20, 30] as WeaponEnhanceLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setWeaponLevel(lvl)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        weaponLevel === lvl
                          ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20'
                          : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {lvl === 0 ? '6★ Суурь (+0)' : `+${lvl} Түвшин`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scaled Live Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Нэмэлт Довтолгоо (ATK)</div>
                  <div className="text-xl font-extrabold text-amber-300">
                    +{currentWeaponScaledStats.atkPct}%
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {selectedWeaponHero.signatureWeapon.baseBonusStats.critOrSpdBonusMn}
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Нэмэлт Амь &amp; Хуяг</div>
                  <div className="text-xl font-extrabold text-emerald-300">
                    HP +{currentWeaponScaledStats.hpPct}% · DEF +{currentWeaponScaledStats.defPct}%
                  </div>
                  <div className="text-[10px] text-slate-400">7 дахь үүрийн бонус</div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Тулаан Эхлэх Өөрийн Rage</div>
                  <div className="text-xl font-extrabold text-sky-300">
                    +{currentWeaponScaledStats.startingRagePct}% Rage
                  </div>
                  <div className="text-[10px] text-slate-400">
                    {weaponLevel >= 10 ? '✅ +10 Босго Идэвхтэй' : '🔒 +10 түвшинд нээгдэнэ'}
                  </div>
                </div>
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                  <div className="text-[11px] text-slate-400">Chase Дагавар Цохилт</div>
                  <div className="text-xl font-extrabold text-purple-300">
                    {selectedWeaponHero.chaseDamagePct}% ATK
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Сүлд цэнэг: +{selectedWeaponHero.suldGaugeChargeOnChasePct}%
                  </div>
                </div>
              </div>

              {/* 4 Milestone Cards: 6★ Unlock (+0), +10, +20, +30 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* 6★ Unlock (+0) */}
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    heroStarLevel === 6
                      ? 'bg-slate-950/90 border-amber-500/50'
                      : 'bg-slate-950/40 border-slate-800 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      6★ Одтой Болоход (7 Дахь Үүр Нээгдэнэ)
                    </span>
                    {heroStarLevel === 6 ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300">
                        <Unlock className="w-3 h-3" /> НЭЭЛТТЭЙ
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400">
                        <Lock className="w-3 h-3" /> 6★ ШААРДЛАГАТАЙ
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {selectedWeaponLoc.displayTier0Effect}
                  </p>
                </div>

                {/* +10 Milestone */}
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    heroStarLevel === 6 && weaponLevel >= 10
                      ? 'bg-slate-950/90 border-sky-500/60 shadow-md'
                      : 'bg-slate-950/40 border-slate-800 opacity-55'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-300">
                      <Zap className="w-4 h-4" />
                      +10 Түвшинд: Тулаан Эхлэхэд Өөрийн Rage +50%
                    </span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                      {heroStarLevel === 6 && weaponLevel >= 10 ? 'ИДЭВХЭЖСЭН' : '+10 LOCKED'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {selectedWeaponLoc.displayTier10Effect}
                  </p>
                </div>

                {/* +20 Milestone */}
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    heroStarLevel === 6 && weaponLevel >= 20
                      ? 'bg-slate-950/90 border-purple-500/60 shadow-md'
                      : 'bg-slate-950/40 border-slate-800 opacity-55'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-300">
                      <Flame className="w-4 h-4" />
                      +20 Түвшинд: Ultimate Хохирол &amp; Хамрах Хүрээ Тэлэлт
                    </span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">
                      {heroStarLevel === 6 && weaponLevel >= 20 ? 'ИДЭВХЭЖСЭН' : '+20 LOCKED'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {selectedWeaponLoc.displayTier20Effect}
                  </p>
                </div>

                {/* +30 Milestone */}
                <div
                  className={`rounded-xl border p-4 space-y-2 ${
                    heroStarLevel === 6 && weaponLevel >= 30 && synergyActiveInTeam
                      ? 'bg-gradient-to-br from-emerald-950/70 via-slate-950 to-amber-950/50 border-emerald-400 shadow-lg'
                      : 'bg-slate-950/40 border-slate-800 opacity-55'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-300">
                      <Trophy className="w-4 h-4" />
                      +30 Түвшинд: Түүхэн Холбоо (Synergy/Rivalry) Шинэ Пассив
                    </span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      {heroStarLevel === 6 && weaponLevel >= 30 && synergyActiveInTeam
                        ? '🔥 ПАССИВ АССАН'
                        : '+30 + SYNERGY'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {selectedWeaponLoc.displayTier30Effect}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================================ */}
      {/* TAB 3: FULL 272-HERO MATRIX & UNITY 6 C# ENGINE CODE */}
      {/* ============================================================================ */}
      {activeTab === 'full_272_matrix_code' && (
        <div className="space-y-6">
          {/* Filter Bar */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={matrixSearchQuery}
                  onChange={(e) => setMatrixSearchQuery(e.target.value)}
                  placeholder="272 баатар, зэвсэг, чадвараар хайх..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-100"
                />
              </div>

              <select
                value={matrixRoleFilter}
                onChange={(e) =>
                  setMatrixRoleFilter(e.target.value as ChaseChainRoleId | 'ALL')
                }
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200"
              >
                <option value="ALL">Бүх Комбо Үүрэг (272)</option>
                <option value="INITIATOR">1. Эхлүүлэгч (Initiator)</option>
                <option value="CHASER_1">2. Залгагч I (Chaser 1)</option>
                <option value="CHASER_2">3. Залгагч II (Chaser 2 · +20% Сүлд)</option>
                <option value="FINISHER">4. Төгсгөгч (Finisher + Домогт Сүлд)</option>
              </select>

              <select
                value={matrixStateFilter}
                onChange={(e) =>
                  setMatrixStateFilter(e.target.value as CombatChainStateId | 'ALL')
                }
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-slate-200"
              >
                <option value="ALL">Бүх 6 Төлөв (State)</option>
                {Object.values(COMBAT_CHAIN_STATES_6).map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.iconEmoji} {st.nameMn}
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs font-bold text-amber-300">
              Харагдаж буй: {filteredMatrix272.length} / 272 баатар
            </div>
          </div>

          {/* 272 Heroes Chase & Signature Weapon Table */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-xl overflow-hidden">
            <div className="max-h-[460px] overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-900/95 text-[11px] font-extrabold text-slate-300 uppercase sticky top-0 z-10 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-3">HC Код &amp; Баатар</th>
                    <th className="py-3 px-3">Комбо Үүрэг</th>
                    <th className="py-3 px-3">Хүлээн Авах ➔ Үүсгэх Төлөв</th>
                    <th className="py-3 px-3">7 Дахь Үүр: Нэрийн Зэвсэг (6★)</th>
                    <th className="py-3 px-3">+20 Ultimate &amp; +30 Түүхэн Холбоо Пассив</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 text-xs">
                  {filteredMatrix272.map((h) => {
                    const roleMeta = CHASE_ROLE_META[h.chainRole];
                    const trigMeta = h.triggersOnState
                      ? COMBAT_CHAIN_STATES_6[h.triggersOnState]
                      : null;
                    const infMeta = COMBAT_CHAIN_STATES_6[h.inflictsState];
                    const hLoc = localizeChaseAndWeaponProfile(h, lang);

                    return (
                      <tr
                        key={h.canonicalHcId}
                        className="hover:bg-slate-900/60 transition-colors"
                      >
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={h.portraitUrl}
                              alt={hLoc.displayName}
                              className="w-9 h-9 rounded-lg object-cover border border-amber-500/30 shrink-0"
                            />
                            <div>
                              <div className="font-extrabold text-slate-100">
                                <span className="text-amber-300 mr-1">{h.canonicalHcId}</span>
                                {hLoc.displayName}
                              </div>
                              <div className="text-[10px] text-slate-400">
                                {h.rarity} · {hLoc.displayFaction} · {hLoc.displayRole}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded border ${roleMeta.badgeClass}`}
                          >
                            {CHASE_ROLE_4LANG[h.chainRole]?.shortBadge[lang] || roleMeta.shortBadgeMn}
                          </span>
                          <div className="text-[11px] font-bold text-slate-200 mt-1">
                            {hLoc.displayChaseSkillName}
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold">
                            <span className="text-sky-300">
                              {trigMeta
                                ? `${trigMeta.iconEmoji} ${trigMeta.nameEn}`
                                : '⚡ 1-р Цохилт'}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                            <span className="text-amber-300">
                              {infMeta.iconEmoji} {infMeta.nameEn}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            Хохирол: {h.chaseDamagePct}% ATK · Сүлд +{h.suldGaugeChargeOnChasePct}%
                          </div>
                        </td>
                        <td className="py-2.5 px-3">
                          <div className="font-extrabold text-emerald-300">
                            🗡️ {hLoc.displayWeaponName}
                          </div>
                          <div className="text-[10px] text-slate-400">
                            {hLoc.displayArtifactType} (+10: Эхний Rage +50%)
                          </div>
                        </td>
                        <td className="py-2.5 px-3 max-w-md">
                          <div className="text-[11px] text-purple-200 line-clamp-1">
                            <span className="font-extrabold text-purple-300">[+20]</span>{' '}
                            {hLoc.displayTier20Effect}
                          </div>
                          <div className="text-[11px] text-emerald-200 line-clamp-1 mt-0.5">
                            <span className="font-extrabold text-emerald-300">[+30]</span>{' '}
                            {hLoc.displayTier30Effect}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Copyable Unity 6 C# Engine Script */}
          <div className="bg-slate-950/90 border border-purple-500/30 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-extrabold text-purple-300">
                  Unity 6 C# Runtime Script: ChaseComboAndSignatureWeaponEngine272.cs
                </h4>
                <p className="text-xs text-slate-400">
                  Гинжин угсраа комбо (3+ Комбонд Домогт Сүлд +20% энерги, 6 дахь цохилт Сүлдтэй хавсарсан Төгсгөл) болон 7 дахь үүрийн Нэрийн Зэвсэг (+10/+20/+30)
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyUnityCode}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-400 hover:bg-purple-300 text-slate-950 text-xs font-extrabold transition-colors cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Хуулагдлаа
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    C# Код Хуулах
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-slate-200 font-mono overflow-x-auto max-h-80">
              {unityCSharpEngineCode}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
};
