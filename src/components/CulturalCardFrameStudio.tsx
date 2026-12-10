import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  Filter,
  Gem,
  Layers,
  Palette,
  Search,
  Shield,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  CIVILIZATION_19_FRAME_SPECS,
  CivilizationFrameSpec,
  HERO_180_CULTURAL_FRAMES,
  HeroCulturalFrameRecord,
  PAINTERLY_4_MATERIAL_FRAMES,
  PainterlyMaterialFrameKey,
  RARITY_MATERIAL_TIER_SPECS,
  RarityMaterialBracket,
} from '../data/culturalFrame180Database';
import { UNIFIED_220_FULL_HERO_CARDS_DATABASE } from '../data/eraVariantCardExpansion220Data';

export const CulturalFiligreeSvgOverlay: React.FC<{
  civSpec: CivilizationFrameSpec;
  emptyBlackCenter?: boolean;
}> = ({ civSpec, emptyBlackCenter = false }) => {
  return (
    <svg
      viewBox="0 0 320 480"
      className="w-full h-full pointer-events-none select-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {emptyBlackCenter && (
        <rect x="26" y="26" width="268" height="428" rx="8" fill="#030407" />
      )}
      <rect
        x="8"
        y="8"
        width="304"
        height="464"
        rx="12"
        fill="none"
        stroke={civSpec.secondaryAccentHex}
        strokeWidth="2"
        strokeOpacity="0.8"
      />
      <rect
        x="15"
        y="15"
        width="290"
        height="450"
        rx="9"
        fill="none"
        stroke={civSpec.gemColorHex}
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeDasharray="6 4"
      />
      {[
        { cx: 22, cy: 22 },
        { cx: 298, cy: 22 },
        { cx: 22, cy: 458 },
        { cx: 298, cy: 458 },
      ].map((pt, idx) => (
        <g key={idx}>
          <circle
            cx={pt.cx}
            cy={pt.cy}
            r="8"
            fill={civSpec.gemColorHex}
            opacity="0.35"
          />
          <polygon
            points={`${pt.cx},${pt.cy - 5} ${pt.cx + 5},${pt.cy} ${pt.cx},${pt.cy + 5} ${pt.cx - 5},${pt.cy}`}
            fill={civSpec.gemColorHex}
            stroke={civSpec.secondaryAccentHex}
            strokeWidth="1.2"
          />
        </g>
      ))}
    </svg>
  );
};

