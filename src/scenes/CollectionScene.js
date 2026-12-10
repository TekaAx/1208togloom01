import Phaser from 'phaser';
import { HeroCard } from '../ui/HeroCard.js';
import {
  CLASS_STYLE,
  COLORS,
  GAME_HEIGHT,
  GAME_WIDTH,
  RARITY_STYLE,
  createButton,
  createClassIcon,
  createCroppedPortrait,
  createPanel,
} from '../ui/Theme.js';
import { MAX_HERO_LEVEL, MAX_HERO_STARS, SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import { ensureHeroTextures } from '../utils/TextureLoader.js';

export class CollectionScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CollectionScene' });
    this.rarityFilter = 'ALL';
    this.ownedOnly = false;
    this.page = 0;
  }

  init(data) {
    this.inspectCardId = data?.inspectCardId || null;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.heroes = this.registry.get('heroesData') || [];
    this.skillsData = this.registry.get('skillsData') || {};

    createPanel(this, 0, 0, GAME_WIDTH, 54, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    this.add
      .text(GAME_WIDTH / 2 - 14, 27, `БААТРУУДЫН САН (${this.heroes.length})`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      44,
      27,
      68,
      32,
      '← Буцах',
      () => {
        SoundFX.click();
        this.scene.start('LobbyScene');
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder, textColor: '#e2e8f0' }
    );

    this.ownedToggleBtn = createButton(
      this,
      GAME_WIDTH - 48,
      27,
      78,
      30,
      this.ownedOnly ? '★ Минийх' : 'Бүгд/Миний',
      () => {
        SoundFX.click();
        this.ownedOnly = !this.ownedOnly;
        this.page = 0;
        this.ownedToggleBtn.setButtonState({
          newLabel: this.ownedOnly ? '★ Минийх' : 'Бүгд/Миний',
        });
        this.renderGrid();
      },
      { fontSize: '10px', fillColor: 0x1e293b, borderColor: COLORS.goldDark }
    );

    // Filter tabs
    const filters = ['ALL', 'SS', 'S', 'A', 'B', 'C', 'D'];
    this.filterBtns = {};
    filters.forEach((f, idx) => {
      const btn = createButton(
        this,
        42 + idx * 60,
        78,
        52,
        28,
        f === 'ALL' ? 'Бүгд' : f,
        () => {
          SoundFX.click();
          this.rarityFilter = f;
          this.page = 0;
          this.refreshFilterButtons();
          this.renderGrid();
        },
        { fontSize: '11px', radius: 6 }
      );
      this.filterBtns[f] = btn;
    });

    this.gridContainer = this.add.container(0, 0);
    this.detailOverlay = this.add.container(0, 0);
    this.detailOverlay.setDepth(50);

    this.pageText = this.add
      .text(GAME_WIDTH / 2, 746, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '12px',
        color: COLORS.textGold,
      })
      .setOrigin(0.5);

    createButton(
      this,
      80,
      746,
      96,
      36,
      '◀ Өмнөх',
      () => {
        SoundFX.click();
        if (this.page > 0) {
          this.page -= 1;
          this.renderGrid();
        }
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder }
    );

    createButton(
      this,
      GAME_WIDTH - 80,
      746,
      96,
      36,
      'Дараах ▶',
      () => {
        SoundFX.click();
        const filtered = this.getFilteredHeroes();
        const maxPage = Math.max(0, Math.ceil(filtered.length / 9) - 1);
        if (this.page < maxPage) {
          this.page += 1;
          this.renderGrid();
        }
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder }
    );

    this.refreshFilterButtons();
    this.renderGrid();

    if (this.inspectCardId) {
      const save = SaveManager.load();
      const match = this.heroes.find((h) => h.card_id === this.inspectCardId);
      if (match) {
        this.openHeroDetails(match, save.ownedHeroes.includes(match.card_id));
      }
    }
  }

  refreshFilterButtons() {
    Object.entries(this.filterBtns).forEach(([key, btn]) => {
      btn.setScale(key === this.rarityFilter ? 1.08 : 1);
      btn.setAlpha(key === this.rarityFilter ? 1 : 0.65);
    });
  }

  getFilteredHeroes() {
    const save = SaveManager.load();
    return this.heroes.filter((h) => {
      if (this.rarityFilter !== 'ALL' && h.rarity !== this.rarityFilter) return false;
      if (this.ownedOnly && !save.ownedHeroes.includes(h.card_id)) return false;
      return true;
    });
  }

  renderGrid() {
    this.gridContainer.removeAll(true);
    const save = SaveManager.load();
    const list = this.getFilteredHeroes();
    const pageSize = 9;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (this.page >= totalPages) this.page = 0;

    const slice = list.slice(this.page * pageSize, (this.page + 1) * pageSize);
    const colXs = [84, 225, 366];
    const rowYs = [202, 404, 606];
    const cards = [];

    slice.forEach((hero, i) => {
      const r = Math.floor(i / 3);
      const c = i % 3;
      const isOwned = save.ownedHeroes.includes(hero.card_id);
      const card = new HeroCard(this, colXs[c], rowYs[r], hero, {
        mode: 'roster',
        width: 124,
        height: 184,
        locked: !isOwned,
        onClick: () => {
          SoundFX.click();
          this.openHeroDetails(hero, isOwned);
        },
      });
      if (isOwned) {
        const st = SaveManager.getHeroState(hero.card_id, save);
        const lvBadge = this.add
          .text(-56, -70, `Lv.${st.level} ★${st.stars}`, {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '8.5px',
            fontStyle: 'bold',
            backgroundColor: '#090b10',
            color: '#fde68a',
            padding: { x: 3, y: 1 },
          })
          .setOrigin(0, 0.5);
        card.add(lvBadge);
      }
      cards.push(card);
      this.gridContainer.add(card);
    });

    this.pageText.setText(`${this.page + 1} / ${totalPages} (${list.length} баатар)`);

    // Stream missing hero portraits on demand for this page
    ensureHeroTextures(
      this,
      slice.map((h) => h.card_id),
      this.heroes,
      () => {
        for (const card of cards) {
          if (card.scene) card.refreshPortraitTexture();
        }
      }
    );
  }

  openHeroDetails(hero, isOwned = true) {
    this.detailOverlay.removeAll(true);

    const backdrop = this.add.graphics();
    backdrop.fillStyle(0x05070c, 0.92);
    backdrop.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    backdrop.setInteractive(
      new Phaser.Geom.Rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT),
      Phaser.Geom.Rectangle.Contains
    );

    const panel = createPanel(this, 16, 48, GAME_WIDTH - 32, GAME_HEIGHT - 96, {
      fillColor: 0x111521,
      borderColor: COLORS.gold,
      borderWidth: 2,
      radius: 12,
    });

    const rarity = RARITY_STYLE[hero.rarity] || RARITY_STYLE.D;
    const cls = CLASS_STYLE[hero.combat_class] || CLASS_STYLE.Swordsman;
    const clsSpec = this.skillsData?.combat_classes?.[hero.combat_class];

    const portraitHolder = this.add.container(98, 154);
    portraitHolder.add(createCroppedPortrait(this, hero.card_id, 0, 0, 128, 178));

    const detailClassLogoBg = this.add.graphics();
    detailClassLogoBg.fillStyle(0x090b10, 0.85);
    detailClassLogoBg.fillCircle(144, 83, 15);
    const detailClassLogo = createClassIcon(this, hero.combat_class, 144, 83, 28);

    const pBorder = this.add.graphics();
    pBorder.lineStyle(2, rarity.hex, 1);
    pBorder.strokeRoundedRect(34, 65, 128, 178, 8);

    const title = this.add
      .text(178, 70, hero.name_mn, {
        fontFamily: '"Cinzel", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: COLORS.textGold,
        wordWrap: { width: 230 },
      })
      .setOrigin(0, 0);

    const sub = this.add
      .text(178, 96, `${hero.name_en} · ${rarity.label} · ${cls.mn}`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: rarity.text,
      })
      .setOrigin(0, 0);

    const save = SaveManager.load();
    const bonuses = SaveManager.getHeroProgressionBonuses(hero, save);
    const starDisplay = '★'.repeat(bonuses.stars) + '☆'.repeat(MAX_HERO_STARS - bonuses.stars);

    const faction = this.add
      .text(178, 114, `Бүлэг: ${hero.faction} ${isOwned ? `· Lv.${bonuses.level}` : '· Түгжээтэй'}`, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        color: isOwned ? '#34d399' : '#94a3b8',
        wordWrap: { width: 235 },
      })
      .setOrigin(0, 0);

    const stats = this.add
      .text(
        178,
        136,
        `ОД: ${starDisplay} (Хэлтэрхий: ${bonuses.shards})\n` +
          `HP: ${bonuses.totalHp}   ATK: ${bonuses.totalAtk}   SPD: ${bonuses.totalSpd}`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#f8fafc',
          lineSpacing: 5,
        }
      )
      .setOrigin(0, 0);

    const counterInfo = clsSpec
      ? `Давуу: ${(clsSpec.counters || []).join(', ') || 'Бүх анги'}\nСул: ${(clsSpec.weak_to || []).join(', ') || 'Байхгүй'}`
      : '';
    const counterTxt = this.add
      .text(178, 186, counterInfo, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '10px',
        color: '#94a3b8',
        wordWrap: { width: 230 },
      })
      .setOrigin(0, 0);

    const bioHeader = this.add
      .text(34, 252, 'ТҮҮХЭН НАМТАР', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);

    const bioText = this.add
      .text(34, 268, hero.biography, {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11.5px',
        color: '#e2e8f0',
        wordWrap: { width: GAME_WIDTH - 68 },
        lineSpacing: 3,
      })
      .setOrigin(0, 0);

    const skillBox = createPanel(this, 32, 344, GAME_WIDTH - 64, 214, {
      fillColor: 0x0b0f18,
      borderColor: COLORS.ironBorder,
      radius: 8,
    });

    const skillsText = this.add
      .text(
        46,
        356,
        `⚔️ Энгийн Довтолгоо: ${hero.basic_attack_name}\n\n` +
          `🔥 Ultimate (${hero.ultimate_skill}):\n${hero.ultimate_description}\n\n` +
          `🛡️ Пассив: ${hero.passive_name}\n${hero.passive_description}`,
        {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '11.5px',
          color: '#f1f5f9',
          wordWrap: { width: GAME_WIDTH - 92 },
          lineSpacing: 4,
        }
      )
      .setOrigin(0, 0);

    this.detailOverlay.add([
      backdrop,
      panel,
      portraitHolder,
      pBorder,
      detailClassLogoBg,
      detailClassLogo,
      title,
      sub,
      faction,
      stats,
      counterTxt,
      bioHeader,
      bioText,
      skillBox,
      skillsText,
    ]);

    ensureHeroTextures(this, [hero.card_id], this.heroes, () => {
      if (portraitHolder.scene && portraitHolder.list.length > 0 && this.textures.exists(hero.card_id)) {
        portraitHolder.removeAll(true);
        portraitHolder.add(createCroppedPortrait(this, hero.card_id, 0, 0, 128, 178));
      }
    });

    if (isOwned) {
      const goldCost = SaveManager.getLevelUpCost(bonuses.level);
      const shardCost = SaveManager.getStarUpgradeCost(bonuses.stars);

      const lvBtn = createButton(
        this,
        104,
        610,
        136,
        38,
        bonuses.level >= MAX_HERO_LEVEL ? 'Дээд Lv' : `⬆️ Lv+ (${goldCost} Алт)`,
        () => {
          const res = SaveManager.upgradeHeroLevel(hero.card_id);
          if (res.ok) {
            SoundFX.heal();
            this.renderGrid();
            this.openHeroDetails(hero, true);
          } else {
            SoundFX.click();
          }
        },
        {
          disabled: bonuses.level >= MAX_HERO_LEVEL || save.gold < goldCost,
          fillColor: 0x1e3a5f,
          borderColor: COLORS.azure,
          fontSize: '10px',
          radius: 7,
        }
      );

      const starBtn = createButton(
        this,
        248,
        610,
        136,
        38,
        bonuses.stars >= MAX_HERO_STARS ? 'Дээд 6★' : `★ Од+ (${bonuses.shards}/${shardCost})`,
        () => {
          const res = SaveManager.ascendHeroStar(hero.card_id);
          if (res.ok) {
            SoundFX.ultimate();
            this.renderGrid();
            this.openHeroDetails(hero, true);
          } else {
            SoundFX.click();
          }
        },
        {
          disabled: bonuses.stars >= MAX_HERO_STARS || bonuses.shards < shardCost,
          fillColor: 0x7c2d12,
          borderColor: COLORS.goldBright,
          fontSize: '10px',
          radius: 7,
        }
      );

      const gearBtn = createButton(
        this,
        366,
        610,
        88,
        38,
        '⚔️ Зэвсэг',
        () => {
          SoundFX.click();
          this.scene.start('InventoryScene', { cardId: hero.card_id });
        },
        {
          fillColor: 0x065f46,
          borderColor: COLORS.emerald,
          fontSize: '10.5px',
          radius: 7,
        }
      );

      this.detailOverlay.add([lvBtn, starBtn, gearBtn]);
    } else {
      const unlockCost = SaveManager.getShardUnlockCost(hero.rarity);
      const canUnlockShards = bonuses.shards >= unlockCost;
      const shardUnlockBtn = createButton(
        this,
        132,
        610,
        186,
        40,
        `★ Хэлтэрхий (${bonuses.shards}/${unlockCost})`,
        () => {
          const res = SaveManager.unlockHeroWithShards(hero);
          if (res.ok) {
            SoundFX.ultimate();
            this.renderGrid();
            this.openHeroDetails(hero, true);
          } else {
            SoundFX.click();
          }
        },
        {
          disabled: !canUnlockShards,
          fillColor: 0x064e3b,
          borderColor: COLORS.emerald,
          textColor: '#6ee7b7',
          fontSize: '10.5px',
          radius: 8,
        }
      );

      const gachaBtn = createButton(
        this,
        326,
        610,
        172,
        40,
        '✨ ДУУДЛАГА (GACHA)',
        () => {
          SoundFX.click();
          this.scene.start('SummonScene');
        },
        {
          fillColor: 0x7c2d12,
          borderColor: COLORS.goldBright,
          textColor: '#fef08a',
          fontSize: '10.5px',
          radius: 8,
        }
      );
      this.detailOverlay.add([shardUnlockBtn, gachaBtn]);
    }

    const voiceBtn = createButton(
      this,
      142,
      686,
      188,
      42,
      '🔊 Дуу Сонсох',
      () => SoundFX.playHeroUltimateVoice(hero),
      { fillColor: 0x1e293b, fontSize: '13px' }
    );
    this.detailOverlay.add(voiceBtn);

    const closeBtn = createButton(
      this,
      328,
      686,
      140,
      42,
      'Хаах',
      () => {
        SoundFX.click();
        this.detailOverlay.removeAll(true);
      },
      { fillColor: 0x7c2d12, borderColor: COLORS.goldBright, fontSize: '13px' }
    );
    this.detailOverlay.add(closeBtn);
  }
}
