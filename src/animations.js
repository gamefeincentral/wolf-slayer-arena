import * as THREE from 'three';

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Reusable scratch objects (zero per-frame GC allocation for mobile 60fps)
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');
const _q = new THREE.Quaternion();

/**
 * Procedural bone-layering animator for Nushi's armored_wolf.glb rig.
 * Applied AFTER wolfMixer.update(dt) each frame so GLB stays 100% untouched.
 *
 * Bone local axes in armored_wolf.glb (rest pose identity):
 *   +Z = forward, +Y = up, +X = left, -X = right
 *   +rotX = pitch nose/front DOWN, -rotX = pitch UP
 *   +rotY = yaw LEFT,              -rotY = yaw RIGHT
 *   +rotZ = roll right-down,       -rotZ = roll left-down
 */
export class WolfAnimator {
  constructor(wolfScene) {
    this.bones = {};
    wolfScene.traverse((o) => {
      if (!o.isBone) return;
      this.bones[o.name] = o;
    });

    // Transient procedural overlays (non-blocking)
    this.hitTimer = 0;
    this.hitDuration = 0.28;
    this.hitDir = 1;

    this.throwTimer = 0;
    this.throwDuration = 0.30;

    this.recallTimer = 0;
    this.recallDuration = 0.26;

    // Smooth turn-banking & idle look-around state
    this.smoothedTurn = 0;
    this.prevYaw = null;
    this.idleElapsed = 0;
    this.nextIdleVarAt = 4.2;
    this.idleVarPlaying = false;
    this.headLookYaw = 0;
  }

  triggerHit(dirSign = 1) {
    this.hitTimer = this.hitDuration;
    this.hitDir = dirSign >= 0 ? 1 : -1;
  }

  triggerThrow() {
    this.throwTimer = this.throwDuration;
  }

  triggerRecall() {
    this.recallTimer = this.recallDuration;
  }

  /**
   * Add a local Euler rotation delta onto a named bone (after mixer update).
   */
  _getBone(name) {
    return this.bones[name] || this.bones[name.replace(/\./g, '')];
  }

  _addRot(name, rx, ry, rz) {
    const b = this._getBone(name);
    if (!b) return;
    _euler.set(rx, ry, rz, 'YXZ');
    _q.setFromEuler(_euler);
    b.quaternion.multiply(_q);
  }

  _addPos(name, dx, dy, dz) {
    const b = this._getBone(name);
    if (!b) return;
    b.position.x += dx;
    b.position.y += dy;
    b.position.z += dz;
  }

