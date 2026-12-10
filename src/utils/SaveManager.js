import equipmentData from '../data/equipment.json';

const STORAGE_KEY = 'hc_phaser_save_v2';

export const DEFAULT_STARTER_HEROES = [
  'HC001', // Чингис Хаан (SS Cavalry)
  'HC003', // Сүбээдэй Баатар (S Strategist)
  'HC006', // Боорчи (A Tank)
  'HC005', // Зэв Ноён (A Archer)
  'HC007', // Бөртэ Үжин (A Healer)
  'HC008', // Мандухай Хатан (A Archer)
  'HC014', // Леонид Хаан (A Spearman)
  'HC018', // Ромын Центурион (B Tank)
  'HC010', // Монгол Хөнгөн Харваач (C Archer)
  'HC020', // Галл Туршуул (D Assassin)
  'HC036', // Миямото Мусаси (A Swordsman)
  'HC040', // Ашигару Явган Цэрэг (D Spearman)
];

export const DEFAULT_TEAM_SLOTS = [
  'HC006', // Урд зүүн: Боорчи (Tank)
  'HC014', // Урд төв: Леонид (Spearman)
  'HC001', // Урд баруун: Чингис Хаан (Cavalry)
  'HC005', // Арын зүүн: Зэв (Archer)
  'HC003', // Арын төв: Сүбээдэй (Strategist)
  'HC007', // Арын баруун: Бөртэ (Healer)
];

export const STAR_SHARD_COSTS = [0, 20, 40, 60, 90, 120]; // Index = current stars (1..5)
export const MAX_HERO_LEVEL = 50;
export const MAX_HERO_STARS = 6;

const STARTER_INVENTORY = [
  'eq_wpn_steppe_bow',
  'eq_wpn_damascus_blade',
  'eq_arm_leather',
  'eq_arm_lamellar',
  'eq_mnt_steppe',
  'eq_rel_horn',
];

function createDefaultSave() {
  return {
    version: 2,
    playerName: 'Их Хүлэг Баатар',
    playerLevel: 12,
    gold: 2250,
    gems: 1200,
    pityCounter: 0,
    ownedHeroes: [...DEFAULT_STARTER_HEROES],
    teamSlots: [...DEFAULT_TEAM_SLOTS],
    heroProgress: {
      HC001: {
        level: 3,
        stars: 1,
        shards: 15,
        equip: { weapon: null, armor: null, mount: 'eq_mnt_steppe', relic: 'eq_rel_horn' },
      },
      HC006: {
        level: 2,
        stars: 1,
        shards: 10,
        equip: { weapon: null, armor: 'eq_arm_lamellar', mount: null, relic: null },
      },
    },
    inventory: [...STARTER_INVENTORY],
    unlockedStage: 1,
    completedStages: [],
    selectedStage: 1,
    towerFloor: 1,
    worldBossBestDamage: 0,
    worldBossAttempts: 0,
    wins: 0,
    losses: 0,
    soundEnabled: true,
    autoBattle: false,
    battleSpeed: 1,
    lastAfkClaimAt: Date.now() - 1000 * 60 * 145,
    claimedQuests: [],
    claimedMailIds: [],
    claimedDailyBonus: false,
  };
}

