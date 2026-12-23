import * as THREE from 'three';

const texLoader = new THREE.TextureLoader();

function loadSpriteTex(url) {
  const t = texLoader.load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Dynamic Sword Ribbon Trail (clean early-2000s Ninja Gaiden steel/crimson arc)
export class SwordTrail {
  constructor(scene, maxSegments = 20) {
    this.maxSegments = maxSegments;
    this.points = [];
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
    this.points.length = 0;
    this.geometry.setDrawRange(0, 0);
  }

  update(basePos, tipPos, emit) {
    if (emit) {
      this.points.unshift({ base: basePos.clone(), tip: tipPos.clone() });
      if (this.points.length > this.maxSegments) this.points.pop();
    } else if (this.points.length > 0) {
      this.points.pop();
      if (this.points.length > 0) this.points.pop();
    }
    const len = this.points.length;
    if (len < 2) { this.geometry.setDrawRange(0, 0); return; }
    for (let i = 0; i < len; i++) {
      const p = this.points[i];
      const fade = Math.pow(1 - i / (len - 1), 1.5);
      const vi = i * 6;
      this.positions[vi] = p.tip.x; this.positions[vi+1] = p.tip.y; this.positions[vi+2] = p.tip.z;
      this.positions[vi+3] = p.base.x; this.positions[vi+4] = p.base.y; this.positions[vi+5] = p.base.z;
      this.colors[vi] = this.colorA.r * fade; this.colors[vi+1] = this.colorA.g * fade; this.colors[vi+2] = this.colorA.b * fade;
      this.colors[vi+3] = this.colorB.r * fade * 0.65; this.colors[vi+4] = this.colorB.g * fade * 0.65; this.colors[vi+5] = this.colorB.b * fade * 0.65;
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.color.needsUpdate = true;
    this.geometry.setDrawRange(0, (len - 1) * 6);
  }
}

// Sprite-Based VFX Manager using ALL of Nushi's transparent FX sprites!
export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.sprites = [];
    this.shockwaves = [];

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
  }

  spawnSprite(texKey, pos, opts = {}) {
    const tex = this.tex[texKey];
    if (!tex) return;
    const additive = opts.additive ?? false;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      opacity: opts.opacity ?? 0.95,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      depthWrite: false,
      rotation: opts.rotation ?? (Math.random() * Math.PI * 2),
      color: opts.color ?? 0xffffff,
    });
    const sp = new THREE.Sprite(mat);
    sp.position.copy(pos);
    const s0 = opts.startScale ?? 1.0;
    sp.scale.set(s0, s0, 1);
    this.scene.add(sp);
    this.sprites.push({
      sp,
      vel: opts.vel ? opts.vel.clone() : new THREE.Vector3(0, 0.4, 0),
      age: 0,
      life: opts.life ?? 0.32,
      s0,
      s1: opts.endScale ?? s0 * 1.65,
      initOpacity: opts.opacity ?? 0.95,
    });
  }

  spawnSlashArc(type, pos, yaw) {
    // Ground-angled / forward-facing slash arc sprite matching Nushi's blue/thin/magenta slash arcs!
    const key = type === 'reaper' ? 'reaperSlash' : type === 'ninja' ? 'ninjaSlash' : 'wolfSlash';
    const tex = this.tex[key];
    if (!tex) return;
    const geo = new THREE.PlaneGeometry(type === 'wolf' ? 4.4 : 3.2, type === 'wolf' ? 2.4 : 1.8);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.rotation.set(-Math.PI * 0.42 + (Math.random() - 0.5) * 0.4, yaw, (Math.random() - 0.5) * 0.6);
    this.scene.add(mesh);
    this.shockwaves.push({ mesh, age: 0, duration: 0.22, maxRadius: 1.35, isSlash: true });
  }

  burstHit(pos, heavy = false) {
    this.spawnSprite('bloodMist', pos, { startScale: heavy ? 1.5 : 1.0, endScale: heavy ? 2.7 : 1.9, life: 0.36, opacity: 0.92, color: 0xcc121e });
    this.spawnSprite('bloodSplatter', pos.clone().add(new THREE.Vector3((Math.random()-0.5)*0.45, 0.18, (Math.random()-0.5)*0.45)), {
      startScale: 1.05, endScale: 2.1, life: 0.32, opacity: 0.88, color: 0xb80d18
    });
    this.spawnSprite('sparks', pos, { startScale: heavy ? 0.95 : 0.72, endScale: heavy ? 1.75 : 1.3, life: 0.18, opacity: 0.78, additive: true, color: 0xffd2a8 });
    if (heavy) {
      this.spawnSprite('impact', pos, { startScale: 0.85, endScale: 1.65, life: 0.18, opacity: 0.55, additive: true, color: 0xff8088 });
    }
  }

  spawnExplosion(pos) {
    this.spawnSprite('expFire', pos.clone().add(new THREE.Vector3(0, 1.0, 0)), { startScale: 2.2, endScale: 5.4, life: 0.48, additive: true });
    this.spawnSprite('expDebris', pos.clone().add(new THREE.Vector3(0, 1.2, 0)), { startScale: 2.4, endScale: 5.8, life: 0.52, additive: true });
    this.spawnSprite('smoke', pos.clone().add(new THREE.Vector3(0, 1.5, 0)), { startScale: 2.0, endScale: 5.2, life: 0.85, opacity: 0.8, vel: new THREE.Vector3(0, 1.4, 0) });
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
    this.spawnDust(pos.clone().add(new THREE.Vector3(0, 0.25, 0)), Math.min(1.6, maxRadius * 0.26));
    const geo = new THREE.RingGeometry(0.84, 1.0, 40);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.46,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(pos.x, 0.08, pos.z);
    this.scene.add(mesh);
    this.shockwaves.push({ mesh, age: 0, duration, maxRadius, isSlash: false });
  }

  update(dt) {
    for (let i = this.sprites.length - 1; i >= 0; i--) {
      const s = this.sprites[i];
      s.age += dt;
      const t = s.age / s.life;
      if (t >= 1) {
        this.scene.remove(s.sp);
        s.sp.material.dispose();
        this.sprites.splice(i, 1);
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
        this.scene.remove(s.mesh);
        s.mesh.geometry.dispose();
        s.mesh.material.dispose();
        this.shockwaves.splice(i, 1);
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
      item.vy *= 0.94;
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
