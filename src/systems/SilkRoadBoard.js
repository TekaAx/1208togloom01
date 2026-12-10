// Silk Road Expedition ("Торгоны Замын Аян") Push-Your-Luck Dice Board Engine
// Perimeter loop: 20 outer tiles (index 0..19) + 3 inner Caravan Shortcut tiles (index 20..22)

export const FIRST_STEPS_SAFE_ROLLS = 3;
export const ESCALATING_CONTINUE_COSTS = [15, 35, 75, 150, 300];

export const SILK_ROAD_MILESTONES = [
  {
    level: 2,
    label: 'Түв.2',
    title_mn: 'Аяны Эхлэл',
    gold: 400,
    gems: 80,
    forgeStones: 1,
    shardCardId: 'HC003', // Сүбээдэй Баатар
    shardCardName: 'Сүбээдэй Баатар',
    shardAmount: 5,
  },
  {
    level: 4,
    label: 'Түв.4',
    title_mn: 'Тал Нутгийн Сүлд',
    gold: 700,
    gems: 130,
    forgeStones: 2,
    shardCardId: 'HC002', // Модун Шаньюй
    shardCardName: 'Модун Шаньюй',
    shardAmount: 8,
  },
  {
    level: 6,
    label: 'Түв.6',
    title_mn: 'Торгоны Жин',
    gold: 1100,
    gems: 200,
    forgeStones: 3,
    shardCardId: 'HC011', // Юлий Цезарь
    shardCardName: 'Юлий Цезарь',
    shardAmount: 10,
  },
  {
    level: 8,
    label: 'Түв.8',
    title_mn: 'Их Гүрний Сан',
    gold: 1600,
    gems: 280,
    forgeStones: 4,
    shardCardId: 'HC001', // Чингис Хаан
    shardCardName: 'Чингис Хаан',
    shardAmount: 12,
  },
  {
    level: 10,
    label: 'Түв.10 👑',
    title_mn: 'Домогт Эзэн Хаан',
    gold: 2500,
    gems: 450,
    forgeStones: 6,
    shardCardId: 'HC001', // Чингис Хаан SS
    shardCardName: 'Чингис Хаан (SS)',
    shardAmount: 20,
  },
];

