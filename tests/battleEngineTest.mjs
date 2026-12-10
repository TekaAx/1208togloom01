import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { BattleManager, BATTLE_STATE } from '../src/systems/BattleManager.js';
import { DamageCalculator } from '../src/systems/DamageCalculator.js';
import { SilkRoadSession, ESCALATING_CONTINUE_COSTS, SILK_ROAD_MILESTONES } from '../src/systems/SilkRoadBoard.js';
import { TargetingSystem } from '../src/systems/TargetingSystem.js';
import {
  AD_REFILL_AMOUNT,
  BOSS_RESET_GEM_COST,
  GEM_REFILL_AMOUNT,
  GEM_REFILL_COST,
  MAX_DAILY_AD_REFILLS,
  MAX_DAILY_BOSS_CLEARS,
  MAX_STAMINA,
  STAMINA_REGEN_MS,
  SaveManager,
} from '../src/utils/SaveManager.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const heroesCatalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/heroes.json'), 'utf8'));
const enemiesData = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/enemies.json'), 'utf8'));
const skillsConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/skills.json'), 'utf8'));

console.log('--- Historical Conquerors Battle Engine & Progression Tests ---');

// 1. Validate JSON roster integrity (272 heroes, 20 stages = 2 chapters x 10 stages, 3 waves each)
assert.equal(heroesCatalog.length, 272, `Expected 272 heroes in heroes.json, got ${heroesCatalog.length}`);
const heroIds = new Set(heroesCatalog.map((h) => h.card_id));
const classes = new Set(heroesCatalog.map((h) => h.combat_class));
const rarities = new Set(heroesCatalog.map((h) => h.rarity));
assert.equal(classes.size, 9, `Expected all 9 combat classes, got ${[...classes].join(', ')}`);
assert.equal(rarities.size, 6, `Expected all 6 rarities, got ${[...rarities].join(', ')}`);
for (const h of heroesCatalog) {
  assert.ok(skillsConfig.skills[h.ultimate_skill], `Missing skill ${h.ultimate_skill} for ${h.card_id}`);
}
assert.equal(enemiesData.length, 20, `Expected 20 stages (2 Chapters x 10 stages), got ${enemiesData.length}`);
for (const stage of enemiesData) {
  const bgDisk = path.join(rootDir, stage.background.slice(1));
  assert.ok(fs.existsSync(bgDisk), `Missing battlefield background file ${stage.background}`);
  assert.ok(Array.isArray(stage.waves) && stage.waves.length === 3, `Stage ${stage.stage_id} must have 3 waves`);
  assert.ok(stage.shard_drops?.NORMAL && stage.shard_drops?.HARD && stage.shard_drops?.HELL, `Stage ${stage.stage_id} missing difficulty shard_drops`);
  for (const w of stage.waves) {
    assert.ok(Array.isArray(w.enemy_slots) && w.enemy_slots.length > 0, `Wave ${w.wave} in stage ${stage.stage_id} has no enemies`);
    for (const e of w.enemy_slots) {
      assert.ok(heroIds.has(e.card_id), `Missing enemy card_id ${e.card_id} in stage ${stage.stage_id}`);
    }
  }
  const isBoss = stage.stage_id % 5 === 0;
  assert.equal(Boolean(stage.isBossStage), isBoss, `Stage ${stage.stage_id} isBossStage mismatch`);
  assert.equal(stage.staminaCost, isBoss ? 12 : 6, `Stage ${stage.stage_id} staminaCost mismatch`);
}
console.log('✓ 1. JSON database (272 heroes, 20 stages x 3 waves, tiered boss shard drops) verified');

// 2. Class Counter Matrix verification
const calc = new DamageCalculator(skillsConfig);
assert.equal(calc.getClassMatchup('Spearman', 'Cavalry').multiplier, 1.25);
assert.equal(calc.getClassMatchup('Cavalry', 'Spearman').multiplier, 0.8);
assert.equal(calc.getClassMatchup('Assassin', 'Healer').multiplier, 1.25);
console.log('✓ 2. 9-Class Rock-Paper-Scissors multipliers verified');

