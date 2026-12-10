import Phaser from 'phaser';
import {
  FIRST_STEPS_SAFE_ROLLS,
  SILK_ROAD_MILESTONES,
  SILK_ROAD_TILES,
  SilkRoadSession,
} from '../systems/SilkRoadBoard.js';
import {
  COLORS,
  GAME_HEIGHT,
  GAME_WIDTH,
  createButton,
  createCroppedPortrait,
  createPanel,
} from '../ui/Theme.js';
import {
  SILK_ROAD_TICKET_GEM_COST,
  SILK_ROAD_MAX_LEVEL,
  SaveManager,
} from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';

const TILE_SIZE = 54;
const TILE_GAP = 4;
const BOARD_START_X = 24;
const BOARD_START_Y = 140;

const TILE_THEME = {
  START: { fill: 0x064e3b, border: 0x34d399, text: '#6ee7b7' },
  GOLD: { fill: 0x1e2433, border: 0xb8860b, text: '#fde68a' },
  GEMS: { fill: 0x0f253c, border: 0x38bdf8, text: '#bae6fd' },
  SHARD: { fill: 0x2c1b47, border: 0xc084fc, text: '#e9d5ff' },
  STONE: { fill: 0x262933, border: 0x94a3b8, text: '#e2e8f0' },
  MORALE: { fill: 0x122a2a, border: 0x2dd4bf, text: '#99f6e4' },
  SHIELD: { fill: 0x12324d, border: 0x60a5fa, text: '#bfdbfe' },
  SHORTCUT: { fill: 0x3f2a0f, border: 0xf59e0b, text: '#fef08a' },
  ARROW: { fill: 0x172554, border: 0x60a5fa, text: '#93c5fd' },
  TRAP: { fill: 0x450a0a, border: 0xef4444, text: '#fecaca' },
};

const DICE_PIPS = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

export class SilkRoadEventScene extends Phaser.Scene {
  constructor() {
    super({ key: 'SilkRoadEventScene' });
    this.session = null;
    this.isAnimating = false;
    this.currentDiceValue = 5;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.heroes = this.registry.get('heroesData') || [];
    this.tileNodes = new Map();
    this.isAnimating = false;
    this.session = null;

    this.buildHeader();
    this.milestoneContainer = this.add.container(0, 0);
    this.boardContainer = this.add.container(0, 0);
    this.lowerContainer = this.add.container(0, 0);
    this.modalContainer = this.add.container(0, 0).setDepth(120);

    this.buildBoard();
    this.buildLowerPanels();
    this.refreshAll();
  }

  getTileCenter(tileId) {
    const t = SILK_ROAD_TILES[tileId] || SILK_ROAD_TILES[0];
    return {
      x: BOARD_START_X + t.gridX * (TILE_SIZE + TILE_GAP) + TILE_SIZE / 2,
      y: BOARD_START_Y + t.gridY * (TILE_SIZE + TILE_GAP) + TILE_SIZE / 2,
    };
  }

