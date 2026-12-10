export type RosterCategory = 'CORE_40' | 'EXPANSION_POOL';

export type FactionGroupCode =
  | 'STEPPE_LORDS'
  | 'WESTERN_CONQUERORS'
  | 'DESERT_LIONS'
  | 'EASTERN_GENERALS';

export type RarityTier = 'SS' | 'S' | 'A' | 'B' | 'C' | 'D';

export interface EnrichedHeroRecord {
  index: number; // 1..40 (Core) or 41..60 (Expansion)
  heroCode: string; // e.g., HERO_001
  rosterCategory: RosterCategory;
  nameMn: string;
  nameEn: string;
  factionCode: FactionGroupCode;
  factionNameMn: string;
  rarity: RarityTier;
  roleClassMn: string;
  eraNameMn: string;
  historicalPeriod: string;
  gridRowHintMn: string; // 1-р эгнээ (Front), 2-р эгнээ (Mid), 3-р эгнээ (Back)
  baseStats: {
    hp: number;
    atk: number;
    def: number;
    spd: number;
    critPct: number;
  };
  shortHistoryMn: string;
  basicSkillMn: string;
  ultimateSkillNameMn: string;
  ultimateSkillDescMn: string;
  passiveSkillMn: string;
  targetPatternMn: string;
  aiPromptMn: string;
}

export const FACTION_GROUP_LABELS: Record<
  FactionGroupCode,
  { titleMn: string; badgeColor: string }
> = {
  STEPPE_LORDS: {
    titleMn: '1. Тал Нутгийн Эзэд (Монгол ба Нүүдэлчид)',
    badgeColor: '#F59E0B',
  },
  WESTERN_CONQUERORS: {
    titleMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    badgeColor: '#EF4444',
  },
  DESERT_LIONS: {
    titleMn: '3. Цөлийн Арслангууд (Ойрх Дорнод ба Төв Ази)',
    badgeColor: '#38BDF8',
  },
  EASTERN_GENERALS: {
    titleMn: '4. Дорнын Жанжид (Зүүн Ази)',
    badgeColor: '#A855F7',
  },
};