// 3. BattleManager Turn Order & Targeting rules
const playerSlots = ['HC006', 'HC014', 'HC001', 'HC005', 'HC003', 'HC007'];
const bm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  stageConfig: enemiesData[0],
  difficulty: 'NORMAL',
});
const spearHero = bm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Spearman');
const cavEnemy = bm.heroes.find((h) => h.team === 'enemy' && h.combat_class === 'Cavalry') || bm.heroes.find((h) => h.team === 'enemy');
const previewEst = calc.estimateActionPreview(spearHero, cavEnemy, 'BASIC', bm.heroes);
assert.ok(previewEst && previewEst.amount > 0, 'Expected numeric damage preview estimate');

assert.equal(bm.currentWave, 1);
assert.equal(bm.maxWaves, 3);
const turn1 = bm.advanceTurn();
assert.ok(turn1.actor, 'First turn actor must exist');

const meleeCavalry = bm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Cavalry');
const validMeleeTargets = TargetingSystem.getValidBasicTargets(meleeCavalry, bm.heroes);
assert.ok(validMeleeTargets.every((t) => t.row === 0), 'Melee must hit Front Row while front row is alive');

const archer = bm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Archer');
const validArcherTargets = TargetingSystem.getValidBasicTargets(archer, bm.heroes);
assert.ok(validArcherTargets.some((t) => t.row === 1), 'Archer must be able to snipe Back Row');
console.log('✓ 3. Speed Turn Order & Frontline/Backline Targeting rules verified');

// 4. Edge Case: Cannot use Ultimate when Rage < 100
if (turn1.actor.team === 'player') {
  turn1.actor.rage = 50;
  const blockedUlt = bm.executePlayerAction('ULTIMATE');
  assert.equal(blockedUlt.ok, false, 'Ultimate must fail when Rage < 100');
  turn1.actor.rage = 100;
  const okUlt = bm.executePlayerAction('ULTIMATE');
  assert.equal(okUlt.ok, true, 'Ultimate must succeed when Rage == 100');
  assert.equal(turn1.actor.rage, 0, 'Rage must reset to 0 after Ultimate');
}
console.log('✓ 4. Ultimate Rage requirement & reset edge cases verified');

// 5. 3-Wave Carry-Over + Healer +10% HP regen + Final Victory on Wave 3
const carryHero = bm.heroes.find((h) => h.team === 'player' && h.card_id === 'HC001');
const deadAlly = bm.heroes.find((h) => h.team === 'player' && h.card_id === 'HC003');
carryHero.currentHp = Math.max(10, Math.floor(carryHero.maxHp * 0.5));
const hpBeforeWaveClear = carryHero.currentHp;
carryHero.rage = 73;
bm.commanderSpirit = 64;
deadAlly.takeDamage(999999);
assert.equal(deadAlly.isAlive, false);

// Wipe Wave 1 enemies -> must return WAVE_CLEARED (not VICTORY!)
bm.heroes.filter((h) => h.team === 'enemy').forEach((e) => e.takeDamage(999999));
const w1End = bm.advanceTurn();
assert.equal(w1End.status, BATTLE_STATE.WAVE_CLEARED, 'Clearing Wave 1 must emit WAVE_CLEARED');

const adv2 = bm.advanceWave();
assert.equal(adv2.ok, true);
assert.equal(adv2.currentWave, 2);
// Verify carry-over: Rage exact, Spirit exact, dead ally still dead, living allies healed +10% Max HP (living Healer HC007)
const expectedHeal = Math.max(1, Math.round(carryHero.maxHp * 0.1));
assert.equal(carryHero.currentHp, Math.min(carryHero.maxHp, hpBeforeWaveClear + expectedHeal), 'Healer must heal +10% Max HP between waves');
assert.equal(carryHero.rage, 73, 'Player Rage must carry over between waves');
assert.equal(bm.commanderSpirit, 64, 'Commander Spirit must carry over between waves');
assert.equal(deadAlly.isAlive, false, 'Dead allies must stay dead between waves');

