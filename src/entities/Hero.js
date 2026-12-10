export class Hero {
  constructor(heroData, skillData, options = {}) {
    const {
      team = 'player',
      slotIndex = 0,
      levelScale = 1.0,
      progressionBonuses = null,
      isBoss = false,
    } = options;

    this.uid = `${team}_${slotIndex}_${heroData.card_id}`;
    this.card_id = heroData.card_id;
    this.name_en = heroData.name_en;
    this.name_mn = heroData.name_mn;
    this.rarity = heroData.rarity;
    this.combat_class = heroData.combat_class;
    this.faction = heroData.faction;
    this.portrait = heroData.portrait;
    this.biography = heroData.biography;

    this.voice_summon = heroData.voice_summon || null;
    this.voice_ultimate = heroData.voice_ultimate || null;
    this.voice_victory = heroData.voice_victory || null;

    this.team = team; // 'player' | 'enemy'
    this.setSlotPosition(slotIndex);
    this.isBoss = Boolean(isBoss);

    this.heroLevel = progressionBonuses?.level || 1;
    this.heroStars = progressionBonuses?.stars || 1;
    this.gearDefPct = progressionBonuses?.gearDef || 0;
    this.gearCritPct = progressionBonuses?.gearCrit || 0;
    this.terrainDefPct = 0;

    const baseHp = progressionBonuses ? progressionBonuses.totalHp : heroData.hp;
    const baseAtk = progressionBonuses ? progressionBonuses.totalAtk : heroData.attack;
    const baseSpd = progressionBonuses ? progressionBonuses.totalSpd : heroData.speed;

    this.maxHp = Math.max(100, Math.round(baseHp * levelScale));
    this.currentHp = this.maxHp;
    this.baseAttack = Math.max(20, Math.round(baseAtk * levelScale));
    this.baseSpeed = baseSpd;

    this.basic_attack_name = heroData.basic_attack_name || 'Энгийн Довтолгоо';
    this.ultimate_skill_id = heroData.ultimate_skill;
    this.ultimateSkill = skillData || null;
    this.ultimate_description = heroData.ultimate_description || '';
    this.passive_name = heroData.passive_name || '';
    this.passive_description = heroData.passive_description || '';

    this.rage = 50;
    this.maxRage = 100;
    this.shield = 0;
    this.isAlive = true;

    this.statusEffects = []; // { type, value, duration, sourceUid }
    this.bonusAtkPct = 0;
    this.bonusSpd = 0;
    this.damageDealt = 0;
    this.healingDone = 0;
  }

  getEffectiveAttack() {
    let mult = 1 + this.bonusAtkPct;
    for (const fx of this.statusEffects) {
      if (fx.type === 'ATK_UP') mult += fx.value;
      if (fx.type === 'ATK_DOWN') mult -= fx.value;
    }
    return Math.max(10, Math.round(this.baseAttack * Math.max(0.4, mult)));
  }

  getEffectiveSpeed() {
    let spd = this.baseSpeed + this.bonusSpd;
    for (const fx of this.statusEffects) {
      if (fx.type === 'SPD_DOWN') {
        spd -= fx.value < 1 ? Math.round(this.baseSpeed * fx.value) : fx.value;
      }
      if (fx.type === 'SPD_UP') {
        spd += fx.value < 1 ? Math.round(this.baseSpeed * fx.value) : fx.value;
      }
    }
    return Math.max(20, spd);
  }

  getDefenseMultiplier() {
    let mod = 1.0 - this.gearDefPct - this.terrainDefPct;
    for (const fx of this.statusEffects) {
      if (fx.type === 'DEF_DOWN') mod += fx.value;
      if (fx.type === 'DEF_UP') mod -= fx.value;
    }
    if (this.combat_class === 'Tank') {
      mod -= 0.12;
    }
    if (this.card_id === 'HC006') {
      mod -= 0.08;
    }
    if (this.card_id === 'HC019' && this.currentHp / this.maxHp < 0.5) {
      mod -= 0.2;
    }
    return Math.max(0.4, Math.min(1.85, mod));
  }

  setSlotPosition(slotIndex) {
    this.slotIndex = Math.max(0, Math.min(5, Number(slotIndex) || 0));
    this.row = this.slotIndex < 3 ? 0 : 1;
    this.col = this.slotIndex % 3;
  }

  isStunned() {
    return this.statusEffects.some((fx) => fx.type === 'STUN' && fx.duration > 0);
  }

  isCounterStance() {
    return this.isAlive && this.statusEffects.some((fx) => fx.type === 'COUNTER_STANCE' && fx.duration > 0);
  }

  isStealthed() {
    return this.isAlive && this.statusEffects.some((fx) => fx.type === 'STEALTH' && fx.duration > 0);
  }

  breakStealth() {
    const before = this.statusEffects.length;
    this.statusEffects = this.statusEffects.filter((fx) => fx.type !== 'STEALTH');
    return this.statusEffects.length < before;
  }

  canUseUltimate() {
    return this.isAlive && this.rage >= this.maxRage && Boolean(this.ultimateSkill);
  }

  addRage(amount) {
    if (!this.isAlive) return 0;
    const prev = this.rage;
    this.rage = Math.max(0, Math.min(this.maxRage, this.rage + amount));
    return this.rage - prev;
  }

  addShield(amount) {
    if (!this.isAlive || amount <= 0) return 0;
    const rounded = Math.round(amount);
    this.shield += rounded;
    return rounded;
  }

  applyStatus(effect) {
    if (!this.isAlive || !effect || effect.duration <= 0) return;
    const existing = this.statusEffects.find((fx) => fx.type === effect.type);
    if (existing) {
      existing.duration = Math.max(existing.duration, effect.duration);
      existing.value = Math.max(existing.value, effect.value);
    } else {
      this.statusEffects.push({ ...effect });
    }
  }

  cleanseDebuffs() {
    const debuffTypes = ['DEF_DOWN', 'SPD_DOWN', 'ATK_DOWN', 'BLEED', 'STUN'];
    const before = this.statusEffects.length;
    this.statusEffects = this.statusEffects.filter((fx) => !debuffTypes.includes(fx.type));
    return before - this.statusEffects.length;
  }

  takeDamage(rawAmount) {
    if (!this.isAlive) return { hpLost: 0, shieldLost: 0, died: false };
    let remaining = Math.max(1, Math.round(rawAmount));
    let shieldLost = 0;

    if (this.shield > 0) {
      shieldLost = Math.min(this.shield, remaining);
      this.shield -= shieldLost;
      remaining -= shieldLost;
    }

    const hpLost = Math.min(this.currentHp, remaining);
    this.currentHp = Math.max(0, this.currentHp - hpLost);

    let died = false;
    if (this.currentHp === 0) {
      this.isAlive = false;
      this.shield = 0;
      this.rage = 0;
      this.statusEffects = [];
      died = true;
    }

    return { hpLost, shieldLost, died };
  }

  heal(amount) {
    if (!this.isAlive || amount <= 0) return 0;
    const rounded = Math.round(amount);
    const prev = this.currentHp;
    this.currentHp = Math.min(this.maxHp, this.currentHp + rounded);
    return this.currentHp - prev;
  }

  tickStatusEffects() {
    const events = [];
    for (const fx of this.statusEffects) {
      if (fx.type === 'BLEED' && this.isAlive) {
        const bleedDmg = Math.max(15, Math.round(this.maxHp * fx.value));
        const res = this.takeDamage(bleedDmg);
        events.push({
          type: 'BLEED_TICK',
          target: this,
          amount: res.hpLost + res.shieldLost,
          died: res.died,
        });
      }
      fx.duration -= 1;
    }
    this.statusEffects = this.statusEffects.filter((fx) => fx.duration > 0);
    return events;
  }
}
