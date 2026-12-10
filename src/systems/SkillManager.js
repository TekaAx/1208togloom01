import { TargetingSystem } from './TargetingSystem.js';

export class SkillManager {
  constructor(damageCalculator) {
    this.damageCalculator = damageCalculator;
  }

  applyBattleStartPassives(allHeroes, terrain = null) {
    const events = [];
    const playerHasGenghis = allHeroes.some((h) => h.team === 'player' && h.card_id === 'HC001');
    const enemyHasGenghis = allHeroes.some((h) => h.team === 'enemy' && h.card_id === 'HC001');
    const playerHasKublai = allHeroes.some((h) => h.team === 'player' && h.card_id === 'HC002');
    const enemyHasKublai = allHeroes.some((h) => h.team === 'enemy' && h.card_id === 'HC002');
    const playerHasMandukhai = allHeroes.some((h) => h.team === 'player' && h.card_id === 'HC007');
    const enemyHasMandukhai = allHeroes.some((h) => h.team === 'enemy' && h.card_id === 'HC007');
    const playerHasAvicenna = allHeroes.some((h) => h.team === 'player' && h.card_id === 'HC020');
    const enemyHasAvicenna = allHeroes.some((h) => h.team === 'enemy' && h.card_id === 'HC020');
    const playerHasSunTzu = allHeroes.some((h) => h.team === 'player' && h.card_id === 'HC022');
    const enemyHasSunTzu = allHeroes.some((h) => h.team === 'enemy' && h.card_id === 'HC022');

    for (const hero of allHeroes) {
      if ((hero.team === 'player' && playerHasGenghis) || (hero.team === 'enemy' && enemyHasGenghis)) {
        hero.bonusAtkPct += 0.1;
      }
      if ((hero.team === 'player' && playerHasKublai) || (hero.team === 'enemy' && enemyHasKublai)) {
        hero.addRage(15);
      }
      if ((hero.team === 'player' && playerHasMandukhai) || (hero.team === 'enemy' && enemyHasMandukhai)) {
        hero.bonusSpd += 6;
      }
      if ((hero.team === 'player' && playerHasAvicenna) || (hero.team === 'enemy' && enemyHasAvicenna)) {
        const extraHp = Math.round(hero.maxHp * 0.08);
        hero.maxHp += extraHp;
        hero.currentHp += extraHp;
      }
      if ((hero.team === 'enemy' && playerHasSunTzu) || (hero.team === 'player' && enemyHasSunTzu)) {
        hero.bonusSpd -= 5;
      }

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

      // Positional Mechanic: Assassins start battle in STEALTH (evades single-target attacks)
      if (hero.combat_class === 'Assassin' && !hero.isBoss) {
        hero.applyStatus({ type: 'STEALTH', value: 0.2, duration: 2, sourceUid: hero.uid });
      }
    }

    events.push({
      type: 'BATTLE_START',
      message: terrain?.name_mn
        ? `${terrain.icon || '🌍'} ${terrain.name_mn}: ${terrain.desc_mn}`
        : 'Түүхэн баатруудын пассив ур чадварууд идэвхжилээ.',
    });
    return events;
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

  executeBasicAttack(attacker, target, allHeroes) {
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
