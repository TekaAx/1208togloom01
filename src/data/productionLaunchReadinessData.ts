export type LaunchReadinessTabId =
  | 'ONBOARDING_5_MIN'
  | 'ANTI_CHEAT_SECURITY'
  | 'LOCALIZATION_MN_EN'
  | 'MOBILE_OPTIMIZATION_SAFE_AREA'
  | 'LEGAL_STORE_AUTH_GACHA'
  | 'PRE_REGISTRATION_MARKETING';

export interface GuidedTutorialStepSpec {
  stepNumber: 1 | 2 | 3 | 4 | 5;
  timeRangeLabel: string;
  titleMn: string;
  titleEn: string;
  fingerTargetZoneMn: string;
  spotlightTargetId: 'PLACE_CHINGGIS' | 'COMBO_3RD_STRIKE' | 'TAP_BLACK_SULD' | 'OPEN_FIRST_FREE_CHEST' | 'CLAIM_DAY2_7_PREVIEW';
  instructionBubbleMn: string;
  instructionBubbleEn: string;
  whyItPreventsChurnMn: string;
  rewardGrantedMn: string;
  expectedCompletionRatePct: number;
}

export const GUIDED_5_STEP_TUTORIAL_FLOW: GuidedTutorialStepSpec[] = [
  {
    stepNumber: 1,
    timeRangeLabel: '0:00 – 0:45',
    titleMn: 'Алхам 1: Чингис Хааныг 2×3 Талбарт Тавих',
    titleEn: 'Step 1: Deploy Chinggis Khaan onto the 2x3 Grid',
    fingerTargetZoneMn: '2×3 Талбарын Хойд Голын Нүд («Хааны Орд» · Rage ×2)',
    spotlightTargetId: 'PLACE_CHINGGIS',
    instructionBubbleMn:
      '👆 Гэрэлтсэн нүд рүү Чингис Хааны картыг чирж тавина уу! Энэ нүдэнд тавьсан баатрын Уур хилэн (Rage) 2 дахин хурдан дүүрнэ!',
    instructionBubbleEn:
      '👆 Drag Chinggis Khaan to the glowing Imperial Throne tile! Heroes placed here gain Rage 2x faster!',
    whyItPreventsChurnMn:
      'Тоглогч эхний 15 секундэд унших урт текстгүйгээр 2×3 байрлал болон нүдний урамшууллыг (Tile Buff) гараараа хийж ойлгоно.',
    rewardGrantedMn: '+100 Алт & Тулаан Эхлэх Эрх',
    expectedCompletionRatePct: 98.5,
  },
  {
    stepNumber: 2,
    timeRangeLabel: '0:45 – 1:45',
    titleMn: 'Алхам 2: 3 Дахь Төгсгөгч Цохилт (1 ➡️ 2 ➡️ 3 Комбо)',
    titleEn: 'Step 2: Execute the 3rd Finisher Strike Combo',
    fingerTargetZoneMn: 'Цохилтын Дараалал #3 · Чингис Хааны «Тэнгэрийн Ташуур»',
    spotlightTargetId: 'COMBO_3RD_STRIKE',
    instructionBubbleMn:
      '👆 1-рт Сүн Цзы дайсны хамгаалалтыг эвдлээ (DEF -30%), 2-рт Зэв цусыг нь багасгалаа. Одоо 3 дахь Төгсгөгч Цохилтыг дарж дайсныг арчина уу!',
    instructionBubbleEn:
      '👆 Sun Tzu broke enemy DEF (-30%) and Jebe whittled their HP. Now tap Strike #3 to unleash Chinggis Khaan’s AoE Finisher!',
    whyItPreventsChurnMn:
      'Тоглогчид "Цохилтын дарааллыг (1-6) зөв тохируулбал ямар хүчтэй комбо ордог вэ" гэдгийг нүдээрээ харж сэтгэл ханамж (Dopamine hit) авна.',
    rewardGrantedMn: 'Сүлдний Энерги 100% Дүүрнэ',
    expectedCompletionRatePct: 96.2,
  },
  {
    stepNumber: 3,
    timeRangeLabel: '1:45 – 2:45',
    titleMn: 'Алхам 3: Баруун Доод Булангийн «Есөн Хөлт Хар Сүлд» Дарах',
    titleEn: 'Step 3: Summon the Nine-Footed Black War Banner (100% Gauge)',
    fingerTargetZoneMn: 'Дэлгэцийн Баруун Доод Булан · ⚡ «Есөн Хөлт Хар Сүлд» Товч',
    spotlightTargetId: 'TAP_BLACK_SULD',
    instructionBubbleMn:
      '👆 Сүлдний улаан зураас 100% дүүрлээ! Баруун доод булангийн гэрэлтэж буй «Есөн Хөлт Хар Сүлд» товчийг дарж тэнгэрийн аянга буулгаарай!',
    instructionBubbleEn:
      '👆 Sacred Banner Gauge is at 100%! Tap the glowing Nine-Footed Black Banner button at the bottom-right to call Eternal Tengri’s Lightning!',
    whyItPreventsChurnMn:
      'Дэлгэц дүүрэн сүртэй 2D Cutscene гарч дайсны бүх картыг нэг цохилтоор бут ниргэх мөч нь тоглогчийг тоглоомд дурлуулдаг хамгийн гол "Wow Moment" болно.',
    rewardGrantedMn: 'Эхний Тулааны Ялалт + 1× Баатарлаг Алтан Авдар',
    expectedCompletionRatePct: 95.0,
  },
  {
    stepNumber: 4,
    timeRangeLabel: '2:45 – 3:45',
    titleMn: 'Алхам 4: Анхны Үнэгүй Алтан Авдраа Нээх (Баталгаат S Баатар)',
    titleEn: 'Step 4: Open Your First Free Golden Chest (Guaranteed S-Rank Hero)',
    fingerTargetZoneMn: 'Авдар Нээх Дэлгэц · 🟡 «Баатарлаг Алтан Авдар (Үнэгүй 1×)»',
    spotlightTargetId: 'OPEN_FIRST_FREE_CHEST',
    instructionBubbleMn:
      '👆 Дэлгэцийн голд гэрэлтэж буй Алтан Авдар дээр дарж анхны үнэгүй сугалаагаа хийнэ үү! (Эхний авдраас S зэрэглэлийн Сүбээдэй баатар 100% унана!)',
    instructionBubbleEn:
      '👆 Tap the glowing Golden Chest to open your first free summon! (Guaranteed S-Rank Subutai on your first tutorial pull!)',
    whyItPreventsChurnMn:
      'Тоглогч эхний 3 минутад хүчирхэг S зэрэглэлийн баатартай болсноор "Эзэмшлийн сэтгэлзүй" (Endowment Effect) үүсэж тоглоомыг устгах магадлал 3 дахин буурна.',
    rewardGrantedMn: 'S Зэрэглэлийн «Сүбээдэй Баатар» + 300 💎 Gem',
    expectedCompletionRatePct: 94.1,
  },
  {
    stepNumber: 5,
    timeRangeLabel: '3:45 – 5:00',
    titleMn: 'Алхам 5: Баатраа Lv.10 Болгож, Маргаашийн Шагналаа Харах',
    titleEn: 'Step 5: Upgrade Hero to Lv.10 & Preview 7-Day Login Rewards',
    fingerTargetZoneMn: 'Баатар Хөгжүүлэх Товч + «7 Хоногийн Нэвтрэх Хуанли»',
    spotlightTargetId: 'CLAIM_DAY2_7_PREVIEW',
    instructionBubbleMn:
      '👆 Сүбээдэйг Lv.10 болгож хүчийг нь өсгөлөө! Маргааш (Өдөр 2) нэвтрэхэд S зэрэглэлийн Хүлэг Боорчи, 7 дахь өдөр SS Чингис Хааны 50 хэлтэрхий үнэгүй авна!',
    instructionBubbleEn:
      '👆 Subutai is now Lv.10! Log in tomorrow (Day 2) for free S-Rank Bo’orchu, and Day 7 for 50 SS Chinggis Khaan shards!',
    whyItPreventsChurnMn:
      'Эхний 5 минутын төгсгөлд маргаашийн бэлгийг нь нүдэнд нь харуулснаар Day-1 Retention (маргааш буцаж орох хувь) 45%+ хүрдэг.',
    rewardGrantedMn: 'Хөтөч Дууссаны Бэлэг: +500 💎 Gem & Авто Тулаан (×2 Хурд) Нээгдэнэ',
    expectedCompletionRatePct: 92.4,
  },
];

