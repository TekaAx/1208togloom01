import Phaser from 'phaser';
import { getHeroIntroQuote } from '../data/heroQuotes.js';
import { COLORS, GAME_WIDTH, createCroppedPortrait } from '../ui/Theme.js';

export class BattleVFX {
  constructor(scene) {
    this.scene = scene;
    this.initTextures();
  }

  initTextures() {
    const tex = this.scene.textures;
    if (!tex.exists('vfx_spark')) {
      const g = this.scene.make.graphics({ x: 0, y: 0, add: false });
      g.fillStyle(0xffffff, 0.25);
      g.fillCircle(16, 16, 15);
      g.fillStyle(0xffffff, 0.65);
      g.fillCircle(16, 16, 9);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(16, 16, 4);
      g.generateTexture('vfx_spark', 32, 32);
      g.destroy();
    }
    if (!tex.exists('vfx_ring')) {
      const g = this.scene.make.graphics({ x: 0, y: 0, add: false });
      g.lineStyle(4, 0xffffff, 1);
      g.strokeCircle(32, 32, 26);
      g.generateTexture('vfx_ring', 64, 64);
      g.destroy();
    }
  }

  spawnImpactBurst(x, y, colorHex, count = 10, maxDist = 42) {
    const ring = this.scene.add.image(x, y, 'vfx_ring').setDepth(64).setTint(colorHex).setScale(0.35).setAlpha(0.95);
    this.scene.tweens.add({
      targets: ring,
      scale: 1.45,
      alpha: 0,
      duration: 280,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = maxDist * (0.55 + Math.random() * 0.55);
      const p = this.scene.add
        .image(x, y, 'vfx_spark')
        .setDepth(65)
        .setTint(colorHex)
        .setScale(0.35 + Math.random() * 0.45);
      this.scene.tweens.add({
        targets: p,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        scale: 0.05,
        alpha: 0,
        duration: 240 + Math.random() * 140,
        ease: 'Quad.easeOut',
        onComplete: () => p.destroy(),
      });
    }
  }

  flashCardHit(card, tintHex = 0xff4444) {
    if (!card || !card.portraitImg) return;
    card.portraitImg.setTint(tintHex);
    this.scene.time.delayedCall(110, () => {
      if (card.scene && card.portraitImg && card.hero?.isAlive) {
        card.portraitImg.clearTint();
      }
    });
  }

  playSlashArc(x, y, colorHex = 0xfef08a, angleDeg = -35, scale = 1.0) {
    const g = this.scene.add.graphics({ x, y }).setDepth(66);
    g.lineStyle(5 * scale, colorHex, 1);
    g.beginPath();
    g.arc(0, 0, 34 * scale, Phaser.Math.DegToRad(-120), Phaser.Math.DegToRad(40), false);
    g.strokePath();
    g.lineStyle(2.5 * scale, 0xffffff, 1);
    g.beginPath();
    g.arc(0, 0, 31 * scale, Phaser.Math.DegToRad(-110), Phaser.Math.DegToRad(30), false);
    g.strokePath();

    g.setRotation(Phaser.Math.DegToRad(angleDeg));
    g.setScale(0.5);
    this.scene.tweens.add({
      targets: g,
      scale: 1.25 * scale,
      alpha: 0,
      rotation: Phaser.Math.DegToRad(angleDeg + 45),
      duration: 230,
      ease: 'Cubic.easeOut',
      onComplete: () => g.destroy(),
    });
  }

  launchProjectile(fromX, fromY, toX, toY, colorHex, style = 'ARROW', duration = 200, onHit) {
    const proj = this.scene.add.container(fromX, fromY).setDepth(66);
    const angle = Math.atan2(toY - fromY, toX - fromX);
    proj.setRotation(angle);

    const g = this.scene.add.graphics();
    if (style === 'ARROW') {
      g.lineStyle(3, colorHex, 1);
      g.lineBetween(-16, 0, 14, 0);
      g.fillStyle(0xffffff, 1);
      g.fillTriangle(18, 0, 10, -4, 10, 4);
    } else if (style === 'BOLT' || style === 'FIRE') {
      g.fillStyle(colorHex, 0.45);
      g.fillEllipse(-4, 0, 34, 14);
      g.fillStyle(0xffffff, 0.95);
      g.fillCircle(8, 0, 6);
    } else {
      g.lineStyle(5, colorHex, 1);
      g.lineBetween(-20, 0, 18, 0);
      g.fillStyle(0xffffff, 1);
      g.fillTriangle(22, 0, 10, -5, 10, 5);
    }
    proj.add(g);

    const trailEvent = this.scene.time.addEvent({
      delay: 28,
      repeat: Math.max(1, Math.floor(duration / 30)),
      callback: () => {
        if (!proj.scene) return;
        const p = this.scene.add.image(proj.x, proj.y, 'vfx_spark').setDepth(63).setTint(colorHex).setScale(0.45).setAlpha(0.75);
        this.scene.tweens.add({
          targets: p,
          scale: 0.05,
          alpha: 0,
          duration: 180,
          onComplete: () => p.destroy(),
        });
      },
    });

    this.scene.tweens.add({
      targets: proj,
      x: toX,
      y: toY,
      duration,
      ease: 'Quad.easeIn',
      onComplete: () => {
        trailEvent.remove(false);
        proj.destroy();
        this.spawnImpactBurst(toX, toY, colorHex, 10, 38);
        if (typeof onHit === 'function') onHit();
      },
    });
  }

  playBasicAttackVFX(attacker, target, actorCard, onImpact) {
    const fx = attacker.homeX;
    const fy = attacker.homeY;
    const tx = target.homeX;
    const ty = target.homeY;
    const cls = attacker.combat_class;

    if (cls === 'Archer') {
      if (actorCard) {
        this.scene.tweens.add({ targets: actorCard, scale: 1.08, duration: 90, yoyo: true });
      }
      this.launchProjectile(fx, fy, tx, ty, 0x4ade80, 'ARROW', 180, onImpact);
      return;
    }

    if (cls === 'Strategist') {
      if (actorCard) {
        this.scene.tweens.add({ targets: actorCard, scale: 1.08, duration: 90, yoyo: true });
      }
      this.launchProjectile(fx, fy, tx, ty, 0xc084fc, 'BOLT', 200, onImpact);
      return;
    }

    if (cls === 'Healer' || cls === 'Support') {
      if (actorCard) {
        this.scene.tweens.add({ targets: actorCard, scale: 1.08, duration: 90, yoyo: true });
      }
      const clr = cls === 'Healer' ? 0x34d399 : 0xfb923c;
      this.launchProjectile(fx, fy, tx, ty, clr, 'FIRE', 200, onImpact);
      return;
    }

    if (cls === 'Assassin') {
      const dashX = tx + (tx > GAME_WIDTH / 2 ? -22 : 22);
      const dashY = ty + (attacker.team === 'player' ? 28 : -28);
      if (actorCard) {
        this.scene.tweens.add({
          targets: actorCard,
          x: dashX,
          y: dashY,
          alpha: 0.75,
          duration: 110,
          ease: 'Cubic.easeOut',
          onComplete: () => {
            this.playSlashArc(tx, ty, 0xf43f5e, -40, 1.0);
            this.playSlashArc(tx, ty, 0xffffff, 45, 0.9);
            this.spawnImpactBurst(tx, ty, 0xf43f5e, 10, 36);
            if (typeof onImpact === 'function') onImpact();
            this.scene.tweens.add({
              targets: actorCard,
              x: fx,
              y: fy,
              alpha: 1,
              duration: 140,
            });
          },
        });
      } else if (typeof onImpact === 'function') {
        onImpact();
      }
      return;
    }

    // Melee rush: Swordsman, Spearman, Cavalry, Tank
    const clr =
      cls === 'Cavalry'
        ? 0xfacc15
        : cls === 'Spearman'
        ? 0xfb923c
        : cls === 'Tank'
        ? 0x38bdf8
        : 0xf87171;
    const midX = fx + (tx - fx) * 0.58;
    const midY = fy + (ty - fy) * 0.58;
    if (actorCard) {
      this.scene.tweens.add({
        targets: actorCard,
        x: midX,
        y: midY,
        scale: 1.1,
        duration: 120,
        ease: 'Quad.easeOut',
        onComplete: () => {
          if (cls === 'Swordsman') {
            this.playSlashArc(tx, ty, clr, -30, 1.05);
            this.playSlashArc(tx, ty, 0xffffff, 50, 0.9);
          } else if (cls === 'Spearman') {
            this.launchProjectile(midX, midY, tx, ty, clr, 'SPEAR', 80, null);
          } else {
            this.spawnImpactBurst(tx, ty, clr, 11, 44);
          }
          if (cls !== 'Spearman') this.spawnImpactBurst(tx, ty, clr, 10, 40);
          if (typeof onImpact === 'function') onImpact();
          this.scene.tweens.add({
            targets: actorCard,
            x: fx,
            y: fy,
            scale: 1.0,
            duration: 140,
            ease: 'Quad.easeIn',
          });
        },
      });
    } else if (typeof onImpact === 'function') {
      onImpact();
    }
  }

  playComboChainVFX(attacker, partner, target, partnerCard, comboName) {
    if (!this.scene || !attacker || !partner || !target) return;

    // Glowing golden synergy link between attacker and partner
    const link = this.scene.add.graphics().setDepth(67);
    link.lineStyle(3.5, 0xfef08a, 0.95);
    link.lineBetween(attacker.homeX, attacker.homeY, partner.homeX, partner.homeY);
    link.lineStyle(1.5, 0xffffff, 1);
    link.lineBetween(attacker.homeX, attacker.homeY, partner.homeX, partner.homeY);

    const midX = (attacker.homeX + partner.homeX) / 2;
    const midY = (attacker.homeY + partner.homeY) / 2 - 18;
    const badge = this.scene.add
      .text(midX, midY, comboName || '⚡ ХАМТАРСАН КОМБО!', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fef08a',
        backgroundColor: '#7c2d12',
        padding: { x: 6, y: 2 },
        stroke: '#000000',
        strokeThickness: 2,
      })
      .setOrigin(0.5)
      .setDepth(85);

    this.scene.tweens.add({
      targets: [link, badge],
      alpha: 0,
      delay: 320,
      duration: 280,
      onComplete: () => {
        if (link.scene) link.destroy();
        if (badge.scene) badge.destroy();
      },
    });

    if (partnerCard && partnerCard.scene) {
      const fx = partner.homeX;
      const fy = partner.homeY;
      const mx = fx + (target.homeX - fx) * 0.52;
      const my = fy + (target.homeY - fy) * 0.52;
      this.scene.tweens.add({
        targets: partnerCard,
        x: mx,
        y: my,
        scale: 1.12,
        duration: 105,
        ease: 'Quad.easeOut',
        onComplete: () => {
          this.playSlashArc(target.homeX, target.homeY, 0xfef08a, -25, 1.15);
          this.spawnImpactBurst(target.homeX, target.homeY, 0xfbbf24, 12, 46);
          if (partnerCard.scene) {
            this.scene.tweens.add({
              targets: partnerCard,
              x: fx,
              y: fy,
              scale: 1,
              duration: 130,
              ease: 'Quad.easeIn',
            });
          }
        },
      });
    } else {
      this.playSlashArc(target.homeX, target.homeY, 0xfef08a, -25, 1.15);
      this.spawnImpactBurst(target.homeX, target.homeY, 0xfbbf24, 10, 42);
    }
  }

