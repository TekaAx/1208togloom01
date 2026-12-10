import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Smartphone,
  Sparkles,
  CheckCircle2,
  Trophy,
  Swords,
  Shield,
  Users,
  ShoppingBag,
  Home,
  X,
  ChevronRight,
  FolderPlus,
  FileCode,
} from 'lucide-react';
import {
  FACTION_META,
  HISTORICAL_HERO_CARDS,
  HeroCardData,
  RARITY_VISUAL_SPECS,
} from '../types/historicalConquerors';
import { ShaderConfig } from '../types/shader';
import {
  UnityScriptFile,
  getUnityReadyPrototypeFiles,
} from '../utils/unityReadyScripts';

interface MobilePortraitPrototypeSimulatorProps {
  config: ShaderConfig;
  selectedHero: HeroCardData;
  onSelectHero: (hero: HeroCardData) => void;
}

type MobileScreenState = 'HOME' | 'HERO_COLLECTION' | 'HERO_DETAILS' | 'QUEST_CENTER';
type QuestTabCategory = 'DAILY' | 'WEEKLY' | 'MAIN' | 'ACHIEVEMENT';

interface PrototypeQuestItem {
  id: string;
  category: QuestTabCategory;
  titleMn: string;
  conditionText: string;
  current: number;
  target: number;
  rewardLabel: string;
  rewardType: 'GOLD' | 'SHARD' | 'GEMS' | 'RELIC';
  rewardAmount: number;
  claimed: boolean;
}

const INITIAL_QUESTS: PrototypeQuestItem[] = [
  {
    id: 'q-daily-1',
    category: 'DAILY',
    titleMn: '3 тулаанд оролц',
    conditionText: 'Battle count = 3',
    current: 3,
    target: 3,
    rewardLabel: '500 Gold',
    rewardType: 'GOLD',
    rewardAmount: 500,
    claimed: false,
  },
  {
    id: 'q-daily-2',
    category: 'DAILY',
    titleMn: '1 Boss ял',
    conditionText: 'Boss victory = 1',
    current: 1,
    target: 1,
    rewardLabel: '10 Hero Shard',
    rewardType: 'SHARD',
    rewardAmount: 10,
    claimed: false,
  },
  {
    id: 'q-weekly-1',
    category: 'WEEKLY',
    titleMn: '5 карт цуглуул',
    conditionText: 'Owned heroes = 5',
    current: 4,
    target: 5,
    rewardLabel: '300 Gems',
    rewardType: 'GEMS',
    rewardAmount: 300,
    claimed: false,
  },
  {
    id: 'q-main-1',
    category: 'MAIN',
    titleMn: '1 Relic ол',
    conditionText: 'Relic obtained = 1',
    current: 1,
    target: 1,
    rewardLabel: 'Relic материал ×5',
    rewardType: 'RELIC',
    rewardAmount: 5,
    claimed: false,
  },
  {
    id: 'q-ach-1',
    category: 'ACHIEVEMENT',
    titleMn: 'Чингис хааныг Lv.80 болгох',
    conditionText: 'Hero Level >= 80',
    current: 80,
    target: 80,
    rewardLabel: '500 Gems',
    rewardType: 'GEMS',
    rewardAmount: 500,
    claimed: false,
  },
];

export const MobilePortraitPrototypeSimulator: React.FC<
  MobilePortraitPrototypeSimulatorProps