// Wipe Wave 2 -> advance to Wave 3 -> wipe Wave 3 -> VICTORY
bm.heroes.filter((h) => h.team === 'enemy').forEach((e) => e.takeDamage(999999));
assert.equal(bm.advanceTurn().status, BATTLE_STATE.WAVE_CLEARED, 'Clearing Wave 2 must emit WAVE_CLEARED');
const adv3 = bm.advanceWave();
assert.equal(adv3.ok, true);
assert.equal(adv3.currentWave, 3);
bm.heroes.filter((h) => h.team === 'enemy').forEach((e) => e.takeDamage(999999));
assert.equal(bm.advanceTurn().status, BATTLE_STATE.VICTORY, 'Clearing Wave 3 must end in VICTORY');
console.log('✓ 5. 3-Wave transition, HP/Rage/Spirit carry-over, +10% Healer regen & Wave 3 Victory verified');

// 6. Full automated 3-wave 6v6 simulation to completion
const sim = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  stageConfig: enemiesData[1],
  difficulty: 'HARD',
});
sim.autoBattle = true;
let steps = 0;
while (steps < 600) {
  const step = sim.advanceTurn();
  if (step.status === BATTLE_STATE.VICTORY || step.status === BATTLE_STATE.DEFEAT) {
    break;
  }
  if (step.status === BATTLE_STATE.WAVE_CLEARED) {
    sim.advanceWave();
    steps += 1;
    continue;
  }
  if (step.status === 'TURN_SKIPPED') {
    steps += 1;
    continue;
  }
  const action = sim.executeAiTurn();
  assert.equal(action.ok, true, `Expected AI action to succeed at step ${steps}`);
  steps += 1;
}
assert.ok(
  sim.state === BATTLE_STATE.VICTORY || sim.state === BATTLE_STATE.DEFEAT,
  '3-Wave simulation must finish cleanly in Victory or Defeat'
);
console.log(`✓ 6. Full 3-Wave HARD simulation completed cleanly in ${steps} turns (wave ${sim.currentWave}/3 -> ${sim.state})`);

// 7. Terrain modifiers, HELL Enemy Suld & equipment.json integrity
const equipmentList = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/equipment.json'), 'utf8'));
assert.equal(equipmentList.length, 16, 'Expected 16 historical equipment items');
for (const st of enemiesData) {
  assert.ok(st.terrain && st.terrain.name_mn && Array.isArray(st.terrain.modifiers), `Stage ${st.stage_id} missing terrain`);
}
const seaBm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots: ['HC006', 'HC014', 'HC001', 'HC005', 'HC003', 'HC009'],
  stageConfig: enemiesData[13],
  difficulty: 'HELL',
});
const cavSea = seaBm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Cavalry');
assert.ok(cavSea.bonusSpd <= -10, `Sea Waves terrain must reduce Cavalry speed (got ${cavSea.bonusSpd})`);
seaBm.enemySpirit = 80;
const hellSuld = seaBm.maybeTriggerEnemySuld();
assert.ok(hellSuld && hellSuld.events?.length > 0, 'HELL mode must trigger Enemy Suld when enemySpirit >= 75');
console.log('✓ 7. Terrain Effects, HELL Enemy Suld & 16 equipment items verified');

// 8. Positional Tank GUARD redirect & Assassin STEALTH evasion/ambush break
const guardSlots = ['HC006', 'HC014', 'HC001', 'HC005', 'HC020', 'HC007'];
const posBm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots: guardSlots,
  stageConfig: enemiesData[0],
});
const pTank = posBm.heroes.find((h) => h.team === 'player' && h.col === 0 && h.row === 0);
const pBackBehindTank = posBm.heroes.find((h) => h.team === 'player' && h.col === 0 && h.row === 1);
const pAssassin = posBm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Assassin');
const enemyAttacker = posBm.heroes.find((h) => h.team === 'enemy' && h.isAlive);

