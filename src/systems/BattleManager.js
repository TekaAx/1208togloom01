import { Hero } from '../entities/Hero.js';
import { DIFFICULTY_CONFIG } from '../utils/SaveManager.js';
import { DamageCalculator } from './DamageCalculator.js';
import { SkillManager } from './SkillManager.js';
import { TargetingSystem } from './TargetingSystem.js';
import { TurnManager } from './TurnManager.js';

export const BATTLE_STATE = {
  INIT: 'INIT',
  AWAITING_PLAYER_INPUT: 'AWAITING_PLAYER_INPUT',
  EXECUTING_ACTION: 'EXECUTING_ACTION',
  AI_THINKING: 'AI_THINKING',
  WAVE_CLEARED: 'WAVE_CLEARED',
  VICTORY: 'VICTORY',
  DEFEAT: 'DEFEAT',
};

export class BattleManager {
  constructor({
    heroesCatalog,
    skillsConfig,
    playerSlots,
    stageConfig,
    playerHeroBonuses = null,
    mode = 'CAMPAIGN', // 'CAMPAIGN' | 'WORLD_BOSS' | 'TOWER'
    difficulty = 'NORMAL', // 'NORMAL' | 'HARD' | 'HELL'
    maxRounds = null,
  }) {
    this.heroesCatalog = heroesCatalog;
    this.skillsConfig = skillsConfig;
    this.stageConfig = stageConfig;
    this.playerHeroBonuses = playerHeroBonuses || {};
    this.mode = mode;
    this.difficulty = ['NORMAL', 'HARD', 'HELL'].includes(difficulty) ? difficulty : 'NORMAL';

    this.waves =
      mode === 'CAMPAIGN' && Array.isArray(stageConfig?.waves) && stageConfig.waves.length > 0
        ? stageConfig.waves
        : null;
    this.currentWave = 1;
    this.maxWaves = this.waves ? this.waves.length : 1;
    this.maxRounds = maxRounds || (mode === 'WORLD_BOSS' ? 10 : this.maxWaves * 15);

    this.damageCalculator = new DamageCalculator(skillsConfig);
    this.skillManager = new SkillManager(this.damageCalculator);

    this.heroes = this.buildRoster(playerSlots, stageConfig);
    this.turnManager = new TurnManager(this.heroes);

    this.state = BATTLE_STATE.INIT;
    this.activeHero = null;
    this.selectedActionMode = 'BASIC'; // 'BASIC' | 'ULTIMATE'
    this.selectedTargetUid = null;
    this.autoBattle = false;
    this.commanderSpirit = 40;
    this.maxCommanderSpirit = 100;
    this.enemySpirit = this.difficulty === 'HELL' && mode === 'CAMPAIGN' ? 30 : 0;
    this.swapCharges = 2;
    this.comboStreak = 0;
    this.battleLog = [];

    this.startBattle();
  }

  getDifficultyScaleMult() {
    if (this.mode !== 'CAMPAIGN') return 1.0;
    return DIFFICULTY_CONFIG[this.difficulty]?.scaleMult || 1.0;
  }

  buildWaveEnemies(waveIndex = 1) {
    const heroById = new Map(this.heroesCatalog.map((h) => [h.card_id, h]));
    const skillsMap = this.skillsConfig?.skills || {};
    const diffMult = this.getDifficultyScaleMult();
    const waveSpec = this.waves ? this.waves[waveIndex - 1] : null;
    const enemySlots = waveSpec?.enemy_slots || this.stageConfig?.enemy_slots || [];
    const list = [];

    if (this.mode === 'WORLD_BOSS' && enemySlots.length > 0) {
      for (const slotSpec of enemySlots) {
        const raw = heroById.get(slotSpec.card_id) || this.heroesCatalog[0];
        const skill = skillsMap[raw.ultimate_skill] || null;
        const hero = new Hero(raw, skill, {
          team: 'enemy',
          slotIndex: slotSpec.slot ?? 1,
          levelScale: slotSpec.levelScale ?? 6.5,
          isBoss: true,
        });
        hero.uid = `enemy_w${waveIndex}_${slotSpec.slot ?? 1}_${raw.card_id}`;
        list.push(hero);
      }
    } else {
      for (let i = 0; i < enemySlots.length; i += 1) {
        const slotSpec = enemySlots[i] || {
          slot: i,
          card_id: this.heroesCatalog[i]?.card_id,
          levelScale: 0.85,
        };
        const raw = heroById.get(slotSpec.card_id) || this.heroesCatalog[i % this.heroesCatalog.length];
        const skill = skillsMap[raw.ultimate_skill] || null;
        const scaledLevel = Number(((slotSpec.levelScale ?? 0.85) * diffMult).toFixed(3));
        const hero = new Hero(raw, skill, {
          team: 'enemy',
          slotIndex: slotSpec.slot ?? i,
          levelScale: scaledLevel,
          isBoss: Boolean(slotSpec.isBoss),
        });
        hero.uid = `enemy_w${waveIndex}_${slotSpec.slot ?? i}_${raw.card_id}`;
        list.push(hero);
      }
      if (list.length === 0) {
        for (let i = 0; i < 6; i += 1) {
          const raw = this.heroesCatalog[i % this.heroesCatalog.length];
          const skill = skillsMap[raw.ultimate_skill] || null;
          const hero = new Hero(raw, skill, {
            team: 'enemy',
            slotIndex: i,
            levelScale: 0.85 * diffMult,
            isBoss: false,
          });
          hero.uid = `enemy_w${waveIndex}_${i}_${raw.card_id}`;
          list.push(hero);
        }
      }
    }

    return list;
  }