// 7 columns (0..6) x 5 rows (0..4) perimeter + 3 inner Caravan Shortcut tiles at row 2 (cols 2,3,4)
export const SILK_ROAD_TILES = [
  // Top row (left -> right): indices 0..6
  { id: 0, gridX: 0, gridY: 0, type: 'START', label: 'ЭХЛЭХ', icon: '🏁', sub: '+150 Алт', reward: { gold: 150 } },
  { id: 1, gridX: 1, gridY: 0, type: 'GOLD', label: 'Алт', icon: '🪙', sub: '+140', reward: { gold: 140 } },
  { id: 2, gridX: 2, gridY: 0, type: 'SHARD', label: 'Хэлтэрхий', icon: '★', sub: 'Сүбээдэй ×2', reward: { cardId: 'HC003', cardName: 'Сүбээдэй', shards: 2 } },
  { id: 3, gridX: 3, gridY: 0, type: 'SHIELD', label: 'Бамбай', icon: '🛡️', sub: 'Хамгаалалт', reward: {} },
  { id: 4, gridX: 4, gridY: 0, type: 'GEMS', label: 'Эрдэнэс', icon: '💎', sub: '+30', reward: { gems: 30 } },
  { id: 5, gridX: 5, gridY: 0, type: 'TRAP', label: 'ОТОЛТ', icon: '🚩', sub: 'Улаан хуудас', reward: {} },
  { id: 6, gridX: 6, gridY: 0, type: 'ARROW', label: 'Сум', icon: '➡️', sub: '+2 Алхам', reward: { extraSteps: 2 } },

  // Right column (top -> bottom): indices 7..9
  { id: 7, gridX: 6, gridY: 1, type: 'STONE', label: 'Чулуу', icon: '🪨', sub: '+1', reward: { forgeStones: 1 } },
  { id: 8, gridX: 6, gridY: 2, type: 'GOLD', label: 'Алт', icon: '🪙', sub: '+220', reward: { gold: 220 } },
  { id: 9, gridX: 6, gridY: 3, type: 'TRAP', label: 'ОТОЛТ', icon: '🚩', sub: 'Улаан хуудас', reward: {} },

  // Bottom row (right -> left): indices 10..16
  { id: 10, gridX: 6, gridY: 4, type: 'SHARD', label: 'Хэлтэрхий', icon: '★', sub: 'Чингис ×2', reward: { cardId: 'HC001', cardName: 'Чингис Хаан', shards: 2 } },
  { id: 11, gridX: 5, gridY: 4, type: 'MORALE', label: 'Хүнс', icon: '⚡', sub: '+8 Хүч', reward: { stamina: 8 } },
  { id: 12, gridX: 4, gridY: 4, type: 'SHORTCUT', label: 'Жин Зам', icon: '🐪', sub: 'Товчлол!', reward: { gems: 15 } },
  { id: 13, gridX: 3, gridY: 4, type: 'GOLD', label: 'Алт', icon: '🪙', sub: '+260', reward: { gold: 260 } },
  { id: 14, gridX: 2, gridY: 4, type: 'TRAP', label: 'ОТОЛТ', icon: '🚩', sub: 'Улаан хуудас', reward: {} },
  { id: 15, gridX: 1, gridY: 4, type: 'GEMS', label: 'Эрдэнэс', icon: '💎', sub: '+45', reward: { gems: 45 } },
  { id: 16, gridX: 0, gridY: 4, type: 'SHIELD', label: 'Бамбай', icon: '🛡️', sub: 'Хамгаалалт', reward: {} },

  // Left column (bottom -> top): indices 17..19
  { id: 17, gridX: 0, gridY: 3, type: 'TRAP', label: 'ОТОЛТ', icon: '🚩', sub: 'Улаан хуудас', reward: {} },
  { id: 18, gridX: 0, gridY: 2, type: 'SHARD', label: 'Хэлтэрхий', icon: '★', sub: 'Цезарь ×2', reward: { cardId: 'HC011', cardName: 'Цезарь', shards: 2 } },
  { id: 19, gridX: 0, gridY: 1, type: 'GOLD', label: 'Алт', icon: '🪙', sub: '+300', reward: { gold: 300 } },

  // Inner Caravan Shortcut tiles (Branch from 12 -> 20 -> 21 -> 22 -> rejoins 18)
  { id: 20, gridX: 4, gridY: 2, type: 'GEMS', label: 'Жин · 💎', icon: '💎', sub: '+65', isShortcut: true, reward: { gems: 65 } },
  { id: 21, gridX: 3, gridY: 2, type: 'SHARD', label: 'Жин · ★', icon: '👑', sub: 'Чингис ×3', isShortcut: true, reward: { cardId: 'HC001', cardName: 'Чингис Хаан', shards: 3 } },
  { id: 22, gridX: 2, gridY: 2, type: 'STONE', label: 'Жин · 🪨', icon: '🪨', sub: '+2 Чулуу', isShortcut: true, reward: { forgeStones: 2, gold: 250 } },
];

export const OUTER_LOOP_COUNT = 20;

export class SilkRoadSession {
  constructor({ level = 1, firstRunBonusShield = false } = {}) {
    this.tileIndex = 0;
    this.rollsCount = 0;
    this.trapHitsInRun = 0;
    this.lapsGained = 0;
    this.baseLevel = Math.max(1, level);
    this.shieldActive = Boolean(firstRunBonusShield);
    this.inShortcut = false;
    this.status = 'ACTIVE'; // 'ACTIVE' | 'TRAP_PENDING' | 'BUSTED' | 'CLAIMED'
    this.escrow = {
      gold: 0,
      gems: 0,
      forgeStones: 0,
      stamina: 0,
      shardsByHero: {}, // { cardId: { name, amount } }
    };
  }

  getNextContinueCost() {
    const idx = Math.min(ESCALATING_CONTINUE_COSTS.length - 1, this.trapHitsInRun);
    return ESCALATING_CONTINUE_COSTS[idx];
  }

  getEscrowSummaryCount() {
    const shardSum = Object.values(this.escrow.shardsByHero).reduce((s, v) => s + v.amount, 0);
    return (
      (this.escrow.gold > 0 ? 1 : 0) +
      (this.escrow.gems > 0 ? 1 : 0) +
      (this.escrow.forgeStones > 0 ? 1 : 0) +
      (this.escrow.stamina > 0 ? 1 : 0) +
      (shardSum > 0 ? 1 : 0)
    );
  }

