import equipmentData from '../data/equipment.json';

const STORAGE_KEY = 'hc_phaser_save_v2';
const memoryStorage = new Map();

function readStorage(key) {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage.getItem(key);
  }
  return memoryStorage.has(key) ? memoryStorage.get(key) : null;
}

function writeStorage(key, val) {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(key, val);
  } else {
    memoryStorage.set(key, val);
  }
}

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
export const SHARD_UNLOCK_COSTS = { SS: 30, S: 25, A: 20, B: 15, C: 10, D: 10 };
export const MAX_HERO_LEVEL = 50;
export const MAX_HERO_STARS = 6;

export const MAX_STAMINA = 100;
export const STAMINA_REGEN_MS = 6 * 60 * 1000; // 6 minutes = +1 Stamina
export const MAX_DAILY_AD_REFILLS = 6;
export const AD_REFILL_AMOUNT = 30;
export const GEM_REFILL_COST = 50;
export const GEM_REFILL_AMOUNT = 60;
export const MAX_DAILY_BOSS_CLEARS = 3;
export const BOSS_RESET_GEM_COST = 50;

export const SILK_ROAD_DAILY_FREE_TICKETS = 2;
export const SILK_ROAD_MAX_DAILY_AD_TICKETS = 3;
export const SILK_ROAD_TICKET_GEM_COST = 40;
export const SILK_ROAD_MAX_LEVEL = 10;

export const DIFFICULTY_CONFIG = {
  NORMAL: {
    key: 'NORMAL',
    label_mn: 'Амархан',
    scaleMult: 1.0,
    goldMult: 1.0,
    gemMult: 1.0,
    badgeHex: 0x10b981,
    textColor: '#6ee7b7',
    desc_mn: 'Энгийн хүч · 3 давалгаа · B–A хэлтэрхий (1–2)',
  },
  HARD: {
    key: 'HARD',
    label_mn: 'Дунд',
    scaleMult: 1.38,
    goldMult: 1.4,
    gemMult: 1.35,
    badgeHex: 0xf59e0b,
    textColor: '#fde68a',
    desc_mn: 'Дайсны синержи+ур чадвар · A–S хэлтэрхий (2–3) + Чулуу',
  },
  HELL: {
    key: 'HELL',
    label_mn: 'Хүнд',
    scaleMult: 1.82,
    goldMult: 1.9,
    gemMult: 1.75,
    badgeHex: 0xef4444,
    textColor: '#fca5a5',
    desc_mn: 'Бүрэн зэвсэг + Дайсны Сүлд · S–SS хэлтэрхий (2–4)',
  },
};

const STARTER_INVENTORY = [
  'eq_wpn_steppe_bow',
  'eq_wpn_damascus_blade',
  'eq_arm_leather',
  'eq_arm_lamellar',
  'eq_mnt_steppe',
  'eq_rel_horn',
];