  /**
   * Called once per frame AFTER wolfMixer.update(dt).
   * ctx: {
   *   dt, elapsed, yaw, moveMag, isDashing, dashDirLocalX,
   *   attackType, attackT, execType, execT,
   *   lookTargetYawOffset, rageActive,
   *   playIdleVariation: () => void
   * }
   */
  apply(ctx) {
    const {
      dt,
      elapsed,
      yaw,
      moveMag,
      isDashing,
      dashDirLocalX = 0,
      attackType,
      attackT = 0,
      execType,
      execT = 0,
      lookTargetYawOffset = 0,
      rageActive = false,
      isAirborne = false,
      vy = 0,
      playIdleVariation,
    } = ctx;

    // Track yaw rate for natural turn-banking while running
    if (this.prevYaw === null) this.prevYaw = yaw;
    let dYaw = yaw - this.prevYaw;
    while (dYaw > Math.PI) dYaw -= Math.PI * 2;
    while (dYaw < -Math.PI) dYaw += Math.PI * 2;
    this.prevYaw = yaw;
    const turnRate = dt > 0.0001 ? THREE.MathUtils.clamp(dYaw / dt, -7, 7) : 0;
    this.smoothedTurn = lerp(this.smoothedTurn, turnRate, Math.min(1, dt * 10));

    // Decrement transient overlays
    if (this.hitTimer > 0) this.hitTimer = Math.max(0, this.hitTimer - dt);
    if (this.throwTimer > 0) this.throwTimer = Math.max(0, this.throwTimer - dt);
    if (this.recallTimer > 0) this.recallTimer = Math.max(0, this.recallTimer - dt);

    // 1. Executions take top priority
    if (execType === 'armed') {
      this._applyExecArmed(execT);
      return;
    }
    if (execType === 'unarmed') {
      this._applyExecUnarmed(execT);
      return;
    }

    // 2. Attack animations
    if (attackType) {
      this.idleElapsed = 0;
      this._applyAttack(attackType, attackT);
    } else if (isDashing) {
      this.idleElapsed = 0;
      this._applyDodge(dashDirLocalX);
    } else if (isAirborne) {
      this.idleElapsed = 0;
      this._applyAirborne(vy, elapsed);
    } else if (moveMag > 0.08) {
      this.idleElapsed = 0;
      this._applyLocomotion(moveMag, rageActive, elapsed);
    } else {
      // Idle variation + subtle alert head tracking
      this.idleElapsed += dt;
      if (this.idleElapsed >= this.nextIdleVarAt && playIdleVariation) {
        this.idleElapsed = 0;
        this.nextIdleVarAt = 5.5 + Math.random() * 3.5;
        playIdleVariation();
      }
      const targetLook = THREE.MathUtils.clamp(lookTargetYawOffset, -0.55, 0.55);
      this.headLookYaw = lerp(this.headLookYaw, targetLook, Math.min(1, dt * 5));
      this._addRot('neck1', rageActive ? 0.08 : 0.0, this.headLookYaw * 0.45, 0);
      this._addRot('head', rageActive ? -0.05 : 0.0, this.headLookYaw * 0.55, 0);
      const earTwitch = Math.sin(elapsed * 2.3) > 0.94 ? 0.14 : 0;
      this._addRot('ear.L', -0.05 - (rageActive ? 0.25 : 0), 0, earTwitch);
      this._addRot('ear.R', -0.05 - (rageActive ? 0.25 : 0), 0, -earTwitch * 0.6);
    }

    // 3. Additive overlays (throw, recall, hit flinch)
    if (this.throwTimer > 0) {
      const t = 1 - this.throwTimer / this.throwDuration;
      this._applyThrow(t);
    }
    if (this.recallTimer > 0) {
      const t = 1 - this.recallTimer / this.recallDuration;
      this._applyRecall(t);
    }
    if (this.hitTimer > 0) {
      const t = 1 - this.hitTimer / this.hitDuration;
      this._applyHitReaction(t);
    }
  }

  _applyLocomotion(moveMag, rageActive, elapsed) {
    const bank = THREE.MathUtils.clamp(this.smoothedTurn * 0.055 * moveMag, -0.28, 0.28);
    // Lean body into turns, extend head forward when sprinting
    this._addRot('hips', 0.04 * moveMag, bank * 0.35, -bank * 0.85);
    this._addRot('spine2', 0.03 * moveMag, bank * 0.55, -bank * 0.35);
    this._addRot('chest', 0.04 * moveMag, bank * 0.45, 0);
    this._addRot('neck1', 0.08 * moveMag + (rageActive ? 0.1 : 0), bank * 0.55, 0);
    this._addRot('head', -0.07 * moveMag, bank * 0.35, bank * 0.25);
    // Ears pinned back slightly at full sprint
    const pin = 0.22 * moveMag + (rageActive ? 0.25 : 0);
    this._addRot('ear.L', -pin, 0, -0.15 * moveMag);
    this._addRot('ear.R', -pin, 0, 0.15 * moveMag);
    // Tail trails counter to bank
    const tailSway = -bank * 0.9 + Math.sin(elapsed * 12) * 0.06 * moveMag;
    this._addRot('tail1', 0.12 * moveMag, tailSway, 0);
    this._addRot('tail2', 0.08 * moveMag, tailSway * 0.7, 0);
  }

  _applyDodge(dashDirLocalX) {
    const lean = THREE.MathUtils.clamp(dashDirLocalX * 0.35, -0.35, 0.35);
    this._addPos('hips', 0, -0.08, 0.05);
    this._addRot('hips', 0.14, 0, lean);
    this._addRot('spine2', 0.10, -lean * 0.3, 0);
    this._addRot('chest', 0.08, 0, 0);
    this._addRot('neck1', 0.18, 0, 0);
    this._addRot('head', -0.20, 0, -lean * 0.4);
    this._addRot('ear.L', -0.52, 0, -0.25);
    this._addRot('ear.R', -0.52, 0, 0.25);
    this._addRot('clavicle.L', -0.30, 0, 0);
    this._addRot('clavicle.R', -0.30, 0, 0);
    this._addRot('rearUpr.L', 0.35, 0, 0);
    this._addRot('rearUpr.R', 0.35, 0, 0);
    this._addRot('tail1', 0.35, -lean * 0.8, 0);
  }

