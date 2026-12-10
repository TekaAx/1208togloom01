import { Hero } from '../entities/Hero.js';
import { DamageCalculator } from './DamageCalculator.js';
import { SkillManager } from './SkillManager.js';
import { TargetingSystem } from './TargetingSystem.js';
import { TurnManager } from './TurnManager.js';

export const BATTLE_STATE = {
  INIT: 'INIT',
  AWAITING_PLAYER_INPUT: 'AWAITING_PLAYER_INPUT',
  EXECUTING_ACTION: 'EXECUTING_ACTION',
  AI_THINKING: 'AI_THINKING',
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
    maxRounds = null,
  }) {
    this.heroesCatalog = heroesCatalog;
    this.skillsConfig = skillsConfig;
    this.stageConfig = stageConfig;
    this.playerHeroBonuses = playerHeroBonuses || {};
    this.mode = mode;
    this.maxRounds = maxRounds || (mode === 'WORLD_BOSS' ? 10 : 30);

    this.damageCalculator = new DamageCalculator(skillsConfig);
    this.skillManager = new SkillManager(this.damageCalculator);

    this.heroes = this.buildRoster(playerSlots, stageConfig);
    this.turnManager = new TurnManager(this.heroes);

    this.state = BATTLE_STATE.INIT;
    this.activeHero = null;
    this.selectedActionMode = 'BASIC'; // 'BASIC' | 'ULTIMATE'
    this.selectedTargetUid = null;
    this.autoBattle = false;
    this.battleLog = [];

    this.startBattle();
  }

  buildRoster(playerSlots, stageConfig) {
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

    const enemySlots = stageConfig?.enemy_slots || [];
    if (this.mode === 'WORLD_BOSS' && enemySlots.length > 0) {
      for (const slotSpec of enemySlots) {
        const raw = heroById.get(slotSpec.card_id) || this.heroesCatalog[0];
        const skill = skillsMap[raw.ultimate_skill] || null;
        list.push(
          new Hero(raw, skill, {
            team: 'enemy',
            slotIndex: slotSpec.slot ?? 1,
            levelScale: slotSpec.levelScale ?? 6.5,
            isBoss: true,
          })
        );
      }
    } else {
      for (let i = 0; i < 6; i += 1) {
        const slotSpec = enemySlots[i] || {
          slot: i,
          card_id: this.heroesCatalog[i]?.card_id,
          levelScale: 0.85,
        };
        const raw = heroById.get(slotSpec.card_id) || this.heroesCatalog[i % this.heroesCatalog.length];
        const skill = skillsMap[raw.ultimate_skill] || null;
        list.push(
          new Hero(raw, skill, {
            team: 'enemy',
            slotIndex: slotSpec.slot ?? i,
            levelScale: slotSpec.levelScale ?? 0.85,
            isBoss: Boolean(slotSpec.isBoss),
          })
        );
      }
    }

    return list;
  }

  startBattle() {
    const startEv = this.skillManager.applyBattleStartPassives(
      this.heroes,
      this.stageConfig?.terrain || null
    );
    const terrainNote = startEv?.[0]?.message;
    this.pushLog(terrainNote || `Тулаан эхэллээ: ${this.stageConfig?.name_mn || '6v6 Тулаан'}`);
  }

  pushLog(text) {
    this.battleLog.unshift(text);
    if (this.battleLog.length > 25) this.battleLog.pop();
  }

  getTeamHeroes(team) {
    return this.heroes.filter((h) => h.team === team);
  }

  getTotalPlayerDamage() {
    return this.getTeamHeroes('player').reduce((sum, h) => sum + (h.damageDealt || 0), 0);
  }

  checkOutcome() {
    const playerAlive = this.heroes.some((h) => h.team === 'player' && h.isAlive);
    const enemyAlive = this.heroes.some((h) => h.team === 'enemy' && h.isAlive);
    if (!enemyAlive) {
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

    // Sorghaghtani passive self-heal on turn start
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
      this.pushLog(`${this.activeHero.name_mn} → ${label}`);
      this.checkOutcome();
    }
    return res;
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
      this.pushLog(`[${side}] ${this.activeHero.name_mn} → ${label}`);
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
