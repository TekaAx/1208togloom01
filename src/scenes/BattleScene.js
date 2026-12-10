import Phaser from 'phaser';
import equipmentData from '../data/equipment.json';
import { BATTLE_STATE, BattleManager } from '../systems/BattleManager.js';
import { BattleVFX } from '../systems/BattleVFX.js';
import { HeroCard } from '../ui/HeroCard.js';
import { TurnOrderUI } from '../ui/TurnOrderUI.js';
import {
  CLASS_STYLE,
  COLORS,
  GAME_HEIGHT,
  GAME_WIDTH,
  createButton,
  createClassIcon,
  createCroppedPortrait,
  createPanel,
} from '../ui/Theme.js';
import { DIFFICULTY_CONFIG, SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import { ensureHeroTextures } from '../utils/TextureLoader.js';

export class BattleScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BattleScene' });
    this.speedMultiplier = 1;
    this.isAnimating = false;
  }

  init(data) {
    this.stageId = data?.stageId || SaveManager.load().selectedStage || 1;
    this.battleMode = data?.mode || 'CAMPAIGN';
    this.difficulty = data?.difficulty || SaveManager.load().selectedDifficulty || 'NORMAL';
    this.customStageConfig = data?.stageConfig || null;
    this.towerFloor = data?.towerFloor || 1;
    this.lockedFormation = Array.isArray(data?.lockedFormation) && data.lockedFormation.length === 6
      ? [...data.lockedFormation]
      : null;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.isAnimating = false;
    this.isWaveTransitioning = false;
    this.countdownActive = false;
    this.isSwapMode = false;
    this.swapFirstUid = null;
    this.pendingCommanderOrder = null;
    this.bossTrackerText = null;
    this.logText = null;
    this.activeHeroTitle = null;
    this.activeHeroMeta = null;
    this.activeSkillDesc = null;
    this.activePortraitContainer = null;
    this.dialogueContainer = null;
    this.battleEnded = false;

    this.events.once('shutdown', () => {
      this.isAnimating = true;
      SoundFX.stopBattleAmbience();
      this.time?.removeAllEvents();
      this.tweens?.killAll();
      if (this.tweens) this.tweens.timeScale = 1;
      if (this.time) this.time.timeScale = 1;
    });

    const heroesCatalog = this.registry.get('heroesData') || [];
    const enemiesList = this.registry.get('enemiesData') || [];
    const skillsConfig = this.registry.get('skillsData') || {};
    const save = SaveManager.load();

    this.speedMultiplier = [1, 2, 3].includes(save.battleSpeed) ? save.battleSpeed : 1;
    this.applyBattleSpeed();

    this.stageConfig =
      this.customStageConfig ||
      enemiesList.find((s) => s.stage_id === this.stageId) ||
      enemiesList[0];

    // Layer 1: Start Orchestral War Theme (battle_epic or boss_epic) + Terrain Wind/Fire
    SoundFX.startBattleAmbience(this.stageConfig, this.battleMode);

    // Full-Visibility Battlefield Backdrop
    const bgId = this.stageConfig.bgStageId || this.stageConfig.stage_id || 1;
    const bgKey = this.textures.exists(`stage_bg_${bgId}`) ? `stage_bg_${bgId}` : 'stage_bg_1';
    if (this.textures.exists(bgKey)) {
      const bg = this.add.image(GAME_WIDTH / 2, 344, bgKey);
      bg.setDisplaySize(GAME_WIDTH, 608);
      bg.setAlpha(0.95);
    }

    // Floating Atmospheric Battlefield Embers / Wind Sparks
    this.spawnArenaAtmosphere();

    const topFade = this.add.graphics();
    topFade.fillGradientStyle(0x090b10, 0x090b10, 0x090b10, 0x090b10, 0.55, 0.55, 0, 0);
    topFade.fillRect(0, 46, GAME_WIDTH, 50);

    const bottomFade = this.add.graphics();
    bottomFade.fillGradientStyle(0x090b10, 0x090b10, 0x090b10, 0x090b10, 0, 0, 0.65, 0.65);
    bottomFade.fillRect(0, 590, GAME_WIDTH, 60);

    // Build progression bonus map for player's locked active team
    const activeTeamSlots = this.lockedFormation || save.teamSlots;
    const heroById = new Map(heroesCatalog.map((h) => [h.card_id, h]));
    const playerHeroBonuses = new Map();
    for (const cid of activeTeamSlots) {
      const raw = heroById.get(cid);
      if (raw) {
        playerHeroBonuses.set(cid, SaveManager.getHeroProgressionBonuses(raw, save));
      }
    }

    this.battleManager = new BattleManager({
      heroesCatalog,
      skillsConfig,
      playerSlots: activeTeamSlots,
      stageConfig: this.stageConfig,
      playerHeroBonuses,
      mode: this.battleMode,
      difficulty: this.difficulty,
      maxRounds: this.battleMode === 'WORLD_BOSS' ? 10 : undefined,
    });
    this.battleManager.setAutoBattle(Boolean(save.autoBattle));

    this.vfx = new BattleVFX(this);
    this.targetLine = this.add.graphics().setDepth(32);
    this.previewContainer = this.add.container(0, 0).setDepth(55);

    // Top Turn Order UI
    this.turnOrderUI = new TurnOrderUI(this, 0, 0);

    // Active Terrain & Wave Badge Bar
    const terrain = this.stageConfig.terrain;
    const tBg = this.add.graphics().setDepth(28);
    tBg.fillStyle(0x090b10, 0.86);
    tBg.fillRoundedRect(10, 46, GAME_WIDTH - 20, 22, 6);
    tBg.lineStyle(1, COLORS.goldDark, 0.8);
    tBg.strokeRoundedRect(10, 46, GAME_WIDTH - 20, 22, 6);

    const terrainStr = terrain
      ? `${terrain.icon || '🌍'} ${terrain.name_mn}: ${terrain.desc_mn}`
      : `${this.stageConfig.region_mn || 'Тулааны Талбар'}`;
    this.add
      .text(18, 57, terrainStr.slice(0, this.battleManager.maxWaves > 1 ? 33 : 56), {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0, 0.5)
      .setDepth(29);

    const diffCfg = DIFFICULTY_CONFIG[this.difficulty] || DIFFICULTY_CONFIG.NORMAL;
    const initialWaveStr =
      this.battleManager.maxWaves > 1
        ? `🌊 ДАВ ${this.battleManager.currentWave}/${this.battleManager.maxWaves} · ${diffCfg.label_mn}`
        : this.battleMode === 'WORLD_BOSS'
        ? '👑 БОСС RAID'
        : `🗼 ${this.towerFloor}-Р ДАВ`;
    this.waveBadgeText = this.add
      .text(GAME_WIDTH - 16, 57, initialWaveStr, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        fontStyle: 'bold',
        color: this.battleManager.maxWaves > 1 ? diffCfg.textColor : '#fde68a',
      })
      .setOrigin(1, 0.5)
      .setDepth(29);

    // World Boss Raid Aura, Crown Plaque & Live Damage/HP Tracker
    if (this.battleMode === 'WORLD_BOSS') {
      const aura = this.add.graphics({ x: 236, y: 156 }).setDepth(5);
      aura.fillStyle(0xdc2626, 0.22);
      aura.fillCircle(0, 0, 92);
      aura.lineStyle(2, 0xef4444, 0.65);
      aura.strokeCircle(0, 0, 82);
      aura.lineStyle(2, COLORS.goldBright, 0.8);
      aura.strokeCircle(0, 0, 92);
      this.tweens.add({
        targets: aura,
        scale: { from: 0.96, to: 1.06 },
        alpha: { from: 0.75, to: 1 },
        duration: 1100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });

      const bossHud = createPanel(this, 44, 244, GAME_WIDTH - 88, 28, {
        fillColor: 0x3b0712,
        fillAlpha: 0.94,
        borderColor: COLORS.goldBright,
        borderWidth: 1.5,
        radius: 8,
      });
      bossHud.setDepth(28);
      this.bossTrackerText = this.add
        .text(GAME_WIDTH / 2, 258, '👑 БОСС ЭЭЛЖ: 1/10 · ХОХИРОЛ: 0', {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#fef08a',
        })
        .setOrigin(0.5)
        .setDepth(29);
    }

    // HeroCard formation (Supports single giant World Boss or 6v6 grid)
    this.cardByUid = new Map();

    for (const hero of this.battleManager.heroes) {
      const isSingleGiantBoss = this.battleMode === 'WORLD_BOSS' && hero.team === 'enemy';
      const coords = this.getSlotScreenCoords(hero.team, hero.slotIndex, isSingleGiantBoss);
      hero.homeX = coords.x;
      hero.homeY = coords.y;

      const card = new HeroCard(this, coords.x, coords.y, hero, {
        mode: 'battle',
        width: isSingleGiantBoss ? 132 : 84,
        height: isSingleGiantBoss ? 140 : 90,
        onClick: () => this.onCardTapped(hero),
      });
      if (isSingleGiantBoss) {
        const crownPill = this.add
          .text(0, -76, '👑 ИХ БОСС', {
            fontFamily: '"Cinzel", serif',
            fontSize: '10px',
            fontStyle: 'bold',
            backgroundColor: '#7f1d1d',
            color: '#fef08a',
            padding: { x: 6, y: 2 },
          })
          .setOrigin(0.5);
        card.add(crownPill);
      }
      this.cardByUid.set(hero.uid, card);
    }

    // Left-Edge Floating Circular Tactical Controls
    this.soundBadge = this.createFloatingBadgeButton(
      34,
      374,
      save.soundEnabled !== false ? '🔊' : '🔇',
      save.soundEnabled !== false ? 0x1e293b : 0x3b0f12,
      save.soundEnabled !== false ? COLORS.gold : COLORS.crimson,
      save.soundEnabled !== false ? '#fde68a' : '#fca5a5',
      () => this.toggleBattleSound()
    );

    this.createFloatingBadgeButton(
      34,
      430,
      '←',
      0x1e3a5f,
      0x60a5fa,
      '#f8fafc',
      () => {
        SoundFX.click();
        SoundFX.stopBattleAmbience();
        this.tweens.timeScale = 1;
        this.time.timeScale = 1;
        this.scene.start('LobbyScene');
      }
    );

    this.autoBadge = this.createFloatingBadgeButton(
      34,
      486,
      this.battleManager.autoBattle ? 'AUTO\nON' : 'AUTO',
      this.battleManager.autoBattle ? 0x065f46 : 0x292524,
      this.battleManager.autoBattle ? COLORS.emerald : COLORS.goldDark,
      this.battleManager.autoBattle ? '#6ee7b7' : '#e2e8f0',
      () => this.toggleAutoBattle()
    );

    this.speedBadge = this.createFloatingBadgeButton(
      34,
      542,
      `${this.speedMultiplier}×`,
      this.speedMultiplier > 1 ? 0x7c2d12 : 0x1e293b,
      this.speedMultiplier > 1 ? COLORS.goldBright : COLORS.goldDark,
      this.speedMultiplier > 1 ? '#fef08a' : '#f8fafc',
      () => this.cycleBattleSpeed()
    );

    // Interactive Commander Tactical Bar (Usable anytime, even during AUTO!)
    createPanel(this, 0, 588, GAME_WIDTH, 34, {
      fillColor: 0x0e1320,
      fillAlpha: 0.95,
      borderColor: COLORS.goldDark,
      borderWidth: 1,
      radius: 0,
    });

    this.spiritText = this.add
      .text(8, 605, '🔥40', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0, 0.5);

    this.orderRushBtn = createButton(
      this,
      106,
      605,
      94,
      26,
      '⚔️Давшилт·60',
      () => this.onCommanderOrderPressed('RUSH'),
      { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '9.5px' }
    );
    this.orderPhalanxBtn = createButton(
      this,
      204,
      605,
      92,
      26,
      '🛡️Бамбай·45',
      () => this.onCommanderOrderPressed('PHALANX'),
      { fillColor: 0x0c4a6e, borderColor: 0x38bdf8, textColor: '#e0f2fe', fontSize: '9.5px' }
    );
    this.orderRallyBtn = createButton(
      this,
      298,
      605,
      86,
      26,
      '🔥Хилэн·50',
      () => this.onCommanderOrderPressed('RALLY'),
      { fillColor: 0x581c87, borderColor: 0xc084fc, textColor: '#f3e8ff', fontSize: '9.5px' }
    );
    this.swapBtn = createButton(
      this,
      395,
      605,
      96,
      26,
      '⇄ Сэлгээ (2)',
      () => this.toggleSwapMode(),
      { fillColor: 0x064e3b, borderColor: 0x34d399, textColor: '#a7f3d0', fontSize: '9.5px' }
    );

    // Slim Stage + Live Combat Log Strip
    createPanel(this, 0, 622, GAME_WIDTH, 26, {
      fillColor: 0x090b10,
      fillAlpha: 0.92,
      borderColor: COLORS.goldDark,
      borderWidth: 1,
      radius: 0,
    });

    this.stageLabel = this.add
      .text(10, 635, `${this.stageConfig.name_mn}`.slice(0, 22), {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0.5);

    this.logText = this.add
      .text(GAME_WIDTH - 10, 635, 'Тулаан эхэллээ!', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        color: '#e2e8f0',
      })
      .setOrigin(1, 0.5);

    // Bottom Command HUD
    createPanel(this, 0, 648, GAME_WIDTH, GAME_HEIGHT - 648, {
      fillColor: 0x0b0e15,
      borderColor: COLORS.goldDark,
      borderWidth: 1.5,
      radius: 0,
    });

    this.activePortraitContainer = this.add.container(44, 718);

    this.activeHeroTitle = this.add
      .text(84, 654, '', {
        fontFamily: '"Cinzel", serif',
        fontSize: '12.5px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);

    this.activeHeroMeta = this.add
      .text(84, 672, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        color: '#94a3b8',
      })
      .setOrigin(0, 0);

    this.activeSkillDesc = this.add
      .text(84, 688, '', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        color: '#e2e8f0',
        wordWrap: { width: GAME_WIDTH - 96 },
      })
      .setOrigin(0, 0);

    this.basicBtn = createButton(
      this,
      134,
      766,
      104,
      42,
      '⚔️ ДОВТЛОХ',
      () => this.onBasicButtonPressed(),
      {
        fillColor: 0x1e293b,
        hoverColor: 0x334155,
        borderColor: COLORS.azure,
        textColor: '#f8fafc',
        fontSize: '11px',
      }
    );

    this.guardBtn = createButton(
      this,
      246,
      766,
      108,
      42,
      '🛡️ ХАМГААЛАХ',
      () => this.onGuardButtonPressed(),
      {
        fillColor: 0x0c4a6e,
        hoverColor: 0x0369a1,
        borderColor: 0x38bdf8,
        textColor: '#e0f2fe',
        fontSize: '10.5px',
      }
    );

    this.ultBtn = createButton(
      this,
      374,
      766,
      134,
      42,
      '🔥 ULT (0%)',
      () => this.onUltimateButtonPressed(),
      {
        fillColor: 0x7c2d12,
        hoverColor: 0x9a3412,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '11px',
      }
    );

    const neededHeroIds = [
      ...this.battleManager.heroes.map((h) => h.card_id),
      ...(this.stageConfig.boss_dialogue || []).map((d) => d.card_id),
    ];

    // Render initial TurnOrderUI, Commander Spirit bar, and HeroCard states immediately
    // even when all hero textures are already cached (ensureHeroTextures skips onComplete).
    this.refreshAllCardsAndHud();

    ensureHeroTextures(this, neededHeroIds, heroesCatalog, () => {
      if (!this.isSceneAlive()) return;
      for (const card of this.cardByUid.values()) {
        if (card.scene) card.refreshPortraitTexture();
      }
      this.refreshAllCardsAndHud();
    });

    this.dialogueContainer = this.add.container(0, 0).setDepth(90);
    if (Array.isArray(this.stageConfig.boss_dialogue) && this.stageConfig.boss_dialogue.length > 0) {
      this.showBossDialogue(this.stageConfig.boss_dialogue, 0, heroesCatalog);
    } else {
      this.time.delayedCall(180, () => {
        if (this.isSceneAlive()) {
          this.playBattleCountdown(() => this.nextTurnLoop());
        }
      });
    }
  }

  isSceneAlive() {
    if (!this.scene || !this.sys) return false;
    const status = this.sys.settings?.status;
    return status === Phaser.Scenes.CREATING || status === Phaser.Scenes.RUNNING || this.scene.isActive();
  }

  showBossDialogue(lines, index, heroesCatalog) {
    if (!this.isSceneAlive() || !this.dialogueContainer?.scene) return;
    this.dialogueContainer.removeAll(true);
    if (!lines || index >= lines.length) {
      this.time.delayedCall(120, () => {
        if (this.isSceneAlive()) {
          this.playBattleCountdown(() => this.nextTurnLoop());
        }
      });
      return;
    }

    const item = lines[index];
    const isEnemy = item.side === 'enemy';
    const isLast = index === lines.length - 1;
    const heroRaw = heroesCatalog.find((h) => h.card_id === item.card_id);
    if (heroRaw) {
      SoundFX.playHeroUltimateVoice(heroRaw);
    }

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.72);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    backdrop.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
      Phaser.Geom.Rectangle.Contains
    );

    const panel = createPanel(this, 24, 248, GAME_WIDTH - 48, 224, {
      fillColor: 0x0f1420,
      borderColor: isEnemy ? COLORS.crimson : COLORS.goldBright,
      borderWidth: 2,
      radius: 12,
    });

    const portrait = createCroppedPortrait(this, item.card_id, 86, 344, 88, 120);
    const pBorder = this.add.graphics();
    pBorder.lineStyle(2, isEnemy ? COLORS.crimson : COLORS.goldBright, 1);
    pBorder.strokeRoundedRect(42, 284, 88, 120, 8);

    const roleTag = this.add
      .text(146, 272, isEnemy ? '🔥 ДАЙСНЫ УДИРДАГЧ' : '⚔️ МАНАЙ ЖАНЖИН', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: isEnemy ? '#fca5a5' : '#fde68a',
      })
      .setOrigin(0, 0);

    const speakerName = this.add
      .text(146, 290, item.name, {
        fontFamily: '"Cinzel", serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#f8fafc',
        wordWrap: { width: 260 },
      })
      .setOrigin(0, 0);

    const speechText = this.add
      .text(146, 322, `“${item.line}”`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '12.5px',
        color: '#e2e8f0',
        wordWrap: { width: 256 },
        lineSpacing: 5,
      })
      .setOrigin(0, 0);

    const nextBtn = createButton(
      this,
      GAME_WIDTH / 2 + 48,
      434,
      212,
      36,
      isLast ? '⚔️ ТУЛААН ЭХЛЭХ' : 'Дараах ▶',
      () => {
        SoundFX.click();
        this.showBossDialogue(lines, index + 1, heroesCatalog);
      },
      {
        fillColor: isLast ? 0x7c2d12 : 0x1e293b,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '12px',
      }
    );

    const skipBtn = createButton(
      this,
      78,
      434,
      82,
      36,
      'Алгасах',
      () => {
        SoundFX.click();
        if (this.dialogueContainer?.scene) this.dialogueContainer.removeAll(true);
        this.time.delayedCall(100, () => {
          if (this.isSceneAlive()) {
            this.playBattleCountdown(() => this.nextTurnLoop());
          }
        });
      },
      { fillColor: 0x0f172a, borderColor: COLORS.ironBorder, fontSize: '10.5px' }
    );

    this.dialogueContainer.add([
      backdrop,
      panel,
      portrait,
      pBorder,
      roleTag,
      speakerName,
      speechText,
      nextBtn,
      skipBtn,
    ]);
  }

  playBattleCountdown(onComplete) {
    if (!this.isSceneAlive() || this.countdownActive) return;
    this.countdownActive = true;

    // Play countdown at real 1x dramatic cadence before restoring selected battle speed
    if (this.time) this.time.timeScale = 1;
    if (this.tweens) this.tweens.timeScale = 1;

    const isSpecialBattle =
      this.battleMode === 'WORLD_BOSS' ||
      this.stageConfig?.stage_id === 12 ||
      Boolean(this.stageConfig?.boss_dialogue?.length);
    const beatMs = isSpecialBattle ? 740 : 620;

    const overlay = this.add.container(0, 0).setDepth(96);
    const scrim = this.add.graphics();
    scrim.fillStyle(0x05070c, 0.62);
    scrim.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    scrim.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
      Phaser.Geom.Rectangle.Contains
    );

    const centerY = 342;
    const banner = this.add.graphics();
    banner.fillStyle(0x0b0f19, 0.94);
    banner.fillRect(0, centerY - 88, GAME_WIDTH, 176);
    banner.lineStyle(2.5, isSpecialBattle ? COLORS.crimson : COLORS.goldBright, 0.95);
    banner.lineBetween(0, centerY - 88, GAME_WIDTH, centerY - 88);
    banner.lineBetween(0, centerY + 88, GAME_WIDTH, centerY + 88);

    const stageSubtitle = this.add
      .text(
        GAME_WIDTH / 2,
        centerY - 62,
        `${isSpecialBattle ? '👑 ' : ''}${this.stageConfig?.name_mn || 'ТУЛААН БЭЛЭН'}`.slice(0, 42),
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#fde68a',
        }
      )
      .setOrigin(0.5);

    const ring = this.add.graphics({ x: GAME_WIDTH / 2, y: centerY + 2 });
    const countText = this.add
      .text(GAME_WIDTH / 2, centerY + 2, '3', {
        fontFamily: '"Cinzel", serif',
        fontSize: '86px',
        fontStyle: 'bold',
        color: '#fef08a',
        stroke: '#000000',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    const subPrompt = this.add
      .text(GAME_WIDTH / 2, centerY + 62, '🔒 БҮРЭЛДЭХҮҮН БАТАЛГААЖЛАА', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#cbd5e1',
      })
      .setOrigin(0.5);

    const countdownTimers = [];
    let finished = false;
    const finishSequence = () => {
      if (finished || !this.isSceneAlive()) return;
      finished = true;
      countdownTimers.forEach((t) => t?.remove?.(false));
      this.cameras.main.pan(GAME_WIDTH / 2, GAME_HEIGHT / 2, 180, 'Cubic.easeOut');
      this.cameras.main.zoomTo(1, 180, 'Cubic.easeOut');
      this.tweens.add({
        targets: overlay,
        alpha: 0,
        duration: 180,
        onComplete: () => {
          if (overlay.scene) overlay.destroy();
          this.countdownActive = false;
          this.applyBattleSpeed();
          if (typeof onComplete === 'function') onComplete();
        },
      });
    };

    const skipCountdownBtn = createButton(
      this,
      GAME_WIDTH - 58,
      centerY + 114,
      96,
      28,
      'Алгасах ▶',
      () => {
        SoundFX.click();
        SoundFX.countdownGo();
        finishSequence();
      },
      { fillColor: 0x0f172a, borderColor: COLORS.ironBorder, textColor: '#cbd5e1', fontSize: '10px' }
    );

    overlay.add([scrim, banner, ring, stageSubtitle, countText, subPrompt, skipCountdownBtn]);

    const promptMap = {
      3: '🔒 БҮРЭЛДЭХҮҮН БАТАЛГААЖЛАА · КАМЕР ТАЛБАРТ',
      2: '⚔️ ХОЁР ТАЛЫН БААТРУУД БАЙРЛАЛАА ЭЗЭЛЛЭЭ',
      1: '🔥 ДАЙСАН ОЙРТОЖ БАЙНА · ТУЛААН БЭЛЭН!',
    };

    const showNumber = (num) => {
      if (finished || !this.isSceneAlive() || !overlay.scene) return;
      SoundFX.countdownTick(num);
      countText.setText(String(num));
      countText.setFontSize(86);
      countText.setColor(num === 1 ? '#fb923c' : '#fef08a');
      countText.setScale(1.7);
      countText.setAlpha(0.25);
      subPrompt.setText(promptMap[num] || 'БЭЛДЭЭРЭЙ...');

      if (num === 3) {
        this.cameras.main.zoomTo(1.03, 360, 'Sine.easeOut');
      } else if (num === 2) {
        this.cameras.main.zoomTo(1.05, 360, 'Sine.easeOut');
        for (const card of this.cardByUid.values()) {
          if (card.scene) {
            this.tweens.add({ targets: card, scale: 1.06, duration: 150, yoyo: true });
          }
        }
      } else if (num === 1) {
        this.cameras.main.zoomTo(1.07, 360, 'Sine.easeOut');
        this.cameras.main.pan(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 18, 360, 'Sine.easeOut');
      }

      ring.clear();
      ring.lineStyle(4, num === 1 ? 0xfb923c : COLORS.goldBright, 0.9);
      ring.strokeCircle(0, 0, 56);
      ring.setScale(0.55);
      ring.setAlpha(0.95);

      this.tweens.add({
        targets: countText,
        scale: 1,
        alpha: 1,
        duration: 240,
        ease: 'Back.easeOut',
      });
      this.tweens.add({
        targets: ring,
        scale: 1.55,
        alpha: 0,
        duration: 460,
        ease: 'Cubic.easeOut',
      });
    };

    const showFightBanner = () => {
      if (finished || !this.isSceneAlive() || !overlay.scene) return;
      SoundFX.countdownGo();
      this.cameras.main.pan(GAME_WIDTH / 2, GAME_HEIGHT / 2, 180, 'Cubic.easeOut');
      this.cameras.main.zoomTo(1, 180, 'Cubic.easeOut');
      this.cameras.main.shake(190, 0.009);
      this.vfx?.spawnImpactBurst(GAME_WIDTH / 2, centerY + 2, 0xfbbf24, 20, 130);

      countText.setText('⚔️ ДАЙН!');
      countText.setFontSize(46);
      countText.setColor('#fca5a5');
      countText.setScale(0.55);
      countText.setAlpha(1);
      subPrompt.setText('ТУЛААН ЭХЭЛЛЭЭ!');
      subPrompt.setColor('#fef08a');

      ring.clear();
      ring.lineStyle(5, 0xef4444, 1);
      ring.strokeCircle(0, 0, 68);
      ring.setScale(0.6);
      ring.setAlpha(1);

      this.tweens.add({
        targets: countText,
        scale: 1.12,
        duration: 210,
        ease: 'Back.easeOut',
      });
      this.tweens.add({
        targets: ring,
        scale: 2.15,
        alpha: 0,
        duration: 500,
        ease: 'Cubic.easeOut',
      });

      countdownTimers.push(this.time.delayedCall(640, finishSequence));
    };

    showNumber(3);
    countdownTimers.push(this.time.delayedCall(beatMs, () => showNumber(2)));
    countdownTimers.push(this.time.delayedCall(beatMs * 2, () => showNumber(1)));
    countdownTimers.push(this.time.delayedCall(beatMs * 3, () => showFightBanner()));
  }

  createFloatingBadgeButton(x, y, label, fillColor, borderColor, textColor, onClick) {
    const container = this.add.container(x, y).setDepth(35);
    const radius = 22;
    const bg = this.add.graphics();
    const draw = (fill, border) => {
      bg.clear();
      bg.fillStyle(fill, 0.94);
      bg.fillCircle(0, 0, radius);
      bg.lineStyle(2, border, 1);
      bg.strokeCircle(0, 0, radius);
    };
    draw(fillColor, borderColor);

    const txt = this.add
      .text(0, 0, label, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: textColor,
        align: 'center',
      })
      .setOrigin(0.5);

    container.add([bg, txt]);
    container.setSize(radius * 2, radius * 2);
    container.setInteractive({ useHandCursor: true });
    container.on('pointerdown', () => container.setScale(0.92));
    container.on('pointerup', () => {
      container.setScale(1);
      onClick();
    });
    container.on('pointerout', () => container.setScale(1));

    container.updateStyle = (newLabel, newFill, newBorder, newTextColor) => {
      txt.setText(newLabel);
      txt.setColor(newTextColor);
      draw(newFill, newBorder);
    };
    return container;
  }

  applyBattleSpeed() {
    if (this.tweens) this.tweens.timeScale = this.speedMultiplier;
    if (this.time) this.time.timeScale = this.speedMultiplier;
  }

  cycleBattleSpeed() {
    SoundFX.click();
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : this.speedMultiplier === 2 ? 3 : 1;
    this.applyBattleSpeed();
    SaveManager.update((d) => {
      d.battleSpeed = this.speedMultiplier;
      return d;
    });
    this.speedBadge.updateStyle(
      `${this.speedMultiplier}×`,
      this.speedMultiplier > 1 ? 0x7c2d12 : 0x1e293b,
      this.speedMultiplier > 1 ? COLORS.goldBright : COLORS.goldDark,
      this.speedMultiplier > 1 ? '#fef08a' : '#f8fafc'
    );
    this.logText.setText(`Тоглоомын хурд: ${this.speedMultiplier}×`);
  }

  toggleBattleSound() {
    const next = SaveManager.update((d) => {
      d.soundEnabled = !(d.soundEnabled !== false);
      return d;
    });
    const enabled = next.soundEnabled !== false;
    this.soundBadge.updateStyle(
      enabled ? '🔊' : '🔇',
      enabled ? 0x1e293b : 0x3b0f12,
      enabled ? COLORS.gold : COLORS.crimson,
      enabled ? '#fde68a' : '#fca5a5'
    );
    if (enabled) {
      SoundFX.click();
      SoundFX.startBattleAmbience(this.stageConfig, this.battleMode);
      this.logText?.setText('🔊 Сүртэй тулааны хөгжим & 4 давхар дуу асаалаа');
    } else {
      SoundFX.stopBattleAmbience();
      this.logText?.setText('🔇 Тулааны дуу хаагдлаа');
    }
  }

  spawnArenaAtmosphere() {
    this.vfx?.initTextures();
    this.time.addEvent({
      delay: 420,
      loop: true,
      callback: () => {
        if (!this.isSceneAlive() || !this.textures.exists('vfx_spark')) return;
        const isIcy = this.stageConfig?.terrain?.id === 'alpine_ice';
        const tint = isIcy ? 0xbae6fd : 0xfbbf24;
        const startX = Math.random() * GAME_WIDTH;
        const startY = isIcy ? 60 + Math.random() * 140 : 480 + Math.random() * 130;
        const ember = this.add
          .image(startX, startY, 'vfx_spark')
          .setDepth(4)
          .setTint(tint)
          .setScale(0.14 + Math.random() * 0.16)
          .setAlpha(0.42);
        this.tweens.add({
          targets: ember,
          x: startX + (Math.random() - 0.3) * 85,
          y: isIcy ? startY + 220 : startY - 220,
          alpha: 0,
          duration: 2100 + Math.random() * 900,
          ease: 'Sine.easeOut',
          onComplete: () => ember.destroy(),
        });
      },
    });
  }

  toggleAutoBattle() {
    SoundFX.click();
    const nextAuto = !this.battleManager.autoBattle;
    this.battleManager.setAutoBattle(nextAuto);
    SaveManager.update((d) => {
      d.autoBattle = nextAuto;
      return d;
    });

    this.autoBadge.updateStyle(
      nextAuto ? 'AUTO\nON' : 'AUTO',
      nextAuto ? 0x065f46 : 0x292524,
      nextAuto ? COLORS.emerald : COLORS.goldDark,
      nextAuto ? '#6ee7b7' : '#e2e8f0'
    );

    if (nextAuto) {
      this.logText.setText('AUTO идэвхтэй · Ultimate шууд хэрэглэнэ');
      if (this.battleManager.state === BATTLE_STATE.AI_THINKING && !this.isAnimating) {
        this.runAiTurn();
      }
    } else {
      this.logText.setText('Гар удирдлага руу шилжлээ');
    }
  }

  getSlotScreenCoords(team, slotIndex, isSingleGiantBoss = false) {
    if (isSingleGiantBoss) {
      return { x: 236, y: 156 };
    }
    const colXs = [114, 236, 358];
    const row = slotIndex < 3 ? 0 : 1;
    const col = slotIndex % 3;
    const x = colXs[col] || 236;
    const y = team === 'enemy' ? (row === 1 ? 112 : 214) : row === 0 ? 438 : 538;
    return { x, y };
  }

  toggleSwapMode() {
    if (this.countdownActive) return;
    if (this.battleManager.swapCharges <= 0) {
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 570, 'Сэлгээний эрх дууссан!', { color: '#f87171', fontSize: '12px' });
      return;
    }
    SoundFX.click();
    this.isSwapMode = !this.isSwapMode;
    this.swapFirstUid = null;
    if (this.logText?.scene) {
      this.logText.setText(
        this.isSwapMode ? '⇄ Сэлгэх 2 манай баатрыг дарж сонго!' : 'Сэлгээ цуцлагдлаа'
      );
    }
    this.refreshAllCardsAndHud();
  }

  onCommanderOrderPressed(orderId) {
    if (this.countdownActive || !this.isSceneAlive()) return;
    if (this.battleManager.state === BATTLE_STATE.VICTORY || this.battleManager.state === BATTLE_STATE.DEFEAT) {
      return;
    }
    const costs = { RUSH: 60, PHALANX: 45, RALLY: 50 };
    if (this.battleManager.commanderSpirit < (costs[orderId] || 999)) {
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 565, '🔥 Жанжны Сүлд хүрэлцэхгүй!', {
        color: '#fbbf24',
        fontSize: '12px',
      });
      return;
    }
    if (this.isAnimating) {
      this.pendingCommanderOrder = orderId;
      if (this.logText?.scene) this.logText.setText('⚡ Жанжны тушаал ээлж дуусмагц орно...');
      return;
    }
    this.executeCommanderOrder(orderId);
  }

  executeCommanderOrder(orderId) {
    const res = this.battleManager.triggerCommanderOrder(orderId);
    if (!res.ok) {
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 565, res.error || 'Боломжгүй', {
        color: '#f87171',
        fontSize: '12px',
      });
      return;
    }

    SoundFX.commanderOrder();
    const accent = orderId === 'PHALANX' ? 0x38bdf8 : orderId === 'RALLY' ? 0xc084fc : 0xfbbf24;
    this.vfx.playBannerSweepVFX(res.title, 'ЖАНЖНЫ ТУШААЛ ИДЭВХЭЖЛЭЭ!', accent);
    this.cameras.main.shake(150, 0.0075);

    if (orderId === 'RUSH' && res.actors?.length) {
      res.actors.forEach((ally, idx) => {
        const card = this.cardByUid.get(ally.uid);
        const tgt = res.targets?.[idx] || res.targets?.[0];
        if (card && tgt) {
          this.vfx.playBasicAttackVFX(ally, tgt, card, null);
        }
      });
    } else if (res.actors?.length) {
      res.actors.forEach((ally) => {
        this.vfx.spawnImpactBurst(ally.homeX, ally.homeY, accent, 8, 34);
      });
    }

    this.playCombatEvents(res.events, res.actors?.[0] || null, 'COMMANDER', null);
    this.refreshAllCardsAndHud();

    const postOutcome = this.battleManager.checkOutcome();
    if (postOutcome === BATTLE_STATE.WAVE_CLEARED) {
      this.handleWaveCleared();
    } else if (postOutcome === BATTLE_STATE.VICTORY || postOutcome === BATTLE_STATE.DEFEAT) {
      this.handleBattleEnd(postOutcome === BATTLE_STATE.VICTORY);
    }
  }

  nextTurnLoop() {
    if (!this.isSceneAlive() || this.isWaveTransitioning) return;

    if (this.pendingCommanderOrder) {
      const queued = this.pendingCommanderOrder;
      this.pendingCommanderOrder = null;
      this.executeCommanderOrder(queued);
      if (
        this.battleManager.state === BATTLE_STATE.WAVE_CLEARED ||
        this.battleManager.state === BATTLE_STATE.VICTORY ||
        this.battleManager.state === BATTLE_STATE.DEFEAT
      ) {
        return;
      }
    }

    const turnResult = this.battleManager.advanceTurn();
    this.refreshAllCardsAndHud();

    if (turnResult.events?.length) {
      this.playCombatEvents(turnResult.events);
    }

    if (turnResult.status === BATTLE_STATE.WAVE_CLEARED) {
      this.handleWaveCleared();
      return;
    }

    if (turnResult.status === BATTLE_STATE.VICTORY || turnResult.status === BATTLE_STATE.DEFEAT) {
      this.handleBattleEnd(turnResult.status === BATTLE_STATE.VICTORY);
      return;
    }

    if (turnResult.status === 'TURN_SKIPPED') {
      if (this.logText?.scene) {
        this.logText.setText((turnResult.reason || 'Ээлж өнжлөө').slice(0, 38));
      }
      this.time.delayedCall(480, () => {
        if (this.isSceneAlive()) this.nextTurnLoop();
      });
      return;
    }

    if (
      turnResult.status === BATTLE_STATE.AI_THINKING ||
      (this.battleManager.autoBattle && turnResult.status === BATTLE_STATE.AWAITING_PLAYER_INPUT)
    ) {
      this.time.delayedCall(300, () => {
        if (this.isSceneAlive()) this.runAiTurn();
      });
    } else if (turnResult.status === BATTLE_STATE.AWAITING_PLAYER_INPUT && this.logText?.scene) {
      this.logText.setText(
        `${turnResult.actor?.name_mn || 'Баатар'}: Бай дээр дар эсвэл доорх товч дар!`.slice(0, 42)
      );
    }
  }

  onCardTapped(hero) {
    if (this.countdownActive) return;

    // Mid-battle tactical row swap works even during AUTO mode
    if (this.isSwapMode) {
      if (hero.team !== 'player' || !hero.isAlive) {
        this.vfx.spawnNumberPopup(hero.homeX, hero.homeY - 18, 'Өөрийн амьд баатрыг сонго!', {
          color: '#fbbf24',
          fontSize: '11px',
        });
        return;
      }
      SoundFX.click();
      if (!this.swapFirstUid) {
        this.swapFirstUid = hero.uid;
        this.refreshAllCardsAndHud();
        return;
      }
      if (this.swapFirstUid === hero.uid) {
        this.swapFirstUid = null;
        this.refreshAllCardsAndHud();
        return;
      }
      const swapRes = this.battleManager.swapPlayerPositions(this.swapFirstUid, hero.uid);
      this.isSwapMode = false;
      this.swapFirstUid = null;
      if (swapRes.ok) {
        SoundFX.positionShift();
        const cardA = this.cardByUid.get(swapRes.heroA.uid);
        const cardB = this.cardByUid.get(swapRes.heroB.uid);
        const cA = this.getSlotScreenCoords('player', swapRes.heroA.slotIndex);
        const cB = this.getSlotScreenCoords('player', swapRes.heroB.slotIndex);
        cardA?.moveToSlotPosition(cA.x, cA.y);
        cardB?.moveToSlotPosition(cB.x, cB.y);
        this.vfx.spawnNumberPopup(cA.x, cA.y - 20, '⇄ СЭЛГЭЭ', { color: '#34d399', fontSize: '11px' });
        this.vfx.spawnNumberPopup(cB.x, cB.y - 20, '⇄ СЭЛГЭЭ', { color: '#34d399', fontSize: '11px' });
      }
      this.refreshAllCardsAndHud();
      return;
    }

    if (this.isAnimating || this.battleManager.state !== BATTLE_STATE.AWAITING_PLAYER_INPUT) {
      return;
    }

    const valid = this.battleManager.getValidTargetsForActiveActor();
    if (!valid.some((h) => h.uid === hero.uid)) {
      this.vfx.spawnNumberPopup(hero.homeX, hero.homeY - 18, 'Онох боломжгүй', {
        color: '#94a3b8',
        fontSize: '11px',
      });
      return;
    }

    SoundFX.click();
    if (this.battleManager.selectedTargetUid === hero.uid) {
      this.executePlayerTurn(this.battleManager.selectedActionMode);
    } else {
      this.battleManager.selectTarget(hero.uid);
      this.refreshAllCardsAndHud();
    }
  }

  onBasicButtonPressed() {
    if (this.isAnimating || this.battleManager.state !== BATTLE_STATE.AWAITING_PLAYER_INPUT) {
      return;
    }
    SoundFX.click();
    this.battleManager.setActionMode('BASIC');
    this.executePlayerTurn('BASIC');
  }

  onGuardButtonPressed() {
    if (this.isAnimating || this.battleManager.state !== BATTLE_STATE.AWAITING_PLAYER_INPUT) {
      return;
    }
    SoundFX.tankGuard();
    const res = this.battleManager.executePlayerGuard();
    if (!res.ok) return;
    this.animateActionAndAdvance(res);
  }

  onUltimateButtonPressed() {
    if (this.isAnimating || this.battleManager.state !== BATTLE_STATE.AWAITING_PLAYER_INPUT) {
      return;
    }
    const actor = this.battleManager.activeHero;
    if (!actor || !actor.canUseUltimate()) {
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 570, 'Rage 100% болоогүй!', {
        color: '#f59e0b',
        fontSize: '13px',
      });
      return;
    }
    SoundFX.click();
    this.battleManager.setActionMode('ULTIMATE');
    this.executePlayerTurn('ULTIMATE');
  }

  executePlayerTurn(mode) {
    const res = this.battleManager.executePlayerAction(mode);
    if (!res.ok) {
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 570, res.error || 'Алдаа', {
        color: '#f87171',
        fontSize: '13px',
      });
      return;
    }
    this.animateActionAndAdvance(res);
  }

  runAiTurn() {
    if (this.isAnimating || !this.isSceneAlive()) return;
    const res = this.battleManager.executeAiTurn();
    if (!res.ok) {
      this.nextTurnLoop();
      return;
    }
    this.animateActionAndAdvance(res);
  }

  animateActionAndAdvance(res) {
    if (!this.isSceneAlive()) return;
    this.isAnimating = true;
    if (this.previewContainer?.scene) this.previewContainer.removeAll(true);
    if (this.targetLine?.scene) this.targetLine.clear();

    const actor = res.attacker;
    const actorCard = this.cardByUid.get(actor.uid);
    const isUlt = res.actionType === 'ULTIMATE';
    const primaryTarget = res.targets?.[0] || actor;

    let hasFinishedImpact = false;
    const finishAfterImpact = () => {
      if (hasFinishedImpact || !this.isSceneAlive()) return;
      hasFinishedImpact = true;
      this.playCombatEvents(res.events, actor, res.actionType, res.skill);
      if (res.enemySuld) {
        this.vfx.playBannerSweepVFX(res.enemySuld.title, res.enemySuld.subtitle, 0xdc2626);
        this.cameras.main.shake(150, 0.007);
        this.playCombatEvents(res.enemySuld.events, null, 'COMMANDER', null);
      }
      this.refreshAllCardsAndHud();
      this.time.delayedCall(isUlt ? 460 : 300, () => {
        if (!this.isSceneAlive()) return;
        this.isAnimating = false;
        this.nextTurnLoop();
      });
    };

    // Failsafe guarantee so animation locks can never freeze the turn loop
    this.time.delayedCall(isUlt ? 2400 : 1200, () => {
      if (!hasFinishedImpact && this.isSceneAlive()) {
        finishAfterImpact();
      }
    });

    if (res.actionType === 'GUARD') {
      if (actorCard) {
        this.tweens.add({ targets: actorCard, scale: 1.12, duration: 130, yoyo: true });
      }
      this.vfx.spawnImpactBurst(actor.homeX, actor.homeY, 0x38bdf8, 12, 42);
      this.time.delayedCall(220, finishAfterImpact);
      return;
    }

    if (isUlt) {
      // Layer 4: Duck ambient/music and play hero peak battle voice + class burst
      SoundFX.ultimate();
      SoundFX.playHeroUltimateVoice(actor);
      this.cameras.main.shake(180, 0.009);
      this.vfx.playUltimateSkillVFX(actor, res.targets || [primaryTarget], res.skill, actorCard, () => {
        SoundFX.classAttack(actor.combat_class);
        finishAfterImpact();
      });
    } else {
      // Layer 2 & 3: Class-specific weapon SFX + short warrior battle grunt ("Хаа!" / "Уухай!")
      SoundFX.grunt(actor, 'ATTACK');
      SoundFX.classAttack(actor.combat_class);
      this.vfx.playBasicAttackVFX(actor, primaryTarget, actorCard, finishAfterImpact);
    }
  }

  playCombatEvents(events, actor = null, actionType = 'BASIC', skill = null) {
    let totalDamage = 0;
    let totalHeal = 0;

    for (const ev of events) {
      if (ev.type === 'GUARD') {
        SoundFX.tankGuard();
        const tankCard = this.cardByUid.get(ev.target.uid);
        if (tankCard) {
          this.vfx.flashCardHit(tankCard, 0x38bdf8);
          this.vfx.spawnImpactBurst(ev.target.homeX, ev.target.homeY, 0x38bdf8, 8, 28);
        }
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 26, `🛡️ -${ev.amount}`, {
          color: '#7dd3fc',
          fontSize: '13px',
          subLabel: 'ХАМГААЛЛАА',
        });
      } else if (ev.type === 'COMBO') {
        totalDamage += ev.amount;
        SoundFX.comboChain();
        const partnerCard = this.cardByUid.get(ev.partner.uid);
        this.vfx.playComboChainVFX(ev.attacker, ev.partner, ev.target, partnerCard, ev.comboName);
        this.cameras.main.shake(95, 0.006);
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 36, `⚡ -${ev.amount}`, {
          color: '#fef08a',
          fontSize: '16px',
          isBig: true,
          subLabel: 'КОМБО ЦОХИЛТ!',
        });
        if (ev.died) {
          this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY + 14, '☠️ ЯЛАГДЛАА', {
            color: '#fca5a5',
            fontSize: '11px',
          });
        }
      } else if (ev.type === 'COUNTER') {
        SoundFX.counterRiposte();
        const defCard = this.cardByUid.get(ev.attacker.uid);
        this.vfx.playCounterAttackVFX(ev.attacker, ev.target, defCard);
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 28, `🛡️ -${ev.amount}`, {
          color: '#38bdf8',
          fontSize: '15px',
          subLabel: 'ХАРИУ ЦОХИЛТ!',
        });
        if (ev.died) {
          this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY + 14, '☠️ ЯЛАГДЛАА', {
            color: '#fca5a5',
            fontSize: '11px',
          });
        }
      } else if (ev.type === 'POSITION_SHIFT') {
        SoundFX.positionShift();
        const tgtCard = this.cardByUid.get(ev.target.uid);
        const tgtCoords = this.getSlotScreenCoords(ev.target.team, ev.target.slotIndex, ev.target.isBoss);
        tgtCard?.moveToSlotPosition(tgtCoords.x, tgtCoords.y);
        if (ev.swappedHero) {
          const swCard = this.cardByUid.get(ev.swappedHero.uid);
          const swCoords = this.getSlotScreenCoords(
            ev.swappedHero.team,
            ev.swappedHero.slotIndex,
            ev.swappedHero.isBoss
          );
          swCard?.moveToSlotPosition(swCoords.x, swCoords.y);
        }
        this.vfx.spawnNumberPopup(tgtCoords.x, tgtCoords.y - 28, ev.label || '💨 БАЙР ШИЛЖИВ', {
          color: '#fb923c',
          fontSize: '11.5px',
        });
      } else if (ev.type === 'DAMAGE') {
        totalDamage += ev.amount;
        const card = this.cardByUid.get(ev.target.uid);
        SoundFX.classImpact(actor?.combat_class, ev.target.combat_class, ev.isCrit);
        if (ev.isCrit || Math.random() < 0.45) {
          SoundFX.grunt(ev.target, 'HIT');
        }

        // Dynamic "Juice" Screen Shake on Crits & Heavy Strikes
        if (ev.isCrit) {
          this.cameras.main.shake(125, 0.0085);
        } else if (actor?.combat_class === 'Support' || actor?.combat_class === 'Cavalry') {
          this.cameras.main.shake(75, 0.004);
        }

        if (card) {
          this.vfx.flashCardHit(card, ev.isCrit ? 0xfef08a : 0xef4444);
          this.tweens.add({
            targets: card,
            x: ev.target.homeX + (Math.random() > 0.5 ? 9 : -9),
            duration: 48,
            yoyo: true,
            repeat: ev.isCrit ? 3 : 2,
            onComplete: () => {
              if (card.scene) card.setX(ev.target.homeX);
            },
          });
        }

        const label = ev.isCrit ? `💥 -${ev.amount}` : `-${ev.amount}`;
        const color = ev.isCrit
          ? '#fef08a'
          : ev.relation === 'ADVANTAGE'
          ? '#fb923c'
          : ev.relation === 'DISADVANTAGE'
          ? '#cbd5e1'
          : '#f87171';
        const subLabel = ev.isCrit
          ? 'КРИТИК!'
          : ev.relation === 'ADVANTAGE'
          ? 'ДАВУУ +25%'
          : ev.relation === 'DISADVANTAGE'
          ? 'СУЛ -20%'
          : null;

        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 22, label, {
          color,
          fontSize: '16px',
          isBig: ev.isCrit || actionType === 'ULTIMATE',
          subLabel,
        });

        if (ev.died) {
          this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY + 12, '☠️ ЯЛАГДЛАА', {
            color: '#fca5a5',
            fontSize: '11px',
          });
        }
      } else if (ev.type === 'HEAL') {
        totalHeal += ev.amount;
        SoundFX.heal();
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 18, `+${ev.amount} HP`, {
          color: '#34d399',
          fontSize: '15px',
          isBig: actionType === 'ULTIMATE',
        });
      } else if (ev.type === 'SHIELD') {
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 34, `+${ev.amount} Бамбай`, {
          color: '#38bdf8',
          fontSize: '12px',
        });
      } else if (ev.type === 'BUFF' || ev.type === 'DEBUFF') {
        const clr = ev.type === 'BUFF' ? '#fde047' : '#f472b6';
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY + 14, ev.label, {
          color: clr,
          fontSize: '11px',
        });
      } else if (ev.type === 'BLEED_TICK') {
        this.vfx.spawnNumberPopup(ev.target.homeX, ev.target.homeY - 18, `-${ev.amount} Цус`, {
          color: '#fb7185',
          fontSize: '13px',
        });
      }
    }

    if (actor && this.logText?.scene) {
      const actionLabel =
        actionType === 'ULTIMATE'
          ? skill?.name_mn || 'Ultimate'
          : actionType === 'GUARD'
          ? 'Сөрөг Хамгаалалт'
          : actionType === 'COMMANDER'
          ? 'Жанжны Тушаал'
          : actor.basic_attack_name;
      if (totalDamage > 0) {
        this.logText.setText(`${actor.name_mn}: -${totalDamage} хохирол (${actionLabel})`.slice(0, 40));
      } else if (totalHeal > 0) {
        this.logText.setText(`${actor.name_mn}: +${totalHeal} эмчилгээ (${actionLabel})`.slice(0, 40));
      }
    }
  }

  refreshTargetPreviews(active, validTargets) {
    this.previewContainer.removeAll(true);
    this.targetLine.clear();

    const isPlayerInput = this.battleManager.state === BATTLE_STATE.AWAITING_PLAYER_INPUT;
    if (!isPlayerInput || !active || active.team !== 'player' || this.isAnimating) {
      return;
    }

    const mode = active.canUseUltimate() && this.battleManager.selectedActionMode === 'ULTIMATE' ? 'ULTIMATE' : 'BASIC';
    const calc = this.battleManager.damageCalculator;

    const selected = validTargets.find((h) => h.uid === this.battleManager.selectedTargetUid) || validTargets[0];
    if (selected) {
      this.targetLine.lineStyle(2, COLORS.goldBright, 0.55);
      this.targetLine.lineBetween(active.homeX, active.homeY - 30, selected.homeX, selected.homeY + 30);
      this.targetLine.fillStyle(0xef4444, 0.8);
      this.targetLine.fillCircle(selected.homeX, selected.homeY, 5);
    }

    for (const target of validTargets) {
      const est = calc.estimateActionPreview(active, target, mode, this.battleManager.heroes);
      if (!est) continue;

      let text = `~${est.amount}`;
      let bgHex = 0x111827;
      let borderHex = 0x64748b;
      let textColor = '#f8fafc';

      if (est.isHeal) {
        text = `♥ +${est.amount}`;
        bgHex = 0x064e3b;
        borderHex = 0x10b981;
        textColor = '#6ee7b7';
      } else if (est.isShield) {
        text = `🛡 +${est.amount}`;
        bgHex = 0x0c4a6e;
        borderHex = 0x38bdf8;
        textColor = '#7dd3fc';
      } else if (est.relation === 'ADVANTAGE') {
        text = `⚡~${est.amount} +25%`;
        bgHex = 0x451a03;
        borderHex = 0xf59e0b;
        textColor = '#fde68a';
      } else if (est.relation === 'DISADVANTAGE') {
        text = `▼~${est.amount} -20%`;
        bgHex = 0x1e293b;
        borderHex = 0x475569;
        textColor = '#94a3b8';
      } else {
        text = `⚔~${est.amount}`;
        bgHex = 0x1e1b4b;
        borderHex = 0xef4444;
        textColor = '#fecaca';
      }

      const pillW = Math.min(82, Math.max(54, text.length * 6.5 + 10));
      const py = target.homeY - (target.isBoss ? 76 : 48);
      const g = this.add.graphics();
      g.fillStyle(bgHex, 0.92);
      g.fillRoundedRect(target.homeX - pillW / 2, py - 8, pillW, 16, 4);
      g.lineStyle(1, borderHex, 0.95);
      g.strokeRoundedRect(target.homeX - pillW / 2, py - 8, pillW, 16, 4);

      const lbl = this.add
        .text(target.homeX, py, text, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          fontStyle: 'bold',
          color: textColor,
        })
        .setOrigin(0.5);

      this.previewContainer.add([g, lbl]);
    }
  }

  refreshAllCardsAndHud() {
    if (!this.isSceneAlive() || !this.logText?.scene || !this.activePortraitContainer?.scene) {
      return;
    }

    const active = this.battleManager.activeHero;
    const isPlayerInput = this.battleManager.state === BATTLE_STATE.AWAITING_PLAYER_INPUT;
    const validTargets = isPlayerInput ? this.battleManager.getValidTargetsForActiveActor() : [];
    const validSet = new Set(validTargets.map((h) => h.uid));

    for (const hero of this.battleManager.heroes) {
      const card = this.cardByUid.get(hero.uid);
      if (!card || !card.scene) continue;
      card.refreshBattleState({
        isActiveTurn: active && active.uid === hero.uid,
        isValidTarget: validSet.has(hero.uid),
        isSelectedTarget: this.battleManager.selectedTargetUid === hero.uid,
        isSwapSelected: this.isSwapMode && this.swapFirstUid === hero.uid,
      });
    }

    this.refreshTargetPreviews(active, validTargets);

    const spirit = this.battleManager.commanderSpirit || 0;
    this.spiritText?.setText(`🔥${spirit}`);
    this.orderRushBtn?.setButtonState({ isDisabled: spirit < 60 });
    this.orderPhalanxBtn?.setButtonState({ isDisabled: spirit < 45 });
    this.orderRallyBtn?.setButtonState({ isDisabled: spirit < 50 });
    this.swapBtn?.setButtonState({
      newLabel: this.isSwapMode ? '✕ Болих' : `⇄ Сэлгээ (${this.battleManager.swapCharges})`,
      isDisabled: !this.isSwapMode && this.battleManager.swapCharges <= 0,
    });

    const queue = this.battleManager.turnManager.getUpcomingOrder(7);
    this.turnOrderUI?.updateOrder(this.battleManager.turnManager.roundNumber, queue);

    if (this.bossTrackerText && this.bossTrackerText.scene) {
      const dmg = this.battleManager.getTotalPlayerDamage();
      const boss = this.battleManager.getTeamHeroes('enemy')[0];
      const bossHp = boss ? `${boss.currentHp.toLocaleString()}` : '0';
      this.bossTrackerText.setText(
        `👑 БОСС HP: ${bossHp} · ЭЭЛЖ: ${Math.min(10, this.battleManager.turnManager.roundNumber)}/10 · ХОХИРОЛ: ${dmg.toLocaleString()}`
      );
    }

    if (this.waveBadgeText && this.waveBadgeText.scene && this.battleManager.maxWaves > 1) {
      const diffCfg = DIFFICULTY_CONFIG[this.difficulty] || DIFFICULTY_CONFIG.NORMAL;
      this.waveBadgeText.setText(
        `🌊 ДАВ ${this.battleManager.currentWave}/${this.battleManager.maxWaves} · ${diffCfg.label_mn}`
      );
    }

    if (this.battleManager.battleLog[0] && !this.isAnimating && !this.isSwapMode && this.logText?.scene) {
      this.logText.setText(this.battleManager.battleLog[0].slice(0, 38));
    }

    this.activePortraitContainer.removeAll(true);
    if (active) {
      const portrait = createCroppedPortrait(this, active.card_id, 0, 0, 56, 72);
      const border = this.add.graphics();
      border.lineStyle(2, active.team === 'player' ? COLORS.goldBright : COLORS.crimson, 1);
      border.strokeRoundedRect(-28, -36, 56, 72, 6);
      const clsBg = this.add.graphics();
      clsBg.fillStyle(0x090b10, 0.9);
      clsBg.fillCircle(20, -28, 11);
      const clsLogo = createClassIcon(this, active.combat_class, 20, -28, 20);
      this.activePortraitContainer.add([portrait, border, clsBg, clsLogo]);

      const cls = CLASS_STYLE[active.combat_class] || CLASS_STYLE.Swordsman;
      this.activeHeroTitle.setText(
        `${active.name_mn} (${active.team === 'player' ? 'Манай' : 'Дайсан'})`
      );
      this.activeHeroMeta.setText(
        `${cls.mn} · ATK ${active.getEffectiveAttack()} · SPD ${active.getEffectiveSpeed()} · RAGE ${active.rage}%`
      );
      this.activeSkillDesc.setText(
        (active.canUseUltimate()
          ? `🔥 Ultimate бэлэн: ${active.ultimate_description}`
          : active.ultimate_description
        ).slice(0, 100)
      );

      const canAct = isPlayerInput && active.team === 'player';
      this.basicBtn.setButtonState({
        newLabel: `⚔️ ${active.basic_attack_name.slice(0, 9)}`,
        isDisabled: !canAct,
      });
      this.guardBtn.setButtonState({
        newLabel: '🛡️ ХАМГААЛ',
        isDisabled: !canAct,
      });
      this.ultBtn.setButtonState({
        newLabel: `🔥 ULT (${active.rage}%)`,
        isDisabled: !canAct || !active.canUseUltimate(),
      });
    } else {
      this.activeHeroTitle?.setText('Тулаанд бэлтгэж байна...');
      this.activeHeroMeta?.setText('Байрлал ба Сүр хүч шалгаж байна');
      this.activeSkillDesc?.setText('');
      this.basicBtn?.setButtonState({ isDisabled: true });
      this.guardBtn?.setButtonState({ isDisabled: true });
      this.ultBtn?.setButtonState({ isDisabled: true });
    }
  }

  handleWaveCleared() {
    if (this.battleEnded || this.isWaveTransitioning || !this.isSceneAlive()) return;
    this.isWaveTransitioning = true;
    this.isAnimating = true;

    const waveRes = this.battleManager.advanceWave();
    if (!waveRes.ok) {
      this.isWaveTransitioning = false;
      this.handleBattleEnd(true);
      return;
    }

    // Remove previous wave's enemy cards cleanly; keep player cards untouched!
    for (const [uid, card] of this.cardByUid.entries()) {
      if (uid.startsWith('enemy')) {
        if (card?.scene) card.destroy();
        this.cardByUid.delete(uid);
      }
    }

    if (waveRes.healEvents?.length) {
      SoundFX.heal();
      this.playCombatEvents(waveRes.healEvents, null, 'HEAL', null);
    }

    const isFinalWave = waveRes.currentWave === waveRes.maxWaves;
    const bannerSub = waveRes.healerName
      ? `${waveRes.waveName} · 💚 ${waveRes.healerName}: +10% Амь`
      : `${waveRes.waveName} · HP ба Rage хадгалагдлаа!`;
    this.vfx.playBannerSweepVFX(
      isFinalWave ? '👑 СҮҮЛИЙН ДАВАЛГАА!' : `⚔️ ДАВАЛГАА ${waveRes.currentWave} / ${waveRes.maxWaves}`,
      bannerSub,
      isFinalWave ? 0xef4444 : 0xfbbf24
    );

    const heroesCatalog = this.registry.get('heroesData') || [];
    for (const enemy of waveRes.newEnemies) {
      const coords = this.getSlotScreenCoords('enemy', enemy.slotIndex, false);
      enemy.homeX = coords.x;
      enemy.homeY = coords.y;

      const card = new HeroCard(this, coords.x, coords.y - 52, enemy, {
        mode: 'battle',
        width: 84,
        height: 90,
        onClick: () => this.onCardTapped(enemy),
      });
      card.setAlpha(0);
      this.tweens.add({
        targets: card,
        y: coords.y,
        alpha: 1,
        duration: 340,
        ease: 'Back.easeOut',
      });
      this.cardByUid.set(enemy.uid, card);
    }

    ensureHeroTextures(
      this,
      waveRes.newEnemies.map((e) => e.card_id),
      heroesCatalog,
      () => {
        if (!this.isSceneAlive()) return;
        for (const enemy of waveRes.newEnemies) {
          const c = this.cardByUid.get(enemy.uid);
          if (c?.scene) c.refreshPortraitTexture();
        }
        this.refreshAllCardsAndHud();
      }
    );

    this.refreshAllCardsAndHud();
    if (this.logText?.scene) {
      this.logText.setText(`🌊 ${waveRes.waveName}`.slice(0, 38));
    }

    this.time.delayedCall(980, () => {
      if (!this.isSceneAlive()) return;
      this.isWaveTransitioning = false;
      this.isAnimating = false;
      this.nextTurnLoop();
    });
  }

  handleBattleEnd(isVictory) {
    if (this.battleEnded || !this.isSceneAlive()) return;
    this.battleEnded = true;
    this.isAnimating = true;
    this.tweens.timeScale = 1;
    this.time.timeScale = 1;

    const rewards = this.stageConfig?.rewards || { gold: 400, gems: 120 };
    const diffCfg = DIFFICULTY_CONFIG[this.difficulty] || DIFFICULTY_CONFIG.NORMAL;
    const equipMap = new Map(equipmentData.map((e) => [e.id, e]));
    const goldMult = this.battleMode === 'CAMPAIGN' ? diffCfg.goldMult : 1;
    const gemMult = this.battleMode === 'CAMPAIGN' ? diffCfg.gemMult : 1;

    let earnedRewards = {
      gold: isVictory ? Math.round(rewards.gold * goldMult) : Math.round(rewards.gold * 0.25),
      gems: isVictory ? Math.round(rewards.gems * gemMult) : 0,
    };
    let droppedItem = null;
    let shardHeroName = null;
    let shardDropInfo = null;
    let stonesReward = 0;
    const totalDamage = this.battleManager.getTotalPlayerDamage();

    if (this.battleMode === 'WORLD_BOSS') {
      const bossDead = !this.battleManager.getTeamHeroes('enemy').some((e) => e.isAlive);
      const calcGold = Math.min(2800, Math.max(450, Math.round(totalDamage / 15)));
      const calcGems = bossDead ? 320 : 140;
      earnedRewards = { gold: calcGold, gems: calcGems };
      SaveManager.recordWorldBossAttempt(totalDamage, calcGold, calcGems);
      if (bossDead && rewards.dropItemId) {
        const dropRes = SaveManager.grantItem(rewards.dropItemId);
        if (!dropRes.isDuplicate) {
          droppedItem = equipMap.get(rewards.dropItemId) || null;
        }
      }
    } else if (this.battleMode === 'TOWER') {
      if (isVictory) {
        SaveManager.recordTowerWin(
          this.towerFloor,
          rewards.gold,
          rewards.gems,
          rewards.shardCardId || null
        );
        const hCatalog = this.registry.get('heroesData') || [];
        shardHeroName =
          hCatalog.find((h) => h.card_id === rewards.shardCardId)?.name_mn || null;
      } else {
        SaveManager.update((d) => {
          d.losses += 1;
          d.gold += earnedRewards.gold;
          return d;
        });
      }
    } else {
      const prevSave = SaveManager.load();
      const hadDrop = rewards.dropItemId && prevSave.inventory.includes(rewards.dropItemId);
      const isBossStage = Boolean(this.stageConfig?.isBossStage);
      const hCatalog = this.registry.get('heroesData') || [];
      const totalStages = (this.registry.get('enemiesData') || []).length || 20;

      if (isVictory) {
        const dropTable = this.stageConfig?.shard_drops?.[this.difficulty];
        const bossStatus = SaveManager.getDailyBossStatus(
          this.stageConfig.stage_id,
          this.difficulty,
          prevSave
        );
        const canClaimBossDrop = !isBossStage || bossStatus.remaining > 0;

        if (isBossStage && canClaimBossDrop && dropTable?.pool?.length) {
          const cid = dropTable.pool[Math.floor(Math.random() * dropTable.pool.length)];
          const amt =
            dropTable.min + Math.floor(Math.random() * (dropTable.max - dropTable.min + 1));
          const heroMeta = hCatalog.find((h) => h.card_id === cid);
          shardDropInfo = {
            cardId: cid,
            amount: amt,
            heroName: heroMeta?.name_mn || cid,
            rarity: heroMeta?.rarity || 'A',
          };
          stonesReward = dropTable.stones || 0;
        } else if (this.difficulty === 'HARD') {
          stonesReward = 1;
        } else if (this.difficulty === 'HELL') {
          stonesReward = 2;
        }
      }

      SaveManager.recordBattleResult({
        stageId: this.stageConfig.stage_id,
        difficulty: this.difficulty,
        victory: isVictory,
        goldReward: earnedRewards.gold,
        gemReward: earnedRewards.gems,
        dropItemId: isVictory ? rewards.dropItemId || null : null,
        shardDrop: shardDropInfo ? { cardId: shardDropInfo.cardId, amount: shardDropInfo.amount } : null,
        stonesReward,
        isBossStage,
        totalStages,
      });

      if (isVictory && rewards.dropItemId && !hadDrop) {
        droppedItem = equipMap.get(rewards.dropItemId) || null;
      }
    }

    SoundFX.stopBattleAmbience();
    if (isVictory) {
      SoundFX.victory();
      this.vfx.playBannerSweepVFX(
        '🏆 ЯЛАЛТЫН ТӨГСГӨЛИЙН ЦОХИЛТ!',
        `${this.stageConfig?.name_mn || 'Тулаан'} · Комбо: ${this.battleManager.comboStreak}`,
        0xfbbf24
      );
      this.vfx.spawnImpactBurst(GAME_WIDTH / 2, 300, 0xfbbf24, 22, 130);
      const firstPlayer = this.battleManager.getTeamHeroes('player')[0];
      if (firstPlayer) {
        SoundFX.playHeroVictoryVoice(firstPlayer);
      }
    } else {
      SoundFX.defeat();
    }

    const mvp = this.battleManager.getMvpHero();
    this.time.delayedCall(isVictory ? 980 : 680, () => {
      if (!this.isSceneAlive()) return;
      this.scene.start('ResultScene', {
        victory: isVictory,
        mode: this.battleMode,
        difficulty: this.difficulty,
        wavesCleared: this.battleManager.currentWave,
        maxWaves: this.battleManager.maxWaves,
        towerFloor: this.towerFloor,
        totalDamage,
        stage: this.stageConfig,
        rewards: earnedRewards,
        droppedItem,
        shardHeroName,
        shardDropInfo,
        stonesReward,
        mvp: mvp
          ? {
              card_id: mvp.card_id,
              name_mn: mvp.name_mn,
              damageDealt: mvp.damageDealt,
              healingDone: mvp.healingDone,
            }
          : null,
      });
    });
  }
}