export interface AntiCheatLayerSpec {
  id: string;
  layerBadgeMn: string;
  threatBlockedMn: string;
  wrongApproachMn: string;
  correctArchitectureMn: string;
  technicalMechanismEn: string;
}

export const ANTI_CHEAT_SECURITY_LAYERS: AntiCheatLayerSpec[] = [
  {
    id: 'AC_01_NO_PLAYERPREFS',
    layerBadgeMn: '1. PlayerPrefs Хориг & Cloud Save',
    threatBlockedMn: 'Lucky Patcher, Root File Explorer, XML/JSON Save Засварлагч',
    wrongApproachMn:
      'PlayerPrefs.SetInt("GemCount", 5000) эсвэл утасны локал JSON файлд мөнгө, картын тоог хадгалах.',
    correctArchitectureMn:
      'Тоглогчийн Gem, Алт, Авдрын Түлхүүр, 180 баатрын хэлтэрхийг зөвхөн PlayFab Server UserReadOnlyData / VirtualCurrency дээр хадгална. Утасны PlayerPrefs-д зөвхөн Дууны түвшин (Volume), Хэлний сонголт (Language) хадгална.',
    technicalMechanismEn: 'PlayFab VirtualCurrency (GM / GD) + UserReadOnlyData (Server-Only Write)',
  },
  {
    id: 'AC_02_OBSCURED_INT_RAM',
    layerBadgeMn: '2. Санах Ой Нуух (ObscuredInt / XOR)',
    threatBlockedMn: 'GameGuardian, Cheat Engine, Memory Scanner',
    wrongApproachMn:
      'Тулааны үеийн баатрын HP, ATK, Сүлдний Энергийг энгийн public int hp = 5000; хувьсагчаар RAM-д ил байлгах.',
    correctArchitectureMn:
      'Санах ойд утга хадгалахдаа санамсаргүй XOR түлхүүрээр (hiddenValue = realValue ^ cryptoKey) шифрлэж, хажууд нь хуурамч өгөөш (fakeValue) хувьсагч байрлуулна. GameGuardian хуурамч утгыг өөрчилмөгц тоглоом шууд барьж тулааныг хүчингүй болгоно.',
    technicalMechanismEn: 'ObscuredInt Struct with Dynamic XOR Key + Honeypot Fake Value Detector',
  },
  {
    id: 'AC_03_CLOUDSCRIPT_GACHA',
    layerBadgeMn: '3. PlayFab CloudScript Гача & Pity',
    threatBlockedMn: 'Пакет барих (MITM Proxy), Сугалааны хувь өөрчлөх, Pity тоолуур хуурах',
    wrongApproachMn:
      'Утсан дээр Random.Range(0, 100) ажиллуулж SS баатар унагаад сервер лүү "Би Чингис Хаан сугаллаа" гэж илгээх.',
    correctArchitectureMn:
      'Утас зөвхөн "OpenChest(chestId: IMPERIAL_SEAL)" хүсэлт илгээнэ. PlayFab CloudScript сервер дээрээ тоглогчийн Gem-ийг шалгаж хасаад, серверийн RNG болон Pity тоолуураар баатрыг тодруулж буцаана.',
    technicalMechanismEn: 'PlayFab ExecuteCloudScript("OpenChestServerAuthoritative")',
  },
  {
    id: 'AC_04_QPAY_WEBHOOK_SIGNATURE',
    layerBadgeMn: '4. QPay & Store Баримт Баталгаажуулалт',
    threatBlockedMn: 'Хуурамч төлбөрийн баримт (Fake IAP Receipt / Lucky Patcher Billing Hack)',
    wrongApproachMn:
      'Утсан дээр төлбөр амжилттай болсон цонх гармагц шууд Gem нэмэх.',
    correctArchitectureMn:
      'QPay-ийн Callback Webhook-ийг зөвхөн сервер дээр HMAC гарын үсгээр шалгаж, Google Play / Apple баримтыг PlayFab ValidateGooglePlayPurchase / ValidateIOSReceipt функцээр шалгасны дараа л Gem олгоно.',
    technicalMechanismEn: 'Server-to-Server QPay Webhook + PlayFab Receipt Validation API',
  },
];

