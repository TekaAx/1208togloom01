import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Globe,
  Hand,
   HardDrive,
  KeyRound,
  Lock,
  Megaphone,
  Play,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import {
  ADDRESSABLES_SIZE_OPTIMIZATION_TIERS,
  ANTI_CHEAT_SECURITY_LAYERS,
  GUIDED_5_STEP_TUTORIAL_FLOW,
  LOCALIZATION_STRING_TABLE_MN_EN,
  LaunchReadinessTabId,
  PRE_REGISTRATION_MILESTONES,
  VIRAL_PRE_LAUNCH_CAMPAIGN_PLAN,
} from '../data/productionLaunchReadinessData';

export const ProductionLaunchAndStoreReadinessStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LaunchReadinessTabId>('ONBOARDING_5_MIN');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // ===========================================================================
  // TAB 1 STATE: 5-MINUTE GUIDED FINGER TUTORIAL SIMULATOR
  // ===========================================================================
  const [tutorialStep, setTutorialStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [tutorialCompletedSteps, setTutorialCompletedSteps] = useState<number[]>([]);
  const [tutorialLogMn, setTutorialLogMn] = useState<string>(
    '👆 [Алхам 1 Эхэллээ]: Дэлгэц харанхуйлж зөвхөн 2×3 талбарын «Хааны Орд» нүд гэрэлтлээ. Гэрэлтсэн товч дээр дарж Чингис Хааныг талбарт тавина уу!'
  );

  const activeTutorialSpec = useMemo(
    () =>
      GUIDED_5_STEP_TUTORIAL_FLOW.find((s) => s.stepNumber === tutorialStep) ||
      GUIDED_5_STEP_TUTORIAL_FLOW[0],
    [tutorialStep]
  );

  const handleCompleteCurrentTutorialStep = () => {
    if (!tutorialCompletedSteps.includes(tutorialStep)) {
      setTutorialCompletedSteps((prev) => [...prev, tutorialStep]);
    }
    if (tutorialStep < 5) {
      const nextStep = (tutorialStep + 1) as 1 | 2 | 3 | 4 | 5;
      setTutorialStep(nextStep);
      const nextSpec = GUIDED_5_STEP_TUTORIAL_FLOW[nextStep - 1];
      setTutorialLogMn(
        `✅ [Алхам ${tutorialStep} Амжилттай! Шагнал: ${activeTutorialSpec.rewardGrantedMn}] ➡️ Одоо ${nextSpec.titleMn}: ${nextSpec.instructionBubbleMn}`
      );
    } else {
      setTutorialLogMn(
        '🎉 [Эхний 5 Минутын Хөтөч 100% Дууслаа!]: Тоглогч Чингис Хааныг тавьж, 3 дахь комбо цохилт хийж, Есөн Хөлт Хар Сүлдийг дуудаж, анхны үнэгүй Алтан Авдраас S Сүбээдэйг аваад +500 💎 Gem урамшуулалтайгаар үндсэн тоглоом руу орлоо!'
      );
    }
  };

  const handleResetTutorial = () => {
    setTutorialStep(1);
    setTutorialCompletedSteps([]);
    setTutorialLogMn(
      '👆 [Алхам 1 Эхэллээ]: Дэлгэц харанхуйлж зөвхөн 2×3 талбарын «Хааны Орд» нүд гэрэлтлээ. Гэрэлтсэн товч дээр дарж Чингис Хааныг талбарт тавина уу!'
    );
  };

  // ===========================================================================
  // TAB 2 STATE: ANTI-CHEAT & PLAYFAB SECURITY LAB SIMULATOR
  // ===========================================================================
  const [realServerGems, setRealServerGems] = useState<number>(1500);
  const [xorCryptoKey, setXorCryptoKey] = useState<number>(482917);
  const [antiCheatAlertLog, setAntiCheatAlertLog] = useState<{
    status: 'SAFE' | 'HACK_BLOCKED';
    titleMn: string;
    detailMn: string;
  }>({
    status: 'SAFE',
    titleMn: '🛡️ Хамгаалалт Хэвийн: PlayFab CloudScript + ObscuredInt Идэвхтэй',
    detailMn:
      'Тоглогчийн 1,500 Gem сервер дээр хадгалагдаж, утасны RAM дотор XOR түлхүүрээр шифрлэгдсэн байна. Доорх хакердах оролдлогууд дээр дарж хамгаалалтыг шалгана уу.',
  });

  const handleSimulateHackerAttack = (
    attackType: 'GAME_GUARDIAN_RAM' | 'LUCKY_PATCHER_PREFS' | 'FAKE_CLIENT_GACHA'
  ) => {
    if (attackType === 'GAME_GUARDIAN_RAM') {
      setXorCryptoKey(Math.floor(100000 + Math.random() * 899999));
      setAntiCheatAlertLog({
        status: 'HACK_BLOCKED',
        titleMn: '🚨 [GameGuardian Илэрлээ · ObscuredInt Honeypot Trap!]',
        detailMn:
          'Хакер RAM дахь хуурамч өгөөш (fakeValue = 1500)-ийг 999,999 болгож өөрчиллөө! Гэвч ObscuredInt доторх жинхэнэ шифрлэгдсэн утга (hiddenValue ^ cryptoKey = 1500) таараагүй тул хууран мэхлэлтийг шууд барьж, жинхэнэ 1,500 Gem-ийг хэвээр үлдээлээ!',
      });
    } else if (attackType === 'LUCKY_PATCHER_PREFS') {
      setAntiCheatAlertLog({
        status: 'HACK_BLOCKED',
        titleMn: '🚨 [Lucky Patcher / PlayerPrefs Хак Амжилтгүй Боллоо!]',
        detailMn:
          'Хакер утасны PlayerPrefs XML файл руу "Gems = 999999" гэж бичлээ. Гэвч тоглоом PlayerPrefs-ээс мөнгө уншдаггүй (зөвхөн Дуу ба Хэлний тохиргоо уншдаг), бүх валютыг PlayFab GetUserInventory API-аар серверээс татдаг тул хак ямар ч нөлөө үзүүлсэнгүй!',
      });
    } else {
      setAntiCheatAlertLog({
        status: 'HACK_BLOCKED',
        titleMn: '🚨 [Хуурамч Гача Пакет Сервер Дээр Татгалзагдлаа!]',
        detailMn:
          'Хакер утсан дээрээ "SS Чингис Хаан унасан" гэсэн хуурамч хүсэлт илгээхийг оролдлоо. Гэвч PlayFab-д Client-side Item Grant бүрэн хаалттай бөгөөд зөвхөн серверийн ExecuteCloudScript("OpenChestServerAuthoritative") функц RNG тооцоолдог тул хүсэлтийг шууд блоклолоо!',
      });
    }
  };

  const handleLegitServerChestPull = () => {
    if (realServerGems < 300) {
      setRealServerGems(1500);
      return;
    }
    setRealServerGems((g) => g - 300);
    setXorCryptoKey(Math.floor(100000 + Math.random() * 899999));
    setAntiCheatAlertLog({
      status: 'SAFE',
      titleMn: '✅ [PlayFab CloudScript Албан Ёсны Сугалаа Амжилттай!]',
      detailMn:
        'Сервер дээр тоглогчийн үлдэгдлийг шалгаж -300 Gem хасаад, серверийн RNG-ээр "S Зэрэглэлийн Зэв Жанжин" олгож UserReadOnlyData-д хадгаллаа.',
    });
  };

  // ===========================================================================
  // TAB 3 STATE: LOCALIZATION (MN <-> EN 1-CLICK SWITCHER)
  // ===========================================================================
  const [activeLocale, setActiveLocale] = useState<'mn-MN' | 'en-US'>('mn-MN');

  const handleDownloadLocalizationCsv = () => {
    const header = 'Key,Category,mn-MN,en-US,ContextNote\n';
    const rows = LOCALIZATION_STRING_TABLE_MN_EN.map(
      (r) =>
        `"${r.key}","${r.category}","${r.mnText.replace(/"/g, '""')}","${r.enText.replace(/"/g, '""')}","${r.contextNoteMn.replace(/"/g, '""')}"`
    ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HistoricalConquerors_Localization_MN_EN.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // ===========================================================================
  // TAB 4 STATE: MOBILE OPTIMIZATION (120MB APK + SAFE AREA NOTCH SIMULATOR)
  // ===========================================================================
  const [safeAreaEnabled, setSafeAreaEnabled] = useState<boolean>(true);
  const [deviceCutoutMode, setDeviceCutoutMode] = useState<
    'IPHONE_DYNAMIC_ISLAND' | 'ANDROID_HOLE_PUNCH' | 'WIDE_NOTCH'
  >('IPHONE_DYNAMIC_ISLAND');
  const [simulatedBgDownloadPct, setSimulatedBgDownloadPct] = useState<number>(68);

  // ===========================================================================
  // TAB 5 STATE: LEGAL, STORE COMPLIANCE, ACCOUNT BINDING & GACHA RATES
  // ===========================================================================
  const [boundAuthProviders, setBoundAuthProviders] = useState<{
    guestId: string;
    googleLinked: boolean;
    appleLinked: boolean;
    bonusGemsClaimed: boolean;
  }>({
    guestId: 'GUEST_MN_849201',
    googleLinked: false,
    appleLinked: false,
    bonusGemsClaimed: false,
  });
  const [legalDocView, setLegalDocView] = useState<'PRIVACY_POLICY' | 'TERMS_OF_SERVICE'>(
    'PRIVACY_POLICY'
  );

  const handleBindAccount = (provider: 'GOOGLE' | 'APPLE') => {
    setBoundAuthProviders((prev) => ({
      ...prev,
      googleLinked: provider === 'GOOGLE' ? true : prev.googleLinked,
      appleLinked: provider === 'APPLE' ? true : prev.appleLinked,
      bonusGemsClaimed: true,
    }));
  };

  // ===========================================================================
  // TAB 6 STATE: PRE-REGISTRATION 10,000 MILESTONE & VIRAL MARKETING
  // ===========================================================================
  const [currentPreRegCount, setCurrentPreRegCount] = useState<number>(10420);
  const [preRegRewardClaimed, setPreRegRewardClaimed] = useState<boolean>(false);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadTextFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // ===========================================================================
  // READY-TO-USE UNITY 6 C# & PLAYFAB SCRIPTS FOR ALL 6 SYSTEMS
  // ===========================================================================
  const unityOnboardingScript = useMemo(
    () => `using System;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// 1. ЭХНИЙ 5 МИНУТЫН ХӨТӨЧ (GuidedOnboardingTutorialController.cs)
/// Дэлгэц харанхуйлж зөвхөн дарах товчийг гэрэлтүүлэн хуруугаар чиглүүлэх 5 алхамт сургалт:
/// Step 1: Чингис Хааныг 2x3 талбарт тавих
/// Step 2: 3 дахь Төгсгөгч Цохилт хийх
/// Step 3: Баруун доод булангийн Есөн Хөлт Хар Сүлд дарах
/// Step 4: Анхны үнэгүй Алтан Авдраа нээх (S Сүбээдэй баталгаатай)
/// Step 5: Lv.10 болгож 7 Хоногийн Нэвтрэх Шагнал харах
/// </summary>
public class GuidedOnboardingTutorialController : MonoBehaviour
{
    [Header("Dark Overlay & Spotlight Hole Mask")]
    public CanvasGroup darkOverlayCanvasGroup;
    public RectTransform spotlightHoleMask;
    public RectTransform animatedFingerPointer;
    public Text instructionBubbleText;

    [Header("5 Target UI Buttons in Order")]
    public RectTransform[] stepTargetButtons; // Size: 5
    private int currentStepIndex = 0;

    public void StartFirstFiveMinuteTutorial()
    {
        currentStepIndex = 0;
        darkOverlayCanvasGroup.alpha = 1f;
        darkOverlayCanvasGroup.blocksRaycasts = true;
        FocusOnStep(currentStepIndex);
    }

    public void FocusOnStep(int stepIdx)
    {
        if (stepIdx >= stepTargetButtons.Length)
        {
            CompleteOnboardingTutorial();
            return;
        }

        RectTransform target = stepTargetButtons[stepIdx];
        spotlightHoleMask.position = target.position;
        spotlightHoleMask.sizeDelta = target.sizeDelta * 1.25f;
        animatedFingerPointer.position = target.position;
    }

    public void OnPlayerClickedHighlightedTarget()
    {
        currentStepIndex++;
        FocusOnStep(currentStepIndex);
    }

    private void CompleteOnboardingTutorial()
    {
        darkOverlayCanvasGroup.alpha = 0f;
        darkOverlayCanvasGroup.blocksRaycasts = false;
        gameObject.SetActive(false);
    }
}`,
    []
  );

  const unityAntiCheatAndCloudScript = useMemo(
    () => `// ============================================================================
// A. UNITY 6 C#: ObscuredInt.cs (GameGuardian & RAM Scanner Protection)
// ============================================================================
using System;
using UnityEngine;

[Serializable]
public struct ObscuredInt
{
    private int cryptoKey;
    private int hiddenValue;
    private int fakeValue; // Honeypot decoy value for GameGuardian memory scanners
    private bool inited;

    public ObscuredInt(int value)
    {
        cryptoKey = UnityEngine.Random.Range(100000, 999999);
        hiddenValue = value ^ cryptoKey;
        fakeValue = value;
        inited = true;
    }

    public int GetDecrypted()
    {
        if (!inited) return 0;
        int real = hiddenValue ^ cryptoKey;
        if (fakeValue != real)
        {
            Debug.LogError("[ANTI-CHEAT] GameGuardian Memory Tampering Detected!");
            // Report to PlayFab & reset tampered battle session
        }
        return real;
    }

    public void SetEncrypted(int value)
    {
        cryptoKey = UnityEngine.Random.Range(100000, 999999);
        hiddenValue = value ^ cryptoKey;
        fakeValue = value;
        inited = true;
    }
}

// ============================================================================
// B. PLAYFAB SERVER CLOUDSCRIPT (JavaScript): Server-Authoritative Gacha & Currency
// Тоглогчийн Gem, Алт, Картын тоог ХЭЗЭЭ Ч PlayerPrefs дээр хадгалахгүй!
// ============================================================================
handlers.OpenChestServerAuthoritative = function (args, context) {
    var chestType = args.chestType; // e.g., "CHEST_05_IMPERIAL_SEAL"
    var costGems = chestType === "CHEST_05_IMPERIAL_SEAL" ? 600 : 300;

    var inv = server.GetUserInventory({ PlayFabId: currentPlayerId });
    var currentGems = inv.VirtualCurrency["GM"] || 0;
    if (currentGems < costGems) {
        throw new Error("INSUFFICIENT_GEMS_ON_SERVER");
    }

    // 1. Subtract Gems strictly on PlayFab Server
    server.SubtractUserVirtualCurrency({
        PlayFabId: currentPlayerId,
        VirtualCurrency: "GM",
        Amount: costGems
    });

    // 2. Read & increment Pity Counter in UserReadOnlyData (Client cannot edit!)
    var readOnly = server.GetUserReadOnlyData({
        PlayFabId: currentPlayerId,
        Keys: ["ImperialSealPityCount"]
    });
    var pity = readOnly.Data["ImperialSealPityCount"]
        ? parseInt(readOnly.Data["ImperialSealPityCount"].Value) + 1
        : 1;

    // 3. Server-side Cryptographic Roll (SS = 1.5%, S = 4.5%, A = 20%, B = 34%, C = 40%)
    var roll = Math.random() * 100;
    var wonRarity = "C";
    if (pity >= 100 || roll < 1.5) {
        wonRarity = "SS";
        pity = 0;
    } else if (pity % 50 === 0 || roll < 6.0) {
        wonRarity = "S";
    } else if (roll < 26.0) {
        wonRarity = "A";
    } else if (roll < 60.0) {
        wonRarity = "B";
    }

    server.UpdateUserReadOnlyData({
        PlayFabId: currentPlayerId,
        Data: { "ImperialSealPityCount": pity.toString() }
    });

    return { success: true, rarity: wonRarity, updatedPity: pity };
};`,
    []
  );

  const unityLocalizationScript = useMemo(
    () => `using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Localization.Settings;

/// <summary>
/// 3. ОЛОН УЛСЫН ХЭЛНИЙ СИСТЕМ (LocalizationManager.cs · Монгол mn-MN / Англи en-US)
/// Код дотор Монгол үг шууд бичихийн оронд KEY_HERO_HC001_NAME гэх мэт түлхүүрээр холбоно.
/// 1 товч дараад тоглоомыг бүхэлд нь Монгол эсвэл Англи хэл рүү шилжүүлнэ.
/// </summary>
public class LocalizationManager : MonoBehaviour
{
    public static LocalizationManager Instance { get; private set; }
    public string CurrentLocaleCode { get; private set; } = "mn-MN";

    private void Awake()
    {
        if (Instance == null) { Instance = this; DontDestroyOnLoad(gameObject); }
        else { Destroy(gameObject); }
    }

    public async void SwitchLanguage(string localeCode) // "mn-MN" or "en-US"
    {
        await LocalizationSettings.InitializationOperation.Task;
        foreach (var locale in LocalizationSettings.AvailableLocales.Locales)
        {
            if (locale.Identifier.Code == localeCode)
            {
                LocalizationSettings.SelectedLocale = locale;
                CurrentLocaleCode = localeCode;
                PlayerPrefs.SetString("USER_LOCALE_PREF", localeCode); // Only non-sensitive setting in PlayerPrefs!
                break;
            }
        }
    }
}`,
    []
  );

  const unityOptimizationAndSafeAreaScript = useMemo(
    () => `using System.Collections;
using UnityEngine;
using UnityEngine.AddressableAssets;
using UnityEngine.ResourceManagement.AsyncOperations;

/// <summary>
/// 4. ГАР УТАСНЫ БАГТААМЖ (120 MB Base APK + Addressables) БА КАМЕРЫН НҮХ (SafeAreaNotchFitter.cs)
/// - Анх татахад 120 MB хөнгөн (Эхний 20 баатар бэлэн)
/// - Үлдсэн 160 баатрыг тоглогч тоглож байх үед ар талд чимээгүй татна (Addressables)
/// - iPhone Dynamic Island болон Android камерын нүхэнд товчлуур дарагдахаас сэргийлнэ
/// </summary>
public class SafeAreaNotchFitter : MonoBehaviour
{
    private RectTransform panelRect;
    private Rect lastSafeArea = new Rect(0, 0, 0, 0);

    private void Awake()
    {
        panelRect = GetComponent<RectTransform>();
        ApplySafeArea();
    }

    private void Update()
    {
        if (lastSafeArea != Screen.safeArea) ApplySafeArea();
    }

    private void ApplySafeArea()
    {
        Rect safeArea = Screen.safeArea;
        lastSafeArea = safeArea;

        Vector2 anchorMin = safeArea.position;
        Vector2 anchorMax = safeArea.position + safeArea.size;
        anchorMin.x /= Screen.width;
        anchorMin.y /= Screen.height;
        anchorMax.x /= Screen.width;
        anchorMax.y /= Screen.height;

        panelRect.anchorMin = anchorMin;
        panelRect.anchorMax = anchorMax;
    }

    // Background Silent Downloader for remaining 160 Heroes & 10 Expansion Battlefields
    public IEnumerator SilentDownloadRemaining160Heroes()
    {
        var downloadHandle = Addressables.DownloadDependenciesAsync("Expansion_160_Heroes_Pack");
        while (!downloadHandle.IsDone)
        {
            float progress = downloadHandle.GetDownloadStatus().Percent;
            // Update subtle background progress bar if needed
            yield return null;
        }
        Addressables.Release(downloadHandle);
    }
}`,
    []
  );

  const privacyPolicyText = useMemo(
    () => `<!DOCTYPE html>
<html lang="mn">
<head>
  <meta charset="UTF-8" />
  <title>Historical Conquerors · Нууцлалын Бодлого (Privacy Policy)</title>
</head>
<body>
  <h1>HISTORICAL CONQUERORS · НУУЦЛАЛЫН БОДЛОГО (PRIVACY POLICY)</h1>
  <p><strong>Сүүлд шинэчилсэн огноо:</strong> 2026 оны 11-р сарын 18</p>

  <h2>1. Цуглуулдаг Өгөгдөл ба Бүртгэл (Account Binding)</h2>
  <p>Тоглогчийн цуглуулсан 272 баатар, тоноглол, авдар болон худалдан авалтыг утсаа солиход устахаас хамгаалах зорилгоор бид Microsoft PlayFab, Google Sign-In, Apple Sign-In болон Зочин (Guest Device ID) нэвтрэх системийг ашигладаг.</p>

  <h2>2. Төлбөр Тооцоо (QPay, Google Play Billing, Apple IAP)</h2>
  <p>Тоглоом доторх худалдан авалтууд нь албан ёсны QPay, Google Play болон Apple App Store-ийн хамгаалагдсан системээр дамжин хийгдэнэ. Бид тоглогчийн банкны картын мэдээллийг өөрийн сервер дээр хадгалдаггүй.</p>

  <h2>3. Бүртгэл Устгах Эрх (Account Deletion Request · Apple & Google Store Requirement)</h2>
  <p>Тоглогч хэдийд ч Тоглоомын Тохиргоо -> "Бүртгэл Устгах (Delete Account)" товчоор өөрийн бүх өгөгдлийг PlayFab серверээс бүрмөсөн устгах эрхтэй.</p>

  <h2>4. Холбоо Барих</h2>
  <p>Имэйл: support@historicalconquerors.mn</p>
</body>
</html>`,
    []
  );

  const termsOfServiceText = useMemo(
    () => `<!DOCTYPE html>
<html lang="mn">
<head>
  <meta charset="UTF-8" />
  <title>Historical Conquerors · Үйлчилгээний Нөхцөл (Terms of Service)</title>
</head>
<body>
  <h1>HISTORICAL CONQUERORS · ҮЙЛЧИЛГЭЭНИЙ НӨХЦӨЛ (TERMS OF SERVICE)</h1>
  <p><strong>Сүүлд шинэчилсэн огноо:</strong> 2026 оны 11-р сарын 18</p>

  <h2>1. Шударга Тоглолт ба Хууран Мэхлэлтийн Эсрэг Дүрэм (Anti-Cheat Policy)</h2>
  <p>GameGuardian, Lucky Patcher болон бусад гуравдагч программаар тоглоомын санах ой, валют, тулааны үр дүнд халдахыг хатуу хориглоно. Зөрчсөн тохиолдолд PlayFab сервер бүртгэлийг автоматаар хязгаарлана.</p>

  <h2>2. Авдар Нээх Магадлалын Ил Тод Байдал (Gacha Probability Disclosure)</h2>
  <p>Бүх 6 төрлийн авдрын унах магадлал (SS = 1.5%, S = 4.5%, A = 20%, B = 34%, C = 40%) болон Баталгаат Шагналын Тоолуур (50/100 Pity)-ийг тоглоом доторх авдар нээх цонхонд ил тод харуулна.</p>

  <h2>3. Виртуал Эд Зүйлс ба Бүртгэл Хадгалалт</h2>
  <p>Тоглогч өөрийн Зочин (Guest) бүртгэлийг Google эсвэл Apple бүртгэлтэй холбосноор утсаа солих үед цуглуулгаа бүрэн сэргээх боломжтой.</p>
</body>
</html>`,
    []
  );

  return (
    <section
      id="launch-readiness-studio"
      className="rounded-2xl border-2 border-cyan-500/45 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-5 sm:p-6 shadow-2xl space-y-6"
    >
      {/* =====================================================================
          TOP HEADER BANNER
      ===================================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1.5 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 text-xs font-mono uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Unity 6 Production &amp; Google Play / App Store Launch Readiness • 6 Чухал Систем
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Google Play / App Store Нээлтийн Өмнөх 6 Чухал Техник &amp; Бизнесийн Бэлэн Байдал
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Тоглоомыг бодитоор Unity 6 дээр хөгжүүлж дэлгүүрт гаргахад ихэнх хөгжүүлэгчдийн мартдаг{' '}
            <strong className="text-amber-300">1. Эхний 5 минутын хуруугаар заах хөтөч</strong>,{' '}
            <strong className="text-rose-300">2. GameGuardian / Lucky Patcher-аас хамгаалах Anti-Cheat</strong>,{' '}
            <strong className="text-cyan-300">3. Монгол/Англи 1-товчны Localization</strong>,{' '}
            <strong className="text-emerald-300">4. 120 MB Base APK + Addressables + Notch Safe Area</strong>,{' '}
            <strong className="text-purple-300">5. Account Binding + Gacha хувь + Privacy Policy</strong>, болон{' '}
            <strong className="text-yellow-300">6. 10,000 Урьдчилсан Бүртгэлийн (70 Чингис хэлтэрхий + 1,000 Gem) Маркетинг</strong>{' '}
            цогц симулятор ба бэлэн C# кодууд.
          </p>
        </div>

        {/* Top Summary Pill Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 shrink-0">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/40 text-center">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Эхний Таталт</div>
            <div className="text-sm font-black text-amber-300">118 MB APK</div>
            <div className="text-[9.5px] text-emerald-400">Addressables CDN</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-cyan-500/40 text-center">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Хамгаалалт</div>
            <div className="text-sm font-black text-cyan-300">PlayFab + XOR</div>
            <div className="text-[9.5px] text-rose-400">0 PlayerPrefs Валют</div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/40 text-center col-span-2 sm:col-span-1">
            <div className="text-[10px] font-mono text-slate-400 uppercase">Урьдчилсан Бүртгэл</div>
            <div className="text-sm font-black text-emerald-300">10,000 Тоглогч</div>
            <div className="text-[9.5px] text-amber-300">70 Чингис + 1,000 Gem</div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          6-TAB NAVIGATION BAR
      ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
        {[
          {
            id: 'ONBOARDING_5_MIN' as LaunchReadinessTabId,
            num: '1',
            title: 'Эхний 5 Мин Хөтөч',
            sub: '5 Алхамт Guided Tutorial',
            icon: Hand,
            accent: 'amber',
          },
          {
            id: 'ANTI_CHEAT_SECURITY' as LaunchReadinessTabId,
            num: '2',
            title: 'Anti-Cheat & Хамгаалалт',
            sub: 'PlayFab + ObscuredInt',
            icon: ShieldAlert,
            accent: 'rose',
          },
          {
            id: 'LOCALIZATION_MN_EN' as LaunchReadinessTabId,
            num: '3',
            title: 'Олон Улсын Хэл (MN/EN)',
            sub: 'KEY_HERO_CHINGGIS Систем',
            icon: Globe,
            accent: 'cyan',
          },
          {
            id: 'MOBILE_OPTIMIZATION_SAFE_AREA' as LaunchReadinessTabId,
            num: '4',
            title: '120MB & Safe Area UI',
            sub: 'Addressables + Notch',
            icon: Smartphone,
            accent: 'emerald',
          },
          {
            id: 'LEGAL_STORE_AUTH_GACHA' as LaunchReadinessTabId,
            num: '5',
            title: 'Дэлгүүр, Хууль & Бүртгэл',
            sub: 'Sign-In, Гача %, Privacy',
            icon: KeyRound,
            accent: 'purple',
          },
          {
            id: 'PRE_REGISTRATION_MARKETING' as LaunchReadinessTabId,
            num: '6',
            title: 'Урьдчилсан Бүртгэл',
            sub: '10,000 Хүн: 70 Хэлтэрхий',
            icon: Megaphone,
            accent: 'yellow',
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isActive
                  ? 'bg-cyan-950/45 border-cyan-400 shadow-lg shadow-cyan-950/50 scale-[1.01]'
                  : 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 text-[10px] font-mono font-bold text-cyan-300">
                  БЭЛЭН БАЙДАЛ #{tab.num}
                </span>
                <Icon
                  className={`w-4 h-4 ${isActive ? 'text-cyan-300' : 'text-slate-400'}`}
                />
              </div>
              <div className="mt-2">
                <div className="text-xs font-black text-white leading-snug">
                  {tab.title}
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">{tab.sub}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* =====================================================================
          TAB 1: 1. ЭХНИЙ 5 МИНУТЫН ХӨТӨЧ (ONBOARDING & 5-STEP FINGER TUTORIAL)
      ===================================================================== */}
      {activeTab === 'ONBOARDING_5_MIN' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: Interactive 9:16 Darkened Screen + Spotlight + Finger Tutorial Simulator */}
          <div className="xl:col-span-5 rounded-xl border border-amber-500/40 bg-slate-900/95 p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-black text-amber-300 uppercase tracking-wide flex items-center gap-2">
                  <Hand className="w-4 h-4" />
                  9:16 Хуруугаар Чиглүүлэх Хөтөч (Spotlight Симулятор)
                </h3>
                <p className="text-xs text-slate-400">
                  Дэлгэц харанхуйлж зөвхөн дарах ёстой товчийг гэрэлтүүлэн 5 алхмаар заана
                </p>
              </div>
              <button
                onClick={handleResetTutorial}
                className="px-2.5 py-1 rounded bg-slate-950 border border-slate-700 text-[11px] font-bold text-amber-300 hover:bg-slate-800 cursor-pointer"
              >
                ↺ Алхам 1-ээс
              </button>
            </div>

            {/* 9:16 Simulated Mobile Screen with Dark Mask & Glowing Spotlight Target */}
            <div className="relative mx-auto w-full max-w-[330px] aspect-[9/16] rounded-2xl overflow-hidden border-2 border-amber-400/60 bg-slate-950 shadow-2xl select-none flex flex-col justify-between p-3">
              {/* Background Dimmed Layer */}
              <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-slate-950 to-stone-950 opacity-90 pointer-events-none" />
              <div className="absolute inset-0 bg-black/70 pointer-events-none z-10" />

              {/* Top Progress Bar inside 9:16 Screen */}
              <div className="relative z-20 flex items-center justify-between bg-slate-900/95 border border-amber-500/40 rounded-lg px-2.5 py-1.5">
                <span className="text-[10px] font-mono font-bold text-amber-300">
                  ХӨТӨЧ: АЛХАМ {tutorialStep} / 5 ({activeTutorialSpec.timeRangeLabel})
                </span>
                <span className="text-[10px] font-mono text-emerald-300 font-bold">
                  Churn Хамгаалалт
                </span>
              </div>

              {/* Instruction Speech Bubble from Guide Advisor */}
              <div className="relative z-20 rounded-xl bg-amber-950/95 border-2 border-amber-400 p-3 shadow-2xl space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase font-black text-amber-300">
                    👑 Хөтөч Жанжин Сүбээдэй:
                  </span>
                  <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-black/60 text-emerald-300">
                    {activeTutorialSpec.rewardGrantedMn}
                  </span>
                </div>
                <p className="text-xs font-bold text-white leading-snug">
                  {activeTutorialSpec.instructionBubbleMn}
                </p>
              </div>

              {/* Interactive Spotlight Zone inside the Darkened 9:16 Screen */}
              <div className="relative z-20 my-auto py-3 flex flex-col items-center justify-center">
                <div className="text-[10px] font-mono text-slate-400 mb-2 text-center">
                  (Бусад бүх товчлуур түгжигдсэн • Зөвхөн гэрэлтсэн товчийг дарна)
                </div>

                <button
                  onClick={handleCompleteCurrentTutorialStep}
                  className="relative group w-full max-w-[270px] p-4 rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-500/30 via-amber-600/25 to-slate-900 shadow-[0_0_40px_rgba(251,191,36,0.75)] hover:scale-105 transition-all cursor-pointer text-center space-y-2"
                >
                  {/* Animated Pulsing Ring */}
                  <div className="absolute -inset-1.5 rounded-2xl border-2 border-amber-300 animate-ping opacity-40 pointer-events-none" />

                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-mono font-black">
                    <span>👆 ЭНД ДАРНА УУ (SPOTLIGHT #{tutorialStep})</span>
                  </div>

                  <div className="text-sm font-black text-white">
                    {tutorialStep === 1 && '👑 Чингис Хааныг «Хааны Орд» (2×3) Нүдэнд Тавих'}
                    {tutorialStep === 2 && '⚔️ Цохилт #3: «Тэнгэрийн Ташуур» Комбо Хийх'}
                    {tutorialStep === 3 && '⚡ Баруун Доод Булан: «Есөн Хөлт Хар Сүлд» (100%)'}
                    {tutorialStep === 4 && '🟡 Анхны Үнэгүй «Баатарлаг Алтан Авдар» Нээх'}
                    {tutorialStep === 5 && '⬆️ Сүбээдэйг Lv.10 Болгож 7 Хоногийн Бэлэг Харах'}
                  </div>

                  <div className="text-[10.5px] text-amber-200">
                    {activeTutorialSpec.fingerTargetZoneMn}
                  </div>
                </button>
              </div>

              {/* Bottom Step Dots inside 9:16 Screen */}
              <div className="relative z-20 grid grid-cols-5 gap-1.5 pt-2">
                {GUIDED_5_STEP_TUTORIAL_FLOW.map((s) => {
                  const isDone = tutorialCompletedSteps.includes(s.stepNumber);
                  const isCurr = tutorialStep === s.stepNumber;
                  return (
                    <button
                      key={s.stepNumber}
                      onClick={() => setTutorialStep(s.stepNumber)}
                      className={`py-1.5 rounded-lg border text-[10px] font-mono font-bold transition cursor-pointer ${
                        isCurr
                          ? 'bg-amber-400 text-slate-950 border-white'
                          : isDone
                            ? 'bg-emerald-950/90 text-emerald-300 border-emerald-400'
                            : 'bg-slate-900/90 text-slate-400 border-slate-700'
                      }`}
                    >
                      {isDone ? `✓ #${s.stepNumber}` : `#${s.stepNumber}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Tutorial Status Log */}
            <div className="p-3 rounded-xl bg-slate-950 border border-amber-500/40 text-xs text-amber-100 leading-relaxed">
              {tutorialLogMn}
            </div>
          </div>

          {/* Right 7 Cols: 5-Step Onboarding Breakdown Table + Unity 6 C# Script */}
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <h3 className="text-base font-black text-white">
                Эхний 5 Минутын 5 Алхамт Хөтөч · Тоглогч Устгахаас (Churn) Сэргийлэх Сэтгэлзүй
              </h3>
              <div className="space-y-2.5">
                {GUIDED_5_STEP_TUTORIAL_FLOW.map((step) => {
                  const isCurrent = step.stepNumber === tutorialStep;
                  const isDone = tutorialCompletedSteps.includes(step.stepNumber);
                  return (
                    <div
                      key={step.stepNumber}
                      onClick={() => setTutorialStep(step.stepNumber)}
                      className={`p-3.5 rounded-xl border transition cursor-pointer ${
                        isCurrent
                          ? 'bg-amber-950/30 border-amber-400 shadow-lg'
                          : 'bg-slate-950/90 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-mono font-black ${
                              isDone
                                ? 'bg-emerald-500 text-slate-950'
                                : 'bg-amber-500/20 border border-amber-400/50 text-amber-300'
                            }`}
                          >
                            {isDone ? '✓ ДУУССАН' : `АЛХАМ #${step.stepNumber}`} •{' '}
                            {step.timeRangeLabel}
                          </span>
                          <h4 className="text-sm font-black text-white">{step.titleMn}</h4>
                        </div>
                        <span className="text-xs font-mono text-emerald-300 font-bold">
                          Үлдэх хувь: {step.expectedCompletionRatePct}%
                        </span>
                      </div>

                      <p className="text-xs text-amber-200 mt-1.5 font-medium">
                        {step.instructionBubbleMn}
                      </p>
                      <div className="mt-2 pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-300">
                          <strong className="text-cyan-300">Яагаад чухал вэ:</strong>{' '}
                          {step.whyItPreventsChurnMn}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500/40 text-emerald-300 font-mono shrink-0">
                          🎁 {step.rewardGrantedMn}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Unity 6 C# Script: GuidedOnboardingTutorialController.cs */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-amber-300 font-bold">
                  Unity 6 C#: GuidedOnboardingTutorialController.cs (Spotlight Mask + 5 Алхам)
                </span>
                <button
                  onClick={() => handleCopy(unityOnboardingScript, 'UNITY_ONBOARDING_CS')}
                  className="px-3 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'UNITY_ONBOARDING_CS' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулсан
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      C# Код Хуулах
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-60">
                {unityOnboardingScript}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 2: 2. ХУУРАН МЭХЛЭЛТ БА ХАКЕРДАЛТААС ХАМГААЛАХ (ANTI-CHEAT LAB)
      ===================================================================== */}
      {activeTab === 'ANTI_CHEAT_SECURITY' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: Interactive GameGuardian / Lucky Patcher Attack Simulator */}
          <div className="xl:col-span-5 rounded-xl border border-rose-500/40 bg-slate-900/95 p-4 space-y-4">
            <div>
              <h3 className="text-base font-black text-rose-300 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400" />
                GameGuardian &amp; Lucky Patcher Халдлагаас Хамгаалах Туршилтын Лаб
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Доорх 3 хакердах оролдлого дээр дарж PlayFab CloudScript болон ObscuredInt хэрхэн блоклохыг шалгана уу
              </p>
            </div>

            {/* Live Encrypted RAM & PlayFab Server State Monitor */}
            <div className="rounded-xl bg-slate-950 border border-slate-800 p-3.5 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">PlayFab Server VirtualCurrency (GM):</span>
                <span className="text-emerald-400 font-black text-sm">
                  💎 {realServerGems.toLocaleString()} Gem
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">RAM ObscuredInt CryptoKey:</span>
                <span className="text-amber-300 font-bold">0x{xorCryptoKey.toString(16).toUpperCase()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">RAM Encrypted Value (real ^ key):</span>
                <span className="text-cyan-300 font-bold">
                  {(realServerGems ^ xorCryptoKey).toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">PlayerPrefs Currency Storage:</span>
                <span className="text-rose-400 font-bold">0 (ХОРИГЛОСОН!)</span>
              </div>
            </div>

            {/* 3 Hacker Attack Simulation Buttons */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300">
                Хакерын халдлагыг туршиж үзэх:
              </div>
              <button
                onClick={() => handleSimulateHackerAttack('GAME_GUARDIAN_RAM')}
                className="w-full p-3 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/50 text-left transition cursor-pointer"
              >
                <div className="text-xs font-black text-rose-200 flex items-center justify-between">
                  <span>👾 1. GameGuardian-аар RAM дахь Gem-ийг 999,999 болгох</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                    RAM Hack
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 mt-1">
                  ObscuredInt-ийн Honeypot fakeValue болон XOR түлхүүр хэрхэн барихыг шалгах
                </div>
              </button>

              <button
                onClick={() => handleSimulateHackerAttack('LUCKY_PATCHER_PREFS')}
                className="w-full p-3 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/50 text-left transition cursor-pointer"
              >
                <div className="text-xs font-black text-rose-200 flex items-center justify-between">
                  <span>📂 2. Lucky Patcher-аар PlayerPrefs XML файл засах</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                    Save File Hack
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 mt-1">
                  Утасны санах ойд мөнгө хадгалдаггүй тул яагаад нөлөөлөхгүйг харах
                </div>
              </button>

              <button
                onClick={() => handleSimulateHackerAttack('FAKE_CLIENT_GACHA')}
                className="w-full p-3 rounded-xl bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/50 text-left transition cursor-pointer"
              >
                <div className="text-xs font-black text-rose-200 flex items-center justify-between">
                  <span>📦 3. Утсан дээрээс «SS Чингис Хаан сугаллаа» гэж хуурах</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                    Packet Spoof
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 mt-1">
                  PlayFab CloudScript сервер дээр RNG хийдэг тул хуурамч пакетийг блоклох
                </div>
              </button>

              <button
                onClick={handleLegitServerChestPull}
                className="w-full p-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400 text-emerald-200 text-xs font-black text-center transition cursor-pointer"
              >
                ✅ Албан Ёсны PlayFab CloudScript Сугалаа Хийх (-300 Gem)
              </button>
            </div>

            {/* Alert Output Box */}
            <div
              className={`p-3.5 rounded-xl border space-y-1 ${
                antiCheatAlertLog.status === 'HACK_BLOCKED'
                  ? 'bg-rose-950/80 border-rose-400 text-rose-100'
                  : 'bg-emerald-950/60 border-emerald-400/60 text-emerald-100'
              }`}
            >
              <div className="text-xs font-black">{antiCheatAlertLog.titleMn}</div>
              <p className="text-[11px] leading-relaxed">{antiCheatAlertLog.detailMn}</p>
            </div>
          </div>

          {/* Right 7 Cols: 4 Anti-Cheat Architecture Layers + C# & CloudScript */}
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <h3 className="text-base font-black text-white">
                4 Давхар Хамгаалалтын Архитектур (Хэзээ ч PlayerPrefs дээр Валют Хадгалахгүй!)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ANTI_CHEAT_SECURITY_LAYERS.map((layer) => (
                  <div
                    key={layer.id}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-cyan-300">
                        {layer.layerBadgeMn}
                      </span>
                    </div>
                    <div className="text-[11px] text-rose-300">
                      <strong>Хаах Халдлага:</strong> {layer.threatBlockedMn}
                    </div>
                    <div className="p-2 rounded bg-rose-950/30 border border-rose-500/30 text-[10.5px] text-slate-300">
                      <strong className="text-rose-400">❌ Буруу Арга:</strong>{' '}
                      {layer.wrongApproachMn}
                    </div>
                    <div className="p-2 rounded bg-emerald-950/30 border border-emerald-500/30 text-[10.5px] text-slate-200">
                      <strong className="text-emerald-400">✅ Зөв Шийдэл:</strong>{' '}
                      {layer.correctArchitectureMn}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Copyable ObscuredInt.cs + PlayFab CloudScript */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-cyan-300 font-bold">
                  Unity 6 ObscuredInt.cs + PlayFab Server-Authoritative CloudScript
                </span>
                <button
                  onClick={() => handleCopy(unityAntiCheatAndCloudScript, 'ANTI_CHEAT_CS')}
                  className="px-3 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-500/40 text-cyan-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'ANTI_CHEAT_CS' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулсан
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      C# + CloudScript Хуулах
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-64">
                {unityAntiCheatAndCloudScript}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 3: 3. ОЛОН УЛСЫН ХЭЛНИЙ СИСТЕМ (LOCALIZATION MN <-> EN)
      ===================================================================== */}
      {activeTab === 'LOCALIZATION_MN_EN' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: 1-Click Live MN <-> EN Game Card & UI Preview */}
          <div className="xl:col-span-5 rounded-xl border border-cyan-500/40 bg-slate-900/95 p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-cyan-300 flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  1-Товчоор Хэл Солих Туршилт (MN ↔ EN)
                </h3>
                <p className="text-xs text-slate-400">
                  Доорх товчийг дарахад KEY_* түлхүүрээр холбогдсон бүх текст шууд солигдоно
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-cyan-500/40">
                <button
                  onClick={() => setActiveLocale('mn-MN')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black transition cursor-pointer ${
                    activeLocale === 'mn-MN'
                      ? 'bg-amber-400 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🇲🇳 Монгол (mn-MN)
                </button>
                <button
                  onClick={() => setActiveLocale('en-US')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-black transition cursor-pointer ${
                    activeLocale === 'en-US'
                      ? 'bg-cyan-400 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🇺🇸 English (en-US)
                </button>
              </div>
            </div>

            {/* Live Localized In-Game Preview Card */}
            <div className="rounded-2xl border-2 border-amber-400/60 bg-gradient-to-b from-slate-950 via-stone-950 to-slate-950 p-4 space-y-3 shadow-xl">
              <div className="flex items-center justify-between text-[10px] font-mono text-amber-300 border-b border-slate-800 pb-2">
                <span>LOCALE: {activeLocale}</span>
                <span>KEY_GAME_TITLE</span>
              </div>

              <div className="text-center py-1">
                <div className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                  {activeLocale === 'mn-MN'
                    ? 'ТҮҮХЭН БАЙЛДАН ДАГУУЛАГЧИД'
                    : 'HISTORICAL CONQUERORS'}
                </div>
                <h4 className="text-xl font-black text-white mt-0.5">
                  {activeLocale === 'mn-MN' ? 'Чингис Хаан' : 'Chinggis Khaan'}
                </h4>
                <div className="text-xs text-amber-300 font-semibold">
                  {activeLocale === 'mn-MN'
                    ? 'Их Монгол Улсын Эзэн Хаан'
                    : 'Supreme Emperor of the Great Mongol Empire'}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/95 border border-slate-800 space-y-1.5 text-xs">
                <div className="text-[10px] font-mono text-cyan-400">
                  KEY_HERO_HC001_SKILL:
                </div>
                <p className="text-slate-100 leading-relaxed">
                  {activeLocale === 'mn-MN'
                    ? 'Мөнх Тэнгэрийн Ташуур: Дайсны бүх 6 картад 240% цохилт хийж, багийн довтолгоог +25% өсгөнө.'
                    : 'Scourge of Eternal Tengri: Deals 240% AoE damage to all 6 enemies and boosts ally ATK by +25%.'}
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-xs text-emerald-200">
                <div className="text-[10px] font-mono text-emerald-400">
                  KEY_BATTLE_TERRAIN_STEPPE:
                </div>
                <div className="font-bold mt-0.5">
                  {activeLocale === 'mn-MN'
                    ? '🏞️ Газар орон: Монголын Өргөн Тал (Морьт цэрэг +25% Хүчтэй)'
                    : '🏞️ Battlefield: Mongolian Wide Steppe (Cavalry & Nomads +25% Power)'}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-950/40 border border-amber-500/40 text-xs text-amber-200">
                <div className="text-[10px] font-mono text-amber-400">
                  KEY_CHEST_05_IMPERIAL_SEAL:
                </div>
                <div className="font-bold mt-0.5">
                  {activeLocale === 'mn-MN'
                    ? '👑 Хааны Тамгатай Авдар (100 дахь сугалаанд SS Баатар Баталгаатай)'
                    : '👑 Imperial Seal Chest (Guaranteed SS-Rank Hero at 100 Pulls)'}
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: String Table Explorer + CSV Download + Unity C# Script */}
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-white">
                    Unity Localization String Table (KEY_* Түлхүүр Үгийн Хүснэгт)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Монгол (QPay) болон Гадаад зах зээл (App Store / Google Play USD) дээр зэрэг гаргахад бэлэн бүтэц
                  </p>
                </div>
                <button
                  onClick={handleDownloadLocalizationCsv}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Localization CSV Татах
                </button>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 font-mono text-[10.5px] border-b border-slate-800">
                      <th className="p-2.5">Localization Key</th>
                      <th className="p-2.5">🇲🇳 Монгол (mn-MN)</th>
                      <th className="p-2.5">🇺🇸 English (en-US)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 bg-slate-950/60">
                    {LOCALIZATION_STRING_TABLE_MN_EN.map((row) => (
                      <tr key={row.key} className="hover:bg-slate-900/80">
                        <td className="p-2.5 font-mono text-[11px] text-amber-300 font-bold whitespace-nowrap">
                          {row.key}
                        </td>
                        <td className="p-2.5 text-slate-100">{row.mnText}</td>
                        <td className="p-2.5 text-cyan-200">{row.enText}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Unity 6 C# Script: LocalizationManager.cs */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-cyan-300 font-bold">
                  Unity 6 C#: LocalizationManager.cs (1-Click mn-MN / en-US Switcher)
                </span>
                <button
                  onClick={() => handleCopy(unityLocalizationScript, 'UNITY_LOC_CS')}
                  className="px-3 py-1 rounded bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-500/40 text-cyan-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'UNITY_LOC_CS' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулсан
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      C# Код Хуулах
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-52">
                {unityLocalizationScript}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 4: 4. ГАР УТАСНЫ ДЭЛГЭЦИЙН ХЭМЖЭЭ БА БАГТААМЖИЙН ОНОВЧЛОЛ
      ===================================================================== */}
      {activeTab === 'MOBILE_OPTIMIZATION_SAFE_AREA' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: iPhone Dynamic Island / Android Camera Notch Safe Area Simulator */}
          <div className="xl:col-span-5 rounded-xl border border-emerald-500/40 bg-slate-900/95 p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-black text-emerald-300 uppercase flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  Notch / Safe Area UI Симулятор (iPhone &amp; Android)
                </h3>
                <p className="text-xs text-slate-400">
                  Камерын нүхэнд дээд талын Алт/Gem болон Газар орны мэдэгдэл дарагдахаас сэргийлэх
                </p>
              </div>

              <button
                onClick={() => setSafeAreaEnabled((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-black border cursor-pointer transition ${
                  safeAreaEnabled
                    ? 'bg-emerald-500 text-slate-950 border-white'
                    : 'bg-rose-950 text-rose-200 border-rose-400'
                }`}
              >
                Safe Area: {safeAreaEnabled ? '✅ АСААЛТТАЙ' : '❌ УНТРААСАН (Дарагдана!)'}
              </button>
            </div>

            {/* Cutout Type Switcher */}
            <div className="grid grid-cols-3 gap-1.5">
              {[
                { id: 'IPHONE_DYNAMIC_ISLAND', label: 'iPhone Dynamic Island' },
                { id: 'ANDROID_HOLE_PUNCH', label: 'Android Камер Нүх' },
                { id: 'WIDE_NOTCH', label: 'Өргөн Notch' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setDeviceCutoutMode(m.id as typeof deviceCutoutMode)}
                  className={`py-1.5 px-2 rounded-lg text-[10.5px] font-bold border cursor-pointer ${
                    deviceCutoutMode === m.id
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* 9:16 Phone Frame showing Notch Overlap vs Safe Area Padding */}
            <div className="relative mx-auto w-full max-w-[310px] aspect-[9/16] rounded-[32px] border-4 border-slate-700 bg-slate-950 overflow-hidden shadow-2xl flex flex-col justify-between">
              {/* Top Hardware Camera Notch / Dynamic Island */}
              <div className="absolute top-0 inset-x-0 z-40 flex justify-center pointer-events-none">
                {deviceCutoutMode === 'IPHONE_DYNAMIC_ISLAND' && (
                  <div className="mt-2 w-28 h-6 rounded-full bg-black border border-slate-700 flex items-center justify-end px-2.5 shadow-lg">
                    <div className="w-2.5 h-2.5 rounded-full bg-indigo-950 border border-indigo-500/40" />
                  </div>
                )}
                {deviceCutoutMode === 'ANDROID_HOLE_PUNCH' && (
                  <div className="mt-2.5 w-5 h-5 rounded-full bg-black border border-slate-600 flex items-center justify-center shadow-lg">
                    <div className="w-2 h-2 rounded-full bg-sky-900" />
                  </div>
                )}
                {deviceCutoutMode === 'WIDE_NOTCH' && (
                  <div className="w-40 h-7 rounded-b-2xl bg-black border-x border-b border-slate-700 flex items-center justify-center">
                    <div className="w-10 h-1 rounded bg-slate-800" />
                  </div>
                )}
              </div>

              {/* Game UI Container that shifts down when Safe Area is ON */}
              <div
                className={`relative flex-1 flex flex-col justify-between px-3 transition-all duration-300 ${
                  safeAreaEnabled ? 'pt-10 pb-6' : 'pt-1.5 pb-1'
                }`}
              >
                {/* Top HUD Bar */}
                <div className="space-y-1.5">
                  <div
                    className={`p-1.5 rounded-lg border text-[9.5px] font-mono font-bold flex items-center justify-between ${
                      safeAreaEnabled
                        ? 'bg-slate-900/95 border-emerald-400/60 text-emerald-200'
                        : 'bg-rose-950/90 border-rose-400 text-rose-200'
                    }`}
                  >
                    <span>📦 Авдар: 3 • 🪙 Алт: 45,200</span>
                    <span>💎 Gem: 1,500</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-amber-950/80 border border-amber-400/50 text-[9px] font-mono text-amber-200 text-center">
                    🏞️ Газар орон: Монголын Өргөн Тал (+25% Морьт цэрэг)
                  </div>
                </div>

                {/* Center status explanation */}
                <div className="my-auto p-3 rounded-xl bg-slate-900/95 border border-slate-800 text-center space-y-2">
                  <div
                    className={`text-xs font-black ${
                      safeAreaEnabled ? 'text-emerald-300' : 'text-rose-400'
                    }`}
                  >
                    {safeAreaEnabled
                      ? '✅ Screen.safeArea Идэвхтэй: Бүх товчлуур камерын нүхнээс доош аюулгүй зайд байрласан!'
                      : '⚠️ АЮУЛТАЙ: Safe Area унтарсан үед дээд талын Алт/Gem болон буцах товч камерын нүхэнд дарагдлаа!'}
                  </div>
                  <div className="text-[10.5px] text-slate-300">
                    Доод талд Unity Addressables ар талд чимээгүй таталт явж байна ({simulatedBgDownloadPct}%)
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={simulatedBgDownloadPct}
                    onChange={(e) => setSimulatedBgDownloadPct(Number(e.target.value))}
                    className="w-full accent-emerald-400"
                  />
                  <div className="text-[10px] font-mono text-cyan-300">
                    📦 Ар талд чимээгүй таталт: {simulatedBgDownloadPct}% (Үлдсэн 160 баатар)
                  </div>
                </div>

                {/* Bottom HUD Bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-1 rounded-full bg-sky-600 text-white text-[9px] font-bold">
                      ↺ Буцах
                    </span>
                    <span className="px-2 py-1 rounded-full bg-amber-500 text-slate-950 text-[9px] font-black">
                      🤖 Авто ×2
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-xl bg-amber-500/30 border border-amber-400 text-amber-200 text-[9.5px] font-black">
                    ⚡ ХАР СҮЛД (100%)
                  </span>
                </div>
              </div>

              {/* Bottom iOS Home Indicator Bar */}
              <div className="absolute bottom-1.5 inset-x-0 flex justify-center pointer-events-none">
                <div className="w-28 h-1 rounded-full bg-white/50" />
              </div>
            </div>
          </div>

          {/* Right 7 Cols: 118 MB Base APK vs 1.78 GB Raw Breakdown + Unity C# Script */}
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-black text-white flex items-center gap-2">
                    <HardDrive className="w-4 h-4 text-emerald-400" />
                    1.78 GB Зургийг 118 MB Хөнгөн APK Болгох Unity Addressables Систем
                  </h3>
                  <p className="text-xs text-slate-400">
                    Хямд утастай болон датагаар татаж буй тоглогчид 15 секундэд татаж шууд тоглож эхэлнэ
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 text-xs font-mono font-black">
                  Нийт Хэмнэлт: -78% Багтаамж
                </span>
              </div>

              <div className="space-y-2.5">
                {ADDRESSABLES_SIZE_OPTIMIZATION_TIERS.map((tier) => (
                  <div
                    key={tier.tierCode}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-black text-white">{tier.nameMn}</span>
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-slate-500 line-through">
                          Түүхий: {tier.uncompressedSizeMb} MB
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-400 text-emerald-300 font-black">
                          Шахсан: {tier.compressedSizeMb} MB
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-amber-300 font-medium">
                      ⏱️ Хэзээ татах вэ: {tier.downloadTimingMn}
                    </div>
                    <div className="text-xs text-slate-300">{tier.contentIncludedMn}</div>
                    <div className="text-[10.5px] font-mono text-cyan-300">
                      ⚙️ Шахалтын формат: {tier.compressionFormat}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Unity 6 C# Script: SafeAreaNotchFitter.cs */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-emerald-300 font-bold">
                  Unity 6 C#: SafeAreaNotchFitter.cs + Addressables Чимээгүй Татагч
                </span>
                <button
                  onClick={() =>
                    handleCopy(unityOptimizationAndSafeAreaScript, 'UNITY_SAFEAREA_CS')
                  }
                  className="px-3 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-500/40 text-emerald-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedId === 'UNITY_SAFEAREA_CS' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулсан
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      C# Код Хуулах
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-56">
                {unityOptimizationAndSafeAreaScript}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 5: 5. ХУУЛЬ ЭРХ ЗҮЙ, ДЭЛГҮҮРИЙН ШААРДЛАГА БА НЭВТРЭХ СИСТЕМ
      ===================================================================== */}
      {activeTab === 'LEGAL_STORE_AUTH_GACHA' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: Account Binding Simulator + Mandatory Gacha Probability Disclosure */}
          <div className="xl:col-span-5 space-y-4">
            {/* Account Binding Card */}
            <div className="rounded-xl border border-purple-500/40 bg-slate-900/95 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-purple-300 uppercase flex items-center gap-2">
                    <KeyRound className="w-4 h-4" />
                    1. Бүртгэл Холбох Систем (Account Binding)
                  </h3>
                  <p className="text-xs text-slate-400">
                    Тоглогч утсаа солиход худалдаж авсан карт, QPay багц нь устахаас 100% хамгаална
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-300 text-[10px] font-mono font-bold">
                  +300 💎 Бэлэгтэй
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Одоогийн Зочин ID:</span>
                  <span className="font-mono font-bold text-white">
                    {boundAuthProviders.guestId}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Хадгалалтын Төлөв:</span>
                  <span
                    className={`font-bold ${
                      boundAuthProviders.googleLinked || boundAuthProviders.appleLinked
                        ? 'text-emerald-400'
                        : 'text-amber-400'
                    }`}
                  >
                    {boundAuthProviders.googleLinked || boundAuthProviders.appleLinked
                      ? '✅ Үүлэн Серверт Бүрэн Баталгаажсан (+300 Gem олгосон)'
                      : '⚠️ Зөвхөн утсан дээр (Утас солиход эрсдэлтэй)'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleBindAccount('GOOGLE')}
                  className={`py-2 px-3 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    boundAuthProviders.googleLinked
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                      : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-white'
                  }`}
                >
                  <span>{boundAuthProviders.googleLinked ? '✓ Google Холбогдсон' : 'G Google Sign-In Холбох'}</span>
                </button>
                <button
                  onClick={() => handleBindAccount('APPLE')}
                  className={`py-2 px-3 rounded-xl border text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition ${
                    boundAuthProviders.appleLinked
                      ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                      : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-white'
                  }`}
                >
                  <span>{boundAuthProviders.appleLinked ? '✓ Apple ID Холбогдсон' : ' Apple Sign-In Холбох'}</span>
                </button>
              </div>
            </div>

            {/* Official Gacha Probability Disclosure Window (Apple Guideline 3.1.1) */}
            <div className="rounded-xl border border-amber-500/40 bg-slate-900/95 p-4 space-y-3">
              <div>
                <h3 className="text-sm font-black text-amber-300 uppercase">
                  2. Гача Магадлалыг Ил Харуулах Цонх (Apple &amp; Google Дүрэм)
                </h3>
                <p className="text-xs text-slate-400">
                  Авдар нээх цонхон дээрх «ⓘ Магадлал» товчийг дарахад гарах албан ёсны хүснэгт
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 font-mono text-[10px] border-b border-slate-800">
                      <th className="p-2">Зэрэглэл (Tier)</th>
                      <th className="p-2">Алтан / Тамгатай Авдар</th>
                      <th className="p-2">Баталгаат Босго (Pity)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-950/70">
                    <tr>
                      <td className="p-2 font-black text-amber-300">👑 SS Зэрэглэл (Домогт)</td>
                      <td className="p-2 font-mono font-black text-emerald-300">1.50%</td>
                      <td className="p-2 text-[11px] text-amber-200">100 дахь сугалаанд 100%</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-purple-300">⚔️ S Зэрэглэл (Баатарлаг)</td>
                      <td className="p-2 font-mono font-bold text-cyan-300">4.50%</td>
                      <td className="p-2 text-[11px] text-purple-200">50 дахь сугалаанд 100%</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-bold text-sky-300">🛡️ A Зэрэглэл (Ховор)</td>
                      <td className="p-2 font-mono text-slate-200">20.00%</td>
                      <td className="p-2 text-[11px] text-slate-400">10× сугалаа бүрт 1+ A/S</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-emerald-300">🐎 B Зэрэглэл (Туршлагатай)</td>
                      <td className="p-2 font-mono text-slate-300">34.00%</td>
                      <td className="p-2 text-[11px] text-slate-400">Хэлтэрхий + Тоноглол</td>
                    </tr>
                    <tr>
                      <td className="p-2 text-slate-300">🗡️ C Зэрэглэл (Энгийн)</td>
                      <td className="p-2 font-mono text-slate-400">40.00%</td>
                      <td className="p-2 text-[11px] text-slate-400">Хэлтэрхий + Алт</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Ready-to-Publish Privacy Policy & Terms of Service HTML Generator */}
          <div className="xl:col-span-7 rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-400" />
                  3. Google Play &amp; App Store-д Шууд Байршуулах Бэлэн Хуулийн Хуудсууд
                </h3>
                <p className="text-xs text-slate-400">
                  Play Console болон App Store Connect дээр URL холбоосоор оруулах бэлэн HTML файлууд
                </p>
              </div>

              <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
                <button
                  onClick={() => setLegalDocView('PRIVACY_POLICY')}
                  className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
                    legalDocView === 'PRIVACY_POLICY'
                      ? 'bg-purple-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Нууцлалын Бодлого (Privacy Policy)
                </button>
                <button
                  onClick={() => setLegalDocView('TERMS_OF_SERVICE')}
                  className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer ${
                    legalDocView === 'TERMS_OF_SERVICE'
                      ? 'bg-purple-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Үйлчилгээний Нөхцөл (Terms)
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-purple-300">
                {legalDocView === 'PRIVACY_POLICY'
                  ? 'Файл: privacy-policy.html (Account Deletion заалт багтсан)'
                  : 'Файл: terms-of-service.html (Anti-Cheat & Gacha % заалт багтсан)'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleCopy(
                      legalDocView === 'PRIVACY_POLICY'
                        ? privacyPolicyText
                        : termsOfServiceText,
                      'LEGAL_HTML_COPY'
                    )
                  }
                  className="px-3 py-1 rounded bg-purple-500/20 hover:bg-purple-500/35 border border-purple-500/40 text-purple-200 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  {copiedId === 'LEGAL_HTML_COPY' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулсан
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      HTML Хуулах
                    </>
                  )}
                </button>
                <button
                  onClick={() =>
                    handleDownloadTextFile(
                      legalDocView === 'PRIVACY_POLICY'
                        ? 'privacy-policy.html'
                        : 'terms-of-service.html',
                      legalDocView === 'PRIVACY_POLICY'
                        ? privacyPolicyText
                        : termsOfServiceText
                    )
                  }
                  className="px-3 py-1 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black inline-flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  .HTML Файл Татах
                </button>
              </div>
            </div>

            <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto max-h-80">
              {legalDocView === 'PRIVACY_POLICY' ? privacyPolicyText : termsOfServiceText}
            </pre>
          </div>
        </div>
      )}

      {/* =====================================================================
          TAB 6: 6. СОШИАЛ МАРКЕТИНГ БА УРЬДЧИЛСАН БҮРТГЭЛ (PRE-REGISTRATION)
      ===================================================================== */}
      {activeTab === 'PRE_REGISTRATION_MARKETING' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Left 5 Cols: Interactive 10,000 Pre-Registration Milestone Tracker & Reward Claim */}
          <div className="xl:col-span-5 rounded-xl border border-amber-500/40 bg-slate-900/95 p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-black text-amber-300 flex items-center gap-2">
                  <Megaphone className="w-5 h-5" />
                  10,000 Урьдчилсан Бүртгэлийн Аян (Pre-Registration)
                </h3>
                <p className="text-xs text-slate-400">
                  «Эхний 10,000 хүнд Чингис Хааны 70 Хэлтэрхий + 1,000 Gem бэлэглэнэ!»
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-mono font-black">
                {currentPreRegCount.toLocaleString()} / 10,000
              </span>
            </div>

            {/* Interactive Slider to test Pre-Reg Milestone Unlocking */}
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Бүртгүүлсэн тоглогчдын тоо турших:</span>
                <button
                  onClick={() => setCurrentPreRegCount((c) => c + 250)}
                  className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-200 text-[10.5px] font-bold cursor-pointer"
                >
                  +250 Бүртгэл Нэмэх
                </button>
              </div>
              <input
                type="range"
                min={500}
                max={12000}
                step={100}
                value={currentPreRegCount}
                onChange={(e) => setCurrentPreRegCount(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            {/* 4 Milestone Cards */}
            <div className="space-y-2.5">
              {PRE_REGISTRATION_MILESTONES.map((m) => {
                const unlocked = currentPreRegCount >= m.targetCount;
                return (
                  <div
                    key={m.targetCount}
                    className={`p-3 rounded-xl border transition ${
                      unlocked
                        ? 'bg-amber-950/35 border-amber-400 shadow-md'
                        : 'bg-slate-950 border-slate-800 opacity-75'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-white">{m.titleMn}</span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-black ${
                          unlocked
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {unlocked ? '✓ НЭЭГДСЭН!' : `${m.targetCount.toLocaleString()} Хүн`}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-amber-300 mt-1">
                      🎁 {m.rewardsMn}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      {m.keyHighlightMn}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Launch Day In-Game Mail Claim Button */}
            <button
              onClick={() => setPreRegRewardClaimed(true)}
              disabled={currentPreRegCount < 10000}
              className={`w-full py-3 px-4 rounded-xl text-xs font-black border shadow-xl transition cursor-pointer ${
                preRegRewardClaimed
                  ? 'bg-emerald-500 text-slate-950 border-white'
                  : currentPreRegCount >= 10000
                    ? 'bg-gradient-to-r from-amber-400 via-yellow-500 to-orange-500 text-slate-950 border-white animate-pulse'
                    : 'bg-slate-900 text-slate-500 border-slate-800 cursor-not-allowed'
              }`}
            >
              {preRegRewardClaimed
                ? '✅ Чингис Хааны 70 Хэлтэрхий + 1,800 💎 Gem + Алтан Хүрээ Хүлээн Авлаа!'
                : '📬 Нээлтийн Өдрийн Шуудангаас Бүх 4 Шагналыг Хүлээн Авах'}
            </button>
          </div>

          {/* Right 7 Cols: 3-Week TikTok / Facebook Reels Viral Marketing Playbook */}
          <div className="xl:col-span-7 space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
              <h3 className="text-base font-black text-white">
                Тоглоом Гарахаас 2–3 Долоо Хоногийн Өмнөх TikTok &amp; Facebook Reels Контент Төлөвлөгөө
              </h3>
              <p className="text-xs text-slate-400">
                Эхний өдөр л олон мянган идэвхтэй Монгол болон олон улсын тоглогчтой эхлэх бэлэн видео концепцууд
              </p>

              <div className="space-y-3">
                {VIRAL_PRE_LAUNCH_CAMPAIGN_PLAN.map((w, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-mono font-bold">
                        {w.weekLabel}
                      </span>
                      <span className="text-xs font-mono text-cyan-300">{w.channelMn}</span>
                    </div>
                    <h4 className="text-sm font-black text-white">{w.hookHeadlineMn}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-emerald-300">🎬 Видео Бичлэгийн Агуулга:</strong>{' '}
                      {w.videoConceptMn}
                    </p>
                    <div className="p-2 rounded-lg bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 font-bold">
                      📣 Уриалга (CTA): {w.ctaTextMn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