  _applyAirborne(vy, elapsed) {
    // Rising: upward leap stretch; Falling: forepaws reach down to catch landing
    const rise = clamp01((vy + 2) / 14);
    const fall = 1 - rise;
    const pitch = lerp(0.32, -0.42, rise);
    this._addPos('hips', 0, 0.04 * rise, 0.03);
    this._addRot('hips', pitch * 0.55, 0, 0);
    this._addRot('spine2', pitch * 0.45, 0, 0);
    this._addRot('chest', pitch * 0.55, 0, 0);
    this._addRot('neck1', lerp(-0.18, -0.32, rise), 0, 0);
    this._addRot('head', lerp(0.12, -0.15, rise), 0, 0);
    // Forepaws tuck on rise, extend downward on fall
    this._addRot('clavicle.L', 0.62 * rise - 0.48 * fall, 0, 0.12);
    this._addRot('clavicle.R', 0.62 * rise - 0.48 * fall, 0, -0.12);
    this._addRot('frontLwr.L', -0.58 * rise + 0.35 * fall, 0, 0);
    this._addRot('frontLwr.R', -0.58 * rise + 0.35 * fall, 0, 0);
    // Hind legs kick back on rise, gather on fall
    this._addRot('rearUpr.L', -0.55 * rise + 0.25 * fall, 0, 0);
    this._addRot('rearUpr.R', -0.55 * rise + 0.25 * fall, 0, 0);
    this._addRot('tail1', -0.30 * rise + 0.38 * fall, Math.sin(elapsed * 10) * 0.08, 0);
    this._addRot('ear.L', -0.45, 0, -0.18);
    this._addRot('ear.R', -0.45, 0, 0.18);
  }

