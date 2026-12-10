import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  FACTION_4LANG,
  SUPPORTED_LANGUAGES,
  SupportedLanguage,
  localizeChaseAndWeaponProfile,
  localizeCivilizationTag,
  localizeHeroName272,
  localizeHistoricalPeriod,
  localizeRoleClass,
  localizeUnified272Card,
  localizeVoiceUltimateRecord,
} from './heroLocalization272';
import { VOICE_ULTIMATE_180_MASTER_DB } from '../data/voiceAndUltimate180Database';
import {
  UNIFIED_220_EXPANDED_CARDS_DATABASE,
  UNIFIED_220_FULL_HERO_CARDS_DATABASE,
} from '../data/eraVariantCardExpansion220Data';
import {
  ALL_272_CHASE_AND_SIGNATURE_WEAPONS,
  COMBAT_CHAIN_STATES_6,
  PRESET_CHASE_SQUAD_COMBOS_4,
} from '../data/chaseComboAndSignatureWeapon272Data';

interface LanguageContextValue {
  lang: SupportedLanguage;
  setLang: (next: SupportedLanguage) => void;
  t: (mn: string, en: string, ja: string, ru: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'MN',
  setLang: () => {},
  t: (mn) => mn,
});

export const useLanguage = () => useContext(LanguageContext);

