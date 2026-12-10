import { FactionGroupCode, RarityTier } from '../data/heroesMasterDatabase';
import {
  HeroVoiceAndUltimateRecord,
  QuoteAuthenticityPolicy,
  UltimateTargetPatternCode,
} from '../data/voiceAndUltimate180Database';
import {
  ChaseChainRoleId,
  CombatChainStateId,
  HeroChaseAndWeaponProfile272,
} from '../data/chaseComboAndSignatureWeapon272Data';
import { Unified220CardRecord } from '../data/eraVariantCardExpansion220Data';

export type SupportedLanguage = 'MN' | 'EN' | 'JA' | 'RU';

export const SUPPORTED_LANGUAGES: {
  code: SupportedLanguage;
  shortLabel: string;
  nativeName: string;
  flagEmoji: string;
  speechLang: string;
}[] = [
  { code: 'MN', shortLabel: 'MN', nativeName: 'Монгол', flagEmoji: '🇲🇳', speechLang: 'mn-MN' },
  { code: 'EN', shortLabel: 'EN', nativeName: 'English', flagEmoji: '🇬🇧', speechLang: 'en-US' },
  { code: 'JA', shortLabel: 'JA', nativeName: '日本語', flagEmoji: '🇯🇵', speechLang: 'ja-JP' },
  { code: 'RU', shortLabel: 'RU', nativeName: 'Русский', flagEmoji: '🇷🇺', speechLang: 'ru-RU' },
];

// ============================================================================
// 1. FACTION, CIVILIZATION, PLACE NAMES & ROLE CLASS 4-LANGUAGE DICTIONARIES
// ============================================================================
export const FACTION_4LANG: Record<
  FactionGroupCode,
  Record<SupportedLanguage, { title: string; regionPlace: string }>
> = {
  STEPPE_LORDS: {
    MN: { title: 'Тал нутгийн эзэд', regionPlace: 'Монголын өндөрлөг, Орхон, Хэрлэн, Онон ба Алтай' },
    EN: { title: 'Lords of the Steppe', regionPlace: 'Mongolian Plateau, Orkhon Valley, Kherlen, Onon & Altai Mountains' },
    JA: { title: '草原の覇者（ステップ・ロード）', regionPlace: 'モンゴル高原・オルホン渓谷・ヘルレン川・オノン川・アルタイ山脈' },
    RU: { title: 'Владыки Великой Степи', regionPlace: 'Монгольское плато, долина Орхона, Керулен, Онон и Алтай' },
  },
  WESTERN_CONQUERORS: {
    MN: { title: 'Өрнөдийн байлдан дагуулагчид', regionPlace: 'Европ, Ром, Грек, Оросын тал, Балтийн тэнгис ба Газар дундын тэнгис' },
    EN: { title: 'Western Conquerors', regionPlace: 'Europe, Rome, Greece, Russian Heartland, Baltic & Mediterranean Seas' },
    JA: { title: '西洋・ロシアの征服者', regionPlace: 'ヨーロッパ・ローマ・ギリシャ・ロシア大地・バルト海・地中海' },
    RU: { title: 'Завоеватели Запада и Руси', regionPlace: 'Европа, Рим, Греция, Русь, Балтийское и Средиземное моря' },
  },
  DESERT_LIONS: {
    MN: { title: 'Цөлийн арслангууд', regionPlace: 'Ойрхи Дорнод, Египет, Перс, Самарканд, Иерусалим ба Хойд Африк' },
    EN: { title: 'Lions of the Desert', regionPlace: 'Middle East, Egypt, Persia, Samarkand, Jerusalem & North Africa' },
    JA: { title: '砂漠の獅子（中東・北アフリカ）', regionPlace: '中東・エジプト・ペルシア・サマルカンド・エルサレム・北アフリカ' },
    RU: { title: 'Львы Пустыни и Востока', regionPlace: 'Ближний Восток, Египет, Персия, Самарканд, Иерусалим и Северная Африка' },
  },
  EASTERN_GENERALS: {
    MN: { title: 'Дорнын жанжид', regionPlace: 'Хятад, Япон, Солонгос, Энэтхэг, Төвөд ба Зүүн Өмнөд Ази' },
    EN: { title: 'Eastern Generals', regionPlace: 'China, Japan, Korea, India, Tibet & Southeast Asia' },
    JA: { title: '東方の名将（東アジア・南アジア）', regionPlace: '中国・日本・朝鮮半島・インド・チベット・東南アジア' },
    RU: { title: 'Полководцы Восточной Азии', regionPlace: 'Китай, Япония, Корея, Индия, Тибет и Юго-Восточная Азия' },
  },
};

export const CIVILIZATION_TAG_4LANG: Record<string, Record<SupportedLanguage, string>> = {
  'Их Монгол / Юань': {
    MN: 'Их Монгол / Юань Гүрэн (Хархорум & Дайду)',
    EN: 'Great Mongol Empire / Yuan Dynasty (Karakorum & Khanbaliq)',
    JA: '大モンゴル帝国・元朝（カラコルム・大都）',
    RU: 'Великая Монгольская империя / Династия Юань (Каракорум и Ханбалык)',
  },
  'Их Монгол Улс': {
    MN: 'Их Монгол Улс (Хархорум, Онон-Хэрлэн)',
    EN: 'Great Mongol Empire (Karakorum, Onon-Kherlen)',
    JA: '大モンゴル帝国（カラコルム・オノン川流域）',
    RU: 'Великая Монгольская империя (Каракорум, Онон-Керулен)',
  },
  'Хүннү / Эртний Тал': {
    MN: 'Хүннү Гүрэн / Эртний Тал Нутаг (Орхон, Говь)',
    EN: 'Xiongnu Empire / Ancient Steppe (Orkhon Valley & Gobi)',
    JA: '匈奴帝国・古代草原（オルホン渓谷・ゴビ）',
    RU: 'Империя Хунну / Древняя Степь (Орхон и Гоби)',
  },
  'Зүүнгар / Ойрад Монгол': {
    MN: 'Зүүнгарын Хаант Улс / Ойрад Монгол (Ил Тарвагатай, Алтай)',
    EN: 'Dzungar Khanate / Oirat Mongols (Ili Valley & Altai)',
    JA: 'ジュンガル・ホンタイジ国／オイラト（イリ渓谷・アルタイ）',
    RU: 'Джунгарское ханство / Ойраты (Илийская долина и Алтай)',
  },
  'Алтан Орд / Ил Хаант Улс': {
    MN: 'Алтан Орд / Ил Хаант Улс (Сарай Бат, Тебриз)',
    EN: 'Golden Horde / Ilkhanate (Sarai Batu & Tabriz)',
    JA: 'ジョチ・ウルス（キプチャク・ハン国）／イルハン朝（サライ・タブリーズ）',
    RU: 'Золотая Орда / Ильханат (Сарай-Бату и Тебриз)',
  },
  'Түрэг / Уйгур': {
    MN: 'Хөх Түрэгийн Хаант Улс / Уйгур (Орхоны хөндий)',
    EN: 'Göktürk Khaganate / Uyghur Khaganate (Orkhon Valley)',
    JA: '突厥カガン国・ウイグル可汗国（オルホン渓谷）',
    RU: 'Тюркский каганат / Уйгурский каганат (долина Орхона)',
  },
  'Ром / Грек / Македон': {
    MN: 'Эртний Ром / Грек / Македон (Ром, Спарта, Пелла)',
    EN: 'Ancient Rome / Greece / Macedon (Rome, Sparta & Pella)',
    JA: '古代ローマ・ギリシャ・マケドニア（ローマ・スパルタ・ペラ）',
    RU: 'Древний Рим / Греция / Македония (Рим, Спарта и Пелла)',
  },
  'Дундад Зууны Европ / Викинг': {
    MN: 'Дундад Зууны Европ / Викинг (Скандинав, Англи, Франк)',
    EN: 'Medieval Europe / Vikings (Scandinavia, England & Francia)',
    JA: '中世ヨーロッパ・ヴァイキング（スカンディナヴィア・イングランド・フランク王国）',
    RU: 'Средневековая Европа / Викинги (Скандинавия, Англия и Франкия)',
  },
  'Сэргэн Мандалт / Наполеоны Европ': {
    MN: 'Сэргэн Мандалт / Наполеоны Европ (Парис, Лондон, Вена, Берлин)',
    EN: 'Renaissance & Napoleonic Europe (Paris, London, Vienna & Berlin)',
    JA: 'ルネサンス・ナポレオン時代の欧州（パリ・ロンドン・ウィーン・ベルリン）',
    RU: 'Ренессанс и Наполеоновская Европа (Париж, Лондон, Вена и Берлин)',
  },
  'Орос / Зүүн Европ': {
    MN: 'Киевийн Русь, Москва & Хаант Орос / Польш-Литва (Киев, Москва, Санкт-Петербург, Варшав)',
    EN: 'Kievan Rus, Muscovy, Imperial Russia & Polish-Lithuanian Commonwealth',
    JA: 'キエフ大公国・ロシア帝国・ポーランド・リトアニア共和国（モスクワ・サンクトペテルブルク）',
    RU: 'Киевская Русь, Московское царство, Российская империя и Речь Посполитая',
  },
  'Эртний Египет / Карфаген': {
    MN: 'Эртний Египет / Карфаген (Нил мөрөн, Мемфис, Карфаген)',
    EN: 'Ancient Egypt / Carthage (Nile River, Memphis & Carthage)',
    JA: '古代エジプト・カルタゴ（ナイル川・メンフィス・カルタゴ）',
    RU: 'Древний Египет / Карфаген (Нил, Мемфис и Карфаген)',
  },
  'Перс / Вавилон / Ассир': {
    MN: 'Эртний Перс / Вавилон / Ассир (Персеполь, Вавилон, Тигр-Евфрат)',
    EN: 'Ancient Persia / Babylon / Assyria (Persepolis, Babylon & Mesopotamia)',
    JA: '古代ペルシア・バビロニア・アッシリア（ペルセポリス・バビロン・メソポタミア）',
    RU: 'Древняя Персия / Вавилон / Ассирия (Персеполь, Вавилон и Междуречье)',
  },
  'Араб / Мамлюк / Аюбид': {
    MN: 'Арабын Халифат / Аюбид / Мамлюк (Дамаск, Багдад, Каир, Иерусалим)',
    EN: 'Arab Caliphate / Ayyubids / Mamluks (Damascus, Baghdad, Cairo & Jerusalem)',
    JA: 'アラブ・カリフ帝国／アイユーブ朝／マムルーク朝（ダマスカス・バグダード・カイロ）',
    RU: 'Арабский халифат / Айюбиды / Мамлюки (Дамаск, Багдад, Каир и Иерусалим)',
  },
  'Осман / Төмөрийн Гүрэн': {
    MN: 'Османы Эзэнт Гүрэн / Төмөрийн Улс (Константинополь/Истанбул, Самарканд)',
    EN: 'Ottoman Empire / Timurid Empire (Constantinople/Istanbul & Samarkand)',
    JA: 'オスマン帝国／ティムール朝（コンスタンティノープル・サマルカンド）',
    RU: 'Османская империя / Империя Тимуридов (Константинополь и Самарканд)',
  },
  'Хятадын Гүрнүүд (Цинь, Хань, Тан, Мин)': {
    MN: 'Хятадын Эзэнт Гүрнүүд: Цинь, Хань, Гурван Улс, Тан, Мин (Чанъань, Лоян, Бээжин)',
    EN: 'Imperial China: Qin, Han, Three Kingdoms, Tang & Ming (Chang-an, Luoyang & Beijing)',
    JA: '中国歴代王朝：秦・漢・三国志・唐・明（長安・洛陽・北京）',
    RU: 'Династии Китая: Цинь, Хань, Троецарствие, Тан и Мин (Чанъань, Лоян и Пекин)',
  },
  'Япон (Сэнгоку / Самурай)': {
    MN: 'Японы Сэнгоку Эрин & Самурайн Уламжлал (Киото, Овари, Эдо)',
    EN: 'Sengoku Japan & Samurai Tradition (Kyoto, Owari & Edo)',
    JA: '戦国日本・侍の伝統（京都・尾張・江戸）',
    RU: 'Япония эпохи Сэнгоку и самураи (Киото, Овари и Эдо)',
  },
  'Солонгос (Гуулин, Чусонь)': {
    MN: 'Солонгосын Гурван Улс, Гуулин ба Чусонь (Пхеньян, Кэсон, Сөүл)',
    EN: 'Korean Kingdoms: Goguryeo, Goryeo & Joseon (Pyongyang, Kaesong & Hanyang)',
    JA: '朝鮮王朝：高句麗・高麗・李氏朝鮮（平壌・開城・漢陽）',
    RU: 'Корейские государства: Когурё, Корё и Чосон (Пхеньян, Кэсон и Ханьян)',
  },
  'Энэтхэг / Зүүн Өмнөд Ази': {
    MN: 'Энэтхэг (Маурья, Могол) ба Зүүн Өмнөд Ази (Паталипутра, Дели, Ангкор)',
    EN: 'India (Maurya, Mughal) & Southeast Asia (Pataliputra, Delhi & Angkor)',
    JA: 'インド（マウリヤ朝・ムガル帝国）・東南アジア（パータリプトラ・デリー・アンコール）',
    RU: 'Индия (Маурьи, Великие Моголы) и Юго-Восточная Азия (Паталипутра, Дели и Ангкор)',
  },
};

export function localizeCivilizationTag(
  tagMn: string,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return tagMn;
  const exact = CIVILIZATION_TAG_4LANG[tagMn];
  if (exact) return exact[lang];

  // Pattern fallback for any custom civilization string
  const lower = tagMn.toLowerCase();
  if (lower.includes('монгол') || lower.includes('талын')) {
    return FACTION_4LANG.STEPPE_LORDS[lang].regionPlace;
  }
  if (lower.includes('орос') || lower.includes('русь')) {
    return CIVILIZATION_TAG_4LANG['Орос / Зүүн Европ'][lang];
  }
  if (lower.includes('ром') || lower.includes('грек')) {
    return CIVILIZATION_TAG_4LANG['Ром / Грек / Македон'][lang];
  }
  if (lower.includes('европ')) {
    return CIVILIZATION_TAG_4LANG['Сэргэн Мандалт / Наполеоны Европ'][lang];
  }
  if (lower.includes('хятад')) {
    return CIVILIZATION_TAG_4LANG['Хятадын Гүрнүүд (Цинь, Хань, Тан, Мин)'][lang];
  }
  if (lower.includes('япон')) {
    return CIVILIZATION_TAG_4LANG['Япон (Сэнгоку / Самурай)'][lang];
  }
  return tagMn;
}

export function localizeRoleClass(
  roleMn: string,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return roleMn;
  const r = roleMn.toLowerCase();

  if (r.includes('их буу') || r.includes('инженер') || r.includes('бүслэлт')) {
    if (r.includes('стратеги')) {
      return lang === 'EN'
        ? 'Artillery / Strategist'
        : lang === 'JA'
        ? '砲兵・軍師（シージ＆ストラテジスト）'
        : 'Артиллерия / Стратег';
    }
    return lang === 'EN'
      ? 'Artillery / Siege Engineer'
      : lang === 'JA'
      ? '攻城砲兵・工兵（アーティラリー）'
      : 'Артиллерия / Осадный инженер';
  }
  if (r.includes('морь') || r.includes('морин')) {
    if (r.includes('харваач')) {
      return lang === 'EN'
        ? 'Mounted Archer / Light Cavalry'
        : lang === 'JA'
        ? '弓騎兵（ホース・アーチャー）'
        : 'Конный лучник / Кавалерия';
    }
    return lang === 'EN'
      ? 'Heavy Shock Cavalry'
      : lang === 'JA'
      ? '重装突撃騎兵（キャバルリー）'
      : 'Ударная кавалерия';
  }
  if (r.includes('харваач') || r.includes('буучин')) {
    return lang === 'EN'
      ? 'Marksman / Ranged Archer'
      : lang === 'JA'
      ? '弓兵・銃兵（マークスマン）'
      : 'Стрелок / Лучник';
  }
  if (r.includes('танк') || r.includes('хамгаалагч') || r.includes('бамбай')) {
    return lang === 'EN'
      ? 'Heavy Vanguard Tank / Guardian'
      : lang === 'JA'
      ? '重装盾兵・守護者（タンク）'
      : 'Тяжёлый танк / Защитник';
  }
  if (r.includes('жад')) {
    return lang === 'EN'
      ? 'Halberdier / Phalanx Spearman'
      : lang === 'JA'
      ? '槍兵・ファランクス（スピアマン）'
      : 'Копейщик / Алебардщик';
  }
  if (r.includes('ассасин') || r.includes('тагнуул') || r.includes('туршуул')) {
    return lang === 'EN'
      ? 'Assassin / Infiltrator'
      : lang === 'JA'
      ? '暗殺者・斥候（アサシン）'
      : 'Ассасин / Лазутчик';
  }
  if (r.includes('эмч') || r.includes('домч') || r.includes('дэмжигч')) {
    if (r.includes('стратеги')) {
      return lang === 'EN'
        ? 'Strategist / Royal Support'
        : lang === 'JA'
        ? '軍師・支援者（ストラテジスト＆サポート）'
        : 'Стратег / Поддержка';
    }
    return lang === 'EN'
      ? 'Battlefield Healer / Support'
      : lang === 'JA'
      ? '軍医・支援官（ヒーラー＆サポート）'
      : 'Целитель / Поддержка';
  }
  if (r.includes('стратеги') || r.includes('командлагч') || r.includes('тактик')) {
    return lang === 'EN'
      ? 'Grand Strategist / Commander'
      : lang === 'JA'
      ? '大軍師・総司令官（ストラテジスト）'
      : 'Верховный стратег / Полководец';
  }
  return lang === 'EN'
    ? 'Swordsman / Vanguard Warrior'
    : lang === 'JA'
    ? '剣士・前衛武将（ソードマン）'
    : 'Мечник / Воин авангарда';
}

export function localizeHistoricalPeriod(
  periodMn: string,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return periodMn;
  let out = periodMn;
  if (lang === 'EN') {
    out = out
      .replace(/НТӨ/g, 'BCE')
      .replace(/МЭӨ/g, 'BCE')
      .replace(/зуун/gi, 'Century')
      .replace(/он/g, '')
      .replace(/орчим/g, 'c.');
  } else if (lang === 'JA') {
    out = out
      .replace(/НТӨ/g, '紀元前')
      .replace(/МЭӨ/g, '紀元前')
      .replace(/зуун/gi, '世紀')
      .replace(/он/g, '年')
      .replace(/орчим/g, '頃');
  } else if (lang === 'RU') {
    out = out
      .replace(/НТӨ/g, 'до н. э.')
      .replace(/МЭӨ/g, 'до н. э.')
      .replace(/зуун/gi, 'век')
      .replace(/он/g, 'г.')
      .replace(/орчим/g, 'ок.');
  }
  return out.trim();
}

// ============================================================================
// 2. CURATED 4-LANGUAGE HERO NAMES, TITLES & VOICE LINES (ICONIC + NEW 12 RUS/EUR)
// ============================================================================
interface CuratedHero4LangEntry {
  name: Record<SupportedLanguage, string>;
  summonLine: Record<SupportedLanguage, string>;
  ultimateLine: Record<SupportedLanguage, string>;
  victoryLine: Record<SupportedLanguage, string>;
  ultimateSkillName: Record<SupportedLanguage, string>;
  quoteOrigin: Record<SupportedLanguage, string>;
  loreLogic: Record<SupportedLanguage, string>;
}

