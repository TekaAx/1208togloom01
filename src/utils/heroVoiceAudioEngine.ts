import { HeroVoiceAndUltimateRecord } from '../data/voiceAndUltimate180Database';
import { FactionGroupCode } from '../data/heroesMasterDatabase';
import { SupportedLanguage, localizeVoiceUltimateRecord } from '../i18n/heroLocalization272';

export type VoiceLineCategory = 'SUMMON' | 'ULTIMATE' | 'VICTORY';
export type VoicePlaybackEngineMode = 'GEMINI_NEURAL_TTS' | 'INSTANT_BROWSER_SYNTH';
export type VoiceActingMode = 'AUTO' | 'FIERCE' | 'IMPERIAL' | 'CALM';

export type VocalArchetypeId =
  | 'IMPERIAL_KHAN_BARITONE'
  | 'FIERCE_WARLORD_BASS'
  | 'REGAL_EMPRESS_ALTO'
  | 'SAGE_STRATEGIST_TENOR'
  | 'SWIFT_VANGUARD_TENOR'
  | 'COLLECTIVE_LEGION_CHORUS';

export interface LineEmotionSpec {
  lineType: VoiceLineCategory;
  emotionNameMn: string;
  voiceToneDescMn: string;
  badgeStyle: string;
  pitchMultiplier: number;
  rateMultiplier: number;
  volume: number;
  geminiStylePrompt: string;
}

export interface HeroVocalPersonaProfile {
  cardId: string;
  archetypeId: VocalArchetypeId;
  archetypeTitleMn: string;
  gender: 'male' | 'female';
  geminiVoiceName: 'Charon' | 'Fenrir' | 'Kore' | 'Zephyr' | 'Puck';
  timbreSummaryMn: string;
  acousticInstrumentMn: string;
  basePitch: number;
  baseRate: number;
  emotions: Record<VoiceLineCategory, LineEmotionSpec>;
}

const FEMALE_HERO_KEYWORDS = [
  'хатан',
  'гүнж',
  'хатагтай',
  'өэлүн',
  'бөртэ',
  'мандухай',
  'сорхугтани',
  'сорхагтани',
  'хутулун',
  'томирис',
  'клеопатра',
  'жанна',
  'боудикка',
  'боудика',
  'зенобиа',
  'екатерина',
  'елизавета',
  'изабелла',
  'у зэтянь',
  'виктория',
  'нефертити',
  'хатшепсут',
  'мулан',
  'томоэ',
  'лакшми',
  'шажар',
  'артемисиа',
  'мария',
  'анна',
  'ольга',
  'амина',
  'нзинга',
  'фу хао',
  'queen',
  'empress',
  'princess',
  'lady ',
  'hoelun',
  'catherine',
  'elizabeth',
  'isabella',
  'joan of arc',
  'cleopatra',
  'boudicca',
  'boudica',
  'tomyris',
  'zenobia',
  'mandukhai',
  'khutulun',
  'borte',
  'sorghaghtani',
  'sorhaghtani',
  'hatshepsut',
  'nefertiti',
  'artemisia',
  'shajar',
  'tomoe',
  'wu zetian',
  'lakshmibai',
  'rani ',
  'amina',
  'nzinga',
  'fu hao',
];

const YOUNG_OR_SWIFT_KEYWORDS = [
  'залуу',
  'young',
  'харваач',
  'archer',
  'ассасин',
  'тагнуул',
  'туршуул',
  'зэв',
  'jebe',
  'кортес',
  'cortes',
  'александр',
  'alexander',
  'мусаши',
  'ханзо',
  'эль сид',
];

const FIERCE_BASS_KEYWORDS = [
  'илья муромец',
  'святослав',
  'ермак',
  'боорчи',
  'зэлмэ',
  'гуань юй',
  'лю бу',
  'спартак',
  'леонидас',
  'рагнар',
  'тевтон',
  'гусар',
  'ода нобунага',
  'төмөр',
  'аттила',
  'галдан',
  'халид',
  'ричард',
  'барбаросса',
  'танк',
  'берсерк',
];

const SAGE_STRATEGIST_KEYWORDS = [
  'стратеги',
  'эмч',
  'дэмжигч',
  'сүбээдэй',
  'мухулай',
  'жугэ лян',
  'сунь цзы',
  'кутузов',
  'суворов',
  'ришелье',
  'макиавелли',
  'ибн сина',
  'марко поло',
  'архимед',
];