export const CulturalCardFrameStudio: React.FC = () => {
  // Default to Scipio Africanus (CAND_017 / #57) so user immediately sees the Polished Painterly Semi-Realistic frame + portrait
  const [selectedHeroCode, setSelectedHeroCode] = useState<string>('CAND_017');
  const [selectedPainterlyArchetype, setSelectedPainterlyArchetype] = useState<
    PainterlyMaterialFrameKey | 'ALL'
  >('ALL');
  const [selectedCivFilter, setSelectedCivFilter] = useState<string>('ALL');
  const [selectedRarityBracketFilter, setSelectedRarityBracketFilter] = useState<
    RarityMaterialBracket | 'ALL'
  >('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Preview controls for Section 3 (Rarity Material Tier Simulator + Frame Texture Mode)
  const [overrideRarityBracket, setOverrideRarityBracket] = useState<
    RarityMaterialBracket | 'AUTO'
  >('AUTO');
  const [frameTextureVariant, setFrameTextureVariant] = useState<'PAINTERLY' | 'ORNATE_GEM'>(
    'PAINTERLY'
  );
  const [showCornerVectorFiligree] = useState<boolean>(true);
  const [showSubtleGoldShimmer, setShowSubtleGoldShimmer] = useState<boolean>(true);

  const civSpecList = useMemo(() => Object.values(CIVILIZATION_19_FRAME_SPECS), []);
  const painterlyArchetypesList = useMemo(() => Object.values(PAINTERLY_4_MATERIAL_FRAMES), []);
  const rarityBracketsList = useMemo(() => Object.values(RARITY_MATERIAL_TIER_SPECS), []);

  const selectedFrameRecord: HeroCulturalFrameRecord = useMemo(() => {
    return (
      HERO_180_CULTURAL_FRAMES.find((f) => f.bibleCode === selectedHeroCode) ||
      HERO_180_CULTURAL_FRAMES.find((f) => f.bibleCode === 'CAND_017') ||
      HERO_180_CULTURAL_FRAMES[0]
    );
  }, [selectedHeroCode]);

  const selectedHeroData = useMemo(() => {
    return (
      UNIFIED_220_FULL_HERO_CARDS_DATABASE.find((h) => h.bibleCode === selectedFrameRecord.bibleCode) ||
      UNIFIED_220_FULL_HERO_CARDS_DATABASE[0]
    );
  }, [selectedFrameRecord]);

  const selectedHeroPortraitUrl = useMemo(() => {
    return (
      selectedHeroData.dedicatedAiPortraitUrl ||
      selectedHeroData.factionPaintedPortraitUrl ||
      selectedHeroData.bespokeSvgPortraitUrl
    );
  }, [selectedHeroData]);

  // Active rarity material tier (either hero's natural tier or user's simulator override)
  const activeRarityMaterialSpec = useMemo(() => {
    if (overrideRarityBracket === 'AUTO') {
      return selectedFrameRecord.rarityMaterialSpec;
    }
    return RARITY_MATERIAL_TIER_SPECS[overrideRarityBracket];
  }, [overrideRarityBracket, selectedFrameRecord]);

  // Active frame image URL (Painterly Semi-Realistic default vs Ornate Gem variant)
  const activeFrameImageUrl = useMemo(() => {
    return frameTextureVariant === 'PAINTERLY'
      ? selectedFrameRecord.civSpec.aiFrameImageUrl
      : selectedFrameRecord.civSpec.ornateGemFrameImageUrl;
  }, [frameTextureVariant, selectedFrameRecord]);

  const filteredHeroFrames = useMemo(() => {
    return HERO_180_CULTURAL_FRAMES.filter((item) => {
      if (
        selectedPainterlyArchetype !== 'ALL' &&
        item.civSpec.painterlyArchetypeKey !== selectedPainterlyArchetype
      ) {
        return false;
      }
      if (selectedCivFilter !== 'ALL' && item.civSpec.civGroupId !== selectedCivFilter) {
        return false;
      }
      if (
        selectedRarityBracketFilter !== 'ALL' &&
        item.rarityBracket !== selectedRarityBracketFilter
      ) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchMn = item.heroNameMn.toLowerCase().includes(q);
        const matchEn = item.heroNameEn.toLowerCase().includes(q);
        const matchCode = item.bibleCode.toLowerCase().includes(q);
        const matchCiv = item.civSpec.civNameMn.toLowerCase().includes(q);
        const matchPattern = item.civSpec.patternNameMn.toLowerCase().includes(q);
        return matchMn || matchEn || matchCode || matchCiv || matchPattern;
      }
      return true;
    });
  }, [
    selectedPainterlyArchetype,
    selectedCivFilter,
    selectedRarityBracketFilter,
    searchQuery,
  ]);

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleExportAll180FramePromptsJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      artDirection:
        'Polished Painterly Semi-Realistic (Refined Digital Painting · Not 3D, Not Anime)',
      totalCards: HERO_180_CULTURAL_FRAMES.length,
      painterly4Archetypes: PAINTERLY_4_MATERIAL_FRAMES,
      rarityMaterialTiers: RARITY_MATERIAL_TIER_SPECS,
      civilizations19: CIVILIZATION_19_FRAME_SPECS,
      cards180: HERO_180_CULTURAL_FRAMES.map((item) => ({
        index: item.index,
        code: item.bibleCode,
        heroNameMn: item.heroNameMn,
        heroNameEn: item.heroNameEn,
        rarity: item.rarity,
        rarityMaterialTier: item.rarityMaterialSpec.titleMn,
        painterlyArchetype: item.painterlyArchetype.titleMn,
        civilizationGroup: item.civSpec.civNameMn,
        patternNameMn: item.civSpec.patternNameMn,
        cornerGemMn: item.civSpec.cornerGemNameMn,
        heroSpecificMotifEn: item.heroSpecificMotifEn,
        aiFramePromptEn: item.heroSpecificFramePromptEn,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mongol_180_painterly_cultural_card_frames.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const simulatedBadgeRankLabel = useMemo(() => {
    if (overrideRarityBracket === 'DC_WEATHERED_IRON') return 'C';
    if (overrideRarityBracket === 'BA_SILVER_BRONZE') return 'A';
    if (overrideRarityBracket === 'SSS_TARNISHED_GOLD') return 'SS';
    return selectedFrameRecord.rarity;
  }, [overrideRarityBracket, selectedFrameRecord.rarity]);

  return (
    <div className="space-y-8 text-slate-100">
      {/* =====================================================================
          HEADER BANNER: POLISHED PAINTERLY SEMI-REALISTIC CARD FRAME SYSTEM
      ===================================================================== */}
      <div className="rounded-xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-stone-950 to-amber-950/30 p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-4xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded">
              <Palette className="w-3.5 h-3.5" />
              Polished Painterly Semi-Realistic Frame System • Refined Digital Painting
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Бодит Түүхэн Материалт Картын Хүрээ ба 272 Дүрийн Промпт Сан (HC001–HC272)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong className="text-amber-300">Scipio Africanus (#57)</strong> болон түүхэн баатруудын{' '}
              <span className="text-amber-200 font-semibold">
                "Polished Painterly Semi-Realistic"
              </span>{' '}
              уран зургийн бичилттэй төгс уусах <strong>4 үндсэн материалт хүрээ</strong> (хуучирсан хүрэл ба
              гантиг чулуу, эртний төмөр хөө хуяг ба алтан өлзий, арабеск сийлбэртэй гууль, улаан лакан мод ба
              алтан луу) болон хүрээг хуванцар мэт тод өнгөөр будахгүйгээр{' '}
              <span className="text-emerald-300 font-semibold">
                D–C (Элэгдсэн төмөр) → B–A (Мөнгөлөг хүрэл) → S–SS (Хуучирсан шижир алт + Subtle Gold Shimmer)
              </span>{' '}
              шатлалаар ялгах систем.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setSelectedHeroCode('CAND_017')}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                selectedHeroCode === 'CAND_017'
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-amber-200 border-amber-500/30'
              }`}
            >
              <Shield className="w-4 h-4" />
              Scipio Africanus (#57) үзэх
            </button>
            <button
              onClick={() => setSelectedHeroCode('HC_001')}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                selectedHeroCode === 'HC_001'
                  ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg'
                  : 'bg-slate-900/90 hover:bg-slate-800 text-amber-200 border-amber-500/30'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Чингис Хаан (#1) үзэх
            </button>
            <button
              onClick={handleExportAll180FramePromptsJson}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-xs font-bold transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              272 Картын Промпт (JSON)
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 1: 4 CORE PAINTERLY MATERIAL FRAME ARCHETYPES (A, B, C, D)
      ===================================================================== */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-5 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              1. "Polished Painterly Semi-Realistic" Зурагт Тохирох 4 Төрлийн Материалт Хүрээ
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Хэт гялалзсан 3D хуванцар эсвэл аниме хүрээ биш · баатрын хуяг, чулуу, металлтай нэг цул уран зураг шиг уусах 4 үндсэн хийц
            </p>
          </div>
          {selectedPainterlyArchetype !== 'ALL' && (
            <button
              onClick={() => setSelectedPainterlyArchetype('ALL')}
              className="text-xs text-amber-300 hover:underline self-start sm:self-auto"
            >
              Бүх 4 хүрээг харуулах (Reset)
            </button>
          )}
        </div>

        {/* 4 Painterly Archetype Cards with Real Generated 2:3 Frame Images + Copyable Prompts */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {painterlyArchetypesList.map((arch) => {
            const isSelected =
              selectedFrameRecord.civSpec.painterlyArchetypeKey === arch.id ||
              selectedPainterlyArchetype === arch.id;

            return (
              <div
                key={arch.id}
                className={`rounded-xl border transition-all flex flex-col justify-between overflow-hidden ${
                  isSelected
                    ? 'border-amber-400 bg-amber-950/25 shadow-lg shadow-amber-950/30'
                    : 'border-slate-800 bg-slate-950/80 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Top visual header with 2:3 frame thumbnail + material info */}
                  <div className="p-3.5 flex gap-3.5 items-start border-b border-slate-800/80 bg-slate-950/60">
                    <div
                      onClick={() => {
                        setSelectedPainterlyArchetype(arch.id);
                        if (arch.exampleHeroCodes.length > 0) {
                          setSelectedHeroCode(arch.exampleHeroCodes[0]);
                        }
                      }}
                      className="w-20 aspect-[2/3] rounded-lg overflow-hidden border border-amber-500/30 bg-black shrink-0 relative cursor-pointer group"
                    >
                      <img
                        src={arch.painterlyFrameUrl}
                        alt={arch.titleMn}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute bottom-1 inset-x-1 bg-black/80 text-[9px] font-mono text-center text-amber-300 py-0.5 rounded">
                        2:3 PAINTERLY
                      </div>
                    </div>

                    <div className="space-y-1.5 min-w-0">
                      <span
                        className="inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded border"
                        style={{
                          color: arch.primaryAccentHex,
                          borderColor: `${arch.primaryAccentHex}55`,
                          backgroundColor: `${arch.primaryAccentHex}18`,
                        }}
                      >
                        ЗАГВАР #{arch.number} • {arch.titleEn}
                      </span>
                      <h4 className="text-sm font-bold text-white leading-snug">{arch.titleMn}</h4>
                      <p className="text-[11px] text-slate-300 leading-relaxed">
                        {arch.materialDescMn}
                      </p>
                    </div>
                  </div>

                  {/* Why it fits & Quick Hero Switcher pills */}
                  <div className="p-3.5 space-y-2.5 text-xs">
                    <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-2.5">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        Аль дүрүүдэд тохирох вэ:
                      </div>
                      <div className="text-slate-200 font-medium mt-0.5">
                        {arch.matchingHeroesDescMn}
                      </div>
                    </div>

                    <div className="rounded-lg bg-amber-950/20 border border-amber-500/20 p-2.5">
                      <div className="text-[10px] font-mono uppercase text-amber-300/90">
                        Яагаад энэ зурагт зохицох вэ:
                      </div>
                      <div className="text-slate-300 text-[11px] mt-0.5 leading-relaxed">
                        {arch.whyItFitsMn}
                      </div>
                    </div>

                    {/* Quick select example heroes */}
                    <div className="space-y-1">
                      <div className="text-[10px] font-mono uppercase text-slate-400">
                        Жишээ баатар сонгож турших:
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {arch.exampleHeroCodes.map((code) => {
                          const h = UNIFIED_220_FULL_HERO_CARDS_DATABASE.find((x) => x.bibleCode === code);
                          if (!h) return null;
                          const activeHero = selectedHeroCode === code;
                          return (
                            <button
                              key={code}
                              onClick={() => setSelectedHeroCode(code)}
                              className={`px-2 py-1 rounded text-[11px] font-medium border transition cursor-pointer ${
                                activeHero
                                  ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700'
                              }`}
                            >
                              #{h.index} {h.nameMn}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Exact Prompt Copy Bar */}
                <div className="p-3.5 pt-0 mt-auto space-y-2">
                  <div className="p-2 rounded bg-black/60 border border-slate-800 text-[10px] font-mono text-amber-200/90 line-clamp-3">
                    {arch.exactAiPromptEn}
                  </div>
                  <button
                    onClick={() =>
                      handleCopyText(arch.exactAiPromptEn, `ARCH_PROMPT_${arch.id}`)
                    }
                    className="w-full py-2 px-3 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    {copiedId === `ARCH_PROMPT_${arch.id}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Промпт Хуулагдлаа!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Загвар #{arch.number} Промпт Хуулах
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================================
          SECTION 2: LIVE 2:3 DUAL PREVIEW + RARITY MATERIAL TIER SIMULATOR (D-SS)
      ===================================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* LEFT 7 COLS: DUAL 2:3 CARD FRAME CANVAS (1: Pure Frame Border Only, 2: Composite with Hero Portrait) */}
        <div className="xl:col-span-7 rounded-xl border border-slate-800 bg-slate-900/90 p-5 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-amber-400">
                2:3 Босоо Харьцаатай Бодит Хүрээ ба Хөрөг Уусалтын Шалгуур
              </div>
              <h3 className="text-lg font-bold text-white">
                #{selectedFrameRecord.index} {selectedFrameRecord.heroNameMn}{' '}
                <span className="text-slate-400 font-normal text-sm">
                  ({selectedFrameRecord.heroNameEn} • {selectedFrameRecord.civSpec.civNameMn})
                </span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Toggle Painterly vs Ornate Gem */}
              <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
                <button
                  onClick={() => setFrameTextureVariant('PAINTERLY')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                    frameTextureVariant === 'PAINTERLY'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Painterly Материалт
                </button>
                <button
                  onClick={() => setFrameTextureVariant('ORNATE_GEM')}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
                    frameTextureVariant === 'ORNATE_GEM'
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Ornate Эрдэнийн
                </button>
              </div>

              <button
                onClick={() => setShowSubtleGoldShimmer((v) => !v)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  showSubtleGoldShimmer
                    ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                }`}
              >
                {showSubtleGoldShimmer ? 'Gold Shimmer: Асаалттай' : 'Gold Shimmer: Унтраалттай'}
              </button>
            </div>
          </div>

          {/* Rarity Material Tier Simulator Bar (Section 3 Rule: D–C vs B–A vs S–SS) */}
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Gem className="w-3.5 h-3.5" />
                3. Хүрээг Зэрэглэлээр (D – SS) Ялгах Материалын Симулятор:
              </div>
              <span className="text-[11px] text-slate-400">
                Хүрээг хэт тод хуванцар өнгөөр будахгүйгээр металл боловсруулалт + Nameplate + Rank Crest-ээр ялгана
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                onClick={() => setOverrideRarityBracket('AUTO')}
                className={`px-2.5 py-2 rounded-lg text-xs font-bold border text-left transition cursor-pointer ${
                  overrideRarityBracket === 'AUTO'
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div>Автомат ({selectedFrameRecord.rarity})</div>
                <div className="text-[10px] font-normal text-slate-400 truncate">
                  Дүрийн үндсэн зэрэглэл
                </div>
              </button>

              {rarityBracketsList.map((tier) => {
                const isActive =
                  overrideRarityBracket === tier.bracket ||
                  (overrideRarityBracket === 'AUTO' &&
                    selectedFrameRecord.rarityBracket === tier.bracket);
                return (
                  <button
                    key={tier.bracket}
                    onClick={() => setOverrideRarityBracket(tier.bracket)}
                    className={`px-2.5 py-2 rounded-lg text-xs font-bold border text-left transition cursor-pointer ${
                      isActive
                        ? 'bg-amber-500/20 border-amber-400 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{tier.ranksLabel}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/30"
                        style={{ backgroundColor: tier.borderTintHex }}
                      />
                    </div>
                    <div className="text-[10px] font-normal text-slate-300 truncate mt-0.5">
                      {tier.bracket === 'DC_WEATHERED_IRON'
                        ? 'Элэгдсэн төмөр ба чулуу'
                        : tier.bracket === 'BA_SILVER_BRONZE'
                          ? 'Мөнгөлөг ба хүрэл сийлбэр'
                          : 'Хуучирсан шижир алт + Shimmer'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TWO 2:3 CARDS SIDE BY SIDE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start justify-items-center pt-1">
            {/* CARD 1: ISOLATED EMPTY SOLID BLACK CENTER FRAME ASSET */}
            <div className="w-full max-w-[290px] space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span className="font-mono uppercase text-amber-300 font-semibold">
                  1. Empty Black Center Хүрээ
                </span>
                <span className="font-mono text-[11px]">{activeRarityMaterialSpec.ranksLabel}</span>
              </div>

              <div
                className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-black shadow-2xl border-2"
                style={{
                  borderColor: activeRarityMaterialSpec.borderTintHex,
                }}
              >
                {/* Solid black center background */}
                <div className="absolute inset-0 bg-black" />

                {/* AI Generated 2:3 Frame Border Asset with Rarity Material Grading */}
                <img
                  src={activeFrameImageUrl}
                  alt={selectedFrameRecord.civSpec.patternNameMn}
                  style={{ filter: activeRarityMaterialSpec.cssFilter }}
                  className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition duration-300"
                />

                {/* Ensure center window stays solid black for isolated frame inspection */}
                <div
                  className="absolute inset-[13.5%] rounded-md bg-black/95 flex flex-col items-center justify-center p-4 text-center border"
                  style={{
                    borderColor: `${activeRarityMaterialSpec.borderTintHex}66`,
                    boxShadow: 'inset 0 0 28px rgba(0,0,0,0.98)',
                  }}
                >
                  <div className="text-[10px] font-mono uppercase tracking-widest text-amber-400/90 mb-1">
                    EMPTY SOLID BLACK CENTER
                  </div>
                  <div className="text-xs font-bold text-slate-200">
                    {selectedFrameRecord.painterlyArchetype.titleMn}
                  </div>
                  <div className="text-[11px] text-amber-200/80 mt-1">
                    {selectedFrameRecord.civSpec.patternNameMn}
                  </div>
                  <div className="mt-3 px-2.5 py-1 rounded bg-slate-900/90 border border-slate-700 text-[10px] font-mono text-slate-300">
                    {activeRarityMaterialSpec.titleMn}
                  </div>
                  <div className="mt-2 text-[10px] text-slate-400 leading-tight">
                    Unity <code className="text-amber-300">frameBorderImage</code> давхаргад
                    Screen / Cutout Alpha горимоор давхарлана
                  </div>
                </div>

                {/* Subtle Gold Shimmer on S / SS */}
                {showSubtleGoldShimmer && activeRarityMaterialSpec.enableGoldShimmer && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-35"
                    style={{
                      background:
                        'linear-gradient(125deg, transparent 30%, rgba(251, 191, 36, 0.38) 48%, rgba(254, 243, 199, 0.55) 50%, rgba(251, 191, 36, 0.38) 52%, transparent 70%)',
                    }}
                  />
                )}
              </div>
            </div>

            {/* CARD 2: COMPOSITE HERO CARD (PAINTERLY PORTRAIT + MATERIAL FRAME + RANK CREST + NAMEPLATE) */}
            <div className="w-full max-w-[290px] space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span className="font-mono uppercase text-emerald-300 font-semibold">
                  2. Хөрөг + Хүрээ Ууссан Карт
                </span>
                <span className="font-mono text-[11px]">
                  Crest + Nameplate ({simulatedBadgeRankLabel})
                </span>
              </div>

              <div
                className="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-black shadow-2xl border-2"
                style={{
                  borderColor: activeRarityMaterialSpec.borderTintHex,
                }}
              >
                {/* Layer 1: Hero Portrait inside center window */}
                <img
                  src={selectedHeroPortraitUrl}
                  alt={selectedFrameRecord.heroNameMn}
                  className="absolute inset-[7%] w-[86%] h-[86%] object-cover rounded-lg"
                />

                {/* Layer 2: Painterly Frame Border overlay */}
                <img
                  src={activeFrameImageUrl}
                  alt={selectedFrameRecord.civSpec.patternNameMn}
                  style={{
                    filter: activeRarityMaterialSpec.cssFilter,
                    mixBlendMode: 'screen',
                  }}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-95"
                />

                {/* Layer 2B: Subtle Gold Shimmer (for S–SS tier) */}
                {showSubtleGoldShimmer && activeRarityMaterialSpec.enableGoldShimmer && (
                  <div
                    className="absolute inset-0 pointer-events-none opacity-30"
                    style={{
                      background:
                        'linear-gradient(125deg, transparent 32%, rgba(251, 191, 36, 0.35) 49%, rgba(254, 243, 199, 0.5) 50%, rgba(251, 191, 36, 0.35) 51%, transparent 68%)',
                    }}
                  />
                )}

                {/* Layer 3: Cultural Corner Filigree & Inlaid Stone Nodes */}
                {showCornerVectorFiligree && (
                  <svg
                    viewBox="0 0 300 450"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                  >
                    <rect
                      x="8"
                      y="8"
                      width="284"
                      height="434"
                      rx="12"
                      fill="none"
                      stroke={activeRarityMaterialSpec.borderTintHex}
                      strokeWidth="2.2"
                      strokeOpacity="0.85"
                    />
                    {/* 4 Corner Stones (Muted for D-C, Soft Glow for B-A, Rich Jewel for S-SS) */}
                    {[
                      { cx: 22, cy: 22 },
                      { cx: 278, cy: 22 },
                      { cx: 22, cy: 428 },
                      { cx: 278, cy: 428 },
                    ].map((pt, idx) => (
                      <g key={idx}>
                        {activeRarityMaterialSpec.bracket !== 'DC_WEATHERED_IRON' && (
                          <circle
                            cx={pt.cx}
                            cy={pt.cy}
                            r="9"
                            fill={selectedFrameRecord.civSpec.gemColorHex}
                            opacity={
                              activeRarityMaterialSpec.bracket === 'SSS_TARNISHED_GOLD'
                                ? 0.55
                                : 0.3
                            }
                          />
                        )}
                        <polygon
                          points={`${pt.cx},${pt.cy - 6} ${pt.cx + 6},${pt.cy} ${pt.cx},${pt.cy + 6} ${pt.cx - 6},${pt.cy}`}
                          fill={
                            activeRarityMaterialSpec.bracket === 'DC_WEATHERED_IRON'
                              ? '#64748B'
                              : selectedFrameRecord.civSpec.gemColorHex
                          }
                          stroke={activeRarityMaterialSpec.borderTintHex}
                          strokeWidth="1.2"
                        />
                      </g>
                    ))}
                  </svg>
                )}

                {/* Layer 4: Top-Left Rank Crest (Зүүн дээд булангийн зэрэглэлийн бамбай) */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div
                    className="px-2.5 py-1 rounded-md border-2 shadow-xl flex items-center gap-1.5"
                    style={{
                      background: activeRarityMaterialSpec.nameplateBgCss,
                      borderColor: activeRarityMaterialSpec.nameplateBorderHex,
                    }}
                  >
                    <Shield
                      className="w-3.5 h-3.5"
                      style={{ color: activeRarityMaterialSpec.nameplateBorderHex }}
                    />
                    <span
                      className="text-xs font-black tracking-wider"
                      style={{ color: activeRarityMaterialSpec.nameplateBorderHex }}
                    >
                      {simulatedBadgeRankLabel}
                    </span>
                  </div>

                  <span
                    className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-black/85 border text-amber-200"
                    style={{ borderColor: `${activeRarityMaterialSpec.nameplateBorderHex}88` }}
                  >
                    {selectedFrameRecord.civSpec.sectionCode} • {selectedHeroData.roleClassMn}
                  </span>
                </div>

                {/* Layer 5: Bottom Historical Nameplate (Доод талын нэрийн хавтан) */}
                <div
                  className="absolute bottom-3.5 inset-x-3.5 rounded-lg p-2.5 border-2 shadow-2xl pointer-events-none"
                  style={{
                    background: activeRarityMaterialSpec.nameplateBgCss,
                    borderColor: activeRarityMaterialSpec.nameplateBorderHex,
                  }}
                >
                  <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-amber-300/90">
                    <span className="truncate">{selectedFrameRecord.civSpec.civNameMn}</span>
                    <span>Lv.1 • #{selectedFrameRecord.index}</span>
                  </div>
                  <div className="text-sm font-black tracking-wide text-white truncate mt-0.5">
                    {selectedFrameRecord.heroNameMn}
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[10px] text-slate-300 truncate">
                      {selectedHeroData.factionNameMn}
                    </span>
                    <span
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded border"
                      style={{
                        color: activeRarityMaterialSpec.nameplateBorderHex,
                        borderColor: `${activeRarityMaterialSpec.nameplateBorderHex}55`,
                      }}
                    >
                      {activeRarityMaterialSpec.ranksLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Rarity Material Explanation Footer */}
          <div className="rounded-lg bg-slate-950/90 border border-slate-800 p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <div className="text-[10px] font-mono uppercase text-slate-400">
                Хүрээний Материал ({activeRarityMaterialSpec.ranksLabel}):
              </div>
              <div className="text-slate-200 font-medium mt-0.5">
                {activeRarityMaterialSpec.materialFinishMn}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-slate-400">
                Нэрийн Хавтан (Nameplate) & Бамбай (Rank Crest):
              </div>
              <div className="text-slate-200 font-medium mt-0.5">
                {activeRarityMaterialSpec.nameplateStyleMn}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-slate-400">
                Гэрлийн Эффект (Shader Shimmer):
              </div>
              <div className="text-amber-300 font-medium mt-0.5">
                {activeRarityMaterialSpec.shimmerEffectMn}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT 5 COLS: SELECTED HERO CULTURAL SPEC & READY-TO-COPY AI PROMPTS */}
        <div className="xl:col-span-5 rounded-xl border border-slate-800 bg-slate-900/90 p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
                  Сонгогдсон Картын Хүрээний Тодорхойлолт
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {selectedFrameRecord.painterlyArchetype.titleMn}
                </h3>
              </div>
              <span
                className="px-2.5 py-1 rounded text-xs font-mono font-bold border"
                style={{
                  backgroundColor: `${selectedFrameRecord.civSpec.gemColorHex}22`,
                  borderColor: selectedFrameRecord.civSpec.secondaryAccentHex,
                  color: selectedFrameRecord.civSpec.secondaryAccentHex,
                }}
              >
                {selectedFrameRecord.civSpec.sectionCode}
              </span>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3">
                <div className="text-slate-400 font-mono uppercase text-[10px]">
                  Соёл иргэншлийн дэд бүлэг
                </div>
                <div className="text-white font-bold mt-1">
                  {selectedFrameRecord.civSpec.civNameMn}
                </div>
                <div className="text-slate-400 text-[11px]">
                  {selectedFrameRecord.civSpec.civNameEn}
                </div>
              </div>

              <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-3">
                <div className="text-slate-400 font-mono uppercase text-[10px]">
                  Булангийн шигтгээ чулуу
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
                    style={{
                      backgroundColor: selectedFrameRecord.civSpec.gemColorHex,
                      boxShadow: `0 0 8px ${selectedFrameRecord.civSpec.gemColorHex}`,
                    }}
                  />
                  <span className="text-white font-bold">
                    {selectedFrameRecord.civSpec.cornerGemNameMn}
                  </span>
                </div>
                <div className="text-slate-400 text-[11px] truncate">
                  {selectedFrameRecord.civSpec.cornerGemNameEn}
                </div>
              </div>

              <div className="sm:col-span-2 rounded-lg bg-slate-950/80 border border-slate-800 p-3">
                <div className="text-slate-400 font-mono uppercase text-[10px]">
                  Түүхэн металл ба чулуун хийц (Polished Painterly Material)
                </div>
                <div className="text-amber-200 font-semibold mt-1">
                  {selectedFrameRecord.civSpec.metalMaterialEn}
                </div>
                <div className="text-slate-300 text-[11px] mt-1">
                  <strong className="text-slate-200">Дүрийн тусгай хээ:</strong>{' '}
                  {selectedFrameRecord.heroSpecificMotifEn}
                </div>
              </div>
            </div>

            {/* PROMPT BOX 1: ARCHETYPE MASTER PROMPT (One of the 4 Core Prompts A/B/C/D) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5" />
                  1. Үндсэн Материалт Хүрээний Промпт (
                  {selectedFrameRecord.painterlyArchetype.titleEn})
                </label>
                <button
                  onClick={() =>
                    handleCopyText(
                      selectedFrameRecord.painterlyArchetype.exactAiPromptEn,
                      `MASTER_${selectedFrameRecord.painterlyArchetype.id}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-xs font-bold transition cursor-pointer"
                >
                  {copiedId === `MASTER_${selectedFrameRecord.painterlyArchetype.id}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулагдлаа
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Хуулах
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-lg bg-slate-950 border border-amber-500/30 p-3 font-mono text-xs text-amber-100 leading-relaxed select-all">
                {selectedFrameRecord.painterlyArchetype.exactAiPromptEn}
              </div>
            </div>

            {/* PROMPT BOX 2: HERO-SPECIFIC PAINTERLY FRAME PROMPT */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  2. #{selectedFrameRecord.index} {selectedFrameRecord.heroNameMn} · Тусгайлсан Хүрээний Промпт
                </label>
                <button
                  onClick={() =>
                    handleCopyText(
                      selectedFrameRecord.heroSpecificFramePromptEn,
                      `HERO_${selectedFrameRecord.bibleCode}`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 text-xs font-bold transition cursor-pointer"
                >
                  {copiedId === `HERO_${selectedFrameRecord.bibleCode}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Хуулагдлаа
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Хуулах
                    </>
                  )}
                </button>
              </div>
              <div className="rounded-lg bg-slate-950 border border-emerald-500/30 p-3 font-mono text-xs text-emerald-100 leading-relaxed select-all">
                {selectedFrameRecord.heroSpecificFramePromptEn}
              </div>
            </div>
          </div>

          {/* 19 Civilization Sub-Group Quick Switcher */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <div className="text-[11px] font-mono uppercase text-slate-400">
              19 Соёл Иргэншлийн Дэд Бүлгээр Хүрээ Сэлгэх:
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
              {civSpecList.map((civ) => {
                const isActive = selectedFrameRecord.civSpec.civGroupId === civ.civGroupId;
                return (
                  <button
                    key={civ.civGroupId}
                    onClick={() => {
                      const firstInCiv = HERO_180_CULTURAL_FRAMES.find(
                        (f) => f.civSpec.civGroupId === civ.civGroupId
                      );
                      if (firstInCiv) setSelectedHeroCode(firstInCiv.bibleCode);
                    }}
                    className={`px-2 py-1 rounded text-[11px] font-medium border transition cursor-pointer ${
                      isActive
                        ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {civ.sectionCode} • {civ.civNameMn}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          SECTION 3: ALL 180 CARDS CULTURAL FRAME DIRECTORY & FILTER TABLE
      ===================================================================== */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-base font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <Gem className="w-4 h-4" />
              Бүх 272 Баатрын Бодит Материалт Хүрээ ба AI Промпт Жагсаалт ({filteredHeroFrames.length} / {HERO_180_CULTURAL_FRAMES.length})
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Дүр бүр дээр дарж дээрх 2:3 симулятор дээр бодит хүрээ + нэрийн хавтан + зэрэглэлийн бамбайг шалгаарай
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Баатрын нэр, код (HC001–HC272)..."
                className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400"
              />
            </div>

            {/* Filter by 4 Painterly Archetypes */}
            <select
              value={selectedPainterlyArchetype}
              onChange={(e) =>
                setSelectedPainterlyArchetype(
                  e.target.value as PainterlyMaterialFrameKey | 'ALL'
                )
              }
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
            >
              <option value="ALL">Бүх 4 Материалт Хүрээ ({HERO_180_CULTURAL_FRAMES.length})</option>
              {painterlyArchetypesList.map((arch) => (
                <option key={arch.id} value={arch.id}>
                  {arch.titleMn}
                </option>
              ))}
            </select>

            {/* Filter by Rarity Material Bracket */}
            <select
              value={selectedRarityBracketFilter}
              onChange={(e) =>
                setSelectedRarityBracketFilter(
                  e.target.value as RarityMaterialBracket | 'ALL'
                )
              }
              className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
            >
              <option value="ALL">Бүх Зэрэглэлийн Материал (D–SS)</option>
              {rarityBracketsList.map((r) => (
                <option key={r.bracket} value={r.bracket}>
                  {r.ranksLabel}: {r.titleMn}
                </option>
              ))}
            </select>

            {/* Civilization dropdown */}
            <div className="flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <select
                value={selectedCivFilter}
                onChange={(e) => setSelectedCivFilter(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400"
              >
                <option value="ALL">Бүх 19 Соёл Иргэншил</option>
                {civSpecList.map((civ) => (
                  <option key={civ.civGroupId} value={civ.civGroupId}>
                    {civ.sectionCode} · {civ.civNameMn}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Table of 180 Cards */}
        <div className="overflow-x-auto max-h-[540px] overflow-y-auto rounded-lg border border-slate-800">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-950 text-slate-400 font-mono uppercase text-[10px] sticky top-0 z-10 border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-3"># / Код</th>
                <th className="py-2.5 px-3">Түүхэн Баатар</th>
                <th className="py-2.5 px-3">Зэрэглэл & Материал</th>
                <th className="py-2.5 px-3">4 Үндсэн Загвар & Соёл</th>
                <th className="py-2.5 px-3">Тусгай Хээ ба Чулуун Шигтгээ</th>
                <th className="py-2.5 px-3 text-right">Үйлдэл</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {filteredHeroFrames.map((item) => {
                const isSelected = item.bibleCode === selectedFrameRecord.bibleCode;
                return (
                  <tr
                    key={item.bibleCode}
                    onClick={() => setSelectedHeroCode(item.bibleCode)}
                    className={`cursor-pointer transition ${
                      isSelected ? 'bg-amber-500/15' : 'hover:bg-slate-800/60'
                    }`}
                  >
                    <td className="py-2.5 px-3 font-mono whitespace-nowrap">
                      <span className="text-amber-300 font-bold">#{item.index}</span>{' '}
                      <span className="text-slate-400">{item.bibleCode}</span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-white">{item.heroNameMn}</div>
                      <div className="text-[11px] text-slate-400">{item.heroNameEn}</div>
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span
                        className="px-2 py-0.5 rounded font-mono font-bold text-[10px] border inline-block"
                        style={{
                          color: item.rarityMaterialSpec.borderTintHex,
                          borderColor: `${item.rarityMaterialSpec.borderTintHex}66`,
                          backgroundColor: `${item.rarityMaterialSpec.borderTintHex}1A`,
                        }}
                      >
                        {item.rarity} • {item.rarityMaterialSpec.ranksLabel}
                      </span>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {item.rarityBracket === 'SSS_TARNISHED_GOLD'
                          ? 'Хуучирсан шижир алт'
                          : item.rarityBracket === 'BA_SILVER_BRONZE'
                            ? 'Мөнгөлөг хүрэл'
                            : 'Элэгдсэн төмөр'}
                      </div>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-amber-200">
                        {item.painterlyArchetype.titleMn}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {item.civSpec.sectionCode} • {item.civSpec.civNameMn}
                      </div>
                    </td>
                    <td className="py-2.5 px-3 max-w-xs">
                      <div className="text-slate-200 truncate">{item.civSpec.patternNameMn}</div>
                      <div className="text-[10px] text-slate-400 truncate">
                        Шигтгээ: {item.civSpec.cornerGemNameMn}
                      </div>
                    </td>
                    <td
                      className="py-2.5 px-3 text-right whitespace-nowrap"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() => setSelectedHeroCode(item.bibleCode)}
                          className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          Харах
                        </button>
                        <button
                          onClick={() =>
                            handleCopyText(
                              item.heroSpecificFramePromptEn,
                              `ROW_${item.bibleCode}`
                            )
                          }
                          className="px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === `ROW_${item.bibleCode}` ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              Хуулсан
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Промпт
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
