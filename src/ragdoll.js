import * as THREE from 'three';

const _euler = new THREE.Euler(0, 0, 0, 'YXZ');
const _q = new THREE.Quaternion();

function findBoneByNames(model, candidates) {
  let found = null;
  model.traverse((o) => {
    if (found || !o.isBone) return;
    const n = o.name.toLowerCase();
    for (const c of candidates) {
      if (n === c || n.endsWith(':' + c) || n.includes(c)) {
        found = o;
        return;
      }
    }
  });
  return found;
}

function addBoneRot(bone, rx, ry, rz) {
  if (!bone) return;
  _euler.set(rx, ry, rz, 'YXZ');
  _q.setFromEuler(_euler);
  bone.quaternion.multiply(_q);
}

/**
 * Smooth directional hit-recoil, airborne launch tumbling, and articulated
 * ragdoll fall-and-settle physics for enemies (Mixamo humanoids & quadrupeds).
 * Zero per-frame heap allocation; settled corpses consume 0 CPU.
 */
export function initEnemyPhysics(enemy) {
  const m = enemy.model;
  enemy.physBones = {
    hips:     findBoneByNames(m, ['hips', 'pelvis']),
    spine:    findBoneByNames(m, ['spine', 'spine2']),
    spine1:   findBoneByNames(m, ['spine1', 'chest']),
    spine2:   findBoneByNames(m, ['spine2', 'chest']),
    neck:     findBoneByNames(m, ['neck', 'neck1']),
    head:     findBoneByNames(m, ['head']),
    armL:     findBoneByNames(m, ['leftarm', 'clavicle.l', 'upperarm_l']),
    armR:     findBoneByNames(m, ['rightarm', 'clavicle.r', 'upperarm_r']),
    foreArmL: findBoneByNames(m, ['leftforearm', 'frontlwr.l', 'lowerarm_l']),
    foreArmR: findBoneByNames(m, ['rightforearm', 'frontlwr.r', 'lowerarm_r']),
    upLegL:   findBoneByNames(m, ['leftupleg', 'rearupr.l', 'thigh_l']),
    upLegR:   findBoneByNames(m, ['rightupleg', 'rearupr.r', 'thigh_r']),
    legL:     findBoneByNames(m, ['leftleg', 'rearlwr.l', 'calf_l']),
    legR:     findBoneByNames(m, ['rightleg', 'rearlwr.r', 'calf_r']),
  };

  enemy.baseModelY = enemy.model.position.y;

  // Live hit-recoil & launch-tumble state
  enemy.phys = {
    hitEnergy: 0,      // 0..1 damped recoil intensity
    hitLocalX: 0,      // hit direction in enemy local space (+X left, +Z forward)
    hitLocalZ: -1,
    airPitch: 0,       // smooth airborne body pitch (rad)
    airRoll: 0,        // smooth airborne body roll (rad)
    airPitchVel: 0,
    airRollVel: 0,
    wasAirborne: false,
    landSquash: 0,     // 0..1 landing impact absorption
    ragdoll: null,     // created on death
  };
}

/**
 * Inject a directional hit recoil and/or launch tumble impulse when enemy takes damage.
 */
export function applyEnemyHitImpulse(enemy, pushDirWorld, isHeavy, launchVy) {
  const p = enemy.phys;
  if (!p) return;

  // Transform world push vector into enemy local space
  const cy = Math.cos(-enemy.yaw);
  const sy = Math.sin(-enemy.yaw);
  const lx = pushDirWorld.x * cy - pushDirWorld.z * sy;
  const lz = pushDirWorld.x * sy + pushDirWorld.z * cy;
  const len = Math.hypot(lx, lz) || 1;
  p.hitLocalX = lx / len;
  p.hitLocalZ = lz / len;
  p.hitEnergy = Math.min(1.35, Math.max(p.hitEnergy * 0.5, isHeavy ? 1.15 : 0.72));

  if (launchVy > 0) {
    // Launch induces smooth upward-backward tumble
    const dirSign = p.hitLocalZ <= 0 ? -1 : 1; // pushed backward -> pitch back (-X)
    p.airPitchVel = dirSign * (3.2 + Math.min(3.5, launchVy * 0.32));
    p.airRollVel = p.hitLocalX * (2.0 + Math.random() * 1.4);
    p.wasAirborne = true;
  } else if (enemy.pos.y > 0.35) {
    // Air juggle kick adds fresh tumble torque
    p.airPitchVel += (p.hitLocalZ <= 0 ? -2.2 : 2.2);
    p.airRollVel += p.hitLocalX * 1.8;
  }
}

