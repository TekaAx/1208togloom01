import Phaser from 'phaser';
import heroesData from '../data/heroes.json';
import enemiesData from '../data/enemies.json';
import skillsData from '../data/skills.json';
import { CLASS_STYLE, COLORS, GAME_HEIGHT, GAME_WIDTH } from '../ui/Theme.js';
import { SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.registry.set('heroesData', heroesData);
    this.registry.set('enemiesData', enemiesData);
    this.registry.set('skillsData', skillsData);

    const cx = GAME_WIDTH / 2;

    // Full-screen Boot & Title Artwork (00_Boot__Title)
    if (this.textures.exists('boot_title_bg')) {
      this.add
        .image(cx, GAME_HEIGHT / 2, 'boot_title_bg')
        .setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    }

    // Subtle top crest scrim for game title clarity
    const topScrim = this.add.graphics();
    topScrim.fillGradientStyle(0x05070c, 0x05070c, 0x05070c, 0x05070c, 0.78, 0.78, 0, 0);
    topScrim.fillRect(0, 0, GAME_WIDTH, 110);

    this.add
      .text(cx, 30, 'HISTORICAL CONQUERORS', {
        fontFamily: '"Cinzel", serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#fde68a',
        stroke: '#090b10',
        strokeThickness: 4,
      })
      .setOrigin(0.5);

    this.add
      .text(cx, 52, `ТҮҮХЭН БАЙЛДАН ДАГУУЛАГЧИД · ${heroesData.length} БААТАР`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: '#e2e8f0',
        stroke: '#090b10',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    // Loading progress bar cleanly positioned just above the artwork's START GAME plaque (y ≈ 702)
    const barW = 290;
    const barH = 12;
    const barY = 618;

    const statusPill = this.add.graphics();
    statusPill.fillStyle(0x090b10, 0.82);
    statusPill.fillRoundedRect(cx - 155, barY - 26, 310, 46, 8);
    statusPill.lineStyle(1, COLORS.goldDark, 0.7);
    statusPill.strokeRoundedRect(cx - 155, barY - 26, 310, 46, 8);

    this.statusLabel = this.add
      .text(cx, barY - 13, `Өгөгдөл уншиж байна (${heroesData.length} баатар)... 0%`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        color: '#f8fafc',
      })
      .setOrigin(0.5);

    const box = this.add.graphics();
    box.fillStyle(0x131722, 1);
    box.fillRoundedRect(cx - barW / 2, barY, barW, barH, 5);
    box.lineStyle(1.5, COLORS.goldDark, 1);
    box.strokeRoundedRect(cx - barW / 2, barY, barW, barH, 5);

    const fill = this.add.graphics();

    // Dimmer over the START GAME plaque while loading
    this.startDimmer = this.add.graphics();
    this.startDimmer.fillStyle(0x05070c, 0.55);
    this.startDimmer.fillRoundedRect(cx - 148, 666, 296, 74, 18);

    this.load.on('progress', (value) => {
      const pct = Math.round(value * 100);
      fill.clear();
      fill.fillStyle(COLORS.goldBright, 1);
      fill.fillRoundedRect(cx - barW / 2 + 2, barY + 2, Math.max(6, (barW - 4) * value), barH - 4, 4);
      this.statusLabel.setText(`Өгөгдөл уншиж байна (${heroesData.length} баатар)... ${pct}%`);
    });

    // Load Main Lobby template background
    this.load.image('lobby_main_bg', '/assets/aistudio/Gemini_Generated_Image_ysdnxoysdnxoysdn_2a438ee3.jfif');

    // Load all 9 Combat Class emblem logos
    for (const cls of Object.values(CLASS_STYLE)) {
      if (cls.iconKey && cls.iconUrl) {
        this.load.image(cls.iconKey, cls.iconUrl);
      }
    }

    // Load all 12 Campaign Stage backgrounds
    for (const stage of enemiesData) {
      if (stage.background) {
        this.load.image(`stage_bg_${stage.stage_id}`, stage.background);
      }
    }

    // Preload active player team + starter heroes + Stage 1 enemies (~18 portraits)
    // Remaining portraits across all 272 heroes stream smoothly on-demand via TextureLoader.
    const save = SaveManager.load();
    const priorityIds = new Set([
      ...(save.teamSlots || []),
      ...(save.ownedHeroes || []).slice(0, 14),
      ...((enemiesData[0]?.enemy_slots || []).map((e) => e.card_id)),
    ]);

    const heroMap = new Map(heroesData.map((h) => [h.card_id, h]));
    for (const cardId of priorityIds) {
      const hero = heroMap.get(cardId);
      if (hero?.portrait) {
        this.load.image(hero.card_id, hero.portrait);
      }
    }
  }

  create() {
    const cx = GAME_WIDTH / 2;

    if (this.startDimmer) {
      this.startDimmer.destroy();
      this.startDimmer = null;
    }

    this.statusLabel.setText(`✓ ${heroesData.length} баатрын сан бэлэн! Тоглох дээр дарна уу`);
    this.statusLabel.setColor('#fde047');

    // Subtle pulsing gold aura around the artwork's START GAME plaque (x: 225, y: 702)
    const aura = this.add.graphics();
    aura.lineStyle(2.5, COLORS.goldBright, 0.9);
    aura.strokeRoundedRect(cx - 146, 667, 292, 70, 18);

    this.tweens.add({
      targets: aura,
      alpha: { from: 0.35, to: 1 },
      duration: 900,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    let launched = false;
    const enterLobby = () => {
      if (launched) return;
      launched = true;
      SoundFX.click();
      this.cameras.main.fadeOut(220, 9, 11, 16);
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('LobbyScene');
      });
    };

    const hitZone = this.add
      .zone(cx, 702, 310, 82)
      .setInteractive({ useHandCursor: true });

    hitZone.on('pointerover', () => {
      aura.setScale(1.015);
    });
    hitZone.on('pointerout', () => {
      aura.setScale(1);
    });
    hitZone.on('pointerup', enterLobby);

    // Also allow pressing Enter or Space to start
    this.input.keyboard?.once('keydown-SPACE', enterLobby);
    this.input.keyboard?.once('keydown-ENTER', enterLobby);
  }
}
