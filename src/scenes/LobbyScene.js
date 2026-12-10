import Phaser from 'phaser';
import { getHeroIntroQuote } from '../data/heroQuotes.js';
import { openStaminaRefillModal } from '../ui/StaminaModal.js';
import { SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import {
  COLORS,
  GAME_HEIGHT,
  GAME_WIDTH,
  createButton,
  createPanel,
} from '../ui/Theme.js';

const QUEST_LIST = [
  {
    id: 'q_first_win',
    title: 'Анхны Ялалт',
    desc: 'Аян дайнд 1 удаа ялалт байгуулах',
    rewardGold: 400,
    rewardGems: 120,
    check: (save) => save.wins >= 1,
  },
  {
    id: 'q_collector_15',
    title: 'Их Цуглуулагч',
    desc: 'Нийт 15 баатар цуглуулах (272 баатрын сангаас)',
    rewardGold: 600,
    rewardGems: 200,
    check: (save) => save.ownedHeroes.length >= 15,
  },
  {
    id: 'q_stage_3',
    title: 'Хятадын Хана',
    desc: 'Аян дайны 3-р үеийг давах',
    rewardGold: 900,
    rewardGems: 300,
    check: (save) => save.completedStages.includes(3),
  },
];

const MAIL_LIST = [
  {
    id: 'mail_launch_272',
    sender: 'Тэнгэрийн Зарлиг',
    subject: '272 Түүхэн Баатрын Шинэчлэлт',
    body: 'Монгол, Ром, Самурай, Европ, Хятад зэрэг нийт 272 баатар тулаанд бэлэн боллоо. Багаа бүрдүүлж ялалт байгуул!',
    gold: 500,
    gems: 150,
  },
  {
    id: 'mail_war_supply',
    sender: 'Арын Хангамж',
    subject: 'Тулааны Нэмэлт Тусламж',
    body: 'Аян дайны эхний тулаануудад зориулсан нөөц хангамж.',
    gold: 350,
    gems: 100,
  },
];

export class LobbyScene extends Phaser.Scene {
  constructor() {
    super({ key: 'LobbyScene' });
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.cameras.main.fadeIn(220, 9, 11, 16);
    SoundFX.startLobbyMusic();

    const heroes = this.registry.get('heroesData') || [];
    const stages = this.registry.get('enemiesData') || [];
    const save = SaveManager.load();
    const currentStage =
      stages.find((s) => s.stage_id === save.selectedStage) || stages[0];

    // Main Lobby Design Artwork (Gemini_Generated_Image_ysdnxoysdnxoysdn)
    if (this.textures.exists('lobby_main_bg')) {
      this.add
        .image(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'lobby_main_bg')
        .setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    } else {
      const bgKey = `stage_bg_${currentStage?.stage_id || 1}`;
      if (this.textures.exists(bgKey)) {
        this.add.image(GAME_WIDTH / 2, GAME_HEIGHT / 2, bgKey).setDisplaySize(GAME_WIDTH, GAME_HEIGHT).setAlpha(0.35);
      }
    }

    // ---- 1. Top-Left Player Badge Live Overlays ----
    // Mask baked text precisely inside each dark plate chamber without clipping bronze borders
    const badgeMask = this.add.graphics();
    // Upper chamber (x: 97..251, y: 25..51)
    badgeMask.fillStyle(0x232428, 1);
    badgeMask.fillRoundedRect(97, 25, 154, 26, 3);
    // Lower chamber (x: 97..251, y: 55..77) — fully covers baked "PWR: 1,458,920 ⚔️"
    badgeMask.fillStyle(0x201f22, 1);
    badgeMask.fillRoundedRect(97, 55, 154, 22, 3);
    // Mini avatar level tag (x: 40..62, y: 85..94)
    badgeMask.fillStyle(0x1b1714, 1);
    badgeMask.fillRoundedRect(40, 85, 22, 9, 2);

    this.avatarLvText = this.add
      .text(51, 89.5, `LV.${save.playerLevel}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '7.5px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0.5);

    this.lvText = this.add
      .text(102, 38, `LV.${save.playerLevel} · ${save.playerName}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#f8fafc',
      })
      .setOrigin(0, 0.5);
    this.fitTextToWidth(this.lvText, 144);

    const pwr = SaveManager.computeTeamPower(heroes, save.teamSlots);
    this.pwrText = this.add
      .text(102, 66, `PWR: ${pwr.toLocaleString()}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fbbf24',
      })
      .setOrigin(0, 0.5);
    this.fitTextToWidth(this.pwrText, 144);

    this.add
      .zone(130, 48, 224, 72)
      .setInteractive({ useHandCursor: true })
      .on('pointerup', () => {
        SoundFX.click();
        this.scene.start('TeamScene');
      });

    // ---- 2. Top-Right Currencies (Gold & Gems) ----
    // Mask precisely inside the dark slots between icons (x=348) and '+' buttons (x=415)
    const currMask = this.add.graphics();
    currMask.fillStyle(0x25201c, 1);
    currMask.fillRoundedRect(348, 25, 67, 18, 2);
    currMask.fillStyle(0x221c18, 1);
    currMask.fillRoundedRect(348, 58, 67, 18, 2);

    this.goldText = this.add
      .text(411, 34, save.gold.toLocaleString(), {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#f8fafc',
      })
      .setOrigin(1, 0.5);
    this.fitTextToWidth(this.goldText, 60);

    this.gemsText = this.add
      .text(411, 67, save.gems.toLocaleString(), {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#38bdf8',
      })
      .setOrigin(1, 0.5);
    this.fitTextToWidth(this.gemsText, 60);

    // + buttons for Gold & Gems
    this.add
      .zone(384, 34, 108, 28)
      .setInteractive({ useHandCursor: true })
      .on('pointerup', () => {
        SoundFX.click();
        this.claimAfk();
      });

    this.add
      .zone(384, 67, 108, 28)
      .setInteractive({ useHandCursor: true })
      .on('pointerup', () => {
        SoundFX.click();
        this.scene.start('SummonScene');
      });

    // Live Stamina Pill right below top-right currencies (x: 332..442, y: 84..106)
    const stamInit = SaveManager.getStaminaState(save);
    this.staminaBtn = createButton(
      this,
      387,
      96,
      110,
      22,
      `🐎 ⚡${stamInit.stamina}/100 +`,
      () => {
        SoundFX.click();
        openStaminaRefillModal(this, () => this.refreshHeaderValues());
      },
      { fillColor: 0x0f172a, borderColor: COLORS.goldDark, textColor: '#fde68a', fontSize: '9.5px', radius: 6 }
    );

    // ---- 3. Left Vertical Action Medallions ----
    // Dynamic Mail Unread Mask/Dot
    this.mailDotMask = this.add.graphics();
    this.updateMailBadge();

    this.createHitZone(46, 146, 68, 72, () => this.openQuestModal());
    this.createHitZone(46, 224, 68, 72, () => this.openEventsModal(currentStage));
    this.createHitZone(46, 304, 68, 72, () => this.openMailModal());
    this.createHitZone(46, 384, 78, 72, () => this.openLeaderboardModal(heroes));

    // ---- 4. Right AFK Reward Chest & Live Timer ----
    const afkMask = this.add.graphics();
    afkMask.fillStyle(0x161412, 0.92);
    afkMask.fillRoundedRect(370, 195, 68, 17, 4);

    this.afkTimerText = this.add
      .text(404, 203, '00:00:00', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0.5);

    this.afkReadyDot = this.add.graphics();
    this.createHitZone(404, 172, 86, 98, () => this.claimAfk());

    // Live AFK timer tick every 1 second
    this.refreshAfkTimer();
    this.time.addEvent({
      delay: 1000,
      loop: true,
      callback: () => this.refreshAfkTimer(),
    });

    // Quick Mode Buttons (World Boss & Conquest Tower) on right flank
    createButton(
      this,
      400,
      258,
      86,
      36,
      '👑 БОСС',
      () => {
        SoundFX.click();
        this.scene.start('CampaignScene', { initialTab: 'BOSS' });
      },
      { fillColor: 0x450a0a, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '11px', radius: 8 }
    );

    createButton(
      this,
      400,
      302,
      86,
      36,
      `🗼 ${save.towerFloor || 1}-Р ДАВ`,
      () => {
        SoundFX.click();
        this.scene.start('CampaignScene', { initialTab: 'TOWER' });
      },
      { fillColor: 0x1e1b4b, borderColor: COLORS.azure, textColor: '#bae6fd', fontSize: '10px', radius: 8 }
    );

    const srState = SaveManager.getSilkRoadState(save);
    createButton(
      this,
      400,
      346,
      86,
      36,
      `🎲 АЯН (${srState.tickets})`,
      () => {
        SoundFX.click();
        this.scene.start('SilkRoadEventScene');
      },
      { fillColor: 0x064e3b, borderColor: COLORS.emerald, textColor: '#a7f3d0', fontSize: '10px', radius: 8 }
    );

    // ---- 5. Center Hero Showcase Tap (Plays Real Voice & Iconic Quote!) ----
    this.add
      .zone(225, 415, 165, 250)
      .setInteractive({ useHandCursor: true })
      .on('pointerup', () => {
        const latestSave = SaveManager.load();
        const leaderId = latestSave.teamSlots[2] || latestSave.teamSlots[0] || 'HC001';
        const leader = heroes.find((h) => h.card_id === leaderId) || heroes[0];
        SoundFX.playHeroSummonVoice(leader);
        const quote = getHeroIntroQuote(leader);
        this.showToast(`${leader?.name_mn || 'Чингис Хаан'}: “${quote}”`);
      });

    // ---- 6. Compact Stage & Instant Battle Strip above Bottom Dock ----
    createPanel(this, 16, 650, GAME_WIDTH - 32, 34, {
      fillColor: 0x0e121b,
      fillAlpha: 0.9,
      borderColor: COLORS.goldDark,
      borderWidth: 1.5,
      radius: 6,
    });

    this.add
      .text(28, 667, `⚔️ ${currentStage?.name_mn || '1-р Үе'}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0, 0.5);

    createButton(
      this,
      298,
      667,
      74,
      24,
      '2×3 Баг',
      () => {
        SoundFX.click();
        this.scene.start('TeamScene');
      },
      { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, fontSize: '10px', radius: 4 }
    );

    createButton(
      this,
      384,
      667,
      82,
      24,
      'Шууд Тулаан',
      () => {
        SoundFX.click();
        const latestSave = SaveManager.load();
        const targetStage =
          stages.find((s) => s.stage_id === latestSave.selectedStage) || stages[0];
        this.scene.start('TeamScene', {
          deployConfig: {
            mode: 'CAMPAIGN',
            difficulty: latestSave.selectedDifficulty || 'NORMAL',
            stageId: targetStage?.stage_id || 1,
            stageConfig: targetStage,
            returnScene: 'LobbyScene',
          },
        });
      },
      { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, textColor: '#fef08a', fontSize: '10px', radius: 4 }
    );

    // ---- 7. Bottom 5-Button Dock Hitboxes ----
    // HEROES (Collection of all 272 heroes)
    this.createHitZone(45, 748, 86, 92, () => {
      SoundFX.click();
      this.scene.start('CollectionScene');
    });

    // INVENTORY (Equipment, Level Up & Star Ascension)
    this.createHitZone(133, 748, 84, 92, () => {
      SoundFX.click();
      this.scene.start('InventoryScene');
    });

    // BATTLE CAMPAIGN (6-Stage World Campaign Map)
    this.createHitZone(225, 742, 98, 102, () => {
      SoundFX.click();
      this.scene.start('CampaignScene');
    });

    // SUMMON (Gacha Summon across 272 heroes)
    this.createHitZone(318, 748, 84, 92, () => {
      SoundFX.click();
      this.scene.start('SummonScene');
    });

    // CLAN (Faction Synergies, Audio & Settings)
    this.createHitZone(406, 748, 86, 92, () => {
      SoundFX.click();
      this.openClanSettingsModal(heroes);
    });

    // Subtle 272-hero roster counter tag in bottom-left edge of HEROES button
    this.ownedTag = this.add
      .text(45, 706, `${save.ownedHeroes.length}/${heroes.length}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        fontStyle: 'bold',
        backgroundColor: '#090b10',
        color: '#fde68a',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5);

    // Modal & Toast layers
    this.modalContainer = this.add.container(0, 0).setDepth(60);
    this.toastContainer = this.add.container(0, 0).setDepth(80);
  }

  createHitZone(x, y, w, h, onClick) {
    const zone = this.add
      .zone(x, y, w, h)
      .setInteractive({ useHandCursor: true });

    const ring = this.add.graphics().setAlpha(0);
    ring.lineStyle(2, COLORS.goldBright, 0.9);
    ring.strokeRoundedRect(x - w / 2 + 2, y - h / 2 + 2, w - 4, h - 4, 10);

    zone.on('pointerover', () => ring.setAlpha(0.75));
    zone.on('pointerout', () => ring.setAlpha(0));
    zone.on('pointerdown', () => ring.setAlpha(1));
    zone.on('pointerup', () => {
      ring.setAlpha(0);
      onClick();
    });
    return zone;
  }

  fitTextToWidth(textObj, maxWidth) {
    if (!textObj) return;
    textObj.setScale(1);
    if (textObj.width > maxWidth) {
      textObj.setScale(maxWidth / textObj.width);
    }
  }

  refreshHeaderValues() {
    const save = SaveManager.load();
    const heroes = this.registry.get('heroesData') || [];
    const pwr = SaveManager.computeTeamPower(heroes, save.teamSlots);
    const stam = SaveManager.getStaminaState(save);
    this.avatarLvText.setText(`LV.${save.playerLevel}`);
    this.lvText.setText(`LV.${save.playerLevel} · ${save.playerName}`);
    this.fitTextToWidth(this.lvText, 144);
    this.pwrText.setText(`PWR: ${pwr.toLocaleString()}`);
    this.fitTextToWidth(this.pwrText, 144);
    this.goldText.setText(save.gold.toLocaleString());
    this.fitTextToWidth(this.goldText, 60);
    this.gemsText.setText(save.gems.toLocaleString());
    this.fitTextToWidth(this.gemsText, 60);
    this.staminaBtn?.setButtonState({ newLabel: `🐎 ⚡${stam.stamina}/100 +` });
    this.ownedTag.setText(`${save.ownedHeroes.length}/${heroes.length}`);
    this.updateMailBadge();
  }

  updateMailBadge() {
    const save = SaveManager.load();
    const hasUnread = MAIL_LIST.some((m) => !save.claimedMailIds.includes(m.id));
    this.mailDotMask.clear();
    if (!hasUnread) {
      // Mask out the baked red notification circle on the MAIL medallion
      this.mailDotMask.fillStyle(0x1f2228, 0.95);
      this.mailDotMask.fillCircle(67, 279, 8);
    }
  }

  refreshAfkTimer() {
    if (!this.scene.isActive()) return;
    const stam = SaveManager.getStaminaState();
    this.staminaBtn?.setButtonState({ newLabel: `🐎 ⚡${stam.stamina}/100 +` });
    const pending = SaveManager.getAfkPendingRewards();
    const rem = pending.remainingToCapSec;
    const hrs = String(Math.floor(rem / 3600)).padStart(2, '0');
    const mins = String(Math.floor((rem % 3600) / 60)).padStart(2, '0');
    const secs = String(rem % 60).padStart(2, '0');
    this.afkTimerText.setText(`${hrs}:${mins}:${secs}`);

    this.afkReadyDot.clear();
    if (pending.elapsedSec >= 60) {
      this.afkReadyDot.fillStyle(0x10b981, 0.95);
      this.afkReadyDot.fillCircle(434, 148, 6);
    }
  }

  claimAfk() {
    const res = SaveManager.claimAfkRewards();
    SoundFX.heal();
    this.refreshHeaderValues();
    this.refreshAfkTimer();
    this.showToast(`AFK Авдар: +${res.gold} Алт${res.gems > 0 ? `, +${res.gems} 💎` : ''}`);
  }

  showToast(msg) {
    this.toastContainer.removeAll(true);
    const bg = this.add.graphics();
    bg.fillStyle(0x090b10, 0.94);
    bg.fillRoundedRect(45, 96, GAME_WIDTH - 90, 36, 8);
    bg.lineStyle(1.5, COLORS.goldBright, 1);
    bg.strokeRoundedRect(45, 96, GAME_WIDTH - 90, 36, 8);

    const txt = this.add
      .text(GAME_WIDTH / 2, 114, msg, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0.5);

    this.toastContainer.add([bg, txt]);
    this.tweens.killTweensOf(this.toastContainer);
    this.toastContainer.setAlpha(1);
    this.tweens.add({
      targets: this.toastContainer,
      alpha: 0,
      delay: 1600,
      duration: 400,
      onComplete: () => this.toastContainer.removeAll(true),
    });
  }

  buildModalFrame(title, height = 470) {
    this.modalContainer.removeAll(true);
    const topY = Math.round((GAME_HEIGHT - height) / 2);

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.85);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    backdrop.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
      Phaser.Geom.Rectangle.Contains
    );

    const panel = createPanel(this, 24, topY, GAME_WIDTH - 48, height, {
      fillColor: 0x111521,
      borderColor: COLORS.gold,
      borderWidth: 2,
      radius: 12,
    });

    const heading = this.add
      .text(GAME_WIDTH / 2, topY + 28, title, {
        fontFamily: '"Cinzel", serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    const closeBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + height - 32,
      160,
      38,
      'Хаах',
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
      },
      { fillColor: 0x1e293b, borderColor: COLORS.goldDark, fontSize: '12px' }
    );

    this.modalContainer.add([backdrop, panel, heading, closeBtn]);
    return topY;
  }

  openQuestModal() {
    SoundFX.click();
    const topY = this.buildModalFrame('ДААЛГАВРУУД (QUESTS)', 460);
    const save = SaveManager.load();

    QUEST_LIST.forEach((q, idx) => {
      const y = topY + 62 + idx * 112;
      const done = q.check(save);
      const claimed = save.claimedQuests.includes(q.id);

      const box = createPanel(this, 40, y, GAME_WIDTH - 80, 96, {
        fillColor: 0x0b0f18,
        borderColor: done && !claimed ? COLORS.goldBright : COLORS.ironBorder,
        radius: 8,
      });
      const t1 = this.add
        .text(54, y + 12, q.title, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#f8fafc',
        })
        .setOrigin(0, 0);
      const t2 = this.add
        .text(54, y + 32, q.desc, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          color: '#94a3b8',
          wordWrap: { width: 225 },
        })
        .setOrigin(0, 0);
      const t3 = this.add
        .text(54, y + 66, `Шагнал: +${q.rewardGold} Алт · +${q.rewardGems} 💎`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          color: '#fbbf24',
        })
        .setOrigin(0, 0);

      const btn = createButton(
        this,
        GAME_WIDTH - 92,
        y + 48,
        78,
        34,
        claimed ? 'Авсан' : done ? 'Авах' : 'Хүлээх',
        () => {
          if (!done || claimed) return;
          SoundFX.heal();
          SaveManager.update((d) => {
            if (!d.claimedQuests.includes(q.id)) {
              d.claimedQuests.push(q.id);
              d.gold += q.rewardGold;
              d.gems += q.rewardGems;
            }
            return d;
          });
          this.refreshHeaderValues();
          this.openQuestModal();
        },
        {
          disabled: !done || claimed,
          fillColor: done && !claimed ? 0x065f46 : 0x1e293b,
          borderColor: done && !claimed ? COLORS.emerald : COLORS.ironBorder,
          fontSize: '11px',
        }
      );

      this.modalContainer.add([box, t1, t2, t3, btn]);
    });
  }

  openEventsModal(currentStage) {
    SoundFX.click();
    const topY = this.buildModalFrame('ӨДРИЙН ЭВЕНТ БА БЭЛЭГ', 440);
    const save = SaveManager.load();
    const sr = SaveManager.getSilkRoadState(save);

    const body = this.add
      .text(
        42,
        topY + 64,
        `🔥 Түүхэн Аян: "${currentStage?.name_mn || 'Их Монголын Эхлэл'}"\n` +
          `272 баатрын цуглуулгаа өргөжүүлж, өдрийн урамшуулал болон Торгоны Замын шооны эвентэд оролцоно уу.\n\n` +
          `Таны Ялалт: ${save.wins} · Баатрууд: ${save.ownedHeroes.length}/272`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '12px',
          color: '#e2e8f0',
          wordWrap: { width: GAME_WIDTH - 84 },
          lineSpacing: 5,
        }
      )
      .setOrigin(0, 0);

    const silkRoadBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 216,
      276,
      46,
      `🎲 Торгоны Замын Аян (🎟️ ${sr.tickets} Тасалбар)`,
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
        this.scene.start('SilkRoadEventScene');
      },
      { fillColor: 0x065f46, borderColor: COLORS.emerald, textColor: '#ecfdf5', fontSize: '12px' }
    );

    const claimBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 276,
      276,
      44,
      save.claimedDailyBonus ? '✓ Өдрийн Бэлэг Авсан' : '🎁 Өдрийн Бэлэг (+500 Алт, +200 💎)',
      () => {
        if (save.claimedDailyBonus) return;
        SoundFX.ultimate();
        SaveManager.update((d) => {
          d.claimedDailyBonus = true;
          d.gold += 500;
          d.gems += 200;
          return d;
        });
        this.refreshHeaderValues();
        this.openEventsModal(currentStage);
      },
      {
        disabled: save.claimedDailyBonus,
        fillColor: save.claimedDailyBonus ? 0x1e293b : 0x7c2d12,
        borderColor: COLORS.goldBright,
        fontSize: '12px',
      }
    );

    const gachaBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 332,
      276,
      40,
      '✨ Баатар Дуудах (Gacha) руу Очих',
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
        this.scene.start('SummonScene');
      },
      { fillColor: 0x1e293b, borderColor: COLORS.goldDark, fontSize: '12px' }
    );

    this.modalContainer.add([body, silkRoadBtn, claimBtn, gachaBtn]);
  }

  openMailModal() {
    SoundFX.click();
    const topY = this.buildModalFrame('ЗАХИДАЛ (MAIL)', 410);
    const save = SaveManager.load();

    MAIL_LIST.forEach((mail, idx) => {
      const y = topY + 62 + idx * 136;
      const claimed = save.claimedMailIds.includes(mail.id);

      const box = createPanel(this, 40, y, GAME_WIDTH - 80, 122, {
        fillColor: 0x0b0f18,
        borderColor: claimed ? COLORS.ironBorder : COLORS.gold,
        radius: 8,
      });

      const title = this.add
        .text(54, y + 10, `${mail.sender} — ${mail.subject}`, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fde68a',
          wordWrap: { width: GAME_WIDTH - 108 },
        })
        .setOrigin(0, 0);

      const body = this.add
        .text(54, y + 32, mail.body, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '10px',
          color: '#cbd5e1',
          wordWrap: { width: GAME_WIDTH - 108 },
          lineSpacing: 3,
        })
        .setOrigin(0, 0);

      const btn = createButton(
        this,
        GAME_WIDTH - 110,
        y + 96,
        120,
        28,
        claimed ? '✓ Хадгалсан' : `+${mail.gold} Алт · +${mail.gems} 💎`,
        () => {
          if (claimed) return;
          SoundFX.heal();
          SaveManager.update((d) => {
            if (!d.claimedMailIds.includes(mail.id)) {
              d.claimedMailIds.push(mail.id);
              d.gold += mail.gold;
              d.gems += mail.gems;
            }
            return d;
          });
          this.refreshHeaderValues();
          this.openMailModal();
        },
        {
          disabled: claimed,
          fillColor: claimed ? 0x1e293b : 0x065f46,
          borderColor: claimed ? COLORS.ironBorder : COLORS.emerald,
          fontSize: '10px',
        }
      );

      this.modalContainer.add([box, title, body, btn]);
    });
  }

  openLeaderboardModal(heroes) {
    SoundFX.click();
    const topY = this.buildModalFrame('ШИЛДЭГ ЖАНЖДЫН ЖАГСААЛТ', 450);
    const save = SaveManager.load();
    const myPower = SaveManager.computeTeamPower(heroes, save.teamSlots);

    const entries = [
      { name: 'Тэмүжин (Их Ордон)', power: 9840, wins: 42 },
      { name: 'Сүбээдэй Баатар', power: 8420, wins: 31 },
      { name: `${save.playerName} (Та)`, power: myPower, wins: save.wins, isMe: true },
      { name: 'Юлий Цезарь', power: 5900, wins: 14 },
      { name: 'Миямото Мусаси', power: 4850, wins: 9 },
    ].sort((a, b) => b.power - a.power);

    entries.forEach((row, i) => {
      const y = topY + 64 + i * 62;
      const box = createPanel(this, 40, y, GAME_WIDTH - 80, 52, {
        fillColor: row.isMe ? 0x1a2638 : 0x0b0f18,
        borderColor: row.isMe ? COLORS.goldBright : COLORS.ironBorder,
        radius: 8,
      });
      const txt = this.add
        .text(56, y + 26, `#${i + 1}  ${row.name}`, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: row.isMe ? '#fde68a' : '#f8fafc',
        })
        .setOrigin(0, 0.5);
      const val = this.add
        .text(GAME_WIDTH - 54, y + 26, `${row.power.toLocaleString()} PWR · ${row.wins}W`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          color: row.isMe ? '#34d399' : '#94a3b8',
        })
        .setOrigin(1, 0.5);
      this.modalContainer.add([box, txt, val]);
    });
  }

  openClanSettingsModal(heroes) {
    SoundFX.click();
    const topY = this.buildModalFrame('ОВГИЙН ХОЛБОО БА ТОХИРГОО', 420);
    const save = SaveManager.load();

    const info = this.add
      .text(
        42,
        topY + 62,
        `Таны Цуглуулга: ${save.ownedHeroes.length} / ${heroes.length} Баатар\n\n` +
          `⚔️ 9 Ангийн Эсрэг Тэмцлийн Дүрэм (+25% / -20%):\n` +
          `• Жадчин > Морьт Цэрэг > Харваач > Жадчин\n` +
          `• Илдчин > Жадчин > Морьт > Илдчин\n` +
          `• Алуурчин > Эмч / Стратегич\n` +
          `• Танк нь урд эгнээнд хамгийн өндөр хамгаалалт үзүүлнэ.`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          color: '#e2e8f0',
          wordWrap: { width: GAME_WIDTH - 84 },
          lineSpacing: 5,
        }
      )
      .setOrigin(0, 0);

    const soundBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 268,
      260,
      42,
      save.soundEnabled ? '🔊 Дуу & Хоолой: Асаалттай' : '🔇 Дуу & Хоолой: Хаалттай',
      () => {
        const next = SaveManager.update((d) => {
          d.soundEnabled = !d.soundEnabled;
          return d;
        });
        soundBtn.setButtonState({
          newLabel: next.soundEnabled ? '🔊 Дуу & Хоолой: Асаалттай' : '🔇 Дуу & Хоолой: Хаалттай',
        });
        if (next.soundEnabled) {
          SoundFX.click();
          SoundFX.startLobbyMusic();
        } else {
          SoundFX.stopBattleAmbience();
        }
      },
      { fillColor: 0x1e293b, borderColor: COLORS.goldDark, fontSize: '12px' }
    );

    const resetBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 324,
      260,
      38,
      '↺ Хадгалсан Прогресс Шинэчлэх',
      () => {
        SoundFX.click();
        SaveManager.reset();
        this.modalContainer.removeAll(true);
        this.scene.restart();
      },
      { fillColor: 0x3b0f12, borderColor: COLORS.crimson, textColor: '#fca5a5', fontSize: '11px' }
    );

    this.modalContainer.add([info, soundBtn, resetBtn]);
  }
}