/**
 * Initialize articulated ragdoll fall & ground-settle on enemy death.
 */
export function startEnemyRagdoll(enemy, pushDirWorld, isHeavy, forceRagdoll = false) {
  const p = enemy.phys;
  if (!p) return;

  // Use built-in Dead clip only for gentle grounded kills on models that have one
  const useDeadClip = Boolean(enemy.hasDeathClip && !forceRagdoll && !isHeavy && enemy.pos.y < 0.25);

  // Transform push vector into enemy local space to pick natural fall direction
  const cy = Math.cos(-enemy.yaw);
  const sy = Math.sin(-enemy.yaw);
  const lx = pushDirWorld.x * cy - pushDirWorld.z * sy;
  const lz = pushDirWorld.x * sy + pushDirWorld.z * cy;

  // Target resting orientation on ground:
  // Fall onto back (-PI/2 pitch), stomach (+PI/2 pitch), or side (+-PI/2 roll)
  let targetPitch = -Math.PI * 0.485;
  let targetRoll = (Math.random() - 0.5) * 0.38;
  if (Math.abs(lx) > Math.abs(lz) * 1.15) {
    // Sideways hit -> collapse onto side
    targetPitch = (lz < 0 ? -0.35 : 0.35) + (Math.random() - 0.5) * 0.2;
    targetRoll = (lx >= 0 ? 1 : -1) * Math.PI * 0.47;
  } else if (lz > 0.2) {
    // Hit from behind -> pitch forward onto face/chest
    targetPitch = Math.PI * 0.485;
    targetRoll = (Math.random() - 0.5) * 0.34;
  }

  // Randomize splayed limb resting targets so every corpse looks organic
  const seed = Math.random();
  const sL = 0.6 + Math.random() * 0.8;
  const sR = 0.6 + Math.random() * 0.8;
  const legBendL = 0.15 + Math.random() * 0.55;
  const legBendR = 0.15 + Math.random() * 0.55;

  // Snapshot bone base quaternions if not using Dead clip so mixer can stop cleanly
  const restQuats = {};
  if (!useDeadClip) {
    enemy.mixer.stopAllAction();
    for (const [k, b] of Object.entries(enemy.physBones)) {
      if (b) restQuats[k] = b.quaternion.clone();
    }
  }

  p.ragdoll = {
    useDeadClip,
    settled: false,
    age: 0,
    settleProgress: 0,
    pitch: p.airPitch,
    roll: p.airRoll,
    pitchVel: p.airPitchVel || (targetPitch < 0 ? -3.4 : 3.4) * (isHeavy ? 1.25 : 0.9),
    rollVel: p.airRollVel || (targetRoll * 1.6),
    yawSpin: (Math.random() - 0.5) * (isHeavy ? 2.6 : 1.1),
    targetPitch,
    targetRoll,
    restQuats,
    pose: {
      spineX: (targetPitch < 0 ? -0.18 : 0.18) + (seed - 0.5) * 0.16,
      spineZ: (seed - 0.5) * 0.24,
      headX: (targetPitch < 0 ? -0.25 : 0.28),
      headY: (Math.random() - 0.5) * 0.75,
      armLX: -0.35 * sL,
      armLZ: 0.55 + Math.random() * 0.65,
      armRX: -0.35 * sR,
      armRZ: -(0.55 + Math.random() * 0.65),
      foreL: 0.25 + Math.random() * 0.55,
      foreR: 0.25 + Math.random() * 0.55,
      upLegL: -0.18 * legBendL,
      upLegR: -0.18 * legBendR,
      legL: legBendL * 0.85,
      legR: legBendR * 0.85,
    },
  };

  return useDeadClip;
}

/**
 * Update live enemy hit-recoil, airborne tumble, and landing recovery.
 * Call AFTER e.mixer.update(dt) for alive enemies.
 */