  playCounterAttackVFX(defender, attacker, defenderCard) {
    if (!this.scene || !defender || !attacker) return;
    this.spawnImpactBurst(defender.homeX, defender.homeY, 0x38bdf8, 8, 32);
    if (defenderCard && defenderCard.scene) {
      const fx = defender.homeX;
      const fy = defender.homeY;
      const mx = fx + (attacker.homeX - fx) * 0.42;
      const my = fy + (attacker.homeY - fy) * 0.42;
      this.scene.tweens.add({
        targets: defenderCard,
        x: mx,
        y: my,
        scale: 1.1,
        duration: 95,
        ease: 'Quad.easeOut',
        onComplete: () => {
          this.playSlashArc(attacker.homeX, attacker.homeY, 0x38bdf8, 40, 1.05);
          this.spawnImpactBurst(attacker.homeX, attacker.homeY, 0x38bdf8, 10, 38);
          if (defenderCard.scene) {
            this.scene.tweens.add({
              targets: defenderCard,
              x: fx,
              y: fy,
              scale: 1,
              duration: 120,
              ease: 'Quad.easeIn',
            });
          }
        },
      });
    }
  }

  playBannerSweepVFX(title, subtitle = '', accentHex = 0xfbbf24) {
    if (!this.scene) return;
    const container = this.scene.add.container(0, 320).setDepth(88);
    const bar = this.scene.add.graphics();
    bar.fillStyle(0x070a12, 0.9);
    bar.fillRect(0, -34, GAME_WIDTH, 68);
    bar.lineStyle(2.5, accentHex, 1);
    bar.lineBetween(0, -34, GAME_WIDTH, -34);
    bar.lineBetween(0, 34, GAME_WIDTH, 34);

    const t1 = this.scene.add
      .text(GAME_WIDTH / 2, subtitle ? -9 : 0, title, {
        fontFamily: '"Cinzel", serif',
        fontSize: '19px',
        fontStyle: 'bold',
        color: '#fef08a',
        stroke: '#000000',
        strokeThickness: 4,
      })
      .setOrigin(0.5);

    container.add([bar, t1]);
    if (subtitle) {
      const t2 = this.scene.add
        .text(GAME_WIDTH / 2, 15, subtitle, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#e2e8f0',
        })
        .setOrigin(0.5);
      container.add(t2);
    }

