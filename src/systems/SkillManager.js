import { TargetingSystem } from './TargetingSystem.js';

export class SkillManager {
  constructor(damageCalculator) {
    this.damageCalculator = damageCalculator;
  }

  applyHeroPassivesForUnit(hero, allHeroes, terrain = null, difficulty = 'NORMAL') {
    const teamCheck = (cid) => allHeroes.some((h) => h.team === hero.team && h.card_id === cid);
    const oppCheck = (cid) => allHeroes.some((h) => h.team !== hero.team && h.card_id === cid);

    if (teamCheck('HC001')) hero.bonusAtkPct += 0.1;
    if (teamCheck('HC002')) hero.addRage(15);
    if (teamCheck('HC007')) hero.bonusSpd += 6;
    if (teamCheck('HC020')) {
      const extraHp = Math.round(hero.maxHp * 0.08);
      hero.maxHp += extraHp;
      hero.currentHp += extraHp;
    }
    if (oppCheck('HC022')) hero.bonusSpd -= 5;

    if (hero.card_id === 'HC010') {
      hero.addShield(hero.maxHp * 0.15);
    } else if (hero.card_id === 'HC016') {
      hero.addShield(hero.maxHp * 0.1);
    }
    if (hero.card_id === 'HC017') {
      hero.bonusSpd += 8;
    }

    // Apply Stage Terrain Modifiers
    if (terrain?.modifiers?.length) {
      for (const mod of terrain.modifiers) {
        if (Array.isArray(mod.classes) && mod.classes.includes(hero.combat_class)) {
          if (mod.atkPct) hero.bonusAtkPct += mod.atkPct;
          if (mod.defPct) hero.terrainDefPct += mod.defPct;
          if (mod.spdDelta) hero.bonusSpd += mod.spdDelta;
          if (mod.hpPct) {
            const extra = Math.round(hero.maxHp * mod.hpPct);
            hero.maxHp += extra;
            hero.currentHp += extra;
          }
          if (mod.startRage) hero.addRage(mod.startRage);
        }
      }
    }

    // Apply Difficulty Modifiers for Enemy Team (Hard: Synergy+Skill, Hell: Full Gear+Suld)
    if (hero.team === 'enemy') {
      if (difficulty === 'HARD') {
        hero.bonusAtkPct += 0.12;
        const extraHp = Math.round(hero.maxHp * 0.1);
        hero.maxHp += extraHp;
        hero.currentHp += extraHp;
        hero.addRage(25);
      } else if (difficulty === 'HELL') {
        hero.bonusAtkPct += 0.2;
        hero.terrainDefPct += 0.12;
        const extraHp = Math.round(hero.maxHp * 0.16);
        hero.maxHp += extraHp;
        hero.currentHp += extraHp;
        hero.addRage(45);
      }
    }

    // Positional Mechanic: Assassins start battle in STEALTH (evades single-target attacks)
    if (hero.combat_class === 'Assassin' && !hero.isBoss) {
      hero.applyStatus({ type: 'STEALTH', value: 0.2, duration: 2, sourceUid: hero.uid });
    }
  }

  applyBattleStartPassives(allHeroes, terrain = null, difficulty = 'NORMAL') {
    const events = [];
    for (const hero of allHeroes) {
      this.applyHeroPassivesForUnit(hero, allHeroes, terrain, difficulty);
    }

    events.push({
      type: 'BATTLE_START',
      message: terrain?.name_mn
        ? `${terrain.icon || '🌍'} ${terrain.name_mn}: ${terrain.desc_mn}`
        : 'Түүхэн баатруудын пассив ур чадварууд идэвхжилээ.',
    });
    return events;
  }

  applyWaveEnemiesPassives(newEnemies, allHeroes, terrain = null, difficulty = 'NORMAL') {
    for (const enemy of newEnemies) {
      this.applyHeroPassivesForUnit(enemy, allHeroes, terrain, difficulty);
    }
  }

  applyDamageWithTankGuard(target, rawDamage, allHeroes, events) {
    // Positional Guard: Front-row Tank intercepts 45% damage aimed at back-row ally in the same column
    let directRaw = rawDamage;
    if (target.row === 1 && target.isAlive) {
      const guardTank = allHeroes.find(
        (h) =>
          h.team === target.team &&
          h.isAlive &&
          h.row === 0 &&
          h.col === target.col &&
          h.combat_class === 'Tank'
      );
      if (guardTank) {
        const interceptRaw = Math.max(10, Math.round(rawDamage * 0.45));
        directRaw = Math.max(10, rawDamage - interceptRaw);
        const tankRes = guardTank.takeDamage(interceptRaw);
        events.push({
          type: 'GUARD',
          target: guardTank,
          protectedTarget: target,
          amount: tankRes.hpLost + tankRes.shieldLost,
          died: tankRes.died,
        });
      }
    }
    return target.takeDamage(directRaw);
  }