  _applyAttack(type, t) {
    // Envelope that smoothly enters and exits so transition to Run/Idle never pops
    const envOut = 1 - smoothstep(0.78, 1.0, t);

    if (type === 'light1') {
      // Right-to-Left wide jaw cleave
      const swing = smoothstep(0.16, 0.62, t);
      const yaw = lerp(-0.55, 0.68, swing) * envOut;
      const crouch = Math.sin(t * Math.PI) * 0.06;
      this._addPos('hips', 0, -crouch, 0.04 * swing * envOut);
      this._addRot('hips', 0.10 * envOut, yaw * 0.28, -yaw * 0.16);
      this._addRot('spine2', 0.08 * envOut, yaw * 0.48, -yaw * 0.12);
      this._addRot('chest', 0.06 * envOut, yaw * 0.55, 0);
      this._addRot('neck1', 0.12 * envOut, yaw * 0.65, -yaw * 0.18);
      this._addRot('neck2', 0.05 * envOut, yaw * 0.45, 0);
      this._addRot('head', -0.08 * envOut, yaw * 0.45, -yaw * 0.22);
      // Plant right paw forward, brace left paw
      this._addRot('clavicle.R', -0.38 * swing * envOut, 0, 0);
      this._addRot('frontLwr.R', 0.28 * swing * envOut, 0, 0);
      this._addRot('clavicle.L', 0.25 * swing * envOut, 0, 0);
      this._addRot('rearUpr.L', 0.22 * envOut, 0, 0);
      this._addRot('rearUpr.R', -0.15 * envOut, 0, 0);
      this._addRot('ear.L', -0.4 * envOut, 0, -0.18 * envOut);
      this._addRot('ear.R', -0.4 * envOut, 0, 0.18 * envOut);
      this._addRot('tail1', 0.20 * envOut, -yaw * 0.9, 0);
      this._addRot('tail2', 0.10 * envOut, -yaw * 0.6, 0);
    } else if (type === 'light2') {
      // Left-to-Right backhand reverse slash with upward flick
      const swing = smoothstep(0.14, 0.64, t);
      const yaw = lerp(0.60, -0.72, swing) * envOut;
      const pitch = lerp(0.18, -0.22, swing) * envOut;
      this._addPos('hips', 0, -Math.sin(t * Math.PI) * 0.055, 0.05 * swing * envOut);
      this._addRot('hips', 0.08 * envOut, yaw * 0.30, -yaw * 0.18);
      this._addRot('spine2', pitch * 0.45, yaw * 0.50, -yaw * 0.12);
      this._addRot('chest', pitch * 0.55, yaw * 0.58, 0);
      this._addRot('neck1', pitch * 0.65, yaw * 0.62, -yaw * 0.20);
      this._addRot('head', pitch * 0.50, yaw * 0.45, -yaw * 0.25);
      this._addRot('clavicle.L', -0.42 * swing * envOut, 0, 0);
      this._addRot('frontLwr.L', 0.30 * swing * envOut, 0, 0);
      this._addRot('clavicle.R', 0.24 * swing * envOut, 0, 0);
      this._addRot('ear.L', -0.42 * envOut, 0, 0);
      this._addRot('ear.R', -0.42 * envOut, 0, 0);
      this._addRot('tail1', 0.25 * envOut, -yaw * 0.95, 0);
    } else if (type === 'light3') {
      // 360 Cyclone spin — low crouched body, coiled spine, tucked legs, flared tail
      const w = Math.sin(t * Math.PI);
      this._addPos('hips', 0, -0.10 * w, 0);
      this._addRot('hips', 0.18 * w, 0.35 * w, -0.28 * w);
      this._addRot('spine2', 0.12 * w, 0.45 * w, -0.18 * w);
      this._addRot('chest', 0.10 * w, 0.40 * w, 0);
      this._addRot('neck1', 0.22 * w, 0.45 * w, -0.22 * w);
      this._addRot('head', -0.18 * w, 0.35 * w, -0.15 * w);
      this._addRot('clavicle.L', -0.35 * w, 0, 0.20 * w);
      this._addRot('clavicle.R', 0.30 * w, 0, -0.20 * w);
      this._addRot('rearUpr.L', 0.38 * w, 0, 0);
      this._addRot('rearUpr.R', -0.25 * w, 0, 0);
      this._addRot('tail1', 0.32 * w, -0.75 * w, 0);
      this._addRot('tail2', 0.18 * w, -0.55 * w, 0);
      this._addRot('ear.L', -0.55 * w, 0, 0);
      this._addRot('ear.R', -0.55 * w, 0, 0);
    } else if (type === 'light4') {
      // Leaping overhead fang-splitter
      const up = smoothstep(0.0, 0.38, t) * (1 - smoothstep(0.38, 0.68, t));
      const slam = smoothstep(0.36, 0.72, t) * envOut;
      const pitch = (-0.52 * up + 0.55 * slam);
      const squash = smoothstep(0.62, 0.78, t) * envOut;
      this._addPos('hips', 0, 0.04 * up - 0.11 * squash, 0.05 * slam);
      this._addRot('hips', pitch * 0.45, 0, 0);
      this._addRot('spine2', pitch * 0.55, 0, 0);
      this._addRot('chest', pitch * 0.62, 0, 0);
      this._addRot('neck1', pitch * 0.72, 0, 0);
      this._addRot('head', pitch * 0.55, 0, 0);
      // Tuck paws on rise, extend forward to catch landing on slam
      this._addRot('clavicle.L', 0.65 * up - 0.45 * slam, 0, 0);
      this._addRot('clavicle.R', 0.65 * up - 0.45 * slam, 0, 0);
      this._addRot('frontLwr.L', -0.55 * up + 0.30 * slam, 0, 0);
      this._addRot('frontLwr.R', -0.55 * up + 0.30 * slam, 0, 0);
      this._addRot('rearUpr.L', -0.45 * up + 0.35 * squash, 0, 0);
      this._addRot('rearUpr.R', -0.45 * up + 0.35 * squash, 0, 0);
      this._addRot('tail1', -0.35 * up + 0.45 * slam, 0, 0);
      this._addRot('ear.L', -0.48 * envOut, 0, 0);
      this._addRot('ear.R', -0.48 * envOut, 0, 0);
    } else if (type === 'heavy1') {
      // HEAVY 1: Overhead Sword Slam Down — rear up, then drive down cleanly without folding head under chest
      const raise = smoothstep(0.0, 0.34, t) * (1 - smoothstep(0.34, 0.50, t));
      const slam = smoothstep(0.36, 0.66, t) * envOut;
      const impact = smoothstep(0.60, 0.80, t) * envOut;
      const pitch = -0.34 * raise + 0.24 * slam;
      this._addPos('hips', 0, 0.04 * raise - 0.08 * impact, 0.06 * slam);
      this._addRot('hips', pitch * 0.38, 0, 0);
      this._addRot('spine2', pitch * 0.40, 0, 0);
      this._addRot('chest', pitch * 0.42, 0, 0);
      this._addRot('neck1', pitch * 0.44, 0, 0);
      this._addRot('head', pitch * 0.32, 0, 0);
      this._addRot('clavicle.L', 0.58 * raise - 0.42 * slam, 0, 0.14 * impact);
      this._addRot('clavicle.R', 0.58 * raise - 0.42 * slam, 0, -0.14 * impact);
      this._addRot('frontLwr.L', -0.46 * raise + 0.34 * impact, 0, 0);
      this._addRot('frontLwr.R', -0.46 * raise + 0.34 * impact, 0, 0);
      this._addRot('rearUpr.L', -0.36 * raise + 0.30 * impact, 0, 0);
      this._addRot('rearUpr.R', -0.36 * raise + 0.30 * impact, 0, 0);
      this._addRot('tail1', -0.32 * raise + 0.42 * slam, 0, 0);
      this._addRot('ear.L', -0.48 * envOut, 0, 0);
      this._addRot('ear.R', -0.48 * envOut, 0, 0);
    } else if (type === 'heavy2') {
      // HEAVY 2: Brutal Sword Uppercut — low crouch coil -> fierce upward rip (keeps sword pointing skyward in front)
      const dip = smoothstep(0.0, 0.22, t) * (1 - smoothstep(0.22, 0.38, t));
      const upper = smoothstep(0.22, 0.66, t) * envOut;
      const yaw = lerp(-0.22, 0.26, upper) * envOut;
      const pitch = 0.24 * dip - 0.34 * upper;
      this._addPos('hips', 0, -0.09 * dip + 0.03 * upper, 0.05 * upper);
      this._addRot('hips', pitch * 0.36, yaw * 0.24, 0);
      this._addRot('spine2', pitch * 0.38, yaw * 0.32, 0);
      this._addRot('chest', pitch * 0.42, yaw * 0.36, 0);
      this._addRot('neck1', pitch * 0.45, yaw * 0.38, 0);
      this._addRot('head', pitch * 0.30, yaw * 0.28, 0);
      this._addRot('clavicle.L', -0.30 * dip + 0.56 * upper, 0, 0.10 * upper);
      this._addRot('clavicle.R', -0.30 * dip + 0.56 * upper, 0, -0.10 * upper);
      this._addRot('frontLwr.L', 0.32 * dip - 0.44 * upper, 0, 0);
      this._addRot('frontLwr.R', 0.32 * dip - 0.44 * upper, 0, 0);
      this._addRot('rearUpr.L', 0.28 * dip - 0.22 * upper, 0, 0);
      this._addRot('rearUpr.R', 0.28 * dip - 0.22 * upper, 0, 0);
      this._addRot('tail1', 0.28 * dip - 0.34 * upper, -yaw * 0.75, 0);
      this._addRot('ear.L', -0.45 * envOut, 0, 0);
      this._addRot('ear.R', -0.45 * envOut, 0, 0);
    } else if (type === 'heavy3') {
      // HEAVY 3: Full 360-Degree Spin Attack — upright, level, athletic whirlwind with sword held straight out
      const w = Math.sin(t * Math.PI);
      this._addPos('hips', 0, -0.04 * w, 0);
      this._addRot('hips', 0.08 * w, 0.22 * w, -0.05 * w);
      this._addRot('spine2', 0.06 * w, 0.26 * w, 0);
      this._addRot('chest', 0.05 * w, 0.24 * w, 0);
      this._addRot('neck1', 0.08 * w, 0.26 * w, 0);
      this._addRot('head', -0.06 * w, 0.20 * w, 0);
      this._addRot('clavicle.L', -0.22 * w, 0, 0.14 * w);
      this._addRot('clavicle.R', 0.18 * w, 0, -0.14 * w);
      this._addRot('rearUpr.L', 0.24 * w, 0, 0);
      this._addRot('rearUpr.R', -0.18 * w, 0, 0);
      this._addRot('tail1', 0.26 * w, -0.68 * w, 0);
      this._addRot('tail2', 0.16 * w, -0.48 * w, 0);
      this._addRot('ear.L', -0.52 * w, 0, 0);
      this._addRot('ear.R', -0.52 * w, 0, 0);
    } else if (type === 'launcher') {
      // LAUNCHER: Explosive upward fang-and-blade uppercut
      const dip = smoothstep(0.0, 0.20, t) * (1 - smoothstep(0.20, 0.36, t));
      const upper = smoothstep(0.20, 0.65, t) * envOut;
      const pitch = 0.22 * dip - 0.38 * upper;
      this._addPos('hips', 0, -0.08 * dip + 0.04 * upper, 0.05 * upper);
      this._addRot('hips', pitch * 0.38, 0, 0);
      this._addRot('spine2', pitch * 0.40, 0, 0);
      this._addRot('chest', pitch * 0.44, 0, 0);
      this._addRot('neck1', pitch * 0.48, 0, 0);
      this._addRot('head', pitch * 0.32, 0, 0);
      this._addRot('clavicle.L', -0.28 * dip + 0.62 * upper, 0, 0.12 * upper);
      this._addRot('clavicle.R', -0.28 * dip + 0.62 * upper, 0, -0.12 * upper);
      this._addRot('frontLwr.L', 0.30 * dip - 0.48 * upper, 0, 0);
      this._addRot('frontLwr.R', 0.30 * dip - 0.48 * upper, 0, 0);
      this._addRot('rearUpr.L', 0.28 * dip - 0.28 * upper, 0, 0);
      this._addRot('rearUpr.R', 0.28 * dip - 0.28 * upper, 0, 0);
      this._addRot('tail1', 0.25 * dip - 0.36 * upper, 0, 0);
      this._addRot('ear.L', -0.48 * envOut, 0, 0);
      this._addRot('ear.R', -0.48 * envOut, 0, 0);
    } else if (type === 'slam') {
      // Meteor Crash: deep coil -> high arc -> brutal nose-dive impact
      const rise = smoothstep(0.0, 0.44, t) * (1 - smoothstep(0.44, 0.64, t));
      const crash = smoothstep(0.44, 0.72, t) * envOut;
      const impact = smoothstep(0.66, 0.80, t) * envOut;
      const pitch = -0.68 * rise + 0.68 * crash;
      this._addPos('hips', 0, 0.05 * rise - 0.14 * impact, 0.06 * crash);
      this._addRot('hips', pitch * 0.52, 0, 0);
      this._addRot('spine2', pitch * 0.60, 0, 0);
      this._addRot('chest', pitch * 0.68, 0, 0);
      this._addRot('neck1', pitch * 0.75, 0, 0);
      this._addRot('head', pitch * 0.55, 0, 0);
      this._addRot('clavicle.L', 0.78 * rise - 0.58 * crash, 0, 0.18 * impact);
      this._addRot('clavicle.R', 0.78 * rise - 0.58 * crash, 0, -0.18 * impact);
      this._addRot('frontLwr.L', -0.65 * rise + 0.42 * impact, 0, 0);
      this._addRot('frontLwr.R', -0.65 * rise + 0.42 * impact, 0, 0);
      this._addRot('rearUpr.L', -0.55 * rise + 0.45 * impact, 0, 0);
      this._addRot('rearUpr.R', -0.55 * rise + 0.45 * impact, 0, 0);
      this._addRot('tail1', -0.45 * rise + 0.55 * crash, 0, 0);
      this._addRot('ear.L', -0.55 * envOut, 0, 0);
      this._addRot('ear.R', -0.55 * envOut, 0, 0);
    } else if (type === 'feral') {
      // Unarmed predatory lunge & jaw snap + paw swipe
      const lunge = smoothstep(0.10, 0.52, t) * envOut;
      const snap = Math.sin(clamp01((t - 0.25) / 0.45) * Math.PI);
      this._addPos('hips', 0, -0.07 * lunge, 0.08 * lunge);
      this._addRot('hips', 0.16 * lunge, 0.22 * snap, 0);
      this._addRot('spine2', 0.14 * lunge, 0.28 * snap, 0);
      this._addRot('chest', 0.12 * lunge, 0.30 * snap, 0);
      this._addRot('neck1', 0.20 * lunge, -0.35 * snap, 0.18 * snap);
      this._addRot('head', -0.10 * lunge, 0.48 * snap, -0.25 * snap);
      this._addRot('clavicle.R', -0.68 * lunge, 0, -0.15 * lunge);
      this._addRot('frontLwr.R', 0.45 * lunge, 0, 0);
      this._addRot('clavicle.L', 0.22 * lunge, 0, 0);
      this._addRot('ear.L', -0.55 * envOut, 0, 0);
      this._addRot('ear.R', -0.55 * envOut, 0, 0);
    }
  }

