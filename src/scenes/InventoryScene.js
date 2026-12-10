import Phaser from 'phaser';
import equipmentData from '../data/equipment.json';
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

const SLOT_DEFS = [
  { key: 'weapon', label: 'Зэвсэг', icon: '⚔️' },
  { key: 'armor', label: 'Хуяг', icon: '🛡️' },
  { key: 'mount', label: 'Хөлөг', icon: '🐎' },
  { key: 'relic', label: 'Тамга', icon: '🏺' },
];

export class InventoryScene extends Phaser.Scene {
  constructor() {
    super({ key: 'InventoryScene' });
    this.selectedHeroId = 'HC001';
    this.selectedSlot = 'weapon';
    this.heroPage = 0;
  }

  init(data) {
    if (data?.cardId) {
      this.selectedHeroId = data.cardId;
    }
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.heroes = this.registry.get('heroesData') || [];
    this.heroMap = new Map(this.heroes.map((h) => [h.card_id, h]));
    this.equipMap = new Map(equipmentData.map((e) => [e.id, e]));

    const save = SaveManager.load();
    if (!save.ownedHeroes.includes(this.selectedHeroId)) {
      this.selectedHeroId = save.teamSlots[0] || save.ownedHeroes[0] || 'HC001';
    }

    // Header bar
    createPanel(this, 0, 0, GAME_WIDTH, 54, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    this.add
      .text(GAME_WIDTH / 2 - 4, 27, 'ЗЭВСЭГ БА ЭД ЗҮЙЛС', {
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

    createButton(
      this,
      GAME_WIDTH - 46,
      27,
      74,
      30,
      '2×3 Баг',
      () => {
        SoundFX.click();
        this.scene.start('TeamScene');
      },
      { fontSize: '10px', fillColor: 0x1e293b, borderColor: COLORS.goldDark }
    );

    // Currency line
    this.currencyTxt = this.add
      .text(GAME_WIDTH / 2, 68, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: '#fde68a',
      })
      .setOrigin(0.5);

    this.heroSelectorContainer = this.add.container(0, 0);
    this.heroInspectContainer = this.add.container(0, 0);
    this.slotsContainer = this.add.container(0, 0);
    this.inventoryContainer = this.add.container(0, 0);
    this.toastTxt = this.add
      .text(GAME_WIDTH / 2, GAME_HEIGHT - 16, '', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#34d399',
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.refreshAll();
  }

  showToast(msg, color = '#34d399') {
    this.toastTxt.setColor(color).setText(msg);
    this.tweens.killTweensOf(this.toastTxt);
    this.toastTxt.setAlpha(1);
    this.tweens.add({
      targets: this.toastTxt,
      alpha: 0,
      delay: 1500,
      duration: 350,
    });
  }

  refreshAll() {
    const save = SaveManager.load();
    this.currencyTxt.setText(
      `🪙 ${save.gold.toLocaleString()}  |  💎 ${save.gems.toLocaleString()}  |  🪨 Чулуу: ${save.forgeStones || 0}  |  📦 ${save.inventory.length}/${equipmentData.length}`
    );
    this.renderHeroSelector(save);
    this.renderSelectedHeroAndSlots(save);
    this.renderInventoryGrid(save);
  }

  renderHeroSelector(save) {
    this.heroSelectorContainer.removeAll(true);

    // Put active team slots first, then remaining owned heroes
    const orderedIds = [
      ...save.teamSlots.filter((id) => save.ownedHeroes.includes(id)),
      ...save.ownedHeroes.filter((id) => !save.teamSlots.includes(id)),
    ];
    const pageSize = 5;
    const totalPages = Math.max(1, Math.ceil(orderedIds.length / pageSize));
    if (this.heroPage >= totalPages) this.heroPage = 0;

    const slice = orderedIds.slice(this.heroPage * pageSize, (this.heroPage + 1) * pageSize);

    const prevBtn = createButton(
      this,
      24,
      114,
      30,
      54,
      '◀',
      () => {
        SoundFX.click();
        this.heroPage = (this.heroPage - 1 + totalPages) % totalPages;
        this.renderHeroSelector(SaveManager.load());
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder, radius: 6 }
    );
    const nextBtn = createButton(
      this,
      GAME_WIDTH - 24,
      114,
      30,
      54,
      '▶',
      () => {
        SoundFX.click();
        this.heroPage = (this.heroPage + 1) % totalPages;
        this.renderHeroSelector(SaveManager.load());
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder, radius: 6 }
    );
    this.heroSelectorContainer.add([prevBtn, nextBtn]);

    const portraits = [];
    slice.forEach((cardId, idx) => {
      const hero = this.heroMap.get(cardId);
      if (!hero) return;
      const x = 76 + idx * 74;
      const y = 114;
      const isSelected = cardId === this.selectedHeroId;
      const rarity = RARITY_STYLE[hero.rarity] || RARITY_STYLE.D;
      const prog = SaveManager.getHeroState(cardId, save);

      const box = createPanel(this, x - 31, y - 30, 62, 62, {
        fillColor: isSelected ? 0x1e293b : 0x0f1420,
        borderColor: isSelected ? COLORS.goldBright : rarity.hex,
        borderWidth: isSelected ? 2.5 : 1.2,
        radius: 7,
      });
      const img = createCroppedPortrait(this, cardId, x, y - 5, 54, 44);
      const lbl = this.add
        .text(x, y + 22, `Lv.${prog.level} ★${prog.stars}`, {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '8.5px',
          fontStyle: 'bold',
          color: isSelected ? '#fef08a' : '#cbd5e1',
        })
        .setOrigin(0.5);

      const zone = this.add
        .zone(x, y, 64, 64)
        .setInteractive({ useHandCursor: true })
        .on('pointerup', () => {
          SoundFX.click();
          this.selectedHeroId = cardId;
          this.refreshAll();
        });

      portraits.push({ cardId, img, x, y: y - 5 });
      this.heroSelectorContainer.add([box, img, lbl, zone]);
    });

    ensureHeroTextures(this, slice, this.heroes, () => {
      if (!this.scene.isActive() || !this.heroSelectorContainer?.scene) return;
      for (const p of portraits) {
        if (p.img?.scene && this.textures.exists(p.cardId) && p.img.texture?.key !== p.cardId) {
          const idx = this.heroSelectorContainer.getIndex(p.img);
          const rep = createCroppedPortrait(this, p.cardId, p.x, p.y, 54, 44);
          p.img.destroy();
          if (idx >= 0) this.heroSelectorContainer.addAt(rep, idx);
          p.img = rep;
        }
      }
    });
  }

  renderSelectedHeroAndSlots(save) {
    this.heroInspectContainer.removeAll(true);
    this.slotsContainer.removeAll(true);

    const hero = this.heroMap.get(this.selectedHeroId) || this.heroes[0];
    if (!hero) return;

    const rarity = RARITY_STYLE[hero.rarity] || RARITY_STYLE.D;
    const cls = CLASS_STYLE[hero.combat_class] || CLASS_STYLE.Swordsman;
    const bonuses = SaveManager.getHeroProgressionBonuses(hero, save);
    const goldCost = SaveManager.getLevelUpCost(bonuses.level);
    const shardCost = SaveManager.getStarUpgradeCost(bonuses.stars);

    const panel = createPanel(this, 16, 154, GAME_WIDTH - 32, 232, {
      fillColor: 0x111623,
      borderColor: COLORS.goldDark,
      radius: 10,
    });
    this.heroInspectContainer.add(panel);

    const portrait = createCroppedPortrait(this, hero.card_id, 68, 224, 78, 108);
    const pBorder = this.add.graphics();
    pBorder.lineStyle(2, rarity.hex, 1);
    pBorder.strokeRoundedRect(29, 170, 78, 108, 7);

    const clsBg = this.add.graphics();
    clsBg.fillStyle(0x090b10, 0.85);
    clsBg.fillCircle(96, 184, 12);
    const clsIcon = createClassIcon(this, hero.combat_class, 96, 184, 22);

    const title = this.add
      .text(118, 166, `${hero.name_mn}`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: COLORS.textGold,
        wordWrap: { width: 300 },
      })
      .setOrigin(0, 0);

    const sub = this.add
      .text(
        118,
        186,
        `${rarity.label} · ${cls.mn} · Lv.${bonuses.level}/${MAX_HERO_LEVEL} · ${'★'.repeat(bonuses.stars)}${'☆'.repeat(MAX_HERO_STARS - bonuses.stars)}`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          color: '#fde68a',
        }
      )
      .setOrigin(0, 0);

    const statTxt = this.add
      .text(
        118,
        206,
        `HP: ${bonuses.totalHp}   ATK: ${bonuses.totalAtk}   SPD: ${bonuses.totalSpd}\nDEF: +${Math.round(bonuses.gearDef * 100)}%   CRIT: +${Math.round(bonuses.gearCrit * 100)}%   Хэлтэрхий: ${bonuses.shards}`,
        {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10.5px',
          color: '#e2e8f0',
          lineSpacing: 5,
        }
      )
      .setOrigin(0, 0);

    const lvBtn = createButton(
      this,
      196,
      264,
      146,
      30,
      bonuses.level >= MAX_HERO_LEVEL ? 'Дээд Түвшин' : `⬆️ Lv+ (${goldCost} Алт)`,
      () => {
        const res = SaveManager.upgradeHeroLevel(hero.card_id);
        if (res.ok) {
          SoundFX.heal();
          this.showToast(`${hero.name_mn} Lv.${res.state.heroProgress[hero.card_id].level} боллоо!`);
          this.refreshAll();
        } else {
          SoundFX.click();
          this.showToast(res.error, '#f87171');
        }
      },
      {
        disabled: bonuses.level >= MAX_HERO_LEVEL || save.gold < goldCost,
        fillColor: 0x1e3a5f,
        borderColor: COLORS.azure,
        fontSize: '10px',
        radius: 6,
      }
    );

    const starBtn = createButton(
      this,
      350,
      264,
      142,
      30,
      bonuses.stars >= MAX_HERO_STARS
        ? 'Дээд 6★ Од'
        : `★ Од+ (${bonuses.shards}/${shardCost})`,
      () => {
        const res = SaveManager.ascendHeroStar(hero.card_id);
        if (res.ok) {
          SoundFX.ultimate();
          this.showToast(`${hero.name_mn} ${res.state.heroProgress[hero.card_id].stars}★ одонд ахилаа!`);
          this.refreshAll();
        } else {
          SoundFX.click();
          this.showToast(res.error, '#f87171');
        }
      },
      {
        disabled: bonuses.stars >= MAX_HERO_STARS || bonuses.shards < shardCost,
        fillColor: 0x7c2d12,
        borderColor: COLORS.goldBright,
        fontSize: '10px',
        radius: 6,
      }
    );

    this.heroInspectContainer.add([portrait, pBorder, clsBg, clsIcon, title, sub, statTxt, lvBtn, starBtn]);

    // 4 Equipment Slots inside the panel
    SLOT_DEFS.forEach((slotDef, idx) => {
      const sx = 28 + idx * 100;
      const sy = 294;
      const equippedId = bonuses.equip[slotDef.key];
      const item = equippedId ? this.equipMap.get(equippedId) : null;
      const isActiveSlot = this.selectedSlot === slotDef.key;
      const itemRarity = item ? RARITY_STYLE[item.rarity] || RARITY_STYLE.B : null;

      const sPanel = createPanel(this, sx, sy, 92, 80, {
        fillColor: isActiveSlot ? 0x1a2436 : 0x0b0f18,
        borderColor: isActiveSlot ? COLORS.goldBright : itemRarity ? itemRarity.hex : COLORS.ironBorder,
        borderWidth: isActiveSlot ? 2 : 1.2,
        radius: 8,
      });

      const header = this.add
        .text(sx + 46, sy + 14, `${slotDef.icon} ${slotDef.label}`, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '10px',
          fontStyle: 'bold',
          color: isActiveSlot ? '#fde68a' : '#94a3b8',
        })
        .setOrigin(0.5);

      const itemName = this.add
        .text(sx + 46, sy + 40, item ? `[${item.rarity}] ${item.name_mn}` : 'Хоосон', {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '9.5px',
          fontStyle: item ? 'bold' : 'normal',
          color: item ? itemRarity.text : '#475569',
          align: 'center',
          wordWrap: { width: 82 },
        })
        .setOrigin(0.5);

      const zone = this.add
        .zone(sx + 46, sy + 40, 92, 80)
        .setInteractive({ useHandCursor: true })
        .on('pointerup', () => {
          SoundFX.click();
          if (this.selectedSlot === slotDef.key && item) {
            // Second tap on active equipped slot unequips cleanly
            SaveManager.equipItem(hero.card_id, slotDef.key, null);
            this.showToast(`${item.name_mn} тайллаа`, '#94a3b8');
            this.refreshAll();
          } else {
            this.selectedSlot = slotDef.key;
            this.refreshAll();
          }
        });

      const hint = this.add
        .text(sx + 46, sy + 68, item ? 'Дахин дар=Тайлах' : 'Сонгох', {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '7.5px',
          color: '#64748b',
        })
        .setOrigin(0.5);

      this.slotsContainer.add([sPanel, header, itemName, hint, zone]);
    });
  }