  getComboPairName(a, b) {
    const pair = [a.combat_class, b.combat_class].sort().join('+');
    const names = {
      'Archer+Cavalry': '🏹 Сум & Морин Давшилт',
      'Spearman+Tank': '🛡️ Төмөр Бамбай & Жад',
      'Strategist+Swordsman': '⚔️ Тактикийн Бүслэлт',
      'Assassin+Assassin': '🗡️ Хос Сүүдрийн Цавчилт',
      'Cavalry+Support': '🔥 Сүлдэт Давшилт',
      'Healer+Tank': '✨ Ариун Хамгаалалт',
    };
    if (names[pair]) return names[pair];
    if (a.faction && b.faction && a.faction === b.faction) {
      return `⚡ ${a.faction} Холбоотны Комбо`;
    }
    return '⚡ Хамтарсан Комбо';
  }

  findComboPartner(attacker, allHeroes) {
    const candidates = allHeroes.filter(
      (h) => h.team === attacker.team && h.isAlive && h.uid !== attacker.uid && !h.isStunned()
    );
    if (candidates.length === 0) return null;

    let best = null;
    let bestScore = -1;
    for (const h of candidates) {
      let score = 1;
      if (h.faction && attacker.faction && h.faction === attacker.faction) score += 3;
      if (h.col === attacker.col) score += 2;
      const pair = [attacker.combat_class, h.combat_class].sort().join('+');
      if (
        ['Archer+Cavalry', 'Spearman+Tank', 'Strategist+Swordsman', 'Assassin+Assassin', 'Cavalry+Support'].includes(
          pair
        )
      ) {
        score += 4;
      }
      if (score > bestScore) {
        bestScore = score;
        best = h;
      }
    }
    return best ? { partner: best, comboName: this.getComboPairName(attacker, best), score: bestScore } : null;
  }

  maybeTriggerComboAttack(attacker, target, allHeroes, primaryCalc, events, options = {}) {
    const { isUltimate = false, force = false } = options;
    if (!target || !target.isAlive) return null;
    const found = this.findComboPartner(attacker, allHeroes);
    if (!found) return null;

    const hasAdvantage = primaryCalc?.relation === 'ADVANTAGE';
    const targetDebuffed = target.statusEffects.some((fx) =>
      ['DEF_DOWN', 'BLEED', 'STUN', 'SPD_DOWN'].includes(fx.type)
    );
    const triggerChance = force || hasAdvantage || targetDebuffed ? 1.0 : found.score >= 5 ? 0.52 : 0.36;
    if (Math.random() > triggerChance) return null;

    const { partner, comboName } = found;
    const comboCalc = this.damageCalculator.calculateDamage(partner, target, {
      skillMultiplier: 0.58,
      critChanceBonus: 0.1,
      allHeroes,
    });
    const dmgRes = this.applyDamageWithTankGuard(target, comboCalc.damage, allHeroes, events);
    const totalActual = dmgRes.hpLost + dmgRes.shieldLost;
    partner.damageDealt += totalActual;
    partner.addRage(14);
    if (!isUltimate) {
      attacker.addRage(10);
    }

    const comboEv = {
      type: 'COMBO',
      attacker,
      partner,
      target,
      comboName,
      amount: totalActual,
      isCrit: comboCalc.isCrit,
      relation: comboCalc.relation,
      died: dmgRes.died,
    };
    events.push(comboEv);
    return comboEv;
  }

