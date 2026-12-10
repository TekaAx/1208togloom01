import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Type,
  Sparkles,
  Shield,
  Swords,
  Copy,
  Check,
  Sliders,
  Crown,
  Compass,
  Heart,
  Crosshair,
  AlertTriangle,
  Wrench,
  Layers,
  Download
} from 'lucide-react';
import { HISTORICAL_HERO_CARDS } from '../types/historicalConquerors';
import { Unified180HeroRecord } from '../data/unifiedCharacterDatabase';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from '../data/eraVariantCardExpansion220Data';
import { AI_PAINTED_HERO_PORTRAITS } from '../utils/heroPortrait180Generator';
import { HERO_CULTURAL_FRAME_BY_CODE, HERO_180_CULTURAL_FRAMES } from '../data/culturalFrame180Database';
import { CulturalFiligreeSvgOverlay } from './CulturalCardFrameStudio';

export type CardRankEnum = 'D' | 'C' | 'B' | 'A' | 'S' | 'SS';

export type CyrillicFontKey =
  | 'oswald'
  | 'montserrat'
  | 'cormorant_sc'
  | 'philosopher'
  | 'unbounded'
  | 'playfair'
  | 'forum';

export interface CyrillicFontOption {
  key: CyrillicFontKey;
  name: string;
  tagMn: string;
  cssClass: string;
  fontFamilyCss: string;
  googleFontUrlName: string;
  unityTmpNoteMn: string;
  sampleMongolian: string;
  recommendedForMn: string;
}

export const MONGOLIAN_CYRILLIC_FONTS: CyrillicFontOption[] = [
  {
    key: 'oswald',
    name: 'Oswald Bold (Таны кодонд заасан #1)',
    tagMn: 'Таны C# кодын үндсэн фонт · Тод & Шахуу',
    cssClass: 'font-cyrillic-oswald',
    fontFamilyCss: '"Oswald", "Montserrat", sans-serif',
    googleFontUrlName: 'Oswald Bold (700)',
    unityTmpNoteMn: 'Урт монгол нэр («АЛЕКСАНДР МАКЕДОНСКИЙ», «МАНДУХАЙ СЭЦЭН») 320px өргөнтэй картанд нэг мөрөнд багтаж маш тод уншигдана.',
    sampleMongolian: 'ЧИНГИС ХААН • СҮБЭЭДЭЙ • ТҮВ.60',
    recommendedForMn: 'mongolianTitleFont (heroNameText, rankBadgeText)',
  },
  {
    key: 'montserrat',
    name: 'Montserrat Bold/Black (Таны кодонд заасан #2)',
    tagMn: 'Таны C# кодын хоёрдогч фонт · Цэвэр UI',
    cssClass: 'font-cyrillic-montserrat',
    fontFamilyCss: '"Montserrat", sans-serif',
    googleFontUrlName: 'Montserrat ExtraBold (800)',
    unityTmpNoteMn: 'Ө, Ү үсгийн тиг маш цэвэрхэн, Түв.60 болон баатрын нэр дээр жигд харагдана.',
    sampleMongolian: 'ЧИНГИС ХААН • БӨРТЭ ҮЖИН • ТҮВ.60',
    recommendedForMn: 'mongolianTitleFont болон mongolianBodyFont (levelText)',
  },
  {
    key: 'cormorant_sc',
    name: 'Cormorant SC (Хааны Алтан Бичээс)',
    tagMn: 'Түүхэн Хаадын Тиг (Serif Small-Caps)',
    cssClass: 'font-cyrillic-imperial',
    fontFamilyCss: '"Cormorant SC", "Cormorant Infant", Georgia, serif',
    googleFontUrlName: 'Cormorant SC Bold (700)',
    unityTmpNoteMn: 'Эртний хаадын зарлиг, чулуун сийлбэр мэт сүрлэг титэмт крилл фонт.',
    sampleMongolian: 'ЧИНГИС ХААН • ӨГЭДЭЙ ХААН • ХҮЛЭГҮ',
    recommendedForMn: 'SS ба S зэрэглэлийн хаадын картны нэр',
  },
  {
    key: 'philosopher',
    name: 'Philosopher Bold (Түүхэн Туульс)',
    tagMn: 'RPG Гарчиг ба Ур Чадварын Тиг',
    cssClass: 'font-cyrillic-philosopher',
    fontFamilyCss: '"Philosopher", Georgia, serif',
    googleFontUrlName: 'Philosopher Bold (700)',
    unityTmpNoteMn: 'Уран дугуйлалттай, түүхэн стратегийн тоглоомд онцгой зохицдог крилл фонт.',
    sampleMongolian: 'ТАЛ НУТГИЙН ЭЗЭД • СҮБЭЭДЭЙ БААТАР',
    recommendedForMn: 'Баатрын нэр, Бүлгийн нэр, Ultimate чадвар',
  },
  {
    key: 'unbounded',
    name: 'Unbounded ExtraBold (Тактикийн Тод)',
    tagMn: 'Зэрэглэл (SS/S) & Түв.60-д Төгс',
    cssClass: 'font-cyrillic-unbounded',
    fontFamilyCss: '"Unbounded", sans-serif',
    googleFontUrlName: 'Unbounded ExtraBold (800)',
    unityTmpNoteMn: 'Өргөн геометр бүтэцтэй тул SS, S, A үсэг болон Түв.60 дээр хамгийн хүчирхэг харагдана.',
    sampleMongolian: 'SS • ТҮВ.60 • ЧИНГИС ХААН',
    recommendedForMn: 'rankBadgeText (SS), levelText (Түв.60)',
  },
  {
    key: 'playfair',
    name: 'Playfair Display (Сонгодог Сериф)',
    tagMn: 'Өндөр Контрастт Хааны Фонт',
    cssClass: 'font-cyrillic-playfair',
    fontFamilyCss: '"Playfair Display", Georgia, serif',
    googleFontUrlName: 'Playfair Display ExtraBold (800)',
    unityTmpNoteMn: 'Сонгодог европ ба дорнын хаадын картанд тансаг харагдана.',
    sampleMongolian: 'ЮЛИЙ ЦЕЗАРЬ • САЛАДИН СУЛТАН',
    recommendedForMn: 'Түүхэн намтар, ховор картны гарчиг',
  },
];

// Exact colors from the user's updated CardVisualController.cs
export const RANK_COLOR_SPECS: Record<
  CardRankEnum,
  {
    labelMn: string;
    unityColorCode: string;
    hex: string;
    rgb: [number, number, number];
    borderGradient: string;
    glowHex: string;
    badgeBgRgba: string;
    textGradientTop: string;
    textGradientBottom: string;
  }
> = {
  D: {
    labelMn: 'Саарал (Энгийн)',
    unityColorCode: 'new Color(0.55f, 0.58f, 0.62f)',
    hex: '#8C949E',
    rgb: [140, 148, 158],
    borderGradient: 'linear-gradient(135deg, #b0b8c4 0%, #646b75 50%, #8c949e 100%)',
    glowHex: 'rgba(140, 148, 158, 0.0)',
    badgeBgRgba: 'rgba(42, 44, 47, 0.92)',
    textGradientTop: '#FFFFFF',
    textGradientBottom: '#CBD5E1',
  },
  C: {
    labelMn: 'Маргад Ногоон',
    unityColorCode: 'new Color(0.22f, 0.78f, 0.42f)',
    hex: '#38C76B',
    rgb: [56, 199, 107],
    borderGradient: 'linear-gradient(135deg, #6ee7b7 0%, #15803d 50%, #38c76b 100%)',
    glowHex: 'rgba(56, 199, 107, 0.0)',
    badgeBgRgba: 'rgba(17, 60, 32, 0.92)',
    textGradientTop: '#FFFFFF',
    textGradientBottom: '#86EFAC',
  },
  B: {
    labelMn: 'Тэнгэрийн Цэнхэр',
    unityColorCode: 'new Color(0.18f, 0.58f, 0.98f)',
    hex: '#2E94FA',
    rgb: [46, 148, 250],
    borderGradient: 'linear-gradient(135deg, #93c5fd 0%, #1d4ed8 50%, #2e94fa 100%)',
    glowHex: 'rgba(46, 148, 250, 0.0)',
    badgeBgRgba: 'rgba(14, 44, 75, 0.92)',
    textGradientTop: '#FFFFFF',
    textGradientBottom: '#93C5FD',
  },
  A: {
    labelMn: 'Хааны Нил Ягаан',
    unityColorCode: 'new Color(0.68f, 0.28f, 0.95f)',
    hex: '#AD47F2',
    rgb: [173, 71, 242],
    borderGradient: 'linear-gradient(135deg, #e9d5ff 0%, #6b21a8 50%, #ad47f2 100%)',
    glowHex: 'rgba(173, 71, 242, 0.25)',
    badgeBgRgba: 'rgba(52, 21, 73, 0.92)',
    textGradientTop: '#FFFFFF',
    textGradientBottom: '#E9D5FF',
  },
  S: {
    labelMn: 'Алтан Шаргал',
    unityColorCode: 'new Color(1.00f, 0.76f, 0.12f)',
    hex: '#FFC21F',
    rgb: [255, 194, 31],
    borderGradient: 'linear-gradient(135deg, #fef08a 0%, #b45309 50%, #ffc21f 100%)',
    glowHex: 'rgba(255, 194, 31, 0.55)',
    badgeBgRgba: 'rgba(76, 58, 9, 0.92)',
    textGradientTop: '#FFFBEB',
    textGradientBottom: '#FDE047',
  },
  SS: {
    labelMn: 'Домогт Улаан Алт',
    unityColorCode: 'new Color(0.96f, 0.16f, 0.16f)',
    hex: '#F52929',
    rgb: [245, 41, 41],
    borderGradient: 'linear-gradient(135deg, #fde047 0%, #f52929 45%, #991b1b 80%, #fbbf24 100%)',
    glowHex: 'rgba(245, 41, 41, 0.58)',
    badgeBgRgba: 'rgba(73, 12, 12, 0.92)',
    textGradientTop: '#FFFBEB',
    textGradientBottom: '#FDE047',
  },
};

interface PresetHeroForCard {
  bibleCode: string;
  nameMn: string;
  factionMn: 'Монгол' | 'Өрнөд' | 'Цөл' | 'Дорно';
  classMn: 'Морьт' | 'Танк' | 'Харваач' | 'Эмч' | 'Жанжин';
  defaultRank: CardRankEnum;
  defaultStars: number;
  defaultLevel: number;
  portraitUrl: string;
}