export function updateLiveEnemyPhysics(enemy, dt) {
  const p = enemy.phys;
  const b = enemy.physBones;
  if (!p || !b) return;

  // 1. Airborne tumble physics vs grounded smooth recovery
  if (enemy.pos.y > 0.08) {
    p.wasAirborne = true;
    p.airPitch += p.airPitchVel * dt;
    p.airRoll += p.airRollVel * dt;
    // Clamp so body doesn't spin absurdly fast
    p.airPitch = THREE.MathUtils.clamp(p.airPitch, -Math.PI * 0.85, Math.PI * 0.85);
    p.airRoll = THREE.MathUtils.clamp(p.airRoll, -Math.PI * 0.65, Math.PI * 0.65);
    p.airPitchVel *= Math.pow(0.28, dt);
    p.airRollVel *= Math.pow(0.28, dt);

    // Flail limbs while airborne
    const airFactor = Math.min(1, enemy.pos.y / 1.4);
    addBoneRot(b.spine, -0.22 * airFactor, 0, 0);
    addBoneRot(b.armL, -0.55 * airFactor, 0, 0.65 * airFactor);
    addBoneRot(b.armR, -0.55 * airFactor, 0, -0.65 * airFactor);
    addBoneRot(b.upLegL, -0.45 * airFactor, 0, 0.15 * airFactor);
    addBoneRot(b.upLegR, -0.35 * airFactor, 0, -0.15 * airFactor);
    addBoneRot(b.legL, 0.65 * airFactor, 0, 0);
    addBoneRot(b.legR, 0.50 * airFactor, 0, 0);
  } else {
    if (p.wasAirborne) {
      p.wasAirborne = false;
      p.landSquash = 1.0;
    }
    // Smoothly return body orientation to upright (zero snap!)
    const easeRate = Math.min(1, dt * 11);
    p.airPitch = THREE.MathUtils.lerp(p.airPitch, 0, easeRate);
    p.airRoll = THREE.MathUtils.lerp(p.airRoll, 0, easeRate);
    p.airPitchVel *= Math.pow(0.05, dt);
    p.airRollVel *= Math.pow(0.05, dt);
  }

  if (p.landSquash > 0.005) {
    p.landSquash *= Math.pow(0.008, dt);
    addBoneRot(b.spine, 0.25 * p.landSquash, 0, 0);
  } else {
    p.landSquash = 0;
  }

  // Apply smooth body pitch/roll to model
  enemy.model.rotation.x = p.airPitch;
  enemy.model.rotation.z = p.airRoll;
  enemy.model.position.y = enemy.baseModelY - p.landSquash * 0.12;

  // 2. Smooth directional hit-recoil layered on upper body (works on Ninja, Guard, Sniper, Reaper!)
  if (p.hitEnergy > 0.01) {
    const e = p.hitEnergy;
    const pitchBack = -p.hitLocalZ * 0.42 * e; // hit from front -> bend back
    const rollSide = p.hitLocalX * 0.36 * e;
    const twistY = -p.hitLocalX * 0.42 * e;
    addBoneRot(b.spine, pitchBack * 0.45, twistY * 0.4, rollSide * 0.4);
    addBoneRot(b.spine1, pitchBack * 0.55, twistY * 0.5, rollSide * 0.35);
    addBoneRot(b.neck, pitchBack * 0.60, twistY * 0.3, 0);
    addBoneRot(b.head, pitchBack * 0.50, twistY * 0.45, rollSide * 0.3);
    addBoneRot(b.armL, -0.35 * e, 0, 0.35 * e);
    addBoneRot(b.armR, -0.35 * e, 0, -0.35 * e);

    p.hitEnergy *= Math.pow(0.018, dt);
  } else {
    p.hitEnergy = 0;
  }
}

/**
 * Update dead enemy articulated ragdoll fall & ground settle.
 * Returns true if corpse is still active, false if settled (0 CPU).
 */