  maybeTriggerCounterAttack(attacker, target, allHeroes, actionType, skill, events) {
    if (!attacker || !attacker.isAlive || !target || !target.isAlive) return null;
    if (attacker.team === target.team || target.isStunned()) return null;

    const isCloseAction =
      actionType === 'BASIC' || ['FRONT_ROW', 'SINGLE_ENEMY', 'COLUMN_PIERCE'].includes(skill?.target_type);
    if (!isCloseAction) return null;

    const hasStance = target.isCounterStance?.();
    const isNaturalCounter =
      ['Tank', 'Spearman', 'Swordsman'].includes(target.combat_class) &&
      !['Archer', 'Strategist'].includes(attacker.combat_class);

    if (!hasStance && !isNaturalCounter) return null;
    const chance = hasStance ? 1.0 : 0.28;
    if (Math.random() > chance) return null;

    const counterCalc = this.damageCalculator.calculateDamage(target, attacker, {
      skillMultiplier: hasStance ? 0.78 : 0.56,
      critChanceBonus: hasStance ? 0.12 : 0,
      allHeroes,
    });
    const dmgRes = target.team === 'player'
      ? attacker.takeDamage(counterCalc.damage)
      : attacker.takeDamage(counterCalc.damage);
    const totalActual = dmgRes.hpLost + dmgRes.shieldLost;
    target.damageDealt += totalActual;
    target.addRage(15);

    const counterEv = {
      type: 'COUNTER',
      attacker: target,
      target: attacker,
      amount: totalActual,
      isCrit: counterCalc.isCrit,
      died: dmgRes.died,
    };
    events.push(counterEv);
    return counterEv;
  }

  maybeShiftPosition(attacker, target, allHeroes, isUltimate, events) {
    if (!target || !target.isAlive || target.isBoss) return null;
    const teamCount = allHeroes.filter((h) => h.team === target.team).length;
    if (teamCount <= 1) return null;

    let desiredRow = null;
    let direction = null;
    let label = '';
    if (['Cavalry', 'Spearman'].includes(attacker.combat_class) && target.row === 0) {
      const chance = isUltimate ? 0.65 : 0.36;
      if (Math.random() <= chance) {
        desiredRow = 1;
        direction = 'KNOCKBACK';
        label = '💨 АР ЛУУ ТҮЛХЛЭЭ!';
      }
    } else if (['Assassin', 'Strategist'].includes(attacker.combat_class) && target.row === 1) {
      const chance = isUltimate ? 0.65 : 0.38;
      if (Math.random() <= chance) {
        desiredRow = 0;
        direction = 'PULL';
        label = '⚡ УРД ТАТЛАА!';
      }
    }

    if (desiredRow === null) return null;

    const fromSlot = target.slotIndex;
    const toSlot = desiredRow === 1 ? target.col + 3 : target.col;
    if (fromSlot === toSlot) return null;

    const occupant = allHeroes.find((h) => h.team === target.team && h.slotIndex === toSlot);
    target.setSlotPosition(toSlot);
    if (occupant) {
      occupant.setSlotPosition(fromSlot);
    }

    const shiftEv = {
      type: 'POSITION_SHIFT',
      target,
      swappedHero: occupant || null,
      fromSlot,
      toSlot,
      direction,
      label,
    };
    events.push(shiftEv);
    return shiftEv;
  }

  executeGuardStance(hero) {
    if (!hero || !hero.isAlive) {
      return { ok: false, error: 'Баатар идэвхгүй байна.', events: [] };
    }
    const events = [];
    const shieldAmt = hero.addShield(hero.maxHp * 0.22);
    hero.addRage(35);
    hero.applyStatus({ type: 'COUNTER_STANCE', value: 1, duration: 2, sourceUid: hero.uid });
    hero.applyStatus({ type: 'DEF_UP', value: 0.2, duration: 2, sourceUid: hero.uid });

    events.push({ type: 'SHIELD', target: hero, amount: shieldAmt });
    events.push({ type: 'BUFF', target: hero, label: '🛡️ СӨРӨГ ЗОГСОЛТ' });

    return {
      ok: true,
      actionType: 'GUARD',
      attacker: hero,
      targets: [hero],
      events,
    };
  }