export function deriveHeroVocalPersona(
  rec: HeroVoiceAndUltimateRecord
): HeroVocalPersonaProfile {
  const combinedText = `${rec.nameMn} ${rec.nameEn} ${rec.roleClassMn} ${rec.civilizationTagMn}`.toLowerCase();

  const isFemale = FEMALE_HERO_KEYWORDS.some((kw) => combinedText.includes(kw));
  const isCollective = rec.quoteAuthenticity === 'COLLECTIVE_UNIT_BARK';
  const isYoungOrSwift = YOUNG_OR_SWIFT_KEYWORDS.some((kw) => combinedText.includes(kw));
  const isFierceBass = FIERCE_BASS_KEYWORDS.some((kw) => combinedText.includes(kw));
  const isSageStrategist = SAGE_STRATEGIST_KEYWORDS.some((kw) => combinedText.includes(kw));

  let archetypeId: VocalArchetypeId = 'IMPERIAL_KHAN_BARITONE';
  let archetypeTitleMn = 'Эзэн Хааны Эрхэмсэг Гүн Баритон';
  let geminiVoiceName: 'Charon' | 'Fenrir' | 'Kore' | 'Zephyr' | 'Puck' = 'Charon';
  let timbreSummaryMn = 'Гүн, сүрлэг, захирангуй хааны хоолой (Deep Imperial Baritone)';
  let basePitch = 0.82;
  let baseRate = 0.92;

  if (isFemale) {
    archetypeId = 'REGAL_EMPRESS_ALTO';
    archetypeTitleMn = 'Хатан Хааны Эрхэмсэг Альто';
    geminiVoiceName = rec.rarity === 'SS' ? 'Kore' : 'Zephyr';
    timbreSummaryMn = 'Уянгалаг боловч төрийн сүр хүч шингэсэн хатан хааны хоолой (Regal Empress Alto)';
    basePitch = 1.15;
    baseRate = 0.96;
  } else if (isCollective) {
    archetypeId = 'COLLECTIVE_LEGION_CHORUS';
    archetypeTitleMn = 'Шилдэг Цэргийн Нэгжийн Нийтийн Уухай';
    geminiVoiceName = 'Fenrir';
    timbreSummaryMn = 'Төмөр хуяг дуулга жингэнэсэн дайчдын нэгэн зэрэг хашхирах хүчит хоолой';
    basePitch = 0.78;
    baseRate = 1.02;
  } else if (isFierceBass) {
    archetypeId = 'FIERCE_WARLORD_BASS';
    archetypeTitleMn = 'Догшин Баатрын Хүнгэнэсэн Басс';
    geminiVoiceName = 'Fenrir';
    timbreSummaryMn = 'Тулааны талбарыг доргиох хүчирхэг, ширүүн басс хоолой (Thunderous Warlord Bass)';
    basePitch = 0.74;
    baseRate = 0.94;
  } else if (isSageStrategist) {
    archetypeId = 'SAGE_STRATEGIST_TENOR';
    archetypeTitleMn = 'Мэргэн Жанжны Ухаалаг Тайван Баритон';
    geminiVoiceName = 'Charon';
    timbreSummaryMn = 'Алсын хараатай, тайван бөгөөд нягт стратегичийн хоолой (Measured Strategist Tone)';
    basePitch = 0.88;
    baseRate = 0.91;
  } else if (isYoungOrSwift) {
    archetypeId = 'SWIFT_VANGUARD_TENOR';
    archetypeTitleMn = 'Залуу Байлдан Дагуулагчийн Эрчтэй Тенор';
    geminiVoiceName = 'Puck';
    timbreSummaryMn = 'Хурц, шаламгай, гал цогтой дайчны хоолой (Energetic Vanguard Tenor)';
    basePitch = 0.98;
    baseRate = 1.04;
  }

  const acousticByFaction: Record<FactionGroupCode, string> = {
    STEPPE_LORDS: 'Тал нутгийн Их Бүрээ, Морин хуурын дэвсгэр & Хэнгэрэг',
    WESTERN_CONQUERORS: 'Эзэнт гүрний Гуулин Бүрээ, Төмөр илдний хангиналт & Бөмбөр',
    DESERT_LIONS: 'Цөлийн Алтан Харанга, Дорнын Бүрээ & Аян дайны Хэнгэрэг',
    EASTERN_GENERALS: 'Дорнын Хүрэл Хонх, Байлдааны Их Бөмбөр & Жадны чимээ',
  };

  const emotions: Record<VoiceLineCategory, LineEmotionSpec> = {
    SUMMON: {
      lineType: 'SUMMON',
      emotionNameMn: 'Эрхэмсэг Тунхаг & Сүр Хүч',
      voiceToneDescMn: 'Тулаанд анх орж ирэх үеийн сүрлэг, уужуу, захирангуй өнгө аяс',
      badgeStyle: 'bg-[#38bdf8]/15 text-[#7dd3fc] border-[#38bdf8]/40',
      pitchMultiplier: 1.0,
      rateMultiplier: 0.95,
      volume: 1.0,
      geminiStylePrompt: isFemale
        ? `Theatrical video game voice acting as ${rec.nameEn} (${rec.historicalPeriod}), a regal warrior empress. Speak with poised royal authority, warm resonant depth, dramatic pauses, and unmistakable sovereign presence.`
        : isCollective
        ? `Synchronized booming battle chant by ${rec.nameEn}, an elite armored military regiment. Speak with fierce discipline, metallic resonance, and unified commanding cadence.`
        : isFierceBass
        ? `Theatrical video game voice acting as ${rec.nameEn} (${rec.historicalPeriod}), a thunderous legendary warlord. Deep gravelly chest resonance, bold fearless projection, slow heavy cadence with dramatic intensity.`
        : isSageStrategist
        ? `Theatrical video game voice acting as ${rec.nameEn} (${rec.historicalPeriod}), a brilliant master strategist. Calm, piercing intelligence, deliberate pacing, quiet confidence that commands the entire battlefield.`
        : isYoungOrSwift
        ? `Theatrical video game voice acting as ${rec.nameEn} (${rec.historicalPeriod}), an agile vanguard hero. Sharp, passionate, fiery energy with brisk heroic determination.`
        : `Theatrical video game voice acting as ${rec.nameEn} (${rec.historicalPeriod}), a supreme imperial conqueror. Deep baritone gravitas, majestic authority, resonant chest voice, and commanding presence.`,
    },
    ULTIMATE: {
      lineType: 'ULTIMATE',
      emotionNameMn: 'Хилэнт Тулааны Уухай!',
      voiceToneDescMn: 'Ultimate чадвар идэвхжих агшны эрч хүчтэй, догшин тушаал ба уухай',
      badgeStyle: 'bg-[#f59e0b]/20 text-[#fbbf24] border-[#f59e0b]/50',
      pitchMultiplier: isFemale ? 1.04 : 0.94,
      rateMultiplier: 1.08,
      volume: 1.0,
      geminiStylePrompt: isFemale
        ? `Explosive dramatic anime/RPG ultimate skill activation by ${rec.nameEn}. Fierce, passionate royal battle cry! High emotional intensity, sharp vocal projection, urgent heroic power without sounding robotic.`
        : isCollective
        ? `Roaring, earth-shaking war cry from an entire charging army (${rec.nameEn})! Explosive battlefield fury, thunderous shout, relentless momentum.`
        : `Explosive dramatic RPG ultimate skill battle cry by ${rec.nameEn}! Thunderous roaring command, intense battlefield fury, powerful vocal crescendo and visceral passion.`,
    },
    VICTORY: {
      lineType: 'VICTORY',
      emotionNameMn: 'Ялгуусан Бахархал & Ухаарал',
      voiceToneDescMn: 'Тулаан дуусаж ялалт байгуулсны дараах тайван, бахархалтай, гүн утгатай өнгө',
      badgeStyle: 'bg-[#10b981]/15 text-[#34d399] border-[#10b981]/40',
      pitchMultiplier: 0.97,
      rateMultiplier: 0.91,
      volume: 0.95,
      geminiStylePrompt: isFemale
        ? `Triumphant, deeply expressive victory monologue by ${rec.nameEn}. Subtle proud exhale, serene regal warmth, victorious dignity, and timeless historical gravitas.`
        : `Triumphant, deeply expressive victory monologue by ${rec.nameEn}. Resonant victorious pride, calm reflective wisdom after fierce combat, warm noble cadence.`,
    },
  };

  return {
    cardId: rec.cardId,
    archetypeId,
    archetypeTitleMn,
    gender: isFemale ? 'female' : 'male',
    geminiVoiceName,
    timbreSummaryMn,
    acousticInstrumentMn: acousticByFaction[rec.factionCode],
    basePitch,
    baseRate,
    emotions,
  };
}