export const CURATED_HERO_4LANG_DB: Record<string, CuratedHero4LangEntry> = {
  HC001: {
    name: {
      MN: 'Чингис хаан (Тэмүжин)',
      EN: 'Genghis Khan (Temüjin)',
      JA: 'チンギス・カン（テムジン）',
      RU: 'Чингисхан (Тэмуджин)',
    },
    summonLine: {
      MN: '«Мөнх Тэнгэрийн хүчин дор есөн хөлт цагаан тугаа мандуулж, дэлхий дахиныг нэгэн жолоонд хураанам!»',
      EN: '"Beneath the power of Eternal Blue Heaven, I raise the Nine-Legged Banner to unite the world under one law!"',
      JA: '「蒼き永遠の天（テングリ）の加護のもと、九脚の白旗を掲げ、天下をひとつの絆に統べん！」',
      RU: '«Силою Вечного Синего Неба я поднимаю Девятиножное знамя, чтобы объединить мир под единым законом!»',
    },
    ultimateLine: {
      MN: '«Хар сүлдийн дор морьт түмтүүд минь давш! Тэнгэрийн ташуур буулаа!»',
      EN: '"Beneath the Black Suld War Banner, charge forth my ten thousand horsemen! The Whip of Heaven descends!"',
      JA: '「黒き軍神旗（ハラ・スルド）のもと、万騎の精鋭よ突撃せよ！天の鞭がいま振り下ろされる！」',
      RU: '«Под Чёрным бунчуком Хар-Сульд, вперёд, мои тумены! Бич Небесный обрушился на врага!»',
    },
    victoryLine: {
      MN: '«Алтан бие минь алжааваас алжаатугай, аху төр минь бүү алдартугай.»',
      EN: '"Though my golden body may tire, let my great state and nation never falter."',
      JA: '「我が黄金の身は疲れ果てようとも、築き上げし大いなる国家が揺らぐことは断じてない。」',
      RU: '«Пусть устанет моё бренное тело, но да не поколеблется великая держава моя!»',
    },
    ultimateSkillName: {
      MN: 'Мөнх Тэнгэрийн Ташуур: Их Монголын Довтолгоо',
      EN: 'Whip of Eternal Heaven: Grand Mongol Charge',
      JA: '永遠の天の鞭：大モンゴル万騎突撃',
      RU: 'Бич Вечного Неба: Натиск Великой Монголии',
    },
    quoteOrigin: {
      MN: 'Монголын Нууц Товчоо (1206 оны Их Хуралдай, Онон мөрний эх)',
      EN: 'The Secret History of the Mongols (1206 Great Khuraldai at the Onon River)',
      JA: '『元朝秘史』（1206年・オノン川源流の大クリルタイ）',
      RU: '«Сокровенное сказание монголов» (Великий Курултай 1206 года у истоков Онона)',
    },
    loreLogic: {
      MN: '1206 онд Онон мөрний эхэнд Их Монгол Улсыг тунхаглаж, аравтын систем ба морин цэргийн маневраар Евразийг нэгтгэсэн түүхэн тактикаас урган дайсны бүх 6 байрлалд сүрдүүлэх цохилт өгч багийн довтолгоог сэргээнэ.',
      EN: 'Inspired by the 1206 unification at the Onon River and the decimal Tumen cavalry doctrine across Eurasia, suppresses all 6 enemy positions while rallying allied attack power.',
      JA: '1206年のオノン川での大モンゴル帝国建国と、ユーラシアを席巻した十進法騎兵戦術に基づき、敵陣全6マスを制圧しつつ味方全体の攻撃力を鼓舞する。',
      RU: 'Основано на провозглашении Великой Монгольской империи на реке Онон в 1206 году и тактике конных туменов: наносит удар по всем 6 позициям противника и повышает атаку союзников.',
    },
  },
  HC002: {
    name: {
      MN: 'Хубилай хаан (Сэцэн хаан)',
      EN: 'Kublai Khan (Emperor Shizu of Yuan)',
      JA: 'クビライ・カン（元朝世祖）',
      RU: 'Хубилай-хан (Сэцэн-хан)',
    },
    summonLine: {
      MN: '«Дорноос Өрнө хүртэлх их далай, хуурай газрыг нэгэн тамгын дор зангиднам!»',
      EN: '"From the Eastern seas to the Western steppes, I bind ocean and continent under one imperial seal!"',
      JA: '「東の大海から西の大地まで、海と陸のすべてをひとつの玉璽のもとに統べん！」',
      RU: '«От Восточных морей до Западных земель я объединяю океаны и материки под единой императорской печатью!»',
    },
    ultimateLine: {
      MN: '«Харьяат түмэн цэрэг, галт оньсон зэвсгүүд ээ, бүх талбайг дарж гал нээ!»',
      EN: '"My myriad legions and thunderous siege trebuchets, overwhelm the entire battlefield and open fire!"',
      JA: '「我が百万の軍勢と火砲回回砲よ、戦場全域を覆い尽くし一斉に火を放て！」',
      RU: '«Несметные рати и огненные камнемёты Юань, накройте всё поле боя и откройте залповый огонь!»',
    },
    victoryLine: {
      MN: '«Дайду хотын алтан ордноос дэлхийн худалдаа, төрийн жолоог бид атгалаа.»',
      EN: '"From the Golden Palace of Khanbaliq (Daidu), we hold the reins of world commerce and statecraft."',
      JA: '「大都（ハンバリク）の黄金宮殿より、世界の交易と天下の政（まつりごと）は我らが掌中にある。」',
      RU: '«Из золотого дворца Ханбалыка (Дайду) мы держим бразды мировой торговли и государственной власти.»',
    },
    ultimateSkillName: {
      MN: 'Их Юань Гүрний Зарлиг: Дайдугийн Галт Их Буу',
      EN: 'Decree of Great Yuan: Fire Bombardment of Khanbaliq',
      JA: '大元帝国の勅令：大都の火砲一斉射撃',
      RU: 'Указ Великой Юань: Огненный залп Ханбалыка',
    },
    quoteOrigin: {
      MN: 'Юань Улсын Судар (1271 онд Их Юань улсыг тунхагласан зарлиг, Шанду ба Дайду хот)',
      EN: 'History of Yuan (1271 Imperial Edict proclaiming the Great Yuan Dynasty in Shangdu & Khanbaliq)',
      JA: '『元史』（1271年・上都および大都における大元国号制定の詔）',
      RU: '«Юань ши» (Императорский эдикт 1271 года о провозглашении Великой династии Юань в Шанду и Дайду)',
    },
    loreLogic: {
      MN: 'Сүн гүрний Сянъян цайзыг бүслэхдээ Исламын инженерүүдийн урласан хүнд оньсон их буу болон морин цэргийг хослуулсан түүхэн тактикаас урган бүх 6 дайсныг бөмбөгдөж бамбайг сэтэлнэ.',
      EN: 'Derived from the Siege of Xiangyang where Kublai combined Mongol cavalry with counterweight trebuchets and gunpowder bombs across all 6 enemy slots.',
      JA: '襄陽・樊城の戦いにおいてモンゴル騎兵と回回砲（重投石機）・火薬兵器を融合させた史実の包囲戦術に基づき、敵全6マスを砲撃し防御を粉砕する。',
      RU: 'Основано на осаде Сянъяна, где Хубилай объединил монгольскую конницу с тяжёлыми требушетами и пороховыми снарядами, поражая все 6 позиций противника.',
    },
  },
  HC003: {
    name: {
      MN: 'Сүбээдэй баатар (Урианхайн Сүбээдэй)',
      EN: 'Subutai Baatar (The Uriankhai Strategist)',
      JA: 'スブタイ・バートル（ウリヤンハイの鬼神将）',
      RU: 'Субэдэй-багатур (Урянхайский полководец)',
    },
    summonLine: {
      MN: '«Түмэн газрын цаанаас ч дайсны амьсгалыг мэдэрч, гурван жигүүрээр бүслэн авнам!»',
      EN: '"Even across ten thousand leagues I sense the enemy breath and encircle them from three flanks!"',
      JA: '「万里の彼方から敵の息遣いを読み取り、三翼の包囲網で完全に捕捉する！」',
      RU: '«Даже за десять тысяч вёрст я чую дыхание врага и беру его в кольцо с трёх флангов!»',
    },
    ultimateLine: {
      MN: '«Калка голоос Дунай мөрөн хүртэл ухарч занганд оруулаад бүгдийг нь бүслэн цохь!»',
      EN: '"From the Kalka River to the Danube, lure them with a feigned retreat and crush them in the encirclement!"',
      JA: '「カルカ河からドナウ川まで偽装退却で罠に誘い込み、全軍で包囲殲滅せよ！」',
      RU: '«От реки Калки до Дуная: заманите их ложным отступлением и сомкните железное кольцо окружения!»',
    },
    victoryLine: {
      MN: '«Жараад улсыг дайлж, гучин хоёр том тулаанд ялахдаа би нэг ч удаа бүслэлтээ алдаагүй.»',
      EN: '"Across sixty nations and thirty-two great campaigns, my encirclement has never once been broken."',
      JA: '「六十余国を平定し三十二の大戦を制した中で、我が包囲陣が破られたことは一度たりともない。」',
      RU: '«Покорив более шестидесяти стран и выиграв тридцать два великих сражения, я ни разу не разомкнул своего кольца.»',
    },
    ultimateSkillName: {
      MN: 'Түмэн Газрын Бүслэлт: Калка ба Мохигийн Тактик',
      EN: 'Ten-Thousand-League Encirclement: Kalka & Mohi Strategy',
      JA: '万里の包囲陣：カルカ河とモヒ平原の戦術',
      RU: 'Великое Кольцо Окружения: Тактика Калки и Мохи',
    },
    quoteOrigin: {
      MN: 'Монголын Нууц Товчоо & Юань Улсын Судар (Калка гол 1223, Мохийн тал 1241)',
      EN: 'Secret History of the Mongols & History of Yuan (Battle of the Kalka River 1223 & Battle of Mohi 1241)',
      JA: '『元朝秘史』『元史』（1223年カルカ河の戦い・1241年モヒ平原の戦い）',
      RU: '«Сокровенное сказание монголов» и «Юань ши» (Битва на Калке 1223 г. и битва на реке Шайо 1241 г.)',
    },
    loreLogic: {
      MN: '1223 оны Калка голын тулаанд 9 өдрийн хуурамч ухралтаар дайсныг сунгаж бүсэлсэн болон 1241 оны Унгарын Мохийн тулааны олон жигүүрт тактикаар дайсны арын эгнээний 3 байг шууд бүслэн цохино.',
      EN: 'Modeled on the 9-day feigned retreat at the Kalka River (1223) and the coordinated bridge assault at Mohi (1241), striking all 3 enemy backline slots.',
      JA: '1223年カルカ河での9日間の偽装退却と1241年モヒ平原での多方面包囲作戦を再現し、敵後衛3マスを奇襲包囲して防御を崩壊させる。',
      RU: 'Воплощает 9-дневное ложное отступление при Калке (1223) и обходной манёвр в битве при Мохи (1241), нанося сокрушительный удар по всем 3 позициям заднего ряда врага.',
    },
  },
  HC008: {
    name: {
      MN: 'Мандухай Сэцэн Хатан',
      EN: 'Queen Mandukhai the Wise (Mandukhai Sechen)',
      JA: 'マンドゥフイ賢妃（セツェン・ハトン）',
      RU: 'Царица Мандухай Мудрая (Сэцэн-хатун)',
    },
    summonLine: {
      MN: '«Хасарын үрд очвол\nХар мөр татаж\nХамаг улсаасаа хагацаж\nХатан нэрээ алдана.\nХааны үрд очвол\nХаан тэнгэрт автагдаж\nХамаг улсаа эзэлж\nХатан нэрээ алдаршуулна.\nЦагаан хөвүүнд очвол\nЦагаан мөр татаж\nЦахар түмнийг эзэлж\nЦаглашгүй нэр алдаршина.»',
      EN: '"If I wed into Khasar’s line,\nI shall leave a dark trail,\nBe severed from the whole realm,\nAnd lose my name as Queen.\nIf I wed into the Khan’s line,\nEmbraced by Sovereign Heaven,\nI shall unite the whole realm\nAnd exalt my name as Queen.\nIf I go to the white-hearted boy,\nI shall leave a bright white trail,\nCommand the Chahar Tumen,\nAnd win immeasurable renown."',
      JA: '「カサルの子孫のもとへ嫁げば、\n黒き跡を引きて\n全土より離れ、\n妃（ハトン）の名を失わん。\nハーンの嫡孫のもとへ嫁げば、\n皇天の加護を受け、\n全土を統べて\n妃の名を輝かさん。\n清き白き幼君のもとへ往けば、\n白き道を開きて\nチャハル万戸を領し、\n計り知れぬ誉れを轟かさん。」',
      RU: '«Пойду за потомка Хасара,\nПроложу чёрный след,\nРазлучусь со всем народом\nИ утрачу имя царицы.\nПойду за потомка Хана,\nПод покровительством Неба Владыки\nОбъединю всю державу\nИ прославлю имя царицы.\nПойду за чистым царевичем,\nПроложу белый путь,\nВозглавлю чахарский тумен\nИ обрету неизмеримую славу.»',
    },
    ultimateLine: {
      MN: '«Үйсэн саадагнаас сумны мөндөр буулгаж дайсны арын эгнээг сарниул!»',
      EN: '"From my birchbark quiver, rain down a storm of arrows and scatter the enemy backline!"',
      JA: '「樺皮の箙より矢の嵐を放ち、敵の後衛陣形を打ち砕け！」',
      RU: '«Из берестяного колчана обрушьте ливень стрел и рассейте тылы врага!»',
    },
    victoryLine: {
      MN: '«Батмөнх Даян хааны төр батжиж, тал нутагт амгалан тогтлоо.»',
      EN: '"The throne of Batmönh Dayan Khan stands firm, and peace reigns across the Six Tumen of the steppe."',
      JA: '「バトモンケ・ダヤン・ハーンの治世は揺るぎなく定まり、草原に安寧が訪れた。」',
      RU: '«Трон Батмунхэ Даян-хана утвердился, и на просторах степи воцарился мир.»',
    },
    ultimateSkillName: {
      MN: 'Сэцэн Хатны Морин Харвалт',
      EN: 'Mounted Volley of Queen Mandukhai',
      JA: '賢妃マンドゥフイの騎射連撃',
      RU: 'Конный залп царицы Мандухай',
    },
    quoteOrigin: {
      MN: 'ТҮҮХЭН ЭШЛЭЛ (Эрдэнийн Товч / Алтан Товч, XV зуун): Мандухай сэцэн хатан Хасарын удам Өнөболдын гуйлтаас татгалзаж, Чингисийн алтан ургийн балчир Батмөнх Даян хааныг түшихээ тангарагласан алдарт түүхэн шүлэглэл.',
      EN: 'AUTHENTIC CHRONICLE VERSE (Erdeniin Tobchi / Altan Tobchi, 15th c.): Queen Mandukhai Sechen’s famous oath declining Khasar’s descendant Önebold to protect and enthrone the young Chinggisid heir Batmönh Dayan Khan.',
      JA: '史実文献引用（『蒙古源流／アルタン・トプチ』15世紀）：マンドゥフイ賢妃がカサルの子孫の求婚を退け、チンギス・カン直系（黄金氏族）の幼君バトモンケ・ダヤン・ハーンを擁立すると誓った有名な歴史的誓詞。',
      RU: 'ПОДЛИННАЯ ЦИТАТА ЛЕТОПИСЕЙ («Эрдэнийн товч» / «Алтан товч», XV в.): Знаменитая клятва царицы Мандухай Сэцэн, отвергнувшей род Хасара ради возведения на престол юного чингизида Батмунхэ Даян-хана.',
    },
    loreLogic: {
      MN: 'Мандухай хатан өөрөө хуяг дуулга өмсөн морин цэргээ тэргүүлж дайсны арын харваачдыг нумаар буулган авч байсан түүхээс сэдэвлэн: Дайсны АРЫН ЭГНЭЭНИЙ 3 БААТАР луу 142% ATK харвалт хийнэ.',
      EN: 'Inspired by Queen Mandukhai riding in full armor at the head of her cavalry to break enemy archers from horseback: strikes all 3 enemy backline slots for 142% ATK while boosting allied backline CRIT.',
      JA: 'マンドゥフイ賢妃が自ら甲冑を纏い騎馬隊を率いて敵の弓兵陣を射抜いた史実に基づき、敵後衛3マスへ142% ATKの騎射を放ち、味方後衛の会心率を高める。',
      RU: 'Основано на походах царицы Мандухай, лично водившей конницу в доспехах против вражеских стрелков: залп по 3 целям заднего ряда (142% ATK) с усилением крита союзного тыла.',
    },
  },
  HC010: {
    name: {
      MN: 'Галдан бошигт хаан (Зүүнгарын хаан)',
      EN: 'Galdan Boshugtu Khan (Ruler of the Dzungar Khanate)',
      JA: 'ガルダン・ボショクト・ハーン（ジュンガルの覇王）',
      RU: 'Галдан-Бошогту хан (Правитель Джунгарского ханства)',
    },
    summonLine: {
      MN: '«Миний нутгийн газар шорооноос бурхан гуйсан ч бүү өг!»',
      EN: '"Even if Buddha himself asks for a handful of soil from my homeland, never surrender it!"',
      JA: '「我が祖国の土くれひとつたりとも、たとえ仏が請うたとしても断じて渡してはならぬ！」',
      RU: '«Даже если сам Будда попросит горсть родной земли моей отчизны, ни за что не отдавайте!»',
    },
    ultimateLine: {
      MN: '«Хаан үгүй бол улсын төр самтарна, Халх үгүй бол Монгол минь хагасарна! Ойрадын цахиур буучид аа, гал нээ!»',
      EN: '"Without a Khan the state falls into chaos; without Khalkha, my Mongolia is torn apart! Oirat matchlock gunners, fire!"',
      JA: '「ハーン無くして国の政は乱れ、ハルハ無くして我がモンゴルは引き裂かれる！オイラト火縄銃隊よ、一斉射撃！」',
      RU: '«Без Хана распадётся держава, без Халхи разделится Монголия моя! Ойратские стрелки с фитильными ружьями, огонь!»',
    },
    victoryLine: {
      MN: '«Алтай, Ил Тарвагатайгаас Зуунмод хүртэл эх нутгийнхаа тусгаар тогтнолын төлөө би эцсийн амьсгалаа хүртэл зогслоо.»',
      EN: '"From the Altai and Ili Valley to Zuunmod, I stood to my final breath for the sovereignty of our ancestral land."',
      JA: '「アルタイとイリ渓谷からズーンモドの地まで、祖国の独立のために我は最期の息を引き取るまで戦い抜いた。」',
      RU: '«От Алтая и Илийской долины до Зуунмода я стоял до последнего вздоха за независимость родной земли.»',
    },
    ultimateSkillName: {
      MN: 'Зүүнгарын Бууч Цэргийн Залп: Зуунмодны Тэмцэл',
      EN: 'Dzungar Matchlock Volley: Stand at Zuunmod',
      JA: 'ジュンガル火縄銃一斉射撃：ズーンモドの決戦',
      RU: 'Залп джунгарских мушкетов: Рубеж Зуунмода',
    },
    quoteOrigin: {
      MN: 'Галдан бошигт хааны түүхэн захидал ба Зүүнгарын түүхэн сурвалж (1644–1697, Улаанбудан ба Зуунмодны тулаан)',
      EN: 'Historical letters of Galdan Boshugtu Khan & Dzungar Chronicles (1644–1697, Battles of Ulan Butung & Zuunmod)',
      JA: 'ガルダン・ボショクト・ハーンの歴史書簡およびジュンガル年代記（1644〜1697年・ウランブトンおよびズーンモドの戦い）',
      RU: 'Исторические письма Галдан-Бошогту хана и джунгарские летописи (1644–1697 гг., битвы при Улан-Бутуне и Зуунмоде)',
    },
    loreLogic: {
      MN: 'Улаанбудан болон Зуунмодны тулаанд тэмээн хэрэм босгож, Ойрадын цахиур буучид болон морин цэргийг хослуулан тулалдсан түүхэн тактикаас урган дайсны урд эгнээний 3 байг галт сумаар сэтэлнэ.',
      EN: 'Based on Galdan camel-wall fortification at Ulan Butung and Zuunmod combining Oirat matchlock musketeers with heavy lancers to pierce all 3 enemy frontline positions.',
      JA: 'ウランブトンやズーンモドの戦いで駱駝の防壁を築き、オイラト火縄銃部隊と重装騎兵を連携させた史実の戦術に基づき、敵前衛3マスを銃火で貫く。',
      RU: 'Основано на тактике «верблюжьей крепости» при Улан-Бутуне и Зуунмоде, где Галдан сочетал залпы ойратских мушкетёров с ударом пикинёров по 3 целям переднего ряда.',
    },
  },
  HC041: {
    name: {
      MN: 'Модун шаньюй (Хүннү гүрэн)',
      EN: 'Modu Chanyu (Founder of the Xiongnu Empire)',
      JA: '冒頓単于（モドゥン・ゼンウ／匈奴帝国始祖）',
      RU: 'Модэ-шаньюй (Основатель империи Хунну)',
    },
    summonLine: {
      MN: '«Газар бол улсын үндэс мөн! Түүнийг яахин бусдад өгч болох билээ!»',
      EN: '"Land is the foundation of the state! How could we ever yield even an inch of it to another?"',
      JA: '「土地とは国家の礎（いしずえ）なり！どうしてこれを他国に譲り渡すことができようか！」',
      RU: '«Земля есть основа государства! Разве можно отдать хотя бы пядь её чужеземцам?!»',
    },
    ultimateLine: {
      MN: '«Миний дуут сум хаашаа исгэрнэ, буман нумт цэрэг тийшээ нэгэн зэрэг харва!»',
      EN: '"Wherever my whistling arrow shrieks, let a hundred thousand bowmen loose their shafts as one!"',
      JA: '「我が鏑矢（かぶらや）が鳴り響く処へ、十万の弓騎兵よ一斉に矢の雨を射込め！」',
      RU: '«Куда просвистит моя поющая стрела, туда сто тысяч конных лучников да выпустят стрелы единым залпом!»',
    },
    victoryLine: {
      MN: '«Байдэн уулын бүслэлтэд Хань улсын эзэн хаан хүртэл Хүннүгийн нум сумны сүрд сөгдөв.»',
      EN: '"At the Siege of Baideng Mountain, even the Han Emperor bowed before the might of Xiongnu bows."',
      JA: '「白登山の包囲陣において、漢の皇帝すらも我が匈奴の弓馬の威光の前に膝を屈した。」',
      RU: '«В окружении у горы Байдэн сам ханьский император склонился перед мощью луков Хунну.»',
    },
    ultimateSkillName: {
      MN: 'Дуут Сумны Зарлиг: Түмэн Сумны Мөндөр',
      EN: 'Decree of the Whistling Arrow: Ten-Thousand-Shaft Volley',
      JA: '鳴鏑（めいてき）の号令：万矢一斉射撃',
      RU: 'Приказ Свистящей Стрелы: Ливень Десяти Тысяч Стрел',
    },
    quoteOrigin: {
      MN: 'Сыма Цяний «Түүхийн Тэмдэглэл» (Шижи, МЭӨ 209–200 он, Байдэн уулын тулаан)',
      EN: 'Sima Qian Records of the Grand Historian (Shiji, 209–200 BCE, Battle of Baideng)',
      JA: '司馬遷『史記』匈奴列伝（紀元前209〜200年・白登山の戦い）',
      RU: 'Сыма Цянь «Исторические записки» (Ши цзи, 209–200 гг. до н. э., битва при горе Байдэн)',
    },
    loreLogic: {
      MN: 'Дуут сум туссан бай руу бүх цэрэг эргэлзэлгүй харвадаг Хүннүгийн төмөр сахилга батаас сэдэвлэн дайсны 3 бай руу төвлөрсөн өндөр хохирол өгч хамгаалалтыг сэтэлнэ.',
      EN: 'Inspired by Modu Chanyu iron discipline where every Xiongnu warrior fired instantly at whatever target his whistling arrow struck, focusing heavy damage on 3 targets.',
      JA: '冒頓単于の鳴鏑が射た標的へ全軍が一糸乱れず集中射撃した史実の鉄の軍規に基づき、敵3体へ超高火力の集中射撃を行い防御力を低下させる。',
      RU: 'Воплощает железную дисциплину хунну, когда всё войско мгновенно поражало цель, указанную свистящей стрелой Модэ: концентрированный залп по 3 врагам со снижением защиты.',
    },
  },
  HC261: {
    name: {
      MN: 'Их Пётр (Пётр I)',
      EN: 'Peter the Great (Tsar & Emperor Peter I)',
      JA: 'ピョートル大帝（ピョートル1世）',
      RU: 'Пётр I Великий (Император Всероссийский)',
    },
    summonLine: {
      MN: '«Балтийн тэнгисийн давалгаан дээр шинэ нийслэлээ босгож, Орос гүрний Европ руу харах цонхыг би нээлээ!»',
      EN: '"Upon the waves of the Baltic Sea I raise my new capital and open Russia window onto Europe!"',
      JA: '「バルト海の荒波の上に新たな都を築き、ロシア帝国がヨーロッパへと臨む窓を我がいま切り開く！」',
      RU: '«На берегах Балтийских волн я воздвиг новую столицу и прорубил для России окно в Европу!»',
    },
    ultimateLine: {
      MN: '«Балтийн флот, Полтавын их бууны батарейнууд аа! Орос эх орны төлөө бүх их буугаар залп өг!»',
      EN: '"Baltic Fleet and Grand Artillery Batteries of Poltava! For the Russian homeland, fire a full broadside!"',
      JA: '「バルト艦隊およびポルタヴァの砲兵陣地よ！ロシア祖国のために全砲門一斉射撃（ブロードサイド）！」',
      RU: '«Балтийский флот и артиллерийские батареи Полтавы! За землю Русскую, из всех орудий залпом пли!»',
    },
    victoryLine: {
      MN: '«Зөвхөн хуурай газрын армитай удирдагч нэг гартай хүнтэй адил, харин флоттой эзэн хаан хоёр гартай билээ.»',
      EN: '"A ruler who has only a land army has one hand, but he who also commands a navy has both hands."',
      JA: '「陸軍のみを持つ君主は片腕に過ぎぬが、海軍をも兼ね備えた皇帝は両の腕を持つのである。」',
      RU: '«Всякий потентат, который едино войско сухопутное имеет, одну руку имеет, а который и флот имеет, обе руки имеет.»',
    },
    ultimateSkillName: {
      MN: 'Балтийн Тэнгисийн Флот ба Полтавын Их Бууны Шуурга',
      EN: 'Baltic Fleet Broadside & Poltava Artillery Storm',
      JA: 'バルト艦隊斉射＆ポルタヴァ大砲撃嵐',
      RU: 'Залп Балтийского флота и Гром Полтавских батарей',
    },
    quoteOrigin: {
      MN: 'Их Пётр хааны Тэнгисийн цэргийн дүрэм (Морской устав, 1720 он) ба Полтавын тулааны өмнөх тушаал (1709 он)',
      EN: 'Peter the Great Naval Statute (Morskoy Ustav, 1720) & Order before the Battle of Poltava (1709)',
      JA: 'ピョートル大帝『海軍規約』（1720年）およびポルタヴァの戦いにおける陣中訓示（1709年）',
      RU: '«Морской устав» Петра I (1720 г.) и обращение к войскам перед Полтавской битвой (1709 г.)',
    },
    loreLogic: {
      MN: '1709 оны Полтавын тулаанд Шведийн армийг 72 их бууны редутын галаар бут цохисон болон 1714 оны Гангутын далайн ялалтаас сэдэвлэн дайсны бүх 6 байг их буугаар бөмбөгдөж хуягийг сэтэлнэ.',
      EN: 'Inspired by the 1709 Battle of Poltava where Peter redoubts and 72 artillery pieces shattered the Swedish charge, bombarding all 6 enemy targets and sundering armor.',
      JA: '1709年のポルタヴァの戦いにおける角面堡（レドゥート）と72門の野戦砲による圧倒的な火力戦術に基づき、敵全6マスを砲撃し防御力を貫く。',
      RU: 'Основано на Полтавской битве 1709 года, где система редутов и огонь 72 русских орудий сокрушили шведскую армию, а также морской победе при Гангуте (1714): массированный залп по всем 6 позициям врага.',
    },
  },
  HC262: {
    name: {
      MN: 'Их Екатерина (Екатерина II)',
      EN: 'Catherine the Great (Empress Catherine II)',
      JA: 'エカチェリーナ2世（エカチェリーナ大帝）',
      RU: 'Екатерина II Великая (Императрица Всероссийская)',
    },
    summonLine: {
      MN: '«Оросын Алтан зууныг цогцлоож, Хар тэнгисээс Балти хүртэл эрдэм соёл ба их гүрний сүрийг мандуулнам!»',
      EN: '"Forging Russia Golden Age, from the Black Sea to the Baltic I elevate enlightenment and imperial majesty!"',
      JA: '「ロシアの黄金時代を築き上げ、黒海からバルト海まで啓蒙の光と大帝国の威光を輝かせん！」',
      RU: '«Созидая Золотой век Российской империи, от Чёрного моря до Балтики я возвышаю просвещение и державный блеск!»',
    },
    ultimateLine: {
      MN: '«Өвлийн ордны алтан зарлигаар Суворовын легионууд урагшаа! Ялалтын тугаа мандуул!»',
      EN: '"By the Golden Decree of the Winter Palace, legions of Suvorov advance! Raise the banners of triumph!"',
      JA: '「冬宮の黄金の勅令により、スヴォーロフの精鋭軍団よ前進せよ！勝利の双頭鷲旗を高く掲げよ！」',
      RU: '«Волею Золотого указа Зимнего дворца, полки Суворова и Ушакова, вперёд! Вознесите знамёна славы!»',
    },
    victoryLine: {
      MN: '«Би Орост ирэхдээ модон хотыг олж, харин гантиг ба алмаазан эзэнт гүрнийг хойч үедээ үлдээлээ.»',
      EN: '"I came to Russia and built an empire of marble, diamonds, and enlightenment for generations to come."',
      JA: '「大理石とダイヤモンド、そして知性に輝く大帝国を、我は後世のロシアへと遺したのだ。」',
      RU: '«Я приняла державу и оставила потомкам империю из мрамора, алмазов, великих побед и просвещения.»',
    },
    ultimateSkillName: {
      MN: 'Оросын Алтан Зууны Тунхаг: Эрмитажийн Ивээл',
      EN: 'Manifesto of the Golden Age: Grace of the Winter Palace',
      JA: 'ロシア黄金時代の勅令：冬宮エルミタージュの恩寵',
      RU: 'Манифест Золотого Века: Величие Зимнего Дворца',
    },
    quoteOrigin: {
      MN: 'Их Екатерина хатан хааны «Наказ» (Хуулийн заавар, 1767 он) ба дурдатгал бичиг (Санкт-Петербург, Эрмитаж)',
      EN: 'Catherine the Great Nakaz (Instruction of 1767) & Imperial Memoirs (Saint Petersburg, Winter Palace)',
      JA: 'エカチェリーナ2世『訓令（ナカース）』（1767年）および皇帝回想録（サンクトペテルブルク・冬宮）',
      RU: '«Наказ» императрицы Екатерины II (1767 г.) и императорские записки (Санкт-Петербург, Зимний дворец)',
    },
    loreLogic: {
      MN: 'Суворов, Потёмкин, Ушаков зэрэг суут жанждыг дэмжин Оросын газар нутаг, эдийн засаг, соёлыг оргилд нь хүргэсэн түүхээс урган багийн бүх 6 гишүүний довтолгоо ба уур хилэнг дүүргэнэ.',
      EN: 'Reflecting Catherine patronage of legendary commanders like Suvorov and Ushakov during Russia Golden Age, empowers all 6 allies with increased ATK, CRIT, and Rage recovery.',
      JA: 'スヴォーロフやウシャコフら名将を登用しロシア帝国の黄金時代を現出した統治力に基づき、味方全6体の攻撃力・会心率を引き上げ士気（Rage）を回復する。',
      RU: 'Отражает эпоху расцвета Российской империи при Екатерине Великой и блестящие победы её полководцев Суворова и Ушакова: усиливает атаку, крит и восполняет ярость всем 6 союзникам.',
    },
  },
  HC263: {
    name: {
      MN: 'Ермак Тимофеевич (Казак Атаман)',
      EN: 'Yermak Timofeyevich (Cossack Ataman of Siberia)',
      JA: 'イェルマーク・チモフェーエヴィチ（シベリア開拓コサック頭領）',
      RU: 'Ермак Тимофеевич (Казачий атаман, покоритель Сибири)',
    },
    summonLine: {
      MN: '«Чусовая голоос Уралын нурууг давж, Иртыш мөрний манан дундуур казак дружина минь урагшилнам!»',
      EN: '"From the Chusovaya River across the Ural peaks, my Cossack druzhina surges through the mists of the Irtysh!"',
      JA: '「チュソヴァヤ川からウラル山脈を越え、イルティシュ川の朝霧を裂いて我がコサック船団は進撃する！」',
      RU: '«От реки Чусовой через хребты Урала, сквозь туманы седого Иртыша идёт моя казачья дружина!»',
    },
    ultimateLine: {
      MN: '«Чуваш хошуун дээр цахиур буугаараа нэгэн зэрэг гал нээ! Хааны бэлэглэсэн хос хуяг сум нэвтрүүлэхгүй!»',
      EN: '"At the headland of Chuvash Cape, fire all matchlock arquebuses as one! The Tsar-gifted mail yields to no arrow!"',
      JA: '「チュヴァシ岬の決戦だ、火縄銃を一斉に撃ち放て！ツァーリより賜りし二重鎖帷子は矢を通さぬ！」',
      RU: '«На Чувашском мысу из всех пищалей залпом пли! Царская кольчуга крепка, казаки, за мной!»',
    },
    victoryLine: {
      MN: '«Искер хотын хаалга нээгдэж, их Сибирийн уудам зам Москвагийн титэмд нэгдлээ.»',
      EN: '"The gates of Qashliq (Isker) stand open, and the vast road of Siberia joins the Muscovite crown."',
      JA: '「シビル・ハン国の都イスケルの門は開かれ、広大なるシベリアへの道がモスクワの王冠へと結ばれた。」',
      RU: '«Врата Кашлыка отворены, и бескрайний путь Великой Сибири открыт для державы Российской.»',
    },
    ultimateSkillName: {
      MN: 'Сибирийн Аянга: Иртыш Мөрний Казак Залп',
      EN: 'Thunder of Siberia: Cossack Volley on the Irtysh',
      JA: 'シベリアの雷鳴：イルティシュ川コサック斉射',
      RU: 'Гром Сибири: Казачий залп на Иртыше',
    },
    quoteOrigin: {
      MN: 'Сибирийн Кунгурын ба Ремезовын он дарааллын бичиг (1582 он, Чуваш хошууны тулаан, Иртыш мөрөн)',
      EN: 'Remezov & Kungur Siberian Chronicles (1582 Battle of Chuvash Cape on the Irtysh River)',
      JA: '『レメゾフ年代記』『シベリア年代記』（1582年・イルティシュ川チュヴァシ岬の戦い）',
      RU: 'Ремезовская и Кунгурская сибирские летописи (Битва на Чувашском мысу 1582 г., река Иртыш)',
    },
    loreLogic: {
      MN: '1582 онд 540 казак дайчнаар голын завь ба цахиур бууны галын давуу талаар Кучум хааны их цэргийг Чуваш хошуунд ялсан тактикаар дайсны урд эгнээний 3 байг галт сумаар сэтэлнэ.',
      EN: 'Based on the 1582 Battle of Chuvash Cape where Yermak 540 Cossacks used river strug boats and disciplined arquebus volleys to defeat Khan Kuchum cavalry.',
      JA: '1582年のチュヴァシ岬の戦いで、540名のコサック部隊が河川船と火縄銃の一斉射撃によってクチュム・ハンの大騎馬軍を撃破した史実に基づき、敵前衛3マスを銃撃する。',
      RU: 'Основано на битве на Чувашском мысу (1582 г.), где 540 казаков Ермака залповым огнём из пищалей со стругов разгромили конницу хана Кучума: пробивной залп по 3 целям переднего ряда.',
    },
  },
  HC264: {
    name: {
      MN: 'Илья Муромец (Киевийн Богатырь)',
      EN: 'Ilya Muromets (Legendary Bogatyr of Kievan Rus)',
      JA: 'イリヤー・ムーロメツ（キエフ・ルーシの伝説の勇士ボガティリ）',
      RU: 'Илья Муромец (Великий богатырь земли Русской)',
    },
    summonLine: {
      MN: '«Муром нутгийн Карачарово тосгоноос гучин гурван жил хүчээ хурааж, Ариун Русь нутгийн хилийг манахаар би мордлоо!»',
      EN: '"After thirty-three years gathering strength in Karacharovo of Murom, I ride forth to guard the borders of Holy Rus!"',
      JA: '「ムーロムのカラチャロヴォ村にて三十三年の歳月を経て剛力を授かり、聖なるルーシの国境を守護するため我は立つ！」',
      RU: '«Тридцать три года копил я силушку богатырскую в селе Карачарове под Муромом и выехал беречь рубежи Святой Руси!»',
    },
    ultimateLine: {
      MN: '«Дөчин пүүний төмөр булава гулдам минь буухад дайсны хуяг дуулга, цайз хэрэм ч тэсэхгүй!»',
      EN: '"When my forty-pood iron bulava mace crashes down, neither enemy armor nor fortress walls can withstand it!"',
      JA: '「我が四十プードの鋼鉄の鎚矛（ブラヴァー）が振り下ろされる時、いかなる鎧兜も城壁も砕け散る！」',
      RU: '«Как взмахну я палицей булатной сорокапудовой, так не устоит ни броня вражья, ни стена каменная!»',
    },
    victoryLine: {
      MN: '«Черниговын замаас Киев хотын Алтан хаалга хүртэл Русийн газар шороонд дайсны мөр үлдсэнгүй.»',
      EN: '"From the road of Chernigov to the Golden Gate of Kiev, not a single enemy footprint remains on Rus soil."',
      JA: '「チェルニーゴフの街道からキエフの黄金の門に至るまで、ルーシの大地に敵の足跡はひとつも残さぬ。」',
      RU: '«От прямоезжей дорожки Черниговской до Золотых ворот Киева чиста и свободна земля Русская.»',
    },
    ultimateSkillName: {
      MN: 'Богатырийн Дөчин Пүүний Булава: Русийн Халхавч',
      EN: 'Forty-Pood Bogatyr Bulava: Bulwark of Kievan Rus',
      JA: '勇士ボガティリの四十プード鉄槌：ルーシの守護壁',
      RU: 'Богатырская палица сорокапудовая: Застава Земли Русской',
    },
    quoteOrigin: {
      MN: 'Эртний Русийн «Илья Муромец ба Соловей Разбойник» туульс ба Киевийн Печорын хийдийн түүхэн дурсгал (XII зуун)',
      EN: 'Kievan Rus Bylina Epic "Ilya Muromets and Nightingale the Robber" & Kiev Pechersk Lavra Relics (12th Century)',
      JA: 'ルーシ英雄叙事詩ブィリーナ『イリヤー・ムーロメツと盗賊ソロヴェイ』およびキエフ・ペチェールシク大修道院史料（12世紀）',
      RU: 'Русский былинный эпос «Илья Муромец и Соловей-Разбойник» и исторические предания Киево-Печерской лавры (XII век)',
    },
    loreLogic: {
      MN: 'Киевийн Русийн хилийн застав дээр Добрыня Никитич, Алёша Попович нарын хамт зогсож хүнд булавагаар дайсны тэргүүн эгнээг няцалдаг домогт богатырийн хүчээр дайсны урд эгнээний 3 байг дэнслүүлэн унагааж багтаа бамбай үүсгэнэ.',
      EN: 'Drawing on the legendary Bogatyr outpost alongside Dobrynya Nikitich and Alyosha Popovich, slams all 3 enemy frontline targets into Knockdown while granting a massive shield.',
      JA: 'ドブルィニャ・ニキーチチ、アリョーシャ・ポポーヴィチと共にルーシの国境守備隊（ザスタヴァ）に立つ伝説の剛力に基づき、敵前衛3体を鉄槌で吹き飛ばし味方に強固な障壁を張る。',
      RU: 'Воплощает мощь главного богатыря Киевской заставы: сокрушительным ударом булавы сбивает с ног (Knockdown) все 3 цели переднего ряда врага и укрывает союзников непробиваемым щитом.',
    },
  },
  HC265: {
    name: {
      MN: 'Святослав I (Киевийн Их Ван)',
      EN: 'Sviatoslav I of Kiev (Grand Prince of Kievan Rus)',
      JA: 'スヴャトスラフ1世（キエフ大公・遠征の勇王）',
      RU: 'Святослав Игоревич (Великий князь Киевский)',
    },
    summonLine: {
      MN: '«Би дайсан руу хулгайч мэт гэтэж очдоггүй, "Би та нар руу довтлохоор айсуй!" хэмээн элч илгээгээд илдээ сугалнам!»',
      EN: '"I never creep upon my foes in secret; I send word ahead: I am coming against you! and draw my broadsword!"',
      JA: '「我は決して闇夜に紛れて奇襲などせぬ。『我、汝らのもとへ攻め寄せる（イードゥ・ナ・ヴィ）！』と使者を送り堂々と剣を抜く！」',
      RU: '«Я не нападаю на врагов тайком, но заранее посылаю гонца со словами: "Иду на Вы!" и обнажаю варяжский меч!»',
    },
    ultimateLine: {
      MN: '«Олег, Игорийн дружина минь, бамбайгаа хавсраад дайр! Нас барсан хүн ичгүүр үздэггүй тул ухрах зам бидэнд үгүй!»',
      EN: '"Druzhina of Oleg and Igor, lock your red shields and charge! The dead know no shame, so we shall never retreat!"',
      JA: '「オレグとイーゴリの親衛隊（ドルジーナ）よ、赤き盾を連ねて突撃せよ！死者に恥はなし、我らに退却の二文字はない！」',
      RU: '«Дружина русская, сомкните червлёные щиты! Мёртвые сраму не имут, так станем же крепко за славу Руси!»',
    },
    victoryLine: {
      MN: '«Ижил мөрний Итиль цайзаас Дунай мөрний Доростол хүртэл Рюрикийн шонхор сүлд ялалтаар дүүлэв.»',
      EN: '"From the fortress of Atil on the Volga to Dorostolon on the Danube, the Falcon of Rurik soars in victory."',
      JA: '「ヴォルガ川のイティル要塞からドナウ川のドロストル城塞まで、リューリクの隼の紋章は勝利と共に翔け抜けた。」',
      RU: '«От хазарского Итиля на Волге до Доростола на Дунае победно реет сокол рода Рюриковичей.»',
    },
    ultimateSkillName: {
      MN: '«Би Та Нар Руу Айсуй!» · Днеприйн Варяг Шуурга',
      EN: '"I Come Against You!" · Varangian Storm of the Dnieper',
      JA: '「我、汝らに攻め寄せる！」・ドニエプルのヴァリャーグ旋風',
      RU: '«Иду на Вы!» · Яростный натиск Киевской дружины',
    },
    quoteOrigin: {
      MN: 'Несторын «Эртний Цагийн Тууж» (Повесть временных лет, 964–971 он, Доростолын тулаан)',
      EN: 'Nestor Primary Chronicle (Povest Vremennykh Let, 964–971 CE, Campaigns against Khazaria & Siege of Dorostolon)',
      JA: 'ネストル『原初年代記（過ぎし歳月の物語）』（964〜971年・ハザール遠征およびドロストルの戦い）',
      RU: '«Повесть временных лет» преподобного Нестора Летописца (964–971 гг., Хазарский поход и оборона Доростола)',
    },
    loreLogic: {
      MN: 'Аян дайнд майхан, тогоо авч явалгүй морины эмээл дэрлэн унтаж, Хазарын хаант улс болон Дунайн цайзуудыг аянга мэт хурдан довтолсон Святослав вангийн тактикаар дайсны урд эгнээний 3 байг сэтлэн цус алдуулна.',
      EN: 'Reflecting Sviatoslav lightning campaigns where he slept on a horse saddle without tents or cauldrons, cleaves all 3 enemy frontline positions with armor break and bleed.',
      JA: '陣幕も釜も持たず馬の鞍を枕に疾風のごとく遠征しハザール帝国を打ち破ったスヴャトスラフ大公の猛攻に基づき、敵前衛3マスを斬り裂き出血と破甲を付与する。',
      RU: 'Отражает молниеносные походы князя-воина Святослава, спавшего на конском потнике без шатров и обозов: мощный прорыв по 3 целям переднего ряда с кровотечением и расколом брони.',
    },
  },
  HC266: {
    name: {
      MN: 'Оросын Стрелец (Москвагийн Бууч Цэрэг)',
      EN: 'Russian Streltsy (Muscovite Bardiche Musketeer)',
      JA: 'ロシア・ストレリツィ（モスクワ銃兵・バルディッシュ歩兵）',
      RU: 'Русский стрелец (Московское стрелецкое войско)',
    },
    summonLine: {
      MN: '«Саран ирт бардиш сүхээ газарт зоож, цахиур пищаль буугаа тулаад Москвагийн Кремлийн хэрмийг бид хамгаалнам!»',
      EN: '"Planting our crescent bardiche axes into the earth and resting our matchlock muskets, we guard the walls of the Moscow Kremlin!"',
      JA: '「三日月刃のバルディッシュ戦斧を大地に突き立て、火縄銃ピシチャーリを構えてモスクワ・クレムリンの城壁を死守する！」',
      RU: '«Уперев лунообразный бердыш в землю и наведя фитильную пищаль, стоим нерушимой стеной у Московского Кремля!»',
    },
    ultimateLine: {
      MN: '«Стрелецийн хороод эгнээгээ жигдрүүл! Эхний эгнээ бууд, хоёр дахь эгнээ бардиш сүхээрээ дайсны морьдыг тогтоо!»',
      EN: '"Streltsy regiments, form ranks! First rank fire your muskets, second rank halt the enemy cavalry with your bardiche axes!"',
      JA: '「ストレリツィ連隊、陣列を整えよ！第一列は一斉射撃、第二列はバルディッシュ戦斧で敵騎兵の突撃を斬り払え！」',
      RU: '«Стрелецкие приказы, держи строй! Первая шеренга из пищалей пли, вторая шеренга руби конницу бердышами!»',
    },
    victoryLine: {
      MN: '«Казанийн хэрмээс Гуляй-город хөдөлгөөнт бэхлэлт хүртэл Стрелецийн галт хана сэтэрсэнгүй.»',
      EN: '"From the walls of Kazan to the mobile fortress of Gulyay-Gorod, the Streltsy wall of fire never broke."',
      JA: '「カザン包囲戦から移動要塞グリャイ・ゴロドの戦いまで、ストレリツィの火線の壁が破られることはなかった。」',
      RU: '«От стен Казани до подвижной крепости Гуляй-города при Молодях не дрогнула огненная стена стрелецкая.»',
    },
    ultimateSkillName: {
      MN: 'Кремлийн Галт Хана: Бардиш ба Пищалийн Давхар Залп',
      EN: 'Kremlin Wall of Fire: Bardiche & Pishchal Double Volley',
      JA: 'クレムリンの火線壁：バルディッシュ＆火縄銃二段斉射',
      RU: 'Огненная стена Кремля: Залп пищалей и удар бердышей',
    },
    quoteOrigin: {
      MN: 'Москвагийн Стрелецийн цэргийн дүрэм (1550 он, Казанийн бүслэлт 1552 ба Молодийн тулаан 1572)',
      EN: 'Muscovite Streltsy Prikaz Regulations (1550, Siege of Kazan 1552 & Battle of Molodi 1572)',
      JA: 'モスクワ銃兵隊（ストレリツィ）軍制記録（1550年創設・1552年カザン包囲戦・1572年モロディの戦い）',
      RU: 'Уложение о стрелецком войске (1550 г., Взятие Казани 1552 г. и Битва при Молодях 1572 г.)',
    },
    loreLogic: {
      MN: 'Саран хэлбэрт хүнд бардиш сүхийг бууны тулгуур болгон ашиглаж оновчтой буудаад, ойртсон морьт цэргийг сүхээрээ цавчдаг Оросын Стрелецийн хосолмол тактикаар дайсны урд эгнээний 3 байг шатааж морьт цэргийг зогсооно.',
      EN: 'Using the heavy crescent bardiche axe both as a precision musket rest and an anti-cavalry polearm, scorches all 3 enemy frontline units and counters cavalry charges.',
      JA: '長柄の三日月斧バルディッシュを銃架として精密射撃を行い、接近戦では重戦斧で騎兵を迎え撃つ独自の戦術により、敵前衛3体を炎上させ騎兵突撃を封じる。',
      RU: 'Использует тяжёлый бердыш одновременно как сошку для меткой стрельбы из пищали и грозную секиру против конницы, поджигая 3 цели переднего ряда противника.',
    },
  },
  HC267: {
    name: {
      MN: 'Отто фон Бисмарк (Төмөр Канцлер)',
      EN: 'Otto von Bismarck (The Iron Chancellor)',
      JA: 'オットー・フォン・ビスマルク（鉄血宰相）',
      RU: 'Отто фон Бисмарк (Железный канцлер)',
    },
    summonLine: {
      MN: '«Цаг үеийн агуу асуудлууд уран илтгэл, олонхын саналаар бус, харин "Цус ба Төмрөөр" шийдэгддэг юм!»',
      EN: '"The great questions of the day will not be settled by speeches and majority decisions, but by iron and blood!"',
      JA: '「時代の重大なる問題は、演説や多数決によってではなく、ただ『鉄と血』によってのみ決せられるのだ！」',
      RU: '«Великие вопросы времени решаются не речами и резолюциями большинства, но железом и кровью!»',
    },
    ultimateLine: {
      MN: '«Пруссийн төмөр зам, Круппын ган их бууны хороод оо! Кёниггрец ба Седаны бүслэлтийг хааж гал нээ!»',
      EN: '"Prussian railways and Krupp steel artillery regiments! Close the ring of Königgrätz and Sedan and open fire!"',
      JA: '「プロイセン鉄道網とクルップ鋼鉄砲兵連隊よ！ケーニヒグレーツとセダンの包囲網を完成させ一斉砲撃せよ！」',
      RU: '«Прусские эшелоны и стальные батареи Круппа! Замкните кольцо Кёниггреца и Седана, огонь по всему фронту!»',
    },
    victoryLine: {
      MN: '«Версалийн Тольт танхимд Германы эзэнт гүрэн нэгдэж, Европын хүчний тэнцвэрийг бид гартаа авлаа.»',
      EN: '"In the Hall of Mirrors at Versailles, the German Empire stands united, and the balance of Europe rests in our hands."',
      JA: '「ヴェルサイユ宮殿の鏡の間にてドイツ帝国は統一を果たし、欧州の勢力均衡は我がレアルポリティーク（現実政治）の手中にある。」',
      RU: '«В Зеркальной галерее Версаля Германская империя обрела единство, и равновесие Европы отныне в наших руках.»',
    },
    ultimateSkillName: {
      MN: '«Цус ба Төмөр» · Realpolitik ба Пруссийн Нэгдэл',
      EN: '"Blood and Iron" · Realpolitik & Prussian Unification',
      JA: '『鉄と血』・レアルポリティークとドイツ統一砲撃',
      RU: '«Железо и Кровь» · Реальная политика и мощь Пруссии',
    },
    quoteOrigin: {
      MN: 'Пруссийн Ландтагийн Төсвийн комисст тавьсан алдарт «Цус ба Төмөр» илтгэл (Берлин, 1862 оны 9 сарын 30)',
      EN: 'Famous "Blood and Iron" (Blut und Eisen) Speech to the Prussian Landtag Budget Committee (Berlin, September 30, 1862)',
      JA: 'プロイセン議会予算委員会における歴史的演説『鉄と血（Blut und Eisen）』（ベルリン・1862年9月30日）',
      RU: 'Знаменитая речь «Железом и кровью» (Blut und Eisen) в бюджетной комиссии прусского ландтага (Берлин, 30 сентября 1862 г.)',
    },
    loreLogic: {
      MN: '1864, 1866, 1870 оны гурван дайныг дипломат урлаг (Realpolitik) болон Пруссийн жанжин штабын ган их бууны хүчээр ялалтад хүргэсэн түүхээс урган дайсны бүх 6 байрлалын хамгаалалтыг сэтэлж багийн хүчийг өсгөнө.',
      EN: 'Combining Bismarck diplomatic Realpolitik with Prussian General Staff steel artillery across the Wars of Unification (1864–1871), shatters defense across all 6 enemy slots.',
      JA: '1864〜1871年の三度の統一戦争を緻密な外交術（レアルポリティーク）とプロイセン参謀本部の近代砲兵力で勝利へ導いた史実に基づき、敵全6マスの防御を粉砕し味方を強化する。',
      RU: 'Воплощает сочетание дипломатии Realpolitik и стальной мощи прусской армии в войнах за объединение Германии (1864–1871): подавляет все 6 позиций противника и снижает их броню.',
    },
  },
  HC268: {
    name: {
      MN: 'Хатан хаан Елизавета I (Тюдорын Алтан Зуун)',
      EN: 'Queen Elizabeth I (The Tudor Golden Age)',
      JA: 'エリザベス1世（テューダー朝イングランド黄金期の女王）',
      RU: 'Королева Елизавета I (Золотой век Англии)',
    },
    summonLine: {
      MN: '«Би сул дорой эмэгтэй хүний биетэй ч гэлээ, хаан хүний, тэр тусмаа Английн хааны зүрх сэтгэл, эр зориг надад бий!»',
      EN: '"I know I have the body of a weak and feeble woman; but I have the heart and stomach of a king, and of a King of England too!"',
      JA: '「私はか弱い女の身であるかもしれぬ。だが私の胸には王の心と気概、それもイングランド王の誇り高き魂が宿っている！」',
      RU: '«Пусть у меня тело слабой женщины, но во мне бьётся сердце и мужество короля, и притом короля Англии!»',
    },
    ultimateLine: {
      MN: '«Тилберийн эргээс Фрэнсис Дрейкийн галт хөлгүүдийг тавь! Ялагдашгүй Армадаг Ла-Маншийн шуурганд шатаа!»',
      EN: '"From the shores of Tilbury, unleash Francis Drake fireships! Burn the Invincible Armada in the storms of the English Channel!"',
      JA: '「ティルベリーの陣よりフランシス・ドレイクの火船（ファイアシップ）を解き放て！無敵艦隊を英仏海峡の嵐と炎に沈めよ！」',
      RU: '«От берегов Тилбери пустите брандеры Фрэнсиса Дрейка! Сожгите Непобедимую Армаду в штормах Ла-Манша!»',
    },
    victoryLine: {
      MN: '«Далайн давалгаа, салхи шуурга хүртэл Английн титмийн талд зогсож, Алтан зууны маань туг мандлаа.»',
      EN: '"Even the ocean waves and tempests stood with the Crown of England, ushering in our Golden Age."',
      JA: '「荒れ狂う大洋の波と疾風さえもイングランドの王冠に味方し、我が黄金の時代の幕が開かれたのだ。」',
      RU: '«Сами морские волны и ветры встали на сторону английской короны, возвестив наш Золотой век.»',
    },
    ultimateSkillName: {
      MN: 'Тилберийн Хааны Тунхаг: Армадаг Сөнөөгч Галт Хөлөг',
      EN: 'Royal Address at Tilbury: Armada-Shattering Fireships',
      JA: 'ティルベリーの王命：無敵艦隊を砕く火船突撃',
      RU: 'Королевская речь в Тилбери: Огненные брандеры Ла-Манша',
    },
    quoteOrigin: {
      MN: 'Тилберийн цэргийн хуаранд Испанийн Армадын өмнө хэлсэн алдарт илтгэл (Speech to the Troops at Tilbury, 1588 оны 8 сарын 9)',
      EN: 'Queen Elizabeth I Speech to the Troops at Tilbury before the Spanish Armada (August 9, 1588)',
      JA: 'スペイン無敵艦隊襲来に際する『ティルベリーの演説（Speech to the Troops at Tilbury）』（1588年8月9日）',
      RU: 'Знаменитая речь королевы Елизаветы I перед войсками в Тилбери накануне битвы с Непобедимой Армадой (9 августа 1588 г.)',
    },
    loreLogic: {
      MN: '1588 онд Гравелиний далайн тулаанд Английн хурдан галеон болон 8 галт хөлгөөр (Fireships) Испанийн Армадын жагсаалыг задлан шатаасан тактикаар бүх дайсанд галт цохилт өгч багийн эрчийг сэргээнэ.',
      EN: 'Based on the 1588 Battle of Gravelines where English race-built galleons and 8 hellburner fireships scattered the Spanish Armada, striking enemies and boosting allied morale.',
      JA: '1588年のグラヴリーヌ海戦において高速ガレオン船と8隻の火船（ファイアシップ）で無敵艦隊の陣形を崩壊させた海戦戦術に基づき、敵陣を炎上させ味方全体を鼓舞する。',
      RU: 'Основано на Гравелинском морском сражении 1588 года, где английские галеоны и 8 огненных брандеров рассеяли строй Испанской Армады: поджигает врагов и повышает боевой дух союзников.',
    },
  },
  HC269: {
    name: {
      MN: 'Эрнан Кортес (Конкистадор Жанжин)',
      EN: 'Hernán Cortés (Conquistador of New Spain)',
      JA: 'エルナン・コルテス（新大陸コンキスタドール司令官）',
      RU: 'Эрнан Кортес (Конкистадор Новой Испании)',
    },
    summonLine: {
      MN: '«Веракрусын эрэг дээр ухрах хөлөг онгоцнуудаа би шатаалаа! Одоо бидэнд ялалт эсвэл үхлээс өөр зам үгүй!»',
      EN: '"On the shores of Veracruz I scuttled our own ships! Now there lies no path before us save victory or death!"',
      JA: '「ベラクルスの浜辺にて退路となる船はすべて沈めた！もはや我らに勝利か死以外の道は残されていない！」',
      RU: '«На берегу Веракруса я потопил наши собственные корабли! Отныне у нас нет иного пути, кроме победы или смерти!»',
    },
    ultimateLine: {
      MN: '«Толедогийн ган рапир сэлэм, Тласкалагийн холбоотнууд болон аркебуз буучид аа! Теночтитланы далангуудаар цөмлөн ор!»',
      EN: '"Toledo steel rapiers, Tlaxcalan allies, and arquebusiers! Surge across the causeways of Tenochtitlan!"',
      JA: '「トレド鋼のレイピア剣士、トラスカラ同盟軍、そして火縄銃隊よ！テノチティトランの湖上堤道を一気に突破せよ！」',
      RU: '«Клинки толедской стали, союзники-тлашкальцы и аркебузиры! Вперёд по дамбам Теночтитлана!»',
    },
    victoryLine: {
      MN: '«Шинэ Тивийн алтан нийслэл Испанийн титмийн өмнө үүдээ нээж, далай тэнгисийн чанад дахь эзэнт гүрэн мандлаа.»',
      EN: '"The golden capital of the New World opens its gates before the Spanish Crown, forging an empire across the ocean."',
      JA: '「新大陸の黄金の都はスペイン王冠の前に門を開き、大洋を越えた大帝国がいま誕生した。」',
      RU: '«Золотая столица Нового Света склонилась перед испанской короной, положив начало заокеанской империи.»',
    },
    ultimateSkillName: {
      MN: 'Хөлгөө Шатаасан Шийдвэр: Теночтитланы Дайралт',
      EN: 'Scuttled Ships of Veracruz: Assault on Tenochtitlan',
      JA: '背水の船焼き：テノチティトラン強襲突破',
      RU: 'Сожжённые корабли Веракруса: Штурм Теночтитлана',
    },
    quoteOrigin: {
      MN: 'Эрнан Кортесийн Эзэн хаан Карл V-д илгээсэн «Харилцааны Захидлууд» (Cartas de relación, 1519–1521 он, Веракрус ба Теночтитлан)',
      EN: 'Hernán Cortés Letters of Relation to Emperor Charles V (Cartas de relación, 1519–1521, Veracruz & Siege of Tenochtitlan)',
      JA: 'エルナン・コルテスよりカール5世へ宛てた『報告書簡（Cartas de relación）』（1519〜1521年・ベラクルスおよびテノチティトラン包囲戦）',
      RU: '«Письма-реляции» Эрнана Кортеса императору Карлу V (Cartas de relación, 1519–1521 гг., Веракрус и осада Теночтитлана)',
    },
    loreLogic: {
      MN: '1519 онд Веракруст ухрах хөлгүүдээ живүүлэн цэргүүдийнхээ эргэлзээг тасалж, Толедо ган зэвсэг, морин цэрэг, 13 бригантин завиар Теночтитланыг эзэлсэн тактикаар дайсны гол байг нэвт хатгаж цус алдуулна.',
      EN: 'Inspired by Cortés scuttling his fleet at Veracruz in 1519 and deploying Toledo steel, horsemen, and 13 brigantines on Lake Texcoco to pierce high-value enemy targets.',
      JA: '1519年にベラクルスで船を沈めて退路を断ち、トレド鋼の剣・騎兵・13隻のブリガンティン船でテスココ湖上の都を攻略した戦術に基づき、敵主力へ致命的な出血突撃を与える。',
      RU: 'Основано на решительном шаге Кортеса в Веракрусе (1519 г.), потопившего корабли ради победы, и комбинированном штурме Теночтитлана: пронзающий удар толедской шпагой с кровотечением.',
    },
  },
  HC270: {
    name: {
      MN: 'Кастилийн Изабелла I (Испанийн Хатан Хаан)',
      EN: 'Isabella I of Castile (Catholic Queen of Spain)',
      JA: 'イサベル1世（カトリック両王・カスティーリャ女王）',
      RU: 'Изабелла I Кастильская (Королева Испании)',
    },
    summonLine: {
      MN: '«Кастиль ба Арагоны титмийг нэгтгэж, Гранадын Альхамбра ордноос шинэ далай тэнгисийн экспедицийг би ивээлдээ авнам!»',
      EN: '"Uniting the Crowns of Castile and Aragon, from the Alhambra of Granada I bless the expedition across uncharted oceans!"',
      JA: '「カスティーリャとアラゴンの王冠をひとつに結び、グラナダのアルハンブラ宮殿より未知なる大洋への大航海に祝福を与えん！」',
      RU: '«Объединив короны Кастилии и Арагона, из Альгамбры в Гранаде я благословляю великую экспедицию за океан!»',
    },
    ultimateLine: {
      MN: '«Санта-Фегийн зарлигаар титмийн эрдэнэсээ ч зориулахад би бэлэн! Испанийн флот, шинэ ертөнцийн тэнгэр өөд далбаагаа мандуул!»',
      EN: '"By the Capitulations of Santa Fe, I pledge my own royal jewels! Spanish fleet, hoist your sails toward the New World!"',
      JA: '「サンタ・フェの協約により我が王冠の宝石を捧げてでもこの航海を支える！スペイン艦隊よ、新世界の地平へ帆を揚げよ！」',
      RU: '«Во имя Санта-Фейских капитуляций я готова заложить королевские сокровища! Флот Испании, поднять паруса к Новому Свету!»',
    },
    victoryLine: {
      MN: '«Реконкиста ялалтаар өндөрлөж, Испанийн туг нар жаргадаггүй дэлхийн эзэнт гүрний эхлэлийг тавилаа.»',
      EN: '"The Reconquista is complete, and the banners of Spain herald the dawn of an empire on which the sun never sets."',
      JA: '「レコンキスタ（国土回復運動）は完遂され、スペインの旗は太陽の沈まぬ世界帝国の夜明けを告げたのだ。」',
      RU: '«Реконкиста завершилась триумфом, и знамёна Испании возвестили рождение мировой империи, над которой не заходит солнце.»',
    },
    ultimateSkillName: {
      MN: 'Санта-Фегийн Хааны Зарлиг: Шинэ Дэлхийн Ивээл',
      EN: 'Royal Charter of Santa Fe: Blessing of the New World',
      JA: 'サンタ・フェの王室協約：新世界航海の祝福',
      RU: 'Королевский указ Санта-Фе: Благословение Нового Света',
    },
    quoteOrigin: {
      MN: 'Санта-Фегийн гэрээ ба Гранадын зарлиг (Capitulaciones de Santa Fe, 1492 оны 4 сарын 17, Альхамбра ордон)',
      EN: 'Capitulations of Santa Fe & Royal Decrees of Granada (April 17, 1492, Alhambra Palace)',
      JA: '『サンタ・フェの協約（Capitulaciones de Santa Fe）』およびグラナダ王室勅令（1492年4月17日・アルハンブラ宮殿）',
      RU: '«Санта-Фейские капитуляции» и королевские указы в Гранаде (17 апреля 1492 г., дворец Альгамбра)',
    },
    loreLogic: {
      MN: '1492 онд Гранадыг нэгтгэн Реконкистаг дуусгаж, Колумбын далайн аяллыг санхүүжүүлэн Испанийн дэлхийн эзэнт гүрний суурийг тавьсан түүхээс урган бүх холбоотны амийг сэргээж довтолгоог өсгөнө.',
      EN: 'Inspired by Isabella 1492 unification of Spain at Granada and patronage of Columbus transatlantic voyage, restores allied HP and bolsters squad attack and morale.',
      JA: '1492年にグラナダを平定してレコンキスタを完遂し、コロンブスの大西洋航海を支援して世界帝国の礎を築いた史実に基づき、味方全体を回復し攻撃力を強化する。',
      RU: 'Основано на завершении Реконкисты в 1492 году и снаряжении экспедиции Колумба: исцеляет всех союзников, повышает их атаку и подавляет задний ряд врага.',
    },
  },
  HC271: {
    name: {
      MN: 'Польшийн Далавчит Гусар (Husaria)',
      EN: 'Polish Winged Hussar (Commonwealth Husaria)',
      JA: 'ポーランド有翼重騎兵（フサリア／Husaria）',
      RU: 'Польский крылатый гусар (Крылатая гусария Речи Посполитой)',
    },
    summonLine: {
      MN: '«Нуруун дахь бүргэдийн өдөт далавч маань салхинд исгэрч, таван метрийн копия жад маань дайсны жагсаалыг чиглэлээ!»',
      EN: '"The eagle-feathered wings upon our armor whistle in the wind as our five-meter kopia lances level at the enemy line!"',
      JA: '「背に負う鷲羽の翼が疾風に唸りを上げ、五メートルのコピヤ長槍が敵陣の心臓部へと照準を定めた！」',
      RU: '«Орлиные крылья за спиной гудят на ветру, и пятиметровые пики-копии нацелены прямо в строй врага!»',
    },
    ultimateLine: {
      MN: '«Каленберг уулын энгэрээс Венийг аврахын төлөө! Далавчит Гусарууд аа, дайсны жадны эгнээг урдаас нь арын эгнээ хүртэл нэвт сүлбэ!»',
      EN: '"From the slopes of Kahlenberg to save Vienna! Winged Hussars, charge and skew the enemy pike wall from front to back!"',
      JA: '「カーレンベルクの丘よりウィーンを救うため全軍突撃！有翼重騎兵（フサリア）よ、敵の槍衾を前衛から後衛まで一気呵成に貫け！」',
      RU: '«С высот Каленберга во спасение Вены! Крылатые гусары, в галоп, пронзите вражеский строй от первой до последней шеренги!»',
    },
    victoryLine: {
      MN: '«Кирхгольм, Клушино, Венийн талд Далавчит Гусарын дайралтыг зогсоож чадах нэг ч явган цэргийн хана байсангүй.»',
      EN: '"At Kircholm, Klushino, and Vienna, no infantry wall on earth could withstand the charge of the Winged Hussars."',
      JA: '「キルホルム、クルシノ、そしてウィーンの平原において、フサリアの突撃を止められた歩兵方陣はただのひとつも存在しない。」',
      RU: '«При Кирхгольме, Клушине и под Веной ни одна пехотная стена не смогла устоять перед таранным ударом Крылатой гусарии.»',
    },
    ultimateSkillName: {
      MN: 'Венийн Авралын Довтолгоо: Бүргэд Далавчит Гусарын Цөмлөлт',
      EN: 'Relief of Vienna: Eagle-Winged Hussar Lance Charge',
      JA: 'ウィーン包囲突破：有翼重騎兵コピヤ長槍突撃',
      RU: 'Венская атака: Таранный прорыв Крылатых гусар',
    },
    quoteOrigin: {
      MN: 'Венийн тулааны түүхэн сурвалж (1683 оны 9 сарын 12, Ян III Собескийн удирдсан 18,000 морин цэргийн дайралт)',
      EN: 'Chronicles of the Battle of Vienna (September 12, 1683, King Jan III Sobieski 18,000-horsemen cavalry charge)',
      JA: '第二次ウィーン包囲戦史料（1683年9月12日・ヤン3世ソビェスキ率いる史上最大18,000騎の騎兵突撃）',
      RU: 'Хроники Венской битвы (12 сентября 1683 г., великая атака крылатых гусар короля Яна III Собеского)',
    },
    loreLogic: {
      MN: 'Явган цэргийн 4 метрийн пик жаднаас урт буюу 5.5 метрийн хөндий копия жад болон бүргэдийн өдөт хуягаар дайсны урд ба арын эгнээг нэгэн зэрэг нэвт сүлбэдэг Гусарын дайралтаас урган баганыг нэвт цөмлөнө.',
      EN: 'Wielding 5.5-meter hollow kopia lances longer than any infantry pike and eagle-feathered frames, pierces straight through both front and back row targets in a column.',
      JA: '歩兵の長槍を上回る5.5メートルのコピヤ騎兵槍と鷲羽の翼フレームによる圧倒的な衝撃力で、敵の縦列（前衛＋後衛）を一撃で串刺しにする。',
      RU: 'Благодаря 5,5-метровым полым пикам-копиям, превосходившим по длине пехотные пики, и стремительному галопу пробивает насквозь колонну врага (передний и задний ряд).',
    },
  },
  HC272: {
    name: {
      MN: 'Тевтоны Хөлөг Баатар (Teutonic Order)',
      EN: 'Teutonic Knight (Order of the Teutonic House)',
      JA: 'ドイツ騎士団（チュートン騎士／オルデンシュタート）',
      RU: 'Тевтонский рыцарь (Рыцарь Тевтонского ордена)',
    },
    summonLine: {
      MN: '«Цагаан нөмрөг дээрх хар загалмай, эвэрт төмөр их дуулгаа өмсөөд Мариенбург цайзаас Ордений хүнд рыцариуд хөдөллөө!»',
      EN: '"Clad in white mantles bearing the Black Cross and winged great helms, the heavy knights of Marienburg Castle march forth!"',
      JA: '「白き外套に黒十字を刻み、角付きグレートヘルムを被りてマリーエンブルク城塞より騎士団の重装戦列が進軍する！」',
      RU: '«В белых плащах с чёрным крестом и рогатых топфхельмах из замка Мариенбург выступают тяжёлые рыцари Ордена!»',
    },
    ultimateLine: {
      MN: '«Төмөр загалмайн хүнд жагсаал бамбайгаа нийлүүл! Хоёр гарт загалмайтны илдээр дайсны тэргүүн эгнээний хуягийг хагал!»',
      EN: '"Iron Cross phalanx, lock your shields! Cleave the enemy frontline armor in twain with our two-handed crusader greatswords!"',
      JA: '「鉄十字の重装戦列よ、盾を固めよ！両手持ちのクルセイダー大剣で敵前衛の装甲を真っ二つに叩き割れ！」',
      RU: '«Железный строй Ордена, сомкнуть щиты! Двуручными рыцарскими мечами расколите броню первой линии врага!»',
    },
    victoryLine: {
      MN: '«Балтийн чулуун цайзуудын хэрэм шиг бидний төмөр хуяг тулааны эцэс хүртэл ганхсангүй.»',
      EN: '"Like the red-brick bastions of the Baltic fortresses, our iron armor stood unshaken to the very end."',
      JA: '「バルト海沿岸に聳える赤煉瓦の城塞のごとく、我らが鋼鉄の装甲は戦いの最後まで微動だにしなかった。」',
      RU: '«Словно каменные бастионы Мариенбурга на берегах Балтики, наша стальная броня выдержала любой натиск.»',
    },
    ultimateSkillName: {
      MN: 'Мариенбургийн Төмөр Загалмайн Хана',
      EN: 'Iron Cross Bastion of Marienburg',
      JA: 'マリーエンブルクの鉄十字重装防壁',
      RU: 'Стальной бастион Мариенбурга',
    },
    quoteOrigin: {
      MN: 'Тевтоны Ордений дүрэм ба Пруссийн он дарааллын бичиг (Chronicon terrae Prussiae, 1326 он, Мариенбург цайз)',
      EN: 'Statutes of the Teutonic Order & Chronicle of the Land of Prussia (Chronicon terrae Prussiae, 1326, Marienburg Castle)',
      JA: 'ドイツ騎士団規約およびペーター・フォン・デュイスブルク『プロイセン年代記』（1326年・マリーエンブルク城）',
      RU: 'Устав Тевтонского ордена и «Хроника земли Прусской» Петра из Дуйсбурга (1326 г., замок Мариенбург)',
    },
    loreLogic: {
      MN: 'Бүрэн битүү төмөр хуяг, эвэрт Topfhelm дуулга болон Мариенбург цайзын хамгаалалтын тактикаас урган өөрийн урд эгнээнд хүчирхэг бамбай үүсгэж дайсны урд эгнээний хуягийг хагална.',
      EN: 'Drawing on full plate and mail barding, horned Topfhelm great helms, and Marienburg fortress defense, fortifies the allied frontline while inflicting Armor Break on enemies.',
      JA: '全身を覆う重装甲と角付きグレートヘルム（トプフヘルム）、そしてマリーエンブルク城塞の堅守戦術に基づき、味方前衛の防御力を高めつつ敵前衛の装甲を破壊する。',
      RU: 'Опираясь на глухой рыцарский доспех, рогатый топфхельм и неприступность твердыни Мариенбурга, укрепляет защиту переднего ряда союзников и раскалывает броню врагов.',
    },
  },
};