// ============================================================================
// CORE UI & HISTORICAL GEOGRAPHY PHRASE DICTIONARY (MN -> EN, JA, RU)
// ============================================================================
const STATIC_UI_PHRASE_TRANSLATIONS: Array<{
  mn: string;
  en: string;
  ja: string;
  ru: string;
}> = [
  // Top navigation & brand
  {
    mn: '⚡ Гинжин Комбо & Нэрийн Зэвсэг (+30)',
    en: '⚡ Chase Combo & Signature Weapons (+30)',
    ja: '⚡ 連携追撃コンボ＆専用名器（+30）',
    ru: '⚡ Цепное Комбо и Именное Оружие (+30)',
  },
  {
    mn: 'Үндсэн 272 Картын Сан (HC001–HC272)',
    en: 'Master 272-Card Roster (HC001–HC272)',
    ja: '全272英雄カード図鑑（HC001〜HC272）',
    ru: 'Главный Реестр 272 Карт (HC001–HC272)',
  },
  {
    mn: '9 Combat Class & Counter (272)',
    en: '9 Combat Classes & Counter Matrix (272)',
    ja: '9兵種クラス＆相性カウンター（272体）',
    ru: '9 Боевых Классов и Контр-система (272)',
  },
  {
    mn: '272 Картын Үгс & Ultimate',
    en: '272 Hero Voice Lines & Ultimates',
    ja: '全272英雄ボイス台詞＆奥義バランス',
    ru: 'Озвучка 272 Героев и Ультимейты',
  },
  {
    mn: 'Economy & 6 Авдар / QPay',
    en: 'Economy & 6 Gacha Chests / QPay',
    ja: '経済システム＆6種ガチャ宝箱',
    ru: 'Экономика и 6 Сундуков Призыва',
  },
  {
    mn: 'HistoricalConquerorsAutoSetup.cs татах',
    en: 'Download HistoricalConquerorsAutoSetup.cs',
    ja: 'HistoricalConquerorsAutoSetup.cs をダウンロード',
    ru: 'Скачать HistoricalConquerorsAutoSetup.cs',
  },
  // Chase Combo & Signature Weapon Studio
  {
    mn: '1. Гинжин Угсраа Цохилт (Chase Combo) & 2. Баатар Бүрийн «Нэрийн Зэвсэг» (+10/+20/+30)',
    en: '1. Chase / Combo Chain System & 2. Hero Exclusive Signature Weapons (+10/+20/+30)',
    ja: '1. 状態伝達・連携追撃コンボ（チェイス）＆ 2. 全272英雄「専用名器」（+10/+20/+30）',
    ru: '1. Система Цепных Ударов (Chase Combo) и 2. «Именное Оружие» 272 Героев (+10/+20/+30)',
  },
  {
    mn: '1. Гинжин Угсраа Цохилтын Механик (1 ➔ 6 Chase & Домогт Сүлд Симулятор)',
    en: '1. Chase Combo Chain Simulator (1 ➔ 6 Chain & Sacred Banner Finisher)',
    ja: '1. 連携追撃コンボ・シミュレーター（1➔6連撃＆伝説の軍神旗合体）',
    ru: '1. Симулятор Цепных Комбо (1 ➔ 6 Ударов и Финал со Знаменем)',
  },
  {
    mn: '2. Баатар Тус Бүрийн «Нэрийн Зэвсэг» (7 Дахь Үүр · 6★ & +10 / +20 / +30 Урлан)',
    en: '2. Hero Exclusive Signature Weapon Forge (7th Slot · 6★ & +10 / +20 / +30)',
    ja: '2. 英雄専用「名器」鍛冶工房（第7スロット・6★解放＆+10/+20/+30強化）',
    ru: '2. Кузница «Именного Оружия» Героев (7-й Слот · 6★ и +10 / +20 / +30)',
  },
  {
    mn: '3. Бүх 272 Баатрын Chase & Нэрийн Зэвсгийн Хүснэгт + Unity 6 C#',
    en: '3. Full 272-Hero Chase & Signature Weapon Matrix + Unity 6 C#',
    ja: '3. 全272英雄の追撃＆専用名器一覧テーブル＋Unity 6 C#コード',
    ru: '3. Таблица Цепных Ударов и Именного Оружия 272 Героев + Unity 6 C#',
  },
  {
    mn: 'Нийт Баатар & Зэвсэг',
    en: 'Total Heroes & Relics',
    ja: '総英雄＆専用名器数',
    ru: 'Всего Героев и Реликвий',
  },
  {
    mn: 'Дамжуулах Төлөв',
    en: 'Combo Chain States',
    ja: '伝達コンボ状態異常',
    ru: 'Боевые состояния комбо',
  },
  {
    mn: '3+ Комбо Бонус',
    en: '3+ Combo Bonus',
    ja: '3連撃以上ボーナス',
    ru: 'Бонус 3+ Комбо',
  },
  {
    mn: '7 дахь Тусгай Үүр',
    en: '7th Exclusive Slot',
    ja: '第7専用武具スロット',
    ru: '7-й Особый Слот',
  },
  {
    mn: 'Баатрууд Хоорондоо Дамжуулах 6 Төлөв (Combat State Chain Pipeline)',
    en: '6 Combat Chain States Passed Between Heroes (State Pipeline)',
    ja: '英雄間で伝達される6つの戦闘状態（コンボ・ステート・パイプライン）',
    ru: '6 Боевых Состояний, Передаваемых Между Героями (Цепочка Комбо)',
  },
  {
    mn: 'Түүхэн 6 Баатрын Гинжин Угсраа Комбо Туршигч (Preset & 272 Custom Squad)',
    en: 'Historical 6-Hero Chase Combo Tester (4 Presets & 272 Custom Squad)',
    ja: '歴史的6人部隊の連携追撃コンボ試験場（4大プリセット＆272体自由編成）',
    ru: 'Тестер Цепного Комбо из 6 Героев (4 Исторических Пресета и Свой Отряд из 272)',
  },
  {
    mn: 'Бүх 6 Комбо + Домогт Сүлд Харах',
    en: 'Show All 6 Combo Hits + Sacred Banner',
    ja: '全6連撃＋伝説の軍神旗を表示',
    ru: 'Показать все 6 ударов + Легендарное Знамя',
  },
  {
    mn: 'Домогт Сүлдийн Энерги:',
    en: 'Sacred Banner Energy:',
    ja: '伝説の軍神旗（スルド）エネルギー：',
    ru: 'Энергия Легендарного Знамени:',
  },
  {
    mn: '🔥 100% ДҮҮРСЭН: 6 ДАХЬ ЦОХИЛТ ДОМОГТ СҮЛДТЭЙ ХАВСАРЛАА!',
    en: '🔥 100% CHARGED: 6TH HIT TRIGGERS JOINT SACRED BANNER FINISHER!',
    ja: '🔥 100%充填完了：第6撃で伝説の軍神旗と合体終撃が発動！',
    ru: '🔥 100% ЗАРЯД: 6-Й УДАР НАНОСИТ СОВМЕСТНЫЙ ФИНАЛ С ЛЕГЕНДАРНЫМ ЗНАМЕНЕМ!',
  },
  // Voice & Ultimate Balance Studio
  {
    mn: 'Дүрийн Хэлэх Алдартай Үгс (Voice_Ultimate_Master)',
    en: 'Hero Famous Quotes & Voice Lines (Voice_Ultimate_Master)',
    ja: '英雄の歴史的名言・ボイス台詞（Voice_Ultimate_Master）',
    ru: 'Знаменитые Исторические Фразы и Озвучка Героя (Voice_Ultimate_Master)',
  },
  {
    mn: 'Бүх 3 Үгийг Дараалж Сонсох',
    en: 'Play All 3 Voice Lines in Sequence',
    ja: '全3種のボイスを連続再生',
    ru: 'Прослушать все 3 реплики подряд',
  },
  {
    mn: '1. КАРТ СУГАЛАХ / ТУЛААНД ОРОХ ҮГ (SUMMON LINE):',
    en: '1. CARD SUMMON / BATTLE ENTRY VOICE LINE (SUMMON LINE):',
    ja: '1. カード召喚・戦場登場ボイス（SUMMON LINE）：',
    ru: '1. РЕПЛИКА ПРИЗЫВА / ВСТУПЛЕНИЯ В БОЙ (SUMMON LINE):',
  },
  {
    mn: '2. ULTIMATE ЧАДВАР ИДЭВХЖИХ УУХАЙ (ULTIMATE LINE):',
    en: '2. ULTIMATE SKILL ACTIVATION BATTLE CRY (ULTIMATE LINE):',
    ja: '2. 奥義（ULTIMATE）発動時の戦陣咆哮（ULTIMATE LINE）：',
    ru: '2. БОЕВОЙ КЛИЧ АКТИВАЦИИ УЛЬТИМЕЙТА (ULTIMATE LINE):',
  },
  {
    mn: '3. ЯЛАЛТЫН ҮГ (VICTORY LINE):',
    en: '3. BATTLEFIELD VICTORY QUOTE (VICTORY LINE):',
    ja: '3. 勝利時の凱旋ボイス（VICTORY LINE）：',
    ru: '3. РЕПЛИКА ТРИУМФА И ПОБЕДЫ (VICTORY LINE):',
  },
  {
    mn: 'Сонсох',
    en: 'Play Voice',
    ja: '再生する',
    ru: 'Слушать',
  },
  {
    mn: 'Уухай Сонсох',
    en: 'Play Battle Cry',
    ja: '咆哮を再生',
    ru: 'Слушать клич',
  },
  {
    mn: 'Зогсоох',
    en: 'Stop',
    ja: '停止',
    ru: 'Стоп',
  },
  {
    mn: 'Түүхэн эх сурвалж:',
    en: 'Historical Source:',
    ja: '歴史的出典・史料：',
    ru: 'Исторический источник:',
  },
  {
    mn: 'Дүрийн Хоолойн Өнгө:',
    en: 'Character Vocal Timbre:',
    ja: 'キャラクターの声質・トーン：',
    ru: 'Тембр и характер голоса:',
  },
  {
    mn: '⚡ Шууд Хоолойн Синтез',
    en: '⚡ Instant Voice Synth',
    ja: '⚡ 即時音声シンセ再生',
    ru: '⚡ Мгновенный синтез речи',
  },
  {
    mn: '✨ Gemini AI Voice',
    en: '✨ Gemini AI Voice',
    ja: '✨ Gemini AI音声',
    ru: '✨ Голос Gemini AI',
  },
  {
    mn: 'Үг & Баланс Хуулах',
    en: 'Copy Quotes & Balance',
    ja: '台詞＆バランスをコピー',
    ru: 'Копировать фразы и баланс',
  },
  {
    mn: '2×3 Тулааны Талбайн Бай & Баланс',
    en: '2×3 Battlefield Target Grid & Balance',
    ja: '2×3戦場ターゲット範囲＆ダメージバランス',
    ru: 'Цели на поле боя 2×3 и Баланс урона',
  },
  {
    mn: 'УРД ЭГНЭЭ:',
    en: 'FRONT ROW:',
    ja: '前衛列：',
    ru: 'ПЕРЕДНИЙ РЯД:',
  },
  {
    mn: 'АРЫН ЭГНЭЭ:',
    en: 'BACK ROW:',
    ja: '後衛列：',
    ru: 'ЗАДНИЙ РЯД:',
  },
  {
    mn: 'Түүхэн Домгоос Ургасан Логик & Хүчний Баланс:',
    en: 'Historical Lore-to-Skill Logic & Power Balance:',
    ja: '史実の逸話に基づくスキル設計＆火力バランス論理：',
    ru: 'Историческая логика навыка и баланс урона:',
  },
  {
    mn: 'Балансын Дүрэм Хураах',
    en: 'Hide Balance Rules',
    ja: 'バランス規定を閉じる',
    ru: 'Скрыть правила баланса',
  },
  {
    mn: 'Балансын Дүрэм Харах',
    en: 'Show Balance Rules',
    ja: 'バランス規定を表示',
    ru: 'Показать правила баланса',
  },
  {
    mn: 'Карт & Дүр',
    en: 'Card & Hero',
    ja: 'カード＆英雄名',
    ru: 'Карта и Герой',
  },
  {
    mn: 'Бүлэг & Соёл Иргэншил',
    en: 'Faction & Civilization / Place',
    ja: '陣営＆文明・歴史地域',
    ru: 'Фракция, Цивилизация и Регион',
  },
  {
    mn: 'Хэлэх Алдартай Үгс & Дуу Тоглуулагч (Summon / Ultimate / Victory)',
    en: 'Famous Quotes & Voice Player (Summon / Ultimate / Victory)',
    ja: '歴史的名言＆ボイス再生（召喚／奥義／勝利）',
    ru: 'Знаменитые Реплики и Плеер Озвучки (Призыв / Ультимейт / Победа)',
  },
  {
    mn: '2×3 Ultimate Бай & Баланс',
    en: '2×3 Ultimate Target & Balance',
    ja: '2×3奥義ターゲット＆倍率',
    ru: 'Цели Ультимейта 2×3 и Баланс',
  },
  {
    mn: 'Түүхэн Домгоос Ургасан Логик',
    en: 'Historical Lore-to-Skill Logic',
    ja: '史実から生まれたスキル論理',
    ru: 'Историческая логика навыка',
  },
  {
    mn: 'Бүлэг:',
    en: 'Faction:',
    ja: '所属陣営：',
    ru: 'Фракция:',
  },
  {
    mn: 'Соёл иргэншил:',
    en: 'Civilization & Place:',
    ja: '文明・歴史地域：',
    ru: 'Цивилизация и регион:',
  },
  {
    mn: 'Үүрэг / Ангилал:',
    en: 'Role / Combat Class:',
    ja: '兵種・役割クラス：',
    ru: 'Роль / Боевой класс:',
  },
  // 272 Unified Roster Studio
  {
    mn: 'HISTORICAL CONQUERORS · ҮНДСЭН 272 БААТРЫН НЭГДСЭН КАРТЫН САН (HC001–HC272)',
    en: 'HISTORICAL CONQUERORS · MASTER 272-HERO UNIFIED CARD DATABASE (HC001–HC272)',
    ja: 'HISTORICAL CONQUERORS・全272英雄統合マスターカード図鑑（HC001〜HC272）',
    ru: 'HISTORICAL CONQUERORS · ЕДИНАЯ БАЗА ВСЕХ 272 КАРТ ГЕРОЕВ (HC001–HC272)',
  },
  {
    mn: 'Нийт Үндсэн Карт',
    en: 'Total Canonical Cards',
    ja: '総英雄カード数',
    ru: 'Всего Основных Карт',
  },
  {
    mn: 'Үндсэн 4 Бүлэг (Faction)',
    en: '4 Core Factions',
    ja: '4大文明陣営（ファクション）',
    ru: '4 Главные Фракции',
  },
  {
    mn: 'Тулааны 9 Төрөл & Зэрэглэл',
    en: '9 Combat Classes & 6 Rarities',
    ja: '9兵種クラス＆6レアリティ',
    ru: '9 Боевых Классов и 6 Рангов',
  },
  {
    mn: 'Бүх 272 Үндсэн Карт',
    en: 'All 272 Master Cards',
    ja: '全272枚の英雄カード',
    ru: 'Все 272 Основные Карты',
  },
  {
    mn: '1. Тал Нутаг (53)',
    en: '1. Steppe Lords (53)',
    ja: '1. 草原の覇者 (53)',
    ru: '1. Владыки Степи (53)',
  },
  {
    mn: '2. Өрнөд (90)',
    en: '2. Western & Rus (90)',
    ja: '2. 西洋・ロシア (90)',
    ru: '2. Запад и Русь (90)',
  },
  {
    mn: '3. Цөл (64)',
    en: '3. Desert Lions (64)',
    ja: '3. 砂漠の獅子 (64)',
    ru: '3. Львы Пустыни (64)',
  },
  {
    mn: '4. Дорно (65)',
    en: '4. Eastern Generals (65)',
    ja: '4. 東方の名将 (65)',
    ru: '4. Полководцы Востока (65)',
  },
  {
    mn: '1. Бүх 272 Дүрийн Хайлт (HC001–HC272) • Шинэ 12 Орос/Европ, 52 Баланс v8.0 & 40 Эрин',
    en: '1. Search All 272 Heroes (HC001–HC272) • 12 New Rus/Eur, 52 Balance v8.0 & 40 Era Variants',
    ja: '1. 全272英雄ダイレクト検索（HC001〜HC272）・新12露欧英雄＆40時代カード',
    ru: '1. Поиск по всем 272 Героям (HC001–HC272) • 12 Новых Героев Руси/Европы и 40 Эпох',
  },
  {
    mn: '3. 6v6 Багийн PERSON_HC### Давхардал Шалгагч Симулятор',
    en: '3. 6v6 Squad PERSON_HC### Duplicate Person Validator',
    ja: '3. 6v6部隊編成・同一歴史人物（PERSON_HC###）重複検証シミュレーター',
    ru: '3. Валидатор Дубликатов Исторических Личностей (PERSON_HC###) в Отряде 6v6',
  },
  {
    mn: '4. Implementation Gates, 5 Хориг (Blockers) & Unity C# / JSON',
    en: '4. Implementation Gates, 5 Design Rules & Unity C# / JSON Export',
    ja: '4. 実装ゲート・5大設計制約＆Unity C# / JSON出力',
    ru: '4. Правила Архитектуры, 5 Ограничений и Экспорт Unity C# / JSON',
  },
  {
    mn: 'Бүх 272 (HC001–HC272)',
    en: 'All 272 (HC001–HC272)',
    ja: '全272体（HC001〜HC272）',
    ru: 'Все 272 (HC001–HC272)',
  },
  {
    mn: 'Шинэ 12 Орос/Европ (HC261–272)',
    en: 'New 12 Rus/Europe (HC261–272)',
    ja: '新12露・欧州英雄（HC261〜272）',
    ru: 'Новые 12 Русь/Европа (HC261–272)',
  },
  {
    mn: 'Суурь 180 (HC001–180)',
    en: 'Base 180 (HC001–180)',
    ja: '基本180体（HC001〜180）',
    ru: 'Базовые 180 (HC001–180)',
  },
  {
    mn: 'Эрин 40 (HC181–220)',
    en: 'Era Variants 40 (HC181–220)',
    ja: '時代変異40体（HC181〜220）',
    ru: '40 Карт Эпох (HC181–220)',
  },
  {
    mn: 'Баланс 52 (HC221–272)',
    en: 'Balance v8.0 52 (HC221–272)',
    ja: '拡張52体（HC221〜272）',
    ru: 'Баланс v8.0 52 (HC221–272)',
  },
  {
    mn: '6v6 Багт Нэмж Шалгах',
    en: 'Test Add to 6v6 Squad',
    ja: '6v6部隊に追加して検証',
    ru: 'Добавить в отряд 6v6 для проверки',
  },
];