  _applyThrow(t) {
    // Wind right then violent neck whip left-forward
    const env = Math.sin(t * Math.PI);
    const whip = lerp(-0.55, 0.72, smoothstep(0.18, 0.65, t)) * env;
    this._addRot('spine2', 0, whip * 0.45, 0);
    this._addRot('chest', -0.08 * env, whip * 0.60, 0);
    this._addRot('neck1', 0.06 * env, whip * 0.78, -whip * 0.22);
    this._addRot('head', -0.10 * env, whip * 0.55, -whip * 0.25);
  }

  _applyRecall(t) {
    // Catch recoil: head snaps back/right as heavy sword locks back into jaws
    const recoil = Math.sin(t * Math.PI);
    this._addPos('hips', 0, -0.05 * recoil, -0.05 * recoil);
    this._addRot('chest', -0.18 * recoil, -0.28 * recoil, 0);
    this._addRot('neck1', -0.28 * recoil, -0.35 * recoil, 0.15 * recoil);
    this._addRot('head', -0.22 * recoil, -0.25 * recoil, 0.18 * recoil);
    this._addRot('ear.L', -0.35 * recoil, 0, 0);
    this._addRot('ear.R', -0.35 * recoil, 0, 0);
  }

  _applyHitReaction(t) {
    // Sharp beast flinch without locking out player input
    const w = Math.sin(t * Math.PI) * (1 - t * 0.35);
    const s = this.hitDir;
    this._addPos('hips', 0, -0.045 * w, -0.04 * w);
    this._addRot('hips', -0.12 * w, 0.15 * s * w, 0.16 * s * w);
    this._addRot('spine2', -0.16 * w, 0.22 * s * w, 0.12 * s * w);
    this._addRot('chest', -0.20 * w, 0.25 * s * w, 0);
    this._addRot('neck1', -0.25 * w, 0.30 * s * w, 0.22 * s * w);
    this._addRot('head', -0.18 * w, 0.22 * s * w, 0.20 * s * w);
    this._addRot('ear.L', -0.60 * w, 0, -0.25 * w);
    this._addRot('ear.R', -0.60 * w, 0, 0.25 * w);
  }

