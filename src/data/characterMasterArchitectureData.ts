import { EnrichedHeroRecord, FactionGroupCode, RarityTier } from './heroesMasterDatabase';

export type HistoricalStatusType =
  | 'HISTORICAL' // Бодит түүхэн хүн
  | 'LEGENDARY_BALLAD' // Домог, тууль, балладын дүр (ж.нь Хуа Мулан, Рагнар, Артур)
  | 'COMPOSITE_UNIT'; // Цэргийн ангийн нийлмэл төлөөлөл (ж.нь Центурион, Хөнгөн харваач)

export type CombatClass12 =
  | 'Commander'
  | 'Cavalry'
  | 'Archer'
  | 'Marksman'
  | 'Tank'
  | 'Warrior'
  | 'Spearman'
  | 'Assassin'
  | 'Strategist'
  | 'Healer'
  | 'Artillery'
  | 'Siege / Support';

export interface CombatClassSpec {
  id: CombatClass12;
  nameMn: string;
  coreMechanicMn: string;
  counterTargetMn: string;
}

export const COMBAT_CLASSES_12: CombatClassSpec[] = [
  { id: 'Commander', nameMn: 'Жанжин', coreMechanicMn: 'Багийн бүх дүрд удирдлагын урамшуулал (Aura/Leader Buff) өгнө', counterTargetMn: 'Бүх ангиллыг дэмжинэ' },
  { id: 'Cavalry', nameMn: 'Морьт цэрэг', coreMechanicMn: 'Хурдан дайралт, дайсны жигүүр ба ар талд нэвтрэх маневр', counterTargetMn: 'Archer, Artillery, Healer' },
  { id: 'Archer', nameMn: 'Харваач', coreMechanicMn: 'Холын зайн тогтвортой хохирол ба бүсийн суман бороо', counterTargetMn: 'Spearman, Warrior' },
  { id: 'Marksman', nameMn: 'Мэргэн буудагч', coreMechanicMn: 'Нэг байг өндөр критик ба хуяг нэвтлэх хохирлоор устгах', counterTargetMn: 'Commander, Cavalry' },
  { id: 'Tank', nameMn: 'Хамгаалагч', coreMechanicMn: 'Хохирол шингээх, бамбай үүсгэх, урд эгнээг хамгаалах', counterTargetMn: 'Warrior, Assassin' },
  { id: 'Warrior', nameMn: 'Илдчин', coreMechanicMn: 'Ойрын зайн тасралтгүй өндөр хохирол ба цус алдалт', counterTargetMn: 'Tank, Siege / Support' },
  { id: 'Spearman', nameMn: 'Жадчин', coreMechanicMn: 'Морьт цэргийн довтолгоог эсэргүүцэх, эгнээ хамгаалах', counterTargetMn: 'Cavalry' },
  { id: 'Assassin', nameMn: 'Алуурчин', coreMechanicMn: 'Нууц довтолгоо, дайсны арын эгнээний удирдагчийг устгах', counterTargetMn: 'Strategist, Healer, Archer' },
  { id: 'Strategist', nameMn: 'Стратегич', coreMechanicMn: 'Байлдааны талбарыг удирдах, дайсны хурд ба формацыг задлах', counterTargetMn: 'Tank, Commander' },
  { id: 'Healer', nameMn: 'Эмч', coreMechanicMn: 'HP нөхөн сэргээх, хордлого/шаталт цэвэрлэх, амилуулах', counterTargetMn: 'Debuff / AoE багууд' },
  { id: 'Artillery', nameMn: 'Их буу', coreMechanicMn: 'Бүлэг бай руу холын зайн хүчтэй тэсрэлтийн хохирол', counterTargetMn: 'Tank, Spearman формац' },
  { id: 'Siege / Support', nameMn: 'Бүслэлт / Дэмжлэг', coreMechanicMn: 'Бамбай, саад, хамгаалалтын байгууламж ба энерги дэмжлэг', counterTargetMn: 'Бүслэлт ба хамгаалалт' },
];

export interface SynergyBondSpec {
  id: string;
  heroesMn: string;
  synergyNameMn: string;
  factionMn: string;
  bonusEffectMn: string;
  tacticalNoteMn: string;
}