export function getTodayKey(now = Date.now()) {
  const d = new Date(now);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createDefaultSave() {
  const now = Date.now();
  return {
    version: 3,
    playerName: 'Их Хүлэг Баатар',
    playerLevel: 12,
    gold: 2250,
    gems: 1200,
    forgeStones: 4,
    stamina: MAX_STAMINA,
    staminaUpdatedAt: now,
    pityCounter: 0,
    ownedHeroes: [...DEFAULT_STARTER_HEROES],
    teamSlots: [...DEFAULT_TEAM_SLOTS],
    activePresetIndex: 0,
    teamPresets: [
      { name: 'Тэнцвэртэй', slots: [...DEFAULT_TEAM_SLOTS] },
      { name: 'Морьт Довтолгоо', slots: ['HC001', 'HC006', 'HC014', 'HC005', 'HC008', 'HC003'] },
      { name: 'Бат Хамгаалалт', slots: ['HC006', 'HC018', 'HC014', 'HC007', 'HC003', 'HC005'] },
    ],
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
    selectedDifficulty: 'NORMAL',
    unlockedStage: 1,
    completedStages: [],
    unlockedStageByDiff: { NORMAL: 1, HARD: 1, HELL: 1 },
    completedStagesByDiff: { NORMAL: [], HARD: [], HELL: [] },
    selectedStage: 1,
    dailyResetDate: getTodayKey(now),
    dailyAdStaminaCount: 0,
    dailyBossClears: {},
    towerFloor: 1,
    worldBossBestDamage: 0,
    worldBossAttempts: 0,
    wins: 0,
    losses: 0,
    soundEnabled: true,
    autoBattle: true,
    autoBattleExplicitlySet: false,
    battleSpeed: 1,
    lastAfkClaimAt: now - 1000 * 60 * 145,
    claimedQuests: [],
    claimedMailIds: [],
    claimedDailyBonus: false,
    silkRoadEvent: {
      tickets: 3,
      dailyFreeGrantedDate: getTodayKey(now),
      dailyAdTicketCount: 0,
      level: 1,
      laps: 0,
      claimedMilestones: [],
      totalClaims: 0,
    },
  };
}

function normalizeDailyCounters(data, now = Date.now()) {
  const today = getTodayKey(now);
  if (data.dailyResetDate !== today) {
    data.dailyResetDate = today;
    data.dailyAdStaminaCount = 0;
    data.dailyBossClears = {};
  }
  if (!data.dailyBossClears || typeof data.dailyBossClears !== 'object') {
    data.dailyBossClears = {};
  }
  data.dailyAdStaminaCount = Math.max(0, Number(data.dailyAdStaminaCount) || 0);

  if (!data.silkRoadEvent || typeof data.silkRoadEvent !== 'object') {
    data.silkRoadEvent = {
      tickets: 3,
      dailyFreeGrantedDate: today,
      dailyAdTicketCount: 0,
      level: 1,
      laps: 0,
      claimedMilestones: [],
      totalClaims: 0,
    };
  }
  if (data.silkRoadEvent.dailyFreeGrantedDate !== today) {
    data.silkRoadEvent.dailyFreeGrantedDate = today;
    data.silkRoadEvent.dailyAdTicketCount = 0;
    data.silkRoadEvent.tickets = Math.max(
      SILK_ROAD_DAILY_FREE_TICKETS,
      (Number(data.silkRoadEvent.tickets) || 0) + SILK_ROAD_DAILY_FREE_TICKETS
    );
  }
  data.silkRoadEvent.tickets = Math.max(0, Number(data.silkRoadEvent.tickets) || 0);
  data.silkRoadEvent.dailyAdTicketCount = Math.max(0, Number(data.silkRoadEvent.dailyAdTicketCount) || 0);
  data.silkRoadEvent.level = Math.max(1, Math.min(SILK_ROAD_MAX_LEVEL, Number(data.silkRoadEvent.level) || 1));
  data.silkRoadEvent.laps = Math.max(0, Number(data.silkRoadEvent.laps) || 0);
  if (!Array.isArray(data.silkRoadEvent.claimedMilestones)) {
    data.silkRoadEvent.claimedMilestones = [];
  }
}

function syncStaminaInData(data, now = Date.now()) {
  let current = Number.isFinite(data.stamina) ? Math.max(0, Math.round(data.stamina)) : MAX_STAMINA;
  let updatedAt = Number.isFinite(data.staminaUpdatedAt) ? data.staminaUpdatedAt : now;

  if (current >= MAX_STAMINA) {
    data.stamina = current;
    data.staminaUpdatedAt = now;
    return { stamina: current, maxStamina: MAX_STAMINA, msToNext: 0 };
  }

  const elapsed = Math.max(0, now - updatedAt);
  const gained = Math.floor(elapsed / STAMINA_REGEN_MS);
  if (gained > 0) {
    current = Math.min(MAX_STAMINA, current + gained);
    updatedAt = current >= MAX_STAMINA ? now : updatedAt + gained * STAMINA_REGEN_MS;
  }

  data.stamina = current;
  data.staminaUpdatedAt = updatedAt;
  const msToNext =
    current >= MAX_STAMINA ? 0 : Math.max(0, STAMINA_REGEN_MS - Math.max(0, now - updatedAt));

  return { stamina: current, maxStamina: MAX_STAMINA, msToNext };
}

export class SaveManager {
  static load() {
    try {
      const raw = readStorage(STORAGE_KEY);
      const now = Date.now();
      if (!raw) {
        const fresh = createDefaultSave();
        this.save(fresh);
        return fresh;
      }
      const parsed = JSON.parse(raw);
      const defaults = createDefaultSave();
      const normalUnlocked = Math.max(
        defaults.unlockedStage,
        parsed.unlockedStageByDiff?.NORMAL || parsed.unlockedStage || 1
      );
      const normalCompleted = Array.isArray(parsed.completedStagesByDiff?.NORMAL)
        ? parsed.completedStagesByDiff.NORMAL
        : Array.isArray(parsed.completedStages)
        ? parsed.completedStages
        : [];

      const merged = {
        ...defaults,
        ...parsed,
        forgeStones: Number.isFinite(parsed.forgeStones) ? parsed.forgeStones : defaults.forgeStones,
        selectedDifficulty: ['NORMAL', 'HARD', 'HELL'].includes(parsed.selectedDifficulty)
          ? parsed.selectedDifficulty
          : 'NORMAL',
        autoBattle: parsed.autoBattleExplicitlySet ? Boolean(parsed.autoBattle) : true,
        ownedHeroes:
          Array.isArray(parsed.ownedHeroes) && parsed.ownedHeroes.length >= 6
            ? Array.from(new Set(parsed.ownedHeroes))
            : [...defaults.ownedHeroes],
        teamSlots:
          Array.isArray(parsed.teamSlots) && parsed.teamSlots.length === 6
            ? parsed.teamSlots
            : [...defaults.teamSlots],
        activePresetIndex: Number.isInteger(parsed.activePresetIndex)
          ? Math.max(0, Math.min(2, parsed.activePresetIndex))
          : 0,
        teamPresets:
          Array.isArray(parsed.teamPresets) && parsed.teamPresets.length === 3
            ? parsed.teamPresets
            : defaults.teamPresets.map((p) => ({ name: p.name, slots: [...p.slots] })),
        heroProgress:
          parsed.heroProgress && typeof parsed.heroProgress === 'object'
            ? parsed.heroProgress
            : { ...defaults.heroProgress },
        inventory:
          Array.isArray(parsed.inventory) && parsed.inventory.length > 0
            ? Array.from(new Set(parsed.inventory))
            : [...defaults.inventory],
        unlockedStage: normalUnlocked,
        completedStages: normalCompleted,
        unlockedStageByDiff: {
          NORMAL: normalUnlocked,
          HARD: Math.max(1, parsed.unlockedStageByDiff?.HARD || 1),
          HELL: Math.max(1, parsed.unlockedStageByDiff?.HELL || 1),
        },
        completedStagesByDiff: {
          NORMAL: normalCompleted,
          HARD: Array.isArray(parsed.completedStagesByDiff?.HARD) ? parsed.completedStagesByDiff.HARD : [],
          HELL: Array.isArray(parsed.completedStagesByDiff?.HELL) ? parsed.completedStagesByDiff.HELL : [],
        },
        claimedQuests: Array.isArray(parsed.claimedQuests) ? parsed.claimedQuests : [],
        claimedMailIds: Array.isArray(parsed.claimedMailIds) ? parsed.claimedMailIds : [],
        silkRoadEvent:
          parsed.silkRoadEvent && typeof parsed.silkRoadEvent === 'object'
            ? { ...defaults.silkRoadEvent, ...parsed.silkRoadEvent }
            : { ...defaults.silkRoadEvent },
      };
      normalizeDailyCounters(merged, now);
      syncStaminaInData(merged, now);
      return merged;
    } catch (err) {
      console.warn('SaveManager.load fallback:', err);
      const fresh = createDefaultSave();
      this.save(fresh);
      return fresh;
    }
  }

  static save(state) {
    try {
      writeStorage(STORAGE_KEY, JSON.stringify(state));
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

  static getStaminaState(saveObj = null, now = Date.now()) {
    const copy = JSON.parse(JSON.stringify(saveObj || this.load()));
    normalizeDailyCounters(copy, now);
    const synced = syncStaminaInData(copy, now);
    return {
      ...synced,
      dailyAdUsed: copy.dailyAdStaminaCount,
      dailyAdMax: MAX_DAILY_AD_REFILLS,
      dailyAdRemaining: Math.max(0, MAX_DAILY_AD_REFILLS - copy.dailyAdStaminaCount),
    };
  }

  static consumeStamina(amount, now = Date.now()) {
    const cost = Math.max(0, Number(amount) || 0);
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data, now);
      syncStaminaInData(data, now);
      if (data.stamina < cost) {
        error = `Морины хүч хүрэлцэхгүй байна (${data.stamina}/${cost} ⚡)`;
        return data;
      }
      const wasFull = data.stamina >= MAX_STAMINA;
      data.stamina -= cost;
      if (wasFull && data.stamina < MAX_STAMINA) {
        data.staminaUpdatedAt = now;
      }
      ok = true;
      return data;
    });
    return { ok, error, stamina: state.stamina, state };
  }

  static refillStaminaViaAd(now = Date.now()) {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data, now);
      syncStaminaInData(data, now);
      if (data.dailyAdStaminaCount >= MAX_DAILY_AD_REFILLS) {
        error = `Өдрийн зар үзэх эрх дууссан (${MAX_DAILY_AD_REFILLS}/${MAX_DAILY_AD_REFILLS})`;
        return data;
      }
      if (data.stamina >= MAX_STAMINA) {
        error = 'Морины хүч аль хэдийн дүүрэн байна (100/100)!';
        return data;
      }
      data.dailyAdStaminaCount += 1;
      data.stamina = Math.min(MAX_STAMINA, data.stamina + AD_REFILL_AMOUNT);
      if (data.stamina >= MAX_STAMINA) {
        data.staminaUpdatedAt = now;
      }
      ok = true;
      return data;
    });
    return { ok, error, gained: ok ? AD_REFILL_AMOUNT : 0, state };
  }

  static refillStaminaWithGems(now = Date.now()) {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data, now);
      syncStaminaInData(data, now);
      if (data.stamina >= MAX_STAMINA) {
        error = 'Морины хүч аль хэдийн дүүрэн байна (100/100)!';
        return data;
      }
      if (data.gems < GEM_REFILL_COST) {
        error = `Эрдэнэс хүрэлцэхгүй (${GEM_REFILL_COST} 💎 хэрэгтэй)`;
        return data;
      }
      data.gems -= GEM_REFILL_COST;
      data.stamina = Math.min(MAX_STAMINA, data.stamina + GEM_REFILL_AMOUNT);
      if (data.stamina >= MAX_STAMINA) {
        data.staminaUpdatedAt = now;
      }
      ok = true;
      return data;
    });
    return { ok, error, gained: ok ? GEM_REFILL_AMOUNT : 0, state };
  }

  static getDailyBossKey(stageId, difficulty = 'NORMAL') {
    return `${difficulty}_${stageId}`;
  }

  static getDailyBossStatus(stageId, difficulty = 'NORMAL', saveObj = null) {
    const save = saveObj || this.load();
    const key = this.getDailyBossKey(stageId, difficulty);
    const used = Math.max(0, save.dailyBossClears?.[key] || 0);
    return {
      key,
      used,
      max: MAX_DAILY_BOSS_CLEARS,
      remaining: Math.max(0, MAX_DAILY_BOSS_CLEARS - used),
    };
  }

  static resetDailyBossLimitWithGems(stageId, difficulty = 'NORMAL') {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data);
      const key = this.getDailyBossKey(stageId, difficulty);
      if ((data.dailyBossClears?.[key] || 0) <= 0) {
        error = 'Өдрийн босс эрх аль хэдийн бүрэн байна!';
        return data;
      }
      if (data.gems < BOSS_RESET_GEM_COST) {
        error = `Эрдэнэс хүрэлцэхгүй (${BOSS_RESET_GEM_COST} 💎 хэрэгтэй)`;
        return data;
      }
      data.gems -= BOSS_RESET_GEM_COST;
      data.dailyBossClears[key] = 0;
      ok = true;
      return data;
    });
    return { ok, error, state };
  }

  static getDifficultyUnlockedStage(difficulty = 'NORMAL', saveObj = null) {
    const save = saveObj || this.load();
    return save.unlockedStageByDiff?.[difficulty] || 1;
  }

  static getDifficultyCompletedStages(difficulty = 'NORMAL', saveObj = null) {
    const save = saveObj || this.load();
    return save.completedStagesByDiff?.[difficulty] || [];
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

  static getShardUnlockCost(rarity) {
    return SHARD_UNLOCK_COSTS[rarity] || 20;
  }

  static unlockHeroWithShards(hero) {
    let ok = false;
    let error = null;
    const cost = this.getShardUnlockCost(hero?.rarity);
    const state = this.update((data) => {
      if (!hero?.card_id) {
        error = 'Баатрын мэдээлэл олдсонгүй';
        return data;
      }
      if (data.ownedHeroes.includes(hero.card_id)) {
        error = 'Энэ баатрыг аль хэдийн эзэмшиж байна';
        return data;
      }
      const st = this.getHeroState(hero.card_id, data);
      if (st.shards < cost) {
        error = `Хэлтэрхий хүрэлцэхгүй (${st.shards}/${cost})`;
        return data;
      }
      st.shards -= cost;
      data.heroProgress[hero.card_id] = st;
      data.ownedHeroes.push(hero.card_id);
      ok = true;
      return data;
    });
    return { ok, error, cost, state };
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
      if (Array.isArray(data.teamPresets) && data.teamPresets[data.activePresetIndex]) {
        data.teamPresets[data.activePresetIndex].slots = [...data.teamSlots];
      }
      return data;
    });
  }

  static clearTeamSlot(slotIndex) {
    return this.update((data) => {
      if (slotIndex < 0 || slotIndex > 5) return data;
      data.teamSlots[slotIndex] = null;
      if (Array.isArray(data.teamPresets) && data.teamPresets[data.activePresetIndex]) {
        data.teamPresets[data.activePresetIndex].slots = [...data.teamSlots];
      }
      return data;
    });
  }

  static selectFormationPreset(presetIndex) {
    return this.update((data) => {
      const idx = Math.max(0, Math.min(2, presetIndex));
      data.activePresetIndex = idx;
      const preset = data.teamPresets?.[idx];
      if (preset && Array.isArray(preset.slots) && preset.slots.length === 6) {
        data.teamSlots = preset.slots.map((id) =>
          id && data.ownedHeroes.includes(id) ? id : null
        );
      }
      return data;
    });
  }

  static validateTeamFormation(saveObj = null, slotsOverride = null) {
    const save = saveObj || this.load();
    const slots = slotsOverride || save.teamSlots || [];
    const ownedSet = new Set(save.ownedHeroes || []);

    const frontCount = slots.slice(0, 3).filter(Boolean).length;
    const backCount = slots.slice(3, 6).filter(Boolean).length;
    const filled = slots.filter(Boolean);
    const uniqueFilled = new Set(filled);

    if (slots.length !== 6 || filled.length < 6) {
      return {
        isValid: false,
        frontCount,
        backCount,
        totalCount: filled.length,
        reason: `Заавал 6 баатар сонгоно уу (${filled.length}/6)`,
      };
    }
    if (uniqueFilled.size !== 6) {
      return {
        isValid: false,
        frontCount,
        backCount,
        totalCount: filled.length,
        reason: 'Нэг картыг давхар ашиглах боломжгүй!',
      };
    }
    if (!filled.every((id) => ownedSet.has(id))) {
      return {
        isValid: false,
        frontCount,
        backCount,
        totalCount: filled.length,
        reason: 'Зөвхөн эзэмшдэг картаа ашиглана уу!',
      };
    }

    return {
      isValid: true,
      frontCount,
      backCount,
      totalCount: 6,
      reason: 'Баг бэлэн!',
    };
  }

  static computeTeamStats(heroesCatalog, teamSlots = null) {
    const save = this.load();
    const slots = teamSlots || save.teamSlots;
    const heroMap = new Map((heroesCatalog || []).map((h) => [h.card_id, h]));
    let totalHp = 0;
    let totalAtk = 0;
    let totalSpd = 0;
    let totalPower = 0;
    let count = 0;

    for (const id of slots) {
      if (!id) continue;
      const h = heroMap.get(id);
      if (h) {
        const bonuses = this.getHeroProgressionBonuses(h, save);
        totalHp += bonuses.totalHp;
        totalAtk += bonuses.totalAtk;
        totalSpd += bonuses.totalSpd;
        totalPower += Math.round(bonuses.totalHp * 0.65 + bonuses.totalAtk * 3.4 + bonuses.totalSpd * 2.5);
        count += 1;
      }
    }

    return {
      power: totalPower + (count > 0 ? save.playerLevel * 120 : 0),
      totalHp,
      totalAtk,
      avgSpd: count > 0 ? Math.round(totalSpd / count) : 0,
      count,
    };
  }

  static computeTeamPower(heroesCatalog, teamSlots = null) {
    return this.computeTeamStats(heroesCatalog, teamSlots).power;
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

  static recordBattleResult({
    stageId,
    difficulty = 'NORMAL',
    victory,
    goldReward = 0,
    gemReward = 0,
    dropItemId = null,
    shardDrop = null, // { cardId, amount }
    stonesReward = 0,
    isBossStage = false,
    totalStages = 20,
  }) {
    return this.update((data) => {
      normalizeDailyCounters(data);
      const diff = ['NORMAL', 'HARD', 'HELL'].includes(difficulty) ? difficulty : 'NORMAL';
      if (victory) {
        data.wins += 1;
        data.playerLevel += 1;
        data.gold += goldReward;
        data.gems += gemReward;
        data.forgeStones = (data.forgeStones || 0) + (stonesReward || 0);

        if (dropItemId && !data.inventory.includes(dropItemId)) {
          data.inventory.push(dropItemId);
        }

        if (shardDrop?.cardId && shardDrop.amount > 0) {
          const st = this.getHeroState(shardDrop.cardId, data);
          st.shards += shardDrop.amount;
          data.heroProgress[shardDrop.cardId] = st;
        }

        if (isBossStage) {
          const bKey = this.getDailyBossKey(stageId, diff);
          data.dailyBossClears[bKey] = (data.dailyBossClears[bKey] || 0) + 1;
        }

        const completedDiff = data.completedStagesByDiff[diff] || [];
        if (!completedDiff.includes(stageId)) {
          completedDiff.push(stageId);
        }
        data.completedStagesByDiff[diff] = completedDiff;

        const prevUnl = data.unlockedStageByDiff[diff] || 1;
        if (stageId >= prevUnl) {
          data.unlockedStageByDiff[diff] = Math.min(totalStages, stageId + 1);
        }

        if (diff === 'NORMAL') {
          data.completedStages = [...completedDiff];
          data.unlockedStage = data.unlockedStageByDiff.NORMAL;
        }
        data.selectedStage = Math.min(totalStages, data.unlockedStageByDiff[diff]);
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

  static getSilkRoadState(saveObj = null) {
    const save = saveObj || this.load();
    const sr = save.silkRoadEvent || {};
    return {
      tickets: sr.tickets || 0,
      dailyAdUsed: sr.dailyAdTicketCount || 0,
      dailyAdRemaining: Math.max(0, SILK_ROAD_MAX_DAILY_AD_TICKETS - (sr.dailyAdTicketCount || 0)),
      dailyAdMax: SILK_ROAD_MAX_DAILY_AD_TICKETS,
      level: Math.max(1, Math.min(SILK_ROAD_MAX_LEVEL, sr.level || 1)),
      laps: sr.laps || 0,
      claimedMilestones: Array.isArray(sr.claimedMilestones) ? [...sr.claimedMilestones] : [],
      totalClaims: sr.totalClaims || 0,
    };
  }

  static startSilkRoadRun() {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data);
      if ((data.silkRoadEvent.tickets || 0) <= 0) {
        error = 'Тасалбар дууссан байна! Зар үзэх эсвэл Эрдэнэсээр аваарай.';
        return data;
      }
      data.silkRoadEvent.tickets -= 1;
      ok = true;
      return data;
    });
    return { ok, error, state, silkRoad: this.getSilkRoadState(state) };
  }

  static refillSilkRoadTicketViaAd() {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data);
      if (data.silkRoadEvent.dailyAdTicketCount >= SILK_ROAD_MAX_DAILY_AD_TICKETS) {
        error = `Өдрийн зар үзэх эрх дууссан (${SILK_ROAD_MAX_DAILY_AD_TICKETS}/${SILK_ROAD_MAX_DAILY_AD_TICKETS})`;
        return data;
      }
      data.silkRoadEvent.dailyAdTicketCount += 1;
      data.silkRoadEvent.tickets += 1;
      ok = true;
      return data;
    });
    return { ok, error, state, silkRoad: this.getSilkRoadState(state) };
  }

  static buySilkRoadTicketWithGems() {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data);
      if ((data.gems || 0) < SILK_ROAD_TICKET_GEM_COST) {
        error = `Эрдэнэс хүрэлцэхгүй (${SILK_ROAD_TICKET_GEM_COST} 💎 хэрэгтэй)`;
        return data;
      }
      data.gems -= SILK_ROAD_TICKET_GEM_COST;
      data.silkRoadEvent.tickets += 1;
      ok = true;
      return data;
    });
    return { ok, error, state, silkRoad: this.getSilkRoadState(state) };
  }

  static spendGemsForSilkRoadContinue(cost) {
    const gemCost = Math.max(0, Number(cost) || 0);
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      if ((data.gems || 0) < gemCost) {
        error = `Эрдэнэс хүрэлцэхгүй (${gemCost} 💎 хэрэгтэй)`;
        return data;
      }
      data.gems -= gemCost;
      ok = true;
      return data;
    });
    return { ok, error, state };
  }

  static commitSilkRoadEscrow({
    gold = 0,
    gems = 0,
    forgeStones = 0,
    stamina = 0,
    shardsByHero = {},
    lapsGained = 0,
  } = {}) {
    const state = this.update((data) => {
      normalizeDailyCounters(data);
      syncStaminaInData(data);
      data.gold += Math.max(0, Math.round(gold));
      data.gems += Math.max(0, Math.round(gems));
      data.forgeStones = (data.forgeStones || 0) + Math.max(0, Math.round(forgeStones));
      if (stamina > 0) {
        data.stamina = Math.min(MAX_STAMINA + 50, data.stamina + Math.round(stamina));
      }
      for (const [cardId, amount] of Object.entries(shardsByHero || {})) {
        const qty = Math.max(0, Math.round(amount || 0));
        if (!qty) continue;
        const st = this.getHeroState(cardId, data);
        st.shards += qty;
        data.heroProgress[cardId] = st;
      }
      const addedLaps = Math.max(0, Math.round(lapsGained));
      data.silkRoadEvent.laps = (data.silkRoadEvent.laps || 0) + addedLaps;
      data.silkRoadEvent.level = Math.max(
        1,
        Math.min(SILK_ROAD_MAX_LEVEL, 1 + data.silkRoadEvent.laps)
      );
      data.silkRoadEvent.totalClaims = (data.silkRoadEvent.totalClaims || 0) + 1;
      return data;
    });
    return { state, silkRoad: this.getSilkRoadState(state) };
  }

  static claimSilkRoadMilestone(level, reward = {}) {
    let ok = false;
    let error = null;
    const state = this.update((data) => {
      normalizeDailyCounters(data);
      const sr = data.silkRoadEvent;
      if ((sr.level || 1) < level) {
        error = `Түвшин ${level}-д хүрээгүй байна.`;
        return data;
      }
      if (sr.claimedMilestones.includes(level)) {
        error = 'Энэ шагналыг аль хэдийн авсан байна.';
        return data;
      }
      sr.claimedMilestones.push(level);
      data.gold += Math.max(0, reward.gold || 0);
      data.gems += Math.max(0, reward.gems || 0);
      data.forgeStones = (data.forgeStones || 0) + Math.max(0, reward.forgeStones || 0);
      if (reward.shardCardId && reward.shardAmount > 0) {
        const st = this.getHeroState(reward.shardCardId, data);
        st.shards += reward.shardAmount;
        data.heroProgress[reward.shardCardId] = st;
      }
      ok = true;
      return data;
    });
    return { ok, error, state, silkRoad: this.getSilkRoadState(state) };
  }

  static reset() {
    const fresh = createDefaultSave();
    this.save(fresh);
    return fresh;
  }
}
