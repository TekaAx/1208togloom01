import React from 'react';
import { RotateCcw, Sliders } from 'lucide-react';
import {
  DEFAULT_SHADER_CONFIG,
  SHADER_PRESETS,
  ShaderConfig,
} from '../types/shader';

interface UnityInspectorPanelProps {
  config: ShaderConfig;
  onUpdateConfig: (partial: Partial<ShaderConfig>) => void;
  onReset: () => void;
}

const COLOR_SWATCHES = [
  { hex: '#FFD54F', label: 'Алтан шаргал' },
  { hex: '#FFAB00', label: 'Гүн алт' },
  { hex: '#FFF59D', label: 'Цайвар алт' },
  { hex: '#80D8FF', label: 'Алмааз' },
  { hex: '#69F0AE', label: 'Маргад' },
  { hex: '#FF8A80', label: 'Бадмаараг' },
];

export const UnityInspectorPanel: React.FC<UnityInspectorPanelProps> = ({
  config,
  onUpdateConfig,
  onReset,
}) => {
  return (
    <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      {/* Unity 6 Material Header */}
      <div className="flex items-center justify-between gap-4 px-4 py-3 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-400 shrink-0" />
          <div>
            <h2 className="text-sm font-semibold text-slate-100">
              Unity 6 Inspector · Material Properties
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Shader: Custom/UI/CardFrameShineURP
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          title="Анхны 2 секундийн алтан шаргал тохиргоо руу буцаах"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Анхны утга
        </button>
      </div>

      {/* Quick Presets Row */}
      <div className="px-4 py-3 bg-slate-950/50 border-b border-slate-800/80">
        <div className="text-xs font-medium text-slate-400 mb-2">
          Бэлэн загварууд (Quick Presets)
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {SHADER_PRESETS.map((preset) => {
            const isSelected =
              config.shineColor.toLowerCase() ===
                preset.config.shineColor?.toLowerCase() &&
              config.shineInterval === preset.config.shineInterval &&
              config.shineSpeed === preset.config.shineSpeed;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onUpdateConfig(preset.config)}
                className={`text-left px-3 py-2 rounded-lg border transition-colors ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500/40 text-slate-100'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold truncate">
                    {preset.nameMn}
                  </span>
                  <span
                    className="w-3 h-3 rounded-xs shrink-0 border border-white/20"
                    style={{ backgroundColor: preset.config.shineColor }}
                  />
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {preset.subtitleMn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inspector Controls Body */}
      <div className="p-4 space-y-5 divide-y divide-slate-800/70">
        {/* 1. Shine Color & HDR Intensity */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="shine-color-input"
              className="text-xs font-medium text-slate-200"
            >
              [HDR] _ShineColor (Гэрлийн өнгө)
            </label>
            <span className="text-xs font-mono text-amber-300 tabular-nums">
              {config.shineColor.toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <label className="relative flex items-center cursor-pointer shrink-0">
              <input
                id="shine-color-input"
                type="color"
                value={config.shineColor}
                onChange={(e) => onUpdateConfig({ shineColor: e.target.value })}
                className="sr-only"
              />
              <span
                className="w-9 h-8 rounded-md border border-slate-600 shadow-inner block"
                style={{ backgroundColor: config.shineColor }}
              />
            </label>

            <div className="flex items-center gap-1.5 flex-wrap">
              {COLOR_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={() => onUpdateConfig({ shineColor: swatch.hex })}
                  className={`px-2 py-1 text-xs rounded-md border transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    config.shineColor.toLowerCase() === swatch.hex.toLowerCase()
                      ? 'bg-slate-800 border-amber-400/60 text-slate-100'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span>{swatch.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* HDR Intensity */}
          <div className="pt-1">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _ShineIntensity <span className="text-slate-500">(Гэрлийн тодрол)</span>
              </span>
              <span className="font-mono text-slate-200 tabular-nums">
                {config.shineIntensity.toFixed(2)}x
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.05"
              value={config.shineIntensity}
              onChange={(e) =>
                onUpdateConfig({ shineIntensity: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
          </div>
        </div>

        {/* 2. Speed & 2-Second Cycle Interval */}
        <div className="pt-4 space-y-3.5">
          <div className="text-xs font-semibold text-slate-300">
            Хугацаа ба Урсах Хурд (Timing & Speed)
          </div>

          {/* _ShineInterval */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _ShineInterval{' '}
                <span className="text-amber-400/90">(Давтагдах хугацаа)</span>
              </span>
              <span className="font-mono text-amber-300 font-semibold tabular-nums">
                {config.shineInterval.toFixed(2)} сек
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="6.0"
              step="0.1"
              value={config.shineInterval}
              onChange={(e) =>
                onUpdateConfig({ shineInterval: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
            <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-0.5">
              <span>0.5s</span>
              <span>2.0s (Өгөгдсөн)</span>
              <span>6.0s</span>
            </div>
          </div>

          {/* _ShineSpeed */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _ShineSpeed <span className="text-slate-500">(Урсах хурд)</span>
              </span>
              <span className="font-mono text-slate-200 tabular-nums">
                {config.shineSpeed.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="6.0"
              step="0.1"
              value={config.shineSpeed}
              onChange={(e) =>
                onUpdateConfig({ shineSpeed: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
          </div>
        </div>

        {/* 3. Diagonal Geometry & Beam Shape */}
        <div className="pt-4 space-y-3.5">
          <div className="text-xs font-semibold text-slate-300">
            Ташуу Чиглэл ба Цацрагийн Хэлбэр (Beam Geometry)
          </div>

          {/* _ShineAngle */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _ShineAngle <span className="text-slate-500">(Ташуу өнцөг)</span>
              </span>
              <span className="font-mono text-slate-200 tabular-nums">
                {config.shineAngle.toFixed(0)}°
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="180"
              step="1"
              value={config.shineAngle}
              onChange={(e) =>
                onUpdateConfig({ shineAngle: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
          </div>

          {/* _ShineWidth */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _ShineWidth <span className="text-slate-500">(Цацрагийн өргөн)</span>
              </span>
              <span className="font-mono text-slate-200 tabular-nums">
                {config.shineWidth.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min="0.03"
              max="0.40"
              step="0.005"
              value={config.shineWidth}
              onChange={(e) =>
                onUpdateConfig({ shineWidth: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
          </div>

          {/* _ShineSoftness */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _ShineSoftness <span className="text-slate-500">(Ирмэг зөөлрөлт)</span>
              </span>
              <span className="font-mono text-slate-200 tabular-nums">
                {config.shineSoftness.toFixed(3)}
              </span>
            </div>
            <input
              type="range"
              min="0.005"
              max="0.25"
              step="0.005"
              value={config.shineSoftness}
              onChange={(e) =>
                onUpdateConfig({ shineSoftness: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
          </div>

          {/* _SecondaryRay */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-300">
                _SecondaryRay <span className="text-slate-500">(Давхар нарийн гялбаа)</span>
              </span>
              <span className="font-mono text-slate-200 tabular-nums">
                {config.secondaryRay.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={config.secondaryRay}
              onChange={(e) =>
                onUpdateConfig({ secondaryRay: parseFloat(e.target.value) })
              }
              className="w-full inspector-slider"
            />
          </div>
        </div>

        {/* 4. Card Frame Sprite Alpha Simulation Settings */}
        <div className="pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">
              Хүрээний Sprite Alpha Маск (_MainTex.a)
            </span>
            <div className="flex items-center gap-1 p-0.5 bg-slate-950 border border-slate-800 rounded-md">
              <button
                type="button"
                onClick={() => onUpdateConfig({ borderOnlyMask: true })}
                className={`px-2 py-1 text-[11px] font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 ${
                  config.borderOnlyMask
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Зөвхөн Хүрээ
              </button>
              <button
                type="button"
                onClick={() => onUpdateConfig({ borderOnlyMask: false })}
                className={`px-2 py-1 text-[11px] font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 ${
                  !config.borderOnlyMask
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Бүтэн Хавтан
              </button>
            </div>
          </div>

          {config.borderOnlyMask && (
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-400">
                  Туршилтын хүрээний өргөн (Frame Width)
                </span>
                <span className="font-mono text-slate-300 tabular-nums">
                  {config.frameThickness}px
                </span>
              </div>
              <input
                type="range"
                min="12"
                max="52"
                step="2"
                value={config.frameThickness}
                onChange={(e) =>
                  onUpdateConfig({ frameThickness: parseInt(e.target.value, 10) })
                }
                className="w-full inspector-slider"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
