import Phaser from 'phaser';
import { HeroCard } from '../ui/HeroCard.js';
import { openStaminaRefillModal } from '../ui/StaminaModal.js';
import {
  CLASS_STYLE,
  COLORS,
  GAME_WIDTH,
  createButton,
  createClassIcon,
  createPanel,
} from '../ui/Theme.js';
import { DIFFICULTY_CONFIG, SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import { ensureHeroTextures } from '../utils/TextureLoader.js';

export class TeamScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TeamScene' });
    this.selectedSlotIndex = 0;
    this.rosterPage = 0;
    this.deployConfig = null;
  }

  init(data) {
    this.deployConfig = data?.deployConfig || null;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.heroes = this.registry.get('heroesData') || [];
    this.stages = this.registry.get('enemiesData') || [];
    this.heroMap = new Map(this.heroes.map((h) => [h.card_id, h]));

    const isDeploy = Boolean(this.deployConfig);
    const save = SaveManager.load();

    // Header
    createPanel(this, 0, 0, GAME_WIDTH, 48, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    this.add
      .text(GAME_WIDTH / 2, 24, isDeploy ? 'ТУЛААНЫ БЭЛТГЭЛ (6 БААТАР)' : 'БАГ БҮРДҮҮЛЭХ (2×3)', {
        fontFamily: '"Cinzel", serif',
        fontSize: '12.5px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      42,
      24,
      66,
      28,
      '← Буцах',
      () => {
        SoundFX.click();
        if (this.deployConfig?.returnScene === 'CampaignScene') {
          this.scene.start('CampaignScene', { initialTab: this.deployConfig.returnTab || 'CAMPAIGN' });
        } else {
          this.scene.start('LobbyScene');
        }
      },
      { fontSize: '10.5px', borderColor: COLORS.ironBorder, textColor: '#e2e8f0' }
    );

    createButton(
      this,
      GAME_WIDTH - 46,
      24,
      74,
      28,
      '⚡ Авто Өрөх',
      () => {
        SoundFX.click();
        this.autoAssembleBestTeam();
      },
      { fontSize: '9.5px', fillColor: 0x1e293b }
    );

    // Resolve target stage info if deploying into battle
    const targetStage =
      this.deployConfig?.stageConfig ||
      this.stages.find((s) => s.stage_id === (this.deployConfig?.stageId || save.selectedStage || 1)) ||
      this.stages[0];
    this.targetStage = targetStage;
    this.activeDifficulty =
      this.deployConfig?.difficulty || save.selectedDifficulty || 'NORMAL';

    if (isDeploy && targetStage) {
      const diffCfg = DIFFICULTY_CONFIG[this.activeDifficulty] || DIFFICULTY_CONFIG.NORMAL;
      const isCamp = (this.deployConfig?.mode || 'CAMPAIGN') === 'CAMPAIGN';
      const stamCost = isCamp ? (targetStage.staminaCost || (targetStage.isBossStage ? 12 : 6)) : 0;

      createPanel(this, 14, 52, GAME_WIDTH - 28, 46, {
        fillColor: 0x121827,
        borderColor: this.deployConfig.mode === 'WORLD_BOSS' ? COLORS.crimson : COLORS.goldDark,
        borderWidth: 1.5,
        radius: 8,
      });

      this.add
        .text(24, 58, `⚔️ ${targetStage.name_mn}`.slice(0, 34), {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '10.5px',
          fontStyle: 'bold',
          color: '#fef08a',
        })
        .setOrigin(0, 0);

      const subPrefix = isCamp ? `[${diffCfg.label_mn} · 3 Дав · ⚡${stamCost}] ` : '';
      const terrainStr = targetStage.terrain
        ? `${subPrefix}${targetStage.terrain.icon || '🌍'} ${targetStage.terrain.name_mn}`
        : `${subPrefix}${targetStage.region_mn || ''}`;
      this.add
        .text(24, 75, terrainStr.slice(0, 38), {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9px',
          color: '#38bdf8',
        })
        .setOrigin(0, 0);

      const enemySlots = (targetStage.enemy_slots || []).slice(0, 6);
      this.add
        .text(GAME_WIDTH - 22, 58, isCamp ? '3-Р ДАВАЛГАА' : 'ДАЙСНЫ БҮРЭЛДЭХҮҮН', {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '7.5px',
          color: '#fca5a5',
        })
        .setOrigin(1, 0);

      enemySlots.forEach((slot, i) => {
        const eh = this.heroMap.get(slot.card_id);
        const ix = GAME_WIDTH - 30 - (enemySlots.length - 1 - i) * 19;
        createClassIcon(this, eh?.combat_class || 'Swordsman', ix, 80, 16);
      });
    }

    // 3 Saved Formation Presets Row
    const presetY = isDeploy ? 114 : 66;
    this.presetBtns = [];
    const presetLabels = ['1. Тэнцвэр', '2. Морьт', '3. Хамгаалалт'];
    presetLabels.forEach((lbl, idx) => {
      const bx = 80 + idx * 145;
      const btn = createButton(
        this,
        bx,
        presetY,
        136,
        24,
        lbl,
        () => {
          SoundFX.click();
          SaveManager.selectFormationPreset(idx);
          this.refreshAll();
        },
        { fontSize: '9.5px', fillColor: 0x1e293b, borderColor: COLORS.ironBorder }
      );
      this.presetBtns.push(btn);
    });

    // 4-Metric Team Stats Strip (POWER / HP / ATK / SPD)
    const statsY = isDeploy ? 142 : 94;
    createPanel(this, 14, statsY - 11, GAME_WIDTH - 28, 22, {
      fillColor: 0x0d121d,
      borderColor: COLORS.ironBorder,
      radius: 6,
    });
    this.statsText = this.add
      .text(GAME_WIDTH / 2, statsY, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        fontStyle: 'bold',
        color: '#34d399',
      })
      .setOrigin(0.5);

    this.slotContainers = [];
    this.rosterContainer = this.add.container(0, 0);

    this.frontRowY = isDeploy ? 214 : 172;
    this.backRowY = isDeploy ? 320 : 284;
    this.rosterTopY = isDeploy ? 378 : 348;
    this.rosterRow1Y = isDeploy ? 458 : 434;
    this.rosterRow2Y = isDeploy ? 592 : 576;

    this.add
      .text(16, this.frontRowY - 56, 'УРД ЭГНЭЭ (Танк · Илдчин · Морьт)', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);

    this.frontCountText = this.add
      .text(GAME_WIDTH - 16, this.frontRowY - 56, '3 / 3', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        fontStyle: 'bold',
        color: '#fef08a',
      })
      .setOrigin(1, 0);

    this.add
      .text(16, this.backRowY - 56, 'АРЫН ЭГНЭЭ (Харваач · Стратегич · Эмч)', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        color: '#38bdf8',
      })
      .setOrigin(0, 0);

    this.backCountText = this.add
      .text(GAME_WIDTH - 16, this.backRowY - 56, '3 / 3', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        fontStyle: 'bold',
        color: '#7dd3fc',
      })
      .setOrigin(1, 0);

    const pageY = 684;
    this.pageText = this.add
      .text(GAME_WIDTH / 2, pageY, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        color: COLORS.textMuted,
      })
      .setOrigin(0.5);

    createButton(
      this,
      78,
      pageY,
      90,
      28,
      '◀ Өмнөх',
      () => {
        SoundFX.click();
        if (this.rosterPage > 0) {
          this.rosterPage -= 1;
          this.renderRoster();
        }
      },
      { fontSize: '10.5px', borderColor: COLORS.ironBorder }
    );

    createButton(
      this,
      GAME_WIDTH - 78,
      pageY,
      90,
      28,
      'Дараах ▶',
      () => {
        SoundFX.click();
        const latest = SaveManager.load();
        const maxPage = Math.max(0, Math.ceil(latest.ownedHeroes.length / 6) - 1);
        if (this.rosterPage < maxPage) {
          this.rosterPage += 1;
          this.renderRoster();
        }
      },
      { fontSize: '10.5px', borderColor: COLORS.ironBorder }
    );

    // Validation status prompt right above Start Battle
    this.validationText = this.add
      .text(GAME_WIDTH / 2, 712, '', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#34d399',
      })
      .setOrigin(0.5);

    // Bottom Row: Auto/Manual Switch + Validated START BATTLE Confirmation Button
    const isAuto = save.autoBattle !== false;
    this.autoToggleBtn = createButton(
      this,
      92,
      756,
      152,
      46,
      isAuto ? '🤖 АВТО: АСААЛТ' : '🎮 ГАР УДИРДЛАГА',
      () => {
        SoundFX.click();
        const updated = SaveManager.update((d) => {
          d.autoBattle = !(d.autoBattle !== false);
          d.autoBattleExplicitlySet = true;
          return d;
        });
        const on = updated.autoBattle !== false;
        this.autoToggleBtn.setButtonState({
          newLabel: on ? '🤖 АВТО: АСААЛТ' : '🎮 ГАР УДИРДЛАГА',
        });
      },
      {
        fillColor: isAuto ? 0x064e3b : 0x1e293b,
        borderColor: isAuto ? COLORS.emerald : COLORS.ironBorder,
        textColor: isAuto ? '#6ee7b7' : '#e2e8f0',
        fontSize: '10.5px',
      }
    );

    this.startBattleBtn = createButton(
      this,
      298,
      756,
      236,
      46,
      '⚔️ START BATTLE (6/6)',
      () => this.onConfirmStartBattle(targetStage),
      {
        fillColor: 0x7c2d12,
        hoverColor: 0x9a3412,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '12.5px',
        fontFamily: '"Cinzel", serif',
      }
    );

    this.refreshAll();
  }

  onConfirmStartBattle(targetStage) {
    const latest = SaveManager.load();
    const check = SaveManager.validateTeamFormation(latest);
    if (!check.isValid) {
      SoundFX.click();
      this.validationText.setText(`⚠️ ${check.reason}`).setColor('#f87171');
      return;
    }

    const mode = this.deployConfig?.mode || 'CAMPAIGN';
    const diff = this.deployConfig?.difficulty || latest.selectedDifficulty || 'NORMAL';

    if (mode === 'CAMPAIGN') {
      if (targetStage?.isBossStage) {
        const bStat = SaveManager.getDailyBossStatus(targetStage.stage_id, diff, latest);
        if (bStat.remaining <= 0) {
          SoundFX.click();
          openStaminaRefillModal(
            this,
            () => this.renderFormation(),
            {
              bossReset: {
                stageId: targetStage.stage_id,
                difficulty: diff,
                stageName: targetStage.name_mn,
              },
            }
          );
          return;
        }
      }

      const stamCost = targetStage?.staminaCost || (targetStage?.isBossStage ? 12 : 6);
      const stamRes = SaveManager.consumeStamina(stamCost);
      if (!stamRes.ok) {
        SoundFX.click();
        this.validationText.setText(`⚠️ ${stamRes.error}`).setColor('#f87171');
        openStaminaRefillModal(this, () => this.renderFormation());
        return;
      }
    }

    SoundFX.commanderOrder();
    const lockedTeam = [...latest.teamSlots];
    if (this.deployConfig) {
      this.scene.start('BattleScene', {
        mode,
        difficulty: diff,
        stageId: this.deployConfig.stageId || targetStage?.stage_id || 1,
        stageConfig: this.deployConfig.stageConfig || null,
        towerFloor: this.deployConfig.towerFloor || 1,
        lockedFormation: lockedTeam,
      });
    } else {
      this.scene.start('BattleScene', {
        mode: 'CAMPAIGN',
        difficulty: diff,
        stageId: latest.selectedStage || 1,
        lockedFormation: lockedTeam,
      });
    }
  }

  refreshAll() {
    const save = SaveManager.load();
    const presetLabels = ['1. Тэнцвэр', '2. Морьт', '3. Хамгаалалт'];
    this.presetBtns?.forEach((btn, idx) => {
      const isAct = save.activePresetIndex === idx;
      btn.setButtonState({
        newLabel: isAct ? `✓ ${presetLabels[idx]}` : presetLabels[idx],
        isDisabled: false,
      });
    });
    this.renderFormation();
    this.renderRoster();
  }

  autoAssembleBestTeam() {
    const save = SaveManager.load();
    const owned = save.ownedHeroes
      .map((id) => this.heroMap.get(id))
      .filter(Boolean);

    const frontline = owned
      .filter((h) => ['Tank', 'Spearman', 'Swordsman', 'Cavalry'].includes(h.combat_class))
      .sort((a, b) => b.hp + b.attack * 3 - (a.hp + a.attack * 3));
    const backline = owned
      .filter((h) => ['Archer', 'Strategist', 'Healer', 'Support', 'Assassin'].includes(h.combat_class))
      .sort((a, b) => b.attack * 3 + b.speed * 4 - (a.attack * 3 + a.speed * 4));

    const chosen = new Array(6).fill(null);
    const usedIds = new Set();

    for (let i = 0; i < 3; i += 1) {
      if (frontline[i]) {
        chosen[i] = frontline[i].card_id;
        usedIds.add(frontline[i].card_id);
      }
    }
    for (let i = 0; i < 3; i += 1) {
      if (backline[i]) {
        chosen[3 + i] = backline[i].card_id;
        usedIds.add(backline[i].card_id);
      }
    }

    const leftovers = owned.filter((h) => !usedIds.has(h.card_id));
    for (let i = 0; i < 6; i += 1) {
      if (!chosen[i] && leftovers.length > 0) {
        chosen[i] = leftovers.shift().card_id;
      }
    }

    SaveManager.update((d) => {
      d.teamSlots = chosen;
      if (Array.isArray(d.teamPresets) && d.teamPresets[d.activePresetIndex]) {
        d.teamPresets[d.activePresetIndex].slots = [...chosen];
      }
      return d;
    });
    this.refreshAll();
  }

  renderFormation() {
    for (const c of this.slotContainers) {
      c.destroy();
    }
    this.slotContainers = [];

    const save = SaveManager.load();
    const colXs = [84, 225, 366];
    const rowYs = [this.frontRowY, this.backRowY];
    const cardW = 118;
    const cardH = this.deployConfig ? 86 : 94;

    const slotCards = [];
    for (let idx = 0; idx < 6; idx += 1) {
      const row = idx < 3 ? 0 : 1;
      const col = idx % 3;
      const x = colXs[col];
      const y = rowYs[row];
      const cardId = save.teamSlots[idx];
      const hero = cardId ? this.heroMap.get(cardId) : null;
      const isSelected = this.selectedSlotIndex === idx;

      if (hero) {
        const card = new HeroCard(this, x, y, hero, {
          mode: 'battle',
          width: cardW,
          height: cardH,
          selected: isSelected,
          onClick: () => {
            SoundFX.click();
            this.selectedSlotIndex = idx;
            this.renderFormation();
          },
        });
        card.healthBar.setVisible(false);
        const cls = CLASS_STYLE[hero.combat_class] || CLASS_STYLE.Swordsman;
        const posLabel = this.add
          .text(0, cardH / 2 - 7, `#${idx + 1} · ${cls.mn}`, {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '8px',
            color: isSelected ? '#fef08a' : '#94a3b8',
          })
          .setOrigin(0.5);

        // Quick remove (✕) button in top-left corner of occupied slot
        const removeBtn = this.add
          .text(-cardW / 2 + 12, -cardH / 2 + 10, '✕', {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10px',
            fontStyle: 'bold',
            backgroundColor: '#7f1d1d',
            color: '#fecaca',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5)
          .setInteractive({ useHandCursor: true });
        removeBtn.on('pointerup', (ptr, lx, ly, ev) => {
          ev?.stopPropagation?.();
          SoundFX.click();
          SaveManager.clearTeamSlot(idx);
          this.selectedSlotIndex = idx;
          this.refreshAll();
        });

        card.add([posLabel, removeBtn]);
        this.slotContainers.push(card);
        slotCards.push(card);
      } else {
        // Empty Formation Slot
        const emptyBox = this.add.container(x, y);
        const g = this.add.graphics();
        g.fillStyle(0x0b0f18, 0.9);
        g.fillRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 8);
        g.lineStyle(isSelected ? 2.5 : 1.5, isSelected ? COLORS.goldBright : 0x475569, 0.9);
        g.strokeRoundedRect(-cardW / 2, -cardH / 2, cardW, cardH, 8);

        const plusTxt = this.add
          .text(0, -6, '+', {
            fontFamily: '"Cinzel", serif',
            fontSize: '22px',
            fontStyle: 'bold',
            color: isSelected ? '#fef08a' : '#64748b',
          })
          .setOrigin(0.5);

        const emptyLbl = this.add
          .text(0, 18, `#${idx + 1} СОНГОХ`, {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '8.5px',
            color: isSelected ? '#fde68a' : '#64748b',
          })
          .setOrigin(0.5);

        emptyBox.add([g, plusTxt, emptyLbl]);
        emptyBox.setSize(cardW, cardH);
        emptyBox.setInteractive({ useHandCursor: true });
        emptyBox.on('pointerup', () => {
          SoundFX.click();
          this.selectedSlotIndex = idx;
          this.renderFormation();
        });
        this.slotContainers.push(emptyBox);
      }
    }

    const stats = SaveManager.computeTeamStats(this.heroes, save.teamSlots);
    const check = SaveManager.validateTeamFormation(save);

    this.frontCountText.setText(`${check.frontCount} / 3`).setColor(check.frontCount === 3 ? '#fef08a' : '#f87171');
    this.backCountText.setText(`${check.backCount} / 3`).setColor(check.backCount === 3 ? '#7dd3fc' : '#f87171');
    this.statsText.setText(
      `⚔️ ${stats.power.toLocaleString()} PWR  ·  ❤️ ${stats.totalHp.toLocaleString()}  ·  🗡️ ${stats.totalAtk.toLocaleString()}  ·  ⚡ ${stats.avgSpd}`
    );

    const mode = this.deployConfig?.mode || 'CAMPAIGN';
    const stamCost =
      mode === 'CAMPAIGN'
        ? this.targetStage?.staminaCost || (this.targetStage?.isBossStage ? 12 : 6)
        : 0;
    const stamNow = SaveManager.getStaminaState(save).stamina;

    if (check.isValid) {
      const stamNote = mode === 'CAMPAIGN' ? ` · Хүнс: ${stamNow}/${100} (⚡${stamCost})` : '';
      this.validationText
        .setText(`✓ 6/6 Баатар бүрэн${stamNote}`)
        .setColor(mode === 'CAMPAIGN' && stamNow < stamCost ? '#fbbf24' : '#34d399');
    } else {
      this.validationText.setText(`⚠️ ${check.reason}`).setColor('#f87171');
    }

    const startLabel = !check.isValid
      ? `⏳ БААТАР ДУТУУ (${check.totalCount}/6)`
      : mode === 'CAMPAIGN'
      ? `⚔️ START BATTLE (⚡${stamCost})`
      : '⚔️ START BATTLE (6/6)';

    this.startBattleBtn.setButtonState({
      newLabel: startLabel,
      isDisabled: !check.isValid,
    });

    const validIds = save.teamSlots.filter(Boolean);
    if (validIds.length > 0) {
      ensureHeroTextures(this, validIds, this.heroes, () => {
        for (const card of slotCards) {
          if (card.scene) card.refreshPortraitTexture();
        }
      });
    }
  }

  renderRoster() {
    this.rosterContainer.removeAll(true);
    const save = SaveManager.load();
    const ownedHeroes = save.ownedHeroes
      .map((id) => this.heroMap.get(id))
      .filter(Boolean);

    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(ownedHeroes.length / pageSize));
    if (this.rosterPage >= totalPages) this.rosterPage = 0;

    const slice = ownedHeroes.slice(this.rosterPage * pageSize, (this.rosterPage + 1) * pageSize);
    const colXs = [84, 225, 366];
    const rowYs = [this.rosterRow1Y, this.rosterRow2Y];
    const cardH = this.deployConfig ? 116 : 124;

    const header = this.add
      .text(16, this.rosterTopY, `МИНИЙ ЭЗЭМШДЭГ КАРТУУД (${ownedHeroes.length} / ${this.heroes.length})`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);
    this.rosterContainer.add(header);

    const rosterCards = [];
    slice.forEach((hero, i) => {
      const r = i < 3 ? 0 : 1;
      const c = i % 3;
      const inTeamIdx = save.teamSlots.indexOf(hero.card_id);
      const card = new HeroCard(this, colXs[c], rowYs[r], hero, {
        mode: 'roster',
        width: 118,
        height: cardH,
        selected: inTeamIdx !== -1,
        onClick: () => {
          SoundFX.click();
          SaveManager.setTeamSlot(this.selectedSlotIndex, hero.card_id);
          // Advance cursor to next empty slot if any, otherwise sequential next slot
          const updatedSlots = SaveManager.load().teamSlots;
          const nextEmpty = updatedSlots.indexOf(null);
          this.selectedSlotIndex = nextEmpty !== -1 ? nextEmpty : (this.selectedSlotIndex + 1) % 6;
          this.refreshAll();
        },
      });
      if (inTeamIdx !== -1) {
        const badge = this.add
          .text(0, -cardH / 2 + 10, `БАГТ #${inTeamIdx + 1}`, {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '8px',
            fontStyle: 'bold',
            backgroundColor: '#d4a84b',
            color: '#090b10',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5);
        card.add(badge);
      }
      rosterCards.push(card);
      this.rosterContainer.add(card);
    });

    this.pageText.setText(`Хуудас ${this.rosterPage + 1} / ${totalPages}`);

    ensureHeroTextures(
      this,
      slice.map((h) => h.card_id),
      this.heroes,
      () => {
        for (const card of rosterCards) {
          if (card.scene) card.refreshPortraitTexture();
        }
      }
    );
  }
}
