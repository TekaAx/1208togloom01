import { ShaderConfig } from '../types/shader';
import { hexToNormalizedRgba } from './shaderCodeGenerator';

export interface UnityScriptFile {
  id: string;
  filename: string;
  unityPath: string;
  titleMn: string;
  descriptionMn: string;
  code: string;
}

export function getUnityReadyPrototypeFiles(
  config: ShaderConfig
): UnityScriptFile[] {
  const rgba = hexToNormalizedRgba(config.shineColor);

  const shaderCode = `Shader "Custom/UI/CardShine"
{
    Properties
    {
        [PerRendererData] _MainTex ("Sprite Texture", 2D) = "white" {}
        _Color ("Tint", Color) = (1, 1, 1, 1)

        [Header(Card Frame Shine Settings)]
        [HDR] _ShineColor ("Shine Color (Гэрлийн өнгө)", Color) = (${rgba.r}, ${rgba.g}, ${rgba.b}, 1.0)
        _ShineIntensity ("Shine Intensity (Гэрлийн хүч)", Range(0.0, 6.0)) = ${config.shineIntensity.toFixed(2)}
        _ShineInterval ("Cycle Interval Sec (Давтамж сек)", Range(0.5, 10.0)) = ${config.shineInterval.toFixed(2)}
        _ShineSpeed ("Sweep Speed (Урсах хурд)", Range(0.2, 8.0)) = ${config.shineSpeed.toFixed(2)}
        _ShineAngle ("Diagonal Angle Deg (Ташуу өнцөг)", Range(0.0, 180.0)) = ${config.shineAngle.toFixed(1)}
        _ShineWidth ("Beam Width (Цацрагийн өргөн)", Range(0.02, 0.5)) = ${config.shineWidth.toFixed(3)}
        _ShineSoftness ("Edge Softness (Ирмэг зөөлрөлт)", Range(0.005, 0.3)) = ${config.shineSoftness.toFixed(3)}
        _SecondaryRay ("Secondary Glint (Давхар туяа)", Range(0.0, 1.0)) = ${config.secondaryRay.toFixed(2)}

        [Header(Unity UI Stencil and Mask)]
        _StencilComp ("Stencil Comparison", Float) = 8
        _Stencil ("Stencil ID", Float) = 0
        _StencilOp ("Stencil Operation", Float) = 0
        _StencilWriteMask ("Stencil Write Mask", Float) = 255
        _StencilReadMask ("Stencil Read Mask", Float) = 255
        _ColorMask ("Color Mask", Float) = 15
        [Toggle(UNITY_UI_ALPHACLIP)] _UseUIAlphaClip ("Use Alpha Clip", Float) = 0
    }

    SubShader
    {
        Tags
        {
            "Queue" = "Transparent"
            "IgnoreProjector" = "True"
            "RenderType" = "Transparent"
            "RenderPipeline" = "UniversalPipeline"
            "PreviewType" = "Plane"
            "CanUseSpriteAtlas" = "True"
        }

        Stencil
        {
            Ref [_Stencil]
            Comp [_StencilComp]
            Pass [_StencilOp]
            ReadMask [_StencilReadMask]
            WriteMask [_StencilWriteMask]
        }

        Cull Off
        Lighting Off
        ZWrite Off
        ZTest [unity_GUIZTestMode]
        Blend SrcAlpha OneMinusSrcAlpha
        ColorMask [_ColorMask]

        Pass
        {
            Name "UICardShinePass"

            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma target 2.0

            #pragma multi_compile_local _ UNITY_UI_CLIP_RECT
            #pragma multi_compile_local _ UNITY_UI_ALPHACLIP

            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            struct Attributes
            {
                float4 positionOS : POSITION;
                float4 color      : COLOR;
                float2 uv         : TEXCOORD0;
                UNITY_VERTEX_INPUT_INSTANCE_ID
            };

            struct Varyings
            {
                float4 positionCS : SV_POSITION;
                float4 color      : COLOR;
                float2 uv         : TEXCOORD0;
                float4 positionOS : TEXCOORD1;
                UNITY_VERTEX_OUTPUT_STEREO
            };

            TEXTURE2D(_MainTex);
            SAMPLER(sampler_MainTex);

            CBUFFER_START(UnityPerMaterial)
                float4 _MainTex_ST;
                half4 _Color;
                half4 _ShineColor;
                half _ShineIntensity;
                float _ShineInterval;
                float _ShineSpeed;
                float _ShineAngle;
                float _ShineWidth;
                float _ShineSoftness;
                half _SecondaryRay;
                float4 _ClipRect;
            CBUFFER_END

            inline half ComputeUIClipRect(float2 posOS, float4 clipRect)
            {
                float2 inside = step(clipRect.xy, posOS.xy) * step(posOS.xy, clipRect.zw);
                return (half)(inside.x * inside.y);
            }

            Varyings vert(Attributes input)
            {
                Varyings output;
                UNITY_SETUP_INSTANCE_ID(input);
                UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(output);

                output.positionOS = input.positionOS;
                output.positionCS = TransformObjectToHClip(input.positionOS.xyz);
                output.uv = TRANSFORM_TEX(input.uv, _MainTex);
                output.color = input.color * _Color;
                return output;
            }

            half4 frag(Varyings input) : SV_Target
            {
                half4 texColor = SAMPLE_TEXTURE2D(_MainTex, sampler_MainTex, input.uv);
                half4 baseColor = texColor * input.color;

                float angleRad = radians(_ShineAngle);
                float2 shineDir = float2(cos(angleRad), sin(angleRad));

                float2 centeredUV = input.uv - 0.5;
                float proj = dot(centeredUV, shineDir);

                float interval = max(0.1, _ShineInterval);
                float cycleTime = fmod(_Time.y, interval);
                float sweepPos = -1.0 + (cycleTime * _ShineSpeed);

                float distMain = abs(proj - sweepPos);
                float halfWidth = _ShineWidth * 0.5;
                float mainBeam = 1.0 - smoothstep(halfWidth, halfWidth + _ShineSoftness, distMain);

                float distSecondary = abs(proj - (sweepPos - _ShineWidth * 0.85));
                float secondaryBeam = (1.0 - smoothstep(0.008, 0.008 + _ShineSoftness * 0.5, distSecondary)) * _SecondaryRay;

                half totalShineMask = saturate(mainBeam + secondaryBeam);
                half3 shineContribution = _ShineColor.rgb * (_ShineColor.a * _ShineIntensity * totalShineMask);

                // Зөвхөн CardFrame-ийн зурагтай (texColor.a > 0) хэсэг дээр гэрэл нэмнэ
                half3 finalRGB = baseColor.rgb + shineContribution * texColor.a;
                half4 finalColor = half4(finalRGB, baseColor.a);

                #ifdef UNITY_UI_CLIP_RECT
                finalColor.a *= ComputeUIClipRect(input.positionOS.xy, _ClipRect);
                #endif

                #ifdef UNITY_UI_ALPHACLIP
                clip(finalColor.a - 0.001);
                #endif

                return finalColor;
            }
            ENDHLSL
        }
    }
}`;

  const heroDataCode = `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.Heroes
{
    public enum HeroRarity { D = 0, C = 1, B = 2, A = 3, S = 4, SS = 5 }
    public enum HeroFaction { SteppeEmpire = 0, ClassicalLegion = 1, EasternDynasty = 2, DesertSultanate = 3 }
    public enum HeroClass { Vanguard = 0, Striker = 1, Warlord = 2, Marksman = 3, Tactician = 4 }

    [Serializable]
    public struct HeroStats
    {
        [Min(1)] public int HP;
        [Min(1)] public int ATK;
        [Min(0)] public int DEF;
        [Range(50, 300)] public int SPD;
    }

    /// <summary>
    /// Assets/Data/Heroes/ дотор хадгалагдах ScriptableObject.
    /// Жишээ нь: GenghisKhan.asset, KublaiKhan.asset, Subutai.asset
    /// </summary>
    [CreateAssetMenu(fileName = "NewHeroData", menuName = "Historical Conquerors/Hero Data")]
    public sealed class HeroData : ScriptableObject
    {
        [Header("1. Үндсэн Мэдээлэл (Identity)")]
        [SerializeField] private string heroId = "HERO_001";
        [SerializeField] private string heroName = "Чингис Хаан";
        [SerializeField] private string heroTitle = "Их Монгол Улсын Эзэн Хаан";
        [SerializeField] private HeroFaction faction = HeroFaction.SteppeEmpire;
        [SerializeField] private HeroRarity rarity = HeroRarity.SS;
        [SerializeField] private HeroClass heroClass = HeroClass.Warlord;

        [Header("2. Progression (Түвшин ба Од)")]
        [Range(1, 100)]
        [SerializeField] private int defaultLevel = 80;
        [Range(1, 6)]
        [SerializeField] private int starLevel = 6;
        [Range(0, 5)]
        [SerializeField] private int awakeningLevel = 5;

        [Header("3. Үндсэн Үзүүлэлт (Base Stats)")]
        [SerializeField] private HeroStats baseStats = new HeroStats
        {
            HP = 18450,
            ATK = 2680,
            DEF = 1420,
            SPD = 148
        };

        [Header("4. Чадвар (Basic & Ultimate)")]
        [SerializeField] private string basicAttackName = "Хар Сүлдийн Зарлиг";
        [TextArea(2, 3)]
        [SerializeField] private string basicAttackDesc = "Дайсны 1 баганын 3 нүдийг нэвт цохиж ATK-ийн 135% хохирол учруулна.";
        [SerializeField] private string ultimateSkillName = "Тэнгэрийн Ташуур";
        [TextArea(2, 4)]
        [SerializeField] private string ultimateSkillDesc = "Дайсны 3x3 бүх нүдэнд ATK-ийн 260% хохирол өгч, багийн SPD +20%, ATK +25% нэмнэ.";

        [Header("5. Зургийн Эх Сурвалж (Art Assets)")]
        [SerializeField] private Sprite portraitSprite;
        [SerializeField] private Sprite cardFrameSprite;
        [SerializeField] private Sprite factionIconSprite;
        [SerializeField] private Sprite skillIconSprite;

        public string HeroId => heroId;
        public string HeroName => heroName;
        public string HeroTitle => heroTitle;
        public HeroFaction Faction => faction;
        public HeroRarity Rarity => rarity;
        public HeroClass Class => heroClass;
        public int DefaultLevel => defaultLevel;
        public int StarLevel => starLevel;
        public int AwakeningLevel => awakeningLevel;
        public HeroStats BaseStats => baseStats;
        public string BasicAttackName => basicAttackName;
        public string BasicAttackDesc => basicAttackDesc;
        public string UltimateSkillName => ultimateSkillName;
        public string UltimateSkillDesc => ultimateSkillDesc;
        public Sprite PortraitSprite => portraitSprite;
        public Sprite CardFrameSprite => cardFrameSprite;
        public Sprite FactionIconSprite => factionIconSprite;
        public Sprite SkillIconSprite => skillIconSprite;

        public bool Validate(out List<string> errors)
        {
            errors = new List<string>();
            if (string.IsNullOrWhiteSpace(heroId))
                errors.Add("HeroId хоосон байж болохгүй.");
            if (string.IsNullOrWhiteSpace(heroName))
                errors.Add($"[{heroId}] HeroName хоосон байна.");
            if (baseStats.HP <= 0)
                errors.Add($"[{heroId}] HP > 0 байх ёстой.");
            if (baseStats.ATK <= 0)
                errors.Add($"[{heroId}] ATK > 0 байх ёстой.");
            if (baseStats.DEF < 0)
                errors.Add($"[{heroId}] DEF >= 0 байх ёстой.");
            if (baseStats.SPD < 50 || baseStats.SPD > 300)
                errors.Add($"[{heroId}] SPD [50..300] хооронд байх ёстой.");
            return errors.Count == 0;
        }
    }
}`;

  const heroCardViewCode = `using System;
using UnityEngine;
using UnityEngine.UI;
using TMPro;
using HistoricalConquerors.Heroes;

namespace HistoricalConquerors.UI
{
    /// <summary>
    /// Prefabs/Cards/HeroCard.prefab дээр суух үндсэн скрипт.
    /// Нэг Prefab-ийг 40 баатарт дахин ашиглана.
    /// Shine Material нь зөвхөн CardFrame Image дээр ажиллана.
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HeroCardView : MonoBehaviour
    {
        [Header("1–4. Картны Визуал Давхаргууд")]
        [SerializeField] private Image cardBackground;
        [SerializeField] private Image heroPortrait;
        [SerializeField] private Image cardFrame; // Зөвхөн энэ дээр Shine Material байна
        [SerializeField] private Image rarityEffect;

        [Header("5–7. Дээд ба Нэрний Хэсэг")]
        [SerializeField] private TMP_Text heroNameText;
        [SerializeField] private Image factionIcon;
        [SerializeField] private TMP_Text levelAndStarsText;

        [Header("8. StatsPanel (HP / ATK / DEF / SPD)")]
        [SerializeField] private TMP_Text hpText;
        [SerializeField] private TMP_Text atkText;
        [SerializeField] private TMP_Text defText;
        [SerializeField] private TMP_Text spdText;

        [Header("9–10. Чадвар ба Дарах Товч")]
        [SerializeField] private Image skillIcon;
        [SerializeField] private TMP_Text skillNameText;
        [SerializeField] private Button cardClickArea;

        private HeroData _boundHero;
        private Material _runtimeShineMat;
        private float _lastClickTime;
        private const float ClickDebounceSeconds = 0.25f;

        private static readonly int ShineColorId     = Shader.PropertyToID("_ShineColor");
        private static readonly int ShineIntensityId = Shader.PropertyToID("_ShineIntensity");
        private static readonly int ShineIntervalId  = Shader.PropertyToID("_ShineInterval");
        private static readonly int ShineSpeedId     = Shader.PropertyToID("_ShineSpeed");

        public event Action<HeroData> OnCardSelected;

        private void Awake()
        {
            if (cardClickArea != null)
            {
                cardClickArea.onClick.AddListener(HandleCardClicked);
            }
            EnsureUniqueFrameMaterial();
        }

        private void EnsureUniqueFrameMaterial()
        {
            if (!Application.isPlaying || cardFrame == null || cardFrame.material == null)
                return;

            if (_runtimeShineMat == null && cardFrame.material.shader.name.Contains("CardShine"))
            {
                _runtimeShineMat = new Material(cardFrame.material);
                cardFrame.material = _runtimeShineMat;
            }
        }

        public void SetupCard(HeroData data)
        {
            if (data == null)
            {
                Debug.LogWarning("[HeroCardView] HeroData null байна.");
                return;
            }

            _boundHero = data;

            // HeroPortrait нь ямар ч Shine Material-гүй энгийн UI Image байна
            if (heroPortrait != null)
            {
                heroPortrait.material = null;
                if (data.PortraitSprite != null)
                    heroPortrait.sprite = data.PortraitSprite;
            }

            if (cardFrame != null && data.CardFrameSprite != null)
            {
                cardFrame.sprite = data.CardFrameSprite;
            }

            if (heroNameText != null)
                heroNameText.text = data.HeroName;

            if (factionIcon != null && data.FactionIconSprite != null)
                factionIcon.sprite = data.FactionIconSprite;

            if (levelAndStarsText != null)
            {
                string stars = new string('★', Mathf.Clamp(data.StarLevel, 1, 6));
                levelAndStarsText.text = $"Lv.{data.DefaultLevel}  {stars}  [{data.Rarity}]";
            }

            var st = data.BaseStats;
            if (hpText != null)  hpText.text  = $"HP {st.HP}";
            if (atkText != null) atkText.text = $"ATK {st.ATK}";
            if (defText != null) defText.text = $"DEF {st.DEF}";
            if (spdText != null) spdText.text = $"SPD {st.SPD}";

            if (skillIcon != null && data.SkillIconSprite != null)
                skillIcon.sprite = data.SkillIconSprite;

            if (skillNameText != null)
                skillNameText.text = data.UltimateSkillName;

            ApplyRarityShineStyle(data.Rarity);
        }

        private void ApplyRarityShineStyle(HeroRarity rarity)
        {
            Color frameTint = GetRarityColor(rarity);

            if (rarityEffect != null)
            {
                rarityEffect.color = new Color(frameTint.r, frameTint.g, frameTint.b, 0.25f);
            }

            Material mat = _runtimeShineMat != null
                ? _runtimeShineMat
                : (cardFrame != null ? cardFrame.material : null);

            if (mat != null && mat.HasProperty(ShineColorId))
            {
                mat.SetColor(ShineColorId, frameTint);
                mat.SetFloat(ShineIntensityId, rarity >= HeroRarity.S ? ${config.shineIntensity.toFixed(2)}f : 1.5f);
                mat.SetFloat(ShineIntervalId, ${config.shineInterval.toFixed(2)}f);
                mat.SetFloat(ShineSpeedId, ${config.shineSpeed.toFixed(2)}f);
            }
            else if (cardFrame != null)
            {
                cardFrame.color = frameTint;
            }
        }

        public static Color GetRarityColor(HeroRarity rarity)
        {
            switch (rarity)
            {
                case HeroRarity.SS: return new Color(1.00f, 0.84f, 0.31f, 1f); // Алтан шаргал
                case HeroRarity.S:  return new Color(0.96f, 0.62f, 0.04f, 1f); // Улбар алт
                case HeroRarity.A:  return new Color(0.66f, 0.33f, 0.97f, 1f); // Нил ягаан
                case HeroRarity.B:  return new Color(0.22f, 0.74f, 0.97f, 1f); // Цэнхэр
                case HeroRarity.C:  return new Color(0.20f, 0.83f, 0.60f, 1f); // Ногоон
                default:            return new Color(0.58f, 0.64f, 0.72f, 1f); // Саарал
            }
        }

        private void HandleCardClicked()
        {
            if (Time.unscaledTime - _lastClickTime < ClickDebounceSeconds)
                return;

            _lastClickTime = Time.unscaledTime;

            if (_boundHero != null)
            {
                OnCardSelected?.Invoke(_boundHero);
            }
        }

        private void OnDestroy()
        {
            if (cardClickArea != null)
            {
                cardClickArea.onClick.RemoveListener(HandleCardClicked);
            }
            if (_runtimeShineMat != null)
            {
                Destroy(_runtimeShineMat);
            }
        }
    }
}`;

  const questSystemCode = `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.Quests
{
    public enum QuestCategory
    {
        Daily = 0,
        Weekly = 1,
        Main = 2,
        Achievement = 3
    }

    public enum QuestRewardType
    {
        Gold = 0,
        Gems = 1,
        HeroShard = 2,
        RelicMaterial = 3
    }

    /// <summary>
    /// Assets/Data/Quests/ дотор хадгалагдах даалгаврын өгөгдөл (ScriptableObject).
    /// UI болон Logic-оос бүрэн тусгаарлагдсан.
    /// </summary>
    [CreateAssetMenu(fileName = "NewQuestData", menuName = "Historical Conquerors/Quest Data")]
    public sealed class QuestData : ScriptableObject
    {
        [SerializeField] private string questId = "QUEST_DAILY_001";
        [SerializeField] private string titleMn = "3 тулаанд оролц";
        [SerializeField] private QuestCategory category = QuestCategory.Daily;
        [Min(1)]
        [SerializeField] private int targetCount = 3;
        [SerializeField] private QuestRewardType rewardType = QuestRewardType.Gold;
        [Min(1)]
        [SerializeField] private int rewardAmount = 500;

        public string QuestId => questId;
        public string TitleMn => titleMn;
        public QuestCategory Category => category;
        public int TargetCount => Mathf.Max(1, targetCount);
        public QuestRewardType RewardType => rewardType;
        public int RewardAmount => Mathf.Max(1, rewardAmount);
    }

    /// <summary>
    /// Runtime үеийн даалгаврын явц болон давхар шагнал авалтыг (Duplicate Claim)
    /// хаах цэвэр C# сервис (Scripts/Quests/QuestProgressTracker.cs).
    /// </summary>
    [Serializable]
    public sealed class QuestRuntimeState
    {
        public string QuestId;
        public int CurrentProgress;
        public int TargetCount;
        public bool IsRewardClaimed;

        public bool IsCompleted => CurrentProgress >= TargetCount;
        public bool CanClaim => IsCompleted && !IsRewardClaimed;
    }

    public sealed class QuestProgressTracker
    {
        private readonly Dictionary<string, QuestRuntimeState> _states = new Dictionary<string, QuestRuntimeState>();

        public void RegisterQuest(QuestData data, int initialProgress = 0)
        {
            if (data == null || string.IsNullOrWhiteSpace(data.QuestId))
                throw new ArgumentException("QuestData хүчингүй байна.");

            _states[data.QuestId] = new QuestRuntimeState
            {
                QuestId = data.QuestId,
                CurrentProgress = Mathf.Clamp(initialProgress, 0, data.TargetCount),
                TargetCount = data.TargetCount,
                IsRewardClaimed = false
            };
        }

        public QuestRuntimeState GetState(string questId)
        {
            if (string.IsNullOrWhiteSpace(questId) || !_states.TryGetValue(questId, out var state))
                return null;
            return state;
        }

        public void AddProgress(string questId, int delta = 1)
        {
            if (delta <= 0 || !_states.TryGetValue(questId, out var state))
                return;

            if (state.IsRewardClaimed)
                return;

            state.CurrentProgress = Mathf.Clamp(state.CurrentProgress + delta, 0, state.TargetCount);
        }

        public bool TryClaimReward(QuestData data, out int grantedAmount, out QuestRewardType grantedType)
        {
            grantedAmount = 0;
            grantedType = QuestRewardType.Gold;

            if (data == null || !_states.TryGetValue(data.QuestId, out var state))
                return false;

            // Давхар шагнал авахаас сэргийлэх (Idempotency Check)
            if (!state.CanClaim)
                return false;

            state.IsRewardClaimed = true;
            grantedAmount = data.RewardAmount;
            grantedType = data.RewardType;
            return true;
        }
    }
}`;

  const homeUIManagerCode = `using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using TMPro;
using HistoricalConquerors.Heroes;
using HistoricalConquerors.Quests;

namespace HistoricalConquerors.UI
{
    /// <summary>
    /// 02_Home.unity Scene-ийн Canvas (1080 x 1920 Portrait) доторх бүх Panel-уудыг удирдах төв контроллер.
    /// Эхний Prototype-ийн 6 зорилгыг бүрэн хангана:
    /// 1. Home дэлгэц  2. Чингис хааны карт  3. Алтан хүрээний Shine
    /// 4. Hero Details  5. Daily Quests       6. 1080x1920 Portrait зохион байгуулалт
    /// </summary>
    [DisallowMultipleComponent]
    public sealed class HomeUIManager : MonoBehaviour
    {
        [Header("Home Scene Canvas Panels (7 Үндсэн Бүс)")]
        [SerializeField] private GameObject topBarPanel;
        [SerializeField] private GameObject playerProfilePanel;
        [SerializeField] private GameObject mainNavigationPanel;
        [SerializeField] private GameObject heroCollectionPanel;
        [SerializeField] private GameObject heroDetailsPanel;
        [SerializeField] private GameObject questPanel;
        [SerializeField] private GameObject eventPanel;
        [SerializeField] private GameObject bottomNavigationPanel;
        [SerializeField] private GameObject popupLayer;

        [Header("TopBar Валютын Текстүүд")]
        [SerializeField] private TMP_Text goldText;
        [SerializeField] private TMP_Text gemsText;
        [SerializeField] private TMP_Text playerLevelText;

        [Header("Hero Card & Hero Details Элементүүд")]
        [SerializeField] private HeroCardView featuredHeroCard;
        [SerializeField] private List<HeroData> heroRoster = new List<HeroData>();
        [SerializeField] private TMP_Text detailHeroNameText;
        [SerializeField] private TMP_Text detailHeroTitleText;
        [SerializeField] private TMP_Text detailStatsText;
        [SerializeField] private TMP_Text detailSkillsText;
        [SerializeField] private Image detailPortraitImage;

        [Header("Quest Panel & Popup Элементүүд")]
        [SerializeField] private List<QuestData> initialQuests = new List<QuestData>();
        [SerializeField] private TMP_Text popupMessageText;

        private readonly QuestProgressTracker _questTracker = new QuestProgressTracker();
        private int _gold = 25000;
        private int _gems = 1200;

        private void Start()
        {
            InitializeQuests();
            RefreshTopBar();

            if (featuredHeroCard != null && heroRoster.Count > 0)
            {
                featuredHeroCard.SetupCard(heroRoster[0]);
                featuredHeroCard.OnCardSelected += OpenHeroDetails;
            }

            ShowHomeView();
        }

        private void InitializeQuests()
        {
            foreach (var q in initialQuests)
            {
                if (q != null)
                {
                    _questTracker.RegisterQuest(q, q.TargetCount); // Тестлэхэд бэлэн (3/3)
                }
            }
        }

        private void RefreshTopBar()
        {
            if (goldText != null) goldText.text = $"Алт: {_gold:N0}";
            if (gemsText != null) gemsText.text = $"Эрдэнэ: {_gems:N0}";
            if (playerLevelText != null) playerLevelText.text = "Lv.25 Хаантан";
        }

        public void ShowHomeView()
        {
            SetActiveSafe(mainNavigationPanel, true);
            SetActiveSafe(heroCollectionPanel, true);
            SetActiveSafe(eventPanel, true);
            SetActiveSafe(heroDetailsPanel, false);
            SetActiveSafe(questPanel, false);
            SetActiveSafe(popupLayer, false);
        }

        public void OpenHeroDetails(HeroData hero)
        {
            if (hero == null) return;

            SetActiveSafe(heroDetailsPanel, true);

            if (detailHeroNameText != null)
                detailHeroNameText.text = $"{hero.HeroName} [{hero.Rarity}]";

            if (detailHeroTitleText != null)
                detailHeroTitleText.text = $"{hero.HeroTitle} · {hero.Class}";

            if (detailPortraitImage != null && hero.PortraitSprite != null)
                detailPortraitImage.sprite = hero.PortraitSprite;

            var st = hero.BaseStats;
            if (detailStatsText != null)
            {
                detailStatsText.text =
                    $"HP: {st.HP:N0}   |   ATK: {st.ATK:N0}\\n" +
                    $"DEF: {st.DEF:N0}  |   SPD: {st.SPD}";
            }

            if (detailSkillsText != null)
            {
                detailSkillsText.text =
                    $"• Үндсэн довтолгоо ({hero.BasicAttackName}):\\n  {hero.BasicAttackDesc}\\n\\n" +
                    $"• Тусгай чадвар ({hero.UltimateSkillName}):\\n  {hero.UltimateSkillDesc}";
            }
        }

        public void CloseHeroDetails()
        {
            SetActiveSafe(heroDetailsPanel, false);
        }

        public void ToggleQuestPanel(bool open)
        {
            SetActiveSafe(questPanel, open);
        }

        public void ClaimFirstQuestReward()
        {
            if (initialQuests.Count == 0 || initialQuests[0] == null) return;

            var q = initialQuests[0];
            if (_questTracker.TryClaimReward(q, out int amount, out var type))
            {
                if (type == QuestRewardType.Gold) _gold += amount;
                else if (type == QuestRewardType.Gems) _gems += amount;

                RefreshTopBar();
                ShowPopup($"Даалгавар биеллээ!\\n+{amount} {type} шагнал авлаа.");
            }
            else
            {
                ShowPopup("Энэ даалгаврын шагналыг аль хэдийн авсан байна.");
            }
        }

        public void ShowPopup(string message)
        {
            if (popupMessageText != null)
                popupMessageText.text = message;
            SetActiveSafe(popupLayer, true);
        }

        public void ClosePopup()
        {
            SetActiveSafe(popupLayer, false);
        }

        private static void SetActiveSafe(GameObject obj, bool active)
        {
            if (obj != null && obj.activeSelf != active)
                obj.SetActive(active);
        }

        private void OnDestroy()
        {
            if (featuredHeroCard != null)
                featuredHeroCard.OnCardSelected -= OpenHeroDetails;
        }
    }
}`;

  const editorAutoSetupCode = `#if UNITY_EDITOR
using System.IO;
using UnityEditor;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using TMPro;
using HistoricalConquerors.Heroes;
using HistoricalConquerors.Quests;
using HistoricalConquerors.UI;

namespace HistoricalConquerors.EditorTools
{
    /// <summary>
    /// Unity 6 дээр "Assets/Editor/HistoricalConquerorsAutoSetup.cs" нэрээр хуулж тавихад
    /// дээд цэсэнд "Historical Conquerors -> 1-Click Auto Setup Prototype" цэс үүсгэнэ.
    /// Дарахад бүх хавтас, 4 Scene, GenghisKhan.asset, HeroCard.prefab болон
    /// 1080x1920 Portrait 02_Home UI-г автоматаар угсарна!
    /// </summary>
    public static class HistoricalConquerorsAutoSetup
    {
        private static readonly string[] RequiredFolders = new[]
        {
            "Assets/_Project",
            "Assets/Art/Characters/Portraits",
            "Assets/Art/Characters/FullBody",
            "Assets/Art/CardFrames/Rarity",
            "Assets/Art/Backgrounds",
            "Assets/Art/Icons/Stats",
            "Assets/Art/Icons/Skills",
            "Assets/Art/Effects",
            "Assets/Audio",
            "Assets/Materials/UI",
            "Assets/Materials/Characters",
            "Assets/Prefabs/Cards",
            "Assets/Prefabs/UI",
            "Assets/Prefabs/Battle",
            "Assets/Scenes",
            "Assets/Scripts/Core",
            "Assets/Scripts/UI",
            "Assets/Scripts/Heroes",
            "Assets/Scripts/Quests",
            "Assets/Scripts/Combat",
            "Assets/Scripts/Campaign",
            "Assets/Scripts/Gacha",
            "Assets/Scripts/Inventory",
            "Assets/Scripts/SaveSystem",
            "Assets/Data/Heroes",
            "Assets/Data/Rarities",
            "Assets/Data/Skills",
            "Assets/Data/Quests/DailyQuests",
            "Assets/Data/Quests/WeeklyQuests",
            "Assets/Data/Quests/MainQuests",
            "Assets/Data/Quests/AchievementQuests",
            "Assets/Data/Campaigns",
            "Assets/Data/Items",
            "Assets/Shaders/UI",
            "Assets/Fonts",
            "Assets/Resources",
            "Assets/Settings",
            "Assets/Tests"
        };

        [MenuItem("Historical Conquerors/1. Бүх Хавтас, Карт Prefab ба Home UI Автоматаар Үүсгэх")]
        public static void RunFullPrototypeSetup()
        {
            CreateAllProjectFolders();
            Material shineMat = CreateOrLoadShineMaterial();
            HeroData genghisAsset = CreateOrLoadGenghisKhanAsset();
            QuestData dailyQuestAsset = CreateOrLoadSampleQuestAsset();
            GameObject heroCardPrefab = CreateHeroCardPrefab(shineMat);
            CreateScenesAndBuildHomeUI(heroCardPrefab, genghisAsset, dailyQuestAsset);

            AssetDatabase.SaveAssets();
            AssetDatabase.Refresh();
            EditorUtility.DisplayDialog(
                "Historical Conquerors · Амжилттай!",
                "1. Бүх хавтас үүслээ.\\n" +
                "2. GenghisKhan.asset ба DailyQuest үүслээ.\\n" +
                "3. HeroCard.prefab (Shine Material-тай) үүслээ.\\n" +
                "4. 02_Home.unity (1080x1920 Portrait) нээгдлээ.\\n\\n" +
                "Одоо Unity-ийн PLAY товчийг дарж шууд туршина уу!",
                "Ойлголоо"
            );
        }

        private static void CreateAllProjectFolders()
        {
            foreach (string path in RequiredFolders)
            {
                if (!Directory.Exists(path))
                {
                    Directory.CreateDirectory(path);
                }
            }
            AssetDatabase.Refresh();
        }

        private static Material CreateOrLoadShineMaterial()
        {
            const string matPath = "Assets/Materials/UI/M_CardShine_Default.mat";
            Material existing = AssetDatabase.LoadAssetAtPath<Material>(matPath);
            if (existing != null) return existing;

            Shader shader = Shader.Find("Custom/UI/CardShine");
            if (shader == null)
                shader = Shader.Find("UI/Default");

            Material mat = new Material(shader);
            AssetDatabase.CreateAsset(mat, matPath);
            return mat;
        }

        private static HeroData CreateOrLoadGenghisKhanAsset()
        {
            const string assetPath = "Assets/Data/Heroes/GenghisKhan.asset";
            HeroData existing = AssetDatabase.LoadAssetAtPath<HeroData>(assetPath);
            if (existing != null) return existing;

            HeroData data = ScriptableObject.CreateInstance<HeroData>();
            AssetDatabase.CreateAsset(data, assetPath);
            return data;
        }

        private static QuestData CreateOrLoadSampleQuestAsset()
        {
            const string questPath = "Assets/Data/Quests/DailyQuests/Quest_Daily_3Battles.asset";
            QuestData existing = AssetDatabase.LoadAssetAtPath<QuestData>(questPath);
            if (existing != null) return existing;

            QuestData quest = ScriptableObject.CreateInstance<QuestData>();
            AssetDatabase.CreateAsset(quest, questPath);
            return quest;
        }

        private static GameObject CreateHeroCardPrefab(Material shineMaterial)
        {
            const string prefabPath = "Assets/Prefabs/Cards/HeroCard.prefab";

            GameObject root = new GameObject("HeroCard", typeof(RectTransform), typeof(HeroCardView));
            RectTransform rootRt = root.GetComponent<RectTransform>();
            rootRt.sizeDelta = new Vector2(360f, 520f);

            // 1. CardBackground
            Image bg = CreateChildImage(root.transform, "CardBackground", new Color(0.08f, 0.10f, 0.16f, 1f));
            StretchFull(bg.rectTransform, 10f);

            // 2. HeroPortrait
            Image portrait = CreateChildImage(root.transform, "HeroPortrait", new Color(0.16f, 0.22f, 0.32f, 1f));
            StretchFull(portrait.rectTransform, 18f);

            // 3. CardFrame (Зөвхөн энд Shine Material орно)
            Image frame = CreateChildImage(root.transform, "CardFrame", new Color(1.0f, 0.84f, 0.31f, 1f));
            StretchFull(frame.rectTransform, 0f);
            if (shineMaterial != null)
                frame.material = shineMaterial;

            // 4. RarityEffect
            Image rarityFx = CreateChildImage(root.transform, "RarityEffect", new Color(1.0f, 0.84f, 0.31f, 0.15f));
            StretchFull(rarityFx.rectTransform, 6f);

            // 5–7. TopSection, HeroName, FactionIcon, LevelAndStars
            TMP_Text levelStars = CreateChildText(root.transform, "LevelAndStars", "Lv.80  ★★★★★★  [SS]", 18, new Vector2(0f, 225f));
            TMP_Text heroName = CreateChildText(root.transform, "HeroName", "ЧИНГИС ХААН", 24, new Vector2(0f, -110f));
            Image factionIcon = CreateChildImage(root.transform, "FactionIcon", new Color(0.96f, 0.62f, 0.04f, 1f));
            factionIcon.rectTransform.sizeDelta = new Vector2(36f, 36f);
            factionIcon.rectTransform.anchoredPosition = new Vector2(-135f, 225f);

            // 8. StatsPanel (HP, ATK, DEF, SPD)
            GameObject statsPanel = new GameObject("StatsPanel", typeof(RectTransform));
            statsPanel.transform.SetParent(root.transform, false);
            TMP_Text hpTxt  = CreateChildText(statsPanel.transform, "HP",  "HP 18450", 15, new Vector2(-80f, -155f));
            TMP_Text atkTxt = CreateChildText(statsPanel.transform, "ATK", "ATK 2680", 15, new Vector2(80f, -155f));
            TMP_Text defTxt = CreateChildText(statsPanel.transform, "DEF", "DEF 1420", 15, new Vector2(-80f, -182f));
            TMP_Text spdTxt = CreateChildText(statsPanel.transform, "SPD", "SPD 148",  15, new Vector2(80f, -182f));

            // 9. SkillSection
            TMP_Text skillTxt = CreateChildText(root.transform, "SkillSection", "Тэнгэрийн Ташуур", 16, new Vector2(0f, -220f));

            // 10. CardClickArea
            Image clickImg = CreateChildImage(root.transform, "CardClickArea", new Color(0, 0, 0, 0));
            StretchFull(clickImg.rectTransform, 0f);
            Button clickBtn = clickImg.gameObject.AddComponent<Button>();

            // SerializedObject-оор талбаруудыг автоматаар холбох
            HeroCardView cardView = root.GetComponent<HeroCardView>();
            SerializedObject so = new SerializedObject(cardView);
            so.FindProperty("cardBackground").objectReferenceValue = bg;
            so.FindProperty("heroPortrait").objectReferenceValue = portrait;
            so.FindProperty("cardFrame").objectReferenceValue = frame;
            so.FindProperty("rarityEffect").objectReferenceValue = rarityFx;
            so.FindProperty("heroNameText").objectReferenceValue = heroName;
            so.FindProperty("factionIcon").objectReferenceValue = factionIcon;
            so.FindProperty("levelAndStarsText").objectReferenceValue = levelStars;
            so.FindProperty("hpText").objectReferenceValue = hpTxt;
            so.FindProperty("atkText").objectReferenceValue = atkTxt;
            so.FindProperty("defText").objectReferenceValue = defTxt;
            so.FindProperty("spdText").objectReferenceValue = spdTxt;
            so.FindProperty("skillNameText").objectReferenceValue = skillTxt;
            so.FindProperty("cardClickArea").objectReferenceValue = clickBtn;
            so.ApplyModifiedPropertiesWithoutUndo();

            GameObject savedPrefab = PrefabUtility.SaveAsPrefabAsset(root, prefabPath);
            Object.DestroyImmediate(root);
            return savedPrefab;
        }

        private static void CreateScenesAndBuildHomeUI(GameObject cardPrefab, HeroData genghisData, QuestData questData)
        {
            // 00_Boot, 01_MainMenu, 03_Battle хоосон Scene-үүдийг бэлтгэх
            string[] extraScenes = { "00_Boot", "01_MainMenu", "03_Battle" };
            foreach (string scName in extraScenes)
            {
                string scPath = $"Assets/Scenes/{scName}.unity";
                if (!File.Exists(scPath))
                {
                    var s = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);
                    EditorSceneManager.SaveScene(s, scPath);
                }
            }

            // 02_Home Scene үүсгэж 1080x1920 Portrait Canvas угсрах
            var homeScene = EditorSceneManager.NewScene(NewSceneSetup.DefaultGameObjects, NewSceneMode.Single);

            GameObject canvasObj = new GameObject("Canvas", typeof(Canvas), typeof(CanvasScaler), typeof(GraphicRaycaster), typeof(HomeUIManager));
            Canvas canvas = canvasObj.GetComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;

            CanvasScaler scaler = canvasObj.GetComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.referenceResolution = new Vector2(1080f, 1920f);
            scaler.matchWidthOrHeight = 0.5f;

            if (Object.FindFirstObjectByType<EventSystem>() == null)
            {
                new GameObject("EventSystem", typeof(EventSystem), typeof(StandaloneInputModule));
            }

            // Home Panels
            Image bg = CreateChildImage(canvasObj.transform, "HomeBackground", new Color(0.04f, 0.06f, 0.11f, 1f));
            StretchFull(bg.rectTransform, 0f);

            Image topBar = CreateChildImage(canvasObj.transform, "TopBarPanel", new Color(0.08f, 0.11f, 0.18f, 0.95f));
            topBar.rectTransform.anchorMin = new Vector2(0f, 0.93f);
            topBar.rectTransform.anchorMax = new Vector2(1f, 1f);
            topBar.rectTransform.offsetMin = Vector2.zero;
            topBar.rectTransform.offsetMax = Vector2.zero;
            TMP_Text lvlTxt = CreateChildText(topBar.transform, "PlayerLevelText", "Lv.25 Хаантан", 24, new Vector2(-340f, 0f));
            TMP_Text goldTxt = CreateChildText(topBar.transform, "GoldText", "Алт: 25,000", 24, new Vector2(40f, 0f));
            TMP_Text gemsTxt = CreateChildText(topBar.transform, "GemsText", "Эрдэнэ: 1,200", 24, new Vector2(340f, 0f));

            // Center Featured Hero Card (Чингис хааны карт)
            GameObject cardInst = (GameObject)PrefabUtility.InstantiatePrefab(cardPrefab, canvasObj.transform);
            cardInst.GetComponent<RectTransform>().anchoredPosition = new Vector2(0f, 80f);

            // HeroDetailsPanel (Карт дээр дарахад нээгдэх цонх)
            Image detailsPanel = CreateChildImage(canvasObj.transform, "HeroDetailsPanel", new Color(0.03f, 0.05f, 0.10f, 0.98f));
            StretchFull(detailsPanel.rectTransform, 60f);
            TMP_Text dName = CreateChildText(detailsPanel.transform, "DetailHeroName", "ЧИНГИС ХААН [SS]", 36, new Vector2(0f, 520f));
            TMP_Text dTitle = CreateChildText(detailsPanel.transform, "DetailHeroTitle", "Их Монгол Улсын Эзэн Хаан", 24, new Vector2(0f, 460f));
            TMP_Text dStats = CreateChildText(detailsPanel.transform, "DetailStats", "HP: 18,450 | ATK: 2,680 | DEF: 1,420 | SPD: 148", 24, new Vector2(0f, 120f));
            TMP_Text dSkills = CreateChildText(detailsPanel.transform, "DetailSkills", "Тэнгэрийн Ташуур: 3x3 талбайд 260% хохирол", 22, new Vector2(0f, -80f));
            detailsPanel.gameObject.SetActive(false);

            // QuestPanel (Daily Quests)
            Image questPanel = CreateChildImage(canvasObj.transform, "QuestPanel", new Color(0.05f, 0.08f, 0.15f, 0.98f));
            StretchFull(questPanel.rectTransform, 80f);
            CreateChildText(questPanel.transform, "QuestHeader", "ӨДРИЙН ДААЛГАВАР (DAILY QUESTS)", 32, new Vector2(0f, 520f));
            CreateChildText(questPanel.transform, "QuestRow1", "• 3 тулаанд оролц (3/3) · Шагнал: 500 Gold", 24, new Vector2(0f, 200f));
            questPanel.gameObject.SetActive(false);

            // HomeUIManager Serialized Холбоос
            HomeUIManager uiMgr = canvasObj.GetComponent<HomeUIManager>();
            SerializedObject mgrSo = new SerializedObject(uiMgr);
            mgrSo.FindProperty("topBarPanel").objectReferenceValue = topBar.gameObject;
            mgrSo.FindProperty("heroDetailsPanel").objectReferenceValue = detailsPanel.gameObject;
            mgrSo.FindProperty("questPanel").objectReferenceValue = questPanel.gameObject;
            mgrSo.FindProperty("goldText").objectReferenceValue = goldTxt;
            mgrSo.FindProperty("gemsText").objectReferenceValue = gemsTxt;
            mgrSo.FindProperty("playerLevelText").objectReferenceValue = lvlTxt;
            mgrSo.FindProperty("featuredHeroCard").objectReferenceValue = cardInst.GetComponent<HeroCardView>();
            mgrSo.FindProperty("detailHeroNameText").objectReferenceValue = dName;
            mgrSo.FindProperty("detailHeroTitleText").objectReferenceValue = dTitle;
            mgrSo.FindProperty("detailStatsText").objectReferenceValue = dStats;
            mgrSo.FindProperty("detailSkillsText").objectReferenceValue = dSkills;

            SerializedProperty rosterProp = mgrSo.FindProperty("heroRoster");
            rosterProp.ClearArray();
            rosterProp.InsertArrayElementAtIndex(0);
            rosterProp.GetArrayElementAtIndex(0).objectReferenceValue = genghisData;

            SerializedProperty questProp = mgrSo.FindProperty("initialQuests");
            questProp.ClearArray();
            questProp.InsertArrayElementAtIndex(0);
            questProp.GetArrayElementAtIndex(0).objectReferenceValue = questData;
            mgrSo.ApplyModifiedPropertiesWithoutUndo();

            EditorSceneManager.SaveScene(homeScene, "Assets/Scenes/02_Home.unity");
        }

        private static Image CreateChildImage(Transform parent, string name, Color color)
        {
            GameObject go = new GameObject(name, typeof(RectTransform), typeof(Image));
            go.transform.SetParent(parent, false);
            Image img = go.GetComponent<Image>();
            img.color = color;
            return img;
        }

        private static TMP_Text CreateChildText(Transform parent, string name, string content, int fontSize, Vector2 anchoredPos)
        {
            GameObject go = new GameObject(name, typeof(RectTransform), typeof(TextMeshProUGUI));
            go.transform.SetParent(parent, false);
            RectTransform rt = go.GetComponent<RectTransform>();
            rt.sizeDelta = new Vector2(820f, 80f);
            rt.anchoredPosition = anchoredPos;

            TextMeshProUGUI tmp = go.GetComponent<TextMeshProUGUI>();
            tmp.text = content;
            tmp.fontSize = fontSize;
            tmp.alignment = TextAlignmentOptions.Center;
            tmp.color = Color.white;
            return tmp;
        }

        private static void StretchFull(RectTransform rt, float padding)
        {
            rt.anchorMin = Vector2.zero;
            rt.anchorMax = Vector2.one;
            rt.offsetMin = new Vector2(padding, padding);
            rt.offsetMax = new Vector2(-padding, -padding);
        }
    }
}
#endif`;

  return [
    {
      id: 'auto-setup-editor',
      filename: 'HistoricalConquerorsAutoSetup.cs',
      unityPath: 'Assets/Editor/HistoricalConquerorsAutoSetup.cs',
      titleMn: '1. [АВТОМАТ УГСРАГЧ] Unity 6 Editor 1-Click Auto Setup',
      descriptionMn:
        'Энэ скриптийг Assets/Editor/ дотор хуулаад Unity дээд цэсний "Historical Conquerors → 1. Бүх Хавтас, Карт Prefab ба Home UI Автоматаар Үүсгэх" товчийг дарахад бүх 30+ хавтас, 4 Scene, GenghisKhan.asset, HeroCard.prefab болон 02_Home (1080×1920) дэлгэцийг автоматаар үүсгэнэ!',
      code: editorAutoSetupCode,
    },
    {
      id: 'card-shine-shader',
      filename: 'UI_CardShine.shader',
      unityPath: 'Assets/Shaders/UI/UI_CardShine.shader',
      titleMn: '2. Custom/UI/CardShine · Картны Хүрээний URP Шейдер',
      descriptionMn:
        'Зөвхөн CardFrame Image дээр ажиллах 2 секундийн алтан шаргал ташуу гэрлийн URP шейдер. Картны зураг болон текст рүү гэрэл орохгүй.',
      code: shaderCode,
    },
    {
      id: 'hero-data-so',
      filename: 'HeroData.cs',
      unityPath: 'Assets/Scripts/Heroes/HeroData.cs',
      titleMn: '3. HeroData.cs · 40 Баатрын ScriptableObject Схем',
      descriptionMn:
        'GenghisKhan.asset, KublaiKhan.asset, Subutai.asset зэрэг 40 баатрын мэдээлэл, зураг, стат, чадварыг хадгалах ба шалгах (Validate) скрипт.',
      code: heroDataCode,
    },
    {
      id: 'hero-card-view',
      filename: 'HeroCardView.cs',
      unityPath: 'Assets/Scripts/UI/HeroCardView.cs',
      titleMn: '4. HeroCardView.cs · HeroCard.prefab Удирдагч',
      descriptionMn:
        'Нэг HeroCard.prefab-ийг бүх 40 баатарт дахин ашиглах, CardFrame дээр Shine Material тохируулах болон дарахад Hero Details нээх скрипт.',
      code: heroCardViewCode,
    },
    {
      id: 'quest-system',
      filename: 'QuestSystem.cs',
      unityPath: 'Assets/Scripts/Quests/QuestSystem.cs',
      titleMn: '5. QuestSystem.cs · Daily, Weekly, Main, Achievement Даалгавар',
      descriptionMn:
        'Даалгаврын өгөгдөл (QuestData), явц тооцоолох логик (QuestProgressTracker) болон давхар шагнал авалтыг хаах (Idempotency) систем.',
      code: questSystemCode,
    },
    {
      id: 'home-ui-manager',
      filename: 'HomeUIManager.cs',
      unityPath: 'Assets/Scripts/UI/HomeUIManager.cs',
      titleMn: '6. HomeUIManager.cs · 02_Home (1080×1920 Portrait) Удирдагч',
      descriptionMn:
        'TopBarPanel, PlayerProfilePanel, MainNavigationPanel, QuestPanel, EventPanel, HeroDetailsPanel болон PopupLayer-ийг нэг Canvas дотор удирдана.',
      code: homeUIManagerCode,
    },
  ];
}
