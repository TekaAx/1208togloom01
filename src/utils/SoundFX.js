import { BattleAudio } from './BattleAudioEngine.js';
import { SaveManager } from './SaveManager.js';

class SoundFXController {
  constructor() {
    this.ctx = null;
    this.activeVoiceAudio = null;
  }

  isEnabled() {
    return SaveManager.load().soundEnabled !== false;
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone({ freq = 440, endFreq = 220, duration = 0.14, type = 'triangle', volume = 0.08 }) {
    if (!this.isEnabled()) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
      }
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore WebAudio context blocks cleanly
    }
  }

  click() {
    BattleAudio.playTone({ freq: 540, endFreq: 720, duration: 0.055, type: 'sine', volume: 0.045, cutoff: 1800 });
  }

  hit() {
    BattleAudio.playClassImpactSFX('Swordsman', 'Swordsman', false);
  }

  crit() {
    BattleAudio.playClassImpactSFX('Swordsman', 'Swordsman', true);
  }

  heal() {
    BattleAudio.playTone({ freq: 587.33, endFreq: 880, duration: 0.24, type: 'sine', volume: 0.065, cutoff: 2600 });
  }

  ultimate() {
    BattleAudio.playUltimateSurge();
  }

  victory() {
    BattleAudio.playVictoryFanfare();
  }

  defeat() {
    BattleAudio.playDefeatTheme();
  }

  playVoiceUrl(url) {
    if (!url || !this.isEnabled()) return;
    try {
      if (this.activeVoiceAudio) {
        this.activeVoiceAudio.pause();
        this.activeVoiceAudio = null;
      }
      const audio = new Audio(url);
      audio.volume = 0.85;
      this.activeVoiceAudio = audio;
      audio.play().catch(() => {});
    } catch {
      // Optional audio clip not found or blocked
    }
  }

  playClassFanfare(combatClass) {
    if (!this.isEnabled()) return;
    const baseFreqs = {
      Cavalry: [196, 293.66, 392],
      Swordsman: [246.94, 369.99, 493.88],
      Spearman: [220, 329.63, 440],
      Archer: [329.63, 493.88, 659.25],
      Strategist: [261.63, 392, 523.25],
      Healer: [349.23, 523.25, 698.46],
      Tank: [146.83, 220, 293.66],
      Support: [174.61, 261.63, 349.23],
      Assassin: [293.66, 415.3, 587.33],
    };
    const chord = baseFreqs[combatClass] || baseFreqs.Swordsman;
    chord.forEach((f, idx) => {
      BattleAudio.playTone({
        freq: f,
        endFreq: f * 1.02,
        duration: 0.28,
        type: 'triangle',
        volume: 0.06,
        delay: idx * 0.055,
        cutoff: 1600,
      });
    });
  }

  startLobbyMusic() {
    BattleAudio.startLobbyMusic();
  }

  startBattleAmbience(stageConfig = null, mode = 'CAMPAIGN') {
    BattleAudio.startBattleAmbience(stageConfig, mode);
  }

  stopBattleAmbience() {
    BattleAudio.stopBattleAmbience();
  }

  countdownTick(step = 3) {
    if (!this.isEnabled()) return;
    BattleAudio.playTone({ freq: 110 + (4 - step) * 28, endFreq: 40, duration: 0.24, type: 'sine', volume: 0.2, cutoff: 380 });
    BattleAudio.playTone({ freq: 220 + (4 - step) * 55, endFreq: 200, duration: 0.18, type: 'triangle', volume: 0.08, cutoff: 1400 });
  }

  countdownGo() {
    if (!this.isEnabled()) return;
    BattleAudio.playTone({ freq: 120, endFreq: 34, duration: 0.45, type: 'sine', volume: 0.24, cutoff: 340 });
    [146.83, 220, 293.66].forEach((f, idx) => {
      BattleAudio.playTone({ freq: f, endFreq: f * 1.02, duration: 0.48, type: 'triangle', volume: 0.09, delay: idx * 0.04, cutoff: 1700 });
    });
  }

  classAttack(combatClass) {
    BattleAudio.playClassAttackSFX(combatClass);
  }

  classImpact(attackerClass, defenderClass, isCrit = false) {
    BattleAudio.playClassImpactSFX(attackerClass, defenderClass, isCrit);
  }

  tankGuard() {
    BattleAudio.playTankGuardSFX();
  }

  grunt(hero, type = 'ATTACK') {
    BattleAudio.playCombatGrunt(hero, type);
  }

  playHeroUltimateVoice(hero) {
    BattleAudio.playPeakVoice(hero, 'ULTIMATE');
  }

  playHeroVictoryVoice(hero) {
    BattleAudio.playPeakVoice(hero, 'VICTORY');
  }

  comboChain() {
    if (!this.isEnabled()) return;
    [329.63, 440, 659.25].forEach((f, idx) => {
      BattleAudio.playTone({ freq: f, endFreq: f * 1.06, duration: 0.14, type: 'triangle', volume: 0.08, delay: idx * 0.045, cutoff: 2400 });
    });
  }

  counterRiposte() {
    if (!this.isEnabled()) return;
    BattleAudio.playTankGuardSFX();
    BattleAudio.playTone({ freq: 520, endFreq: 240, duration: 0.14, type: 'sawtooth', volume: 0.075, delay: 0.04, cutoff: 1800 });
  }

  positionShift() {
    if (!this.isEnabled()) return;
    BattleAudio.playTone({ freq: 240, endFreq: 540, duration: 0.16, type: 'sine', volume: 0.07, cutoff: 1600 });
  }

  commanderOrder() {
    if (!this.isEnabled()) return;
    BattleAudio.playTone({ freq: 110, endFreq: 42, duration: 0.35, type: 'sine', volume: 0.22, cutoff: 360 });
    [196, 293.66, 392, 587.33].forEach((f, idx) => {
      BattleAudio.playTone({ freq: f, endFreq: f * 1.03, duration: 0.32, type: 'triangle', volume: 0.075, delay: idx * 0.05, cutoff: 2200 });
    });
  }

  playRouletteTick(step = 0) {
    if (!this.isEnabled()) return;
    const freq = 420 + (step % 6) * 45;
    this.playTone({ freq, endFreq: freq * 1.12, duration: 0.045, type: 'triangle', volume: 0.045 });
  }

  playSummonCharge() {
    if (!this.isEnabled()) return;
    [220, 277.18, 329.63, 440, 554.37, 659.25].forEach((f, idx) => {
      setTimeout(() => {
        this.playTone({ freq: f, endFreq: f * 1.08, duration: 0.14, type: 'sine', volume: 0.055 });
      }, idx * 80);
    });
  }

  playClassSlam(combatClass) {
    if (!this.isEnabled()) return;
    this.playTone({ freq: 135, endFreq: 52, duration: 0.22, type: 'sawtooth', volume: 0.095 });
    setTimeout(() => this.playClassFanfare(combatClass), 60);
  }

  playRarityBurst(rarity) {
    if (!this.isEnabled()) return;
    const chords = {
      SS: [392, 493.88, 587.33, 783.99, 987.77],
      S: [329.63, 415.3, 493.88, 659.25],
      A: [293.66, 369.99, 440, 587.33],
      B: [261.63, 329.63, 392],
      C: [246.94, 293.66, 369.99],
      D: [220, 277.18, 329.63],
    };
    const notes = chords[rarity] || chords.B;
    notes.forEach((f, idx) => {
      setTimeout(() => {
        this.playTone({ freq: f, endFreq: f * 1.02, duration: 0.28, type: 'triangle', volume: 0.08 });
      }, idx * 65);
    });
  }

  playHeroSummonVoice(hero) {
    if (!hero || !this.isEnabled()) return;
    const clip = hero.voice_summon || hero.voice_ultimate;
    if (clip) {
      this.playVoiceUrl(clip);
    } else {
      this.playClassFanfare(hero.combat_class);
    }
  }

  playDiceRoll() {
    if (!this.isEnabled()) return;
    [340, 480, 390, 560].forEach((f, idx) => {
      setTimeout(() => {
        this.playTone({ freq: f, endFreq: f * 0.85, duration: 0.055, type: 'triangle', volume: 0.065 });
      }, idx * 55);
    });
  }

  playBoardHop(step = 0) {
    if (!this.isEnabled()) return;
    const freq = 420 + (step % 6) * 42;
    this.playTone({ freq, endFreq: freq * 1.25, duration: 0.075, type: 'sine', volume: 0.055 });
  }

  playTrapAlarm() {
    if (!this.isEnabled()) return;
    this.playTone({ freq: 190, endFreq: 95, duration: 0.28, type: 'sawtooth', volume: 0.11 });
    setTimeout(() => {
      this.playTone({ freq: 150, endFreq: 72, duration: 0.32, type: 'sawtooth', volume: 0.1 });
    }, 120);
  }
}

export const SoundFX = new SoundFXController();