export class SaveManager {
  static load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const fresh = createDefaultSave();
        this.save(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const defaults = createDefaultSave();
      return {
        ...defaults,
        ...parsed,
        ownedHeroes:
          Array.isArray(parsed.ownedHeroes) && parsed.ownedHeroes.length >= 6
            ? Array.from(new Set(parsed.ownedHeroes))
            : [...defaults.ownedHeroes],
        teamSlots:
          Array.isArray(parsed.teamSlots) && parsed.teamSlots.length === 6
            ? parsed.teamSlots
            : [...defaults.teamSlots],
        heroProgress:
          parsed.heroProgress && typeof parsed.heroProgress === 'object'
            ? parsed.heroProgress
            : { ...defaults.heroProgress },
        inventory:
          Array.isArray(parsed.inventory) && parsed.inventory.length > 0
            ? Array.from(new Set(parsed.inventory))
            : [...defaults.inventory],
        completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
        claimedQuests: Array.isArray(parsed.claimedQuests) ? parsed.claimedQuests : [],
        claimedMailIds: Array.isArray(parsed.claimedMailIds) ? parsed.claimedMailIds : [],
      };
    } catch (err) {
      console.warn('SaveManager.load fallback:', err);
      const fresh = createDefaultSave();
      this.save(fresh);
      return fresh;
    }
  }

  static save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn('SaveManager.save failed:', err);
      return false;
    }
  }

  static update(mutatorFn) {
    const current = this.load();
    const updated = mutatorFn(JSON.parse(JSON.stringify(current))) || current;
    this.save(updated);
    return updated;
  }

  static getHeroState(cardId, saveObj = null) {
    const save = saveObj || this.load();
    const raw = save.heroProgress?.[cardId] || {};
    return {
      level: Math.max(1, Math.min(MAX_HERO_LEVEL, raw.level || 1)),
      stars: Math.max(1, Math.min(MAX_HERO_STARS, raw.stars || 1)),
      shards: Math.max(0, raw.shards || 0),
      equip: {
        weapon: raw.equip?.weapon || null,
        armor: raw.equip?.armor || null,
        mount: raw.equip?.mount || null,
        relic: raw.equip?.relic || null,
      },
    };
  }

  static getHeroProgressionBonuses(heroData, saveObj = null) {
    const st = this.getHeroState(heroData.card_id, saveObj);
    const equipMap = new Map(equipmentData.map((item) => [item.id, item]));

    // Level & Star multiplicative boost
    const levelMult = 1 + (st.level - 1) * 0.045;
    const starMult = 1 + (st.stars - 1) * 0.14;
    const growthMult = levelMult * starMult;

    let gearHp = 0;
    let gearAtk = 0;
    let gearSpd = 0;
    let gearDef = 0;
    let gearCrit = 0;

    for (const slotKey of ['weapon', 'armor', 'mount', 'relic']) {
      const itemId = st.equip[slotKey];
      const item = itemId ? equipMap.get(itemId) : null;
      if (item) {
        gearHp += item.hp || 0;
        gearAtk += item.atk || 0;
        gearSpd += item.spd || 0;
        gearDef += item.def || 0;
        gearCrit += item.crit || 0;
      }
    }

    const totalHp = Math.round(heroData.hp * growthMult + gearHp);
    const totalAtk = Math.round(heroData.attack * growthMult + gearAtk);
    const totalSpd = Math.round(heroData.speed + Math.floor((st.level - 1) * 0.6) + gearSpd);

    return {
      ...st,
      totalHp,
      totalAtk,
      totalSpd,
      gearDef,
      gearCrit,
    };
  }

  static getLevelUpCost(level) {
    return 120 + level * 60;
  }

  static getStarUpgradeCost(stars) {
    return STAR_SHARD_COSTS[stars] || 999;
  }

  static upgradeHeroLevel(cardId) {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      const st = this.getHeroState(cardId, data);
      if (st.level >= MAX_HERO_LEVEL) {
        error = 'Хамгийн дээд түвшинд хүрсэн!';
        return data;
      }
      const cost = this.getLevelUpCost(st.level);
      if (data.gold < cost) {
        error = `Алт хүрэлцэхгүй байна (${cost} Алт хэрэгтэй)`;
        return data;
      }
      data.gold -= cost;
      data.heroProgress[cardId] = { ...st, level: st.level + 1 };
      ok = true;
      return data;
    });
    return { ok, error, state };
  }

  static ascendHeroStar(cardId) {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      const st = this.getHeroState(cardId, data);
      if (st.stars >= MAX_HERO_STARS) {
        error = 'Хамгийн дээд 6★ одтой болсон!';
        return data;
      }
      const shardCost = this.getStarUpgradeCost(st.stars);
      if (st.shards < shardCost) {
        error = `Хэлтэрхий дутуу байна (${st.shards}/${shardCost})`;
        return data;
      }
      data.heroProgress[cardId] = {
        ...st,
        stars: st.stars + 1,
        shards: st.shards - shardCost,
      };
      ok = true;
      return data;
    });
    return { ok, error, state };
  }

  static equipItem(cardId, slotType, itemId) {
    return this.update((data) => {
      // Remove item from any other hero first so equipment is uniquely worn
      if (itemId) {
        for (const [otherId, prog] of Object.entries(data.heroProgress || {})) {
          if (prog?.equip?.[slotType] === itemId && otherId !== cardId) {
            prog.equip[slotType] = null;
          }
        }
      }
      const st = this.getHeroState(cardId, data);
      st.equip[slotType] = itemId || null;
      data.heroProgress[cardId] = st;
      return data;
    });
  }

  static findEquipmentOwner(itemId, saveObj = null) {
    const save = saveObj || this.load();
    for (const [cardId, prog] of Object.entries(save.heroProgress || {})) {
      const eq = prog?.equip || {};
      if (eq.weapon === itemId || eq.armor === itemId || eq.mount === itemId || eq.relic === itemId) {
        return cardId;
      }
    }
    return null;
  }

  static grantItem(itemId) {
    let isDuplicate = false;
    const state = this.update((data) => {
      if (!itemId) return data;
      if (data.inventory.includes(itemId)) {
        isDuplicate = true;
        data.gold += 300;
      } else {
        data.inventory.push(itemId);
      }
      return data;
    });
    return { state, isDuplicate };
  }

  static setTeamSlot(slotIndex, cardId) {
    return this.update((data) => {
      if (slotIndex < 0 || slotIndex > 5) return data;
      const existingIdx = data.teamSlots.indexOf(cardId);
      if (existingIdx !== -1 && existingIdx !== slotIndex) {
        const previous = data.teamSlots[slotIndex];
        data.teamSlots[existingIdx] = previous;
      }
      data.teamSlots[slotIndex] = cardId;
      return data;
    });
  }

  static computeTeamPower(heroesCatalog, teamSlots = null) {
    const save = this.load();
    const slots = teamSlots || save.teamSlots;
    const heroMap = new Map((heroesCatalog || []).map((h) => [h.card_id, h]));
    let total = 0;
    for (const id of slots) {
      const h = heroMap.get(id);
      if (h) {
        const bonuses = this.getHeroProgressionBonuses(h, save);
        total += Math.round(bonuses.totalHp * 0.65 + bonuses.totalAtk * 3.4 + bonuses.totalSpd * 2.5);
      }
    }
    return total + save.playerLevel * 120;
  }

  static getAfkPendingRewards() {
    const save = this.load();
    const elapsedSec = Math.max(0, Math.floor((Date.now() - (save.lastAfkClaimAt || Date.now())) / 1000));
    const cappedSec = Math.min(8 * 3600, elapsedSec);
    const minutes = Math.floor(cappedSec / 60);
    const gold = Math.max(25, Math.round(minutes * 6.5));
    const gems = Math.floor(minutes / 20) * 5;
    return {
      elapsedSec: cappedSec,
      remainingToCapSec: Math.max(0, 8 * 3600 - cappedSec),
      gold,
      gems,
    };
  }

  static claimAfkRewards() {
    const pending = this.getAfkPendingRewards();
    const state = this.update((data) => {
      data.gold += pending.gold;
      data.gems += pending.gems;
      data.lastAfkClaimAt = Date.now();
      return data;
    });
    return { state, ...pending };
  }

  static recordBattleResult({ stageId, victory, goldReward = 0, gemReward = 0, dropItemId = null }) {
    return this.update((data) => {
      if (victory) {
        data.wins += 1;
        data.playerLevel += 1;
        data.gold += goldReward;
        data.gems += gemReward;
        if (dropItemId && !data.inventory.includes(dropItemId)) {
          data.inventory.push(dropItemId);
        }
        if (!data.completedStages.includes(stageId)) {
          data.completedStages.push(stageId);
        }
        if (stageId >= data.unlockedStage) {
          data.unlockedStage = Math.min(12, stageId + 1);
        }
        data.selectedStage = Math.min(12, data.unlockedStage);
      } else {
        data.losses += 1;
        data.gold += Math.round(goldReward * 0.25);
      }
      return data;
    });
  }

  static recordTowerWin(floor, goldReward = 0, gemReward = 0, shardCardId = null) {
    return this.update((data) => {
      data.wins += 1;
      data.gold += goldReward;
      data.gems += gemReward;
      if (floor >= (data.towerFloor || 1)) {
        data.towerFloor = floor + 1;
      }
      if (shardCardId) {
        const st = this.getHeroState(shardCardId, data);
        st.shards += 15;
        data.heroProgress[shardCardId] = st;
      }
      return data;
    });
  }

  static recordWorldBossAttempt(totalDamage, goldReward = 0, gemReward = 0) {
    return this.update((data) => {
      data.worldBossAttempts = (data.worldBossAttempts || 0) + 1;
      data.worldBossBestDamage = Math.max(data.worldBossBestDamage || 0, totalDamage);
      data.gold += goldReward;
      data.gems += gemReward;
      return data;
    });
  }

  static unlockHero(cardId, duplicateGold = 150, duplicateShards = 30) {
    let isDuplicate = false;
    const next = this.update((data) => {
      if (data.ownedHeroes.includes(cardId)) {
        isDuplicate = true;
        data.gold += duplicateGold;
        const st = this.getHeroState(cardId, data);
        st.shards += duplicateShards;
        data.heroProgress[cardId] = st;
      } else {
        data.ownedHeroes.push(cardId);
      }
      return data;
    });
    return { state: next, isDuplicate, duplicateGold, duplicateShards };
  }

  static getHeroShopPrice(hero) {
    const rarity = hero?.rarity || 'B';
    if (rarity === 'SS') return { currency: 'gems', cost: 480 };
    if (rarity === 'S') return { currency: 'gems', cost: 260 };
    if (rarity === 'A') return { currency: 'gold', cost: 1400 };
    if (rarity === 'B') return { currency: 'gold', cost: 850 };
    if (rarity === 'C') return { currency: 'gold', cost: 450 };
    return { currency: 'gold', cost: 280 };
  }

  static purchaseHeroCard(hero) {
    const { currency, cost } = this.getHeroShopPrice(hero);
    let ok = false;
    let error = null;
    let isNew = false;

    const state = this.update((data) => {
      if ((data[currency] || 0) < cost) {
        error =
          currency === 'gems'
            ? `Эрдэнэс хүрэлцэхгүй байна (${cost} 💎 хэрэгтэй)`
            : `Алт хүрэлцэхгүй байна (${cost} Алт хэрэгтэй)`;
        return data;
      }
      data[currency] -= cost;
      if (!data.ownedHeroes.includes(hero.card_id)) {
        data.ownedHeroes.push(hero.card_id);
        isNew = true;
      } else {
        const st = this.getHeroState(hero.card_id, data);
        st.shards += 30;
        data.heroProgress[hero.card_id] = st;
        isNew = false;
      }
      ok = true;
      return data;
    });

    return { ok, error, isNew, currency, cost, state };
  }

  static reset() {
    const fresh = createDefaultSave();
    this.save(fresh);
    return fresh;
  }
}