  static getNextTileId(currentId, inShortcut) {
    if (inShortcut) {
      if (currentId === 20) return 21;
      if (currentId === 21) return 22;
      if (currentId === 22) return 18; // Rejoin perimeter near Start
      return 20;
    }
    return (currentId + 1) % OUTER_LOOP_COUNT;
  }

  // Computes step-by-step path and applies early-roll trap protection (first 3 rolls never land on TRAP)
  rollDice(forcedRoll = null) {
    if (this.status !== 'ACTIVE') {
      return { ok: false, error: 'Шоо хаях боломжгүй төлөв байна.' };
    }

    let roll = forcedRoll ? Math.max(1, Math.min(6, forcedRoll)) : Math.floor(Math.random() * 6) + 1;

    // Balance: First 3 rolls protect player from landing directly on TRAP unless forced explicitly
    if (forcedRoll === null && this.rollsCount < FIRST_STEPS_SAFE_ROLLS) {
      const candidateRolls = [1, 2, 3, 4, 5, 6].filter((r) => {
        const preview = this.previewEndTile(r);
        return preview.type !== 'TRAP';
      });
      const targetPreview = this.previewEndTile(roll);
      if (targetPreview.type === 'TRAP' && candidateRolls.length > 0) {
        roll = candidateRolls[Math.floor(Math.random() * candidateRolls.length)];
      }
    }

    this.rollsCount += 1;
    const path = [];
    let cur = this.tileIndex;
    let shortcutFlag = this.inShortcut;
    let passedStart = 0;

    for (let s = 0; s < roll; s += 1) {
      const nextId = SilkRoadSession.getNextTileId(cur, shortcutFlag);
      if (cur === 22 && nextId === 18) {
        shortcutFlag = false;
      }
      if (nextId === 0 && s < roll - 1) {
        passedStart += 1;
      }
      cur = nextId;
      path.push(cur);
    }

    // Check if Arrow tile adds +2 bonus steps automatically
    const landedTile = SILK_ROAD_TILES[cur];
    if (landedTile.type === 'ARROW') {
      for (let b = 0; b < (landedTile.reward.extraSteps || 2); b += 1) {
        const nextId = SilkRoadSession.getNextTileId(cur, shortcutFlag);
        if (nextId === 0 && b === 0) passedStart += 1;
        cur = nextId;
        path.push(cur);
      }
    }

    this.tileIndex = cur;
    this.inShortcut = shortcutFlag;

    const finalTile = SILK_ROAD_TILES[cur];
    if (finalTile.type === 'START') {
      passedStart += 1;
    }

    // Apply lap bonus for passing or landing on START
    let lapGold = 0;
    if (passedStart > 0) {
      this.lapsGained += passedStart;
      lapGold = passedStart * 150;
      this.escrow.gold += lapGold;
    }

    const outcome = this.resolveLandedTile(finalTile, passedStart, lapGold);
    return {
      ok: true,
      roll,
      path,
      finalTile,
      passedStart,
      lapGold,
      ...outcome,
    };
  }

  previewEndTile(steps) {
    let cur = this.tileIndex;
    let sc = this.inShortcut;
    for (let s = 0; s < steps; s += 1) {
      const nextId = SilkRoadSession.getNextTileId(cur, sc);
      if (cur === 22 && nextId === 18) sc = false;
      cur = nextId;
    }
    if (SILK_ROAD_TILES[cur]?.type === 'ARROW') {
      for (let b = 0; b < 2; b += 1) {
        cur = SilkRoadSession.getNextTileId(cur, sc);
      }
    }
    return SILK_ROAD_TILES[cur];
  }

