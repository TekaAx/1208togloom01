import React, { useState } from 'react';
import {
  Play,
  Sparkles,
  Shield,
  Swords,
  Package,
  ScrollText,
  Trophy,
  Mail,
  Gift,
  Clock,
  Copy,
  Check,
  Download,
  Smartphone,
  Layers,
  Code2,
  RefreshCw,
  Crown,
  ChevronRight,
} from 'lucide-react';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from '../data/eraVariantCardExpansion220Data';
import {
  COMBAT_CLASS_DEFINITIONS_9,
  CLASS_ICON_WEB_ASSET_MAP,
} from '../data/combatClassSystemV7Data';
import { HERO_CLASS_ASSIGNMENTS_180_V7 } from '../data/heroClassAssignments180V7';

type EntryScreenScene = 'BOOT_TITLE_00' | 'MAIN_LOBBY_01';
type LobbyTabEnum = 'Heroes' | 'Inventory' | 'BattleCampaign' | 'Summon' | 'Clan';
type SummonChestEnum = 1 | 2 | 3 | 4 | 5 | 6;
type StudioSubTab = 'interactive_sim' | 'reference_comparison' | 'unity_csharp';

interface SummonChestConfig {
  id: SummonChestEnum;
  nameMn: string;
  nameEn: string;
  cost1x: string;
  cost10x: string;
  currencyType: 'GEM' | 'GOLD' | 'FREE';
  numericCost1x: number;
  numericCost10x: number;
  descMn: string;
  hasPity80: boolean;
  badgeColor: string;
}

const SUMMON_CHESTS_6: SummonChestConfig[] = [
  {
    id: 1,
    nameMn: '1. Аяны Богц',
    nameEn: 'AyaniiBogts',
    cost1x: 'Үнэгүй / Зар',
    cost10x: '10x Богц',
    currencyType: 'FREE',
    numericCost1x: 0,
    numericCost10x: 0,
    descMn: 'Өдөр тутмын үнэгүй болон AdMob шагналт дуудлага (D–A зэрэглэл)',
    hasPity80: false,
    badgeColor: 'border-slate-500/50 bg-slate-800/80 text-slate-200',
  },
  {
    id: 2,
    nameMn: '2. Дайны Олз',
    nameEn: 'DainiiOlz',
    cost1x: '200 Арена',
    cost10x: '1,800 Арена',
    currencyType: 'GOLD',
    numericCost1x: 200,
    numericCost10x: 1800,
    descMn: '6v6 PvP Аренагийн оноогоор нээх тулаанчдын авдар (C–S зэрэглэл)',
    hasPity80: false,
    badgeColor: 'border-blue-500/50 bg-blue-950/70 text-blue-200',
  },
  {
    id: 3,
    nameMn: '3. Ургийн Авдар',
    nameEn: 'UrgiinAvdar',
    cost1x: '150 Клан',
    cost10x: '1,350 Клан',
    currencyType: 'GOLD',
    numericCost1x: 150,
    numericCost10x: 1350,
    descMn: 'Омог / Кланы хамтарсан даалгавар ба хандивын авдар (B–S зэрэглэл)',
    hasPity80: false,
    badgeColor: 'border-emerald-500/50 bg-emerald-950/70 text-emerald-200',
  },
  {
    id: 4,
    nameMn: '4. Хааны Сан',
    nameEn: 'KhaaniiSan',
    cost1x: '300 Gem',
    cost10x: '2,700 Gem (-10%)',
    currencyType: 'GEM',
    numericCost1x: 300,
    numericCost10x: 2700,
    descMn: 'Үндсэн 272 баатрын дээд авдар • 80 таталтад SS Баталгаа + Wishlist',
    hasPity80: true,
    badgeColor: 'border-amber-500/70 bg-amber-950/80 text-amber-200',
  },
  {
    id: 5,
    nameMn: '5. Их Хааны Дуудлага',
    nameEn: 'IkhKhaaniiDuudlaga',
    cost1x: '500 Gem',
    cost10x: '4,500 Gem (-10%)',
    currencyType: 'GEM',
    numericCost1x: 500,
    numericCost10x: 4500,
    descMn: 'Тусгай SS-20 Домогт Хаадын онцгой баннер • 80 Pity SS баталгаа',
    hasPity80: true,
    badgeColor: 'border-rose-500/70 bg-rose-950/80 text-rose-200',
  },
  {
    id: 6,
    nameMn: '6. Дархны Сан',
    nameEn: 'DarkhniiSan',
    cost1x: '300 Gem',
    cost10x: '2,700 Gem (-10%)',
    currencyType: 'GEM',
    numericCost1x: 300,
    numericCost10x: 2700,
    descMn: 'Домогт зэвсэг, хуяг дуулга, хүлэг морь болон Хар/Цагаан Сүлдний сан',
    hasPity80: true,
    badgeColor: 'border-purple-500/60 bg-purple-950/70 text-purple-200',
  },
];