export function updateDeadEnemyRagdoll(enemy, dt, arenaRadius, gore) {
  const p = enemy.phys;
  const rag = p && p.ragdoll;
  if (!rag || rag.settled) return false;

  rag.age += dt;

  // Linear trajectory with gravity & damped ground bounce
  const moving = enemy.pos.y > 0 || Math.abs(enemy.vel.y) > 0.05 || (enemy.vel.x * enemy.vel.x + enemy.vel.z * enemy.vel.z) > 0.03;
  if (moving) {
    enemy.vel.y -= 23 * dt;
    enemy.pos.addScaledVector(enemy.vel, dt);
    if (enemy.pos.y <= 0) {
      enemy.pos.y = 0;
      if (Math.abs(enemy.vel.y) > 1.8) {
        enemy.vel.y = -enemy.vel.y * 0.24;
        enemy.vel.x *= 0.52;
        enemy.vel.z *= 0.52;
        rag.pitchVel *= 0.45;
        rag.rollVel *= 0.45;
        rag.yawSpin *= 0.4;
        if (gore) gore.addGroundBlood(enemy.pos.x, enemy.pos.z, 1.05, true);
      } else {
        enemy.vel.y = 0;
        enemy.vel.x *= Math.pow(0.012, dt);
        enemy.vel.z *= Math.pow(0.012, dt);
      }
    }
    const rDead = Math.hypot(enemy.pos.x, enemy.pos.z);
    if (rDead > arenaRadius - 1.2) {
      enemy.pos.x = (enemy.pos.x / rDead) * (arenaRadius - 1.2);
      enemy.pos.z = (enemy.pos.z / rDead) * (arenaRadius - 1.2);
      enemy.vel.x *= -0.3;
      enemy.vel.z *= -0.3;
    }
    enemy.root.position.copy(enemy.pos);
  }

  // If playing built-in Dead clip on a gentle grounded Guard kill:
  if (rag.useDeadClip) {
    enemy.model.rotation.x = THREE.MathUtils.lerp(enemy.model.rotation.x, 0, Math.min(1, dt * 8));
    enemy.model.rotation.z = THREE.MathUtils.lerp(enemy.model.rotation.z, 0, Math.min(1, dt * 8));
    if (!moving && rag.age > 3.1) {
      rag.settled = true;
      return false;
    }
    return true;
  }

  // Articulated ragdoll tumble -> ground settle
  if (enemy.pos.y > 0.08) {
    rag.pitch += rag.pitchVel * dt;
    rag.roll += rag.rollVel * dt;
    enemy.yaw += rag.yawSpin * dt;
    enemy.root.rotation.y = enemy.yaw;
    rag.pitchVel *= Math.pow(0.45, dt);
    rag.rollVel *= Math.pow(0.45, dt);
  } else {
    // Smoothly settle onto ground resting orientation
    const settleRate = Math.min(1, dt * 7.5);
    rag.pitch = THREE.MathUtils.lerp(rag.pitch, rag.targetPitch, settleRate);
    rag.roll = THREE.MathUtils.lerp(rag.roll, rag.targetRoll, settleRate);
    rag.settleProgress = Math.min(1, rag.settleProgress + dt * 3.0);
  }

  enemy.model.rotation.x = rag.pitch;
  enemy.model.rotation.z = rag.roll;
  // Keep lying body grounded cleanly on Y ≈ 0 (subtle offset so torso rests on floor, not sunk)
  const flatRatio = Math.min(1, Math.max(Math.abs(rag.pitch), Math.abs(rag.roll)) / (Math.PI * 0.48));
  enemy.model.position.y = enemy.baseModelY + flatRatio * 0.12;

  // Apply articulated joint splay from snapshot rest pose
  const b = enemy.physBones;
  const pose = rag.pose;
  const w = 1 - Math.pow(1 - Math.min(1, rag.age * 2.4), 3);
  const applyJoint = (key, rx, ry, rz) => {
    const bone = b[key];
    const baseQ = rag.restQuats[key];
    if (!bone || !baseQ) return;
    bone.quaternion.copy(baseQ);
    addBoneRot(bone, rx * w, ry * w, rz * w);
  };

  applyJoint('spine', pose.spineX, 0, pose.spineZ);
  applyJoint('head', pose.headX, pose.headY, 0);
  applyJoint('armL', pose.armLX, 0, pose.armLZ);
  applyJoint('armR', pose.armRX, 0, pose.armRZ);
  applyJoint('foreArmL', pose.foreL, 0, 0);
  applyJoint('foreArmR', pose.foreR, 0, 0);
  applyJoint('upLegL', pose.upLegL, 0, 0.12);
  applyJoint('upLegR', pose.upLegR, 0, -0.12);
  applyJoint('legL', pose.legL, 0, 0);
  applyJoint('legR', pose.legR, 0, 0);

  if (!moving && rag.settleProgress >= 0.99 && Math.abs(rag.pitch - rag.targetPitch) < 0.02 && Math.abs(rag.roll - rag.targetRoll) < 0.02) {
    rag.settled = true;
    return false;
  }
  return true;
}
