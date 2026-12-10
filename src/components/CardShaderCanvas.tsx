import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Play,
  Pause,
  Sparkles,
  Layers,
  Upload,
  Shield,
  Swords,
  Zap,
  Grid,
} from 'lucide-react';
import { DebugViewMode, ShaderConfig } from '../types/shader';
import {
  FACTION_META,
  HERO_CLASS_META,
  HISTORICAL_HERO_CARDS,
  HeroCardData,
  HeroRarity,
  RARITY_VISUAL_SPECS,
} from '../types/historicalConquerors';
import { hexToNormalizedRgba } from '../utils/shaderCodeGenerator';

interface CardShaderCanvasProps {
  config: ShaderConfig;
  selectedHero: HeroCardData;
  activeRarity: HeroRarity;
  onSelectHero: (hero: HeroCardData) => void;
  onSelectRarity: (rarity: HeroRarity) => void;
  onUpdateConfig: (partial: Partial<ShaderConfig>) => void;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(
    0,
    Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0))
  );
  return t * t * (3 - 2 * t);
}

export const CardShaderCanvas: React.FC<CardShaderCanvasProps> = ({
  config,
  selectedHero,
  activeRarity,
  onSelectHero,
  onSelectRarity,
  onUpdateConfig,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showPortraitLayer, setShowPortraitLayer] = useState(true);
  const [showHudOverlay, setShowHudOverlay] = useState(true);
  const [activeSkillTab, setActiveSkillTab] = useState<'ULTIMATE' | 'BASIC'>('ULTIMATE');
  const [loadedPortraits, setLoadedPortraits] = useState<
    Record<string, HTMLImageElement>
  >({});
  const [customSpriteImg, setCustomSpriteImg] =
    useState<HTMLImageElement | null>(null);
  const [customSpriteName, setCustomSpriteName] = useState<string | null>(null);

  const [cycleReadout, setCycleReadout] = useState({
    cycleTime: 0,
    sweepPos: -1,
    activeGlint: false,
  });

  const lastFramePerfRef = useRef<number>(performance.now());
  const accumulatedTimeRef = useRef<number>(0);

  // Preload the 4 generated Historical Conqueror portrait assets
  useEffect(() => {
    HISTORICAL_HERO_CARDS.forEach((hero) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        setLoadedPortraits((prev) => ({ ...prev, [hero.heroId]: img }));
      };
      img.src = hero.portraitUrl;
    });
  }, []);

  const handleTriggerShineNow = useCallback(() => {
    accumulatedTimeRef.current = 0.04;
    if (!isPlaying) {
      setIsPlaying(true);
    }
  }, [isPlaying]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setCustomSpriteImg(img);
        setCustomSpriteName(file.name);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    let animationFrameId: number;
    const width = 380;
    const height = 540;

    // 1. Offscreen Canvas for Card Frame Sprite (_MainTex with Alpha channel)
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = width;
    spriteCanvas.height = height;
    const sCtx = spriteCanvas.getContext('2d')!;

    // 2. Offscreen Canvas for Portrait & Card Interior Background
    const backArtCanvas = document.createElement('canvas');
    backArtCanvas.width = width;
    backArtCanvas.height = height;
    const bCtx = backArtCanvas.getContext('2d')!;

    const raritySpec = RARITY_VISUAL_SPECS[activeRarity];
    const factionMeta = FACTION_META[selectedHero.faction];
    const classMeta = HERO_CLASS_META[selectedHero.heroClass];
    const portraitImg = loadedPortraits[selectedHero.heroId];

    const drawCardLayers = () => {
      sCtx.clearRect(0, 0, width, height);
      bCtx.clearRect(0, 0, width, height);

      const pad = 14;
      const frameW = width - pad * 2;
      const frameH = height - pad * 2;
      const cornerRadius = 18;
      const thickness = config.frameThickness;

      // --- LAYER A: PORTRAIT & BACKGROUND (Underneath the UI Image Frame) ---
      bCtx.save();
      bCtx.beginPath();
      bCtx.roundRect(
        pad + 4,
        pad + 4,
        frameW - 8,
        frameH - 8,
        cornerRadius - 2
      );
      bCtx.clip();

      if (portraitImg) {
        // Draw cover-fit portrait
        const imgAspect = portraitImg.width / portraitImg.height;
        const boxW = frameW - 8;
        const boxH = frameH - 8;
        const boxAspect = boxW / boxH;
        let drawW = boxW;
        let drawH = boxH;
        let offsetX = pad + 4;
        let offsetY = pad + 4;

        if (imgAspect > boxAspect) {
          drawW = boxH * imgAspect;
          offsetX = pad + 4 - (drawW - boxW) * 0.5;
        } else {
          drawH = boxW / imgAspect;
          offsetY = pad + 4 - (drawH - boxH) * 0.25;
        }
        bCtx.drawImage(portraitImg, offsetX, offsetY, drawW, drawH);
      } else {
        // Resilient tactical fallback backdrop
        const bgGrad = bCtx.createRadialGradient(
          width * 0.5,
          height * 0.35,
          20,
          width * 0.5,
          height * 0.5,
          280
        );
        bgGrad.addColorStop(0, '#1e293b');
        bgGrad.addColorStop(1, '#020617');
        bCtx.fillStyle = bgGrad;
        bCtx.fillRect(0, 0, width, height);
      }

      // Top & Bottom measured dark contrast scrims for HUD legibility
      const topScrim = bCtx.createLinearGradient(0, pad, 0, pad + 95);
      topScrim.addColorStop(0, 'rgba(2, 6, 23, 0.85)');
      topScrim.addColorStop(1, 'rgba(2, 6, 23, 0.0)');
      bCtx.fillStyle = topScrim;
      bCtx.fillRect(pad, pad, frameW, 95);

      const bottomScrim = bCtx.createLinearGradient(
        0,
        height - 205,
        0,
        height - pad
      );
      bottomScrim.addColorStop(0, 'rgba(2, 6, 23, 0.0)');
      bottomScrim.addColorStop(0.28, 'rgba(2, 6, 23, 0.88)');
      bottomScrim.addColorStop(1, 'rgba(2, 6, 23, 0.98)');
      bCtx.fillStyle = bottomScrim;
      bCtx.fillRect(pad, height - 205, frameW, 195);
      bCtx.restore();

      // --- LAYER B: 2D UI CARD FRAME SPRITE (_MainTex with Alpha Mask) ---
      if (customSpriteImg) {
        sCtx.drawImage(customSpriteImg, pad, pad, frameW, frameH);
        return;
      }

      sCtx.save();
      const metallicGrad = sCtx.createLinearGradient(0, 0, width, height);
      metallicGrad.addColorStop(0, raritySpec.frameDarkHex);
      metallicGrad.addColorStop(0.22, raritySpec.framePrimaryHex);
      metallicGrad.addColorStop(0.45, raritySpec.frameSecondaryHex);
      metallicGrad.addColorStop(0.55, raritySpec.frameDarkHex);
      metallicGrad.addColorStop(0.78, raritySpec.framePrimaryHex);
      metallicGrad.addColorStop(1, raritySpec.frameDarkHex);

      // Outer Frame Silhouette
      sCtx.beginPath();
      sCtx.roundRect(pad, pad, frameW, frameH, cornerRadius);

      if (config.borderOnlyMask) {
        // Cut out transparent center window (_MainTex.a = 0) so shine only hits the frame!
        const innerX = pad + thickness;
        const innerY = pad + thickness;
        const innerW = frameW - thickness * 2;
        const innerH = frameH - thickness * 2;
        const innerR = Math.max(6, cornerRadius - thickness * 0.4);
        sCtx.roundRect(innerX, innerY, innerW, innerH, innerR);
        sCtx.fillStyle = metallicGrad;
        sCtx.fill('evenodd');
      } else {
        sCtx.fillStyle = metallicGrad;
        sCtx.fill();
      }

      // Outer & Inner Metallic Bevel Ridges
      sCtx.strokeStyle = raritySpec.frameSecondaryHex;
      sCtx.lineWidth = 2.5;
      sCtx.beginPath();
      sCtx.roundRect(
        pad + 1.5,
        pad + 1.5,
        frameW - 3,
        frameH - 3,
        cornerRadius - 1
      );
      sCtx.stroke();

      const innerX = pad + thickness;
      const innerY = pad + thickness;
      const innerW = frameW - thickness * 2;
      const innerH = frameH - thickness * 2;
      const innerR = Math.max(6, cornerRadius - thickness * 0.4);

      sCtx.strokeStyle = raritySpec.frameSecondaryHex;
      sCtx.lineWidth = 2;
      sCtx.beginPath();
      sCtx.roundRect(innerX, innerY, innerW, innerH, innerR);
      sCtx.stroke();

      // Inner Filigree Double Hairline Border
      sCtx.strokeStyle = raritySpec.framePrimaryHex;
      sCtx.lineWidth = 1;
      sCtx.beginPath();
      sCtx.roundRect(
        innerX + 4,
        innerY + 4,
        innerW - 8,
        innerH - 8,
        Math.max(4, innerR - 2)
      );
      sCtx.stroke();

      // 4 Imperial Corner Medallions (Part of _MainTex Frame)
      const cSize = thickness + 16;
      const corners = [
        [pad, pad],
        [width - pad - cSize, pad],
        [pad, height - pad - cSize],
        [width - pad - cSize, height - pad - cSize],
      ];

      corners.forEach(([cx, cy]) => {
        sCtx.fillStyle = metallicGrad;
        sCtx.strokeStyle = raritySpec.frameSecondaryHex;
        sCtx.lineWidth = 1.8;
        sCtx.beginPath();
        sCtx.roundRect(cx + 2, cy + 2, cSize - 4, cSize - 4, 6);
        sCtx.fill();
        sCtx.stroke();

        // Corner Rarity Gem
        sCtx.fillStyle = raritySpec.cornerGemHex;
        sCtx.beginPath();
        sCtx.arc(cx + cSize / 2, cy + cSize / 2, 4.5, 0, Math.PI * 2);
        sCtx.fill();
      });

      // Top Center Sovereign Crest Plate
      sCtx.fillStyle = metallicGrad;
      sCtx.strokeStyle = raritySpec.frameSecondaryHex;
      sCtx.lineWidth = 1.8;
      sCtx.beginPath();
      sCtx.roundRect(width / 2 - 58, pad - 2, 116, thickness + 8, 8);
      sCtx.fill();
      sCtx.stroke();

      // Lower Nameplate Horizontal Crossbar (Divides Portrait from Hero Info Plate)
      if (config.borderOnlyMask) {
        const barY = height - 148;
        sCtx.fillStyle = metallicGrad;
        sCtx.strokeStyle = raritySpec.frameSecondaryHex;
        sCtx.lineWidth = 1.8;
        sCtx.beginPath();
        sCtx.roundRect(pad + 3, barY, frameW - 6, 14, 4);
        sCtx.fill();
        sCtx.stroke();

        // Center Star Crest Mount on the Crossbar
        sCtx.beginPath();
        sCtx.roundRect(width / 2 - 74, barY - 5, 148, 24, 10);
        sCtx.fill();
        sCtx.stroke();
      }

      // Bottom Center Imperial Seal Plate
      sCtx.fillStyle = metallicGrad;
      sCtx.strokeStyle = raritySpec.frameSecondaryHex;
      sCtx.beginPath();
      sCtx.roundRect(
        width / 2 - 64,
        height - pad - thickness - 2,
        128,
        thickness + 6,
        7
      );
      sCtx.fill();
      sCtx.stroke();

      sCtx.restore();
    };

    drawCardLayers();

    const spriteImageData = sCtx.getImageData(0, 0, width, height);
    const backImageData = bCtx.getImageData(0, 0, width, height);
    const srcPixels = spriteImageData.data;
    const bgPixels = backImageData.data;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const outputImageData = ctx.createImageData(width, height);
    const outPixels = outputImageData.data;

    const renderFrame = (now: number) => {
      const dt = (now - lastFramePerfRef.current) / 1000;
      lastFramePerfRef.current = now;

      if (isPlaying) {
        accumulatedTimeRef.current += dt;
      }

      const timeSec = accumulatedTimeRef.current;
      const interval = Math.max(0.1, config.shineInterval);
      // Exact HLSL formula: float cycleTime = fmod(_Time.y, _ShineInterval);
      const cycleTime = timeSec % interval;
      // Exact HLSL formula: float sweepPos = -1.0 + (cycleTime * _ShineSpeed);
      const sweepPos = -1.0 + cycleTime * config.shineSpeed;

      const angleRad = (config.shineAngle * Math.PI) / 180;
      const dirX = Math.cos(angleRad);
      const dirY = Math.sin(angleRad);

      const halfWidth = config.shineWidth * 0.5;
      const softness = Math.max(0.005, config.shineSoftness);
      const secOffset = config.shineWidth * 0.85;
      const secSoftness = softness * 0.5;

      const shineRgb = hexToNormalizedRgba(config.shineColor);
      const sR = shineRgb.rNum * 255 * config.shineIntensity;
      const sG = shineRgb.gNum * 255 * config.shineIntensity;
      const sB = shineRgb.bNum * 255 * config.shineIntensity;

      const debugMode: DebugViewMode = config.debugView;

      for (let y = 0; y < height; y++) {
        const v = 1.0 - y / height;
        const cy = v - 0.5;

        for (let x = 0; x < width; x++) {
          const u = x / width;
          const cx = u - 0.5;
          const idx = (y * width + x) * 4;

          const texR = srcPixels[idx];
          const texG = srcPixels[idx + 1];
          const texB = srcPixels[idx + 2];
          const texA = srcPixels[idx + 3] / 255.0; // _MainTex.a

          const proj = cx * dirX + cy * dirY;
          const distMain = Math.abs(proj - sweepPos);
          const mainBeam =
            1.0 - smoothstep(halfWidth, halfWidth + softness, distMain);

          const distSec = Math.abs(proj - (sweepPos - secOffset));
          const secBeam =
            (1.0 - smoothstep(0.008, 0.008 + secSoftness, distSec)) *
            config.secondaryRay;

          const totalShineMask = Math.min(1.0, mainBeam + secBeam);

          if (debugMode === 'final') {
            // Additive shine strictly masked by texA (Card Frame Alpha)
            const shineFactor = totalShineMask * texA;
            const frameR = Math.min(255, texR + sR * shineFactor);
            const frameG = Math.min(255, texG + sG * shineFactor);
            const frameB = Math.min(255, texB + sB * shineFactor);

            if (showPortraitLayer && texA < 0.99) {
              const bgR = bgPixels[idx];
              const bgG = bgPixels[idx + 1];
              const bgB = bgPixels[idx + 2];
              const bgA = bgPixels[idx + 3] / 255.0;

              outPixels[idx] = frameR * texA + bgR * (1 - texA);
              outPixels[idx + 1] = frameG * texA + bgG * (1 - texA);
              outPixels[idx + 2] = frameB * texA + bgB * (1 - texA);
              outPixels[idx + 3] = Math.max(texA, bgA) * 255;
            } else {
              outPixels[idx] = frameR;
              outPixels[idx + 1] = frameG;
              outPixels[idx + 2] = frameB;
              outPixels[idx + 3] = srcPixels[idx + 3];
            }
          } else if (debugMode === 'shine-mask') {
            const val = Math.min(255, totalShineMask * 255);
            const maskedVal = val * (config.borderOnlyMask ? texA : 1.0);
            outPixels[idx] = maskedVal * shineRgb.rNum;
            outPixels[idx + 1] = maskedVal * shineRgb.gNum;
            outPixels[idx + 2] = maskedVal * shineRgb.bNum;
            outPixels[idx + 3] = 255;
          } else if (debugMode === 'alpha-mask') {
            const aVal = srcPixels[idx + 3];
            outPixels[idx] = aVal;
            outPixels[idx + 1] = aVal;
            outPixels[idx + 2] = aVal;
            outPixels[idx + 3] = 255;
          } else if (debugMode === 'uv-projection') {
            const normProj = Math.max(0, Math.min(1, (proj + 0.707) / 1.414));
            outPixels[idx] = normProj * 255;
            outPixels[idx + 1] = (1 - Math.abs(proj - sweepPos)) * 180;
            outPixels[idx + 2] = (1 - normProj) * 255;
            outPixels[idx + 3] = texA > 0.05 ? 255 : 70;
          }
        }
      }

      ctx.putImageData(outputImageData, 0, 0);

      // Draw crisp Vector Card HUD Typography Overlay on top of composite when in 'final' mode
      if (debugMode === 'final' && showHudOverlay) {
        const pad = 14;
        const thickness = config.frameThickness;

        ctx.save();
        // 1. Top-Center Rarity & Era Crest Text
        ctx.fillStyle = '#090D16';
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${activeRarity}-RANK · ${selectedHero.era.replace('ERA_', 'E')}`,
          width / 2,
          pad + thickness * 0.5 + 4
        );

        // 2. Top-Left Rarity Seal Badge (Inside Portrait Top Corner)
        const badgeX = pad + thickness + 10;
        const badgeY = pad + thickness + 10;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.86)';
        ctx.strokeStyle = raritySpec.framePrimaryHex;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(badgeX, badgeY, 44, 44, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = raritySpec.framePrimaryHex;
        ctx.font = '800 18px "Cinzel", serif';
        ctx.textAlign = 'center';
        ctx.fillText(activeRarity, badgeX + 22, badgeY + 25);

        ctx.fillStyle = '#CBD5E1';
        ctx.font = '600 8px "JetBrains Mono", monospace';
        ctx.fillText(factionMeta.emblemCode, badgeX + 22, badgeY + 38);

        // 3. Top-Right Level & Class Badge
        const rightX = width - pad - thickness - 84;
        ctx.fillStyle = 'rgba(2, 6, 23, 0.86)';
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(rightX, badgeY, 74, 38, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#F8FAFC';
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillText(
          `LV.${selectedHero.level}`,
          rightX + 66,
          badgeY + 17
        );

        ctx.fillStyle = factionMeta.colorHex;
        ctx.font = '600 9px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          selectedHero.heroClass,
          rightX + 66,
          badgeY + 31
        );

        // 4. Crossbar Star Level (1★ - 6★)
        const barY = height - 148;
        const starsStr =
          '★'.repeat(selectedHero.starLevel) +
          '☆'.repeat(Math.max(0, 6 - selectedHero.starLevel));
        ctx.fillStyle = '#090D16';
        ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(starsStr, width / 2, barY + 11);

        // 5. Hero Name & Historical Title
        ctx.fillStyle = '#FFFBEB';
        ctx.font = '700 16px "Cinzel", serif';
        ctx.textAlign = 'center';
        ctx.fillText(selectedHero.nameMn, width / 2, height - 112);

        ctx.fillStyle = '#FBBF24';
        ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(selectedHero.titleMn, width / 2, height - 94);

        // 6. Bottom Combat Stats Strip (ATK / DEF / HP / SPD)
        const statY = height - 66;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(
          pad + thickness + 8,
          statY - 16,
          width - (pad + thickness + 8) * 2,
          28,
          6
        );
        ctx.fill();
        ctx.stroke();

        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillStyle = '#E2E8F0';
        ctx.textAlign = 'center';
        ctx.fillText(
          `ATK ${selectedHero.baseStats.atk} · DEF ${selectedHero.baseStats.def} · SPD ${selectedHero.baseStats.spd}`,
          width / 2,
          statY + 2
        );

        // 7. Bottom Seal Text (Hero ID & Class Role)
        ctx.fillStyle = '#090D16';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.fillText(
          `${classMeta.id} · SLOT #${selectedHero.preferredGridSlot + 1}`,
          width / 2,
          height - pad - thickness * 0.5 + 4
        );

        ctx.restore();
      }

      setCycleReadout({
        cycleTime,
        sweepPos,
        activeGlint: sweepPos >= -0.85 && sweepPos <= 0.85,
      });

      animationFrameId = requestAnimationFrame(renderFrame);
    };

    lastFramePerfRef.current = performance.now();
    animationFrameId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [
    config,
    selectedHero,
    activeRarity,
    isPlaying,
    showPortraitLayer,
    showHudOverlay,
    loadedPortraits,
    customSpriteImg,
  ]);

  const cycleProgressPercent = Math.min(
    100,
    Math.max(
      0,
      (cycleReadout.cycleTime / Math.max(0.1, config.shineInterval)) * 100
    )
  );

  const displayedSkill =
    activeSkillTab === 'ULTIMATE'
      ? selectedHero.ultimateSkill
      : selectedHero.basicSkill;

  return (
    <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
      {/* 1. Hero Roster Switcher Bar */}
      <div className="p-3 bg-slate-950/80 border-b border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-200">
            Түүхэн Баатар Сонгох (4 Factions · Эх загвар)
          </span>
          <span className="text-xs font-mono text-amber-400">
            {selectedHero.heroId}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {HISTORICAL_HERO_CARDS.map((hero) => {
            const isSelected = hero.heroId === selectedHero.heroId;
            return (
              <button
                key={hero.heroId}
                type="button"
                onClick={() => onSelectHero(hero)}
                className={`px-2.5 py-2 rounded-lg border text-left transition-colors ${
                  isSelected
                    ? 'bg-amber-500/15 border-amber-400/60 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-xs font-bold truncate">
                    {hero.nameMn.split(' ')[0]}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-amber-300">
                    {hero.rarity}
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  {FACTION_META[hero.faction].nameMn}
                </div>
              </button>
            );
          })}
        </div>

        {/* 6 Rarities (D, C, B, A, S, SS) Instant Frame Tester */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="text-xs text-slate-400">
            Зэрэглэлийн Хүрээ (Rarity):
          </span>
          <div className="flex items-center gap-1">
            {(['D', 'C', 'B', 'A', 'S', 'SS'] as HeroRarity[]).map((r) => {
              const spec = RARITY_VISUAL_SPECS[r];
              const isSelected = activeRarity === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => onSelectRarity(r)}
                  className={`px-2.5 py-1 text-xs font-mono font-bold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-slate-800 text-white border-amber-400'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                  style={{
                    borderColor: isSelected ? spec.framePrimaryHex : undefined,
                  }}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Shader Viewport Controls & Debug Buffers */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-1 p-0.5 bg-slate-950 border border-slate-800 rounded-lg">
          {(
            [
              { id: 'final', label: 'Карт' },
              { id: 'shine-mask', label: 'Shine Маск' },
              { id: 'alpha-mask', label: 'Хүрээ Alpha' },
              { id: 'uv-projection', label: 'Ташуу UV' },
            ] as { id: DebugViewMode; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onUpdateConfig({ debugView: tab.id })}
              className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                config.debugView === tab.id
                  ? 'bg-slate-800 text-amber-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            {isPlaying ? 'Зогсоох' : 'Тоглуулах'}
          </button>

          <button
            type="button"
            onClick={handleTriggerShineNow}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Гялбуулах
          </button>
        </div>
      </div>

      {/* 3. Main Interactive Card Canvas */}
      <div
        className="relative flex flex-col items-center justify-center py-5 px-4"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 45%, rgba(245, 158, 11, 0.10), transparent 68%), linear-gradient(45deg, #090d16 25%, transparent 25%), linear-gradient(-45deg, #090d16 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #090d16 75%), linear-gradient(-45deg, transparent 75%, #090d16 75%)',
          backgroundSize:
            '100% 100%, 20px 20px, 20px 20px, 20px 20px, 20px 20px',
          backgroundPosition: '0 0, 0 0, 0 10px, 10px -10px, -10px 0px',
        }}
      >
        <canvas
          ref={canvasRef}
          width={380}
          height={540}
          className="w-[310px] sm:w-[345px] h-auto rounded-2xl shadow-2xl border border-slate-800/90"
        />

        {/* Layer Visibility Toggles below Card */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setShowPortraitLayer((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              showPortraitLayer
                ? 'bg-slate-800 text-slate-200 border-slate-700'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-amber-400" />
            {showPortraitLayer ? 'Баатрын Зурагтай' : 'Зөвхөн Хүрээ (_MainTex)'}
          </button>

          <button
            type="button"
            onClick={() => setShowHudOverlay((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              showHudOverlay
                ? 'bg-slate-800 text-slate-200 border-slate-700'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            <span>UI Бичиглэл: {showHudOverlay ? 'Идэвхтэй' : 'Нуусан'}</span>
          </button>

          <label className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-md cursor-pointer transition-colors whitespace-nowrap shrink-0">
            <Upload className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {customSpriteName
                ? customSpriteName.slice(0, 12)
                : 'Өөрийн PNG Хүрээ'}
            </span>
            <input
              type="file"
              accept="image/png,image/webp,image/svg+xml"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* 4. 2-Second Cycle Scrubber & 3x3 Tactical Grid Preview */}
      <div className="p-3.5 bg-slate-950 border-t border-slate-800 space-y-3.5">
        {/* 2.0s Cycle Timeline */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">
              Shader Цикл (
              <code className="text-amber-300">
                fmod(_Time.y, {config.shineInterval.toFixed(1)})
              </code>
              )
            </span>
            <span className="font-mono text-slate-200 tabular-nums">
              {cycleReadout.cycleTime.toFixed(2)}s /{' '}
              {config.shineInterval.toFixed(2)}s
            </span>
          </div>
          <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
            <div
              className="h-full bg-amber-400 transition-none"
              style={{ width: `${cycleProgressPercent}%` }}
            />
          </div>
        </div>

        {/* 2x3 (Front 3 + Back 3 = 6v6) Tactical Grid Placement & Skill Target Matrix */}
        <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          {/* 2x3 Player Grid vs 2x3 Enemy Grid mini visual */}
          <div className="sm:col-span-5 flex items-center justify-around bg-slate-900/90 border border-slate-800 rounded-lg p-2.5">
            {/* Player 2x3 (Урд 3, Хойд 3) */}
            <div className="text-center space-y-1">
              <div className="text-[10px] font-mono text-slate-400">
                Тоглогч (2×3 = 6)
              </div>
              <div className="grid grid-cols-3 gap-1">
                {Array.from({ length: 6 }).map((_, idx) => {
                  const isHeroPos = idx === selectedHero.preferredGridSlot % 6;
                  const slotHint =
                    idx === 1 ? 'DEF' : idx === 4 ? 'RAGE' : 'SPD';
                  return (
                    <div
                      key={idx}
                      title={
                        idx === 1
                          ? 'Тэргүүн шугам (DEF +25%)'
                          : idx === 4
                            ? 'Хааны Орд (Rage 2x)'
                            : 'Жигүүр (SPD +20%)'
                      }
                      className={`w-5 h-4 rounded-xs border text-[8px] font-mono flex items-center justify-center ${
                        isHeroPos
                          ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200 font-bold'
                          : 'bg-slate-950 border-slate-800 text-slate-500'
                      }`}
                    >
                      {isHeroPos ? '★' : slotHint[0]}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-xs font-mono text-slate-600">VS</div>

            {/* Enemy 2x3 Target Mask */}
            <div className="text-center space-y-1">
              <div className="text-[10px] font-mono text-amber-400">
                Дайсны Бай (2×3 = 6)
              </div>
              <div className="grid grid-cols-3 gap-1">
                {displayedSkill.targetGridMask.slice(0, 6).map((isHit, idx) => (
                  <div
                    key={idx}
                    className={`w-5 h-4 rounded-xs border text-[9px] font-mono flex items-center justify-center ${
                      isHit
                        ? 'bg-rose-500/35 border-rose-400 text-rose-200 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-600'
                    }`}
                  >
                    {isHit ? '×' : ''}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Active Skill Spec */}
          <div className="sm:col-span-7 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setActiveSkillTab('ULTIMATE')}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 ${
                    activeSkillTab === 'ULTIMATE'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Ultimate ({selectedHero.ultimateSkill.rageCost} Rage)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSkillTab('BASIC')}
                  className={`px-2 py-0.5 text-[11px] font-semibold rounded-xs transition-colors whitespace-nowrap shrink-0 ${
                    activeSkillTab === 'BASIC'
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Basic Attack
                </button>
              </div>
              <span className="text-[11px] font-mono text-amber-300 tabular-nums">
                DMG: {displayedSkill.multiplierPercent}% ATK
              </span>
            </div>

            <div className="text-xs font-semibold text-slate-100">
              {displayedSkill.nameMn}
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              {displayedSkill.descriptionMn}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
