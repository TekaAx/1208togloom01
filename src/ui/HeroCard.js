import Phaser from 'phaser';
import { HealthBar } from './HealthBar.js';
import { CLASS_STYLE, COLORS, RARITY_STYLE, createClassIcon, createCroppedPortrait } from './Theme.js';

export class HeroCard extends Phaser.GameObjects.Container {
  constructor(scene, x, y, heroDataOrEntity, options = {}) {
    super(scene, x, y);
    const {
      mode = 'battle', // 'battle' | 'roster'
      width = mode === 'battle' ? 84 : 124,
      height = mode === 'battle' ? 92 : 158,
      onClick = null,
      locked = false,
      selected = false,
    } = options;

    this.hero = heroDataOrEntity;
    this.mode = mode;
    this.cardW = width;
    this.cardH = height;
    this.onClick = onClick;

    const rarity = RARITY_STYLE[this.hero.rarity] || RARITY_STYLE.D;
    const cls = CLASS_STYLE[this.hero.combat_class] || CLASS_STYLE.Swordsman;
    const isBattle = mode === 'battle';

    this.frameBg = scene.add.graphics();
    this.highlightRing = scene.add.graphics();

    const footerH = isBattle ? 24 : 38;
    const imgW = width - 6;
    const imgH = height - footerH - 4;
    const imgY = -footerH / 2;

    this.imgW = imgW;
    this.imgH = imgH;
    this.imgY = imgY;

    this.portraitImg = createCroppedPortrait(scene, this.hero.card_id, 0, imgY, imgW, imgH);

    this.scrim = scene.add.graphics();
    this.scrim.fillStyle(0x090b10, 0.92);
    this.scrim.fillRect(-width / 2 + 3, height / 2 - footerH - 1, width - 6, footerH);

    const badgeW = isBattle ? 19 : 24;
    const badgeH = isBattle ? 13 : 16;
    this.rarityBadge = scene.add.graphics();
    this.rarityBadge.fillStyle(0x090b10, 0.92);
    this.rarityBadge.fillRoundedRect(-width / 2 + 4, -height / 2 + 4, badgeW, badgeH, 3);
    this.rarityBadge.lineStyle(1, rarity.hex, 1);
    this.rarityBadge.strokeRoundedRect(-width / 2 + 4, -height / 2 + 4, badgeW, badgeH, 3);

    this.rarityText = scene.add
      .text(-width / 2 + 4 + badgeW / 2, -height / 2 + 4 + badgeH / 2, rarity.label, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: isBattle ? '8px' : '10px',
        fontStyle: 'bold',
        color: rarity.text,
      })
      .setOrigin(0.5);

    const iconSize = isBattle ? 20 : 26;
    const iconX = width / 2 - iconSize / 2 - 3;
    const iconY = -height / 2 + iconSize / 2 + 2;
    this.classBadgeBg = scene.add.graphics();
    this.classBadgeBg.fillStyle(0x090b10, 0.78);
    this.classBadgeBg.fillCircle(iconX, iconY, iconSize / 2);
    this.classIcon = createClassIcon(scene, this.hero.combat_class, iconX, iconY, iconSize);