  buildHeader() {
    createPanel(this, 0, 0, GAME_WIDTH, 50, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    createButton(
      this,
      44,
      25,
      68,
      30,
      '← Буцах',
      () => {
        if (this.isAnimating) return;
        SoundFX.click();
        if (this.session && this.session.status === 'ACTIVE' && this.session.rollsCount > 0) {
          this.openConfirmExitModal();
          return;
        }
        this.scene.start('LobbyScene');
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder, textColor: '#e2e8f0' }
    );

    this.add
      .text(220, 25, 'ТОРГОНЫ ЗАМЫН АЯН', {
        fontFamily: '"Cinzel", serif',
        fontSize: '13.5px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    this.headerCurrTxt = this.add
      .text(GAME_WIDTH - 12, 25, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10.5px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(1, 0.5);
  }

  buildMilestoneBar() {
    this.milestoneContainer.removeAll(true);
    const save = SaveManager.load();
    const sr = SaveManager.getSilkRoadState(save);

    const barPanel = createPanel(this, 14, 56, GAME_WIDTH - 28, 62, {
      fillColor: 0x101622,
      borderColor: COLORS.goldDark,
      radius: 9,
    });

    const lvTxt = this.add
      .text(24, 71, `🏆 Аяны Түвшин ${sr.level}/${SILK_ROAD_MAX_LEVEL} · Тойрог: ${sr.laps}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0, 0.5);

    const finalHint = this.add
      .text(GAME_WIDTH - 24, 71, 'Түв.10: 👑 Чингис ×20', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        color: '#c084fc',
      })
      .setOrigin(1, 0.5);

    const trackX = 24;
    const trackW = GAME_WIDTH - 48;
    const trackBg = this.add.graphics();
    trackBg.fillStyle(0x090d14, 1);
    trackBg.fillRoundedRect(trackX, 88, trackW, 8, 4);
    const pct = Math.max(0.04, (sr.level - 1) / (SILK_ROAD_MAX_LEVEL - 1));
    trackBg.fillStyle(0x10b981, 1);
    trackBg.fillRoundedRect(trackX, 88, Math.round(trackW * pct), 8, 4);

    this.milestoneContainer.add([barPanel, lvTxt, finalHint, trackBg]);

    SILK_ROAD_MILESTONES.forEach((m) => {
      const ratio = (m.level - 1) / (SILK_ROAD_MAX_LEVEL - 1);
      const mx = trackX + Math.round(trackW * ratio);
      const my = 104;
      const reached = sr.level >= m.level;
      const claimed = sr.claimedMilestones.includes(m.level);
      const claimable = reached && !claimed;

      const badge = createPanel(this, mx - 24, my - 10, 48, 20, {
        fillColor: claimed ? 0x1e293b : claimable ? 0x065f46 : 0x0f172a,
        borderColor: claimable ? 0x34d399 : reached ? COLORS.goldBright : 0x334155,
        borderWidth: claimable ? 2 : 1,
        radius: 5,
      });
      const lbl = this.add
        .text(mx, my, claimed ? `✓ ${m.level}` : claimable ? `🎁 ${m.level}` : m.label, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          fontStyle: 'bold',
          color: claimed ? '#94a3b8' : claimable ? '#fef08a' : '#cbd5e1',
        })
        .setOrigin(0.5);

      const zone = this.add
        .zone(mx, my, 50, 26)
        .setInteractive({ useHandCursor: true })
        .on('pointerup', () => {
          SoundFX.click();
          if (claimable) {
            const res = SaveManager.claimSilkRoadMilestone(m.level, m);
            if (res.ok) {
              SoundFX.victory();
              this.setBanner(`🎉 Түвшин ${m.level} Шагнал: +${m.gold} Алт · +${m.gems} 💎 · ${m.shardCardName} ×${m.shardAmount}!`, '#34d399');
              this.refreshAll();
            }
          } else {
            this.openMilestoneInfoModal(m, reached, claimed);
          }
        });

      this.milestoneContainer.add([badge, lbl, zone]);
    });
  }

  buildBoard() {
    this.boardContainer.removeAll(true);
    this.tileNodes.clear();

    // Board Map Frame
    const boardBg = createPanel(this, 12, 126, GAME_WIDTH - 24, 318, {
      fillColor: 0x0b1c17,
      borderColor: COLORS.goldDark,
      borderWidth: 2,
      radius: 12,
    });

    // Subtle decorative Silk Road inner desert/steppe field
    const innerField = this.add.graphics();
    innerField.fillStyle(0x0f2720, 0.9);
    innerField.fillRoundedRect(84, 198, 282, 174, 10);
    innerField.lineStyle(1.5, 0x1e4d3f, 0.9);
    innerField.strokeRoundedRect(84, 198, 282, 174, 10);

    // Caravan shortcut dashed trail (tile 12 -> 20 -> 21 -> 22 -> 18)
    const c12 = this.getTileCenter(12);
    const c20 = this.getTileCenter(20);
    const c22 = this.getTileCenter(22);
    const c18 = this.getTileCenter(18);
    innerField.lineStyle(2.5, 0xf59e0b, 0.55);
    innerField.lineBetween(c12.x, c12.y, c20.x, c20.y);
    innerField.lineBetween(c20.x, c20.y, c22.x, c22.y);
    innerField.lineBetween(c22.x, c22.y, c18.x, c18.y);

    this.boardCenterTxt = this.add
      .text(GAME_WIDTH / 2, 224, 'ЭХЛЭЛ БЭЛЭН · ТОРГОНЫ ЗАМ', {
        fontFamily: '"Cinzel", serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0.5);

    this.boardSubTxt = this.add
      .text(GAME_WIDTH / 2, 336, '🐪 Жингийн Зам = Өндөр шагналтай товчлол\n🚩 Отолт дээр буувал барьцааны шагнал алдана', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '9.5px',
        color: '#94a3b8',
        align: 'center',
        lineSpacing: 3,
      })
      .setOrigin(0.5);

    this.boardContainer.add([boardBg, innerField, this.boardCenterTxt, this.boardSubTxt]);

    // Draw all 23 tiles (0..19 outer loop, 20..22 shortcut lane)
    SILK_ROAD_TILES.forEach((tile) => {
      const { x, y } = this.getTileCenter(tile.id);
      const theme = TILE_THEME[tile.type] || TILE_THEME.GOLD;
      const box = createPanel(this, x - TILE_SIZE / 2, y - TILE_SIZE / 2, TILE_SIZE, TILE_SIZE, {
        fillColor: tile.isShortcut ? 0x2c1f09 : theme.fill,
        borderColor: theme.border,
        borderWidth: tile.type === 'TRAP' || tile.type === 'START' || tile.isShortcut ? 2 : 1.3,
        radius: 7,
      });

      const iconTxt = this.add
        .text(x, y - 9, tile.icon, {
          fontSize: tile.type === 'TRAP' ? '17px' : '15px',
        })
        .setOrigin(0.5);

      const subTxt = this.add
        .text(x, y + 14, tile.sub, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '7.5px',
          fontStyle: 'bold',
          color: theme.text,
          wordWrap: { width: TILE_SIZE - 4 },
          align: 'center',
        })
        .setOrigin(0.5);

      const highlight = this.add.graphics();
      this.tileNodes.set(tile.id, { box, iconTxt, subTxt, highlight, x, y });
      this.boardContainer.add([box, iconTxt, subTxt, highlight]);
    });

    // Player Pawn Token (Hero Portrait Token)
    const startPos = this.getTileCenter(0);
    this.pawnContainer = this.add.container(startPos.x, startPos.y).setDepth(20);
    const pawnGlow = this.add.graphics();
    pawnGlow.fillStyle(0xf59e0b, 0.25);
    pawnGlow.fillCircle(0, 0, 23);
    pawnGlow.lineStyle(2.5, 0xfef08a, 1);
    pawnGlow.strokeCircle(0, 0, 18);

    const leadHeroId = SaveManager.load().teamSlots[2] || 'HC001';
    const pawnImg = createCroppedPortrait(this, leadHeroId, 0, 0, 30, 30);
    const pawnCap = this.add.graphics();
    pawnCap.lineStyle(2, 0xfef08a, 1);
    pawnCap.strokeRoundedRect(-15, -15, 30, 30, 6);

    this.pawnContainer.add([pawnGlow, pawnImg, pawnCap]);
    this.boardContainer.add(this.pawnContainer);

    // Live Feedback Banner right below board (y: 450..478)
    const bannerBg = createPanel(this, 14, 450, GAME_WIDTH - 28, 28, {
      fillColor: 0x0e1420,
      borderColor: COLORS.ironBorder,
      radius: 6,
    });
    this.bannerTxt = this.add
      .text(GAME_WIDTH / 2, 464, '🎲 Аян эхлүүлээд шоо хаяж эрдэнэс цуглуул!', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10.5px',
        fontStyle: 'bold',
        color: '#fde68a',
      })
      .setOrigin(0.5);
    this.boardContainer.add([bannerBg, this.bannerTxt]);
  }

  buildLowerPanels() {
    this.lowerContainer.removeAll(true);

    // Left Panel: Accumulated Escrow Loot + CLAIM AND EXIT (y: 486..786)
    const leftPanel = createPanel(this, 14, 486, 248, 298, {
      fillColor: 0x101522,
      borderColor: COLORS.goldDark,
      radius: 10,
    });

    const leftTitle = this.add
      .text(26, 502, '📦 БАРЬЦААНЫ ШАГНАЛ', {
        fontFamily: '"Cinzel", serif',
        fontSize: '11.5px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0.5);

    this.shieldStatusTxt = this.add
      .text(250, 502, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9.5px',
        fontStyle: 'bold',
        color: '#60a5fa',
      })
      .setOrigin(1, 0.5);

    const escrowSub = this.add
      .text(26, 522, '*Отолтод орвол барьцаа алдана', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '9.5px',
        color: '#94a3b8',
      })
      .setOrigin(0, 0.5);

    this.escrowListTxt = this.add
      .text(26, 542, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: '#f8fafc',
        lineSpacing: 7,
        wordWrap: { width: 224 },
      })
      .setOrigin(0, 0);

    this.claimBtn = createButton(
      this,
      138,
      750,
      224,
      44,
      '✓ АВААД ГАРАХ',
      () => this.handleClaimAndExit(),
      {
        fillColor: 0x065f46,
        borderColor: COLORS.emerald,
        textColor: '#ecfdf5',
        fontSize: '12.5px',
        radius: 8,
      }
    );

    // Right Panel: Interactive Dice + Action Buttons (y: 486..786)
    const rightPanel = createPanel(this, 272, 486, 164, 298, {
      fillColor: 0x101522,
      borderColor: COLORS.goldDark,
      radius: 10,
    });

    this.safeRollsTxt = this.add
      .text(354, 506, '', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#34d399',
        align: 'center',
      })
      .setOrigin(0.5);

    // 3D-Styled Interactive Dice Container centered at (354, 588)
    this.diceContainer = this.add.container(354, 588);
    this.diceGraphics = this.add.graphics();
    this.diceContainer.add(this.diceGraphics);
    this.drawDiceFace(this.currentDiceValue);

    const diceHit = this.add
      .zone(354, 588, 96, 96)
      .setInteractive({ useHandCursor: true })
      .on('pointerup', () => this.handleMainAction());

    this.rollBtn = createButton(
      this,
      354,
      674,
      142,
      42,
      '🎲 ШОО ХАЯХ',
      () => this.handleMainAction(),
      {
        fillColor: 0x7c2d12,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '12px',
        radius: 8,
      }
    );

    this.ticketLabelTxt = this.add
      .text(354, 718, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        fontStyle: 'bold',
        color: '#cbd5e1',
      })
      .setOrigin(0.5);

    this.refillTicketBtn = createButton(
      this,
      354,
      752,
      142,
      34,
      '+ Тасалбар Авах',
      () => {
        if (this.isAnimating) return;
        SoundFX.click();
        this.openTicketRefillModal();
      },
      {
        fillColor: 0x1e293b,
        borderColor: COLORS.azure,
        textColor: '#bae6fd',
        fontSize: '10.5px',
        radius: 7,
      }
    );

    this.lowerContainer.add([
      leftPanel,
      leftTitle,
      this.shieldStatusTxt,
      escrowSub,
      this.escrowListTxt,
      this.claimBtn,
      rightPanel,
      this.safeRollsTxt,
      this.diceContainer,
      diceHit,
      this.rollBtn,
      this.ticketLabelTxt,
      this.refillTicketBtn,
    ]);
  }

  drawDiceFace(value = 1) {
    const g = this.diceGraphics;
    g.clear();
    // Drop shadow & bevel body
    g.fillStyle(0x05070c, 0.65);
    g.fillRoundedRect(-44, -40, 88, 88, 16);
    g.fillStyle(0xf8fafc, 1);
    g.fillRoundedRect(-42, -44, 84, 84, 15);
    g.lineStyle(3, 0xd4af37, 1);
    g.strokeRoundedRect(-42, -44, 84, 84, 15);
    // Inner subtle facet
    g.lineStyle(1, 0xcbd5e1, 0.8);
    g.strokeRoundedRect(-36, -38, 72, 72, 11);

    const pips = DICE_PIPS[value] || DICE_PIPS[1];
    pips.forEach(([px, py]) => {
      g.fillStyle(value === 6 ? 0xb91c1c : 0x0f172a, 1);
      g.fillCircle(px * 21, py * 21 - 2, value === 1 ? 9 : 6.5);
    });
  }

  setBanner(msg, color = '#fde68a') {
    this.bannerTxt?.setText(msg).setColor(color);
  }

  highlightCurrentTile(tileId) {
    this.tileNodes.forEach((node, id) => {
      node.highlight.clear();
      if (id === tileId) {
        node.highlight.lineStyle(3, 0xfef08a, 1);
        node.highlight.strokeRoundedRect(
          node.x - TILE_SIZE / 2 - 1,
          node.y - TILE_SIZE / 2 - 1,
          TILE_SIZE + 2,
          TILE_SIZE + 2,
          8
        );
      }
    });
  }

  refreshAll() {
    const save = SaveManager.load();
    const sr = SaveManager.getSilkRoadState(save);
    this.headerCurrTxt.setText(`🎟️ ${sr.tickets}   💎 ${save.gems.toLocaleString()}`);
    this.ticketLabelTxt.setText(`🎟️ Тасалбар: ${sr.tickets}`);

    this.buildMilestoneBar();

    const s = this.session;
    if (!s || s.status === 'BUSTED' || s.status === 'CLAIMED') {
      this.boardCenterTxt.setText('ШИНЭ АЯН БЭЛЭН · 1 ТАСАЛБАР');
      this.shieldStatusTxt.setText('🛡️ Хоосон').setColor('#64748b');
      this.escrowListTxt.setText(
        '🪙 Алт: 0\n💎 Эрдэнэс: 0\n★ Хэлтэрхий: 0\n🪨 Чулуу: 0\n⚡ Хүч: 0\n\nАян эхлүүлж шоо хаяна уу!'
      );
      this.claimBtn.setButtonState({ isDisabled: true, newLabel: '✓ АВААД ГАРАХ' });
      this.rollBtn.setButtonState({
        isDisabled: this.isAnimating,
        newLabel: sr.tickets > 0 ? '🎟️ ЭХЛҮҮЛЭХ (1)' : '+ ТАСАЛБАР АВАХ',
      });
      this.safeRollsTxt.setText('Эхний 3 нүүдэл\nАюулгүй (0 урхи)');
      this.highlightCurrentTile(0);
      const startPt = this.getTileCenter(0);
      this.pawnContainer.setPosition(startPt.x, startPt.y);
      return;
    }

    // Active or Trap-pending session
    const totalShards = Object.values(s.escrow.shardsByHero).reduce((sum, v) => sum + v.amount, 0);
    const shardBreakdown = Object.values(s.escrow.shardsByHero)
      .map((v) => `${v.name} ×${v.amount}`)
      .join(', ');

    this.boardCenterTxt.setText(
      s.inShortcut ? '🐪 ТЭМЭЭН ЖИНГИЙН ТОВЧЛОЛ!' : `АЯН ИДЭВХТЭЙ · ШИДЭЛТ #${s.rollsCount}`
    );
    this.shieldStatusTxt
      .setText(s.shieldActive ? '🛡️ Идэвхтэй' : '🛡️ Хоосон')
      .setColor(s.shieldActive ? '#34d399' : '#64748b');

    this.escrowListTxt.setText(
      `🪙 Алт: +${s.escrow.gold.toLocaleString()}\n` +
        `💎 Эрдэнэс: +${s.escrow.gems}\n` +
        `★ Хэлтэрхий: +${totalShards}${shardBreakdown ? `\n   (${shardBreakdown})` : ''}\n` +
        `🪨 Чулуу: +${s.escrow.forgeStones}\n` +
        `⚡ Хүч: +${s.escrow.stamina} · Тойрог: +${s.lapsGained}`
    );

    const canClaim = s.status === 'ACTIVE' && s.rollsCount > 0 && !this.isAnimating;
    this.claimBtn.setButtonState({
      isDisabled: !canClaim,
      newLabel: s.rollsCount > 0 ? '✓ АВААД ГАРАХ' : '✓ АВААД ГАРАХ',
    });

    const safeRemaining = Math.max(0, FIRST_STEPS_SAFE_ROLLS - s.rollsCount);
    this.safeRollsTxt.setText(
      safeRemaining > 0
        ? `🛡️ Аюулгүй хамгаалалт:\n${safeRemaining} шидэлт үлдлээ`
        : s.shieldActive
        ? '🛡️ Бамбай бэлэн!\n1 Отолтоос аварна'
        : '⚠️ Болгоомжтой!\nУлаан отолт идэвхтэй'
    );
    this.safeRollsTxt.setColor(
      safeRemaining > 0 || s.shieldActive ? '#34d399' : '#f87171'
    );

    this.rollBtn.setButtonState({
      isDisabled: this.isAnimating || s.status !== 'ACTIVE',
      newLabel: '🎲 ШОО ХАЯХ',
    });

    this.highlightCurrentTile(s.tileIndex);
  }

  handleMainAction() {
    if (this.isAnimating) return;

    if (!this.session || this.session.status === 'BUSTED' || this.session.status === 'CLAIMED') {
      const res = SaveManager.startSilkRoadRun();
      if (!res.ok) {
        SoundFX.click();
        this.setBanner(res.error, '#f87171');
        this.openTicketRefillModal();
        return;
      }
      SoundFX.commanderOrder();
      const save = SaveManager.load();
      const isBeginnerGift = (save.silkRoadEvent?.totalClaims || 0) === 0;
      this.session = new SilkRoadSession({
        level: res.silkRoad.level,
        firstRunBonusShield: isBeginnerGift,
      });
      this.setBanner(
        isBeginnerGift
          ? '🎁 Анхны аяны бэлэг: 🛡️ Бамбай идэвхжилээ! Шоо хаяарай!'
          : '🐪 Аян эхэллээ! Шоо хаяж шагнал цуглуул!',
        '#34d399'
      );
      this.refreshAll();
      return;
    }

    if (this.session.status !== 'ACTIVE') return;
    this.rollAndAnimate();
  }

  rollAndAnimate() {
    this.isAnimating = true;
    SoundFX.playDiceRoll();
    const rollResult = this.session.rollDice();
    if (!rollResult.ok) {
      this.isAnimating = false;
      return;
    }

    this.refreshAll();
    this.setBanner('🎲 Шоо эргэлдэж байна...', '#38bdf8');

    // Dice spin animation (6 quick face ticks)
    let ticks = 0;
    const spinTimer = this.time.addEvent({
      delay: 75,
      repeat: 6,
      callback: () => {
        ticks += 1;
        const shown = ticks >= 7 ? rollResult.roll : Phaser.Math.Between(1, 6);
        this.currentDiceValue = shown;
        this.drawDiceFace(shown);
        this.tweens.add({
          targets: this.diceContainer,
          scale: ticks >= 7 ? 1.12 : 0.94,
          angle: ticks >= 7 ? 0 : Phaser.Math.Between(-10, 10),
          duration: 65,
          yoyo: ticks >= 7,
        });
        if (ticks >= 7) {
          this.setBanner(`🎲 ${rollResult.roll} буулаа! Нүүж байна...`, '#fde68a');
          this.animatePawnPath(rollResult);
        }
      },
    });
    if (!spinTimer) {
      this.isAnimating = false;
    }
  }

  animatePawnPath(rollResult) {
    const path = [...rollResult.path];
    // If landed on Caravan Shortcut (12), animate stepping onto shortcut tile 20 right after
    if (rollResult.outcomeType === 'SHORTCUT' && path[path.length - 1] !== 20) {
      path.push(20);
    }

    let stepIdx = 0;
    const hopNext = () => {
      if (!this.scene.isActive()) return;
      if (stepIdx >= path.length) {
        this.onMovementFinished(rollResult);
        return;
      }
      const nextTileId = path[stepIdx];
      const pos = this.getTileCenter(nextTileId);
      SoundFX.playBoardHop(stepIdx);
      this.highlightCurrentTile(nextTileId);

      this.tweens.add({
        targets: this.pawnContainer,
        x: pos.x,
        y: pos.y - 10,
        scale: 1.12,
        duration: 130,
        ease: 'Quad.easeOut',
        onComplete: () => {
          this.tweens.add({
            targets: this.pawnContainer,
            y: pos.y,
            scale: 1,
            duration: 95,
            ease: 'Bounce.easeOut',
            onComplete: () => {
              stepIdx += 1;
              hopNext();
            },
          });
        },
      });
    };

    hopNext();
  }

  onMovementFinished(rollResult) {
    this.isAnimating = false;
    this.refreshAll();

    if (rollResult.outcomeType === 'TRAP_HIT') {
      SoundFX.playTrapAlarm();
      this.cameras.main.shake(260, 0.01);
      this.setBanner(rollResult.message, '#f87171');
      this.openTrapAmbushModal(rollResult.continueCost);
      return;
    }

    if (rollResult.outcomeType === 'SHIELD_BLOCKED' || rollResult.outcomeType === 'SHIELD_GAINED') {
      SoundFX.tankGuard();
      this.setBanner(rollResult.message, '#60a5fa');
    } else if (rollResult.outcomeType === 'SHORTCUT') {
      SoundFX.ultimate();
      this.setBanner(rollResult.message, '#fef08a');
    } else {
      SoundFX.heal();
      this.setBanner(rollResult.message, '#34d399');
    }

    // Pop floating reward text over landed tile
    const pt = this.getTileCenter(this.session.tileIndex);
    const pop = this.add
      .text(pt.x, pt.y - 18, rollResult.finalTile?.sub || '✓', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fef08a',
        stroke: '#090b10',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(50);
    this.tweens.add({
      targets: pop,
      y: pt.y - 54,
      alpha: 0,
      duration: 950,
      onComplete: () => pop.destroy(),
    });
  }

  handleClaimAndExit() {
    if (this.isAnimating || !this.session || this.session.status !== 'ACTIVE') return;
    const payload = this.session.getCommitPayload();
    const res = SaveManager.commitSilkRoadEscrow(payload);
    this.session.status = 'CLAIMED';
    SoundFX.victory();
    this.refreshAll();
    this.openClaimSummaryModal(payload, res.silkRoad);
  }

  openTrapAmbushModal(continueCost) {
    this.modalContainer.removeAll(true);
    const save = SaveManager.load();
    const canAfford = save.gems >= continueCost;
    const totalShards = Object.values(this.session.escrow.shardsByHero).reduce((a, b) => a + b.amount, 0);

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x120406, 0.86);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    const blockZone = this.add.zone(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT).setInteractive();

    const panelH = 382;
    const topY = Math.round((GAME_HEIGHT - panelH) / 2);
    const panel = createPanel(this, 28, topY, GAME_WIDTH - 56, panelH, {
      fillColor: 0x1a0b0f,
      borderColor: COLORS.crimson,
      borderWidth: 2.5,
      radius: 14,
    });

    const title = this.add
      .text(GAME_WIDTH / 2, topY + 34, '🚩 ОТОЛТОД ОРЛОО!', {
        fontFamily: '"Cinzel", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fca5a5',
      })
      .setOrigin(0.5);

    const warningTxt = this.add
      .text(
        GAME_WIDTH / 2,
        topY + 96,
        `Дайсны отолтод орлоо! Та одоо барьцаанд буй бүх шагналаа алдах эрсдэлтэй:\n` +
          `🪙 ${this.session.escrow.gold} Алт · 💎 ${this.session.escrow.gems} · ★ ${totalShards} Хэлтэрхий · 🪨 ${this.session.escrow.forgeStones}\n\n` +
          `Үргэлжлүүлэх бол Эрдэнэсээр дайснаас мултарна уу (Таны 💎: ${save.gems.toLocaleString()})`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          color: '#fecaca',
          align: 'center',
          wordWrap: { width: GAME_WIDTH - 92 },
          lineSpacing: 5,
        }
      )
      .setOrigin(0.5);

    const continueBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 216,
      GAME_WIDTH - 96,
      48,
      canAfford
        ? `💎 ${continueCost} Эрдэнэс Төлөөд Үргэлжлүүлэх`
        : `💎 ${continueCost} Эрдэнэс Хүрэлцэхгүй (${save.gems} 💎)`,
      () => {
        const spendRes = SaveManager.spendGemsForSilkRoadContinue(continueCost);
        if (!spendRes.ok) {
          SoundFX.click();
          this.setBanner(spendRes.error, '#f87171');
          return;
        }
        SoundFX.commanderOrder();
        this.session.continueAfterTrap();
        this.modalContainer.removeAll(true);
        this.setBanner(`💎 ${continueCost} төлж отолтоос мултарлаа! Шоогоо үргэлжлүүл!`, '#34d399');
        this.refreshAll();
      },
      {
        disabled: !canAfford,
        fillColor: canAfford ? 0x065f46 : 0x1e293b,
        borderColor: canAfford ? COLORS.emerald : COLORS.ironBorder,
        textColor: canAfford ? '#ecfdf5' : '#94a3b8',
        fontSize: '12px',
        radius: 8,
      }
    );

    const forfeitBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 280,
      GAME_WIDTH - 96,
      44,
      '🏳️ Бүгдийг Алдаад Гарах',
      () => {
        SoundFX.defeat();
        this.session.forfeitBust();
        this.modalContainer.removeAll(true);
        this.setBanner('🚩 Отолтод олз алдлаа. Шинэ тасалбараар дахин сориорой!', '#f87171');
        this.refreshAll();
      },
      {
        fillColor: 0x450a0a,
        borderColor: COLORS.crimson,
        textColor: '#fecaca',
        fontSize: '12px',
        radius: 8,
      }
    );

    const nextCost = this.session.getNextContinueCost();
    const scaleHint = this.add
      .text(
        GAME_WIDTH / 2,
        topY + 338,
        `Дараагийн отолтын үнэ: ${continueCost} 💎 (өсөх шатлал: 15 → 35 → 75 → 150 → 300)`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          color: '#94a3b8',
          wordWrap: { width: GAME_WIDTH - 96 },
          align: 'center',
        }
      )
      .setOrigin(0.5);
    void nextCost;

    this.modalContainer.add([backdrop, blockZone, panel, title, warningTxt, continueBtn, forfeitBtn, scaleHint]);
  }

