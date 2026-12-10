import React, { useState } from 'react';
import { Download, Globe } from 'lucide-react';
import { DEFAULT_SHADER_CONFIG, ShaderConfig } from './types/shader';
import {
  HISTORICAL_HERO_CARDS,
  HeroCardData,
  HeroRarity,
  RARITY_VISUAL_SPECS,
} from './types/historicalConquerors';
import { CardShaderCanvas } from './components/CardShaderCanvas';
import { UnityInspectorPanel } from './components/UnityInspectorPanel';
import {
  CodeTabType,
  ShaderCodeWorkspace,
} from './components/ShaderCodeWorkspace';
import { MasterArchitectureBlueprint } from './components/MasterArchitectureBlueprint';
import { UnityLayoutVisualizer } from './components/UnityLayoutVisualizer';
import { MobilePortraitPrototypeSimulator } from './components/MobilePortraitPrototypeSimulator';
import { HeroMasterSpreadsheet } from './components/HeroMasterSpreadsheet';
import { GameSystemArchitectureExplorer } from './components/GameSystemArchitectureExplorer';
import { CardTypographyAndVisualStudio } from './components/CardTypographyAndVisualStudio';
import { SynergyNetwork180Studio } from './components/SynergyNetwork180Studio';
import { CulturalCardFrameStudio } from './components/CulturalCardFrameStudio';
import { NinjaAwakensBattleStyleStudio } from './components/NinjaAwakensBattleStyleStudio';
import { EconomyAndMonetizationStudio } from './components/EconomyAndMonetizationStudio';
import { ProductionLaunchAndStoreReadinessStudio } from './components/ProductionLaunchAndStoreReadinessStudio';
import { HeroVoiceAndUltimateBalanceStudio } from './components/HeroVoiceAndUltimateBalanceStudio';
import { CombatClassAndCounterSystemV7Studio } from './components/CombatClassAndCounterSystemV7Studio';
import { GameEntryBootAndMainLobbyStudio } from './components/GameEntryBootAndMainLobbyStudio';
import { EraVariantCardExpansion220Studio } from './components/EraVariantCardExpansion220Studio';
import { ChaseComboAndSignatureWeaponStudio } from './components/ChaseComboAndSignatureWeaponStudio';
import { getUnityReadyPrototypeFiles } from './utils/unityReadyScripts';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { SUPPORTED_LANGUAGES, SupportedLanguage } from './i18n/heroLocalization272';

