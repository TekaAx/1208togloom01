import Phaser from 'phaser';
import { SaveManager } from '../utils/SaveManager.js';
import { COLORS, GAME_HEIGHT, GAME_WIDTH } from '../ui/Theme.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    this.cameras.main.setBackgroundColor('#090b10');
    // Load Boot/Title background immediately so PreloadScene renders it during data loading
    this.load.image('boot_title_bg', '/assets/aistudio/00_Boot__Title_f9945f9a.jfif');
  }

  create() {
    // Initialize persistent player data early
    SaveManager.load();

    // Procedural fallback portrait texture (Zero-Broken-Image safeguard)
    if (!this.textures.exists('card_fallback')) {
      const g = this.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0x141923, 1);
      g.fillRect(0, 0, 128, 128);
      g.lineStyle(3, COLORS.gold, 0.8);
      g.strokeRect(4, 4, 120, 120);
      g.lineStyle(2, COLORS.goldDark, 0.5);
      g.strokeCircle(64, 54, 24);
      g.fillStyle(COLORS.gold, 0.25);
      g.fillCircle(64, 54, 16);
      g.generateTexture('card_fallback', 128, 128);
      g.destroy();
    }

    if (!this.textures.exists('boot_title_bg')) {
      this.add
        .text(GAME_WIDTH / 2, GAME_HEIGHT / 2, 'HISTORICAL CONQUERORS', {
          fontFamily: '"Cinzel", serif',
          fontSize: '20px',
          fontStyle: 'bold',
          color: COLORS.textGold,
        })
        .setOrigin(0.5);
    }

    this.scene.start('PreloadScene');
  }
}