  buildRoster(playerSlots) {
    const heroById = new Map(this.heroesCatalog.map((h) => [h.card_id, h]));
    const skillsMap = this.skillsConfig?.skills || {};
    const list = [];

    for (let i = 0; i < 6; i += 1) {
      const cardId = playerSlots[i] || this.heroesCatalog[i]?.card_id;
      const raw = heroById.get(cardId) || this.heroesCatalog[0];
      const skill = skillsMap[raw.ultimate_skill] || null;
      const bonuses =
        this.playerHeroBonuses instanceof Map
          ? this.playerHeroBonuses.get(raw.card_id)
          : this.playerHeroBonuses[raw.card_id] || null;

      list.push(
        new Hero(raw, skill, {
          team: 'player',
          slotIndex: i,
          levelScale: 1.0,
          progressionBonuses: bonuses,
        })
      );
    }

    const wave1Enemies = this.buildWaveEnemies(1);
    return [...list, ...wave1Enemies];
  }

  startBattle() {
    const startEv = this.skillManager.applyBattleStartPassives(
      this.heroes,
      this.stageConfig?.terrain || null,
      this.mode === 'CAMPAIGN' ? this.difficulty : 'NORMAL'
    );
    const terrainNote = startEv?.[0]?.message;
    const waveStr = this.maxWaves > 1 ? ` · Давалгаа 1/${this.maxWaves}` : '';
    this.pushLog(`${terrainNote || this.stageConfig?.name_mn || 'Тулаан эхэллээ'}${waveStr}`);
  }

  pushLog(text) {
    this.battleLog.unshift(text);
    if (this.battleLog.length > 25) this.battleLog.pop();
  }

  getTeamHeroes(team) {
    return this.heroes.filter((h) => h.team === team);
  }

  getWaveTitle(waveIdx = this.currentWave) {
    if (this.waves && this.waves[waveIdx - 1]?.name_mn) {
      return this.waves[waveIdx - 1].name_mn;
    }
    return `Давалгаа ${waveIdx}/${this.maxWaves}`;
  }

  addCommanderSpirit(amount) {
    this.commanderSpirit = Math.max(0, Math.min(this.maxCommanderSpirit, this.commanderSpirit + amount));
    return this.commanderSpirit;
  }

  getTotalPlayerDamage() {
    return this.getTeamHeroes('player').reduce((sum, h) => sum + (h.damageDealt || 0), 0);
  }

  checkOutcome() {
    const playerAlive = this.heroes.some((h) => h.team === 'player' && h.isAlive);
    const enemyAlive = this.heroes.some((h) => h.team === 'enemy' && h.isAlive);
    if (!enemyAlive) {
      if (this.currentWave < this.maxWaves) {
        this.state = BATTLE_STATE.WAVE_CLEARED;
        return BATTLE_STATE.WAVE_CLEARED;
      }
      this.state = BATTLE_STATE.VICTORY;
      return BATTLE_STATE.VICTORY;
    }
    if (!playerAlive) {
      this.state = this.mode === 'WORLD_BOSS' ? BATTLE_STATE.VICTORY : BATTLE_STATE.DEFEAT;
      return this.state;
    }
    if (this.turnManager.roundNumber > this.maxRounds) {
      this.state = this.mode === 'WORLD_BOSS' ? BATTLE_STATE.VICTORY : BATTLE_STATE.DEFEAT;
      return this.state;
    }
    return null;
  }