  /**
   * Armed Execution: 2-beat coil -> gut slash -> full-body decapitating cleave
   */
  _applyExecArmed(t) {
    const envOut = 1 - smoothstep(0.86, 1.0, t);
    if (t < 0.44) {
      // Phase 1: coil right then rip upward-left gut slash
      const s1 = smoothstep(0.18, 0.42, t);
      const yaw = lerp(-0.72, 0.65, s1);
      const pitch = lerp(0.24, -0.25, s1);
      this._addPos('hips', 0, -0.08 * (1 - s1), 0.06 * s1);
      this._addRot('hips', 0.12, yaw * 0.30, -yaw * 0.18);
      this._addRot('spine2', pitch * 0.45, yaw * 0.55, 0);
      this._addRot('chest', pitch * 0.55, yaw * 0.62, 0);
      this._addRot('neck1', pitch * 0.65, yaw * 0.70, -yaw * 0.22);
      this._addRot('head', pitch * 0.45, yaw * 0.52, -yaw * 0.25);
      this._addRot('clavicle.R', -0.45 * s1, 0, 0);
      this._addRot('clavicle.L', 0.30 * s1, 0, 0);
      this._addRot('ear.L', -0.55, 0, 0);
      this._addRot('ear.R', -0.55, 0, 0);
    } else {
      // Phase 2: violent decapitation cleave left -> right with follow-through predator crouch
      const s2 = smoothstep(0.46, 0.68, t);
      const yaw = lerp(0.75, -0.88, s2) * envOut;
      const pitch = lerp(-0.18, 0.22, s2) * envOut;
      this._addPos('hips', 0, -0.10 * envOut, 0.08 * s2 * envOut);
      this._addRot('hips', 0.14 * envOut, yaw * 0.35, -yaw * 0.22);
      this._addRot('spine2', pitch * 0.5, yaw * 0.58, -yaw * 0.14);
      this._addRot('chest', pitch * 0.55, yaw * 0.65, 0);
      this._addRot('neck1', pitch * 0.60, yaw * 0.72, -yaw * 0.25);
      this._addRot('head', pitch * 0.45, yaw * 0.55, -yaw * 0.28);
      this._addRot('clavicle.L', -0.50 * s2 * envOut, 0, 0);
      this._addRot('clavicle.R', 0.35 * s2 * envOut, 0, 0);
      this._addRot('tail1', 0.32 * envOut, -yaw * 1.0, 0);
      this._addRot('ear.L', -0.55 * envOut, 0, 0);
      this._addRot('ear.R', -0.55 * envOut, 0, 0);
    }
  }

