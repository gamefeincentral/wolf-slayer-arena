// Approved Sound & Music Engine for Wolf Slayer Arena
// Uses Nushi's approved preview_v2 (music + SFX) & preview_v3 (ambience + material footsteps) MP3s.
// iPhone Safari safe: HTML5 Audio for streaming music/ambience + Web Audio API for low-latency SFX/footsteps,
// with automatic resume after iOS backgrounding/reopen and bounded voice concurrency.

const MUSIC_MAP = {
  menu:         './audio/music/menu_theme.mp3',
  forest:       './audio/music/forest_combat.mp3',
  burning_town: './audio/music/forest_combat.mp3', // Dark Ninja Gaiden combat track for Burning Town
  base:         './audio/music/military_base_combat.mp3',
  reaper:       './audio/music/reaper_boss.mp3',
  endless:      './audio/music/endless_escalating.mp3',
};

const AMBIENCE_MAP = {
  forest:       './audio/ambience/amb_area1_forest.mp3',
  burning_town: './audio/ambience/amb_area1_forest.mp3',
  base:         './audio/ambience/amb_area2_military_base.mp3',
  reaper:       './audio/ambience/amb_area3_reaper_sanctum.mp3',
};

const SFX_GROUPS = {
  light1:       ['./audio/sfx/gs_light_slash_combo1_v1.mp3', './audio/sfx/gs_light_slash_combo1_v2.mp3'],
  light2:       ['./audio/sfx/gs_light_slash_combo2_v1.mp3', './audio/sfx/gs_light_slash_combo2_v2.mp3'],
  light3:       ['./audio/sfx/gs_light_slash_combo3_v1.mp3', './audio/sfx/gs_light_slash_combo3_v2.mp3'],
  heavy:        ['./audio/sfx/gs_heavy_slash_v1.mp3', './audio/sfx/gs_heavy_slash_v2.mp3', './audio/sfx/gs_heavy_slash_v3.mp3'],
  slam:         ['./audio/sfx/gs_ground_slam_v1.mp3', './audio/sfx/gs_ground_slam_v2.mp3'],
  hit_flesh:    ['./audio/sfx/impact_flesh_v1.mp3', './audio/sfx/impact_flesh_v2.mp3'],
  hit_heavy:    ['./audio/sfx/impact_flesh_heavy_v1.mp3', './audio/sfx/impact_armor_v1.mp3'],
  hit_armor:    ['./audio/sfx/impact_armor_v1.mp3', './audio/sfx/impact_armor_v2.mp3'],
  dismember:    ['./audio/sfx/dismember_v1.mp3', './audio/sfx/dismember_v2.mp3'],
  decap:        ['./audio/sfx/decapitation_v1.mp3'],
  dodge:        ['./audio/sfx/wolf_dodge_v1.mp3', './audio/sfx/wolf_dodge_v2.mp3'],
  perfect_dodge:['./audio/sfx/perfect_dodge_sting_v1.mp3', './audio/sfx/perfect_dodge_sting_v2.mp3'],
  throw:        ['./audio/sfx/sword_throw_v1.mp3', './audio/sfx/sword_throw_v2.mp3'],
  recall:       ['./audio/sfx/sword_recall_v1.mp3', './audio/sfx/sword_recall_v2.mp3'],
  catch:        ['./audio/sfx/sword_catch_v1.mp3', './audio/sfx/sword_catch_v2.mp3'],
  rage_howl:    ['./audio/sfx/wolf_rage_howl_v1.mp3', './audio/sfx/wolf_rage_howl_v2.mp3'],
  wolf_hurt:    ['./audio/sfx/wolf_hurt_v1.mp3', './audio/sfx/wolf_hurt_v2.mp3'],
  wolf_growl:   ['./audio/sfx/wolf_growl_v1.mp3'],
  guard_alert:  ['./audio/sfx/guard_alert_v1.mp3', './audio/sfx/guard_alert_v2.mp3'],
  g11_burst:    ['./audio/sfx/guard_g11_burst_v1.mp3', './audio/sfx/guard_g11_burst_v2.mp3'],
  sniper_shot:  ['./audio/sfx/sniper_shot_v1.mp3', './audio/sfx/sniper_shot_v2.mp3'],
  rocket_launch:['./audio/sfx/rocket_launch_v1.mp3'],
  rocket_exp:   ['./audio/sfx/rocket_explosion_v1.mp3'],
  hound_lunge:  ['./audio/sfx/cyberhound_lunge_v1.mp3'],
  ninja_swing:  ['./audio/sfx/ninja_blade_swing_v1.mp3', './audio/sfx/ninja_blade_swing_v2.mp3'],
  reaper_swing: ['./audio/sfx/reaper_scythe_swing_v1.mp3'],
  death_ninja:  ['./audio/sfx/enemy_death_ninja_v1.mp3'],
  death_guard:  ['./audio/sfx/enemy_death_guard_v1.mp3'],
  death_hound:  ['./audio/sfx/enemy_death_cyberhound_v1.mp3'],
  menu_confirm: ['./audio/sfx/menu_confirm_v1.mp3'],
  menu_back:    ['./audio/sfx/menu_back_v1.mp3'],
  pause:        ['./audio/sfx/pause.mp3'],
  victory:      ['./audio/sfx/victory_sting.mp3'],
  gameover:     ['./audio/sfx/game_over_sting.mp3'],
  reaper_intro: ['./audio/sfx/reaper_boss_intro_sting.mp3'],
  prop_wood:    ['./audio/footsteps/footstep_wood_land_v1.mp3', './audio/footsteps/footstep_wood_land_v2.mp3', './audio/footsteps/footstep_wood_land_v3.mp3'],
  prop_clay:    ['./audio/footsteps/footstep_stone_land_v1.mp3', './audio/footsteps/footstep_stone_land_v2.mp3'],
};