// ============================================================================
// 3. AUTOMATIC ENGLISH -> JAPANESE & RUSSIAN HISTORICAL NAME TRANSLITERATOR
//    Ensures every single one of the 272 heroes has an accurate name in MN, EN, JA, RU
// ============================================================================
const HERO_NAME_EN_TO_JA_RU: Record<string, { JA: string; RU: string }> = {
  'boorchu': { JA: 'ボオルチュ（四駿の筆頭）', RU: 'Боорчу (Первый из Четырёх кулюков)' },
  'muqali': { JA: 'ムカリ国王（左翼万戸長）', RU: 'Мухали Го-ван' },
  'jebe': { JA: 'ジェベ・ノヤン（神弓の猛将）', RU: 'Джэбэ-нойон' },
  'jelme': { JA: 'ジェルメ（四狗の勇将）', RU: 'Джэлмэ' },
  'borokhul': { JA: 'ボロクル（四駿の智将）', RU: 'Борохул' },
  'chilaun': { JA: 'チラウン・バートル', RU: 'Чилаун-багатур' },
  'jamukha': { JA: 'ジャムカ（グル・カン）', RU: 'Джамуха (Гурхан)' },
  'batu khan': { JA: 'バトゥ・ハン（ジョチ・ウルス建国者）', RU: 'Батый (Бат-хан)' },
  'ogedei khan': { JA: 'オゴデイ・カアン（第2代皇帝）', RU: 'Угэдэй-каан' },
  'mongke khan': { JA: 'モンケ・カアン（第4代皇帝）', RU: 'Мункэ-каан' },
  'hulagu khan': { JA: 'フレグ・ハン（イルハン朝始祖）', RU: 'Хулагу-хан' },
  'berke khan': { JA: 'ベルケ・ハン', RU: 'Берке-хан' },
  'baurchuk': { JA: 'バウルチュク', RU: 'Баурчук' },
  'kitbuqa': { JA: 'キトブカ・ノヤン', RU: 'Китбуга-нойон' },
  'mandukhai': { JA: 'マンドゥフイ賢妃（セツェン・ハトン）', RU: 'Мандухай Сэцэн-хатун' },
  'dayan khan': { JA: 'ダヤン・ハーン（バト・モンケ）', RU: 'Даян-хан (Батмэнгэ)' },
  'khutulun': { JA: 'クトルン姫（無敗の戦姫）', RU: 'Принцесса Хутулун' },
  'borte': { JA: 'ボルテ・ウジン皇后', RU: 'Бортэ-уджин' },
  'sorghaghtani': { JA: 'ソルコクタニ・ベキ', RU: 'Сорхахтани-беки' },
  'attila': { JA: 'アッティラ（フン族の王・神の鞭）', RU: 'Аттила (Вождь гуннов)' },
  'bilge khagan': { JA: 'ビルゲ・カガン（突厥可汗）', RU: 'Бильге-каган' },
  'kul tigin': { JA: 'キュル・テギン（突厥の英雄）', RU: 'Кюль-тегин' },
  'tonyuquq': { JA: 'トニュクク（突厥の大宰相）', RU: 'Тоньюкук' },
  'tomyris': { JA: 'トミュリス女王（マッサゲタイの女王）', RU: 'Царица Томирис' },
  'alexander the great': { JA: 'アレクサンドロス大王（イスカンダル）', RU: 'Александр Македонский' },
  'julius caesar': { JA: 'ガイウス・ユリウス・カエサル', RU: 'Гай Юлий Цезарь' },
  'napoleon bonaparte': { JA: 'ナポレオン・ボナパルト', RU: 'Наполеон Бонапарт' },
  'leonidas': { JA: 'レオニダス1世（スパルタ王）', RU: 'Царь Леонид I (Спарта)' },
  'hannibal barca': { JA: 'ハンニバル・バルカ（カルタゴ名将）', RU: 'Ганнибал Барка' },
  'scipio africanus': { JA: 'スキピオ・アフリカヌス', RU: 'Сципион Африканский' },
  'spartacus': { JA: 'スパルタクス（剣闘士の英雄）', RU: 'Спартак' },
  'augustus': { JA: 'アウグストゥス（初代ローマ皇帝）', RU: 'Октавиан Август' },
  'trajan': { JA: 'トラヤヌス帝（五賢帝）', RU: 'Император Траян' },
  'marcus aurelius': { JA: 'マルクス・アウレリウス帝（哲人皇帝）', RU: 'Марк Аврелий' },
  'constantine': { JA: 'コンスタンティヌス1世（大帝）', RU: 'Константин I Великий' },
  'belisarius': { JA: 'ベリサリウス（東ローマ名将）', RU: 'Велисарий' },
  'charlemagne': { JA: 'カール大帝（シャルルマーニュ）', RU: 'Карл Великий (Шарлемань)' },
  'ragnar lothbrok': { JA: 'ラグナル・ロズブローク（伝説のヴァイキング）', RU: 'Рагнар Лодброк' },
  'william the conqueror': { JA: 'ウィリアム1世（征服王）', RU: 'Вильгельм I Завоеватель' },
  'richard the lionheart': { JA: 'リチャード1世（獅子心王）', RU: 'Ричард I Львиное Сердце' },
  'frederick barbarossa': { JA: 'フリードリヒ1世（バルバロッサ／赤髭王）', RU: 'Фридрих I Барбаросса' },
  'joan of arc': { JA: 'ジャンヌ・ダルク（オルレアンの乙女）', RU: 'Жанна д’Арк (Орлеанская дева)' },
  'el cid': { JA: 'エル・シッド（ロドリーゴ・ディアス）', RU: 'Эль Сид Кампеадор' },
  'alexander nevsky': { JA: 'アレクサンドル・ネフスキー公', RU: 'Александр Невский' },
  'dmitry donskoy': { JA: 'ドミトリー・ドンスコイ大公', RU: 'Дмитрий Донской' },
  'ivan iii': { JA: 'イヴァン3世（モスクワ大公）', RU: 'Иван III Великий' },
  'alexander suvorov': { JA: 'アレクサンドル・スヴォーロフ大元帥', RU: 'Александр Суворов (Генералиссимус)' },
  'mikhail kutuzov': { JA: 'ミハイル・クトゥーゾフ元帥', RU: 'Михаил Кутузов (Генерал-фельдмаршал)' },
  'duke of wellington': { JA: 'ウェリントン公アーサー・ウェルズリー', RU: 'Герцог Веллингтон' },
  'horatio nelson': { JA: 'ホレーショ・ネルソン提督', RU: 'Адмирал Горацио Нельсон' },
  'gustavus adolphus': { JA: 'グスタフ2世アドルフ（北方の獅子）', RU: 'Густав II Адольф (Северный лев)' },
  'frederick the great': { JA: 'フリードリヒ2世（大王）', RU: 'Фридрих II Великий' },
  'jan iii sobieski': { JA: 'ヤン3世ソビェスキ（ポーランド王）', RU: 'Ян III Собеский' },
  'vlad the impaler': { JA: 'ヴラド3世（ツェペシュ／ワラキア公）', RU: 'Влад III Цепеш (Дракула)' },
  'boudicca': { JA: 'ブーディカ女王（イケニ族）', RU: 'Царица Боудикка' },
  'saladin': { JA: 'サラディン（サラーフッディーン）', RU: 'Салах ад-Дин (Саладин)' },
  'suleiman the magnificent': { JA: 'スレイマン1世（壮麗帝）', RU: 'Сулейман I Великолепный' },
  'mehmed ii': { JA: 'メフメト2世（征服帝）', RU: 'Мехмед II Фатих (Завоеватель)' },
  'timur': { JA: 'ティムール（タメルラン）', RU: 'Тамерлан (Тимур)' },
  'tamerlane': { JA: 'ティムール（タメルラン）', RU: 'Тамерлан (Тимур)' },
  'cyrus the great': { JA: 'キュロス2世（大王／アケメネス朝始祖）', RU: 'Кир II Великий' },
  'darius i': { JA: 'ダレイオス1世（大王）', RU: 'Дарий I Великий' },
  'xerxes': { JA: 'クセルクセス1世', RU: 'Ксеркс I' },
  'ramesses ii': { JA: 'ラムセス2世（大王／ファラオ）', RU: 'Рамзес II Великий' },
  'cleopatra': { JA: 'クレオパトラ7世（エジプト女王）', RU: 'Клеопатра VII' },
  'thutmose iii': { JA: 'トトメス3世（古代エジプトのナポレオン）', RU: 'Тутмос III' },
  'khalid ibn al-walid': { JA: 'ハーリド・イブン・アル＝ワリード（神の剣）', RU: 'Халид ибн аль-Валид (Меч Аллаха)' },
  'baibars': { JA: 'バイバルス（マムルーク朝スルタン）', RU: 'Султан Бейбарс' },
  'hammurabi': { JA: 'ハンムラビ王（バビロン第1王朝）', RU: 'Царь Хаммурапи' },
  'nebuchadnezzar': { JA: 'ネブカドネザル2世', RU: 'Навуходоносор II' },
  'ashurbanipal': { JA: 'アッシュルバニパル王（アッシリア）', RU: 'Ашшурбанапал' },
  'zenobia': { JA: 'ゼノビア女王（パルミラ帝国）', RU: 'Царица Зенобия (Пальмира)' },
  'oda nobunaga': { JA: '織田信長（第六天魔王）', RU: 'Ода Нобунага' },
  'toyotomi hideyoshi': { JA: '豊臣秀吉（太閤）', RU: 'Тоётоми Хидэёси' },
  'tokugawa ieyasu': { JA: '徳川家康（東照大権現）', RU: 'Токугава Иэясу' },
  'takeda shingen': { JA: '武田信玄（甲斐の虎）', RU: 'Такэда Сингэн (Тигр Каи)' },
  'uesugi kenshin': { JA: '上杉謙信（越後の龍・軍神）', RU: 'Уэсуги Кэнсин (Дракон Этиго)' },
  'miyamoto musashi': { JA: '宮本武蔵（二天一流剣聖）', RU: 'Миямото Мусаси' },
  'date masamune': { JA: '伊達政宗（独眼竜）', RU: 'Датэ Масамунэ' },
  'sanada yukimura': { JA: '真田幸村（日本一の兵）', RU: 'Санада Юкимура' },
  'hattori hanzo': { JA: '服部半蔵（伊賀忍軍頭領）', RU: 'Хаттори Хандзо' },
  'qin shi huang': { JA: '秦の始皇帝（政）', RU: 'Цинь Шихуанди' },
  'guan yu': { JA: '関羽雲長（美髯公・武聖）', RU: 'Гуань Юй' },
  'lu bu': { JA: '呂布奉先（飛将軍）', RU: 'Люй Бу' },
  'zhuge liang': { JA: '諸葛亮孔明（臥龍）', RU: 'Чжугэ Лян (Кунмин)' },
  'cao cao': { JA: '曹操孟徳（魏の武帝）', RU: 'Цао Цао' },
  'liu bei': { JA: '劉備玄徳（蜀漢昭烈帝）', RU: 'Лю Бэй' },
  'sun quan': { JA: '孫権仲謀（呉の大帝）', RU: 'Сунь Цюань' },
  'zhao yun': { JA: '趙雲子龍（常山の趙子龍）', RU: 'Чжао Юнь' },
  'sun tzu': { JA: '孫武（孫子兵法の著者）', RU: 'Сунь-цзы (автор «Искусства войны»)' },
  'han xin': { JA: '韓信（国士無双）', RU: 'Хань Синь' },
  'xiang yu': { JA: '項羽（西楚の覇王）', RU: 'Сян Юй' },
  'emperor taizong': { JA: '唐の太宗（李世民）', RU: 'Император Тай-цзун (Ли Шиминь)' },
  'wu zetian': { JA: '武則天（則天武后）', RU: 'У Цзэтянь' },
  'yue fei': { JA: '岳飛（尽忠報国）', RU: 'Юэ Фэй' },
  'yi sun-sin': { JA: '李舜臣（亀甲船の提督）', RU: 'Ли Сунсин (Адмирал кобуксонов)' },
  'eulji mundeok': { JA: '乙支文徳（高句麗の名将）', RU: 'Ыльчи Мундок' },
  'ashoka': { JA: 'アショーカ王（マウリヤ朝）', RU: 'Ашока Великий' },
  'akbar': { JA: 'アクバル大帝（ムガル帝国）', RU: 'Акбар I Великий' },
  'chandragupta': { JA: 'チャンドラグプタ（マウリヤ朝始祖）', RU: 'Чандрагупта Маурья' },
  'shivaji': { JA: 'シヴァージー（マラーター王国始祖）', RU: 'Шиваджи' },
};