  advanceWave() {
    if (this.currentWave >= this.maxWaves) {
      return { ok: false, error: 'Сүүлийн давалгаа дууссан.' };
    }

    this.currentWave += 1;
    // Preserve ALL player heroes' exact HP, Rage, isAlive, and Commander Spirit!
    const playerHeroes = this.heroes.filter((h) => h.team === 'player');
    for (const p of playerHeroes) {
      // Clear lingering bleed/stun between waves so player isn't stunned at wave entry,
      // while keeping HP, Rage, and alive status 100% preserved.
      if (p.isAlive) {
        p.cleanseDebuffs();
      }
    }

    // Healer Inter-Wave Bonus: If an alive Healer is on the player team, heal +10% Max HP
    const aliveHealer = playerHeroes.find((h) => h.isAlive && h.combat_class === 'Healer');
    const healEvents = [];
    if (aliveHealer) {
      for (const ally of playerHeroes) {
        if (!ally.isAlive) continue;
        const healed = ally.heal(ally.maxHp * 0.1);
        if (healed > 0) {
          aliveHealer.healingDone += healed;
          healEvents.push({
            type: 'HEAL',
            target: ally,
            amount: healed,
            sourceName: aliveHealer.name_mn,
          });
        }
      }
    }

    const newEnemies = this.buildWaveEnemies(this.currentWave);
    this.heroes = [...playerHeroes, ...newEnemies];

    this.turnManager.heroes = this.heroes;
    this.turnManager.actedInRound.clear();
    this.turnManager.activeHeroUid = null;

    this.skillManager.applyWaveEnemiesPassives(
      newEnemies,
      this.heroes,
      this.stageConfig?.terrain || null,
      this.mode === 'CAMPAIGN' ? this.difficulty : 'NORMAL'
    );

    if (this.difficulty === 'HELL') {
      this.enemySpirit = Math.max(this.enemySpirit, 35);
    }

    this.activeHero = null;
    this.selectedTargetUid = null;
    this.state = BATTLE_STATE.INIT;
    const waveName = this.getWaveTitle(this.currentWave);
    this.pushLog(`⚔️ ${waveName} эхэллээ!${aliveHealer ? ` (${aliveHealer.name_mn}: +10% Амь)` : ''}`);

    return {
      ok: true,
      currentWave: this.currentWave,
      maxWaves: this.maxWaves,
      waveName,
      newEnemies,
      healEvents,
      healerName: aliveHealer?.name_mn || null,
    };
  }

  advanceTurn() {
    const outcome = this.checkOutcome();
    if (outcome) {
      return { status: outcome, actor: null, events: [] };
    }

    const turn = this.turnManager.nextTurn();
    if (!turn || !turn.actor) {
      return { status: this.checkOutcome() || BATTLE_STATE.DEFEAT, actor: null, events: [] };
    }

    const postTurnRoundCheck = this.checkOutcome();
    if (postTurnRoundCheck) {
      return { status: postTurnRoundCheck, actor: null, events: [] };
    }

    this.activeHero = turn.actor;

    const startEvents = [];
    if (this.activeHero.card_id === 'HC008' && this.activeHero.isAlive) {
      const selfHeal = this.activeHero.heal(this.activeHero.maxHp * 0.1);
      if (selfHeal > 0) {
        startEvents.push({ type: 'HEAL', target: this.activeHero, amount: selfHeal });
      }
    }

    const wasStunned = this.activeHero.isStunned();
    const tickEvents = this.activeHero.tickStatusEffects();
    startEvents.push(...tickEvents);

    const postTickOutcome = this.checkOutcome();
    if (postTickOutcome) {
      return {
        status: postTickOutcome,
        actor: this.activeHero,
        skipped: true,
        events: startEvents,
      };
    }

    if (!this.activeHero.isAlive || wasStunned) {
      const reason = !this.activeHero.isAlive
        ? `${this.activeHero.name_mn} цус алдалтаас болж уналаа.`
        : `${this.activeHero.name_mn} Stun төлөвтэй тул ээлж өнжлөө.`;
      this.pushLog(reason);
      return {
        status: 'TURN_SKIPPED',
        actor: this.activeHero,
        reason,
        events: startEvents,
      };
    }

    if (this.activeHero.team === 'player') {
      this.state = this.autoBattle ? BATTLE_STATE.AI_THINKING : BATTLE_STATE.AWAITING_PLAYER_INPUT;
      this.selectedActionMode = 'BASIC';
      const defaultTargets = this.getValidTargetsForActiveActor();
      this.selectedTargetUid = defaultTargets[0]?.uid || null;
    } else {
      this.state = BATTLE_STATE.AI_THINKING;
      this.selectedTargetUid = null;
    }

    return {
      status: this.state,
      actor: this.activeHero,
      roundNumber: turn.roundNumber,
      events: startEvents,
    };
  }