  openClaimSummaryModal(payload, srState) {
    this.modalContainer.removeAll(true);
    const totalShards = Object.values(payload.shardsByHero || {}).reduce((a, b) => a + b, 0);

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.82);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    const blockZone = this.add.zone(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT).setInteractive();

    const panelH = 316;
    const topY = Math.round((GAME_HEIGHT - panelH) / 2);
    const panel = createPanel(this, 32, topY, GAME_WIDTH - 64, panelH, {
      fillColor: 0x101826,
      borderColor: COLORS.emerald,
      borderWidth: 2,
      radius: 14,
    });

    const title = this.add
      .text(GAME_WIDTH / 2, topY + 34, '🎉 ОЛЗОО АМЖИЛТТАЙ АВЛАА!', {
        fontFamily: '"Cinzel", serif',
        fontSize: '15.5px',
        fontStyle: 'bold',
        color: '#6ee7b7',
      })
      .setOrigin(0.5);

    const body = this.add
      .text(
        GAME_WIDTH / 2,
        topY + 132,
        `🪙 Алт: +${payload.gold.toLocaleString()}\n` +
          `💎 Эрдэнэс: +${payload.gems}\n` +
          `★ Баатрын Хэлтэрхий: +${totalShards}\n` +
          `🪨 Дархны Чулуу: +${payload.forgeStones}\n` +
          `⚡ Морины Хүч: +${payload.stamina}\n\n` +
          `🏆 Одоогийн Аяны Түвшин: ${srState.level}/${SILK_ROAD_MAX_LEVEL}`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11.5px',
          color: '#f8fafc',
          align: 'center',
          lineSpacing: 6,
        }
      )
      .setOrigin(0.5);

    const okBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + panelH - 42,
      190,
      40,
      'Үргэлжлүүлэх',
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
        this.setBanner('✓ Бүх шагнал дансанд орлоо! Дахин тоглох бол Эхлүүлээрэй.', '#34d399');
        this.refreshAll();
      },
      { fillColor: 0x065f46, borderColor: COLORS.emerald, fontSize: '12.5px' }
    );

    this.modalContainer.add([backdrop, blockZone, panel, title, body, okBtn]);
  }

  openTicketRefillModal() {
    this.modalContainer.removeAll(true);
    const save = SaveManager.load();
    const sr = SaveManager.getSilkRoadState(save);

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.8);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    const blockZone = this.add.zone(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT).setInteractive();

    const panelH = 310;
    const topY = Math.round((GAME_HEIGHT - panelH) / 2);
    const panel = createPanel(this, 28, topY, GAME_WIDTH - 56, panelH, {
      fillColor: 0x101522,
      borderColor: COLORS.goldBright,
      borderWidth: 2,
      radius: 14,
    });

    const title = this.add
      .text(GAME_WIDTH / 2, topY + 32, '🎟️ АЯНЫ ТАСАЛБАР НӨХӨХ', {
        fontFamily: '"Cinzel", serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    const info = this.add
      .text(
        GAME_WIDTH / 2,
        topY + 72,
        `Одоогийн тасалбар: ${sr.tickets} · Өдөр бүр +2 үнэгүй\n💎 Таны Эрдэнэс: ${save.gems.toLocaleString()}`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10.5px',
          color: '#e2e8f0',
          align: 'center',
          lineSpacing: 5,
        }
      )
      .setOrigin(0.5);

    const adBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 138,
      GAME_WIDTH - 96,
      44,
      `📺 Зар Үзэх (+1 🎟️) · Үлдсэн: ${sr.dailyAdRemaining}/${sr.dailyAdMax}`,
      () => {
        if (SaveManager.getSilkRoadState().dailyAdRemaining <= 0) {
          SoundFX.click();
          return;
        }
        SoundFX.click();
        adBtn.setButtonState({ newLabel: '📺 Зар уншиж байна...', isDisabled: true });
        this.time.delayedCall(1200, () => {
          if (!this.scene.isActive() || !this.modalContainer?.scene) return;
          const res = SaveManager.refillSilkRoadTicketViaAd();
          if (res.ok) {
            SoundFX.heal();
            this.modalContainer.removeAll(true);
            this.setBanner('✓ +1 Аяны тасалбар нэмэгдлээ!', '#34d399');
            this.refreshAll();
          }
        });
      },
      {
        disabled: sr.dailyAdRemaining <= 0,
        fillColor: 0x064e3b,
        borderColor: COLORS.emerald,
        textColor: '#6ee7b7',
        fontSize: '11.5px',
      }
    );

    const gemBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 196,
      GAME_WIDTH - 96,
      44,
      `💎 ${SILK_ROAD_TICKET_GEM_COST} Эрдэнэс → +1 🎟️ Тасалбар`,
      () => {
        const res = SaveManager.buySilkRoadTicketWithGems();
        if (res.ok) {
          SoundFX.heal();
          this.modalContainer.removeAll(true);
          this.setBanner('✓ +1 Аяны тасалбар худалдаж авлаа!', '#34d399');
          this.refreshAll();
        } else {
          SoundFX.click();
          info.setText(res.error).setColor('#f87171');
        }
      },
      {
        disabled: save.gems < SILK_ROAD_TICKET_GEM_COST,
        fillColor: 0x1e3a8a,
        borderColor: COLORS.azure,
        textColor: '#bae6fd',
        fontSize: '12px',
      }
    );

    const closeBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + panelH - 36,
      150,
      36,
      'Хаах',
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
      },
      { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, fontSize: '12px' }
    );

    this.modalContainer.add([backdrop, blockZone, panel, title, info, adBtn, gemBtn, closeBtn]);
  }

  openMilestoneInfoModal(m, reached, claimed) {
    this.modalContainer.removeAll(true);
    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.8);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    const blockZone = this.add.zone(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT).setInteractive();

    const panelH = 250;
    const topY = Math.round((GAME_HEIGHT - panelH) / 2);
    const panel = createPanel(this, 42, topY, GAME_WIDTH - 84, panelH, {
      fillColor: 0x111726,
      borderColor: COLORS.goldBright,
      radius: 12,
    });

    const title = this.add
      .text(GAME_WIDTH / 2, topY + 34, `🏆 ТҮВШИН ${m.level} · ${m.title_mn}`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    const desc = this.add
      .text(
        GAME_WIDTH / 2,
        topY + 114,
        `🪙 +${m.gold} Алт · 💎 +${m.gems} Эрдэнэс\n` +
          `🪨 +${m.forgeStones} Чулуу · ★ ${m.shardCardName} ×${m.shardAmount}\n\n` +
          (claimed
            ? '✓ Шагналыг авсан байна'
            : reached
            ? '🎁 Авахад бэлэн!'
            : `Эхлэх тугийг давж Түвшин ${m.level}-д хүрээрэй`),
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11.5px',
          color: '#e2e8f0',
          align: 'center',
          lineSpacing: 6,
        }
      )
      .setOrigin(0.5);

    const closeBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + panelH - 36,
      140,
      36,
      'Хаах',
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
      },
      { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, fontSize: '12px' }
    );

    this.modalContainer.add([backdrop, blockZone, panel, title, desc, closeBtn]);
  }

  openConfirmExitModal() {
    this.modalContainer.removeAll(true);
    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.82);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    const blockZone = this.add.zone(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT).setInteractive();

    const panelH = 224;
    const topY = Math.round((GAME_HEIGHT - panelH) / 2);
    const panel = createPanel(this, 42, topY, GAME_WIDTH - 84, panelH, {
      fillColor: 0x141926,
      borderColor: COLORS.goldBright,
      radius: 12,
    });

    const msg = this.add
      .text(
        GAME_WIDTH / 2,
        topY + 72,
        'Та аяныг орхивол барьцааны шагналаа авалгүй гарах болно!\n"Аваад Гарах" товчоор олзоо хадгалаад гарах уу?',
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11.5px',
          color: '#fde68a',
          align: 'center',
          wordWrap: { width: GAME_WIDTH - 110 },
          lineSpacing: 5,
        }
      )
      .setOrigin(0.5);

    const claimExitBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 138,
      240,
      38,
      '✓ Олзоо Аваад Лобби руу Буцах',
      () => {
        this.modalContainer.removeAll(true);
        const payload = this.session.getCommitPayload();
        SaveManager.commitSilkRoadEscrow(payload);
        SoundFX.victory();
        this.scene.start('LobbyScene');
      },
      { fillColor: 0x065f46, borderColor: COLORS.emerald, fontSize: '11.5px' }
    );

    const cancelBtn = createButton(
      this,
      GAME_WIDTH / 2,
      topY + 186,
      140,
      32,
      'Үргэлжлүүлэх',
      () => {
        SoundFX.click();
        this.modalContainer.removeAll(true);
      },
      { fillColor: 0x1e293b, borderColor: COLORS.ironBorder, fontSize: '11px' }
    );

    this.modalContainer.add([backdrop, blockZone, panel, msg, claimExitBtn, cancelBtn]);
  }
}
