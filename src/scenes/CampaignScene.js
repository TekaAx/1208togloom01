import Phaser from 'phaser';
import equipmentData from '../data/equipment.json';
import { formatMsToMmSs, openStaminaRefillModal } from '../ui/StaminaModal.js';
import {
  COLORS,
  GAME_HEIGHT,
  GAME_WIDTH,
  RARITY_STYLE,
  createButton,
  createClassIcon,
  createCroppedPortrait,
  createPanel,
} from '../ui/Theme.js';
import { DIFFICULTY_CONFIG, SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import { ensureHeroTextures } from '../utils/TextureLoader.js';

export class CampaignScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CampaignScene' });
    this.activeTab = 'CAMPAIGN'; // 'CAMPAIGN' | 'BOSS' | 'TOWER'
    this.stagePage = 0; // 0: 1-5, 1: 6-10, 2: 11-15, 3: 16-20
    this.activeDifficulty = 'NORMAL';
  }

  init(data) {
    this.activeTab = data?.initialTab || 'CAMPAIGN';
    const save = SaveManager.load();
    this.activeDifficulty = data?.difficulty || save.selectedDifficulty || 'NORMAL';
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.stages = this.registry.get('enemiesData') || [];
    this.heroes = this.registry.get('heroesData') || [];
    this.heroMap = new Map(this.heroes.map((h) => [h.card_id, h]));
    this.equipMap = new Map(equipmentData.map((e) => [e.id, e]));
    const save = SaveManager.load();

    const unlocked = SaveManager.getDifficultyUnlockedStage(this.activeDifficulty, save);
    this.stagePage = Math.min(3, Math.floor((Math.max(1, unlocked) - 1) / 5));

    createPanel(this, 0, 0, GAME_WIDTH, 50, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    this.headerTitle = this.add
      .text(GAME_WIDTH / 2 + 12, 25, 'ТУЛААНЫ ГОРИМУУД', {
        fontFamily: '"Cinzel", serif',
        fontSize: '13.5px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      44,
      25,
      68,
      30,
      '← Буцах',
      () => {
        SoundFX.click();
        this.scene.start('LobbyScene');
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder, textColor: '#e2e8f0' }
    );

    this.gemHeaderTxt = this.add
      .text(GAME_WIDTH - 12, 25, `💎 ${save.gems.toLocaleString()}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        fontStyle: 'bold',
        color: '#38bdf8',
      })
      .setOrigin(1, 0.5);

    // Top 3 Mode Tabs: CAMPAIGN | WORLD BOSS | CONQUEST TOWER
    this.modeBtns = {
      CAMPAIGN: createButton(
        this,
        80,
        72,
        130,
        28,
        `🗺️ АЯН (${this.stages.length})`,
        () => {
          SoundFX.click();
          this.activeTab = 'CAMPAIGN';
          this.renderActiveMode();
        },
        { fontSize: '10.5px', radius: 7 }
      ),
      BOSS: createButton(
        this,
        225,
        72,
        130,
        28,
        '👑 ДЭЛХИЙН БОСС',
        () => {
          SoundFX.click();
          this.activeTab = 'BOSS';
          this.renderActiveMode();
        },
        { fontSize: '10.5px', radius: 7 }
      ),
      TOWER: createButton(
        this,
        370,
        72,
        130,
        28,
        '🗼 ЦАМХАГ',
        () => {
          SoundFX.click();
          this.activeTab = 'TOWER';
          this.renderActiveMode();
        },
        { fontSize: '10.5px', radius: 7 }
      ),
    };

    this.contentContainer = this.add.container(0, 0);
    this.staminaLabelRef = null;
    this.renderActiveMode();

    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => {
        if (this.scene.isActive() && this.activeTab === 'CAMPAIGN' && this.staminaLabelRef?.scene) {
          this.refreshStaminaStripText();
        }
      },
    });
  }

  refreshStaminaStripText() {
    if (!this.staminaLabelRef?.scene) return;
    const save = SaveManager.load();
    const st = SaveManager.getStaminaState(save);
    const regenStr =
      st.stamina >= st.maxStamina ? 'Дүүрэн' : `+1 (${formatMsToMmSs(st.msToNext)})`;
    this.staminaLabelRef.setText(`🐎 Хүнс: ${st.stamina}/${st.maxStamina} ⚡ · ${regenStr}`);
    this.gemHeaderTxt?.setText(`💎 ${save.gems.toLocaleString()}`);
  }

  drawCornerFiligree(x, y, w, h, colorHex, len = 10) {
    const g = this.add.graphics();
    g.lineStyle(2, colorHex, 0.9);
    g.lineBetween(x, y + len, x, y);
    g.lineBetween(x, y, x + len, y);
    g.lineBetween(x + w - len, y, x + w, y);
    g.lineBetween(x + w, y, x + w, y + len);
    g.lineBetween(x, y + h - len, x, y + h);
    g.lineBetween(x, y + h, x + len, y + h);
    g.lineBetween(x + w - len, y + h, x + w, y + h);
    g.lineBetween(x + w, y + h - len, x + w, y + h);
    return g;
  }

  renderActiveMode() {
    this.contentContainer.removeAll(true);
    this.staminaLabelRef = null;

    Object.entries(this.modeBtns).forEach(([key, btn]) => {
      const isSelected = key === this.activeTab;
      btn.setScale(isSelected ? 1.04 : 0.96);
      btn.setAlpha(isSelected ? 1 : 0.58);
    });

    if (this.activeTab === 'CAMPAIGN') {
      this.headerTitle.setText(`АЯН ДАЙН · 3 ДАВАЛГАА (${this.stages.length} ҮЕ)`);
      this.renderCampaignMode();
    } else if (this.activeTab === 'BOSS') {
      this.headerTitle.setText('ДЭЛХИЙН БОССЫН ДАЙРАЛТ');
      this.renderWorldBossMode();
    } else {
      this.headerTitle.setText('ТӨГСГӨЛГҮЙ ЦАМХАГ');
      this.renderTowerMode();
    }
  }

  renderCampaignMode() {
    const save = SaveManager.load();
    const diffCfg = DIFFICULTY_CONFIG[this.activeDifficulty] || DIFFICULTY_CONFIG.NORMAL;

    // 1. Stamina / Provisions Bar (y = 92..118)
    const stamBg = createPanel(this, 14, 92, GAME_WIDTH - 28, 26, {
      fillColor: 0x0e1624,
      borderColor: COLORS.goldDark,
      radius: 7,
    });
    const stamTxt = this.add
      .text(24, 105, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0, 0.5);
    this.staminaLabelRef = stamTxt;
    this.refreshStaminaStripText();

    const refillBtn = createButton(
      this,
      GAME_WIDTH - 76,
      105,
      112,
      21,
      '+ Хүнс (Зар/💎)',
      () => {
        SoundFX.click();
        openStaminaRefillModal(this, () => {
          this.renderActiveMode();
        });
      },
      { fillColor: 0x064e3b, borderColor: COLORS.emerald, textColor: '#6ee7b7', fontSize: '9.5px', radius: 5 }
    );
    this.contentContainer.add([stamBg, stamTxt, refillBtn]);

    // 2. 3 Difficulty Tiers Selector (NORMAL | HARD | HELL) at y = 135
    const diffKeys = ['NORMAL', 'HARD', 'HELL'];
    diffKeys.forEach((dk, idx) => {
      const cfg = DIFFICULTY_CONFIG[dk];
      const isSel = dk === this.activeDifficulty;
      const bx = 80 + idx * 145;
      const dBtn = createButton(
        this,
        bx,
        135,
        136,
        25,
        `${idx + 1}. ${cfg.label_mn}`,
        () => {
          SoundFX.click();
          this.activeDifficulty = dk;
          SaveManager.update((d) => {
            d.selectedDifficulty = dk;
            return d;
          });
          const unl = SaveManager.getDifficultyUnlockedStage(dk);
          this.stagePage = Math.min(3, Math.floor((Math.max(1, unl) - 1) / 5));
          this.renderActiveMode();
        },
        {
          fillColor: isSel ? 0x1e293b : 0x0b0f18,
          borderColor: isSel ? cfg.badgeHex : 0x334155,
          textColor: isSel ? cfg.textColor : '#94a3b8',
          fontSize: '10.5px',
          radius: 6,
        }
      );
      dBtn.setScale(isSel ? 1.03 : 0.96);
      this.contentContainer.add(dBtn);
    });

    const unlocked = SaveManager.getDifficultyUnlockedStage(this.activeDifficulty, save);
    const completed = SaveManager.getDifficultyCompletedStages(this.activeDifficulty, save);
    const diffDesc = this.add
      .text(
        GAME_WIDTH / 2,
        158,
        `${diffCfg.desc_mn} · (${completed.length}/${this.stages.length})`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9.5px',
          color: diffCfg.textColor,
        }
      )
      .setOrigin(0.5);
    this.contentContainer.add(diffDesc);

    // 3. Chapter & 5-Stage Page Tabs (I: 1-5, I: 6-10, II: 11-15, II: 16-20) at y = 183
    const pageLabels = ['I · 1–5', 'I · 6–10', 'II · 11–15', 'II · 16–20'];
    pageLabels.forEach((lbl, pIdx) => {
      const px = 64 + pIdx * 107;
      const isAct = this.stagePage === pIdx;
      const pBtn = createButton(
        this,
        px,
        183,
        100,
        24,
        lbl,
        () => {
          SoundFX.click();
          this.stagePage = pIdx;
          this.renderActiveMode();
        },
        {
          fillColor: isAct ? 0x1e3a8a : 0x0f172a,
          borderColor: isAct ? COLORS.goldBright : COLORS.ironBorder,
          textColor: isAct ? '#fef08a' : '#94a3b8',
          fontSize: '10px',
          radius: 5,
        }
      );
      this.contentContainer.add(pBtn);
    });

    const startIdx = this.stagePage * 5;
    const slice = this.stages.slice(startIdx, startIdx + 5);
    const currentStam = SaveManager.getStaminaState(save).stamina;

    slice.forEach((stage, i) => {
      const y = 204 + i * 116;
      const isUnlocked = stage.stage_id <= unlocked;
      const isCompleted = completed.includes(stage.stage_id);
      const isBossStage = Boolean(stage.isBossStage);
      const stamCost = stage.staminaCost || (isBossStage ? 12 : 6);
      const bossStatus = isBossStage
        ? SaveManager.getDailyBossStatus(stage.stage_id, this.activeDifficulty, save)
        : null;
      const bossDepleted = isBossStage && bossStatus.remaining <= 0;

      const borderCol = isBossStage
        ? 0xdc2626
        : isUnlocked
        ? COLORS.goldDark
        : 0x1e293b;

      const cardPanel = createPanel(this, 14, y, GAME_WIDTH - 28, 108, {
        fillColor: isBossStage ? 0x1c1018 : isUnlocked ? 0x131824 : 0x0d1018,
        borderColor: borderCol,
        borderWidth: isBossStage ? 2 : 1.5,
        radius: 10,
      });

      const filigree = this.drawCornerFiligree(17, y + 3, GAME_WIDTH - 34, 102, borderCol, 8);

      const thumb = createCroppedPortrait(this, `stage_bg_${stage.stage_id}`, 56, y + 54, 68, 84);
      if (!isUnlocked) thumb.setTint(0x334155);

      const thumbBorder = this.add.graphics();
      thumbBorder.lineStyle(1.8, isUnlocked ? borderCol : 0x1e293b, 0.95);
      thumbBorder.strokeRoundedRect(22, y + 12, 68, 84, 6);

      // Ornate Stage Badge on Thumb
      const stageBadge = this.add.graphics();
      stageBadge.fillStyle(stage.isFinalBoss ? 0x991b1b : stage.isMidBoss ? 0x9a3412 : 0x0f172a, 0.94);
      stageBadge.fillRoundedRect(24, y + 14, 56, 15, 4);
      const badgeLabel = stage.isFinalBoss
        ? '💀 БОСС'
        : stage.isMidBoss
        ? '👑 ДУНД БОСС'
        : `ҮЕ ${stage.chapter_stage || stage.stage_id}`;
      const stageBadgeTxt = this.add
        .text(52, y + 21.5, badgeLabel, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '7.5px',
          fontStyle: 'bold',
          color: '#fef08a',
        })
        .setOrigin(0.5);

      const titleTxt = this.add
        .text(98, y + 9, stage.name_mn, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: isUnlocked ? COLORS.textPrimary : '#64748b',
          wordWrap: { width: 242 },
        })
        .setOrigin(0, 0);

      const terrainLabel = stage.terrain
        ? `${stage.terrain.icon} ${stage.terrain.name_mn} · 3 Давалгаа`
        : `${stage.region_mn} · 3 Давалгаа`;

      const metaTxt = this.add
        .text(98, y + 35, terrainLabel, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9.5px',
          color: isUnlocked ? '#38bdf8' : '#475569',
        })
        .setOrigin(0, 0);

      const dropTable = stage.shard_drops?.[this.activeDifficulty];
      const shardHint = isBossStage && dropTable
        ? `★ Хэлтэрхий (${dropTable.min}–${dropTable.max}) · Өдрийн: ${bossStatus.remaining}/${bossStatus.max}`
        : stage.terrain?.desc_mn || `${stage.recommended_power} CP`;

      const infoLineTxt = this.add
        .text(98, y + 53, shardHint.slice(0, 44), {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          color: bossDepleted ? '#f87171' : isBossStage ? '#fde68a' : isUnlocked ? COLORS.textGold : '#475569',
          wordWrap: { width: 238 },
        })
        .setOrigin(0, 0);

      const scaledGold = Math.round(stage.rewards.gold * diffCfg.goldMult);
      const scaledGems = Math.round(stage.rewards.gems * diffCfg.gemMult);
      const rewardTxt = this.add
        .text(
          98,
          y + 74,
          `+${scaledGold} Алт · +${scaledGems} 💎 · ⚡${stamCost} ${isCompleted ? '✓' : ''}`,
          {
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: '10px',
            color: isCompleted ? '#34d399' : currentStam < stamCost ? '#fca5a5' : COLORS.textMuted,
          }
        )
        .setOrigin(0, 0);

      const btnLabel = !isUnlocked
        ? 'Түгжээ'
        : bossDepleted
        ? '🔄 50💎'
        : `⚔️ ⚡${stamCost}`;

      const actionBtn = createButton(
        this,
        GAME_WIDTH - 58,
        y + 54,
        74,
        40,
        btnLabel,
        () => {
          if (!isUnlocked) return;
          SoundFX.click();

          if (bossDepleted) {
            openStaminaRefillModal(
              this,
              () => this.renderActiveMode(),
              {
                bossReset: {
                  stageId: stage.stage_id,
                  difficulty: this.activeDifficulty,
                  stageName: stage.name_mn,
                },
              }
            );
            return;
          }

          const latestStam = SaveManager.getStaminaState().stamina;
          if (latestStam < stamCost) {
            openStaminaRefillModal(this, () => this.renderActiveMode());
            return;
          }

          SaveManager.update((d) => {
            d.selectedStage = stage.stage_id;
            d.selectedDifficulty = this.activeDifficulty;
            return d;
          });
          this.scene.start('TeamScene', {
            deployConfig: {
              mode: 'CAMPAIGN',
              difficulty: this.activeDifficulty,
              stageId: stage.stage_id,
              stageConfig: stage,
              returnScene: 'CampaignScene',
              returnTab: 'CAMPAIGN',
            },
          });
        },
        {
          disabled: !isUnlocked,
          fillColor: bossDepleted ? 0x1e3a8a : isBossStage ? 0x991b1b : 0x7c2d12,
          borderColor: bossDepleted ? COLORS.azure : COLORS.goldBright,
          fontSize: '11.5px',
        }
      );

      this.contentContainer.add([
        cardPanel,
        filigree,
        thumb,
        thumbBorder,
        stageBadge,
        stageBadgeTxt,
        titleTxt,
        metaTxt,
        infoLineTxt,
        rewardTxt,
        actionBtn,
      ]);
    });
  }

  buildWorldBossConfig() {
    const baseStage = this.stages[7] || this.stages[0];
    return {
      stage_id: 99,
      bgStageId: baseStage?.stage_id || 8,
      name_mn: 'Дэлхийн Босс: Тэнгэрийн Сүр Хүчит Хаан',
      region_mn: 'Мөнх Тэнгэрийн Арена',
      difficulty: 'Дэлхийн Босс',
      background:
        baseStage?.background || '/src/assets/images/battlefield_roman_colosseum_1794995839923.jpg',
      rewards: { gold: 1400, gems: 320, dropItemId: 'eq_wpn_temujin_saber' },
      terrain: {
        id: 'RAID_ARENA',
        name_mn: 'Их Арена (10 Ээлж)',
        icon: '👑',
        desc_mn: 'Бүх баатар +15% ATK, 10 ээлжинд хамгийн их хохирол учруул!',
        modifiers: [
          {
            classes: [
              'Cavalry',
              'Swordsman',
              'Spearman',
              'Archer',
              'Strategist',
              'Healer',
              'Tank',
              'Support',
              'Assassin',
            ],
            atkPct: 0.15,
          },
        ],
      },
      boss_dialogue: [
        {
          side: 'enemy',
          card_id: 'HC001',
          name: 'Мөнх Хаан (Босс)',
          line: '10 ээлжийн дотор миний хуягийг цөмлөж чадах жанжин байна уу?!',
        },
        {
          side: 'player',
          card_id: 'HC003',
          name: 'Манай Жанжин',
          line: 'Бүх хүчээ нэгтгэ! Боссын сул талыг онож дээд амжилт тогтооё!',
        },
      ],
      enemy_slots: [{ slot: 1, card_id: 'HC001', levelScale: 9.2, isBoss: true }],
    };
  }

  renderWorldBossMode() {
    const save = SaveManager.load();
    const bossCfg = this.buildWorldBossConfig();
    const bossHero = this.heroMap.get('HC001') || this.heroes[0];
    const bestDmg = save.worldBossBestDamage || 0;

    // Outer Imperial Raid Frame
    const panel = createPanel(this, 16, 106, GAME_WIDTH - 32, GAME_HEIGHT - 122, {
      fillColor: 0x140c14,
      borderColor: COLORS.goldBright,
      borderWidth: 2,
      radius: 14,
    });

    // Tinted Atmospheric Arena Backdrop inside Top Section
    const arenaImg = createCroppedPortrait(
      this,
      `stage_bg_${bossCfg.bgStageId}`,
      GAME_WIDTH / 2,
      230,
      GAME_WIDTH - 40,
      236
    );
    arenaImg.setAlpha(0.42).setTint(0xfca5a5);

    const vignette = this.add.graphics();
    vignette.fillGradientStyle(0x140c14, 0x140c14, 0x140c14, 0x140c14, 0.25, 0.25, 0.96, 0.96);
    vignette.fillRect(20, 112, GAME_WIDTH - 40, 240);

    // Ornate Filigree Corners
    const filigree = this.drawCornerFiligree(22, 112, GAME_WIDTH - 44, GAME_HEIGHT - 134, COLORS.gold, 14);

    // Boss Aura Rings Behind Portrait
    const aura = this.add.graphics();
    aura.fillStyle(0xdc2626, 0.16);
    aura.fillCircle(GAME_WIDTH / 2, 232, 96);
    aura.lineStyle(2, 0xef4444, 0.5);
    aura.strokeCircle(GAME_WIDTH / 2, 232, 86);
    aura.lineStyle(1.5, COLORS.goldBright, 0.65);
    aura.strokeCircle(GAME_WIDTH / 2, 232, 96);

    const bossPortrait = createCroppedPortrait(this, 'HC001', GAME_WIDTH / 2, 232, 140, 178);
    const bossFrame = this.add.graphics();
    bossFrame.lineStyle(3, COLORS.goldBright, 1);
    bossFrame.strokeRoundedRect(GAME_WIDTH / 2 - 70, 143, 140, 178, 10);
    bossFrame.lineStyle(1.5, 0xef4444, 0.85);
    bossFrame.strokeRoundedRect(GAME_WIDTH / 2 - 74, 139, 148, 186, 12);

    // Crown Ribbon Banner above Boss Card
    const crownBanner = createPanel(this, GAME_WIDTH / 2 - 118, 120, 236, 26, {
      fillColor: 0x7f1d1d,
      borderColor: COLORS.goldBright,
      borderWidth: 1.5,
      radius: 13,
    });
    const crownTxt = this.add
      .text(GAME_WIDTH / 2, 133, '👑 ДЭЛХИЙН БОСС · ЭЗЭН ХААН', {
        fontFamily: '"Cinzel", serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fef08a',
      })
      .setOrigin(0.5);

    const bossTitle = this.add
      .text(GAME_WIDTH / 2, 344, 'МӨНХ ХААН — ТЭНГЭРИЙН СҮР ХҮЧ', {
        fontFamily: '"Cinzel", serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    const terrainPill = createPanel(this, 36, 366, GAME_WIDTH - 72, 34, {
      fillColor: 0x1e1320,
      borderColor: 0x991b1b,
      radius: 8,
    });
    const terrainTxt = this.add
      .text(GAME_WIDTH / 2, 383, `${bossCfg.terrain.icon} ${bossCfg.terrain.desc_mn}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10.5px',
        color: '#fde68a',
      })
      .setOrigin(0.5);

    // Stat Pills Row
    const stats = [
      { label: 'БОССЫН АМЬ', val: '36,000+ HP', color: '#fca5a5' },
      { label: 'ХУГАЦАА', val: '10 ЭЭЛЖ', color: '#bae6fd' },
      { label: 'ОРОЛДЛОГО', val: `${save.worldBossAttempts || 0} УДАА`, color: '#fde68a' },
    ];
    const pillEls = [];
    stats.forEach((st, idx) => {
      const px = 34 + idx * 130;
      const p = createPanel(this, px, 412, 122, 46, {
        fillColor: 0x0b0e17,
        borderColor: COLORS.ironBorder,
        radius: 8,
      });
      const l = this.add
        .text(px + 61, 424, st.label, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          color: '#94a3b8',
        })
        .setOrigin(0.5);
      const v = this.add
        .text(px + 61, 442, st.val, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11.5px',
          fontStyle: 'bold',
          color: st.color,
        })
        .setOrigin(0.5);
      pillEls.push(p, l, v);
    });

    // Damage Milestone Track
    const recordBox = createPanel(this, 34, 470, GAME_WIDTH - 68, 152, {
      fillColor: 0x0b0e17,
      borderColor: COLORS.goldDark,
      radius: 10,
    });

    const recordHead = this.add
      .text(GAME_WIDTH / 2, 490, `🏆 ТАНЫ ДЭЭД ХОХИРОЛ: ${bestDmg.toLocaleString()}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#34d399',
      })
      .setOrigin(0.5);

    // Progress Bar towards 30,000 Damage Legend tier
    const barBg = this.add.graphics();
    barBg.fillStyle(0x1e293b, 1);
    barBg.fillRoundedRect(54, 512, GAME_WIDTH - 108, 10, 5);
    const pct = Math.min(1, bestDmg / 30000);
    if (pct > 0) {
      barBg.fillStyle(0xf59e0b, 1);
      barBg.fillRoundedRect(54, 512, Math.max(8, Math.round((GAME_WIDTH - 108) * pct)), 10, 5);
    }

    const milestoneInfo = this.add
      .text(
        GAME_WIDTH / 2,
        568,
        `ШАГНАЛЫН ШАТЛАЛ:\n` +
          `• 5,000+ Хохирол  →  +750 Алт · +140 💎\n` +
          `• 15,000+ Хохирол →  +1,500 Алт · +200 💎\n` +
          `• Боссыг устгавал  →  [SS] Их Хааны Алтан Сэлэм!`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          color: '#e2e8f0',
          align: 'center',
          lineSpacing: 5,
        }
      )
      .setOrigin(0.5);

    const fightBtn = createButton(
      this,
      GAME_WIDTH / 2,
      676,
      GAME_WIDTH - 68,
      54,
      '⚔️ БОСС РУУ ДАЙРАХ (6v1 RAID)',
      () => {
        SoundFX.click();
        this.scene.start('TeamScene', {
          deployConfig: {
            mode: 'WORLD_BOSS',
            stageConfig: bossCfg,
            returnScene: 'CampaignScene',
            returnTab: 'BOSS',
          },
        });
      },
      { fillColor: 0x991b1b, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '14px' }
    );

    this.contentContainer.add([
      panel,
      arenaImg,
      vignette,
      filigree,
      aura,
      bossPortrait,
      bossFrame,
      crownBanner,
      crownTxt,
      bossTitle,
      terrainPill,
      terrainTxt,
      ...pillEls,
      recordBox,
      recordHead,
      barBg,
      milestoneInfo,
      fightBtn,
    ]);

    if (bossHero && !this.textures.exists('HC001')) {
      ensureHeroTextures(this, ['HC001'], this.heroes, () => {
        if (this.scene.isActive() && this.activeTab === 'BOSS' && bossPortrait?.scene && this.textures.exists('HC001')) {
          const idx = this.contentContainer.getIndex(bossPortrait);
          const rep = createCroppedPortrait(this, 'HC001', GAME_WIDTH / 2, 232, 140, 178);
          bossPortrait.destroy();
          if (idx >= 0) this.contentContainer.addAt(rep, idx);
        }
      });
    }
  }

  buildTowerConfig(floor) {
    const baseStage = this.stages[(floor - 1) % Math.max(1, this.stages.length)] || this.stages[0];
    const scale = Number((0.76 + (floor - 1) * 0.085).toFixed(2));
    const pool = this.heroes.length > 0 ? this.heroes : [];
    const slots = [];
    for (let i = 0; i < 6; i += 1) {
      const idx = (floor * 17 + i * 31) % Math.max(1, pool.length);
      const h = pool[idx];
      slots.push({
        slot: i,
        card_id: h?.card_id || 'HC020',
        levelScale: scale + (i === 2 ? 0.06 : 0),
        isBoss: floor % 5 === 0 && i === 2,
      });
    }

    const goldReward = 550 + floor * 140;
    const gemReward = 140 + floor * 30;
    const rewardShardHero = pool[(floor * 13) % Math.max(1, pool.length)]?.card_id || 'HC001';

    const bossDialogue =
      floor === 1 || floor % 5 === 0
        ? [
            {
              side: 'enemy',
              card_id: slots[2].card_id,
              name: `${floor}-р Давааны Хамгаалагч`,
              line:
                floor === 1
                  ? 'Төгсгөлгүй Цамхгийн 1-р даваанд тавтай морил! Манай эгнээг сэтэлж чадах уу?'
                  : `Төгсгөлгүй Цамхгийн ${floor}-р даваанд хүрсэн ч эндээс цааш гарахгүй!`,
            },
            {
              side: 'player',
              card_id: 'HC001',
              name: 'Манай Жанжин',
              line: 'Даваа бүрийг ялж Тэнгэрийн оргилд хүрэх болно!',
            },
          ]
        : null;

    return {
      stage_id: baseStage?.stage_id || 1,
      bgStageId: baseStage?.stage_id || 1,
      name_mn: `Төгсгөлгүй Цамхаг · ${floor}-р Даваа`,
      region_mn: baseStage?.region_mn || 'Эзэнт Гүрний Цамхаг',
      difficulty: `${floor}-р Даваа`,
      background: baseStage?.background,
      terrain: baseStage?.terrain,
      rewards: { gold: goldReward, gems: gemReward, shardCardId: rewardShardHero },
      boss_dialogue: bossDialogue,
      enemy_slots: slots,
    };
  }

  renderTowerMode() {
    const save = SaveManager.load();
    const floor = save.towerFloor || 1;
    const towerCfg = this.buildTowerConfig(floor);

    const panel = createPanel(this, 16, 106, GAME_WIDTH - 32, GAME_HEIGHT - 122, {
      fillColor: 0x0c1322,
      borderColor: COLORS.azure,
      borderWidth: 2,
      radius: 14,
    });

    // Subtle Atmospheric Stage Background inside the Citadel Card
    const stageBg = createCroppedPortrait(
      this,
      `stage_bg_${towerCfg.bgStageId}`,
      GAME_WIDTH / 2,
      250,
      GAME_WIDTH - 40,
      280
    );
    stageBg.setAlpha(0.32).setTint(0x93c5fd);

    const filigree = this.drawCornerFiligree(22, 112, GAME_WIDTH - 44, GAME_HEIGHT - 134, COLORS.azure, 14);

    // Ornate Floor Gate Crest Banner
    const gateBanner = createPanel(this, 56, 120, GAME_WIDTH - 112, 46, {
      fillColor: 0x0f172a,
      borderColor: COLORS.goldBright,
      borderWidth: 1.5,
      radius: 10,
    });

    const floorTitle = this.add
      .text(GAME_WIDTH / 2, 136, `⛩️ ЦАМХГИЙН ${floor}-Р ДАВАА`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fef08a',
      })
      .setOrigin(0.5);

    const floorSub = this.add
      .text(GAME_WIDTH / 2, 155, `Дайсны Хүч: ×${towerCfg.enemy_slots[0].levelScale} · ${towerCfg.region_mn}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        color: '#bae6fd',
      })
      .setOrigin(0.5);

    // Terrain Pill
    const terrainBox = createPanel(this, 32, 174, GAME_WIDTH - 64, 34, {
      fillColor: 0x090e1a,
      borderColor: COLORS.goldDark,
      radius: 8,
    });
    const terrainTxt = this.add
      .text(
        GAME_WIDTH / 2,
        191,
        towerCfg.terrain
          ? `${towerCfg.terrain.icon} ${towerCfg.terrain.name_mn}: ${towerCfg.terrain.desc_mn}`.slice(0, 56)
          : 'Тэнцвэртэй Талбар',
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '10px',
          color: '#fde68a',
          align: 'center',
        }
      )
      .setOrigin(0.5);

    // Styled Mini-Cards (2 rows × 3 columns) with Rarity Borders & Class Emblem Logos
    const cardEls = [];
    const towerPortraits = [];
    const colXs = [94, 225, 356];
    const rowYs = [278, 396];

    towerCfg.enemy_slots.forEach((slot, idx) => {
      const r = Math.floor(idx / 3);
      const c = idx % 3;
      const cx = colXs[c];
      const cy = rowYs[r];
      const enemyHero = this.heroMap.get(slot.card_id);
      const rStyle = RARITY_STYLE[enemyHero?.rarity || 'B'] || RARITY_STYLE.B;

      const cPanel = createPanel(this, cx - 50, cy - 52, 100, 104, {
        fillColor: 0x0f172a,
        borderColor: slot.isBoss ? COLORS.goldBright : rStyle.hex,
        borderWidth: slot.isBoss ? 2.2 : 1.5,
        radius: 8,
      });

      const img = createCroppedPortrait(this, slot.card_id, cx, cy - 9, 92, 74);

      const scrim = this.add.graphics();
      scrim.fillStyle(0x090b10, 0.92);
      scrim.fillRect(cx - 47, cy + 24, 94, 25);

      const rarTag = this.add
        .text(cx - 42, cy - 42, rStyle.label, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          fontStyle: 'bold',
          backgroundColor: '#090b10',
          color: rStyle.text,
          padding: { x: 3, y: 1 },
        })
        .setOrigin(0, 0.5);

      const clsBg = this.add.graphics();
      clsBg.fillStyle(0x090b10, 0.85);
      clsBg.fillCircle(cx + 35, cy - 38, 11);
      const clsIcon = createClassIcon(this, enemyHero?.combat_class || 'Swordsman', cx + 35, cy - 38, 19);

      const nameLbl = this.add
        .text(cx, cy + 36, (enemyHero?.name_mn || slot.card_id).slice(0, 13), {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9.5px',
          fontStyle: 'bold',
          color: '#f8fafc',
        })
        .setOrigin(0.5);

      towerPortraits.push({ cardId: slot.card_id, img, cx, cy: cy - 9, w: 92, h: 74 });
      cardEls.push(cPanel, img, scrim, rarTag, clsBg, clsIcon, nameLbl);
    });

    // Ornate Reward Box
    const rewardHero = this.heroMap.get(towerCfg.rewards.shardCardId);
    const rewardBox = createPanel(this, 34, 472, GAME_WIDTH - 68, 144, {
      fillColor: 0x0b0f18,
      borderColor: COLORS.goldDark,
      radius: 10,
    });

    const rewardHead = this.add
      .text(GAME_WIDTH / 2, 492, '🎁 ДАВААНЫ ШАГНАЛЫН АВДАР', {
        fontFamily: '"Cinzel", serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    const rewardInfo = this.add
      .text(
        GAME_WIDTH / 2,
        544,
        `🪙 +${towerCfg.rewards.gold.toLocaleString()} Алт     |     💎 +${towerCfg.rewards.gems} Эрдэнэс\n` +
          `★ +15 Хэлтэрхий: ${rewardHero?.name_mn || 'Баатар'}\n` +
          `Даваа бүрт шагнал болон эд зүйлсийн хүч өснө!`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11.5px',
          color: '#34d399',
          align: 'center',
          lineSpacing: 7,
          wordWrap: { width: 356 },
        }
      )
      .setOrigin(0.5);

    const climbBtn = createButton(
      this,
      GAME_WIDTH / 2,
      676,
      GAME_WIDTH - 68,
      54,
      `⚔️ ${floor}-Р ДАВААНД ТУЛАЛДАХ`,
      () => {
        SoundFX.click();
        this.scene.start('TeamScene', {
          deployConfig: {
            mode: 'TOWER',
            towerFloor: floor,
            stageConfig: towerCfg,
            returnScene: 'CampaignScene',
            returnTab: 'TOWER',
          },
        });
      },
      { fillColor: 0x1e3a8a, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '14px' }
    );

    this.contentContainer.add([
      panel,
      stageBg,
      filigree,
      gateBanner,
      floorTitle,
      floorSub,
      terrainBox,
      terrainTxt,
      ...cardEls,
      rewardBox,
      rewardHead,
      rewardInfo,
      climbBtn,
    ]);

    ensureHeroTextures(
      this,
      towerCfg.enemy_slots.map((s) => s.card_id),
      this.heroes,
      () => {
        if (!this.scene.isActive() || this.activeTab !== 'TOWER' || !this.contentContainer?.scene) return;
        for (const p of towerPortraits) {
          if (p.img?.scene && this.textures.exists(p.cardId) && p.img.texture?.key !== p.cardId) {
            const idx = this.contentContainer.getIndex(p.img);
            const rep = createCroppedPortrait(this, p.cardId, p.cx, p.cy, p.w, p.h);
            p.img.destroy();
            if (idx >= 0) this.contentContainer.addAt(rep, idx);
            p.img = rep;
          }
        }
      }
    );
  }
}
