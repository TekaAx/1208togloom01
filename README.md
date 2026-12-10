# Historical Conquerors · JavaScript + Phaser 3 Mobile RPG Prototype

Түүхэн баатруудын цуглуулгатай, **6v6 ээлжийн дараалалтай стратегийн RPG** гар утасны (9:16 босоо дэлгэцтэй) тоглоомын ажилладаг прототип.

## Технологийн стек

- **JavaScript (ES6+)** — TypeScript болон React ашиглахгүй цэвэр модуль бүтэц
- **Phaser 3** — 9:16 (`450 × 800`) responsive босоо Canvas хөдөлгүүр
- **Vite** — Хөгжүүлэлт болон production build (`Capacitor`-оор Android / iOS болгон боохоор бэлдсэн)
- **JSON Өгөгдлийн сан** — `src/data/heroes.json`, `enemies.json`, `skills.json`
- **LocalStorage** — `SaveManager.js`-ээр баг, цуглуулга, алт/эрдэнэс, үеийн прогресс хадгална
- **Web Audio API + Real WAV Voices** — Тулааны дуу авиа ба баатрын дуу хоолой

## Файлын бүтэц

```text
src/
  main.js                  # Phaser 3 эхлүүлэгч
  config.js                # 9:16 Scale, Scene бүртгэл
  styles/game.css          # Dark Iron & Antique Gold хүрээ
  data/
    heroes.json            # 26 түүхэн баатар (9 ангилал, D-SS зэрэглэл)
    enemies.json           # Аян дайны 6 үе ба дайсны 2x3 баг
    skills.json            # 9 ангиллын сөрөг матриц ба Ultimate ур чадварууд
  entities/
    Hero.js                # Баатрын HP, Rage, Shield, Status Effect модель
  systems/
    DamageCalculator.js    # Ангиллын үржүүлэгч, эгнээний хамгаалалт, Крит
    TargetingSystem.js     # Урд/арын эгнээний бай ба Ultimate хамрах хүрээ
    TurnManager.js         # 12 баатрын Speed-д суурилсан ээлжийн дараалал
    SkillManager.js        # Basic, Ultimate, Passive ур чадварууд
    BattleManager.js       # Тулааны төлөвийн машин (State Machine)
  ui/
    Theme.js               # Dark Iron, Antique Gold товч, самбар, хөрөг crop
    HeroCard.js            # Картны хүрээ, ховор чанар, ангилал, HP/Rage
    HealthBar.js           # HP, Бамбай, Rage, Дебафф төлөвийн мөр
    TurnOrderUI.js         # Дээд ээлжийн дарааллын тууз
  scenes/
    BootScene.js           # Fallback бүтэц ба хадгалалт шалгах
    PreloadScene.js        # JSON болон баатрын хөрөг зургийг ачаалах
    LobbyScene.js          # Үндсэн Лобби
    TeamScene.js           # 2x3 Баг бүрдүүлэх дэлгэц
    CollectionScene.js     # Баатруудын сан + Дэлгэрэнгүй мэдээлэл
    CampaignScene.js       # 6 үетэй Аян дайны газрын зураг
    SummonScene.js         # Баатар дуудах (Gacha + Pity систем)
    BattleScene.js         # 6v6 Стратегийн тулаан
    ResultScene.js         # Ялалт / Ялагдал ба MVP тайлан
  utils/
    SaveManager.js         # LocalStorage хадгалалт
    SoundFX.js             # Web Audio дууны эффект ба дуу хоолой
tests/
  battleEngineTest.mjs     # Тулааны логикийн автомат тест
```

## Тулааны системийн гол дүрмүүд

1. **Speed-д суурилсан 12 баатрын дараалал:** Ээлж бүр тоглогч болон дайсны нийт амьд баатруудыг тухайн мөчийн бодит Speed-ээр нь эрэмбэлж жагсаана. `SPD_DOWN` эсвэл баатар унах үед дараалал шууд шинэчлэгдэнэ.
2. **2×3 Байрлал (Урд / Арын эгнээ):**
   - `Tank`, `Swordsman`, `Spearman`, `Cavalry`, `Healer` энгийн довтолгоондоо дайсны **урд эгнээг** эхэлж цохино. Урд эгнээ бүхэлдээ унасан үед арын эгнээ нээгдэнэ.
   - `Archer`, `Assassin`, `Strategist` нь урд хамгаалалтыг давж арын эгнээг шууд онилох боломжтой.
3. **9 Ангиллын Эсрэг Систем:** Давуу ангилалд `+25%`, сул талд `-20%` хохирол үйлчилнэ (жишээ нь: `Spearman → Cavalry +25%`, `Cavalry → Archer/Strategist +25%`, `Assassin → Healer/Strategist +25%`).
4. **Rage ба Ultimate Skill:** Энгийн цохилт (+35) болон цохилт авах (+20) үед Уур хилэн хуримтлагдаж, **100%** хүрэхэд баатрын түүхэн Ultimate идэвхжинэ.

## 220+ Баатар нэмэхэд яах вэ?

Зөвхөн `src/data/heroes.json` руу шинэ объект, хэрэв цоо шинэ чадвар бол `src/data/skills.json` руу бичлэг нэмэхэд хангалттай. Тулааны систем, UI карт болон Turn Manager ямар ч код өөрчлөхгүйгээр автоматаар ажиллана.

## Ажиллуулах ба Тестлэх заавар

```bash
npm install
npm run dev
```

Тулааны хөдөлгүүрийн логик болон edge-case-үүдийг шалгах тест:

```bash
node tests/battleEngineTest.mjs
```

Production build гаргах (Capacitor Android/iOS руу шилжүүлэхэд бэлэн `dist/` хавтас):

```bash
npm run build
```
