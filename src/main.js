import Phaser from 'phaser';
import { phaserConfig } from './config.js';

function bootGame() {
  try {
    const container = document.getElementById('game-container');
    if (!container) {
      throw new Error('#game-container олдсонгүй.');
    }
    const game = new Phaser.Game(phaserConfig);
    window.__HC_GAME__ = game;
  } catch (err) {
    console.error('Historical Conquerors эхлүүлэхэд алдаа гарлаа:', err);
    const fallback = document.getElementById('error-banner');
    if (fallback) {
      fallback.hidden = false;
      fallback.textContent = `Тоглоом эхлүүлэхэд алдаа гарлаа: ${err.message}`;
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootGame);
} else {
  bootGame();
}
