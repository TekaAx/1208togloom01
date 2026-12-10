import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode,
  BookOpen,
  Terminal,
  Database,
} from 'lucide-react';
import { ShaderConfig } from '../types/shader';
import { HeroCardData } from '../types/historicalConquerors';
import {
  generateCSharpControllerCode,
  generateHeroDataSchemaCode,
  generateURPShaderCode,
} from '../utils/shaderCodeGenerator';

export type CodeTabType = 'shader' | 'csharp' | 'schema' | 'guide';

interface ShaderCodeWorkspaceProps {
  config: ShaderConfig;
  selectedHero: HeroCardData;
  activeTab: CodeTabType;
  onTabChange: (tab: CodeTabType) => void;
}

export const ShaderCodeWorkspace: React.FC<ShaderCodeWorkspaceProps> = ({
  config,
  selectedHero,
  activeTab,
  onTabChange,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const shaderCode = generateURPShaderCode(config);
  const csharpCode = generateCSharpControllerCode(config, selectedHero);
  const schemaCode = generateHeroDataSchemaCode();

  const currentCode =
    activeTab === 'shader'
      ? shaderCode
      : activeTab === 'csharp'
        ? csharpCode
        : schemaCode;

  const currentFilename =
    activeTab === 'shader'
      ? 'CardFrameShineURP.shader'
      : activeTab === 'csharp'
        ? 'UICardShineController.cs'
        : 'HeroDataSO.cs';

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleDownload = (content: string, filename: string) => {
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

  return (
    <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden h-full">
      {/* Workspace Header & Tab Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-950 border border-slate-800 rounded-lg">
          <button
            type="button"
            onClick={() => onTabChange('shader')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'shader'
                ? 'bg-slate-800 text-amber-300 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            CardFrameShineURP.shader
          </button>

          <button
            type="button"
            onClick={() => onTabChange('csharp')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'csharp'
                ? 'bg-slate-800 text-amber-300 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            UICardShineController.cs
          </button>

          <button
            type="button"
            onClick={() => onTabChange('schema')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'schema'
                ? 'bg-slate-800 text-amber-300 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            HeroDataSO.cs
          </button>

          <button
            type="button"
            onClick={() => onTabChange('guide')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'guide'
                ? 'bg-slate-800 text-amber-300 shadow-xs'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Картны Бүтэц
          </button>
        </div>

        {/* Action Buttons for Current Code Tab */}
        {activeTab !== 'guide' && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy(currentCode, activeTab)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {copiedId === activeTab ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Хуулагдлаа</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Хуулах</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleDownload(currentCode, currentFilename)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Татах</span>
            </button>
          </div>
        )}
      </div>

      {/* Sub-bar showing live sync with Inspector */}
      {activeTab !== 'guide' && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-slate-950/70 border-b border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>Файл:</span>
            <code className="text-amber-300 font-mono">{currentFilename}</code>
            <span className="text-slate-600">·</span>
            <span className="font-mono text-slate-300">
              Interval: {config.shineInterval.toFixed(1)}s
            </span>
            <span className="text-slate-600">·</span>
            <span className="font-mono text-slate-300">
              Speed: {config.shineSpeed.toFixed(1)}
            </span>
          </div>
          <span className="font-mono text-[11px] text-slate-500">
            Unity 6000.0+ · Universal Render Pipeline
          </span>
        </div>
      )}

      {/* Code View */}
      {activeTab !== 'guide' && (
        <div className="relative flex-1 overflow-auto bg-slate-950 p-4">
          <pre className="text-xs sm:text-[13px] leading-relaxed font-mono text-slate-200 overflow-x-auto select-all">
            <code>{currentCode}</code>
          </pre>
        </div>
      )}

      {/* Guide View: Historical Conquerors Unity Prefab Hierarchy */}
      {activeTab === 'guide' && (
        <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-950 text-slate-200">
          <div>
            <h3 className="text-sm font-bold text-white font-display">
              Historical Conquerors · Unity 6 UI Hero Card Prefab Бүтэц
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Картны 3D/2D давхаргууд болон <code className="text-amber-300">CardFrameShineURP.shader</code>{' '}
              нь зөвхөн хүрээний давхарга дээр хэрхэн ажиллахыг доорх Canvas Hierarchy харуулна.
            </p>
          </div>

          <pre className="p-3.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
{`HeroCard_Prefab (RectTransform: 380x540)
├── 01_CardBackplate (Image - Dark Slate Base)
├── 02_HeroPortraitMask (Mask / RectMask2D)
│   ├── HeroPortrait_Image (Image - Чингис Хаан / Александр / Саладин)
│   └── BottomContrastScrim (Image - Vertical Black Gradient 85% Alpha)
├── 03_CardFrameBorder_Shiny (Image + UICardShineController.cs)  <-- SHADER ЭНД БАЙРЛАНА
│   • Source Image: Sprite_CardFrame_SS (Голдоо Alpha = 0 тунгалаг цонхтой)
│   • Material: Mat_CardFrameShineURP (HistoricalConquerors/UI/CardFrameShineURP)
│   • _ShineColor: HDR (1.0, 0.835, 0.31) · _ShineInterval: 2.0s
└── 04_CardHUD_Overlay (CanvasGroup - RaycastTarget = false)
    ├── TopLeft_RaritySeal (TextMeshProUGUI: "SS" + Faction Emblem)
    ├── TopRight_LevelClass (TextMeshProUGUI: "LV.80 · WARLORD")
    ├── Crossbar_StarGrid (HorizontalLayoutGroup: 1★ .. 6★ Icons)
    ├── Bottom_Nameplate (TextMeshProUGUI: "ЧИНГИС ХААН" + Title)
    └── Bottom_StatsRow (TextMeshProUGUI: "ATK 2680 · DEF 1420 · SPD 148")`}
          </pre>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5">
              <div className="font-mono text-amber-400 font-semibold">
                Яагаад давхарга тусгаарласан бэ? (§5 & §13)
              </div>
              <p className="text-slate-300 leading-relaxed">
                Баатрын хөрөг зураг (`02_HeroPortrait`) болон текст бичиглэл (`04_CardHUD`) нь
                хүрээний шейдерээс (`03_CardFrameBorder_Shiny`) тусдаа давхаргад байрласнаар
                2 секунд тутамд урсах хурц алтан гэрэл нь баатрын нүүр болон статын тоог
                бүрхэж уншигдахгүй болгохоос 100% сэргийлнэ.
              </p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5">
              <div className="font-mono text-amber-400 font-semibold">
                Draw Call & Batching Оновчлол (§14)
              </div>
              <p className="text-slate-300 leading-relaxed">
                Шейдер нь `CBUFFER_START(UnityPerMaterial)` болон `[PerRendererData] _MainTex`
                ашигласан тул ScrollView дотор 40 баатрын картыг зэрэг гүйлгэхэд Unity 6 URP
                SRP Batcher болон Sprite Atlas-тай бүрэн нийцэж ажиллана.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
