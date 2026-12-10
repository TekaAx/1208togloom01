import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { BattleManager, BATTLE_STATE } from '../src/systems/BattleManager.js';
import { DamageCalculator } from '../src/systems/DamageCalculator.js';
import { TargetingSystem } from '../src/systems/TargetingSystem.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const heroesCatalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/heroes.json'), 'utf8'));
const enemiesData = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/enemies.json'), 'utf8'));
const skillsConfig = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/skills.json'), 'utf8'));

console.log('--- Historical Conquerors Battle Engine Tests ---');

// 1. Validate JSON roster integrity (272 heroes, 9 classes, 6 rarities)
assert.equal(heroesCatalog.length, 272, `Expected 272 heroes in heroes.json, got ${heroesCatalog.length}`);
const heroIds = new Set(heroesCatalog.map((h) => h.card_id));
const classes = new Set(heroesCatalog.map((h) => h.combat_class));
const rarities = new Set(heroesCatalog.map((h) => h.rarity));
assert.equal(classes.size, 9, `Expected all 9 combat classes, got ${[...classes].join(', ')}`);
assert.equal(rarities.size, 6, `Expected all 6 rarities, got ${[...rarities].join(', ')}`);
for (const h of heroesCatalog) {
  assert.ok(skillsConfig.skills[h.ultimate_skill], `Missing skill ${h.ultimate_skill} for ${h.card_id}`);
}
assert.equal(enemiesData.length, 12, `Expected 12 stages covering all battlefield maps, got ${enemiesData.length}`);
for (const stage of enemiesData) {
  const bgDisk = path.join(rootDir, stage.background.slice(1));
  assert.ok(fs.existsSync(bgDisk), `Missing battlefield background file ${stage.background}`);
  for (const e of stage.enemy_slots) {
    assert.ok(heroIds.has(e.card_id), `Missing enemy card_id ${e.card_id} in stage ${stage.stage_id}`);
  }
}
console.log('✓ 1. JSON database (272 heroes, 12 battlefield maps) & 9-class / 6-rarity integrity verified');

// 2. Class Counter Matrix verification
const calc = new DamageCalculator(skillsConfig);
assert.equal(calc.getClassMatchup('Spearman', 'Cavalry').multiplier, 1.25);
assert.equal(calc.getClassMatchup('Cavalry', 'Spearman').multiplier, 0.8);
assert.equal(calc.getClassMatchup('Assassin', 'Healer').multiplier, 1.25);
console.log('✓ 2. 9-Class Rock-Paper-Scissors multipliers verified');

// 3. BattleManager 6v6 Turn Order (Speed-based across both teams) & Targeting rules
const playerSlots = ['HC006', 'HC014', 'HC001', 'HC005', 'HC003', 'HC009'];
const bm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  stageConfig: enemiesData[0],
});
const spearHero = bm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Spearman');
const cavEnemy = bm.heroes.find((h) => h.team === 'enemy' && h.combat_class === 'Cavalry') || bm.heroes.find((h) => h.team === 'enemy');
const previewEst = calc.estimateActionPreview(spearHero, cavEnemy, 'BASIC', bm.heroes);
assert.ok(previewEst && previewEst.amount > 0, 'Expected numeric damage preview estimate');

assert.equal(bm.heroes.length, 12, 'Expected 6 player + 6 enemy heroes');
const turn1 = bm.advanceTurn();
assert.ok(turn1.actor, 'First turn actor must exist');

// Verify front-row protection for melee vs backline reach for Archer/Assassin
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

// 5. Edge Case: Cannot target dead hero; Victory triggers when all enemies die
const enemyFront = bm.heroes.filter((h) => h.team === 'enemy' && h.row === 0);
enemyFront.forEach((e) => e.takeDamage(999999));
const meleeAfterFrontDead = TargetingSystem.getValidBasicTargets(meleeCavalry, bm.heroes);
assert.ok(meleeAfterFrontDead.every((t) => t.row === 1), 'Melee reaches Back Row once Front Row dies');

bm.heroes.filter((h) => h.team === 'enemy').forEach((e) => e.takeDamage(999999));
const finalCheck = bm.advanceTurn();
assert.equal(finalCheck.status, BATTLE_STATE.VICTORY, 'Battle must end in VICTORY when all enemies die');
console.log('✓ 5. Dead-target exclusion & Victory detection verified');

// 6. Full automated 6v6 simulation to completion (no infinite loops)
const sim = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  stageConfig: enemiesData[1],
});
sim.autoBattle = true;
let steps = 0;
while (steps < 300) {
  const step = sim.advanceTurn();
  if (step.status === BATTLE_STATE.VICTORY || step.status === BATTLE_STATE.DEFEAT) {
    break;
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
  'Simulation must finish cleanly in Victory or Defeat'
);
console.log(`✓ 6. Full 6v6 simulation completed cleanly in ${steps} turns -> ${sim.state}`);

// 7. Terrain modifiers & equipment.json integrity
const equipmentList = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/equipment.json'), 'utf8'));
assert.equal(equipmentList.length, 16, 'Expected 16 historical equipment items');
for (const st of enemiesData) {
  assert.ok(st.terrain && st.terrain.name_mn && Array.isArray(st.terrain.modifiers), `Stage ${st.stage_id} missing terrain`);
}
// Stage 12 Glacier Peak penalizes Cavalry Speed (-12)
const glacierBm = new BattleManager({
  heroesCatalog,
  skillsConfig,
  playerSlots,
  stageConfig: enemiesData[11],
});
const cavGlacier = glacierBm.heroes.find((h) => h.team === 'player' && h.combat_class === 'Cavalry');
assert.ok(cavGlacier.bonusSpd <= -12, 'Glacier terrain must reduce Cavalry speed');
console.log('✓ 7. All 12 Terrain Effects & 16 equipment items verified');

// 8. Positional Tank GUARD redirect & Assassin STEALTH evasion/ambush break
const guardSlots = ['HC006', 'HC014', 'HC001', 'HC005', 'HC020', 'HC007']; // HC006 Tank at col0 front, HC005 Archer at col0 back, HC020 Assassin at col1 back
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
// Single-target enemy cannot target stealthed Assassin while non-stealthed teammates live
const validEnemyTargets = TargetingSystem.getValidBasicTargets(enemyAttacker, posBm.heroes);
assert.equal(validEnemyTargets.some((t) => t.uid === pAssassin.uid), false, 'Stealthed Assassin cannot be targeted by single-target attack');

// Tank in col0 intercepts damage directed at back-row ally in col0
const tankHpBefore = pTank.currentHp;
const guardAction = posBm.skillManager.executeBasicAttack(enemyAttacker, pBackBehindTank, posBm.heroes);
assert.ok(guardAction.events.some((e) => e.type === 'GUARD' && e.target.uid === pTank.uid), 'Front Tank must emit GUARD event');
assert.ok(pTank.currentHp < tankHpBefore, 'Front Tank HP must absorb intercepted damage');

// Assassin breaks stealth upon attacking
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
