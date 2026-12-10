import Phaser from 'phaser';

export class HealthBar extends Phaser.GameObjects.Container {
  constructor(scene, x, y, width = 98) {
    super(scene, x, y);
    this.barWidth = width;

    this.bg = scene.add.graphics();
    this.hpFill = scene.add.graphics();
    this.shieldFill = scene.add.graphics();
    this.rageFill = scene.add.graphics();

    this.hpText = scene.add
      .text(0, -1, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#ffffff',
        stroke: '#000000',
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    this.statusText = scene.add
      .text(0, 12, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '8px',
        fontStyle: 'bold',
        color: '#fde047',
        stroke: '#000000',
        strokeThickness: 2,
      })
      .setOrigin(0.5);

    this.add([this.bg, this.hpFill, this.shieldFill, this.rageFill, this.hpText, this.statusText]);
    scene.add.existing(this);
  }

  updateFromHero(hero) {
    const w = this.barWidth;
    const hpH = 8;
    const rageH = 4;
    const halfW = w / 2;

    this.bg.clear();
    this.bg.fillStyle(0x05070c, 0.95);
    this.bg.fillRoundedRect(-halfW - 1, -5, w + 2, hpH + rageH + 4, 2);

    const hpPct = hero.isAlive ? Math.max(0, Math.min(1, hero.currentHp / hero.maxHp)) : 0;
    const hpColor = hpPct > 0.5 ? 0x10b981 : hpPct > 0.25 ? 0xf59e0b : 0xef4444;

    this.hpFill.clear();
    if (hpPct > 0) {
      this.hpFill.fillStyle(hpColor, 1);
      this.hpFill.fillRect(-halfW, -4, Math.max(2, Math.round(w * hpPct)), hpH);
    }

    this.shieldFill.clear();
    if (hero.isAlive && hero.shield > 0) {
      const shieldPct = Math.min(1, hero.shield / hero.maxHp);
      this.shieldFill.fillStyle(0x38bdf8, 0.9);
      this.shieldFill.fillRect(-halfW, -4, Math.max(2, Math.round(w * shieldPct)), 3);
    }

    const ragePct = hero.isAlive ? Math.max(0, Math.min(1, hero.rage / hero.maxRage)) : 0;
    this.rageFill.clear();
    if (ragePct > 0) {
      const rageColor = ragePct >= 1 ? 0xfef08a : 0xd97706;
      this.rageFill.fillStyle(rageColor, 1);
      this.rageFill.fillRect(-halfW, 5, Math.max(2, Math.round(w * ragePct)), rageH);
    }

    this.hpText.setText(hero.isAlive ? `${hero.currentHp}` : 'УНАСАН');

    if (hero.isAlive && hero.statusEffects.length > 0) {
      const map = {
        DEF_DOWN: 'DEF-',
        SPD_DOWN: 'SPD-',
        ATK_UP: 'ATK+',
        DEF_UP: 'DEF+',
        BLEED: 'ЦУС',
        STUN: 'STUN',
        STEALTH: 'НУУГД',
      };
      const labels = hero.statusEffects.slice(0, 2).map((fx) => map[fx.type] || fx.type);
      this.statusText.setText(labels.join(' '));
    } else {
      this.statusText.setText('');
    }
  }
}
