import Phaser from 'phaser';
import { getHeroIntroQuote } from '../data/heroQuotes.js';
import { HeroCard } from '../ui/HeroCard.js';
import {
  CLASS_STYLE,
  COLORS,
  GAME_HEIGHT,
  GAME_WIDTH,
  RARITY_STYLE,
  createButton,
  createClassIcon,
  createCroppedPortrait,
  createPanel,
} from '../ui/Theme.js';
import { SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import { ensureHeroTextures } from '../utils/TextureLoader.js';

const ALL_CLASSES = Object.keys(CLASS_STYLE);
const ALL_RARITIES = ['D', 'C', 'B', 'A', 'S', 'SS'];

export class SummonScene extends Phaser.Scene {
  constructor() {
    super({ key: 'SummonScene' });
    this.isRevealing = false;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.isRevealing = false;
    this.heroes = this.registry.get('heroesData') || [];

    this.events.once('shutdown', () => {
      this.isRevealing = false;
      this.time?.removeAllEvents();
      this.tweens?.killAll();
    });

    createPanel(this, 0, 0, GAME_WIDTH, 54, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    this.add
      .text(GAME_WIDTH / 2 + 12, 27, 'ИХ ХААНЫ ДУУДЛАГА (GACHA)', {
        fontFamily: '"Cinzel", serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      44,
      27,
      68,
      32,
      '← Буцах',
      () => {
        if (this.isRevealing) return;
        SoundFX.click();
        this.scene.start('LobbyScene');
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder, textColor: '#e2e8f0' }
    );

    this.currencyText = this.add
      .text(GAME_WIDTH / 2, 74, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#38bdf8',
      })
      .setOrigin(0.5);

    this.pityText = this.add
      .text(GAME_WIDTH / 2, 96, '', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    // Main Gacha Summon Chamber Frame
    createPanel(this, 18, 114, GAME_WIDTH - 36, 470, {
      fillColor: 0x0e1320,
      borderColor: COLORS.goldDark,
      borderWidth: 2,
      radius: 14,
    });

    // Ambient Summon Portal Rings
    const portalOuter = this.add.graphics({ x: GAME_WIDTH / 2, y: 344 });
    portalOuter.lineStyle(2, COLORS.goldDark, 0.35);
    portalOuter.strokeCircle(0, 0, 128);
    portalOuter.lineStyle(1.5, 0x38bdf8, 0.28);
    portalOuter.strokeCircle(0, 0, 98);
    this.tweens.add({
      targets: portalOuter,
      scale: { from: 0.96, to: 1.04 },
      alpha: { from: 0.7, to: 1 },
      duration: 1800,
      yoyo: true,
      repeat: -1,
    });

    this.add
      .text(GAME_WIDTH / 2, 134, 'SS 4% · S 14% · A 30% · B–D 52% (10 таталт бүрт A+ баталгаатай)', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        color: COLORS.textMuted,
      })
      .setOrigin(0.5);

    this.resultsContainer = this.add.container(0, 0);
    this.statusBanner = this.add
      .text(GAME_WIDTH / 2, 560, 'Доорх товч дээр дарж 272 баатрын сангаас сугалаарай!', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11.5px',
        color: '#e2e8f0',
      })
      .setOrigin(0.5);

    // Subtle prompt inside idle chamber
    const idleHint = this.add
      .text(
        GAME_WIDTH / 2,
        344,
        '✨\nИХ ТЭНГЭРИЙН ДУУДЛАГА\n\nХүссэн дуудлагаа дарж\nшинэ баатар сугална уу',
        {
          fontFamily: '"Cinzel", serif',
          fontSize: '13px',
          color: '#94a3b8',
          align: 'center',
          lineSpacing: 6,
        }
      )
      .setOrigin(0.5);
    this.resultsContainer.add(idleHint);

    // Pull Controls
    createButton(
      this,
      122,
      636,
      188,
      54,
      '1× Дуудлага\n(150 💎)',
      () => this.performPull(1, 150),
      { fillColor: 0x1e293b, borderColor: COLORS.gold, fontSize: '13px' }
    );

    createButton(
      this,
      328,
      636,
      188,
      54,
      '5× Дуудлага\n(700 💎)',
      () => this.performPull(5, 700),
      { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '13px' }
    );

    createButton(
      this,
      GAME_WIDTH / 2,
      724,
      260,
      38,
      '🎁 Туршилтын Бэлэг (+600 💎 Авах)',
      () => {
        if (this.isRevealing) return;
        SoundFX.heal();
        SaveManager.update((d) => {
          d.gems += 600;
          return d;
        });
        this.refreshCounters();
      },
      { fillColor: 0x0f172a, borderColor: COLORS.emerald, textColor: '#34d399', fontSize: '12px' }
    );

    // Full-Screen Theatrical Gacha Reveal Layer
    this.revealOverlay = this.add.container(0, 0).setDepth(80);
    this.ensureSparkTexture();
    this.refreshCounters();
  }

  ensureSparkTexture() {
    if (!this.textures.exists('gacha_spark')) {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xffffff, 0.3);
      g.fillCircle(16, 16, 15);
      g.fillStyle(0xffffff, 0.8);
      g.fillCircle(16, 16, 8);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(16, 16, 4);
      g.generateTexture('gacha_spark', 32, 32);
      g.destroy();
    }
  }

  refreshCounters() {
    const save = SaveManager.load();
    this.currencyText.setText(
      `💎 Эрдэнэс: ${save.gems.toLocaleString()}   |   🪙 Алт: ${save.gold.toLocaleString()}   |   Баатар: ${save.ownedHeroes.length}/${this.heroes.length}`
    );
    this.pityText.setText(`Баталгаат A+ баатрын тоолуур: ${save.pityCounter} / 10`);
  }

  rollOneHero(forceHighTier = false) {
    const r = Math.random() * 100;
    let rarity = 'C';
    if (forceHighTier) {
      rarity = r < 18 ? 'SS' : r < 52 ? 'S' : 'A';
    } else if (r < 4) {
      rarity = 'SS';
    } else if (r < 18) {
      rarity = 'S';
    } else if (r < 48) {
      rarity = 'A';
    } else if (r < 74) {
      rarity = 'B';
    } else if (r < 90) {
      rarity = 'C';
    } else {
      rarity = 'D';
    }

    const pool = this.heroes.filter((h) => h.rarity === rarity);
    const list = pool.length > 0 ? pool : this.heroes;
    return list[Math.floor(Math.random() * list.length)];
  }

  performPull(count, gemCost) {
    if (this.isRevealing) return;

    const save = SaveManager.load();
    if (save.gems < gemCost) {
      this.statusBanner.setText('⚠️ Эрдэнэс хүрэлцэхгүй байна. Дорх туршилтын бэлгээс авна уу!');
      return;
    }

    this.isRevealing = true;
    SaveManager.update((d) => {
      d.gems -= gemCost;
      return d;
    });

    const pulled = [];
    for (let i = 0; i < count; i += 1) {
      const current = SaveManager.load();
      const nextPity = current.pityCounter + 1;
      const forceHigh = nextPity >= 10;
      const hero = this.rollOneHero(forceHigh);
      const isHigh = ['A', 'S', 'SS'].includes(hero.rarity);

      SaveManager.update((d) => {
        d.pityCounter = isHigh ? 0 : d.pityCounter + 1;
        return d;
      });
      const res = SaveManager.unlockHero(hero.card_id, 150, 30);
      pulled.push({ hero, isDuplicate: res.isDuplicate });
    }

    this.refreshCounters();

    // Start preloading pulled hero textures right away while roulette vortex spins
    ensureHeroTextures(
      this,
      pulled.map((p) => p.hero.card_id),
      this.heroes
    );

    this.playSummonVortexThenReveal(pulled);
  }

  spawnGachaBurst(x, y, colorHex, count = 18, maxRadius = 150) {
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const dist = maxRadius * (0.45 + Math.random() * 0.65);
      const sp = this.add
        .image(x, y, 'gacha_spark')
        .setTint(colorHex)
        .setScale(0.35 + Math.random() * 0.55)
        .setDepth(85);
      this.revealOverlay.add(sp);
      this.tweens.add({
        targets: sp,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        scale: 0.04,
        alpha: 0,
        duration: 420 + Math.random() * 220,
        ease: 'Cubic.easeOut',
        onComplete: () => sp.destroy(),
      });
    }
  }

  playSummonVortexThenReveal(pulled) {
    this.revealOverlay.removeAll(true);
    const cx = GAME_WIDTH / 2;
    const cy = 370;

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x04060c, 0.94);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    backdrop.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
      Phaser.Geom.Rectangle.Contains
    );
    this.revealOverlay.add(backdrop);

    // Stage 1: Swirling Summoning Vortex & Random Card Silhouette Roulette
    SoundFX.playSummonCharge();

    const ring1 = this.add.graphics({ x: cx, y: cy });
    ring1.lineStyle(3, COLORS.goldBright, 0.9);
    ring1.strokeCircle(0, 0, 118);
    ring1.lineStyle(2, 0x38bdf8, 0.7);
    ring1.strokeCircle(0, 0, 88);

    const vortexText = this.add
      .text(cx, 152, '✨ ХУВЬ ЗАЯАНЫ ДУУДЛАГА ✨', {
        fontFamily: '"Cinzel", serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#fef08a',
      })
      .setOrigin(0.5);

    // Roulette cycling card/class preview at center
    const rouletteSlot = this.add.container(cx, cy);
    const cardBack = this.add.graphics();
    cardBack.fillStyle(0x111827, 0.96);
    cardBack.fillRoundedRect(-56, -74, 112, 148, 12);
    cardBack.lineStyle(2.5, COLORS.goldBright, 1);
    cardBack.strokeRoundedRect(-56, -74, 112, 148, 12);
    rouletteSlot.add(cardBack);

    let rouletteIcon = createClassIcon(this, 'Cavalry', 0, -10, 64);
    const rouletteRarity = this.add
      .text(0, 46, '?', {
        fontFamily: '"Cinzel", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fef08a',
      })
      .setOrigin(0.5);
    rouletteSlot.add([rouletteIcon, rouletteRarity]);

    this.revealOverlay.add([ring1, vortexText, rouletteSlot]);

    this.tweens.add({
      targets: ring1,
      scale: { from: 0.4, to: 1.15 },
      alpha: { from: 0.3, to: 1 },
      duration: 850,
      ease: 'Cubic.easeOut',
    });

    // Inward spiraling sparks
    for (let i = 0; i < 16; i += 1) {
      const ang = (Math.PI * 2 * i) / 16;
      const sp = this.add
        .image(cx + Math.cos(ang) * 190, cy + Math.sin(ang) * 190, 'gacha_spark')
        .setTint(i % 2 === 0 ? 0xfbbf24 : 0x38bdf8)
        .setScale(0.5);
      this.revealOverlay.add(sp);
      this.tweens.add({
        targets: sp,
        x: cx,
        y: cy,
        scale: 0.1,
        alpha: 0,
        delay: i * 35,
        duration: 550,
        ease: 'Quad.easeIn',
        onComplete: () => sp.destroy(),
      });
    }

    // Roulette ticks flashing random classes + rarities before locking on
    let tickStep = 0;
    const rouletteEvent = this.time.addEvent({
      delay: 95,
      repeat: 9,
      callback: () => {
        if (!this.scene.isActive() || !this.revealOverlay?.scene) return;
        SoundFX.playRouletteTick(tickStep);
        const rndCls = ALL_CLASSES[Math.floor(Math.random() * ALL_CLASSES.length)];
        const rndRar = ALL_RARITIES[Math.floor(Math.random() * ALL_RARITIES.length)];
        const nextIcon = createClassIcon(this, rndCls, 0, -10, 64);
        rouletteSlot.replace(rouletteIcon, nextIcon, true);
        rouletteIcon = nextIcon;
        rouletteRarity.setText(rndRar);
        rouletteSlot.setScale(0.92);
        this.tweens.add({ targets: rouletteSlot, scale: 1.04, duration: 75 });
        tickStep += 1;
      },
    });

    // Order pulls so highest rarity or last card highlights nicely
    const rarityScore = { SS: 6, S: 5, A: 4, B: 3, C: 2, D: 1 };
    const ordered =
      pulled.length === 1
        ? pulled
        : [...pulled].sort(
            (a, b) => (rarityScore[a.hero.rarity] || 0) - (rarityScore[b.hero.rarity] || 0)
          );

    this.time.delayedCall(1050, () => {
      rouletteEvent.remove(false);
      if (!this.scene.isActive()) return;
      this.revealCardSequence(ordered, 0, pulled);
    });
  }

  revealCardSequence(ordered, index, originalPulled) {
    if (!this.scene.isActive() || !this.revealOverlay?.scene) return;
    if (index >= ordered.length) {
      this.finishRevealToSummary(originalPulled);
      return;
    }

    const entry = ordered[index];
    const hero = entry.hero;
    const isLast = index === ordered.length - 1;
    const cls = CLASS_STYLE[hero.combat_class] || CLASS_STYLE.Swordsman;
    const rStyle = RARITY_STYLE[hero.rarity] || RARITY_STYLE.B;
    const quote = getHeroIntroQuote(hero);

    this.revealOverlay.removeAll(true);
    const cx = GAME_WIDTH / 2;
    const cy = 344;

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x04060c, 0.95);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    backdrop.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
      Phaser.Geom.Rectangle.Contains
    );
    this.revealOverlay.add(backdrop);

    // Top counter & Skip button
    if (ordered.length > 1) {
      const cntTxt = this.add
        .text(24, 32, `${index + 1} / ${ordered.length}`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fde68a',
        })
        .setOrigin(0, 0.5);
      const skipBtn = createButton(
        this,
        GAME_WIDTH - 58,
        32,
        88,
        30,
        'Алгасах ▶',
        () => {
          SoundFX.click();
          this.time.removeAllEvents();
          this.finishRevealToSummary(originalPulled);
        },
        { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, fontSize: '10.5px', radius: 6 }
      );
      this.revealOverlay.add([cntTxt, skipBtn]);
    }

    // ---- STAGE 2: CLASS EMBLEM LOGO SLAM ----
    const stageContainer = this.add.container(0, 0);
    this.revealOverlay.add(stageContainer);

    SoundFX.playClassSlam(hero.combat_class);
    this.spawnGachaBurst(cx, cy, cls.hex, 16, 130);

    const classHalo = this.add.graphics({ x: cx, y: cy });
    classHalo.fillStyle(cls.hex, 0.18);
    classHalo.fillCircle(0, 0, 92);
    classHalo.lineStyle(3, cls.hex, 0.9);
    classHalo.strokeCircle(0, 0, 84);

    const classLogo = createClassIcon(this, hero.combat_class, cx, cy, 114);
    classLogo.setScale(2.4).setAlpha(0);

    const classLabel = this.add
      .text(cx, cy + 96, `${cls.mn.toUpperCase()} БҮЛЭГ`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#f8fafc',
      })
      .setOrigin(0.5);

    stageContainer.add([classHalo, classLogo, classLabel]);
    this.tweens.add({
      targets: classLogo,
      scale: 1,
      alpha: 1,
      duration: 280,
      ease: 'Back.easeOut',
    });

    // ---- STAGE 3: RARITY CREST BURST (SS / S / A / B / C / D) ----
    this.time.delayedCall(620, () => {
      if (!this.scene.isActive() || !stageContainer?.scene) return;
      stageContainer.removeAll(true);

      SoundFX.playRarityBurst(hero.rarity);
      if (hero.rarity === 'SS' || hero.rarity === 'S') {
        this.cameras.main.shake(220, hero.rarity === 'SS' ? 0.012 : 0.007);
      }
      this.spawnGachaBurst(cx, cy, rStyle.hex, hero.rarity === 'SS' ? 28 : 20, 175);

      const pillar = this.add.graphics();
      pillar.fillStyle(rStyle.hex, 0.22);
      pillar.fillRect(cx - 58, 70, 116, 560);
      pillar.fillStyle(0xffffff, 0.14);
      pillar.fillRect(cx - 22, 70, 44, 560);

      const rarCircle = this.add.graphics({ x: cx, y: cy - 10 });
      rarCircle.fillStyle(0x090b10, 0.95);
      rarCircle.fillCircle(0, 0, 74);
      rarCircle.lineStyle(4, rStyle.hex, 1);
      rarCircle.strokeCircle(0, 0, 74);

      const rarBig = this.add
        .text(cx, cy - 12, rStyle.label, {
          fontFamily: '"Cinzel", serif',
          fontSize: hero.rarity.length > 1 ? '58px' : '66px',
          fontStyle: 'bold',
          color: rStyle.text,
          stroke: '#000000',
          strokeThickness: 6,
        })
        .setOrigin(0.5)
        .setScale(2.6)
        .setAlpha(0);

      const rarSub = this.add
        .text(
          cx,
          cy + 88,
          hero.rarity === 'SS'
            ? '★ ДОМОГТ SS ЗЭРЭГЛЭЛ! ★'
            : hero.rarity === 'S'
            ? '★ ХОВОР S ЗЭРЭГЛЭЛ! ★'
            : `${rStyle.label} ЗЭРЭГЛЭЛИЙН БААТАР`,
          {
            fontFamily: '"Cinzel", serif',
            fontSize: '15px',
            fontStyle: 'bold',
            color: rStyle.text,
          }
        )
        .setOrigin(0.5);

      stageContainer.add([pillar, rarCircle, rarBig, rarSub]);
      this.tweens.add({
        targets: rarBig,
        scale: 1,
        alpha: 1,
        duration: 280,
        ease: 'Back.easeOut',
      });
    });

    // ---- STAGE 4: HERO PORTRAIT, NAME, INTRO QUOTE & VOICE ----
    this.time.delayedCall(1280, () => {
      if (!this.scene.isActive() || !stageContainer?.scene) return;
      stageContainer.removeAll(true);

      // Flash fade
      const flash = this.add.graphics();
      flash.fillStyle(0xffffff, 0.65);
      flash.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
      stageContainer.add(flash);
      this.tweens.add({
        targets: flash,
        alpha: 0,
        duration: 320,
        onComplete: () => flash.destroy(),
      });

      this.spawnGachaBurst(cx, 286, rStyle.hex, 22, 160);
      SoundFX.playHeroSummonVoice(hero);

      // Status Pill (NEW vs SHARDS)
      const statusRibbon = createPanel(this, cx - 102, 74, 204, 28, {
        fillColor: entry.isDuplicate ? 0x1e293b : 0x065f46,
        borderColor: entry.isDuplicate ? COLORS.goldDark : COLORS.emerald,
        borderWidth: 1.5,
        radius: 14,
      });
      const statusTxt = this.add
        .text(cx, 88, entry.isDuplicate ? '+30★ ХЭЛТЭРХИЙ · +150 АЛТ' : '✨ ШИНЭ БААТАР НЭЭГДЛЭЭ!', {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#fef08a',
        })
        .setOrigin(0.5);

      // Ornate Hero Reveal Frame
      const cardW = 196;
      const cardH = 264;
      const cardY = 250;
      const glowRing = this.add.graphics();
      glowRing.fillStyle(rStyle.hex, 0.16);
      glowRing.fillRoundedRect(cx - cardW / 2 - 10, cardY - cardH / 2 - 10, cardW + 20, cardH + 20, 16);

      const frameBg = createPanel(this, cx - cardW / 2, cardY - cardH / 2, cardW, cardH, {
        fillColor: 0x111623,
        borderColor: rStyle.hex,
        borderWidth: 3,
        radius: 12,
      });

      let portrait = createCroppedPortrait(this, hero.card_id, cx, cardY - 12, cardW - 14, cardH - 52);
      const rarBadge = this.add
        .text(cx - cardW / 2 + 14, cardY - cardH / 2 + 16, rStyle.label, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '13px',
          fontStyle: 'bold',
          backgroundColor: '#090b10',
          color: rStyle.text,
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0, 0.5);

      const clsBg = this.add.graphics();
      clsBg.fillStyle(0x090b10, 0.9);
      clsBg.fillCircle(cx + cardW / 2 - 24, cardY - cardH / 2 + 22, 17);
      const clsEmblem = createClassIcon(
        this,
        hero.combat_class,
        cx + cardW / 2 - 24,
        cardY - cardH / 2 + 22,
        28
      );

      const statsRibbon = this.add
        .text(cx, cardY + cardH / 2 - 20, `HP ${hero.hp} · ATK ${hero.attack} · SPD ${hero.speed}`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10.5px',
          fontStyle: 'bold',
          color: '#e2e8f0',
        })
        .setOrigin(0.5);

      // Hero Name & Faction
      const heroName = this.add
        .text(cx, 412, hero.name_mn, {
          fontFamily: '"Cinzel", serif',
          fontSize: '22px',
          fontStyle: 'bold',
          color: COLORS.textGold,
          align: 'center',
          wordWrap: { width: GAME_WIDTH - 48 },
        })
        .setOrigin(0.5);

      const heroMeta = this.add
        .text(cx, 440, `${hero.faction} · ${cls.mn}`, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '12px',
          color: '#94a3b8',
        })
        .setOrigin(0.5);

      // Illuminated Speech Quote Scroll + Soundwave Visualizer
      const quoteBox = createPanel(this, 28, 466, GAME_WIDTH - 56, 134, {
        fillColor: 0x0f1422,
        borderColor: COLORS.gold,
        borderWidth: 1.5,
        radius: 12,
      });

      const voiceHeader = this.add
        .text(cx, 486, `🔊 ${hero.name_mn.toUpperCase()} — ОРШИЛ ҮГ`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#fbbf24',
        })
        .setOrigin(0.5);

      const quoteText = this.add
        .text(cx, 534, `“${quote}”`, {
          fontFamily: '"Cinzel", serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#fef08a',
          align: 'center',
          wordWrap: { width: GAME_WIDTH - 92 },
          lineSpacing: 5,
        })
        .setOrigin(0.5)
        .setAlpha(0);

      this.tweens.add({
        targets: quoteText,
        alpha: 1,
        scale: { from: 0.92, to: 1 },
        duration: 380,
        ease: 'Back.easeOut',
      });

      // Animated audio visualizer bars
      const bars = [];
      for (let b = 0; b < 7; b += 1) {
        const bar = this.add.graphics({ x: cx - 36 + b * 12, y: 582 });
        bar.fillStyle(COLORS.goldBright, 0.9);
        bar.fillRoundedRect(-2, -6, 4, 12, 2);
        bars.push(bar);
        this.tweens.add({
          targets: bar,
          scaleY: { from: 0.4, to: 1.5 },
          duration: 180 + (b % 3) * 70,
          yoyo: true,
          repeat: 6,
        });
      }

      // Action Buttons at Bottom
      const replayVoiceBtn = createButton(
        this,
        126,
        666,
        176,
        44,
        '🔊 Дуу Дахин Сонсох',
        () => SoundFX.playHeroSummonVoice(hero),
        { fillColor: 0x1e293b, borderColor: COLORS.azure, fontSize: '11.5px' }
      );

      const continueBtn = createButton(
        this,
        324,
        666,
        176,
        44,
        isLast ? '✓ Дуусгах' : `Дараах (${index + 2}/${ordered.length}) ▶`,
        () => {
          SoundFX.click();
          this.revealCardSequence(ordered, index + 1, originalPulled);
        },
        { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '12.5px' }
      );

      stageContainer.add([
        statusRibbon,
        statusTxt,
        glowRing,
        frameBg,
        portrait,
        rarBadge,
        clsBg,
        clsEmblem,
        statsRibbon,
        heroName,
        heroMeta,
        quoteBox,
        voiceHeader,
        quoteText,
        ...bars,
        replayVoiceBtn,
        continueBtn,
      ]);

      // Swap portrait cleanly if texture finished streaming slightly after Stage 4 start
      ensureHeroTextures(this, [hero.card_id], this.heroes, () => {
        if (stageContainer?.scene && portrait?.scene && this.textures.exists(hero.card_id)) {
          const idx = stageContainer.getIndex(portrait);
          const rep = createCroppedPortrait(this, hero.card_id, cx, cardY - 12, cardW - 14, cardH - 52);
          portrait.destroy();
          if (idx >= 0) stageContainer.addAt(rep, idx);
          portrait = rep;
        }
      });
    });
  }

  finishRevealToSummary(pulled) {
    this.revealOverlay.removeAll(true);
    this.isRevealing = false;
    this.resultsContainer.removeAll(true);

    const positions =
      pulled.length === 1
        ? [{ x: GAME_WIDTH / 2, y: 345 }]
        : [
            { x: 96, y: 260 },
            { x: 225, y: 260 },
            { x: 354, y: 260 },
            { x: 158, y: 440 },
            { x: 292, y: 440 },
          ];

    const pulledCards = [];
    pulled.forEach((entry, idx) => {
      const pos = positions[idx];
      const card = new HeroCard(this, pos.x, pos.y, entry.hero, {
        mode: 'roster',
        width: pulled.length === 1 ? 154 : 114,
        height: pulled.length === 1 ? 210 : 152,
        selected: !entry.isDuplicate,
        onClick: () => {
          SoundFX.playHeroSummonVoice(entry.hero);
          this.statusBanner.setText(`${entry.hero.name_mn}: “${getHeroIntroQuote(entry.hero)}”`);
        },
      });
      card.setScale(0.3);
      card.setAlpha(0);
      this.tweens.add({
        targets: card,
        scale: 1,
        alpha: 1,
        duration: 240,
        delay: idx * 70,
        ease: 'Back.easeOut',
      });

      const tag = this.add
        .text(0, pulled.length === 1 ? -94 : -68, entry.isDuplicate ? '+30★ · +150 Алт' : 'ШИНЭ!', {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          fontStyle: 'bold',
          backgroundColor: entry.isDuplicate ? '#334155' : '#10b981',
          color: '#ffffff',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5);
      card.add(tag);
      pulledCards.push(card);
      this.resultsContainer.add(card);
    });

    ensureHeroTextures(
      this,
      pulled.map((p) => p.hero.card_id),
      this.heroes,
      () => {
        for (const card of pulledCards) {
          if (card.scene) card.refreshPortraitTexture();
        }
      }
    );

    const newCount = pulled.filter((p) => !p.isDuplicate).length;
    this.statusBanner.setText(
      newCount > 0
        ? `🎉 ${newCount} шинэ баатар нээгдлээ! Карт дээр дарж дууг сонсоно уу.`
        : 'Давхар баатар бүрт +30 Хэлтэрхий · +150 Алт олгогдлоо.'
    );
    this.refreshCounters();
  }
}
