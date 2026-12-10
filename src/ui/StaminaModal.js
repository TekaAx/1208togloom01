import { COLORS, GAME_HEIGHT, GAME_WIDTH, createButton, createPanel } from './Theme.js';
import {
  AD_REFILL_AMOUNT,
  BOSS_RESET_GEM_COST,
  GEM_REFILL_AMOUNT,
  GEM_REFILL_COST,
  SaveManager,
} from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';

export function formatMsToMmSs(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = String(Math.floor(totalSec / 60)).padStart(2, '0');
  const s = String(totalSec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export function openStaminaRefillModal(scene, onUpdated = null, options = {}) {
  const container = scene.add.container(0, 0).setDepth(110);
  const save = SaveManager.load();
  const stam = SaveManager.getStaminaState(save);
  const bossResetCfg = options.bossReset || null; // { stageId, difficulty, stageName }

  const backdrop = scene.add.graphics();
  backdrop.fillStyle(0x05070c, 0.8);
  backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  // Use Phaser Geom Rectangle cleanly via scene.add.zone
  const blockZone = scene.add.zone(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT).setInteractive();

  const panelH = bossResetCfg ? 440 : 352;
  const topY = Math.round((GAME_HEIGHT - panelH) / 2);
  const panel = createPanel(scene, 26, topY, GAME_WIDTH - 52, panelH, {
    fillColor: 0x101522,
    borderColor: COLORS.goldBright,
    borderWidth: 2,
    radius: 14,
  });

  const title = scene.add
    .text(GAME_WIDTH / 2, topY + 28, '🐎 АЯНЫ ХҮНС · МОРИНЫ ХҮЧ', {
      fontFamily: '"Cinzel", serif',
      fontSize: '15px',
      fontStyle: 'bold',
      color: COLORS.textGold,
    })
    .setOrigin(0.5);

  const regenText =
    stam.stamina >= stam.maxStamina
      ? 'Дүүрэн байна (100/100)'
      : `Дараагийн +1 ⚡: ${formatMsToMmSs(stam.msToNext)} (6 мин тутам)`;

  const statusTxt = scene.add
    .text(
      GAME_WIDTH / 2,
      topY + 66,
      `⚡ Одоогийн Хүч: ${stam.stamina} / ${stam.maxStamina}\n${regenText}\n💎 Эрдэнэс: ${save.gems.toLocaleString()}`,
      {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: '#e2e8f0',
        align: 'center',
        lineSpacing: 5,
      }
    )
    .setOrigin(0.5);

  const feedbackTxt = scene.add
    .text(GAME_WIDTH / 2, topY + 114, '', {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontSize: '11px',
      fontStyle: 'bold',
      color: '#34d399',
      align: 'center',
      wordWrap: { width: GAME_WIDTH - 88 },
    })
    .setOrigin(0.5);

  const close = () => {
    SoundFX.click();
    if (container.scene) container.destroy();
  };

  // Watch Ad Button (6/day, +30 stamina)
  const adBtn = createButton(
    scene,
    GAME_WIDTH / 2,
    topY + 158,
    GAME_WIDTH - 92,
    46,
    `📺 Зар Үзэх (+${AD_REFILL_AMOUNT} ⚡) · Үлдсэн: ${stam.dailyAdRemaining}/${stam.dailyAdMax}`,
    () => {
      const latestStam = SaveManager.getStaminaState();
      if (latestStam.dailyAdRemaining <= 0) {
        SoundFX.click();
        feedbackTxt.setText('Өдрийн зар үзэх эрх дууссан (0/6)!').setColor('#f87171');
        return;
      }
      if (latestStam.stamina >= latestStam.maxStamina) {
        SoundFX.click();
        feedbackTxt.setText('Морины хүч дүүрэн байна (100/100)!').setColor('#fbbf24');
        return;
      }
      SoundFX.click();
      adBtn.setButtonState({ newLabel: '📺 Зар тоглож байна... (2с)', isDisabled: true });
      feedbackTxt.setText('Шагналтай зар уншиж байна...').setColor('#38bdf8');
      scene.time.delayedCall(1500, () => {
        if (!container.scene) return;
        const res = SaveManager.refillStaminaViaAd();
        if (res.ok) {
          SoundFX.heal();
          const st2 = SaveManager.getStaminaState(res.state);
          statusTxt.setText(
            `⚡ Одоогийн Хүч: ${st2.stamina} / ${st2.maxStamina}\n` +
              (st2.stamina >= st2.maxStamina ? 'Дүүрэн байна (100/100)' : `Дараагийн +1 ⚡: ${formatMsToMmSs(st2.msToNext)}`) +
              `\n💎 Эрдэнэс: ${res.state.gems.toLocaleString()}`
          );
          feedbackTxt.setText(`✓ +${res.gained} Морины хүч нөхөгдлөө!`).setColor('#34d399');
          adBtn.setButtonState({
            newLabel: `📺 Зар Үзэх (+${AD_REFILL_AMOUNT} ⚡) · Үлдсэн: ${st2.dailyAdRemaining}/${st2.dailyAdMax}`,
            isDisabled: st2.dailyAdRemaining <= 0 || st2.stamina >= st2.maxStamina,
          });
          if (typeof onUpdated === 'function') onUpdated(res.state);
        } else {
          feedbackTxt.setText(res.error || 'Алдаа').setColor('#f87171');
        }
      });
    },
    {
      disabled: stam.dailyAdRemaining <= 0 || stam.stamina >= stam.maxStamina,
      fillColor: 0x064e3b,
      borderColor: COLORS.emerald,
      textColor: '#6ee7b7',
      fontSize: '12px',
    }
  );

  // Gem Refill Button (50 Gems -> +60 Stamina)
  const gemBtn = createButton(
    scene,
    GAME_WIDTH / 2,
    topY + 216,
    GAME_WIDTH - 92,
    46,
    `💎 ${GEM_REFILL_COST} Эрдэнэс → +${GEM_REFILL_AMOUNT} ⚡ Нөхөх`,
    () => {
      const res = SaveManager.refillStaminaWithGems();
      if (res.ok) {
        SoundFX.heal();
        const st2 = SaveManager.getStaminaState(res.state);
        statusTxt.setText(
          `⚡ Одоогийн Хүч: ${st2.stamina} / ${st2.maxStamina}\n` +
            (st2.stamina >= st2.maxStamina ? 'Дүүрэн байна (100/100)' : `Дараагийн +1 ⚡: ${formatMsToMmSs(st2.msToNext)}`) +
            `\n💎 Эрдэнэс: ${res.state.gems.toLocaleString()}`
        );
        feedbackTxt.setText(`✓ +${res.gained} Морины хүч нөхөгдлөө!`).setColor('#34d399');
        gemBtn.setButtonState({ isDisabled: st2.stamina >= st2.maxStamina || res.state.gems < GEM_REFILL_COST });
        adBtn.setButtonState({ isDisabled: st2.dailyAdRemaining <= 0 || st2.stamina >= st2.maxStamina });
        if (typeof onUpdated === 'function') onUpdated(res.state);
      } else {
        SoundFX.click();
        feedbackTxt.setText(res.error || 'Боломжгүй').setColor('#f87171');
      }
    },
    {
      disabled: stam.stamina >= stam.maxStamina || save.gems < GEM_REFILL_COST,
      fillColor: 0x1e3a8a,
      borderColor: COLORS.azure,
      textColor: '#bae6fd',
      fontSize: '12.5px',
    }
  );

  container.add([backdrop, blockZone, panel, title, statusTxt, feedbackTxt, adBtn, gemBtn]);

  if (bossResetCfg) {
    const bossStatus = SaveManager.getDailyBossStatus(
      bossResetCfg.stageId,
      bossResetCfg.difficulty,
      save
    );
    const bossInfo = scene.add
      .text(
        GAME_WIDTH / 2,
        topY + 264,
        `👑 Боссын Өдрийн Эрх (${bossStatus.remaining}/${bossStatus.max})`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          color: '#fca5a5',
        }
      )
      .setOrigin(0.5);

    const bossResetBtn = createButton(
      scene,
      GAME_WIDTH / 2,
      topY + 306,
      GAME_WIDTH - 92,
      44,
      `🔄 Босс Эрх Сэргээх (+3 Эрх · ${BOSS_RESET_GEM_COST} 💎)`,
      () => {
        const res = SaveManager.resetDailyBossLimitWithGems(
          bossResetCfg.stageId,
          bossResetCfg.difficulty
        );
        if (res.ok) {
          SoundFX.commanderOrder();
          feedbackTxt.setText('✓ Боссын өдрийн эрх сэргэлээ (3/3)!').setColor('#34d399');
          bossInfo.setText('👑 Боссын Өдрийн Эрх (3/3)');
          bossResetBtn.setButtonState({ isDisabled: true });
          if (typeof onUpdated === 'function') onUpdated(res.state);
        } else {
          SoundFX.click();
          feedbackTxt.setText(res.error || 'Боломжгүй').setColor('#f87171');
        }
      },
      {
        disabled: bossStatus.used <= 0 || save.gems < BOSS_RESET_GEM_COST,
        fillColor: 0x7f1d1d,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '12px',
      }
    );
    container.add([bossInfo, bossResetBtn]);
  }

  const closeBtn = createButton(
    scene,
    GAME_WIDTH / 2,
    topY + panelH - 36,
    160,
    38,
    'Хаах',
    close,
    { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, fontSize: '12.5px' }
  );
  container.add(closeBtn);
  return container;
}
