import Phaser from 'phaser';
import { HeroCard } from '../ui/HeroCard.js';
import { CLASS_STYLE, COLORS, GAME_WIDTH, createButton, createPanel } from '../ui/Theme.js';
import { SaveManager } from '../utils/SaveManager.js';
import { SoundFX } from '../utils/SoundFX.js';
import { ensureHeroTextures } from '../utils/TextureLoader.js';

export class TeamScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TeamScene' });
    this.selectedSlotIndex = 0;
    this.rosterPage = 0;
  }

  create() {
    this.cameras.main.setBackgroundColor('#090b10');
    this.heroes = this.registry.get('heroesData') || [];
    this.heroMap = new Map(this.heroes.map((h) => [h.card_id, h]));

    // Header
    createPanel(this, 0, 0, GAME_WIDTH, 54, {
      fillColor: 0x0e121b,
      borderColor: COLORS.goldDark,
      radius: 0,
    });

    this.add
      .text(GAME_WIDTH / 2, 27, 'БАГ БҮРДҮҮЛЭХ (2×3 ЖАГСААЛ)', {
        fontFamily: '"Cinzel", serif',
        fontSize: '15px',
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
      GAME_WIDTH - 52,
      27,
      82,
      32,
      'Авто Өрөх',
      () => {
        SoundFX.click();
        this.autoAssembleBestTeam();
      },
      { fontSize: '11px', fillColor: 0x1e293b }
    );

    this.slotContainers = [];
    this.rosterContainer = this.add.container(0, 0);

    this.powerText = this.add
      .text(GAME_WIDTH / 2, 70, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#34d399',
      })
      .setOrigin(0.5);

    this.hintText = this.add
      .text(GAME_WIDTH / 2, 88, 'Эхлээд дээрх 6 нүднээс нэгийг сонгоод доороос баатраа дарж тавь.', {
        fontFamily: '"Plus Jakarta Sans", sans-serif',
        fontSize: '11px',
        color: COLORS.textMuted,
      })
      .setOrigin(0.5);

    this.add
      .text(18, 104, 'УРД ЭГНЭЭ (Танк · Илдчин · Морьт)', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);

    this.add
      .text(18, 240, 'АРЫН ЭГНЭЭ (Харваач · Стратегич · Эмч)', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        color: '#38bdf8',
      })
      .setOrigin(0, 0);

    this.pageText = this.add
      .text(GAME_WIDTH / 2, 706, '', {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: COLORS.textMuted,
      })
      .setOrigin(0.5);

    createButton(
      this,
      78,
      706,
      90,
      32,
      '◀ Өмнөх',
      () => {
        SoundFX.click();
        if (this.rosterPage > 0) {
          this.rosterPage -= 1;
          this.renderRoster();
        }
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder }
    );

    createButton(
      this,
      GAME_WIDTH - 78,
      706,
      90,
      32,
      'Дараах ▶',
      () => {
        SoundFX.click();
        const save = SaveManager.load();
        const maxPage = Math.max(0, Math.ceil(save.ownedHeroes.length / 6) - 1);
        if (this.rosterPage < maxPage) {
          this.rosterPage += 1;
          this.renderRoster();
        }
      },
      { fontSize: '11px', borderColor: COLORS.ironBorder }
    );

    createButton(
      this,
      GAME_WIDTH / 2,
      760,
      GAME_WIDTH - 36,
      46,
      '⚔️ ЭНЭ БАГААР ТУЛААНД ОРОХ',
      () => {
        SoundFX.click();
        const save = SaveManager.load();
        this.scene.start('BattleScene', { stageId: save.selectedStage || 1 });
      },
      {
        fillColor: 0x7c2d12,
        hoverColor: 0x9a3412,
        borderColor: COLORS.goldBright,
        textColor: '#fef08a',
        fontSize: '14px',
        fontFamily: '"Cinzel", serif',
      }
    );

    this.renderFormation();
    this.renderRoster();
  }

  autoAssembleBestTeam() {
    const save = SaveManager.load();
    const owned = save.ownedHeroes
      .map((id) => this.heroMap.get(id))
      .filter(Boolean);

    const frontline = owned
      .filter((h) => ['Tank', 'Spearman', 'Swordsman', 'Cavalry'].includes(h.combat_class))
      .sort((a, b) => b.hp + b.attack * 3 - (a.hp + a.attack * 3));
    const backline = owned
      .filter((h) => ['Archer', 'Strategist', 'Healer', 'Support', 'Assassin'].includes(h.combat_class))
      .sort((a, b) => b.attack * 3 + b.speed * 4 - (a.attack * 3 + a.speed * 4));

    const chosen = new Array(6).fill(null);
    const usedIds = new Set();

    for (let i = 0; i < 3; i += 1) {
      if (frontline[i]) {
        chosen[i] = frontline[i].card_id;
        usedIds.add(frontline[i].card_id);
      }
    }
    for (let i = 0; i < 3; i += 1) {
      if (backline[i]) {
        chosen[3 + i] = backline[i].card_id;
        usedIds.add(backline[i].card_id);
      }
    }

    const leftovers = owned.filter((h) => !usedIds.has(h.card_id));
    for (let i = 0; i < 6; i += 1) {
      if (!chosen[i] && leftovers.length > 0) {
        chosen[i] = leftovers.shift().card_id;
      }
    }

    SaveManager.update((d) => {
      d.teamSlots = chosen;
      return d;
    });
    this.renderFormation();
    this.renderRoster();
  }

  renderFormation() {
    for (const c of this.slotContainers) {
      c.destroy();
    }
    this.slotContainers = [];

    const save = SaveManager.load();
    const colXs = [84, 225, 366];
    const rowYs = [174, 310];

    const slotCards = [];
    for (let idx = 0; idx < 6; idx += 1) {
      const row = idx < 3 ? 0 : 1;
      const col = idx % 3;
      const x = colXs[col];
      const y = rowYs[row];
      const hero = this.heroMap.get(save.teamSlots[idx]);

      const isSelected = this.selectedSlotIndex === idx;
      if (hero) {
        const card = new HeroCard(this, x, y, hero, {
          mode: 'battle',
          width: 120,
          height: 112,
          selected: isSelected,
          onClick: () => {
            SoundFX.click();
            this.selectedSlotIndex = idx;
            this.renderFormation();
          },
        });
        card.healthBar.setVisible(false);
        const cls = CLASS_STYLE[hero.combat_class] || CLASS_STYLE.Swordsman;
        const posLabel = this.add
          .text(0, 44, `${idx + 1}-р нүд · ${cls.mn}`, {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '9px',
            color: isSelected ? '#fef08a' : '#94a3b8',
          })
          .setOrigin(0.5);
        card.add(posLabel);
        this.slotContainers.push(card);
        slotCards.push(card);
      }
    }

    const totalPower = SaveManager.computeTeamPower(this.heroes, save.teamSlots);
    this.powerText.setText(`БАГИЙН НИЙТ ХҮЧ: ${totalPower.toLocaleString()} PWR`);

    ensureHeroTextures(this, save.teamSlots, this.heroes, () => {
      for (const card of slotCards) {
        if (card.scene) card.refreshPortraitTexture();
      }
    });
  }

  renderRoster() {
    this.rosterContainer.removeAll(true);
    const save = SaveManager.load();
    const ownedHeroes = save.ownedHeroes
      .map((id) => this.heroMap.get(id))
      .filter(Boolean);

    const pageSize = 6;
    const totalPages = Math.max(1, Math.ceil(ownedHeroes.length / pageSize));
    if (this.rosterPage >= totalPages) this.rosterPage = 0;

    const slice = ownedHeroes.slice(this.rosterPage * pageSize, (this.rosterPage + 1) * pageSize);
    const colXs = [84, 225, 366];
    const rowYs = [466, 616];

    const header = this.add
      .text(18, 376, `МИНИЙ ЦУГЛУУЛГА (${ownedHeroes.length} / ${this.heroes.length})`, {
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        color: COLORS.textGold,
      })
      .setOrigin(0, 0);
    this.rosterContainer.add(header);

    const rosterCards = [];
    slice.forEach((hero, i) => {
      const r = i < 3 ? 0 : 1;
      const c = i % 3;
      const inTeamIdx = save.teamSlots.indexOf(hero.card_id);
      const card = new HeroCard(this, colXs[c], rowYs[r], hero, {
        mode: 'roster',
        width: 122,
        height: 140,
        selected: inTeamIdx !== -1,
        onClick: () => {
          SoundFX.click();
          SaveManager.setTeamSlot(this.selectedSlotIndex, hero.card_id);
          this.selectedSlotIndex = (this.selectedSlotIndex + 1) % 6;
          this.renderFormation();
          this.renderRoster();
        },
      });
      if (inTeamIdx !== -1) {
        const badge = this.add
          .text(0, -56, `БАГТ #${inTeamIdx + 1}`, {
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '9px',
            fontStyle: 'bold',
            backgroundColor: '#d4a84b',
            color: '#090b10',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5);
        card.add(badge);
      }
      rosterCards.push(card);
      this.rosterContainer.add(card);
    });

    this.pageText.setText(`Хуудас ${this.rosterPage + 1} / ${totalPages}`);

    ensureHeroTextures(
      this,
      slice.map((h) => h.card_id),
      this.heroes,
      () => {
        for (const card of rosterCards) {
          if (card.scene) card.refreshPortraitTexture();
        }
      }
    );
  }
}