export const SYNERGY_BONDS_10: SynergyBondSpec[] = [
  {
    id: 'SYN_01',
    heroesMn: 'Чингис хаан + Сүбээдэй баатар',
    synergyNameMn: 'Их Аян Дайны Тактик',
    factionMn: '1. Тал Нутгийн Эзэд',
    bonusEffectMn: 'Бүх Морьт цэргийн (Cavalry) ATK +22%, SPD +12%',
    tacticalNoteMn: 'Хос жигүүрийн бүслэлт идэвхжиж эхний ээлжинд дайсны арын эгнээнд шууд хүрнэ.',
  },
  {
    id: 'SYN_02',
    heroesMn: 'Чингис хаан + Зэв ноён',
    synergyNameMn: 'Монголын Харваачид',
    factionMn: '1. Тал Нутгийн Эзэд',
    bonusEffectMn: 'Archer болон Marksman ангиллын CRIT Rate +25%, CRIT DMG +30%',
    tacticalNoteMn: 'Зэвийн «Тэнгэрийн Сум» дайсны хамгийн хол байг 100% критикээр ононо.',
  },
  {
    id: 'SYN_03',
    heroesMn: 'Чингис хаан + Боорчи',
    synergyNameMn: 'Андын Тангараг',
    factionMn: '1. Тал Нутгийн Эзэд',
    bonusEffectMn: 'Багийн бүх гишүүнд Max HP-ийн 18% бамбай, DEF +20%',
    tacticalNoteMn: 'Чингис хааны авах хохирлын 35%-ийг Боорчи өөр дээрээ шингээнэ.',
  },
  {
    id: 'SYN_04',
    heroesMn: 'Александр Македонский + Ганнибал Барка',
    synergyNameMn: 'Эртний Их Жанжид',
    factionMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    bonusEffectMn: 'Commander болон Cavalry ангиллын ATK +20%, Armor Penetration +25%',
    tacticalNoteMn: 'Граникосын давшилт болон Каннаегийн хавчилт давхар үйлчилж урд эгнээг цөмлөнө.',
  },
  {
    id: 'SYN_05',
    heroesMn: 'Юлий Цезарь + Сципион Африкан',
    synergyNameMn: 'Ромын Легион',
    factionMn: '2. Өрнөдийн Байлдан Дагуулагчид',
    bonusEffectMn: 'Tank болон Warrior ангиллын DEF +28%, Counterattack +20%',
    tacticalNoteMn: 'Дайсны морьт цэргийн дайралтын хохирлыг 30%-иар бууруулна.',
  },
  {
    id: 'SYN_06',
    heroesMn: 'Саладин + Султан Бейбарс',
    synergyNameMn: 'Мамлюкийн Эсэргүүцэл',
    factionMn: '3. Цөлийн Арслангууд',
    bonusEffectMn: 'Cavalry ангиллын ATK +24%, дайсны Commander-ийн эсрэг +30% хохирол',
    tacticalNoteMn: 'Хаттины ялалт болон Айн Жалутын сөрөг цохилт хослон дайсны удирдлагыг унагана.',
  },
  {
    id: 'SYN_07',
    heroesMn: 'Сүн Цзы + Жугэ Лян',
    synergyNameMn: 'Дорнын Стратегичид',
    factionMn: '4. Дорнын Жанжид',
    bonusEffectMn: 'Дайсны бүх багийн SPD -20%, DEF -18%; өөрийн багийн Energy Regen +25%',
    tacticalNoteMn: 'Онолын стратеги ба тактикийн найман формац хослон дайсны ээлжийг хойшлуулна.',
  },
  {
    id: 'SYN_08',
    heroesMn: 'Ода Нобунага + Тойотоми Хидэёши',
    synergyNameMn: 'Японы Нэгдэл',
    factionMn: '4. Дорнын Жанжид',
    bonusEffectMn: 'Marksman болон Warrior ангиллын хохирол +25%, галт зэвсгийн Burn +35%',
    tacticalNoteMn: 'Галт зэвсгийн гурван эгнээний буудлага бүх дайсны бамбайг нэвтэлнэ.',
  },
  {
    id: 'SYN_09',
    heroesMn: 'Ода Нобунага + Токугава Иэясү',
    synergyNameMn: 'Сэнгокүгийн Гурвал',
    factionMn: '4. Дорнын Жанжид',
    bonusEffectMn: 'Багийн нийт DEF +25%, Debuff эсэргүүцэл +30%',
    tacticalNoteMn: 'Нобунагагийн хурц довтолгоог Иэясүгийн бат бөх хамгаалалт нөхнө.',
  },
  {
    id: 'SYN_10',
    heroesMn: 'Миямото Мусаши + Гуань Юй',
    synergyNameMn: 'Домогт Илдчид',
    factionMn: '4. Дорнын Жанжид',
    bonusEffectMn: 'Warrior болон Assassin ангиллын CRIT Rate +28%, Ignore DEF +25%',
    tacticalNoteMn: 'Нэг бай болон баганын дайсныг нэг ээлжинд цавчих төгс хослол.',
  },
];