function AppInner() {
  const { lang, setLang } = useLanguage();
  const [config, setConfig] = useState<ShaderConfig>(DEFAULT_SHADER_CONFIG);
  const [selectedHero, setSelectedHero] = useState<HeroCardData>(
    HISTORICAL_HERO_CARDS[0]
  );
  const [activeRarity, setActiveRarity] = useState<HeroRarity>(
    HISTORICAL_HERO_CARDS[0].rarity
  );
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTabType>('shader');

  const handleUpdateConfig = (partial: Partial<ShaderConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  const handleSelectHero = (hero: HeroCardData) => {
    setSelectedHero(hero);
    setActiveRarity(hero.rarity);
    const raritySpec = RARITY_VISUAL_SPECS[hero.rarity];
    setConfig((prev) => ({
      ...prev,
      shineColor: raritySpec.shineColorHex,
      shineIntensity: raritySpec.shineIntensity,
      shineInterval: raritySpec.shineInterval,
      shineSpeed: raritySpec.shineSpeed,
    }));
  };

  const handleSelectRarity = (rarity: HeroRarity) => {
    setActiveRarity(rarity);
    const raritySpec = RARITY_VISUAL_SPECS[rarity];
    setConfig((prev) => ({
      ...prev,
      shineColor: raritySpec.shineColorHex,
      shineIntensity: raritySpec.shineIntensity,
      shineInterval: raritySpec.shineInterval,
      shineSpeed: raritySpec.shineSpeed,
    }));
  };

  const handleReset = () => {
    setSelectedHero(HISTORICAL_HERO_CARDS[0]);
    setActiveRarity('SS');
    setConfig(DEFAULT_SHADER_CONFIG);
  };

  const handleDownloadAutoSetupScript = () => {
    const files = getUnityReadyPrototypeFiles(config);
    const autoSetup = files[0];
    const blob = new Blob([autoSetup.code], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = autoSetup.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      {/* Top Bar Contract: Brand · Nav Links · 4-Language Switcher (MN | EN | JA | RU) & Primary Action */}
      <header className="flex flex-wrap items-center justify-between gap-4 px-4 sm:px-6 py-3 bg-slate-950/95 backdrop-blur border-b border-slate-800/90 sticky top-0 z-30">
        <a
          href="#top"
          className="text-base font-bold tracking-wider text-slate-100 font-display whitespace-nowrap shrink-0"
        >
          HISTORICAL CONQUERORS
        </a>

        <nav className="hidden xl:flex items-center gap-5 text-xs font-medium text-slate-400">
          <a
            href="#chase-combo-signature-weapon-272-studio"
            className="text-amber-400 hover:text-amber-300 font-extrabold transition-colors whitespace-nowrap shrink-0"
          >
            ⚡ Гинжин Комбо &amp; Нэрийн Зэвсэг (+30)
          </a>
          <a
            href="#era-variant-220-expansion-studio"
            className="text-purple-400 hover:text-purple-300 font-bold transition-colors whitespace-nowrap shrink-0"
          >
            Үндсэн 272 Картын Сан (HC001–HC272)
          </a>
          <a
            href="#game-entry-boot-lobby-studio"
            className="text-amber-300 hover:text-amber-200 font-bold transition-colors whitespace-nowrap shrink-0"
          >
            00_Boot &amp; 01_MainLobby
          </a>
          <a
            href="#combat-class-counter-v7-studio"
            className="text-amber-400 hover:text-amber-300 font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            9 Combat Class &amp; Counter (272)
          </a>
          <a
            href="#voice-ultimate-balance-studio"
            className="text-slate-300 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            272 Картын Үгс &amp; Ultimate
          </a>
          <a
            href="#economy-monetization-studio"
            className="text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
          >
            Economy &amp; 6 Авдар / QPay
          </a>
        </nav>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* 4-Language Switcher Bar: MN | EN | JA | RU */}
          <div
            data-no-autolocalize="true"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-amber-500/40 shadow-md"
            role="group"
            aria-label="Language Switcher"
          >
            <span className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono font-bold text-amber-300">
              <Globe className="w-3.5 h-3.5" />
            </span>
            {SUPPORTED_LANGUAGES.map((item, idx) => {
              const isActive = lang === item.code;
              return (
                <React.Fragment key={item.code}>
                  {idx > 0 && (
                    <span className="text-slate-600 font-mono text-xs select-none">|</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLang(item.code as SupportedLanguage)}
                    title={item.nativeName}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-extrabold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:text-amber-300 hover:bg-slate-800/80'
                    }`}
                  >
                    <span>{item.code}</span>
                    <span className="hidden sm:inline text-[10px] font-sans font-semibold opacity-90">
                      {item.nativeName}
                    </span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleDownloadAutoSetupScript}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            HistoricalConquerorsAutoSetup.cs татах
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main
        id="top"
        className="flex-1 max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-6 space-y-8"
      >
        {/* SECTION CHASE_COMBO_&_SIGNATURE_WEAPON_272: 6-State Chase/Combo Chain (+20% Sacred Banner at 3+ Combo) & 7th-Slot Exclusive Signature Weapons (+10/+20/+30) for all 272 Heroes */}
        <ChaseComboAndSignatureWeaponStudio />

        {/* SECTION EXPANSION_272: Full 272 Hero Cards Database Studio */}
        <EraVariantCardExpansion220Studio />

        {/* SECTION 00_ENTRY: Boot/Title Screen (00_Boot_Title) & Main Lobby / 6-Chest Summon Entry Experience (01_MainLobby.unity) */}
        <GameEntryBootAndMainLobbyStudio />

        {/* SECTION V7: Combat Class & Counter System Master v7 (9 Classes, 9x9 Matrix, 180 Mapping, Audit, Damage Pipeline, Unity C# & 6v6 Sim) */}
        <CombatClassAndCounterSystemV7Studio />

        {/* SECTION 000000: 180-Card Famous Quotes / Voice Scripts & 2x3 Balanced Ultimate Skill Studio (Workbook v2) */}
        <HeroVoiceAndUltimateBalanceStudio />

        {/* SECTION 00000: Unity 6 Production & Google Play / App Store Launch Readiness (6 Critical Technical & Business Pillars) */}
        <ProductionLaunchAndStoreReadinessStudio />

        {/* SECTION 0000: Unified Game Economy, 6-Chest Gacha, QPay 6 Tiers, 6-Slot Gear, 300M Revenue Model, 180 Leaderboards & 7 Retention Psychology */}
        <EconomyAndMonetizationStudio />

        {/* SECTION 000: Ninja Awakens Style 6v6 Pop-Out Battle Card & Vertical Battlefield Studio */}
        <NinjaAwakensBattleStyleStudio />

        {/* SECTION 00A: 180-Card Cultural Filigree Frame Border Studio (2:3 Empty Black Center + Composited Card + 19 Civilizations) */}
        <div id="cultural-card-frames">
          <CulturalCardFrameStudio />
        </div>

        {/* SECTION 00B: 180-Card 6-Layer Synergy Network, Matrix & Smart Lineup Advisor */}
        <SynergyNetwork180Studio />

        {/* SECTION 0: Upgraded 2:3 Card Design, CardVisualController.cs & Mongolian Cyrillic (Ө, Ү) Font Selector Studio */}
        <CardTypographyAndVisualStudio />

        {/* SECTION 0A: 180 Heroes Interactive Card Roster & Google Sheets Database */}
        <HeroMasterSpreadsheet />

        {/* SECTION 0B: Game & Character System Architecture (12 Classes, 10 Synergies, 15 Eras, 120+ Roadmap, 29-Field Schema) */}
        <GameSystemArchitectureExplorer />

        {/* SECTION 1: 1080x1920 Mobile Portrait Prototype Simulator & 6 Copy-Pasteable Unity 6 Scripts */}
        <section id="prototype-studio">
          <MobilePortraitPrototypeSimulator
            config={config}
            selectedHero={selectedHero}
            onSelectHero={handleSelectHero}
          />
        </section>

        {/* SECTION 2: Unity 6 Organization Visualizer (Card Prefab Anatomy, Screen UI Layout, Folder Map) */}
        <section id="unity-layout">
          <UnityLayoutVisualizer />
        </section>

        {/* SECTION 3: 12-Column Interactive Card Design & Unity 6 URP Shader Studio */}
        <section
          id="card-studio"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Column (4 cols): Historical Conquerors Hero Card Simulator */}
          <div className="lg:col-span-4">
            <CardShaderCanvas
              config={config}
              selectedHero={selectedHero}
              activeRarity={activeRarity}
              onSelectHero={handleSelectHero}
              onSelectRarity={handleSelectRarity}
              onUpdateConfig={handleUpdateConfig}
            />
          </div>

          {/* Middle Column (3 cols): Unity 6 Material Inspector */}
          <div id="inspector" className="lg:col-span-3">
            <UnityInspectorPanel
              config={config}
              onUpdateConfig={handleUpdateConfig}
              onReset={handleReset}
            />
          </div>

          {/* Right Column (5 cols): HLSL Shader, C# Controller, HeroDataSO & Prefab Hierarchy */}
          <div id="code-workspace" className="lg:col-span-5 lg:h-[820px]">
            <ShaderCodeWorkspace
              config={config}
              selectedHero={selectedHero}
              activeTab={activeCodeTab}
              onTabChange={setActiveCodeTab}
            />
          </div>
        </section>

        {/* SECTION 4: Master Architecture, Combat TDD, Schema Validator & Sign-Off Blueprint (§17 & §19) */}
        <section id="architecture-tdd">
          <MasterArchitectureBlueprint />
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppInner />
    </LanguageProvider>
  );
}