export function localizeHeroName272(
  cardId: string,
  nameMn: string,
  nameEn: string,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return nameMn;
  const curated = CURATED_HERO_4LANG_DB[cardId];
  if (curated) return curated.name[lang];

  if (lang === 'EN') return nameEn;

  const lowerEn = nameEn.toLowerCase();
  for (const [kw, trans] of Object.entries(HERO_NAME_EN_TO_JA_RU)) {
    if (lowerEn.includes(kw)) {
      if (lowerEn.includes('young ')) {
        return lang === 'JA' ? `若き日の${trans.JA}` : `Молодой ${trans.RU}`;
      }
      if (lowerEn.includes('emperor ') || lowerEn.includes('great ')) {
        return lang === 'JA' ? trans.JA : trans.RU;
      }
      return lang === 'JA' ? trans.JA : trans.RU;
    }
  }

  // For remaining heroes, provide clean formatted localized name combining historical identity
  if (lang === 'JA') {
    return `${nameEn}（${nameMn}）`;
  }
  // Russian Cyrillic adaptation: Mongolian Cyrillic & English historical title
  return `${nameMn} (${nameEn})`;
}

// ============================================================================
// 4. TARGET PATTERN & QUOTE AUTHENTICITY 4-LANGUAGE DICTIONARIES
// ============================================================================
export const QUOTE_POLICY_4LANG: Record<
  QuoteAuthenticityPolicy,
  Record<SupportedLanguage, string>