export interface CampaignEra15Spec {
  eraNumber: number;
  titleMn: string;
  periodMn: string;
  keyHeroesMn: string;
  bossNameMn: string;
  bossRegionMn: string;
  bossReasonMn: string;
}

export const CAMPAIGN_ERAS_15: CampaignEra15Spec[] = [
  { eraNumber: 1, titleMn: 'Эртний Египет ба Месопотами', periodMn: 'МЭӨ 3000–500', keyHeroesMn: 'Рамсес II, Тутмос III, Нефертити', bossNameMn: 'II Рамзес (Кадешийн Фараон)', bossRegionMn: 'Нил мөрөн ба Кадеш', bossReasonMn: 'Шинэ хаант улсын байлдааны тэрэгт их цэргийн командлагч' },
  { eraNumber: 2, titleMn: 'Эртний Грек', periodMn: 'МЭӨ VIII–IV зуун', keyHeroesMn: 'Леонид, Александр, Фемистокл', bossNameMn: 'Ксеркс I', bossRegionMn: 'Термопил ба Саламин', bossReasonMn: 'Персийн хаан, Грекийн хот-улсуудын эсрэг их аян дайны удирдагч' },
  { eraNumber: 3, titleMn: 'Эртний Перс', periodMn: 'МЭӨ VI–IV зуун', keyHeroesMn: 'Кир II Агуу, Дариус, Персийн Үхэшгүй Цэрэг', bossNameMn: 'Кир II Агуу', bossRegionMn: 'Вавилон ба Персеполь', bossReasonMn: 'Ахеменидын эзэнт гүрнийг үндэслэгч Хаадын Хаан' },
  { eraNumber: 4, titleMn: 'Ромын Бүгд Найрамдах Улс', periodMn: 'МЭӨ V–I зуун', keyHeroesMn: 'Юлий Цезарь, Сципион Африкан, Ганнибал Барка', bossNameMn: 'Сципион Африкан / Ганнибал', bossRegionMn: 'Карфаген ба Зама', bossReasonMn: 'Пунийн хоёрдугаар дайны түүхэн хоёр гол өрсөлдөгч' },
  { eraNumber: 5, titleMn: 'Хань ба Гурван улсын үе', periodMn: 'МЭӨ III – МЭ III зуун', keyHeroesMn: 'Гуань Юй, Жугэ Лян, Лю Бэй', bossNameMn: 'Цинь Ши Хуанди / Люй Бу', bossRegionMn: 'Хятадын Их Цагаан Хэрэм ба Улаан Хад', bossReasonMn: 'Нэгдсэн Хятадын эзэн хаан болон Терракоттын арми' },
  { eraNumber: 6, titleMn: 'Хүннү ба Нүүдэлчдийн эрин', periodMn: 'МЭӨ III – МЭ V зуун', keyHeroesMn: 'Модун Шаньюй, Аттила хаан, Томирис хатан', bossNameMn: 'Аттила хаан', bossRegionMn: 'Дунай мөрөн ба Каталауны тал', bossReasonMn: 'Баруун болон Зүүн Ромыг доргиосон Хүннүгийн холбооны удирдагч' },
  { eraNumber: 7, titleMn: 'Тан улсын эрин', periodMn: 'VII–X зуун', keyHeroesMn: 'Ли Шиминь (Тан Тайзун), Тан улсын жанжид', bossNameMn: 'Ли Шиминь (Тан Тайзун)', bossRegionMn: 'Чанъань ба Сюаньу хаалга', bossReasonMn: 'Зүүн Азийн цэрэг, төрийн хүчийг оргилд хүргэсэн эзэн хаан' },
  { eraNumber: 8, titleMn: 'Викинг ба Европын Дундад зуун', periodMn: 'VIII–XI зуун', keyHeroesMn: 'Агуу Карл, Уильям Байлдан Дагуулагч, Рагнар Лодброк', bossNameMn: 'Уильям Байлдан Дагуулагч', bossRegionMn: 'Хастингс ба Норманд', bossReasonMn: 'Английг байлдан дагуулсан хүнд хуягт Нормандын арми' },
  { eraNumber: 9, titleMn: 'Монголын Их Эзэнт Гүрэн', periodMn: 'XII–XIII зуун', keyHeroesMn: 'Чингис хаан, Сүбээдэй, Зэв, Боорчи, Мухулай, Өгэдэй', bossNameMn: 'Жамуха / Хорезмын Мухаммед II', bossRegionMn: 'Монголын тал нутаг ба Самарканд', bossReasonMn: 'Чингис хааны түүхэн анд-өрсөлдөгч болон баруун зүгийн аян дайны эсрэг тал' },
  { eraNumber: 10, titleMn: 'Загалмайтны аян дайн', periodMn: 'XI–XIII зуун', keyHeroesMn: 'Саладин, Ричард Арслан Зүрхт, Султан Бейбарс', bossNameMn: 'Саладин эсвэл Ричард Арслан Зүрхт', bossRegionMn: 'Иерусалим ба Хаттин', bossReasonMn: 'Гуравдугаар загалмайтны аян дайны хоёр их удирдагч' },
  { eraNumber: 11, titleMn: 'Төмөрийн Эзэнт Гүрэн', periodMn: 'XIV–XV зуун', keyHeroesMn: 'Доголон Төмөр, Бабур хаан', bossNameMn: 'Доголон Төмөр', bossRegionMn: 'Самарканд ба Анкара', bossReasonMn: 'Төв Азийн ялагдашгүй байлдан дагуулагч' },
  { eraNumber: 12, titleMn: 'Османы Эзэнт Гүрэн', periodMn: 'XIV–XVII зуун', keyHeroesMn: 'Осман I, Сулейман Агуу, Мехмед II, Янычар', bossNameMn: 'Сулейман Агуу', bossRegionMn: 'Константинополь ба Венийн хана', bossReasonMn: 'Османы алтан эриний их буу ба Янычарын арми' },
  { eraNumber: 13, titleMn: 'Японы Сэнгокүгийн үе', periodMn: 'XV–XVII зуун', keyHeroesMn: 'Ода Нобунага, Тойотоми Хидэёши, Токугава Иэясү, Мусаши', bossNameMn: 'Такэда Шингэн', bossRegionMn: 'Каванакажима ба Сэкигахара', bossReasonMn: 'Нобунага, Иэясү нарын үеийн хамгийн хүчирхэг морьт армитай даймё' },
  { eraNumber: 14, titleMn: 'Европын Их Буучдын эрин', periodMn: 'XVII–XVIII зуун', keyHeroesMn: 'Наполеон Бонапарт, Надир шах', bossNameMn: 'Наполеон Бонапарт', bossRegionMn: 'Аустерлиц ба Ватерлоо', bossReasonMn: 'Европын их бууны маневр, корпусын системийн оргил удирдагч' },
  { eraNumber: 15, titleMn: 'Орчин үеийн хувьсгал ба тусгаар тогтнолын дайн', periodMn: 'XVIII–XX зуун', keyHeroesMn: 'Жорж Вашингтон, Симон Боливар, Рани Лакшмибай', bossNameMn: 'Колоничлолын Эзэнт Арми', bossRegionMn: 'Америк, Энэтхэг, Өмнөд Америк', bossReasonMn: 'Тусгаар тогтнол ба эрх чөлөөний төлөөх сүүлчийн эрин үеийн кампанит ажил' },
];