  setAutoBattle(enabled) {
    this.autoBattle = Boolean(enabled);
    if (this.autoBattle && this.state === BATTLE_STATE.AWAITING_PLAYER_INPUT) {
      this.state = BATTLE_STATE.AI_THINKING;
    }
    return this.autoBattle;
  }

  setActionMode(mode) {
    if (!this.activeHero || this.activeHero.team !== 'player') return false;
    if (mode === 'ULTIMATE' && !this.activeHero.canUseUltimate()) {
      return false;
    }
    this.selectedActionMode = mode;
    const valid = this.getValidTargetsForActiveActor();
    if (!valid.some((h) => h.uid === this.selectedTargetUid)) {
      this.selectedTargetUid = valid[0]?.uid || null;
    }
    return true;
  }

  selectTarget(targetUid) {
    const valid = this.getValidTargetsForActiveActor();
    const match = valid.find((h) => h.uid === targetUid);
    if (!match) return false;
    this.selectedTargetUid = match.uid;
    return true;
  }

  getValidTargetsForActiveActor() {
    if (!this.activeHero) return [];
    if (this.selectedActionMode === 'ULTIMATE') {
      return TargetingSystem.getValidUltimateSelectableTargets(
        this.activeHero,
        this.activeHero.ultimateSkill,
        this.heroes
      );
    }
    return TargetingSystem.getValidBasicTargets(this.activeHero, this.heroes);
  }

  executePlayerAction(overrideMode = null) {
    if (!this.activeHero || this.activeHero.team !== 'player' || !this.activeHero.isAlive) {
      return { ok: false, error: 'Одоо тоглогчийн ээлж биш байна.' };
    }

    const mode = overrideMode || this.selectedActionMode;
    if (mode === 'ULTIMATE' && !this.activeHero.canUseUltimate()) {
      return { ok: false, error: 'Уур хилэн (Rage) 100% дүүрээгүй байна.' };
    }

    const validTargets =
      mode === 'ULTIMATE'
        ? TargetingSystem.getValidUltimateSelectableTargets(
            this.activeHero,
            this.activeHero.ultimateSkill,
            this.heroes
          )
        : TargetingSystem.getValidBasicTargets(this.activeHero, this.heroes);

    const target = validTargets.find((h) => h.uid === this.selectedTargetUid) || validTargets[0] || null;
    if (!target || !target.isAlive) {
      return { ok: false, error: 'Хүчинтэй бай сонгоно уу.' };
    }

    this.state = BATTLE_STATE.EXECUTING_ACTION;
    const res =
      mode === 'ULTIMATE'
        ? this.skillManager.executeUltimateSkill(this.activeHero, target, this.heroes)
        : this.skillManager.executeBasicAttack(this.activeHero, target, this.heroes);

    if (res.ok) {
      const label =
        mode === 'ULTIMATE' ? `Ultimate (${res.skill?.name_mn})` : this.activeHero.basic_attack_name;
      const hasCombo = res.events?.some((e) => e.type === 'COMBO');
      const hasCounter = res.events?.some((e) => e.type === 'COUNTER');
      if (hasCombo) this.comboStreak += 1;
      this.addCommanderSpirit(mode === 'ULTIMATE' ? 16 : 12 + (hasCombo ? 10 : 0) + (hasCounter ? 6 : 0));
      this.pushLog(`${this.activeHero.name_mn} → ${label}${hasCombo ? ' + КОМБО!' : ''}`);
      this.checkOutcome();
    }
    return res;
  }

