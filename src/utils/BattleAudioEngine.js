import { SaveManager } from './SaveManager.js';

// Studio-Grade 4-Layer Orchestral + Foley Battle Audio Engine
// Layer 1: Real Orchestral MP3 Soundtracks (lobby_theme, battle_epic, boss_epic) + Terrain Wind/Fire
// Layer 2: Reverberant Class-Specific Weapon Foley & Impacts (zero raw Sega chiptune!)
// Layer 3: Formant-Synthesized Warrior Grunts ("Хаа!", "Уухай!", "Хөөх!")
// Layer 4: Ducking + Ducked Peak Voice Lines & Heroic War Horn
class BattleAudioController {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.ambientBus = null;
    this.sfxBus = null;
    this.reverbSend = null;
    this.convolver = null;
    this.voiceBus = null;

    this.noiseBuffer = null;
    this.ambientSource = null;
    this.ambientFilter = null;
    this.ambientLfo = null;
    this.isAmbientRunning = false;

    this.musicEl = null;
    this.musicTrackUrl = null;
    this.musicBaseVolume = 0.44;
    this.duckTimeout = null;
    this.isDucked = false;
    this.lastGruntAt = 0;
    this.activeVoiceEl = null;
    this.unlockBound = false;
  }

  isEnabled() {
    return SaveManager.load().soundEnabled !== false;
  }

  bindAutoplayUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    const resumePending = () => {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.isEnabled() && this.musicEl && this.musicEl.paused && this.musicTrackUrl) {
        this.musicEl.play().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', resumePending, { passive: true });
    window.addEventListener('keydown', resumePending, { passive: true });
  }

  createHallImpulse(ctx, seconds = 1.15, decay = 2.6) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const impulse = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i += 1) {
        const t = i / len;
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // Soft low-pass damping on tail so reverb feels like a warm stone canyon, never metallic
        lp = lp * 0.68 + white * 0.32;
        data[i] = lp * env;
      }
    }
    return impulse;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    this.bindAutoplayUnlock();

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(20, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(5, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.005, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.2, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.95, this.ctx.currentTime);
      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      // Stereo Canyon Reverb Bus (makes every weapon clash, horn, and grunt sound rich & live!)
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.createHallImpulse(this.ctx, 1.15, 2.7);
      const revReturn = this.ctx.createGain();
      revReturn.gain.setValueAtTime(0.32, this.ctx.currentTime);
      this.convolver.connect(revReturn);
      revReturn.connect(this.compressor);

      // Layer 1 Bus (Terrain wind & fire)
      this.ambientBus = this.ctx.createGain();
      this.ambientBus.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.ambientBus.connect(this.compressor);

      // Layer 2 & 3 Bus (Weapon SFX + Grunts — routed dry + hall reverb)
      this.sfxBus = this.ctx.createGain();
      this.sfxBus.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.sfxBus.connect(this.compressor);

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.setValueAtTime(0.55, this.ctx.currentTime);
      this.sfxBus.connect(this.reverbSend);
      this.reverbSend.connect(this.convolver);

      // Layer 4 Bus (Hero Voice & War Horns — warm canyon echo)
      this.voiceBus = this.ctx.createGain();
      this.voiceBus.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.voiceBus.connect(this.compressor);
      this.voiceBus.connect(this.convolver);

      // Smooth pink/brown noise buffer (zero harsh static)
      const sampleRate = this.ctx.sampleRate;
      const length = sampleRate * 2;
      const buf = this.ctx.createBuffer(1, length, sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i += 1) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.25) * 0.6));
      }
      this.noiseBuffer = buf;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // =====================================================================
  // LAYER 1: Real Orchestral Soundtrack + Terrain Wind / Fire Ambience
  // =====================================================================
  playMusicTrack(url, baseVolume = 0.44) {
    if (typeof window === 'undefined') return;
    this.ensureContext();
    this.musicBaseVolume = baseVolume;

    if (!this.isEnabled()) {
      this.stopMusicTrack();
      return;
    }

    if (this.musicEl && this.musicTrackUrl === url) {
      this.musicEl.volume = this.isDucked ? baseVolume * 0.25 : baseVolume;
      if (this.musicEl.paused) {
        this.musicEl.play().catch(() => {});
      }
      return;
    }

    this.stopMusicTrack();
    try {
      const el = new Audio(url);
      el.loop = true;
      el.volume = baseVolume;
      this.musicEl = el;
      this.musicTrackUrl = url;
      el.play().catch(() => {});
    } catch {
      // Ignore audio load errors cleanly
    }
  }

  stopMusicTrack() {
    if (this.musicEl) {
      try {
        this.musicEl.pause();
        this.musicEl.currentTime = 0;
      } catch {
        // Ignore
      }
      this.musicEl = null;
      this.musicTrackUrl = null;
    }
  }

  startLobbyMusic() {
    this.stopTerrainBed();
    this.playMusicTrack('/audio/music/lobby_theme.mp3', 0.34);
  }

  startBattleAmbience(stageConfig = null, mode = 'CAMPAIGN') {
    this.stopTerrainBed();
    if (!this.isEnabled()) {
      this.stopMusicTrack();
      return;
    }

    const isBoss =
      mode === 'WORLD_BOSS' ||
      stageConfig?.stage_id === 12 ||
      stageConfig?.stage_id === 6 ||
      Boolean(stageConfig?.boss_dialogue?.length);
    const musicUrl = isBoss ? '/audio/music/boss_epic.mp3' : '/audio/music/battle_epic.mp3';
    this.playMusicTrack(musicUrl, 0.44);

    // Layer subtle organic terrain wind / siege crackle underneath the orchestra
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    this.isAmbientRunning = true;
    const now = ctx.currentTime;
    this.ambientBus.gain.cancelScheduledValues(now);
    this.ambientBus.gain.setValueAtTime(0.01, now);
    this.ambientBus.gain.linearRampToValueAtTime(0.95, now + 0.4);

    const terrainId = stageConfig?.terrain?.id || '';
    const isIcy = terrainId === 'alpine_ice' || terrainId === 'winter';
    const isSiegeFire = ['great_wall', 'siege', 'world_boss', 'conquest'].includes(terrainId);

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isIcy ? 640 : isSiegeFire ? 290 : 410, now);
    filter.Q.setValueAtTime(isIcy ? 2.2 : 1.0, now);

    const ambGain = ctx.createGain();
    ambGain.gain.setValueAtTime(0.036, now);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(isIcy ? 0.25 : 0.16, now);
    lfoGain.gain.setValueAtTime(isIcy ? 260 : 150, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    src.connect(filter);
    filter.connect(ambGain);
    ambGain.connect(this.ambientBus);
    src.start(now);
    lfo.start(now);

    this.ambientSource = src;
    this.ambientFilter = filter;
    this.ambientLfo = lfo;
  }

  stopTerrainBed() {
    this.isAmbientRunning = false;
    try {
      this.ambientSource?.stop();
      this.ambientSource?.disconnect();
    } catch {
      // Ignore
    }
    try {
      this.ambientLfo?.stop();
      this.ambientLfo?.disconnect();
    } catch {
      // Ignore
    }
    this.ambientSource = null;
    this.ambientFilter = null;
    this.ambientLfo = null;
  }

  stopBattleAmbience() {
    this.stopTerrainBed();
    this.stopMusicTrack();
  }

  // =====================================================================
  // LAYER 2: Reverberant Cinema-Style Weapon Foley & Impacts
  // =====================================================================
  triggerNoiseBurst(duration = 0.08, centerHz = 1200, q = 1.5, volume = 0.1, dest = null, endHz = null) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(centerHz, t);
    if (endHz) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(55, endHz), t + duration);
    }
    filter.Q.setValueAtTime(q, t);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest || this.sfxBus);
    src.start(t);
    src.stop(t + duration + 0.03);
  }

  playTone({ freq = 440, endFreq = 220, duration = 0.14, type = 'triangle', volume = 0.08, delay = 0, bus = null, cutoff = 2800 }) {
    if (!this.isEnabled()) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(25, freq), t);
      if (endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(25, endFreq), t + duration);
      }

      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(cutoff, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(volume, t + Math.min(0.015, duration * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

      osc.connect(flt);
      flt.connect(gain);
      gain.connect(bus || this.sfxBus);
      osc.start(t);
      osc.stop(t + duration + 0.03);
    } catch {
      // Ignore
    }
  }

  playClassAttackSFX(combatClass = 'Swordsman') {
    if (!this.isEnabled()) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    switch (combatClass) {
      case 'Swordsman': {
        // Heavy blade wind slice + layered steel ring
        this.triggerNoiseBurst(0.14, 1800, 1.3, 0.14, this.sfxBus, 4200);
        this.playTone({ freq: 1420, endFreq: 1360, duration: 0.25, type: 'sine', volume: 0.07, delay: 0.04, cutoff: 3400 });
        this.playTone({ freq: 2180, endFreq: 2110, duration: 0.2, type: 'sine', volume: 0.045, delay: 0.04, cutoff: 3600 });
        break;
      }
      case 'Tank': {
        // Massive iron shield thump + low brass resonance
        this.playTone({ freq: 135, endFreq: 42, duration: 0.22, type: 'sine', volume: 0.16, cutoff: 420 });
        this.triggerNoiseBurst(0.11, 520, 1.0, 0.14, this.sfxBus, 180);
        this.playTone({ freq: 760, endFreq: 710, duration: 0.26, type: 'triangle', volume: 0.055, delay: 0.03, cutoff: 1400 });
        break;
      }
      case 'Archer': {
        // Bowstring tension snap + crisp feathered arrow air-whoosh
        this.playTone({ freq: 210, endFreq: 118, duration: 0.11, type: 'triangle', volume: 0.09, cutoff: 950 });
        this.triggerNoiseBurst(0.19, 3200, 2.8, 0.12, this.sfxBus, 950);
        break;
      }
      case 'Cavalry': {
        // Thundering hooves + warm horse call
        [0, 0.08, 0.16].forEach((d, idx) => {
          this.playTone({ freq: 98 - idx * 6, endFreq: 40, duration: 0.11, type: 'sine', volume: 0.15, delay: d, cutoff: 360 });
          setTimeout(() => this.triggerNoiseBurst(0.05, 240, 1.0, 0.08, this.sfxBus), d * 1000);
        });
        this.playTone({ freq: 620, endFreq: 980, duration: 0.12, type: 'triangle', volume: 0.038, delay: 0.05, cutoff: 1800 });
        this.playTone({ freq: 980, endFreq: 490, duration: 0.2, type: 'sine', volume: 0.04, delay: 0.17, cutoff: 1600 });
        break;
      }
      case 'Support': {
        // Siege cannon blast: sharp flint crack + deep earth-shaking sub boom
        this.triggerNoiseBurst(0.07, 1600, 0.9, 0.17, this.sfxBus, 380);
        this.playTone({ freq: 96, endFreq: 28, duration: 0.48, type: 'sine', volume: 0.2, delay: 0.02, cutoff: 320 });
        this.triggerNoiseBurst(0.35, 190, 0.8, 0.16, this.sfxBus, 65);
        break;
      }
      case 'Healer': {
        // Resonant Himalayan singing bowl / sacred bells + spring water sparkle
        [659.25, 987.77, 1318.5].forEach((f, idx) => {
          this.playTone({ freq: f, endFreq: f, duration: 0.45, type: 'sine', volume: 0.055, delay: idx * 0.055, cutoff: 3200 });
        });
        this.triggerNoiseBurst(0.22, 3600, 2.4, 0.045, this.sfxBus, 5000);
        break;
      }
      case 'Strategist': {
        // Parchment snap + deep bronze war gong
        this.triggerNoiseBurst(0.08, 2200, 1.8, 0.08, this.sfxBus, 800);
        this.playTone({ freq: 196, endFreq: 192, duration: 0.55, type: 'triangle', volume: 0.09, delay: 0.04, cutoff: 900 });
        this.playTone({ freq: 392, endFreq: 386, duration: 0.42, type: 'sine', volume: 0.06, delay: 0.04, cutoff: 1400 });
        break;
      }
      case 'Spearman': {
        this.triggerNoiseBurst(0.12, 1400, 1.9, 0.13, this.sfxBus, 520);
        this.playTone({ freq: 880, endFreq: 520, duration: 0.14, type: 'triangle', volume: 0.07, delay: 0.04, cutoff: 1900 });
        break;
      }
      case 'Assassin': {
        this.triggerNoiseBurst(0.06, 3800, 2.8, 0.1, this.sfxBus, 1500);
        setTimeout(() => {
          this.triggerNoiseBurst(0.06, 4300, 3.0, 0.1, this.sfxBus, 1800);
        }, 65);
        break;
      }
      default:
        this.playTone({ freq: 180, endFreq: 60, duration: 0.16, type: 'triangle', volume: 0.11, cutoff: 700 });
    }
  }

  playClassImpactSFX(attackerClass = 'Swordsman', defenderClass = 'Swordsman', isCrit = false) {
    if (!this.isEnabled()) return;
    // Heavy chest punch sub
    this.playTone({ freq: isCrit ? 128 : 108, endFreq: 34, duration: isCrit ? 0.26 : 0.16, type: 'sine', volume: isCrit ? 0.2 : 0.13, cutoff: 340 });
    this.triggerNoiseBurst(isCrit ? 0.14 : 0.07, isCrit ? 1200 : 750, 1.0, isCrit ? 0.15 : 0.1, this.sfxBus, 240);

    if (attackerClass === 'Archer') {
      this.playTone({ freq: 155, endFreq: 72, duration: 0.09, type: 'triangle', volume: 0.09, cutoff: 800 });
    } else if (defenderClass === 'Tank' || defenderClass === 'Swordsman') {
      this.playTone({ freq: 1180, endFreq: 1120, duration: 0.18, type: 'sine', volume: 0.06, cutoff: 2600 });
    }
    if (isCrit) {
      // Dramatic brass sting / thunder crack on CRIT
      this.playTone({ freq: 293.66, endFreq: 146.83, duration: 0.28, type: 'triangle', volume: 0.09, cutoff: 1300 });
    }
  }

  playTankGuardSFX() {
    if (!this.isEnabled()) return;
    this.playTone({ freq: 120, endFreq: 48, duration: 0.2, type: 'sine', volume: 0.15, cutoff: 420 });
    this.playTone({ freq: 840, endFreq: 790, duration: 0.24, type: 'sine', volume: 0.07, cutoff: 2200 });
  }

  // =====================================================================
  // LAYER 3: Short Formant-Synthesized Combat Grunts ("Хаа!", "Уухай!")
  // =====================================================================
  isFemaleHero(hero) {
    const name = `${hero?.name_mn || ''} ${hero?.name_en || ''}`.toLowerCase();
    return /хатан|үжин|эх|охин|гүнж|мария|жанна|клеопатра|томоэ|мулан|боудикка|borte|mandukhai|hoelun|queen|joan|mulan|cleopatra|tomoe|boudica/i.test(
      name
    );
  }

  playCombatGrunt(hero, type = 'ATTACK') {
    if (!this.isEnabled()) return;
    const nowMs = Date.now();
    if (nowMs - this.lastGruntAt < 250) return;
    this.lastGruntAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.sfxBus) return;
    const t = ctx.currentTime;

    const idNum = parseInt(String(hero?.card_id || 'HC001').replace(/\D/g, ''), 10) || 1;
    const female = this.isFemaleHero(hero);
    const basePitch = female ? 215 + (idNum % 7) * 7 : 108 + (idNum % 9) * 5;

    const variant = type === 'HIT' ? 2 : idNum % 2;
    const dur = variant === 1 ? 0.36 : variant === 0 ? 0.27 : 0.21;

    this.triggerNoiseBurst(0.055, female ? 1700 : 1150, 1.4, 0.045, this.sfxBus);

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    if (variant === 1) {
      osc.frequency.setValueAtTime(basePitch * 0.96, t);
      osc.frequency.linearRampToValueAtTime(basePitch * 1.16, t + 0.14);
      osc.frequency.exponentialRampToValueAtTime(basePitch * 0.86, t + dur);
    } else if (variant === 0) {
      osc.frequency.setValueAtTime(basePitch * 1.1, t);
      osc.frequency.exponentialRampToValueAtTime(basePitch * 0.8, t + dur);
    } else {
      osc.frequency.setValueAtTime(basePitch * 0.98, t);
      osc.frequency.exponentialRampToValueAtTime(basePitch * 0.72, t + dur);
    }

    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.Q.setValueAtTime(4.8, t);
    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.Q.setValueAtTime(5.8, t);

    if (variant === 1) {
      f1.frequency.setValueAtTime(340, t);
      f1.frequency.linearRampToValueAtTime(710, t + 0.14);
      f1.frequency.linearRampToValueAtTime(320, t + dur);
      f2.frequency.setValueAtTime(760, t);
      f2.frequency.linearRampToValueAtTime(1220, t + 0.14);
      f2.frequency.linearRampToValueAtTime(1980, t + dur);
    } else if (variant === 0) {
      f1.frequency.setValueAtTime(female ? 810 : 680, t);
      f2.frequency.setValueAtTime(female ? 1340 : 1140, t);
    } else {
      f1.frequency.setValueAtTime(500, t);
      f2.frequency.setValueAtTime(1010, t);
    }

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, t);
    env.gain.linearRampToValueAtTime(0.105, t + 0.035);
    env.gain.exponentialRampToValueAtTime(0.001, t + dur);

    osc.connect(f1);
    osc.connect(f2);
    f1.connect(env);
    f2.connect(env);
    env.connect(this.sfxBus);

    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  // =====================================================================
  // LAYER 4: Peak Moment Voices + Smooth Music Ducking + Cinematic Horns
  // =====================================================================
  duckAmbient(durationMs = 2100) {
    const ctx = this.ensureContext();
    this.isDucked = true;

    if (this.duckTimeout) {
      clearTimeout(this.duckTimeout);
      this.duckTimeout = null;
    }

    if (this.musicEl) {
      this.musicEl.volume = this.musicBaseVolume * 0.24;
    }

    if (ctx && this.ambientBus) {
      const now = ctx.currentTime;
      this.ambientBus.gain.cancelScheduledValues(now);
      this.ambientBus.gain.setValueAtTime(this.ambientBus.gain.value || 0.95, now);
      this.ambientBus.gain.linearRampToValueAtTime(0.2, now + 0.12);
    }

    this.duckTimeout = setTimeout(() => {
      this.isDucked = false;
      if (this.musicEl) {
        this.musicEl.volume = this.musicBaseVolume;
      }
      if (this.ctx && this.ambientBus) {
        const restoreAt = this.ctx.currentTime;
        this.ambientBus.gain.cancelScheduledValues(restoreAt);
        this.ambientBus.gain.linearRampToValueAtTime(this.isAmbientRunning ? 0.95 : 1.0, restoreAt + 0.45);
      }
    }, durationMs);
  }

  playUltimateSurge() {
    if (!this.isEnabled()) return;
    // Deep cinematic sub drop + warm Mongolian brass fifth swell through hall reverb
    this.playTone({ freq: 110, endFreq: 32, duration: 0.55, type: 'sine', volume: 0.22, bus: this.voiceBus, cutoff: 340 });
    this.playTone({ freq: 146.83, endFreq: 146.83, duration: 0.5, type: 'triangle', volume: 0.09, delay: 0.05, bus: this.voiceBus, cutoff: 1200 });
    this.playTone({ freq: 220, endFreq: 220, duration: 0.5, type: 'triangle', volume: 0.075, delay: 0.08, bus: this.voiceBus, cutoff: 1500 });
  }

  playVictoryFanfare() {
    if (!this.isEnabled()) return;
    // Majestic D-major/heroic brass triad fanfare with deep taiko bloom
    this.playTone({ freq: 98, endFreq: 38, duration: 0.65, type: 'sine', volume: 0.2, bus: this.voiceBus, cutoff: 350 });
    [293.66, 369.99, 440, 587.33].forEach((f, idx) => {
      this.playTone({ freq: f, endFreq: f, duration: 0.58, type: 'triangle', volume: 0.085, delay: idx * 0.12, bus: this.voiceBus, cutoff: 1900 });
    });
  }

  playDefeatTheme() {
    if (!this.isEnabled()) return;
    [293.66, 261.63, 220, 174.61].forEach((f, idx) => {
      this.playTone({ freq: f, endFreq: f * 0.96, duration: 0.48, type: 'triangle', volume: 0.07, delay: idx * 0.15, bus: this.voiceBus, cutoff: 1100 });
    });
  }

  playPeakVoice(hero, kind = 'ULTIMATE') {
    if (!hero || !this.isEnabled()) return;
    this.ensureContext();
    this.duckAmbient(2200);

    const clip =
      kind === 'VICTORY'
        ? hero.voice_victory || hero.voice_summon
        : kind === 'SUMMON'
        ? hero.voice_summon || hero.voice_ultimate
        : hero.voice_ultimate || hero.voice_summon;

    if (clip) {
      try {
        if (this.activeVoiceEl) {
          this.activeVoiceEl.pause();
          this.activeVoiceEl = null;
        }
        const audio = new Audio(clip);
        audio.volume = 0.95;
        this.activeVoiceEl = audio;
        audio.play().catch(() => {});
        return;
      } catch {
        // Fallback below
      }
    }

    // Heroic War Horn + Battle Shout for heroes without a studio .wav clip
    this.playTone({ freq: 146.83, endFreq: 220, duration: 0.45, type: 'triangle', volume: 0.095, bus: this.voiceBus, cutoff: 1200 });
    this.playTone({ freq: 293.66, endFreq: 440, duration: 0.48, type: 'sine', volume: 0.075, delay: 0.08, bus: this.voiceBus, cutoff: 1600 });
    this.playCombatGrunt(hero, 'ATTACK');
  }
}

export const BattleAudio = new BattleAudioController();
