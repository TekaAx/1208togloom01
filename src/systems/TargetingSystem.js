export class TargetingSystem {
  static getAliveHeroes(heroes, team) {
    return heroes.filter((h) => h.team === team && h.isAlive);
  }

  static getValidBasicTargets(attacker, allHeroes) {
    const enemyTeam = attacker.team === 'player' ? 'enemy' : 'player';
    const aliveEnemies = this.getAliveHeroes(allHeroes, enemyTeam);
    if (aliveEnemies.length === 0) return [];

    // Stealthed heroes evade direct targeting unless all survivors are stealthed
    const nonStealthed = aliveEnemies.filter((h) => !h.isStealthed?.());
    const candidatePool = nonStealthed.length > 0 ? nonStealthed : aliveEnemies;

    // Backline-capable classes can target anyone in candidatePool
    const canBypassFrontline = ['Archer', 'Assassin', 'Strategist'].includes(attacker.combat_class);
    if (canBypassFrontline) {
      return candidatePool;
    }

    // Melee/Frontline classes must break front row first
    const frontRow = candidatePool.filter((h) => h.row === 0);
    return frontRow.length > 0 ? frontRow : candidatePool;
  }

  static getValidUltimateSelectableTargets(attacker, skill, allHeroes) {
    if (!skill) return [];
    const enemyTeam = attacker.team === 'player' ? 'enemy' : 'player';
    const aliveEnemies = this.getAliveHeroes(allHeroes, enemyTeam);
    const aliveAllies = this.getAliveHeroes(allHeroes, attacker.team);
    const nonStealthed = aliveEnemies.filter((h) => !h.isStealthed?.());
    const singlePool = nonStealthed.length > 0 ? nonStealthed : aliveEnemies;

    switch (skill.target_type) {
      case 'ALL_ALLIES':
      case 'LOWEST_HP_ALLY':
        return aliveAllies;
      case 'FRONT_ROW': {
        const front = aliveEnemies.filter((h) => h.row === 0);
        return front.length > 0 ? front : aliveEnemies;
      }
      case 'BACK_ROW': {
        const back = aliveEnemies.filter((h) => h.row === 1);
        return back.length > 0 ? back : aliveEnemies;
      }
      case 'ALL_ENEMIES':
      case 'BACKLINE_HIGHEST_ATK':
        return aliveEnemies;
      case 'COLUMN_PIERCE':
      case 'SINGLE_ENEMY':
      default: {
        // Sniper / single-target ultimates from ranged or assassins can pick anyone; melee picks valid front unless cleared
        if (['Archer', 'Assassin', 'Strategist'].includes(attacker.combat_class) || skill.id === 'PARTHIAN_SHOT') {
          return singlePool;
        }
        const front = singlePool.filter((h) => h.row === 0);
        return front.length > 0 ? front : singlePool;
      }
    }
  }

  static resolveSkillTargets(attacker, skill, primaryTarget, allHeroes) {
    const enemyTeam = attacker.team === 'player' ? 'enemy' : 'player';
    const aliveEnemies = this.getAliveHeroes(allHeroes, enemyTeam);
    const aliveAllies = this.getAliveHeroes(allHeroes, attacker.team);

    if (!skill) {
      return primaryTarget && primaryTarget.isAlive ? [primaryTarget] : [];
    }

    switch (skill.target_type) {
      case 'ALL_ENEMIES':
        return aliveEnemies;

      case 'FRONT_ROW': {
        const front = aliveEnemies.filter((h) => h.row === 0);
        return front.length > 0 ? front : aliveEnemies;
      }

      case 'BACK_ROW': {
        const back = aliveEnemies.filter((h) => h.row === 1);
        return back.length > 0 ? back : aliveEnemies;
      }

      case 'COLUMN_PIERCE': {
        const anchor = primaryTarget && primaryTarget.isAlive ? primaryTarget : aliveEnemies[0];
        if (!anchor) return [];
        const colTargets = aliveEnemies.filter((h) => h.col === anchor.col);
        return colTargets.sort((a, b) => a.row - b.row);
      }

      case 'BACKLINE_HIGHEST_ATK': {
        const back = aliveEnemies.filter((h) => h.row === 1);
        const pool = back.length > 0 ? back : aliveEnemies;
        if (pool.length === 0) return [];
        const sorted = [...pool].sort((a, b) => b.getEffectiveAttack() - a.getEffectiveAttack());
        return [sorted[0]];
      }

      case 'ALL_ALLIES':
        return aliveAllies;

      case 'LOWEST_HP_ALLY': {
        const sorted = [...aliveAllies].sort(
          (a, b) => a.currentHp / a.maxHp - b.currentHp / b.maxHp
        );
        return sorted.slice(0, 2);
      }

      case 'SINGLE_ENEMY':
      default: {
        if (primaryTarget && primaryTarget.isAlive && primaryTarget.team === enemyTeam) {
          return [primaryTarget];
        }
        const fallback = this.getValidBasicTargets(attacker, allHeroes);
        return fallback.length > 0 ? [fallback[0]] : [];
      }
    }
  }

  static pickAiTarget(attacker, useUltimate, allHeroes) {
    const valid = useUltimate
      ? this.getValidUltimateSelectableTargets(attacker, attacker.ultimateSkill, allHeroes)
      : this.getValidBasicTargets(attacker, allHeroes);

    if (valid.length === 0) return null;

    if (useUltimate && (attacker.ultimateSkill?.target_type === 'ALL_ALLIES' || attacker.ultimateSkill?.target_type === 'LOWEST_HP_ALLY')) {
      const sortedAllies = [...valid].sort(
        (a, b) => a.currentHp / a.maxHp - b.currentHp / b.maxHp
      );
      return sortedAllies[0];
    }

    // Prioritize weak HP or dangerous backline supports when reachable
    const sorted = [...valid].sort((a, b) => {
      const aKillable = a.currentHp / a.maxHp;
      const bKillable = b.currentHp / b.maxHp;
      return aKillable - bKillable;
    });
    return sorted[0];
  }
}