  executeBasicAttack(attacker, target, allHeroes, options = {}) {
    if (!attacker || !attacker.isAlive || !target || !target.isAlive) {
      return { ok: false, error: 'Хүчингүй бай сонгогдсон байна.', events: [] };
    }

    const calc = this.damageCalculator.calculateDamage(attacker, target, {
      skillMultiplier: 1.0,
      allHeroes,
    });

    const events = [];
    const dmgRes = this.applyDamageWithTankGuard(target, calc.damage, allHeroes, events);
    const totalActual = dmgRes.hpLost + dmgRes.shieldLost;
    attacker.damageDealt += totalActual;
    attacker.breakStealth?.();

    const rageGain = attacker.card_id === 'HC004' ? 45 : 35;
    attacker.addRage(rageGain);
    if (target.isAlive) {
      target.addRage(20);
    } else if (attacker.card_id === 'HC013') {
      attacker.addRage(35);
    }

    if (calc.isCrit && attacker.card_id === 'HC018') {
      attacker.bonusAtkPct += 0.08;
    }

    events.push({
      type: 'DAMAGE',
      attacker,
      target,
      amount: totalActual,
      isCrit: calc.isCrit,
      relation: calc.relation,
      died: dmgRes.died,
    });

    if (!options.skipSecondary) {
      this.maybeTriggerComboAttack(attacker, target, allHeroes, calc, events, { isUltimate: false });
      this.maybeShiftPosition(attacker, target, allHeroes, false, events);
      this.maybeTriggerCounterAttack(attacker, target, allHeroes, 'BASIC', null, events);
    }

    return {
      ok: true,
      actionType: 'BASIC',
      attacker,
      targets: [target],
      events,
    };
  }