// Build comprehensive exact-match map from all 272 heroes + UI strings
function buildMasterTranslationLookup(): Record<
  Exclude<SupportedLanguage, 'MN'>,
  Map<string, string>
> {
  const mapEN = new Map<string, string>();
  const mapJA = new Map<string, string>();
  const mapRU = new Map<string, string>();

  const register = (mn: string, en: string, ja: string, ru: string) => {
    const key = (mn || '').trim();
    if (!key) return;
    mapEN.set(key, en);
    mapJA.set(key, ja);
    mapRU.set(key, ru);
  };

  // 1. Static UI phrases
  for (const item of STATIC_UI_PHRASE_TRANSLATIONS) {
    register(item.mn, item.en, item.ja, item.ru);
  }

  // 2. Factions
  for (const fac of Object.values(FACTION_4LANG)) {
    register(fac.MN.title, fac.EN.title, fac.JA.title, fac.RU.title);
    register(fac.MN.regionPlace, fac.EN.regionPlace, fac.JA.regionPlace, fac.RU.regionPlace);
  }

  // 3. All 272 Voice & Ultimate Records (Names, Summon, Ultimate, Victory, Quote Origin, Lore Logic, Civilization, Role, Period)
  for (const rec of VOICE_ULTIMATE_180_MASTER_DB) {
    const enRec = localizeVoiceUltimateRecord(rec, 'EN');
    const jaRec = localizeVoiceUltimateRecord(rec, 'JA');
    const ruRec = localizeVoiceUltimateRecord(rec, 'RU');

    register(rec.nameMn, enRec.displayName, jaRec.displayName, ruRec.displayName);
    register(rec.voiceSummonLineMn, enRec.displaySummonLine, jaRec.displaySummonLine, ruRec.displaySummonLine);
    register(rec.voiceUltimateLineMn, enRec.displayUltimateLine, jaRec.displayUltimateLine, ruRec.displayUltimateLine);
    register(rec.voiceVictoryLineMn, enRec.displayVictoryLine, jaRec.displayVictoryLine, ruRec.displayVictoryLine);
    register(rec.historicalQuoteOriginMn, enRec.displayQuoteOrigin, jaRec.displayQuoteOrigin, ruRec.displayQuoteOrigin);
    register(rec.ultimateNameMn, enRec.displayUltimateName, jaRec.displayUltimateName, ruRec.displayUltimateName);
    register(rec.secondaryEffectMn, enRec.displaySecondaryEffect, jaRec.displaySecondaryEffect, ruRec.displaySecondaryEffect);
    register(rec.historicalLoreToSkillLogicMn, enRec.displayLoreLogic, jaRec.displayLoreLogic, ruRec.displayLoreLogic);
    register(
      rec.civilizationTagMn,
      localizeCivilizationTag(rec.civilizationTagMn, 'EN'),
      localizeCivilizationTag(rec.civilizationTagMn, 'JA'),
      localizeCivilizationTag(rec.civilizationTagMn, 'RU')
    );
    register(
      rec.roleClassMn,
      localizeRoleClass(rec.roleClassMn, 'EN'),
      localizeRoleClass(rec.roleClassMn, 'JA'),
      localizeRoleClass(rec.roleClassMn, 'RU')
    );
    register(
      rec.historicalPeriod,
      localizeHistoricalPeriod(rec.historicalPeriod, 'EN'),
      localizeHistoricalPeriod(rec.historicalPeriod, 'JA'),
      localizeHistoricalPeriod(rec.historicalPeriod, 'RU')
    );
  }

  // 4. All 272 Unified Cards & Full Hero Biographies / Histories / Places / Trivia
  const fullMap = new Map<string, (typeof UNIFIED_220_FULL_HERO_CARDS_DATABASE)[number]>();
  for (const h of UNIFIED_220_FULL_HERO_CARDS_DATABASE) {
    fullMap.set(`HC${String(h.index).padStart(3, '0')}`, h);
  }

  for (const card of UNIFIED_220_EXPANDED_CARDS_DATABASE) {
    const fullHero = fullMap.get(card.canonicalHcId);
    const enCard = localizeUnified272Card(card, fullHero, 'EN');
    const jaCard = localizeUnified272Card(card, fullHero, 'JA');
    const ruCard = localizeUnified272Card(card, fullHero, 'RU');

    register(card.nameMn, enCard.displayName, jaCard.displayName, ruCard.displayName);
    register(card.ultimateNameMn, enCard.displayUltimateName, jaCard.displayUltimateName, ruCard.displayUltimateName);
    register(card.ultimateEffectMn, enCard.displayUltimateEffect, jaCard.displayUltimateEffect, ruCard.displayUltimateEffect);
    register(card.awakeningNoteMn, enCard.displayHistory, jaCard.displayHistory, ruCard.displayHistory);

    if (fullHero) {
      if (fullHero.shortHistoryMn) {
        register(fullHero.shortHistoryMn, enCard.displayHistory, jaCard.displayHistory, ruCard.displayHistory);
      }
      if (fullHero.cultureOrCandidateNoteMn) {
        register(fullHero.cultureOrCandidateNoteMn, enCard.displayCultureNote, jaCard.displayCultureNote, ruCard.displayCultureNote);
      }
      if (fullHero.triviaMn) {
        register(fullHero.triviaMn, enCard.displayTrivia, jaCard.displayTrivia, ruCard.displayTrivia);
      }
      if (fullHero.ultimateSkillDescMn) {
        register(fullHero.ultimateSkillDescMn, enCard.displayUltimateEffect, jaCard.displayUltimateEffect, ruCard.displayUltimateEffect);
      }
    }
  }

  // 5. All 272 Chase & Signature Weapon Profiles
  for (const prof of ALL_272_CHASE_AND_SIGNATURE_WEAPONS) {
    const enProf = localizeChaseAndWeaponProfile(prof, 'EN');
    const jaProf = localizeChaseAndWeaponProfile(prof, 'JA');
    const ruProf = localizeChaseAndWeaponProfile(prof, 'RU');

    register(prof.chaseSkillNameMn, enProf.displayChaseSkillName, jaProf.displayChaseSkillName, ruProf.displayChaseSkillName);
    register(prof.chaseSkillDescMn, enProf.displayChaseSkillDesc, jaProf.displayChaseSkillDesc, ruProf.displayChaseSkillDesc);
    register(prof.signatureWeapon.weaponNameMn, enProf.displayWeaponName, jaProf.displayWeaponName, ruProf.displayWeaponName);
    register(prof.signatureWeapon.historicalArtifactTypeMn, enProf.displayArtifactType, jaProf.displayArtifactType, ruProf.displayArtifactType);
    register(prof.signatureWeapon.tier0UnlockEffectMn, enProf.displayTier0, jaProf.displayTier0, ruProf.displayTier0);
    register(prof.signatureWeapon.tier10RageEffectMn, enProf.displayTier10, jaProf.displayTier10, ruProf.displayTier10);
    register(prof.signatureWeapon.tier20UltimateEffectMn, enProf.displayTier20, jaProf.displayTier20, ruProf.displayTier20);
    register(prof.signatureWeapon.tier30SynergyPassiveMn, enProf.displayTier30, jaProf.displayTier30, ruProf.displayTier30);
  }

  // 6. Combat Chain States & Preset Squads
  for (const st of Object.values(COMBAT_CHAIN_STATES_6)) {
    register(
      st.nameMn,
      st.nameEn,
      `${st.nameEn}（状態異常）`,
      `${st.nameEn}`
    );
  }
  for (const preset of PRESET_CHASE_SQUAD_COMBOS_4) {
    if (preset.presetId === 'PRESET_RUS_EUR_IRON_STORM') {
      register(
        preset.titleMn,
        '1. Russian & European Iron Storm (New Heroes HC261–HC272)',
        '1. ロシア＆ヨーロッパ鉄の嵐（新英雄 HC261〜HC272）',
        '1. Стальной Шторм Руси и Европы (Новые герои HC261–HC272)'
      );
      register(
        preset.subtitleMn,
        'Ilya Muromets → Polish Winged Hussar → Sviatoslav I → Yermak → Catherine the Great → Peter the Great',
        'イリヤー・ムーロメツ → ポーランド有翼重騎兵 → スヴャトスラフ1世 → イェルマーク → エカチェリーナ2世 → ピョートル大帝',
        'Илья Муромец → Польский крылатый гусар → Святослав I → Ермак → Екатерина II → Пётр I Великий'
      );
    } else if (preset.presetId === 'PRESET_MONGOL_BLACK_SULD') {
      register(
        preset.titleMn,
        '2. Thunder of the Great Mongol Nine-Legged Black Suld',
        '2. 大モンゴル九脚の黒旗（ハラ・スルド）の雷鳴',
        '2. Гром Девятиножного Чёрного Знамени Великой Монголии'
      );
      register(
        preset.subtitleMn,
        'Boorchu → Jebe → Subutai → Jamukha → Kublai Khan → Genghis Khan',
        'ボオルチュ → ジェベ → スブタイ → ジャムカ → クビライ・カン → チンギス・カン',
        'Боорчу → Джэбэ → Субэдэй → Джамуха → Хубилай-хан → Чингисхан'
      );
    } else if (preset.presetId === 'PRESET_WESTERN_CRUSADE_ARMADA') {
      register(
        preset.titleMn,
        '3. Western Iron Chancellor & Naval Armada',
        '3. 西洋の鉄血宰相と大洋アルマダ艦隊',
        '3. Железный Канцлер Запада и Морская Армада'
      );
      register(
        preset.subtitleMn,
        'Teutonic Knight → Hernán Cortés → Isabella I → Napoleon → Queen Elizabeth I → Otto von Bismarck',
        'ドイツ騎士団 → エルナン・コルテス → イサベル1世 → ナポレオン → エリザベス1世 → オットー・フォン・ビスマルク',
        'Тевтонский рыцарь → Эрнан Кортес → Изабелла I → Наполеон → Королева Елизавета I → Отто фон Бисмарк'
      );
    } else if (preset.presetId === 'PRESET_EAST_DESERT_DRAGON') {
      register(
        preset.titleMn,
        '4. Eastern & Desert Fire Dragon Combo',
        '4. 東方＆砂漠の火龍連携コンボ',
        '4. Огненный Дракон Востока и Пустыни'
      );
      register(
        preset.subtitleMn,
        'Guan Yu → Saladin → Zhuge Liang → Timur → Qin Shi Huang → Oda Nobunaga',
        '関羽 → サラディン → 諸葛孔明 → ティムール → 秦の始皇帝 → 織田信長',
        'Гуань Юй → Саладин → Чжугэ Лян → Тамерлан → Цинь Шихуанди → Ода Нобунага'
      );
    }
  }

  return {
    EN: mapEN,
    JA: mapJA,
    RU: mapRU,
  };
}