assert.equal(pAssassin.isStealthed(), true, 'Assassin must start battle in STEALTH');
const validEnemyTargets = TargetingSystem.getValidBasicTargets(enemyAttacker, posBm.heroes);
assert.equal(validEnemyTargets.some((t) => t.uid === pAssassin.uid), false, 'Stealthed Assassin cannot be targeted by single-target attack');

const tankHpBefore = pTank.currentHp;
const guardAction = posBm.skillManager.executeBasicAttack(enemyAttacker, pBackBehindTank, posBm.heroes);
assert.ok(guardAction.events.some((e) => e.type === 'GUARD' && e.target.uid === pTank.uid), 'Front Tank must emit GUARD event');
assert.ok(pTank.currentHp < tankHpBefore, 'Front Tank HP must absorb intercepted damage');

const assassinAtk = posBm.skillManager.executeBasicAttack(pAssassin, enemyAttacker, posBm.heroes);
assert.equal(assassinAtk.ok, true);
assert.equal(pAssassin.isStealthed(), false, 'Assassin must break STEALTH after attacking');
console.log('✓ 8. Positional Tank Guard & Assassin Stealth evasion/break verified');

// 9. Progression Bonuses & World Boss 10-round mode
const bonusBm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  playerHeroBonuses: {
    HC001: { totalHp: 9999, totalAtk: 888, totalSpd: 199, gearDef: 0.1, gearCrit: 0.15 },
  },
  mode: 'WORLD_BOSS',
  maxRounds: 10,
  stageConfig: {
    stage_id: 99,
    name_mn: 'Test World Boss',
    terrain: enemiesData[0].terrain,
    enemy_slots: [{ slot: 1, card_id: 'HC001', levelScale: 9.0, isBoss: true }],
  },
});
const boostedPlayer = bonusBm.heroes.find((h) => h.team === 'player' && h.card_id === 'HC001');
const bossEnemies = bonusBm.getTeamHeroes('enemy');
assert.equal(boostedPlayer.maxHp, 9999, 'Progression bonus totalHp must apply to hero');
assert.equal(bossEnemies.length, 1, 'World Boss mode must spawn exactly 1 giant boss');
assert.equal(bossEnemies[0].isBoss, true, 'World Boss entity must be marked isBoss');

bonusBm.autoBattle = true;
let wbSteps = 0;
while (wbSteps < 200) {
  const s = bonusBm.advanceTurn();
  if (s.status === BATTLE_STATE.VICTORY || s.status === BATTLE_STATE.DEFEAT) break;
  if (s.status === 'TURN_SKIPPED') {
    wbSteps += 1;
    continue;
  }
  bonusBm.executeAiTurn();
  wbSteps += 1;
}
assert.equal(bonusBm.state, BATTLE_STATE.VICTORY, 'World Boss raid must finish cleanly in VICTORY after kill or 10 rounds');
assert.ok(bonusBm.getTotalPlayerDamage() > 0, 'World Boss raid must track total player damage');
console.log(`✓ 9. Hero progression scaling & World Boss raid completed (${bonusBm.getTotalPlayerDamage()} dmg)`);

// 10. Guard Counter-Stance, Tactical Swap & Commander Orders
const tacBm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  stageConfig: enemiesData[0],
});
const frontA = tacBm.heroes.find((h) => h.team === 'player' && h.slotIndex === 0);
const backB = tacBm.heroes.find((h) => h.team === 'player' && h.slotIndex === 3);
const enemy0 = tacBm.heroes.find((h) => h.team === 'enemy' && h.row === 0);

const guardRes = tacBm.skillManager.executeGuardStance(frontA);
assert.equal(guardRes.ok, true);
assert.equal(frontA.isCounterStance(), true, 'Guard stance must activate COUNTER_STANCE');
const attackerHpBefore = enemy0.currentHp;
const hitIntoCounter = tacBm.skillManager.executeBasicAttack(enemy0, frontA, tacBm.heroes);
assert.ok(hitIntoCounter.events.some((e) => e.type === 'COUNTER'), 'Hitting hero in COUNTER_STANCE must trigger COUNTER event');
assert.ok(enemy0.currentHp < attackerHpBefore, 'Counter-attack must damage the attacker');

