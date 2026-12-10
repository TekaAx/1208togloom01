import React, { useState } from 'react';
import {
  Coins,
  PackageOpen,
  Shield,
  TrendingUp,
  Trophy,
  Brain,
  Check,
  Copy,
  Download,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Flame,
  Gift,
  Bell,
  Clock,
  Users,
  FileSpreadsheet,
  Sliders,
  Crown,
  MessageSquare,
  Share2,
  Eye,
  GitCompare,
  Heart,
  Landmark,
  Stamp,
  ArrowRightLeft,
  Volume2,
} from 'lucide-react';
import {
  ECONOMY_CURRENCIES_5,
  SIX_CHESTS_SPECS,
  QPAY_PACKAGES_6,
  HERO_SHARD_RULES_6,
  EQUIPMENT_SLOTS_6,
  CREST_CRAFTING_TIERS,
  LEADERBOARD_CATEGORIES_4,
  RETENTION_PSYCHOLOGY_7,
  LIVE_OPS_WEEKLY_SCHEDULE_7,
  PLAYFAB_SERVER_STATISTICS_10,
  EXCEL_MODEL_13_SHEETS,
  UNITY_PLAYFAB_ECONOMY_SCRIPTS,
  DEFAULT_IH_URGUU_5_PEDESTALS,
  AVATAR_FRAMES_AND_CHAT_BUBBLES,
  FRIEND_COLLECTION_PROFILES,
  LIMITED_ANIMATED_SKINS_5,
  KHURALDAI_6_FACTION_THRONES,
  KHURALDAI_STRATEGIST_ADVISORS,
  AFFINITY_MILESTONES_LV1_TO_LV10,
  CULTURAL_AFFINITY_GIFTS_9,
  HERO_AFFINITY_TRIVIA_QUESTIONS,
  TREASURE_ENDOWMENT_7_SECRETS,
  SixChestSpec,
  EquipmentSlotSpec,
  ShowcasePedestalHeroSpec,
  KhuraldaiFactionThroneSpec,
} from '../data/economyMonetizationMasterData';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from '../data/eraVariantCardExpansion220Data';

type EconomyStudioTab =
  | 'CHESTS_6_GACHA'
  | 'QPAY_6_PACKAGES'
  | 'GEAR_6_SLOTS_CREST'
  | 'REVENUE_300M_EXCEL'
  | 'LEADERBOARD_180_HALL'
  | 'RETENTION_7_PSYCHOLOGY'
  | 'FLEX_5_SHOWCASE'
  | 'KHURALDAI_AFFINITY_TREASURE';

interface ChatFlexFeedMessage {
  id: string;
  senderName: string;
  titlePrefixMn: string;
  frameNameMn: string;
  bubbleNameMn: string;
  channelLabelMn: string;
  heroSnapshot: ShowcasePedestalHeroSpec;
  envyCount: number;
  respectCount: number;
  timestampMn: string;
}

interface GachaDropResult {
  id: string;
  rarity: 'D' | 'C' | 'B' | 'A' | 'S' | 'SS';
  itemNameMn: string;
  isNewCard: boolean;
  convertedShards: number;
  noteMn: string;
}

const WISHLIST_CANDIDATES_SS = [
  { code: 'HC001', nameMn: 'Чингис хаан (Тал нутаг · SS)' },
  { code: 'HC002', nameMn: 'Сүбээдэй баатар (Тал нутаг · SS)' },
  { code: 'HC006', nameMn: 'Македоны Александр (Өрнөд · SS)' },
  { code: 'HC011', nameMn: 'Саладин (Цөл · SS)' },
  { code: 'HC017', nameMn: 'Ода Нобунага (Дорно · SS)' },
  { code: 'HC007', nameMn: 'Юлий Цезарь (Өрнөд · SS)' },
  { code: 'HC014', nameMn: 'Цинь Шихуанди (Дорно · SS)' },
  { code: 'HC012', nameMn: 'II Мехмед Султан (Цөл · SS)' },
];