  executePlayerGuard() {
    if (!this.activeHero || this.activeHero.team !== 'player' || !this.activeHero.isAlive) {
      return { ok: false, error: 'Одоо тоглогчийн ээлж биш байна.' };
    }
    this.state = BATTLE_STATE.EXECUTING_ACTION;
    const res = this.skillManager.executeGuardStance(this.activeHero);
    if (res.ok) {
      this.addCommanderSpirit(18);
      this.pushLog(`${this.activeHero.name_mn} → 🛡️ Сөрөг Хамгаалалт (+35 Rage)`);
      this.checkOutcome();
    }
    return res;
  }

  swapPlayerPositions(uidA, uidB) {
    if (this.swapCharges <= 0) {
      return { ok: false, error: 'Сэлгээний эрх дууссан байна.' };
    }
    const heroA = this.heroes.find((h) => h.uid === uidA && h.team === 'player' && h.isAlive);
    const heroB = this.heroes.find((h) => h.uid === uidB && h.team === 'player' && h.isAlive);
    if (!heroA || !heroB || heroA.uid === heroB.uid) {
      return { ok: false, error: 'Сэлгэх хоёр амьд баатраа сонгоно уу.' };
    }
    const slotA = heroA.slotIndex;
    const slotB = heroB.slotIndex;
    heroA.setSlotPosition(slotB);
    heroB.setSlotPosition(slotA);
    this.swapCharges -= 1;
    this.pushLog(`⇄ Сэлгээ: ${heroA.name_mn} ⇄ ${heroB.name_mn}`);
    return {
      ok: true,
      heroA,
      heroB,
      remainingSwaps: this.swapCharges,
    };
  }

  triggerCommanderOrder(orderId) {
    const alivePlayers = this.heroes.filter((h) => h.team === 'player' && h.isAlive);
    const aliveEnemies = this.heroes.filter((h) => h.team === 'enemy' && h.isAlive);
    if (alivePlayers.length === 0 || aliveEnemies.length === 0) {
      return { ok: false, error: 'Тулаан дууссан байна.', events: [] };
    }

    const costs = { RUSH: 60, PHALANX: 45, RALLY: 50 };
    const cost = costs[orderId];
    if (!cost) return { ok: false, error: 'Тодорхойгүй тушаал.', events: [] };
    if (this.commanderSpirit < cost) {
      return { ok: false, error: `Сүлд хүрэлцэхгүй (${this.commanderSpirit}/${cost})`, events: [] };
    }

    this.commanderSpirit -= cost;
    const events = [];

    if (orderId === 'PHALANX') {
      for (const ally of alivePlayers) {
        const shieldAmt = ally.addShield(ally.maxHp * 0.18);
        ally.applyStatus({ type: 'COUNTER_STANCE', value: 1, duration: 2, sourceUid: 'COMMANDER' });
        ally.applyStatus({ type: 'DEF_UP', value: 0.18, duration: 2, sourceUid: 'COMMANDER' });
        events.push({ type: 'SHIELD', target: ally, amount: shieldAmt });
        events.push({ type: 'BUFF', target: ally, label: '🛡️ СӨРӨГ+БАМБАЙ' });
      }
      this.pushLog('🛡️ Жанжны Тушаал: Бамбайн Хана & Сөрөг Зогсолт!');
      return { ok: true, orderId, title: '🛡️ БАМБАЙН ХАНА!', actors: alivePlayers, targets: [], events };
    }

    if (orderId === 'RALLY') {
      for (const ally of alivePlayers) {
        ally.cleanseDebuffs();
        const healed = ally.heal(ally.maxHp * 0.14);
        ally.addRage(35);
        ally.healingDone += healed;
        events.push({ type: 'HEAL', target: ally, amount: healed });
        events.push({ type: 'BUFF', target: ally, label: '🔥 RAGE +35' });
      }
      this.pushLog('🔥 Жанжны Тушаал: Хар Сүлдний Дуудлага (+35 Rage)!');
      return { ok: true, orderId, title: '🔥 ХАР СҮЛДНИЙ ХИЛЭН!', actors: alivePlayers, targets: [], events };
    }

    const strikers = [...alivePlayers]
      .sort((a, b) => b.getEffectiveAttack() - a.getEffectiveAttack())
      .slice(0, 3);
    const struckTargets = [];

    for (const ally of strikers) {
      ally.applyStatus({ type: 'ATK_UP', value: 0.2, duration: 2, sourceUid: 'COMMANDER' });
      const currentEnemies = this.heroes.filter((h) => h.team === 'enemy' && h.isAlive);
      if (currentEnemies.length === 0) break;
      const tgt = [...currentEnemies].sort((a, b) => a.currentHp - b.currentHp)[0];
      const calc = this.damageCalculator.calculateDamage(ally, tgt, {
        skillMultiplier: 0.85,
        critChanceBonus: 0.15,
        isBacklineStrike: true,
        allHeroes: this.heroes,
      });
      const dmgRes = this.skillManager.applyDamageWithTankGuard(tgt, calc.damage, this.heroes, events);
      const total = dmgRes.hpLost + dmgRes.shieldLost;
      ally.damageDealt += total;
      ally.addRage(20);
      struckTargets.push(tgt);
      events.push({
        type: 'DAMAGE',
        attacker: ally,
        target: tgt,
        amount: total,
        isCrit: calc.isCrit,
        relation: calc.relation,
        died: dmgRes.died,
      });
    }

    this.comboStreak += 1;
    this.pushLog('⚔️ Жанжны Тушаал: Бүх Нийтийн Хамтарсан Давшилт!');
    this.checkOutcome();
    return {
      ok: true,
      orderId,
      title: '⚔️ БҮХ НИЙТИЙН ДАВШИЛТ!',
      actors: strikers,
      targets: struckTargets,
      events,
    };
  }