export interface CivilizationReserveSpec {
  regionMn: string;
  heroesMn: string[];
  historicalSignificanceMn: string;
}

export const CIVILIZATION_RESERVE_15: CivilizationReserveSpec[] = [
  { regionMn: 'Эртний Египет', heroesMn: ['Рамсес II', 'Тутмос III', 'Хатшепсут', 'Ахмос I'], historicalSignificanceMn: 'Египетийн эзэнт гүрэн, шинэ хаант улс' },
  { regionMn: 'Эртний Грек', heroesMn: ['Фемистокл', 'Перикл', 'Эпаминонд', 'Пирр'], historicalSignificanceMn: 'Персийн дайн, Грекийн хот-улсууд' },
  { regionMn: 'Ром', heroesMn: ['Траян', 'Аурелиан', 'Белисариус', 'Марк Аврелий'], historicalSignificanceMn: 'Ромын тэлэлт, хамгаалалт, эзэнт гүрний хямрал' },
  { regionMn: 'Британи', heroesMn: ['Артур хаан (Домогт)', 'Альфред Агуу', 'Æthelflæd'], historicalSignificanceMn: 'Сакс, Англо-Саксон болон дундад зууны түүх' },
  { regionMn: 'Франц', heroesMn: ['Шарль Мартел', 'Филипп II', 'Бертран дю Геклен'], historicalSignificanceMn: 'Франкийн улс, дундад зууны Франц' },
  { regionMn: 'Скандинав', heroesMn: ['Рагнар Лодброк (Домогт)', 'Харальд Хардрада', 'Кнут Агуу'], historicalSignificanceMn: 'Викингийн эрин үе' },
  { regionMn: 'Орос', heroesMn: ['Александр Невский', 'Дмитрий Донской', 'Иван III'], historicalSignificanceMn: 'Дундад зууны Орос' },
  { regionMn: 'Энэтхэг', heroesMn: ['Чандрагупта Маурья', 'Ашока', 'Самудрагупта', 'Рани Лакшмибай'], historicalSignificanceMn: 'Маурья, Гупта, колоничлолын эсрэг тэмцэл' },
  { regionMn: 'Африк', heroesMn: ['Манса Муса', 'Шака Зулу', 'Амина хатан', 'Нзинга хатан'], historicalSignificanceMn: 'Мали, Зулу, Хауса, Ндонго улсын түүх' },
  { regionMn: 'Төв Ази', heroesMn: ['Жамуха', 'Жалал ад-Дин Мангуберди', 'Улугбек', 'Аблай хаан'], historicalSignificanceMn: 'Хорезм, Тимурын дараах үе, Казахстаны түүх' },
  { regionMn: 'Османы эзэнт гүрэн', heroesMn: ['Мехмед II', 'Селим I', 'Барбаросса Хайреддин'], historicalSignificanceMn: 'Константинополийн эзлэлт, Османы тэлэлт' },
  { regionMn: 'Солонгос', heroesMn: ['Ким Ю Шин', 'Гвангэтхо', 'Ким Док-Рён'], historicalSignificanceMn: 'Гурван улсын үе, Жусон' },
  { regionMn: 'Япон', heroesMn: ['Хаттори Ханзо', 'Сакамото Рёома', 'Томоэ Гозэн'], historicalSignificanceMn: 'Нинжа, самурай, Бакумацү' },
  { regionMn: 'Вьетнам', heroesMn: ['Трүнг эгч дүүс', 'Чан Хынг Дао', 'Ле Лой'], historicalSignificanceMn: 'Монголын эсрэг дайн, Вьетнамын тусгаар тогтнол' },
  { regionMn: 'Америк', heroesMn: ['Жорж Вашингтон', 'Симон Боливар', 'Жеронимо', 'Текумсе'], historicalSignificanceMn: 'Тусгаар тогтнол, колоничлолын эсрэг тэмцэл' },
];

export const ROADMAP_PHASES = [
  { phase: 'Launch (v1.0)', count: 40, descMn: 'Одоогийн баталгаажсан үндсэн 40 баатар (4 фракц × 10 дүр)' },
  { phase: 'Update 1 (v1.2)', count: 56, descMn: '+16 шинэ дүр (Фракц тус бүрд +4 түүхэн жанжин ба Synergy хослол)' },
  { phase: 'Update 2 (v1.4)', count: 72, descMn: '+16 шинэ дүр (Нийт 72 дүрийн Character Master Database бүрэн нээгдэнэ)' },
  { phase: 'Update 3 (v2.0)', count: 88, descMn: '+16 шинэ дүр (Африк, Энэтхэг, Зүүн Өмнөд Азийн бүсийн кампанит ажил)' },
  { phase: 'Update 4 (v2.5)', count: 104, descMn: '+16 шинэ дүр (Европын Их Буучид ба Далайн флотын адмиралууд)' },
  { phase: 'Update 5 (v3.0+)', count: 120, descMn: '120+ Урт хугацааны дэлхийн түүхийн нэгдсэн сан (Фракц тус бүр 30+ дүр)' },
];