const CARD_HERO_PRESETS: PresetHeroForCard[] = [
  {
    bibleCode: 'HC_001',
    nameMn: 'ЧИНГИС ХААН',
    factionMn: 'Монгол',
    classMn: 'Жанжин',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_001,
  },
  {
    bibleCode: 'HC_002',
    nameMn: 'ХУБИЛАЙ ХААН',
    factionMn: 'Монгол',
    classMn: 'Жанжин',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_002,
  },
  {
    bibleCode: 'HC_003',
    nameMn: 'СҮБЭЭДЭЙ БААТАР',
    factionMn: 'Монгол',
    classMn: 'Морьт',
    defaultRank: 'S',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_003,
  },
  {
    bibleCode: 'HC_011',
    nameMn: 'АЛЕКСАНДР ХААН',
    factionMn: 'Өрнөд',
    classMn: 'Морьт',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_011,
  },
  {
    bibleCode: 'HC_012',
    nameMn: 'ЮЛИЙ ЦЕЗАРЬ',
    factionMn: 'Өрнөд',
    classMn: 'Жанжин',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_012,
  },
  {
    bibleCode: 'HC_021',
    nameMn: 'САЛАДИН СУЛТАН',
    factionMn: 'Цөл',
    classMn: 'Жанжин',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_021,
  },
  {
    bibleCode: 'HC_022',
    nameMn: 'ДОГОЛОН ТӨМӨР',
    factionMn: 'Цөл',
    classMn: 'Морьт',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_022,
  },
  {
    bibleCode: 'HC_031',
    nameMn: 'ОДА НОБУНАГА',
    factionMn: 'Дорно',
    classMn: 'Харваач',
    defaultRank: 'SS',
    defaultStars: 5,
    defaultLevel: 60,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.HC_031,
  },
  {
    bibleCode: 'CAND_042',
    nameMn: 'ТОМОЭ ГОЗЭН',
    factionMn: 'Дорно',
    classMn: 'Харваач',
    defaultRank: 'A',
    defaultStars: 4,
    defaultLevel: 50,
    portraitUrl: AI_PAINTED_HERO_PORTRAITS.CAND_042,
  },
];

function hexToRgbNormalized(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16) || 255;
  const g = parseInt(clean.substring(2, 4), 16) || 217;
  const b = parseInt(clean.substring(4, 6), 16) || 102;
  return [r, g, b];
}