  maybeTriggerEnemySuld() {
    if (this.mode !== 'CAMPAIGN' || this.difficulty !== 'HELL') return null;
    if (this.enemySpirit < 75) return null;
    const aliveEnemies = this.heroes.filter((h) => h.team === 'enemy' && h.isAlive);
    if (aliveEnemies.length === 0) return null;

    this.enemySpirit -= 75;
    const events = [];
    for (const enemy of aliveEnemies) {
      const shieldAmt = enemy.addShield(enemy.maxHp * 0.14);
      enemy.addRage(20);
      enemy.applyStatus({ type: 'ATK_UP', value: 0.15, duration: 2, sourceUid: 'ENEMY_SULD' });
      events.push({ type: 'SHIELD', target: enemy, amount: shieldAmt });
      events.push({ type: 'BUFF', target: enemy, label: '🔥 ХАР СҮЛД' });
    }
    this.pushLog('🔥 Дайсны Сүлд дуудагдлаа (+Бамбай & +ATK)!');
    return {
      title: '🔥 ДАЙСНЫ ХАР СҮЛД!',
      subtitle: 'Хүнд горимын дайснууд Сүлдний хүчээр сэргэлээ!',
      events,
    };
  }

  executeAiTurn() {
    if (!this.activeHero || !this.activeHero.isAlive) {
      return { ok: false, error: 'AI баатар идэвхгүй байна.' };
    }
    const useUlt = this.activeHero.canUseUltimate();
    const target = TargetingSystem.pickAiTarget(this.activeHero, useUlt, this.heroes);
    if (!target) {
      return { ok: false, error: 'AI бай олдсонгүй.' };
    }

    this.state = BATTLE_STATE.EXECUTING_ACTION;
    const res = useUlt
      ? this.skillManager.executeUltimateSkill(this.activeHero, target, this.heroes)
      : this.skillManager.executeBasicAttack(this.activeHero, target, this.heroes);

    if (res.ok) {
      const side = this.activeHero.team === 'player' ? 'Манай' : 'Дайсны';
      const label = useUlt ? `Ultimate (${res.skill?.name_mn})` : this.activeHero.basic_attack_name;
      const hasCombo = res.events?.some((e) => e.type === 'COMBO');
      if (this.activeHero.team === 'player') {
        if (hasCombo) this.comboStreak += 1;
        this.addCommanderSpirit((useUlt ? 16 : 12) + (hasCombo ? 10 : 0));
      } else {
        this.addCommanderSpirit(5);
        if (this.difficulty === 'HELL' && this.mode === 'CAMPAIGN') {
          this.enemySpirit = Math.min(100, this.enemySpirit + (useUlt ? 22 : 14));
          const suldTrigger = this.maybeTriggerEnemySuld();
          if (suldTrigger) {
            res.enemySuld = suldTrigger;
          }
        }
      }
      this.pushLog(`[${side}] ${this.activeHero.name_mn} → ${label}${hasCombo ? ' + КОМБО!' : ''}`);
      this.checkOutcome();
    }
    return res;
  }

  getMvpHero() {
    const players = this.getTeamHeroes('player');
    if (players.length === 0) return null;
    return [...players].sort(
      (a, b) => b.damageDealt + b.healingDone - (a.damageDealt + a.healingDone)
    )[0];
  }
}