const swapRes = tacBm.swapPlayerPositions(frontA.uid, backB.uid);
assert.equal(swapRes.ok, true);
assert.equal(frontA.slotIndex, 3);
assert.equal(frontA.row, 1);
assert.equal(backB.slotIndex, 0);
assert.equal(backB.row, 0);
assert.equal(tacBm.swapCharges, 1);

tacBm.commanderSpirit = 100;
const phalanxRes = tacBm.triggerCommanderOrder('PHALANX');
assert.equal(phalanxRes.ok, true);
assert.equal(tacBm.commanderSpirit, 55);
tacBm.commanderSpirit = 100;
const rushRes = tacBm.triggerCommanderOrder('RUSH');
assert.equal(rushRes.ok, true);
assert.ok(rushRes.events.some((e) => e.type === 'DAMAGE'), 'Commander RUSH order must deal coordinated strike damage');
console.log('✓ 10. Guard Counter-Stance, Tactical Swap & Commander Orders verified');

// 11. Anti-Grind Stamina, Daily Boss Limits, Difficulty Unlocks & Boss Shard Hero Unlocks
SaveManager.reset();
const initSave = SaveManager.load();
assert.equal(SaveManager.getStaminaState(initSave).stamina, MAX_STAMINA);

const c1 = SaveManager.consumeStamina(12);
assert.equal(c1.ok, true);
assert.equal(c1.stamina, MAX_STAMINA - 12);

// Simulate 18 minutes elapsed -> should regen +3 stamina
const later = SaveManager.getStaminaState(c1.state, Date.now() + 3 * STAMINA_REGEN_MS + 5000);
assert.equal(later.stamina, MAX_STAMINA - 12 + 3, 'Stamina must regen +1 per 6 minutes');

// Drain stamina low so refills are testable
SaveManager.consumeStamina(70);
const adRefill = SaveManager.refillStaminaViaAd();
assert.equal(adRefill.ok, true);
assert.equal(adRefill.gained, AD_REFILL_AMOUNT);
assert.equal(SaveManager.getStaminaState(adRefill.state).dailyAdRemaining, MAX_DAILY_AD_REFILLS - 1);

const gemRefill = SaveManager.refillStaminaWithGems();
assert.equal(gemRefill.ok, true);
assert.ok(gemRefill.gained <= GEM_REFILL_AMOUNT && gemRefill.gained > 0);
assert.equal(gemRefill.state.gems, initSave.gems - GEM_REFILL_COST);

// Daily Boss Limit (3/day + 50 Gem Reset)
for (let i = 0; i < MAX_DAILY_BOSS_CLEARS; i += 1) {
  SaveManager.recordBattleResult({
    victory: true,
    stageId: 5,
    difficulty: 'HARD',
    isBossStage: true,
    goldReward: 100,
    gemReward: 10,
    totalStages: 20,
  });
}
const bossSt = SaveManager.getDailyBossStatus(5, 'HARD');
assert.equal(bossSt.remaining, 0, 'Daily boss attempts must cap at 3/day');
assert.equal(SaveManager.getDifficultyUnlockedStage('HARD'), 6, 'Winning Stage 5 in HARD must unlock Stage 6 in HARD');
const resetBoss = SaveManager.resetDailyBossLimitWithGems(5, 'HARD');
assert.equal(resetBoss.ok, true);
assert.equal(SaveManager.getDailyBossStatus(5, 'HARD').remaining, MAX_DAILY_BOSS_CLEARS);
assert.equal(resetBoss.state.gems, gemRefill.state.gems + 30 - BOSS_RESET_GEM_COST);