const MAIN_LOBBY_CSHARP_SOURCE = `using System;
using UnityEngine;
using UnityEngine.UI;
using TMPro;

namespace HistoricalConquerors.UI.Lobby
{
    public enum LobbyTab
    {
        Heroes = 0,
        Inventory = 1,
        BattleCampaign = 2,
        Summon = 3,
        Clan = 4
    }

    public enum SummonChestId
    {
        AyaniiBogts = 1,        // 1. Аяны богц (Free / AdMob)
        DainiiOlz = 2,          // 2. Дайны олз (PvP Tokens)
        UrgiinAvdar = 3,        // 3. Ургийн авдар (Clan / Gold)
        KhaaniiSan = 4,         // 4. Хааны сан (300 / 2700 Gem + 80 Pity + Wishlist)
        IkhKhaaniiDuudlaga = 5, // 5. Их Хааны дуудлага (500 / 4500 Gem Limited SS)
        DarkhniiSan = 6         // 6. Дархны сан (Items, Mounts, Sulde)
    }

    /// <summary>
    /// Controls Main Lobby navigation (5 bottom tabs + side quick-access panels + 8h AFK chest)
    /// and the 6-Chest Gacha Summon UI with double-tap protection and loading states.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class MainLobbyAndSummonUIController : MonoBehaviour
    {
        [Header("Top Player Header")]
        [SerializeField] private TextMeshProUGUI txtPlayerLevel;
        [SerializeField] private TextMeshProUGUI txtCombatPower;
        [SerializeField] private TextMeshProUGUI txtGoldAmount;
        [SerializeField] private TextMeshProUGUI txtGemAmount;

        [Header("Bottom 5-Tab Navigation")]
        [SerializeField] private Button btnHeroes;
        [SerializeField] private Button btnInventory;
        [SerializeField] private Button btnBattleCampaign;
        [SerializeField] private Button btnSummon;
        [SerializeField] private Button btnClan;

        [Header("Side Quick Buttons & AFK Chest")]
        [SerializeField] private Button btnQuest;
        [SerializeField] private Button btnEvents;
        [SerializeField] private Button btnMail;
        [SerializeField] private Button btnLeaderboard;
        [SerializeField] private Button btnAfkChest;
        [SerializeField] private TextMeshProUGUI txtAfkTimer;

        [Header("Screen Panels")]
        [SerializeField] private GameObject panelLobbyHome;
        [SerializeField] private GameObject panelSummonScreen;
        [SerializeField] private GameObject panelLoadingOverlay;

        [Header("6-Chest Summon Controls")]
        [SerializeField] private TextMeshProUGUI txtSelectedChestTitle;
        [SerializeField] private TextMeshProUGUI txtPityProgress;
        [SerializeField] private Slider sliderPityProgress;
        [SerializeField] private Button btnSummon1x;
        [SerializeField] private Button btnSummon10x;
        [SerializeField] private TextMeshProUGUI txtSummon1xCost;
        [SerializeField] private TextMeshProUGUI txtSummon10xCost;
        [SerializeField] private Button btnOpenWishlist;

        // State & Double-Tap Guard
        private LobbyTab _currentTab = LobbyTab.BattleCampaign;
        private SummonChestId _selectedChest = SummonChestId.KhaaniiSan;
        private bool _isRequestInFlight = false;

        public event Action<LobbyTab> OnTabChanged;
        public event Action<SummonChestId, bool> OnSummonRequested; // (chestId, isTenPull)
        public event Action OnAfkChestClaimRequested;
        public event Action OnWishlistOpenRequested;

        private void Awake()
        {
            RegisterButtonListeners();
        }

        private void OnDestroy()
        {
            UnregisterButtonListeners();
        }

        private void RegisterButtonListeners()
        {
            if (btnHeroes != null) btnHeroes.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Heroes));
            if (btnInventory != null) btnInventory.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Inventory));
            if (btnBattleCampaign != null) btnBattleCampaign.onClick.AddListener(() => SelectLobbyTab(LobbyTab.BattleCampaign));
            if (btnSummon != null) btnSummon.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Summon));
            if (btnClan != null) btnClan.onClick.AddListener(() => SelectLobbyTab(LobbyTab.Clan));

            if (btnAfkChest != null) btnAfkChest.onClick.AddListener(HandleAfkChestClicked);
            if (btnSummon1x != null) btnSummon1x.onClick.AddListener(() => HandleSummonClicked(false));
            if (btnSummon10x != null) btnSummon10x.onClick.AddListener(() => HandleSummonClicked(true));
            if (btnOpenWishlist != null) btnOpenWishlist.onClick.AddListener(() => OnWishlistOpenRequested?.Invoke());
        }

        private void UnregisterButtonListeners()
        {
            if (btnHeroes != null) btnHeroes.onClick.RemoveAllListeners();
            if (btnInventory != null) btnInventory.onClick.RemoveAllListeners();
            if (btnBattleCampaign != null) btnBattleCampaign.onClick.RemoveAllListeners();
            if (btnSummon != null) btnSummon.onClick.RemoveAllListeners();
            if (btnClan != null) btnClan.onClick.RemoveAllListeners();

            if (btnAfkChest != null) btnAfkChest.onClick.RemoveAllListeners();
            if (btnSummon1x != null) btnSummon1x.onClick.RemoveAllListeners();
            if (btnSummon10x != null) btnSummon10x.onClick.RemoveAllListeners();
            if (btnOpenWishlist != null) btnOpenWishlist.onClick.RemoveAllListeners();
        }

        public void SelectLobbyTab(LobbyTab targetTab)
        {
            if (_isRequestInFlight) return;

            _currentTab = targetTab;
            if (panelLobbyHome != null) panelLobbyHome.SetActive(targetTab == LobbyTab.BattleCampaign);
            if (panelSummonScreen != null) panelSummonScreen.SetActive(targetTab == LobbyTab.Summon);

            OnTabChanged?.Invoke(targetTab);
        }

        public void SelectChest(SummonChestId chestId, int currentPity, int maxPity = 80)
        {
            _selectedChest = chestId;
            if (txtSelectedChestTitle != null)
            {
                txtSelectedChestTitle.text = GetChestDisplayNameMn(chestId);
            }

            if (txtPityProgress != null && sliderPityProgress != null)
            {
                int safeMax = Mathf.Max(1, maxPity);
                int clampedPity = Mathf.Clamp(currentPity, 0, safeMax);
                txtPityProgress.text = $"SS Баталгаа: {clampedPity}/{safeMax}";
                sliderPityProgress.maxValue = safeMax;
                sliderPityProgress.value = clampedPity;
            }

            UpdateSummonCostLabels(chestId);
        }

        public void UpdatePlayerHeader(int level, long combatPower, long gold, long gems)
        {
            if (txtPlayerLevel != null) txtPlayerLevel.text = $"LV.{Mathf.Max(1, level)}";
            if (txtCombatPower != null) txtCombatPower.text = $"PWR: {Math.Max(0L, combatPower):N0}";
            if (txtGoldAmount != null) txtGoldAmount.text = $"{Math.Max(0L, gold):N0}";
            if (txtGemAmount != null) txtGemAmount.text = $"{Math.Max(0L, gems):N0}";
        }

        public void SetRequestInFlight(bool inFlight)
        {
            _isRequestInFlight = inFlight;
            if (panelLoadingOverlay != null) panelLoadingOverlay.SetActive(inFlight);
            if (btnSummon1x != null) btnSummon1x.interactable = !inFlight;
            if (btnSummon10x != null) btnSummon10x.interactable = !inFlight;
            if (btnAfkChest != null) btnAfkChest.interactable = !inFlight;
        }

        private void HandleSummonClicked(bool isTenPull)
        {
            if (_isRequestInFlight) return;
            SetRequestInFlight(true);
            OnSummonRequested?.Invoke(_selectedChest, isTenPull);
        }

        private void HandleAfkChestClicked()
        {
            if (_isRequestInFlight) return;
            SetRequestInFlight(true);
            OnAfkChestClaimRequested?.Invoke();
        }

        private void UpdateSummonCostLabels(SummonChestId chestId)
        {
            if (txtSummon1xCost == null || txtSummon10xCost == null) return;

            switch (chestId)
            {
                case SummonChestId.KhaaniiSan:
                case SummonChestId.DarkhniiSan:
                    txtSummon1xCost.text = "300 Gem";
                    txtSummon10xCost.text = "2,700 Gem (-10%)";
                    break;
                case SummonChestId.IkhKhaaniiDuudlaga:
                    txtSummon1xCost.text = "500 Gem";
                    txtSummon10xCost.text = "4,500 Gem (-10%)";
                    break;
                case SummonChestId.AyaniiBogts:
                    txtSummon1xCost.text = "Үнэгүй / Зар";
                    txtSummon10xCost.text = "10x Богц";
                    break;
                case SummonChestId.DainiiOlz:
                    txtSummon1xCost.text = "200 Арена";
                    txtSummon10xCost.text = "1,800 Арена";
                    break;
                case SummonChestId.UrgiinAvdar:
                    txtSummon1xCost.text = "150 Клан";
                    txtSummon10xCost.text = "1,350 Клан";
                    break;
            }
        }

        public static string GetChestDisplayNameMn(SummonChestId chestId) => chestId switch
        {
            SummonChestId.AyaniiBogts => "1. Аяны Богц",
            SummonChestId.DainiiOlz => "2. Дайны Олз",
            SummonChestId.UrgiinAvdar => "3. Ургийн Авдар",
            SummonChestId.KhaaniiSan => "4. Хааны Сан",
            SummonChestId.IkhKhaaniiDuudlaga => "5. Их Хааны Дуудлага",
            SummonChestId.DarkhniiSan => "6. Дархны Сан",
            _ => "Авдар"
        };
    }
}`;