export const HEROES_MASTER_DATABASE: EnrichedHeroRecord[] = [
  // ============================================================================
  // 1. ТАЛ НУТГИЙН ЭЗЭД (МОНГОЛ БА НҮҮДЭЛЧИД · ҮНДСЭН 10 ДҮР: #1 – #10)
  // ============================================================================
  {
    index: 1,
    heroCode: 'HERO_001',
    rosterCategory: 'CORE_40',
    nameMn: 'Чингис Хаан',
    nameEn: 'Chinggis Khan',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'SS',
    roleClassMn: 'Жанжин / Морьт',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1162–1227',
    gridRowHintMn: '2-р эгнээ (Төв Удирдагч)',
    baseStats: { hp: 18450, atk: 2680, def: 1420, spd: 148, critPct: 32 },
    shortHistoryMn:
      'Тархай бутархай нүүдэлчин аймгуудыг нэгтгэн 1206 онд Их Монгол Улсыг байгуулсан дэлхийн түүхэн дэх хамгийн том эзэнт гүрний үндэслэгч, цэргийн суут стратегич.',
    basicSkillMn:
      'Хар Сүлдийн Цохилт: Дайсны 1 баганын 3 нүдийг нэвт цохиж ATK 135% хохирол өгч +30 Rage цуглуулна.',
    ultimateSkillNameMn: 'Тэнгэрийн Зарлиг · Түмтийн Давшилт',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдэнд ATK 260% хохирол учруулж, багийн бүх гишүүдийн ATK +25%, SPD +20%-иар 2 ээлж нэмнэ.',
    passiveSkillMn:
      'Мөнх Тэнгэрийн Ивээл: Тал Нутгийн Эзэд бүлгийн баатруудын эхний ээлжийн Rage +25, Крит хохирол +20%.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Алтан хөө хуягтай, үслэг нөмрөгтэй, гартаа гэрэлтэх алтан сэлэм ба Хар Сүлд барьсан Монголын Их Хаан, аянга цахилсан тал нутаг.',
  },
  {
    index: 2,
    heroCode: 'HERO_002',
    rosterCategory: 'CORE_40',
    nameMn: 'Хубилай Хаан',
    nameEn: 'Kublai Khan',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'SS',
    roleClassMn: 'Жанжин / Хүлэг',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1215–1294',
    gridRowHintMn: '1-р эгнээ (Урд Хамгаалалт/Жанжин)',
    baseStats: { hp: 22100, atk: 2390, def: 1850, spd: 132, critPct: 24 },
    shortHistoryMn:
      'Чингис хааны ач хүү, Их Юань гүрнийг үндэслэгч. Дорно болон Өрнийн худалдаа, цэрэг, засаг захиргааг хослуулан Ази тивийг нэгтгэн захирсан Сэцэн хаан.',
    basicSkillMn:
      'Алтан Гэрэгэний Сүр: Урд эгнээний байнд ATK 130% хохирол өгч, дайсны DEF-ийг 15% бууруулна.',
    ultimateSkillNameMn: 'Их Юанийн Хаш Тамга',
    ultimateSkillDescMn:
      'Дайсны урд болон дунд эгнээний 6 нүдэнд ATK 235% хохирол өгч, өөрийн бүх баатарт Max HP-ийн 18%-тай тэнцэх Алтан Бамбай (Shield) 2 ээлж үүсгэнэ.',
    passiveSkillMn:
      'Дэлхийн Эзэн: Бамбайтай байх үед багийн бүх гишүүдийн авч буй хохирол 15%-иар буурна.',
    targetPatternMn: '2 Эгнээ (6 нүд)',
    aiPromptMn:
      'Юань гүрний алтан луутай хааны өмсгөл, хүнд хуягтай, гартаа Алтан Гэрэгэ барьсан сүрлэг хаан, эртний ордны өмнө.',
  },
  {
    index: 3,
    heroCode: 'HERO_003',
    rosterCategory: 'CORE_40',
    nameMn: 'Сүбээдэй Баатар',
    nameEn: 'Subutai the Valiant',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'S',
    roleClassMn: 'Морьт Цэрэг',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1175–1248',
    gridRowHintMn: '2-р эгнээ (Жигүүрийн Довтлогч)',
    baseStats: { hp: 16200, atk: 2540, def: 1310, spd: 155, critPct: 36 },
    shortHistoryMn:
      'Чингис хааны "Дөрвөн нохой"-н нэг, түүхэнд хамгийн олон буюу 65 тулаанд ялалт байгуулж, Номхон далайгаас Дунай мөрөн хүртэл аян дайн удирдсан домогт жанжин.',
    basicSkillMn:
      'Салхин Бүслэлт: Дайсны хамгийн бага HP-тэй бай руу шууд довтолж ATK 145% хохирол учруулна.',
    ultimateSkillNameMn: 'Калка Голын Бүслэлт',
    ultimateSkillDescMn:
      'Дайсны арын эгнээний 3 нүд рүү шууд дайран ATK 270% хохирол өгч, 2 ээлжийн турш Bleed (ээлж бүрд ATK 50% цус алдалт) үүсгэнэ.',
    passiveSkillMn:
      'Төмөр Тэрэгт Хүлэг: Дайсны баатар унах бүрд Сүбээдэй +50 Rage авч SPD +15% нэмэгдэнэ.',
    targetPatternMn: 'Хойд эгнээ (Back Row 3 нүд)',
    aiPromptMn:
      'Хар төмөр хуягтай, нүүрэндээ тулааны сорвитой, аргамаг хүлэг унаж махир сэлэм далайсан догшин жанжин, шөнийн одтой тэнгэр.',
  },
  {
    index: 4,
    heroCode: 'HERO_004',
    rosterCategory: 'CORE_40',
    nameMn: 'Аттила Хаан',
    nameEn: 'Attila the Hun',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'S',
    roleClassMn: 'Морьт Цэрэг',
    eraNameMn: 'Эртний/Сонгодог үе (Era 2)',
    historicalPeriod: '406–453',
    gridRowHintMn: '1-р эгнээ (Догшин Довтлогч)',
    baseStats: { hp: 17100, atk: 2590, def: 1280, spd: 146, critPct: 35 },
    shortHistoryMn:
      'Хүннү гүрний Европын салбарыг удирдан Баруун болон Зүүн Ромын эзэнт гүрнийг чичрүүлж, "Тэнгэрийн ташуур" хэмээн алдаршсан нүүдэлчдийн хаан.',
    basicSkillMn:
      'Аресын Галт Илд: Урд байнд ATK 140% хохирол өгч, учруулсан хохирлын 20%-иар өөрийн HP-г нөхнө.',
    ultimateSkillNameMn: 'Тэнгэрийн Ташуурын Гал',
    ultimateSkillDescMn:
      'Дайсны X хэлбэрийн 5 нүдэнд ATK 255% галт хохирол учруулж, Burn (2 ээлж шаталт) болон Healing Reduction (-40%) тавина.',
    passiveSkillMn:
      'Цуст Давшилт: Аттилагийн HP 50%-иас багасах үед түүний ATK +30%, Lifesteal +20% болно.',
    targetPatternMn: 'Чагтан 5 нүд (X-Cross)',
    aiPromptMn:
      'Хүннүгийн эртний хүрэл, алтан чимэглэлтэй хуягтай, галт сэлэм барьсан догшин удирдагч, шатаж буй тал нутаг.',
  },
  {
    index: 5,
    heroCode: 'HERO_005',
    rosterCategory: 'CORE_40',
    nameMn: 'Зэв Ноён',
    nameEn: 'Jebe Noyan',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'A',
    roleClassMn: 'Морьт Харваач',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1180–1225',
    gridRowHintMn: '3-р эгнээ (Мэргэн Харваач)',
    baseStats: { hp: 13200, atk: 2460, def: 1050, spd: 158, critPct: 44 },
    shortHistoryMn:
      'Тэмүжиний хүлгийн хүзүүг харвасан үнэнч зоригт баатар. Чингис хаан түүнд "Зэв" хэмээх нэр хайрлаж, хамгийн хурдан морьт харваачдын хороог захируулжээ.',
    basicSkillMn:
      'Шонхрын Сум: Дайсны хамгийн өндөр ATK-тай байнд ATK 135% Крит магадлал өндөр (+20%) сум харвана.',
    ultimateSkillNameMn: 'Цагаан Шонхрын Нэвт Харвалт',
    ultimateSkillDescMn:
      'Нэг байнд ATK 320% үхлийн мэргэн харвалт хийж, байны DEF-ийн 35%-ийг үл тооцно.',
    passiveSkillMn:
      'Хурц Хараа: Алсын зайн довтолгооны Крит магадлал +15%. Крит цохилт хийхэд +15 Rage авна.',
    targetPatternMn: '1 Бай (Single Sniper)',
    aiPromptMn:
      'Хөнгөн савхин хуягтай, мөрөн дээрээ цагаан шонхор суулгасан, гэрэлтэх эвэр нум татаж буй хурц харцтай мэргэн харваач.',
  },
  {
    index: 6,
    heroCode: 'HERO_006',
    rosterCategory: 'CORE_40',
    nameMn: 'Боорчи',
    nameEn: 'Boorchu',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'A',
    roleClassMn: 'Хүлэг / Танк',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1162–1226',
    gridRowHintMn: '1-р эгнээ (Тэргүүн Бамбай)',
    baseStats: { hp: 20500, atk: 1750, def: 1780, spd: 118, critPct: 15 },
    shortHistoryMn:
      'Тэмүжиний найман шарга морийг хамт эрэлцсэн анхны анд, Чингис хааны баруун гарын түмтийн ноён, есөн өрлөгийн тэргүүн үнэнч хамгаалагч.',
    basicSkillMn:
      'Хүнд Алхан Цохилт: Урд байнд ATK 115% хохирол өгч 35% магадлалаар 1 ээлж Stun (муужруулах) хийнэ.',
    ultimateSkillNameMn: 'Есөн Өрлөгийн Алтан Бамбай',
    ultimateSkillDescMn:
      'Өөртөө Max HP-ийн 35% Shield үүсгэж, арын эгнээний баатруудын авч буй хохирлын 40%-ийг өөр дээрээ шингээж авна (Guard 2 ээлж).',
    passiveSkillMn:
      'Анд Нөхрийн Тангараг: HP 30%-иас доош ороход DEF +40% болж 1 удаа үхлийн цохилтоос амьд үлдэнэ.',
    targetPatternMn: 'Өөрөө + Багийн Хамгаалалт',
    aiPromptMn:
      'Аварга том алтан бамбай ба хүнд алх барьсан, зузаан төмөр дуулга, хөө хуягтай хүчирхэг хамгаалагч баатар.',
  },
  {
    index: 7,
    heroCode: 'HERO_007',
    rosterCategory: 'CORE_40',
    nameMn: 'Бөртэ Үжин',
    nameEn: 'Borte Ujin',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'A',
    roleClassMn: 'Эмч / Домч',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1161–1230',
    gridRowHintMn: '3-р эгнээ (Эдгээгч / Дэмжигч)',
    baseStats: { hp: 14800, atk: 2050, def: 1320, spd: 138, critPct: 20 },
    shortHistoryMn:
      'Их Монгол Улсын тэргүүн их хатан, Чингис хааны хамгийн мэргэн зөвлөх. Төрийн тогтвортой байдал, залгамж халааг сахин хамгаалсан цэцэн хатан.',
    basicSkillMn:
      'Хаш Хундаганы Ивээл: Дайсанд ATK 105% хохирол өгч, багийн хамгийн бага HP-тэй 1 баатрыг ATK 85%-иар эдгээнэ.',
    ultimateSkillNameMn: 'Ариун Сүүн Цацал',
    ultimateSkillDescMn:
      'Багийн бүх гишүүдийн HP-г ATK 180%-иар сэргээж, бүх сөрөг нөлөөг (Debuff) цэвэрлэн +20 Rage олгоно.',
    passiveSkillMn:
      'Их Хатны Цэцэн Ухаан: Ээлж бүрийн төгсгөлд хамгийн бага HP-тэй баатрыг Max HP-ийн 8%-иар автоматаар эдгээнэ.',
    targetPatternMn: 'Багийн бүх гишүүд (All Allies)',
    aiPromptMn:
      'Монгол хатны өндөр богтаг малгай, цагаан ба алтан хээтэй торгон дээлтэй, гартаа гэрэлтэх хаш аяга барьсан үзэсгэлэнт их хатан.',
  },
  {
    index: 8,
    heroCode: 'HERO_008',
    rosterCategory: 'CORE_40',
    nameMn: 'Мандухай Хатан',
    nameEn: 'Queen Mandukhai',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'A',
    roleClassMn: 'Харваач / Жанжин',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1449–1510',
    gridRowHintMn: '3-р эгнээ (Харваач Удирдагч)',
    baseStats: { hp: 14500, atk: 2380, def: 1210, spd: 147, critPct: 34 },
    shortHistoryMn:
      'Алтан ургийн Батмөнх Даян хааныг өргөмжлөн, бутарсан Монгол улсыг дахин нэгтгэж өөрийн биеэр цэрэг удирдан тулалдсан "Мандухай Сэцэн Хатан".',
    basicSkillMn:
      'Мөнгөн Зэвийн Харвалт: Дайсны 1 баганын урд ба хойд 2 байнд ATK 120% хохирол өгнө.',
    ultimateSkillNameMn: 'Зургаан Түмний Нэгдэл',
    ultimateSkillDescMn:
      'Дайсны 3×3 талбарт бороо мэт сум буулган ATK 215% хохирол учруулж, өөрийн багийн Харваач ба Морьт цэргүүдийн ATK +25% нэмнэ.',
    passiveSkillMn:
      'Дайчин Хатан: Багт 3 ба түүнээс дээш Тал Нутгийн баатар байвал бүх гишүүний Hit Rate +15%.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Мөнгөн дуулга, хөө хуяг өмссөн дайчин хатан, морин дээрээс гэрэлтэх сум харваж буй дүр зураг.',
  },
  {
    index: 9,
    heroCode: 'HERO_009',
    rosterCategory: 'CORE_40',
    nameMn: 'Жамуха',
    nameEn: 'Jamukha',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'A',
    roleClassMn: 'Илдчин / Морьт',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1162–1205',
    gridRowHintMn: '1–2-р эгнээ (Хос Илдчин)',
    baseStats: { hp: 15400, atk: 2480, def: 1190, spd: 152, critPct: 38 },
    shortHistoryMn:
      'Жажирадай аймгийн удирдагч, Гүр хаан цол өргөмжлөгдсөн цэргийн гарамгай тактикч, Тэмүжиний багын анд бөгөөд хамгийн хүчтэй өрсөлдөгч.',
    basicSkillMn:
      'Хос Илдний Зөрлөг: Нэг байг 2 удаа дараалан зүсэж нийт ATK 140% хохирол өгнө.',
    ultimateSkillNameMn: 'Гүр Хааны Улаан Шуурга',
    ultimateSkillDescMn:
      'Дайсны урд эгнээний 3 байнд ATK 245% хохирол өгч, дайсны Buff (эерэг нөлөө)-ийг хулгайлна.',
    passiveSkillMn:
      'Хурц Өрсөлдөөн: Эсрэг талын хамгийн өндөр ATK-тай баатрын эсрэг +25% нэмэлт хохирол учруулна.',
    targetPatternMn: 'Урд эгнээ (Front Row 3 нүд)',
    aiPromptMn:
      'Хар хөх өнгийн хуягтай, улаан туяатай хос сэлэм барьсан бардам, хурц харцтай тал нутгийн удирдагч.',
  },
  {
    index: 10,
    heroCode: 'HERO_010',
    rosterCategory: 'CORE_40',
    nameMn: 'Монгол Хөнгөн Харваач',
    nameEn: 'Mongol Light Archer',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'C',
    roleClassMn: 'Морьт Харваач',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'XIII зуун',
    gridRowHintMn: '3-р эгнээ (Хурдан Харваач)',
    baseStats: { hp: 10200, atk: 1680, def: 820, spd: 140, critPct: 22 },
    shortHistoryMn:
      'Давхиан дундаа эргэн харвадаг ("Парфян харвалт") Их Монгол Улсын морьт цэргийн үндсэн цохилтын хүч.',
    basicSkillMn:
      'Давхиан Дундах Сум: Нэг байнд ATK 115% хохирол өгч өөрийн SPD +10% нэмнэ.',
    ultimateSkillNameMn: 'Гурвалсан Харвалт',
    ultimateSkillDescMn:
      'Санамсаргүй 3 байнд тус бүр ATK 120% хохирол учруулж SPD-ийг 10% бууруулна.',
    passiveSkillMn:
      'Хөнгөн Эмээл: Тулааны эхний 2 ээлжинд Dodge (бултах магадлал) +15%.',
    targetPatternMn: '3 Санамсаргүй Бай',
    aiPromptMn:
      'Энгийн арьсан хуяг, үслэг малгайтай, модон нум сум барьсан залуу монгол цэрэг.',
  },

  // ============================================================================
  // 2. ӨРНӨДИЙН БАЙЛДАН ДАГУУЛАГЧИД (ҮНДСЭН 10 ДҮР: #11 – #20)
  // ============================================================================
  {
    index: 11,
    heroCode: 'HERO_011',
    rosterCategory: 'CORE_40',
    nameMn: 'Александр Македонский',
    nameEn: 'Alexander the Great',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'SS',
    roleClassMn: 'Жадчин / Морьт',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ 356–323',
    gridRowHintMn: '1-р эгнээ (Тэргүүн Жанжин)',
    baseStats: { hp: 19800, atk: 2620, def: 1580, spd: 145, critPct: 30 },
    shortHistoryMn:
      'Грекээс Египет, Перс, Энэтхэг хүртэл нэг ч ялагдалгүй аян дайн хийж 30 хүрэлгүй насан дээрээ эртний ертөнцийн хамгийн том эзэнт гүрнийг байгуулсан Македоны хаан.',
    basicSkillMn:
      'Сарисса Жадны Түрэлт: 1 баганын урд 2 байг сэтлэн ATK 135% хохирол өгнө.',
    ultimateSkillNameMn: 'Гетайройн Аянгат Дайралт',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдийг дайран ATK 250% хохирол өгч, өөрийн урд эгнээний баатруудад DEF +35% болон Counter-Attack (хариу цохилт) 2 ээлж олгоно.',
    passiveSkillMn:
      'Ялагдашгүй Фаланга: Амьд байх хугацаанд Өрнөдийн баатруудын DEF +20%, Stun эсэргүүцэл +30%.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Арслангийн толгойтой алтан дуулга, цэнхэр нөмрөгтэй, урт гэрэлтэх жад барьсан залуу хаан, эртний сүмүүдийн өмнө.',
  },
  {
    index: 12,
    heroCode: 'HERO_012',
    rosterCategory: 'CORE_40',
    nameMn: 'Юлий Цезарь',
    nameEn: 'Julius Caesar',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'SS',
    roleClassMn: 'Илдчин / Жанжин',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ 100–44',
    gridRowHintMn: '2-р эгнээ (Талбайн Командлагч)',
    baseStats: { hp: 18600, atk: 2580, def: 1540, spd: 144, critPct: 29 },
    shortHistoryMn:
      'Галлыг байлдан дагуулж, Рубикон голыг гатлан Ромын Бүгд Найрамдах Улсыг Эзэнт Гүрэн болгох суурийг тавьсан "Ирлээ, Харлаа, Яллаа" (Veni, Vidi, Vici) хэмээх домогт жанжин.',
    basicSkillMn:
      'Гладиус Илдний Зарлиг: Нэг байнд ATK 130% хохирол өгч, багийн хамгийн өндөр ATK-тай гишүүнд +20 Rage олгоно.',
    ultimateSkillNameMn: 'Veni, Vidi, Vici · X Легионы Довтолгоо',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх байнд ATK 245% хохирол өгч, өөрийн бүх баатрын ATK +30%, Crit Rate +20%-иар 2 ээлж нэмэн шууд Turn Meter +20% урагшлуулна.',
    passiveSkillMn:
      'Ромын Диктатор: Багийн баатар Ultimate чадвар ашиглах бүрд Цезарь багийнханд Max HP-ийн 8% Shield олгоно.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Тэргүүндээ алтан лаврын навчин титэмтэй, улаан нөмрөг, алтан хуягтай, Ромын богино илд өргөсөн эзэн хаан.',
  },
  {
    index: 13,
    heroCode: 'HERO_013',
    rosterCategory: 'CORE_40',
    nameMn: 'Наполеон Бонапарт',
    nameEn: 'Napoleon Bonaparte',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'S',
    roleClassMn: 'Харваач / Их буу',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1769–1821',
    gridRowHintMn: '3-р эгнээ (Артиллерийн Жанжин)',
    baseStats: { hp: 15200, atk: 2640, def: 1240, spd: 141, critPct: 37 },
    shortHistoryMn:
      'Францын эзэн хаан, орчин үеийн их бууны тактик болон корпусын системийг үндэслэгч, Аустерлицийн тулааны суут командлагч.',
    basicSkillMn:
      'Их Бууны Мөндөр: Бай болон түүний зэргэлдээ нүднүүдэд ATK 125% тэсрэлтийн хохирол өгнө.',
    ultimateSkillNameMn: 'Аустерлицийн Их Батарей',
    ultimateSkillDescMn:
      'Дайсны 3×3 талбайг их буугаар бөмбөгдөн ATK 260% хохирол учруулж, дайсны Shield-ийг 100% эвдлэн DEF -30% бууруулна.',
    passiveSkillMn:
      'Их Армийн Тактик: Бамбайтай (Shield) дайсны эсрэг Наполеоны хохирол +40% нэмэгдэнэ.',
    targetPatternMn: '3×3 Бүх нүд (Shield Breaker AoE)',
    aiPromptMn:
      'Хар гурвалжин малгай, хөх цэргийн хүрэмтэй, ард нь гал тургих хүнд их буунууд байрласан жанжин.',
  },
  {
    index: 14,
    heroCode: 'HERO_014',
    rosterCategory: 'CORE_40',
    nameMn: 'Леонид Хаан',
    nameEn: 'King Leonidas I',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'A',
    roleClassMn: 'Хүлэг / Жадчин',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ 540–480',
    gridRowHintMn: '1-р эгнээ (Урд Хамгаалагч)',
    baseStats: { hp: 20800, atk: 1890, def: 1820, spd: 122, critPct: 20 },
    shortHistoryMn:
      'Термопилийн хавцалд 300 Спарта дайчдаа удирдан Персийн их армийг эцсийн амьсгалаа хураатал тогтоон барьсан эр зоригийн бэлгэ тэмдэг.',
    basicSkillMn:
      'Спартын Бамбай Цохилт: Урд байнд ATK 120% хохирол өгч Taunt (1 ээлж өөр рүүгээ довтлуулах) тавина.',
    ultimateSkillNameMn: 'Термопилийн 300 Бамбай',
    ultimateSkillDescMn:
      'Урд эгнээний 3 дайсанд ATK 220% хохирол өгч, өөртөө 2 ээлжийн турш Unyielding (HP 1-ээс доош унахгүй) болон DEF +50% төлөв авна.',
    passiveSkillMn:
      'Молон Лабе (Ирээд Ав): Довтолгоонд өртөх бүрд дайсанд өөрийн DEF-ийн 40%-тай тэнцэх хариу хохирол буцаана.',
    targetPatternMn: 'Урд эгнээ (Front Row 3 нүд)',
    aiPromptMn:
      'Улаан өдтэй Спартын хүрэл дуулга, нөмрөгтэй, дугуй бамбай ба урт жад барьсан булчинлаг хаан, уулын хавцалд.',
  },
  {
    index: 15,
    heroCode: 'HERO_015',
    rosterCategory: 'CORE_40',
    nameMn: 'Клеопатра',
    nameEn: 'Cleopatra VII',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'A',
    roleClassMn: 'Эмч / Домч',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ 69–30',
    gridRowHintMn: '3-р эгнээ (Дэмжигч / Хяналт)',
    baseStats: { hp: 14600, atk: 2180, def: 1290, spd: 143, critPct: 24 },
    shortHistoryMn:
      'Эртний Египетийн Птолемейн удмын сүүлчийн фараон, 9 хэлээр ярьдаг дипломатч, улс төрч, тэнгисийн флотын удирдагч хатан хаан.',
    basicSkillMn:
      'Кобрагийн Хор: Нэг байнд ATK 115% хохирол өгч ATK-ийг 15% бууруулна.',
    ultimateSkillNameMn: 'Нилийн Алтан Ивээл ба Хор',
    ultimateSkillDescMn:
      'Багийн бүх гишүүдийг ATK 165%-иар эдгээж, дайсны хамгийн өндөр ATK-тай 2 баатарт Charm (1 ээлж Ultimate хаах) болон Poison тавина.',
    passiveSkillMn:
      'Фараоны Сүр: Дайсны эрэгтэй баатруудын Крит хохирлыг 20%-иар бууруулна.',
    targetPatternMn: 'Баг эдгээх + 2 Дайсан хянах',
    aiPromptMn:
      'Египетийн алтан могойтой титэм, оюу шигтгээтэй гоёлтой, гартаа шидэт таяг барьсан үзэсгэлэнт хатан хаан.',
  },
  {
    index: 16,
    heroCode: 'HERO_016',
    rosterCategory: 'CORE_40',
    nameMn: 'Ганнибал Барка',
    nameEn: 'Hannibal Barca',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'A',
    roleClassMn: 'Хүлэг / Заан',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ 247–183',
    gridRowHintMn: '1-р эгнээ (Хүнд Дайрагч)',
    baseStats: { hp: 21500, atk: 2120, def: 1690, spd: 119, critPct: 22 },
    shortHistoryMn:
      'Дайны заануудтайгаа Альпийн нурууг даван Ромын нутагт нэвтэрч, Каннын тулаанд цэргийн урлагийн түүхэн дэх хамгийн төгс бүслэлтийг хийсэн Карфагены жанжин.',
    basicSkillMn:
      'Зааны Дэвсэлт: Урд бай болон түүний арын нүдийг доргиож ATK 125% хохирол өгнө.',
    ultimateSkillNameMn: 'Альпийн Даваа · Дайны Зааны Дайралт',
    ultimateSkillDescMn:
      'Дайсны урд 2 эгнээг хуягт заанаар дайран ATK 230% хохирол учруулж, 40% магадлалаар 1 ээлж Stun хийнэ.',
    passiveSkillMn:
      'Каннын Хавх: Дайсан Stun төлөвт орсон үед Ганнибалын цохилт 100% Крит орно.',
    targetPatternMn: 'Урд 2 эгнээ (6 нүд)',
    aiPromptMn:
      'Карфагены хүрэл хуягтай, ард нь хуягт аварга дайны заан зогсож буй цаст уулын жанжин.',
  },
  {
    index: 17,
    heroCode: 'HERO_017',
    rosterCategory: 'CORE_40',
    nameMn: "Жанна д'Арк",
    nameEn: 'Joan of Arc',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'A',
    roleClassMn: 'Эмч / Хүлэг',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1412–1431',
    gridRowHintMn: '1–2-р эгнээ (Тугч Хамгаалагч)',
    baseStats: { hp: 17900, atk: 1960, def: 1560, spd: 136, critPct: 21 },
    shortHistoryMn:
      'Зуун жилийн дайны үед Францын цэргийг зоригжуулан Орлеаны бүслэлтийг сэтэлж, эх орноо чөлөөлөх эргэлтийг авчирсан баатарлаг охин.',
    basicSkillMn:
      'Гэрэлт Тугийн Цохилт: Урд байнд ATK 115% хохирол өгч өөрийн багийн 1 гишүүний Debuff-ийг арилгана.',
    ultimateSkillNameMn: 'Орлеаны Ариун Туг',
    ultimateSkillDescMn:
      'Багийн бүх гишүүнд Max HP-ийн 20% Shield, ATK +20% болон 2 ээлжийн турш ээлж бүрд HP сэргээх (Regen) ерөөл хайрлана.',
    passiveSkillMn:
      'Итгэлийн Гэрэл: Багийн гишүүн үхлийн цохилт авахад тулаанд 1 удаа HP 15%-тай аварч үлдээнэ.',
    targetPatternMn: 'Багийн бүх гишүүд (All Allies)',
    aiPromptMn:
      'Мөнгөлөг хөө хуягтай, гартаа алтан сараана цэцэгтэй цагаан туг өргөсөн залуу дайчин бүсгүй, тэнгэрээс тусах гэрэл.',
  },
  {
    index: 18,
    heroCode: 'HERO_018',
    rosterCategory: 'CORE_40',
    nameMn: 'Ромын Центурион',
    nameEn: 'Roman Centurion',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'B',
    roleClassMn: 'Хүлэг / Танк',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ I – МЭ III зуун',
    gridRowHintMn: '1-р эгнээ (Бамбайт Хамгаалагч)',
    baseStats: { hp: 15800, atk: 1480, def: 1490, spd: 115, critPct: 14 },
    shortHistoryMn:
      'Ромын легионы зуутын дарга, сахилга бат болон "Яст мэлхий" (Testudo) бамбайт жагсаалын гол тулгуур офицер.',
    basicSkillMn:
      'Скутум Бамбайн Түлхэлт: Нэг байнд ATK 110% хохирол өгч DEF +15% авна.',
    ultimateSkillNameMn: 'Тестудо Яст Мэлхийн Жагсаал',
    ultimateSkillDescMn:
      'Урд эгнээний багийн гишүүдийн DEF +30% нэмж, алсын зайн хохирлыг 25% бууруулна.',
    passiveSkillMn:
      'Төмөр Сахилга: Урд эгнээнд зогсоход Max HP +12%.',
    targetPatternMn: 'Урд эгнээний баг (Front Allies)',
    aiPromptMn:
      'Улаан өдтэй төмөр дуулга, дөрвөлжин том бамбай, илд барьсан туршлагатай Ром цэрэг.',
  },
  {
    index: 19,
    heroCode: 'HERO_019',
    rosterCategory: 'CORE_40',
    nameMn: 'Спартын Гоплит',
    nameEn: 'Spartan Hoplite',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'C',
    roleClassMn: 'Жадчин',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ V зуун',
    gridRowHintMn: '1-р эгнээ (Жадчин)',
    baseStats: { hp: 12100, atk: 1560, def: 1120, spd: 118, critPct: 18 },
    shortHistoryMn:
      'Дори жад болон хүрэл Аспис бамбайгаар зэвсэглэсэн эртний Грекийн хүнд явган цэрэг.',
    basicSkillMn: 'Дори ЖадныХатгалт: Нэг байнд ATK 115% хохирол өгнө.',
    ultimateSkillNameMn: 'Фалангийн Түрэлт',
    ultimateSkillDescMn: 'Урд байнд ATK 185% хохирол өгч SPD -15% бууруулна.',
    passiveSkillMn: 'Бамбай Нийлүүлэх: Хажууд холбоотон байвал DEF +10%.',
    targetPatternMn: '1 Бай (Single Front)',
    aiPromptMn:
      'Энгийн хүрэл дуулга, дугуй бамбай, урт жад барьсан Грек явган цэрэг.',
  },
  {
    index: 20,
    heroCode: 'HERO_020',
    rosterCategory: 'CORE_40',
    nameMn: 'Галл Туршуул',
    nameEn: 'Gallic Scout',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'D',
    roleClassMn: 'Илдчин',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ I зуун',
    gridRowHintMn: '1–2-р эгнээ (Хөнгөн Явган)',
    baseStats: { hp: 9400, atk: 1420, def: 760, spd: 134, critPct: 20 },
    shortHistoryMn:
      'Ой шугуйд хурдан шилжин гэнэтийн дайралт хийдэг Кельт/Галл аймгийн эрэлхэг туршуул дайчин.',
    basicSkillMn: 'Хурдан Зүсэлт: Нэг байнд ATK 110% хохирол өгнө.',
    ultimateSkillNameMn: 'Ойн Отолт',
    ultimateSkillDescMn: 'Нэг байнд ATK 175% хохирол өгч өөрийн Dodge +15% нэмнэ.',
    passiveSkillMn: 'Сэргэлэн Хөл: Эхний ээлжинд SPD +10%.',
    targetPatternMn: '1 Бай (Single Front)',
    aiPromptMn:
      'Арьсан хантааз, төмөр сэлэмтэй эртний Европын хөнгөн явган цэрэг.',
  },

  // ============================================================================
  // 3. ЦӨЛИЙН АРСЛАНГУУД (ОЙРХ ДОРНОД БА ТӨВ АЗИ · ҮНДСЭН 10 ДҮР: #21 – #30)
  // ============================================================================
  {
    index: 21,
    heroCode: 'HERO_021',
    rosterCategory: 'CORE_40',
    nameMn: 'Саладин',
    nameEn: 'Salah ad-Din (Saladin)',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'SS',
    roleClassMn: 'Тэмээт / Морьт',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1137–1193',
    gridRowHintMn: '2-р эгнээ (Цөлийн Их Командлагч)',
    baseStats: { hp: 18200, atk: 2610, def: 1490, spd: 147, critPct: 31 },
    shortHistoryMn:
      'Египет, Сирийг нэгтгэн Айюбидын угсааг үндэслэж, Хаттины тулаанд ялалт байгуулан рыцарийн хүнлэг ёс суртахуунаараа Дорно, Өрнөдөд хүндлэгдсэн Султан.',
    basicSkillMn:
      'Дамаск Илдний Салхи: Урд байнд ATK 135% хохирол өгч дайсны ATK-ийг 15% бууруулна.',
    ultimateSkillNameMn: 'Хаттины Алтан Элсэн Шуурга',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдэнд элсэн шуурга дэгдээж ATK 250% хохирол учруулж, дайсны Rage-ийг 25-аар хасан Accuracy (оновч)-ийг 25% бууруулна.',
    passiveSkillMn:
      'Султаны Уужуу Ухаан: Цөлийн Арслангууд бүлгийн баатруудын ATK +15%, Дебафф эсэргүүцэл +25%.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Ногоон ба алтан торгон чалма ороосон ган дуулга, гинжин хуягтай, Дамаскийн гялалзах муруй сэлэм барьсан Султан, элсэн шуурга.',
  },
  {
    index: 22,
    heroCode: 'HERO_022',
    rosterCategory: 'CORE_40',
    nameMn: 'Ричард Арслан Зүрхт',
    nameEn: 'Richard the Lionheart',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'S',
    roleClassMn: 'Илдчин / Хүлэг',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1157–1199',
    gridRowHintMn: '1-р эгнээ (Тэргүүн Хүлэг Баатар)',
    baseStats: { hp: 19600, atk: 2420, def: 1680, spd: 131, critPct: 27 },
    shortHistoryMn:
      'Английн хаан, Гуравдугаар загалмайтны аян дайны ерөнхий командлагч. Арсуф болон Яффагийн тулаанд Саладинтай эн тэнцүү өрсөлдсөн эрэлхэг рыцарь хаан.',
    basicSkillMn:
      'Аварга Илдний Цавчилт: Урд байнд ATK 135% хохирол өгч өөртөө DEF +20% авна.',
    ultimateSkillNameMn: 'Арслан Зүрхтийн Загалмайт Дайралт',
    ultimateSkillDescMn:
      'Дайсны + (нэмэх) хэлбэрийн 5 нүдэнд ATK 245% хохирол учруулж, багийн урд эгнээнд Immunity (1 ээлж Debuff үл нэвтрэх) олгоно.',
    passiveSkillMn:
      'Хааны Эр Зориг: Ричард цохилт авах бүрд түүний ATK +6% (дээд тал нь +30%) өснө.',
    targetPatternMn: 'Нэмэх 5 нүд (+ Cross)',
    aiPromptMn:
      'Цээжиндээ улаан загалмайтай цагаан нөмрөг, хүнд төмөр хуягтай, хоёр гарын аварга илд барьсан Английн хаан.',
  },
  {
    index: 23,
    heroCode: 'HERO_023',
    rosterCategory: 'CORE_40',
    nameMn: 'Доголон Төмөр',
    nameEn: 'Timur (Tamerlane)',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'S',
    roleClassMn: 'Морьт Харваач',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1336–1405',
    gridRowHintMn: '3-р эгнээ (Галт Харваач Жанжин)',
    baseStats: { hp: 15800, atk: 2630, def: 1270, spd: 146, critPct: 38 },
    shortHistoryMn:
      'Самаркандад төвлөрсөн Төмөрийн эзэнт гүрнийг үндэслэгч, Төв Азиас Ойрх Дорнод, Энэтхэг хүртэл ялагдалгүй байлдан дагуулсан цэргийн суутан.',
    basicSkillMn:
      'Самаркандын Галт Сум: Нэг байнд ATK 130% хохирол өгч 2 ээлж Burn (шаталт) тавина.',
    ultimateSkillNameMn: 'Төмөр Эмирийн Галт Бороо',
    ultimateSkillDescMn:
      'Дайсны 3×3 талбарт галт сумны шуурга буулган ATK 240% хохирол өгч, шатаж буй (Burn) байнуудад +35% нэмэлт Крит хохирол учруулна.',
    passiveSkillMn:
      'Шатаагч Стратеги: Burn төлөвтэй дайсанд цохилт өгөхөд DEF-ийн 25%-ийг нэвтэлнэ.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Төв Азийн алтан хээтэй хуяг, дуулгатай, морин дээрээс галт сум харваж буй сүрдмээр байлдан дагуулагч.',
  },
  {
    index: 24,
    heroCode: 'HERO_024',
    rosterCategory: 'CORE_40',
    nameMn: 'Султан Бейбарс',
    nameEn: 'Sultan Baibars',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'A',
    roleClassMn: 'Морьт Цэрэг',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1223–1277',
    gridRowHintMn: '1–2-р эгнээ (Хурдан Морьт)',
    baseStats: { hp: 16400, atk: 2390, def: 1340, spd: 150, critPct: 33 },
    shortHistoryMn:
      'Кипчак гаралтай Мамлюкийн султан, Айн-Жалутын тулаанд гарамгай тактик хэрэглэж Египет, Сирийн Мамлюк улсыг хүчирхэгжүүлсэн "Ирвэс" цолт жанжин.',
    basicSkillMn:
      'Ирвэсийн Үсрэлт: Нэг байнд ATK 130% хохирол өгч SPD +12% авна.',
    ultimateSkillNameMn: 'Айн-Жалутын Хуурамч Ухралт',
    ultimateSkillDescMn:
      'Дайсны 1 баганын 3 нүдийг сэтлэн ATK 255% хохирол өгч, өөртөө 1 ээлж Dodge +35% авна.',
    passiveSkillMn:
      'Цөлийн Ирвэс: Довтолгооноос бултаж (Dodge) чадвал дайсанд шууд ATK 120% хариу цохилт өгнө.',
    targetPatternMn: '1 Багана (Column 3 нүд)',
    aiPromptMn:
      'Ирвэсийн арьсан чимэглэлтэй хуяг, муруй сэлэм барьсан, хурдан хүлэгтэй Мамлюк жанжин.',
  },
  {
    index: 25,
    heroCode: 'HERO_025',
    rosterCategory: 'CORE_40',
    nameMn: 'Авиценна (Ибн Сина)',
    nameEn: 'Avicenna (Ibn Sina)',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'A',
    roleClassMn: 'Эмч / Домч',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '980–1037',
    gridRowHintMn: '3-р эгнээ (Эрдэмтэн Эмч)',
    baseStats: { hp: 14900, atk: 2080, def: 1350, spd: 139, critPct: 18 },
    shortHistoryMn:
      'Олон зууны турш Дорно, Өрнийн анагаах ухааны гол сурах бичиг болсон "Анагаах ухааны канон" бүтээлийг туурвисан Төв Ази, Персийн их эрдэмтэн, оточ.',
    basicSkillMn:
      'Эликсир Тун: Дайсанд ATK 100% хохирол өгч, багийн 2 гишүүнийг ATK 70%-иар эдгээнэ.',
    ultimateSkillNameMn: 'Анагаах Ухааны Канон',
    ultimateSkillDescMn:
      'Багийн бүх гишүүдийг ATK 190%-иар эдгээж, 2 ээлжийн турш DEF +25% болон Poison/Burn устгах хамгаалалт тогтооно.',
    passiveSkillMn:
      'Мэргэн Оточ: Багийн гишүүдэд үзүүлэх бүх эмчилгээний (Healing) үр дүн +20% байна.',
    targetPatternMn: 'Багийн бүх гишүүд (All Allies)',
    aiPromptMn:
      'Цэнхэр, алтан хээтэй өргөн нөмрөг, цагаан чалматай, гартаа гэрэлтэх эртний судар ба эмчилгээний шил барьсан эрдэмтэн.',
  },
  {
    index: 26,
    heroCode: 'HERO_026',
    rosterCategory: 'CORE_40',
    nameMn: 'Халид ибн аль-Валид',
    nameEn: 'Khalid ibn al-Walid',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'A',
    roleClassMn: 'Илдчин / Морьт',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '592–642',
    gridRowHintMn: '1–2-р эгнээ (Хос Сэлэмт Довтлогч)',
    baseStats: { hp: 16100, atk: 2520, def: 1260, spd: 154, critPct: 39 },
    shortHistoryMn:
      'Ярмук болон Валижагийн тулаан зэрэг 100 гаруй тулаанд нэг ч ялагдаагүй, хөдөлгөөнт морьт гвардийн тактикаараа алдаршсан цөлийн суут жанжин.',
    basicSkillMn:
      'Цөлийн Хос Цахилгаан: Нэг байнд 2 удаа хурдан цохиж ATK 140% хохирол өгнө.',
    ultimateSkillNameMn: 'Ярмукийн Сэтлэх Довтолгоо',
    ultimateSkillDescMn:
      'Дайсны хамгийн бага DEF-тэй бай болон түүний эгнээнд ATK 265% хохирол учруулж, бай унавал дахин 1 нэмэлт үйлдэл хийнэ.',
    passiveSkillMn:
      'Ялагдашгүй Илд: Тулааны эхний 3 ээлжинд ATK +20%, SPD +15%.',
    targetPatternMn: '1 Эгнээ (Row 3 нүд)',
    aiPromptMn:
      'Элсэн өнгөтэй нөмрөг, гялалзсан ган хуягтай, хоёр гартаа хурц сэлэм барьсан цөлийн жанжин.',
  },
  {
    index: 27,
    heroCode: 'HERO_027',
    rosterCategory: 'CORE_40',
    nameMn: 'Мамлюк Элит Морьт',
    nameEn: 'Mamluk Elite Cavalry',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'B',
    roleClassMn: 'Морьт Цэрэг',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'XIII–XV зуун',
    gridRowHintMn: '1-р эгнээ (Хүнд Морьт)',
    baseStats: { hp: 15200, atk: 1720, def: 1380, spd: 128, critPct: 20 },
    shortHistoryMn:
      'Бага наснаасаа зэвсгийн эрдэмд бэлтгэгдсэн Ойрх Дорнодын шилдэг хуягт морьт гварди.',
    basicSkillMn: 'Жадны Дайралт: Урд байнд ATK 120% хохирол өгнө.',
    ultimateSkillNameMn: 'Хүнд Морьтын Түрэлт',
    ultimateSkillDescMn: '1 баганын 2 байнд ATK 195% хохирол өгч өөрийн DEF +20% нэмнэ.',
    passiveSkillMn: 'Гинжин Хуяг: Гардан цохилтын хохирлыг 10% бууруулна.',
    targetPatternMn: 'Урд 2 нүд',
    aiPromptMn:
      'Гинжин хуяг, дугуй бамбай, жад барьсан цөлийн хүнд морьт цэрэг.',
  },
  {
    index: 28,
    heroCode: 'HERO_028',
    rosterCategory: 'CORE_40',
    nameMn: 'Янычар Буучин',
    nameEn: 'Ottoman Janissary',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'B',
    roleClassMn: 'Харваач',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: 'XIV–XVIII зуун',
    gridRowHintMn: '3-р эгнээ (Галт Буучин)',
    baseStats: { hp: 12600, atk: 1940, def: 980, spd: 125, critPct: 28 },
    shortHistoryMn:
      'Османы эзэнт гүрний байнгын элит явган цэрэг, галт цахиур бууг тулаанд анх системтэйгээр ашигласан корпус.',
    basicSkillMn: 'Цахиур Бууны Буудалт: Нэг байнд ATK 125% хуяг нэвтлэх хохирол өгнө.',
    ultimateSkillNameMn: 'Залп Буудалт',
    ultimateSkillDescMn: 'Урд эгнээний 3 байнд ATK 190% хохирол өгч DEF -20% бууруулна.',
    passiveSkillMn: 'Дарийн Утаа: Crit Damage +20%.',
    targetPatternMn: 'Урд эгнээ (3 нүд)',
    aiPromptMn:
      'Өндөр цагаан малгай, улаан дүрэмт хувцастай, урт цахиур буу барьсан Османы цэрэг.',
  },
  {
    index: 29,
    heroCode: 'HERO_029',
    rosterCategory: 'CORE_40',
    nameMn: 'Персийн Үхэшгүй Цэрэг',
    nameEn: 'Persian Immortal',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'C',
    roleClassMn: 'Жадчин',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ VI–IV зуун',
    gridRowHintMn: '1-р эгнээ (Тэргүүн Явган)',
    baseStats: { hp: 12400, atk: 1580, def: 1100, spd: 122, critPct: 16 },
    shortHistoryMn:
      'Ахеменидын Персийн хааны 10,000 хүнтэй элит гварди. Нэг цэрэг унахад оронд нь шууд шинэ цэрэг нөхөгддөг тул "Үхэшгүйчүүд" хэмээн нэрлэгджээ.',
    basicSkillMn: 'Алимт Жад: Нэг байнд ATK 115% хохирол өгнө.',
    ultimateSkillNameMn: 'Түмтийн Нөхөлт',
    ultimateSkillDescMn: 'Урд байнд ATK 180% хохирол өгч өөрийн HP-ийн 15%-ийг сэргээнэ.',
    passiveSkillMn: 'Үхэшгүй Эгнээ: Эдгэрэлт авах үр дүн +15%.',
    targetPatternMn: '1 Бай (Single Front)',
    aiPromptMn:
      'Алтан хээтэй нөмрөг, нүүрний хаалт, урт жад барьсан эртний Персийн цэрэг.',
  },
  {
    index: 30,
    heroCode: 'HERO_030',
    rosterCategory: 'CORE_40',
    nameMn: 'Цөлийн Тэмээт Туршуул',
    nameEn: 'Desert Camel Scout',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'D',
    roleClassMn: 'Тэмээт / Харваач',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'VII–XIII зуун',
    gridRowHintMn: '3-р эгнээ (Хөнгөн Туршуул)',
    baseStats: { hp: 9600, atk: 1390, def: 790, spd: 132, critPct: 18 },
    shortHistoryMn:
      'Элсэн цөлийн халуун, усгүй нөхцөлийг тэсвэрлэн алсын тагнуул болон жигүүрийн харвалт гүйцэтгэдэг тэмээт цэрэг.',
    basicSkillMn: 'Элсний Харвалт: Нэг байнд ATK 110% хохирол өгнө.',
    ultimateSkillNameMn: 'Мананцар Сум',
    ultimateSkillDescMn: 'Нэг байнд ATK 170% хохирол өгч Accuracy -15% бууруулна.',
    passiveSkillMn: 'Тэмээний Сүр: Морьт дайсны эсрэг авч буй хохирол -10%.',
    targetPatternMn: '1 Бай',
    aiPromptMn:
      'Элсэн шар нөмрөгтэй, тэмээ унаж нум сум барьсан хөнгөн туршуул.',
  },

  // ============================================================================
  // 4. ДОРНЫН ЖАНЖИД (ЗҮҮН АЗИ · ҮНДСЭН 10 ДҮР: #31 – #40)
  // ============================================================================
  {
    index: 31,
    heroCode: 'HERO_031',
    rosterCategory: 'CORE_40',
    nameMn: 'Ода Нобунага',
    nameEn: 'Oda Nobunaga',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'SS',
    roleClassMn: 'Харваач / Галт зэвсэг',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1534–1582',
    gridRowHintMn: '3-р эгнээ (Галт Зэвсгийн Их Даймё)',
    baseStats: { hp: 17400, atk: 2740, def: 1360, spd: 149, critPct: 40 },
    shortHistoryMn:
      'Сэнгокү эриний Японыг нэгтгэх эхлэлийг тавьсан "Зургаа дахь Тэнгэрийн Чөтгөр Хаан". Нагашиногийн тулаанд 3,000 галт буучны ээлжит галлалтыг ашиглан цэргийн хувьсгал хийсэн.',
    basicSkillMn:
      'Танэгашима Галт Сум: Нэг байг нэвт буудаж ATK 140% хохирол болон Burn тавина.',
    ultimateSkillNameMn: 'Нагашиногийн Гурван Эгнээ Галт Шуурга',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдийг галт бууны мөндрөөр шүршин ATK 265% хохирол учруулж, дайсны DEF -25% болон бүх байнд 2 ээлж Hellfire (шаталт) тавина.',
    passiveSkillMn:
      'Тэнга Фүбү (Зэвсгийн Хүчээр Дэлхийг Захирах): Дорнын Жанжид бүлгийн баатруудын Crit Rate +12%, Crit Damage +30%.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Хар ба нил ягаан өнгийн Самурайн хуяг, улаан нөмрөгтэй, гартаа галт туяа цацрах чүдэнзэн буу барьсан даймё, галт тэнгэр.',
  },
  {
    index: 32,
    heroCode: 'HERO_032',
    rosterCategory: 'CORE_40',
    nameMn: 'Цинь Ши Хуанди',
    nameEn: 'Qin Shi Huang',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'S',
    roleClassMn: 'Хүлэг / Жанжин',
    eraNameMn: 'Эртний/Сонгодог үе (Era 1–2)',
    historicalPeriod: 'МЭӨ 259–210',
    gridRowHintMn: '1–2-р эгнээ (Эзэн Хаан / Хамгаалагч)',
    baseStats: { hp: 20400, atk: 2290, def: 1790, spd: 129, critPct: 23 },
    shortHistoryMn:
      'Байлдаант долоон улсыг нэгтгэн Хятадын анхны нэгдсэн эзэнт гүрнийг байгуулж, Их Цагаан Хэрэм болон Терракота (шавар цэргийн арми)-г бүтээлгэсэн анхны Хуанди.',
    basicSkillMn:
      'Хаш Тамганы Зарлиг: Урд байнд ATK 125% хохирол өгч өөртөө Max HP 10% Shield үүсгэнэ.',
    ultimateSkillNameMn: 'Терракота Чулуун Армийн Босолт',
    ultimateSkillDescMn:
      'Дайсны 3×3 талбарт чулуун цэргүүдийг дуудан ATK 230% хохирол өгч, багийн бүх гишүүнд Max HP-ийн 22% Чулуун Хуяг (Shield) болон DEF +30% тогтооно.',
    passiveSkillMn:
      'Мөнхийн Хэрэм: Багийн гишүүд Shield-тэй байх үед Крит цохилтод өртөх магадлал -25%.',
    targetPatternMn: '3×3 Бүх нүд + Багийн Бамбай',
    aiPromptMn:
      'Хар ба алтан луутай эзэн хааны хувцас, сувдан унжлагатай титэмтэй, ард нь чулуун цэргүүд зогсох Хятадын анхны эзэн хаан.',
  },
  {
    index: 33,
    heroCode: 'HERO_033',
    rosterCategory: 'CORE_40',
    nameMn: 'Сүн Цзы',
    nameEn: 'Sun Tzu',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'A',
    roleClassMn: 'Эмч / Стратегич',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ 544–496',
    gridRowHintMn: '3-р эгнээ (Тэргүүн Стратегич)',
    baseStats: { hp: 14700, atk: 2210, def: 1360, spd: 151, critPct: 25 },
    shortHistoryMn:
      'Дэлхийн цэргийн шинжлэх ухааны хамгийн алдартай судар болох "Дайтах Урлаг" (The Art of War) номыг туурвисан У улсын их жанжин, философич.',
    basicSkillMn:
      'Хулсан Судрын Тооцоо: Дайсанд ATK 115% хохирол өгч түүний DEF-ийг 20% бууруулна.',
    ultimateSkillNameMn: 'Дайтах Урлаг · Тулаангүйгээр Ялах',
    ultimateSkillDescMn:
      'Багийн бүх гишүүний SPD +25%, ATK +25% нэмж +25 Rage олгохын зэрэгцээ дайсны бүх гишүүний ATK-ийг 20%-иар 2 ээлж бууруулна.',
    passiveSkillMn:
      'Өөрийгөө ба Дайснаа Таних: Тулаан эхлэхэд дайсны хамгийн өндөр Rage-тэй баатрын Rage-ийг 30-аар хасна.',
    targetPatternMn: 'Бүх Холбоотон + Бүх Дайсан',
    aiPromptMn:
      'Эртний Хятадын эрдэмтэн жанжны хувцастай, гартаа хулсан хуйлмал бичиг ба өдөн дэвүүр барьсан мэргэн стратегич.',
  },
  {
    index: 34,
    heroCode: 'HERO_034',
    rosterCategory: 'CORE_40',
    nameMn: 'Гуань Юй',
    nameEn: 'Guan Yu',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'A',
    roleClassMn: 'Жадчин / Илдчин',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: '160–220',
    gridRowHintMn: '1-р эгнээ (Тэргүүн Дайрагч)',
    baseStats: { hp: 18100, atk: 2490, def: 1470, spd: 137, critPct: 35 },
    shortHistoryMn:
      'Гурван улсын үеийн Шу Хань улсын "Таван Бар Жанжин"-ы тэргүүн, 82 жин хүнд "Хөх Лууны Саран Илд"-ийг эзэмшигч, үнэнч шударга ба эр зоригийн бурхан хэмээн өргөмжлөгдсөн баатар.',
    basicSkillMn:
      'Хөх Лууны Цавчилт: Урд байнд ATK 135% хүнд хохирол учруулна.',
    ultimateSkillNameMn: 'Таван Боомтыг Сэтлэгч Саран Илд',
    ultimateSkillDescMn:
      'Урд эгнээний 3 байнд ATK 260% асар хүчтэй Крит цохилт өгч, 50% से कम HP-тэй дайсанд +30% Execution хохирол учруулна.',
    passiveSkillMn:
      'Дайны Бурхны Сүр: Тулааны эхний цохилт нь заавал Крит (100% Crit) орно.',
    targetPatternMn: 'Урд эгнээ (3 нүд)',
    aiPromptMn:
      'Ногоон өнгийн хуяг, урт сахалтай, гартаа Хөх Лууны аварга саран илд барьсан сүрлэг баатар.',
  },
  {
    index: 35,
    heroCode: 'HERO_035',
    rosterCategory: 'CORE_40',
    nameMn: 'Хуа Мулан',
    nameEn: 'Hua Mulan',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'A',
    roleClassMn: 'Харваач / Илдчин',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'V зуун',
    gridRowHintMn: '2-р эгнээ (Уян Хатан Довтлогч)',
    baseStats: { hp: 15300, atk: 2410, def: 1250, spd: 153, critPct: 36 },
    shortHistoryMn:
      'Өндөр настай эцгийнхээ оронд эр цэргийн хувцас өмсөн 12 жилийн турш хилийн дайнд гавьяа байгуулсан Дорно дахины домогт дайчин бүсгүй.',
    basicSkillMn:
      'Сэлэм ба Сумны Хослол: Ойрын байг сэлмээр, холын байг сумаар харван 2 байнд тус бүр ATK 90% хохирол өгнө.',
    ultimateSkillNameMn: 'Цагаан Хэрмийн Галт Бүжиг',
    ultimateSkillDescMn:
      'Дайсны 1 баганын 3 нүдийг нэвт дайран ATK 255% хохирол өгч, өөрийн Dodge +30% болон Crit Rate +25% нэмнэ.',
    passiveSkillMn:
      'Хоёр Зэвсгийн Эрдэм: Урд эгнээнд зогсвол DEF +20%, арын эгнээнд зогсвол ATK +20% авна.',
    targetPatternMn: '1 Багана (Column 3 нүд)',
    aiPromptMn:
      'Улаан, мөнгөн хөө хуягтай, нуруундаа нум сум, гартаа хурц сэлэм барьсан дайчин бүсгүй, Цагаан хэрэм дээр.',
  },
  {
    index: 36,
    heroCode: 'HERO_036',
    rosterCategory: 'CORE_40',
    nameMn: 'Миямото Мусаши',
    nameEn: 'Miyamoto Musashi',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'A',
    roleClassMn: 'Илдчин',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1584–1645',
    gridRowHintMn: '1–2-р эгнээ (Ганц Байны Мастер)',
    baseStats: { hp: 14900, atk: 2620, def: 1180, spd: 156, critPct: 45 },
    shortHistoryMn:
      '61 удаагийн халз тулаанд нэг ч ялагдаагүй Японы "Сэлэмний Гэгээнтэн" (Кэнсэй), хос сэлэмний "Нитэн Ичи-рюү" урсгал болон "Таван цагирагийн судар"-ыг үндэслэгч.',
    basicSkillMn:
      'Катана ба Вакизаши: Нэг байг 2 удаа зүсэж нийт ATK 145% хохирол өгнө.',
    ultimateSkillNameMn: 'Нитен Ичи-рюү · Хоосон Чанарын Зүсэлт',
    ultimateSkillDescMn:
      'Дайсны нэг байнд ATK 340% үхлийн цохилт өгч, байны бамбай болон хамгаалалтын 40%-ийг үл тооцно.',
    passiveSkillMn:
      'Халз Тулааны Төвлөрөл: Ганц бай руу чиглэсэн довтолгооны хохирол +25%, Bullseye (бултагдахгүй).',
    targetPatternMn: '1 Бай (Single Duelist)',
    aiPromptMn:
      'Энгийн кимоно ба хөнгөн хуягтай, хоёр гартаа урт богино хос Катана сэлэм барьсан сэлэмний мастер.',
  },
  {
    index: 37,
    heroCode: 'HERO_037',
    rosterCategory: 'CORE_40',
    nameMn: 'Жугэ Лян',
    nameEn: 'Zhuge Liang',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'A',
    roleClassMn: 'Эмч / Стратегич',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: '181–234',
    gridRowHintMn: '3-р эгнээ (Тэнгэрийн Стратегич)',
    baseStats: { hp: 14400, atk: 2350, def: 1280, spd: 148, critPct: 28 },
    shortHistoryMn:
      'Гурван улсын үеийн Шу Хань улсын тэргүүн сайд, "Хэвтээ Луу" (Волун) хэмээн алдаршсан, Улаан хадны тулаанд зүүн өмнийн салхийг ашиглан ялалт авчирсан суут стратегич.',
    basicSkillMn:
      'Зүүн Салхины Сэвэлзээ: Нэг байнд ATK 120% хохирол өгч багийн 1 гишүүнд +15 Rage өгнө.',
    ultimateSkillNameMn: 'Найман Жагсаалын Аянгат Манан',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдэнд аянга буулган ATK 220% хохирол өгч, 35% магадлалаар дайсныг 1 ээлж Silence (Ultimate чадвар хаах) болгоно.',
    passiveSkillMn:
      'Хоосон Хотын Мэх: Жугэ Лян руу чиглэсэн эхний Ultimate цохилтын хохирлыг 50% бууруулна.',
    targetPatternMn: '3×3 Бүх нүд (Control AoE)',
    aiPromptMn:
      'Цагаан өдөн дэвүүр барьсан, тэнгэрээс аянга ба манан дуудаж буй эртний Хятадын суут зөвлөх.',
  },
  {
    index: 38,
    heroCode: 'HERO_038',
    rosterCategory: 'CORE_40',
    nameMn: 'Самурай Элит Дайчин',
    nameEn: 'Samurai Elite Warrior',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'B',
    roleClassMn: 'Илдчин',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: 'XII–XVI зуун',
    gridRowHintMn: '1–2-р эгнээ (Илдчин)',
    baseStats: { hp: 14200, atk: 1860, def: 1240, spd: 135, critPct: 30 },
    shortHistoryMn:
      'Бушидо буюу дайчны ёс зүйг баримтлан О-ёрой хуяг ба Катана сэлмээр зэвсэглэсэн феодалын Японы мэргэжлийн дайчин.',
    basicSkillMn: 'Иайдо Сугалалт: Нэг байнд ATK 125% хурц цохилт өгнө.',
    ultimateSkillNameMn: 'Сакурагийн Ирмэг',
    ultimateSkillDescMn: 'Урд байнд ATK 210% хохирол өгч Bleed (цус алдалт) үүсгэнэ.',
    passiveSkillMn: 'Бушидо Сэтгэл: HP 50%-иас бага үед Crit Rate +20%.',
    targetPatternMn: '1 Бай',
    aiPromptMn:
      'Эвэртэй дуулга, ялтсан хуяг өмсөж Катана сэлэм сугалсан Японы дайчин.',
  },
  {
    index: 39,
    heroCode: 'HERO_039',
    rosterCategory: 'CORE_40',
    nameMn: 'Мин Гүрний Харваач',
    nameEn: 'Ming Dynasty Archer',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'C',
    roleClassMn: 'Харваач',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: 'XIV–XVII зуун',
    gridRowHintMn: '3-р эгнээ (Хэрмийн Харваач)',
    baseStats: { hp: 10800, atk: 1640, def: 860, spd: 128, critPct: 22 },
    shortHistoryMn:
      'Цагаан хэрмийн цамхаг болон хотын бэхлэлтийг хамгаалагч хүнд нум ба хуλсан сумт харваач.',
    basicSkillMn: 'Хэрмийн Сум: Нэг байнд ATK 115% хохирол өгнө.',
    ultimateSkillNameMn: 'Галт Сумны Эгнээ',
    ultimateSkillDescMn: 'Арын эгнээний 3 байнд ATK 165% хохирол өгнө.',
    passiveSkillMn: 'Өндөрлөгийн Давуу: 3-р эгнээнд байхад ATK +10%.',
    targetPatternMn: 'Хойд эгнээ (3 нүд)',
    aiPromptMn:
      'Төмөр дуулга, хөх хуягтай, урт нум сум барьсан хэрмийн хамгаалагч цэрэг.',
  },
  {
    index: 40,
    heroCode: 'HERO_040',
    rosterCategory: 'CORE_40',
    nameMn: 'Ашигарү Явган Цэрэг',
    nameEn: 'Ashigaru Footman',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'D',
    roleClassMn: 'Жадчин',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: 'XV–XVI зуун',
    gridRowHintMn: '1-р эгнээ (Явган Жадчин)',
    baseStats: { hp: 9800, atk: 1360, def: 840, spd: 120, critPct: 15 },
    shortHistoryMn:
      'Жингаса конус малгай болон урт Яри жадаар зэвсэглэж морьт цэргийн дайралтыг тогтоон барьдаг Сэнгокү үеийн явган цэрэг.',
    basicSkillMn: 'Яри Жадны Хатгалт: Нэг байнд ATK 110% хохирол өгнө.',
    ultimateSkillNameMn: 'Жадан Хана',
    ultimateSkillDescMn: 'Урд байнд ATK 170% хохирол өгч өөрийн DEF +15% нэмнэ.',
    passiveSkillMn: 'Урт Жад: Морьт дайсны эсрэг +15% хохирол өгнө.',
    targetPatternMn: '1 Бай',
    aiPromptMn:
      'Конус хэлбэрийн төмөр малгай, урт хулсан жад барьсан энгийн явган цэрэг.',
  },

  // ============================================================================
  // НЭМЭЛТ БОЛОМЖИТ ТҮҮХЭН ДҮРҮҮД (EXPANSION POOL: #41 – #60 · ФРАКЦ БҮРД +5 ДҮР)
  // ============================================================================
  {
    index: 41,
    heroCode: 'EXP_041',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Модун Шаньюй',
    nameEn: 'Modu Chanyu',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'SS',
    roleClassMn: 'Жанжин / Морьт Харваач',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ 234–174',
    gridRowHintMn: '2–3-р эгнээ (Дуут Сумны Эзэн)',
    baseStats: { hp: 18100, atk: 2660, def: 1410, spd: 150, critPct: 36 },
    shortHistoryMn:
      'Төв Азийн анхны төрт улс Хүннү гүрнийг хүчирхэгжүүлж, "Дуут сум"-аар төмөр мэт сахилга баттай түмтийн тогтолцоог бий болгосон их Шаньюй.',
    basicSkillMn:
      'Дуут Сумны Тэмдэг: Нэг байнд ATK 130% хохирол өгч "Бай" (Target Mark) тавина.',
    ultimateSkillNameMn: 'Байдэн Уулын Түмэн Нум',
    ultimateSkillDescMn:
      'Дайсны 3×3 талбарт дуут сум харван ATK 255% хохирол өгч, багийн бүх харваачдыг тэмдэглэсэн бай руу зэрэг туслах харвалт (Assist Attack) хийлгэнэ.',
    passiveSkillMn: 'Газар Бол Улсын Үндэс: Тал Нутгийн баатруудын ATK ба DEF +15%.',
    targetPatternMn: '3×3 Бүх нүд + Assist Focus',
    aiPromptMn:
      'Хүннүгийн алтан шонхор титэм, хүрэл ялтсан хуягтай, гартаа исгэрэх Дуут сумтай хүчирхэг эвэр нум татсан Модун Шаньюй, цаст уулс.',
  },
  {
    index: 42,
    heroCode: 'EXP_042',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Томирис Хатан',
    nameEn: 'Queen Tomyris',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'S',
    roleClassMn: 'Илдчин / Морьт',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ VI зуун',
    gridRowHintMn: '1-р эгнээ (Скифийн Дайчин Хатан)',
    baseStats: { hp: 17600, atk: 2490, def: 1430, spd: 148, critPct: 34 },
    shortHistoryMn:
      'Төв Азийн нүүдэлчин Массагет (Скиф) аймгийн хатан хаан. Персийн эзэн хаан Их Кирийн түрэмгийллийг бут цохин эх нутгийнхаа эрх чөлөөг хамгаалсан домогт хатан.',
    basicSkillMn: 'Акинак Сэлэмний Цохилт: Нэг байнд ATK 135% хохирол ба Bleed тавина.',
    ultimateSkillNameMn: 'Скифийн Алтан Өшөө',
    ultimateSkillDescMn:
      'Дайсны урд эгнээнд ATK 250% хохирол өгч, цус алдаж буй (Bleed) дайснаас HP соron өөрийгөө эдгээнэ.',
    passiveSkillMn: 'Эрх Чөлөөний Хатан: Дайсны Жанжин (Warlord) ангиллын эсрэг +30% хохирол.',
    targetPatternMn: 'Урд эгнээ (3 нүд)',
    aiPromptMn:
      'Скифийн алтан буганы хээтэй хуяг, титэм өмссөн, гартаа хүрэл сүх ба илд барьсан дайчин хатан Томирис, тал нутгийн нар жаргах туяа.',
  },
  {
    index: 43,
    heroCode: 'EXP_043',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Зэлмэ',
    nameEn: 'Jelme',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'A',
    roleClassMn: 'Илдчин / Туршуул',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1160–1207',
    gridRowHintMn: '2-р эгнээ (Хурдан Дайрагч)',
    baseStats: { hp: 15100, atk: 2420, def: 1220, spd: 155, critPct: 37 },
    shortHistoryMn:
      'Чингис хааны "Дөрвөн нохой"-н нэг, Сүбээдэй баатрын ах. Хааны амь насыг шархдахад нь дайсны хүрээнээс тараг авчран аварсан есөн өрлөгийн нэг.',
    basicSkillMn: 'Шөнийн Нэвтрэлт: Арын эгнээний 1 байнд ATK 130% хохирол өгнө.',
    ultimateSkillNameMn: 'Дайсны Хүрээг Сэтлэгч',
    ultimateSkillDescMn:
      'Дайсны хамгийн бага HP-тэй 2 байнд ATK 240% хохирол өгч, багийн хамгийн их шархадсан гишүүнийг 20% эдгээнэ.',
    passiveSkillMn: 'Үнэнч Сахиул: Хамтрагчийн HP 40%-иас буурахад Зэлмэгийн SPD +25% болно.',
    targetPatternMn: 'Арын 2 бай',
    aiPromptMn:
      'Хөнгөн хар савхин ба төмөр ялтсан хуягтай, хоёр гартаа махир сэлэм барьсан хурдан шаламгай монгол жанжин.',
  },
  {
    index: 44,
    heroCode: 'EXP_044',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Бат Хаан',
    nameEn: 'Batu Khan',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'S',
    roleClassMn: 'Жанжин / Морьт',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1207–1255',
    gridRowHintMn: '1–2-р эгнээ (Алтан Ордны Хаан)',
    baseStats: { hp: 18500, atk: 2470, def: 1510, spd: 142, critPct: 28 },
    shortHistoryMn:
      'Зүчи хааны хүү, Баруун зүгийн аян дайныг удирдан Ижил мөрнөөс Төв Европ хүртэлх Алтан Ордны Улсыг (Улус Жочи) үндэслэн байгуулсан Сайн хаан.',
    basicSkillMn: 'Алтан Ордны Ташуур: Урд байнд ATK 130% хохирол өгнө.',
    ultimateSkillNameMn: 'Ижил Мөрний Их Давалгаа',
    ultimateSkillDescMn:
      'Дайсны бүх урд ба дунд эгнээнд ATK 235% хохирол учруулж, багийн Морьт цэргүүдийн ATK +20%, DEF +20% нэмнэ.',
    passiveSkillMn: 'Сайн Хааны Хишиг: Ээлж эхлэхэд багийнханд +10 Rage тараана.',
    targetPatternMn: 'Урд 2 эгнээ (6 нүд)',
    aiPromptMn:
      'Алтан Ордны тансаг алтан хөө хуяг, булган малгайтай, гартаа очирвааньтай алтан очир барьсан сүрлэг хаан.',
  },
  {
    index: 45,
    heroCode: 'EXP_045',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Хишигтэн Хүнд Морьт',
    nameEn: 'Kheshig Imperial Guard',
    factionCode: 'STEPPE_LORDS',
    factionNameMn: '1. Тал Нутгийн Эзэд',
    rarity: 'B',
    roleClassMn: 'Хүлэг / Морьт',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'XIII зуун',
    gridRowHintMn: '1-р эгнээ (Хааны Торгон Цэрэг)',
    baseStats: { hp: 16200, atk: 1790, def: 1460, spd: 130, critPct: 20 },
    shortHistoryMn:
      'Их хааны ордонг өдөр шөнөгүй хамгаалдаг Хорчин, Торгууд, Хэвтүүлээс бүрдсэн 10,000 хүнтэй элит Хишигтэн гварди.',
    basicSkillMn: 'Гвардийн Жад: Нэг байнд ATK 120% хохирол өгнө.',
    ultimateSkillNameMn: 'Алтан Ордны Хаалт',
    ultimateSkillDescMn: 'Өөртөө болон ард зогсоо баатарт DEF +30% Shield үүсгэнэ.',
    passiveSkillMn: 'Торгон Цэрэг: Жанжин ангиллын баатрын хажууд DEF +15%.',
    targetPatternMn: 'Өөрөө + Холбоотон',
    aiPromptMn:
      'Бүрэн төмөр ба алтан ялтсан хуягтай хүнд морь унасан Чингис хааны Хишигтэн торгон цэрэг.',
  },
  {
    index: 46,
    heroCode: 'EXP_046',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Спартак',
    nameEn: 'Spartacus',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'S',
    roleClassMn: 'Илдчин / Хүлэг',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ 103–71',
    gridRowHintMn: '1-р эгнээ (Эрх Чөлөөний Гладиатор)',
    baseStats: { hp: 18400, atk: 2560, def: 1410, spd: 146, critPct: 36 },
    shortHistoryMn:
      'Капуагийн гладиаторын сургуулиас бослого гарган Ромын олон легионыг бут цохисон эрх чөлөөний тэмцлийн домогт удирдагч.',
    basicSkillMn: 'Гинж Таслагч: Урд байнд ATK 135% хохирол өгч өөрийн Debuff-ийг тайлна.',
    ultimateSkillNameMn: 'Гладиаторын Бослого',
    ultimateSkillDescMn:
      'Хэлхээ 3 байнд ATK 260% хохирол өгч, Спартакийн алдсан HP-ийн хувь тутамд хохирол +1% нэмэгдэнэ.',
    passiveSkillMn: 'Эвдэршгүй Зориг: Хяналтын (Stun/Freeze) нөлөөг 50% эсэргүүцнэ.',
    targetPatternMn: 'Урд эгнээ (3 нүд)',
    aiPromptMn:
      'Тасарсан төмөр гинж бугуйндаа зүүсэн, гладиаторын хүрэл мөрөвч ба хос илд барьсан булчинлаг дайчин, Колизейн талбар.',
  },
  {
    index: 47,
    heroCode: 'EXP_047',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Рамзес II',
    nameEn: 'Ramesses II the Great',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'SS',
    roleClassMn: 'Харваач / Тэрэгт Цэрэг',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ 1303–1213',
    gridRowHintMn: '2–3-р эгнээ (Нарны Фараон)',
    baseStats: { hp: 18000, atk: 2650, def: 1450, spd: 149, critPct: 33 },
    shortHistoryMn:
      'Кадешийн алдарт морин тэрэгний тулааныг удирдаж, Абу-Симбелийн сүмийг босгосон Эртний Египетийн хамгийн хүчирхэг Их Фараон.',
    basicSkillMn: 'Ра Бурхны Сум: Нэг баганыг нэвт харван ATK 135% нарны галт хохирол өгнө.',
    ultimateSkillNameMn: 'Кадешийн Алтан Тэрэгний Давшилт',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдийг алтан морин тэргээр дайран ATK 255% хохирол өгч Blind (оновч -30%) тавина.',
    passiveSkillMn: 'Нарны Хүү: Ээлж эхлэх бүрд өөрийн болон эргэн тойрны холбоотны ATK +10% өснө.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Египетийн Хэпреш хөх-алтан титэмтэй, хоёр цагаан хүлэг хөллөсөн алтан дайны тэргэн дээрээс гэрэлтэх нум татаж буй Рамзес фараон.',
  },
  {
    index: 48,
    heroCode: 'EXP_048',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Сципион Африканус',
    nameEn: 'Scipio Africanus',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'S',
    roleClassMn: 'Жанжин / Тактикч',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: 'МЭӨ 236–183',
    gridRowHintMn: '2-р эгнээ (Легионы Тактикч)',
    baseStats: { hp: 17500, atk: 2410, def: 1550, spd: 143, critPct: 28 },
    shortHistoryMn:
      'Замагийн тулаанд Ганнибал Баркагийн дайны заануудын эсрэг цоорхой эгнээний тактик зохион ялалт байгуулсан Ромын суут жанжин.',
    basicSkillMn: 'Манипулын Команд: Нэг байнд ATK 125% хохирол өгч холбоотны DEF +15% нэмнэ.',
    ultimateSkillNameMn: 'Замагийн Тактикийн Эгнээ',
    ultimateSkillDescMn:
      'Дайсны бүх баатрын DEF-ийг 30% бууруулж, өөрийн багийн AoE хохирлын эсэргүүцлийг +35% нэмнэ.',
    passiveSkillMn: 'Төгс Хариу: Дайсан AoE чадвар ашиглахад багийн бүх гишүүн +15 Rage авна.',
    targetPatternMn: 'Бүх Дайсан + Багийн Хамгаалалт',
    aiPromptMn:
      'Ромын мөнгөлөг ба алтан хуяг, улаан нөмрөгтэй, гартаа тактикийн хуйлмал барьсан залуу жанжин Сципион.',
  },
  {
    index: 49,
    heroCode: 'EXP_049',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Рагнар Лодброк',
    nameEn: 'Ragnar Lothbrok',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'A',
    roleClassMn: 'Илдчин / Сүхчин',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'IX зуун',
    gridRowHintMn: '1-р эгнээ (Викинг Довтлогч)',
    baseStats: { hp: 16800, atk: 2470, def: 1290, spd: 144, critPct: 37 },
    shortHistoryMn:
      'Скандинавын урт хөлгүүдээр Англи болон Франкийн эзэнт гүрэн рүү довтолсон домогт Викинг хаан, дайчин.',
    basicSkillMn: 'Умард Сүхний Цавчилт: Нэг байнд ATK 135% хохирол өгнө.',
    ultimateSkillNameMn: 'Валхаллагийн Шуурга',
    ultimateSkillDescMn:
      'Урд эгнээний 3 байнд ATK 245% хохирол өгч өөрийн Lifesteal +25% нэмнэ.',
    passiveSkillMn: 'Берсерк Цус: HP багасах тусам SPD ба ATK өснө.',
    targetPatternMn: 'Урд эгнээ (3 нүд)',
    aiPromptMn:
      'Үслэг нөмрөг, руни бичигтэй төмөр сүх ба дугуй модон бамбай барьсан сүрлэг Викинг удирдагч, далайн шуурга.',
  },
  {
    index: 50,
    heroCode: 'EXP_050',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Тевтоны Хүлэг Баатар',
    nameEn: 'Teutonic Knight',
    factionCode: 'WESTERN_CONQUERORS',
    factionNameMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    rarity: 'B',
    roleClassMn: 'Хүлэг / Танк',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'XIII–XV зуун',
    gridRowHintMn: '1-р эгнээ (Хүнд Хуягт)',
    baseStats: { hp: 16900, atk: 1520, def: 1580, spd: 112, critPct: 14 },
    shortHistoryMn:
      'Бүтэн ган хуяг болон хар загалмайт цагаан нөмрөг өмссөн дундад зууны хүнд рыцарийн орден.',
    basicSkillMn: 'Хүнд Илд: Нэг байнд ATK 115% хохирол өгнө.',
    ultimateSkillNameMn: 'Төмөр Хана',
    ultimateSkillDescMn: 'Өөрийн DEF +45%-иар 2 ээлж нэмж Taunt тавина.',
    passiveSkillMn: 'Бүтэн Ган Хуяг: Физик хохирол -12%.',
    targetPatternMn: 'Өөрөө (Self Tank)',
    aiPromptMn:
      'Эвэртэй төмөр дуулга, хар загалмайтай цагаан нөмрөг, хүнд ган хуягтай Тевтоны рыцарь.',
  },
  {
    index: 51,
    heroCode: 'EXP_051',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Их Кир Хаан',
    nameEn: 'Cyrus the Great',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'SS',
    roleClassMn: 'Жанжин / Хүлэг',
    eraNameMn: 'Эртний үе (Era 1)',
    historicalPeriod: 'МЭӨ 600–530',
    gridRowHintMn: '2-р эгнээ (Хаадын Хаан)',
    baseStats: { hp: 18900, atk: 2590, def: 1560, spd: 145, critPct: 30 },
    shortHistoryMn:
      'Ахеменидын Персийн эзэнт гүрнийг үндэслэгч, Вавилоныг эзлэн "Кирийн бортого" буюу хүний эрх, шашин шүтлэгийн эрх чөлөөний анхны тунхаг бичгийг үлдээсэн Хаадын Хаан.',
    basicSkillMn: 'Алтан Шонхрын Ташуур: Урд байнд ATK 130% хохирол өгч багийнханд +10 Rage өгнө.',
    ultimateSkillNameMn: 'Дөрвөн Зүгийн Хаадын Хаан',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдэнд ATK 245% хохирол өгч, багийн бүх гишүүдийн ATK +25%, DEF +25%-иар 2 ээлж нэмнэ.',
    passiveSkillMn: 'Кирийн Тунхаг: Тулаан эхлэхэд багийн бүх гишүүн 1 ээлж Debuff Immunity авна.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Эртний Персийн алтан титэм, далавчит шонхрын сүлдтэй хуяг өмссөн сүрлэг Их Кир хаан, Вавилоны Иштар хаалганы өмнө.',
  },
  {
    index: 52,
    heroCode: 'EXP_052',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Мехмед II Байлдан Дагуулагч',
    nameEn: 'Mehmed II the Conqueror',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'S',
    roleClassMn: 'Харваач / Их буу',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1432–1481',
    gridRowHintMn: '3-р эгнээ (Хэрэм Эвдлэгч)',
    baseStats: { hp: 15900, atk: 2610, def: 1310, spd: 142, critPct: 36 },
    shortHistoryMn:
      '21 насандаа аварга "Базилика" их буу болон хуурай газраар хөлөг онгоц зөөх тактик ашиглан Константинополь хотыг эзэлсэн Османы Султан.',
    basicSkillMn: 'Дарданеллын Буудалт: Нэг байнд ATK 135% Shield нэвтлэх цохилт өгнө.',
    ultimateSkillNameMn: 'Базилика Аварга Их Бууны Цохилт',
    ultimateSkillDescMn:
      'Дайсны урд болон дунд эгнээнд ATK 255% тэсрэлтийн хохирол өгч, дайсны DEF-ийг 35% бууруулна.',
    passiveSkillMn: 'Хэрэм Сэтлэгч: Танк/Хүлэг ангиллын дайсны эсрэг +30% нэмэлт хохирол.',
    targetPatternMn: 'Урд 2 эгнээ (6 нүд)',
    aiPromptMn:
      'Улаан хилэн кафтан, өндөр цагаан чалматай залуу Султан Мехмед, ард нь аварга хүрэл их буу ба эртний цайзын хана.',
  },
  {
    index: 53,
    heroCode: 'EXP_053',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Зенобия Хатан',
    nameEn: 'Queen Zenobia',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'A',
    roleClassMn: 'Морьт / Стратегич',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: '240–274',
    gridRowHintMn: '2-р эгнээ (Пальмирын Хатан)',
    baseStats: { hp: 15600, atk: 2340, def: 1350, spd: 146, critPct: 29 },
    shortHistoryMn:
      'Сирийн Пальмирын эзэнт гүрнийг удирдан Египет, Бага Азийг нэгтгэж Ромын эзэнт гүрний эсрэг зогссон цөлийн дайчин хатан.',
    basicSkillMn: 'Пальмирын Жад: Нэг байнд ATK 125% хохирол өгнө.',
    ultimateSkillNameMn: 'Цөлийн Сувдны Гялбаа',
    ultimateSkillDescMn:
      'Дайсны 1 эгнээнд ATK 230% хохирол өгч, багийнханд SPD +20% ба Shield олгоно.',
    passiveSkillMn: 'Цөлийн Хатан: Цөлийн бүлгийн эмэгтэй баатруудын ATK +20%.',
    targetPatternMn: '1 Эгнээ (3 нүд)',
    aiPromptMn:
      'Алтан хуяг, сувдан титэмтэй Пальмирын дайчин хатан Зенобия, эртний баганат хотын өмнө.',
  },
  {
    index: 54,
    heroCode: 'EXP_054',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Бабур Хаан',
    nameEn: 'Babur',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'A',
    roleClassMn: 'Жанжин / Их буу',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1483–1530',
    gridRowHintMn: '2–3-р эгнээ (Моголын Үндэслэгч)',
    baseStats: { hp: 16100, atk: 2410, def: 1320, spd: 141, critPct: 32 },
    shortHistoryMn:
      'Чингис хаан болон Доголон Төмөрийн удмын хунтайж, Панипатын тулаанд морьт харваач болон их бууг хослуулан Энэтхэгт Их Моголын эзэнт гүрнийг байгуулсан хаан.',
    basicSkillMn: 'Панипатын Буудалт: Нэг байнд ATK 130% хохирол өгнө.',
    ultimateSkillNameMn: 'Тулгума Бүслэлт ба Артиллер',
    ultimateSkillDescMn:
      'Дайсны + хэлбэрийн 5 нүдэнд ATK 240% хохирол өгч SPD -20% бууруулна.',
    passiveSkillMn: 'Бар Удам: Тал Нутаг болон Цөлийн бүлгийн хоёр бонусыг зэрэг авна.',
    targetPatternMn: 'Нэмэх 5 нүд (+ Cross)',
    aiPromptMn:
      'Их Моголын эрдэнийн чулуун шигтгээтэй алтан хуяг, сэлэм барьсан Бабур хаан, Энэтхэгийн ордны өмнө.',
  },
  {
    index: 55,
    heroCode: 'EXP_055',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Хорезмын Хүнд Морьт',
    nameEn: 'Khwarazmian Lancer',
    factionCode: 'DESERT_LIONS',
    factionNameMn: '3. Цөлийн Арслангууд',
    rarity: 'C',
    roleClassMn: 'Морьт Цэрэг',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: 'XII–XIII зуун',
    gridRowHintMn: '1-р эгнээ (Морьт Жадчин)',
    baseStats: { hp: 12300, atk: 1610, def: 1090, spd: 124, critPct: 18 },
    shortHistoryMn:
      'Төв Азийн Хорезмын эзэнт гүрний хуягт морьт жадчин.',
    basicSkillMn: 'Хүнд Жад: Нэг байнд ATK 115% хохирол өгнө.',
    ultimateSkillNameMn: 'Цөлийн Дайралт',
    ultimateSkillDescMn: 'Урд байнд ATK 185% хохирол өгнө.',
    passiveSkillMn: 'Mорьт Хуяг: DEF +10%.',
    targetPatternMn: '1 Бай',
    aiPromptMn: 'Төв Азийн ялтсан хуяг, урт жадтай морьт цэрэг.',
  },
  {
    index: 56,
    heroCode: 'EXP_056',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'И Сүн Шин',
    nameEn: 'Admiral Yi Sun-sin',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'SS',
    roleClassMn: 'Жанжин / Харваач',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1545–1598',
    gridRowHintMn: '2–3-р эгнээ (Яст Мэлхий Онгоцны Адмирал)',
    baseStats: { hp: 18800, atk: 2630, def: 1590, spd: 146, critPct: 33 },
    shortHistoryMn:
      'Солонгосын Жосон улсын домогт адмирал. Хуягт "Яст мэлхий онгоц" (Кобүксон) бүтээж, 23 удаагийн тэнгисийн тулаанд нэг ч хөлөг онгоцоо алдалгүй ялалт байгуулсан суут жанжин.',
    basicSkillMn: 'Тэнгисийн Галт Сум: Нэг баганад ATK 135% галт хохирол өгнө.',
    ultimateSkillNameMn: 'Мёнряны Хоолой · Яст Мэлхий Хөлгийн Их Буу',
    ultimateSkillDescMn:
      'Дайсны 3×3 бүх нүдэнд лууны амнаас гал тургин ATK 255% хохирол өгч, багийн бүх гишүүнд DEF +30% ба 15% HP Shield олгоно.',
    passiveSkillMn:
      'Миний Үхлийг Дайсанд Бүү Мэдэгд: И Сүн Шин унах үед багийн бүх гишүүний HP 25% сэргэж ATK +30% нэмэгдэнэ.',
    targetPatternMn: '3×3 Бүх нүд (All AoE)',
    aiPromptMn:
      'Солонгосын Жосон гүрний улаан ба алтан хуягтай адмирал И Сүн Шин, ард нь лууны толгойтой төмөр хуягт Яст мэлхий хөлөг онгоц гал тургиж буй далай.',
  },
  {
    index: 57,
    heroCode: 'EXP_057',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Томоэ Гозэн',
    nameEn: 'Tomoe Gozen',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'A',
    roleClassMn: 'Жадчин / Илдчин',
    eraNameMn: 'Дундад зуун (Era 3)',
    historicalPeriod: '1157–1247',
    gridRowHintMn: '1–2-р эгнээ (Нагината Жанжин)',
    baseStats: { hp: 15500, atk: 2490, def: 1220, spd: 152, critPct: 41 },
    shortHistoryMn:
      'Гэмпэйгийн дайны үед "Мянган дайчинтай тэнцэх" хэмээн Хэйкэ Моногатари сударт тэмдэглэгдсэн Японы хамгийн алдартай Онна-мүша (эмэгтэй самурай жанжин).',
    basicSkillMn: 'Цахилгаан Нагината: Нэг байнд ATK 135% Крит цохилт өгнө.',
    ultimateSkillNameMn: 'Авазугийн Цуст Эргүүлэг',
    ultimateSkillDescMn:
      '1 баганын 3 нүдийг сэтлэн ATK 275% хохирол учруулж 2 ээлж Bleed тавина.',
    passiveSkillMn: 'Мянгатай Тэнцэгч: Crit Damage +25%.',
    targetPatternMn: '1 Багана (3 нүд)',
    aiPromptMn:
      'Улаан ба хар лакдсан Самурай хуягтай, гартаа урт Нагината сэлэмт жад барьсан үзэсгэлэнт дайчин бүсгүй Томоэ Гозэн.',
  },
  {
    index: 58,
    heroCode: 'EXP_058',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Токугава Иэясу',
    nameEn: 'Tokugawa Ieyasu',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'S',
    roleClassMn: 'Хүлэг / Стратегич',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: '1543–1616',
    gridRowHintMn: '1–2-р эгнээ (Их Шогун)',
    baseStats: { hp: 19900, atk: 2240, def: 1750, spd: 134, critPct: 24 },
    shortHistoryMn:
      'Сэкигахарагийн шийдвэрлэх тулаанд ялалт байгуулан Японыг эцэслэн нэгтгэж, 260 гаруй жил тогтносон Эдогийн (Токугава) Шогунт улсыг байгуулсан тэвчээрт жанжин.',
    basicSkillMn: 'Алтан Дэвүүрийн Дохио: Урд байнд ATK 120% хохирол өгч өөрийгөө 10% эдгээнэ.',
    ultimateSkillNameMn: 'Сэкигахарагийн Тэвчээрт Ялалт',
    ultimateSkillDescMn:
      'Багийн бүх гишүүний DEF +35%, Crit Resistance +30% нэмж, 3-р ээлжээс хойш багийн бүх гишүүний ATK +35% өснө.',
    passiveSkillMn: 'Урт Насны Стратеги: Тулааны ээлж өнгөрөх тусам Иэясугийн DEF ба ATK +5% нэмэгдэнэ.',
    targetPatternMn: 'Бүх Холбоотон (Scaling Buff)',
    aiPromptMn:
      'Алтан нарны сүлдтэй хар Самурайн хүнд хуяг өмссөн Токугава Иэясу шогун, Эдо цайзын өмнө.',
  },
  {
    index: 59,
    heroCode: 'EXP_059',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Люй Бу',
    nameEn: 'Lu Bu',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'S',
    roleClassMn: 'Жадчин / Морьт',
    eraNameMn: 'Сонгодог үе (Era 2)',
    historicalPeriod: '160–199',
    gridRowHintMn: '1-р эгнээ (Догшин Байлдагч)',
    baseStats: { hp: 17800, atk: 2710, def: 1290, spd: 154, critPct: 42 },
    shortHistoryMn:
      '"Хүмүүсийн дунд Люй Бу, хүлгийн дунд Улаан Туулай" хэмээн алдаршсан Гурван улсын үеийн хамгийн хүчирхэг халз тулаанч жанжин.',
    basicSkillMn: 'Тэнгэр Сэтлэгч Жад: Урд эгнээнд ATK 140% хохирол өгнө.',
    ultimateSkillNameMn: 'Улаан Туулай Хүлгийн Догшин Дайралт',
    ultimateSkillDescMn:
      'Дайсны + хэлбэрийн 5 нүдэнд ATK 280% асар өндөр хохирол учруулж өөрийн HP-г 25% сэргээнэ.',
    passiveSkillMn: 'Хосгүй Хүч: Ганцаараа урд эгнээнд зогсвол ATK +30%.',
    targetPatternMn: 'Нэмэх 5 нүд (+ Cross)',
    aiPromptMn:
      'Толгойдоо хоёр урт гургуулын өдтэй алтан титэмтэй, гартаа саран сүхэт жад барьж гал улаан хүлэг унасан догшин жанжин Люй Бу.',
  },
  {
    index: 60,
    heroCode: 'EXP_060',
    rosterCategory: 'EXPANSION_POOL',
    nameMn: 'Шиноби Сүүдэр Туршуул',
    nameEn: 'Shinobi Shadow Scout',
    factionCode: 'EASTERN_GENERALS',
    factionNameMn: '4. Дорнын Жанжид',
    rarity: 'C',
    roleClassMn: 'Харваач / Туршуул',
    eraNameMn: 'Эзэнт гүрний үе (Era 4)',
    historicalPeriod: 'XV–XVII зуун',
    gridRowHintMn: '3-р эгнээ (Хурдан Туршуул)',
    baseStats: { hp: 10100, atk: 1710, def: 790, spd: 149, critPct: 30 },
    shortHistoryMn:
      'Ига болон Кога мужийн тагнуул, шөнийн дайралтын мэргэжилтэн нинжа дайчин.',
    basicSkillMn: 'Шүрикэн Шидэлт: Арын байнд ATK 115% хохирол өгнө.',
    ultimateSkillNameMn: 'Утаан Хөшиг ба Хорт Хутга',
    ultimateSkillDescMn: 'Дайсны арын 1 байнд ATK 200% хохирол өгч Poison тавина.',
    passiveSkillMn: 'Сүүдэр Алхаа: Эхний ээлжинд Dodge +25%.',
    targetPatternMn: 'Арын 1 бай',
    aiPromptMn:
      'Хар ба гүн хөх өнгийн нууцлаг хувцастай, гартаа гялалзах шүрикэн ба кунай барьсан Японы Шиноби туршуул.',
  },
];
