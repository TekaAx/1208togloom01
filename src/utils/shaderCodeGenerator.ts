import { ShaderConfig } from '../types/shader';
import { HeroCardData, RARITY_VISUAL_SPECS } from '../types/historicalConquerors';

export function hexToNormalizedRgba(hex: string): {
  r: string;
  g: string;
  b: string;
  rNum: number;
  gNum: number;
  bNum: number;
} {
  const clean = hex.replace('#', '');
  const bigint = parseInt(
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean,
    16
  );
  const rNum = ((bigint >> 16) & 255) / 255;
  const gNum = ((bigint >> 8) & 255) / 255;
  const bNum = (bigint & 255) / 255;
  return {
    r: rNum.toFixed(3),
    g: gNum.toFixed(3),
    b: bNum.toFixed(3),
    rNum,
    gNum,
    bNum,
  };
}

export function generateURPShaderCode(config: ShaderConfig): string {
  const rgba = hexToNormalizedRgba(config.shineColor);

  return `Shader "HistoricalConquerors/UI/CardFrameShineURP"
{
    Properties
    {
        [PerRendererData] _MainTex ("Card Frame Sprite (Alpha Border)", 2D) = "white" {}
        _Color ("Tint Color", Color) = (1, 1, 1, 1)

        [Header(Historical Conquerors Rarity Glint Settings)]
        [HDR] _ShineColor ("Shine Color (Алтан шаргал гэрэл)", Color) = (${rgba.r}, ${rgba.g}, ${rgba.b}, 1.0)
        _ShineIntensity ("Shine Intensity (HDR Хүч)", Range(0.0, 6.0)) = ${config.shineIntensity.toFixed(2)}
        _ShineInterval ("Cycle Interval Sec (Давтамж сек)", Range(0.5, 10.0)) = ${config.shineInterval.toFixed(2)}
        _ShineSpeed ("Sweep Speed (Урсах хурд)", Range(0.2, 8.0)) = ${config.shineSpeed.toFixed(2)}
        _ShineAngle ("Diagonal Angle Deg (Ташуу өнцөг)", Range(0.0, 180.0)) = ${config.shineAngle.toFixed(1)}
        _ShineWidth ("Beam Width (Цацрагийн өргөн)", Range(0.02, 0.5)) = ${config.shineWidth.toFixed(3)}
        _ShineSoftness ("Edge Softness (Ирмэг зөөлрөлт)", Range(0.005, 0.3)) = ${config.shineSoftness.toFixed(3)}
        _SecondaryRay ("Secondary Glint (Давхар нарийн туяа)", Range(0.0, 1.0)) = ${config.secondaryRay.toFixed(2)}

        [Header(Unity UI Stencil and RectMask2D)]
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
            Name "HistoricalCardFrameShinePass"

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

            // Unity 6 URP SRP Batcher-т бүрэн нийцтэй CBUFFER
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

                // Зөвхөн картны хүрээний пиксел (texColor.a > 0) дээр алтан гялбаа нэмнэ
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
}
`;
}