// ============================================================================
// WORD & SUBSTRING REPLACEMENT DICTIONARY FOR ANY REMAINING MONGOLIAN TEXT
// ============================================================================
const SUBSTRING_TOKEN_RULES: Record<
  Exclude<SupportedLanguage, 'MN'>,
  Array<[RegExp, string]>
> = {
  EN: [
    [/Үндсэн 272 Карт/g, 'Master 272 Cards'],
    [/Бүх 272 Баатар/g, 'All 272 Heroes'],
    [/Тал нутгийн эзэд/g, 'Lords of the Steppe'],
    [/Өрнөдийн байлдан дагуулагчид/g, 'Western Conquerors'],
    [/Цөлийн арслангууд/g, 'Lions of the Desert'],
    [/Дорнын жанжид/g, 'Eastern Generals'],
    [/Түүхэн Хувцаслалт & Орчны Фон:/g, 'Historical Attire & Cultural Background:'],
    [/Түүхэн Эх Сурвалж & Эшлэл:/g, 'Historical Source & Reference:'],
    [/Товч Намтар & Түүхэн Контекст:/g, 'Biography & Historical Context:'],
    [/Нэмэлт нөлөө:/g, 'Secondary Effect:'],
    [/Оршил үг:/g, 'Summon Line:'],
    [/Оршил:/g, 'Summon:'],
    [/Ялалт:/g, 'Victory:'],
    [/Сэтгэл хөдлөл:/g, 'Emotion:'],
    [/Хоолой:/g, 'Voice:'],
    [/Дүрийн нэр/g, 'Hero Name'],
    [/Илэрц:/g, 'Showing:'],
    [/Зэрэглэл/g, 'Rarity'],
    [/Солих/g, 'Change'],
    [/Хохирол:/g, 'Damage:'],
    [/7 дахь зэвсэг:/g, '7th Relic:'],
    [/Хүлээн авах:/g, 'Triggers on:'],
    [/Шилжүүлэх төлөв:/g, 'Inflicts State:'],
    [/Домогт Сүлд:/g, 'Sacred Banner:'],
    [/Идэвхтэй Домогт Сүлд:/g, 'Active Sacred Banner:'],
    [/Нэрийн Зэвсэг/g, 'Signature Weapon'],
    [/Түүхэн Холбоо/g, 'Historical Synergy'],
    [/Урд эгнээ/g, 'Front Row'],
    [/Арын эгнээ/g, 'Back Row'],
    [/Хархорум/g, 'Karakorum'],
    [/Дайду/g, 'Khanbaliq (Daidu)'],
    [/Онон мөрөн/g, 'Onon River'],
    [/Хэрлэн мөрөн/g, 'Kherlen River'],
    [/Орхоны хөндий/g, 'Orkhon Valley'],
    [/Алтай/g, 'Altai Mountains'],
    [/Санкт-Петербург/g, 'Saint Petersburg'],
    [/Москва/g, 'Moscow'],
    [/Киев/g, 'Kiev'],
    [/Самарканд/g, 'Samarkand'],
    [/Константинополь/g, 'Constantinople'],
  ],
  JA: [
    [/Үндсэн 272 Карт/g, '全272英雄カード'],
    [/Бүх 272 Баатар/g, '全272英雄'],
    [/Тал нутгийн эзэд/g, '草原の覇者'],
    [/Өрнөдийн байлдан дагуулагчид/g, '西洋・ロシアの征服者'],
    [/Цөлийн арслангууд/g, '砂漠の獅子'],
    [/Дорнын жанжид/g, '東方の名将'],
    [/Түүхэн Хувцаслалт & Орчны Фон:/g, '歴史的装束＆時代背景：'],
    [/Түүхэн Эх Сурвалж & Эшлэл:/g, '歴史史料＆出典：'],
    [/Товч Намтар & Түүхэн Контекст:/g, '人物略伝＆歴史的背景：'],
    [/Нэмэлт нөлөө:/g, '追加効果：'],
    [/Оршил үг:/g, '登場台詞：'],
    [/Оршил:/g, '登場：'],
    [/Ялалт:/g, '勝利：'],
    [/Сэтгэл хөдлөл:/g, '感情表現：'],
    [/Хоолой:/g, '音声：'],
    [/Дүрийн нэр/g, '英雄名'],
    [/Илэрц:/g, '表示件数：'],
    [/Зэрэглэл/g, 'レアリティ'],
    [/Солих/g, '変更'],
    [/Хохирол:/g, '威力：'],
    [/7 дахь зэвсэг:/g, '第7名器：'],
    [/Хүлээн авах:/g, '発動条件：'],
    [/Шилжүүлэх төлөв:/g, '付与状態：'],
    [/Домогт Сүлд:/g, '伝説の軍神旗：'],
    [/Идэвхтэй Домогт Сүлд:/g, '発動中の軍神旗：'],
    [/Нэрийн Зэвсэг/g, '専用名器'],
    [/Түүхэн Холбоо/g, '歴史的絆（シナジー）'],
    [/Урд эгнээ/g, '前衛列'],
    [/Арын эгнээ/g, '後衛列'],
    [/Хархорум/g, 'カラコルム'],
    [/Дайду/g, '大都（ハンバリク）'],
    [/Онон мөрөн/g, 'オノン川'],
    [/Хэрлэн мөрөн/g, 'ヘルレン川'],
    [/Орхоны хөндий/g, 'オルホン渓谷'],
    [/Алтай/g, 'アルタイ山脈'],
    [/Санкт-Петербург/g, 'サンクトペテルブルク'],
    [/Москва/g, 'モスクワ'],
    [/Киев/g, 'キエフ'],
    [/Самарканд/g, 'サマルカンド'],
    [/Константинополь/g, 'コンスタンティノープル'],
  ],
  RU: [
    [/Үндсэн 272 Карт/g, 'Основные 272 Карты'],
    [/Бүх 272 Баатар/g, 'Все 272 Героя'],
    [/Тал нутгийн эзэд/g, 'Владыки Великой Степи'],
    [/Өрнөдийн байлдан дагуулагчид/g, 'Завоеватели Запада и Руси'],
    [/Цөлийн арслангууд/g, 'Львы Пустыни'],
    [/Дорнын жанжид/g, 'Полководцы Востока'],
    [/Түүхэн Хувцаслалт & Орчны Фон:/g, 'Исторический доспех и фон эпохи:'],
    [/Түүхэн Эх Сурвалж & Эшлэл:/g, 'Исторический источник и цитата:'],
    [/Товч Намтар & Түүхэн Контекст:/g, 'Краткая биография и исторический контекст:'],
    [/Нэмэлт нөлөө:/g, 'Доп. эффект:'],
    [/Оршил үг:/g, 'Призыв:'],
    [/Оршил:/g, 'Призыв:'],
    [/Ялалт:/g, 'Победа:'],
    [/Сэтгэл хөдлөл:/g, 'Эмоция:'],
    [/Хоолой:/g, 'Голос:'],
    [/Дүрийн нэр/g, 'Имя героя'],
    [/Илэрц:/g, 'Найдено:'],
    [/Зэрэглэл/g, 'Ранг (Редкость)'],
    [/Солих/g, 'Сменить'],
    [/Хохирол:/g, 'Урон:'],
    [/7 дахь зэвсэг:/g, '7-й слот (Оружие):'],
    [/Хүлээн авах:/g, 'Триггер:'],
    [/Шилжүүлэх төлөв:/g, 'Накладывает:'],
    [/Домогт Сүлд:/g, 'Легендарное Знамя:'],
    [/Идэвхтэй Домогт Сүлд:/g, 'Активное Знамя:'],
    [/Нэрийн Зэвсэг/g, 'Именное Оружие'],
    [/Түүхэн Холбоо/g, 'Историческая Связь'],
    [/Урд эгнээ/g, 'Передний ряд'],
    [/Арын эгнээ/g, 'Задний ряд'],
    [/Хархорум/g, 'Каракорум'],
    [/Дайду/g, 'Ханбалык (Дайду)'],
    [/Онон мөрөн/g, 'река Онон'],
    [/Хэрлэн мөрөн/g, 'река Керулен'],
    [/Орхоны хөндий/g, 'долина Орхона'],
    [/Алтай/g, 'Алтай'],
    [/Санкт-Петербург/g, 'Санкт-Петербург'],
    [/Москва/g, 'Москва'],
    [/Киев/g, 'Киев'],
    [/Самарканд/g, 'Самарканд'],
    [/Константинополь/g, 'Константинополь'],
  ],
};