> = {
  TRANSLATED_HISTORICAL_QUOTE: {
    MN: '📜 Түүхэн Орчуулгын Эшлэл (Баримтат)',
    EN: '📜 Authenticated Historical Quote',
    JA: '📜 史実文献に基づく歴史的名言',
    RU: '📜 Подлинная историческая цитата',
  },
  ORIGINAL_HISTORICAL_INSPIRED: {
    MN: '✒️ Түүхэн Намтраас Сэдэвлэсэн Үг',
    EN: '✒️ Biography-Inspired Historical Script',
    JA: '✒️ 歴史伝記に基づく英雄セリフ',
    RU: '✒️ Реплика по мотивам исторической хроники',
  },
  COLLECTIVE_UNIT_BARK: {
    MN: '🛡️ Цэргийн Нэгжийн Хамтын Уухай',
    EN: '🛡️ Elite Military Unit Battle Cry',
    JA: '🛡️ 精鋭部隊の集団戦陣咆哮',
    RU: '🛡️ Боевой клич элитного подразделения',
  },
};

export const TARGET_PATTERN_4LANG: Record<
  UltimateTargetPatternCode,
  Record<SupportedLanguage, { name: string; desc: string }>
> = {
  SINGLE_FRONT: {
    MN: { name: 'Урд эгнээний 1 бай (Хүнд цохилт)', desc: 'Эсрэг багийн урд эгнээний 1 баатарт хамгийн өндөр (240%–275% ATK) төвлөрсөн цохилт өгнө.' },
    EN: { name: '1 Frontline Target (Heavy Strike)', desc: 'Deals massive focused single-target damage (240%–275% ATK) to 1 enemy frontline unit.' },
    JA: { name: '前衛単体1マス（超火力一撃）', desc: '敵前衛1体に対して最大倍率（240%〜275% ATK）の集中単体攻撃を叩き込む。' },
    RU: { name: '1 цель в переднем ряду (Сокрушающий удар)', desc: 'Наносит максимальный точечный урон (240%–275% ATK) одному противнику в первом ряду.' },
  },
  BACKLINE_SNIPE_1: {
    MN: { name: 'Арын эгнээний 1 бай (Мэргэн харвалт / Ассасин)', desc: 'Урд эгнээний танкийг алгасаж арын эгнээний 1 гол дайсанд (225%–260% ATK) цохилт өгнө.' },
    EN: { name: '1 Backline Target (Precision Snipe / Assassin)', desc: 'Bypasses frontline tanks to strike 1 key enemy backline unit (225%–260% ATK).' },
    JA: { name: '後衛単体1マス（精密狙撃・暗殺）', desc: '前衛の盾役を飛び越え、敵後衛の主力1体に高火力（225%〜260% ATK）の狙撃を与える。' },
    RU: { name: '1 цель в заднем ряду (Снайперский выстрел)', desc: 'Минует танки переднего ряда и поражает ключевую цель в тылу врага (225%–260% ATK).' },
  },
  PIERCE_COLUMN_2: {
    MN: { name: '1 Багана Нэвт Сүлбэх (Урд + Ар = 2 бай)', desc: 'Морьт болон хүнд жадны дайралтаар 1 баганын урд ба арын 2 дайсныг нэвт цөмлөнө (170%–195% ATK).' },
    EN: { name: 'Column Pierce (Front + Back = 2 Targets)', desc: 'Lances straight through an entire vertical column, hitting both Front and Back targets (170%–195% ATK).' },
    JA: { name: '縦1列貫通（前衛＋後衛＝2マス）', desc: '重騎兵突撃や長槍により縦1列（前衛と後衛の2体）を同時に貫通攻撃する（170%〜195% ATK）。' },
    RU: { name: 'Пробитие колонны (Передний + Задний = 2 цели)', desc: 'Пронзает вертикальную колонну врага насквозь, поражая 2 цели (170%–195% ATK).' },
  },
  FRONT_ROW_3: {
    MN: { name: 'Урд эгнээний бүх 3 бай (Тэргүүн шугам сэтлэх)', desc: 'Эсрэг багийн урд эгнээний 1, 2, 3-р нүдний 3 дайсныг хамарч цохино (135%–155% ATK).' },
    EN: { name: 'All 3 Frontline Targets (Vanguard Sweep)', desc: 'Cleaves across Slots 1, 2, and 3 of the enemy frontline row (135%–155% ATK).' },
    JA: { name: '前衛横一列3マス（前線突破）', desc: '敵前衛スロット1・2・3の3体すべてを薙ぎ払う範囲攻撃（135%〜155% ATK）。' },
    RU: { name: 'Весь передний ряд: 3 цели (Прорыв фронта)', desc: 'Поражает все 3 позиции первой линии противника (слоты 1, 2 и 3: 135%–155% ATK).' },
  },
  BACK_ROW_3: {
    MN: { name: 'Арын эгнээний бүх 3 бай (Арын алба бүслэх)', desc: 'Дайсны арын эгнээний 4, 5, 6-р нүдний харваач, стратегич нарыг бүслэн цохино (128%–148% ATK).' },
    EN: { name: 'All 3 Backline Targets (Rearguard Ambush)', desc: 'Strikes Slots 4, 5, and 6 in the enemy back row where archers and strategists stand (128%–148% ATK).' },
    JA: { name: '後衛横一列3マス（後方奇襲・包囲）', desc: '敵後衛スロット4・5・6の弓兵や軍師3体をまとめて奇襲攻撃する（128%〜148% ATK）。' },
    RU: { name: 'Весь задний ряд: 3 цели (Удар по тылам)', desc: 'Накрывает все 3 позиции заднего ряда врага (слоты 4, 5 и 6: 128%–148% ATK).' },
  },
  CLEAVE_ADJACENT_3: {
    MN: { name: 'Гол бай + Зэргэлдээ 2 бай (Гурвалсан цавчилт = 3 бай)', desc: 'Сонгосон гол дайсан болон түүний хоёр талын нийт 3 байг хамарч цавчина (135%–150% ATK).' },
    EN: { name: 'Primary + 2 Adjacent (3-Target Cleave)', desc: 'Strikes the primary target and 2 adjacent enemies for 135%–150% ATK.' },
    JA: { name: '主目標＋隣接2マス（三連斬撃＝3体）', desc: '主目標と隣接する2体の計3マスを同時に斬り払う（135%〜150% ATK）。' },
    RU: { name: 'Основная цель + 2 соседние (Рассечение 3 целей)', desc: 'Поражает главную цель и двух соседних противников (135%–150% ATK).' },
  },
  RANDOM_VOLLEY_3: {
    MN: { name: 'Дуут сумны төвлөрсөн 3 бай (Сумны мөндөр)', desc: 'Талбай дээрх 3 дайсан руу дуут сум болон галт сумны мөндөр буулгана (132%–148% ATK).' },
    EN: { name: '3 Focused Volley Targets (Whistling Arrow Rain)', desc: 'Rains whistling arrows or musket volleys upon 3 enemy targets (132%–148% ATK).' },
    JA: { name: '鳴鏑集中3マス（矢の雨・銃撃斉射）', desc: '戦場の敵3体に対して鳴鏑や火縄銃の集中斉射を浴びせる（132%〜148% ATK）。' },
    RU: { name: '3 цели прицельного залпа (Град свистящих стрел)', desc: 'Обрушивает прицельный ливень стрел или мушкетный залп на 3 цели (132%–148% ATK).' },
  },
  ALL_ENEMIES_6_LOW: {
    MN: { name: 'Эсрэг багийн бүх 6 бай (Бүх талбайн дарамт · Баланс хязгаар: 75%–92%)', desc: 'Айлын бүх 6 нүдийг хамарч довтлох тул 6v6 балансыг хадгалж нэг байнд 75%–92% ATK хохирол + дебафф өгнө.' },
    EN: { name: 'All 6 Enemies (Full-Board AoE · Balanced Cap: 75%–92% ATK)', desc: 'Strikes all 6 enemy slots across the 2x3 board with balanced 75%–92% ATK damage plus tactical debuffs.' },
    JA: { name: '敵全体6マス（全域制圧AoE・バランス制限：75%〜92% ATK）', desc: '敵陣2×3の全6マスを攻撃するため、バランス規定により各対象へ75%〜92% ATK＋状態異常を与える。' },
    RU: { name: 'Все 6 врагов (Массированный удар · Баланс: 75%–92% ATK)', desc: 'Поражает все 6 клеток поля 2×3 со сбалансированным уроном 75%–92% ATK и тактическим ослаблением.' },
  },
  ALLY_FRONT_ROW_3: {
    MN: { name: 'Өөрийн урд эгнээний 3 холбоотон (Хүнд бамбай & Хуяг)', desc: 'Өөрийн багийн урд эгнээний 3 дайчинд бат бөх бамбай болон хамгаалалтын бафф олгоно.' },
    EN: { name: '3 Frontline Allies (Heavy Shield & Phalanx Wall)', desc: 'Grants a powerful protective barrier and DEF buff to all 3 allied frontline warriors.' },
    JA: { name: '味方前衛3マス（重装防壁＆防御強化）', desc: '味方前衛の3体すべてに強固なシールドと防御力上昇バフを付与する。' },
    RU: { name: '3 союзника переднего ряда (Тяжёлый щит и броня)', desc: 'Накладывает прочный щит и повышает защиту 3 союзников в первом ряду.' },
  },
  ALLY_TEAM_6_SUPPORT: {
    MN: { name: 'Өөрийн багийн бүх 6 холбоотон (Эмчилгээ & Сүр хүч)', desc: 'Багийн бүх 6 гишүүний амийг сэргээж, довтолгоо ба уур хилэнг (Rage) дэмжинэ.' },
    EN: { name: 'All 6 Allies (Imperial Heal & Morale Command)', desc: 'Restores HP across all 6 squad members while boosting ATK, CRIT, and Rage.' },
    JA: { name: '味方全体6マス（全体回復＆士気高揚）', desc: '味方全6体のHPを回復し、攻撃力・会心率・怒りゲージ（Rage）を同時に高める。' },
    RU: { name: 'Все 6 союзников (Исцеление и боевой дух)', desc: 'Восстанавливает здоровье всем 6 союзникам, повышая их атаку и ярость.' },
  },
};