export function generateCSharpControllerCode(
  config: ShaderConfig,
  hero?: HeroCardData
): string {
  const rgba = hexToNormalizedRgba(config.shineColor);
  const heroComment = hero
    ? `// Сонгосон баатар: ${hero.nameMn} (${hero.heroId}) · Rarity: ${hero.rarity}`
    : '// Historical Conquerors 2D UI Hero Card Frame Controller';

  return `${heroComment}
using System;
using UnityEngine;
using UnityEngine.UI;

namespace HistoricalConquerors.UI.Cards
{
    public enum HeroRarity
    {
        D = 0,
        C = 1,
        B = 2,
        A = 3,
        S = 4,
        SS = 5
    }

    /// <summary>
    /// Historical Conquerors · Баатрын картны хүрээний URP Shine/Glint шейдерийг
    /// Rarity (D, C, B, A, S, SS) болон Inspector тохиргооноос удирдах класс.
    /// Стандартын дагуу: Single Responsibility, Null Guard, Material Instance Leak хамгаалалттай.
    /// </summary>
    [ExecuteAlways]
    [DisallowMultipleComponent]
    [RequireComponent(typeof(Image))]
    public sealed class UICardShineController : MonoBehaviour
    {
        [Header("Frame Target (Картны Хүрээний UI Image)")]
        [SerializeField] private Image frameImage;

        [Header("Shine Properties (Inspector-оос өөрчлөх)")]
        [ColorUsage(true, true)]
        [SerializeField] private Color shineColor = new Color(${rgba.r}f, ${rgba.g}f, ${rgba.b}f, 1.0f);

        [Range(0f, 6f)]
        [SerializeField] private float shineIntensity = ${config.shineIntensity.toFixed(2)}f;

        [Tooltip("Гэрэл урсах давтамжийн хугацаа (Баталгаажсан: 2.0 секунд)")]
        [Range(0.5f, 10f)]
        [SerializeField] private float shineInterval = ${config.shineInterval.toFixed(2)}f;

        [Tooltip("Картны хүрээ дээгүүр ташуу гэрэл урсах хурд")]
        [Range(0.2f, 8f)]
        [SerializeField] private float shineSpeed = ${config.shineSpeed.toFixed(2)}f;

        [Range(0f, 180f)]
        [SerializeField] private float shineAngle = ${config.shineAngle.toFixed(1)}f;

        [Range(0.02f, 0.5f)]
        [SerializeField] private float shineWidth = ${config.shineWidth.toFixed(3)}f;

        [Range(0.005f, 0.3f)]
        [SerializeField] private float shineSoftness = ${config.shineSoftness.toFixed(3)}f;

        private Material _runtimeMaterialInstance;

        private static readonly int ShineColorId     = Shader.PropertyToID("_ShineColor");
        private static readonly int ShineIntensityId = Shader.PropertyToID("_ShineIntensity");
        private static readonly int ShineIntervalId  = Shader.PropertyToID("_ShineInterval");
        private static readonly int ShineSpeedId     = Shader.PropertyToID("_ShineSpeed");
        private static readonly int ShineAngleId     = Shader.PropertyToID("_ShineAngle");
        private static readonly int ShineWidthId     = Shader.PropertyToID("_ShineWidth");
        private static readonly int ShineSoftnessId  = Shader.PropertyToID("_ShineSoftness");

        private void Awake()
        {
            if (frameImage == null)
            {
                frameImage = GetComponent<Image>();
            }
            EnsureUniqueRuntimeMaterial();
        }

        private void OnEnable()
        {
            ApplyPropertiesToMaterial();
        }

        private void OnValidate()
        {
            if (frameImage == null)
            {
                frameImage = GetComponent<Image>();
            }
            shineInterval = Mathf.Max(0.5f, shineInterval);
            shineSpeed = Mathf.Clamp(shineSpeed, 0.2f, 8.0f);
            ApplyPropertiesToMaterial();
        }

        private void EnsureUniqueRuntimeMaterial()
        {
            if (!Application.isPlaying || frameImage == null || frameImage.material == null)
            {
                return;
            }

            if (_runtimeMaterialInstance == null)
            {
                _runtimeMaterialInstance = new Material(frameImage.material)
                {
                    name = $"{frameImage.material.name}_Instance_{GetInstanceID()}"
                };
                frameImage.material = _runtimeMaterialInstance;
            }
        }

        public void ApplyPropertiesToMaterial()
        {
            if (frameImage == null) return;

            Material activeMat = Application.isPlaying && _runtimeMaterialInstance != null
                ? _runtimeMaterialInstance
                : frameImage.material;

            if (activeMat == null) return;

            activeMat.SetColor(ShineColorId, shineColor);
            activeMat.SetFloat(ShineIntensityId, shineIntensity);
            activeMat.SetFloat(ShineIntervalId, shineInterval);
            activeMat.SetFloat(ShineSpeedId, shineSpeed);
            activeMat.SetFloat(ShineAngleId, shineAngle);
            activeMat.SetFloat(ShineWidthId, shineWidth);
            activeMat.SetFloat(ShineSoftnessId, shineSoftness);
        }

        /// <summary>
        /// Баатрын зэрэглэлээс (D, C, B, A, S, SS) хамаарч хүрээний гэрлийн өнгө, хурдыг тохируулах
        /// </summary>
        public void ConfigureByRarity(HeroRarity rarity)
        {
            switch (rarity)
            {
                case HeroRarity.SS:
                    SetShineParameters(new Color(1.0f, 0.835f, 0.31f, 1f), 2.8f, 2.0f, 2.6f);
                    break;
                case HeroRarity.S:
                    SetShineParameters(new Color(0.96f, 0.62f, 0.04f, 1f), 2.3f, 2.0f, 2.4f);
                    break;
                case HeroRarity.A:
                    SetShineParameters(new Color(0.91f, 0.47f, 0.98f, 1f), 2.0f, 2.2f, 2.2f);
                    break;
                case HeroRarity.B:
                    SetShineParameters(new Color(0.49f, 0.83f, 0.99f, 1f), 1.7f, 2.5f, 2.0f);
                    break;
                case HeroRarity.C:
                    SetShineParameters(new Color(0.43f, 0.91f, 0.72f, 1f), 1.4f, 3.0f, 1.8f);
                    break;
                default:
                    SetShineParameters(new Color(0.80f, 0.84f, 0.88f, 1f), 1.1f, 3.5f, 1.6f);
                    break;
            }
        }

        public void SetShineParameters(Color color, float intensity, float intervalSec, float speed)
        {
            if (intervalSec < 0.5f)
            {
                throw new ArgumentOutOfRangeException(nameof(intervalSec), "Interval 0.5 секундээс бага байж болохгүй.");
            }
            shineColor = color;
            shineIntensity = Mathf.Clamp(intensity, 0f, 6f);
            shineInterval = intervalSec;
            shineSpeed = Mathf.Clamp(speed, 0.2f, 8f);
            ApplyPropertiesToMaterial();
        }

        private void OnDestroy()
        {
            if (_runtimeMaterialInstance != null)
            {
                Destroy(_runtimeMaterialInstance);
                _runtimeMaterialInstance = null;
            }
        }
    }
}
`;
}