    const maxChars = isBattle ? 11 : 14;
    const shortName = (this.hero.name_mn || this.hero.name_en || '').slice(0, maxChars);
    this.nameText = scene.add
      .text(0, isBattle ? height / 2 - 18 : height / 2 - 29, shortName, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: isBattle ? '9px' : '11px',
        fontStyle: 'bold',
        color: '#f8fafc',
      })
      .setOrigin(0.5);

    this.add([
      this.frameBg,
      this.portraitImg,
      this.scrim,
      this.rarityBadge,
      this.rarityText,
      this.classBadgeBg,
      this.classIcon,
      this.nameText,
      this.highlightRing,
    ]);

    if (isBattle) {
      this.healthBar = new HealthBar(scene, 0, height / 2 - 7, width - 10);
      this.add(this.healthBar);
    } else {
      const statLine = `ATK ${this.hero.attack} · SPD ${this.hero.speed}`;
      this.statText = scene.add
        .text(0, height / 2 - 13, statLine, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '9px',
          color: '#cbd5e1',
        })
        .setOrigin(0.5);
      this.add(this.statText);

      if (locked) {
        this.lockOverlay = scene.add.graphics();
        this.lockOverlay.fillStyle(0x05070c, 0.65);
        this.lockOverlay.fillRoundedRect(-width / 2 + 2, -height / 2 + 2, width - 4, height - 4, 8);
        this.lockLabel = scene.add
          .text(0, -6, 'ТҮГЖЭЭТЭЙ', {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#94a3b8',
          })
          .setOrigin(0.5);
        this.add([this.lockOverlay, this.lockLabel]);
      }
    }

    this.drawFrame(rarity.hex, selected);
    this.setSize(width, height);

    if (onClick) {
      this.setInteractive({ useHandCursor: true });
      this.on('pointerup', () => onClick(this.hero, this));
    }

    if (isBattle) {
      this.refreshBattleState({});
    }

    scene.add.existing(this);
  }

  refreshPortraitTexture() {
    if (!this.scene || !this.scene.textures?.exists(this.hero.card_id)) return;
    if (this.portraitImg && this.portraitImg.texture?.key === this.hero.card_id) return;
    const replacement = createCroppedPortrait(
      this.scene,
      this.hero.card_id,
      0,
      this.imgY,
      this.imgW,
      this.imgH
    );
    const idx = this.getIndex(this.portraitImg);
    this.portraitImg.destroy();
    this.portraitImg = replacement;
    this.addAt(replacement, idx);
  }

  drawFrame(borderHex, isSelected = false) {
    const w = this.cardW;
    const h = this.cardH;
    this.frameBg.clear();
    this.frameBg.fillStyle(COLORS.bgCard, 1);
    this.frameBg.fillRoundedRect(-w / 2, -h / 2, w, h, 7);
    this.frameBg.lineStyle(isSelected ? 2.5 : 1.8, isSelected ? COLORS.goldBright : borderHex, 1);
    this.frameBg.strokeRoundedRect(-w / 2, -h / 2, w, h, 7);
  }

  moveToSlotPosition(targetX, targetY) {
    if (!this.scene || !this.hero) return;
    this.hero.homeX = targetX;
    this.hero.homeY = targetY;
    this.scene.tweens.add({
      targets: this,
      x: targetX,
      y: targetY,
      duration: 280,
      ease: 'Cubic.easeOut',
    });
  }

  refreshBattleState({
    isActiveTurn = false,
    isValidTarget = false,
    isSelectedTarget = false,
    isSwapSelected = false,
  } = {}) {
    if (this.mode !== 'battle') return;

    if (typeof this.hero.currentHp === 'number') {
      this.healthBar.updateFromHero(this.hero);
    }
    this.highlightRing.clear();

    if (this.hero.isAlive === false) {
      this.setAlpha(0.32);
      this.portraitImg.setTint(0x475569);
      return;
    }

    this.setAlpha(this.hero.isStealthed?.() ? 0.65 : 1);
    this.portraitImg.clearTint();

    const w = this.cardW;
    const h = this.cardH;

    if (this.hero.isCounterStance?.()) {
      this.highlightRing.lineStyle(2, 0x38bdf8, 0.9);
      this.highlightRing.strokeRoundedRect(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4, 8);
    }

    if (this.hero.canUseUltimate?.()) {
      this.highlightRing.lineStyle(2, 0xfef08a, 0.75);
      this.highlightRing.strokeRoundedRect(-w / 2 - 1, -h / 2 - 1, w + 2, h + 2, 8);
    }

    if (isActiveTurn) {
      this.highlightRing.lineStyle(3, COLORS.goldBright, 1);
      this.highlightRing.strokeRoundedRect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 9);
    }

    if (isSwapSelected) {
      this.highlightRing.lineStyle(3, 0x34d399, 1);
      this.highlightRing.strokeRoundedRect(-w / 2 - 4, -h / 2 - 4, w + 8, h + 8, 9);
      this.highlightRing.fillStyle(0x10b981, 0.16);
      this.highlightRing.fillRoundedRect(-w / 2, -h / 2, w, h, 7);
    } else if (isSelectedTarget) {
      this.highlightRing.lineStyle(3, 0xef4444, 1);
      this.highlightRing.strokeRoundedRect(-w / 2 - 3, -h / 2 - 3, w + 6, h + 6, 9);
      this.highlightRing.fillStyle(0xef4444, 0.16);
      this.highlightRing.fillRoundedRect(-w / 2, -h / 2, w, h, 7);
    } else if (isValidTarget) {
      this.highlightRing.lineStyle(2, 0xfbbf24, 0.85);
      this.highlightRing.strokeRoundedRect(-w / 2 - 2, -h / 2 - 2, w + 4, h + 4, 8);
    }
  }
}