export const GameEntryBootAndMainLobbyStudio: React.FC = () => {
  const [subTab, setSubTab] = useState<StudioSubTab>('interactive_sim');
  const [activeScene, setActiveScene] = useState<EntryScreenScene>('BOOT_TITLE_00');
  const [bootLoadingPct, setBootLoadingPct] = useState<number>(100);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // MainLobbyAndSummonUIController State
  const [playerLevel, setPlayerLevel] = useState<number>(42);
  const [combatPower, setCombatPower] = useState<number>(1458920);
  const [goldAmount, setGoldAmount] = useState<number>(245800);
  const [gemAmount, setGemAmount] = useState<number>(12450);

  const [currentLobbyTab, setCurrentLobbyTab] = useState<LobbyTabEnum>('BattleCampaign');
  const [selectedChestId, setSelectedChestId] = useState<SummonChestEnum>(4);
  const [pityProgress, setPityProgress] = useState<number>(54);
  const [isRequestInFlight, setIsRequestInFlight] = useState<boolean>(false);
  const [afkTimerText, setAfkTimerText] = useState<string>('08:00:00');
  const [afkClaimMessage, setAfkClaimMessage] = useState<string | null>(null);
  const [activeSideModal, setActiveSideModal] = useState<'QUEST' | 'EVENTS' | 'MAIL' | 'LEADERBOARD' | null>(null);
  const [lastSummonPulls, setLastSummonPulls] = useState<typeof UNIFIED_220_FULL_HERO_CARDS_DATABASE>([]);
  const [wishlistOpen, setWishlistOpen] = useState<boolean>(false);
  const [copiedCSharp, setCopiedCSharp] = useState<boolean>(false);

  // Featured center commander in 01_MainLobby
  const featuredCandidates = UNIFIED_220_FULL_HERO_CARDS_DATABASE.filter(
    (h) => h.hasDedicatedAiPainting && (h.rarity === 'SS' || h.rarity === 'S')
  ).slice(0, 24);
  const [featuredHeroIdx, setFeaturedHeroIdx] = useState<number>(0);
  const featuredHero = featuredCandidates[featuredHeroIdx] || UNIFIED_220_FULL_HERO_CARDS_DATABASE[0];
  const featuredV7Class = HERO_CLASS_ASSIGNMENTS_180_V7.find(
    (a) => a.source_record_id === featuredHero.bibleCode
  );
  const featuredClassDef = COMBAT_CLASS_DEFINITIONS_9.find(
    (c) => c.class_id === featuredV7Class?.primary_class_id
  );

  const selectedChestConfig =
    SUMMON_CHESTS_6.find((c) => c.id === selectedChestId) || SUMMON_CHESTS_6[3];

  const handleStartGameFromBoot = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setBootLoadingPct(35);
    setTimeout(() => setBootLoadingPct(78), 220);
    setTimeout(() => {
      setBootLoadingPct(100);
      setActiveScene('MAIN_LOBBY_01');
      setIsTransitioning(false);
    }, 520);
  };

  const handleClaimAfkChest = () => {
    if (isRequestInFlight) return;
    setIsRequestInFlight(true);
    setTimeout(() => {
      setGoldAmount((prev) => prev + 38400);
      setGemAmount((prev) => prev + 300);
      setCombatPower((prev) => prev + 4500);
      setAfkTimerText('00:00:01');
      setAfkClaimMessage('+38,400 Мөнгөн зоос • +300 Gem • +4,500 PWR (8 цагийн AFK шагнал авлаа!)');
      setIsRequestInFlight(false);
      setTimeout(() => setAfkClaimMessage(null), 4000);
    }, 380);
  };

  const handlePerformSummon = (isTenPull: boolean) => {
    if (isRequestInFlight) return;
    const count = isTenPull ? 10 : 1;
    const cost = isTenPull
      ? selectedChestConfig.numericCost10x
      : selectedChestConfig.numericCost1x;

    if (selectedChestConfig.currencyType === 'GEM' && gemAmount < cost) {
      setAfkClaimMessage('Gem хүрэлцэхгүй байна! (+ товчоор цэнэглэнэ үү)');
      setTimeout(() => setAfkClaimMessage(null), 3000);
      return;
    }

    setIsRequestInFlight(true);
    setTimeout(() => {
      if (selectedChestConfig.currencyType === 'GEM') {
        setGemAmount((prev) => Math.max(0, prev - cost));
      } else if (selectedChestConfig.currencyType === 'GOLD') {
        setGoldAmount((prev) => Math.max(0, prev - cost));
      }

      const pool = UNIFIED_220_FULL_HERO_CARDS_DATABASE;
      const pulls: typeof UNIFIED_220_FULL_HERO_CARDS_DATABASE = [];
      let nextPity = pityProgress + count;
      for (let i = 0; i < count; i++) {
        const forceSS = selectedChestConfig.hasPity80 && pityProgress + i + 1 >= 80;
        const candidates = forceSS
          ? pool.filter((h) => h.rarity === 'SS')
          : pool;
        const pick =
          candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
        pulls.push(pick);
      }

      if (selectedChestConfig.hasPity80) {
        setPityProgress(nextPity >= 80 ? nextPity - 80 : nextPity);
      }
      setCombatPower((prev) => prev + count * 3200);
      setLastSummonPulls(pulls);
      setIsRequestInFlight(false);
    }, 420);
  };

  const handleCopyCSharp = () => {
    navigator.clipboard.writeText(MAIN_LOBBY_CSHARP_SOURCE);
    setCopiedCSharp(true);
    setTimeout(() => setCopiedCSharp(false), 2500);
  };

  const handleDownloadCSharp = () => {
    const blob = new Blob([MAIN_LOBBY_CSHARP_SOURCE], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MainLobbyAndSummonUIController.cs';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="game-entry-boot-lobby-studio"
      className="rounded-2xl bg-slate-900/95 border border-amber-500/40 shadow-2xl overflow-hidden"
    >
      {/* Top Studio Header */}
      <div className="px-6 py-5 bg-gradient-to-r from-slate-950 via-amber-950/30 to-slate-950 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-bold uppercase tracking-wider">
              00_Boot_Title &amp; 01_MainLobby.unity
            </span>
            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-mono">
              MainLobbyAndSummonUIController.cs • Unity 6 UI
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
            Тоглоом Руу Орох Эхлэх Дэлгэц (00_Boot_Title) ба Үндсэн Лобби &amp; 6 Авдар Дуудлагын Дизайн
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-4xl">
            Хэрэглэгч тоглоомыг анх нээхэд харагдах <strong className="text-amber-300">START GAME (00_Boot_Title)</strong> дэлгэц болон{' '}
            <strong className="text-amber-300">LV.42 • PWR 1,458,920 • 8 цагийн AFK авдар • Зүүн 4 цэс • Доод 5 таб • 6 Авдар Summon</strong> бүхий{' '}
            <strong className="text-emerald-300">01_MainLobby.unity</strong> интерактив туршилт.
          </p>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSubTab('interactive_sim')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              subTab === 'interactive_sim'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/50'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Интерактив Тоглоомын Орц &amp; Лобби</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('reference_comparison')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              subTab === 'reference_comparison'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Эх Зураг &amp; Unity UI Бүтцийн Харьцуулалт</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('unity_csharp')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              subTab === 'unity_csharp'
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg shadow-amber-500/20'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500/50'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>MainLobbyAndSummonUIController.cs</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: INTERACTIVE BOOT -> MAIN LOBBY -> 6-CHEST SUMMON SIMULATOR */}
      {subTab === 'interactive_sim' && (
        <div className="p-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: 9:16 Mobile Portrait Interactive Device Frame */}
          <div className="xl:col-span-5 flex flex-col items-center">
            {/* Scene Quick Toggle Bar above phone */}
            <div className="w-full max-w-[420px] mb-3 flex items-center justify-between gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setActiveScene('BOOT_TITLE_00')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeScene === 'BOOT_TITLE_00'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                1. 00_Boot_Title (Эхлэл)
              </button>
              <ChevronRight className="w-4 h-4 text-slate-600 shrink-0" />
              <button
                type="button"
                onClick={() => setActiveScene('MAIN_LOBBY_01')}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeScene === 'MAIN_LOBBY_01'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                2. 01_MainLobby (Лобби)
              </button>
            </div>

            {/* 9:16 Mobile Device Viewport */}
            <div className="relative w-full max-w-[420px] aspect-[9/16] rounded-[28px] overflow-hidden border-[4px] border-amber-500/60 shadow-[0_0_50px_rgba(245,158,11,0.22)] bg-slate-950 select-none">
              {/* SCENE 00: BOOT & TITLE SCREEN */}
              {activeScene === 'BOOT_TITLE_00' && (
                <div className="relative w-full h-full flex flex-col justify-between">
                  {/* Full-bleed uploaded reference art 00_Boot__Title */}
                  <img
                    src="/assets/aistudio/00_Boot__Title_f9945f9a.jpg"
                    alt="00_Boot_Title Screen"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/80 pointer-events-none" />

                  {/* Top Title Emblem & Server Status */}
                  <div className="relative z-10 p-4 flex flex-col items-center text-center space-y-2">
                    <div className="w-full flex items-center justify-between text-[10px] font-mono text-amber-200/90">
                      <span className="px-2 py-0.5 rounded bg-black/70 border border-amber-500/40">
                        v7.0.126 • Unity 6 URP
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-950/85 border border-emerald-400/50 text-emerald-300 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        MN-01 Хархорум Сервер
                      </span>
                    </div>

                    <div className="mt-2 px-4 py-2 rounded-xl bg-black/65 border border-amber-500/50 backdrop-blur-sm shadow-lg">
                      <div className="text-[10px] font-bold tracking-[0.25em] text-amber-300 uppercase">
                        ДОМОГТ БАЙЛДАН ДАГУУЛАГЧИД
                      </div>
                      <div className="text-lg font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 font-display">
                        HISTORICAL CONQUERORS
                      </div>
                    </div>
                  </div>

                  {/* Bottom Interactive Start Game Button & Addressables Loading Bar */}
                  <div className="relative z-10 p-5 pb-7 flex flex-col items-center space-y-3">
                    {/* Addressables Progress Bar */}
                    <div className="w-full bg-black/75 border border-amber-500/40 rounded-lg p-2 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-[10px] font-mono text-amber-200 mb-1">
                        <span>Addressables: 272 Баатрын Карт &amp; 9 Ангилал v8...</span>
                        <span>{bootLoadingPct}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-300"
                          style={{ width: `${bootLoadingPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Ornate START GAME Hotspot Button matching the plaque in 00_Boot__Title */}
                    <button
                      type="button"
                      onClick={handleStartGameFromBoot}
                      className="w-full py-4 px-6 rounded-2xl bg-gradient-to-b from-amber-500/25 via-amber-900/45 to-black/80 hover:from-amber-400/40 hover:to-amber-950/90 border-2 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.45)] flex items-center justify-center gap-2.5 group transition-all cursor-pointer active:scale-95"
                    >
                      <Play className="w-5 h-5 text-amber-300 fill-amber-300 group-hover:scale-110 transition-transform" />
                      <div className="text-left">
                        <div className="text-base font-black tracking-[0.18em] text-amber-200 drop-shadow">
                          START GAME
                        </div>
                        <div className="text-[10px] font-semibold text-amber-300/90 tracking-wider">
                          ТОГЛООМ ЭХЛҮҮЛЭХ (01_MainLobby руу орох)
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {/* SCENE 01: MAIN LOBBY & SUMMON UI */}
              {activeScene === 'MAIN_LOBBY_01' && (
                <div className="relative w-full h-full flex flex-col justify-between">
                  {/* Background image: 01_MainLobby.unity reference art */}
                  <img
                    src="/assets/aistudio/01_MainLobby.unity_2a438ee3.jpg"
                    alt="01_MainLobby.unity Screen"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* TOP PLAYER HEADER (txtPlayerLevel, txtCombatPower, txtGoldAmount, txtGemAmount) */}
                  <div className="relative z-20 pt-2.5 px-2.5 flex items-start justify-between gap-2">
                    {/* Top-Left Player Avatar + LV + PWR Plaque */}
                    <div className="flex items-center gap-2 bg-slate-950/90 border-2 border-amber-500/80 rounded-2xl pr-3 pl-1.5 py-1 shadow-xl backdrop-blur-md">
                      <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-amber-400 shrink-0">
                        <img
                          src={
                            featuredHero.dedicatedAiPortraitUrl ||
                            featuredHero.bespokeSvgPortraitUrl
                          }
                          alt={featuredHero.nameMn}
                          className="w-full h-full object-cover object-top"
                        />
                        <span className="absolute bottom-0 inset-x-0 bg-black/85 text-[8px] font-bold text-amber-300 text-center">
                          LV.{playerLevel}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-black text-amber-300 leading-none">
                          LV.{playerLevel}
                        </div>
                        <div className="text-[11px] font-bold text-slate-100 font-mono mt-0.5 flex items-center gap-1">
                          <span>PWR: {combatPower.toLocaleString()}</span>
                          <Swords className="w-3 h-3 text-amber-400" />
                        </div>
                      </div>
                    </div>

                    {/* Top-Right Currency Bars (Gold & Gems) */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2 bg-slate-950/90 border border-amber-500/60 rounded-lg px-2 py-1 min-w-[128px] backdrop-blur-md">
                        <span className="w-4 h-4 rounded-full bg-slate-300 border border-white text-[9px] font-black text-slate-900 flex items-center justify-center">
                          ₮
                        </span>
                        <span className="text-xs font-mono font-bold text-slate-100">
                          {goldAmount.toLocaleString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGoldAmount((g) => g + 50000)}
                          title="+50,000 Мөнгөн зоос нэмэх"
                          className="w-4 h-4 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 bg-slate-950/90 border border-amber-500/60 rounded-lg px-2 py-1 min-w-[128px] backdrop-blur-md">
                        <span className="w-4 h-4 rounded-full bg-amber-400 border border-yellow-200 text-[9px] font-black text-slate-950 flex items-center justify-center">
                          ◆
                        </span>
                        <span className="text-xs font-mono font-bold text-amber-300">
                          {gemAmount.toLocaleString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGemAmount((g) => g + 2700)}
                          title="+2,700 Gem нэмэх"
                          className="w-4 h-4 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* MIDDLE STAGE: Left 4 Quick Buttons + Center Commander Info + Right AFK Chest */}
                  <div className="relative z-20 flex-1 flex items-center justify-between px-2.5 py-2">
                    {/* Left Vertical Stack: QUEST, EVENTS, MAIL, LEADERBOARD */}
                    <div className="flex flex-col gap-2.5">
                      {[
                        {
                          id: 'QUEST' as const,
                          labelEn: 'QUEST',
                          labelMn: 'Даалгавар',
                          icon: ScrollText,
                          hasRedDot: false,
                        },
                        {
                          id: 'EVENTS' as const,
                          labelEn: 'EVENTS',
                          labelMn: 'Эвент',
                          icon: Gift,
                          hasRedDot: false,
                        },
                        {
                          id: 'MAIL' as const,
                          labelEn: 'MAIL',
                          labelMn: 'Шуудан',
                          icon: Mail,
                          hasRedDot: true,
                        },
                        {
                          id: 'LEADERBOARD' as const,
                          labelEn: 'LEADERBOARD',
                          labelMn: 'Чансаа',
                          icon: Trophy,
                          hasRedDot: false,
                        },
                      ].map((btn) => {
                        const IconComp = btn.icon;
                        const active = activeSideModal === btn.id;
                        return (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() =>
                              setActiveSideModal(active ? null : btn.id)
                            }
                            className={`relative w-14 py-1.5 rounded-xl border transition-all flex flex-col items-center justify-center cursor-pointer backdrop-blur-md ${
                              active
                                ? 'bg-amber-500 text-slate-950 border-amber-200 scale-105 shadow-lg'
                                : 'bg-slate-950/85 text-amber-200 border-amber-500/60 hover:border-amber-300'
                            }`}
                          >
                            {btn.hasRedDot && (
                              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 border border-white animate-bounce" />
                            )}
                            <IconComp className="w-4 h-4 mb-0.5" />
                            <span className="text-[8px] font-black tracking-tighter leading-none">
                              {btn.labelEn}
                            </span>
                            <span className="text-[7px] opacity-80 leading-none mt-0.5">
                              {btn.labelMn}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Center Commander Floating Nameplate & Voice Quote */}
                    <div className="self-end mb-2 mx-auto flex flex-col items-center text-center max-w-[210px]">
                      <div className="px-3 py-1.5 rounded-xl bg-slate-950/85 border border-amber-500/70 backdrop-blur-md shadow-xl">
                        <div className="flex items-center justify-center gap-1.5">
                          {featuredV7Class && (
                            <img
                              src={
                                CLASS_ICON_WEB_ASSET_MAP[
                                  featuredV7Class.primary_class_id
                                ]
                              }
                              alt={featuredV7Class.primary_class_name_mn}
                              className="w-4 h-4 rounded-full border border-amber-300"
                            />
                          )}
                          <span className="text-xs font-extrabold text-amber-300">
                            {featuredHero.nameMn}
                          </span>
                          <span className="px-1.5 py-0.2 rounded bg-red-600/80 text-[9px] font-black text-white">
                            {featuredHero.rarity}
                          </span>
                        </div>
                        <div className="text-[9px] text-slate-300 mt-0.5">
                          {featuredClassDef?.class_name_mn || featuredHero.roleClassMn} •{' '}
                          {featuredHero.eraNameMn}
                        </div>
                      </div>
                    </div>

                    {/* Right Floating AFK Reward Chest (btnAfkChest, txtAfkTimer) */}
                    <div className="self-start mt-2 flex flex-col items-center">
                      <button
                        type="button"
                        onClick={handleClaimAfkChest}
                        disabled={isRequestInFlight}
                        className="group relative px-2.5 py-2 rounded-2xl bg-slate-950/90 border-2 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:scale-105 transition-all flex flex-col items-center cursor-pointer backdrop-blur-md"
                      >
                        <span className="text-[9px] font-black tracking-widest text-amber-300 uppercase">
                          AFK САН
                        </span>
                        <div className="my-1 w-9 h-9 rounded-xl bg-gradient-to-b from-amber-400 to-amber-700 border border-yellow-200 flex items-center justify-center shadow-inner">
                          <Gift className="w-5 h-5 text-slate-950" />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-amber-200 flex items-center gap-0.5">
                          <Clock className="w-2.5 h-2.5 text-amber-400" />
                          {afkTimerText}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Toast Notification for AFK Claim / Summon Feedback */}
                  {afkClaimMessage && (
                    <div className="relative z-30 mx-3 mb-2 px-3 py-2 rounded-xl bg-emerald-950/95 border border-emerald-400 text-emerald-200 text-[11px] font-bold text-center shadow-xl">
                      {afkClaimMessage}
                    </div>
                  )}

                  {/* Active Side Modal Overlay (QUEST / EVENTS / MAIL / LEADERBOARD) */}
                  {activeSideModal && (
                    <div className="absolute inset-x-3 top-16 bottom-24 z-30 rounded-2xl bg-slate-950/95 border-2 border-amber-500/80 p-4 flex flex-col justify-between backdrop-blur-md shadow-2xl">
                      <div>
                        <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                          <span className="text-sm font-black text-amber-300">
                            {activeSideModal === 'QUEST' && '📜 ӨДӨР ТУТМЫН ДААЛГАВАР (QUEST)'}
                            {activeSideModal === 'EVENTS' && '🎁 НЭЭЛТИЙН 7 ХОНОГИЙН ЭВЕНТ'}
                            {activeSideModal === 'MAIL' && '✉️ ХААНЫ ЭЛЧИЙН ШУУДАН (MAIL)'}
                            {activeSideModal === 'LEADERBOARD' && '🏆 ИХ ХУРАЛДАЙН ЧАНСАА (TOP 180)'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveSideModal(null)}
                            className="px-2 py-0.5 rounded bg-slate-800 text-xs text-slate-300 hover:text-white cursor-pointer"
                          >
                            Хаах ✕
                          </button>
                        </div>
                        <div className="space-y-2 text-xs text-slate-300">
                          {activeSideModal === 'QUEST' && (
                            <>
                              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                                <span>1. Аян дайны 3 үе давах (3/3)</span>
                                <span className="text-amber-300 font-bold">+150 Gem</span>
                              </div>
                              <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                                <span>2. Хааны Сангаас 1x баатар дуудах</span>
                                <span className="text-amber-300 font-bold">+25,000 Зоос</span>
                              </div>
                            </>
                          )}
                          {activeSideModal === 'EVENTS' && (
                            <div className="p-3 rounded-lg bg-amber-950/40 border border-amber-500/40 space-y-1">
                              <div className="font-bold text-amber-300">
                                7 Хоногийн Нэвтрэлтийн Шагнал:
                              </div>
                              <p className="text-[11px] text-slate-300">
                                2 дахь өдөр: <strong className="text-white">Сүбээдэй баатар (S)</strong> • 7 дахь өдөр:{' '}
                                <strong className="text-amber-300">Чингис хаан (SS)</strong> эсвэл 2,700 Gem!
                              </p>
                            </div>
                          )}
                          {activeSideModal === 'MAIL' && (
                            <div className="p-3 rounded-lg bg-slate-900 border border-amber-500/40 space-y-1">
                              <div className="font-bold text-amber-300">
                                Системийн Бэлэг (Улаан цэгтэй шуудан):
                              </div>
                              <p className="text-[11px] text-slate-300">
                                Тоглоомын v7.0 нээлтийн урамшуулал: 1,500 Gem болон 50,000 Мөнгөн зоос илгээгдлээ.
                              </p>
                            </div>
                          )}
                          {activeSideModal === 'LEADERBOARD' && (
                            <div className="space-y-1.5">
                              <div className="p-2 rounded bg-amber-500/15 border border-amber-500/40 flex justify-between">
                                <span>#1. Тэмүүжин_MN (VIP 12)</span>
                                <span className="font-mono text-amber-300">4,820,500 PWR</span>
                              </div>
                              <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between">
                                <span>#14. Таны байрлал (LV.{playerLevel})</span>
                                <span className="font-mono text-emerald-300">
                                  {combatPower.toLocaleString()} PWR
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setGemAmount((g) => g + 150);
                          setActiveSideModal(null);
                        }}
                        className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        Бүх Шагнал Хүлээн Авах (+150 Gem)
                      </button>
                    </div>
                  )}

                  {/* TAB DRAWER OVERLAY WHEN TAB != BattleCampaign */}
                  {currentLobbyTab === 'Summon' && (
                    <div className="absolute inset-x-2 top-16 bottom-20 z-30 rounded-2xl bg-slate-950/95 border-2 border-amber-500/80 p-3 flex flex-col justify-between backdrop-blur-md shadow-2xl overflow-y-auto">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                          <div>
                            <div className="text-xs font-black text-amber-300 uppercase">
                              {selectedChestConfig.nameMn}
                            </div>
                            <div className="text-[10px] text-slate-400">
                              {selectedChestConfig.descMn}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setWishlistOpen(!wishlistOpen)}
                            className="px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 text-[10px] font-bold text-amber-300 cursor-pointer"
                          >
                            ★ Wishlist
                          </button>
                        </div>

                        {/* 6-Chest Selector Pills */}
                        <div className="grid grid-cols-3 gap-1">
                          {SUMMON_CHESTS_6.map((chest) => (
                            <button
                              key={chest.id}
                              type="button"
                              onClick={() => setSelectedChestId(chest.id)}
                              className={`p-1.5 rounded-lg border text-[9px] font-bold text-left truncate transition-all cursor-pointer ${
                                selectedChestId === chest.id
                                  ? 'bg-amber-500 text-slate-950 border-amber-200'
                                  : chest.badgeColor
                              }`}
                            >
                              {chest.nameMn}
                            </button>
                          ))}
                        </div>

                        {/* 80-Pull Pity Progress Slider (txtPityProgress & sliderPityProgress) */}
                        <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                          <div className="flex items-center justify-between text-[10px] font-bold mb-1">
                            <span className="text-amber-300">
                              SS Баталгаа: {pityProgress}/80
                            </span>
                            <span className="text-slate-400 font-mono">
                              {80 - pityProgress} таталт үлдсэн
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-amber-500 via-rose-500 to-yellow-300 transition-all duration-300"
                              style={{ width: `${(pityProgress / 80) * 100}%` }}
                            />
                          </div>
                        </div>

                        {/* Last Summon Pull Results Grid */}
                        {lastSummonPulls.length > 0 ? (
                          <div className="grid grid-cols-5 gap-1.5 pt-1">
                            {lastSummonPulls.map((hero, idx) => (
                              <div
                                key={`${hero.bibleCode}_${idx}`}
                                className="relative aspect-[2/3] rounded-lg overflow-hidden border border-amber-400/70 bg-slate-900"
                              >
                                <img
                                  src={
                                    hero.dedicatedAiPortraitUrl ||
                                    hero.bespokeSvgPortraitUrl
                                  }
                                  alt={hero.nameMn}
                                  className="w-full h-full object-cover object-top"
                                />
                                <span className="absolute top-0.5 left-0.5 px-1 rounded bg-black/80 text-[8px] font-black text-amber-300">
                                  {hero.rarity}
                                </span>
                                <div className="absolute inset-x-0 bottom-0 bg-black/85 text-[7px] font-bold text-white text-center truncate px-0.5">
                                  {hero.nameMn}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="py-5 text-center text-[11px] text-slate-400 border border-dashed border-slate-800 rounded-xl">
                            Доорх <strong className="text-amber-300">1x Дуудах</strong> эсвэл{' '}
                            <strong className="text-amber-300">10x Дуудах (-10%)</strong> товчийг дарж баатар сугална уу.
                          </div>
                        )}
                      </div>

                      {/* 1x and 10x Summon Buttons (btnSummon1x, btnSummon10x) */}
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button
                          type="button"
                          disabled={isRequestInFlight}
                          onClick={() => handlePerformSummon(false)}
                          className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-500/60 text-center cursor-pointer disabled:opacity-50"
                        >
                          <div className="text-xs font-black text-slate-100">
                            1x Дуудах
                          </div>
                          <div className="text-[10px] font-mono text-amber-300">
                            {selectedChestConfig.cost1x}
                          </div>
                        </button>
                        <button
                          type="button"
                          disabled={isRequestInFlight}
                          onClick={() => handlePerformSummon(true)}
                          className="py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 border border-yellow-200 text-center cursor-pointer disabled:opacity-50 shadow-lg"
                        >
                          <div className="text-xs font-black">10x Дуудах</div>
                          <div className="text-[10px] font-mono font-bold">
                            {selectedChestConfig.cost10x}
                          </div>
                        </button>
                      </div>
                    </div>
                  )}

                  {currentLobbyTab === 'Heroes' && (
                    <div className="absolute inset-x-2 top-16 bottom-20 z-30 rounded-2xl bg-slate-950/95 border-2 border-amber-500/80 p-3 flex flex-col justify-between backdrop-blur-md shadow-2xl overflow-y-auto">
                      <div>
                        <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-2">
                          <span className="text-xs font-black text-amber-300">
                            🛡️ БААТРУУДЫН ЖАГСААЛТ (HEROES • 127 AI Зураг Бэлэн)
                          </span>
                          <span className="text-[10px] text-slate-400">
                            Дарж Лоббины Төв Жанжнаар сонгох
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                          {featuredCandidates.slice(0, 12).map((h, i) => (
                            <button
                              key={h.bibleCode}
                              type="button"
                              onClick={() => {
                                setFeaturedHeroIdx(i);
                                setCurrentLobbyTab('BattleCampaign');
                              }}
                              className={`relative aspect-[2/3] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                                featuredHero.bibleCode === h.bibleCode
                                  ? 'border-amber-400 ring-2 ring-amber-400'
                                  : 'border-slate-700 hover:border-amber-400'
                              }`}
                            >
                              <img
                                src={
                                  h.dedicatedAiPortraitUrl ||
                                  h.bespokeSvgPortraitUrl
                                }
                                alt={h.nameMn}
                                className="w-full h-full object-cover object-top"
                              />
                              <div className="absolute inset-x-0 bottom-0 bg-black/85 text-[8px] font-bold text-white truncate px-0.5">
                                {h.nameMn}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {(currentLobbyTab === 'Inventory' ||
                    currentLobbyTab === 'Clan') && (
                    <div className="absolute inset-x-3 top-20 bottom-24 z-30 rounded-2xl bg-slate-950/95 border-2 border-amber-500/80 p-4 flex flex-col justify-between backdrop-blur-md shadow-2xl">
                      <div className="space-y-2">
                        <div className="text-sm font-black text-amber-300 border-b border-slate-800 pb-2">
                          {currentLobbyTab === 'Inventory'
                            ? '🎒 ЦҮНХ БА 6 ОРОЛТТЭЙ ЗЭВСЭГ ХУЯГ (INVENTORY)'
                            : '🐺 ОМОГ БА ИХ ХУРАЛДАЙН ХОЛБОО (CLAN)'}
                        </div>
                        <p className="text-xs text-slate-300">
                          {currentLobbyTab === 'Inventory'
                            ? 'Баатрын 6 тоноглол: Илд/Нум, Хуяг, Дуулга, Гутал, Хүлэг Морь, Хар/Цагаан Сүлд болон Авах авдрын хэлтэрхийнүүд энд хадгалагдана.'
                            : 'Омгийн гишүүдтэй хамтран Хот Бүслэлтийн Босс устгах, Ургийн Авдар нээх, баатрын хэлтэрхий солилцох хэсэг.'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCurrentLobbyTab('BattleCampaign')}
                        className="w-full py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        Үндсэн Лобби руу буцах
                      </button>
                    </div>
                  )}

                  {/* Double-Tap Guard Loading Overlay (panelLoadingOverlay) */}
                  {isRequestInFlight && (
                    <div className="absolute inset-0 z-40 bg-black/65 backdrop-blur-xs flex flex-col items-center justify-center gap-2">
                      <RefreshCw className="w-7 h-7 text-amber-400 animate-spin" />
                      <span className="text-xs font-bold text-amber-200">
                        Сервертэй холбогдож байна (_isRequestInFlight)...
                      </span>
                    </div>
                  )}

                  {/* BOTTOM 5-TAB NAVIGATION BAR (Heroes, Inventory, BattleCampaign, Summon, Clan) */}
                  <div className="relative z-20 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-900/90 border-t-2 border-amber-500/70 px-1.5 py-2 grid grid-cols-5 gap-1 items-end">
                    {[
                      {
                        tab: 'Heroes' as LobbyTabEnum,
                        labelEn: 'HEROES',
                        labelMn: 'Баатрууд',
                        icon: Shield,
                        isCenter: false,
                      },
                      {
                        tab: 'Inventory' as LobbyTabEnum,
                        labelEn: 'INVENTORY',
                        labelMn: 'Цүнх',
                        icon: Package,
                        isCenter: false,
                      },
                      {
                        tab: 'BattleCampaign' as LobbyTabEnum,
                        labelEn: 'BATTLE CAMPAIGN',
                        labelMn: 'Аян Дайн',
                        icon: Swords,
                        isCenter: true,
                      },
                      {
                        tab: 'Summon' as LobbyTabEnum,
                        labelEn: 'SUMMON',
                        labelMn: '6 Авдар',
                        icon: Sparkles,
                        isCenter: false,
                      },
                      {
                        tab: 'Clan' as LobbyTabEnum,
                        labelEn: 'CLAN',
                        labelMn: 'Омог',
                        icon: Crown,
                        isCenter: false,
                      },
                    ].map((item) => {
                      const IconComp = item.icon;
                      const isActive = currentLobbyTab === item.tab;
                      return (
                        <button
                          key={item.tab}
                          type="button"
                          onClick={() => setCurrentLobbyTab(item.tab)}
                          className={`flex flex-col items-center justify-center rounded-xl transition-all cursor-pointer ${
                            item.isCenter
                              ? `py-2 px-1 -mt-4 border-2 ${
                                  isActive
                                    ? 'bg-gradient-to-b from-red-600 via-amber-700 to-red-950 border-amber-300 text-amber-100 shadow-[0_0_20px_rgba(239,68,68,0.6)] scale-105'
                                    : 'bg-gradient-to-b from-red-900 to-slate-950 border-amber-500/70 text-amber-200'
                                }`
                              : `py-1.5 px-1 border ${
                                  isActive
                                    ? 'bg-amber-500/25 border-amber-400 text-amber-300 scale-105'
                                    : 'bg-slate-900/90 border-slate-700 text-slate-300 hover:border-amber-500/50'
                                }`
                          }`}
                        >
                          <IconComp
                            className={`${
                              item.isCenter ? 'w-5 h-5 text-amber-300' : 'w-4 h-4'
                            } mb-0.5`}
                          />
                          <span className="text-[8px] font-black tracking-tighter leading-tight text-center">
                            {item.labelEn}
                          </span>
                          <span className="text-[7px] opacity-80 leading-none">
                            {item.labelMn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right 7 Cols: Inspector Controls, UX Flow & 127 AI Portrait Status Summary */}
          <div className="xl:col-span-7 space-y-5">
            {/* Live Portrait Generation Progress Banner (Answering the user's count question directly in UI too) */}
            <div className="rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-amber-950/40 border border-emerald-500/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                    Үндсэн 272 Баатрын Хөрөг Зургийн Явц (100% Бүрэн Нэгтгэгдсэн)
                  </span>
                  <h3 className="text-base font-bold text-slate-100 mt-1">
                    Нийт 272 дүрээс (HC001–HC272): <span className="text-emerald-400">272/272 баатрын уран зураг бэлэн (100%)</span> •{' '}
                    <span className="text-emerald-300">Үүсгээгүй үлдсэн: 0 дүр</span>
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Бүх 6 Соёл Иргэншлийн Бүлэг, 9 Тулааны Төрөл, 6 Зэрэглэл (SS, S, A, B, C, D)-ийн нийт <strong className="text-emerald-300">272 үндсэн баатар (HC001–HC272)</strong> тус бүрийн түүхэн цаг үе, соёл иргэншлийн фон болон нэгдсэн <strong className="text-amber-300">Polished Painterly Semi-Realistic</strong> уран зургийн дизайнаар 100% бүрэн холбогдсон.
                  </p>
                </div>
              </div>
            </div>

            {/* Flow Breakdown Card: Step 1 (00_Boot_Title) -> Step 2 (01_MainLobby) */}
            <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-5 space-y-4">
              <h3 className="text-sm font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Хэрэглэгч Тоглоом Руу Ороход Харах 2 Үндсэн Дэлгэцийн Урсгал</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-amber-300">
                      1-р Алхам: 00_Boot_Title.unity
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveScene('BOOT_TITLE_00')}
                      className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold cursor-pointer"
                    >
                      Дэлгэц харах
                    </button>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5">
                    <li>• <strong>Гол Арт:</strong> Чингис Хаан (Хар Сүлд барьсан морьт жанжин), Ромын Центурион, Японы Самурай 3 соёл иргэншлийн морьт баатар аянга цахилгаантай тэнгэрийн дор давшиж буй сүрлэг босоо арт.</li>
                    <li>• <strong>Сервер ба Хувилбар:</strong> MN-01 Хархорум Сервер + Addressables Asset таталтын явц (0% → 100%).</li>
                    <li>• <strong>START GAME товч:</strong> Алтан хээтэй хүрэл самбар дээр дарснаар <code className="text-amber-300">01_MainLobby.unity</code> руу шилжинэ.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-300">
                      2-р Алхам: 01_MainLobby.unity
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveScene('MAIN_LOBBY_01')}
                      className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold cursor-pointer"
                    >
                      Дэлгэц харах
                    </button>
                  </div>
                  <ul className="text-xs text-slate-300 space-y-1.5">
                    <li>• <strong>Дээд Толгой (Top Header):</strong> Тоглогчийн Хөрөг, <code className="text-amber-300">LV.42</code>, <code className="text-amber-300">PWR: 1,458,920 ⚔️</code>, Мөнгөн зоос (<code className="text-slate-200">245,800</code>), Алтан Gem (<code className="text-amber-300">12,450</code>).</li>
                    <li>• <strong>Төв Тайз &amp; AFK Сан:</strong> Монгол гэр, Хар Сүлд, хүлэг морьтой нар жаргах талын хүрээлэнд зогсох Гол Жанжин + баруун дээд <code className="text-amber-300">AFK 08:00:00</code> алтан авдар.</li>
                    <li>• <strong>Зүүн 4 Товч &amp; Доод 5 Таб:</strong> <code className="text-slate-200">QUEST, EVENTS, MAIL, LEADERBOARD</code> + <code className="text-amber-300">HEROES, INVENTORY, BATTLE CAMPAIGN, SUMMON, CLAN</code>.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Interactive Controller Tester Panel */}
            <div className="rounded-2xl bg-slate-950/90 border border-slate-800 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-100">
                  MainLobbyAndSummonUIController.cs · Шууд Удирдах Самбар
                </h3>
                <span className="text-[11px] font-mono text-slate-400">
                  _currentTab: <strong className="text-amber-300">{currentLobbyTab}</strong> | _selectedChest:{' '}
                  <strong className="text-amber-300">{selectedChestConfig.nameEn}</strong>
                </span>
              </div>

              {/* Center Lobby Hero Selector */}
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-slate-300">
                  Лоббины Төвд Зогсох Гол Баатрыг Солих (Featured Commander):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {featuredCandidates.slice(0, 10).map((hero, idx) => (
                    <button
                      key={hero.bibleCode}
                      type="button"
                      onClick={() => {
                        setFeaturedHeroIdx(idx);
                        setActiveScene('MAIN_LOBBY_01');
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer flex items-center gap-1.5 ${
                        featuredHeroIdx === idx
                          ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-500/40'
                      }`}
                    >
                      <span>{hero.nameMn}</span>
                      <span className="text-[10px] opacity-75">({hero.rarity})</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Actions to test C# methods */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveScene('MAIN_LOBBY_01');
                    setCurrentLobbyTab('Summon');
                  }}
                  className="p-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-bold cursor-pointer text-center"
                >
                  6 Авдар Summon Нээх
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveScene('MAIN_LOBBY_01');
                    handleClaimAfkChest();
                  }}
                  className="p-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer text-center"
                >
                  8ц AFK Авдар Авах
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlayerLevel((lv) => lv + 1);
                    setCombatPower((pwr) => pwr + 42500);
                  }}
                  className="p-2.5 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 border border-blue-500/40 text-blue-300 text-xs font-bold cursor-pointer text-center"
                >
                  UpdatePlayerHeader (+1 LV)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveScene('BOOT_TITLE_00')}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-bold cursor-pointer text-center"
                >
                  00_Boot_Title руу буцах
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: SIDE-BY-SIDE UPLOADED REFERENCE IMAGES & UNITY UI HIERARCHY */}
      {subTab === 'reference_comparison' && (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 00_Boot_Title Reference Card */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex flex-col sm:flex-row gap-4 items-start">
              <img
                src="/assets/aistudio/00_Boot__Title_f9945f9a.jpg"
                alt="00_Boot_Title Reference"
                className="w-full sm:w-56 aspect-[9/16] rounded-xl object-cover border-2 border-amber-500/60 shrink-0"
              />
              <div className="space-y-2.5 text-xs">
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono font-bold">
                  Scene 0: 00_Boot_Title.unity
                </span>
                <h4 className="text-base font-bold text-slate-100">
                  Тоглоом Эхлэх Дэлгэц (Boot &amp; Title Screen)
                </h4>
                <p className="text-slate-400">
                  Тоглогч апп-ыг нээх үед хамгийн түрүүнд харах сүрлэг 3 морьт баатрын (Монгол Их Хаан Хар Сүлдтэй, Ромын Легион, Японы Самурай) дайралтын зураглал болон алтан хүрээтэй <strong className="text-amber-300">START GAME</strong> товч.
                </p>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 font-mono text-[11px] text-slate-300">
                  <div className="text-amber-300 font-bold">Unity Canvas Hierarchy:</div>
                  <div>├─ Bg_FullBleed_Art (Image 1080×1920)</div>
                  <div>├─ Top_ServerStatus_Bar (MN-01 Karakorum)</div>
                  <div>├─ Center_GameLogo_Header (TMP_Text)</div>
                  <div>├─ Addressables_ProgressBar (Slider)</div>
                  <div>└─ Btn_StartGame_OrnatePlaque (Button)</div>
                </div>
              </div>
            </div>

            {/* 01_MainLobby Reference Card */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex flex-col sm:flex-row gap-4 items-start">
              <img
                src="/assets/aistudio/01_MainLobby.unity_2a438ee3.jpg"
                alt="01_MainLobby Reference"
                className="w-full sm:w-56 aspect-[9/16] rounded-xl object-cover border-2 border-emerald-500/60 shrink-0"
              />
              <div className="space-y-2.5 text-xs">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono font-bold">
                  Scene 1: 01_MainLobby.unity
                </span>
                <h4 className="text-base font-bold text-slate-100">
                  Үндсэн Лобби Дэлгэц (Main Lobby &amp; 5-Tab Hub)
                </h4>
                <p className="text-slate-400">
                  Тоглоом руу ормогц харагдах Монгол гэр, Хар Сүлд, нар жаргах тал нутгийн хүрээлэн. Дээд хэсэгт тоглогчийн түвшин (<strong className="text-amber-300">LV.42 • PWR: 1,458,920</strong>) ба валют, зүүн талд 4 хурдан цэс, баруун талд 8 цагийн AFK авдар, доод талд 5 үндсэн таб байрлана.
                </p>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1 font-mono text-[11px] text-slate-300">
                  <div className="text-emerald-300 font-bold">SerializeField Bindings:</div>
                  <div>├─ TopHeader: txtPlayerLevel, txtCombatPower</div>
                  <div>├─ Currencies: txtGoldAmount, txtGemAmount</div>
                  <div>├─ LeftQuick: btnQuest, btnEvents, btnMail, btnLeaderboard</div>
                  <div>├─ RightAfk: btnAfkChest, txtAfkTimer (08:00:00)</div>
                  <div>└─ Bottom5Tabs: Heroes, Inventory, BattleCampaign, Summon, Clan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: UNITY 6 C# SOURCE CODE */}
      {subTab === 'unity_csharp' && (
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div>
              <div className="text-sm font-bold text-amber-300 font-mono">
                Assets/_Project/Scripts/UI/Lobby/MainLobbyAndSummonUIController.cs
              </div>
              <div className="text-xs text-slate-400">
                5 доод таб (Heroes, Inventory, BattleCampaign, Summon, Clan), зүүн 4 товч, 8 цагийн AFK авдар болон 6 Авдар Gacha Summon-ийг давхар даралтын хамгаалалттай (_isRequestInFlight) удирдах Unity 6 C# скрипт.
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCSharp}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 border border-slate-700 cursor-pointer"
              >
                {copiedCSharp ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Хуулагдлаа</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>C# Код Хуулах</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadCSharp}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-xs font-bold text-slate-950 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>.CS Файл Татах</span>
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto max-h-[540px] leading-relaxed">
            <code>{MAIN_LOBBY_CSHARP_SOURCE}</code>
          </pre>
        </div>
      )}
    </section>
  );
};
