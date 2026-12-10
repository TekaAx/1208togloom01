import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  FolderTree,
  Cpu,
  Database,
  ShieldCheck,
  Calculator,
  Layers,
  GitBranch,
  Download,
  FileCheck,
  HelpCircle,
  Lock,
} from 'lucide-react';
import { generateHeroDataSchemaCode } from '../utils/shaderCodeGenerator';

export type DeliverableTabId =
  | 'd1-d3-requirements'
  | 'd4-d6-d11-arch'
  | 'd7-combat-tdd'
  | 'd8-d9-schema-db'
  | 'd10-d12-roadmap-qa'
  | 'signoff-decisions';

// Deterministic Combat Formula Engine (Section 8)
export function calculateDeterministicCombat(params: {
  attackerAtk: number;
  skillMultiplierPct: number;
  defenderDef: number;
  defenderShield: number;
  critRatePct: number;
  critDmgPct: number;
  dodgeRatePct: number;
  defenseConstantK: number;
  seed: number;
}) {
  if (
    params.attackerAtk <= 0 ||
    params.skillMultiplierPct < 0 ||
    params.defenderDef < 0
  ) {
    throw new Error(
      'INVALID_COMBAT_INPUT: ATK > 0, Multiplier >= 0, DEF >= 0 байх ёстой.'
    );
  }

  const nextRand = (s: number) =>
    ((s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const r1 = nextRand(params.seed);
  const r2 = nextRand(params.seed + 1);

  const clampedDodge = Math.max(0, Math.min(75, params.dodgeRatePct));
  const isDodged = r1 * 100 < clampedDodge;

  if (isDodged) {
    return {
      isDodged: true,
      isCrit: false,
      rawDamage: 0,
      mitigationFactor: 0,
      postMitigationDamage: 0,
      shieldAbsorbed: 0,
      finalHpDamage: 0,
      attackerRageGain: 10,
      defenderRageGain: 5,
    };
  }

  const rawDamage = params.attackerAtk * (params.skillMultiplierPct / 100);
  const k = Math.max(100, params.defenseConstantK);
  const mitigationFactor = k / (k + params.defenderDef);

  const clampedCrit = Math.max(0, Math.min(100, params.critRatePct));
  const isCrit = r2 * 100 < clampedCrit;
  const critMultiplier = isCrit ? Math.max(100, params.critDmgPct) / 100 : 1.0;

  const postMitigationDamage = Math.max(
    1,
    Math.round(rawDamage * mitigationFactor * critMultiplier)
  );

  const shieldAbsorbed = Math.min(
    Math.max(0, params.defenderShield),
    postMitigationDamage
  );
  const finalHpDamage = postMitigationDamage - shieldAbsorbed;

  return {
    isDodged: false,
    isCrit,
    rawDamage: Math.round(rawDamage),
    mitigationFactor: Number(mitigationFactor.toFixed(4)),
    postMitigationDamage,
    shieldAbsorbed,
    finalHpDamage,
    attackerRageGain: isCrit ? 35 : 25,
    defenderRageGain: finalHpDamage > 0 ? 15 : 5,
  };
}

export interface DecisionState {
  rarityDistribution: 'PROPOSAL_A' | 'PROPOSAL_B' | 'PENDING';
  pityConflictRule: 'CARRY_OVER' | 'SUPERSEDE' | 'PENDING';
  formationUnlockLevels: 'LV_1_15_30' | 'LV_1_10_20' | 'PENDING';
  combatPresentationRule: 'PURE_TURN_BASED_LOGIC' | 'HYBRID_QTE' | 'PENDING';
}

export const MasterArchitectureBlueprint: React.FC = () => {
  const [activeTab, setActiveTab] =
    useState<DeliverableTabId>('d1-d3-requirements');

  // Interactive Combat TDD Sandbox State (§8 & §19.7)
  const [combatInput, setCombatInput] = useState({
    attackerAtk: 2680,
    skillMultiplierPct: 260,
    defenderDef: 1420,
    defenderShield: 1200,
    critRatePct: 32,
    critDmgPct: 185,
    dodgeRatePct: 10,
    defenseConstantK: 1500,
    seed: 42,
  });

  // Interactive Hero Data Validator Sandbox (§9 & §19.8)
  const [validatorTestInput, setValidatorTestInput] = useState({
    heroId: 'HERO_001_CHINGGIS_KHAN',
    name: 'Чингис Хаан',
    rarity: 'SS',
    hp: 18450,
    atk: 2680,
    def: 1420,
    spd: 148,
    basicSkillId: 'SK_001_BASIC',
    ultSkillId: 'SK_001_ULT',
    isDuplicateId: false,
  });

  // User Sign-off Decisions for Section 19 Confirmation Gate
  const [decisions, setDecisions] = useState<DecisionState>({
    rarityDistribution: 'PROPOSAL_A',
    pityConflictRule: 'CARRY_OVER',
    formationUnlockLevels: 'LV_1_15_30',
    combatPresentationRule: 'PURE_TURN_BASED_LOGIC',
  });

  const combatResult = calculateDeterministicCombat(combatInput);
  const heroSchemaCode = generateHeroDataSchemaCode();

  // Execute live Section 9 Hero Validation
  const validationErrors: string[] = [];
  if (!validatorTestInput.heroId.trim()) {
    validationErrors.push('ERR_EMPTY_ID: Hero ID хоосон байж болохгүй.');
  }
  if (validatorTestInput.isDuplicateId) {
    validationErrors.push(
      `ERR_DUPLICATE_ID: [${validatorTestInput.heroId}] бүртгэл давхардсан байна.`
    );
  }
  if (!validatorTestInput.name.trim()) {
    validationErrors.push('ERR_EMPTY_NAME: Баатрын нэр хоосон байна.');
  }
  if (!['D', 'C', 'B', 'A', 'S', 'SS'].includes(validatorTestInput.rarity)) {
    validationErrors.push(
      `ERR_INVALID_RARITY: Зөвшөөрөгдөөгүй Rarity утга (${validatorTestInput.rarity}). Зөвхөн D, C, B, A, S, SS байна.`
    );
  }
  if (validatorTestInput.hp <= 0) {
    validationErrors.push(
      `ERR_NEGATIVE_HP: Base HP (${validatorTestInput.hp}) нь > 0 байх ёстой.`
    );
  }
  if (validatorTestInput.atk <= 0) {
    validationErrors.push(
      `ERR_INVALID_ATK: Base ATK (${validatorTestInput.atk}) нь > 0 байх ёстой.`
    );
  }
  if (validatorTestInput.def < 0) {
    validationErrors.push(
      `ERR_NEGATIVE_DEF: Base DEF (${validatorTestInput.def}) сөрөг байж болохгүй.`
    );
  }
  if (validatorTestInput.spd < 50 || validatorTestInput.spd > 300) {
    validationErrors.push(
      `ERR_OUT_OF_RANGE_SPD: Speed (${validatorTestInput.spd}) нь [50..300] мужид байх ёстой.`
    );
  }
  if (
    !validatorTestInput.basicSkillId.trim() ||
    !validatorTestInput.ultSkillId.trim()
  ) {
    validationErrors.push(
      'ERR_MISSING_SKILL_REF: Basic эсвэл Ultimate Skill ID холбогдоогүй байна.'
    );
  }

  const handleDownloadMasterTDD = () => {
    const doc = `# HISTORICAL CONQUERORS · MASTER ARCHITECTURE & TECHNICAL DESIGN DOCUMENT (PHASE 1)
Generated & Verified under Master AI Development & Quality Control Prompt (§1–§19)

## 1. CONFIRMED CORE SPECIFICATIONS (§2)
- Game Title: Historical Conquerors
- Target Platforms: Android, iOS
- Engine & Rendering: Unity 6 (6000.0+), C#, Universal Render Pipeline (URP)
- Genre: 2.5D Pop-Out Tactical Card RPG + Collectible Hero RPG + Gacha Strategy RPG
- Battle Grid: 2x3 Player Grid (Front 3, Back 3 = 6 Cards) vs 2x3 Enemy Grid (6v6 Turn-Based Tactical Combat)
- 4 Tactical Rules: (A) 3-Column Frontline Block & Column Pierce, (B) Tile Buffs (Vanguard DEF+25%, Imperial Throne Rage 2x, Flank SPD+20%), (C) Custom 1->6 Attack Order, (D) In-Battle Tactical Swap (4 Hard Constraints: 1 Ticket in Normal / 2 in Boss, Both Swapped Heroes Skip Attack That Round, Costs 50% Command Energy, Strictly Vertical Front<->Back Same Column Only)
- 7th Secret Weapon (Sacred Banners & Mythic Beasts): 6 Collectible Sacred Banners (Nine-Legged Black Suld, Nine-Legged White Suld, Roman Golden Aquila, Eastern Imperial Dragon, Anubis Black Jackal, Desert Fire Lion) positioned in bottom-right HUD, featuring Manual (Player Click at 100%) / Auto Summon toggle and 1★-5★ shard progression (Expedition & QPay/Shop)
- 12 Dynamic Battlefields & Clan Territory War: 12 Historical Terrain & Weather Environments (6 Core + 6 Expansion: Mongol Steppe/Karakorum, Gobi Desert/Baghdad, Great Wall/Beijing, High Mountain Gorge/Thermopylae, Naval Deck/Hansan, Night Mist Forest/Kyoto, Frozen Steppe Lake/Novgorod, Tropical Jungle/Delhi, African Savanna/Timbuktu, Roman Colosseum/Rome, Dark Castle/Transylvania, New World Canyon/Yorktown) granting +20%..+35% buffs to matching heroes and -15%..-20% penalties to mismatched troop classes
- Unified Economy (4 Currencies + Crest Fragments): (1) Gem (Premium: QPay/IAP/Quests/Leaderboards), (2) Gold (Core: Battle/8h AFK Chest/Caravan), (3) War Medals (Clan War & World Boss), (4) Arena Tokens (PvP Arena), plus separate Crest Fragments (Crafting material for Slot 4 Sacred Crest: A=50, S=120, SS=250 fragments)
- 6 Unified Chests & Pity System: (1) Caravan Pouch (Free/Ad: D 60%, C 30%, B 10%), (2) War Spoils (Arena Tokens: C 40%, B 45%, A 15%, Pity 20), (3) Clan Lineage Chest (War Medals: B 60%, A 30%, S 8%, SS 2%, weekly rotating faction), (4) Royal Treasury (300 Gem / 2,700 10x: B 50%, A 42%, S 6.5%, SS 1.5%, Hard Pity 80 + 5-SS Wishlist 50% weight), (5) Great Khan Decree (500 Gem / 4,500 10x: A 60%, S 35%, SS 5%, Hard Pity 70 + 50/50 Featured Rule), (6) Blacksmith Forge (300 Gem / Key: B 50%, A 35%, S 12%, SS 3%, Hard Pity 50 + 6-Slot Focus 50% weight)
- 6 Equipment Slots & Set Bonus: (1) Weapon (ATK/Crit), (2) Armor (DEF/HP), (3) Helmet (HP/Res), (4) Sacred Crest (Effect/Rage), (5) Boots (SPD/Dodge), (6) War Mount (Cavalry/Initiative). Set Bonus: 2-piece (+3% primary stat), 4-piece (+5% HP/Res), 6-piece (Passive), all within the 15% total synergy cap
- QPay Web Store & IAP 6 Pricing Tiers: 3,500 MNT (330 Gem + Borte Khatun A), 5,000 MNT (363 Gem + 10 A Shards), 15,000 MNT (Monthly Card 1,230 Gem), 29,000 MNT (Season Battle Pass 1,650 Gem + Chinggis Golden Armor Skin + 30 A/S Shards + 30 Crest Fragments), 55,000 MNT (3,300 Gem + S Gear Select + 20 Crest Fragments), 169,000 MNT (10,450 Gem + 60 SS Shards + S Gear Select + 60 Crest Fragments) + Piggy Bank (9,900 MNT for up to 3,000 accumulated Gems, never expires)
- Hall of Fame ("Алтан Дэвтэр" Multi-Tiered Leaderboards): (A) Per-Hero Top-50 Ranking for all 180 Heroes (PlayFab Hero_001_Power .. Hero_180_Power calculated strictly from permanent Level + Star + Skill + 6 Equipment + Mastery, excluding temporary Battle Buffs & Synergy; Titles: #1 Legendary Champion, #2-3 Elite Commander, #4-10 Royal Warrior, #11-50 Hall of Fame Member; Weekly Rewards: 300/150/100 Gem with per-account weekly Gem cap to prevent inflation), (B) Clan CP, Participation % & 12-City Territory Ranking (Empire Rank #1 / Royal Clan / Legendary Alliance: 100/75/50 Gem per participating member), (C) Account-Verified National & Global Top-100 Ranking (Cosmetic Frames, Titles & Crest Fragments · non-Pay-to-Win), (D) Eternal Sky Tower (Highest Floor & Fewest Attempts) & Tactical Arena Ranking
- 7 Balanced Retention Systems & Live Ops Calendar: (1) 7-Day Login Streak with Grace Make-Up Check-In, (2) 8-Hour Base AFK Reward with Overflow Loss Mitigation, (3) Honest Actionable-Only Red Dots, (4) Guild Raid (2/day) & Opt-In Consent-Based Guild Gifts, (5) Transparent Variable Rewards & Non-Predatory Returning Wandering Merchant, (6) Balanced Endowed Progress (Starter 30/100 A/S Hero Shards + 20/50 Weapon Mat + 10/50 Crest Fragments + Chinggis Khan Showcase, preserving SS rarity value), (7) Positive Opt-In Push Notifications (Quiet Hours respected, rank-loss negative alerts disabled by default) + 7-Day Weekly Live Event Rotation (Mon Hero Training -> Sun 22:00 UTC+8 Hall of Fame Payout) & 10 Server-Authoritative PlayFab Statistics
- Hero Roster: 180 Historical Heroes (40 Core + 140 Expansion) across 4 Factions & 19 Civilizations (Proposed rarity split: D:20, C:30, B:45, A:45, S:25, SS:15; Unlock/Duplicate Shards: D=10, C=15, B=20, A=30, S=60, SS=100)
- Rarity Tiers: D, C, B, A, S, SS (6 Tiers)
- Progression & Modes: Sequential Era Unlock, Historical Campaign, What-If Campaign, Boss Battle, World Boss, PvP Arena, Clan War

## 2. RESOLVED DECISIONS & PROVISIONAL PROPOSALS (§3 & §19.2–19.3)
- 40 Heroes Rarity Distribution: ${decisions.rarityDistribution} (SS:4, S:8, A:10, B:8, C:6, D:4 = 40 total)
- Gacha Pity Conflict Resolution (10/30/80): ${decisions.pityConflictRule}
- Formation Slot Unlock Thresholds: ${decisions.formationUnlockLevels}
- Combat Logic vs 3D Action Separation: ${decisions.combatPresentationRule}

## 3. DETERMINISTIC COMBAT FORMULAS (§8 & §19.7)
- RawDamage = Attacker.ATK * (SkillMultiplierPct / 100.0)
- MitigationFactor = K / (K + max(0, Defender.DEF)) where K = 1500
- PostMitigationDamage = max(1, round(RawDamage * MitigationFactor * CritMultiplier))
- ShieldAbsorbed = min(Defender.Shield, PostMitigationDamage)
- FinalHPDamage = PostMitigationDamage - ShieldAbsorbed

## 4. GAME ECONOMY, 6 CHESTS, QPAY & 5 SOCIAL FLEXING / PRESTIGE SHOWCASE SYSTEMS
- 4 Currencies + 1 Crafting Material: Gem, Gold, War Medals, Arena Tokens + Crest Fragments (50/120/250 craft)
- 6 Unified Chests: Аяны олз (AFK), Тулааны шагнал (Arena/20 Pity A), Аймгийн өв (Clan/30 Pity S), Хааны сан (80 Pity SS + 5-SS Wishlist 50%), Их Хааны дуудлага (70 Pity SS + 50/50 Event Guarantee), Дархны сан (50 Pity SS Gear + 6-Slot Focus 50%)
- QPay 6 Pricing Tiers: 3,500₮ (Бөртэ Хатан), 12,900₮ (Алтан Гэрэгэ 30d), 19,900₮, 29,000₮ (Battle Pass), 55,000₮, 169,000₮ + 9,900₮ Piggy Bank (max 3,000 Gem, never expires)
- "Алтан Дэвтэр" 272-Hero Leaderboard: Permanent Hero Power formula & Weekly Account Gem Cap (1,000 Gem/week)
- 5 Social Flexing & Prestige Showcase Systems:
  1. Хувийн "Их Өргөө" (Profile Showcase · 5 Алтан Тавцан + 6 Тоноглол Шалгах)
  2. Чат дээр Карт/Зэвсгээ Хуваалцах ([SS ★5 Чингис Хаан] Алтан Холбоос) & Сервер Даяарх Алтан Тууз Зарлал
  3. Нэрний Хажуудах Цол, Галт Луугийн Динамик Хүрээ & "Алтан Гэрэгэ" Чатын Бөмбөлөг
  4. "Түүхэн Цомог"-ийн Найзтайгаа Харьцуулалт (272 Картын Дутуу Баатрыг Улаанаар Тодруулах)
  5. Улирлын Онцгой 5 Хөдөлгөөнт (Live2D) Хуяг & 2×3 Тулааны Оролтын Эффект

## 5. "ИХ ХУРАЛДАЙН ТАНХИМ" (ALTAR), "ҮНЭНЧ БАЙДАЛ Lv.1–10" & 7 ЭРДЭНЭСИЙН МЕХАНИК
- 1. "Их Хуралдайн Танхим" (Collection Empowerment): 6 Бүлгийн Сэнтий (Тал нутаг, Өрнөд, Цөл, Дорно, Эртний иргэншил, Эрх чөлөөний тэмцэгчид). Нөөц 254 баатрын HP/ATK/DEF-ийн 10% (Lv.2=15%, Lv.3=20%) нь үндсэн 6 баатарт шууд нэмэгдэнэ. Төв суудалд Сүн Цзы / Жугэ Лян суувал дайсны DEF -10% буурна.
- 2. "Үнэнч Байдлын Түвшин" (Affinity Lv.1 → Lv.10): Хамт тулалдах (+10), Соёлын бэлэг өгөх (Айраг, Цагаан шонхор, Алтан эмээл г.м. соёл таарвал 2x оноо), Түүхэн асуултад хариулах (+50). Lv.10 "Мөнхийн Тангараг" (Soul Oath): Бүх стат +12%, Live2D галт хүрээ, тулаанд 1 удаа 30% амьтай эргэн амилна.
- 3. 7 Эрдэнэсийн Механик (Endowment Effect & Sunk Cost):
  (1) Дархны Тамга ("Эзэмшигч: [Нэр] · Огноо") & SS Зэвсэгт Нэр Өгөх
  (2) 100% Залгамжлалын Систем (Zero-Waste Gear & Star Refinement Transfer)
  (3) Мэдрэхүйн Таашаал (Live2D Breathing, Heavy Steel Clank SFX & Haptic Vibration)
  (4) Домогт Түүх ба Гарал Үүсэл (Item Lore & Historical Provenance)
  (5) Дотно Харилцаа (Affinity Lv.1–10)
  (6) Хязгаарлагдмал Цувралын Дугаарлалт (Limited Serial Numbers #007/100)
  (7) Ашиглагдахгүй Картыг Үнэ Цэнтэй Болгох (Их Хуралдайн Танхим 10%–20% Stat Transfer)
`;
    const blob = new Blob([doc], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HistoricalConquerors_Master_TDD_Phase1.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-slate-950 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <span>БҮЛЭГ 19 · ЭХНИЙ ДААЛГАВРЫН 12 БАРИМТ БИЧИГ</span>
            <span>·</span>
            <span>БҮЛЭГ 17 · A–I СТАНДАРТ ТАЙЛАН</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white font-display tracking-wide">
            Historical Conquerors · Системийн Архитектур, Combat TDD & Чанарын Хяналтын Төв
          </h2>
        </div>

        <button
          type="button"
          onClick={handleDownloadMasterTDD}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Master TDD (.md) Татах
        </button>
      </div>

      {/* Navigation Tabs for all 12 Deliverables */}
      <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center gap-1.5">
        {(
          [
            {
              id: 'd1-d3-requirements',
              label: '1–3. Шаардлагын Ангилал & Зөрчил',
            },
            {
              id: 'd4-d6-d11-arch',
              label: '4, 5, 6, 11. Архитектур, Folder & Core Loop',
            },
            {
              id: 'd7-combat-tdd',
              label: '7. Combat System TDD & Тооцоолуур',
            },
            {
              id: 'd8-d9-schema-db',
              label: '8 & 9. Hero Schema Validator & DB',
            },
            {
              id: 'd10-d12-roadmap-qa',
              label: '10 & 12. Roadmap, QA (10/10) & Шалгуур',
            },
            {
              id: 'signoff-decisions',
              label: 'Баталгаажуулах Шийдвэрүүд (Sign-Off)',
            },
          ] as { id: DeliverableTabId; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? 'bg-amber-400 text-slate-950 font-semibold'
                : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Deliverable Content Area */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* TAB 1: DELIVERABLES 1, 2, 3 */}
        {activeTab === 'd1-d3-requirements' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Deliverable 2A: Confirmed Requirements */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 font-semibold">
                    ДААЛГАВАР 2А · БАТАЛГААЖСАН (§2)
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">
                  Өөрчилж үл болох 12 үндсэн шийдвэр
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                  <li>· Тоглоомын нэр: Historical Conquerors</li>
                  <li>· Платформ: Android & iOS (Mobile Safe Area, Touch, LOD)</li>
                  <li>· Хөдөлгүүр: Unity 6 + C# + Universal Render Pipeline (URP)</li>
                  <li>· Төрөл: 2.5D Pop-Out Tactical Card + Collectible Hero + Gacha Strategy RPG</li>
                  <li>· Тулааны талбар: 2×3 (Урд 3, Хойд 3 = 6 карт) vs 2×3 Дайсны талбар (6v6)</li>
                  <li>· 4 Шатарчилсан Стратеги: 3 Баганын Халхавч/Зүсэлт · Газрын 6 Нүдний Бонус · 1➡️6 Цохилтын Дараалал · Тулаан Дундах Сэлгээ</li>
                  <li>· 7 Дахь Нууц Зэвсэг (6 Домогт Сүлд ба Хүлэг): Manual (Гараар дарах) / Auto горимтой, 1★–5★ одтой (Хар Сүлд, Цагаан Сүлд, Алтан Бүргэд, Алтан Луу, Анубис, Галт Арслан)</li>
                  <li>· 12 Амьд Тулааны Талбар (Dynamic Battlefield) & Клан Дайны 12 Хот: Газар орон ба цаг агаарын эффект нь карт бүрт 🔼 +20%..+35% бонус эсвэл 🔽 -15%..-20% саад өгнө</li>
                  <li>· Баатрын тоо: 180 түүхэн баатар (40 Үндсэн + 140 Өргөтгөсөн) · 4 Бүлэг</li>
                  <li>· Зэрэглэл (Rarity): D, C, B, A, S, SS (6 шатлал)</li>
                  <li>· Эрин үе (Era Unlock): Sequential (Дараалсан)</li>
                  <li>· Агуулгын чиглэл: Hybrid (Historical Campaign + What-If)</li>
                  <li>· Бусад горим: Boss Battle, World Boss, PvP, Clan War</li>
                  <li>· Gacha Pity: 10 / 30 / 80 Pull баталгаа + Server Validation</li>
                </ul>
              </div>

              {/* Deliverable 2B: Unresolved Requirements */}
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-sky-400 font-semibold">
                    ДААЛГАВАР 2Б · ШИЙДВЭРЛЭГДЭЭГҮЙ ТОДРУУЛГА
                  </span>
                  <HelpCircle className="w-4 h-4 text-sky-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">
                  Таамаглан кодчилж болохгүй 5 өгөгдөл (§3)
                </h3>
                <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                  <li>
                    <strong>1. 4 Faction-ийн албан ёсны нэр ба Давуу тал:</strong> Ямар 4 түүхэн бүсчлэл/эзэнт гүрэн байх ба Rock-Paper-Scissors давуу тал бий эсэх.
                  </li>
                  <li>
                    <strong>2. 40 Баатрын эх жагсаалт:</strong> Баатар тус бүрийн ID, Нэр, Rarity, Class, Skill тодорхойлолт.
                  </li>
                  <li>
                    <strong>3. Formation 4 ба 5 дахь үүр нээгдэх Level:</strong> Тоглогчийн хэддүгээр түвшинд 4 болон 5 дахь баатрын слот нээгдэх.
                  </li>
                  <li>
                    <strong>4. Sequential Era жагсаалт:</strong> Түүхэн эрин үеүдийн дараалал болон Era тус бүрийн Stage тоо.
                  </li>
                  <li>
                    <strong>5. Gacha Магадлалын Хүснэгт (Нийлбэр = 100%):</strong> D, C, B, A, S, SS тус бүрийн суурь хувь.
                  </li>
                </ul>
              </div>

              {/* Deliverable 3: Detected Conflicts */}
              <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-400 font-semibold">
                    ДААЛГАВАР 3 · ИЛЭРСЭН ЗӨРЧИЛТЭЙ ӨГӨГДӨЛ (§3)
                  </span>
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">
                  Ил тод мэдээлэх ёстой 3 логик зөрчил
                </h3>
                <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                  <div>
                    <strong className="text-amber-300">
                      Зөрчил А (40 Баатар ÷ 6 Rarity vs §9 Rarity Count):
                    </strong>{' '}
                    40 нь 6-д бүхэл хуваагдахгүй (40 / 6 = 6.66). Бүлэг 9-д{' '}
                    <em>"Одоогийн rarity count-ийн зөрүүг шийдвэрлээгүй байхад баатрын зэрэглэлийг өөрчилж болохгүй"</em>{' '}
                    тул пирамид тархалт (`SS:4, S:8, A:10, B:8, C:6, D:4 = 40`)-ыг батлуулах шаардлагатай.
                  </div>
                  <div>
                    <strong className="text-amber-300">
                      Зөрчил Б (Gacha 10 / 30 / 80 Pull Pity Давхцал):
                    </strong>{' '}
                    30 дахь pull нь 10 ба 30-д зэрэг, 80 дахь pull нь 10 ба 80-д зэрэг хуваагдана.
                    Нэг таталтаар 2 баталгаа зэрэг дуудагдахад аль нь түрүүлж биелэх (`Priority + Carry-Over`) дүрмийг тогтоох ёстой.
                  </div>
                  <div>
                    <strong className="text-amber-300">
                      Зөрчил В ("3D Tactical Action RPG" vs "Turn-Based"):
                    </strong>{' '}
                    Тоглоомын үндсэн механик нь Turn-Based Tactical Combat (§2) тул "Action" нь 3D камерын
                    хөдөлгөөн, ур чадварын кинематик үзүүлбэр (Visual Layer) байж, тооцоолол нь 100% Turn-Based байх нь зүйтэй.
                  </div>
                </div>
              </div>
            </div>

            {/* Deliverable 1: Complete 10-System Classification & Section 7 Logic Criteria */}
            <div className="border border-slate-800 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 text-xs font-semibold text-slate-200">
                ДААЛГАВАР 1 · БҮХ ШААРДЛАГЫГ СИСТЕМЭЭР НЬ АНГИЛСАН МАТРИЦ (Бүлэг 7-ийн 11 Асуултын Шалгууртай)
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950/90 text-slate-400 border-b border-slate-800">
                      <th className="py-2.5 px-3">Систем</th>
                      <th className="py-2.5 px-3">Эхлэх / Дуусах Нөхцөл</th>
                      <th className="py-2.5 px-3">Ашиглах / Өөрчлөх Өгөгдөл</th>
                      <th className="py-2.5 px-3">Давхар Үйлдэл, Сүлжээ Тасралт & Сэргээлт</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-300">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">1. Tactical Combat (2×3 / 6v6)</td>
                      <td className="py-2.5 px-3">2×3 Formation (6 карт + 1➡️6 дараалал) батлагдахад эхэлж, нэг талын HP=0 эсвэл Round 30 хүрэхэд дуусна.</td>
                      <td className="py-2.5 px-3">BattleSeed, 2x3 GridState, TileBuffs, AttackOrder(1..6), HP, Rage, FrontlineBlock.</td>
                      <td className="py-2.5 px-3">TurnActionId ба TacticalSwap команд давхардлыг блоклоно; App унтарвал Seed-ээр яг тухайн ээлжээс сэргээнэ.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">2. Hero Collection & Progression</td>
                      <td className="py-2.5 px-3">Баатар дуудагдах эсвэл Level/Star/Awakening ахиулах хүсэлтээр эхэлж, Server DB Commit хийгдэхэд дуусна.</td>
                      <td className="py-2.5 px-3">HeroDataSO (40 баатар), PlayerHeroInstance → Level, Star(1–6), Awakening(0–5).</td>
                      <td className="py-2.5 px-3">HeroDataSO.ValidateSchema(); Rarity cap болон материалын үлдэгдлийг сервер дээр давхар шалгана.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">3. Gacha & Pity (10/30/80)</td>
                      <td className="py-2.5 px-3">Pull товч дарагдаж TxUUID үүсэхэд эхэлж, Server RNG + AuditLog бичигдэн Client-д харуулахад дуусна.</td>
                      <td className="py-2.5 px-3">BannerId, PullCount, PityState → Currency(-), PityCounters, HeroInventory(+).</td>
                      <td className="py-2.5 px-3">IdempotencyKey-ээр давхар таталтыг 100% хаана; сүлжээ тасарвал дахин холбогдоход `PendingTxReceipt`-ийг уншина.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">4. Historical & What-If Campaign</td>
                      <td className="py-2.5 px-3">Өмнөх Era/Stage дууссан + Energy хүрэлцээтэй үед эхэлж, Battle Verification дуусахад шагнал олгоно.</td>
                      <td className="py-2.5 px-3">EraId (Sequential), StageId, ModeType → StageClearMap, FirstClearFlag, Energy.</td>
                      <td className="py-2.5 px-3">Historical ба What-If прогресс тусдаа хүснэгтэд хадгалагдана; First-Clear шагнал зөвхөн 1 удаа олгогдоно.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">5. Boss & World Boss</td>
                      <td className="py-2.5 px-3">Boss цонх нээгдэж оролдлого эхлэхэд; Boss HP=0, хугацаа дуусах эсвэл баг ялагдахад дуусна.</td>
                      <td className="py-2.5 px-3">BossPhaseConfig, EnrageTurn → BossGlobalHP, PlayerDamageLog, DropTable.</td>
                      <td className="py-2.5 px-3">World Boss дээр Damage Log-ийг сервер шалгаж, `RewardClaimedFlag`-аар давхар шагнал авахаас сэргийлнэ.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">6. PvP Arena & Anti-Cheat</td>
                      <td className="py-2.5 px-3">Matchmaking-аар өрсөлдөгчийн Defense Formation татагдахад эхэлж, Server Replay шалгаснаар дуусна.</td>
                      <td className="py-2.5 px-3">AttackerDeck, DefenderDeck, BattleSeed → EloRating, ArenaRank, SeasonReward.</td>
                      <td className="py-2.5 px-3">Client зөвхөн `ActionInputs + Seed` илгээнэ; сервер тулааныг дахин тооцоолж ялалтыг баталгаажуулна (§10).</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">7. Clan & Clan War</td>
                      <td className="py-2.5 px-3">Clan гишүүний эрх (Permission) шалгагдаж эхэлнэ; Долоо хоног тутмын Weekly Reset-ээр цикл шинэчлэгдэнэ.</td>
                      <td className="py-2.5 px-3">ClanId, MemberRole, WarNodeId → ContributionPoints, ClanTreasury, WarScore.</td>
                      <td className="py-2.5 px-3">RBAC эрхийн шалгалт (`Leader / Officer / Member`); Weekly Reset үед атомик транзакцаар шагнал тараана.</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-white">8. Save / Load & Migration</td>
                      <td className="py-2.5 px-3">Тоглоом нээгдэх эсвэл чухал төлөв өөрчлөгдөхөд эхэлж, SHA-256 Checksum баталгаажсанаар дуусна.</td>
                      <td className="py-2.5 px-3">SaveEnvelope (SchemaVersion, Timestamp) → Local `.sav` + `.bak` + Cloud Sync.</td>
                      <td className="py-2.5 px-3">Файл гэмтвэл `.bak`-аас сэргээнэ; хуучин хувилбар байвал `MigrationPipeline (v1→v2)` ажиллана (§12).</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: DELIVERABLES 4, 5, 6, 11 */}
        {activeTab === 'd4-d6-d11-arch' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Deliverable 5: Unity 6 Folder Structure */}
              <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                  <FolderTree className="w-4 h-4" />
                  <span>ДААЛГАВАР 5 · UNITY 6 PROJECT FOLDER STRUCTURE (.asmdef)</span>
                </div>
                <pre className="text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto">
{`Assets/
└── _HistoricalConquerors/
    ├── Core/                           # [HC.Core.asmdef]
    │   ├── Deterministic/              # SeededPRNG.cs, FixedMath.cs
    │   ├── DependencyInjection/        # ServiceLocator.cs, IService.cs
    │   ├── Events/                     # EventBus.cs, DisposableSubscription.cs
    │   └── Logging/                    # GameAuditLogger.cs, Result.cs
    ├── Data/                           # [HC.Data.asmdef]
    │   ├── Heroes/                     # HeroDataSO.cs, RarityVisualConfigSO.cs
    │   ├── Skills/                     # SkillDataSO.cs, GridTargetPatternSO.cs
    │   ├── Campaigns/                  # EraDataSO.cs, StageDataSO.cs (Hist & WhatIf)
    │   └── Validation/                 # AssetIntegrityValidator.cs
    ├── Domain/                         # [HC.Domain.asmdef] (Pure C# - NO MonoBehaviour)
    │   ├── Combat/                     # CombatCalculationService.cs, BattleGrid3x3.cs
    │   ├── TurnSystem/                 # TurnOrderQueue.cs, StatusEffectEngine.cs
    │   ├── Gacha/                      # GachaPityEngine.cs, ProbabilityTableValidator.cs
    │   ├── Modes/                      # CampaignRules.cs, BossPhaseController.cs
    │   └── SaveMigration/              # SaveEnvelope.cs, SaveMigrationService.cs
    ├── Infrastructure/                 # [HC.Infrastructure.asmdef]
    │   ├── Network/                    # AuthoritativeApiClient.cs, IdempotencyToken.cs
    │   └── Persistence/                # AtomicFileSaveRepository.cs, ChecksumVerifier.cs
    ├── Presentation/                   # [HC.Presentation.asmdef] (Unity 6 URP & UI)
    │   ├── UI/
    │   │   ├── Cards/                  # HistoricalHeroCardView.cs, UICardShineController.cs
    │   │   ├── Shaders/                # CardFrameShineURP.shader
    │   │   └── Common/                 # AsyncSafeButton.cs (Debounce + Loading State)
    │   └── Battle3D/                   # HeroActor3DView.cs, VFXObjectPool.cs
    └── Tests/
        ├── EditMode/                   # [HC.Tests.EditMode.asmdef] (Unit & Boundary Tests)
        └── PlayMode/                   # [HC.Tests.PlayMode.asmdef] (Integration & UI Tests)`}
                </pre>
              </div>

              {/* Deliverables 4, 6, 11 */}
              <div className="lg:col-span-6 space-y-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                    <GitBranch className="w-4 h-4" />
                    <span>ДААЛГАВАР 4 & 11 · SYSTEM ARCHITECTURE & MODULE DEPENDENCY DIAGRAM</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Тоглоомын архитектур нь <strong>Clean Onion / Modular Assembly</strong> зарчмаар
                    зохион байгуулагдсан. <code className="text-amber-300">HC.Domain</code> доторх
                    тулааны болон Gacha-ийн логик нь C# сервер болон Unity Client дээр яг ижил кодоор
                    ажиллах боломжтой (Zero Engine Dependency).
                  </p>
                  <pre className="text-xs font-mono text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800 overflow-x-auto">
{`┌─────────────────────────────────────────────────────────────────┐
│ HC.Presentation (UI Cards, URP Shaders, 3D Animation, Audio)    │
└───────────────┬─────────────────────────────────┬───────────────┘
                │ (Commands / IReadOnlyState)     │
                ▼                                 ▼
┌───────────────────────────────────┐ ┌───────────────────────────┐
│ HC.Domain (Combat, Grid3x3, Pity) │ │ HC.Infrastructure (Net/IO)│
└───────────────┬───────────────────┘ └───────────┬───────────────┘
                │                                 │
                ▼                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│ HC.Data (Validated HeroDataSO, SkillDataSO, EraDataSO)          │
└───────────────────────────────┬─────────────────────────────────┘
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│ HC.Core (SeededPRNG, Guard, Result<T>, DisposableEventBus)      │
└─────────────────────────────────────────────────────────────────┘`}
                  </pre>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                    <Cpu className="w-4 h-4" />
                    <span>ДААЛГАВАР 6 · CORE GAME LOOP (Үндсэн Тоглолтын Цикл)</span>
                  </div>
                  <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                    <li>
                      <strong>Citadel Hub:</strong> Sequential Era эсвэл What-If / Boss / PvP / Clan горим сонгох.
                    </li>
                    <li>
                      <strong>2×3 (6v6) Tactical Formation:</strong> Тоглогч өөрийн 2×3 (Урд 3, Хойд 3) талбарт 6 картыг байрлуулж, газрын нүдний хүч (Тэргүүн шугам DEF+25%, Хааны Орд Rage 2x, Жигүүр SPD+20%) болон 1➡️6 цохилтын дарааллыг тохируулах.
                    </li>
                    <li>
                      <strong>Turn-Based Combat Execution:</strong> SPD эрэмбээр ээлж авч Basic Attack (+Rage) болон Ultimate (100 Rage) чадварыг гүйцэтгэх (Logic нь түрүүлж тооцоологдож, 3D Animation нь дараа нь тоглоно).
                    </li>
                    <li>
                      <strong>Server Verification & Progression:</strong> Сервер тулааны үр дүнг баталгаажуулж шагнал олгох ба баатрын Level, Star (1–6★), Awakening ахиулж шинэ эрин нээх.
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DELIVERABLE 7 · COMBAT SYSTEM TDD & DETERMINISTIC SIMULATOR */}
        {activeTab === 'd7-combat-tdd' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                  <Calculator className="w-4 h-4" />
                  <span>ДААЛГАВАР 7 · COMBAT SYSTEM TDD (§8 Математик Баталгаажуулалт)</span>
                </div>
                <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono">
                    <div className="text-amber-300 font-semibold">1. Dodge Check (Хязгаар: [0%..75%]):</div>
                    <div>Roll_1 = SeededPRNG.NextFloat(0, 100)</div>
                    <div>IsDodged = Roll_1 &lt; Clamp(Defender.DodgePct - Attacker.AccuracyPct, 0, 75)</div>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono">
                    <div className="text-amber-300 font-semibold">2. Raw Damage & Defense Mitigation (K = 1500):</div>
                    <div>RawDmg = Attacker.ATK * (SkillMultiplierPct / 100.0)</div>
                    <div>Mitigation = 1500.0 / (1500.0 + max(0, Defender.DEF))</div>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono">
                    <div className="text-amber-300 font-semibold">3. Critical Hit, Shield Absorption & Minimum Damage (1):</div>
                    <div>PostMitDmg = max(1, round(RawDmg * Mitigation * (IsCrit ? CritDmgPct/100 : 1)))</div>
                    <div>ShieldAbsorbed = min(Defender.Shield, PostMitDmg)</div>
                    <div>FinalHPDmg = PostMitDmg - ShieldAbsorbed</div>
                  </div>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 font-mono">
                    <div className="text-amber-300 font-semibold">4. Rage & Turn Order Rules:</div>
                    <div>TurnPriority = EffectiveSPD * 1000 + (9 - GridSlotIndex)</div>
                    <div>Rage Cap = 100 · Basic Attack = +25 (+35 on Crit) · Taking HP Damage = +15</div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Интерактив Combat Calculation Service Туршигч
                  </span>
                  <span className="text-xs font-mono text-amber-300">
                    PRNG Seed: #{combatInput.seed}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <label className="space-y-1">
                    <span className="text-slate-400">Attacker ATK</span>
                    <input
                      type="number"
                      min={1}
                      value={combatInput.attackerAtk}
                      onChange={(e) =>
                        setCombatInput((p) => ({
                          ...p,
                          attackerAtk: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-slate-400">Skill Mult (%)</span>
                    <input
                      type="number"
                      min={0}
                      value={combatInput.skillMultiplierPct}
                      onChange={(e) =>
                        setCombatInput((p) => ({
                          ...p,
                          skillMultiplierPct: Math.max(
                            0,
                            Number(e.target.value) || 0
                          ),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-slate-400">Defender DEF</span>
                    <input
                      type="number"
                      min={0}
                      value={combatInput.defenderDef}
                      onChange={(e) =>
                        setCombatInput((p) => ({
                          ...p,
                          defenderDef: Math.max(0, Number(e.target.value) || 0),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-slate-400">Defender Shield</span>
                    <input
                      type="number"
                      min={0}
                      value={combatInput.defenderShield}
                      onChange={(e) =>
                        setCombatInput((p) => ({
                          ...p,
                          defenderShield: Math.max(
                            0,
                            Number(e.target.value) || 0
                          ),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-slate-400">Crit Rate (%)</span>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={combatInput.critRatePct}
                      onChange={(e) =>
                        setCombatInput((p) => ({
                          ...p,
                          critRatePct: Math.max(
                            0,
                            Math.min(100, Number(e.target.value) || 0)
                          ),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>

                  <label className="space-y-1">
                    <span className="text-slate-400">PRNG Seed</span>
                    <input
                      type="number"
                      min={1}
                      value={combatInput.seed}
                      onChange={(e) =>
                        setCombatInput((p) => ({
                          ...p,
                          seed: Math.max(1, Number(e.target.value) || 1),
                        }))
                      }
                      className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-amber-300"
                    />
                  </label>
                </div>

                <div className="p-3.5 bg-slate-900 border border-slate-800 rounded-lg grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
                  <div>
                    <div className="text-slate-400 text-[11px]">Raw Damage</div>
                    <div className="text-white font-bold text-sm">
                      {combatResult.rawDamage}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-[11px]">Mitigation</div>
                    <div className="text-sky-300 font-bold text-sm">
                      {(combatResult.mitigationFactor * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-[11px]">Shield Шийдэл</div>
                    <div className="text-emerald-300 font-bold text-sm">
                      -{combatResult.shieldAbsorbed}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400 text-[11px]">Эцсийн HP Dmg</div>
                    <div className="text-amber-400 font-bold text-sm">
                      {combatResult.isDodged
                        ? 'DODGED (0)'
                        : `${combatResult.finalHpDamage} ${
                            combatResult.isCrit ? '(CRIT!)' : ''
                          }`}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DELIVERABLES 8 & 9 · HERO SCHEMA VALIDATOR & DATABASE ARCHITECTURE */}
        {activeTab === 'd8-d9-schema-db' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Interactive Hero Schema Validator Sandbox (§9) */}
              <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-amber-400 font-semibold">
                    ДААЛГАВАР 8 · HERO DATA SCHEMA VALIDATOR (§9 Туршигч)
                  </span>
                  <span
                    className={`text-xs font-mono font-bold ${
                      validationErrors.length === 0
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {validationErrors.length === 0
                      ? 'VALID SCHEMA (0 Errors)'
                      : `REJECTED (${validationErrors.length} Errors)`}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <label className="space-y-1">
                    <span className="text-slate-400">Hero ID</span>
                    <input
                      type="text"
                      value={validatorTestInput.heroId}
                      onChange={(e) =>
                        setValidatorTestInput((p) => ({
                          ...p,
                          heroId: e.target.value,
                        }))
                      }
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-400">Name</span>
                    <input
                      type="text"
                      value={validatorTestInput.name}
                      onChange={(e) =>
                        setValidatorTestInput((p) => ({
                          ...p,
                          name: e.target.value,
                        }))
                      }
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-md text-white"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-400">Rarity (D..SS)</span>
                    <input
                      type="text"
                      value={validatorTestInput.rarity}
                      onChange={(e) =>
                        setValidatorTestInput((p) => ({
                          ...p,
                          rarity: e.target.value.toUpperCase(),
                        }))
                      }
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-amber-300"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-400">Base HP (&gt;0)</span>
                    <input
                      type="number"
                      value={validatorTestInput.hp}
                      onChange={(e) =>
                        setValidatorTestInput((p) => ({
                          ...p,
                          hp: Number(e.target.value),
                        }))
                      }
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="text-slate-400">Speed [50..300]</span>
                    <input
                      type="number"
                      value={validatorTestInput.spd}
                      onChange={(e) =>
                        setValidatorTestInput((p) => ({
                          ...p,
                          spd: Number(e.target.value),
                        }))
                      }
                      className="w-full px-2 py-1.5 bg-slate-900 border border-slate-700 rounded-md font-mono text-white"
                    />
                  </label>
                  <label className="flex items-center gap-2 pt-5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={validatorTestInput.isDuplicateId}
                      onChange={(e) =>
                        setValidatorTestInput((p) => ({
                          ...p,
                          isDuplicateId: e.target.checked,
                        }))
                      }
                      className="rounded border-slate-700"
                    />
                    <span className="text-slate-300">Давхардсан ID тест</span>
                  </label>
                </div>

                {/* Quick Negative Test Triggers */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setValidatorTestInput((p) => ({
                        ...p,
                        hp: -500,
                        rarity: 'SSS_INVALID',
                      }))
                    }
                    className="px-2.5 py-1 text-xs bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/30 rounded-md transition-colors"
                  >
                    Буруу өгөгдөл симуляци хийх (HP = -500, Rarity = SSS)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setValidatorTestInput({
                        heroId: 'HERO_001_CHINGGIS_KHAN',
                        name: 'Чингис Хаан',
                        rarity: 'SS',
                        hp: 18450,
                        atk: 2680,
                        def: 1420,
                        spd: 148,
                        basicSkillId: 'SK_001_BASIC',
                        ultSkillId: 'SK_001_ULT',
                        isDuplicateId: false,
                      })
                    }
                    className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md transition-colors"
                  >
                    Зөв өгөгдөл сэргээх
                  </button>
                </div>

                {/* Validation Result Box */}
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
                  {validationErrors.length === 0 ? (
                    <div className="text-emerald-400">
                      ✓ Unique ID, Required Fields, Range, Reference шалгалтууд 100% амжилттай.
                    </div>
                  ) : (
                    validationErrors.map((err, i) => (
                      <div key={i} className="text-rose-400">
                        ✕ {err}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Deliverable 9: Database & Save Migration Architecture */}
              <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                  <Database className="w-4 h-4" />
                  <span>ДААЛГАВАР 9 · DATABASE & SAVE MIGRATION ARCHITECTURE (§10 & §12)</span>
                </div>
                <pre className="text-xs font-mono text-slate-300 bg-slate-900 p-3 rounded-lg border border-slate-800 overflow-x-auto leading-relaxed">
{`-- Server-Authoritative Relational Schema (PostgreSQL)
CREATE TABLE players (
    player_id UUID PRIMARY KEY,
    level INT NOT NULL DEFAULT 1 CHECK (level >= 1 AND level <= 100),
    xp BIGINT NOT NULL DEFAULT 0 CHECK (xp >= 0),
    unlocked_era INT NOT NULL DEFAULT 1,
    save_schema_version INT NOT NULL DEFAULT 2
);

CREATE TABLE player_heroes (
    instance_id UUID PRIMARY KEY,
    player_id UUID NOT NULL REFERENCES players(player_id),
    hero_id VARCHAR(64) NOT NULL,
    level INT NOT NULL DEFAULT 1,
    star_level INT NOT NULL DEFAULT 1 CHECK (star_level BETWEEN 1 AND 6),
    awakening_tier INT NOT NULL DEFAULT 0 CHECK (awakening_tier BETWEEN 0 AND 5),
    UNIQUE (player_id, hero_id)
);

CREATE TABLE gacha_pity_ledgers (
    player_id UUID NOT NULL REFERENCES players(player_id),
    banner_id VARCHAR(64) NOT NULL,
    pity_10 INT NOT NULL DEFAULT 0 CHECK (pity_10 BETWEEN 0 AND 10),
    pity_30 INT NOT NULL DEFAULT 0 CHECK (pity_30 BETWEEN 0 AND 30),
    pity_80 INT NOT NULL DEFAULT 0 CHECK (pity_80 BETWEEN 0 AND 80),
    PRIMARY KEY (player_id, banner_id)
);

CREATE TABLE economy_audit_logs (
    tx_id UUID PRIMARY KEY, -- Client Idempotency Key (Давхар гүйлгээг хаана)
    player_id UUID NOT NULL,
    action_type VARCHAR(32) NOT NULL,
    payload_json JSONB NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: DELIVERABLES 10 & 12 · ROADMAP, QA SUITE & ACCEPTANCE CRITERIA */}
        {activeTab === 'd10-d12-roadmap-qa' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="text-xs font-mono text-amber-400 font-semibold">
                  ДААЛГАВАР 10 · DEVELOPMENT ROADMAP (Хатуу Шатлалтай §18)
                </div>
                <ol className="text-xs text-slate-300 space-y-1.5 list-decimal list-inside leading-relaxed">
                  <li>
                    <strong>Phase 0 (Одоогийн шат):</strong> Шаардлага, Зөрчил, Архитектур, Combat TDD, Hero Schema, Card UI Design & URP Shader баталгаажуулалт.
                  </li>
                  <li>
                    <strong>Phase 1 (Core Prototype):</strong> `HC.Core`, `HC.Data` (`HeroDataSO` + Validator), `HC.Domain.Combat` (`3×3 Grid` + `CombatCalculationService`) + NUnit EditMode 10 ангиллын тест.
                  </li>
                  <li>
                    <strong>Phase 2 (Gacha & Economy Engine):</strong> 10/30/80 Pity State Machine, 100% Probability Validator, Idempotent Transaction & Audit Log.
                  </li>
                  <li>
                    <strong>Phase 3 (Save/Load & Migration):</strong> Versioned SaveEnvelope (`v1 → v2`), Atomic `.tmp`/`.bak` бичилт, SHA-256 Checksum.
                  </li>
                  <li>
                    <strong>Phase 4 (Campaign, What-If & Boss AI):</strong> Sequential Era Unlock, Boss Phase State Machine, Enrage & Drop Table Validator.
                  </li>
                  <li>
                    <strong>Phase 5 (3D Presentation, PvP & Clan War):</strong> Object Pooling, Addressables, Server Replay Verification, Mobile 60FPS QA.
                  </li>
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="text-xs font-mono text-emerald-400 font-semibold">
                  ДААЛГАВАР 12 · ЭХНИЙ PROTOTYPE-ИЙН ACCEPTANCE CRITERIA
                </div>
                <ul className="text-xs text-slate-300 space-y-1.5 leading-relaxed">
                  <li>
                    ✓ <strong>AC-01 (Data Integrity):</strong> 40 баатрын `HeroDataSO` нь `ValidateSchema()` шалгалтаар 0 алдаатай, давхардсан ID-гүй, бүх стат зөв мужид байх.
                  </li>
                  <li>
                    ✓ <strong>AC-02 (Deterministic 3×3 Combat):</strong> `3×3 Player` vs `3×3 Enemy` тулаан ижил `Seed` дээр 1,000 удаа ажиллахад яг ижил Turn дараалал болон HP үр дүн гаргах.
                  </li>
                  <li>
                    ✓ <strong>AC-03 (UI Card & URP Shader):</strong> `CardFrameShineURP.shader` нь 2.0 секунд тутамд зөвхөн картны хүрээний пиксел (`_MainTex.a &gt; 0`) дээгүүр ташуу гялбаа урсгаж, ScrollView (`RectMask2D`) дотор зөв огтлогдох.
                  </li>
                  <li>
                    ✓ <strong>AC-04 (QA Coverage):</strong> Бүлэг 15-ын 10 ангиллын тест (Happy Path, Invalid Input, Boundary, Null, Duplicate Action, Failure Recovery, Integration, Regression, Performance, Save/Load) бүгд бичигдсэн байх.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: INTERACTIVE SIGN-OFF GATE FOR SECTION 19 */}
        {activeTab === 'signoff-decisions' && (
          <div className="p-5 rounded-xl bg-slate-950 border border-amber-500/40 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">
                  Бүлэг 19 · Хэрэглэгчийн Хяналт ба Баталгаажуулалтын Самбар (Sign-Off Gate)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Эхний Prototype-ийн C# кодыг бичиж эхлэхээс өмнө доорх 4 тодорхойгүй/зөрчилтэй шийдвэрийг сонгож баталгаажуулна уу.
                </p>
              </div>
              <span className="text-xs font-mono text-amber-300">
                Төлөв: Хэрэглэгчийн баталгаажуулалт хүлээгдэж байна
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Decision 1 */}
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="font-semibold text-white">
                  1. 40 Баатрын Rarity (D–SS) Тооны Хуваарилалт (§9)
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rarityDist"
                      checked={decisions.rarityDistribution === 'PROPOSAL_A'}
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          rarityDistribution: 'PROPOSAL_A',
                        }))
                      }
                    />
                    <span className="text-slate-200">
                      <strong>[ТҮР САНАЛ А]</strong> SS:4, S:8, A:10, B:8, C:6, D:4 (Нийт 40 · Faction тус бүрд 10 баатар)
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="rarityDist"
                      checked={decisions.rarityDistribution === 'PROPOSAL_B'}
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          rarityDistribution: 'PROPOSAL_B',
                        }))
                      }
                    />
                    <span className="text-slate-300">
                      <strong>[ТҮР САНАЛ Б]</strong> SS:4, S:8, A:8, B:8, C:8, D:4 (Нийт 40)
                    </span>
                  </label>
                </div>
              </div>

              {/* Decision 2 */}
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="font-semibold text-white">
                  2. Gacha 10 / 30 / 80 Pity Давхцлын Дүрэм (§10)
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="pityRule"
                      checked={decisions.pityConflictRule === 'CARRY_OVER'}
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          pityConflictRule: 'CARRY_OVER',
                        }))
                      }
                    />
                    <span className="text-slate-200">
                      <strong>[ТҮР САНАЛ А · Carry-Over]</strong> 80 дахь pull дээр SS унаж, давхардсан 10-pull баталгаа 81 дэх pull руу шилжих
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="pityRule"
                      checked={decisions.pityConflictRule === 'SUPERSEDE'}
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          pityConflictRule: 'SUPERSEDE',
                        }))
                      }
                    />
                    <span className="text-slate-300">
                      <strong>[ТҮР САНАЛ Б · Supersede]</strong> Өндөр зэрэглэл (SS/S) нь бага баталгааг (10-pull) давхар биелүүлсэнд тооцож зэрэг тэглэх
                    </span>
                  </label>
                </div>
              </div>

              {/* Decision 3 */}
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="font-semibold text-white">
                  3. Formation 3–5 Баатрын Үүр Нээгдэх Level (§2)
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="formationLv"
                      checked={decisions.formationUnlockLevels === 'LV_1_15_30'}
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          formationUnlockLevels: 'LV_1_15_30',
                        }))
                      }
                    />
                    <span className="text-slate-200">
                      <strong>[ТҮР САНАЛ А]</strong> Lv.1 = 3 баатар · Lv.15 = 4 баатар · Lv.30 = 5 баатар
                    </span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="formationLv"
                      checked={decisions.formationUnlockLevels === 'LV_1_10_20'}
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          formationUnlockLevels: 'LV_1_10_20',
                        }))
                      }
                    />
                    <span className="text-slate-300">
                      <strong>[ТҮР САНАЛ Б]</strong> Lv.1 = 3 баатар · Lv.10 = 4 баатар · Lv.20 = 5 баатар
                    </span>
                  </label>
                </div>
              </div>

              {/* Decision 4 */}
              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="font-semibold text-white">
                  4. Combat Logic vs 3D Action Presentation (§8 & §13)
                </div>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="combatRule"
                      checked={
                        decisions.combatPresentationRule ===
                        'PURE_TURN_BASED_LOGIC'
                      }
                      onChange={() =>
                        setDecisions((p) => ({
                          ...p,
                          combatPresentationRule: 'PURE_TURN_BASED_LOGIC',
                        }))
                      }
                    />
                    <span className="text-slate-200">
                      <strong>[БАТАЛГААЖСАН СТАНДАРТ]</strong> 100% Deterministic Turn-Based Logic + 3D Cinematic Action Presentation
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