const originalTextNodeMap = new WeakMap<Text, string>();

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLangState] = useState<SupportedLanguage>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('hc_site_lang_4');
      if (saved === 'MN' || saved === 'EN' || saved === 'JA' || saved === 'RU') {
        return saved;
      }
    }
    return 'MN';
  });

  const masterLookups = useMemo(() => buildMasterTranslationLookup(), []);
  const isApplyingDomTranslation = useRef(false);

  const setLang = (next: SupportedLanguage) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('hc_site_lang_4', next);
    }
  };

  const t = (mn: string, en: string, ja: string, ru: string): string => {
    if (lang === 'EN') return en;
    if (lang === 'JA') return ja;
    if (lang === 'RU') return ru;
    return mn;
  };

  // Automatic DOM TreeWalker + MutationObserver so every section, table, modal, and hero card translates cleanly
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const rootEl = document.getElementById('root');
    if (!rootEl) return;

    const translateSingleString = (rawMn: string, targetLang: SupportedLanguage): string => {
      if (targetLang === 'MN') return rawMn;
      const trimmed = rawMn.trim();
      if (!trimmed) return rawMn;

      const lookup = masterLookups[targetLang];
      const exact = lookup.get(trimmed);
      if (exact) {
        const leading = rawMn.match(/^\s*/)?.[0] || '';
        const trailing = rawMn.match(/\s*$/)?.[0] || '';
        return `${leading}${exact}${trailing}`;
      }

      let modified = rawMn;
      for (const [regex, replacement] of SUBSTRING_TOKEN_RULES[targetLang]) {
        modified = modified.replace(regex, replacement);
      }
      return modified;
    };

    const applyTranslationToSubtree = (container: Node) => {
      if (isApplyingDomTranslation.current) return;
      isApplyingDomTranslation.current = true;
      try {
        const walker = document.createTreeWalker(
          container,
          NodeFilter.SHOW_TEXT,
          {
            acceptNode: (node) => {
              const parent = node.parentElement;
              if (!parent) return NodeFilter.FILTER_REJECT;
              const tag = parent.tagName;
              if (
                tag === 'SCRIPT' ||
                tag === 'STYLE' ||
                tag === 'PRE' ||
                tag === 'CODE' ||
                parent.dataset.noAutoI18n === 'true' ||
                parent.closest(
                  '#voice-ultimate-balance-studio, #heroes-sheet, #era-variant-220-expansion-studio, #chase-combo-signature-weapon-studio'
                ) !== null
              ) {
                return NodeFilter.FILTER_REJECT;
              }
              return NodeFilter.FILTER_ACCEPT;
            },
          }
        );

        let currentNode = walker.nextNode() as Text | null;
        while (currentNode) {
          const currentVal = currentNode.nodeValue || '';
          if (currentVal.trim().length > 0) {
            if (!originalTextNodeMap.has(currentNode)) {
              originalTextNodeMap.set(currentNode, currentVal);
            }
            const sourceMn = originalTextNodeMap.get(currentNode) || currentVal;
            const nextVal = translateSingleString(sourceMn, lang);
            if (currentNode.nodeValue !== nextVal) {
              currentNode.nodeValue = nextVal;
            }
          }
          currentNode = walker.nextNode() as Text | null;
        }
      } finally {
        isApplyingDomTranslation.current = false;
      }
    };

    applyTranslationToSubtree(rootEl);

    let rafId: number | null = null;
    const observer = new MutationObserver(() => {
      if (isApplyingDomTranslation.current) return;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        applyTranslationToSubtree(rootEl);
      });
    });

    observer.observe(rootEl, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [lang, masterLookups]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