export const EconomyAndMonetizationStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<EconomyStudioTab>('CHESTS_6_GACHA');

  // Live Interactive Player Wallet & Progression State
  const [gems, setGems] = useState<number>(3300);
  const [gold, setGold] = useState<number>(250000);
  const [warMedals, setWarMedals] = useState<number>(1200);
  const [arenaTokens, setArenaTokens] = useState<number>(800);
  const [crestFragments, setCrestFragments] = useState<number>(75);
  const [piggyBankGems, setPiggyBankGems] = useState<number>(1850); // Caps at 3,000, never expires
  const [chinggisShards, setChinggisShards] = useState<number>(30); // Balanced Endowed Progress: 30/100 A/S Hero Shards
  const [ownedBorteKhatun, setOwnedBorteKhatun] = useState<boolean>(false);

  // Gacha & Pity State
  const [selectedChestId, setSelectedChestId] = useState<SixChestSpec['id']>(
    'CHEST_04_ROYAL_TREASURY'
  );
  const [pityCounters, setPityCounters] = useState<{
    CHEST_02_WAR_SPOILS: number;
    CHEST_03_CLAN_LINEAGE: number;
    CHEST_04_ROYAL_TREASURY: number;
    CHEST_05_GREAT_KHAN_DECREE: number;
    CHEST_06_BLACKSMITH_FORGE: number;
  }>({
    CHEST_02_WAR_SPOILS: 8,
    CHEST_03_CLAN_LINEAGE: 19,
    CHEST_04_ROYAL_TREASURY: 64,
    CHEST_05_GREAT_KHAN_DECREE: 52,
    CHEST_06_BLACKSMITH_FORGE: 38,
  });
  const [eventGuaranteedFeaturedNext, setEventGuaranteedFeaturedNext] =
    useState<boolean>(false);
  const [wishlistCodes, setWishlistCodes] = useState<string[]>([
    'HC001',
    'HC002',
    'HC006',
    'HC011',
    'HC017',
  ]);
  const [focusedGearSlot, setFocusedGearSlot] =
    useState<EquipmentSlotSpec['id']>('WEAPON');
  const [ownedHeroCodes, setOwnedHeroCodes] = useState<string[]>([
    'HC003',
    'HC004',
    'HC008',
    'HC015',
  ]);
  const [recentDrops, setRecentDrops] = useState<GachaDropResult[]>([]);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // QPay Store State
  const [firstBuy2xMode, setFirstBuy2xMode] = useState<boolean>(true);
  const [clanGiftCount, setClanGiftCount] = useState<number>(2);

  // 6-Slot Equipment & Crest Crafting State
  const [equippedSetPieces, setEquippedSetPieces] = useState<number>(4);
  const [craftedCrests, setCraftedCrests] = useState<string[]>([
    'Есөн Хөлт Хар Сүлд (A · 1★)',
  ]);

  // 300M MNT Revenue Calculator Interactive State
  const [calcScenario, setCalcScenario] = useState<
    'MN_BASE' | 'GLOBAL_OPTIMISTIC' | 'GLOBAL_CONSERVATIVE'
  >('MN_BASE');
  const [dauInput, setDauInput] = useState<number>(20000);
  const [payingUsersInput, setPayingUsersInput] = useState<number>(600);
  const [arppuMntInput, setArppuMntInput] = useState<number>(30000);
  const [monthlyAdMobMntInput, setMonthlyAdMobMntInput] =
    useState<number>(13500000);
  const [qpaySharePct, setQpaySharePct] = useState<number>(80); // 80% via QPay (1% fee), 20% via Store (15% fee)
  const [citTaxRatePct, setCitTaxRatePct] = useState<number>(10); // 10% CIT

  // Hall of Fame 180 Hero Leaderboard State
  const [activeLeaderboardCategory, setActiveLeaderboardCategory] = useState<
    'HERO_180_RANK' | 'CLAN_TERRITORY' | 'NATIONAL_GLOBAL_CP' | 'TOWER_ARENA_SKILL'
  >('HERO_180_RANK');
  const [selectedHeroForRank, setSelectedHeroForRank] = useState<string>('HC002');
  const [myHeroCp, setMyHeroCp] = useState<number>(147200);

  // Retention Lab State
  const [loginStreakDay, setLoginStreakDay] = useState<number>(6);
  const [afkElapsedHours, setAfkElapsedHours] = useState<number>(8.0);
  const [redDots, setRedDots] = useState<{
    quests: boolean;
    chests: boolean;
    album180: boolean;
    clanRaid: boolean;
    hallOfFame: boolean;
  }>({
    quests: true,
    chests: true,
    album180: true,
    clanRaid: true,
    hallOfFame: true,
  });
  const [merchantPopupOpen, setMerchantPopupOpen] = useState<boolean>(false);
  const [selectedScriptId, setSelectedScriptId] = useState<string>(
    UNITY_PLAYFAB_ECONOMY_SCRIPTS[0].id
  );
  const [copiedScript, setCopiedScript] = useState<boolean>(false);

  // =====================================================================
  // 5 SOCIAL FLEXING & "ИХ ӨРГӨӨ" SHOWCASE STATE
  // =====================================================================
  const [serverGoldenMarquee, setServerGoldenMarquee] = useState<string>(
    '📢 [СЕРВЕР ЗАРЛАЛ]: Тоглогч [Батаа_MN] саяхан «Хааны Сан» авдраас Домогт [SS Чингис Хаан] баатрыг сугалж, 5★ Алтан Гэрэлт Хүрээг идэвхжүүллээ! Баяр хүргэе!'
  );
  const [pedestals, setPedestals] = useState<ShowcasePedestalHeroSpec[]>(
    DEFAULT_IH_URGUU_5_PEDESTALS
  );
  const [selectedPedestalSlot, setSelectedPedestalSlot] = useState<number>(1);
  const [activeFrameId, setActiveFrameId] = useState<string>(
    'FRAME_BLAZING_DRAGON'
  );
  const [activeBubbleId, setActiveBubbleId] = useState<string>(
    'BUBBLE_GOLDEN_GEREGE'
  );
  const [selectedFriendId, setSelectedFriendId] = useState<string>(
    'FRIEND_01_BOLD'
  );
  const [myAlbumCollectedCount, setMyAlbumCollectedCount] = useState<number>(95);
  const [selectedSkinId, setSelectedSkinId] = useState<string>(
    'SKIN_01_ETERNAL_SKY_CHINGGIS'
  );
  const [inspectedFlexHero, setInspectedFlexHero] =
    useState<ShowcasePedestalHeroSpec>(DEFAULT_IH_URGUU_5_PEDESTALS[0]);
  const [chatFlexMessages, setChatFlexMessages] = useState<ChatFlexFeedMessage[]>(
    [
      {
        id: 'FLEX_MSG_1',
        senderName: 'Тэмүүжин_VIP',
        titlePrefixMn: '[Дэлхийн №1 Сүбээдэй]',
        frameNameMn: '🔥 Галт Луугийн Эргэлдэгч Алтан Хүрээ',
        bubbleNameMn: '🪙 "Алтан Гэрэгэ" Хааны Зарлиг Бөмбөлөг',
        channelLabelMn: 'Дэлхийн Чат',
        heroSnapshot: DEFAULT_IH_URGUU_5_PEDESTALS[0],
        envyCount: 48,
        respectCount: 112,
        timestampMn: '2 минутын өмнө',
      },
      {
        id: 'FLEX_MSG_2',
        senderName: 'Болд_Баатар',
        titlePrefixMn: '[Түмтийн Ноён]',
        frameNameMn: '⚡ Мөнх Тэнгэрийн Цэнхэр Аянга Хүрээ',
        bubbleNameMn: '👑 "Их Хааны Хаш Тамга" Тусгай Бөмбөлөг',
        channelLabelMn: 'Аймгийн Чат',
        heroSnapshot: DEFAULT_IH_URGUU_5_PEDESTALS[1],
        envyCount: 29,
        respectCount: 64,
        timestampMn: 'Just now',
      },
    ]
  );

  // =====================================================================
  // TAB 8: "ИХ ХУРАЛДАЙН ТАНХИМ", AFFINITY Lv.1–10 & 7 ЭРДЭНЭСИЙН МЕХАНИК STATE
  // =====================================================================
  const [khuraldaiThrones, setKhuraldaiThrones] = useState<
    KhuraldaiFactionThroneSpec[]
  >(KHURALDAI_6_FACTION_THRONES);
  const [khuraldaiHallLevel, setKhuraldaiHallLevel] = useState<1 | 2 | 3>(2); // Lv.1=10%, Lv.2=15%, Lv.3=20%
  const [selectedAdvisorId, setSelectedAdvisorId] = useState<
    'SUN_TZU' | 'ZHUGE_LIANG' | 'MANDUKHAI_SAGE'
  >('SUN_TZU');

  // Affinity Lv.1 -> Lv.10 State per Hero
  const [selectedAffinityHeroCode, setSelectedAffinityHeroCode] =
    useState<string>('HC_001');
  const [heroAffinityMap, setHeroAffinityMap] = useState<
    Record<string, { exp: number; level: number }>
  >({
    HC_001: { exp: 1650, level: 9 }, // Чингис Хаан (Near Lv.10 Soul Oath!)
    HC_002: { exp: 1120, level: 6 }, // Сүбээдэй Баатар
    HC_017: { exp: 740, level: 4 }, // Ода Нобунага
    HC_011: { exp: 1850, level: 10 }, // Саладин Султан (Lv.10 Soul Oath Active!)
  });
  const [selectedTriviaOptionIdx, setSelectedTriviaOptionIdx] = useState<
    number | null
  >(null);

  // 7 Endowment & Sunk Cost Treasure Mechanics State
  const [customOwnerName, setCustomOwnerName] =
    useState<string>('Тэмүүжин_MN');
  const [customWeaponName, setCustomWeaponName] = useState<string>(
    'Хөх Тэнгэрийн Алтан Илд'
  );
  const [mintedSerialNumber, setMintedSerialNumber] =
    useState<string>('#007/100');
  const [oldGearRefineLv, setOldGearRefineLv] = useState<number>(12);
  const [newSsGearRefineLv, setNewSsGearRefineLv] = useState<number>(0);
  const [sensoryJuicePulse, setSensoryJuicePulse] = useState<boolean>(false);

  const selectedChest =
    SIX_CHESTS_SPECS.find((c) => c.id === selectedChestId) ||
    SIX_CHESTS_SPECS[3];

  // Helper: Toggle Wishlist Hero (Max 5)
  const handleToggleWishlist = (code: string) => {
    if (wishlistCodes.includes(code)) {
      if (wishlistCodes.length <= 1) return;
      setWishlistCodes((prev) => prev.filter((c) => c !== code));
    } else {
      if (wishlistCodes.length >= 5) {
        setStatusBanner(
          'Хүслийн жагсаалтад дээд тал нь 5 ширхэг SS баатар сонгох боломжтой.'
        );
        return;
      }
      setWishlistCodes((prev) => [...prev, code]);
    }
  };

  // Helper: Simulate 1x or 10x Chest Pull with Pity, Wishlist & Duplicate Shard Conversion
  const handlePullChest = (count: 1 | 10) => {
    const chest = selectedChest;

    // Validate & Deduct Currency
    if (chest.id === 'CHEST_04_ROYAL_TREASURY' || chest.id === 'CHEST_05_GREAT_KHAN_DECREE' || chest.id === 'CHEST_06_BLACKSMITH_FORGE') {
      const cost = count === 1 ? chest.singleGemCost : chest.tenPullGemCost;
      if (gems < cost) {
        setStatusBanner(
          `💎 Gem хүрэлцэхгүй байна! Шаардлагатай: ${cost.toLocaleString()} Gem. QPay дэлгүүр эсвэл Piggy Bank-аас Gem нэмнэ үү.`
        );
        return;
      }
      setGems((g) => g - cost);
    } else if (chest.id === 'CHEST_02_WAR_SPOILS') {
      const tokenCost = count === 1 ? 200 : 1800;
      if (arenaTokens < tokenCost) {
        setStatusBanner(`⚔️ Arena Tokens хүрэлцэхгүй байна (${tokenCost} шаардлагатай).`);
        return;
      }
      setArenaTokens((t) => t - tokenCost);
    } else if (chest.id === 'CHEST_03_CLAN_LINEAGE') {
      const medalCost = count === 1 ? 300 : 2700;
      if (warMedals < medalCost) {
        setStatusBanner(`🎖️ War Medals хүрэлцэхгүй байна (${medalCost} шаардлагатай).`);
        return;
      }
      setWarMedals((m) => m - medalCost);
    }

    const newResults: GachaDropResult[] = [];
    let currentPity =
      chest.id in pityCounters
        ? pityCounters[chest.id as keyof typeof pityCounters]
        : 0;
    let nextFeaturedGuarantee = eventGuaranteedFeaturedNext;
    const updatedOwnedCodes = [...ownedHeroCodes];
    let bonusClanGifts = 0;

    for (let i = 0; i < count; i++) {
      currentPity += 1;
      let rolledRarity: 'D' | 'C' | 'B' | 'A' | 'S' | 'SS' = 'B';
      let note = '';

      if (chest.pityThreshold && currentPity >= chest.pityThreshold) {
        rolledRarity = chest.id === 'CHEST_02_WAR_SPOILS' ? 'A' : 'SS';
        currentPity = 0;
        note = `🔥 БАТАЛГААТ PITY (${chest.pityThreshold} дахь таталт)!`;
      } else {
        const r = Math.random() * 100;
        const rates = chest.dropRates;
        if (r < rates.SS) {
          rolledRarity = 'SS';
          currentPity = 0;
        } else if (r < rates.SS + rates.S) {
          rolledRarity = 'S';
        } else if (r < rates.SS + rates.S + rates.A) {
          rolledRarity = 'A';
        } else if (r < rates.SS + rates.S + rates.A + rates.B) {
          rolledRarity = 'B';
        } else if (r < rates.SS + rates.S + rates.A + rates.B + rates.C) {
          rolledRarity = 'C';
        } else {
          rolledRarity = 'D';
        }
      }

      // 10x Royal Treasury guarantees at least 1 A+ hero on the 10th pull
      if (
        count === 10 &&
        i === 9 &&
        chest.id === 'CHEST_04_ROYAL_TREASURY' &&
        !newResults.some((res) => ['A', 'S', 'SS'].includes(res.rarity)) &&
        rolledRarity === 'B'
      ) {
        rolledRarity = 'A';
        note = '✨ 10× Таталтын Баталгаат Ховор Баатар!';
      }

      if (rolledRarity === 'SS') {
        bonusClanGifts += 1;
      }

      // Determine item or hero name
      if (chest.id === 'CHEST_06_BLACKSMITH_FORGE') {
        const chosenSlotObj =
          EQUIPMENT_SLOTS_6.find((s) => s.id === focusedGearSlot) ||
          EQUIPMENT_SLOTS_6[0];
        const hitFocus = Math.random() < 0.5;
        const slotObj = hitFocus
          ? chosenSlotObj
          : EQUIPMENT_SLOTS_6[Math.floor(Math.random() * EQUIPMENT_SLOTS_6.length)];
        const shardRule =
          HERO_SHARD_RULES_6.find((h) => h.rarity === rolledRarity) ||
          HERO_SHARD_RULES_6[2];

        if (rolledRarity === 'SS' || rolledRarity === 'S') {
          setCrestFragments((cf) => cf + 5);
        }

        newResults.push({
          id: `${Date.now()}-${i}`,
          rarity: rolledRarity,
          itemNameMn: `${slotObj.iconEmoji} [${rolledRarity}] ${slotObj.nameMn} (${slotObj.primaryStats})`,
          isNewCard: true,
          convertedShards: shardRule.duplicateConversionShards,
          noteMn:
            note ||
            (hitFocus
              ? `🎯 Сонгосон үүр (${slotObj.nameMn} 50% жин) онолоо! (+5 Crest Fragment)`
              : '6 үүртэй тоноглол уналаа'),
        });
      } else {
        // Hero drop
        let heroTitle = '';
        let heroCode = `HC_${rolledRarity}_${i}`;

        if (rolledRarity === 'SS' && chest.id === 'CHEST_04_ROYAL_TREASURY') {
          const hitWishlist = Math.random() < 0.5 && wishlistCodes.length > 0;
          if (hitWishlist) {
            const pickCode =
              wishlistCodes[Math.floor(Math.random() * wishlistCodes.length)];
            const found = WISHLIST_CANDIDATES_SS.find((w) => w.code === pickCode);
            heroCode = pickCode;
            heroTitle = found ? found.nameMn : 'Чингис хаан (SS)';
            note = `${note} 🎯 Wishlist (50% жин) амжилттай!`.trim();
          } else {
            const fallback =
              WISHLIST_CANDIDATES_SS[
                Math.floor(Math.random() * WISHLIST_CANDIDATES_SS.length)
              ];
            heroCode = fallback.code;
            heroTitle = fallback.nameMn;
          }
        } else if (
          rolledRarity === 'SS' &&
          chest.id === 'CHEST_05_GREAT_KHAN_DECREE'
        ) {
          const won5050 = nextFeaturedGuarantee || Math.random() < 0.5;
          if (won5050) {
            heroCode = 'HC001';
            heroTitle = '👑 Featured Event SS: Чингис хаан';
            note = nextFeaturedGuarantee
              ? '🔥 100% Баталгаат Featured Event SS!'
              : '✨ 50/50 Featured Event SS Ялалт!';
            nextFeaturedGuarantee = false;
          } else {
            heroCode = 'HC006';
            heroTitle = 'Македоны Александр (Off-Banner SS)';
            note = '⚠️ 50/50 алдлаа · Дараагийн SS 100% Featured Чингис хаан байна!';
            nextFeaturedGuarantee = true;
          }
        } else {
          const pool = UNIFIED_220_FULL_HERO_CARDS_DATABASE.filter(
            (h) => h.rarity === rolledRarity
          );
          const picked =
            pool.length > 0
              ? pool[Math.floor(Math.random() * pool.length)]
              : UNIFIED_220_FULL_HERO_CARDS_DATABASE[0];
          const hcCode = `HC${String(picked.index).padStart(3, '0')}`;
          heroCode = picked.bibleCode;
          heroTitle = `${picked.nameMn} (${hcCode})`;
        }

        const shardRule =
          HERO_SHARD_RULES_6.find((h) => h.rarity === rolledRarity) ||
          HERO_SHARD_RULES_6[2];
        const isAlreadyOwned = updatedOwnedCodes.includes(heroCode);

        if (!isAlreadyOwned) {
          updatedOwnedCodes.push(heroCode);
        }

        if (heroCode === 'HC001') {
          setChinggisShards((s) => Math.min(100, s + 30));
        }

        newResults.push({
          id: `${Date.now()}-${i}`,
          rarity: rolledRarity,
          itemNameMn: heroTitle,
          isNewCard: !isAlreadyOwned,
          convertedShards: shardRule.duplicateConversionShards,
          noteMn:
            note ||
            (isAlreadyOwned
              ? `♻️ Давхар карт → +${shardRule.duplicateConversionShards} Хэлтэрхий (1★–5★ Од ахиулах)`
              : '🆕 ШИНЭ БҮТЭН БААТАР НЭЭГДЛЭЭ!'),
        });
      }
    }

    if (chest.id in pityCounters) {
      setPityCounters((prev) => ({
        ...prev,
        [chest.id]: currentPity,
      }));
    }
    setEventGuaranteedFeaturedNext(nextFeaturedGuarantee);
    setOwnedHeroCodes(updatedOwnedCodes);
    setRecentDrops(newResults);
    setPiggyBankGems((p) => Math.min(3000, p + count * 25));
    if (bonusClanGifts > 0) {
      setClanGiftCount((c) => c + bonusClanGifts);
      const ssDrop = newResults.find((r) => r.rarity === 'SS');
      if (ssDrop) {
        setServerGoldenMarquee(
          `📢 [СЕРВЕР ДАЯАРХ АЛТАН ЗАРЛАЛ]: Тоглогч [Тэмүүжин_MN] саяхан «${chest.nameMn}» авдраас Домогт [${ssDrop.itemNameMn}] сугаллаа! Аймаг даяар +${bonusClanGifts} Бэлгийн Хайрцаг тарлаа!`
        );
      }
    }
    setStatusBanner(
      `${chest.nameMn}: ${count}× нээлт амжилттай! (Piggy Bank хуримтлал +${count * 25} Gem нэмэгдлээ)`
    );
  };

  // Helper: Simulate QPay Package Purchase
  const handleSimulateQPayPurchase = (packId: string) => {
    const pack = QPAY_PACKAGES_6.find((p) => p.id === packId);
    if (!pack) return;

    const grantedGems =
      firstBuy2xMode && pack.firstBuy2xEligible
        ? pack.totalGemsFirstBuy2x
        : pack.totalGemsStandard;

    setGems((g) => g + grantedGems);
    setGold((g) => g + pack.bonusGold);
    setClanGiftCount((c) => c + 1);

    if (pack.id === 'PACK_01_STARTER_3500') {
      setOwnedBorteKhatun(true);
    }
    if (pack.id === 'PACK_04_BATTLE_PASS_29000') {
      setCrestFragments((cf) => cf + 30);
    }
    if (pack.id === 'PACK_05_TUMEN_LORD_55000') {
      setCrestFragments((cf) => cf + 20);
    }
    if (pack.id === 'PACK_06_EMPEROR_169000') {
      setCrestFragments((cf) => cf + 60);
      setChinggisShards((s) => Math.min(100, s + 60));
    }

    setServerGoldenMarquee(
      `📢 [СЕРВЕР ЗАРЛАЛ]: Тоглогч [Тэмүүжин_MN] «${pack.nameMn} (${pack.priceMnt.toLocaleString()}₮)» идэвхжүүлж, Аймгийн 50 гишүүнд Үнэгүй Бэлгийн Хайрцаг болон Алтан Гэрэгэ цол авчирлаа!`
    );
    setStatusBanner(
      `✅ QPay [${pack.nameMn} · ${pack.priceMnt.toLocaleString()}₮] амжилттай! +${grantedGems.toLocaleString()} Gem, +${pack.bonusGold.toLocaleString()} Gold дансанд орж, Аймгийн 50 гишүүнд 1 Үнэгүй Бэлгийн Хайрцаг илгээгдлээ!`
    );
  };

  // Helper: Craft Sacred Crest using Crest Fragments
  const handleCraftCrest = (rarity: 'A' | 'S' | 'SS', reqFragments: number) => {
    if (crestFragments < reqFragments) {
      setStatusBanner(
        `🚩 Сүлдний хэлтэрхий (Crest Fragments) хүрэлцэхгүй байна! Одоо байгаа: ${crestFragments}/${reqFragments}.`
      );
      return;
    }
    setCrestFragments((cf) => cf - reqFragments);
    const crestName =
      rarity === 'SS'
        ? 'Есөн Хөлт Хар Сүлд (SS · Домогт)'
        : rarity === 'S'
        ? 'Алтан Бүргэдийн Сүлд (S · Ховор)'
        : 'Хүрэл Чонон Сүлд (A · Тулааны)';
    setCraftedCrests((prev) => [crestName, ...prev]);
    setStatusBanner(
      `🚩 Амжилттай урлалаа: [${crestName}]! 6 тоноглолын 4-р үүр (Crest Slot) дээр зүүхэд бэлэн боллоо.`
    );
  };

  // Helper: Switch Scenario Presets for 300M MNT Revenue Model
  const handleSelectRevenuePreset = (
    preset: 'MN_BASE' | 'GLOBAL_OPTIMISTIC' | 'GLOBAL_CONSERVATIVE'
  ) => {
    setCalcScenario(preset);
    if (preset === 'MN_BASE') {
      setDauInput(20000);
      setPayingUsersInput(600);
      setArppuMntInput(30000);
      setMonthlyAdMobMntInput(13500000);
      setQpaySharePct(80);
      setCitTaxRatePct(10);
    } else if (preset === 'GLOBAL_OPTIMISTIC') {
      setDauInput(10000);
      setPayingUsersInput(350);
      setArppuMntInput(140000);
      setMonthlyAdMobMntInput(36000000); // ~$8.32 eCPM
      setQpaySharePct(30);
      setCitTaxRatePct(10);
    } else {
      setDauInput(10000);
      setPayingUsersInput(350);
      setArppuMntInput(140000);
      setMonthlyAdMobMntInput(10812000); // ~$2.50 eCPM conservative
      setQpaySharePct(30);
      setCitTaxRatePct(10);
    }
  };

  // Revenue Calculations
  const grossPaidMonthlyMnt = payingUsersInput * arppuMntInput;
  const blendedPaymentFeeRate =
    (qpaySharePct / 100) * 0.01 + ((100 - qpaySharePct) / 100) * 0.15;
  const netPaidAfterFeeMnt =
    grossPaidMonthlyMnt * (1 - blendedPaymentFeeRate) * (1 - citTaxRatePct / 100);
  const totalMonthlyContributionMnt = netPaidAfterFeeMnt + monthlyAdMobMntInput;
  const initialCostMnt = 35000000;
  const targetNetProfitMnt = 300000000;
  const requiredCumulativeMnt = initialCostMnt + targetNetProfitMnt; // 335M MNT
  const monthsTo300M =
    totalMonthlyContributionMnt > 0
      ? requiredCumulativeMnt / totalMonthlyContributionMnt
      : 99;

  // Export 13-Sheet Summary CSV
  const handleDownloadEconomyCsv = () => {
    const headers = 'Sheet_Name,Purpose_MN,Key_Metrics_Summary_MN\n';
    const rows = EXCEL_MODEL_13_SHEETS.map(
      (s) =>
        `"${s.sheetName}","${s.purposeMn.replace(/"/g, '""')}","${s.keyMetricsSummaryMn.replace(
          /"/g,
          '""'
        )}"`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + headers + rows], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Historical_Conquerors_Game_Economy_v1_13Sheets.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const activeScript =
    UNITY_PLAYFAB_ECONOMY_SCRIPTS.find((s) => s.id === selectedScriptId) ||
    UNITY_PLAYFAB_ECONOMY_SCRIPTS[0];

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(activeScript.code);
      setCopiedScript(true);
      setTimeout(() => setCopiedScript(false), 2000);
    } catch {
      setCopiedScript(false);
    }
  };

  return (
    <section
      id="economy-monetization-studio"
      className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl"
    >
      {/* Top Header Banner */}
      <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
              <Coins className="w-3.5 h-3.5" />
              Game Economy &amp; Monetization v1.0
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              272 Баатар → 6v6 Баг → 6 Item Slot → 6 Chest → QPay 6 Багц
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-purple-500/15 text-purple-300 border border-purple-500/30">
              Алтан Дэвтэр (272 Лидерборд) + Сэтгэлзүйн 7 Хөшүүрэг
            </span>
          </div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-white tracking-wide">
            HISTORICAL CONQUERORS · НЭГДСЭН GAME ECONOMY, 6 АВДРЫН GACHA, QPAY ДЭЛГҮҮР &amp; RETENTION СИСТЕМ
          </h2>
          <p className="text-xs text-slate-400">
            Төлбөр төлдөг тоглогч цаг хэмнэж цуглуулгаа хурдан бүрдүүлнэ; мөнгө төлдөггүй (F2P) тоглогч ч 272 баатрыг тоглож цуглуулах, PvP ба 272 баатрын лидербордод өрсөлдөх бодит боломжтой шударга эдийн засгийн загвар.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleDownloadEconomyCsv}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            13-Sheet Excel Загвар (.CSV) татах
          </button>
        </div>
      </div>

      {/* SERVER-WIDE GOLDEN ANNOUNCEMENT MARQUEE BANNER (FLEX SYSTEM #2) */}
      <div className="px-5 py-2 bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/20 border-b border-amber-400/40 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-mono font-bold text-[10px] uppercase tracking-wider shrink-0">
            <Crown className="w-3 h-3" />
            Сервер Зарлал
          </span>
          <span className="font-semibold text-amber-200">
            {serverGoldenMarquee}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('FLEX_5_SHOWCASE')}
          className="px-2.5 py-1 rounded bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 text-amber-200 text-[11px] font-mono font-semibold cursor-pointer shrink-0"
        >
          👑 &quot;Их Өргөө&quot; &amp; Флекс Танхим руу орох →
        </button>
      </div>

      {/* Live Interactive Player Economy Bar (4 Currencies + Crest Fragments + Piggy Bank + 70/100 Chinggis Shards) */}
      <div className="px-5 py-3 bg-slate-950/70 border-b border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-amber-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-amber-300/80 uppercase">
              1. Дээд Валют (Gem)
            </div>
            <div className="text-sm font-bold font-mono text-amber-400">
              💎 {gems.toLocaleString()}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setGems((g) => g + 2700)}
            className="px-1.5 py-0.5 text-[10px] font-mono bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded cursor-pointer"
            title="F2P 7 хоногийн 2,700 Gem нэмж турших"
          >
            +2,700
          </button>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900 border border-yellow-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-yellow-300/80 uppercase">
              2. Үндсэн Валют (Gold)
            </div>
            <div className="text-sm font-bold font-mono text-yellow-400">
              🪙 {gold.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-emerald-300/80 uppercase">
              3. Дайны Гавьяа
            </div>
            <div className="text-sm font-bold font-mono text-emerald-400">
              🎖️ {warMedals.toLocaleString()}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setWarMedals((m) => m + 600)}
            className="px-1.5 py-0.5 text-[10px] font-mono bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 rounded cursor-pointer"
          >
            +600
          </button>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900 border border-blue-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-blue-300/80 uppercase">
              4. Арена Оноо
            </div>
            <div className="text-sm font-bold font-mono text-blue-400">
              ⚔️ {arenaTokens.toLocaleString()}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setArenaTokens((t) => t + 400)}
            className="px-1.5 py-0.5 text-[10px] font-mono bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded cursor-pointer"
          >
            +400
          </button>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900 border border-purple-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-purple-300/80 uppercase">
              Сүлд Хэлтэрхий (Материал)
            </div>
            <div className="text-sm font-bold font-mono text-purple-300">
              🚩 {crestFragments} ш
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCrestFragments((c) => c + 25)}
            className="px-1.5 py-0.5 text-[10px] font-mono bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded cursor-pointer"
          >
            +25
          </button>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900 border border-pink-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-pink-300/80 uppercase">
              Piggy Bank (9,900₮)
            </div>
            <div className="text-xs font-bold font-mono text-pink-400">
              🐷 {piggyBankGems}/3,000
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              if (piggyBankGems <= 0) return;
              setGems((g) => g + piggyBankGems);
              setStatusBanner(
                `🐷 Хуримтлалын Гахай (9,900₮): +${piggyBankGems.toLocaleString()} Gem дансанд нэмэгдлээ! (Аваагүй үед ч хуримтлал устахгүй)`
              );
              setPiggyBankGems(0);
            }}
            className="px-1.5 py-0.5 text-[10px] font-mono bg-pink-500/20 hover:bg-pink-500/30 text-pink-300 rounded cursor-pointer"
          >
            Хагалах
          </button>
        </div>

        <div className="p-2.5 rounded-lg bg-slate-900 border border-red-500/30 flex items-center justify-between">
          <div>
            <div className="text-[10px] font-mono text-red-300/80 uppercase">
              Эхний Ахиц (A/S Баатар)
            </div>
            <div className="text-xs font-bold font-mono text-red-400">
              👑 {chinggisShards}/100 shard
            </div>
          </div>
          <span className="text-[10px] font-mono text-emerald-400">
            {ownedBorteKhatun ? 'Бөртэ ✓' : '30/100 Эхлэл'}
          </span>
        </div>
      </div>

      {/* Status Notification Banner */}
      {statusBanner && (
        <div className="px-5 py-2.5 bg-amber-500/15 border-b border-amber-500/30 flex items-center justify-between gap-4 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{statusBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusBanner(null)}
            className="text-[11px] font-mono text-amber-300 hover:text-white cursor-pointer"
          >
            Хаах ✕
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center gap-2">
        {[
          {
            id: 'CHESTS_6_GACHA',
            label: '1. Зургаан Авдрын Gacha & Wishlist Симулятор',
            icon: PackageOpen,
          },
          {
            id: 'QPAY_6_PACKAGES',
            label: '2. QPay 6 Багц (3,500₮–169,000₮) & Бодлого',
            icon: Coins,
          },
          {
            id: 'GEAR_6_SLOTS_CREST',
            label: '3. 6 Тоноглол, Сүлд Урлах & 272 Хэлтэрхий',
            icon: Shield,
          },
          {
            id: 'REVENUE_300M_EXCEL',
            label: '4. 300 Сая ₮ Ашгийн Тооцоолуур & 13-Sheet Excel',
            icon: TrendingUp,
          },
          {
            id: 'LEADERBOARD_180_HALL',
            label: '5. "Алтан Дэвтэр" 272 Баатрын Лидерборд',
            icon: Trophy,
          },
          {
            id: 'RETENTION_7_PSYCHOLOGY',
            label: '6. Сэтгэлзүйн 7 Хөшүүрэг & PlayFab C# Код',
            icon: Brain,
          },
          {
            id: 'FLEX_5_SHOWCASE',
            label: '7. "Их Өргөө" & Флекс / Гайхуулах 5 Систем',
            icon: Crown,
          },
          {
            id: 'KHURALDAI_AFFINITY_TREASURE',
            label: '8. "Их Хуралдайн Танхим", Affinity Lv.1–10 & 7 Эрдэнэс',
            icon: Landmark,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as EconomyStudioTab)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-amber-400 text-slate-950 font-bold'
                  : 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ===================================================================== */}
      {/* TAB 1: 6 UNIFIED CHESTS GACHA SIMULATOR (DROP RATES, PITY, WISHLIST)  */}
      {/* ===================================================================== */}
      {activeTab === 'CHESTS_6_GACHA' && (
        <div className="p-5 space-y-6">
          {/* 4 Currencies + Crest Fragments Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {ECONOMY_CURRENCIES_5.map((curr) => (
              <div
                key={curr.id}
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-lg">{curr.iconEmoji}</span>
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-bold"
                      style={{
                        backgroundColor: `${curr.colorHex}20`,
                        color: curr.colorHex,
                      }}
                    >
                      {curr.isCurrency ? 'ВАЛЮТ' : 'CRAFTING МАТЕРИАЛ'}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-white mt-1.5">
                    {curr.nameMn}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    {curr.categoryLabelMn}
                  </p>
                </div>
                <div className="text-[11px] text-slate-300 space-y-1 border-t border-slate-800/80 pt-2">
                  <div className="text-emerald-400 font-medium">
                    Олох: {curr.sourcesMn[0]}
                  </div>
                  <div className="text-amber-300/90">
                    Зарцуулах: {curr.usesMn[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 6 Chests Selector Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {SIX_CHESTS_SPECS.map((chest) => {
              const isSelected = chest.id === selectedChestId;
              const currentPity =
                chest.id in pityCounters
                  ? pityCounters[chest.id as keyof typeof pityCounters]
                  : null;
              return (
                <button
                  key={chest.id}
                  type="button"
                  onClick={() => setSelectedChestId(chest.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-950 border-amber-400 ring-1 ring-amber-400/50'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span
                        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: `${chest.accentHex}25`,
                          color: chest.accentHex,
                        }}
                      >
                        АВДАР #{chest.order}
                      </span>
                      {chest.pityThreshold && (
                        <span className="text-[10px] font-mono text-amber-300">
                          Pity: {currentPity}/{chest.pityThreshold}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-white mt-2">
                      {chest.nameMn}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      {chest.currencyLabelMn}
                    </div>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80">
                    <div className="text-[11px] font-mono text-emerald-400">
                      {chest.rewardTierSummary}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                      {chest.roleMn}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Chest Interactive Summon Workbench & Transparent Probability Table */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Cols: Active Chest Controls, Wishlist / Slot Focus & Live Pull Output */}
            <div className="lg:col-span-7 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase">
                    {selectedChest.nameEn}
                  </span>
                  <h3 className="text-base font-bold text-white">
                    {selectedChest.nameMn} · {selectedChest.rewardTierSummary}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedChest.dropContentNoteMn}
                  </p>
                </div>

                {selectedChest.pityThreshold && (
                  <div className="px-3 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-right">
                    <div className="text-[10px] font-mono text-amber-300 uppercase">
                      Баталгаат Шагнал (Hard Pity)
                    </div>
                    <div className="text-sm font-bold font-mono text-amber-400">
                      {pityCounters[selectedChest.id as keyof typeof pityCounters]} /{' '}
                      {selectedChest.pityThreshold} таталт
                    </div>
                  </div>
                )}
              </div>

              {/* Special Mechanic Panel: 5-SS Wishlist (Chest 4) OR 50/50 Rule (Chest 5) OR 6-Slot Focus (Chest 6) */}
              {selectedChest.id === 'CHEST_04_ROYAL_TREASURY' && (
                <div className="p-3.5 rounded-lg bg-slate-900 border border-amber-500/30 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-300">
                      🎯 Хүслийн Жагсаалт (Wishlist · 5 SS Баатар Сонгох · 50% Уналтын Жин)
                    </span>
                    <span className="text-xs font-mono text-emerald-400">
                      Сонгосон: {wishlistCodes.length}/5
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    SS уналтын үндсэн 1.5% магадлалыг өөрчлөхгүйгээр, SS унасан тохиолдолд таны сонгосон 5 баатрын аль нэг гарах магадлал 50% байна.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {WISHLIST_CANDIDATES_SS.map((hero) => {
                      const active = wishlistCodes.includes(hero.code);
                      return (
                        <button
                          key={hero.code}
                          type="button"
                          onClick={() => handleToggleWishlist(hero.code)}
                          className={`px-2.5 py-1.5 rounded text-[11px] font-medium text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-amber-400/20 border border-amber-400 text-amber-200 font-semibold'
                              : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                          }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {hero.nameMn}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedChest.id === 'CHEST_05_GREAT_KHAN_DECREE' && (
                <div className="p-3.5 rounded-lg bg-slate-900 border border-red-500/30 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-300">
                      🔥 Их Хааны Дуудлага · 50/50 Featured SS Баталгаа
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/20 text-red-300">
                      {eventGuaranteedFeaturedNext
                        ? 'ДАРААГИЙН SS = 100% FEATURED ЧИНГИС ХААН'
                        : 'ОДООГИЙН ТӨЛӨВ: 50/50 FEATURED'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    {selectedChest.specialMechanicDescMn}
                  </p>
                </div>
              )}

              {selectedChest.id === 'CHEST_06_BLACKSMITH_FORGE' && (
                <div className="p-3.5 rounded-lg bg-slate-900 border border-purple-500/30 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-300">
                      ⚒️ Дархны Сан · 6 Тоноглолын Үүр Чиглүүлэлт (Slot Focus · 50% Жин)
                    </span>
                    <span className="text-xs font-mono text-purple-300">
                      Сонгосон: {focusedGearSlot} (50% уналт, бусад 5 үүр тус бүр 10%)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {EQUIPMENT_SLOTS_6.map((slot) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setFocusedGearSlot(slot.id)}
                        className={`px-2.5 py-1.5 rounded text-xs font-medium text-left transition-colors cursor-pointer ${
                          focusedGearSlot === slot.id
                            ? 'bg-purple-500/25 border border-purple-400 text-purple-200 font-bold'
                            : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                        }`}
                      >
                        {slot.iconEmoji} {slot.nameMn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Summon Action Buttons (1x & 10x) */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => handlePullChest(1)}
                  className="flex-1 min-w-[180px] py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs flex items-center justify-between cursor-pointer"
                >
                  <span>1× Авдар Нээх</span>
                  <span className="font-mono text-amber-300">
                    {selectedChest.singleCostLabel}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handlePullChest(10)}
                  className="flex-1 min-w-[220px] py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-between cursor-pointer"
                >
                  <span>10× Бөөнөөр Нээх (Баталгаатай)</span>
                  <span className="font-mono text-slate-950">
                    {selectedChest.tenPullCostLabel}
                  </span>
                </button>
              </div>

              {/* Recent Gacha Pull Results Display */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Сүүлд унасан шагналууд (Давхар карт → Хэлтэрхий хөрвүүлэлттэй):</span>
                  {recentDrops.length > 0 && (
                    <span className="font-mono text-emerald-400">
                      Нийт {recentDrops.length} үр дүн
                    </span>
                  )}
                </div>
                {recentDrops.length === 0 ? (
                  <div className="p-6 rounded-lg bg-slate-900/60 border border-slate-800 text-center text-xs text-slate-400">
                    Дээрх «1× Авдар Нээх» эсвэл «10× Бөөнөөр Нээх» товчийг дарж магадлал, Pity болон Wishlist-ийг бодитоор шалгана уу.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                    {recentDrops.map((drop) => (
                      <div
                        key={drop.id}
                        className={`p-2.5 rounded-lg border text-xs flex flex-col justify-between ${
                          drop.rarity === 'SS'
                            ? 'bg-red-500/15 border-red-500/50 text-red-100'
                            : drop.rarity === 'S'
                            ? 'bg-amber-500/15 border-amber-500/50 text-amber-100'
                            : drop.rarity === 'A'
                            ? 'bg-purple-500/15 border-purple-500/40 text-purple-100'
                            : 'bg-slate-900 border-slate-800 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold">{drop.itemNameMn}</span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-black/40">
                            {drop.rarity}
                          </span>
                        </div>
                        <div className="text-[11px] opacity-90 mt-1">
                          {drop.noteMn}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 Cols: Full 6-Chest Drop Rate Matrix (Pre-Purchase Disclosure) */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div>
                <span className="text-[11px] font-mono text-emerald-400 uppercase">
                  Loot Box Policy Compliance (100% Ил Тод Магадлал)
                </span>
                <h3 className="text-sm font-bold text-white mt-0.5">
                  Зургаан Авдрын Магадлал ба Баталгааны Хүснэгт
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Apple App Store ба Google Play-ийн шаардлагын дагуу тоглогч авдар нээхээс өмнө бүх зэрэглэлийн магадлалыг ил тод харна.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 text-slate-300 border-b border-slate-800 font-mono text-[11px]">
                      <th className="py-2 px-2.5">Авдар</th>
                      <th className="py-2 px-1.5 text-center">D</th>
                      <th className="py-2 px-1.5 text-center">C</th>
                      <th className="py-2 px-1.5 text-center">B</th>
                      <th className="py-2 px-1.5 text-center text-purple-300">A</th>
                      <th className="py-2 px-1.5 text-center text-amber-300">S</th>
                      <th className="py-2 px-1.5 text-center text-red-400">SS</th>
                      <th className="py-2 px-2 text-right">Pity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 font-mono text-[11px]">
                    {SIX_CHESTS_SPECS.map((c) => (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedChestId(c.id)}
                        className={`cursor-pointer transition-colors ${
                          c.id === selectedChestId
                            ? 'bg-amber-500/10 text-white font-bold'
                            : 'hover:bg-slate-900/60 text-slate-300'
                        }`}
                      >
                        <td className="py-2 px-2.5 font-sans font-semibold">
                          {c.nameMn}
                        </td>
                        <td className="py-2 px-1.5 text-center">
                          {c.dropRates.D ? `${c.dropRates.D}%` : '–'}
                        </td>
                        <td className="py-2 px-1.5 text-center">
                          {c.dropRates.C ? `${c.dropRates.C}%` : '–'}
                        </td>
                        <td className="py-2 px-1.5 text-center">
                          {c.dropRates.B ? `${c.dropRates.B}%` : '–'}
                        </td>
                        <td className="py-2 px-1.5 text-center text-purple-300">
                          {c.dropRates.A ? `${c.dropRates.A}%` : '–'}
                        </td>
                        <td className="py-2 px-1.5 text-center text-amber-300">
                          {c.dropRates.S ? `${c.dropRates.S}%` : '–'}
                        </td>
                        <td className="py-2 px-1.5 text-center text-red-400 font-bold">
                          {c.dropRates.SS ? `${c.dropRates.SS}%` : '–'}
                        </td>
                        <td className="py-2 px-2 text-right text-emerald-400">
                          {c.pityThreshold ? `${c.pityThreshold}x` : '–'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1.5 text-[11px] text-slate-300">
                <div className="font-bold text-amber-300">
                  📌 Яагаад 6 авдар тусдаа валюттай вэ?
                </div>
                <p>
                  • <strong>Дайны олз (Arena Tokens):</strong> Зөвхөн PvP Аренагаас авна, Gem-ээр худалдаж авах боломжгүй тул тоглогч Аренад тоглох бодит шалтгаантай болно.
                </p>
                <p>
                  • <strong>Ургийн авдар (War Medals):</strong> Зөвхөн Клан дайн ба Дэлхийн Боссоос авна.
                </p>
                <p>
                  • <strong>Үнэгүй тоглогч (F2P) тэнцвэр:</strong> Өдөр тутмын даалгавар + 3–4 зар үзсэнээр <strong>7 хоногт 1 удаа 10× Хааны сан (2,700 Gem)</strong> үнэгүй нээнэ.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: QPAY / IAP 6 PRICING PACKAGES (3,500₮ – 169,000₮) & POLICY     */}
      {/* ===================================================================== */}
      {activeTab === 'QPAY_6_PACKAGES' && (
        <div className="p-5 space-y-6">
          {/* Top Controls: First-Time 2x Bonus Toggle & Piggy Bank */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-white">
                QPay Вэб Дэлгүүр (`topup.game.mn`) ба IAP-ийн Зургаан Үнийн Шатлал (3,500₮ – 169,000₮)
              </h3>
              <p className="text-xs text-slate-400">
                Анхны худалдан авалтын 2× урамшуулал нь Gem-ийн суурь хэмжээгээр нэг удаа тооцогдох бөгөөд +10% Web Bonus-той давхардуулахгүй.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setFirstBuy2xMode((prev) => !prev)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  firstBuy2xMode
                    ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                {firstBuy2xMode
                  ? '🔥 Анхны Цэнэглэлт 2× Бонус: ИДЭВХТЭЙ'
                  : 'Энгийн Давтан Худалдан Авалт (+10% Web Bonus)'}
              </button>
            </div>
          </div>

          {/* 6 QPay Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {QPAY_PACKAGES_6.map((pack) => {
              const effectiveGems =
                firstBuy2xMode && pack.firstBuy2xEligible
                  ? pack.totalGemsFirstBuy2x
                  : pack.totalGemsStandard;
              const effectiveRoyalPulls =
                firstBuy2xMode && pack.firstBuy2xEligible
                  ? pack.royalTreasuryPullsFirst2x
                  : pack.royalTreasuryPullsStandard;
              const effectiveKhanPulls =
                firstBuy2xMode && pack.firstBuy2xEligible
                  ? pack.greatKhanPullsFirst2x
                  : pack.greatKhanPullsStandard;

              return (
                <div
                  key={pack.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-4 relative overflow-hidden"
                >
                  {pack.highlightBadgeMn && (
                    <span
                      className="self-start px-2.5 py-0.5 rounded text-[10px] font-mono font-bold"
                      style={{
                        backgroundColor: `${pack.accentHex}25`,
                        color: pack.accentHex,
                      }}
                    >
                      {pack.highlightBadgeMn}
                    </span>
                  )}

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-base font-bold text-white">
                        {pack.nameMn}
                      </h4>
                      <span className="text-lg font-extrabold font-mono text-amber-400">
                        {pack.priceMnt.toLocaleString()}₮
                      </span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {pack.subtitleMn}
                    </div>

                    <div className="mt-3 p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-mono text-slate-400">
                          Олгох Нийт Gem:
                        </div>
                        <div className="text-sm font-bold font-mono text-amber-300">
                          💎 {effectiveGems.toLocaleString()} Gem
                        </div>
                      </div>
                      <div className="text-right font-mono text-[11px] text-emerald-400">
                        <div>Хааны сан: {effectiveRoyalPulls} таталт</div>
                        <div>Их Хаан: {effectiveKhanPulls} таталт</div>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1 text-xs text-slate-300">
                      {pack.includedItemsMn.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-emerald-400 mt-0.5">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-800/80">
                    <div className="text-[11px] text-slate-400">
                      <strong className="text-slate-200">Зорилтот бүлэг:</strong>{' '}
                      {pack.targetBuyerSegmentMn}
                    </div>
                    <p className="text-[11px] text-amber-200/80">
                      {pack.psychologicalHookMn}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSimulateQPayPurchase(pack.id)}
                      className="w-full py-2.5 px-4 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                    >
                      QPay-ээр Худалдаж Авч Турших ({pack.priceMnt.toLocaleString()}₮)
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Exact Pull Count Verification Table & Policy Compliance Warning */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <h4 className="text-xs font-bold font-mono text-amber-400 uppercase">
                Багц Тус Бүрээр Хэдэн Авдар Нээх Вэ? (Бодит Таталтын Шалгалт)
              </h4>
              <p className="text-xs text-slate-400">
                Хааны сан: 1× = 300 Gem, 10× = 2,700 Gem. Их Хааны дуудлага: 1× = 500 Gem, 10× = 4,500 Gem. 29,000₮ багцын 1,650 Gem нь дангаараа 5 Хааны сангийн таталт (20 гэж буруу сурталчлахгүй).
              </p>
              <table className="w-full text-left border-collapse text-xs font-mono">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-800">
                    <th className="py-2 px-3">Багц</th>
                    <th className="py-2 px-3">Энгийн Gem (+10%)</th>
                    <th className="py-2 px-3 text-amber-300">Хааны сан (Энгийн / 2x)</th>
                    <th className="py-2 px-3 text-red-300">Их Хаан (Энгийн / 2x)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-200">
                  {QPAY_PACKAGES_6.map((p) => (
                    <tr key={p.id}>
                      <td className="py-2 px-3 font-bold">
                        {p.priceMnt.toLocaleString()}₮
                      </td>
                      <td className="py-2 px-3">
                        {p.totalGemsStandard.toLocaleString()}
                      </td>
                      <td className="py-2 px-3 text-amber-300">
                        {p.royalTreasuryPullsStandard} таталт{' '}
                        {p.firstBuy2xEligible
                          ? `(2x: ${p.royalTreasuryPullsFirst2x})`
                          : ''}
                      </td>
                      <td className="py-2 px-3 text-red-300">
                        {p.greatKhanPullsStandard} таталт{' '}
                        {p.firstBuy2xEligible
                          ? `(2x: ${p.greatKhanPullsFirst2x})`
                          : ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase">
                <AlertTriangle className="w-4 h-4" />
                <span>QPay, Google Play, Apple App Store &amp; PlayFab Чухал Анхааруулга</span>
              </div>
              <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                <p>
                  <strong>1. Google Play &amp; Apple App Store Billing Дүрэм:</strong> Google Play болон App Store дээрх апп дотор дижитал Gem, баатар зарахдаа заавал <strong>Play Billing / Apple IAP</strong> ашиглана. Апп дотроо QPay руу шууд холбоос, QR эсвэл «вэбээр аваарай» гэсэн уриалга оруулахгүй (апп хаагдах эрсдэлээс сэргийлнэ).
                </p>
                <p>
                  <strong>2. QPay Вэб Дэлгүүр (`topup.game.mn`):</strong> Тусдаа вэб борлуулалтын суваг болгож, Facebook хуудас, TikTok, Discord болон Аймгийн групп зэрэг гадаад маркетингийн сувгаар сурталчилж +10% Web Bonus олгоно. QPay-ийн 1% шимтгэлийг гэрээгээр баталгаажуулна.
                </p>
                <p>
                  <strong>3. PlayFab Catalog V2 &amp; Server Receipt Validation:</strong> Зургаан багцыг PlayFab Catalog V2 Bundle болгон тодорхойлж, төлбөрийн баримтыг сервер талд баталгаажуулж Gem/Item олгоно (Unity client-ээс шууд Gem нэмэх хүсэлтийг хүлээж авахгүй).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: 6 ITEM SLOTS, CREST CRAFTING (50/120/250) & 180 SHARD TABLE    */}
      {/* ===================================================================== */}
      {activeTab === 'GEAR_6_SLOTS_CREST' && (
        <div className="p-5 space-y-6">
          {/* 6 Equipment Slots & Set Bonus Interactive Evaluator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-mono text-amber-400 uppercase">
                    6 Item Slots + Set Bonus (Within 15% Total Synergy Cap)
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Зургаан Тоноглолын Систем ба Багцын Бонус
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  {[2, 4, 6].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setEquippedSetPieces(cnt)}
                      className={`px-2.5 py-1 rounded text-xs font-mono font-bold cursor-pointer ${
                        equippedSetPieces === cnt
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {cnt} Set Item
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {EQUIPMENT_SLOTS_6.map((slot) => (
                  <div
                    key={slot.id}
                    className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{slot.iconEmoji}</span>
                      <span
                        className="px-2 py-0.5 rounded text-[10px] font-mono font-bold"
                        style={{
                          backgroundColor: `${slot.accentHex}20`,
                          color: slot.accentHex,
                        }}
                      >
                        {slot.primaryStats}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-white">
                      {slot.nameMn}
                    </div>
                    <div className="text-[11px] text-amber-300/90">
                      {slot.historicalExamplesMn}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {slot.specialRuleMn}
                    </p>
                  </div>
                ))}
              </div>

              {/* Active Set Bonus Box */}
              <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-emerald-300">
                    Идэвхтэй Тоноглолын Set Бонус ({equippedSetPieces}/6 ижил Set):
                  </div>
                  <div className="text-slate-300">
                    • 2 item: Үндсэн стат <strong>+3%</strong>{' '}
                    {equippedSetPieces >= 4 &&
                      '· 4 item: Нэмэлт HP +5% эсвэл Effect Resistance +5%'}{' '}
                    {equippedSetPieces >= 6 &&
                      '· 6 item: Тусгай Passive Ability ИДЭВХЖСЭН!'}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded bg-slate-950 font-mono text-[11px] text-amber-300 border border-amber-500/30">
                  15% Synergy Cap дотор багтана
                </span>
              </div>
            </div>

            {/* Right 5 Cols: Sacred Crest Crafting Workshop (A=50, S=120, SS=250) */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-purple-400 uppercase">
                    Slot 4: Sacred Crest Crafting
                  </span>
                  <h3 className="text-base font-bold text-white">
                    Сүлд Урлах Дархны Газар (Crest Fragments)
                  </h3>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-purple-500/15 border border-purple-500/30 font-mono text-xs font-bold text-purple-300">
                  🚩 {crestFragments} Хэлтэрхий
                </div>
              </div>

              <p className="text-xs text-slate-400">
                Сүлдийг зүгээр санамсаргүй унадаг item байлгахын оронд хэлтэрхий нийлүүлж урладаг болгосноор 169,000₮ багц авдаг тоглогч ч (+60 хэлтэрхий) SS сүлдийг шууд бэлэн эзэмшихгүй, урт хугацааны зорилго хэвээр үлдэнэ.
              </p>

              <div className="space-y-2.5">
                {CREST_CRAFTING_TIERS.map((tier) => (
                  <div
                    key={tier.rarity}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-xs font-bold text-white">
                        [{tier.rarity} Зэрэглэлийн Сүлд] · Шаардагдах:{' '}
                        <span className="text-purple-300 font-mono">
                          {tier.requiredFragments} Crest Fragments
                        </span>
                      </div>
                      <div className="text-[11px] text-emerald-400">
                        {tier.statBoostSummaryMn}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Цуглуулах хугацаа: {tier.timeToCraftF2pEstimateMn}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleCraftCrest(tier.rarity, tier.requiredFragments)
                      }
                      className="px-3 py-1.5 rounded-lg bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer"
                    >
                      Урлах ({tier.requiredFragments})
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-slate-800 text-xs">
                <div className="text-slate-400 mb-1">
                  Таны урласан Сүлдүүд ({craftedCrests.length}):
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {craftedCrests.map((c, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded bg-purple-500/15 border border-purple-500/30 text-purple-200 text-[11px]"
                    >
                      🚩 {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 180 Hero Shard Progression & Proposed Rarity Distribution Table */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white">
                  5.1. 272 Баатрын Хэлтэрхий (Hero Shards) ба Зэрэглэлийн Хуваарилалтын Загвар (D–SS)
                </h3>
                <p className="text-xs text-slate-400">
                  Нэгэнт авсан баатар дахин унахад бүтэн карт бус хэлтэрхий болж, 1★–5★ одны системд ашиглагдана.
                </p>
              </div>
              <span className="text-xs font-mono text-amber-400">
                Нийт: 272 Үндсэн Карт (HC001–HC272 · SS/S/A/B/C/D)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 border-b border-slate-800 font-mono">
                    <th className="py-2 px-3">Зэрэглэл</th>
                    <th className="py-2 px-3">Баатар нээхэд</th>
                    <th className="py-2 px-3">Давхар карт унахад</th>
                    <th className="py-2 px-3">272 Карт дахь бодит тоо</th>
                    <th className="py-2 px-3">1★ → 5★ Од ахиулах хэлтэрхий</th>
                    <th className="py-2 px-3">Тайлбар ба Гол Эх Сурвалж</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {HERO_SHARD_RULES_6.map((r) => (
                    <tr key={r.rarity} className="hover:bg-slate-900/50">
                      <td className="py-2 px-3 font-mono font-bold">
                        <span
                          className="px-2 py-0.5 rounded"
                          style={{
                            backgroundColor: `${r.colorHex}25`,
                            color: r.colorHex,
                          }}
                        >
                          {r.rarity}
                        </span>
                      </td>
                      <td className="py-2 px-3 font-mono text-white font-bold">
                        {r.unlockShards} хэлтэрхий
                      </td>
                      <td className="py-2 px-3 font-mono text-emerald-400 font-bold">
                        +{r.duplicateConversionShards} хэлтэрхий
                      </td>
                      <td className="py-2 px-3 font-mono text-amber-300">
                        {UNIFIED_220_FULL_HERO_CARDS_DATABASE.filter((h) => h.rarity === r.rarity).length} баатар
                      </td>
                      <td className="py-2 px-3 font-mono text-slate-300">
                        {r.starUpCostPerStar.join(' / ')}
                      </td>
                      <td className="py-2 px-3 text-slate-300">{r.noteMn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: 300M MNT NET PROFIT REVENUE CALCULATOR & 13-SHEET EXCEL MODEL  */}
      {/* ===================================================================== */}
      {activeTab === 'REVENUE_300M_EXCEL' && (
        <div className="p-5 space-y-6">
          {/* 3 Scenario Preset Switcher Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => handleSelectRevenuePreset('MN_BASE')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                calcScenario === 'MN_BASE'
                  ? 'bg-slate-950 border-amber-400 ring-1 ring-amber-400/40'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-mono text-amber-400 uppercase">
                Хувилбар 1 · Монгол Зах Зээл
              </div>
              <div className="text-lg font-extrabold text-white mt-1">
                12.46 сар (29.556 сая ₮/сар)
              </div>
              <p className="text-xs text-slate-400 mt-1">
                DAU 20,000 · 600 төлөгч × 30,000₮ = 18.0 сая ₮ + AdMob 13.5 сая ₮ (QPay 1%, Store 15%, CIT 10% хассаны дараа)
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectRevenuePreset('GLOBAL_OPTIMISTIC')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                calcScenario === 'GLOBAL_OPTIMISTIC'
                  ? 'bg-slate-950 border-emerald-400 ring-1 ring-emerald-400/40'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-mono text-emerald-400 uppercase">
                Хувилбар 2 · Global Өөдрөг ($8.32 eCPM)
              </div>
              <div className="text-lg font-extrabold text-white mt-1">
                4.72 сар (77.993 сая ₮/сар)
              </div>
              <p className="text-xs text-slate-400 mt-1">
                DAU 10,000 · 350 төлөгч × 140,000₮ = 49.0 сая ₮ + AdMob 36.0 сая ₮
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleSelectRevenuePreset('GLOBAL_CONSERVATIVE')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                calcScenario === 'GLOBAL_CONSERVATIVE'
                  ? 'bg-slate-950 border-blue-400 ring-1 ring-blue-400/40'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="text-xs font-mono text-blue-400 uppercase">
                Хувилбар 3 · Global Conservative ($2.50 eCPM)
              </div>
              <div className="text-lg font-extrabold text-white mt-1">
                6.98 сар (52.805 сая ₮/сар)
              </div>
              <p className="text-xs text-slate-400 mt-1">
                DAU 10,000 · Paid 49.0 сая ₮ + AdMob 10.812 сая ₮ ($2.50 eCPM)
              </p>
            </button>
          </div>

          {/* Interactive Revenue Simulator & Reconciliation Audit */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase">
                <Sliders className="w-4 h-4" />
                <span>300 Сая Төгрөгийн Цэвэр Ашгийн Интерактив Загвар (Анхны зардал: 35 сая ₮)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <label className="space-y-1 block">
                  <span className="text-slate-300">
                    Өдрийн идэвхтэй тоглогч (DAU):{' '}
                    <strong className="font-mono text-white">
                      {dauInput.toLocaleString()}
                    </strong>
                  </span>
                  <input
                    type="range"
                    min={5000}
                    max={50000}
                    step={1000}
                    value={dauInput}
                    onChange={(e) => setDauInput(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-slate-300">
                    Сарын төлбөр төлөгч (Paying Users):{' '}
                    <strong className="font-mono text-white">
                      {payingUsersInput.toLocaleString()} хүн
                    </strong>
                  </span>
                  <input
                    type="range"
                    min={100}
                    max={2000}
                    step={25}
                    value={payingUsersInput}
                    onChange={(e) => setPayingUsersInput(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-slate-300">
                    Сарын дундаж зарцуулалт (ARPPU):{' '}
                    <strong className="font-mono text-amber-300">
                      {arppuMntInput.toLocaleString()}₮
                    </strong>
                  </span>
                  <input
                    type="range"
                    min={15000}
                    max={200000}
                    step={5000}
                    value={arppuMntInput}
                    onChange={(e) => setArppuMntInput(Number(e.target.value))}
                    className="w-full accent-amber-400"
                  />
                </label>

                <label className="space-y-1 block">
                  <span className="text-slate-300">
                    AdMob Сарын Зар Орлого:{' '}
                    <strong className="font-mono text-emerald-300">
                      {(monthlyAdMobMntInput / 1000000).toFixed(2)} сая ₮
                    </strong>
                  </span>
                  <input
                    type="range"
                    min={3000000}
                    max={45000000}
                    step={500000}
                    value={monthlyAdMobMntInput}
                    onChange={(e) =>
                      setMonthlyAdMobMntInput(Number(e.target.value))
                    }
                    className="w-full accent-emerald-400"
                  />
                </label>
              </div>

              {/* Calculated Output Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    Сарын Төлбөр Борлуулалт
                  </div>
                  <div className="text-sm font-bold font-mono text-white mt-1">
                    {(grossPaidMonthlyMnt / 1000000).toFixed(2)} сая ₮
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    Шимтгэл/Татварын дараах
                  </div>
                  <div className="text-sm font-bold font-mono text-amber-300 mt-1">
                    {(netPaidAfterFeeMnt / 1000000).toFixed(3)} сая ₮
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">
                    Сарын Нийт Contribution
                  </div>
                  <div className="text-sm font-bold font-mono text-emerald-400 mt-1">
                    {(totalMonthlyContributionMnt / 1000000).toFixed(3)} сая ₮
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-amber-500/15 border border-amber-500/40">
                  <div className="text-[10px] font-mono text-amber-300 uppercase">
                    300 Сая ₮ Цэвэр Ашигт
                  </div>
                  <div className="text-base font-extrabold font-mono text-amber-400 mt-0.5">
                    {monthsTo300M.toFixed(2)} сар
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-1.5">
                <div className="font-bold text-amber-300">
                  🔍 Анхны Тооцооны 2 Зөрүүг Залруулсан Тайлбар (Reconciliation Check):
                </div>
                <p>
                  • <strong>Зөрүү 1 (630 vs 600 худалдан авагч):</strong> 350 (3,500₮–5,000₮) + 200 (15,000₮–29,000₮) + 80 (55,000₮–169,000₮) = <strong>630 гүйлгээ</strong> нь 600 уникаль төлбөр төлөгчийн 30 нь сард Сарын карт + Battle Pass давхар авснаар үүсэх <em>гүйлгээний тоо</em> юм.
                </p>
                <p>
                  • <strong>Зөрүү 2 (14.4 сая ₮ vs 18.0 сая ₮):</strong> Багцын задаргааны нийлбэр нь <strong>14.4 сая ₮</strong>, харин 600 хүн × 30,000₮ ARPPU нь <strong>18.0 сая ₮</strong> бөгөөд энэ хоёр хувилбарыг Excel загварт тусдаа мөрөөр ялгаж тооцсон.
                </p>
              </div>
            </div>

            {/* Right 5 Cols: 13-Sheet Excel Model Viewer */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase">
                    Excel Model Structure (13 Sheets)
                  </span>
                  <h3 className="text-sm font-bold text-white">
                    Бэлэн Болгосон Эдийн Засгийн Загварын 13 Хуудас
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadEconomyCsv}
                  className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-mono hover:bg-emerald-500/30 cursor-pointer"
                >
                  .CSV Татах
                </button>
              </div>

              <div className="max-h-[380px] overflow-y-auto space-y-2 pr-1">
                {EXCEL_MODEL_13_SHEETS.map((sheet) => (
                  <div
                    key={sheet.sheetName}
                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-amber-300">
                        {sheet.sheetName}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {sheet.purposeMn}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {sheet.keyMetricsSummaryMn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: MULTI-TIERED LEADERBOARDS ("АЛТАН ДЭВТЭР" / 180 HERO RANKINGS) */}
      {/* ===================================================================== */}
      {activeTab === 'LEADERBOARD_180_HALL' && (
        <div className="p-5 space-y-6">
          {/* 4 Leaderboard Category Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LEADERBOARD_CATEGORIES_4.map((cat) => {
              const active = cat.id === activeLeaderboardCategory;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveLeaderboardCategory(cat.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-slate-950 border-amber-400 ring-1 ring-amber-400/40'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="text-[10px] font-mono text-amber-400 uppercase">
                    {cat.playFabStatKeyPattern}
                  </div>
                  <div className="text-xs font-bold text-white mt-1">
                    {cat.titleMn}
                  </div>
                  <div className="text-[11px] text-emerald-400 mt-1.5 font-mono">
                    {cat.badgeExampleMn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Leaderboard Explorer + 180-Hero Specific Ranking Simulator */}
          {(() => {
            const currentCat =
              LEADERBOARD_CATEGORIES_4.find(
                (c) => c.id === activeLeaderboardCategory
              ) || LEADERBOARD_CATEGORIES_4[0];
            const selectedHeroObj =
              UNIFIED_220_FULL_HERO_CARDS_DATABASE.find(
                (h) => h.bibleCode === selectedHeroForRank
              ) || UNIFIED_220_FULL_HERO_CARDS_DATABASE[1];

            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div>
                      <span className="text-xs font-mono text-amber-400">
                        PlayFab Stat: {currentCat.playFabStatKeyPattern}
                      </span>
                      <h3 className="text-base font-bold text-white">
                        {currentCat.titleMn}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {currentCat.psychologicalDriverMn}
                      </p>
                    </div>
                  </div>

                  {/* Hero Selector when in HERO_180_RANK mode */}
                  {activeLeaderboardCategory === 'HERO_180_RANK' && (
                    <div className="p-3.5 rounded-lg bg-slate-900 border border-amber-500/30 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-bold text-amber-300">
                          272 Баатраас Сонгож Тусгай Топ-50 Жагсаалтыг Харах:
                        </div>
                        <select
                          value={selectedHeroForRank}
                          onChange={(e) => setSelectedHeroForRank(e.target.value)}
                          className="px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-xs text-white font-semibold"
                        >
                          {UNIFIED_220_FULL_HERO_CARDS_DATABASE.map((h) => (
                            <option key={h.bibleCode} value={h.bibleCode}>
                              {`HC${String(h.index).padStart(3, '0')}`} · {h.nameMn} ({h.rarity} · {h.factionNameMn})
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-[10px] font-mono text-slate-400">
                            Таны {selectedHeroObj.nameMn}-ийн Хүч:
                          </div>
                          <div className="text-sm font-bold font-mono text-emerald-400">
                            {myHeroCp.toLocaleString()} CP{' '}
                            {myHeroCp > 148920 ? '(🥇 №1 ЭЗЭМШИГЧ!)' : '(🥈 №2 БАЙР)'}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setMyHeroCp((cp) => cp + 3500);
                            setStatusBanner(
                              `👑 Та зэвсгээ ирлэж [${selectedHeroObj.nameMn}]-ийн хүчийг ${(
                                myHeroCp + 3500
                              ).toLocaleString()} CP болголоо! Та одоо "Монголын №1 ${
                                selectedHeroObj.nameMn
                              }" алтан цолны эзэн боллоо!`
                            );
                          }}
                          className="px-3 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer"
                        >
                          Зэвсэг Ирлэж №1 Болох (+3,500 CP)
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Leaderboard Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-900 text-slate-300 border-b border-slate-800 font-mono">
                          <th className="py-2.5 px-3">Байр</th>
                          <th className="py-2.5 px-3">Тоглогч / Аймаг</th>
                          <th className="py-2.5 px-3">Баатар эсвэл Үзүүлэлт</th>
                          <th className="py-2.5 px-3">Оноо / CP</th>
                          <th className="py-2.5 px-3">Тусгай Цол (Badge)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/80">
                        {currentCat.sampleEntries.map((entry) => (
                          <tr key={entry.rank} className="hover:bg-slate-900/50">
                            <td className="py-2.5 px-3 font-mono font-bold text-amber-400">
                              #{entry.rank}
                            </td>
                            <td className="py-2.5 px-3 font-semibold text-white">
                              {entry.countryFlag} {entry.playerName}{' '}
                              <span className="text-slate-400 font-mono text-[11px]">
                                {entry.clanTag}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-slate-300">
                              {entry.heroOrMetricName}
                            </td>
                            <td className="py-2.5 px-3 font-mono font-bold text-emerald-400">
                              {entry.scoreValue}
                            </td>
                            <td className="py-2.5 px-3">
                              <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-semibold">
                                {entry.badgeTitleMn}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Right 4 Cols: Sunday 22:00 (UTC+8) 5-Step Server Verification & Anti-Inflation Payout */}
                <div className="lg:col-span-4 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase">
                    <Trophy className="w-4 h-4" />
                    <span>Ням Гарагийн 22:00 (UTC+8) Шагнал &amp; Инфляцийн Хяналт</span>
                  </div>

                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300 space-y-1">
                    <div className="font-bold text-emerald-400">
                      🛡️ Шударга Hero Power Тооцоолол:
                    </div>
                    <p>
                      Зөвхөн <strong>Level + Star + Skill + 6 Тоноглол + Mastery</strong> тооцогдоно. Түр зуурын Battle Buff болон багийн Synergy бонусыг чансаанд оруулахгүй.
                    </p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-900 border border-amber-500/30">
                      <div className="font-bold text-amber-300">
                        🥇 Hero Ranking (№1 – №50 · 7 Хоногийн 1 Дансны Gem Cap-тай):
                      </div>
                      <div className="text-slate-200 mt-0.5 text-[11px]">
                        • №1 (Legendary Champion): <strong>300 Gem</strong> + 7 хоногийн Алтан Цол + Хүрээ
                        <br />• №2–3 (Elite Commander): <strong>150 Gem</strong> + Hero Shard
                        <br />• №4–10 (Royal Warrior): <strong>100 Gem</strong> + Тоноглол хэлтэрхий
                        <br />• №11–50 (Hall of Fame Member): Honor Coin + Hero Shard
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 border border-emerald-500/30">
                      <div className="font-bold text-emerald-300">
                        🏰 Guild Ranking (Оролцоо ≥ 1 удаа):
                      </div>
                      <div className="text-slate-300 mt-0.5 text-[11px]">
                        • Топ-1 (Empire Rank #1): Guild Chest + Тусгай Сүлд + Гишүүн бүрд <strong>100 Gem</strong>
                        <br />• Топ-2 (Royal Clan): <strong>75 Gem</strong> · Топ-3 (Legendary Alliance): <strong>50 Gem</strong>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="font-bold text-sky-300">
                        🌍 National &amp; Global (Pay-to-Win бус):
                      </div>
                      <div className="text-slate-300 mt-0.5 text-[11px]">
                        Тусгай нэрийн тэмдэг, Avatar Frame, Profile Border, Сүлдний хэлтэрхий, Улирлын цом (Байнгын стат өгөхгүй).
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setGems((g) => g + 300);
                      setStatusBanner(
                        '🏆 Ням гарагийн 22:00 (UTC+8) Алтан Дэвтрийн шагнал (5 шатлалт сервер шалгалт амжилттай): +300 Gem ба "Legendary Champion" Алтан Цол Inbox руу илгээгдлээ!'
                      );
                    }}
                    className="w-full py-2.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    Ням Гарагийн №1 Шагнал (+300 Gem) Авч Турших
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 6: 7 PSYCHOLOGICAL RETENTION MECHANICS & PLAYFAB/UNITY C# CODE    */}
      {/* ===================================================================== */}
      {activeTab === 'RETENTION_7_PSYCHOLOGY' && (
        <div className="p-5 space-y-6">
          {/* Interactive Simulation Bar for the 7 Retention Triggers */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Demo 1: 8-Hour AFK Cap & 7-Day Streak */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-300">
                  1. 8 Цагийн Оффлайн Авдар &amp; 7 Хоногийн Гинж
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/20 text-red-300">
                  {afkElapsedHours >= 8 ? 'ДҮҮРСЭН (8:00:00 CAP)' : `${afkElapsedHours}ц / 8ц`}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                8 цаг болоод дүүрч зогсох тул тоглогч өглөө, өдөр, орой заавал орж хоосолно. Гинж: Өдөр {loginStreakDay}/7 (Маргааш SS хэлтэрхий!).
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setGold((g) => g + 48000);
                    setAfkElapsedHours(0);
                    setLoginStreakDay((d) => (d < 7 ? d + 1 : 1));
                    setStatusBanner(
                      '📦 8 цагийн Оффлайн авдар хоослогдлоо (+48,000 Gold) ба 7 дахь өдрийн нэвтрэх гинжээр +15 SS Хэлтэрхий авлаа!'
                    );
                  }}
                  className="flex-1 py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  8ц AFK Авдар + Өдөр {loginStreakDay} Шагнал Авах
                </button>
              </div>
            </div>

            {/* Demo 2: Red Dot (Zeigarnik Effect) & Clan Gift Box */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-300">
                  2 &amp; 3. Улаан Цэг (Zeigarnik) &amp; Аймгийн Бэлэг ({clanGiftCount})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setRedDots({
                      quests: true,
                      chests: true,
                      album180: true,
                      clanRaid: true,
                      hallOfFame: true,
                    })
                  }
                  className="text-[10px] font-mono text-slate-400 hover:text-white cursor-pointer"
                >
                  Дахин асаах
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'quests', label: 'Даалгавар' },
                    { key: 'chests', label: 'Авдар' },
                    { key: 'album180', label: '272 Цомог' },
                    { key: 'clanRaid', label: 'Клан Босс (2/2)' },
                    { key: 'hallOfFame', label: 'Алтан Дэвтэр' },
                  ] as const
                ).map((item) => {
                  const hasDot = redDots[item.key];
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => {
                        if (!hasDot) return;
                        setRedDots((prev) => ({ ...prev, [item.key]: false }));
                        setGems((g) => g + 50);
                        setStatusBanner(
                          `🔴 [${item.label}] улаан цэгийг дарж +50 Gem шагнал авлаа!`
                        );
                      }}
                      className="relative px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-200 cursor-pointer"
                    >
                      {item.label}
                      {hasDot && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                      )}
                      {hasDot && (
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-red-500" />
                      )}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (clanGiftCount <= 0) {
                    setStatusBanner('Одоогоор нээгээгүй Аймгийн бэлэг алга байна.');
                    return;
                  }
                  setGems((g) => g + clanGiftCount * 100);
                  setStatusBanner(
                    `🎁 Аймгийн гишүүний худалдан авалт/SS сугалааны ${clanGiftCount} бэлгийн хайрцгийг нээж +${
                      clanGiftCount * 100
                    } Gem авлаа!`
                  );
                  setClanGiftCount(0);
                }}
                className="w-full py-1.5 px-3 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs cursor-pointer"
              >
                🎁 Аймгийн Бэлгийн Хайрцаг Нээх ({clanGiftCount} ш)
              </button>
            </div>

            {/* Demo 3: Non-Predatory Wandering Merchant & Balanced Endowed Progress (30/100 A/S Hero) */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-300">
                  4 &amp; 5. Эхний Ахиц ({chinggisShards}/100 A/S) &amp; Худалдаачин
                </span>
                <span className="text-[10px] font-mono text-amber-300">
                  Зэвсэг 20/50 · Сүлд 10/50
                </span>
              </div>

              <p className="text-[11px] text-slate-400">
                SS баатрын үнэ цэнийг хадгалахын тулд 70/100 SS өгөхгүй; харин эхний A/S баатрын 30/100 хэлтэрхий + зэвсгийн 20/50 материал + сүлдний 10/50 хэлтэрхий өгнө.
              </p>

              <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="bg-gradient-to-r from-amber-500 to-emerald-500 h-full transition-all"
                  style={{ width: `${chinggisShards}%` }}
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMerchantPopupOpen(true)}
                  className="flex-1 py-2 px-3 rounded-lg bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  🐪 Тал Нутгийн Худалдаачин (Эргэн ирдэг санал)
                </button>
              </div>
            </div>
          </div>

          {/* Wandering Merchant Modal (No Fake FOMO Timer) */}
          {merchantPopupOpen && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-emerald-500/20 border border-amber-400 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-amber-300 uppercase">
                  🐪 Тал Нутгийн Нууцлаг Худалдаачин (Хуурамч цагийн дарамтгүй · Дараагийн эргэлтээр дахин ирнэ)
                </div>
                <div className="text-sm font-bold text-white">
                  Сонголтот A/S Баатрын 10 Хэлтэрхий + 10 Тоноглолын Материал · 300 Gem!
                </div>
                <div className="text-xs text-slate-300">
                  Таны одоогийн эхний баатрын хэлтэрхий: {chinggisShards}/100 → Авсны дараа:{' '}
                  {Math.min(100, chinggisShards + 10)}/100
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (gems < 300) {
                      setStatusBanner('300 Gem шаардлагатай!');
                      return;
                    }
                    setGems((g) => g - 300);
                    setChinggisShards((s) => Math.min(100, s + 10));
                    setMerchantPopupOpen(false);
                    setStatusBanner(
                      '🐪 Нууцлаг худалдаачнаас +10 Баатрын хэлтэрхий ба +10 Тоноглолын материал авлаа!'
                    );
                  }}
                  className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  300 Gem-ээр Авах
                </button>
                <button
                  type="button"
                  onClick={() => setMerchantPopupOpen(false)}
                  className="px-3 py-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white text-xs cursor-pointer"
                >
                  Дараагийн эргэлтээр авах
                </button>
              </div>
            </div>
          )}

          {/* 7 Psychological Retention Mechanics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {RETENTION_PSYCHOLOGY_7.map((mech) => (
              <div
                key={mech.id}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-2.5"
              >
                <div>
                  <span className="text-[10px] font-mono text-amber-400 uppercase">
                    Систем #{mech.number} · {mech.titleEn}
                  </span>
                  <h4 className="text-xs font-bold text-white mt-1">
                    {mech.titleMn}
                  </h4>
                  <p className="text-[11px] text-amber-200/80 mt-1">
                    {mech.corePrincipleMn}
                  </p>
                  <ul className="mt-2 space-y-1 text-[11px] text-slate-300">
                    {mech.implementationMn.map((imp, idx) => (
                      <li key={idx}>• {imp}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t border-slate-800/80 text-[11px] font-mono text-emerald-400">
                  Үр дүн: {mech.conversionImpactMn}
                </div>
              </div>
            ))}
          </div>

          {/* 4. Live Event Calendar (7-Day Weekly Schedule) & 5. PlayFab Backend 10 Core Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left 6 Cols: 7-Day Weekly Live Event Schedule + 14d/Monthly Overview */}
            <div className="lg:col-span-6 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase">
                  4. Live Operations &amp; Event Rotation
                </span>
                <h3 className="text-sm font-bold text-white mt-0.5">
                  Долоо Хоногийн 7 Өдрийн Эвент Хуваарь + 14 Хоног &amp; Сарын Улирал
                </h3>
                <p className="text-[11px] text-slate-400">
                  Хугацаа дууссан дүр, Skin, тоноглолыг боломжийн хугацааны дараа дахин авах боломж олгоно.
                </p>
              </div>

              <div className="space-y-1.5">
                {LIVE_OPS_WEEKLY_SCHEDULE_7.map((ev) => (
                  <div
                    key={ev.dayMn}
                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 font-mono text-[11px] font-bold text-amber-300 w-16 text-center">
                        {ev.dayMn}
                      </span>
                      <div>
                        <div className="font-bold text-white">
                          {ev.iconEmoji} {ev.eventNameEn} ({ev.eventNameMn})
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {ev.descriptionMn}
                        </div>
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 font-mono text-[11px] text-emerald-300 shrink-0">
                      {ev.primaryRewardMn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Cols: PlayFab Server-Authoritative 10 Statistics Table */}
            <div className="lg:col-span-6 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase">
                  5. PlayFab Server-Authoritative Backend
                </span>
                <h3 className="text-sm font-bold text-white mt-0.5">
                  PlayFab 10 Үндсэн Сервер Статистик &amp; Anti-Cheat Баталгаажуулалт
                </h3>
                <p className="text-[11px] text-slate-400">
                  Тоглогчийн client-ээс шууд Hero Power, Gem, Ranking болон Reward-ийг өөрчлөхийг зөвшөөрөхгүй.
                </p>
              </div>

              <div className="overflow-x-auto max-h-[360px] overflow-y-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900 text-slate-300 border-b border-slate-800 font-mono text-[11px]">
                      <th className="py-2 px-2.5">PlayFab Statistic / Data</th>
                      <th className="py-2 px-2.5">Үүрэг</th>
                      <th className="py-2 px-2.5">Серверийн Шалгалт</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-[11px]">
                    {PLAYFAB_SERVER_STATISTICS_10.map((st) => (
                      <tr key={st.statKey} className="hover:bg-slate-900/50">
                        <td className="py-2 px-2.5 font-mono font-bold text-amber-300">
                          {st.statKey}
                        </td>
                        <td className="py-2 px-2.5 text-white font-medium">
                          {st.roleMn}
                        </td>
                        <td className="py-2 px-2.5 text-slate-400">
                          {st.validationRuleMn}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Copy-Pasteable Unity 6 & PlayFab C# Scripts */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase">
                  Unity 6 + PlayFab Server-Authoritative C# Scripts
                </span>
                <h3 className="text-sm font-bold text-white">
                  Шууд Хуулж Ашиглах Эдийн Засаг, 6 Авдар, 6 Тоноглол &amp; 180 Лидерборд C# Код
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {UNITY_PLAYFAB_ECONOMY_SCRIPTS.map((scr) => (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => setSelectedScriptId(scr.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono cursor-pointer ${
                      selectedScriptId === scr.id
                        ? 'bg-amber-400 text-slate-950 font-bold'
                        : 'bg-slate-900 text-slate-300 border border-slate-800'
                    }`}
                  >
                    {scr.filename}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleCopyScript}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  {copiedScript ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Хуулагдлаа</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>C# Код Хуулах</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <pre className="p-4 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto max-h-80">
              <code>{activeScript.code}</code>
            </pre>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 7: "ИХ ӨРГӨӨ" & SOCIAL FLEXING / PRESTIGE SHOWCASE (5 SYSTEMS)    */}
      {/* ===================================================================== */}
      {activeTab === 'FLEX_5_SHOWCASE' && (
        <div className="p-5 space-y-6">
          {/* Strategic Overview Banner: Why Flexing Drives Monetization & Retention */}
          <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/15 via-slate-950 to-purple-500/15 border border-amber-500/40 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-bold uppercase">
                  Social Flexing &amp; Prestige Monetization Engine
                </span>
                <span className="text-xs font-mono text-amber-300">
                  &quot;Надад ийм ховор карт/зэвсэг байна&quot; + &quot;Би найзаасаа энэ баатраар дутуу байна&quot;
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                ТОГЛОГЧДЫГ ЦУГЛУУЛСАН КАРТ, 6 ТОНОГЛОЛ, ЦОЛ ХҮРЭЭГЭЭ БУСДАД ГАЙХУУЛАХ (FLEX) 5 СИСТЕМ
              </h3>
              <p className="text-xs text-slate-300">
                Хүмүүс зөвхөн хүчтэй болохын тулд бус, бусад тоглогчдын дунд өөрийн зиндаа, амжилтыг харуулахын тулд бодит мөнгө (QPay багц, Battle Pass, Авдар) зарцуулдаг. Энэхүү 5 систем нь P2W тэнцвэр алдагдуулахгүйгээр орлогыг хамгийн хүчтэй өдөөнө.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  const hero =
                    pedestals.find((p) => p.pedestalNumber === selectedPedestalSlot) ||
                    pedestals[0];
                  setServerGoldenMarquee(
                    `📢 [СЕРВЕР ЗАРЛАЛ]: Тоглогч [Тэмүүжин_VIP] өөрийн [${hero.rarity} ★${hero.starLevel} ${hero.nameMn} · Хүч: ${hero.trueCp.toLocaleString()}] баатраа 5★ Алтан Гэрэлт Хүрээтэйгээр "Их Өргөө"-ндөө залж, Дэлхийн Чатад гайхууллаа!`
                  );
                  setStatusBanner(
                    `👑 Сервер даяарх Алтан Тууз Зарлал идэвхжлээ: [${hero.nameMn}]!`
                  );
                }}
                className="px-3.5 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs cursor-pointer"
              >
                📢 Сервер Даяарх Алтан Зарлал Цацах
              </button>
            </div>
          </div>

          {/* ================================================================= */}
          {/* SYSTEM 1: ХУВИЙН "ИХ ӨРГӨӨ" БУЮУ ҮЗЭСГЭЛЭНГИЙН ТАНХИМ (5 ТАВЦАН)  */}
          {/* ================================================================= */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase">
                  1. Хувийн &quot;Их Өргөө&quot; буюу Үзэсгэлэнгийн Танхим (Profile Showcase · 5 Алтан Тавцан)
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  Тоглогчийн Профайл Дээрх 5 Алтан Тавцан · 5★ Туяа, Live2D Хөдөлгөөн &amp; 6 Тоноглол Шалгах
                </h3>
                <p className="text-xs text-slate-400">
                  Бусад тоглогч эсвэл найз чинь таны нэр дээр дарахад хамгийн түрүүнд энэ «Их Өргөө» харагдана. Карт дээр дарахад 6 үүрний зэвсэг, хуяг, сүлд, хүлгийг нэг бүрчлэн харж болно.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 font-mono text-xs text-amber-300 font-bold">
                  Нийт 5 Тавцангийн Хүч:{' '}
                  {pedestals
                    .reduce((acc, p) => acc + p.trueCp, 0)
                    .toLocaleString()}{' '}
                  CP
                </span>
              </div>
            </div>

            {/* 5 Golden Pedestals Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {pedestals.map((ped) => {
                const isSelected = ped.pedestalNumber === selectedPedestalSlot;
                return (
                  <div
                    key={ped.pedestalNumber}
                    onClick={() => {
                      setSelectedPedestalSlot(ped.pedestalNumber);
                      setInspectedFlexHero(ped);
                    }}
                    className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-3 cursor-pointer relative overflow-hidden ${
                      isSelected
                        ? 'bg-gradient-to-b from-amber-500/20 via-slate-900 to-slate-950 border-amber-400 ring-1 ring-amber-400'
                        : 'bg-slate-900/90 border-slate-800 hover:border-amber-500/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/40 text-amber-300 font-mono text-[10px] font-bold">
                          ТАВЦАН #{ped.pedestalNumber}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-red-500/20 border border-red-500/40 text-red-300 font-mono text-[10px] font-bold">
                          {ped.rarity} · {'★'.repeat(ped.starLevel)}
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <div className="text-[10px] font-mono text-amber-300/90">
                          {ped.titleMn} · {ped.heroCode}
                        </div>
                        <div className="text-sm font-bold text-white mt-0.5">
                          {ped.nameMn} (Lv.{ped.level})
                        </div>
                        <div className="text-[11px] text-purple-300 font-medium mt-0.5">
                          ✨ {ped.activeSkinNameMn || 'Үндсэн Түүхэн Хуяг'}
                        </div>
                      </div>

                      <div className="mt-2 p-2 rounded bg-slate-950/90 border border-amber-500/25">
                        <div className="text-[10px] font-mono text-amber-300">
                          Алтан Дэвтэр Цол &amp; Гэрэлтэх Туяа:
                        </div>
                        <div className="text-[11px] text-slate-200 font-medium mt-0.5">
                          {ped.hallOfFameBadgeMn}{' '}
                          {ped.hasAnimatedAura ? '· 🔥 5★ Алтан Туяа' : ''}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">Жинхэнэ Хүч:</span>
                        <span className="font-mono font-bold text-emerald-400">
                          ⚔️ {ped.trueCp.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-[10px] text-amber-200/90 bg-amber-500/10 px-2 py-1 rounded border border-amber-500/20">
                        🗺️ {ped.battlefield12MatchMn}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const activeFrame =
                            AVATAR_FRAMES_AND_CHAT_BUBBLES.find(
                              (f) => f.id === activeFrameId
                            ) || AVATAR_FRAMES_AND_CHAT_BUBBLES[1];
                          const activeBubble =
                            AVATAR_FRAMES_AND_CHAT_BUBBLES.find(
                              (b) => b.id === activeBubbleId
                            ) || AVATAR_FRAMES_AND_CHAT_BUBBLES[4];
                          const newMsg: ChatFlexFeedMessage = {
                            id: `FLEX_${Date.now()}`,
                            senderName: 'Тэмүүжин_MN (Та)',
                            titlePrefixMn: `[${ped.hallOfFameBadgeMn}]`,
                            frameNameMn: activeFrame.nameMn,
                            bubbleNameMn: activeBubble.nameMn,
                            channelLabelMn: 'Дэлхийн Чат',
                            heroSnapshot: ped,
                            envyCount: 1,
                            respectCount: 1,
                            timestampMn: 'Дөнгөж сая',
                          };
                          setChatFlexMessages((prev) => [newMsg, ...prev]);
                          setInspectedFlexHero(ped);
                          setStatusBanner(
                            `💬 [${ped.rarity} ★${ped.starLevel} ${ped.nameMn} - Хүч: ${ped.trueCp.toLocaleString()}] алтан холбоосыг Дэлхийн Чатад амжилттай гайхууллаа!`
                          );
                        }}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[11px] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                        Чатад Гайхуулах (Flex)
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Pedestal Deep 6-Slot Gear Inspector & Hero Swapper */}
            {(() => {
              const activePed =
                pedestals.find((p) => p.pedestalNumber === selectedPedestalSlot) ||
                pedestals[0];
              return (
                <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/30 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-5 space-y-2">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-amber-400" />
                      <span className="text-xs font-mono text-amber-300 uppercase">
                        Тавцан #{activePed.pedestalNumber} · 6 Тоноглол &amp; Хүлгийн Нарийвчилсан Үзлэг
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white">
                      {activePed.nameMn} ({activePed.rarity} · {'★'.repeat(activePed.starLevel)}) -{' '}
                      <span className="text-emerald-400 font-mono">
                        {activePed.trueCp.toLocaleString()} CP
                      </span>
                    </h4>
                    <p className="text-xs text-slate-300">
                      Бусад тоглогч энэ баатар дээр дармагц ямар 6 тоноглол (Зэвсэг, Хуяг, Дуулга, Сүлд, Гутал, Хүлэг) зүүснийг харж, өөрийн баатраа ингэж тоноглох хүсэл төрдөг.
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] text-slate-400">
                        Тавцан #{activePed.pedestalNumber} дээр өөр баатар залах:
                      </span>
                      <select
                        value={activePed.heroCode}
                        onChange={(e) => {
                          const picked = UNIFIED_220_FULL_HERO_CARDS_DATABASE.find(
                            (h) => h.bibleCode === e.target.value
                          );
                          if (!picked) return;
                          setPedestals((prev) =>
                            prev.map((item) =>
                              item.pedestalNumber === activePed.pedestalNumber
                                ? {
                                    ...item,
                                    heroCode: picked.bibleCode,
                                    nameMn: picked.nameMn,
                                    titleMn: picked.factionNameMn,
                                    rarity:
                                      picked.rarity === 'SS'
                                        ? 'SS'
                                        : picked.rarity === 'S'
                                        ? 'S'
                                        : 'A',
                                    trueCp:
                                      picked.rarity === 'SS' ? 156900 : 138400,
                                  }
                                : item
                            )
                          );
                          setStatusBanner(
                            `🏛️ "Их Өргөө"-ний Тавцан #${activePed.pedestalNumber} дээр [${picked.nameMn}] баатрыг заллаа!`
                          );
                        }}
                        className="px-2.5 py-1 rounded bg-slate-950 border border-slate-700 text-xs text-white"
                      >
                        {UNIFIED_220_FULL_HERO_CARDS_DATABASE.map((h) => (
                          <option key={h.bibleCode} value={h.bibleCode}>
                            {`HC${String(h.index).padStart(3, '0')}`} · {h.nameMn} ({h.rarity} · {h.factionNameMn})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {[
                      { label: '1. Зэвсэг (Weapon)', val: activePed.sixEquippedItemsMn.weapon },
                      { label: '2. Хуяг (Armor)', val: activePed.sixEquippedItemsMn.armor },
                      { label: '3. Дуулга (Helm)', val: activePed.sixEquippedItemsMn.helmet },
                      { label: '4. Сүлд (Crest)', val: activePed.sixEquippedItemsMn.crest },
                      { label: '5. Гутал (Boots)', val: activePed.sixEquippedItemsMn.boots },
                      { label: '6. Аргамаг Хүлэг (Mount)', val: activePed.sixEquippedItemsMn.mount },
                    ].map((g) => (
                      <div
                        key={g.label}
                        className="p-2.5 rounded-lg bg-slate-950 border border-slate-800"
                      >
                        <div className="text-[10px] font-mono text-amber-400">
                          {g.label}
                        </div>
                        <div className="text-xs font-bold text-white mt-0.5">
                          {g.val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* ================================================================= */}
          {/* SYSTEM 2 & 3: CHAT FLEXING + ANIMATED AVATAR FRAMES & BUBBLES     */}
          {/* ================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 7 Cols: System 2 · World & Clan Chat Flexing Feed & Live Card Modal Inspector */}
            <div className="lg:col-span-7 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <span className="text-xs font-mono text-emerald-400 uppercase">
                    2. Чат дээр Карт ба Зэвсгээ &quot;Хуваалцах&quot; (1-Click Chat Flexing)
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                    Дэлхийн болон Аймгийн Чат дахь Алтан Холбоос &amp; Шууд Үзлэг
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-mono text-emerald-300">
                  Холбоос дээр дарж 6 тоноглолыг шалгана
                </span>
              </div>

              {/* Chat Feed Messages */}
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {chatFlexMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="p-3.5 rounded-xl bg-slate-900 border border-amber-500/30 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 font-mono text-[10px] text-slate-300">
                          {msg.channelLabelMn}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/40 font-mono text-[10px] text-amber-300 font-bold">
                          {msg.titlePrefixMn}
                        </span>
                        <span className="font-bold text-white">
                          {msg.senderName}
                        </span>
                        <span className="text-[10px] text-purple-300 font-mono">
                          ({msg.frameNameMn})
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {msg.timestampMn}
                      </span>
                    </div>

                    {/* Custom Chat Bubble ("Алтан Гэрэгэ" / "Хаш Тамга") with Clickable Golden Hero Link */}
                    <div className="p-3 rounded-lg bg-gradient-to-r from-amber-500/15 via-slate-950 to-amber-500/10 border border-amber-400/40 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono text-amber-300">
                          {msg.bubbleNameMn}:
                        </div>
                        <button
                          type="button"
                          onClick={() => setInspectedFlexHero(msg.heroSnapshot)}
                          className="text-xs sm:text-sm font-bold text-amber-300 hover:text-amber-200 underline decoration-amber-400/60 cursor-pointer text-left"
                        >
                          ✨ [{msg.heroSnapshot.rarity} ★{msg.heroSnapshot.starLevel}{' '}
                          {msg.heroSnapshot.nameMn} · Хүч:{' '}
                          {msg.heroSnapshot.trueCp.toLocaleString()} CP] (Дарж 6 тоноглолыг үзэх)
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setChatFlexMessages((prev) =>
                              prev.map((m) =>
                                m.id === msg.id
                                  ? { ...m, envyCount: m.envyCount + 1 }
                                  : m
                              )
                            )
                          }
                          className="px-2.5 py-1 rounded bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 text-red-200 text-[11px] font-mono cursor-pointer"
                        >
                          🔥 Атаархлаа ({msg.envyCount})
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setChatFlexMessages((prev) =>
                              prev.map((m) =>
                                m.id === msg.id
                                  ? { ...m, respectCount: m.respectCount + 1 }
                                  : m
                              )
                            )
                          }
                          className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-mono cursor-pointer"
                        >
                          👑 Биширлээ ({msg.respectCount})
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Clicked Chat Link Popup Preview Box */}
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-emerald-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    🔍 Чатын Алтан Холбоосоор Нээгдсэн Картын Үзүүлэлт: {inspectedFlexHero.nameMn}
                  </span>
                  <span className="text-xs font-mono text-amber-300">
                    Хүч: {inspectedFlexHero.trueCp.toLocaleString()} CP
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200">
                    {inspectedFlexHero.sixEquippedItemsMn.weapon}
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200">
                    {inspectedFlexHero.sixEquippedItemsMn.armor}
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200">
                    {inspectedFlexHero.sixEquippedItemsMn.helmet}
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200">
                    {inspectedFlexHero.sixEquippedItemsMn.crest}
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200">
                    {inspectedFlexHero.sixEquippedItemsMn.boots}
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800 text-slate-200">
                    {inspectedFlexHero.sixEquippedItemsMn.mount}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: System 3 · Animated Avatar Frames, Titles & "Алтан Гэрэгэ" Chat Bubbles */}
            <div className="lg:col-span-5 p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
              <div className="border-b border-slate-800 pb-3">
                <span className="text-xs font-mono text-purple-400 uppercase">
                  3. Нэрний Хажуудах Цол, Динамик Хүрээ &amp; Чатын Бөмбөлөг
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  Галт Луугийн Хүрээ &amp; &quot;Алтан Гэрэгэ&quot; Чатын Бөмбөлөг Тохируулагч
                </h3>
                <p className="text-xs text-slate-400">
                  Battle Pass (29,000₮), Эзэн Хааны Сан (169,000₮) эсвэл Алтан Дэвтэр №1 байр эзэлсэн тоглогчид чатад бичих бүрт бусдаас онцгой харагдана.
                </p>
              </div>

              <div className="space-y-2.5">
                {AVATAR_FRAMES_AND_CHAT_BUBBLES.map((cos) => {
                  const isSelected =
                    cos.id === activeFrameId || cos.id === activeBubbleId;
                  return (
                    <div
                      key={cos.id}
                      onClick={() => {
                        if (cos.type === 'AVATAR_FRAME') {
                          setActiveFrameId(cos.id);
                        } else {
                          setActiveBubbleId(cos.id);
                        }
                        setStatusBanner(
                          `✨ Сонгогдлоо: [${cos.nameMn}] · Чатад бичихэд шууд харагдана!`
                        );
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-500/15 border-purple-400'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-amber-400 shrink-0" />
                          <div>
                            <div className="text-xs font-bold text-white">
                              {cos.nameMn}
                            </div>
                            <div className="text-[10px] font-mono text-amber-300">
                              Эх үүсвэр: {cos.unlockSourceMn}
                            </div>
                          </div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            isSelected
                              ? 'bg-emerald-400 text-slate-950'
                              : 'bg-slate-950 text-slate-400 border border-slate-800'
                          }`}
                        >
                          {isSelected ? 'ИДЭВХТЭЙ ✓' : 'СОНГОХ'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-300 mt-1.5">
                        {cos.visualEffectDescMn}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* SYSTEM 4: "ТҮҮХЭН ЦОМОГ"-ИЙН НАЙЗТАЙГАА ХАРЬЦУУЛАЛТ (180 КАРТ)    */}
          {/* ================================================================= */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-red-400 uppercase">
                  4. &quot;Түүхэн Цомог&quot;-ийн Харьцуулалт (Collection Comparison · 272 Баатар)
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  Найзын Профайл Дээрх «Харьцуулах» Товч · Дутуу Баатруудыг Улаанаар Тодруулж Авдар Луу Чиглүүлэх
                </h3>
                <p className="text-xs text-slate-400">
                  «Манай найзад Ода Нобунага, Сүбээдэй хоёр аль хэдийн байна, надад алга!» гэсэн хор шарыг хөдөлгөж, Хааны Сан / Их Хааны Дуудлага авдар нээх хамгийн хүчтэй сэдэл төрүүлнэ.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {FRIEND_COLLECTION_PROFILES.map((fr) => (
                  <button
                    key={fr.friendId}
                    type="button"
                    onClick={() => setSelectedFriendId(fr.friendId)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      selectedFriendId === fr.friendId
                        ? 'bg-red-500 text-white font-bold'
                        : 'bg-slate-900 text-slate-300 border border-slate-800 hover:text-white'
                    }`}
                  >
                    <GitCompare className="w-3.5 h-3.5 inline mr-1" />
                    {fr.friendName} ({fr.totalOwnedCards}/272)
                  </button>
                ))}
              </div>
            </div>

            {(() => {
              const friend =
                FRIEND_COLLECTION_PROFILES.find(
                  (f) => f.friendId === selectedFriendId
                ) || FRIEND_COLLECTION_PROFILES[0];
              const myPct = Math.round((myAlbumCollectedCount / 272) * 100);
              const friendPct = Math.round((friend.totalOwnedCards / 272) * 100);
              const diffCount = friend.totalOwnedCards - myAlbumCollectedCount;

              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  {/* Left 5 Cols: Visual Progress Bar Comparison */}
                  <div className="lg:col-span-5 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-emerald-300">
                          Таны Цомог (Тэмүүжин_MN):
                        </span>
                        <span className="font-mono font-bold text-emerald-400">
                          {myAlbumCollectedCount}/272 карт ({myPct}%)
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-emerald-400"
                          style={{ width: `${myPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-red-300">
                          Өрсөлдөгч Найз ({friend.friendName} · {friend.clanTag}):
                        </span>
                        <span className="font-mono font-bold text-red-400">
                          {friend.totalOwnedCards}/272 карт ({friendPct}%)
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-red-500"
                          style={{ width: `${friendPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-200 flex items-center justify-between">
                      <span>
                        ⚠️ Найз тань танаас <strong>+{diffCount} баатраар</strong> илүү цуглуулсан байна!
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setMyAlbumCollectedCount((c) => Math.min(272, c + 5))
                        }
                        className="px-2 py-1 rounded bg-slate-950 hover:bg-slate-800 text-amber-300 font-mono text-[10px] cursor-pointer"
                      >
                        +5 Карт Нэмж Турших
                      </button>
                    </div>
                  </div>

                  {/* Right 7 Cols: Crimson Highlighted Heroes Friend Has That You Lack */}
                  <div className="lg:col-span-7 space-y-2.5">
                    <div className="text-xs font-bold text-red-300 uppercase font-mono">
                      🚨 Найзад чинь байгаа боловч ТАНД БАЙХГҮЙ (Дутуу) Домогт Баатрууд:
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {friend.signatureHeroesTheyHaveThatYouLack.map((missing) => (
                        <div
                          key={missing.heroCode}
                          className="p-3.5 rounded-xl bg-red-950/30 border border-red-500/50 flex flex-col justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="px-2 py-0.5 rounded bg-red-500 text-white font-mono text-[10px] font-bold">
                                ТАНД БАЙХГҮЙ
                              </span>
                              <span className="font-mono text-xs text-amber-300 font-bold">
                                {missing.rarity} · {'★'.repeat(missing.starLevel)}
                              </span>
                            </div>
                            <div className="text-sm font-bold text-white mt-2">
                              {missing.nameMn}
                            </div>
                            <div className="text-[11px] text-slate-300 mt-0.5">
                              Авах суваг:{' '}
                              <span className="font-mono text-red-300 font-bold">
                                {missing.recommendedChestMn}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedChestId('CHEST_04_ROYAL_TREASURY');
                              setActiveTab('CHESTS_6_GACHA');
                              setStatusBanner(
                                `🎯 [${missing.nameMn}] баатрыг Хүслийн Жагсаалт (Wishlist 50%)-д тохируулан «${missing.recommendedChestMn}» авдраас сугалахад бэлэн боллоо!`
                              );
                            }}
                            className="w-full py-2 px-2.5 rounded-lg bg-red-500 hover:bg-red-400 text-white font-bold text-[11px] cursor-pointer text-center"
                          >
                            🎲 Авдар Нээж Сугалах →
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* ================================================================= */}
          {/* SYSTEM 5: УЛИРЛЫН ОНЦГОЙ ХӨДӨЛГӨӨНТ ДҮР ТӨРХ (5 LIMITED SKINS)    */}
          {/* ================================================================= */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase">
                  5. Улирлын Онцгой Хөдөлгөөнт Дүр Төрх (Limited Animated / Live2D Skins)
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                  2×3 Тулааны Талбарт Гарч Ирэх Тусгай Анимейшнтэй 5 Домогт Хуяг (Cosmetic Prestige + Small Collection Bonus)
                </h3>
                <p className="text-xs text-slate-400">
                  Зөвхөн Battle Pass-ийн дээд түвшин эсвэл тусгай эвентээр авдаг хөдөлгөөнт (Live2D) хуяг дуулга. PvP болон Аймгийн дайнд ороход өрсөлдөгчид шууд харагдана.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {LIMITED_ANIMATED_SKINS_5.map((skin) => {
                const isSelected = skin.id === selectedSkinId;
                return (
                  <div
                    key={skin.id}
                    onClick={() => setSelectedSkinId(skin.id)}
                    className={`p-3.5 rounded-xl border transition-all flex flex-col justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-b from-purple-500/20 via-slate-900 to-slate-950 border-amber-400 ring-1 ring-amber-400'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400/40 text-purple-200 font-mono text-[10px] font-bold">
                          LIVE2D SKIN
                        </span>
                        <span className="font-mono text-[10px] text-amber-300 font-bold truncate">
                          {skin.obtainSourceMn}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-amber-300 mt-2">
                        {skin.heroNameMn}
                      </div>
                      <div className="text-sm font-bold text-white mt-0.5">
                        {skin.skinTitleMn}
                      </div>
                      <p className="text-[11px] text-slate-300 mt-2">
                        🎬 <strong>2×3 Тулааны Оролт:</strong> {skin.battlefield2x3EntryEffectMn}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-800">
                      <div className="text-[10px] font-mono text-emerald-400">
                        {skin.prestigeScoreBonusTextMn}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedSkinId(skin.id);
                          setServerGoldenMarquee(
                            `📢 [СЕРВЕР ЗАРЛАЛ]: Тоглогч [Тэмүүжин_VIP] улирлын онцгой Live2D хуяг «${skin.skinTitleMn} (${skin.heroNameMn})»-г идэвхжүүлж, 2×3 тулааны талбарт сүртэйгээр гарч ирлээ!`
                          );
                          setStatusBanner(
                            `✨ [${skin.skinTitleMn}] Live2D эффект болон Сервер Зарлалыг туршлаа!`
                          );
                        }}
                        className="w-full py-1.5 px-2 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-bold text-[11px] cursor-pointer"
                      >
                        🎬 2×3 Тулааны Оролт Турших
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 8: "ИХ ХУРАЛДАЙН ТАНХИМ" (ALTAR), "ҮНЭНЧ БАЙДЛЫН ТҮВШИН" (Lv.1–10) */}
      {/*        & КАРТ/ЗЭВСГИЙГ "ХОВОР ЭРДЭНЭС" БОЛГОХ СЭТГЭЛЗҮЙН 7 НУУЦ АРГА  */}
      {/* ===================================================================== */}
      {activeTab === 'KHURALDAI_AFFINITY_TREASURE' &&
        (() => {
          const transferRate =
            khuraldaiHallLevel === 3
              ? 0.2
              : khuraldaiHallLevel === 2
              ? 0.15
              : 0.1;
          const transferPctLabel =
            khuraldaiHallLevel === 3
              ? '20%'
              : khuraldaiHallLevel === 2
              ? '15%'
              : '10%';

          const totalReserveHp = khuraldaiThrones.reduce(
            (sum, t) =>
              sum + t.seatedHeroes.reduce((s, h) => s + h.hp, 0),
            0
          );
          const totalReserveAtk = khuraldaiThrones.reduce(
            (sum, t) =>
              sum + t.seatedHeroes.reduce((s, h) => s + h.atk, 0),
            0
          );
          const totalReserveDef = khuraldaiThrones.reduce(
            (sum, t) =>
              sum + t.seatedHeroes.reduce((s, h) => s + h.def, 0),
            0
          );

          const bonusMainSquadHp = Math.round(totalReserveHp * transferRate);
          const bonusMainSquadAtk = Math.round(totalReserveAtk * transferRate);
          const bonusMainSquadDef = Math.round(totalReserveDef * transferRate);

          const activeAdvisor =
            KHURALDAI_STRATEGIST_ADVISORS.find(
              (a) => a.id === selectedAdvisorId
            ) || KHURALDAI_STRATEGIST_ADVISORS[0];

          const activeTrivia =
            HERO_AFFINITY_TRIVIA_QUESTIONS.find(
              (q) => q.heroCode === selectedAffinityHeroCode
            ) || HERO_AFFINITY_TRIVIA_QUESTIONS[0];

          const currentHeroBond = heroAffinityMap[selectedAffinityHeroCode] || {
            exp: 400,
            level: 3,
          };

          const handleAddAffinityPoints = (
            heroCode: string,
            addedExp: number,
            reasonLabelMn: string
          ) => {
            setHeroAffinityMap((prev) => {
              const curr = prev[heroCode] || { exp: 200, level: 2 };
              const nextExp = Math.min(2000, curr.exp + addedExp);
              const nextLv = Math.min(
                10,
                Math.max(1, 1 + Math.floor(nextExp / 200))
              );
              if (nextLv === 10 && curr.level < 10) {
                setServerGoldenMarquee(
                  `📢 [СЕРВЕР ЗАРЛАЛ]: Тоглогч [${customOwnerName}] өөрийн [${activeTrivia.heroNameMn}] баатартайгаа «Үнэнч Байдлын Lv.10 · МӨНХИЙН ТАНГАРАГ (Soul Oath)» байгуулж, +12% Бүх Стат ба 30% Амьтай Эргэн Амилах чадварыг нээлээ!`
                );
              }
              return {
                ...prev,
                [heroCode]: { exp: nextExp, level: nextLv },
              };
            });
            setStatusBanner(
              `❤️ [${activeTrivia.heroNameMn}] +${addedExp} Affinity оноо нэмэгдлээ! (${reasonLabelMn})`
            );
          };

          return (
            <div className="p-5 space-y-6">
              {/* Top Overview Banner */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-amber-500/15 via-slate-950 to-emerald-500/15 border border-amber-500/40 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-bold uppercase">
                      180 Collection Empowerment + Affinity Lv.1–10 + 7 Treasure Secrets
                    </span>
                    <span className="text-xs font-mono text-emerald-300">
                      Нэг ч карт хог болохгүй · Өмчлөлийн Мэдрэмж (Endowment Effect) &amp; Хөрөнгө Оруулалтын Уяа (Sunk Cost)
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">
                    1. «ИХ ХУРАЛДАЙН ТАНХИМ» (10%–20% ХҮЧ ДАМЖУУЛАХ) · 2. «ҮНЭНЧ БАЙДАЛ Lv.1–10» · 3. «7 ХОВОР ЭРДЭНЭСИЙН МЕХАНИК»
                  </h3>
                  <p className="text-xs text-slate-300">
                    272 картыг бүгдийг нь цуглуулж хөгжүүлэх бодит шалтгаан ба тоглогчийн оруулсан цаг, мөнгө, сэтгэлийг карт болон зэвсэг дээр нь «Дархны Тамга, #007/100 Дугаар, Түүх, Мөнхийн Тангараг, 100% Залгамжлал» болгон үлдээх систем.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedScriptId('SCRIPT_05_KHURALDAI_AFFINITY_TREASURE');
                    setActiveTab('RETENTION_7_PSYCHOLOGY');
                    setStatusBanner(
                      '💻 Unity 6 C# скрипт «KhuraldaiAndAffinityTreasureManager.cs» (10 мөр кодтой томьёо ба Affinity/Inheritance) нээгдлээ!'
                    );
                  }}
                  className="px-3.5 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-xs cursor-pointer shrink-0"
                >
                  💻 Unity C# Код (10 мөр томьёо) харах →
                </button>
              </div>

              {/* ============================================================= */}
              {/* PART 1: "ИХ ХУРАЛДАЙН ТАНХИМ" (ALTAR / COLLECTION EMPOWERMENT) */}
              {/* ============================================================= */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs font-mono text-amber-400 uppercase">
                      1. &quot;Их Хуралдайн Танхим&quot; (Altar / Collection Empowerment · Үлдсэн 174 Картын Үнэ Цэнэ)
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                      6 Бүлгийн Сэнтий + Төв Зөвлөхийн Суудал · Нөөц Баатруудын {transferPctLabel} HP/ATK/DEF Үндсэн 6 Баатарт Шууд Нэмэгдэнэ
                    </h3>
                    <p className="text-xs text-slate-400">
                      Тоглогч авдраас шинэ A, S, SS карт сугалах бүртээ «Энэ миний үндсэн 6 багт орохгүй ч Их Хуралдайн Танхимд суулгаад үндсэн 6 баатрынхаа хүчийг +{transferPctLabel} өсгөчихье!» гэж баярлана.
                    </p>
                  </div>

                  {/* Hall Tier Selector (Lv.1 = 10%, Lv.2 = 15%, Lv.3 = 20%) */}
                  <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                    {([1, 2, 3] as const).map((lv) => {
                      const pct = lv === 3 ? '20%' : lv === 2 ? '15%' : '10%';
                      const active = khuraldaiHallLevel === lv;
                      return (
                        <button
                          key={lv}
                          type="button"
                          onClick={() => {
                            setKhuraldaiHallLevel(lv);
                            setStatusBanner(
                              `🏛️ Их Хуралдайн Танхимын түвшин Lv.${lv} болж, нөөц баатруудын хүч дамжуулах хувь ${pct} боллоо!`
                            );
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-amber-400 text-slate-950'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          Танхим Lv.{lv} ({pct})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Formula & Stat Transfer Summary Banner */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-7 p-4 rounded-xl bg-slate-900 border border-amber-500/30 space-y-2">
                    <div className="text-xs font-mono text-amber-300 font-bold uppercase">
                      📐 Хүч Дамжуулах Шууд Томьёо (Үндсэн 2×3 Талбарын 6 Баатарт Нэмэгдэх Хүч):
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 pt-1">
                      <div className="p-2.5 rounded-lg bg-slate-950 border border-emerald-500/30">
                        <div className="text-[10px] font-mono text-slate-400">
                          Нийт Нөөц HP: {totalReserveHp.toLocaleString()} × {transferPctLabel}
                        </div>
                        <div className="text-sm sm:text-base font-bold font-mono text-emerald-400 mt-0.5">
                          +{bonusMainSquadHp.toLocaleString()} HP
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-950 border border-amber-500/30">
                        <div className="text-[10px] font-mono text-slate-400">
                          Нийт Нөөц ATK: {totalReserveAtk.toLocaleString()} × {transferPctLabel}
                        </div>
                        <div className="text-sm sm:text-base font-bold font-mono text-amber-400 mt-0.5">
                          +{bonusMainSquadAtk.toLocaleString()} ATK
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-950 border border-sky-500/30">
                        <div className="text-[10px] font-mono text-slate-400">
                          Нийт Нөөц DEF: {totalReserveDef.toLocaleString()} × {transferPctLabel}
                        </div>
                        <div className="text-sm sm:text-base font-bold font-mono text-sky-400 mt-0.5">
                          +{bonusMainSquadDef.toLocaleString()} DEF
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Central Strategist Seat ("Зөвлөхийн Ур Чадвар": Sun Tzu / Zhuge Liang -10% Enemy DEF) */}
                  <div className="lg:col-span-5 p-4 rounded-xl bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-950 border border-purple-500/40 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-purple-300 font-bold uppercase">
                        🧠 Төв Суудал: Зөвлөхийн Ур Чадвар (Passive Aura)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-red-500/20 border border-red-500/40 font-mono text-[10px] font-bold text-red-300">
                        Дайсны DEF -{activeAdvisor.enemyDefReductionPct}%
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {KHURALDAI_STRATEGIST_ADVISORS.map((adv) => (
                        <button
                          key={adv.id}
                          type="button"
                          onClick={() => {
                            setSelectedAdvisorId(adv.id);
                            setStatusBanner(
                              `📜 Их Хуралдайн Төв Суудалд [${adv.nameMn}] заларч, «${adv.passiveAuraTitleMn}» идэвхжлээ!`
                            );
                          }}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                            selectedAdvisorId === adv.id
                              ? 'bg-purple-500 text-white font-bold'
                              : 'bg-slate-950 text-slate-300 border border-slate-800 hover:text-white'
                          }`}
                        >
                          {adv.nameMn.split(' ')[0]} {adv.nameMn.split(' ')[1]}
                        </button>
                      ))}
                    </div>

                    <div className="text-xs font-bold text-amber-200">
                      {activeAdvisor.passiveAuraTitleMn}
                    </div>
                    <p className="text-[11px] text-slate-300">
                      {activeAdvisor.passiveAuraEffectMn}
                    </p>
                  </div>
                </div>

                {/* 6 Faction Thrones Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {khuraldaiThrones.map((throne) => (
                    <div
                      key={throne.slotNumber}
                      className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="px-2 py-0.5 rounded font-mono text-[10px] font-bold"
                            style={{
                              backgroundColor: `${throne.accentHex}20`,
                              color: throne.accentHex,
                            }}
                          >
                            СЭНТИЙ #{throne.slotNumber} · {throne.factionId}
                          </span>
                          <span className="text-[10px] font-mono text-emerald-400">
                            +{transferPctLabel} Дамжуулалт
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white mt-1.5">
                          {throne.throneNameMn}
                        </h4>
                        <p className="text-[11px] text-slate-400">
                          {throne.cultureSubtitleMn}
                        </p>

                        <div className="space-y-1.5 mt-3">
                          {throne.seatedHeroes.map((h) => (
                            <div
                              key={h.heroCode}
                              className="p-2 rounded-lg bg-slate-950 border border-slate-800/90 flex items-center justify-between text-xs"
                            >
                              <div>
                                <span className="font-bold text-white">
                                  {h.nameMn}
                                </span>{' '}
                                <span className="font-mono text-[10px] text-amber-300">
                                  [{h.rarity} · {'★'.repeat(h.stars)}]
                                </span>
                              </div>
                              <div className="font-mono text-[10px] text-emerald-300">
                                ATK {h.atk.toLocaleString()} · HP{' '}
                                {(h.hp / 1000).toFixed(1)}k
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setKhuraldaiThrones((prev) =>
                            prev.map((t) =>
                              t.slotNumber === throne.slotNumber
                                ? {
                                    ...t,
                                    seatedHeroes: t.seatedHeroes.map((sh) => ({
                                      ...sh,
                                      stars: Math.min(5, sh.stars + 1),
                                      hp: Math.round(sh.hp * 1.12),
                                      atk: Math.round(sh.atk * 1.12),
                                      def: Math.round(sh.def * 1.12),
                                    })),
                                  }
                                : t
                            )
                          );
                          setStatusBanner(
                            `⬆️ «${throne.throneNameMn}»-д суусан нөөц баатруудын од ба түвшинг ахиулснаар үндсэн 6 баатрын хүч шууд өслөө!`
                          );
                        }}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-amber-500/30 text-amber-300 font-semibold text-[11px] cursor-pointer"
                      >
                        ⬆️ Сэнтийн Баатруудыг 5★ Сайжруулж Хүч Нэмэх (+12%)
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* ============================================================= */}
              {/* PART 2: "ҮНЭНЧ БАЙДЛЫН ТҮВШИН" (AFFINITY / BOND Lv.1 -> Lv.10) */}
              {/* ============================================================= */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono text-pink-400 uppercase">
                      2. &quot;Үнэнч Байдлын Түвшин&quot; (Affinity / Bond System Lv.1 → Lv.10)
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                      Хамт Тулалдах (+10) · Түүхэн Бэлэг Өгөх (Соёл Таарвал 2× Оноо) · Түүхэн Асуулт (+50) · Lv.10 «Мөнхийн Тангараг»
                    </h3>
                    <p className="text-xs text-slate-400">
                      Хүмүүс өөрөө арчилж, бэлэг өгч, түүхэн асуултад нь хариулсан баатартаа «Миний баатар» гэсэн сэтгэлзүйн өмчлөлтэй болдог.
                    </p>
                  </div>

                  {/* Hero Selector for Affinity Workbench */}
                  <div className="flex flex-wrap items-center gap-2">
                    {HERO_AFFINITY_TRIVIA_QUESTIONS.map((hq) => {
                      const bond = heroAffinityMap[hq.heroCode] || {
                        exp: 200,
                        level: 2,
                      };
                      const active = selectedAffinityHeroCode === hq.heroCode;
                      return (
                        <button
                          key={hq.heroCode}
                          type="button"
                          onClick={() => {
                            setSelectedAffinityHeroCode(hq.heroCode);
                            setSelectedTriviaOptionIdx(null);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                            active
                              ? 'bg-pink-500 text-white font-bold'
                              : 'bg-slate-900 text-slate-300 border border-slate-800 hover:text-white'
                          }`}
                        >
                          <Heart className="w-3.5 h-3.5 inline mr-1" />
                          {hq.heroNameMn} (Lv.{bond.level})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected Hero Affinity Progress, Cultural Gifts (2x Bonus) & Historical Trivia */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  {/* Left 7 Cols: Hero Bond Meter, Battle Together Button & 9 Cultural Gifts */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="p-4 rounded-xl bg-slate-900 border border-pink-500/30 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-mono text-pink-300">
                            Сонгосон Баатар · Соёл: {activeTrivia.preferredCulture}
                          </span>
                          <h4 className="text-base font-bold text-white">
                            {activeTrivia.heroNameMn} · Үнэнч Байдал:{' '}
                            <span className="text-amber-300 font-mono">
                              Lv.{currentHeroBond.level} / Lv.10
                            </span>{' '}
                            ({currentHeroBond.exp} / 2,000 EXP)
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleAddAffinityPoints(
                              selectedAffinityHeroCode,
                              10,
                              '2×3 Тулаанд хамт орж ялалт байгууллаа'
                            )
                          }
                          className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                        >
                          ⚔️ Хамт Тулалдах (+10 EXP)
                        </button>
                      </div>

                      <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-pink-500 via-amber-400 to-emerald-400 transition-all"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round((currentHeroBond.exp / 2000) * 100)
                            )}%`,
                          }}
                        />
                      </div>

                      {currentHeroBond.level >= 10 && (
                        <div className="p-2.5 rounded-lg bg-amber-500/15 border border-amber-400 text-xs text-amber-200 font-semibold">
                          🔥 Lv.10 «МӨНХИЙН ТАНГАРАГ (Soul Oath)» ИДЭВХТЭЙ: Бүх үзүүлэлт +12% · Live2D Алтан Галт Хүрээ · Тулаанд 1 удаа үхэхдээ 30% амьтай эргэн амилна!
                        </div>
                      )}
                    </div>

                    {/* 9 Cultural Gifts Grid (2x Multiplier when Culture Matches!) */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-amber-300 font-mono uppercase">
                        🎁 Түүхэн Бэлэг Өгөх (Баатрын соёлтой таарвал оноо 2 ДАХИН ИХ нэмэгдэнэ!):
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {CULTURAL_AFFINITY_GIFTS_9.map((gift) => {
                          const is2xMatch =
                            gift.preferredCulture ===
                            activeTrivia.preferredCulture;
                          const grantedExp = is2xMatch
                            ? gift.matched2xExp
                            : gift.baseExp;
                          return (
                            <div
                              key={gift.id}
                              className={`p-3 rounded-xl border flex flex-col justify-between gap-2 ${
                                is2xMatch
                                  ? 'bg-amber-500/10 border-amber-400/60'
                                  : 'bg-slate-900 border-slate-800'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1">
                                  <span className="text-lg">
                                    {gift.iconEmoji}
                                  </span>
                                  <span
                                    className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold ${
                                      is2xMatch
                                        ? 'bg-amber-400 text-slate-950'
                                        : 'bg-slate-950 text-slate-400'
                                    }`}
                                  >
                                    {is2xMatch
                                      ? `🔥 2× БОНУС (+${grantedExp})`
                                      : `+${grantedExp} EXP`}
                                  </span>
                                </div>
                                <div className="text-xs font-bold text-white mt-1">
                                  {gift.nameMn}
                                </div>
                                <div className="text-[10px] text-slate-400 mt-0.5">
                                  {gift.preferredCultureLabelMn}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  handleAddAffinityPoints(
                                    selectedAffinityHeroCode,
                                    grantedExp,
                                    is2xMatch
                                      ? `${gift.nameMn} · Соёл таарсан 2× Бонус!`
                                      : `${gift.nameMn} бэлэглэлээ`
                                  )
                                }
                                className="w-full py-1.5 px-2 rounded bg-pink-500/20 hover:bg-pink-500/30 border border-pink-400/40 text-pink-200 font-bold text-[11px] cursor-pointer"
                              >
                                Бэлэглэх (+{grantedExp} EXP)
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right 5 Cols: Historical Trivia Quiz (+50 EXP) & Lv.1->Lv.10 Milestone Table */}
                  <div className="lg:col-span-5 space-y-4">
                    {/* Historical Trivia Interactive Box */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/40 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-amber-300 font-bold uppercase">
                          ❓ 3. Түүхэн Асуултад Хариулах (Trivia)
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                          Зөв хариулт: +50 EXP
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-white">
                        {activeTrivia.heroNameMn}: {activeTrivia.questionMn}
                      </p>
                      <div className="space-y-1.5">
                        {activeTrivia.optionsMn.map((opt, idx) => {
                          const isPicked = selectedTriviaOptionIdx === idx;
                          const isCorrect = idx === activeTrivia.correctIndex;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setSelectedTriviaOptionIdx(idx);
                                if (isCorrect) {
                                  handleAddAffinityPoints(
                                    selectedAffinityHeroCode,
                                    activeTrivia.rewardExp,
                                    `Түүхэн асуултад зөв хариуллаа!`
                                  );
                                } else {
                                  setStatusBanner(
                                    '⚠️ Буруу хариулт байна. Дахин оролдоно уу!'
                                  );
                                }
                              }}
                              className={`w-full p-2 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer border ${
                                isPicked && isCorrect
                                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200 font-bold'
                                  : isPicked && !isCorrect
                                  ? 'bg-red-500/25 border-red-400 text-red-200'
                                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white'
                              }`}
                            >
                              {idx + 1}. {opt}
                            </button>
                          );
                        })}
                      </div>
                      {selectedTriviaOptionIdx === activeTrivia.correctIndex && (
                        <div className="p-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[11px] text-emerald-200">
                          ✅ {activeTrivia.historicalExplanationMn}
                        </div>
                      )}
                    </div>

                    {/* Milestone Unlock Table (Lv.2, Lv.4, Lv.6, Lv.8, Lv.10 Soul Oath) */}
                    <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                      <div className="text-xs font-mono text-pink-300 font-bold uppercase">
                        🏆 Түвшин Ахих Бүрт Нээгдэх Шагналууд (Lv.1 → Lv.10):
                      </div>
                      <div className="space-y-2">
                        {AFFINITY_MILESTONES_LV1_TO_LV10.map((ms) => {
                          const unlocked = currentHeroBond.level >= ms.level;
                          return (
                            <div
                              key={ms.level}
                              className={`p-2.5 rounded-lg border text-xs ${
                                unlocked
                                  ? ms.isSoulOathMax
                                    ? 'bg-amber-500/15 border-amber-400'
                                    : 'bg-emerald-500/10 border-emerald-500/40'
                                  : 'bg-slate-950 border-slate-800 opacity-75'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-bold text-white">
                                  {ms.titleMn}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
                                    unlocked
                                      ? 'bg-emerald-400 text-slate-950'
                                      : 'bg-slate-900 text-slate-400'
                                  }`}
                                >
                                  {unlocked ? 'НЭЭГДСЭН ✓' : `Lv.${ms.level}-д нээгдэнэ`}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-200 mt-1">
                                {ms.unlockedRewardAndBonusMn}
                              </p>
                              <div className="text-[10px] text-amber-300/90 mt-1">
                                💡 Мэдрэмж: {ms.playerPsychologicalFeelingMn}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ============================================================= */}
              {/* PART 3: КАРТ БА ЗЭВСГИЙГ "ХОВОР ЭРДЭНЭС" БОЛГОХ 7 НУУЦ АРГА   */}
              {/* ============================================================= */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-5">
                <div className="border-b border-slate-800 pb-3">
                  <span className="text-xs font-mono text-amber-400 uppercase">
                    3. Өмчлөлийн Мэдрэмж (Endowment Effect) ба Хөрөнгө Оруулалтын Уяа (Sunk Cost) · 7 Шилдэг Арга
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-white mt-0.5">
                    Тоглогчдод Карт ба Зэвсгийг «Ердөө Нэг Зураг Бус, Асар Үнэ Цэнтэй Ховор Эрдэнэс» Мэт Мэдрүүлэх Лаборатори
                  </h3>
                  <p className="text-xs text-slate-400">
                    Тоглогчийн оруулсан цаг хугацаа, мөнгө, сэтгэлийг карт болон зэвсэг дээр нь «Дархны Тамга, Өөрийн Өгсөн Нэр, #007/100 Дугаар, Түүхэн Домог, 100% Залгамжлал» болгон үүрд үлдээнэ.
                  </p>
                </div>

                {/* Interactive Lab for #1 Personalization/Maker's Mark, #2 100% Inheritance, #3 Sensory Juice & #6 Serial Number */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Interactive Box A: #1 Maker's Mark & Weapon Naming + #6 Serial #007/100 */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-amber-500/40 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-300 font-bold">
                        <Stamp className="w-3.5 h-3.5 inline mr-1" />
                        Арга #1 &amp; #6: Дархны Тамга, Зэвсгийн Нэр &amp; Дугаар
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-mono text-[10px] font-bold">
                        Дугаар {mintedSerialNumber}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">
                          Тоглогчийн Нэр (Дархны Тамга дээр сийлэгдэнэ):
                        </label>
                        <input
                          type="text"
                          value={customOwnerName}
                          onChange={(e) => setCustomOwnerName(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] text-slate-400 block mb-1">
                          SS Зэвсэгт Өөрөө Нэр Өгөх (1 удаагийн эрх):
                        </label>
                        <input
                          type="text"
                          value={customWeaponName}
                          onChange={(e) => setCustomWeaponName(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-amber-500/50 text-amber-300 font-bold text-xs"
                        />
                      </div>
                    </div>

                    {/* Engraved Artifact Card Preview */}
                    <div className="p-3 rounded-lg bg-gradient-to-br from-amber-950/60 via-slate-950 to-slate-950 border border-amber-400/60 space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-amber-300">
                        <span>🗡️ [SS ЗЭВСЭГ +15 REFINE]</span>
                        <span>Цуврал: {mintedSerialNumber}</span>
                      </div>
                      <div className="text-sm font-bold text-white">
                        «{customWeaponName}»
                      </div>
                      <div className="text-[11px] font-mono text-emerald-300">
                        📜 Эзэмшигч: [{customOwnerName}] · 2026.11.18-нд Сэргээв
                      </div>
                      <div className="text-[10px] text-slate-300 italic pt-1 border-t border-slate-800">
                        «1206 онд Онон мөрний эхэнд босгосон Их Монгол Улсын дайны догшин олдвор. Зөвхөн хамгийн хүчирхэг жанжинд хүчээ өгнө.»
                      </div>
                    </div>
                  </div>

                  {/* Interactive Box B: #2 Zero-Waste 100% Gear & Star Inheritance */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-emerald-500/40 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-emerald-300 font-bold">
                          <ArrowRightLeft className="w-3.5 h-3.5 inline mr-1" />
                          Арга #2: 100% Залгамжлал (Zero-Waste)
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px]">
                          0% Хорогдол
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        Хуучин S зэвсгээ +{oldGearRefineLv} болгосон байсан ч шинэ SS зэвсэг олоход бүх ирлэлтийг 100% үнэгүй шилжүүлнэ.
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                          <div className="text-[10px] font-mono text-slate-400">
                            Хуучин S Зэвсэг:
                          </div>
                          <div className="text-xs font-bold text-white mt-0.5">
                            Хүрэл Илд +{oldGearRefineLv}
                          </div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-slate-950 border border-amber-400/50">
                          <div className="text-[10px] font-mono text-amber-300">
                            Шинэ SS Зэвсэг:
                          </div>
                          <div className="text-xs font-bold text-amber-300 mt-0.5">
                            {customWeaponName} +{newSsGearRefineLv}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (oldGearRefineLv > 0) {
                            setNewSsGearRefineLv(oldGearRefineLv);
                            setOldGearRefineLv(0);
                            setStatusBanner(
                              `♻️ 100% Залгамжлал Амжилттай: Хуучин S зэвсгийн +${oldGearRefineLv} ирлэлт шинэ SS «${customWeaponName}» руу 100% алдагдалгүй шилжлээ!`
                            );
                          } else {
                            setOldGearRefineLv(12);
                            setNewSsGearRefineLv(0);
                          }
                        }}
                        className="w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                      >
                        {oldGearRefineLv > 0
                          ? `♻️ +${oldGearRefineLv} Ирлэлтийг 100% Шинэ SS Зэвсэг рүү Шилжүүлэх`
                          : '🔄 Туршилтыг Буцааж Дахин Шилжүүлэх'}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Box C: #3 Sensory Juice (Live2D Breathing, Heavy Metal Clank & Haptic) */}
                  <div className="p-4 rounded-xl bg-slate-900 border border-purple-500/40 space-y-3 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-purple-300 font-bold">
                          <Volume2 className="w-3.5 h-3.5 inline mr-1" />
                          Арга #3: Мэдрэхүйн Таашаал (Juice &amp; Haptic)
                        </span>
                        <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-200 font-mono text-[10px]">
                          Live2D + SFX
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">
                        D/C/B карт хөдөлгөөнгүй байхад S/SS карт дээр баатар амьсгалж, нөмрөг нь салхинд хийсэж, сэлэм харших металл дуу + чичиргээ мэдрэгдэнэ.
                      </p>

                      <div
                        className={`p-3 rounded-lg border transition-all ${
                          sensoryJuicePulse
                            ? 'bg-amber-500/20 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.5)] scale-[1.01]'
                            : 'bg-slate-950 border-slate-800'
                        }`}
                      >
                        <div className="text-xs font-bold text-amber-300">
                          ✨ SS Чингис Хаан · Live2D Амьд Карт
                        </div>
                        <div className="text-[11px] text-slate-300 mt-1">
                          • Амьсгалах хөдөлгөөн &amp; нүдний харц · Нөмрөг салхинд хийсэх · Сэлэмний оч + 📳 Haptic Чичиргээ
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSensoryJuicePulse(true);
                        if (
                          typeof navigator !== 'undefined' &&
                          'vibrate' in navigator
                        ) {
                          navigator.vibrate([40, 30, 60]);
                        }
                        setStatusBanner(
                          '🔊 [Хүнд Ган Сэлэм Харших Дуу] + 📳 [Утасны Зөөлөн Чичиргээ] + ✨ [Live2D Салхи ба Галт Оч] идэвхжлээ!'
                        );
                        setTimeout(() => setSensoryJuicePulse(false), 1200);
                      }}
                      className="w-full py-2 px-3 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-bold text-xs cursor-pointer"
                    >
                      🔊 Хүнд Металл Дуу + Чичиргээ + Live2D Оч Турших
                    </button>
                  </div>
                </div>

                {/* All 7 Psychological Endowment & Sunk Cost Treasure Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                  {TREASURE_ENDOWMENT_7_SECRETS.map((sec) => (
                    <div
                      key={sec.id}
                      className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-[10px] font-bold">
                            ЭРДЭНЭСИЙН АРГА #{sec.number}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            {sec.titleEn}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-white">
                          {sec.titleMn}
                        </h4>
                        <p className="text-[11px] text-amber-200/90">
                          🧠 {sec.psychologyPrincipleMn}
                        </p>
                        <ul className="space-y-1 text-[11px] text-slate-300">
                          {sec.mechanicDetailsMn.map((d) => (
                            <li key={d}>• {d}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-1.5 pt-2 border-t border-slate-800">
                        <div className="p-2 rounded bg-slate-950 border border-slate-800 font-mono text-[10px] text-emerald-300">
                          {sec.examplePreviewMn}
                        </div>
                        <div className="text-[10px] text-amber-300">
                          💰 Орлогын нөлөө: {sec.monetizationImpactMn}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}
    </section>
  );
};