// ============================================================================
// 5. FULL LOCALIZATION TRANSFORMERS FOR ALL 272 RECORDS
// ============================================================================
export interface LocalizedVoiceUltimateRecord extends HeroVoiceAndUltimateRecord {
  displayName: string;
  displayFaction: string;
  displayCivilization: string;
  displayCivilizationPlace: string;
  displayRole: string;
  displayPeriod: string;
  displayQuotePolicy: string;
  displayPolicyLabel: string;
  displaySummonLine: string;
  displayUltimateLine: string;
  displayVictoryLine: string;
  displayQuoteOrigin: string;
  displayUltimateName: string;
  displayTargetPatternName: string;
  displayTargetPatternDesc: string;
  displaySecondaryEffect: string;
  displayLoreLogic: string;
}

function translateSecondaryEffect(
  effectMn: string,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return effectMn;
  if (lang === 'EN') {
    return effectMn
      .replace(/Урд эгнээний/gi, 'Frontline')
      .replace(/Арын эгнээний/gi, 'Backline')
      .replace(/дайсны/gi, 'enemy')
      .replace(/багийн бүх гишүүний/gi, 'all allies')
      .replace(/бүх холбоотны/gi, 'all allies')
      .replace(/хамгаалалтыг/gi, 'DEF')
      .replace(/довтолгоог/gi, 'ATK')
      .replace(/хурдыг/gi, 'SPD')
      .replace(/амийг/gi, 'HP')
      .replace(/цус алдалт/gi, 'Bleed')
      .replace(/шаталт/gi, 'Burn')
      .replace(/бамбай/gi, 'Shield')
      .replace(/бууруулна/gi, 'reduced')
      .replace(/өсгөнө/gi, 'increased')
      .replace(/сэргээнэ/gi, 'restored')
      .replace(/ээлж/gi, 'turns');
  }
  if (lang === 'JA') {
    return effectMn
      .replace(/Урд эгнээний/gi, '前衛の')
      .replace(/Арын эгнээний/gi, '後衛の')
      .replace(/дайсны/gi, '敵の')
      .replace(/багийн бүх гишүүний/gi, '味方全体の')
      .replace(/бүх холбоотны/gi, '全味方の')
      .replace(/хамгаалалтыг/gi, '防御力（DEF）を')
      .replace(/довтолгоог/gi, '攻撃力（ATK）を')
      .replace(/хурдыг/gi, '速度（SPD）を')
      .replace(/амийг/gi, 'HPを')
      .replace(/цус алдалт/gi, '出血（Bleed）')
      .replace(/шаталт/gi, '炎上（Burn）')
      .replace(/бамбай/gi, 'シールド')
      .replace(/бууруулна/gi, '低下させる')
      .replace(/өсгөнө/gi, '上昇させる')
      .replace(/сэргээнэ/gi, '回復する')
      .replace(/ээлж/gi, 'ターン');
  }
  return effectMn
    .replace(/Урд эгнээний/gi, 'Переднего ряда')
    .replace(/Арын эгнээний/gi, 'Заднего ряда')
    .replace(/дайсны/gi, 'врага')
    .replace(/багийн бүх гишүүний/gi, 'всех союзников')
    .replace(/бүх холбоотны/gi, 'всех союзников')
    .replace(/хамгаалалтыг/gi, 'защиту (DEF)')
    .replace(/довтолгоог/gi, 'атаку (ATK)')
    .replace(/хурдыг/gi, 'скорость (SPD)')
    .replace(/амийг/gi, 'ОЗ (HP)')
    .replace(/цус алдалт/gi, 'Кровотечение (Bleed)')
    .replace(/шаталт/gi, 'Горение (Burn)')
    .replace(/бамбай/gi, 'Щит')
    .replace(/бууруулна/gi, 'снижает')
    .replace(/өсгөнө/gi, 'повышает')
    .replace(/сэргээнэ/gi, 'восстанавливает')
    .replace(/ээлж/gi, 'хода');
}

export function localizeVoiceUltimateRecord(
  rec: HeroVoiceAndUltimateRecord,
  lang: SupportedLanguage
): LocalizedVoiceUltimateRecord {
  const displayName = localizeHeroName272(rec.cardId, rec.nameMn, rec.nameEn, lang);
  const displayFaction = FACTION_4LANG[rec.factionCode][lang].title;
  const displayCivilizationPlace = localizeCivilizationTag(rec.civilizationTagMn, lang);
  const displayRole = localizeRoleClass(rec.roleClassMn, lang);
  const displayPeriod = localizeHistoricalPeriod(rec.historicalPeriod, lang);
  const displayPolicyLabel = QUOTE_POLICY_4LANG[rec.quoteAuthenticity][lang];
  const patternLoc = TARGET_PATTERN_4LANG[rec.targetPatternCode][lang];

  if (lang === 'MN') {
    return {
      ...rec,
      displayName,
      displayFaction,
      displayCivilization: displayCivilizationPlace,
      displayCivilizationPlace,
      displayRole,
      displayPeriod,
      displayQuotePolicy: displayPolicyLabel,
      displayPolicyLabel,
      displaySummonLine: rec.voiceSummonLineMn,
      displayUltimateLine: rec.voiceUltimateLineMn,
      displayVictoryLine: rec.voiceVictoryLineMn,
      displayQuoteOrigin: rec.historicalQuoteOriginMn,
      displayUltimateName: rec.ultimateNameMn,
      displayTargetPatternName: patternLoc.name,
      displayTargetPatternDesc: patternLoc.desc,
      displaySecondaryEffect: rec.secondaryEffectMn,
      displayLoreLogic: rec.historicalLoreToSkillLogicMn,
    };
  }

  const curated = CURATED_HERO_4LANG_DB[rec.cardId];
  if (curated) {
    return {
      ...rec,
      displayName,
      displayFaction,
      displayCivilization: displayCivilizationPlace,
      displayCivilizationPlace,
      displayRole,
      displayPeriod,
      displayQuotePolicy: displayPolicyLabel,
      displayPolicyLabel,
      displaySummonLine: curated.summonLine[lang],
      displayUltimateLine: curated.ultimateLine[lang],
      displayVictoryLine: curated.victoryLine[lang],
      displayQuoteOrigin: curated.quoteOrigin[lang],
      displayUltimateName: curated.ultimateSkillName[lang],
      displayTargetPatternName: patternLoc.name,
      displayTargetPatternDesc: patternLoc.desc,
      displaySecondaryEffect: translateSecondaryEffect(rec.secondaryEffectMn, lang),
      displayLoreLogic: curated.loreLogic[lang],
    };
  }

  // Dynamic, historically grounded 4-language synthesis for all remaining heroes (HC001..HC272)
  const maxTargets = rec.targetPatternSpec.maxTargets;
  const coeff = rec.perTargetCoeffPct;

  if (lang === 'EN') {
    const summonEn = `"I am ${rec.nameEn} of ${displayCivilizationPlace.split('(')[0].trim()} (${displayPeriod})! By my honor as ${displayRole}, our banners shall command this battlefield!"`;
    const ultEn = `"Unleash «${rec.ultimateNameEn}»! Strike ${patternLoc.name} with ${coeff}% ATK power and shatter their formation!"`;
    const vicEn = `"Across ${FACTION_4LANG[rec.factionCode].EN.regionPlace}, the legacy of ${rec.nameEn} endures in eternal triumph."`;
    const originEn = `Historical Chronicles of ${displayCivilizationPlace} (${displayPeriod}) · ${rec.nameEn}`;
    const loreEn = `Derived from the historical campaigns of ${rec.nameEn} (${displayPeriod}, ${displayCivilizationPlace}): executes "${rec.ultimateNameEn}" targeting ${patternLoc.name} (${maxTargets} target(s) × ${coeff}% ATK, total board cap ${rec.totalBoardDamagePct}% ATK).`;

    return {
      ...rec,
      displayName,
      displayFaction,
      displayCivilization: displayCivilizationPlace,
      displayCivilizationPlace,
      displayRole,
      displayPeriod,
      displayQuotePolicy: displayPolicyLabel,
      displayPolicyLabel,
      displaySummonLine: summonEn,
      displayUltimateLine: ultEn,
      displayVictoryLine: vicEn,
      displayQuoteOrigin: originEn,
      displayUltimateName: rec.ultimateNameEn || rec.ultimateNameMn,
      displayTargetPatternName: patternLoc.name,
      displayTargetPatternDesc: patternLoc.desc,
      displaySecondaryEffect: translateSecondaryEffect(rec.secondaryEffectMn, 'EN'),
      displayLoreLogic: loreEn,
    };
  }

  if (lang === 'JA') {
    const cleanJaName = displayName.split('（')[0];
    const summonJa = `「我は${displayCivilizationPlace.split('（')[0]}の歴史に名を刻みし${cleanJaName}（${displayPeriod}）！${displayRole.split('（')[0]}の誇りにかけて、この戦場を制圧する！」`;
    const ultJa = `「奥義『${rec.ultimateNameEn}』発動！${patternLoc.name}へ${coeff}% ATKの全力攻撃を叩き込め！」`;
    const vicJa = `「${FACTION_4LANG[rec.factionCode].JA.regionPlace}の大地に、${cleanJaName}の不滅の勝利と栄光が刻まれた。」`;
    const originJa = `${displayCivilizationPlace}の歴史年代記（${displayPeriod}）・${cleanJaName}の伝記史料`;
    const loreJa = `${cleanJaName}（${displayPeriod}・${displayCivilizationPlace}）の史実の戦術と武勲に基づき、奥義『${rec.ultimateNameEn}』によって${patternLoc.name}（最大${maxTargets}体×${coeff}% ATK、盤面合計${rec.totalBoardDamagePct}% ATK）へ均衡の取れた一撃を与える。`;

    return {
      ...rec,
      displayName,
      displayFaction,
      displayCivilization: displayCivilizationPlace,
      displayCivilizationPlace,
      displayRole,
      displayPeriod,
      displayQuotePolicy: displayPolicyLabel,
      displayPolicyLabel,
      displaySummonLine: summonJa,
      displayUltimateLine: ultJa,
      displayVictoryLine: vicJa,
      displayQuoteOrigin: originJa,
      displayUltimateName: `${rec.ultimateNameEn}（${rec.ultimateNameMn}）`,
      displayTargetPatternName: patternLoc.name,
      displayTargetPatternDesc: patternLoc.desc,
      displaySecondaryEffect: translateSecondaryEffect(rec.secondaryEffectMn, 'JA'),
      displayLoreLogic: loreJa,
    };
  }

  // Russian (RU)
  const cleanRuName = displayName.split('(')[0].trim();
  const summonRu = `«Я · ${cleanRuName}, гордость державы ${displayCivilizationPlace.split('(')[0].trim()} (${displayPeriod})! Честью воина (${displayRole}) я поведу наши полки к победе!»`;
  const ultRu = `«Вперёд, сокрушительный удар «${rec.ultimateNameEn}»! Поразить ${patternLoc.name.toLowerCase()} с мощью ${coeff}% ATK!»`;
  const vicRu = `«На просторах ${FACTION_4LANG[rec.factionCode].RU.regionPlace} имя ${cleanRuName} навеки вписано в летопись великих побед.»`;
  const originRu = `Исторические хроники: ${displayCivilizationPlace} (${displayPeriod}) · ${cleanRuName}`;
  const loreRu = `Основано на исторических походах и тактике полководца ${cleanRuName} (${displayPeriod}, ${displayCivilizationPlace}): применяет ультимативный навык «${rec.ultimateNameEn}» по области «${patternLoc.name}» (${maxTargets} цел. × ${coeff}% ATK, суммарно ${rec.totalBoardDamagePct}% ATK).`;

  return {
    ...rec,
    displayName,
    displayFaction,
    displayCivilization: displayCivilizationPlace,
    displayCivilizationPlace,
    displayRole,
    displayPeriod,
    displayQuotePolicy: displayPolicyLabel,
    displayPolicyLabel,
    displaySummonLine: summonRu,
    displayUltimateLine: ultRu,
    displayVictoryLine: vicRu,
    displayQuoteOrigin: originRu,
    displayUltimateName: `${rec.ultimateNameEn} (${rec.ultimateNameMn})`,
    displayTargetPatternName: patternLoc.name,
    displayTargetPatternDesc: patternLoc.desc,
    displaySecondaryEffect: translateSecondaryEffect(rec.secondaryEffectMn, 'RU'),
    displayLoreLogic: loreRu,
  };
}