  /**
   * Unarmed Execution: feral pounce -> violent throat maul thrash -> fatal rip & back-off
   */
  _applyExecUnarmed(t) {
    const envOut = 1 - smoothstep(0.86, 1.0, t);
    if (t < 0.26) {
      // Phase 1: low coil -> explosive pounce onto victim
      const leap = smoothstep(0.08, 0.26, t);
      this._addPos('hips', 0, -0.09 * (1 - leap) + 0.04 * leap, 0.10 * leap);
      this._addRot('hips', lerp(0.24, -0.35, leap), 0, 0);
      this._addRot('spine2', lerp(0.18, -0.32, leap), 0, 0);
      this._addRot('chest', lerp(0.15, -0.38, leap), 0, 0);
      this._addRot('neck1', lerp(0.20, -0.30, leap), 0, 0);
      this._addRot('clavicle.L', -0.75 * leap, 0, 0.18 * leap);
      this._addRot('clavicle.R', -0.75 * leap, 0, -0.18 * leap);
      this._addRot('ear.L', -0.60, 0, 0);
      this._addRot('ear.R', -0.60, 0, 0);
    } else if (t < 0.66) {
      // Phase 2: jaws clamped on throat — rapid violent side-to-side head thrash & paw raking
      const local = (t - 0.26) / 0.40;
      const thrash = Math.sin(local * Math.PI * 5.0) * 0.62;
      const pawAlt = Math.sin(local * Math.PI * 6.0);
      this._addPos('hips', 0, -0.04, 0.09);
      this._addRot('hips', -0.26, thrash * 0.22, -thrash * 0.18);
      this._addRot('spine2', -0.22, thrash * 0.42, 0);
      this._addRot('chest', -0.25, thrash * 0.52, -thrash * 0.15);
      this._addRot('neck1', -0.18, thrash * 0.78, -thrash * 0.35);
      this._addRot('neck2', -0.12, thrash * 0.60, -thrash * 0.30);
      this._addRot('head', 0.08, thrash * 0.65, -thrash * 0.40);
      this._addRot('clavicle.L', -0.62 + pawAlt * 0.35, 0, 0.15);
      this._addRot('clavicle.R', -0.62 - pawAlt * 0.35, 0, -0.15);
      this._addRot('tail1', 0.35, -thrash * 0.85, 0);
      this._addRot('ear.L', -0.65, 0, -0.2);
      this._addRot('ear.R', -0.65, 0, 0.2);
    } else {
      // Phase 3: violent upward-sideways fatal rip + crouch settle
      const rip = smoothstep(0.66, 0.78, t) * envOut;
      this._addPos('hips', 0, -0.10 * envOut, -0.06 * rip);
      this._addRot('hips', 0.16 * envOut, -0.45 * rip, 0.18 * rip);
      this._addRot('spine2', -0.20 * rip, -0.55 * rip, 0);
      this._addRot('chest', -0.28 * rip, -0.60 * rip, 0);
      this._addRot('neck1', -0.35 * rip, -0.75 * rip, 0.35 * rip);
      this._addRot('head', -0.28 * rip, -0.62 * rip, 0.38 * rip);
      this._addRot('tail1', 0.30 * envOut, 0.65 * rip, 0);
      this._addRot('ear.L', -0.55 * envOut, 0, 0);
      this._addRot('ear.R', -0.55 * envOut, 0, 0);
    }
  }
}