export function localizeVocalPersona(
  persona: HeroVocalPersonaProfile,
  factionCode: FactionGroupCode,
  lang: SupportedLanguage
) {
  if (lang === 'MN') {
    return {
      archetypeTitle: persona.archetypeTitleMn,
      timbreSummary: persona.timbreSummaryMn,
      acousticInstrument: persona.acousticInstrumentMn,
      genderLabel: persona.gender === 'female' ? 'Хатан/Эмэгтэй' : 'Баатар/Эрэгтэй',
      summonEmotion: persona.emotions.SUMMON.emotionNameMn,
      ultimateEmotion: persona.emotions.ULTIMATE.emotionNameMn,
      victoryEmotion: persona.emotions.VICTORY.emotionNameMn,
    };
  }

  const archetypeMap: Record<VocalArchetypeId, Record<'EN' | 'JA' | 'RU', { title: string; timbre: string }>> = {
    IMPERIAL_KHAN_BARITONE: {
      EN: {
        title: 'Imperial Sovereign Baritone',
        timbre: 'Deep, commanding imperial baritone with sovereign gravitas',
      },
      JA: {
        title: '皇帝・大ハーンの重厚バリトン',
        timbre: '威厳と統率力に満ちた重厚な皇帝バリトンボイス',
      },
      RU: {
        title: 'Державный баритон Повелителя',
        timbre: 'Глубокий, властный императорский баритон',
      },
    },
    FIERCE_WARLORD_BASS: {
      EN: {
        title: 'Thunderous Warlord Bass',
        timbre: 'Fierce, earth-shaking battlefield bass tone',
      },
      JA: {
        title: '猛将の雷鳴バスボイス',
        timbre: '戦場を震わせる豪快で荒々しい重低音バスボイス',
      },
      RU: {
        title: 'Громовой бас Полководца',
        timbre: 'Могучий, суровый бас, сотрясающий поле битвы',
      },
    },
    REGAL_EMPRESS_ALTO: {
      EN: {
        title: 'Regal Empress Alto',
        timbre: 'Melodic yet authoritative royal alto voice',
      },
      JA: {
        title: '女帝・王妃の気高きアルト',
        timbre: '気品と威厳を兼ね備えた女帝・王妃のアルトボイス',
      },
      RU: {
        title: 'Величественное альто Императрицы',
        timbre: 'Мелодичный, но исполненный царской власти голос',
      },
    },
    SAGE_STRATEGIST_TENOR: {
      EN: {
        title: 'Calm Strategist Baritone',
        timbre: 'Measured, far-sighted, and composed tactician tone',
      },
      JA: {
        title: '知略軍師の沈着バリトン',
        timbre: '先見の明と冷静さを宿す軍師の落ち着いた声色',
      },
      RU: {
        title: 'Хладнокровный баритон Стратега',
        timbre: 'Спокойный, расчётливый и мудрый голос полководца',
      },
    },
    SWIFT_VANGUARD_TENOR: {
      EN: {
        title: 'Energetic Vanguard Tenor',
        timbre: 'Sharp, agile, and fiery warrior tenor',
      },
      JA: {
        title: '若き先鋒の疾風テノール',
        timbre: '鋭く俊敏で情熱に満ちた若武者のテノールボイス',
      },
      RU: {
        title: 'Стремительный тенор Авангарда',
        timbre: 'Резкий, энергичный и пламенный голос молодого воина',
      },
    },
    COLLECTIVE_LEGION_CHORUS: {
      EN: {
        title: 'Elite Legion Unified Chorus',
        timbre: 'Resonant iron-armored battle chorus of elite warriors',
      },
      JA: {
        title: '精鋭軍団の斉唱（レギオン・コーラス）',
        timbre: '鋼の甲冑を響かせ一斉に咆哮する精鋭兵団の合唱ボイス',
      },
      RU: {
        title: 'Единый боевой клич Легиона',
        timbre: 'Мощный хоровой клич элитных воинов в стальных доспехах',
      },
    },
  };

  const acousticMap: Record<FactionGroupCode, Record<'EN' | 'JA' | 'RU', string>> = {
    STEPPE_LORDS: {
      EN: 'Steppe Great Horn, Morin Khuur Overtone & War Kettle Drum',
      JA: '草原の大角笛・馬頭琴の共鳴＆軍太鼓',
      RU: 'Степной великий рог, моринхуур и боевые литавры',
    },
    WESTERN_CONQUERORS: {
      EN: 'Imperial Brass Horn, Steel Blade Clash & Legion War Drum',
      JA: '帝国真鍮ホルン・鋼の剣戟＆軍団太鼓',
      RU: 'Имперский медный горн, звон стальных клинков и барабан',
    },
    DESERT_LIONS: {
      EN: 'Desert Golden Gong, Eastern War Horn & Campaign Timpani',
      JA: '砂漠の黄金銅鑼・東方角笛＆遠征ティンパニ',
      RU: 'Золотой гонг пустыни, восточный рог и походные литавры',
    },
    EASTERN_GENERALS: {
      EN: 'Eastern Bronze Bell, Great Taiko War Drum & Halberd Clash',
      JA: '東方の青銅鐘・大太鼓＆槍戟の響き',
      RU: 'Восточный бронзовый колокол, боевой барабан тайко и звон копий',
    },
  };

  const emotionMap: Record<'EN' | 'JA' | 'RU', { summon: string; ultimate: string; victory: string; gender: string }> = {
    EN: {
      summon: 'Majestic Proclamation & Authority',
      ultimate: 'Fierce Battlefield War Cry!',
      victory: 'Triumphant Pride & Legacy',
      gender: persona.gender === 'female' ? 'Empress / Female' : 'Conqueror / Male',
    },
    JA: {
      summon: '威風堂々たる宣誓と覇気',
      ultimate: '烈火の奥義咆哮（バトルクライ）！',
      victory: '勝利の誇りと不滅の威厳',
      gender: persona.gender === 'female' ? '女帝／女性' : '武将／男性',
    },
    RU: {
      summon: 'Величественный манифест и мощь',
      ultimate: 'Яростный боевой клич (Ультимейт)!',
      victory: 'Триумфальная гордость и мудрость',
      gender: persona.gender === 'female' ? 'Императрица / Жен.' : 'Полководец / Муж.',
    },
  };

  const arch = archetypeMap[persona.archetypeId][lang];
  const em = emotionMap[lang];
  return {
    archetypeTitle: arch.title,
    timbreSummary: arch.timbre,
    acousticInstrument: acousticMap[factionCode][lang],
    genderLabel: em.gender,
    summonEmotion: em.summon,
    ultimateEmotion: em.ultimate,
    victoryEmotion: em.victory,
  };
}