    container.setScale(0.82, 0.2);
    this.scene.tweens.add({
      targets: container,
      scaleX: 1,
      scaleY: 1,
      duration: 160,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.scene.tweens.add({
          targets: container,
          alpha: 0,
          delay: 520,
          duration: 200,
          onComplete: () => {
            if (container.scene) container.destroy();
          },
        });
      },
    });
  }

  getUltimateThemeColor(attacker, skill) {
    const cls = attacker.combat_class;
    if (skill?.target_type === 'ALL_ALLIES' || skill?.target_type === 'LOWEST_HP_ALLY') {
      return cls === 'Healer' ? 0x34d399 : 0x38bdf8;
    }
    const map = {
      Cavalry: 0xf59e0b,
      Swordsman: 0xef4444,
      Spearman: 0xf97316,
      Archer: 0x22c55e,
      Strategist: 0xa855f7,
      Assassin: 0xf43f5e,
      Tank: 0x38bdf8,
      Support: 0xf97316,
      Healer: 0x14b8a6,
    };
    return map[cls] || COLORS.goldBright;
  }

  playUltimateCutIn(attacker, skill, themeHex, onDone) {
    const cutin = this.scene.add.container(0, 0).setDepth(75);
    const dim = this.scene.add.graphics();
    dim.fillStyle(0x03040a, 0.78);
    dim.fillRect(0, 0, GAME_WIDTH, 800);
    // Class-colored battlefield stage aura
    dim.fillStyle(themeHex, 0.14);
    dim.fillCircle(GAME_WIDTH / 2, 330, 230);

    const bandY = 330;
    const band = this.scene.add.graphics();
    band.fillStyle(0x090d16, 0.97);
    band.fillRect(0, bandY - 62, GAME_WIDTH, 124);
    band.lineStyle(3, themeHex, 1);
    band.lineBetween(0, bandY - 62, GAME_WIDTH, bandY - 62);
    band.lineBetween(0, bandY + 62, GAME_WIDTH, bandY + 62);

    // Diagonal speed lines
    for (let i = 0; i < 6; i += 1) {
      band.lineStyle(1.5, themeHex, 0.35);
      band.lineBetween(80 + i * 70, bandY - 58, 125 + i * 70, bandY + 58);
    }

    const portrait = createCroppedPortrait(this.scene, attacker.card_id, -60, bandY, 92, 110);
    const title = this.scene.add
      .text(GAME_WIDTH + 120, bandY - 30, `${attacker.name_mn.toUpperCase()}`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fef08a',
        stroke: '#000000',
        strokeThickness: 4,
      })
      .setOrigin(0, 0.5);

    const sub = this.scene.add
      .text(GAME_WIDTH + 120, bandY - 3, `🔥 ${skill?.name_mn || attacker.ultimate_skill_id}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '13.5px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0, 0.5);

    const quote = getHeroIntroQuote(attacker);
    const voiceLine = this.scene.add
      .text(GAME_WIDTH + 120, bandY + 26, `“${quote}”`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        fontStyle: 'italic',
        color: '#fde68a',
        wordWrap: { width: GAME_WIDTH - 142 },
      })
      .setOrigin(0, 0.5);

    cutin.add([dim, band, portrait, title, sub, voiceLine]);

    this.scene.tweens.add({
      targets: portrait,
      x: 68,
      duration: 140,
      ease: 'Back.easeOut',
    });
    this.scene.tweens.add({
      targets: [title, sub, voiceLine],
      x: 126,
      duration: 150,
      ease: 'Cubic.easeOut',
    });

    this.scene.time.delayedCall(500, () => {
      this.scene.tweens.add({
        targets: cutin,
        alpha: 0,
        duration: 170,
        onComplete: () => {
          if (cutin.scene) cutin.destroy();
          if (typeof onDone === 'function') onDone();
        },
      });
    });
  }

  playUltimateSkillVFX(attacker, targets, skill, actorCard, onImpact) {
    const themeHex = this.getUltimateThemeColor(attacker, skill);
    const cls = attacker.combat_class;
    const isAllySkill = ['ALL_ALLIES', 'LOWEST_HP_ALLY'].includes(skill?.target_type);

    this.playUltimateCutIn(attacker, skill, themeHex, () => {
      if (actorCard) {
        this.scene.tweens.add({ targets: actorCard, scale: 1.18, duration: 130, yoyo: true });
      }

      if (isAllySkill) {
        // Celestial Healing / Aegis Shield Pillar on each ally
        for (const ally of targets) {
          const beam = this.scene.add.graphics().setDepth(66);
          beam.fillStyle(themeHex, 0.35);
          beam.fillRect(ally.homeX - 24, ally.homeY - 120, 48, 160);
          this.scene.tweens.add({
            targets: beam,
            alpha: 0,
            duration: 380,
            onComplete: () => beam.destroy(),
          });
          this.spawnImpactBurst(ally.homeX, ally.homeY, themeHex, 12, 48);
        }
        this.scene.time.delayedCall(150, () => onImpact?.());
        return;
      }

      if (cls === 'Archer') {
        // Sky-Darkening Arrow Rain across targets
        const count = Math.max(8, targets.length * 4);
        for (let i = 0; i < count; i += 1) {
          const tgt = targets[i % targets.length];
          const jx = tgt.homeX + (Math.random() - 0.5) * 34;
          const jy = tgt.homeY + (Math.random() - 0.5) * 26;
          this.scene.time.delayedCall(i * 25, () => {
            this.launchProjectile(jx - 60, jy - 170, jx, jy, 0x4ade80, 'ARROW', 150, null);
          });
        }
        this.scene.time.delayedCall(220, () => onImpact?.());
        return;
      }

      if (cls === 'Strategist') {
        // Jagged Lightning Tempest striking every target
        for (const tgt of targets) {
          const bolt = this.scene.add.graphics().setDepth(68);
          bolt.lineStyle(4, 0xe9d5ff, 1);
          bolt.beginPath();
          bolt.moveTo(tgt.homeX + (Math.random() - 0.5) * 28, 30);
          bolt.lineTo(tgt.homeX - 14, tgt.homeY * 0.45);
          bolt.lineTo(tgt.homeX + 12, tgt.homeY * 0.72);
          bolt.lineTo(tgt.homeX, tgt.homeY);
          bolt.strokePath();
          this.scene.tweens.add({
            targets: bolt,
            alpha: 0,
            duration: 280,
            onComplete: () => bolt.destroy(),
          });
          this.spawnImpactBurst(tgt.homeX, tgt.homeY, 0xc084fc, 14, 52);
        }
        this.scene.cameras.main.flash(110, 168, 85, 247, false);
        this.scene.time.delayedCall(120, () => onImpact?.());
        return;
      }

      if (cls === 'Swordsman' || cls === 'Assassin') {
        // Multi-Slash Flurry / Crimson Guillotine
        for (const tgt of targets) {
          const angles = [-45, 45, 0, -25];
          angles.forEach((deg, idx) => {
            this.scene.time.delayedCall(idx * 45, () => {
              this.playSlashArc(tgt.homeX, tgt.homeY, idx % 2 === 0 ? themeHex : 0xffffff, deg, 1.35);
            });
          });
          this.spawnImpactBurst(tgt.homeX, tgt.homeY, themeHex, 14, 54);
        }
        this.scene.time.delayedCall(190, () => onImpact?.());
        return;
      }

      // Cavalry Flame Stampede / Cannon Fireball / Spear Piercing Wave
      const avgY = targets.reduce((acc, t) => acc + t.homeY, 0) / Math.max(1, targets.length);
      const wave = this.scene.add.graphics().setDepth(66);
      wave.fillStyle(themeHex, 0.38);
      wave.fillEllipse(GAME_WIDTH / 2, attacker.homeY, 260, 44);
      this.scene.tweens.add({
        targets: wave,
        y: avgY - attacker.homeY,
        scaleX: 1.45,
        alpha: 0,
        duration: 240,
        ease: 'Cubic.easeIn',
        onComplete: () => wave.destroy(),
      });

      targets.forEach((tgt, idx) => {
        this.scene.time.delayedCall(idx * 35, () => {
          this.launchProjectile(attacker.homeX, attacker.homeY, tgt.homeX, tgt.homeY, themeHex, 'FIRE', 190, null);
        });
      });

      this.scene.time.delayedCall(220, () => {
        for (const tgt of targets) {
          this.spawnImpactBurst(tgt.homeX, tgt.homeY, themeHex, 14, 56);
        }
        onImpact?.();
      });
    });
  }

  spawnNumberPopup(x, y, text, opts = {}) {
    const {
      color = '#ffffff',
      fontSize = '15px',
      isBig = false,
      subLabel = null,
    } = opts;

    const jitterX = (Math.random() - 0.5) * 14;
    const container = this.scene.add.container(x + jitterX, y).setDepth(82);

    const mainTxt = this.scene.add
      .text(0, 0, text, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: isBig ? '20px' : fontSize,
        fontStyle: 'bold',
        color,
        stroke: '#000000',
        strokeThickness: isBig ? 5 : 4,
      })
      .setOrigin(0.5);
    container.add(mainTxt);

    if (subLabel) {
      const subTxt = this.scene.add
        .text(0, -16, subLabel, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9.5px',
          fontStyle: 'bold',
          color: '#fef08a',
          stroke: '#000000',
          strokeThickness: 3,
        })
        .setOrigin(0.5);
      container.add(subTxt);
    }

    container.setScale(0.4);
    this.scene.tweens.add({
      targets: container,
      scale: isBig ? 1.35 : 1.15,
      y: y - 14,
      duration: 130,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.scene.tweens.add({
          targets: container,
          scale: 1.0,
          y: y - 42,
          alpha: 0,
          delay: 260,
          duration: 380,
          ease: 'Cubic.easeOut',
          onComplete: () => container.destroy(),
        });
      },
    });
  }
}