> = ({ config, selectedHero, onSelectHero }) => {
  const [mobileScreen, setMobileScreen] = useState<MobileScreenState>('HOME');
  const [questTab, setQuestTab] = useState<QuestTabCategory>('DAILY');
  const [quests, setQuests] = useState<PrototypeQuestItem[]>(INITIAL_QUESTS);
  const [gold, setGold] = useState(25000);
  const [gems, setGems] = useState(1200);
  const [shards, setShards] = useState(40);
  const [popupMessage, setPopupMessage] = useState<string | null>(null);

  const unityFiles = getUnityReadyPrototypeFiles(config);
  const [activeFileId, setActiveFileId] = useState<string>(unityFiles[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeUnityFile: UnityScriptFile =
    unityFiles.find((f) => f.id === activeFileId) || unityFiles[0];

  const handleCopyFile = async (file: UnityScriptFile) => {
    try {
      await navigator.clipboard.writeText(file.code);
      setCopiedId(file.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownloadFile = (file: UnityScriptFile) => {
    const blob = new Blob([file.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleClaimQuest = (questId: string) => {
    const target = quests.find((q) => q.id === questId);
    if (!target) return;

    if (target.claimed) {
      setPopupMessage('Энэ даалгаврын шагналыг аль хэдийн авсан байна.');
      return;
    }

    if (target.current < target.target) {
      // Simulate progress increment for testing
      setQuests((prev) =>
        prev.map((q) =>
          q.id === questId
            ? { ...q, current: Math.min(q.target, q.current + 1) }
            : q
        )
      );
      return;
    }

    setQuests((prev) =>
      prev.map((q) => (q.id === questId ? { ...q, claimed: true } : q))
    );

    if (target.rewardType === 'GOLD') setGold((g) => g + target.rewardAmount);
    if (target.rewardType === 'GEMS') setGems((g) => g + target.rewardAmount);
    if (target.rewardType === 'SHARD') setShards((s) => s + target.rewardAmount);

    setPopupMessage(
      `Даалгавар биеллээ: "${target.titleMn}"\nШагнал: +${target.rewardLabel} амжилттай олгогдлоо!`
    );
  };

  const raritySpec = RARITY_VISUAL_SPECS[selectedHero.rarity];
  const factionMeta = FACTION_META[selectedHero.faction];
  const filteredQuests = quests.filter((q) => q.category === questTab);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-slate-950 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <span>ЭХНИЙ PROTOTYPE (6 ЗОРИЛТ)</span>
            <span>·</span>
            <span>1080 × 1920 PORTRAIT UI</span>
            <span>·</span>
            <span>ШУУД UNITY РУУ ХУУЛАХ 6 ФАЙЛ</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white font-display tracking-wide">
            Historical Conquerors · 1080×1920 Босоо Prototype Симулятор & Шууд Ажиллах Unity 6 Кодууд
          </h2>
        </div>

        {/* 6 Prototype Goals Status Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-400 font-mono">
          <span>✓ 1. Home UI</span>
          <span>·</span>
          <span>✓ 2. Чингис Хаан Карт</span>
          <span>·</span>
          <span>✓ 3. CardFrame Shine</span>
          <span>·</span>
          <span>✓ 4. Hero Details</span>
          <span>·</span>
          <span>✓ 5. Quests</span>
          <span>·</span>
          <span>✓ 6. 1080×1920</span>
        </div>
      </div>

      {/* Main 12-Column Grid: Left (5 cols) = 1080x1920 Portrait Phone Simulator | Right (7 cols) = Copy-Paste Unity 6 Scripts */}
      <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (5 cols): 1080x1920 Portrait Mobile Simulator */}
        <div className="lg:col-span-5 flex flex-col items-center space-y-3">
          {/* Quick Screen Switcher Pills */}
          <div className="w-full flex flex-wrap items-center justify-between gap-1.5 p-1.5 bg-slate-950 border border-slate-800 rounded-lg">
            {(
              [
                { id: 'HOME', label: '02_Home' },
                { id: 'HERO_COLLECTION', label: 'Hero Collection' },
                { id: 'HERO_DETAILS', label: 'Hero Details' },
                { id: 'QUEST_CENTER', label: 'Quest Center' },
              ] as { id: MobileScreenState; label: string }[]
            ).map((scr) => (
              <button
                key={scr.id}
                type="button"
                onClick={() => setMobileScreen(scr.id)}
                className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mobileScreen === scr.id
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {scr.label}
              </button>
            ))}
          </div>

          {/* 9:16 Portrait Android Phone Frame (Simulating 1080x1920 Canvas Scaler) */}
          <div className="relative w-full max-w-[360px] h-[640px] bg-slate-950 border-4 border-slate-800 rounded-[28px] shadow-2xl overflow-hidden flex flex-col justify-between select-none">
            {/* 1. TopBarPanel & PlayerProfilePanel (4 Currencies + Crest Fragments) */}
            <div className="bg-slate-900/95 border-b border-slate-800 px-3.5 py-2.5 space-y-1.5 shrink-0">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-amber-300 font-bold">
                  Lv.25 Хаантан · 🇲🇳 №1 Сүбээдэй
                </span>
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="text-amber-300">
                    🪙 {gold.toLocaleString()}
                  </span>
                  <span className="text-sky-300">
                    💎 {gems.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
                <span className="text-emerald-400">🎖️ Medal: 1,200</span>
                <span className="text-blue-400">⚔️ Arena: 800</span>
                <span className="text-purple-300">🚩 Crest: {shards}</span>
              </div>
            </div>

            {/* 2. Center Dynamic Panel Viewport */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 relative">
              {/* SCREEN A: HOME VIEW */}
              {mobileScreen === 'HOME' && (
                <div className="space-y-3">
                  {/* EventPanel Banner */}
                  <div className="p-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-slate-900 to-slate-900 border border-amber-500/30 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono text-amber-300">
                        EVENT PANEL · SEASON 1
                      </div>
                      <div className="text-xs font-bold text-white">
                        Их Монгол Улсын Эрин Нээгдлээ
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileScreen('QUEST_CENTER')}
                      className="px-2.5 py-1 text-[11px] font-semibold bg-amber-400 text-slate-950 rounded-md whitespace-nowrap shrink-0"
                    >
                      Даалгавар →
                    </button>
                  </div>

                  {/* HeroCard.prefab Instance in Center of Home */}
                  <div className="flex flex-col items-center">
                    <div className="text-[11px] font-mono text-slate-400 mb-1.5">
                      HeroCard.prefab (Дарж Hero Details нээнэ үү)
                    </div>

                    {/* Interactive HeroCard.prefab Replica with CardFrame Shine */}
                    <button
                      type="button"
                      onClick={() => setMobileScreen('HERO_DETAILS')}
                      className="group relative w-[235px] h-[330px] rounded-2xl overflow-hidden text-left transition-transform duration-150 hover:scale-[1.02] focus:outline-none"
                      style={{
                        border: `3px solid ${raritySpec.framePrimaryHex}`,
                        boxShadow: `0 0 24px -4px ${config.shineColor}44`,
                      }}
                    >
                      {/* 1. CardBackground */}
                      <div className="absolute inset-0 bg-slate-950" />

                      {/* 2. HeroPortrait (NO SHADER ON PORTRAIT!) */}
                      <img
                        src={selectedHero.portraitUrl}
                        alt={selectedHero.nameMn}
                        referrerPolicy="no-referrer"
                        className="absolute inset-[6px] w-[calc(100%-12px)] h-[calc(100%-12px)] object-cover rounded-xl"
                      />

                      {/* Dark readability scrim at bottom */}
                      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent" />

                      {/* 3. CardFrame + Simulated 2s Diagonal Shine Overlay strictly on Border */}
                      <div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{
                          border: `6px solid ${raritySpec.framePrimaryHex}`,
                          boxShadow: `inset 0 0 0 2px ${raritySpec.frameSecondaryHex}`,
                        }}
                      />

                      {/* 5–7. TopSection: Rarity, FactionIcon, LevelAndStars */}
                      <div className="relative z-10 flex items-center justify-between p-2.5">
                        <span
                          className="px-2 py-0.5 text-xs font-extrabold font-display rounded bg-slate-950/90 border"
                          style={{
                            color: raritySpec.framePrimaryHex,
                            borderColor: raritySpec.framePrimaryHex,
                          }}
                        >
                          {selectedHero.rarity}
                        </span>
                        <span className="px-2 py-0.5 text-[10px] font-mono font-semibold text-white bg-slate-950/85 rounded border border-slate-700">
                          Lv.{selectedHero.level} · {'★'.repeat(selectedHero.starLevel)}
                        </span>
                      </div>

                      {/* Bottom Info: HeroName, StatsPanel (HP/ATK/DEF/SPD), SkillSection */}
                      <div className="absolute inset-x-2.5 bottom-2.5 z-10 space-y-1.5">
                        <div className="text-center">
                          <div className="text-sm font-bold text-white font-display tracking-wide">
                            {selectedHero.nameMn}
                          </div>
                          <div className="text-[10px] text-amber-300 truncate">
                            {selectedHero.titleMn}
                          </div>
                        </div>

                        {/* 8. StatsPanel (HP / ATK / DEF / SPD) */}
                        <div className="grid grid-cols-2 gap-1 px-2 py-1.5 rounded-lg bg-slate-900/95 border border-slate-800 text-[10px] font-mono text-slate-200 tabular-nums">
                          <div>HP {selectedHero.baseStats.hp}</div>
                          <div>ATK {selectedHero.baseStats.atk}</div>
                          <div>DEF {selectedHero.baseStats.def}</div>
                          <div>SPD {selectedHero.baseStats.spd}</div>
                        </div>

                        {/* 9. SkillSection */}
                        <div className="flex items-center justify-between px-2 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-[10px]">
                          <span className="text-amber-300 font-semibold truncate">
                            Чадвар: {selectedHero.ultimateSkill.nameMn}
                          </span>
                          <span className="text-white font-mono shrink-0">
                            Дэлгэрэнгүй →
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Quick Quest & 8h AFK Chest / Piggy Bank Row on Home */}
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        setGold((g) => g + 48000);
                        setPopupMessage(
                          '8 цагийн Оффлайн Авдар (AFK Cap 8:00:00) хоослогдлоо: +48,000 Gold ба +10 Чингис хааны хэлтэрхий (80/100)!'
                        );
                      }}
                      className="p-2 rounded-xl bg-slate-900/90 border border-amber-500/40 text-left relative cursor-pointer"
                    >
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="font-bold text-amber-300">📦 8ц AFK Авдар</div>
                      <div className="text-[10px] text-slate-300">
                        Дүүрсэн (8:00:00) · Авах
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setPopupMessage(
                          '🐷 Хуримтлалын Гахай (9,900₮): 1,850 / 3,000 Gem хуримтлагдсан байна (Аваагүй ч устахгүй).'
                        )
                      }
                      className="p-2 rounded-xl bg-slate-900/90 border border-pink-500/40 text-left cursor-pointer"
                    >
                      <div className="font-bold text-pink-300">🐷 Piggy Bank</div>
                      <div className="text-[10px] text-slate-300">
                        1,850/3,000 Gem · 9,900₮
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* SCREEN B: HERO COLLECTION (REUSING 1 PREFAB FOR MULTIPLE HEROES) */}
              {mobileScreen === 'HERO_COLLECTION' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-white">
                        03_HeroCollection (Нэг Prefab = 40 Баатар)
                      </div>
                      <div className="text-[11px] text-slate-400">
                        Баатар дээр дарж HeroCard.prefab-ийн өгөгдлийг солино уу
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    {HISTORICAL_HERO_CARDS.map((hero) => {
                      const spec = RARITY_VISUAL_SPECS[hero.rarity];
                      const isCurr = hero.heroId === selectedHero.heroId;
                      return (
                        <button
                          key={hero.heroId}
                          type="button"
                          onClick={() => {
                            onSelectHero(hero);
                            setMobileScreen('HERO_DETAILS');
                          }}
                          className={`p-2 rounded-xl border text-left transition-all space-y-1.5 ${
                            isCurr
                              ? 'bg-slate-900 border-amber-400'
                              : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div className="relative h-28 rounded-lg overflow-hidden border border-slate-700">
                            <img
                              src={hero.portraitUrl}
                              alt={hero.nameMn}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                            <span
                              className="absolute top-1.5 left-1.5 px-1.5 py-0.5 text-[10px] font-bold rounded bg-slate-950/90"
                              style={{ color: spec.framePrimaryHex }}
                            >
                              {hero.rarity}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-white truncate">
                            {hero.nameMn}
                          </div>
                          <div className="text-[10px] font-mono text-slate-400">
                            ATK {hero.baseStats.atk} · SPD {hero.baseStats.spd}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* SCREEN C: HERO DETAILS (OPENED WHEN CLICKING CARD) */}
              {mobileScreen === 'HERO_DETAILS' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-amber-400">
                        04_HeroDetails · {selectedHero.heroId}
                      </span>
                      <h3 className="text-sm font-bold text-white font-display">
                        {selectedHero.nameMn} [{selectedHero.rarity}]
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setMobileScreen('HOME')}
                      className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-md"
                    >
                      ← Буцах
                    </button>
                  </div>

                  <div className="relative h-48 rounded-xl overflow-hidden border border-amber-500/40">
                    <img
                      src={selectedHero.portraitUrl}
                      alt={selectedHero.nameMn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
                      <div className="text-xs font-semibold text-amber-300">
                        {selectedHero.titleMn}
                      </div>
                      <div className="text-[11px] text-slate-300">
                        Фракц: {factionMeta.nameMn} · Ангилал: {selectedHero.heroClass}
                      </div>
                    </div>
                  </div>

                  {/* StatsPanel: HP / ATK / DEF / SPD */}
                  <div className="grid grid-cols-4 gap-1.5 p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-center font-mono text-xs tabular-nums">
                    <div>
                      <div className="text-[10px] text-slate-400">HP</div>
                      <div className="font-bold text-emerald-300">
                        {selectedHero.baseStats.hp}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">ATK</div>
                      <div className="font-bold text-rose-300">
                        {selectedHero.baseStats.atk}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">DEF</div>
                      <div className="font-bold text-sky-300">
                        {selectedHero.baseStats.def}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">SPD</div>
                      <div className="font-bold text-amber-300">
                        {selectedHero.baseStats.spd}
                      </div>
                    </div>
                  </div>

                  {/* Basic & Ultimate Skills */}
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">
                          Үндсэн: {selectedHero.basicSkill.nameMn}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {selectedHero.basicSkill.multiplierPercent}% ATK
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        {selectedHero.basicSkill.descriptionMn}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 border border-amber-500/30 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-amber-300">
                          Ultimate: {selectedHero.ultimateSkill.nameMn}
                        </span>
                        <span className="font-mono text-[10px] text-amber-300">
                          {selectedHero.ultimateSkill.multiplierPercent}% ATK
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 leading-snug">
                        {selectedHero.ultimateSkill.descriptionMn}
                      </p>
                    </div>

                    {/* 6 Item Slots & Set Bonus inside Hero Details */}
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-purple-500/30 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-purple-300 font-bold">
                          6 ТОНОГЛОЛЫН ҮҮР (6 ITEM SLOTS)
                        </span>
                        <span className="text-emerald-400">
                          4-Set: +3% Стат, +5% HP
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1 text-[10px]">
                        <div className="p-1.5 rounded bg-slate-950 border border-slate-800 text-slate-200">
                          🗡️ 1. Зэвсэг (ATK)
                        </div>
                        <div className="p-1.5 rounded bg-slate-950 border border-slate-800 text-slate-200">
                          🛡️ 2. Хуяг (DEF)
                        </div>
                        <div className="p-1.5 rounded bg-slate-950 border border-slate-800 text-slate-200">
                          🪖 3. Дуулга (RES)
                        </div>
                        <div className="p-1.5 rounded bg-purple-950/50 border border-purple-500/40 text-purple-200">
                          🚩 4. Сүлд (Rage)
                        </div>
                        <div className="p-1.5 rounded bg-slate-950 border border-slate-800 text-slate-200">
                          👢 5. Гутал (SPD)
                        </div>
                        <div className="p-1.5 rounded bg-amber-950/40 border border-amber-500/40 text-amber-200">
                          🐎 6. Хүлэг (Cav)
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SCREEN D: QUEST CENTER (DAILY, WEEKLY, MAIN, ACHIEVEMENTS) */}
              {mobileScreen === 'QUEST_CENTER' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">
                      07_Quests · Даалгаврын Төв
                    </h3>
                    <button
                      type="button"
                      onClick={() => setMobileScreen('HOME')}
                      className="px-2 py-1 text-xs bg-slate-800 text-slate-300 rounded"
                    >
                      Хаах
                    </button>
                  </div>

                  {/* 4 Quest Category Tabs */}
                  <div className="grid grid-cols-4 gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg text-[11px]">
                    {(
                      [
                        { id: 'DAILY', label: 'Daily' },
                        { id: 'WEEKLY', label: 'Weekly' },
                        { id: 'MAIN', label: 'Main' },
                        { id: 'ACHIEVEMENT', label: 'Achiev.' },
                      ] as { id: QuestTabCategory; label: string }[]
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setQuestTab(t.id)}
                        className={`py-1 rounded font-medium transition-colors ${
                          questTab === t.id
                            ? 'bg-amber-400 text-slate-950 font-bold'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* QuestItem.prefab List */}
                  <div className="space-y-2">
                    {filteredQuests.map((q) => {
                      const pct = Math.min(100, (q.current / q.target) * 100);
                      const isDone = q.current >= q.target;
                      return (
                        <div
                          key={q.id}
                          className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="text-xs font-bold text-white">
                                {q.titleMn}
                              </div>
                              <div className="text-[10px] font-mono text-slate-400">
                                Нөхцөл: {q.conditionText} · Шагнал:{' '}
                                <span className="text-amber-300">
                                  {q.rewardLabel}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleClaimQuest(q.id)}
                              className={`px-2.5 py-1 text-[11px] font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors ${
                                q.claimed
                                  ? 'bg-slate-800 text-slate-500 cursor-default'
                                  : isDone
                                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                                    : 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30'
                              }`}
                            >
                              {q.claimed
                                ? 'Авсан ✓'
                                : isDone
                                  ? 'Шагнал авах'
                                  : '+1 Явц нэмэх'}
                            </button>
                          </div>

                          {/* QuestProgressBar.prefab */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums">
                              <span>Progress</span>
                              <span>
                                {q.current} / {q.target}
                              </span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                              <div
                                className="h-full bg-emerald-400 transition-all"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* PopupLayer Modal inside Phone Frame */}
              {popupMessage && (
                <div className="absolute inset-0 z-30 bg-slate-950/85 flex items-center justify-center p-4">
                  <div className="w-full p-4 rounded-xl bg-slate-900 border border-amber-400/60 shadow-2xl space-y-3 text-center">
                    <div className="text-xs font-mono text-amber-400 font-bold">
                      POPUP LAYER · МЭДЭГДЭЛ
                    </div>
                    <p className="text-xs text-white whitespace-pre-line leading-relaxed">
                      {popupMessage}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPopupMessage(null)}
                      className="w-full py-1.5 text-xs font-bold bg-amber-400 text-slate-950 rounded-lg"
                    >
                      Хаах
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 3. BottomNavigationPanel (Home, Heroes, Quests, Details) */}
            <div className="grid grid-cols-4 gap-1 px-2.5 py-2 bg-slate-900 border-t border-slate-800 shrink-0 text-[11px]">
              <button
                type="button"
                onClick={() => setMobileScreen('HOME')}
                className={`py-1.5 rounded-lg font-medium transition-colors ${
                  mobileScreen === 'HOME'
                    ? 'bg-slate-800 text-amber-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => setMobileScreen('HERO_COLLECTION')}
                className={`py-1.5 rounded-lg font-medium transition-colors ${
                  mobileScreen === 'HERO_COLLECTION'
                    ? 'bg-slate-800 text-amber-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Heroes (40)
              </button>
              <button
                type="button"
                onClick={() => setMobileScreen('HERO_DETAILS')}
                className={`py-1.5 rounded-lg font-medium transition-colors ${
                  mobileScreen === 'HERO_DETAILS'
                    ? 'bg-slate-800 text-amber-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Details
              </button>
              <button
                type="button"
                onClick={() => setMobileScreen('QUEST_CENTER')}
                className={`py-1.5 rounded-lg font-medium transition-colors ${
                  mobileScreen === 'QUEST_CENTER'
                    ? 'bg-slate-800 text-amber-300 font-bold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Quests
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (7 cols): Copy-Pasteable Unity 6 Scripts & 1-Click Auto-Setup */}
        <div className="lg:col-span-7 flex flex-col bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
          {/* Step-by-Step Quick Copy Instructions */}
          <div className="p-4 bg-slate-900/90 border-b border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-amber-400 font-semibold">
                ШУУД UNITY 6 РУУ ХУУЛЖ АЖИЛЛУУЛАХ 6 ФАЙЛ
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Zero Missing Dependencies
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              <strong>Хамгийн хурдан арга:</strong> Доорх 6 файлыг Unity Project руугаа хуулаад, Unity дээд цэсний{' '}
              <code className="text-amber-300 font-mono">
                Historical Conquerors → 1. Бүх Хавтас, Карт Prefab ба Home UI Автоматаар Үүсгэх
              </code>{' '}
              товчийг дарахад бүх хавтас, <code className="text-slate-200">HeroCard.prefab</code>,{' '}
              <code className="text-slate-200">GenghisKhan.asset</code> болон{' '}
              <code className="text-slate-200">02_Home.unity</code> дэлгэц автоматаар үүснэ!
            </p>
          </div>

          {/* File Selector Tabs */}
          <div className="p-2.5 bg-slate-950 border-b border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {unityFiles.map((file) => {
              const isSelected = file.id === activeFileId;
              return (
                <button
                  key={file.id}
                  type="button"
                  onClick={() => setActiveFileId(file.id)}
                  className={`px-3 py-2 rounded-lg border text-left transition-colors ${
                    isSelected
                      ? 'bg-amber-500/15 border-amber-400/60 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-mono font-bold truncate">
                    {file.filename}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">
                    {file.unityPath}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active File Metadata & Copy/Download Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/60 border-b border-slate-800">
            <div className="min-w-0">
              <div className="text-xs font-bold text-white">
                {activeUnityFile.titleMn}
              </div>
              <div className="text-[11px] font-mono text-amber-300 truncate">
                Байршуулах зам: {activeUnityFile.unityPath}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyFile(activeUnityFile)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === activeUnityFile.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Хуулагдлаа</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Код хуулах</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleDownloadFile(activeUnityFile)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{activeUnityFile.filename} татах</span>
              </button>
            </div>
          </div>

          {/* File Description & Code Viewer */}
          <div className="px-4 py-2 bg-slate-950 border-b border-slate-800/80 text-xs text-slate-400">
            {activeUnityFile.descriptionMn}
          </div>

          <div className="p-4 overflow-auto max-h-[430px] bg-slate-950">
            <pre className="text-xs font-mono text-slate-200 leading-relaxed select-all overflow-x-auto">
              <code>{activeUnityFile.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