export const CardTypographyAndVisualStudio: React.FC = () => {
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number>(0);
  const [selected180Code, setSelected180Code] = useState<string>('HC_001');
  const [portraitStyleMode, setPortraitStyleMode] = useState<'ai_painted' | 'bespoke_svg'>('ai_painted');
  const [heroName, setHeroName] = useState<string>('ЧИНГИС ХААН');
  const [rank, setRank] = useState<CardRankEnum>('SS');
  const [level, setLevel] = useState<number>(60);
  const [stars, setStars] = useState<number>(5);
  const [faction, setFaction] = useState<'Монгол' | 'Өрнөд' | 'Цөл' | 'Дорно'>('Монгол');
  const [heroClass, setHeroClass] = useState<'Морьт' | 'Танк' | 'Харваач' | 'Эмч' | 'Жанжин'>('Жанжин');

  // Default to Oswald Bold & Montserrat Bold as requested in user's script
  const [selectedTitleFont, setSelectedTitleFont] = useState<CyrillicFontKey>('oswald');
  const [selectedBodyFont, setSelectedBodyFont] = useState<CyrillicFontKey>('montserrat');
  const [nameFontSize, setNameFontSize] = useState<number>(26);
  const [rankFontSize, setRankFontSize] = useState<number>(34);
  const [levelFontSize, setLevelFontSize] = useState<number>(20);
  const [starFontSize, setStarFontSize] = useState<number>(28);

  // Exact Properties from user's Custom/URP_UI_CardShine shader
  const [sheenColorHex, setSheenColorHex] = useState<string>('#FFD966'); // (1.0, 0.85, 0.4, 1.0)
  const [sheenSpeed, setSheenSpeed] = useState<number>(1.75);            // _SheenSpeed = 1.75
  const [sheenWidth, setSheenWidth] = useState<number>(0.12);            // _SheenWidth = 0.12
  const [sheenSharpness, setSheenSharpness] = useState<number>(10.0);    // _SheenSharpness = 10.0
  const [sheenAngle, setSheenAngle] = useState<number>(0.6);             // _SheenAngle = 0.6 rad (~34.4°)
  const [glowIntensity, setGlowIntensity] = useState<number>(1.35);      // _GlowIntensity = 1.0..3.0
  const [pulseSpeed, setPulseSpeed] = useState<number>(3.0);             // _PulseSpeed = 3.0

  const [activeCodeTab, setActiveCodeTab] = useState<
    'urp_shader' | 'generator' | 'controller' | 'css_guide'
  >('urp_shader');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const frameCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeTitleFont = useMemo(
    () => MONGOLIAN_CYRILLIC_FONTS.find((f) => f.key === selectedTitleFont) || MONGOLIAN_CYRILLIC_FONTS[0],
    [selectedTitleFont]
  );

  const activeBodyFont = useMemo(
    () => MONGOLIAN_CYRILLIC_FONTS.find((f) => f.key === selectedBodyFont) || MONGOLIAN_CYRILLIC_FONTS[1],
    [selectedBodyFont]
  );

  const active180Hero: Unified180HeroRecord = useMemo(
    () =>
      UNIFIED_220_FULL_HERO_CARDS_DATABASE.find(
        (h) => h.bibleCode === selected180Code
      ) || UNIFIED_220_FULL_HERO_CARDS_DATABASE[0],
    [selected180Code]
  );

  const activeRankSpec = RANK_COLOR_SPECS[rank];
  const currentPortrait = useMemo(() => {
    if (portraitStyleMode === 'bespoke_svg') {
      return active180Hero.bespokeSvgPortraitUrl;
    }
    if (active180Hero.dedicatedAiPortraitUrl) {
      return active180Hero.dedicatedAiPortraitUrl;
    }
    return active180Hero.factionPaintedPortraitUrl || HISTORICAL_HERO_CARDS[0].portraitUrl;
  }, [portraitStyleMode, active180Hero]);

  const isGlowActive = rank === 'S' || rank === 'SS';
  const isInnerGoldTrimActive = rank === 'A' || rank === 'S' || rank === 'SS';

  const apply180HeroToCard = (hero: Unified180HeroRecord) => {
    setSelected180Code(hero.bibleCode);
    setHeroName(hero.nameMn.toUpperCase());
    setRank(hero.rarity);
    const starVal =
      hero.rarity === 'SS' || hero.rarity === 'S'
        ? 5
        : hero.rarity === 'A'
        ? 4
        : hero.rarity === 'B'
        ? 3
        : hero.rarity === 'C'
        ? 2
        : 1;
    setStars(starVal);
    setLevel(hero.rarity === 'SS' || hero.rarity === 'S' ? 60 : hero.rarity === 'A' ? 50 : 40);
    setFaction(
      hero.factionCode === 'STEPPE_LORDS'
        ? 'Монгол'
        : hero.factionCode === 'WESTERN_CONQUERORS'
        ? 'Өрнөд'
        : hero.factionCode === 'DESERT_LIONS'
        ? 'Цөл'
        : 'Дорно'
    );
    const rLow = hero.roleClassMn.toLowerCase();
    setHeroClass(
      rLow.includes('морьт')
        ? 'Морьт'
        : rLow.includes('танк') || rLow.includes('бамбай')
        ? 'Танк'
        : rLow.includes('харваач') || rLow.includes('буу')
        ? 'Харваач'
        : rLow.includes('эмч') || rLow.includes('стратегич') || rLow.includes('домч')
        ? 'Эмч'
        : 'Жанжин'
    );
    setPortraitStyleMode(hero.hasDedicatedAiPainting ? 'ai_painted' : 'bespoke_svg');
  };

  const handleSelectHeroPreset = (idx: number) => {
    const p = CARD_HERO_PRESETS[idx];
    setSelectedPresetIdx(idx);
    setSelected180Code(p.bibleCode);
    setPortraitStyleMode('ai_painted');
    setHeroName(p.nameMn);
    setRank(p.defaultRank);
    setStars(p.defaultStars);
    setLevel(p.defaultLevel);
    setFaction(p.factionMn);
    setHeroClass(p.classMn);
  };

  // Real-time 60 FPS Canvas Simulation of Custom/URP_UI_CardShine on Frame_Border_Image (8px) & Inner_Gold_Trim (2px)
  useEffect(() => {
    let animId = 0;
    const startTime = performance.now();

    const renderFrameShine = (now: number) => {
      const canvas = frameCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = 320;
      const H = 480;
      ctx.clearRect(0, 0, W, H);

      const timeSec = (now - startTime) * 0.001;

      // Build clipping region for hollow Frame_Border_Image (8px outer frame) + Inner_Gold_Trim (2px at 14px inset)
      ctx.save();
      ctx.beginPath();
      // Outer 8px hollow frame (evenodd)
      ctx.rect(0, 0, W, H);
      ctx.rect(8, 8, W - 16, H - 16);

      // Inner 2px gold trim (when rank >= A)
      if (isInnerGoldTrimActive) {
        ctx.rect(14, 14, W - 28, H - 28);
        ctx.rect(16, 16, W - 32, H - 32);
      }
      ctx.clip('evenodd');

      // 1. Base Tint Color (mainTex * input.color)
      ctx.fillStyle = activeRankSpec.hex;
      ctx.fillRect(0, 0, W, H);

      if (isInnerGoldTrimActive) {
        ctx.fillStyle = rank === 'SS' ? 'rgba(255, 217, 51, 0.9)' : `${activeRankSpec.hex}CC`;
        ctx.fillRect(14, 14, W - 28, H - 28);
      }

      // 2. HLSL Sweeping Sheen Math:
      // float progress = frac(_Time.y * (_SheenSpeed * 0.2));
      // float bandPos = lerp(-0.35, 1.35, progress);
      // float pulse = 0.8 + 0.2 * sin(_Time.y * _PulseSpeed);
      if (glowIntensity > 0.001) {
        const rawProgress = (timeSec * (sheenSpeed * 0.2)) % 1.0;
        const progress = rawProgress < 0 ? rawProgress + 1.0 : rawProgress;
        const bandPos = -0.35 + progress * 1.7;
        const pulse = 0.8 + 0.2 * Math.sin(timeSec * pulseSpeed);

        const cosA = Math.cos(sheenAngle);
        const sinA = Math.sin(sheenAngle);

        // Direction vector along rotated U axis: (cosA, -sinA)
        const dirX = cosA * W;
        const dirY = -sinA * H;
        const centerX = W * 0.5;
        const centerY = H * 0.5;

        const grad = ctx.createLinearGradient(
          centerX - dirX * 0.5,
          centerY - dirY * 0.5,
          centerX + dirX * 0.5,
          centerY + dirY * 0.5
        );

        const [sr, sg, sb] = hexToRgbNormalized(sheenColorHex);
        const peakAlpha = Math.min(1.0, glowIntensity * pulse * 0.85);
        const effectiveHalfWidth = Math.max(0.015, sheenWidth / Math.pow(sheenSharpness, 0.38));

        const startStop = Math.max(0, Math.min(1, bandPos - effectiveHalfWidth));
        const midStop = Math.max(0, Math.min(1, bandPos));
        const endStop = Math.max(0, Math.min(1, bandPos + effectiveHalfWidth));

        grad.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, 0)`);
        if (startStop > 0.001) {
          grad.addColorStop(startStop, `rgba(${sr}, ${sg}, ${sb}, 0)`);
        }
        grad.addColorStop(midStop, `rgba(${sr}, ${sg}, ${sb}, ${peakAlpha.toFixed(3)})`);
        if (endStop < 0.999) {
          grad.addColorStop(endStop, `rgba(${sr}, ${sg}, ${sb}, 0)`);
        }
        grad.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, 0)`);

        // 4. Additive overlay (finalColor.rgb += sheenRGB * finalColor.a)
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      ctx.restore();
      animId = requestAnimationFrame(renderFrameShine);
    };

    animId = requestAnimationFrame(renderFrameShine);
    return () => cancelAnimationFrame(animId);
  }, [
    activeRankSpec.hex,
    isInnerGoldTrimActive,
    rank,
    sheenColorHex,
    sheenSpeed,
    sheenWidth,
    sheenSharpness,
    sheenAngle,
    glowIntensity,
    pulseSpeed,
  ]);

  // 1. Fixed & Upgraded Custom/URP_UI_CardShine Shader Code
  const fixedUrpCardShineShaderCode = useMemo(() => {
    const [sr, sg, sb] = hexToRgbNormalized(sheenColorHex);
    const rFloat = (sr / 255).toFixed(2);
    const gFloat = (sg / 255).toFixed(2);
    const bFloat = (sb / 255).toFixed(2);

    return `// Файлын байршил: Assets/_Project/Shaders/URP_UI_CardShine.shader
// ЗАССАН 4 ЧУХАЛ ЗАСВАР:
// 1. Эхний мөрний "hader" -> "Shader" синтакс алдааг зассан.
// 2. #pragma multi_compile_local _ UNITY_UI_CLIP_RECT болон UNITY_UI_ALPHACLIP нэмсэн
//    (ScrollRect / RectMask2D дотор карт гүйлгэхэд хүрээ хальж харагдахгүй!).
// 3. lerp(-0.35, 1.35, progress) ашиглан ташуу гэрлийн зурвас зүүн дээд булангийн
//    гаднаас бүрэн орж ирээд баруун доод булангаар тасралтгүй гарч дуусдаг болгосон.
// 4. S/SS/A зэрэглэлээс хамаарч CardVisualController.cs-ээс шууд удирдагдана.

Shader "Custom/URP_UI_CardShine"
{
    Properties
    {
        [PerRendererData] _MainTex ("Sprite Texture", 2D) = "white" {}
        _Color ("Tint", Color) = (1,1,1,1)

        [Header(Sheen Settings)]
        _SheenColor ("Sheen Color", Color) = (${rFloat}, ${gFloat}, ${bFloat}, 1.0) // Алтан шар туяа
        _SheenSpeed ("Sheen Speed", Float) = ${sheenSpeed.toFixed(2)}
        _SheenWidth ("Sheen Width", Range(0.01, 0.5)) = ${sheenWidth.toFixed(2)}
        _SheenSharpness ("Sheen Sharpness", Range(1.0, 30.0)) = ${sheenSharpness.toFixed(1)}
        _SheenAngle ("Sheen Angle (Radians)", Float) = ${sheenAngle.toFixed(2)} // ~35 градусын налуу

        [Header(Glow Pulse Settings)]
        _GlowIntensity ("Glow Intensity", Range(0.0, 3.0)) = ${glowIntensity.toFixed(2)}
        _PulseSpeed ("Pulse Speed", Float) = ${pulseSpeed.toFixed(1)}

        // uGUI Mask & Stencil тохиргоо (Canvas шаардлагатай нууц шинжүүд)
        [HideInInspector] _StencilComp ("Stencil Comparison", Float) = 8
        [HideInInspector] _Stencil ("Stencil ID", Float) = 0
        [HideInInspector] _StencilOp ("Stencil Operation", Float) = 0
        [HideInInspector] _StencilReadMask ("Stencil Read Mask", Float) = 255
        [HideInInspector] _StencilWriteMask ("Stencil Write Mask", Float) = 255
        [HideInInspector] _ColorMask ("Color Mask", Float) = 15
        [HideInInspector] _UseUIAlphaClip ("Use Alpha Clip", Float) = 0
    }

    SubShader
    {
        Tags
        {
            "Queue"="Transparent"
            "IgnoreProjector"="True"
            "RenderType"="Transparent"
            "PreviewType"="Plane"
            "CanUseSpriteAtlas"="True"
            "RenderPipeline"="UniversalPipeline"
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
            Name "Default"
            HLSLPROGRAM
            #pragma vertex vert
            #pragma fragment frag
            #pragma target 2.0

            // ЧУХАЛ: uGUI ScrollRect (RectMask2D) болон AlphaClip ажиллуулах түлхүүр үгс
            #pragma multi_compile_local _ UNITY_UI_CLIP_RECT
            #pragma multi_compile_local _ UNITY_UI_ALPHACLIP

            #include "Packages/com.unity.render-pipelines.core/ShaderLibrary/Common.hlsl"
            #include "Packages/com.unity.render-pipelines.universal/ShaderLibrary/Core.hlsl"

            struct Attributes
            {
                float4 positionOS   : POSITION;
                float4 color        : COLOR;
                float2 uv           : TEXCOORD0;
                UNITY_VERTEX_INPUT_INSTANCE_ID
            };

            struct Varyings
            {
                float4 positionCS   : SV_POSITION;
                float4 color        : COLOR;
                float2 uv           : TEXCOORD0;
                float4 worldPosition: TEXCOORD1;
                UNITY_VERTEX_OUTPUT_STEREO
            };

            TEXTURE2D(_MainTex);
            SAMPLER(sampler_MainTex);

            CBUFFER_START(UnityPerMaterial)
                float4 _MainTex_ST;
                float4 _Color;
                float4 _SheenColor;
                float _SheenSpeed;
                float _SheenWidth;
                float _SheenSharpness;
                float _SheenAngle;
                float _GlowIntensity;
                float _PulseSpeed;
                float4 _ClipRect; // RectMask2D clipping координат
            CBUFFER_END

            Varyings vert(Attributes input)
            {
                Varyings output = (Varyings)0;
                UNITY_SETUP_INSTANCE_ID(input);
                UNITY_INITIALIZE_VERTEX_OUTPUT_STEREO(output);

                output.worldPosition = input.positionOS;
                output.positionCS = TransformObjectToHClip(input.positionOS.xyz);
                output.uv = TRANSFORM_TEX(input.uv, _MainTex);
                output.color = input.color * _Color;
                return output;
            }

            half4 frag(Varyings input) : SV_Target
            {
                // 1. Үндсэн Sprite текстурийг унших
                half4 mainTex = SAMPLE_TEXTURE2D(_MainTex, sampler_MainTex, input.uv);
                half4 finalColor = mainTex * input.color;

                // 2. UV координатаар Sweeping Sheen (Гүйх гэрлийн зурвас) тооцоолох
                float2 centeredUV = input.uv - 0.5;
                float cosA = cos(_SheenAngle);
                float sinA = sin(_SheenAngle);

                // Эргүүлсэн U координат
                float rotU = (centeredUV.x * cosA - centeredUV.y * sinA) + 0.5;

                // Цаг хугацаагаар зурвасыг булангийн гаднаас (-0.35 -> 1.35) тасралтгүй гүйлгэх
                float progress = frac(_Time.y * (_SheenSpeed * 0.2));
                float bandCenter = lerp(-0.35, 1.35, progress);
                float distFromBand = abs(rotU - bandCenter);

                // Нарийн, тод гэрлийн судал үүсгэх томьёо
                float sheenFactor = saturate(1.0 - (distFromBand / max(0.001, _SheenWidth)));
                sheenFactor = pow(sheenFactor, _SheenSharpness);

                // 3. Хүрээний лугшилт (Glow Pulse)
                float pulse = 0.8 + 0.2 * sin(_Time.y * _PulseSpeed);
                half3 sheenRGB = _SheenColor.rgb * sheenFactor * _GlowIntensity * pulse;

                // 4. Текстурийн Альфа сувгийг хадгалан гэрлийг нэмж уусгах (Additive overlay)
                finalColor.rgb += sheenRGB * finalColor.a;

                // 5. uGUI RectMask2D дэмжлэг (Хэрэв ScrollRect / RectMask дотор байвал таслах)
                #ifdef UNITY_UI_CLIP_RECT
                    half2 m = saturate((_ClipRect.zw - _ClipRect.xy - abs(input.worldPosition.xy * 2.0 - (_ClipRect.xy + _ClipRect.zw))) * 1000.0);
                    finalColor.a *= m.x * m.y;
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
  }, [
    sheenColorHex,
    sheenSpeed,
    sheenWidth,
    sheenSharpness,
    sheenAngle,
    glowIntensity,
    pulseSpeed,
  ]);

  // 2. Fixed & Upgraded CardTemplateGenerator.cs (Automatically assigns Custom/URP_UI_CardShine Material)
  const fixedEditorGeneratorCode = useMemo(() => {
    return `// Файлын байршил: Assets/_Project/Scripts/Editor/CardTemplateGenerator.cs
// Custom/URP_UI_CardShine шейдерийг автоматаар хайж материал үүсгээд
// Frame_Border_Image ба Inner_Gold_Trim дээр шууд холбодог Editor скрипт:

#if UNITY_EDITOR
using UnityEngine;
using UnityEditor;
using UnityEngine.UI;
using TMPro;

public class CardTemplateGenerator : EditorWindow
{
    [MenuItem("Tools/Mongol Game/Create Upgraded Card Design")]
    public static void CreateCardUI()
    {
        Canvas canvas = Object.FindFirstObjectByType<Canvas>();
        if (canvas == null)
        {
            GameObject canvasObj = new GameObject("MainCanvas");
            canvas = canvasObj.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            CanvasScaler scaler = canvasObj.AddComponent<CanvasScaler>();
            scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.referenceResolution = new Vector2(1080, 1920);
            canvasObj.AddComponent<GraphicRaycaster>();
        }

        // Төсөл дотроос үүсгэсэн Монгол TMP Font Asset-ийг автоматаар хайх
        TMP_FontAsset foundFont = null;
        string[] guids = AssetDatabase.FindAssets("t:TMP_FontAsset");
        if (guids != null && guids.Length > 0)
        {
            string path = AssetDatabase.GUIDToAssetPath(guids[0]);
            foundFont = AssetDatabase.LoadAssetAtPath<TMP_FontAsset>(path);
        }

        // Custom/URP_UI_CardShine шейдерээс Material үүсгэх
        Shader shineShader = Shader.Find("Custom/URP_UI_CardShine");
        Material cardShineMat = shineShader != null ? new Material(shineShader) : null;
        if (cardShineMat != null)
        {
            cardShineMat.SetFloat("_SheenSpeed", ${sheenSpeed.toFixed(2)}f);
            cardShineMat.SetFloat("_SheenWidth", ${sheenWidth.toFixed(2)}f);
            cardShineMat.SetFloat("_SheenSharpness", ${sheenSharpness.toFixed(1)}f);
            cardShineMat.SetFloat("_SheenAngle", ${sheenAngle.toFixed(2)}f);
            cardShineMat.SetFloat("_GlowIntensity", ${glowIntensity.toFixed(2)}f);
            cardShineMat.SetFloat("_PulseSpeed", ${pulseSpeed.toFixed(1)}f);
        }

        // Голоороо цоорхой 9-Slice Хүрээ ба Градиент Sprite-уудыг процедурын аргаар үүсгэх
        Sprite outerFrameSprite = CreateHollowFrameSprite(64, 64, 8);
        Sprite innerTrimSprite  = CreateHollowFrameSprite(64, 64, 2);
        Sprite bottomGradSprite = CreateVerticalGradientSprite(32, 128);
        Sprite roundedBoxSprite = CreateHollowFrameSprite(32, 32, 16);

        // 1. Үндсэн Картын Хайрцаг (320x480)
        GameObject cardRoot = new GameObject("Card_Template_Pro");
        cardRoot.transform.SetParent(canvas.transform, false);
        RectTransform rootRect = cardRoot.AddComponent<RectTransform>();
        rootRect.sizeDelta = new Vector2(320, 480);
        cardRoot.AddComponent<Button>();

        CardVisualController controller = cardRoot.AddComponent<CardVisualController>();
        controller.mongolianTitleFont = foundFont;
        controller.mongolianBodyFont = foundFont;
        controller.cardShineMaterial = cardShineMat;

        // 2. Арын Гэрэлтэлт (Background Glow · Картаас гадагш 18px тэлнэ)
        GameObject glowObj = CreateUIElement("Background_Glow", cardRoot.transform);
        StretchFull(glowObj.GetComponent<RectTransform>(), -18);
        Image glowImg = glowObj.AddComponent<Image>();
        glowImg.sprite = outerFrameSprite;
        glowImg.type = Image.Type.Sliced;
        glowImg.raycastTarget = false;
        controller.backgroundGlow = glowImg;

        // 3. Баатрын Зураг (Hero Portrait · 8px дотогш)
        GameObject portraitObj = CreateUIElement("Hero_Portrait_Image", cardRoot.transform);
        StretchFull(portraitObj.GetComponent<RectTransform>(), 8);
        Image portraitImg = portraitObj.AddComponent<Image>();
        portraitImg.color = new Color(0.18f, 0.18f, 0.22f, 1f);
        portraitImg.preserveAspect = false;
        controller.heroPortraitImage = portraitImg;

        // 4. Доод Хар Сүүдэр (Зөөлөн ууссан градиент · Нэр ба Од тод уншигдах дэвсгэр)
        GameObject gradObj = CreateUIElement("Bottom_Dark_Gradient", cardRoot.transform);
        RectTransform gradRect = gradObj.GetComponent<RectTransform>();
        gradRect.anchorMin = new Vector2(0, 0);
        gradRect.anchorMax = new Vector2(1, 0);
        gradRect.pivot = new Vector2(0.5f, 0);
        gradRect.anchoredPosition = new Vector2(0, 8);
        gradRect.sizeDelta = new Vector2(-16, 165);
        Image gradImg = gradObj.AddComponent<Image>();
        gradImg.sprite = bottomGradSprite;
        gradImg.color = new Color(0.03f, 0.04f, 0.08f, 0.94f);
        gradImg.raycastTarget = false;
        controller.bottomDarkGradient = gradImg;

        // 5. Дотор Нарийн Алтан Хүрээ (Inner Gold Trim · Custom/URP_UI_CardShine Материалтай!)
        GameObject innerObj = CreateUIElement("Inner_Gold_Trim", cardRoot.transform);
        StretchFull(innerObj.GetComponent<RectTransform>(), 14);
        Image innerImg = innerObj.AddComponent<Image>();
        innerImg.sprite = innerTrimSprite;
        innerImg.type = Image.Type.Sliced;
        innerImg.material = cardShineMat;
        innerImg.raycastTarget = false;
        controller.innerGoldTrim = innerImg;

        // 6. Картын Гадна Зузаан Хүрээ (Frame Border · Custom/URP_UI_CardShine Материалтай!)
        GameObject frameObj = CreateUIElement("Frame_Border_Image", cardRoot.transform);
        StretchFull(frameObj.GetComponent<RectTransform>(), 0);
        Image frameImg = frameObj.AddComponent<Image>();
        frameImg.sprite = outerFrameSprite;
        frameImg.type = Image.Type.Sliced;
        frameImg.material = cardShineMat;
        frameImg.raycastTarget = false;
        controller.frameBorderImage = frameImg;

        // 7. Зүүн Дээд Булан: Зэрэглэлийн Бамбай (SS, S, A...)
        GameObject badgeBgObj = CreateUIElement("Rank_Badge_Bg", cardRoot.transform);
        RectTransform badgeRect = badgeBgObj.GetComponent<RectTransform>();
        badgeRect.anchorMin = new Vector2(0, 1);
        badgeRect.anchorMax = new Vector2(0, 1);
        badgeRect.pivot = new Vector2(0, 1);
        badgeRect.anchoredPosition = new Vector2(14, -14);
        badgeRect.sizeDelta = new Vector2(68, 54);
        Image badgeBgImg = badgeBgObj.AddComponent<Image>();
        badgeBgImg.sprite = roundedBoxSprite;
        badgeBgImg.type = Image.Type.Sliced;
        Outline badgeOutline = badgeBgObj.AddComponent<Outline>();
        badgeOutline.effectColor = new Color(1f, 0.84f, 0.2f, 0.65f);
        badgeOutline.effectDistance = new Vector2(1.5f, -1.5f);
        controller.rankBadgeBg = badgeBgImg;

        GameObject rankObj = CreateUIElement("Rank_Badge_Text", badgeBgObj.transform);
        StretchFull(rankObj.GetComponent<RectTransform>(), 0);
        TextMeshProUGUI rankTxt = rankObj.AddComponent<TextMeshProUGUI>();
        rankTxt.text = "SS";
        rankTxt.fontSize = ${rankFontSize};
        rankTxt.fontStyle = FontStyles.Bold;
        rankTxt.alignment = TextAlignmentOptions.Center;
        controller.rankBadgeText = rankTxt;

        // 8. Баруун Дээд Булан: Түвшин (Түв.60)
        GameObject lvlBgObj = CreateUIElement("Level_Bg", cardRoot.transform);
        RectTransform lvlRect = lvlBgObj.GetComponent<RectTransform>();
        lvlRect.anchorMin = new Vector2(1, 1);
        lvlRect.anchorMax = new Vector2(1, 1);
        lvlRect.pivot = new Vector2(1, 1);
        lvlRect.anchoredPosition = new Vector2(-14, -14);
        lvlRect.sizeDelta = new Vector2(105, 42);
        Image lvlBg = lvlBgObj.AddComponent<Image>();
        lvlBg.color = new Color(0.04f, 0.06f, 0.1f, 0.82f);
        Outline lvlOutline = lvlBgObj.AddComponent<Outline>();
        lvlOutline.effectColor = new Color(1f, 1f, 1f, 0.2f);
        lvlOutline.effectDistance = new Vector2(1f, -1f);

        GameObject lvlObj = CreateUIElement("Level_Text", lvlBgObj.transform);
        StretchFull(lvlObj.GetComponent<RectTransform>(), 0);
        TextMeshProUGUI lvlTxt = lvlObj.AddComponent<TextMeshProUGUI>();
        lvlTxt.text = "Түв.60";
        lvlTxt.fontSize = ${levelFontSize};
        lvlTxt.fontStyle = FontStyles.Bold;
        lvlTxt.alignment = TextAlignmentOptions.Center;
        controller.levelText = lvlTxt;

        // 9. Одны Хайрцаг (1-5 Stars)
        GameObject starsContainer = CreateUIElement("Stars_Container", cardRoot.transform);
        RectTransform starsRect = starsContainer.GetComponent<RectTransform>();
        starsRect.anchorMin = new Vector2(0.5f, 0);
        starsRect.anchorMax = new Vector2(0.5f, 0);
        starsRect.pivot = new Vector2(0.5f, 0);
        starsRect.anchoredPosition = new Vector2(0, 68);
        starsRect.sizeDelta = new Vector2(240, 36);
        HorizontalLayoutGroup hLayout = starsContainer.AddComponent<HorizontalLayoutGroup>();
        hLayout.childAlignment = TextAnchor.MiddleCenter;
        hLayout.spacing = 6;
        hLayout.childControlWidth = false;
        hLayout.childControlHeight = false;

        controller.starIcons = new GameObject[5];
        for (int i = 0; i < 5; i++)
        {
            GameObject star = CreateUIElement("Star_" + (i + 1), starsContainer.transform);
            star.GetComponent<RectTransform>().sizeDelta = new Vector2(32, 32);
            TextMeshProUGUI starTxt = star.AddComponent<TextMeshProUGUI>();
            starTxt.text = "★";
            starTxt.fontSize = ${starFontSize};
            starTxt.color = new Color(1f, 0.84f, 0.1f);
            starTxt.alignment = TextAlignmentOptions.Center;
            if (foundFont != null) starTxt.font = foundFont;
            controller.starIcons[i] = star;
        }

        // 10. Баатрын Нэр (Монгол Кирилл)
        GameObject nameObj = CreateUIElement("Hero_Name_Text", cardRoot.transform);
        RectTransform nameRect = nameObj.GetComponent<RectTransform>();
        nameRect.anchorMin = new Vector2(0, 0);
        nameRect.anchorMax = new Vector2(1, 0);
        nameRect.pivot = new Vector2(0.5f, 0);
        nameRect.anchoredPosition = new Vector2(0, 22);
        nameRect.sizeDelta = new Vector2(-28, 44);
        TextMeshProUGUI nameTxt = nameObj.AddComponent<TextMeshProUGUI>();
        nameTxt.text = "ЧИНГИС ХААН";
        nameTxt.fontSize = ${nameFontSize};
        nameTxt.fontStyle = FontStyles.Bold;
        nameTxt.alignment = TextAlignmentOptions.Center;
        nameTxt.enableAutoSizing = true;
        nameTxt.fontSizeMin = 16;
        nameTxt.fontSizeMax = ${nameFontSize};
        controller.heroNameText = nameTxt;

        // Анхны утгаар Чингис Хааны картыг туршиж харуулах
        controller.SetupCard("ЧИНГИС ХААН", 60, CardRank.SS, 5, null);
        Selection.activeGameObject = cardRoot;
        Debug.Log("[Historical Conquerors] Custom/URP_UI_CardShine шейдертэй Card_Template_Pro (320x480) амжилттай үүслээ!");
    }

    private static GameObject CreateUIElement(string name, Transform parent)
    {
        GameObject obj = new GameObject(name);
        obj.transform.SetParent(parent, false);
        obj.AddComponent<RectTransform>();
        return obj;
    }

    private static void StretchFull(RectTransform rect, float padding)
    {
        rect.anchorMin = Vector2.zero;
        rect.anchorMax = Vector2.one;
        rect.offsetMin = new Vector2(padding, padding);
        rect.offsetMax = new Vector2(-padding, -padding);
    }

    private static Sprite CreateHollowFrameSprite(int width, int height, int borderThickness)
    {
        Texture2D tex = new Texture2D(width, height, TextureFormat.RGBA32, false);
        for (int y = 0; y < height; y++)
        {
            for (int x = 0; x < width; x++)
            {
                bool isBorder = x < borderThickness || x >= width - borderThickness ||
                                y < borderThickness || y >= height - borderThickness;
                tex.SetPixel(x, y, isBorder ? Color.white : Color.clear);
            }
        }
        tex.Apply();
        Vector4 border = new Vector4(borderThickness, borderThickness, borderThickness, borderThickness);
        return Sprite.Create(tex, new Rect(0, 0, width, height), new Vector2(0.5f, 0.5f), 100f, 0, SpriteMeshType.FullRect, border);
    }

    private static Sprite CreateVerticalGradientSprite(int width, int height)
    {
        Texture2D tex = new Texture2D(width, height, TextureFormat.RGBA32, false);
        tex.wrapMode = TextureWrapMode.Clamp;
        for (int y = 0; y < height; y++)
        {
            float t = 1f - ((float)y / (height - 1));
            float alpha = Mathf.Pow(t, 1.35f);
            Color c = new Color(1f, 1f, 1f, alpha);
            for (int x = 0; x < width; x++) tex.SetPixel(x, y, c);
        }
        tex.Apply();
        return Sprite.Create(tex, new Rect(0, 0, width, height), new Vector2(0.5f, 0.5f));
    }
}
#endif`;
  }, [
    nameFontSize,
    rankFontSize,
    levelFontSize,
    starFontSize,
    sheenSpeed,
    sheenWidth,
    sheenSharpness,
    sheenAngle,
    glowIntensity,
    pulseSpeed,
  ]);

  // 3. Fixed & Upgraded CardVisualController.cs (Runtime MonoBehaviour driving Custom/URP_UI_CardShine)
  const fixedControllerCode = useMemo(() => {
    return `// Файлын байршил: Assets/_Project/Scripts/UI/CardVisualController.cs
using UnityEngine;
using UnityEngine.UI;
using TMPro;

public enum CardRank { D, C, B, A, S, SS }

public class CardVisualController : MonoBehaviour
{
    [Header("Монгол Кирилл Фонт Тохиргоо")]
    public TMP_FontAsset mongolianTitleFont; // ${activeTitleFont.googleFontUrlName} (TMP Font Asset)
    public TMP_FontAsset mongolianBodyFont;  // ${activeBodyFont.googleFontUrlName} (TMP Font Asset)

    [Header("Custom/URP_UI_CardShine Материал")]
    public Material cardShineMaterial;       // Custom/URP_UI_CardShine шейдертэй материал

    [Header("Картын Үндсэн Давхаргууд")]
    public Image backgroundGlow;      // Ар талын гэрэлтэлт (SS/S зэрэглэлд асна)
    public Image heroPortraitImage;   // Баатрын зураг (AI-аар зурсан 2:3 зураг)
    public Image bottomDarkGradient;  // Доод талын хар сүүдэр (Нэр, од тод харагдахын тулд)
    public Image frameBorderImage;    // Картын гадна хүрээ
    public Image innerGoldTrim;       // Дотор талын нарийн алтан хүрээ
    public Image rankBadgeBg;         // Зэрэглэлийн үсгийн арын дэвсгэр
    public Image factionIcon;         // Бүлгийн дүрс (Монгол, Өрнөд, Цөл, Дорно)
    public Image classIcon;           // Ангиллын дүрс (Морьт, Танк, Харваач, Эмч)

    [Header("Текст ба Одны Хэсэг")]
    public TextMeshProUGUI heroNameText;  // Баатрын нэр
    public TextMeshProUGUI levelText;     // Түвшин (Түв.60)
    public TextMeshProUGUI rankBadgeText; // Зэрэглэлийн үсэг (SS, S, A...)
    public GameObject[] starIcons;        // 1-ээс 5 ширхэг алтан одны дүрс

    [Header("Зэрэглэлийн Өнгөний Тохиргоо (D -> SS)")]
    public Color colorD  = new Color(0.55f, 0.58f, 0.62f); // Саарал (Энгийн)
    public Color colorC  = new Color(0.22f, 0.78f, 0.42f); // Маргад Ногоон
    public Color colorB  = new Color(0.18f, 0.58f, 0.98f); // Тэнгэрийн Цэнхэр
    public Color colorA  = new Color(0.68f, 0.28f, 0.95f); // Хааны Нил Ягаан
    public Color colorS  = new Color(1.00f, 0.76f, 0.12f); // Алтан Шаргал
    public Color colorSS = new Color(0.96f, 0.16f, 0.16f); // Домогт Улаан Алт

    // Shader Property IDs (GC Alloc 0B байлгахын тулд кэшлэнэ)
    private static readonly int SheenColorID     = Shader.PropertyToID("_SheenColor");
    private static readonly int SheenSpeedID     = Shader.PropertyToID("_SheenSpeed");
    private static readonly int SheenWidthID     = Shader.PropertyToID("_SheenWidth");
    private static readonly int SheenSharpnessID = Shader.PropertyToID("_SheenSharpness");
    private static readonly int SheenAngleID     = Shader.PropertyToID("_SheenAngle");
    private static readonly int GlowIntensityID  = Shader.PropertyToID("_GlowIntensity");
    private static readonly int PulseSpeedID     = Shader.PropertyToID("_PulseSpeed");

    private Material runtimeShineMat;
    private CardRank currentRank;

    private void Awake()
    {
        ApplyMongolianFonts();
        EnsureRuntimeShineMaterial();
    }

    private void OnDestroy()
    {
        if (runtimeShineMat != null)
            Destroy(runtimeShineMat);
    }

    private void EnsureRuntimeShineMaterial()
    {
        if (runtimeShineMat != null) return;

        Shader s = Shader.Find("Custom/URP_UI_CardShine");
        if (cardShineMaterial != null)
            runtimeShineMat = new Material(cardShineMaterial);
        else if (s != null)
            runtimeShineMat = new Material(s);

        if (runtimeShineMat != null)
        {
            if (frameBorderImage != null) frameBorderImage.material = runtimeShineMat;
            if (innerGoldTrim != null) innerGoldTrim.material = runtimeShineMat;
        }
    }

    private void Update()
    {
        // SS болон S зэрэглэлийн карт дээр зөөлөн амьсгалах мэт гэрэлтэх эффект
        if (backgroundGlow != null && backgroundGlow.gameObject.activeSelf)
        {
            float pulse = 0.35f + Mathf.PingPong(Time.time * 0.6f, 0.35f);
            Color c = backgroundGlow.color;
            c.a = pulse;
            backgroundGlow.color = c;
        }
    }

    public void ApplyMongolianFonts()
    {
        if (mongolianTitleFont != null)
        {
            if (heroNameText != null)
            {
                heroNameText.font = mongolianTitleFont;
                StyleTextWithOutline(heroNameText, 0.22f);
            }
            if (rankBadgeText != null)
            {
                rankBadgeText.font = mongolianTitleFont;
                StyleTextWithOutline(rankBadgeText, 0.25f);
            }
        }

        if (mongolianBodyFont != null && levelText != null)
        {
            levelText.font = mongolianBodyFont;
            StyleTextWithOutline(levelText, 0.20f);
        }
    }

    private void StyleTextWithOutline(TextMeshProUGUI tmp, float outlineWidth)
    {
        tmp.outlineWidth = outlineWidth;
        tmp.outlineColor = new Color32(10, 10, 15, 255);
    }

    public void SetupCard(string heroName, int level, CardRank rank, int stars, Sprite portrait)
    {
        currentRank = rank;
        ApplyMongolianFonts();
        EnsureRuntimeShineMaterial();

        if (heroNameText != null) heroNameText.text = heroName;
        if (levelText != null) levelText.text = "Түв." + level;
        if (rankBadgeText != null) rankBadgeText.text = rank.ToString();

        if (portrait != null && heroPortraitImage != null)
            heroPortraitImage.sprite = portrait;

        Color activeColor = GetRankColor(rank);

        // Гадна болон дотор хүрээний өнгө тохируулах
        if (frameBorderImage != null) frameBorderImage.color = activeColor;
        if (rankBadgeBg != null) rankBadgeBg.color = new Color(activeColor.r * 0.3f, activeColor.g * 0.3f, activeColor.b * 0.3f, 0.9f);
        if (rankBadgeText != null)
        {
            rankBadgeText.color = (rank == CardRank.SS || rank == CardRank.S)
                ? new Color(1f, 0.92f, 0.5f)
                : Color.white;
        }

        if (heroNameText != null)
        {
            heroNameText.color = (rank == CardRank.SS || rank == CardRank.S)
                ? new Color(1f, 0.96f, 0.82f)
                : Color.white;
        }

        if (innerGoldTrim != null)
        {
            innerGoldTrim.gameObject.SetActive(rank >= CardRank.A);
            innerGoldTrim.color = (rank == CardRank.SS)
                ? new Color(1f, 0.85f, 0.2f, 0.85f)
                : new Color(activeColor.r, activeColor.g, activeColor.b, 0.6f);
        }

        if (backgroundGlow != null)
        {
            backgroundGlow.gameObject.SetActive(rank == CardRank.S || rank == CardRank.SS);
            backgroundGlow.color = new Color(activeColor.r, activeColor.g, activeColor.b, 0.5f);
        }

        // Custom/URP_UI_CardShine шейдерийн параметрүүдийг зэрэглэлээр тохируулах
        if (runtimeShineMat != null)
        {
            float rankGlow = rank == CardRank.SS ? ${glowIntensity.toFixed(2)}f :
                             rank == CardRank.S  ? ${(glowIntensity * 0.82).toFixed(2)}f :
                             rank == CardRank.A  ? ${(glowIntensity * 0.45).toFixed(2)}f : 0.0f;

            runtimeShineMat.SetColor(SheenColorID, new Color(1.0f, 0.85f, 0.4f, 1.0f));
            runtimeShineMat.SetFloat(SheenSpeedID, ${sheenSpeed.toFixed(2)}f);
            runtimeShineMat.SetFloat(SheenWidthID, ${sheenWidth.toFixed(2)}f);
            runtimeShineMat.SetFloat(SheenSharpnessID, ${sheenSharpness.toFixed(1)}f);
            runtimeShineMat.SetFloat(SheenAngleID, ${sheenAngle.toFixed(2)}f);
            runtimeShineMat.SetFloat(GlowIntensityID, rankGlow);
            runtimeShineMat.SetFloat(PulseSpeedID, ${pulseSpeed.toFixed(1)}f);
        }

        if (starIcons != null)
        {
            for (int i = 0; i < starIcons.Length; i++)
            {
                if (starIcons[i] != null)
                    starIcons[i].SetActive(i < stars);
            }
        }
    }

    private Color GetRankColor(CardRank rank)
    {
        switch (rank)
        {
            case CardRank.D:  return colorD;
            case CardRank.C:  return colorC;
            case CardRank.B:  return colorB;
            case CardRank.A:  return colorA;
            case CardRank.S:  return colorS;
            case CardRank.SS: return colorSS;
            default:          return colorD;
        }
    }
}`;
  }, [
    activeTitleFont,
    activeBodyFont,
    sheenSpeed,
    sheenWidth,
    sheenSharpness,
    sheenAngle,
    glowIntensity,
    pulseSpeed,
  ]);

  // 4. Mongolian Cyrillic Card Typography CSS Style Guide (from src/index.css)
  const mongolianCssStyleGuideCode = useMemo(() => {
    return `/* Файлын байршил: src/index.css
 * МОНГОЛ КРИЛЛ (Ө, Ү) КАРТЫН ТИПОГРАФИЙН CSS STYLE GUIDE & UTILITY CLASSES
 */

:root {
  --font-mn-card-title: "Oswald", "Montserrat", sans-serif;
  --font-mn-card-imperial: "Cormorant SC", "Philosopher", Georgia, serif;
  --font-mn-card-body: "Montserrat", sans-serif;
  --font-mn-card-badge: "Unbounded", "Oswald", sans-serif;

  /* 8-чиглэлт SDF контур сүүдэр (Ө, Ү үсгийн дотор зайг нарийсгахгүй!) */
  --mn-outline-heavy:
    -1.2px -1.2px 0 #0a0a0f,
     1.2px -1.2px 0 #0a0a0f,
    -1.2px  1.2px 0 #0a0a0f,
     1.2px  1.2px 0 #0a0a0f,
     0px    2px   4px rgba(0, 0, 0, 0.96),
     0px    0px   10px rgba(0, 0, 0, 0.85);

  --mn-outline-crisp:
    -0.9px -0.9px 0 #0a0a0f,
     0.9px -0.9px 0 #0a0a0f,
    -0.9px  0.9px 0 #0a0a0f,
     0.9px  0.9px 0 #0a0a0f,
     0px    1.5px 3px rgba(0, 0, 0, 0.95);
}

/* ШАТЛАЛ 1: Зэрэглэлийн үсэг (SS, S, A, B, C, D) · 34px */
.mn-card-rank-badge {
  font-family: var(--font-mn-card-title);
  font-weight: 800;
  font-size: ${rankFontSize}px;
  line-height: 1;
  letter-spacing: -0.02em;
  color: #ffffff;
  text-shadow: var(--mn-outline-heavy);
}
.mn-card-rank-badge--legendary {
  color: #ffeb80;
  text-shadow: var(--mn-outline-heavy), 0 0 12px rgba(255, 194, 31, 0.55);
}

/* ШАТЛАЛ 2: Баатрын Монгол Крилл Нэр (Hero_Name_Text) · 26px */
.mn-card-hero-name {
  font-family: var(--font-mn-card-title);
  font-weight: 700;
  font-size: ${nameFontSize}px;
  line-height: 1.12;
  letter-spacing: 0.045em;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: var(--mn-outline-heavy);
  font-kerning: normal;
  text-rendering: geometricPrecision;
}
.mn-card-hero-name--legendary {
  color: #fff5cd;
  text-shadow: var(--mn-outline-heavy), 0 0 12px rgba(255, 204, 51, 0.45);
}

/* ШАТЛАЛ 3: Одны тэмдэгт (★★★★★) · 28px */
.mn-card-star-glyph {
  font-family: var(--font-mn-card-title);
  font-size: ${starFontSize}px;
  line-height: 1;
  color: #ffd619;
  text-shadow: 0 2px 4px rgba(0,0,0,0.95), 0 0 8px rgba(255,194,31,0.6);
}

/* ШАТЛАЛ 4: Түвшний текст (Level_Text · "Түв.60") · 20px */
.mn-card-level-text {
  font-family: var(--font-mn-card-body);
  font-weight: 800;
  font-size: ${levelFontSize}px;
  line-height: 1.1;
  letter-spacing: 0.02em;
  font-variant-numeric: tabular-nums;
  color: #f8fafc;
  text-shadow: var(--mn-outline-crisp);
}`;
  }, [nameFontSize, rankFontSize, levelFontSize, starFontSize]);

  const currentDisplayedCode =
    activeCodeTab === 'urp_shader'
      ? fixedUrpCardShineShaderCode
      : activeCodeTab === 'generator'
      ? fixedEditorGeneratorCode
      : activeCodeTab === 'controller'
      ? fixedControllerCode
      : mongolianCssStyleGuideCode;

  return (
    <section id="card-typography-studio" className="w-full">
      <div className="rounded-xl border border-[#23293a] bg-[#0f131c] shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="px-5 py-4 bg-[#131824] border-b border-[#1e2433] flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#f59e0b]/15 text-[#fbbf24] border border-[#f59e0b]/30">
                <Sparkles className="w-3.5 h-3.5" />
                Custom/URP_UI_CardShine • 60 FPS Live HLSL Симуляци
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#10b981]/15 text-[#34d399] border border-[#10b981]/30">
                Card_Template_Pro (320×480) • Монгол Крилл (Ө, Ү)
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#f8fafc] tracking-wide">
              CUSTOM/URP_UI_CARDSHINE ШЕЙДЕР + CARD_TEMPLATE_PRO (320×480) НЭГДСЭН СТУДИ
            </h2>
            <p className="text-xs text-[#94a3b8]">
              Таны илгээсэн `Custom/URP_UI_CardShine` шейдерийн синтакс алдаа (`hader` → `Shader`), `RectMask2D` (`#pragma multi_compile_local _ UNITY_UI_CLIP_RECT`), болон булангийн гүйлтийг засаж, `Frame_Border_Image` + `Inner_Gold_Trim` дээр 60 FPS-ээр бодитоор ажиллууллаа.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => {
                navigator.clipboard.writeText(currentDisplayedCode);
                setCopiedCode(true);
                setTimeout(() => setCopiedCode(false), 2500);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#f59e0b] hover:bg-[#d97706] text-[#090d16] transition-colors cursor-pointer"
            >
              {copiedCode ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Код хуулагдлаа!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>
                    {activeCodeTab === 'urp_shader'
                      ? 'Зассан URP_UI_CardShine.shader хуулах'
                      : activeCodeTab === 'generator'
                      ? 'Зассан CardTemplateGenerator.cs хуулах'
                      : activeCodeTab === 'controller'
                      ? 'Зассан CardVisualController.cs хуулах'
                      : 'index.css Монгол Крилл Style Guide хуулах'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Diagnostic Banner explaining the 4 Shader fixes */}
        <div className="px-5 py-3 bg-[#161c2a] border-b border-[#1e2433] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 text-xs">
          <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#f59e0b]/30">
            <div className="font-semibold text-[#fbbf24] flex items-center gap-1.5 mb-0.5">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Шейдер Засвар #1: `hader` → `Shader`</span>
            </div>
            <div className="text-[11px] text-[#cbd5e1]">
              Таны кодын 1-р мөрөнд `hader "Custom/URP_UI_CardShine"` гэж `S` үсэг гээгдсэн байсныг засаж Unity 6 URP дээр шууд компиляци хийгддэг болгов.
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#10b981]/30">
            <div className="font-semibold text-[#34d399] flex items-center gap-1.5 mb-0.5">
              <Wrench className="w-3.5 h-3.5 shrink-0" />
              <span>Шейдер Засвар #2: RectMask2D Pragma</span>
            </div>
            <div className="text-[11px] text-[#cbd5e1]">
              `#ifdef UNITY_UI_CLIP_RECT` ажиллахын тулд `#pragma multi_compile_local _ UNITY_UI_CLIP_RECT` заавал байх ёстойг нэмж ScrollView дотор хүрээ хальдаг алдааг засав.
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#3b82f6]/30">
            <div className="font-semibold text-[#60a5fa] flex items-center gap-1.5 mb-0.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Шейдер Засвар #3: Булангийн Гүйлт</span>
            </div>
            <div className="text-[11px] text-[#cbd5e1]">
              `0.6 rad (~35°)` налуу үед `rotU` булангуудад `[-0.19, 1.19]` хүрдэг тул `lerp(-0.35, 1.35, progress)` болгож гэрэл булангаас булан дуустал бүтэн гүйдэг болов.
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#a855f7]/30">
            <div className="font-semibold text-[#c084fc] flex items-center gap-1.5 mb-0.5">
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>Шейдер Засвар #4: C# Автомат Холболт</span>
            </div>
            <div className="text-[11px] text-[#cbd5e1]">
              `CardTemplateGenerator.cs` болон `CardVisualController.cs` нь `Frame_Border_Image` ба `Inner_Gold_Trim` дээр уг шейдерийг автоматаар үүсгэж холбоно.
            </div>
          </div>
        </div>

        {/* Main 12-Column Workspace */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT 4 COLS: EXACT 320x480 CARD_TEMPLATE_PRO PREVIEW WITH LIVE 60FPS URP_UI_CARDSHINE */}
          <div className="lg:col-span-4 flex flex-col items-center space-y-4">
            {/* Hero Preset Buttons (9 Flagship AI-Painted Portraits) */}
            <div className="w-full space-y-2">
              <div className="text-[11px] font-mono text-[#fbbf24] text-center">
                9 AI Уран Зурагтай Гол Баатрууд + Бүх 272 Дүр (HC001–HC272) Сонгох:
              </div>
              <div className="w-full flex flex-wrap items-center justify-center gap-1.5">
                {CARD_HERO_PRESETS.map((p, idx) => (
                  <button
                    key={p.nameMn}
                    onClick={() => handleSelectHeroPreset(idx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                      selected180Code === p.bibleCode
                        ? 'bg-[#f59e0b] text-[#090d16]'
                        : 'bg-[#161c2a] text-[#94a3b8] hover:text-[#f8fafc] border border-[#23293a]'
                    }`}
                  >
                    {p.nameMn}
                  </button>
                ))}
              </div>

              {/* 272-Character Dropdown Selector + Portrait Mode Switch */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 pt-1">
                <select
                  value={selected180Code}
                  onChange={(e) => {
                    const found = UNIFIED_220_FULL_HERO_CARDS_DATABASE.find(
                      (h) => h.bibleCode === e.target.value
                    );
                    if (found) apply180HeroToCard(found);
                  }}
                  className="sm:col-span-8 bg-[#141926] border border-[#2c354d] rounded-lg px-2.5 py-1.5 text-xs text-[#f8fafc] focus:outline-none focus:border-[#f59e0b]"
                >
                  <optgroup label="Үндсэн 272 Карт (HC001 – HC272)">
                    {UNIFIED_220_FULL_HERO_CARDS_DATABASE.map((h) => (
                      <option key={h.bibleCode} value={h.bibleCode}>
                        {`HC${String(h.index).padStart(3, '0')}`} · {h.nameMn} ({h.rarity} • {h.roleClassMn})
                      </option>
                    ))}
                  </optgroup>
                </select>

                <div className="sm:col-span-4 flex items-center bg-[#141926] p-0.5 rounded-lg border border-[#2c354d]">
                  <button
                    type="button"
                    onClick={() => setPortraitStyleMode('ai_painted')}
                    className={`flex-1 py-1 px-1.5 rounded text-[10px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      portraitStyleMode === 'ai_painted'
                        ? 'bg-[#f59e0b] text-[#090d16]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    AI Зураг
                  </button>
                  <button
                    type="button"
                    onClick={() => setPortraitStyleMode('bespoke_svg')}
                    className={`flex-1 py-1 px-1.5 rounded text-[10px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      portraitStyleMode === 'bespoke_svg'
                        ? 'bg-[#10b981] text-[#06130e]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    272 Силуэт
                  </button>
                </div>
              </div>

              {/* Active 180-Hero Short Biography, Era & Cultural Filigree Pattern Banner */}
              <div className="p-2.5 rounded-lg bg-[#141926] border border-[#23293a] text-[11px] space-y-1">
                <div className="flex items-center justify-between gap-2 font-mono">
                  <span className="text-[#fbbf24] font-bold">
                    {active180Hero.bibleCode} • {active180Hero.nameEn}
                  </span>
                  <span className="text-[#94a3b8]">
                    {active180Hero.eraNameMn} ({active180Hero.historicalPeriod})
                  </span>
                </div>
                <p className="text-[#cbd5e1] leading-snug">
                  <strong className="text-[#34d399]">Товч намтар: </strong>
                  {active180Hero.shortHistoryMn}
                </p>
                {(() => {
                  const cf =
                    HERO_CULTURAL_FRAME_BY_CODE[active180Hero.bibleCode] ||
                    HERO_180_CULTURAL_FRAMES[0];
                  return (
                    <div className="pt-1 border-t border-[#23293a] text-[10px] text-[#fbbf24] flex flex-wrap items-center justify-between gap-1">
                      <span>
                        <strong>Үндэсний хүрээ ({cf.civSpec.sectionCode}): </strong>
                        <span className="text-[#e2e8f0]">{cf.civSpec.patternNameMn}</span>
                      </span>
                      <span style={{ color: cf.civSpec.gemColorHex }} className="font-semibold">
                        ◆ {cf.civSpec.cornerGemNameMn}
                      </span>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* EXACT 320x480 PIXEL RATIO CARD_TEMPLATE_PRO */}
            <div className="relative flex items-center justify-center py-4 px-4">
              <div
                className="relative select-none"
                style={{
                  width: '320px',
                  height: '480px',
                }}
              >
                {/* 2. Background_Glow (StretchFull -18px, Active on S & SS with PingPong Pulse) */}
                {isGlowActive && (
                  <div
                    className="absolute pointer-events-none rounded-2xl animate-card-glow-pulse"
                    style={{
                      top: '-18px',
                      left: '-18px',
                      right: '-18px',
                      bottom: '-18px',
                      background: `radial-gradient(circle, ${activeRankSpec.glowHex} 0%, ${activeRankSpec.hex}33 55%, transparent 78%)`,
                      filter: 'blur(14px)',
                    }}
                  />
                )}

                {/* 1. Card_Template_Pro Root (320x480) */}
                <div className="relative w-full h-full rounded-[14px] overflow-hidden bg-[#12151f] shadow-2xl">
                  {/* 3. Hero_Portrait_Image (StretchFull +8px inset) */}
                  <div
                    className="absolute overflow-hidden rounded-[8px]"
                    style={{
                      top: '8px',
                      left: '8px',
                      right: '8px',
                      bottom: '8px',
                      backgroundColor: 'rgb(46, 46, 56)',
                    }}
                  >
                    <img
                      src={currentPortrait}
                      alt={heroName}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* 4. Bottom_Dark_Gradient using .mn-card-bottom-scrim utility class */}
                  <div
                    className="absolute pointer-events-none rounded-b-[8px] mn-card-bottom-scrim"
                    style={{
                      left: '8px',
                      right: '8px',
                      bottom: '8px',
                      height: '165px',
                    }}
                  />

                  {/* 4.5. Bespoke Cultural Filigree & Corner Gemstones Frame Overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-90">
                    <CulturalFiligreeSvgOverlay
                      civSpec={
                        (
                          HERO_CULTURAL_FRAME_BY_CODE[active180Hero.bibleCode] ||
                          HERO_180_CULTURAL_FRAMES[0]
                        ).civSpec
                      }
                      emptyBlackCenter={false}
                    />
                  </div>

                  {/* 5 & 6. LIVE 60FPS CANVAS FOR Frame_Border_Image (8px) & Inner_Gold_Trim (2px at 14px) WITH Custom/URP_UI_CardShine */}
                  <canvas
                    ref={frameCanvasRef}
                    width={320}
                    height={480}
                    className="absolute inset-0 pointer-events-none rounded-[14px]"
                    style={{
                      boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.28), 0 0 16px ${activeRankSpec.glowHex}`,
                    }}
                  />

                  {/* 7. Top-Left: Rank_Badge_Bg (anchoredPosition(14, -14), sizeDelta(68, 54)) */}
                  <div
                    className="absolute flex items-center justify-center rounded-lg shadow-lg"
                    style={{
                      top: '14px',
                      left: '14px',
                      width: '68px',
                      height: '54px',
                      backgroundColor: activeRankSpec.badgeBgRgba,
                      border: `2px solid ${
                        rank === 'SS' || rank === 'S' ? '#FFD93B' : activeRankSpec.hex
                      }`,
                    }}
                  >
                    <span
                      className={`select-none mn-card-rank-badge ${
                        rank === 'SS' || rank === 'S' ? 'mn-card-rank-badge--legendary' : ''
                      }`}
                      style={{
                        fontFamily: activeTitleFont.fontFamilyCss,
                        fontSize: `${rankFontSize}px`,
                      }}
                    >
                      {rank}
                    </span>
                  </div>

                  {/* 8. Top-Right: Level_Bg (anchoredPosition(-14, -14), sizeDelta(105, 42)) */}
                  <div
                    className="absolute flex items-center justify-center rounded-lg shadow-md"
                    style={{
                      top: '14px',
                      right: '14px',
                      width: '105px',
                      height: '42px',
                      backgroundColor: 'rgba(10, 14, 24, 0.84)',
                      border: '1.5px solid rgba(255, 255, 255, 0.24)',
                    }}
                  >
                    <span
                      className="mn-card-level-text"
                      style={{
                        fontFamily: activeBodyFont.fontFamilyCss,
                        fontSize: `${levelFontSize}px`,
                      }}
                    >
                      Түв.{level}
                    </span>
                  </div>

                  {/* Optional Faction & Class Mini Icons under Rank Badge using .mn-card-pill-label */}
                  <div
                    className="absolute flex flex-col gap-1"
                    style={{ top: '74px', left: '16px' }}
                  >
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/80 border border-white/15 mn-card-pill-label">
                      <Swords className="w-3 h-3 text-[#fbbf24]" />
                      {faction}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/80 border border-white/15 mn-card-pill-label">
                      <Crown className="w-3 h-3 text-[#38bdf8]" />
                      {heroClass}
                    </span>
                  </div>

                  {/* 9. Stars_Container (anchoredPosition(0, 68), sizeDelta(240, 36), spacing=6) */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
                    style={{
                      bottom: '66px',
                      width: '240px',
                      height: '36px',
                      gap: '6px',
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((i) => {
                      if (i > stars) return null;
                      return (
                        <span
                          key={i}
                          className="mn-card-star-glyph"
                          style={{
                            fontFamily: activeTitleFont.fontFamilyCss,
                            fontSize: `${starFontSize}px`,
                          }}
                        >
                          ★
                        </span>
                      );
                    })}
                  </div>

                  {/* 10. Hero_Name_Text (anchoredPosition(0, 22), sizeDelta(-28, 44)) using .mn-card-hero-name */}
                  <div
                    className="absolute left-3.5 right-3.5 flex items-center justify-center text-center"
                    style={{
                      bottom: '20px',
                      height: '44px',
                    }}
                  >
                    <span
                      className={`truncate px-1 mn-card-hero-name ${
                        rank === 'SS' || rank === 'S' ? 'mn-card-hero-name--legendary' : ''
                      }`}
                      style={{
                        fontFamily: activeTitleFont.fontFamilyCss,
                        fontSize: `${nameFontSize}px`,
                      }}
                    >
                      {heroName}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Shader & Typography Status Summary */}
            <div className="w-full p-3 rounded-lg bg-[#141926] border border-[#23293a] font-mono text-[11px] space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">Идэвхтэй Шейдер:</span>
                <span className="text-[#fbbf24] font-bold">Custom/URP_UI_CardShine</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">_SheenSpeed / _SheenAngle:</span>
                <span className="text-[#34d399]">
                  {sheenSpeed.toFixed(2)} / {sheenAngle.toFixed(2)} rad (~{Math.round((sheenAngle * 180) / Math.PI)}°)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">Баатрын Нэр CSS:</span>
                <span className="text-[#38bdf8]">.mn-card-hero-name ({nameFontSize}px)</span>
              </div>
            </div>
          </div>

          {/* MIDDLE 4 COLS: MONGOLIAN CYRILLIC FONT SELECTOR & VISUAL HIERARCHY TABLE */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-4 rounded-xl bg-[#141926] border border-[#23293a] space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#fbbf24] font-bold flex items-center gap-1.5">
                  <Type className="w-4 h-4" />
                  <span>1. mongolianTitleFont Сонгох (Нэр &amp; SS)</span>
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10b981]/15 text-[#34d399]">
                  Крилл Ө, Ү Бэлэн
                </span>
              </div>

              <div className="space-y-2">
                {MONGOLIAN_CYRILLIC_FONTS.map((f) => {
                  const isSelected = selectedTitleFont === f.key;
                  return (
                    <div
                      key={f.key}
                      onClick={() => setSelectedTitleFont(f.key)}
                      className={`p-3 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#1e2638] border-[#f59e0b] shadow-md'
                          : 'bg-[#0b0e14] border-[#1e2433] hover:border-[#334155]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-[#f8fafc]">{f.name}</span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                            isSelected
                              ? 'bg-[#f59e0b] text-[#090d16] font-bold'
                              : 'bg-[#161c2a] text-[#94a3b8]'
                          }`}
                        >
                          {f.tagMn}
                        </span>
                      </div>

                      <div
                        className="text-base font-bold text-[#fbbf24] py-0.5 tracking-wide"
                        style={{ fontFamily: f.fontFamilyCss }}
                      >
                        {f.sampleMongolian}
                      </div>

                      <div className="text-[11px] text-[#94a3b8] leading-snug">
                        {f.unityTmpNoteMn}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Body Font Selector for Level (Түв.60) */}
            <div className="p-4 rounded-xl bg-[#141926] border border-[#23293a] space-y-2.5">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#34d399] font-bold">
                2. mongolianBodyFont Сонгох (Түв.60)
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {(['montserrat', 'oswald', 'unbounded'] as CyrillicFontKey[]).map((key) => {
                  const fontObj = MONGOLIAN_CYRILLIC_FONTS.find((item) => item.key === key)!;
                  return (
                    <button
                      key={key}
                      onClick={() => setSelectedBodyFont(key)}
                      className={`p-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        selectedBodyFont === key
                          ? 'bg-[#10b981] text-[#06130e] border-[#34d399]'
                          : 'bg-[#0b0e14] text-[#94a3b8] border-[#1e2433] hover:text-[#f8fafc]'
                      }`}
                      style={{ fontFamily: fontObj.fontFamilyCss }}
                    >
                      Түв.60 ({fontObj.name.split(' ')[0]})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Visual Hierarchy Scale Specimen Card */}
            <div className="p-4 rounded-xl bg-[#141926] border border-[#23293a] space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#f8fafc] font-bold">
                  3. index.css Харагдах Шаталбар (Visual Hierarchy)
                </h3>
                <span className="text-[10px] font-mono text-[#fbbf24]">5 Шатлалт</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-[#fbbf24]">.mn-card-rank-badge</div>
                    <div className="text-[11px] text-[#94a3b8]">Шатлал 1: Зэрэглэл ({rankFontSize}px, w:800)</div>
                  </div>
                  <span
                    className="mn-card-rank-badge mn-card-rank-badge--legendary"
                    style={{ fontFamily: activeTitleFont.fontFamilyCss, fontSize: '28px' }}
                  >
                    {rank}
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] text-[#fbbf24]">.mn-card-hero-name</div>
                    <div className="text-[11px] text-[#94a3b8]">Шатлал 2: Нэр ({nameFontSize}px, tracking:0.045em)</div>
                  </div>
                  <span
                    className="mn-card-hero-name mn-card-hero-name--legendary truncate"
                    style={{ fontFamily: activeTitleFont.fontFamilyCss, fontSize: '19px' }}
                  >
                    ӨГЭДЭЙ • СҮБЭЭДЭЙ
                  </span>
                </div>

                <div className="p-2.5 rounded-lg bg-[#0b0e14] border border-[#1e2433] flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] text-[#34d399]">.mn-card-level-text</div>
                    <div className="text-[11px] text-[#94a3b8]">Шатлал 4: Түвшин ({levelFontSize}px, tabular-nums)</div>
                  </div>
                  <span
                    className="mn-card-level-text px-2 py-0.5 rounded bg-black/80 border border-white/20"
                    style={{ fontFamily: activeBodyFont.fontFamilyCss, fontSize: '16px' }}
                  >
                    Түв.{level}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 4 COLS: URP_UI_CARDSHINE SHADER INSPECTOR, CARD PARAMS & 4 CODE TABS */}
          <div className="lg:col-span-4 space-y-4">
            {/* Custom/URP_UI_CardShine Inspector Sliders */}
            <div className="p-4 rounded-xl bg-[#141926] border border-[#f59e0b]/40 space-y-3">
              <div className="flex items-center justify-between border-b border-[#23293a] pb-2">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#fbbf24] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Custom/URP_UI_CardShine Inspector</span>
                </span>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={sheenColorHex}
                    onChange={(e) => setSheenColorHex(e.target.value)}
                    className="w-6 h-5 rounded border border-white/20 bg-transparent cursor-pointer"
                    title="_SheenColor"
                  />
                  <span className="text-[10px] font-mono text-[#cbd5e1]">_SheenColor</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px] font-mono">
                <div>
                  <label className="text-[#94a3b8] block mb-1">
                    _SheenSpeed ({sheenSpeed.toFixed(2)}):
                  </label>
                  <input
                    type="range"
                    min={0.2}
                    max={5.0}
                    step={0.05}
                    value={sheenSpeed}
                    onChange={(e) => setSheenSpeed(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
                <div>
                  <label className="text-[#94a3b8] block mb-1">
                    _SheenWidth ({sheenWidth.toFixed(2)}):
                  </label>
                  <input
                    type="range"
                    min={0.02}
                    max={0.5}
                    step={0.01}
                    value={sheenWidth}
                    onChange={(e) => setSheenWidth(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
                <div>
                  <label className="text-[#94a3b8] block mb-1">
                    _SheenSharpness ({sheenSharpness.toFixed(1)}):
                  </label>
                  <input
                    type="range"
                    min={1.0}
                    max={30.0}
                    step={0.5}
                    value={sheenSharpness}
                    onChange={(e) => setSheenSharpness(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
                <div>
                  <label className="text-[#94a3b8] block mb-1">
                    _SheenAngle ({sheenAngle.toFixed(2)} rad):
                  </label>
                  <input
                    type="range"
                    min={-1.57}
                    max={1.57}
                    step={0.05}
                    value={sheenAngle}
                    onChange={(e) => setSheenAngle(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
                <div>
                  <label className="text-[#94a3b8] block mb-1">
                    _GlowIntensity ({glowIntensity.toFixed(2)}):
                  </label>
                  <input
                    type="range"
                    min={0.0}
                    max={3.0}
                    step={0.05}
                    value={glowIntensity}
                    onChange={(e) => setGlowIntensity(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
                <div>
                  <label className="text-[#94a3b8] block mb-1">
                    _PulseSpeed ({pulseSpeed.toFixed(1)}):
                  </label>
                  <input
                    type="range"
                    min={0.5}
                    max={10.0}
                    step={0.5}
                    value={pulseSpeed}
                    onChange={(e) => setPulseSpeed(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
              </div>
            </div>

            {/* Card SetupCard(...) Parameters */}
            <div className="p-4 rounded-xl bg-[#141926] border border-[#23293a] space-y-3">
              <div className="flex items-center justify-between border-b border-[#23293a] pb-2">
                <span className="text-xs font-mono uppercase tracking-wider font-bold text-[#f8fafc] flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#34d399]" />
                  <span>SetupCard(...) Тохиргоо</span>
                </span>
                <span className="text-[11px] font-mono text-[#34d399]">320×480 Live</span>
              </div>

              {/* Hero Name Input */}
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#94a3b8] block">
                  heroNameText (Монгол крилл нэр бичих · Ө, Ү шалгах):
                </label>
                <input
                  type="text"
                  value={heroName}
                  onChange={(e) => setHeroName(e.target.value)}
                  className="w-full bg-[#0b0e14] border border-[#2c354d] rounded-lg px-3 py-1.5 text-xs text-[#f8fafc] focus:outline-none focus:border-[#f59e0b]"
                />
              </div>

              {/* CardRank (D -> SS) */}
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#94a3b8] block">
                  CardRank (D → SS, A+ дээр Inner Trim, S/SS дээр Glow):
                </label>
                <div className="grid grid-cols-6 gap-1.5">
                  {(['D', 'C', 'B', 'A', 'S', 'SS'] as CardRankEnum[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => setRank(r)}
                      className={`py-1.5 rounded-md font-mono text-xs font-bold border transition-all cursor-pointer ${
                        rank === r
                          ? 'scale-105 shadow-md text-white'
                          : 'opacity-70 hover:opacity-100 bg-[#0b0e14] text-[#cbd5e1]'
                      }`}
                      style={{
                        borderColor: RANK_COLOR_SPECS[r].hex,
                        backgroundColor: rank === r ? `${RANK_COLOR_SPECS[r].hex}44` : undefined,
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stars (1-5) & Level (Түв.60) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-[#94a3b8] block mb-1">
                    starIcons ({stars} ★):
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={stars}
                    onChange={(e) => setStars(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-[#94a3b8] block mb-1">
                    levelText (Түв.{level}):
                  </label>
                  <input
                    type="range"
                    min={1}
                    max={100}
                    value={level}
                    onChange={(e) => setLevel(Number(e.target.value))}
                    className="w-full inspector-slider"
                  />
                </div>
              </div>
            </div>

            {/* Code Switcher: 4 Tabs (URP_UI_CardShine.shader, CardTemplateGenerator.cs, CardVisualController.cs, index.css) */}
            <div className="rounded-xl bg-[#090c12] border border-[#23293a] overflow-hidden">
              <div className="px-3 py-2 bg-[#141926] border-b border-[#23293a] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1">
                  <button
                    onClick={() => setActiveCodeTab('urp_shader')}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      activeCodeTab === 'urp_shader'
                        ? 'bg-[#f59e0b] text-[#090d16]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    1. URP_UI_CardShine.shader
                  </button>
                  <button
                    onClick={() => setActiveCodeTab('generator')}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      activeCodeTab === 'generator'
                        ? 'bg-[#10b981] text-[#06130e]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    2. CardTemplateGenerator.cs
                  </button>
                  <button
                    onClick={() => setActiveCodeTab('controller')}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      activeCodeTab === 'controller'
                        ? 'bg-[#a855f7] text-[#f8fafc]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    3. CardVisualController.cs
                  </button>
                  <button
                    onClick={() => setActiveCodeTab('css_guide')}
                    className={`px-2 py-1 rounded text-[11px] font-mono font-bold cursor-pointer ${
                      activeCodeTab === 'css_guide'
                        ? 'bg-[#38bdf8] text-[#06131f]'
                        : 'text-[#94a3b8] hover:text-[#f8fafc]'
                    }`}
                  >
                    4. index.css
                  </button>
                </div>

                <button
                  onClick={() => {
                    navigator.clipboard.writeText(currentDisplayedCode);
                    setCopiedCode(true);
                    setTimeout(() => setCopiedCode(false), 2500);
                  }}
                  className="text-[11px] font-mono text-[#fbbf24] hover:underline cursor-pointer shrink-0"
                >
                  {copiedCode ? 'Хуулсан!' : 'Хуулах'}
                </button>
              </div>
              <pre className="p-3 text-[11px] font-mono text-[#cbd5e1] max-h-[270px] overflow-y-auto whitespace-pre-wrap">
                {currentDisplayedCode}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


