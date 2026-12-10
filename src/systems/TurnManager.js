export class TurnManager {
  constructor(heroes = []) {
    this.heroes = heroes;
    this.roundNumber = 1;
    this.actedInRound = new Set();
    this.activeHeroUid = null;
  }

  sortBySpeed(list) {
    return [...list].sort((a, b) => {
      const spdDiff = b.getEffectiveSpeed() - a.getEffectiveSpeed();
      if (spdDiff !== 0) return spdDiff;
      if (a.team !== b.team) return a.team === 'player' ? -1 : 1;
      return a.slotIndex - b.slotIndex;
    });
  }

  getRemainingInRound() {
    const unacted = this.heroes.filter((h) => h.isAlive && !this.actedInRound.has(h.uid));
    return this.sortBySpeed(unacted);
  }

  nextTurn() {
    let remaining = this.getRemainingInRound();
    if (remaining.length === 0) {
      const anyAlive = this.heroes.some((h) => h.isAlive);
      if (!anyAlive) return null;
      this.roundNumber += 1;
      this.actedInRound.clear();
      remaining = this.getRemainingInRound();
    }

    const actor = remaining[0] || null;
    if (actor) {
      this.activeHeroUid = actor.uid;
      this.actedInRound.add(actor.uid);
    }
    return {
      actor,
      roundNumber: this.roundNumber,
    };
  }

  getUpcomingOrder(limit = 7) {
    const activeHero = this.heroes.find((h) => h.uid === this.activeHeroUid && h.isAlive);
    const currentRemaining = this.getRemainingInRound().filter(
      (h) => h.uid !== this.activeHeroUid
    );

    const queue = [];
    if (activeHero) {
      queue.push(activeHero);
    }
    for (const h of currentRemaining) {
      if (queue.length >= limit) break;
      queue.push(h);
    }

    if (queue.length < limit) {
      const nextRoundSorted = this.sortBySpeed(this.heroes.filter((h) => h.isAlive));
      for (const h of nextRoundSorted) {
        if (queue.length >= limit) break;
        queue.push(h);
      }
    }
    return queue;
  }
}
