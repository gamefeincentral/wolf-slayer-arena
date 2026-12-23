import * as THREE from 'three';

const texLoader = new THREE.TextureLoader();

function loadSpriteTex(url) {
  const t = texLoader.load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Dynamic Sword Ribbon Trail (clean early-2000s Ninja Gaiden steel/crimson arc)
// Frame-rate independent sampling (~60 Hz) so ribbon length is identical at 60 fps and 120 fps.
export class SwordTrail {
  constructor(scene, maxSegments = 20) {
    this.maxSegments = maxSegments;
    this.points = [];
    this.pool = Array.from({ length: maxSegments + 2 }, () => ({
      base: new THREE.Vector3(),
      tip: new THREE.Vector3(),
    }));
    this._emitAccum = 0;
    this.colorA = new THREE.Color(0xdbe8f5);
    this.colorB = new THREE.Color(0x6e859c);

    const vertCount = maxSegments * 2;
    this.positions = new Float32Array(vertCount * 3);
    this.colors = new Float32Array(vertCount * 3);
    const indices = [];
    for (let i = 0; i < maxSegments - 1; i++) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));
    this.geometry.setIndex(indices);
    this.material = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  setColors(tipHex, baseHex) {
    this.colorA.setHex(tipHex);
    this.colorB.setHex(baseHex);
  }

  clear() {
    while (this.points.length > 0) this.pool.push(this.points.pop());
    this._emitAccum = 0;
    this.geometry.setDrawRange(0, 0);
  }

  update(basePos, tipPos, emit, dt = 1 / 60) {
    this._emitAccum += dt;
    const step = 1 / 62;
    if (emit) {
      if (this.points.length === 0 || this._emitAccum >= step) {
        this._emitAccum = this._emitAccum >= step ? (this._emitAccum % step) : 0;
        const pt = this.pool.length > 0 ? this.pool.pop() : this.points.pop();
        pt.base.copy(basePos);
        pt.tip.copy(tipPos);
        this.points.unshift(pt);
        if (this.points.length > this.maxSegments) {
          this.pool.push(this.points.pop());
        }
      } else if (this.points.length > 0) {
        // Keep leading edge locked to the blade smoothly on 120 Hz frames
        this.points[0].base.copy(basePos);
        this.points[0].tip.copy(tipPos);
      }
    } else if (this.points.length > 0 && this._emitAccum >= step) {
      this._emitAccum = 0;
      this.pool.push(this.points.pop());
      if (this.points.length > 0) this.pool.push(this.points.pop());
    }
    const len = this.points.length;
    if (len < 2) { this.geometry.setDrawRange(0, 0); return; }
    for (let i = 0; i < len; i++) {
      const p = this.points[i];
      const fade = Math.pow(1 - i / (len - 1), 1.5);
      const vi = i * 6;
      this.positions[vi] = p.tip.x; this.positions[vi + 1] = p.tip.y; this.positions[vi + 2] = p.tip.z;
      this.positions[vi + 3] = p.base.x; this.positions[vi + 4] = p.base.y; this.positions[vi + 5] = p.base.z;
      this.colors[vi] = this.colorA.r * fade; this.colors[vi + 1] = this.colorA.g * fade; this.colors[vi + 2] = this.colorA.b * fade;
      this.colors[vi + 3] = this.colorB.r * fade * 0.65; this.colors[vi + 4] = this.colorB.g * fade * 0.65; this.colors[vi + 5] = this.colorB.b * fade * 0.65;
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.setDrawRange(0, (len - 1) * 6);
  }
}

// Pooled Sprite-Based VFX Manager — zero per-hit geometry/material allocation!
const MAX_SPRITES = 44;
const MAX_WAVES = 14;

export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.sprites = [];
    this.spritePool = [];
    this.shockwaves = [];
    this.slashPool = [];
    this.ringPool = [];

    this.tex = {
      wolfSlash: loadSpriteTex('./textures/fx_wolf_slash.png'),
      ninjaSlash: loadSpriteTex('./textures/fx_ninja_slash.png'),
      reaperSlash: loadSpriteTex('./textures/fx_reaper_slash.png'),
      sparks: loadSpriteTex('./textures/fx_spark_burst.png'),
      impact: loadSpriteTex('./textures/fx_impact.png'),
      bloodMist: loadSpriteTex('./textures/fx_blood_mist.png'),
      bloodSplatter: loadSpriteTex('./textures/fx_blood_splatter.png'),
      smoke: loadSpriteTex('./textures/fx_smoke2.png'),
      dust: loadSpriteTex('./textures/fx_dust2.png'),
      expFire: loadSpriteTex('./textures/fx_exp_fire.png'),
      expDebris: loadSpriteTex('./textures/fx_exp_debris.png'),
      rageFlame: loadSpriteTex('./textures/fx_rage_flame.png'),
    };

    // Shared geometries for slash arcs and shockwaves
    this.slashGeoWolf = new THREE.PlaneGeometry(4.4, 2.4);
    this.slashGeoEnemy = new THREE.PlaneGeometry(3.2, 1.8);
    this.ringGeo = new THREE.RingGeometry(0.84, 1.0, 28);

    // Pre-allocate sprite pool
    for (let i = 0; i < MAX_SPRITES; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.tex.sparks,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sp = new THREE.Sprite(mat);
      sp.visible = false;
      this.scene.add(sp);
      this.spritePool.push({
        sp,
        vel: new THREE.Vector3(),
        age: 0,
        life: 0.3,
        s0: 1,
        s1: 1,
        initOpacity: 1,
      });
    }

    // Pre-allocate slash & shockwave pools
    for (let i = 0; i < MAX_WAVES; i++) {
      const smat = new THREE.MeshBasicMaterial({
        map: this.tex.wolfSlash,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const smesh = new THREE.Mesh(this.slashGeoWolf, smat);
      smesh.visible = false;
      this.scene.add(smesh);
      this.slashPool.push({ mesh: smesh, age: 0, duration: 0.22, maxRadius: 1.35, isSlash: true });

      const rmat = new THREE.MeshBasicMaterial({
        color: 0xc9a068,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const rmesh = new THREE.Mesh(this.ringGeo, rmat);
      rmesh.rotation.x = -Math.PI / 2;
      rmesh.visible = false;
      this.scene.add(rmesh);
      this.ringPool.push({ mesh: rmesh, age: 0, duration: 0.34, maxRadius: 6, isSlash: false });
    }
  }

  spawnSprite(texKey, pos, opts = {}) {
    const tex = this.tex[texKey];
    if (!tex) return;
    let slot = this.spritePool.pop();
    if (!slot) {
      // Recycle oldest active sprite so we never allocate or exceed cap
      slot = this.sprites.shift();
      if (!slot) return;
    }
    const additive = opts.additive ?? false;
    const mat = slot.sp.material;
    mat.map = tex;
    mat.opacity = opts.opacity ?? 0.95;
    mat.blending = additive ? THREE.AdditiveBlending : THREE.NormalBlending;
    mat.rotation = opts.rotation ?? (Math.random() * Math.PI * 2);
    mat.color.setHex(opts.color ?? 0xffffff);

    slot.sp.position.copy(pos);
    const s0 = opts.startScale ?? 1.0;
    slot.sp.scale.set(s0, s0, 1);
    slot.sp.visible = true;

    if (opts.vel) slot.vel.copy(opts.vel);
    else slot.vel.set(0, 0.4, 0);
    slot.age = 0;
    slot.life = opts.life ?? 0.32;
    slot.s0 = s0;
    slot.s1 = opts.endScale ?? s0 * 1.65;
    slot.initOpacity = opts.opacity ?? 0.95;
    this.sprites.push(slot);
  }

  spawnSlashArc(type, pos, yaw) {
    const key = type === 'reaper' ? 'reaperSlash' : type === 'ninja' ? 'ninjaSlash' : 'wolfSlash';
    const tex = this.tex[key];
    if (!tex) return;
    let slot = this.slashPool.pop();
    if (!slot) {
      const idx = this.shockwaves.findIndex((w) => w.isSlash);
      if (idx >= 0) slot = this.shockwaves.splice(idx, 1)[0];
      else return;
    }
    slot.mesh.geometry = type === 'wolf' ? this.slashGeoWolf : this.slashGeoEnemy;
    slot.mesh.material.map = tex;
    slot.mesh.material.opacity = 0.92;
    slot.mesh.position.copy(pos);
    slot.mesh.rotation.set(-Math.PI * 0.42 + (Math.random() - 0.5) * 0.4, yaw, (Math.random() - 0.5) * 0.6);
    slot.mesh.scale.set(0.85, 0.85, 1);
    slot.mesh.visible = true;
    slot.age = 0;
    slot.duration = 0.22;
    slot.maxRadius = 1.35;
    slot.isSlash = true;
    this.shockwaves.push(slot);
  }

  burstHit(pos, heavy = false) {
    this.spawnSprite('bloodMist', pos, { startScale: heavy ? 1.5 : 1.0, endScale: heavy ? 2.7 : 1.9, life: 0.36, opacity: 0.92, color: 0xcc121e });
    const off = new THREE.Vector3((Math.random() - 0.5) * 0.45, 0.18, (Math.random() - 0.5) * 0.45).add(pos);
    this.spawnSprite('bloodSplatter', off, {
      startScale: 1.05, endScale: 2.1, life: 0.32, opacity: 0.88, color: 0xb80d18
    });
    this.spawnSprite('sparks', pos, { startScale: heavy ? 0.95 : 0.72, endScale: heavy ? 1.75 : 1.3, life: 0.18, opacity: 0.78, additive: true, color: 0xffd2a8 });
    if (heavy) {
      this.spawnSprite('impact', pos, { startScale: 0.85, endScale: 1.65, life: 0.18, opacity: 0.55, additive: true, color: 0xff8088 });
    }
  }

  burstPropBreak(pos, isClay = false) {
    this.spawnDust(pos, isClay ? 1.4 : 1.8);
    this.spawnSprite('sparks', pos, {
      startScale: 0.7,
      endScale: 1.5,
      life: 0.2,
      opacity: 0.72,
      additive: true,
      color: isClay ? 0xd9a074 : 0xffcc88,
    });
  }

  spawnExplosion(pos) {
    const p1 = pos.clone(); p1.y += 1.0;
    const p2 = pos.clone(); p2.y += 1.2;
    const p3 = pos.clone(); p3.y += 1.5;
    this.spawnSprite('expFire', p1, { startScale: 2.2, endScale: 5.4, life: 0.48, additive: true });
    this.spawnSprite('expDebris', p2, { startScale: 2.4, endScale: 5.8, life: 0.52, additive: true });
    this.spawnSprite('smoke', p3, { startScale: 2.0, endScale: 5.2, life: 0.85, opacity: 0.8, vel: new THREE.Vector3(0, 1.4, 0) });
  }

  spawnSmoke(pos, scale = 1.6) {
    this.spawnSprite('smoke', pos, { startScale: scale * 0.7, endScale: scale * 1.9, life: 0.52, opacity: 0.72, vel: new THREE.Vector3(0, 0.9, 0) });
  }

  spawnDust(pos, scale = 2.2) {
    this.spawnSprite('dust', pos, { startScale: scale * 0.8, endScale: scale * 2.1, life: 0.55, opacity: 0.78, vel: new THREE.Vector3(0, 0.5, 0) });
  }

  spawnRageFlame(pos) {
    this.spawnSprite('rageFlame', pos, { startScale: 1.1, endScale: 2.0, life: 0.36, additive: true, opacity: 0.78, vel: new THREE.Vector3(0, 1.6, 0) });
  }

  spawnShockwave(pos, maxRadius = 6.0, colorHex = 0xc9a068, duration = 0.34) {
    const dp = pos.clone(); dp.y += 0.25;
    this.spawnDust(dp, Math.min(1.6, maxRadius * 0.26));
    let slot = this.ringPool.pop();
    if (!slot) {
      const idx = this.shockwaves.findIndex((w) => !w.isSlash);
      if (idx >= 0) slot = this.shockwaves.splice(idx, 1)[0];
      else return;
    }
    slot.mesh.material.color.setHex(colorHex);
    slot.mesh.material.opacity = 0.46;
    slot.mesh.position.set(pos.x, 0.08, pos.z);
    slot.mesh.scale.set(0.4, 0.4, 1);
    slot.mesh.visible = true;
    slot.age = 0;
    slot.duration = duration;
    slot.maxRadius = maxRadius;
    slot.isSlash = false;
    this.shockwaves.push(slot);
  }

  update(dt) {
    for (let i = this.sprites.length - 1; i >= 0; i--) {
      const s = this.sprites[i];
      s.age += dt;
      const t = s.age / s.life;
      if (t >= 1) {
        s.sp.visible = false;
        this.sprites.splice(i, 1);
        this.spritePool.push(s);
        continue;
      }
      s.sp.position.addScaledVector(s.vel, dt);
      const sc = THREE.MathUtils.lerp(s.s0, s.s1, 1 - Math.pow(1 - t, 2));
      s.sp.scale.set(sc, sc, 1);
      s.sp.material.opacity = s.initOpacity * (1 - t);
    }

    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.age += dt;
      const t = s.age / s.duration;
      if (t >= 1) {
        s.mesh.visible = false;
        this.shockwaves.splice(i, 1);
        if (s.isSlash) this.slashPool.push(s);
        else this.ringPool.push(s);
        continue;
      }
      const sc = s.isSlash ? (0.85 + 0.55 * t) : (0.4 + s.maxRadius * (1 - Math.pow(1 - t, 3)));
      s.mesh.scale.set(sc, sc, 1);
      s.mesh.material.opacity = (1 - t) * 0.85;
    }
  }
}

export class FloatingTextManager {
  constructor(container) {
    this.container = container;
    this.items = [];
    this._proj = new THREE.Vector3();
  }

  spawn(worldPos, text, styleClass = '') {
    const el = document.createElement('div');
    el.className = 'dmg-pop' + (styleClass ? ' ' + styleClass : '');
    el.textContent = text;
    this.container.appendChild(el);
    this.items.push({
      el,
      pos: worldPos.clone(),
      vy: 1.6 + Math.random() * 0.4,
      vx: (Math.random() - 0.5) * 0.6,
      age: 0,
      life: styleClass === 'callout' ? 0.92 : 0.70,
    });
  }

  update(dt, camera) {
    const w = window.innerWidth, h = window.innerHeight;
    const damp = Math.pow(0.025, dt);
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.age += dt;
      if (item.age >= item.life) {
        item.el.remove();
        this.items.splice(i, 1);
        continue;
      }
      item.pos.y += item.vy * dt;
      item.pos.x += item.vx * dt;
      item.vy *= damp;
      this._proj.copy(item.pos).project(camera);
      if (this._proj.z > 1) { item.el.style.opacity = '0'; continue; }
      const sx = (this._proj.x * 0.5 + 0.5) * w;
      const sy = (-this._proj.y * 0.5 + 0.5) * h;
      const t = item.age / item.life;
      item.el.style.left = sx + 'px';
      item.el.style.top = sy + 'px';
      item.el.style.opacity = (t > 0.65 ? 1 - (t - 0.65) / 0.35 : 1).toFixed(2);
    }
  }
}