export function generateHeroDataSchemaCode(): string {
  return `using System;
using System.Collections.Generic;
using UnityEngine;

namespace HistoricalConquerors.Data.Heroes
{
    public enum HeroRarity { D = 0, C = 1, B = 2, A = 3, S = 4, SS = 5 }
    public enum FactionType { SteppeEmpire = 0, ClassicalLegion = 1, EasternDynasty = 2, DesertSultanate = 3 }
    public enum HeroClassType { Vanguard = 0, Striker = 1, Warlord = 2, Marksman = 3, Tactician = 4 }
    public enum EraType { Era1_Antiquity = 1, Era2_Classical = 2, Era3_Medieval = 3, Era4_Imperial = 4 }

    [Serializable]
    public struct HeroBaseStats
    {
        [Min(1)] public int MaxHP;
        [Min(1)] public int Attack;
        [Min(0)] public int Defense;
        [Range(50, 300)] public int Speed;
        [Range(0f, 100f)] public float CritRatePercent;
        [Range(100f, 400f)] public float CritDamagePercent;
    }

    [CreateAssetMenu(fileName = "HeroData_New", menuName = "Historical Conquerors/Hero Data SO")]
    public sealed class HeroDataSO : ScriptableObject
    {
        [Header("1. Identity (Өвөрмөц таних мэдээлэл)")]
        [SerializeField] private string heroId;
        [SerializeField] private string displayNameMn;
        [SerializeField] private string historicalTitleMn;
        [SerializeField] private FactionType faction;
        [SerializeField] private HeroRarity rarity;
        [SerializeField] private HeroClassType heroClass;
        [SerializeField] private EraType unlockEra;

        [Header("2. Visual Assets (Картны харагдац)")]
        [SerializeField] private Sprite cardPortraitSprite;
        [SerializeField] private Sprite cardFrameBorderSprite;

        [Header("3. Base Stats & 3x3 Grid Placement")]
        [SerializeField] private HeroBaseStats baseStats;
        [Range(0, 8)]
        [SerializeField] private int preferredGridSlotIndex;

        [Header("4. Skill References")]
        [SerializeField] private string basicAttackSkillId;
        [SerializeField] private string ultimateSkillId;

        public string HeroId => heroId;
        public string DisplayNameMn => displayNameMn;
        public string HistoricalTitleMn => historicalTitleMn;
        public FactionType Faction => faction;
        public HeroRarity Rarity => rarity;
        public HeroClassType HeroClass => heroClass;
        public EraType UnlockEra => unlockEra;
        public HeroBaseStats BaseStats => baseStats;
        public int PreferredGridSlotIndex => preferredGridSlotIndex;
        public string BasicAttackSkillId => basicAttackSkillId;
        public string UltimateSkillId => ultimateSkillId;

        /// <summary>
        /// Бүлэг 9 · Өгөгдлийн бүрэн бүтэн байдлын шалгалт (Required, Range, Reference Validation)
        /// </summary>
        public bool ValidateSchema(out List<string> errors)
        {
            errors = new List<string>();

            if (string.IsNullOrWhiteSpace(heroId))
                errors.Add("HeroId хоосон байж болохгүй.");

            if (string.IsNullOrWhiteSpace(displayNameMn))
                errors.Add($"[{heroId}] Баатрын нэр (displayNameMn) хоосон байна.");

            if (baseStats.MaxHP <= 0)
                errors.Add($"[{heroId}] MaxHP сөрөг эсвэл 0 байж болохгүй: {baseStats.MaxHP}");

            if (baseStats.Attack <= 0)
                errors.Add($"[{heroId}] Attack сөрөг эсвэл 0 байж болохгүй: {baseStats.Attack}");

            if (baseStats.Defense < 0)
                errors.Add($"[{heroId}] Defense сөрөг байж болохгүй: {baseStats.Defense}");

            if (baseStats.Speed < 50 || baseStats.Speed > 300)
                errors.Add($"[{heroId}] Speed [50..300] мужаас хэтэрсэн: {baseStats.Speed}");

            if (!Enum.IsDefined(typeof(HeroRarity), rarity))
                errors.Add($"[{heroId}] Буруу Rarity утга: {rarity}");

            if (string.IsNullOrWhiteSpace(basicAttackSkillId))
                errors.Add($"[{heroId}] BasicAttackSkillId холбогдоогүй байна.");

            if (string.IsNullOrWhiteSpace(ultimateSkillId))
                errors.Add($"[{heroId}] UltimateSkillId холбогдоогүй байна.");

            return errors.Count == 0;
        }
    }
}
`;
}
