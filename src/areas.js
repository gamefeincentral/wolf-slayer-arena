import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const ARENA_RADIUS = 26;

const texLoader = new THREE.TextureLoader();

function loadTileTex(url, rx = 8, ry = 8) {
  const t = texLoader.load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function loadClampTex(url) {
  const t = texLoader.load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function loadPbrTex(url, rx = 1, ry = 1, isColor = true) {
  const t = texLoader.load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  if (isColor) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Reusable static geometry batcher: merges hundreds of building/prop parts into ~12-16 draw calls
class StaticBatcher {
  constructor() {
    this.buckets = new Map();
    this._mat4 = new THREE.Matrix4();
    this._pos = new THREE.Vector3();
    this._quat = new THREE.Quaternion();
    this._euler = new THREE.Euler();
    this._scale = new THREE.Vector3(1, 1, 1);
  }

  _getBucket(matKey, castShadow) {
    const key = matKey + (castShadow ? '|S' : '|N');
    let arr = this.buckets.get(key);
    if (!arr) {
      arr = { matKey, castShadow, geos: [] };
      this.buckets.set(key, arr);
    }
    return arr;
  }

  addGeo(matKey, rawGeo, x, y, z, rx = 0, ry = 0, rz = 0, castShadow = false) {
    const g = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo.clone();
    if (!g.attributes.uv) {
      const count = g.attributes.position.count;
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(count * 2), 2));
    }
    this._pos.set(x, y, z);
    this._euler.set(rx, ry, rz);
    this._quat.setFromEuler(this._euler);
    this._mat4.compose(this._pos, this._quat, this._scale);
    g.applyMatrix4(this._mat4);
    this._getBucket(matKey, castShadow).geos.push(g);
    rawGeo.dispose();
  }

  addBox(matKey, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, castShadow = false) {
    this.addGeo(matKey, new THREE.BoxGeometry(w, h, d), x, y, z, rx, ry, rz, castShadow);
  }

  addCyl(matKey, rt, rb, h, segs, x, y, z, rx = 0, ry = 0, rz = 0, castShadow = false) {
    this.addGeo(matKey, new THREE.CylinderGeometry(rt, rb, h, segs), x, y, z, rx, ry, rz, castShadow);
  }

  addTorus(matKey, rad, tube, rSegs, tSegs, x, y, z, rx = 0, ry = 0, rz = 0, castShadow = false) {
    this.addGeo(matKey, new THREE.TorusGeometry(rad, tube, rSegs, tSegs), x, y, z, rx, ry, rz, castShadow);
  }

  flush(parentGroup, matMap) {
    for (const bucket of this.buckets.values()) {
      const mat = matMap[bucket.matKey];
      if (!mat || bucket.geos.length === 0) {
        bucket.geos.forEach((g) => g.dispose());
        continue;
      }
      const merged = mergeGeometries(bucket.geos, false);
      bucket.geos.forEach((g) => g.dispose());
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = bucket.castShadow;
      mesh.receiveShadow = true;
      parentGroup.add(mesh);
    }
    this.buckets.clear();
  }
}

const MAX_WOOD_DEBRIS = 120;
const MAX_CLAY_DEBRIS = 48;
const _tmpMat4 = new THREE.Matrix4();
const _tmpPos = new THREE.Vector3();
const _tmpQuat = new THREE.Quaternion();
const _tmpEuler = new THREE.Euler();
const _tmpScale = new THREE.Vector3();

export class AreaManager {
  constructor(scene) {
    this.scene = scene;
    this.areaGroup = new THREE.Group();
    scene.add(this.areaGroup);

    // Preload environment textures once (never leaked across reloads)
    this.tex = {
      forestFloor: loadTileTex('./textures/forest_floor.jpg', 10, 10),
      mossyRock: loadTileTex('./textures/mossy_rock.jpg', 2, 2),
      treeBark: loadTileTex('./textures/tree_bark.jpg', 2, 4),
      deadTree: loadClampTex('./textures/dead_tree.png'),
      forestBackdrop: loadTileTex('./textures/forest_backdrop.jpg', 3, 1),
      rustyMetal: loadTileTex('./textures/rusty_metal.jpg', 2, 2),
      stainedConcrete: loadTileTex('./textures/stained_concrete.jpg', 8, 8),
      stainedConcreteWall: loadTileTex('./textures/stained_concrete.jpg', 2, 1),
      chainlink: loadTileTex('./textures/chainlink_fence.png', 3, 1),
      baseBackdrop: loadTileTex('./textures/base_backdrop.jpg', 3, 1),
      fireFlame: loadClampTex('./textures/fx_rage_flame.png'),
      fireExp: loadClampTex('./textures/fx_exp_fire.png'),
      smoke: loadClampTex('./textures/fx_smoke.png'),
      smoke2: loadClampTex('./textures/fx_smoke2.png'),
      fireGlow: this._makeFireGlowTex(),
    };

    // Cached PBR materials (created once and reused across restarts — zero texture leaks!)
    this.pbrMatCache = new Map();
    this.sharedMats = new Set();

    // Shared fire & smoke SpriteMaterials (5 total instead of 140+!)
    this.fireMats = {
      halo: new THREE.SpriteMaterial({
        map: this.tex.fireGlow, color: 0xff7820, transparent: true, opacity: 0.48,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }),
      outer: new THREE.SpriteMaterial({
        map: this.tex.fireFlame, color: 0xff5a18, transparent: true, opacity: 0.84,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }),
      inner: new THREE.SpriteMaterial({
        map: this.tex.fireExp, color: 0xffcf58, transparent: true, opacity: 0.80,
        blending: THREE.AdditiveBlending, depthWrite: false,
      }),
      smokeA: new THREE.SpriteMaterial({
        map: this.tex.smoke, color: 0x1a1514, transparent: true, opacity: 0.24, depthWrite: false,
      }),
      smokeB: new THREE.SpriteMaterial({
        map: this.tex.smoke2, color: 0x1a1514, transparent: true, opacity: 0.22, depthWrite: false,
      }),
    };
    Object.values(this.fireMats).forEach((m) => this.sharedMats.add(m));

    // Persistent moody lighting rig (1024x1024 shadow map for crisp, fast 60-120fps on mobile)
    this.hemi = new THREE.HemisphereLight(0x9fb2c8, 0x303338, 1.35);
    scene.add(this.hemi);

    this.moonLight = new THREE.DirectionalLight(0xd4e2f0, 2.25);
    this.moonLight.position.set(18, 34, 16);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(1024, 1024);
    this.moonLight.shadow.camera.near = 4;
    this.moonLight.shadow.camera.far = 92;
    const d = 24;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -0.0006;
    scene.add(this.moonLight);
    scene.add(this.moonLight.target);

    this.rimLight = new THREE.DirectionalLight(0xd0e2f5, 2.05);
    this.rimLight.position.set(-22, 15, -24);
    scene.add(this.rimLight);

    // Falling Rain Streaks (reduced from 620 to 360 for cleaner mobile performance)
    const rainCount = 360;
    const rainPositions = new Float32Array(rainCount * 6);
    for (let i = 0; i < rainCount; i++) {
      const rx = (Math.random() - 0.5) * 62;
      const ry = Math.random() * 24;
      const rz = (Math.random() - 0.5) * 62;
      const idx = i * 6;
      rainPositions[idx] = rx; rainPositions[idx + 1] = ry; rainPositions[idx + 2] = rz;
      rainPositions[idx + 3] = rx - 0.14; rainPositions[idx + 4] = ry - 0.95; rainPositions[idx + 5] = rz - 0.08;
    }
    this.rainGeo = new THREE.BufferGeometry();
    this.rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    this.rain = new THREE.LineSegments(
      this.rainGeo,
      new THREE.LineBasicMaterial({ color: 0xb8c4cc, transparent: true, opacity: 0.24 })
    );
    scene.add(this.rain);

    this.currentArea = 0;
    this.isLinear = false;
    this.pickups = [];
    this.colliders = [];
    this.fireFlames = [];
    this.fireLights = [];
    this.fireLightSources = [];
    this.smokePuffs = [];
    this.emberPoints = null;
    this.emberData = null;
    this.weaponTemplates = {};

    // Breakables, pooled debris & small drops
    this.breakables = [];
    this.woodDebrisInst = null;
    this.clayDebrisInst = null;
    this.woodDebris = [];
    this.clayDebris = [];
    this.woodCursor = 0;
    this.clayCursor = 0;
    this.drops = [];
    this._dropGeo = new THREE.OctahedronGeometry(0.24, 0);
    this._dropMatHp = new THREE.MeshBasicMaterial({ color: 0x38e07c });
    this._dropMatRage = new THREE.MeshBasicMaterial({ color: 0xff8c28 });
    this.sharedMats.add(this._dropMatHp);
    this.sharedMats.add(this._dropMatRage);
  }

  setWeaponTemplates(map) {
    this.weaponTemplates = map;
  }

  clearArea() {
    // Properly dispose non-shared geometries & materials so restarting/reopening never leaks GPU memory!
    this.areaGroup.traverse((obj) => {
      if (obj.isMesh || obj.isPoints || obj.isLineSegments) {
        if (obj.geometry && obj.geometry !== this._dropGeo && obj.geometry !== this.rainGeo) {
          obj.geometry.dispose();
        }
        if (obj.material) {
          const arr = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of arr) {
            if (m && !this.sharedMats.has(m) && m.dispose) m.dispose();
          }
        }
      }
    });
    while (this.areaGroup.children.length > 0) {
      this.areaGroup.remove(this.areaGroup.children[0]);
    }
    this.pickups = [];
    this.colliders = [];
    this.fireFlames = [];
    this.fireLights = [];
    this.fireLightSources = [];
    this.smokePuffs = [];
    this.emberPoints = null;
    this.emberData = null;
    this.breakables = [];
    this.woodDebrisInst = null;
    this.clayDebrisInst = null;
    this.woodDebris = [];
    this.clayDebris = [];
    this.woodCursor = 0;
    this.clayCursor = 0;
    this.drops = [];
    this.isLinear = false;
  }

  loadArea(areaNum) {
    this.clearArea();
    this.currentArea = areaNum;

    if (areaNum === 1) this._buildForest();
    else if (areaNum === 2) this._buildMilitaryBase();
    else if (areaNum === 4) this._buildBurningTown();
    else this._buildFinalSanctum();
  }

  _makePbrMat(name, rx = 1, ry = 1, opts = {}) {
    const key = JSON.stringify([name, rx, ry, opts.roughness, opts.metalness, opts.color, opts.skipRoughnessMap, opts.normalScale, opts.side]);
    if (this.pbrMatCache.has(key)) return this.pbrMatCache.get(key);
    const base = './textures/pbr/' + name;
    const cfg = {
      map: loadPbrTex(base + '_albedo.jpg', rx, ry, true),
      normalMap: loadPbrTex(base + '_normal.png', rx, ry, false),
      normalScale: new THREE.Vector2(opts.normalScale ?? 1.15, opts.normalScale ?? 1.15),
      roughness: opts.roughness ?? 0.92,
      metalness: opts.metalness ?? 0.08,
      color: opts.color ?? 0xffffff,
      side: opts.side ?? THREE.FrontSide,
    };
    if (!opts.skipRoughnessMap) {
      cfg.roughnessMap = loadPbrTex(base + '_roughness.jpg', rx, ry, false);
    }
    const mat = new THREE.MeshStandardMaterial(cfg);
    this.pbrMatCache.set(key, mat);
    this.sharedMats.add(mat);
    return mat;
  }

  getPlayerSpawn() {
    if (this.currentArea === 4) {
      return { x: 0, y: 0, z: 53, yaw: Math.PI };
    }
    return { x: 0, y: 0, z: 8, yaw: Math.PI };
  }

  getCorridorHalfWidth(z) {
    // 3D Burning Town outer playable half-widths (building colliders carve out exact streets, plazas & side yards):
    // South Boulevard + East Entry Courtyard (z: 34..58): up to +/-25
    // Grand Market Square + West Blacksmith Side Street + East Tavern Courtyard (z: -4..34): up to +/-29
    // North Crossroad + Side Yards (z: -32..-4): up to +/-23
    // Moonlit Forest Clearing Exit (z: -68..-32): +/-23
    if (z < -32) return 23.0;
    if (z < -4) return 23.0;
    if (z < 34) return 29.0;
    return 25.0;
  }

  constrainPosition(pos, radius = 0.85) {
    if (!this.isLinear) {
      const r = Math.hypot(pos.x, pos.z);
      const maxR = ARENA_RADIUS - 1.2;
      if (r > maxR) {
        pos.x = (pos.x / r) * maxR;
        pos.z = (pos.z / r) * maxR;
      }
      return;
    }
    if (pos.z > 55.8 - radius) pos.z = 55.8 - radius;
    if (pos.z < -65.5 + radius) pos.z = -65.5 + radius;

    const hw = this.getCorridorHalfWidth(pos.z) - radius;
    if (pos.x > hw) pos.x = hw;
    if (pos.x < -hw) pos.x = -hw;

    for (let i = 0; i < this.colliders.length; i++) {
      const c = this.colliders[i];
      if (c.active === false) continue;
      const cx = Math.max(c.minX, Math.min(pos.x, c.maxX));
      const cz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const dSq = dx * dx + dz * dz;
      if (dSq < radius * radius) {
        if (dSq > 0.00001) {
          const d = Math.sqrt(dSq);
          pos.x = cx + (dx / d) * radius;
          pos.z = cz + (dz / d) * radius;
        } else {
          const dl = Math.abs(pos.x - c.minX);
          const dr = Math.abs(c.maxX - pos.x);
          const dn = Math.abs(pos.z - c.minZ);
          const df = Math.abs(c.maxZ - pos.z);
          const m = Math.min(dl, dr, dn, df);
          if (m === dl) pos.x = c.minX - radius;
          else if (m === dr) pos.x = c.maxX + radius;
          else if (m === dn) pos.z = c.minZ - radius;
          else pos.z = c.maxZ + radius;
        }
      }
    }
  }

  updateShadowFocus(focusPos) {
    if (!focusPos) return;
    // Snap shadow camera to texel grid to prevent shadow shimmer while keeping 1024x1024 crisp everywhere
    const snap = 2.0;
    const tx = Math.round(focusPos.x / snap) * snap;
    const tz = Math.round(focusPos.z / snap) * snap;
    this.moonLight.target.position.set(tx, 0, tz);
    this.moonLight.position.set(tx + 18, 34, tz + 16);
    this.moonLight.target.updateMatrixWorld();
    if (this.rain) {
      this.rain.position.set(focusPos.x, 0, focusPos.z);
    }
  }

  getBurningTownEncounters() {
    // 3D Burning Town encounters across Entrance Boulevard, Grand Market Square, Side Streets, North Gatehouse & Forest Clearing
    return [
      // Zone 1: South Entry Boulevard & East Entry Courtyard
      { arch: 'ninja', x: -3.5, z: 42, zone: 1 },
      { arch: 'ninja', x: 4.5, z: 39, zone: 1 },
      { arch: 'cyber_hound', x: 16.5, z: 42, zone: 1 },
      // Zone 2: Grand Town Market Square + Side Streets
      { arch: 'guard_g11', x: -8.0, z: 22, zone: 2 },
      { arch: 'guard_g11', x: 9.5, z: 19, zone: 2 },
      { arch: 'ninja', x: -19.0, z: 18, zone: 2 }, // West Blacksmith Lane
      { arch: 'ninja', x: 18.5, z: 9, zone: 2 },   // East Tavern Courtyard
      { arch: 'sniper', x: 8.5, z: 4, zone: 2 },
      // Zone 3: North Crossroad & Gatehouse Plaza
      { arch: 'cyber_hound', x: -5.5, z: -12, zone: 3 },
      { arch: 'guard_rocket', x: 5.0, z: -18, zone: 3 },
      { arch: 'ninja', x: -1.5, z: -25, zone: 3 },
      // Zone 4: Moonlit Forest Clearing Exit Ambush
      { arch: 'ninja', x: -7.5, z: -44, zone: 4 },
      { arch: 'guard_g11', x: 7.2, z: -46, zone: 4 },
      { arch: 'cyber_hound', x: 0.0, z: -50, zone: 4 },
      { arch: 'sniper', x: -5.0, z: -57, zone: 4 },
      { arch: 'reaper_elite', x: 2.0, z: -55, zone: 4 },
    ];
  }

  _addBackdropCylinder(tex, tint = 0xffffff, height = 46, radius = 64) {
    const geo = new THREE.CylinderGeometry(radius, radius, height, 36, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      color: tint,
      side: THREE.BackSide,
      fog: false,
    });
    const cyl = new THREE.Mesh(geo, mat);
    cyl.position.y = height * 0.36;
    this.areaGroup.add(cyl);
  }

  _addSodiumFloodlight(angle, dist = ARENA_RADIUS + 1.2, intensity = 38) {
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x262826, roughness: 0.72, metalness: 0.65 });
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = -angle + Math.PI / 2;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 8.2, 8), poleMat);
    pole.position.y = 4.1;
    pole.castShadow = true;
    g.add(pole);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 0.7), poleMat);
    hood.position.set(0, 8.2, -0.35);
    g.add(hood);

    const bulb = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.22, 0.16),
      new THREE.MeshBasicMaterial({ color: 0xffd18c })
    );
    bulb.position.set(0, 8.15, -0.72);
    g.add(bulb);
    this.areaGroup.add(g);

    const pt = new THREE.PointLight(0xffb562, intensity, 30, 1.5);
    pt.position.set(Math.cos(angle) * (dist - 2.0), 7.6, Math.sin(angle) * (dist - 2.0));
    this.areaGroup.add(pt);
  }

  _addWeaponCratePickup(x, z, weaponKey, label) {
    const crateMat = new THREE.MeshStandardMaterial({
      map: this.tex.rustyMetal,
      color: 0xa2ab98,
      roughness: 0.74,
      metalness: 0.22,
    });
    const crate = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.75, 1.0), crateMat);
    crate.position.set(x, 0.375, z);
    crate.castShadow = true;
    crate.receiveShadow = true;
    this.areaGroup.add(crate);

    const tpl = this.weaponTemplates[weaponKey];
    let prop = null;
    if (tpl) {
      prop = tpl.clone(true);
      prop.scale.setScalar(1.35);
      prop.position.set(x, 1.12, z);
      this.areaGroup.add(prop);
    }

    const pt = new THREE.PointLight(0xd9b36c, 6, 5.5, 1.6);
    pt.position.set(x, 1.6, z);
    this.areaGroup.add(pt);

    this.pickups.push({
      x, z, weaponKey, label, prop, light: pt, active: true, respawnTimer: 0
    });
  }

  // ============================================================
  // AREA 1: DARK MISTY FOREST (Ninjas)
  // ============================================================
  _buildForest() {
    this.scene.background = new THREE.Color(0x0b1012);
    this.scene.fog = new THREE.FogExp2(0x11191e, 0.017);
    this.hemi.color.setHex(0x94aec0);
    this.hemi.groundColor.setHex(0x2c362a);
    this.hemi.intensity = 1.85;
    this.moonLight.color.setHex(0xcbe0ee);
    this.moonLight.intensity = 3.1;

    this._addBackdropCylinder(this.tex.forestBackdrop, 0xa8b8c0, 44, 62);

    // Forest floor tiled with Nushi's forest_floor_leaves_moss.jpg
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 4, ARENA_RADIUS + 5, 1.0, 48),
      new THREE.MeshStandardMaterial({
        map: this.tex.forestFloor,
        roughness: 0.86,
        metalness: 0.05,
      })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.areaGroup.add(floor);

    // Perimeter gnarly tree trunks (tree_bark.jpg) + Nushi's dead_tree.png cutouts!
    const barkMat = new THREE.MeshStandardMaterial({ map: this.tex.treeBark, roughness: 0.92 });
    const rockMat = new THREE.MeshStandardMaterial({ map: this.tex.mossyRock, roughness: 0.88 });
    const deadTreeMat = new THREE.MeshStandardMaterial({
      map: this.tex.deadTree,
      transparent: true,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.9,
    });

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + (i % 2) * 0.08;
      const r = ARENA_RADIUS + 1.2 + (i % 3) * 2.2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;

      if (i % 2 === 0) {
        // Crossed billboard dead tree using Nushi's transparent dead_tree.png
        const h = 11 + (i % 4) * 2.2;
        const w = h * 0.76;
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), deadTreeMat);
        p1.position.set(x, h * 0.46, z);
        p1.rotation.y = a + Math.PI * 0.5;
        const p2 = p1.clone();
        p2.rotation.y = a;
        this.areaGroup.add(p1, p2);
      } else {
        // Solid mossy tree trunk
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.72, 13, 8), barkMat);
        trunk.position.set(x, 6.2, z);
        trunk.rotation.z = ((i % 3) - 1) * 0.06;
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        this.areaGroup.add(trunk);
      }
    }

    // Mossy boulders & weathered stone ruins around the clearing edge
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + 0.22;
      const r = ARENA_RADIUS - 0.8 + (i % 2) * 1.6;
      const sx = 1.6 + (i % 3) * 0.8;
      const sy = 1.1 + (i % 2) * 0.9;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 1), rockMat);
      rock.scale.set(sx, sy, sx * 0.85);
      rock.position.set(Math.cos(a) * r, sy * 0.45, Math.sin(a) * r);
      rock.rotation.set(i * 0.5, i * 1.1, 0);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.areaGroup.add(rock);
    }

    // Dim moonlit stone lanterns casting subtle warm amber pools
    for (let i = 0; i < 3; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const x = Math.cos(a) * (ARENA_RADIUS - 4.5);
      const z = Math.sin(a) * (ARENA_RADIUS - 4.5);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 0.6), rockMat);
      post.position.set(x, 1.1, z);
      post.castShadow = true;
      this.areaGroup.add(post);
      const pt = new THREE.PointLight(0xd99b52, 16, 18, 1.6);
      pt.position.set(x, 2.5, z);
      this.areaGroup.add(pt);
    }
  }

  // ============================================================
  // AREA 2: MILITARY BASE COMPOUND (Red-Visor Guards w/ G11 & Rocket Launcher)
  // ============================================================
  _buildMilitaryBase() {
    this.scene.background = new THREE.Color(0x0d1012);
    this.scene.fog = new THREE.FogExp2(0x14191e, 0.014);
    this.hemi.color.setHex(0x8a939a);
    this.hemi.groundColor.setHex(0x252420);
    this.moonLight.color.setHex(0xc8d2d8);
    this.hemi.intensity = 1.75;
    this.moonLight.intensity = 2.75;

    this._addBackdropCylinder(this.tex.baseBackdrop, 0x9aa4ac, 46, 64);

    // Wet stained concrete tarmac floor
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 3, ARENA_RADIUS + 4, 1.0, 48),
      new THREE.MeshStandardMaterial({
        map: this.tex.stainedConcrete,
        color: 0x6e7370,
        roughness: 0.56,
        metalness: 0.22,
      })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.areaGroup.add(floor);

    const concreteMat = new THREE.MeshStandardMaterial({ map: this.tex.stainedConcreteWall, roughness: 0.85 });
    const metalMat = new THREE.MeshStandardMaterial({ map: this.tex.rustyMetal, roughness: 0.72, metalness: 0.45 });
    const fenceMat = new THREE.MeshStandardMaterial({
      map: this.tex.chainlink,
      transparent: true,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.6,
      metalness: 0.65,
    });
    const sandbagMat = new THREE.MeshStandardMaterial({ color: 0x5c5744, roughness: 0.94 });

    // Chain-link fence & concrete blast barriers ringing perimeter
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.cos(a) * (ARENA_RADIUS + 0.9);
      const z = Math.sin(a) * (ARENA_RADIUS + 0.9);

      const fence = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4.2), fenceMat);
      fence.position.set(x, 2.6, z);
      fence.rotation.y = -a + Math.PI / 2;
      this.areaGroup.add(fence);

      if (i % 2 === 0) {
        const barrier = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.3, 0.95), concreteMat);
        barrier.position.set(Math.cos(a) * (ARENA_RADIUS + 0.2), 0.65, Math.sin(a) * (ARENA_RADIUS + 0.2));
        barrier.rotation.y = -a + Math.PI / 2;
        barrier.castShadow = true;
        barrier.receiveShadow = true;
        this.areaGroup.add(barrier);
      }
    }

    // Rusted Steel Shipping Containers (Nushi's rusty_corrugated_metal.jpg)
    const containers = [
      { x: -16, z: -15, ry: 0.45 },
      { x:  17, z: -13, ry: -0.6 },
      { x: -17, z:  14, ry: -0.35 },
      { x:  15, z:  16, ry: 0.8 },
    ];
    for (const c of containers) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.9, 2.6), metalMat);
      box.position.set(c.x, 1.45, c.z);
      box.rotation.y = c.ry;
      box.castShadow = true;
      box.receiveShadow = true;
      this.areaGroup.add(box);
    }

    // Stacked Sandbag Barricades
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      const r = 13.5;
      const sb = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.95), sandbagMat);
      sb.position.set(Math.cos(a) * r, 0.45, Math.sin(a) * r);
      sb.rotation.y = -a + Math.PI / 2;
      sb.castShadow = true;
      sb.receiveShadow = true;
      this.areaGroup.add(sb);
    }

    // 4 Warm Sodium-Vapor Military Floodlights
    for (let i = 0; i < 4; i++) {
      this._addSodiumFloodlight((i / 4) * Math.PI * 2 + Math.PI / 4, ARENA_RADIUS + 1.1, 44);
    }

    // Place Shell Railgun & Organic Rifle weapon caches on military supply crates!
    this._addWeaponCratePickup(-9.5, 0, 'shell_railgun', 'SHELL RAILGUN OVERDRIVE');
    this._addWeaponCratePickup(9.5, 0, 'organic_rifle', 'ORGANIC RIFLE OVERDRIVE');
  }

  // ============================================================
  // AREA 3: INNER SANCTUM // CODENAME: REAPER (Final Boss + Ninjas + Guards)
  // ============================================================
  _buildFinalSanctum() {
    this.scene.background = new THREE.Color(0x0c0b0e);
    this.scene.fog = new THREE.FogExp2(0x141216, 0.018);
    this.hemi.color.setHex(0x8c8a98);
    this.hemi.groundColor.setHex(0x261f22);
    this.moonLight.color.setHex(0xd4ccd6);
    this.moonLight.intensity = 1.95;

    this._addBackdropCylinder(this.tex.baseBackdrop, 0x7c7480, 48, 66);

    // Cracked dark stained concrete helipad / sanctum floor
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 3, ARENA_RADIUS + 4, 1.0, 48),
      new THREE.MeshStandardMaterial({
        map: this.tex.stainedConcrete,
        color: 0x5c585a,
        roughness: 0.48,
        metalness: 0.28,
      })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.areaGroup.add(floor);

    // Painted weathered helipad circle (plain worn paint, NOT neon!)
    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(10.5, 11.1, 48),
      new THREE.MeshBasicMaterial({ color: 0x8a7e5c, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.y = 0.02;
    this.areaGroup.add(padRing);

    const concreteMat = new THREE.MeshStandardMaterial({ map: this.tex.stainedConcreteWall, roughness: 0.85 });
    const metalMat = new THREE.MeshStandardMaterial({ map: this.tex.rustyMetal, roughness: 0.72, metalness: 0.5 });
    const fenceMat = new THREE.MeshStandardMaterial({
      map: this.tex.chainlink,
      transparent: true,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.6,
    });

    // Heavy Concrete Pillars + Rusted Steel Wall Panels + Chainlink
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const x = Math.cos(a) * (ARENA_RADIUS + 0.6);
      const z = Math.sin(a) * (ARENA_RADIUS + 0.6);
      if (i % 2 === 0) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(2.2, 7.5, 2.2), concreteMat);
        pil.position.set(x, 3.75, z);
        pil.rotation.y = -a;
        pil.castShadow = true;
        pil.receiveShadow = true;
        this.areaGroup.add(pil);
      } else {
        const f = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 4.4), fenceMat);
        f.position.set(x, 2.2, z);
        f.rotation.y = -a + Math.PI / 2;
        this.areaGroup.add(f);
      }
    }

    // Two weathered bunker structures
    for (const side of [-1, 1]) {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(7.0, 3.4, 3.8), metalMat);
      bk.position.set(side * 18, 1.7, -14);
      bk.rotation.y = side * -0.4;
      bk.castShadow = true;
      this.areaGroup.add(bk);
    }

    // Harsh sodium floodlights
    for (let i = 0; i < 4; i++) {
      this._addSodiumFloodlight((i / 4) * Math.PI * 2, ARENA_RADIUS + 1.1, 46);
    }

    this._addWeaponCratePickup(0, -12, 'shell_railgun', 'SHELL RAILGUN OVERDRIVE');
  }


  // ============================================================
  // AREA 4: BURNING TOWN -> FOREST EXIT (Ninja Gaiden Linear Stage)
  // ============================================================

  // ============================================================
  // AREA 4: 3D BURNING TOWN -> MOONLIT FOREST EXIT
  // ============================================================
  _makeFireGlowTex() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(64, 72, 4, 64, 64, 60);
    grad.addColorStop(0.0, 'rgba(255, 245, 190, 1.0)');
    grad.addColorStop(0.28, 'rgba(255, 150, 36, 0.85)');
    grad.addColorStop(0.62, 'rgba(220, 58, 12, 0.35)');
    grad.addColorStop(1.0, 'rgba(80, 10, 0, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  _addColliderBox(cx, cz, w, d) {
    const col = {
      minX: cx - w * 0.5,
      maxX: cx + w * 0.5,
      minZ: cz - d * 0.5,
      maxZ: cz + d * 0.5,
      active: true,
    };
    this.colliders.push(col);
    return col;
  }

  _addFireCluster(x, y, z, scale = 1.0, registerLight = false, lightIntensity = 28, addSmoke = true) {
    // Shared SpriteMaterials — zero material churn, low overdraw!
    const halo = new THREE.Sprite(this.fireMats.halo);
    halo.position.set(x, y + 0.65 * scale, z);
    halo.scale.set(2.4 * scale, 2.5 * scale, 1);
    this.areaGroup.add(halo);
    this.fireFlames.push({
      mesh: halo, baseX: x, baseY: y + 0.65 * scale, baseZ: z,
      baseW: 2.4 * scale, baseH: 2.5 * scale,
      phase: Math.random() * Math.PI * 2, speed: 6.5 + Math.random() * 3.0,
    });

    const outer = new THREE.Sprite(this.fireMats.outer);
    outer.position.set(x - 0.14 * scale, y + 0.9 * scale, z + 0.08 * scale);
    outer.scale.set(1.55 * scale, 2.35 * scale, 1);
    this.areaGroup.add(outer);
    this.fireFlames.push({
      mesh: outer, baseX: x - 0.14 * scale, baseY: y + 0.9 * scale, baseZ: z + 0.08 * scale,
      baseW: 1.55 * scale, baseH: 2.35 * scale,
      phase: Math.random() * Math.PI * 2, speed: 9.5 + Math.random() * 2.5,
    });

    const inner = new THREE.Sprite(this.fireMats.inner);
    inner.position.set(x + 0.12 * scale, y + 0.68 * scale, z - 0.06 * scale);
    inner.scale.set(1.05 * scale, 1.55 * scale, 1);
    this.areaGroup.add(inner);
    this.fireFlames.push({
      mesh: inner, baseX: x + 0.12 * scale, baseY: y + 0.68 * scale, baseZ: z - 0.06 * scale,
      baseW: 1.05 * scale, baseH: 1.55 * scale,
      phase: Math.random() * Math.PI * 2, speed: 12.8 + Math.random() * 2.5,
    });

    if (addSmoke) {
      for (let s = 0; s < 2; s++) {
        const puff = new THREE.Sprite(s === 0 ? this.fireMats.smokeA : this.fireMats.smokeB);
        puff.position.set(x, y + 1.5 + s * 2.4, z);
        puff.scale.setScalar(1.6 * scale);
        this.areaGroup.add(puff);
        this.smokePuffs.push({
          mesh: puff,
          originX: x + (Math.random() - 0.5) * 0.4 * scale,
          originY: y + 1.1 * scale,
          originZ: z + (Math.random() - 0.5) * 0.4 * scale,
          life: (s * 0.5) + Math.random() * 0.2,
          speed: 0.18 + Math.random() * 0.07,
          scale,
        });
      }
    }

    if (registerLight) {
      this.fireLightSources.push({
        x, y: y + 2.2 * scale, z,
        intensity: lightIntensity,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  // Batched multi-story timber-and-plaster burning building (adds directly to StaticBatcher!)
  _addBatchedBuilding(batch, x, z, w, h, d, facing = 'east', opts = {}) {
    // facing: 'east' (+x), 'west' (-x), 'south' (+z), 'north' (-z)
    const fireLevel = opts.fireLevel ?? 1.0;
    const isBg = Boolean(opts.background);
    const hasPorch = !isBg && (opts.porch !== false);
    const castShell = !isBg;

    const baseH = 0.85;
    const floor1H = h * 0.50;
    const floor2H = h - floor1H;
    const ridgeY = baseH + h + 2.35;

    // Stone plinth & lower/upper plaster shells
    batch.addBox('stone', w + 0.35, baseH, d + 0.35, x, baseH * 0.5, z, 0, 0, 0, false);
    batch.addBox('plaster', w, floor1H, d, x, baseH + floor1H * 0.5, z, 0, 0, 0, castShell);
    batch.addBox('plaster', w + 0.36, floor2H, d + 0.30, x, baseH + floor1H + floor2H * 0.5, z, 0, 0, 0, castShell);

    // Timber belt beam, corner posts & mid-wall framing studs
    batch.addBox('woodCharred', w + 0.58, 0.28, d + 0.52, x, baseH + floor1H, z, 0, 0, 0, false);
    batch.addBox('woodCharred', w + 0.44, 0.22, d + 0.44, x, baseH + h - 0.12, z, 0, 0, 0, false);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        batch.addBox('woodCharred', 0.34, h + 0.2, 0.34, x + sx * (w * 0.5 + 0.06), baseH + h * 0.5, z + sz * (d * 0.5 + 0.06), 0, 0, 0, false);
      }
    }

    // Pitched gabled roof (oriented along longer axis)
    const alongZ = d >= w;
    if (alongZ) {
      const slopeLen = (w * 0.5 + 1.05) / Math.cos(0.46);
      batch.addBox('woodCharred', slopeLen, 0.26, d + 1.2, x - (w * 0.25 + 0.26), baseH + h + 1.15, z, 0, 0, 0.46, castShell);
      batch.addBox('woodCharred', slopeLen, 0.26, d + 1.2, x + (w * 0.25 + 0.26), baseH + h + 1.15, z, 0, 0, -0.46, castShell);
      batch.addBox('woodWeathered', 0.32, 0.34, d + 1.35, x, ridgeY, z, 0, 0, 0, false);
      // Gable infill triangles approximated with stepped blocks
      for (const gz of [-d * 0.5, d * 0.5]) {
        batch.addBox('plaster', w * 0.62, 1.2, 0.25, x, baseH + h + 0.6, z + gz, 0, 0, 0, false);
        batch.addBox('plaster', w * 0.30, 0.9, 0.25, x, baseH + h + 1.45, z + gz, 0, 0, 0, false);
      }
    } else {
      const slopeLen = (d * 0.5 + 1.05) / Math.cos(0.46);
      batch.addBox('woodCharred', w + 1.2, 0.26, slopeLen, x, baseH + h + 1.15, z - (d * 0.25 + 0.26), -0.46, 0, 0, castShell);
      batch.addBox('woodCharred', w + 1.2, 0.26, slopeLen, x, baseH + h + 1.15, z + (d * 0.25 + 0.26), 0.46, 0, 0, castShell);
      batch.addBox('woodWeathered', w + 1.35, 0.34, 0.32, x, ridgeY, z, 0, 0, 0, false);
      for (const gx of [-w * 0.5, w * 0.5]) {
        batch.addBox('plaster', 0.25, 1.2, d * 0.62, x + gx, baseH + h + 0.6, z, 0, 0, 0, false);
        batch.addBox('plaster', 0.25, 0.9, d * 0.30, x + gx, baseH + h + 1.45, z, 0, 0, 0, false);
      }
    }

    // Stone chimney
    batch.addBox('stone', 1.15, 2.5, 1.15, x + w * 0.22, ridgeY + 0.5, z - d * 0.2, 0, 0, 0, false);

    // Framed glowing windows + front porch/awning on the street-facing side
    const addWin = (wx, wy, wz, alongXAxis, burning) => {
      const matKey = burning ? 'winFire' : 'winWarm';
      if (alongXAxis) {
        batch.addBox(matKey, 1.2, 1.0, 0.08, wx, wy, wz);
        batch.addBox('woodCharred', 1.44, 0.14, 0.18, wx, wy + 0.55, wz);
        batch.addBox('woodCharred', 1.44, 0.14, 0.18, wx, wy - 0.55, wz);
        batch.addBox('woodCharred', 0.14, 1.1, 0.18, wx - 0.65, wy, wz);
        batch.addBox('woodCharred', 0.14, 1.1, 0.18, wx + 0.65, wy, wz);
      } else {
        batch.addBox(matKey, 0.08, 1.0, 1.2, wx, wy, wz);
        batch.addBox('woodCharred', 0.18, 0.14, 1.44, wx, wy + 0.55, wz);
        batch.addBox('woodCharred', 0.18, 0.14, 1.44, wx, wy - 0.55, wz);
        batch.addBox('woodCharred', 0.18, 1.1, 0.14, wx, wy, wz - 0.65);
        batch.addBox('woodCharred', 0.18, 1.1, 0.14, wx, wy, wz + 0.65);
      }
    };

    const y1 = baseH + floor1H * 0.54;
    const y2 = baseH + floor1H + floor2H * 0.52;
    if (facing === 'east' || facing === 'west') {
      const s = facing === 'east' ? 1 : -1;
      const fx1 = x + s * (w * 0.5 + 0.06);
      const fx2 = x + s * (w * 0.5 + 0.24);
      // Door + windows
      batch.addBox('woodWeathered', 0.18, 2.2, 1.3, fx1, baseH + 1.1, z - d * 0.22);
      addWin(fx1, y1, z + d * 0.22, false, fireLevel > 0.9);
      addWin(fx2, y2, z - d * 0.24, false, true);
      addWin(fx2, y2, z + d * 0.24, false, fireLevel > 1.05);
      if (hasPorch) {
        // Porch awning & support posts
        batch.addBox('woodWeathered', 1.9, 0.15, d * 0.72, x + s * (w * 0.5 + 0.95), baseH + floor1H - 0.12, z, 0, 0, -s * 0.26);
        for (const pz of [-d * 0.30, d * 0.30]) {
          batch.addBox('woodCharred', 0.20, floor1H + baseH - 0.3, 0.20, x + s * (w * 0.5 + 1.65), (floor1H + baseH) * 0.5 - 0.15, z + pz);
        }
      }
    } else {
      const s = facing === 'south' ? 1 : -1;
      const fz1 = z + s * (d * 0.5 + 0.06);
      const fz2 = z + s * (d * 0.5 + 0.22);
      batch.addBox('woodWeathered', 1.3, 2.2, 0.18, x - w * 0.22, baseH + 1.1, fz1);
      addWin(x + w * 0.22, y1, fz1, true, fireLevel > 0.9);
      addWin(x - w * 0.24, y2, fz2, true, true);
      addWin(x + w * 0.24, y2, fz2, true, fireLevel > 1.05);
      if (hasPorch) {
        batch.addBox('woodWeathered', w * 0.72, 0.15, 1.9, x, baseH + floor1H - 0.12, z + s * (d * 0.5 + 0.95), s * 0.26, 0, 0);
        for (const px of [-w * 0.30, w * 0.30]) {
          batch.addBox('woodCharred', 0.20, floor1H + baseH - 0.3, 0.20, x + px, (floor1H + baseH) * 0.5 - 0.15, z + s * (d * 0.5 + 1.65));
        }
      }
    }

    // Real burning rooftops & eaves!
    if (fireLevel > 0.5) {
      this._addFireCluster(x, ridgeY - 0.3, z, 1.35 * fireLevel, !isBg && fireLevel >= 1.1, 32, !isBg);
      if (!isBg && fireLevel >= 1.0) {
        const s = (facing === 'east' || facing === 'south') ? 1 : -1;
        const ex = (facing === 'east' || facing === 'west') ? x + s * (w * 0.5 + 0.3) : x + w * 0.24;
        const ez = (facing === 'south' || facing === 'north') ? z + s * (d * 0.5 + 0.3) : z + d * 0.22;
        this._addFireCluster(ex, y2 - 0.2, ez, 0.95 * fireLevel, false, 0, false);
      }
    }

    if (!isBg) {
      const padX = (facing === 'east' || facing === 'west') && hasPorch ? 1.5 : 0.4;
      const padZ = (facing === 'south' || facing === 'north') && hasPorch ? 1.5 : 0.4;
      this._addColliderBox(x, z, w + padX, d + padZ);
    }
  }

  // ---- BREAKABLE OBJECTS & POOLED DEBRIS SYSTEM ----
  _initDebrisPools(mats) {
    // 1 draw call for all wooden planks/staves, 1 draw call for all clay/stone shards
    const woodGeo = new THREE.BoxGeometry(0.62, 0.12, 0.16);
    this.woodDebrisInst = new THREE.InstancedMesh(woodGeo, mats.woodWeathered, MAX_WOOD_DEBRIS);
    this.woodDebrisInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.woodDebrisInst.frustumCulled = false;
    this.woodDebrisInst.count = 0;
    this.areaGroup.add(this.woodDebrisInst);

    const clayGeo = new THREE.DodecahedronGeometry(0.14, 0);
    this.clayDebrisInst = new THREE.InstancedMesh(clayGeo, mats.clay, MAX_CLAY_DEBRIS);
    this.clayDebrisInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.clayDebrisInst.frustumCulled = false;
    this.clayDebrisInst.count = 0;
    this.areaGroup.add(this.clayDebrisInst);

    this.woodDebris = [];
    this.clayDebris = [];
    this.woodCursor = 0;
    this.clayCursor = 0;
  }

  _spawnDebris(isClay, origin, impulseDir, count = 8) {
    const arr = isClay ? this.clayDebris : this.woodDebris;
    const cap = isClay ? MAX_CLAY_DEBRIS : MAX_WOOD_DEBRIS;
    for (let i = 0; i < count; i++) {
      const idx = isClay ? (this.clayCursor++ % cap) : (this.woodCursor++ % cap);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.8 + Math.random() * 5.2;
      arr[idx] = {
        px: origin.x + (Math.random() - 0.5) * 0.7,
        py: origin.y + 0.25 + Math.random() * 0.7,
        pz: origin.z + (Math.random() - 0.5) * 0.7,
        vx: impulseDir.x * (3.0 + Math.random() * 3.5) + Math.cos(ang) * spd,
        vy: 3.4 + Math.random() * 4.8,
        vz: impulseDir.z * (3.0 + Math.random() * 3.5) + Math.sin(ang) * spd,
        rx: Math.random() * Math.PI,
        ry: Math.random() * Math.PI,
        rz: Math.random() * Math.PI,
        vrx: (Math.random() - 0.5) * 14,
        vry: (Math.random() - 0.5) * 14,
        vrz: (Math.random() - 0.5) * 14,
        sx: isClay ? (0.7 + Math.random() * 0.8) : (0.65 + Math.random() * 0.9),
        sy: isClay ? (0.7 + Math.random() * 0.8) : (0.8 + Math.random() * 0.6),
        sz: isClay ? (0.7 + Math.random() * 0.8) : (0.7 + Math.random() * 0.8),
        settled: false,
        bounces: 0,
      };
    }
  }

  _addBreakable(kind, x, z, rotY, mats) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const pb = new StaticBatcher();
    let colW = 1.1, colD = 1.1, radius = 0.85, hp = 30, debrisCount = 7, isClay = false;

    if (kind === 'barrel') {
      pb.addCyl('woodWeathered', 0.38, 0.35, 0.96, 8, -0.32, 0.48, 0);
      pb.addCyl('woodWeathered', 0.38, 0.35, 0.96, 8, 0.36, 0.48, 0.24);
      pb.addCyl('woodCharred', 0.36, 0.34, 0.90, 8, 0.18, 0.36, -0.46, 0, 0, Math.PI / 2);
      pb.addCyl('metalWorn', 0.39, 0.39, 0.08, 8, -0.32, 0.72, 0);
      pb.addCyl('metalWorn', 0.39, 0.39, 0.08, 8, 0.36, 0.72, 0.24);
      colW = 1.45; colD = 1.45; radius = 1.05; hp = 28; debrisCount = 9;
    } else if (kind === 'crate') {
      pb.addBox('woodWeathered', 0.95, 0.92, 0.95, -0.35, 0.46, 0);
      pb.addBox('woodWeathered', 0.72, 0.70, 0.72, -0.18, 1.25, 0.06, 0, -0.35, 0);
      pb.addBox('woodCharred', 0.84, 0.82, 0.84, 0.45, 0.41, 0.25, 0, 0.25, 0);
      colW = 1.65; colD = 1.35; radius = 1.1; hp = 32; debrisCount = 10;
    } else if (kind === 'pot') {
      for (const [px, pz, sc] of [[-0.28, 0.1, 1.0], [0.28, -0.12, 0.85], [0.05, 0.32, 0.72]]) {
        pb.addCyl('clay', 0.18 * sc, 0.26 * sc, 0.62 * sc, 8, px, 0.31 * sc, pz);
        pb.addCyl('clay', 0.15 * sc, 0.12 * sc, 0.16 * sc, 8, px, 0.66 * sc, pz);
      }
      colW = 1.0; colD = 1.0; radius = 0.85; hp = 18; debrisCount = 9; isClay = true;
    } else if (kind === 'fence') {
      for (const fx of [-1.2, 0, 1.2]) pb.addBox('woodCharred', 0.18, 1.12, 0.18, fx, 0.56, 0);
      for (const ry of [0.38, 0.82]) pb.addBox('woodWeathered', 2.8, 0.14, 0.10, 0, ry, 0);
      colW = 2.8; colD = 0.45; radius = 1.4; hp = 24; debrisCount = 8;
    } else if (kind === 'cart') {
      pb.addBox('woodWeathered', 2.4, 0.18, 1.35, 0, 0.58, 0, 0, 0, 0.14);
      pb.addBox('woodWeathered', 0.85, 0.70, 0.85, -0.35, 0.98, 0, 0, 0.3, 0);
      pb.addTorus('woodWeathered', 0.46, 0.07, 5, 10, -0.25, 0.46, 0.74);
      pb.addTorus('woodWeathered', 0.44, 0.06, 5, 10, 0.85, 0.08, -0.76, Math.PI / 2, 0, 0);
      for (const sz of [-0.62, 0.62]) pb.addBox('woodCharred', 2.4, 0.40, 0.10, 0, 0.84, sz, 0, 0, 0.14);
      colW = 2.5; colD = 1.5; radius = 1.55; hp = 46; debrisCount = 12;
    } else if (kind === 'stall') {
      pb.addBox('woodWeathered', 3.2, 0.95, 1.3, 0, 0.475, 0);
      for (const sx of [-1.45, 1.45]) {
        for (const sz of [-0.55, 0.55]) pb.addBox('woodCharred', 0.16, 2.55, 0.16, sx, 1.275, sz);
      }
      pb.addBox('woodCharred', 3.7, 0.16, 0.16, 0, 2.42, 0.95);
      pb.addBox('woodCharred', 0.62, 0.46, 0.55, -0.7, 1.18, 0.1);
      pb.addBox('stallCloth', 3.6, 0.14, 1.9, 0, 2.58, 0.05, 0.22, 0, 0);
      pb.addCyl('clay', 0.18, 0.24, 0.52, 7, 0.75, 1.21, -0.05);
      colW = 3.3; colD = 1.5; radius = 1.85; hp = 52; debrisCount = 14;
    }
    pb.flush(g, mats);

    this.areaGroup.add(g);
    const cos = Math.abs(Math.cos(rotY)), sin = Math.abs(Math.sin(rotY));
    const aabbW = colW * cos + colD * sin;
    const aabbD = colW * sin + colD * cos;
    const collider = this._addColliderBox(x, z, aabbW, aabbD);

    this.breakables.push({
      id: this.breakables.length,
      kind,
      mesh: g,
      pos: new THREE.Vector3(x, 0, z),
      radius,
      hp,
      maxHp: hp,
      broken: false,
      shakeTimer: 0,
      debrisCount,
      isClay,
      collider,
    });
  }

  _breakProp(b, impulseDir, onBreak) {
    if (b.broken) return;
    b.broken = true;
    b.mesh.visible = false;
    if (b.collider) b.collider.active = false;
    this._spawnDebris(b.isClay, b.pos, impulseDir, b.debrisCount);

    // ~30% chance to spawn a small HP or Rage pickup orb
    if (Math.random() < 0.30 && this.drops.length < 10) {
      const isHp = Math.random() < 0.55;
      const orb = new THREE.Mesh(this._dropGeo, isHp ? this._dropMatHp : this._dropMatRage);
      orb.position.set(b.pos.x, 0.65, b.pos.z);
      this.areaGroup.add(orb);
      this.drops.push({
        mesh: orb,
        pos: orb.position,
        kind: isHp ? 'hp' : 'rage',
        amount: isHp ? 10 : 14,
        age: 0,
        life: 20,
      });
    }

    if (onBreak) onBreak(b);
  }

  hitBreakablesInArc(origin, fwd, range, minDot, dmg, onBreak) {
    let brokenCount = 0;
    for (let i = 0; i < this.breakables.length; i++) {
      const b = this.breakables[i];
      if (b.broken) continue;
      const dx = b.pos.x - origin.x;
      const dz = b.pos.z - origin.z;
      const dist = Math.hypot(dx, dz);
      if (dist > range + b.radius) continue;
      if (minDot > -1.0 && dist > 0.5) {
        const dot = (dx / dist) * fwd.x + (dz / dist) * fwd.z;
        if (dot < minDot - 0.15) continue;
      }
      b.hp -= dmg;
      b.shakeTimer = 0.16;
      if (b.hp <= 0) {
        const dir = dist > 0.05 ? new THREE.Vector3(dx / dist, 0, dz / dist) : fwd.clone();
        this._breakProp(b, dir, onBreak);
        brokenCount++;
      }
    }
    return brokenCount;
  }

  hitBreakablesInRadius(origin, radius, dmg, onBreak) {
    let brokenCount = 0;
    for (let i = 0; i < this.breakables.length; i++) {
      const b = this.breakables[i];
      if (b.broken) continue;
      const dx = b.pos.x - origin.x;
      const dz = b.pos.z - origin.z;
      const dist = Math.hypot(dx, dz);
      if (dist > radius + b.radius) continue;
      b.hp -= dmg;
      b.shakeTimer = 0.16;
      if (b.hp <= 0) {
        const dir = dist > 0.05 ? new THREE.Vector3(dx / dist, 0, dz / dist) : new THREE.Vector3(0, 0, -1);
        this._breakProp(b, dir, onBreak);
        brokenCount++;
      }
    }
    return brokenCount;
  }

  collectDropsNear(playerPos, onCollect) {
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      const dx = playerPos.x - d.pos.x;
      const dz = playerPos.z - d.pos.z;
      const distSq = dx * dx + dz * dz;
      if (distSq < 12.0) {
        // Gently pull toward wolf
        const dist = Math.sqrt(distSq) || 0.01;
        d.pos.x += (dx / dist) * 0.16;
        d.pos.z += (dz / dist) * 0.16;
      }
      if (distSq < 1.8) {
        this.areaGroup.remove(d.mesh);
        this.drops.splice(i, 1);
        if (onCollect) onCollect(d);
      }
    }
  }

  getBreakablesDebug() {
    const total = this.breakables.length;
    const broken = this.breakables.filter((b) => b.broken).length;
    return {
      total,
      broken,
      intact: total - broken,
      woodDebrisCount: this.woodDebris.length,
      clayDebrisCount: this.clayDebris.length,
      drops: this.drops.length,
      sample: this.breakables.slice(0, 8).map((b) => ({
        id: b.id, kind: b.kind, x: +b.pos.x.toFixed(1), z: +b.pos.z.toFixed(1), broken: b.broken,
      })),
    };
  }

  _buildBurningTown() {
    this.isLinear = true;

    // Dark gritty burning-village atmosphere (early-2000s Ninja Gaiden feel)
    this.scene.background = new THREE.Color(0x0c0707);
    this.scene.fog = new THREE.FogExp2(0x160c0a, 0.0115);
    this.hemi.color.setHex(0x886e68);
    this.hemi.groundColor.setHex(0x2a1712);
    this.hemi.intensity = 1.32;
    this.moonLight.color.setHex(0xc8b4a6);
    this.moonLight.intensity = 1.82;

    // Cached PBR materials (Nushi's approved textures)
    const mats = {
      stoneRoad: this._makePbrMat('stone', 10, 22, { roughness: 0.86, color: 0x908882 }),
      stonePlaza: this._makePbrMat('stone', 12, 10, { roughness: 0.86, color: 0x948b84 }),
      stone: this._makePbrMat('stone', 2, 2, { roughness: 0.90, color: 0x847d77 }),
      dirt: this._makePbrMat('dirt_packed', 16, 26, { roughness: 1.0, metalness: 0.0, skipRoughnessMap: true, color: 0x624e3e }),
      forestTrail: this._makePbrMat('dirt_packed', 3, 8, { roughness: 1.0, metalness: 0.0, skipRoughnessMap: true, color: 0x6d5642 }),
      forestFloor: this._makePbrMat('foliage_forest_floor', 16, 14, { roughness: 1.0, metalness: 0.0, skipRoughnessMap: true, color: 0x6f8562 }),
      woodCharred: this._makePbrMat('wood_charred', 2, 2, { roughness: 0.92, color: 0x7c6f68 }),
      woodWeathered: this._makePbrMat('wood_weathered', 2, 2, { roughness: 0.88, color: 0x8e7e6e }),
      plaster: this._makePbrMat('stone', 3, 2, { roughness: 0.95, color: 0x786b5e }),
      metalWorn: this._makePbrMat('metal_worn', 2, 2, { roughness: 0.56, metalness: 0.68, color: 0x989694 }),
      clay: new THREE.MeshStandardMaterial({ color: 0x8c4e32, roughness: 0.84, metalness: 0.04 }),
      stallCloth: this._makePbrMat('wood_charred', 2, 1, { roughness: 0.96, metalness: 0.0, color: 0x7a3428 }),
      winFire: new THREE.MeshBasicMaterial({ color: 0xff8424 }),
      winWarm: new THREE.MeshBasicMaterial({ color: 0x6e3a1c }),
      pineLeaf: new THREE.MeshStandardMaterial({ color: 0x203528, roughness: 0.94, metalness: 0.02 }),
    };

    this._initDebrisPools(mats);
    const batch = new StaticBatcher();

    // ============================================================
    // 1. GROUND LAYERS: Wide Town Dirt, Boulevard, Market Square, Side Streets, Forest Floor
    // ============================================================
    const townDirt = new THREE.Mesh(new THREE.PlaneGeometry(92, 96), mats.dirt);
    townDirt.rotation.x = -Math.PI / 2;
    townDirt.position.set(0, -0.04, 14);
    townDirt.receiveShadow = true;
    this.areaGroup.add(townDirt);

    // Wide Main Cobblestone Boulevard (South Gate z=+58 -> North Gate z=-32)
    const mainRoad = new THREE.Mesh(new THREE.PlaneGeometry(16, 90), mats.stoneRoad);
    mainRoad.rotation.x = -Math.PI / 2;
    mainRoad.position.set(0, 0.0, 13);
    mainRoad.receiveShadow = true;
    this.areaGroup.add(mainRoad);

    // Grand Town Market Square Cobblestone Plaza (42m wide x 36m long!)
    const plazaFloor = new THREE.Mesh(new THREE.PlaneGeometry(42, 36), mats.stonePlaza);
    plazaFloor.rotation.x = -Math.PI / 2;
    plazaFloor.position.set(0, 0.008, 15);
    plazaFloor.receiveShadow = true;
    this.areaGroup.add(plazaFloor);

    // West Blacksmith Side Street & East Tavern Courtyard stone paving
    const westLane = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), mats.stone);
    westLane.rotation.x = -Math.PI / 2;
    westLane.position.set(-22, 0.006, 18);
    westLane.receiveShadow = true;
    this.areaGroup.add(westLane);

    const eastYard = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), mats.stone);
    eastYard.rotation.x = -Math.PI / 2;
    eastYard.position.set(21, 0.006, 9);
    eastYard.receiveShadow = true;
    this.areaGroup.add(eastYard);

    // Low stone curbs framing the main boulevard & square corners
    batch.addBox('stone', 0.7, 0.22, 22, -8.3, 0.11, 45);
    batch.addBox('stone', 0.7, 0.22, 24, -8.3, 0.11, -18);
    batch.addBox('stone', 0.7, 0.22, 24, 8.3, 0.11, -18);

    // Forest Floor beyond North Gate (z = -32 to -84)
    const forestFloor = new THREE.Mesh(new THREE.PlaneGeometry(88, 56), mats.forestFloor);
    forestFloor.rotation.x = -Math.PI / 2;
    forestFloor.position.set(0, -0.01, -59);
    forestFloor.receiveShadow = true;
    this.areaGroup.add(forestFloor);

    // Organic segmented woodland trail leading out of the North Gate
    const trailSegs = [
      { x: 0.0,  z: -35.5, w: 5.2, d: 8.5, rot: 0.0 },
      { x: -0.4, z: -42.5, w: 4.2, d: 8.5, rot: 0.08 },
      { x: -0.8, z: -49.5, w: 3.6, d: 8.5, rot: 0.04 },
      { x: -0.3, z: -56.5, w: 3.2, d: 8.5, rot: -0.08 },
      { x: 0.3,  z: -63.0, w: 2.8, d: 8.5, rot: -0.05 },
    ];
    for (const seg of trailSegs) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(seg.w, seg.d), mats.forestTrail);
      p.rotation.x = -Math.PI / 2;
      p.rotation.z = seg.rot;
      p.position.set(seg.x, 0.012, seg.z);
      p.receiveShadow = true;
      this.areaGroup.add(p);
    }

    // ============================================================
    // 2. SOUTH ENTRANCE GATE (z = +57)
    // ============================================================
    for (const side of [-1, 1]) {
      batch.addBox('stone', 2.4, 6.4, 2.4, side * 6.8, 3.2, 57.2, 0, 0, 0, true);
      batch.addBox('woodCharred', 2.7, 0.5, 2.7, side * 6.8, 6.5, 57.2);
      batch.addBox('stone', 18, 3.8, 1.5, side * 16.5, 1.9, 57.2);
    }
    batch.addBox('woodCharred', 16.4, 0.9, 1.8, 0, 6.2, 57.2, 0, 0, 0, true);

    // ============================================================
    // 3. 3D TOWN ARCHITECTURE: STREETS, PLAZA, COURTYARDS & SIDE STREETS
    // ============================================================
    // Zone 1: South Entry Boulevard (West buildings + East Entry Courtyard framed by buildings)
    this._addBatchedBuilding(batch, -18.5, 48, 8.2, 5.4, 10.5, 'east', { fireLevel: 1.05 });
    this._addBatchedBuilding(batch, -18.5, 35, 8.2, 6.2, 10.0, 'east', { fireLevel: 1.15 });
    // East Entry Courtyard is open at x = +12..+24, z = +36..+50, framed by buildings on north, east & south
    this._addBatchedBuilding(batch, 16.5, 52.5, 8.5, 5.0, 7.2, 'north', { fireLevel: 0.95, porch: false });
    this._addBatchedBuilding(batch, 29.0, 43.0, 7.8, 5.8, 13.0, 'west', { fireLevel: 1.10 });
    this._addBatchedBuilding(batch, 18.0, 32.5, 8.8, 5.6, 7.6, 'west', { fireLevel: 1.05 });

    // Zone 2: Grand Market Square Perimeter + West Blacksmith Lane (z=10..26) + East Tavern Courtyard (z=2..16)
    // West side of square (gap at z = 10..26 opens into West Blacksmith Side Street!)
    this._addBatchedBuilding(batch, -25.5, 29.5, 9.0, 6.0, 8.2, 'south', { fireLevel: 1.10 });
    this._addBatchedBuilding(batch, -34.5, 18.0, 7.6, 5.4, 14.0, 'east', { fireLevel: 1.15 }); // End of West Blacksmith Lane
    this._addBatchedBuilding(batch, -25.5, 6.0, 9.0, 6.4, 8.8, 'north', { fireLevel: 1.20 });
    // Blacksmith Forge Shed inside West Side Street
    batch.addBox('stone', 3.4, 1.2, 2.2, -28.0, 0.6, 18.0);
    batch.addBox('woodCharred', 0.24, 3.2, 0.24, -29.5, 1.6, 16.8);
    batch.addBox('woodCharred', 0.24, 3.2, 0.24, -26.5, 1.6, 16.8);
    batch.addBox('woodCharred', 0.24, 3.2, 0.24, -29.5, 1.6, 19.2);
    batch.addBox('woodCharred', 0.24, 3.2, 0.24, -26.5, 1.6, 19.2);
    batch.addBox('woodWeathered', 4.2, 0.2, 3.4, -28.0, 3.3, 18.0, 0.16, 0, 0);
    this._addColliderBox(-28.0, 18.0, 3.6, 2.4);
    this._addFireCluster(-27.8, 1.25, 18.0, 0.78, true, 26, true);

    // East side of square (gap at z = 2..16 opens into East Tavern Courtyard!)
    this._addBatchedBuilding(batch, 25.5, 22.0, 8.6, 6.2, 10.5, 'west', { fireLevel: 1.15 });
    this._addBatchedBuilding(batch, 33.0, 9.0, 8.2, 6.8, 14.5, 'west', { fireLevel: 1.20 }); // Grand Burning Tavern!
    this._addBatchedBuilding(batch, 24.5, -2.5, 8.6, 5.6, 8.4, 'north', { fireLevel: 1.05 });

    // Zone 3: North Crossroad, West Yard & East Watchtower Yard (z = -4..-30)
    this._addBatchedBuilding(batch, -20.5, -6.0, 8.4, 5.6, 8.5, 'east', { fireLevel: 1.10 });
    this._addBatchedBuilding(batch, -27.5, -18.5, 7.6, 5.4, 11.5, 'east', { fireLevel: 1.05 });
    this._addBatchedBuilding(batch, -19.5, -27.0, 8.4, 5.8, 7.6, 'east', { fireLevel: 1.00 });

    this._addBatchedBuilding(batch, 20.5, -10.5, 8.2, 5.4, 8.8, 'west', { fireLevel: 1.10 });
    this._addBatchedBuilding(batch, 27.5, -21.5, 7.6, 6.2, 10.5, 'west', { fireLevel: 1.15 });

    // Tall Timber-and-Stone Watchtower overlooking North-West Square corner
    batch.addBox('stone', 5.2, 4.5, 5.2, -16.5, 2.25, -4.5, 0, 0, 0, true);
    batch.addBox('woodCharred', 4.6, 5.2, 4.6, -16.5, 7.1, -4.5, 0, 0, 0, false);
    batch.addBox('woodWeathered', 6.2, 0.35, 6.2, -16.5, 9.75, -4.5);
    batch.addBox('woodCharred', 5.6, 0.35, 5.6, -16.5, 11.8, -4.5);
    for (const sx of [-2.2, 2.2]) {
      for (const sz of [-2.2, 2.2]) {
        batch.addBox('woodCharred', 0.32, 2.1, 0.32, -16.5 + sx, 10.75, -4.5 + sz);
      }
    }
    this._addColliderBox(-16.5, -4.5, 5.4, 5.4);
    this._addFireCluster(-16.5, 9.9, -4.5, 1.35, false, 0, true);

    // Background 3D Town Skyline Silhouettes (depth beyond the playable perimeter!)
    this._addBatchedBuilding(batch, -32, 46, 9, 7.2, 11, 'east', { background: true, fireLevel: 0.9 });
    this._addBatchedBuilding(batch, 38, 32, 9, 7.6, 12, 'west', { background: true, fireLevel: 0.85 });
    this._addBatchedBuilding(batch, -39, 3, 9, 7.0, 12, 'east', { background: true, fireLevel: 0.85 });
    this._addBatchedBuilding(batch, 38, -12, 9, 7.4, 11, 'west', { background: true, fireLevel: 0.9 });
    this._addBatchedBuilding(batch, -34, -27, 9, 6.8, 10, 'east', { background: true, fireLevel: 0.7 });

    // ============================================================
    // 4. CENTRAL STONE VILLAGE WELL IN MARKET SQUARE (x=-3.5, z=16)
    // ============================================================
    const wx = -3.5, wz = 16.0;
    batch.addCyl('stone', 1.45, 1.62, 1.08, 12, wx, 0.54, wz, 0, 0, 0, true);
    batch.addTorus('stone', 1.35, 0.17, 7, 14, wx, 1.08, wz, Math.PI / 2, 0, 0);
    for (const sx of [-1.22, 1.22]) {
      batch.addBox('woodCharred', 0.20, 2.35, 0.20, wx + sx, 2.15, wz);
    }
    batch.addCyl('woodWeathered', 0.10, 0.10, 2.3, 8, wx, 2.05, wz, 0, 0, Math.PI / 2);
    batch.addBox('woodCharred', 3.05, 0.15, 1.45, wx, 3.48, wz - 0.5, -0.46, 0, 0);
    batch.addBox('woodCharred', 3.05, 0.15, 1.45, wx, 3.48, wz + 0.5, 0.46, 0, 0);
    const wellPit = new THREE.Mesh(new THREE.CircleGeometry(1.18, 12), new THREE.MeshBasicMaterial({ color: 0x050608 }));
    wellPit.rotation.x = -Math.PI / 2;
    wellPit.position.set(wx, 1.04, wz);
    this.areaGroup.add(wellPit);
    this._addColliderBox(wx, wz, 3.0, 3.0);

    // ============================================================
    // 5. FORTIFIED NORTH TOWN GATEHOUSE (z = -32)
    // ============================================================
    for (const side of [-1, 1]) {
      // Heavy twin stone gate towers flanking a wide 11m open gateway
      batch.addBox('stone', 3.6, 7.6, 3.6, side * 7.4, 3.8, -32.0, 0, 0, 0, true);
      batch.addBox('woodCharred', 4.1, 0.45, 4.1, side * 7.4, 7.7, -32.0);
      // Open charred double gate doors
      batch.addBox('woodWeathered', 2.4, 4.8, 0.36, side * 5.2, 2.4, -30.5, 0, side * 0.62, 0);
      // Perimeter palisade walls extending out to x = +/-34
      batch.addBox('woodCharred', 24.0, 4.4, 1.2, side * 21.0, 2.2, -32.0);
      this._addColliderBox(side * 7.4, -32.0, 3.8, 3.8);
      this._addColliderBox(side * 21.0, -32.0, 24.0, 1.8);
    }
    batch.addBox('woodCharred', 17.5, 1.15, 2.2, 0, 7.1, -32.0, 0, 0, 0, true);
    batch.addBox('stone', 15.8, 0.45, 2.6, 0, 7.9, -32.0);
    this._addFireCluster(-7.4, 7.9, -32.0, 1.15, false, 0, true);
    this._addFireCluster(7.4, 7.9, -32.0, 1.15, false, 0, true);

    // ============================================================
    // 6. FORGED IRON BRAZIERS & POOLED DYNAMIC FIRELIGHTS
    // ============================================================
    const brazierSpots = [
      { x: -7.6, z: 48, inten: 30 },
      { x: 7.6,  z: 44, inten: 30 },
      { x: 18.5, z: 41, inten: 26 },
      { x: -11.5, z: 24, inten: 32 },
      { x: 11.5, z: 22, inten: 32 },
      { x: -10.5, z: 6,  inten: 30 },
      { x: 12.5, z: 5,  inten: 30 },
      { x: 22.0, z: 10, inten: 28 },
      { x: -7.8, z: -12, inten: 28 },
      { x: 7.8,  z: -16, inten: 28 },
      { x: -5.4, z: -30.2, inten: 26 },
      { x: 5.4,  z: -30.2, inten: 26 },
    ];
    for (const sp of brazierSpots) {
      batch.addCyl('metalWorn', 0.52, 0.28, 0.36, 8, sp.x, 0.86, sp.z);
      for (let lg = 0; lg < 3; lg++) {
        const ang = (lg / 3) * Math.PI * 2;
        batch.addCyl('metalWorn', 0.05, 0.06, 0.92, 5, sp.x + Math.cos(ang) * 0.26, 0.44, sp.z + Math.sin(ang) * 0.26);
      }
      this._addFireCluster(sp.x, 1.0, sp.z, 0.82, true, sp.inten, false);
    }

    // Create ONLY 3 pooled dynamic PointLights that track the 3 nearest fire sources to the player!
    for (let i = 0; i < 3; i++) {
      const pt = new THREE.PointLight(0xff6b22, 28, 28, 1.5);
      const src = this.fireLightSources[i] || { x: 0, y: 3, z: 40, intensity: 28, phase: i };
      pt.position.set(src.x, src.y, src.z);
      this.areaGroup.add(pt);
      this.fireLights.push({ light: pt, baseIntensity: src.intensity, phase: src.phase });
    }

    // ============================================================
    // 7. BREAKABLE OBJECTS ACROSS THE 3D TOWN (38 destructible props!)
    // ============================================================
    const breakableSpecs = [
      // South Entry Boulevard (immediate smashables near entrance!)
      ['barrel', -5.4, 46.5, 0.3],
      ['crate',  5.5, 47.0, -0.2],
      ['pot',    -6.8, 43.0, 0.5],
      ['cart',   -6.2, 37.5, 0.35],
      ['fence',  7.8, 39.0, 0.0],
      ['barrel', 6.4, 34.0, -0.4],
      // East Entry Courtyard
      ['crate',  15.0, 46.0, 0.2],
      ['barrel', 20.5, 44.5, -0.3],
      ['pot',    17.5, 47.5, 0.1],
      ['cart',   21.5, 39.5, -0.45],
      ['fence',  13.2, 41.5, Math.PI / 2],
      // Grand Market Square (4 market stalls + barrels, crates, carts, pots, fences)
      ['stall',  -12.5, 22.0, 0.28],
      ['stall',  13.0, 21.5, -0.30],
      ['stall',  -12.0, 6.5, 0.18],
      ['stall',  12.5, 7.5, -0.22],
      ['barrel', -6.8, 26.0, 0.4],
      ['crate',  6.5, 26.5, -0.3],
      ['pot',    -1.2, 18.2, 0.2],
      ['crate',  4.8, 15.5, 0.5],
      ['cart',   7.5, 11.5, -0.4],
      ['barrel', -8.0, 12.5, 0.6],
      ['pot',    10.0, 15.0, -0.2],
      ['fence',  -4.5, 4.0, 0.1],
      ['crate',  3.5, 2.0, -0.35],
      // West Blacksmith Side Street
      ['fence',  -16.5, 23.0, 0.15],
      ['barrel', -20.5, 22.5, -0.4],
      ['crate',  -23.5, 14.5, 0.3],
      ['pot',    -18.5, 13.0, 0.2],
      ['cart',   -22.0, 18.5, 0.5],
      // East Tavern Courtyard
      ['barrel', 17.5, 13.5, 0.25],
      ['crate',  23.5, 13.0, -0.2],
      ['pot',    24.5, 6.5, 0.4],
      ['cart',   20.0, 5.5, 0.35],
      // North Crossroad & Gatehouse Plaza
      ['cart',   -6.0, -10.5, 0.28],
      ['fence',  5.8, -11.5, -0.18],
      ['barrel', -7.2, -19.5, 0.4],
      ['crate',  6.5, -21.0, -0.3],
      ['pot',    -4.0, -26.5, 0.2],
    ];
    for (const [kind, bx, bz, rot] of breakableSpecs) {
      this._addBreakable(kind, bx, bz, rot, mats);
    }

    // Flush ALL static buildings, towers, well, gatehouses, curbs, braziers into ~12 merged meshes!
    batch.flush(this.areaGroup, mats);

    // ============================================================
    // 8. MOONLIT FOREST CLEARING EXIT (InstancedMesh Pine Trees = 2 draw calls!)
    // ============================================================
    const treePlacements = [
      [-10.5, -37, 1.05, true], [-14.0, -42, 1.25, true], [-12.0, -49, 1.15, true],
      [-15.5, -55, 1.30, true], [-11.5, -61, 1.20, true], [-19.0, -45, 1.35, false],
      [-21.5, -53, 1.40, false], [-18.5, -62, 1.30, false],
      [10.5, -38, 1.10, true],  [14.5, -43, 1.25, true],  [12.5, -50, 1.18, true],
      [16.0, -56, 1.32, true],  [11.8, -62, 1.22, true],  [19.5, -46, 1.36, false],
      [22.0, -54, 1.38, false], [19.0, -63, 1.28, false],
      [-24, -67, 1.45, false], [-16, -69, 1.40, false], [-8, -70, 1.35, false],
      [0, -71, 1.45, false],   [8, -70, 1.38, false],   [16, -69, 1.42, false],
      [24, -67, 1.40, false],  [-26, -39, 1.30, false], [26, -40, 1.32, false],
      [-28, -50, 1.42, false], [28, -51, 1.40, false],  [-27, -60, 1.35, false],
      [27, -61, 1.38, false],  [-11, -74, 1.50, false], [11, -74, 1.48, false],
      [-4, -75, 1.44, false],  [4, -75, 1.46, false],
    ];

    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 4.4, 7);
    const trunkInst = new THREE.InstancedMesh(trunkGeo, mats.woodWeathered, treePlacements.length);
    trunkInst.receiveShadow = true;

    const coneGeo = new THREE.ConeGeometry(2.1, 3.6, 7);
    const coneInst = new THREE.InstancedMesh(coneGeo, mats.pineLeaf, treePlacements.length * 3);
    coneInst.receiveShadow = true;

    let cIdx = 0;
    treePlacements.forEach(([tx, tz, sc, hasCol], i) => {
      _tmpPos.set(tx, 2.2 * sc, tz);
      _tmpEuler.set(0, i * 1.1, 0);
      _tmpQuat.setFromEuler(_tmpEuler);
      _tmpScale.set(sc, sc, sc);
      _tmpMat4.compose(_tmpPos, _tmpQuat, _tmpScale);
      trunkInst.setMatrixAt(i, _tmpMat4);

      const tiers = [
        { y: 4.1, sx: 1.08, sy: 1.05 },
        { y: 6.1, sx: 0.84, sy: 0.96 },
        { y: 7.9, sx: 0.56, sy: 0.86 },
      ];
      for (const tier of tiers) {
        _tmpPos.set(tx, tier.y * sc, tz);
        _tmpScale.set(sc * tier.sx, sc * tier.sy, sc * tier.sx);
        _tmpMat4.compose(_tmpPos, _tmpQuat, _tmpScale);
        coneInst.setMatrixAt(cIdx++, _tmpMat4);
      }
      if (hasCol) this._addColliderBox(tx, tz, 1.1 * sc, 1.1 * sc);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    coneInst.instanceMatrix.needsUpdate = true;
    this.areaGroup.add(trunkInst, coneInst);

    // Forest boulders & fallen logs (merged into 1-2 static meshes)
    const fBatch = new StaticBatcher();
    const boulders = [
      [-8.5, -45, 1.3], [9.2, -48, 1.5], [-10.0, -57, 1.6], [8.8, -59, 1.35],
    ];
    for (const [bx, bz, bs] of boulders) {
      fBatch.addGeo('stone', new THREE.DodecahedronGeometry(bs, 0), bx, bs * 0.48, bz, 0.3, bx, 0.2);
      this._addColliderBox(bx, bz, bs * 1.5, bs * 1.5);
    }
    fBatch.addCyl('woodWeathered', 0.36, 0.44, 5.2, 7, -6.5, 0.32, -52, 0, 0.45, Math.PI / 2);
    fBatch.addCyl('woodWeathered', 0.32, 0.40, 4.6, 7, 7.8, 0.30, -40, 0, -0.55, Math.PI / 2);
    fBatch.flush(this.areaGroup, mats);

    // Single cool moonlight PointLight in the Forest Clearing (total scene PointLights <= 5!)
    const forestMoon = new THREE.PointLight(0x6ea6dc, 40, 48, 1.25);
    forestMoon.position.set(0, 11, -50);
    this.areaGroup.add(forestMoon);

    // ============================================================
    // 9. RISING EMBER SPARKS & WEAPON CACHE IN WEST SIDE STREET
    // ============================================================
    const emberCount = 160;
    const emberPos = new Float32Array(emberCount * 3);
    const emberData = [];
    for (let i = 0; i < emberCount; i++) {
      emberPos[i * 3] = (Math.random() - 0.5) * 44;
      emberPos[i * 3 + 1] = Math.random() * 14;
      emberPos[i * 3 + 2] = -32 + Math.random() * 88;
      emberData.push({
        vy: 1.4 + Math.random() * 2.2,
        vx: (Math.random() - 0.5) * 0.9,
        phase: Math.random() * Math.PI * 2,
      });
    }
    const emberGeo = new THREE.BufferGeometry();
    emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
    const emberMat = new THREE.PointsMaterial({
      color: 0xff8c28, size: 0.16, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false,
    });
    this.emberPoints = new THREE.Points(emberGeo, emberMat);
    this.emberData = emberData;
    this.areaGroup.add(this.emberPoints);

    // Weapon cache pickup in West Blacksmith Side Street!
    this._addWeaponCratePickup(-21.5, 18.0, 'organic_rifle', 'ORGANIC RIFLE CACHE');
  }

  _updateDebrisPool(list, inst, dt) {
    if (!inst || list.length === 0) return;
    let count = 0;
    let anyMoved = false;
    const fric = Math.pow(0.015, dt);
    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      if (!d) continue;
      if (!d.settled) {
        anyMoved = true;
        d.vy -= 22.0 * dt;
        d.px += d.vx * dt;
        d.py += d.vy * dt;
        d.pz += d.vz * dt;
        d.rx += d.vrx * dt;
        d.ry += d.vry * dt;
        d.rz += d.vrz * dt;
        if (d.py <= 0.08) {
          d.py = 0.08;
          if (d.vy < -1.4 && d.bounces < 2) {
            d.vy = -d.vy * 0.34;
            d.vx *= 0.62;
            d.vz *= 0.62;
            d.vrx *= 0.5; d.vry *= 0.5; d.vrz *= 0.5;
            d.bounces++;
          } else {
            d.vy = 0;
            d.vx *= fric;
            d.vz *= fric;
            d.vrx *= fric; d.vry *= fric; d.vrz *= fric;
            if (Math.abs(d.vx) + Math.abs(d.vz) < 0.08) {
              d.vx = d.vy = d.vz = d.vrx = d.vry = d.vrz = 0;
              d.settled = true;
            }
          }
        }
      }
      _tmpPos.set(d.px, d.py, d.pz);
      _tmpEuler.set(d.rx, d.ry, d.rz);
      _tmpQuat.setFromEuler(_tmpEuler);
      _tmpScale.set(d.sx, d.sy, d.sz);
      _tmpMat4.compose(_tmpPos, _tmpQuat, _tmpScale);
      inst.setMatrixAt(count++, _tmpMat4);
    }
    inst.count = count;
    if (anyMoved || count !== inst._lastCount) {
      inst.instanceMatrix.needsUpdate = true;
      inst._lastCount = count;
    }
  }

  update(dt, elapsed, focusPos = null) {
    const rPos = this.rainGeo.attributes.position.array;
    const fall = 32 * dt;
    for (let i = 0; i < rPos.length; i += 6) {
      rPos[i + 1] -= fall;
      rPos[i + 4] -= fall;
      if (rPos[i + 1] < 0) {
        const ny = 22 + Math.random() * 6;
        rPos[i + 1] = ny;
        rPos[i + 4] = ny - 0.95;
      }
    }
    this.rainGeo.attributes.position.needsUpdate = true;

    if (this.fireFlames.length > 0) {
      for (let i = 0; i < this.fireFlames.length; i++) {
        const f = this.fireFlames[i];
        const flick = Math.sin(elapsed * f.speed + f.phase) * 0.16 + Math.cos(elapsed * f.speed * 1.63 + f.phase) * 0.09;
        const sway = Math.sin(elapsed * (f.speed * 0.55) + f.phase * 1.3) * 0.11;
        f.mesh.scale.set(f.baseW * (1 + flick * 0.28), f.baseH * (1 + flick * 0.52), 1);
        f.mesh.position.set(f.baseX + sway, f.baseY + flick * 0.16, f.baseZ);
      }
    }

    if (this.fireLights.length > 0 && this.fireLightSources.length > 0) {
      if (focusPos) {
        const best = [];
        for (let i = 0; i < this.fireLightSources.length; i++) {
          const s = this.fireLightSources[i];
          const dx = s.x - focusPos.x, dz = s.z - focusPos.z;
          const d2 = dx * dx + dz * dz;
          if (best.length < this.fireLights.length) {
            best.push({ s, d2 });
            best.sort((a, b) => a.d2 - b.d2);
          } else if (d2 < best[best.length - 1].d2) {
            best[best.length - 1] = { s, d2 };
            best.sort((a, b) => a.d2 - b.d2);
          }
        }
        const lerpK = 1 - Math.exp(-8 * dt);
        for (let i = 0; i < best.length; i++) {
          const fl = this.fireLights[i];
          const src = best[i].s;
          fl.light.position.x += (src.x - fl.light.position.x) * lerpK;
          fl.light.position.y += (src.y - fl.light.position.y) * lerpK;
          fl.light.position.z += (src.z - fl.light.position.z) * lerpK;
          fl.baseIntensity = src.intensity;
          fl.phase = src.phase;
        }
      }
      for (let i = 0; i < this.fireLights.length; i++) {
        const fl = this.fireLights[i];
        fl.light.intensity = fl.baseIntensity * (0.86 + 0.16 * Math.sin(elapsed * 9.5 + fl.phase) + 0.08 * Math.sin(elapsed * 21.3 + fl.phase * 2));
      }
    }

    if (this.smokePuffs.length > 0) {
      for (let i = 0; i < this.smokePuffs.length; i++) {
        const sp = this.smokePuffs[i];
        sp.life += dt * sp.speed;
        if (sp.life >= 1) sp.life -= 1;
        sp.mesh.position.set(
          sp.originX + Math.sin(elapsed * 0.9 + i) * 0.95 * sp.life,
          sp.originY + sp.life * 8.2 * sp.scale,
          sp.originZ + sp.life * 1.1
        );
        const s = (1.1 + sp.life * 3.4) * sp.scale;
        sp.mesh.scale.set(s, s, 1);
      }
    }

    if (this.emberPoints && this.emberData) {
      const ePos = this.emberPoints.geometry.attributes.position.array;
      for (let i = 0; i < this.emberData.length; i++) {
        const d = this.emberData[i];
        ePos[i * 3] += (d.vx + Math.sin(elapsed * 2.2 + d.phase) * 0.6) * dt;
        ePos[i * 3 + 1] += d.vy * dt;
        if (ePos[i * 3 + 1] > 15) {
          ePos[i * 3 + 1] = 0.2 + Math.random() * 1.5;
          ePos[i * 3] = (Math.random() - 0.5) * 44;
          ePos[i * 3 + 2] = -32 + Math.random() * 88;
        }
      }
      this.emberPoints.geometry.attributes.position.needsUpdate = true;
    }

    for (let i = 0; i < this.breakables.length; i++) {
      const b = this.breakables[i];
      if (!b.broken && b.shakeTimer > 0) {
        b.shakeTimer = Math.max(0, b.shakeTimer - dt);
        const s = b.shakeTimer > 0 ? Math.sin(elapsed * 65) * 0.08 : 0;
        b.mesh.position.x = b.pos.x + s;
      }
    }
    this._updateDebrisPool(this.woodDebris, this.woodDebrisInst, dt);
    this._updateDebrisPool(this.clayDebris, this.clayDebrisInst, dt);

    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.age += dt;
      d.mesh.rotation.y = elapsed * 2.6;
      d.mesh.position.y = 0.65 + Math.sin(elapsed * 4.0 + i) * 0.14;
      if (d.age >= d.life) {
        this.areaGroup.remove(d.mesh);
        this.drops.splice(i, 1);
      }
    }

    for (const pk of this.pickups) {
      if (pk.prop) {
        pk.prop.visible = pk.active;
        if (pk.active) {
          pk.prop.rotation.y = elapsed * 1.4;
          pk.prop.position.y = 1.15 + Math.sin(elapsed * 2.6) * 0.08;
        }
      }
      if (!pk.active) {
        pk.respawnTimer -= dt;
        if (pk.respawnTimer <= 0) pk.active = true;
      }
    }
  }
}
