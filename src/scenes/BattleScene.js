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
import { SaveManager } from '../utils/SaveManager.js';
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
    this.customStageConfig = data?.stageConfig || null;
    this.towerFloor = data?.towerFloor || 1;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.isAnimating = false;
    this.bossTrackerText = null;
    this.logText = null;
    this.activeHeroTitle = null;
    this.activeHeroMeta = null;
    this.activeSkillDesc = null;
    this.activePortraitContainer = null;
    this.dialogueContainer = null;

    this.events.once('shutdown', () => {
      this.isAnimating = true;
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

    // Full-Visibility Battlefield Backdrop
    const bgId = this.stageConfig.bgStageId || this.stageConfig.stage_id || 1;
    const bgKey = this.textures.exists(`stage_bg_${bgId}`) ? `stage_bg_${bgId}` : 'stage_bg_1';
    if (this.textures.exists(bgKey)) {
      const bg = this.add.image(GAME_WIDTH / 2, 344, bgKey);
      bg.setDisplaySize(GAME_WIDTH, 608);
      bg.setAlpha(0.95);
    }

    const topFade = this.add.graphics();
    topFade.fillGradientStyle(0x090b10, 0x090b10, 0x090b10, 0x090b10, 0.55, 0.55, 0, 0);
    topFade.fillRect(0, 46, GAME_WIDTH, 50);

    const bottomFade = this.add.graphics();
    bottomFade.fillGradientStyle(0x090b10, 0x090b10, 0x090b10, 0x090b10, 0, 0, 0.65, 0.65);
    bottomFade.fillRect(0, 590, GAME_WIDTH, 60);

    // Build progression bonus map for player's active team
    const heroById = new Map(heroesCatalog.map((h) => [h.card_id, h]));
    const playerHeroBonuses = new Map();
    for (const cid of save.teamSlots) {
      const raw = heroById.get(cid);
      if (raw) {
        playerHeroBonuses.set(cid, SaveManager.getHeroProgressionBonuses(raw, save));
      }
    }

    this.battleManager = new BattleManager({
      heroesCatalog,
      skillsConfig,
      playerSlots: save.teamSlots,
      stageConfig: this.stageConfig,
      playerHeroBonuses,
      mode: this.battleMode,
      maxRounds: this.battleMode === 'WORLD_BOSS' ? 10 : 30,
    });
    this.battleManager.setAutoBattle(Boolean(save.autoBattle));

    this.vfx = new BattleVFX(this);
    this.targetLine = this.add.graphics().setDepth(32);
    this.previewContainer = this.add.container(0, 0).setDepth(55);

    // Top Turn Order UI
    this.turnOrderUI = new TurnOrderUI(this, 0, 0);

    // Active Terrain Badge Bar
    const terrain = this.stageConfig.terrain;
    if (terrain) {
      const tBg = this.add.graphics().setDepth(28);
      tBg.fillStyle(0x090b10, 0.84);
      tBg.fillRoundedRect(12, 46, GAME_WIDTH - 24, 20, 6);
      tBg.lineStyle(1, COLORS.goldDark, 0.75);
      tBg.strokeRoundedRect(12, 46, GAME_WIDTH - 24, 20, 6);

      this.add
        .text(GAME_WIDTH / 2, 56, `${terrain.icon || '🌍'} ${terrain.name_mn}: ${terrain.desc_mn}`.slice(0, 64), {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9.5px',
          fontStyle: 'bold',
          color: '#fde68a',
        })
        .setOrigin(0.5)
        .setDepth(29);
    }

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
    const colXs = [114, 236, 358];

    for (const hero of this.battleManager.heroes) {
      const isSingleGiantBoss = this.battleMode === 'WORLD_BOSS' && hero.team === 'enemy';
      const x = isSingleGiantBoss ? 236 : colXs[hero.col];
      const y = isSingleGiantBoss
        ? 156
        : hero.team === 'enemy'
        ? hero.row === 1
          ? 112
          : 214
        : hero.row === 0
        ? 460
        : 566;

      hero.homeX = x;
      hero.homeY = y;

      const card = new HeroCard(this, x, y, hero, {
        mode: 'battle',
        width: isSingleGiantBoss ? 132 : 84,
        height: isSingleGiantBoss ? 140 : 92,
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
    this.createFloatingBadgeButton(
      34,
      450,
      '←',
      0x1e3a5f,
      0x60a5fa,
      '#f8fafc',
      () => {
        SoundFX.click();
        this.tweens.timeScale = 1;
        this.time.timeScale = 1;
        this.scene.start('LobbyScene');
      }
    );

    this.autoBadge = this.createFloatingBadgeButton(
      34,
      508,
      this.battleManager.autoBattle ? 'AUTO\nON' : 'AUTO',
      this.battleManager.autoBattle ? 0x065f46 : 0x292524,
      this.battleManager.autoBattle ? COLORS.emerald : COLORS.goldDark,
      this.battleManager.autoBattle ? '#6ee7b7' : '#e2e8f0',
      () => this.toggleAutoBattle()
    );

    this.speedBadge = this.createFloatingBadgeButton(
      34,
      566,
      `${this.speedMultiplier}×`,
      this.speedMultiplier > 1 ? 0x7c2d12 : 0x1e293b,
      this.speedMultiplier > 1 ? COLORS.goldBright : COLORS.goldDark,
      this.speedMultiplier > 1 ? '#fef08a' : '#f8fafc',
      () => this.cycleBattleSpeed()
    );

    // Slim Stage + Live Combat Log Strip
    createPanel(this, 0, 622, GAME_WIDTH, 26, {
      fillColor: 0x090b10,
      fillAlpha: 0.88,
      borderColor: COLORS.goldDark,
      borderWidth: 1,
      radius: 0,
    });

    this.stageLabel = this.add
      .text(10, 635, `${this.stageConfig.name_mn}`.slice(0, 28), {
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

    this.activePortraitContainer = this.add.container(44, 722);

    this.activeHeroTitle = this.add
      .text(84, 658, '', {
        fontFamily: '"Cinzel", serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);

    this.activeHeroMeta = this.add
      .text(84, 676, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: '#94a3b8',
      })
      .setOrigin(0, 0);

    this.activeSkillDesc = this.add
      .text(84, 692, '', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10.5px',
        color: '#e2e8f0',
        wordWrap: { width: GAME_WIDTH - 96 },
      })
      .setOrigin(0, 0);

    this.basicBtn = createButton(
      this,
      172,
      764,
      166,
      44,
      '⚔️ ЭНГИЙН ЦОХИЛТ',
      () => this.onBasicButtonPressed(),
      {
        fillColor: 0x1e293b,
        hoverColor: 0x334155,
        borderColor: COLORS.azure,
        textColor: '#f8fafc',
        fontSize: '12px',
      }
    );

    this.ultBtn = createButton(
      this,
      354,
      764,
      172,
      44,
      '🔥 ULTIMATE (0%)',
      () => this.onUltimateButtonPressed(),
      {
        fillColor: 0x7c2d12,
        hoverColor: 0x9a3412,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '12px',
      }
    );

    const neededHeroIds = [
      ...this.battleManager.heroes.map((h) => h.card_id),
      ...(this.stageConfig.boss_dialogue || []).map((d) => d.card_id),
    ];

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
      this.time.delayedCall(260, () => {
        if (this.isSceneAlive()) this.nextTurnLoop();
      });
    }
  }

  isSceneAlive() {
    return Boolean(this.scene && this.scene.isActive() && this.sys && this.sys.isActive());
  }

  showBossDialogue(lines, index, heroesCatalog) {
    if (!this.isSceneAlive() || !this.dialogueContainer?.scene) return;
    this.dialogueContainer.removeAll(true);
    if (!lines || index >= lines.length) {
      this.time.delayedCall(180, () => {
        if (this.isSceneAlive()) this.nextTurnLoop();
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
        this.time.delayedCall(120, () => {
          if (this.isSceneAlive()) this.nextTurnLoop();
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

  nextTurnLoop() {
    if (!this.isSceneAlive()) return;

    const turnResult = this.battleManager.advanceTurn();
    this.refreshAllCardsAndHud();

    if (turnResult.events?.length) {
      this.playCombatEvents(turnResult.events);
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
      this.time.delayedCall(320, () => {
        if (this.isSceneAlive()) this.runAiTurn();
      });
    }
  }

  onCardTapped(hero) {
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

  onUltimateButtonPressed() {
    if (this.isAnimating || this.battleManager.state !== BATTLE_STATE.AWAITING_PLAYER_INPUT) {
      return;
    }
    const actor = this.battleManager.activeHero;
    if (!actor || !actor.canUseUltimate()) {
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 620, 'Rage 100% болоогүй!', {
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
      this.vfx.spawnNumberPopup(GAME_WIDTH / 2, 620, res.error || 'Алдаа', {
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

    const finishAfterImpact = () => {
      if (!this.isSceneAlive()) return;
      this.playCombatEvents(res.events, actor, res.actionType, res.skill);
      this.refreshAllCardsAndHud();
      this.time.delayedCall(isUlt ? 480 : 320, () => {
        if (!this.isSceneAlive()) return;
        this.isAnimating = false;
        this.nextTurnLoop();
      });
    };

    if (isUlt) {
      SoundFX.ultimate();
      SoundFX.playHeroUltimateVoice(actor);
      this.cameras.main.shake(180, 0.009);
      this.vfx.playUltimateSkillVFX(actor, res.targets || [primaryTarget], res.skill, actorCard, finishAfterImpact);
    } else {
      this.vfx.playBasicAttackVFX(actor, primaryTarget, actorCard, finishAfterImpact);
    }
  }

  playCombatEvents(events, actor = null, actionType = 'BASIC', skill = null) {
    let totalDamage = 0;
    let totalHeal = 0;

    for (const ev of events) {
      if (ev.type === 'GUARD') {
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
      } else if (ev.type === 'DAMAGE') {
        totalDamage += ev.amount;
        const card = this.cardByUid.get(ev.target.uid);
        if (ev.isCrit) SoundFX.crit();
        else SoundFX.hit();

        if (card) {
          this.vfx.flashCardHit(card, ev.isCrit ? 0xfef08a : 0xef4444);
          this.tweens.add({
            targets: card,
            x: ev.target.homeX + (Math.random() > 0.5 ? 7 : -7),
            duration: 50,
            yoyo: true,
            repeat: 2,
            onComplete: () => card.setX(ev.target.homeX),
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

    if (actor) {
      const actionLabel = actionType === 'ULTIMATE' ? skill?.name_mn || 'Ultimate' : actor.basic_attack_name;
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
      });
    }

    this.refreshTargetPreviews(active, validTargets);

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

    if (this.battleManager.battleLog[0] && !this.isAnimating && this.logText?.scene) {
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
        ).slice(0, 105)
      );

      const canAct = isPlayerInput && active.team === 'player';
      this.basicBtn.setButtonState({
        newLabel: `⚔️ ${active.basic_attack_name.slice(0, 12)}`,
        isDisabled: !canAct,
      });
      this.ultBtn.setButtonState({
        newLabel: `🔥 ULTIMATE (${active.rage}%)`,
        isDisabled: !canAct || !active.canUseUltimate(),
      });
    }
  }

  handleBattleEnd(isVictory) {
    this.isAnimating = true;
    this.tweens.timeScale = 1;
    this.time.timeScale = 1;

    const rewards = this.stageConfig?.rewards || { gold: 400, gems: 120 };
    const equipMap = new Map(equipmentData.map((e) => [e.id, e]));
    let earnedRewards = {
      gold: isVictory ? rewards.gold : Math.round(rewards.gold * 0.25),
      gems: isVictory ? rewards.gems : 0,
    };
    let droppedItem = null;
    let shardHeroName = null;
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
      SaveManager.recordBattleResult({
        stageId: this.stageConfig.stage_id,
        victory: isVictory,
        goldReward: rewards.gold,
        gemReward: rewards.gems,
        dropItemId: isVictory ? rewards.dropItemId || null : null,
      });
      if (isVictory && rewards.dropItemId && !hadDrop) {
        droppedItem = equipMap.get(rewards.dropItemId) || null;
      }
    }

    if (isVictory) {
      SoundFX.victory();
      const firstPlayer = this.battleManager.getTeamHeroes('player')[0];
      if (firstPlayer?.voice_victory) {
        SoundFX.playVoiceUrl(firstPlayer.voice_victory);
      }
    } else {
      SoundFX.defeat();
    }

    const mvp = this.battleManager.getMvpHero();
    this.time.delayedCall(650, () => {
      if (!this.isSceneAlive()) return;
      this.scene.start('ResultScene', {
        victory: isVictory,
        mode: this.battleMode,
        towerFloor: this.towerFloor,
        totalDamage,
        stage: this.stageConfig,
        rewards: earnedRewards,
        droppedItem,
        shardHeroName,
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