  executeUltimateSkill(attacker, primaryTarget, allHeroes) {
    if (!attacker || !attacker.isAlive) {
      return { ok: false, error: 'Үхсэн баатар чадвар ашиглаж чадахгүй.', events: [] };
    }
    if (!attacker.canUseUltimate()) {
      return { ok: false, error: 'Уур хилэн (Rage) 100%-д хүрээгүй байна.', events: [] };
    }

    const skill = attacker.ultimateSkill;
    const targets = TargetingSystem.resolveSkillTargets(attacker, skill, primaryTarget, allHeroes);
    if (targets.length === 0) {
      return { ok: false, error: 'Тохирох бай олдсонгүй.', events: [] };
    }

    attacker.rage = 0;
    const events = [];

    const isSupportSkill = ['ALL_ALLIES', 'LOWEST_HP_ALLY'].includes(skill.target_type);
    const isBacklineStrike = ['BACK_ROW', 'BACKLINE_HIGHEST_ATK'].includes(skill.target_type);
    const critBonus = skill.effect === 'CRIT_BOOST' ? skill.effect_value : 0;

    if (isSupportSkill) {
      for (const ally of targets) {
        if (skill.effect === 'SHIELD_AND_ATK_UP') {
          const shieldAmt = ally.addShield(ally.maxHp * skill.multiplier);
          ally.applyStatus({ type: 'ATK_UP', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
          events.push({ type: 'SHIELD', target: ally, amount: shieldAmt });
          events.push({ type: 'BUFF', target: ally, label: 'ATK+' });
        } else if (skill.effect === 'SHIELD_AND_DEF_UP') {
          const shieldAmt = ally.addShield(ally.maxHp * skill.multiplier);
          ally.applyStatus({ type: 'DEF_UP', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
          events.push({ type: 'SHIELD', target: ally, amount: shieldAmt });
          events.push({ type: 'BUFF', target: ally, label: 'DEF+' });
        } else if (skill.effect === 'RAGE_BOOST') {
          const healAmt = ally.heal(ally.maxHp * skill.multiplier);
          ally.addRage(skill.effect_value);
          attacker.healingDone += healAmt;
          events.push({ type: 'HEAL', target: ally, amount: healAmt });
          events.push({ type: 'BUFF', target: ally, label: `RAGE+${skill.effect_value}` });
        } else if (skill.effect === 'HEAL_AND_SHIELD') {
          const healCalc = this.damageCalculator.calculateHeal(attacker, skill.multiplier);
          const healed = ally.heal(healCalc);
          const shieldAmt = ally.addShield(ally.maxHp * skill.effect_value);
          attacker.healingDone += healed;
          events.push({ type: 'HEAL', target: ally, amount: healed });
          events.push({ type: 'SHIELD', target: ally, amount: shieldAmt });
        } else if (skill.effect === 'CLEANSE_AND_HEAL') {
          const cleansed = ally.cleanseDebuffs();
          const healCalc = this.damageCalculator.calculateHeal(attacker, skill.multiplier);
          const healed = ally.heal(healCalc);
          attacker.healingDone += healed;
          events.push({ type: 'HEAL', target: ally, amount: healed });
          if (cleansed > 0) {
            events.push({ type: 'BUFF', target: ally, label: 'ЦЭВЭР' });
          }
        }
      }
    } else {
      targets.forEach((target, idx) => {
        const calc = this.damageCalculator.calculateDamage(attacker, target, {
          skillMultiplier: skill.multiplier,
          critChanceBonus: critBonus,
          isBacklineStrike,
          allHeroes,
        });

        const dmgRes = this.applyDamageWithTankGuard(target, calc.damage, allHeroes, events);
        attacker.damageDealt += dmgRes.hpLost + dmgRes.shieldLost;

        if (target.isAlive) {
          target.addRage(18);
          this.applyOffensiveSkillEffect(attacker, target, skill, idx, events);
          if (attacker.card_id === 'HC012' && skill.effect !== 'NONE') {
            attacker.addRage(12);
          }
        } else if (attacker.card_id === 'HC013') {
          attacker.addRage(35);
        }

        if (calc.isCrit && attacker.card_id === 'HC018') {
          attacker.bonusAtkPct += 0.08;
        }

        events.push({
          type: 'DAMAGE',
          attacker,
          target,
          amount: dmgRes.hpLost + dmgRes.shieldLost,
          isCrit: calc.isCrit,
          relation: calc.relation,
          died: dmgRes.died,
        });
      });

      attacker.breakStealth?.();
      this.applyAttackerSelfBonusFromSkill(attacker, skill, allHeroes, events);

      const firstAlive = targets.find((t) => t.isAlive);
      if (firstAlive) {
        this.maybeTriggerComboAttack(attacker, firstAlive, allHeroes, null, events, { isUltimate: true });
        this.maybeShiftPosition(attacker, firstAlive, allHeroes, true, events);
        this.maybeTriggerCounterAttack(attacker, firstAlive, allHeroes, 'ULTIMATE', skill, events);
      }
    }

    return {
      ok: true,
      actionType: 'ULTIMATE',
      skill,
      attacker,
      targets,
      events,
    };
  }

  applyOffensiveSkillEffect(attacker, target, skill, targetIdx, events) {
    if (!skill.effect || skill.effect === 'NONE' || skill.effect === 'CRIT_BOOST') return;

    if (skill.effect === 'DEF_DOWN') {
      target.applyStatus({ type: 'DEF_DOWN', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      events.push({ type: 'DEBUFF', target, label: 'DEF-' });
    } else if (skill.effect === 'SPD_DOWN') {
      target.applyStatus({ type: 'SPD_DOWN', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      events.push({ type: 'DEBUFF', target, label: 'SPD-' });
    } else if (skill.effect === 'SPD_AND_DEF_DOWN') {
      target.applyStatus({ type: 'SPD_DOWN', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      target.applyStatus({ type: 'DEF_DOWN', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      events.push({ type: 'DEBUFF', target, label: 'SPD/DEF-' });
    } else if (skill.effect === 'BLEED') {
      target.applyStatus({ type: 'BLEED', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      events.push({ type: 'DEBUFF', target, label: 'ЦУС' });
    } else if (skill.effect === 'STUN' && targetIdx === 0) {
      target.applyStatus({ type: 'STUN', value: 1, duration: skill.effect_duration, sourceUid: attacker.uid });
      events.push({ type: 'DEBUFF', target, label: 'STUN' });
    }
  }

  applyAttackerSelfBonusFromSkill(attacker, skill, allHeroes, events) {
    if (skill.effect === 'SELF_SHIELD') {
      const shieldAmt = attacker.addShield(attacker.maxHp * skill.effect_value);
      events.push({ type: 'SHIELD', target: attacker, amount: shieldAmt });
    } else if (skill.effect === 'HEAL_SELF') {
      const healed = attacker.heal(attacker.maxHp * skill.effect_value);
      attacker.healingDone += healed;
      events.push({ type: 'HEAL', target: attacker, amount: healed });
    } else if (skill.effect === 'ATK_UP_TEAM') {
      const allies = allHeroes.filter((h) => h.team === attacker.team && h.isAlive);
      for (const ally of allies) {
        ally.applyStatus({ type: 'ATK_UP', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      }
      events.push({ type: 'BUFF', target: attacker, label: 'БАГИЙН ATK+' });
    } else if (skill.effect === 'ANTI_CAVALRY_BRACE') {
      const frontAllies = allHeroes.filter((h) => h.team === attacker.team && h.isAlive && h.row === 0);
      for (const ally of frontAllies) {
        ally.applyStatus({ type: 'DEF_UP', value: skill.effect_value, duration: skill.effect_duration, sourceUid: attacker.uid });
      }
      events.push({ type: 'BUFF', target: attacker, label: 'ХАНА DEF+' });
    }
  }
}
