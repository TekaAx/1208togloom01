import React, { useState } from 'react';
import {
  Layers,
  Swords,
  Link2,
  Map,
  Globe2,
  Database,
  ShieldCheck,
  Sparkles,
  Award
} from 'lucide-react';
import {
  COMBAT_CLASSES_12,
  SYNERGY_BONDS_10,
  CAMPAIGN_ERAS_15,
  CIVILIZATION_RESERVE_15,
  ROADMAP_PHASES
} from '../data/characterMasterArchitectureData';

type ArchSubTab = 'classes12' | 'synergy10' | 'campaign15' | 'roadmap120' | 'schema29';

export const GameSystemArchitectureExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ArchSubTab>('classes12');

  return (
    <section id="character-architecture" className="w-full">
      <div className="rounded-xl border border-[#23293a] bg-[#0f131c] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-[#131824] border-b border-[#1e2433] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#f59e0b]/15 text-[#fbbf24] border border-[#f59e0b]/30">
                <Layers className="w-3.5 h-3.5" />
                Game &amp; Character System Architecture
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-mono uppercase tracking-wider bg-[#10b981]/15 text-[#34d399] border border-[#10b981]/30">
                12 Classes • 10 Synergies • 15 Eras • 120+ Roadmap
              </span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#f8fafc] tracking-wide">
              ТОГЛООМЫН ӨРГӨТГӨСӨН АРХИТЕКТУР БА ДҮРИЙН НЭГДСЭН СИСТЕМ
            </h2>
            <p className="text-xs text-[#94a3b8]">
              3×3 Талбайн 12 Байлдааны Үүрэг, 5-Түвшинт Чадварын Систем (Passive/Basic/Active/Ultimate/Leader), Synergy Холбоо, 15 Эрин Үеийн Кампанит Ажил болон 120+ Дүрийн Урт Хугацааны Төлөвлөгөө.
            </p>
          </div>

          {/* Sub-navigation tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#0b0e14] p-1.5 rounded-lg border border-[#23293a]">
            <button
              onClick={() => setActiveTab('classes12')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'classes12'
                  ? 'bg-[#f59e0b] text-[#090d16]'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              <span>12 Ангилал &amp; 5 Чадвар</span>
            </button>
            <button
              onClick={() => setActiveTab('synergy10')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'synergy10'
                  ? 'bg-[#f59e0b] text-[#090d16]'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Synergy Холбоо (10)</span>
            </button>
            <button
              onClick={() => setActiveTab('campaign15')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'campaign15'
                  ? 'bg-[#f59e0b] text-[#090d16]'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>15 Эрин Үе &amp; Боссууд</span>
            </button>
            <button
              onClick={() => setActiveTab('roadmap120')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'roadmap120'
                  ? 'bg-[#f59e0b] text-[#090d16]'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>120+ Сан &amp; 15 Бүс</span>
            </button>
            <button
              onClick={() => setActiveTab('schema29')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'schema29'
                  ? 'bg-[#f59e0b] text-[#090d16]'
                  : 'text-[#94a3b8] hover:text-[#f8fafc]'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>29-Талбарт DB Schema</span>
            </button>
          </div>
        </div>

        {/* Tab 1: 12 Combat Classes & 5-Tier Skill Architecture */}
        {activeTab === 'classes12' && (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {COMBAT_CLASSES_12.map((cls) => (
                <div
                  key={cls.id}
                  className="p-3.5 rounded-lg bg-[#141926] border border-[#23293a] hover:border-[#f59e0b]/40 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs font-bold text-[#fbbf24]">{cls.id}</span>
                    <span className="px-2 py-0.5 rounded text-[11px] bg-[#1e2638] text-[#e2e8f0] font-medium">
                      {cls.nameMn}
                    </span>
                  </div>
                  <p className="text-xs text-[#cbd5e1] leading-snug mb-2">{cls.coreMechanicMn}</p>
                  <div className="text-[11px] font-mono text-[#64748b]">
                    Эсрэг давуу тал: <span className="text-[#34d399]">{cls.counterTargetMn}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* 5-Tier Skill System & Historical Status Rules */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-[#121723] border border-[#23293a] space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#fbbf24] uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Дүр Бүрийн 5-Түвшинт Чадварын Загвар (Skill Architecture)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#1e2433]">
                    <div className="font-mono font-bold text-[#60a5fa]">1. Passive</div>
                    <div className="text-[11px] text-[#94a3b8] mt-0.5">Тулааны турш байнгын идэвхтэй нөлөө</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#1e2433]">
                    <div className="font-mono font-bold text-[#e2e8f0]">2. Basic Attack</div>
                    <div className="text-[11px] text-[#94a3b8] mt-0.5">Ээлж бүрийн үндсэн довтолгоо (+Energy)</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#1e2433]">
                    <div className="font-mono font-bold text-[#34d399]">3. Active Skill</div>
                    <div className="text-[11px] text-[#94a3b8] mt-0.5">2–3 ээлжийн Cooldown-той тактикийн чадвар</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#f59e0b]/40">
                    <div className="font-mono font-bold text-[#fbbf24]">4. Ultimate</div>
                    <div className="text-[11px] text-[#94a3b8] mt-0.5">100 Energy шаардах өвөрмөц шийдвэрлэх цохилт</div>
                  </div>
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#1e2433]">
                    <div className="font-mono font-bold text-[#c084fc]">5. Leader Skill</div>
                    <div className="text-[11px] text-[#94a3b8] mt-0.5">Багийн удирдагчаар тавихад идэвхжих бонус</div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-[#121723] border border-[#23293a] space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#34d399] uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Түүхэн Үнэн Зөв Байдлын 3 Статус (Historical Verification Rules)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#10b981]/30">
                    <div className="font-mono font-bold text-[#34d399]">HISTORICAL</div>
                    <div className="text-[11px] text-[#cbd5e1] mt-0.5">
                      Бодит түүхэн бие хүн (Чингис хаан, Сүбээдэй, Саладин, Аттила · V зууны Хүннүгийн удирдагч).
                    </div>
                  </div>
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#a855f7]/30">
                    <div className="font-mono font-bold text-[#c084fc]">LEGENDARY_BALLAD</div>
                    <div className="text-[11px] text-[#cbd5e1] mt-0.5">
                      Домог, тууль, балладын дүр (Хуа Мулан, Рагнар Лодброк, Артур хаан · тусгай тэмдэглэгээтэй).
                    </div>
                  </div>
                  <div className="p-2.5 rounded bg-[#0b0e14] border border-[#3b82f6]/30">
                    <div className="font-mono font-bold text-[#60a5fa]">COMPOSITE_UNIT</div>
                    <div className="text-[11px] text-[#cbd5e1] mt-0.5">
                      Цэргийн ангийн нийлмэл төлөөлөл (Монгол хөнгөн харваач, Ромын Центурион, Спартын Гоплит).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: 10 Synergy Bonds */}
        {activeTab === 'synergy10' && (
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {SYNERGY_BONDS_10.map((syn) => (
              <div
                key={syn.id}
                className="p-4 rounded-lg bg-[#141926] border border-[#23293a] flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[#fbbf24]">
                    {syn.synergyNameMn}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-[#1e2638] text-[#94a3b8]">
                    {syn.factionMn}
                  </span>
                </div>
                <div className="text-xs font-semibold text-[#f8fafc]">{syn.heroesMn}</div>
                <div className="text-xs text-[#34d399] font-mono bg-[#0b0e14] px-3 py-1.5 rounded border border-[#1e2433]">
                  Бонус: {syn.bonusEffectMn}
                </div>
                <div className="text-[11px] text-[#94a3b8]">{syn.tacticalNoteMn}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: 15 Campaign Eras & Regional Bosses */}
        {activeTab === 'campaign15' && (
          <div className="p-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[#161c2a] text-[#94a3b8] border-b border-[#262f45]">
                <tr className="divide-x divide-[#222a3d]">
                  <th className="py-2.5 px-3 font-mono text-center w-14">Эрин</th>
                  <th className="py-2.5 px-3 font-mono">Түүхэн Эрин Үе (Sequential Unlock)</th>
                  <th className="py-2.5 px-3 font-mono">Он тоолол</th>
                  <th className="py-2.5 px-3 font-mono">Гол Төлөөлөгч Баатрууд</th>
                  <th className="py-2.5 px-3 font-mono">Бүсийн Босс (Boss)</th>
                  <th className="py-2.5 px-3 font-mono">Түүхэн Үндэслэл ба Газар нутаг</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a2030] bg-[#0b0e14]">
                {CAMPAIGN_ERAS_15.map((era) => (
                  <tr key={era.eraNumber} className="divide-x divide-[#161c2a] hover:bg-[#131824]">
                    <td className="py-2.5 px-3 font-mono text-center font-bold text-[#fbbf24] tabular-nums">
                      #{era.eraNumber}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-[#f8fafc]">{era.titleMn}</td>
                    <td className="py-2.5 px-3 font-mono text-[#94a3b8] whitespace-nowrap">
                      {era.periodMn}
                    </td>
                    <td className="py-2.5 px-3 text-[#cbd5e1]">{era.keyHeroesMn}</td>
                    <td className="py-2.5 px-3 font-semibold text-[#f87171]">{era.bossNameMn}</td>
                    <td className="py-2.5 px-3 text-[#94a3b8]">
                      <strong className="text-[#cbd5e1]">{era.bossRegionMn}:</strong> {era.bossReasonMn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 4: 120+ Long-Term Roadmap & 15 Civilizations */}
        {activeTab === 'roadmap120' && (
          <div className="p-5 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {ROADMAP_PHASES.map((p) => (
                <div
                  key={p.phase}
                  className="p-3.5 rounded-lg bg-[#141926] border border-[#23293a] text-center space-y-1"
                >
                  <div className="text-[11px] font-mono text-[#94a3b8]">{p.phase}</div>
                  <div className="text-xl font-bold font-mono text-[#fbbf24] tabular-nums">
                    {p.count}+ дүр
                  </div>
                  <div className="text-[11px] text-[#cbd5e1] leading-snug">{p.descMn}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {CIVILIZATION_RESERVE_15.map((civ) => (
                <div
                  key={civ.regionMn}
                  className="p-3 rounded-lg bg-[#0b0e14] border border-[#1e2433] space-y-1.5"
                >
                  <div className="font-semibold text-xs text-[#34d399] flex items-center justify-between">
                    <span>{civ.regionMn}</span>
                    <Award className="w-3.5 h-3.5 text-[#fbbf24]" />
                  </div>
                  <div className="text-xs text-[#f8fafc] font-medium">
                    {civ.heroesMn.join(', ')}
                  </div>
                  <div className="text-[11px] text-[#64748b]">{civ.historicalSignificanceMn}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: 29-Field Character Master Database Schema */}
        {activeTab === 'schema29' && (
          <div className="p-5 space-y-4">
            <div className="text-xs text-[#cbd5e1]">
              Тоглоомын програмчлал (Unity `HeroDataSO`), 3D URP модел, AI зураг үүсгэлт, болон баланс тохиргоонд ашиглагдах **29 талбарт Character Master Database Schema**:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs font-mono">
              {[
                ['1. Character ID', 'Давтагдашгүй ID (HERO_001..HERO_120)'],
                ['2. Character Name (MN)', 'Дүрийн Монгол нэр'],
                ['3. Alternative Name / Title', 'Англи нэр болон түүхэн цол'],
                ['4. Faction', '4 үндсэн бүлгийн код ба нэр'],
                ['5. Rarity Tier', 'D, C, B, A, S, SS зэрэглэл'],
                ['6. Historical Era', '15 түүхэн эрин үеийн ангилал'],
                ['7. Birth / Death Period', 'Төрсөн, нас барсан он тоолол'],
                ['8. Historical Status', 'Бодит / Домог-Баллад / Нийлмэл цэрэг'],
                ['9. Historical Biography', 'Түүхэн намтар (Lore)'],
                ['10. Historical Achievements', 'Түүхэнд байгуулсан гол гавьяа'],
                ['11. Primary Class', '12 ангиллын үндсэн үүрэг'],
                ['12. Secondary Class', '12 ангиллын хоёрдогч үүрэг'],
                ['13. Weapon', 'Түүхэн үндсэн зэвсэг'],
                ['14. Armor & Attire', 'Тухайн эриний хуяг дуулга'],
                ['15. Visual Identity', 'Танигдахуйц гадаад төрх'],
                ['16. Personality', 'Дүрийн зан төлөв ба удирдлагын хэв маяг'],
                ['17. Base Stats (HP/ATK/DEF/SPD/CRIT)', '1-р түвшний суурь үзүүлэлтүүд'],
                ['18. Passive Skill', 'Байнгын идэвхгүй чадвар'],
                ['19. Basic Attack', 'Ээлжийн энгийн довтолгоо'],
                ['20. Active Skill', 'Тоглогчийн удирддаг тусгай чадвар'],
                ['21. Ultimate Skill', 'Энерги шаардах шийдвэрлэх чадвар'],
                ['22. Leader Skill', 'Багийн удирдагчийн урамшуулал'],
                ['23. Synergy Bonds', 'Бусад түүхэн дүртэй үүсгэх холбоо'],
                ['24. Campaign Region', 'Түүхэн кампанит ажлын бүс нутаг'],
                ['25. Boss / Rival Opponent', 'Түүхэн эсрэг дүр / Бүсийн босс'],
                ['26. Historical Trivia', 'Танин мэдэхүйн асуулт ба баримт'],
                ['27. AI Image Prompt', 'Картын хөрөг зураг үүсгэх prompt'],
                ['28. 3D Model Reference', 'Unity 6 URP LOD0/LOD1 PBR чиглэл'],
                ['29. Voice & Animation Cue', 'Дуу оруулалт ба Ultimate анимейшн'],
              ].map(([field, desc]) => (
                <div key={field} className="p-2.5 rounded bg-[#141926] border border-[#23293a]">
                  <div className="text-[#fbbf24] font-bold">{field}</div>
                  <div className="text-[11px] font-sans text-[#94a3b8] mt-0.5">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