// Unlock hero with Shards
const targetHero = heroesCatalog.find((h) => !initSave.ownedHeroes.includes(h.card_id));
const needShards = SaveManager.getShardUnlockCost(targetHero.rarity);
const sMut = SaveManager.load();
sMut.heroProgress[targetHero.card_id] = { level: 1, stars: 1, shards: needShards, equip: {} };
SaveManager.save(sMut);
const shardUnlock = SaveManager.unlockHeroWithShards(targetHero);
assert.equal(shardUnlock.ok, true, 'Must unlock unowned hero when enough Boss Shards are collected');
assert.equal(shardUnlock.state.ownedHeroes.includes(targetHero.card_id), true);
console.log('✓ 11. Stamina regen/refills, Daily Boss 3/3 limit + Gem reset, & Boss Shard hero unlock verified');

// 12. Silk Road Push-Your-Luck Mini-Game Engine & Persistence
SaveManager.reset();
const srStart = SaveManager.startSilkRoadRun();
assert.equal(srStart.ok, true, 'Must consume 1 Silk Road ticket to start');
assert.equal(srStart.silkRoad.tickets, 2);

const srSession = new SilkRoadSession({ level: 1, firstRunBonusShield: false });
// Roll 1 -> land on Gold tile 1 (+140 Gold)
const r1 = srSession.rollDice(1);
assert.equal(r1.outcomeType, 'REWARD');
assert.equal(srSession.escrow.gold, 140);

// Roll 2 -> land on Shield tile 3 (from 1 + 2 = 3)
const r2 = srSession.rollDice(2);
assert.equal(r2.outcomeType, 'SHIELD_GAINED');
assert.equal(srSession.shieldActive, true);

// Roll 2 -> land on Trap tile 5 -> Shield blocks it for free!
const r3 = srSession.rollDice(2);
assert.equal(r3.outcomeType, 'SHIELD_BLOCKED');
assert.equal(srSession.shieldActive, false);
assert.equal(srSession.status, 'ACTIVE');

// Roll 4 -> land on Trap tile 9 without shield -> TRAP_PENDING with escalating cost 15 Gems
const r4 = srSession.rollDice(4);
assert.equal(r4.outcomeType, 'TRAP_HIT');
assert.equal(r4.continueCost, ESCALATING_CONTINUE_COSTS[0]);
assert.equal(srSession.status, 'TRAP_PENDING');

const spendRes = SaveManager.spendGemsForSilkRoadContinue(r4.continueCost);
assert.equal(spendRes.ok, true);
srSession.continueAfterTrap();
assert.equal(srSession.status, 'ACTIVE');
assert.equal(srSession.getNextContinueCost(), ESCALATING_CONTINUE_COSTS[1], 'Next trap cost must escalate to 35 Gems');

// Jump onto Caravan Shortcut (tile 12 = 9 + 3)
const r5 = srSession.rollDice(3);
assert.equal(r5.outcomeType, 'SHORTCUT');
assert.equal(srSession.tileIndex, 20);
assert.ok(srSession.escrow.gems >= 80, 'Caravan shortcut must grant bonus Gems');

// Complete a lap back past START (tile 20 -> 21 -> 22 -> 18 -> 19 -> 0) and Claim & Exit
srSession.rollDice(6); // steps: 21, 22, 18, 19, 0, 1 -> passes START!
assert.ok(srSession.lapsGained >= 1, 'Passing START must increment lapsGained');
const commitPayload = srSession.getCommitPayload();
const goldBeforeCommit = SaveManager.load().gold;
const committed = SaveManager.commitSilkRoadEscrow(commitPayload);
assert.ok(committed.state.gold > goldBeforeCommit, 'Claim & Exit must credit escrow gold');
assert.ok(committed.silkRoad.level >= 2, 'Completing lap must advance event level >= 2');

const m2 = SILK_ROAD_MILESTONES[0];
const mClaim = SaveManager.claimSilkRoadMilestone(m2.level, m2);
assert.equal(mClaim.ok, true, 'Must claim Level 2 milestone reward');
console.log('✓ 12. Silk Road Push-Your-Luck (Dice, Shield, Caravan Shortcut, Escalating Trap, Claim & Milestones) verified');