// ============================================================================
// WEB AUDIO API: FACTION & EMOTION HISTORICAL ACOUSTIC PRELUDE
// ============================================================================
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playFactionAcousticPrelude(
  faction: FactionGroupCode,
  lineType: VoiceLineCategory
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Root frequency by faction (Steppe deep drone, Western brass fifth, Desert Phrygian, Eastern pentatonic)
  const baseFreqByFaction: Record<FactionGroupCode, number> = {
    STEPPE_LORDS: 110.0,       // A2 Steppe War Horn
    WESTERN_CONQUERORS: 130.81, // C3 Imperial Brass
    DESERT_LIONS: 123.47,       // B2 Desert Horn
    EASTERN_GENERALS: 146.83,   // D3 Bronze Bell
  };

  const root = baseFreqByFaction[faction] || 110;

  if (lineType === 'SUMMON') {
    // Majestic fifth chord swell (Horn + Overtone)
    [root, root * 1.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq * 0.98, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.15);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.09 : 0.06, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.68);
    });
  } else if (lineType === 'ULTIMATE') {
    // Fierce War Drum Double Strike + Metallic Clash
    [0, 0.14].forEach((offset, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(idx === 0 ? 135 : 165, now + offset);
      osc.frequency.exponentialRampToValueAtTime(42, now + offset + 0.25);

      gain.gain.setValueAtTime(0.18, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.3);
    });

    // High metallic ring
    const clashOsc = ctx.createOscillator();
    const clashGain = ctx.createGain();
    clashOsc.type = 'triangle';
    clashOsc.frequency.setValueAtTime(root * 4, now + 0.14);
    clashOsc.frequency.exponentialRampToValueAtTime(root * 2.5, now + 0.55);
    clashGain.gain.setValueAtTime(0.07, now + 0.14);
    clashGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    clashOsc.connect(clashGain);
    clashGain.connect(ctx.destination);
    clashOsc.start(now + 0.14);
    clashOsc.stop(now + 0.6);
  } else {
    // VICTORY: Triumphant Major Triad Arpeggio
    [root * 2, root * 2.5, root * 3].forEach((freq, idx) => {
      const start = now + idx * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.55);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.58);
    });
  }
}

