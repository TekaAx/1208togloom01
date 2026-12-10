import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, createButton, createCroppedPortrait, createPanel } from '../ui/Theme.js';
import { DIFFICULTY_CONFIG, SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';

export class ResultScene extends Phaser.Scene {
  constructor() {
    super({ key: 'ResultScene' });
  }

  init(data) {
    this.result = data || {
      victory: true,
      mode: 'CAMPAIGN',
      stage: { stage_id: 1, name_mn: 'Тулаан' },
      rewards: { gold: 450, gems: 150 },
      mvp: null,
    };
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    const isVictory = Boolean(this.result.victory);
    const mode = this.result.mode || 'CAMPAIGN';
    const save = SaveManager.load();

    const headingStr =
      mode === 'WORLD_BOSS'
        ? 'БОССЫН ДАЙРАЛТ ДУУСЛАА!'
        : isVictory
        ? 'ЯЛАЛТ БАЙГУУЛЛАА!'
        : 'ЯЛАГДАЛ ХҮЛЭЭЛЭЭ';

    const headerColor = isVictory ? COLORS.textGold : '#f87171';
    const borderHex = isVictory ? COLORS.goldBright : COLORS.crimson;

    createPanel(this, 24, 88, GAME_WIDTH - 48, 554, {
      fillColor: 0x111521,
      borderColor: borderHex,
      borderWidth: 2,
      radius: 14,
    });

    this.add
      .text(GAME_WIDTH / 2, 134, headingStr, {
        fontFamily: '"Cinzel", serif',
        fontSize: mode === 'WORLD_BOSS' ? '22px' : '25px',
        fontStyle: 'bold',
        color: headerColor,
      })
      .setOrigin(0.5);

    const diffCfg = DIFFICULTY_CONFIG[this.result.difficulty || 'NORMAL'] || DIFFICULTY_CONFIG.NORMAL;
    const waveStr =
      mode === 'CAMPAIGN' && (this.result.maxWaves || 1) > 1
        ? ` · ${diffCfg.label_mn} (${this.result.wavesCleared || 1}/${this.result.maxWaves} Давалгаа)`
        : '';

    this.add
      .text(GAME_WIDTH / 2, 166, `${this.result.stage?.name_mn || ''}${waveStr}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '12px',
        color: COLORS.textMuted,
        wordWrap: { width: 380 },
        align: 'center',
      })
      .setOrigin(0.5);

    // Rewards Box
    createPanel(this, 44, 198, GAME_WIDTH - 88, 114, {
      fillColor: 0x0b0e15,
      borderColor: COLORS.ironBorder,
      radius: 10,
    });

    this.add
      .text(GAME_WIDTH / 2, 214, 'ОЛЗ БА ШАГНАЛ', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    this.add
      .text(
        GAME_WIDTH / 2,
        242,
        `🪙 +${this.result.rewards?.gold || 0} Алт     |     💎 +${this.result.rewards?.gems || 0} Эрдэнэс`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '13.5px',
          fontStyle: 'bold',
          color: '#f8fafc',
        }
      )
      .setOrigin(0.5);

    const extraParts = [];
    if (mode === 'WORLD_BOSS') {
      extraParts.push(
        `⚔️ Нийт Хохирол: ${(this.result.totalDamage || 0).toLocaleString()} · 🏆 Дээд: ${(save.worldBossBestDamage || 0).toLocaleString()}`
      );
    }
    if (this.result.shardDropInfo) {
      const sd = this.result.shardDropInfo;
      extraParts.push(`★ +${sd.amount} Хэлтэрхий: [${sd.rarity}] ${sd.heroName}`);
    }
    if (this.result.stonesReward > 0) {
      extraParts.push(`🪨 +${this.result.stonesReward} Ховор Чулуу`);
    }
    if (this.result.droppedItem) {
      extraParts.push(`🎁 Шинэ Эд Зүйл: [${this.result.droppedItem.rarity}] ${this.result.droppedItem.name_mn}`);
    } else if (mode === 'TOWER' && isVictory && this.result.shardHeroName) {
      extraParts.push(`★ +15 Хэлтэрхий (${this.result.shardHeroName})`);
    }
    const extraRewardText = extraParts.join('\n');

    if (extraRewardText) {
      this.add
        .text(GAME_WIDTH / 2, 282, extraRewardText, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#34d399',
          wordWrap: { width: 344 },
          align: 'center',
          lineSpacing: 3,
        })
        .setOrigin(0.5);
    }

    // MVP Showcase
    if (this.result.mvp) {
      this.add
        .text(GAME_WIDTH / 2, 332, 'ШИЛДЭГ БААТАР (MVP)', {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          color: COLORS.textGold,
        })
        .setOrigin(0.5);

      createCroppedPortrait(this, this.result.mvp.card_id, GAME_WIDTH / 2, 434, 118, 152);
      const mvpFrame = this.add.graphics();
      mvpFrame.lineStyle(2, COLORS.gold, 1);
      mvpFrame.strokeRoundedRect(GAME_WIDTH / 2 - 59, 434 - 76, 118, 152, 8);

      this.add
        .text(GAME_WIDTH / 2, 532, this.result.mvp.name_mn, {
          fontFamily: '"Cinzel", serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: COLORS.textPrimary,
        })
        .setOrigin(0.5);

      this.add
        .text(
          GAME_WIDTH / 2,
          556,
          `Учирсан хохирол: ${this.result.mvp.damageDealt}  ·  Эмчилгээ: ${this.result.mvp.healingDone}`,
          {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '11px',
            color: '#34d399',
          }
        )
        .setOrigin(0.5);
    }

    if (mode === 'CAMPAIGN') {
      const stagesList = this.registry.get('enemiesData') || [];
      const totalStages = stagesList.length || 20;
      const nextStageId = Math.min(totalStages, (this.result.stage?.stage_id || 1) + 1);
      const nextStageConfig = stagesList.find((s) => s.stage_id === nextStageId) || null;
      if (isVictory && (this.result.stage?.stage_id || 1) < totalStages) {
        createButton(
          this,
          GAME_WIDTH / 2,
          668,
          GAME_WIDTH - 64,
          48,
          `⚔️ ДАРААГИЙН ҮЕ (${nextStageId}-р Үе)`,
          () => {
            SoundFX.click();
            this.scene.start('TeamScene', {
              deployConfig: {
                mode: 'CAMPAIGN',
                difficulty: this.result.difficulty || 'NORMAL',
                stageId: nextStageId,
                stageConfig: nextStageConfig,
                returnScene: 'CampaignScene',
                returnTab: 'CAMPAIGN',
              },
            });
          },
          { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '14px' }
        );
      }
    } else if (mode === 'TOWER' && isVictory) {
      createButton(
        this,
        GAME_WIDTH / 2,
        668,
        GAME_WIDTH - 64,
        48,
        `🗼 ДАРААГИЙН ДАВХАР (${(this.result.towerFloor || 1) + 1}-р Давхар)`,
        () => {
          SoundFX.click();
          this.scene.start('CampaignScene', { initialTab: 'TOWER' });
        },
        { fillColor: 0x1e3a5f, borderColor: COLORS.azure, textColor: '#e0f2fe', fontSize: '14px' }
      );
    } else if (mode === 'WORLD_BOSS') {
      createButton(
        this,
        GAME_WIDTH / 2,
        668,
        GAME_WIDTH - 64,
        48,
        '👑 БОСС ХУУДАС РУУ БУЦАХ',
        () => {
          SoundFX.click();
          this.scene.start('CampaignScene', { initialTab: 'BOSS' });
        },
        { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '14px' }
      );
    }

    createButton(
      this,
      128,
      732,
      178,
      46,
      '↺ Дахин Тоглох',
      () => {
        SoundFX.click();
        this.scene.start('TeamScene', {
          deployConfig: {
            mode,
            difficulty: this.result.difficulty || 'NORMAL',
            stageId: this.result.stage?.stage_id || 1,
            towerFloor: this.result.towerFloor,
            stageConfig: this.result.stage || null,
            returnScene: 'CampaignScene',
            returnTab: mode === 'WORLD_BOSS' ? 'BOSS' : mode === 'TOWER' ? 'TOWER' : 'CAMPAIGN',
          },
        });
      },
      { fontSize: '13px' }
    );

    createButton(
      this,
      322,
      732,
      178,
      46,
      '🏰 Лобби руу Буцах',
      () => {
        SoundFX.click();
        this.scene.start('LobbyScene');
      },
      { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, textColor: '#f8fafc', fontSize: '13px' }
    );
  }
}