export interface LocalizationEntrySpec {
  key: string;
  category: 'HERO_CARD' | 'BATTLE_2X3' | 'GACHA_ECONOMY' | 'TUTORIAL_UI';
  mnText: string;
  enText: string;
  contextNoteMn: string;
}

export const LOCALIZATION_STRING_TABLE_MN_EN: LocalizationEntrySpec[] = [
  {
    key: 'KEY_GAME_TITLE',
    category: 'TUTORIAL_UI',
    mnText: 'ТҮҮХЭН БАЙЛДАН ДАГУУЛАГЧИД',
    enText: 'HISTORICAL CONQUERORS',
    contextNoteMn: 'Тоглоомын үндсэн лого ба гарчиг',
  },
  {
    key: 'KEY_HERO_HC001_NAME',
    category: 'HERO_CARD',
    mnText: 'Чингис Хаан',
    enText: 'Chinggis Khaan',
    contextNoteMn: 'SS Зэрэглэлийн баатар #001 нэр',
  },
  {
    key: 'KEY_HERO_HC001_TITLE',
    category: 'HERO_CARD',
    mnText: 'Их Монгол Улсын Эзэн Хаан',
    enText: 'Supreme Emperor of the Great Mongol Empire',
    contextNoteMn: 'Картын нэрний доорх цол гуншин',
  },
  {
    key: 'KEY_HERO_HC001_SKILL',
    category: 'HERO_CARD',
    mnText: 'Мөнх Тэнгэрийн Ташуур: Дайсны бүх 6 картад 240% цохилт хийж, багийн довтолгоог +25% өсгөнө.',
    enText: 'Scourge of Eternal Tengri: Deals 240% AoE damage to all 6 enemies and boosts ally ATK by +25%.',
    contextNoteMn: 'Ур чадварын тайлбар (2 мөрөнд багтах)',
  },
  {
    key: 'KEY_BATTLE_TERRAIN_STEPPE',
    category: 'BATTLE_2X3',
    mnText: 'Газар орон: Монголын Өргөн Тал (Морьт цэрэг +25% Хүчтэй)',
    enText: 'Battlefield: Mongolian Wide Steppe (Cavalry & Nomads +25% Power)',
    contextNoteMn: 'Тулаан эхлэхэд дээд талд гарах газар орны мэдэгдэл',
  },
  {
    key: 'KEY_BATTLE_SULD_BLACK',
    category: 'BATTLE_2X3',
    mnText: 'Есөн Хөлт Хар Сүлд · Хөх Тэнгэрийн Аянга',
    enText: 'Nine-Footed Black War Banner · Lightning of Eternal Tengri',
    contextNoteMn: '7 дахь нууц зэвсгийн дуудлагын гарчиг',
  },
  {
    key: 'KEY_BATTLE_TACTICAL_SWAP',
    category: 'BATTLE_2X3',
    mnText: 'Босоо Сэлгээ (Урд ↔ Хойд • -1 Тасалбар, -50% Энерги)',
    enText: 'Vertical Tactical Swap (Front ↔ Back • -1 Ticket, -50% Gauge)',
    contextNoteMn: 'Сэлгээ хийх товчны тайлбар',
  },
  {
    key: 'KEY_CHEST_05_IMPERIAL_SEAL',
    category: 'GACHA_ECONOMY',
    mnText: 'Хааны Тамгатай Авдар (100 дахь сугалаанд SS Баатар Баталгаатай)',
    enText: 'Imperial Seal Chest (Guaranteed SS-Rank Hero at 100 Pulls)',
    contextNoteMn: '5-р зэрэглэлийн авдрын гарчиг',
  },
  {
    key: 'KEY_GACHA_DROP_RATE_BTN',
    category: 'GACHA_ECONOMY',
    mnText: 'ⓘ Унах Магадлал: SS 1.5% • S 4.5% • A 20% • B 34% • C 40%',
    enText: 'ⓘ Drop Probabilities: SS 1.5% • S 4.5% • A 20% • B 34% • C 40%',
    contextNoteMn: 'Apple / Google Store-ийн шаардлагатай ил магадлалын мөр',
  },
  {
    key: 'KEY_TUTORIAL_STEP_1_BUBBLE',
    category: 'TUTORIAL_UI',
    mnText: '👆 Гэрэлтсэн «Хааны Орд» нүд рүү Чингис Хааныг чирж тавина уу!',
    enText: '👆 Drag Chinggis Khaan onto the glowing Imperial Throne tile!',
    contextNoteMn: 'Эхний 5 минутын хөтчийн 1-р алхам',
  },
];