// ============================================================================
// 6. LOCALIZE 272 CHASE COMBO & SIGNATURE WEAPON PROFILES
// ============================================================================
export const COMBAT_STATE_4LANG: Record<
  CombatChainStateId,
  Record<SupportedLanguage, { name: string; debuffDesc: string }> & {
    name: Record<SupportedLanguage, string>;
  }
> = {
  KNOCKDOWN: {
    MN: { name: 'Дэнслүүлэх (Knockdown)', debuffDesc: 'Дайсныг газарт унагааж бултах чадварыг 0% болгоно; Залгагч баатрын дагавар цохилтыг өдөөнө.' },
    EN: { name: 'Knockdown', debuffDesc: 'Knocks the enemy down to the ground (Dodge reduced to 0%) and triggers a Chaser hero out-of-turn attack.' },
    JA: { name: '転倒（ノックダウン／Knockdown）', debuffDesc: '敵を地面に叩き伏せて回避率を0%にし、追撃役（チェイサー）の割り込み連携攻撃を誘発する。' },
    RU: { name: 'Нокдаун (Сбивание с ног)', debuffDesc: 'Сбивает врага на землю (уклонение 0%) и мгновенно вызывает внеочередную атаку героя-Замыкающего.' },
    name: {
      MN: 'Дэнслүүлэх (Knockdown)',
      EN: 'Knockdown',
      JA: '転倒（ノックダウン）',
      RU: 'Нокдаун',
    },
  },
  ARMOR_BREAK: {
    MN: { name: 'Хуяг Хагалах (Armor Break)', debuffDesc: 'Дайсны Хамгаалалт (DEF) -30% буурч, дараагийн Залгагч баатрын цохилт +25% илүү орно.' },
    EN: { name: 'Armor Break', debuffDesc: 'Shatters enemy DEF by -30% so the next Chaser follow-up strike deals +25% bonus damage.' },
    JA: { name: '装甲破壊（アーマーブレイク）', debuffDesc: '敵の防御力（DEF）を-30%低下させ、続く追撃（チェイス）のダメージを+25%増幅させる。' },
    RU: { name: 'Раскол брони (Armor Break)', debuffDesc: 'Снижает защиту (DEF) цели на -30%, увеличивая урон следующего цепного удара на +25%.' },
    name: {
      MN: 'Хуяг Хагалах (Armor Break)',
      EN: 'Armor Break',
      JA: '装甲破壊（アーマーブレイク）',
      RU: 'Раскол брони',
    },
  },
  HIGH_FLOAT: {
    MN: { name: 'Цочроон Өргөх (High Float)', debuffDesc: 'Морьт болон хүнд дайралтаар дайсныг агаарт өргөж сөрөг довтолгоо хийх боломжгүй болгоно.' },
    EN: { name: 'High Float', debuffDesc: 'Launches the enemy airborne with a cavalry or heavy charge, disabling counter-attacks.' },
    JA: { name: '大浮遊（ハイフロート）', debuffDesc: '重騎兵突撃などで敵を宙に浮かせ、反撃を完全に封じて次なる連携攻撃へ繋ぐ。' },
    RU: { name: 'Подбрасывание (High Float)', debuffDesc: 'Конный или тяжёлый таран подбрасывает врага, лишая его возможности контратаковать.' },
    name: {
      MN: 'Цочроон Өргөх (High Float)',
      EN: 'High Float',
      JA: '大浮遊（ハイフロート）',
      RU: 'Подбрасывание',
    },
  },
  BLEED: {
    MN: { name: 'Цус Алдалт (Bleed)', debuffDesc: 'Ээлж бүрт дайсны Max HP-ийн -8% цус алдуулж, эмчилгээг (Heal) -40% бууруулна.' },
    EN: { name: 'Deep Bleed', debuffDesc: 'Inflicts -8% Max HP bleeding per turn and reduces incoming healing by -40%.' },
    JA: { name: '出血（ブリード）', debuffDesc: '毎ターン最大HPの-8%の出血ダメージを与え、受ける回復効果を-40%阻害する。' },
    RU: { name: 'Кровотечение (Bleed)', debuffDesc: 'Отнимает -8% от макс. ОЗ каждый ход и снижает получаемое лечение на -40%.' },
    name: {
      MN: 'Цус Алдалт (Bleed)',
      EN: 'Deep Bleed',
      JA: '出血（ブリード）',
      RU: 'Кровотечение',
    },
  },
  BURN: {
    MN: { name: 'Галт Шаталт (Burn)', debuffDesc: 'Их буу болон галт сумаар дайсныг шатааж ээлж бүрт -10% HP хохирол + Төгсгөгч цохилтыг дуудна.' },
    EN: { name: 'Scorching Burn', debuffDesc: 'Sets the enemy ablaze with artillery or fire arrows for -10% HP/turn and primes the Finisher strike.' },
    JA: { name: '炎上（バーン）', debuffDesc: '火砲や火矢で敵を焼き尽くし、毎ターン-10% HPダメージを与えフィニッシャーの終撃を呼び込む。' },
    RU: { name: 'Огненное горение (Burn)', debuffDesc: 'Поджигает цель артиллерией или огненными стрелами (-10% ОЗ/ход) и готовит финальный удар.' },
    name: {
      MN: 'Галт Шаталт (Burn)',
      EN: 'Scorching Burn',
      JA: '炎上（バーン）',
      RU: 'Огненное горение',
    },
  },
  SUPPRESSED: {
    MN: { name: 'Дарамтлах (Suppressed)', debuffDesc: 'Дайсны Rage цуглуулалтыг 1 ээлж царцааж, Домогт Сүлдтэй хавсарсан Төгсгөлийн Цохилтод бэлтгэнэ.' },
    EN: { name: 'Tactical Suppression', debuffDesc: 'Freezes enemy Rage gain for 1 turn and prepares the target for the Joint Sacred Banner Finisher.' },
    JA: { name: '制圧（サプレス／怒り封印）', debuffDesc: '敵の怒り（Rage）獲得を1ターン凍結し、伝説の軍神旗（スルド）と合体する終撃を準備する。' },
    RU: { name: 'Подавление (Suppressed)', debuffDesc: 'Блокирует накопление ярости врага на 1 ход и открывает цель для финального удара со Знаменем.' },
    name: {
      MN: 'Дарамтлах (Suppressed)',
      EN: 'Tactical Suppression',
      JA: '制圧（サプレス）',
      RU: 'Подавление',
    },
  },
};

export const CHASE_ROLE_4LANG: Record<
  ChaseChainRoleId,
  Record<SupportedLanguage, { title: string; badge: string }> & {
    shortBadge: Record<SupportedLanguage, string>;
  }
> = {
  INITIATOR: {
    MN: { title: '1. Эхлүүлэгч (Initiator)', badge: '1️⃣ ЭХЛҮҮЛЭГЧ' },
    EN: { title: '1. Initiator (State Starter)', badge: '1️⃣ INITIATOR' },
    JA: { title: '1. 起点役（イニシエーター）', badge: '1️⃣ 起点役' },
    RU: { title: '1. Зачинатель (Initiator)', badge: '1️⃣ ЗАЧИНАТЕЛЬ' },
    shortBadge: {
      MN: '1️⃣ ЭХЛҮҮЛЭГЧ',
      EN: '1️⃣ INITIATOR',
      JA: '1️⃣ 起点役',
      RU: '1️⃣ ЗАЧИНАТЕЛЬ',
    },
  },
  CHASER_1: {
    MN: { title: '2. Залгагч I (Chaser 1)', badge: '2️⃣ ЗАЛГАГЧ I' },
    EN: { title: '2. Chaser I (Follow-Up Link)', badge: '2️⃣ CHASER I' },
    JA: { title: '2. 追撃役 I（チェイサー1）', badge: '2️⃣ 追撃役 I' },
    RU: { title: '2. Подхватывающий I (Chaser 1)', badge: '2️⃣ ЦЕПНОЙ I' },
    shortBadge: {
      MN: '2️⃣ ЗАЛГАГЧ I',
      EN: '2️⃣ CHASER I',
      JA: '2️⃣ 追撃役 I',
      RU: '2️⃣ ЦЕПНОЙ I',
    },
  },
  CHASER_2: {
    MN: { title: '3. Залгагч II (Chaser 2 · +20% Сүлд)', badge: '3️⃣ ЗАЛГАГЧ II (+20% Сүлд)' },
    EN: { title: '3. Chaser II (+20% Banner Energy)', badge: '3️⃣ CHASER II (+20% Banner)' },
    JA: { title: '3. 追撃役 II（3連撃＋軍神旗+20%）', badge: '3️⃣ 追撃役 II (+20%旗)' },
    RU: { title: '3. Подхватывающий II (+20% Знамя)', badge: '3️⃣ ЦЕПНОЙ II (+20% Знамя)' },
    shortBadge: {
      MN: '3️⃣ ЗАЛГАГЧ II (+20% Сүлд)',
      EN: '3️⃣ CHASER II (+20% Banner)',
      JA: '3️⃣ 追撃役 II (+20%旗)',
      RU: '3️⃣ ЦЕПНОЙ II (+20% Знамя)',
    },
  },
  FINISHER: {
    MN: { title: '4. Төгсгөгч (Finisher + Домогт Сүлд)', badge: '6️⃣ ТӨГСГӨГЧ + СҮЛД' },
    EN: { title: '4. Finisher (+ Sacred Banner Joint Strike)', badge: '6️⃣ FINISHER + BANNER' },
    JA: { title: '4. 終撃役（フィニッシャー＋軍神旗合体）', badge: '6️⃣ 終撃＋軍神旗' },
    RU: { title: '4. Завершитель (Финал + Легендарное Знамя)', badge: '6️⃣ ФИНАЛ + ЗНАМЯ' },
    shortBadge: {
      MN: '6️⃣ ТӨГСГӨГЧ + СҮЛД',
      EN: '6️⃣ FINISHER + BANNER',
      JA: '6️⃣ 終撃＋軍神旗',
      RU: '6️⃣ ФИНАЛ + ЗНАМЯ',
    },
  },
};

export function localizeChaseAndWeaponProfile(
  prof: HeroChaseAndWeaponProfile272,
  lang: SupportedLanguage
) {
  const displayName = localizeHeroName272(prof.canonicalHcId, prof.nameMn, prof.nameEn, lang);
  const displayFaction = FACTION_4LANG[prof.factionCode][lang].title;
  const displayRole = localizeRoleClass(prof.roleClassMn, lang);
  const displayPeriod = localizeHistoricalPeriod(prof.historicalPeriod, lang);
  const roleBadge = CHASE_ROLE_4LANG[prof.chainRole][lang].badge;
  const trigStateName = prof.triggersOnState
    ? COMBAT_STATE_4LANG[prof.triggersOnState][lang].name
    : lang === 'MN'
    ? '⚡ 1-р Цохилтоор Эхлүүлнэ'
    : lang === 'EN'
    ? '⚡ Starts on 1st Hit'
    : lang === 'JA'
    ? '⚡ 初撃でコンボ開始'
    : '⚡ Начинает с 1-го удара';
  const inflictStateName = COMBAT_STATE_4LANG[prof.inflictsState][lang].name;

  if (lang === 'MN') {
    return {
      displayName,
      displayFaction,
      displayRole,
      displayPeriod,
      roleBadge,
      trigStateName,
      inflictStateName,
      displayChaseSkillName: prof.chaseSkillNameMn,
      displayChaseSkillDesc: prof.chaseSkillDescMn,
      displayWeaponName: prof.signatureWeapon.weaponNameMn,
      displayArtifactType: prof.signatureWeapon.historicalArtifactTypeMn,
      displayTier0: prof.signatureWeapon.tier0UnlockEffectMn,
      displayTier10: prof.signatureWeapon.tier10RageEffectMn,
      displayTier20: prof.signatureWeapon.tier20UltimateEffectMn,
      displayTier30: prof.signatureWeapon.tier30SynergyPassiveMn,
      displayTier0Effect: prof.signatureWeapon.tier0UnlockEffectMn,
      displayTier10Effect: prof.signatureWeapon.tier10RageEffectMn,
      displayTier20Effect: prof.signatureWeapon.tier20UltimateEffectMn,
      displayTier30Effect: prof.signatureWeapon.tier30SynergyPassiveMn,
    };
  }

  const stat = prof.signatureWeapon.baseBonusStats;
  if (lang === 'EN') {
    const t0 = `[6★ Unlock] Base ATK +${stat.atkPct}%, HP +${stat.hpPct}%, DEF +${stat.defPct}% (${stat.critOrSpdBonusMn}) and unlocks out-of-turn Chase Combo capability.`;
    const t10 = `[+10 Level] Starts battle with +50% own Rage pre-charged, enabling Turn-1 Ultimate & Combo initiation.`;
    const t20 = `[+20 Level] Ultimate skill damage increases by +35% to +40%, expands AoE target area across the 2×3 grid, and guarantees 100% [${inflictStateName}].`;
    const t30 = `[+30 Level] When ${prof.nameEn}'s Historical Synergy or Rivalry link is active in the squad, unlocks an exclusive passive (+40% Chase DMG & +20% Sacred Banner charge at 3+ Combo).`;
    return {
      displayName,
      displayFaction,
      displayRole,
      displayPeriod,
      roleBadge,
      trigStateName,
      inflictStateName,
      displayChaseSkillName: `${prof.nameEn} · Out-of-Turn Chase Strike`,
      displayChaseSkillDesc:
        prof.chainRole === 'INITIATOR'
          ? `Strikes first for ${prof.chaseDamagePct}% ATK and inflicts 100% [${inflictStateName}], awakening allied Chasers.`
          : `Immediately senses [${trigStateName}] without waiting for a turn, executing a ${prof.chaseDamagePct}% ATK Chase Attack and converting state to [${inflictStateName}] (+${prof.suldGaugeChargeOnChasePct}% Sacred Banner Energy).`,
      displayWeaponName: prof.signatureWeapon.weaponNameEn,
      displayArtifactType: `7th-Slot Historical Signature Relic (${displayRole})`,
      displayTier0: t0,
      displayTier10: t10,
      displayTier20: t20,
      displayTier30: t30,
      displayTier0Effect: t0,
      displayTier10Effect: t10,
      displayTier20Effect: t20,
      displayTier30Effect: t30,
    };
  }

  if (lang === 'JA') {
    const cleanJa = displayName.split('（')[0];
    const t0 = `【6★解放】基礎ATK +${stat.atkPct}%、HP +${stat.hpPct}%、DEF +${stat.defPct}%（${stat.critOrSpdBonusMn}）が上昇し、連携追撃（チェイス）が解放される。`;
    const t10 = `【+10強化】戦闘開始時に自身の怒り（Rage）が+50%チャージ状態で始まり、1ターン目から奥義とコンボ始動が可能になる。`;
    const t20 = `【+20強化】奥義（Ultimate）の威力が+35%〜+40%上昇し、2×3盤面の攻撃範囲が拡大、さらに100%の確率で【${inflictStateName}】を付与する。`;
    const t30 = `【+30強化】部隊内に${cleanJa}の『歴史的絆（シナジー／宿敵）』が発動している時、専用パッシブが解放され3連撃以上で軍神旗エネルギーを+20%加速する。`;
    return {
      displayName,
      displayFaction,
      displayRole,
      displayPeriod,
      roleBadge,
      trigStateName,
      inflictStateName,
      displayChaseSkillName: `${cleanJa}・連携追撃技（${prof.chaseSkillNameMn}）`,
      displayChaseSkillDesc:
        prof.chainRole === 'INITIATOR'
          ? `初撃で${prof.chaseDamagePct}% ATKダメージを与え、100%の確率で【${inflictStateName}】を付与して味方の追撃コンボを発動させる。`
          : `敵の【${trigStateName}】状態を即座に感知し、ターンを待たずに${prof.chaseDamagePct}% ATKの追撃（チェイス）を叩き込み【${inflictStateName}】へ変換する（軍神旗エネルギー+${prof.suldGaugeChargeOnChasePct}%）。`,
      displayWeaponName: `${cleanJa}の専用名器：${prof.signatureWeapon.weaponNameEn}`,
      displayArtifactType: `第7スロット歴史専用武具（${displayRole.split('（')[0]}）`,
      displayTier0: t0,
      displayTier10: t10,
      displayTier20: t20,
      displayTier30: t30,
      displayTier0Effect: t0,
      displayTier10Effect: t10,
      displayTier20Effect: t20,
      displayTier30Effect: t30,
    };
  }

  // Russian (RU)
  const cleanRu = displayName.split('(')[0].trim();
  const t0 = `[Открытие на 6★] Базовые ATK +${stat.atkPct}%, HP +${stat.hpPct}%, DEF +${stat.defPct}% (${stat.critOrSpdBonusMn}) и активация внеочередных цепных ударов (Chase).`;
  const t10 = `[Уровень +10] В начале боя герой сразу получает +50% собственной Ярости (Rage) для мгновенного запуска Ультимейта.`;
  const t20 = `[Уровень +20] Урон Ультимейта возрастает на +35%..+40%, расширяется зона поражения на поле 2×3 и гарантируется 100% наложение эффекта «${inflictStateName}».`;
  const t30 = `[Уровень +30] При активной «Исторической связи» (Synergy / Rivalry) в отряде открывается уникальный пассивный навык (+40% к цепным ударам и +20% заряда Знамени при 3+ комбо).`;
  return {
    displayName,
    displayFaction,
    displayRole,
    displayPeriod,
    roleBadge,
    trigStateName,
    inflictStateName,
    displayChaseSkillName: `${cleanRu} · Цепной удар (${prof.chaseSkillNameMn})`,
    displayChaseSkillDesc:
      prof.chainRole === 'INITIATOR'
        ? `Первым ударом наносит ${prof.chaseDamagePct}% ATK урона и со 100% шансом накладывает «${inflictStateName}», запуская цепочку комбо союзников.`
        : `Мгновенно реагирует на состояние «${trigStateName}» вне очереди хода, проводит цепную атаку (${prof.chaseDamagePct}% ATK) и переводит врага в состояние «${inflictStateName}» (+${prof.suldGaugeChargeOnChasePct}% энергии Знамени).`,
    displayWeaponName: `${prof.signatureWeapon.weaponNameEn} (${prof.signatureWeapon.weaponNameMn})`,
    displayArtifactType: `7-й слот: Именная историческая реликвия (${displayRole})`,
    displayTier0: t0,
    displayTier10: t10,
    displayTier20: t20,
    displayTier30: t30,
    displayTier0Effect: t0,
    displayTier10Effect: t10,
    displayTier20Effect: t20,
    displayTier30Effect: t30,
  };
}