  resolveLandedTile(tile, passedStart = 0, lapGold = 0) {
    const reward = tile.reward || {};
    let message = '';
    let outcomeType = 'REWARD'; // 'REWARD' | 'SHIELD_GAINED' | 'SHIELD_BLOCKED' | 'SHORTCUT' | 'TRAP_HIT'
    let continueCost = 0;

    if (tile.type === 'TRAP') {
      if (this.shieldActive) {
        this.shieldActive = false;
        outcomeType = 'SHIELD_BLOCKED';
        message = '🛡️ Бамбай таныг Отолтоос аварлаа!';
      } else {
        this.status = 'TRAP_PENDING';
        continueCost = this.getNextContinueCost();
        outcomeType = 'TRAP_HIT';
        message = '🚩 ОТОЛТОД ОРЛОО! Бүх шагналаа алдах эрсдэлтэй!';
      }
      return { outcomeType, message, continueCost };
    }

    if (tile.type === 'SHIELD') {
      const alreadyHad = this.shieldActive;
      this.shieldActive = true;
      outcomeType = 'SHIELD_GAINED';
      message = alreadyHad
        ? '🛡️ Бамбай аль хэдийн идэвхтэй байна (хамгийн ихдээ 1).'
        : '🛡️ Бамбай авлаа! Дараагийн улаан отолтоос хамгаална.';
      return { outcomeType, message, continueCost: 0 };
    }

    if (tile.type === 'SHORTCUT') {
      this.inShortcut = true;
      this.tileIndex = 20;
      const entryBonus = reward.gems || 15;
      this.escrow.gems += entryBonus;
      const firstShortcutReward = SILK_ROAD_TILES[20];
      const extraGems = firstShortcutReward.reward?.gems || 65;
      this.escrow.gems += extraGems;
      outcomeType = 'SHORTCUT';
      message = `🐪 Тэмээн Жингийн Товчлол! +${entryBonus + extraGems} 💎 Эрдэнэс!`;
      return { outcomeType, message, continueCost: 0 };
    }

    if (reward.gold && tile.type !== 'START') this.escrow.gold += reward.gold;
    if (reward.gems) this.escrow.gems += reward.gems;
    if (reward.forgeStones) this.escrow.forgeStones += reward.forgeStones;
    if (reward.stamina) this.escrow.stamina += reward.stamina;
    if (reward.cardId && reward.shards) {
      const prev = this.escrow.shardsByHero[reward.cardId] || {
        name: reward.cardName || reward.cardId,
        amount: 0,
      };
      prev.amount += reward.shards;
      this.escrow.shardsByHero[reward.cardId] = prev;
    }

    if (tile.type === 'START') {
      message = `🏁 Эхлэх тугийг давлаа! +${lapGold} Алт (+${passedStart} Тойрог)`;
    } else if (reward.cardId) {
      message = `★ ${reward.cardName} +${reward.shards} Хэлтэрхий нэмэгдлээ!`;
    } else if (reward.gems) {
      message = `💎 +${reward.gems} Эрдэнэс барьцаанд орлоо!`;
    } else if (reward.forgeStones) {
      message = `🪨 +${reward.forgeStones} Дархны чулуу${reward.gold ? ` · +${reward.gold} Алт` : ''}!`;
    } else if (reward.stamina) {
      message = `⚡ +${reward.stamina} Морины хүч барьцаанд орлоо!`;
    } else if (reward.gold) {
      message = `🪙 +${reward.gold} Алт барьцаанд орлоо!`;
    }

    if (passedStart > 0 && tile.type !== 'START') {
      message += ` (+${lapGold} Алт тойргийн шагнал!)`;
    }

    return { outcomeType, message, continueCost: 0 };
  }

  continueAfterTrap() {
    if (this.status !== 'TRAP_PENDING') {
      return { ok: false };
    }
    const cost = this.getNextContinueCost();
    this.trapHitsInRun += 1;
    this.status = 'ACTIVE';
    return { ok: true, paidGems: cost };
  }

  forfeitBust() {
    this.status = 'BUSTED';
    const lost = JSON.parse(JSON.stringify(this.escrow));
    this.escrow = { gold: 0, gems: 0, forgeStones: 0, stamina: 0, shardsByHero: {} };
    this.lapsGained = 0;
    return { lost };
  }

  getCommitPayload() {
    const flatShards = {};
    for (const [cardId, info] of Object.entries(this.escrow.shardsByHero)) {
      flatShards[cardId] = info.amount;
    }
    return {
      gold: this.escrow.gold,
      gems: this.escrow.gems,
      forgeStones: this.escrow.forgeStones,
      stamina: this.escrow.stamina,
      shardsByHero: flatShards,
      lapsGained: this.lapsGained,
    };
  }
}
