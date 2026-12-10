import React, { useState } from 'react';
import {
  Folder,
  FileCode,
  Image as ImageIcon,
  Layers,
  Layout,
  CheckSquare,
  Box,
  Sparkles,
  Copy,
  Check,
  ChevronRight,
  Compass,
  Shield,
} from 'lucide-react';

type UnityOrganizerTab =
  | 'card-prefab-anatomy'
  | 'screen-ui-layout'
  | 'project-folder-map'
  | 'binding-csharp-code';

interface CardLayerSpec {
  id: string;
  orderIndex: number;
  unityName: string;
  componentType: string;
  assetPath: string;
  roleTitleMn: string;
  rectTransformSpec: string;
  detailsMn: string;
  highlightColor: string;
}

const CARD_PREFAB_LAYERS: CardLayerSpec[] = [
  {
    id: 'layer-root',
    orderIndex: 0,
    unityName: 'HeroCard_Base (Prefab Root)',
    componentType: 'RectTransform + HistoricalHeroCardView.cs + AsyncSafeButton.cs',
    assetPath: 'Assets/_HistoricalConquerors/Presentation/UI/Cards/Prefabs/HeroCard_Base.prefab',
    roleTitleMn: '00. Картны Үндсэн Контейнер (Prefab Root)',
    rectTransformSpec: 'Width: 380, Height: 540 · Pivot: (0.5, 0.5)',
    detailsMn:
      'Бүх 40 баатрын картыг үүсгэх цорын ганц үндсэн Prefab. C# скрипт нь HeroDataSO-оос зураг, хүрээ, статыг уншиж доторх давхаргуудад автоматаар онооно.',
    highlightColor: '#94A3B8',
  },
  {
    id: 'layer-backplate',
    orderIndex: 1,
    unityName: '├── 01_Img_CardBackplate',
    componentType: 'UnityEngine.UI.Image (RaycastTarget = false)',
    assetPath: 'Assets/_HistoricalConquerors/Art/UI/Cards/Backplates/Tex_Backplate_DarkSlate.png',
    roleTitleMn: '01. Картны Суурь Дэвсгэр (Backplate)',
    rectTransformSpec: 'Stretch-Stretch (Left: 14, Right: 14, Top: 14, Bottom: 14)',
    detailsMn:
      'Баатрын хөрөг зургийн цаана харагдах бараан металл суурь. Хөрөг зураг ачаалж амжаагүй үед эсвэл тунгалаг PNG хөрөг ашиглахад ар талыг дүүргэнэ.',
    highlightColor: '#64748B',
  },
  {
    id: 'layer-portrait',
    orderIndex: 2,
    unityName: '├── 02_Mask_HeroPortraitViewport',
    componentType: 'RectMask2D + child: Img_HeroPortrait (Image)',
    assetPath: 'Assets/_HistoricalConquerors/Art/Heroes/Portraits/Portrait_HERO_001_ChinggisKhan.png',
    roleTitleMn: '02. КАРТНЫ ҮНДСЭН ЗУРАГ БАЙРЛАХ ХЭСЭГ (Hero Portrait)',
    rectTransformSpec: 'Stretch-Stretch (Padding: 18px all around) · Preserve Aspect: ON',
    detailsMn:
      'Баатрын үндсэн хөрөг зураг (Portrait Sprite) ЯГ ЭНД 2-р давхарга дээр байрлана. Хүрээний дотор талд RectMask2D-ээр огтлогдох тул зургийн булан хүрээнээсээ илүү гарч харагдахгүй. Доод хэсэгтээ текстийг тодруулах хар градиент сүүдэртэй (Img_BottomScrim).',
    highlightColor: '#38BDF8',
  },
  {
    id: 'layer-frame',
    orderIndex: 3,
    unityName: '├── 03_Img_CardFrameBorder_Shiny',
    componentType: 'UnityEngine.UI.Image + UICardShineController.cs',
    assetPath: 'Assets/_HistoricalConquerors/Art/UI/CardFrames/Sprite_CardFrame_SS.png',
    roleTitleMn: '03. КАРТНЫ ҮНДСЭН ДИЗАЙН / ХҮРЭЭ (Card Frame + URP Shine Shader)',
    rectTransformSpec: 'Full Stretch (Left: 0, Right: 0, Top: 0, Bottom: 0)',
    detailsMn:
      'Картны үндсэн дизайн буюу гоёмсог металл хүрээ ЯГ ЭНЭ 3-р давхаргад байрлана. Голдоо тунгалаг (Alpha = 0) цонхтой PNG Sprite байх бөгөөд Material нүдэнд нь CardFrameShineURP.shader-тэй материалыг онооно. Ингэснээр 2 секунд тутамд урсах алтан гэрэл зөвхөн энэ хүрээн дээгүүр гүйнэ.',
    highlightColor: '#FBBF24',
  },
  {
    id: 'layer-top-hud',
    orderIndex: 4,
    unityName: '├── 04_Panel_TopBadges (Rarity & Faction)',
    componentType: 'RectTransform + Img_RarityIcon + Img_FactionCrest + Txt_Level',
    assetPath: 'Assets/_HistoricalConquerors/Art/UI/Icons/Rarities/Icon_Rarity_SS.png',
    roleTitleMn: '04. Дээд Булангийн Тэмдэглэгээ (Rarity D–SS, Faction, Level)',
    rectTransformSpec: 'Anchor: Top-Stretch (Height: 64px, Y: -22px)',
    detailsMn:
      'Зүүн дээд буланд Rarity (D, C, B, A, S, SS) болон 4 Faction-ийн сүлд тэмдэг; баруун дээд буланд Баатрын Level (LV.80) болон Ангилал (WARLORD / VANGUARD) байрлана.',
    highlightColor: '#A855F7',
  },
  {
    id: 'layer-bottom-hud',
    orderIndex: 5,
    unityName: '└── 05_Panel_BottomInfoPlate (Stars, Name, Stats)',
    componentType: 'VerticalLayoutGroup + TextMeshProUGUI',
    assetPath: 'Assets/_HistoricalConquerors/Presentation/UI/Fonts/Cinzel-Bold SDF.asset',
    roleTitleMn: '05. Доод Мэдээллийн Самбар (Од 1★–6★, Нэр, Цол, Стат)',
    rectTransformSpec: 'Anchor: Bottom-Stretch (Height: 150px, Y: +18px)',
    detailsMn:
      'Хүрээний хөндлөвч дээр 1★–6★ одны жагсаалт, түүний доор Баатрын нэр ("ЧИНГИС ХААН"), түүхэн цол, мөн ATK / DEF / SPD үндсэн үзүүлэлтүүд TextMeshProUGUI компонентоор харагдана.',
    highlightColor: '#34D399',
  },
];