// ============================================================================
// 7. LOCALIZE UNIFIED 272 CARD RECORD (FOR MAIN 272 GALLERY & SEARCH)
// ============================================================================
export function localizeUnified272Card(
  card: Unified220CardRecord,
  langOrFullHero:
    | SupportedLanguage
    | {
        shortHistoryMn?: string;
        cultureOrCandidateNoteMn?: string;
        triviaMn?: string;
        weaponArmorMn?: string;
      }
    | undefined,
  maybeShortHistoryOrLang?: SupportedLanguage | string,
  maybeCultureNoteMn?: string
) {
  let lang: SupportedLanguage = 'MN';
  let shortHistMn: string | undefined;
  let cultureNoteMn: string | undefined;
  let triviaMn: string | undefined;

  if (
    langOrFullHero === 'MN' ||
    langOrFullHero === 'EN' ||
    langOrFullHero === 'JA' ||
    langOrFullHero === 'RU'
  ) {
    lang = langOrFullHero;
    shortHistMn =
      typeof maybeShortHistoryOrLang === 'string' ? maybeShortHistoryOrLang : undefined;
    cultureNoteMn = maybeCultureNoteMn;
  } else {
    shortHistMn = langOrFullHero?.shortHistoryMn;
    cultureNoteMn = langOrFullHero?.cultureOrCandidateNoteMn;
    triviaMn = langOrFullHero?.triviaMn;
    if (
      maybeShortHistoryOrLang === 'MN' ||
      maybeShortHistoryOrLang === 'EN' ||
      maybeShortHistoryOrLang === 'JA' ||
      maybeShortHistoryOrLang === 'RU'
    ) {
      lang = maybeShortHistoryOrLang;
    }
  }

  const displayName = localizeHeroName272(card.canonicalHcId, card.nameMn, card.nameEn, lang);
  const displayFaction = FACTION_4LANG[card.factionCode][lang].title;
  const displayPlace = FACTION_4LANG[card.factionCode][lang].regionPlace;
  const displayRole = localizeRoleClass(card.roleNameMn, lang);
  const displayPeriod = localizeHistoricalPeriod(card.historicalPeriod, lang);
  const curated = CURATED_HERO_4LANG_DB[card.canonicalHcId];

  if (lang === 'MN') {
    const hist = shortHistMn || card.awakeningNoteMn;
    const cult = cultureNoteMn || displayPlace;
    const triv = triviaMn || card.awakeningNoteMn;
    return {
      displayName,
      displayFaction,
      displayPlace,
      displayRole,
      displayPeriod,
      displayUltimateName: card.ultimateNameMn,
      displayUltimateEffect: card.ultimateEffectMn,
      displayHistory: hist,
      displayShortHistory: hist,
      displayCultureNote: cult,
      displayTrivia: triv,
      displayAwakeningNote: card.awakeningNoteMn,
    };
  }

  if (lang === 'EN') {
    const hist = curated
      ? curated.loreLogic.EN
      : `${card.nameEn} (${displayPeriod}) · legendary ${displayRole} of ${displayFaction} across ${displayPlace}. Recorded under canonical identity ${card.uniquePersonGroupId}.`;
    const cult = `Historical Region & Attire: ${displayPlace} (${displayPeriod} authentic armor & regalia).`;
    const triv = curated
      ? curated.quoteOrigin.EN
      : `Canonical Historical Record: ${card.canonicalHcId} (${card.bibleCode}).`;
    return {
      displayName,
      displayFaction,
      displayPlace,
      displayRole,
      displayPeriod,
      displayUltimateName: curated ? curated.ultimateSkillName.EN : card.ultimateNameMn,
      displayUltimateEffect: translateSecondaryEffect(card.ultimateEffectMn, 'EN'),
      displayHistory: hist,
      displayShortHistory: hist,
      displayCultureNote: cult,
      displayTrivia: triv,
      displayAwakeningNote: triv,
    };
  }

  if (lang === 'JA') {
    const cleanJa = displayName.split('（')[0];
    const hist = curated
      ? curated.loreLogic.JA
      : `${cleanJa}（${displayPeriod}）は、${displayPlace}を舞台に活躍した${displayFaction}の${displayRole.split('（')[0]}。歴史人物ID：${card.uniquePersonGroupId}。`;
    const cult = `歴史的地域・装束背景：${displayPlace}（${displayPeriod}の時代考証に基づく甲冑と装束）。`;
    const triv = curated
      ? curated.quoteOrigin.JA
      : `正史登録コード：${card.canonicalHcId}（${card.bibleCode}）。`;
    return {
      displayName,
      displayFaction,
      displayPlace,
      displayRole,
      displayPeriod,
      displayUltimateName: curated ? curated.ultimateSkillName.JA : card.ultimateNameMn,
      displayUltimateEffect: translateSecondaryEffect(card.ultimateEffectMn, 'JA'),
      displayHistory: hist,
      displayShortHistory: hist,
      displayCultureNote: cult,
      displayTrivia: triv,
      displayAwakeningNote: triv,
    };
  }

  // Russian (RU)
  const cleanRu = displayName.split('(')[0].trim();
  const hist = curated
    ? curated.loreLogic.RU
    : `${cleanRu} (${displayPeriod}) · выдающийся ${displayRole.toLowerCase()} фракции «${displayFaction}» (регион: ${displayPlace}). Исторический идентификатор: ${card.uniquePersonGroupId}.`;
  const cult = `Исторический регион и облачение: ${displayPlace} (аутентичный доспех и регалии эпохи ${displayPeriod}).`;
  const triv = curated
    ? curated.quoteOrigin.RU
    : `Канонический код реестра: ${card.canonicalHcId} (${card.bibleCode}).`;
  return {
    displayName,
    displayFaction,
    displayPlace,
    displayRole,
    displayPeriod,
    displayUltimateName: curated ? curated.ultimateSkillName.RU : card.ultimateNameMn,
    displayUltimateEffect: translateSecondaryEffect(card.ultimateEffectMn, 'RU'),
    displayHistory: hist,
    displayShortHistory: hist,
    displayCultureNote: cult,
    displayTrivia: triv,
    displayAwakeningNote: triv,
  };
}

// ============================================================================
// 8. LOCALIZE ERA NAME, HISTORICAL STATUS, 9 COMBAT CLASS & MASTER 272 RECORD
// ============================================================================
export function localizeEraName(eraMn: string, lang: SupportedLanguage): string {
  if (lang === 'MN') return eraMn;
  const lower = eraMn.toLowerCase();
  if (lower.includes('era 1') || lower.includes('эртний')) {
    return lang === 'EN'
      ? 'Ancient Era (Era 1)'
      : lang === 'JA'
      ? '古代文明期（Era 1）'
      : 'Древний мир (Era 1)';
  }
  if (lower.includes('era 2') || lower.includes('сонгодог')) {
    return lang === 'EN'
      ? 'Classical Antiquity (Era 2)'
      : lang === 'JA'
      ? '古典古代（Era 2）'
      : 'Классическая античность (Era 2)';
  }
  if (lower.includes('era 3') || lower.includes('дундад')) {
    return lang === 'EN'
      ? 'Medieval Era (Era 3)'
      : lang === 'JA'
      ? '中世・大征服時代（Era 3）'
      : 'Средневековье (Era 3)';
  }
  if (lower.includes('era 4') || lower.includes('эзэнт гүрний') || lower.includes('сэргэн')) {
    return lang === 'EN'
      ? 'Imperial & Gunpowder Era (Era 4)'
      : lang === 'JA'
      ? '大帝国・火薬時代（Era 4）'
      : 'Эпоха Империй и пороха (Era 4)';
  }
  if (lower.includes('era 5') || lower.includes('шинэ') || lower.includes('наполеон')) {
    return lang === 'EN'
      ? 'Early Modern & Industrial Era (Era 5)'
      : lang === 'JA'
      ? '近世・近代黎明期（Era 5）'
      : 'Новое время (Era 5)';
  }
  return lang === 'EN'
    ? 'Historical Era'
    : lang === 'JA'
    ? '歴史時代'
    : 'Историческая эпоха';
}

export function localizeHistoricalStatus(
  statusMn: string,
  statusCode: string | undefined,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return statusMn;
  const s = (statusCode || statusMn).toUpperCase();
  if (s.includes('COMPOSITE') || statusMn.toLowerCase().includes('нэгж') || statusMn.toLowerCase().includes('цэрэг')) {
    return lang === 'EN'
      ? 'Elite Historical Unit'
      : lang === 'JA'
      ? '歴史的精鋭兵種ユニット'
      : 'Элитное историческое подразделение';
  }
  if (s.includes('LEGEND') || statusMn.toLowerCase().includes('домог')) {
    return lang === 'EN'
      ? 'Legendary / Epic Hero'
      : lang === 'JA'
      ? '伝説・叙事詩の英雄'
      : 'Легендарный / Эпический герой';
  }
  return lang === 'EN'
    ? 'Verified Historical Figure'
    : lang === 'JA'
    ? '実在の歴史人物（正史確認）'
    : 'Реальная историческая личность';
}

export const COMBAT_CLASS_9_4LANG: Record<
  string,
  Record<SupportedLanguage, { name: string; desc: string }>
> = {
  HEAVY_VANGUARD: {
    MN: { name: 'Хүнд Бамбайт Хамгаалагч', desc: 'Урд эгнээний хамгаалалт, Taunt ба Shield үүсгэгч.' },
    EN: { name: 'Heavy Vanguard Tank', desc: 'Frontline bastion specializing in Taunt, Damage Reduction, and Team Shields.' },
    JA: { name: '重装盾兵（ヘビー・ヴァンガード）', desc: '前衛の要として挑発・被ダメージ軽減・全体シールドを展開する守護職。' },
    RU: { name: 'Тяжёлый щитоносец (Авангард)', desc: 'Несокрушимый защитник переднего ряда с провокацией и щитами.' },
  },
  SHOCK_CAVALRY: {
    MN: { name: 'Хүнд Морьт Довтлогч', desc: 'Өндөр хурдтай дайралт, эгнээ сэтлэх цохилт.' },
    EN: { name: 'Heavy Shock Cavalry', desc: 'High-momentum mounted charge that breaks frontline armor and pierces columns.' },
    JA: { name: '重装突撃騎兵（ショック・キャバルリー）', desc: '圧倒的な機動力と突撃力で敵前衛の装甲を粉砕し縦列を貫く騎兵。' },
    RU: { name: 'Тяжёлая ударная кавалерия', desc: 'Стремительный конный натиск, проламывающий строй и броню врага.' },
  },
  MOUNTED_ARCHER: {
    MN: { name: 'Морьт Харваач', desc: 'Хурд (SPD), ухарч харвах ба цус алдалт (Bleed).' },
    EN: { name: 'Steppe Mounted Archer', desc: 'High-SPD mobile archery dealing multi-hit volley damage and Bleed.' },
    JA: { name: '弓騎兵（ホース・アーチャー）', desc: '高い速度（SPD）と機動射撃で連続ダメージと出血（Bleed）を与える草原の射手。' },
    RU: { name: 'Конный лучник Степи', desc: 'Высокая скорость (SPD), мобильный залп и наложение кровотечения.' },
  },
  SPEAR_PHALANX: {
    MN: { name: 'Жадчин / Фаланга', desc: 'Морьт цэргийн эсрэг сөрөг цохилт ба хуяг нэвтлэлт.' },
    EN: { name: 'Spear & Phalanx Anti-Cavalry', desc: 'Anti-cavalry formation specialist with armor penetration and counter-strikes.' },
    JA: { name: '槍兵・ファランクス（対騎兵）', desc: '騎兵突撃を無効化し、防御貫通と反撃で前線を制圧する長槍兵。' },
    RU: { name: 'Копейщик / Фаланга', desc: 'Мастер противодействия кавалерии, пробития брони и контратак.' },
  },
  RANGED_MARKSMAN: {
    MN: { name: 'Алсын Харваач / Мэргэн Бууч', desc: 'Арын эгнээнээс өндөр Крит (CRIT) хохирол өгөгч.' },
    EN: { name: 'Ranged Marksman / Sniper', desc: 'Backline precision archer or musketeer with lethal Critical (CRIT) damage.' },
    JA: { name: '遠距離狙撃兵（マークスマン）', desc: '後衛から高い会心率（CRIT）で敵の主力を狙い撃つ弓兵・銃兵。' },
    RU: { name: 'Дальнобойный стрелок / Снайпер', desc: 'Точный огонь с задней линии с высоким критическим уроном (CRIT).' },
  },
  SIEGE_ARTILLERY: {
    MN: { name: 'Бүслэлтийн Их Буу / Инженер', desc: 'Талбайн (AoE) шаталт ба бамбай бутлагч.' },
    EN: { name: 'Siege Artillery & Gunpowder', desc: 'Devastating multi-tile AoE bombardment, Shield Shatter, and Burn.' },
    JA: { name: '攻城砲兵・火薬工兵（アーティラリー）', desc: '広範囲（AoE）砲撃で敵のシールドを粉砕し炎上（Burn）を付与する重砲兵。' },
    RU: { name: 'Осадная артиллерия и инженер', desc: 'Массированный AoE-обстрел, разрушение щитов и поджог.' },
  },
  GRAND_STRATEGIST: {
    MN: { name: 'Их Стратегич / Жанжин', desc: 'Багийн Rage, ATK/SPD бафф ба дайсныг хянах.' },
    EN: { name: 'Supreme Commander & Strategist', desc: 'Battlefield tactician providing team-wide ATK/SPD buffs, Rage, and crowd control.' },
    JA: { name: '大軍師・総大将（グランド・ストラテジスト）', desc: '部隊全体の攻撃・速度バフ、怒り（Rage）供給、戦術制御を司る指揮官。' },
    RU: { name: 'Верховный полководец / Стратег', desc: 'Тактический лидер отряда: командные баффы ATK/SPD, Ярость и контроль.' },
  },
  SHADOW_ASSASSIN: {
    MN: { name: 'Сүүдрийн Алуурчин / Туршуул', desc: 'Арын эгнээ рүү шууд үсэрч устгах (Execute).' },
    EN: { name: 'Shadow Assassin & Scout', desc: 'Infiltrates enemy backline to execute squishy strategists and marksmen.' },
    JA: { name: '影の暗殺者・斥候（シャドウ・アサシン）', desc: '敵後衛の軍師や狙撃兵を直接奇襲し一撃で葬る高クリティカル暗殺職。' },
    RU: { name: 'Теневой убийца / Лазутчик', desc: 'Проникает в тыл врага для мгновенного устранения стратегов и стрелков.' },
  },
  ROYAL_SUPPORT: {
    MN: { name: 'Хатан / Төрийн Дэмжигч', desc: 'Эдгэрэлт (Heal), Дебафф арилгах ба Аура хамгаалалт.' },
    EN: { name: 'Imperial Consort & Support', desc: 'Provides team healing, debuff cleansing, Rage regeneration, and protective auras.' },
    JA: { name: '皇妃・王室支援（ロイヤル・サポート）', desc: '部隊全体のHP回復、弱体化解除、怒り回復と守護オーラを授ける支援職。' },
    RU: { name: 'Императорская поддержка / Целитель', desc: 'Исцеление отряда, снятие негативных эффектов и защитная аура.' },
  },
};

export function localizeCombatClass9(
  classId: string | undefined,
  fallbackMn: string,
  lang: SupportedLanguage
): string {
  if (lang === 'MN') return fallbackMn;
  if (classId && COMBAT_CLASS_9_4LANG[classId]) {
    return COMBAT_CLASS_9_4LANG[classId][lang].name;
  }
  return localizeRoleClass(fallbackMn, lang);
}

export function localizeMasterHero272(
  hero: {
    index: number;
    bibleCode: string;
    nameMn: string;
    nameEn: string;
    factionCode: FactionGroupCode;
    factionNameMn: string;
    rarity: RarityTier;
    roleClassMn: string;
    eraNameMn: string;
    historicalPeriod: string;
    historicalStatus?: string;
    sourceHistoricalStatusMn: string;
    cultureOrCandidateNoteMn?: string;
    shortHistoryMn: string;
    visualSeedMn?: string;
    aiPromptMn?: string;
    designBriefEn: string;
  },
  lang: SupportedLanguage
) {
  const hcId = `HC${String(hero.index).padStart(3, '0')}`;
  const displayName = localizeHeroName272(hcId, hero.nameMn, hero.nameEn, lang);
  const displayFaction = FACTION_4LANG[hero.factionCode][lang].title;
  const displayPlace = FACTION_4LANG[hero.factionCode][lang].regionPlace;
  const displayRole = localizeRoleClass(hero.roleClassMn, lang);
  const displayPeriod = localizeHistoricalPeriod(hero.historicalPeriod, lang);
  const displayEra = localizeEraName(hero.eraNameMn, lang);
  const displayStatus = localizeHistoricalStatus(
    hero.sourceHistoricalStatusMn,
    hero.historicalStatus,
    lang
  );
  const curated = CURATED_HERO_4LANG_DB[hcId];

  if (lang === 'MN') {
    return {
      hcId,
      displayName,
      displayFaction,
      displayPlace,
      displayRole,
      displayPeriod,
      displayEra,
      displayStatus,
      displayCultureNote: hero.cultureOrCandidateNoteMn || displayPlace,
      displayShortHistory: hero.shortHistoryMn,
      displayVisualSeed: hero.visualSeedMn || hero.aiPromptMn || hero.designBriefEn,
    };
  }

  if (lang === 'EN') {
    const hist = curated
      ? curated.loreLogic.EN
      : `${hero.nameEn} (${displayPeriod}, ${displayEra}) · ${displayStatus} and ${displayRole} of ${displayFaction} (${displayPlace}). ${hero.designBriefEn}`;
    return {
      hcId,
      displayName,
      displayFaction,
      displayPlace,
      displayRole,
      displayPeriod,
      displayEra,
      displayStatus,
      displayCultureNote: `${displayPlace} • ${displayStatus}`,
      displayShortHistory: hist,
      displayVisualSeed: hero.designBriefEn,
    };
  }

  if (lang === 'JA') {
    const cleanJa = displayName.split('（')[0];
    const hist = curated
      ? curated.loreLogic.JA
      : `${cleanJa}（${displayPeriod}・${displayEra}）は、${displayPlace}を舞台に活躍した${displayFaction}の${displayRole.split('（')[0]}。史実分類：${displayStatus}。歴史的装束および戦場背景を備えた正史272カードの1人。`;
    return {
      hcId,
      displayName,
      displayFaction,
      displayPlace,
      displayRole,
      displayPeriod,
      displayEra,
      displayStatus,
      displayCultureNote: `${displayPlace}・${displayStatus}`,
      displayShortHistory: hist,
      displayVisualSeed: `${cleanJa}（${displayPeriod}）：${hero.designBriefEn}`,
    };
  }

  // Russian (RU)
  const cleanRu = displayName.split('(')[0].trim();
  const hist = curated
    ? curated.loreLogic.RU
    : `${cleanRu} (${displayPeriod}, ${displayEra}) · ${displayStatus.toLowerCase()} и ${displayRole.toLowerCase()} фракции «${displayFaction}» (регион: ${displayPlace}). Аутентичное вооружение, доспехи и исторический фон эпохи.`;
  return {
    hcId,
    displayName,
    displayFaction,
    displayPlace,
    displayRole,
    displayPeriod,
    displayEra,
    displayStatus,
    displayCultureNote: `${displayPlace} • ${displayStatus}`,
    displayShortHistory: hist,
    displayVisualSeed: `${cleanRu} (${displayPeriod}): ${hero.designBriefEn}`,
  };
}