// ============================================================================
// ACTIVE AUDIO & SPEECH CONTROLLER
// ============================================================================
let currentHtmlAudio: HTMLAudioElement | null = null;
const clientAudioUrlCache = new Map<string, string>();

export function stopAllHeroVoicePlayback(): void {
  if (currentHtmlAudio) {
    currentHtmlAudio.pause();
    currentHtmlAudio.currentTime = 0;
    currentHtmlAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowserSpeechSynthesis(
  text: string,
  persona: HeroVocalPersonaProfile,
  lineType: VoiceLineCategory,
  lang: SupportedLanguage,
  onEnd: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    setTimeout(onEnd, 1200);
    return;
  }

  window.speechSynthesis.cancel();

  const cleanText = text
    .replace(/[«»"“”「」]/g, '')
    .replace(/·/g, ',')
    .trim();

  const emotion = persona.emotions[lineType];
  const utterance = new SpeechSynthesisUtterance(cleanText);

  const voices = window.speechSynthesis.getVoices();
  let chosenVoice: SpeechSynthesisVoice | undefined;

  if (lang === 'EN') {
    const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    if (enVoices.length > 0) {
      chosenVoice =
        persona.gender === 'female'
          ? enVoices.find((v) => /female|samantha|victoria|karen|zira|google uk english female/i.test(v.name)) ||
            enVoices[0]
          : enVoices.find((v) => /male|daniel|alex|david|mark|google uk english male/i.test(v.name)) ||
            enVoices[0];
    }
    utterance.lang = chosenVoice?.lang || 'en-US';
  } else if (lang === 'JA') {
    const jaVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ja'));
    if (jaVoices.length > 0) {
      chosenVoice =
        persona.gender === 'female'
          ? jaVoices.find((v) => /female|kyoko|haruka|sayaka|google 日本語/i.test(v.name)) || jaVoices[0]
          : jaVoices.find((v) => /male|otoya|ichiro|google 日本語/i.test(v.name)) || jaVoices[0];
    }
    utterance.lang = chosenVoice?.lang || 'ja-JP';
  } else if (lang === 'RU') {
    const ruVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ru'));
    if (ruVoices.length > 0) {
      chosenVoice =
        persona.gender === 'female'
          ? ruVoices.find((v) => /female|irina|milena|elena|katya|google русский/i.test(v.name)) || ruVoices[0]
          : ruVoices.find((v) => /male|pavel|yuri|dmitry|maxim/i.test(v.name)) || ruVoices[0];
    }
    utterance.lang = chosenVoice?.lang || 'ru-RU';
  } else {
    // Prefer Mongolian (mn-MN), fallback to Russian/Cyrillic-capable voice so Cyrillic text is pronounced naturally
    const mnVoice = voices.find((v) => v.lang.toLowerCase().startsWith('mn'));
    const cyrillicVoices = voices.filter(
      (v) =>
        v.lang.toLowerCase().startsWith('mn') ||
        v.lang.toLowerCase().startsWith('ru') ||
        v.lang.toLowerCase().startsWith('kk') ||
        v.lang.toLowerCase().startsWith('bg')
    );

    chosenVoice = mnVoice;
    if (!chosenVoice && cyrillicVoices.length > 0) {
      if (persona.gender === 'female') {
        chosenVoice =
          cyrillicVoices.find((v) =>
            /female|irina|milena|elena|katya|google русский/i.test(v.name)
          ) || cyrillicVoices[0];
      } else {
        chosenVoice =
          cyrillicVoices.find((v) => /male|pavel|yuri|dmitry|maxim/i.test(v.name)) ||
          cyrillicVoices[0];
      }
    }
    utterance.lang = chosenVoice?.lang || 'mn-MN';
  }

  if (chosenVoice) {
    utterance.voice = chosenVoice;
  }

  utterance.pitch = Math.max(
    0.5,
    Math.min(1.6, Number((persona.basePitch * emotion.pitchMultiplier).toFixed(2)))
  );
  utterance.rate = Math.max(
    0.75,
    Math.min(1.3, Number((persona.baseRate * emotion.rateMultiplier).toFixed(2)))
  );
  utterance.volume = emotion.volume;

  utterance.onend = () => onEnd();
  utterance.onerror = () => onEnd();

  window.speechSynthesis.speak(utterance);
}

function buildDramaticPerformedScript(
  rawText: string,
  lineType: VoiceLineCategory,
  actingMode: VoiceActingMode
): string {
  const clean = rawText
    .replace(/[«»"“”「」『』]/g, '')
    .replace(/\s*\n+\s*/g, ', ')
    .replace(/\s*·\s*/g, '... ')
    .trim();

  if (!clean) return '';

  if (lineType === 'ULTIMATE' || actingMode === 'FIERCE') {
    const withPunch = clean.endsWith('!') ? clean : `${clean}!`;
    return `<breath> ${withPunch}`;
  }
  if (lineType === 'VICTORY') {
    return `<breath> ${clean}`;
  }
  return clean;
}

function buildLanguageAwareStyleDirection(
  persona: HeroVocalPersonaProfile,
  lineType: VoiceLineCategory,
  lang: SupportedLanguage,
  actingMode: VoiceActingMode
): string {
  const langDirection: Record<SupportedLanguage, string> = {
    MN: 'Deliver in expressive, natural Khalkha Mongolian with authentic heroic pronunciation and emotional inflection.',
    EN: 'Deliver in rich, dramatic English theatrical game voice acting with vivid emotional cadence.',
    JA: 'Deliver in dramatic Japanese anime/warlord game voice acting with vivid emotional cadence.',
    RU: 'Deliver in expressive, resonant Russian theatrical historical voice acting with vivid emotional cadence.',
  };

  const overrideNote =
    actingMode === 'FIERCE'
      ? 'Override tone: Maximum battlefield rage, roaring war cry intensity, forceful projection.'
      : actingMode === 'IMPERIAL'
      ? 'Override tone: Deep sovereign majesty, unshakeable imperial gravitas, slower commanding delivery.'
      : actingMode === 'CALM'
      ? 'Override tone: Razor-sharp calm strategist poise, measured quiet intensity, composed wisdom.'
      : '';

  return `${persona.emotions[lineType].geminiStylePrompt} ${overrideNote} ${langDirection[lang]}`.trim();
}

// ============================================================================
// PERSISTENT INDEXEDDB + SERVER DISK VAULT FOR SAVED 272 x 4-LANG HERO VOICES
// ============================================================================
export interface SavedVoiceManifestEntry {
  cardId: string;
  lineType: VoiceLineCategory;
  lang: SupportedLanguage;
  actingMode: VoiceActingMode;
  audioUrl: string;
  bytes: number;
  updatedAt: string;
}

export interface SavedVoiceManifestResponse {
  totalSavedClips: number;
  totalBytes: number;
  byLang: Record<SupportedLanguage, number>;
  entries: Record<string, SavedVoiceManifestEntry>;
}

const IDB_NAME = 'hc_hero_voice_vault_v1';
const IDB_STORE = 'audio_clips';

function openVoiceIndexedDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function getVoiceFromIndexedDb(key: string): Promise<string | null> {
  const db = await openVoiceIndexedDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve(typeof req.result === 'string' ? req.result : null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function saveVoiceToIndexedDb(key: string, dataUrl: string): Promise<void> {
  const db = await openVoiceIndexedDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      store.put(dataUrl, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function fetchSavedVoiceManifest(): Promise<SavedVoiceManifestResponse> {
  const res = await fetch('/api/tts/saved-manifest');
  if (!res.ok) {
    throw new Error(`Failed to fetch saved voice manifest (HTTP ${res.status})`);
  }
  return res.json();
}

export async function generateAndSaveHeroVoiceClip(options: {
  record: HeroVoiceAndUltimateRecord;
  lineType: VoiceLineCategory;
  lang: SupportedLanguage;
  actingMode?: VoiceActingMode;
  forceRegenerate?: boolean;
}): Promise<{
  audioUrl: string;
  cached: boolean;
  bytes: number;
  voiceName: string;
}> {
  const {
    record,
    lineType,
    lang,
    actingMode = 'AUTO',
    forceRegenerate = false,
  } = options;

  const persona = deriveHeroVocalPersona(record);
  const locRec = localizeVoiceUltimateRecord(record, lang);
  const rawLineText =
    lineType === 'SUMMON'
      ? locRec.displaySummonLine
      : lineType === 'ULTIMATE'
      ? locRec.displayUltimateLine
      : locRec.displayVictoryLine;

  const performedText = buildDramaticPerformedScript(rawLineText, lineType, actingMode);
  const stylePrompt = buildLanguageAwareStyleDirection(persona, lineType, lang, actingMode);

  let attempt = 0;
  let lastError = 'Unknown voice synthesis error';

  while (attempt < 3) {
    attempt += 1;
    try {
      const response = await fetch('/api/tts/hero-voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId: record.cardId,
          lineType,
          lang,
          text: rawLineText,
          performedText,
          voiceName: persona.geminiVoiceName,
          stylePrompt,
          actingMode,
          forceRegenerate,
        }),
      });

      const data = await response.json();
      if (response.ok && (data?.audioBase64 || data?.audioUrl)) {
        const cacheKey = `${record.cardId}_${lineType}_${persona.geminiVoiceName}_${actingMode}_${lang}`;
        if (data.audioBase64) {
          const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
          clientAudioUrlCache.set(cacheKey, dataUrl);
          await saveVoiceToIndexedDb(cacheKey, dataUrl);
        }
        return {
          audioUrl: data.audioUrl || '',
          cached: Boolean(data.cached),
          bytes: Number(data.bytes || 0),
          voiceName: data.voiceName || persona.geminiVoiceName,
        };
      }

      lastError = data?.error || `HTTP ${response.status}`;
      if (response.status === 429 || response.status >= 500) {
        await new Promise((r) => setTimeout(r, attempt * 1500));
        continue;
      }
      throw new Error(lastError);
    } catch (err: unknown) {
      lastError = err instanceof Error ? err.message : String(err);
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, attempt * 1200));
      }
    }
  }

  throw new Error(lastError);
}

export async function playHeroVoiceLine(options: {
  record: HeroVoiceAndUltimateRecord;
  lineType: VoiceLineCategory;
  engineMode: VoicePlaybackEngineMode;
  actingMode?: VoiceActingMode;
  lang?: SupportedLanguage;
  localizedText?: string;
  savedAudioUrl?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onLoadingChange?: (loading: boolean) => void;
  onFallbackNotice?: (msg: string) => void;
  onClipSaved?: (entry: {
    cardId: string;
    lineType: VoiceLineCategory;
    lang: SupportedLanguage;
    actingMode: VoiceActingMode;
    audioUrl: string;
    bytes: number;
  }) => void;
}): Promise<void> {
  const {
    record,
    lineType,
    engineMode,
    actingMode = 'AUTO',
    lang = 'MN',
    localizedText,
    savedAudioUrl,
    onStart,
    onEnd,
    onLoadingChange,
    onFallbackNotice,
    onClipSaved,
  } = options;

  stopAllHeroVoicePlayback();

  const persona = deriveHeroVocalPersona(record);
  const locRec = localizeVoiceUltimateRecord(record, lang);
  const rawLineText =
    localizedText ||
    (lineType === 'SUMMON'
      ? locRec.displaySummonLine
      : lineType === 'ULTIMATE'
      ? locRec.displayUltimateLine
      : locRec.displayVictoryLine);

  if (engineMode === 'INSTANT_BROWSER_SYNTH') {
    onStart?.();
    playFactionAcousticPrelude(record.factionCode, lineType);
    setTimeout(() => {
      speakWithBrowserSpeechSynthesis(rawLineText, persona, lineType, lang, () => {
        onEnd?.();
      });
    }, 220);
    return;
  }

  // Engine Mode: GEMINI_NEURAL_TTS (Expressive Voice Design via gemini-3.8-flash-tts)
  const cacheKey = `${record.cardId}_${lineType}_${persona.geminiVoiceName}_${actingMode}_${lang}`;
  let playSrc: string | null = clientAudioUrlCache.get(cacheKey) || null;

  if (!playSrc) {
    const idbSrc = await getVoiceFromIndexedDb(cacheKey);
    if (idbSrc) {
      playSrc = idbSrc;
      clientAudioUrlCache.set(cacheKey, idbSrc);
    }
  }

  if (!playSrc && savedAudioUrl) {
    playSrc = savedAudioUrl;
  }

  if (playSrc) {
    onStart?.();
    playFactionAcousticPrelude(record.factionCode, lineType);
    const audio = new Audio(playSrc);
    currentHtmlAudio = audio;
    audio.onended = () => {
      currentHtmlAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      currentHtmlAudio = null;
      onEnd?.();
    };
    await new Promise((r) => setTimeout(r, 180));
    await audio.play();
    return;
  }

  onLoadingChange?.(true);
  try {
    const performedText = buildDramaticPerformedScript(rawLineText, lineType, actingMode);
    const stylePrompt = buildLanguageAwareStyleDirection(persona, lineType, lang, actingMode);

    const response = await fetch('/api/tts/hero-voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        cardId: record.cardId,
        lineType,
        lang,
        text: rawLineText,
        performedText,
        voiceName: persona.geminiVoiceName,
        stylePrompt,
        actingMode,
      }),
    });

    const data = await response.json();

    if (!response.ok || (!data?.audioBase64 && !data?.audioUrl)) {
      const serverMsg =
        data?.error || `Gemini AI Voice error (HTTP ${response.status}).`;
      onLoadingChange?.(false);
      onFallbackNotice?.(serverMsg);
      onEnd?.();
      return;
    }

    let playableUrl = data.audioUrl || '';
    if (data.audioBase64) {
      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      clientAudioUrlCache.set(cacheKey, dataUrl);
      await saveVoiceToIndexedDb(cacheKey, dataUrl);
      playableUrl = dataUrl;
    }

    if (data.audioUrl) {
      onClipSaved?.({
        cardId: record.cardId,
        lineType,
        lang,
        actingMode,
        audioUrl: data.audioUrl,
        bytes: Number(data.bytes || 0),
      });
    }

    onLoadingChange?.(false);
    onStart?.();
    // Sync historical faction horn/drum intro right when the AI voice enters
    playFactionAcousticPrelude(record.factionCode, lineType);

    const audio = new Audio(playableUrl);
    currentHtmlAudio = audio;
    audio.onended = () => {
      currentHtmlAudio = null;
      onEnd?.();
    };
    audio.onerror = () => {
      currentHtmlAudio = null;
      onEnd?.();
    };
    await new Promise((r) => setTimeout(r, 180));
    await audio.play();
  } catch (err: unknown) {
    onLoadingChange?.(false);
    const msg =
      err instanceof Error
        ? err.message
        : lang === 'MN'
        ? 'Gemini AI Voice сервертэй холбогдож чадсангүй.'
        : 'Could not reach Gemini AI Voice endpoint.';
    onFallbackNotice?.(msg);
    onEnd?.();
  }
}