export interface AddressablesBundleTierSpec {
  tierCode: string;
  nameMn: string;
  downloadTimingMn: string;
  contentIncludedMn: string;
  uncompressedSizeMb: number;
  compressedSizeMb: number;
  compressionFormat: string;
}

export const ADDRESSABLES_SIZE_OPTIMIZATION_TIERS: AddressablesBundleTierSpec[] = [
  {
    tierCode: 'TIER_0_BASE_APK',
    nameMn: '1. Анхны Суулгах Багц (Play Store / App Store Base APK/AAB)',
    downloadTimingMn: 'Дэлгүүрээс анх татахад (~118 MB)',
    contentIncludedMn:
      'Тоглоомын үндсэн код, 5 минутын хөтөч, эхний 20 баатрын зураг, 2 үндсэн тулааны талбар, Хар ба Цагаан Сүлд, үндсэн UI.',
    uncompressedSizeMb: 480,
    compressedSizeMb: 118,
    compressionFormat: 'ASTC 6x6 (Зураг) + Vorbis 96kbps (Дуу) + IL2CPP Strip',
  },
  {
    tierCode: 'TIER_1_SILENT_BG',
    nameMn: '2. Түлхүүр Бүлгүүдийн Багц (Unity Addressables · Чимээгүй Таталт)',
    downloadTimingMn: 'Тоглогч Бүлэг 1–2 тоглож байхад ар талд автоматаар (~145 MB)',
    contentIncludedMn:
      'Дараагийн 80 баатрын уран зураг (Хүрээ + Дүр), 5 тулааны талбар, үлдсэн 4 Домогт Сүлдний Cutscene зураг.',
    uncompressedSizeMb: 690,
    compressedSizeMb: 145,
    compressionFormat: 'Addressables LZ4HC Chunk-Based AssetBundles (CDN)',
  },
  {
    tierCode: 'TIER_2_ENDGAME_CLAN',
    nameMn: '3. Клан Дайн & Төгсгөлийн 80 Баатрын Багц (On-Demand Addressables)',
    downloadTimingMn: 'Тоглогч Lv.15 хүрч Клан Дайн нээгдэх үед (~125 MB)',
    contentIncludedMn:
      'Үлдсэн 80 баатар (нийт 180 баатар бүрэн болно), Клан дайны өргөтгөсөн 5 хотын талбар (#7–#12), Боссын тусгай дуу авиа.',
    uncompressedSizeMb: 610,
    compressedSizeMb: 125,
    compressionFormat: 'Addressables Remote Catalog + Local Cache Hash Check',
  },
];

