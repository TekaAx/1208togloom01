export class DamageCalculator {
  constructor(skillsConfig) {
    this.combatClasses = skillsConfig?.combat_classes || {};
  }

  getClassMatchup(attackerClass, defenderClass) {
    const classSpec = this.combatClasses[attackerClass];
    if (!classSpec) {
      return { multiplier: 1.0, relation: 'NEUTRAL' };
    }
    if (Array.isArray(classSpec.counters) && classSpec.counters.includes(defenderClass)) {
      return { multiplier: 1.25, relation: 'ADVANTAGE' };
    }
    if (Array.isArray(classSpec.weak_to) && classSpec.weak_to.includes(defenderClass)) {
      return { multiplier: 0.8, relation: 'DISADVANTAGE' };
    }
    return { multiplier: 1.0, relation: 'NEUTRAL' };
  }

  calculateDamage(attacker, defender, options = {}) {
    const {
      skillMultiplier = 1.0,
      critChanceBonus = 0,
      isBacklineStrike = false,
      allHeroes = [],
      rng = Math.random,
    } = options;

    let atk = attacker.getEffectiveAttack();

    // Passive: Jebe / Ming Archer backline mastery
    let passiveDmgBonus = 1.0;
    if (attacker.card_id === 'HC005' && attacker.row === 1) {
      passiveDmgBonus += 0.1;
    }
    if (attacker.card_id === 'HC026' && attacker.row === 1) {
      passiveDmgBonus += 0.08;
    }
    if (attacker.card_id === 'HC023' && skillMultiplier >= 2.0) {
      passiveDmgBonus += 0.12;
    }
    if (attacker.card_id === 'HC024' && defender.row === 1) {
      passiveDmgBonus += 0.15;
    }
    if (attacker.card_id === 'HC003' && attacker.getEffectiveSpeed() > defender.getEffectiveSpeed()) {
      passiveDmgBonus += 0.12;
    }

    // Assassin Stealth Ambush +20% damage bonus
    if (attacker.isStealthed?.()) {
      passiveDmgBonus += 0.2;
    }

    const matchup = this.getClassMatchup(attacker.combat_class, defender.combat_class);
    const defMultiplier = defender.getDefenseMultiplier();

    // Back row protection rule: if defender is back row and has an alive front-row ally in same column,
    // non-backline-specialist AoE/stray attacks are reduced by 12%
    let rowMitigation = 1.0;
    if (defender.row === 1 && !isBacklineStrike && attacker.combat_class !== 'Archer' && attacker.combat_class !== 'Assassin') {
      const hasFrontGuard = allHeroes.some(
        (h) => h.team === defender.team && h.isAlive && h.row === 0 && h.col === defender.col
      );
      if (hasFrontGuard) {
        rowMitigation = 0.88;
      }
    }

    // Leonidas anti-cavalry phalanx passive
    if (defender.card_id === 'HC014' && attacker.combat_class === 'Cavalry') {
      rowMitigation *= 0.85;
    }

    // Crit calculation
    let critChance = 0.14 + critChanceBonus + (attacker.gearCritPct || 0);
    if (attacker.combat_class === 'Assassin') critChance += 0.14;
    if (attacker.isStealthed?.()) critChance += 0.18;
    if (attacker.combat_class === 'Archer') critChance += 0.08;
    if (attacker.card_id === 'HC005' && attacker.row === 1) critChance += 0.15;
    if (attacker.card_id === 'HC011') critChance += 0.1;

    const isCrit = rng() < Math.min(0.9, critChance);
    const critMult = isCrit ? 1.5 : 1.0;

    // Slight natural combat variance (0.95 - 1.05)
    const variance = 0.95 + rng() * 0.1;

    const finalDamage = Math.max(
      12,
      Math.round(
        atk *
          skillMultiplier *
          passiveDmgBonus *
          matchup.multiplier *
          defMultiplier *
          rowMitigation *
          critMult *
          variance
      )
    );

    return {
      damage: finalDamage,
      isCrit,
      relation: matchup.relation,
      matchupMultiplier: matchup.multiplier,
    };
  }

  calculateHeal(healer, multiplier = 1.0) {
    const base = healer.getEffectiveAttack() * multiplier;
    const passiveBonus = healer.card_id === 'HC009' ? 1.15 : 1.0;
    return Math.max(30, Math.round(base * passiveBonus));
  }

  estimateActionPreview(attacker, target, mode = 'BASIC', allHeroes = []) {
    if (!attacker || !target) return null;
    const skill = attacker.ultimateSkill;
    if (mode === 'ULTIMATE' && skill && ['ALL_ALLIES', 'LOWEST_HP_ALLY'].includes(skill.target_type)) {
      if (['HEAL_AND_SHIELD', 'CLEANSE_AND_HEAL', 'RAGE_BOOST'].includes(skill.effect)) {
        const isPct = skill.effect === 'RAGE_BOOST';
        const amt = isPct
          ? Math.round(target.maxHp * skill.multiplier)
          : this.calculateHeal(attacker, skill.multiplier);
        return { amount: amt, isHeal: true, isShield: false, relation: 'ALLY', matchupPct: 0 };
      }
      const shieldAmt = Math.round(target.maxHp * (skill.multiplier || 0.2));
      return { amount: shieldAmt, isHeal: false, isShield: true, relation: 'ALLY', matchupPct: 0 };
    }

    const mult = mode === 'ULTIMATE' && skill ? skill.multiplier : 1.0;
    const isBackline = mode === 'ULTIMATE' && skill && ['BACK_ROW', 'BACKLINE_HIGHEST_ATK'].includes(skill.target_type);
    const est = this.calculateDamage(attacker, target, {
      skillMultiplier: mult,
      isBacklineStrike: isBackline,
      allHeroes,
      rng: () => 0.5, // neutral midpoint without random crit or variance spike
    });
    const matchupPct = est.relation === 'ADVANTAGE' ? 25 : est.relation === 'DISADVANTAGE' ? -20 : 0;
    return {
      amount: est.damage,
      isHeal: false,
      isShield: false,
      relation: est.relation,
      matchupPct,
    };
  }
}