  renderInventoryGrid(save) {
    this.inventoryContainer.removeAll(true);

    const activeSlotDef = SLOT_DEFS.find((s) => s.key === this.selectedSlot) || SLOT_DEFS[0];
    const sectionHeader = this.add
      .text(18, 398, `📦 АГУУЛАХ · ${activeSlotDef.icon} ${activeSlotDef.label} (Бүгд эзэмшсэн)`, {
        fontFamily: '"Cinzel", serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);
    this.inventoryContainer.add(sectionHeader);

    const ownedItems = save.inventory
      .map((id) => this.equipMap.get(id))
      .filter((item) => item && item.slot === this.selectedSlot);

    if (ownedItems.length === 0) {
      const empty = this.add
        .text(
          GAME_WIDTH / 2,
          500,
          `Энэ төрөлд одоогоор эд зүйл алга.\nАян дайн болон Боссоос шинэ зэвсэг, хуяг унагана уу!`,
          {
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: '12px',
            color: '#94a3b8',
            align: 'center',
            wordWrap: { width: 320 },
          }
        )
        .setOrigin(0.5);
      this.inventoryContainer.add(empty);
      return;
    }

    const hero = this.heroMap.get(this.selectedHeroId);
    const bonuses = hero ? SaveManager.getHeroProgressionBonuses(hero, save) : null;
    const currentlyEquippedHere = bonuses?.equip?.[this.selectedSlot];

    ownedItems.forEach((item, idx) => {
      const y = 424 + idx * 84;
      if (y > GAME_HEIGHT - 95) return;

      const rStyle = RARITY_STYLE[item.rarity] || RARITY_STYLE.B;
      const ownerId = SaveManager.findEquipmentOwner(item.id, save);
      const ownerHero = ownerId ? this.heroMap.get(ownerId) : null;
      const isEquippedOnSelected = currentlyEquippedHere === item.id;

      const box = createPanel(this, 16, y, GAME_WIDTH - 32, 74, {
        fillColor: isEquippedOnSelected ? 0x162436 : 0x0e131e,
        borderColor: isEquippedOnSelected ? COLORS.emerald : rStyle.hex,
        borderWidth: isEquippedOnSelected ? 2 : 1.2,
        radius: 8,
      });

      const title = this.add
        .text(30, y + 10, `[${item.rarity}] ${item.name_mn}`, {
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: rStyle.text,
        })
        .setOrigin(0, 0);

      const statParts = [];
      if (item.atk) statParts.push(`ATK +${item.atk}`);
      if (item.hp) statParts.push(`HP +${item.hp}`);
      if (item.spd) statParts.push(`SPD +${item.spd}`);
      if (item.def) statParts.push(`DEF +${Math.round(item.def * 100)}%`);
      if (item.crit) statParts.push(`CRIT +${Math.round(item.crit * 100)}%`);

      const statsLine = this.add
        .text(30, y + 32, statParts.join(' · '), {
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10px',
          color: '#e2e8f0',
        })
        .setOrigin(0, 0);

      const ownerLine = this.add
        .text(
          30,
          y + 50,
          isEquippedOnSelected
            ? '✓ Энэ баатар дээр зүүсэн'
            : ownerHero
            ? `Зүүсэн: ${ownerHero.name_mn}`
            : 'Чөлөөтэй',
          {
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: '10px',
            color: isEquippedOnSelected ? '#34d399' : ownerHero ? '#fbbf24' : '#94a3b8',
          }
        )
        .setOrigin(0, 0);

      const btn = createButton(
        this,
        GAME_WIDTH - 68,
        y + 37,
        84,
        34,
        isEquippedOnSelected ? 'Тайлах' : 'Зүүх',
        () => {
          SoundFX.click();
          if (isEquippedOnSelected) {
            SaveManager.equipItem(this.selectedHeroId, this.selectedSlot, null);
            this.showToast(`${item.name_mn} тайллаа`, '#94a3b8');
          } else {
            SaveManager.equipItem(this.selectedHeroId, this.selectedSlot, item.id);
            SoundFX.heal();
            this.showToast(`${hero?.name_mn || ''}: ${item.name_mn} зүүлээ!`);
          }
          this.refreshAll();
        },
        {
          fillColor: isEquippedOnSelected ? 0x334155 : 0x065f46,
          borderColor: isEquippedOnSelected ? COLORS.ironBorder : COLORS.emerald,
          fontSize: '11px',
          radius: 6,
        }
      );

      this.inventoryContainer.add([box, title, statsLine, ownerLine, btn]);
    });
  }
}