export interface PreRegMilestoneSpec {
  targetCount: number;
  titleMn: string;
  rewardsMn: string;
  keyHighlightMn: string;
  badgeColorHex: string;
}

export const PRE_REGISTRATION_MILESTONES: PreRegMilestoneSpec[] = [
  {
    targetCount: 1000,
    titleMn: 'Шат 1: 1,000 Урьдчилсан Бүртгэл',
    rewardsMn: '50,000 Алт + 5× Энгийн Модон Авдрын Түлхүүр',
    keyHighlightMn: 'Эхний 6 баатраа шууд Lv.10 болгох гарааны алт',
    badgeColorHex: '#94a3b8',
  },
  {
    targetCount: 3000,
    titleMn: 'Шат 2: 3,000 Урьдчилсан Бүртгэл',
    rewardsMn: '300 💎 Gem + 3× Цэргийн Төмөр Авдрын Түлхүүр',
    keyHighlightMn: 'Баталгаат A/B зэрэглэлийн жанжид ба тоноглол',
    badgeColorHex: '#38bdf8',
  },
  {
    targetCount: 5000,
    titleMn: 'Шат 3: 5,000 Урьдчилсан Бүртгэл',
    rewardsMn: '500 💎 Gem + «Хархорум Анхдагч» Алтан Хүрээ (Limited Frame)',
    keyHighlightMn: 'Дахин хэзээ ч олгогдохгүй Анхдагч тоглогчийн сошиал флекс хүрээ',
    badgeColorHex: '#a855f7',
  },
  {
    targetCount: 10000,
    titleMn: 'Шат 4: 10,000 Урьдчилсан Бүртгэл (ГОЛ ШАГНАЛ!)',
    rewardsMn: '👑 Чингис Хааны 70 Хэлтэрхий + 1,000 💎 Gem + 1× Баатарлаг Алтан Авдар',
    keyHighlightMn: 'Эхний өдөр л SS Чингис Хааныг дуудаж, од ахиулах түүхэн бэлэг!',
    badgeColorHex: '#facc15',
  },
];