export const UnityLayoutVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UnityOrganizerTab>(
    'card-prefab-anatomy'
  );
  const [selectedLayerId, setSelectedLayerId] = useState<string>('layer-frame');
  const [selectedScreenZone, setSelectedScreenZone] = useState<
    'missions' | 'cards' | 'campaign' | 'gacha' | 'formation'
  >('missions');
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedLayer =
    CARD_PREFAB_LAYERS.find((l) => l.id === selectedLayerId) ||
    CARD_PREFAB_LAYERS[3];

  const prefabBindingCode = `using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using TMPro;
using HistoricalConquerors.Data.Heroes;

namespace HistoricalConquerors.Presentation.UI.Cards
{
    /// <summary>
    /// HeroCard_Base.prefab дээр суух үндсэн Presenter скрипт.
    /// Картны үндсэн зураг (Portrait), Картны хүрээний дизайн (Frame + URP Shader),
    /// болон Текст мэдээллийг HeroDataSO-оос уншиж зөв давхаргуудад хуваарилна.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HistoricalHeroCardView : MonoBehaviour
    {
        [Header("01 & 02. Картны Суурь ба Үндсэн Хөрөг Зураг (Portrait Layer)")]
        [SerializeField] private Image cardBackplateImage;
        [SerializeField] private Image heroPortraitImage; // <-- КАРТНЫ ҮНДСЭН ЗУРАГ ЭНД ОРНО

        [Header("03. Картны Үндсэн Дизайн / Хүрээ (Frame + URP Shine Shader)")]
        [SerializeField] private Image cardFrameBorderImage; // <-- ХҮРЭЭНИЙ ДИЗАЙН ЭНД ОРНО
        [SerializeField] private UICardShineController shineShaderController;

        [Header("04. Дээд Тэмдэглэгээ (Rarity, Faction, Level, Class)")]
        [SerializeField] private TMP_Text rarityLabelText;
        [SerializeField] private Image factionEmblemImage;
        [SerializeField] private TMP_Text levelAndClassText;

        [Header("05. Доод Мэдээллийн Самбар (Stars, Name, Stats)")]
        [SerializeField] private Transform starContainer;
        [SerializeField] private GameObject starIconPrefab;
        [SerializeField] private TMP_Text heroNameText;
        [SerializeField] private TMP_Text historicalTitleText;
        [SerializeField] private TMP_Text statsSummaryText;

        public void BindCardData(HeroDataSO heroData, int currentLevel, int starCount, Sprite frameSpriteByRarity)
        {
            if (heroData == null)
            {
                Debug.LogError("[HistoricalHeroCardView] HeroDataSO null байна!");
                return;
            }

            // 1. Баатрын үндсэн зургийг 02_Mask_HeroPortraitViewport доторх Image-д оноох
            if (heroPortraitImage != null && heroData.CardPortraitSprite != null)
            {
                heroPortraitImage.sprite = heroData.CardPortraitSprite;
            }

            // 2. Картны хүрээний дизайныг 03_Img_CardFrameBorder_Shiny-д оноож,
            // Rarity-аас хамаарсан 2 секундийн алтан гялбааг тохируулах
            if (cardFrameBorderImage != null && frameSpriteByRarity != null)
            {
                cardFrameBorderImage.sprite = frameSpriteByRarity;
            }

            if (shineShaderController != null)
            {
                shineShaderController.ConfigureByRarity((HeroRarity)heroData.Rarity);
            }

            // 3. Текст болон Стат мэдээллийг шинэчлэх
            if (rarityLabelText != null)
                rarityLabelText.text = heroData.Rarity.ToString();

            if (levelAndClassText != null)
                levelAndClassText.text = $"LV.{currentLevel} · {heroData.HeroClass.ToString().ToUpperInvariant()}";

            if (heroNameText != null)
                heroNameText.text = heroData.DisplayNameMn;

            if (historicalTitleText != null)
                historicalTitleText.text = heroData.HistoricalTitleMn;

            if (statsSummaryText != null)
            {
                var st = heroData.BaseStats;
                statsSummaryText.text = $"ATK {st.Attack} · DEF {st.Defense} · SPD {st.Speed}";
            }
        }
    }
}`;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(prefabBindingCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 bg-slate-950 border-b border-slate-800">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
            <span>UNITY 6 ARCHITECTURE & UI LAYOUT GUIDE</span>
            <span>·</span>
            <span>PREFAB HIERARCHY · MISSIONS · ASSETS</span>
          </div>
          <h2 className="text-base sm:text-lg font-bold text-white font-display tracking-wide">
            Unity 6 Дээрх Зохион Байгуулалт: Картны Дизайн, Үндсэн Зураг ба Даалгаврууд Хаана Байрлах Вэ?
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900 border border-slate-800 rounded-lg">
          {(
            [
              {
                id: 'card-prefab-anatomy',
                label: '1. Картны Prefab Доторх 5 Давхарга',
              },
              {
                id: 'screen-ui-layout',
                label: '2. Тоглоомын Дэлгэц (Даалгавар & Цэс)',
              },
              {
                id: 'project-folder-map',
                label: '3. Unity Project Хавтасны Байршил',
              },
              {
                id: 'binding-csharp-code',
                label: '4. Карт Холбох C# Скрипт',
              },
            ] as { id: UnityOrganizerTab; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-amber-400 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-6">
        {/* TAB 1: CARD PREFAB ANATOMY (WHERE FRAME vs PORTRAIT LIVE IN HIERARCHY) */}
        {activeTab === 'card-prefab-anatomy' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Unity Hierarchy Tree of HeroCard_Base.prefab */}
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-white">
                    Unity Hierarchy: HeroCard_Base.prefab
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Дээрээс доош Z-Order дараалал
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                Unity UI (`Canvas`) дээр хамгийн дээр бичигдсэн объект нь хамгийн цаанаа,
                хамгийн доор бичигдсэн нь хамгийн наанаа харагддаг. Доорх давхарга бүр дээр
                дарж үүргийг нь шалгана уу:
              </p>

              <div className="space-y-1.5">
                {CARD_PREFAB_LAYERS.map((layer) => {
                  const isSelected = layer.id === selectedLayerId;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors flex items-center justify-between gap-2 ${
                        isSelected
                          ? 'bg-amber-500/15 border-amber-400/60 text-white'
                          : 'bg-slate-900/90 border-slate-800/90 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-mono font-semibold truncate">
                          {layer.unityName}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {layer.roleTitleMn}
                        </div>
                      </div>
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: layer.highlightColor }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Visual Layer Breakdown & Selected Layer Inspector */}
            <div className="lg:col-span-7 space-y-4">
              {/* Selected Layer Inspector Card */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-xs font-mono text-amber-400">
                      ДАВХАРГА #{selectedLayer.orderIndex} · INSPECTOR ДЭЛГЭРЭНГҮЙ
                    </span>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {selectedLayer.roleTitleMn}
                    </h3>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 bg-slate-900 border border-slate-700 rounded-md text-slate-200">
                    {selectedLayer.unityName.replace('├── ', '').replace('└── ', '')}
                  </span>
                </div>

                <p className="text-sm text-slate-200 leading-relaxed">
                  {selectedLayer.detailsMn}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-slate-400">Unity Компонентууд:</div>
                    <div className="font-mono text-amber-300">
                      {selectedLayer.componentType}
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                    <div className="text-slate-400">RectTransform Хэмжээ & Anchor:</div>
                    <div className="font-mono text-sky-300">
                      {selectedLayer.rectTransformSpec}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                  <div className="text-slate-400">
                    Unity Project доторх Файлын Зам (Asset Path):
                  </div>
                  <div className="font-mono text-emerald-300 break-all">
                    {selectedLayer.assetPath}
                  </div>
                </div>
              </div>

              {/* Exploded 3-Column Visual Summary of the 3 Core Card Parts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div
                  onClick={() => setSelectedLayerId('layer-portrait')}
                  className="p-3.5 rounded-xl bg-slate-950 border border-sky-500/40 cursor-pointer hover:bg-slate-900 transition-colors space-y-1.5"
                >
                  <div className="font-mono text-sky-400 font-semibold">
                    1. КАРТНЫ ҮНДСЭН ЗУРАГ
                  </div>
                  <div className="font-bold text-white">
                    02_Mask_HeroPortraitViewport
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Чингис хаан, Александр зэрэг 40 баатрын хөрөг зураг хүрээнийхээ <strong>доод талд (2-р давхаргад)</strong> орно.
                  </p>
                </div>

                <div
                  onClick={() => setSelectedLayerId('layer-frame')}
                  className="p-3.5 rounded-xl bg-slate-950 border border-amber-500/50 cursor-pointer hover:bg-slate-900 transition-colors space-y-1.5"
                >
                  <div className="font-mono text-amber-400 font-semibold">
                    2. КАРТНЫ ҮНДСЭН ДИЗАЙН
                  </div>
                  <div className="font-bold text-white">
                    03_Img_CardFrameBorder_Shiny
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Голдоо нүхтэй (Alpha=0) металл хүрээ нь хөрөг зургийнхаа <strong>дээр (3-р давхаргад)</strong> сууж URP Shine шейдерийг ажиллуулна.
                  </p>
                </div>

                <div
                  onClick={() => setSelectedLayerId('layer-bottom-hud')}
                  className="p-3.5 rounded-xl bg-slate-950 border border-emerald-500/40 cursor-pointer hover:bg-slate-900 transition-colors space-y-1.5"
                >
                  <div className="font-mono text-emerald-400 font-semibold">
                    3. ОД, НЭР БА СТАТ БИЧИГЛЭЛ
                  </div>
                  <div className="font-bold text-white">
                    04 & 05_Panel_HUD_Overlay
                  </div>
                  <p className="text-slate-400 leading-relaxed">
                    Хүрээний гялбаанд дарагдахгүйн тулд Rarity тамга, Од (1★–6★), Нэр, Статууд <strong>хамгийн наана (4, 5-р давхаргад)</strong> байрлана.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GAME SCREEN UI LAYOUT (WHERE MISSIONS, CARDS, CAMPAIGN LIVE ON SCREEN) */}
        {activeTab === 'screen-ui-layout' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive 16:9 Mobile Screen Blueprint */}
            <div className="lg:col-span-7 bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white">
                  MainCitadelHub.unity · Тоглоомын Үндсэн Дэлгэцийн Зохион Байгуулалт (16:9 Mobile Safe Area)
                </span>
                <span className="text-[11px] font-mono text-amber-400">
                  Бүс дээр дарж шалгана уу
                </span>
              </div>

              {/* Simulated Mobile Screen Frame */}
              <div className="relative w-full aspect-16/10 bg-slate-900 border-2 border-slate-700 rounded-xl p-3 flex flex-col justify-between overflow-hidden">
                {/* Top Resource Bar */}
                <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-950/90 border border-slate-800 rounded-lg text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-amber-300">LV.45 Хаантан</span>
                    <span className="text-slate-500">·</span>
                    <span className="font-mono text-slate-300">Power: 148,500</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-[11px]">
                    <span className="text-sky-300">Energy: 120/120</span>
                    <span className="text-amber-300">Gold: 450K</span>
                    <span className="text-purple-300">Seals: 2,400</span>
                  </div>
                </div>

                {/* Middle Screen Area: Left Quest Tracker + Center Campaign Portal + Right Events */}
                <div className="grid grid-cols-12 gap-2.5 my-2 flex-1 items-stretch">
                  {/* LEFT: MISSIONS / QUESTS TRACKER */}
                  <button
                    type="button"
                    onClick={() => setSelectedScreenZone('missions')}
                    className={`col-span-4 rounded-lg border p-2.5 text-left flex flex-col justify-between transition-all ${
                      selectedScreenZone === 'missions'
                        ? 'bg-amber-500/20 border-amber-400 shadow-lg'
                        : 'bg-slate-950/85 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-mono font-bold text-amber-300">
                          [ЗҮҮН БҮС] ДААЛГАВАРУУД
                        </span>
                        <CheckSquare className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <div className="text-xs font-bold text-white">
                        UI_MissionTracker_Panel
                      </div>
                      <div className="space-y-1 pt-1 text-[10px] text-slate-300">
                        <div className="p-1.5 rounded bg-slate-900/90 border border-slate-800">
                          ✓ Өдрийн даалгавар: 3 Campaign давах (3/3)
                        </div>
                        <div className="p-1.5 rounded bg-slate-900/90 border border-slate-800">
                          · Эрин үеийн даалгавар: Чингис хааныг Lv.80 болгох
                        </div>
                      </div>
                    </div>
                    <div className="text-[10px] font-mono text-amber-200 pt-1">
                      Дарж MissionBoardModal цонх нээнэ →
                    </div>
                  </button>

                  {/* CENTER: 3D CITADEL & CAMPAIGN / WHAT-IF PORTAL */}
                  <button
                    type="button"
                    onClick={() => setSelectedScreenZone('campaign')}
                    className={`col-span-8 rounded-lg border p-3 text-left flex flex-col justify-between transition-all ${
                      selectedScreenZone === 'campaign'
                        ? 'bg-sky-500/20 border-sky-400 shadow-lg'
                        : 'bg-slate-950/75 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-mono font-bold text-sky-300">
                        [ТӨВ БҮС] ТҮҮХЭН ЭРИН БА ТУЛААНЫ ПОРТАЛ
                      </span>
                      <Compass className="w-4 h-4 text-sky-400" />
                    </div>
                    <div className="my-auto text-center space-y-1">
                      <div className="text-sm font-bold text-white font-display">
                        ERA 3: ДУНДАД ЗУУНЫ ИХ БАЙЛДАН ДАГУУЛАЛТ
                      </div>
                      <p className="text-xs text-slate-300">
                        Historical Campaign · What-If Түүхэн Бус Горим · World Boss · Clan War
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                      <span>Sequential Era Unlock: Era 1 → Era 2 → Era 3</span>
                      <span className="text-sky-300">ТУЛААНД ОРОХ →</span>
                    </div>
                  </button>
                </div>

                {/* BOTTOM NAVIGATION DOCK: HERO CARDS, 3x3 FORMATION, MISSIONS, GACHA */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedScreenZone('cards')}
                    className={`p-2 rounded-lg border text-center transition-all ${
                      selectedScreenZone === 'cards'
                        ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">1. БААТРУУД (40 Карт)</div>
                    <div className="text-[10px] opacity-80 font-mono">
                      UI_HeroRoster_Screen
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedScreenZone('formation')}
                    className={`p-2 rounded-lg border text-center transition-all ${
                      selectedScreenZone === 'formation'
                        ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">2. БҮРЭЛДЭХҮҮН (2×3)</div>
                    <div className="text-[10px] opacity-80 font-mono">
                      UI_Formation2x3_Screen
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedScreenZone('missions')}
                    className={`p-2 rounded-lg border text-center transition-all ${
                      selectedScreenZone === 'missions'
                        ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">3. ДААЛГАВАР (Quests)</div>
                    <div className="text-[10px] opacity-80 font-mono">
                      UI_MissionBoard_Modal
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedScreenZone('gacha')}
                    className={`p-2 rounded-lg border text-center transition-all ${
                      selectedScreenZone === 'gacha'
                        ? 'bg-amber-400 text-slate-950 font-bold border-amber-300'
                        : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">4. ДУУДЛАГА (Gacha)</div>
                    <div className="text-[10px] opacity-80 font-mono">
                      UI_GachaSummon_Screen
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Detailed Explanation of the Selected Screen Zone */}
            <div className="lg:col-span-5 bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-4">
              {selectedScreenZone === 'missions' && (
                <>
                  <div className="text-xs font-mono text-amber-400">
                    ДААЛГАВАРУУД ХААНА БАЙРЛАХ ВЭ? (MISSIONS & QUESTS ARCHITECTURE)
                  </div>
                  <h3 className="text-base font-bold text-white">
                    Даалгаврын Систем (Unity UI + Data + Domain байршил)
                  </h3>
                  <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="font-semibold text-white">
                        1. Дэлгэц дээрх UI Байршил (Canvas Hierarchy):
                      </div>
                      <p>
                        · <strong>Хурдан харах самбар (`UI_MissionTracker_Panel`):</strong> Төв хотын (Main Hub) зүүн талд байнга харагдаж, одоо хийж буй гол 2–3 даалгаврын явцыг (`2/3`) харуулна.
                      </p>
                      <p>
                        · <strong>Үндсэн Даалгаврын Цонх (`UI_MissionBoard_Modal.prefab`):</strong> Доод цэсний <strong>"3. ДААЛГАВАР"</strong> товч эсвэл зүүн самбар дээр дарахад нээгдэнэ. Дотор нь 4 табтай:
                        <br />- <em>Өдрийн даалгавар (Daily Missions)</em>
                        <br />- <em>7 Хоногийн даалгавар (Weekly Missions)</em>
                        <br />- <em>Түүхэн Эрин Үеийн Даалгавар (Era Progression Quests)</em>
                        <br />- <em>Амжилт (Achievements)</em>
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="font-semibold text-white">
                        2. Unity Project Хавтас доторх Байршил:
                      </div>
                      <p className="font-mono text-[11px] text-emerald-300">
                        · Өгөгдөл (ScriptableObject): Assets/_HistoricalConquerors/Data/Missions/
                        <br />· Логик (C# Domain): Assets/_HistoricalConquerors/Domain/Missions/MissionService.cs
                        <br />· UI Prefab: Assets/_HistoricalConquerors/Presentation/UI/Missions/
                      </p>
                    </div>
                  </div>
                </>
              )}

              {selectedScreenZone === 'cards' && (
                <>
                  <div className="text-xs font-mono text-amber-400">
                    КАРТНЫ ЦУГЛУУЛГА ХААНА БАЙРЛАХ ВЭ? (HERO ROSTER & CARD VIEW)
                  </div>
                  <h3 className="text-base font-bold text-white">
                    40 Баатрын Картны Жагсаалт ба Дэлгэрэнгүй Цонх
                  </h3>
                  <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="font-semibold text-white">
                        1. Баатрын Цуглуулгын Дэлгэц (`UI_HeroRoster_Screen`):
                      </div>
                      <p>
                        Доод цэсний <strong>"1. БААТРУУД"</strong> товчоор нээгдэнэ. Дээд хэсэгтээ 4 Faction болон 6 Rarity (`D–SS`) шүүлтүүртэй, голдоо `ScrollRect + GridLayoutGroup` дотор `HeroCard_Base.prefab` картуудыг эгнүүлэн харуулна.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                      <div className="font-semibold text-white">
                        2. Карт дээр дарахад (`UI_HeroDetailUpgrade_Screen`):
                      </div>
                      <p>
                        Тухайн баатрын картыг томруулж харуулах ба баруун талд нь Level Up, Star Up (`1★→6★`), Awakening (`I→V`), Тоноглол (Equipment/Relics) болон Basic/Ultimate ур чадварын мэдээлэл гарна.
                      </p>
                    </div>
                  </div>
                </>
              )}

              {selectedScreenZone === 'formation' && (
                <>
                  <div className="text-xs font-mono text-amber-400">
                    2×3 (УРД 3, ХОЙД 3 = 6 КАРТ) ТАКТИКИЙН БАЙРЛАЛ ХААНА БАЙРЛАХ ВЭ?
                  </div>
                  <h3 className="text-base font-bold text-white">
                    UI_Formation2x3_Screen (6 Баатар өрөх + 1➡️6 Цохилтын дараалал)
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Доод цэсний <strong>"2. БҮРЭЛДЭХҮҮН (2×3)"</strong> товчоор болон тулаан эхлэхийн өмнө нээгдэнэ. Тоглогч 2 эгнээ × 3 багана (Урд 3, Хойд 3 = 6 нүд) дээр баатруудаа байрлуулж: <strong>(1) 3 баганын халхавч</strong>, <strong>(2) Газрын нүдний хүч (Тэргүүн шугам DEF+25%, Хааны Орд Rage 2x, Жигүүр SPD+20%)</strong>, <strong>(3) 1➡️6 цохилтын дараалал</strong> болон <strong>(4) Тулаан дундах Урд ⇄ Хойд сэлгээг</strong> тохируулна.
                  </p>
                </>
              )}

              {selectedScreenZone === 'campaign' && (
                <>
                  <div className="text-xs font-mono text-sky-400">
                    CAMPAIGN БА WHAT-IF ГОРИМ ХААНА БАЙРЛАХ ВЭ?
                  </div>
                  <h3 className="text-base font-bold text-white">
                    UI_CampaignEraMap_Screen (Түүхэн ба What-If Салбарлалт)
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Төв дэлгэцийн портал дээр дарахад нээгдэнэ. Дээд талд нь <strong>"Түүхэн Кампанит Ажил (Historical)"</strong> болон <strong>"Түүхэн Бус Зохиомол Тулаан (What-If)"</strong> гэсэн хоёр тусдаа горимын шилжүүлэгч байрлана (§11). Эрин үеүд нь Sequential буюу өмнөх эриний Боссыг ялсны дараа дараагийн эрин нээгдэнэ.
                  </p>
                </>
              )}

              {selectedScreenZone === 'gacha' && (
                <>
                  <div className="text-xs font-mono text-amber-400">
                    GACHA БА PITY (10 / 30 / 80) ХААНА БАЙРЛАХ ВЭ?
                  </div>
                  <h3 className="text-base font-bold text-white">
                    UI_GachaSummon_Screen (Баатар Дуудах Өргөө)
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Доод цэсний <strong>"4. ДУУДЛАГА"</strong> товчоор орно. Зүүн дээд буланд Pity тоолуур (`10 Pull A+`, `30 Pull S`, `80 Pull SS`) болон Магадлалын Хүснэгт (`100%`), доор нь `1x Summon` ба `10x Summon` товчууд байрлана. Баатар унахад `HeroCard_Base.prefab` нь URP алтан гялбаатайгаар дэлгэцийн голд нээгдэнэ.
                  </p>
                </>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: COMPLETE PROJECT WINDOW FOLDER MAP */}
        {activeTab === 'project-folder-map' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Folder Group 1: Card Design, Frames & Shaders */}
            <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-semibold">
                <Folder className="w-4 h-4" />
                <span>1. КАРТНЫ ҮНДСЭН ДИЗАЙН ХААНА БАЙРЛАХ ВЭ?</span>
              </div>
              <p className="text-xs text-slate-300">
                Картны Prefab, металл хүрээний PNG зураг, URP Shine Shader болон C# контроллер дараах замаар байрлана:
              </p>
              <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
{`Assets/_HistoricalConquerors/
├── Art/UI/CardFrames/
│   ├── Sprite_CardFrame_D.png      # Голдоо Alpha=0
│   ├── Sprite_CardFrame_C.png
│   ├── Sprite_CardFrame_B.png
│   ├── Sprite_CardFrame_A.png
│   ├── Sprite_CardFrame_S.png
│   └── Sprite_CardFrame_SS.png     # Алтан хүрээ
└── Presentation/UI/
    ├── Shaders/
    │   └── CardFrameShineURP.shader
    └── Cards/
        ├── Materials/
        │   └── Mat_CardFrameShineURP.mat
        ├── Prefabs/
        │   └── HeroCard_Base.prefab
        └── Scripts/
            ├── HistoricalHeroCardView.cs
            └── UICardShineController.cs`}
              </pre>
            </div>

            {/* Folder Group 2: Hero Portraits & Hero Data SO */}
            <div className="p-4 rounded-xl bg-slate-950 border border-sky-500/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-semibold">
                <ImageIcon className="w-4 h-4" />
                <span>2. КАРТНЫ ҮНДСЭН ЗУРАГ ХААНА БАЙРЛАХ ВЭ?</span>
              </div>
              <p className="text-xs text-slate-300">
                40 баатрын хөрөг зураг (Portrait Sprites) болон тэдгээрийг карттай холбох `HeroDataSO` файлууд тусдаа хавтсанд байна:
              </p>
              <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
{`Assets/_HistoricalConquerors/
├── Art/Heroes/Portraits/           # [Addressables]
│   ├── SteppeEmpire/
│   │   └── Portrait_001_ChinggisKhan.png
│   ├── ClassicalLegion/
│   │   └── Portrait_002_Alexander.png
│   ├── DesertSultanate/
│   │   └── Portrait_003_Saladin.png
│   └── EasternDynasty/
│       └── Portrait_004_TomoeGozen.png
└── Data/Heroes/
    ├── Scripts/
    │   └── HeroDataSO.cs           # Зургийг ID-тай холбоно
    └── Definitions/                # 40 Баатрын Asset
        ├── Hero_001_ChinggisKhan.asset
        ├── Hero_002_Alexander.asset
        ├── Hero_003_Saladin.asset
        └── Hero_004_TomoeGozen.asset`}
              </pre>
            </div>

            {/* Folder Group 3: Missions, Quests & Campaigns */}
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
                <CheckSquare className="w-4 h-4" />
                <span>3. ДААЛГАВАРУУД (MISSIONS) ХААНА БАЙРЛАХ ВЭ?</span>
              </div>
              <p className="text-xs text-slate-300">
                Даалгаврын өгөгдөл (`Data`), явц тооцоолох логик (`Domain`), болон дэлгэцийн цонх (`Presentation`) 3 давхаргад хуваагдана:
              </p>
              <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto leading-relaxed">
{`Assets/_HistoricalConquerors/
├── Data/Missions/
│   ├── Scripts/
│   │   └── MissionDataSO.cs        # Даалгаврын бүтэц
│   ├── Daily/                      # Өдрийн даалгаврууд
│   ├── EraProgression/             # Эрин үеийн даалгавар
│   └── Achievements/               # Амжилтын жагсаалт
├── Domain/Missions/
│   ├── MissionProgressTracker.cs   # Явц (0/3 -> 3/3)
│   └── MissionRewardClaimService.cs# Давхар шагнал хаагч
└── Presentation/UI/Missions/
    ├── Prefabs/
    │   ├── UI_MissionTracker_Panel.prefab
    │   ├── UI_MissionBoard_Modal.prefab
    │   └── UI_MissionRow_Item.prefab
    └── Scripts/
        └── MissionBoardPresenter.cs`}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 4: READY-TO-USE C# PREFAB PRESENTER CODE */}
        {activeTab === 'binding-csharp-code' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white">
                  HistoricalHeroCardView.cs · Зураг ба Хүрээг Картанд Нийлүүлэгч C# Скрипт
                </h3>
                <p className="text-xs text-slate-400">
                  Энэ скриптийг `HeroCard_Base.prefab` дээр суулгаж, Inspector дээр `02_Img_HeroPortrait` болон `03_Img_CardFrameBorder_Shiny` хоёрыг чирж холбоно.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Хуулагдлаа</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>C# Код Хуулах</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto max-h-[420px]">
              <code>{prefabBindingCode}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