const MAX_ACTIVE_VOICES = 14;

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.unlocked = false;
    this.activeVoices = 0;

    // Decoded Web Audio buffers keyed by URL
    this.buffers = new Map();
    this.loading = new Map();

    // Streaming HTML5 Audio elements for seamless looping music & ambience
    this.musicEl = null;
    this.currentMusicKey = null;
    this.pendingMusicKey = 'menu';
    this.musicVolume = 0.42;

    this.ambEl = null;
    this.currentAmbKey = null;
    this.pendingAmbKey = null;
    this.ambVolume = 0.28;

    // Persistent lightweight gesture handler: unlocks on first tap AND resumes after iOS backgrounding/interruption
    const onGesture = () => {
      if (!this.unlocked || (this.ctx && this.ctx.state !== 'running') ||
          (!this.muted && this.musicEl && this.musicEl.paused)) {
        this.unlock();
      }
    };
    window.addEventListener('pointerdown', onGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', onGesture, { capture: true, passive: true });
    window.addEventListener('keydown', onGesture, { capture: true, passive: true });

    // Cleanly suspend/resume audio when iPhone Safari backgrounds and reopens the tab
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (this.musicEl && !this.musicEl.paused) this.musicEl.pause();
        if (this.ambEl && !this.ambEl.paused) this.ambEl.pause();
      } else if (this.unlocked && !this.muted) {
        if (this.ctx && this.ctx.state !== 'running') {
          this.ctx.resume().catch(() => {});
        }
        if (this.musicEl && this.musicEl.paused) this.musicEl.play().catch(() => {});
        if (this.ambEl && this.ambEl.paused) this.ambEl.play().catch(() => {});
      }
    });
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
      this.ctx.resume().catch(() => {});
    }
    const wasUnlocked = this.unlocked;
    this.unlocked = true;

    if (!wasUnlocked) {
      this._preloadCoreSfx();
    }

    if (!this.muted) {
      if (this.pendingMusicKey) {
        this._startMusicNow(this.pendingMusicKey);
      } else if (this.musicEl && this.musicEl.paused) {
        this.musicEl.play().catch(() => {});
      }
      if (this.pendingAmbKey) {
        this._startAmbienceNow(this.pendingAmbKey);
      } else if (this.ambEl && this.ambEl.paused) {
        this.ambEl.play().catch(() => {});
      }
    }
  }

  _preloadCoreSfx() {
    const core = ['light1', 'light2', 'light3', 'heavy', 'slam', 'hit_flesh', 'hit_heavy', 'hit_armor', 'dodge', 'throw', 'recall', 'catch', 'wolf_hurt', 'prop_wood', 'prop_clay'];
    for (const k of core) {
      const list = SFX_GROUPS[k];
      if (list && list[0]) this._loadBuffer(list[0]);
    }
  }

  setMuted(m) {
    this.muted = Boolean(m);
    if (this.musicEl) {
      if (this.muted) this.musicEl.pause();
      else if (this.unlocked) this.musicEl.play().catch(() => {});
    }
    if (this.ambEl) {
      if (this.muted) this.ambEl.pause();
      else if (this.unlocked) this.ambEl.play().catch(() => {});
    }
  }

  playMusic(key) {
    if (!MUSIC_MAP[key]) return;
    if (this.currentMusicKey === key && this.musicEl) {
      if (!this.muted && this.unlocked && this.musicEl.paused) {
        this.musicEl.play().catch(() => {});
      }
      return;
    }
    this.pendingMusicKey = key;
    if (this.unlocked && !this.muted) {
      this._startMusicNow(key);
    }
  }

  _startMusicNow(key) {
    const url = MUSIC_MAP[key];
    if (!url) return;
    if (this.currentMusicKey === key && this.musicEl) {
      if (!this.muted && this.musicEl.paused) this.musicEl.play().catch(() => {});
      return;
    }
    if (this.musicEl) {
      this.musicEl.pause();
      this.musicEl.currentTime = 0;
    }
    const el = new Audio(url);
    el.loop = true;
    el.preload = 'auto';
    el.volume = this.musicVolume;
    this.musicEl = el;
    this.currentMusicKey = key;
    this.pendingMusicKey = null;
    if (!this.muted) {
      el.play().catch(() => {});
    }
  }

  playAmbience(key) {
    if (!key || !AMBIENCE_MAP[key]) {
      this.pendingAmbKey = null;
      this.currentAmbKey = null;
      if (this.ambEl) {
        this.ambEl.pause();
        this.ambEl = null;
      }
      return;
    }
    if (this.currentAmbKey === key && this.ambEl) {
      if (!this.muted && this.unlocked && this.ambEl.paused) {
        this.ambEl.play().catch(() => {});
      }
      return;
    }
    this.pendingAmbKey = key;
    if (this.unlocked && !this.muted) {
      this._startAmbienceNow(key);
    }
  }

  _startAmbienceNow(key) {
    const url = AMBIENCE_MAP[key];
    if (!url) return;
    if (this.currentAmbKey === key && this.ambEl) {
      if (!this.muted && this.ambEl.paused) this.ambEl.play().catch(() => {});
      return;
    }
    if (this.ambEl) {
      this.ambEl.pause();
      this.ambEl.currentTime = 0;
    }
    const el = new Audio(url);
    el.loop = true;
    el.preload = 'auto';
    el.volume = this.ambVolume;
    this.ambEl = el;
    this.currentAmbKey = key;
    this.pendingAmbKey = null;
    if (!this.muted) {
      el.play().catch(() => {});
    }
  }

  _loadBuffer(url) {
    if (!this.ctx) return Promise.resolve(null);
    if (this.buffers.has(url)) return Promise.resolve(this.buffers.get(url));
    if (this.loading.has(url)) return this.loading.get(url);

    const p = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.arrayBuffer();
      })
      .then((arr) => this.ctx.decodeAudioData(arr))
      .then((buf) => {
        this.buffers.set(url, buf);
        this.loading.delete(url);
        return buf;
      })
      .catch(() => {
        this.loading.delete(url);
        return null;
      });
    this.loading.set(url, p);
    return p;
  }

  _playUrl(url, volume = 0.65, pitchJitter = 0.06, baseRate = 1.0) {
    if (this.muted || !this.unlocked) return;
    if (this.activeVoices >= MAX_ACTIVE_VOICES) return;
    if (this.ctx) {
      if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
        this.ctx.resume().catch(() => {});
      }
      const buf = this.buffers.get(url);
      if (buf) {
        try {
          const src = this.ctx.createBufferSource();
          src.buffer = buf;
          src.playbackRate.value = baseRate + (pitchJitter > 0 ? (Math.random() * 2 - 1) * pitchJitter : 0);
          const g = this.ctx.createGain();
          g.gain.value = volume;
          src.connect(g);
          g.connect(this.ctx.destination);
          this.activeVoices++;
          src.onended = () => {
            this.activeVoices = Math.max(0, this.activeVoices - 1);
            try { src.disconnect(); g.disconnect(); } catch (_) {}
          };
          src.start(0);
          return;
        } catch (_) {}
      } else {
        this._loadBuffer(url);
      }
    }
    try {
      const a = new Audio(url);
      a.volume = Math.min(1, volume);
      a.play().catch(() => {});
    } catch (_) {}
  }

  _playGroup(groupKey, volume = 0.65, pitchJitter = 0.06, baseRate = 1.0) {
    const list = SFX_GROUPS[groupKey];
    if (!list || list.length === 0) return;
    const url = list[Math.floor(Math.random() * list.length)];
    this._playUrl(url, volume, pitchJitter, baseRate);
  }

  // ---- Combat & Game SFX API ----

  playSlash(comboStep = 1, rage = false) {
    const key = comboStep === 1 ? 'light1' : comboStep === 2 ? 'light2' : 'light3';
    this._playGroup(key, rage ? 0.78 : 0.64, 0.07);
  }

  playHeavySlash(isSlam = false) {
    this._playGroup(isSlam ? 'slam' : 'heavy', isSlam ? 0.84 : 0.74, 0.06);
  }

  playHit(heavy = false, rage = false) {
    this._playGroup(heavy ? 'hit_heavy' : 'hit_flesh', rage ? 0.82 : heavy ? 0.74 : 0.60, 0.08);
  }

  playPropBreak(kind = 'wood') {
    if (kind === 'clay' || kind === 'pot') {
      this._playGroup('prop_clay', 0.68, 0.12, 1.32);
      this._playGroup('hit_armor', 0.34, 0.10, 1.45);
    } else if (kind === 'stall' || kind === 'cart') {
      this._playGroup('slam', 0.56, 0.08, 1.15);
      this._playGroup('prop_wood', 0.72, 0.12, 0.85);
    } else {
      this._playGroup('prop_wood', 0.70, 0.14, 0.92);
      this._playGroup('hit_armor', 0.40, 0.10, 0.82);
    }
  }

  playDismember(isDecap = false) {
    this._playGroup(isDecap ? 'decap' : 'dismember', 0.82, 0.05);
  }

  playDodge(perfect = false) {
    this._playGroup('dodge', 0.56, 0.06);
    if (perfect) this._playGroup('perfect_dodge', 0.78, 0.03);
  }

  playThrow(isRecall = false) {
    this._playGroup(isRecall ? 'recall' : 'throw', 0.68, 0.05);
  }

  playCatch() {
    this._playGroup('catch', 0.66, 0.05);
  }

  playRageHowl() {
    this._playGroup('rage_howl', 0.85, 0.04);
  }

  playGuardAlert() {
    this._playGroup('guard_alert', 0.50, 0.07);
  }

  playPlayerHurt() {
    this._playGroup('wolf_hurt', 0.72, 0.06);
  }

  playEnemyShot(type = 'g11') {
    if (type === 'sniper') this._playGroup('sniper_shot', 0.72, 0.04);
    else if (type === 'rocket') this._playGroup('rocket_launch', 0.76, 0.04);
    else this._playGroup('g11_burst', 0.55, 0.06);
  }

  playEnemyDeath(arch = 'ninja') {
    if (arch === 'cyber_hound') this._playGroup('death_hound', 0.66, 0.06);
    else if (arch.startsWith('guard') || arch === 'sniper') this._playGroup('death_guard', 0.64, 0.06);
    else this._playGroup('death_ninja', 0.64, 0.06);
  }

  playFootstep(material = 'stone', action = 'run') {
    const mat = ['grass', 'dirt', 'stone', 'wood', 'metal'].includes(material) ? material : 'stone';
    const act = ['walk', 'run', 'land'].includes(action) ? action : 'run';
    const v = 1 + Math.floor(Math.random() * 3);
    const url = `./audio/footsteps/footstep_${mat}_${act}_v${v}.mp3`;
    const vol = act === 'land' ? 0.56 : act === 'run' ? 0.38 : 0.28;
    this._playUrl(url, vol, 0.07);
  }

  playSting(name) {
    if (SFX_GROUPS[name]) this._playGroup(name, 0.70, 0.0);
  }

  getDebugState() {
    return {
      unlocked: this.unlocked,
      muted: this.muted,
      ctxState: this.ctx ? this.ctx.state : 'none',
      activeVoices: this.activeVoices,
      musicKey: this.currentMusicKey,
      pendingMusicKey: this.pendingMusicKey,
      musicPaused: this.musicEl ? this.musicEl.paused : true,
      musicReadyState: this.musicEl ? this.musicEl.readyState : 0,
      musicSrc: this.musicEl ? this.musicEl.src : null,
      ambKey: this.currentAmbKey,
      ambPaused: this.ambEl ? this.ambEl.paused : true,
      ambReadyState: this.ambEl ? this.ambEl.readyState : 0,
      decodedBuffers: this.buffers.size,
    };
  }
}

export const sound = new SoundEngine();