export interface ViralMarketingCampaignWeekSpec {
  weekLabel: string;
  channelMn: string;
  hookHeadlineMn: string;
  videoConceptMn: string;
  ctaTextMn: string;
}

export const VIRAL_PRE_LAUNCH_CAMPAIGN_PLAN: ViralMarketingCampaignWeekSpec[] = [
  {
    weekLabel: 'Нээлтээс 21 Хоногийн Өмнө (Долоо Хоног 1)',
    channelMn: 'TikTok & Facebook Reels (15 секундийн босоо бичлэг)',
    hookHeadlineMn: '«Монголчуудын хийсэн Дэлхийн 180 Түүхэн Баатартай 6v6 Картын Тоглоом!»',
    videoConceptMn:
      'Чингис Хаан (15% HP) урд эгнээнд унах гэж байтал тоглогч Босоо Сэлгээ хийж Боорчиор халхлаад, баруун доод булангийн «Есөн Хөлт Хар Сүлд»-ийг дарж дайсны Ромын Легионыг аянгаар бут ниргэж буй 9:16 геймплей бичлэг.',
    ctaTextMn: 'Линк дээр дарж урьдчилж бүртгүүлээд Чингис Хааны 70 хэлтэрхий + 1,000 Gem аваарай!',
  },
  {
    weekLabel: 'Нээлтээс 14 Хоногийн Өмнө (Долоо Хоног 2)',
    channelMn: 'Facebook Gaming Group & YouTube Shorts',
    hookHeadlineMn: '«Чингис Хаан vs Юлий Цезарь vs Ода Нобунага · Хэн нь 2×3 Талбарт Ялах вэ?»',
    videoConceptMn:
      '12 Амьд Тулааны Талбар (Монголын Өргөн Тал, Ромын Колизей, Цагаан Хэрэм) болон 19 соёл иргэншлийн үндэсний хээтэй картуудыг харьцуулж, комментуудаар "Та аль бүлгийг сонгох вэ?" санал асуулга явуулах.',
    ctaTextMn: '5,000 бүртгэл хүрэхэд бүх хүнд «Хархорум Анхдагч» Алтан Хүрээ бэлэглэнэ!',
  },
  {
    weekLabel: 'Нээлтээс 3 Хоногийн Өмнө (Долоо Хоног 3)',
    channelMn: 'Тоглоомын Стримерүүд & Бүртгүүлсэн Тоглогчдын SMS / Email',
    hookHeadlineMn: '«10,000 Бүртгэл Дүүрлээ! Эхний Өдөр Нэвтэрч Чингис Хаанаа Аваарай!»',
    videoConceptMn:
      'Хааны Тамгатай Авдар нээгдэж SS Чингис Хааны Алтан Луу ороосон карт унаж буй сэтгэл хөдөлгөм бичлэг + Клан байгуулж «Хархорум Хотыг» эзлэх уриалга.',
    ctaTextMn: 'Нээлтийн эхний 48 цагийн дотор нэвтэрч 70 хэлтэрхий + 1,000 Gem шуудангаасаа аваарай!',
  },
];
