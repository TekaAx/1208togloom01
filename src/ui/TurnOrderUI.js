import Phaser from 'phaser';
import { COLORS, GAME_WIDTH, createCroppedPortrait } from './Theme.js';

export class TurnOrderUI extends Phaser.GameObjects.Container {
  constructor(scene, x = 0, y = 0) {
    super(scene, x, y);

    this.bg = scene.add.graphics();
    this.bg.fillStyle(0x0b0e15, 0.92);
    this.bg.fillRect(0, 0, GAME_WIDTH, 46);
    this.bg.lineStyle(1, COLORS.goldDark, 0.8);
    this.bg.lineBetween(0, 46, GAME_WIDTH, 46);

    this.roundText = scene.add
      .text(10, 23, 'ҮЕ 1', {
        fontFamily: '"Cinzel", serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0.5);

    this.slotsContainer = scene.add.container(68, 20);
    this.add([this.bg, this.roundText, this.slotsContainer]);
    scene.add.existing(this);
  }

  updateOrder(roundNumber, queue = []) {
    if (!this.scene || !this.roundText?.scene || !this.slotsContainer?.scene) return;
    this.roundText.setText(`ҮЕ ${roundNumber}`);
    this.slotsContainer.removeAll(true);

    const maxItems = Math.min(7, queue.length);
    for (let i = 0; i < maxItems; i += 1) {
      const hero = queue[i];
      const itemX = i * 48 + 18;
      const isCurrent = i === 0;
      const size = isCurrent ? 36 : 30;
      const borderHex = isCurrent
        ? COLORS.goldBright
        : hero.team === 'player'
        ? COLORS.azure
        : COLORS.crimson;

      const slot = this.scene.add.container(itemX, 0);
      const img = createCroppedPortrait(this.scene, hero.card_id, 0, 0, size - 4, size - 4);

      const frame = this.scene.add.graphics();
      frame.lineStyle(isCurrent ? 2.5 : 1.6, borderHex, 1);
      frame.strokeRoundedRect(-size / 2, -size / 2, size, size, 6);

      const spdTag = this.scene.add
        .text(0, size / 2 + 5, `${hero.getEffectiveSpeed()}`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8px',
          color: isCurrent ? '#fde047' : '#94a3b8',
        })
        .setOrigin(0.5);

      slot.add([img, frame, spdTag]);
      this.slotsContainer.add(slot);
    }
  }
}
